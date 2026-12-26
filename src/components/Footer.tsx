import { Link } from 'react-router-dom'
import { app, editeur } from '../config/site'
import { Logotype } from './Mark'

const liens = [
  { label: 'Mentions légales', path: '/mentions-legales' },
  { label: 'Confidentialité', path: '/confidentialite' },
  { label: 'CGU', path: '/cgu' },
  { label: 'Support', path: '/support' },
  { label: 'Supprimer mon compte', path: '/supprimer-compte' },
]

/**
 * Le pied de page ne porte plus la ligne « Bailora est une application éditée
 * par… » (Noé, 26 décembre 2026) : il garde le copyright au nom de l'éditeur
 * légal et le lien « Mentions légales », où toute l'identité de l'éditeur est
 * écrite (ce qu'Apple vérifie pour le compte développeur en organisation, et
 * ce que la loi demande).
 *
 * Les liens : pas de « La société » ici (elle s'ouvre depuis les Mentions
 * légales et les CGU). « Supprimer mon compte » y est (Noé l'a remis le
 * 26 décembre 2026) : la page garde son adresse, /supprimer-compte, celle
 * donnée à Google Play.
 */
export function Footer() {
  const annee = new Date().getFullYear()
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <Link to="/" aria-label={`${app.nom}, accueil`} className="text-ink">
            <Logotype />
          </Link>
          <nav aria-label="Pied de page">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
              {liens.map(l => (
                <li key={l.path}>
                  <Link to={l.path} className="cale font-semibold text-ink-2 transition-colors hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-line pt-6 text-[13px] leading-relaxed text-ink-2">
          <p className="text-ink-3">
            © {annee} {editeur.nomLegal}. Tous droits réservés.
          </p>
          <p className="mt-1.5 text-ink-3">
            <a href="https://noecalmes.fr" target="_blank" rel="noopener" className="underline-offset-2 transition-colors hover:text-ink-2 hover:underline">
              Application et site web développés par Noé Calmes
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
