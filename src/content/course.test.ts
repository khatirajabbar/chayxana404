import { expect, test } from 'vitest'
import { floors, lessonsOf } from './course'
import { lessons } from './lessons'

const topics = floors.flatMap((floor) => floor.topics)

test('seven floors, and every lesson of the course is on one of them', () => {
  expect(floors.map((floor) => floor.number)).toEqual([1, 2, 3, 4, 5, 6, 7])
  expect(lessonsOf(topics).length).toBe(129)
})

test('every title exists in both languages', () => {
  for (const { title } of [...floors, ...topics, ...lessonsOf(topics)]) {
    expect(title.az.trim()).not.toBe('')
    expect(title.en.trim()).not.toBe('')
    // Names like SQL keep their capital letters, but no name has one of these.
    expect(title.az).not.toMatch(/[ƏŞÇĞİÖÜ]/)
  }
})

test('a lesson has an id in the course list exactly when it is written', () => {
  const ids = lessonsOf(topics).flatMap((lesson) => lesson.id ?? [])
  expect(ids).toEqual(Object.keys(lessons))
})
