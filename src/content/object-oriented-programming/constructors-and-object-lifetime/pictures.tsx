import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { ObjectCard } from '../../../scenery/ObjectCard'

// ---- the opening scene: an order without a name ----

export const EmptyOrderProps = ({ shot }: { shot: number }) => (
  <Note x={-34} y={493} scale={0.9} lines={shot === 5 ? ['guest: lale', 'sugar: ?'] : ['guest: ?', 'sugar: ?']} color={shot === 0 ? 'cream' : 'pink'} />
)

// ---- part 1: the constructor ----

// The values go in, and a finished object comes out.
export const FilledIn = () => (
  <>
    <Note x={64} y={164} lines={['"dolma"', '2']} color="yellow" />
    <Arrow from={[120, 132]} to={[156, 132]} />
    <ObjectCard x={250} y={72} width={166} title="Order" has={['Guest: dolma', 'Sugar: 2']} />
  </>
)
export const TwoOrders = () => (
  <>
    <ObjectCard x={86} y={72} width={156} title="Order" has={['Guest: dolma', 'Sugar: 2']} />
    <ObjectCard x={254} y={72} width={156} title="Order" has={['Guest: samo', 'Sugar: 0']} />
  </>
)

// Steps under each other, in the order in which they happen.
function Steps({ steps, chosen, children }: { steps: string[]; chosen?: number; children?: ReactNode }) {
  return (
    <>
      {steps.map((step, index) => (
        <g key={index}>
          <Note x={170} y={54 + index * 68} lines={[step]} color={index === chosen ? 'yellow' : 'cream'} />
          {index > 0 && <Arrow from={[170, -12 + index * 68]} to={[170, 6 + index * 68]} />}
        </g>
      ))}
      {children}
    </>
  )
}
export const RunsAtNew = () => <Steps steps={['before', 'new Order("dolma")', 'after']} chosen={1} />

// ---- part 2: the default constructor ----

const Constructors = ({ title, list, children }: { title: string; list: string[]; children?: ReactNode }) => (
  <>
    <Note x={170} y={52} lines={['new Cup()']} color="yellow" />
    <Arrow from={[170, 62]} to={[170, 88]} />
    <ObjectCard x={170} y={96} width={170} title={title} does={list} />
    {children}
  </>
)
export const FreeOne = () => (
  <Constructors title="class Cup" list={['Cup()']}>
    <Sign x={292} y={164} ok />
  </Constructors>
)
export const FreeOneGone = () => (
  <Constructors title="class Cup" list={['Cup(int size)']}>
    <Sign x={292} y={164} ok={false} />
  </Constructors>
)
export const WrittenBack = () => (
  <Constructors title="class Cup" list={['Cup()', 'Cup(int size)']}>
    <Sign x={292} y={164} ok />
  </Constructors>
)

// ---- part 3: overloads and this(...) ----

function Overloads({ called, sugar, passes = true }: { called: 1 | 2; sugar: number; passes?: boolean }) {
  const names = ['Order(guest)', 'Order(guest, sugar)']
  const isShort = called === 1
  return (
    <>
      <Note x={170} y={52} lines={[names[0]]} color={isShort ? 'yellow' : 'cream'} />
      {isShort && passes && <Arrow from={[170, 60]} to={[170, 80]} />}
      <Note x={170} y={128} lines={[names[1]]} color={!isShort || passes ? 'yellow' : 'cream'} />
      {(!isShort || passes) && <Arrow from={[170, 138]} to={[170, 162]} />}
      <Note x={170} y={214} lines={[`Sugar: ${sugar}`]} color={isShort && !passes ? 'pink' : 'green'} />
      {isShort && !passes && (
        <g className="scenery-line" fill="none">
          <path d="M90 32 H34 V194 H108" />
          <path d="M-13 -9 L0 0 L-13 9" transform="translate(112 194)" />
        </g>
      )}
    </>
  )
}
export const FullOne = () => <Overloads called={2} sugar={2} />
export const ShortOne = () => <Overloads called={1} sugar={1} />
export const ShortForgets = () => <Overloads called={1} sugar={0} passes={false} />
export const WhichRunsFirst = () => <Steps steps={['this(guest, 1)', 'full', 'short']} chosen={1} />

// ---- part 4: object initializers ----

export const FilledByName = () => (
  <>
    <Note x={76} y={170} lines={['Sugar = 2', 'Lemon = 1']} color="yellow" />
    <Arrow from={[146, 138]} to={[178, 138]} />
    <ObjectCard x={258} y={78} width={144} title="Tea" has={['Sugar: 2', 'Lemon: 1']} />
  </>
)
export const InitializerLast = () => <Steps steps={['Tea(1)', '{ Sugar = 3 }', 'Sugar: 3']} chosen={1} />
export const ClosedAfterBirth = () => (
  <>
    <ObjectCard x={120} y={84} width={164} title="Tea" has={['Sugar: 2']} />
    <Note x={276} y={106} lines={['= 5']} color="pink" />
    <Sign x={276} y={176} ok={false} />
  </>
)
export const SomethingMissing = () => (
  <>
    <ObjectCard x={130} y={74} width={184} title="Tea" has={['Name: ?', 'Sugar: 2']} chosen="Name: ?" />
    <Sign x={280} y={156} ok={false} />
  </>
)

// ---- part 5: who can still be reached ----

const Name = ({ x, name }: { x: number; name: string }) => <Note x={x} y={64} lines={[name]} color="teal" />
const Nothing = ({ x }: { x: number }) => <Note x={x} y={130} lines={['null']} color="pink" />

export const StillReached = () => (
  <>
    <Name x={90} name="first" />
    <Nothing x={90} />
    <Name x={240} name="second" />
    <Arrow from={[240, 76]} to={[240, 124]} />
    <TeaGlass x={240} y={204} scale={1.4} />
  </>
)
export const NobodyKnowsIt = () => (
  <>
    <Name x={60} name="first" />
    <Nothing x={60} />
    <Name x={162} name="second" />
    <Nothing x={162} />
    <g opacity="0.45">
      <TeaGlass x={276} y={204} scale={1.4} />
    </g>
    <Note x={276} y={104} lines={['?']} color="cream" />
  </>
)
export const ListHoldsIt = () => (
  <>
    <Name x={70} name="mine" />
    <Nothing x={70} />
    <ObjectCard x={230} y={28} width={130} title="table" has={['0']} color="orange" />
    <Arrow from={[230, 110]} to={[230, 144]} />
    <TeaGlass x={230} y={222} scale={1.35} />
  </>
)

// ---- part 6: using and Dispose ----

export const ClosedAtTheBrace = () => <Steps steps={['tea', 'Dispose()', 'next guest']} chosen={1} />
export const NeverClosed = () => (
  <Steps steps={['tea', 'next guest']}>
    <Note x={132} y={210} lines={['Dispose()']} color="pink" />
    <Sign x={230} y={214} ok={false} />
  </Steps>
)
export const ClosedAnyway = () => <Steps steps={['throw', 'Dispose()', 'catch']} chosen={1} />
export const ClosedAtTheEnd = () => <Steps steps={['tea', 'next guest', 'Dispose()']} chosen={2} />
