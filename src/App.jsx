import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { Loader, Cursor } from './components/Common.jsx'
import Hero, { Nav, Marquee, Finale } from './components/Hero.jsx'
import Story from './components/Story.jsx'
import { KolamBorder } from './components/Tamil.jsx'
import MapSection from './components/MapSection.jsx'
import SacredMap from './components/SacredMap.jsx'
import Angampora from './components/Angampora.jsx'
import { About, Program, Lineup, Venue, Partner, Join, Footer } from './components/Sections.jsx'

export default function App() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const l = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 })
    window.__lenis = l
    let raf; const tick = (t) => { l.raf(t); raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    const t = setTimeout(() => setReady(true), 6000) // never block on a slow video
    // magnetic buttons
    const fine = window.matchMedia('(pointer:fine)').matches
    const mv = (e) => {
      const b = e.target.closest?.('.btn'); document.querySelectorAll('.btn.mag').forEach((x) => { if (x !== b) { x.classList.remove('mag'); x.style.setProperty('--tx', '0px'); x.style.setProperty('--ty', '0px') } })
      if (!b) return
      const r = b.getBoundingClientRect(); b.classList.add('mag')
      b.style.setProperty('--tx', `${(e.clientX - r.left - r.width / 2) * 0.22}px`); b.style.setProperty('--ty', `${(e.clientY - r.top - r.height / 2) * 0.3}px`)
    }
    if (fine) window.addEventListener('pointermove', mv, { passive: true })
    return () => { cancelAnimationFrame(raf); l.destroy(); clearTimeout(t); window.__lenis = null; window.removeEventListener('pointermove', mv) }
  }, [])
  return (
    <>
      <Loader ready={ready} />
      <Cursor />
      <Nav />
      <main>
        <Hero onReady={() => setReady(true)} />
        <Story />
        <SacredMap />
        <Marquee />
        <About />
        <KolamBorder className="sep" />
        <MapSection />
        <Program />
        <Lineup />
        <Angampora />
        <Venue />
        <KolamBorder className="sep" color="var(--fire)" />
        <Partner />
        <Join />
        <Finale />
      </main>
      <Footer />
    </>
  )
}
