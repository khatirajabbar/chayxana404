import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { TeaGlass } from '../../../scenery/TeaGlass'

const table = 236

// A gift box with a label on its lid. The label is the type, and inside is the value.
function GiftBox({ x, y = table, type, children, color = 'yellow' }: { x: number; y?: number; type: string; children?: ReactNode; color?: ThingColor }) {
  const half = Math.max(44, type.length * 5.5 + 10)
  return (
    <g transform={`translate(${x} ${y})`} className="scenery-line">
      <path d={`M${-half + 5} 0 V-66 H${half - 5} V0 Z`} fill="var(--wood-light)" />
      <path d={`M${-half} -66 V-98 H${half} V-66 Z`} fill={thingColors[color]} />
      <text y="-76" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>{type}</text>
      <text y="-25" textAnchor="middle" className="scenery-text" style={{ fontSize: 22 }}>{children}</text>
    </g>
  )
}

// ---- the opening scene: three boxes with names, a fourth one, and then one with an empty label ----

export function BoxProps({ shot }: { shot: number }) {
  const boxes = shot < 3 ? ['tea', 'cake', 'jam'] : shot === 3 ? [] : [shot === 4 ? '' : '?']
  return (
    <g className="scenery-line">
      {boxes.map((name, index) => {
        const x = (index - (boxes.length - 1) / 2) * 58
        return (
          <g key={index} transform={`translate(${x} 493)`}>
            <path d="M-22 0 V-19 H22 V0 Z" fill="var(--wood-light)" />
            <path d="M-26 -19 V-41 H26 V-19 Z" fill={name ? thingColors.yellow : thingColors.cream} />
            <text y="-23" textAnchor="middle" className="scenery-text" style={{ fontSize: 17 }}>{name}</text>
          </g>
        )
      })}
    </g>
  )
}

// ---- part 1: a box for any type ----

export const TwoBoxes = () => (
  <>
    <GiftBox x={90} type="IntBox">5</GiftBox>
    <GiftBox x={240} type="TextBox" color="pink">jam</GiftBox>
  </>
)

// The empty label on the left becomes a real type on the right.
function Labelled({ type, value, color }: { type: string; value: string; color: ThingColor }) {
  return (
    <>
      <GiftBox x={70} type="T" color="cream" />
      <Arrow from={[128, 186]} to={[176, 186]} />
      <GiftBox x={246} type={type} color={color}>{value}</GiftBox>
      <Note x={246} y={122} lines={[`T = ${type}`]} color="green" />
    </>
  )
}
export const BoxOfNumber = () => <Labelled type="int" value="5" color="yellow" />
export const BoxOfText = () => <Labelled type="string" value="jam" color="pink" />
export const WrongThing = () => (
  <>
    <Note x={104} y={80} lines={['"jam"']} color="pink" />
    <Arrow from={[104, 90]} to={[104, 126]} />
    <GiftBox x={104} type="int" />
    <Sign x={236} y={200} ok={false} />
  </>
)

// ---- part 2: two hands, one is chosen ----

function Hands({ left, right, chosen, type }: { left: string; right: string; chosen: 'left' | 'right'; type: string }) {
  return (
    <>
      <Note x={170} y={56} lines={[`T = ${type}`]} color="green" />
      <Note x={90} y={136} lines={[left]} color={chosen === 'left' ? 'yellow' : 'cream'} />
      <Note x={250} y={136} lines={[right]} color={chosen === 'right' ? 'yellow' : 'cream'} />
      <Arrow from={chosen === 'left' ? [90, 148] : [250, 148]} to={chosen === 'left' ? [146, 186] : [194, 186]} />
      <Note x={170} y={232} lines={[chosen === 'left' ? left : right]} color="yellow" />
    </>
  )
}
export const LeftHand = () => <Hands left={'"tea"'} right={'"jam"'} chosen="left" type="string" />
export const RightHand = () => <Hands left="3" right="8" chosen="right" type="int" />
export const TypeWritten = () => <Hands left="3" right="8" chosen="left" type="double" />
export const WrongTypes = () => (
  <>
    <Note x={170} y={56} lines={['T = ?']} color="pink" />
    <Note x={90} y={146} lines={['string', '"tea"']} />
    <Note x={250} y={146} lines={['int', '5']} />
    <Sign x={170} y={226} ok={false} />
  </>
)

// ---- part 3: inside the angle brackets ----

export const WithNumbers = () => (
  <>
    <Note x={170} y={70} lines={['Add(T item)']} />
    <Arrow from={[170, 80]} to={[170, 118]} />
    <Note x={170} y={168} lines={['Add(int item)']} color="green" />
    <Note x={170} y={232} lines={['T = int']} color="yellow" />
  </>
)
export const TwoKinds = () => (
  <>
    <GiftBox x={92} type="string" color="pink">tea</GiftBox>
    <GiftBox x={238} type="int">3</GiftBox>
    <Note x={92} y={106} lines={['TLeft']} />
    <Note x={238} y={106} lines={['TRight']} />
  </>
)
export const GuestsAtTables = () => (
  <>
    {[['samo'], ['lale', 'noxud']].map((guests, row) => (
      <g key={row}>
        <text x="46" y={74 + row * 96} textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>{`[${row}]`}</text>
        <path className="scenery-line" d={`M78 ${100 + row * 96} H322`} strokeWidth="6" />
        {guests.map((guest, index) => (
          <Note key={guest} x={126 + index * 104} y={92 + row * 96} lines={[guest]} color={guest === 'lale' ? 'yellow' : 'cream'} />
        ))}
      </g>
    ))}
  </>
)

// ---- part 4: a dark bag, and a bag with a label ----

function Bag({ x, label, color, children }: { x: number; label: string; color: string; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${table})`} className="scenery-line">
      <path d="M-34 -106 Q-84 -48 -58 0 H58 Q84 -48 34 -106 Z" fill={color} />
      <path d="M-42 -112 H42 V-98 H-42 Z" fill="var(--wood-light)" />
      <path d={`M${-label.length * 5.5 - 9} -72 H${label.length * 5.5 + 9} V-44 H${-label.length * 5.5 - 9} Z`} fill="#fff8e7" />
      <text y="-52" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>{label}</text>
      {children}
    </g>
  )
}
const dark = '#8a6f63'

export const AnythingGoes = () => (
  <>
    <Bag x={98} label="object" color={dark} />
    <Note x={246} y={118} lines={['? + 1']} color="pink" />
    <Sign x={246} y={200} ok={false} />
  </>
)
export const CastBack = () => (
  <>
    <Bag x={98} label="object" color={dark} />
    <Arrow from={[134, 118]} to={[196, 84]} />
    <Note x={256} y={96} lines={['(int) 5']} color="green" />
    <Sign x={256} y={184} ok />
  </>
)
export const WrongCast = () => (
  <>
    <Bag x={98} label="object" color={dark} />
    <Arrow from={[134, 118]} to={[186, 84]} />
    <Note x={256} y={96} lines={['(int) "tea"']} color="pink" />
    <Sign x={256} y={184} ok={false} />
  </>
)
export const NumberedBag = () => (
  <>
    <Bag x={98} label="int" color={thingColors.teal} />
    <Arrow from={[134, 118]} to={[210, 84]} />
    <Note x={256} y={96} lines={['5 + 1']} color="green" />
    <Sign x={256} y={184} ok />
  </>
)

// ---- part 5: the rule at the door ----

function Door({ rule, children }: { rule?: string; children: ReactNode }) {
  return (
    <>
      {rule ? <Note x={170} y={50} lines={[rule]} color="yellow" /> : <Note x={170} y={50} lines={['where ... ?']} color="pink" />}
      {children}
    </>
  )
}
const rule = 'IComparable<T>'

export const NoRule = () => (
  <Door>
    <Note x={90} y={140} lines={['T a']} />
    <Note x={250} y={140} lines={['T b']} />
    <Note x={170} y={140} lines={['?']} color="pink" />
    <Sign x={170} y={222} ok={false} />
  </Door>
)
export const BiggerNumber = () => (
  <Door rule={rule}>
    <Note x={90} y={140} lines={['3']} />
    <Note x={250} y={140} lines={['8']} color="yellow" />
    <Note x={170} y={140} lines={['<']} />
    <Sign x={250} y={210} ok />
  </Door>
)
export const BiggerWord = () => (
  <Door rule={rule}>
    <Note x={74} y={140} lines={['"cake"']} />
    <Note x={262} y={140} lines={['"tea"']} color="yellow" />
    <Note x={170} y={140} lines={['<']} />
    <Sign x={262} y={210} ok />
  </Door>
)
export const TeaNotComparable = () => (
  <Door rule={rule}>
    <TeaGlass x={80} y={160} scale={1.3} />
    <TeaGlass x={260} y={160} scale={1.3} />
    <Note x={170} y={140} lines={['?']} color="pink" />
    <Sign x={170} y={222} ok={false} />
  </Door>
)
