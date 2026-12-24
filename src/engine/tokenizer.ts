import type { Place } from './types'

// A token is the smallest piece of code: a number, a word or a symbol.
export type Token = Place & {
  kind: 'number' | 'word' | 'symbol' | 'unknown' | 'end'
  text: string
}

// Tried from top to bottom. Longer symbols come first, so a+++b becomes a ++ + b, like in C#.
const patterns = [
  /(?<space>\s+)/,
  /(?<comment>\/\/.*)/,
  /(?<blockComment>\/\*)/,
  /(?<number>\d[\w.]*)/,
  // \p{L} is any letter, so ə and ş work too. \p{Nd} is any digit.
  /(?<word>[\p{L}_][\p{L}\p{Nd}_]*)/u,
  /(?<symbol>\+\+|--|&&|\|\||[-+*/%=!<>]=|[-+*/%=!<>().;])/,
  /(?<unknown>.)/,
]
const pattern = new RegExp(patterns.map((one) => one.source).join('|'), 'gu')

// Splits code into tokens: `a += 3;` becomes `a` `+=` `3` `;`
export function tokenize(code: string): Token[] {
  const tokens: Token[] = []
  let line = 1

  for (const match of code.matchAll(pattern)) {
    const text = match[0]
    const { space, comment, number, word, symbol } = match.groups!

    if (space) {
      line += space.split(/\r\n|\r|\n/).length - 1
    } else if (!comment) {
      const kind = number ? 'number' : word ? 'word' : symbol ? 'symbol' : 'unknown'
      tokens.push({ kind, text, line, start: match.index, end: match.index + text.length })
    }
  }

  tokens.push({ kind: 'end', text: '', line, start: code.length, end: code.length })
  return tokens
}
