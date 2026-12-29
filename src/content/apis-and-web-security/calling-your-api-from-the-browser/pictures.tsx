import { Arrow, Note, Sign } from '../../../scenery/props'
import { thingColors, type ThingColor } from '../../../scenery/Thing'
import { Box, Words } from '../../aspnet-core-fundamentals/drawing'

// ---- the opening scene: the tea arrived, but nobody may show it ----

export const TrayProps = ({ shot }: { shot: number }) => (
  <>
    <Note x={-62} y={492} lines={['tea: 200']} color="yellow" scale={0.9} />
    {shot >= 3 && <Note x={66} y={492} lines={shot === 4 ? ['allow:', 'lale'] : ['allow: ?']} color={shot === 4 ? 'teal' : 'pink'} scale={0.9} />}
  </>
)

// ---- the page on the left, the API on the right, and what goes on between them ----

type Step = { text: string; color?: ThingColor }

function Talk({ page = 'shop :4110', api = 'api :4111', steps, ok }: { page?: string; api?: string; steps: Step[]; ok: boolean }) {
  return (
    <>
      <Box x={24} y={12} width={124} height={42} fill={thingColors.yellow} />
      <Words x={86} y={40}>{page}</Words>
      <Arrow from={[154, 33]} to={[186, 33]} />
      <Box x={192} y={12} width={124} height={42} fill={thingColors.teal} />
      <Words x={254} y={40}>{api}</Words>
      {steps.map(({ text, color }, index) => (
        <g key={index}>
          <Box x={24} y={66 + index * 42} width={292} height={36} fill={color ? thingColors[color] : '#fff8e7'} />
          <Words x={170} y={90 + index * 42}>{text}</Words>
        </g>
      ))}
      <Sign x={290} y={234} ok={ok} />
    </>
  )
}

export const SameOrigin = () => <Talk api="shop :4110" steps={[{ text: 'GET /drinks' }, { text: '200 cake', color: 'green' }]} ok />
export const OtherPort = () => <Talk steps={[{ text: 'GET /drinks' }, { text: '200, but no permission', color: 'pink' }]} ok={false} />
export const OtherHost = () => <Talk page="localhost" api="127.0.0.1" steps={[{ text: 'GET /drinks' }, { text: 'no permission', color: 'pink' }]} ok={false} />

export const CurlReads = () => <Talk page="curl" steps={[{ text: 'GET /drinks' }, { text: '200 tea, cocoa', color: 'green' }]} ok />
export const OrderArrives = () => <Talk steps={[{ text: 'POST /orders/tea' }, { text: 'orders: 1', color: 'orange' }, { text: 'answer blocked', color: 'pink' }]} ok={false} />
export const LoginStops = () => <Talk page="curl" steps={[{ text: 'GET /orders' }, { text: '401', color: 'pink' }]} ok />

export const Allowed = () => <Talk steps={[{ text: 'Origin: :4110' }, { text: 'Allow-Origin: :4110', color: 'green' }]} ok />
export const Stranger = () => <Talk page="stranger" steps={[{ text: 'Origin: stranger' }, { text: 'no Allow-Origin', color: 'pink' }]} ok={false} />
export const PageReads = () => <Talk steps={[{ text: 'GET /drinks' }, { text: '200 tea, cocoa', color: 'green' }]} ok />
export const SlashTooMuch = () => <Talk steps={[{ text: 'Origin: :4110' }, { text: 'list: :4110/', color: 'pink' }]} ok={false} />

export const PreflightNo = () => <Talk steps={[{ text: 'OPTIONS /orders' }, { text: 'Content-Type ?', color: 'pink' }]} ok={false} />
export const PreflightYes = () => <Talk steps={[{ text: 'OPTIONS /orders' }, { text: '204', color: 'green' }, { text: 'POST /orders 201', color: 'green' }]} ok />
export const DeleteNo = () => <Talk steps={[{ text: 'OPTIONS /orders' }, { text: 'DELETE ?', color: 'pink' }]} ok={false} />

export const NoCookie = () => <Talk steps={[{ text: 'login 200' }, { text: 'GET /orders, no cookie' }, { text: '401', color: 'pink' }]} ok={false} />
export const NoCredentials = () => <Talk steps={[{ text: 'login, cookies ?' }, { text: 'no permission', color: 'pink' }]} ok={false} />
export const WithCookie = () => <Talk steps={[{ text: 'login 200' }, { text: 'GET /orders + cookie' }, { text: '200 tea', color: 'green' }]} ok />
