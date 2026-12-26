import { Header } from '../components/Header'
import { Histoire } from '../components/Histoire'
import { Gains } from '../components/Gains'
import { Fin } from '../components/Fin'
import { Footer } from '../components/Footer'
import { usePageMeta } from '../lib/usePageMeta'

export default function Home() {
  usePageMeta(null)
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
