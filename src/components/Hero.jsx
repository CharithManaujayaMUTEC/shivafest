import { Fragment, useEffect, useRef, useState } from 'react'
import { startMusic, stopMusic } from '../audio.js'
import { motion, useScroll, useTransform, useSpring, useMotionValue, useAnimationFrame } from 'framer-motion'
import { EVENT_START, NAV } from '../data.js'
import { Embers } from './Common.jsx'
import { useLang, LANGS } from '../i18n.jsx'
import { Trishul } from './Tamil.jsx'

// data-saver or slow connections get the 720p encode (~0.2 MB instead of ~0.85 MB)
const conn = typeof navigator !== 'undefined' ? navigator.connection : null
const SMALL = !!conn && (conn.saveData || /(^|-)2g|3g/.test(conn.effectiveType || ''))

export const goto = (id) => {
  const el = document.getElementById(id); if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -40, duration: 1.8 }); else el.scrollIntoView({ behavior: 'smooth' })
}

function useCountdown() {
  const [t, setT] = useState(() => new Date(EVENT_START) - Date.now())
  useEffect(() => { const i = setInterval(() => setT(new Date(EVENT_START) - Date.now()), 1000); return () => clearInterval(i) }, [])
  const s = Math.max(0, Math.floor(t / 1000))
  return [['Days', Math.floor(s / 86400)], ['Hours', Math.floor(s / 3600) % 24], ['Min', Math.floor(s / 60) % 60], ['Sec', s % 60]]
}

export function Nav() {
  const { t, lang, setLang } = useLang()
  const [solid, setSolid] = useState(false), [open, setOpen] = useState(false), [hide, setHide] = useState(false), [on, setOn] = useState('')
  const { scrollYProgress } = useScroll()
  const prog = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  useEffect(() => {
    let last = window.scrollY
    const f = () => { const y = window.scrollY; setSolid(y > 60); setHide(y > 400 && y > last + 4 ? true : y < last - 4 ? false : (h) => h); last = y }
    f(); window.addEventListener('scroll', f, { passive: true })
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setOn(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', f); io.disconnect() }
  }, [])
  const go = (id) => { setOpen(false); goto(id) }
  return (
    <header className={`nav ${solid ? 'solid' : ''} ${hide && !open ? 'hide' : ''}`}>
      <motion.div className="progress" style={{ scaleX: prog }} />
      <button className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><span><Trishul size={22} color="#000" /></span> MAHA SHIVA RATHRI</button>
      <nav className={open ? 'open' : ''}>
        {NAV.map(([id, label]) => (<button key={id} className={on === id ? 'on' : ''} onClick={() => go(id)}>{t(label)}</button>))}
      </nav>
      <button className="btn sm nav-cta" onClick={() => go('join')}>{t('Perform with us')}</button>
      <div className="lang" role="group" aria-label="Language / மொழி / භාෂාව">
        {LANGS.map((l) => (<button key={l.id} lang={l.id} className={lang === l.id ? 'on' : ''} aria-pressed={lang === l.id} title={l.label} onClick={() => setLang(l.id)}><span className="full">{l.label}</span><span className="short">{l.short}</span></button>))}
      </div>
      <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}><i /><i /></button>
    </header>
  )
}

export default function Hero({ onReady }) {
  const ref = useRef(null), vid = useRef(null)
  const [muted, setMuted] = useState(true)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.25])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const lift = useTransform(scrollYProgress, [0, 1], [0, -120])
  const toggle = () => { if (muted) { startMusic(); setMuted(false) } else { stopMusic(); setMuted(true) } }
  // pause the background video once the hero is scrolled away or the tab is hidden
  useEffect(() => {
    const v = vid.current, sec = ref.current; if (!v || !sec) return
    let seen = true
    const sync = () => { if (seen && !document.hidden) v.play().catch(() => {}); else v.pause() }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync() }); io.observe(sec)
    document.addEventListener('visibilitychange', sync)
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', sync) }
  }, [])
  return (
    <section className="hero" ref={ref} id="top">
      <motion.div className="hero-media" style={{ scale }}>
        <video ref={vid} src={SMALL ? '/hero-sm.mp4' : '/hero.mp4'} poster="/poster.jpg" autoPlay muted loop playsInline preload="auto" onCanPlay={onReady} onError={onReady} />
      </motion.div>
      <div className="hero-shade" />
      <Embers count={60} />
      <motion.div className="hero-copy solo" style={{ opacity: fade, y: lift }}>
        <h1 aria-label="Maha Shiva Rathri">
          <span className="h1-en"><Letters words={[['Maha'], ['Shiva', true], ['Rathri']]} delay={2.7} /></span>
        </h1>
      </motion.div>
      <button className="sound solo" onClick={toggle} aria-label={muted ? 'Turn sound on' : 'Turn sound off'} title={muted ? 'Sound on' : 'Sound off'}>
        <span className={`eq ${muted ? '' : 'on'}`}><i /><i /><i /><i /></span>
      </button>
      <div className="scroll-cue solo" aria-hidden><span /></div>
    </section>
  )
}

function Letters({ words, delay = 0 }) {
  let n = 0
  return words.map(([w, hot], wi) => (
    <Fragment key={wi}>
      <span className="word">
        {[...w].map((ch, i) => { const k = n++; const el = (
          <motion.span key={i} className="ch" initial={{ y: '110%', rotate: 8, opacity: 0 }} animate={{ y: '0%', rotate: 0, opacity: 1 }} transition={{ delay: delay + k * 0.045, duration: 1, ease: [0.16, 1, 0.3, 1] }}>{ch}</motion.span>
        ); return hot ? <em key={i}>{el}</em> : el })}
      </span>
      {wi < words.length - 1 && ' '}
    </Fragment>
  ))
}

// marquee whose speed and direction follow the scroll velocity
export function Marquee() {
  const { t } = useLang()
  const w = ['தமிழ்', 'Hip-hop', 'Live band', 'Parai', 'EDM', 'Bharatanatyam', 'Rock', 'Trincomalee', 'Carnatic fusion', 'Sunrise']
  const track = useRef(null), x = useMotionValue(0), dir = useRef(1), w3 = useRef(0), vis = useRef(true)
  // measure once (and on resize / language change) instead of forcing layout every frame; idle when off screen
  useEffect(() => {
    const el = track.current; if (!el) return
    const ro = new ResizeObserver(() => { w3.current = 0 }); ro.observe(el)
    const io = new IntersectionObserver(([e]) => { vis.current = e.isIntersecting }); io.observe(el)
    return () => { ro.disconnect(); io.disconnect() }
  }, [])
  useAnimationFrame((_, dt) => {
    const el = track.current; if (!el || !vis.current) return
    const v = window.__lenis?.velocity || 0
    if (v > 0.5) dir.current = 1; else if (v < -0.5) dir.current = -1
    const third = w3.current || (w3.current = el.scrollWidth / 3)
    let nx = x.get() - dir.current * (dt / 1000) * (60 + Math.min(Math.abs(v) * 40, 900))
    if (nx <= -third) nx += third; if (nx > 0) nx -= third
    x.set(nx)
  })
  return (
    <div className="marquee" aria-hidden>
      <motion.div ref={track} className="track" style={{ x }}>{[...w, ...w, ...w].map((x, i) => (<span key={i}>{t(x)}<i>✦</i></span>))}</motion.div>
    </div>
  )
}

// closing call to action near the end of the page: everything that used to sit in the hero
export function Finale() {
  const { t, rich } = useLang()
  const cd = useCountdown()
  const fade = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' } }
  return (
    <section id="finale" className="finale section">
      <div className="fin-media" aria-hidden><img src="/poster.jpg" alt="" loading="lazy" decoding="async" /></div>
      <Embers count={40} />
      <div className="wrap fin-copy">
        <motion.p className="eyebrow" {...fade} transition={{ duration: 0.9 }}>{t('Trincomalee · Sri Lanka · 9 PM → 6 AM')}</motion.p>
        <motion.p className="fin-ta" {...fade} transition={{ duration: 0.9, delay: 0.05 }}>மகா சிவராத்திரி</motion.p>
        <motion.h2 {...fade} transition={{ duration: 1.1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}>{rich('Be there when the *drums* begin')}</motion.h2>
        <motion.p className="hero-date" {...fade} transition={{ duration: 0.9, delay: 0.2 }}><b>{t('6 March 2027')}</b><span>{t('Doors 9 PM')}</span></motion.p>
        <motion.p className="tagline" initial={{ opacity: 0, rotate: -6 }} whileInView={{ opacity: 1, rotate: -1.5 }} viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.8 }}>{t('Future sound.')}</motion.p>
        <motion.div className="cd" {...fade} transition={{ duration: 0.9, delay: 0.35 }}>
          {cd.map(([l, v]) => (<div key={l}><b>{String(v).padStart(2, '0')}</b><small>{t(l)}</small></div>))}
        </motion.div>
        <motion.div className="cta" {...fade} transition={{ duration: 0.9, delay: 0.45 }}>
          <button className="btn" onClick={() => goto('map')}>{t('Explore the festival in 3D')}</button>
          <button className="btn ghost" onClick={() => goto('partner')}>{t('Partner with us')}</button>
        </motion.div>
      </div>
    </section>
  )
}
