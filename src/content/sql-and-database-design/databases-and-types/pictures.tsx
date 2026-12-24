import type { ReactNode } from 'react'
import { Arrow, Crate, Jar, Note, Sign } from '../../../scenery/props'
import type { ThingColor } from '../../../scenery/Thing'
import { TableCard } from '../../../scenery/TableCard'

// ---- the opening scene: three notebooks, three different debts, and one of them gets eaten ----

export function NotebookProps({ shot }: { shot: number }) {
  return ['2', '5', '7?'].map((debt, index) =>
    shot >= 3 && index === 0 ? null : <Note key={debt} x={-54 + index * 54} y={493} lines={[debt]} color={index === 1 ? 'pink' : 'cream'} />,
  )
}

// ---- part 1: a file, or a database ----

export const LoosePage = () => (
  <>
    <Note x={160} y={150} lines={['kamran, tea, 2', 'dolma, cocoa, one', 'kamrn, tea, 1']} />
    <Sign x={160} y={214} ok={false} />
  </>
)
export const LastSaveWins = () => (
  <>
    <Note x={82} y={70} lines={['+ lale: jam']} color="yellow" />
    <Note x={254} y={70} lines={['+ nergiz: tea']} color="teal" />
    <Arrow from={[82, 80]} to={[140, 132]} />
    <Arrow from={[254, 80]} to={[200, 132]} />
    <Note x={170} y={208} lines={['orders.txt', '+ nergiz: tea']} />
  </>
)
export const CheckedAtTheDoor = () => (
  <>
    <Note x={52} y={112} lines={["'one'"]} color="pink" />
    <Arrow from={[92, 92]} to={[122, 92]} />
    <Sign x={152} y={118} ok={false} />
    <TableCard x={262} y={36} name="orders" columns={['id', 'glasses']} rows={[['1', '2'], ['2', '1'], ['3', '1']]} markedColumn="glasses" />
  </>
)

// ---- part 2: tables that are matched by a number ----

const guests = [['1', 'kamran'], ['2', 'dolma'], ['3', 'nergiz']]
const guestOrders = [['1', '1'], ['2', '2'], ['3', '1']]
export const GuestTable = () => (
  <TableCard x={170} y={40} name="guests" columns={['id', 'name', 'phone']} rows={[['1', 'kamran', '050 111'], ['2', 'dolma', '055 222'], ['3', 'nergiz', '070 333']]} markedRow={0} />
)
export const MatchedByNumber = () => (
  <>
    <TableCard x={78} y={42} name="orders" columns={['id', 'guest_id']} rows={guestOrders} color="orange" markedRow={0} />
    <Arrow from={[150, 114]} to={[198, 114]} />
    <TableCard x={262} y={42} name="guests" columns={['id', 'name']} rows={guests} markedRow={0} />
  </>
)
export const OneQuestion = () => (
  <>
    <TableCard x={90} y={36} name="drinks" columns={['name', 'price']} rows={[['tea', '2.00'], ['coffee', '4.50'], ['cocoa', '3.50']]} markedRow={1} />
    <Note x={262} y={90} lines={['price > 4']} color="teal" />
    <Arrow from={[262, 100]} to={[262, 134]} />
    <Note x={262} y={184} lines={['coffee 4.50']} color="green" />
  </>
)
export const TwoTruths = () => (
  <>
    <TableCard x={170} y={18} name="notebook" columns={['guest', 'phone', 'drink']} rows={[['kamran', '050 111', 'tea'], ['dolma', '055 222', 'cocoa'], ['kamran', '050 999', 'coffee']]} color="orange" markedColumn="phone" markColor="pink" />
    <text x="170" y="222" textAnchor="middle" className="scenery-text" style={{ fontSize: 30 }}>?</text>
  </>
)

// ---- part 3: a database in one file ----

const file = (x: number, y: number, name: string) => (
  <>
    <path className="scenery-line" d={`M${x - 76} ${y} v-92 h118 l34 30 v62 Z M${x + 42} ${y - 92} v30 h34`} fill="#fff8e7" />
    <text x={x} y={y - 26} textAnchor="middle" className="scenery-text" style={{ fontSize: 18 }}>{name}</text>
  </>
)
export const AskTheFile = () => (
  <>
    {file(86, 156, 'tea_house.db')}
    <Arrow from={[172, 110]} to={[202, 110]} />
    <Note x={268} y={144} lines={['tea|2.0', 'coffee|4.5']} color="green" />
  </>
)
export const OnlyOneFile = () => file(170, 170, 'tea_house.db')
export const OneWriter = () => (
  <>
    {file(236, 160, 'tea_house.db')}
    <Note x={60} y={62} lines={['write']} color="green" />
    <Note x={56} y={136} lines={['wait']} color="pink" />
    <Note x={56} y={210} lines={['wait']} color="pink" />
    <Arrow from={[96, 50]} to={[152, 92]} />
  </>
)
export const AnythingGoes = () => (
  <TableCard x={170} y={42} name="drinks" columns={['name', 'price REAL']} rows={[['tea', '2.0'], ['coffee', '4.5'], ['cocoa', 'expensive']]} markedRow={2} markColor="pink" />
)

// ---- part 4: four kinds of NoSQL ----

export const TwoDocuments = () => (
  <>
    <Note x={84} y={150} lines={['tea', 'price: 2']} color="yellow" />
    <Note x={244} y={196} lines={['cocoa', 'price: 3.5', 'foam: true', 'with: [..]']} color="orange" />
  </>
)
export const KeyAndValue = () => (
  <>
    <Note x={76} y={150} lines={['basket:7']} color="yellow" />
    <Arrow from={[140, 130]} to={[186, 130]} />
    <Jar x={256} y={190} name="30 min" value="tea, jam" color="teal" />
  </>
)
export const LongRows = () => (
  <>
    {[['1', '92', '94', '95', '97'], ['2', '88', '90'], ['3', '91', '93', '96']].map((cells, row) =>
      cells.map((cell, index) => <Crate key={`${row} ${index}`} x={42 + index * 64} y={76 + row * 72} color={index === 0 ? 'teal' : 'cream'}>{cell}</Crate>),
    )}
  </>
)
const Friend = ({ x, y, name, color }: { x: number; y: number; name: string; color: ThingColor }) => <Note x={x} y={y} lines={[name]} color={color} />
export const WhoKnowsWhom = () => (
  <>
    <Arrow from={[96, 70]} to={[208, 70]} />
    <Arrow from={[70, 94]} to={[128, 152]} />
    <Arrow from={[208, 156]} to={[262, 98]} />
    <Friend x={60} y={92} name="dolma" color="green" />
    <Friend x={260} y={92} name="kamran" color="yellow" />
    <Friend x={168} y={200} name="noxud" color="orange" />
  </>
)

// ---- part 5: choose by the job ----

export const TiedTogether = () => (
  <>
    <TableCard x={60} y={56} name="guests" columns={['id']} rows={[['1'], ['2']]} />
    <TableCard x={170} y={56} name="orders" columns={['id']} rows={[['1'], ['2']]} color="orange" />
    <TableCard x={280} y={56} name="drinks" columns={['id']} rows={[['1'], ['2']]} color="green" />
    <Arrow from={[146, 188]} to={[74, 188]} />
    <Arrow from={[194, 188]} to={[266, 188]} />
  </>
)
const Phone = ({ children }: { children: ReactNode }) => (
  <>
    <path className="scenery-line" d="M70 14 h200 q16 0 16 16 v176 q0 16 -16 16 h-200 q-16 0 -16 -16 v-176 q0 -16 16 -16 Z" fill="#5a93cf" />
    {children}
  </>
)
export const InThePocket = () => <Phone>{file(170, 166, 'tea_house.db')}</Phone>
export const TableWithJson = () => (
  <TableCard x={170} y={62} name="drinks" columns={['name', 'details']} rows={[['tea', '{"lemon": true}'], ['cocoa', '{"foam": true}']]} markedColumn="details" />
)
export const TwoTogether = () => (
  <>
    <TableCard x={88} y={52} name="PostgreSQL" columns={['id', 'guest_id']} rows={[['1', '1'], ['2', '2']]} />
    <Jar x={256} y={170} name="Redis" value="tea, jam" color="red" />
  </>
)
