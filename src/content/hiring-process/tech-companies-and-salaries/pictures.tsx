import { Arrow, Crate, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'
import { Page, Tag } from '../drawing'

const table = 236

// ---- the opening scene: what noxud heard, and what kamran writes down ----

const heard = [['1000000'], ['who?'], ['a man', 'on a bus'], ['no name', 'no date'], ['very sure']]
export const RumourProps = ({ shot }: { shot: number }) => (
  <Note x={58} y={490} scale={0.8} lines={heard[shot]} color={shot === 3 ? 'pink' : 'cream'} />
)

// ---- part 1: who does the developer work for? ----

function Path({ steps, colors }: { steps: string[]; colors: ThingColor[] }) {
  return (
    <>
      {steps.map((step, index) => (
        <g key={step}>
          <Tag x={170} y={62 + index * 82} text={step} color={colors[index]} width={230} />
          {index > 0 && <Arrow from={[170, -14 + index * 82]} to={[170, 16 + index * 82]} />}
        </g>
      ))}
    </>
  )
}

export const OwnProduct = () => <Path steps={['developers', 'our own app', 'thousands of users']} colors={['yellow', 'teal', 'cream']} />
export const ForAClient = () => <Path steps={['developers', 'our company', 'a client’s project']} colors={['yellow', 'teal', 'pink']} />
export const InsideABank = () => (
  <>
    <Box x={32} y={20} width={282} height={214} fill={thingColors.blue} />
    <Words x={170} y={52} size={20}>bank · telecom · shop</Words>
    <Tag x={170} y={122} text="IT department" color="yellow" width={190} />
    <Tag x={100} y={206} text="payments" color="cream" width={120} />
    <Tag x={240} y={206} text="reports" color="cream" width={120} />
  </>
)
export const YoungCompany = () => (
  <>
    <Page name="startup" color="orange" lines={['a small team', 'a very new product', 'money for how long?']} />
    <TeaGlass x={58} y={table} />
    <TeaGlass x={118} y={table} />
  </>
)

// ---- part 2: five tables, and the one in the middle ----

function Row({ values, middle, average }: { values: number[]; middle: number[]; average: string }) {
  const gap = values.length > 5 ? 53 : 62
  return (
    <>
      <Note x={96} y={86} lines={[`average ${average}`]} color="pink" />
      <Note x={252} y={86} lines={['median']} color="yellow" />
      {values.map((value, index) => (
        <Crate key={index} x={170 + (index - (values.length - 1) / 2) * gap} y={210} scale={gap / 63} color={middle.includes(index) ? 'yellow' : 'cream'}>
          {value}
        </Crate>
      ))}
    </>
  )
}

export const QuietEvening = () => <Row values={[3, 4, 4, 4, 5]} middle={[2]} average="4" />
export const WindyTable = () => <Row values={[3, 4, 4, 5, 34]} middle={[2]} average="10" />
export const EvenWindier = () => <Row values={[3, 4, 4, 5, 84]} middle={[2]} average="20" />
export const SixTables = () => <Row values={[2, 3, 4, 5, 6, 34]} middle={[2, 3]} average="9" />

// ---- part 3: what the official table really says ----

export const TwoAverages = () => (
  <>
    <Box x={30} y={58} width={165} height={52} fill={thingColors.cream} />
    <Words x={112} y={91} size={22}>1103.2</Words>
    <Words x={30} y={46} size={19} middle={false}>all of the economy</Words>
    <Box x={30} y={156} width={281} height={52} fill={thingColors.yellow} />
    <Words x={170} y={189} size={22}>1877.0</Words>
    <Words x={30} y={144} size={19} middle={false}>information, communication</Words>
  </>
)

const counted = [5136, 10268, 15227, 16890, 18780]
const upTo = ['500', '700', '900', '1000', '1100']
export const HalfOfThem = () => (
  <>
    {counted.map((people, index) => (
      <g key={people}>
        <Words x={48} y={40 + index * 42} size={19}>{upTo[index]}</Words>
        <Box x={84} y={18 + index * 42} width={people / 80} height={31} fill={index === 4 ? thingColors.yellow : thingColors.cream} />
        <Words x={92} y={40 + index * 42} size={18} middle={false}>{people}</Words>
      </g>
    ))}
    <path className="scenery-line" d={`M${84 + 17140 / 80} 8 V226`} strokeDasharray="8 8" fill="none" />
  </>
)
export const WhoIsInside = () => (
  <Page name="info, communication" color="teal" step={36} lines={['programming', 'phone and internet', 'TV, radio, film', 'books, newspapers']} />
)
export const EighteenPeople = () => (
  <>
    <Box x={32} y={24} width={282} height={118} fill={thingColors.cream} />
    <Words x={170} y={78} size={28}>35 369</Words>
    <Words x={170} y={112} size={19}>answers, all countries</Words>
    <Box x={32} y={178} width={12} height={40} fill={thingColors.red} />
    <Words x={58} y={206} size={22} middle={false}>18 from azerbaijan</Words>
  </>
)

// ---- part 4: the same gross, three years ----

function TaxYear({ year, rate, tax }: { year: string; rate: string; tax: string }) {
  return (
    <>
      <Tag x={104} y={62} text="gross 1000" color="cream" width={140} />
      <Tag x={258} y={62} text={year} color="teal" width={96} />
      <Arrow from={[104, 72]} to={[104, 124]} />
      <Words x={214} y={108} size={20}>{`800 × ${rate}`}</Words>
      <Tag x={104} y={172} text="income tax" color="cream" width={140} />
      <Tag x={258} y={172} text={tax} color="pink" width={96} />
      <Words x={176} y={218} size={19}>+ insurance, see the rules</Words>
    </>
  )
}
export const Tax2026 = () => <TaxYear year="2026" rate="3%" tax="24" />
export const Tax2027 = () => <TaxYear year="2027" rate="5%" tax="40" />
export const Tax2028 = () => <TaxYear year="2028" rate="7%" tax="56" />
export const TwoKinds = () => (
  <>
    <Tag x={86} y={90} text="gross" color="yellow" width={110} />
    <Tag x={262} y={90} text="net" color="teal" width={110} />
    <Words x={174} y={84} size={34}>≠</Words>
    <Page y={124} name="ask first" color="cream" lines={['before or after tax?']} />
  </>
)

// ---- part 5: a row of the sheet ----

export const CheckableRow = () => <Page name="my sheet" color="green" marks={[true, true, true, true]} lines={['what it counts', 'gross or net', 'source and date', 'its limits']} />
export const BusRow = () => (
  <Page name="my sheet" color="pink" marks={[false, false, false, false]} lines={['what it counts', 'gross or net', 'source and date', 'its limits']} />
)
export const AskPeople = () => (
  <>
    <Note x={170} y={84} lines={['how much do you get?']} color="pink" />
    <Sign x={170} y={136} scale={0.8} ok={false} />
    <Note x={170} y={190} lines={['what range is usual?']} color="teal" />
    <Sign x={170} y={242} scale={0.8} ok />
  </>
)
