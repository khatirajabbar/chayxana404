import { Arrow, Jar, Note, Plate, Sign } from '../../../scenery/props'
import { thingColors } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'
import { Door, List, Shout } from '../drawing'

// ---- the opening scene: the list of wishes grows ----

const wishes = ['1', '12', '25', '40', '40']
export const WishProps = ({ shot }: { shot: number }) => (
  <Note x={60} y={490} lines={[wishes[shot]]} color={shot < 3 ? 'cream' : 'pink'} scale={1.2} />
)

// ---- part 1: who has which problem? ----

export const Nobody = () => (
  <>
    <Door x={90} y={236} />
    <Words x={228} y={130} size={64}>?</Words>
    <Sign x={228} y={230} ok={false} />
  </>
)
export const Everybody = () => (
  <>
    <List name="users" color="pink" lines={['everybody', 'everywhere', 'for everything']} />
    <Sign x={286} y={236} ok={false} />
  </>
)
export const AtTheDoor = () => (
  <>
    <Door x={82} y={236} />
    <Shout x={228} y={70} text="nuts?" />
    <Shout x={238} y={134} text="a table at 19?" color="yellow" />
    <Shout x={222} y={198} text="caffeine?" />
  </>
)

// ---- part 2: a rule, a word or a meaning? ----

export const OpenHours = () => (
  <>
    <Box x={34} y={96} width={64} height={52} fill="#fff8e7" />
    <Box x={98} y={96} width={152} height={52} fill={thingColors.green} />
    <Box x={250} y={96} width={64} height={52} fill="#fff8e7" />
    <Words x={174} y={129} size={22}>open</Words>
    <Words x={98} y={178} size={24}>10</Words>
    <Words x={250} y={178} size={24}>22</Words>
  </>
)
export const LettersOnly = () => (
  <>
    <Shout x={170} y={52} text="nuts" color="yellow" />
    <Note x={94} y={150} lines={['apple cake', 'walnuts']} color="green" />
    <Note x={250} y={150} lines={['quince jam', 'no nuts']} color="pink" />
    <Sign x={94} y={222} ok />
    <Sign x={250} y={222} ok={false} />
  </>
)
export const OtherWords = () => (
  <>
    <Shout x={170} y={58} text="awake" color="yellow" />
    <Words x={170} y={118} size={40}>≠</Words>
    <Note x={170} y={214} lines={['mint tea', 'no caffeine']} color="teal" scale={1.25} />
  </>
)

// ---- part 3: what goes into the first version? ----

export const FortyWishes = () => (
  <>
    <Note x={150} y={232} lines={['drone', 'points', 'payment', 'map', 'voice']} color="pink" scale={1.2} />
    <Words x={262} y={140} size={46}>40</Words>
  </>
)
export const HalfOfAll = () => (
  <>
    {['menu', 'ask', 'book', 'map'].map((name, index) => (
      <g key={name}>
        <Words x={38} y={52 + index * 54} size={20} middle={false}>{name}</Words>
        <Box x={104} y={30 + index * 54} width={200} height={32} fill="#fff8e7" />
        <Box x={104} y={30 + index * 54} width={100} height={32} fill={thingColors.pink} />
      </g>
    ))}
  </>
)
export const OnePath = () => (
  <>
    {['menu', 'ask', 'book', 'tonight'].map((name, index) => (
      <Note key={name} x={90 + (index % 2) * 160} y={94 + Math.floor(index / 2) * 104} lines={[name]} color="green" scale={1.25} />
    ))}
    <Arrow from={[142, 68]} to={[204, 68]} />
    <Arrow from={[206, 102]} to={[142, 138]} />
    <Arrow from={[142, 172]} to={[174, 172]} />
  </>
)
export const LaterJar = () => (
  <>
    <Jar x={98} y={232} name="now" value="4" color="green" scale={1.5} />
    <Jar x={244} y={232} name="later" value="36" color="yellow" scale={1.5} />
  </>
)

// ---- part 4: the pitch ----

export const ToolPile = () => (
  <>
    <Note x={170} y={196} lines={['ASP.NET Core', 'EF Core', 'Docker', 'RAG']} color="blue" scale={1.25} />
    <Words x={170} y={232} size={30}>?</Words>
  </>
)
export const TooBig = () => (
  <>
    <Shout x={170} y={96} text="for the whole world" color="pink" />
    <Plate x={170} y={214} scale={1.5}>0</Plate>
  </>
)
export const FourPieces = () => <List name="pitch" color="green" lines={['who', 'problem', 'what it does', 'why AI']} marks={[true, true, true, true]} />
