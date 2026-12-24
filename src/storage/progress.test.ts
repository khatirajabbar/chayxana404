import { afterEach, expect, test } from 'vitest'
import {
  answerComeback, changeProgress, dayNumber, dueQuestions, forgetProgress, getProgress,
  missQuestion, parseProgress,
} from './progress'

afterEach(() => {
  localStorage.clear()
  forgetProgress()
})

const day = (number: number, hour = 12) => new Date(2027, 2, number, hour)
const start = parseProgress(null)

test('a missed question returns after 1, 3 and 7 days, and then it is gone', () => {
  let progress = missQuestion(start, 'a/1', day(1, 23))
  expect(dueQuestions(progress, day(1, 23))).toEqual([])
  // Just after midnight is already the next day.
  expect(dueQuestions(progress, day(2, 0))).toEqual(['a/1'])

  progress = answerComeback(progress, 'a/1', day(2))
  expect(dueQuestions(progress, day(4))).toEqual([])
  expect(dueQuestions(progress, day(5))).toEqual(['a/1'])

  progress = answerComeback(progress, 'a/1', day(5))
  expect(dueQuestions(progress, day(11))).toEqual([])
  expect(dueQuestions(progress, day(12))).toEqual(['a/1'])

  progress = answerComeback(progress, 'a/1', day(12))
  expect(progress.comeback).toEqual({})
})

test('a miss starts again at 1', () => {
  let progress = missQuestion(start, 'a/1', day(1))
  progress = answerComeback(progress, 'a/1', day(2))
  progress = missQuestion(progress, 'a/1', day(5))
  expect(progress.comeback['a/1']).toEqual({ stage: 0, day: dayNumber(day(6)) })
})

test('a right answer before the day comes changes nothing', () => {
  const progress = missQuestion(start, 'a/1', day(1))
  expect(answerComeback(progress, 'a/1', day(1))).toBe(progress)
})

test('days stay one apart when the clocks change', () => {
  for (let number = 1; number <= 31; number++) {
    expect(dayNumber(day(number + 1, 0)) - dayNumber(day(number, 23))).toBe(1)
  }
})

test('progress survives a refresh', () => {
  changeProgress((progress) => ({ ...progress, finished: ['a'], reactions: false }))
  forgetProgress()
  expect(getProgress()).toMatchObject({ finished: ['a'], reactions: false })
})

test('broken saved progress never breaks the site', () => {
  for (const text of ['', 'salam', 'null', '5', '[]', '{"finished":5,"comeback":{"a":null}}']) {
    expect(parseProgress(text)).toEqual(start)
  }
})
