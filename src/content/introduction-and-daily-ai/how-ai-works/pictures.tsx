import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const table = 236

function Words({ x, y, size = 18, children }: { x: number; y: number; size?: number; children: string }) {
  return (
    <text x={x} y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: size }}>
      {children}
    </text>
  )
}

// ---- the opening scene ----

// The answer noxud made up. In the end it gets its ✗.
export const AnswerProps = ({ shot }: { shot: number }) => (
  <>
    {shot === 0 ? <TeaGlass x={-20} y={494} scale={0.9} /> : <Note x={-14} y={494} scale={0.8} lines={['404: 1704']} color="yellow" />}
    {shot === 4 && <Sign x={62} y={496} scale={0.8} ok={false} />}
  </>
)

// ---- part 1: boxes inside boxes ----

const boxNames = ['AI', 'machine learning', 'deep learning', 'generative AI', 'LLM']

// Every box is inside the one before it. The yellow one is the one in question.
function Boxes({ chosen }: { chosen?: string }) {
  return (
    <>
      {boxNames.map((name, index) => (
        <g key={name}>
          <path
            className="scenery-line"
            d={`M${8 + index * 14} ${8 + index * 34} h${324 - index * 28} v${226 - index * 42} h${-(324 - index * 28)} Z`}
            fill={name === chosen ? thingColors.yellow : '#fff8e7'}
          />
          <Words x={170} y={32 + index * 34}>{name}</Words>
        </g>
      ))}
    </>
  )
}

export const PlainProgram = () => (
  <>
    <Note x={120} y={110} lines={['hour >= 22 ?']} color="teal" />
    <Arrow from={[120, 120]} to={[120, 176]} />
    <Note x={120} y={table} lines={['closed']} />
    <Note x={282} y={table} lines={['no AI']} color="pink" />
  </>
)
export const LearnsFromExamples = () => <Boxes chosen="machine learning" />
export const ManyLayers = () => <Boxes chosen="deep learning" />
export const MakesNewText = () => <Boxes chosen="LLM" />

// ---- part 2: training and asking ----

function Trained({ examples, answer }: { examples: string[]; answer: string }) {
  return (
    <>
      <Note x={78} y={136} lines={examples} />
      <Arrow from={[142, 96]} to={[180, 96]} />
      <Note x={256} y={120} lines={[`tea ${examples.filter((one) => one === 'hot tea').length}`, `milk ${examples.filter((one) => one === 'hot milk').length}`]} color="orange" />
      <Arrow from={[256, 130]} to={[256, 178]} />
      <Note x={256} y={table} lines={[answer]} color="yellow" />
      <Note x={110} y={table} lines={['hot ...?']} color="teal" />
    </>
  )
}

export const TaughtTea = () => <Trained examples={['hot tea', 'hot tea', 'hot milk']} answer="tea" />
export const TaughtMilk = () => <Trained examples={['hot milk', 'hot milk', 'hot tea']} answer="milk" />
export const AskedThreeTimes = () => (
  <>
    <Note x={170} y={90} lines={['tea 2', 'milk 1']} color="orange" />
    {[60, 170, 280].map((x) => (
      <g key={x}>
        <Arrow from={[170, 100]} to={[x, 172]} />
        <Note x={x} y={table} lines={['tea']} color="yellow" />
      </g>
    ))}
  </>
)

// ---- part 3: word after word ----

function Chain({ words, first }: { words: string[]; first: number }) {
  return (
    <>
      {words.map((word, index) => (
        <Note
          key={word}
          x={index % 2 === 0 ? 90 : 240}
          y={index < 2 ? 100 : 210}
          lines={[word]}
          color={index < first ? 'teal' : 'yellow'}
        />
      ))}
      <Arrow from={[140, 80]} to={[186, 80]} />
      {words.length > 2 && (
        <>
          <Arrow from={[224, 110]} to={[118, 158]} />
          <Arrow from={[140, 190]} to={[190, 190]} />
        </>
      )}
    </>
  )
}

export const OneWord = () => <Chain words={['hot', 'tea']} first={1} />
export const FourWords = () => <Chain words={['samo', 'makes', 'hot', 'tea']} first={1} />
export const OtherStart = () => <Chain words={['noxud', 'eats', 'sweet', 'cake']} first={1} />

// ---- part 4: made up ----

export const MixedUp = () => (
  <>
    <Note x={130} y={70} lines={['samo makes tea']} />
    <Note x={130} y={136} lines={['noxud makes noise']} />
    <Note x={130} y={table} lines={['noxud makes tea']} color="pink" />
    <Arrow from={[130, 146]} to={[130, 184]} />
    <Sign x={290} y={table} ok={false} />
  </>
)

export const NeverSeen = () => (
  <>
    <Note x={110} y={100} lines={['coffee ...?']} color="teal" />
    <Arrow from={[110, 110]} to={[110, 178]} />
    <Note x={110} y={table} lines={['tea!']} color="pink" />
    <TeaGlass x={250} y={table} scale={1.2} />
  </>
)

export const CheckedIt = () => (
  <>
    <Note x={90} y={110} lines={['AI: 3.5']} color="pink" />
    <Note x={250} y={110} lines={['C#: 3']} color="teal" />
    <Sign x={90} y={table} ok={false} />
    <Sign x={250} y={table} ok />
  </>
)

// ---- part 5: the model and the tool around it ----

function ToolBox({ name, inside, color }: { name: string; inside: string[]; color: ThingColor }) {
  return (
    <>
      <path className="scenery-line" d="M10 20 h320 v214 h-320 Z" fill={thingColors[color]} />
      <Words x={170} y={48} size={20}>{name}</Words>
      <Note x={90} y={160} lines={['model']} color="yellow" scale={1.2} />
      {inside.map((one, index) => (
        <Note key={one} x={238} y={118 + index * 50} lines={[one]} scale={0.95} />
      ))}
    </>
  )
}

export const OnlyModel = () => (
  <>
    <Note x={42} y={140} lines={['text']} color="teal" />
    <Arrow from={[82, 120]} to={[112, 120]} />
    <Note x={170} y={146} lines={['model']} color="yellow" scale={1.2} />
    <Arrow from={[224, 120]} to={[250, 120]} />
    <Note x={296} y={140} lines={['text']} color="teal" />
  </>
)
export const ChatApp = () => <ToolBox name="chat app" color="teal" inside={['messages', 'web search']} />
export const CodeTool = () => <ToolBox name="coding tool" color="pink" inside={['files', 'terminal', 'your “ok”']} />
export const SwapModel = () => (
  <>
    <path className="scenery-line" d="M10 20 h210 v214 h-210 Z" fill={thingColors.pink} />
    <Words x={115} y={48} size={20}>coding tool</Words>
    <path className="scenery-line" d="M60 100 h110 v70 h-110 Z" fill="#fff" strokeDasharray="10 8" />
    <Words x={115} y={142} size={22}>?</Words>
    <Note x={286} y={100} lines={['model A']} color="yellow" />
    <Note x={286} y={210} lines={['model B']} color="orange" />
    <Arrow from={[236, 84]} to={[180, 118]} />
    <Arrow from={[236, 188]} to={[180, 156]} />
  </>
)

// ---- part 6: what stays at home ----

export const PastedPassword = () => (
  <>
    <Note x={142} y={130} lines={['user: samo', 'password: steam-7431']} color="pink" />
    <Sign x={130} y={table} ok={false} />
  </>
)

export const PastedGuest = () => (
  <>
    <Note x={130} y={150} lines={['lale', '000-00-00', 'owes 12']} color="pink" />
    <Sign x={130} y={table} ok={false} />
  </>
)

export const CleanedUp = () => (
  <>
    <Note x={140} y={150} lines={['user: USER', 'password: PASSWORD', 'error: access denied']} color="teal" />
    <Sign x={140} y={table} ok />
  </>
)
