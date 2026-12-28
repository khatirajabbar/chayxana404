import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

function Words({ x, y, size = 20, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size }}>
      {children}
    </text>
  )
}

// On a phone the first 28 units of a wide picture are cut off, so wide drawings move to the right.
const Fit = ({ children }: { children: ReactNode }) => <g transform="translate(23 8) scale(0.93)">{children}</g>

// ---- the opening scene: the house book is closed, open, and then it loses a page ----

export const HouseBook = ({ shot }: { shot: number }) => (
  <g transform="translate(-62 492)" className="scenery-line">
    {shot < 3 ? (
      <>
        <path d="M-24 0 V-24 H24 V0 Z" fill={thingColors.red} />
        <path d="M-20 -5 H24 V-19 H-20 Z" fill="#fff8e7" />
      </>
    ) : (
      <>
        <path d="M-30 -36 H30 V0 H-30 Z" fill={thingColors.red} />
        <path d="M0 -32 q-14 -5 -26 0 V-5 q14 -5 26 0 q12 -5 26 0 V-32 q-12 -5 -26 0 Z" fill="#fff8e7" />
        <path d="M0 -32 V-5" fill="none" />
      </>
    )}
  </g>
)

// ---- part 1: the green beginning is the same in both requests ----

type Piece = [label: string, width: number, same: boolean]
function Requests({ one, two }: { one: Piece[]; two: Piece[] }) {
  const row = (pieces: Piece[], y: number) => {
    let x = 14
    return pieces.map(([label, width, same]) => {
      const left = x
      x += width
      return (
        <g key={`${y}-${left}`}>
          <rect className="scenery-line" x={left} y={y} width={width} height={62} fill={same ? '#9ed08d' : '#f4b8a8'} />
          <Words x={left + width / 2} y={y + 39} size={21}>{label}</Words>
        </g>
      )
    })
  }
  return (
    <Fit>
      {row(one, 34)}
      {row(two, 134)}
    </Fit>
  )
}
export const RulesFirst = () => <Requests one={[['rules', 200, true], ['cake?', 104, false]]} two={[['rules', 200, true], ['open?', 104, false]]} />
export const TimeFirst = () => <Requests one={[['12:01', 80, false], ['rules', 140, false], ['cake?', 84, false]]} two={[['12:02', 80, false], ['rules', 140, false], ['open?', 84, false]]} />
export const NameInside = () => <Requests one={[['close', 86, true], ['samo', 74, false], ['tea', 60, false], ['cake?', 84, false]]} two={[['close', 86, true], ['noxud', 74, false], ['tea', 60, false], ['open?', 84, false]]} />

// ---- part 2: where the mark stands ----

const Block = ({ y, label, color, height = 44 }: { y: number; label: string; color: ThingColor; height?: number }) => (
  <g>
    <rect className="scenery-line" x={40} y={y} width={176} height={height} fill={thingColors[color]} />
    <Words x={128} y={y + height / 2 + 7} size={21}>{label}</Words>
  </g>
)
// The mark: everything above this line goes into the cache.
const MarkLine = ({ y }: { y: number }) => (
  <g className="scenery-line">
    <path d={`M24 ${y} H292`} fill="none" stroke="#c22a1a" />
    <path d={`M262 ${y} v-34 l34 12 l-34 12`} fill={thingColors.red} />
  </g>
)
export const MarkOnRules = () => (
  <Fit>
    <Block y={24} label="system" color="teal" height={96} />
    <Block y={146} label="question" color="cream" />
    <MarkLine y={133} />
  </Fit>
)
export const MarkMoves = () => (
  <Fit>
    <Block y={8} label="system" color="teal" />
    <Block y={58} label="question 1" color="teal" />
    <Block y={108} label="answer 1" color="teal" />
    <Block y={158} label="question 2" color="teal" />
    <MarkLine y={215} />
  </Fit>
)
export const NoMark = () => (
  <Fit>
    <Block y={24} label="developer" color="teal" height={96} />
    <Block y={132} label="question" color="cream" />
    <Words x={270} y={86} size={34}>30m</Words>
  </Fit>
)

// ---- part 3: the receipt ----

function Receipt({ written, read, rest }: { written: string; read: string; rest: string }) {
  return (
    <>
      <path className="scenery-line" d="M50 10 h240 v210 l-20 -12 l-20 12 l-20 -12 l-20 12 l-20 -12 l-20 12 l-20 -12 l-20 12 l-20 -12 l-20 12 l-20 -12 l-20 12 Z" fill="#fff8e7" />
      {[['written', written], ['read', read], ['rest', rest]].map(([name, value], i) => (
        <g key={name}>
          <Words x={72} y={62 + i * 54} size={23} middle={false}>{name}</Words>
          <Words x={232} y={62 + i * 54} size={27}>{value}</Words>
        </g>
      ))}
    </>
  )
}
export const FirstReceipt = () => <Receipt written="10000" read="0" rest="40" />
export const SecondReceipt = () => <Receipt written="0" read="10000" rest="40" />
export const ShortReceipt = () => <Receipt written="0" read="0" rest="340" />

// ---- part 4: without and with the cache ----

function Costs({ without, withCache, most }: { without: number; withCache: number; most: number }) {
  const bar = (value: number, y: number, color: ThingColor) => (
    <g>
      <rect className="scenery-line" x={18} y={y} width={Math.max(10, (290 * value) / most)} height={46} fill={thingColors[color]} />
      <Words x={18} y={y + 78} size={27} middle={false}>{value}</Words>
    </g>
  )
  return (
    <Fit>
      {bar(without, 18, 'cream')}
      {bar(withCache, 126, withCache > without ? 'pink' : 'green')}
    </Fit>
  )
}
export const OneGuest = () => <Costs without={10040} withCache={12540} most={12540} />
export const TwoGuests = () => <Costs without={20080} withCache={13080} most={20080} />
export const TwentyGuests = () => <Costs without={200800} withCache={22800} most={200800} />
export const NeverRead = () => <Costs without={200800} withCache={250800} most={250800} />

// ---- part 5: a line of time, and what falls together ----

function Clock({ minutes, reads, length }: { minutes: number[]; reads: boolean[]; length: number }) {
  const at = (minute: number) => 40 + minute * 20
  return (
    <Fit>
      <path className="scenery-line" d="M24 150 H312" fill="none" />
      {minutes.map((minute, i) => (
        <g key={minute}>
          <path d={`M${at(minute)} 146 h${Math.min(312 - at(minute), length * 20)}`} stroke={thingColors.green} strokeWidth={9} opacity={0.8} fill="none" />
          <circle className="scenery-line" cx={at(minute)} cy={96} r={27} fill={reads[i] ? '#9ed08d' : thingColors.yellow} />
          <Words x={at(minute)} y={105} size={26}>{reads[i] ? 'r' : 'w'}</Words>
          <path className="scenery-line" d={`M${at(minute)} 126 v24`} fill="none" />
          <Words x={at(minute)} y={190} size={26}>{minute}</Words>
        </g>
      ))}
    </Fit>
  )
}
export const EveryFour = () => <Clock minutes={[0, 4, 8]} reads={[false, true, true]} length={5} />
export const EverySix = () => <Clock minutes={[0, 6, 12]} reads={[false, false, false]} length={5} />
export const WholeHour = () => <Clock minutes={[0, 6, 12]} reads={[false, true, true]} length={60} />
export const ToolChanged = () => (
  <Fit>
    <Block y={14} label="tools" color="pink" height={56} />
    <Block y={84} label="system" color="pink" height={56} />
    <Block y={154} label="messages" color="pink" height={56} />
    <Arrow from={[262, 40]} to={[262, 196]} />
  </Fit>
)

// ---- part 6: other ways ----

function Before({ long, short }: { long: string; short: string }) {
  return (
    <>
      <Note x={170} y={84} lines={[long]} color="pink" scale={1.5} />
      <Arrow from={[170, 98]} to={[170, 138]} />
      <Note x={170} y={214} lines={[short]} color="green" scale={1.5} />
    </>
  )
}
export const ShortAnswer = () => <Before long="5000" short="2000" />
export const FewerPages = () => <Before long="3240" short="1240" />
export const OwnAnswers = () => (
  <Fit>
    <Note x={82} y={84} lines={['hours?']} color="cream" scale={1.3} />
    <Note x={82} y={154} lines={['hours?']} color="cream" scale={1.3} />
    <Note x={82} y={224} lines={['hours?']} color="cream" scale={1.3} />
    <Arrow from={[150, 58]} to={[212, 58]} />
    <Words x={250} y={72} size={42}>1</Words>
    <Sign x={250} y={200} ok scale={1.4} />
  </Fit>
)
export const Overnight = () => (
  <>
    {[0, 1, 2, 3].map((i) => <Note key={i} x={92 + i * 12} y={104 + i * 18} lines={['eval']} color="yellow" scale={1.4} />)}
    <Words x={252} y={104} size={34}>24h</Words>
    <Words x={252} y={164} size={44}>0.5</Words>
  </>
)
