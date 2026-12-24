import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const Words = ({ x, y, size = 18, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) => (
  <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size }}>{children}</text>
)

const Box = ({ x, y, width, height, fill }: { x: number; y: number; width: number; height: number; fill: string }) => (
  <path className="scenery-line" d={`M${x} ${y} h${width} v${height} h${-width} Z`} fill={fill} />
)

// ---- the opening scene: the wind blows the lines of the menu together ----

export function BlownMenuProps({ shot }: { shot: number }) {
  return shot < 1
    ? <Note x={0} y={492} lines={['tea', 'cake', 'jam']} scale={0.72} />
    : <Note x={0} y={492} lines={['tea cake jam']} color={shot >= 4 ? 'yellow' : 'pink'} scale={0.9} />
}

// ---- part 1: tags ----

export const LostLines = () => (
  <>
    <Note x={52} y={168} lines={['menu', 'tea', 'cake', 'jam']} />
    <Arrow from={[94, 110]} to={[126, 110]} />
    <Note x={232} y={130} lines={['menu tea cake jam']} color="pink" scale={0.95} />
  </>
)

// An opening tag, the content, and a closing tag, like a box with two lids.
function TagRow({ y, tag, content, color, closed = true }: { y: number; tag: string; content: string; color: ThingColor; closed?: boolean }) {
  return (
    <>
      <Box x={24} y={y} width={76} height={48} fill={thingColors[color]} />
      <Box x={100} y={y} width={132} height={48} fill="#fff8e7" />
      <Words x={62} y={y + 31} size={20}>{`<${tag}>`}</Words>
      <Words x={166} y={y + 31} size={20}>{content}</Words>
      {closed ? (
        <>
          <Box x={232} y={y} width={88} height={48} fill={thingColors[color]} />
          <Words x={276} y={y + 31} size={20}>{`</${tag}>`}</Words>
        </>
      ) : (
        <Sign x={276} y={y + 50} ok={false} />
      )}
    </>
  )
}
export const HeadingAndParagraph = () => (
  <>
    <TagRow y={50} tag="h1" content="menu" color="yellow" />
    <TagRow y={138} tag="p" content="tea, cake" color="teal" />
  </>
)
export const OneBreak = () => (
  <>
    <Note x={116} y={90} lines={['404']} />
    <Box x={152} y={48} width={76} height={42} fill={thingColors.yellow} />
    <Words x={190} y={76} size={20}>{'<br>'}</Words>
    <path className="scenery-line" d="M228 69 H280 V112 H110 V140" fill="none" />
    <path className="scenery-line" d="M100 128 L110 142 L120 128" fill="none" />
    <Note x={130} y={194} lines={['sea street']} />
  </>
)
export const NoLid = () => (
  <>
    <TagRow y={50} tag="h1" content="menu" color="yellow" closed={false} />
    <TagRow y={138} tag="p" content="tea, cake" color="teal" />
  </>
)

// ---- part 2: boxes inside boxes ----

export const WithDots = () => (
  <>
    <Box x={50} y={14} width={240} height={218} fill={thingColors.teal} />
    <Words x={170} y={42} size={20}>ul</Words>
    {['tea', 'cake', 'jam'].map((name, index) => (
      <g key={name}>
        <Box x={72} y={54 + index * 58} width={196} height={46} fill="#fff8e7" />
        <circle cx="100" cy={77 + index * 58} r="7" fill="var(--ink)" />
        <Words x={124} y={84 + index * 58} size={20} middle={false}>{name}</Words>
      </g>
    ))}
  </>
)
export const WithNumbers = () => (
  <>
    <Box x={50} y={14} width={240} height={218} fill={thingColors.yellow} />
    <Words x={170} y={42} size={20}>ol</Words>
    {['boil', 'pour', 'drink'].map((name, index) => (
      <g key={name}>
        <Box x={72} y={54 + index * 58} width={196} height={46} fill="#fff8e7" />
        <Words x={90} y={84 + index * 58} size={20} middle={false}>{index + 1}.</Words>
        <Words x={124} y={84 + index * 58} size={20} middle={false}>{name}</Words>
      </g>
    ))}
  </>
)
export const ListInList = () => (
  <>
    <Box x={24} y={8} width={296} height={226} fill={thingColors.teal} />
    <Words x={56} y={34} size={20}>ul</Words>
    <Box x={42} y={44} width={260} height={130} fill="#fff8e7" />
    <Words x={58} y={70} size={20} middle={false}>li: tea</Words>
    <Box x={78} y={82} width={208} height={80} fill={thingColors.yellow} />
    <Words x={106} y={128} size={20}>ul</Words>
    <Box x={134} y={90} width={138} height={30} fill="#fff8e7" />
    <Words x={203} y={112}>li: black</Words>
    <Box x={134} y={124} width={138} height={30} fill="#fff8e7" />
    <Words x={203} y={146}>li: green</Words>
    <Box x={42} y={184} width={260} height={40} fill="#fff8e7" />
    <Words x={58} y={211} size={20} middle={false}>li: cake</Words>
  </>
)

// ---- part 3: where a link goes ----

function House({ x, name, color }: { x: number; name: string; color: ThingColor }) {
  return (
    <>
      <path className="scenery-line" d={`M${x - 62} 200 V108 L${x} 66 L${x + 62} 108 V200 Z`} fill={thingColors[color]} />
      <Words x={x} y={128} size={17}>{name}</Words>
    </>
  )
}
export const OtherHouse = () => (
  <>
    <House x={78} name="404" color="yellow" />
    <House x={262} name="example" color="teal" />
    <path className="scenery-line" d="M78 56 C110 8 220 8 254 50" fill="none" />
    <path className="scenery-line" d="M238 48 L256 54 L262 34" fill="none" />
    <Words x={170} y={226}>https://…</Words>
  </>
)
export const SameHouse = () => (
  <>
    <path className="scenery-line" d="M20 232 V92 L170 18 L320 92 V232 Z" fill={thingColors.yellow} />
    <Words x={170} y={74} size={20}>404</Words>
    <Note x={92} y={176} lines={['menu.html']} />
    <Note x={246} y={176} lines={['cake.html']} color="green" />
    <path className="scenery-line" d="M92 184 C100 226 230 226 246 190" fill="none" />
    <path className="scenery-line" d="M232 196 L247 186 L256 202" fill="none" />
  </>
)
export const SamePage = () => (
  <>
    <Box x={90} y={6} width={160} height={228} fill="#fff8e7" />
    <Box x={104} y={18} width={132} height={34} fill={thingColors.yellow} />
    <Words x={170} y={42}>#jam</Words>
    <path className="scenery-line" d="M110 78 H230 M110 102 H214 M110 126 H230 M110 150 H200" strokeWidth="4" opacity="0.4" />
    <Box x={104} y={172} width={132} height={46} fill={thingColors.green} />
    <Words x={170} y={202}>id="jam"</Words>
    <path className="scenery-line" d="M250 35 H292 V195 H254" fill="none" />
    <path className="scenery-line" d="M266 183 L252 195 L266 207" fill="none" />
  </>
)
export const NoAddress = () => (
  <>
    <House x={92} name="404" color="yellow" />
    <path className="scenery-line" d="M164 150 H200" strokeDasharray="4 12" />
    <Words x={246} y={176} size={72}>?</Words>
  </>
)

// ---- part 4: a picture in a frame ----

function Frame({ children, caption, color = 'cream' }: { children?: ReactNode; caption: string; color?: ThingColor }) {
  return (
    <>
      <Box x={86} y={14} width={168} height={158} fill="var(--wood-light)" />
      <Box x={102} y={30} width={136} height={126} fill="#fff" />
      {children}
      <Note x={170} y={230} lines={[caption]} color={color} />
    </>
  )
}
export const FramedTea = () => <Frame caption='alt="a glass of tea"'><TeaGlass x={170} y={146} scale={1.8} /></Frame>
export const LostPicture = () => (
  <Frame caption="tee.svg ?" color="pink">
    <Words x={170} y={86}>a glass</Words>
    <Words x={170} y={112}>of tea</Words>
  </Frame>
)
export const NothingToSay = () => <Frame caption="no alt" color="pink"><Words x={170} y={120} size={72}>?</Words></Frame>
export const OnlyDecoration = () => (
  <Frame caption='alt=""'>
    <path className="scenery-line" d="M112 60 Q170 116 228 60" fill="none" />
    <path className="scenery-line" d="M126 73 l24 16 l-20 14 Z M190 89 l24 -16 l-4 30 Z" fill={thingColors.red} />
    <path className="scenery-line" d="M156 88 h28 l-14 28 Z" fill={thingColors.yellow} />
  </Frame>
)

// ---- part 5: a browser window with its tab ----

function Window({ tab, lines, color = 'yellow' }: { tab: string; lines: string[]; color?: ThingColor }) {
  return (
    <>
      <Box x={24} y={56} width={296} height={174} fill="#fff" />
      <Box x={24} y={56} width={296} height={30} fill="var(--wood-light)" />
      <path className="scenery-line" d="M36 56 V22 q0 -8 8 -8 H196 q8 0 8 8 V56" fill={thingColors[color]} />
      <Words x={120} y={42}>{tab}</Words>
      {lines.map((line, index) => <Words key={index} x={46} y={126 + index * 40} size={index === 0 ? 24 : 19} middle={false}>{line}</Words>)}
    </>
  )
}
export const WholePage = () => <Window tab="tea house 404" lines={['welcome', 'we are open.']} />
export const BrokenLetters = () => <Window tab="Ã§ayxana" lines={['ÅŸÉ™kÉ™rli Ã§ay']} color="pink" />
export const WithComment = () => (
  <>
    <Window tab="tea house 404" lines={['welcome']} />
    <g opacity="0.45">
      <Note x={170} y={204} lines={['<!-- salt? -->']} />
    </g>
  </>
)
