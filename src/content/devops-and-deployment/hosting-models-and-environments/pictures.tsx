import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Wide, Words } from '../../aspnet-core-fundamentals/drawing'
import { Sheet, Slabs } from '../drawing'

// The opening scene: a paper with the question that nobody wants to answer.
export function RoofProps({ shot }: { shot: number }) {
  return (
    <>
      <Note x={-58} y={492} lines={['404.html']} color="yellow" scale={0.8} />
      {shot >= 3 && <Note x={62} y={492} lines={['roof: ?']} color="pink" scale={0.85} />}
    </>
  )
}

// ---- part 1: from the kitchen to the box that travels ----

const inOut = ['TeaHouse.dll', 'appsettings.json', '…']
export const PackedBox = () => (
  <Sheet x={50} y={36} width={240} height={176} name="out" color="yellow">
    {inOut.map((name, index) => <Words key={name} x={170} y={106 + index * 36} size={20}>{name}</Words>)}
  </Sheet>
)
export const Opened = () => (
  <>
    <Sheet x={50} y={24} width={240} height={128} name="out" color="yellow">
      <Words x={170} y={92} size={20}>tea: 2</Words>
      <Words x={170} y={126}>Production</Words>
    </Sheet>
    <TeaGlass x={170} y={234} scale={1.1} />
  </>
)
export const WrongFolder = () => (
  <Wide>
    <Sheet x={16} y={50} width={138} height={104} name="tea-house" color="pink">
      <Words x={85} y={122} size={20}>tea: ?</Words>
    </Sheet>
    <Sheet x={186} y={50} width={138} height={104} name="out" color="yellow">
      <Words x={255} y={114}>TeaPrice</Words>
      <Words x={255} y={138}>2</Words>
    </Sheet>
    <Sign x={85} y={224} ok={false} />
  </Wide>
)
export const WithRuntime = () => (
  <Wide>
    <Sheet x={20} y={150} width={104} height={80} name="out" color="yellow"><Words x={72} y={214} size={22}>9</Words></Sheet>
    <Sheet x={156} y={24} width={164} height={206} name="big" color="orange">
      <Words x={238} y={96} size={22}>335</Words>
      <Box x={176} y={126} width={124} height={84} fill={thingColors.teal} />
      <Words x={238} y={176} size={22}>.NET</Words>
    </Sheet>
  </Wide>
)

// ---- part 2: yellow is yours, blue belongs to the provider ----

const layers = ['data', 'program', '.NET', 'system', 'machine']
const House = ({ mine, missing = [] }: { mine: string[]; missing?: string[] }) => (
  <>
    <path className="scenery-line" d="M40 34 L170 6 L300 34 Z" fill="var(--wood-light)" />
    <Slabs slabs={layers.map((text) => ({ text, color: missing.includes(text) ? 'none' : mine.includes(text) ? 'yellow' : 'teal' }))} />
  </>
)
export const VirtualMachine = () => <House mine={['data', 'program', '.NET', 'system']} />
export const Platform = () => <House mine={['data', 'program']} />
export const Serverless = () => (
  <>
    <House mine={['data', 'program']} />
    <Words x={296} y={128} size={22}>zZ</Words>
  </>
)
export const StaticHosting = () => (
  <>
    <path className="scenery-line" d="M40 34 L170 6 L300 34 Z" fill="var(--wood-light)" />
    <Slabs slabs={[{ text: 'files', color: 'yellow' }, { text: 'program ✗', color: 'none' }, { text: '.NET ✗', color: 'none' }, { text: 'system', color: 'teal' }, { text: 'machine', color: 'teal' }]} />
  </>
)

// ---- part 3: where is the number? ----

type CopyProps = { x: number; name: string; count: string; color?: ThingColor }
const Copy = ({ x, name, count, color = 'teal' }: CopyProps) => (
  <Sheet x={x - 64} y={26} width={128} height={92} name={name} color={color}><Words x={x} y={98} size={26}>{count}</Words></Sheet>
)
export const Forgot = () => (
  <Wide>
    <Copy x={84} name="5000" count="2" />
    <Arrow from={[156, 72]} to={[182, 72]} />
    <Copy x={256} name="5000" count="0" color="pink" />
    <Words x={170} y={176} size={22}>1  2  1</Words>
    <Sign x={170} y={242} ok={false} />
  </Wide>
)
export const TwoCopies = () => (
  <Wide>
    <Copy x={84} name="5000" count="2" />
    <Copy x={256} name="5001" count="1" />
    <Words x={170} y={176} size={22}>3 ?</Words>
    <Sign x={170} y={242} ok={false} />
  </Wide>
)
export const Remembered = () => (
  <Wide>
    <Copy x={84} name="5000" count="·" />
    <Copy x={256} name="5000" count="·" />
    <Arrow from={[84, 126]} to={[132, 162]} />
    <Arrow from={[256, 126]} to={[208, 162]} />
    <Sheet x={100} y={170} width={140} height={64} name="orders.txt" color="yellow"><Words x={170} y={226} size={22}>3</Words></Sheet>
  </Wide>
)

// ---- part 4: the same box in three rooms ----

const Room = ({ name, base, color, children }: { name: string; base: string; color: ThingColor; children?: ReactNode }) => (
  <>
    <Sheet x={36} y={20} width={268} height={120} name={name} color={color}>
      <Words x={170} y={84}>out/TeaHouse.dll</Words>
      <Words x={170} y={120} size={20}>{base}</Words>
    </Sheet>
    {children}
  </>
)
export const AtHome = () => <Room name="Development" base="tea-laptop" color="yellow"><TeaGlass x={170} y={232} /></Room>
export const Rehearsal = () => <Room name="Staging" base="tea-rehearsal" color="purple"><Sign x={170} y={222} ok /></Room>
export const Stage = () => <Room name="Production" base="tea-real" color="green"><Sign x={170} y={222} ok /></Room>
export const NoSuchRoom = () => <Room name="Stagin" base="none" color="pink"><Sign x={170} y={222} ok={false} /></Room>

// ---- part 5 ----

function TwoServers({ left, right, ok, same: sameBuild }: { left: string; right: string; ok: boolean; same: boolean }) {
  return (
    <Wide>
      <Sheet x={18} y={80} width={136} height={84} name="staging" color="purple"><Words x={86} y={144}>{left}</Words></Sheet>
      <Sheet x={186} y={80} width={136} height={84} name="production" color="green"><Words x={254} y={144}>{right}</Words></Sheet>
      <Note x={170} y={62} lines={[sameBuild ? '1 build' : '2 builds']} color={sameBuild ? 'yellow' : 'pink'} />
      <Sign x={170} y={236} ok={ok} />
    </Wide>
  )
}
export const SameBuild = () => <TwoServers left="tea: 2" right="tea: 2" ok same />
export const OtherBuild = () => <TwoServers left="tested" right="new code" ok={false} same={false} />
export const OtherSetting = () => <TwoServers left="tea: 2" right="tea: 3" ok same />
