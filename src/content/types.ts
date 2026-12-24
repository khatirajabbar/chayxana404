import type { ComponentType } from 'react'
import type { CharacterName, Mood } from '../cast/mood'
import type { Idea } from '../engine/beliefs'

// The shapes the course and its lessons have to follow. No lessons in here, only types.

// Every piece of text a person reads exists in both languages. `Backticks` are shown as code.
export type LocalizedText = { az: string; en: string }

// ---- the course list: a floor has topics, and a topic has lessons ----

export type Floor = { number: number; title: LocalizedText; topics: Topic[] }
export type Topic = { id: string; title: LocalizedText; lessons: ListedLesson[] }
// The id is only there when the lesson is written and checked.
export type ListedLesson = { id?: string; title: LocalizedText }

// ---- code ----

// The programming language of an example. (The language of the website is called "locale".)
export type Language = 'csharp' | 'sql' | 'javascript' | 'html' | 'css' | 'json' | 'bash' | 'text'

export type Example = {
  language: Language
  code: string
  // 'engine': src/engine calculates it. A text: copied from a real run, and `npm run check:examples`
  // runs the code again to make sure. An empty text: the code runs and prints nothing.
  // Without prints, the code is only a piece.
  prints?: 'engine' | string
  // Stands above the output instead of "printed", for example when a server wrote it.
  outputTitle?: LocalizedText
  // Things the code needs before it runs, for example the tables of a SQL query. Not shown.
  // Terminal commands are only run again when they have a setup.
  setup?: string
  // C#, JavaScript, HTML and CSS: the lines above and below the code in the same file, for example the packages and
  // a long class that was explained before. They run too. The page folds them under "the whole file".
  before?: string
  after?: string
  // HTML and CSS: the browser makes a real page from before + code + after and shows it below the code.
  showsPage?: true
  // With showsPage: buttons that make the page this many pixels wide, like [320, 700].
  widths?: number[]
  // The same, but the scripts of the page run too, and the page shows what they print in the console.
  runsPage?: true
  // The files of this page: pictures as SVG text, and with runsPage also what `fetch` gets.
  files?: Record<string, string>
}

// ---- one lesson ----

export type Lesson = {
  mainIdea: LocalizedText
  opening: Scene | ComponentType
  // 3 to 6 important parts. Most are data, and a special one can be its own component.
  parts: (Part | ComponentType<{ number: number }>)[]
  mistakes: CommonMistake[]
  remember: Remember
  game: Game
  quiz: Question[]
  // More questions about this lesson, for kamran's interrogation at the end of the topic.
  kamran: Question[]
  // Where the facts come from, and where to read more.
  links?: { title: string; url: string }[]
}

// The opening scene: who is there, and what happens in every shot.
export type Scene = {
  cast: { left?: CharacterName; behind?: CharacterName; right?: CharacterName }
  shots: SceneShot[]
  // Things on the counter. They get the number of the shot, so they can change.
  Props?: ComponentType<{ shot: number }>
}

export type SceneShot = {
  seconds: number
  // Without a speaker nobody says anything.
  speaker?: CharacterName
  text?: LocalizedText
  // Whoever is not in here is calm.
  moods?: Partial<Record<CharacterName, Mood>>
}

// An important part: an explanation, and buttons that change the code and the scene next to it.
export type Part = {
  title: LocalizedText
  paragraphs: LocalizedText[]
  // Who acts it out.
  who: CharacterName
  tryIt: LocalizedText
  choices: Choice[]
}

export type Choice = {
  label: LocalizedText
  mood: Mood
  says: LocalizedText
  example: Example
  // What just happened, in real programming words.
  meaning: LocalizedText
  // What stands next to the character. It is drawn in a box from 0 0 to 340 240.
  Picture?: ComponentType
}

export type CommonMistake = {
  title: LocalizedText
  wrong: Example
  right: Example
  why: LocalizedText
}

export type Remember = { lines: LocalizedText[]; example?: Example }

// ---- questions ----

type QuestionBase = {
  // Unique inside its lesson.
  id: string
  // Two mistakes with the same idea mean that this idea is the problem.
  idea?: string
  explanation: LocalizedText
}

// "What does this code print?" One box for every printed line.
export type OutputQuestion = QuestionBase & {
  kind: 'output'
  example: Example & { prints: 'engine' | string }
  // For C# from the engine: the idea it is about, so the likely mistake can be explained.
  beliefIdea?: Idea
}

// The first option is the correct one. The page shuffles them.
export type ChoiceQuestion = QuestionBase & {
  kind: 'choice'
  question: LocalizedText
  example?: Example
  options: LocalizedText[]
}

export type Question = OutputQuestion | ChoiceQuestion

// ---- mini-games ----

export type Game =
  // Put the lines in order. They are written here in the right order, and there is only one.
  | { kind: 'order'; task: LocalizedText; lines: string[]; explanation: LocalizedText }
  // Find the line with the bug.
  | {
      kind: 'bug'
      task: LocalizedText
      example: Example
      bugLine: number
      explanation: LocalizedText
      fixed: Example
    }
  // Match the left side with the right side.
  | { kind: 'pairs'; task: LocalizedText; pairs: [LocalizedText, LocalizedText][] }
  // Endless puzzles from the engine.
  | { kind: 'prints'; topic: Idea | 'operators' }
  // Serve every customer before the tea gets cold. The first answer is the correct one.
  | {
      kind: 'serve'
      task: LocalizedText
      customers: { who: CharacterName; order: LocalizedText; answers: LocalizedText[] }[]
    }
