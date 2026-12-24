import { describe, expect, test } from 'vitest'
import { runCode } from '../engine/runCode'
import { loadLesson, writtenIds } from './loadLesson'
import { outputOf } from './questions'
import type { Example, LocalizedText, Question } from './types'

// Rules that every written lesson has to follow.

const isText = (value: object): value is LocalizedText => 'az' in value && 'en' in value

// Finds everything of one kind, wherever it is inside the lesson.
function findAll<T>(value: unknown, isIt: (value: object) => boolean): T[] {
  if (typeof value !== 'object' || value === null) return []
  return isIt(value) ? [value as T] : Object.values(value).flatMap((one) => findAll<T>(one, isIt))
}

// Without the code, and without words that have a capital letter on purpose, like JSON, DevOps or ABŞ.
const withoutNames = (text: string) =>
  text.replace(/`[^`]*`/g, '').replace(/ABŞ|[A-Za-z.#]*[A-Z][A-Za-z.#0-9]*/g, '')

describe.each(writtenIds)('%s', async (lessonId) => {
  const lesson = await loadLesson(lessonId)
  const questions: Question[] = [...lesson.quiz, ...lesson.kamran]
  const texts = findAll<LocalizedText>(lesson, isText)

  test('has all its pieces', () => {
    expect(lesson.parts.length).toBeGreaterThanOrEqual(3)
    expect(lesson.parts.length).toBeLessThanOrEqual(6)
    expect([2, 3]).toContain(lesson.mistakes.length)
    expect(lesson.quiz).toHaveLength(8)
    expect(lesson.kamran.length).toBeGreaterThanOrEqual(2)
    for (const part of lesson.parts) {
      if (typeof part !== 'function') expect(part.choices.length).toBeGreaterThanOrEqual(2)
    }
  })

  test('has every text in both languages, with backticks in pairs', () => {
    for (const { az, en } of texts) {
      for (const text of [az, en]) {
        expect(text.trim()).not.toBe('')
        expect(text.split('`').length % 2, text).toBe(1)
      }
    }
  })

  test('is typed in lowercase, except for names', () => {
    for (const { az } of texts) expect(withoutNames(az)).not.toMatch(/[ƏŞÇĞİÖÜI]/)
  })

  // The options are shuffled, so "the second answer" is a different one every time.
  test('never explains an option by its place', () => {
    for (const { explanation } of questions) {
      expect(explanation.az).not.toMatch(/(ikinci|üçüncü|dördüncü) (cavab|variant)/)
      expect(explanation.en).not.toMatch(/(second|third|fourth) (answer|option)/)
    }
  })

  test('has questions with their own ids and different options', () => {
    expect(new Set(questions.map((question) => question.id)).size).toBe(questions.length)
    for (const question of questions) {
      if (question.kind === 'choice') {
        expect(question.options.length).toBeGreaterThanOrEqual(3)
        for (const locale of ['az', 'en'] as const) {
          const options = question.options.map((option) => option[locale])
          expect(new Set(options).size, question.id).toBe(options.length)
        }
      } else {
        expect(outputOf(question.example).length, question.id).toBeGreaterThan(0)
      }
    }
  })

  test('has only engine examples that the engine can run', () => {
    const examples = findAll<Example>(lesson, (value) => 'language' in value && 'code' in value)
    for (const { code, prints } of examples) {
      if (prints === 'engine') expect(runCode(code).error, code).toBeNull()
    }
  })

  if (typeof lesson.opening !== 'function') {
    const { shots } = lesson.opening
    test('has an opening scene of 5 to 12 seconds', () => {
      const seconds = shots.reduce((sum, shot) => sum + shot.seconds, 0)
      expect(seconds).toBeGreaterThanOrEqual(5)
      expect(seconds).toBeLessThanOrEqual(12)
    })
  }
})
