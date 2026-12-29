import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Wide, Words } from '../../aspnet-core-fundamentals/drawing'
import { Sheet } from '../drawing'

// ---- a wall of bricks, `y` is the ground ----

function Bricks({ x, y, rows, brick = 22 }: { x: number; y: number; rows: number; brick?: number }) {
  return (
    <>
      {Array.from({ length: rows }, (_, row) => (
        <g key={row}>
          <Box x={x - brick + (row % 2) * 6} y={y - (row + 1) * 14} width={brick} height={14} fill={thingColors.orange} />
          <Box x={x + (row % 2) * 6} y={y - (row + 1) * 14} width={brick} height={14} fill={thingColors.orange} />
        </g>
      ))}
    </>
  )
}

// The opening scene: a wall on the counter, a paper that flies over it, and in the end no wall.
export function WallProps({ shot }: { shot: number }) {
  return (
    <>
      {shot < 4 && <Bricks x={62} y={492} rows={3} />}
      {shot === 0 && <Note x={-62} y={492} lines={['tea']} color="green" scale={0.9} />}
      {shot >= 4 && <TeaGlass x={62} y={492} scale={0.8} />}
    </>
  )
}

// ---- part 1 ----

const Computer = ({ x, name, color, line }: { x: number; name: string; color: ThingColor; line: string }) => (
  <Sheet x={x - 66} y={50} width={132} height={104} name={name} color={color}><Words x={x} y={124}>{line}</Words></Sheet>
)
export const WorksHere = () => (
  <>
    <Computer x={92} name="lale" color="yellow" line="tea: 2" />
    <Bricks x={186} y={234} rows={14} brick={18} />
    <Sign x={92} y={222} ok />
  </>
)
export const OverTheWall = () => (
  <Wide>
    <Bricks x={130} y={234} rows={14} brick={18} />
    <Computer x={246} name="samo" color="teal" line="tea: ?" />
    <Note x={58} y={96} lines={['Tea.cs']} color="green" scale={0.9} />
    <Arrow from={[58, 40]} to={[156, 24]} />
    <Sign x={246} y={222} ok={false} />
  </Wide>
)
export const NoWall = () => (
  <>
    <Computer x={92} name="lale" color="yellow" line="tea: 2" />
    <Computer x={248} name="samo" color="teal" line="tea: 2" />
    <Note x={170} y={226} lines={['start.sh']} color="green" />
  </>
)

// ---- part 2: how many papers are in the box? ----

const Box2 = ({ commits, late }: { commits: number; late?: boolean }) => (
  <>
    <Sheet x={24} y={150} width={90} height={80} name="v1" color="teal" />
    <Arrow from={[124, 194]} to={[196, 194]} />
    <Sheet x={206} y={150} width={90} height={80} name="v2" color={late ? 'orange' : 'green'} />
    {Array.from({ length: commits }, (_, index) => (
      <Box key={index} x={222 - (index % 2) * 8} y={118 - index * 24} width={66} height={20} fill={thingColors.yellow} />
    ))}
    <Words x={98} y={92} size={24}>{commits + ' ?'}</Words>
  </>
)
export const OneSuspect = () => <Box2 commits={1} />
export const FiveSuspects = () => <Box2 commits={5} late />
export const OneBigSuspect = () => (
  <>
    <Sheet x={24} y={150} width={90} height={80} name="v1" color="teal" />
    <Arrow from={[124, 194]} to={[196, 194]} />
    <Sheet x={206} y={150} width={90} height={80} name="v2" color="orange" />
    <Box x={176} y={24} width={146} height={114} fill={thingColors.yellow} />
    <Words x={249} y={74}>3 files</Words>
    <Words x={249} y={104}>1 commit</Words>
  </>
)

// ---- part 3: the loop ----

const stops: [string, number, number][] = [['plan', 62, 118], ['code', 116, 56], ['test', 226, 56], ['deploy', 278, 118], ['run', 226, 180], ['watch', 116, 180]]

function Loop({ lit, children }: { lit: string[]; children: string }) {
  return (
    <>
      <ellipse cx="170" cy="118" rx="108" ry="66" className="scenery-line" fill="none" />
      {stops.map(([name, x, y]) => (
        <g key={name}>
          <Box x={x - 38} y={y - 17} width={76} height={34} fill={lit.includes(name) ? thingColors.yellow : '#fff8e7'} />
          <Words x={x} y={y + 6}>{name}</Words>
        </g>
      ))}
      <Words x={170} y={126} size={24}>{children}</Words>
    </>
  )
}
export const Watching = () => <Loop lit={['run']}>???</Loop>
export const Counted = () => <Loop lit={['run', 'watch']}>2 × 500</Loop>
export const BackToPlan = () => <Loop lit={['watch', 'plan']}>v2 /cake</Loop>

// ---- part 4: `current` points to one of the folders ----

function Releases({ to, price, ok }: { to: 1 | 2; price: string; ok: boolean }) {
  const y = to === 1 ? 62 : 152
  return (
    <Wide>
      <Sheet x={196} y={22} width={120} height={80} name="v1" color="teal"><Words x={256} y={84}>cake: 5</Words></Sheet>
      <Sheet x={196} y={114} width={120} height={80} name="v2" color="orange"><Words x={256} y={176}>cake: 50</Words></Sheet>
      <Box x={18} y={88} width={92} height={38} fill={thingColors.yellow} />
      <Words x={64} y={113}>current</Words>
      <Arrow from={[116, 107]} to={[186, y]} />
      <Words x={64} y={160} size={20}>{price}</Words>
      <Sign x={64} y={232} ok={ok} />
    </Wide>
  )
}
export const BadRelease = () => <Releases to={2} price="50 !" ok={false} />
export const RolledBack = () => <Releases to={1} price="5" ok />
export const Reverted = () => (
  <Wide>
    {[['cake 5', 'teal', 56], ['cake 50', 'orange', 170], ['cake 5', 'green', 284]].map(([text, color, x], index) => (
      <g key={index}>
        <circle cx={Number(x)} cy="110" r="22" className="scenery-line" fill={thingColors[color as ThingColor]} />
        <Words x={Number(x)} y={166}>{text}</Words>
      </g>
    ))}
    <Arrow from={[84, 110]} to={[142, 110]} />
    <Arrow from={[198, 110]} to={[256, 110]} />
    <Words x={246} y={60}>git revert</Words>
  </Wide>
)
export const DataStays = () => (
  <Wide>
    <Sheet x={20} y={30} width={136} height={100} name="v1" color="teal">
      <Words x={88} y={90}>“cake 1” ?</Words>
      <Words x={88} y={118}>0</Words>
    </Sheet>
    <Sheet x={184} y={30} width={136} height={100} name="orders.txt" color="orange">
      <Words x={252} y={90}>cake;1</Words>
      <Words x={252} y={118}>cake;2</Words>
    </Sheet>
    <Sign x={170} y={218} scale={1.2} ok={false} />
  </Wide>
)

// ---- part 5: the lamp of the check ----

const Lamp = ({ code, tape }: { code: string; tape?: boolean }) => (
  <>
    <Sheet x={24} y={40} width={150} height={150} name="check.sh" color="teal"><Words x={99} y={136} size={44}>{code}</Words></Sheet>
    <circle cx="256" cy="112" r="46" className="scenery-line" fill={thingColors.red} />
    {tape && (
      <g transform="rotate(-14 256 112)">
        <Box x={190} y={92} width={132} height={40} fill={thingColors.yellow} />
        <Words x={256} y={118} size={20}>|| true</Words>
      </g>
    )}
  </>
)
export const RedLamp = () => <Lamp code="1" />
export const TapedLamp = () => <Lamp code="0" tape />
export const OnlyOneKnows = () => (
  <>
    <Sheet x={50} y={34} width={240} height={110} name="release.txt" color="pink">
      <Words x={170} y={100} size={22}>ask samo</Words>
      <Words x={170} y={128}>…zzz</Words>
    </Sheet>
    <Sign x={170} y={222} scale={1.2} ok={false} />
  </>
)
