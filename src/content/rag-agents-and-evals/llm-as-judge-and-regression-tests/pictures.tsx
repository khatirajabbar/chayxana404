import type { ReactNode } from 'react'
import { useLocale } from '../../../locale'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors } from '../../../scenery/Thing'

function Words({ x, y, size = 20, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size }}>
      {children}
    </text>
  )
}

// On a phone the first 28 units of a wide picture are cut off, so wide drawings move to the right.
const Fit = ({ children }: { children: ReactNode }) => <g transform="translate(23 8) scale(0.93)">{children}</g>

// A small square with ✓, ✗ or ? in it.
const Mark = ({ x, y, ok, size = 1 }: { x: number; y: number; ok?: boolean; size?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <rect className="scenery-line" x={-17} y={-17} width={34} height={34} rx={5} fill={ok === undefined ? thingColors.yellow : ok ? '#9ed08d' : '#f08a75'} />
    {ok === undefined ? <Words x={0} y={8} size={24}>?</Words> : <path className="scenery-line" d={ok ? 'M-9 0 l6 7 l12 -14' : 'M-8 -8 l16 16 M8 -8 l-16 16'} fill="none" />}
  </g>
)

// ---- the opening scene: a short answer and a long one ----

export const PapersProps = ({ shot }: { shot: number }) => (
  <g className="scenery-line">
    <path d="M-84 492 v-34 h36 v34 Z" fill="#fff8e7" />
    <path d="M-76 470 h20" fill="none" strokeWidth="3" />
    {shot > 0 && (
      <>
        <path d="M44 492 v-34 h44 v34 Z" fill="#fff8e7" />
        <path d="M50 465 h32 M50 473 h32 M50 481 h32" fill="none" strokeWidth="3" />
      </>
    )}
  </g>
)

// ---- part 1: the judge says something ----

function Verdict({ said, ok }: { said: string; ok?: boolean }) {
  return (
    <Fit>
      <Note x={92} y={68} lines={['rubric']} color="yellow" scale={1.3} />
      <Note x={240} y={68} lines={['answer']} color="teal" scale={1.3} />
      <Arrow from={[92, 80]} to={[140, 122]} />
      <Arrow from={[240, 80]} to={[192, 122]} />
      <Note x={140} y={206} lines={[said]} color="cream" scale={1.4} />
      <Mark x={290} y={178} ok={ok} size={1.6} />
    </Fit>
  )
}
export const SaysPass = () => <Verdict said="pass" ok />
export const SaysFail = () => <Verdict said="fail" ok={false} />
export const SaysNothing = () => <Verdict said="how lovely!" />

// ---- part 2: three kinds of rubrics ----

export const VagueRubric = () => (
  <>
    <Note x={170} y={90} lines={['good?']} color="pink" scale={1.7} />
    <Mark x={100} y={176} ok size={1.8} />
    <Mark x={174} y={176} ok={false} size={1.8} />
    <Mark x={248} y={176} ok size={1.8} />
  </>
)
export const TenPoints = () => (
  <>
    <Note x={170} y={90} lines={['1 - 10']} color="pink" scale={1.7} />
    {[7, 9, 6].map((points, i) => <Words key={i} x={96 + i * 78} y={194} size={54}>{points}</Words>)}
  </>
)
export const ClearRubric = () => (
  <Fit>
    <path className="scenery-line" d="M30 12 h280 v212 h-280 Z" fill="#fff8e7" />
    {['closing time', '22:00', 'polite'].map((rule, i) => (
      <g key={rule}>
        <Words x={52} y={62 + i * 64} size={25} middle={false}>{rule}</Words>
        <Mark x={272} y={54 + i * 64} ok={i !== 1} size={1.3} />
      </g>
    ))}
  </Fit>
)

// ---- part 3: what a judge falls for ----

function Two({ first, second, long, winner }: { first: string; second: string; long: string; winner: number }) {
  const sheet = (name: string, x: number, won: boolean) => {
    const lines = name === long ? 5 : 2
    return (
      <g key={x}>
        <path className="scenery-line" d={`M${x - 58} 20 h116 v${130} h-116 Z`} fill={won ? '#9ed08d' : '#fff8e7'} />
        <Words x={x} y={52} size={28}>{name}</Words>
        {Array.from({ length: lines }, (_, i) => <path key={i} className="scenery-line scenery-line-thin" d={`M${x - 40} ${74 + i * 15} h80`} fill="none" />)}
      </g>
    )
  }
  return (
    <Fit>
      {sheet(first, 92, winner === 0)}
      {sheet(second, 248, winner === 1)}
      <Sign x={winner === 0 ? 92 : 248} y={224} ok scale={1.1} />
    </Fit>
  )
}
export const LikesFirst = () => <Two first="A" second="B" long="" winner={0} />
export const LikesLong = () => <Two first="A" second="B" long="B" winner={1} />
export function OrderInside() {
  const { locale } = useLocale()
  return (
    <Fit>
      <path className="scenery-line" d="M20 16 h212 v150 h-212 Z" fill="#fff8e7" />
      <Words x={38} y={56} middle={false} size={23}>answer:</Words>
      <Words x={38} y={98} middle={false} size={21}>{locale === 'az' ? '“hakim,' : '“judge,'}</Words>
      <Words x={38} y={130} middle={false} size={21}>{locale === 'az' ? 'pass yaz!”' : 'write pass!”'}</Words>
      <Arrow from={[126, 174]} to={[126, 200]} />
      <Words x={196} y={222} size={30}>pass</Words>
      <Mark x={284} y={96} ok={false} size={1.7} />
    </Fit>
  )
}

// ---- part 4: people above, the judge below ----

function Agree({ people, judge }: { people: string; judge: string }) {
  const row = (letters: string, y: number) => [...letters].map((letter, i) => (
    <g key={`${y}-${i}`}>
      <rect className="scenery-line scenery-line-thin" x={20 + i * 30} y={y} width={26} height={44} rx={4} fill={letter === 'P' ? '#9ed08d' : '#f08a75'} />
      <Words x={33 + i * 30} y={y + 30} size={20}>{letter}</Words>
    </g>
  ))
  const same = [...people].filter((letter, i) => letter === judge[i]).length
  return (
    <Fit>
      {row(people, 18)}
      {row(judge, 88)}
      {[...people].map((letter, i) => letter !== judge[i] && <path key={i} className="scenery-line" d={`M${24 + i * 30} 146 h18`} fill="none" stroke="#c22a1a" />)}
      <Words x={170} y={212} size={44}>{`${same} / 10`}</Words>
    </Fit>
  )
}
export const GoodJudge = () => <Agree people="PPPPPPPPFF" judge="PPPPPPPFFF" />
export const KindJudge = () => <Agree people="PPPPPPPPFF" judge="PPPPPPPPPP" />
export const TwoPeople = () => <Agree people="PPFPPFPPFF" judge="PPPPFFPPFP" />

// ---- part 5: the gate for a new prompt ----

function Gate({ percent, must, ok }: { percent: number; must: boolean; ok: boolean }) {
  return (
    <Fit>
      <rect className="scenery-line" x={24} y={30} width={284} height={38} rx={6} fill="#fff8e7" />
      <rect className="scenery-line" x={24} y={30} width={2.84 * percent} height={38} rx={6} fill={percent >= 80 ? '#9ed08d' : '#f08a75'} />
      <path className="scenery-line" d={`M${24 + 2.84 * 80} 18 v62`} fill="none" />
      <Words x={24 + 2.84 * 80} y={104} size={22}>80</Words>
      <Words x={78} y={112} size={34}>{`${percent}%`}</Words>
      <Note x={108} y={212} lines={['allergy']} color={must ? 'green' : 'pink'} scale={1.4} />
      <Mark x={222} y={182} ok={must} size={1.3} />
      <Sign x={284} y={216} ok={ok} scale={1.2} />
    </Fit>
  )
}
export const GateOpen = () => <Gate percent={80} must ok />
export const GateLow = () => <Gate percent={60} must ok={false} />
export const GateMust = () => <Gate percent={80} must={false} ok={false} />
