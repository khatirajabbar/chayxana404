import type { ReactNode } from 'react'
import { Arrow, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const Words = ({ x, y, size = 20, children }: { x: number; y: number; size?: number; children: ReactNode }) => (
  <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: size }}>{children}</text>
)

const Box = ({ x, y, width, height, fill, dashed = false }: { x: number; y: number; width: number; height: number; fill: string; dashed?: boolean }) => (
  <path className="scenery-line" d={`M${x} ${y} h${width} v${height} h${-width} Z`} fill={fill} strokeDasharray={dashed ? '6 8' : undefined} />
)

const paper = '#fff8e7'

// A box with a word in its middle.
function Item({ x, y, width = 70, height = 46, color = 'yellow', children }: { x: number; y: number; width?: number; height?: number; color?: ThingColor; children?: ReactNode }) {
  return (
    <>
      <Box x={x} y={y} width={width} height={height} fill={thingColors[color]} />
      <Words x={x + width / 2} y={y + height / 2 + 7}>{children}</Words>
    </>
  )
}

// ---- the opening scene: a long table for a narrow corridor ----

const foods = ['tea', 'cake', 'jam']
export function TableProps({ shot }: { shot: number }) {
  if (shot === 4) return foods.map((food, index) => <Item key={food} x={-54} y={352 + index * 46} width={108}>{food}</Item>)
  return (
    <>
      {foods.map((food, index) => <Item key={food} x={-165 + index * 110} y={446} width={110}>{food}</Item>)}
      {shot > 0 && <path className="scenery-line" d="M-60 424 V498 M60 424 V498" fill="none" strokeWidth="9" />}
    </>
  )
}

// ---- part 1: how things stand without a layout ----

const Page = () => <Box x={40} y={12} width={260} height={216} fill={paper} />

export const Blocks = () => (
  <>
    <Page />
    {foods.map((food, index) => <Item key={food} x={56} y={28 + index * 64} width={228}>{food}</Item>)}
  </>
)
export const InLine = () => (
  <>
    <Page />
    <path className="scenery-line" d="M58 62 H108 M58 178 H270" strokeWidth="6" opacity="0.4" />
    <Item x={118} y={38}>tea</Item>
    <Item x={200} y={38}>cake</Item>
    <Item x={58} y={96}>jam</Item>
    <path className="scenery-line" d="M142 120 H270" strokeWidth="6" opacity="0.4" />
  </>
)
export const WidthOnSpan = () => (
  <>
    <Page />
    <Item x={60} y={34} width={64}>tea</Item>
    <Sign x={262} y={82} ok={false} />
    <Item x={60} y={140} width={160}>cake</Item>
    <Sign x={262} y={188} ok />
  </>
)

// ---- part 2: one row ----

const Row = ({ children }: { children: ReactNode }) => (
  <>
    <Box x={38} y={76} width={268} height={86} fill={paper} />
    {children}
  </>
)
export const OneRow = () => <Row><Item x={50} y={96}>tea</Item><Item x={130} y={96}>cake</Item><Item x={210} y={96}>jam</Item></Row>
export const ToTheEnds = () => <Row><Item x={50} y={96}>tea</Item><path className="scenery-line" d="M136 119 H208" fill="none" strokeDasharray="4 10" /><Item x={224} y={96}>5</Item></Row>
export const TakesTheRest = () => <Row><Item x={50} y={96} width={46}>☰</Item><Item x={104} y={96} width={136} color="teal">flex: 1</Item><Item x={248} y={96} width={46}>ok</Item></Row>
export const NextLine = () => (
  <>
    <Box x={38} y={46} width={268} height={146} fill={paper} />
    {['tea', 'cake', 'jam', 'soup', 'nuts'].map((food, index) => <Item key={food} x={50 + (index % 3) * 80} y={64 + Math.floor(index / 3) * 62}>{food}</Item>)}
  </>
)

// ---- part 3: rows and columns ----

const Cell = ({ x, y, width, height = 94, color }: { x: number; y: number; width: number; height?: number; color?: ThingColor }) => <Item x={x} y={y} width={width} height={height} color={color} />
export const TwoColumns = () => (
  <>
    <Page />
    {['tea', 'cake', 'jam', 'soup'].map((food, index) => <Item key={food} x={54 + (index % 2) * 120} y={26 + Math.floor(index / 2) * 98} width={112} height={90}>{food}</Item>)}
  </>
)
export const SideAndMain = () => (
  <>
    <Page />
    <Item x={54} y={26} width={76} height={188} color="teal">120</Item>
    <Item x={138} y={26} width={148} height={188}>1fr</Item>
  </>
)
export const AsManyAsFit = () => (
  <>
    <Box x={38} y={14} width={74} height={214} fill={paper} />
    {[0, 1, 2].map((row) => <Cell key={row} x={48} y={26 + row * 66} width={54} height={56} />)}
    <Box x={134} y={62} width={176} height={82} fill={paper} />
    {[0, 1, 2].map((column) => <Cell key={column} x={144 + column * 54} y={74} width={48} height={56} />)}
    <Words x={222} y={184} size={22}>1 → 3</Words>
  </>
)

// ---- part 4: two widths ----

function Phone({ children }: { children: ReactNode }) {
  return <><Box x={40} y={30} width={86} height={176} fill={paper} />{children}</>
}
function Laptop({ children }: { children: ReactNode }) {
  return <><Box x={160} y={56} width={146} height={112} fill={paper} /><path className="scenery-line" d="M146 180 H318" fill="none" strokeWidth="9" />{children}</>
}
const PhoneCells = () => <><Cell x={52} y={44} width={62} height={66} /><Cell x={52} y={122} width={62} height={66} color="teal" /></>
const LaptopCells = () => <><Cell x={172} y={70} width={56} height={84} /><Cell x={236} y={70} width={58} height={84} color="teal" /></>

export const PhoneFirst = () => (
  <>
    <Phone><PhoneCells /></Phone>
    <Laptop><LaptopCells /></Laptop>
    <Arrow from={[96, 226]} to={[222, 226]} />
  </>
)
export const LaptopFirst = () => (
  <>
    <Phone><PhoneCells /></Phone>
    <Laptop><LaptopCells /></Laptop>
    <Arrow from={[222, 226]} to={[96, 226]} />
  </>
)
export const WrongOrder = () => (
  <>
    <Phone><PhoneCells /></Phone>
    <Laptop><Cell x={172} y={68} width={122} height={40} /><Cell x={172} y={116} width={122} height={40} color="teal" /></Laptop>
    <Sign x={232} y={238} ok={false} />
  </>
)

// ---- part 5: what the phone says about itself ----

export const TinyPage = () => (
  <>
    <Box x={100} y={12} width={136} height={216} fill={paper} />
    <path className="scenery-line" d="M114 34 H222 M114 46 H200 M114 58 H216 M114 70 H190" strokeWidth="3" />
    <Words x={168} y={130} size={30}>980?</Words>
    <Sign x={168} y={210} ok={false} />
  </>
)
export const RealPage = () => (
  <>
    <Box x={100} y={12} width={136} height={216} fill={paper} />
    <Words x={168} y={62} size={38}>tea</Words>
    <Words x={168} y={130} size={30}>390</Words>
    <Sign x={168} y={210} ok />
  </>
)

// ---- part 6: too wide for its box ----

const Shelf = () => <Box x={42} y={58} width={150} height={110} fill={paper} />
export const PokesOut = () => <><Shelf /><Item x={56} y={86} width={246} height={54}>tea, cake, jam</Item></>
export const Scrolls = () => (
  <>
    <Shelf />
    <Item x={56} y={76} width={134} height={48}>tea, cak</Item>
    <path className="scenery-line" d="M60 150 H176" fill="none" strokeWidth="4" opacity="0.4" />
    <path className="scenery-line" d="M60 150 H118" fill="none" strokeWidth="10" />
    <Arrow from={[212, 150]} to={[270, 150]} />
  </>
)
export const CutOff = () => (
  <>
    <Shelf />
    <Item x={56} y={86} width={134} height={54}>tea, cak</Item>
    <Words x={246} y={124} size={34}>?</Words>
  </>
)
export const Shrinks = () => <><Shelf /><Item x={56} y={72} width={122} height={82}>tea, cake</Item><Sign x={246} y={138} ok /></>
