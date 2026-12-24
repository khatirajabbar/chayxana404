import type { ReactNode } from 'react'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

type WordsProps = { x: number; y: number; size?: number; middle?: boolean; faded?: boolean; children: ReactNode }

function Words({ x, y, size = 18, middle = true, faded = false, children }: WordsProps) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={middle ? 'middle' : 'start'}
      className="scenery-text"
      opacity={faded ? 0.5 : 1}
      style={{ fontSize: size, whiteSpace: 'pre' }}
    >
      {children}
    </text>
  )
}

// A sheet of paper, a window or a screen. x and y are its top left corner.
type BoxProps = { x: number; y: number; width: number; height: number; color?: string }
const Box = ({ x, y, width, height, color = '#fff' }: BoxProps) => (
  <path className="scenery-line" d={`M${x} ${y} h${width} v${height} h${-width} Z`} fill={color} />
)

function Key({ x, y, scale = 1, color = 'yellow' }: { x: number; y: number; scale?: number; color?: ThingColor }) {
  return (
    <g className="scenery-line" transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M8 -6 H52 V6 H46 V16 H36 V6 H8 Z" fill={thingColors[color]} />
      <circle cx="-6" cy="0" r="18" fill={thingColors[color]} />
      <circle cx="-6" cy="0" r="6" fill="#fff" />
    </g>
  )
}

// ---- the opening scene: four letters, and later four keys ----

const letterColors: ThingColor[] = ['teal', 'pink', 'green', 'orange']

export const HelperProps = ({ shot }: { shot: number }) => (
  <>
    {letterColors.map((color, index) => (
      <g key={color}>
        <Note x={-66 + index * 44} y={492} scale={0.8} lines={[String(index + 1)]} color={color} />
        {shot >= 3 && <Key x={-70 + index * 44} y={452} scale={0.45} />}
      </g>
    ))}
  </>
)

// ---- part 1: four places to sit ----

export const CompletionHints = () => (
  <>
    <Box x={20} y={60} width={250} height={100} />
    <Words x={38} y={118} size={22} middle={false}>int tea =</Words>
    <path className="scenery-line" d="M164 96 V124" />
    <Words x={174} y={118} size={22} middle={false} faded>3;</Words>
    <Note x={236} y={220} lines={['Tab']} color="yellow" scale={1.1} />
    <Arrow from={[212, 172]} to={[196, 134]} />
  </>
)

export const ChatAnswers = () => (
  <>
    <path className="scenery-line" d="M20 34 H140 V84 H64 L46 102 V84 H20 Z" fill={thingColors.yellow} />
    <Words x={80} y={66} size={20}>tea?</Words>
    <path className="scenery-line" d="M110 116 H300 V166 H278 V184 L258 166 H110 Z" fill="#fff" />
    <Words x={205} y={148} size={20}>Menu.cs: 3</Words>
  </>
)

// Three things an agent does by itself, one after the other, round and round.
const Steps = () => (
  <>
    <Note x={72} y={96} lines={['read']} color="teal" />
    <Note x={208} y={96} lines={['change']} color="yellow" />
    <Note x={140} y={196} lines={['test']} color="green" />
    <Arrow from={[116, 76]} to={[154, 76]} />
    <Arrow from={[204, 104]} to={[176, 146]} />
    <Arrow from={[104, 148]} to={[76, 106]} />
  </>
)

export const AgentAtHome = () => (
  <>
    <Box x={14} y={30} width={262} height={180} color="#fff8e7" />
    <path className="scenery-line" d="M4 212 H286 L274 232 H16 Z" fill="var(--wood-light)" />
    <Steps />
  </>
)

export const AgentInCloud = () => (
  <>
    <path
      className="scenery-line"
      d="M130 126 q-38 -2 -34 -40 q0 -34 36 -36 q14 -40 62 -36 q40 -8 58 32 q42 -2 44 36 q0 42 -42 44 Z"
      fill="#cfe8f2"
    />
    <Words x={196} y={62}>project</Words>
    <Words x={196} y={92}>+ agent</Words>
    <Arrow from={[150, 138]} to={[106, 176]} />
    <Note x={56} y={222} lines={['branch']} color="green" />
    <Words x={214} y={190}>pull request</Words>
  </>
)

// ---- part 2: four files on the desk ----

const Terminal = ({ command }: { command: string }) => (
  <>
    <Box x={20} y={64} width={270} height={150} color="#3a2a35" />
    <text x="40" y="112" className="scenery-text" style={{ fontSize: 24, fill: '#fff8e7' }}>{'> ' + command}</text>
    <path d="M40 142 H200 M40 168 H160" stroke="#fff8e7" strokeWidth="5" strokeLinecap="round" strokeDasharray="14 10" />
  </>
)

export const ClaudeCodeFile = () => (
  <>
    <Words x={155} y={44} size={22}>Claude Code</Words>
    <Terminal command="claude" />
  </>
)

// An editor: the files on the left, the code on the right.
const Editor = ({ children }: { children: ReactNode }) => (
  <>
    <Box x={20} y={64} width={270} height={150} />
    <path className="scenery-line" d="M20 64 H86 V214 H20 Z" fill="#cfe5c6" />
    <path className="scenery-line" d="M36 88 H68 M36 110 H68 M36 132 H60" fill="none" />
    {children}
  </>
)

export const CopilotFile = () => (
  <>
    <Words x={155} y={44} size={22}>GitHub Copilot</Words>
    <Editor>
      <Words x={102} y={102} middle={false}>coffee</Words>
      <Words x={178} y={102} middle={false} faded>= 4;</Words>
      <Note x={190} y={194} lines={['pull request']} color="green" />
    </Editor>
  </>
)

export const CursorFile = () => (
  <>
    <Words x={92} y={44} size={22} faded>Cursor</Words>
    <path className="scenery-line" d="M46 37 H138" />
    <Words x={222} y={44} size={22}>Grok Build</Words>
    <Editor>
      <path className="scenery-line" d="M104 96 H250 M104 122 H220 M104 148 H250 M104 174 H190" fill="none" strokeDasharray="16 10" />
    </Editor>
  </>
)

export const AntigravityFile = () => (
  <>
    <Words x={155} y={44} size={22}>Antigravity</Words>
    <Box x={20} y={64} width={270} height={150} />
    {(['teal', 'yellow', 'pink'] as const).map((color, index) => (
      <g key={color}>
        <path className="scenery-line" d={`M38 ${78 + index * 44} h234 v34 h-234 Z`} fill={thingColors[color]} />
        <Words x={54} y={101 + index * 44} middle={false}>{`agent ${index + 1}`}</Words>
      </g>
    ))}
  </>
)

// ---- part 3: from the job to the kind ----

function JobToKind({ job, kind, color }: { job: string; kind: string; color: ThingColor }) {
  return (
    <>
      <Note x={155} y={92} lines={[job]} scale={1.3} />
      <Arrow from={[155, 102]} to={[155, 150]} />
      <Note x={155} y={216} lines={[kind]} color={color} scale={1.3} />
    </>
  )
}

export const OneLine = () => <JobToKind job="1 line" kind="completion" color="yellow" />
export const OneQuestion = () => <JobToKind job="why 5?" kind="chat" color="teal" />
export const ManyFiles = () => <JobToKind job="6 files + tests" kind="agent" color="green" />

export const TwoTries = () => (
  <>
    <path className="scenery-line" d="M30 136 H70 Q90 136 100 106 Q108 80 130 80 H156 M70 136 Q90 136 100 166 Q108 192 130 192 H156" fill="none" />
    <circle className="scenery-line" cx="34" cy="136" r="14" fill={thingColors.cream} />
    <Note x={214} y={102} lines={['try-a']} color="teal" scale={1.2} />
    <Note x={214} y={214} lines={['try-b']} color="pink" scale={1.2} />
    <Words x={214} y={145} size={22}>≠ ?</Words>
  </>
)

// ---- part 4: what hangs on the wall ----

function Wall({ lines, ok }: { lines: string[]; ok?: boolean }) {
  return (
    <>
      <Box x={24} y={36} width={226} height={190} color="#fff8e7" />
      <circle className="scenery-line" cx="137" cy="36" r="9" fill={thingColors.red} />
      <Words x={137} y={74} size={20}>AGENTS.md</Words>
      {lines.map((line, index) => (
        <Words key={line} x={42} y={112 + index * 34} middle={false}>{line}</Words>
      ))}
      {ok !== undefined && <Sign x={262} y={234} ok={ok} />}
    </>
  )
}

export const EmptyWall = () => (
  <>
    <path className="scenery-line" d="M24 36 h226 v190 h-226 Z" fill="none" strokeDasharray="12 12" />
    <circle className="scenery-line" cx="137" cy="36" r="9" fill={thingColors.red} />
    <Words x={137} y={148} size={40}>?</Words>
  </>
)
export const UsefulNote = () => <Wall lines={['dotnet run', 'dotnet test', 'Menu.cs: prices']} ok />
export const VagueNote = () => <Wall lines={['good code', 'be careful']} ok={false} />
export const SecretOnWall = () => (
  <>
    <Wall lines={['dotnet run', 'password: ...']} ok={false} />
    <Key x={112} y={194} />
  </>
)

// ---- part 5: doors, and who may open them ----

function Door({ request, answer, color }: { request: string; answer: string; color: ThingColor }) {
  return (
    <>
      <Words x={155} y={36} size={20}>{request}</Words>
      <path className="scenery-line" d="M96 234 V58 H214 V234 Z" fill={answer === 'allow' ? '#3a2a35' : thingColors[color]} />
      {answer === 'allow' ? (
        <path className="scenery-line" d="M96 58 L48 78 V240 L96 234 Z" fill={thingColors[color]} />
      ) : (
        <circle className="scenery-line" cx="196" cy="160" r="7" fill={thingColors.yellow} />
      )}
      <Note x={155} y={132} lines={[answer]} color="cream" scale={1.1} />
    </>
  )
}

export const OpenDoor = () => <Door request="dotnet test" answer="allow" color="green" />
export const AsksFirst = () => <Door request="git push" answer="ask" color="orange" />
export const ClosedDoor = () => <Door request=".env" answer="deny" color="red" />

// Three yes in a row, and the last one deletes something.
export const SomeDoors = () => (
  <>
    {['dotnet test', 'Menu.cs', 'rm -r orders'].map((request, index) => (
      <g key={request}>
        <Note x={112} y={76 + index * 70} lines={[request]} color={index === 2 ? 'pink' : 'cream'} scale={1.1} />
        <Note x={250} y={76 + index * 70} lines={['yes']} color="green" scale={1.1} />
      </g>
    ))}
  </>
)

// ---- part 6: did the arrow hit the target, or did the target move? ----

export const OneFile = () => (
  <>
    <Note x={116} y={104} lines={['Discount.cs']} color="yellow" scale={1.3} />
    <g opacity="0.5">
      <Note x={116} y={196} lines={['BillTest.cs']} scale={1.3} />
    </g>
    <Words x={266} y={88} size={22}>-1 +1</Words>
    <Words x={266} y={180} size={22}>0</Words>
  </>
)

const Target = ({ x, y }: { x: number; y: number }) => (
  <g className="scenery-line">
    <circle cx={x} cy={y} r="52" fill={thingColors.red} />
    <circle cx={x} cy={y} r="34" fill="#fff" />
    <circle cx={x} cy={y} r="15" fill={thingColors.red} />
  </g>
)

export const RightTarget = () => (
  <>
    <Target x={214} y={106} />
    <Arrow from={[40, 106]} to={[210, 106]} />
    <Words x={214} y={196} size={20}>9 == 9</Words>
  </>
)
export const MovedTarget = () => (
  <>
    <circle className="scenery-line" cx="214" cy="76" r="50" fill="none" strokeDasharray="10 12" />
    <Words x={214} y={82} size={22}>9</Words>
    <Target x={130} y={154} />
    <Arrow from={[10, 154]} to={[126, 154]} />
    <path className="scenery-line" d="M262 118 Q264 158 206 162 M220 150 L204 162 L220 174" fill="none" />
    <Words x={130} y={232} size={20}>10 == 10</Words>
  </>
)
