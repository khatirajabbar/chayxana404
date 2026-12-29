import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'

const Bell = ({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} className="scenery-line">
    <path d="M-26 -8 C-24 -40 -16 -48 0 -48 C16 -48 24 -40 26 -8 Z" fill={thingColors.yellow} />
    <path d="M-32 0 V-8 H32 V0 Z" fill="var(--wood)" />
    <circle cx="0" cy="-52" r="6" fill={thingColors.orange} />
  </g>
)

// ---- the opening scene: the same question again and again, until somebody brings a bell ----

export const QuestionProps = ({ shot }: { shot: number }) => (
  <>
    {shot < 4 && <Note x={-62} y={492} lines={[shot < 2 ? '?' : '? ? ?']} color="cream" scale={0.95} />}
    {shot >= 4 && <Bell x={-62} y={490} />}
  </>
)

// ---- a guest on the left, the server on the right, and what goes between them ----

type Row = { text: string; back?: boolean; both?: boolean; color?: ThingColor }

const Talk = ({ rows, top = 'server' }: { rows: Row[]; top?: string }) => {
  const step = 164 / rows.length
  return (
    <>
      <Box x={18} y={16} width={70} height={34} fill={thingColors.cream} /><Words x={53} y={39}>guest</Words>
      <Box x={248} y={16} width={74} height={34} fill={thingColors.orange} /><Words x={285} y={39}>{top}</Words>
      <path className="scenery-line" d="M53 50 V230 M285 50 V230" fill="none" strokeDasharray="7 8" />
      {rows.map(({ text, back }, index) => {
        const y = 82 + index * step
        return (
          <g key={index}>
            <Words x={169} y={y - 6}>{text}</Words>
            <Arrow from={[back ? 277 : 61, y + 8]} to={[back ? 61 : 277, y + 8]} />
          </g>
        )
      })}
    </>
  )
}

// ---- part 1 ----

export const AskedOnce = () => <Talk rows={[{ text: 'GET' }, { text: 'not yet', back: true }]} />
export const AskedFourTimes = () => (
  <>
    {['not yet', 'not yet', 'not yet', 'ready'].map((answer, index) => (
      <g key={index}>
        <Words x={52} y={58 + index * 50}>GET</Words>
        <Arrow from={[84, 52 + index * 50]} to={[142, 52 + index * 50]} />
        <Box x={154} y={32 + index * 50} width={122} height={38} fill={thingColors[index === 3 ? 'green' : 'cream']} />
        <Words x={215} y={57 + index * 50}>{answer}</Words>
      </g>
    ))}
  </>
)
export const HeldRequest = () => (
  <>
    <Talk rows={[{ text: 'GET' }, { text: 'ready', back: true }]} />
    <Box x={236} y={104} width={96} height={36} fill={thingColors.yellow} /><Words x={284} y={128}>. . . . .</Words>
  </>
)

// ---- part 2 ----

export const NewsArrives = () => <Talk rows={[{ text: 'GET' }, { text: 'water boils', back: true }, { text: 'tea is ready', back: true }]} />
export const FromTheBookmark = () => (
  <>
    {['1', '2', '3'].map((id, index) => (
      <g key={id}>
        <Box x={34 + index * 94} y={56} width={82} height={70} fill={thingColors[index === 0 ? 'cream' : 'green']} />
        <Words x={75 + index * 94} y={100} size={28}>{id}</Words>
      </g>
    ))}
    <Note x={170} y={206} lines={['Last-Event-ID: 1']} color="yellow" />
    <path className="scenery-line" d="M122 40 V140" fill="none" strokeDasharray="8 7" />
  </>
)
export const HeardTwice = () => (
  <>
    {['water boils', 'tea is ready', 'water boils', 'tea is ready'].map((text, index) => (
      <g key={index}>
        <Box x={70} y={16 + index * 54} width={200} height={42} fill={thingColors[index < 2 ? 'green' : 'pink']} />
        <Words x={170} y={43 + index * 54}>{text}</Words>
      </g>
    ))}
  </>
)

// ---- part 3 ----

export const BothTalk = () => <Talk rows={[{ text: 'welcome', back: true }, { text: 'two teas' }, { text: 'you said …', back: true }]} />
export const NotASocket = () => (
  <>
    <Talk rows={[{ text: 'GET /chat' }, { text: '400', back: true }]} />
    <Sign x={169} y={236} scale={0.9} ok={false} />
  </>
)
export const Bytes = () => (
  <>
    <Note x={170} y={66} lines={['two teas']} color="cream" scale={1.2} />
    <Arrow from={[170, 76]} to={[170, 104]} />
    {['116', '119', '111', '32', '…'].map((byte, index) => (
      <g key={byte}>
        <Box x={24 + index * 59} y={114} width={53} height={42} fill={thingColors.teal} />
        <Words x={50 + index * 59} y={141}>{byte}</Words>
      </g>
    ))}
    <Arrow from={[170, 166]} to={[170, 194]} />
    <Words x={170} y={222}>byte[1024]</Words>
  </>
)

// ---- part 4 and 5: a hub in the middle, and who hears it ----

type Listener = { name: string; hears: string }

const HubPicture = ({ call, listeners, children }: { call: string; listeners: Listener[]; children?: ReactNode }) => {
  const width = 300 / listeners.length
  return (
    <>
      <Box x={70} y={14} width={200} height={66} fill={thingColors.purple} />
      <path d="M80 22 H260 V72 H80 Z" fill="#fff8e7" />
      <Words x={170} y={54}>{call}</Words>
      {listeners.map(({ name, hears }, index) => {
        const x = 20 + (index + 0.5) * width
        return (
          <g key={name}>
            {hears !== '-' && <Arrow from={[170 + (x - 170) * 0.5, 86]} to={[x, 124]} />}
            <Box x={x - width / 2 + 5} y={132} width={width - 10} height={88} fill={thingColors[hears === '-' ? 'cream' : 'green']} />
            <Words x={x} y={160}>{name}</Words>
            <Words x={x} y={202} size={26}>{hears}</Words>
          </g>
        )
      })}
      {children}
    </>
  )
}
export const EverybodyHears = () => <HubPicture call="Clients.All" listeners={[{ name: 'lale', hears: 'tea' }, { name: 'kamran', hears: 'tea' }]} />
export const OthersHear = () => <HubPicture call="Clients.Others" listeners={[{ name: 'lale', hears: '-' }, { name: 'kamran', hears: 'tea' }]} />
export const WrongName = () => <HubPicture call={'"Redy"'} listeners={[{ name: 'lale', hears: '-' }, { name: 'kamran', hears: '-' }]} />
export const OneTable = () => (
  <HubPicture call="table 4" listeners={[{ name: 'noxud', hears: 'tea' }, { name: 'samo', hears: 'tea' }, { name: 'kamran', hears: '-' }]} />
)
export const LostTheTable = () => <HubPicture call="table 4" listeners={[{ name: 'id: old', hears: '-' }, { name: 'id: new', hears: '-' }]} />
export const SatDownAgain = () => <HubPicture call="table 4" listeners={[{ name: 'id: old', hears: '-' }, { name: 'id: new', hears: 'tea' }]} />

// ---- part 6: three wishes ----

export const OnceAMinute = () => (
  <>
    {[0, 1, 2].map((minute) => (
      <g key={minute}>
        <circle className="scenery-line" cx={70 + minute * 100} cy={90} r={36} fill="#fff8e7" />
        <path className="scenery-line" d={`M${70 + minute * 100} 90 V64 M${70 + minute * 100} 90 h14`} fill="none" />
        <Words x={70 + minute * 100} y={156}>GET</Words>
      </g>
    ))}
    <Words x={170} y={210} size={24}>60_000 ms</Words>
  </>
)
export const TableTalk = () => (
  <>
    <Note x={96} y={84} lines={["on('Ready')"]} color="green" />
    <Note x={236} y={150} lines={["invoke('Sit')"]} color="yellow" />
    <Bell x={96} y={222} scale={1.3} />
  </>
)
export const PlainMenu = () => (
  <>
    <Note x={118} y={176} lines={['menu', 'tea, cake']} color="cream" scale={1.4} />
    <TeaGlass x={266} y={226} scale={1.4} />
  </>
)
