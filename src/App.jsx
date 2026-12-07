import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { Loader, Cursor } from './components/Common.jsx'
import Hero, { Nav, Marquee } from './components/Hero.jsx'
import { KolamBorder } from './components/Tamil.jsx'
import MapSection from './components/MapSection.jsx'
import { About, Program, Lineup, Venue, Partner, Join, Footer } from './components/Sections.jsx'

export default function App() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const l = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 })
    window.__lenis = l
    let raf; const tick = (t) => { l.raf(t); raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    const t = setTimeout(() => setReady(true), 6000) // never block on a slow video
    return () => { cancelAnimationFrame(raf); l.destroy(); clearTimeout(t); window.__lenis = null }
  }, [])
  return (
    <>
      <Loader ready={ready} />
      <Cursor />
      <Nav />
      <main>
        <Hero onReady={() => setReady(true)} />
        <Marquee />
        <About />
        <KolamBorder className="sep" />
        <MapSection />
        <Program />
        <Lineup />
        <Venue />
        <KolamBorder className="sep" color="var(--fire)" />
        <Partner />
        <Join />
      </main>
      <Footer />
    </>
  )
}
