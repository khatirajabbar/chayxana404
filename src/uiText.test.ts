import { expect, test } from 'vitest'
import { uiText } from './uiText'

test('all interface text is filled in and typed in lowercase', () => {
  for (const text of Object.values(uiText)) {
    expect(text.az).not.toBe('')
    expect(text.en).not.toBe('')
    // 'az' matters here: in Azerbaijani the small form of I is ı, not i.
    expect(text.az).toBe(text.az.toLocaleLowerCase('az'))
    expect(text.en).toBe(text.en.toLocaleLowerCase('en'))
  }
})
