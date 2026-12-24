import type { ReactNode } from 'react'
import { Arrow, Jar, Note, Sign } from '../../../scenery/props'

// ---- the opening scene: the name on the list has a small d, dolma's has a big one ----

export function GuestListProps({ shot }: { shot: number }) {
  return (
    <>
      <Note x={shot === 0 ? 0 : 42} y={493} lines={['dolma']} />
      {shot > 0 && <Note x={-48} y={493} lines={['Dolma']} color={shot === 5 ? 'green' : 'pink'} />}
    </>
  )
}

// ---- a string: letters in a row, with their index below ----

type LettersProps = {
  text: string
  // The yellow letters: from this index, and how many.
  from?: number
  count?: number
  // The indexes that are written below. Without it all of them are.
  indexes?: number[]
  y?: number
  size?: number
}

function Letters({ text, from = 0, count = 0, indexes, y = 100, size = 44 }: LettersProps) {
  const left = 170 - (text.length * size) / 2
  return (
    <g className="scenery-line">
      {[...text].map((letter, index) => (
        <g key={index} transform={`translate(${left + index * size} ${y})`}>
          <path d={`M0 0 H${size} V44 H0 Z`} fill={index >= from && index < from + count ? '#ffc928' : '#fff3d6'} />
          <text x={size / 2} y="29" textAnchor="middle" className="scenery-text" style={{ fontSize: 21 }}>{letter}</text>
          {(!indexes || indexes.includes(index)) && (
            <text x={size / 2} y="66" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>{index}</text>
          )}
        </g>
      ))}
    </g>
  )
}

// One text on top, and what comes out of it below.
function Turns({ before, after, color = 'green', children }: { before: string[]; after: string[]; color?: 'green' | 'pink'; children?: ReactNode }) {
  return (
    <>
      <Note x={170} y={90} lines={before} />
      <Arrow from={[170, 102]} to={[170, 136]} />
      <Note x={170} y={148 + after.length * 25 + 17} lines={after} color={color} />
      {children}
    </>
  )
}

// ---- part 1: values inside a text ----

export const Glued = () => (
  <>
    <Note x={56} y={120} lines={['samo']} color="yellow" />
    <Note x={122} y={120} lines={[': ']} />
    <Note x={176} y={120} lines={['3']} color="yellow" />
    <Note x={256} y={120} lines={[' teas']} />
    <Note x={170} y={206} lines={['samo: 3 teas']} color="green" />
    <Arrow from={[170, 130]} to={[170, 154]} />
  </>
)
export const FilledIn = () => (
  <>
    <Jar x={92} y={112} name="guest" value="samo" />
    <Jar x={248} y={112} name="teas" value="3" />
    <Arrow from={[92, 120]} to={[122, 152]} />
    <Arrow from={[248, 120]} to={[196, 152]} />
    <Note x={170} y={206} lines={['samo: 3 teas']} color="green" />
  </>
)
export const TwoDigits = () => <Turns before={['{price:F2}']} after={['2.50 manat']} />
export const NothingFilledIn = () => (
  <Turns before={['"{teas} teas"']} after={['{teas} teas']} color="pink">
    <Sign x={296} y={196} ok={false} />
  </Turns>
)

// ---- part 2: characters after a backslash ----

export const TwoLines = () => <Turns before={['"tea\\ncake"']} after={['tea', 'cake']} />
export const QuotesInside = () => <Turns before={['\\"open\\"']} after={['"open"']} />
export const BrokenPath = () => (
  <Turns before={['"C:\\new"']} after={['C:', 'ew']} color="pink">
    <Sign x={270} y={210} ok={false} />
  </Turns>
)
export const WholePath = () => (
  <Turns before={['@"C:\\new"']} after={['C:\\new']}>
    <Sign x={290} y={200} ok />
  </Turns>
)

// ---- part 3: a string never changes ----

export const LoudIsLost = () => (
  <>
    <Jar x={80} y={200} name="sign" value="open" />
    <Note x={246} y={110} lines={['OPEN']} color="pink" />
    <Arrow from={[126, 150]} to={[196, 104]} />
    <path className="scenery-line" d="M210 60 L282 118" strokeWidth="4" fill="none" />
  </>
)
export const LoudIsKept = () => (
  <>
    <Jar x={92} y={200} name="sign" value="OPEN" oldValue="open" />
    <Note x={260} y={110} lines={['OPEN']} color="green" />
    <Arrow from={[218, 112]} to={[140, 158]} />
  </>
)
export const LetterStays = () => (
  <>
    <Letters text="open" y={130} />
    <Note x={104} y={66} lines={["'O'"]} color="pink" />
    <Arrow from={[104, 76]} to={[104, 118]} />
    <Sign x={250} y={86} ok={false} />
  </>
)
export const GrowingNote = () => (
  <>
    <Note x={258} y={66} lines={['Append(5)']} color="yellow" />
    <Arrow from={[258, 76]} to={[258, 108]} />
    <Letters text="12345" from={4} count={1} indexes={[]} y={118} />
    <Note x={170} y={226} lines={['"12345"']} color="green" />
  </>
)

// ---- part 4: looking inside ----

export const FirstAndLast = () => (
  <>
    <Note x={82} y={56} lines={['guest[0]']} color="teal" />
    <Note x={258} y={56} lines={['guest[^1]']} color="teal" />
    <Arrow from={[60, 66]} to={[60, 98]} />
    <Arrow from={[280, 66]} to={[280, 98]} />
    <Letters text="nergiz" y={108} />
    <Note x={170} y={232} lines={['Length: 6']} color="green" />
  </>
)
export const Found = () => (
  <>
    <Letters text="tea with lemon" size={23} y={50} from={4} count={4} indexes={[0, 4, 13]} />
    <Note x={96} y={196} lines={['"with": 4']} color="green" />
    <Note x={252} y={196} lines={['"milk": -1']} color="pink" />
  </>
)
export const CutOut = () => (
  <>
    <Letters text="tea with lemon" size={23} y={50} from={0} count={3} indexes={[0, 9, 13]} />
    <Arrow from={[43, 124]} to={[62, 156]} />
    <Note x={72} y={208} lines={['tea']} color="yellow" />
    <Arrow from={[266, 124]} to={[254, 156]} />
    <Note x={248} y={208} lines={['lemon']} color="yellow" />
  </>
)
export const TooFar = () => (
  <>
    <Letters text="tea" from={1} count={2} y={80} />
    <path className="scenery-line" d="M236 80 h44 v44 h-44 M280 80 h44 v44 h-44" fill="none" strokeDasharray="7 9" />
    <Sign x={280} y={196} ok={false} />
    <Note x={130} y={210} lines={['(1, 5)']} color="teal" />
  </>
)

// ---- part 5: cutting and joining ----

const Three = ({ words, y = 206 }: { words: string[]; y?: number }) => words.map((word, index) => (
  <g key={index}>
    <Note x={62 + index * 108} y={y} lines={[word]} color={index === 1 ? 'yellow' : 'cream'} />
    <text x={62 + index * 108} y={y + 24} textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>{index}</text>
  </g>
))

export const CutAtCommas = () => (
  <>
    <Note x={170} y={70} lines={['tea,cake,jam']} />
    {[62, 170, 278].map((x) => <Arrow key={x} from={[170 + (x - 170) * 0.4, 82]} to={[x, 150]} />)}
    <Three words={['tea', 'cake', 'jam']} />
  </>
)
export const SpaceCutOff = () => <Turns before={['[ cake]']} after={['[cake]']} />
export const Swapped = () => (
  <>
    <Note x={170} y={72} lines={['tea with milk,', 'milk cake']} />
    <Note x={82} y={136} lines={['milk']} color="pink" />
    <Arrow from={[126, 116]} to={[214, 116]} />
    <Note x={258} y={136} lines={['jam']} color="yellow" />
    <Note x={170} y={220} lines={['tea with jam,', 'jam cake']} color="green" />
  </>
)

// ---- part 6: comparing ----

function Compare({ left, right, ok }: { left: string; right: string; ok: boolean }) {
  return (
    <>
      <Note x={86} y={110} lines={[left]} color="yellow" />
      <Note x={254} y={110} lines={[right]} />
      <Sign x={170} y={206} ok={ok} />
    </>
  )
}
export const OtherLetter = () => <Compare left={'"Dolma"'} right={'"dolma"'} ok={false} />
export const SameName = () => <Compare left={'"Dolma"'} right={'"dolma"'} ok />
export const HiddenSpace = () => <Compare left={'"dolma "'} right={'"dolma"'} ok={false} />
export const OnlySpaces = () => (
  <>
    <Letters text="   " y={70} />
    <Note x={170} y={206} lines={['Length: 3']} color="yellow" />
  </>
)
