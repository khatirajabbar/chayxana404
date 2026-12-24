import { useState, type FormEvent } from 'react'
import { useLocale } from '../locale'
import { uiText } from '../uiText'
import './AnswerForm.css'

type AnswerFormProps = {
  // How many lines the code prints. Every line gets its own box.
  lineCount: number
  // What was typed before, if it can still be changed.
  firstAnswer?: string[]
  // Without a button every letter counts as an answer right away.
  buttonText?: string
  onAnswer: (answer: string[]) => void
}

export function AnswerForm({ lineCount, firstAnswer, buttonText, onAnswer }: AnswerFormProps) {
  const { locale } = useLocale()
  const [answer, setAnswer] = useState<string[]>(firstAnswer ?? Array(lineCount).fill(''))
  const isFilledIn = answer.every((line) => line.trim() !== '')

  function changeLine(changed: number, text: string) {
    const newAnswer = answer.map((line, index) => (index === changed ? text : line))
    setAnswer(newAnswer)
    if (!buttonText) onAnswer(newAnswer)
  }

  function submit(event: FormEvent) {
    // Stops the browser from loading the page again.
    event.preventDefault()
    if (!isFilledIn) return
    onAnswer(answer.map((line) => line.trim()))
  }

  return (
    <form className="answer-form" onSubmit={submit}>
      {answer.map((line, index) => (
        <label key={index} className="answer-line">
          {uiText.line[locale]} {index + 1}
          {/* Phones must not correct or capitalize what is typed here. */}
          <input
            type="text"
            value={line}
            onChange={(event) => changeLine(index, event.target.value)}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
          />
        </label>
      ))}
      {buttonText && (
        <button type="submit" className="button button-main" disabled={!isFilledIn}>
          {buttonText}
        </button>
      )}
    </form>
  )
}
