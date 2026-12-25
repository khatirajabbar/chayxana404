import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const Words = ({ x, y, size = 18, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) => (
  <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size }}>{children}</text>
)

const Box = ({ x, y, width, height, fill }: { x: number; y: number; width: number; height: number; fill: string }) => (
  <path className="scenery-line" d={`M${x} ${y} h${width} v${height} h${-width} Z`} fill={fill} />
)

// ---- the opening scene: everything is cleared away for one sugar, and then only the sugar comes ----

export function OneSugarProps({ shot }: { shot: number }) {
  const isCleared = shot === 1 || shot === 2
  return (
    <>
      {!isCleared && <TeaGlass x={36} y={492} scale={0.8} />}
      {!isCleared && <Note x={-36} y={492} lines={['menu']} color="cream" scale={0.8} />}
      {shot === 4 && <path className="scenery-line" d="M62 476 h15 v15 h-15 Z" fill="#fff" />}
    </>
  )
}

// ---- part 1: the whole page, or one piece of it ----

// The page of a guest, with three pieces in it. The coloured ones are new.
function Page({ fresh }: { fresh: number[] }) {
  return (
    <>
      <Box x={150} y={24} width={164} height={190} fill="#fff" />
      {['menu', 'my order', 'news'].map((name, index) => (
        <g key={name}>
          <Box x={164} y={38 + index * 56} width={136} height={46} fill={fresh.includes(index) ? thingColors.yellow : '#fff8e7'} />
          <Words x={232} y={67 + index * 56} size={20}>{name}</Words>
        </g>
      ))}
    </>
  )
}
export const EverythingAgain = () => (
  <>
    <Note x={64} y={142} lines={['news', '.html']} color="yellow" />
    <Arrow from={[110, 112]} to={[142, 112]} />
    <Page fresh={[0, 1, 2]} />
  </>
)
export const OnlyTheNews = () => (
  <>
    <Note x={64} y={196} lines={['news', '.txt']} color="yellow" />
    <Arrow from={[110, 174]} to={[142, 174]} />
    <Page fresh={[2]} />
  </>
)
export const OldWay = () => (
  <>
    <Note x={166} y={82} lines={['XMLHttpRequest']} color="cream" scale={1.1} />
    <Arrow from={[166, 92]} to={[166, 144]} />
    <Note x={166} y={210} lines={['fetch']} color="green" scale={1.2} />
  </>
)

// ---- part 2: a promise ----

const Steps = ({ lines, last = 'green' }: { lines: string[]; last?: ThingColor }) => (
  <>
    {lines.map((line, index) => (
      <g key={line}>
        <Note x={170} y={50 + index * 86} lines={[line]} color={index === lines.length - 1 ? last : index === 0 ? 'cream' : 'yellow'} scale={1.05} />
        {index < lines.length - 1 && <Arrow from={[170, 56 + index * 86]} to={[170, 86 + index * 86]} />}
      </g>
    ))}
  </>
)
export const WaitsForIt = () => <Steps lines={['1  asking', '2  still working', '3  answer']} />
export const TicketOnThePage = () => (
  <>
    <Box x={34} y={30} width={272} height={96} fill="#fff" />
    <Words x={170} y={86} size={21}>[object Promise]</Words>
    <Note x={170} y={210} lines={['await ?']} color="pink" scale={1.1} />
  </>
)
export const ThenAndThen = () => <Steps lines={['fetch', '.then(response)', '.then(text)']} />
export const BothTogether = () => (
  <>
    <Note x={86} y={74} lines={['tea.txt']} color="yellow" />
    <Note x={86} y={182} lines={['cake.txt']} color="pink" />
    <Arrow from={[144, 56]} to={[190, 94]} />
    <Arrow from={[148, 160]} to={[190, 124]} />
    <Note x={256} y={130} lines={['tea', 'cake']} color="green" scale={1.1} />
  </>
)

// ---- part 3: what came back ----

// The envelope says the status, and the letter is inside.
function Answer({ status, ok, inside }: { status: string; ok: boolean; inside: string }) {
  return (
    <>
      <Box x={50} y={26} width={240} height={96} fill={ok ? thingColors.green : thingColors.pink} />
      <Words x={122} y={86} size={34}>{status}</Words>
      <Sign x={236} y={100} ok={ok} />
      <Arrow from={[170, 128]} to={[170, 164]} />
      <Note x={170} y={222} lines={[inside]} scale={1.05} />
    </>
  )
}
export const GoodAnswer = () => <Answer status="200" ok inside="the jam is back!" />
export const BadAnswer = () => <Answer status="404" ok={false} inside="not found" />
export const CheckedAnswer = () => <Answer status="404" ok={false} inside="response.ok ?" />
export const NoAnswer = () => (
  <>
    <Note x={74} y={116} lines={['fetch']} color="yellow" scale={1.1} />
    <path className="scenery-line" d="M122 94 H164" fill="none" />
    <path className="scenery-line" d="M206 94 H232" fill="none" strokeDasharray="4 12" />
    <Sign x={186} y={120} ok={false} />
    <Words x={272} y={112} size={56}>?</Words>
    <Note x={170} y={206} lines={['TypeError']} color="pink" />
  </>
)

// ---- part 4: text and object ----

const Turned = ({ from, job, to, color = 'green' }: { from: string; job: string; to: string; color?: ThingColor }) => (
  <>
    <Note x={170} y={62} lines={[from]} color="yellow" scale={1.05} />
    <Arrow from={[170, 70]} to={[170, 158]} />
    <Words x={184} y={120} middle={false}>{job}</Words>
    <Note x={170} y={218} lines={[to]} color={color} scale={1.05} />
  </>
)
export const TextToObject = () => <Turned from={'{"tea": 2}'} job="json()" to="menu.tea" />
export const ArrayToItems = () => <Turned from="[{...}, {...}]" job="for...of" to="li  li" />
export const WrongQuotes = () => <Turned from="{'tea': 2}" job="JSON.parse" to="SyntaxError" color="pink" />
export const ObjectToText = () => <Turned from="{ drink, glasses }" job="stringify" to={'{"drink":"tea"...}'} />

// ---- part 5: the three faces of a page ----

function Faces({ last, lastColor }: { last: string; lastColor: ThingColor }) {
  return (
    <>
      <Box x={60} y={18} width={220} height={74} fill="#fff" />
      <Words x={170} y={62} size={22}>loading...</Words>
      <Arrow from={[170, 98]} to={[170, 132]} />
      <Box x={60} y={140} width={220} height={74} fill={thingColors[lastColor]} />
      <Words x={170} y={184} size={20}>{last}</Words>
    </>
  )
}
export const ThenTheMenu = () => <Faces last="tea: 2 manat" lastColor="green" />
export const ThenSorry = () => <Faces last="no menu today" lastColor="pink" />
export const ButtonSleeps = () => (
  <>
    <Note x={98} y={92} lines={['disabled']} color="pink" />
    <Arrow from={[160, 71]} to={[190, 71]} />
    <Note x={248} y={92} lines={['fetch']} color="yellow" />
    <Arrow from={[248, 100]} to={[248, 142]} />
    <Note x={248} y={196} lines={['finally']} color="green" />
    <Arrow from={[194, 175]} to={[158, 175]} />
    <Note x={98} y={196} lines={['enabled']} color="green" />
  </>
)
