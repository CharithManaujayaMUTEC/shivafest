import { createContext, useContext, useEffect, useMemo, useState, Fragment } from 'react'
import TA from './i18n-ta.js'
import SI from './i18n-si.js'

export const LANGS = [
  { id: 'en', label: 'English', short: 'EN' },
  { id: 'ta', label: 'தமிழ்', short: 'த' },
  { id: 'si', label: 'සිංහල', short: 'සි' },
]
const DICT = { ta: TA, si: SI }
// night / early-morning words used in place of PM / AM
const AMPM = { ta: ['இரவு', 'அதிகாலை'], si: ['රාත්‍රී', 'අලුයම'] }

const Ctx = createContext({ lang: 'en', t: (s) => s, tm: (s) => s, rich: (s) => s, L: (o) => o?.en, setLang: () => {} })
export const useLang = () => useContext(Ctx)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { const l = localStorage.getItem('lang'); return LANGS.some((x) => x.id === l) ? l : 'en' } catch { return 'en' }
  })
  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang) } catch { /* ignore */ }
  }, [lang])

  const value = useMemo(() => {
    const D = DICT[lang]
    const t = (s) => {
      if (!D || !s) return s
      const v = D[s]
      if (v === undefined) { (window.__missing ||= new Set()).add(s); return s }
      return v
    }
    // inline content objects { en, ta, si }
    const L = (o) => (o == null ? '' : typeof o === 'string' ? t(o) : o[lang] ?? o.en)
    // 9:00 PM -> இரவு 9:00 / රාත්‍රී 9:00
    const tm = (s) => (AMPM[lang] ? s.replace(/(\d{1,2}(?::\d\d)?)\s?(AM|PM)/g, (_, n, ap) => `${AMPM[lang][ap === 'PM' ? 0 : 1]} ${n}`) : s)
    // "plain *emphasised* plain" -> JSX with <em>
    const rich = (s) => L(s).split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>))
    return { lang, t, tm, rich, L, setLang }
  }, [lang])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
