import { app } from '../config/site'
import { Film } from './Film'
import { StoreButtons } from './StoreButtons'

/**
 * LE HAUT DE LA PAGE. Depuis le 29 décembre 2026 (Noé) : la promesse, une phrase, les deux
 * boutons des boutiques, puis LE FILM (avant les boutons sur téléphone), qui part tout seul au premier
 * défilement (Film.tsx). La maison et le téléphone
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
  // la description tient en deux phrases ; la première finit par son point d'interrogation
  const coupe = app.description.indexOf('?') + 1
  const qui = app.description.slice(0, coupe)
  const quoi = app.description.slice(coupe).trim()
  return (
    <section className="relative overflow-hidden bg-bg-deep pb-14 md:pb-20">
      <Lumiere />
      {/* sur téléphone, le film passe AVANT les boutons (Noé, 29/12/2026) ; dès la tablette, après */}
      <div className="relative flex flex-col items-center pt-10 text-center md:pt-12">
        <h1 className="promesse max-w-4xl px-5 font-display text-[2.7rem] leading-[1.03] font-bold tracking-[-0.02em] md:text-[4.2rem]">
          {app.accroche[0]}
          <em className="text-accent">{app.accroche[1]}</em>
        </h1>
        {/* à qui on parle, puis ce que fait l'application. Pas sur téléphone : le film commence par la même phrase, et il remonte. */}
        <p className="mt-4 hidden max-w-3xl px-5 text-[20px] leading-relaxed text-balance text-ink-2 md:block">
          {qui} <span className="md:block">{quoi}</span>
        </p>
        <div className="order-2 mt-8 flex w-full justify-center px-5 md:order-1 md:mt-6">
          <StoreButtons />
        </div>
        <div className="order-1 mt-7 w-full text-left md:order-2 md:mt-10">
          <Film />
        </div>
      </div>
    </section>
  )
}
