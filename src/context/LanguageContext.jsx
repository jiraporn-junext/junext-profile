import { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext({ lang: 'sv', toggle: () => {} })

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

export function useLanguage() {
  return useContext(LanguageContext)
}
