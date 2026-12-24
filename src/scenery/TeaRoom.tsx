import type { ReactNode } from 'react'
import { Window } from './Window'

type TeaRoomProps = {
  // Whoever stands behind the counter.
  behind: ReactNode
  // Everything on the counter. Its back edge is at y = 455 and its front edge at y = 495.
  children: ReactNode
  // Whoever sits on the left and on the right. On a wide screen they move a bit further out.
  left: ReactNode
  right: ReactNode
}

// The big room for opening scenes. A phone only shows x from -200 to 200, so the scene happens
// there. The rest of the room is decoration for wider screens.
export function TeaRoom({ behind, left, right, children }: TeaRoomProps) {
  return (
    <svg className="tea-room" viewBox="-960 0 1920 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <Window x={-318} y={120} width={176} height={209} />
      <Window x={560} y={120} width={176} height={209} />

      <g className="scenery-line">
        {/* lamps */}
        {[-430, 440].map((x) => (
          <g key={x} className="scenery-hanging">
            <path d={`M${x} 0 V110`} />
            <path d={`M${x - 40} 150 q6 -42 40 -42 t40 42 Z`} fill="var(--red)" />
            <path d={`M${x - 12} 152 a12 12 0 0 0 24 0 Z`} fill="var(--yellow)" />
          </g>
        ))}

        {/* a carpet on the wall */}
        <g transform="translate(-590 150)">
          <path d="M0 0 h112 v190 h-112 Z" fill="var(--red)" />
          <path d="M12 12 h88 v166 h-88 Z" fill="#33415f" />
          <path d="M56 26 l30 34 l-30 34 l-30 -34 Z M56 96 l30 34 l-30 34 l-30 -34 Z" fill="var(--yellow)" />
          <path d="M56 46 l12 14 l-12 14 l-12 -14 Z M56 116 l12 14 l-12 14 l-12 -14 Z" fill="var(--red)" />
          <path d="M8 190 v12 M24 190 v12 M40 190 v12 M56 190 v12 M72 190 v12 M88 190 v12 M104 190 v12" />
        </g>

        {/* the shelf with the jars */}
        <g transform="translate(118 0)">
          <path d="M0 236 h280 v14 h-280 Z" fill="var(--wood-light)" />
          <path d="M24 250 v18 l16 -18 M256 250 v18 l-16 -18" fill="var(--wood)" />
          <path d="M18 236 v-48 q0 -8 8 -8 h34 q8 0 8 8 v48 Z" fill="#e8745a" />
          <path d="M22 168 h42 v12 h-42 Z" fill="var(--wood)" />
          <path d="M84 236 v-62 q0 -8 8 -8 h28 q8 0 8 8 v62 Z" fill="var(--yellow)" />
          <path d="M88 154 h36 v12 h-36 Z" fill="var(--wood)" />
          <path d="M150 236 v-36 q0 -8 8 -8 h40 q8 0 8 8 v36 Z" fill="#fff8e7" />
          <path d="M154 180 h48 v12 h-48 Z" fill="var(--wood)" />
          <path d="M226 236 q-10 -34 8 -34 h14 q18 0 8 34 Z" fill="var(--wood)" />
          <path d="M241 200 q-4 -34 -26 -38 M241 200 q0 -40 6 -50 M241 200 q4 -30 28 -34" fill="none" stroke="var(--ink)" strokeWidth="12" />
          <path d="M241 200 q-4 -34 -26 -38 M241 200 q0 -40 6 -50 M241 200 q4 -30 28 -34" fill="none" stroke="#5c9c5f" strokeWidth="5" />
        </g>

        {/* the door to the stairs, and a coat hook with nothing on it */}
        <path d="M-860 430 V190 q0 -60 70 -60 t70 60 V430 Z" fill="var(--yellow)" />
        <path d="M-840 430 V200 q0 -48 50 -48 t50 48 V430 Z" fill="var(--wood)" />
        <circle cx="-756" cy="300" r="8" fill="var(--yellow)" />
        <path d="M800 170 h110 M820 170 v24 M855 170 v24 M890 170 v24" strokeWidth="9" />
      </g>

      {behind}

      <g className="scenery-line">
        <path d="M-980 428 H980 V508 H-980 Z" fill="var(--wood-light)" />
        <path d="M-900 452 h160 M-700 476 h120 M-420 448 h110 M330 470 h150 M560 446 h120 M760 478 h140" stroke="var(--wood)" />
        <path d="M-980 508 H980 V620 H-980 Z" fill="var(--wood-dark)" />
        {/* a row of carpet diamonds along the front */}
        {[130, 190, 250, 310, 370, 430, 490, 550, 610, 670, 730, 790, 850, 910].flatMap((x, index) =>
          // The same diamond on both sides. The middle stays free for the buttons.
          [-x, x].map((place) => (
            <path
              key={place}
              d={`M${place} 528 l22 26 l-22 26 l-22 -26 Z`}
              fill={index % 2 === 0 ? 'var(--red)' : 'var(--yellow)'}
            />
          )),
        )}
      </g>

      <g className="tea-room-left">{left}</g>
      <g className="tea-room-right">{right}</g>
      {children}
    </svg>
  )
}
