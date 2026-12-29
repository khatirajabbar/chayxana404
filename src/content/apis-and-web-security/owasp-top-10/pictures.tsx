import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'

// ---- the opening scene: a good lock, and an open window ----

export const LockProps = ({ shot }: { shot: number }) => (
  <>
    <Note x={-62} y={492} lines={['10 locks']} color="yellow" scale={0.9} />
    {shot >= 3 && <Note x={66} y={492} lines={['window:', 'open']} color="pink" scale={0.9} />}
  </>
)

// ---- part 1: ten numbers, and the ones we talk about ----

const Ten = ({ from, to }: { from: number; to: number }) => (
  <>
    {Array.from({ length: 10 }, (_, index) => index + 1).map((number) => {
      const x = 24 + ((number - 1) % 5) * 59
      const y = number <= 5 ? 40 : 124
      const chosen = number >= from && number <= to
      return (
        <g key={number}>
          <Box x={x} y={y} width={54} height={64} fill={chosen ? thingColors.orange : '#fff8e7'} dashed={!chosen} />
          <Words x={x + 27} y={y + 39}>{'A' + String(number).padStart(2, '0')}</Words>
        </g>
      )
    })}
  </>
)
export const FirstThree = () => <Ten from={1} to={3} />
export const NextThree = () => <Ten from={4} to={6} />
export const LastFour = () => <Ten from={7} to={10} />

// ---- the other parts: what comes in, what the program makes of it, what goes out ----

type Step = { text: string; color?: ThingColor }

function Way({ steps, ok }: { steps: Step[]; ok: boolean }) {
  return (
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
}

export const NoButton = () => <Way steps={[{ text: 'noxud: GET /' }, { text: 'no button', color: 'yellow' }]} ok />
export const NoRule = () => <Way steps={[{ text: 'noxud: DELETE /orders' }, { text: 'logged in? yes', color: 'yellow' }, { text: '204', color: 'pink' }]} ok={false} />
export const RoleRule = () => <Way steps={[{ text: 'noxud: DELETE /orders' }, { text: 'Boss? no', color: 'orange' }, { text: '403', color: 'green' }]} ok />
export const BossMay = () => <Way steps={[{ text: 'lale: DELETE /orders' }, { text: 'Boss? yes', color: 'orange' }, { text: '204', color: 'green' }]} ok />

export const PlainName = () => <Way steps={[{ text: 'tea' }, { text: "Name = 'tea'", color: 'yellow' }, { text: '1 drink', color: 'green' }]} ok />
export const Apostrophe = () => <Way steps={[{ text: "noxud's cocoa" }, { text: "Name = 'noxud's cocoa'", color: 'yellow' }, { text: '500', color: 'pink' }]} ok={false} />
export const Leaks = () => <Way steps={[{ text: "x' OR 'a' = 'a" }, { text: "... OR 'a' = 'a'", color: 'yellow' }, { text: '3 drinks', color: 'pink' }]} ok={false} />
export const Parameter = () => <Way steps={[{ text: "x' OR 'a' = 'a" }, { text: 'a parameter', color: 'teal' }, { text: '0 drinks', color: 'green' }]} ok />

export const PlainText = () => <Way steps={[{ text: 'good tea' }, { text: '<p>good tea</p>', color: 'green' }]} ok />
export const BecomesTag = () => <Way steps={[{ text: '<h1>free tea</h1>' }, { text: 'a big heading', color: 'pink' }]} ok={false} />
export const StaysText = () => <Way steps={[{ text: '<h1>free tea</h1>' }, { text: '&lt;h1&gt;free tea…', color: 'green' }]} ok />

export const TellsAll = () => <Way steps={[{ text: 'Development' }, { text: '500 + /srv/tea/…', color: 'pink' }]} ok={false} />
export const TellsNothing = () => <Way steps={[{ text: 'Production' }, { text: '500', color: 'green' }]} ok />
export const TellsPolitely = () => <Way steps={[{ text: 'Production' }, { text: '500 + ProblemDetails', color: 'green' }]} ok />

export const KnownCard = () => <Way steps={[{ text: 'card 7' }, { text: 'Boss', color: 'orange' }, { text: '200', color: 'green' }]} ok />
export const FailsOpen = () => <Way steps={[{ text: 'card 99' }, { text: 'catch: true', color: 'yellow' }, { text: '200', color: 'pink' }]} ok={false} />
export const FailsClosed = () => <Way steps={[{ text: 'card 99' }, { text: 'catch: false', color: 'orange' }, { text: '403', color: 'green' }]} ok />
