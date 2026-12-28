import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../drawing'

// ---- the opening scene: the tea goes first, the ticket is asked for afterwards ----

export const TicketProps = ({ shot }: { shot: number }) => (
  <>
    {shot <= 1 && <TeaGlass x={-62} y={492} scale={0.95} />}
    {shot >= 2 && <Note x={62} y={492} lines={['ticket ?']} color="pink" scale={0.95} />}
  </>
)

// ---- a row of posts: the request goes through them from left to right, and the response comes back ----

type Post = { name: string; color: ThingColor }

function Posts({ posts, children }: { posts: Post[]; children?: ReactNode }) {
  const width = 292 / posts.length
  return (
    <>
      {posts.map(({ name, color }, index) => (
        <g key={name}>
          <Box x={24 + index * width} y={24} width={width - 10} height={196} fill="#fff8e7" />
          <Box x={24 + index * width} y={24} width={width - 10} height={38} fill={thingColors[color]} />
          <Words x={19 + (index + 0.5) * width} y={49}>{name}</Words>
        </g>
      ))}
      {children}
    </>
  )
}
const kamran: Post = { name: 'kamran', color: 'orange' }
const samo: Post = { name: 'samo', color: 'yellow' }
const endpoint: Post = { name: '/tea', color: 'green' }
const guard: Post = { name: 'guard', color: 'orange' }
const counter: Post = { name: 'counter', color: 'teal' }

// ---- part 1: in, and out again ----

export const InAndOut = () => (
  <Posts posts={[kamran, endpoint]}>
    <Arrow from={[40, 104]} to={[210, 104]} />
    <TeaGlass x={264} y={166} scale={0.9} />
    <Arrow from={[294, 190]} to={[40, 190]} />
  </Posts>
)
export const TwoLayers = () => (
  <Posts posts={[kamran, samo, endpoint]}>
    <Arrow from={[36, 104]} to={[232, 104]} />
    <TeaGlass x={268} y={166} scale={0.8} />
    <Arrow from={[300, 190]} to={[36, 190]} />
  </Posts>
)
export const SeesTheStatus = () => (
  <Posts posts={[{ name: 'middleware', color: 'orange' }, { name: 'endpoint', color: 'green' }]}>
    <Words x={92} y={112} size={26}>200</Words>
    <Arrow from={[212, 104]} to={[122, 104]} />
    <Words x={238} y={112}>/tea</Words>
    <Words x={92} y={176} size={26}>404</Words>
    <Arrow from={[212, 168]} to={[122, 168]} />
    <Words x={238} y={176}>?</Words>
  </Posts>
)

// ---- part 2: go on, or turn back ----

export const JustPassing = () => (
  <Posts posts={[counter, endpoint]}>
    <Arrow from={[40, 112]} to={[210, 112]} />
    <Arrow from={[40, 172]} to={[210, 172]} />
    <TeaGlass x={260} y={180} scale={1.1} />
  </Posts>
)
export const TurnsBack = () => (
  <Posts posts={[guard, endpoint]}>
    <path className="scenery-line" d="M40 96 H128 V122 H50" fill="none" />
    <path className="scenery-line" d="M60 114 L48 122 L60 130" fill="none" />
    <Words x={92} y={150}>403</Words>
    <Arrow from={[40, 184]} to={[210, 184]} />
    <Words x={92} y={210}>ticket=7</Words>
    <TeaGlass x={260} y={204} scale={1} />
  </Posts>
)
export const WeAreClosed = () => (
  <Posts posts={[{ name: 'app.Run(…)', color: 'pink' }, endpoint]}>
    <Words x={92} y={112}>we are</Words>
    <Words x={92} y={138}>closed</Words>
    <Sign x={92} y={208} ok={false} />
    <Words x={238} y={150} size={40}>…</Words>
  </Posts>
)

// ---- part 3: who stands first ----

export const CounterFirst = () => (
  <Posts posts={[counter, guard, endpoint]}>
    <Words x={67} y={128} size={30}>2</Words>
    <Arrow from={[36, 154]} to={[128, 154]} />
    <Sign x={165} y={150} scale={0.8} ok={false} />
    <Arrow from={[36, 190]} to={[232, 190]} />
  </Posts>
)
export const GuardFirst = () => (
  <Posts posts={[guard, counter, endpoint]}>
    <Sign x={67} y={130} scale={0.8} ok={false} />
    <Words x={165} y={128} size={30}>1</Words>
    <Arrow from={[36, 190]} to={[232, 190]} />
  </Posts>
)
export const FileSlipsOut = () => (
  <Posts posts={[{ name: 'files', color: 'pink' }, guard, endpoint]}>
    <Words x={67} y={100}>menu</Words>
    <Words x={67} y={124}>.txt</Words>
    <Sign x={67} y={196} scale={0.9} ok />
    <Words x={165} y={130} size={36}>?</Words>
  </Posts>
)

// ---- part 4: ready-made ones ----

function ReadyMade({ name, color, children }: Post & { children: ReactNode }) {
  return (
    <>
      <Box x={20} y={24} width={300} height={196} fill="#fff8e7" />
      <Box x={20} y={24} width={300} height={38} fill={thingColors[color]} />
      <Words x={170} y={49}>{name}</Words>
      {children}
    </>
  )
}
export const CatchesTheFall = () => (
  <ReadyMade name="UseExceptionHandler" color="orange">
    <Words x={170} y={98}>FormatException</Words>
    <Arrow from={[170, 110]} to={[170, 144]} />
    <Words x={170} y={176}>500</Words>
    <Words x={170} y={202}>sorry, …</Words>
  </ReadyMade>
)
export const OtherDoor = () => (
  <ReadyMade name="UseHttpsRedirection" color="teal">
    <Words x={170} y={104} size={22}>http://</Words>
    <Arrow from={[170, 116]} to={[170, 158]} />
    <Words x={222} y={144}>307</Words>
    <Words x={170} y={194} size={22}>https://</Words>
  </ReadyMade>
)
export const WordsForTheCode = () => (
  <ReadyMade name="UseStatusCodePages" color="yellow">
    <Words x={170} y={116} size={34}>404</Words>
    <Arrow from={[170, 126]} to={[170, 160]} />
    <Words x={170} y={194}>404; Not Found</Words>
  </ReadyMade>
)

// ---- part 5: a class of its own ----

export const BellClass = () => (
  <>
    <Box x={24} y={20} width={292} height={204} fill="#fff8e7" />
    <Box x={24} y={20} width={292} height={38} fill={thingColors.purple} />
    <Words x={170} y={45}>class Bell</Words>
    <Box x={44} y={76} width={252} height={58} fill={thingColors.yellow} />
    <Words x={170} y={100}>Bell(…)</Words>
    <Words x={170} y={124}>1 ×</Words>
    <Box x={44} y={148} width={252} height={58} fill={thingColors.teal} />
    <Words x={170} y={172}>InvokeAsync(…)</Words>
    <Words x={170} y={196}>request, request, …</Words>
  </>
)
function CounterClass({ inConstructor }: { inConstructor: boolean }) {
  return (
    <>
      <Box x={24} y={20} width={292} height={204} fill="#fff8e7" />
      <Box x={44} y={36} width={252} height={78} fill={inConstructor ? thingColors.pink : '#fff8e7'} />
      <Words x={170} y={62}>Counter(…)</Words>
      {inConstructor && <Words x={170} y={98}>Bill: 1, 2, 3 …</Words>}
      <Box x={44} y={130} width={252} height={78} fill={inConstructor ? '#fff8e7' : thingColors.green} />
      <Words x={170} y={156}>InvokeAsync(…)</Words>
      {!inConstructor && <Words x={170} y={192}>Bill: 1 · Bill: 1</Words>}
    </>
  )
}
export const BillInConstructor = () => <CounterClass inConstructor />
export const BillPerRequest = () => <CounterClass inConstructor={false} />
