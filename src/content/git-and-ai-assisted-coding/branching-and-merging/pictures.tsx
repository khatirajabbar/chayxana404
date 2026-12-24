import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const table = 236

function Words({ x, y, size = 18, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size, whiteSpace: 'pre' }}>
      {children}
    </text>
  )
}

// ---- the opening scene: two people write on the same menu ----

export function OnePriceProps({ shot }: { shot: number }) {
  const price = ['3', '31', '31', '31', '31'][shot]
  return (
    <>
      <Note x={0} y={492} lines={[`tea ${price}`]} color={shot === 0 ? 'cream' : 'pink'} />
    </>
  )
}

// ---- commits as dots, and branch names as labels that point to one of them ----

type Dot = { x: number; row: 0 | 1; color?: ThingColor }
type Label = { name: string; x: number; row: 0 | 1; head?: boolean; faded?: boolean }
const rowY = [92, 160]

// The row of `main` is at the bottom. The label with HEAD is where you are, and it is yellow.
function Graph({ dots, links, labels, children }: { dots: Dot[]; links: [number, number][]; labels: Label[]; children?: ReactNode }) {
  return (
    <>
      {links.map(([from, to]) => (
        <path key={`${from}-${to}`} className="scenery-line" d={`M${dots[from].x} ${rowY[dots[from].row]} L${dots[to].x} ${rowY[dots[to].row]}`} fill="none" />
      ))}
      {dots.map(({ x, row, color = 'teal' }) => (
        <circle key={`${x}-${row}`} className="scenery-line" cx={x} cy={rowY[row]} r="14" fill={thingColors[color]} />
      ))}
      {labels.map(({ name, x, row, head, faded }) => (
        <g key={name} opacity={faded ? 0.45 : 1}>
          {/* The upper row has its labels above, the lower one below. */}
          <path className="scenery-line" d={row === 0 ? `M${x} 56 V74` : `M${x} 178 V196`} />
          <Note x={x} y={row === 0 ? 56 : table} lines={[name]} color={head ? 'yellow' : 'cream'} scale={0.95} />
        </g>
      ))}
      {children}
    </>
  )
}

// ---- part 1: a branch is a name ----

export const OnlyMain = () => <Graph dots={[{ x: 170, row: 1 }]} links={[]} labels={[{ name: 'main', x: 170, row: 1, head: true }]} />

export const TwoNames = () => (
  <Graph dots={[{ x: 170, row: 1 }]} links={[]} labels={[{ name: 'main', x: 170, row: 1 }]}>
    <path className="scenery-line" d="M170 90 V142" />
    <Note x={170} y={90} lines={['new-menu']} color="yellow" scale={0.95} />
  </Graph>
)

export const OneMoved = () => (
  <Graph
    dots={[{ x: 100, row: 1 }, { x: 220, row: 0, color: 'orange' }]}
    links={[[0, 1]]}
    labels={[{ name: 'main', x: 100, row: 1 }, { name: 'new-menu', x: 220, row: 0, head: true }]}
  />
)

// ---- part 2: the files in the folder follow the branch ----

function Menu({ x, lines, name, here, color = 'cream' }: { x: number; lines: string[]; name: string; here: boolean; color?: ThingColor }) {
  return (
    <g opacity={here ? 1 : 0.5}>
      <Note x={x} y={64} lines={[name]} color={here ? 'yellow' : 'cream'} scale={0.95} />
      <Note x={x} y={table} lines={lines} color={color} />
    </g>
  )
}
const old = ['tea 2', 'cake 5']
const withCoffee = [...old, 'coffee 4']

export const OnMain = () => (
  <>
    <Menu x={80} name="main" lines={old} here />
    <Menu x={258} name="new-menu" lines={withCoffee} here={false} />
  </>
)
export const OnNewMenu = () => (
  <>
    <Menu x={80} name="main" lines={old} here={false} />
    <Menu x={258} name="new-menu" lines={withCoffee} here />
  </>
)
export const ChangeCameAlong = () => (
  <>
    <Menu x={80} name="main" lines={['tea 3', 'cake 5']} color="pink" here />
    <Menu x={258} name="new-menu" lines={old} here={false} />
    <Arrow from={[204, 110]} to={[136, 110]} />
  </>
)
export const NotAllowed = () => (
  <>
    <Menu x={80} name="main" lines={old} here={false} />
    <Menu x={258} name="new-menu" lines={['tea 3', 'cake 5', 'coffee 4']} color="pink" here />
    <Arrow from={[204, 106]} to={[116, 106]} />
    <Sign x={170} y={132} ok={false} />
  </>
)

// ---- part 3: merging ----

export const FastForward = () => (
  <Graph
    dots={[{ x: 70, row: 1 }, { x: 230, row: 1, color: 'orange' }]}
    links={[[0, 1]]}
    labels={[{ name: 'main', x: 230, row: 1, head: true }]}
  >
    <Arrow from={[92, 214]} to={[180, 214]} />
    <path className="scenery-line" d="M230 124 V142" />
    <Note x={230} y={124} lines={['new-menu']} scale={0.95} />
  </Graph>
)
export const TwoParents = () => (
  <Graph
    dots={[{ x: 40, row: 1 }, { x: 150, row: 0, color: 'orange' }, { x: 150, row: 1, color: 'blue' }, { x: 270, row: 1, color: 'purple' }]}
    links={[[0, 1], [0, 2], [1, 3], [2, 3]]}
    labels={[{ name: 'new-menu', x: 150, row: 0 }, { name: 'main', x: 270, row: 1, head: true }]}
  />
)
export const WrongWay = () => (
  <Graph
    dots={[{ x: 100, row: 1 }, { x: 220, row: 0, color: 'orange' }]}
    links={[[0, 1]]}
    labels={[{ name: 'main', x: 100, row: 1 }, { name: 'new-menu', x: 220, row: 0, head: true }]}
  >
    <Note x={250} y={table} lines={['up to date']} />
  </Graph>
)

// ---- part 4: a conflict ----

export const SameLine = () => (
  <>
    <Note x={76} y={62} lines={['main']} color="yellow" scale={0.95} />
    <Note x={264} y={62} lines={['noxud']} scale={0.95} />
    <Note x={76} y={124} lines={['tea 3']} color="teal" />
    <Note x={264} y={124} lines={['tea 1']} color="pink" />
    <Arrow from={[92, 130]} to={[142, 178]} />
    <Arrow from={[248, 130]} to={[198, 178]} />
    <Note x={170} y={table} lines={['tea ?']} />
  </>
)

export const MarkedFile = () => (
  <>
    {[['<<<<<<< HEAD', '#fff'], ['tea 3', '#a9dcd7'], ['=======', '#fff'], ['tea 1', '#f7bccb'], ['>>>>>>> noxud', '#fff'], ['cake 5', '#fff3d6']].map(([line, color], index) => (
      <g key={line}>
        <path className="scenery-line" d={`M70 ${20 + index * 36} H270 v36 H70 Z`} fill={color} />
        <Words x={84} y={44 + index * 36} middle={false}>{line}</Words>
      </g>
    ))}
  </>
)

export const Agreed = () => (
  <>
    <g opacity="0.45">
      <Note x={76} y={90} lines={['tea 3']} color="teal" />
      <Note x={264} y={90} lines={['tea 1']} color="pink" />
    </g>
    <Arrow from={[92, 98]} to={[132, 142]} />
    <Arrow from={[248, 98]} to={[208, 142]} />
    <Note x={170} y={212} lines={['tea 2', 'cake 5']} color="yellow" />
    <Sign x={284} y={table} ok />
  </>
)

export const BeforeTheMerge = () => (
  <>
    <Note x={76} y={82} lines={['main']} color="yellow" scale={0.95} />
    <Note x={264} y={82} lines={['noxud']} scale={0.95} />
    <Note x={76} y={190} lines={['tea 3', 'cake 5']} color="teal" />
    <Note x={264} y={190} lines={['tea 1', 'cake 5']} color="pink" />
  </>
)

// ---- part 5: a pull request ----

const Cloud = ({ x }: { x: number }) => (
  <path className="scenery-line" transform={`translate(${x} 0)`} d="M-56 200 q-30 -4 -26 -38 q-2 -26 24 -32 q2 -60 56 -58 q46 2 48 52 q30 8 26 38 q-2 36 -36 38 Z" fill="#cfe8f2" />
)

export const BranchPushed = () => (
  <>
    <Note x={62} y={150} lines={['new-menu']} color="yellow" scale={0.95} />
    <Arrow from={[122, 128]} to={[160, 128]} />
    <Cloud x={252} />
    <Note x={252} y={190} lines={['new-menu']} color="yellow" scale={0.95} />
    <Note x={252} y={136} lines={['main']} scale={0.95} />
  </>
)
export const Discussed = () => (
  <>
    <path className="scenery-line" d="M44 44 H296 V236 H44 Z" fill="#fff" />
    <Words x={170} y={74} size={19}>new-menu → main</Words>
    <path className="scenery-line" d="M60 90 H280 v36 H60 Z" fill="#b9dfab" />
    <Words x={76} y={114} middle={false}>+coffee 4</Words>
    <path className="scenery-line" d="M66 144 h64 v26 h-40 l-10 12 v-12 h-14 Z" fill={thingColors.yellow} />
    <path className="scenery-line" d="M106 192 h64 v26 h-14 v12 l-10 -12 h-40 Z" fill={thingColors.teal} />
    <Sign x={246} y={218} ok />
  </>
)
export const CleanedUp = () => (
  <Graph
    dots={[{ x: 40, row: 1 }, { x: 150, row: 0, color: 'orange' }, { x: 270, row: 1, color: 'purple' }]}
    links={[[0, 1], [0, 2], [1, 2]]}
    labels={[{ name: 'new-menu', x: 150, row: 0, faded: true }, { name: 'main', x: 270, row: 1, head: true }]}
  >
    <path className="scenery-line" d="M100 54 L200 30" />
  </Graph>
)
export const StillNeeded = () => (
  <Graph
    dots={[{ x: 100, row: 1 }, { x: 220, row: 0, color: 'orange' }]}
    links={[[0, 1]]}
    labels={[{ name: 'main', x: 100, row: 1, head: true }, { name: 'new-menu', x: 220, row: 0 }]}
  >
    <Sign x={294} y={122} ok={false} />
  </Graph>
)
