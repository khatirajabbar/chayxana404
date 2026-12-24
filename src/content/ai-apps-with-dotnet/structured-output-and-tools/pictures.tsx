import type { ReactNode } from 'react'
import { useLocale } from '../../../locale'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

function Words({ x, y, size = 18, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size }}>
      {children}
    </text>
  )
}

// ---- the opening scene: a poem, and then a form ----

export function FormProps({ shot }: { shot: number }) {
  const { locale } = useLocale()
  if (shot === 0) return null
  if (shot < 4) {
    return (
      <g className="scenery-line">
        <path d="M-84 492 V440 q0 -10 12 -10 h70 q12 0 12 10 v42 q0 10 12 10 Z" fill="#fff8e7" />
        <path className="scenery-line-thin" d="M-72 446 h50 M-72 458 h62 M-72 470 h44 M-72 482 h56" fill="none" />
      </g>
    )
  }
  const lines = locale === 'az' ? ['ad: ', 'say: '] : ['name: ', 'count: ']
  return <Note x={-34} y={493} scale={0.85} lines={shot === 4 ? [lines[0] + '...', lines[1] + '...'] : [lines[0] + (locale === 'az' ? 'çay' : 'tea'), lines[1] + '2']} color="green" />
}

// ---- part 1: text goes in, an object comes out ----

function IntoObject({ from, drink, glasses, ok }: { from: string[]; drink?: string; glasses?: string; ok: boolean }) {
  return (
    <>
      <Note x={165} y={90} lines={from} color={ok ? 'cream' : 'pink'} />
      <Arrow from={[165, 100]} to={[165, 132]} />
      <path className="scenery-line" d="M52 142 H278 V232 H52 Z" fill="var(--wood-light)" strokeDasharray={drink ? undefined : '6 9'} />
      {drink ? (
        <>
          <Words x={72} y={178} size={21} middle={false}>Drink: {drink}</Words>
          <Words x={72} y={212} size={21} middle={false}>Glasses: {glasses}</Words>
        </>
      ) : (
        <Sign x={165} y={213} ok={false} />
      )}
    </>
  )
}
export const CleanJson = () => <IntoObject from={['"drink": "tea"', '"glasses": 2']} drink="tea" glasses="2" ok />
export const ChattyJson = () => <IntoObject from={['sure! here is', 'your order: {…']} ok={false} />
export const MissingField = () => <IntoObject from={['"drink": "tea"']} drink="tea" glasses="0 ?" ok={false} />

// ---- part 2: the empty form goes with the question ----

function Form({ title, rows, color }: { title: string; rows: [string, string][]; color: ThingColor }) {
  return (
    <>
      <path className="scenery-line" d="M34 18 H296 V232 H34 Z" fill="#fff8e7" />
      <path className="scenery-line" d="M34 18 H296 V64 H34 Z" fill={thingColors[color]} />
      <Words x={165} y={48} size={21}>{title}</Words>
      {rows.map(([name, value], index) => (
        <g key={name}>
          <Words x={52} y={112 + index * 66} size={20} middle={false}>{name}</Words>
          <path className="scenery-line" d={`M152 ${84 + index * 66} H284 V${126 + index * 66} H152 Z`} fill="#fff" />
          <Words x={218} y={112 + index * 66} size={20}>{value}</Words>
        </g>
      ))}
    </>
  )
}
export const FilledForm = () => <Form title="Order" rows={[['Drink', 'tea'], ['Glasses', '2']]} color="green" />
export const EmptyForm = () => <Form title="schema" rows={[['drink', 'string'], ['glasses', 'integer']]} color="teal" />
export const OtherForm = () => <Form title="text.format" rows={[['drink', 'string'], ['glasses', 'integer']]} color="blue" />
export const HonestGap = () => <Form title="Order" rows={[['Drink', 'tea'], ['Glasses', 'null']]} color="yellow" />

// ---- part 3: the gate behind the form ----

function Checked({ drink, glasses, ok, torn = false }: { drink: string; glasses?: string; ok: boolean; torn?: boolean }) {
  return (
    <>
      <path className="scenery-line" d={torn ? 'M30 28 H226 V132 L196 118 L164 136 L128 118 L92 136 L60 120 L30 134 Z' : 'M30 28 H226 V196 H30 Z'} fill="#fff8e7" />
      <Words x={52} y={78} size={23} middle={false}>{drink}</Words>
      {glasses && <Words x={52} y={150} size={34} middle={false}>x {glasses}</Words>}
      <Sign x={278} y={156} ok={ok} />
    </>
  )
}
export const GoodOrder = () => <Checked drink="tea" glasses="2" ok />
export const HugeOrder = () => <Checked drink="tea" glasses="500" ok={false} />
export const PizzaOrder = () => <Checked drink="pizza" glasses="1" ok={false} />
export const CutOrder = () => <Checked drink='"drink": "te' ok={false} torn />

// ---- part 4: a wish on paper, and the answer to it ----

export const ToolCard = () => <Form title="get_price" rows={[['does', '...'], ['drink', 'string']]} color="orange" />
export const Wish = () => (
  <>
    <Words x={165} y={44} size={20}>tool_use</Words>
    <Note x={165} y={166} lines={['get_price', 'drink: tea', 'id: toolu_1']} color="orange" scale={1.2} />
    <Words x={165} y={214} size={22}>...</Words>
  </>
)
export const WishAnswered = () => (
  <>
    <Note x={92} y={106} lines={['get_price', 'toolu_1']} color="orange" />
    <Arrow from={[150, 74]} to={[190, 120]} />
    <Note x={232} y={192} lines={['result: 2', 'toolu_1']} color="green" />
    <Sign x={92} y={214} ok />
  </>
)
export const WishForgotten = () => (
  <>
    <Note x={92} y={106} lines={['get_price', 'toolu_1']} color="orange" />
    <Note x={232} y={192} lines={['    ?    ', 'toolu_1']} color="pink" />
    <Sign x={92} y={214} ok={false} />
  </>
)

// ---- part 5: round and round, with a limit ----

function Rounds({ steps, ok }: { steps: string[]; ok: boolean }) {
  return (
    <>
      {steps.map((step, index) => (
        <g key={index}>
          <circle className="scenery-line" cx="50" cy={44 + index * 62} r="22" fill={thingColors.yellow} />
          <Words x={50} y={51 + index * 62} size={21}>{index + 1}</Words>
          <Note x={190} y={65 + index * 62} lines={[step]} color={index === steps.length - 1 && ok ? 'green' : 'cream'} scale={1.05} />
        </g>
      ))}
      {!ok && <Words x={165} y={232} size={24}>stop</Words>}
    </>
  )
}
export const TwoRounds = () => <Rounds steps={['get_price(tea)', 'tea is 2 manat.']} ok />
export const ErrorRound = () => <Rounds steps={['get_price(pizza)', 'no pizza here']} ok />
export const NoEnd = () => <Rounds steps={['get_price(tea)', 'get_price(tea)', 'get_price(tea)']} ok={false} />
export const AutoRound = () => (
  <>
    <path className="scenery-line" d="M36 62 H294 V226 H36 Z" fill={thingColors.teal} />
    <Words x={165} y={48} size={19}>UseFunctionInvocation</Words>
    <Note x={104} y={164} lines={['tool_use']} color="orange" />
    <Note x={226} y={164} lines={['result']} color="green" />
    <path className="scenery-line" d="M104 112 Q165 66 226 112 M226 174 Q165 220 104 174" fill="none" />
  </>
)
