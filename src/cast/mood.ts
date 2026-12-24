import type { SVGProps } from 'react'

export type Mood = 'calm' | 'happy' | 'smug' | 'shocked' | 'asleep'

// Every character takes a mood, and everything else an <svg> can have (x, y, width, className).
export type CastProps = SVGProps<SVGSVGElement> & {
  mood?: Mood
  // Opens and closes the mouth, for when it's their turn to speak.
  talking?: boolean
}
