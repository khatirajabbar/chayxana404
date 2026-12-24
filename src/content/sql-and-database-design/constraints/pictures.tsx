import { Arrow, Note, Sign } from '../../../scenery/props'
import type { ThingColor } from '../../../scenery/Thing'
import { TableCard } from '../../../scenery/TableCard'

// ---- the opening scene: an order with a strange number of glasses for a guest nobody knows ----

export function OrderProps({ shot }: { shot: number }) {
  return (
    <>
      <Note x={-34} y={493} lines={['-3']} color={shot >= 5 ? 'pink' : 'cream'} />
      <Note x={34} y={493} lines={['#99']} color={shot >= 5 ? 'pink' : 'cream'} />
    </>
  )
}

// ---- a row that wants to get into a table: the table on top, the row below, and the answer ----

type KnockProps = { name: string; columns: string[]; rows?: string[][]; row: string; ok: boolean; rule: string; color?: ThingColor }

function Knock({ name, columns, rows = [], row, ok, rule, color }: KnockProps) {
  return (
    <>
      <TableCard x={170} y={rows.length > 1 ? 8 : 22} name={name} columns={columns} rows={rows} color={color} />
      <Note x={118} y={176} lines={[rule]} color="yellow" />
      <Note x={118} y={234} lines={[row]} color={ok ? 'green' : 'pink'} />
      <Sign x={264} y={236} ok={ok} />
    </>
  )
}

// ---- part 1: NOT NULL ----

const guest = ['name', 'phone']
export const NoName = () => <Knock name="guests" columns={guest} rule="NOT NULL" row="NULL" ok={false} />
export const NoPhone = () => <TableCard x={170} y={66} name="guests" columns={guest} rows={[['dolma', 'NULL']]} />
export const EmptyName = () => <Knock name="guests" columns={guest} rows={[["''", '050 111']]} rule="NOT NULL" row="''" ok />

// ---- part 2: UNIQUE ----

export const SamePhone = () => <Knock name="guests" columns={guest} rows={[['kamran', '050 111']]} rule="UNIQUE" row="050 111" ok={false} />
export const TwoUnknown = () => <TableCard x={170} y={56} name="guests" columns={guest} rows={[['dolma', 'NULL'], ['xezri', 'NULL']]} />
export const TableAndDay = () => (
  <>
    <TableCard x={170} y={8} name="bookings" columns={['table_number', 'day']} rows={[['1', '03-21'], ['1', '03-22'], ['2', '03-21']]} />
    <Note x={104} y={222} lines={['1 + 03-21']} color="pink" />
    <Sign x={250} y={224} ok={false} />
  </>
)

// ---- part 3: PRIMARY KEY ----

const person = ['id', 'name']
export const NumberTaken = () => <Knock name="guests" columns={person} rows={[['1', 'kamran']]} rule="PRIMARY KEY" row="1, dolma" ok={false} />
export const NoNumber = () => <Knock name="guests" columns={person} rule="PRIMARY KEY" row="NULL, kamran" ok={false} />
export const TwoKamrans = () => (
  <TableCard x={170} y={56} name="guests" columns={person} rows={[['1', 'kamran'], ['2', 'kamran']]} markedColumn="id" markColor="green" />
)
export const SkippedNumber = () => (
  <>
    <TableCard x={110} y={56} name="guests" columns={person} rows={[['1', 'kamran'], ['3', 'dolma']]} markedColumn="id" />
    <Note x={268} y={122} lines={['2']} color="pink" />
    <text x="268" y="154" textAnchor="middle" className="scenery-text" style={{ fontSize: 17 }}>ROLLBACK</text>
  </>
)

// ---- part 4: FOREIGN KEY ----

const twoGuests = [['1', 'kamran'], ['2', 'dolma']]
export const RealGuest = () => (
  <>
    <TableCard x={90} y={50} name="orders" columns={['guest_id', 'drink']} rows={[['1', 'tea']]} color="orange" markedColumn="guest_id" />
    <Arrow from={[176, 122]} to={[212, 122]} />
    <TableCard x={272} y={50} name="guests" columns={person} rows={twoGuests} markedRow={0} />
  </>
)
export const UnknownGuest = () => (
  <>
    <TableCard x={90} y={50} name="orders" columns={['guest_id', 'drink']} rows={[['9', 'cocoa']]} color="orange" markedRow={0} markColor="pink" />
    <Sign x={170} y={222} ok={false} />
    <TableCard x={272} y={50} name="guests" columns={person} rows={twoGuests} />
  </>
)
export const StillNeeded = () => (
  <>
    <TableCard x={78} y={50} name="guests" columns={person} rows={twoGuests} markedRow={0} markColor="pink" />
    <Arrow from={[186, 122]} to={[140, 122]} />
    <TableCard x={268} y={50} name="orders" columns={['guest_id', 'drink']} rows={[['1', 'tea']]} color="orange" markedRow={0} />
    <Sign x={170} y={222} ok={false} />
  </>
)
export const GoneTogether = () => (
  <>
    <TableCard x={78} y={40} name="guests" columns={person} rows={twoGuests} goneRows={[0]} />
    <Arrow from={[138, 114]} to={[180, 114]} />
    <TableCard x={268} y={40} name="orders" columns={['guest_id', 'drink']} rows={[['1', 'tea'], ['1', 'jam'], ['2', 'cocoa']]} color="orange" goneRows={[0, 1]} />
  </>
)

// ---- part 5: CHECK ----

const order = ['drink', 'glasses']
export const MinusTwo = () => <Knock name="orders" columns={order} rule="glasses > 0" row="tea, -2" ok={false} />
export const NobodyKnows = () => <Knock name="orders" columns={order} rows={[['tea', 'NULL']]} rule="glasses > 0" row="NULL" ok />
export const TwoColumns = () => <Knock name="sales" columns={['price', 'sale_price']} rule="sale_price < price" row="4, 5" ok={false} />

// ---- part 6: a rule for a table that already exists ----

const menu = ['id', 'name', 'price']
const free = [['1', 'tea', '2.00'], ['2', 'water', '0.00']]
export const OldRowBreaksIt = () => (
  <>
    <TableCard x={170} y={18} name="drinks" columns={menu} rows={free} markedRow={1} markColor="pink" />
    <Note x={120} y={212} lines={['price > 0']} color="yellow" />
    <Sign x={250} y={218} ok={false} />
  </>
)
export const NamedRule = () => (
  <>
    <TableCard x={170} y={4} name="drinks" columns={menu} rows={free} />
    <Note x={170} y={170} lines={['price_not_negative']} color="yellow" />
    <Note x={120} y={232} lines={['3, cocoa, -3']} color="pink" />
    <Sign x={262} y={230} ok={false} />
  </>
)
export const RuleRemoved = () => (
  <TableCard x={170} y={44} name="drinks" columns={menu} rows={[...free, ['3', 'cocoa', '-3.00']]} markedRow={2} markColor="pink" />
)
