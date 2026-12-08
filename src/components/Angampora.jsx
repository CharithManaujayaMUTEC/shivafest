import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SectionTitle, Reveal } from './Common.jsx'
import { useLang } from '../i18n.jsx'
import { ANGAMPORA as A, SACRED_UI as U } from '../heritage.js'

/* Angampora: origins, history, techniques, culture and weapons.
   Legend and record are labelled apart, as on the Sacred Lanka map. */

const ease = [0.16, 1, 0.3, 1]

// two crossed blades over a shield: a quiet mark for the section
function Blades() {
  return (
    <svg className="ang-mark" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="100" cy="100" r="92" strokeWidth="1" opacity=".35" strokeDasharray="2 8" />
      <path d="M100 52c22 10 38 12 46 12 0 44-16 72-46 88-30-16-46-44-46-88 8 0 24-2 46-12Z" strokeWidth="2" opacity=".55" />
      <path d="M40 40l112 112M160 40L48 152" strokeWidth="3" />
      <path d="M140 150l18 6-6-18M60 150l-18 6 6-18" strokeWidth="2" />
      <path d="M50 30l-12 12M150 30l12 12" strokeWidth="5" />
    </svg>
  )
}

export default function Angampora() {
  const { L, lang } = useLang()
  const [open, setOpen] = useState(0)
  const c = A.cards[open]
  return (
    <section id="angampora" className="section angampora">
      <div className="wrap">
        <div className="ang-top">
          <div>
            <SectionTitle bg="அங்கம்" kicker={A.kicker} title={A.title} />
            <p className="ang-intro">{L(A.intro)}</p>
          </div>
          <Blades />
        </div>

        <div className="ang-grid">
          <div className="ang-tabs" role="tablist">
            {A.cards.map((x, i) => (
              <button key={x.id} role="tab" aria-selected={open === i} className={open === i ? 'on' : ''} onClick={() => setOpen(i)}>
                <span>{x.n}</span>{L(x.h)}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={c.id + lang} className="ang-panel" role="tabpanel" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.45, ease }}>
              <h3>{L(c.h)}</h3>
              {c.legend && <div className="sa-block is-legend"><b>{L(U.legend)}</b><p>{L(c.legend)}</p></div>}
              <div className="sa-block is-fact"><b>{L(U.fact)}</b><p>{L(c.fact)}</p></div>
            </motion.div>
          </AnimatePresence>
        </div>

        <h3 className="ang-wh">{L(A.weaponsH)}</h3>
        <div className="ang-weapons">
          {A.weapons.map((w, i) => (
            <Reveal key={w.n} delay={0.05 * i} className="weapon">
              <b>{lang === 'si' ? w.si : lang === 'ta' ? w.ta : w.n}</b>
              {L(w.d) !== (lang === 'si' ? w.si : lang === 'ta' ? w.ta : w.n) && <span>{L(w.d)}</span>}
              {lang === 'en' && <em lang="si">{w.si}</em>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
