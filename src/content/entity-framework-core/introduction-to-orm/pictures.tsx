import type { ReactNode } from 'react'
import { ObjectCard } from '../../../scenery/ObjectCard'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { TableCard } from '../../../scenery/TableCard'

// ---- the opening scene: samo only understands SQL ----

export function OrderProps({ shot }: { shot: number }) {
  if (shot === 0) return null
  if (shot < 4) return <Note x={64} y={493} lines={[shot < 2 ? '???' : 'SELEKT']} color={shot === 3 ? 'pink' : 'cream'} />
  return (
    <>
      <Note x={64} y={493} lines={['SELECT']} color="green" />
      {shot === 5 && <TeaGlass x={-62} y={492} scale={0.9} />}
    </>
  )
}

const Text = ({ x, y, size = 18, children }: { x: number; y: number; size?: number; children: string }) => (
  <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: size }}>{children}</text>
)

// ---- part 1: from a row to an object ----

// The row lies on top, the object stands below it, and somebody carries the values down.
function Carry({ rowColor, children }: { rowColor?: ThingColor; children: ReactNode }) {
  return (
    <>
      <TableCard x={170} y={2} name="Drinks" columns={['Name', 'Price']} rows={[['tea', '2']]} markedRow={0} markColor={rowColor} />
      {children}
    </>
  )
}
export const ByHand = () => (
  <Carry>
    <Arrow from={[140, 94]} to={[112, 128]} />
    <Arrow from={[200, 94]} to={[228, 128]} />
    <Note x={90} y={174} lines={['GetString(0)']} color="cream" />
    <Note x={252} y={174} lines={['GetInt32(1)']} color="cream" />
    <Note x={170} y={236} lines={['new Drink { … }']} color="teal" />
  </Carry>
)
export const ByEf = () => (
  <Carry>
    <Arrow from={[170, 94]} to={[170, 118]} />
    <path className="scenery-line" d="M124 122 H216 V164 H124 Z" fill={thingColors.yellow} />
    <Text x={170} y={150} size={22}>EF</Text>
    <Arrow from={[170, 168]} to={[170, 190]} />
    <Note x={170} y={236} lines={['new Drink { … }']} color="teal" />
  </Carry>
)
export const TypoInText = () => (
  <Carry rowColor="cream">
    <Note x={132} y={170} lines={['"SELECT Nme …"']} color="pink" />
    <Sign x={278} y={176} scale={0.9} ok={false} />
    <Text x={132} y={206}>run → error</Text>
  </Carry>
)
export const TypoInCode = () => (
  <Carry rowColor="cream">
    <Note x={132} y={170} lines={['d.Nme']} color="pink" />
    <Sign x={278} y={176} scale={0.9} ok={false} />
    <Text x={132} y={206}>build → error</Text>
  </Carry>
)

// ---- part 2: the class on the left, the table on the right ----

function Twins({ has, columns, chosen }: { has: string[]; columns: string[]; chosen?: number }) {
  return (
    <>
      <ObjectCard x={84} y={6} width={140} title="class Drink" has={has} color="yellow" chosen={chosen === undefined ? undefined : has[chosen]} />
      <ObjectCard x={264} y={6} width={140} title="Drinks" has={columns} color="teal" chosen={chosen === undefined ? undefined : columns[chosen]} />
      {columns.map((column, index) => <Arrow key={column} from={[158, 62 + index * 32]} to={[188, 62 + index * 32]} />)}
    </>
  )
}
export const ThreeAndThree = () => <Twins has={['int Id', 'string Name', 'int Price']} columns={['"Id" key', '"Name"', '"Price"']} />
export const OneMore = () => <Twins has={['int Id', 'string Name', 'int Price', 'bool Hot']} columns={['"Id" key', '"Name"', '"Price"', '"Hot"']} chosen={3} />
export const MayBeEmpty = () => <Twins has={['int Id', 'string? Name', 'int Price']} columns={['"Id" key', 'NULL', '"Price"']} chosen={1} />
export const NoKey = () => (
  <>
    <ObjectCard x={84} y={6} width={140} title="class Drink" has={['int Code', 'string Name', 'int Price']} color="yellow" chosen="int Code" />
    <path className="scenery-line" d="M188 6 H336 V146 H188 Z" fill="none" strokeDasharray="7 9" />
    <Text x={262} y={60} size={22}>key?</Text>
    <Sign x={262} y={136} ok={false} />
  </>
)

// ---- part 3: where is the database? ----

const FileWith = ({ x, name, children }: { x: number; name: string; children: ReactNode }) => (
  <g className="scenery-line">
    <path d={`M${x - 66} 66 H${x + 40} L${x + 66} 92 V214 H${x - 66} Z`} fill="#fff8e7" />
    <path d={`M${x + 40} 66 V92 H${x + 66}`} fill="none" />
    <Text x={x - 10} y={96}>{name}</Text>
    {children}
  </g>
)
const Contexts = ({ second }: { second: string }) => (
  <>
    <Note x={64} y={92} lines={['first', 'Add tea']} color="yellow" />
    <Note x={64} y={212} lines={['second', second]} color={second === 'Count 0' ? 'pink' : 'green'} />
  </>
)
export const InAFile = () => (
  <>
    <Contexts second="Count 1" />
    <Arrow from={[126, 72]} to={[178, 110]} />
    <Arrow from={[184, 164]} to={[132, 188]} />
    <FileWith x={256} name="tea.db"><Note x={256} y={168} lines={['tea']} color="cream" /></FileWith>
  </>
)
const Cloud = ({ y, children }: { y: number; children?: string }) => (
  <g>
    <path className="scenery-line" d={`M184 ${y + 78} q-28 -8 -16 -34 q2 -26 32 -24 q18 -26 48 -10 q34 -10 40 18 q34 8 16 38 q-4 14 -22 12 Z`} fill="#d8f0ff" strokeDasharray="7 9" />
    {children && <Text x={242} y={y + 56}>{children}</Text>}
  </g>
)
export const InMemory = () => (
  <>
    <Contexts second="Count 0" />
    <Cloud y={8}>tea</Cloud>
    <Cloud y={128} />
    <Arrow from={[122, 62]} to={[154, 62]} />
    <Arrow from={[156, 182]} to={[126, 182]} />
  </>
)
export const OnAServer = () => (
  <>
    <Note x={106} y={66} lines={['UseNpgsql(…)']} color="yellow" />
    <Arrow from={[150, 76]} to={[196, 112]} />
    <g className="scenery-line">
      <path d="M178 120 H326 V226 H178 Z" fill={thingColors.blue} />
      <path d="M178 156 H326 M178 190 H326" fill="none" />
      <circle cx="306" cy="138" r="6" fill={thingColors.yellow} />
      <circle cx="306" cy="173" r="6" fill={thingColors.yellow} />
    </g>
    <Text x={242} y={214}>tea_house</Text>
  </>
)
export const NothingCreated = () => (
  <>
    <Note x={74} y={130} lines={['Drinks?']} color="pink" />
    <Arrow from={[126, 110]} to={[180, 124]} />
    <FileWith x={256} name="empty"><Sign x={256} y={186} ok={false} /></FileWith>
  </>
)

// ---- part 4: a lambda becomes SQL, and the database looks for the rows ----

const menu = [['water', '1'], ['cocoa', '4'], ['tea', '2']]
function Question({ sql, rows = menu, marked, gone, color }: { sql: string[]; rows?: string[][]; marked?: string; gone?: number[]; color?: ThingColor }) {
  return (
    <>
      <Note x={170} y={18 + sql.length * 25} lines={sql} color={color ?? 'yellow'} />
      <Arrow from={[170, 24 + sql.length * 25]} to={[170, 48 + sql.length * 25]} />
      <TableCard x={170} y={54 + sql.length * 25} name="Drinks" columns={['Name', 'Price']} rows={rows} goneRows={gone} markedColumn={marked} />
    </>
  )
}
export const AllRows = () => <Question sql={['FROM "Drinks"']} />
export const OnlyCheap = () => <Question sql={['WHERE "Price" < 3']} gone={[1]} />
export const CheapInOrder = () => <Question sql={['ORDER BY "Name"']} rows={[['tea', '2'], ['water', '1'], ['cocoa', '4']]} gone={[2]} marked="Name" />
export const OneColumn = () => (
  <>
    <Note x={170} y={43} lines={['SELECT "Name"']} color="yellow" />
    <Arrow from={[170, 49]} to={[170, 73]} />
    <TableCard x={170} y={79} name="Drinks" columns={['Name', 'Price']} rows={menu} markedColumn="Name" goneColumn="Price" />
  </>
)

// ---- part 5: what EF leaves to you ----

export const NoTranslation = () => (
  <>
    <Note x={170} y={60} lines={['Taste.IsGood(d)']} color="yellow" />
    <Arrow from={[170, 70]} to={[170, 104]} />
    <Note x={170} y={158} lines={['SQL: ???']} color="pink" />
    <Sign x={170} y={232} ok={false} />
  </>
)
export const OwnSql = () => (
  <>
    <Note x={170} y={60} lines={['SELECT * …', 'WHERE Price < @p0']} color="yellow" />
    <Note x={170} y={122} lines={['@p0 = 3']} color="cream" />
    <Arrow from={[170, 130]} to={[170, 160]} />
    <Note x={170} y={214} lines={['Drink: tea, 2']} color="teal" />
  </>
)
export const MinusFive = () => (
  <>
    <Note x={170} y={52} lines={['Price = -5']} color="yellow" />
    <Arrow from={[170, 62]} to={[170, 94]} />
    <TableCard x={170} y={102} name="Drinks" columns={['Name', 'Price']} rows={[['tea', '-5']]} markedRow={0} markColor="pink" />
  </>
)
