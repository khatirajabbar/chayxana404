import type { ReactNode } from 'react'
import { Arrow, Jar, Note, Sign } from '../../../scenery/props'
import type { ThingColor } from '../../../scenery/Thing'
import { TeaGlass } from '../../../scenery/TeaGlass'

// ---- the opening scene: an order in words, and five teas at last ----

export function WordOrderProps({ shot }: { shot: number }) {
  if (shot === 5) return Array.from({ length: 5 }, (_, index) => <TeaGlass key={index} x={-76 + index * 34} y={493} scale={0.62} />)
  return <Note x={-6} y={493} lines={['five teas']} color={shot === 0 ? 'cream' : 'pink'} />
}

// ---- the path of the program: steps under each other ----

type Step = { text: string; state?: 'done' | 'broken' | 'skipped' }

const stepColors: Record<string, ThingColor> = { done: 'green', broken: 'pink' }

// Green steps ran, the pink one broke, and the crossed out ones never ran.
function Steps({ steps, children }: { steps: Step[]; children?: ReactNode }) {
  const gap = 58
  return (
    <>
      {steps.map(({ text, state }, index) => {
        const half = text.length * 5.5 + 14
        return (
          <g key={index} opacity={state === 'skipped' ? 0.55 : undefined}>
            <Note x={130} y={50 + index * gap} lines={[text]} color={stepColors[state ?? ''] ?? 'cream'} />
            {state === 'skipped' && <path className="scenery-line" d={`M${126 - half} ${29 + index * gap} H${134 + half}`} strokeWidth="4" />}
          </g>
        )
      })}
      {children}
    </>
  )
}

// The way the program takes from one step to a later one, past the steps between them.
const Jump = ({ from, to }: { from: number; to: number }) => (
  <g className="scenery-line" fill="none">
    <path d={`M236 ${29 + from * 58} H284 V${29 + to * 58} H242`} />
    <path d="M13 -9 L0 0 L13 9" transform={`translate(238 ${29 + to * 58})`} />
  </g>
)

// ---- part 1: try and catch ----

export const NothingBroke = () => (
  <Steps steps={[{ text: 'Parse("5")', state: 'done' }, { text: 'catch', state: 'skipped' }, { text: 'open', state: 'done' }]}>
    <Jump from={0} to={2} />
  </Steps>
)
export const PlanB = () => (
  <Steps
    steps={[
      { text: 'Parse("five")', state: 'broken' }, { text: 'print teas', state: 'skipped' },
      { text: 'catch', state: 'done' }, { text: 'open', state: 'done' },
    ]}
  >
    <Jump from={0} to={2} />
  </Steps>
)
export const NoPlan = () => (
  <Steps steps={[{ text: 'Parse("five")', state: 'broken' }, { text: 'print teas', state: 'skipped' }, { text: 'open', state: 'skipped' }]}>
    <Sign x={284} y={60} ok={false} />
  </Steps>
)

// ---- part 2: the type of the exception ----

// Nets for falling exceptions: each one catches only its own type.
function Nets({ falling, nets, catches }: { falling: string; nets: string[]; catches?: number }) {
  return (
    <>
      <Note x={170} y={52} lines={[falling]} color="pink" />
      {nets.map((net, index) => (
        <g key={net}>
          <Note x={170} y={142 + index * 62} lines={[net]} color={index === catches ? 'green' : 'cream'} />
          {index === catches && <Sign x={300} y={146 + index * 62} scale={0.9} ok />}
        </g>
      ))}
      <Arrow from={[170, 62]} to={[170, 90]} />
    </>
  )
}
export const FormatCaught = () => <Nets falling="FormatException" nets={['FormatException', 'DivideByZero...']} catches={0} />
export const ZeroCaught = () => <Nets falling="DivideByZero..." nets={['FormatException', 'DivideByZero...']} catches={1} />
export const FellThrough = () => (
  <>
    <Nets falling="DivideByZero..." nets={['FormatException']} />
    <Arrow from={[170, 154]} to={[170, 196]} />
    <Sign x={236} y={218} ok={false} />
  </>
)
export const BigNetFirst = () => (
  <>
    <Nets falling="FormatException" nets={['Exception', 'FormatException']} catches={0} />
    <path className="scenery-line" d="M66 184 H274" strokeWidth="4" />
  </>
)

// ---- part 3: the exception is an object ----

export const ReadsTheMessage = () => (
  <>
    <Note x={104} y={56} lines={['problem']} color="teal" />
    <Arrow from={[104, 66]} to={[104, 96]} />
    <Note x={170} y={172} lines={['.Message', "...'two' was not..."]} color="yellow" />
  </>
)
export const ReadsTheType = () => (
  <>
    <Note x={104} y={56} lines={['problem']} color="teal" />
    <Arrow from={[104, 66]} to={[104, 96]} />
    <Note x={170} y={172} lines={['.GetType().Name', 'IndexOutOfRange...']} color="yellow" />
  </>
)
export const Silence = () => (
  <>
    <Note x={96} y={86} lines={['"five"']} color="pink" />
    <Note x={96} y={190} lines={['catch { }']} />
    <Arrow from={[96, 98]} to={[96, 134]} />
    <Arrow from={[166, 168]} to={[204, 168]} />
    <Jar x={258} y={206} name="teas" value="0" color="pink" />
  </>
)

// ---- part 4: finally ----

export const LightsAfterWork = () => (
  <Steps steps={[{ text: 'try: 3', state: 'done' }, { text: 'catch', state: 'skipped' }, { text: 'finally', state: 'done' }]}>
    <Jump from={0} to={2} />
  </Steps>
)
export const LightsAfterTrouble = () => (
  <Steps steps={[{ text: 'try: 12 / 0', state: 'broken' }, { text: 'catch', state: 'done' }, { text: 'finally', state: 'done' }]} />
)
export const LightsBeforeLeaving = () => (
  <Steps steps={[{ text: 'return', state: 'done' }, { text: 'finally', state: 'done' }, { text: 'door closed', state: 'done' }]} />
)

// ---- part 5: throw ----

export const TwoPoured = () => (
  <>
    <Note x={90} y={70} lines={['Pour(2)']} color="green" />
    <TeaGlass x={196} y={190} scale={1.4} />
    <TeaGlass x={270} y={190} scale={1.4} />
  </>
)
export const Thrown = () => (
  <>
    <Note x={90} y={70} lines={['Pour(-3)']} color="pink" />
    <Arrow from={[148, 60]} to={[196, 92]} />
    <Note x={220} y={146} lines={['no glasses']} color="pink" />
    <Sign x={220} y={218} ok={false} />
  </>
)
export const CaughtOutside = () => (
  <>
    <Note x={246} y={70} lines={['Pour(-3)']} color="pink" />
    <Arrow from={[212, 80]} to={[162, 122]} />
    <Note x={110} y={206} lines={['catch', 'no glasses']} color="green" />
  </>
)

// ---- part 6: asking first ----

function Question({ asks, answer }: { asks: string; answer: string }) {
  return (
    <>
      <Note x={170} y={84} lines={[asks]} color="yellow" />
      <Arrow from={[170, 96]} to={[170, 136]} />
      <Note x={170} y={190} lines={[answer]} color="green" />
    </>
  )
}
export const AskedTheText = () => <Question asks={'TryParse: False'} answer="a number, please" />
export const AskedTheNumber = () => <Question asks="guests == 0" answer="no guests" />
export const FileGone = () => (
  <>
    <Note x={170} y={84} lines={['menu.txt?']} color="pink" />
    <Arrow from={[170, 96]} to={[170, 136]} />
    <Note x={170} y={190} lines={['menu is missing']} color="green" />
  </>
)
