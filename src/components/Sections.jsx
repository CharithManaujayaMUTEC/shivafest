import { lazy, Suspense, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { Reveal, SectionTitle, Counter, Tilt } from './Common.jsx'
import { goto } from './Hero.jsx'
import { KolamRosette, GopuramSkyline } from './Tamil.jsx'
import { useLang } from '../i18n.jsx'
import { STATS, PILLARS, PHASES, INSTRUMENTALISTS, LINEUP_GROUPS, DANCES, GENRES, TIERS, WHY, ROLES, CONTACT_EMAIL, artistImg } from '../data.js'

const Cosmos = lazy(() => import('../scene/Cosmos.jsx'))

/* ───────────── Vision ───────────── */
export function About() {
  const { t } = useLang()
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '300px' })
  const [seen, setSeen] = useState(false)
  if (inView && !seen) setSeen(true)
  return (
    <section id="about" className="section about" ref={ref}>
      <div className="wrap about-grid">
        <div>
          <SectionTitle bg="இசை" kicker="The vision" title="One night. *Nine hours.*" />
          <div className="pillars">
            {PILLARS.map((p, i) => (<Reveal key={p.title} delay={0.1 * i} className="pillar"><span>0{i + 1}</span><h4>{t(p.title)}</h4></Reveal>))}
          </div>
        </div>
        <div className="cosmos">{seen && <Suspense fallback={null}><Cosmos active={inView} /></Suspense>}</div>
      </div>
      <div className="wrap stats">
        {STATS.map((s) => (<Reveal key={s.label} className="stat"><b><Counter to={s.value} suffix={t(s.suffix)} /></b><span>{t(s.label)}</span></Reveal>))}
      </div>
    </section>
  )
}

/* ───────────── Programme ───────────── */
const fmtRange = (a, b) => { const f = (h) => { const x = h % 24, ap = x >= 12 ? 'PM' : 'AM'; return `${x % 12 || 12} ${ap}` }; return `${f(a)} → ${f(b)}` }

export function Program() {
  const { t, tm } = useLang()
  const [open, setOpen] = useState(0)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <section id="program" className="section program">
      <div className="wrap">
        <SectionTitle bg="இரவு" kicker="Programme · 9 PM → 6 AM" title="Seven phases, from *dusk* to *dawn*" />
        <Reveal className="nightbar">
          {PHASES.map((p) => (<button key={p.n} className={p.kind} style={{ flex: p.to - p.from }} onClick={() => { setOpen(p.n - 1); goto(`ph${p.n}`) }}><b>{p.n}</b></button>))}
          <div className="nb-lbl"><span>{tm('9 PM')}</span><span>{tm('12 AM')}</span><span>{tm('3 AM')}</span><span>{tm('6 AM')}</span></div>
        </Reveal>
        <div className="timeline" ref={ref}>
          <div className="tl-line"><motion.i style={{ height: h }} /></div>
          {PHASES.map((p, i) => (
            <Reveal key={p.n} className={`phase ${p.kind} ${open === i ? 'open' : ''}`} id={`ph${p.n}`}>
              <button className="ph-head" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span className="ph-dot">{p.n}</span>
                <span className="ph-time">{tm(fmtRange(p.from, p.to))}</span>
                <span className="ph-title"><b>{t(p.title)}</b><em>{p.ta}</em></span>
                <span className="ph-plus">+</span>
              </button>
              <motion.div className="ph-body" initial={false} animate={{ height: open === i ? 'auto' : 0, opacity: open === i ? 1 : 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                <ul>{p.items.map(([tt, d]) => (<li key={tt}><time>{tt}</time><span>{t(d)}</span></li>))}</ul>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────── Artists ───────────── */
const ICON = { Drums: '🥁', Percussion: '🪘', 'Bass Guitar': '🎸', Keyboards: '🎹', 'Lead Guitar': '🎸', 'Rhythm Guitar': '🎸', Flute: '🪈', Violin: '🎻', Sitar: '🪕', Harmonium: '🎼' }
export function Lineup() {
  const { t } = useLang()
  return (
    <section id="lineup" className="section lineup">
      <div className="wrap">
        <SectionTitle bg="கலை" kicker="Artists & performers" title="A band of *fourteen*" />
        <Reveal><ul className="sounds">{GENRES.map((g) => <li key={g}>{t(g)}</li>)}</ul></Reveal>
        <div className="groups">
          {LINEUP_GROUPS.map((g, i) => (
            <Reveal key={g.id} delay={i * 0.08}><Tilt className="group glass"><b>{g.count ?? t('TBA')}</b><h4>{t(g.title)}</h4><em>{g.ta}</em></Tilt></Reveal>
          ))}
        </div>
        <Reveal><h3 className="sub-h">{t('The live band')}</h3></Reveal>
        <div className="band">
          {INSTRUMENTALISTS.map(([inst, name, img], i) => (
            <Reveal key={i} delay={(i % 7) * 0.05} y={24}>
              <Tilt className="artist photo">
                <img src={artistImg(img)} alt="" loading="lazy" decoding="async" />
                <span className="ico">{ICON[inst]}</span>
                <div className="cap"><small>{t(inst)}</small><b>{name === 'To be announced' ? t(name) : name}</b></div>
              </Tilt>
            </Reveal>
          ))}
        </div>
        <Reveal><h3 className="sub-h">{t('Vocal team')}</h3></Reveal>
        <div className="voices">
          {Array.from({ length: 8 }).map((_, i) => (
            <Reveal key={i} delay={i * 0.04} y={20}>
              <div className="voice photo"><img src={artistImg('v' + (i + 1))} alt="" loading="lazy" decoding="async" /><div className="cap"><small>{t('Vocalist')}</small><b>{String(i + 1).padStart(2, '0')}</b></div></div>
            </Reveal>
          ))}
        </div>

        <Reveal><h3 className="sub-h" id="dance">{t('Dance on stage')}</h3></Reveal>
        <div className="dances">
          {DANCES.map((d, i) => (
            <Reveal key={d.name} delay={i * 0.07}><Tilt className="dance glass photo"><img src={artistImg(d.img)} alt="" loading="lazy" decoding="async" /><span className="g">{d.glyph}</span><h4>{t(d.name)}</h4><em>{d.ta}</em></Tilt></Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────── Venue ───────────── */
export function Venue() {
  const { t } = useLang()
  const facts = [['Location', 'Trincomalee, Sri Lanka'], ['Heritage', 'Koneswaram Temple'], ['Finale', 'Sunrise on the shore']]
  return (
    <section id="venue" className="section venue">
      <div className="wrap venue-grid">
        <div>
          <SectionTitle bg="கடல்" kicker="The venue" title="Where Shiva meets *the sea*" />
          <dl className="facts">{facts.map(([k, v], i) => (<Reveal key={k} delay={i * 0.06} as="div" className="fact"><dt>{t(k)}</dt><dd>{t(v)}</dd></Reveal>))}</dl>
        </div>
        <Reveal className="mapframe glass">
          <iframe title="Trincomalee map" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=81.12%2C8.50%2C81.30%2C8.66&layer=mapnik&marker=8.5874%2C81.2153" />
          <span className="pinlbl">{t('Trincomalee')} · 8.59°N 81.22°E</span>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────── Partners ───────────── */
export function Partner() {
  const { t } = useLang()
  const mail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Maha Shiva Rathri · partnership enquiry')}&body=${encodeURIComponent('Hello,\n\nI would like to receive the partnership deck for Maha Shiva Rathri.\n\nName:\nCompany:\nPhone:\n')}`
  return (
    <section id="partner" className="section partner">
      <div className="wrap">
        <SectionTitle bg="துணை" kicker="For sponsors & investors" title="Back the *night*" center />
        <div className="why">
          {WHY.map((w, i) => (<Reveal key={w.t} delay={i * 0.08}><div className="why-i"><span>0{i + 1}</span><h4>{t(w.t)}</h4></div></Reveal>))}
        </div>
        <div className="tiers">
          {TIERS.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.1}>
              <Tilt className={`tier glass ${tier.hot ? 'hot' : ''}`}>
                {tier.hot && <span className="ribbon">{t('Headline')}</span>}
                <small>{tier.slots} {t(tier.slots > 1 ? 'slots' : 'slot')}</small>
                <h3>{t(tier.name)}</h3><em>{tier.ta}</em>
                <ul>{tier.perks.slice(0, 3).map((p) => <li key={p}>{t(p)}</li>)}</ul>
                <a className="btn sm" href={mail}>{t('Request details')}</a>
              </Tilt>
            </Reveal>
          ))}
        </div>
        <Reveal className="deck"><a className="btn" href={mail}>{t('Request the investor deck')}</a></Reveal>
      </div>
    </section>
  )
}

/* ───────────── Join ───────────── */
export function Join() {
  const { t } = useLang()
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    const body = `Name: ${f.name}\nRole: ${f.role}\nEmail: ${f.email}\nPhone: ${f.phone}\nLink (portfolio / video): ${f.link}\n\n${f.msg}`
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Maha Shiva Rathri · ' + f.role)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  return (
    <section id="join" className="section join">
      <div className="wrap join-grid">
        <div>
          <SectionTitle bg="வா" kicker="Participate" title="Join the *stage*" />
          <ul className="open-roles">{['Sitar player (open slot)', 'Dancers & choreographers', 'Vocalists', 'DJ / console artist', 'Volunteers & stage crew'].map((r) => (<Reveal as="li" key={r}>{t(r)}</Reveal>))}</ul>
        </div>
        <Reveal className="form glass">
          {sent ? (
            <div className="thanks"><span>ஓம்</span><h3>{t('Thank you')}</h3><p>{t('Your email app should have opened with your details. If not, write to')} <b>{CONTACT_EMAIL}</b></p><button className="btn ghost sm" onClick={() => setSent(false)}>{t('Send another')}</button></div>
          ) : (
            <form onSubmit={submit}>
              <label>{t('Full name')}<input name="name" required placeholder={t('Your name')} /></label>
              <label>{t('I am a…')}<select name="role" defaultValue={ROLES[0]}>{ROLES.map((r) => <option key={r} value={r}>{t(r)}</option>)}</select></label>
              <div className="two"><label>{t('Email')}<input name="email" type="email" required placeholder="you@email.com" /></label><label>{t('Phone')}<input name="phone" placeholder="+94 …" /></label></div>
              <label>{t('Portfolio / YouTube link')}<input name="link" placeholder="https://" /></label>
              <label>{t('Tell us more')}<textarea name="msg" rows="4" placeholder={t("Your style, experience, what you'd like to perform…")} /></label>
              <button className="btn" type="submit">{t('Send application')}</button>
            </form>
          )}
        </Reveal>
      </div>
      <GopuramSkyline />
    </section>
  )
}

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer">
      <div className="om-wrap"><KolamRosette size={360} /><div className="om-big">ஓம்</div></div>
      <p>MAHA SHIVA RATHRI</p>
      <p className="muted">{t('A festival of Tamil music, dance & devotion · Trincomalee, Sri Lanka')}</p>
      <p className="muted small">© {new Date().getFullYear()} Maha Shiva Rathri. {t('All rights reserved.')}</p>
    </footer>
  )
}
