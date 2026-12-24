import type { ReactNode } from 'react'
import { Arrow, Crate, Jar, Note, Sign } from '../../../scenery/props'
import type { ThingColor } from '../../../scenery/Thing'
import { TeaGlass } from '../../../scenery/TeaGlass'

// ---- the opening scene: three glasses with their numbers, and a place that does not exist ----

export function NumberedProps({ shot }: { shot: number }) {
  return (
    <>
      {[0, 1, 2].map((number) => (
        <g key={number}>
          {/* In the second shot kamran gets number 1. */}
          {(shot === 0 || number !== 1) && <TeaGlass x={-72 + number * 46} y={476} scale={0.5} />}
          <text x={-72 + number * 46} y={493} textAnchor="middle" className="scenery-text" style={{ fontSize: 17 }}>{number}</text>
        </g>
      ))}
      {shot === 5 && (
        <>
          <Sign x={66} y={478} scale={0.42} ok={false} />
          <text x={66} y={493} textAnchor="middle" className="scenery-text" style={{ fontSize: 17 }}>3</text>
        </>
      )}
    </>
  )
}

// ---- an array: boxes in a row, with their index below ----

type Box = { value: ReactNode; color?: ThingColor }

function Row({ values, x = 170, y = 150, labels = true }: { values: Box[]; x?: number; y?: number; labels?: boolean }) {
  return values.map(({ value, color = 'cream' }, index) => (
    <Crate key={index} x={x + (index - (values.length - 1) / 2) * 62} y={y} color={color} label={labels ? String(index) : undefined}>
      {value}
    </Crate>
  ))
}

const Name = ({ x = 170, y = 56, name, color = 'teal' }: { x?: number; y?: number; name: string; color?: ThingColor }) => <Note x={x} y={y} lines={[name]} color={color} />

// ---- part 1: making an array ----

export const ThreeValues = () => (
  <>
    <Name name="sugar" />
    <Row values={[{ value: 2, color: 'yellow' }, { value: 0 }, { value: 5 }]} />
    <Note x={170} y={232} lines={['Length: 3']} color="green" />
  </>
)
export const Zeros = () => (
  <>
    <Name name="sugar" />
    <Row values={[{ value: 4, color: 'yellow' }, { value: 0 }, { value: 0 }]} />
  </>
)
export const WrongType = () => (
  <>
    <Row x={110} values={[{ value: 2 }, { value: '' }]} />
    <Arrow from={[214, 121]} to={[180, 121]} />
    <Note x={272} y={142} lines={['"five"']} color="pink" />
    <Sign x={272} y={220} ok={false} />
  </>
)

// ---- part 2: the index ----

// The coat hooks, with a name on every hook.
function Hooks({ names, chosen, children }: { names: string[]; chosen?: number; children?: ReactNode }) {
  return (
    <>
      {names.map((name, index) => (
        <g key={index}>
          <Note x={62 + index * 106} y={140} lines={[name]} color={index === chosen ? 'yellow' : 'cream'} />
          <text x={62 + index * 106} y={166} textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>{index}</text>
        </g>
      ))}
      {children}
    </>
  )
}

export const FirstIsZero = () => (
  <Hooks names={['"lale"', '"samo"', '"noxud"']} chosen={0}>
    <Note x={62} y={56} lines={['hooks[0]']} color="teal" />
    <Arrow from={[62, 66]} to={[62, 90]} />
  </Hooks>
)
export const CoatChanged = () => (
  <Hooks names={['"lale"', '"dolma"', '"noxud"']} chosen={1}>
    <Note x={168} y={56} lines={['hooks[1]']} color="teal" />
    <Arrow from={[168, 66]} to={[168, 90]} />
    <Note x={168} y={228} lines={['"samo"']} color="pink" />
  </Hooks>
)
export const LastHook = () => (
  <Hooks names={['"lale"', '"samo"', '"noxud"']} chosen={2}>
    <Note x={262} y={56} lines={['hooks[^1]']} color="teal" />
    <Arrow from={[274, 66]} to={[274, 90]} />
    <Note x={274} y={228} lines={['3 - 1']} color="green" />
  </Hooks>
)
export const NoSuchHook = () => (
  <>
    <Row x={108} values={[{ value: '' }, { value: '' }, { value: '' }]} />
    <path className="scenery-line" d="M226 92 h60 v58 h-60 Z" fill="none" strokeDasharray="7 9" />
    <text x="256" y="174" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>3</text>
    <Note x={256} y={56} lines={['hooks[3]']} color="teal" />
    <Sign x={256} y={232} ok={false} />
  </>
)

// ---- part 3: walking through ----

export const WithIndex = () => (
  <>
    <Row y={96} values={[{ value: 2, color: 'yellow' }, { value: 0 }, { value: 5 }]} />
    <Arrow from={[108, 172]} to={[108, 130]} />
    <Note x={108} y={216} lines={['i: 0']} color="teal" />
    <Arrow from={[158, 195]} to={[236, 195]} />
  </>
)
export const OnlyValues = () => (
  <>
    <Row y={96} labels={false} values={[{ value: 2, color: 'yellow' }, { value: 0, color: 'yellow' }, { value: 5, color: 'yellow' }]} />
    <Arrow from={[170, 104]} to={[170, 126]} />
    <Jar x={170} y={234} name="sum" value="7" color="green" />
  </>
)
export const OneMoreEach = () => (
  <>
    <Row y={86} values={[{ value: 2 }, { value: 0 }, { value: 5 }]} />
    <Arrow from={[170, 118]} to={[170, 144]} />
    <Row y={210} values={[{ value: 3, color: 'yellow' }, { value: 1, color: 'yellow' }, { value: 6, color: 'yellow' }]} />
  </>
)

// ---- part 4: one array, two names ----

export const OneArray = () => (
  <>
    <Name x={84} name="mine" />
    <Name x={256} name="yours" />
    <Arrow from={[92, 66]} to={[126, 104]} />
    <Arrow from={[248, 66]} to={[214, 104]} />
    <Row y={176} values={[{ value: 9, color: 'pink' }, { value: 2 }, { value: 3 }]} />
  </>
)
export const TwoArrays = () => (
  <>
    <Name x={52} y={86} name="mine" />
    <Row x={222} y={96} values={[{ value: 1, color: 'yellow' }, { value: 2 }, { value: 3 }]} />
    <Name x={52} y={200} name="yours" />
    <Row x={222} y={210} values={[{ value: 9, color: 'pink' }, { value: 2 }, { value: 3 }]} />
  </>
)
export const NoFourth = () => (
  <>
    <Row x={108} values={[{ value: 1 }, { value: 2 }, { value: 3 }]} />
    <Arrow from={[284, 82]} to={[220, 118]} />
    <Crate x={300} y={78} color="pink">4</Crate>
    <Sign x={270} y={210} ok={false} />
  </>
)

// ---- part 5: ready-made tools ----

export const TypeName = () => (
  <>
    <Row y={96} values={[{ value: 2 }, { value: 0 }, { value: 5 }]} />
    <Arrow from={[170, 126]} to={[170, 156]} />
    <Note x={170} y={210} lines={['System.Int32[]']} color="pink" />
  </>
)
export const Joined = () => (
  <>
    <Row y={96} values={[{ value: 2 }, { value: 0 }, { value: 5 }]} />
    <Arrow from={[170, 126]} to={[170, 156]} />
    <Note x={170} y={210} lines={['"2, 0, 5"']} color="green" />
  </>
)
export const Sorted = () => (
  <>
    <Row y={86} values={[{ value: 2 }, { value: 0 }, { value: 5 }]} />
    <Arrow from={[170, 118]} to={[170, 144]} />
    <Row y={210} values={[{ value: 0, color: 'yellow' }, { value: 2, color: 'yellow' }, { value: 5, color: 'yellow' }]} />
  </>
)
export const WhichHook = () => (
  <>
    <Hooks names={['"lale"', '"samo"', '"noxud"']} chosen={1} />
    <Note x={100} y={228} lines={['"samo": 1']} color="green" />
    <Note x={252} y={228} lines={['"xezri": -1']} color="pink" />
  </>
)

// ---- part 6: rows and columns ----

// The numbers of the rows stand on the left, the numbers of the columns on top.
function Grid({ cells, chosen, colored = false }: { cells: number[][]; chosen?: [number, number]; colored?: boolean }) {
  const number = (key: string, x: number, y: number, text: number) => (
    <text key={key} x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>{text}</text>
  )
  return (
    <>
      {cells[0].map((_, col) => number(`col${col}`, 110 + col * 62, 32, col))}
      {cells.map((line, row) => (
        <g key={row}>
          {number(`row${row}`, 58, 76 + row * 60, row)}
          {line.map((value, col) => (
            <Crate key={col} x={110 + col * 62} y={100 + row * 60} color={colored || (chosen?.[0] === row && chosen[1] === col) ? 'yellow' : 'cream'}>{value}</Crate>
          ))}
        </g>
      ))}
    </>
  )
}

const cells = [[4, 2, 0], [1, 6, 3]]

export const RowOneColumnZero = () => (
  <>
    <Grid cells={cells} chosen={[1, 0]} />
    <Note x={170} y={230} lines={['tables[1, 0]']} color="teal" />
  </>
)
export const EveryTable = () => <Grid cells={cells} colored />
export const DifferentRows = () => (
  <>
    <Grid cells={[[4, 2], [1]]} chosen={[0, 1]} />
    <Note x={170} y={230} lines={['rooms[0][1]']} color="teal" />
  </>
)
