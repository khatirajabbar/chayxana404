import { Arrow, Note } from '../../../scenery/props'
import { TableCard } from '../../../scenery/TableCard'
import { guestRows } from '../querying-data/teaHouse'

// ---- the opening scene: an order knows only the number of its guest ----

export function NumbersProps({ shot }: { shot: number }) {
  const found = shot >= 4
  return (
    <>
      <Note x={-56} y={493} lines={['guest 2']} color={found ? 'green' : 'cream'} />
      {shot >= 3 ? <Note x={60} y={493} lines={['2 = dolma']} color={found ? 'green' : 'yellow'} /> : null}
    </>
  )
}

// ---- part 1: two tables side by side, and the numbers that meet ----

const orderGuests = [['1', '1'], ['2', '2'], ['3', '1'], ['4', 'NULL']]

const wholeOrders = [['1', '1', '1', '2'], ['2', '2', '3', '1'], ['3', '1', '2', '1'], ['4', 'NULL', '1', '3']]

export const OnlyNumbers = () => (
  <TableCard x={178} y={34} name="orders" columns={['id', 'guest_id', 'drink_id', 'glasses']} rows={wholeOrders} color="orange" />
)
export const NumbersMeet = () => (
  <>
    <TableCard x={90} y={34} name="orders" columns={['id', 'guest_id']} rows={orderGuests} color="orange" markedColumn="guest_id" />
    <TableCard x={278} y={34} name="guests" columns={['id', 'name']} rows={guestRows} markedColumn="id" />
    <Arrow from={[160, 106]} to={[212, 106]} />
    <Arrow from={[160, 134]} to={[212, 134]} />
    <Arrow from={[160, 162]} to={[212, 112]} />
  </>
)
export const DrinksMeet = () => (
  <>
    <TableCard x={90} y={34} name="orders" columns={['id', 'drink_id']} rows={[['1', '1'], ['2', '3'], ['3', '2'], ['4', '1']]} color="orange" markedColumn="drink_id" />
    <TableCard x={278} y={34} name="drinks" columns={['id', 'name']} rows={[['1', 'tea'], ['2', 'coffee'], ['3', 'cocoa'], ['4', 'sherbet']]} markedColumn="id" />
    <Arrow from={[160, 106]} to={[210, 106]} />
    <Arrow from={[160, 134]} to={[210, 160]} />
    <Arrow from={[160, 162]} to={[210, 136]} />
    <Arrow from={[160, 190]} to={[210, 112]} />
  </>
)
export const WhichId = () => (
  <>
    <TableCard x={90} y={12} name="orders" columns={['id', 'guest_id']} rows={orderGuests.slice(0, 2)} color="orange" markedColumn="id" markColor="pink" />
    <TableCard x={262} y={12} name="guests" columns={['id', 'name']} rows={guestRows.slice(0, 2)} markedColumn="id" markColor="pink" />
    <Note x={170} y={210} lines={['id ?']} color="yellow" />
  </>
)

// ---- parts 2, 3 and 5: the result of each kind of join ----

type ResultProps = { kind: string; rows: string[][]; marked?: number; gone?: number[]; note?: string[] }

const Result = ({ kind, rows, marked, gone, note }: ResultProps) => (
  <>
    <TableCard x={170} y={note ? 2 : 8} name={kind} columns={['name', 'glasses']} rows={rows} color="orange" markedRow={marked} markColor="green" goneRows={gone} />
    {note ? <Note x={170} y={236} lines={note} color="yellow" /> : null}
  </>
)

const pairs = [['kamran', '2'], ['dolma', '1'], ['kamran', '1']]
// The guests in the order of the list: both orders of kamran first.
const byGuest = [['kamran', '2'], ['kamran', '1'], ['dolma', '1']]
const lonely = [['nergiz', 'NULL'], ['xezri', 'NULL']]
const nobody = ['NULL', '3']

export const OnlyPairs = () => <Result kind="JOIN" rows={pairs} />
export const GuestsStay = () => <Result kind="LEFT JOIN" rows={[...byGuest, ...lonely]} />
export const WithoutOrder = () => <Result kind="LEFT JOIN" rows={[...byGuest, ...lonely]} gone={[0, 1, 2]} />
export const OrdersStay = () => <Result kind="RIGHT JOIN" rows={[...pairs, nobody]} marked={3} />
export const TurnedAround = () => <Result kind="LEFT JOIN" rows={[...pairs, nobody]} marked={3} />
export const EverybodyStays = () => <Result kind="FULL JOIN" rows={[...pairs, nobody, ...lonely]} />

export const SortedOutLater = () => <Result kind="LEFT JOIN + WHERE" rows={[...byGuest, ...lonely]} gone={[1, 2, 3, 4]} />
export const AskedWhileJoining = () => <Result kind="LEFT JOIN" rows={[['kamran', '2'], ['dolma', 'NULL'], ...lonely]} note={['ON ... AND ...']} />

// ---- part 4: three tables ----

export const WhoDrinksWhat = () => (
  <>
    <Note x={57} y={76} lines={['guests']} color="teal" />
    <Note x={170} y={76} lines={['orders']} color="orange" />
    <Note x={283} y={76} lines={['drinks']} color="teal" />
    <Arrow from={[125, 56]} to={[103, 56]} />
    <Arrow from={[215, 56]} to={[237, 56]} />
    <TableCard x={170} y={92} name="result" columns={['guest', 'drink']} rows={[['kamran', 'tea'], ['dolma', 'cocoa'], ['kamran', 'coffee']]} color="orange" />
  </>
)
export const WithTheBill = () => (
  <TableCard x={170} y={48} name="result" columns={['guest', 'drink', 'total']} rows={[['kamran', 'tea', '4.00'], ['dolma', 'cocoa', '3.50'], ['kamran', 'coffee', '4.50']]} color="orange" markedColumn="total" />
)
export const UnknownGuestToo = () => (
  <TableCard x={170} y={34} name="result" columns={['guest', 'drink']} rows={[['kamran', 'tea'], ['dolma', 'cocoa'], ['kamran', 'coffee'], ['NULL', 'tea']]} color="orange" markedRow={3} markColor="green" />
)
