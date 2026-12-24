import { describe, expect, test } from 'vitest'
import { allBeliefs, beliefIdeas } from './beliefs'
import { generatePuzzle, levels, topics, type Level, type Topic } from './generatePuzzle'
import { runCode } from './runCode'

const seeds = Array.from({ length: 500 }, (_, index) => index + 1)

const lineCounts: Record<Level, number[]> = { 1: [3, 4], 2: [5, 6], 3: [5, 6] }

// Every logical puzzle prints the bool and everything ++ or -- could change, so it is longer.
const logicalLineCounts: Record<Level, number[]> = { 1: [5], 2: [6], 3: [7] }

// Every topic on every level: 6 topics x 3 levels, 500 seeds each.
const everyKind = topics.flatMap((topic) => levels.map((level): [Topic, Level] => [topic, level]))

describe.each(everyKind)('500 puzzles about %s on level %i', (topic, level) => {
  const puzzles = seeds.map((seed) => generatePuzzle(seed, topic, level))

  test('have the right number of lines', () => {
    for (const { code } of puzzles) {
      const counts = topic === 'logical' ? logicalLineCounts : lineCounts
      expect(counts[level]).toContain(code.split('\n').length)
    }
  })

  test('run without an error, and the engine calculated the answer', () => {
    for (const { code, output } of puzzles) {
      const result = runCode(code)
      expect(result.error).toBeNull()
      expect(result.output).toEqual(output)
      expect(output.length).toBeGreaterThan(0)
    }
  })

  test('keep every value between -99 and 99', () => {
    for (const { code } of puzzles) {
      const values = runCode(code).steps.flatMap((step) => [
        Number(step.value),
        ...Object.values(step.variables).map(Number),
      ])
      expect(Math.min(...values)).toBeGreaterThanOrEqual(-99)
      expect(Math.max(...values)).toBeLessThanOrEqual(99)
    }
  })

  test('have a different output for at least one wrong belief about the topic', () => {
    for (const { code, output } of puzzles) {
      const caught = allBeliefs.filter((belief) => {
        const result = runCode(code, [belief])
        return result.error === null && result.output.join() !== output.join()
      })
      const aboutTopic = caught.filter(
        (belief) => topic === 'operators' || beliefIdeas[belief] === topic,
      )
      expect(aboutTopic.length, code).toBeGreaterThan(0)
    }
  })

  test('never use a variable twice in a line if it also has ++ or --', () => {
    for (const { code } of puzzles) {
      for (const line of code.split('\n')) {
        const changed = [...line.matchAll(/(?:\+\+|--)([a-z])|([a-z])(?:\+\+|--)/g)]
        for (const match of changed) {
          const name = match[1] ?? match[2]
          const uses = line.match(new RegExp(`\\b${name}\\b`, 'g'))
          expect(uses, line).toHaveLength(1)
        }
      }
    }
  })

  test('are mostly different from each other', () => {
    const different = new Set(puzzles.map((puzzle) => puzzle.code))
    expect(different.size).toBeGreaterThan(300)
  })

  test('print the variable that the last line before Console.WriteLine changes', () => {
    for (const { code } of puzzles) {
      const lines = code.split('\n')
      const last = lines.findLast((line) => !line.startsWith('Console'))!
      // The first single letter in the line: int b = ..., b += ..., b++; or ++b;
      const name = last.match(/\b[a-z]\b/)![0]
      expect(lines, code).toContain(`Console.WriteLine(${name});`)
    }
  })

  if (level === 3) {
    test('have ++ and -- inside one longer expression', () => {
      for (const { code } of puzzles) {
        const long = code.split('\n').filter((line) => /\+\+/.test(line) && /--/.test(line))
        expect(long, code).toHaveLength(1)
        // At least three variables: one with ++, one with -- and one more.
        expect(long[0].match(/\b[a-z]\b/g)!.length).toBeGreaterThanOrEqual(3)
      }
    })
  }
})

describe.each(levels)('logical puzzles on level %i', (level) => {
  const puzzles = seeds.map((seed) => generatePuzzle(seed, 'logical', level))

  test('print the bool and every variable with ++ or --', () => {
    for (const { code } of puzzles) {
      const line = code.split('\n').find((line) => line.startsWith('bool'))!
      const names = [...line.matchAll(/bool ([a-z])|(?:\+\+|--)([a-z])|([a-z])(?:\+\+|--)/g)]
      expect(names.length).toBeGreaterThanOrEqual(2)
      for (const match of names) {
        expect(code).toContain(`Console.WriteLine(${match[1] ?? match[2] ?? match[3]});`)
      }
    }
  })

  test('sometimes run the right side and sometimes skip it', () => {
    const skipped = puzzles.filter(({ code }) => {
      const parts = runCode(code).steps.map((step) => step.part)
      const changes = code.match(/\+\+[a-z]|--[a-z]|[a-z]\+\+|[a-z]--/g)!
      return changes.some((change) => !parts.includes(change))
    })
    expect(skipped.length).toBeGreaterThan(100)
    expect(skipped.length).toBeLessThan(450)
  })
})

test('the same seed always gives the same puzzle', () => {
  for (const [topic, level] of everyKind) {
    expect(generatePuzzle(404, topic, level)).toEqual(generatePuzzle(404, topic, level))
  }
})

test('strange seeds work too', () => {
  for (const seed of [0, -1, -404, 2147483646, 2147483647, 9007199254740991]) {
    expect(generatePuzzle(seed, 'operators', 1).output.length).toBeGreaterThan(0)
  }
})
