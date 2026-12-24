import { expect, test } from 'vitest'
import { allBeliefs, explanations, type Belief } from './beliefs'
import { runCode } from './runCode'

// Each row: a belief, some code, what C# prints and what someone with this belief expects.
test.each<[Belief, string, string[], string[]]>([
  ['postIgnored', 'int x = 5; x++; Console.WriteLine(x);', ['6'], ['5']],
  ['postIgnored', 'int x = 5; int y = x--; Console.WriteLine(x); Console.WriteLine(y);', ['4', '5'], ['5', '5']],
  ['preNoSideEffect', 'int x = 5; int y = ++x; Console.WriteLine(x); Console.WriteLine(y);', ['6', '6'], ['5', '6']],
  ['preNoSideEffect', 'int x = 5; int y = --x; Console.WriteLine(x); Console.WriteLine(y);', ['4', '4'], ['5', '4']],
  ['preAsPost', 'int x = 5; int y = ++x; Console.WriteLine(x); Console.WriteLine(y);', ['6', '6'], ['6', '5']],
  ['postAsPre', 'int x = 5; int y = x++; Console.WriteLine(x); Console.WriteLine(y);', ['6', '5'], ['6', '6']],
  ['compoundAsAssign', 'int x = 5; x += 3; Console.WriteLine(x);', ['8'], ['3']],
  ['compoundAsAssign', 'int x = 5; x *= 3 + 1; Console.WriteLine(x);', ['20'], ['4']],
  ['leftToRight', 'Console.WriteLine(2 + 3 * 4);', ['14'], ['20']],
  ['leftToRight', 'Console.WriteLine(10 - 7 % 4 + 1);', ['8'], ['4']],
  ['divisionRoundsUp', 'Console.WriteLine(10 / 4);', ['2'], ['3']],
  ['divisionRoundsUp', 'int x = 7; x /= 2; Console.WriteLine(x);', ['3'], ['4']],
  ['modAsDivision', 'Console.WriteLine(17 % 5);', ['2'], ['3']],
  ['modAsDivision', 'int x = 17; x %= 5; Console.WriteLine(x);', ['2'], ['3']],
  ['andAsOr', 'Console.WriteLine(2 > 1 && 1 > 2);', ['False'], ['True']],
  ['andAsOr', 'int x = 5; Console.WriteLine(1 > 2 && x++ == 5); Console.WriteLine(x);', ['False', '5'], ['True', '6']],
  ['noShortCircuit', 'int x = 5; Console.WriteLine(1 > 2 && x++ == 5); Console.WriteLine(x);', ['False', '5'], ['False', '6']],
  ['noShortCircuit', 'int x = 5; Console.WriteLine(2 > 1 || x-- == 5); Console.WriteLine(x);', ['True', '5'], ['True', '4']],
])('%s: %s', (belief, code, printed, expected) => {
  expect(runCode(code).output).toEqual(printed)
  expect(runCode(code, [belief]).output).toEqual(expected)
})

// Code where a belief should change nothing.
test.each<[Belief, string]>([
  ['postIgnored', 'int x = 5; ++x; Console.WriteLine(x);'],
  ['preNoSideEffect', 'int x = 5; x++; Console.WriteLine(x);'],
  ['compoundAsAssign', 'int x = 5; x = 3; Console.WriteLine(x);'],
  ['leftToRight', 'Console.WriteLine(2 + (3 * 4));'],
  ['leftToRight', 'Console.WriteLine(2 + 3 < 4 && true);'],
  ['divisionRoundsUp', 'Console.WriteLine(8 / 4);'],
  // -3.5 rounded up is -3, and that is what C# prints too.
  ['divisionRoundsUp', 'Console.WriteLine(-7 / 2);'],
  ['modAsDivision', 'Console.WriteLine(17 / 5);'],
  ['andAsOr', 'int x = 5; Console.WriteLine(2 > 1 || x++ == 5); Console.WriteLine(x);'],
  ['andAsOr', 'Console.WriteLine(2 > 1 && 3 > 2);'],
  ['noShortCircuit', 'int x = 5; Console.WriteLine(2 > 1 && x++ == 5); Console.WriteLine(x);'],
])('%s changes nothing in: %s', (belief, code) => {
  expect(runCode(code, [belief])).toEqual(runCode(code))
})

test('two beliefs work together', () => {
  // 17 % 5 is seen as 17 / 5, and that is rounded up to 4.
  const { output } = runCode('Console.WriteLine(17 % 5);', ['modAsDivision', 'divisionRoundsUp'])
  expect(output).toEqual(['4'])
})

test('every belief has a lowercase explanation in both languages', () => {
  for (const belief of allBeliefs) {
    const { az, en } = explanations[belief]
    expect(az).not.toBe('')
    expect(en).not.toBe('')
    // Only the name C# keeps its capital letter.
    expect(az.replaceAll('C#', '')).toBe(az.replaceAll('C#', '').toLocaleLowerCase('az'))
    expect(en.replaceAll('C#', '')).toBe(en.replaceAll('C#', '').toLocaleLowerCase('en'))
  }
})
