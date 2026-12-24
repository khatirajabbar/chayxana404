import { useEffect, useState } from 'react'
import { Character } from '../cast/Character'
import type { CharacterName } from '../cast/mood'
import { TeaGlass } from '../scenery/TeaGlass'
import { useProgress } from '../storage/progress'
import './Reaction.css'

// What just happened. 'nothing' means a question is on the page and nobody answered yet.
export type Happened = 'nothing' | 'right' | 'threeInARow' | 'wrong'

// Reactions last under 2 seconds, and nothing waits for them.
const reactionTime = 1800
const sleepTime = 40_000

const napkinColors = ['#fff', '#ffc928', '#f08fa5', '#a9dfd6']

type ReactionProps = {
  happened: Happened
  // A new number for every question, so the same reaction can come twice in a row.
  turn: number
  // Two mistakes with the same idea: lalə quietly puts a glass of tea here.
  showTea: boolean
  // Who watches while you think.
  host: CharacterName
}

export function Reaction({ happened, turn, showTea, host }: ReactionProps) {
  const { reactions } = useProgress()
  const [phase, setPhase] = useState<'reacting' | 'waiting' | 'asleep'>('waiting')

  useEffect(() => {
    if (happened === 'nothing') {
      setPhase('waiting')
      const timer = setTimeout(() => setPhase('asleep'), sleepTime)
      return () => clearTimeout(timer)
    }
    setPhase('reacting')
    const timer = setTimeout(() => setPhase('waiting'), reactionTime)
    return () => clearTimeout(timer)
  }, [happened, turn])

  if (!reactions) return null

  const tea = showTea && (
    <svg viewBox="-30 -60 60 66" className="reaction-tea" aria-hidden="true">
      <TeaGlass x={0} y={0} />
    </svg>
  )

  if (phase === 'reacting' && happened === 'threeInARow') {
    return (
      <div className="reaction reaction-pair">
        <Character name="samo" mood="happy" />
        <Character name="lale" mood="happy" className="reaction-dance" />
        <svg viewBox="0 0 200 120" className="napkins" aria-hidden="true">
          {Array.from({ length: 14 }, (_, index) => (
            <rect
              key={index}
              x={(index * 61) % 200}
              y={(index * 23) % 40}
              width="12"
              height="12"
              fill={napkinColors[index % 4]}
              stroke="var(--ink)"
              style={{ animationDelay: `${(index % 5) * 80}ms` }}
            />
          ))}
        </svg>
      </div>
    )
  }
  if (phase === 'reacting' && happened === 'right') {
    return (
      <div className="reaction">
        <Character name="noxud" mood="smug" className="reaction-dance" />
        {tea}
      </div>
    )
  }
  if (phase === 'reacting') {
    // samo gets annoyed at the question, or noxud pretends he knew it. They take turns.
    return (
      <div className="reaction">
        {turn % 2 === 0 ? (
          <Character name="samo" mood="furious" />
        ) : (
          <Character name="noxud" mood="shocked" />
        )}
        {tea}
      </div>
    )
  }
  return (
    <div className="reaction">
      <Character name={host} mood={phase === 'asleep' ? 'asleep' : 'calm'} />
      {tea}
    </div>
  )
}
