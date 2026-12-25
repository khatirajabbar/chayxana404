import type { ReactNode } from 'react'
import { Arrow, Jar, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const Words = ({ x, y, size = 18, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) => (
  <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size }}>{children}</text>
)

const Box = ({ x, y, width, height, fill }: { x: number; y: number; width: number; height: number; fill: string }) => (
  <path className="scenery-line" d={`M${x} ${y} h${width} v${height} h${-width} Z`} fill={fill} />
)

const Line = ({ d }: { d: string }) => <path className="scenery-line" d={d} fill="none" />

// ---- the opening scene: one word of the menu is crossed out ----

export function CrossedOutProps({ shot }: { shot: number }) {
  return (
    <>
      <Note x={0} y={492} lines={['tea', 'cake', 'jam']} color={shot >= 3 ? 'yellow' : 'cream'} scale={0.8} />
      {shot >= 3 && <Line d="M-24 461 L24 455" />}
    </>
  )
}

// ---- parts 1 and 2: the page as a tree ----

type Leaf = 'tea' | 'cake' | 'jam'
const places: Record<Leaf, number> = { tea: 76, cake: 184, jam: 292 }

function Tree({ found = [], root = false, gone, fresh }: { found?: Leaf[]; root?: boolean; gone?: Leaf; fresh?: Leaf }) {
  const color = (name: Leaf): ThingColor => (name === fresh ? 'green' : found.includes(name) ? 'yellow' : 'cream')
  return (
    <>
      <Line d="M184 40 V84" />
      {(Object.keys(places) as Leaf[]).map((name) => name !== gone && <Line key={name} d={`M184 100 L${places[name]} 164`} />)}
      <Note x={184} y={48} lines={['document']} color="teal" scale={0.95} />
      <Note x={184} y={124} lines={['ul']} color={root ? 'yellow' : 'cream'} />
      {(Object.keys(places) as Leaf[]).map((name) => (
        <g key={name} opacity={name === gone ? 0.4 : undefined}>
          <Note x={places[name]} y={206} lines={[`li: ${name}`]} color={color(name)} scale={0.9} />
        </g>
      ))}
    </>
  )
}
export const FirstOne = () => <Tree found={['tea']} />
export const ByClass = () => <Tree found={['cake']} root />
export const AllOfThem = () => <Tree found={['tea', 'cake', 'jam']} />
export const NewLeaf = () => <Tree fresh="jam" />
export const FallenLeaf = () => <Tree gone="cake" />
export const NobodyFound = () => (
  <>
    <Note x={84} y={104} lines={['#pizza']} color="yellow" scale={1.1} />
    <Arrow from={[142, 82]} to={[196, 82]} />
    <Note x={250} y={104} lines={['null']} color="pink" scale={1.1} />
    <Sign x={170} y={204} ok={false} />
  </>
)

export const NewText = () => (
  <>
    <Note x={82} y={136} lines={['2 manat']} scale={1.1} />
    <Arrow from={[146, 114]} to={[184, 114]} />
    <Note x={254} y={136} lines={['3 manat']} color="yellow" scale={1.1} />
  </>
)
export const NewClass = () => (
  <>
    <Note x={82} y={100} lines={['cake']} scale={1.3} />
    <Arrow from={[142, 74]} to={[186, 74]} />
    <Note x={250} y={100} lines={['cake']} color="pink" scale={1.3} />
    <Line d="M218 78 H282" />
    <Note x={170} y={210} lines={['+ class "sold"']} color="yellow" />
  </>
)

// ---- part 3: something happens, and a function is called ----

// What the user does, the name of the event, and what our function does.
const Chain = ({ user, event, answer }: { user: string; event: string; answer: string }) => (
  <>
    <Note x={170} y={52} lines={[user]} />
    <Arrow from={[170, 58]} to={[170, 88]} />
    <Note x={170} y={138} lines={[event]} color="yellow" />
    <Arrow from={[170, 144]} to={[170, 174]} />
    <Note x={170} y={224} lines={[answer]} color="green" />
  </>
)
export const Clicked = () => <Chain user="[ pour tea ]" event="click" answer="glasses: 1" />
export const Typed = () => <Chain user="3_" event="input" answer="6 manat" />
export const Submitted = () => <Chain user="dolma + Enter" event="submit" answer="li: dolma" />

// ---- part 4: a stranger's text ----

function Page({ color = 'yellow', children }: { color?: ThingColor; children: ReactNode }) {
  return (
    <>
      <Box x={40} y={12} width={260} height={150} fill="#fff" />
      <Box x={40} y={12} width={260} height={28} fill={thingColors[color]} />
      {children}
    </>
  )
}
export const OwnHtml = () => (
  <>
    <Page>
      <Words x={170} y={110} size={26}>tea is <tspan fontStyle="italic">hot</tspan></Words>
    </Page>
    <Note x={170} y={228} lines={['innerHTML']} color="yellow" />
  </>
)
export const BigStranger = () => (
  <>
    <Page color="pink"><Words x={170} y={110} size={38}>CLOSED</Words></Page>
    <Note x={170} y={228} lines={['innerHTML']} color="pink" />
  </>
)
export const RunsTheirCode = () => (
  <>
    <Page color="pink">
      <Words x={104} y={92} size={20}>2 manat</Words>
      <Line d="M62 86 H146" />
      <Words x={226} y={94} size={26}>free!</Words>
      <Words x={170} y={142}>onerror="..."</Words>
    </Page>
    <Note x={170} y={228} lines={['innerHTML']} color="pink" />
  </>
)
export const OnlyLetters = () => (
  <>
    <Page color="green">
      <Words x={56} y={76} size={20} middle={false}>2 manat</Words>
      <Words x={56} y={120} middle={false}>{'<img src="x" ...'}</Words>
    </Page>
    <Note x={170} y={228} lines={['textContent']} color="green" />
  </>
)

// ---- part 5: around the page ----

export const LaterThanAll = () => (
  <>
    {['"boiling"', '"serve"', '"whistle"'].map((line, index) => (
      <g key={line}>
        <Words x={56} y={52 + index * 72} size={22}>{index + 1}</Words>
        <Note x={186} y={66 + index * 72} lines={[line]} color={index === 2 ? 'yellow' : 'cream'} scale={1.1} />
      </g>
    ))}
  </>
)
export const CountsDown = () => (
  <>
    {['3', '2', '1'].map((number, index) => (
      <g key={number}>
        <Note x={50 + index * 78} y={124} lines={[number]} />
        <Arrow from={[76 + index * 78, 103]} to={[100 + index * 78, 103]} />
      </g>
    ))}
    <Note x={284} y={124} lines={['0']} color="green" />
    <Note x={170} y={204} lines={['clearInterval']} color="pink" />
  </>
)
export const AddressBar = () => (
  <>
    <Page><Words x={170} y={104} size={22}>location</Words></Page>
    <Note x={170} y={228} lines={['/menu.html']} color="teal" />
  </>
)
export const KeptInTheJar = () => (
  <>
    <Jar x={100} y={190} name="visits" value="3" color="teal" scale={1.5} />
    <Note x={250} y={110} lines={['let: 1']} color="pink" />
    <Words x={250} y={150} size={18}>localStorage</Words>
    <Words x={250} y={176} size={18}>= 3</Words>
  </>
)
