import { describe, expect, test } from 'vitest'
import { runCode } from '../engine/runCode'
import { operators } from './csharp/operators'
import { episodes } from './episodes'

describe.each(episodes)('episode $id', ({ title, coldOpenCode, lessonCards }) => {
  test('all code runs and prints something', () => {
    for (const code of [coldOpenCode, ...lessonCards.map((card) => card.code)]) {
      const { output, error } = runCode(code)
      expect(error, code).toBeNull()
      expect(output.length).toBeGreaterThan(0)
    }
  })

  test('code lines are short enough for a phone', () => {
    for (const code of [coldOpenCode, ...lessonCards.map((card) => card.code)]) {
      for (const line of code.split('\n')) expect(line.length, line).toBeLessThanOrEqual(34)
    }
  })

  test('4 to 6 cards, each with at most 50 words per language', () => {
    expect(lessonCards.length).toBeGreaterThanOrEqual(4)
    expect(lessonCards.length).toBeLessThanOrEqual(6)
    for (const { text } of lessonCards) {
      expect(text.az.split(/\s+/).length, text.az).toBeLessThanOrEqual(50)
      expect(text.en.split(/\s+/).length, text.en).toBeLessThanOrEqual(50)
    }
  })

  test('text is there in both languages and lowercase, except for code', () => {
    // Takes out `code` and the name C#.
    const withoutCode = (text: string) => text.replace(/`[^`]*`|C#/g, '')
    for (const text of [title, ...lessonCards.flatMap((card) => [card.title, card.text])]) {
      expect(text.az).not.toBe('')
      expect(text.en).not.toBe('')
      expect(withoutCode(text.az)).toBe(withoutCode(text.az).toLocaleLowerCase('az'))
      expect(withoutCode(text.en)).toBe(withoutCode(text.en).toLocaleLowerCase('en'))
    }
  })
})

describe('what the operators cards say is what the engine says', () => {
  const cardText = (id: string) => operators.lessonCards.find((card) => card.id === id)!.text

  test('10 / 4', () => {
    const [printed] = runCode('Console.WriteLine(10 / 4);').output
    expect(cardText('arithmetic').az).toContain(`\`10 / 4\` nəticəsi 2.5 yox, ${printed} olur`)
    expect(cardText('arithmetic').en).toContain(`\`10 / 4\` is ${printed}, not 2.5`)
  })

  test('the first b++ does not run, the second one does', () => {
    const { code } = operators.lessonCards.find((card) => card.id === 'logical')!
    const lines = runCode(code)
      .steps.filter((step) => step.part === 'b++')
      .map((step) => step.line)
    expect(lines).toEqual([5])
  })
})
