import { Arrow, Crate, Jar, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'

const table = 236

// ---- small drawings only this lesson needs ----

// Tea that was poured before anybody put a glass there.
function Puddle({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x - 46} ${y - 4} q8 -13 28 -9 q20 -9 38 0 q26 -3 28 9 q-10 8 -46 7 q-40 1 -48 -7 Z`}
      fill="#b5401f"
      className="scenery-line"
    />
  )
}

function SugarCube({ x, y }: { x: number; y: number }) {
  return <path d={`M${x - 9} ${y} v-18 h18 v18 Z`} fill="#fff" className="scenery-line scenery-line-thin" />
}

function Book({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className="scenery-line">
      <path d="M-64 0 V-84 Q-30 -96 0 -80 Q30 -96 64 -84 V0 Q30 -12 0 2 Q-30 -12 -64 0 Z" fill="#fff8e7" />
      <path d="M0 -80 V2" />
      <path d="M-50 -66 q18 -5 36 0 M-50 -48 q18 -5 36 0 M-50 -30 q18 -5 36 0 M14 -66 q18 -5 36 0 M14 -48 q18 -5 36 0" fill="none" strokeWidth="3" />
    </g>
  )
}

// ---- the opening scene: noxud pours first and puts the glass there later ----

export function OpeningProps({ shot }: { shot: number }) {
  return (
    <>
      {shot >= 1 && <Puddle x={0} y={490} />}
      {/* An empty glass in the middle of the tea. */}
      {shot >= 3 && (
        <path
          d="M-15 440 C-13 456 -9 458 -10 464 C-20 474 -16 486 0 486 C16 486 20 474 10 464 C9 458 13 456 15 440 Z"
          fill="#fff"
          fillOpacity="0.7"
          className="scenery-line"
        />
      )}
    </>
  )
}

// ---- part 1: steps and their order ----

const List = ({ lines }: { lines: string[] }) => <Note x={85} y={210} lines={lines} />

export const RightOrder = () => (
  <>
    <List lines={['1 glass', '2 pour', '3 serve']} />
    <TeaGlass x={250} y={table} scale={1.5} />
  </>
)

export const WrongOrder = () => (
  <>
    <List lines={['1 pour', '2 glass', '3 serve']} />
    <Puddle x={250} y={table - 4} />
  </>
)

export const MissingStep = () => (
  <>
    <List lines={['1 glass', '2 serve']} />
    <path
      d="M228 158 C231 182 237 185 235 194 C220 209 226 227 250 227 C274 227 280 209 265 194 C263 185 269 182 272 158 Z"
      fill="#fff"
      fillOpacity="0.7"
      className="scenery-line"
    />
  </>
)

// ---- part 2: input and output ----

function Machine({ input, output }: { input: string; output: string }) {
  return (
    <>
      <Jar x={52} y={table} name="guests" value={input} />
      <Arrow from={[98, 196]} to={[126, 196]} />
      <Note x={168} y={217} lines={['* 2']} color="orange" />
      <Arrow from={[210, 196]} to={[238, 196]} />
      <Jar x={286} y={table} name="cubes" value={output} color="teal" />
    </>
  )
}

export const FourGuests = () => <Machine input="4" output="8" />
export const TenGuests = () => <Machine input="10" output="20" />
export const NoGuests = () => <Machine input="0" output="0" />

// ---- part 3: exact and finite ----

export const SomeSugar = () => (
  <>
    <Note x={90} y={190} lines={['some']} />
    <Sign x={90} y={table + 2} ok={false} />
    <TeaGlass x={240} y={table} scale={1.6} />
  </>
)

export const TwoCubes = () => (
  <>
    <Note x={90} y={190} lines={['2']} />
    <Sign x={90} y={table + 2} ok />
    <TeaGlass x={240} y={table} scale={1.6} />
    <SugarCube x={176} y={table} />
    <SugarCube x={154} y={table} />
  </>
)

// The sugar never stops, so it turns into a mountain.
export const Endless = () => (
  <>
    <Note x={80} y={150} lines={['1 + cube', '2 go to 1']} />
    {[7, 6, 5, 4, 3, 2, 1].flatMap((count, row) =>
      Array.from({ length: count }, (_, index) => (
        <SugarCube key={`${row}-${index}`} x={248 + (index - (count - 1) / 2) * 19} y={table - row * 19} />
      )),
    )}
  </>
)

export const WithAnEnd = () => (
  <>
    <Note x={85} y={174} lines={['1 + cube', '2 if 3 stop', '3 go to 1']} />
    <TeaGlass x={210} y={table} scale={1.6} />
    {[265, 287, 309].map((x) => (
      <SugarCube key={x} x={x} y={table} />
    ))}
  </>
)

// ---- part 4: correctness ----

function Test({ guests, steps, cubes, ok }: { guests: string; steps: string; cubes: string; ok: boolean }) {
  return (
    <>
      <Jar x={52} y={table} name="guests" value={guests} />
      <Note x={178} y={124} lines={[steps]} />
      <Arrow from={[98, 206]} to={[132, 206]} />
      <Crate x={178} y={table}>
        {cubes}
      </Crate>
      <Sign x={270} y={table} ok={ok} />
    </>
  )
}

export const LuckyTwo = () => <Test guests="2" steps="guests * guests" cubes="4" ok />
export const WrongFive = () => <Test guests="5" steps="guests * guests" cubes="25" ok={false} />
export const RightFive = () => <Test guests="5" steps="guests * 2" cubes="10" ok />
export const RightZero = () => <Test guests="0" steps="guests * 2" cubes="0" ok />

// ---- part 5: two algorithms for one problem ----

// Five rows of glasses: 1 on top and 5 at the bottom.
const Pyramid = ({ x }: { x: number }) => (
  <>
    {[1, 2, 3, 4, 5].flatMap((count) =>
      Array.from({ length: count }, (_, index) => (
        <TeaGlass
          key={`${count}-${index}`}
          x={x + (index - (count - 1) / 2) * 30}
          y={table - (5 - count) * 31}
          scale={0.56}
        />
      )),
    )}
  </>
)

export const OneByOne = () => (
  <>
    <Pyramid x={95} />
    {[1, 2, 3, 4, 5].map((count) => (
      <text key={count} x={196} y={table - 8 - (5 - count) * 31} className="scenery-text" style={{ fontSize: 18 }}>
        {count > 1 ? `+ ${count}` : `  ${count}`}
      </text>
    ))}
    <Crate x={292} y={table}>15</Crate>
  </>
)

export const WithFormula = () => (
  <>
    <Pyramid x={95} />
    <Note x={262} y={150} lines={['5 * 6 / 2']} color="yellow" />
    <Crate x={262} y={table}>15</Crate>
  </>
)

export const HundredRows = () => (
  <>
    <Note x={90} y={100} lines={['1+2+...+100']} />
    <Crate x={90} y={190} label="+">99</Crate>
    <Note x={256} y={100} lines={['100*101 / 2']} color="yellow" />
    <Crate x={256} y={190} label="* + /" color="yellow">3</Crate>
  </>
)

// ---- part 6: how many steps ----

function Pages({ left, questions }: { left: string[]; questions: string }) {
  return (
    <>
      <Note x={170} y={108} lines={[left.join('→')]} color="yellow" />
      <Book x={90} y={table - 2} />
      <Crate x={262} y={table - 26} label="?" color="teal">
        {questions}
      </Crate>
    </>
  )
}

export const PageByPage = () => <Pages left={['1', '2', '3', '4', '5', '6', '7', '8']} questions="8" />
export const HalfOfEight = () => <Pages left={['8', '4', '2', '1']} questions="3" />
export const HalfOfSixteen = () => <Pages left={['16', '8', '4', '2', '1']} questions="4" />
