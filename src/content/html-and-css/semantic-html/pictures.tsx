import type { ReactNode } from 'react'
import { Arrow, Crate, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const Words = ({ x, y, size = 18, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) => (
  <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size }}>{children}</text>
)

const Box = ({ x, y, width, height, fill }: { x: number; y: number; width: number; height: number; fill: string }) => (
  <path className="scenery-line" d={`M${x} ${y} h${width} v${height} h${-width} Z`} fill={fill} />
)

// ---- the opening scene: three boxes, first without and then with their names ----

export function BoxesProps({ shot }: { shot: number }) {
  const names = shot < 4 ? ['box', 'box', 'box'] : ['tea', 'cake', 'jam']
  const colors: ThingColor[] = ['yellow', 'red', 'green']
  return names.map((name, index) => (
    <Crate key={index} x={-58 + index * 58} y={492} scale={0.72} color={shot < 4 ? undefined : colors[index]}>{name}</Crate>
  ))
}

// ---- part 1: the same page, with and without names ----

function Page({ names, colors }: { names: string[]; colors: ThingColor[] }) {
  const heights = [40, 40, 92, 40]
  let y = 10
  return names.map((name, index) => {
    const top = y
    y += heights[index] + 4
    return (
      <g key={index}>
        <Box x={40} y={top} width={250} height={heights[index]} fill={thingColors[colors[index]]} />
        <Words x={165} y={top + heights[index] / 2 + 7} size={21}>{name}</Words>
      </g>
    )
  })
}
export const OnlyBoxes = () => <Page names={['div', 'div', 'div', 'div']} colors={['cream', 'cream', 'cream', 'cream']} />
export const NamedBoxes = () => <Page names={['header', 'nav', 'main', 'footer']} colors={['yellow', 'teal', 'green', 'pink']} />
export const BoxForLooks = () => (
  <>
    <Box x={40} y={14} width={250} height={216} fill={thingColors.green} />
    <Words x={165} y={44} size={21}>main</Words>
    <Box x={62} y={58} width={206} height={38} fill="#fff8e7" />
    <Words x={165} y={84} size={20}>h1</Words>
    <path className="scenery-line" d="M62 110 H268 V214 H62 Z" fill="#fff8e7" strokeWidth="7" />
    <Words x={165} y={140} size={20}>div</Words>
    <Words x={165} y={184} size={20}>p</Words>
  </>
)

// ---- part 2: article, section, aside ----

const lines = (x: number, y: number, width: number, count: number) =>
  Array.from({ length: count }, (_, index) => `M${x} ${y + index * 16} h${index % 2 ? width * 0.8 : width}`).join(' ')

export const CutOut = () => (
  <>
    <Box x={40} y={30} width={112} height={190} fill="#fff8e7" />
    <path className="scenery-line" d="M54 90 H138 V180 H54 Z" fill="none" strokeDasharray="6 8" />
    <Arrow from={[142, 134]} to={[186, 134]} />
    <Box x={196} y={70} width={124} height={130} fill={thingColors.yellow} />
    <Words x={258} y={100}>mint tea</Words>
    <path className="scenery-line" d={lines(212, 122, 90, 4)} strokeWidth="4" opacity="0.4" />
  </>
)
export const Chapters = () => (
  <>
    <Box x={70} y={6} width={200} height={228} fill="#fff8e7" />
    {['drinks', 'sweets'].map((name, index) => (
      <g key={name}>
        <Box x={84} y={18 + index * 106} width={172} height={98} fill={index ? thingColors.pink : thingColors.teal} />
        <Words x={170} y={46 + index * 106} size={21}>{name}</Words>
        <path className="scenery-line" d={lines(104, 64 + index * 106, 130, 3)} strokeWidth="4" opacity="0.4" />
      </g>
    ))}
  </>
)
export const OnTheSide = () => (
  <>
    <Box x={40} y={20} width={156} height={206} fill="#fff8e7" />
    <Words x={118} y={50} size={21}>mint tea</Words>
    <path className="scenery-line" d={lines(56, 76, 122, 9)} strokeWidth="4" opacity="0.4" />
    <Box x={206} y={84} width={114} height={92} fill={thingColors.yellow} />
    <Words x={263} y={112} size={21}>aside</Words>
    <path className="scenery-line" d={lines(222, 132, 80, 2)} strokeWidth="4" opacity="0.4" />
  </>
)

// ---- part 3: headings as steps ----

function Steps({ steps }: { steps: { level: number; text: string; color?: ThingColor; lost?: boolean }[] }) {
  return steps.map(({ level, text, color = 'teal', lost }, index) => (
    <g key={index} opacity={lost ? 0.55 : 1}>
      <Box x={36 + (level - 1) * 36} y={14 + index * 54} width={176} height={44} fill={lost ? '#fff8e7' : thingColors[color]} />
      <Words x={48 + (level - 1) * 36} y={43 + index * 54} size={20} middle={false}>{text}</Words>
    </g>
  ))
}
export const GoodSteps = () => (
  <Steps steps={[{ level: 1, text: 'h1 menu', color: 'yellow' }, { level: 2, text: 'h2 drinks' }, { level: 3, text: 'h3 tea', color: 'green' }, { level: 2, text: 'h2 sweets' }]} />
)
export const MissingStep = () => (
  <>
    <Steps steps={[{ level: 1, text: 'h1 menu', color: 'yellow' }, { level: 2, text: 'h2 ?', lost: true }, { level: 3, text: 'h3 ?', lost: true }, { level: 4, text: 'h4 drinks', color: 'pink' }]} />
  </>
)
export const OnlyBold = () => (
  <>
    <Box x={60} y={36} width={220} height={52} fill={thingColors.yellow} />
    <Words x={170} y={70} size={24}>h1 menu</Words>
    <Box x={60} y={120} width={220} height={52} fill="#fff8e7" />
    <Words x={170} y={154} size={24}>p drinks</Words>
    <Sign x={170} y={234} ok={false} />
  </>
)

// ---- part 4: a door, a bell, and a painted bell ----

export const Door = () => (
  <>
    <Box x={30} y={34} width={106} height={196} fill={thingColors.teal} />
    <circle className="scenery-line" cx="118" cy="134" r="7" fill={thingColors.yellow} />
    <Words x={82} y={82} size={22}>menu</Words>
    <Arrow from={[152, 132]} to={[206, 132]} />
    <Note x={264} y={168} lines={['#menu']} color="yellow" />
  </>
)
function Bell({ painted = false }: { painted?: boolean }) {
  return (
    <>
      <path className="scenery-line" d="M80 164 q0 -72 72 -72 q72 0 72 72 Z" fill={painted ? '#fff8e7' : thingColors.yellow} strokeDasharray={painted ? '7 9' : undefined} />
      <path className="scenery-line" d="M66 164 H238 V188 H66 Z" fill={painted ? '#fff8e7' : 'var(--wood-light)'} strokeDasharray={painted ? '7 9' : undefined} />
      <circle className="scenery-line" cx="152" cy="82" r="10" fill={painted ? '#fff8e7' : thingColors.red} strokeDasharray={painted ? '5 7' : undefined} />
      <Words x={152} y={148} size={21}>{painted ? 'div' : 'button'}</Words>
    </>
  )
}
export const RealBell = () => (
  <>
    <Bell />
    <path className="scenery-line" d="M104 62 L88 44 M152 54 V30 M200 62 L216 44" />
    <TeaGlass x={284} y={190} scale={0.9} />
  </>
)
export const PaintedBell = () => (
  <>
    <Bell painted />
    <Sign x={284} y={190} ok={false} />
    <Words x={152} y={224} size={20}>Tab ?</Words>
  </>
)

// ---- part 5: tables and figures ----

function Grid({ headers }: { headers: boolean }) {
  const rows = [['drink', 'manat'], ['tea', '2'], ['coffee', '4']]
  return rows.map((cells, row) => cells.map((cell, column) => (
    <g key={cell}>
      <Box x={40 + column * 125} y={50 + row * 56} width={125} height={56} fill={headers && row === 0 ? thingColors.yellow : headers && column === 0 ? thingColors.teal : '#fff8e7'} />
      <Words x={102 + column * 125} y={85 + row * 56} size={21}>{cell}</Words>
    </g>
  )))
}
export const TableWithNames = () => (
  <>
    <Words x={165} y={36} size={21}>prices</Words>
    <Grid headers />
  </>
)
export const TableWithoutNames = () => (
  <>
    <Words x={165} y={38} size={26}>?</Words>
    <Grid headers={false} />
  </>
)
export const PictureWithText = () => (
  <>
    <path className="scenery-line" d="M56 8 H284 V232 H56 Z" fill="none" strokeDasharray="7 9" />
    <Box x={100} y={18} width={140} height={146} fill="var(--wood-light)" />
    <Box x={114} y={32} width={112} height={118} fill="#fff" />
    <TeaGlass x={170} y={142} scale={1.5} />
    <Note x={170} y={222} lines={['our house tea']} color="yellow" />
  </>
)
