import { expect, test } from 'vitest'
import { courseQuizzes, findTopic, floors, lessonsOf, readyLessonIds } from './course'
import { loadLesson, writtenIds } from './loadLesson'
import { rewardOf } from './rewards'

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

test('every lesson with an id in the course list is written', async () => {
  const ids = readyLessonIds(topics)
  expect(new Set(ids).size).toBe(ids.length)
  for (const id of ids) {
    expect(writtenIds).toContain(id)
    await expect(loadLesson(id)).resolves.toBeDefined()
  }
})

test('every topic has its own id, and the course quizzes use real ones', () => {
  expect(new Set(topics.map((topic) => topic.id)).size).toBe(topics.length)
  for (const id of courseQuizzes.flatMap((quiz) => quiz.topicIds)) {
    expect(findTopic(id), id).toBeDefined()
  }
})

test('every lesson brings a different thing', () => {
  const things = lessonsOf(topics).map((_, place) => rewardOf(place))
  expect(new Set(things.map(({ thing, color }) => thing + color)).size).toBe(129)
})
