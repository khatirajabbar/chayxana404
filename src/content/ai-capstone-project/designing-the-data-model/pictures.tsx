import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'
import { Sheet } from '../../devops-and-deployment/drawing'
import { List } from '../drawing'

// ---- the opening scene: a note nobody can use ----

export const NoteProps = ({ shot }: { shot: number }) =>
  shot < 4 ? <Note x={38} y={492} lines={['kamran', 'evening?']} color="pink" scale={0.8} /> : <Note x={38} y={492} lines={['table 3', '19:00']} color="green" scale={0.8} />

// ---- part 1: what becomes a table? ----

export const ThreeTables = () => (
  <>
    <List name="MenuItems" color="teal" x={24} y={10} width={136} lines={['Name', 'Price', 'Note']} />
    <List name="Tables" color="yellow" x={182} y={10} width={136} lines={['Id', 'Seats']} />
    <List name="Bookings" color="green" x={182} y={138} width={136} lines={['TableId', 'Hour']} />
    <Arrow from={[250, 138]} to={[250, 122]} />
  </>
)
export const GuestStaysColumn = () => (
  <>
    <List name="Bookings" color="green" x={24} y={40} width={150} lines={['GuestName', 'Hour', 'People']} />
    <Box x={196} y={62} width={120} height={92} fill="#fff8e7" dashed />
    <Words x={256} y={104}>Guests</Words>
    <Words x={256} y={134} size={24}>?</Words>
  </>
)
export const OldAnswer = () => (
  <>
    <Note x={170} y={96} lines={['IsFree = false']} color="pink" scale={1.4} />
    <Words x={96} y={150} size={24}>19:00</Words>
    <Sign x={96} y={214} ok />
    <Words x={244} y={150} size={24}>20:00</Words>
    <Sign x={244} y={214} ok={false} />
  </>
)

// ---- part 2: the draft and the red pencil ----

const Draft = ({ crossed }: { crossed: string[] }) => (
  <Sheet x={50} y={4} width={240} height={232} name="Booking" color={crossed.length ? 'green' : 'pink'}>
    {['Id', 'GuestName', 'Phone', 'Time', 'TableNumber', 'Deposit', 'IsPaid'].map((name, index) => (
      <g key={name} opacity={crossed.includes(name) ? 0.65 : 1}>
        <Words x={72} y={60 + index * 28} size={20} middle={false}>{name}</Words>
        {crossed.includes(name) && <path className="scenery-line" d={`M66 ${54 + index * 28} h${name.length * 12 + 12}`} fill="none" />}
      </g>
    ))}
  </Sheet>
)
export const PromptPaper = () => <List name="prompt" color="blue" lines={['stories', 'rules', 'stack', 'limits']} marks={[true, true, true, true]} />
export const FirstDraft = () => <Draft crossed={[]} />
export const RedPencil = () => <Draft crossed={['Phone', 'Time', 'TableNumber', 'Deposit', 'IsPaid']} />
export const CleanBooking = () => <List name="Booking" color="green" y={8} lines={['Id', 'GuestName', 'Day', 'Hour', 'People', 'TableId']} />

// ---- part 3: types ----

const Row = ({ values, color }: { values: string[]; color: ThingColor }) => (
  <>
    {values.map((value, index) => (
      <g key={value}>
        <Box x={34 + index * 94} y={92} width={84} height={52} fill={thingColors[color]} />
        <Words x={76 + index * 94} y={126} size={23}>{value}</Words>
      </g>
    ))}
    <Arrow from={[40, 176]} to={[306, 176]} />
  </>
)
export const TextHours = () => <Row values={['10:00', '21:00', '9:00']} color="pink" />
export const NumberHours = () => <Row values={['9', '10', '21']} color="green" />
export const DoubleMoney = () => (
  <>
    <Words x={170} y={70} size={28}>0.1 + 0.2</Words>
    <Note x={170} y={154} lines={['0.30000000000000004']} color="pink" scale={1.2} />
    <Sign x={170} y={226} ok={false} />
  </>
)
export const DecimalMoney = () => (
  <>
    <Words x={170} y={70} size={28}>0.1m + 0.2m</Words>
    <Note x={170} y={154} lines={['0.3']} color="green" scale={1.5} />
    <Sign x={170} y={226} ok />
  </>
)

// ---- part 4: the rules in the database ----

const Seats = ({ first, second, at, ok }: { first: string; second: string; at: [string, string]; ok: boolean }) => (
  <>
    <Note x={96} y={100} lines={[first, at[0]]} color="yellow" scale={1.25} />
    <Note x={246} y={100} lines={[second, at[1]]} color={ok ? 'yellow' : 'pink'} scale={1.25} />
    <path className="scenery-line" d="M60 152 H280 M100 152 V228 M240 152 V228" fill="none" />
    <Words x={170} y={140} size={20}>table 1</Words>
    <Sign x={170} y={222} ok={ok} />
  </>
)
export const TwoOnOneTable = () => <Seats first="noxud" second="xezri" at={['19:00', '19:00']} ok={false} />
export const SecondRefused = () => (
  <>
    <Note x={96} y={100} lines={['noxud', '19:00']} color="green" scale={1.25} />
    <Sign x={96} y={170} ok />
    <Note x={246} y={100} lines={['xezri', '19:00']} color="pink" scale={1.25} />
    <Sign x={246} y={170} ok={false} />
    <Words x={170} y={214} size={24}>UNIQUE</Words>
  </>
)
export const NextHour = () => <Seats first="noxud" second="xezri" at={['19:00', '20:00']} ok />
export const TableNine = () => (
  <>
    <Note x={86} y={130} lines={['TableId', '9']} color="pink" scale={1.2} />
    <Arrow from={[152, 96]} to={[194, 96]} />
    <Box x={206} y={56} width={108} height={82} fill="#fff8e7" dashed />
    <Words x={260} y={106} size={30}>?</Words>
    <Words x={170} y={206} size={22}>1, 2, 3, 4</Words>
  </>
)

// ---- part 5: ask the model ----

const HouseTables = ({ free }: { free: number[] }) => (
  <>
    {[2, 2, 4, 6].map((seats, index) => (
      <g key={index}>
        <Box x={42 + (index % 2) * 136} y={24 + Math.floor(index / 2) * 106} width={120} height={90} fill={free.includes(index + 1) ? thingColors.green : '#fff8e7'} />
        <Words x={102 + (index % 2) * 136} y={62 + Math.floor(index / 2) * 106} size={22}>{`table ${index + 1}`}</Words>
        <Words x={102 + (index % 2) * 136} y={94 + Math.floor(index / 2) * 106} size={19}>{`${seats} seats`}</Words>
      </g>
    ))}
  </>
)
export const TwoFit = () => <HouseTables free={[3, 4]} />
export const OneLeft = () => <HouseTables free={[4]} />
export const TonightList = () => <List name="2027-01-15" color="purple" lines={['12  dolma   t1', '19  noxud   t3', '20  kamran  t1']} />
export const NoAnswer = () => (
  <>
    <Note x={170} y={112} lines={['paid online?']} color="yellow" scale={1.4} />
    <Words x={170} y={176} size={44}>?</Words>
    <Words x={170} y={224} size={22}>later</Words>
  </>
)
