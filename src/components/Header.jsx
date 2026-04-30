import { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../i18n/translations'

function DarkModeToggle() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return true
    const stored = localStorage.getItem('theme')
    if (stored) return stored === 'dark'
    return true
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <button
      onClick={() => setDark(!dark)}
      className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-full border border-white/50 dark:border-gray-600/50 bg-white/30 dark:bg-gray-800/50 hover:bg-white/50 dark:hover:bg-gray-700/50 transition-all text-base"
      aria-label="Toggle dark mode"
    >
      {dark ? '☀️' : '🌙'}
    </button>
  )
}

function LangToggle() {
  const { lang, toggle } = useLanguage()
  return (
    <button
      onClick={toggle}
      className="flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full border border-white/50 dark:border-gray-600/50 bg-white/30 dark:bg-gray-800/50 hover:bg-white/50 dark:hover:bg-gray-700/50 text-gray-600 dark:text-gray-300 transition-all tracking-wide"
      aria-label="Switch language"
    >
      {lang === 'sv' ? 'EN' : 'SV'}
    </button>
  )
}

export default function Header() {
  const { lang } = useLanguage()
  const tr = translations[lang].nav

  return (
    <header className="w-full backdrop-blur-md bg-white/40 dark:bg-gray-900/60 border-b border-white/50 dark:border-gray-700/50 shadow-sm" style={{ position: 'relative', zIndex: 10 }}>
      <div className="max-w-4xl mx-auto px-6 py-5 flex items-center gap-4">
        <div className="flex items-center flex-shrink-0">
          <img src="/logo.png" alt="Junext" className="h-10 w-auto dark:invert" />
        </div>

        <div className="flex-1" />

        <LangToggle />
        <DarkModeToggle />

        <a
          href="mailto:jiraporn.johansson@junext.se"
          className="flex-shrink-0 text-xs font-semibold text-white bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 px-4 py-2 rounded-full shadow transition-all"
        >
          {tr.connect}
        </a>
      </div>
    </header>
  )
}
