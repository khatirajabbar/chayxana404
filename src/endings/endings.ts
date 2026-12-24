import type { Progress } from '../storage/progress'
import { coldTea } from './coldTea'
import { lastSugar } from './lastSugar'
import { queue } from './queue'
import type { Ending } from './types'

export const endings: Ending[] = [lastSugar, queue, coldTea]

// Endings you have not seen come first. After that it is random, but never the same one twice in
// a row. `random` gives a number from 0 up to 1, like Math.random.
export function pickEnding(progress: Progress, random: () => number): Ending {
  const unseen = endings.filter((ending) => !progress.endings.includes(ending.id))
  const others = endings.filter((ending) => ending.id !== progress.lastEnding)
  const list = unseen.length > 0 ? unseen : others
  return list[Math.floor(random() * list.length)]
}
