import { Arrow, Note, Sign } from '../../../scenery/props'

// ---- the opening scene: three hooks, and the first one has number 0 ----

const things = ['#ee7d3b', '#1f9a86', '#8d60a9']

export function OpeningProps({ shot }: { shot: number }) {
  // Hook 1 is empty once its scarf was handed out, and hook 0 when kamran gets his coat.
  const gone = [-1, 1, 1, 1, 0][shot]
  return (
    <g className="scenery-line scenery-line-thin" transform="translate(0 446)">
      <path d="M-78 -8 H78 V8 H-78 Z" fill="var(--wood-dark)" />
      {things.map((color, hook) => (
        <g key={hook} transform={`translate(${-50 + hook * 50} 8)`}>
          <path d="M0 0 v7" fill="none" />
          {hook !== gone && <path d="M-7 7 H7 L18 20 L12 26 V44 H-12 V26 L-18 20 Z" fill={color} />}
          <text y="-3" textAnchor="middle" className="scenery-text" style={{ fontSize: 14, fill: '#fff8e7' }}>
            {hook}
          </text>
        </g>
      ))}
    </g>
  )
}

// ---- an array: places next to each other, with their numbers below ----

const width = 52
const height = 44

type Color = 'found' | 'wrong' | 'moved'
const colors: Record<Color, string> = { found: '#ffc928', wrong: '#f39ab0', moved: '#9ed08d' }

// The middle of place number i in a row with this many places.
const middle = (place: number, count: number) => 170 + (place - (count - 1) / 2) * width

function Row({ y, values, marked = {}, numbers = true }: { y: number; values: number[]; marked?: Record<number, Color>; numbers?: boolean }) {
  return (
    <g className="scenery-line">
      {values.map((value, place) => (
        <g key={place} transform={`translate(${middle(place, values.length)} ${y})`}>
          <path d={`M${-width / 2} 0 h${width} v${height} h${-width} Z`} fill={marked[place] ? colors[marked[place]] : '#fff'} />
          <text y="30" textAnchor="middle" className="scenery-text" style={{ fontSize: 22 }}>
            {value}
          </text>
          {numbers && (
            <text y="66" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>
              {place}
            </text>
          )}
        </g>
      ))}
    </g>
  )
}

// ---- part 1: a place and its index ----

const hooks = [40, 12, 7, 25]

const OneHook = ({ index }: { index: number }) => (
  <>
    <Note x={170} y={86} lines={[`hooks[${index}]`]} />
    <Row y={120} values={hooks} marked={{ [index]: 'found' }} />
  </>
)

export const FirstHook = () => <OneHook index={0} />
export const LastHook = () => <OneHook index={3} />
export const NoSuchHook = () => (
  <>
    <Note x={132} y={86} lines={['hooks[4]']} color="pink" />
    <Sign x={288} y={98} ok={false} />
    <g transform="translate(-38 0)">
      <Row y={120} values={hooks} />
    </g>
    <path d="M262 120 h52 v44 h-52 Z" fill="none" strokeDasharray="6 8" className="scenery-line" />
    <text x="288" y="186" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>
      4
    </text>
  </>
)
export const ChangedHook = () => (
  <>
    <Note x={170} y={86} lines={['hooks[1] = 99']} />
    <Row y={120} values={[40, 99, 7, 25]} marked={{ 1: 'found' }} />
  </>
)

// ---- part 2: walking through ----

// The arcs show how i goes from place to place.
const Walk = ({ count }: { count: number }) => (
  <g className="scenery-line" fill="none">
    {Array.from({ length: count }, (_, step) => {
      const x = middle(step, 3)
      return (
        <g key={step}>
          <path d={`M${x + 4} 108 q${width / 2 - 4} -36 ${width - 8} 0`} />
          <path d={`M${x + width - 16} 104 l12 4 l2 -13`} />
        </g>
      )
    })}
  </g>
)

export const AllThree = () => (
  <>
    <Note x={170} y={62} lines={['i = 0, 1, 2']} />
    <Walk count={2} />
    <Row y={116} values={[3, 8, 5]} marked={{ 0: 'found', 1: 'found', 2: 'found' }} />
  </>
)
export const OneTooFar = () => (
  <>
    <Note x={170} y={62} lines={['i = 0, 1, 2, 3']} color="pink" />
    <Walk count={3} />
    <Row y={116} values={[3, 8, 5]} marked={{ 0: 'found', 1: 'found', 2: 'found' }} />
    <Sign x={278} y={166} ok={false} />
  </>
)
export const Biggest = () => (
  <>
    <Note x={170} y={62} lines={['most: 3, 8, 8']} />
    <Walk count={2} />
    <Row y={116} values={[3, 8, 5]} marked={{ 1: 'found' }} />
  </>
)

// ---- part 3: searching ----

// Pink places were checked and are not the one. The yellow one is it.
function Search({ wanted, checked, found }: { wanted: number; checked: number; found: boolean }) {
  const marked: Record<number, Color> = {}
  for (let place = 0; place < checked; place++) marked[place] = 'wrong'
  if (found) marked[checked - 1] = 'found'
  return (
    <>
      <Note x={96} y={86} lines={[`wanted ${wanted}`]} color="yellow" />
      <Note x={252} y={86} lines={[`checked ${checked}`]} />
      <Row y={120} values={hooks} marked={marked} />
    </>
  )
}

export const FoundAtOnce = () => <Search wanted={40} checked={1} found />
export const FoundAtTheEnd = () => <Search wanted={25} checked={4} found />
export const NotFound = () => <Search wanted={99} checked={4} found={false} />

// ---- parts 4 and 5: before and after, with an arrow for every value that moved ----

function BeforeAfter({ before, after, moves, marked }: { before: number[]; after: number[]; moves: [number, number][]; marked: Record<number, Color> }) {
  return (
    <>
      <Row y={24} values={before} numbers={false} />
      {moves.map(([from, to]) => (
        <Arrow key={from} from={[middle(from, before.length), 74]} to={[middle(to, before.length), 128]} />
      ))}
      <Row y={134} values={after} marked={marked} />
    </>
  )
}

const line = [4, 7, 9, 0]
export const InsertMiddle = () => <BeforeAfter before={line} after={[4, 5, 7, 9]} moves={[[1, 2], [2, 3]]} marked={{ 1: 'found', 2: 'moved', 3: 'moved' }} />
export const InsertFront = () => <BeforeAfter before={line} after={[5, 4, 7, 9]} moves={[[0, 1], [1, 2], [2, 3]]} marked={{ 0: 'found', 1: 'moved', 2: 'moved', 3: 'moved' }} />
export const InsertEnd = () => <BeforeAfter before={line} after={[4, 7, 9, 5]} moves={[]} marked={{ 3: 'found' }} />
export const Overwritten = () => <BeforeAfter before={line} after={[4, 5, 7, 7]} moves={[[1, 2]]} marked={{ 1: 'found', 2: 'moved', 3: 'wrong' }} />

const full = [4, 7, 9, 2]
export const DeleteFirst = () => <BeforeAfter before={full} after={[7, 9, 2, 2]} moves={[[1, 0], [2, 1], [3, 2]]} marked={{ 0: 'moved', 1: 'moved', 2: 'moved', 3: 'wrong' }} />
export const DeleteThird = () => <BeforeAfter before={full} after={[4, 7, 2, 2]} moves={[[3, 2]]} marked={{ 2: 'moved', 3: 'wrong' }} />
export const DeleteLast = () => <BeforeAfter before={full} after={full} moves={[]} marked={{ 3: 'wrong' }} />
