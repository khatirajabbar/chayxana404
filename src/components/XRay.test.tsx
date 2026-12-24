import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import { LocaleProvider } from '../locale'
import { XRay } from './XRay'

afterEach(() => {
  cleanup()
  localStorage.clear()
})

// The steps: 1 `int a = 5`, 2 `a++`, 3 `int b = a++`, 4 `b`, 5 `Console.WriteLine(b)`
const code = 'int a = 5;\nint b = a++;\nConsole.WriteLine(b);'

function openXRay() {
  render(
    <LocaleProvider>
      <XRay code={code} />
    </LocaleProvider>,
  )
}

const nextButton = () => screen.getByRole('button', { name: 'növbəti addım' })
const next = () => fireEvent.click(nextButton())
const text = (selector: string) => document.querySelector(selector)?.textContent
const boxes = () => screen.queryAllByRole('listitem').map((box) => box.textContent)

test('starts before the first step, with nothing calculated', () => {
  openXRay()
  expect(text('mark')).toBeUndefined()
  expect(text('[aria-current]')).toBeUndefined()
  expect(boxes()).toEqual([])
  expect(text('.xray-output')).toBe('')
})

test('marks the line and the part, and shows the handed-over value and the change', () => {
  openXRay()
  next()
  expect(text('[aria-current]')).toBe('int a = 5;')
  expect(text('.code-value')).toBeUndefined() // a declaration hands over nothing
  expect(boxes()).toEqual(['a5'])

  next()
  expect(text('mark')).toBe('a++5') // the part, and the value above it
  expect(text('.code-value')).toBe('5')
  expect(text('.xray-old')).toBe('5')
  expect(text('.xray-new')).toBe('6')
})

test('shows printed lines only once they are printed', () => {
  openXRay()
  for (let step = 1; step <= 4; step++) next()
  expect(text('.xray-output')).toBe('')
  next()
  expect(text('.xray-output')).toBe('5')
})

test('arrow keys go forward and back, and stop at both ends', () => {
  openXRay()
  fireEvent.keyDown(nextButton(), { key: 'ArrowLeft' })
  expect(text('.xray-position')).toContain('→') // still at the start

  for (let press = 1; press <= 9; press++) fireEvent.keyDown(nextButton(), { key: 'ArrowRight' })
  expect(text('.xray-position')).toBe('addım 5 / 5')

  fireEvent.keyDown(nextButton(), { key: 'ArrowLeft' })
  expect(text('.xray-position')).toBe('addım 4 / 5')
  expect(text('.xray-output')).toBe('')
})

test('going back shows the change the other way round', () => {
  openXRay()
  next()
  next()
  fireEvent.click(screen.getByRole('button', { name: 'əvvəlki addım' }))
  expect(text('.xray-old')).toBe('6')
  expect(text('.xray-new')).toBe('5')
})

test('arrow keys with alt or cmd are left to the browser', () => {
  openXRay()
  fireEvent.keyDown(nextButton(), { key: 'ArrowRight', altKey: true })
  fireEvent.keyDown(nextButton(), { key: 'ArrowRight', metaKey: true })
  expect(text('.xray-position')).toContain('→')
})
