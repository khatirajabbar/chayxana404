import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { App } from './App'
import { loadLesson } from './content/loadLesson'
import { outputOf } from './content/questions'
import { LocaleProvider } from './locale'
import { changeProgress, dayNumber, forgetProgress, getProgress } from './storage/progress'

beforeEach(() => {
  // The pretend browser of the tests can't scroll.
  vi.stubGlobal('scrollTo', () => {})
  Element.prototype.scrollIntoView = () => {}
})

afterEach(() => {
  cleanup()
  localStorage.clear()
  forgetProgress()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

// MemoryRouter is a router for tests: it starts at the address we give it.
async function openSite(address: string) {
  await act(async () => {
    render(
      <MemoryRouter initialEntries={[address]}>
        <LocaleProvider>
          <App />
        </LocaleProvider>
      </MemoryRouter>,
    )
    // The page of a lesson is downloaded first.
    await loadLesson('operators-and-expressions')
  })
}

const pageTitle = () => screen.getByRole('heading', { level: 1 }).textContent
const press = (name: string | RegExp) => act(async () => fireEvent.click(screen.getByRole('button', { name })))

test('starts in azerbaijani', async () => {
  await openSite('/')
  expect(pageTitle()).toBe('xoş gəldin!')
  expect(document.documentElement.lang).toBe('az')
})

test('switches to english and remembers it', async () => {
  await openSite('/')
  await press('en')
  expect(pageTitle()).toBe('welcome!')
  expect(document.documentElement.lang).toBe('en')

  // Close the site and open it again.
  cleanup()
  await openSite('/')
  expect(pageTitle()).toBe('welcome!')
})

test.each([
  ['/', 'xoş gəldin!'],
  ['/floor/2', 'proqram arxitekturası'],
  ['/floor/8', 'xoş gəldin!'],
  ['/lesson/operators-and-expressions', 'operatorlar və ifadələr'],
  ['/lesson/operators-and-expressions/class', 'sinif rejimi: operatorlar və ifadələr'],
  // Without a finished quiz there is no reward yet.
  ['/lesson/operators-and-expressions/reward', 'operatorlar və ifadələr'],
  ['/lesson/no-such-lesson', 'xoş gəldin!'],
  ['/topic/csharp-fundamentals/interrogation', 'kamranın istintaqı'],
  ['/topic/no-such-topic/interrogation', 'xoş gəldin!'],
  ['/quiz/1', 'kurs quiz-i 1: alqoritmlər, C# və OOP'],
  ['/quiz/9', 'xoş gəldin!'],
  ['/comeback', 'təkrar siyahısı'],
  ['/room', 'otağım'],
  ['/gallery', 'qalereya'],
  ['/settings', 'ayarlar'],
  ['/no-such-page', 'xoş gəldin!'],
])('%s opens the page "%s"', async (address, title) => {
  await openSite(address)
  // The course quiz downloads many lessons, so wait until there is a title.
  await screen.findByRole('heading', { level: 1 })
  expect(pageTitle()).toBe(title)
})

// Answers the question on the page. The correct option is always the first one in the lesson.
async function answerQuestion(question: Awaited<ReturnType<typeof loadLesson>>['quiz'][number], right: boolean) {
  if (question.kind === 'choice') {
    const text = question.options[right ? 0 : 1].az.replaceAll('`', '')
    const option = [...document.querySelectorAll<HTMLButtonElement>('.quiz .option')].find(
      (button) => button.textContent === text,
    )!
    await act(async () => fireEvent.click(option))
    return
  }
  document.querySelectorAll('.quiz input').forEach((input, line) => {
    fireEvent.change(input, { target: { value: right ? outputOf(question.example)[line] : '999' } })
  })
  // The mini-game has a button with the same name, so look inside the quiz.
  await act(async () => fireEvent.click(document.querySelector('.quiz [type="submit"]')!))
}

test('a whole quiz: missed questions are remembered, and the reward always comes', async () => {
  const { quiz } = await loadLesson('operators-and-expressions')
  await openSite('/lesson/operators-and-expressions')
  await press(/quiz-ə başla/)
  for (const [index, question] of quiz.entries()) {
    // Only the first two answers are wrong.
    await answerQuestion(question, index >= 2)
    await press(index === quiz.length - 1 ? /^bitir/ : /növbəti sual/)
  }

  expect(pageTitle()).toBe('çayxanana yeni əşya gəldi')
  expect(document.body.textContent).toContain('düz cavablar: 6 / 8')
  expect(getProgress().finished).toEqual(['operators-and-expressions'])
  expect(Object.keys(getProgress().comeback)).toEqual([
    `operators-and-expressions/${quiz[0].id}`,
    `operators-and-expressions/${quiz[1].id}`,
  ])

  // It is still there after a refresh, and in the room.
  cleanup()
  forgetProgress()
  await openSite('/room')
  expect(document.body.textContent).toContain('1 əşya')
})

test('a question returns on its day, and a right answer sends it away for longer', async () => {
  const { quiz } = await loadLesson('operators-and-expressions')
  const key = `operators-and-expressions/${quiz[0].id}`
  const today = dayNumber(new Date())
  changeProgress((progress) => ({ ...progress, comeback: { [key]: { stage: 0, day: today } } }))
  await openSite('/comeback')
  await answerQuestion(quiz[0], true)
  await press(/^bitir/)
  expect(getProgress().comeback[key]).toEqual({ stage: 1, day: today + 3 })
  expect(document.body.textContent).toContain('bu günlük bu qədər!')
})
