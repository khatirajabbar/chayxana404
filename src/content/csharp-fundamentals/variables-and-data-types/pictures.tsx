import { Arrow, Crate, Jar, Note, Sign } from '../../../scenery/props'
import type { ThingColor } from '../../../scenery/Thing'

const table = 236

// A jar with its type on a note above it.
function TypedJar({ x, type, name, value, oldValue, color }: { x: number; type: string; name: string; value: string; oldValue?: string; color?: ThingColor }) {
  return (
    <>
      <Jar x={x} y={table} name={name} value={value} oldValue={oldValue} color={color} />
      <Note x={x} y={124} lines={[type]} color="teal" />
    </>
  )
}

// ---- the opening scene ----

// First the money lies next to the jar. In the jar it is only 19, because the jar is an int.
export function CashProps({ shot }: { shot: number }) {
  return (
    <>
      <Jar x={-4} y={495} scale={0.62} name="int cash" value={shot === 0 ? '' : '19'} />
      {shot === 0 && <Note x={72} y={494} scale={0.8} lines={['19.99']} color="green" />}
    </>
  )
}

// ---- part 1: variables ----

export const Declared = () => <TypedJar x={160} type="int" name="glasses" value="5" />
export const Refilled = () => <TypedJar x={160} type="int" name="glasses" value="8" oldValue="5" />
export const Copied = () => (
  <>
    <TypedJar x={80} type="int" name="glasses" value="8" oldValue="5" />
    <TypedJar x={240} type="int" name="written" value="5" color="pink" />
  </>
)
export const StillEmpty = () => (
  <>
    <TypedJar x={110} type="int" name="glasses" value="" />
    <Sign x={250} y={table} ok={false} />
  </>
)

// ---- part 2: int and double ----

export const WholeNumbers = () => <TypedJar x={160} type="int" name="guests" value="12" />
export const WithFraction = () => <TypedJar x={160} type="double" name="litres" value="2.5" />
export const AlmostRight = () => (
  <>
    <Note x={170} y={96} lines={['0.1 + 0.2']} color="teal" />
    <Arrow from={[170, 108]} to={[170, 148]} />
    <Note x={170} y={214} lines={['0.30000000000000004']} color="yellow" />
  </>
)

// ---- part 3: decimal ----

export const ExactMoney = () => <TypedJar x={160} type="decimal" name="price" value="0.3" />
export const Change = () => (
  <>
    <Note x={64} y={150} lines={['20.00']} />
    <Note x={64} y={214} lines={['- 1.50']} />
    <Arrow from={[122, 170]} to={[168, 170]} />
    <Note x={232} y={184} lines={['18.50']} color="yellow" />
  </>
)
export const WithoutM = () => (
  <>
    <Note x={64} y={190} lines={['0.1']} />
    <Arrow from={[104, 172]} to={[144, 172]} />
    <TypedJar x={222} type="decimal" name="price" value="" />
    <Sign x={310} y={table} scale={0.9} ok={false} />
  </>
)

// ---- part 4: bool, char and string ----

export const YesOrNo = () => <TypedJar x={160} type="bool" name="open" value="true" />
export const OneCharacter = () => <TypedJar x={160} type="char" name="table" value="'B'" />
export const Text = () => <TypedJar x={160} type="string" name="guest" value={'"dolma"'} />
export const GluedText = () => (
  <>
    <Crate x={50} y={table} color="cream">"2"</Crate>
    <Note x={104} y={224} lines={['+']} />
    <Crate x={158} y={table} color="cream">"3"</Crate>
    <Arrow from={[200, 206]} to={[238, 206]} />
    <Crate x={286} y={table} color="yellow">"23"</Crate>
  </>
)

// ---- part 5: var and const ----

export const Guessed = () => (
  <>
    <TypedJar x={80} type="var → int" name="glasses" value="5" />
    <TypedJar x={244} type="var → string" name="guest" value={'"dolma"'} />
  </>
)
export const WrongThing = () => (
  <>
    <TypedJar x={80} type="var → int" name="glasses" value="5" />
    <Arrow from={[210, 196]} to={[152, 196]} />
    <Note x={264} y={216} lines={['"five"']} color="pink" />
    <Sign x={264} y={166} ok={false} />
  </>
)
export const Sealed = () => (
  <>
    <TypedJar x={160} type="const int" name="Tables" value="4" />
    {/* a padlock on the lid */}
    <g className="scenery-line" transform="translate(212 150)">
      <path d="M-9 0 v-10 a9 9 0 0 1 18 0 v10" fill="none" />
      <path d="M-15 0 h30 v24 h-30 Z" fill="#ffc928" />
      <path d="M0 9 v6" />
    </g>
  </>
)
export const SealedForever = () => (
  <>
    <Sealed />
    <Note x={290} y={232} lines={['5']} color="pink" />
    <Arrow from={[260, 212]} to={[214, 212]} />
    <Sign x={290} y={182} ok={false} />
  </>
)

// ---- part 6: conversion ----

export const BiggerJar = () => (
  <>
    <TypedJar x={70} type="int" name="glasses" value="5" />
    <Arrow from={[134, 200]} to={[184, 200]} />
    <TypedJar x={250} type="double" name="amount" value="5" color="pink" />
  </>
)
export const FractionGone = () => (
  <>
    <TypedJar x={64} type="decimal" name="cash" value="19.99" />
    <Arrow from={[122, 200]} to={[166, 200]} />
    <TypedJar x={222} type="int" name="inJar" value="19" color="pink" />
    <Note x={308} y={226} lines={['.99']} color="yellow" />
  </>
)
export const ReadAsNumber = () => (
  <>
    <TypedJar x={70} type="string" name="written" value={'"5"'} />
    <Arrow from={[134, 200]} to={[184, 200]} />
    <TypedJar x={250} type="int" name="glasses" value="5" color="pink" />
  </>
)
export const NotANumber = () => (
  <>
    <TypedJar x={70} type="string" name="written" value={'"five"'} />
    <Arrow from={[138, 200]} to={[188, 200]} />
    <Sign x={250} y={226} scale={1.2} ok={false} />
  </>
)
