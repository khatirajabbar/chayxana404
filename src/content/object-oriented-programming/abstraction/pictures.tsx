import type { ReactNode } from 'react'
import { ObjectCard } from '../../../scenery/ObjectCard'
import { Arrow, Note, Sign } from '../../../scenery/props'
import type { ThingColor } from '../../../scenery/Thing'

// ---- the opening scene: somebody orders "a drink", and gets exactly that ----

// A tea glass with nothing in it. x is its middle and y the table.
const EmptyGlass = ({ x, y }: { x: number; y: number }) => (
  <g className="scenery-line" transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy="-3" rx="26" ry="6" fill="#fff8e7" />
    <path d="M-15 -52 C-13 -36 -9 -34 -10 -28 C-20 -18 -16 -6 0 -6 C16 -6 20 -18 10 -28 C9 -34 13 -36 15 -52 Z" fill="#fff" fillOpacity="0.55" />
  </g>
)
export const DrinkProps = ({ shot }: { shot: number }) =>
  shot < 3 ? null : (
    <>
      <EmptyGlass x={-26} y={493} />
      <Note x={48} y={493} scale={0.9} lines={['Drink']} color="yellow" />
    </>
  )

// ---- part 1: a class that is too general to make objects of ----

type OrderedProps = { order: string; title: string; ok: boolean; color?: ThingColor }

const Ordered = ({ order, title, ok, color = 'yellow' }: OrderedProps) => (
  <>
    <ObjectCard x={116} y={20} width={196} title={title} has={['Sugar: 1']} color={color} />
    <Arrow from={[116, 142]} to={[116, 102]} />
    <Note x={116} y={190} lines={[order]} />
    <Sign x={276} y={104} ok={ok} />
  </>
)
export const NobodyKnowsWhat = () => <Ordered order="new Drink()" title="Drink" ok />
export const TooGeneral = () => <Ordered order="new Drink()" title="abstract Drink" ok={false} color="pink" />
export const RealTea = () => (
  <>
    <ObjectCard x={116} y={20} width={196} title="abstract Drink" has={['Sugar: 1']} />
    <Arrow from={[116, 142]} to={[116, 102]} />
    <Note x={116} y={190} lines={['new Tea()']} color="green" />
    <Sign x={276} y={190} ok />
  </>
)

// ---- part 2: abstract methods ----

type FamilyProps = { base: string[]; derived: string; own?: string; used?: string; children?: ReactNode }

// The abstract class with its open question on top, and the class that has to answer it below.
const Family = ({ base, derived, own, used, children }: FamilyProps) => (
  <>
    <ObjectCard x={114} y={4} width={200} title="Drink" does={base} chosen={used} />
    <Arrow from={[114, base.length * 32 + 88]} to={[114, base.length * 32 + 54]} />
    <ObjectCard x={114} y={base.length * 32 + 92} width={200} title={derived} does={own ? [own] : []} chosen={own} color="orange" />
    {children}
  </>
)
const Answer = ({ y, lines }: { y: number; lines: string[] }) => <Note x={278} y={y} lines={lines} color="green" />

export const TeaAnswers = () => (
  <Family base={['Serve() ?']} derived="Tea" own="Serve()">
    <Answer y={196} lines={['glass']} />
  </Family>
)
export const JuiceForgot = () => (
  <Family base={['Serve() ?']} derived="Juice">
    <Sign x={274} y={170} ok={false} />
  </Family>
)
export const JuiceForgotQuietly = () => (
  <Family base={['Serve()']} derived="Juice" used="Serve()">
    <Note x={274} y={82} lines={['?']} color="pink" />
  </Family>
)
export const SharedPart = () => (
  <Family base={['Bring()', 'Serve() ?']} derived="Tea" own="Serve()">
    <Answer y={100} lines={['here:', 'glass']} />
  </Family>
)

// ---- part 3: an interface ----

// The contract on top, and who signed it below.
const Contract = ({ title, does, x = 170 }: { title: string; does: string; x?: number }) => (
  <ObjectCard x={x} y={8} width={150} title={title} does={[does]} color="yellow" />
)
export const SamoSigned = () => (
  <>
    <Contract title="ISinger" does="Sing()" x={112} />
    <Arrow from={[112, 130]} to={[112, 92]} />
    <ObjectCard x={112} y={134} width={150} title="Samovar" does={['Sing()']} chosen="Sing()" color="orange" />
    <Note x={264} y={212} lines={['wheee']} color="green" />
  </>
)
export const SignedButSilent = () => (
  <>
    <Contract title="ISinger" does="Sing()" x={112} />
    <Arrow from={[112, 130]} to={[112, 92]} />
    <ObjectCard x={112} y={134} width={150} title="Samovar" color="orange" />
    <Sign x={260} y={180} ok={false} />
  </>
)
export const Choir = () => (
  <>
    <Contract title="ISinger" does="Sing()" />
    <Arrow from={[92, 142]} to={[132, 94]} />
    <Arrow from={[248, 142]} to={[208, 94]} />
    <Note x={86} y={186} lines={['Samovar']} color="orange" />
    <Note x={254} y={186} lines={['Goat']} />
    <Note x={86} y={234} lines={['wheee']} color="green" />
    <Note x={254} y={234} lines={['meh']} color="green" />
  </>
)
export const TwoContracts = () => (
  <>
    <Contract title="ISinger" does="Sing()" x={86} />
    <Contract title="IHeater" does="Heat()" x={250} />
    <Arrow from={[140, 144]} to={[104, 94]} />
    <Arrow from={[196, 144]} to={[232, 94]} />
    <Note x={168} y={190} lines={['Samovar']} color="orange" />
    <Sign x={274} y={200} ok />
  </>
)

// ---- part 4: a kitchen that only knows the interface ----

// The type of the parameter is the shape of the socket, and the class is what gets plugged in.
function Plugged({ socket, plug, says }: { socket: string; plug: string; says?: string }) {
  return (
    <>
      <Note x={170} y={58} lines={[`Boil(${socket})`]} color="yellow" />
      <Arrow from={[170, 104]} to={[170, 68]} />
      <Note x={170} y={152} lines={[plug]} color="orange" />
      {says ? <Note x={170} y={222} lines={[says]} color="green" /> : <Sign x={170} y={222} ok={false} />}
    </>
  )
}
export const SamoPlugged = () => <Plugged socket="IHeater" plug="Samovar" says="slow and tasty" />
export const KettlePlugged = () => <Plugged socket="IHeater" plug="Kettle" says="click" />
export const OnlySamoFits = () => <Plugged socket="Samovar" plug="Kettle" />
export const FakePlugged = () => <Plugged socket="IHeater" plug="FakeHeater" says="not hot" />

// ---- part 5: which one, and when ----

export const SharedPrice = () => (
  <>
    <ObjectCard x={170} y={10} width={200} title="abstract Drink" has={['Price: 2']} chosen="Price: 2" />
    <Arrow from={[92, 142]} to={[132, 94]} />
    <Arrow from={[248, 142]} to={[208, 94]} />
    <Note x={86} y={190} lines={['Tea']} color="orange" />
    <Note x={254} y={190} lines={['Juice']} color="orange" />
  </>
)
export const NoFieldInContract = () => (
  <>
    <ObjectCard x={116} y={70} width={180} title="ICold" has={['int Ice']} chosen="int Ice" color="yellow" />
    <Sign x={268} y={134} ok={false} />
  </>
)
export const TwoParents = () => (
  <>
    <Note x={86} y={62} lines={['Drink']} color="teal" />
    <Note x={254} y={62} lines={['Plant']} color="teal" />
    <Arrow from={[140, 144]} to={[104, 74]} />
    <Arrow from={[196, 144]} to={[232, 74]} />
    <Note x={168} y={190} lines={['Tea']} color="orange" />
    <Sign x={250} y={196} ok={false} />
  </>
)
export const ParentAndContract = () => (
  <>
    <Note x={86} y={62} lines={['Drink']} color="teal" />
    <Note x={254} y={62} lines={['ICold']} color="yellow" />
    <Arrow from={[140, 144]} to={[104, 74]} />
    <Arrow from={[196, 144]} to={[232, 74]} />
    <Note x={168} y={190} lines={['IceTea']} color="orange" />
    <Sign x={270} y={196} ok />
  </>
)
