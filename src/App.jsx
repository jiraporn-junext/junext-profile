import EmployeeCard from './components/EmployeeCard'
import Header from './components/Header'
import CompanySection from './components/CompanySection'
import ExperienceSection from './components/ExperienceSection'
import CodeBackground from './components/CodeBackground'
import PhoneReveal from './components/PhoneReveal'
import { useLanguage } from './context/LanguageContext'
import { translations } from './i18n/translations'

export default function App() {
  const { lang } = useLanguage()
  const tr = translations[lang]

  return (
    <div className="animated-gradient min-h-screen flex flex-col" style={{ position: 'relative' }}>
      <CodeBackground />
      <Header />
      <main className="max-w-4xl mx-auto w-full px-6 py-12 space-y-16 flex-1" style={{ position: 'relative', zIndex: 1 }}>
        <CompanySection />
        <section>
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-2 text-center tracking-tight">
            {lang === 'sv' ? 'Trevligt att träffas! 👋' : 'Nice to meet you! 👋'}
          </h2>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-8 text-sm">
            {lang === 'sv' ? 'Personen bakom Junext' : 'The person behind Junext'}
          </p>
          <EmployeeCard />
        </section>
        <ExperienceSection />
      </main>
      <footer className="backdrop-blur-sm bg-white/40 dark:bg-gray-900/70 border-t border-white/50 dark:border-gray-700/50 mt-16" style={{ position: 'relative', zIndex: 1 }}>
        <div className="max-w-4xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <div>
            <img src="/logo.png" alt="Junext" className="h-8 w-auto mb-3 dark:invert" />
            <a href="https://junext.se" target="_blank" rel="noreferrer" className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 underline underline-offset-2">
              junext.se
            </a>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">{tr.footer.details}</h4>
            <ul className="space-y-1.5 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex gap-2"><span className="text-gray-400 dark:text-gray-500 w-24 flex-shrink-0">{tr.footer.address}</span>Boplatsringen 54, 138 40 Älta</li>
              <li className="flex gap-2 items-start"><span className="text-gray-400 dark:text-gray-500 w-24 flex-shrink-0">{tr.footer.phone}</span><PhoneReveal /></li>
              <li className="flex gap-2"><span className="text-gray-400 dark:text-gray-500 w-24 flex-shrink-0">Org.nr</span>559377-6817</li>
              <li className="flex gap-2"><span className="text-gray-400 dark:text-gray-500 w-24 flex-shrink-0">Bolagsform</span>Aktiebolag</li>
              <li className="flex gap-2"><span className="text-gray-400 dark:text-gray-500 w-24 flex-shrink-0">F-skatt</span><span className="text-green-600 dark:text-green-400 font-medium">{tr.footer.registered}</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/40 dark:border-gray-700/50 py-4 text-center text-xs text-gray-400 dark:text-gray-500">
          © {new Date().getFullYear()} Junext AB — {tr.footer.rights}
        </div>
      </footer>
    </div>
  )
}
