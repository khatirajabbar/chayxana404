import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Wide, Words } from '../drawing'

// ---- the opening scene: every new price is pinned over the old one ----

export const PriceProps = ({ shot }: { shot: number }) => (
  <>
    <TeaGlass x={-62} y={492} scale={0.95} />
    {shot === 1 && <Note x={62} y={492} lines={['tea: 2']} scale={0.95} />}
    {shot === 2 && <Note x={62} y={492} lines={['tea: 3']} color="yellow" scale={0.95} />}
    {shot >= 3 && <Note x={62} y={492} lines={['tea: 4']} color="pink" scale={0.95} />}
  </>
)

// A sheet with a name on its upper edge.
function Sheet({ x, y, width, height, name, color }: { x: number; y: number; width: number; height: number; name: string; color: ThingColor }) {
  return (
    <>
      <Box x={x} y={y} width={width} height={height} fill="#fff8e7" />
      <Box x={x} y={y} width={width} height={34} fill={thingColors[color]} />
      <Words x={x + width / 2} y={y + 23}>{name}</Words>
    </>
  )
}

// ---- part 1: the value stands in the file, the code only knows its name ----

function FileAndAnswer({ asked, answer }: { asked: string; answer: string }) {
  return (
    <>
      <Sheet x={60} y={14} width={220} height={76} name="appsettings.json" color="yellow" />
      <Words x={170} y={74}>"TeaPrice": 2</Words>
      <Box x={40} y={118} width={260} height={40} fill={thingColors.teal} />
      <Words x={170} y={144}>{asked}</Words>
      <Arrow from={[170, 164]} to={[170, 190]} />
      <Words x={170} y={222} size={24}>{answer}</Words>
    </>
  )
}
export const ReadByName = () => <FileAndAnswer asked={'config["TeaPrice"]'} answer="“2”" />
export const NothingUnderThatName = () => <FileAndAnswer asked={'config["CakePrice"]'} answer="null" />
export const TextTwice = () => (
  <>
    <Box x={24} y={24} width={292} height={90} fill={thingColors.pink} />
    <Words x={170} y={56}>“2” + “2”</Words>
    <Words x={170} y={98} size={28}>22</Words>
    <Box x={24} y={130} width={292} height={90} fill={thingColors.green} />
    <Words x={170} y={162}>{'GetValue<int>: 2 + 2'}</Words>
    <Words x={170} y={204} size={28}>4</Words>
  </>
)

// ---- part 2: the layers, the one on top is read ----

const layers: { name: string; color: ThingColor }[] = [
  { name: 'appsettings.json', color: 'yellow' },
  { name: '….Production.json', color: 'orange' },
  { name: 'environment variable', color: 'teal' },
  { name: 'command line', color: 'pink' },
]
function Layers({ prices }: { prices: number[] }) {
  return (
    <Wide>
      {layers.map(({ name, color }, index) => {
        const used = index < prices.length
        const y = 180 - index * 52
        return (
          <g key={name}>
            <Box x={10} y={y} width={240} height={42} fill={used ? thingColors[color] : 'none'} dashed={!used} />
            <Words x={130} y={y + 27}>{name}</Words>
            {used && <Words x={286} y={y + 29} size={index === prices.length - 1 ? 30 : 20}>{prices[index]}</Words>}
            {used && index < prices.length - 1 && <path className="scenery-line" d={`M270 ${y + 30} L302 ${y + 14}`} fill="none" />}
          </g>
        )
      })}
    </Wide>
  )
}
export const OnlyTheFile = () => <Layers prices={[2]} />
export const ProductionFile = () => <Layers prices={[2, 3]} />
export const VariableWins = () => <Layers prices={[2, 3, 4]} />
export const CommandLineWins = () => <Layers prices={[2, 3, 4, 5]} />

// ---- part 3: a section, and its name in a variable ----

function Section({ name, price, ok }: { name: string; price: number; ok: boolean }) {
  return (
    <>
      <Sheet x={24} y={14} width={292} height={92} name="House" color="orange" />
      <Words x={170} y={74}>Name: 404</Words>
      <Words x={170} y={97}>{`TeaPrice: ${price}`}</Words>
      <Box x={24} y={150} width={226} height={44} fill={thingColors[ok ? 'teal' : 'pink']} />
      <Words x={137} y={178}>{name}</Words>
      {ok ? <Arrow from={[137, 146]} to={[137, 112]} /> : <path className="scenery-line" d="M137 146 V130 H60 V146" fill="none" />}
      <Sign x={288} y={198} ok={ok} />
    </>
  )
}
export const ColonInCode = () => <Section name="House:TeaPrice" price={2} ok />
export const TwoUnderscores = () => <Section name="House__TeaPrice" price={4} ok />
export const OneUnderscore = () => <Section name="House_TeaPrice" price={2} ok={false} />

// ---- part 4: a section becomes an object ----

function SectionToObject({ left, right, broken }: { left: [string, string[]]; right: string[]; broken?: boolean }) {
  return (
    <Wide>
      <Sheet x={10} y={28} width={138} height={150} name={left[0]} color={broken ? 'pink' : 'orange'} />
      {left[1].map((line, index) => <Words key={line} x={79} y={92 + index * 30}>{line}</Words>)}
      <Arrow from={[154, 104]} to={[182, 104]} />
      <Sheet x={190} y={28} width={142} height={150} name="options" color="teal" />
      {right.map((line, index) => <Words key={line} x={261} y={92 + index * 30}>{line}</Words>)}
      <Words x={170} y={216}>{'IOptions<HouseOptions>'}</Words>
    </Wide>
  )
}
export const Filled = () => <SectionToObject left={['House', ['Name: 404', 'TeaPrice: 2']]} right={['Name: 404', 'TeaPrice: 2', 'Open: true']} />
export const FromTheClass = () => <SectionToObject left={['House', ['Name: 404']]} right={['Name: 404', 'TeaPrice: 1', 'Open: true']} />
export const WrongSection = () => <SectionToObject left={['Hause', ['Name: 404', 'TeaPrice: 2']]} right={['Name: “”', 'TeaPrice: 1', 'Open: true']} broken />

// ---- part 5: when is the mistake noticed? ----

function Timeline({ start, request, ok }: { start: string; request: string; ok: [boolean, boolean] }) {
  return (
    <Wide>
      <Box x={70} y={12} width={200} height={40} fill={thingColors.yellow} />
      <Words x={170} y={38}>TeaPrice: 200</Words>
      <path className="scenery-line" d="M20 214 H320" fill="none" />
      <Box x={14} y={76} width={150} height={52} fill="#fff8e7" />
      <Words x={89} y={108}>{start}</Words>
      <Sign x={89} y={202} ok={ok[0]} />
      <Box x={176} y={76} width={150} height={52} fill={ok[0] ? '#fff8e7' : 'none'} dashed={!ok[0]} />
      <Words x={251} y={108}>{request}</Words>
      {ok[0] && <Sign x={251} y={202} ok={ok[1]} />}
    </Wide>
  )
}
export const NobodyChecks = () => <Timeline start="app.Run()" request="tea: 200" ok={[true, true]} />
export const FoundByTheGuest = () => <Timeline start="app.Run()" request="GET: 500" ok={[true, false]} />
export const FoundAtTheStart = () => <Timeline start="app.Run()" request="GET" ok={[false, false]} />
