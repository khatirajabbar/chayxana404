import type { ReactNode } from 'react'
import { useLocale } from '../../../locale'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

function Words({ x, y, size = 18, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size, whiteSpace: 'pre' }}>
      {children}
    </text>
  )
}

// ---- the opening scene: the door that was taken off ----

export function DoorProps({ shot }: { shot: number }) {
  if (shot === 0) return null
  return (
    <g className="scenery-line">
      <path d="M-62 491 V458 H62 V491 Z" fill="#6fa860" />
      <path d="M-52 483 V466 H-6 V483 Z M6 483 V466 H46 V483 Z" fill="#8fc47f" />
      <circle cx="54" cy="474" r="4" fill="#ffc928" />
    </g>
  )
}

// ---- part 1: who types, and who looks at the road ----

type Seat = 'you' | 'ai' | 'nobody'

function Seats({ driver, navigator }: { driver: Seat; navigator: Seat }) {
  const { locale } = useLocale()
  const names = { you: locale === 'az' ? 'sən' : 'you', ai: 'AI', nobody: '?' }
  const colors: Record<Seat, ThingColor> = { you: 'yellow', ai: 'teal', nobody: 'pink' }
  return (
    <>
      <Words x={84} y={50}>driver</Words>
      <Words x={254} y={50}>navigator</Words>
      {/* A keyboard. */}
      <path className="scenery-line" d="M30 70 H138 V132 H30 Z" fill="#fff" />
      <path className="scenery-line" d="M44 86 H124 M44 101 H124 M62 117 H106" fill="none" strokeDasharray="8 8" />
      {/* A map with a way on it. */}
      <path className="scenery-line" d="M200 74 L236 66 L272 74 L308 66 V126 L272 134 L236 126 L200 134 Z" fill="#cfe5c6" />
      <path className="scenery-line" d="M212 118 Q236 84 256 106 T294 82" fill="none" strokeDasharray="6 8" />
      <path className="scenery-line" d="M288 74 l12 14 M300 74 l-12 14" />
      <Note x={84} y={206} lines={[names[driver]]} color={colors[driver]} scale={1.2} />
      <Note x={254} y={206} lines={[names[navigator]]} color={colors[navigator]} scale={1.2} />
    </>
  )
}
export const YouDrive = () => <Seats driver="you" navigator="ai" />
export const AiDrives = () => <Seats driver="ai" navigator="you" />
export const NobodyLooks = () => <Seats driver="ai" navigator="nobody" />

// ---- part 2: the four pieces of a task ----

function TaskCard({ has }: { has: [boolean, boolean, boolean, boolean] }) {
  const { locale } = useLocale()
  const pieces = locale === 'az' ? ['məqsəd', 'kontekst', 'hədd', 'yoxlama'] : ['goal', 'context', 'limits', 'check']
  return (
    <>
      <path className="scenery-line" d="M66 28 H274 V236 H66 Z" fill="#fff" />
      {pieces.map((piece, index) => (
        <g key={piece}>
          <path className="scenery-line" d={`M84 ${46 + index * 47} h28 v28 h-28 Z`} fill={has[index] ? '#9ed08d' : '#f7b9ab'} />
          {has[index] && <path className="scenery-line" d={`M90 ${60 + index * 47} l7 8 l12 -16`} fill="none" />}
          <Words x={128} y={67 + index * 47} size={20} middle={false}>{piece}</Words>
        </g>
      ))}
    </>
  )
}
export const OnlyAWish = () => <TaskCard has={[false, false, false, false]} />
export const WholeTask = () => <TaskCard has={[true, true, true, true]} />
export const NoLimits = () => <TaskCard has={[true, true, false, false]} />

// ---- part 3: commit, ask, read, and go back if needed ----

const lineColors = { '-': '#f7b9ab', '+': '#b9dfab', ' ': '#fff' }

function Diff({ lines, bad }: { lines: string[]; bad?: number[] }) {
  return (
    <>
      {lines.map((line, index) => (
        <g key={line}>
          <path className="scenery-line" d={`M50 ${48 + index * 42} H230 v42 H50 Z`} fill={lineColors[line[0] as '-' | '+' | ' ']} />
          <Words x={68} y={76 + index * 42} size={20} middle={false}>{line}</Words>
        </g>
      ))}
      <Sign x={280} y={48 + lines.length * 42 - (bad ? 16 : 0)} ok={!bad} />
    </>
  )
}

export const CleanStart = () => (
  <>
    <path className="scenery-line" d="M60 130 H200" />
    <circle className="scenery-line" cx="60" cy="130" r="16" fill={thingColors.teal} />
    <circle className="scenery-line" cx="200" cy="130" r="16" fill={thingColors.yellow} />
    <Arrow from={[222, 130]} to={[262, 130]} />
    <Words x={296} y={137} size={20}>AI</Words>
    <Words x={200} y={180}>commit</Words>
    <Sign x={200} y={102} ok scale={0.9} />
  </>
)
export const OnlyWhatWeAsked = () => <Diff lines={['-tea 2', '+tea 3', ' cake 5']} />
export const MoreThanWeAsked = () => <Diff lines={['-tea 2', '-cake 5', '+tea 3', '+cake 6']} bad={[1, 3]} />
export const BackToCommit = () => (
  <>
    <path className="scenery-line" d="M80 160 H230" strokeDasharray="8 10" />
    <circle className="scenery-line" cx="80" cy="160" r="16" fill={thingColors.yellow} />
    <circle className="scenery-line" cx="230" cy="160" r="16" fill={thingColors.pink} />
    <path className="scenery-line" d="M230 134 V96 H80 V130" fill="none" />
    <path className="scenery-line" d="M71 119 L80 133 L89 119" fill="none" />
    <Words x={156} y={80} size={20}>git restore .</Words>
    <Words x={80} y={210}>commit</Words>
    <Words x={230} y={210}>AI</Words>
  </>
)

// ---- part 4: is it right? ----

export const NoSuchCommand = () => (
  <>
    <Note x={170} y={110} lines={['git undo']} color="pink" scale={1.3} />
    <Sign x={170} y={196} ok={false} scale={1.3} />
  </>
)

// What went in, what came out, and what the rule says.
function Bill({ total, result, right }: { total: string; result: string; right: string }) {
  return (
    <>
      <Note x={66} y={130} lines={[total]} scale={1.4} />
      <Arrow from={[106, 100]} to={[160, 100]} />
      <Note x={206} y={130} lines={[result]} color={result === right ? 'green' : 'pink'} scale={1.4} />
      <Sign x={290} y={128} ok={result === right} scale={1.1} />
      {result !== right && (
        <>
          <Words x={150} y={196} size={22}>≠</Words>
          <Note x={206} y={212} lines={[right]} color="green" scale={1.2} />
        </>
      )}
    </>
  )
}
export const TwelveWorks = () => <Bill total="12" result="11" right="11" />
export const TenDoesNot = () => <Bill total="10" result="10" right="9" />

// ---- part 5: what leaves your computer ----

const Cloud = () => (
  <>
    <path className="scenery-line" d="M210 206 q-30 -4 -26 -38 q-2 -26 24 -32 q2 -60 56 -58 q46 2 48 52 q22 8 20 38 q-2 36 -30 38 Z" fill="#cfe8f2" />
    <Words x={258} y={120} size={20}>AI</Words>
  </>
)

function Key({ x, y, color, faded = false }: { x: number; y: number; color: ThingColor; faded?: boolean }) {
  return (
    <g className="scenery-line" transform={`translate(${x} ${y})`} opacity={faded ? 0.5 : 1}>
      <path d="M8 -6 H52 V6 H46 V16 H36 V6 H8 Z" fill={thingColors[color]} />
      <circle cx="-6" cy="0" r="18" fill={thingColors[color]} />
      <circle cx="-10" cy="0" r="6" fill="#fff" />
    </g>
  )
}

export const KeyFliesAway = () => (
  <>
    <Cloud />
    <Key x={240} y={166} color="yellow" />
    <Arrow from={[90, 150]} to={[166, 150]} />
    <Words x={48} y={157} size={24}>?!</Words>
  </>
)
export const KeyStaysHome = () => (
  <>
    <Key x={62} y={88} color="yellow" />
    <Cloud />
    <Note x={82} y={200} lines={['key: ...']} color="cream" />
    <Arrow from={[142, 170]} to={[176, 170]} />
    <Note x={258} y={186} lines={['key: ...']} scale={0.95} />
  </>
)
export const InventedGuests = () => (
  <>
    <g opacity="0.55">
      <Note x={78} y={100} lines={['+994 ...']} color="pink" />
      <path className="scenery-line" d="M20 104 L136 54" />
    </g>
    <Cloud />
    <Note x={78} y={200} lines={['guest 1']} color="green" />
    <Arrow from={[138, 176]} to={[172, 176]} />
    <Note x={258} y={186} lines={['guest 1']} color="green" scale={0.95} />
  </>
)
export const NewKey = () => (
  <>
    <Key x={70} y={90} color="pink" faded />
    <path className="scenery-line" d="M42 114 L128 64" />
    <Arrow from={[150, 90]} to={[196, 90]} />
    <Key x={240} y={90} color="green" />
    <Sign x={250} y={196} ok scale={1.1} />
  </>
)

// ---- part 6: whose light is on? ----

function Bulb({ x, on, name }: { x: number; on: boolean; name: string }) {
  return (
    <g className="scenery-line" transform={`translate(${x} 0)`}>
      {on && <path d="M0 26 V40 M-58 50 L-46 60 M58 50 L46 60 M-72 98 H-58 M72 98 H58" />}
      <path d="M-20 142 q0 -14 -12 -24 a40 40 0 1 1 64 0 q-12 10 -12 24 Z" fill={on ? '#ffc928' : '#d9d2c7'} />
      <path d="M-18 142 H18 V162 H-18 Z" fill="#b9aa97" />
      <Note x={0} y={222} lines={[name]} color={on ? 'yellow' : 'cream'} />
    </g>
  )
}

function Bulbs({ you, ai }: { you: boolean; ai: boolean }) {
  const { locale } = useLocale()
  return (
    <>
      <Bulb x={86} on={you} name={locale === 'az' ? 'sən' : 'you'} />
      <Bulb x={254} on={ai} name="AI" />
    </>
  )
}
export const OnlyAiThinks = () => <Bulbs you={false} ai />
export const BothThink = () => <Bulbs you ai />
export const YouThink = () => <Bulbs you ai={false} />
