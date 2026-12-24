import type { ReactNode } from 'react'
import { Arrow, Crate, Jar, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'

const table = 236

// ---- the opening scene: samo makes a tea for every time the name is called ----

export function CalledProps({ shot }: { shot: number }) {
  const glasses = [0, 1, 1, 2, 2, 5][shot]
  return Array.from({ length: glasses }, (_, index) => <TeaGlass key={index} x={-88 + index * 34} y={492} scale={0.66} />)
}

// ---- part 1: a method and its calls ----

// The method: a board with its name on top and its steps below.
function Steps({ x, name, steps, asleep = false }: { x: number; name: string; steps: string[]; asleep?: boolean }) {
  return (
    <g className="scenery-line" transform={`translate(${x} ${table - 10})`} opacity={asleep ? 0.55 : 1}>
      <path d="M-70 0 V-134 H70 V0 Z" fill="#fff3d6" strokeDasharray={asleep ? '8 9' : undefined} />
      <path d="M-70 -98 V-134 H70 V-98 Z" fill="#5cbcb3" />
      <text y="-110" textAnchor="middle" className="scenery-text" style={{ fontSize: 19 }}>{name}</text>
      {steps.map((step, index) => (
        <text key={step} y={-62 + index * 34} textAnchor="middle" className="scenery-text" style={{ fontSize: 19 }}>{step}</text>
      ))}
    </g>
  )
}

export const CalledOnce = () => (
  <>
    <Note x={78} y={130} lines={['MakeTea();']} color="yellow" />
    <Arrow from={[152, 114]} to={[182, 130]} />
    <Steps x={260} name="MakeTea" steps={['"boil"', '"brew"']} />
  </>
)
export const CalledTwice = () => (
  <>
    <Note x={78} y={84} lines={['MakeTea();']} color="yellow" />
    <Note x={78} y={146} lines={['"next"']} />
    <Note x={78} y={208} lines={['MakeTea();']} color="yellow" />
    <Arrow from={[152, 70]} to={[182, 116]} />
    <Arrow from={[152, 188]} to={[182, 164]} />
    <Steps x={260} name="MakeTea" steps={['"boil"', '"brew"']} />
  </>
)
export const NeverCalled = () => (
  <>
    <Note x={78} y={130} lines={['"open"']} />
    <Steps x={260} name="MakeTea" steps={['"boil"', '"brew"']} asleep />
  </>
)

// ---- part 2: parameters and arguments ----

// The arguments fall into the parameters, from left to right.
const Falling = ({ values }: { values: [string, string][] }) =>
  values.map(([name, value], index) => (
    <g key={name}>
      <Note x={90 + index * 160} y={62} lines={[value]} color="yellow" />
      <Arrow from={[90 + index * 160, 74]} to={[90 + index * 160, 118]} />
      <Jar x={90 + index * 160} y={table - 4} name={name} value={value.replaceAll('"', '')} color="teal" />
    </g>
  ))

export const ForDolma = () => <Falling values={[['guest', '"dolma"'], ['sugar', '2']]} />
export const ForKamran = () => <Falling values={[['guest', '"kamran"'], ['sugar', '5']]} />
export const WrongOrder = () => (
  <>
    <Note x={90} y={62} lines={['2']} color="pink" />
    <Note x={250} y={62} lines={['"dolma"']} color="pink" />
    <Arrow from={[90, 74]} to={[90, 118]} />
    <Arrow from={[250, 74]} to={[250, 118]} />
    <Jar x={88} y={table - 4} name="string guest" value="" color="teal" />
    <Jar x={256} y={table - 4} name="int sugar" value="" color="teal" />
    <Sign x={170} y={116} ok={false} />
  </>
)
export const OneMissing = () => (
  <>
    <Note x={90} y={62} lines={['"dolma"']} color="yellow" />
    <Arrow from={[90, 74]} to={[90, 118]} />
    <Jar x={90} y={table - 4} name="guest" value="dolma" color="teal" />
    <Jar x={250} y={table - 4} name="sugar" value="?" color="teal" />
    <Sign x={250} y={106} ok={false} />
  </>
)

// ---- part 3: return ----

// Values go in on the left, the returned value comes out on the right.
function Till({ out }: { out: ReactNode }) {
  return (
    <>
      <Crate x={40} y={120} scale={0.9} color="yellow">3</Crate>
      <Crate x={40} y={206} scale={0.9} color="yellow">2</Crate>
      <Arrow from={[74, 100]} to={[106, 122]} />
      <Arrow from={[74, 176]} to={[106, 156]} />
      <g className="scenery-line">
        <path d="M112 92 H216 V200 H112 Z" fill="#5cbcb3" />
        <text x="164" y="132" textAnchor="middle" className="scenery-text" style={{ fontSize: 21 }}>Bill</text>
        <text x="164" y="172" textAnchor="middle" className="scenery-text" style={{ fontSize: 21 }}>3 * 2</text>
      </g>
      <Arrow from={[222, 146]} to={[250, 146]} />
      {out}
    </>
  )
}

export const SixComesOut = () => <Till out={<Jar x={296} y={190} name="bill" value="6" color="pink" />} />
export const PlusOne = () => (
  <Till
    out={
      <>
        <Note x={296} y={90} lines={['6 + 1']} />
        <Jar x={296} y={214} name="bill" value="7" color="pink" />
      </>
    }
  />
)
// Nobody caught the 6, so it lies on the floor.
export const NobodyTookIt = () => (
  <Till out={<g transform="rotate(24 296 214)"><Crate x={296} y={226} scale={0.85} color="cream">6</Crate></g>} />
)
export const OneWayWithout = () => (
  <>
    <Note x={82} y={76} lines={['guests > 4']} color="yellow" />
    <Arrow from={[158, 56]} to={[204, 56]} />
    <Note x={262} y={76} lines={['"wait"']} color="green" />
    <Note x={82} y={184} lines={['guests: 2']} color="yellow" />
    <Arrow from={[158, 164]} to={[218, 164]} />
    <Note x={250} y={184} lines={['?']} color="pink" />
    <Sign x={304} y={188} ok={false} />
  </>
)

// ---- part 4: what a method gets ----

export const OnlyACopy = () => (
  <>
    <Jar x={90} y={200} name="sugar" value="2" />
    <Arrow from={[136, 160]} to={[196, 160]} />
    <Jar x={246} y={200} name="amount" value="7" oldValue="2" color="teal" />
  </>
)
export const TheVariableItself = () => (
  <>
    <Note x={90} y={70} lines={['sugar']} color="yellow" />
    <Note x={250} y={70} lines={['ref amount']} color="teal" />
    <Arrow from={[96, 82]} to={[136, 128]} />
    <Arrow from={[244, 82]} to={[206, 128]} />
    <Crate x={170} y={222} scale={1.4} color="cream">7</Crate>
  </>
)
export const TwoAnswers = () => (
  <>
    <Note x={42} y={146} lines={['"7"']} color="yellow" />
    <Arrow from={[78, 126]} to={[104, 126]} />
    <Note x={172} y={146} lines={['TryParse']} color="teal" />
    <Arrow from={[234, 106]} to={[256, 88]} />
    <Arrow from={[234, 150]} to={[256, 176]} />
    <Jar x={300} y={110} name="ok" value="True" color="pink" />
    <Jar x={300} y={232} name="age" value="7" color="pink" />
  </>
)
export const SameGlass = () => (
  <>
    <Note x={90} y={60} lines={['mine']} color="yellow" />
    <Note x={250} y={60} lines={['tea']} color="teal" />
    <Arrow from={[96, 72]} to={[140, 118]} />
    <Arrow from={[244, 72]} to={[200, 118]} />
    <TeaGlass x={170} y={186} scale={1.25} />
    <Note x={170} y={table + 2} scale={1.1} lines={['Sugar 2 → 7']} color="yellow" />
  </>
)

// ---- part 5: default values and named arguments ----

const Glasses = ({ count }: { count: number }) =>
  Array.from({ length: count }, (_, index) => <TeaGlass key={index} x={170 + (index - (count - 1) / 2) * 62} y={228} />)

export const OneByItself = () => (
  <>
    <Note x={90} y={70} lines={['"tea"']} color="yellow" />
    <Note x={236} y={70} lines={['glasses = 1']} color="teal" />
    <Glasses count={1} />
  </>
)
export const ThreeWanted = () => (
  <>
    <Note x={110} y={70} lines={['"tea"']} color="yellow" />
    <Note x={220} y={70} lines={['3']} color="yellow" />
    <Glasses count={3} />
  </>
)
export const WithNames = () => (
  <>
    <Note x={80} y={70} lines={['glasses: 3']} color="yellow" />
    <Note x={246} y={70} lines={['drink: "tea"']} color="yellow" />
    <Glasses count={3} />
  </>
)

// ---- part 6: overloads ----

function TwoPays({ call, chosen, second = 'Pay(tea, jam)' }: { call: string; chosen?: number; second?: string }) {
  return (
    <>
      <Note x={164} y={60} lines={[call]} color="yellow" />
      <Note x={72} y={190} lines={['Pay(tea)']} color={chosen === 0 ? 'teal' : 'cream'} />
      <Note x={248} y={190} lines={[second]} color={chosen === 1 ? 'teal' : 'cream'} />
      {chosen === 0 && <Arrow from={[144, 72]} to={[90, 138]} />}
      {chosen === 1 && <Arrow from={[184, 72]} to={[236, 138]} />}
      {chosen === undefined && <Sign x={164} y={134} ok={false} />}
    </>
  )
}

export const FirstPay = () => <TwoPays call="Pay(3)" chosen={0} />
export const SecondPay = () => <TwoPays call="Pay(3, 1)" chosen={1} />
export const WhichPay = () => <TwoPays call="Pay(3)" second="Pay(cake)" />
