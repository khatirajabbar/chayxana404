import { Arrow, Note, Sign } from '../../../scenery/props'
import { TableCard } from '../../../scenery/TableCard'
import { drinkRows, phoneRows } from './teaHouse'

// ---- the opening scene: samo reads the whole menu aloud ----

export function LongMenuProps({ shot }: { shot: number }) {
  return shot < 4 ? <Note x={0} y={493} lines={['300 rows']} color={shot >= 2 ? 'pink' : 'cream'} /> : <Note x={0} y={493} lines={['1 row']} color="green" />
}

// ---- a question, and the rows of the menu or the guest list that fit it ----

const menu = ['name', 'price']

type AskedProps = { question: string[]; gone: number[]; kind?: 'drinks' | 'guests' }

function Asked({ question, gone, kind = 'drinks' }: AskedProps) {
  const isMenu = kind === 'drinks'
  return (
    <>
      <TableCard x={170} y={2} name={kind} columns={isMenu ? menu : ['name', 'phone']} rows={isMenu ? drinkRows : phoneRows} goneRows={gone} />
      <Note x={170} y={question.length > 1 ? 244 : 230} lines={question} color="yellow" />
    </>
  )
}

// ---- part 1: SELECT ----

const wholeMenu = drinkRows.map((row, index) => [String(index + 1), ...row])
export const TwoColumns = () => <TableCard x={170} y={34} name="drinks" columns={['id', 'name', 'price']} rows={wholeMenu} goneColumn="id" />
export const EveryColumn = () => <TableCard x={170} y={34} name="drinks" columns={['id', 'name', 'price']} rows={wholeMenu} />
export const TwoGlasses = () => (
  <>
    <TableCard x={96} y={34} name="drinks" columns={menu} rows={drinkRows} />
    <Arrow from={[176, 118]} to={[212, 118]} />
    <TableCard x={272} y={34} name="result" columns={['for_two']} rows={[['4.00'], ['9.00'], ['7.00'], ['6.00']]} color="orange" markedColumn="for_two" markColor="green" />
  </>
)
export const NoSuchColumn = () => (
  <>
    <TableCard x={170} y={2} name="drinks" columns={menu} rows={drinkRows} />
    <Note x={134} y={232} lines={['cost']} color="pink" />
    <Sign x={220} y={234} ok={false} />
  </>
)

// ---- part 2: WHERE ----

export const UnderFour = () => <Asked question={['price < 4']} gone={[1]} />
export const OnlyTea = () => <Asked question={["name = 'tea'"]} gone={[1, 2, 3]} />
export const NotTea = () => <Asked question={["name <> 'tea'"]} gone={[0]} />
export const CapitalTea = () => <Asked question={["name = 'Tea'"]} gone={[0, 1, 2, 3]} />

// ---- part 3: AND, OR and brackets ----

export const BetweenTwo = () => <Asked question={['price > 2', 'AND price < 4']} gone={[0, 1]} />
export const OneOrOther = () => <Asked question={["name = 'tea'", 'OR price > 4']} gone={[2, 3]} />
export const AndFirst = () => (
  <>
    <Note x={82} y={86} lines={["'tea'"]} color="green" />
    <text x="150" y="70" textAnchor="middle" className="scenery-text" style={{ fontSize: 20 }}>OR</text>
    <Note x={246} y={112} lines={["'coffee'", 'AND', 'price > 3']} color="yellow" />
    <TableCard x={170} y={132} name="result" columns={['name']} rows={[['tea'], ['coffee']]} color="orange" />
  </>
)
export const BracketsFirst = () => (
  <>
    <Note x={92} y={112} lines={["'tea'", 'OR', "'coffee'"]} color="yellow" />
    <text x="172" y="70" textAnchor="middle" className="scenery-text" style={{ fontSize: 20 }}>AND</text>
    <Note x={264} y={86} lines={['price > 3']} color="green" />
    <TableCard x={170} y={132} name="result" columns={['name']} rows={[['coffee']]} color="orange" />
  </>
)

// ---- part 4: BETWEEN, IN and LIKE ----

export const FromTwoToThree = () => <Asked question={['BETWEEN 2 AND 3']} gone={[1, 2]} />
export const OnTheList = () => <Asked question={["IN ('tea', 'cocoa')"]} gone={[1, 3]} />
export const StartsWithC = () => <Asked question={["LIKE 'c%'"]} gone={[0, 3]} />
export const CapitalC = () => <Asked question={["LIKE 'C%'"]} gone={[0, 1, 2, 3]} />

// ---- part 5: NULL in WHERE ----

export const EqualsNull = () => <Asked kind="guests" question={['phone = NULL']} gone={[0, 1, 2, 3]} />
export const IsNull = () => <Asked kind="guests" question={['phone IS NULL']} gone={[0, 1, 2]} />
export const NotThatPhone = () => <Asked kind="guests" question={["phone <> '050 111'"]} gone={[0, 3]} />
export const OrMissing = () => <Asked kind="guests" question={["<> '050 111'", 'OR IS NULL']} gone={[0]} />

// ---- part 6: ORDER BY and LIMIT ----

const [tea, coffee, cocoa, sherbet] = drinkRows
export const CheapFirst = () => <TableCard x={170} y={34} name="result" columns={menu} rows={[tea, sherbet, cocoa, coffee]} color="orange" markedColumn="price" />
export const DearFirst = () => <TableCard x={170} y={34} name="result" columns={menu} rows={[coffee, cocoa, sherbet, tea]} color="orange" markedColumn="price" />
export const OnlyTheTop = () => (
  <>
    <TableCard x={170} y={2} name="result" columns={menu} rows={[coffee, cocoa, sherbet, tea]} color="orange" goneRows={[1, 2, 3]} />
    <Note x={170} y={230} lines={['LIMIT 1']} color="yellow" />
  </>
)
export const TwoRules = () => (
  <TableCard x={170} y={34} name="result" columns={['id', 'glasses']} rows={[['4', '3'], ['1', '2'], ['2', '1'], ['3', '1']]} color="orange" markedColumn="glasses" />
)
