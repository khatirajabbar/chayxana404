import { describe, expect, test } from 'vitest'
import { parseProgress } from '../storage/progress'
import { endings, pickEnding } from './endings'
import { endingList } from './list'

const nothingSeen = parseProgress(null)
const ids = endings.map((ending) => ending.id)

test('unseen endings come first', () => {
  for (const random of [0, 0.5, 0.99]) {
    const progress = { ...nothingSeen, endings: [ids[0], ids[2]], lastEnding: ids[2] }
    expect(pickEnding(progress, () => random).id).toBe(ids[1])
  }
})

test('never the same one twice in a row', () => {
  for (const lastEnding of ids) {
    for (const random of [0, 0.3, 0.6, 0.99]) {
      expect(pickEnding({ ...nothingSeen, endings: ids, lastEnding }, () => random).id).not.toBe(lastEnding)
    }
  }
})

test('the gallery knows every ending by its real title', () => {
  expect(endingList.map(({ id, title }) => ({ id, title }))).toEqual(
    endings.map(({ id, title }) => ({ id, title })),
  )
})

describe.each(endings)('$id', ({ shots }) => {
  test('is 12 to 20 seconds long, with up to 6 shots', () => {
    const seconds = shots.reduce((sum, shot) => sum + shot.seconds, 0)
    expect(seconds).toBeGreaterThanOrEqual(12)
    expect(seconds).toBeLessThanOrEqual(20)
    expect(shots.length).toBeLessThanOrEqual(6)
  })

  test('leaves enough time to read every text', () => {
    for (const { seconds, text, textAfter = 0 } of shots) if (text) expect(seconds - textAfter).toBeGreaterThanOrEqual(1)
  })
})
