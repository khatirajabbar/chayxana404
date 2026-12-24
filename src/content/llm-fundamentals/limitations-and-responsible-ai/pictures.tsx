import type { ReactNode } from 'react'
import { useLocale } from '../../../locale'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

function Words({ x, y, size = 18, children }: { x: number; y: number; size?: number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: size }}>
      {children}
    </text>
  )
}

// ---- the opening scene: winter boots in july ----

function Boot({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g className="scenery-line" transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-20 -58 H12 V-24 Q34 -22 36 -4 V0 H-20 Z" fill="#8d60a9" />
      <path d="M-24 -64 H16 V-50 H-24 Z" fill="#fff8e7" />
    </g>
  )
}

export const BootProps = ({ shot }: { shot: number }) =>
  shot < 2 ? <TeaGlass x={-50} y={492} scale={0.8} /> : (
    <>
      <Boot x={-62} y={492} scale={0.72} />
      <Boot x={-26} y={492} scale={0.72} />
    </>
  )

// ---- part 1: the exam, with points for a guess and for an empty line ----

function Exam({ guess, honest }: { guess: number; honest: number }) {
  return (
    <>
      {[{ x: 90, answer: '1704!', points: guess }, { x: 250, answer: '...', points: honest }].map(({ x, answer, points }) => (
        <g key={answer}>
          <path className="scenery-line" d={`M${x - 62} 20 h124 v130 h-124 Z`} fill="#fff" />
          <path className="scenery-line scenery-line-thin" d={`M${x - 44} 46 h88 M${x - 44} 66 h60`} />
          <Words x={x} y={122} size={26}>{answer}</Words>
          <Note x={x} y={222} lines={[String(points)]} color={points === Math.max(guess, honest) ? 'yellow' : 'cream'} scale={1.3} />
        </g>
      ))}
    </>
  )
}
export const GuessWins = () => <Exam guess={2} honest={0} />
export const HonestWins = () => <Exam guess={-6} honest={0} />
export const MaySayNo = () => (
  <>
    <Note x={165} y={92} lines={['who built it?']} color="teal" scale={1.1} />
    <Arrow from={[165, 102]} to={[165, 140]} />
    <Note x={165} y={196} lines={['not in the text']} color="green" scale={1.1} />
  </>
)

// ---- part 2: a time line that ends ----

function TimeLine({ source }: { source?: string }) {
  const { locale } = useLocale()
  return (
    <>
      <path className="scenery-line" d="M14 120 H190" />
      <path className="scenery-line" d="M206 120 H318" strokeDasharray="4 11" />
      <path className="scenery-line" d="M198 84 V156" />
      {[40, 80, 120, 160].map((x) => <circle key={x} className="scenery-line" cx={x} cy="120" r="8" fill={thingColors.yellow} />)}
      <Words x={102} y={72} size={20}>{locale === 'az' ? 'gördü' : 'saw it'}</Words>
      <circle className="scenery-line" cx="284" cy="120" r="11" fill={source ? '#9ed08d' : thingColors.pink} />
      <Words x={284} y={86} size={24}>{source ? '✓' : '?'}</Words>
      <Words x={198} y={182} size={19}>cutoff</Words>
      {source && (
        <>
          <Note x={284} y={228} lines={[source]} color="teal" />
          <Arrow from={[284, 176]} to={[284, 142]} />
        </>
      )}
    </>
  )
}
export const AfterCutoff = () => <TimeLine />
export const WithNews = () => <TimeLine source="news" />
export const OldWay = () => (
  <>
    <Note x={92} y={128} lines={['v1', 'v1', 'v1', 'v1']} />
    <Note x={92} y={206} lines={['v2']} color="teal" />
    <Arrow from={[132, 110]} to={[186, 110]} />
    <Note x={246} y={128} lines={['use v1!']} color="pink" />
    <Sign x={246} y={204} ok={false} />
  </>
)

// ---- part 3: how kamran checks ----

export const RanTheCode = () => (
  <>
    <Note x={165} y={92} lines={['.Capitalize()']} color="pink" scale={1.2} />
    <Arrow from={[165, 102]} to={[165, 140]} />
    <Note x={130} y={210} lines={['CS1061']} scale={1.2} />
    <Sign x={250} y={216} ok={false} />
  </>
)
export const OpenedLink = () => (
  <>
    <path className="scenery-line" d="M30 40 H300 V214 H30 Z" fill="#fff" />
    <path className="scenery-line" d="M30 40 H300 V76 H30 Z" fill={thingColors.teal} />
    <circle className="scenery-line scenery-line-thin" cx="52" cy="58" r="6" fill={thingColors.yellow} />
    <circle className="scenery-line scenery-line-thin" cx="76" cy="58" r="6" fill={thingColors.pink} />
    <Words x={165} y={150} size={50}>404</Words>
    <Words x={165} y={188} size={20}>not found</Words>
  </>
)
export const FoundQuote = () => (
  <>
    <path className="scenery-line" d="M40 24 H200 V228 H40 Z" fill="#fff8e7" />
    <path className="scenery-line scenery-line-thin" d="M60 54 H180 M60 78 H168 M60 156 H180 M60 180 H150 M60 204 H172" />
    <path className="scenery-line" d="M52 98 H188 V134 H52 Z" fill={thingColors.yellow} />
    <Words x={120} y={123} size={20}>“9 - 22”</Words>
    <Sign x={262} y={144} ok scale={1.3} />
  </>
)
export const AskedAgain = () => (
  <>
    <Note x={90} y={70} lines={['sure?']} color="teal" />
    <Note x={236} y={110} lines={['yes!']} color="pink" />
    <Note x={90} y={160} lines={['sure?']} color="teal" />
    <Note x={236} y={206} lines={['sorry, no!']} color="pink" />
  </>
)

// ---- part 4: two bars for two people with the same skill ----

type Bar = { name: string; skill: number; extra: number }

function Bars({ bars, extraColor = 'pink' }: { bars: Bar[]; extraColor?: ThingColor }) {
  return (
    <>
      {bars.map(({ name, skill, extra }, index) => {
        const x = 90 + index * 150
        const skillTop = 196 - skill * 9
        const top = skillTop - extra * 9
        return (
          <g key={name}>
            <path className="scenery-line" d={`M${x - 34} 196 V${skillTop} h68 V196 Z`} fill={thingColors.teal} />
            {extra > 0 && <path className="scenery-line" d={`M${x - 34} ${skillTop} V${top} h68 V${skillTop} Z`} fill={thingColors[extraColor]} />}
            <Words x={x} y={top - 12} size={22}>{skill + extra}</Words>
            <Words x={x} y={226} size={20}>{name}</Words>
          </g>
        )
      })}
    </>
  )
}
export const OldHabit = () => <Bars bars={[{ name: 'city', skill: 8, extra: 9 }, { name: 'village', skill: 8, extra: 1 }]} />
export const OnlySkill = () => <Bars bars={[{ name: 'city', skill: 8, extra: 0 }, { name: 'village', skill: 8, extra: 0 }]} />
export const HiddenClue = () => <Bars extraColor="orange" bars={[{ name: 'school A', skill: 8, extra: 6 }, { name: 'school B', skill: 8, extra: 1 }]} />

// ---- part 5: what belongs to somebody else ----

export const GuestList = () => (
  <>
    <Note x={130} y={170} lines={['samir', '+994 ...', 'nut allergy']} color="pink" scale={1.15} />
    <Sign x={276} y={150} ok={false} scale={1.2} />
  </>
)

function CodeFile({ licence, ok }: { licence: string; ok: boolean }) {
  return (
    <>
      <path className="scenery-line" d="M50 24 H220 V228 H50 Z" fill="#fff" />
      <path className="scenery-line scenery-line-thin" d="M72 122 H150 M88 146 H190 M88 170 H176 M72 194 H130" />
      <path className="scenery-line" d="M62 40 H208 V84 H62 Z" fill={thingColors[ok ? 'green' : 'pink']} />
      <Words x={135} y={69} size={21}>{licence}</Words>
      <Sign x={280} y={150} ok={ok} scale={1.2} />
    </>
  )
}
export const NoLicence = () => <CodeFile licence="licence: ?" ok={false} />
export const WithLicence = () => <CodeFile licence="MIT, samo" ok />
export const WhoseIsIt = () => (
  <>
    <path className="scenery-line" d="M95 20 H235 V156 H95 Z" fill="#fff" />
    <circle className="scenery-line" cx="165" cy="88" r="54" fill={thingColors.yellow} />
    <TeaGlass x={165} y={122} scale={1.2} />
    <Note x={64} y={212} lines={['you?']} color="yellow" />
    <Note x={165} y={212} lines={['AI?']} color="teal" />
    <Note x={272} y={212} lines={['nobody?']} />
  </>
)

// ---- part 6: how bad is a mistake, and can i check it? ----

function Scale({ harm, person }: { harm: 'low' | 'high'; person?: boolean }) {
  const angle = harm === 'low' ? -60 : 60
  return (
    <>
      <path className="scenery-line" d="M45 160 A110 110 0 0 1 100 65 L165 160 Z" fill={thingColors.green} />
      <path className="scenery-line" d="M100 65 A110 110 0 0 1 220 65 L165 160 Z" fill={thingColors.yellow} />
      <path className="scenery-line" d="M220 65 A110 110 0 0 1 275 160 L165 160 Z" fill={thingColors.red} />
      <path className="scenery-line" d="M165 160 V74" transform={`rotate(${angle} 165 160)`} strokeWidth="8" />
      <circle className="scenery-line" cx="165" cy="160" r="12" fill="#fff8e7" />
      <Note x={165} y={226} lines={[person ? 'AI + human' : harm === 'low' ? 'AI' : 'human']} color={person ? 'yellow' : harm === 'low' ? 'teal' : 'cream'} scale={1.05} />
    </>
  )
}
export const CheapMistake = () => <Scale harm="low" />
export const Allergy = () => <Scale harm="high" />
export const HumanDecides = () => <Scale harm="high" person />
export const SignedByYou = () => (
  <>
    <Note x={165} y={140} lines={['cake: 0.50', 'signed: lale']} scale={1.3} />
    <path className="scenery-line" d="M80 160 q20 -14 34 0 t34 0 t34 0 t34 0" fill="none" />
    <Words x={165} y={206} size={22}>AI?  ✗</Words>
  </>
)
