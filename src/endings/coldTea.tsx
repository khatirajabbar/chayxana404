import { Actor } from '../cast/Actor'
import { TeaGlass } from '../scenery/TeaGlass'
import { Backdrop } from './pictures'
import type { Ending } from './types'

const table = '#a9683a'

const flamePlaces = [40, 230, 420, 610, 800, 990, 1180, 1370, 1560]

function Flames() {
  return (
    <>
      {flamePlaces.map((x, index) => (
        <g key={x} transform={`translate(${x} 910)`}>
          <g className="flame">
            <path d={`M-130 0 Q-150 -${200 + (index % 3) * 70} -20 -${380 + (index % 2) * 120} Q0 -230 60 -${300 + (index % 3) * 60} Q160 -160 130 0 Z`} fill="#e2542c" />
            <path d={`M-70 0 Q-80 -120 -6 -${220 + (index % 2) * 60} Q80 -110 70 0 Z`} fill="#ffc928" />
          </g>
        </g>
      ))}
    </>
  )
}

// Never say this to a samovar.
export const coldTea: Ending = {
  id: 'cold-tea',
  title: { az: 'çay soyuqdur', en: 'the tea is cold' },
  shots: [
    {
      seconds: 2.4,
      text: { az: 'soyuqdur.', en: "it's cold." },
      textAfter: 0.8,
      Picture: () => (
        <>
          <Backdrop color="#a9dfd6" table={table} />
          <Actor name="noxud" x={840} y={780} height={520} mood="calm" talking />
          <TeaGlass x={440} y={830} scale={3} />
        </>
      ),
    },
    {
      seconds: 3.2,
      Picture: () => (
        <>
          <Backdrop color="#f0cf8e" />
          {/* Three pictures of samo. The movement shows one after the other. */}
          <g className="asleep" opacity="0">
            <Actor name="samo" x={800} y={1060} height={1000} mood="asleep" />
          </g>
          <g className="sleepy" opacity="0">
            <Actor name="samo" x={800} y={1060} height={1000} mood="sleepy" />
          </g>
          <g className="awake">
            <Actor name="samo" x={800} y={1060} height={1000} mood="calm" />
          </g>
        </>
      ),
      animate: (timeline, select) => {
        timeline
          .set(select('.awake'), { opacity: 0 }, 0)
          .set(select('.asleep'), { opacity: 1 }, 0)
          .set(select('.asleep'), { opacity: 0 }, 1.1)
          .set(select('.sleepy'), { opacity: 1 }, 1.1)
          .set(select('.sleepy'), { opacity: 0 }, 2.2)
          .set(select('.awake'), { opacity: 1 }, 2.2)
      },
    },
    {
      seconds: 2.4,
      text: { az: 'soyuqdur?', en: 'cold?' },
      textAfter: 0.4,
      Picture: () => (
        <>
          <Backdrop color="#2b1220" />
          <Flames />
          <Actor name="samo" x={800} y={870} height={780} mood="furious" talking className="samo" />
        </>
      ),
      animate: (timeline, select) => {
        timeline
          .to(
            select('.flame'),
            { scaleY: 1.25, transformOrigin: '50% 100%', duration: 0.18, stagger: 0.04, repeat: 9, yoyo: true },
            0,
          )
          .from(select('.samo'), { scale: 0.7, transformOrigin: '50% 100%', duration: 0.4, ease: 'back.out(3)' }, 0)
      },
    },
    {
      seconds: 3.4,
      Picture: () => (
        <>
          <Backdrop color="#c9ecff" table={table} />
          <Actor name="noxud" x={840} y={780} height={560} mood="calm" />
          {/* The same noxud in red. The movement uncovers it from the bottom to the top. */}
          <defs>
            <clipPath id="red-part">
              <rect className="red-height" x="0" y="150" width="1600" height="750" />
            </clipPath>
            <filter id="all-red">
              <feColorMatrix values="1 0.2 0.1 0 0.1  0 0.45 0 0 0  0 0 0.4 0 0  0 0 0 1 0" />
            </filter>
          </defs>
          <g clipPath="url(#red-part)">
            <g filter="url(#all-red)">
              <Actor name="noxud" x={840} y={780} height={560} mood="shocked" />
            </g>
          </g>
          <TeaGlass x={440} y={830} scale={3} />
        </>
      ),
      animate: (timeline, select) =>
        timeline.fromTo(
          select('.red-height'),
          { attr: { y: 800 } },
          { attr: { y: 150 }, duration: 1.8, ease: 'none' },
          0.9,
        ),
    },
    {
      seconds: 2.6,
      text: { az: '...yaxşıdır.', en: "...it's nice." },
      textAfter: 1,
      Picture: () => (
        <>
          <Backdrop color="#c9ecff" table={table} />
          <Actor name="noxud" x={840} y={780} height={560} mood="crying" className="noxud" />
          <TeaGlass x={440} y={830} scale={3} />
        </>
      ),
      animate: (timeline, select) =>
        timeline.to(select('.noxud'), { x: '+=6', duration: 0.06, repeat: 40, yoyo: true, ease: 'none' }),
    },
    {
      seconds: 3,
      Picture: () => (
        <>
          <Backdrop color="#ffd95e" table={table} />
          <Actor name="samo" x={420} y={780} height={520} mood="happy" className="samo" />
          <Actor name="noxud" x={1180} y={780} height={420} mood="shocked" />
          <TeaGlass x={790} y={830} scale={2.6} />
          <g className="new-tea">
            <TeaGlass x={930} y={850} scale={2.6} />
          </g>
        </>
      ),
      animate: (timeline, select) =>
        timeline.from(select('.new-tea'), { x: -420, opacity: 0, duration: 0.7, ease: 'power2.out' }, 0.8),
    },
  ],
}
