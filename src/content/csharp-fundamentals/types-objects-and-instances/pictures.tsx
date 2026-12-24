import { Arrow, Crate, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'

const table = 236

// The class: a recipe card. Nobody can drink it.
function RecipeCard({ x, y, scale = 1, bitten = false }: { x: number; y: number; scale?: number; bitten?: boolean }) {
  // The corner that dolma has eaten is gone.
  const top = bitten ? 'H22 q-4 12 8 14 q0 12 13 12 q0 12 15 10' : 'H58'
  return (
    <g className="scenery-line" transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={`M-58 0 V-104 ${top} V0 Z`} fill="#fff3d6" />
      <path d="M-58 -72 H58" />
      <text x={bitten ? -18 : 0} y="-81" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>{bitten ? 'Tea' : 'class Tea'}</text>
      <text x="0" y="-42" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>int Sugar</text>
      <path d="M-34 -20 H34" strokeDasharray="3 10" />
    </g>
  )
}

// An object: a real glass of tea with its own number of sugar cubes, written on a note.
function Tea({ x, sugar, oldSugar }: { x: number; sugar: number; oldSugar?: number }) {
  return (
    <>
      <TeaGlass x={x} y={186} scale={1.25} />
      <Note x={x} y={table + 2} scale={1.1} lines={[oldSugar === undefined ? `Sugar ${sugar}` : `Sugar ${oldSugar} → ${sugar}`]} color="yellow" />
    </>
  )
}

// A variable: only a name.
const Name = ({ x, name }: { x: number; name: string }) => <Note x={x} y={64} lines={[name]} color="teal" />

// ---- the opening scene ----

export function ServedProps({ shot }: { shot: number }) {
  if (shot === 0) return <RecipeCard x={62} y={495} scale={0.5} />
  if (shot < 5) return <RecipeCard x={-46} y={495} scale={0.5} bitten={shot >= 2} />
  return <TeaGlass x={-46} y={494} />
}

// ---- part 1: the class and the object ----

export const OnlyRecipe = () => <RecipeCard x={170} y={220} scale={1.4} />
export const Brewed = () => (
  <>
    <RecipeCard x={76} y={190} />
    <Arrow from={[146, 140]} to={[196, 140]} />
    <Name x={260} name="mine" />
    <Arrow from={[260, 76]} to={[260, 116]} />
    <Tea x={260} sugar={2} />
  </>
)
export const SugarOnPaper = () => (
  <>
    <RecipeCard x={90} y={210} scale={1.1} />
    <Arrow from={[232, 150]} to={[166, 150]} />
    <Crate x={272} y={178} color="cream">2</Crate>
    <Sign x={272} y={table} scale={0.9} ok={false} />
  </>
)

// ---- part 2: new ----

export const FromTheStart = () => (
  <>
    <Name x={170} name="mine" />
    <Arrow from={[170, 76]} to={[170, 116]} />
    <Tea x={170} sugar={1} />
  </>
)
export const TwoTeas = () => (
  <>
    <Name x={90} name="lale" />
    <Arrow from={[90, 76]} to={[90, 116]} />
    <Tea x={90} sugar={3} />
    <Name x={250} name="samo" />
    <Arrow from={[250, 76]} to={[250, 116]} />
    <Tea x={250} sugar={1} />
  </>
)
export const NoTeaYet = () => (
  <>
    <Name x={170} name="mine" />
    <Arrow from={[170, 76]} to={[170, 126]} />
    <Sign x={170} y={204} scale={1.2} ok={false} />
  </>
)

// ---- part 3: data and actions ----

// An object with what it has and what it can do.
function Inside({ type, has, does, chosen }: { type: string; has: string; does: string; chosen: 'has' | 'does' | 'type' }) {
  const rows = [
    { key: 'type', text: type }, { key: 'has', text: has }, { key: 'does', text: does },
  ]
  return (
    <g className="scenery-line">
      {rows.map(({ key, text }, index) => (
        <g key={key} transform={`translate(50 ${36 + index * 64})`}>
          <path d="M0 0 h240 v64 h-240 Z" fill={key === chosen ? '#ffc928' : '#fff3d6'} />
          <text x="120" y="39" textAnchor="middle" className="scenery-text" style={{ fontSize: 21 }}>{text}</text>
        </g>
      ))}
    </g>
  )
}

export const TextHas = () => <Inside type={'string "tea"'} has="Length: 3" does="ToUpper()" chosen="has" />
export const TextDoes = () => <Inside type={'string "tea"'} has="Length: 3" does="ToUpper()" chosen="does" />
export const TeaDoes = () => <Inside type="Tea" has="Sugar: 1 → 2" does="AddSugar()" chosen="does" />
export const TypesOf = () => (
  <>
    <Note x={64} y={84} lines={['5']} />
    <Arrow from={[112, 64]} to={[152, 64]} />
    <Note x={246} y={84} lines={['System.Int32']} color="teal" />
    <Note x={64} y={156} lines={['"tea"']} />
    <Arrow from={[112, 136]} to={[152, 136]} />
    <Note x={246} y={156} lines={['System.String']} color="teal" />
    <TeaGlass x={64} y={234} />
    <Arrow from={[112, 208]} to={[152, 208]} />
    <Note x={246} y={228} lines={['Tea']} color="teal" />
  </>
)

// ---- part 4: value types and reference types ----

export const TwoNumbers = () => (
  <>
    <Name x={90} name="a" />
    <Crate x={90} y={170} scale={1.3} color="cream">2</Crate>
    <Name x={250} name="b" />
    <Crate x={250} y={170} scale={1.3} color="pink">5</Crate>
  </>
)
export const OneTea = () => (
  <>
    <Name x={90} name="a" />
    <Name x={250} name="b" />
    <Arrow from={[96, 76]} to={[140, 126]} />
    <Arrow from={[244, 76]} to={[200, 126]} />
    <Tea x={170} sugar={5} />
  </>
)
export const TwoGlasses = () => (
  <>
    <Name x={90} name="a" />
    <Arrow from={[90, 76]} to={[90, 116]} />
    <Tea x={90} sugar={0} />
    <Name x={250} name="b" />
    <Arrow from={[250, 76]} to={[250, 116]} />
    <Tea x={250} sugar={5} />
  </>
)
export const ThreeNames = () => (
  <>
    <Name x={48} name="a" />
    <Name x={132} name="c" />
    <Name x={260} name="b" />
    <Arrow from={[54, 76]} to={[78, 118]} />
    <Arrow from={[126, 76]} to={[102, 118]} />
    <Arrow from={[260, 76]} to={[260, 116]} />
    <Tea x={90} sugar={1} />
    <Tea x={260} sugar={1} />
  </>
)

// ---- part 5: null ----

// The place where a glass could stand.
const EmptyPlace = () => (
  <path className="scenery-line" d="M146 116 h48 l-8 40 q18 26 -16 32 q-34 -6 -16 -32 Z" fill="none" strokeDasharray="6 9" />
)

export const NobodyThere = () => (
  <>
    <Name x={170} name="mine" />
    <EmptyPlace />
    <Note x={170} y={table + 2} scale={1.1} lines={['null']} color="pink" />
  </>
)
export const FoundTea = () => (
  <>
    <Name x={170} name="mine" />
    <Arrow from={[170, 76]} to={[170, 116]} />
    <Tea x={170} sugar={1} />
  </>
)
export const Crashed = () => (
  <>
    <NobodyThere />
    <Note x={50} y={176} lines={['.Sugar']} color="yellow" />
    <Arrow from={[106, 158]} to={[140, 158]} />
    <Sign x={272} y={188} scale={1.2} ok={false} />
  </>
)
