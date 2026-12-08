import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate, AnimatePresence } from 'framer-motion'
import { useLang } from '../i18n.jsx'

export function Reveal({ children, delay = 0, y = 40, className = '', as = 'div', ...rest }) {
  const M = motion[as] || motion.div
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }} {...rest}>{children}</M>
  )
}

export function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => { if (inView) { const c = animate(0, to, { duration: 2, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) }); return () => c.stop() } }, [inView, to])
  return <span ref={ref}>{v}{suffix}</span>
}

export function SectionTitle({ kicker, ta, title, center, bg }) {
  const { L, rich } = useLang()
  return (
    <Reveal className={`stitle ${center ? 'center' : ''}`}>
      {bg && <span className="bgword" aria-hidden>{bg}</span>}
      <span className="kicker">{L(kicker)}</span>
      <motion.span className="h2-mask" initial="hide" whileInView="show" viewport={{ once: true, margin: '-40px' }}><motion.h2 variants={{ hide: { y: '105%' }, show: { y: '0%' } }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}>{rich(title)}</motion.h2></motion.span>
      {ta && <p className="ta">{ta}</p>}
    </Reveal>
  )
}

// floating embers drawn on a cheap 2D canvas
export function Embers({ count = 70 }) {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current, g = cv.getContext('2d')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const n = window.innerWidth < 800 ? Math.round(count * 0.45) : count
    // one pre-blurred glow sprite instead of shadowBlur per particle (shadowBlur is very slow)
    const spr = document.createElement('canvas'); spr.width = spr.height = 32
    const sg = spr.getContext('2d'), grd = sg.createRadialGradient(16, 16, 0, 16, 16, 16)
    grd.addColorStop(0, 'rgba(156, 181, 239,1)'); grd.addColorStop(0.25, 'rgba(77, 110, 218,.8)'); grd.addColorStop(1, 'rgba(60, 96, 215,0)')
    sg.fillStyle = grd; sg.fillRect(0, 0, 32, 32)
    let w, h, raf = 0, on = true, ps = []
    const resize = () => { w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight }
    const mk = (init) => ({ x: Math.random() * w, y: init ? Math.random() * h : h + 10, r: Math.random() * 1.8 + 0.4, v: Math.random() * 0.5 + 0.2, a: Math.random() * 6.28 })
    resize(); ps = Array.from({ length: n }, () => mk(true))
    const tick = () => {
      g.clearRect(0, 0, w, h); g.globalCompositeOperation = 'lighter'
      for (const p of ps) {
        p.y -= p.v; p.a += 0.02; p.x += Math.sin(p.a) * 0.35
        if (p.y < -10) Object.assign(p, mk(false))
        g.globalAlpha = 0.75 * Math.min(1, p.y / (h * 0.4))
        const s = p.r * 7; g.drawImage(spr, p.x - s / 2, p.y - s / 2, s, s)
      }
      raf = on ? requestAnimationFrame(tick) : 0
    }
    const play = (v) => { on = v && !document.hidden; if (on && !raf) raf = requestAnimationFrame(tick) }
    const io = new IntersectionObserver(([e]) => play(e.isIntersecting)); io.observe(cv)
    const vis = () => play(!document.hidden)
    document.addEventListener('visibilitychange', vis); window.addEventListener('resize', resize)
    return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); document.removeEventListener('visibilitychange', vis); window.removeEventListener('resize', resize) }
  }, [count])
  return <canvas ref={ref} className="embers" aria-hidden />
}

export function Cursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer:fine)').matches) return
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0
    // only animates while the glow is catching up to the pointer, then sleeps
    const tick = () => {
      cx += (x - cx) * 0.14; cy += (y - cy) * 0.14
      if (ref.current) ref.current.style.transform = `translate3d(${cx}px,${cy}px,0)`
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(tick) : 0
    }
    const mv = (e) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(tick) }
    window.addEventListener('pointermove', mv, { passive: true })
    return () => { window.removeEventListener('pointermove', mv); cancelAnimationFrame(raf) }
  }, [])
  return <div ref={ref} className="cursor-glow" aria-hidden />
}

export function Loader({ ready }) {
  const [show, setShow] = useState(true)
  const [p, setP] = useState(0)
  useEffect(() => { const c = animate(0, 100, { duration: 2.6, ease: 'easeInOut', onUpdate: (v) => setP(Math.round(v)) }); return () => c.stop() }, [])
  useEffect(() => { if (ready && p >= 100) { const t = setTimeout(() => setShow(false), 350); return () => clearTimeout(t) } }, [ready, p])
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="loader" exit={{ opacity: 0, scale: 1.06 }} transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}>
          <Embers count={40} />
          <motion.div className="om" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4 }}>ஓம்</motion.div>
          <div className="loader-t">மகா சிவராத்திரி</div>
          <div className="loader-s">MAHA SHIVA RATHRI</div>
          <div className="loader-bar"><i style={{ width: `${p}%` }} /></div>
          <div className="loader-p">{p}%</div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Tilt({ children, className = '' }) {
  const ref = useRef(null)
  const move = (e) => {
    const el = ref.current, r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
    el.style.setProperty('--rx', `${(0.5 - py) * 12}deg`); el.style.setProperty('--ry', `${(px - 0.5) * 14}deg`)
    el.style.setProperty('--mx', `${px * 100}%`); el.style.setProperty('--my', `${py * 100}%`)
  }
  const leave = () => { const el = ref.current; el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg') }
  return <div ref={ref} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>{children}</div>
}
