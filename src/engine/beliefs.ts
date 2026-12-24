import type { LocalizedText } from '../content/types'

// Common wrong ideas about C#. runCode can run code as if one or two of them were true.
export const allBeliefs = [
  // x++ and x-- do nothing to the variable
  'postIgnored',
  // ++x hands over the new value, but x itself does not change
  'preNoSideEffect',
  // ++x hands over the old value
  'preAsPost',
  // x++ hands over the new value
  'postAsPre',
  // x += y just sets x to y
  'compoundAsAssign',
  // arithmetic is done left to right, ignoring precedence
  'leftToRight',
  // an int division with a remainder rounds up
  'divisionRoundsUp',
  // % gives the result of the division
  'modAsDivision',
] as const

export type Belief = (typeof allBeliefs)[number]

// The idea each belief is about, so a mistake can be followed by a puzzle on the same idea.
export type Idea = 'arithmetic' | 'assignment' | 'increment' | 'precedence'

export const beliefIdeas: Record<Belief, Idea> = {
  postIgnored: 'increment',
  preNoSideEffect: 'increment',
  preAsPost: 'increment',
  postAsPre: 'increment',
  compoundAsAssign: 'assignment',
  leftToRight: 'precedence',
  divisionRoundsUp: 'arithmetic',
  modAsDivision: 'arithmetic',
}

// What really happens in C#, shown to someone who has this belief.
export const explanations: Record<Belief, LocalizedText> = {
  postIgnored: {
    az: 'x++ və x-- dəyişənin özünü dəyişir: x++ onu 1 artırır, x-- isə 1 azaldır.',
    en: 'x++ and x-- do change the variable: x++ makes it 1 bigger and x-- makes it 1 smaller.',
  },
  preNoSideEffect: {
    az: '++x təkcə yeni dəyəri vermir, dəyişənin özünü də dəyişir.',
    en: '++x does not only hand over the new value, it also changes the variable itself.',
  },
  preAsPost: {
    az: '++x əvvəlcə dəyişəni dəyişir, sonra köhnə yox, yeni dəyəri verir.',
    en: '++x changes the variable first, then hands over the new value, not the old one.',
  },
  postAsPre: {
    az: 'x++ köhnə dəyəri verir. yeni dəyəri isə x növbəti dəfə işlənəndə görürsən.',
    en: 'x++ hands over the old value. you see the new one the next time x is used.',
  },
  compoundAsAssign: {
    az: 'x += y köhnə dəyəri atmır, y onun üstünə gəlir. -=, *=, /= və %= də köhnə dəyərdən başlayır.',
    en: 'x += y keeps the old value and adds y to it. -=, *=, /= and %= start from the old value too.',
  },
  leftToRight: {
    az: '*, / və % sətirdə sonra gəlsə belə, + və - işarələrindən əvvəl hesablanır.',
    en: '*, / and % are calculated before + and -, even if they come later in the line.',
  },
  divisionRoundsUp: {
    az: 'iki int bölünəndə nəticə yuvarlaqlaşdırılmır, kəsr hissəsi sadəcə atılır.',
    en: 'dividing two ints does not round the result, the part after the point is just cut off.',
  },
  modAsDivision: {
    az: '% bölmənin nəticəsini yox, qalığını verir.',
    en: '% does not give the result of the division, it gives what is left over.',
  },
}
