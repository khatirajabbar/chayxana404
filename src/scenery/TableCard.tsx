import { thingColors, type ThingColor } from './Thing'

// How a table of a database looks in a picture: its name on top, then the names of
// the columns, then the rows. x is the middle and y the top. An empty place is written as NULL.
type TableCardProps = {
  x: number
  y: number
  name: string
  columns: string[]
  rows?: string[][]
  color?: ThingColor
  // The column, the row (the first one is 0) or both that this picture is about.
  markedColumn?: string
  markedRow?: number
  markColor?: ThingColor
  // Something that is thrown away in this picture.
  goneColumn?: string
  goneRows?: number[]
}

const rowHeight = 28
const top = 30

// A letter is about 10 wide. If the name of the table needs more room, every column gets a bit.
function widthsOf(name: string, columns: string[], rows: string[][]) {
  const widths = columns.map((column, index) => Math.max(column.length, ...rows.map((row) => row[index].length)) * 10 + 16)
  const missing = name.length * 10.5 + 16 - widths.reduce((sum, one) => sum + one, 0)
  return widths.map((width) => width + Math.max(0, missing) / columns.length)
}

export function TableCard({ x, y, name, columns, rows = [], color = 'teal', markedColumn, markedRow, markColor = 'yellow', goneColumn, goneRows = [] }: TableCardProps) {
  const widths = widthsOf(name, columns, rows)
  const width = widths.reduce((sum, one) => sum + one, 0)
  const height = top + rowHeight * (rows.length + 1)
  const leftOf = (column: number) => widths.slice(0, column).reduce((sum, one) => sum + one, 0)

  return (
    <g className="scenery-line" transform={`translate(${x - width / 2} ${y})`}>
      <path d={`M0 0 h${width} v${height} h${-width} Z`} fill="#fff8e7" />
      <path d={`M0 0 h${width} v${top} h${-width} Z`} fill={thingColors[color]} />
      <text x={width / 2} y="21" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>{name}</text>
      {[columns, ...rows].map((cells, line) =>
        cells.map((cell, index) => {
          const row = line - 1
          const isMarked = columns[index] === markedColumn || (line > 0 && row === markedRow)
          const fill = isMarked ? thingColors[markColor] : cell === 'NULL' ? thingColors.pink : line === 0 ? '#ecdcb8' : undefined
          const isGone = columns[index] === goneColumn || goneRows.includes(row)
          return (
            <g key={`${line} ${index}`} transform={`translate(${leftOf(index)} ${top + line * rowHeight})`}>
              {fill && <path d={`M2 2 h${widths[index] - 4} v${rowHeight - 4} h${4 - widths[index]} Z`} fill={fill} stroke="none" />}
              <text x={widths[index] / 2} y="20" textAnchor="middle" className="scenery-text" style={{ fontSize: 17 }} opacity={isGone ? 0.45 : undefined}>{cell}</text>
              {isGone && <path d={`M5 14 h${widths[index] - 10}`} strokeWidth="3" />}
            </g>
          )
        }),
      )}
      <path d={`M0 ${top + rowHeight} h${width}`} strokeWidth="3" />
      {columns.slice(1).map((column, index) => (
        <path key={column} d={`M${leftOf(index + 1)} ${top} V${height}`} strokeWidth="2" />
      ))}
    </g>
  )
}
