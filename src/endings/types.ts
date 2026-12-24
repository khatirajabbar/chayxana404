import type { ComponentType } from 'react'
import type { LocalizedText } from '../content/types'

// Finds the things inside the picture that should move: select('.noxud')
export type Select = (selector: string) => Element[]

export type EndingShot = {
  seconds: number
  text?: LocalizedText
  // When the text appears. Without it, right away. A second of silence makes a joke better.
  textAfter?: number
  // The picture, in a box of 1600 by 900. With reduced motion it is shown like this, without moving.
  Picture: ComponentType
  // Adds the movement of this shot to a GSAP timeline.
  animate?: (timeline: gsap.core.Timeline, select: Select) => void
}

export type Ending = { id: string; title: LocalizedText; shots: EndingShot[] }
