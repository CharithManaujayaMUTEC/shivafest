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
  const { t, rich } = useLang()
  return (
    <Reveal className={`stitle ${center ? 'center' : ''}`}>
      {bg && <span className="bgword" aria-hidden>{bg}</span>}
      <span className="kicker">{t(kicker)}</span>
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
    let w, h, raf, ps = []
    const resize = () => { w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight }
    const mk = (init) => ({ x: Math.random() * w, y: init ? Math.random() * h : h + 10, r: Math.random() * 1.8 + 0.4, v: Math.random() * 0.5 + 0.2, a: Math.random() * 6.28, hue: 28 + Math.random() * 25 })
    resize(); ps = Array.from({ length: count }, () => mk(true))
    const tick = () => {
      g.clearRect(0, 0, w, h); g.globalCompositeOperation = 'lighter'
      for (const p of ps) {
        p.y -= p.v; p.a += 0.02; p.x += Math.sin(p.a) * 0.35
        if (p.y < -10) Object.assign(p, mk(false))
        const o = Math.min(1, p.y / (h * 0.4))
        g.beginPath(); g.fillStyle = `hsla(${p.hue},100%,60%,${0.65 * o})`; g.shadowColor = `hsl(${p.hue},100%,55%)`; g.shadowBlur = 10
        g.arc(p.x, p.y, p.r, 0, 6.28); g.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    tick(); window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [count])
  return <canvas ref={ref} className="embers" aria-hidden />
}

export function Cursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer:fine)').matches) return
    let x = 0, y = 0, cx = 0, cy = 0, raf
    const mv = (e) => { x = e.clientX; y = e.clientY }
    const tick = () => { cx += (x - cx) * 0.14; cy += (y - cy) * 0.14; if (ref.current) ref.current.style.transform = `translate(${cx}px,${cy}px)`; raf = requestAnimationFrame(tick) }
    window.addEventListener('pointermove', mv); tick()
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
          <div className="loader-s">MAHA SHIVA RATHI</div>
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
