import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors } from '../../../scenery/Thing'

const Words = ({ x, y, size = 20, middle = true, color, children }: { x: number; y: number; size?: number; middle?: boolean; color?: string; children: ReactNode }) => (
  <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size, fill: color }}>{children}</text>
)

const Box = ({ x, y, width, height, fill, dashed = false }: { x: number; y: number; width: number; height: number; fill: string; dashed?: boolean }) => (
  <path className="scenery-line" d={`M${x} ${y} h${width} v${height} h${-width} Z`} fill={fill} strokeDasharray={dashed ? '6 8' : undefined} />
)

// ---- the opening scene: a menu that nobody can read ----

export function MenuProps({ shot }: { shot: number }) {
  const color = shot < 4 ? '#f7ecd2' : '#2b1a12'
  return (
    <>
      <Box x={-54} y={396} width={108} height={97} fill="#fff8e7" />
      <Words x={0} y={426} size={22} color={color}>menu</Words>
      <Words x={0} y={454} color={color}>tea 2</Words>
      <Words x={0} y={480} color={color}>cake 5</Words>
    </>
  )
}

// ---- part 1: buttons that say what they do ----

const Paper = () => <Box x={40} y={16} width={260} height={212} fill="#fff8e7" />

export const OkOrCancel = () => (
  <>
    <Paper />
    <Words x={170} y={62} size={22}>cancel?</Words>
    <Box x={58} y={96} width={104} height={52} fill={thingColors.yellow} />
    <Words x={110} y={129}>ok</Words>
    <Box x={176} y={96} width={108} height={52} fill={thingColors.yellow} />
    <Words x={230} y={129}>cancel</Words>
    <Words x={170} y={204} size={38}>?</Words>
  </>
)
export const ClearButtons = () => (
  <>
    <Paper />
    <Words x={170} y={56} size={22}>cancel?</Words>
    <Box x={66} y={78} width={208} height={56} fill={thingColors.pink} />
    <Words x={170} y={113}>cancel the order</Words>
    <Box x={66} y={152} width={208} height={56} fill={thingColors.green} />
    <Words x={170} y={187}>keep the order</Words>
  </>
)
export const Saved = () => (
  <>
    <Paper />
    <Sign x={170} y={78} ok />
    <Words x={170} y={116} size={23}>saved: 2 teas</Words>
    <TeaGlass x={130} y={214} scale={1.2} />
    <TeaGlass x={210} y={214} scale={1.2} />
  </>
)

// ---- part 2: the same words in four colours ----

function Board({ color, back = '#ffffff', ok }: { color: string; back?: string; ok: boolean }) {
  return (
    <>
      <Box x={40} y={24} width={260} height={122} fill={back} />
      <Words x={170} y={80} size={27} color={color}>tea is ready</Words>
      <Words x={170} y={122} size={24} color={color}>2 manat</Words>
      <Sign x={170} y={228} ok={ok} />
    </>
  )
}
export const Pale = () => <Board color="#aaaaaa" ok={false} />
export const Almost = () => <Board color="#777777" ok={false} />
export const Enough = () => <Board color="#767676" ok />
export const OnDark = () => <Board color="#ffd700" back="#333333" ok />

// ---- part 3: not with colour alone ----

function Field({ children }: { children?: ReactNode }) {
  return (
    <>
      <Paper />
      <Words x={62} y={56} middle={false}>glasses</Words>
      <path d="M62 72 H278 V124 H62 Z" fill="#fff" stroke={thingColors.red} strokeWidth="7" />
      <Words x={78} y={106} size={24} middle={false}>20</Words>
      {children}
    </>
  )
}
export const OnlyRed = () => <Field><Words x={170} y={190} size={38}>?</Words></Field>
export const RedAndWords = () => (
  <Field>
    <Box x={62} y={148} width={216} height={56} fill={thingColors.yellow} />
    <Words x={170} y={183}>write 1 to 6</Words>
  </Field>
)
export const LostLink = () => (
  <>
    <Paper />
    <path className="scenery-line" d="M62 56 H278 M62 86 H118 M218 86 H278 M62 116 H250" strokeWidth="4" opacity="0.4" />
    <Words x={168} y={93} color="#8b0000">menu</Words>
    <Arrow from={[168, 188]} to={[168, 128]} />
    <Words x={168} y={216}>link ?</Words>
  </>
)

// ---- part 4: the way of the Tab key ----

const stops = ['menu', 'name', 'order']
function Stops({ numbers, ring }: { numbers: string[]; ring?: number }) {
  return stops.map((name, index) => (
    <g key={name}>
      {ring === index && <path d={`M108 ${8 + index * 78} h180 v68 h-180 Z`} fill="none" stroke={thingColors.red} strokeWidth="7" />}
      <Box x={120} y={18 + index * 78} width={156} height={48} fill={thingColors.teal} />
      <Words x={198} y={49 + index * 78} size={22}>{name}</Words>
      <Words x={66} y={52 + index * 78} size={30}>{numbers[index]}</Words>
    </g>
  ))
}
export const InOrder = () => <Stops numbers={['1', '2', '3']} />
export const NoRing = () => <Stops numbers={['?', '?', '?']} />
export const BigRing = () => <Stops numbers={['', '', 'Tab']} ring={2} />
export const Jumping = () => <Stops numbers={['3', '1', '2']} />

// ---- part 5: a name for everything ----

const CrossButton = () => (
  <>
    <Box x={112} y={28} width={116} height={92} fill={thingColors.yellow} />
    <path className="scenery-line" d="M150 54 L190 94 M190 54 L150 94" fill="none" strokeWidth="8" />
    <path className="scenery-line" d="M170 124 V158" fill="none" />
  </>
)
export const CrossOnly = () => (
  <>
    <CrossButton />
    <Note x={170} y={216} lines={['×']} color="cream" scale={1.4} />
  </>
)
export const CrossWithName = () => (
  <>
    <CrossButton />
    <Note x={170} y={216} lines={['remove tea']} color="green" scale={1.3} />
  </>
)
export const TwoDoors = () => [44, 184].map((x) => (
  <g key={x}>
    <Box x={x} y={36} width={112} height={194} fill={thingColors.teal} />
    <Words x={x + 56} y={92} size={24}>here</Words>
    <circle className="scenery-line" cx={x + 94} cy="142" r="7" fill={thingColors.yellow} />
  </g>
))
