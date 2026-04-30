import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../i18n/translations'

const questions = [
  {
    q: 'What is the output of:\nSystem.out.println("Java".charAt(2));',
    options: ['a', 'v', 'J', 'av'],
    answer: 'v',
  },
  {
    q: 'What is the output of:\nSystem.out.println(10 % 3);',
    options: ['3', '1', '0', '2'],
    answer: '1',
  },
  {
    q: 'Which keyword prevents method overriding in Java?',
    options: ['static', 'const', 'final', 'sealed'],
    answer: 'final',
  },
  {
    q: 'What is the output of:\nString s = "Hello";\nSystem.out.println(s.substring(1, 3));',
    options: ['He', 'el', 'ell', 'ello'],
    answer: 'el',
  },
  {
    q: 'What is the default value of an int field in Java?',
    options: ['null', '-1', '0', '1'],
    answer: '0',
  },
  {
    q: 'What is the output of:\nint x = 5;\nSystem.out.println(x++ + ++x);',
    options: ['10', '11', '12', '13'],
    answer: '12',
  },
  {
    q: 'Which collection allows duplicate keys in Java?',
    options: ['HashMap', 'TreeMap', 'LinkedHashMap', 'None of them'],
    answer: 'None of them',
  },
  {
    q: 'What does ArrayList.remove(0) return?',
    options: ['void', 'The removed element', 'true', 'The list size'],
    answer: 'The removed element',
  },
]

function randomQuestion() {
  return questions[Math.floor(Math.random() * questions.length)]
}

export default function PhoneReveal() {
  const [state, setState] = useState('hidden')
  const [question, setQuestion] = useState(null)
  const [wrongAnswer, setWrongAnswer] = useState(null)
  const { lang } = useLanguage()
  const tr = translations[lang].phone

  const open = () => {
    setQuestion(randomQuestion())
    setWrongAnswer(null)
    setState('asking')
  }

  const pick = (option) => {
    if (option === question.answer) {
      setState('revealed')
    } else {
      setWrongAnswer(option)
      setState('wrong')
      setTimeout(() => {
        setQuestion(randomQuestion())
        setWrongAnswer(null)
        setState('asking')
      }, 900)
    }
  }

  if (state === 'revealed') {
    return (
      <span className="text-green-600 dark:text-green-400 font-medium flex items-center gap-1.5">
        🔓 070 420 0061
      </span>
    )
  }

  if (state === 'hidden') {
    return (
      <button
        onClick={open}
        className="text-xs text-gray-400 dark:text-gray-500 hover:text-teal-500 dark:hover:text-teal-400 transition-colors flex items-center gap-1"
      >
        🔒 {tr.hidden}
      </button>
    )
  }

  return (
    <div className="mt-1 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 max-w-xs">
      <p className="text-xs font-semibold text-teal-600 dark:text-teal-400 mb-2">{tr.challenge}</p>
      <pre className="text-xs text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono mb-3 leading-relaxed">{question.q}</pre>
      <div className="grid grid-cols-2 gap-2">
        {question.options.map((opt) => {
          const isWrong = state === 'wrong' && opt === wrongAnswer
          return (
            <button
              key={opt}
              onClick={() => pick(opt)}
              disabled={state === 'wrong'}
              className={`text-xs px-3 py-1.5 rounded-lg border font-mono transition-all ${
                isWrong
                  ? 'bg-red-100 dark:bg-red-900/40 border-red-300 dark:border-red-700 text-red-600 dark:text-red-400'
                  : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-teal-400 hover:text-teal-600 dark:hover:text-teal-400'
              }`}
            >
              {opt}
            </button>
          )
        })}
      </div>
      {state === 'wrong' && (
        <p className="text-xs text-red-500 dark:text-red-400 mt-2">{tr.wrong}</p>
      )}
    </div>
  )
}
