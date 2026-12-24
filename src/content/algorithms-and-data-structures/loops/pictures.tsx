import type { ReactNode } from 'react'
import { Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'

const table = 236

// ---- the opening scene: noxud washes five glasses, and then goes on washing ----

const CleanGlass = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y}) scale(0.72)`} className="scenery-line">
    <path d="M-15 -52 C-13 -36 -9 -34 -10 -28 C-20 -18 -16 -4 0 -4 C16 -4 20 -18 10 -28 C9 -34 13 -36 15 -52 Z" fill="#fff" fillOpacity="0.75" />
    <path d="M24 -58 v14 M17 -51 h14" strokeWidth="4" />
  </g>
)

const Foam = ({ x, y }: { x: number; y: number }) => (
  <g className="scenery-line scenery-line-thin" fill="#fff">
    <circle cx={x - 16} cy={y - 10} r="11" />
    <circle cx={x + 15} cy={y - 9} r="10" />
    <circle cx={x} cy={y - 16} r="14" />
    <circle cx={x + 4} cy={y - 38} r="6" />
  </g>
)

export function OpeningProps({ shot }: { shot: number }) {
  const clean = [0, 1, 1, 5, 5][shot]
  return [0, 1, 2, 3, 4].map((glass) => {
    const x = -76 + glass * 38
    if (shot === 4) return <Foam key={glass} x={x} y={492} />
    return glass < clean ? <CleanGlass key={glass} x={x} y={492} /> : <TeaGlass key={glass} x={x} y={492} scale={0.72} />
  })
}

// ---- small drawings only this lesson needs ----

// The loop as a wheel, with the number of rounds in the middle.
const Wheel = ({ rounds }: { rounds: string }) => (
  <g className="scenery-line">
    <circle cx="62" cy="92" r="46" fill="#fff8e7" />
    <path d="M62 46 A46 46 0 1 1 22 69" fill="none" stroke="#d8432f" strokeWidth="9" />
    <path d="M12 82 L20 60 L38 74 Z" fill="#d8432f" />
    <text x="62" y="101" textAnchor="middle" className="scenery-text" style={{ fontSize: 26 }}>
      {rounds}
    </text>
  </g>
)

function Cell({ x, y, color = '#ffc928', children }: { x: number; y: number; color?: string; children: ReactNode }) {
  return (
    <g className="scenery-line scenery-line-thin">
      <path d={`M${x - 20} ${y - 20} h40 v40 h-40 Z`} fill={color} />
      <text x={x} y={y + 7} textAnchor="middle" className="scenery-text" style={{ fontSize: 20 }}>
        {children}
      </text>
    </g>
  )
}

// One yellow cell for every round, and a cross where the condition says no.
function Rounds({ condition, name, values, ends = true }: { condition: string; name: string; values: number[]; ends?: boolean }) {
  return (
    <>
      <Wheel rounds={ends ? `x${values.length}` : 'x...'} />
      <Note x={222} y={112} lines={[condition]} color="teal" scale={1.1} />
      <text x="16" y="172" className="scenery-text" style={{ fontSize: 18 }}>
        {name}
      </text>
      {values.map((value, round) => (
        <Cell key={round} x={36 + round * 46} y={206}>
          {value}
        </Cell>
      ))}
      {ends ? (
        <Sign x={36 + values.length * 46} y={table - 4} scale={0.8} ok={false} />
      ) : (
        <text x={18 + values.length * 46} y="212" className="scenery-text" style={{ fontSize: 26 }}>
          ...
        </text>
      )}
    </>
  )
}

// ---- part 1: while ----

export const ThreeDirty = () => <Rounds condition="dirty > 0" name="dirty" values={[3, 2, 1]} />
export const OneDirty = () => <Rounds condition="dirty > 0" name="dirty" values={[1]} />
export const NoneDirty = () => <Rounds condition="dirty > 0" name="dirty" values={[]} />

// ---- part 2: for ----

export const OneToThree = () => <Rounds condition="i <= 3" name="i" values={[1, 2, 3]} />
export const OneToTwo = () => <Rounds condition="i < 3" name="i" values={[1, 2]} />
export const ZeroToTwo = () => <Rounds condition="i < 3" name="i" values={[0, 1, 2]} />
export const CountDown = () => <Rounds condition="i > 0" name="i" values={[3, 2, 1]} />

// ---- part 3: collecting an answer ----

// Two rows: the counter, and the total after every round.
function Totals({ totals, printed }: { totals: number[]; printed: 'last' | 'all' }) {
  return (
    <>
      {[['i', 72], ['total', 152]].map(([name, y]) => (
        <text key={name} x="14" y={y} className="scenery-text" style={{ fontSize: 20 }}>
          {name}
        </text>
      ))}
      {totals.map((total, round) => {
        const x = 118 + round * 60
        const isPrinted = printed === 'all' || round === totals.length - 1
        return (
          <g key={round}>
            <Cell x={x} y={65} color="#fff">
              {round + 1}
            </Cell>
            <path d={`M${x} 90 V116 m-7 -8 l7 8 l7 -8`} fill="none" className="scenery-line scenery-line-thin" />
            <Cell x={x} y={145} color={isPrinted ? '#ffc928' : '#fff'}>
              {total}
            </Cell>
            {isPrinted && <path d={`M${x - 18} 196 h36 v22 l-6 -5 l-6 5 l-6 -5 l-6 5 l-6 -5 l-6 5 Z`} fill="#fff" className="scenery-line scenery-line-thin" />}
          </g>
        )
      })}
    </>
  )
}

export const PrintedAfter = () => <Totals totals={[1, 3, 6, 10]} printed="last" />
export const PrintedInside = () => <Totals totals={[1, 3, 6, 10]} printed="all" />
export const EmptiedEveryTime = () => <Totals totals={[1, 2, 3, 4]} printed="last" />

// ---- part 4: a loop that has to end ----

export const NothingChanges = () => <Rounds condition="sugar > 0" name="sugar" values={[5, 5, 5, 5, 5]} ends={false} />
export const JumpsOverZero = () => <Rounds condition="sugar != 0" name="sugar" values={[5, 3, 1, -1, -3]} ends={false} />
export const StopsInTime = () => <Rounds condition="sugar > 0" name="sugar" values={[5, 3, 1]} />

// ---- part 5: a loop inside a loop ----

// A row for every table, and a cell for every tea.
function Tables({ rows }: { rows: number[] }) {
  const top = 128 - ((rows.length - 1) * 56) / 2
  return (
    <>
      {rows.map((teas, row) => (
        <g key={row}>
          <Note x={52} y={top + row * 56 + 21} lines={[String(row + 1)]} color="teal" scale={1.1} />
          {Array.from({ length: teas }, (_, tea) => (
            <Cell key={tea} x={124 + tea * 56} y={top + row * 56}>
              {(row + 1) * 10 + tea + 1}
            </Cell>
          ))}
        </g>
      ))}
    </>
  )
}

export const TwoTables = () => <Tables rows={[3, 3]} />
export const Stairs = () => <Tables rows={[1, 2, 3]} />
export const TenTables = () => (
  <>
    {Array.from({ length: 30 }, (_, tea) => (
      <TeaGlass key={tea} x={38 + (tea % 10) * 29} y={92 + Math.floor(tea / 10) * 42} scale={0.6} />
    ))}
    <Note x={170} y={228} lines={['10 * 3 = 30']} color="yellow" />
  </>
)
