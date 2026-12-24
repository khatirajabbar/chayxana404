import type { ReactNode } from 'react'

// Every picture here is a small flowchart on a sheet of paper.

type ShapeName = 'oval' | 'data' | 'box' | 'diamond'

const size = 17

// One shape with its text. x and y are its middle. Yellow means: the program was here.
function Shape({ kind, x, y, w, h = 28, on = false, children }: { kind: ShapeName; x: number; y: number; w: number; h?: number; on?: boolean; children: string | string[] }) {
  const [left, right, top, bottom] = [x - w / 2, x + w / 2, y - h / 2, y + h / 2]
  const lines = [children].flat()
  const outlines: Record<ShapeName, string> = {
    oval: `M${left + h / 2} ${top} H${right - h / 2} a${h / 2} ${h / 2} 0 0 1 0 ${h} H${left + h / 2} a${h / 2} ${h / 2} 0 0 1 0 ${-h} Z`,
    data: `M${left + 6} ${top} H${right + 6} L${right - 6} ${bottom} H${left - 6} Z`,
    box: `M${left} ${top} H${right} V${bottom} H${left} Z`,
    diamond: `M${x} ${top} L${right} ${y} L${x} ${bottom} L${left} ${y} Z`,
  }
  return (
    <>
      <path d={outlines[kind]} fill={on ? '#ffc928' : '#fff'} className="scenery-line scenery-line-thin" />
      {lines.map((line, row) => (
        <text key={row} x={x} y={y + 6 + (row - (lines.length - 1) / 2) * 20} textAnchor="middle" className="scenery-text" style={{ fontSize: size }}>
          {line}
        </text>
      ))}
    </>
  )
}

// An arrow through a few points. A way the program did not take is drawn with dashes.
function Way({ points, taken = true, label, labelAt }: { points: [number, number][]; taken?: boolean; label?: string; labelAt?: [number, number] }) {
  const [x, y] = points[points.length - 1]
  const [beforeX, beforeY] = points[points.length - 2]
  const angle = (Math.atan2(y - beforeY, x - beforeX) * 180) / Math.PI
  return (
    <g className="scenery-line scenery-line-thin" opacity={taken ? 1 : 0.65}>
      <path d={`M${points.map((point) => point.join(' ')).join(' L')}`} fill="none" strokeDasharray={taken ? undefined : '3 7'} />
      <path d="M-8 -5 L0 0 L-8 5 Z" fill="var(--ink)" strokeWidth="2" transform={`translate(${x} ${y}) rotate(${angle})`} />
      {label && labelAt && (
        <text x={labelAt[0]} y={labelAt[1]} textAnchor="middle" className="scenery-text" style={{ fontSize: size }}>
          {label}
        </text>
      )}
    </g>
  )
}

const Sheet = ({ children }: { children: ReactNode }) => (
  <>
    <path d="M3 3 H337 V237 H3 Z" fill="#fff8e7" className="scenery-line" />
    {children}
  </>
)

// ---- the opening scene: kamran's nine pages, and what is left of them ----

// One page of the letter, with lines nobody wants to read.
const Page = ({ x, y, turn }: { x: number; y: number; turn: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`} className="scenery-line scenery-line-thin">
    <path d="M-20 -52 H20 V0 H-20 Z" fill="#fff8e7" />
    <path d="M-12 -42 H12 M-12 -33 H12 M-12 -24 H12 M-12 -15 H4" fill="none" strokeWidth="2.5" />
  </g>
)

const flying: [number, number, number][] = [[-168, 130, -20], [-110, 90, 24], [-30, 120, -12], [40, 80, 30], [110, 130, -25], [165, 95, 14]]

export function OpeningProps({ shot }: { shot: number }) {
  if (shot < 2) return [0, 1, 2, 3, 4].map((page) => <Page key={page} x={-12 + page * 6} y={492 - page * 3} turn={page * 2 - 4} />)
  if (shot === 2) return flying.map(([x, y, turn]) => <Page key={x} x={x} y={y} turn={turn} />)
  if (shot === 3) return <Page x={0} y={492} turn={8} />
  // The whole letter as one drawing.
  return (
    <g transform="translate(-48 424)">
      <path d="M0 0 H96 V70 H0 Z" fill="#fff8e7" className="scenery-line scenery-line-thin" />
      <g className="scenery-line" strokeWidth="2.5" style={{ strokeWidth: 2.5 }}>
        <path d="M40 6 h16 a4 4 0 0 1 0 9 h-16 a4 4 0 0 1 0 -9 Z" fill="#fff" />
        <path d="M48 15 V22 M34 32 H20 V46 M62 32 H76 V46" fill="none" />
        <path d="M48 22 L64 32 L48 42 L32 32 Z" fill="#ffc928" />
        <path d="M8 46 h24 v13 h-24 Z M64 46 h24 v13 h-24 Z" fill="#5cbcb3" />
      </g>
    </g>
  )
}

// ---- part 1: the shapes ----

export const Ovals = () => (
  <Sheet>
    <Shape kind="oval" x={170} y={60} w={90} on>start</Shape>
    <Way points={[[170, 74], [170, 164]]} />
    <Shape kind="oval" x={170} y={180} w={90} on>end</Shape>
  </Sheet>
)

export const DataShapes = () => (
  <Sheet>
    <Shape kind="oval" x={170} y={28} w={90}>start</Shape>
    <Way points={[[170, 42], [170, 72]]} />
    <Shape kind="data" x={170} y={88} w={130} on>guests = 4</Shape>
    <Way points={[[170, 102], [170, 134]]} />
    <Shape kind="data" x={170} y={150} w={138} on>print guests</Shape>
    <Way points={[[170, 164], [170, 196]]} />
    <Shape kind="oval" x={170} y={212} w={90}>end</Shape>
  </Sheet>
)

export const ProcessShape = () => (
  <Sheet>
    <Shape kind="oval" x={170} y={24} w={90}>start</Shape>
    <Way points={[[170, 38], [170, 56]]} />
    <Shape kind="data" x={170} y={72} w={130}>guests = 4</Shape>
    <Way points={[[170, 86], [170, 104]]} />
    <Shape kind="box" x={170} y={120} w={202} on>cubes = guests * 2</Shape>
    <Way points={[[170, 134], [170, 152]]} />
    <Shape kind="data" x={170} y={168} w={130}>print cubes</Shape>
    <Way points={[[170, 182], [170, 200]]} />
    <Shape kind="oval" x={170} y={216} w={90}>end</Shape>
  </Sheet>
)

export const DecisionShape = () => (
  <Sheet>
    <Shape kind="oval" x={105} y={24} w={90}>start</Shape>
    <Way points={[[105, 38], [105, 54]]} />
    <Shape kind="data" x={105} y={70} w={130}>guests = 4</Shape>
    <Way points={[[105, 84], [105, 98]]} />
    <Shape kind="diamond" x={105} y={128} w={176} h={56} on>guests &gt; 3</Shape>
    <Way points={[[193, 128], [255, 128], [255, 154]]} label="yes" labelAt={[220, 120]} />
    <Shape kind="data" x={255} y={170} w={108}>big table</Shape>
    <Way points={[[255, 184], [255, 216], [154, 216]]} />
    <Way points={[[105, 156], [105, 200]]} taken={false} label="no" labelAt={[86, 180]} />
    <Shape kind="oval" x={105} y={216} w={90}>end</Shape>
  </Sheet>
)

// ---- part 2: arrows and the decision ----

function TwoWays({ guests }: { guests: number }) {
  const isBig = guests > 4
  return (
    <Sheet>
      <Shape kind="oval" x={170} y={22} w={90} on>start</Shape>
      <Way points={[[170, 36], [170, 50]]} />
      <Shape kind="data" x={170} y={66} w={130} on>{`guests = ${guests}`}</Shape>
      <Way points={[[170, 80], [170, 94]]} />
      <Shape kind="diamond" x={170} y={122} w={170} h={52} on>guests &gt; 4</Shape>
      <Way points={[[85, 122], [68, 122], [68, 156]]} taken={isBig} label="yes" labelAt={[64, 112]} />
      <Way points={[[255, 122], [268, 122], [268, 156]]} taken={!isBig} label="no" labelAt={[276, 112]} />
      <Shape kind="data" x={68} y={172} w={108} on={isBig}>big table</Shape>
      <Shape kind="data" x={262} y={172} w={126} on={!isBig}>small table</Shape>
      <Way points={[[68, 186], [68, 218], [121, 218]]} taken={isBig} />
      <Way points={[[262, 186], [262, 218], [219, 218]]} taken={!isBig} />
      <Shape kind="oval" x={170} y={218} w={90} on>end</Shape>
    </Sheet>
  )
}

export const SevenGuests = () => <TwoWays guests={7} />
export const TwoGuests = () => <TwoWays guests={2} />
export const FourGuests = () => <TwoWays guests={4} />

// ---- part 3: tracing by hand ----

// The values of sugar, one under the other, in the order they appear.
function TraceTable({ x, y, name, values }: { x: number; y: number; name: string; values: number[] }) {
  return (
    <g className="scenery-line scenery-line-thin">
      <path d={`M${x} ${y} h76 v24 h-76 Z`} fill="#5cbcb3" />
      <path d={`M${x} ${y + 24} h76 v${values.length * 23 + 4} h-76 Z`} fill="#fff" />
      {[name, ...values].map((text, row) => (
        <text key={row} x={x + 38} y={y + 17 + row * 23 + (row > 0 ? 3 : 0)} textAnchor="middle" className="scenery-text" style={{ fontSize: size }}>
          {text}
        </text>
      ))}
    </g>
  )
}

function Trace({ sugar }: { sugar: number }) {
  const isTooMuch = sugar + 1 > 3
  const values = isTooMuch ? [sugar, sugar + 1, 3] : [sugar, sugar + 1]
  return (
    <Sheet>
      <Shape kind="oval" x={105} y={20} w={80} h={24} on>start</Shape>
      <Way points={[[105, 32], [105, 44]]} />
      <Shape kind="data" x={105} y={57} w={116} h={24} on>{`sugar = ${sugar}`}</Shape>
      <Way points={[[105, 69], [105, 81]]} />
      <Shape kind="box" x={105} y={94} w={188} h={24} on>sugar = sugar + 1</Shape>
      <Way points={[[105, 106], [105, 118]]} />
      <Shape kind="diamond" x={105} y={142} w={160} h={46} on>sugar &gt; 3</Shape>
      <Way points={[[185, 142], [218, 142]]} taken={isTooMuch} label="yes" labelAt={[200, 133]} />
      <Shape kind="box" x={272} y={142} w={104} h={24} on={isTooMuch}>sugar = 3</Shape>
      <Way points={[[272, 154], [272, 189], [177, 189]]} taken={isTooMuch} />
      <Way points={[[105, 165], [105, 176]]} taken={!isTooMuch} label="no" labelAt={[62, 171]} />
      <Shape kind="data" x={105} y={189} w={126} h={24} on>print sugar</Shape>
      <Way points={[[105, 201], [105, 210]]} />
      <Shape kind="oval" x={105} y={222} w={80} h={22} on>end</Shape>
      <TraceTable x={234} y={12} name="sugar" values={values} />
    </Sheet>
  )
}

export const TraceOne = () => <Trace sugar={1} />
export const TraceTwo = () => <Trace sugar={2} />
export const TraceThree = () => <Trace sugar={3} />

// ---- part 4: an arrow that goes back ----

function GoingBack({ last, values }: { last: number | null; values: number[] }) {
  return (
    <Sheet>
      <Shape kind="oval" x={105} y={24} w={80} on>start</Shape>
      <Way points={[[105, 38], [105, 54]]} />
      <Shape kind="data" x={105} y={70} w={110} on>sugar = 0</Shape>
      <Way points={[[105, 84], [105, 102]]} />
      <Shape kind="box" x={105} y={118} w={188} on>sugar = sugar + 1</Shape>
      {last === null ? (
        // Nothing asks when to stop, so the end is out of reach.
        <Way points={[[105, 132], [105, 160], [222, 160], [222, 118], [202, 118]]} />
      ) : (
        <>
          <Way points={[[105, 132], [105, 144]]} />
          <Shape kind="diamond" x={105} y={170} w={170} h={50} on>{`sugar >= ${last}`}</Shape>
          <Way points={[[190, 170], [222, 170], [222, 118], [202, 118]]} taken={last > 1} label="no" labelAt={[208, 192]} />
          <Way points={[[105, 195], [105, 206]]} label="yes" labelAt={[58, 201]} />
        </>
      )}
      <Shape kind="oval" x={105} y={last === null ? 206 : 220} w={80} h={last === null ? 28 : 26} on={last !== null}>end</Shape>
      <TraceTable x={246} y={40} name="sugar" values={values} />
    </Sheet>
  )
}

export const StopAtThree = () => <GoingBack last={3} values={[0, 1, 2, 3]} />
export const StopAtOne = () => <GoingBack last={1} values={[0, 1]} />
export const NeverStop = () => <GoingBack last={null} values={[0, 1, 2, 3, 4, 5]} />

// ---- part 5: from a flowchart to code ----

function Price({ teas, printsFirst = false }: { teas: number; printsFirst?: boolean }) {
  const isMany = teas >= 10
  const x = 108
  const print = (y: number) => <Shape kind="data" x={x} y={y} w={126} h={24} on>print total</Shape>
  // The diamond stands lower when something is printed above it.
  const ask = printsFirst ? 164 : 136
  return (
    <Sheet>
      <Shape kind="oval" x={x} y={18} w={80} h={22} on>start</Shape>
      <Way points={[[x, 29], [x, 40]]} />
      <Shape kind="data" x={x} y={53} w={138} h={24} on>{`teas = ${teas}`}</Shape>
      <Way points={[[x, 65], [x, 76]]} />
      <Shape kind="box" x={x} y={89} w={184} h={24} on>total = teas * 2</Shape>
      <Way points={[[x, 101], [x, printsFirst ? 111 : 113]]} />
      {printsFirst && (
        <>
          {print(124)}
          <Way points={[[x, 136], [x, 143]]} />
        </>
      )}
      <Shape kind="diamond" x={x} y={ask} w={200} h={42} on>teas &gt;= 10</Shape>
      <Way points={[[208, ask], [228, ask]]} taken={isMany} label="yes" labelAt={[211, ask - 13]} />
      <Shape kind="box" x={280} y={ask} w={104} h={46} on={isMany}>{['total =', 'total - 3']}</Shape>
      {printsFirst ? (
        <>
          <Way points={[[280, ask + 23], [280, 218], [149, 218]]} taken={isMany} />
          <Way points={[[x, ask + 21], [x, 206]]} taken={!isMany} label="no" labelAt={[84, 201]} />
        </>
      ) : (
        <>
          <Way points={[[280, ask + 23], [280, 186], [180, 186]]} taken={isMany} />
          <Way points={[[x, ask + 21], [x, 173]]} taken={!isMany} label="no" labelAt={[80, 168]} />
          {print(186)}
          <Way points={[[x, 198], [x, 206]]} />
        </>
      )}
      <Shape kind="oval" x={x} y={218} w={80} h={22} on>end</Shape>
    </Sheet>
  )
}

export const TwelveGlasses = () => <Price teas={12} />
export const FiveGlasses = () => <Price teas={5} />
export const PrintedTooEarly = () => <Price teas={12} printsFirst />
