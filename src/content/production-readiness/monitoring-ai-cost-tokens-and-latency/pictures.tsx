import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'

// ---- the opening scene: a poem, and then its bill ----

export const PoemProps = ({ shot }: { shot: number }) => (
  <Note x={-28} y={492} lines={shot < 4 ? ['a poem', 'part 1 of 9'] : ['the bill', '9 parts']} color={shot < 4 ? 'cream' : 'pink'} scale={0.85} />
)

// ---- a card: a name on top, lines with a label and a value ----

type Row = [label: string, value: string, color?: ThingColor]
function Card({ name, rows, ok }: { name: string; rows: Row[]; ok?: boolean }) {
  return (
    <>
      <Box x={30} y={18} width={280} height={34} fill={thingColors.teal} />
      <Words x={170} y={41}>{name}</Words>
      {rows.map(([label, value, color], index) => (
        <g key={label}>
          <Box x={30} y={52 + index * 34} width={280} height={34} fill={color ? thingColors[color] : '#fff8e7'} />
          <Words x={110} y={75 + index * 34}>{label}</Words>
          <Words x={244} y={75 + index * 34}>{value}</Words>
        </g>
      ))}
      {ok !== undefined && <Sign x={170} y={230} scale={0.9} ok={ok} />}
    </>
  )
}

// part 1: what is known about a call
export const NothingKnown = () => <Card name="one call" rows={[['tokens', '?', 'pink'], ['time', '?', 'pink'], ['prompt', '?', 'pink']]} ok={false} />
export const CallCard = () => <Card name="one call" rows={[['tokens', '300 + 40', 'green'], ['time', '1200 ms', 'green'], ['prompt', 'v3', 'green']]} ok />
export const FailedCard = () => <Card name="one call" rows={[['result', 'timeout', 'pink'], ['time', '9000 ms', 'yellow'], ['prompt', 'v3', 'green']]} ok />
export const TwoTimes = () => (
  <>
    <Box x={36} y={70} width={40} height={60} fill={thingColors.yellow} />
    <Box x={76} y={70} width={228} height={60} fill={thingColors.green} />
    <Words x={190} y={106}>text, text, text…</Words>
    <Arrow from={[76, 188]} to={[76, 140]} />
    <Words x={92} y={212}>400 ms</Words>
    <Arrow from={[296, 188]} to={[296, 140]} />
    <Words x={272} y={212}>3000 ms</Words>
  </>
)

// part 2: what a call costs, in micromanat (a millionth of a manat)
function Cost({ input, output, total }: { input: number; output: number; total: string }) {
  const wide = (part: number) => Math.max(8, part / 60)
  return (
    <>
      <Words x={70} y={62}>input</Words>
      <Box x={112} y={36} width={wide(input)} height={40} fill={thingColors.teal} />
      <Words x={70} y={126}>output</Words>
      <Box x={112} y={100} width={wide(output)} height={40} fill={thingColors.orange} />
      <Words x={170} y={200} size={24}>{total}</Words>
    </>
  )
}
export const ShortCost = () => <Cost input={900} output={600} total="0.0015" />
export const LongAnswerCost = () => <Cost input={900} output={12000} total="0.0129" />
export const LongChatCost = () => <Cost input={9000} output={600} total="0.0096" />
export const ByFeature = () => <Card name="one day" rows={[['chat', '1.50'], ['menu text', '6.45', 'orange']]} />

// part 3: ten times, and where the numbers fall
const tenTimes = [800, 900, 900, 1000, 1000, 1000, 1100, 1100, 1200, 11000]
const height = (time: number) => (time > 2000 ? 170 : time / 26)
function Times({ mark, label, children }: { mark?: number[]; label: string; children?: ReactNode }) {
  return (
    <>
      {tenTimes.map((time, index) => (
        <Box key={index} x={34 + index * 27} y={190 - height(time)} width={22} height={height(time)} fill={mark?.includes(index) ? thingColors.orange : thingColors.teal} />
      ))}
      <Words x={170} y={224}>{label}</Words>
      {children}
    </>
  )
}
export const AverageLine = () => (
  <Times label="average 2000">
    <path className="scenery-line" d={`M30 ${190 - 2000 / 26} H270`} fill="none" stroke="#c22a1a" strokeDasharray="8 6" />
  </Times>
)
export const TwoPercentiles = () => <Times mark={[4, 9]} label="p50 1000, p95 11000" />
export const ThreeTimes = () => <Card name="3 calls" rows={[['p50', '1000'], ['p95', '4000', 'pink'], ['slowest', '4000', 'pink']]} ok={false} />

// part 4: the day's jar of money
function Budget({ full, color, words, ok }: { full: number; color: ThingColor; words: string; ok: boolean }) {
  const top = 200 - full * 1.5
  return (
    <>
      <Box x={60} y={top} width={90} height={full * 1.5} fill={thingColors[color]} />
      <path className="scenery-line" d="M60 34 V200 H150 V34" fill="none" />
      <path className="scenery-line" d="M46 50 H164" fill="none" stroke="#c22a1a" />
      <Words x={190} y={56}>100%</Words>
      <path className="scenery-line" d="M46 80 H164" fill="none" strokeDasharray="6 5" />
      <Words x={190} y={92}>80%</Words>
      <Words x={240} y={134}>{words}</Words>
      <Sign x={240} y={214} ok={ok} />
    </>
  )
}
export const OverBudget = () => <Budget full={108} color="pink" words="nobody knew" ok={false} />
export const AlertAt80 = () => <Budget full={80} color="yellow" words="tell a person" ok />
export const StopAtBudget = () => <Budget full={90} color="green" words="stop calling" ok />

// part 5: the span
export const SpanCard = () => <Card name="chat our-model" rows={[['input', '300', 'green'], ['output', '40', 'green'], ['the question', 'not here', 'green']]} ok />
export const SpanWithText = () => <Card name="chat our-model" rows={[['input', '300'], ['output', '40'], ['the question', '050 404', 'pink']]} ok={false} />
export const MetricNames = () => <Card name="metrics" rows={[['tokens', 'how many'], ['duration', 'seconds']]} ok />

// part 6: two versions side by side
type Version = [name: string, cost: string, right: string, color?: ThingColor]
function Versions({ rows, ok, first = 'cost' }: { rows: Version[]; ok: boolean; first?: string }) {
  return (
    <>
      <Words x={156} y={44}>{first}</Words>
      <Words x={262} y={44}>right</Words>
      {rows.map(([name, cost, right, color], index) => (
        <g key={name}>
          <Words x={64} y={88 + index * 60} size={24}>{name}</Words>
          <Box x={104} y={60 + index * 60} width={104} height={44} fill={thingColors[color ?? 'cream']} />
          <Words x={156} y={88 + index * 60}>{cost}</Words>
          <Box x={214} y={60 + index * 60} width={96} height={44} fill={thingColors[color ?? 'cream']} />
          <Words x={262} y={88 + index * 60}>{right}</Words>
        </g>
      ))}
      <Sign x={170} y={222} scale={0.9} ok={ok} />
    </>
  )
}
export const ShorterPrompt = () => <Versions rows={[['v3', '0.60', '90'], ['v4', '0.45', '91', 'green']]} ok />
export const SmallerModel = () => <Versions rows={[['v3', '0.60', '90'], ['mini', '0.30', '40', 'pink']]} ok={false} />
export const OtherQuestions = () => <Versions first="tokens" rows={[['mon', '3000', '?', 'pink'], ['tue', '300', '?', 'pink']]} ok={false} />
