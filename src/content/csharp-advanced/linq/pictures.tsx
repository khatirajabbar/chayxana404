import type { ReactNode } from 'react'
import { Arrow, Jar, Note, Sign } from '../../../scenery/props'
import type { ThingColor } from '../../../scenery/Thing'

// ---- the opening scene: three sweets with their prices, and at last the cheapest one ----

export function PriceProps({ shot }: { shot: number }) {
  return [7, 2, 5].map((price, index) => (
    <Note key={price} x={-58 + index * 58} y={493} lines={[`${price}`]} color={shot >= 4 && price === 2 ? 'green' : 'cream'} />
  ))
}

// ---- values in a row, the question below them, and what comes out ----

type Value = { text: string; color?: ThingColor; gone?: boolean }

function Row({ values, y }: { values: Value[]; y: number }) {
  const widths = values.map(({ text }) => text.length * 11 + 28)
  const gap = 12
  const total = widths.reduce((sum, width) => sum + width, 0) + gap * (values.length - 1)
  return (
    <>
      {values.map(({ text, color = 'cream', gone }, index) => {
        const before = widths.slice(0, index).reduce((sum, width) => sum + width + gap, 0)
        const x = 170 - total / 2 + before + widths[index] / 2
        return (
          <g key={index} opacity={gone ? 0.5 : undefined}>
            <Note x={x} y={y} lines={[text]} color={color} />
            {gone && <path className="scenery-line" d={`M${x - widths[index] / 2 - 3} ${y - 21} h${widths[index] + 6}`} strokeWidth="4" />}
          </g>
        )
      })}
    </>
  )
}

function Flow({ from, ask, to, children }: { from: Value[]; ask: string; to: Value[]; children?: ReactNode }) {
  return (
    <>
      <Row values={from} y={50} />
      <Arrow from={[170, 58]} to={[170, 82]} />
      <Note x={170} y={132} lines={[ask]} color="teal" />
      <Arrow from={[170, 140]} to={[170, 166]} />
      <Row values={to} y={220} />
      {children}
    </>
  )
}

const values = (texts: string[], marked: string[] = [], color: ThingColor = 'yellow'): Value[] =>
  texts.map((text) => (marked.includes(text) ? { text, color } : { text }))

const keep = (texts: string[], kept: string[]): Value[] =>
  texts.map((text) => (kept.includes(text) ? { text, color: 'yellow' } : { text, gone: true }))

const answer = (text: string, color: ThingColor = 'green'): Value[] => [{ text, color }]

// ---- part 1: a lambda is the question ----

const four = ['2', '5', '3', '8']
export const AskedByName = () => <Flow from={keep(four, ['5', '8'])} ask="IsBig" to={answer('2')} />
export const AskedByLambda = () => <Flow from={keep(four, ['5', '8'])} ask="p => p > 3" to={answer('2')} />
export const AskedForThree = () => <Flow from={keep(four, ['3'])} ask="p => p == 3" to={answer('1')} />
export const NoArrow = () => (
  <>
    <Row values={values(four)} y={50} />
    <Note x={170} y={132} lines={['p > 3']} color="pink" />
    <Sign x={170} y={214} ok={false} />
  </>
)

// ---- part 2: Where and Select ----

const three = ['2', '5', '3']
export const CheapStay = () => <Flow from={keep(three, ['2', '3'])} ask="Where p <= 3" to={values(['2', '3'], ['2', '3'])} />
export const AllGrow = () => <Flow from={values(three)} ask="Select p + 1" to={values(['3', '6', '4'], ['3', '6', '4'])} />
export const StayThenGrow = () => (
  <>
    <Row values={keep(three, ['2', '3'])} y={48} />
    <Arrow from={[170, 56]} to={[170, 84]} />
    <Row values={values(['2', '3'])} y={136} />
    <Arrow from={[170, 144]} to={[170, 172]} />
    <Row values={values(['3', '4'], ['3', '4'])} y={224} />
  </>
)
export const OnlyAnswers = () => <Flow from={values(three)} ask="Select p <= 3" to={values(['True', 'False', 'True'], ['True', 'False'], 'pink')} />

// ---- part 3: one answer ----

const suspects = ['4', '1', '7']
export const SumAndAverage = () => (
  <>
    <Row values={values(suspects)} y={60} />
    <Arrow from={[150, 70]} to={[108, 104]} />
    <Arrow from={[190, 70]} to={[232, 104]} />
    <Jar x={92} y={226} name="Sum" value="12" color="green" />
    <Jar x={248} y={226} name="Average" value="4" color="yellow" />
  </>
)
export const AnyAndAll = () => (
  <>
    <Row values={values(suspects, ['7'])} y={60} />
    <Note x={92} y={140} lines={['Any p > 5']} color="teal" />
    <Note x={248} y={140} lines={['All p > 5']} color="teal" />
    <Sign x={92} y={216} ok />
    <Sign x={248} y={216} ok={false} />
  </>
)
export const NobodyFits = () => (
  <>
    <Row values={keep(suspects, [])} y={60} />
    <Note x={170} y={140} lines={['First p > 9']} color="pink" />
    <Sign x={170} y={216} ok={false} />
  </>
)
export const ZeroInstead = () => <Flow from={keep(suspects, [])} ask="FirstOrDefault p > 9" to={answer('0', 'pink')} />

// ---- part 4: order ----

const sweets = ['halva', 'jam', 'baklava']
export const ShortFirst = () => <Flow from={values(sweets)} ask="s => s.Length" to={values(['jam', 'halva', 'baklava'], ['jam'])} />
export const Alphabet = () => <Flow from={values(sweets)} ask="s => s" to={values(['baklava', 'halva', 'jam'], ['baklava'])} />
export const LongestOne = () => <Flow from={values(sweets, ['baklava'])} ask="First" to={answer('baklava')} />
export const Chained = () => (
  <>
    <Row values={keep(sweets, ['halva', 'baklava'])} y={48} />
    <Arrow from={[170, 56]} to={[170, 84]} />
    <Row values={values(['halva', 'baklava'])} y={136} />
    <Arrow from={[170, 144]} to={[170, 172]} />
    <Row values={values(['HALVA', 'BAKLAVA'], ['HALVA', 'BAKLAVA'], 'green')} y={224} />
  </>
)

// ---- part 5: the question waits ----

// The list on the left, the question on the right, and below them how many it found.
function Later({ list, ask, found, color = 'teal' }: { list: Value[]; ask: string; found?: string; color?: ThingColor }) {
  return (
    <>
      {list.map(({ text, color: own = 'cream' }, index) => (
        <Note key={index} x={60} y={54 + index * 54} lines={[text]} color={own} />
      ))}
      <Note x={228} y={74} lines={[ask]} color={color} />
      {found ? (
        <>
          <Arrow from={[228, 84]} to={[228, 126]} />
          <Note x={228} y={180} lines={[found]} color="green" />
        </>
      ) : (
        <text x="228" y="140" textAnchor="middle" className="scenery-text" style={{ fontSize: 26 }}>z z z</text>
      )}
    </>
  )
}
export const SawTheNewOne = () => <Later list={[{ text: '2' }, { text: '5' }, { text: '1', color: 'yellow' }]} ask="Where p < 4" found="2, 1" />
export const FrozenCopy = () => <Later list={[{ text: '2' }, { text: '5' }, { text: '1', color: 'yellow' }]} ask="ToList()" found="2" color="yellow" />
export const StillAsleep = () => <Later list={[{ text: '2' }, { text: '5' }]} ask="Where" />
export const LookedTwice = () => (
  <>
    <Row values={values(['2', '5'])} y={60} />
    <Note x={92} y={146} lines={['Count()']} color="teal" />
    <Note x={248} y={146} lines={['Count()']} color="teal" />
    <Arrow from={[92, 154]} to={[92, 184]} />
    <Arrow from={[248, 154]} to={[248, 184]} />
    <Note x={92} y={234} lines={['look x 2']} color="yellow" />
    <Note x={248} y={234} lines={['look x 2']} color="yellow" />
  </>
)

// ---- part 6: groups ----

function Groups({ groups }: { groups: { name: string; members: string[]; color?: ThingColor }[] }) {
  return (
    <>
      {groups.map(({ name, members, color = 'teal' }, index) => {
        const x = 90 + index * 160
        return (
          <g key={name}>
            <path className="scenery-line" d={`M${x - 66} 78 V214 q0 14 14 14 H${x + 52} q14 0 14 -14 V78`} fill="#fff8e7" />
            <Note x={x} y={78} lines={[name]} color={color} />
            {members.map((member, row) => <Note key={row} x={x} y={140 + row * 54} lines={[member]} />)}
          </g>
        )
      })}
    </>
  )
}
export const ByDrink = () => <Groups groups={[{ name: 'tea', members: ['tea', 'tea'] }, { name: 'jam', members: ['jam'] }]} />
export const ByLength = () => <Groups groups={[{ name: '4', members: ['samo', 'lale'] }, { name: '5', members: ['dolma'] }]} />
export const BiggestGroup = () => <Groups groups={[{ name: 'tea', members: ['tea', 'tea'], color: 'yellow' }, { name: 'jam', members: ['jam'] }]} />
