import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { App } from '../App'
import { operators } from '../content/csharp/operators'
import { LocaleProvider, type Locale } from '../locale'
import { uiText } from '../uiText'

beforeEach(() => {
  // The pretend browser of the tests can't scroll.
  vi.stubGlobal('scrollTo', () => {})
})

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.unstubAllGlobals()
})

function openEpisode() {
  render(
    <MemoryRouter initialEntries={['/']}>
      <LocaleProvider>
        <App />
      </LocaleProvider>
    </MemoryRouter>,
  )
  fireEvent.click(screen.getByRole('link', { name: 'operatorlar' }))
}

const pageTitle = () => screen.getByRole('heading', { level: 1 }).textContent
const pageText = () => screen.getByRole('main').textContent
const press = (name: string) => fireEvent.click(screen.getByRole('button', { name }))

function answer(lines: string[]) {
  screen.getAllByRole('textbox').forEach((box, index) => {
    fireEvent.change(box, { target: { value: lines[index] } })
  })
}

test.each<Locale>(['az', 'en'])('the whole way from the cold open to the end, in %s', (locale) => {
  openEpisode()
  press(locale)
  expect(pageTitle()).toBe(uiText.whatDoesItPrint[locale])

  answer(['5', '15'])
  press(uiText.goToLesson[locale])

  operators.lessonCards.forEach((card, index) => {
    expect(pageTitle()).toBe(card.title[locale])
    expect(document.activeElement?.textContent).toBe(card.title[locale])
    expect(pageText()).toContain(`${index + 1} / 6`)
    expect(pageText()).toContain(card.text[locale].replaceAll('`', ''))
    press(index < 5 ? uiText.next[locale] : uiText.backToQuestion[locale])
  })

  expect(pageTitle()).toBe(uiText.sameQuestion[locale])
  // The first answer on the left, what C# prints on the right.
  const cells = screen.getAllByRole('cell').map((cell) => cell.textContent)
  expect(cells).toEqual(['5', '6', '15', '15'])

  fireEvent.click(screen.getByRole('link', { name: uiText.backToEpisodes[locale] }))
  expect(pageTitle()).toBe(uiText.episodes[locale])
})

test('the cold open needs an answer for every line', () => {
  openEpisode()
  const button = screen.getByRole<HTMLButtonElement>('button', { name: 'dərsə keç' })
  expect(screen.getAllByRole('textbox')).toHaveLength(2)
  expect(button.disabled).toBe(true)
  answer(['5', ' '])
  expect(button.disabled).toBe(true)
  answer(['5', '15'])
  expect(button.disabled).toBe(false)
})

test('the lesson looks the same after a right and a wrong first answer', () => {
  const firstCard = (lines: string[]) => {
    openEpisode()
    answer(lines)
    press('dərsə keç')
    const text = pageText()
    cleanup()
    return text
  }
  expect(firstCard(['6', '15'])).toBe(firstCard(['1', '2']))
})

test('every card starts its x-ray at the beginning', () => {
  openEpisode()
  answer(['5', '15'])
  press('dərsə keç')
  fireEvent.keyDown(document.body, { key: 'ArrowRight' })
  expect(pageText()).toContain('addım 1 /')
  press('irəli')
  expect(pageText()).toContain(uiText.startXRay.az)
})

test('switching the language keeps your place', () => {
  openEpisode()
  answer(['5', '15'])
  press('dərsə keç')
  press('irəli')
  press('en')
  expect(pageTitle()).toBe('assignment')
})
