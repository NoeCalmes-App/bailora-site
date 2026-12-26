import { useEffect, useRef, useState, type ReactNode } from 'react'
import quittance from '../assets/reel/quittance.webp'
import courriers from '../assets/reel/courriers.webp'
import exercice from '../assets/reel/exercice.webp'

/**
 * « VOUS GAGNEZ DU TEMPS » (26 décembre 2026) : quatre lignes, le long d'un
 * trait à points (dès la tablette), un grand mot chacune (là où le site de WakeUp Alarme a ses heures) :
 * 1 geste, 7 courriers, 1 question, 0 calcul. Un titre, une phrase, un écran.
 *
 * CE QUE CHAQUE LIGNE AFFIRME EST DANS L'APPLICATION : trois écrans sont de
 * vraies captures (jamais celle du haut de page) ; l'assistant est un DESSIN,
 * avec la question et la réponse du film du pack de lancement. Aucun prix de
 * l'application, aucune offre.
 */
function Telephone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="phone-coupe mx-auto h-[400px] w-fit md:h-[450px]">
      <div className="phone phone-reel">
        <img src={src} width={810} height={1620} alt={alt} loading="lazy" />
      </div>
    </div>
  )
}

function Assistant() {
  return (
    <div className="mx-auto w-full max-w-[340px] rounded-card border border-line bg-surface p-5 shadow-float">
      <p className="cale text-[11px] font-bold tracking-[0.14em] text-ink-3 uppercase">Assistant</p>
      <p className="mt-1 font-display text-[1.35rem] leading-tight font-bold">Posez votre question</p>
      <div className="mt-4 flex flex-col gap-2.5">
        <p className="bulle fond-marque self-end font-semibold text-accent-ink">Qui n'a pas payé&nbsp;?</p>
        <p className="bulle self-start bg-surface-2 text-ink">Thomas Girard&nbsp;: 1&nbsp;060&nbsp;€, en retard depuis le 6 novembre.</p>
        <p className="bulle fond-marque self-end font-semibold text-accent-ink">Combien j'ai encaissé ce mois&#8209;ci&nbsp;?</p>
        <p className="bulle self-start bg-surface-2 text-ink">1&nbsp;350&nbsp;€ reçus, sur 2&nbsp;410&nbsp;€ attendus.</p>
      </div>
    </div>
  )
}

const lignes: { mot: string; titre: string; texte: string; visuel: ReactNode }[] = [
  {
    mot: '1 geste',
    titre: 'Le loyer est noté, la quittance part.',
    texte: 'Vous confirmez que le loyer est arrivé. La quittance est déjà remplie.',
    visuel: <Telephone src={quittance} alt="L'envoi d'une quittance par e-mail : le destinataire, l'objet et le message déjà écrits" />,
  },
  {
    mot: '7 courriers',
    titre: 'Un retard\u00a0? C’est déjà écrit.',
    texte: "Relance, mise en demeure, avis d'échéance\u00a0: préremplis, vous les envoyez.",
    visuel: <Telephone src={courriers} alt="Les sept courriers de Bailora, préremplis depuis vos données" />,
  },
  {
    mot: '1 question',
    titre: "L'assistant vous répond.",
    texte: 'Vous écrivez ou vous dictez. La réponse vient de vos comptes.',
    visuel: <Assistant />,
  },
  {
    mot: '0 calcul',
    titre: "La fin de l'année est prête.",
    texte: 'Loyers, dépenses, résultat\u00a0: tout est déjà compté.',
    visuel: <Telephone src={exercice} alt="L'exercice de l'année : le résultat, les recettes encaissées et les dépenses déductibles" />,
  },
]

function Ligne({ ligne, miroir }: { ligne: (typeof lignes)[number]; miroir: boolean }) {
  const ref = useRef<HTMLLIElement>(null)
  const [vue, setVue] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const guet = new IntersectionObserver(
      ([entree]) => {
        if (entree.isIntersecting) {
          setVue(true)
          guet.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    guet.observe(el)
    return () => guet.disconnect()
  }, [])

  return (
    <li ref={ref} className="relative grid items-center gap-8 md:grid-cols-2 md:gap-16 lg:gap-24">
      <span className="absolute top-1/2 left-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-4 ring-accent/20 md:block" aria-hidden="true" />
      <div className={`histoire-texte text-center md:text-left ${vue ? 'est-affiche' : ''} ${miroir ? 'md:order-2' : ''}`}>
        <p className="font-display text-[3.6rem] leading-none font-bold tracking-[-0.02em] text-accent tabular-nums md:text-[3.3rem] lg:text-[4.6rem]">{ligne.mot}</p>
        <h3 className="mt-4 font-display text-[1.9rem] leading-tight font-bold tracking-[-0.01em] text-balance md:text-[1.75rem] lg:text-[2.4rem]">{ligne.titre}</h3>
        <p className="mx-auto mt-3 max-w-md text-[17px] leading-relaxed text-balance text-ink-2 md:mx-0">{ligne.texte}</p>
      </div>
      <div className={`histoire-texte ${vue ? 'est-affiche' : ''} ${miroir ? 'md:order-1' : ''}`} style={{ transitionDelay: '0.12s' }}>
        {ligne.visuel}
      </div>
    </li>
  )
}

export function Gains() {
  return (
    <section className="bg-bg" aria-labelledby="gains-titre">
      <div className="mx-auto max-w-5xl px-5 pt-14 pb-16 md:px-8 md:pt-20 md:pb-24">
        <h2 id="gains-titre" className="text-center font-display text-[2.2rem] leading-[1.08] font-bold tracking-[-0.015em] text-balance md:text-[3rem]">
          Vous gagnez du temps, <span className="text-accent">chaque mois.</span>
        </h2>
        <div className="relative mt-12 md:mt-20">
          <span className="absolute top-4 bottom-4 left-1/2 hidden w-px bg-line-strong md:block" aria-hidden="true" />
          <ol className="flex flex-col gap-16 md:gap-20 lg:gap-24">
            {lignes.map((l, i) => (
              <Ligne key={l.mot} ligne={l} miroir={i % 2 === 1} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
