import { Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'

const table = 236

// ---- the opening scene: samo pours a glass every time the door moves ----

export function OpeningProps({ shot }: { shot: number }) {
  const glasses = [1, 3, 6, 6, 6][shot]
  return Array.from({ length: glasses }, (_, index) => (
    <TeaGlass key={index} x={-85 + index * 34} y={492} scale={0.68} />
  ))
}

// ---- a door for every way the program can go ----

type DoorState = 'open' | 'closed' | 'unasked'

// Above the door is its condition. Only one door is open, and what happens behind it is written there.
// A question mark means: nobody asked this condition, because an earlier door was open already.
function Door({ x, condition, state, behind, width = 92, height = 128 }: { x: number; condition: string | string[]; state: DoorState; behind?: string; width?: number; height?: number }) {
  const half = width / 2
  const top = table - height
  return (
    <>
      <g className="scenery-line" transform={`translate(${x} 0)`}>
        <path d={`M${-half} ${table} V${top} H${half} V${table} Z`} fill={state === 'open' ? '#fff8e7' : 'var(--wood-dark)'} />
        {state === 'open' ? (
          // The open door itself, seen from the side.
          <path d={`M${-half} ${table} V${top} l-13 9 V${table - 2} Z`} fill="var(--wood)" />
        ) : (
          <>
            <path d={`M${-half + 12} ${table - 14} V${top + 14} H${half - 12} V${table - 14} Z`} fill="var(--wood)" />
            <circle cx={half - 20} cy={table - 48} r="5" fill="#ffc928" />
          </>
        )}
        {behind && state === 'open' && (
          <text y={table - 42} textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>
            {behind.split(' ').map((word, line) => (
              <tspan key={line} x="0" dy={line * 21}>
                {word}
              </tspan>
            ))}
          </text>
        )}
        {state === 'unasked' && (
          <text y={table - 56} textAnchor="middle" className="scenery-text" style={{ fontSize: 34, fill: '#fff8e7' }}>
            ?
          </text>
        )}
      </g>
      {state !== 'unasked' && <Sign x={x} y={top + (height < 120 ? 38 : 44)} scale={0.55} ok={state === 'open'} />}
      <Note x={x} y={top - 8} lines={[condition].flat()} color={state === 'open' ? 'yellow' : 'cream'} scale={0.95} />
    </>
  )
}

const Value = ({ x = 170, text }: { x?: number; text: string }) => <Note x={x} y={50} lines={[text]} color="teal" />

// ---- part 1: if ----

export const TwoGuests = () => (
  <>
    <Value text="guests = 2" />
    <Door x={170} condition="guests > 0" state="open" behind="pour tea" />
  </>
)
export const NoGuests = () => (
  <>
    <Value text="guests = 0" />
    <Door x={170} condition="guests > 0" state="closed" />
  </>
)
export const NotOpen = () => (
  <>
    <Value text="open = false" />
    <Door x={170} condition="open" state="closed" />
  </>
)

// ---- part 2: else ----

export const Boiling = () => (
  <>
    <Value text="water = 100" />
    <Door x={95} condition="water >= 100" state="open" behind="make tea" />
    <Door x={255} condition="else" state="unasked" />
  </>
)
export const NotBoiling = () => (
  <>
    <Value text="water = 60" />
    <Door x={95} condition="water >= 100" state="closed" />
    <Door x={255} condition="else" state="open" behind="wait" />
  </>
)
export const TwoQuestions = () => (
  <>
    <Value x={95} text="seats = 1" />
    <Value x={255} text="seats = 0" />
    <Door x={95} condition="seats > 0" state="open" behind="sit down" />
    <Door x={255} condition="seats == 0" state="open" behind="no seats" />
  </>
)

// ---- part 3: else if ----

type Way = [condition: string, state: DoorState, behind?: string]

const ThreeDoors = ({ glasses, ways }: { glasses: number; ways: [Way, Way, Way] }) => (
  <>
    <Value text={`glasses = ${glasses}`} />
    {ways.map(([condition, state, behind], index) => (
      <Door key={index} x={64 + index * 110} condition={condition} state={state} behind={behind} />
    ))}
  </>
)

export const Cake = () => <ThreeDoors glasses={12} ways={[['>= 10', 'open', 'cake'], ['>= 3', 'unasked'], ['else', 'unasked']]} />
export const Cookie = () => <ThreeDoors glasses={5} ways={[['>= 10', 'closed'], ['>= 3', 'open', 'cookie'], ['else', 'unasked']]} />
export const Nothing = () => <ThreeDoors glasses={1} ways={[['>= 10', 'closed'], ['>= 3', 'closed'], ['else', 'open', 'nothing']]} />
export const CakeNobodyGets = () => <ThreeDoors glasses={12} ways={[['>= 3', 'open', 'cookie'], ['>= 10', 'unasked'], ['else', 'unasked']]} />

// ---- part 4: a door behind a door ----

export const InsideBoth = () => (
  <>
    <Value text="open, tables = 2" />
    <Door x={95} condition="open" state="open" />
    <Door x={245} condition="tables > 0" state="open" behind="come in" height={108} />
  </>
)
export const StuckBetween = () => (
  <>
    <Value text="open, tables = 0" />
    <Door x={95} condition="open" state="open" />
    <Door x={245} condition="tables > 0" state="closed" height={108} />
  </>
)
export const StreetDoor = () => (
  <>
    <Value text="not open, tables = 2" />
    <Door x={95} condition="open" state="closed" />
    <Door x={245} condition="tables > 0" state="unasked" height={108} />
  </>
)
export const OneDoorForBoth = () => (
  <>
    <Value text="open, tables = 0" />
    <Door x={95} condition={['open &&', 'tables > 0']} state="closed" height={108} />
    <Door x={245} condition="else" state="open" behind="closed" height={108} />
  </>
)

// ---- part 5: boundary values ----

// The ages from 3 to 9. The yellow ones get their tea for free, and the arrow shows the tested one.
function Ages({ condition, lastFree, tested }: { condition: string; lastFree: number; tested: number }) {
  const place = (age: number) => 36 + (age - 3) * 44
  return (
    <g className="scenery-line">
      <Note x={170} y={64} lines={[condition]} />
      <path d={`M${place(tested)} 88 V122 m-10 -11 l10 11 l10 -11`} fill="none" />
      <path d="M12 160 H328" />
      {[3, 4, 5, 6, 7, 8, 9].map((age) => (
        <g key={age}>
          <circle cx={place(age)} cy="160" r="20" fill={age <= lastFree ? '#ffc928' : '#fff'} />
          <text x={place(age)} y="167" textAnchor="middle" className="scenery-text" style={{ fontSize: 20 }}>
            {age}
          </text>
        </g>
      ))}
      <path d={`M${place(3) - 18} 196 v10 H${place(lastFree) + 18} v-10`} fill="none" />
      <text x={(place(3) + place(lastFree)) / 2} y="228" textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>
        free
      </text>
    </g>
  )
}

export const FiveIsFree = () => <Ages condition="age < 6" lastFree={5} tested={5} />
export const SixPays = () => <Ages condition="age < 6" lastFree={5} tested={6} />
export const SixIsFree = () => <Ages condition="age <= 6" lastFree={6} tested={6} />
