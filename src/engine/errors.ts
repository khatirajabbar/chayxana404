import type { LocalizedText } from '../content/types'
import type { ValueType } from './types'

// Thrown when the engine has to stop. runCode catches it and puts it in the result.
export class EngineError extends Error {
  line: number
  text: LocalizedText

  constructor(line: number, text: LocalizedText) {
    super(text.en)
    this.line = line
    this.text = text
  }
}

// Every message the engine can give.
export const messages = {
  notSupported: (part: string): LocalizedText => ({
    az: `"${part}" hələ dəstəklənmir.`,
    en: `"${part}" is not supported yet.`,
  }),
  noTextInQuotes: {
    az: 'dırnaq içində mətn hələ dəstəklənmir.',
    en: 'text in quotes is not supported yet.',
  },
  notExpected: (part: string): LocalizedText => ({
    az: `burada "${part}" gözlənilmirdi.`,
    en: `"${part}" was not expected here.`,
  }),
  codeEndsTooEarly: {
    az: 'kod yarımçıq bitir.',
    en: 'the code ends too early.',
  },
  missing: (part: string): LocalizedText => ({
    az: `burada "${part}" çatmır.`,
    en: `"${part}" is missing here.`,
  }),
  onlyWholeNumbers: (part: string): LocalizedText => ({
    az: `yalnız 10 kimi sadə tam ədədlər dəstəklənir, "${part}" yox.`,
    en: `only simple whole numbers like 10 are supported, not "${part}".`,
  }),
  tooLong: {
    az: 'bu kod çox uzundur.',
    en: 'this code is too long.',
  },
  needsValue: {
    az: 'dəyişənə dərhal dəyər ver, məsələn: int x = 5;',
    en: 'give the variable a value right away, for example: int x = 5;',
  },
  needsVariable: (operator: string): LocalizedText => ({
    az: `"${operator}" yalnız dəyişən adı ilə işləyir.`,
    en: `"${operator}" only works with a variable name.`,
  }),
  noEffect: {
    az: 'bu sətrin nəticəsi heç yerdə istifadə olunmur, ona görə C# buna icazə vermir.',
    en: 'this line does nothing with its result, so C# does not allow it.',
  },
  unknownVariable: (name: string): LocalizedText => ({
    az: `"${name}" adlı dəyişən hələ yoxdur.`,
    en: `there is no variable called "${name}" yet.`,
  }),
  alreadyExists: (name: string): LocalizedText => ({
    az: `"${name}" adlı dəyişən artıq var.`,
    en: `a variable called "${name}" already exists.`,
  }),
  wrongType: (operator: string, type: ValueType): LocalizedText => ({
    az: `burada "${operator}" üçün ${type} dəyəri lazımdır.`,
    en: `"${operator}" needs ${type === 'int' ? 'an int' : 'a bool'} value here.`,
  }),
  differentTypes: (operator: string): LocalizedText => ({
    az: `"${operator}" yalnız eyni tipli iki dəyəri müqayisə edir.`,
    en: `"${operator}" only compares two values of the same type.`,
  }),
  doesNotFit: {
    az: 'bu ədəd int tipinə sığmır.',
    en: 'this number does not fit in an int.',
  },
  divisionByZero: {
    az: 'sıfıra bölmək olmaz.',
    en: "you can't divide by zero.",
  },
}
