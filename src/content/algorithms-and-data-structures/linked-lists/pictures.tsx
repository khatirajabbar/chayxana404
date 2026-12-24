import { Arrow, Note, Sign } from '../../../scenery/props'

// ---- the opening scene: every note says where the next one is, and xəzri blows the second one away ----

export function OpeningProps({ shot }: { shot: number }) {
  // Without the second note nobody knows where the third one is.
  const isGone = shot === 1 || shot === 2
  return (
    <>
      <Note x={-74} y={490} lines={['1']} scale={0.85} />
      <Arrow from={[-50, 472]} to={[-24, 472]} />
      {!isGone && <Note x={0} y={490} lines={['2']} scale={0.85} color="pink" />}
      {!isGone && <Arrow from={[24, 472]} to={[50, 472]} />}
      <Note x={74} y={490} lines={[isGone ? '?' : '3']} scale={0.85} />
    </>
  )
}

// ---- a node: its value on the left, and the link to the next one on the right ----

type Fill = 'white' | 'new' | 'gone'
const fills: Record<Fill, string> = { white: '#fff', new: '#ffc928', gone: '#f39ab0' }

// x is the middle, y the top. The number below is its place in the arrays.
function Node({ x, y, name, place, last = false, fill = 'white' }: { x: number; y: number; name: string; place?: number; last?: boolean; fill?: Fill }) {
  return (
    <g className="scenery-line" transform={`translate(${x} ${y})`}>
      <path d="M-45 0 H45 V42 H-45 Z" fill={fills[fill]} />
      <path d="M20 0 V42" fill="none" />
      <text x="-13" y="27" textAnchor="middle" className="scenery-text" style={{ fontSize: 17 }}>
        {name}
      </text>
      {last ? <path d="M22 40 L43 2" fill="none" /> : <circle cx="32" cy="21" r="4" fill="var(--ink)" />}
      {place !== undefined && (
        <text y="63" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>
          {place}
        </text>
      )}
    </g>
  )
}

// The arrow from the place where the list starts.
const Head = ({ x, y }: { x: number; y: number }) => (
  <>
    <Note x={x} y={y - 32} lines={['head']} color="yellow" scale={0.95} />
    <Arrow from={[x, y - 30]} to={[x, y - 5]} />
  </>
)

const columns = [55, 170, 285]
const Link = ({ from, y = 111 }: { from: number; y?: number }) => <Arrow from={[columns[from] + 34, y]} to={[columns[from + 1] - 49, y]} />

// ---- part 1: following the links ----

export const FromTheHead = () => (
  <>
    <Head x={55} y={90} />
    {['bread', 'tea', 'cake'].map((name, place) => (
      <Node key={name} x={columns[place]} y={90} name={name} place={place} last={place === 2} fill="new" />
    ))}
    <Link from={0} />
    <Link from={1} />
  </>
)
export const FromTheSecond = () => (
  <>
    <Head x={170} y={90} />
    {['bread', 'tea', 'cake'].map((name, place) => (
      <Node key={name} x={columns[place]} y={90} name={name} place={place} last={place === 2} fill={place === 0 ? 'gone' : 'new'} />
    ))}
    <Link from={0} />
    <Link from={1} />
  </>
)
// The places are mixed up, and the links still give the right order.
export const MixedPlaces = () => (
  <>
    <Head x={170} y={90} />
    <Node x={55} y={90} name="cake" place={0} last fill="new" />
    <Node x={170} y={90} name="bread" place={1} fill="new" />
    <Node x={285} y={90} name="tea" place={2} fill="new" />
    <Link from={1} />
    <path d="M317 111 V180 H18 V137" fill="none" className="scenery-line" />
    <path d="M9 150 L18 136 L27 150" fill="none" className="scenery-line" />
  </>
)

// ---- part 2: adding a node ----

export const InTheMiddle = () => (
  <>
    <Node x={62} y={50} name="bread" />
    <Node x={278} y={50} name="tea" last />
    <Node x={170} y={156} name="milk" fill="new" />
    <Arrow from={[94, 71]} to={[134, 152]} />
    <Arrow from={[202, 177]} to={[262, 97]} />
  </>
)
export const AtTheFront = () => (
  <>
    <Head x={55} y={90} />
    <Node x={55} y={90} name="milk" fill="new" />
    <Node x={170} y={90} name="bread" />
    <Node x={285} y={90} name="tea" last />
    <Link from={0} />
    <Link from={1} />
  </>
)
// milk points to itself, and nothing leads to tea anymore.
export const LostTheRest = () => (
  <>
    <Node x={62} y={50} name="bread" />
    <Node x={278} y={50} name="tea" last fill="gone" />
    <Node x={170} y={156} name="milk" fill="new" />
    <Arrow from={[94, 71]} to={[134, 152]} />
    <path d="M202 177 H242 V132 H184 V150" fill="none" className="scenery-line" />
    <path d="M175 139 L184 153 L193 139" fill="none" className="scenery-line" />
    <Sign x={278} y={152} ok={false} />
  </>
)

// ---- part 3: removing a node ----

export const WithoutTheMiddle = () => (
  <>
    <Node x={55} y={100} name="bread" />
    <Node x={170} y={100} name="tea" fill="gone" />
    <Node x={285} y={100} name="cake" last />
    <path d="M87 121 V66 H278 V92" fill="none" className="scenery-line" />
    <path d="M269 81 L278 95 L287 81" fill="none" className="scenery-line" />
  </>
)
export const WithoutTheFirst = () => (
  <>
    <Head x={170} y={90} />
    <Node x={55} y={90} name="bread" fill="gone" />
    <Node x={170} y={90} name="tea" />
    <Node x={285} y={90} name="cake" last />
    <Link from={1} />
  </>
)
export const WithoutTheLast = () => (
  <>
    <Node x={55} y={100} name="bread" />
    <Node x={170} y={100} name="tea" last />
    <Node x={285} y={100} name="cake" last fill="gone" />
    <Link from={0} y={121} />
  </>
)

// ---- part 4: three kinds of lists ----

const Three = ({ last }: { last: boolean }) => (
  <>
    {['bread', 'tea', 'cake'].map((name, place) => (
      <Node key={name} x={columns[place]} y={90} name={name} last={last && place === 2} />
    ))}
    <Link from={0} />
    <Link from={1} />
  </>
)
export const Singly = () => <Three last />
export const Doubly = () => (
  <>
    <Three last />
    {[1, 2].map((place) => (
      <g key={place}>
        <path d={`M${columns[place] - 24} 134 V162 H${columns[place - 1] + 4} V142`} fill="none" className="scenery-line" />
        <path d={`M${columns[place - 1] - 5} 151 l9 -14 l9 14`} fill="none" className="scenery-line" />
      </g>
    ))}
  </>
)
export const Circular = () => (
  <>
    <Three last={false} />
    <path d="M317 111 V176 H40 V142" fill="none" className="scenery-line" />
    <path d="M31 151 L40 137 L49 151" fill="none" className="scenery-line" />
  </>
)

// ---- part 5: the ready list of C# ----

const Ready = ({ names, added }: { names: string[]; added: number }) => {
  const left = 170 - ((names.length - 1) * 115) / 2
  return (
    <>
      {names.map((name, place) => (
        <g key={name}>
          <Node x={left + place * 115} y={100} name={name} last={place === names.length - 1} fill={place === added ? 'new' : 'white'} />
          {place > 0 && <Arrow from={[left + place * 115 - 81, 121]} to={[left + place * 115 - 49, 121]} />}
        </g>
      ))}
    </>
  )
}
export const AddedFirst = () => <Ready names={['bread', 'tea']} added={0} />
export const AddedLast = () => <Ready names={['tea', 'cake']} added={1} />
export const AddedAfter = () => <Ready names={['bread', 'tea', 'cake']} added={1} />
