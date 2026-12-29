import type { Example, LocalizedText } from '../types'

// Small helpers for the lessons of this topic.

// Text that is the same in both languages, like a piece of code.
export const same = (text: string): LocalizedText => ({ az: text, en: text })

type Typed = Example & { prints: string }

// A C# program without a server. `after` is the rest of the file, the page folds it.
export const csharp = (code: string, prints: string, after = ''): Typed =>
  ({ language: 'csharp', code, prints, ...(after && { after }) })

// The same, with the usings and packages of ASP.NET Core, like IMemoryCache.
export const withWebPackages = (code: string, prints: string, after = '', before = ''): Typed => ({
  language: 'csharp',
  before: '#:sdk Microsoft.NET.Sdk.Web\n#:property PublishAot=false\n' + before + '\n',
  code,
  prints,
  ...(after && { after }),
})
