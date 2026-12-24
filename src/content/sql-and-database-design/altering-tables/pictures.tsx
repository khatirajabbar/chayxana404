import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TableCard } from '../../../scenery/TableCard'

// ---- the opening scene: the menu has no place for one more word ----

export const MenuProps = ({ shot }: { shot: number }) => (
  <Note x={0} y={493} lines={[shot >= 4 ? '+ hot' : 'hot?']} color={shot >= 4 ? 'green' : 'cream'} />
)

const columns = ['id', 'name', 'price']
const rows = [['1', 'tea', '2.00'], ['2', 'coffee', '4.50'], ['3', 'cocoa', '3.50']]
const withHot = (hot: string[]) => rows.map((row, index) => [...row, hot[index]])

// ---- part 1: a new column ----

export const EmptyColumn = () => (
  <TableCard x={170} y={44} name="drinks" columns={[...columns, 'hot']} rows={withHot(['NULL', 'NULL', 'NULL'])} />
)
export const FilledColumn = () => (
  <TableCard x={170} y={44} name="drinks" columns={[...columns, 'hot']} rows={withHot(['t', 't', 't'])} markedColumn="hot" markColor="green" />
)
export const OnlyTheNewRow = () => (
  <TableCard x={170} y={30} name="drinks" columns={[...columns, 'hot']} rows={[...withHot(['NULL', 'NULL', 'NULL']), ['4', 'sherbet', '3.00', 't']]} markedRow={3} markColor="green" />
)
export const AlreadyThere = () => (
  <>
    <TableCard x={106} y={50} name="drinks" columns={columns} rows={rows} markedColumn="price" />
    <Note x={272} y={106} lines={['+ price']} color="pink" />
    <Sign x={272} y={180} ok={false} />
  </>
)

// ---- part 2: a new name ----

export const NewColumnName = () => (
  <TableCard x={170} y={44} name="drinks" columns={['id', 'title', 'price']} rows={rows} markedColumn="title" />
)
export const NewTableName = () => (
  <>
    <Note x={72} y={104} lines={['drinks']} />
    <path className="scenery-line" d="M38 86 h68" strokeWidth="4" />
    <Arrow from={[72, 112]} to={[118, 138]} />
    <TableCard x={222} y={60} name="menu" columns={columns} rows={rows} color="yellow" />
  </>
)
export const OldNameIsGone = () => (
  <>
    <Note x={64} y={76} lines={['name?']} color="pink" />
    <Sign x={64} y={150} ok={false} />
    <TableCard x={226} y={44} name="drinks" columns={['id', 'title', 'price']} rows={rows} markedColumn="title" />
  </>
)

// ---- part 3: a new type ----

type FromToProps = { from: string[]; type: string; to?: string[]; children?: ReactNode }
const FromTo = ({ from, type, to, children }: FromToProps) => (
  <>
    <Note x={56} y={180} lines={from} />
    <Arrow from={[98, 126]} to={[124, 126]} />
    <Note x={186} y={148} lines={[type]} color="teal" />
    {to && (
      <>
        <Arrow from={[248, 126]} to={[272, 126]} />
        <Note x={306} y={180} lines={to} color="yellow" />
      </>
    )}
    {children}
  </>
)
export const MoreRoom = () => (
  <TableCard x={170} y={30} name="drinks" columns={['name', 'price']} rows={[['tea', '2.00'], ['coffee', '4.50'], ['cocoa', '3.50'], ['golden tea', '1500.00']]} markedRow={3} markColor="green" />
)
export const LostCoins = () => <FromTo from={['2.00', '4.50', '3.50']} type="integer" to={['2', '5', '4']} />
export const DoesNotGuess = () => (
  <FromTo from={["'2'", "'1'"]} type="integer">
    <Sign x={290} y={152} ok={false} />
  </FromTo>
)
export const ToldHow = () => <FromTo from={["'2'", "'1'"]} type="::integer" to={['2', '1']} />

// ---- part 4: throwing away ----

export const ColumnGone = () => <TableCard x={170} y={44} name="drinks" columns={columns} rows={rows} goneColumn="price" />
export const TableGone = () => (
  <>
    <path className="scenery-line" d="M80 60 h180 v130 h-180 Z" fill="none" strokeDasharray="6 12" />
    <text x="170" y="138" textAnchor="middle" className="scenery-text" style={{ fontSize: 34 }}>?</text>
  </>
)
export const NothingToDrop = () => (
  <>
    <Note x={170} y={110} lines={['IF EXISTS']} color="teal" />
    <Sign x={170} y={190} ok />
  </>
)

// ---- part 5: a transaction ----

const Steps = ({ lines, end, ok }: { lines: string[]; end: string; ok: boolean }) => (
  <>
    <path className="scenery-line" d="M10 24 h186 v196 h-186 Z" fill="none" strokeDasharray="6 12" />
    {[...lines, end].map((line, index) => (
      <Note key={line} x={103} y={76 + index * 64} lines={[line]} color={line === end ? (ok ? 'green' : 'orange') : 'cream'} />
    ))}
    <Arrow from={[204, 184]} to={[236, 184]} />
  </>
)
export const TakenBack = () => (
  <>
    <Steps lines={['BEGIN', 'DROP TABLE']} end="ROLLBACK" ok={false} />
    <TableCard x={290} y={124} name="drinks" columns={['name']} rows={[['tea'], ['...']]} />
  </>
)
export const MadeReal = () => (
  <>
    <Steps lines={['BEGIN', 'DROP COLUMN']} end="COMMIT" ok />
    <TableCard x={290} y={124} name="drinks" columns={['price']} rows={[['2.00'], ['...']]} goneColumn="price" />
  </>
)
export const OneBrokenStep = () => (
  <>
    <Note x={114} y={62} lines={['ADD COLUMN hot']} />
    <Note x={114} y={126} lines={['DROP prise']} color="pink" />
    <Sign x={236} y={130} ok={false} />
    <Note x={114} y={190} lines={['COMMIT']} color="orange" />
    <Arrow from={[166, 170]} to={[204, 170]} />
    <Note x={268} y={190} lines={['ROLLBACK']} color="orange" />
  </>
)
