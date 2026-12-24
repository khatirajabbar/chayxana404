import { Actor } from '../cast/Actor'
import { Backdrop, Bell, Plate, SteamClouds, SugarCube } from './pictures'
import type { Ending } from './types'

const table = '#a9683a'

// Three friends and one sugar cube.
export const lastSugar: Ending = {
  id: 'last-sugar',
  title: { az: 'son qənd', en: 'the last sugar cube' },
  shots: [
    {
      seconds: 3,
      Picture: () => (
        <>
          <Backdrop color="#ffd95e" table={table} />
          <Actor name="lale" x={330} y={760} scale={1.6} mood="calm" />
          <Actor name="samo" x={1290} y={760} scale={1.6} mood="calm" flip />
          <Actor name="noxud" x={960} y={760} scale={1.6} mood="calm" flip />
          <Plate x={680} y={790}>
            <SugarCube />
          </Plate>
        </>
      ),
      // The picture slowly comes closer. Nobody says anything.
      animate: (timeline, select) =>
        timeline.fromTo(select('.shot'), { scale: 1, svgOrigin: '800 600' }, { scale: 1.08, svgOrigin: '800 600', duration: 3, ease: 'none' }),
    },
    {
      seconds: 1.8,
      text: { az: 'mən bölərəm!', en: "i'll split it!" },
      Picture: () => (
        <>
          <Backdrop color="#8fd3c8" table={table} />
          <Actor name="noxud" x={860} y={770} scale={3.3} mood="happy" talking className="noxud" />
          <Plate x={360} y={800}>
            <SugarCube />
          </Plate>
        </>
      ),
      animate: (timeline, select) =>
        timeline.from(select('.noxud'), { y: '+=90', duration: 0.35, ease: 'back.out(3)' }),
    },
    {
      seconds: 3.6,
      Picture: () => (
        <>
          <Backdrop color="#f6a6b2" />
          <Actor name="noxud" x={800} y={1000} scale={5.6} mood="smug" fullCheeks className="noxud" />
        </>
      ),
      // Slow chewing, without looking away.
      animate: (timeline, select) =>
        timeline.to(select('.noxud'), {
          scaleY: 0.975, transformOrigin: '50% 100%', duration: 0.3, repeat: 11, yoyo: true, ease: 'sine.inOut',
        }),
    },
    {
      seconds: 2.8,
      text: { az: 'böldüm.', en: 'i split it.' },
      textAfter: 1,
      Picture: () => (
        <>
          <Backdrop color="#ffd95e" table={table} />
          <Actor name="lale" x={330} y={760} scale={1.6} mood="shocked" />
          <Actor name="samo" x={1290} y={760} scale={1.6} mood="shocked" flip />
          <Actor name="noxud" x={960} y={760} scale={1.6} mood="smug" flip />
          <Plate x={680} y={790} />
        </>
      ),
    },
    {
      seconds: 2.8,
      Picture: () => (
        <>
          <Backdrop color="#d8432f" />
          <Actor name="samo" x={800} y={860} scale={2.5} mood="furious" className="samo" />
          {/* Without movement the steam would hide the picture, so it starts out invisible. */}
          <g opacity="0" className="steam">
            <SteamClouds />
          </g>
        </>
      ),
      animate: (timeline, select) => {
        timeline
          .to(select('.samo'), { x: '+=14', duration: 0.05, repeat: 30, yoyo: true, ease: 'none' })
          .set(select('.steam'), { opacity: 1 }, 1)
          .from(select('.cloud'), { attr: { r: 0 }, duration: 1.1, stagger: 0.05, ease: 'power1.out' }, 1)
      },
    },
    {
      seconds: 3,
      text: { az: 'dinq.', en: 'ding.' },
      textAfter: 1.9,
      Picture: () => (
        <>
          <Backdrop color="#ffd95e" table={table} />
          <Plate x={800} y={790}>
            <Bell />
          </Plate>
          <g opacity="0" className="steam">
            <SteamClouds />
          </g>
        </>
      ),
      animate: (timeline, select) => {
        timeline
          .set(select('.steam'), { opacity: 1 })
          .to(select('.cloud'), { attr: { r: 0 }, duration: 1, stagger: 0.03, ease: 'power1.in' })
          .to(
            select('.bell'),
            { rotation: 14, transformOrigin: '50% 0%', duration: 0.09, repeat: 5, yoyo: true },
            1.9,
          )
      },
    },
  ],
}
