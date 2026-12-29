import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Wide, Words } from '../../aspnet-core-fundamentals/drawing'

// ---- the opening scene: a door for every wish, and then one door ----

export const DoorsProps = ({ shot }: { shot: number }) => (
  <>
    {shot <= 1 && <Note x={-60} y={492} lines={['/getTea', '/killTea ?']} scale={0.9} />}
    {shot === 2 && <Note x={-60} y={492} lines={['/tea ?', '/tee ?']} color="pink" scale={0.9} />}
    {shot >= 3 && <Note x={-60} y={492} lines={['/teas']} color="teal" scale={0.95} />}
    {shot === 4 && <Note x={68} y={492} lines={['DELETE']} color="pink" scale={0.95} />}
  </>
)

// ---- part 1: a method, a noun, and the list afterwards ----

function Wish({ method, address, color, rows, ok = true }: { method: string; address: string; color: ThingColor; rows: string[]; ok?: boolean }) {
  return (
    <>
      <Box x={24} y={14} width={96} height={42} fill={thingColors[color]} />
      <Words x={72} y={42}>{method}</Words>
      <Box x={128} y={14} width={188} height={42} fill="#fff8e7" />
      <Words x={222} y={42}>{address}</Words>
      <Arrow from={[222, 62]} to={[222, 86]} />
      {rows.map((row, index) => (
        <g key={row}>
          <Box x={128} y={94 + index * 42} width={188} height={36} fill={row.endsWith('-') ? 'none' : thingColors.teal} dashed={row.endsWith('-')} />
          <Words x={222} y={118 + index * 42}>{row}</Words>
        </g>
      ))}
      <Sign x={66} y={204} ok={ok} />
    </>
  )
}
export const AsksForAll = () => <Wish method="GET" address="/drinks" color="green" rows={['1 tea', '2 cocoa']} />
export const BringsMint = () => <Wish method="POST" address="/drinks" color="yellow" rows={['1 tea', '2 cocoa', '3 mint']} />
export const TakesTea = () => <Wish method="DELETE" address="/drinks/1" color="pink" rows={['1 -', '2 cocoa']} />
export const LinkThatDeletes = () => <Wish method="GET" address="/delete-drink/1" color="green" rows={['1 -', '2 cocoa']} ok={false} />

// ---- part 2: the name of the class becomes the address ----

function NameToAddress({ name, address, ok = true }: { name: [string, string]; address: string; ok?: boolean }) {
  return (
    <>
      <Box x={24} y={20} width={128} height={46} fill={thingColors.orange} />
      <Words x={88} y={50} size={20}>{name[0]}</Words>
      <Box x={152} y={20} width={164} height={46} fill="none" dashed />
      <Words x={234} y={50}>{name[1]}</Words>
      <Arrow from={[88, 72]} to={[88, 104]} />
      <Box x={24} y={112} width={292} height={46} fill={ok ? thingColors.teal : 'none'} dashed={!ok} />
      <Words x={170} y={142} size={20}>{address}</Words>
      <Sign x={170} y={228} ok={ok} />
    </>
  )
}
export const DrinksName = () => <NameToAddress name={['Drinks', 'Controller']} address="/drinks" />
export const DrinksWithNumber = () => <NameToAddress name={['Drinks', 'Controller']} address="/drinks/2" />
export const TeasName = () => <NameToAddress name={['Teas', 'Controller']} address="/teas" />
export const MinimalNames = () => <NameToAddress name={['MapGet', '(“/drinks”)']} address="/drinks" />

// ---- part 3: the number says how it went ----

function CodeCard({ request, code, text, color }: { request: string; code: string; text: string; color: ThingColor }) {
  return (
    <>
      <Box x={24} y={18} width={292} height={42} fill="#fff8e7" />
      <Words x={170} y={46}>{request}</Words>
      <Arrow from={[170, 66]} to={[170, 94]} />
      <Box x={70} y={102} width={200} height={92} fill={thingColors[color]} />
      <Words x={170} y={146} size={34}>{code}</Words>
      <Words x={170} y={178}>{text}</Words>
    </>
  )
}
export const FoundCard = () => <CodeCard request="GET /drinks/2" code="200" text="cocoa" color="green" />
export const MissingCard = () => <CodeCard request="GET /drinks/9" code="404" text="Not Found" color="pink" />
export const CreatedCard = () => <CodeCard request="POST /drinks" code="201" text="/Drinks/3" color="green" />
export const ChangedCard = () => <CodeCard request="PUT /drinks/1" code="204" text="" color="teal" />

// ---- part 4: a guard at the door of the controller, or nobody ----

function Guard({ guard, order, answer, ok }: { guard: boolean; order: string[]; answer: string; ok: boolean }) {
  return (
    <Wide>
      <Box x={12} y={30} width={128} height={76} fill="#fff8e7" />
      {order.map((line, index) => <Words key={line} x={76} y={62 + index * 26}>{line}</Words>)}
      <Arrow from={[146, 68]} to={[172, 68]} />
      <Box x={180} y={20} width={150} height={96} fill={guard ? thingColors.orange : 'none'} dashed={!guard} />
      <Words x={255} y={74} size={17}>ApiController</Words>
      <Words x={104} y={182} size={26}>{answer}</Words>
      <Sign x={255} y={202} ok={ok} />
    </Wide>
  )
}
export const GuardStops = () => <Guard guard order={['name: “”', 'price: 500']} answer="400" ok={false} />
export const GuardLets = () => <Guard guard order={['name: mint', 'price: 3']} answer="201 mint" ok />
export const NobodyReads = () => <Guard guard={false} order={['name: mint', 'price: 3']} answer="201 “” 0" ok={false} />

// ---- part 5: the same letter twice ----

function Twice({ method, answers, rows, ok }: { method: string; answers: [string, string]; rows: string[]; ok: boolean }) {
  return (
    <>
      {answers.map((answer, index) => (
        <g key={index}>
          <Box x={24} y={14 + index * 62} width={96} height={46} fill="#fff8e7" />
          <Words x={72} y={44 + index * 62}>{method}</Words>
          <Arrow from={[126, 37 + index * 62]} to={[152, 37 + index * 62]} />
          <Words x={186} y={44 + index * 62} size={22}>{answer}</Words>
        </g>
      ))}
      {rows.map((row, index) => (
        <g key={row}>
          <Box x={226} y={14 + index * 40} width={92} height={34} fill={thingColors.teal} />
          <Words x={272} y={38 + index * 40}>{row}</Words>
        </g>
      ))}
      <Sign x={72} y={212} ok={ok} />
    </>
  )
}
export const PutTwice = () => <Twice method="PUT" answers={['204', '204']} rows={['1 tea', '2 cocoa']} ok />
export const PostTwice = () => <Twice method="POST" answers={['201', '201']} rows={['1 tea', '2 cocoa', '3 mint', '4 mint']} ok={false} />
export const DeleteTwice = () => <Twice method="DELETE" answers={['204', '404']} rows={['2 cocoa']} ok />
