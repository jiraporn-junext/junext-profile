import { createContext, useContext } from 'react'

export const LanguageContext = createContext({ lang: 'sv', toggle: () => {} })

export function useLanguage() {
  return useContext(LanguageContext)
}
