import { createContext, useCallback, useContext, useEffect, useMemo, useState, Fragment } from 'react'
import TA from './i18n-ta.js'

const Ctx = createContext({ lang: 'en', t: (s) => s, tm: (s) => s, rich: (s) => s, toggle: () => {} })
export const useLang = () => useContext(Ctx)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => { try { return localStorage.getItem('lang') || 'en' } catch { return 'en' } })
  useEffect(() => {
    document.documentElement.lang = lang === 'ta' ? 'ta' : 'en'
    try { localStorage.setItem('lang', lang) } catch { /* ignore */ }
  }, [lang])

  const value = useMemo(() => {
    const t = (s) => {
      if (lang !== 'ta' || !s) return s
      const v = TA[s]
      if (v === undefined) { (window.__missing ||= new Set()).add(s); return s }
      return v
    }
    // 9:00 PM -> இரவு 9:00 ; 1 AM -> அதிகாலை 1
    const tm = (s) => (lang === 'ta' ? s.replace(/(\d{1,2}(?::\d\d)?)\s?(AM|PM)/g, (_, n, ap) => `${ap === 'PM' ? 'இரவு' : 'அதிகாலை'} ${n}`) : s)
    // "plain *emphasised* plain" -> JSX with <em>
    const rich = (s) => t(s).split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>))
    return { lang, t, tm, rich, toggle: () => setLang((l) => (l === 'en' ? 'ta' : 'en')) }
  }, [lang])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
