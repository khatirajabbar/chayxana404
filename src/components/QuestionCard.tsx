import { useMemo, useState } from 'react'
import { checkOutput, isCorrect, outputOf, type Answer } from '../content/questions'
import type { ChoiceQuestion, OutputQuestion, Question } from '../content/types'
import { closestMistakes, mistakeTexts } from '../engine/findMistake'
import { createRandom } from '../engine/random'
import { useLocale } from '../locale'
import { uiText } from '../uiText'
import { AnswerForm } from './AnswerForm'
import './QuestionCard.css'
import { TextWithCode } from './TextWithCode'
import { WholeFile } from './WholeFile'
import { XRay } from './XRay'

type QuestionCardProps<Kind extends Question> = {
  question: Kind
  answer: Answer | undefined
  onAnswer: (answer: Answer) => void
  // Class mode says nothing about right and wrong until the end.
  showResult: boolean
  // The same number always gives the same order of the options.
  seed: number
}

export function QuestionCard(props: QuestionCardProps<Question>) {
  const { question } = props
  return question.kind === 'choice' ? (
    <Choice {...props} question={question} />
  ) : (
    <Output {...props} question={question} />
  )
}

function Choice({ question, answer, onAnswer, showResult, seed }: QuestionCardProps<ChoiceQuestion>) {
  const { locale } = useLocale()
  const order = useMemo(
    () => createRandom(seed).shuffle(question.options.map((_, index) => index)),
    [question, seed],
  )
  const isAnswered = showResult && answer !== undefined

  return (
    <div className="question">
      <h3>
        <TextWithCode text={question.question[locale]} />
      </h3>
      {question.example && <WholeFile example={question.example} />}
      <ul className="options">
        {order.map((option) => {
          const isRight = isAnswered && option === 0
          const isWrong = isAnswered && option === answer && option !== 0
          return (
            <li key={option}>
              <button
                type="button"
                className={`button option${isRight ? ' option-right' : ''}${isWrong ? ' option-wrong' : ''}`}
                aria-pressed={option === answer}
                aria-disabled={isAnswered}
                onClick={() => !isAnswered && onAnswer(option)}
              >
                {isRight && <span aria-label={uiText.right[locale]}>✓</span>}
                {isWrong && <span aria-label={uiText.wrong[locale]}>✗</span>}
                <span>
                  <TextWithCode text={question.options[option][locale]} />
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      {isAnswered && (
        <div className="explanation" role="status">
          <p className="explanation-title">
            {isCorrect(question, answer) ? uiText.right[locale] : uiText.wrong[locale]}
          </p>
          <p>
            <TextWithCode text={question.explanation[locale]} />
          </p>
        </div>
      )}
    </div>
  )
}

function Output({ question, answer, onAnswer, showResult }: QuestionCardProps<OutputQuestion>) {
  const { locale } = useLocale()
  const { example } = question
  const typed = Array.isArray(answer) ? answer : undefined

  return (
    <div className="question">
      <h3>{(example.language === 'bash' ? uiText.whatDoCommandsPrint : uiText.whatDoesItPrint)[locale]}</h3>
      <WholeFile example={example} />
      {typed && showResult ? (
        <OutputResult question={question} answer={typed} />
      ) : (
        <AnswerForm
          lineCount={outputOf(example).length}
          firstAnswer={typed}
          buttonText={showResult ? uiText.check[locale] : undefined}
          onAnswer={onAnswer}
        />
      )}
    </div>
  )
}

// Right or wrong, the likely mistake if the engine finds one, and the x-ray to see for yourself.
export function OutputResult({ question, answer }: { question: OutputQuestion; answer: string[] }) {
  const { locale } = useLocale()
  const [showSteps, setShowSteps] = useState(false)
  const { example, beliefIdea = 'arithmetic', explanation } = question
  const { isCorrect, result } = checkOutput(question, answer)
  const mistakes = result?.kind === 'found' ? closestMistakes(result.mistakes, beliefIdea) : []

  return (
    <div className="explanation" role="status">
      <p className="explanation-title">
        {isCorrect ? `✓ ${uiText.right[locale]}` : `✗ ${uiText.wrong[locale]}`}
      </p>
      {result?.kind === 'correct' && result.onlyCapitals && <p>{uiText.capitalLetter[locale]}</p>}
      {!isCorrect && (
        <div className="receipt">
          <p>{uiText.yourAnswer[locale]}</p>
          <pre>{answer.join('\n')}</pre>
          <p>{uiText.whatItPrints[locale]}</p>
          <pre>{outputOf(example).join('\n')}</pre>
        </div>
      )}
      {mistakes.length > 1 && <p>{mistakeTexts.several[locale]}</p>}
      {mistakes.length > 0 && (
        <ul>
          {mistakes.map(({ beliefs, explanations }) => (
            <li key={beliefs.join()}>{explanations.map((text) => text[locale]).join(' ')}</li>
          ))}
        </ul>
      )}
      {result?.kind === 'none' && <p>{mistakeTexts.none[locale]}</p>}
      <p>
        <TextWithCode text={explanation[locale]} />
      </p>
      {example.prints === 'engine' && (
        <div>
          <button
            type="button"
            className="button"
            aria-expanded={showSteps}
            onClick={() => setShowSteps(!showSteps)}
          >
            {showSteps ? uiText.hideSteps[locale] : uiText.stepByStep[locale]}
          </button>
        </div>
      )}
      {/* Opens at the first step where C# goes another way than the answer. */}
      {showSteps && <XRay code={example.code} startStep={(mistakes[0]?.stepIndex ?? -1) + 1} />}
    </div>
  )
}
