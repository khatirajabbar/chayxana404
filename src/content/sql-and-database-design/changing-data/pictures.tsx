import { Arrow, Note, Sign } from '../../../scenery/props'
import { TableCard } from '../../../scenery/TableCard'
import { drinkRows, phoneRows } from '../querying-data/teaHouse'

// ---- the opening scene: one price should change, and all of them do ----

export function PriceProps({ shot }: { shot: number }) {
  const changed = shot >= 1
  return (
    <>
      <Note x={-52} y={493} lines={[changed ? 'tea 3' : 'tea 2']} color={changed ? 'green' : 'cream'} />
      <Note x={52} y={493} lines={[changed ? 'water 3' : 'water 0']} color={changed ? 'pink' : 'cream'} />
    </>
  )
}

const menu = ['name', 'price']
const people = ['name', 'phone']
const [tea, coffee, cocoa, sherbet] = drinkRows

// ---- part 1: INSERT ----

export const NewGuest = () => <TableCard x={170} y={22} name="guests" columns={people} rows={[...phoneRows, ['samo', '060 444']]} markedRow={4} markColor="green" />
export const NumberComesBack = () => (
  <>
    <Note x={82} y={130} lines={['samo']} color="cream" />
    <Arrow from={[126, 108]} to={[176, 108]} />
    <TableCard x={250} y={60} name="result" columns={['id']} rows={[['5']]} color="orange" markedRow={0} markColor="green" />
  </>
)
export const SwappedPlaces = () => <TableCard x={170} y={22} name="guests" columns={people} rows={[...phoneRows, ['060 444', 'samo']]} markedRow={4} markColor="pink" />
export const OneValueShort = () => (
  <>
    <Note x={104} y={96} lines={['name, phone']} color="yellow" />
    <Note x={104} y={176} lines={["'samo'"]} color="pink" />
    <Sign x={244} y={166} ok={false} />
  </>
)

// ---- part 2: UPDATE ----

export const TeaCostsMore = () => <TableCard x={170} y={34} name="drinks" columns={menu} rows={[['tea', '2.50'], coffee, cocoa, sherbet]} markedRow={0} markColor="green" />
export const TwoThingsChange = () => <TableCard x={170} y={34} name="drinks" columns={menu} rows={[['strong tea', '3.00'], coffee, cocoa, sherbet]} markedRow={0} markColor="green" />
export const OneMore = () => (
  <>
    <TableCard x={96} y={34} name="drinks" columns={menu} rows={drinkRows} />
    <Arrow from={[176, 118]} to={[214, 118]} />
    <TableCard x={266} y={34} name="drinks" columns={['price']} rows={[['3.00'], ['4.50'], ['3.50'], ['4.00']]} markedColumn="price" markColor="green" />
  </>
)
export const AllTheSame = () => <TableCard x={170} y={34} name="drinks" columns={menu} rows={drinkRows.map(([name]) => [name, '3.00'])} markedColumn="price" markColor="pink" />

// ---- part 3: DELETE ----

export const SherbetGone = () => <TableCard x={170} y={34} name="drinks" columns={menu} rows={drinkRows} goneRows={[3]} />
export const TeaIsNeeded = () => (
  <>
    <TableCard x={88} y={28} name="drinks" columns={['id', 'name']} rows={[['1', 'tea'], ['2', 'coffee']]} markedRow={0} markColor="pink" />
    <Arrow from={[186, 100]} to={[150, 100]} />
    <TableCard x={264} y={28} name="orders" columns={['id', 'drink_id']} rows={[['1', '1'], ['4', '1']]} color="orange" markedColumn="drink_id" />
    <Sign x={170} y={222} ok={false} />
  </>
)
export const PhoneEmptied = () => <TableCard x={170} y={34} name="guests" columns={people} rows={[['kamran', 'NULL'], ...phoneRows.slice(1)]} />
export const EverythingGone = () => (
  <TableCard x={170} y={34} name="orders" columns={['id', 'glasses']} rows={[['1', '2'], ['2', '1'], ['3', '1'], ['4', '3']]} color="orange" goneRows={[0, 1, 2, 3]} />
)

// ---- part 4: the careful way ----

export const LookFirst = () => (
  <>
    <TableCard x={170} y={2} name="drinks" columns={menu} rows={drinkRows} markedRow={1} />
    <Note x={170} y={232} lines={['SELECT']} color="green" />
  </>
)
export const ShowsWhatChanged = () => (
  <>
    <Note x={170} y={76} lines={['RETURNING']} color="yellow" />
    <TableCard x={170} y={104} name="result" columns={menu} rows={[['cocoa', '4.00']]} color="orange" markedRow={0} markColor="green" />
  </>
)
export const TakenBack = () => (
  <>
    <Note x={80} y={90} lines={['BEGIN']} color="cream" />
    <Note x={80} y={150} lines={['UPDATE']} color="pink" />
    <Note x={80} y={210} lines={['ROLLBACK']} color="orange" />
    <Arrow from={[144, 184]} to={[178, 146]} />
    <TableCard x={262} y={36} name="drinks" columns={menu} rows={[tea, coffee, cocoa, sherbet]} />
  </>
)
