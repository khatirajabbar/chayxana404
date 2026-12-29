import type { ReactNode } from 'react'
import { thingColors, type ThingColor } from '../../scenery/Thing'
import { Box, Words } from '../aspnet-core-fundamentals/drawing'

// Small helpers for the pictures of this topic.

// A paper with a coloured name on top.
type SheetProps = { x: number; y: number; width: number; height: number; name: string; color: ThingColor; children?: ReactNode }

export const Sheet = ({ x, y, width, height, name, color, children }: SheetProps) => (
  <>
    <Box x={x} y={y} width={width} height={height} fill="#fff8e7" />
    <Box x={x} y={y} width={width} height={32} fill={thingColors[color]} />
    <Words x={x + width / 2} y={y + 23}>{name}</Words>
    {children}
  </>
)

// Slabs that lie on top of each other, the last one at the bottom.
export type Slab = { text: string; color: ThingColor | 'none' }

export const Slabs = ({ slabs, x = 60, width = 220, height = 40, bottom = 234 }: { slabs: Slab[]; x?: number; width?: number; height?: number; bottom?: number }) => (
  <>
    {slabs.map(({ text, color }, index) => {
      const y = bottom - (slabs.length - index) * height
      return (
        <g key={text}>
          <Box x={x} y={y} width={width} height={height} fill={color === 'none' ? '#fff8e7' : thingColors[color]} dashed={color === 'none'} />
          <Words x={x + width / 2} y={y + height / 2 + 7}>{text}</Words>
        </g>
      )
    })}
  </>
)
