import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'

// ---- the opening scene: a glass that was ready very early ----

export const ReadyTeaProps = ({ shot }: { shot: number }) => (
  <>
    {shot >= 1 && <TeaGlass x={62} y={492} scale={0.95} />}
    {shot >= 3 && <Note x={-62} y={492} lines={['monday']} color="cream" scale={0.95} />}
  </>
)

type CardProps = { x: number; y: number; width: number; height: number; name: string; color: ThingColor; children?: ReactNode }

const Card = ({ x, y, width, height, name, color, children }: CardProps) => (
  <>
    <Box x={x} y={y} width={width} height={height} fill="#fff8e7" />
    <Box x={x} y={y} width={width} height={32} fill={thingColors[color]} />
    <Words x={x + width / 2} y={y + 22}>{name}</Words>
    {children}
  </>
)

// ---- part 1: two or three guests, a shelf of ready things, and the kitchen ----

const Kitchen = ({ times }: { times: string }) => (
  <Card x={236} y={50} width={88} height={130} name="kitchen" color="orange"><Words x={280} y={142} size={34}>{times}</Words></Card>
)
export const KitchenTwice = () => (
  <>
    {[70, 150].map((y, index) => (
      <g key={y}><Words x={52} y={y + 8} size={24}>{`GET ${index + 1}`}</Words><Arrow from={[100, y]} to={[222, y]} /></g>
    ))}
    <Kitchen times="2 ×" />
  </>
)
export const KitchenOnce = () => (
  <>
    <Card x={86} y={50} width={106} height={130} name="cache" color="green"><Words x={139} y={122}>menu</Words></Card>
    <Words x={40} y={92}>GET 1</Words>
    <Arrow from={[196, 92]} to={[228, 92]} />
    <Words x={40} y={154}>GET 2</Words>
    <Sign x={139} y={174} scale={0.8} ok />
    <Kitchen times="1 ×" />
  </>
)
export const KeyPerDrink = () => (
  <>
    <Card x={18} y={40} width={194} height={150} name="cache" color="green">
      <Note x={115} y={126} lines={['price:tea = 3']} color="yellow" />
      <Note x={115} y={180} lines={['price:cake = 5']} color="pink" />
    </Card>
    <Kitchen times="2 ×" />
  </>
)

// ---- part 2: minutes on a line. A new menu starts where its number changes ----

type Visit = { minute: number; menu: number }

const Minutes = ({ visits, last, end }: { visits: Visit[]; last: number; end?: number }) => {
  const at = (minute: number) => 34 + (minute / last) * 272
  return (
    <>
      <Arrow from={[20, 170]} to={[326, 170]} />
      {visits.map(({ minute, menu }) => (
        <g key={minute}>
          <Box x={at(minute) - 16} y={88} width={32} height={44} fill={thingColors[menu === 1 ? 'yellow' : 'green']} />
          <Words x={at(minute)} y={118} size={24}>{menu}</Words>
          <path className="scenery-line" d={`M${at(minute)} 134 V176`} fill="none" />
          <Words x={at(minute)} y={204}>{minute}</Words>
        </g>
      ))}
      {end !== undefined && <path className="scenery-line" d={`M${at(end)} 50 V170`} fill="none" strokeDasharray="8 7" />}
      {end !== undefined && <Words x={at(end)} y={40}>{end}</Words>}
    </>
  )
}
const visitsAt = (minutes: number[], firstNew: number) => minutes.map((minute) => ({ minute, menu: minute < firstNew ? 1 : 2 }))
export const TenMinutes = () => <Minutes visits={visitsAt([0, 9, 11], 11)} last={11} end={10} />
export const AlwaysAsked = () => <Minutes visits={visitsAt([0, 9, 18, 27, 36], 99)} last={36} />
export const BothClocks = () => <Minutes visits={visitsAt([0, 9, 18, 27, 36], 36)} last={36} end={30} />

// ---- part 3: the shelf has a new price, what does the cache say? ----

const TwoPrices = ({ cache, shelf, ok, order }: { cache: string; shelf: string; ok: boolean; order?: boolean }) => (
  <>
    <Card x={22} y={30} width={130} height={104} name="cache" color={ok ? 'green' : 'pink'}><Words x={87} y={112} size={40}>{cache}</Words></Card>
    <Card x={188} y={30} width={130} height={104} name="shelf" color="orange"><Words x={253} y={112} size={40}>{shelf}</Words></Card>
    {order && <Words x={170} y={164}>Remove, GET, save</Words>}
    <Sign x={170} y={226} ok={ok} />
  </>
)
export const OldPrice = () => <TwoPrices cache="3" shelf="5" ok={false} />
export const NewPrice = () => <TwoPrices cache="5" shelf="5" ok />
export const RemovedTooEarly = () => <TwoPrices cache="3" shelf="5" ok={false} order />

// ---- part 4: two servers ----

export const TwoMemories = () => (
  <>
    <Card x={22} y={24} width={134} height={130} name="server 1" color="teal"><Note x={89} y={138} lines={['tea = 5']} color="green" /></Card>
    <Card x={184} y={24} width={134} height={130} name="server 2" color="teal"><Note x={251} y={138} lines={['tea = 3']} color="pink" /></Card>
    <Sign x={89} y={222} ok />
    <Sign x={251} y={222} ok={false} />
  </>
)
export const OneSharedCache = () => (
  <>
    <Card x={22} y={16} width={134} height={62} name="server 1" color="teal"><Words x={89} y={70}>5</Words></Card>
    <Card x={184} y={16} width={134} height={62} name="server 2" color="teal"><Words x={251} y={70}>5</Words></Card>
    <Arrow from={[96, 82]} to={[130, 118]} />
    <Arrow from={[244, 82]} to={[210, 118]} />
    <Card x={62} y={124} width={216} height={100} name="shared cache" color="green"><Words x={170} y={200} size={26}>"tea" = "5"</Words></Card>
  </>
)
export const SharedOutside = () => (
  <>
    <Card x={14} y={40} width={148} height={150} name="your app" color="teal">
      <Words x={88} y={112}>IDistributed</Words><Words x={88} y={138}>Cache</Words>
    </Card>
    <Arrow from={[168, 116]} to={[208, 116]} />
    <Card x={216} y={40} width={106} height={150} name="Redis" color="red"><Words x={269} y={132} size={34}>…</Words></Card>
  </>
)

// ---- part 5: five guests at the same moment ----

const Five = ({ pots, color }: { pots: number; color: ThingColor }) => (
  <>
    {[0, 1, 2, 3, 4].map((guest) => (
      <g key={guest}>
        <Box x={22 + guest * 62} y={24} width={48} height={40} fill={thingColors.cream} />
        <Words x={46 + guest * 62} y={51}>GET</Words>
        <Arrow from={[46 + guest * 62, 68]} to={pots === 5 ? [46 + guest * 62, 116] : [122 + guest * 24, 116]} />
      </g>
    ))}
    {pots === 5
      ? [0, 1, 2, 3, 4].map((pot) => <g key={pot}><Box x={18 + pot * 62} y={124} width={56} height={48} fill={thingColors[color]} /><Words x={46 + pot * 62} y={155}>cook</Words></g>)
      : <><Box x={102} y={124} width={136} height={48} fill={thingColors[color]} /><Words x={170} y={155}>cook</Words></>}
    <Words x={170} y={222} size={34}>{`${pots} ×`}</Words>
  </>
)
export const Stampede = () => <Five pots={5} color="pink" />
export const OnePot = () => <Five pots={1} color="green" />
export const TagRemoved = () => (
  <>
    <Card x={24} y={20} width={292} height={204} name="HybridCache" color="purple">
      <Note x={104} y={126} lines={['tea', '#hot']} color="pink" />
      <Note x={236} y={126} lines={['cocoa', '#hot']} color="pink" />
      <Note x={170} y={208} lines={['cake', '#sweet']} color="green" />
    </Card>
  </>
)

// ---- part 6: whole answers, and whose they are ----

export const WholeAnswer = () => (
  <Card x={40} y={24} width={260} height={196} name="output cache" color="green">
    <Words x={170} y={96}>GET /menu</Words>
    <Arrow from={[170, 108]} to={[170, 142]} />
    <Words x={170} y={186} size={26}>tea, cake</Words>
  </Card>
)
const Bills = ({ second, ok }: { second: string; ok: boolean }) => (
  <>
    {['noxud', 'kamran'].map((guest, index) => (
      <g key={guest}>
        <Words x={78} y={78 + index * 100} size={24}>{guest}</Words>
        <Arrow from={[128, 70 + index * 100]} to={[166, 70 + index * 100]} />
        <Note x={240} y={92 + index * 100} lines={[`bill: ${index ? second : 'noxud'}`]} color={index && !ok ? 'pink' : 'green'} />
      </g>
    ))}
    <Sign x={78} y={232} scale={0.8} ok={ok} />
  </>
)
export const SomeoneElsesBill = () => <Bills second="noxud" ok={false} />
export const OwnBills = () => <Bills second="kamran" ok />
