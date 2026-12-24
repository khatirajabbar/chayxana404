import type { ReactNode } from 'react'
import { Arrow, Jar, Note, Sign } from '../../../scenery/props'
import type { ThingColor } from '../../../scenery/Thing'
import { TeaGlass } from '../../../scenery/TeaGlass'

// ---- the opening scene: no sizes at first, and then exactly three ----

export function SizesProps({ shot }: { shot: number }) {
  if (shot < 4) return null
  return ['S', 'M', 'L'].map((letter, index) => (
    <g key={letter}>
      <TeaGlass x={-66 + index * 56} y={476} scale={0.4 + index * 0.17} />
      <text x={-66 + index * 56} y={493} textAnchor="middle" className="scenery-text" style={{ fontSize: 17 }}>{letter}</text>
    </g>
  ))
}

// ---- an enum: a board with all of its names ----

const names = ['Small', 'Medium', 'Large']

type BoardProps = { chosen?: number; numbers?: (number | string)[]; list?: string[]; x?: number; children?: ReactNode }

function Board({ chosen, numbers, list = names, x = 100, children }: BoardProps) {
  return (
    <>
      {list.map((name, index) => (
        <g key={name}>
          <Note x={x} y={54 + index * 58} lines={[name]} color={index === chosen ? 'yellow' : 'cream'} />
          {numbers && (
            <>
              <Arrow from={[x + 56, 33 + index * 58]} to={[x + 98, 33 + index * 58]} />
              <Note x={x + 144} y={54 + index * 58} lines={[String(numbers[index])]} color={index === chosen ? 'yellow' : 'teal'} />
            </>
          )}
        </g>
      ))}
      {children}
    </>
  )
}

// ---- part 1: a type with a few names ----

export const LargeChosen = () => (
  <Board chosen={2}>
    <Jar x={262} y={190} name="size" value="Large" />
    <Arrow from={[154, 150]} to={[208, 150]} />
  </Board>
)
export const NotOnTheBoard = () => (
  <Board>
    <Note x={262} y={100} lines={['Lagre']} color="pink" />
    <Sign x={262} y={176} ok={false} />
  </Board>
)
export const AnyTextGoes = () => (
  <>
    <Jar x={92} y={176} name="size" value={'"lagre"'} color="pink" />
    <Arrow from={[158, 140]} to={[212, 140]} />
    <TeaGlass x={264} y={176} />
  </>
)

// ---- part 2: numbers behind the names ----

export const FromZero = () => <Board numbers={[0, 1, 2]} />
export const OwnNumbers = () => <Board numbers={[100, 200, 350]} />
export const NumberToName = () => (
  <Board chosen={2} numbers={[0, 1, 2]}>
    <Note x={170} y={232} lines={['(Size)2']} color="green" />
  </Board>
)
export const SevenIsNobody = () => (
  <Board numbers={[0, 1, 2]}>
    <Note x={130} y={232} lines={['(Size)7']} color="pink" />
    <Sign x={234} y={236} ok={false} />
  </Board>
)

// ---- part 3: a choice for every name ----

export const SmallPrice = () => <Board chosen={0} numbers={[1, 2, 3]} />
export const LargePrice = () => <Board chosen={2} numbers={[1, 2, 3]} />
export const FreeTea = () => (
  <>
    {['Small', 'Medium', 'Large', '_'].map((name, index) => (
      <g key={name}>
        <Note x={100} y={52 + index * 54} lines={[name]} color={index === 3 ? 'pink' : 'cream'} />
        <Arrow from={[156, 31 + index * 54]} to={[196, 31 + index * 54]} />
        <Note x={232} y={52 + index * 54} lines={[String([1, 2, 3, 0][index])]} color={index === 3 ? 'pink' : 'teal'} />
      </g>
    ))}
    <text x="302" y="198" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>Huge</text>
  </>
)

// ---- part 4: from text to an enum ----

function Reads({ text, answer, value, color }: { text: string; answer: string; value: string; color: ThingColor }) {
  return (
    <>
      <Note x={82} y={90} lines={[text]} />
      <Arrow from={[146, 69]} to={[198, 69]} />
      <Note x={252} y={90} lines={[answer]} color={color} />
      <Jar x={170} y={226} name="size" value={value} />
    </>
  )
}
export const LargeRead = () => <Reads text={'"Large"'} answer="True" value="Large" color="green" />
export const SmallLetter = () => <Reads text={'"large"'} answer="False" value="Small" color="pink" />
export const LetterIgnored = () => <Reads text={'"large"'} answer="True" value="Large" color="green" />
export const SevenRead = () => <Reads text={'"7"'} answer="True" value="7" color="pink" />

// ---- part 5: all the names ----

export const WholeMenu = () => <Board list={names} chosen={0}><Arrow from={[180, 40]} to={[180, 164]} /></Board>
export const MenuWithNumbers = () => <Board numbers={[1, 2, 4]} />
export const NotDefined = () => (
  <Board numbers={[0, 1, 2]}>
    <Note x={100} y={232} lines={['7 ?']} color="pink" />
    <Note x={234} y={232} lines={['False']} color="green" />
  </Board>
)
