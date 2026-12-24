import { useState } from 'react'
import type { Game } from '../../content/types'
import { useLocale } from '../../locale'
import { uiText } from '../../uiText'
import { ExampleCard } from '../ExampleCard'
import { TextWithCode } from '../TextWithCode'
import type { GameProps } from './MiniGame'
import { CodeLine } from './CodeLine'

// Every line of the code is a button. One of them has the bug.
export function BugGame({ game, onDone }: GameProps<Extract<Game, { kind: 'bug' }>>) {
  const { locale } = useLocale()
  const [chosen, setChosen] = useState<number>()
  const isDone = chosen === game.bugLine

  function choose(line: number) {
    if (isDone) return
    setChosen(line)
    if (line === game.bugLine) onDone()
  }

  return (
    <div className="game">
      <p className="game-task">
        <TextWithCode text={game.task[locale]} />
      </p>
      <ol className="game-lines">
        {game.example.code.split('\n').map((text, index) => {
          const line = index + 1
          return (
            <li key={line}>
              <button
                type="button"
                className={`game-line${isDone && line === chosen ? ' game-line-right' : ''}`}
                aria-disabled={isDone}
                onClick={() => choose(line)}
              >
                <span className="game-line-number">{line}</span>
                <CodeLine line={text} />
              </button>
            </li>
          )
        })}
      </ol>
      <p className="game-hint" role="status">
        {isDone && <TextWithCode text={game.explanation[locale]} />}
        {chosen !== undefined && !isDone && uiText.lineIsFine[locale].replace('{line}', String(chosen))}
      </p>
      {isDone && <ExampleCard example={game.fixed} />}
    </div>
  )
}
