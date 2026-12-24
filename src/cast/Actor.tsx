import { Character } from './Character'
import type { CastProps, CharacterName } from './mood'

type ActorProps = CastProps & {
  name: CharacterName
  // The middle of the character, the line it stands on, and how tall it is.
  x: number
  y: number
  height: number
  // Looks the other way.
  flip?: boolean
}

// Puts a character on a line inside a bigger drawing.
export function Actor({ name, x, y, height, flip = false, ...props }: ActorProps) {
  // The box is wide enough for every pose. xMidYMax: in the middle, with the feet at the bottom.
  const width = height * 1.6
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <Character
        name={name}
        x={-width / 2}
        y={-height}
        width={width}
        height={height}
        preserveAspectRatio="xMidYMax meet"
        {...props}
      />
    </g>
  )
}
