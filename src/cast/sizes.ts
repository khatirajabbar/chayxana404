import type { CharacterName } from './mood'

// All characters live in one world. Drawn with these widths and heights, they have their real sizes next to each other.
// `floor` is how far down from the top of the box the feet stand, in the same units.
// Actor.tsx uses them to put someone on a floor line.
// `middle` is how far from the left side of the box the middle of the body is.
export type Size = { viewBox: string; width: number; height: number; floor: number; middle: number }

// In every drawing the feet stand at this y.
const FEET = 292
// And the middle of the body is always at this x.
const MIDDLE = 100

function size(left: number, top: number, width: number, height: number, scale = 1): Size {
  return {
    viewBox: `${left} ${top} ${width} ${height}`,
    width: width * scale,
    height: height * scale,
    floor: (FEET - top) * scale,
    middle: (MIDDLE - left) * scale,
  }
}

export const sizes: Record<CharacterName, Size> = {
  lale: size(-54, -54, 312, 364),
  nergiz: size(-52, -50, 304, 360),
  kamran: size(-46, -32, 292, 342),
  xezri: size(-46, -72, 350, 382),
  samo: size(-34, -10, 264, 320, 1.05),
  dolma: size(-52, 70, 326, 242),
  noxud: size(-60, 16, 312, 298, 0.68),
}
