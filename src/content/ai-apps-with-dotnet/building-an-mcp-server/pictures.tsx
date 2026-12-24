import type { ReactNode } from 'react'
import { useLocale } from '../../../locale'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors } from '../../../scenery/Thing'

function Words({ x, y, size = 20, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size }}>
      {children}
    </text>
  )
}

// ---- the opening scene: a small menu stands at the kitchen window ----

export function MenuProps({ shot }: { shot: number }) {
  return (
    <g transform={`translate(-62 492) rotate(${shot === 4 ? -10 : 0})`}>
      <path className="scenery-line" d="M-32 0 L-26 -62 H26 L32 0 Z" fill="#fff8e7" />
      <path className="scenery-line" d="M-14 -44 H14 M-16 -28 H16 M-17 -12 H8" fill="none" />
    </g>
  )
}

// ---- the kitchen window: only what is on the menu goes through it ----

function KitchenWindow({ x = 236, children }: { x?: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path className="scenery-line" d="M-88 28 H88 V204 H-88 Z" fill={thingColors.teal} />
      <path className="scenery-line" d="M-72 44 H72 V160 H-72 Z" fill="#fff8e7" />
      <path className="scenery-line" d="M-98 172 H98 V190 H-98 Z" fill={thingColors.orange} />
      {children}
    </g>
  )
}

// ---- part 1 ----

export const OneTool = () => (
  <>
    <Note x={165} y={62} lines={['GetPrice']} color="orange" scale={1.35} />
    <Arrow from={[165, 78]} to={[165, 108]} />
    <Note x={165} y={172} lines={['get_price']} color="green" scale={1.35} />
    <Words x={165} y={214}>drink: string</Words>
  </>
)
export const OpenWindow = () => (
  <>
    <KitchenWindow x={165}>
      <Words x={0} y={110} size={24}>stdio</Words>
    </KitchenWindow>
  </>
)
export const MenuList = () => (
  <>
    <path className="scenery-line" d="M44 22 H286 V216 H44 Z" fill="#fff8e7" />
    <Words x={165} y={62} size={26}>get_price</Words>
    <path className="scenery-line" d="M66 80 H264" fill="none" />
    <Words x={66} y={122} middle={false}>drink: string</Words>
    <Words x={66} y={162} middle={false}>required</Words>
  </>
)
export const PriceComesOut = () => (
  <>
    <KitchenWindow><TeaGlass x={0} y={156} scale={1.5} /></KitchenWindow>
    <Note x={62} y={86} lines={['tea?']} color="yellow" scale={1.2} />
    <Arrow from={[118, 74]} to={[138, 74]} />
    <Note x={62} y={194} lines={['2']} color="green" scale={1.3} />
    <Arrow from={[138, 148]} to={[104, 160]} />
  </>
)

// ---- part 2: two pipes ----

function Pipe({ y, name, color, children }: { y: number; name: string; color: string; children?: ReactNode }) {
  return (
    <>
      <Words x={26} y={y - 12} middle={false}>{name}</Words>
      <path className="scenery-line" d={`M20 ${y} H310 V${y + 48} H20 Z`} fill={color} />
      {children}
    </>
  )
}
export const TwoPipes = () => (
  <>
    <Pipe y={48} name="stdout" color="#fff8e7"><Words x={165} y={79}>{'{ "result": ... }'}</Words></Pipe>
    <Pipe y={150} name="stderr" color={thingColors.yellow}><Words x={165} y={181}>looking for tea</Words></Pipe>
  </>
)
export const GluedPipe = () => (
  <>
    <Pipe y={48} name="stdout" color="#fff8e7"><Words x={165} y={79}>{'...for tea { "re...'}</Words></Pipe>
    <Sign x={165} y={176} ok={false} />
  </>
)
export const TwoLetters = () => (
  <>
    <Pipe y={48} name="stdin" color="#fff8e7"><Words x={165} y={79}>tools/call, id: 2</Words></Pipe>
    <Pipe y={150} name="stdout" color="#fff8e7"><Words x={165} y={181}>result, id: 2</Words></Pipe>
  </>
)

// ---- part 3 ----

export const NoPizza = () => (
  <>
    <KitchenWindow />
    <Note x={62} y={86} lines={['pizza?']} color="yellow" />
    <Arrow from={[118, 74]} to={[138, 74]} />
    <Note x={236} y={122} lines={['no pizza']} color="pink" scale={1.1} />
    <Sign x={62} y={176} ok={false} />
  </>
)
export const HiddenReason = () => (
  <>
    <KitchenWindow>
      <path className="scenery-line" d="M-72 44 H72 V160 H-72 Z" fill={thingColors.purple} />
      <path className="scenery-line" d="M-36 44 V160 M0 44 V160 M36 44 V160" fill="none" />
    </KitchenWindow>
    <Note x={66} y={128} lines={['error']} color="pink" scale={1.2} />
  </>
)
export const EmptyWish = () => (
  <>
    <Note x={78} y={104} lines={['{ }']} color="yellow" scale={1.3} />
    <Arrow from={[124, 86]} to={[158, 86]} />
    <Note x={238} y={104} lines={['error']} color="pink" scale={1.3} />
    <Note x={78} y={204} lines={['tea']} color="yellow" scale={1.3} />
    <Arrow from={[124, 186]} to={[158, 186]} />
    <Note x={238} y={204} lines={['2']} color="green" scale={1.3} />
  </>
)
export const NotOnMenu = () => (
  <>
    <path className="scenery-line" d="M22 26 H202 V210 H22 Z" fill="#fff8e7" />
    <Words x={112} y={76}>get_price</Words>
    <Note x={270} y={92} lines={['dance']} color="yellow" scale={1.1} />
    <Sign x={270} y={174} ok={false} />
  </>
)

// ---- part 4 ----

function Rule({ y, name, ok }: { y: number; name: string; ok: boolean }) {
  return (
    <>
      <path className="scenery-line" d={`M20 ${y} H232 V${y + 62} H20 Z`} fill="#fff8e7" />
      <Words x={126} y={y + 39} size={22}>{name}</Words>
      <Sign x={284} y={y + 32} ok={ok} />
    </>
  )
}
export const TwoLabels = () => (
  <>
    <Words x={126} y={32} size={19}>ReadOnly</Words>
    <Rule y={48} name="get_price" ok />
    <Rule y={146} name="cancel_order" ok={false} />
  </>
)
export function LaleSaysNo() {
  const { locale } = useLocale()
  return (
    <>
      <Note x={165} y={62} lines={['cancel_order']} color="yellow" scale={1.25} />
      <Arrow from={[165, 78]} to={[165, 106]} />
      <Note x={165} y={166} lines={[locale === 'az' ? 'lalə: yox' : 'lalə: no']} color="pink" scale={1.35} />
      <Sign x={292} y={152} ok={false} />
    </>
  )
}
export const FalseLabel = () => (
  <>
    <path className="scenery-line" d="M60 92 H270 V212 H60 Z" fill={thingColors.red} />
    <Note x={165} y={66} lines={['ReadOnly']} color="green" scale={1.3} />
    <Words x={165} y={162} size={26}>Clear()</Words>
  </>
)
export const OwnGuard = () => (
  <>
    <Rule y={36} name="14: open" ok />
    <Rule y={134} name="7: paid" ok={false} />
  </>
)

// ---- part 5 ----

function Host({ name, file }: { name: string; file: string }) {
  return (
    <>
      <path className="scenery-line" d="M46 20 H284 V96 H46 Z" fill={thingColors.purple} />
      <path className="scenery-line" d="M58 32 H272 V84 H58 Z" fill="#fff8e7" />
      <Words x={165} y={65} size={22}>{name}</Words>
      <Arrow from={[165, 100]} to={[165, 138]} />
      <Note x={165} y={204} lines={[file]} color="yellow" scale={1.3} />
    </>
  )
}
export const ProjectFile = () => <Host name="Claude Code" file=".mcp.json" />
export const OneCommand = () => <Host name="Claude Code" file="claude mcp add" />
export const EditorFile = () => <Host name="VS Code" file=".vscode/mcp.json" />
