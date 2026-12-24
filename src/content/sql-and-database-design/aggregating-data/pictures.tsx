import { Arrow, Note, Sign } from '../../../scenery/props'
import { TableCard } from '../../../scenery/TableCard'
import { drinkRows } from '../querying-data/teaHouse'

// ---- the opening scene: counting glasses one by one ----

export function CountingProps({ shot }: { shot: number }) {
  const seen = ['2', '3', '3 ?', '1 ?', '11'][shot]
  return <Note x={0} y={493} lines={[seen]} color={shot === 4 ? 'green' : shot >= 2 ? 'pink' : 'cream'} />
}

// ---- part 1: many rows become one ----

const glasses = [['1', '2'], ['2', '1'], ['3', '1'], ['4', '3'], ['5', '4']]

type FoldedProps = { column: string; rows: string[][]; result: string[]; answer: string[]; marked: string }

const Folded = ({ column, rows, result, answer, marked }: FoldedProps) => (
  <>
    <TableCard x={92} y={22} name="orders" columns={['id', column]} rows={rows} markedColumn={marked} />
    <Arrow from={[168, 118]} to={[202, 118]} />
    <TableCard x={268} y={76} name="result" columns={result} rows={[answer]} color="orange" markedRow={0} markColor="green" />
  </>
)

export const CountRows = () => <Folded column="glasses" rows={glasses} result={['orders']} answer={['5']} marked="id" />
export const SumOfGlasses = () => <Folded column="glasses" rows={glasses} result={['total']} answer={['11']} marked="glasses" />
export const CountKnown = () => (
  <Folded column="guest_id" rows={[['1', '1'], ['2', '2'], ['3', '1'], ['4', 'NULL'], ['5', '2']]} result={['known']} answer={['4']} marked="guest_id" />
)
export const CheapAndDear = () => (
  <>
    <TableCard x={96} y={34} name="drinks" columns={['name', 'price']} rows={drinkRows} markedColumn="price" />
    <Arrow from={[176, 118]} to={[206, 118]} />
    <TableCard x={272} y={76} name="result" columns={['min', 'max']} rows={[['2.00', '4.50']]} color="orange" markedRow={0} markColor="green" />
  </>
)

// ---- part 2: GROUP BY ----

export const ByDrink = () => (
  <>
    <Note x={88} y={76} lines={['tea', '2 + 3 + 4']} color="yellow" />
    <Note x={88} y={146} lines={['cocoa', '1']} color="teal" />
    <Note x={88} y={216} lines={['coffee', '1']} color="pink" />
    <Arrow from={[156, 118]} to={[190, 118]} />
    <TableCard x={266} y={48} name="result" columns={['name', 'total']} rows={[['tea', '9'], ['cocoa', '1'], ['coffee', '1']]} color="orange" />
  </>
)
export const ByGuest = () => (
  <TableCard x={170} y={48} name="result" columns={['guest_id', 'orders']} rows={[['1', '2'], ['2', '2'], ['NULL', '1']]} color="orange" />
)
export const WhichGlasses = () => (
  <>
    <TableCard x={170} y={14} name="drink_id = 1" columns={['id', 'glasses']} rows={[['1', '2'], ['4', '3'], ['5', '4']]} markedColumn="glasses" markColor="pink" />
    <Sign x={170} y={228} ok={false} />
  </>
)

// ---- part 3: WHERE and HAVING ----

type SievesProps = { rows: string[][]; gone?: number[]; where?: string[]; having?: string[] }

const Sieves = ({ rows, gone, where, having }: SievesProps) => (
  <>
    {where ? <Note x={92} y={having ? 96 : 126} lines={where} color="yellow" /> : null}
    {having ? <Note x={92} y={where ? 186 : 150} lines={having} color="pink" /> : null}
    <TableCard x={258} y={48} name="groups" columns={['drink_id', 'total']} rows={rows} color="orange" goneRows={gone} />
  </>
)

export const BigGroups = () => <Sieves rows={[['1', '9'], ['2', '1'], ['3', '1']]} gone={[1, 2]} having={['HAVING', 'sum > 3']} />
export const SmallRowsOut = () => <Sieves rows={[['1', '9']]} where={['WHERE', 'glasses > 1']} />
export const BothSieves = () => <Sieves rows={[['1', '5'], ['2', '1'], ['3', '1']]} gone={[1, 2]} where={['WHERE', 'glasses < 4']} having={['HAVING', 'sum > 3']} />
export const SumTooEarly = () => (
  <>
    <Note x={170} y={118} lines={['WHERE', 'SUM(glasses) > 3']} color="pink" />
    <Sign x={170} y={200} ok={false} />
  </>
)

// ---- part 4: a query inside a query ----

export const AboveAverage = () => (
  <>
    <TableCard x={170} y={2} name="drinks" columns={['name', 'price']} rows={drinkRows} goneRows={[0, 3]} />
    <Note x={170} y={232} lines={['price > 3.25']} color="yellow" />
  </>
)

type ListedProps = { list: string[]; gone: number[]; kind: string }

const Listed = ({ list, gone, kind }: ListedProps) => (
  <>
    <TableCard x={74} y={22} name="orders" columns={['guest_id']} rows={list.map((id) => [id])} color="orange" />
    <TableCard x={276} y={22} name="guests" columns={['id', 'name']} rows={[['1', 'kamran'], ['2', 'dolma'], ['3', 'nergiz'], ['4', 'xezri']]} goneRows={gone} />
    <Arrow from={[134, 118]} to={[210, 118]} />
    <Note x={174} y={98} lines={[kind]} color="yellow" />
  </>
)

export const OnTheOrders = () => <Listed kind="IN" list={['1', '2', '1', 'NULL', '2']} gone={[2, 3]} />
export const SpoiledList = () => <Listed kind="NOT IN" list={['1', '2', '1', 'NULL', '2']} gone={[0, 1, 2, 3]} />
export const CleanList = () => <Listed kind="NOT IN" list={['1', '2', '1', '2']} gone={[0, 1]} />

// ---- part 5: groups of nothing ----

type PerGuestProps = { column: string; values: string[]; ok?: boolean }

const PerGuest = ({ column, values, ok = true }: PerGuestProps) => (
  <TableCard x={170} y={34} name="result" columns={['name', column]} color="orange" markedColumn={column} markColor={ok ? 'green' : 'pink'}
    rows={['kamran', 'dolma', 'nergiz', 'xezri'].map((name, index) => [name, values[index]])} />
)

export const HonestZero = () => <PerGuest column="orders" values={['2', '2', '0', '0']} />
export const FalseOne = () => <PerGuest column="orders" values={['2', '2', '1', '1']} ok={false} />
export const EmptySum = () => <PerGuest column="total" values={['3', '5', 'NULL', 'NULL']} ok={false} />
export const FilledSum = () => <PerGuest column="total" values={['3', '5', '0', '0']} />
