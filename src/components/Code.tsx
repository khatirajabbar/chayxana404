import type { CSSProperties } from 'react'
import { formatValue } from '../engine/runCode'
import type { Step } from '../engine/types'
import './Code.css'

// Keeps a number between min and max.
function limit(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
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

        // The spaces at the start become a margin. So a long line that goes on in the next row
        // keeps its place, and never leaves an empty row behind.
        const spaces = text.length - text.trimStart().length

        const isCurrent = step?.line === index + 1
        // The part to highlight, counted from the start of this line. Nothing if from equals to.
        const from = step ? limit(step.start - lineStart, spaces, text.length) : spaces
        const to = step ? limit(step.end - lineStart, spaces, text.length) : spaces

        return (
          <code
            key={index}
            className="code-line"
            style={{ '--spaces': spaces } as CSSProperties}
            aria-current={isCurrent ? 'step' : undefined}
          >
            {text.slice(spaces, from)}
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
