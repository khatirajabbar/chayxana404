import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors } from '../../../scenery/Thing'

const Words = ({ x, y, size = 19, middle = true, faded = false, children }: { x: number; y: number; size?: number; middle?: boolean; faded?: boolean; children: ReactNode }) => (
  <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size }} opacity={faded ? 0.5 : 1}>{children}</text>
)

const Box = ({ x, y, width, height, fill }: { x: number; y: number; width: number; height: number; fill: string }) => (
  <path className="scenery-line" d={`M${x} ${y} h${width} v${height} h${-width} Z`} fill={fill} />
)

// A sheet of paper for a form.
const Sheet = () => <Box x={40} y={20} width={260} height={204} fill="#fff8e7" />

// ---- the opening scene: one order slip that gets filled in ----

export function SlipProps({ shot }: { shot: number }) {
  if (shot === 0) return null
  const lines = [['drink:', 'glasses:'], ['drink: yes', 'glasses: all'], ['drink: yes', 'glasses: all'], ['drink: tea', 'glasses: 2']][Math.min(shot, 4) - 1]
  return <Note x={0} y={493} lines={lines} color={shot === 3 ? 'red' : shot === 4 ? 'green' : 'cream'} scale={0.72} />
}

// ---- part 1: a field and its label ----

export const Wired = () => (
  <>
    <Sheet />
    <Box x={62} y={44} width={126} height={40} fill={thingColors.yellow} />
    <Words x={125} y={71} size={21}>glasses</Words>
    <path className="scenery-line" d="M125 86 V136" fill="none" strokeWidth="5" />
    <Box x={62} y={138} width={216} height={52} fill="#fff" />
    <path className="scenery-line" d="M80 150 V178" />
  </>
)
export const Loose = () => (
  <>
    <Sheet />
    <Words x={125} y={71} size={21}>glasses</Words>
    <path className="scenery-line" d="M125 86 V98 M125 124 V136" fill="none" strokeWidth="5" />
    <Box x={62} y={138} width={216} height={52} fill="#fff" />
    <Sign x={262} y={112} ok={false} />
  </>
)
export const Vanishing = () => (
  <>
    <Sheet />
    <Box x={62} y={42} width={216} height={52} fill="#fff" />
    <Words x={78} y={76} size={22} middle={false} faded>glasses</Words>
    <Arrow from={[170, 102]} to={[170, 134]} />
    <Box x={62} y={144} width={216} height={52} fill="#fff" />
    <Words x={78} y={178} size={22} middle={false}>2</Words>
    <Words x={232} y={178} size={24}>?</Words>
  </>
)

// ---- part 2: a postcard and an envelope ----

export const Postcard = () => (
  <>
    <Box x={36} y={56} width={280} height={136} fill="#fff8e7" />
    <Box x={252} y={70} width={48} height={48} fill={thingColors.teal} />
    <Words x={276} y={101}>GET</Words>
    <Words x={52} y={104} size={21} middle={false}>/search</Words>
    <Box x={50} y={134} width={222} height={40} fill={thingColors.yellow} />
    <Words x={161} y={161} size={20}>?drink=mint+tea</Words>
  </>
)
function Envelope({ children }: { children: ReactNode }) {
  return (
    <>
      <Box x={66} y={14} width={210} height={150} fill="#fff" />
      {children}
      <path className="scenery-line" d="M40 104 L171 176 L302 104 V228 H40 Z" fill="#fff8e7" />
      <Words x={171} y={214} size={20}>POST /orders</Words>
    </>
  )
}
export const Letter = () => (
  <Envelope>
    <Words x={171} y={54} size={21}>drink=tea</Words>
    <Words x={171} y={90} size={21}>glasses=2</Words>
  </Envelope>
)
export const LetterWithHole = () => (
  <Envelope>
    <Words x={171} y={54} size={21}>drink=tea</Words>
    <path className="scenery-line" d="M112 70 H230 V98 H112 Z" fill="none" strokeDasharray="6 8" />
  </Envelope>
)

// ---- part 3: four kinds of fields ----

export const NumberField = () => (
  <>
    <Sheet />
    <Words x={170} y={62} size={21}>glasses</Words>
    <Box x={76} y={90} width={150} height={76} fill="#fff" />
    <Words x={150} y={142} size={38}>2</Words>
    <Box x={226} y={90} width={42} height={38} fill={thingColors.teal} />
    <Box x={226} y={128} width={42} height={38} fill={thingColors.teal} />
    <path className="scenery-line" d="M238 114 L247 103 L256 114 M238 142 L247 153 L256 142" fill="none" />
  </>
)
export const MailField = () => (
  <>
    <Sheet />
    <Words x={170} y={62} size={21}>email</Words>
    <Box x={62} y={90} width={216} height={56} fill="#fff" />
    <Words x={170} y={126} size={21}>a@example.com</Words>
    <Box x={140} y={160} width={60} height={50} fill={thingColors.yellow} />
    <Words x={170} y={193} size={26}>@</Words>
  </>
)
const drinks = ['tea', 'coffee']
export const RadioFields = () => (
  <>
    <Sheet />
    <Words x={170} y={60} size={21}>drink</Words>
    {drinks.map((name, index) => (
      <g key={name}>
        <circle className="scenery-line" cx="92" cy={104 + index * 62} r="17" fill="#fff" />
        {index === 0 && <circle cx="92" cy="104" r="9" className="scenery-line" fill={thingColors.red} />}
        <Words x={124} y={112 + index * 62} size={23} middle={false}>{name}</Words>
      </g>
    ))}
  </>
)
export const CheckFields = () => (
  <>
    <Sheet />
    {['lemon', 'sugar'].map((name, index) => (
      <g key={name}>
        <Box x={76} y={62 + index * 78} width={36} height={36} fill="#fff" />
        {index === 0 && <path className="scenery-line" d="M83 80 L92 90 L107 68" fill="none" strokeWidth="6" />}
        <Words x={130} y={88 + index * 78} size={23} middle={false}>{name}</Words>
      </g>
    ))}
  </>
)

// ---- part 4: the browser looks before it sends ----

function Checked({ label, value }: { label: string; value: string }) {
  return (
    <>
      <Sheet />
      <Words x={170} y={62} size={21}>{label}</Words>
      <Box x={76} y={82} width={188} height={58} fill="#fff" />
      <Words x={170} y={119} size={25}>{value}</Words>
      <Sign x={170} y={212} ok={false} />
    </>
  )
}
export const EmptyField = () => <Checked label="name" value="" />
export const MailWithoutAt = () => <Checked label="email" value="tea" />
export const TooMany = () => (
  <>
    <path className="scenery-line" d="M44 150 H292" />
    {[1, 2, 3, 4, 5, 6].map((one) => (
      <g key={one}>
        <path className="scenery-line" d={`M${30 + one * 30} 138 V162`} />
        <Words x={30 + one * 30} y={190} size={20}>{one}</Words>
      </g>
    ))}
    <path className="scenery-line" d="M60 122 V104 H210 V122" fill="none" />
    <Words x={135} y={92} size={20}>min, max</Words>
    <Box x={246} y={76} width={52} height={42} fill={thingColors.red} />
    <Words x={272} y={104} size={22}>9</Words>
  </>
)
export const FourPlaces = () => (
  <>
    <Words x={170} y={58} size={21}>table code</Words>
    {['1', '2', '', ''].map((digit, index) => (
      <g key={index}>
        <Box x={52 + index * 60} y={84} width={54} height={66} fill={digit ? thingColors.teal : '#fff8e7'} />
        <Words x={79 + index * 60} y={128} size={30}>{digit || '?'}</Words>
      </g>
    ))}
    <Words x={170} y={196} size={21}>[0-9]{'{4}'}</Words>
  </>
)

// ---- part 5: the gate, and the way around it ----

export const AroundTheGate = () => (
  <>
    <Box x={44} y={76} width={116} height={156} fill={thingColors.teal} />
    <path className="scenery-line" d="M82 78 V230 M122 78 V230 M44 152 H160" />
    <Words x={102} y={60} size={20}>browser</Words>
    <Arrow from={[204, 222]} to={[204, 96]} />
    <Words x={262} y={150} size={21}>curl</Words>
    <Note x={256} y={76} lines={['-5']} color="red" />
  </>
)
function Desk({ paper, ok }: { paper: string; ok: boolean }) {
  return (
    <>
      <Box x={40} y={168} width={260} height={62} fill="var(--wood-light)" />
      <Words x={170} y={207} size={22}>server</Words>
      <Note x={118} y={156} lines={[paper]} color={ok ? 'green' : 'red'} scale={1.35} />
      <Sign x={236} y={156} ok={ok} />
    </>
  )
}
export const Believes = () => (
  <>
    <Desk paper="-5" ok />
    <TeaGlass x={64} y={164} scale={0.9} />
  </>
)
export const Checks = () => <Desk paper="-5" ok={false} />
