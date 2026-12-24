import { afterEach, expect, test, vi } from 'vitest'
import { readValue, writeValue } from './storage'

afterEach(() => {
  vi.unstubAllGlobals()
  localStorage.clear()
})

test('reads back what it wrote', () => {
  writeValue('locale', 'en')
  expect(readValue('locale')).toBe('en')
})

test('gives null when nothing is saved', () => {
  expect(readValue('locale')).toBeNull()
})

test('does not crash when the browser refuses to save', () => {
  const refuse = () => {
    throw new Error('storage is blocked')
  }
  vi.stubGlobal('localStorage', { getItem: refuse, setItem: refuse, clear: () => {} })

  expect(() => writeValue('locale', 'en')).not.toThrow()
  expect(readValue('locale')).toBeNull()
})
