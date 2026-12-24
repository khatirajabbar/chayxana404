import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

function Words({ x, y, size = 19, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size }}>
      {children}
    </text>
  )
}

// ---- the opening scene: the tray stays empty until the very end ----

export function TrayProps({ shot }: { shot: number }) {
  const glasses = shot < 4 ? 0 : shot === 4 ? 1 : 3
  return (
    <>
      <path className="scenery-line" d="M-112 492 q0 8 8 8 h112 q8 0 8 -8 Z" fill={thingColors.teal} />
      {[-84, -48, -12].slice(0, glasses).map((x) => <TeaGlass key={x} x={x} y={492} scale={0.7} />)}
    </>
  )
}

// ---- the screen of the guest, used by most pictures ----

function Screen({ lines, color = 'blue', y = 96 }: { lines: string[]; color?: ThingColor; y?: number }) {
  return (
    <>
      <path className="scenery-line" d={`M42 ${y} h246 v${40 + lines.length * 30} h-246 Z`} fill="#fff8e7" />
      <path className="scenery-line" d={`M42 ${y} h246 v18 h-246 Z`} fill={thingColors[color]} />
      {lines.map((line, index) => <Words key={index} x={60} y={y + 48 + index * 30} size={21} middle={false}>{line}</Words>)}
    </>
  )
}
const Pieces = ({ texts, y = 62, color = 'yellow' }: { texts: string[]; y?: number; color?: ThingColor }) => (
  <>{texts.map((text, index) => <Note key={index} x={(330 / texts.length) * (index + 0.5)} y={y} lines={[text]} color={color} />)}</>
)

// ---- part 1 ----

export const AllAtOnce = () => (
  <>
    <Pieces texts={['tea', 'is 2', 'manat.']} />
    <Arrow from={[165, 74]} to={[165, 112]} />
    <Screen lines={['tea is 2 manat.']} y={124} />
  </>
)
export const OneByOne = () => (
  <>
    <Screen lines={['tea', 'tea is 2', 'tea is 2 manat.']} y={64} />
  </>
)
export const CutWord = () => (
  <>
    <Note x={96} y={92} lines={['one ca']} color="yellow" scale={1.2} />
    <Note x={238} y={92} lines={['ke']} color="yellow" scale={1.2} />
    <path className="scenery-line" d="M174 34 V110" strokeDasharray="8 8" fill="none" />
    <Note x={165} y={204} lines={['one cake']} color="green" scale={1.3} />
    <Arrow from={[165, 116]} to={[165, 142]} />
  </>
)

// ---- part 2 ----

function Events({ marked, names = ['start', 'delta', 'delta', 'stop'] }: { marked: number[]; names?: string[] }) {
  return (
    <>
      <path className="scenery-line" d="M56 20 V226" fill="none" strokeDasharray="4 10" />
      {names.map((name, index) => (
        <g key={index}>
          <circle className="scenery-line" cx={56} cy={40 + index * 52} r={12} fill={marked.includes(index) ? thingColors.orange : '#fff8e7'} />
          <Words x={84} y={47 + index * 52} size={21} middle={false}>{name}</Words>
        </g>
      ))}
    </>
  )
}
export const RawLetter = () => <Events marked={[1, 2]} names={['message_start', 'delta: "tea "', 'delta: "is 2 "', 'message_stop']} />
export const OnlyText = () => (
  <>
    <Pieces texts={['start', 'delta', 'stop']} color="cream" />
    <Arrow from={[165, 72]} to={[165, 108]} />
    <Screen lines={['tea is 2 manat.']} y={120} />
  </>
)
export const AllNames = () => <Events marked={[2]} names={['message_start', 'block_start', 'block_delta', 'message_stop']} />
export const OtherNames = () => <Events marked={[1]} names={['response.created', 'output_text.delta', 'output_text.done', 'completed']} />

// ---- part 3 ----

export const Glued = () => (
  <>
    <Pieces texts={['tea', 'is 2', 'manat.']} />
    <Arrow from={[165, 74]} to={[165, 128]} />
    <Note x={165} y={196} lines={['tea is 2 manat.']} color="green" scale={1.25} />
  </>
)
export const CutAtTheEnd = () => (
  <>
    <Screen lines={['tea is 2 manat,', 'and with']} y={28} />
    <Note x={165} y={212} lines={['max_tokens']} color="pink" scale={1.2} />
  </>
)
export const HalfJson = () => (
  <>
    <Note x={140} y={86} lines={['{ "drink": "te']} color="pink" scale={1.1} />
    <Sign x={302} y={80} ok={false} />
    <Note x={140} y={196} lines={['{ "drink": "tea",', '  "glasses": 2 }']} color="green" scale={1.1} />
    <Sign x={302} y={188} ok />
  </>
)

// ---- part 4 ----

const StopButton = ({ pressed }: { pressed: boolean }) => (
  <g className="scenery-line">
    <circle cx={66} cy={64} r={40} fill={thingColors.cream} />
    <circle cx={66} cy={pressed ? 66 : 58} r={27} fill={thingColors.red} />
    <path d={`M56 ${pressed ? 56 : 48} h20 v20 h-20 Z`} fill="#fff8e7" />
  </g>
)
export const NobodyStops = () => (
  <>
    <StopButton pressed={false} />
    <Arrow from={[116, 64]} to={[166, 64]} />
    <Note x={232} y={70} lines={['Token']} color="green" scale={1.2} />
    <Screen lines={['one day', 'a goat', 'drank tea.']} y={112} />
  </>
)
export const Stopped = () => (
  <>
    <StopButton pressed />
    <Arrow from={[116, 64]} to={[166, 64]} />
    <Note x={232} y={86} lines={['Token']} color="green" scale={1.2} />
    <Screen lines={['one day']} y={128} />
  </>
)
export const Unheard = () => (
  <>
    <StopButton pressed />
    <path className="scenery-line" d="M116 64 h22 M166 64 h22" fill="none" />
    <Sign x={236} y={90} ok={false} />
    <Screen lines={['one day', 'a goat', 'drank tea.']} y={112} />
  </>
)

// ---- part 5 ----

export const ErrorInside = () => (
  <>
    <Screen lines={['tea is 2']} y={30} />
    <Note x={165} y={196} lines={['overloaded_error']} color="pink" scale={1.2} />
    <Arrow from={[165, 146]} to={[165, 110]} />
  </>
)
export const QuietEnd = () => (
  <>
    <Events marked={[1, 2]} names={['message_start', 'delta: "tea "', 'delta: "is 2 "', '?']} />
  </>
)
export const TooLate = () => (
  <>
    <Screen lines={['cake is free', 'today!']} color="red" y={30} />
    <Note x={130} y={206} lines={['Check']} color="yellow" scale={1.3} />
    <Sign x={246} y={212} ok={false} />
  </>
)
