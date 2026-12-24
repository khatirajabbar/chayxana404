import type { SVGProps } from 'react'

export type CharacterName = 'lale' | 'kamran' | 'xezri' | 'nergiz' | 'noxud' | 'dolma' | 'samo'

export type Mood =
  | 'calm'
  | 'happy'
  | 'smug'
  | 'shocked'
  | 'crying'
  | 'furious'
  | 'sleepy'
  | 'asleep'
  // in love with tea
  | 'loving'

// Every character takes a mood, and everything else an <svg> can have (x, y, width, className).
export type CastProps = SVGProps<SVGSVGElement> & {
  mood?: Mood
  // Opens and closes the mouth, for when it's their turn to speak.
  talking?: boolean
  // Only for noxud: his cheeks are full of sugar.
  fullCheeks?: boolean
}
