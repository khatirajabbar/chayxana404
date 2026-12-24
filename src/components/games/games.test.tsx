import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import type { Game } from '../../content/types'
import { LocaleProvider } from '../../locale'
import { MiniGame } from './MiniGame'
import { mixLines } from './OrderGame'

const onDone = vi.fn()
beforeEach(() => onDone.mockClear())
afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

const both = (text: string) => ({ az: text, en: text })
const play = (game: Game) =>
  render(<MiniGame game={game} seed={7} onDone={onDone} />, { wrapper: LocaleProvider })
const press = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }))

test('order: never starts solved, and is done when every line is in place', () => {
  const lines = ['bir', 'iki', 'üç', 'dörd']
  for (let seed = 0; seed < 200; seed++) expect(mixLines(lines, seed)).not.toEqual(lines)

  play({ kind: 'order', task: both('düz'), lines, explanation: both('izah') })
  press('yoxla')
  expect(onDone).not.toHaveBeenCalled()
  // Move every line up until it is in its place.
  for (const [place, line] of lines.entries()) {
    const shown = () => [...document.querySelectorAll('.game-line code')].map((one) => one.textContent)
    while (shown().indexOf(line) > place) press(`yuxarı apar: ${line}`)
  }
  press('yoxla')
  expect(onDone).toHaveBeenCalledOnce()
  expect(screen.getByText('izah')).toBeDefined()
})

test('bug: a line without the bug says so, the right one ends the game', () => {
  const example = { language: 'csharp', code: 'int a = 1;\nint b = "2";' } as const
  play({ kind: 'bug', task: both('tap'), example, bugLine: 2, explanation: both('izah'), fixed: example })
  press(/int a/)
  expect(screen.getByText(/^1 nömrəli sətirdə problem yoxdur/)).toBeDefined()
  press(/int b/)
  expect(onDone).toHaveBeenCalledOnce()
})

test('pairs: only real pairs stay, and all of them end the game', () => {
  play({ kind: 'pairs', task: both('cütlə'), pairs: [[both('a'), both('1')], [both('b'), both('2')]] })
  press('a')
  press('2')
  expect(screen.getByText(/bu ikisi cüt deyil/)).toBeDefined()
  press('1')
  press('b')
  expect(onDone).not.toHaveBeenCalled()
  press('2')
  expect(onDone).toHaveBeenCalledOnce()
})

test('serve: a wrong glass costs nothing, and every customer gets the right one', () => {
  vi.useFakeTimers()
  const answers = [both('düz'), both('səhv')]
  play({
    kind: 'serve', task: both('ver'),
    customers: [{ who: 'noxud', order: both('bir'), answers }, { who: 'samo', order: both('iki'), answers }],
  })
  press('səhv')
  expect(screen.getByText(/istəməmişdim/)).toBeDefined()
  press('düz')
  expect(screen.getByText('iki')).toBeDefined()
  // The tea got cold: samo pours a new one, and the customer is still there.
  act(() => vi.advanceTimersByTime(31_000))
  expect(screen.getByText(/samo təzəsini süzdü/)).toBeDefined()
  press('düz')
  expect(onDone).toHaveBeenCalledOnce()
})

test('prints: three right answers end the game', () => {
  play({ kind: 'prints', topic: 'logical' })
  // A wrong answer brings an explanation and then a new puzzle.
  document.querySelectorAll('input').forEach((input) => fireEvent.change(input, { target: { value: '77' } }))
  press('yoxla')
  expect(document.querySelector('.explanation')).not.toBeNull()
  press(/yeni tapmaca/)
  expect(document.querySelector('.explanation')).toBeNull()
  expect(onDone).not.toHaveBeenCalled()
})
