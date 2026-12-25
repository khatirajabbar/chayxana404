import { useEffect, useRef, useState } from 'react'
import type { Example } from '../content/types'
import { useLocale } from '../locale'
import { uiText } from '../uiText'
import { frameName, pageOf } from './BrowserFrame'
import './BrowserFrame.css'
import script from './livePageScript.js?raw'

type ConsoleLine = { text: string; isError: boolean }
type Message = { kind: 'start' } | ({ kind: 'line' } & ConsoleLine) | { kind: 'size'; height: number; title: string }

// `<` could close the script too early, so it is written in another way.
function livePageOf(example: Example): string {
  const files = JSON.stringify(example.files ?? {}).replaceAll('<', '\\u003c')
  // A function, because a text here would give $ a special meaning.
  return pageOf(example, `<script>${script.replace('FILES', () => files)}</script>\n`)
}

// A small page whose scripts really run, and its console below it.
// Without `allow-same-origin` it is a stranger to our site: it can't read or change anything here.
export function LivePage({ example }: { example: Example }) {
  const { locale } = useLocale()
  const frame = useRef<HTMLIFrameElement>(null)
  const [height, setHeight] = useState(80)
  const [title, setTitle] = useState('')
  // A new number makes a new page, so everything starts again.
  const [round, setRound] = useState(1)
  const [lines, setLines] = useState<ConsoleLine[]>([])

  useEffect(() => {
    function onMessage(event: MessageEvent<Message>) {
      // There can be more than one small page, and each hears only its own.
      if (event.source !== frame.current?.contentWindow) return
      const message = event.data
      if (message.kind === 'start') setLines([])
      if (message.kind === 'line') setLines((before) => [...before, message])
      if (message.kind === 'size') {
        setHeight(message.height + 2)
        setTitle(message.title)
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  return (
    <div className="browser-frame">
      <p>{uiText.browserShows[locale]}</p>
      {title !== '' && <p className="browser-tab">{title}</p>}
      <iframe
        key={round}
        ref={frame}
        title={frameName(title, locale)}
        sandbox="allow-scripts allow-forms"
        srcDoc={livePageOf(example)}
        style={{ height }}
      />
      {lines.length > 0 && (
        <div className="browser-console" aria-live="polite">
          <p>{uiText.console[locale]}</p>
          <pre>
            {lines.map((line, index) => (
              <span key={index} className={line.isError ? 'browser-console-error' : undefined}>{line.text + '\n'}</span>
            ))}
          </pre>
        </div>
      )}
      <div className="browser-again">
        <button type="button" className="button" onClick={() => setRound(round + 1)}>{uiText.runAgain[locale]}</button>
      </div>
    </div>
  )
}
