import { Arrow, Crate, Jar, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const table = 236

// ---- the opening scene ----

// kamran's order, then the same order in zeros and ones (these are the letters t, e and a),
// and at last the tea.
export function OrderProps({ shot }: { shot: number }) {
  if (shot < 4) return <Note x={-20} y={492} scale={0.8} lines={['tea x 1']} />
  return (
    <>
      <Note x={-20} y={492} scale={0.8} lines={['01110100', '01100101', '01100001']} color="teal" />
      {shot === 5 && <TeaGlass x={62} y={494} scale={0.9} />}
    </>
  )
}

// ---- part 1: the compiler ----

export const Translated = () => (
  <>
    <Note x={90} y={74} lines={['"tea"']} />
    <Arrow from={[90, 84]} to={[90, 134]} />
    <Note x={90} y={table} lines={['01110100', '01100101', '01100001']} color="teal" />
    <TeaGlass x={250} y={table} scale={1.3} />
  </>
)

export const TranslatedTwo = () => (
  <>
    <Note x={90} y={96} lines={['1. "tea"', '2. "sugar"']} />
    <Arrow from={[90, 108]} to={[90, 152]} />
    <Note x={90} y={table} lines={['01110100', '01110011']} color="teal" />
    <TeaGlass x={220} y={table} scale={1.3} />
    <Crate x={300} y={table} scale={0.7} color="cream" />
  </>
)

export const Refused = () => (
  <>
    <Note x={100} y={96} lines={['WriteLine ✓', 'WritLine  ?']} />
    <Arrow from={[100, 108]} to={[100, 160]} />
    <Sign x={100} y={table} ok={false} />
  </>
)

// ---- part 2: what .NET is made of ----

// A cardboard box with a name on top.
function Box({ x, y, width, height, name, color }: { x: number; y: number; width: number; height: number; name: string; color: ThingColor }) {
  return (
    <g className="scenery-line">
      <path d={`M${x} ${y} h${width} v${height} h${-width} Z`} fill={thingColors[color]} />
      <text x={x + width / 2} y={y + 25} textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>
        {name}
      </text>
    </g>
  )
}

// The SDK is the big box, and the other things are inside it. One of them is yellow.
function ToolBox({ chosen }: { chosen: 'SDK' | 'runtime' | 'libraries' }) {
  const color = (name: string): ThingColor => (name === chosen ? 'yellow' : 'cream')
  return (
    <>
      <Box x={10} y={20} width={320} height={214} name="SDK" color={color('SDK')} />
      <Box x={26} y={60} width={138} height={40} name="compiler" color="cream" />
      <Box x={176} y={60} width={138} height={40} name="dotnet" color="cream" />
      <Box x={26} y={118} width={288} height={40} name="runtime" color={color('runtime')} />
      <Box x={26} y={176} width={288} height={40} name="libraries" color={color('libraries')} />
    </>
  )
}

export const Libraries = () => <ToolBox chosen="libraries" />
export const Runtime = () => <ToolBox chosen="runtime" />
export const Sdk = () => <ToolBox chosen="SDK" />

// ---- part 3: from the file to the screen ----

// The three forms of one program. The yellow ones exist or are used now, the others wait.
function Way({ used }: { used: ('cs' | 'dll' | 'machine')[] }) {
  const color = (name: 'cs' | 'dll' | 'machine'): ThingColor => (used.includes(name) ? 'yellow' : 'cream')
  return (
    <>
      <Note x={86} y={72} lines={['Program.cs']} color={color('cs')} />
      <Arrow from={[104, 84]} to={[132, 104]} />
      <Note x={172} y={154} lines={['TeaHouse.dll']} color={color('dll')} />
      <Arrow from={[190, 166]} to={[218, 186]} />
      <Note x={264} y={table} lines={['01101001']} color={color('machine')} />
    </>
  )
}

export const OnlyCode = () => <Way used={['cs']} />
export const Built = () => <Way used={['cs', 'dll']} />
export const Ran = () => <Way used={['cs', 'dll', 'machine']} />
export const RanFromDll = () => <Way used={['dll', 'machine']} />

// ---- part 4: NuGet ----

function Package({ x, y }: { x: number; y: number }) {
  return (
    <g className="scenery-line">
      <path d={`M${x - 62} ${y} v-78 h124 v78 Z`} fill="var(--wood-light)" />
      <path d={`M${x - 62} ${y - 58} h124`} />
      <text x={x} y={y - 22} textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>
        Humanizer
      </text>
    </g>
  )
}

export const PackageComes = () => (
  <>
    <Package x={80} y={130} />
    <Arrow from={[110, 142]} to={[160, 176]} />
    <Note x={222} y={table} lines={['TeaHouse.csproj']} color="teal" />
  </>
)

export const PackageUsed = () => (
  <>
    <Package x={80} y={table} />
    <Arrow from={[152, 196]} to={[192, 196]} />
    <TeaGlass x={222} y={table} />
    <TeaGlass x={270} y={table} />
    <TeaGlass x={318} y={table} />
  </>
)

export const PackageMissing = () => (
  <>
    <Note x={170} y={120} lines={['using Humanizer;']} />
    <Sign x={170} y={table} ok={false} />
  </>
)

// ---- part 5: versions ----

function Version({ name, until, supported }: { name: string; until: string; supported: boolean }) {
  return (
    <>
      <Jar x={110} y={table} scale={1.3} name={name} value={until} color={supported ? 'teal' : 'pink'} />
      <Sign x={250} y={table} scale={1.2} ok={supported} />
    </>
  )
}

export const Version10 = () => <Version name="net10.0" until="2028" supported />
export const Version11 = () => <Version name="net11.0" until="2028" supported />
export const Version8 = () => <Version name="net8.0" until="2026" supported={false} />
