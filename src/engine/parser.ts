import type { Belief } from './beliefs'
import { EngineError, messages } from './errors'
import { tokenize, type Token } from './tokenizer'
import type { Expression, Place, Statement, ValueType } from './types'

// A lot more than anyone writes on a board. It stops huge code from freezing the page.
const maxTokens = 2000
const biggestInt = 2147483647

// A higher number is calculated first.
const precedence = new Map([
  ['||', 1],
  ['&&', 2],
  ['==', 3],
  ['!=', 3],
  ['<', 4],
  ['>', 4],
  ['<=', 4],
  ['>=', 4],
  ['+', 5],
  ['-', 5],
  ['*', 6],
  ['/', 6],
  ['%', 6],
])

const assignOperators = ['=', '+=', '-=', '*=', '/=', '%=']

// Words that can't be a variable name: every C# keyword, and Console.
const reservedWords = new Set(
  `Console abstract as base bool break byte case catch char checked class const continue decimal
  default delegate do double else enum event explicit extern false finally fixed float for foreach
  goto if implicit in int interface internal is lock long namespace new null object operator out
  override params private protected public readonly ref return sbyte sealed short sizeof stackalloc
  static string struct switch this throw true try typeof uint ulong unchecked unsafe ushort using
  virtual void volatile while`.split(/\s+/),
)

// Reserved words this engine does understand, when they are in the right place.
const supportedWords = ['Console', 'int', 'bool', 'true', 'false']

// The place that starts where `first` starts and ends where `last` ends.
function between(first: Place, last: Place): Place {
  return { line: first.line, start: first.start, end: last.end }
}

// The error for a token that can't be where it is.
function unexpected(token: Token): EngineError {
  if (token.kind === 'end') return new EngineError(token.line, messages.codeEndsTooEarly)
  if (token.text === '"' || token.text === "'") {
    return new EngineError(token.line, messages.noTextInQuotes)
  }
  if (supportedWords.includes(token.text)) {
    return new EngineError(token.line, messages.notExpected(token.text))
  }
  if (token.kind === 'unknown' || reservedWords.has(token.text)) {
    return new EngineError(token.line, messages.notSupported(token.text))
  }
  return new EngineError(token.line, messages.notExpected(token.text))
}

// Turns code into a list of statements. Only reads the code, does not run it.
export function parse(code: string, beliefs: Belief[] = []): Statement[] {
  const tokens = tokenize(code)
  if (tokens.length > maxTokens) {
    throw new EngineError(tokens[maxTokens].line, messages.tooLong)
  }

  // The token we are looking at now.
  let position = 0

  function peek(): Token {
    return tokens[position]
  }

  function next(): Token {
    const token = tokens[position]
    position++
    return token
  }

  // Moves past a token that has to be here, for example the ; at the end.
  function expect(text: string): Token {
    if (peek().text === text) return next()

    const before = tokens[position - 1]
    if (peek().kind === 'end' || peek().line > before.line) {
      throw new EngineError(before.line, messages.missing(text))
    }
    throw unexpected(peek())
  }

  function parseStatement(): Statement {
    const first = peek()
    if (first.text === 'int' || first.text === 'bool') return parseDeclaration(first.text)
    if (first.text === 'Console') return parsePrint()

    // Two words in a row, like `var x`, start with a type we don't know.
    if (first.kind === 'word' && tokens[position + 1].kind === 'word') {
      throw new EngineError(first.line, messages.notSupported(first.text))
    }

    const expression = parseExpression()
    expect(';')
    if (expression.kind !== 'assign' && expression.kind !== 'increment') {
      throw new EngineError(expression.line, messages.noEffect)
    }
    return { kind: 'expression', expression, ...between(expression, expression) }
  }

  // int x = 5;
  function parseDeclaration(type: ValueType): Statement {
    const first = next()
    const name = peek()
    if (name.kind !== 'word' || reservedWords.has(name.text)) throw unexpected(name)
    next()
    if (peek().text === ';') throw new EngineError(name.line, messages.needsValue)
    expect('=')
    const value = parseExpression()
    expect(';')
    return { kind: 'declare', type, name: name.text, value, ...between(first, value) }
  }

  // Console.WriteLine(x);
  function parsePrint(): Statement {
    const first = next()
    expect('.')
    expect('WriteLine')
    expect('(')
    const value = parseExpression()
    const last = expect(')')
    expect(';')
    return { kind: 'print', value, ...between(first, last) }
  }

  function parseExpression(): Expression {
    const left = parseBinary(1)
    if (!assignOperators.includes(peek().text)) return left

    const operator = next().text
    if (left.kind !== 'variable') {
      throw new EngineError(left.line, messages.needsVariable(operator))
    }
    // The right side can be an assignment too: a = b = 3
    const right = parseExpression()
    return { kind: 'assign', operator, target: left, right, ...between(left, right) }
  }

  // How strong an operator is, or undefined if the token is not an operator.
  function strengthOf(operator: string): number | undefined {
    const strength = precedence.get(operator)
    // Wrong belief: * / % are not stronger than + -
    if (beliefs.includes('leftToRight') && strength === precedence.get('*')) {
      return precedence.get('+')
    }
    return strength
  }

  // Reads operators that are at least as strong as `minimum`.
  // In 2 + 3 * 4, the right side of + only takes stronger operators, so it gets 3 * 4.
  // In 9 - 3 - 2, the right side of the first - only gets 3, so we go left to right.
  function parseBinary(minimum: number): Expression {
    let left = parseBefore()
    while (true) {
      const operator = peek().text
      const strength = strengthOf(operator)
      if (strength === undefined || strength < minimum) return left

      next()
      const right = parseBinary(strength + 1)
      left = { kind: 'binary', operator, left, right, ...between(left, right) }
    }
  }

  // Operators that stand before a value: - ! ++ --
  function parseBefore(): Expression {
    const first = peek()

    if (first.text === '-') {
      next()
      // -7 is one number, not "minus" and then 7.
      if (peek().kind === 'number') return parseNumber(first)
      const operand = parseBefore()
      return { kind: 'negate', operand, ...between(first, operand) }
    }
    if (first.text === '!') {
      next()
      const operand = parseBefore()
      return { kind: 'not', operand, ...between(first, operand) }
    }
    if (first.text === '++' || first.text === '--') {
      next()
      const target = parseBefore()
      if (target.kind !== 'variable') {
        throw new EngineError(first.line, messages.needsVariable(first.text))
      }
      const place = between(first, target)
      return { kind: 'increment', operator: first.text, position: 'before', target, ...place }
    }
    return parseAfter()
  }

  // Operators that stand after a variable: ++ --
  function parseAfter(): Expression {
    let value = parseValue()
    while (peek().text === '++' || peek().text === '--') {
      const last = next()
      if (value.kind !== 'variable') {
        throw new EngineError(last.line, messages.needsVariable(last.text))
      }
      const place = between(value, last)
      value = { kind: 'increment', operator: last.text, position: 'after', target: value, ...place }
    }
    return value
  }

  // A number, true, false, a variable or something in parentheses.
  function parseValue(): Expression {
    const token = peek()
    if (token.kind === 'number') return parseNumber(null)

    if (token.text === 'true' || token.text === 'false') {
      next()
      return { kind: 'literal', value: token.text === 'true', ...between(token, token) }
    }
    if (token.text === '(') {
      next()
      const inside = parseExpression()
      const last = expect(')')
      return { kind: 'group', inside, ...between(token, last) }
    }
    if (token.kind === 'word' && !reservedWords.has(token.text)) {
      next()
      return { kind: 'variable', name: token.text, ...between(token, token) }
    }
    throw unexpected(token)
  }

  // `minus` is the - in front of the number, or null.
  function parseNumber(minus: Token | null): Expression {
    const token = next()
    if (!/^\d+$/.test(token.text)) {
      throw new EngineError(token.line, messages.onlyWholeNumbers(token.text))
    }
    const size = Number(token.text)
    // An int goes from -2147483648 to 2147483647, so there is one extra number below zero.
    if (size > (minus ? biggestInt + 1 : biggestInt)) {
      throw new EngineError(token.line, messages.doesNotFit)
    }
    // 0 - size and not -size, because JavaScript has a strange -0.
    return { kind: 'literal', value: minus ? 0 - size : size, ...between(minus ?? token, token) }
  }

  const statements: Statement[] = []
  while (peek().kind !== 'end') {
    statements.push(parseStatement())
  }
  return statements
}
