import { Note, Sign } from '../../../scenery/props'
import { thingColors } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'
import { Bubble, Page, Tag } from '../drawing'

// ---- the opening scene: a very long CV ----

const pages = [['page 1', 'of 23'], ['page 1', 'my birth'], ['page 9', 'breakfast'], ['page 21', 'C#'], ['1 page']]
export const PagesProps = ({ shot }: { shot: number }) => (
  <Note x={60} y={490} scale={0.8} lines={pages[shot]} color={shot === 4 ? 'yellow' : 'cream'} />
)

// ---- part 1: the order of the page ----

const Sections = ({ names, chosen }: { names: string[]; chosen?: string }) => (
  <>
    <Box x={46} y={10} width={256} height={220} fill="#fff8e7" />
    {names.map((name, index) => (
      <g key={name}>
        <Box x={60} y={20 + index * 35} width={228} height={28} fill={name === chosen ? thingColors.yellow : thingColors.cream} />
        <Words x={174} y={40 + index * 35} size={19}>{name}</Words>
      </g>
    ))}
  </>
)
export const PageForBeginner = () => <Sections names={['name, contact', 'summary', 'skills', 'projects', 'education']} chosen="projects" />
export const PageWithJob = () => <Sections names={['name, contact', 'summary', 'work', 'projects', 'skills', 'education']} chosen="work" />
export const TooPrivate = () => <Page name="leave out" color="pink" marks={[false, false, false, false]} lines={['ID number', 'home address', 'age, marriage', 'Word, internet']} />

// ---- part 2: three pieces of a line ----

export const JustDuty = () => (
  <>
    <Page name="one line" color="pink" marks={[false, false, false]} lines={['what i did', 'with what', 'what came out']} />
    <Bubble x={176} y={222} text="responsible for..." color="pink" />
  </>
)
export const TwoPieces = () => <Page name="one line" color="orange" marks={[true, true, false]} lines={['an order API', 'ASP.NET Core', 'what came out?']} />
export const ThreePieces = () => <Page name="one line" color="green" marks={[true, true, true]} lines={['an order API', 'ASP.NET Core', '14 tests, 1 command']} />
export const NoSource = () => (
  <>
    <Tag x={174} y={84} text="+300% faster" color="pink" width={220} />
    <Bubble x={174} y={158} text="measured how?" color="cream" tail="right" />
    <Sign x={174} y={238} ok={false} />
  </>
)

// ---- part 3: the words of the advert, and the words of the CV ----

function Match({ rows }: { rows: [string, boolean][] }) {
  return (
    <>
      <Words x={104} y={34} size={20}>advert</Words>
      <Words x={250} y={34} size={20}>found?</Words>
      {rows.map(([word, found], index) => (
        <g key={word}>
          <Tag x={116} y={88 + index * 60} text={word} color="cream" width={160} />
          <Words x={250} y={78 + index * 60} size={30}>{found ? '✓' : '✗'}</Words>
        </g>
      ))}
    </>
  )
}
export const LettersInside = () => <Match rows={[['C#', true], ['SQL', true], ['Docker', false]]} />
export const ShortName = () => <Match rows={[['C#', true], ['EF Core', true], ['.NET', false]]} />
export const Learning = () => <Match rows={[['C#', true], ['SQL', true], ['Docker', true]]} />
export const CopiedAdvert = () => (
  <>
    <Tag x={174} y={70} text="program: 3 of 3" color="green" width={240} />
    <Bubble x={174} y={146} text="which containers?" color="cream" tail="right" />
    <Bubble x={174} y={212} text="..." color="pink" />
  </>
)

// ---- part 4: what a program reads ----

export const OneColumn = () => <Page name="cv.pdf" color="green" lines={['SKILLS', 'C#, SQL', 'PROJECTS', 'tea-orders']} />
export const TwoColumns = () => (
  <>
    <Page width={136} name="left" color="teal" lines={['SKILLS', 'C#, SQL', 'Git']} />
    <Page x={182} width={136} name="right" color="pink" lines={['PROJECTS', 'tea-orders', '14 tests']} />
    <path className="scenery-line" d="M34 82 H318 M34 116 H318 M34 150 H318" strokeDasharray="8 8" fill="none" />
    <Words x={174} y={206} size={19}>read from left to right</Words>
  </>
)
export const PhotoOfPage = () => (
  <>
    <Box x={80} y={16} width={188} height={150} fill={thingColors.blue} />
    <Words x={174} y={84} size={22}>cv.png</Words>
    <Words x={174} y={120} size={18}>only colours</Words>
    <Tag x={174} y={222} text="letters: 0" color="pink" width={200} />
  </>
)

// ---- part 5: the same person, two adverts ----

export const ForDotNet = () => <Page name="for a .NET job" color="blue" lines={['1. tea-orders', '   API, SQL, tests', '2. menu-helper', '   C#, RAG']} />
export const ForAi = () => <Page name="for an AI job" color="purple" lines={['1. menu-helper', '   RAG, 30 questions', '2. tea-orders', '   API, SQL']} />
export const NotForMe = () => (
  <>
    <Page name="must have" color="orange" marks={[false, false, true]} lines={['8 years', 'leads a team', 'C#']} />
    <Bubble x={174} y={218} text="not yet, and that’s ok" />
  </>
)

// ---- part 6: what the AI added ----

export const AiAdded = () => (
  <>
    <Page name="after the AI" color="pink" marks={[true, false, false]} lines={['tea-orders', '5 years at a bank', 'led 12 people']} />
    <Sign x={284} y={232} ok={false} />
  </>
)
export const AiLimited = () => <Page name="my prompt" color="teal" marks={[true, true, true]} lines={['add no facts', 'mark every change', 'ask me if unsure']} />
export const FactCheck = () => <Page name="line by line" color="green" marks={[true, true, true]} lines={['is it true?', 'can i show it?', 'do i talk like this?']} />
