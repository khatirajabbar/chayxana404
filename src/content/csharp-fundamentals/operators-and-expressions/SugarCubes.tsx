const size = 16

type SugarCubesProps = {
  total: number
  // The middle of every glass.
  glasses: number[]
  // How many cubes every glass gets. The rest stays in the pile.
  perGlass: number
  // Where the table is, and how high a glass is.
  y: number
  glassHeight: number
  // The middle of the pile.
  pileX: number
  // When this is set, somebody has eaten the pile: it flies to this place and disappears.
  mouth?: { x: number; y: number }
}

// Sugar cubes that are dealt out like cards: one for every glass, then the next round.
export function SugarCubes({ total, glasses, perGlass, y, glassHeight, pileX, mouth }: SugarCubesProps) {
  const sharedOut = perGlass * glasses.length

  function placeOf(cube: number) {
    if (cube < sharedOut) {
      // On top of the glass, two next to each other in every row.
      const round = Math.floor(cube / glasses.length)
      return {
        x: glasses[cube % glasses.length] + (round % 2 === 0 ? -size / 2 : size / 2),
        y: y - glassHeight - size / 2 - Math.floor(round / 2) * size,
      }
    }
    if (mouth) return mouth
    // The pile has rows of four.
    const inPile = cube - sharedOut
    const row = Math.floor(inPile / 4)
    const inThisRow = Math.min(4, total - sharedOut - row * 4)
    return {
      x: pileX + ((inPile % 4) - (inThisRow - 1) / 2) * size,
      y: y - size / 2 - row * size,
    }
  }

  return (
    <g className="scenery-line scenery-line-thin">
      {Array.from({ length: total }, (_, cube) => {
        const place = placeOf(cube)
        const isEaten = mouth !== undefined && cube >= sharedOut
        return (
          <rect
            key={cube}
            className="sugar-cube"
            x={-size / 2}
            y={-size / 2}
            width={size}
            height={size}
            rx="3"
            fill="#fff"
            style={{
              transform: `translate(${place.x}px, ${place.y}px)`,
              opacity: isEaten ? 0 : 1,
              transitionDelay: `${cube * 60}ms`,
            }}
          />
        )
      })}
    </g>
  )
}
