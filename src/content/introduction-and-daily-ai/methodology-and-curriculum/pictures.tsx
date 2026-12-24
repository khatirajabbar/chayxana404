import { Arrow, Jar, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const table = 236

function Words({ x, y, size = 20, children }: { x: number; y: number; size?: number; children: string }) {
  return (
    <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: size }}>
      {children}
    </text>
  )
}

// A book. Closed, or open with lines to read.
function Book({ x, y, open, scale = 1 }: { x: number; y: number; open: boolean; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className="scenery-line">
      {open ? (
        <>
          <path d="M0 -10 Q-34 -26 -70 -10 V-86 Q-34 -102 0 -86 Q34 -102 70 -86 V-10 Q34 -26 0 -10 Z" fill="#fff8e7" />
          <path d="M0 -10 V-86 M-54 -72 q20 -7 40 0 M-54 -52 q20 -7 40 0 M-54 -32 q20 -7 40 0 M14 -72 q20 -7 40 0 M14 -52 q20 -7 40 0" fill="none" />
        </>
      ) : (
        <>
          <path d="M-42 0 v-92 h84 v92 Z" fill={thingColors.teal} />
          <path d="M-28 0 v-92" />
          <path d="M-14 -66 h40 M-14 -48 h40" />
        </>
      )}
    </g>
  )
}

// ---- the opening scene ----

// noxud's swimming book, and a tub of water. In the end the book is all that stays dry.
export function SwimProps({ shot }: { shot: number }) {
  const splash = shot >= 3
  return (
    <>
      <g className="scenery-line">
        <path d="M-58 440 q58 -14 116 0 l-10 52 h-96 Z" fill="var(--wood)" />
        <ellipse cx="0" cy="441" rx="56" ry="10" fill={thingColors.blue} />
        {splash && (
          <path
            d="M58 350 q12 -26 24 0 q0 16 -12 16 t-12 -16 Z M56 404 q9 -20 18 0 q0 12 -9 12 t-9 -12 Z M-80 356 q12 -26 24 0 q0 16 -12 16 t-12 -16 Z"
            style={{ strokeWidth: 4 }}
            fill="#a9dcf2"
          />
        )}
      </g>
      {!splash && <Book x={74} y={496} open scale={0.42} />}
    </>
  )
}

// ---- part 1: remembering ----

export const ReadAgain = () => (
  <>
    <Book x={110} y={table} open scale={1.3} />
    <Note x={260} y={120} lines={['x 7']} color="pink" />
  </>
)

export const CloseAndSay = () => (
  <>
    <Book x={80} y={table} open={false} scale={1.2} />
    <Note x={230} y={130} lines={['int = 3, 7 ✓', 'bool = ?']} color="yellow" />
  </>
)

export const ThenCheck = () => (
  <>
    <Book x={110} y={table} open scale={1.2} />
    <Note x={200} y={106} lines={['int = 3, 7 ✓', 'bool = true ✓']} color="teal" />
  </>
)

// ---- part 2: days ----

// One square for every day. The number in it is how many hours or questions that day gets.
function Days({ days, color }: { days: Record<number, string>; color: ThingColor }) {
  return (
    <>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((day) => {
        const x = 12 + (day % 4) * 80
        const y = day < 4 ? 40 : 142
        return (
          <g key={day}>
            <path className="scenery-line" d={`M${x} ${y} h70 v88 h-70 Z`} fill={day in days ? thingColors[color] : '#fff8e7'} />
            <Words x={x + 35} y={y + 24} size={17}>{String(day)}</Words>
            <Words x={x + 35} y={y + 64} size={24}>{days[day] ?? ''}</Words>
          </g>
        )
      })}
    </>
  )
}

export const OneNight = () => <Days color="pink" days={{ 0: '4 h' }} />
export const ManyDays = () => <Days color="yellow" days={{ 0: '1 h', 1: '1 h', 3: '1 h', 7: '1 h' }} />
// Every wait is counted from the last answer, so these are not days of one week.
export const Comeback = () => (
  <>
    {['✗', '+1 ✓', '+3 ✓', '+7 ✓'].map((answer, index) => (
      <Note key={answer} x={38 + index * 86} y={160} lines={[answer]} color={index === 0 ? 'pink' : 'teal'} />
    ))}
  </>
)

// ---- part 3: code ----

export const Guess = () => (
  <>
    <Jar x={80} y={table} name="glasses" value="3" />
    <Note x={230} y={150} lines={['5 ?']} color="yellow" />
  </>
)

export const RanIt = () => (
  <>
    <Jar x={80} y={table} name="glasses" value="5" oldValue="3" />
    <Note x={230} y={130} lines={['5']} color="yellow" />
    <Sign x={230} y={table} ok />
  </>
)

export const ChangedIt = () => (
  <>
    <Jar x={80} y={table} name="glasses" value="6" oldValue="3" />
    <Note x={230} y={130} lines={['glasses * 2']} color="teal" />
    <TeaGlass x={200} y={table} />
    <TeaGlass x={260} y={table} />
  </>
)

export const BrokeIt = () => (
  <>
    <Note x={130} y={130} lines={['glasses * 2']} color="pink" />
    <Note x={250} y={table} lines={[';']} color="yellow" />
    <Sign x={130} y={table} ok={false} />
  </>
)

// ---- part 4: a question ----

export const OnlyHelp = () => (
  <>
    <Note x={150} y={130} lines={['???']} color="pink" />
    <Sign x={150} y={table} ok={false} />
  </>
)

export const GoodQuestion = () => (
  <>
    <Note x={90} y={90} lines={['want: 1.5']} color="teal" />
    <Note x={250} y={90} lines={['get: 1']} color="pink" />
    <Note x={160} y={table} lines={['int sugar = 3;', 'int glasses = 2;', 'sugar / glasses']} />
  </>
)

export const MadeSmall = () => (
  <>
    <Note x={70} y={table} lines={['~~~~', '~~~~', '3 / 2', '~~~~', '~~~~', '~~~~']} />
    <Arrow from={[128, 170]} to={[186, 170]} />
    <Note x={252} y={190} lines={['3 / 2']} color="yellow" />
  </>
)

// ---- part 5: the course ----

const floorNames = ['setup', 'C#', 'SQL', 'web', 'DevOps', 'project', 'hiring']

// The tea house from the outside: floor 1 is at the bottom. The yellow floors are the ones in question.
function House({ lit }: { lit: number[] }) {
  return (
    <>
      <path className="scenery-line" d="M50 34 L170 2 L290 34 Z" fill={thingColors.red} />
      {floorNames.map((name, index) => {
        const y = table - (index + 1) * 29
        return (
          <g key={name}>
            <path className="scenery-line" d={`M70 ${y} h200 v29 h-200 Z`} fill={lit.includes(index + 1) ? thingColors.yellow : '#fff8e7'} />
            <Words x={170} y={y + 21} size={18}>{`${index + 1} ${name}`}</Words>
          </g>
        )
      })}
    </>
  )
}

export const WholeHouse = () => <House lit={[1, 2, 3, 4, 5, 6, 7]} />
export const DatabaseFloor = () => <House lit={[2, 3]} />
export const AiFloors = () => <House lit={[1, 2, 3, 4, 6]} />
export const ProjectFloor = () => <House lit={[2, 3, 4, 5, 6]} />
