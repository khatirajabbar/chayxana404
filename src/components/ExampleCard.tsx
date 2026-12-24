import { useState } from 'react'
import { outputOf } from '../content/questions'
import type { Example } from '../content/types'
import { useLocale } from '../locale'
import { uiText } from '../uiText'
import { BrowserFrame } from './BrowserFrame'
import './ExampleCard.css'
import { LivePage } from './LivePage'
import { WholeFile } from './WholeFile'
import { XRay } from './XRay'

// Code, and under it a receipt with what it prints. Code that the engine runs also has an x-ray.
export function ExampleCard({ example }: { example: Example }) {
  const { locale } = useLocale()
  const [showSteps, setShowSteps] = useState(false)
  const output = outputOf(example)
  // psql draws a line like ----+---- under the names of the columns.
  const isTable = output.some((line) => line.includes('-+-'))
  const outputTitle = example.outputTitle ?? uiText.printed
  // Code with a compile error never runs, so nothing is printed.
  const hasCompileError = output[0]?.startsWith('error CS')

  return (
    <div className="example">
      <WholeFile example={example} />
      {example.showsPage && <BrowserFrame example={example} />}
      {example.runsPage && <LivePage example={example} />}
      {output.length > 0 && (
        <div className="receipt" aria-live="polite">
          <p>{hasCompileError ? uiText.compilerSays[locale] : outputTitle[locale]}</p>
          {/* A table keeps its columns and scrolls. Everything else goes on in the next line. */}
          <pre className={isTable ? undefined : 'receipt-wrap'}>{output.join('\n')}</pre>
        </div>
      )}
      {example.prints === '' && (
        <div className="receipt" aria-live="polite">
          <p>{uiText.printsNothing[locale]}</p>
        </div>
      )}
      {example.prints === 'engine' && (
        <>
          <div>
            <button
              type="button"
              className="button"
              aria-expanded={showSteps}
              onClick={() => setShowSteps(!showSteps)}
            >
              {showSteps ? uiText.hideSteps[locale] : uiText.stepByStep[locale]}
            </button>
          </div>
          {/* New code starts the x-ray from the beginning. */}
          {showSteps && <XRay key={example.code} code={example.code} />}
        </>
      )}
    </div>
  )
}
