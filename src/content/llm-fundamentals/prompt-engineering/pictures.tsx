import type { ReactNode } from 'react'
import { useLocale } from '../../../locale'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const table = 236

function Words({ x, y, size = 18, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size }}>
      {children}
    </text>
  )
}

// ---- a wooden sign on a stick, for the opening scene and part 1 ----

function DoorSign({ x, y, lines, scale = 1, color = 'cream' }: { x: number; y: number; lines: string[]; scale?: number; color?: ThingColor }) {
  const half = Math.max(...lines.map((line) => line.length)) * 6.5 + 18
  const height = lines.length * 28 + 20
  return (
    <g className="scenery-line" transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-6 0 V-40 H6 V0 Z" fill="var(--wood-light)" />
      <path d={`M${-half} -36 v${-height} h${half * 2} v${height} Z`} fill={thingColors[color]} />
      {lines.map((line, index) => (
        <Words key={line} x={0} y={-36 - height + 32 + index * 28} size={21}>{line}</Words>
      ))}
    </g>
  )
}

export const SignProps = ({ shot }: { shot: number }) =>
  shot === 0 ? <TeaGlass x={62} y={492} scale={0.8} /> : <DoorSign x={62} y={492} lines={['vvv']} scale={0.72} />

// ---- part 1: what the reader of the prompt knows ----

function Known({ sign, known, color }: { sign: string[]; known: number; color: ThingColor }) {
  const { locale } = useLocale()
  const facts = locale === 'az' ? ['nə', 'kimə', 'niyə'] : ['what', 'for whom', 'why']
  return (
    <>
      {facts.map((fact, index) => (
        <g key={fact}>
          <path className="scenery-line" d={`M14 ${66 + index * 54} h28 v28 h-28 Z`} fill={index < known ? '#9ed08d' : '#f7b9ab'} />
          {index < known && <path className="scenery-line" d={`M20 ${80 + index * 54} l7 8 l12 -16`} fill="none" />}
          <Words x={54} y={87 + index * 54} size={20} middle={false}>{fact}</Words>
        </g>
      ))}
      <DoorSign x={250} y={table} lines={sign} color={color} />
    </>
  )
}
export const SaidNothing = () => <Known sign={['?']} known={0} color="pink" />
export const SaidWhat = () => <Known sign={['9 - 22']} known={1} color="yellow" />
export const SaidEverything = () => <Known sign={['open', '9 - 22']} known={3} color="green" />

// ---- part 2: examples ----

function Examples({ shown, last, ok }: { shown: [string, string][]; last: [string, string]; ok: boolean }) {
  return (
    <>
      {shown.map(([from, to], index) => (
        <g key={from}>
          <Note x={70} y={60 + index * 58} lines={[from]} />
          <Arrow from={[134, 38 + index * 58]} to={[176, 38 + index * 58]} />
          <Note x={230} y={60 + index * 58} lines={[to]} color="teal" />
        </g>
      ))}
      <Note x={70} y={60 + shown.length * 58} lines={[last[0]]} />
      <Arrow from={[134, 38 + shown.length * 58]} to={[176, 38 + shown.length * 58]} />
      <Note x={230} y={60 + shown.length * 58} lines={[last[1]]} color={ok ? 'yellow' : 'pink'} />
    </>
  )
}
export const NoExamples = () => <Examples shown={[]} last={['weak tea', '???']} ok={false} />
export const ThreeExamples = () => (
  <Examples shown={[['cold tea', 'drink'], ['no chair', 'room'], ['dry cake', 'food']]} last={['weak tea', '?']} ok />
)
export const OneSidedExamples = () => (
  <Examples shown={[['cold tea', 'drink'], ['weak tea', 'drink'], ['hot tea', 'drink']]} last={['dry cake', 'drink?']} ok={false} />
)

// ---- part 3: the answer has to fit into a program ----

function FitsIn({ answer, ok }: { answer: string; ok: boolean }) {
  return (
    <>
      <Note x={165} y={80} lines={[answer]} color={ok ? 'green' : 'pink'} scale={1.15} />
      <Arrow from={[165, 90]} to={[165, 128]} />
      <path className="scenery-line" d="M70 142 H260 V232 H70 Z" fill={thingColors.teal} />
      <path className="scenery-line" d="M112 158 h106 v20 h-106 Z" fill="var(--ink)" />
      <Words x={165} y={214} size={20}>int</Words>
      <Sign x={300} y={226} ok={ok} />
    </>
  )
}
export const FreeText = () => <FitsIn answer="about ten!" ok={false} />
export const OnlyNumber = () => <FitsIn answer="10" ok />
export const NamedFields = () => (
  <>
    <Note x={165} y={150} lines={['"glasses": 10', '"day": "friday"']} color="green" scale={1.15} />
    <Sign x={165} y={226} ok />
  </>
)

// ---- part 4: one big jump, or steps ----

function Stairs({ steps }: { steps: string[] }) {
  return (
    <>
      {steps.map((step, index) => (
        <g key={step}>
          <path className="scenery-line" d={`M${8 + index * 80} ${table} v${-(index + 1) * 50} h80 v${(index + 1) * 50} Z`} fill={thingColors[index === steps.length - 1 ? 'green' : 'yellow']} />
          <Words x={48 + index * 80} y={table - (index + 1) * 50 + 32} size={19}>{step}</Words>
        </g>
      ))}
    </>
  )
}
export const BigJump = () => (
  <>
    <path className="scenery-line" d={`M190 ${table} V36 H310 V${table} Z`} fill={thingColors.pink} />
    <Words x={250} y={72} size={22}>menu</Words>
    <path className="scenery-line" d="M60 220 Q80 90 176 62" fill="none" strokeDasharray="6 10" />
    <Words x={70} y={130} size={30}>?!</Words>
  </>
)
export const SmallSteps = () => <Stairs steps={['list', 'check', 'menu', 'in EN']} />
export const ThinkFirst = () => (
  <>
    <Note x={165} y={110} lines={['1. plan', '2. ok?', '3. do it']} scale={1.15} color="yellow" />
    <Sign x={165} y={200} ok scale={1.2} />
  </>
)

// ---- part 5: who says what: the program, the guest ----

function Layers({ system, user, chosen }: { system: string; user: string; chosen: 'system' | 'user' }) {
  return (
    <>
      <Words x={165} y={36} size={20}>system</Words>
      <Note x={165} y={98} lines={[system]} color={chosen === 'system' ? 'yellow' : 'cream'} scale={1.15} />
      <Words x={165} y={146} size={20}>user</Words>
      <Note x={165} y={208} lines={[user]} color={chosen === 'user' ? 'yellow' : 'teal'} scale={1.15} />
    </>
  )
}
export const WithoutRole = () => <Layers system="..." user="what is tea?" chosen="user" />
export const WithRole = () => <Layers system="tea house helper" user="what is tea?" chosen="system" />
export const DoctorCoat = () => (
  <>
    <path className="scenery-line" d="M104 78 L58 176 L88 190 L112 142 V226 H218 V142 L242 190 L272 176 L226 78 L190 58 H140 Z" fill="#fff" />
    <path className="scenery-line" d="M140 58 L165 112 L190 58 M165 112 V226" fill="none" />
    <path className="scenery-line" d="M178 168 h28 v26 h-28 Z M192 174 v14 M185 181 h14" fill={thingColors.pink} />
    <Sign x={300} y={130} ok={false} />
  </>
)

// ---- part 6: the test list ----

function TestList({ results }: { results: boolean[] }) {
  return (
    <>
      <path className="scenery-line" d="M50 22 H280 V232 H50 Z" fill="#fff" />
      <Words x={165} y={56} size={22}>{`${results.filter(Boolean).length} / ${results.length}`}</Words>
      {results.map((ok, index) => (
        <g key={index}>
          <Words x={92} y={106 + index * 52} size={20}>{index + 1}</Words>
          <path className="scenery-line" d={`M118 ${99 + index * 52} H196`} strokeDasharray="10 9" />
          <Sign x={238} y={116 + index * 52} ok={ok} scale={0.72} />
        </g>
      ))}
    </>
  )
}
export const FirstTry = () => <TestList results={[true, true, false]} />
export const SecondTry = () => <TestList results={[true, true, true]} />
export const BrokeOne = () => <TestList results={[false, true, true]} />
