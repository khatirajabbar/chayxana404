import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Wide, Words } from '../../aspnet-core-fundamentals/drawing'
import { Sheet } from '../drawing'

// The opening scene: a lamp at the door, first green, then red.
export const DoorProps = ({ shot }: { shot: number }) => (
  <Note x={62} y={490} lines={[shot >= 4 ? 'test ✗' : 'test ✓']} color={shot >= 4 ? 'pink' : 'green'} />
)

// A job is a paper with its steps. Green is done, pink failed, white did not run.
type Step = [text: string, state: 'ok' | 'failed' | 'skipped']
const stepColor = { ok: thingColors.green, failed: thingColors.pink, skipped: '#fff8e7' }
const stepSign = { ok: '✓', failed: '✗', skipped: '–' }

type JobProps = { x: number; y?: number; width?: number; name: string; color?: ThingColor; steps: Step[] }

const Job = ({ x, y = 20, width = 200, name, color = 'yellow', steps }: JobProps) => (
  <Sheet x={x - width / 2} y={y} width={width} height={32 + steps.length * 38} name={name} color={color}>
    {steps.map(([text, state], index) => (
      <g key={text}>
        <Box x={x - width / 2} y={y + 32 + index * 38} width={width} height={38} fill={stepColor[state]} dashed={state === 'skipped'} />
        <Words x={x} y={y + 58 + index * 38}>{`${text} ${stepSign[state]}`}</Words>
      </g>
    ))}
  </Sheet>
)

// ---- part 1: the same commit in two folders ----

const Folder = ({ name, menu, ok }: { name: string; menu: boolean; ok: boolean }) => (
  <>
    <Sheet x={50} y={20} width={240} height={128} name={name} color={ok ? 'yellow' : 'pink'}>
      <Words x={170} y={88} size={20}>Program.cs</Words>
      <Words x={170} y={124} size={20}>{menu ? 'Menu.cs' : 'Menu.cs ✗'}</Words>
    </Sheet>
    <Sign x={170} y={220} scale={1.2} ok={ok} />
  </>
)
export const OwnFolder = () => <Folder name="tea-house" menu ok />
export const CleanClone = () => <Folder name="clean" menu={false} ok={false} />
export const AfterAdd = () => <Folder name="clean" menu ok />

// ---- part 2: when, where, what ----

export const When = () => (
  <>
    <Note x={96} y={70} lines={['push']} color="yellow" />
    <Note x={228} y={70} lines={['pull request']} color="teal" />
    <Arrow from={[96, 84]} to={[142, 134]} />
    <Arrow from={[228, 84]} to={[198, 134]} />
    <Sheet x={80} y={144} width={180} height={84} name="CI" color="orange"><Words x={170} y={210}>contents: read</Words></Sheet>
  </>
)
export const What = () => <Job x={170} width={220} name="ubuntu-latest" color="purple" steps={[['checkout', 'ok'], ['setup-dotnet', 'ok'], ['restore', 'ok'], ['build', 'ok'], ['test', 'ok']]} />
export const SameCommands = () => <Job x={170} width={220} name="tea-house" steps={[['restore', 'ok'], ['build', 'ok'], ['test', 'ok']]} />

// ---- part 3: what does the lamp say? ----

export const Green = () => (
  <>
    <Job x={170} name="job: test" steps={[['build', 'ok'], ['test', 'ok']]} />
    <Note x={118} y={214} lines={['exit 0']} color="green" />
    <Sign x={230} y={216} ok />
  </>
)
export const Red = () => (
  <>
    <Job x={170} name="job: test" steps={[['build', 'ok'], ['test', 'failed'], ['publish', 'skipped']]} />
    <Note x={118} y={232} lines={['exit 1']} color="pink" />
    <Sign x={230} y={234} ok={false} />
  </>
)
export const NoTests = () => (
  <>
    <Job x={170} name="job: test" steps={[['build', 'ok'], ['0 tests', 'ok']]} />
    <Note x={170} y={214} lines={['exit 0 ?']} color="yellow" />
  </>
)
export const LooksGreen = () => (
  <>
    <Job x={170} name="job: test" color="green" steps={[['build', 'ok'], ['test', 'failed'], ['publish', 'ok']]} />
    <Note x={170} y={232} lines={['merge ?']} color="yellow" />
  </>
)

// ---- part 4: a key, a token and a tag ----

export const KeyInBox = () => (
  <>
    <Sheet x={50} y={24} width={240} height={84} name="secrets" color="purple"><Words x={170} y={90} size={22}>TEA_KEY</Words></Sheet>
    <Arrow from={[170, 116]} to={[170, 150]} />
    <Sheet x={50} y={160} width={240} height={74} name="log" color="yellow"><Words x={170} y={220} size={22}>***</Words></Sheet>
  </>
)
export const OnlyRead = () => (
  <Wide>
    <Sheet x={20} y={50} width={138} height={92} name="contents" color="green"><Words x={89} y={120} size={20}>read</Words></Sheet>
    <Sheet x={182} y={50} width={138} height={92} name="issues" color="pink"><Words x={251} y={120} size={20}>none</Words></Sheet>
    <Sign x={89} y={214} ok />
    <Sign x={251} y={214} ok={false} />
  </Wide>
)
export const MovingTag = () => (
  <>
    <Note x={170} y={64} lines={['v7']} color="orange" />
    <Arrow from={[190, 78]} to={[236, 126]} />
    <Box x={46} y={136} width={112} height={48} fill="#fff8e7" dashed />
    <Words x={102} y={166}>old code</Words>
    <Box x={182} y={136} width={112} height={48} fill={thingColors.yellow} />
    <Words x={238} y={166}>new code</Words>
  </>
)
export const FixedId = () => (
  <>
    <Note x={170} y={64} lines={['3d3c42e…']} color="green" />
    <Arrow from={[170, 78]} to={[170, 122]} />
    <Box x={90} y={132} width={160} height={52} fill={thingColors.yellow} />
    <Words x={170} y={164}>v7.0.1</Words>
    <Sign x={284} y={176} ok />
  </>
)

// ---- part 5: who opens the last door? ----

type DoorsProps = { test: 'ok' | 'failed'; middle?: string; deploy: 'ok' | 'failed' | 'skipped'; ok: boolean }

const Doors = ({ test, middle, deploy, ok }: DoorsProps) => (
  <Wide>
    <Job x={80} y={40} width={120} name="test" steps={[['test', test]]} />
    {middle && <Arrow from={[148, 76]} to={[192, 76]} />}
    <Job x={260} y={40} width={120} name="deploy" color="teal" steps={[['live', deploy]]} />
    {middle && <Note x={170} y={164} lines={[middle]} color="orange" />}
    <Sign x={170} y={232} ok={ok} />
  </Wide>
)
export const Automatic = () => <Doors test="ok" middle="needs: test" deploy="ok" ok />
export const Approval = () => <Doors test="ok" middle="approve ?" deploy="skipped" ok />
export const NoNeeds = () => <Doors test="failed" deploy="ok" ok={false} />

// ---- part 6: which version is live? ----

const Live = ({ from, to, ok, health }: { from: string; to: string; ok: boolean; health: string }) => (
  <Wide>
    <Sheet x={20} y={30} width={116} height={82} name="live" color="yellow"><Words x={78} y={98} size={22}>{from}</Words></Sheet>
    <Arrow from={[146, 72]} to={[194, 72]} />
    <Sheet x={204} y={30} width={116} height={82} name="live" color={ok ? 'green' : 'orange'}><Words x={262} y={98} size={22}>{to}</Words></Sheet>
    <Note x={170} y={164} lines={[health]} color={ok ? 'green' : 'pink'} />
    <Sign x={170} y={232} ok={ok} />
  </Wide>
)
export const Healthy = () => <Live from="v1" to="v2" ok health="health ✓" />
export const BackAgain = () => <Live from="v2" to="v2" ok={false} health="v3: health ✗" />
export const ByHand = () => <Live from="v2" to="v1" ok health="version: v1" />
