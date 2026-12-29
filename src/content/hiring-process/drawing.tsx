import type { ReactNode } from 'react'
import { thingColors, type ThingColor } from '../../scenery/Thing'
import { Box, Words } from '../aspnet-core-fundamentals/drawing'

// Small helpers for the pictures of this topic.

// A sheet of paper with a name on top and a few lines. `marks` puts ✓ or ✗ in front of each line.
type PageProps = { name: string; color: ThingColor; lines: string[]; marks?: boolean[]; x?: number; y?: number; width?: number; step?: number; children?: ReactNode }

export const Page = ({ name, color, lines, marks, x = 32, y = 14, width = 286, step = 34, children }: PageProps) => (
  <>
    <Box x={x} y={y} width={width} height={46 + lines.length * step} fill="#fff8e7" />
    <Box x={x} y={y} width={width} height={34} fill={thingColors[color]} />
    <Words x={x + width / 2} y={y + 24}>{name}</Words>
    {lines.map((line, index) => (
      <g key={index}>
        {marks && <Words x={x + 22} y={y + 62 + index * step} size={22}>{marks[index] ? '✓' : '✗'}</Words>}
        <Words x={x + (marks ? 42 : 16)} y={y + 62 + index * step} size={19} middle={false}>{line}</Words>
      </g>
    ))}
    {children}
  </>
)

// What somebody says. The little tail points down, to the left or to the right.
export const Bubble = ({ x, y, text, color = 'cream', tail = 'left' }: { x: number; y: number; text: string; color?: ThingColor; tail?: 'left' | 'right' }) => {
  const half = text.length * 5.6 + 14
  const side = tail === 'left' ? -1 : 1
  return (
    <>
      <path
        className="scenery-line"
        d={`M${x - half} ${y - 36} H${x + half} V${y} H${x - half} Z M${x + side * 8} ${y} l${side * 14} 14 l0 -14`}
        fill={thingColors[color]}
      />
      <Words x={x} y={y - 11} size={19}>{text}</Words>
    </>
  )
}

// A box with a word in it, for example a step of a path.
export const Tag = ({ x, y, text, color = 'cream', width }: { x: number; y: number; text: string; color?: ThingColor; width?: number }) => {
  const wide = width ?? text.length * 11 + 24
  return (
    <>
      <Box x={x - wide / 2} y={y - 38} width={wide} height={38} fill={thingColors[color]} />
      <Words x={x} y={y - 12} size={19}>{text}</Words>
    </>
  )
}
