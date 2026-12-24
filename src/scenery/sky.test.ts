import { expect, test } from 'vitest'
import { getTimeOfDay, getWeather } from './sky'

test.each([
  [4, 'night'],
  [5, 'morning'],
  [10, 'day'],
  [17, 'evening'],
  [20, 'night'],
])('at %i:00 it is %s', (hour, timeOfDay) => {
  expect(getTimeOfDay(new Date(2026, 0, 1, hour))).toBe(timeOfDay)
})

test('the weather is the same all day and changes the next day', () => {
  const morning = getWeather(new Date(2026, 0, 1, 8))
  expect(getWeather(new Date(2026, 0, 1, 22))).toBe(morning)
  expect(getWeather(new Date(2026, 0, 2, 8))).not.toBe(morning)
})
