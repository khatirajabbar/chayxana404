import { formatValue } from '../engine/runCode'
import type { Step } from '../engine/types'
import './Code.css'

// Keeps a number between 0 and max.
function limit(value: number, max: number): number {
  return Math.min(Math.max(value, 0), max)
}

// Shows code. With a step, it also marks the line and the exact part of that step.
export function Code({ code, step }: { code: string; step?: Step }) {
  // Where the next line starts, counted from the beginning of the code.
  let nextStart = 0

  return (
    <pre className="code">
      {code.split('\n').map((text, index) => {
        const lineStart = nextStart
        nextStart += text.length + 1 // 1 for the line break

        const isCurrent = step?.line === index + 1
        // The part to highlight, counted from the start of this line. Nothing if from equals to.
        const from = step ? limit(step.start - lineStart, text.length) : 0
        const to = step ? limit(step.end - lineStart, text.length) : 0

        return (
          <code key={index} className="code-line" aria-current={isCurrent ? 'step' : undefined}>
            {text.slice(0, from)}
            {from < to && (
              <mark className="code-part">
                {text.slice(from, to)}
                {isCurrent && step && step.value !== null && (
                  <span className="code-value">{formatValue(step.value)}</span>
                )}
              </mark>
            )}
            {text.slice(to)}
          </code>
        )
      })}
    </pre>
  )
}
