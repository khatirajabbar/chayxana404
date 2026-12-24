import { useLocale } from '../../../locale'
import { Arrow, Crate, Jar, Note, Sign } from '../../../scenery/props'

const table = 236

// ---- the opening scene: two jars, and noxud pours one into the other ----

export function OpeningProps({ shot }: { shot: number }) {
  const { locale } = useLocale()
  const salt = locale === 'az' ? 'duz' : 'salt'
  const sugar = locale === 'az' ? 'qənd' : 'sugar'
  const isPoured = shot >= 1
  return (
    <>
      <Jar x={-40} y={494} scale={0.72} name={sugar} value={salt} color="pink" />
      <Jar x={40} y={494} scale={0.72} name={salt} value={isPoured ? salt : sugar} color="teal" />
    </>
  )
}

// ---- part 1: a place with a name ----

export const NewJar = () => (
  <>
    <Note x={70} y={150} lines={['5']} color="teal" />
    <Arrow from={[96, 136]} to={[180, 168]} />
    <Jar x={240} y={table} name="tea" value="5" />
  </>
)

export const NewValue = () => (
  <>
    <Note x={70} y={150} lines={['8']} color="teal" />
    <Arrow from={[96, 136]} to={[180, 168]} />
    <Jar x={240} y={table} name="tea" value="8" oldValue="5" />
  </>
)

export const EmptyJar = () => (
  <>
    <Jar x={240} y={table} name="tea" value="" />
    <Sign x={110} y={table} ok={false} />
  </>
)

// ---- part 2: the type says what fits ----

// The type of a jar is written on a tag above it.
const Typed = ({ type, name, value }: { type: string; name: string; value: string }) => (
  <>
    <Note x={80} y={210} lines={[type]} color="orange" />
    <Arrow from={[132, 190]} to={[172, 190]} />
    <Jar x={246} y={table} name={name} value={value} />
  </>
)

export const WholeNumber = () => <Typed type="int" name="guests" value="7" />
export const Fraction = () => <Typed type="double" name="weight" value="2.5" />
export const Text = () => <Typed type="string" name="code" value={'"0404"'} />
export const YesNo = () => <Typed type="bool" name="open" value="true" />

// ---- part 3: the type decides what an operation does ----

const Operation = ({ left, sign, right, result }: { left: string; sign: string; right: string; result: string }) => (
  <>
    <Crate x={46} y={200}>{left}</Crate>
    <Note x={114} y={192} lines={[sign]} />
    <Crate x={182} y={200}>{right}</Crate>
    <Arrow from={[222, 171]} to={[254, 171]} />
    <Crate x={300} y={200} color="yellow">{result}</Crate>
  </>
)

export const NumbersAdded = () => <Operation left="5" sign="+" right="3" result="8" />
export const TextsJoined = () => <Operation left='"5"' sign="+" right='"3"' result='"53"' />
export const HalfLost = () => <Operation left="7" sign="/" right="2" result="3" />
export const HalfKept = () => <Operation left="7.0" sign="/" right="2" result="3.5" />

// ---- part 4: a trace table ----

// One row for every line that puts in a value. An empty cell means: this variable does not exist yet.
function TraceTable({ names, rows }: { names: string[]; rows: string[][] }) {
  const width = 88
  const height = 32
  const left = 170 - (30 + names.length * width) / 2
  return (
    <g className="scenery-line scenery-line-thin">
      <path d={`M${left + 30} 60 h${names.length * width} v${height} h${-names.length * width} Z`} fill="#ffc928" />
      <path d={`M${left} ${60 + height} h${30 + names.length * width} v${rows.length * height} h${-30 - names.length * width} Z`} fill="#fff" />
      {names.map((name, column) => (
        <g key={name}>
          <path d={`M${left + 30 + column * width} 60 v${height * (rows.length + 1)}`} />
          <text x={left + 74 + column * width} y={82} textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>
            {name}
          </text>
        </g>
      ))}
      {rows.map((cells, row) => (
        <g key={row}>
          {row > 0 && <path d={`M${left} ${60 + height * (row + 1)} h${30 + names.length * width}`} />}
          {[String(row + 1), ...cells].map((text, column) => (
            <text
              key={column}
              x={column === 0 ? left + 15 : left + 74 + (column - 1) * width}
              y={82 + height * (row + 1)}
              textAnchor="middle"
              className="scenery-text"
              opacity={column === 0 ? 0.6 : 1}
              style={{ fontSize: column === 0 ? 17 : 19 }}
            >
              {text}
            </text>
          ))}
        </g>
      ))}
    </g>
  )
}

export const ChangedLater = () => <TraceTable names={['tea', 'sugar']} rows={[['5', ''], ['5', '10'], ['8', '10']]} />
export const ChangedBefore = () => <TraceTable names={['tea', 'sugar']} rows={[['5', ''], ['8', ''], ['8', '16']]} />
export const FromItself = () => <TraceTable names={['tea']} rows={[['5'], ['6'], ['12']]} />

// ---- part 5: swapping two values ----

export const SwapLost = () => (
  <>
    <Jar x={70} y={table} name="jarA" value="7" oldValue="3" />
    <Arrow from={[196, 196]} to={[128, 196]} />
    <Jar x={250} y={table} name="jarB" value="7" />
    <Note x={160} y={164} lines={['7']} color="teal" />
  </>
)

// Three jars and three pours. The numbers say which pour comes first.
function ThreeJars({ temp, jarB, first, second }: { temp: string; jarB: string; first: string; second: string }) {
  return (
    <>
      <Jar x={52} y={table} name="jarA" value="7" oldValue="3" />
      <Jar x={288} y={table} name="jarB" value={jarB} oldValue="7" />
      <Jar x={170} y={table - 74} name="temp" value={temp} color="orange" />
      <Arrow from={[60, 126]} to={[122, 104]} />
      <Arrow from={[238, 204]} to={[102, 204]} />
      <Arrow from={[218, 104]} to={[280, 126]} />
      <Order x={78} y={100}>{first}</Order>
      <Order x={170} y={192}>{second}</Order>
      <Order x={262} y={100}>3</Order>
    </>
  )
}

const Order = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: 20 }}>
    {children}
  </text>
)

export const SwapWithThird = () => <ThreeJars temp="3" jarB="3" first="1" second="2" />
export const SwapTooLate = () => <ThreeJars temp="7" jarB="7" first="2" second="1" />
