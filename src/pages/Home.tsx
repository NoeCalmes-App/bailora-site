import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Header } from '../components/Header'
import { Histoire } from '../components/Histoire'
import { Gains } from '../components/Gains'
import { Fin } from '../components/Fin'
import { Footer } from '../components/Footer'
import { usePageMeta } from '../lib/usePageMeta'

export default function Home() {
  usePageMeta(null)
  const { hash } = useLocation()
  // Arrivé par « Télécharger l'application » depuis une autre page : après le
  // retour en haut de usePageMeta, on descend au bloc de téléchargement.
  useEffect(() => {
    if (hash === '#telecharger') document.getElementById('telecharger')?.scrollIntoView({ block: 'start' })
  }, [hash])
  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <main>
        <Histoire />
        <Gains />
        <Fin />
      </main>
      <Footer />
    </div>
  )
}
