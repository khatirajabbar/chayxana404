import { ObjectCard } from '../../../scenery/ObjectCard'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TableCard } from '../../../scenery/TableCard'
import { thingColors } from '../../../scenery/Thing'

const Text = ({ x, y, size = 18, children }: { x: number; y: number; size?: number; children: string }) => (
  <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: size }}>{children}</text>
)

// ---- the opening scene: a door on the plan, and a wall in the house ----

export function DoorOnThePlanProps({ shot }: { shot: number }) {
  return (
    <>
      <g className="scenery-line" transform="translate(-58 493)">
        <path d="M-42 0 V-66 H42 V0 Z" fill="#cfe4f2" />
        <path d="M-30 -6 V-38 L0 -58 L30 -38 V-6 Z" fill="none" strokeWidth="3" />
        <path d="M-9 -6 V-30 H9 V-6 Z" fill={thingColors.red} strokeWidth="3" />
      </g>
      {shot === 2 && <path className="scenery-line" d="M58 470 l-8 -20 l18 10 l8 -20 l6 20 l18 -8 l-10 18" fill={thingColors.yellow} />}
      {shot >= 4 && <Note x={58} y={493} lines={['1. …', '2. …']} color="green" />}
    </>
  )
}

// ---- part 1: the class and the table ----

const threeColumns = ['Name', 'Price', 'Sugar']
type TwoSidesProps = { sweetClass?: boolean; sweetTable?: boolean; empty?: boolean; ok: boolean }

// The class on the left, the real table on the right.
function TwoSides({ sweetClass, sweetTable, empty, ok }: TwoSidesProps) {
  const row = sweetTable ? ['tea', '2', '0'] : ['tea', '2']
  return (
    <>
      <ObjectCard x={78} y={36} width={112} title="Drink" has={threeColumns.slice(0, sweetClass ? 3 : 2)} chosen="Sugar" color="yellow" />
      <TableCard x={240} y={36} name="Drinks" columns={threeColumns.slice(0, sweetTable ? 3 : 2)} rows={empty ? [] : [row]} markedColumn="Sugar" />
      <Sign x={234} y={214} ok={ok} />
    </>
  )
}
export const BothAgree = () => <TwoSides ok />
export const OnlyTheClass = () => <TwoSides sweetClass ok={false} />
export const EmptyAgain = () => <TwoSides sweetClass sweetTable empty ok={false} />
export const OnlyMyTable = () => (
  <>
    <TableCard x={117} y={24} name="Drinks" columns={threeColumns} rows={[['tea', '2', '0']]} markedColumn="Sugar" />
    <TableCard x={258} y={140} name="Drinks" columns={['Name', 'Price']} rows={[['tea', '2']]} color="pink" />
    <Sign x={286} y={78} ok />
    <Sign x={140} y={214} ok={false} />
  </>
)

// ---- part 2: what `migrations add` writes ----

export const SameVersion = () => (
  <>
    <Note x={170} y={84} lines={['EF Core 10.0.16']} color="yellow" />
    <Note x={170} y={150} lines={['Design 10.0.16']} color="green" />
    <Note x={170} y={216} lines={['dotnet-ef 10.0.16']} />
  </>
)
export const FirstFiles = () => (
  <>
    <Note x={170} y={84} lines={['…_Start.cs']} color="yellow" />
    <Note x={170} y={150} lines={['…_Start.Designer.cs']} />
    <Note x={170} y={216} lines={['TeaHouseModelSnapshot.cs']} color="green" />
  </>
)
function Compared({ sweet, result }: { sweet?: boolean; result: string }) {
  return (
    <>
      <ObjectCard x={87} y={24} width={130} title="snapshot" has={['Name', 'Price']} color="green" />
      <ObjectCard x={264} y={24} width={130} title="Drink" has={threeColumns.slice(0, sweet ? 3 : 2)} chosen="Sugar" color="yellow" />
      <Note x={170} y={232} lines={[result]} color={sweet ? 'yellow' : 'cream'} />
    </>
  )
}
export const FoundOneChange = () => <Compared sweet result="+ Sugar" />
export const FoundNothing = () => <Compared result="Up() { }" />

// ---- part 3: read what it wrote ----

export const SugarAdded = () => (
  <>
    <TableCard x={170} y={40} name="Drinks" columns={threeColumns} rows={[['tea', '2', '0'], ['cocoa', '4', '0']]} markedColumn="Sugar" />
    <Sign x={170} y={222} ok />
  </>
)
export const InSql = () => (
  <>
    <Note x={170} y={96} lines={['ALTER TABLE', '+ Sugar']} color="yellow" />
    <TableCard x={170} y={124} name="__EFMigrationsHistory" columns={['MigrationId']} rows={[['…_AddSugar']]} markedRow={0} />
  </>
)
export const PriceBecameGlasses = () => (
  <>
    <TableCard x={88} y={40} name="Drinks" columns={['Name', 'Price']} rows={[['tea', '2'], ['cocoa', '4']]} markedColumn="Price" />
    <TableCard x={258} y={40} name="Drinks" columns={['Name', 'Glasses']} rows={[['tea', '2'], ['cocoa', '4']]} markedColumn="Glasses" markColor="pink" />
    <Sign x={254} y={222} ok={false} />
  </>
)
export const PriceDropped = () => (
  <>
    <TableCard x={170} y={40} name="Drinks" columns={threeColumns} rows={[['tea', '2', '0'], ['cocoa', '4', '0']]} goneColumn="Price" />
    <Sign x={170} y={222} ok={false} />
  </>
)

// ---- part 4: apply them ----

const History = ({ y, rows }: { y: number; rows: string[][] }) => (
  <TableCard x={170} y={y} name="__EFMigrationsHistory" columns={['MigrationId']} rows={rows} />
)
const applied = [['…_Start'], ['…_AddSugar']]
export const TwoWaiting = () => (
  <>
    <History y={24} rows={[]} />
    <Note x={82} y={196} lines={['…_Start']} color="pink" />
    <Note x={246} y={196} lines={['…_AddSugar']} color="pink" />
  </>
)
export const TwoApplied = () => (
  <>
    <History y={24} rows={applied} />
    <Sign x={170} y={214} ok />
  </>
)
export const TeaStays = () => (
  <>
    <History y={6} rows={applied} />
    <TableCard x={170} y={140} name="Drinks" columns={['Id', 'Name']} rows={[['1', 'tea']]} color="yellow" markedRow={0} />
  </>
)
export const NotInTheSnapshot = () => (
  <>
    <ObjectCard x={87} y={24} width={130} title="snapshot" has={threeColumns} color="green" />
    <ObjectCard x={264} y={24} width={130} title="Drink" has={[...threeColumns, 'City']} chosen="City" color="yellow" />
    <Sign x={82} y={224} ok={false} />
  </>
)

// ---- part 5: go back ----

export const FileThrownAway = () => (
  <>
    <Note x={170} y={96} lines={['…_Start.cs']} color="yellow" />
    <g opacity="0.55"><Note x={170} y={168} lines={['…_AddSugar.cs']} /></g>
    <path className="scenery-line" d="M100 126 L240 168 M240 126 L100 168" stroke="var(--red)" fill="none" />
  </>
)
export const OneStepBack = () => (
  <>
    <Note x={82} y={150} lines={['…_Start']} color="green" />
    <Note x={252} y={150} lines={['…_AddSugar']} />
    <Arrow from={[252, 90]} to={[92, 90]} />
    <Text x={172} y={74} size={20}>Down()</Text>
  </>
)
export const SugarLost = () => (
  <>
    <TableCard x={85} y={50} name="Drinks" columns={['Name', 'Sugar']} rows={[['tea', '3']]} markedColumn="Sugar" />
    <Arrow from={[152, 100]} to={[190, 100]} />
    <TableCard x={262} y={50} name="Drinks" columns={['Name', 'Sugar']} rows={[['tea', '0']]} markedColumn="Sugar" markColor="pink" />
    <Sign x={262} y={210} ok={false} />
  </>
)
export const OneMoreStep = () => (
  <>
    <Note x={170} y={72} lines={['…_Start']} />
    <Note x={170} y={138} lines={['…_AddSugar']} />
    <Note x={170} y={204} lines={['…_RemoveSugar']} color="green" />
    <Arrow from={[284, 60]} to={[284, 190]} />
  </>
)

// ---- part 6: what goes into Git ----

function Commit({ lines, ok }: { lines: string[]; ok: boolean }) {
  return (
    <>
      <Note x={148} y={210} lines={lines} color={ok ? 'green' : 'pink'} />
      <Sign x={296} y={150} ok={ok} />
    </>
  )
}
export const FilesTogether = () => <Commit lines={['Drink.cs', '…_AddSugar.cs', '…Designer.cs', '…Snapshot.cs']} ok />
export const DatabaseToo = () => <Commit lines={['Drink.cs', '…_AddSugar.cs', '…Designer.cs', '…Snapshot.cs', 'tea.db']} ok={false} />
export const OnlyTheClassSent = () => <Commit lines={['Drink.cs']} ok={false} />
