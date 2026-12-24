import { findMistake, sameOutput } from '../engine/findMistake'
import type { Random } from '../engine/random'
import { runCode } from '../engine/runCode'
import type { AskedQuestion } from './loadLesson'
import type { Example, OutputQuestion, Question } from './types'

// The number of an option in a choice question, or one text per printed line.
export type Answer = number | string[]

// What an example prints, one text per line. An empty list if it prints nothing.
export function outputOf(example: Example): string[] {
  if (example.prints === undefined) return []
  return example.prints === 'engine' ? runCode(example.code).output : example.prints.split('\n')
}

// Does the answer say the same as C#? `true` instead of `True` is fine, but it gets a note.
export function checkOutput({ example }: OutputQuestion, answer: string[]) {
  if (example.prints === 'engine') {
    const result = findMistake(example.code, answer)
    return { isCorrect: result.kind === 'correct', result }
  }
  return { isCorrect: sameOutput(outputOf(example), answer), result: null }
}

// The first option of a choice question is always the correct one.
export function isCorrect(question: Question, answer: Answer | undefined): boolean {
  if (answer === undefined) return false
  if (question.kind === 'choice') return answer === 0
  return Array.isArray(answer) && checkOutput(question, answer).isCorrect
}

// Takes questions from every lesson in turn, so no lesson is forgotten.
export function mixQuestions(lists: AskedQuestion[][], count: number, random: Random) {
  const shuffled = random.shuffle(lists.map((list) => random.shuffle(list)))
  const longest = Math.max(0, ...shuffled.map((list) => list.length))
  const mixed: AskedQuestion[] = []
  for (let round = 0; round < longest; round++) {
    for (const list of shuffled) if (list[round]) mixed.push(list[round])
  }
  return random.shuffle(mixed.slice(0, count))
}
