import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

// ---- the opening scene: a thermometer that is in no hurry ----

export function ThermometerProps({ shot }: { shot: number }) {
  const degrees = [20, 20, 21, 21, 22, 60][shot]
  return <Note x={64} y={493} lines={[`${degrees} °C`]} color={shot === 5 ? 'orange' : 'cream'} />
}

// ---- time goes from left to right, and everybody has a line of their own ----

type Bar = { from: number; to: number; text?: string; color?: ThingColor }

// from and to are parts of the whole time, 0 is the start and 100 the end.
function Lane({ name, bars, y }: { name: string; bars: Bar[]; y: number }) {
  const place = (time: number) => 82 + time * 2.44
  return (
    <g className="scenery-line">
      <text x="74" y={y + 24} textAnchor="end" className="scenery-text" style={{ fontSize: 18 }}>{name}</text>
      {bars.map(({ from, to, text, color = 'yellow' }, index) => (
        <g key={index}>
          <path d={`M${place(from)} ${y} H${place(to)} V${y + 36} H${place(from)} Z`} fill={thingColors[color]} />
          <text x={(place(from) + place(to)) / 2} y={y + 24} textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>{text}</text>
        </g>
      ))}
    </g>
  )
}

const Clock = ({ y = 212, children }: { y?: number; children?: ReactNode }) => (
  <>
    <Arrow from={[82, y]} to={[330, y]} />
    <text x="74" y={y + 6} textAnchor="end" className="scenery-text" style={{ fontSize: 18 }}>ms</text>
    {children}
  </>
)

// ---- part 1: waiting and freezing ----

export const StandsAndWaits = () => (
  <>
    <Lane name="water" y={60} bars={[{ from: 0, to: 60, text: '300' }]} />
    <Lane name="lale" y={130} bars={[{ from: 0, to: 60, text: 'z z z', color: 'pink' }, { from: 60, to: 98, text: 'serve', color: 'green' }]} />
    <Clock />
  </>
)
export const WorksMeanwhile = () => (
  <>
    <Lane name="water" y={60} bars={[{ from: 0, to: 60, text: '300' }]} />
    <Lane name="lale" y={130} bars={[{ from: 0, to: 38, text: 'serve', color: 'green' }]} />
    <Clock />
  </>
)
function Ticket({ done }: { done: boolean }) {
  return (
    <>
      <Note x={170} y={96} lines={['Task water']} color="yellow" />
      <Note x={104} y={186} lines={['IsCompleted']} />
      <Arrow from={[178, 164]} to={[206, 164]} />
      <Note x={258} y={186} lines={[done ? 'True' : 'False']} color={done ? 'green' : 'pink'} />
    </>
  )
}
export const TicketInHand = () => <Ticket done={false} />

// ---- part 2: an async method ----

export const TaskThenTea = () => (
  <>
    <Note x={170} y={56} lines={['BrewAsync()']} />
    <Arrow from={[170, 64]} to={[170, 92]} />
    <Note x={170} y={142} lines={['Task<string>']} color="yellow" />
    <Arrow from={[170, 150]} to={[170, 180]} />
    <Note x={170} y={232} lines={['"tea"']} color="green" />
    <text x="248" y="176" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>await</text>
  </>
)
export const OnlyDone = () => (
  <>
    <Note x={170} y={56} lines={['WashAsync()']} />
    <Arrow from={[170, 64]} to={[170, 92]} />
    <Note x={170} y={142} lines={['Task']} color="yellow" />
    <text x="248" y="176" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>await</text>
    <Arrow from={[170, 150]} to={[170, 176]} />
    <Sign x={170} y={234} ok />
  </>
)
export const TicketIsNotTea = () => (
  <>
    <Note x={96} y={100} lines={['Task<string>']} color="pink" />
    <Arrow from={[182, 78]} to={[214, 78]} />
    <Note x={272} y={100} lines={['string']} color="teal" />
    <Sign x={184} y={196} ok={false} />
  </>
)
export const WordMissing = () => (
  <>
    <Note x={170} y={76} lines={['____ Task<string>']} color="pink" />
    <Note x={170} y={150} lines={['await ...']} />
    <Sign x={170} y={222} ok={false} />
  </>
)

// ---- part 3: who works when ----

// The lines in the order they are printed: BrewAsync on the left, the caller on the right.
function Printed({ lines }: { lines: { text: string; brew?: boolean }[] }) {
  return (
    <>
      <Note x={92} y={46} lines={['BrewAsync']} color="yellow" />
      <Note x={252} y={46} lines={['caller']} color="teal" />
      {lines.map(({ text, brew }, index) => (
        <g key={text}>
          <text x="20" y={90 + index * 60} textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>{index + 1}</text>
          <Note x={brew ? 92 : 252} y={106 + index * 60} lines={[text]} />
        </g>
      ))}
    </>
  )
}
export const WaitedFirst = () => <Printed lines={[{ text: 'boil', brew: true }, { text: 'pour', brew: true }, { text: 'serve' }]} />
export const ServedBetween = () => <Printed lines={[{ text: 'boil', brew: true }, { text: 'serve' }, { text: 'pour', brew: true }]} />

// ---- part 4: one after the other, or together ----

export const OneByOne = () => (
  <>
    <Lane name="tea" y={60} bars={[{ from: 0, to: 78, text: '400' }]} />
    <Lane name="cake" y={130} bars={[{ from: 78, to: 98, text: '100', color: 'pink' }]} />
    <Clock />
  </>
)
export const Together = () => (
  <>
    <Lane name="tea" y={60} bars={[{ from: 0, to: 78, text: '400' }]} />
    <Lane name="cake" y={130} bars={[{ from: 0, to: 20, text: '100', color: 'pink' }]} />
    <Clock />
  </>
)
export const InTheirPlaces = () => (
  <>
    <Lane name="tea" y={20} bars={[{ from: 0, to: 78, text: '400' }]} />
    <Lane name="cake" y={76} bars={[{ from: 0, to: 20, text: '100', color: 'pink' }]} />
    <Arrow from={[170, 128]} to={[170, 158]} />
    <Note x={112} y={212} lines={['[0] tea']} color="yellow" />
    <Note x={236} y={212} lines={['[1] cake']} color="pink" />
  </>
)

// ---- part 5: the forgotten await ----

export const SavedThenClosed = () => (
  <>
    <Lane name="save" y={60} bars={[{ from: 0, to: 60, text: 'saved', color: 'green' }]} />
    <Lane name="door" y={130} bars={[{ from: 60, to: 98, text: 'closed', color: 'teal' }]} />
    <Clock />
  </>
)
export const ClosedTooSoon = () => (
  <>
    <Lane name="save" y={60} bars={[{ from: 0, to: 38, text: 'sa...', color: 'pink' }]} />
    <Lane name="door" y={130} bars={[{ from: 0, to: 38, text: 'closed', color: 'teal' }]} />
    <Clock />
    <Sign x={232} y={104} ok={false} />
  </>
)
export const TicketPlusOne = () => (
  <>
    <Note x={104} y={110} lines={['Task<int>']} color="pink" />
    <Note x={206} y={110} lines={['+']} />
    <Note x={266} y={110} lines={['1']} />
    <Sign x={170} y={204} ok={false} />
  </>
)

// ---- part 6: a problem inside a task ----

function Problem({ start, children }: { start: string; children: ReactNode }) {
  return (
    <>
      <Note x={170} y={56} lines={[start]} color="teal" />
      <Arrow from={[170, 64]} to={[170, 92]} />
      {children}
    </>
  )
}
export const CaughtAtAwait = () => (
  <Problem start="await PayAsync()">
    <Note x={170} y={142} lines={['no money']} color="pink" />
    <Arrow from={[170, 150]} to={[170, 180]} />
    <Note x={170} y={232} lines={['catch']} color="green" />
  </Problem>
)
export const NobodyHeard = () => (
  <Problem start="PayAsync()">
    <g opacity="0.5">
      <Note x={170} y={142} lines={['no money']} color="pink" />
    </g>
    <Note x={96} y={222} lines={['catch']} />
    <path className="scenery-line" d="M52 201 H140" strokeWidth="4" />
    <Note x={246} y={222} lines={['all good']} color="green" />
  </Problem>
)
export const HeardLater = () => (
  <>
    <Note x={104} y={56} lines={['PayAsync()']} color="teal" />
    <Arrow from={[104, 64]} to={[104, 96]} />
    <Note x={104} y={146} lines={['waiting']} />
    <Arrow from={[104, 154]} to={[104, 184]} />
    <Note x={104} y={232} lines={['await pay']} color="teal" />
    <Arrow from={[168, 211]} to={[200, 211]} />
    <Note x={266} y={232} lines={['no money']} color="pink" />
  </>
)
