import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'

// ---- the opening scene: everybody says a name, nobody has a password ----

export const DoorProps = ({ shot }: { shot: number }) => (
  <>
    <Note x={-62} y={492} lines={['cash']} color="yellow" scale={0.95} />
    {shot >= 1 && <Note x={68} y={492} lines={['password?']} color={shot >= 3 ? 'pink' : 'teal'} scale={0.9} />}
  </>
)

// ---- a visitor at a door, and the number of the answer (parts 1, 4 and 5) ----

function Door({ who, asks, rule, code, color }: { who: string; asks: string; rule: string; code: string; color: ThingColor }) {
  return (
    <>
      <Box x={24} y={14} width={292} height={40} fill="#fff8e7" />
      <Words x={170} y={41}>{asks}</Words>
      <Box x={24} y={92} width={120} height={46} fill={who === '?' ? 'none' : thingColors.yellow} dashed={who === '?'} />
      <Words x={84} y={122}>{who}</Words>
      <Arrow from={[150, 115]} to={[180, 115]} />
      <Box x={188} y={70} width={128} height={90} fill={rule === '-' ? 'none' : thingColors.orange} dashed={rule === '-'} />
      <Words x={252} y={121}>{rule}</Words>
      <Box x={110} y={178} width={120} height={48} fill={thingColors[color]} />
      <Words x={170} y={212} size={26}>{code}</Words>
    </>
  )
}
export const OpenMenu = () => <Door who="?" asks="GET /menu" rule="-" code="200" color="green" />
export const NobodyAsks = () => <Door who="?" asks="GET /cash" rule="Authorize" code="401" color="pink" />
export const NoxudAsks = () => <Door who="noxud" asks="GET /cash" rule="Authorize" code="200" color="green" />
export const ForgottenRule = () => <Door who="?" asks="GET /cash" rule="-" code="200" color="pink" />

export const NoxudEmpties = () => <Door who="noxud" asks="DELETE /cash" rule="Boss" code="403" color="pink" />
export const LaleEmpties = () => <Door who="lale" asks="DELETE /cash" rule="Boss" code="204" color="green" />
export const NobodyEmpties = () => <Door who="?" asks="DELETE /cash" rule="Boss" code="401" color="pink" />
export const NoRole = () => <Door who="noxud" asks="DELETE /cash" rule="Authorize" code="204" color="pink" />

export const OwnOrder = () => <Door who="noxud-2" asks="GET /orders/2" rule="noxud-2" code="200" color="green" />
export const NotYours = () => <Door who="noxud-2" asks="GET /orders/1" rule="lale-1" code="404" color="pink" />
export const Leak = () => <Door who="noxud-2" asks="GET /orders/1" rule="-" code="200" color="pink" />
export const OnlyMine = () => <Door who="noxud-2" asks="GET /orders" rule="noxud-2" code="1 of 2" color="green" />

// ---- part 2: what goes into the book of guests ----

function Book({ password, row, ok }: { password: string; row: string; ok: boolean }) {
  return (
    <>
      <Box x={24} y={18} width={292} height={44} fill="#fff8e7" />
      <Words x={170} y={47}>{password}</Words>
      <Arrow from={[170, 68]} to={[170, 98]} />
      <Box x={24} y={106} width={292} height={44} fill={ok ? thingColors.teal : 'none'} dashed={!ok} />
      <Words x={170} y={135}>{row}</Words>
      <Sign x={170} y={206} ok={ok} />
    </>
  )
}
export const GoodPassword = () => <Book password="Kitchen-7" row="nergiz@404" ok />
export const WeakPassword = () => <Book password="tea" row="400" ok={false} />
export const SameEmail = () => <Book password="noxud@404" row="400" ok={false} />
export const Hashed = () => <Book password="Chickpea-1" row="AQAAAAIAAYag…" ok />

// ---- part 3: what you get for the right password ----

function Desk({ sent, got, color, ok }: { sent: string; got: string[]; color: ThingColor; ok: boolean }) {
  return (
    <>
      <Box x={24} y={18} width={292} height={44} fill="#fff8e7" />
      <Words x={170} y={47}>{sent}</Words>
      <Arrow from={[170, 68]} to={[170, 94]} />
      <Box x={60} y={102} width={220} height={20 + got.length * 26} fill={thingColors[color]} />
      {got.map((line, index) => <Words key={line} x={170} y={132 + index * 26}>{line}</Words>)}
      <Sign x={170} y={228} ok={ok} />
    </>
  )
}
export const GetsCookie = () => <Desk sent="POST /login" got={['200', 'cookie']} color="yellow" ok />
export const GetsToken = () => <Desk sent="POST /login" got={['200', 'token, 3600 s']} color="teal" ok />
export const LockedOut = () => <Desk sent="POST /login × 6" got={['401 × 6', 'LockedOut']} color="pink" ok={false} />
export const LogsOut = () => <Desk sent="POST /logout" got={['200, then 401']} color="orange" ok />
