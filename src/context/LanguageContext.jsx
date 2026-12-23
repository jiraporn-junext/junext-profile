import { useState, useEffect } from 'react'
import { LanguageContext } from './useLanguage'

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('lang') || 'sv'
    return 'sv'
  })

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang)
  }, [lang])

  const toggle = () => {
    const next = lang === 'sv' ? 'en' : 'sv'
    setLang(next)
    localStorage.setItem('lang', next)
  }

  return (
    <LanguageContext.Provider value={{ lang, toggle }}>
      {children}
    </LanguageContext.Provider>
  )
}
