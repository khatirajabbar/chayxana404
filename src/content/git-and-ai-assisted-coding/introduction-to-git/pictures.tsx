import type { ReactNode } from 'react'
import { useLocale } from '../../../locale'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'

const table = 236

function Words({ x, y, size = 18, middle = true, children }: { x: number; y: number; size?: number; middle?: boolean; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={middle ? 'middle' : 'start'} className="scenery-text" style={{ fontSize: size, whiteSpace: 'pre' }}>
      {children}
    </text>
  )
}

// The one word in the pictures that is not a word of Git.
function useFolderWord() {
  const { locale } = useLocale()
  return locale === 'az' ? 'qovluq' : 'folder'
}

// A sheet of paper with a folded corner. x is its middle and y its top.
function Sheet({ x, y, lines, color = 'cream', width }: { x: number; y: number; lines: string[]; color?: ThingColor; width?: number }) {
  const wide = width ?? Math.max(...lines.map((line) => line.length)) * 10.3 + 18
  const height = lines.length * 23 + 16
  return (
    <g transform={`translate(${x - wide / 2} ${y})`}>
      <path className="scenery-line" d={`M0 0 H${wide - 12} L${wide} 12 V${height} H0 Z`} fill={thingColors[color]} />
      {lines.map((line, index) => (
        <Words key={index} x={wide / 2} y={25 + index * 23} size={17}>{line}</Words>
      ))}
    </g>
  )
}

// ---- the opening scene: noxud eats one menu after the other ----

export function EatenProps({ shot }: { shot: number }) {
  // How many of the three menus are left in every shot.
  const left = [3, 2, 2, 0, 0][shot]
  return (
    <>
      {['1', '2', '3'].slice(3 - left).map((name) => (
        <Note key={name} x={-44 + Number(name) * 42} y={490} lines={[name]} color={name === '1' ? 'cream' : 'yellow'} scale={0.95} />
      ))}
      {/* Crumbs of paper. */}
      {left < 3 && <path d="M-18 490 l11 -13 l8 13 Z M4 490 l7 -9 l10 7 Z" fill="#fff" stroke="var(--ink)" strokeWidth="2" />}
      {left === 0 && <path d="M32 490 l9 -12 l10 12 Z M58 488 l12 -9 l5 11 Z M84 490 l8 -13 l9 13 Z" fill="#ffc928" stroke="var(--ink)" strokeWidth="2" />}
    </>
  )
}

// ---- part 1: a folder, with and without a history ----

export const TooManyCopies = () => (
  <>
    {['menu.txt', 'menu-final.txt', 'menu-final-2.txt', 'menu-really-final.txt'].map((name, index) => (
      <Sheet key={name} x={150 + index * 12} y={24 + index * 52} lines={[name]} color={index % 2 ? 'yellow' : 'cream'} />
    ))}
  </>
)

function Folder({ children }: { children?: ReactNode }) {
  return (
    <>
      <path className="scenery-line" d="M30 236 V70 q0 -8 8 -8 h100 l16 22 h142 q8 0 8 8 V236 Z" fill="var(--yellow)" />
      <Words x={88} y={84}>tea-house</Words>
      {children}
    </>
  )
}

export const WithHistory = () => (
  <Folder>
    <Sheet x={110} y={140} lines={['menu.txt']} />
    <Sheet x={230} y={140} lines={['.git']} color="teal" width={78} />
  </Folder>
)

export const NoHistory = () => (
  <Folder>
    <Sheet x={110} y={140} lines={['menu.txt']} />
    <Sign x={230} y={206} ok={false} scale={1.2} />
  </Folder>
)

// ---- the three places: the folder, the staging area and the last commit ----

const columns = [57, 170, 283]
type Card = { lines: string[]; color?: ThingColor } | null

function Places({ cards, top = 56, last = 'commit', children }: { cards: Card[]; top?: number; last?: string; children?: ReactNode }) {
  const names = [useFolderWord(), 'staging', last]
  return (
    <>
      {columns.map((x, index) => {
        const card = cards[index]
        return (
          <g key={x}>
            <path className="scenery-line" d={`M${x - 51} ${top} H${x + 51} V200 H${x - 51} Z`} fill={['var(--wood-light)', '#d9cbe6', '#cfe5c6'][index]} />
            <Words x={x} y={225}>{names[index]}</Words>
            {card && <Sheet x={x} y={(top + 200) / 2 - (card.lines.length * 23 + 16) / 2} lines={card.lines} color={card.color} width={96} />}
          </g>
        )
      })}
      {children}
    </>
  )
}

const menu: Card = { lines: ['menu.txt'], color: 'yellow' }

// ---- part 2: add and commit ----

export const OnlyInFolder = () => <Places cards={[menu, null, null]} />
export const InStaging = () => (
  <Places cards={[menu, menu, null]}>
    <Arrow from={[70, 38]} to={[158, 38]} />
    <Words x={114} y={24}>add</Words>
  </Places>
)
export const InCommit = () => (
  <Places cards={[menu, menu, menu]}>
    <Arrow from={[182, 38]} to={[270, 38]} />
    <Words x={226} y={24}>commit</Words>
  </Places>
)
// The new line is only in the folder, so there is nothing to commit.
export const ForgottenAdd = () => (
  <Places cards={[{ lines: ['tea 2', 'cake 5', 'coffee 4'], color: 'yellow' }, { lines: ['tea 2', 'cake 5'] }, { lines: ['tea 2', 'cake 5'] }]}>
    <Arrow from={[182, 38]} to={[270, 38]} />
    <Sign x={226} y={52} ok={false} scale={0.8} />
  </Places>
)

// ---- part 3: log and diff ----

export const TwoCommits = () => (
  <>
    <path className="scenery-line" d="M34 92 V178" />
    {[['c31a688', 'add coffee'], ['cb6fcff', 'add the menu']].map(([id, message], index) => (
      <g key={id}>
        <circle className="scenery-line" cx="34" cy={88 + index * 92} r="15" fill={index === 0 ? thingColors.yellow : thingColors.teal} />
        <Sheet x={196} y={57 + index * 92} lines={[id, message]} color={index === 0 ? 'yellow' : 'cream'} width={240} />
      </g>
    ))}
  </>
)

export const ChangedLine = () => (
  <g>
    {[['-tea 2', '#f7b9ab'], ['+tea 3', '#b9dfab'], [' cake 5', '#fff']].map(([line, color], index) => (
      <g key={line}>
        <path className="scenery-line" d={`M60 ${74 + index * 50} H280 v50 H60 Z`} fill={color} />
        <Words x={84} y={107 + index * 50} size={24} middle={false}>{line}</Words>
      </g>
    ))}
  </g>
)

const tea2: Card = { lines: ['tea 2'] }
const tea3: Card = { lines: ['tea 3'], color: 'yellow' }

// Each diff compares two neighbours.
function Compared({ first, name, ok }: { first: 0 | 1; name: string; ok: boolean }) {
  const middle = (columns[first] + columns[first + 1]) / 2
  return (
    <Places cards={[tea3, tea3, tea2]} top={84}>
      <Words x={middle} y={24} size={20}>{name}</Words>
      <path className="scenery-line" d={`M${columns[first]} 74 V46 H${columns[first + 1]} V74`} fill="none" />
      <circle className="scenery-line" cx={middle} cy="46" r="13" fill={ok ? '#f08a75' : '#9ed08d'} />
      <Words x={middle} y={52}>{ok ? '≠' : '='}</Words>
    </Places>
  )
}
export const NothingBetween = () => <Compared first={0} name="git diff" ok={false} />
export const StagedDifference = () => <Compared first={1} name="--staged" ok />

// ---- part 4: restore ----

function BackToFolder({ old }: { old?: string }) {
  return (
    <Places cards={[{ lines: ['tea 2', 'cake 5'], color: 'yellow' }, { lines: ['tea 2', 'cake 5'] }, { lines: ['tea 2', 'cake 5'] }]} top={76}>
      <Arrow from={[166, 58]} to={[102, 58]} />
      <g opacity="0.65">
        <Words x={48} y={56}>{old ?? 'menu'}</Words>
        <path className="scenery-line" d="M10 58 L86 42" />
      </g>
    </Places>
  )
}
export const EatenAndBack = () => <BackToFolder />
export const WrongPrice = () => <BackToFolder old="tea 200" />
export const OutOfStaging = () => (
  <Places cards={[{ lines: ['tea 3', 'cake 5'], color: 'yellow' }, { lines: ['tea 2', 'cake 5'] }, { lines: ['tea 2', 'cake 5'] }]} top={76}>
    <Arrow from={[272, 58]} to={[182, 58]} />
  </Places>
)
export const OlderCommit = () => (
  <Places
    top={76}
    last="cb6fcff"
    cards={[{ lines: ['tea 2', 'cake 5'], color: 'yellow' }, { lines: ['tea 2', 'cake 5', 'coffee 4'] }, { lines: ['tea 2', 'cake 5'] }]}
  >
    <path className="scenery-line" d="M283 66 V40 H57 V62" fill="none" />
    <path className="scenery-line" d="M48 52 L57 65 L66 52" fill="none" />
  </Places>
)

// ---- part 5: .gitignore ----

export const SecretSeen = () => (
  <>
    <Sheet x={170} y={70} lines={['passwords.txt']} color="pink" />
    <Words x={170} y={164} size={24}>?? passwords.txt</Words>
    <Sign x={170} y={table} ok={false} />
  </>
)
export const SecretHidden = () => (
  <>
    <Sheet x={170} y={40} lines={['.gitignore']} color="teal" width={170} />
    <Arrow from={[170, 86]} to={[170, 116]} />
    <g opacity="0.45">
      <Sheet x={170} y={124} lines={['passwords.txt']} />
    </g>
    <Sign x={170} y={table} ok />
  </>
)
export const SecretInside = () => (
  <>
    <Sheet x={170} y={40} lines={['.gitignore']} color="teal" width={170} />
    <path className="scenery-line" d="M70 108 H270 V200 H70 Z" fill="#cfe5c6" />
    <Sheet x={170} y={130} lines={['passwords.txt']} color="pink" />
    <Words x={170} y={225}>commit</Words>
    <Sign x={305} y={182} ok={false} />
  </>
)
export const SecretLetGo = () => (
  <>
    <path className="scenery-line" d="M16 60 H156 V200 H16 Z" fill="var(--wood-light)" />
    <path className="scenery-line" d="M184 60 H324 V200 H184 Z" fill="#d9cbe6" />
    <Sheet x={86} y={110} lines={['passwords']} color="yellow" width={118} />
    <g opacity="0.45">
      <Sheet x={254} y={110} lines={['passwords']} width={118} />
    </g>
    <path className="scenery-line" d="M204 150 L304 108" />
    <Words x={86} y={225}>{useFolderWord()}</Words>
    <Words x={254} y={225}>staging</Words>
  </>
)

// ---- part 6: my computer and the remote ----

type Dot = ThingColor

function TwoPlaces({ mine, shared, to, refused = false }: { mine: Dot[]; shared: Dot[]; to: 'remote' | 'me'; refused?: boolean }) {
  const dots = (list: Dot[], x: number, bottom: number) =>
    list.map((color, index) => (
      <circle key={index} className="scenery-line" cx={x} cy={bottom - index * 32} r="11" fill={thingColors[color]} />
    ))
  return (
    <>
      <path className="scenery-line" d="M20 70 H126 V182 H20 Z M8 182 H138 L130 200 H16 Z" fill="#fff" />
      <path className="scenery-line" d="M226 196 q-26 -4 -22 -34 q-2 -24 20 -28 q0 -52 46 -50 q38 2 40 44 q24 6 22 34 q-2 32 -30 34 Z" fill="#cfe8f2" />
      {dots(mine, 73, 164)}
      {dots(shared, 268, 178)}
      <Words x={73} y={227}>{useFolderWord()}</Words>
      <Words x={268} y={227}>origin</Words>
      {to === 'remote' ? <Arrow from={[144, 122]} to={[194, 122]} /> : <Arrow from={[194, 122]} to={[144, 122]} />}
      {refused && <Sign x={169} y={96} ok={false} scale={0.9} />}
    </>
  )
}
export const Cloned = () => <TwoPlaces mine={['teal']} shared={['teal']} to="me" />
export const Pushed = () => <TwoPlaces mine={['teal', 'yellow']} shared={['teal', 'yellow']} to="remote" />
export const Pulled = () => <TwoPlaces mine={['teal', 'pink']} shared={['teal', 'pink']} to="me" />
export const Refused = () => <TwoPlaces mine={['teal', 'yellow']} shared={['teal', 'pink']} to="remote" refused />
