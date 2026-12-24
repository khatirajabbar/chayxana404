// The shapes every episode has to follow. No lessons in here, only types.

// Every piece of text a person reads exists in both languages.
export type LocalizedText = { az: string; en: string }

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
