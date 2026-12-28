import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Wide, Words } from '../drawing'

// ---- the opening scene: a tea with an address ----

export const AddressProps = ({ shot }: { shot: number }) => (
  <>
    {shot <= 2 && <TeaGlass x={-62} y={492} scale={0.95} />}
    <Note x={62} y={492} lines={[shot <= 1 ? 'five ?' : '/tables/5']} color={shot <= 1 ? 'cream' : 'teal'} scale={0.95} />
  </>
)

// ---- part 1: the path is cut into pieces, one of them has a name ----

function PathPieces({ value, pattern, children }: { value: string; pattern: string; children: ReactNode }) {
  return (
    <>
      <Box x={20} y={16} width={110} height={42} fill="#fff8e7" />
      <Words x={75} y={43}>/tables/</Words>
      <Box x={138} y={16} width={182} height={42} fill={thingColors.yellow} />
      <Words x={229} y={43}>{pattern}</Words>
      <Box x={20} y={82} width={110} height={42} fill="#fff8e7" />
      <Words x={75} y={109}>/tables/</Words>
      <Box x={138} y={82} width={182} height={42} fill={thingColors.teal} />
      <Words x={229} y={109}>{value}</Words>
      {children}
    </>
  )
}
export const FiveFits = () => (
  <PathPieces pattern="{number}" value="5">
    <Arrow from={[229, 130]} to={[229, 160]} />
    <Words x={229} y={190} size={20}>int number = 5</Words>
    <Sign x={62} y={214} ok />
  </PathPieces>
)
export const FiveInLetters = () => (
  <PathPieces pattern="{number}" value="five">
    <Arrow from={[229, 130]} to={[229, 160]} />
    <Words x={229} y={186}>int number = ?</Words>
    <Words x={229} y={220} size={26}>400</Words>
    <Sign x={62} y={214} ok={false} />
  </PathPieces>
)
export const PatternSaysNo = () => (
  <PathPieces pattern="{number:int}" value="five">
    <path className="scenery-line" d="M205 62 L253 78 M253 62 L205 78" fill="none" />
    <Words x={229} y={190} size={26}>404</Words>
    <Sign x={62} y={214} ok={false} />
  </PathPieces>
)

// ---- part 2: a row of doors, one of them opens ----

function Doors({ request, doors, picked }: { request: string; doors: { name: string; color: ThingColor }[]; picked: number[] }) {
  return (
    <>
      <Box x={24} y={8} width={292} height={36} fill="#fff8e7" />
      <Words x={170} y={32}>{request}</Words>
      {doors.map(({ name, color }, index) => {
        const y = 62 + index * 58
        const open = picked.includes(index)
        return (
          <g key={name}>
            <Box x={24} y={y} width={232} height={44} fill={open ? thingColors[color] : 'none'} dashed={!open} />
            <Words x={140} y={y + 28}>{name}</Words>
            {open && <Arrow from={[318, y + 22]} to={[268, y + 22]} />}
          </g>
        )
      })}
    </>
  )
}
export const ExactWordWins = () => (
  <Doors request="GET /drinks/today" doors={[{ name: '/drinks/{name}', color: 'yellow' }, { name: '/drinks/today', color: 'green' }]} picked={[1]} />
)
export const MethodChooses = () => (
  <Doors request="POST /drinks" doors={[{ name: 'GET /drinks', color: 'yellow' }, { name: 'POST /drinks', color: 'green' }]} picked={[1]} />
)
export const TwoDoors = () => (
  <>
    <Doors request="GET /drinks/tea" doors={[{ name: '/drinks/{name}', color: 'pink' }, { name: '/drinks/{word}', color: 'pink' }]} picked={[0, 1]} />
    <Words x={170} y={208} size={26}>500</Words>
  </>
)
export const OnePrefix = () => (
  <Doors request="MapGroup(“/drinks”)" doors={[{ name: '“/”', color: 'green' }, { name: '“/{id:int}”', color: 'green' }]} picked={[0, 1]} />
)

// ---- part 3: what stands after the question mark, and in the envelope ----

function Question({ address, value, color, ok }: { address: string; value: string; color: ThingColor; ok: boolean }) {
  return (
    <>
      <Box x={40} y={24} width={260} height={48} fill="#fff8e7" />
      <Words x={170} y={55} size={20}>{address}</Words>
      <Arrow from={[170, 80]} to={[170, 118]} />
      <Box x={40} y={128} width={260} height={48} fill={thingColors[color]} />
      <Words x={170} y={159} size={20}>{value}</Words>
      <Sign x={170} y={234} ok={ok} />
    </>
  )
}
export const PageTwo = () => <Question address="/menu?page=2" value="int page = 2" color="teal" ok />
export const PageMissing = () => <Question address="/menu" value="int page = ?" color="pink" ok={false} />
export const PageByItself = () => <Question address="/menu" value="int page = 1" color="green" ok />
export const NameInTheHeader = () => <Question address="X-Guest: dolma" value="string? guest" color="orange" ok />

// ---- part 4: JSON becomes an object ----

function JsonToOrder({ json, order, ok = true }: { json: string[]; order: string[]; ok?: boolean }) {
  return (
    <Wide>
      <Box x={12} y={24} width={148} height={130} fill="#fff8e7" />
      <Words x={86} y={52}>{'{'}</Words>
      {json.map((line, index) => <Words key={line} x={86} y={80 + index * 26}>{line}</Words>)}
      <Words x={86} y={140}>{'}'}</Words>
      <Arrow from={[166, 88]} to={[188, 88]} />
      <Box x={196} y={24} width={134} height={130} fill={ok ? thingColors.teal : 'none'} dashed={!ok} />
      <Words x={263} y={52}>Order</Words>
      {order.map((line, index) => <Words key={line} x={263} y={90 + index * 30}>{line}</Words>)}
      <Sign x={170} y={224} ok={ok} />
    </Wide>
  )
}
export const WholeOrder = () => <JsonToOrder json={['drink: tea', 'glasses: 2']} order={['tea', '2']} />
export const NoGlasses = () => <JsonToOrder json={['drink: tea']} order={['tea', '0']} />
export const WordForANumber = () => <JsonToOrder json={['drink: tea', 'glasses: two']} order={['400']} ok={false} />

// ---- part 5: the rules at the counter ----

function Rules({ order, rule, answer, ok }: { order: string; rule: boolean; answer: string; ok: boolean }) {
  return (
    <>
      <Box x={24} y={16} width={292} height={44} fill="#fff8e7" />
      <Words x={170} y={44}>{order}</Words>
      <Box x={24} y={84} width={292} height={56} fill={rule ? thingColors.orange : 'none'} dashed={!rule} />
      <Words x={170} y={118} size={20}>[Range(1, 10)]</Words>
      <Words x={110} y={202} size={26}>{answer}</Words>
      <Sign x={250} y={220} ok={ok} />
    </>
  )
}
export const FiveHundredGlasses = () => <Rules order="glasses: 500" rule={false} answer="200" ok />
export const RefusedPolitely = () => <Rules order="glasses: 500" rule answer="400" ok={false} />
export const TwoGlasses = () => <Rules order="glasses: 2" rule answer="200" ok />
