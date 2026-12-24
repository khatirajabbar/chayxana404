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

// A closed envelope. The round seal on it is the key. x is its middle and y the table.
function Envelope({ x, y, scale = 1, seal = 'red' }: { x: number; y: number; scale?: number; seal?: ThingColor | null }) {
  return (
    <g className="scenery-line" transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-46 0 V-60 H46 V0 Z" fill="#fff8e7" />
      <path d="M-46 -60 L0 -24 L46 -60" fill="none" />
      {seal && <circle cx="0" cy="-24" r="12" fill={thingColors[seal]} />}
    </g>
  )
}

function Key({ x, y, scale = 1, color = 'yellow' }: { x: number; y: number; scale?: number; color?: ThingColor }) {
  return (
    <g className="scenery-line" transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M14 -5 H72 V14 H60 V5 H50 V14 H40 V5 H14 Z" fill={thingColors[color]} />
      <circle r="19" fill={thingColors[color]} />
      <circle r="7" fill="#fff8e7" />
    </g>
  )
}

// ---- the opening scene: the seal ends up on the menu ----

export function LetterProps({ shot }: { shot: number }) {
  return (
    <>
      {shot < 3 && <Envelope x={-52} y={490} scale={0.75} seal={shot === 0 ? null : 'red'} />}
      {shot >= 3 && [0, 1, 2, 3].map((n) => <Envelope key={n} x={-74 + n * 14} y={490 - n * 9} scale={0.62} />)}
      {shot >= 2 && <Note x={56} y={492} scale={0.7} lines={['tea 2', 'cake 5']} />}
      {shot >= 2 && <circle className="scenery-line" cx="76" cy="482" r="8" fill={thingColors.red} />}
    </>
  )
}

// ---- part 1: a letter goes out, a letter comes back ----

function Paper({ title, lines, color }: { title: string; lines: string[]; color: ThingColor }) {
  return (
    <>
      <path className="scenery-line" d="M40 16 H290 V232 H40 Z" fill="#fff8e7" />
      <path className="scenery-line" d="M40 16 H290 V60 H40 Z" fill={thingColors[color]} />
      <Words x={165} y={46} size={21}>{title}</Words>
      {lines.map((line, index) => <Words key={line} x={64} y={98 + index * 38} size={21} middle={false}>{line}</Words>)}
    </>
  )
}
export const RequestLetter = () => <Paper title="request" lines={['model', 'max_tokens', 'messages']} color="teal" />
export const ResponseLetter = () => <Paper title="response" lines={['content', 'stop_reason', 'usage']} color="green" />
export const TwoAddresses = () => (
  <>
    <Envelope x={165} y={92} />
    <Arrow from={[130, 104]} to={[96, 144]} />
    <Arrow from={[200, 104]} to={[234, 144]} />
    <Note x={88} y={222} lines={['Claude API', '/messages']} color="orange" />
    <Note x={244} y={222} lines={['OpenAI API', '/responses']} color="teal" />
  </>
)

// ---- part 2: where the key lives ----

export const KeyOutside = () => (
  <>
    <path className="scenery-line" d="M20 20 H310 V110 H20 Z" fill="var(--wood-light)" />
    <Words x={165} y={48} size={20}>environment</Words>
    <Key x={125} y={80} />
    <Arrow from={[165, 116]} to={[165, 150]} />
    <Note x={165} y={226} lines={['Program.cs', 'no key inside']} color="green" />
  </>
)
export const KeyDrawer = () => (
  <>
    <path className="scenery-line" d="M18 60 H142 V232 H18 Z M18 60 V42 H72 L84 60" fill="#fff8e7" />
    <Words x={80} y={110}>project</Words>
    <Words x={80} y={160}>+ Git</Words>
    <path className="scenery-line" d="M170 60 H318 V232 H170 Z" fill="var(--wood-light)" />
    <Words x={244} y={94}>user secrets</Words>
    <path className="scenery-line" d="M184 116 H304 V206 H184 Z" fill="#fff8e7" />
    <Key x={218} y={160} scale={0.9} />
  </>
)
export const KeyInFile = () => (
  <>
    <path className="scenery-line" d="M40 20 H236 L276 60 V232 H40 Z" fill="#fff8e7" />
    <path className="scenery-line" d="M236 20 V60 H276" fill="none" />
    <Words x={134} y={56} size={21}>Program.cs</Words>
    <Words x={64} y={104} size={21} middle={false}>key =</Words>
    <Key x={98} y={148} color="red" />
    <Sign x={244} y={222} ok={false} />
  </>
)
export const DeadKey = () => (
  <>
    <Key x={52} y={62} color="red" />
    <path className="scenery-line" d="M30 30 L128 94 M128 30 L30 94" strokeWidth="5" fill="none" />
    <Arrow from={[146, 62]} to={[196, 62]} />
    <Key x={226} y={62} color="green" />
    <Note x={165} y={226} lines={['1 disable', '2 new key', '3 usage']} />
  </>
)

// ---- part 3: the ready-made parcel, and one plug for everybody ----

function Parcel({ name, call, color }: { name: string; call: string; color: ThingColor }) {
  return (
    <>
      <path className="scenery-line" d="M60 76 L92 40 H238 L270 76 V204 H60 Z" fill="var(--wood-light)" />
      <path className="scenery-line" d="M60 76 H270" fill="none" />
      <path className="scenery-line" d="M80 94 H250 V134 H80 Z" fill={thingColors[color]} />
      <Words x={165} y={121} size={21}>{name}</Words>
      <Words x={165} y={174} size={19}>{call}</Words>
    </>
  )
}
export const ClaudeParcel = () => <Parcel name="Anthropic" call="Messages.Create" color="orange" />
export const OpenAiParcel = () => <Parcel name="OpenAI" call="CreateResponse" color="teal" />
export const OnePlug = () => (
  <>
    <Note x={165} y={82} lines={['IChatClient']} color="yellow" scale={1.3} />
    <Arrow from={[96, 138]} to={[130, 92]} />
    <Arrow from={[234, 138]} to={[200, 92]} />
    <Note x={88} y={200} lines={['Anthropic']} color="orange" scale={1.1} />
    <Note x={244} y={200} lines={['OpenAI']} color="teal" scale={1.1} />
  </>
)
export const FakeInPlug = () => (
  <>
    <Note x={165} y={82} lines={['IChatClient']} color="yellow" scale={1.3} />
    <Arrow from={[165, 138]} to={[165, 92]} />
    <path className="scenery-line" d="M92 142 H238 V228 H92 Z" fill={thingColors.pink} />
    <Words x={165} y={176} size={21}>FakeModel</Words>
    <path className="scenery-line" d="M138 192 h2 M190 192 h2 M144 206 q21 14 42 0" fill="none" />
  </>
)

// ---- part 4: every row is one trip of xəzri ----

function Trips({ statuses, more = false }: { statuses: string[]; more?: boolean }) {
  return (
    <>
      {statuses.map((status, index) => {
        const y = 76 + index * 74
        return (
          <g key={index}>
            <Envelope x={74} y={y} scale={0.95} />
            <Arrow from={[132, y - 28]} to={[186, y - 28]} />
            <Note x={244} y={y - 2} lines={[status]} color={status === '200' ? 'green' : 'pink'} scale={1.35} />
          </g>
        )
      })}
      {more && <Words x={165} y={234} size={24}>stop</Words>}
    </>
  )
}
export const FirstTry = () => <Trips statuses={['200']} />
export const WrongSeal = () => <Trips statuses={['401']} />
export const ThirdTry = () => <Trips statuses={['429', '429', '200']} />
export const GiveUp = () => <Trips statuses={['529', '529', '529']} />

// ---- part 5: is the answer whole? ----

function AnswerPaper({ lines, stop, torn }: { lines: string[]; stop: string; torn?: boolean }) {
  return (
    <>
      <path
        className="scenery-line"
        d={torn ? 'M40 20 H290 V136 L262 124 L236 142 L206 126 L176 144 L146 126 L114 142 L82 124 L40 138 Z' : 'M40 20 H290 V146 H40 Z'}
        fill="#fff8e7"
      />
      {lines.map((line, index) => <Words key={line} x={165} y={64 + index * 34} size={22}>{line}</Words>)}
      <Note x={165} y={226} lines={[stop]} color={stop === 'end_turn' ? 'green' : 'pink'} scale={1.25} />
    </>
  )
}
export const WholeAnswer = () => <AnswerPaper lines={['tea is 2 manat.']} stop="end_turn" />
export const TornAnswer = () => <AnswerPaper lines={['tea is 2 manat,', 'and with sug']} stop="max_tokens" torn />
export function RefusedAnswer() {
  const { locale } = useLocale()
  return <AnswerPaper lines={[locale === 'az' ? 'cavab yoxdur' : 'no answer']} stop="refusal" />
}
