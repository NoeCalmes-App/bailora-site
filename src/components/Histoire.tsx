import { app } from '../config/site'
import { Film } from './Film'
import { StoreButtons } from './StoreButtons'

/**
 * LE HAUT DE LA PAGE. Depuis le 29 décembre 2026 (Noé) : la promesse, les deux
 * boutons des boutiques, puis LE FILM, qui part tout seul au premier
 * défilement (Film.tsx). La phrase sous le titre, la maison et le téléphone
 * sont partis : le film montre et dit déjà tout ça.
 *
 * Rien au-dessus du titre, pas de « Faites défiler », pas de bouton dans
 * l'en-tête (Noé). Le décor est celui du film : la lumière d'une fenêtre.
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
  return (
    <section className="relative overflow-hidden bg-bg-deep pb-14 md:pb-20">
      <Lumiere />
      <div className="relative mx-auto max-w-4xl px-5 pt-10 text-center md:px-8 md:pt-12">
        <h1 className="promesse font-display text-[2.7rem] leading-[1.03] font-bold tracking-[-0.02em] md:text-[4.2rem]">
          {app.accroche[0]}
          <em className="text-accent">{app.accroche[1]}</em>
        </h1>
        <div className="mt-6 flex justify-center">
          <StoreButtons />
        </div>
      </div>
      <div className="relative mt-8 md:mt-10">
        <Film />
      </div>
    </section>
  )
}
