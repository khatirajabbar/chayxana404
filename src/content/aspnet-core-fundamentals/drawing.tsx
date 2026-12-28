import type { ReactNode } from 'react'

// Small helpers for the pictures of this topic.

type WordsProps = { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }

export const Words = ({ x, y, size = 18, middle = true, children }: WordsProps) => (
  <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size }}>{children}</text>
)

type BoxProps = { x: number; y: number; width: number; height: number; fill: string; dashed?: boolean }

export const Box = ({ x, y, width, height, fill, dashed }: BoxProps) => (
  <path className="scenery-line" d={`M${x} ${y} h${width} v${height} h${-width} Z`} fill={fill} strokeDasharray={dashed ? '7 9' : undefined} />
)

// The left edge of a picture is cut off on a phone, so wide pictures move a little to the right.
export const Wide = ({ children }: { children: ReactNode }) => <g transform="translate(14 0) scale(0.955)">{children}</g>
