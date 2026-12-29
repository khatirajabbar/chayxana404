import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'

// ---- the opening scene: every piece was checked alone ----

export const TestProps = ({ shot }: { shot: number }) => (
  <Note x={-62} y={492} lines={shot < 2 ? ['lid: ok', 'pot: ok'] : ['lid + pot:', '???']} color={shot < 2 ? 'green' : 'pink'} scale={0.85} />
)

// ---- parts 1, 2 and 5: pieces in a row, from the test to the last one ----

type Piece = [string, ThingColor | 'none']
function Row({ pieces, answer, ok, broken }: { pieces: Piece[]; answer: string; ok: boolean; broken?: number }) {
  // Three pieces are narrower than two, and the last one has the longest name.
  const widths = pieces.length === 3 ? [78, 72, 104] : pieces.length === 2 ? [120, 126] : [126]
  const gap = pieces.length === 3 ? 20 : 48
  const left = (index: number) => (pieces.length === 1 ? 107 : 28 + widths.slice(0, index).reduce((sum, width) => sum + width + gap, 0))
  return (
    <>
      {pieces.map(([name, color], index) => (
        <g key={name}>
          <Box x={left(index)} y={36} width={widths[index]} height={72} fill={color === 'none' ? 'none' : thingColors[color]} dashed={color === 'none'} />
          <Words x={left(index) + widths[index] / 2} y={78} size={17}>{name}</Words>
          {index > 0 && broken !== index && <Arrow from={[left(index) - gap + 2, 72]} to={[left(index) - 3, 72]} />}
          {broken === index && <Words x={left(index) - gap / 2} y={82} size={26}>✕</Words>}
        </g>
      ))}
      <Words x={134} y={180} size={22}>{answer}</Words>
      <Sign x={274} y={194} ok={ok} />
    </>
  )
}
export const BillAlone = () => <Row pieces={[['Bill', 'yellow']]} answer="8" ok />
export const BrokenWire = () => <Row pieces={[['client', 'blue'], ['route', 'teal'], ['Bill', 'yellow']]} broken={2} answer="500" ok={false} />
export const BillWired = () => <Row pieces={[['client', 'blue'], ['route', 'teal'], ['Bill', 'yellow']]} answer="200" ok />
export const PageText = () => <Row pieces={[['client', 'blue'], ['GET /', 'teal']]} answer="hot tea" ok />
export const NoPage = () => <Row pieces={[['client', 'blue'], ['milkshake', 'none']]} answer="404" ok />
export const JsonAnswer = () => <Row pieces={[['Price', 'blue'], ['"price": 2', 'teal']]} answer="2" ok />
export const CopyOfField = () => <Row pieces={[['Price', 'blue'], ['"cost": 2', 'pink']]} broken={1} answer="0" ok={false} />
export const PlayMoney = () => <Row pieces={[['client', 'blue'], ['/buy/4', 'teal'], ['FakeCard', 'yellow']]} answer="tea" ok />
export const BankCalled = () => <Row pieces={[['client', 'blue'], ['/buy/4', 'teal'], ['RealCard', 'pink']]} answer="500" ok={false} />

// ---- parts 3 and 4: what is inside the database ----

function Table({ x, y = 24, width = 130, name, rows, color = 'teal', dashed = false }: { x: number; y?: number; width?: number; name: string; rows: string[]; color?: ThingColor; dashed?: boolean }) {
  return (
    <>
      <Box x={x} y={y} width={width} height={34} fill={thingColors[color]} dashed={dashed} />
      <Words x={x + width / 2} y={y + 23}>{name}</Words>
      {rows.map((row, index) => (
        <g key={index}>
          <Box x={x} y={y + 34 + index * 34} width={width} height={34} fill="#fff8e7" dashed={dashed} />
          <Words x={x + width / 2} y={y + 57 + index * 34}>{row}</Words>
        </g>
      ))}
    </>
  )
}
const Post = ({ row, answer, ok, children }: { row: string; answer: string; ok: boolean; children: ReactNode }) => (
  <>
    <Words x={76} y={72} size={22}>{row}</Words>
    <Arrow from={[112, 66]} to={[166, 66]} />
    {children}
    <Words x={90} y={186} size={24}>{answer}</Words>
    <Sign x={250} y={200} ok={ok} />
  </>
)
export const FirstTea = () => <Post row="tea" answer="200" ok><Table x={176} name=":memory:" rows={['tea']} /></Post>
export const SecondTea = () => <Post row="tea" answer="500" ok={false}><Table x={176} name=":memory:" rows={['tea', 'tea ✕']} /></Post>
export const TeaConflict = () => <Post row="tea" answer="409" ok><Table x={176} name=":memory:" rows={['tea', 'tea ✕']} /></Post>
export const EmptyAgain = () => <Post row="tea" answer="500" ok={false}><Table x={176} name=":memory:" rows={['no table']} dashed /></Post>

const Rooms = ({ children, ok }: { children: ReactNode; ok: boolean }) => (
  <>
    <Words x={82} y={36}>test 1</Words>
    <Words x={258} y={36}>test 2</Words>
    {children}
    <Sign x={170} y={222} ok={ok} />
  </>
)
export const OwnRooms = () => <Rooms ok><Table x={28} y={52} width={112} name="site 1" rows={['tea']} /><Table x={200} y={52} width={116} name="site 2" rows={['tea']} /></Rooms>
export const SharedRoom = () => (
  <Rooms ok={false}>
    <Arrow from={[82, 46]} to={[112, 66]} />
    <Arrow from={[258, 46]} to={[228, 66]} />
    <Table x={100} y={72} width={140} name="site" rows={['tea', 'tea ✕']} color="pink" />
  </Rooms>
)
export const SweptRoom = () => (
  <Rooms ok>
    <Table x={28} y={52} width={100} name="site" rows={['tea']} />
    <Arrow from={[136, 92]} to={[206, 92]} />
    <Words x={171} y={80}>DELETE</Words>
    <Table x={214} y={52} width={100} name="site" rows={['tea']} />
  </Rooms>
)

// ---- part 5: many small tests, a few big ones ----

export const ManyAndFew = () => (
  <>
    <Box x={126} y={30} width={88} height={44} fill={thingColors.teal} />
    <Words x={170} y={58}>/bill/5</Words>
    {['0', '1', '4', '5'].map((glasses, index) => (
      <g key={glasses}>
        <Box x={34 + index * 70} y={92} width={62} height={44} fill={thingColors.yellow} />
        <Words x={65 + index * 70} y={121} size={22}>{glasses}</Words>
      </g>
    ))}
    <Words x={170} y={176}>1 integration, 4 unit</Words>
    <Sign x={170} y={228} scale={0.9} ok />
  </>
)

// ---- part 6: the eight lines of Total, and which of them ran ----

function Coverage({ ran, lines, branches, ok, checked = true }: { ran: string; lines: string; branches: string; ok: boolean; checked?: boolean }) {
  return (
    <>
      {[...ran].map((mark, index) => (
        <g key={index}>
          <Box x={28} y={24 + index * 24} width={112} height={20} fill={mark === '+' ? thingColors.green : '#fff8e7'} dashed={mark !== '+'} />
        </g>
      ))}
      <Words x={236} y={56}>{`lines ${lines}`}</Words>
      <Words x={236} y={90}>{`paths ${branches}`}</Words>
      <Words x={236} y={132}>{checked ? 'Assert' : 'no Assert'}</Words>
      <Sign x={236} y={206} ok={ok} />
    </>
  )
}
export const CoverageHalf = () => <Coverage ran="+++---++" lines="5 / 8" branches="1 / 2" ok={false} />
export const CoverageFull = () => <Coverage ran="++++++++" lines="8 / 8" branches="2 / 2" ok />
export const CoverageGreenLie = () => <Coverage ran="++++++++" lines="8 / 8" branches="2 / 2" ok={false} checked={false} />
export const CoverageOrder = () => (
  <>
    <Box x={82} y={24} width={176} height={42} fill={thingColors.orange} />
    <Words x={170} y={51}>dotnet test</Words>
    <Arrow from={[170, 70]} to={[170, 92]} />
    <Box x={82} y={98} width={176} height={42} fill={thingColors.teal} />
    <Words x={170} y={125}>coverage.xml</Words>
    <Arrow from={[170, 144]} to={[170, 166]} />
    <Words x={170} y={196} size={24}>5 / 8</Words>
  </>
)
