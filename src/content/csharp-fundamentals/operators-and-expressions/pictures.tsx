import { useLocale } from '../../../locale'
import { Arrow, Crate, Jar, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'

const table = 236

// ---- part 2: assignment ----

export const Assigned = () => (
  <>
    <Note x={70} y={150} lines={['8']} color="teal" />
    <Arrow from={[110, 130]} to={[185, 160]} />
    <Jar x={240} y={table} name="tea" value="8" />
  </>
)

export const Added = () => (
  <>
    <Note x={80} y={150} lines={['8 + 3']} color="teal" />
    <Arrow from={[125, 130]} to={[185, 160]} />
    <Jar x={240} y={table} name="tea" value="11" oldValue="8" />
  </>
)

export const Doubled = () => (
  <>
    <Note x={80} y={150} lines={['8 * 2']} color="teal" />
    <Arrow from={[125, 130]} to={[185, 160]} />
    <Jar x={240} y={table} name="tea" value="16" oldValue="8" />
  </>
)

// ---- part 3: ++ and -- ----

function Counting({ written, glasses }: { written: number; glasses: number }) {
  return (
    <>
      <Jar x={54} y={table} name="glasses" value={glasses} />
      <Jar x={158} y={table} name="written" value={written} color="pink" />
      {/* As many glasses as the variable says. */}
      {Array.from({ length: glasses }, (_, index) => (
        <TeaGlass key={index} x={222 + index * 21} y={table} scale={0.42} />
      ))}
    </>
  )
}

export const WroteOld = () => <Counting written={5} glasses={6} />
export const WroteNew = () => <Counting written={6} glasses={6} />
export const WroteDown = () => <Counting written={5} glasses={4} />

// ---- part 4: comparison ----

export const AskedYes = () => (
  <>
    <Jar x={80} y={table} name="age" value="7" />
    <Note x={210} y={150} lines={['age == 7 ?']} />
    <Sign x={210} y={table} ok />
  </>
)

export const AskedNo = () => (
  <>
    <Jar x={80} y={table} name="age" value="7" />
    <Note x={210} y={150} lines={['age != 7 ?']} />
    <Sign x={210} y={table} ok={false} />
  </>
)

export const AskedLess = () => (
  <>
    <Jar x={38} y={table} name="age" value="7" />
    <Note x={138} y={128} lines={['age <= 7 ?']} />
    <Sign x={138} y={table} ok />
    <Note x={278} y={128} lines={['age < 7 ?']} />
    <Sign x={278} y={table} ok={false} />
  </>
)

// ---- part 5: && || ! ----

function TwoSides({ left, right, result }: { left: boolean; right?: boolean; result: boolean }) {
  const { locale } = useLocale()
  return (
    <>
      <Sign x={60} y={150} ok={left} />
      {/* A side that never ran is an empty box with a question mark. */}
      {right === undefined ? <Note x={150} y={148} lines={['?']} /> : <Sign x={150} y={150} ok={right} />}
      <Arrow from={[190, 124]} to={[240, 124]} />
      <Sign x={285} y={150} ok={result} />
      <Note x={60} y={table} lines={[locale === 'az' ? 'sol' : 'left']} color="teal" />
      <Note x={150} y={table} lines={[locale === 'az' ? 'sağ' : 'right']} color="yellow" />
    </>
  )
}

export const LeftDecides = () => <TwoSides left={false} result={false} />
export const RightNeeded = () => <TwoSides left={false} right result />
export const Flipped = () => (
  <>
    <Sign x={90} y={180} ok={false} />
    <Note x={165} y={172} lines={['!']} color="red" />
    <Arrow from={[190, 154]} to={[235, 154]} />
    <Sign x={280} y={180} ok />
  </>
)

// ---- part 6: precedence ----

export const TimesFirst = () => (
  <>
    <Crate x={50} y={table}>2</Crate>
    <Note x={105} y={222} lines={['+']} />
    <Crate x={180} y={table} color="yellow">3</Crate>
    <Note x={235} y={222} lines={['*']} color="yellow" />
    <Crate x={290} y={table} color="yellow">4</Crate>
    <Note x={235} y={150} lines={['1.  12']} color="yellow" />
    <Note x={105} y={150} lines={['2.  14']} />
  </>
)

export const PlusFirst = () => (
  <>
    <Crate x={50} y={table} color="yellow">2</Crate>
    <Note x={105} y={222} lines={['+']} color="yellow" />
    <Crate x={160} y={table} color="yellow">3</Crate>
    <Note x={235} y={222} lines={['*']} />
    <Crate x={300} y={table}>4</Crate>
    <Note x={105} y={150} lines={['1.  5']} color="yellow" />
    <Note x={235} y={150} lines={['2.  20']} />
  </>
)

export const LeftToRight = () => (
  <>
    <Crate x={50} y={table} color="yellow">9</Crate>
    <Note x={105} y={222} lines={['-']} color="yellow" />
    <Crate x={160} y={table} color="yellow">3</Crate>
    <Note x={235} y={222} lines={['-']} />
    <Crate x={300} y={table}>2</Crate>
    <Note x={105} y={150} lines={['1.  6']} color="yellow" />
    <Note x={235} y={150} lines={['2.  4']} />
  </>
)
