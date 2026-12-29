import type { Example, LocalizedText } from '../types'

// Small helpers for the lessons of this topic.

// Text that is the same in both languages, like a piece of code.
export const same = (text: string): LocalizedText => ({ az: text, en: text })

// Something people write and read: an advert, a line of a CV, an answer. Nothing here runs.
export const paper = (code: string): Example => ({ language: 'text', code })

// C# with the output of a real run. `before` and `after` are folded under "the whole file".
export const csharp = (code: string, prints: string, rest: { before?: string; after?: string } = {}) =>
  ({ language: 'csharp', code, prints, ...rest }) satisfies Example

// Commands that really ran in a terminal. `setup` makes the files and the history before them.
export const terminal = (setup: string, code: string, prints: string) =>
  ({ language: 'bash', setup, code, prints }) satisfies Example

// SQL with the output of psql. `setup` makes the tables.
export const sql = (setup: string, code: string, prints: string) =>
  ({ language: 'sql', setup, code, prints }) satisfies Example
