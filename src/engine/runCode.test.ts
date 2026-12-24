import { describe, expect, test } from 'vitest'
import { runCode } from './runCode'

// The code must run without an error and print exactly these lines.
function expectOutput(code: string, output: string[]) {
  const result = runCode(code)
  expect(result.error).toBeNull()
  expect(result.output).toEqual(output)
}

// The code must stop with an error on this line, and the English message must contain this text.
function expectError(code: string, line: number, text: string) {
  const { error } = runCode(code)
  expect(error?.line).toBe(line)
  expect(error?.message.en).toContain(text)
}

describe('the five programs from step 2', () => {
  test('A', () => {
    const code = `int a = 3;
int b = 7;
a = b;
a += 3;
int c = --a;
c += a++ + ++b;
Console.WriteLine(a);
Console.WriteLine(c);
Console.WriteLine(b);
Console.WriteLine(a++ - --b);
Console.WriteLine(a + b + c);`
    expectOutput(code, ['10', '26', '8', '3', '44'])
  })

  test('B', () => {
    const code = `int m = 10;
int n = 11;
m += n;
n++;
m += 1;
int a = m - n;
a += n;
Console.WriteLine(n);
Console.WriteLine(a);
Console.WriteLine(m);`
    expectOutput(code, ['12', '22', '22'])
  })

  test('C', () => {
    const code = `int a = 5;
int b = ++a;
b += 10;
b--;
Console.WriteLine(a);
Console.WriteLine(b);`
    expectOutput(code, ['6', '15'])
  })

  test('D', () => {
    expectOutput('int a = 5;\na = a++;\nConsole.WriteLine(a);', ['5'])
  })

  test('E', () => {
    expectOutput('int x = 5;\nx += x++;\nConsole.WriteLine(x);', ['10'])
  })
})

// Each row: an expression and what Console.WriteLine prints for it.
describe('expressions', () => {
  test.each([
    // arithmetic and precedence
    ['2 + 3 * 4', '14'],
    ['(2 + 3) * 4', '20'],
    ['20 - 5 - 3', '12'],
    ['20 / 2 * 5', '50'],
    ['10 / 4', '2'],
    ['10 % 4', '2'],
    // int division cuts toward zero, % follows the left side
    ['-7 / 2', '-3'],
    ['7 / -2', '-3'],
    ['-7 % 2', '-1'],
    ['7 % -2', '1'],
    ['-5 % 5', '0'],
    // unary minus
    ['-3 + 5', '2'],
    ['-(3 + 5)', '-8'],
    ['- -3', '3'],
    ['-7 - -7', '0'],
    // comparison
    ['3 == 3', 'True'],
    ['3 != 3', 'False'],
    ['2 < 3', 'True'],
    ['2 > 3', 'False'],
    ['3 <= 3', 'True'],
    ['2 >= 3', 'False'],
    ['true == false', 'False'],
    ['1 < 2 == true', 'True'],
    ['1 + 1 == 2', 'True'],
    // logical, && before ||
    ['true && false', 'False'],
    ['true || false', 'True'],
    ['true || false && false', 'True'],
    ['(true || false) && false', 'False'],
    ['!true', 'False'],
    ['!true == false', 'True'],
    ['!(1 > 2)', 'True'],
  ])('%s is %s', (expression, printed) => {
    expectOutput(`Console.WriteLine(${expression});`, [printed])
  })
})

describe('variables', () => {
  test.each([
    ['x = 3', '3'],
    ['x += 3', '10'],
    ['x -= 3', '4'],
    ['x *= 3', '21'],
    ['x /= 3', '2'],
    ['x %= 3', '1'],
    ['x++', '8'],
    ['++x', '8'],
    ['x--', '6'],
    ['--x', '6'],
  ])('int x = 7; %s; makes x %s', (statement, printed) => {
    expectOutput(`int x = 7;\n${statement};\nConsole.WriteLine(x);`, [printed])
  })

  test('x++ hands over the old value, ++x the new one', () => {
    expectOutput('int x = 7; Console.WriteLine(x++); Console.WriteLine(x);', ['7', '8'])
    expectOutput('int x = 7; Console.WriteLine(++x); Console.WriteLine(x);', ['8', '8'])
  })

  test('a bool can be saved and printed', () => {
    expectOutput('bool b = 3 > 2; Console.WriteLine(b); b = !b; Console.WriteLine(b);', [
      'True',
      'False',
    ])
  })

  test('= also hands over a value', () => {
    expectOutput('int a = 1; int b = 2; a = b = 7; Console.WriteLine(a + b);', ['14'])
  })

  test('names with azerbaijani letters, and names JavaScript uses itself', () => {
    expectOutput('int yaş = 5; Console.WriteLine(yaş);', ['5'])
    expectOutput('int constructor = 2; int __proto__ = 3; constructor += __proto__; Console.WriteLine(constructor);', ['5'])
  })
})

describe('behaves like real C#', () => {
  test('operands go left to right', () => {
    expectOutput('int a = 1; Console.WriteLine(a++ + a);', ['3'])
    expectOutput('int a = 1; Console.WriteLine(a + a++);', ['2'])
    expectOutput('int x = 5; x = x++ * 2 + x; Console.WriteLine(x);', ['16'])
  })

  test('x += y reads the old x before y', () => {
    expectOutput('int x = 5; x *= ++x; Console.WriteLine(x);', ['30'])
    expectOutput('int x = 30; x -= x-- - --x; Console.WriteLine(x);', ['28'])
  })

  test('a+++b is a++ + b, and a---b is a-- - b', () => {
    expectOutput('int a = 1; int b = 5; Console.WriteLine(a+++b); Console.WriteLine(a);', ['6', '2'])
    expectOutput('int a = 1; int b = 5; Console.WriteLine(a---b); Console.WriteLine(a);', ['-4', '0'])
  })

  test('int wraps around when it gets too big or too small', () => {
    expectOutput('int x = 2147483647; x++; Console.WriteLine(x); x--; Console.WriteLine(x);', [
      '-2147483648',
      '2147483647',
    ])
    expectOutput('int x = 2147483647; Console.WriteLine(x + 1); Console.WriteLine(x * x);', [
      '-2147483648',
      '1',
    ])
    expectOutput('int x = -2147483648; Console.WriteLine(-x);', ['-2147483648'])
  })

  test('&& and || skip the right side when they can', () => {
    const start = 'int a = 1; bool b = '
    const end = '; Console.WriteLine(a); Console.WriteLine(b);'
    expectOutput(start + 'false && a++ == 1' + end, ['1', 'False'])
    expectOutput(start + 'true && a++ == 1' + end, ['2', 'True'])
    expectOutput(start + 'true || a++ == 1' + end, ['1', 'True'])
    expectOutput(start + 'false || a++ == 1' + end, ['2', 'True'])
  })

  test('comments and empty lines are ignored', () => {
    expectOutput('// int a = 1;\n\nint a = 2; // a++;\r\nConsole.WriteLine(a);//end', ['2'])
  })
})

describe('the trace', () => {
  test('c += a++ + ++b has five steps', () => {
    const result = runCode('int a = 9;\nint b = 7;\nint c = 9;\nc += a++ + ++b;')
    const steps = result.steps.filter((step) => step.line === 4)
    expect(steps.map((step) => [step.part, step.value, step.variables])).toEqual([
      ['c', 9, { a: 9, b: 7, c: 9 }],
      ['a++', 9, { a: 10, b: 7, c: 9 }],
      ['++b', 8, { a: 10, b: 8, c: 9 }],
      ['a++ + ++b', 17, { a: 10, b: 8, c: 9 }],
      ['c += a++ + ++b', 26, { a: 10, b: 8, c: 26 }],
    ])
  })

  test('start and end point at the part, also when the same text is there twice', () => {
    const code = 'int a = 2; // two\nConsole.WriteLine((a + a) * a);'
    const { steps } = runCode(code)
    for (const step of steps) {
      expect(code.slice(step.start, step.end)).toBe(step.part)
    }
    expect(steps.map((step) => step.part)).toEqual([
      'int a = 2',
      'a',
      'a',
      'a + a',
      'a',
      '(a + a) * a',
      'Console.WriteLine((a + a) * a)',
    ])
    expect(new Set(steps.map((step) => step.start + '-' + step.end)).size).toBe(steps.length)
  })

  test('only Console.WriteLine steps print something', () => {
    const { steps } = runCode('int a = 1;\nConsole.WriteLine(a == 1);')
    expect(steps.map((step) => step.printed)).toEqual([null, null, null, 'True'])
  })

  test('a declaration and Console.WriteLine hand over nothing', () => {
    const { steps } = runCode('int a = 1;\nConsole.WriteLine(2);')
    expect(steps.map((step) => step.value)).toEqual([null, null])
  })

  test('a skipped right side has no steps', () => {
    const { steps } = runCode('int a = 1;\nbool b = a > 5 && a++ == 1;')
    expect(steps.map((step) => step.part)).not.toContain('a++')
  })
})

describe('errors while running', () => {
  test('division by zero keeps what was printed before it', () => {
    const result = runCode('int x = 5;\nint y = 0;\nConsole.WriteLine(x);\nConsole.WriteLine(x / y);')
    expect(result.output).toEqual(['5'])
    expect(result.error?.line).toBe(4)
    expect(result.error?.message.en).toContain('divide by zero')
  })

  test.each(['x / 0', 'x % 0', 'x /= 0', 'x %= 0', '1 / 0'])('%s is an error', (expression) => {
    expectError(`int x = 5;\nConsole.WriteLine(${expression});`, 2, 'divide by zero')
  })

  test('the smallest int divided by -1 does not fit in an int', () => {
    expectError('int x = -2147483648;\nx /= -1;', 2, 'does not fit')
    expectError('int x = -2147483648;\nx %= -1;', 2, 'does not fit')
  })
})

describe('code that C# refuses', () => {
  test.each([
    ['a variable that does not exist', 'a = 5;', '"a"'],
    ['a variable used inside its own declaration', 'int a = a + 1;', '"a"'],
    ['the same name twice', 'int a = 1; int a = 2;', 'already'],
    ['a bool in an int', 'int a = true;', 'int value'],
    ['an int in a bool', 'bool b = 1;', 'bool value'],
    ['arithmetic with a bool', 'Console.WriteLine(1 + true);', 'int value'],
    ['++ on a bool', 'bool b = true; b++;', 'int value'],
    ['&& with an int', 'Console.WriteLine(1 && true);', 'bool value'],
    ['a wrong right side, even if it would be skipped', 'Console.WriteLine(true || 1);', 'bool value'],
    ['int == bool', 'Console.WriteLine(1 == true);', 'same type'],
    ['1 < 2 < 3', 'Console.WriteLine(1 < 2 < 3);', 'int value'],
    ['a number that is too big', 'int a = 2147483648;', 'does not fit'],
    ['fixed numbers that get too big', 'int a = 2147483647 + 1;', 'does not fit'],
    ['a line that does nothing', 'int a = 1; a + 1;', 'does nothing'],
    ['(a++) alone on a line', 'int a = 1; (a++);', 'does nothing'],
    ['a+++++b', 'int a = 1; int b = 1; Console.WriteLine(a+++++b);', '"++"'],
    ['5++', 'Console.WriteLine(5++);', '"++"'],
    ['5 = 5', '5 = 5;', '"="'],
    ['a missing )', 'Console.WriteLine(1', '")"'],
    ['nothing after =', 'int a = ;', '";"'],
  ])('%s', (_name, code, text) => {
    // The code goes on line 2, to check the line number too.
    expectError('// line 1\n' + code + '\n// line 3', 2, text)
  })

  test('nothing runs if any line is wrong', () => {
    const result = runCode('Console.WriteLine(1);\nint a = true;')
    expect(result.output).toEqual([])
    expect(result.steps).toEqual([])
  })

  test('a missing ; is reported on the line where it is missing', () => {
    expectError('int a = 5\nint b = 6;', 1, '";" is missing')
  })
})

describe('real C# that this engine does not support', () => {
  test.each([
    ['int a;', 'value right away'],
    ['int a = 1, b = 2;', '","'],
    ['double d = 1;', '"double"'],
    ['var x = 5;', '"var"'],
    ['const int a = 5;', '"const"'],
    ['int a = 10.5;', '"10.5"'],
    ['int a = 1_000;', '"1_000"'],
    ['int a = +5;', '"+"'],
    ['int a = (int)5;', '"int" was not expected'],
    ['int a = 5 & 3;', '"&"'],
    ['int a = 1 << 2;', '"<"'],
    ['int a = true ? 1 : 2;', '"?"'],
    ['int a = Math.Max(1, 2);', '"."'],
    ['if (true) { }', '"if"'],
    ['while (true) { }', '"while"'],
    ['using System;', '"using"'],
    ['{ }', '"{"'],
    ['Console.WriteLine("salam");', 'text in quotes'],
    ["Console.WriteLine('a');", 'text in quotes'],
    ['Console.WriteLine();', '")"'],
    ['Console.Write(5);', '"Write"'],
    ['int a = Console.Read();', '"Console" was not expected'],
    ['int Console = 5;', '"Console"'],
    ['/* comment */', '"/*"'],
  ])('%s', (code, text) => {
    expectError('// line 1\n' + code + '\n// line 3', 2, text)
  })

  test('the first unsupported line is the one reported', () => {
    expectError('int a = 1;\nif (a == 1)\nConsole.WriteLine("bir");', 2, '"if"')
  })

  test('very long code gets a message instead of a crash', () => {
    expectError('int a = ' + '('.repeat(50000), 1, 'too long')
    expectError('int a = ' + '1 + '.repeat(50000) + '1;', 1, 'too long')
  })

  test('deep brackets just under the limit still work', () => {
    const code = `Console.WriteLine(${'('.repeat(900)}1${')'.repeat(900)});`
    expectOutput(code, ['1'])
  })
})

test('empty code is fine', () => {
  expect(runCode('')).toEqual({ output: [], steps: [], error: null })
})
