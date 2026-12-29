import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'

// ---- the opening scene: everything hangs on one nail, and falls down with it ----

export const OneNailProps = ({ shot }: { shot: number }) => (
  shot < 2
    ? <Note x={-62} y={492} lines={['menu']} color="cream" scale={0.95} />
    : (
      <>
        <g transform="rotate(-14 -62 492)"><Note x={-62} y={492} lines={['lamp']} color="yellow" scale={0.9} /></g>
        <g transform="rotate(12 62 492)"><Note x={62} y={492} lines={['tap']} color="teal" scale={0.9} /></g>
      </>
    )
)

// ---- a room with a name on its wall ----

type RoomProps = { x: number; y: number; width: number; height: number; name: string; color: ThingColor; children?: ReactNode }

const Room = ({ x, y, width, height, name, color, children }: RoomProps) => (
  <>
    <Box x={x} y={y} width={width} height={height} fill="#fff8e7" />
    <Box x={x} y={y} width={width} height={32} fill={thingColors[color]} />
    <Words x={x + width / 2} y={y + 22}>{name}</Words>
    {children}
  </>
)

// ---- part 1: three layers, and who knows whom ----

export const OneRoom = () => (
  <Room x={40} y={20} width={260} height={204} name="/free" color="orange">
    <Words x={170} y={92}>guest=noxud</Words>
    <Words x={170} y={138}>% 5 == 4</Words>
    <Words x={170} y={184}>notebook.txt</Words>
  </Room>
)
export const ThreeRooms = () => (
  <>
    <Room x={18} y={16} width={118} height={74} name="door" color="orange"><Words x={77} y={74}>/free</Words></Room>
    <Room x={160} y={16} width={164} height={74} name="storage" color="teal"><Words x={242} y={74}>PaperNotebook</Words></Room>
    <Arrow from={[96, 94]} to={[130, 128]} />
    <Arrow from={[244, 94]} to={[210, 128]} />
    <Room x={70} y={132} width={200} height={98} name="core" color="yellow">
      <Words x={170} y={188}>Loyalty</Words>
      <Words x={170} y={216}>INotebook</Words>
    </Room>
  </>
)
export const RuleAlone = () => (
  <>
    <Room x={70} y={16} width={200} height={98} name="core" color="yellow">
      <Words x={170} y={72}>Loyalty</Words>
      <Words x={170} y={100}>INotebook</Words>
    </Room>
    <Note x={92} y={180} lines={['Fake(4)']} color="green" />
    <Words x={92} y={218} size={24}>True</Words>
    <Note x={252} y={180} lines={['Fake(3)']} />
    <Words x={252} y={218} size={24}>False</Words>
  </>
)
export const WrongWay = () => (
  <>
    <Room x={18} y={60} width={138} height={98} name="core" color="yellow"><Words x={87} y={126}>Loyalty</Words></Room>
    <Arrow from={[162, 110]} to={[196, 110]} />
    <Box x={204} y={60} width={118} height={98} fill="none" dashed />
    <Words x={263} y={116}>Paper…?</Words>
    <Sign x={180} y={222} ok={false} />
  </>
)

// ---- part 2: one method with two owners ----

const Paper = ({ x, name, sum, color }: { x: number; name: string; sum: string; color: ThingColor }) => (
  <>
    <Box x={x - 62} y={140} width={124} height={86} fill={thingColors[color]} />
    <Words x={x} y={168}>{name}</Words>
    <Words x={x} y={208} size={32}>{sum}</Words>
  </>
)
const OneTotal = ({ formula, sum, wrong }: { formula: string; sum: string; wrong?: boolean }) => (
  <>
    <Room x={60} y={14} width={220} height={82} name="Total" color="yellow"><Words x={170} y={78}>{formula}</Words></Room>
    <Arrow from={[120, 100]} to={[96, 132]} />
    <Arrow from={[220, 100]} to={[244, 132]} />
    <Paper x={90} name="bill" sum={sum} color={wrong ? 'pink' : 'green'} />
    <Paper x={250} name="report" sum={sum} color="green" />
  </>
)
export const SharedTotal = () => <OneTotal formula="Sum()" sum="10" />
export const BothChanged = () => <OneTotal formula="Sum() - 3" sum="7" wrong />
export const TwoOwners = () => (
  <>
    <Room x={24} y={14} width={132} height={82} name="Bill" color="orange"><Words x={90} y={78}>Sum()</Words></Room>
    <Room x={184} y={14} width={132} height={82} name="Report" color="teal"><Words x={250} y={78}>Sum() - 3</Words></Room>
    <Arrow from={[90, 100]} to={[90, 132]} />
    <Arrow from={[250, 100]} to={[250, 132]} />
    <Paper x={90} name="bill" sum="10" color="green" />
    <Paper x={250} name="report" sum="7" color="green" />
  </>
)

// ---- part 3: opening the till again, or handing it a card ----

export const PileOfIfs = () => (
  <Room x={40} y={14} width={260} height={214} name="Till" color="pink">
    {['if "goat"', 'if "windy"', 'if …'].map((text, index) => (
      <g key={text}>
        <Box x={64} y={62 + index * 54} width={212} height={42} fill={index === 2 ? 'none' : thingColors.cream} dashed={index === 2} />
        <Words x={170} y={89 + index * 54}>{text}</Words>
      </g>
    ))}
  </Room>
)
export const NewCard = () => (
  <>
    <Room x={60} y={14} width={220} height={82} name="Till" color="green"><Words x={170} y={78}>IOffer</Words></Room>
    {['Goat', 'Windy', 'Sleepy'].map((name, index) => (
      <g key={name}>
        <Arrow from={[64 + index * 106, 140]} to={[100 + index * 70, 104]} />
        <Box x={18 + index * 106} y={146} width={94} height={66} fill={thingColors[index === 2 ? 'yellow' : 'cream']} />
        <Words x={65 + index * 106} y={185}>{name}</Words>
      </g>
    ))}
  </>
)
export const OrderOfOffers = () => (
  <>
    {[['10', '÷ 2', '- 2', '3'], ['10', '- 2', '÷ 2', '4']].map((steps, row) => (
      <g key={row}>
        <Words x={36} y={74 + row * 110} size={26}>{steps[0]}</Words>
        <Note x={112} y={86 + row * 110} lines={[steps[1]]} color={row ? 'teal' : 'orange'} />
        <Note x={194} y={86 + row * 110} lines={[steps[2]]} color={row ? 'orange' : 'teal'} />
        <Arrow from={[230, 66 + row * 110]} to={[268, 66 + row * 110]} />
        <Words x={298} y={76 + row * 110} size={32}>{steps[3]}</Words>
      </g>
    ))}
  </>
)

// ---- part 4: what was promised, and what works ----

const Promises = ({ x, name, makes, breaks }: { x: number; name: string; makes: string[]; breaks?: string }) => (
  <Room x={x} y={16} width={146} height={210} name={name} color={breaks ? 'pink' : 'yellow'}>
    {[...makes, ...(breaks ? [breaks] : [])].map((promise, index) => (
      <g key={promise}>
        <Words x={x + 73} y={80 + index * 84}>{promise}</Words>
        <Sign x={x + 73} y={130 + index * 84} scale={0.8} ok={promise !== breaks} />
      </g>
    ))}
  </Room>
)
export const KeepsPromises = () => <Promises x={97} name="Samovar" makes={['Boil()', 'Whistle()']} />
export const BrokenPromise = () => (
  <>
    <Promises x={16} name="Samovar" makes={['Boil()', 'Whistle()']} />
    <Promises x={178} name="Pan" makes={['Boil()']} breaks="Whistle()" />
  </>
)
export const TwoSmallPromises = () => (
  <>
    <Room x={16} y={16} width={146} height={98} name="IBoiler" color="teal">
      <Words x={89} y={74}>Samovar</Words><Words x={89} y={102}>Pan</Words>
    </Room>
    <Room x={178} y={16} width={146} height={98} name="IWhistler" color="orange">
      <Words x={251} y={74}>Samovar</Words>
    </Room>
    <Note x={89} y={196} lines={['Pan']} color="yellow" />
    <Arrow from={[128, 176]} to={[196, 138]} />
    <Sign x={251} y={204} ok={false} />
  </>
)

// ---- part 5: three patterns ----

export const Wrapped = () => (
  <Room x={24} y={16} width={292} height={210} name="WatchedNotebook" color="purple">
    <Words x={170} y={78}>asked about noxud</Words>
    <Room x={76} y={98} width={188} height={106} name="Notebook" color="teal"><Words x={170} y={172} size={30}>4</Words></Room>
  </Room>
)
export const ClientFactory = () => (
  <>
    <Room x={40} y={14} width={260} height={80} name="IHttpClientFactory" color="orange"><Words x={170} y={77}>CreateClient</Words></Room>
    <Arrow from={[170, 98]} to={[170, 130]} />
    <Room x={80} y={136} width={180} height={90} name="HttpClient" color="green"><Words x={170} y={204}>"kitchen"</Words></Room>
  </>
)
export const Chain = () => (
  <>
    {['kamran', 'samo', '/tea'].map((name, index) => (
      <g key={name}>
        <Box x={18 + index * 108} y={70} width={88} height={92} fill={thingColors[(['orange', 'yellow', 'green'] as const)[index]]} />
        <Words x={62 + index * 108} y={122}>{name}</Words>
        {index < 2 && <Arrow from={[108 + index * 108, 116]} to={[124 + index * 108, 116]} />}
      </g>
    ))}
  </>
)

// ---- part 6: how much is enough ----

export const OneLine = () => (
  <>
    <Note x={170} y={150} lines={['sum - 2']} color="green" scale={1.5} />
    <Words x={170} y={206} size={32}>8</Words>
  </>
)
export const FiveThings = () => (
  <>
    {['IOffer', 'WindyOffer', 'IOfferFactory', 'OfferFactory', 'Checkout'].map((name, index) => (
      <g key={name}>
        <Box x={50 + index * 14} y={8 + index * 37} width={190} height={34} fill={thingColors[(['cream', 'yellow', 'orange', 'pink', 'purple'] as const)[index]]} />
        <Words x={145 + index * 14} y={31 + index * 37}>{name}</Words>
      </g>
    ))}
    <Words x={170} y={228} size={32}>8</Words>
  </>
)
export const SameNumber = () => (
  <>
    <Note x={170} y={76} lines={['Three = 4']} color="pink" scale={1.2} />
    <Arrow from={[130, 84]} to={[100, 122]} />
    <Arrow from={[210, 84]} to={[240, 122]} />
    <Note x={90} y={188} lines={['tea: 4']} color="green" scale={1.2} />
    <Note x={250} y={188} lines={['tables: 4']} color="pink" scale={1.2} />
  </>
)
