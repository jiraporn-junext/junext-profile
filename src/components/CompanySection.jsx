import { useLanguage } from '../context/LanguageContext'
import { translations } from '../i18n/translations'

export default function CompanySection() {
  const { lang } = useLanguage()
  const tr = translations[lang].company

  return (
    <section className="text-center">
      <p className="text-sm font-semibold tracking-widest text-teal-500 uppercase mb-3">{tr.welcome}</p>
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white tracking-tight mb-2 leading-tight">
        {tr.headline} <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-500">{tr.next}</span>
      </h1>
      <p className="text-base text-gray-500 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
        {tr.bio}
      </p>
    </section>
  )
}
