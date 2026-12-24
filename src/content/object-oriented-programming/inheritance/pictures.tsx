import type { ReactNode } from 'react'
import { ObjectCard } from '../../../scenery/ObjectCard'
import { Arrow, Note, Sign } from '../../../scenery/props'
import { TeaGlass } from '../../../scenery/TeaGlass'

// ---- the opening scene: the will of the old samovar, a long paper with a red seal ----

export const WillProps = ({ shot }: { shot: number }) => (
  <g className="scenery-line" transform="translate(-26 492)">
    <path d={`M-24 0 V${shot > 2 ? -44 : -34} H24 V0 Z`} fill="#fff8e7" />
    <path d="M-14 -26 h28 M-14 -16 h16" strokeWidth="3" />
    {shot > 2 && <path d="M-14 -36 h28" strokeWidth="3" />}
    <circle cx="14" cy="-8" r="7" fill="#d8432f" />
  </g>
)

// ---- part 1: a base class and a class built on top of it ----

type FamilyProps = { base?: string; derived?: string; children?: ReactNode }

// The method of each class, if it has one. The arrow goes from the derived class up to its base class.
const Samovars = ({ base, derived, children }: FamilyProps) => (
  <>
    <ObjectCard x={150} y={6} width={190} title="Samovar" has={['Water']} does={base ? [base] : []} chosen={base} color="orange" />
    <Arrow from={[150, 154]} to={[150, base ? 122 : 90]} />
    <ObjectCard x={150} y={156} width={190} title="PartySamovar" does={derived ? [derived] : []} chosen={derived} color="yellow" />
    {children}
  </>
)
export const ComesFromBase = () => <Samovars base="Boil()" />
export const AddsItsOwn = () => <Samovars derived="Sing()" />
export const BaseCannotSing = () => (
  <Samovars derived="Sing()">
    <Sign x={290} y={96} ok={false} />
  </Samovars>
)
export const EachItsWater = () => (
  <>
    <ObjectCard x={84} y={70} width={144} title="grandpa" has={['Water: 2']} color="orange" />
    <ObjectCard x={248} y={70} width={144} title="samo" has={['Water: 0']} chosen="Water: 0" color="yellow" />
  </>
)

// ---- part 2: a Tea is a Drink ----

// A variable is a label of some type, and the object stands behind the arrow.
function Labelled({ type, title, has, chosen, children }: { type: string; title: string; has: string[]; chosen?: string; children?: ReactNode }) {
  return (
    <>
      <Note x={62} y={126} lines={[type]} color="yellow" />
      <Arrow from={[110, 104]} to={[146, 104]} />
      <ObjectCard x={226} y={56} width={146} title={title} has={has} chosen={chosen} />
      {children}
    </>
  )
}
export const TeaIsADrink = () => (
  <Labelled type="Drink" title="Tea" has={['Sugar: 1', 'Lemon: 2']} chosen="Sugar: 1">
    <Sign x={62} y={196} ok />
  </Labelled>
)
export const NotEveryDrinkIsTea = () => (
  <Labelled type="Tea" title="Drink" has={['Sugar: 1']}>
    <Sign x={62} y={196} ok={false} />
  </Labelled>
)
export const LemonNotOnTheLabel = () => (
  <Labelled type="Drink" title="Tea" has={['Sugar: 1', 'Lemon: 2']} chosen="Lemon: 2">
    <Note x={62} y={78} lines={['.Lemon']} color="pink" />
    <Sign x={62} y={196} ok={false} />
  </Labelled>
)
export const OneDoorForBoth = () => (
  <>
    <ObjectCard x={84} y={10} width={140} title="Tea" has={['Sugar: 1']} />
    <ObjectCard x={250} y={10} width={140} title="Juice" has={['Sugar: 3']} color="orange" />
    <Arrow from={[96, 92]} to={[138, 134]} />
    <Arrow from={[238, 92]} to={[196, 134]} />
    <Note x={168} y={184} lines={['Show(Drink one)']} color="yellow" />
  </>
)

// ---- part 3: constructors ----

// Things that happen one after the other, from top to bottom.
const Steps = ({ steps, chosen }: { steps: string[]; chosen?: number }) => (
  <>
    {steps.map((step, index) => (
      <g key={step}>
        <Note x={160} y={54 + index * 72} lines={[step]} color={index === chosen ? 'yellow' : 'cream'} />
        {index > 0 && <Arrow from={[160, 60 + (index - 1) * 72]} to={[160, 80 + (index - 1) * 72]} />}
      </g>
    ))}
  </>
)
export const PlateFirst = () => <Steps steps={['new Cake()', 'Dessert()', 'Cake()']} chosen={1} />
export const NamePassedUp = () => <Steps steps={['new Cake("plum")', 'base("plum")', 'Name: plum']} chosen={1} />
export const NameNotPassed = () => (
  <>
    <Steps steps={['new Cake()', 'Dessert(name?)']} chosen={1} />
    <Sign x={160} y={214} ok={false} />
  </>
)
export const NoSuchConstructor = () => (
  <>
    <ObjectCard x={96} y={14} width={172} title="Dessert" does={['Dessert(name)']} />
    <Arrow from={[96, 128]} to={[96, 96]} />
    <ObjectCard x={96} y={132} width={172} title="Cake" does={['Cake()']} color="yellow" />
    <Note x={264} y={136} lines={['"plum"']} color="pink" />
    <Sign x={264} y={206} ok={false} />
  </>
)

// ---- part 4: protected ----

// Who asks for the secret: the recipe that is built on this one, or somebody outside.
function Secret({ word, who, ok, answer }: { word: string; who: string; ok: boolean; answer?: string }) {
  return (
    <>
      <ObjectCard x={132} y={10} width={210} title="Recipe" has={[`${word} secret`]} color="orange" />
      <Arrow from={[132, 130]} to={[132, 92]} />
      <Note x={132} y={176} lines={[who]} color={who === 'cake.secret' ? 'pink' : 'yellow'} />
      <Sign x={284} y={78} ok={ok} />
      {answer && <Note x={132} y={232} lines={[answer]} color="green" />}
    </>
  )
}
export const EvenFamilyLockedOut = () => <Secret word="private" who="CakeRecipe" ok={false} />
export const FamilyKnows = () => <Secret word="protected" who="CakeRecipe" ok answer="try mint" />
export const StrangerAsks = () => <Secret word="protected" who="cake.secret" ok={false} />
export const ThroughTheCheck = () => (
  <>
    <ObjectCard x={150} y={6} width={200} title="Till" has={['Money: 5']} does={['Put(amount)']} chosen="Put(amount)" color="orange" />
    <Arrow from={[150, 154]} to={[150, 122]} />
    <ObjectCard x={150} y={156} width={200} title="TipTill" does={['Tip(coins)']} color="yellow" />
    <Note x={296} y={214} lines={['5']} color="green" />
  </>
)

// ---- part 5: is-a or has-a ----

export const TableHasOne = () => (
  <>
    <ObjectCard x={84} y={64} width={144} title="Table" has={['Pot']} chosen="Pot" />
    <Arrow from={[160, 122]} to={[186, 122]} />
    <ObjectCard x={262} y={64} width={140} title="Samovar" has={['Water: 2']} color="orange" />
  </>
)
export const BoilingTable = () => (
  <g className="scenery-line" fill="none">
    <path d="M70 130 h190 v18 h-190 Z M94 148 v84 M236 148 v84" fill="var(--wood-light)" />
    <path d="M110 112 q-14 -18 0 -36 t0 -36 M165 112 q-14 -18 0 -36 t0 -36 M220 112 q-14 -18 0 -36 t0 -36" />
    <TeaGlass x={166} y={132} scale={0.8} />
  </g>
)
export const NobodyAfterMe = () => (
  <>
    <ObjectCard x={132} y={10} width={184} title="sealed Dolma" color="green" />
    <Arrow from={[132, 116]} to={[132, 60]} />
    <Note x={132} y={164} lines={['BigDolma']} color="pink" />
    <Sign x={272} y={116} ok={false} />
  </>
)
