import { useState } from 'react'
import { useLocale } from '../locale'
import { uiText } from '../uiText'
import './BrowserFrame.css'

// A small page that the browser really makes from the HTML and CSS of an example.
// `sandbox` keeps it closed: no scripts run in it, and it cannot change our page.
// `allow-same-origin` is only there so that we can read how high the page is.
export function BrowserFrame({ html }: { html: string }) {
  const { locale } = useLocale()
  const [height, setHeight] = useState(120)

  return (
    <div className="browser-frame">
      <p>{uiText.browserShows[locale]}</p>
      <iframe
        title={uiText.browserShows[locale]}
        sandbox="allow-same-origin allow-forms"
        srcDoc={'<!DOCTYPE html>\n' + html}
        style={{ height }}
        onLoad={(event) => {
          const page = event.currentTarget.contentDocument
          if (page) setHeight(page.documentElement.offsetHeight + 2)
        }}
      />
    </div>
  )
}
