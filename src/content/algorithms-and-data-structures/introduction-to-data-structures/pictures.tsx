import type { ReactNode } from 'react'
import { Arrow, Crate, Jar, Note } from '../../../scenery/props'

const table = 236

// ---- the opening scene: orders in a pile, so the first one is at the bottom ----

// One order lying flat in the pile.
const Flat = ({ y, number, x = 0 }: { y: number; number: number; x?: number }) => (
  <g className="scenery-line scenery-line-thin" transform={`translate(${x} ${y})`}>
    <path d="M-34 0 V-15 H34 V0 Z" fill={number === 1 ? '#f39ab0' : '#fff8e7'} />
    <text y="-3" textAnchor="middle" className="scenery-text" style={{ fontSize: 13 }}>
      {number}
    </text>
  </g>
)

export function OpeningProps({ shot }: { shot: number }) {
  if (shot === 4) {
    return [1, 2, 4, 5].map((number, place) => (
      <Note key={number} x={-54 + place * 36} y={492} lines={[String(number)]} color={number === 1 ? 'pink' : 'cream'} scale={0.75} />
    ))
  }
  // Order 3 is served from the top, and then 4 and 5 are put on top.
  const pile = [[1, 2, 3], [1, 2], [1, 2, 4, 5], [1, 2, 4, 5]][shot]
  return pile.map((number, place) => <Flat key={number} x={place % 2 ? 3 : -2} y={492 - place * 15} number={number} />)
}

// ---- small drawings only this lesson needs ----

const Line = ({ from, to }: { from: [number, number]; to: [number, number] }) => (
  <path d={`M${from.join(' ')} L${to.join(' ')}`} fill="none" className="scenery-line" />
)

// ---- part 1: many values, one name ----

export const ThreeVariables = () => (
  <>
    <Note x={170} y={76} lines={['2 + 5 + 1 = 8']} color="yellow" />
    <Jar x={54} y={table} name="order1" value="2" />
    <Jar x={156} y={table} name="order2" value="5" />
    <Jar x={258} y={table} name="order3" value="1" />
  </>
)

function Orders({ values, total }: { values: string[]; total: string }) {
  const left = 170 - ((values.length - 1) * 60) / 2
  return (
    <>
      <Note x={100} y={90} lines={['orders']} color="yellow" />
      <Note x={234} y={90} lines={[`total = ${total}`]} />
      {values.map((value, place) => (
        <Crate key={place} x={left + place * 60} y={192} label={String(place)}>
          {value}
        </Crate>
      ))}
    </>
  )
}

export const ThreeInArray = () => <Orders values={['2', '5', '1']} total="8" />
export const FiveInArray = () => <Orders values={['2', '5', '1', '4', '3']} total="15" />

// ---- part 2: who comes out first ----

export const FirstInLine = () => (
  <>
    <Arrow from={[62, 126]} to={[14, 126]} />
    <Note x={122} y={146} lines={['kamran']} color="yellow" />
    <Note x={232} y={146} lines={['dolma']} />
    <Arrow from={[330, 126]} to={[288, 126]} />
  </>
)

export const TopOfPile = () => (
  <>
    <Note x={150} y={210} lines={['red']} scale={1.25} color="red" />
    <Note x={150} y={157} lines={['blue']} scale={1.25} color="blue" />
    <Arrow from={[150, 94]} to={[150, 46]} />
  </>
)

export const AnyTable = () => (
  <>
    <Note x={170} y={90} lines={['tables[2]']} />
    {['4', '2', '6'].map((value, place) => (
      <Crate key={place} x={110 + place * 60} y={192} label={String(place)} color={place === 2 ? 'yellow' : undefined}>
        {value}
      </Crate>
    ))}
  </>
)

// ---- part 3: the shape ----

export const Chain = () => (
  <>
    <Note x={50} y={150} lines={['bread']} />
    <Arrow from={[94, 128]} to={[122, 128]} />
    <Note x={156} y={150} lines={['tea']} />
    <Arrow from={[190, 128]} to={[218, 128]} />
    <Note x={258} y={150} lines={['cake']} />
  </>
)

export const MenuTree = () => (
  <>
    <Line from={[170, 40]} to={[92, 110]} />
    <Line from={[170, 40]} to={[262, 110]} />
    <Line from={[92, 120]} to={[46, 200]} />
    <Line from={[92, 120]} to={[136, 200]} />
    <Line from={[262, 120]} to={[262, 200]} />
    <Note x={170} y={56} lines={['menu']} color="yellow" />
    <Note x={92} y={136} lines={['drinks']} color="orange" />
    <Note x={262} y={136} lines={['sweets']} color="orange" />
    <Note x={46} y={216} lines={['tea']} />
    <Note x={136} y={216} lines={['milk']} />
    <Note x={262} y={216} lines={['cake']} />
  </>
)

export const FriendsGraph = () => (
  <>
    <Line from={[170, 60]} to={[70, 170]} />
    <Line from={[70, 170]} to={[262, 170]} />
    <Line from={[262, 170]} to={[170, 60]} />
    <Note x={170} y={76} lines={['samo']} color="yellow" />
    <Note x={70} y={192} lines={['lale']} color="yellow" />
    <Note x={262} y={192} lines={['kamran']} color="yellow" />
  </>
)

// ---- part 4: what an operation costs ----

// A small place with one value.
const Cell = ({ x, fill = '#fff', children }: { x: number; fill?: string; children: ReactNode }) => (
  <g className="scenery-line scenery-line-thin" transform={`translate(${x} 150)`}>
    <path d="M0 0 h28 v40 h-28 Z" fill={fill} />
    <text x="14" y="27" textAnchor="middle" className="scenery-text" style={{ fontSize: 19 }}>
      {children}
    </text>
  </g>
)

// Eight teas. In an array they stand side by side, and in a linked list there are links between them.
function Teas({ values, linked = false, marked, color, cost }: { values: number[]; linked?: boolean; marked: (place: number) => boolean; color: string; cost: string }) {
  const step = linked ? 37 : 28
  const left = 170 - (values.length * step - (linked ? 9 : 0)) / 2
  return (
    <>
      <Note x={170} y={100} lines={[cost]} color="yellow" />
      {values.map((value, place) => (
        <g key={value}>
          {linked && place > 0 && <Line from={[left + place * step - 9, 170]} to={[left + place * step, 170]} />}
          <Cell x={left + place * step} fill={marked(place) ? color : '#fff'}>
            {value}
          </Cell>
        </g>
      ))}
    </>
  )
}

const teas = [1, 2, 3, 4, 5, 6, 7, 8]
export const ArrayAccess = () => <Teas values={teas} marked={(place) => place === 6} color="#ffc928" cost="1" />
export const ListAccess = () => <Teas values={teas} linked marked={(place) => place <= 6} color="#ffc928" cost="7" />
export const ArrayFront = () => <Teas values={[9, ...teas]} marked={(place) => place > 0} color="#f39ab0" cost="8 + 1" />
export const ListFront = () => <Teas values={[9, ...teas]} linked marked={(place) => place === 0} color="#ffc928" cost="1" />

// ---- part 5: choosing ----

export const UndoPile = () => (
  <>
    <Note x={150} y={210} lines={['tea']} scale={1.2} />
    <Note x={150} y={156} lines={['tae']} scale={1.2} color="pink" />
    <Arrow from={[150, 96]} to={[150, 48]} />
  </>
)

export const PriceByName = () => (
  <>
    {[['tea', '2'], ['cake', '5']].map(([name, price], row) => (
      <g key={name}>
        <Note x={86} y={104 + row * 84} lines={[name]} color={name === 'cake' ? 'yellow' : 'cream'} />
        <Arrow from={[132, 84 + row * 84]} to={[188, 84 + row * 84]} />
        <Crate x={230} y={112 + row * 84} color={name === 'cake' ? 'yellow' : undefined}>
          {price}
        </Crate>
      </g>
    ))}
  </>
)

export const ByNumber = () => (
  <>
    {['4', '2', '6'].map((value, place) => (
      <Crate key={place} x={110 + place * 60} y={170} label={String(place)} color={place === 1 ? undefined : 'yellow'}>
        {value}
      </Crate>
    ))}
  </>
)
