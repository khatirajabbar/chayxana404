import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'
import { Bubble, Page, Tag } from '../drawing'

const table = 236

// ---- the opening scene: how many projects are left? ----

const left = [['10 projects'], ['works: ?'], ['10 names'], ['2 projects'], ['1 to finish']]
export const ProjectProps = ({ shot }: { shot: number }) => (
  <Note x={60} y={490} scale={0.8} lines={left[shot]} color={shot === 4 ? 'yellow' : 'cream'} />
)

// ---- part 1: how much of every project is done? ----

function Project({ x, y, done }: { x: number; y: number; done: number }) {
  return (
    <>
      <Box x={x} y={y} width={60} height={60} fill="#fff8e7" />
      <Box x={x} y={y + 60 - done * 60} width={60} height={done * 60} fill={done === 1 ? thingColors.green : thingColors.orange} />
    </>
  )
}
export const TenStarted = () => (
  <>
    {[0.2, 0.1, 0.4, 0.1, 0.3, 0.1, 0.2, 0.5, 0.1, 0.3].map((done, index) => (
      <Project key={index} x={36 + (index % 4) * 72} y={16 + Math.floor(index / 4) * 74} done={done} />
    ))}
  </>
)
export const CopiedOnes = () => (
  <>
    <Page name="same video, same code" color="pink" lines={['todo app', 'weather app', 'calculator']} />
    <Sign x={284} y={236} ok={false} />
  </>
)
export const TwoWhole = () => (
  <>
    <Page name="tea-orders" color="green" marks={[true, true, true, true]} lines={['one job, to the end', 'README', 'tests', 'runs elsewhere too']} />
  </>
)

// ---- part 2: a stranger and the README ----

export const EmptyReadme = () => (
  <>
    <Page name="README.md" color="pink" lines={['tea-bill']} />
    <Bubble x={150} y={168} text="menu.txt is missing" color="pink" />
    <Sign x={284} y={table} ok={false} />
  </>
)
export const GoodReadme = () => <Page name="README.md" color="green" marks={[true, true, true, true]} lines={['what it does', 'what it needs', 'how to run it', 'what is missing']} />
export const SixManat = () => (
  <>
    <Tag x={174} y={62} text="git clone" color="teal" width={200} />
    <Arrow from={[174, 68]} to={[174, 92]} />
    <Tag x={174} y={138} text="dotnet run" color="teal" width={200} />
    <Arrow from={[174, 144]} to={[174, 168]} />
    <Tag x={174} y={214} text="6 manat" color="yellow" width={200} />
  </>
)

// ---- part 3: commits on a string ----

function Commits({ messages, color }: { messages: string[]; color: 'green' | 'pink' }) {
  return (
    <>
      <path className="scenery-line" d={`M50 30 V${30 + (messages.length - 1) * 42 + 4}`} fill="none" />
      {messages.map((message, index) => (
        <g key={message}>
          <circle className="scenery-line" cx={50} cy={32 + index * 42} r={10} fill={thingColors[color]} />
          <Words x={76} y={39 + index * 42} size={19} middle={false}>{message}</Words>
        </g>
      ))}
    </>
  )
}
export const OneCommit = () => <Commits messages={['final']} color="pink" />
export const Nameless = () => <Commits messages={['fix fix', 'fix 2', 'fix', 'asdf', 'start']} color="pink" />
export const ClearSteps = () => <Commits messages={['how to run it', 'fix for 0 glasses', 'test 0 glasses', 'save orders', 'menu page']} color="green" />

// ---- part 4: who did what? ----

export const Silence = () => (
  <>
    <Page name="README.md" color="cream" lines={['made by nərgiz']} />
    <Bubble x={176} y={174} text="and this line? why?" color="pink" tail="right" />
  </>
)
export const TwoLists = () => (
  <>
    <Page name="AI" color="teal" width={138} lines={['forms', '3 tests']} />
    <Page x={180} name="i" color="yellow" width={138} lines={['design', 'the bill']} />
    <Page y={142} name="checked by me" color="green" lines={['ran, read, tested']} />
  </>
)
export const TeamPart = () => (
  <>
    {['menu', 'orders', 'design'].map((part, index) => (
      <Tag key={part} x={80 + index * 94} y={86} text={part} color={part === 'orders' ? 'yellow' : 'cream'} width={86} />
    ))}
    <Arrow from={[174, 158]} to={[174, 98]} />
    <Words x={174} y={186} size={20}>my part</Words>
  </>
)

// ---- part 5: what stays in the history ----

export const StillThere = () => (
  <>
    <Words x={46} y={44} size={20} middle={false}>today</Words>
    <Tag x={226} y={56} text="no key" color="green" width={160} />
    <Words x={46} y={122} size={20} middle={false}>before</Words>
    <Tag x={226} y={134} text="tea-7431" color="red" width={160} />
    <Words x={174} y={200} size={19}>everybody can open both</Words>
  </>
)
export const RevokeFirst = () => (
  <>
    <Tag x={174} y={66} text="1. revoke the key" color="red" width={250} />
    <Tag x={174} y={138} text="2. make a new one" color="yellow" width={250} />
    <Tag x={174} y={210} text="3. keep it out of Git" color="green" width={270} />
  </>
)
export const NotYours = () => (
  <Page name="not public" color="red" marks={[false, false, false, false]} lines={['code from work', 'guests’ phones', 'a friend’s homework', 'keys, passwords']} />
)

// ---- part 6: the line under your name ----

export const BigTitle = () => (
  <>
    <Page name="noxud" color="pink" lines={['AI visionary', 'future leader']} />
    <Bubble x={170} y={196} text="but what can you do?" color="cream" tail="right" />
  </>
)
export const ClearTitle = () => (
  <>
    <Page name="nərgiz" color="green" lines={['junior .NET developer', 'C#, SQL, RAG']} />
    <Tag x={174} y={196} text="tea-orders + README" color="teal" width={240} />
  </>
)
export const ShortMessage = () => <Page name="message" color="teal" marks={[true, true, true, true]} lines={['who i am', 'why you', 'one question', 'short']} />
export const StrangeOffer = () => (
  <>
    <Bubble x={176} y={62} text="you got the job!" color="yellow" />
    <Bubble x={176} y={130} text="first pay a fee" color="pink" />
    <Sign x={176} y={214} ok={false} />
  </>
)
