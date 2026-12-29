import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'

// ---- the opening scene: the repaired bill ----

export const BillProps = ({ shot }: { shot: number }) => (
  <Note x={-62} y={492} lines={shot === 0 ? ['1 = 2'] : ['1 = 2', '5 = 0']} color={shot === 0 ? 'cream' : 'pink'} scale={0.95} />
)

// A sheet with a coloured name on top. The colour of the test: green passed, pink failed.
type SheetProps = { x?: number; y?: number; width?: number; height: number; name: string; color: ThingColor; children?: ReactNode }
const Sheet = ({ x = 30, y = 16, width = 280, height, name, color, children }: SheetProps) => (
  <>
    <Box x={x} y={y} width={width} height={height} fill="#fff8e7" />
    <Box x={x} y={y} width={width} height={34} fill={thingColors[color]} />
    <Words x={x + width / 2} y={y + 23}>{name}</Words>
    {children}
  </>
)

// ---- part 1: what was expected, and what came ----

function Compare({ expected, actual, ok }: { expected: string; actual: string; ok: boolean }) {
  return (
    <>
      <Sheet height={130} name="Total(2)" color={ok ? 'green' : 'pink'}>
        <Words x={100} y={82}>expected</Words>
        <Words x={240} y={82}>actual</Words>
        <Words x={100} y={124} size={34}>{expected}</Words>
        <Words x={240} y={124} size={34}>{actual}</Words>
      </Sheet>
      <Sign x={170} y={218} ok={ok} />
    </>
  )
}
export const OneFact = () => <Compare expected="4" actual="4" ok />
export const WrongPrice = () => <Compare expected="4" actual="6" ok={false} />
export const NoAssert = () => <Compare expected="…" actual="6" ok />
export const EmptyTest = () => (
  <>
    <Sheet x={24} width={136} height={130} name="TeaHouse" color="teal"><Words x={92} y={106}>code</Words></Sheet>
    <Sheet x={196} width={124} height={130} name=".Tests" color="yellow"><Words x={258} y={106}>[Fact]</Words></Sheet>
    <Arrow from={[192, 172]} to={[104, 172]} />
    <Words x={170} y={212}>reference</Words>
  </>
)

// ---- part 2: numbers on both sides of a border ----

type Row = { glasses: string; result: string; ok: boolean }
const Rows = ({ rows }: { rows: Row[] }) => (
  <>
    {rows.map(({ glasses, result, ok }, index) => (
      <g key={glasses}>
        <Box x={36} y={30 + index * 96} width={196} height={70} fill={thingColors[ok ? 'green' : 'pink']} />
        <Words x={78} y={74 + index * 96} size={28}>{glasses}</Words>
        <Arrow from={[108, 65 + index * 96]} to={[140, 65 + index * 96]} />
        <Words x={186} y={74 + index * 96} size={28}>{result}</Words>
        <Sign x={276} y={92 + index * 96} ok={ok} />
      </g>
    ))}
  </>
)
export const EasyRows = () => <Rows rows={[{ glasses: '2', result: '4', ok: true }, { glasses: '10', result: '18', ok: true }]} />
export const BorderFails = () => <Rows rows={[{ glasses: '4', result: '8', ok: true }, { glasses: '5', result: '10', ok: false }]} />
export const ThrowsRow = () => (
  <>
    <Sheet height={120} name="Total(-1)" color="green"><Words x={170} y={100} size={20}>ArgumentException</Words></Sheet>
    <Sign x={170} y={212} ok />
  </>
)

// ---- part 3: the three steps, and where we are ----

const steps: [string, number, ThingColor][] = [['red', 66, 'pink'], ['green', 158, 'green'], ['refactor', 262, 'teal']]
const Steps = ({ now, children }: { now: string[]; children: ReactNode }) => (
  <>
    {steps.map(([name, x, color]) => (
      <g key={name}>
        <Box x={x - (name === 'refactor' ? 54 : 40)} y={20} width={name === 'refactor' ? 108 : 80} height={46} fill={now.includes(name) ? thingColors[color] : '#fff8e7'} dashed={!now.includes(name)} />
        <Words x={x} y={49}>{name}</Words>
      </g>
    ))}
    {children}
  </>
)
const Orders = ({ rows }: { rows: [string, string, boolean][] }) => (
  <>
    {rows.map(([order, result, ok], index) => (
      <g key={order}>
        <Words x={106} y={110 + index * 46} size={24}>{order}</Words>
        <Arrow from={[134, 102 + index * 46]} to={[168, 102 + index * 46]} />
        <Words x={200} y={110 + index * 46} size={24}>{result}</Words>
        <Sign x={256} y={122 + index * 46} scale={0.8} ok={ok} />
      </g>
    ))}
  </>
)
export const RedStep = () => <Steps now={['red']}><Orders rows={[['10', '10', false]]} /></Steps>
export const GreenStep = () => <Steps now={['green']}><Orders rows={[['10', '13', true]]} /></Steps>
export const RedAgain = () => <Steps now={['red']}><Orders rows={[['10', '13', true], ['19', '22', true], ['20', '23', false]]} /></Steps>
export const StillGreen = () => <Steps now={['green', 'refactor']}><Orders rows={[['10', '13', true], ['19', '22', true], ['20', '20', true]]} /></Steps>

// ---- parts 4 and 5: the cash desk asks a card ----

function Desk({ desk = 'Till', card, call, answer, result, color, ok }: { desk?: string; card: string; call: string; answer: string; result: string; color: ThingColor; ok: boolean }) {
  return (
    <>
      <Box x={28} y={30} width={88} height={100} fill={thingColors.orange} />
      <Words x={72} y={86} size={20}>{desk}</Words>
      <Words x={160} y={48}>{call}</Words>
      <Arrow from={[122, 62]} to={[196, 62]} />
      <Arrow from={[200, 104]} to={[126, 104]} />
      <Words x={160} y={128}>{answer}</Words>
      <Box x={206} y={30} width={118} height={100} fill={thingColors[color]} />
      <Words x={265} y={86}>{card}</Words>
      <Words x={130} y={200} size={24}>{result}</Words>
      <Sign x={250} y={218} ok={ok} />
    </>
  )
}
export const CardSaysYes = () => <Desk card="FakeCard" call="Pay(4)" answer="true" result="tea" color="yellow" ok />
export const CardSaysNo = () => <Desk card="FakeCard" call="Pay(4)" answer="false" result="no tea" color="yellow" ok />
export const CallsCounted = () => <Desk card="Calls = 1" call="Pay(0)" answer="true" result="Calls: 0 ?" color="pink" ok={false} />
export const RealCardPicture = () => <Desk card="RealCard" call="Pay(4)" answer="…" result="− 4 manat" color="blue" ok={false} />
export const LibraryCard = () => <Desk card="Substitute" call="Pay(4)" answer="true" result="tea" color="teal" ok />
export const NoSuchCall = () => <Desk card="Substitute" call="Pay(4)" answer="false" result="Pay(7) ?" color="pink" ok={false} />
export const FalsePraise = () => (
  <>
    <Box x={24} y={24} width={132} height={104} fill={thingColors.teal} />
    <Words x={90} y={66}>Substitute</Words>
    <Words x={90} y={100} size={22}>“tea”</Words>
    <Sign x={90} y={196} ok />
    <Box x={190} y={24} width={126} height={104} fill="none" dashed />
    <Words x={253} y={66}>Till</Words>
    <Words x={253} y={100}>Exception</Words>
    <Words x={253} y={184} size={36}>?</Words>
  </>
)

// ---- part 6: what a test holds on to ----

function Text({ wanted, ok }: { wanted: string; ok: boolean }) {
  return (
    <>
      <Sheet height={86} name="Receipt" color="teal"><Words x={170} y={82}>Thank you! … 4 manat.</Words></Sheet>
      <Box x={30} y={122} width={196} height={60} fill={thingColors[ok ? 'green' : 'pink']} />
      <Words x={128} y={158}>{wanted}</Words>
      <Sign x={274} y={178} ok={ok} />
    </>
  )
}
export const AnotherWord = () => <Text wanted="Thanks! …" ok={false} />
export const PriceOnly = () => <Text wanted="4 manat" ok />
export const SameShelf = () => (
  <>
    <Words x={76} y={40}>test 1</Words>
    <Words x={264} y={40}>test 2</Words>
    <Arrow from={[84, 52]} to={[124, 88]} />
    <Arrow from={[256, 52]} to={[216, 88]} />
    <Sheet x={86} y={96} width={168} height={84} name="static" color="pink"><Words x={170} y={164}>tea, cake</Words></Sheet>
    <Sign x={170} y={236} scale={0.9} ok={false} />
  </>
)
export const OwnShelf = () => (
  <>
    <Sheet x={24} y={40} width={132} height={104} name="test 1" color="green"><Words x={90} y={118}>tea</Words></Sheet>
    <Sheet x={184} y={40} width={132} height={104} name="test 2" color="green"><Words x={250} y={118}>cake</Words></Sheet>
    <Sign x={90} y={208} ok />
    <Sign x={250} y={208} ok />
  </>
)
