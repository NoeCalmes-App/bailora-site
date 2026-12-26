import { Check, FileText } from 'lucide-react'
import { app } from '../config/site'
import { StoreButtons } from './StoreButtons'
import accueil from '../assets/reel/accueil.webp'

/**
 * LE HAUT DE LA PAGE (26 décembre 2026). Les codes d'une page d'application,
 * ceux des sites de Plouff Habitudes et de WakeUp Alarme : la promesse, une
 * ligne, les deux boutons des boutiques, puis l'application dans son
 * téléphone. Derrière le téléphone, une grande MAISON (là où WakeUp a son
 * heure géante) : l'application parle à quiconque loue un logement.
 *
 * Rien au-dessus du titre, pas de « Faites défiler », pas de bouton dans
 * l'en-tête (Noé). Le décor est celui du film du pack de lancement : la
 * lumière d'une fenêtre sur le mur.
 */
export function Lumiere({ miroir = false, className = '' }: { miroir?: boolean; className?: string }) {
  return (
    <div className={`lumiere ${miroir ? 'est-miroir' : ''} ${className}`} aria-hidden="true">
      <i className="top-[-6%] left-[46%] h-[46%] w-[24%]" />
      <i className="top-[-6%] left-[73%] h-[46%] w-[24%]" />
      <i className="top-[44%] left-[38%] h-[52%] w-[24%]" />
      <i className="top-[44%] left-[65%] h-[52%] w-[24%]" />
    </div>
  )
}

export function Histoire() {
  // la description tient en deux phrases ; la première finit par son point d'interrogation
  const coupe = app.description.indexOf('?') + 1
  const qui = app.description.slice(0, coupe)
  const quoi = app.description.slice(coupe).trim()
  return (
    <section className="relative overflow-hidden bg-bg-deep">
      <Lumiere />
      <div className="relative mx-auto max-w-4xl px-5 pt-12 text-center md:px-8 md:pt-16">
        <h1 className="promesse font-display text-[2.7rem] leading-[1.03] font-bold tracking-[-0.02em] md:text-[4.6rem]">
          {app.accroche[0]}
          <em className="text-accent">{app.accroche[1]}</em>
        </h1>
        {/* deux phrases : à qui on parle, puis ce que fait l'application. Une ligne chacune dès la tablette. */}
        <p className="mx-auto mt-5 max-w-3xl text-[17px] leading-relaxed text-balance text-ink-2 md:text-[20px]">
          {qui} <span className="md:block">{quoi}</span>
        </p>
        <div className="mt-7 flex justify-center">
          <StoreButtons />
        </div>
      </div>

      {/* la scène : la maison, et le téléphone devant */}
      <div className="relative mt-10 h-[470px] sm:h-[540px] md:mt-12">
        <svg
          viewBox="0 0 1000 640"
          className="absolute top-0 left-1/2 h-[640px] w-[1000px] max-w-none -translate-x-1/2 max-sm:h-[420px] max-sm:w-[656px]"
          aria-hidden="true"
        >
          {/* UNE seule forme, comme une icône : la cheminée fait partie de la maison (Noé, 26/12/2026).
              Deux formes superposées se voyaient l'une dans l'autre. */}
          <path d="M500 14 690 144V78h64v110l211 144h-92v308H127V332H35Z" fill="#7a2e3a" fillOpacity="0.12" strokeLinejoin="round" />
        </svg>

        <div className="scene-tel absolute top-[58px] left-1/2 -translate-x-1/2 sm:top-[84px]">
          <div className="phone phone-reel lg:rotate-[-4deg]">
            <img
              src={accueil}
              width={810}
              height={1620}
              alt="L'accueil de Bailora : les loyers du mois, la question « Avez-vous reçu 550,00 € ? » et les échéances proches"
              fetchPriority="high"
            />
          </div>
        </div>

        {/* deux étiquettes : ce que l'application vient de faire */}
        <p className="absolute top-[28%] left-1/2 hidden -translate-x-[330px] items-center gap-2.5 rounded-card bg-surface px-4 py-3 text-[15px] leading-none font-extrabold shadow-float lg:flex" aria-hidden="true">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#dcefe1] text-[#1f6b3a]">
            <Check size={16} strokeWidth={3} />
          </span>
          <span className="cale">Loyer reçu</span>
        </p>
        <p className="absolute top-[58%] left-1/2 hidden translate-x-[130px] items-center gap-2.5 rounded-card bg-surface px-4 py-3 text-[15px] leading-none font-extrabold shadow-float lg:flex" aria-hidden="true">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-ink">
            <FileText size={15} strokeWidth={2.4} />
          </span>
          <span className="cale">Quittance prête</span>
        </p>

        {/* le bas du téléphone se fond dans la suite */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-bg to-transparent" aria-hidden="true" />
      </div>
    </section>
  )
}
