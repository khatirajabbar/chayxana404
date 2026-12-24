import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { ObjectCard } from '../../../scenery/ObjectCard'

// ---- the opening scene: a silent witness, and the notebook that knows ----

export function WitnessProps({ shot }: { shot: number }) {
  return (
    <>
      <TeaGlass x={-30} y={493} />
      {shot > 2 && <Note x={42} y={490} scale={0.8} lines={['Sugar 1']} color="yellow" />}
      {shot > 3 && <Note x={130} y={490} scale={0.8} lines={['Sold 12']} color="teal" />}
    </>
  )
}

// ---- part 1: properties ----

// Two doors of a property: one for reading and one for writing.
function Doors({ get, set, value }: { get: string; set?: string; value: string }) {
  return (
    <>
      <ObjectCard x={170} y={78} width={130} title="Tea" has={[`Sugar: ${value}`]} />
      <Note x={48} y={90} lines={set ? ['set', set] : ['set']} color={set ? 'green' : 'pink'} />
      {set ? <Arrow from={[54, 100]} to={[96, 136]} /> : <Sign x={48} y={154} ok={false} />}
      <Note x={292} y={90} lines={['get', get]} color="green" />
      <Arrow from={[242, 136]} to={[284, 102]} />
    </>
  )
}
export const BothDoors = () => <Doors value="2" set="2" get="2" />
export const StartsWithOne = () => <ObjectCard x={170} y={70} width={170} title="Tea" has={['Sugar: 1']} chosen="Sugar: 1" />
export const OnlyReading = () => <Doors value="1" get="1" />
export const WorkedOut = () => (
  <>
    <ObjectCard x={88} y={60} width={148} title="Tea" has={['Sugar: 1', 'Price: 3']} chosen="Price: 3" />
    <ObjectCard x={256} y={60} width={148} title="Tea" has={['Sugar: 3', 'Price: 5']} chosen="Price: 5" />
    <Note x={172} y={222} lines={['Sugar + 2']} color="yellow" />
  </>
)

// ---- part 2: methods ----

const Tea = ({ sugar, does }: { sugar: string; does: string }) => (
  <ObjectCard x={210} y={64} width={190} title="Tea" has={[`Sugar: ${sugar}`]} does={['AddSugar(cubes)', 'MakeSweet()']} chosen={does} />
)
export const TwoMore = () => (
  <>
    <Note x={46} y={170} lines={['2']} color="yellow" />
    <Arrow from={[70, 150]} to={[108, 150]} />
    <Tea sugar="1 → 3" does="AddSugar(cubes)" />
  </>
)
export const AsksItself = () => (
  <>
    <Tea sugar="1 → 6" does="MakeSweet()" />
    <g className="scenery-line" fill="none">
      <path d="M112 188 H62 V152 H98" />
      <path d="M-13 -9 L0 0 L-13 9" transform="translate(104 152)" />
    </g>
    <Note x={34} y={186} lines={['5']} color="yellow" />
  </>
)
export const GivesAnAnswer = () => (
  <>
    <ObjectCard x={110} y={70} width={170} title="Tea" has={['Sugar: 3']} does={['IsSweet()']} chosen="IsSweet()" />
    <Arrow from={[202, 164]} to={[240, 164]} />
    <Note x={290} y={184} lines={['True']} color="green" />
  </>
)
export const LostInside = () => (
  <>
    <ObjectCard x={110} y={70} width={184} title="Tea" has={['Sugar: 1']} does={['AddSugar(cubes)']} chosen="AddSugar(cubes)" />
    <Note x={272} y={134} lines={['sugar', '3']} color="pink" />
    <Sign x={272} y={200} ok={false} />
  </>
)

// ---- part 3: this ----

const GuestCard = ({ x, name, me = false }: { x: number; name: string; me?: boolean }) => (
  <>
    <ObjectCard x={x} y={92} width={150} title="Guest" has={[`name: ${name}`]} chosen={me ? `name: ${name}` : undefined} />
    {me && (
      <>
        <Note x={x} y={52} lines={['this']} color="yellow" />
        <Arrow from={[x, 60]} to={[x, 84]} />
      </>
    )}
  </>
)
export const NameArrives = () => (
  <>
    <Note x={70} y={160} lines={['"kamran"']} />
    <Arrow from={[132, 146]} to={[168, 146]} />
    <GuestCard x={252} name="kamran" me />
  </>
)
export const NameLost = () => (
  <>
    <Note x={64} y={160} lines={['"kamran"']} color="pink" />
    <g className="scenery-line" fill="none">
      <path d="M36 168 V206 H92 V178" />
      <path d="M-13 -9 L0 0 L-13 9" transform="translate(92 174) rotate(-90)" />
    </g>
    <GuestCard x={248} name='""' />
  </>
)
export const TwoSpeakers = () => (
  <>
    <GuestCard x={88} name="kamran" me />
    <GuestCard x={252} name="dolma" me />
  </>
)
export const JoinsTheLine = () => (
  <>
    <Note x={64} y={150} lines={['this']} color="yellow" />
    <Arrow from={[104, 134]} to={[146, 134]} />
    <ObjectCard x={240} y={82} width={170} title="line" has={['0: kamran']} color="orange" chosen="0: kamran" />
  </>
)

// ---- part 4: static ----

// The class stands on top with what there is only one of, and the objects stand under it.
export const OneNotebook = () => (
  <>
    <ObjectCard x={170} y={14} width={170} title="class Tea" has={['Sold: 2']} color="yellow" chosen="Sold: 2" />
    <Arrow from={[92, 154]} to={[122, 100]} />
    <Arrow from={[248, 154]} to={[218, 100]} />
    <TeaGlass x={84} y={222} scale={1.2} />
    <TeaGlass x={256} y={222} scale={1.2} />
  </>
)
export const TwoNotebooks = () => (
  <>
    <ObjectCard x={88} y={40} width={140} title="Tea" has={['Sold: 1']} chosen="Sold: 1" />
    <ObjectCard x={252} y={40} width={140} title="Tea" has={['Sold: 1']} chosen="Sold: 1" />
    <TeaGlass x={88} y={214} scale={1.2} />
    <TeaGlass x={252} y={214} scale={1.2} />
  </>
)
export const AskedTheGlass = () => (
  <>
    <ObjectCard x={200} y={14} width={170} title="class Tea" has={['Sold: 2']} color="yellow" />
    <TeaGlass x={116} y={222} scale={1.3} />
    <Note x={210} y={218} lines={['.Sold ?']} color="pink" />
    <Sign x={300} y={218} ok={false} />
  </>
)
export const WhoseSugar = () => (
  <>
    <ObjectCard x={112} y={60} width={190} title="class Tea" does={['static Sweeten()']} color="yellow" chosen="static Sweeten()" />
    <Arrow from={[210, 118]} to={[236, 118]} />
    <Note x={290} y={136} lines={['Sugar?']} color="pink" />
    <Sign x={290} y={204} ok={false} />
  </>
)

// ---- part 5: objects that hold other objects ----

const Waiter = ({ x, y = 26, name }: { x: number; y?: number; name: string }) => (
  <ObjectCard x={x} y={y} width={124} title={name} has={['Pot']} />
)
const Samovar = ({ x, water }: { x: number; water: number }) => (
  <ObjectCard x={x} y={152} width={130} title="Samovar" has={[`Water: ${water}`]} color="orange" chosen={`Water: ${water}`} />
)
export const OwnPot = () => (
  <>
    <Waiter x={170} name="lale" />
    <Arrow from={[170, 104]} to={[170, 144]} />
    <Samovar x={170} water={1} />
  </>
)
export const TwoPots = () => (
  <>
    <Waiter x={88} name="lale" />
    <Arrow from={[88, 104]} to={[88, 144]} />
    <Samovar x={88} water={1} />
    <Waiter x={252} name="noxud" />
    <Arrow from={[252, 104]} to={[252, 144]} />
    <Samovar x={252} water={1} />
  </>
)
export const SharedPot = () => (
  <>
    <Waiter x={88} name="lale" />
    <Arrow from={[96, 104]} to={[142, 144]} />
    <Waiter x={252} name="noxud" />
    <Arrow from={[244, 104]} to={[198, 144]} />
    <Samovar x={170} water={0} />
  </>
)
