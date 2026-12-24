import type { ReactNode } from 'react'
import { useLocale } from '../../../locale'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'

const table = 236

// ---- the opening scene ----

// The recipe loses its semicolon, and samo reads it the wrong way: a hill of salt lands in the tea.
export function RecipeProps({ shot }: { shot: number }) {
  const { locale } = useLocale()
  const mark = shot === 0 ? '; ' : ' '
  const recipe = locale === 'az' ? `duz yox${mark}qənd` : `sugar${mark}no salt`
  return (
    <>
      <Note x={24} y={494} scale={0.85} lines={[recipe]} />
      {shot > 0 && <Note x={122} y={494} scale={0.85} lines={[';']} color="yellow" />}
      {shot >= 3 && (
        <>
          <TeaGlass x={-72} y={494} scale={0.9} />
          <path className="scenery-line scenery-line-thin" d="M-88 446 q16 -26 32 0 Z" fill="#fff" />
        </>
      )}
    </>
  )
}

// ---- part 1: statements ----

// One line, and an arrow to each of its two semicolons.
export const TwoOnALine = () => (
  <>
    <Note x={170} y={96} lines={['WriteLine(1); WriteLine(2);']} />
    {[159, 311].map((x, index) => (
      <g key={x}>
        <Arrow from={[x, 158]} to={[x, 108]} />
        <Note x={x} y={208} lines={[String(index + 1)]} color="yellow" />
      </g>
    ))}
    <Sign x={60} y={214} ok />
  </>
)

export const OverThreeLines = () => (
  <>
    <Note x={130} y={146} lines={['WriteLine(', '  "tea"', ')']} />
    <Note x={222} y={146} lines={[';']} color="yellow" />
    <Sign x={150} y={table} ok />
  </>
)

export const Stolen = () => (
  <>
    <Note x={90} y={130} lines={['"tea"']} />
    {/* An empty place where the semicolon was. */}
    <path className="scenery-line" d="M138 130 v-42 h42 v42 Z" fill="none" strokeDasharray="7 9" />
    <Sign x={110} y={table} ok={false} />
    <Note x={276} y={table} lines={[';']} color="yellow" />
  </>
)

// ---- part 2: the screen ----

function Screen({ lines, children }: { lines: string[]; children?: ReactNode }) {
  return (
    <g className="scenery-line">
      <path d="M150 200 l-14 34 h68 l-14 -34 Z" fill="var(--wood-light)" />
      <path d="M30 40 q0 -12 12 -12 h256 q12 0 12 12 v148 q0 12 -12 12 h-256 q-12 0 -12 -12 Z" fill="#33415f" />
      {lines.map((line, index) => (
        <text key={index} x="54" y={80 + index * 38} className="scenery-text" style={{ fontSize: 26, fill: '#fff8e7' }}>
          {line}
        </text>
      ))}
      {children}
    </g>
  )
}

// The block after the last letter is where the next text goes.
export const SameLine = () => (
  <Screen lines={['teapot']}>
    <path d="M152 58 h12 v26 h-12 Z" fill="var(--yellow)" stroke="none" />
  </Screen>
)
export const Quoted = () => <Screen lines={['7 + 3', '10']} />
export const NothingPrinted = () => <Screen lines={['tea ?']} />

// ---- part 3: names ----

export const TwoTexts = () => <Screen lines={['Tea', 'TEA']} />

function NotTheSame({ wrong, right }: { wrong: string; right: string }) {
  return (
    <>
      <Note x={110} y={96} lines={[wrong]} color="red" />
      <Sign x={260} y={104} ok={false} />
      <Note x={110} y={214} lines={[right]} color="green" />
      <Sign x={260} y={222} ok />
    </>
  )
}

export const SmallConsole = () => <NotTheSame wrong="console" right="Console" />
export const SmallLine = () => <NotTheSame wrong="Writeline" right="WriteLine" />

// ---- part 4: comments ----

// What the compiler reads is cream, and what it skips is grey.
function CodeSheet({ lines }: { lines: { text: string; skipped?: boolean }[] }) {
  return (
    <g className="scenery-line">
      {lines.map(({ text, skipped }, index) => (
        <g key={index} transform={`translate(12 ${52 + index * 62})`}>
          <path d="M0 0 h312 v48 h-312 Z" fill={skipped ? '#b9b2a4' : '#fff3d6'} strokeDasharray={skipped ? '7 9' : undefined} />
          <text x="14" y="31" className="scenery-text" style={{ fontSize: 18 }}>
            {text}
          </text>
        </g>
      ))}
    </g>
  )
}

export const SecretNote = () => (
  <CodeSheet lines={[{ text: '// lalə owes me one tea', skipped: true }, { text: 'WriteLine("tea");' }]} />
)
export const SwitchedOff = () => (
  <CodeSheet lines={[{ text: 'WriteLine("tea");' }, { text: '// WriteLine("sugar");', skipped: true }, { text: 'WriteLine("lemon");' }]} />
)
export const LongNote = () => (
  <CodeSheet lines={[{ text: '/* the cake is gone', skipped: true }, { text: 'and noxud knows why */', skipped: true }, { text: 'WriteLine("tea");' }]} />
)
export const NotAComment = () => <Screen lines={['tea // no sugar']} />

// ---- part 5: braces ----

export const NoBoxes = () => <CodeSheet lines={[{ text: 'WriteLine("tea");' }]} />

// The box of the class, the box of Main in it, and the statement inside.
function Boxes({ closed }: { closed: boolean }) {
  return (
    <g className="scenery-line">
      <path d={closed ? 'M12 20 h316 v212 h-316 Z' : 'M328 160 V20 H12 V232 H120'} fill={closed ? '#5cbcb3' : 'none'} />
      <text x="30" y="50" className="scenery-text" style={{ fontSize: 19 }}>class Program</text>
      <path d="M36 66 h268 v136 h-268 Z" fill="#ffc928" />
      <text x="54" y="96" className="scenery-text" style={{ fontSize: 19 }}>Main()</text>
      <path d="M58 116 h224 v60 h-224 Z" fill="#fff3d6" />
      <text x="72" y="152" className="scenery-text" style={{ fontSize: 18 }}>WriteLine("tea");</text>
    </g>
  )
}

export const BoxInBox = () => <Boxes closed />
export const OpenBox = () => <Boxes closed={false} />
