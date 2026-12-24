import type { LocalizedText } from '../content/types'
import { allBeliefs, explanations, type Belief } from './beliefs'
import { runCode } from './runCode'

export type Mistake = {
  // One belief, or two that only give this answer together.
  beliefs: Belief[]
  // One explanation for each belief.
  explanations: LocalizedText[]
  // The first step where C# goes another way: runCode(code).steps[stepIndex]
  stepIndex: number
}

export type MistakeResult =
  | { kind: 'correct' }
  // If there are several mistakes, it could be any of them.
  | { kind: 'found'; mistakes: Mistake[] }
  | { kind: 'none' }

// What to say around the explanations.
export const mistakeTexts = {
  several: {
    az: 'bu cavabın bir neçə səbəbi ola bilər:',
    en: 'more than one mistake gives this answer. it could be any of these:',
  },
  none: {
    az: 'bu cavabın haradan gəldiyini tapa bilmədim. gəl koda addım-addım baxaq.',
    en: "i couldn't find where this answer comes from. let's go through the code step by step.",
  },
} satisfies Record<string, LocalizedText>

export function sameOutput(one: string[], other: string[]): boolean {
  return one.length === other.length && one.every((line, index) => line === other[index])
}

// Finds the wrong beliefs that give exactly this answer. `answer` has one text per printed line.
export function findMistake(code: string, answer: string[]): MistakeResult {
  const typed = answer.map((line) => line.trim())
  const real = runCode(code)
  if (real.error) return { kind: 'none' }
  if (sameOutput(real.output, typed)) return { kind: 'correct' }

  const singles = allBeliefs.map((belief) => [belief])
  const pairs = allBeliefs.flatMap((first, index) =>
    allBeliefs.slice(index + 1).map((second) => [first, second]),
  )

  // Pairs are only tried if no single belief fits.
  for (const group of [singles, pairs]) {
    const mistakes: Mistake[] = []
    for (const beliefs of group) {
      const believed = runCode(code, beliefs)
      if (believed.error || !sameOutput(believed.output, typed)) continue

      // The first real step that does not happen in the same way with this belief.
      const believedSteps = believed.steps.map((step) => JSON.stringify(step))
      const stepIndex = real.steps.findIndex(
        (step) => !believedSteps.includes(JSON.stringify(step)),
      )
      mistakes.push({
        beliefs,
        explanations: beliefs.map((belief) => explanations[belief]),
        stepIndex,
      })
    }
    if (mistakes.length > 0) return { kind: 'found', mistakes }
  }
  return { kind: 'none' }
}
