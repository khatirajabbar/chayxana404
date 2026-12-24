import { expect, test } from 'vitest'
import { uiText } from './uiText'

test('all interface text is filled in and typed in lowercase', () => {
  for (const text of Object.values(uiText)) {
    expect(text.az).not.toBe('')
    expect(text.en).not.toBe('')
    // C# is a name, so it keeps its capital letter.
    const az = text.az.replace('C#', '')
    const en = text.en.replace('C#', '')
    // 'az' matters here: in Azerbaijani the small form of I is ı, not i.
    expect(az).toBe(az.toLocaleLowerCase('az'))
    expect(en).toBe(en.toLocaleLowerCase('en'))
  }
})
