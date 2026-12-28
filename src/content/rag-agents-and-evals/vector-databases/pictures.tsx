import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors } from '../../../scenery/Thing'

function Words({ x, y, size = 20, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size }}>
      {children}
    </text>
  )
}

// On a phone the first 28 units of a wide picture are cut off, so wide drawings move to the right.
const Fit = ({ children }: { children: ReactNode }) => <g transform="translate(23 8) scale(0.93)">{children}</g>

// ---- the opening scene: more and more jars ----

const SmallJar = ({ x, y, color = '#fff' }: { x: number; y: number; color?: string }) => (
  <g transform={`translate(${x} ${y})`} className="scenery-line scenery-line-thin">
    <path d="M-9 0 V-20 H9 V0 Z" fill={color} />
    <path d="M-7 -27 h14 v7 h-14 Z" fill={thingColors.yellow} />
  </g>
)
export const JarsProps = ({ shot }: { shot: number }) => (
  <>
    {Array.from({ length: shot < 1 ? 3 : 9 }, (_, i) => (
      <SmallJar key={i} x={-96 + i * 24} y={492} color={shot >= 4 && i > 5 ? thingColors.green : '#fff'} />
    ))}
  </>
)

// ---- part 1: how many jars ----

const Jars = ({ rows, each, size, label }: { rows: number; each: number; size: number; label: string }) => (
  <Fit>
    {Array.from({ length: rows * each }, (_, i) => (
      <rect key={i} x={170 - (each * size) / 2 + (i % each) * size} y={22 + Math.floor(i / each) * size} width={size * 0.72} height={size * 0.72} rx={size / 8} fill={thingColors.teal} />
    ))}
    <Words x={170} y={218} size={26}>{label}</Words>
  </Fit>
)
export const FewJars = () => <Jars rows={2} each={5} size={52} label="1 000" />
export const ManyJars = () => <Jars rows={14} each={26} size={11.8} label="1 000 000" />
export const FullDisk = () => (
  <>
    <path className="scenery-line" d="M80 50 v110 q0 24 90 24 t90 -24 v-110" fill={thingColors.teal} />
    <ellipse className="scenery-line" cx={170} cy={50} rx={90} ry={24} fill="#fff8e7" />
    <Words x={170} y={132} size={26}>6.1 GB</Words>
    <Words x={170} y={226}>1 000 000</Words>
  </>
)

// ---- part 2: one record of the collection ----

function Record({ name, vector, color = 'cream' }: { name: string; vector: string; color?: 'cream' | 'green' }) {
  return (
    <>
      <path className="scenery-line" d="M30 26 h280 v176 h-280 Z" fill={color === 'green' ? '#cfe8c4' : '#fff8e7'} />
      <path className="scenery-line scenery-line-thin" d="M30 84 h280 M30 143 h280" />
      {[['Id', '1'], ['Name', name], ['Embedding', vector]].map(([field, value], i) => (
        <g key={field}>
          <Words x={44} y={63 + i * 59} middle={false}>{field}</Words>
          <Words x={164} y={63 + i * 59} middle={false} size={23}>{value}</Words>
        </g>
      ))}
    </>
  )
}
export const OneRecord = () => <Record name="tea" vector="[9, 1, 0]" />
export const Replaced = () => <Record name="green tea" vector="[9, 0, 0]" color="green" />
export const TwoHits = () => (
  <Fit>
    {[['tea', '1.00'], ['cocoa', '0.82']].map(([dish, score], i) => (
      <g key={dish}>
        <Words x={24} y={82 + i * 92} size={30}>{i + 1}</Words>
        <Note x={128} y={96 + i * 92} lines={[dish]} color={i ? 'cream' : 'green'} scale={1.5} />
        <Words x={270} y={82 + i * 92} size={30}>{score}</Words>
      </g>
    ))}
  </Fit>
)
export const NoCollection = () => (
  <>
    <Note x={104} y={138} lines={['menu ?']} color="pink" scale={1.5} />
    <path className="scenery-line" d="M206 60 h112 v130 h-112 Z" strokeDasharray="9 9" fill="none" />
    <Sign x={262} y={152} ok={false} />
  </>
)

// ---- part 3: distance on a line ----

function Distances({ sign }: { sign?: string }) {
  return (
    <Fit>
      <path className="scenery-line" d="M20 130 H320" fill="none" />
      {([['tea', 34, '0'], ['cocoa', 142, '0.18'], ['ice cream', 280, '0.89']] as const).map(([dish, x, distance], i) => (
        <g key={dish}>
          <circle className="scenery-line" cx={x} cy={130} r={11} fill={i < 2 ? thingColors.green : '#fff8e7'} />
          <Words x={i === 2 ? 276 : x} y={98}>{dish}</Words>
          <Words x={x} y={172} size={24}>{distance}</Words>
        </g>
      ))}
      <Words x={170} y={44} size={26}>{sign ?? 'MATCH'}</Words>
    </Fit>
  )
}
export const NearestTwo = () => <Distances />
export const Postgres = () => <Distances sign="<=>" />
export const WrongSize = () => (
  <>
    <Words x={170} y={52} size={28}>float[3]</Words>
    {[0, 1, 2].map((i) => <rect key={i} className="scenery-line" x={65 + i * 74} y={74} width={62} height={48} fill="#fff8e7" />)}
    {[1, 8].map((number, i) => (
      <g key={number}>
        <rect className="scenery-line" x={65 + i * 74} y={148} width={62} height={48} fill={thingColors.yellow} />
        <Words x={96 + i * 74} y={182} size={28}>{number}</Words>
      </g>
    ))}
    <Sign x={246} y={200} ok={false} />
  </>
)

// ---- part 4: the filter before or after the two nearest ----

function Steps({ first, second, result, ok }: { first: string; second: string; result: string[]; ok: boolean }) {
  return (
    <>
      <Note x={92} y={62} lines={[first]} color="teal" scale={1.15} />
      <Arrow from={[92, 72]} to={[92, 96]} />
      <Note x={92} y={156} lines={[second]} color="orange" scale={1.15} />
      <Arrow from={[92, 166]} to={[92, 186]} />
      <Words x={92} y={222} size={26}>{result.length}</Words>
      {result.map((dish, i) => <Note key={dish} x={254} y={84 + i * 62} lines={[dish]} color="green" scale={1.15} />)}
      <Sign x={254} y={214} ok={ok} />
    </>
  )
}
export const FilterFirst = () => <Steps first="food" second="k = 2" result={['soup', 'ice cream']} ok />
export const FilterLate = () => <Steps first="k = 2" second="food" result={[]} ok={false} />
export const NoOwner = () => (
  <>
    <Note x={104} y={92} lines={['samo ?']} color="teal" scale={1.4} />
    <Arrow from={[170, 72]} to={[204, 72]} />
    <Note x={266} y={92} lines={['dolma']} color="pink" scale={1.4} />
    <Words x={170} y={150} size={24}>door code</Words>
    <Sign x={170} y={222} ok={false} />
  </>
)

// ---- part 5: only the nearest shelf is opened ----

function Shelves({ wanted, open, found }: { wanted: number; open: number[]; found: number }) {
  const place = (number: number) => 24 + number * 29
  return (
    <Fit>
      {[[0, 1, 5], [8, 9, 10]].map((jars, i) => (
        <g key={i} opacity={open.includes(i) ? 1 : 0.45}>
          <path className="scenery-line" d={`M${place(jars[0]) - 18} 118 H${place(jars[2]) + 18}`} />
          {jars.map((jar) => (
            <g key={jar}>
              <SmallJar x={place(jar)} y={114} color={jar === found ? thingColors.green : '#fff'} />
              <Words x={place(jar)} y={150}>{jar}</Words>
            </g>
          ))}
        </g>
      ))}
      <path className="scenery-line" d={`M${place(wanted)} 202 V170 m-9 11 l9 -11 l9 11`} fill="none" />
      <Words x={place(wanted)} y={228} size={24}>{wanted}</Words>
      <Words x={170} y={46} size={24}>{open.length} / 2</Words>
    </Fit>
  )
}
export const EasyWish = () => <Shelves wanted={9} open={[1]} found={9} />
export const MissedJar = () => <Shelves wanted={6} open={[1]} found={8} />
export const BothShelves = () => <Shelves wanted={6} open={[0, 1]} found={5} />
export const TwoIndexes = () => (
  <Fit>
    <Words x={86} y={34}>HNSW</Words>
    <path className="scenery-line scenery-line-thin" d="M24 80 L148 80 M24 80 L62 140 L108 126 L148 80 M62 140 L34 196 L86 204 L108 126 L144 188 L86 204" fill="none" />
    {[[24, 80], [148, 80], [62, 140], [108, 126], [34, 196], [86, 204], [144, 188]].map(([x, y]) => <circle key={x} className="scenery-line scenery-line-thin" cx={x} cy={y} r={9} fill={thingColors.teal} />)}
    <Words x={254} y={34}>IVFFlat</Words>
    {[0, 1, 2].map((row) => (
      <g key={row}>
        <path className="scenery-line" d={`M196 ${92 + row * 56} H314`} />
        {[0, 1, 2].map((i) => <SmallJar key={i} x={222 + i * 33} y={89 + row * 56} color={row === 1 ? thingColors.green : '#fff'} />)}
      </g>
    ))}
  </Fit>
)
