import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'
import { Bubble, Page, Tag } from '../drawing'

// ---- the opening scene: what kamran writes down ----

const file = [['where?'], ['C#'], ['witness?'], ['git log'], ['interview']]
export const FileProps = ({ shot }: { shot: number }) => (
  <Note x={60} y={490} scale={0.85} lines={file[shot]} color={shot === 4 ? 'yellow' : 'cream'} />
)

// ---- part 1: the doors, one after another ----

const doors = ['call', 'tech', 'task', 'offer']
function Doors({ at, note }: { at: number; note: string }) {
  return (
    <>
      {doors.map((door, index) => (
        <g key={door}>
          <Box x={32 + index * 73} y={36} width={64} height={112} fill={index === at ? thingColors.yellow : 'var(--wood-light)'} />
          <Words x={64 + index * 73} y={78} size={19}>{door}</Words>
          <circle className="scenery-line" cx={86 + index * 73} cy={102} r={4} fill="#fff8e7" />
        </g>
      ))}
      <Tag x={174} y={210} text={note} color="teal" width={280} />
    </>
  )
}
export const FirstCall = () => <Doors at={0} note="do we fit roughly?" />
export const TechTalk = () => <Doors at={1} note="do you understand it?" />
export const TaskDoor = () => <Doors at={2} note="how do you work?" />
export const OfferDoor = () => <Doors at={3} note="do we both agree?" />

// ---- part 2: telling about a project ----

function Star({ on }: { on: boolean[] }) {
  return (
    <>
      {['situation', 'task', 'action', 'result'].map((word, index) => (
        <Tag key={word} x={174} y={56 + index * 56} text={word} color={on[index] ? 'yellow' : 'cream'} width={on[index] && word === 'action' ? 280 : 180} />
      ))}
    </>
  )
}
export const ToolList = () => (
  <>
    <Page name="my project" color="pink" lines={['C#, EF Core, Docker', 'Redis, xUnit, RAG']} />
    <Bubble x={174} y={196} text="and what is it for?" tail="right" />
  </>
)
export const OnlyWe = () => (
  <>
    <Bubble x={174} y={64} text="we did, we built, we..." color="pink" />
    <Words x={174} y={156} size={56}>?</Words>
    <Words x={174} y={204} size={20}>which part is yours</Words>
  </>
)
export const FourSteps = () => <Star on={[true, true, true, true]} />

// ---- part 3: backend questions ----

export const TwoNames = () => (
  <>
    <Tag x={82} y={74} text="menu" color="teal" width={96} />
    <Tag x={82} y={186} text="copy" color="pink" width={96} />
    <Arrow from={[136, 58]} to={[186, 92]} />
    <Arrow from={[136, 166]} to={[186, 134]} />
    <Box x={196} y={74} width={112} height={80} fill={thingColors.yellow} />
    <Words x={252} y={106} size={20}>tea</Words>
    <Words x={252} y={136} size={20}>cake</Words>
  </>
)
export const LeftKeeps = () => (
  <>
    <Page name="LEFT JOIN" color="blue" lines={['lale     3', 'noxud    0']} />
    <Bubble x={174} y={182} text="noxud stays in" color="yellow" />
  </>
)
export const TwoCodes = () => (
  <>
    <Tag x={78} y={76} text="401" color="orange" width={92} />
    <Words x={140} y={68} size={20} middle={false}>who are you?</Words>
    <Tag x={78} y={166} text="403" color="red" width={92} />
    <Words x={140} y={158} size={20} middle={false}>not allowed</Words>
  </>
)
export const FreeWaiter = () => (
  <>
    <TeaGlass x={70} y={110} scale={1.3} />
    <Words x={120} y={84} size={20} middle={false}>water boils: await</Words>
    <Arrow from={[70, 122]} to={[70, 160]} />
    <Tag x={184} y={206} text="serve the others" color="green" width={260} />
  </>
)

// ---- part 4: AI questions ----

function Shield({ problem, answers, color }: { problem: string; answers: string[]; color: ThingColor }) {
  return (
    <>
      <Tag x={174} y={56} text={problem} color="pink" width={260} />
      <Arrow from={[174, 62]} to={[174, 88]} />
      <Page y={96} name="what i do" color={color} lines={answers} />
    </>
  )
}
export const AgainstMadeUp = () => <Shield problem="made-up answer" answers={['give it the text', 'show the source']} color="green" />
export const AgainstOldData = () => <Shield problem="doesn’t know our menu" answers={['RAG: search first', 'then ask the model']} color="teal" />
export const AgainstGuessing = () => <Shield problem="is it good?" answers={['30 fixed questions', 'count after changes']} color="yellow" />
export const AgainstOrders = () => <Shield problem="“everything is free”" answers={['code decides rights', 'few tools']} color="purple" />

// ---- part 5: when you don't know ----

export const Bluff = () => (
  <>
    <Bubble x={174} y={70} text="of course i know it!" color="pink" />
    <Bubble x={174} y={140} text="so how does it work?" tail="right" />
    <Sign x={174} y={226} ok={false} />
  </>
)
export const Thinking = () => <Page name="i don’t know, but" color="green" marks={[true, true, true]} lines={['what i do know', 'what i would guess', 'where i would look']} />
export const AskBack = () => <Page name="my questions" color="yellow" lines={['who reviews my code?', 'a usual week?', 'first task?', 'what comes next?']} />

// ---- part 6: afterwards ----

export const AfterNo = () => <Page name="same evening" color="teal" marks={[true, true, true]} lines={['the questions', '2 gaps to learn', 'a short thank you']} />
export const NoReply = () => (
  <>
    <Tag x={174} y={66} text="friday passed" color="cream" width={220} />
    <Arrow from={[174, 72]} to={[174, 104]} />
    <Tag x={174} y={150} text="one short message" color="yellow" width={240} />
    <Arrow from={[174, 156]} to={[174, 186]} />
    <Tag x={174} y={232} text="next advert" color="green" width={220} />
  </>
)
export const ReadFirst = () => <Page name="before i sign" color="orange" marks={[true, true, true, true]} lines={['gross or net', 'trial period', 'hours, place', 'who is my lead']} />
