import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Maximize, Minimize, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react'
import './film.css'

/**
 * LE FILM DU HAUT DE PAGE (Noé, 29 décembre 2026), sur le modèle du lecteur de
 * noecalmes.fr (landing-page/src/HeroVideo.jsx), aux couleurs de Bailora.
 *
 * - Il part TOUT SEUL au premier défilement, dès qu'on en voit la moitié. Il
 *   essaie d'abord AVEC le son ; si le navigateur refuse (toujours le cas sur
 *   iPhone sans un geste), il part muet, avec « Activer le son », et prend le son
 *   au premier geste dans la page. Refusé même
 *   muet : l'affiche reste, avec « Lancer la vidéo ».
 * - Avant de partir, l'affiche porte déjà le bouton de lecture : un clic lance
 *   le film avec le son.
 * - Hors de l'écran il se met en pause, et reprend quand il revient.
 * - Il joue UNE fois, puis propose « Revoir la vidéo ».
 * - « Réduire les animations » ou l'économiseur de données : jamais tout seul.
 *
 * Le film est servi par le site lui-même : aucune requête vers un tiers.
 */
const SOURCES = { hd: '/video/bailora-1080.mp4', sd: '/video/bailora-720.mp4' }
const DUREE = 30
const SEUIL_DEPART = 0.5
const SEUIL_VISIBLE = 0.15

type Connexion = { saveData?: boolean; effectiveType?: string }
const connexion = (): Connexion | undefined => (navigator as Navigator & { connection?: Connexion }).connection

function qualite(): 'hd' | 'sd' {
  const c = connexion()
  if (c?.saveData || /^(slow-)?[23]g$/.test(c?.effectiveType ?? '')) return 'sd'
  return window.matchMedia('(min-width: 900px)').matches ? 'hd' : 'sd'
}
const sansDepartAuto = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(connexion()?.saveData)

const horloge = (s: number) => `${Math.floor(Math.round(s) / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`

type VideoIos = HTMLVideoElement & { webkitEnterFullscreen?: () => void }

export function Film() {
  const boite = useRef<HTMLDivElement>(null)
  const video = useRef<VideoIos>(null)
  const barre = useRef<HTMLElement>(null)
  const piste = useRef<HTMLDivElement>(null)
  const veutJouer = useRef(true) // faux quand la personne a mis en pause elle-même
  const partie = useRef(false)
  const finie = useRef(false)
  const sonMis = useRef(false) // elle a déjà été regardée avec le son
  const glisse = useRef(false)
  const [enLecture, setEnLecture] = useState(false)
  const [image, setImage] = useState(false)
  const [terminee, setTerminee] = useState(false)
  const [muette, setMuette] = useState(true)
  const [temps, setTemps] = useState(0)
  const [duree, setDuree] = useState(DUREE)
  const [plein, setPlein] = useState(false)

  const jouer = useCallback(() => {
    // refusée par le navigateur : l'affiche et son bouton restent, on attend un geste
    video.current?.play().catch(() => {})
  }, [])

  // attributs pour iPhone, chargement, puis départ au premier défilement
  useEffect(() => {
    const v = video.current
    if (!v) return
    v.muted = true
    v.defaultMuted = true
    v.setAttribute('muted', '')
    v.src = SOURCES[qualite()]
    veutJouer.current = !sansDepartAuto()
    let part = 0
    let defile = false

    const demarrer = () => {
      v.muted = false
      v.play()
        .then(() => {
          if (!v.muted) sonMis.current = true
        })
        .catch((e: unknown) => {
          if (e instanceof DOMException && e.name !== 'NotAllowedError') return
          v.muted = true
          jouer()
        })
    }
    const decider = () => {
      if (finie.current) return
      if (part < SEUIL_VISIBLE - 0.001) {
        if (!v.paused && !document.fullscreenElement) v.pause()
        return
      }
      if (document.hidden || !v.paused || !veutJouer.current) return
      if (partie.current) jouer()
      else if (defile && part >= SEUIL_DEPART - 0.001) demarrer()
    }
    const surDefilement = () => {
      if (window.scrollY < 8) return
      defile = true
      window.removeEventListener('scroll', surDefilement)
      decider()
    }
    const guet = new IntersectionObserver(
      ([e]) => {
        part = e.isIntersecting ? e.intersectionRatio : 0
        decider()
      },
      { threshold: [0, SEUIL_VISIBLE, SEUIL_DEPART] },
    )
    // la page s'affiche d'abord, le film se charge ensuite
    const minuteur = setTimeout(() => {
      if (veutJouer.current) v.preload = 'auto'
      guet.observe(v)
      window.addEventListener('scroll', surDefilement, { passive: true })
      surDefilement()
    }, 500)
    const auRetour = () => {
      if (!document.hidden) decider()
      else if (!v.paused && v.muted) v.pause()
    }
    // LE SON PAR DÉFAUT (Noé, 29/12/2026) : parti muet parce que le navigateur l'exigeait,
    // il prend le son au premier geste, où que ce soit dans la page (un doigt, un clic, une touche).
    const surGeste = (e: Event) => {
      if (sonMis.current || !veutJouer.current || v.paused || !v.muted) return
      if (e.target instanceof Node && boite.current?.contains(e.target)) return // le lecteur s'en occupe
      if (navigator.userActivation && !navigator.userActivation.isActive) return // un défilement n'est pas un geste
      v.muted = false
      if (v.currentTime < 5) v.currentTime = 0
      v.play()
        .then(() => {
          sonMis.current = true
        })
        .catch(() => {
          v.muted = true
          jouer()
        })
    }
    const gestes = ['click', 'touchend', 'keydown'] as const
    gestes.forEach(g => document.addEventListener(g, surGeste))
    const surPlein = () => setPlein(Boolean(document.fullscreenElement))
    document.addEventListener('visibilitychange', auRetour)
    document.addEventListener('fullscreenchange', surPlein)
    return () => {
      clearTimeout(minuteur)
      gestes.forEach(g => document.removeEventListener(g, surGeste))
      guet.disconnect()
      window.removeEventListener('scroll', surDefilement)
      document.removeEventListener('visibilitychange', auRetour)
      document.removeEventListener('fullscreenchange', surPlein)
    }
  }, [jouer])

  // la barre d'avancement, fluide, sans nouveau rendu React
  useEffect(() => {
    if (!enLecture) return
    let id = 0
    const peindre = () => {
      const v = video.current
      if (v?.duration && barre.current) barre.current.style.transform = `scaleX(${v.currentTime / v.duration})`
      id = requestAnimationFrame(peindre)
    }
    peindre()
    return () => cancelAnimationFrame(id)
  }, [enLecture])

  // regarder pour de vrai : avec le son, et la première fois depuis le début
  const regarder = useCallback(
    (depuisLeDebut = !sonMis.current) => {
      const v = video.current
      if (!v) return
      v.muted = false
      if (depuisLeDebut) v.currentTime = 0
      sonMis.current = true
      veutJouer.current = true
      finie.current = false
      jouer()
    },
    [jouer],
  )
  const basculerLecture = () => {
    const v = video.current
    if (!v) return
    if (terminee) regarder(true)
    else if (!v.paused) {
      veutJouer.current = false
      v.pause()
    } else if (!partie.current) regarder()
    else {
      veutJouer.current = true
      jouer()
    }
  }
  const basculerSon = () => {
    const v = video.current
    if (!v) return
    if (!v.muted) v.muted = true
    else if (!sonMis.current) regarder()
    else v.muted = false
  }
  const basculerPlein = () => {
    const v = video.current
    if (!v) return
    if (document.fullscreenElement) {
      void document.exitFullscreen()
      return
    }
    if (!sonMis.current) regarder()
    // l'iPhone ne met pas un bloc en plein écran : il ouvre son propre lecteur
    if (document.fullscreenEnabled && boite.current) boite.current.requestFullscreen().catch(() => {})
    else v.webkitEnterFullscreen?.()
  }
  const allerA = (x: number) => {
    const v = video.current
    const r = piste.current?.getBoundingClientRect()
    if (!v?.duration || !r) return
    const p = Math.min(1, Math.max(0, (x - r.left) / r.width))
    v.currentTime = p * v.duration
    if (barre.current) barre.current.style.transform = `scaleX(${p})`
  }
  const surTouche = (e: KeyboardEvent) => {
    const v = video.current
    if (!v || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return
    e.preventDefault()
    v.currentTime = Math.min(v.duration || 0, Math.max(0, v.currentTime + (e.key === 'ArrowRight' ? 5 : -5)))
  }

  const attend = !enLecture && (terminee || !image)
  return (
    <div ref={boite} className={`film ${image ? 'a-image' : ''}`} role="region" aria-label="Bailora en 30 secondes, vidéo">
      <video
        ref={video}
        preload="none"
        playsInline
        disablePictureInPicture
        onClick={() => (video.current?.muted && !sonMis.current ? regarder() : basculerLecture())}
        onPlay={() => {
          partie.current = true
          finie.current = false
          setTerminee(false)
          setEnLecture(true)
        }}
        onPlaying={() => setImage(true)}
        onPause={() => setEnLecture(false)}
        onEnded={() => {
          finie.current = true
          setTerminee(true)
          setEnLecture(false)
        }}
        onTimeUpdate={e => setTemps(e.currentTarget.currentTime)}
        onLoadedMetadata={e => setDuree(e.currentTarget.duration || DUREE)}
        onVolumeChange={e => setMuette(e.currentTarget.muted)}
      />
      <img
        className="film-affiche"
        src="/video/affiche.webp"
        srcSet="/video/affiche-960.webp 960w, /video/affiche.webp 1600w"
        sizes="(min-width: 1172px) 1100px, calc(100vw - 24px)"
        width={1600}
        height={900}
        alt=""
        fetchPriority="high"
      />

      {attend && (
        <button type="button" className={`film-lancer ${terminee ? 'est-fini' : ''}`} onClick={() => regarder(true)}>
          <span className="film-rond">
            <Play fill="currentColor" strokeWidth={0} />
          </span>
          <span className="film-mot">
            {terminee && <RotateCcw size={16} />}
            {terminee ? 'Revoir la vidéo' : 'Lancer la vidéo'} · {horloge(duree)}
          </span>
        </button>
      )}

      {image && (
        <div className="film-barre">
          <button type="button" className="film-btn" onClick={basculerLecture} aria-label={enLecture ? 'Mettre en pause' : 'Lire la vidéo'}>
            {enLecture ? <Pause fill="currentColor" strokeWidth={0} /> : <Play fill="currentColor" strokeWidth={0} />}
          </button>
          <div
            ref={piste}
            className="film-piste"
            role="slider"
            tabIndex={0}
            aria-label="Avancement de la vidéo"
            aria-valuemin={0}
            aria-valuemax={Math.round(duree)}
            aria-valuenow={Math.round(temps)}
            aria-valuetext={`${horloge(temps)} sur ${horloge(duree)}`}
            onPointerDown={(e: PointerEvent<HTMLDivElement>) => {
              glisse.current = true
              e.currentTarget.setPointerCapture(e.pointerId)
              allerA(e.clientX)
            }}
            onPointerMove={e => glisse.current && allerA(e.clientX)}
            onPointerUp={() => (glisse.current = false)}
            onPointerCancel={() => (glisse.current = false)}
            onKeyDown={surTouche}
          >
            <span>
              <i ref={barre} />
            </span>
          </div>
          <button type="button" className={`film-btn ${muette ? 'est-muet' : ''}`} onClick={basculerSon} aria-label={muette ? 'Activer le son' : 'Couper le son'}>
            {muette ? <VolumeX /> : <Volume2 />}
            {muette && <span aria-hidden="true">Activer le son</span>}
          </button>
          <button type="button" className="film-btn" onClick={basculerPlein} aria-label={plein ? 'Quitter le plein écran' : 'Plein écran'}>
            {plein ? <Minimize /> : <Maximize />}
          </button>
        </div>
      )}
    </div>
  )
}
