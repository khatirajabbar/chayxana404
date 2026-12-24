import { ArithmeticPart } from './csharp/operators-and-expressions/ArithmeticPart'
import { OpeningScene } from './csharp/operators-and-expressions/OpeningScene'
import { mainIdea } from './csharp/operators-and-expressions/text'
import type { Lesson } from './types'

// Every written lesson. The names are the ids from course.ts.
export const lessons: Record<string, Lesson> = {
  'operators-and-expressions': { mainIdea, OpeningScene, parts: [ArithmeticPart] },
}
