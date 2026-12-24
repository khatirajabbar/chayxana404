import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { TeaGlass } from '../../../scenery/TeaGlass'

// ---- the opening scene: a well for one glass of tea, and then simply a bucket ----

export function WellProps({ shot }: { shot: number }) {
  if (shot === 0) return null
  if (shot < 4) {
    // The heap of earth grows while samo digs.
    const height = 8 + shot * 7
    return (
      <g className="scenery-line">
        <path d={`M34 494 Q62 ${494 - height * 2} 92 494 Z`} fill="#8a6f63" />
        <path d="M66 488 L82 444 M74 440 l16 6" fill="none" />
      </g>
    )
  }
  return (
    <g className="scenery-line">
      <path d="M44 462 q18 -26 36 0" fill="none" />
      <path d="M40 462 H84 L78 494 H46 Z" fill={thingColors.blue} />
      <ellipse cx="62" cy="462" rx="22" ry="5" fill="#d8f0ff" />
    </g>
  )
}

const Text = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>{children}</text>
)

// A class as a big box, with whatever it needs inside.
function ClassBox({ name, x = 236, children }: { name: string; x?: number; children?: ReactNode }) {
  return (
    <g>
      <path className="scenery-line" d={`M${x - 78} 70 H${x + 78} V214 H${x - 78} Z`} fill="#fff8e7" />
      <Text x={x} y={96}>{name}</Text>
      {children}
    </g>
  )
}

// The hole in the box: only something with this shape fits in.
const Slot = ({ text, x = 236 }: { text: string; x?: number }) => (
  <>
    <path className="scenery-line" d={`M${x - 58} 132 H${x + 58} V178 H${x - 58} Z`} fill="none" strokeDasharray="7 9" />
    <Text x={x} y={161}>{text}</Text>
  </>
)

// ---- part 1: it makes its own, or it gets it ----

export const DigsAWell = () => (
  <ClassBox name="Samovar" x={170}>
    <Note x={170} y={178} lines={['new Tap()']} color="pink" />
  </ClassBox>
)
export const NoWayIn = () => (
  <>
    <Note x={60} y={166} lines={['Bottle']} color="blue" />
    <ClassBox name="Samovar">
      <Note x={236} y={178} lines={['new Tap()']} color="pink" />
    </ClassBox>
    <Sign x={128} y={172} scale={0.9} ok={false} />
  </>
)
function Given({ thing, slot, color, ok = true }: { thing: string; slot: string; color: ThingColor; ok?: boolean }) {
  return (
    <>
      <Note x={56} y={166} lines={[thing]} color={color} />
      <ClassBox name="Samovar"><Slot text={slot} /></ClassBox>
      {ok ? <Arrow from={[104, 154]} to={[170, 154]} /> : <Sign x={130} y={180} scale={0.9} ok={false} />}
    </>
  )
}
export const HandedOver = () => <Given thing="Tap" slot="Tap" color="yellow" />

// ---- part 2: the slot has the shape of an interface ----

export const TapFits = () => <Given thing="Tap" slot="IWater" color="yellow" />
export const BottleFits = () => <Given thing="Bottle" slot="IWater" color="blue" />
export const JuiceDoesNot = () => <Given thing="Juice" slot="IWater" color="pink" ok={false} />

// ---- part 3: two clocks for one door ----

function ClockFace({ x, y, hour, color }: { x: number; y: number; hour?: number; color: ThingColor }) {
  const angle = ((hour ?? 0) % 12) * 30
  return (
    <g transform={`translate(${x} ${y})`} className="scenery-line" fill="none">
      <circle r="42" fill={thingColors[color]} />
      <circle r="31" fill="#fff8e7" />
      {hour === undefined ? <text y="8" textAnchor="middle" className="scenery-text" style={{ fontSize: 24 }}>?</text> : <path d="M0 -24 V0" />}
      {hour !== undefined && <path d="M0 0 V-16" transform={`rotate(${angle})`} strokeWidth="6" />}
    </g>
  )
}
function DoorWith({ name, hour, color, open }: { name: string; hour?: number; color: ThingColor; open?: boolean }) {
  return (
    <>
      <ClockFace x={76} y={82} hour={hour} color={color} />
      <Note x={76} y={178} lines={[name]} color={color} />
      <Arrow from={[136, 100]} to={[186, 100]} />
      <g className="scenery-line">
        <path d="M206 212 V44 H292 V212 Z" fill={open ? '#fff8e7' : 'var(--wood-light)'} />
        {open ? <path d="M206 212 V44 L240 60 V228 Z" fill="var(--wood-light)" /> : <circle cx="278" cy="134" r="5" fill={thingColors.yellow} />}
      </g>
      {open === undefined ? <Text x={249} y={138}>?</Text> : <Note x={249} y={240} lines={[open ? 'True' : 'False']} color={open ? 'green' : 'pink'} />}
    </>
  )
}
export const RealTime = () => <DoorWith name="RealClock" color="teal" />
export const TenOclock = () => <DoorWith name="FakeClock" hour={10} color="yellow" open />
export const ElevenAtNight = () => <DoorWith name="FakeClock" hour={23} color="yellow" open={false} />

// ---- part 4: the container knows who needs what ----

function Shelf({ rows, asks, ok = true }: { rows: { text: string; color?: ThingColor; gone?: boolean }[]; asks: string; ok?: boolean }) {
  return (
    <>
      <path className="scenery-line" d="M20 14 H320 V136 H20 Z" fill="var(--wood-light)" />
      {rows.map(({ text, color = 'cream', gone }, index) => (
        <g key={text} opacity={gone ? 0.5 : undefined}>
          <Note x={170} y={68 + index * 56} lines={[text]} color={color} />
        </g>
      ))}
      <Arrow from={[170, 146]} to={[170, 176]} />
      <Note x={150} y={230} lines={[asks]} color={ok ? 'green' : 'pink'} />
      <Sign x={278} y={236} scale={0.9} ok={ok} />
    </>
  )
}
export const ContainerWorks = () => <Shelf rows={[{ text: 'IWater = Tap', color: 'yellow' }, { text: 'Samovar' }]} asks="tap" />
export const OneLineChanged = () => <Shelf rows={[{ text: 'IWater = Bottle', color: 'blue' }, { text: 'Samovar' }]} asks="bottle" />
export const NothingForWater = () => <Shelf rows={[{ text: 'IWater = ?', color: 'pink' }, { text: 'Samovar' }]} asks="Samovar" ok={false} />

// ---- part 5: how long a glass lives ----

const Table = ({ x, half = 60 }: { x: number; half?: number }) => <path className="scenery-line" d={`M${x - half} 190 H${x + half}`} strokeWidth="6" />

export const FreshEveryTime = () => (
  <>
    <Note x={90} y={60} lines={['a']} color="yellow" />
    <Note x={250} y={60} lines={['b']} color="teal" />
    <Arrow from={[90, 68]} to={[90, 104]} />
    <Arrow from={[250, 68]} to={[250, 104]} />
    <TeaGlass x={90} y={188} scale={1.3} />
    <TeaGlass x={250} y={188} scale={1.3} />
    <Table x={170} half={140} />
  </>
)
export const OneForAll = () => (
  <>
    <Note x={90} y={60} lines={['a']} color="yellow" />
    <Note x={250} y={60} lines={['b']} color="teal" />
    <Arrow from={[106, 68]} to={[150, 108]} />
    <Arrow from={[234, 68]} to={[190, 108]} />
    <TeaGlass x={170} y={188} scale={1.3} />
    <Table x={170} half={140} />
  </>
)
export const OnePerTable = () => (
  <>
    <Note x={58} y={60} lines={['a']} color="yellow" />
    <Note x={128} y={60} lines={['b']} color="yellow" />
    <Note x={258} y={60} lines={['c']} color="teal" />
    <Arrow from={[62, 68]} to={[82, 106]} />
    <Arrow from={[124, 68]} to={[104, 106]} />
    <Arrow from={[258, 68]} to={[258, 104]} />
    <TeaGlass x={93} y={188} scale={1.3} />
    <TeaGlass x={258} y={188} scale={1.3} />
    <Table x={93} half={66} />
    <Table x={258} half={56} />
    <Text x={93} y={222}>table1</Text>
    <Text x={258} y={222}>table2</Text>
  </>
)
