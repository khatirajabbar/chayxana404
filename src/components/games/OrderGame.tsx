import { useState } from 'react'
import type { Game } from '../../content/types'
import { createRandom } from '../../engine/random'
import { useLocale } from '../../locale'
import { uiText } from '../../uiText'
import { TextWithCode } from '../TextWithCode'
import type { GameProps } from './MiniGame'
import { CodeLine } from './CodeLine'

// A random order that is never the right one from the start.
export function mixLines(lines: string[], seed: number): string[] {
  for (let attempt = 0; attempt < 100; attempt++) {
    const mixed = createRandom(seed + attempt).shuffle(lines)
    if (mixed.join('\n') !== lines.join('\n')) return mixed
  }
  return lines
}

// Put the lines in order, with an up and a down button for every line.
export function OrderGame({ game, seed, onDone }: GameProps<Extract<Game, { kind: 'order' }>>) {
  const { locale } = useLocale()
  const [lines, setLines] = useState(() => mixLines(game.lines, seed))
  const [isChecked, setIsChecked] = useState(false)
  const isRight = (index: number) => lines[index] === game.lines[index]
  const isDone = isChecked && lines.every((_, index) => isRight(index))

  function swap(index: number, other: number) {
    if (isDone || other < 0 || other >= lines.length) return
    const newLines = [...lines]
    newLines[index] = lines[other]
    newLines[other] = lines[index]
    setLines(newLines)
    setIsChecked(false)
  }

  function check() {
    setIsChecked(true)
    if (lines.every((_, index) => isRight(index))) onDone()
  }

  return (
    <div className="game">
      <p className="game-task">
        <TextWithCode text={game.task[locale]} />
      </p>
      <ol className="game-lines">
        {lines.map((line, index) => (
          <li key={index} className={`game-line${isChecked && isRight(index) ? ' game-line-right' : ''}`}>
            <span className="game-line-number">
              {isChecked && isRight(index) ? <span aria-label={uiText.right[locale]}>✓</span> : index + 1}
            </span>
            <CodeLine line={line} />
            <span className="game-line-arrows">
              <button
                type="button"
                className="button"
                aria-label={`${uiText.lineUp[locale]}: ${line.trim()}`}
                aria-disabled={index === 0 || isDone}
                onClick={() => swap(index, index - 1)}
              >
                ↑
              </button>
              <button
                type="button"
                className="button"
                aria-label={`${uiText.lineDown[locale]}: ${line.trim()}`}
                aria-disabled={index === lines.length - 1 || isDone}
                onClick={() => swap(index, index + 1)}
              >
                ↓
              </button>
            </span>
          </li>
        ))}
      </ol>
      <p className="game-hint" role="status">
        {isDone && <TextWithCode text={game.explanation[locale]} />}
        {isChecked && !isDone && uiText.greenLinesFit[locale]}
      </p>
      {!isDone && (
        <div>
          <button type="button" className="button button-main" onClick={check}>
            {uiText.check[locale]}
          </button>
        </div>
      )}
    </div>
  )
}
