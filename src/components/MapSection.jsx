import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { useInView, AnimatePresence, motion } from 'framer-motion'
import { ZONES, PHASES } from '../data.js'
import { SectionTitle } from './Common.jsx'
import { fmtHour, activity } from '../scene/util.js'
import { useLang } from '../i18n.jsx'

const Scene = lazy(() => import('../scene/Scene.jsx'))
const OVERVIEW = { pos: [34, 30, 48], target: [-2, 2, 0] }

export default function MapSection() {
  const { t, tm } = useLang()
  const wrap = useRef(null)
  const inView = useInView(wrap, { margin: '200px' })
  const [seen, setSeen] = useState(false)
  const hourRef = useRef(21)
  const [hour, setHour] = useState(21)
  const [sel, setSel] = useState(null)
  const [focus, setFocus] = useState(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => { if (inView) setSeen(true) }, [inView])

  const setH = useCallback((v) => { hourRef.current = v; setHour(v) }, [])
  useEffect(() => {
    if (!playing) return
    let raf, last = performance.now()
    const tick = (now) => {
      const next = hourRef.current + ((now - last) / 1000) * 0.45; last = now
      if (next >= 30) { setH(30); setPlaying(false); return }
      setH(next); raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, setH])

  const choose = useCallback((id) => {
    if (!id) { setSel(null); setFocus({ ...OVERVIEW }); return }
    const z = ZONES.find((z) => z.id === id)
    setSel(id)
    const k = id === 'sunrise' ? 1 : 1.7; setFocus({ pos: [z.pos[0] + z.cam[0] * k, z.cam[1] * k, z.pos[2] + z.cam[2] * k], target: [z.pos[0], id === 'sunrise' ? 4 : 2.5, z.pos[2]] })
    // jump the clock to when this zone is at its best
    const best = { puja: 22, main: 26.5, dance: 26, sunrise: 29.4, crowd: 25.5 }[id]
    if (best !== undefined) { const a = activity(hourRef.current); if (a[id] < 0.5) setH(best) }
  }, [setH])

  const zone = ZONES.find((z) => z.id === sel)
  const phase = PHASES.find((p) => hour >= p.from && hour < p.to) || PHASES[PHASES.length - 1]
  const act = activity(hour)

  return (
    <section id="map" className="section map-sec">
      <div className="wrap">
        <SectionTitle kicker="Interactive 3D festival map" title="Walk the *grounds* before the night begins" />
        <p className="sub">{t('Drag · zoom · tap a pin · scrub the night')}</p>
      </div>

      <div className="map-stage" ref={wrap}>
        <div className="map-canvas">
          {seen ? (
            <Suspense fallback={<div className="map-loading">{t('Building the festival grounds…')}</div>}>
              <Scene hourRef={hourRef} selected={sel} onSelect={choose} focus={focus} idle={!sel} active={inView} t={t} />
            </Suspense>
          ) : <div className="map-loading">{t('Building the festival grounds…')}</div>}
        </div>

        <aside className="zones glass">
          <h4>{t('Zones')}</h4>
          {ZONES.map((z) => (
            <button key={z.id} className={`zrow ${sel === z.id ? 'on' : ''}`} onClick={() => choose(z.id)}>
              <span className="zn">{z.n}</span><span className="zt">{t(z.name)}</span>
              <i className="live" style={{ opacity: 0.15 + act[z.id] * 0.85, transform: `scale(${0.6 + act[z.id] * 0.6})` }} />
            </button>
          ))}
          <button className="zrow reset" onClick={() => choose(null)}>{t('↺ Reset view')}</button>
        </aside>

        <AnimatePresence mode="wait">
          {zone && (
            <motion.div key={zone.id} className="zinfo glass" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }} transition={{ duration: 0.45 }}>
              <button className="x" onClick={() => choose(null)} aria-label="Close">×</button>
              <span className="kicker">{t('Zone')} {zone.n}</span>
              <h3>{t(zone.name)}</h3>
              <p className="ta">{zone.ta}</p>
              
              <div className="tags">{zone.tags.map((g) => <span key={g}>{t(g)}</span>)}</div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="clock glass">
          <button className="play" onClick={() => { if (hour >= 29.95) setH(21); setPlaying(!playing) }} aria-label={playing ? 'Pause' : 'Play the night'}>{playing ? '❚❚' : '▶'}</button>
          <div className="clock-main">
            <div className="clock-top">
              <b>{tm(fmtHour(hour))}</b>
              <span><i className={`dot ${phase.kind}`} />{t('Phase')} {phase.n} · {t(phase.title)}</span>
            </div>
            <div className="track-wrap">
              <div className="ticks">{PHASES.map((p) => (<button key={p.n} className={`tick ${p.kind}`} style={{ left: `${((p.from - 21) / 9) * 100}%`, width: `${((p.to - p.from) / 9) * 100}%` }} onClick={() => { setPlaying(false); setH(p.from + 0.05) }} title={t(p.title)} />))}</div>
              <input type="range" min="21" max="30" step="0.02" value={hour} onChange={(e) => { setPlaying(false); setH(parseFloat(e.target.value)) }} aria-label="Time of night" />
            </div>
            <div className="clock-lbl"><span>{tm('9 PM')}</span><span>{tm('12 AM')}</span><span>{tm('3 AM')}</span><span>{tm('6 AM')}</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}
