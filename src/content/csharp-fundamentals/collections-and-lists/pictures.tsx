import type { ReactNode } from 'react'
import { Arrow, Jar, Note, Sign } from '../../../scenery/props'
import type { ThingColor } from '../../../scenery/Thing'

// ---- the opening scene: a notebook with three lines, and at last a roll of paper that grows ----

export function NotebookProps({ shot }: { shot: number }) {
  const names = ['samo', 'xezri', 'noxud', 'kamran', 'lale']
  // In the first shots the notebook has three lines, after copying it has four.
  const lines = shot < 3 ? 3 : shot < 5 ? 4 : 5
  return (
    <g className="scenery-line">
      <path d={`M-84 493 V458 H${-84 + lines * 42} V493 Z`} fill={shot === 5 ? '#9ed08d' : '#fff3d6'} />
      {names.slice(0, lines).map((name, index) => (
        <g key={name}>
          {index > 0 && <path d={`M${-84 + index * 42} 458 V493`} strokeWidth="2" />}
          <text x={-63 + index * 42} y="482" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>{name[0]}</text>
        </g>
      ))}
      {shot === 5 && <circle cx="140" cy="476" r="16" fill="#fff8e7" />}
    </g>
  )
}

// ---- a list: values under each other, with their index on the left ----

type Row = { text: string; color?: ThingColor; gone?: boolean }

function Column({ rows, x = 170, y = 14, numbers = true, children }: { rows: Row[]; x?: number; y?: number; numbers?: boolean; children?: ReactNode }) {
  let next = 0
  return (
    <>
      {rows.map(({ text, color = 'cream', gone }, row) => {
        // A value that is gone has no index any more.
        const index = gone ? undefined : next++
        return (
          <g key={row} opacity={gone ? 0.5 : undefined}>
            <Note x={x} y={y + 42 + row * 52} lines={[text]} color={color} />
            {gone && <path className="scenery-line" d={`M${x - 46} ${y + 21 + row * 52} h92`} strokeWidth="4" />}
            {numbers && !gone && (
              <text x={x - 66} y={y + 28 + row * 52} textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>{index}</text>
            )}
          </g>
        )
      })}
      {children}
    </>
  )
}

const Count = ({ value, x = 284, y = 60 }: { value: number; x?: number; y?: number }) => <Note x={x} y={y} lines={[`Count: ${value}`]} color="green" />

// ---- part 1: a list grows ----

export const TwoOrders = () => <Column x={120} y={40} rows={[{ text: 'tea', color: 'yellow' }, { text: 'cake' }]}><Count value={2} x={256} y={110} /></Column>
export const JamAdded = () => <Column x={120} y={40} rows={[{ text: 'tea' }, { text: 'cake' }, { text: 'jam', color: 'yellow' }]}><Count value={3} x={256} y={110} /></Column>
export const NoNumbers = () => (
  <Column x={90} y={60} rows={[{ text: 'tea' }, { text: 'cake' }]}>
    <Note x={264} y={104} lines={['5']} color="pink" />
    <Arrow from={[234, 84]} to={[148, 84]} />
    <Sign x={264} y={190} ok={false} />
  </Column>
)
export const NoThird = () => (
  <Column x={120} y={20} rows={[{ text: 'tea' }, { text: 'cake' }]}>
    <path className="scenery-line" d="M80 128 h80 v42 h-80 Z" fill="none" strokeDasharray="7 9" />
    <text x="54" y="156" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>2</text>
    <Sign x={210} y={175} ok={false} />
  </Column>
)

// ---- part 2: in the middle of the line ----

export const DolmaFirst = () => (
  <Column x={120} y={40} rows={[{ text: 'dolma', color: 'yellow' }, { text: 'samo' }, { text: 'lale' }]}>
    <Arrow from={[230, 86]} to={[230, 186]} />
  </Column>
)
export const SamoLeft = () => (
  <Column x={120} y={40} rows={[{ text: 'dolma' }, { text: 'samo', color: 'pink', gone: true }, { text: 'lale', color: 'yellow' }]}>
    <Arrow from={[230, 186]} to={[230, 100]} />
  </Column>
)
export const FirstLeft = () => (
  <Column x={120} y={40} rows={[{ text: 'dolma', color: 'pink', gone: true }, { text: 'samo', color: 'yellow' }, { text: 'lale' }]}>
    <Arrow from={[230, 186]} to={[230, 86]} />
  </Column>
)
export const OneSamoStays = () => (
  <Column x={120} y={40} rows={[{ text: 'samo', color: 'pink', gone: true }, { text: 'lale' }, { text: 'samo', color: 'yellow' }]} />
)

// ---- part 3: walking and searching ----

export const SumOfAll = () => (
  <Column x={70} y={32} numbers={false} rows={[{ text: '3' }, { text: '1' }, { text: '2' }]}>
    <Arrow from={[114, 105]} to={[186, 125]} />
    <Jar x={246} y={186} name="sum" value="6" color="green" />
  </Column>
)
export const InOrder = () => (
  <>
    <Column x={84} y={32} rows={[{ text: '3' }, { text: '1' }, { text: '2' }]} numbers={false} />
    <Arrow from={[130, 105]} to={[204, 105]} />
    <Column x={250} y={32} rows={[{ text: '1', color: 'yellow' }, { text: '2', color: 'yellow' }, { text: '3', color: 'yellow' }]} numbers={false} />
  </>
)
export const WhoIsHere = () => (
  <Column x={104} y={50} rows={[{ text: 'samo' }, { text: 'lale', color: 'yellow' }]}>
    <Note x={256} y={92} lines={['lale: 1']} color="green" />
    <Note x={256} y={160} lines={['xezri ?']} color="pink" />
  </Column>
)

// ---- part 4: a dictionary ----

function Prices({ rows, children }: { rows: { name: string; price: string; color?: ThingColor }[]; children?: ReactNode }) {
  return (
    <>
      {rows.map(({ name, price, color = 'cream' }, index) => (
        <g key={name}>
          <Note x={92} y={62 + index * 64} lines={[name]} color="teal" />
          <Arrow from={[134, 41 + index * 64]} to={[194, 41 + index * 64]} />
          <Note x={224} y={62 + index * 64} lines={[price]} color={color} />
        </g>
      ))}
      {children}
    </>
  )
}
export const CakePrice = () => <Prices rows={[{ name: 'tea', price: '2' }, { name: 'cake', price: '5', color: 'yellow' }]} />
export const NewPrices = () => <Prices rows={[{ name: 'tea', price: '3', color: 'yellow' }, { name: 'cake', price: '5' }, { name: 'jam', price: '1', color: 'yellow' }]} />
export const NoSoup = () => (
  <Prices rows={[{ name: 'tea', price: '2' }, { name: 'cake', price: '5' }]}>
    <Note x={92} y={204} lines={['soup']} color="pink" />
    <Sign x={224} y={210} ok={false} />
  </Prices>
)
export const SoupAsked = () => (
  <Prices rows={[{ name: 'tea', price: '2' }, { name: 'cake', price: '5' }]}>
    <Note x={92} y={204} lines={['soup']} color="pink" />
    <Arrow from={[138, 183]} to={[176, 183]} />
    <Note x={232} y={204} lines={['False']} color="green" />
  </Prices>
)

// ---- part 5: no repeats ----

// A set has no order and no indexes, so the names just stand in a circle.
function Circle({ names, children }: { names: { text: string; x: number; y: number }[]; children?: ReactNode }) {
  return (
    <>
      <ellipse className="scenery-line" cx="106" cy="130" rx="92" ry="82" fill="#fff8e7" />
      {names.map(({ text, x, y }) => <Note key={text} x={x} y={y} lines={[text]} color="yellow" />)}
      {children}
    </>
  )
}
const inside = [{ text: 'samo', x: 94, y: 124 }, { text: 'lale', x: 122, y: 186 }]

export const TwoInside = () => <Circle names={inside}><Count value={2} x={278} y={150} /></Circle>
export const SamoAgain = () => (
  <Circle names={inside}>
    <Note x={286} y={92} lines={['samo']} color="pink" />
    <Arrow from={[246, 78]} to={[202, 98]} />
    <Sign x={286} y={180} ok={false} />
  </Circle>
)
export const NoNumberOne = () => (
  <Circle names={inside}>
    <Note x={286} y={92} lines={['[0] ?']} color="pink" />
    <Sign x={286} y={180} ok={false} />
  </Circle>
)

// ---- part 6: the same visits, three collections ----

export const EveryVisit = () => <Column x={120} y={40} rows={[{ text: 'samo' }, { text: 'lale' }, { text: 'samo', color: 'yellow' }]}><Count value={3} x={256} y={132} /></Column>
export const EveryGuest = TwoInside
export const VisitsEach = () => <Prices rows={[{ name: 'samo', price: '2', color: 'yellow' }, { name: 'lale', price: '1' }]} />
