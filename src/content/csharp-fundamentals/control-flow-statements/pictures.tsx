import type { ReactNode } from 'react'
import { Arrow, Crate, Jar, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'

const table = 236

// ---- the opening scene: nərgiz washes a glass, xəzri empties it again ----

// A glass that somebody has already emptied.
const EmptyGlass = ({ x }: { x: number }) => (
  <g className="scenery-line" transform={`translate(${x} 492) scale(0.68)`}>
    <ellipse cx="0" cy="-3" rx="26" ry="6" fill="#fff8e7" />
    <path d="M-15 -52 C-13 -36 -9 -34 -10 -28 C-20 -18 -16 -6 0 -6 C16 -6 20 -18 10 -28 C9 -34 13 -36 15 -52 Z" fill="#fff" fillOpacity="0.55" />
  </g>
)

export function WashingProps({ shot }: { shot: number }) {
  if (shot === 5) {
    // The plate that dolma dropped.
    return (
      <g className="scenery-line" fill="#fff8e7">
        <path d="M-48 478 Q-44 464 -16 462 l-6 10 l10 6 l-8 14 Q-46 490 -48 478 Z" />
        <path d="M46 480 Q44 464 14 462 l4 9 l-10 8 l6 13 Q46 492 46 480 Z" />
        <path d="M-6 490 l5 -10 l6 10 Z" />
        <path d="M60 491 l8 -8 l4 9 Z" />
      </g>
    )
  }
  return Array.from({ length: shot + 1 }, (_, index) => <EmptyGlass key={index} x={-74 + index * 32} />)
}

// ---- part 1: scope ----

// The block is a kitchen: what is made there stays there.
function Kitchen({ children, outside }: { children?: ReactNode; outside?: ReactNode }) {
  return (
    <>
      <g className="scenery-line">
        <path d="M136 60 H326 V230 H136 Z" fill="#5cbcb3" />
        <text x="154" y="94" className="scenery-text" style={{ fontSize: 26 }}>{'{'}</text>
        <text x="298" y="220" className="scenery-text" style={{ fontSize: 26 }}>{'}'}</text>
      </g>
      {children}
      {outside}
    </>
  )
}

export const MadeInside = () => (
  <Kitchen outside={<Jar x={66} y={table - 10} name="glasses" value="5" />}>
    <Jar x={230} y={204} name="extra" value="2" color="pink" />
  </Kitchen>
)
export const ReachesOut = () => (
  <Kitchen outside={<Jar x={66} y={table - 10} name="glasses" value="1" oldValue="5" />}>
    <Note x={230} y={170} lines={['glasses = 1']} color="yellow" />
    <Arrow from={[156, 190]} to={[118, 190]} />
  </Kitchen>
)
export const GoneOutside = () => (
  <>
    <Jar x={66} y={table - 10} name="glasses" value="5" />
    <path className="scenery-line" d="M136 60 H326 V230 H136 Z" fill="none" strokeDasharray="8 10" />
    <Note x={230} y={134} lines={['extra ?']} color="pink" />
    <Sign x={230} y={212} ok={false} />
  </>
)

// ---- part 2: the switch statement ----

// The value stands on top. Its case is teal, and the arrow goes to what this case prints.
function Board({ value, rows, chosen }: { value: string; rows: [string, string][]; chosen: number }) {
  return (
    <>
      <Note x={100} y={46} lines={[value]} color="yellow" />
      {rows.map(([label, result], index) => (
        <g key={label}>
          <Note x={100} y={110 + index * 56} lines={[label]} color={index === chosen ? 'teal' : 'cream'} />
          <Note x={280} y={110 + index * 56} lines={[result]} color={index === chosen ? 'green' : 'cream'} />
        </g>
      ))}
      <Arrow from={[190, 89 + chosen * 56]} to={[228, 89 + chosen * 56]} />
    </>
  )
}

const people: [string, string][] = [['case "tea"', '"samo"'], ['case "coffee"', '"lale"'], ['default', '"none"']]

export const ToCoffee = () => <Board value={'"coffee"'} rows={people} chosen={1} />
export const ToDefault = () => <Board value={'"juice"'} rows={people} chosen={2} />
export const TwoLabels = () => (
  <>
    <Note x={100} y={46} lines={['"herbal"']} color="yellow" />
    <Note x={100} y={142} lines={['case "tea"', 'case "herbal"']} color="teal" />
    <Arrow from={[190, 109]} to={[228, 109]} />
    <Note x={280} y={130} lines={['"samo"']} color="green" />
    <Note x={100} y={214} lines={['default']} />
    <Note x={280} y={214} lines={['"none"']} />
  </>
)
export const NoBreak = () => (
  <>
    <Note x={100} y={90} lines={['case "tea"']} color="teal" />
    <Note x={100} y={216} lines={['case "coffee"']} />
    <Arrow from={[100, 98]} to={[100, 164]} />
    <Sign x={250} y={160} scale={1.3} ok={false} />
  </>
)

// ---- part 3: the switch expression ----

// One value goes in at the top, one value comes out into the jar.
function Machine({ input, name, result, rows, chosen }: { input: string; name: string; result: string; rows: string[]; chosen: number }) {
  // Where the longest row ends.
  const edge = 132 + Math.max(...rows.map((row) => row.length)) * 5.5
  const middle = 97 + chosen * 56
  return (
    <>
      <Note x={118} y={54} lines={[input]} color="yellow" />
      {rows.map((row, index) => (
        <Note key={row} x={118} y={118 + index * 56} lines={[row]} color={index === chosen ? 'teal' : 'cream'} />
      ))}
      <Arrow from={[edge + 5, middle]} to={chosen === 0 ? [280, 124] : [248, middle]} />
      <Jar x={290} y={table - 4} name={name} value={result} />
    </>
  )
}

export const WhoMakesIt = () => <Machine input={'"tea"'} name="who" result="samo" rows={['"tea" => "samo"', '"coffee" => "lale"', '_ => "none"']} chosen={0} />
export const HowFull = () => <Machine input="7" name="size" result="full" rows={['0 => "empty"', '< 5 => "calm"', '_ => "full"']} chosen={2} />
export const NoArm = () => (
  <>
    <Note x={62} y={62} lines={['"juice"']} color="yellow" />
    <Note x={116} y={140} lines={['"tea" => "samo"']} />
    <Note x={116} y={206} lines={['"coffee" => "lale"']} />
    <Sign x={284} y={170} scale={1.3} ok={false} />
  </>
)
export const NeverReached = () => (
  <>
    <Note x={40} y={62} lines={['4']} color="yellow" />
    <Note x={130} y={132} lines={['< 18 => "half"']} color="teal" />
    <Note x={130} y={206} lines={['< 6 => "free"']} color="pink" />
    <Arrow from={[46, 70]} to={[70, 88]} />
    <Sign x={280} y={210} scale={1.1} ok={false} />
  </>
)

// ---- part 4: while and do ----

// The question of every round, with its answer.
function Rounds({ rows, x = 170 }: { rows: [string, boolean][]; x?: number }) {
  return rows.map(([text, ok], index) => (
    <g key={text}>
      <Note x={x - 34} y={64 + index * 56} lines={[text]} color={ok ? 'yellow' : 'cream'} />
      <Sign x={x + 74} y={70 + index * 56} scale={0.8} ok={ok} />
    </g>
  ))
}

export const ThreeRounds = () => <Rounds rows={[['3 > 0', true], ['2 > 0', true], ['1 > 0', true], ['0 > 0', false]]} />
export const NoRound = () => (
  <>
    <Rounds rows={[['0 > 0', false]]} />
    <Note x={170} y={190} lines={['"done"']} color="green" />
  </>
)
export const WashedFirst = () => (
  <>
    <Note x={136} y={64} lines={['"wash"']} color="green" />
    <Arrow from={[136, 74]} to={[136, 112]} />
    <Note x={136} y={164} lines={['-1 > 0']} />
    <Sign x={244} y={170} scale={0.8} ok={false} />
  </>
)

// ---- part 5: for and foreach ----

function Count({ values, stop }: { values: string[]; stop: string }) {
  return (
    <>
      {values.map((value, index) => (
        <g key={value}>
          <Crate x={52 + index * 74} y={120} color="yellow">{value}</Crate>
          <TeaGlass x={52 + index * 74} y={214} />
        </g>
      ))}
      <Crate x={290} y={120} color="cream">{stop}</Crate>
      <Sign x={290} y={204} ok={false} />
    </>
  )
}

export const OneToThree = () => <Count values={['1', '2', '3']} stop="4" />
export const ZeroToTwo = () => <Count values={['0', '1', '2']} stop="3" />
export const EveryLetter = () => (
  <>
    <Note x={170} y={62} lines={['"tea"']} color="teal" />
    {['t', 'e', 'a'].map((letter, index) => (
      <g key={letter}>
        <Arrow from={[170, 74]} to={[80 + index * 90, 122]} />
        <Crate x={80 + index * 90} y={196} scale={1.05} color="yellow">{letter}</Crate>
      </g>
    ))}
  </>
)
export const CounterGone = () => (
  <>
    <path className="scenery-line" d="M20 60 H200 V220 H20 Z" fill="none" strokeDasharray="8 10" />
    <Note x={110} y={160} lines={['int i']} color="yellow" />
    <Note x={272} y={140} lines={['i ?']} color="pink" />
    <Sign x={272} y={214} ok={false} />
  </>
)

// ---- part 6: break and continue ----

function Glasses({ numbers, printed }: { numbers: string[]; printed: boolean[] }) {
  return numbers.map((number, index) => (
    <g key={index}>
      <Crate x={42 + index * 64} y={110} scale={0.85} color={printed[index] ? 'yellow' : 'cream'}>{number}</Crate>
      {printed[index] ? <TeaGlass x={42 + index * 64} y={204} /> : <Sign x={42 + index * 64} y={200} scale={0.9} ok={false} />}
    </g>
  ))
}

export const StopsAtThree = () => (
  <>
    <Glasses numbers={['1', '2', '3']} printed={[true, true, false]} />
    <Note x={266} y={170} lines={['"closed"']} color="green" />
  </>
)
export const JumpsOverThree = () => <Glasses numbers={['1', '2', '3', '4', '5']} printed={[true, true, false, true, true]} />
export const OnlyInner = () => (
  <>
    {[1, 2].map((number) => (
      <g key={number}>
        <Note x={76} y={number * 90 + 10} lines={[`table ${number}`]} color="teal" />
        <Crate x={174} y={number * 90 + 16} scale={0.85} color="yellow">1</Crate>
        <Crate x={240} y={number * 90 + 16} scale={0.85} color="cream">2</Crate>
        <Sign x={300} y={number * 90 + 14} scale={0.9} ok={false} />
      </g>
    ))}
  </>
)
