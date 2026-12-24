import { Note, Sign } from '../../../scenery/props'

type Point = [x: number, y: number]

const Line = ({ from, to }: { from: Point; to: Point }) => (
  <path d={`M${from.join(' ')} L${to.join(' ')}`} fill="none" className="scenery-line" />
)

// ---- the opening scene: a long list on papers, and then the same as a tree ----

export function OpeningProps({ shot }: { shot: number }) {
  if (shot < 3) {
    return [1, 2, 3, 4, 5, 6].map((line, place) => (
      <Note key={line} x={-85 + place * 34} y={492} lines={[String(line)]} color={line <= shot * 2 ? 'orange' : 'cream'} scale={0.7} />
    ))
  }
  const [root, left, right]: Point[] = [[0, 468], [-46, 492], [46, 492]]
  return (
    <g className="scenery-line-thin">
      <Line from={root} to={left} />
      <Line from={root} to={right} />
      {[root, left, right].map(([x, y]) => (
        <circle key={x} cx={x} cy={y - 8} r="13" fill={x > 0 ? '#ffc928' : '#fff8e7'} className="scenery-line" />
      ))}
    </g>
  )
}

// ---- parts 1 and 2: the menu as a tree ----

type Name = 'menu' | 'drinks' | 'sweets' | 'tea' | 'milk' | 'juice' | 'cake'
const spots: Record<Name, Point> = {
  menu: [170, 24], drinks: [98, 104], sweets: [272, 104], tea: [42, 184], milk: [122, 184], juice: [202, 184], cake: [288, 184],
}
const branches: [Name, Name][] = [['menu', 'drinks'], ['menu', 'sweets'], ['drinks', 'tea'], ['drinks', 'milk'], ['sweets', 'cake']]

// `path` is a way through the tree that is drawn in red.
function Menu({ yellow, path = [], juice = false }: { yellow: Name[]; path?: Name[]; juice?: boolean }) {
  const lines: [Name, Name][] = juice ? [...branches, ['drinks', 'juice']] : branches
  const names = (Object.keys(spots) as Name[]).filter((name) => juice || name !== 'juice')
  return (
    <>
      {lines.map(([parent, child]) => {
        const isRed = path.includes(parent) && path.includes(child)
        return (
          <path
            key={child}
            d={`M${spots[parent].join(' ')} L${spots[child].join(' ')}`}
            className="scenery-line"
            style={isRed ? { stroke: '#d8432f', strokeWidth: 8 } : undefined}
          />
        )
      })}
      {names.map((name) => (
        <Note key={name} x={spots[name][0]} y={spots[name][1] + 20} lines={[name]} color={yellow.includes(name) ? 'yellow' : 'cream'} scale={0.95} />
      ))}
    </>
  )
}
export const Root = () => <Menu yellow={['menu']} />
export const Parent = () => <Menu yellow={['drinks']} />
export const Leaves = () => <Menu yellow={['tea', 'milk', 'cake']} />
export const DepthOfTea = () => <Menu yellow={['tea']} path={['menu', 'drinks', 'tea']} />
export const Height = () => <Menu yellow={['menu']} path={['menu', 'sweets', 'cake']} />
export const ThreeChildren = () => <Menu yellow={['juice']} juice />

// ---- parts 3 to 5: trees of numbers ----

type Circle = { value: number; at: Point; under?: number }
type Fill = 'way' | 'found'

function Numbers({ circles, fill = {}, radius = 22 }: { circles: Circle[]; fill?: Record<number, Fill>; radius?: number }) {
  const place = (value: number) => circles.find((circle) => circle.value === value)!.at
  return (
    <>
      {circles.map(({ value, at, under }) => under !== undefined && <Line key={value} from={place(under)} to={at} />)}
      {circles.map(({ value, at: [x, y] }) => (
        <g key={value} className="scenery-line">
          <circle cx={x} cy={y} r={radius} fill={fill[value] === 'found' ? '#ffc928' : fill[value] === 'way' ? '#f5b08a' : '#fff'} />
          <text x={x} y={y + 7} textAnchor="middle" className="scenery-text" style={{ fontSize: 20 }}>
            {value}
          </text>
        </g>
      ))}
    </>
  )
}

const five: Circle[] = [
  { value: 8, at: [170, 34] },
  { value: 3, at: [96, 100], under: 8 },
  { value: 10, at: [244, 100], under: 8 },
  { value: 1, at: [52, 166], under: 3 },
  { value: 6, at: [140, 166], under: 3 },
]

export const FindSix = () => <Numbers circles={five} fill={{ 8: 'way', 3: 'way', 6: 'found' }} />
export const FindTen = () => <Numbers circles={five} fill={{ 8: 'way', 10: 'found' }} />
export const FindSeven = () => (
  <>
    <Line from={[140, 166]} to={[182, 214]} />
    <Numbers circles={five} fill={{ 8: 'way', 3: 'way', 6: 'way' }} />
    <Sign x={196} y={244} ok={false} scale={0.8} />
  </>
)

// The numbers under the tree are the order of the visits.
const Order = ({ visits }: { visits: string }) => (
  <>
    <Numbers circles={five} />
    <Note x={246} y={236} lines={[visits]} color="yellow" />
  </>
)
export const PreOrder = () => <Order visits="8 3 1 6 10" />
export const InOrder = () => <Order visits="1 3 6 8 10" />
export const PostOrder = () => <Order visits="1 6 3 10 8" />
export const LevelOrder = () => <Order visits="8 3 10 1 6" />

const seven: Circle[] = [
  { value: 4, at: [170, 44] },
  { value: 2, at: [90, 116], under: 4 },
  { value: 6, at: [250, 116], under: 4 },
  { value: 1, at: [48, 190], under: 2 },
  { value: 3, at: [130, 190], under: 2 },
  { value: 5, at: [210, 190], under: 6 },
  { value: 7, at: [292, 190], under: 6 },
]
export const Balanced = () => <Numbers circles={seven} fill={{ 4: 'way', 6: 'way', 7: 'found' }} />

const stairs: Circle[] = [1, 2, 3, 4, 5, 6, 7].map((value, step) => ({
  value, at: [34 + step * 45, 24 + step * 32], under: step === 0 ? undefined : value - 1,
}))
export const LikeAList = () => (
  <Numbers circles={stairs} radius={17} fill={{ 1: 'way', 2: 'way', 3: 'way', 4: 'way', 5: 'way', 6: 'way', 7: 'found' }} />
)

export const InOrderSet = () => (
  <>
    <Note x={96} y={110} lines={['5', '1', '3']} />
    <path d="M136 82 H196 m-13 -9 l13 9 l-13 9" fill="none" className="scenery-line" />
    <Note x={236} y={110} lines={['1', '3', '5']} color="yellow" />
  </>
)
