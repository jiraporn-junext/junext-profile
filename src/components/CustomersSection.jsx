import { useLanguage } from '../context/LanguageContext'
import { translations } from '../i18n/translations'

export default function CustomersSection() {
  const { lang } = useLanguage()
  const tr = translations[lang].customers

  const customers = [
    {
      name: 'Trafikförvaltningen',
      description: tr.tf_desc,
      color: 'from-cyan-100 to-blue-100 border-cyan-200 dark:from-cyan-900/30 dark:to-blue-900/30 dark:border-cyan-800',
      dot: 'bg-cyan-400',
      url: null,
      logo: null,
    },
    {
      name: 'Gokind',
      description: tr.gokind_desc,
      color: 'from-green-100 to-emerald-100 border-green-200 dark:from-green-900/30 dark:to-emerald-900/30 dark:border-green-800',
      dot: 'bg-green-400',
      url: 'https://gokind.co',
      logo: '/gokind-logo.svg',
    },
  ]

  return (
    <section>
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-2 text-center tracking-tight">
        {tr.title}
      </h2>
      <p className="text-center text-gray-500 dark:text-gray-400 mb-8 text-sm">{tr.subtitle}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
        {customers.map((c) => {
          const card = (
            <div
              key={c.name}
              className={`bg-gradient-to-br ${c.color} border rounded-2xl p-6 flex items-start gap-4 shadow-sm ${c.url ? 'hover:shadow-md transition-shadow cursor-pointer' : ''}`}
            >
              <span className={`w-3 h-3 rounded-full ${c.dot} mt-1 flex-shrink-0`} />
              <div className="flex-1">
                {c.logo ? (
                  <img src={c.logo} alt={c.name} className="h-5 w-auto mb-2" style={{ filter: 'brightness(0)' }} />
                ) : (
                  <p className="font-semibold text-gray-800 dark:text-gray-100">{c.name}</p>
                )}
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{c.description}</p>
                {c.url && (
                  <span className="text-xs text-green-600 dark:text-green-400 font-medium mt-2 inline-block">{tr.visit}</span>
                )}
              </div>
            </div>
          )

          return c.url ? (
            <a key={c.name} href={c.url} target="_blank" rel="noreferrer">{card}</a>
          ) : (
            <div key={c.name}>{card}</div>
          )
        })}
      </div>
    </section>
  )
}
