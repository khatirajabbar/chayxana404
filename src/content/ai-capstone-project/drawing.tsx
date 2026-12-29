import { thingColors, type ThingColor } from '../../scenery/Thing'
import { Box, Words } from '../aspnet-core-fundamentals/drawing'
import { Sheet } from '../devops-and-deployment/drawing'

// Small helpers for the pictures of this topic.

// A paper with a name and a few lines. `marks` puts ✓ or ✗ in front of each line.
type ListProps = { name: string; color: ThingColor; lines: string[]; marks?: boolean[]; x?: number; y?: number; width?: number }

export const List = ({ name, color, lines, marks, x = 32, y = 20, width = 280 }: ListProps) => (
  <Sheet x={x} y={y} width={width} height={44 + lines.length * 32} name={name} color={color}>
    {lines.map((line, index) => (
      <g key={line}>
        {marks && <Words x={x + 22} y={y + 60 + index * 32} size={22}>{marks[index] ? '✓' : '✗'}</Words>}
        <Words x={x + (marks ? 42 : 16)} y={y + 60 + index * 32} size={19} middle={false}>{line}</Words>
      </g>
    ))}
  </Sheet>
)

// What a guest calls out.
export const Shout = ({ x, y, text, color = 'cream' }: { x: number; y: number; text: string; color?: ThingColor }) => {
  const half = text.length * 5.6 + 14
  return (
    <>
      <path
        className="scenery-line"
        d={`M${x - half} ${y - 34} H${x + half} V${y} H${x - 4} L${x - 16} ${y + 14} L${x - 20} ${y} H${x - half} Z`}
        fill={thingColors[color]}
      />
      <Words x={x} y={y - 10} size={19}>{text}</Words>
    </>
  )
}

// The door of 404.
export const Door = ({ x, y, children }: { x: number; y: number; children?: string }) => (
  <>
    <Box x={x - 48} y={y - 150} width={96} height={150} fill="var(--wood-light)" />
    <Box x={x - 32} y={y - 134} width={64} height={48} fill={thingColors.teal} />
    <path className="scenery-line" d={`M${x + 32} ${y - 66} v14`} fill="none" />
    <Words x={x} y={y - 102} size={22}>{children ?? '404'}</Words>
  </>
)
