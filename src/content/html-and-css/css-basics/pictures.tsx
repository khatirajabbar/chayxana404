import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const Words = ({ x, y, size = 20, middle = true, color, children }: { x: number; y: number; size?: number; middle?: boolean; color?: string; children: ReactNode }) => (
  <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size, fill: color }}>{children}</text>
)

const Box = ({ x, y, width, height, fill, dashed = false }: { x: number; y: number; width: number; height: number; fill: string; dashed?: boolean }) => (
  <path className="scenery-line" d={`M${x} ${y} h${width} v${height} h${-width} Z`} fill={fill} strokeDasharray={dashed ? '6 8' : undefined} />
)

const red = '#a01818'
const green = '#1d6b2c'
const blue = '#1b4fa0'
const paper = '#fff8e7'

// ---- the opening scene: a sign with rules, and three glasses that follow them ----

const Glass = ({ x, fill }: { x: number; fill: string }) => (
  <path className="scenery-line" d={`M${x - 13} 452 h26 q-8 18 0 38 h-26 q8 -20 0 -38 Z`} fill={fill} />
)

const Rule = ({ y, who, color }: { y: number; who: string; color: ThingColor }) => (
  <>
    <Words x={-44} y={y} size={18} middle={false}>{who}</Words>
    <Box x={24} y={y - 15} width={20} height={18} fill={thingColors[color]} />
  </>
)

export function RulesProps({ shot }: { shot: number }) {
  const samoWins = shot > 0
  return (
    <>
      <Box x={-54} y={352} width={108} height={86} fill={paper} />
      <Rule y={376} who="all" color="red" />
      {samoWins && <Rule y={402} who="samo" color="green" />}
      {shot > 1 && <Rule y={428} who="all!!" color="red" />}
      <Glass x={-36} fill={thingColors.red} />
      <Glass x={0} fill={samoWins ? thingColors.green : thingColors.red} />
      <Glass x={36} fill={thingColors.red} />
    </>
  )
}

// ---- part 1: who a rule is for ----

type Row = { text: string; color?: string; tag?: string }

function Menu({ rows }: { rows: Row[] }) {
  return (
    <>
      <Box x={40} y={14} width={260} height={214} fill={paper} />
      {rows.map(({ text, color, tag }, index) => (
        <g key={index}>
          <Words x={62} y={62 + index * 66} size={28} middle={false} color={color}>{text}</Words>
          {tag && <Words x={218} y={60 + index * 66} size={20}>{tag}</Words>}
        </g>
      ))}
    </>
  )
}
export const EveryP = () => <Menu rows={[{ text: 'tea', color: red, tag: 'p' }, { text: 'soup', color: red, tag: 'p' }, { text: 'cake', color: red, tag: 'p' }]} />
export const OnlyHot = () => <Menu rows={[{ text: 'tea', color: red, tag: '.hot' }, { text: 'soup', color: red, tag: '.hot' }, { text: 'cake' }]} />
export const OnlyToday = () => <Menu rows={[{ text: 'tea' }, { text: 'soup' }, { text: 'cake', color: red, tag: '#today' }]} />
export const Skipped = () => (
  <>
    <Box x={40} y={14} width={260} height={214} fill={paper} />
    <Words x={60} y={66} size={24} middle={false}>colour</Words>
    <Sign x={262} y={84} ok={false} />
    <Words x={60} y={132} size={24} middle={false}>font-size</Words>
    <Sign x={262} y={150} ok />
    <Words x={170} y={206} size={34}>tea</Words>
  </>
)

// ---- part 2: where the rules are written ----

const Page = ({ x, y, name, painted = true }: { x: number; y: number; name: string; painted?: boolean }) => (
  <>
    <Box x={x} y={y} width={112} height={84} fill={paper} />
    <Words x={x + 56} y={y + 32} size={18}>{name}</Words>
    <path d={`M${x + 18} ${y + 52} h76 M${x + 18} ${y + 68} h52`} stroke={painted ? red : '#2b1a12'} strokeWidth="6" />
  </>
)
export const OnOneTag = () => (
  <>
    <Box x={40} y={14} width={260} height={214} fill={paper} />
    <Words x={70} y={62} size={28} middle={false} color={red}>tea</Words>
    <Words x={70} y={128} size={28} middle={false}>soup</Words>
    <Words x={70} y={194} size={28} middle={false}>cake</Words>
    <Note x={212} y={76} lines={['red!']} color="yellow" scale={1.2} />
  </>
)
export const InThePage = () => (
  <>
    <Box x={40} y={14} width={260} height={214} fill={paper} />
    <Box x={60} y={32} width={220} height={64} fill={thingColors.yellow} />
    <Words x={170} y={71} size={22}>p: red</Words>
    <Words x={62} y={138} size={28} middle={false} color={red}>tea</Words>
    <Words x={62} y={176} size={28} middle={false} color={red}>soup</Words>
    <Words x={62} y={214} size={28} middle={false} color={red}>cake</Words>
  </>
)
export const OneFile = () => (
  <>
    <Box x={106} y={12} width={128} height={76} fill={thingColors.yellow} />
    <Words x={170} y={42} size={21}>tea.css</Words>
    <Words x={170} y={70} size={20}>p: red</Words>
    <Arrow from={[140, 94]} to={[104, 132]} />
    <Arrow from={[200, 94]} to={[236, 132]} />
    <Page x={40} y={142} name="menu" />
    <Page x={188} y={142} name="order" />
  </>
)

// ---- part 3: two rules fight ----

function Fight({ rules, winner, color }: { rules: string[]; winner: number; color: string }) {
  return (
    <>
      {rules.map((rule, index) => (
        <g key={rule + index}>
          <Box x={40} y={14 + index * 64} width={200} height={50} fill={index === winner ? thingColors.yellow : paper} />
          <Words x={140} y={46 + index * 64} size={21}>{rule}</Words>
          <Sign x={274} y={66 + index * 64} ok={index === winner} />
        </g>
      ))}
      <Words x={140} y={208} size={52} color={color}>tea</Words>
    </>
  )
}
export const LaterWins = () => <Fight rules={['p: green', 'p: blue']} winner={1} color={blue} />
export const ClassWins = () => <Fight rules={['.hot: red', 'p: blue']} winner={0} color={red} />
export const IdWins = () => <Fight rules={['#tea: green', 'p.hot: red']} winner={0} color={green} />
export const StyleWins = () => <Fight rules={['#tea: green', 'style: blue']} winner={1} color={blue} />

// ---- part 4: what children get from their parent ----

function Family({ parent, children }: { parent: string; children: ReactNode }) {
  return (
    <>
      <Box x={78} y={10} width={184} height={60} fill={thingColors.yellow} />
      <Words x={170} y={48} size={22}>{parent}</Words>
      <Arrow from={[130, 74]} to={[100, 112]} />
      <Arrow from={[210, 74]} to={[240, 112]} />
      {children}
    </>
  )
}
const Child = ({ x, text, color, border = false }: { x: number; text: string; color?: string; border?: boolean }) => (
  <>
    <Box x={x} y={122} width={122} height={72} fill={paper} />
    {border && <path d={`M${x + 12} 134 h98 v48 h-98 Z`} fill="none" stroke={red} strokeWidth="5" />}
    <Words x={x + 61} y={167} size={26} color={color}>{text}</Words>
  </>
)
export const ColorGoesDown = () => <Family parent="color: red"><Child x={38} text="tea" color={red} /><Child x={180} text="cake" color={red} /></Family>
export const BorderStays = () => (
  <Family parent="border">
    <path d="M70 2 h200 v76 h-200 Z" fill="none" stroke={red} strokeWidth="5" />
    <Child x={38} text="tea" /><Child x={180} text="cake" />
  </Family>
)
export const LinkIsBlue = () => <Family parent="color: red"><Child x={38} text="tea" color={red} /><Child x={180} text="link" color={blue} /></Family>
export const LinkInherits = () => <Family parent="color: red"><Child x={38} text="tea" color={red} /><Child x={180} text="link" color={red} /></Family>

// ---- part 5: the box ----

// `width` is the whole box, padding and border included. The bigger number gets the wider drawing.
function CakeBox({ content, all, width }: { content: string; all: string; width: number }) {
  const left = 170 - width / 2
  return (
    <>
      <path className="scenery-line" d={`M${left} 40 V18 M${left + width} 40 V18 M${left} 29 h${width}`} fill="none" />
      <Box x={left} y={48} width={width} height={142} fill={thingColors.red} />
      <Box x={left + 14} y={62} width={width - 28} height={114} fill={thingColors.yellow} />
      <Box x={left + 46} y={90} width={width - 92} height={58} fill="#fff" />
      <Words x={170} y={127} size={21}>{content}</Words>
      <Words x={170} y={224} size={24}>{all}</Words>
    </>
  )
}
export const Grows = () => <CakeBox content="150" all="200 px" width={224} />
export const StaysPut = () => <CakeBox content="100" all="150 px" width={168} />
export const OneGap = () => (
  <>
    <Box x={60} y={12} width={220} height={62} fill={thingColors.yellow} />
    <Words x={170} y={51} size={24}>tea</Words>
    <path className="scenery-line" d="M170 84 V156 M158 96 L170 82 L182 96 M158 144 L170 158 L182 144" fill="none" />
    <Words x={228} y={128} size={24}>30 px</Words>
    <Box x={60} y={166} width={220} height={62} fill={thingColors.yellow} />
    <Words x={170} y={205} size={24}>cake</Words>
  </>
)

// ---- part 6: units and colours ----

const Sizes = ({ first, second, size }: { first: string; second: string; size: number }) => (
  <>
    <Box x={40} y={14} width={260} height={214} fill={paper} />
    <Words x={170} y={54} size={21}>{first}</Words>
    <Arrow from={[170, 64]} to={[170, 96]} />
    <Words x={170} y={164} size={size}>tea</Words>
    <Words x={170} y={212} size={21}>{second}</Words>
  </>
)
export const InPx = () => <Sizes first="20px" second="= 20" size={34} />
export const InRem = () => <Sizes first="2 × 24" second="= 48" size={72} />
export const InEm = () => <Sizes first="1.5 × 20" second="= 30" size={50} />
export const ThreeNames = () => (
  <>
    {['red', '#ff0000', '255 0 0'].map((name, index) => (
      <g key={name}>
        <Box x={40} y={14 + index * 74} width={176} height={58} fill={paper} />
        <Words x={128} y={50 + index * 74} size={23}>{name}</Words>
        <Box x={232} y={14 + index * 74} width={66} height={58} fill="#ff0000" />
      </g>
    ))}
  </>
)
