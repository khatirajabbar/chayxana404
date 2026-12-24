import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const table = 236

function Words({ x, y, size = 18, children }: { x: number; y: number; size?: number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: size }}>
      {children}
    </text>
  )
}

// ---- sugar: every round of the loop adds one cube ----

// Rows of four. x is the middle of the pile and y the table it stands on.
function Cubes({ count, x, y }: { count: number; x: number; y: number }) {
  return (
    <g className="scenery-line scenery-line-thin">
      {Array.from({ length: count }, (_, cube) => {
        const row = Math.floor(cube / 4)
        const inThisRow = Math.min(4, count - row * 4)
        const left = x + ((cube % 4) - inThisRow / 2) * 16
        return <rect key={cube} x={left} y={y - 16 - row * 16} width="16" height="16" rx="3" fill="#fff" />
      })}
    </g>
  )
}

// ---- the opening scene ----

const cubesInShot = [0, 1, 10, 10, 10, 10]

export const SugarProps = ({ shot }: { shot: number }) => (
  <>
    <TeaGlass x={-26} y={492} scale={0.8} />
    <Cubes count={cubesInShot[shot]} x={42} y={492} />
  </>
)

// ---- part 1: the loop ----

export const OneAnswer = () => (
  <>
    <Note x={104} y={110} lines={['add sugar']} color="teal" scale={1.2} />
    <Words x={236} y={96} size={26}>...</Words>
    <TeaGlass x={104} y={table} scale={1.7} />
    <Words x={222} y={196} size={22}>0</Words>
  </>
)

const Loop = ({ count, end, color }: { count: number; end: string; color: ThingColor }) => (
  <>
    <Note x={70} y={70} lines={['model']} color="teal" />
    <Note x={226} y={70} lines={['tool']} color="yellow" />
    <Note x={148} y={160} lines={['result']} color="cream" />
    <Arrow from={[116, 50]} to={[182, 50]} />
    <Arrow from={[222, 78]} to={[198, 124]} />
    <Arrow from={[98, 124]} to={[74, 80]} />
    <TeaGlass x={56} y={table} scale={1.1} />
    <Cubes count={count} x={138} y={table} />
    <Note x={238} y={table} lines={[end]} color={color} />
  </>
)
export const LoopDone = () => <Loop count={2} end="done" color="green" />
export const LoopLimit = () => <Loop count={5} end="5 / 5" color="pink" />

// ---- part 2: a request goes in through the window, a result comes out ----

function ToolWindow({ request, result, ok }: { request: string; result: string; ok: boolean }) {
  return (
    <>
      <Note x={148} y={64} lines={[request]} color="teal" />
      <Arrow from={[148, 72]} to={[148, 100]} />
      <path className="scenery-line" d="M64 106 H232 V156 H64 Z" fill="var(--wood-light)" />
      <Words x={148} y={138} size={20}>{ok ? 'tool' : '?'}</Words>
      <Arrow from={[148, 162]} to={[148, 188]} />
      <Note x={148} y={table} lines={[result]} color={ok ? 'green' : 'pink'} />
    </>
  )
}
export const ToolWorks = () => <ToolWindow request="get_price(tea)" result="2" ok />
export const ThingMissing = () => <ToolWindow request="get_price(coffee)" result="error: no coffee" ok />
export const ToolMissing = () => <ToolWindow request="make_coffee()" result="error: no such tool" ok={false} />

// ---- part 3: three pipes ----

function Pipe({ name, answer, open, handle }: { name: string; answer: string; open: boolean; handle: boolean }) {
  return (
    <>
      <Words x={140} y={40} size={20}>{name}</Words>
      <path className="scenery-line" d="M20 92 H196 Q222 92 222 118 V140 H190 V124 H20 Z" fill={thingColors.yellow} />
      {handle ? (
        <path className="scenery-line" d={open ? 'M120 92 V66 M100 66 H140' : 'M120 92 V74 M104 60 L136 88'} fill="none" />
      ) : (
        <path className="scenery-line" d="M182 140 H230 V154 H182 Z" fill={thingColors.red} />
      )}
      {open && <path className="scenery-line" d="M206 154 V172 M206 188 V204" stroke="#5a93cf" />}
      <Note x={96} y={214} lines={[answer]} color={open ? 'green' : handle ? 'orange' : 'pink'} scale={1.1} />
    </>
  )
}
export const RunsFreely = () => <Pipe name="read_orders" answer="run" open handle />
export const AsksYou = () => <Pipe name="delete_order" answer="ask you" open={false} handle />
export const NoTap = () => <Pipe name="send_money" answer="not allowed" open={false} handle={false} />

// ---- part 4: a plug for everybody, or one socket ----

const appPlaces = [60, 150, 240]
const servicePlaces = [44, 118, 192, 264]

function Ends() {
  return (
    <>
      {appPlaces.map((x, index) => (
        <Note key={x} x={x} y={60} lines={[`app ${index + 1}`]} color="teal" />
      ))}
      {servicePlaces.map((x, index) => (
        <Note key={x} x={x} y={table} lines={[['menu', 'mail', 'bank', 'map'][index]]} color="yellow" />
      ))}
    </>
  )
}

export const OwnPlugs = () => (
  <>
    <g className="scenery-line scenery-line-thin">
      {appPlaces.flatMap((app) => servicePlaces.map((service) => <path key={`${app} ${service}`} d={`M${app} 62 L${service} 192`} />))}
    </g>
    <Ends />
  </>
)
export const OneSocket = () => (
  <>
    <g className="scenery-line">
      {appPlaces.map((x) => <path key={x} d={`M${x} 62 V110`} />)}
      {servicePlaces.map((x) => <path key={x} d={`M${x} 146 V192`} />)}
      <path d="M14 108 H290 V146 H14 Z" fill="#fff8e7" />
    </g>
    <Words x={152} y={134} size={22}>MCP</Words>
    <Ends />
  </>
)
export const HostClientServer = () => (
  <>
    <path className="scenery-line" d="M14 40 H164 V204 H14 Z" fill="#fff8e7" />
    <Words x={89} y={72} size={20}>host</Words>
    <Note x={89} y={136} lines={['client 1']} color="teal" />
    <Note x={89} y={192} lines={['client 2']} color="teal" />
    <Arrow from={[142, 114]} to={[186, 114]} />
    <Arrow from={[142, 170]} to={[186, 170]} />
    <Note x={238} y={136} lines={['server']} color="yellow" />
    <Note x={238} y={192} lines={['server']} color="yellow" />
  </>
)

// ---- part 5: what a server offers ----

const offers = ['tools', 'resources', 'prompts']

function Offers({ chosen, who }: { chosen: string; who: string }) {
  return (
    <>
      {offers.map((offer, index) => (
        <g key={offer}>
          <path
            className="scenery-line"
            d={`M24 ${28 + index * 52} H172 v42 H24 Z`}
            fill={offer === chosen ? thingColors.yellow : '#fff8e7'}
          />
          <Words x={98} y={56 + index * 52} size={20}>{offer}</Words>
        </g>
      ))}
      <Arrow from={[232, 180]} to={[180, 54 + offers.indexOf(chosen) * 52]} />
      <Note x={234} y={table - 10} lines={[who]} color="teal" />
    </>
  )
}
export const OffersTool = () => <Offers chosen="tools" who="model" />
export const OffersResource = () => <Offers chosen="resources" who="host" />
export const OffersPrompt = () => <Offers chosen="prompts" who="you" />

export const UnknownServer = () => (
  <>
    <Note x={148} y={76} lines={['super-server']} color="pink" scale={1.2} />
    <Arrow from={[148, 86]} to={[148, 116]} />
    {/* Your computer, with your files on the screen. */}
    <path className="scenery-line" d="M56 122 H240 V210 H56 Z" fill="#fff" />
    <path className="scenery-line" d="M38 212 H258 L246 232 H50 Z" fill="var(--wood-light)" />
    <Words x={118} y={172} size={20}>.env ...</Words>
    <Sign x={206} y={196} ok={false} scale={0.9} />
  </>
)

// ---- part 6: does the model fit into the memory? ----

export const OnMyComputer = () => (
  <>
    <path className="scenery-line" d="M56 92 H240 V200 H56 Z" fill="#fff" />
    <path className="scenery-line" d="M38 202 H258 L246 226 H50 Z" fill="var(--wood-light)" />
    <Note x={148} y={166} lines={['model']} color="teal" scale={1.1} />
    <path className="scenery-line" d="M106 62 q-28 -4 -20 -26 q8 -18 28 -12 q14 -18 36 -8 q24 -6 28 14 q22 2 18 20 q-4 12 -18 12 Z" fill="#cfe8f2" />
    <path className="scenery-line" d="M80 70 L204 14" />
  </>
)

// The shelf is 16 GB long: 10 units for every GB. A model that is too big goes on behind the character.
function Memory({ size, fits, color }: { size: number; fits: boolean; color: ThingColor }) {
  return (
    <>
      <Words x={106} y={42}>memory: 16 GB</Words>
      <path className="scenery-line" d="M26 58 V160 H186 V58" fill="#fff8e7" />
      <path className="scenery-line" d={`M26 92 h${size * 10} v68 h${-size * 10} Z`} fill={thingColors[color]} />
      <Words x={26 + Math.min(size, 16) * 5} y={134} size={size < 5 ? 17 : 22}>{size < 5 ? `${size}` : `${size} GB`}</Words>
      <Sign x={106} y={226} ok={fits} />
    </>
  )
}
export const FullSize = () => <Memory size={16} fits={false} color="orange" />
export const Quantized = () => <Memory size={4} fits color="green" />
export const TooBig = () => <Memory size={35} fits={false} color="pink" />
