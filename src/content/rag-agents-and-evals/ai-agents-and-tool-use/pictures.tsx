import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

function Words({ x, y, size = 20, children }: { x: number; y: number; size?: number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: size }}>
      {children}
    </text>
  )
}

// On a phone the first 28 units of a wide picture are cut off, so wide drawings move to the right.
const Fit = ({ children }: { children: ReactNode }) => <g transform="translate(23 8) scale(0.93)">{children}</g>

const Cake = ({ x, y, scale = 1, color = 'pink' }: { x: number; y: number; scale?: number; color?: ThingColor }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} className="scenery-line">
    <path d="M-40 0 V-34 H40 V0 Z" fill="#fff8e7" />
    <path d="M-40 -34 q20 -18 40 -16 q24 -2 40 16 v10 q-10 10 -20 0 q-10 10 -20 0 q-10 10 -20 0 q-10 10 -20 0 Z" fill={thingColors[color]} />
    <circle cx="0" cy="-54" r="6" fill={thingColors.red} />
  </g>
)

// ---- the opening scene: one more cake in every shot ----

export const CakesProps = ({ shot }: { shot: number }) => (
  <>
    {[-62, 62, 0].slice(0, Math.max(0, shot)).map((x) => <Cake key={x} x={x} y={492} scale={0.55} />)}
  </>
)

// ---- part 1: a fixed way or a choice ----

function FixedWay({ tables, end }: { tables: string; end: string }) {
  return (
    <Fit>
      <Note x={82} y={96} lines={['free tables', tables]} color="teal" scale={1.1} />
      <Arrow from={[166, 62]} to={[214, 62]} />
      <Note x={270} y={84} lines={['if']} color="yellow" scale={1.4} />
      <Arrow from={[270, 96]} to={[270, 140]} />
      <Note x={196} y={212} lines={[end]} color={tables === '0' ? 'pink' : 'green'} scale={1.3} />
    </Fit>
  )
}
export const FixedFree = () => <FixedWay tables="2" end="the table is yours" />
export const FixedFull = () => <FixedWay tables="0" end="sorry, we are full" />
export const AgentWay = () => (
  <Fit>
    <Note x={96} y={64} lines={['free_tables']} color="teal" scale={1.2} />
    <Arrow from={[196, 42]} to={[240, 42]} />
    <Words x={274} y={54} size={36}>0</Words>
    <Arrow from={[260, 64]} to={[214, 84]} />
    <Note x={104} y={146} lines={['waiting_list']} color="yellow" scale={1.2} />
    <Arrow from={[208, 124]} to={[246, 124]} />
    <Words x={282} y={136} size={36}>4</Words>
    <Arrow from={[270, 146]} to={[238, 166]} />
    <Note x={160} y={228} lines={['you are number 4']} color="green" scale={1.2} />
  </Fit>
)

// ---- part 2: when does it stop ----

// The steps that are used up are filled, the glasses are the work that is left.
function Steps({ used, glasses, ok }: { used: number; glasses: number; ok: boolean }) {
  return (
    <Fit>
      {[1, 2, 3].map((n, i) => (
        <g key={n}>
          <circle cx={62 + i * 76} cy={50} r={29} className="scenery-line" fill={n <= used ? thingColors.yellow : '#fff8e7'} />
          <Words x={62 + i * 76} y={59} size={26}>{n}</Words>
        </g>
      ))}
      <path className="scenery-line" d="M262 12 V88" fill="none" />
      {Array.from({ length: glasses }, (_, i) => <TeaGlass key={i} x={64 + i * 90} y={228} scale={1.5} />)}
      {glasses === 0 && <Words x={130} y={196} size={40}>0</Words>}
      <Sign x={286} y={220} ok={ok} scale={1.1} />
    </Fit>
  )
}
export const FinishedInTime = () => <Steps used={2} glasses={0} ok />
export const LimitReached = () => <Steps used={3} glasses={2} ok={false} />
export const SameStep = () => (
  <>
    {[0, 1, 2].map((i) => <Note key={i} x={152} y={74 + i * 74} lines={['free_tables()']} color="pink" scale={1.2} />)}
  </>
)

// ---- part 3: the tool fails ----

export const BlindError = () => (
  <>
    <Note x={170} y={84} lines={['get_price(pizza)']} color="teal" scale={1.3} />
    <Arrow from={[170, 96]} to={[170, 136]} />
    <Note x={170} y={208} lines={['Function failed.']} color="pink" scale={1.3} />
  </>
)
export const HelpfulError = () => (
  <>
    <Note x={170} y={84} lines={['get_price(pizza)']} color="teal" scale={1.3} />
    <Arrow from={[170, 96]} to={[170, 126]} />
    <Note x={170} y={228} lines={['no pizza.', 'tea, cake']} color="green" scale={1.4} />
  </>
)
export const TwoCakes = () => (
  <>
    <Note x={100} y={84} lines={['order']} color="yellow" scale={1.3} />
    <Note x={246} y={84} lines={['order']} color="yellow" scale={1.3} />
    <Arrow from={[100, 96]} to={[100, 134]} />
    <Arrow from={[246, 96]} to={[246, 134]} />
    <Cake x={100} y={232} scale={1.4} />
    <Cake x={246} y={232} scale={1.4} />
  </>
)
export const OneCake = () => (
  <>
    <Note x={98} y={84} lines={['order-17']} color="yellow" scale={1.15} />
    <Note x={248} y={84} lines={['order-17']} color="yellow" scale={1.15} />
    <Arrow from={[108, 96]} to={[146, 140]} />
    <Arrow from={[238, 96]} to={[200, 140]} />
    <Cake x={173} y={232} scale={1.4} />
  </>
)

// ---- part 4: a person says yes or no ----

function Asked({ answer }: { answer?: boolean }) {
  return (
    <Fit>
      <Note x={108} y={90} lines={['order_cake', 'chocolate']} color="yellow" scale={1.25} />
      {answer === undefined ? <Words x={270} y={82} size={64}>?</Words> : <Sign x={270} y={96} ok={answer} scale={1.4} />}
      <Arrow from={[108, 104]} to={[108, 138]} />
      {answer ? <Cake x={108} y={232} scale={1.4} color="purple" /> : <ellipse className="scenery-line scenery-line-thin" cx={108} cy={216} rx={64} ry={14} fill="#fff8e7" />}
    </Fit>
  )
}
export const StillWaiting = () => <Asked />
export const SaidYes = () => <Asked answer />
export const SaidNo = () => <Asked answer={false} />

// ---- part 5: what it says, and what is true ----

export const JustBelieve = () => (
  <>
    <Note x={170} y={84} lines={['all clean!']} color="green" scale={1.5} />
    <TeaGlass x={110} y={234} scale={2} />
    <TeaGlass x={230} y={234} scale={2} />
  </>
)
export const LookYourself = () => (
  <>
    <Note x={170} y={76} lines={['all clean!']} color="pink" scale={1.3} />
    <TeaGlass x={84} y={234} scale={1.8} />
    <TeaGlass x={190} y={234} scale={1.8} />
    <Words x={282} y={200} size={56}>2</Words>
  </>
)
export const StepLog = () => (
  <>
    <path className="scenery-line" d="M40 14 h260 v212 h-260 Z" fill="#fff8e7" />
    {['1 count → 5', '2 wash → 4', '3 wash → 3', '4 wash → 2', '5 stop'].map((line, i) => <Words key={line} x={170} y={50 + i * 39} size={23}>{line}</Words>)}
  </>
)
