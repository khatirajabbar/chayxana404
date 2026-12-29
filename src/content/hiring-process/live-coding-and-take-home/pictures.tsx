import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'
import { Bubble, Page, Tag } from '../drawing'

// ---- the opening scene: an answer without a question ----

const answers = [['done!'], ['answer:', '42'], ['of what?'], ['...'], ['question', 'first']]
export const AnswerProps = ({ shot }: { shot: number }) => (
  <Note x={60} y={490} scale={0.8} lines={answers[shot]} color={shot === 4 ? 'yellow' : 'cream'} />
)

// ---- part 1: what the task did not say ----

function Glasses({ names }: { names: string[] }) {
  return (
    <>
      {names.map((name, index) => (
        <g key={index}>
          <TeaGlass x={62 + index * 74} y={130} />
          <Words x={62 + index * 74} y={162} size={20}>{name}</Words>
        </g>
      ))}
    </>
  )
}
export const NoGlasses = () => (
  <>
    <Page name="orders" color="cream" lines={['(empty)']} />
    <Tag x={174} y={194} text="answer: none" color="yellow" width={210} />
  </>
)
export const SameNumber = () => (
  <>
    <Tag x={100} y={90} text="tea: 2" color="yellow" width={130} />
    <Tag x={248} y={90} text="cake: 2" color="pink" width={130} />
    <Words x={174} y={146} size={26}>who wins?</Words>
    <Tag x={174} y={210} text="the first one" color="green" width={210} />
  </>
)
export const ThreeSpellings = () => (
  <>
    <Glasses names={['Tea', 'tea', '“tea ”', 'TEA']} />
    <Tag x={174} y={224} text="one drink: tea" color="green" width={230} />
  </>
)

// ---- part 2: small steps ----

export const StepOne = () => (
  <>
    <Tag x={100} y={90} text="tea" color="yellow" width={110} />
    <Arrow from={[162, 72]} to={[206, 72]} />
    <Words x={250} y={84} size={40}>2</Words>
    <Words x={174} y={164} size={20}>one drink, one number</Words>
  </>
)

function Counts({ winner = false }: { winner?: boolean }) {
  return (
    <>
      {([['tea', 2, 'yellow'], ['cake', 1, 'pink']] as [string, number, ThingColor][]).map(([name, count, color], index) => (
        <g key={name}>
          <Words x={50} y={62 + index * 70} size={22} middle={false}>{name}</Words>
          <Box x={120} y={34 + index * 70} width={count * 72} height={42} fill={thingColors[color]} />
          <Words x={136} y={63 + index * 70} size={22} middle={false}>{String(count)}</Words>
        </g>
      ))}
      {winner && <Tag x={174} y={222} text="most ordered: tea" color="green" width={250} />}
    </>
  )
}
export const StepTwo = () => <Counts />
export const StepThree = () => <Counts winner />

// ---- part 3: tests ----

export const NormalCase = () => <Page name="test 1" color="green" marks={[true]} lines={['tea, cake, tea: tea']} />
export const EdgeCases = () => <Page name="test 2, 3, 4" color="green" marks={[true, true, true]} lines={['nothing: none', 'a tie: the first', '“ TEA ”: tea']} />
export const FoundBug = () => (
  <>
    <Page name="without ToLower" color="pink" marks={[false]} lines={['tea in 3 spellings']} />
    <Bubble x={174} y={182} text="cake won?!" color="yellow" />
  </>
)
export const GreenTests = () => <Page name="xUnit" color="green" marks={[true, true, true]} lines={['normal', 'empty', 'capital letters']} />

// ---- part 4: thinking aloud ----

export const Quiet = () => (
  <>
    <Bubble x={120} y={80} text="..." color="cream" />
    <Bubble x={226} y={150} text="is it still on?" color="pink" tail="right" />
  </>
)
export const Aloud = () => (
  <>
    <Bubble x={174} y={58} text="first i count" color="yellow" />
    <Bubble x={174} y={124} text="then i compare" color="yellow" />
    <Bubble x={174} y={190} text="now i test empty" color="green" />
  </>
)
export const Stuck = () => <Page name="i am stuck" color="orange" marks={[true, true, true]} lines={['what i expected', 'what i got', 'what i try next']} />

// ---- part 5: a task for home ----

function Clock({ hand, color }: { hand: [number, number]; color: ThingColor }) {
  return (
    <>
      <circle className="scenery-line" cx={92} cy={96} r={56} fill={thingColors[color]} />
      <path className="scenery-line" d={`M92 96 V56 M92 96 L${hand[0]} ${hand[1]}`} fill="none" />
    </>
  )
}
export const FourHours = () => (
  <>
    <Clock hand={[116, 110]} color="green" />
    <Words x={164} y={72} size={20} middle={false}>4 hours:</Words>
    <Words x={164} y={102} size={20} middle={false}>core, tests,</Words>
    <Words x={164} y={132} size={20} middle={false}>README</Words>
    <Tag x={174} y={220} text="sent on time" color="yellow" width={220} />
  </>
)
export const NoEnd = () => (
  <>
    <Clock hand={[64, 110]} color="pink" />
    <Words x={164} y={72} size={20} middle={false}>4 days:</Words>
    <Words x={164} y={102} size={20} middle={false}>login, map,</Words>
    <Words x={164} y={132} size={20} middle={false}>dark mode</Words>
    <Tag x={174} y={220} text="core not done" color="pink" width={220} />
  </>
)
export const StrangeRepo = () => (
  <>
    <Page name="unknown project" color="red" lines={['install and run it', 'now, quickly!']} />
    <Tag x={174} y={196} text="don’t open, don’t run" color="yellow" width={280} />
  </>
)

// ---- part 6: the rules for AI ----

export const NotAllowed = () => (
  <>
    <Tag x={174} y={72} text="AI: not allowed" color="pink" width={250} />
    <Page y={92} name="so" color="cream" marks={[true, true]} lines={['switch it off', 'ask about the docs']} />
  </>
)
export const AllowedNoted = () => (
  <>
    <Tag x={174} y={72} text="AI: allowed" color="green" width={250} />
    <Page y={92} name="so" color="cream" marks={[true, true]} lines={['write down where', 'explain every line']} />
  </>
)
export const AiExpected = () => (
  <>
    <Tag x={174} y={72} text="AI: please use it" color="teal" width={250} />
    <Page y={92} name="so" color="cream" marks={[true, true]} lines={['i say what i check', 'i reject bad code']} />
  </>
)
export const NobodySaid = () => (
  <>
    <Tag x={174} y={72} text="AI: ???" color="orange" width={250} />
    <Bubble x={174} y={150} text="may i use it?" color="yellow" />
    <Sign x={174} y={234} ok />
  </>
)
