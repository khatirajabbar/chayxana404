import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

function Words({ x, y, size = 20, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size }}>
      {children}
    </text>
  )
}

// On a phone the first 28 units of a wide picture are cut off, so wide drawings move to the right.
const Fit = ({ children }: { children: ReactNode }) => <g transform="translate(23 8) scale(0.93)">{children}</g>

// ---- the opening scene: a menu on which nobody wrote "warm" ----

export const MenuProps = ({ shot }: { shot: number }) => (
  <>
    <Note x={-56} y={492} lines={['tea', 'cocoa']} scale={0.8} />
    {shot >= 3 && <TeaGlass x={62} y={492} scale={0.9} />}
  </>
)

// ---- part 1: every dish, and the letters that were found ----

function Dishes({ found }: { found: number[] }) {
  return ['black tea', 'spiced milk', 'ice cream'].map((dish, i) => (
    <g key={dish}>
      <Note x={132} y={66 + i * 76} lines={[dish]} color={found.includes(i) ? 'green' : 'cream'} scale={1.35} />
      {found.includes(i) && <Sign x={284} y={72 + i * 76} ok />}
    </g>
  ))
}
export const FoundTea = () => <Dishes found={[0]} />
export const FoundNothing = () => <Dishes found={[]} />
export const FoundTooMuch = () => <Dishes found={[1, 2]} />

// ---- part 2: a text and its numbers ----

function TextToNumbers({ text, numbers, color = 'teal' }: { text: string; numbers: (number | string)[]; color?: ThingColor }) {
  return (
    <Fit>
      <Note x={170} y={54} lines={[text]} color={color} scale={1.15} />
      <Arrow from={[170, 64]} to={[170, 96]} />
      {['tea', 'sugar', 'warm', 'milk'].map((word, i) => (
        <g key={word}>
          <rect className="scenery-line" x={16 + i * 78} y={112} width={74} height={62} fill={numbers[i] ? thingColors.yellow : '#fff8e7'} />
          <Words x={53 + i * 78} y={154} size={30}>{numbers[i]}</Words>
          <Words x={53 + i * 78} y={204}>{word}</Words>
        </g>
      ))}
    </Fit>
  )
}
export const TeaSugar = () => <TextToNumbers text="tea with sugar" numbers={[1, 1, 0, 0]} />
export const SugarTea = () => <TextToNumbers text="sugar with tea" numbers={[1, 1, 0, 0]} />
export const HotDrink = () => <TextToNumbers text="a hot drink" numbers={[0, 0, 0, 0]} color="pink" />
export const RealModel = () => (
  <>
    <Note x={170} y={54} lines={['a hot drink']} color="teal" scale={1.15} />
    <Arrow from={[170, 64]} to={[170, 92]} />
    <path className="scenery-line" d="M76 104 h188 v48 h-188 Z" fill={thingColors.purple} />
    <Words x={170} y={135}>embedding model</Words>
    <Arrow from={[170, 156]} to={[170, 184]} />
    <Words x={170} y={220} size={28}>[ ?, ?, ?, ... ]</Words>
  </>
)

// ---- part 3: two vectors are two arrows, only the angle counts ----

function Angle({ one, two, label, color = '#7fc3b6' }: { one: [number, number]; two: [number, number]; label: string; color?: string }) {
  return (
    <>
      <path d={`M60 200 L${one[0]} ${one[1]} L${two[0]} ${two[1]} Z`} fill={color} opacity="0.45" />
      <Arrow from={[60, 200]} to={one} />
      <Arrow from={[60, 200]} to={two} />
      <circle cx={60} cy={200} r={6} fill="#3a1f14" />
      <Words x={266} y={214} size={30}>{label}</Words>
    </>
  )
}
export const TwiceAsLong = () => (
  <>
    <Arrow from={[60, 180]} to={[152, 114]} />
    <Arrow from={[60, 208]} to={[244, 76]} />
    <Words x={266} y={214} size={30}>1.00</Words>
  </>
)
export const HalfShared = () => <Angle one={[96, 56]} two={[205, 164]} label="0.50" />
export const NothingShared = () => <Angle one={[60, 46]} two={[214, 200]} label="0.00" color="#f08a75" />
export const NoArrow = () => (
  <>
    <Arrow from={[60, 200]} to={[200, 90]} />
    <circle className="scenery-line" cx={236} cy={120} r={9} fill="#f08a75" />
    <Words x={244} y={160} size={24}>0, 0, 0</Words>
    <Words x={266} y={214} size={30}>NaN</Words>
  </>
)

// ---- part 4: the nearest on top ----

function Ranking({ rows, ok }: { rows: [string, string][]; ok?: boolean }) {
  return (
    <Fit>
      {rows.map(([dish, score], i) => (
        <g key={dish}>
          <Words x={20} y={62 + i * 76} size={28}>{i + 1}</Words>
          <Note x={130} y={74 + i * 76} lines={[dish]} color={i ? 'cream' : 'green'} scale={1.25} />
          <Words x={264} y={62 + i * 76} size={28}>{score}</Words>
        </g>
      ))}
      {ok === false && <Sign x={304} y={222} ok={false} />}
    </Fit>
  )
}
export const MenuNumbers = () => (
  <Fit>
    {['warm', 'sweet', 'wifi'].map((name, k) => <Words key={name} x={158 + k * 70} y={40}>{name}</Words>)}
    {([['tea', 9, 1, 0], ['cocoa', 8, 7, 0], ['ice cream', 0, 9, 0]] as const).map(([dish, ...numbers], i) => (
      <g key={dish}>
        <Words x={8} y={94 + i * 62} middle={false}>{dish}</Words>
        {numbers.map((number, k) => (
          <g key={k}>
            <rect className="scenery-line" x={126 + k * 70} y={60 + i * 62} width={64} height={50} fill={number > 5 ? thingColors.yellow : '#fff8e7'} />
            <Words x={158 + k * 70} y={95 + i * 62} size={28}>{number}</Words>
          </g>
        ))}
      </g>
    ))}
  </Fit>
)
export const WarmFirst = () => <Ranking rows={[['tea', '1.00'], ['cocoa', '0.82']]} />
export const NearestAnyway = () => <Ranking rows={[['ice cream', '0.11'], ['cocoa', '0.07']]} ok={false} />
export const UnderTheLine = () => (
  <Fit>
    <Words x={248} y={48} size={26}>0.70</Words>
    <path className="scenery-line" d="M18 62 H322" strokeDasharray="10 8" fill="none" />
    <g opacity="0.55">
      <Note x={118} y={132} lines={['ice cream']} scale={1.2} />
      <Words x={250} y={120} size={26}>0.11</Words>
      <Note x={118} y={206} lines={['cocoa']} scale={1.2} />
      <Words x={250} y={194} size={26}>0.07</Words>
    </g>
  </Fit>
)

// ---- part 5: where the numbers mislead ----

export const OppositesNear = () => (
  <>
    <Note x={170} y={72} lines={['tea with sugar']} color="green" scale={1.3} />
    <Words x={170} y={122} size={30}>0.67</Words>
    <Note x={170} y={196} lines={['tea no sugar']} color="pink" scale={1.3} />
  </>
)
export const TwoMaps = () => (
  <Fit>
    {[['tea', 'sugar'], ['sugar', 'tea']].map((names, i) => (
      <g key={names[0]} transform={`translate(${10 + i * 168} 0)`}>
        <Words x={76} y={48} size={24}>tea</Words>
        {names.map((name, k) => (
          <g key={name}>
            <rect className="scenery-line" x={6 + k * 72} y={72} width={68} height={62} fill={name === 'tea' ? thingColors.yellow : '#fff8e7'} />
            <Words x={40 + k * 72} y={114} size={30}>{name === 'tea' ? 1 : 0}</Words>
            <Words x={40 + k * 72} y={164}>{name}</Words>
          </g>
        ))}
      </g>
    ))}
    <Words x={170} y={218} size={30}>0.00</Words>
  </Fit>
)
export const ExactNumber = () => (
  <>
    <Note x={132} y={92} lines={['order 1407']} color="green" scale={1.4} />
    <Sign x={286} y={96} ok />
    <Note x={132} y={184} lines={['order 1470']} scale={1.4} />
  </>
)
