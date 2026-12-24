import { useEffect, useState } from 'react'
import type { AskedQuestion } from '../content/loadLesson'
import { isCorrect, type Answer } from '../content/questions'
import { useLocale } from '../locale'
import {
  readSession, secondsLeft, startSession, writeSession, type ClassSession,
} from '../storage/classMode'
import { answerComeback, changeProgress, missQuestion } from '../storage/progress'
import { uiText } from '../uiText'
import './ClassMode.css'
import { QuestionCard } from './QuestionCard'

type ClassModeProps = {
  // The name it is saved under.
  name: string
  pickQuestions: (seed: number) => AskedQuestion[]
  onLeave: () => void
}

// 15 minutes, no characters, no hints and no feedback until the end.
export function ClassMode({ name, pickQuestions, onLeave }: ClassModeProps) {
  const { locale } = useLocale()
  const [session, setSession] = useState(() => readSession(name) ?? startSession(new Date()))
  const [now, setNow] = useState(() => new Date())
  const [questions] = useState(() => pickQuestions(session.seed))
  const left = secondsLeft(session, now)
  const { answers, isOver } = session

  function save(newSession: ClassSession) {
    setSession(newSession)
    writeSession(name, newSession)
  }

  function finish() {
    if (isOver) return
    save({ ...session, isOver: true })
    for (const { key, question } of questions) {
      const change = isCorrect(question, answers[key]) ? answerComeback : missQuestion
      changeProgress((progress) => change(progress, key, new Date()))
    }
  }

  // Saves the start, so the timer goes on after a refresh.
  useEffect(() => writeSession(name, session), [name, session])

  useEffect(() => {
    if (isOver) return
    const timer = setInterval(() => setNow(new Date()), 500)
    return () => clearInterval(timer)
  }, [isOver])

  useEffect(() => {
    if (left === 0) finish()
  })

  function leave() {
    writeSession(name, null)
    onLeave()
  }

  const rightCount = questions.filter(({ key, question }) => isCorrect(question, answers[key])).length
  const minutes = Math.floor(left / 60)
  const seconds = String(left % 60).padStart(2, '0')

  return (
    <div className="class-mode">
      <div className="class-top">
        {isOver ? (
          <span role="status">
            {uiText.result[locale]}: {rightCount} / {questions.length}
          </span>
        ) : (
          <>
            <span>
              {uiText.answered[locale]}: {Object.keys(answers).length} / {questions.length}
            </span>
            <span role="timer" aria-label={uiText.timeLeft[locale]}>
              {minutes}:{seconds}
            </span>
          </>
        )}
      </div>
      <ol>
        {questions.map(({ key, question }, index) => (
          <li key={key} className="paper">
            <p>
              {uiText.question[locale]} {index + 1}
            </p>
            <QuestionCard
              question={question}
              // Without an answer the result still has to show, so an empty one is used.
              answer={isOver ? (answers[key] ?? (question.kind === 'choice' ? -1 : [])) : answers[key]}
              onAnswer={(answer: Answer) => save({ ...session, answers: { ...answers, [key]: answer } })}
              showResult={isOver}
              seed={session.seed + index}
            />
          </li>
        ))}
      </ol>
      <div>
        {isOver ? (
          <button type="button" className="button button-main" onClick={leave}>
            {uiText.goOn[locale]} →
          </button>
        ) : (
          <button type="button" className="button button-main" onClick={finish}>
            {uiText.handIn[locale]}
          </button>
        )}
      </div>
    </div>
  )
}
