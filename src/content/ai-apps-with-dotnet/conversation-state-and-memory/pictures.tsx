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

// ---- the opening scene: everything is in the notebook, and then the notebook is gone ----

export function NotebookProps({ shot }: { shot: number }) {
  const x = shot === 5 ? 92 : -50
  return (
    <g className="scenery-line" transform={`translate(${x} 492)`}>
      <path d="M-30 0 V-46 H30 V0 Z" fill={thingColors.purple} />
      <path d="M-30 -8 H30 M-18 -46 V-8" fill="none" />
      <path d="M-8 -36 H20 V-20 H-8 Z" fill="#fff8e7" />
    </g>
  )
}

// ---- a page of the notebook, used by most pictures ----

function Page({ x = 165, width = 262, title, lines, color = 'pink' }: { x?: number; width?: number; title: string; lines: { text: string; color?: ThingColor }[]; color?: ThingColor }) {
  const left = x - width / 2
  return (
    <>
      <path className="scenery-line" d={`M${left} 16 h${width} v216 h${-width} Z`} fill="#fff8e7" />
      <path className="scenery-line" d={`M${left} 16 h${width} v40 h${-width} Z`} fill={thingColors[color]} />
      <Words x={x} y={43} size={20}>{title}</Words>
      {lines.map((line, index) => (
        <g key={index}>
          {line.color && <path d={`M${left + 8} ${66 + index * 40} h${width - 16} v32 h${-(width - 16)} Z`} fill={thingColors[line.color]} opacity="0.55" />}
          <Words x={left + 16} y={89 + index * 40} size={19} middle={false}>{line.text}</Words>
        </g>
      ))}
    </>
  )
}

// ---- part 1: what the model gets to see ----

export const OnlyQuestion = () => <Page title="request 2" lines={[{ text: 'who am i?', color: 'yellow' }]} />
export const WholeNotebook = () => (
  <Page title="request 2" lines={[{ text: 'i am samo', color: 'yellow' }, { text: 'hello!', color: 'teal' }, { text: 'who am i?', color: 'yellow' }]} />
)
export const RolesInJson = () => (
  <>
    <Note x={104} y={72} lines={['user']} color="yellow" scale={1.2} />
    <Note x={214} y={146} lines={['assistant']} color="teal" scale={1.2} />
    <Note x={104} y={220} lines={['user']} color="yellow" scale={1.2} />
    <Arrow from={[150, 62]} to={[196, 88]} />
    <Arrow from={[196, 158]} to={[152, 188]} />
  </>
)

// ---- part 2: the pile gets higher with every question ----

function Bars({ heights, label }: { heights: number[]; label: string }) {
  const width = heights.length > 5 ? 22 : 62
  const step = width + 6
  const start = 165 - (step * heights.length - 6) / 2
  return (
    <>
      {heights.map((height, index) => (
        <path key={index} className="scenery-line" d={`M${start + index * step} 232 v${-height} h${width} v${height} Z`} fill={index === heights.length - 1 ? thingColors.orange : thingColors.yellow} />
      ))}
      <Words x={110} y={44} size={26}>{label}</Words>
    </>
  )
}
export const ThreeTurns = () => <Bars heights={[14, 78, 142]} label="360" />
export const TenTurns = () => <Bars heights={[6, 26, 46, 66, 86, 106, 126, 146, 166, 186]} label="4700" />
export function KeptByServer() {
  const { locale } = useLocale()
  return (
  <>
    <Note x={90} y={74} lines={['resp_1']} color="teal" scale={1.2} />
    <Arrow from={[90, 84]} to={[90, 122]} />
    <Note x={90} y={186} lines={['resp_2']} color="teal" scale={1.2} />
    <Note x={232} y={128} lines={['previous_', 'response_id']} color="cream" />
    <Arrow from={[232, 138]} to={[150, 166]} />
    <Words x={165} y={228} size={20}>{locale === 'az' ? '30 gün' : '30 days'}</Words>
  </>
  )
}

// ---- part 3: what is cut off, and what stays ----

export const LastThree = () => (
  <>
    <Page title="history" lines={[{ text: 'i am samo', color: 'pink' }, { text: '...' }, { text: 'one cake', color: 'green' }, { text: 'who am i?', color: 'green' }]} />
    <path className="scenery-line" d="M24 144 H306" strokeDasharray="8 8" fill="none" />
  </>
)
export const WithSummary = () => (
  <Page title="sent" color="green" lines={[{ text: 'guest: samo', color: 'orange' }, { text: 'one cake', color: 'green' }, { text: 'ok', color: 'teal' }, { text: 'who am i?', color: 'green' }]} />
)
export const TornPair = () => (
  <>
    <Note x={96} y={92} lines={['tool_use']} color="pink" scale={1.15} />
    <path className="scenery-line" d="M20 122 H310" strokeDasharray="8 8" fill="none" />
    <Note x={118} y={206} lines={['tool_result']} color="green" scale={1.15} />
    <Sign x={268} y={214} ok={false} />
  </>
)

// ---- part 4: one notebook for every guest ----

export const TwoNotebooks = () => (
  <>
    <Page x={88} width={134} title="samo" color="orange" lines={[{ text: 'i am samo' }, { text: 'hello!' }]} />
    <Page x={240} width={134} title="dolma" color="green" lines={[{ text: 'who am i?' }]} />
  </>
)
export const OneForAll = () => (
  <Page title="samo + dolma" color="red" lines={[{ text: 'i am samo', color: 'orange' }, { text: 'hello!' }, { text: 'who am i?', color: 'green' }, { text: 'you are samo', color: 'pink' }]} />
)
export const FreshPage = () => <Page title="samo" color="orange" lines={[{ text: 'who am i?' }]} />

// ---- part 5: a file for the conversation, a card for the facts ----

export const SavedFile = () => (
  <>
    <Page x={92} width={142} title="history" lines={[{ text: 'i am samo' }, { text: 'hello!' }]} />
    <Arrow from={[170, 124]} to={[204, 124]} />
    <path className="scenery-line" d="M212 72 H288 L312 96 V188 H212 Z" fill="#fff" />
    <Words x={262} y={148} size={21}>.json</Words>
  </>
)
export const NoteCard = () => (
  <>
    <Note x={165} y={102} lines={['samo:', 'tea, no sugar']} color="yellow" scale={1.2} />
    <Arrow from={[165, 112]} to={[165, 146]} />
    <Note x={165} y={224} lines={['new history']} color="green" scale={1.3} />
  </>
)
export const ForgottenCard = () => (
  <>
    <g opacity="0.5"><Note x={165} y={130} lines={['samo:', 'tea, no sugar']} color="yellow" scale={1.2} /></g>
    <path className="scenery-line" d="M66 44 L264 134 M264 44 L66 134" strokeWidth="6" fill="none" />
    <Note x={165} y={222} lines={['Remove']} color="cream" scale={1.2} />
  </>
)
