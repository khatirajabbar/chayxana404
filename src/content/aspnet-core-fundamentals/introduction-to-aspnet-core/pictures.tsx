import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../drawing'

// ---- the opening scene: a menu, and then a whole house to put it in ----

export function MenuProps({ shot }: { shot: number }) {
  return (
    <>
      {shot >= 1 && <Note x={-62} y={492} lines={['tea 2', 'cake 4']} scale={0.95} />}
      {shot >= 3 && <Note x={62} y={492} lines={['ASP.NET', 'Core']} color="teal" scale={0.95} />}
    </>
  )
}

// ---- part 1: four steps, and the door at the end ----

function Steps({ rows, open, children }: { rows: { text: string; color: ThingColor; gone?: boolean }[]; open: boolean; children?: ReactNode }) {
  return (
    <>
      {rows.map(({ text, color, gone }, index) => (
        <g key={text} opacity={gone ? 0.5 : undefined}>
          <Box x={16} y={8 + index * 45} width={158} height={36} fill={thingColors[color]} dashed={gone} />
          <Words x={95} y={33 + index * 45}>{text}</Words>
        </g>
      ))}
      <Box x={214} y={44} width={108} height={186} fill={open ? '#fff8e7' : 'var(--wood)'} />
      <Box x={214} y={12} width={108} height={32} fill={thingColors.teal} />
      <Words x={268} y={35}>app</Words>
      {children}
    </>
  )
}
const collect = [{ text: 'CreateBuilder', color: 'cream' }, { text: 'Build', color: 'cream' }, { text: 'MapGet', color: 'yellow' }] satisfies { text: string; color: ThingColor }[]

export const DoorOpen = () => (
  <Steps rows={[...collect, { text: 'Run', color: 'green' }]} open>
    <TeaGlass x={268} y={222} scale={1.7} />
    <Words x={268} y={88}>GET /</Words>
    <Words x={268} y={116}>200</Words>
  </Steps>
)
export const DoorNeverOpened = () => (
  <Steps rows={[...collect, { text: 'Run', color: 'pink', gone: true }]} open={false}>
    <Sign x={268} y={168} scale={1.3} ok={false} />
  </Steps>
)
export const TooLate = () => (
  <Steps rows={[...collect, { text: 'Run', color: 'green' }, { text: 'MapGet /cake', color: 'pink', gone: true }]} open>
    <Words x={268} y={92}>/tea</Words>
    <Sign x={268} y={152} scale={0.9} ok />
    <Words x={268} y={182}>/cake</Words>
    <Words x={268} y={214} size={24}>404</Words>
  </Steps>
)

// ---- part 2: what the function gives, and what travels ----

function Answer({ value, type, body, color }: { value: string[]; type: string; body: string[]; color: ThingColor }) {
  return (
    <>
      <Note x={170} y={value.length * 25 + 25} lines={value} />
      <Arrow from={[170, value.length * 25 + 32]} to={[170, 108]} />
      <Box x={40} y={116} width={260} height={114} fill="#fff8e7" />
      <Box x={40} y={116} width={260} height={36} fill={thingColors[color]} />
      <Words x={170} y={141} size={19}>{type}</Words>
      {body.map((line, index) => <Words key={line} x={170} y={(body.length > 1 ? 180 : 196) + index * 30} size={19}>{line}</Words>)}
    </>
  )
}
export const PlainText = () => <Answer value={['"hot tea"']} type="text/plain" body={['hot tea']} color="yellow" />
export const AsJson = () => <Answer value={['new Drink { … }']} type="application/json" body={['{ "name": "tea",', '  "price": 2 }']} color="teal" />
export const TagsAsText = () => <Answer value={['"<h1>hot tea</h1>"']} type="text/plain" body={['<h1>hot tea</h1>']} color="pink" />
export const RealPage = () => (
  <>
    <Answer value={['Results.Content(…)']} type="text/html" body={[]} color="green" />
    <Words x={170} y={206} size={34}>hot tea</Words>
  </>
)

// ---- part 3: the box is full before we write anything ----

const kit = ['Kestrel', 'Logger', 'Environment', 'try / catch']

function Kit({ chosen, children }: { chosen: string; children: ReactNode }) {
  return (
    <>
      <path className="scenery-line" d="M20 60 L4 28 M176 60 L192 28" />
      <Box x={20} y={48} width={156} height={184} fill="var(--wood-light)" />
      <Words x={98} y={34}>ASP.NET Core</Words>
      {kit.map((name, index) => (
        <g key={name}>
          <Box x={30} y={58 + index * 43} width={136} height={34} fill={thingColors[name === chosen ? 'yellow' : 'cream']} />
          <Words x={98} y={81 + index * 43}>{name}</Words>
        </g>
      ))}
      <Arrow from={[180, 142]} to={[212, 142]} />
      {children}
    </>
  )
}
export const WritesItDown = () => (
  <Kit chosen="Logger">
    <Note x={272} y={172} lines={['info:', 'one more', 'tea']} scale={0.95} />
  </Kit>
)
export const KnowsWhere = () => (
  <Kit chosen="Environment">
    <Note x={272} y={164} lines={['Production']} color="green" scale={0.85} />
  </Kit>
)
export const StaysOpen = () => (
  <Kit chosen="try / catch">
    <Note x={272} y={124} lines={['/tea', '500']} color="pink" />
    <Note x={272} y={210} lines={['/cake', '200']} color="green" />
  </Kit>
)

// ---- part 4: bars on a line of time ----

function Bar({ y, from, to, text, color }: { y: number; from: number; to: number; text: string; color: ThingColor }) {
  return (
    <>
      <Box x={from} y={y} width={to - from} height={44} fill={thingColors[color]} />
      <Words x={(from + to) / 2} y={y + 29}>{text}</Words>
    </>
  )
}
const Time = () => (
  <>
    <Arrow from={[20, 206]} to={[320, 206]} />
    <path className="scenery-line" d="M20 196 V216" />
  </>
)
export const OneAfterAnother = () => (
  <>
    <Bar y={50} from={20} to={210} text="/pilaf" color="orange" />
    <Bar y={118} from={214} to={274} text="/tea" color="yellow" />
    <Time />
  </>
)
export const SideBySide = () => (
  <>
    <Bar y={50} from={20} to={210} text="/pilaf" color="orange" />
    <Bar y={118} from={20} to={80} text="/tea" color="yellow" />
    <Time />
  </>
)
export const BothReadZero = () => (
  <>
    <Bar y={18} from={20} to={320} text="read 0  …  write 1" color="yellow" />
    <Bar y={78} from={20} to={320} text="read 0  …  write 1" color="teal" />
    <Time />
    <Note x={170} y={190} lines={['glasses: 1']} color="pink" />
  </>
)

// ---- part 5: one base, and different rooms on it ----

function Base({ children }: { children: ReactNode }) {
  return (
    <>
      <Box x={20} y={178} width={300} height={52} fill={thingColors.teal} />
      <Words x={170} y={211} size={21}>ASP.NET Core</Words>
      {children}
    </>
  )
}
function Room({ x, width, lines, color }: { x: number; width: number; lines: string[]; color: ThingColor }) {
  return (
    <>
      <path className="scenery-line" d={`M${x - width / 2 - 8} 78 L${x} 32 L${x + width / 2 + 8} 78 Z`} fill={thingColors[color]} />
      <Box x={x - width / 2} y={78} width={width} height={98} fill="#fff8e7" />
      {lines.map((line, index) => <Words key={line} x={x} y={118 + index * 30}>{line}</Words>)}
    </>
  )
}
export const MinimalRoom = () => <Base><Room x={170} width={190} lines={['app.MapGet', '"/tea"']} color="yellow" /></Base>
export const ControllerRoom = () => <Base><Room x={170} width={190} lines={['TeaController', 'Get()']} color="orange" /></Base>
export const TwoRooms = () => (
  <Base>
    <Room x={88} width={126} lines={['MapGet', '/cake']} color="yellow" />
    <Room x={250} width={132} lines={['Controller', '/tea']} color="orange" />
  </Base>
)
