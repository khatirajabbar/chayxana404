import type { ReactNode } from 'react'
import { Arrow, Note, Plate, Sign } from '../../../scenery/props'

// ---- the opening scene: a pile of plates, and somebody pulls out the one at the bottom ----

export function OpeningProps({ shot }: { shot: number }) {
  if (shot < 2) return [0, 1, 2, 3].map((plate) => <Plate key={plate} x={0} y={492 - plate * 9} scale={0.75} />)
  return (
    <>
      <Plate x={-84} y={492} scale={0.75} />
      {/* The broken ones. */}
      <g className="scenery-line scenery-line-thin">
        {[-34, 8, 48, 84].map((x, piece) => (
          <path key={x} d={`M${x} 492 l${piece % 2 ? 6 : -4} -16 l20 5 l6 11 Z`} fill="#fff8e7" />
        ))}
      </g>
    </>
  )
}

// ---- boxes for values ----

type Fill = 'white' | 'out' | 'gone' | 'new'
const fills: Record<Fill, string> = { white: '#fff', out: '#ffc928', gone: '#f39ab0', new: '#9ed08d' }

const Box = ({ x, y, width = 52, fill = 'white', children }: { x: number; y: number; width?: number; fill?: Fill; children: ReactNode }) => (
  <g className="scenery-line" transform={`translate(${x} ${y})`}>
    <path d={`M${-width / 2} 0 h${width} v40 h${-width} Z`} fill={fills[fill]} />
    <text y="27" textAnchor="middle" className="scenery-text" style={{ fontSize: 19 }}>
      {children}
    </text>
  </g>
)

const Word = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>
    {children}
  </text>
)

// A pile that stands on y = 236. The first value is at the bottom.
const Pile = ({ x, values, width = 84, top = 'white' }: { x: number; values: string[]; width?: number; top?: Fill }) => (
  <>
    {values.map((value, place) => (
      <Box key={value} x={x} y={196 - place * 40} width={width} fill={place === values.length - 1 ? top : 'white'}>
        {value}
      </Box>
    ))}
  </>
)

// ---- part 1: a stack ----

export const Popped = () => (
  <>
    <Pile x={100} values={['red']} />
    <Arrow from={[100, 184]} to={[196, 116]} />
    <Box x={246} y={84} width={84} fill="out">blue</Box>
  </>
)
export const Peeked = () => (
  <>
    <Pile x={100} values={['red', 'blue']} top="out" />
    <Arrow from={[238, 176]} to={[152, 176]} />
    <Note x={272} y={194} lines={['Peek']} scale={0.95} />
  </>
)
export const Reversed = () => (
  <>
    <Pile x={70} values={['a', 'b', 'c']} width={52} top="out" />
    <Arrow from={[112, 176]} to={[158, 176]} />
    {['c', 'b', 'a'].map((letter, place) => (
      <Box key={letter} x={196 + place * 52} y={156} fill="out">
        {letter}
      </Box>
    ))}
  </>
)

// ---- part 2: a queue. The front is on the left ----

const Line = ({ values }: { values: string[] }) => (
  <>
    {values.map((value, place) => (
      <Box key={value} x={82 + place * 84} y={110} width={84} fill={place === 0 ? 'out' : 'white'}>
        {value}
      </Box>
    ))}
  </>
)
export const AllServed = () => (
  <>
    <Arrow from={[74, 98]} to={[30, 62]} />
    <Line values={['lale', 'samo', 'noxud']} />
  </>
)
export const CameLate = () => (
  <>
    <Box x={62} y={34} width={84} fill="out">lale</Box>
    <Box x={150} y={34} width={84} fill="out">samo</Box>
    <Box x={82} y={130} width={84}>noxud</Box>
    <Arrow from={[204, 150]} to={[134, 150]} />
  </>
)
export const LookedOnly = () => (
  <>
    <Note x={82} y={74} lines={['Peek']} scale={0.95} />
    <Arrow from={[82, 76]} to={[82, 104]} />
    <Line values={['lale', 'samo']} />
  </>
)

// ---- parts 3 and 4: the same inside an array ----

const middle = (place: number) => 112 + place * 58

// Three places of an array, and a pointer to one of them.
const Places = ({ values, fill = {}, name, at }: { values: number[]; fill?: Record<number, Fill>; name: string; at: number }) => (
  <>
    {values.map((value, place) => (
      <g key={place}>
        <Box x={middle(place)} y={110} width={58} fill={fill[place]}>
          {value}
        </Box>
        <Word x={middle(place)} y={174}>{String(place)}</Word>
      </g>
    ))}
    <Note x={middle(at)} y={72} lines={[name]} color="yellow" scale={0.95} />
    <Arrow from={[middle(at), 74]} to={[middle(at), 104]} />
  </>
)
export const PushedInArray = () => <Places values={[7, 4, 0]} fill={{ 0: 'new', 1: 'new' }} name="top" at={2} />
export const PoppedInArray = () => <Places values={[7, 4, 0]} fill={{ 1: 'out' }} name="top" at={1} />
export const FullArray = () => (
  <>
    <Places values={[7, 4, 9]} name="top" at={3} />
    <Sign x={288} y={156} ok={false} />
  </>
)

// From the last place back to place 0.
const WayRound = () => (
  <>
    <path d="M228 184 V208 H112 V190" fill="none" className="scenery-line" />
    <path d="M103 198 L112 184 L121 198" fill="none" className="scenery-line" />
  </>
)
export const BackToZero = () => (
  <>
    <Places values={[7, 4, 9]} fill={{ 2: 'new' }} name="back" at={0} />
    <WayRound />
  </>
)
export const FreePlaceUsed = () => <Places values={[5, 4, 9]} fill={{ 0: 'new' }} name="front" at={1} />
export const ServedRound = () => (
  <>
    <Places values={[5, 4, 9]} fill={{ 0: 'out', 1: 'out', 2: 'out' }} name="front" at={1} />
    <WayRound />
  </>
)

// ---- part 5: where they are used ----

const Parentheses = ({ text, ok }: { text: string; ok: boolean }) => (
  <>
    <Note x={96} y={120} lines={[text]} scale={1.4} />
    <Sign x={96} y={206} ok={ok} />
    {/* The stack at the end: it should be empty. */}
    <path d="M216 120 V236 H300 V120" fill="none" className="scenery-line" />
    {!ok && <Box x={258} y={194} fill="gone">(</Box>}
  </>
)
export const Closed = () => <Parentheses text="(())" ok />
export const LeftOpen = () => <Parentheses text="(()" ok={false} />
export const CallStack = () => (
  <>
    <Pile x={130} values={['MakeTea', 'Boil']} width={120} top="out" />
    <Arrow from={[130, 148]} to={[130, 98]} />
  </>
)
