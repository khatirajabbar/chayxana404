import type { ReactNode } from 'react'
import { ObjectCard } from '../../../scenery/ObjectCard'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import type { ThingColor } from '../../../scenery/Thing'

// ---- the opening scene: a tower of glasses that does not like the greeting of the wind ----

const Lying = ({ x, turned }: { x: number; turned: number }) => (
  <g transform={`translate(${x} 484) rotate(${turned})`}>
    <TeaGlass x={0} y={0} scale={0.8} />
  </g>
)
export const TowerProps = ({ shot }: { shot: number }) => (
  <>
    <TeaGlass x={-32} y={493} scale={0.8} />
    {shot < 4 ? (
      <>
        <TeaGlass x={8} y={493} scale={0.8} />
        <TeaGlass x={-12} y={452} scale={0.8} />
      </>
    ) : (
      <>
        <Lying x={4} turned={82} />
        <Lying x={64} turned={98} />
      </>
    )}
  </>
)

// ---- part 1: virtual and override ----

type GreetingProps = { derived?: string; used: 'base' | 'derived' | 'both'; answer?: string[]; children?: ReactNode }

// The base class on top, the derived class under it, and what comes out of the one that ran.
function Greeting({ derived, used, answer, children }: GreetingProps) {
  const y = used === 'base' ? 68 : 190
  return (
    <>
      <ObjectCard x={98} y={12} width={172} title="Guest" does={['Greet()']} chosen={used === 'derived' ? undefined : 'Greet()'} />
      <Arrow from={[98, 130]} to={[98, 94]} />
      <ObjectCard x={98} y={134} width={172} title="Wind" does={derived ? [derived] : []} chosen={used === 'base' ? undefined : derived} color="purple" />
      {answer && (
        <>
          <Arrow from={[188, y]} to={[214, y]} />
          <Note x={270} y={y + (answer.length * 25 + 17) / 2} lines={answer} color="green" />
        </>
      )}
      {children}
    </>
  )
}
export const BaseAnswers = () => <Greeting used="base" answer={['hello']} />
export const OwnAnswer = () => <Greeting derived="Greet()" used="derived" answer={['whoosh']} />
export const BothAnswers = () => <Greeting derived="Greet()" used="both" answer={['hello,', 'whoosh']} />
export const NotAllowed = () => (
  <Greeting derived="override" used="derived">
    <Sign x={260} y={150} ok={false} />
  </Greeting>
)

// ---- part 2: one list, different objects ----

type Row = { who: string; says: string; color?: ThingColor }
const Rows = ({ rows }: { rows: Row[] }) => (
  <>
    {rows.map(({ who, says, color = 'cream' }, index) => (
      <g key={who} transform={`translate(0 ${index * 66})`}>
        <Note x={86} y={66} lines={[who]} color={color} />
        <Arrow from={[134, 45]} to={[180, 45]} />
        <Note x={238} y={66} lines={[says]} color={says === '?' ? 'pink' : 'green'} />
      </g>
    ))}
  </>
)
export const TwoInLine = () => <Rows rows={[{ who: 'Wind', says: 'whoosh' }, { who: 'Goat', says: 'meh' }]} />
export const ThirdArrives = () => (
  <Rows rows={[{ who: 'Wind', says: 'whoosh' }, { who: 'Goat', says: 'meh' }, { who: 'Seal', says: 'arf', color: 'yellow' }]} />
)
export const ListOfNames = () => (
  <Rows rows={[{ who: '"wind"', says: 'whoosh' }, { who: '"goat"', says: 'meh' }, { who: '"seal"', says: '?', color: 'yellow' }]} />
)
export const SameVariable = () => (
  <>
    <Note x={56} y={138} lines={['one']} color="yellow" />
    <Arrow from={[92, 108]} to={[126, 78]} />
    <Arrow from={[92, 126]} to={[126, 158]} />
    <Note x={170} y={84} lines={['Goat']} />
    <Note x={170} y={186} lines={['Wind']} />
    <Note x={276} y={84} lines={['meh']} color="green" />
    <Note x={276} y={186} lines={['whoosh']} color="green" />
  </>
)

// ---- part 3: hiding. What counts: the object, or the type of the variable? ----

function CoatOrFace({ byObject, says }: { byObject: boolean; says: string }) {
  const x = byObject ? 256 : 70
  return (
    <>
      <Note x={70} y={94} lines={['Guest one']} color={byObject ? 'cream' : 'yellow'} />
      <Arrow from={[142, 74]} to={[172, 74]} />
      <ObjectCard x={256} y={32} width={150} title="Seal" does={['Greet()']} chosen={byObject ? 'Greet()' : undefined} color="green" />
      <Arrow from={[x, byObject ? 120 : 104]} to={[x, 154]} />
      <Note x={x} y={204} lines={[says]} color={byObject ? 'green' : 'pink'} />
    </>
  )
}
export const FaceCounts = () => <CoatOrFace byObject says="arf" />
export const CoatCounts = () => <CoatOrFace byObject={false} says="hello" />
export const TwoAnswers = () => (
  <>
    <ObjectCard x={170} y={14} width={150} title="Seal" color="green" />
    <Note x={82} y={138} lines={['Seal dolma']} />
    <Arrow from={[90, 92]} to={[122, 64]} />
    <Note x={256} y={138} lines={['Guest one']} />
    <Arrow from={[248, 92]} to={[218, 64]} />
    <Note x={82} y={214} lines={['arf']} color="green" />
    <Note x={256} y={214} lines={['hello']} color="pink" />
  </>
)

// ---- part 4: is ----

function Asked({ object, question, ok, result }: { object: string; question: string; ok: boolean; result: string }) {
  return (
    <>
      <Note x={62} y={118} lines={[object]} color="orange" />
      <Arrow from={[100, 97]} to={[128, 97]} />
      <Note x={194} y={118} lines={[question]} color="yellow" />
      <Sign x={300} y={122} ok={ok} />
      <Arrow from={[194, 128]} to={[194, 156]} />
      <Note x={194} y={206} lines={[result]} color={ok ? 'green' : 'cream'} />
    </>
  )
}
export const ItIsAGoat = () => <Asked object="Goat" question="is Goat" ok result="crunch" />
export const NotAGoat = () => <Asked object="Seal" question="is Goat" ok={false} result="no goat" />
export const BaseCatchesAll = () => <Asked object="Goat" question="is Guest" ok result="guest" />

// ---- part 5: overloading and overriding ----

export const TwoButtons = () => (
  <>
    <ObjectCard x={110} y={60} width={176} title="Samovar" does={['Pour()', 'Pour(int cups)']} color="orange" />
    <Arrow from={[202, 116]} to={[230, 116]} />
    <Note x={282} y={136} lines={['1 cup']} color="green" />
    <Arrow from={[202, 150]} to={[230, 172]} />
    <Note x={282} y={194} lines={['3 cups']} color="green" />
  </>
)
const TwoSamovars = ({ derived, children }: { derived: string; children: ReactNode }) => (
  <>
    <ObjectCard x={110} y={12} width={176} title="Samovar" does={['Pour()']} color="orange" />
    <Arrow from={[110, 130]} to={[110, 94]} />
    <ObjectCard x={110} y={134} width={176} title="IceSamovar" does={[derived]} chosen={derived} color="blue" />
    {children}
  </>
)
export const SameButtonNewTea = () => (
  <TwoSamovars derived="Pour()">
    <Arrow from={[202, 190]} to={[230, 190]} />
    <Note x={276} y={211} lines={['iced']} color="green" />
  </TwoSamovars>
)
export const NoSuchButton = () => (
  <TwoSamovars derived="Pour(int cups)">
    <Sign x={260} y={146} ok={false} />
  </TwoSamovars>
)
