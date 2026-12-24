import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import { LocaleProvider } from '../locale'
import { ExampleCard } from './ExampleCard'

afterEach(cleanup)

function showPage(files?: Record<string, string>) {
  render(
    <ExampleCard example={{ language: 'javascript', before: '<p>tea</p>\n<script>\n', code: 'console.log(1)', after: '\n</script>', files, runsPage: true }} />,
    { wrapper: LocaleProvider },
  )
  return screen.getByTitle<HTMLIFrameElement>('brauzer bunu göstərir')
}

function send(source: Window | null, data: object) {
  act(() => { window.dispatchEvent(new MessageEvent('message', { source, data })) })
}

test('scripts run in the page, but it stays a stranger to our site', () => {
  expect(showPage().getAttribute('sandbox')).toBe('allow-scripts allow-forms')
})

test('the console shows the lines of its own page, and a new start empties it', () => {
  const page = showPage().contentWindow
  send(page, { kind: 'line', text: 'two teas', isError: false })
  send(window, { kind: 'line', text: 'from somebody else', isError: false })
  expect(screen.getByText('two teas')).toBeTruthy()
  expect(screen.queryByText('from somebody else')).toBeNull()
  send(page, { kind: 'start' })
  expect(screen.queryByText('two teas')).toBeNull()
})

test('a file with a tag in it does not close our script', () => {
  const srcdoc = showPage({ 'note.txt': '</script>$&' }).getAttribute('srcdoc')!
  expect(srcdoc).toContain('{"note.txt":"\\u003c/script>$&"}')
})
