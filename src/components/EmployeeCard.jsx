import Avatar from './Avatar'
import { useLanguage } from '../context/useLanguage'
import { translations } from '../i18n/translations'

const skills = [
  'Java · Spring Boot',
  'Node.js',
  'React',
  'Terraform',
  'Docker · Kubernetes',
  'AWS',
  'GCP',
  'Prometheus & Grafana',
  'CI/CD',
  'OpenTelemetry',
]

const certifications = [
  'MongoDB for Java Developers',
  'Sun Certified Java Programmer',
  'Certified Scrum Master',
]

const courses = {
  en: [
    { school: 'University West (HT2026)', items: ['Cybersecurity in Cloud Services'] },
    { school: 'KTH Royal Institute of Technology (HT2026)', items: ['Cyber Security Analysis'] },
    { school: 'Halmstad University (2025–2026)', items: ['Cyber Defenders', 'Digital Detectives', 'Business Intelligence', 'Fundamentals of Computer Vision with Deep Learning'] },
    { school: 'Other', items: ['Google Cloud Fundamentals: Core Infrastructure', 'Basic course of Information Security', 'Leadership Management', 'Prince II'] },
  ],
  sv: [
    { school: 'Högskolan Väst (HT2026)', items: ['Cybersecurity in Cloud Services'] },
    { school: 'KTH Royal Institute of Technology (HT2026)', items: ['Cyber Security Analysis'] },
    { school: 'Halmstad Högskolan (2025–2026)', items: ['Cyber Defenders', 'Digital Detectives', 'Business Intelligence', 'Fundamentals of Computer Vision with Deep Learning'] },
    { school: 'Övriga', items: ['Google Cloud Fundamentals: Core Infrastructure', 'Grundläggande informationssäkerhet', 'Ledarskapsutbildning', 'Prince II'] },
  ],
}

const education = [
  { school: 'KTH Royal Institute of Technology', degree: 'MSc — Engineering and Management Information System', years: '2006' },
  { school: 'KMITL, Bangkok, Thailand', degree: 'BSc — Computer Science', years: '2001' },
]

const interests = {
  en: ['Nature', 'Tennis', 'Gardening'],
  sv: ['Natur', 'Tennis', 'Odling'],
}

export default function EmployeeCard() {
  const { lang } = useLanguage()
  const tr = translations[lang].card

  return (
    <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl shadow-lg border border-white/60 dark:border-gray-700/60 p-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-5 mb-6">
        <Avatar size={96} />
        <div className="text-left">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Jiraporn Johansson</h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm mt-0.5">{tr.title}</p>
          <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">{tr.subtitle}</p>
        </div>
      </div>

      <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4 text-left">{tr.bio}</p>

      <div className="flex items-center gap-3 mb-6">
        <a
          href="https://www.linkedin.com/in/jiraporn-johansson-61987910"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 border border-blue-200 dark:border-blue-700 hover:border-blue-400 dark:hover:border-blue-500 rounded-full px-4 py-1.5 transition-colors"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          LinkedIn
        </a>
        <a
          href="https://github.com/jiraporn-junext"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white border border-gray-300 dark:border-gray-600 hover:border-gray-500 dark:hover:border-gray-400 rounded-full px-4 py-1.5 transition-colors"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
          GitHub
        </a>
        <a
          href="/cv.pdf"
          download="Jiraporn_Johansson_CV.pdf"
          className="flex items-center gap-1.5 text-xs font-semibold text-white bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 rounded-full px-4 py-1.5 shadow-sm transition-all"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd"/></svg>
          CV
        </a>
      </div>

      <div className="mb-6 text-left">
        <h4 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">{tr.skills}</h4>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill} className="text-xs bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-teal-900/40 dark:to-cyan-900/40 text-teal-700 dark:text-teal-300 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-700 font-medium">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        <div>
          <h4 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">{tr.certifications}</h4>
          <ul className="space-y-1.5">
            {certifications.map((cert) => (
              <li key={cert} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                <span className="text-green-500 mt-0.5">✓</span>
                {cert}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">{tr.courses}</h4>
          <div className="space-y-3">
            {courses[lang].map((group) => (
              <div key={group.school}>
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">{group.school}</p>
                <ul className="space-y-1">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <span className="text-cyan-500 mt-0.5">·</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 pt-5 border-t border-gray-100 dark:border-gray-700 text-left">
        <h4 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">{tr.education}</h4>
        <ul className="space-y-2 mb-6">
          {education.map((e) => (
            <li key={e.school} className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
              <span className="text-teal-500 mt-0.5">🎓</span>
              <div>
                <p className="font-medium text-gray-800 dark:text-gray-200">{e.school}</p>
                <p className="text-gray-500 dark:text-gray-400 text-xs">{e.degree}</p>
                <p className="text-gray-400 dark:text-gray-500 text-xs">{e.years}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-5 border-t border-gray-100 dark:border-gray-700 text-left">
        <h4 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">{tr.interests}</h4>
        <div className="flex flex-wrap gap-2">
          {interests[lang].map((interest) => (
            <span key={interest} className="text-xs bg-gradient-to-r from-green-100 to-cyan-100 dark:from-green-900/30 dark:to-cyan-900/30 text-gray-600 dark:text-green-300 px-3 py-1 rounded-full border border-green-200 dark:border-green-800">
              {interest}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
