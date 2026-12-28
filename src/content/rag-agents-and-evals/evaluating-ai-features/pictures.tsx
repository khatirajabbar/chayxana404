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

// A small square with ✓ or ✗ in it.
const Check = ({ x, y, ok, size = 1 }: { x: number; y: number; ok: boolean; size?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`} className="scenery-line">
    <rect x={-17} y={-17} width={34} height={34} rx={5} fill={ok ? '#9ed08d' : '#f08a75'} />
    <path d={ok ? 'M-9 0 l6 7 l12 -14' : 'M-8 -8 l16 16 M8 -8 l-16 16'} fill="none" />
  </g>
)

// ---- the opening scene: ten glasses to taste ----

export const TasteProps = ({ shot }: { shot: number }) => (
  <>
    {(shot < 3 ? [62] : [-76, -48, -20, 20, 48, 76]).map((x) => <TeaGlass key={x} x={x} y={492} scale={0.62} />)}
  </>
)

// ---- part 1: the list of cases ----

function CaseList({ marks }: { marks: boolean[] }) {
  const step = 200 / Math.max(marks.length, 3)
  return (
    <Fit>
      <path className="scenery-line" d="M30 10 h280 v220 h-280 Z" fill="#fff8e7" />
      {marks.map((ok, i) => (
        <g key={i}>
          <path className="scenery-line scenery-line-thin" d={`M56 ${48 + i * step} h${i % 2 ? 128 : 158}`} fill="none" />
          <Check x={266} y={44 + i * step} ok={ok} />
        </g>
      ))}
    </Fit>
  )
}
export const OneCase = () => <CaseList marks={[true]} />
export const EasyCases = () => <CaseList marks={[true, true, true]} />
export const EdgeCases = () => <CaseList marks={[true, true, true, false, false]} />

// ---- part 2: what is compared with what ----

function Compare({ got, want, ok }: { got: string; want: string; ok: boolean }) {
  return (
    <Fit>
      <Note x={120} y={84} lines={[got]} color="yellow" scale={1.3} />
      <Words x={120} y={128} size={34}>=?</Words>
      <Note x={120} y={204} lines={[want]} color="teal" scale={1.3} />
      <Sign x={284} y={166} ok={ok} scale={1.4} />
    </Fit>
  )
}
export const ExactMiss = () => <Compare got="2 manat" want="2" ok={false} />
export const Tidied = () => <Compare got="Tea␣" want="tea" ok />
export const Fooled = () => <Compare got="not at 22" want="22" ok />
export const FieldMatch = () => <Compare got="glasses: 2" want="2" ok />

// ---- part 3 and 4: ten messages, some of them are important ----

// Upper row: what is true. Lower row: what the feature said. A dark frame means that they differ.
function Rows({ truth, got }: { truth: string; got: string }) {
  const row = (letters: string, y: number, color: ThingColor) => [...letters].map((letter, i) => {
    const wrong = truth[i] !== got[i]
    return (
      <g key={`${y}-${i}`}>
        <rect x={20 + i * 30} y={y} width={26} height={44} rx={4} className="scenery-line scenery-line-thin" fill={letter === 'A' ? thingColors[color] : '#fff8e7'} />
        {letter === 'A' && <Words x={33 + i * 30} y={y + 30} size={21}>A</Words>}
        {wrong && y > 100 && <path className="scenery-line" d={`M${24 + i * 30} ${y + 58} h18`} fill="none" stroke="#c22a1a" />}
      </g>
    )
  })
  const right = [...truth].filter((letter, i) => letter === got[i]).length
  return (
    <Fit>
      {row(truth, 20, 'teal')}
      {row(got, 92, 'pink')}
      <Words x={170} y={214} size={44}>{`${right} / 10`}</Words>
    </Fit>
  )
}
export const SleepyRows = () => <Rows truth="---A------" got="----------" />
export const CarefulRows = () => <Rows truth="---A------" got="--AA-A----" />

function Found({ hit, falseAlarm, missed }: { hit: number; falseAlarm: number; missed: number }) {
  const cards = (count: number, x: number, y: number, color: ThingColor, faded = false) =>
    Array.from({ length: count }, (_, i) => (
      <rect key={i} x={x + (i % 3) * 32} y={y + Math.floor(i / 3) * 42} width={27} height={36} rx={4} className="scenery-line scenery-line-thin" fill={thingColors[color]} opacity={faded ? 0.55 : 1} />
    ))
  return (
    <Fit>
      <path className="scenery-line" d="M122 14 h188 v144 h-188 Z" fill="#fff8e7" />
      {cards(hit, 134, 34, 'green')}
      {cards(falseAlarm, 236 - (falseAlarm > 2 ? 4 : 0), 34, 'pink')}
      {cards(missed, 12, 34, 'green', true)}
      <Words x={60} y={208} size={34}>{missed}</Words>
      <Words x={178} y={208} size={34}>{hit}</Words>
      <Words x={270} y={208} size={34}>{falseAlarm}</Words>
      <Words x={60} y={232} size={21}>missed</Words>
      <Words x={178} y={232} size={21}>hit</Words>
      <Words x={270} y={232} size={21}>false</Words>
    </Fit>
  )
}
export const ShyFinder = () => <Found hit={1} falseAlarm={0} missed={3} />
export const EagerFinder = () => <Found hit={4} falseAlarm={2} missed={0} />
export const MiddleFinder = () => <Found hit={3} falseAlarm={1} missed={1} />
export const NoFinder = () => <Found hit={0} falseAlarm={0} missed={4} />

// ---- part 5: is the right page among the first ones ----

function TopPages({ k, hits }: { k: number; hits: boolean[] }) {
  return (
    <Fit>
      {[0, 1, 2].map((i) => (
        <g key={i} opacity={i < k ? 1 : 0.4}>
          <Note x={92} y={70 + i * 74} lines={[`page ${i + 1}`]} color={i < k ? 'teal' : 'cream'} scale={1.35} />
        </g>
      ))}
      {hits.map((ok, i) => <Check key={i} x={226 + (i % 2) * 58} y={62 + Math.floor(i / 2) * 58} ok={ok} size={1.4} />)}
      <Words x={255} y={208} size={42}>{`${hits.filter(Boolean).length} / 4`}</Words>
    </Fit>
  )
}
export const TopOne = () => <TopPages k={1} hits={[true, true, false, false]} />
export const TopTwo = () => <TopPages k={2} hits={[true, true, true, false]} />
export const TopAll = () => <TopPages k={3} hits={[true, true, true, true]} />

// ---- part 6: two versions, case by case ----

function Versions({ before, after }: { before: string; after: string }) {
  const row = (marks: string, y: number) => [...marks].map((mark, i) => <Check key={i} x={92 + i * 44} y={y} ok={mark === '+'} size={1.1} />)
  return (
    <Fit>
      <Words x={36} y={64} size={26}>v1</Words>
      <Words x={36} y={138} size={26}>v2</Words>
      {row(before, 56)}
      {row(after, 130)}
      {[...before].map((mark, i) => mark !== after[i] && <Arrow key={i} from={[92 + i * 44, 204]} to={[92 + i * 44, 164]} />)}
    </Fit>
  )
}
export const SameSum = () => (
  <>
    <Note x={96} y={150} lines={['v1', '4 / 6']} color="teal" scale={1.6} />
    <Note x={246} y={150} lines={['v2', '4 / 6']} color="yellow" scale={1.6} />
  </>
)
export const CaseByCase = () => <Versions before="+++-+-" after="+-++-+" />
export const ThreeRuns = () => (
  <Fit>
    {[7, 9, 8].map((right, i) => (
      <g key={i}>
        <path className="scenery-line" d={`M${40 + i * 92} 190 v${-right * 16} h64 v${right * 16} Z`} fill={thingColors.teal} />
        <Words x={72 + i * 92} y={226} size={30}>{right}</Words>
      </g>
    ))}
  </Fit>
)
