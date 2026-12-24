import { Note, Sign } from '../../../scenery/props'
import { TableCard } from '../../../scenery/TableCard'
import type { ThingColor } from '../../../scenery/Thing'

// The red thread ties an order to its guest.
const Thread = ({ d }: { d: string }) => <path d={d} fill="none" stroke="var(--red)" strokeWidth="5" strokeLinecap="round" />
const Text = ({ x, y, size = 18, children }: { x: number; y: number; size?: number; children: string }) => (
  <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: size }}>{children}</text>
)

// ---- the opening scene: orders without names, and a thread for each of them ----

export function LostOrdersProps({ shot }: { shot: number }) {
  const isTied = shot >= 4
  return (
    <>
      {isTied && <Thread d="M-44 482 Q-80 500 -112 470 M8 482 Q60 512 112 452" />}
      <Note x={-44} y={493} lines={[isTied ? '3' : '?']} color={isTied ? 'green' : 'pink'} />
      <Note x={8} y={493} lines={[isTied ? '7' : '?']} color={isTied ? 'green' : 'pink'} />
    </>
  )
}

// ---- part 1: one guest, many orders ----

const kamran = ['1', 'kamran']
type TwoProps = {
  guests?: string[][]
  columns?: string[]
  orders?: string[][]
  threads?: number[]
  marked?: string
  goneGuest?: boolean
  goneOrders?: boolean
  y?: number
}

// The guests on the left and their orders on the right. `threads` are the rows that belong to kamran.
function Two({ guests = [kamran], columns = ['Id', 'GuestId'], orders = [['1', '1'], ['2', '1']], threads = [0, 1], marked, goneGuest, goneOrders, y = 40 }: TwoProps) {
  return (
    <>
      <TableCard x={82} y={y} name="Guests" columns={['Id', 'Name']} rows={guests} goneRows={goneGuest ? [0] : undefined} color="yellow" />
      <TableCard x={268} y={y} name="Orders" columns={columns} rows={orders} markedColumn={marked} goneRows={goneOrders ? [0, 1] : undefined} />
      {threads.map((row) => <Thread key={row} d={`M138 ${y + 72} Q164 ${y + 72 + row * 14} 206 ${y + 72 + row * 28}`} />)}
    </>
  )
}
export const NumberAndThread = () => <Two marked="GuestId" />
export const MayHaveNobody = () => <Two orders={[['1', '1'], ['2', 'NULL']]} threads={[0]} />
export const HiddenColumn = () => (
  <>
    <Two marked="GuestId" y={76} />
    <Note x={170} y={52} lines={['Guest: List<Order>']} color="cream" />
  </>
)
export const Strangers = () => <Two columns={['Id', 'Glasses']} orders={[['1', '2'], ['2', '3']]} threads={[]} />

// ---- part 2: tie the objects, and EF fills in the numbers ----

export const TiedByList = () => (
  <>
    <Note x={170} y={46} lines={['kamran.Orders.Add(…)']} color="yellow" />
    <Two marked="GuestId" y={72} />
  </>
)
export const TiedByGuest = () => (
  <>
    <Note x={170} y={46} lines={['Guest = kamran']} color="yellow" />
    <Two marked="GuestId" orders={[['1', '1']]} threads={[0]} y={72} />
  </>
)
export const NobodyIsNine = () => (
  <>
    <Note x={170} y={46} lines={['GuestId = 9']} color="yellow" />
    <Two orders={[['1', '9']]} threads={[]} y={72} />
    <Sign x={268} y={226} ok={false} />
  </>
)

// ---- part 3: what comes along with the guest ----

function Brought({ title, inside, color, sql }: { title: string; inside: string; color: ThingColor; sql: string }) {
  return (
    <>
      <Note x={170} y={52} lines={[sql]} color="cream" />
      <path className="scenery-line" d="M68 84 H272 V214 H68 Z" fill="#fff8e7" />
      <Text x={170} y={114} size={20}>{title}</Text>
      <Note x={170} y={190} lines={[inside]} color={color} />
    </>
  )
}
export const EmptyList = () => <Brought sql={'FROM "Guests"'} title="kamran" inside="Orders: 0" color="pink" />
export const FullList = () => <Brought sql={'LEFT JOIN "Orders"'} title="kamran" inside="Orders: 2" color="green" />
export const GuestOfOrder = () => <Brought sql={'JOIN "Guests"'} title="order 1" inside="Guest: kamran" color="green" />
export const GuestIsNull = () => <Brought sql={'FROM "Orders"'} title="order 1" inside="Guest: null" color="pink" />

// ---- part 4: many guests, many drinks, and a table in between ----

function Between({ rows, marked }: { rows: string[][]; marked?: boolean }) {
  return (
    <>
      <TableCard x={80} y={2} name="Guests" columns={['Id', 'Name']} rows={[['1', 'kamran'], ['2', 'dolma']]} color="yellow" />
      <TableCard x={280} y={2} name="Drinks" columns={['Id', 'Name']} rows={[['1', 'tea'], ['2', 'cocoa']]} color="green" />
      <TableCard x={170} y={rows.length > 2 ? 118 : 126} name="DrinkGuest" columns={['FansId', 'FavoritesId']} rows={rows} markedRow={marked ? 0 : undefined} />
    </>
  )
}
export const EmptyBetween = () => <Between rows={[]} />
export const ThreePairs = () => <Between rows={[['1', '1'], ['2', '2']]} />
export const FansOfTea = () => (
  <>
    <Note x={170} y={46} lines={['Include(d => d.Fans)']} color="cream" />
    <Note x={170} y={118} lines={['tea']} color="green" />
    <Thread d="M156 120 Q120 150 92 166 M184 120 Q220 150 248 166" />
    <Note x={92} y={212} lines={['kamran']} color="yellow" />
    <Note x={248} y={212} lines={['dolma']} color="yellow" />
  </>
)
export const WithGlasses = () => <TableCard x={170} y={70} name="Orders" columns={['GuestId', 'DrinkId', 'Glasses']} rows={[['1', '1', '2'], ['1', '2', '1']]} markedColumn="Glasses" />

// ---- part 5: the guest leaves, what about the orders? ----

export const OrdersGoToo = () => <Two goneGuest goneOrders threads={[]} />
export const OrdersStay = () => <Two goneGuest orders={[['1', 'NULL'], ['2', 'NULL']]} threads={[]} />
export const NotLoaded = () => (
  <>
    <Two y={20} />
    <Sign x={170} y={222} ok={false} />
  </>
)
