import { useRef, useState } from 'react'
import type { CharacterName } from '../cast/mood'
import type { AskedQuestion } from '../content/loadLesson'
import { isCorrect, type Answer } from '../content/questions'
import { useLocale } from '../locale'
import { answerComeback, changeProgress, missQuestion } from '../storage/progress'
import { uiText } from '../uiText'
import { QuestionCard } from './QuestionCard'
import './Quiz.css'
import { Reaction, type Happened } from './Reaction'

type QuizProps = {
  questions: AskedQuestion[]
  seed: number
  onFinish: (rightCount: number) => void
  host?: CharacterName
}

// Questions one after another. Every answer gets a reaction and an explanation.
export function Quiz({ questions, seed, onFinish, host = 'noxud' }: QuizProps) {
  const { locale } = useLocale()
  const [number, setNumber] = useState(0)
  const [answer, setAnswer] = useState<Answer>()
  const [results, setResults] = useState<boolean[]>([])
  const card = useRef<HTMLDivElement>(null)
  const { key, question } = questions[number]

  const isAnswered = results.length > number
  const lastThree = results.slice(-3)
  let happened: Happened = 'nothing'
  if (isAnswered) {
    happened = results[number] ? 'right' : 'wrong'
    if (lastThree.length === 3 && lastThree.every(Boolean)) happened = 'threeInARow'
  }

  // How often an idea like the one on the page went wrong.
  const sameIdeaWrong = results.filter(
    (right, index) => !right && question.idea && questions[index].question.idea === question.idea,
  ).length

  function onAnswer(newAnswer: Answer) {
    const right = isCorrect(question, newAnswer)
    setAnswer(newAnswer)
    setResults([...results, right])
    changeProgress((progress) =>
      right ? answerComeback(progress, key, new Date()) : missQuestion(progress, key, new Date()),
    )
  }

  function goOn() {
    if (number === questions.length - 1) {
      onFinish(results.filter(Boolean).length)
      return
    }
    setNumber(number + 1)
    setAnswer(undefined)
    // The next question starts at the top of the paper, for the eyes and for the keyboard.
    card.current?.focus()
    card.current?.scrollIntoView({ block: 'nearest' })
  }

  return (
    <div className="quiz-table">
      <Reaction happened={happened} turn={number} showTea={sameIdeaWrong >= 2} host={host} />
      <div className="paper quiz" ref={card} tabIndex={-1}>
        <div className="quiz-top">
          <span>
            {uiText.question[locale]} {number + 1} / {questions.length}
          </span>
          <span className="quiz-cubes" aria-hidden="true">
            {questions.map((one, index) => (
              <span
                key={one.key}
                className={index < results.length ? 'quiz-done' : index === number ? 'quiz-now' : ''}
              />
            ))}
          </span>
        </div>
        <QuestionCard
          key={key}
          question={question}
          answer={answer}
          onAnswer={onAnswer}
          showResult
          seed={seed + number}
        />
        {isAnswered && (
          <div>
            <button type="button" className="button button-main" onClick={goOn}>
              {number === questions.length - 1 ? uiText.finish[locale] : uiText.nextQuestion[locale]} →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
