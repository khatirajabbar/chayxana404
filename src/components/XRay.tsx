import { useEffect, useMemo, useState } from 'react'
import { formatValue, runCode } from '../engine/runCode'
import { useLocale } from '../locale'
import { uiText } from '../uiText'
import { Code } from './Code'
import './XRay.css'

// Goes through code step by step. Everything it shows comes from the engine.
export function XRay({ code }: { code: string }) {
  const { locale } = useLocale()
  const { steps } = useMemo(() => runCode(code), [code])

  // position 0 is before the code starts, position 1 is after the first step, and so on.
  // `from` is the position we came from, so we know which value was there before.
  const [{ position, from }, setView] = useState({ position: 0, from: 0 })

  function move(change: number) {
    const next = position + change
    if (next >= 0 && next <= steps.length) setView({ position: next, from: position })
  }

  // Runs after every render, so the arrow keys always know the newest position.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      // In a text box the arrow keys move the cursor. With alt or cmd they belong to the browser.
      if (event.target instanceof HTMLInputElement) return
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key === 'ArrowLeft') move(-1)
      if (event.key === 'ArrowRight') move(1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  // At position 0 there is no step yet, so this is undefined.
  const step = steps[position - 1]
  const variables = step?.variables ?? {}
  const oldVariables = steps[from - 1]?.variables ?? {}
  const printed = steps.slice(0, position).flatMap(({ printed }) => printed ?? [])

  return (
    <div className="xray">
      <Code code={code} step={step} />

      <div className="xray-controls">
        {/* aria-disabled and not disabled: a disabled button would swallow the arrow keys. */}
        <button
          type="button"
          className="button"
          aria-label={uiText.previousStep[locale]}
          aria-disabled={position === 0}
          onClick={() => move(-1)}
        >
          ←
        </button>
        <button
          type="button"
          className="button"
          aria-label={uiText.nextStep[locale]}
          aria-disabled={position === steps.length}
          onClick={() => move(1)}
        >
          →
        </button>
        <span className="xray-position">
          {position === 0
            ? uiText.startXRay[locale]
            : `${uiText.step[locale]} ${position} / ${steps.length}`}
        </span>
      </div>

      <h2 className="xray-label">{uiText.variables[locale]}</h2>
      <ul className="xray-variables">
        {Object.entries(variables).map(([name, value]) => {
          const oldValue = oldVariables[name]
          const changed = oldValue !== undefined && oldValue !== value
          return (
            <li key={name} className="xray-variable">
              <span className="xray-name">{name}</span>
              {/* A new key makes a new element, so the animation starts again. */}
              <span key={position} className="xray-value">
                {changed && (
                  <span className="xray-old" aria-hidden="true">
                    {formatValue(oldValue)}
                  </span>
                )}
                <span className={changed ? 'xray-new' : undefined}>{formatValue(value)}</span>
              </span>
            </li>
          )
        })}
      </ul>

      <h2 className="xray-label">{uiText.printed[locale]}</h2>
      <pre className="xray-output">{printed.join('\n')}</pre>
    </div>
  )
}
