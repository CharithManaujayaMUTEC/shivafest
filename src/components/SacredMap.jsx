import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SectionTitle } from './Common.jsx'
import { useLang } from '../i18n.jsx'
import { SITES, SITE_KINDS, SACRED_UI as U } from '../heritage.js'
import { LK_PATH, LK_VIEW, lkXY } from '../lanka-path.js'

/* Sacred Lanka: every Shiva shrine and Ravana site on one island map.
   Each card keeps the documented history apart from the legend. */

const ease = [0.16, 1, 0.3, 1]

function Pin({ s, on, dim, onPick }) {
  const { L } = useLang()
  const [x, y] = lkXY(s.lat, s.lon)
  return (
    <g className={`sp ${s.kind} ${on ? 'on' : ''} ${dim ? 'dim' : ''}`} transform={`translate(${x} ${y})`} onClick={() => onPick(s.id)}
      role="button" tabIndex={dim ? -1 : 0} aria-label={L(s.name)} aria-pressed={on}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(s.id) } }}>
      <circle className="sp-hit" r="20" />
      {on && <circle className="sp-ring" r="16" />}
      {s.kind === 'shiva'
        ? <circle className="sp-mark" r={on ? 8 : 6} />
        : <rect className="sp-mark" x={on ? -6.5 : -5} y={on ? -6.5 : -5} width={on ? 13 : 10} height={on ? 13 : 10} rx="2" transform="rotate(45)" />}
      {s.festival && <circle className="sp-fest" r="12" />}
    </g>
  )
}

export default function SacredMap() {
  const { L, lang } = useLang()
  const [kind, setKind] = useState('all')
  const [pick, setPick] = useState('koneswaram')
  const list = useMemo(() => SITES.filter((s) => kind === 'all' || s.kind === kind), [kind])
  const cur = SITES.find((s) => s.id === pick) || list[0]
  const choose = (k) => { setKind(k); if (k !== 'all' && cur.kind !== k) setPick(SITES.find((s) => s.kind === k).id) }

  return (
    <section id="sacred" className="section sacred">
      <div className="wrap">
        <SectionTitle bg="இலங்கை" kicker={U.kicker} title={U.title} />
        <p className="sa-intro">{L(U.intro)}</p>

        <div className="sa-grid">
          <div className="sa-map">
            <svg viewBox={`0 0 ${LK_VIEW.w} ${LK_VIEW.h}`} role="group" aria-label={L(U.kicker)}>
              <defs>
                <radialGradient id="saLand" cx="55%" cy="45%" r="70%"><stop offset="0" stopColor="#16244f" /><stop offset="1" stopColor="#0a1230" /></radialGradient>
                <pattern id="saGrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(169,193,255,.06)" /></pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#saGrid)" />
              <path d={LK_PATH} className="sa-glow" />
              <path d={LK_PATH} fill="url(#saLand)" className="sa-land" />
              {SITES.map((s) => (<Pin key={s.id} s={s} on={s.id === cur.id} dim={kind !== 'all' && s.kind !== kind} onPick={setPick} />))}
            </svg>
            <div className="sa-key">
              <span><i className="k-shiva" />{L(SITE_KINDS.shiva)}</span>
              <span><i className="k-ravana" />{L(SITE_KINDS.ravana)}</span>
              <span><i className="k-fest" />{L(U.festival)}</span>
            </div>
          </div>

          <div className="sa-side">
            <div className="sa-chips" role="tablist">
              {['all', 'shiva', 'ravana'].map((k) => (
                <button key={k} role="tab" aria-selected={kind === k} className={kind === k ? 'on' : ''} onClick={() => choose(k)}>
                  {k === 'all' ? L(U.all) : L(SITE_KINDS[k])}<small>{k === 'all' ? SITES.length : SITES.filter((s) => s.kind === k).length}</small>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.article key={cur.id + lang} className={`sa-card ${cur.kind}`} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease }}>
                <span className="sa-kind">{L(SITE_KINDS[cur.kind])}{cur.festival && <> · {L(U.festival)}</>}</span>
                <h3>{L(cur.name)}</h3>
                <p className="sa-place">{L(cur.place)} · {cur.lat.toFixed(2)}°N {cur.lon.toFixed(2)}°E</p>
                <div className="sa-block is-fact"><b>{L(U.fact)}</b><p>{L(cur.fact)}</p></div>
                <div className={`sa-block is-legend ${cur.legend ? '' : 'none'}`}><b>{L(U.legend)}</b><p>{cur.legend ? L(cur.legend) : L(U.noLegend)}</p></div>
              </motion.article>
            </AnimatePresence>

            <ul className="sa-list">
              {list.map((s) => (
                <li key={s.id}><button className={`${s.kind} ${s.id === cur.id ? 'on' : ''}`} onClick={() => setPick(s.id)}><i />{L(s.name)}<small>{L(s.place).split(' · ')[0]}</small></button></li>
              ))}
            </ul>
            <p className="sa-note">{L(U.note)}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
