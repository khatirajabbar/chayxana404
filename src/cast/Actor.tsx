import { Character } from './Character'
import type { CastProps, CharacterName } from './mood'
import { sizes } from './sizes'

type ActorProps = Omit<CastProps, 'x' | 'y' | 'scale'> & {
  name: CharacterName
  // The middle of the character, and the line it stands on.
  x: number
  y: number
  // The same scale for everybody keeps their real sizes next to each other.
  scale: number
  // Looks the other way.
  flip?: boolean
}

// Puts a character on a line inside a bigger drawing.
export function Actor({ name, x, y, scale, flip = false, className, ...props }: ActorProps) {
  const { width, height, floor, middle } = sizes[name]
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      {/* Its own group, so an animation can move it without touching the place. */}
      <g className={className}>
        <Character name={name} x={-middle} y={-floor} width={width} height={height} {...props} />
      </g>
    </g>
  )
}
