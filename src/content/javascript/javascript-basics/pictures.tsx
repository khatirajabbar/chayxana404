import type { ReactNode } from 'react'
import { Arrow, Crate, Jar, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const Words = ({ x, y, size = 18, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) => (
  <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size }}>{children}</text>
)

const Box = ({ x, y, width, height, fill }: { x: number; y: number; width: number; height: number; fill: string }) => (
  <path className="scenery-line" d={`M${x} ${y} h${width} v${height} h${-width} Z`} fill={fill} />
)

// ---- the opening scene: two numbers that are glued together ----

export function GluedBillProps({ shot }: { shot: number }) {
  return shot === 0 ? (
    <>
      <Note x={-26} y={492} lines={['2']} color="yellow" />
      <Note x={26} y={492} lines={['3']} color="pink" />
    </>
  ) : (
    <>
      <Note x={-17} y={492} lines={['2']} color="yellow" />
      <Note x={17} y={492} lines={['3']} color="pink" />
    </>
  )
}

// ---- part 1: where the code runs ----

// A window with a coloured bar and a few lines of text.
function Window({ title, lines, color, children }: { title: string; lines: string[]; color: ThingColor; children?: ReactNode }) {
  return (
    <>
      <Box x={30} y={20} width={280} height={150} fill="#fff" />
      <Box x={30} y={20} width={280} height={36} fill={thingColors[color]} />
      <Words x={170} y={45} size={20}>{title}</Words>
      {lines.map((line, index) => <Words key={index} x={48} y={92 + index * 34} size={19} middle={false}>{line}</Words>)}
      {children}
    </>
  )
}
export const InThePage = () => (
  <Window title="browser" lines={['tea house 404']} color="yellow">
    <Note x={170} y={228} lines={['console: we are open']} color="teal" />
  </Window>
)
export const InNode = () => (
  <Window title="Node.js" lines={['tea house 404', '6']} color="green">
    <Note x={170} y={228} lines={['node menu.js']} />
  </Window>
)
export const NoPageHere = () => (
  <Window title="Node.js" lines={['document ?']} color="pink">
    <Sign x={170} y={232} ok={false} />
  </Window>
)
export const FoundLate = () => (
  <>
    {['glasses = 3', '"open"', 'glases ?'].map((line, index) => (
      <g key={line}>
        <Note x={130} y={66 + index * 74} lines={[line]} color={index === 2 ? 'pink' : 'cream'} />
        <Sign x={262} y={70 + index * 74} ok={index < 2} />
      </g>
    ))}
  </>
)

// ---- part 2: jars, and what may be inside ----

export const NewKindInside = () => (
  <>
    <Jar x={74} y={170} name="order" value="2" scale={1.1} />
    <Arrow from={[126, 128]} to={[160, 128]} />
    <Jar x={248} y={170} name="order" value={'"two teas"'} color="teal" scale={1.1} />
    <Words x={74} y={208} size={20}>number</Words>
    <Words x={248} y={208} size={20}>string</Words>
  </>
)
export const Sealed = () => (
  <>
    <Jar x={96} y={200} name="price" value="2" color="red" scale={1.5} />
    <Note x={256} y={120} lines={['price = 3']} color="pink" />
    <Sign x={256} y={200} ok={false} />
  </>
)
export const OneNumberType = () => (
  <>
    <Note x={82} y={92} lines={['7 / 2']} color="yellow" />
    <Arrow from={[128, 71]} to={[190, 71]} />
    <Note x={244} y={92} lines={['3.5']} color="green" />
    <Note x={170} y={196} lines={['number']} color="teal" scale={1.2} />
  </>
)
export const FilledIn = () => (
  <>
    <Note x={170} y={76} lines={['${name}: ${2 + 1} manat']} scale={1} />
    <Arrow from={[170, 90]} to={[170, 146]} />
    <Note x={170} y={212} lines={['tea: 3 manat']} color="green" scale={1.1} />
  </>
)

// ---- part 3: gluing, adding, comparing ----

const Two = ({ left, right, sign, result, ok }: { left: string; right: string; sign: string; result: string; ok: boolean }) => (
  <>
    <Note x={74} y={90} lines={[left]} color={left.startsWith('"') ? 'pink' : 'yellow'} scale={1.2} />
    <Words x={170} y={74} size={28}>{sign}</Words>
    <Note x={266} y={90} lines={[right]} color={right.startsWith('"') ? 'pink' : 'yellow'} scale={1.2} />
    <Arrow from={[170, 96]} to={[170, 144]} />
    <Note x={170} y={214} lines={[result]} color={ok ? 'green' : 'orange'} scale={1.2} />
  </>
)
export const Glued = () => <Two left={'"2"'} sign="+" right="3" result={'"23"'} ok={false} />
export const Added = () => <Two left="2" sign="+" right="3" result="5" ok />
export const TurnedIntoNumber = () => <Two left={'"3"'} sign="*" right="2" result="6" ok />
export const NotTheSame = () => (
  <>
    <Note x={74} y={76} lines={['2']} color="yellow" scale={1.2} />
    <Words x={152} y={62} size={28}>==</Words>
    <Note x={228} y={76} lines={['"2"']} color="pink" scale={1.2} />
    <Sign x={304} y={82} ok />
    <Note x={74} y={186} lines={['2']} color="yellow" scale={1.2} />
    <Words x={152} y={172} size={28}>===</Words>
    <Note x={228} y={186} lines={['"2"']} color="pink" scale={1.2} />
    <Sign x={304} y={192} ok={false} />
  </>
)

// ---- part 4: nothing, in many forms ----

export const TwoNothings = () => (
  <>
    <Jar x={88} y={180} name="drink" value="?" color="pink" scale={1.2} />
    <Jar x={252} y={180} name="sugar" value="null" color="teal" scale={1.2} />
    <Words x={88} y={214} size={19}>undefined</Words>
  </>
)
export const EmptyName = () => (
  <>
    <Jar x={90} y={180} name="name" value={'""'} scale={1.2} />
    <Arrow from={[146, 130]} to={[190, 130]} />
    <Note x={254} y={150} lines={['false']} color="pink" scale={1.1} />
  </>
)
export const ZeroAsText = () => (
  <>
    <Jar x={90} y={180} name="answer" value={'"0"'} scale={1.2} />
    <Arrow from={[146, 130]} to={[190, 130]} />
    <Note x={254} y={150} lines={['true']} color="green" scale={1.1} />
  </>
)
export const ZeroSugar = () => (
  <>
    <Note x={104} y={92} lines={['0 || 2']} />
    <Arrow from={[162, 71]} to={[216, 71]} />
    <Note x={258} y={92} lines={['2']} color="pink" />
    <Note x={104} y={190} lines={['0 ?? 2']} />
    <Arrow from={[162, 169]} to={[216, 169]} />
    <Note x={258} y={190} lines={['0']} color="green" />
  </>
)

// ---- part 5: functions ----

// What goes in, the function, and what comes out.
function Machine({ goesIn, name, comesOut, ok }: { goesIn: string[]; name: string; comesOut: string; ok: boolean }) {
  return (
    <>
      {goesIn.map((value, index) => (
        <Note key={index} x={44} y={102 + index * 68} lines={[value]} color={value === '?' ? 'pink' : 'yellow'} />
      ))}
      <Arrow from={[70, 122]} to={[98, 122]} />
      <Box x={106} y={78} width={116} height={88} fill={thingColors.teal} />
      <Words x={164} y={129} size={20}>{name}</Words>
      <Arrow from={[230, 122]} to={[258, 122]} />
      <Note x={298} y={144} lines={[comesOut]} color={ok ? 'green' : 'pink'} />
    </>
  )
}
export const WithReturn = () => <Machine goesIn={['3', '2']} name="bill" comesOut="6" ok />
export const WithArrow = () => <Machine goesIn={['3', '2']} name="=>" comesOut="6" ok />
export const OneMissing = () => <Machine goesIn={['3', '?']} name="bill" comesOut="NaN" ok={false} />
export const HandedOver = () => (
  <>
    <Note x={82} y={106} lines={['knock']} color="yellow" scale={1.1} />
    <Arrow from={[132, 84]} to={[172, 84]} />
    <Box x={182} y={44} width={126} height={84} fill={thingColors.teal} />
    <Words x={245} y={92} size={22}>twice</Words>
    <Note x={196} y={212} lines={['job()']} color="green" />
    <Note x={286} y={212} lines={['job()']} color="green" />
    <path className="scenery-line" d="M224 130 L204 164 M266 130 L284 164" fill="none" />
  </>
)

// ---- part 6: objects and arrays ----

export const LooseObject = () => (
  <>
    <Box x={76} y={16} width={188} height={150} fill="#fff8e7" />
    <Box x={76} y={16} width={188} height={36} fill={thingColors.teal} />
    <Words x={170} y={41} size={20}>drink</Words>
    <Words x={170} y={80} size={19}>name: "tea"</Words>
    <Words x={170} y={114} size={19}>price: 3</Words>
    <Words x={170} y={148} size={19}>hot: true</Words>
    <Note x={170} y={228} lines={['prise ? undefined']} color="pink" />
  </>
)
export const GrowingArray = () => (
  <>
    <Crate x={62} y={140} label="[0]" scale={1.1}>tea</Crate>
    <Crate x={140} y={140} label="[1]" scale={1.1}>...</Crate>
    <Crate x={218} y={140} label="[2]" color="green" scale={1.1}>+</Crate>
    <Words x={296} y={114} size={40}>?</Words>
    <Words x={296} y={166}>[9]</Words>
    <Note x={170} y={226} lines={['length: 3']} color="yellow" />
  </>
)
export const FilterThenMap = () => (
  <>
    <Note x={76} y={156} lines={['tea 2', 'cake 5', 'jam 1']} />
    <Arrow from={[121, 116]} to={[141, 116]} />
    <Note x={186} y={144} lines={['tea 2', 'jam 1']} color="yellow" />
    <Arrow from={[230, 116]} to={[252, 116]} />
    <Note x={292} y={144} lines={['tea', 'jam']} color="green" />
    <Words x={131} y={196} size={20}>filter</Words>
    <Words x={241} y={196} size={20}>map</Words>
  </>
)
export const NothingInTheCup = () => (
  <>
    <Note x={66} y={120} lines={['drink']} color="yellow" />
    <Arrow from={[110, 98]} to={[130, 98]} />
    <Note x={170} y={120} lines={['cup ?']} color="pink" />
    <Arrow from={[212, 98]} to={[236, 98]} />
    <Note x={286} y={120} lines={['color']} />
    <Sign x={230} y={204} ok={false} />
  </>
)
