import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'

// ---- the opening scene: how often the bakery was called ----

const calls = [['calls: 1'], ['calls: 40'], ['calls: 160'], ['no signal'], ['no signal']]
export const PhoneProps = ({ shot }: { shot: number }) => (
  <Note x={-62} y={492} lines={calls[shot]} color={shot === 0 ? 'cream' : 'pink'} scale={0.9} />
)

// ---- parts 1 and 5: requests to the bakery, from top to bottom ----

type Try = [request: string, code: string]
function Tries({ tries, ok }: { tries: Try[]; ok: boolean }) {
  const colorOf = (code: string): ThingColor => (code === '200' ? 'green' : code === '404' ? 'orange' : 'pink')
  return (
    <>
      {tries.map(([request, code], index) => (
        <g key={index}>
          <Words x={74} y={52 + index * 56} size={20}>{request}</Words>
          <Arrow from={[114, 45 + index * 56]} to={[162, 45 + index * 56]} />
          <Box x={170} y={24 + index * 56} width={84} height={42} fill={thingColors[colorOf(code)]} />
          <Words x={212} y={53 + index * 56} size={22}>{code}</Words>
        </g>
      ))}
      <Sign x={292} y={Math.max(62, 6 + tries.length * 56)} ok={ok} />
    </>
  )
}
export const ThirdTime = () => <Tries tries={[['try 1', '503'], ['try 2', '503'], ['try 3', '200']]} ok />
export const NoSuchCake = () => <Tries tries={[['try 1', '404']]} ok />
export const GaveUp = () => <Tries tries={[['try 1', '503'], ['try 2', '503'], ['try 3', '503']]} ok={false} />
export const HandlerRetries = () => <Tries tries={[['GET', '503'], ['GET', '503'], ['GET', '200']]} ok />
export const HandlerStops = () => <Tries tries={[['GET', '404']]} ok />
export const PostAgain = () => <Tries tries={[['POST', '503'], ['POST', '503'], ['POST', '200']]} ok={false} />
export const PostOnce = () => <Tries tries={[['POST', '503']]} ok />

// ---- part 2: seconds as bars, and guests on a line of time ----

export const LongerWaits = () => (
  <>
    {[1, 2, 4, 8, 10].map((wait, index) => (
      <g key={wait}>
        <Box x={40 + index * 54} y={190 - wait * 15} width={44} height={wait * 15} fill={thingColors[wait === 10 ? 'orange' : 'yellow']} />
        <Words x={62 + index * 54} y={182 - wait * 15} size={20}>{wait}</Words>
      </g>
    ))}
    <Words x={170} y={218}>seconds</Words>
  </>
)
function Times({ seconds, ok }: { seconds: number[]; ok: boolean }) {
  return (
    <>
      <path d="M 34 150 H 310" stroke="#3b2015" strokeWidth={4} strokeLinecap="round" />
      {[1, 2, 3, 4, 5, 6, 7, 8].map((second) => <Words key={second} x={18 + second * 34} y={176}>{second}</Words>)}
      {seconds.map((second, index) => {
        const below = seconds.slice(0, index).filter((other) => other === second).length
        return <circle key={index} cx={18 + second * 34} cy={134 - below * 28} r={12} fill={thingColors.orange} stroke="#3b2015" strokeWidth={3} />
      })}
      <Sign x={170} y={228} scale={0.9} ok={ok} />
    </>
  )
}
export const AllAtOnce = () => <Times seconds={[4, 4, 4, 4]} ok={false} />
export const SpreadOut = () => <Times seconds={[7, 3, 2, 7]} ok />
export const RetryAfter = () => (
  <>
    <Box x={36} y={26} width={268} height={56} fill={thingColors.pink} />
    <Words x={170} y={61} size={20}>429, Retry-After: 6</Words>
    <Words x={92} y={132} size={22}>1 s ✕</Words>
    <Words x={236} y={132} size={22}>6 s</Words>
    <Sign x={236} y={196} ok />
  </>
)

// ---- part 3: the cake and the limit, both in seconds ----

function Limit({ bake, limit, ok, children }: { bake: number; limit: number; ok: boolean; children?: ReactNode }) {
  const long = (seconds: number) => Math.min(seconds * 50, 250)
  return (
    <>
      <Words x={84} y={36}>{`cake: ${bake} s`}</Words>
      <Box x={30} y={46} width={long(bake)} height={34} fill={thingColors.yellow} dashed={!ok} />
      <Words x={84} y={112}>{`limit: ${limit} s`}</Words>
      <Box x={30} y={122} width={long(limit)} height={34} fill={thingColors.teal} />
      <Sign x={ok ? 250 : 270} y={222} ok={ok} />
      {children}
    </>
  )
}
export const InTime = () => <Limit bake={2} limit={3} ok />
export const HungUp = () => <Limit bake={20} limit={3} ok={false} />
export const TooShort = () => <Limit bake={2} limit={1} ok={false}><Words x={128} y={204} size={20}>cakes: 3</Words></Limit>
export const DefaultLimit = () => (
  <>
    <Words x={170} y={42}>HttpClient.Timeout</Words>
    <Box x={30} y={58} width={280} height={40} fill={thingColors.pink} />
    <Words x={170} y={85} size={22}>100 s</Words>
    <Box x={30} y={124} width={32} height={40} fill={thingColors.green} />
    <Words x={106} y={151} size={22}>10 s</Words>
  </>
)

// ---- part 4: the three states ----

type State = [name: string, x: number, width: number, color: ThingColor]
const states: State[] = [['closed', 66, 76, 'green'], ['half-open', 170, 112, 'yellow'], ['open', 270, 68, 'pink']]
function Switch({ now, results }: { now: string; results: [string, string][] }) {
  return (
    <>
      {states.map(([name, x, width, color]) => (
        <g key={name}>
          <Box x={x - width / 2} y={20} width={width} height={42} fill={now === name ? thingColors[color] : '#fff8e7'} dashed={now !== name} />
          <Words x={x} y={47} size={17}>{name}</Words>
        </g>
      ))}
      {results.map(([second, result], index) => (
        <g key={second}>
          <Words x={92} y={100 + index * 30}>{`${second} s`}</Words>
          <Words x={206} y={100 + index * 30}>{result}</Words>
        </g>
      ))}
    </>
  )
}
export const StaysClosed = () => <Switch now="closed" results={[['0', 'cake'], ['1', 'error'], ['2', 'cake']]} />
export const Opens = () => <Switch now="open" results={[['0', 'error'], ['1', 'error'], ['2', 'error'], ['3', 'blocked'], ['4', 'blocked']]} />
export const ProbeWorks = () => <Switch now="closed" results={[['11', 'blocked'], ['12', 'cake'], ['13', 'cake']]} />
export const ProbeFails = () => <Switch now="open" results={[['11', 'blocked'], ['12', 'error'], ['13', 'blocked']]} />

// ---- part 6: what the bank wrote down ----

function Bank({ lines, taken, ok }: { lines: string[]; taken: number; ok: boolean }) {
  return (
    <>
      <Box x={30} y={20} width={280} height={36} fill={thingColors.blue} />
      <Words x={170} y={45}>bank</Words>
      {lines.map((line, index) => (
        <g key={index}>
          <Box x={30} y={56 + index * 38} width={280} height={38} fill="#fff8e7" />
          <Words x={170} y={81 + index * 38}>{line}</Words>
        </g>
      ))}
      <Words x={128} y={194} size={26}>{`${taken} manat`}</Words>
      <Sign x={260} y={208} ok={ok} />
    </>
  )
}
export const PaidTwice = () => <Bank lines={['4 manat', '4 manat']} taken={8} ok={false} />
export const PaidOnce = () => <Bank lines={['order-404: 4 manat', 'order-404: same answer']} taken={4} ok />
export const NewKeys = () => <Bank lines={['key 1: 4 manat', 'key 2: 4 manat']} taken={8} ok={false} />
