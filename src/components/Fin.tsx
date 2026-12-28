import { app } from '../config/site'
import { StoreButtons } from './StoreButtons'
import { Mark } from './Mark'
import { Lumiere } from './Histoire'

/**
 * LA FIN DE LA PAGE (26 décembre 2026) : on redemande de télécharger, comme
 * sur les sites des autres applications. C'est le carton de fin du film du
 * lancement : le dégradé de marque, le signe, la promesse et les deux boutons.
 * Le dégradé est ici sur l'action principale de la page, comme le veut la
 * règle d'index.css.
 */
export function Fin() {
  return (
    <section id="telecharger" className="scroll-mt-20 bg-bg text-ink">
      <div className="mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
        <div className="fond-marque relative overflow-hidden rounded-[28px] px-6 py-14 text-center text-accent-ink shadow-float md:px-10 md:py-20">
          <Lumiere className="opacity-[0.13]" />
          <div className="relative">
            <Mark size={56} className="mx-auto rounded-[13px] ring-1 ring-white/25" />
            <h2 className="mt-6 font-display text-[2.3rem] leading-[1.06] font-bold tracking-[-0.015em] text-balance md:text-[3.6rem]">
              Reprenez la main sur vos locations.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed opacity-85 md:text-[19px]">
              {app.nom} arrive sur l'App Store et Google Play.
            </p>
            <div className="mt-8 flex justify-center">
              <StoreButtons surMarque />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
