import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { ObjectCard } from '../../../scenery/ObjectCard'

// A padlock. x is its middle and y the line it stands on.
const Lock = ({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) => (
  <g className="scenery-line" transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M-12 -28 v-12 q0 -14 12 -14 t12 14 v12" fill="none" />
    <path d="M-20 -30 h40 v30 h-40 Z" fill="#ffc928" />
    <path d="M0 -20 v9" />
  </g>
)

// ---- the opening scene: somebody has poured lemonade into the samovar ----

const Lemonade = () => (
  <g className="scenery-line" transform="translate(-22 493)">
    <path d="M-14 0 V-36 q0 -8 8 -12 V-62 h12 v14 q8 4 8 12 V0 Z" fill="#fff" fillOpacity="0.8" />
    <path d="M-14 0 V-12 h28 V0 Z" fill="#ffc928" />
    <circle cx="0" cy="-26" r="8" fill="#ffc928" />
  </g>
)
export const LemonadeProps = ({ shot }: { shot: number }) => (
  <>
    {shot > 1 && <Lemonade />}
    {shot > 4 && <Lock x={48} y={493} />}
  </>
)

// ---- part 1: access modifiers ----

// The samovar with its water inside, and a hand that reaches for it from the outside.
function Reaching({ water, word, children }: { water: string; word?: string; children?: ReactNode }) {
  return (
    <>
      <Note x={56} y={150} lines={['= -5']} color="pink" />
      <Arrow from={[96, 130]} to={[128, 130]} />
      <ObjectCard x={226} y={72} width={176} title="Samovar" has={[`water: ${water}`]} color="orange" />
      {word && <Note x={226} y={62} lines={[word]} color="yellow" />}
      {children}
    </>
  )
}
export const OpenLid = () => <Reaching water="-5" word="public" />
export const LockedLid = () => (
  <Reaching water="2" word="private">
    <Lock x={226} y={216} />
  </Reaching>
)
export const LockedAnyway = () => (
  <Reaching water="2">
    <Lock x={226} y={216} />
  </Reaching>
)
export const ThroughTheTap = () => (
  <>
    <ObjectCard x={130} y={64} width={190} title="Samovar" has={['water: 2 → 1']} does={['Pour()', 'WaterLeft()']} chosen="Pour()" color="orange" />
    <Arrow from={[232, 156]} to={[262, 156]} />
    <TeaGlass x={300} y={186} scale={1.2} />
  </>
)

// ---- part 2: a rule in the set ----

// A value on its way to the field, with the rule between them.
function Guarded({ value, ok, sugar, rule = '0 ... 5' }: { value: string; ok: boolean; sugar: number; rule?: string }) {
  return (
    <>
      <Note x={44} y={146} lines={[value]} color={ok ? 'green' : 'pink'} />
      <Arrow from={[74, 126]} to={[100, 126]} />
      <Note x={160} y={122} lines={['set']} color="yellow" />
      <Note x={160} y={164} lines={[rule]} />
      {ok ? <Arrow from={[218, 126]} to={[242, 126]} /> : <Sign x={160} y={222} ok={false} />}
      <Note x={290} y={146} lines={['sugar', `${sugar}`]} color="teal" />
    </>
  )
}
export const Allowed = () => <Guarded value="3" ok sugar={3} />
export const Refused = () => <Guarded value="50" ok={false} sugar={0} />
export const SilentlyDropped = () => <Guarded value="50" ok={false} sugar={0} rule="if ..." />
export const WithFieldWord = () => (
  <>
    <Note x={44} y={146} lines={['4']} color="green" />
    <Arrow from={[72, 126]} to={[104, 126]} />
    <ObjectCard x={214} y={66} width={204} title="Sugar" does={['get;', 'field = value;']} chosen="field = value;" />
  </>
)

// ---- part 3: private set ----

const Water = ({ row, chosen }: { row: string[]; chosen?: string }) => (
  <ObjectCard x={130} y={60} width={190} title="Samovar" has={row} does={['Pour()']} chosen={chosen} color="orange" />
)
export const TapLowersIt = () => (
  <>
    <Water row={['Water: 2 → 1']} chosen="Pour()" />
    <Arrow from={[232, 152]} to={[262, 152]} />
    <TeaGlass x={300} y={182} scale={1.2} />
  </>
)
export const NoHandInside = () => (
  <>
    <Water row={['Water: 2']} />
    <Note x={290} y={136} lines={['= 100']} color="pink" />
    <Sign x={290} y={200} ok={false} />
  </>
)
export const OtherInside = () => (
  <>
    <Water row={['ml: 400 → 200', 'Water: 1']} chosen="ml: 400 → 200" />
    <Arrow from={[232, 152]} to={[262, 152]} />
    <TeaGlass x={300} y={182} scale={1.2} />
  </>
)

// ---- part 4: the rule of the table: never less than 0 and never more than 4 ----

function Seats({ taken, asked, ok }: { taken: number; asked: string; ok: boolean }) {
  return (
    <>
      <Note x={70} y={58} lines={[asked]} color={ok ? 'green' : 'pink'} />
      <Sign x={70} y={130} ok={ok} />
      <g className="scenery-line">
        {[0, 1, 2, 3].map((seat) => (
          <rect key={seat} x={146 + seat * 46} y="130" width="34" height="40" rx="5" fill={seat < taken ? '#f08c3a' : '#fff8e7'} />
        ))}
        <path d="M138 170 h188 v18 h-188 Z M158 188 v44 M306 188 v44" fill="var(--wood-light)" />
      </g>
      <Note x={232} y={118} lines={[`Taken: ${taken}`]} color={taken < 0 ? 'pink' : 'yellow'} />
    </>
  )
}
export const FullTable = () => <Seats taken={3} asked="Seat(3)" ok={false} />
export const HoleInTheRule = () => <Seats taken={-10} asked="Seat(-10)" ok />
export const NotEvenBorn = () => (
  <>
    <Note x={170} y={90} lines={['new Table(9)']} color="pink" />
    <Arrow from={[170, 100]} to={[170, 130]} />
    <Sign x={170} y={196} scale={1.2} ok={false} />
  </>
)

// ---- part 5: read-only ----

const Case = ({ rows, chosen }: { rows: string[]; chosen?: string }) => (
  <ObjectCard x={110} y={64} width={170} title="Case" has={rows} chosen={chosen} />
)
export const NumberStays = () => (
  <>
    <Case rows={['Number: 7']} />
    <Note x={272} y={118} lines={['= 8']} color="pink" />
    <Sign x={272} y={186} ok={false} />
  </>
)
export const WipedClean = () => (
  <>
    <Case rows={['Clues']} />
    <Arrow from={[200, 116]} to={[232, 116]} />
    <Note x={280} y={136} lines={['0']} color="pink" />
    <Note x={280} y={206} lines={['Clear()']} color="yellow" />
  </>
)
export const OnlyLook = () => (
  <>
    <Case rows={['Clues']} />
    <Arrow from={[200, 116]} to={[232, 116]} />
    <Note x={284} y={148} lines={['hoof', 'crumbs']} color="teal" />
    <Note x={284} y={216} lines={['Add()']} color="pink" />
    <Sign x={210} y={220} ok={false} />
  </>
)
