import type { ReactNode } from 'react'
import { Arrow, Jar, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'

// ---- the opening scene: four glasses for three guests, and at last six ----

export function CountedProps({ shot }: { shot: number }) {
  return Array.from({ length: shot === 5 ? 6 : 4 }, (_, index) => <TeaGlass key={index} x={-84 + index * 31} y={493} scale={0.62} />)
}

// ---- code on a board ----

// Lines of code under each other. The line where the program stands is yellow, and a red dot is a breakpoint.
function CodeLines({ lines, y = 14, at, dot }: { lines: string[]; y?: number; at?: number; dot?: number }) {
  return (
    <g className="scenery-line">
      {lines.map((line, index) => (
        <g key={index} transform={`translate(8 ${y + index * 36})`}>
          <path d="M22 0 H324 V36 H22 Z" fill={index === at ? '#ffc928' : '#fff3d6'} />
          {index === dot && <circle cx="8" cy="18" r="8" fill="#e5533d" />}
          <text x="34" y="24" className="scenery-text" style={{ fontSize: 18, whiteSpace: 'pre' }}>{line}</text>
        </g>
      ))}
    </g>
  )
}

// The middle of a letter on such a line. The first column is 1.
const column = (number: number) => 42 + (number - 0.5) * 10.84

// ---- part 1: three kinds of mistakes ----

// A program is built, then it runs, then somebody reads what it printed.
function Stages({ signs, output }: { signs: (boolean | undefined)[]; output: string }) {
  return ['build', 'run', output].map((name, index) => (
    <g key={name}>
      <Note x={54 + index * 114} y={110} lines={[name]} color={signs[index] === undefined ? 'cream' : signs[index] ? 'green' : 'pink'} />
      {index < 2 && <Arrow from={[106 + index * 114, 89]} to={[130 + index * 114, 89]} />}
      {signs[index] !== undefined && <Sign x={54 + index * 114} y={190} ok={signs[index]} />}
    </g>
  ))
}

export const StopsAtBuild = () => <Stages signs={[false, undefined, undefined]} output="?" />
export const StopsWhileRunning = () => <Stages signs={[true, false, undefined]} output="?" />
export const WrongAnswer = () => <Stages signs={[true, true, false]} output="-3" />

// ---- part 2: reading the message ----

export const LineAndColumn = () => (
  <>
    <CodeLines lines={['int total = 8;', 'Console.WriteLine(totl);']} at={1} />
    <Arrow from={[column(19), 150]} to={[column(19), 94]} />
    <Note x={column(19)} y={200} lines={['(2,19)']} color="pink" />
  </>
)
export const FoundAtTheEnd = () => (
  <>
    <CodeLines lines={['if (glasses > 2)', '{', '    WriteLine("many");']} at={2} />
    <path className="scenery-line" d="M30 130 H332 V166 H30 Z" fill="none" strokeDasharray="7 9" />
    <Note x={110} y={226} lines={['} ?']} color="pink" />
    <Arrow from={[110, 180]} to={[70, 152]} />
  </>
)
export const OneQuote = () => (
  <>
    <CodeLines lines={['string guest = "dolma;']} at={0} />
    <Arrow from={[column(16), 112]} to={[column(16), 58]} />
    <Note x={column(16) - 20} y={164} lines={['CS1010']} color="pink" />
    <Arrow from={[column(23), 112]} to={[column(23), 58]} />
    <Note x={column(23) + 6} y={164} lines={['CS1003']} color="pink" />
  </>
)

// ---- part 3: the stack trace ----

// The newest call is on top.
function Stack({ chosen }: { chosen?: number }) {
  return ['Kitchen.Share  line 8', 'Main  line 2'].map((call, index) => (
    <Note key={call} x={170} y={120 + index * 62} scale={1.1} lines={[call]} color={index === chosen ? 'yellow' : 'cream'} />
  ))
}

export const TopOfStack = () => (
  <>
    <Stack chosen={0} />
    <Note x={170} y={48} lines={['6 / 0']} color="pink" />
  </>
)
export const WhoCalled = () => (
  <>
    <Stack chosen={1} />
    <Note x={170} y={236} lines={['guests: 0']} color="pink" />
  </>
)
export const NotCalled = () => (
  <>
    <Note x={90} y={90} lines={['guests > 0']} color="yellow" />
    <Sign x={220} y={96} ok={false} />
    <Arrow from={[90, 102]} to={[90, 146]} />
    <Note x={90} y={196} lines={['"nobody"']} color="green" />
    <Sign x={220} y={200} ok />
  </>
)

// ---- part 4: printing the values ----

export const OnlyTheEnd = () => (
  <>
    <Jar x={110} y={200} name="teas" value="4" />
    <Sign x={230} y={190} scale={1.2} ok={false} />
  </>
)

function Rounds({ rounds }: { rounds: (string | undefined)[] }) {
  return rounds.map((text, index) => (
    <g key={index}>
      {text ? (
        <Note x={90} y={74 + index * 68} lines={[text]} color="yellow" />
      ) : (
        <path className="scenery-line" d={`M48 ${32 + index * 68} h84 v42 h-84 Z`} fill="none" strokeDasharray="7 9" />
      )}
      {[0, 1].map((glass) => text && <TeaGlass key={glass} x={184 + glass * 56} y={76 + index * 68} scale={0.9} />)}
      {!text && <Sign x={212} y={78 + index * 68} ok={false} />}
    </g>
  ))
}

export const TwoRounds = () => <Rounds rounds={['1: 2', '2: 4', undefined]} />
export const SixAtLast = () => (
  <>
    <Jar x={90} y={210} name="teas" value="6" color="green" />
    <Sign x={250} y={86} ok />
    {[0, 1, 2, 3, 4, 5].map((glass) => (
      <TeaGlass key={glass} x={180 + (glass % 3) * 56} y={148 + Math.floor(glass / 3) * 72} scale={0.9} />
    ))}
  </>
)

// ---- part 5: the breakpoint ----

const loop = ['for (...; i < guests; ...)', '    teas += 2;']

export const FirstStop = () => (
  <>
    <CodeLines lines={loop} dot={1} at={1} />
    <Jar x={110} y={214} name="i" value="1" color="teal" />
    <Jar x={230} y={214} name="teas" value="0" />
  </>
)
export const SecondStop = () => (
  <>
    <CodeLines lines={loop} dot={1} at={1} />
    <Jar x={110} y={214} name="i" value="2" color="teal" />
    <Jar x={230} y={214} name="teas" value="2" />
  </>
)
export const NeverStops = () => (
  <>
    <CodeLines lines={loop} dot={1} />
    <Note x={110} y={176} lines={['i == 3']} color="pink" />
    <Sign x={230} y={182} ok={false} />
  </>
)

// ---- part 6: stepping ----

const Program = ({ at, children }: { at: number; children: ReactNode }) => (
  <>
    <CodeLines lines={['int y = Twice(x);', 'Console.WriteLine(y);']} at={at} />
    <CodeLines lines={['    int result = n * 2;', '    return result;']} y={96} at={at - 2} />
    {children}
  </>
)

export const SteppedOver = () => (
  <Program at={1}>
    <Note x={180} y={224} lines={['y: 4']} color="teal" />
  </Program>
)
export const SteppedInto = () => (
  <Program at={2}>
    <Note x={180} y={224} lines={['n: 2']} color="teal" />
  </Program>
)
export const SteppedOut = () => (
  <Program at={0}>
    <Note x={180} y={224} lines={['Twice(x) → 4']} color="teal" />
  </Program>
)
