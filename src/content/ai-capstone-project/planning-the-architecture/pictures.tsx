import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'
import { List } from '../drawing'

// ---- the opening scene: a house without a plan ----

const signs = [['new room'], ['door: ?'], ['door: ?'], ['tea: roof'], ['tea: roof']]
export const RoomProps = ({ shot }: { shot: number }) => <Note x={66} y={490} lines={signs[shot]} color={shot < 1 ? 'cream' : 'pink'} />

// A stop on the way of a request.
const Stop = ({ x, y, name, color, width = 104 }: { x: number; y: number; name: string; color: ThingColor | 'none'; width?: number }) => (
  <>
    <Box x={x - width / 2} y={y - 20} width={width} height={40} fill={color === 'none' ? '#fff8e7' : thingColors[color]} dashed={color === 'none'} />
    <Words x={x} y={y + 6} size={19}>{name}</Words>
  </>
)

// ---- part 1: the way of a request ----

export const MenuWay = () => (
  <>
    <Stop x={170} y={40} name="page" color="cream" />
    <Arrow from={[170, 64]} to={[170, 92]} />
    <Stop x={170} y={116} name="Endpoints" color="yellow" width={124} />
    <Arrow from={[170, 140]} to={[170, 168]} />
    <Stop x={170} y={192} name="Data" color="green" />
  </>
)
export const BookingWay = () => (
  <>
    <Stop x={88} y={50} name="page" color="cream" />
    <Arrow from={[88, 74]} to={[88, 108]} />
    <Stop x={88} y={132} name="Endpoints" color="yellow" width={120} />
    <Arrow from={[152, 118]} to={[200, 82]} />
    <Stop x={256} y={66} name="Core" color="teal" />
    <Arrow from={[152, 146]} to={[200, 184]} />
    <Stop x={256} y={198} name="Data" color="green" />
  </>
)
export const AskWay = () => (
  <>
    <Stop x={88} y={36} name="page" color="cream" />
    <Arrow from={[88, 60]} to={[88, 90]} />
    <Stop x={88} y={114} name="Endpoints" color="yellow" width={120} />
    <Arrow from={[132, 170]} to={[206, 134]} />
    <Stop x={256} y={114} name="Data" color="green" />
    <Arrow from={[88, 138]} to={[88, 168]} />
    <Stop x={88} y={192} name="Ai" color="purple" />
    <Arrow from={[146, 192]} to={[190, 192]} />
    <Stop x={256} y={192} name="AI API" color="none" width={116} />
  </>
)

// ---- part 2: who knows whom ----

export const OneFile = () => (
  <>
    <Box x={78} y={24} width={184} height={204} fill="#fff8e7" />
    <Words x={170} y={54} size={20}>Program.cs</Words>
    {['door', 'rules', 'SQL', 'AI', 'door', 'rules'].map((name, index) => (
      <g key={index}>
        <Box x={96} y={68 + index * 25} width={148} height={22} fill={thingColors[(['yellow', 'teal', 'green', 'purple'] as const)[index % 4]]} />
        <Words x={170} y={85 + index * 25} size={17}>{name}</Words>
      </g>
    ))}
  </>
)
const Folders = ({ wrong }: { wrong?: boolean }) => (
  <>
    <Stop x={170} y={34} name="Endpoints" color="yellow" width={124} />
    <Stop x={76} y={122} name="Data" color="green" width={92} />
    <Stop x={266} y={122} name="Ai" color="purple" width={92} />
    <Stop x={170} y={210} name="Core" color="teal" />
    <Arrow from={[132, 58]} to={[96, 96]} />
    <Arrow from={[170, 58]} to={[170, 184]} />
    <Arrow from={[266, 146]} to={[216, 186]} />
    {wrong ? <Arrow from={[118, 196]} to={[78, 148]} /> : <Arrow from={[76, 146]} to={[122, 186]} />}
  </>
)
export const FourFolders = () => <Folders />
export const NothingFound = () => (
  <>
    <Note x={170} y={132} lines={['Core', 'using Data: 0']} color="teal" scale={1.4} />
    <Sign x={170} y={216} ok />
  </>
)
export const WrongArrow = () => (
  <>
    <Folders wrong />
    <Sign x={44} y={218} ok={false} scale={0.9} />
  </>
)

// ---- part 3: the contract ----

export const SevenDoors = () => <List name="/api" color="yellow" y={8} lines={['menu', 'tables/free', 'bookings', 'bookings?day', 'bookings/{id}', 'ask, login']} />
export const SameWords = () => (
  <>
    <Note x={170} y={102} lines={['page', 'guestName']} color="cream" scale={1.2} />
    <Words x={170} y={134} size={34}>=</Words>
    <Note x={170} y={228} lines={['server', 'GuestName']} color="yellow" scale={1.2} />
  </>
)
export const Skeleton = () => (
  <>
    <Stop x={170} y={40} name="page" color="green" />
    <Arrow from={[170, 64]} to={[170, 92]} />
    <Stop x={170} y={116} name="Endpoints" color="green" width={124} />
    <Stop x={104} y={196} name="Core" color="none" />
    <Stop x={236} y={196} name="Data" color="none" />
  </>
)
export const SevenAtThree = () => (
  <>
    <Note x={86} y={136} lines={['people', '7']} color="pink" scale={1.2} />
    <Arrow from={[148, 104]} to={[186, 104]} />
    <Note x={254} y={136} lines={['table 3', '4 seats']} color="yellow" scale={1.15} />
    <Words x={170} y={214} size={40}>?!</Words>
  </>
)

// ---- part 4: the piece that changes ----

const Socket = ({ behind, color, answer }: { behind: string; color: ThingColor; answer: string }) => (
  <>
    <Stop x={170} y={36} name="Endpoints" color="yellow" width={124} />
    <Arrow from={[170, 60]} to={[170, 86]} />
    <Stop x={170} y={110} name="IMenuHelper" color="teal" width={156} />
    <Stop x={170} y={152} name={behind} color={color} width={156} />
    <Words x={170} y={218} size={26}>{answer}</Words>
  </>
)
export const FakeBehind = () => <Socket behind="FakeHelper" color="cream" answer="200" />
export const SilentBehind = () => <Socket behind="SilentHelper" color="pink" answer="503" />
export const NobodyCatches = () => <Socket behind="SilentHelper" color="pink" answer="500" />
