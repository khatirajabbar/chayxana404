import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { ObjectCard } from '../../../scenery/ObjectCard'

const table = 236

// ---- the opening scene: three piles of paper, and then the wind ----

export function PapersProps({ shot }: { shot: number }) {
  // The wind has swapped the last two papers.
  const isMixed = shot > 1
  return (
    <g transform={shot === 1 ? 'rotate(-7 0 480)' : undefined}>
      <Note x={-62} y={493} scale={0.85} lines={['name', 'kamran']} />
      <Note x={14} y={493} scale={0.85} lines={['sugar', isMixed ? '41' : '2']} color={isMixed ? 'pink' : 'yellow'} />
      <Note x={76} y={493} scale={0.85} lines={['age', isMixed ? '2' : '41']} color={isMixed ? 'pink' : 'teal'} />
    </g>
  )
}

// ---- part 1: two lists, or one object ----

function TwoLists({ guests, children }: { guests: string[]; children?: ReactNode }) {
  return (
    <>
      <Note x={90} y={70} lines={['guests']} color="teal" />
      <Note x={90} y={150} lines={guests} />
      <Note x={250} y={70} lines={['sugar']} color="yellow" />
      <Note x={250} y={150} lines={['2', '0']} />
      <Arrow from={[146, 104]} to={[218, 104]} />
      <Arrow from={[146, 130]} to={[218, 130]} />
      {children}
    </>
  )
}
export const ListsInOrder = () => <TwoLists guests={['kamran', 'dolma']} />
export const ListsMixedUp = () => (
  <TwoLists guests={['dolma', 'kamran']}>
    <Sign x={182} y={218} ok={false} />
  </TwoLists>
)
export const OneGuest = () => <ObjectCard x={170} y={60} width={180} title="Guest" has={['Name: kamran', 'Sugar: 2']} />
export const GuestsMixedUp = () => (
  <>
    <ObjectCard x={86} y={50} width={156} title="Guest" has={['Name: dolma', 'Sugar: 0']} />
    <ObjectCard x={254} y={50} width={156} title="Guest" has={['Name: kamran', 'Sugar: 2']} />
    <Sign x={170} y={222} ok />
  </>
)

// ---- part 2: state and behaviour ----

const Samovar = ({ x = 100, water, chosen }: { x?: number; water: string; chosen: string }) => (
  <ObjectCard x={x} y={64} width={154} title="Samovar" has={[`Water: ${water}`]} does={['Pour()']} chosen={chosen} color="orange" />
)
export const HasWater = () => <Samovar x={170} water="2" chosen="Water: 2" />
export const PouredOne = () => (
  <>
    <Samovar water="2 → 1" chosen="Pour()" />
    <Arrow from={[186, 152]} to={[222, 152]} />
    <TeaGlass x={272} y={182} scale={1.3} />
  </>
)
export const PouredThree = () => (
  <>
    <Samovar water="0" chosen="Pour()" />
    <Arrow from={[186, 152]} to={[222, 152]} />
    <TeaGlass x={252} y={104} />
    <TeaGlass x={308} y={104} />
    <Note x={280} y={174} lines={['empty']} color="pink" />
  </>
)
export const TwoSamovars = () => (
  <>
    <Note x={86} y={48} lines={['samo']} />
    <Samovar x={86} water="1" chosen="Water: 1" />
    <Note x={254} y={48} lines={['guest']} />
    <Samovar x={254} water="2" chosen="Water: 2" />
  </>
)

// ---- part 3: from a sentence to a class ----

export const NounsFound = () => <ObjectCard x={170} y={60} width={180} title="Guest" has={['Name', 'Sugar']} />
export const VerbFound = () => (
  <ObjectCard x={170} y={46} width={180} title="Guest" has={['Name', 'Sugar: 1 → 2']} does={['AddSugar()']} chosen="AddSugar()" />
)
export const GuestAsksSamovar = () => (
  <>
    <ObjectCard x={72} y={70} width={124} title="Guest" does={['Order()']} chosen="Order()" />
    <Arrow from={[140, 124]} to={[178, 124]} />
    <ObjectCard x={258} y={54} width={148} title="Samovar" has={['Water: 2 → 1']} does={['Pour()']} chosen="Pour()" color="orange" />
  </>
)
export const TooManyClasses = () => (
  <>
    <ObjectCard x={72} y={70} width={124} title="Guest" has={['Sugar']} />
    <Arrow from={[140, 124]} to={[178, 124]} />
    <ObjectCard x={258} y={70} width={148} title="Sugar" has={['Amount: 2']} color="pink" />
  </>
)

// ---- part 4: the four pillars ----

// On every pillar a small sign: a lock, a family, two different drinks and a button.
const icons = [
  <path key="lock" d="M-13 0 h26 v20 h-26 Z M-8 0 v-7 q0 -9 8 -9 t8 9 v7" />,
  <path key="family" d="M-9 -16 h18 v14 h-18 Z M0 -2 v10 M-13 8 h12 v12 h-12 Z M3 8 h12 v12 h-12 Z M-7 8 h16" />,
  <path key="drinks" d="M-15 -8 h11 l-2 24 h-7 Z M3 -14 h11 v30 h-11 Z M3 -4 h11" />,
  <path key="button" d="M-15 8 h30 v11 h-30 Z M-9 8 v-8 h18 v8 M0 -20 v13 M-6 -12 l6 6 l6 -6" />,
]

function Pillars({ number, name }: { number: number; name: string }) {
  return (
    <g className="scenery-line">
      <path d="M170 6 L326 62 H14 Z" fill="#d8432f" />
      <text x="170" y="50" textAnchor="middle" className="scenery-text" style={{ fontSize: 22, fill: '#fff8e7' }}>OOP</text>
      {icons.map((icon, index) => (
        <g key={index} transform={`translate(${50 + index * 80} 62)`}>
          <path d="M-24 0 H24 V124 H-24 Z" fill={index + 1 === number ? '#ffc928' : '#fff3d6'} />
          <text x="0" y="28" textAnchor="middle" className="scenery-text" style={{ fontSize: 20 }}>{index + 1}</text>
          <g transform="translate(0 70)" strokeWidth="3.5" fill="#fff8e7">{icon}</g>
        </g>
      ))}
      <path d={`M10 186 H330 V${table - 6} H10 Z`} fill="#5cbcb3" />
      <text x="170" y="216" textAnchor="middle" className="scenery-text" style={{ fontSize: 22 }}>{`${number}. ${name}`}</text>
    </g>
  )
}
export const Encapsulated = () => <Pillars number={1} name="encapsulation" />
export const Inherited = () => <Pillars number={2} name="inheritance" />
export const ManyShapes = () => <Pillars number={3} name="polymorphism" />
export const Abstracted = () => <Pillars number={4} name="abstraction" />
