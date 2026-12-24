import { describe, expect, test } from 'vitest'
import { explanations } from './beliefs'
import { closestMistakes, findMistake } from './findMistake'
import { runCode } from './runCode'

const programB = `int m = 10;
int n = 11;
m += n;
n++;
m += 1;
int a = m - n;
a += n;
Console.WriteLine(n);
Console.WriteLine(a);
Console.WriteLine(m);`

const programC = `int a = 5;
int b = ++a;
b += 10;
b--;
Console.WriteLine(a);
Console.WriteLine(b);`

// Only the names of the beliefs, one list for every possible mistake.
function findBeliefs(code: string, answer: string[]) {
  const result = findMistake(code, answer)
  return result.kind === 'found' ? result.mistakes.map((mistake) => mistake.beliefs) : result.kind
}

describe('the four tests from step 3', () => {
  test('C answered 5, 15', () => {
    expect(findBeliefs(programC, ['5', '15'])).toEqual([['preNoSideEffect']])
  })
  test('C answered 5, 16', () => {
    expect(findBeliefs(programC, ['5', '16'])).toEqual([['postIgnored', 'preNoSideEffect']])
  })
  test('B answered 11, 22, 22', () => {
    expect(findBeliefs(programB, ['11', '22', '22'])).toEqual([['postIgnored']])
  })
  test('B answered 22, 0, 22', () => {
    expect(findBeliefs(programB, ['22', '0', '22'])).toBe('none')
  })
})

test('the right answer is not a mistake', () => {
  expect(findBeliefs(programC, ['6', '15'])).toBe('correct')
  expect(findBeliefs(programC, [' 6', '15 '])).toBe('correct')
})

test('one match comes with its explanation and the step where the two versions differ', () => {
  const result = findMistake(programC, ['5', '15'])
  if (result.kind !== 'found') throw new Error('nothing found')
  const [mistake] = result.mistakes
  expect(mistake.explanations).toEqual([explanations.preNoSideEffect])
  // The number points into the trace of the real run, so the x-ray can open there.
  const step = runCode(programC).steps[mistake.stepIndex]
  expect([step.line, step.part, step.value]).toEqual([2, '++a', 6])
})

// Each row: an expression, a wrong answer, and the first part where C# goes another way.
test.each([
  ['a + b * c', '20', 'b * c'],
  ['a + b * c++', '20', 'b * c++'],
  ['a++ + b', '6', 'a++'],
  ['a += b', '3', 'a += b'],
])('%s answered %s differs first at %s', (expression, answer, part) => {
  const code = `int a = 2;\nint b = 3;\nint c = 4;\nConsole.WriteLine(${expression});`
  const result = findMistake(code, [answer])
  if (result.kind !== 'found') throw new Error('nothing found')
  expect(runCode(code).steps[result.mistakes[0].stepIndex].part).toBe(part)
})

test('several single beliefs can give the same answer, and all of them are reported', () => {
  // 3 / 2 rounded up is 2, and x just set to 2 is also 2.
  expect(findBeliefs('int x = 3; x /= 2; Console.WriteLine(x);', ['2'])).toEqual([
    ['compoundAsAssign'],
    ['divisionRoundsUp'],
  ])
})

test('pairs are only tried when no single belief fits', () => {
  // postIgnored alone gives 5, so no pair with postIgnored is reported.
  expect(findBeliefs('int x = 5; x++; Console.WriteLine(x);', ['5'])).toEqual([['postIgnored']])
})

test('an answer with too few or too many lines has no match', () => {
  expect(findBeliefs(programC, ['5'])).toBe('none')
  expect(findBeliefs(programC, ['5', '15', '1'])).toBe('none')
  expect(findBeliefs(programC, [])).toBe('none')
})

test('code that does not run has no match', () => {
  expect(findBeliefs('int a = 5; Console.WriteLine(a / 0);', [])).toBe('none')
  expect(findBeliefs('salam', [])).toBe('none')
})

test('true instead of True is correct, with a note', () => {
  const code = 'int x = 5; Console.WriteLine(x > 3); Console.WriteLine(x);'
  expect(findMistake(code, ['true', '5'])).toEqual({ kind: 'correct', onlyCapitals: true })
  expect(findMistake(code, ['True', '5'])).toEqual({ kind: 'correct', onlyCapitals: false })
  expect(findBeliefs(code, ['TRUE', '5'])).toBe('none')
})

test('a wrong answer in lowercase still finds the mistake', () => {
  const code = 'int x = 5; bool c = x < 3 && x > 1; Console.WriteLine(c);'
  expect(findBeliefs(code, ['true'])).toEqual([['andAsOr']])
})

test('at most two mistakes are shown, the ones about the idea first', () => {
  const result = findMistake('int x = 3; x /= 2; Console.WriteLine(x);', ['2'])
  if (result.kind !== 'found') throw new Error('nothing found')
  const names = (idea: 'arithmetic' | 'assignment') =>
    closestMistakes(result.mistakes, idea).map((mistake) => mistake.beliefs[0])
  expect(names('arithmetic')).toEqual(['divisionRoundsUp', 'compoundAsAssign'])
  expect(names('assignment')).toEqual(['compoundAsAssign', 'divisionRoundsUp'])
  const three = [...result.mistakes, ...result.mistakes]
  expect(closestMistakes(three, 'logical')).toHaveLength(2)
})
