import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import type { AskedQuestion } from '../content/loadLesson'
import { LocaleProvider } from '../locale'
import { forgetProgress, getProgress } from '../storage/progress'
import { ClassMode } from './ClassMode'

const questions: AskedQuestion[] = [
  {
    key: 'a/1',
    lessonId: 'a',
    question: {
      kind: 'choice', id: '1',
      question: { az: 'sual', en: 'question' },
      options: [{ az: 'düz', en: 'right' }, { az: 'səhv', en: 'wrong' }],
      explanation: { az: 'izah', en: 'explanation' },
    },
  },
  {
    key: 'a/2',
    lessonId: 'a',
    question: {
      kind: 'output', id: '2',
      example: { language: 'csharp', code: 'Console.WriteLine(2 + 2);', prints: 'engine' },
      explanation: { az: 'izah', en: 'explanation' },
    },
  },
]

// A fake clock, so nobody has to wait for 15 minutes.
beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2027, 0, 1, 12))
})
afterEach(() => {
  cleanup()
  localStorage.clear()
  forgetProgress()
  vi.useRealTimers()
})

const onLeave = vi.fn()
const open = () =>
  render(<ClassMode name="test" pickQuestions={() => questions} onLeave={onLeave} />, { wrapper: LocaleProvider })
const wait = (seconds: number) => act(() => vi.advanceTimersByTime(seconds * 1000))
const press = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const timer = () => screen.getByRole('timer').textContent

test('says nothing about right and wrong until the end', () => {
  open()
  press('səhv')
  fireEvent.change(screen.getByRole('textbox'), { target: { value: '4' } })
  expect(document.querySelector('.explanation')).toBeNull()
  expect(document.querySelector('.option-wrong')).toBeNull()

  press('təhvil ver')
  expect(screen.getByText('nəticə: 1 / 2')).toBeDefined()
  expect(document.querySelectorAll('.explanation')).toHaveLength(2)
  expect(Object.keys(getProgress().comeback)).toEqual(['a/1'])
})

test('the timer and the answers go on after a refresh', () => {
  open()
  expect(timer()).toBe('15:00')
  press('düz')
  fireEvent.change(screen.getByRole('textbox'), { target: { value: '4' } })
  wait(60)
  expect(timer()).toBe('14:00')

  cleanup()
  vi.setSystemTime(Date.now() + 120_000)
  open()
  expect(timer()).toBe('12:00')
  expect(screen.getByRole('button', { name: 'düz' }).getAttribute('aria-pressed')).toBe('true')
  expect(screen.getByRole<HTMLInputElement>('textbox').value).toBe('4')
})

test('when the time is over it is handed in by itself, with every answer so far', () => {
  open()
  press('düz')
  wait(15 * 60)
  expect(screen.queryByRole('timer')).toBeNull()
  expect(screen.getByText('nəticə: 1 / 2')).toBeDefined()
})
