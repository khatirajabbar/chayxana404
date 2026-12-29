import type { ReactNode } from 'react'
import { Arrow, Crate, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Wide, Words } from '../../aspnet-core-fundamentals/drawing'
import { Sheet, Slabs, type Slab } from '../drawing'

// The opening scene: a bad glass of tea, and later the box with everything in it.
export function TeaSetProps({ shot }: { shot: number }) {
  return shot >= 3 ? <Crate x={62} y={492} scale={0.75} color="yellow">tea</Crate> : <TeaGlass x={62} y={492} scale={0.8} />
}

// ---- part 1: a container is a closed box, a port is a door in it ----

type ContainerProps = { x: number; name: string; door?: string; outside?: string; color?: ThingColor; wrong?: boolean }

const Container = ({ x, name, door, outside, color = 'teal', wrong }: ContainerProps) => (
  <>
    <Sheet x={x - 66} y={24} width={132} height={122} name={name} color={color}>
      <Words x={x} y={92}>8080</Words>
      <Box x={x - 26} y={102} width={52} height={44} fill={door ? '#fff8e7' : 'var(--wood)'} />
      {door && <Words x={x} y={130}>{door}</Words>}
    </Sheet>
    {outside && (
      <>
        <Arrow from={[x, 190]} to={[x, 158]} />
        <Note x={x} y={234} lines={[outside]} color={wrong ? 'pink' : 'yellow'} />
      </>
    )}
  </>
)
export const NoDoor = () => (
  <>
    <Container x={170} name="tea" />
    <Note x={118} y={234} lines={['5080 ?']} color="pink" />
    <Sign x={230} y={236} ok={false} />
  </>
)
export const OneDoor = () => <Container x={170} name="tea" door="tea" outside="5080:8080" />
export const TwoContainers = () => (
  <Wide>
    <Container x={86} name="tea" door="tea" outside="5080:8080" />
    <Container x={254} name="tea-2" door="tea" outside="5081:8080" />
  </Wide>
)
export const WrongDoor = () => (
  <>
    <Container x={170} name="tea" outside="5080:80" wrong />
    <Sign x={276} y={150} ok={false} />
  </>
)

// ---- part 2: the kitchen stays, only the meal travels ----

const Stage = ({ x, name, color, lines }: { x: number; name: string; color: ThingColor; lines: string[] }) => (
  <Sheet x={x - 66} y={60} width={132} height={116} name={name} color={color}>
    {lines.map((line, index) => <Words key={line} x={x} y={120 + index * 32}>{line}</Words>)}
  </Sheet>
)
export const TwoStages = () => (
  <Wide>
    <Stage x={86} name="sdk" color="orange" lines={['restore', 'publish']} />
    <Arrow from={[158, 118]} to={[182, 118]} />
    <Stage x={254} name="aspnet" color="teal" lines={['/app', 'USER app']} />
    <Note x={170} y={224} lines={['/out']} color="yellow" />
  </Wide>
)
export const OnlyTheMeal = () => (
  <>
    <Sheet x={50} y={26} width={240} height={150} name="/app" color="teal">
      <Words x={170} y={94} size={20}>TeaHouse.dll</Words>
      <Words x={170} y={126} size={20}>appsettings.json</Words>
      <Words x={170} y={160}>Program.cs ✗</Words>
    </Sheet>
    <Sign x={170} y={236} ok />
  </>
)
export const BigAndSmall = () => (
  <Wide>
    <Sheet x={20} y={150} width={122} height={82} name="aspnet" color="teal"><Words x={81} y={216}>369MB</Words></Sheet>
    <Sheet x={170} y={14} width={150} height={218} name="sdk" color="orange">
      <Words x={245} y={134} size={24}>1.3GB</Words>
    </Sheet>
  </Wide>
)

// ---- part 3: green comes from the cache, orange is made again ----

const Layers = ({ slabs }: { slabs: [string, boolean][] }) => (
  <Slabs x={40} width={260} height={50} bottom={226} slabs={slabs.map(([text, cached]): Slab => ({ text, color: cached ? 'green' : 'orange' })).reverse()} />
)
export const AllCached = () => <Layers slabs={[['COPY *.csproj', true], ['restore', true], ['COPY . .', true], ['publish', true]]} />
export const CodeChanged = () => <Layers slabs={[['COPY *.csproj', true], ['restore', true], ['COPY . .', false], ['publish', false]]} />
export const WrongOrder = () => <Layers slabs={[['COPY . .', false], ['restore', false], ['publish', false]]} />

// ---- part 4: where do the orders live? ----

const Db = ({ x, children, color = 'teal' }: { x: number; children: ReactNode; color?: ThingColor }) => (
  <Sheet x={x - 62} y={24} width={124} height={96} name="db" color={color}><Words x={x} y={98} size={20}>{children}</Words></Sheet>
)
export const Stopped = () => (
  <>
    <Db x={170}>orders</Db>
    <Words x={170} y={164}>stop  start</Words>
    <Sign x={170} y={234} ok />
  </>
)
export const ThrownAway = () => (
  <Wide>
    <Db x={84} color="orange">orders</Db>
    <path className="scenery-line" d="M34 36 L134 112 M134 36 L34 112" fill="none" />
    <Arrow from={[154, 72]} to={[182, 72]} />
    <Db x={254}>?</Db>
    <Sign x={170} y={210} scale={1.2} ok={false} />
  </Wide>
)
export const InVolume = () => (
  <Wide>
    <Db x={84} color="orange">·</Db>
    <Db x={254}>·</Db>
    <Arrow from={[84, 128]} to={[128, 162]} />
    <Arrow from={[254, 128]} to={[212, 162]} />
    <Sheet x={96} y={168} width={148} height={64} name="tea-data" color="yellow"><Words x={170} y={222}>orders</Words></Sheet>
  </Wide>
)

// ---- part 5: what is in the box? ----

const Inside = ({ name, lines, ok, color = 'teal' }: { name: string; lines: string[]; ok: boolean; color?: ThingColor }) => (
  <>
    <Sheet x={36} y={24} width={268} height={132} name={name} color={color}>
      {lines.map((line, index) => <Words key={line} x={170} y={92 + index * 34} size={20}>{line}</Words>)}
    </Sheet>
    <Sign x={170} y={226} ok={ok} />
  </>
)
export const EnvInside = () => <Inside name="image" lines={['.env', 'TEA_KEY=…']} ok={false} color="pink" />
export const EnvOutside = () => <Inside name=".dockerignore" lines={['**/bin/ **/obj/', '**/.env']} ok />
export const KeyInLayer = () => <Inside name="docker history" lines={['ENV …Key=', 'made-up-key…']} ok={false} color="pink" />
export const WhoAmI = () => (
  <Wide>
    <Sheet x={20} y={50} width={132} height={92} name="no USER" color="pink"><Words x={86} y={122} size={22}>root</Words></Sheet>
    <Sheet x={188} y={50} width={132} height={92} name="USER" color="green"><Words x={254} y={122} size={22}>app</Words></Sheet>
    <Sign x={86} y={214} ok={false} />
    <Sign x={254} y={214} ok />
  </Wide>
)

// ---- part 6: two containers that know each other by name ----

function Pair({ web, db, volume = 'tea-data' }: { web: string; db: string; volume?: string }) {
  return (
    <Wide>
      <Sheet x={20} y={26} width={128} height={90} name="web" color="teal"><Words x={84} y={96}>{web}</Words></Sheet>
      <Arrow from={[156, 72]} to={[184, 72]} />
      <Sheet x={194} y={26} width={128} height={90} name="db" color="purple"><Words x={258} y={96}>{db}</Words></Sheet>
      <Arrow from={[258, 124]} to={[258, 156]} />
      <Box x={194} y={166} width={128} height={48} fill={volume ? thingColors.yellow : '#fff8e7'} dashed={!volume} />
      <Words x={258} y={196}>{volume || '✗'}</Words>
      <Note x={84} y={208} lines={['5080']} color="yellow" />
    </Wide>
  )
}
export const WebService = () => <Pair web="Host=db" db="5432" />
export const DbService = () => <Pair web="…" db="healthy" />
export const BothUp = () => <Pair web='["tea"]' db="tea" />
export const VolumeGone = () => <Pair web="[]" db="?" volume="" />
