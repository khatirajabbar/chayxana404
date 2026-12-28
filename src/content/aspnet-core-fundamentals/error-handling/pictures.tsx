import type { ReactNode } from 'react'
import { Arrow, Note, Plate, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Wide, Words } from '../drawing'

// ---- the opening scene: a plate falls, and then there are pieces ----

export const BrokenPlateProps = ({ shot }: { shot: number }) => (
  <>
    <g className="scenery-line">
      <path d="M-100 492 l12 -18 l16 10 l-4 8 Z" fill="#fff8e7" />
      <path d="M-68 492 l6 -22 l18 14 l2 8 Z" fill="#fff8e7" />
      <path d="M-36 492 l10 -12 l10 12 Z" fill="#fff8e7" />
    </g>
    {shot >= 2 && <Note x={62} y={492} lines={['sorry']} color="pink" scale={0.95} />}
  </>
)

// A sheet with a coloured upper edge.
function Sheet({ x, y, width, height, name, color, children }: { x: number; y: number; width: number; height: number; name: string; color: ThingColor; children?: ReactNode }) {
  return (
    <>
      <Box x={x} y={y} width={width} height={height} fill="#fff8e7" />
      <Box x={x} y={y} width={width} height={36} fill={thingColors[color]} />
      <Words x={x + width / 2} y={y + 24}>{name}</Words>
      {children}
    </>
  )
}

// ---- part 1: no such drink, or a broken kitchen ----

function Shelf({ asked, code, color, ok }: { asked: string; code: string; color: ThingColor; ok: boolean }) {
  return (
    <>
      <path className="scenery-line" d="M20 104 H320" fill="none" />
      <Plate x={86} y={104}>tea</Plate>
      <Plate x={250} y={104}>cocoa</Plate>
      <Words x={104} y={160} size={20}>{asked}</Words>
      <Arrow from={[168, 154]} to={[204, 154]} />
      <Box x={214} y={130} width={94} height={48} fill={thingColors[color]} />
      <Words x={261} y={162} size={24}>{code}</Words>
      <Sign x={104} y={230} ok={ok} />
    </>
  )
}
export const TeaIsThere = () => <Shelf asked="tea ?" code="200" color="green" ok />
export const PoliteNo = () => <Shelf asked="cola ?" code="404" color="yellow" ok={false} />
export const FellOver = () => <Shelf asked="cola ?" code="500" color="pink" ok={false} />

// ---- part 2: what the guest gets, and what stays in the notebook ----

export const EmptyAnswer = () => (
  <>
    <Sheet x={70} y={20} width={200} height={120} name="500" color="pink">
      <Words x={170} y={112} size={40}>…</Words>
    </Sheet>
    <Sign x={170} y={214} ok={false} />
  </>
)
const problemLines = ['title: An error…', 'status: 500']
export const ProblemCard = () => (
  <>
    <Sheet x={40} y={20} width={260} height={130} name="ProblemDetails" color="teal">
      {problemLines.map((line, index) => <Words key={line} x={170} y={90 + index * 34}>{line}</Words>)}
    </Sheet>
    <Sign x={170} y={222} ok />
  </>
)
export const TwoReaders = () => (
  <Wide>
    <Sheet x={16} y={24} width={146} height={180} name="guest" color="teal">
      <Words x={89} y={100}>500</Words>
      <Words x={89} y={134}>An error</Words>
      <Words x={89} y={160}>occurred…</Words>
    </Sheet>
    <Sheet x={178} y={24} width={146} height={180} name="log" color="orange">
      <Words x={251} y={100}>Format</Words>
      <Words x={251} y={126}>Exception</Words>
      <Words x={251} y={160}>'two'</Words>
      <Words x={251} y={188}>line 92</Words>
    </Sheet>
  </Wide>
)

// ---- part 3: the same shape for every error ----

function Card({ status, title, detail, color }: { status: string; title: string; detail?: string; color: ThingColor }) {
  return (
    <Sheet x={30} y={24} width={280} height={180} name={status} color={color}>
      <Words x={170} y={110} size={20}>{title}</Words>
      {detail && <Words x={170} y={156}>{detail}</Words>}
    </Sheet>
  )
}
export const BareNumber = () => <Card status="404" title="…" color="pink" />
export const OwnWords = () => <Card status="503" title="the tea is finished" detail="… in ten minutes" color="yellow" />
export const FilledIn = () => <Card status="404" title="Not Found" color="teal" />

// ---- part 4: one place that knows the exceptions ----

function Desk({ exception, known, answer, open = true }: { exception: string; known: boolean; answer: string; open?: boolean }) {
  return (
    <>
      <Box x={24} y={12} width={292} height={40} fill={thingColors.pink} />
      <Words x={170} y={38}>{exception}</Words>
      <Arrow from={[170, 58]} to={[170, 78]} />
      <Box x={24} y={86} width={292} height={52} fill={open ? thingColors.orange : 'none'} dashed={!open} />
      <Words x={170} y={118} size={20}>NoTeaHandler</Words>
      <Words x={96} y={200} size={28}>{answer}</Words>
      {open && <Words x={240} y={200} size={22}>{known ? 'true' : 'false'}</Words>}
      {!open && <Sign x={240} y={220} ok={false} />}
    </>
  )
}
export const KnownToTheDesk = () => <Desk exception="NoTeaException" known answer="409" />
export const NotMyBusiness = () => <Desk exception="FormatException" known={false} answer="500" />
export const DeskIsClosed = () => <Desk exception="NoTeaException" known={false} answer="500" open={false} />

// ---- part 5: what to do in a catch ----

function Told({ guest, log, okGuest }: { guest: string[]; log: string; okGuest: boolean }) {
  return (
    <Wide>
      <Sheet x={16} y={20} width={196} height={130} name="guest" color="teal">
        {guest.map((line, index) => <Words key={line} x={114} y={88 + index * 28}>{line}</Words>)}
      </Sheet>
      <Sign x={268} y={118} ok={okGuest} />
      <Box x={16} y={172} width={308} height={48} fill={log === '…' ? 'none' : thingColors.orange} dashed={log === '…'} />
      <Words x={170} y={202}>{`log: ${log}`}</Words>
    </Wide>
  )
}
export const NobodyKnows = () => <Told guest={['200', '“”']} log="…" okGuest={false} />
export const SaysTooMuch = () => <Told guest={['/home/lale/', 'recipe.txt']} log="…" okGuest={false} />
export const EachTheirPart = () => <Told guest={['503', 'no recipe']} log="recipe.txt missing" okGuest />
