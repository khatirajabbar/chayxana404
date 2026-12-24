import { Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const table = 236

function Words({ x, y, size = 18, children }: { x: number; y: number; size?: number; children: string }) {
  return (
    <text x={x} y={y} className="scenery-text" style={{ fontSize: size }}>
      {children}
    </text>
  )
}

// ---- the opening scene ----

// The letter that says nothing. In the last shot its writer is found.
export function LetterProps({ shot }: { shot: number }) {
  return (
    <g className="scenery-line">
      <path d="M-46 492 v-56 h92 v56 Z" fill="#fff8e7" />
      <path d="M-46 436 L0 470 L46 436" fill="none" />
      <circle cx="0" cy="468" r="9" fill={thingColors[shot === 4 ? 'teal' : 'red']} />
    </g>
  )
}

// ---- part 1: an email ----

export const NoSubject = () => (
  <>
    <Note x={130} y={170} lines={['to: lale', 'subject:']} color="pink" />
    <Sign x={270} y={table} ok={false} />
  </>
)

export const ClearSubject = () => (
  <>
    <Note x={130} y={170} lines={['to: lale', 'subject: order 12']} color="yellow" />
    <Sign x={290} y={table} ok />
  </>
)

export const WholeLetter = () => (
  <>
    <Note x={130} y={table} lines={['subject: order 12', 'hi', '1 request', 'thank you', 'kamran']} color="yellow" />
    <Sign x={290} y={table} ok />
  </>
)

export const FourRequests = () => (
  <>
    <Note x={90} y={110} lines={['1. tea?']} color="yellow" />
    <Note x={230} y={110} lines={['2. door?']} color="pink" />
    <Note x={90} y={table} lines={['3. hours?']} color="pink" />
    <Note x={230} y={table} lines={['4. hat?']} color="pink" />
    <Sign x={90} y={58} scale={0.9} ok />
  </>
)

// ---- part 2: passwords ----

function Lock({ x, y, open, color }: { x: number; y: number; open: boolean; color: ThingColor }) {
  return (
    <g transform={`translate(${x} ${y})`} className="scenery-line">
      <path d={open ? 'M-20 -50 v-24 a20 20 0 0 1 40 0 v4' : 'M-20 -50 v-14 a20 20 0 0 1 40 0 v14'} fill="none" />
      <path d="M-34 0 v-52 h68 v52 Z" fill={thingColors[color]} />
      <circle cx="0" cy="-30" r="6" />
      <path d="M0 -28 v14" />
    </g>
  )
}

export const ShortPassword = () => (
  <>
    <Note x={170} y={100} lines={['tea123']} color="pink" />
    <Lock x={170} y={table} open color="pink" />
  </>
)

export const LongPassword = () => (
  <>
    <Note x={170} y={110} lines={['wet-nine-violin-', 'cloud-bus']} color="teal" />
    <Lock x={170} y={table} open={false} color="teal" />
  </>
)

export const SamePassword = () => (
  <>
    <Note x={170} y={84} lines={['tea123']} color="pink" />
    {['email', 'bank', 'cinema'].map((name, index) => (
      <g key={name}>
        <Lock x={60 + index * 110} y={206} open color="pink" />
        <Note x={60 + index * 110} y={table + 4} scale={0.95} lines={[name]} />
      </g>
    ))}
  </>
)

export const SecondFactor = () => (
  <>
    <Note x={96} y={110} lines={['tea123 ✓']} color="pink" />
    <Lock x={96} y={table} open={false} color="teal" />
    <g className="scenery-line">
      <path d="M210 70 h96 q8 0 8 8 v150 q0 8 -8 8 h-96 q-8 0 -8 -8 v-150 q0 -8 8 -8 Z" fill={thingColors.purple} />
      <path d="M212 88 h92 v118 h-92 Z" fill="#fff" />
    </g>
    <Words x={222} y={156} size={24}>40 71</Words>
  </>
)

// ---- parts 3 and 4: folders, and where you are ----

type Row = { name: string; depth: number; file?: boolean }

const teaHouse: Row[] = [
  { name: 'tea-house', depth: 0 },
  { name: 'order.txt', depth: 1, file: true },
  { name: 'menu', depth: 1 },
  { name: 'drinks.txt', depth: 2, file: true },
]

// The folders as a tree. The red pin is where you are, and the yellow line is what you want.
function Folders({ rows, you, wanted }: { rows: Row[]; you?: string; wanted?: string }) {
  const height = 54
  const top = table - rows.length * height
  return (
    <>
      {rows.map(({ name, depth, file }, index) => {
        const x = 44 + depth * 46
        const y = top + index * height
        // The line starts at the folder this one is in. It is longer when another row is between them.
        const isUnderItsFolder = rows[index - 1]?.depth === depth - 1
        return (
          <g key={name}>
            {name === wanted && (
              <path d={`M${x - 8} ${y + 2} h${name.length * 12 + 60} v46 h${-(name.length * 12 + 60)} Z`} fill={thingColors.yellow} />
            )}
            <g className="scenery-line">
              {depth > 0 && <path d={isUnderItsFolder ? `M${x - 26} ${y - 8} v34 h16` : `M${x - 26} ${y - 28} v54 h16`} fill="none" />}
              {file ? (
                <path d={`M${x + 4} ${y + 8} h16 l10 10 v24 h-26 Z`} fill="#fff" />
              ) : (
                <path d={`M${x} ${y + 42} v-32 h14 l5 6 h19 v26 Z`} fill={thingColors.orange} />
              )}
              {name === you && (
                <path d={`M${x + name.length * 12 + 72} ${y + 44} q-18 -18 -18 -28 a18 18 0 0 1 36 0 q0 10 -18 28 Z`} fill={thingColors.red} />
              )}
            </g>
            <Words x={x + 46} y={y + 33} size={20}>{name}</Words>
          </g>
        )
      })}
    </>
  )
}

export const SameFolder = () => <Folders rows={teaHouse} you="tea-house" wanted="order.txt" />
export const FolderInside = () => <Folders rows={teaHouse} you="tea-house" wanted="drinks.txt" />
export const OneUp = () => <Folders rows={teaHouse} you="menu" wanted="order.txt" />

export const FromTheTop = () => (
  <Folders
    rows={[
      { name: '/', depth: 0 },
      { name: 'home/noxud', depth: 1 },
      { name: 'tea-house', depth: 2 },
      { name: 'order.txt', depth: 3, file: true },
    ]}
    wanted="order.txt"
  />
)

const start: Row[] = teaHouse.slice(0, 2)
const withMenu: Row[] = [...start, { name: 'menu', depth: 1 }]

export const WhereAmI = () => <Folders rows={start} you="tea-house" />
export const NewFolder = () => <Folders rows={withMenu} you="tea-house" wanted="menu" />
export const WentIn = () => <Folders rows={withMenu} you="menu" />
export const NoKitchen = () => (
  <>
    <Folders rows={withMenu} you="tea-house" />
    <Sign x={290} y={76} ok={false} />
  </>
)

// ---- part 5: a laptop that answers ----

function Laptop({ lines, color }: { lines: string[]; color: ThingColor }) {
  return (
    <>
      <g className="scenery-line">
        <path d="M36 40 q0 -10 10 -10 h248 q10 0 10 10 v154 h-268 Z" fill="var(--wood)" />
        <path d="M50 46 h240 v134 h-240 Z" fill={thingColors[color]} />
        <path d="M12 200 h316 l-14 34 h-288 Z" fill="var(--wood-light)" />
      </g>
      {lines.map((line, index) => (
        <Words key={line} x={64} y={86 + index * 36} size={20}>{line}</Words>
      ))}
    </>
  )
}

export const FoundSdk = () => <Laptop color="teal" lines={['dotnet --version', '10.0.102']} />
export const Typo = () => <Laptop color="yellow" lines={['dotnte ?', 'dotnet ✓']} />
export const NotInstalled = () => <Laptop color="pink" lines={['dotnet --version', 'not found']} />
export const FirstProgram = () => <Laptop color="teal" lines={['hello.cs', 'hello']} />
