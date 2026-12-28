import { useEffect, useRef, useState } from 'react'
import type { Example } from '../content/types'
import { useLocale } from '../locale'
import { uiText } from '../uiText'
import './BrowserFrame.css'

// The page of an example as one text. The base line keeps links like #jam inside the small page.
// The drawings from `files` are written into the page itself. A name that is not there gives a broken picture.
// `script` is for LivePage.tsx, which has to run something before the page.
export function pageOf({ before = '', code, after = '', files = {} }: Example, script = ''): string {
  const html = (before + code + after).replace(
    /src="([\w-]+\.svg)"/g,
    (_, name: string) => `src="data:image/svg+xml,${encodeURIComponent(files[name] ?? '')}"`,
  )
  return '<!DOCTYPE html>\n<base href="about:srcdoc">\n' + script + html
}

// What a screen reader calls the frame.
export function frameName(title: string, locale: 'az' | 'en') {
  return title ? `${uiText.browserShows[locale]}: ${title}` : uiText.browserShows[locale]
}

// The small page has no other pages around it: only links to a place on the same page work.
function stopOtherLinks(event: Event) {
  const link = (event.target as Element).closest('a')
  if (link && !link.getAttribute('href')?.startsWith('#')) event.preventDefault()
}

// A small page that the browser really makes from the HTML and CSS of an example.
// `sandbox` keeps it closed: no scripts run in it, and it cannot change our page.
// `allow-same-origin` lets us read its title and height, and stop its links.
export function BrowserFrame({ example }: { example: Example }) {
  const { locale } = useLocale()
  const frame = useRef<HTMLIFrameElement>(null)
  const space = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(120)
  // With `widths` the reader chooses how wide the page is.
  const [chosen, setChosen] = useState(0)
  const width = example.widths?.[chosen]
  // A page that is wider than our card is shown smaller, so that nothing is cut off.
  const [scale, setScale] = useState(1)
  const [title, setTitle] = useState('')

  function measure() {
    const page = frame.current?.contentDocument
    // While the page is loading, it can still be empty.
    if (page?.documentElement) setHeight(page.documentElement.offsetHeight + 2)
    if (space.current) setScale(width ? Math.min(1, space.current.clientWidth / width) : 1)
  }

  // On a narrower screen, or in a narrower page, the text needs more lines.
  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [width])

  function pageIsReady() {
    const page = frame.current?.contentDocument
    page?.addEventListener('click', stopOtherLinks)
    // The middle button of the mouse.
    page?.addEventListener('auxclick', stopOtherLinks)
    // A form has no server to go to. The browser still checks its fields before this.
    page?.addEventListener('submit', (event) => event.preventDefault())
    setTitle(page?.title ?? '')
    measure()
  }

  return (
    <div className="browser-frame">
      <p>{uiText.browserShows[locale]}</p>
      {example.widths && (
        <div className="browser-widths" role="group" aria-label={uiText.pageWidth[locale]}>
          {example.widths.map((one, index) => (
            <button key={one} type="button" className="button" aria-pressed={index === chosen} onClick={() => setChosen(index)}>
              {one} px
            </button>
          ))}
          {scale < 1 && <span>{uiText.shownSmaller[locale]}</span>}
        </div>
      )}
      {title !== '' && <p className="browser-tab">{title}</p>}
      <div ref={space} className="browser-space" style={{ height: height * scale }}>
        <iframe
          ref={frame}
          title={frameName(title, locale)}
          sandbox="allow-same-origin allow-forms"
          srcDoc={pageOf(example)}
          style={{ width, height, transform: `scale(${scale})` }}
          onLoad={pageIsReady}
        />
      </div>
    </div>
  )
}
