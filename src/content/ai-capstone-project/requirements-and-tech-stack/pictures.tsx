import { Arrow, Jar, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'
import { Door, List, Shout } from '../drawing'

// ---- the opening scene: a "good" tea ----

export const GoodTeaProps = ({ shot }: { shot: number }) => (
  <>
    {shot > 0 && <TeaGlass x={-58} y={490} scale={0.8} />}
    <Note x={62} y={490} lines={[shot < 3 ? 'good?' : '80 °C']} color={shot < 3 ? 'pink' : 'green'} />
  </>
)

// ---- part 1: who, what, why ----

const Story = ({ pieces }: { pieces: [string, boolean][] }) => (
  <List name="story" color="teal" lines={pieces.map(([name]) => name)} marks={pieces.map(([, there]) => there)} />
)
export const OnlyATool = () => <Story pieces={[['who', false], ['what', true], ['why', false]]} />
export const NutsStory = () => (
  <>
    <Door x={82} y={236} />
    <Shout x={226} y={80} text="nuts?" color="yellow" />
    <Note x={232} y={214} lines={['apple cake', 'walnuts inside']} color="green" />
  </>
)
export const TableStory = () => (
  <>
    <Door x={82} y={236} />
    <Shout x={230} y={80} text="3 people, 19:00" color="yellow" />
    <Note x={230} y={214} lines={['table 3', '19:00']} color="green" scale={1.2} />
  </>
)
export const NoReason = () => <Story pieces={[['who', true], ['what', true], ['why', false]]} />

// ---- part 2: done when... ----

const hours = [9, 10, 21, 22]
const Hours = ({ allowed }: { allowed: number[] }) => (
  <>
    {hours.map((hour, index) => (
      <g key={hour}>
        <Box x={30 + index * 72} y={84} width={64} height={60} fill={allowed.includes(hour) ? thingColors.green : '#fff8e7'} />
        <Words x={62 + index * 72} y={123} size={26}>{hour}</Words>
        <Words x={62 + index * 72} y={182} size={28}>{allowed.includes(hour) ? '✓' : '✗'}</Words>
      </g>
    ))}
  </>
)
export const WorksWell = () => (
  <>
    <Note x={170} y={128} lines={['works well']} color="pink" scale={1.7} />
    <Words x={170} y={204} size={50}>?</Words>
  </>
)
export const DoneWhen = () => <List name="done when" color="green" lines={['21 is saved', '22 is refused', '7 people: refused']} marks={[true, true, true]} />
export const RightEdge = () => <Hours allowed={[10, 21]} />
export const WrongEdge = () => (
  <>
    <Hours allowed={[10, 21, 22]} />
    <Words x={278} y={60} size={24}>!</Words>
  </>
)

// ---- part 3: how well should it work? ----

export const JustFast = () => (
  <>
    <Note x={170} y={126} lines={['fast', 'safe']} color="pink" scale={1.7} />
    <Sign x={170} y={218} ok={false} />
  </>
)
export const TenSeconds = () => (
  <>
    <Jar x={92} y={226} name="wait" value="10 s" color="blue" scale={1.4} />
    <Arrow from={[160, 170]} to={[186, 170]} />
    <Note x={258} y={196} lines={['sorry,', 'ask lale']} color="yellow" />
  </>
)
export const OnlyLale = () => (
  <>
    <List name="tonight" color="purple" lines={['19:00  table 3']} />
    <Words x={90} y={166} size={20}>guest</Words>
    <Sign x={90} y={232} ok={false} />
    <Words x={250} y={166} size={20}>lale</Words>
    <Sign x={250} y={232} ok />
  </>
)
export const AiAsleep = () => (
  <>
    {[['menu', true], ['book', true], ['ask', false]].map(([name, ok], index) => (
      <g key={String(name)}>
        <Note x={70 + index * 102} y={130} lines={[String(name)]} color={ok ? 'green' : 'pink'} scale={1.25} />
        <Sign x={70 + index * 102} y={214} ok={Boolean(ok)} />
      </g>
    ))}
  </>
)

// ---- part 4: every tool has a reason ----

export const ReasonNextToTool = () => (
  <>
    {[['book', 'SQLite'], ['ask', 'AI API'], ['pages', 'HTML, JS']].map(([need, tool], index) => (
      <g key={tool}>
        <Note x={82} y={74 + index * 74} lines={[need]} color="yellow" scale={1.15} />
        <Arrow from={[134, 52 + index * 74]} to={[172, 52 + index * 74]} />
        <Note x={246} y={74 + index * 74} lines={[tool]} color="teal" scale={1.15} />
      </g>
    ))}
  </>
)
export const OneFile = () => (
  <>
    <Note x={170} y={120} lines={['doorman.db']} color="green" scale={1.6} />
    <Words x={170} y={176} size={22}>1 file, 1 house</Words>
  </>
)
export const SmallMenu = () => <List name="the whole menu" color="green" y={8} lines={['black tea', 'mint tea', 'saffron tea', 'apple cake', 'pakhlava', 'quince jam']} />
export const ShinyThings = () => (
  <>
    <Note x={170} y={156} lines={['5 services', '3 databases']} color="pink" scale={1.5} />
    <Words x={170} y={206} size={24}>why?</Words>
  </>
)
