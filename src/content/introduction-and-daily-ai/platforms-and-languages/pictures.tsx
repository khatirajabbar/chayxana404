import type { ReactNode } from 'react'
import { Arrow, Crate, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const table = 236

function Words({ x, y, size = 18, children }: { x: number; y: number; size?: number; children: string }) {
  return (
    <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: size }}>
      {children}
    </text>
  )
}

// ---- things with a screen. x is the middle, y is the table. ----

type Device = { x: number; y: number; scale?: number; color: ThingColor; children?: ReactNode }

function Laptop({ x, y, scale = 1, color, children }: Device) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="scenery-line">
        <path d="M-66 -14 v-86 q0 -6 6 -6 h120 q6 0 6 6 v86 Z" fill="var(--wood)" />
        <path d="M-56 -24 v-72 h112 v72 Z" fill={thingColors[color]} />
        <path d="M-84 -14 h168 l-8 14 h-152 Z" fill="var(--wood-light)" />
      </g>
      {children}
    </g>
  )
}

function Phone({ x, y, scale = 1, color, children }: Device) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="scenery-line">
        <path d="M-32 0 v-112 q0 -8 8 -8 h48 q8 0 8 8 v112 Z" fill="var(--wood)" />
        <path d="M-22 -18 v-86 h44 v86 Z" fill={thingColors[color]} />
      </g>
      {children}
    </g>
  )
}

// ---- the opening scene ----

// kamran's only computer, with the program on it. It never leaves the counter.
export const ComputerProps = ({ shot }: { shot: number }) => (
  <Laptop x={-10} y={494} scale={0.62} color={shot < 2 ? 'teal' : 'yellow'}>
    <Words x={0} y={-50} size={32}>404</Words>
  </Laptop>
)

// ---- part 1: platforms ----

export const Web = () => (
  <>
    <Laptop x={96} y={table} color="teal">
      <Words x={0} y={-54} size={20}>browser</Words>
    </Laptop>
    <Phone x={240} y={table} color="teal">
      <Words x={0} y={-54} size={17}>www</Words>
    </Phone>
    <Note x={170} y={76} lines={['404.example']} color="yellow" />
    <Arrow from={[130, 84]} to={[106, 118]} />
    <Arrow from={[210, 84]} to={[232, 104]} />
  </>
)

export const Mobile = () => (
  <>
    <Phone x={90} y={table} scale={1.4} color="green">
      <TeaGlass x={0} y={-34} scale={0.8} />
    </Phone>
    <Note x={240} y={120} lines={['Android']} color="green" />
    <Note x={240} y={190} lines={['iOS']} />
  </>
)

export const Desktop = () => (
  <>
    <Laptop x={104} y={table} scale={1.2} color="blue">
      <TeaGlass x={0} y={-30} />
    </Laptop>
    <Note x={272} y={90} lines={['Windows']} color="blue" />
    <Note x={272} y={150} lines={['macOS']} />
    <Note x={272} y={210} lines={['Linux']} />
  </>
)

export const OneCode = () => (
  <>
    <Note x={170} y={74} lines={['C# + MAUI']} color="yellow" scale={1.1} />
    <Arrow from={[130, 84]} to={[106, 118]} />
    <Arrow from={[210, 84]} to={[232, 104]} />
    <Laptop x={96} y={table} color="blue">
      <TeaGlass x={0} y={-30} scale={0.9} />
    </Laptop>
    <Phone x={240} y={table} color="green">
      <TeaGlass x={0} y={-34} scale={0.8} />
    </Phone>
  </>
)

// ---- part 2: from the browser to the database ----

// The three places of a web app. The yellow one is working now.
function Way({ working }: { working: 'frontend' | 'backend' | 'database' }) {
  const color = (name: string): ThingColor => (name === working ? 'yellow' : 'cream')
  return (
    <>
      <Note x={76} y={66} lines={['frontend']} color={color('frontend')} />
      <Arrow from={[94, 78]} to={[118, 104]} />
      <Note x={156} y={150} lines={['backend']} color={color('backend')} />
      <Arrow from={[180, 162]} to={[204, 188]} />
      <Note x={250} y={table} lines={['database']} color={color('database')} />
    </>
  )
}

export const Frontend = () => <Way working="frontend" />
export const Backend = () => <Way working="backend" />
export const Database = () => <Way working="database" />

export const Cheated = () => (
  <>
    <Note x={72} y={90} lines={['price: 0']} color="pink" />
    <Arrow from={[142, 70]} to={[188, 70]} />
    <Note x={262} y={90} lines={['price: 2']} color="teal" />
    <Sign x={72} y={table} ok={false} />
    <Sign x={262} y={table} ok />
  </>
)

// ---- part 3: all at once, or line by line ----

// With a compiler nothing starts. Line by line, the program runs until the arrow.
function Lines({ printed, note }: { printed: boolean; note: string }) {
  return (
    <>
      <Note x={90} y={96} lines={['1 tea']} color={printed ? 'teal' : 'cream'} />
      <Note x={90} y={166} lines={['2 sugar ?']} color="pink" />
      {printed && <Arrow from={[190, 120]} to={[190, 156]} />}
      <Note x={250} y={table} lines={[note]} color="yellow" />
      <Sign x={90} y={table + 2} scale={0.95} ok={false} />
    </>
  )
}

export const CompiledFirst = () => <Lines printed={false} note="compiler" />
export const LineByLine = () => <Lines printed note="tea" />
export const BrokenGrammar = () => <Lines printed={false} note="( ... ?" />

// ---- part 4: four languages, one answer ----

function SixGlasses({ name, color }: { name: string; color: ThingColor }) {
  return (
    <>
      <Note x={170} y={84} lines={[name]} color={color} scale={1.3} />
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <TeaGlass key={index} x={44 + index * 50} y={table} scale={0.9} />
      ))}
      <Words x={170} y={132} size={28}>3 * 2 = 6</Words>
    </>
  )
}

export const InCsharp = () => <SixGlasses name="C#" color="orange" />
export const InJavaScript = () => <SixGlasses name="JavaScript" color="yellow" />
export const InPython = () => <SixGlasses name="Python" color="teal" />
export const InSql = () => (
  <>
    <Note x={170} y={70} lines={['SQL']} color="pink" scale={1.3} />
    <Note x={80} y={table} lines={['lale    2', 'kamran  1', 'dolma   3']} />
    <Arrow from={[166, 190]} to={[214, 190]} />
    <Crate x={262} y={222}>6</Crate>
  </>
)

// ---- part 5: choosing ----

function Chosen({ job, language, color }: { job: string; language: string; color: ThingColor }) {
  return (
    <>
      <Note x={170} y={84} lines={[job]} />
      <Arrow from={[170, 96]} to={[170, 146]} />
      <Note x={170} y={214} lines={[language]} color={color} scale={1.4} />
    </>
  )
}

export const ForButtons = () => <Chosen job="button in a page" language="JavaScript" color="yellow" />
export const ForQuestions = () => <Chosen job="who owes us?" language="SQL" color="pink" />
export const ForNumbers = () => <Chosen job="1000000 numbers" language="Python" color="teal" />
export const ForEverything = () => (
  <>
    <Note x={90} y={76} lines={['HTML', 'CSS']} />
    <Note x={240} y={64} lines={['JavaScript']} color="yellow" />
    <Note x={170} y={156} lines={['C#']} color="orange" scale={1.3} />
    <Note x={170} y={table} lines={['SQL']} color="pink" scale={1.3} />
    <Arrow from={[90, 86]} to={[134, 126]} />
    <Arrow from={[240, 74]} to={[206, 114]} />
    <Arrow from={[170, 162]} to={[170, 178]} />
  </>
)
