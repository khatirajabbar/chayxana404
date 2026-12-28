import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../drawing'

// ---- the opening scene: one bill on the counter gets longer, until xəzri takes it away ----

export const LongBillProps = ({ shot }: { shot: number }) => (
  shot < 4 && <Note x={-62} y={492} lines={['tea', shot >= 1 ? '× 40' : '× 1']} color={shot >= 1 ? 'pink' : 'cream'} scale={0.95} />
)

// ---- part 1: the list, and what comes out of it ----

function List({ x = 170, width = 270, rows, color = 'teal' }: { x?: number; width?: number; rows: ReactNode; color?: ThingColor }) {
  return (
    <>
      <Box x={x - width / 2} y={14} width={width} height={112} fill="#fff8e7" />
      <Box x={x - width / 2} y={14} width={width} height={34} fill={thingColors[color]} />
      <Words x={x} y={38}>builder.Services</Words>
      {rows}
    </>
  )
}
export const OnTheList = () => (
  <>
    <List rows={<><Words x={170} y={80}>IPrices</Words><Words x={170} y={108}>= NightPrices</Words></>} />
    <Arrow from={[170, 134]} to={[170, 168]} />
    <Note x={170} y={222} lines={['(IPrices prices)']} color="green" />
  </>
)
export const NotOnTheList = () => (
  <>
    <List rows={<Words x={170} y={100} size={30}>…</Words>} />
    <Arrow from={[170, 134]} to={[170, 168]} />
    <Note x={144} y={222} lines={['(IPrices prices)']} color="pink" />
    <Sign x={284} y={222} scale={1.1} ok={false} />
  </>
)
export const ListIsClosed = () => (
  <>
    <List rows={<Words x={170} y={94}>AddSingleton</Words>} color="orange" />
    <Box x={35} y={138} width={270} height={34} fill="var(--wood)" />
    <Box x={110} y={138} width={120} height={34} fill={thingColors.yellow} />
    <Words x={170} y={161}>Build()</Words>
    <Box x={35} y={186} width={200} height={40} fill="#fff8e7" dashed />
    <Words x={135} y={212}>AddSingleton</Words>
    <Sign x={276} y={230} scale={1.1} ok={false} />
  </>
)

// ---- part 2: two requests, and the bills in them ----

function Requests({ children }: { children: ReactNode }) {
  return (
    <>
      {[1, 2].map((number) => (
        <g key={number}>
          <Box x={number === 1 ? 18 : 178} y={16} width={144} height={214} fill="#fff8e7" />
          <Box x={number === 1 ? 18 : 178} y={16} width={144} height={34} fill={thingColors.teal} />
          <Words x={number === 1 ? 90 : 250} y={40}>{`request ${number}`}</Words>
        </g>
      ))}
      {children}
    </>
  )
}
function Bill({ x, y, count, color = 'yellow' }: { x: number; y: number; count: string; color?: ThingColor }) {
  return (
    <>
      <Box x={x - 54} y={y} width={108} height={64} fill={thingColors[color]} />
      <Words x={x} y={y + 25}>Bill</Words>
      <Words x={x} y={y + 53} size={24}>{count}</Words>
    </>
  )
}
export const OneBillEach = () => (
  <Requests><Bill x={90} y={104} count="1" color="green" /><Bill x={250} y={104} count="1" color="green" /></Requests>
)
export const TwoBillsEach = () => (
  <Requests>
    {[90, 250].map((x) => <g key={x}><Bill x={x} y={62} count="1" /><Bill x={x} y={146} count="0" color="pink" /></g>)}
  </Requests>
)
export const OneBillForAll = () => (
  <Requests>
    <Box x={40} y={104} width={260} height={74} fill={thingColors.pink} />
    <Words x={170} y={132}>Bill</Words>
    <Words x={90} y={164} size={26}>1</Words>
    <Arrow from={[120, 156]} to={[220, 156]} />
    <Words x={250} y={164} size={26}>2</Words>
  </Requests>
)

// ---- part 3: when is the glass washed? ----

function Time({ name, end, children }: { name: string; end: number; children: ReactNode }) {
  return (
    <>
      <Box x={18} y={30} width={end - 18} height={42} fill={thingColors.teal} />
      <Words x={(18 + end) / 2} y={57}>{name}</Words>
      <Arrow from={[18, 226]} to={[322, 226]} />
      {children}
    </>
  )
}
export const WashedAfterGuest = () => (
  <Time name="request" end={190}>
    <TeaGlass x={104} y={206} scale={1.15} />
    <path className="scenery-line" d="M190 72 V214" fill="none" strokeDasharray="8 7" />
    <Note x={262} y={150} lines={['Dispose()']} color="green" />
  </Time>
)
export const StaysAllNight = () => (
  <Time name="request 1 · request 2 · …" end={322}>
    <TeaGlass x={90} y={206} scale={1.15} />
    <Arrow from={[142, 160]} to={[306, 160]} />
    <Words x={224} y={142}>singleton</Words>
  </Time>
)
export const NobodyWashes = () => (
  <Time name="request 1 · 2" end={190}>
    <TeaGlass x={62} y={206} scale={1.05} />
    <TeaGlass x={146} y={206} scale={1.05} />
    <Note x={256} y={132} lines={['new Glass()']} color="pink" />
    <Sign x={256} y={204} ok={false} />
  </Time>
)

// ---- part 4: the bill that can’t get out ----

export const BillIsCaught = () => (
  <>
    <Box x={24} y={20} width={292} height={206} fill={thingColors.orange} />
    <Words x={170} y={48}>Waiter: singleton</Words>
    <Box x={74} y={68} width={192} height={134} fill="#fff8e7" />
    <Words x={170} y={100}>Bill: scoped</Words>
    <Words x={170} y={150} size={30}>1, 2, 3 …</Words>
    {[96, 133, 207, 244].map((x) => <path key={x} className="scenery-line" d={`M${x} 160 V202`} fill="none" />)}
  </>
)
export const StoppedAtTheStart = () => (
  <>
    <Box x={24} y={20} width={292} height={144} fill="#fff8e7" />
    <Box x={24} y={20} width={292} height={30} fill="var(--ink)" />
    <Words x={170} y={84}>scoped 'Bill'</Words>
    <Words x={170} y={112}>from singleton</Words>
    <Words x={170} y={140}>'Waiter'</Words>
    <Sign x={170} y={230} scale={1.2} ok={false} />
  </>
)
export const EverybodyScoped = () => (
  <Requests>
    {[90, 250].map((x) => (
      <g key={x}>
        <Box x={x - 62} y={64} width={124} height={146} fill={thingColors.orange} />
        <Words x={x} y={92}>Waiter</Words>
        <Bill x={x} y={116} count="1" color="green" />
      </g>
    ))}
  </Requests>
)

// ---- part 5: before the first guest ----

const Program = ({ children }: { children: ReactNode }) => (
  <>
    <Box x={24} y={16} width={292} height={214} fill={thingColors.cream} />
    <Words x={170} y={46}>app.Services</Words>
    {children}
  </>
)
export const NoScopeHere = () => (
  <Program>
    <Box x={92} y={74} width={156} height={70} fill="none" dashed />
    <Words x={170} y={116}>Bill ?</Words>
    <Sign x={170} y={216} scale={1.1} ok={false} />
  </Program>
)
export const OwnScope = () => (
  <Program>
    <Box x={56} y={66} width={228} height={148} fill={thingColors.teal} />
    <Words x={170} y={94}>CreateScope()</Words>
    <Bill x={170} y={118} count="0" color="green" />
  </Program>
)
export const AlreadyThere = () => (
  <Program>
    {['ILogger<…>', 'IConfiguration', 'IWebHostEnvironment'].map((name, index) => (
      <g key={name}>
        <Box x={44} y={66 + index * 52} width={252} height={42} fill={thingColors[index === 2 ? 'yellow' : 'cream']} />
        <Words x={170} y={93 + index * 52}>{name}</Words>
      </g>
    ))}
  </Program>
)
