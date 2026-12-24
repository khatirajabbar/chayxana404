import type { Mood } from './mood'

type EyesProps = {
  mood: Mood
  // The middle of the left eye and of the right eye.
  left: number
  right: number
  y: number
  // The colour of the eyelids: the same as the face.
  lid: string
  // Goats have wide, flat pupils.
  goat?: boolean
}

// The eyes of lalə and noxud. samo has his own, because of his heavy eyelids.
export function Eyes({ mood, left, right, y, lid, goat = false }: EyesProps) {
  return (
    <g className="cast-eyes">
      {[left, right].map((x) => (
        <Eye key={x} mood={mood} x={x} y={y} lid={lid} goat={goat} />
      ))}
    </g>
  )
}

type EyeProps = { mood: Mood; x: number; y: number; lid: string; goat: boolean }

function Eye({ mood, x, y, lid, goat }: EyeProps) {
  if (mood === 'happy') {
    return <path d={`M${x - 11} ${y + 4} q11 -15 22 0`} fill="none" />
  }
  if (mood === 'asleep') {
    return <path d={`M${x - 11} ${y} q11 11 22 0`} fill="none" />
  }
  if (mood === 'shocked') {
    return (
      <>
        <circle cx={x} cy={y} r="15" fill="#fff" />
        <circle cx={x} cy={y} r="3" fill="var(--ink)" />
      </>
    )
  }
  return (
    <>
      {goat ? (
        <>
          <circle cx={x} cy={y} r="13" fill="#fff" />
          <rect x={x - 9} y={y - 4} width="18" height="8" rx="4" fill="var(--ink)" stroke="none" />
        </>
      ) : (
        <>
          <ellipse cx={x} cy={y} rx="8" ry="11" fill="var(--ink)" stroke="none" />
          <circle cx={x + 3} cy={y - 4} r="3" fill="#fff" stroke="none" />
        </>
      )}
      {/* A smug eye is half closed. */}
      {mood === 'smug' && (
        <>
          <path d={`M${x - 14} ${y - 1} v-7 q14 -19 28 0 v7 Z`} fill={lid} stroke="none" />
          <path d={`M${x - 14} ${y - 1} h28`} />
        </>
      )}
    </>
  )
}
