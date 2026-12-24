import type { ComponentType } from 'react'

// The shapes the course and its lessons have to follow. No lessons in here, only types.

// Every piece of text a person reads exists in both languages.
export type LocalizedText = { az: string; en: string }

// The course list: a floor is a module, a floor has topics, and a topic has lessons.
export type Floor = { number: number; title: LocalizedText; topics: Topic[] }
export type Topic = { title: LocalizedText; lessons: ListedLesson[] }
// The id is only there when the lesson is written.
export type ListedLesson = { id?: string; title: LocalizedText }

// What is on the page of a written lesson.
export type Lesson = {
  mainIdea: LocalizedText
  OpeningScene: ComponentType
  // The important parts, in order. Each one is a place in the tea house.
  parts: ComponentType[]
}

// Everything below belongs to the old episode pages. Step 4 part B removes what is not reused.

// The programming language an episode teaches. Add more here later, for example 'sql'.
// (The language of the website itself is called "locale", so the two never get mixed up.)
export type Language = 'csharp'

export type LessonCard = {
  id: string
  title: LocalizedText
  text: LocalizedText
  code: string
}

export type OralQuestion = {
  id: string
  question: LocalizedText
  answer: LocalizedText
}

// "What does this code print?"
// There is no answer field on purpose: src/engine calculates the answer.
export type OutputQuestion = {
  kind: 'output'
  id: string
  code: string
}

// A question about an idea, with options to choose from.
export type ChoiceQuestion = {
  kind: 'choice'
  id: string
  question: LocalizedText
  options: LocalizedText[]
  correctIndex: number
  explanation: LocalizedText
}

export type QuizQuestion = OutputQuestion | ChoiceQuestion

export type Episode = {
  id: string
  language: Language
  title: LocalizedText
  coldOpenCode: string
  lessonCards: LessonCard[]
  oralQuestions: OralQuestion[]
  quizQuestions: QuizQuestion[]
}
