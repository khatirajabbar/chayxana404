import { useState } from 'react'
import { checkOutput } from '../../content/questions'
import type { Game, OutputQuestion } from '../../content/types'
import { beliefIdeas } from '../../engine/beliefs'
import { closestMistakes } from '../../engine/findMistake'
import { generatePuzzle, type Level, type Topic } from '../../engine/generatePuzzle'
import { useLocale } from '../../locale'
import { uiText } from '../../uiText'
import { AnswerForm } from '../AnswerForm'
import { Code } from '../Code'
import { OutputResult } from '../QuestionCard'
import type { GameProps } from './MiniGame'

const puzzlesToWin = 3

// Endless "what does it print" puzzles. After a mistake the next one is about the same idea.
export function PrintsGame({ game, seed, onDone }: GameProps<Extract<Game, { kind: 'prints' }>>) {
  const { locale } = useLocale()
  const [topic, setTopic] = useState<Topic>(game.topic)
  const [number, setNumber] = useState(0)
  const [rightCount, setRightCount] = useState(0)
  const [answer, setAnswer] = useState<string[]>()

  // The puzzles slowly get harder.
  const level = Math.min(rightCount + 1, 2) as Level
  const [puzzle, setPuzzle] = useState(() => generatePuzzle(seed, topic, level))
  const question: OutputQuestion = {
    kind: 'output',
    id: String(number),
    example: { language: 'csharp', code: puzzle.code, prints: 'engine' },
    beliefIdea: topic === 'operators' ? undefined : topic,
    explanation: { az: '', en: '' },
  }

  function onAnswer(newAnswer: string[]) {
    setAnswer(newAnswer)
    const { isCorrect, result } = checkOutput(question, newAnswer)
    if (isCorrect) {
      setRightCount(rightCount + 1)
      if (rightCount + 1 === puzzlesToWin) onDone()
      return
    }
    if (result?.kind === 'found') {
      const [mistake] = closestMistakes(result.mistakes, question.beliefIdea ?? 'arithmetic')
      setTopic(beliefIdeas[mistake.beliefs[0]])
    }
  }

  function nextPuzzle() {
    setAnswer(undefined)
    setNumber(number + 1)
    setPuzzle(generatePuzzle(seed + number + 1, topic, level))
  }

  return (
    <div className="game">
      <p className="game-task">{uiText.whatDoesItPrint[locale]}</p>
      <p>
        {uiText.solved[locale]}: {Math.min(rightCount, puzzlesToWin)} / {puzzlesToWin}
      </p>
      {answer ? (
        <div className="question">
          <Code code={puzzle.code} />
          <OutputResult question={question} answer={answer} />
          <div>
            <button type="button" className="button button-main" onClick={nextPuzzle}>
              {uiText.newPuzzle[locale]} →
            </button>
          </div>
        </div>
      ) : (
        <div className="question">
          <Code code={puzzle.code} />
          <AnswerForm
            key={number}
            lineCount={puzzle.output.length}
            buttonText={uiText.check[locale]}
            onAnswer={onAnswer}
          />
        </div>
      )}
    </div>
  )
}
