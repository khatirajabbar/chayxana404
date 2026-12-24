import { exactResult, wrapToInt } from './arithmetic'
import { EngineError, messages } from './errors'
import type { Expression, Statement, ValueType } from './types'

// What we know about an expression before running it.
// `constant` is its value if it is an int made only of numbers, like 2 + 3. Otherwise null.
type Checked = { type: ValueType; constant: number | null }

// Finds the mistakes C# finds before a program starts, so nothing runs if a line is wrong.
// Without this, `true || 1` would look fine, because || skips its right side.
export function check(statements: Statement[]): void {
  const types = new Map<string, ValueType>()

  // The expression must have this type.
  function need(type: ValueType, expression: Expression, operator: string): Checked {
    const checked = checkExpression(expression)
    if (checked.type !== type) {
      throw new EngineError(expression.line, messages.wrongType(operator, type))
    }
    return checked
  }

  function checkExpression(expression: Expression): Checked {
    switch (expression.kind) {
      case 'literal':
        return typeof expression.value === 'number'
          ? { type: 'int', constant: expression.value }
          : { type: 'bool', constant: null }

      case 'variable': {
        const type = types.get(expression.name)
        if (type === undefined) {
          throw new EngineError(expression.line, messages.unknownVariable(expression.name))
        }
        return { type, constant: null }
      }

      case 'group':
        return checkExpression(expression.inside)

      case 'negate': {
        const operand = need('int', expression.operand, '-')
        return { type: 'int', constant: checkConstant('-', 0, operand.constant, expression.line) }
      }

      case 'not':
        need('bool', expression.operand, '!')
        return { type: 'bool', constant: null }

      case 'increment':
        need('int', expression.target, expression.operator)
        return { type: 'int', constant: null }

      case 'assign': {
        // = takes the type of the variable. += and the others only work with int.
        const { type } =
          expression.operator === '='
            ? checkExpression(expression.target)
            : need('int', expression.target, expression.operator)
        need(type, expression.right, expression.operator)
        return { type, constant: null }
      }

      case 'binary':
        return checkBinary(expression.operator, expression.left, expression.right)
    }
  }

  function checkBinary(operator: string, left: Expression, right: Expression): Checked {
    switch (operator) {
      case '&&':
      case '||':
        need('bool', left, operator)
        need('bool', right, operator)
        return { type: 'bool', constant: null }

      case '==':
      case '!=':
        if (checkExpression(left).type !== checkExpression(right).type) {
          throw new EngineError(left.line, messages.differentTypes(operator))
        }
        return { type: 'bool', constant: null }

      case '<':
      case '>':
      case '<=':
      case '>=':
        need('int', left, operator)
        need('int', right, operator)
        return { type: 'bool', constant: null }

      default: {
        // + - * / %
        const a = need('int', left, operator).constant
        const b = need('int', right, operator).constant
        return { type: 'int', constant: checkConstant(operator, a, b, left.line) }
      }
    }
  }

  // C# calculates 2147483647 + 1 before running, and refuses it because it is too big.
  // With a variable, x + 1 is allowed and wraps around instead.
  function checkConstant(operator: string, a: number | null, b: number | null, line: number) {
    if (a === null || b === null) return null
    const exact = exactResult(operator, a, b, line)
    const constant = wrapToInt(exact)
    if (BigInt(constant) !== exact) throw new EngineError(line, messages.doesNotFit)
    return constant
  }

  for (const statement of statements) {
    switch (statement.kind) {
      case 'declare':
        if (types.has(statement.name)) {
          throw new EngineError(statement.line, messages.alreadyExists(statement.name))
        }
        need(statement.type, statement.value, '=')
        types.set(statement.name, statement.type)
        break
      case 'print':
        checkExpression(statement.value)
        break
      case 'expression':
        checkExpression(statement.expression)
        break
    }
  }
}
