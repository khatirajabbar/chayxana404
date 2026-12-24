import { useEffect, useMemo, useState } from 'react'
import { Character } from '../../cast/Character'
import type { Game } from '../../content/types'
import { createRandom } from '../../engine/random'
import { useLocale } from '../../locale'
import { uiText } from '../../uiText'
import { prefersReducedMotion } from '../reducedMotion'
import { TextWithCode } from '../TextWithCode'
import type { GameProps } from './MiniGame'

// Long enough to read the order and all the answers twice.
const coolingSeconds = 30

// Serve every customer before the tea gets cold. Cold tea costs nothing: samo pours a new one.
export function ServeGame({ game, seed, onDone }: GameProps<Extract<Game, { kind: 'serve' }>>) {
  const { locale } = useLocale()
  const [number, setNumber] = useState(0)
  // How many glasses this customer got. A new number starts the cooling again.
  const [glass, setGlass] = useState(1)
  const [wrong, setWrong] = useState<number[]>([])
  const [isColdNow, setIsColdNow] = useState(false)
  const isDone = number === game.customers.length
  const { who, order, answers } = game.customers[Math.min(number, game.customers.length - 1)]

  const answerOrder = useMemo(
    () => createRandom(seed + number).shuffle(answers.map((_, index) => index)),
    [answers, number, seed],
  )

  function serve(answer: number) {
    setIsColdNow(false)
    if (answer !== 0) {
      setWrong([...wrong, answer])
      return
    }
    setWrong([])
    setGlass(1)
    setNumber(number + 1)
    if (number + 1 === game.customers.length) onDone()
  }

  // With reduced motion the tea stays warm, so nobody has to hurry.
  const staysWarm = prefersReducedMotion()
  useEffect(() => {
    if (isDone || staysWarm) return
    const timer = setTimeout(() => {
      setGlass(glass + 1)
      setIsColdNow(true)
    }, coolingSeconds * 1000)
    return () => clearTimeout(timer)
  }, [number, glass, isDone, staysWarm])

  if (isDone) {
    return (
      <div className="game">
        <div className="serve-top">
          <Character name={who} mood="loving" />
          <p className="serve-order" role="status">
            {uiText.everyoneServed[locale]}
          </p>
        </div>
      </div>
    )
  }

  let hint = ''
  if (isColdNow) hint = uiText.newTea[locale]
  if (wrong.length > 0) hint = uiText.notMyOrder[locale]

  return (
    <div className="game">
      <p className="game-task">
        <TextWithCode text={game.task[locale]} />
      </p>
      <p>
        {uiText.customer[locale]} {number + 1} / {game.customers.length}
      </p>
      <div className="serve-top">
        <Character name={who} mood={wrong.length > 0 ? 'shocked' : 'calm'} />
        <p className="serve-order" aria-live="polite">
          <TextWithCode text={order[locale]} />
        </p>
      </div>
      {!staysWarm && (
        <div className="serve-heat" aria-hidden="true">
          <div key={`${number} ${glass}`} style={{ animationDuration: `${coolingSeconds}s` }} />
        </div>
      )}
      <ul className="options">
        {answerOrder.map((answer) => (
          <li key={answer}>
            <button
              type="button"
              className={`button option${wrong.includes(answer) ? ' option-wrong' : ''}`}
              aria-disabled={wrong.includes(answer)}
              onClick={() => !wrong.includes(answer) && serve(answer)}
            >
              <span>
                {wrong.includes(answer) && '✗ '}
                <TextWithCode text={answers[answer][locale]} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="game-hint" role="status">
        {hint}
      </p>
    </div>
  )
}
