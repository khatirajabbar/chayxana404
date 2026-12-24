import { Actor } from '../cast/Actor'
import { Backdrop, WallClock } from './pictures'
import type { Ending } from './types'

const wall = '#8fc7ea'
const floor = '#a9683a'

// The counter on the right, with nobody or with lalə behind it.
function Shop({ laleWorks }: { laleWorks: boolean }) {
  return (
    <>
      <Backdrop color={wall} table={floor} />
      <WallClock x={620} y={190} />
      {laleWorks && <Actor name="lale" x={1360} y={760} height={560} mood="calm" flip className="lale" />}
      <g className="scenery-line">
        <path d="M1130 540 H2400 V800 H1130 Z" fill="#7a4526" strokeWidth="9" />
        <path d="M1100 505 H2400 V550 H1100 Z" fill="#d99a5b" strokeWidth="9" />
        <path d="M1220 610 l34 50 l-34 50 l-34 -50 Z M1360 610 l34 50 l-34 50 l-34 -50 Z M1500 610 l34 50 l-34 50 l-34 -50 Z" fill="#ffc928" />
      </g>
    </>
  )
}

const tick = (timeline: gsap.core.Timeline, hand: Element[], ticks: number) => {
  for (let second = 0; second < ticks; second++) {
    timeline.to(hand, { rotation: `+=6`, transformOrigin: '50% 50%', duration: 0.12, ease: 'back.out(4)' }, second * 0.8)
  }
}

// Somebody has to stand in it.
export const queue: Ending = {
  id: 'queue',
  title: { az: 'növbə', en: 'the queue' },
  shots: [
    {
      seconds: 2.2,
      Picture: () => (
        <>
          <Shop laleWorks />
          <Actor name="noxud" x={900} y={800} height={270} mood="calm" />
        </>
      ),
      animate: (timeline, select) => tick(timeline, select('.clock-hand'), 2),
    },
    {
      seconds: 1.8,
      text: { az: 'buyurun.', en: 'next, please.' },
      Picture: () => (
        <>
          <Backdrop color="#ffd95e" table="#d99a5b" />
          <Actor name="lale" x={800} y={990} height={860} mood="happy" talking />
        </>
      ),
    },
    {
      seconds: 3.4,
      text: { az: 'növbə var.', en: "there's a queue." },
      textAfter: 1.9,
      Picture: () => (
        <>
          <Backdrop color={wall} table={floor} />
          <g className="back-look" opacity="0">
            <Actor name="noxud" x={800} y={800} height={560} mood="calm" flip />
          </g>
          <g className="front-look">
            <Actor name="noxud" x={800} y={800} height={560} mood="smug" />
          </g>
        </>
      ),
      // He looks behind him. Nobody. Then he looks to the front again.
      animate: (timeline, select) => {
        timeline
          .set(select('.back-look'), { opacity: 1 }, 0.4)
          .set(select('.front-look'), { opacity: 0 }, 0.4)
          .set(select('.back-look'), { opacity: 0 }, 1.6)
          .set(select('.front-look'), { opacity: 1 }, 1.6)
      },
    },
    {
      seconds: 4.6,
      Picture: () => (
        <>
          <Shop laleWorks />
          <Actor name="noxud" x={900} y={800} height={270} mood="calm" />
          <g className="samo">
            <Actor name="samo" x={600} y={800} height={390} mood="calm" />
          </g>
        </>
      ),
      // samo is in no hurry at all.
      animate: (timeline, select) => {
        tick(timeline, select('.clock-hand'), 5)
        timeline
          .from(select('.samo'), { x: -800, duration: 3.6, ease: 'none' }, 0.4)
          .to(select('.samo'), { y: -14, duration: 0.18, repeat: 19, yoyo: true, ease: 'sine.inOut' }, 0.4)
      },
    },
    {
      seconds: 2.8,
      Picture: () => (
        <>
          <Shop laleWorks={false} />
          <Actor name="noxud" x={900} y={800} height={270} mood="calm" />
          <Actor name="samo" x={600} y={800} height={390} mood="calm" />
          <g className="walking">
            <Actor name="lale" x={270} y={800} height={540} mood="calm" />
          </g>
        </>
      ),
      animate: (timeline, select) => {
        timeline
          .from(select('.walking'), { x: -600, duration: 1.7, ease: 'none' })
          .to(select('.walking'), { y: -16, duration: 0.17, repeat: 9, yoyo: true, ease: 'sine.inOut' }, 0)
      },
    },
    {
      seconds: 3,
      Picture: () => (
        <g transform="translate(200 190) scale(0.75)">
          <Shop laleWorks={false} />
          <Actor name="noxud" x={900} y={800} height={270} mood="smug" />
          <Actor name="samo" x={600} y={800} height={390} mood="sleepy" />
          <Actor name="lale" x={270} y={800} height={540} mood="calm" />
        </g>
      ),
      animate: (timeline, select) => tick(timeline, select('.clock-hand'), 3),
    },
  ],
}
