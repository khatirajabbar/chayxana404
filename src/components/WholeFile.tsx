import type { Example } from '../content/types'
import { useLocale } from '../locale'
import { uiText } from '../uiText'
import { Code } from './Code'
import './WholeFile.css'

// The code of an example. If the file has more lines, they are folded below it.
export function WholeFile({ example }: { example: Example }) {
  const { locale } = useLocale()
  const { before = '', code, after = '' } = example

  return (
    <>
      <Code code={code} />
      {before + after !== '' && (
        <details className="whole-file">
          <summary>{uiText.wholeFile[locale]}</summary>
          <Code code={before + code + after} />
        </details>
      )}
    </>
  )
}
