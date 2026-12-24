import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const table = 236

function Words({ x, y, size = 18, children }: { x: number; y: number; size?: number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: size }}>
      {children}
    </text>
  )
}

// ---- the opening scene: samo writes on a napkin that has room for three lines ----

const napkins = [['kamran', 'tea'], ['kamran', 'tea', 'no sugar'], ['tea', 'no sugar', 'mint'], ['tea', 'no sugar', 'mint'], ['tea', 'no sugar', 'mint']]

export const NapkinProps = ({ shot }: { shot: number }) => <Note x={62} y={494} scale={0.72} lines={napkins[shot]} />

// ---- part 1: a word cut into tokens, and the number of every token in the list ----

const chipColors: ThingColor[] = ['yellow', 'teal', 'pink', 'orange', 'green']

function Tokens({ word, pieces }: { word: string; pieces: [string, number][] }) {
  // A letter is about 13 wide, and every piece has some room around it.
  const widths = pieces.map(([piece]) => piece.length * 13 + 22)
  const all = widths.reduce((sum, width) => sum + width, 0) + (pieces.length - 1) * 8
  return (
    <>
      <Note x={165} y={76} lines={[word]} scale={1.2} />
      <Arrow from={[165, 86]} to={[165, 122]} />
      {pieces.map(([piece, id], index) => {
        const left = 165 - all / 2 + widths.slice(0, index).reduce((sum, width) => sum + width + 8, 0)
        return (
          <g key={id}>
            <path className="scenery-line" d={`M${left} 134 h${widths[index]} v46 h${-widths[index]} Z`} fill={thingColors[chipColors[index]]} />
            <Words x={left + widths[index] / 2} y={165} size={22}>{piece}</Words>
            <Words x={left + widths[index] / 2} y={212} size={20}>{id}</Words>
          </g>
        )
      })}
    </>
  )
}

export const ThreePieces = () => <Tokens word="teahouses" pieces={[['tea', 0], ['house', 1], ['s', 2]]} />
export const OtherModel = () => <Tokens word="teahouses" pieces={[['te', 0], ['a', 1], ['ho', 2], ['use', 3], ['s', 4]]} />
export const RareWord = () => <Tokens word="çayxana" pieces={[['ç', 2], ['ay', 3], ['x', 4], ['an', 5], ['a', 6]]} />

// ---- part 2: a strip of 100 places, and a ball that falls on one of them ----

const names = ['tea', 'milk', 'sand']
const stripColors: ThingColor[] = ['orange', 'cream', 'yellow']

function Chances({ chance, ball }: { chance: number[]; ball: number }) {
  const place = (value: number) => 20 + value * 3
  return (
    <>
      {names.map((name, index) => (
        <g key={name}>
          <Words x={46} y={34 + index * 36} size={20}>{name}</Words>
          <path className="scenery-line" d={`M84 ${16 + index * 36} h${chance[index] * 1.7 + 4} v22 h${-(chance[index] * 1.7 + 4)} Z`} fill={thingColors[stripColors[index]]} />
          <Words x={chance[index] * 1.7 + 112} y={34 + index * 36} size={20}>{chance[index]}</Words>
        </g>
      ))}
      {chance.map((one, index) => {
        const start = chance.slice(0, index).reduce((sum, value) => sum + value, 0)
        return (
          <path key={names[index]} className="scenery-line" d={`M${place(start)} 196 h${one * 3} v34 h${-one * 3} Z`} fill={thingColors[stripColors[index]]} />
        )
      })}
      <circle className="scenery-line" cx={place(ball + 0.5)} cy="158" r="17" fill={thingColors.pink} />
      <Words x={place(ball + 0.5)} y={164} size={18}>{ball}</Words>
      <path className="scenery-line" d={`M${place(ball + 0.5)} 178 v12`} />
    </>
  )
}

export const BallOnTea = () => <Chances chance={[70, 25, 5]} ball={10} />
export const BallOnMilk = () => <Chances chance={[70, 25, 5]} ball={87} />
export const LowTemperature = () => <Chances chance={[88, 11, 1]} ball={87} />
export const HighTemperature = () => <Chances chance={[54, 32, 14]} ball={87} />

// ---- part 3: words on a map ----

type Dot = { name: string; at: [number, number]; color: ThingColor }

function WordMap({ other }: { other: Dot }) {
  const place = ([x, y]: [number, number]) => [34 + x * 27, 214 - y * 19]
  const [teaX, teaY] = place([8, 9])
  const [x, y] = place(other.at)
  return (
    <>
      <path className="scenery-line" d="M24 14 V222 H322" fill="none" />
      <path className="scenery-line" d={`M${teaX} ${teaY} L${x} ${y}`} strokeDasharray="3 9" />
      <circle className="scenery-line" cx={teaX} cy={teaY} r="9" fill={thingColors.orange} />
      <circle className="scenery-line" cx={x} cy={y} r="9" fill={thingColors[other.color]} />
      <Words x={teaX - 80} y={teaY + 2} size={20}>tea [8, 9]</Words>
      <Words x={Math.min(Math.max(x, 100), 250)} y={y + 36} size={20}>{`${other.name} [${other.at.join(', ')}]`}</Words>
    </>
  )
}

export const NearCoffee = () => <WordMap other={{ name: 'coffee', at: [9, 8], color: 'yellow' }} />
export const NearChay = () => <WordMap other={{ name: 'çay', at: [8, 8], color: 'yellow' }} />
export const FarTeam = () => <WordMap other={{ name: 'team', at: [1, 3], color: 'teal' }} />

// ---- part 4: what fits into the window ----

function ContextWindow({ size, gone, inside }: { size: number; gone?: string; inside: string[] }) {
  const height = size * 42 + 14
  return (
    <>
      {gone && (
        <g opacity="0.5">
          <Words x={165} y={34} size={20}>{gone}</Words>
          <path className="scenery-line" d="M90 28 H240" />
        </g>
      )}
      <path className="scenery-line" d={`M40 ${table - height} h250 v${height} h-250 Z`} fill="#cfe8f2" />
      {inside.map((line, index) => (
        <g key={line}>
          <path className="scenery-line scenery-line-thin" d={`M52 ${table - height + 11 + index * 42} h226 v34 h-226 Z`} fill={index === 0 && line.includes(',') ? thingColors.yellow : '#fff'} />
          <Words x={165} y={table - height + 35 + index * 42} size={20}>{line}</Words>
        </g>
      ))}
    </>
  )
}

export const EverythingFits = () => <ContextWindow size={4} inside={['i am kamran', 'one tea', 'no sugar', 'hot']} />
export const NameIsGone = () => <ContextWindow size={3} gone="i am kamran" inside={['one tea', 'no sugar', 'hot']} />
export const Summary = () => <ContextWindow size={3} inside={['kamran, one tea', 'no sugar', 'hot']} />

// ---- part 5: every request starts from zero ----

export const TwoRequests = () => (
  <>
    <Note x={92} y={96} lines={['i am kamran']} color="teal" />
    <Arrow from={[176, 76]} to={[222, 76]} />
    <Sign x={270} y={104} ok />
    <path className="scenery-line" d="M20 124 H320" strokeDasharray="6 10" />
    <Note x={92} y={204} lines={['who am i?']} color="teal" />
    <Arrow from={[176, 184]} to={[222, 184]} />
    <Words x={270} y={196} size={36}>?</Words>
  </>
)
export const OneRequest = () => (
  <>
    <Note x={92} y={150} lines={['i am kamran', 'who am i?']} color="teal" />
    <Arrow from={[176, 116]} to={[222, 116]} />
    <Note x={280} y={138} lines={['kamran']} color="yellow" />
    <Sign x={280} y={218} ok />
  </>
)
export const SavedNote = () => (
  <>
    <Note x={92} y={98} lines={['guest:', 'kamran']} color="yellow" />
    <Words x={92} y={130} size={26}>+</Words>
    <Note x={92} y={194} lines={['who am i?']} color="teal" />
    <Arrow from={[176, 124]} to={[222, 124]} />
    <Note x={280} y={146} lines={['kamran']} color="yellow" />
  </>
)
