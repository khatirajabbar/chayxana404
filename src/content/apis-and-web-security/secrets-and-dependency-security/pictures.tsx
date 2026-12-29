import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'

// ---- the opening scene: a key under a doormat, and the note that tells everybody ----

export const DoormatProps = ({ shot }: { shot: number }) => (
  <>
    {shot >= 1 && <Note x={-62} y={492} lines={['key: under', 'the mat']} color="yellow" scale={0.9} />}
    {shot >= 4 && <Note x={66} y={492} lines={['new lock']} color="green" scale={0.9} />}
  </>
)

// ---- part 1: the commits, the newest one on top ----

type Commit = { id: string; text: string; color: ThingColor }

const History = ({ commits, ok }: { commits: Commit[]; ok: boolean }) => (
  <>
    {commits.map(({ id, text, color }, index) => (
      <g key={id}>
        <Box x={24} y={24 + index * 84} width={292} height={62} fill={thingColors[color]} />
        <Words x={170} y={50 + index * 84}>{id}</Words>
        <Words x={170} y={74 + index * 84}>{text}</Words>
      </g>
    ))}
    <Sign x={290} y={234} ok={ok} />
  </>
)
const withKey: Commit = { id: '8271425', text: 'made-up-key-not-real', color: 'pink' }
const withoutKey: Commit = { id: 'bae9fc6', text: 'ReadKey()', color: 'green' }
export const FirstCommit = () => <History commits={[withKey]} ok={false} />
export const LooksClean = () => <History commits={[withoutKey]} ok={false} />
export const StillThere = () => <History commits={[withoutKey, withKey]} ok={false} />

// ---- the other parts: boxes from top to bottom ----

type Step = { text: string; color?: ThingColor }

const Way = ({ steps, ok }: { steps: Step[]; ok: boolean }) => (
  <>
    {steps.map(({ text, color }, index) => (
      <g key={index}>
        <Box x={24} y={12 + index * 62} width={292} height={38} fill={color ? thingColors[color] : '#fff8e7'} />
        <Words x={170} y={37 + index * 62}>{text}</Words>
        {index < steps.length - 1 && <Arrow from={[170, 53 + index * 62]} to={[170, 71 + index * 62]} />}
      </g>
    ))}
    <Sign x={290} y={234} ok={ok} />
  </>
)

export const IntoDrawer = () => <Way steps={[{ text: 'user-secrets set' }, { text: 'secrets.json', color: 'orange' }]} ok />
export const InDevelopment = () => <Way steps={[{ text: 'Development' }, { text: 'secrets.json', color: 'orange' }, { text: 'key found', color: 'green' }]} ok />
export const InProduction = () => <Way steps={[{ text: 'Production' }, { text: 'no secrets.json', color: 'yellow' }, { text: 'no key', color: 'pink' }]} ok={false} />
export const PlainFile = () => <Way steps={[{ text: 'secrets.json' }, { text: 'made-up-key-not-real', color: 'yellow' }]} ok={false} />

export const Late = () => <Way steps={[{ text: 'GET /: 200', color: 'green' }, { text: 'GET /flour: 500', color: 'pink' }]} ok={false} />
export const Early = () => <Way steps={[{ text: 'no key', color: 'yellow' }, { text: 'does not start', color: 'orange' }]} ok />
export const FromServer = () => <Way steps={[{ text: 'TeaService__Key' }, { text: 'TeaService:Key', color: 'orange' }, { text: 'key found', color: 'green' }]} ok />

export const OnlyDeleted = () => <Way steps={[{ text: 'old key' }, { text: '200', color: 'pink' }]} ok={false} />
export const BothWork = () => <Way steps={[{ text: 'old key: 200', color: 'pink' }, { text: 'new key: 200', color: 'green' }]} ok={false} />
export const OldIsDead = () => <Way steps={[{ text: 'old key: 401', color: 'orange' }, { text: 'new key: 200', color: 'green' }]} ok />

export const Found = () => <Way steps={[{ text: 'Newtonsoft.Json' }, { text: '12.0.3: High', color: 'pink' }]} ok={false} />
export const BuildWarns = () => <Way steps={[{ text: 'dotnet build' }, { text: 'warning NU1903', color: 'yellow' }]} ok={false} />
export const Updated = () => <Way steps={[{ text: '12.0.3', color: 'pink' }, { text: '13.0.1', color: 'green' }]} ok />

export const OnlyDirect = () => <Way steps={[{ text: 'TeaHouse' }, { text: 'NJsonSchema: ok', color: 'green' }, { text: '?', color: 'yellow' }]} ok={false} />
export const Transitive = () => <Way steps={[{ text: 'TeaHouse' }, { text: 'NJsonSchema 10.0.0', color: 'yellow' }, { text: 'Newtonsoft.Json 9.0.1', color: 'pink' }]} ok={false} />
export const Locked = () => <Way steps={[{ text: 'lock file: 13.0.3' }, { text: 'project: 13.0.4', color: 'yellow' }, { text: 'error NU1004', color: 'orange' }]} ok />
