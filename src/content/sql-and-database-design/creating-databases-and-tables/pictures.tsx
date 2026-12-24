import type { ReactNode } from 'react'
import { Arrow, Crate, Jar, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { TableCard } from '../../../scenery/TableCard'

// ---- the opening scene: two columns, and nobody knows what is in them ----

export function ThingProps({ shot }: { shot: number }) {
  return ['thing1', 'thing2'].map((name, index) => (
    <Note key={name} x={-50 + index * 100} y={493} lines={[name]} color={index === 1 && shot >= 2 ? 'pink' : 'cream'} />
  ))
}

// ---- part 1: databases on a server ----

type DatabaseProps = { x: number; y: number; name: string; color?: ThingColor; children?: ReactNode }

// A database is drawn as a round box with a lid. x is its middle, y its bottom.
const Database = ({ x, y, name, color = 'teal', children }: DatabaseProps) => (
  <g className="scenery-line">
    <path d={`M${x - 72} ${y - 142} v130 q72 30 144 0 v-130`} fill="#fff8e7" />
    <ellipse cx={x} cy={y - 142} rx="72" ry="17" fill={thingColors[color]} />
    <text x={x} y={y - 98} textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>{name}</text>
    {children}
  </g>
)
export const NewDatabase = () => <Database x={170} y={200} name="tea_house" />
export const NameIsTaken = () => (
  <>
    <Database x={96} y={200} name="tea_house" />
    <Note x={260} y={110} lines={['tea_house']} color="pink" />
    <Sign x={260} y={184} ok={false} />
  </>
)
export const SeparateHouses = () => (
  <>
    <Database x={88} y={200} name="tea_house">
      <Note x={88} y={174} lines={['drinks']} color="yellow" />
    </Database>
    <Database x={252} y={200} name="bakery" color="orange">
      <text x="252" y="166" textAnchor="middle" className="scenery-text" style={{ fontSize: 34 }}>?</text>
    </Database>
  </>
)

// ---- part 2: a table ----

const columns = ['name', 'price']
const Plan = ({ missing }: { missing?: boolean }) => (
  <Note x={170} y={150} lines={[missing ? 'name text' : 'name text,', 'price numeric(5, 2)']} color={missing ? 'pink' : 'yellow'} />
)
export const ThePlan = () => <Plan />
export const EmptyTable = () => <TableCard x={170} y={74} name="drinks" columns={columns} />
export const TwoRows = () => <TableCard x={170} y={56} name="drinks" columns={columns} rows={[['tea', '2.00'], ['coffee', '4.50']]} />
export const NoComma = () => (
  <>
    <Plan missing />
    <Sign x={170} y={214} ok={false} />
  </>
)

// ---- part 3: types ----

export const RightTypes = () => (
  <>
    {[['tea', 'text'], ['2.00', 'numeric(5, 2)'], ['t', 'boolean'], ['2026-03-21', 'date']].map(([value, type], index) => (
      <g key={type}>
        <Note x={78} y={56 + index * 56} lines={[value]} />
        <Note x={246} y={56 + index * 56} lines={[type]} color="teal" />
      </g>
    ))}
  </>
)
const Becomes = ({ from, type, to, color }: { from: string; type: string; to: string; color: ThingColor }) => (
  <>
    <Note x={170} y={54} lines={[from]} />
    <Arrow from={[170, 62]} to={[170, 84]} />
    <Note x={170} y={134} lines={[type]} color="teal" />
    <Arrow from={[170, 142]} to={[170, 166]} />
    <Note x={170} y={218} lines={[to]} color={color} />
  </>
)
export const Rounded = () => <Becomes from="2.456" type="numeric(5, 2)" to="2.46" color="yellow" />
export const LostZero = () => <Becomes from="0501112233" type="integer" to="501112233" color="pink" />
export const NoSuchDay = () => (
  <>
    <Note x={170} y={54} lines={["'2026-02-30'"]} />
    <Arrow from={[170, 62]} to={[170, 84]} />
    <Note x={170} y={134} lines={['date']} color="teal" />
    <Sign x={170} y={206} ok={false} />
  </>
)

// ---- part 4: numbers for the rows ----

export const CountsItself = () => (
  <TableCard x={170} y={52} name="drinks" columns={['id', 'name']} rows={[['1', 'tea'], ['2', 'coffee']]} markedColumn="id" markColor="green" />
)
export const OwnNumber = () => (
  <>
    <Crate x={82} y={150} color="pink">7</Crate>
    <Arrow from={[120, 122]} to={[164, 122]} />
    <Sign x={196} y={148} ok={false} />
    <TableCard x={284} y={80} name="drinks" columns={['id', 'name']} markedColumn="id" />
  </>
)
export const ThreeDialects = () => (
  <>
    {['IDENTITY(1, 1)', 'AUTO_INCREMENT', 'serial'].map((word, index) => (
      <Note key={word} x={170} y={70 + index * 62} lines={[word]} color={(['teal', 'orange', 'yellow'] as const)[index]} />
    ))}
  </>
)

// ---- part 5: an empty place ----

export const HalfFilled = () => (
  <TableCard x={170} y={70} name="orders" columns={['drink', 'glasses', 'note']} rows={[['tea', '1', 'NULL']]} markedColumn="glasses" markColor="green" />
)
export const ZeroAndNull = () => (
  <>
    <Jar x={90} y={130} name="water" value="0" color="green" />
    <Jar x={250} y={130} name="mystery" value="" color="pink" />
    <Arrow from={[90, 138]} to={[90, 164]} />
    <Arrow from={[250, 138]} to={[250, 164]} />
    <Note x={90} y={216} lines={['0 + 1 = 1']} color="green" />
    <Note x={250} y={216} lines={['NULL']} color="pink" />
  </>
)
export const TwoClosedJars = () => (
  <>
    <Jar x={80} y={136} name="?" value="" color="pink" />
    <Jar x={260} y={136} name="?" value="" color="pink" />
    <text x="170" y="110" textAnchor="middle" className="scenery-text" style={{ fontSize: 34 }}>=</text>
    <Note x={170} y={208} lines={['NULL']} color="pink" />
  </>
)
