import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const Words = ({ x, y, size = 20, color, children }: { x: number; y: number; size?: number; color?: string; children: ReactNode }) => (
  <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: size, fill: color }}>{children}</text>
)

const Box = ({ x, y, width, height, fill, dashed = false }: { x: number; y: number; width: number; height: number; fill: string; dashed?: boolean }) => (
  <path className="scenery-line" d={`M${x} ${y} h${width} v${height} h${-width} Z`} fill={fill} strokeDasharray={dashed ? '6 8' : undefined} />
)

const paper = '#fff8e7'
const Page = () => <Box x={40} y={14} width={260} height={214} fill={paper} />

// A sticker: one class on it.
const Sticker = ({ x, y, width = 104, color = 'yellow', children }: { x: number; y: number; width?: number; color?: ThingColor; children: ReactNode }) => (
  <>
    <Box x={x} y={y} width={width} height={40} fill={thingColors[color]} />
    <Words x={x + width / 2} y={y + 27}>{children}</Words>
  </>
)

// ---- the opening scene: painting by hand, or a box of stickers ----

const Cup = ({ x, fill }: { x: number; fill: string }) => (
  <path className="scenery-line" d={`M${x - 24} 444 h48 l-6 48 h-36 Z`} fill={fill} />
)
const pieces: [number, number, ThingColor][] = [[-34, 450, 'yellow'], [2, 447, 'teal'], [-14, 460, 'pink'], [14, 466, 'green'], [-36, 472, 'teal'], [-6, 477, 'yellow']]

export function StickerProps({ shot }: { shot: number }) {
  const red = thingColors.red
  return (
    <>
      <Cup x={-120} fill={red} />
      <Cup x={0} fill={shot > 1 ? red : '#fff'} />
      <Cup x={120} fill={shot > 1 ? red : '#fff'} />
      {shot === 1 && <Note x={0} y={492} lines={['1000 stickers']} color="yellow" />}
      {shot > 2 && pieces.map(([x, y, color], index) => <Box key={index} x={x} y={y} width={30} height={18} fill={thingColors[color]} />)}
    </>
  )
}

// ---- part 1: three ways to the same button ----

const Button = ({ color }: { color: string }) => (
  <>
    <path className="scenery-line" d="M82 164 h176 q10 0 10 10 v36 q0 10 -10 10 h-176 q-10 0 -10 -10 v-36 q0 -10 10 -10 Z" fill={color} />
    <Words x={170} y={199} size={23} color="#fff">order tea</Words>
    <Arrow from={[170, 118]} to={[170, 150]} />
  </>
)
export const ByHand = () => <><Box x={66} y={20} width={208} height={88} fill={paper} /><Words x={170} y={54}>.order</Words><Words x={170} y={86}>4 lines</Words><Button color="#006400" /></>
export const OneReady = () => <><Sticker x={40} y={44} width={104} color="teal">btn</Sticker><Sticker x={154} y={44} width={152} color="teal">btn-primary</Sticker><Button color="#0d6efd" /></>
export const ManySmall = () => (
  <>
    <Sticker x={40} y={14} width={126}>green-700</Sticker>
    <Sticker x={174} y={14} width={138}>text-white</Sticker>
    <Sticker x={40} y={66} width={70}>px-4</Sticker>
    <Sticker x={118} y={66} width={70}>py-2</Sticker>
    <Sticker x={196} y={66} width={104}>rounded</Sticker>
    <Button color="#1d7a3a" />
  </>
)

// ---- part 2: one class, one job ----

export const Paddings = () => [{ x: 40, space: 14, name: 'p-4' }, { x: 178, space: 28, name: 'p-8' }].map(({ x, space, name }) => (
  <g key={name}>
    <Box x={x} y={36} width={122} height={122} fill={thingColors.yellow} />
    <Box x={x + space} y={36 + space} width={122 - 2 * space} height={122 - 2 * space} fill="#fff" />
    <Words x={x + 61} y={104}>tea</Words>
    <Words x={x + 61} y={200} size={24}>{name}</Words>
  </g>
))
export const Painted = () => (
  <>
    <Box x={56} y={34} width={228} height={84} fill="#1d7a3a" />
    <Words x={170} y={86} size={30} color="#fff">tea</Words>
    <Sticker x={40} y={156} width={126}>green-700</Sticker>
    <Sticker x={174} y={156} width={138}>text-white</Sticker>
  </>
)
export const PlainHeading = () => (
  <>
    <Page />
    <Words x={118} y={62}>menu</Words>
    <Words x={118} y={92}>tea</Words>
    <Words x={232} y={78}>{'<h2>'}</Words>
    <path className="scenery-line" d="M58 118 H282" fill="none" strokeDasharray="4 10" />
    <Words x={118} y={172} size={36}>menu</Words>
    <Words x={118} y={204}>tea</Words>
    <Words x={232} y={172}>2xl</Words>
  </>
)
export const OnHover = () => (
  <>
    <Box x={56} y={24} width={228} height={66} fill="#1d7a3a" />
    <Words x={170} y={66} size={23} color="#fff">order tea</Words>
    <Box x={56} y={140} width={228} height={66} fill="#0d4a20" />
    <Words x={170} y={182} size={23} color="#fff">order tea</Words>
    <path className="scenery-line" d="M246 184 v44 l11 -10 l8 16 l10 -5 l-8 -15 h15 Z" fill="#fff" />
  </>
)

// ---- part 3: from the files to the CSS ----

function Machine({ found, made }: { found: string; made: string[] }) {
  return (
    <>
      <Box x={40} y={22} width={176} height={54} fill={paper} />
      <Words x={128} y={56}>{found}</Words>
      <Arrow from={[128, 84]} to={[128, 118]} />
      <Box x={40} y={128} width={176} height={98} fill={thingColors.teal} />
      {made.map((line, index) => <Words key={line} x={128} y={(made.length === 1 ? 184 : 168) + index * 34}>{line}</Words>)}
      <Sign x={262} y={202} ok={made[0] !== '0'} />
    </>
  )
}
export const Found = () => <Machine found="p-4" made={['.p-4 { }']} />
export const Pieces = () => <Machine found="bg-{color}" made={['0']} />
export const WholeNames = () => <Machine found="hot ? A : B" made={['green-700', 'amber-200']} />
export const Typo = () => <Machine found="grean-700" made={['0']} />

// ---- part 4: how to read a long list ----

export const CardWords = () => (
  <>
    <Sticker x={40} y={14} width={76} color="teal">flex</Sticker>
    <Sticker x={128} y={14} width={84} color="teal">gap-4</Sticker>
    <Sticker x={40} y={66} width={76} color="pink">p-4</Sticker>
    <Sticker x={128} y={66} width={150}>amber-200</Sticker>
    <Box x={40} y={138} width={262} height={76} fill={thingColors.yellow} />
    <Words x={86} y={186} size={28}>tea</Words>
    <Words x={246} y={184}>5 manat</Words>
  </>
)
export const FromSm = () => (
  <>
    <Box x={40} y={30} width={86} height={164} fill={paper} />
    {[46, 118].map((y) => <Box key={y} x={52} y={y} width={62} height={60} fill={thingColors.yellow} />)}
    <Box x={160} y={56} width={146} height={112} fill={paper} />
    {[172, 236].map((x) => <Box key={x} x={x} y={70} width={58} height={84} fill={thingColors.yellow} />)}
    <path className="scenery-line" d="M146 180 H318" fill="none" strokeWidth="9" />
    <Words x={83} y={228}>320</Words>
    <Words x={232} y={222}>sm: 700</Words>
  </>
)
export const LastOne = () => (
  <>
    <Box x={40} y={20} width={176} height={54} fill={paper} />
    <Words x={128} y={54}>.p-2</Words>
    <Box x={40} y={88} width={176} height={54} fill={thingColors.yellow} />
    <Words x={128} y={122}>.p-8</Words>
    <Sign x={256} y={142} ok />
    <Words x={170} y={200} size={23}>p-8 p-2 = p-8</Words>
  </>
)
export const OddNumber = () => (
  <>
    <Sticker x={76} y={24} width={170} color="red">[137px]</Sticker>
    <path className="scenery-line" d="M84 96 V122 M238 96 V122 M84 109 H238" fill="none" />
    <Box x={84} y={134} width={154} height={62} fill={thingColors.yellow} />
    <TeaGlass x={160} y={192} scale={0.9} />
    <Words x={278} y={176} size={38}>?</Words>
  </>
)
