import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Wide, Words } from '../../aspnet-core-fundamentals/drawing'

// ---- the opening scene: forty pages, and one price that changed ----

export const FortyPagesProps = ({ shot }: { shot: number }) => (
  <>
    {shot <= 2 && <Note x={-72} y={492} lines={['x 40', shot === 0 ? 'tea: 2' : 'tea: 3 ?']} scale={0.8} />}
    {shot >= 3 && <Note x={-66} y={492} lines={['tea: @price']} color="teal" scale={0.9} />}
    {shot === 4 && <Note x={74} y={492} lines={['“tae” x 40']} color="pink" scale={0.9} />}
  </>
)

// ---- part 1: three desks ----

function Desks({ model, controller = 'MenuController', view, answer, ok }: { model: string; controller?: string; view: string; answer: string; ok: boolean }) {
  return (
    <Wide>
      <Box x={12} y={12} width={150} height={56} fill={thingColors.yellow} />
      <Words x={87} y={36}>model</Words>
      <Words x={87} y={58}>{model}</Words>
      <Arrow from={[87, 74]} to={[87, 100]} />
      <Box x={12} y={106} width={174} height={44} fill={thingColors.teal} />
      <Words x={99} y={134}>{controller}</Words>
      <Arrow from={[192, 128]} to={[222, 128]} />
      <Box x={230} y={100} width={98} height={56} fill={ok ? thingColors.pink : 'none'} dashed={!ok} />
      <Words x={279} y={124}>view</Words>
      <Words x={279} y={146}>{view}</Words>
      <Words x={99} y={212} size={26}>{answer}</Words>
      <Sign x={279} y={222} ok={ok} />
    </Wide>
  )
}
export const ThreeDesks = () => <Desks model="tea, cocoa" view="Index" answer="200" ok />
export const NewCake = () => <Desks model="+ cake" view="Index" answer="200" ok />
export const NoView = () => <Desks model="tea, cocoa" view="?" answer="500" ok={false} />

// ---- part 2: the address is cut into three pieces ----

function Pieces({ address, pieces, ok = true }: { address: string; pieces: [string, string][]; ok?: boolean }) {
  return (
    <>
      <Box x={24} y={10} width={292} height={40} fill="#fff8e7" />
      <Words x={170} y={37} size={20}>{address}</Words>
      {pieces.map(([name, value], index) => (
        <g key={name}>
          <Words x={24} y={90 + index * 44} middle={false}>{name}</Words>
          <Box x={148} y={64 + index * 44} width={168} height={38} fill={thingColors[(['teal', 'orange', 'yellow'] as const)[index]]} />
          <Words x={232} y={90 + index * 44}>{value}</Words>
        </g>
      ))}
      <Sign x={62} y={238} ok={ok} />
    </>
  )
}
export const MenuIndex = () => <Pieces address="/menu" pieces={[['controller', 'Menu'], ['action', 'Index'], ['id', '-']]} />
export const MenuDetails = () => <Pieces address="/menu/details/2" pieces={[['controller', 'Menu'], ['action', 'Details'], ['id', '2']]} />
export const NoNumber = () => <Pieces address="/menu/details" pieces={[['controller', 'Menu'], ['action', 'Details'], ['id', '0']]} ok={false} />
export const NoSuchAction = () => <Pieces address="/menu/cake" pieces={[['controller', 'Menu'], ['action', 'Cake ?'], ['id', '-']]} ok={false} />

// ---- part 3: what is written, and what the guest gets ----

function Becomes({ razor, html, color, children }: { razor: string[]; html: string[]; color: ThingColor; children?: ReactNode }) {
  return (
    <>
      <Box x={24} y={10} width={292} height={razor.length * 26 + 18} fill="#fff8e7" />
      {razor.map((line, index) => <Words key={line} x={170} y={38 + index * 26}>{line}</Words>)}
      <Arrow from={[170, razor.length * 26 + 34]} to={[170, razor.length * 26 + 62]} />
      <Box x={24} y={razor.length * 26 + 70} width={292} height={html.length * 26 + 18} fill={thingColors[color]} />
      {html.map((line, index) => <Words key={line} x={170} y={razor.length * 26 + 98 + index * 26}>{line}</Words>)}
      {children}
    </>
  )
}
export const LoopToList = () => <Becomes razor={['@foreach', '<li>@drink.Name</li>']} html={['<li>tea</li>', '<li>cocoa</li>']} color="green" />
export const WithBrackets = () => <Becomes razor={['@Model.Price * 2', '@(Model.Price * 2)']} html={['2 * 2', '4']} color="yellow" />
export const NameAsText = () => <Becomes razor={['@Model.Name']} html={['&lt;b&gt;', 'mint', '&lt;/b&gt;']} color="green" />
export const StoppedByBuild = () => (
  <Becomes razor={['@Model.Prise']} html={['dotnet build', 'CS1061']} color="pink">
    <Sign x={62} y={236} ok={false} />
  </Becomes>
)

// ---- part 4: one frame around every page ----

function Frame({ inside, frame }: { inside: string; frame: boolean }) {
  return (
    <>
      <Box x={40} y={10} width={260} height={216} fill={frame ? thingColors.orange : 'none'} dashed={!frame} />
      {frame && <Words x={170} y={42}>404 tea house</Words>}
      <Box x={66} y={60} width={208} height={118} fill="#fff8e7" />
      <Words x={170} y={104} size={20}>{inside}</Words>
      <Words x={170} y={140}>{frame ? 'RenderBody()' : ''}</Words>
      {frame && <Words x={170} y={210} size={20}>_Layout</Words>}
    </>
  )
}
export const MenuInFrame = () => <Frame inside="menu" frame />
export const AboutInFrame = () => <Frame inside="about us" frame />
export const NoFrame = () => <Frame inside="menu" frame={false} />

// ---- part 5: a form goes there and comes back ----

function FormTrip({ name, price, answer, next, ok }: { name: string; price: string; answer: string; next: string; ok: boolean }) {
  return (
    <>
      <Box x={24} y={12} width={136} height={104} fill="#fff8e7" />
      <Words x={92} y={42}>Name</Words>
      <Words x={92} y={64}>{name}</Words>
      <Words x={92} y={106}>{price}</Words>
      <Arrow from={[168, 62]} to={[198, 62]} />
      <Box x={206} y={34} width={110} height={56} fill={ok ? thingColors.green : thingColors.pink} />
      <Words x={261} y={70} size={24}>{answer}</Words>
      <Arrow from={[261, 98]} to={[261, 134]} />
      <Box x={130} y={142} width={186} height={44} fill={thingColors.yellow} />
      <Words x={223} y={170}>{next}</Words>
      <Sign x={62} y={222} ok={ok} />
    </>
  )
}
export const EmptyForm = () => <FormTrip name="[      ]" price="Price 0" answer="200" next="HTML form" ok />
export const FormComesBack = () => <FormTrip name="[      ]" price="Price 50" answer="200" next="View(input)" ok={false} />
export const FormAccepted = () => <FormTrip name="cake" price="Price 3" answer="302" next="GET /menu" ok />
export const ForeignForm = () => <FormTrip name="cake" price="Price 3" answer="400" next="no token" ok={false} />
