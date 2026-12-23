import { useLanguage } from '../context/useLanguage'
import { translations } from '../i18n/translations'

const experiences = [
  {
    company: 'Trafikförvaltningen',
    role: { en: 'Fullstack Developer — Infra', sv: 'Fullstackutvecklare med infrastrukturerfarenhet' },
    period: 'Aug 2022 – Nu',
    current: true,
    featured: true,
    customerLabel: 'Region Stockholm — SL',
    tech: ['Java 25', 'Spring Boot 3', '.NET', 'Azure DevOps', 'REST', 'MQTT', 'AWS', 'Terraform', 'Kubernetes', 'K3S', 'React', 'Grafana', 'Prometheus', 'OpenTelemetry', 'Bitbucket CI/CD'],
    highlights: {
      en: [
        'New station information system for the SL website using .NET and Azure DevOps',
        'Built a REST/MQTT API for elevator status at SL stations as part of the accessibility project',
        'Infotainment system for Stockholm public transport vehicles (CMS, backend, vehicle displays)',
        'Built Grafana & AWS OpenSearch dashboards for operations and traffic monitoring',
        'Secured CI/CD with OIDC on Bitbucket Pipelines + AWS EC2 runner',
        'Implemented OpenTelemetry observability for Spring Boot microservices',
        'Built a proof-of-concept REST/MQTT API for text-to-speech announcements in public transport using AWS Polly',
      ],
      sv: [
        'Nytt stationsinformationssystem för SL:s webbplats med .NET och Azure DevOps',
        'Byggde ett REST/MQTT-API för hissstatus på SL:s stationer som del av tillgänglighetsprojektet',
        'Infotainmentsystem för Stockholms kollektivtrafikfordon (CMS, backend, fordonsbildskärmar)',
        'Byggde Grafana & AWS OpenSearch-dashboards för drift- och trafikövervakning',
        'Säkrade CI/CD med OIDC i Bitbucket Pipelines + AWS EC2-runner',
        'Implementerade OpenTelemetry-observabilitet för Spring Boot-mikrotjänster',
        'Byggde ett proof-of-concept REST/MQTT-API för text-till-tal-utrop i kollektivtrafiken med AWS Polly',
      ],
    },
  },
  {
    company: 'Gokind AB',
    role: { en: 'System Developer — Freelance', sv: 'Systemutvecklare — Frilans' },
    period: 'Feb 2022 – Nu',
    current: true,
    featured: true,
    customerLogo: '/gokind-logo.svg',
    customerUrl: 'https://gokind.co',
    tech: ['GCP', 'Firebase', 'Firestore', 'Cloud Functions Gen2', 'Node.js 20'],
    highlights: {
      en: [
        'Swish Cashout feature via Swish Payout API',
        'Developed and optimised Cloud Functions Gen2 for Gokind\'s API',
        'GCP Observability dashboards for anomaly detection',
        'System & smoke tests for API quality and reliability',
      ],
      sv: [
        'Swish Cashout-funktion via Swish Payout API',
        'Utvecklade och optimerade Cloud Functions Gen2 för Gokinds API',
        'GCP Observability-dashboards för avvikelsedetektering',
        'System- och smoke-tester för API-kvalitet och tillförlitlighet',
      ],
    },
  },
  {
    company: 'Getswish AB',
    role: { en: 'Senior System Developer — DevSecOps', sv: 'Senior Systemutvecklare — DevSecOps' },
    period: 'Okt 2021 – Aug 2022',
    featured: true,
    customerLabel: 'Swish / Getswish AB',
    tech: ['GCP', 'Terraform', 'GitLab', 'Kubernetes', 'Datadog', 'Spring Boot'],
    highlights: {
      en: [
        'Swish cloud migration to GCP using Terraform IaC',
        'SAST, DAST, Container Scanning in GitLab Compliance Pipeline',
        'Datadog SIEM integration and Security Operations Center (SOC) process design',
        'Data Loss Prevention (DLP) in GCP Cloud Logging with FluentBit',
      ],
      sv: [
        'Swish molnmigration till GCP med Terraform IaC',
        'SAST, DAST, Container Scanning i GitLab Compliance Pipeline',
        'Datadog SIEM-integration och processdesign för Security Operations Center (SOC)',
        'Data Loss Prevention (DLP) i GCP Cloud Logging med FluentBit',
      ],
    },
  },
  {
    company: 'Taxi Stockholm AB',
    role: { en: 'System Developer', sv: 'Systemutvecklare' },
    period: 'Sep 2018 – Okt 2021',
    tech: ['Java 11', 'Spring Boot', 'Kubernetes', 'Docker', 'MongoDB', 'RabbitMQ', 'React'],
    highlights: { en: [], sv: [] },
  },
  {
    company: 'Accedo Bredband AB',
    role: { en: 'QA Manager', sv: 'QA-chef' },
    period: 'Aug 2016 – Mar 2017',
    tech: ['Robot Framework', 'Selenium', 'Gatling', 'AWS'],
    highlights: { en: [], sv: [] },
  },
  {
    company: 'Bankgirot (GetSwish)',
    role: { en: 'System Developer Consultant', sv: 'Systemutvecklarkonsult' },
    period: 'Mar 2015 – Nov 2015',
    tech: ['Java', 'Spring Framework', 'DB2', 'IBM MQ'],
    highlights: { en: [], sv: [] },
  },
  {
    company: 'Crosskey',
    role: { en: 'Java Developer Consultant', sv: 'Java-utvecklarkonsult' },
    period: 'Mar 2013 – Okt 2013',
    tech: ['Java', 'Spring Framework', 'Oracle', 'Glassfish'],
    highlights: { en: [], sv: [] },
  },
  {
    company: 'Seamless Distribution AB',
    role: { en: 'Scrum Master → System Developer', sv: 'Scrum Master → Systemutvecklare' },
    period: 'Dec 2006 – Feb 2013',
    tech: ['Java', 'MySQL', 'Scrum', 'SOAP'],
    highlights: { en: [], sv: [] },
  },
]

function FeaturedCard({ exp, lang, nowLabel, clientLabel }) {
  const cardContent = (
    <div className={`bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl border border-white/60 dark:border-gray-700/60 p-5 shadow-sm ${exp.customerUrl ? 'hover:shadow-md transition-shadow' : ''}`}>
      <div className="flex items-start justify-between gap-3 flex-wrap mb-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-gray-900 dark:text-white">{exp.company}</span>
          {exp.current && (
            <span className="text-xs font-medium text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-900/40 border border-teal-200 dark:border-teal-700 px-2 py-0.5 rounded-full">{nowLabel}</span>
          )}
        </div>
        <span className="text-xs text-gray-400 dark:text-gray-500 flex-shrink-0">{exp.period}</span>
      </div>

      <p className="text-sm text-teal-600 dark:text-teal-400 font-medium mb-3">{exp.role[lang]}</p>

      {/* Customer badge */}
      {(exp.customerLogo || exp.customerLabel) && (
        <div className="flex items-center gap-2 mb-3 py-2 px-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-100 dark:border-gray-700">
          <span className="text-xs text-gray-400 dark:text-gray-500">{clientLabel}:</span>
          {exp.customerLogo
            ? <img src={exp.customerLogo} alt={exp.company} className="h-4 w-auto" style={{ filter: 'brightness(0) opacity(0.6)' }} />
            : <span className="text-xs font-medium text-gray-600 dark:text-gray-300">{exp.customerLabel}</span>
          }
          {exp.customerUrl && <span className="ml-auto text-xs text-green-600 dark:text-green-400">↗</span>}
        </div>
      )}

      <div className="flex flex-wrap gap-1.5 mb-3">
        {exp.tech.map((t) => (
          <span key={t} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-md">{t}</span>
        ))}
      </div>

      <ul className="space-y-1">
        {exp.highlights[lang].map((h, j) => (
          <li key={j} className="flex items-start gap-2 text-xs text-gray-600 dark:text-gray-300">
            <span className="text-teal-400 mt-0.5 flex-shrink-0">›</span>
            {h}
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <div className="pl-10 relative">
      <div className={`absolute left-0 top-1.5 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
        exp.current
          ? 'border-teal-400 bg-teal-50 dark:bg-teal-900/40'
          : 'border-cyan-300 dark:border-cyan-700 bg-white dark:bg-gray-800'
      }`}>
        {exp.current
          ? <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
          : <div className="w-2 h-2 rounded-full bg-cyan-400" />
        }
      </div>
      {exp.customerUrl
        ? <a href={exp.customerUrl} target="_blank" rel="noreferrer">{cardContent}</a>
        : cardContent
      }
    </div>
  )
}

function CompactRow({ exp, lang }) {
  return (
    <div className="pl-10 relative">
      <div className="absolute left-0 top-2 w-6 h-6 rounded-full border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600" />
      </div>
      <div className="flex items-center justify-between gap-4 py-2 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">{exp.company}</span>
          <span className="text-xs text-gray-400 dark:text-gray-500 hidden sm:block truncate">{exp.role[lang]}</span>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="hidden sm:flex gap-1">
            {exp.tech.slice(0, 3).map((t) => (
              <span key={t} className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-1.5 py-0.5 rounded">{t}</span>
            ))}
          </div>
          <span className="text-xs text-gray-400 dark:text-gray-500">{exp.period}</span>
        </div>
      </div>
    </div>
  )
}

export default function ExperienceSection() {
  const { lang } = useLanguage()
  const tr = translations[lang].experience

  const featured = experiences.filter((e) => e.featured)
  const compact = experiences.filter((e) => !e.featured)

  return (
    <section>
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-2 text-center tracking-tight">
        {tr.title}
      </h2>
      <p className="text-center text-gray-500 dark:text-gray-400 mb-10 text-sm">{tr.subtitle}</p>

      <div className="max-w-2xl mx-auto relative">
        <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-teal-400 via-cyan-300 to-gray-200 dark:to-gray-700" />

        <div className="space-y-6">
          {featured.map((exp, i) => (
            <FeaturedCard key={i} exp={exp} lang={lang} nowLabel={tr.now} clientLabel={tr.client} />
          ))}

          <div className="pl-10 pt-2">
            <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">
              {lang === 'sv' ? 'Tidigare' : 'Earlier'}
            </p>
            <div className="space-y-0">
              {compact.map((exp, i) => (
                <CompactRow key={i} exp={exp} lang={lang} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
