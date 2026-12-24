import { thingColors, type ThingColor } from './Thing'

// How an object or a class looks in the pictures of this topic: its name on top, then what it has,
// and under a line what it can do. x is the middle and y the top.
type ObjectCardProps = {
  x: number
  y: number
  width?: number
  title: string
  has?: string[]
  does?: string[]
  color?: ThingColor
  // The row this picture is about.
  chosen?: string
}

const rowHeight = 32

export function ObjectCard({ x, y, width = 150, title, has = [], does = [], color = 'teal', chosen }: ObjectCardProps) {
  const rows = [...has, ...does]
  const height = 36 + rows.length * rowHeight + 8
  return (
    <g className="scenery-line" transform={`translate(${x - width / 2} ${y})`}>
      <path d={`M0 0 h${width} v${height} h${-width} Z`} fill="#fff8e7" />
      <path d={`M0 0 h${width} v36 h${-width} Z`} fill={thingColors[color]} />
      <text x={width / 2} y="25" textAnchor="middle" className="scenery-text" style={{ fontSize: 19 }}>{title}</text>
      {rows.map((row, index) => (
        <g key={row} transform={`translate(0 ${40 + index * rowHeight})`}>
          {row === chosen && <path d={`M5 2 h${width - 10} v28 h${10 - width} Z`} fill={thingColors.yellow} stroke="none" />}
          <text x={width / 2} y="22" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>{row}</text>
        </g>
      ))}
      {has.length > 0 && does.length > 0 && (
        <path d={`M8 ${40 + has.length * rowHeight} h${width - 16}`} strokeWidth="3" strokeDasharray="2 8" />
      )}
    </g>
  )
}
