import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../drawing'

// ---- the opening scene: the wrong number, and the paper with the right one ----

export function DoorNumberProps({ shot }: { shot: number }) {
  return (
    <>
      <Note x={62} y={492} lines={['5000']} color="pink" scale={0.95} />
      {shot >= 1 && <Note x={-62} y={492} lines={['5082']} color="green" scale={0.95} />}
    </>
  )
}

// ---- part 1: the folder and what is in it ----

function Folder({ name, children }: { name: string; children?: ReactNode }) {
  return (
    <>
      <path className="scenery-line" d="M30 70 V44 H130 L146 70 H310 V232 H30 Z" fill={thingColors.yellow} />
      <Words x={88} y={64}>{name}</Words>
      {children}
    </>
  )
}
const files = ['Program.cs', 'TeaHouse.csproj', 'appsettings.json', 'Properties/']

export const FolderIsMade = () => (
  <>
    <Note x={170} y={38} lines={['dotnet new web']} color="teal" scale={0.85} />
    <Folder name="TeaHouse">
      <Sign x={170} y={190} scale={1.5} ok />
    </Folder>
  </>
)
export const FourFiles = () => (
  <Folder name="TeaHouse">
    {files.map((file, index) => (
      <g key={file}>
        <Box x={58} y={78 + index * 38} width={224} height={32} fill="#fff8e7" />
        <Words x={170} y={100 + index * 38}>{file}</Words>
      </g>
    ))}
  </Folder>
)
export const WebInside = () => (
  <>
    <Box x={36} y={14} width={268} height={216} fill="#fff8e7" />
    <Box x={36} y={14} width={268} height={36} fill={thingColors.teal} />
    <Words x={170} y={39}>TeaHouse.csproj</Words>
    <Box x={52} y={68} width={236} height={64} fill={thingColors.yellow} />
    <Words x={170} y={94}>Microsoft.NET</Words>
    <Words x={170} y={120} size={20}>.Sdk.Web</Words>
    <Words x={170} y={176} size={20}>net10.0</Words>
  </>
)

// ---- part 2: a terminal that belongs to the server now ----

const Terminal = ({ x, y, width, height }: { x: number; y: number; width: number; height: number }) => (
  <>
    <Box x={x} y={y} width={width} height={height} fill="#fff8e7" />
    <Box x={x} y={y} width={width} height={22} fill="var(--ink)" />
  </>
)
export const Listening = () => (
  <>
    <Terminal x={24} y={14} width={292} height={124} />
    <Words x={170} y={68}>dotnet run</Words>
    <Words x={170} y={100}>Now listening on:</Words>
    <Words x={170} y={126}>localhost:5082</Words>
    <Arrow from={[170, 146]} to={[170, 172]} />
    <TeaGlass x={170} y={234} scale={1.05} />
  </>
)
export const SecondTerminal = () => (
  <>
    <Terminal x={24} y={14} width={138} height={112} />
    <Words x={93} y={70}>dotnet run</Words>
    <Words x={93} y={104}>5082</Words>
    <Terminal x={182} y={14} width={138} height={112} />
    <Words x={251} y={70}>curl</Words>
    <Words x={251} y={104}>5082</Words>
    <Arrow from={[251, 134]} to={[251, 168]} />
    <Note x={222} y={220} lines={['Hello World!']} color="green" />
  </>
)
export const WrongFolder = () => (
  <>
    <Folder name="tea-house">
      <Box x={86} y={112} width={168} height={74} fill="none" dashed />
      <Words x={170} y={156} size={22}>.csproj ?</Words>
    </Folder>
    <Sign x={284} y={238} ok={false} />
  </>
)

// ---- part 3: one house, two doors ----

type DoorProps = { x: number; name: string; port: string; color: ThingColor; closed?: boolean }

function Door({ x, name, port, color, closed }: DoorProps) {
  return (
    <>
      <Box x={x - 54} y={64} width={108} height={32} fill={thingColors[color]} />
      <Words x={x} y={87}>{port}</Words>
      <Box x={x - 54} y={96} width={108} height={104} fill={closed ? 'var(--wood)' : '#fff8e7'} />
      {!closed && <Words x={x} y={154} size={20}>{name}</Words>}
    </>
  )
}
const Wall = ({ children }: { children: ReactNode }) => (
  <>
    <path className="scenery-line" d="M20 236 V58 L170 12 L320 58 V236 Z" fill="var(--wood-light)" />
    {children}
  </>
)
export const FirstDoor = () => (
  <Wall>
    <Door x={100} name="http" port="5082" color="yellow" />
    <Door x={240} name="https" port="7106" color="cream" closed />
  </Wall>
)
export const BothDoors = () => (
  <Wall>
    <Door x={100} name="http" port="5082" color="yellow" />
    <Door x={240} name="https" port="7106" color="green" />
  </Wall>
)
export const NobodySaidAnything = () => (
  <Wall>
    <Door x={100} name="http" port="5000" color="pink" />
    <Note x={236} y={164} lines={['Production']} color="pink" scale={0.85} />
  </Wall>
)

// ---- part 4: the same accident at home and on stage ----

function Screen({ name, color, children }: { name: string; color: ThingColor; children: ReactNode }) {
  return (
    <>
      <Box x={36} y={20} width={268} height={174} fill="#fff8e7" />
      <Box x={36} y={20} width={268} height={36} fill={thingColors[color]} />
      <Words x={170} y={45} size={19}>{name}</Words>
      <path className="scenery-line" d="M170 194 V228 M120 232 H220" fill="none" />
      {children}
    </>
  )
}
export const TellsAll = () => (
  <Screen name="Development" color="yellow">
    <Words x={170} y={90} size={24}>500</Words>
    <Words x={170} y={124}>FormatException</Words>
    <Words x={170} y={152}>'two' …</Words>
    <Words x={170} y={180}>at …</Words>
  </Screen>
)
export const TellsNothing = () => (
  <Screen name="Production" color="green"><Words x={170} y={142} size={48}>500</Words></Screen>
)
export const NoCellarHere = () => (
  <Screen name="Production" color="green">
    <Words x={170} y={98} size={20}>/cellar</Words>
    <Words x={170} y={158} size={44}>404</Words>
  </Screen>
)

// ---- part 5: the file on the left, the server on the right ----

function FileAndServer({ file, server, ok }: { file: string; server: string; ok: boolean }) {
  return (
    <>
      <Box x={18} y={30} width={138} height={110} fill="#fff8e7" />
      <Box x={18} y={30} width={138} height={34} fill={thingColors.teal} />
      <Words x={87} y={54}>Program.cs</Words>
      <Words x={87} y={108}>{file}</Words>
      <Box x={184} y={30} width={138} height={110} fill="#fff8e7" />
      <Box x={184} y={30} width={138} height={34} fill={thingColors.orange} />
      <Words x={253} y={54}>server</Words>
      <Words x={253} y={108}>{server}</Words>
      <Sign x={170} y={222} scale={1.3} ok={ok} />
    </>
  )
}
export const StaleTea = () => <FileAndServer file="hot tea" server="Hello World!" ok={false} />
export const FreshTea = () => <FileAndServer file="hot tea" server="hot tea" ok />
export const WatchTalks = () => (
  <>
    <Terminal x={24} y={20} width={292} height={204} />
    <Words x={170} y={82} size={20}>dotnet watch</Words>
    <Words x={170} y={126}>File updated</Words>
    <Arrow from={[170, 136]} to={[170, 162]} />
    <Words x={170} y={194}>Hot reload</Words>
  </>
)
