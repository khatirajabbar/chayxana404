// Random numbers that depend only on the seed, so the same seed always gives the same puzzle.
// Math.random can't do that: it is different every time.
export function createRandom(seed: number) {
  // This is an old, simple recipe: multiply by one number and keep the remainder of another.
  const multiplier = 48271
  const divisor = 2147483647
  // The recipe needs a number from 1 to divisor - 1.
  let state = (Math.abs(seed) % (divisor - 1)) + 1

  // The next number, at least 0 and always less than 1.
  function next(): number {
    state = (state * multiplier) % divisor
    return state / divisor
  }

  // Seeds like 1, 2 and 3 start out almost the same. After a few rounds they don't.
  for (let round = 0; round < 5; round++) next()

  // A whole number from min to max. Both can come out.
  function between(min: number, max: number): number {
    return min + Math.floor(next() * (max - min + 1))
  }

  function pick<T>(list: readonly T[]): T {
    return list[between(0, list.length - 1)]
  }

  // A copy of the list in a random order.
  function shuffle<T>(list: readonly T[]): T[] {
    const rest = [...list]
    const result: T[] = []
    while (rest.length > 0) {
      const index = between(0, rest.length - 1)
      result.push(...rest.splice(index, 1))
    }
    return result
  }

  return { between, pick, shuffle }
}

export type Random = ReturnType<typeof createRandom>
