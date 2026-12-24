import { calculate } from './arithmetic'
import type { Belief } from './beliefs'
import { check } from './checker'
import { EngineError } from './errors'
import { parse } from './parser'
import type { Expression, Place, RunResult, Statement, Step, Value } from './types'

// C# prints a bool as True or False.
export function formatValue(value: Value): string {
  if (value === true) return 'True'
  if (value === false) return 'False'
  return String(value)
}

// Runs a small piece of C# and remembers every step.
// With wrong beliefs, it runs the way someone who believes them thinks it runs.
export function runCode(code: string, beliefs: Belief[] = []): RunResult {
  const output: string[] = []
  const steps: Step[] = []
  // A Map and not {}, because {} already has names in it, like "constructor".
  const variables = new Map<string, Value>()

  function addStep(place: Place, value: Value | null, printed: string | null = null) {
    steps.push({
      line: place.line,
      start: place.start,
      end: place.end,
      part: code.slice(place.start, place.end),
      value,
      // A copy, so later steps don't change it.
      variables: Object.fromEntries(variables),
      printed,
    })
  }

  // Calculates an expression and adds a step for every part of it.
  function evaluate(expression: Expression): Value {
    // These two only pass a value on, so they are not steps.
    if (expression.kind === 'literal') return expression.value
    if (expression.kind === 'group') return evaluate(expression.inside)

    const value = evaluatePart(expression)
    addStep(expression, value)
    return value
  }

  // The checker already made sure every type is right, so `as number` is safe here.
  function evaluatePart(expression: Exclude<Expression, { kind: 'literal' | 'group' }>): Value {
    const { line } = expression

    switch (expression.kind) {
      case 'variable':
        return variables.get(expression.name)!

      case 'negate':
        return calculate('-', 0, evaluate(expression.operand) as number, line, beliefs)

      case 'not':
        return !evaluate(expression.operand)

      case 'increment': {
        const { name } = expression.target
        const operator = expression.operator === '++' ? '+' : '-'
        const oldValue = variables.get(name) as number
        const newValue = calculate(operator, oldValue, 1, line, beliefs)

        if (expression.position === 'before') {
          if (!beliefs.includes('preNoSideEffect')) variables.set(name, newValue)
          return beliefs.includes('preAsPost') ? oldValue : newValue
        }
        if (!beliefs.includes('postIgnored')) variables.set(name, newValue)
        return beliefs.includes('postAsPre') ? newValue : oldValue
      }

      case 'binary': {
        const left = evaluate(expression.left)
        if (expression.operator === '&&' || expression.operator === '||') {
          return evaluateLogical(expression.operator, left as boolean, expression.right)
        }
        return combine(expression.operator, left, evaluate(expression.right), line)
      }

      case 'assign': {
        let value: Value
        if (expression.operator === '=') {
          value = evaluate(expression.right)
        } else {
          // x += y: read the old x first, then calculate y. '+=' without the = is '+'.
          const oldValue = evaluate(expression.target) as number
          const right = evaluate(expression.right) as number
          const operator = expression.operator.slice(0, -1)
          value = beliefs.includes('compoundAsAssign')
            ? right
            : calculate(operator, oldValue, right, line, beliefs)
        }
        variables.set(expression.target.name, value)
        return value
      }
    }
  }

  // left && right, or left || right. The left side is already calculated.
  function evaluateLogical(operator: string, left: boolean, rightSide: Expression): boolean {
    // Wrong belief: && is true when only one side is true, just like ||.
    const oneIsEnough = operator === '||' || beliefs.includes('andAsOr')
    // Skip the right side when the left side already decides the answer.
    const decided = operator === '||' ? left : !left && !oneIsEnough
    if (decided && !beliefs.includes('noShortCircuit')) return left

    const right = evaluate(rightSide) as boolean
    return oneIsEnough ? left || right : left && right
  }

  function combine(operator: string, left: Value, right: Value, line: number): Value {
    switch (operator) {
      case '==':
        return left === right
      case '!=':
        return left !== right
      case '<':
        return left < right
      case '>':
        return left > right
      case '<=':
        return left <= right
      case '>=':
        return left >= right
      default:
        return calculate(operator, left as number, right as number, line, beliefs)
    }
  }

  function runStatement(statement: Statement) {
    switch (statement.kind) {
      case 'declare':
        variables.set(statement.name, evaluate(statement.value))
        addStep(statement, null)
        break
      case 'print': {
        const printed = formatValue(evaluate(statement.value))
        output.push(printed)
        addStep(statement, null, printed)
        break
      }
      case 'expression':
        evaluate(statement.expression)
        break
    }
  }

  try {
    const statements = parse(code, beliefs)
    check(statements)
    statements.forEach(runStatement)
    return { output, steps, error: null }
  } catch (error) {
    // Anything else is a bug in the engine, so don't hide it.
    if (!(error instanceof EngineError)) throw error
    return { output, steps, error: { line: error.line, message: error.text } }
  }
}
