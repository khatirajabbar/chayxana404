import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Wide, Words } from '../drawing'

// ---- the opening scene: a loose note flies away, a notebook stays ----

export const NotebookProps = ({ shot }: { shot: number }) => (
  <>
    {shot === 0 && <Note x={-62} y={492} lines={['cocoa']} color="yellow" scale={0.95} />}
    {shot >= 3 && (
      <g className="scenery-line">
        <path d="M22 492 V452 H102 V492 Z" fill={thingColors.teal} />
        <path d="M34 452 V492" fill="none" />
        <text x="68" y="478" textAnchor="middle" className="scenery-text" style={{ fontSize: 17 }}>menu</text>
      </g>
    )}
  </>
)

// A round store: the database.
function Database({ x, y, name = 'tea.db', color = 'teal' }: { x: number; y: number; name?: string; color?: ThingColor }) {
  return (
    <g className="scenery-line">
      <path d={`M${x - 52} ${y - 66} V${y - 12} Q${x} ${y + 12} ${x + 52} ${y - 12} V${y - 66}`} fill={thingColors[color]} />
      <ellipse cx={x} cy={y - 66} rx="52" ry="14" fill="#fff8e7" />
      <Words x={x} y={y - 24}>{name}</Words>
    </g>
  )
}
function Card({ x, y, width, height, color, children }: { x: number; y: number; width: number; height: number; color: ThingColor; children: ReactNode }) {
  return (
    <>
      <Box x={x} y={y} width={width} height={height} fill={thingColors[color]} />
      {children}
    </>
  )
}

// ---- part 1: who brings the context ----

export const ContextComes = () => (
  <Wide>
    <Card x={16} y={24} width={150} height={48} color="green"><Words x={91} y={54}>GET /drinks</Words></Card>
    <Arrow from={[172, 48]} to={[200, 48]} />
    <Card x={208} y={24} width={116} height={48} color="yellow"><Words x={266} y={54}>TeaHouse</Words></Card>
    <Arrow from={[266, 78]} to={[266, 118]} />
    <Database x={266} y={204} />
    <Sign x={91} y={196} ok />
  </Wide>
)
export const NobodyBringsIt = () => (
  <Wide>
    <Card x={16} y={24} width={150} height={48} color="green"><Words x={91} y={54}>GET /drinks</Words></Card>
    <Box x={208} y={24} width={116} height={48} fill="none" dashed />
    <Words x={266} y={54}>?</Words>
    <Words x={91} y={128} size={26}>500</Words>
    <Sign x={91} y={200} ok={false} />
    <Database x={266} y={204} />
  </Wide>
)
function Requests({ contexts, answers }: { contexts: string[]; answers: string[] }) {
  return (
    <Wide>
      {[0, 1].map((index) => (
        <g key={index}>
          <Box x={16 + index * 160} y={16} width={148} height={46} fill={thingColors.green} />
          <Words x={90 + index * 160} y={45}>GET /known</Words>
          <Words x={90 + index * 160} y={212} size={24}>{answers[index]}</Words>
        </g>
      ))}
      {contexts.length === 2
        ? contexts.map((name, index) => (
            <g key={index}>
              <Arrow from={[90 + index * 160, 68]} to={[90 + index * 160, 98]} />
              <Box x={30 + index * 160} y={106} width={120} height={50} fill={thingColors[index ? 'orange' : 'yellow']} />
              <Words x={90 + index * 160} y={137}>{name}</Words>
            </g>
          ))
        : (
          <>
            <Arrow from={[90, 68]} to={[120, 98]} />
            <Arrow from={[250, 68]} to={[220, 98]} />
            <Box x={60} y={106} width={220} height={50} fill={thingColors.pink} />
            <Words x={170} y={137}>{contexts[0]}</Words>
          </>
        )}
    </Wide>
  )
}
export const OneEach = () => <Requests contexts={['TeaHouse', 'TeaHouse']} answers={['0', '0']} />
export const OneForAll = () => <Requests contexts={['one TeaHouse']} answers={['1', '1']} />

// ---- part 2: the address of the database ----

function Address({ source, color, file, children }: { source: string; color: ThingColor; file?: string; children?: ReactNode }) {
  return (
    <>
      <Card x={30} y={16} width={280} height={46} color={color}><Words x={170} y={45}>{source}</Words></Card>
      <Words x={170} y={94}>“TeaHouse”</Words>
      {file && <Arrow from={[170, 104]} to={[170, 128]} />}
      {file && <Database x={170} y={216} name={file} color={color} />}
      {children}
    </>
  )
}
export const FromTheFile = () => <Address source="appsettings.json" color="yellow" file="tea.db" />
export const FromTheServer = () => <Address source="environment variable" color="teal" file="big.db" />
export const NoAddress = () => (
  <Address source="…" color="pink">
    <Words x={170} y={138}>?? throw</Words>
    <Sign x={170} y={218} ok={false} />
  </Address>
)

// ---- part 3: are there tables? ----

function Tables({ way, table, note, ok }: { way: string; table: boolean; note: string; ok: boolean }) {
  return (
    <>
      <Card x={30} y={12} width={280} height={44} color="yellow"><Words x={170} y={40}>{way}</Words></Card>
      <Box x={36} y={84} width={170} height={104} fill={table ? '#fff8e7' : 'none'} dashed={!table} />
      <Words x={121} y={108}>Drinks</Words>
      {table && <path className="scenery-line" d="M36 118 H206 M76 118 V188 M150 118 V188" fill="none" />}
      {table && <><Words x={56} y={158}>1</Words><Words x={113} y={158}>tea</Words><Words x={178} y={158}>2</Words></>}
      <Sign x={264} y={160} ok={ok} />
      <Words x={170} y={220}>{note}</Words>
    </>
  )
}
export const EmptyFile = () => <Tables way="…" table={false} note="no such table" ok={false} />
export const TablesAtOnce = () => <Tables way="EnsureCreated" table note="no history" ok />
export const TablesByMigration = () => <Tables way="Migrate" table note="…_Start" ok />

// ---- part 4: a request becomes a row ----

function Trip({ request, step, code, color }: { request: string; step: string; code: string; color: ThingColor }) {
  return (
    <Wide>
      <Card x={16} y={16} width={190} height={44} color={color}><Words x={111} y={44}>{request}</Words></Card>
      <Arrow from={[111, 66]} to={[111, 96]} />
      <Box x={16} y={104} width={190} height={44} fill="#fff8e7" />
      <Words x={111} y={132}>{step}</Words>
      <Arrow from={[111, 154]} to={[111, 182]} />
      <Words x={111} y={216} size={24}>{code}</Words>
      <Database x={272} y={164} />
    </Wide>
  )
}
export const ReadsRows = () => <Trip request="GET /drinks/1" step="FindAsync" code="200 / 404" color="green" />
export const WritesARow = () => <Trip request="POST /drinks" step="Add + Save…" code="201" color="yellow" />
export const ChangesARow = () => <Trip request="PUT /drinks/1" step="Find + Save…" code="204 / 404" color="orange" />

// ---- part 5: what goes over the counter ----

function Counter({ left, right, extra, open, inward }: { left: string[]; right: string[]; extra: string; open: boolean; inward?: boolean }) {
  return (
    <Wide>
      <Box x={14} y={24} width={138} height={156} fill={thingColors.orange} />
      <Words x={83} y={50}>Drink</Words>
      {left.map((line, index) => <Words key={line} x={83} y={84 + index * 28}>{line}</Words>)}
      <Words x={83} y={168}>{extra}</Words>
      {inward ? <Arrow from={[190, 104]} to={[160, 104]} /> : <Arrow from={[160, 104]} to={[190, 104]} />}
      <Box x={198} y={24} width={130} height={156} fill={thingColors[open ? 'pink' : 'green']} />
      <Words x={263} y={50}>JSON</Words>
      {right.map((line, index) => line !== ' ' && <Words key={line} x={263} y={84 + index * 28}>{line}</Words>)}
      <Sign x={170} y={234} ok={!open} />
    </Wide>
  )
}
export const CostGoesOut = () => <Counter left={['Name', 'Price']} right={['name', 'price', ' ', 'cost: 1']} extra="Cost: 1" open />
export const CostComesIn = () => <Counter left={['Name', 'Price']} right={['name', 'price', ' ', 'cost: -100']} extra="Cost: -100" open inward />
export const OnlyWhatIsNeeded = () => <Counter left={['Name', 'Price']} right={['name', 'price']} extra="Cost: 1" open={false} />
