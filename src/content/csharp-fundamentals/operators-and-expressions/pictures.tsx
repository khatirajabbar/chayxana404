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
    <Jar x={90} y={table} name="tea" value="8" />
    <Note x={180} y={110} lines={['+ 3']} color="teal" />
    <Jar x={270} y={table} name="tea" value="11" color="orange" />
    <Arrow from={[135, 190]} to={[218, 190]} />
  </>
)

export const Doubled = () => (
  <>
    <Jar x={90} y={table} name="tea" value="8" />
    <Note x={180} y={110} lines={['* 2']} color="teal" />
    <Jar x={270} y={table} name="tea" value="16" color="orange" />
    <Arrow from={[135, 190]} to={[218, 190]} />
  </>
)

// ---- part 3: ++ and -- ----

function Counting({ written, glasses }: { written: string; glasses: string }) {
  return (
    <>
      <Jar x={70} y={table} name="glasses" value={glasses} />
      <Jar x={180} y={table} name="written" value={written} color="pink" />
      {[258, 294, 330].map((x) => (
        <TeaGlass key={x} x={x} y={table} scale={0.8} />
      ))}
    </>
  )
}

export const WroteOld = () => <Counting written="5" glasses="6" />
export const WroteNew = () => <Counting written="6" glasses="6" />
export const WroteDown = () => <Counting written="5" glasses="4" />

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
    <Jar x={80} y={table} name="age" value="7" />
    <Note x={210} y={150} lines={['age <= 7 ?']} />
    <Sign x={210} y={table} ok />
  </>
)

// ---- part 5: && || ! ----

function TwoSides({ left, right, result }: { left: boolean; right?: boolean; result: boolean }) {
  return (
    <>
      <Sign x={60} y={150} ok={left} />
      {/* A side that never ran is an empty box with a question mark. */}
      {right === undefined ? <Note x={150} y={148} lines={['?']} /> : <Sign x={150} y={150} ok={right} />}
      <Arrow from={[190, 124]} to={[240, 124]} />
      <Sign x={285} y={150} ok={result} />
      <Note x={60} y={table} lines={['left']} color="teal" />
      <Note x={150} y={table} lines={['right']} color="yellow" />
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
