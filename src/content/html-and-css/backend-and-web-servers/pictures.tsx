import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const Words = ({ x, y, size = 18, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) => (
  <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size }}>{children}</text>
)

const Box = ({ x, y, width, height, fill }: { x: number; y: number; width: number; height: number; fill: string }) => (
  <path className="scenery-line" d={`M${x} ${y} h${width} v${height} h${-width} Z`} fill={fill} />
)

// ---- the opening scene: an order, and the famous answer ----

export function PizzaProps({ shot }: { shot: number }) {
  return (
    <>
      <Note x={56} y={492} lines={['/pizza']} scale={0.95} />
      {shot >= 1 && <Note x={-52} y={492} lines={['404']} color="pink" scale={0.95} />}
    </>
  )
}

// ---- part 1: one computer, and a door for every program ----

type DoorProps = { x: number; port: string; color: ThingColor; open: boolean; children?: ReactNode }

function Door({ x, port, color, open, children }: DoorProps) {
  return (
    <>
      <Box x={x - 42} y={96} width={84} height={104} fill={open ? '#fff8e7' : 'var(--wood)'} />
      <Box x={x - 42} y={66} width={84} height={30} fill={thingColors[color]} />
      <Words x={x} y={88}>{port}</Words>
      {children}
    </>
  )
}

function House({ knock }: { knock: number }) {
  const doors = [70, 170, 270]
  return (
    <>
      <path className="scenery-line" d="M18 236 V48 L170 6 L322 48 V236 Z" fill="var(--wood-light)" />
      <Words x={170} y={46} size={20}>localhost</Words>
      <Door x={doors[0]} port="4042" color={knock === 0 ? 'yellow' : 'cream'} open><TeaGlass x={doors[0]} y={196} scale={1.3} /></Door>
      <Door x={doors[1]} port="4043" color={knock === 1 ? 'yellow' : 'cream'} open>
        <path className="scenery-line" d="M140 194 V160 L200 148 V194 Z" fill="#f5b08a" />
        <path className="scenery-line" d="M140 176 H200" />
      </Door>
      <Door x={doors[2]} port="4049" color={knock === 2 ? 'pink' : 'cream'} open={false}>
        <Words x={doors[2]} y={162} size={40}>?</Words>
      </Door>
      <path className="scenery-line" d={`M${doors[knock]} 236 V212 m-10 10 l10 -11 l10 11`} fill="none" strokeWidth="6" />
    </>
  )
}
export const TeaDoor = () => <House knock={0} />
export const CakeDoor = () => <House knock={1} />
export const EmptyDoor = () => <House knock={2} />

// ---- part 2: a request, line by line ----

type Line = [text: string, color?: ThingColor]

function Letter({ lines }: { lines: Line[] }) {
  return (
    <>
      <Box x={22} y={16} width={296} height={216} fill="#fff8e7" />
      {lines.map(([text, color], index) => (
        <g key={index}>
          {color && <path d={`M30 ${26 + index * 40} h280 v34 h-280 Z`} fill={thingColors[color]} />}
          <Words x={42} y={50 + index * 40} size={19} middle={false}>{text}</Words>
        </g>
      ))}
    </>
  )
}
export const AskForTea = () => <Letter lines={[['GET /tea HTTP/1.1', 'yellow'], ['Host: …', 'teal'], ['Accept: */*', 'teal'], ['']]} />
export const SendOrder = () => <Letter lines={[['POST /orders HTTP/1.1', 'yellow'], ['Host: …', 'teal'], ['Content-Type: …', 'teal'], [''], ['drink=tea&glasses=2', 'orange']]} />
export const InMyLanguage = () => <Letter lines={[['GET /tea HTTP/1.1', 'yellow'], ['Host: …', 'teal'], ['Accept-Language: az', 'pink'], ['']]} />

// ---- part 3: a response is a plate with a number ----

function StatusPlate({ code, text, color, children }: { code: string; text: string; color: ThingColor; children?: ReactNode }) {
  return (
    <>
      <path className="scenery-line" d="M46 28 L170 6 L294 28" fill="none" />
      <Box x={36} y={28} width={268} height={126} fill={thingColors[color]} />
      <Words x={170} y={100} size={64}>{code}</Words>
      <Words x={170} y={138} size={20}>{text}</Words>
      {children}
    </>
  )
}
export const Plate200 = () => <StatusPlate code="200" text="OK" color="green"><TeaGlass x={170} y={234} scale={1.25} /></StatusPlate>
export const Plate302 = () => (
  <StatusPlate code="302" text="Found" color="yellow">
    <Arrow from={[92, 202]} to={[146, 202]} />
    <Note x={206} y={224} lines={['/menu']} />
  </StatusPlate>
)
export const Plate404 = () => (
  <StatusPlate code="404" text="Not Found" color="pink">
    <Note x={132} y={224} lines={['/pizza']} />
    <Sign x={214} y={230} ok={false} />
  </StatusPlate>
)
export const Plate500 = () => (
  <StatusPlate code="500" text="Internal Server Error" color="red">
    <path className="scenery-line" d="M122 232 L136 194 L150 214 L168 184 L182 212 L204 190 L214 232 Z" fill={thingColors.orange} />
  </StatusPlate>
)

// ---- part 4: the hall and the kitchen ----

function Hall({ ask, answer, ok = true, children }: { ask: string; answer: string; ok?: boolean; children: ReactNode }) {
  return (
    <>
      <Box x={14} y={50} width={96} height={182} fill="#cfe4f2" />
      <Words x={62} y={38}>client</Words>
      <Box x={226} y={50} width={106} height={182} fill="var(--wood-light)" />
      <Words x={279} y={38}>C#</Words>
      <Arrow from={[118, 96]} to={[216, 96]} />
      <Words x={62} y={102}>{ask}</Words>
      <Arrow from={[216, 184]} to={[118, 184]} />
      <Note x={62} y={206} lines={[answer]} color={ok ? 'green' : 'pink'} scale={0.92} />
      {children}
    </>
  )
}
export const AlwaysTheSame = () => <Hall ask="/tea" answer="hot tea"><TeaGlass x={279} y={196} scale={1.7} /></Hall>
export const Counted = () => (
  <Hall ask="/hello" answer="1, 2">
    <Words x={279} y={112}>guests</Words>
    <Words x={279} y={172} size={44}>2</Words>
  </Hall>
)
export const Multiplied = () => (
  <Hall ask="3, 5" answer="6, 10">
    <Words x={279} y={112}>glasses</Words>
    <Words x={279} y={166} size={34}>* 2</Words>
  </Hall>
)
export const Crashed = () => (
  <Hall ask="0" answer="500" ok={false}>
    <Words x={279} y={112}>12 / 0</Words>
    <path className="scenery-line" d="M248 206 L256 160 L272 182 L282 146 L294 180 L310 162 L312 206 Z" fill={thingColors.orange} />
  </Hall>
)

// ---- part 5: a cookie is a small note that comes back ----

function Cookie({ x, y }: { x: number; y: number }) {
  return (
    <g className="scenery-line" transform={`translate(${x} ${y})`}>
      <circle r="38" fill="#e0a458" />
      {[[-16, -14], [12, -18], [-4, 6], [18, 10], [-20, 16]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="3" fill="var(--ink)" />)}
    </g>
  )
}

function Memory({ cookie, answer, back = false }: { cookie: boolean; answer: string; back?: boolean }) {
  return (
    <>
      <Box x={232} y={44} width={98} height={104} fill="var(--wood-light)" />
      <Words x={281} y={104}>server</Words>
      {cookie && <Cookie x={66} y={94} />}
      {cookie && <Words x={102} y={36}>guest=dolma</Words>}
      {!cookie && <Words x={66} y={118} size={64}>?</Words>}
      {back ? <Arrow from={[222, 94]} to={[120, 94]} /> : <Arrow from={[120, 94]} to={[222, 94]} />}
      <Note x={170} y={222} lines={[answer]} color={cookie ? 'green' : 'pink'} />
    </>
  )
}
export const GivesCookie = () => <Memory cookie back answer="hello, sleepy guest" />
export const NoCookie = () => <Memory cookie={false} answer="who are you?" />
export const CookieComesBack = () => <Memory cookie answer="one more tea" />
