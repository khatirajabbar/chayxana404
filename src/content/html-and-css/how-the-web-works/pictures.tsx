import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const Words = ({ x, y, size = 18, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) => (
  <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size }}>{children}</text>
)

// ---- the opening scene: a name without an address ----

export function AddressProps({ shot }: { shot: number }) {
  return (
    <>
      <Note x={-56} y={492} lines={['404 ?']} color={shot >= 4 ? 'green' : 'cream'} />
      {shot >= 3 && <Note x={56} y={492} lines={['404 = 7']} color={shot >= 4 ? 'green' : 'yellow'} />}
    </>
  )
}

// ---- part 1: the road, and what travels on it ----

// A small computer. x is its middle and y the table.
function Computer({ x, y, color = 'teal', children }: { x: number; y: number; color?: ThingColor; children?: ReactNode }) {
  return (
    <g className="scenery-line" transform={`translate(${x} ${y})`}>
      <path d="M-22 0 H22 L14 -16 H-14 Z" fill="var(--wood-light)" />
      <path d="M-46 -16 V-78 H46 V-16 Z" fill={thingColors[color]} />
      <path d="M-36 -26 V-68 H36 V-26 Z" fill="#fff8e7" />
      <Words x={0} y={-40}>{children}</Words>
    </g>
  )
}

const Road = () => (
  <>
    <path className="scenery-line" d="M8 196 H332 V232 H8 Z" fill="#b9a98f" />
    <path d="M24 214 H320" stroke="#fff8e7" strokeWidth="5" strokeDasharray="18 14" />
  </>
)

export const PingRoad = () => (
  <>
    <Road />
    <Computer x={66} y={194}>ping</Computer>
    <Computer x={278} y={194} color="orange">OK</Computer>
    <Arrow from={[120, 134]} to={[218, 134]} />
    <Arrow from={[218, 166]} to={[120, 166]} />
    <Words x={278} y={100} size={17}>example.com</Words>
  </>
)
export const PageRoad = () => (
  <>
    <Road />
    <Computer x={66} y={194}>GET</Computer>
    <Computer x={278} y={194} color="orange">web</Computer>
    <Arrow from={[120, 112]} to={[218, 112]} />
    <Note x={170} y={166} lines={['HTML']} color="yellow" />
    <Arrow from={[218, 180]} to={[120, 180]} />
    <Words x={278} y={100} size={17}>example.com</Words>
  </>
)
export const HomeLoop = () => (
  <>
    <Computer x={170} y={194}>HTML</Computer>
    <path className="scenery-line" d="M222 136 C300 130 300 40 170 44 C40 40 40 130 112 136" fill="none" />
    <path className="scenery-line" d="M98 126 L114 136 L99 148" fill="none" />
    <Words x={170} y={226} size={20}>localhost</Words>
  </>
)

// ---- part 2: a signpost made of the pieces of a URL ----

const pieces: [string, ThingColor][] = [['localhost:4041', 'teal'], ['/menu/tea', 'yellow'], ['?sugar=2', 'orange'], ['#price', 'pink']]

function Signpost({ count }: { count: number }) {
  return (
    <>
      <path className="scenery-line" d="M84 236 V14 H100 V236 Z" fill="var(--wood-light)" />
      {pieces.slice(0, count).map(([text, color], index) => (
        <g key={text}>
          <path className="scenery-line" d={`M18 ${22 + index * 50} H178 L194 ${41 + index * 50} L178 ${60 + index * 50} H18 Z`} fill={thingColors[color]} />
          <Words x={101} y={48 + index * 50} size={18}>{text}</Words>
          {index > 0 && index < 3 && <Arrow from={[204, 41 + index * 50]} to={[240, 41 + index * 50]} />}
        </g>
      ))}
      <path className="scenery-line" d="M252 60 H334 V170 H252 Z" fill="#fff8e7" />
      <Words x={293} y={122}>server</Words>
      {count === 4 && <Sign x={224} y={218} ok={false} scale={0.8} />}
    </>
  )
}
export const OnlyPath = () => <Signpost count={2} />
export const WithQuery = () => <Signpost count={3} />
export const WithFragment = () => <Signpost count={4} />

// ---- part 3: the address book ----

function Book({ name, numbers, ok = true }: { name: string; numbers: string[]; ok?: boolean }) {
  return (
    <>
      <path className="scenery-line" d="M24 26 H316 V226 H24 Z" fill="#fff8e7" />
      <path className="scenery-line" d="M24 26 H316 V72 H24 Z" fill={thingColors.teal} />
      <path className="scenery-line" d="M60 14 V38 M120 14 V38 M220 14 V38 M280 14 V38" />
      <Words x={170} y={58} size={20}>DNS</Words>
      <Words x={170} y={108} size={20}>{name}</Words>
      <path className="scenery-line" d="M44 124 H296" strokeWidth="3" strokeDasharray="2 9" />
      {numbers.map((number, index) => <Words key={number} x={170} y={160 + index * 34} size={number.length > 18 ? 17 : 21}>{number}</Words>)}
      {!ok && <Sign x={170} y={206} ok={false} scale={1.2} />}
    </>
  )
}
export const TwoNumbers = () => <Book name="example.com" numbers={['172.66.147.243', '104.20.23.154']} />
export const LongNumbers = () => <Book name="example.com" numbers={['2606:4700:10::ac42:93f3', '2606:4700:10::6814:179a']} />
export const NobodyThere = () => <Book name="tea-house.example" numbers={[]} ok={false} />

// ---- part 4: from the text to the tree, and from the tree to the page ----

type TreeProps = { colors?: Partial<Record<string, ThingColor>>; gone?: boolean; big?: boolean }

// The tree of the example: an h1 and two paragraphs. The last one can be left out of the picture.
function Tree({ colors = {}, gone = false, big = false }: TreeProps) {
  const branch = (from: [number, number], to: [number, number]) => <path className="scenery-line" d={`M${from.join(' ')} L${to.join(' ')}`} />
  return (
    <>
      {branch([170, 30], [58, 104])}
      {branch([170, 30], [170, 104])}
      <g opacity={gone ? 0.4 : undefined}>{branch([170, 30], [282, 104])}</g>
      {branch([58, 104], [58, 186])}
      {branch([170, 104], [170, 186])}
      <g opacity={gone ? 0.4 : undefined}>{branch([282, 104], [282, 186])}</g>
      <Note x={170} y={48} lines={['body']} color="teal" />
      <Note x={58} y={124} lines={['h1']} color={colors.h1 ?? 'yellow'} scale={big ? 1.25 : 1} />
      <Note x={170} y={124} lines={['p']} color={colors.p ?? 'yellow'} />
      <Note x={58} y={210} lines={['404']} scale={big ? 1.25 : 1} />
      <Note x={170} y={210} lines={['tea']} />
      <g opacity={gone ? 0.4 : undefined}>
        <Note x={282} y={124} lines={['p']} color={colors.p ?? 'yellow'} />
        <Note x={282} y={210} lines={['cake']} />
      </g>
    </>
  )
}
export const PlainTree = () => <Tree />
export const ColoredTree = () => <Tree colors={{ h1: 'red', p: 'green' }} />
export const BigHeading = () => <Tree colors={{ h1: 'red', p: 'green' }} big />
export const HiddenBranch = () => <Tree gone />

// ---- part 5: one page, many files ----

function Files({ css, cssOk = true, image, icon }: { css?: string; cssOk?: boolean; image?: boolean; icon?: boolean }) {
  return (
    <>
      <Note x={170} y={76} lines={['/menu', '200']} color="yellow" />
      {css && (
        <>
          <Arrow from={[136, 84]} to={[106, 126]} />
          <Note x={88} y={204} lines={[css, cssOk ? '200' : '404']} color={cssOk ? 'green' : 'pink'} />
        </>
      )}
      {icon && (
        <>
          <Arrow from={[170, 84]} to={[170, 126]} />
          <Note x={170} y={204} lines={['/favicon.ico', '404']} color="pink" />
        </>
      )}
      {image && (
        <>
          <Arrow from={[208, 84]} to={[242, 126]} />
          <Note x={264} y={204} lines={['/tea.svg', '200']} color="green" />
        </>
      )}
    </>
  )
}
export const OneFile = () => <Files icon />
export const ThreeFiles = () => <Files css="/style.css" image />
export const LostStyle = () => <Files css="/styl.css" cssOk={false} image />
