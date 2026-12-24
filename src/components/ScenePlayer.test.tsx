import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { shots as sugarShots } from '../content/csharp/operators-and-expressions/text'
import { LocaleProvider } from '../locale'
import { ScenePlayer, type Shot } from './ScenePlayer'

const shots: Shot[] = [
  { seconds: 2, text: { az: 'bir', en: 'one' } },
  { seconds: 1 },
  { seconds: 1, text: { az: 'üç', en: 'three' } },
]

// A fake clock, so the test doesn't have to wait.
beforeEach(() => vi.useFakeTimers())
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const wait = (milliseconds: number) => act(() => vi.advanceTimersByTime(milliseconds))
const press = (name: RegExp) => fireEvent.click(screen.getByRole('button', { name }))
const bubble = () => document.querySelector('.scene-bubble')?.textContent
const play = () =>
  render(<ScenePlayer shots={shots}>{(shot) => <p>shot {shot}</p>}</ScenePlayer>, {
    wrapper: LocaleProvider,
  })

test('plays every shot for its own time and stops at the last one', () => {
  play()
  expect(bubble()).toBe('bir')
  wait(2000)
  expect(bubble()).toBeUndefined()
  wait(1000)
  expect(bubble()).toBe('üç')
  wait(60000)
  expect(screen.getByText('shot 2')).toBeDefined()
})

test('can be skipped and watched again', () => {
  play()
  press(/keç/)
  expect(bubble()).toBe('üç')
  press(/bir də bax/)
  expect(bubble()).toBe('bir')
})

test('with reduced motion it waits for you', () => {
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
  play()
  wait(60000)
  expect(bubble()).toBe('bir')
  press(/davam/)
  expect(screen.getByText('shot 1')).toBeDefined()
})

test('the sugar scene is between 5 and 12 seconds long', () => {
  const seconds = sugarShots.reduce((sum, shot) => sum + shot.seconds, 0)
  expect(seconds).toBeGreaterThanOrEqual(5)
  expect(seconds).toBeLessThanOrEqual(12)
})
