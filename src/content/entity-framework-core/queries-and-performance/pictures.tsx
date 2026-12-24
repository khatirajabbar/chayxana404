import { Arrow, Note, Sign } from '../../../scenery/props'
import { TableCard } from '../../../scenery/TableCard'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const Text = ({ x, y, size = 18, children }: { x: number; y: number; size?: number; children: string }) => (
  <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: size }}>{children}</text>
)

// ---- the opening scene: every trip brings one glass ----

export function GlassByGlassProps({ shot }: { shot: number }) {
  const glasses = shot === 0 ? 0 : shot === 1 ? 1 : shot < 4 ? 2 : 3
  return (
    <>
      {[-46, 6, 58].slice(0, glasses).map((x) => <TeaGlass key={x} x={x} y={492} scale={0.8} />)}
    </>
  )
}

// ---- the road between the program and the cellar, which is the database ----

function Cellar({ rows }: { rows?: string }) {
  return (
    <g className="scenery-line" transform="translate(278 190)">
      <path d="M-46 0 V-62 Q-46 -108 0 -108 Q46 -108 46 -62 V0 Z" fill="var(--wood-light)" />
      <path d="M-30 0 V-56 Q-30 -88 0 -88 Q30 -88 30 -56 V0 Z" fill="#5b3a29" />
      <Note x={0} y={-8} lines={[rows ?? 'db']} color="cream" />
    </g>
  )
}

type RoadProps = { trips: number; label?: string; basket: string; color?: ThingColor; rows?: string; ok?: boolean }

// `trips` arrows: one for every query that is sent.
function Road({ trips, label, basket, color = 'yellow', rows, ok }: RoadProps) {
  return (
    <>
      <Cellar rows={rows} />
      <Note x={80} y={176} lines={[basket]} color={color} />
      {Array.from({ length: trips }, (_, index) => (
        <Arrow key={index} from={[218, 98 + index * 22]} to={[134, 98 + index * 22]} />
      ))}
      {label && <Text x={176} y={78} size={22}>{label}</Text>}
      {ok !== undefined && <Sign x={80} y={116} ok={ok} />}
    </>
  )
}

// ---- part 1: when does it run ----

export const NoTrip = () => <Road trips={0} label="0" basket="Where" />
export const OneTrip = () => <Road trips={1} label="1" basket="List" color="green" />
export const TwoTrips = () => <Road trips={2} label="2" basket="200, 200" color="pink" />
export const OneTripTwoLooks = () => <Road trips={1} label="1" basket="200, 200" color="green" />

// ---- part 2: the slip grows with every step ----

const Slip = ({ lines }: { lines: string[] }) => <Note x={170} y={214} lines={lines} />
export const WithWhere = () => <Slip lines={['SELECT', 'WHERE']} />
export const WithOrder = () => <Slip lines={['SELECT', 'WHERE', 'ORDER BY']} />
export const WithLimit = () => <Slip lines={['SELECT', 'WHERE', 'ORDER BY', 'LIMIT']} />
export const OnlyANumber = () => <Road trips={1} basket="200" rows="COUNT" color="green" />

// ---- part 3: who does the picking ----

export const PickedInTheCellar = () => <Road trips={1} label="200" basket="200" rows="1000" color="green" ok />
export const PickedAtHome = () => <Road trips={1} label="1000" basket="200" rows="1000" color="pink" ok={false} />
export const HalfAndHalf = () => <Road trips={1} label="200" basket="100" rows="1000" color="green" ok />

// ---- part 4: a trip for every guest ----

export const FourTrips = () => <Road trips={4} label="1 + 3" basket="3" color="pink" ok={false} />
export const HundredTrips = () => <Road trips={4} label="1 + 100" basket="100" color="pink" ok={false} />
export const OneFullTray = () => <Road trips={1} label="1" basket="3" color="green" ok />

// ---- part 5: only the columns you need ----

const allColumns = ['Id', 'Name', 'Price', 'Recipe']
const oneRow = [['1', 'tea', '2', '…'], ['2', 'cocoa', '4', '…']]
function Columns({ needed, ok }: { needed: string[]; ok: boolean }) {
  return (
    <>
      <TableCard x={170} y={24} name="Drinks" columns={allColumns} rows={oneRow} />
      <Arrow from={[170, 144]} to={[170, 166]} />
      <Note x={145} y={222} lines={[needed.join(' ')]} color={ok ? 'green' : 'pink'} />
      <Sign x={308} y={224} ok={ok} />
    </>
  )
}
export const EveryColumn = () => <Columns needed={allColumns} ok={false} />
export const OnlyNames = () => <Columns needed={['Name']} ok />
export const TwoColumns = () => <Columns needed={['Name', 'Price']} ok />

// ---- part 6: does the context take notes ----

function Notebook({ count, color }: { count: string; color: ThingColor }) {
  return (
    <g className="scenery-line" transform="translate(246 190)">
      <path d="M-62 0 V-100 H62 V0 Z" fill={thingColors[color]} />
      <path d="M-50 -8 V-92 H54 V-8 Z" fill="#fff8e7" strokeWidth="3" />
      <Text x={2} y={-62} size={17}>tracked</Text>
      <Text x={2} y={-28} size={26}>{count}</Text>
    </g>
  )
}
const Read = ({ rows, count, color }: { rows: string; count: string; color: ThingColor }) => (
  <>
    <Note x={86} y={164} lines={['read', rows]} />
    <Arrow from={[138, 138]} to={[176, 138]} />
    <Notebook count={count} color={color} />
  </>
)
export const AllWrittenDown = () => <Read rows="1000" count="1000" color="red" />
export const NothingWrittenDown = () => <Read rows="1000" count="0" color="teal" />
export const ChangeNotSeen = () => (
  <>
    <Note x={86} y={164} lines={['Price', '2 → 3']} color="pink" />
    <Sign x={86} y={92} ok={false} />
    <Notebook count="0" color="teal" />
  </>
)
