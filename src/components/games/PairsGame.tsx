import { useMemo, useState } from 'react'
import type { Game } from '../../content/types'
import { createRandom } from '../../engine/random'
import { useLocale } from '../../locale'
import { uiText } from '../../uiText'
import { TextWithCode } from '../TextWithCode'
import type { GameProps } from './MiniGame'

// Choose one on the left, then the one on the right that belongs to it.
export function PairsGame({ game, seed, onDone }: GameProps<Extract<Game, { kind: 'pairs' }>>) {
  const { locale } = useLocale()
  const [left, setLeft] = useState<number>()
  const [found, setFound] = useState<number[]>([])
  const [isWrong, setIsWrong] = useState(false)

  // The numbers of the pairs, in a different order on each side.
  const [leftOrder, rightOrder] = useMemo(() => {
    const random = createRandom(seed)
    const numbers = game.pairs.map((_, index) => index)
    return [random.shuffle(numbers), random.shuffle(numbers)]
  }, [game, seed])

  function chooseRight(right: number) {
    if (left === undefined || found.includes(right)) return
    setIsWrong(left !== right)
    if (left !== right) return
    const newFound = [...found, right]
    setFound(newFound)
    setLeft(undefined)
    if (newFound.length === game.pairs.length) onDone()
  }

  let hint = uiText.chooseLeft[locale]
  if (left !== undefined) hint = uiText.chooseRight[locale]
  if (isWrong) hint = uiText.notAPair[locale]
  if (found.length === game.pairs.length) hint = uiText.allPairs[locale]

  // At the end every pair stands in one row.
  const isDone = found.length === game.pairs.length

  return (
    <div className="game">
      <p className="game-task">
        <TextWithCode text={game.task[locale]} />
      </p>
      <div className="pairs">
        {[leftOrder, isDone ? leftOrder : rightOrder].map((order, side) => (
          <div key={side} className="pairs-column">
            {order.map((pair) => {
              const isFound = found.includes(pair)
              return (
                <button
                  key={pair}
                  type="button"
                  className={`button${isFound ? ' pair-found' : ''}`}
                  aria-pressed={side === 0 ? pair === left : undefined}
                  aria-disabled={isFound || (side === 1 && left === undefined)}
                  onClick={() => {
                    if (side === 1) return chooseRight(pair)
                    if (isFound) return
                    setLeft(pair)
                    setIsWrong(false)
                  }}
                >
                  <span>
                    {isFound && '✓ '}
                    <TextWithCode text={game.pairs[pair][side][locale]} />
                  </span>
                </button>
              )
            })}
          </div>
        ))}
      </div>
      <p className="game-hint" role="status">
        {hint}
      </p>
    </div>
  )
}
