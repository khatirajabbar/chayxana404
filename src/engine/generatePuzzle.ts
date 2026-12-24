import { allBeliefs, beliefIdeas, type Idea } from './beliefs'
import { sameOutput } from './findMistake'
import { createRandom, type Random } from './random'
import { runCode } from './runCode'

const ideas: Idea[] = ['arithmetic', 'assignment', 'increment', 'precedence']

// 'operators' is a mix of all the ideas.
export type Topic = Idea | 'operators'
export const topics: Topic[] = [...ideas, 'operators']

export type Level = 1 | 2 | 3
export const levels: Level[] = [1, 2, 3]

export type Puzzle = {
  seed: number
  topic: Topic
  level: Level
  code: string
  // Calculated by the engine: what the code really prints.
  output: string[]
}

const biggestValue = 99
const nameLists = ['abcde', 'mnkpr', 'xyzst']
const compoundOperators = ['+=', '-=', '*=', '/=', '%=']

// The same seed, topic and level always give the same puzzle.
export function generatePuzzle(seed: number, topic: Topic, level: Level): Puzzle {
  const random = createRandom(seed)
  // Write random code until it makes a good puzzle. This usually takes a few tries.
  for (let attempt = 0; attempt < 1000; attempt++) {
    const code = writeCode(random, topic, level)
    if (code !== null && isGoodPuzzle(code, topic)) {
      return { seed, topic, level, code, output: runCode(code).output }
    }
  }
  throw new Error(`no puzzle for seed ${seed}, topic ${topic}, level ${level}`)
}

function isGoodPuzzle(code: string, topic: Topic): boolean {
  const { output, steps, error } = runCode(code)
  // For example division by zero.
  if (error) return false

  const values = steps.flatMap((step) => [step.value, ...Object.values(step.variables)])
  if (values.some((value) => Math.abs(Number(value)) > biggestValue)) return false

  // At least one wrong belief about this topic must give a different output.
  return allBeliefs.some((belief) => {
    if (topic !== 'operators' && beliefIdeas[belief] !== topic) return false
    const believed = runCode(code, [belief])
    return !believed.error && !sameOutput(believed.output, output)
  })
}

// Writes random code: first variables, then lines about the topic, then Console.WriteLine.
// Every line uses a variable at most once, so ++ and -- never meet the same variable again.
// Gives null if the code did not work out.
function writeCode(random: Random, topic: Topic, level: Level): string | null {
  const names = random.pick(nameLists)
  const lineCount = level === 1 ? random.between(3, 4) : random.between(5, 6)
  const printCount = random.between(1, 2)
  const variables: string[] = []
  const lines: string[] = []
  // The variable that the newest line changed.
  let lastChanged = ''

  function addLine(line: string, changed: string) {
    lines.push(line)
    lastChanged = changed
  }

  // Adds a line like: int b = a + 2;
  function declare(value: string) {
    const name = names[variables.length]
    variables.push(name)
    addLine(`int ${name} = ${value};`, name)
  }

  function pickIdea(): Idea {
    return topic === 'operators' ? random.pick(ideas) : topic
  }

  function addShortLine(idea: Idea) {
    const [first, second] = random.shuffle(variables)
    const number = random.between(2, 9)
    // The second value is another variable if there is one, or a number.
    const other = random.pick([second ?? number, number])

    switch (idea) {
      case 'arithmetic':
        declare(`${first} ${random.pick(['/', '%'])} ${other}`)
        break
      case 'assignment':
        addLine(`${first} ${random.pick(compoundOperators)} ${other};`, first)
        break
      case 'increment': {
        const change = random.pick([`${first}++`, `++${first}`, `${first}--`, `--${first}`])
        // Alone on a line, or handing its value over to a new variable.
        if (random.pick([true, false])) declare(change)
        else addLine(`${change};`, first)
        break
      }
      case 'precedence': {
        const strong = random.pick(['*', '/', '%'])
        declare(`${first} ${random.pick(['+', '-'])} ${other} ${strong} ${random.between(2, 9)}`)
        break
      }
    }
  }

  // One longer expression with ++, -- and a third variable, for level 3.
  function addLongLine(idea: Idea) {
    const [first, second, third] = random.shuffle(variables)
    const plus = random.pick([`${first}++`, `++${first}`])
    const minus = random.pick([`${second}--`, `--${second}`])
    const [a, b, c] = random.shuffle([plus, minus, third])
    const weak = random.pick(['+', '-'])

    switch (idea) {
      case 'arithmetic':
        declare(`${a} ${random.pick(['/', '%'])} ${b} ${weak} ${c}`)
        break
      case 'assignment': {
        const [left, right] = random.shuffle([plus, minus])
        addLine(`${third} ${random.pick(compoundOperators)} ${left} ${weak} ${right};`, third)
        break
      }
      case 'increment':
        declare(`${a} ${weak} ${b} ${random.pick(['+', '-'])} ${c}`)
        break
      case 'precedence':
        declare(`${a} ${weak} ${b} ${random.pick(['*', '/', '%'])} ${c}`)
        break
    }
  }

  // Level 1 starts with one variable, level 2 with two and level 3 with three.
  for (let count = 0; count < level; count++) {
    declare(String(random.between(2, 20)))
  }

  const longLineCount = level === 3 ? 1 : 0
  while (lines.length < lineCount - printCount - longLineCount) addShortLine(pickIdea())
  if (level === 3) addLongLine(pickIdea())

  // Not enough variables to print, so this code would be too short.
  if (variables.length < printCount) return null
  // Always print the last result, so nobody can skip the hardest line.
  const others = random.shuffle(variables.filter((name) => name !== lastChanged))
  const printed = [lastChanged, ...others].slice(0, printCount)
  for (const name of random.shuffle(printed)) {
    lines.push(`Console.WriteLine(${name});`)
  }
  return lines.join('\n')
}
