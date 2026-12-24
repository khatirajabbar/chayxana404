import type { Lesson, Question } from './types'

// Every file src/content/<topic>/<lesson>/lesson.tsx. Vite makes this list by itself, and the
// browser only downloads a lesson when somebody opens it.
const files = import.meta.glob<{ lesson: Lesson }>('./*/*/lesson.tsx')

// Every promise is kept, so asking twice for the same thing gives the same promise.
const kept = new Map<string, Promise<unknown>>()

function keep<T>(key: string, load: () => Promise<T>): Promise<T> {
  if (!kept.has(key)) kept.set(key, load())
  return kept.get(key) as Promise<T>
}

// The lesson id is the name of its folder.
export const writtenIds = Object.keys(files).map((path) => path.split('/')[2])

export function loadLesson(lessonId: string): Promise<Lesson> {
  return keep(lessonId, async () => {
    const path = Object.keys(files).find((one) => one.split('/')[2] === lessonId)
    if (!path) throw new Error('no lesson called ' + lessonId)
    return (await files[path]()).lesson
  })
}

// A question together with its lesson. The key is unique in the whole course.
export type AskedQuestion = { key: string; lessonId: string; question: Question }

export type QuestionSource = 'quiz' | 'kamran'

// The questions of some lessons, one list per lesson.
export function loadQuestions(
  lessonIds: string[],
  sources: QuestionSource[],
): Promise<AskedQuestion[][]> {
  return keep([...sources, ...lessonIds].join(), () =>
    Promise.all(
      lessonIds.map(async (lessonId) => {
        const lesson = await loadLesson(lessonId)
        return sources
          .flatMap((source) => lesson[source])
          .map((question) => ({ key: `${lessonId}/${question.id}`, lessonId, question }))
      }),
    ),
  )
}
