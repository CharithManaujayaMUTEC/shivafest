import { useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { STORY, STORY_TITLE, STORY_CLOSE, STORY_SIGN } from '../data.js'
import { useLang } from '../i18n.jsx'
import { KolamBorder } from './Tamil.jsx'

/* The story behind the night: sticky moonlit Lanka map that pushes in on Trincomalee
   while the chapters scroll past. */

const ease = [0.16, 1, 0.3, 1]

function Chapter({ c, i, onEnter }) {
  const { t, rich } = useLang()
  return (
    <motion.article className="chapter" onViewportEnter={() => onEnter(i)} viewport={{ margin: '-45% 0px -45% 0px' }}>
      <motion.div className="ch-head" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1, ease }}>
        <span className="ch-n">{c.n}</span>
        <div><h3>{t(c.name)}</h3><em>{c.ta}</em></div>
      </motion.div>
      {c.p.map((p, k) => (
        <motion.p key={k} className={k === 0 ? 'lead' : ''} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 1, ease, delay: 0.08 * k }}>{rich(p)}</motion.p>
      ))}
    </motion.article>
  )
}

export default function Story() {
  const { t, rich } = useLang()
  const body = useRef(null)
  const [active, setActive] = useState(0)
  const zoom = useSpring(STORY[0].zoom, { stiffness: 40, damping: 18 })
  const enter = (i) => { setActive(i); zoom.set(STORY[i].zoom) }
  const scale = useTransform(zoom, [0, 1], [1, 1.85])
  const glow = useTransform(zoom, [0, 1], [0.35, 1])
  // slow drift over the whole story
  const { scrollYProgress } = useScroll({ target: body, offset: ['start end', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], ['3%', '-3%'])
  const bar = useTransform(scrollYProgress, [0.15, 0.85], [0, 1], { clamp: true })

  return (
    <section id="story" className="story">
      <div className="wrap">
        <motion.div className="story-top" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.2, ease }}>
          <span className="kicker">{t('The story')}</span>
          <h2 className="story-title">{rich(STORY_TITLE)}</h2>
        </motion.div>

        <div className="story-grid" ref={body}>
          <div className="story-map">
            <div className="sm-frame">
              <motion.div className="sm-pan" style={{ scale, y: drift }}>
                <img src="/lanka-map.jpg" alt="Moonlit map of Sri Lanka with Trincomalee and Thirukoneswaram marked on the east coast" loading="lazy" decoding="async" />
                <motion.span className="sm-pulse" style={{ opacity: glow }} />
              </motion.div>
              <div className="sm-shade" />
              <div className="sm-meta">
                <span className="sm-place">{t('Trincomalee')}</span>
                <span className="sm-sub">{t('East coast · Sri Lanka')} · 8.58°N 81.23°E</span>
              </div>
              <ol className="sm-steps" aria-hidden>
                {STORY.map((c, i) => (<li key={c.n} className={i === active ? 'on' : i < active ? 'done' : ''}><span>{c.n}</span></li>))}
              </ol>
              <div className="sm-bar"><motion.i style={{ scaleY: bar }} /></div>
            </div>
          </div>

          <div className="story-text">
            {STORY.map((c, i) => <Chapter key={c.n} c={c} i={i} onEnter={enter} />)}
          </div>
        </div>
      </div>

      <div className="story-close">
        <KolamBorder className="sep story-kolam" />
        <motion.p className="sc-line" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 1.3, ease }}>{rich(STORY_CLOSE)}</motion.p>
        <motion.p className="sc-sign" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.4 }}>
          <b>MAHA SHIVA RATHRI</b><span>·</span>{t(STORY_SIGN)}
        </motion.p>
      </div>
    </section>
  )
}
