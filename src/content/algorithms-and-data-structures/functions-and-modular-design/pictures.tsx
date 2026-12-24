import { Arrow, Jar, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'

const table = 236

// ---- the opening scene: one recipe on five papers. The number is how many minutes the tea brews ----

export function OpeningProps({ shot }: { shot: number }) {
  if (shot === 4) return <Note x={0} y={492} lines={['5']} color="yellow" scale={1.1} />
  const minutes = shot < 2 ? ['9', '9', '9', '9', '9'] : ['5', '5', '5', '5', '9']
  return minutes.map((minute, paper) => (
    <Note key={paper} x={-76 + paper * 38} y={492} lines={[minute]} color={minute === '9' ? 'pink' : 'cream'} scale={0.75} />
  ))
}

// ---- small drawings only this lesson needs ----

// A function: a card with its name on top and its steps below.
function Card({ x, y, name, lines, width = 150 }: { x: number; y: number; name: string; lines: string[]; width?: number }) {
  const height = 34 + lines.length * 25 + 8
  return (
    <g className="scenery-line" transform={`translate(${x} ${y})`}>
      <path d={`M${-width / 2} 0 h${width} v${height} h${-width} Z`} fill="#fff8e7" />
      <path d={`M${-width / 2} 0 h${width} v32 h${-width} Z`} fill="#ffc928" />
      <text y="22" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>
        {name}
      </text>
      {lines.map((line, row) => (
        <text key={row} y={56 + row * 25} textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>
          {line}
        </text>
      ))}
    </g>
  )
}

// A value on its way into a function or out of it.
const Value = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <g className="scenery-line" transform={`translate(${x} ${y})`}>
    <circle r="25" fill="#fff" />
    <text y="8" textAnchor="middle" className="scenery-text" style={{ fontSize: 22 }}>
      {children}
    </text>
  </g>
)

// What the program printed on the screen.
const Receipt = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <g className="scenery-line" transform={`translate(${x} ${y})`}>
    <path d="M-26 -26 H26 V26 l-9 -8 l-8 8 l-9 -8 l-9 8 l-8 -8 l-9 8 Z" fill="#fff" />
    <text y="6" textAnchor="middle" className="scenery-text" style={{ fontSize: 22 }}>
      {children}
    </text>
  </g>
)

const Big = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: 26 }}>
    {children}
  </text>
)

// ---- part 1: a recipe with a name ----

function Calls({ count }: { count: number }) {
  return (
    <>
      {count > 0 && <Note x={80} y={104} lines={Array.from({ length: count }, () => 'MakeTea()')} />}
      {count > 0 && <Arrow from={[154, 76]} to={[186, 76]} />}
      <Card x={262} y={34} name="MakeTea" lines={['boil', 'pour']} width={130} />
      {Array.from({ length: count }, (_, glass) => (
        <TeaGlass key={glass} x={56 + glass * 62} y={table} scale={1.3} />
      ))}
    </>
  )
}

export const CalledOnce = () => <Calls count={1} />
export const CalledTwice = () => <Calls count={2} />
export const NeverCalled = () => <Calls count={0} />

// ---- part 2: parameters ----

const InAndPrint = ({ teas, prints }: { teas: string; prints: string }) => (
  <>
    <Value x={34} y={98}>{teas}</Value>
    <Arrow from={[64, 98]} to={[92, 98]} />
    <Card x={172} y={46} name="PrintPrice" lines={['teas * 2']} width={138} />
    <Arrow from={[246, 98]} to={[272, 98]} />
    <Receipt x={310} y={98}>{prints}</Receipt>
    <Note x={172} y={200} lines={[`teas = ${teas}`]} color="teal" />
  </>
)

export const ThreeTeas = () => <InAndPrint teas="3" prints="6" />
export const TenTeas = () => <InAndPrint teas="10" prints="20" />
export const NoArgument = () => (
  <>
    <Card x={190} y={56} name="PrintPrice" lines={['teas * 2']} width={150} />
    <Arrow from={[62, 98]} to={[104, 98]} />
    <Big x={36} y={108}>?</Big>
    <Sign x={190} y={210} ok={false} />
  </>
)

// ---- part 3: return ----

export const TwoReturned = () => (
  <>
    <Card x={78} y={18} name="Price" lines={['3 * 2']} width={110} />
    <Card x={226} y={18} name="Price" lines={['4 * 2']} width={110} />
    <Arrow from={[78, 90]} to={[98, 122]} />
    <Arrow from={[226, 90]} to={[206, 122]} />
    <Value x={106} y={152}>6</Value>
    <Big x={152} y={161}>+</Big>
    <Value x={198} y={152}>8</Value>
    <Arrow from={[228, 162]} to={[248, 172]} />
    <Jar x={290} y={table} name="total" value="14" />
  </>
)

export const ReturnedToNobody = () => (
  <>
    <Card x={90} y={40} name="Price" lines={['3 * 2']} width={120} />
    <Arrow from={[156, 80]} to={[196, 80]} />
    <Value x={230} y={82}>6</Value>
    <path d="M230 118 v52 m-9 -11 l9 11 l9 -11" fill="none" className="scenery-line" />
    {/* A bin: nobody took the value. */}
    <path d="M196 182 h68 l-9 52 h-50 Z" fill="#8d60a9" className="scenery-line" />
  </>
)

export const NothingComesBack = () => (
  <>
    <Card x={84} y={40} name="PrintPrice" lines={['3 * 2']} width={140} />
    <Receipt x={84} y={176}>6</Receipt>
    <Arrow from={[162, 90]} to={[214, 118]} />
    <Big x={200} y={86}>?</Big>
    <Jar x={270} y={table} name="total" value="" />
  </>
)

// ---- part 4: what happens inside stays inside ----

// Left is the program, right is the inside of the function.
const FunctionRoom = () => (
  <>
    <path d="M168 24 H332 V236 H168 Z" fill="#fff8e7" className="scenery-line" />
    <path d="M168 24 H332 V56 H168 Z" fill="#ffc928" className="scenery-line" />
    <text x="250" y="46" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>
      AddOne
    </text>
  </>
)

export const CopyGoesIn = () => (
  <>
    <Jar x={62} y={table} name="sugar" value="5" />
    <FunctionRoom />
    <Jar x={252} y={table - 12} name="cubes" value="6" oldValue="5" color="teal" />
    <Arrow from={[92, 112]} to={[158, 90]} />
    <Big x={112} y={88}>5</Big>
  </>
)
export const ValueComesBack = () => (
  <>
    <Jar x={62} y={table} name="sugar" value="6" oldValue="5" />
    <FunctionRoom />
    <Jar x={252} y={table - 12} name="cubes" value="5" color="teal" />
    <Arrow from={[92, 112]} to={[158, 90]} />
    <Big x={112} y={88}>5</Big>
    <Arrow from={[202, 200]} to={[112, 200]} />
    <Note x={142} y={188} lines={['6']} color="yellow" scale={0.95} />
  </>
)
export const NameNotFound = () => (
  <>
    <Note x={76} y={168} lines={['cubes ?']} />
    <Sign x={76} y={230} ok={false} />
    <FunctionRoom />
    <Jar x={252} y={table - 12} name="cubes" value="6" oldValue="5" color="teal" />
  </>
)

// ---- part 5: modular design ----

export const ThreeCopies = () => (
  <>
    {['3 * 2', '5 * 3', '4 * 3'].map((line, row) => (
      <g key={line}>
        <Note x={110} y={72 + row * 76} lines={[line]} scale={1.15} color={row === 0 ? 'pink' : 'cream'} />
        <Sign x={230} y={74 + row * 76} ok={row > 0} />
      </g>
    ))}
  </>
)

export const OnePlace = () => (
  <>
    <Card x={242} y={76} name="Price" lines={['teas * 3']} width={140} />
    {['3', '5', '4'].map((teas, row) => (
      <g key={teas}>
        <Value x={52} y={42 + row * 74}>{teas}</Value>
        <Arrow from={[88, 46 + row * 72]} to={[158, 92 + row * 24]} />
      </g>
    ))}
  </>
)

export const BuiltFromParts = () => (
  <>
    <Value x={34} y={70}>5</Value>
    <Arrow from={[64, 70]} to={[92, 70]} />
    <Card x={172} y={22} name="Bill" lines={['Price + 1']} width={140} />
    <Arrow from={[248, 70]} to={[274, 70]} />
    <Receipt x={311} y={72}>16</Receipt>
    <Arrow from={[150, 96]} to={[150, 144]} />
    <Arrow from={[196, 144]} to={[196, 96]} />
    <Card x={172} y={158} name="Price" lines={['teas * 3']} width={140} />
    <Big x={124} y={130}>5</Big>
    <Big x={226} y={130}>15</Big>
  </>
)
