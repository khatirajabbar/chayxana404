import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'

// ---- the opening scene: the diary of the night ----

export const DiaryProps = ({ shot }: { shot: number }) => (
  <Note x={-62} y={492} lines={shot < 4 ? ['something', 'happened'] : ['the pot?', '???']} color={shot < 4 ? 'cream' : 'pink'} scale={0.85} />
)

// ---- a list of lines: the log ----

type Line = [text: string, color?: ThingColor]
function Log({ name, lines, ok, children }: { name: string; lines: Line[]; ok?: boolean; children?: ReactNode }) {
  return (
    <>
      <Box x={30} y={18} width={280} height={34} fill={thingColors.teal} />
      <Words x={170} y={41}>{name}</Words>
      {lines.map(([text, color], index) => (
        <g key={index}>
          <Box x={30} y={52 + index * 34} width={280} height={34} fill={color ? thingColors[color] : '#fff8e7'} />
          <Words x={170} y={75 + index * 34}>{text}</Words>
        </g>
      ))}
      {ok !== undefined && <Sign x={170} y={lines.length > 3 ? 238 : 230} scale={lines.length > 3 ? 0.75 : 0.9} ok={ok} />}
      {children}
    </>
  )
}

// part 1: which levels were written
export const FromInformation = () => <Log name="from Information" lines={[['Information', 'green'], ['Warning', 'yellow'], ['Error', 'pink']]} />
export const FromWarning = () => <Log name="from Warning" lines={[['Warning', 'yellow'], ['Error', 'pink']]} />
export const OneCategory = () => <Log name="Kitchen: from Debug" lines={[['Kitchen: Debug', 'blue'], ['Kitchen: Information', 'green'], ['Bank: Information', 'green']]} />

// part 2: named values, or only a sentence
export const NamedValues = () => <Log name="table 4 paid 8 manat" lines={[['Table: 4', 'green'], ['Manat: 8', 'green']]} ok />
export const OnlyText = () => <Log name="table 4 paid 8 manat" lines={[['Table: ?'], ['Manat: ?']]} ok={false} />
export const FoundByTable = () => <Log name="Table = 4" lines={[['table 4 paid 8 manat', 'green'], ['table 5 paid 4 manat'], ['table 4 wants the bill', 'green']]} ok />
export const SwappedValues = () => <Log name="table 8 paid 4 manat" lines={[['Table: 8', 'pink'], ['Manat: 4', 'pink']]} ok={false} />

// part 3: what lands in the log
export const WholeOrder = () => <Log name="log" lines={[['Id: 7'], ['Phone: 050 404', 'pink'], ['Card: 4040 4040', 'pink']]} ok={false} />
export const OnlyNumber = () => <Log name="log" lines={[['Id: 7', 'green'], ['Manat: 8', 'green']]} ok />
export const WholeQuestion = () => <Log name="log" lines={[['i am leyla,', 'pink'], ['i have a nut allergy,', 'pink'], ['call 050 404', 'pink']]} ok={false} />
export const OnlyLength = () => <Log name="log" lines={[['question 12', 'green'], ['characters: 46', 'green']]} ok />

// part 4: whose line is it?
export const WhoseLine = () => <Log name="Kitchen" lines={[['tea is ready'], ['tea is ready'], ['the oven broke', 'pink'], ['cake is ready']]} ok={false} />
export const OrderOnEachLine = () => <Log name="Kitchen" lines={[['7: tea is ready', 'yellow'], ['8: tea is ready', 'blue'], ['8: the oven broke', 'blue'], ['7: cake is ready', 'yellow']]} ok />
export const SameTrace = () => (
  <>
    <Box x={30} y={30} width={104} height={64} fill={thingColors.orange} />
    <Words x={82} y={68}>/order</Words>
    <Arrow from={[140, 62]} to={[200, 62]} />
    <Box x={206} y={30} width={104} height={64} fill={thingColors.teal} />
    <Words x={258} y={68}>/bake</Words>
    <Words x={82} y={126}>TraceId</Words>
    <Words x={170} y={128} size={26}>=</Words>
    <Words x={258} y={126}>TraceId</Words>
    <Sign x={170} y={208} ok />
  </>
)

// ---- parts 5 and 6: the two questions, and what the platform does ----

type Answer = [address: string, code: string]
function Health({ database, answers, then, ok }: { database: boolean; answers: Answer[]; then: string; ok: boolean }) {
  return (
    <>
      {answers.map(([address, code], index) => (
        <g key={address}>
          <Words x={74} y={52 + index * 56}>{address}</Words>
          <Box x={122} y={24 + index * 56} width={70} height={42} fill={thingColors[code === '200' ? 'green' : 'pink']} />
          <Words x={157} y={53 + index * 56} size={22}>{code}</Words>
        </g>
      ))}
      <Box x={212} y={24} width={104} height={58} fill={database ? thingColors.blue : 'none'} dashed={!database} />
      <Words x={264} y={59}>database</Words>
      <Words x={134} y={172}>{then}</Words>
      <Sign x={280} y={186} ok={ok} />
    </>
  )
}
export const AliveAlone = () => <Health database={false} answers={[['/live', '200']]} then="keep it running" ok />
export const LiveAsksDatabase = () => <Health database={false} answers={[['/live', '503']]} then="restart!" ok={false} />
export const RestartRound = () => (
  <>
    {['a', 'b', 'c'].map((site, index) => (
      <g key={site}>
        <Box x={34 + index * 96} y={26} width={80} height={60} fill={thingColors.pink} />
        <Words x={74 + index * 96} y={64} size={26}>{site}</Words>
        <Words x={74 + index * 96} y={118}>restart</Words>
        <Words x={74 + index * 96} y={146}>restart</Words>
      </g>
    ))}
    <Sign x={170} y={216} ok={false} />
  </>
)
export const NotReady = () => <Health database={false} answers={[['/live', '200'], ['/ready', '503']]} then="no new guests" ok />
export const ReadyAgain = () => <Health database answers={[['/live', '200'], ['/ready', '200']]} then="guests, come in" ok />
export const TooTalkative = () => <Log name="GET /ready" lines={[['database: no answer', 'pink'], ['from db-404:5432', 'pink']]} ok={false} />
