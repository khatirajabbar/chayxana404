import type { LocalizedText } from '../content/types'

// A C# value. Our int is a JavaScript number, our bool is a JavaScript boolean.
export type Value = number | boolean

export type ValueType = 'int' | 'bool'

// Where a piece of code is: code.slice(start, end), beginning on this line.
export type Place = { line: number; start: number; end: number }

// One step of the trace: one part of the code was calculated.
export type Step = Place & {
  part: string
  // The value this part hands over. null for a declaration and for Console.WriteLine.
  value: Value | null
  // All variables after this step.
  variables: Record<string, Value>
  // The line this step printed, or null if it printed nothing.
  printed: string | null
}

export type RunResult = {
  output: string[]
  steps: Step[]
  // null when everything went well.
  error: { line: number; message: LocalizedText } | null
}

// The parser turns code into a tree made of these pieces.
// 2 + 3 * 4 becomes: binary + with 2 on the left and (binary * with 3 and 4) on the right.
export type Variable = Place & { kind: 'variable'; name: string }

export type Expression =
  | Variable
  | (Place & { kind: 'literal'; value: Value })
  // (inside)
  | (Place & { kind: 'group'; inside: Expression })
  // -value
  | (Place & { kind: 'negate'; operand: Expression })
  // !value
  | (Place & { kind: 'not'; operand: Expression })
  // ++x has position 'before', x++ has position 'after'
  | (Place & {
      kind: 'increment'
      operator: string
      position: 'before' | 'after'
      target: Variable
    })
  | (Place & { kind: 'binary'; operator: string; left: Expression; right: Expression })
  // = += -= *= /= %=
  | (Place & { kind: 'assign'; operator: string; target: Variable; right: Expression })

export type Statement =
  | (Place & { kind: 'declare'; type: ValueType; name: string; value: Expression })
  | (Place & { kind: 'print'; value: Expression })
  | (Place & { kind: 'expression'; expression: Expression })
