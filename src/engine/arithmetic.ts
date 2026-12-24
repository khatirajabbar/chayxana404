import { EngineError, messages } from './errors'

const smallestInt = -2147483648

// The exact answer, even if it is too big for an int.
// BigInt works like int here: / cuts toward zero and % follows the left side.
export function exactResult(operator: string, left: number, right: number, line: number): bigint {
  const a = BigInt(left)
  const b = BigInt(right)
  if ((operator === '/' || operator === '%') && right === 0) {
    throw new EngineError(line, messages.divisionByZero)
  }
  switch (operator) {
    case '+':
      return a + b
    case '-':
      return a - b
    case '*':
      return a * b
    case '/':
      return a / b
    case '%':
      return a % b
    default:
      throw new Error('unknown operator ' + operator)
  }
}

// Keeps only 32 bits, so a number that is too big wraps around like a C# int.
export function wrapToInt(exact: bigint): number {
  return Number(BigInt.asIntN(32, exact))
}

// What C# does while the program runs.
export function calculate(operator: string, left: number, right: number, line: number): number {
  // The only division that doesn't fit in an int. C# stops here instead of wrapping.
  if ((operator === '/' || operator === '%') && left === smallestInt && right === -1) {
    throw new EngineError(line, messages.doesNotFit)
  }
  return wrapToInt(exactResult(operator, left, right, line))
}
