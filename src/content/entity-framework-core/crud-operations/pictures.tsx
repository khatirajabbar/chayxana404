import { Arrow, Note, Sign } from '../../../scenery/props'
import { TableCard } from '../../../scenery/TableCard'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

// ---- the opening scene: the board says 3, the till still says 2 ----

export function TwoPricesProps({ shot }: { shot: number }) {
  return (
    <>
      <Note x={-62} y={493} lines={['tea 3']} color="green" />
      {shot > 0 && <Note x={62} y={493} lines={[shot === 5 ? 'tea 3' : 'tea 2']} color={shot === 5 ? 'green' : 'pink'} />}
    </>
  )
}

const Text = ({ x, y, size = 18, children }: { x: number; y: number; size?: number; children: string }) => (
  <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: size }}>{children}</text>
)

// noxud's notebook: what the change tracker remembers until SaveChanges.
function Notebook({ lines, x = 84 }: { lines: string[]; x?: number }) {
  return (
    <g className="scenery-line">
      <path d={`M${x - 66} 40 H${x + 66} V196 H${x - 66} Z`} fill="#fff8e7" />
      <path d={`M${x - 66} 40 H${x + 66} V70 H${x - 66} Z`} fill={thingColors.yellow} />
      <Text x={x} y={61}>db</Text>
      {[-44, -15, 15, 44].map((dx) => <path key={dx} d={`M${x + dx} 30 V48`} />)}
      {lines.map((line, index) => <Text key={line} x={x} y={106 + index * 34} size={20}>{line}</Text>)}
    </g>
  )
}
const table = (rows: string[][], y = 60) => <TableCard x={268} y={y} name="Drinks" columns={['Id', 'Name']} rows={rows} />

// ---- part 1: into the notebook, and then into the table ----

export const OnlyNoted = () => (
  <>
    <Notebook lines={['+ tea']} />
    {table([])}
    <Sign x={180} y={150} scale={0.8} ok={false} />
  </>
)
export const Inserted = () => (
  <>
    <Notebook lines={['+ tea']} />
    <Arrow from={[156, 124]} to={[204, 124]} />
    {table([['1', 'tea']])}
  </>
)
export const TwoAtOnce = () => (
  <>
    <Notebook lines={['+ tea', '+ cocoa']} />
    <Arrow from={[156, 124]} to={[196, 124]} />
    {table([['1', 'tea'], ['2', 'cocoa']])}
  </>
)

export const Listening = () => (
  <>
    <Note x={170} y={62} lines={['LogTo(Print)']} color="yellow" />
    <Arrow from={[170, 72]} to={[170, 104]} />
    <Note x={170} y={186} lines={['INSERT INTO', '"Drinks" …']} color="green" />
  </>
)

// ---- part 2: looking for a drink ----

const menu = [['1', 'tea'], ['2', 'cocoa']]
function Look({ ask, marked, color, found }: { ask: string; marked?: number; color?: ThingColor; found: string }) {
  return (
    <>
      <Note x={170} y={44} lines={[ask]} color="yellow" />
      <TableCard x={92} y={76} name="Drinks" columns={['Id', 'Name']} rows={menu} markedRow={marked} />
      <Arrow from={[158, 134]} to={[202, 134]} />
      <Note x={268} y={156} lines={[found]} color={color ?? 'green'} />
    </>
  )
}
export const EveryRow = () => (
  <>
    <Note x={170} y={44} lines={['ToList()']} color="yellow" />
    <TableCard x={92} y={76} name="Drinks" columns={['Id', 'Name']} rows={menu} />
    <Arrow from={[158, 134]} to={[202, 134]} />
    <Note x={268} y={126} lines={['tea']} color="green" />
    <Note x={268} y={178} lines={['cocoa']} color="green" />
  </>
)
export const ByName = () => <Look ask="First(…)" marked={0} found="tea" />
export const FoundInTheBook = () => (
  <>
    <Note x={82} y={50} lines={['1. Find(2)']} color="yellow" />
    <Arrow from={[82, 58]} to={[82, 84]} />
    <TableCard x={82} y={92} name="Drinks" columns={['Id', 'Name']} rows={menu} markedRow={1} />
    <Note x={258} y={50} lines={['2. Find(2)']} color="yellow" />
    <Arrow from={[258, 58]} to={[258, 84]} />
    <path className="scenery-line" d="M206 92 H310 V206 H206 Z" fill="#fff8e7" />
    <path className="scenery-line" d="M206 92 H310 V122 H206 Z" fill={thingColors.yellow} />
    <Text x={258} y={113}>db</Text>
    <Text x={258} y={166} size={20}>cocoa</Text>
  </>
)
export const NobodyThere = () => <Look ask="Find(9)" found="null" color="pink" />

// ---- part 3: the old values and the new ones ----

function Compare({ now, sql, marked }: { now: [string, string]; sql: string; marked?: string }) {
  return (
    <>
      <TableCard x={170} y={6} name="db" color="yellow" columns={['', 'Name', 'Price']} rows={[['old', 'tea', '2'], ['new', ...now]]} markedColumn={marked} markColor="green" markedRow={marked === 'both' ? 1 : undefined} />
      <Arrow from={[170, 130]} to={[170, 160]} />
      <Note x={170} y={214} lines={[sql]} color={sql.startsWith('SET') ? 'green' : 'cream'} />
    </>
  )
}
export const OnePriceChanged = () => <Compare now={['tea', '3']} marked="Price" sql={'SET "Price"'} />
export const BothChanged = () => <Compare now={['hot tea', '3']} marked="both" sql={'SET "Name", "Price"'} />
export const BackAgain = () => <Compare now={['tea', '2']} sql="no SQL" />

// ---- part 4: taking a drink off the menu ----

export const TakenAway = () => (
  <>
    <Notebook lines={['- cocoa']} />
    <Arrow from={[156, 124]} to={[196, 124]} />
    <TableCard x={268} y={60} name="Drinks" columns={['Id', 'Name']} rows={menu} goneRows={[1]} />
  </>
)
export const NeverSaved = () => (
  <>
    <Notebook lines={['+ jam', '- jam']} />
    {table(menu)}
    <Text x={84} y={184}>no SQL</Text>
  </>
)
export const NoSuchRow = () => (
  <>
    <Notebook lines={['- Id 9']} />
    <Arrow from={[156, 124]} to={[196, 124]} />
    <TableCard x={268} y={60} name="Drinks" columns={['Id', 'Name']} rows={menu} />
    <Sign x={268} y={232} ok={false} />
  </>
)

// ---- part 5: every object wears a tag ----

function Tags({ first, step, second }: { first: string; step?: string; second?: string }) {
  const x = second ? 82 : 170
  return (
    <>
      <TeaGlass x={x} y={224} scale={1.5} />
      <Note x={x} y={122} lines={[first]} color="yellow" />
      {second && step && (
        <>
          <Note x={170} y={56} lines={[step]} color="cream" />
          <Arrow from={[142, 184]} to={[196, 184]} />
          <TeaGlass x={258} y={224} scale={1.5} />
          <Note x={258} y={122} lines={[second]} color="green" />
        </>
      )}
    </>
  )
}
export const NotSeen = () => <Tags first="Detached" />
export const AddedThenCalm = () => <Tags first="Added" step="SaveChanges()" second="Unchanged" />
export const ChangedThenCalm = () => <Tags first="Modified" step="SaveChanges()" second="Unchanged" />
export const DeletedThenGone = () => <Tags first="Deleted" step="SaveChanges()" second="Detached" />
