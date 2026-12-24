import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { App } from './App'
import { LocaleProvider } from './locale'

beforeEach(() => {
  // The pretend browser of the tests can't scroll.
  vi.stubGlobal('scrollTo', () => {})
})

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.unstubAllGlobals()
})

// MemoryRouter is a router for tests: it starts at the address we give it.
function openSite(address: string) {
  render(
    <MemoryRouter initialEntries={[address]}>
      <LocaleProvider>
        <App />
      </LocaleProvider>
    </MemoryRouter>,
  )
}

function pageTitle() {
  return screen.getByRole('heading', { level: 1 }).textContent
}

test('starts in azerbaijani', () => {
  openSite('/')
  expect(pageTitle()).toBe('epizodlar')
  expect(document.documentElement.lang).toBe('az')
})

test('switches to english and remembers it', () => {
  openSite('/')
  fireEvent.click(screen.getByRole('button', { name: 'en' }))
  expect(pageTitle()).toBe('episodes')
  expect(document.documentElement.lang).toBe('en')

  // Close the site and open it again.
  cleanup()
  openSite('/')
  expect(pageTitle()).toBe('episodes')
})

test.each([
  ['/', 'epizodlar'],
  ['/episode/operators', 'bu kod nə çap edir?'],
  ['/episode/no-such-episode', 'epizod'],
  ['/gallery', 'qalereya'],
  ['/settings', 'ayarlar'],
  ['/no-such-page', 'epizodlar'],
])('%s opens the page "%s"', (address, title) => {
  openSite(address)
  expect(pageTitle()).toBe(title)
})
