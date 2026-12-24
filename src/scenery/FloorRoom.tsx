import type { ReactNode, SVGProps } from 'react'
import { TeaGlass } from './TeaGlass'

// What stands in every room. The floor of each room is at y = 100, and the left side stays free
// for the sign with the name. On a phone only the right part of the drawing is visible.
const things: Record<number, ReactNode> = {
  // 1: the entrance
  1: (
    <>
      <path d="M296 64 h130 v36 h-130 Z" fill="var(--wood)" />
      <path d="M288 56 h146 v11 h-146 Z" fill="var(--wood-light)" />
      <path d="M320 74 v20 M352 74 v20 M384 74 v20 M410 74 v20" opacity="0.5" />
      <TeaGlass x={316} y={57} scale={0.5} />
      <TeaGlass x={410} y={57} scale={0.5} />
      <path d="M340 56 v-20 h44 v20 Z" fill="var(--red)" />
      <path d="M344 36 l6 -14 h24 l6 14 Z" fill="#fff8e7" />
      <path d="M350 46 h8 M366 46 h8" stroke="#fff8e7" />
      <path d="M452 24 h24 M456 24 v10 M472 24 v16" />
      <path d="M466 40 h14 l6 26 h-24 Z" fill="var(--teal)" />
      <path d="M500 100 V46 q0 -28 36 -28 t36 28 V100 Z" fill="#ffd23f" />
      <path d="M500 100 V46 q0 -28 24 -28 V100 Z" fill="var(--red)" />
      <circle cx="514" cy="64" r="3" fill="var(--ink)" />
      <path d="M548 40 q10 -6 16 4 v18 h-16 Z" fill="var(--sky)" />
    </>
  ),
  // 2: jars with labels, numbered hooks and a pile of plates
  2: (
    <>
      <path d="M288 26 h150" strokeWidth="6" />
      {[0, 1, 2, 3].map((number) => (
        <g key={number} transform={`translate(${306 + number * 38} 26)`}>
          <path d="M0 0 v10" />
          <path d="M-9 10 h18 v12 q0 6 -9 6 t-9 -6 Z" fill={number === 2 ? 'var(--red)' : '#fff8e7'} />
          <path d="M9 13 q8 0 7 6 q-2 5 -8 4" fill="none" />
        </g>
      ))}
      <path d="M300 76 h112 v9 h-112 Z M312 85 v15 M400 85 v15" fill="var(--wood-light)" />
      <path d="M322 76 h34 M324 71 h30 M322 66 h34 M324 61 h30" stroke="#fff8e7" strokeWidth="4" />
      <TeaGlass x={391} y={77} scale={0.42} />
      <path d="M474 66 h120 v8 h-120 Z" fill="var(--wood-light)" />
      {['a', 'b', 'c'].map((name, index) => (
        <g key={name} transform={`translate(${494 + index * 39} 66)`}>
          <path d="M-14 0 v-28 q0 -6 6 -6 h16 q6 0 6 6 v28 Z" fill={['#ffc928', '#fff8e7', '#e8745a'][index]} />
          <path d="M-11 -40 h22 v7 h-22 Z" fill="var(--wood)" />
          <rect x="-9" y="-24" width="18" height="15" rx="2" fill="#fff" />
          <text y="-12" textAnchor="middle" className="scenery-text">
            {name}
          </text>
        </g>
      ))}
      <path d="M486 74 v26 M582 74 v26" />
    </>
  ),
  // 3: the order book and the customer book, and drawers for everything
  3: (
    <>
      <path d="M286 100 V60 h134 v40" fill="var(--wood)" />
      <path d="M278 54 h150 v10 h-150 Z" fill="var(--wood-light)" />
      <path d="M298 52 q26 -14 52 -2 q26 -12 54 2 v-22 q-28 -12 -54 0 q-26 -12 -52 0 Z" fill="#fff8e7" />
      <path d="M350 30 v20 M308 36 h30 M308 43 h26 M362 36 h30 M362 43 h22" strokeWidth="2.5" />
      <path d="M446 100 V30 h16 v70 Z" fill="var(--teal)" />
      <path d="M462 100 V40 h12 v60 Z" fill="var(--red)" />
      <path d="M490 14 h100 v86 h-100 Z" fill="var(--wood)" />
      {[0, 1, 2].map((row) =>
        [0, 1].map((column) => (
          <g key={`${row}${column}`} transform={`translate(${496 + column * 46} ${20 + row * 26})`}>
            <rect width="42" height="22" rx="3" fill="var(--wood-light)" />
            <path d="M14 13 h14" strokeWidth="4" />
          </g>
        )),
      )}
    </>
  ),
  // 4: a spider who knows everything about the web
  4: (
    <>
      <path d="M300 74 h120 v9 h-120 Z M314 83 v17 M406 83 v17" fill="var(--wood-light)" />
      <path d="M336 44 h52 v28 h-52 Z" fill="#2b3a55" />
      <path d="M326 72 h72 v5 h-72 Z" fill="#fff8e7" />
      <path d="M348 54 l-5 5 l5 5 M376 54 l5 5 l-5 5" stroke="#ffc928" fill="none" />
      <circle cx="450" cy="58" r="20" fill="#8fd3ee" />
      <path d="M430 58 h40 M450 38 q-14 20 0 40 q14 -20 0 -40" fill="none" strokeWidth="2.5" />
      <path d="M450 78 v22 M438 100 h24" />
      <g stroke="#fff" strokeWidth="2.5" fill="none">
        <path d="M600 0 L508 14 M600 0 L526 56 M600 0 L566 84 M600 0 V92 M600 0 L496 -6" />
        <path d="M560 5 q0 20 14 24 q8 14 26 10 M534 9 q0 30 22 34 q12 24 44 18 M512 12 q2 44 32 48 q18 30 56 22" />
      </g>
      <g transform="translate(8 0)">
        <g className="scenery-spider">
          <path d="M528 -10 V50" stroke="#fff" strokeWidth="2.5" />
          <path d="M516 58 l-12 -8 M514 66 l-14 2 M518 74 l-10 9 M540 58 l12 -8 M542 66 l14 2 M538 74 l10 9" fill="none" />
          <circle cx="528" cy="65" r="15" fill="#6a3543" />
          <circle cx="522" cy="62" r="5" fill="#fff" />
          <circle cx="535" cy="62" r="5" fill="#fff" />
          <path d="M523 62 v.1 M534 62 v.1" strokeWidth="4" />
        </g>
      </g>
    </>
  ),
  // 5: packed tea sets that work on any table
  5: (
    <>
      <path d="M280 76 h160 v12 h-160 Z" fill="#6b625b" />
      <path d="M296 82 v.1 M328 82 v.1 M360 82 v.1 M392 82 v.1 M424 82 v.1" stroke="#fff8e7" strokeWidth="6" />
      <path d="M292 88 v12 M428 88 v12" />
      {[300, 384].map((x) => (
        <g key={x}>
          <path d={`M${x} 40 h44 v36 h-44 Z`} fill="var(--yellow)" />
          <path d={`M${x + 16} 40 v36 M${x + 28} 40 v36`} strokeWidth="2.5" />
        </g>
      ))}
      <path d="M362 0 v18 M350 18 h24 l-4 10 h-16 Z" fill="var(--red)" />
      <path d="M466 60 h56 v40 h-56 Z" fill="var(--teal)" />
      <path d="M526 60 h56 v40 h-56 Z" fill="var(--yellow)" />
      <path d="M494 20 h56 v40 h-56 Z" fill="var(--wood-light)" />
      <TeaGlass x={494} y={96} scale={0.52} />
      <TeaGlass x={554} y={96} scale={0.52} />
      <TeaGlass x={522} y={56} scale={0.52} />
    </>
  ),
  // 6: the workshop where a tea robot is nearly finished
  6: (
    <>
      <path d="M296 14 h92 v56 h-92 Z" fill="#3b6fb0" />
      <path d="M312 56 v-22 h24 v22 Z M336 38 q14 0 12 10 q-2 6 -12 6 M360 26 h16 M360 36 h16 M360 46 h10" stroke="#fff" fill="none" strokeWidth="2.5" />
      <path d="M406 72 h52 v8 h-52 Z M414 80 v20 M450 80 v20" fill="var(--wood-light)" />
      <path d="M422 72 l4 -22 h12 l4 22 Z" fill="var(--red)" />
      <path d="M478 82 h108 v9 h-108 Z M490 91 v9 M574 91 v9" fill="var(--wood-light)" />
      <g transform="translate(6 0)">
        <path d="M508 82 V46 q0 -14 24 -14 t24 14 V82 Z" fill="#b9c4cc" />
        <path d="M532 32 v-12" />
        <circle className="scenery-lamp-light" cx="532" cy="16" r="6" fill="#ffd23f" />
        <circle cx="522" cy="50" r="6" fill="#fff" />
        <path d="M538 50 h10 M522 50 v.1" strokeWidth="4" />
        <path d="M520 68 h24 M526 64 v8 M534 64 v8" strokeWidth="2.5" />
        <path d="M556 56 q20 -4 20 12 M508 58 q-18 -2 -16 -16" fill="none" />
      </g>
    </>
  ),
  // 7: two chairs, a mirror and the only suit in the house
  7: (
    <>
      <path d="M306 100 V56 M306 78 h26 v22" fill="none" strokeWidth="7" />
      <path d="M306 100 V56 M306 78 h26 v22" fill="none" stroke="var(--wood-light)" />
      <path d="M430 100 V56 M430 78 h-26 v22" fill="none" strokeWidth="7" />
      <path d="M430 100 V56 M430 78 h-26 v22" fill="none" stroke="var(--wood-light)" />
      <path d="M344 70 h48 M368 70 v30 M354 100 h28" fill="none" strokeWidth="6" />
      <TeaGlass x={358} y={68} scale={0.5} />
      <TeaGlass x={380} y={68} scale={0.5} />
      <circle cx="486" cy="34" r="20" fill="#fff8e7" />
      <path d="M486 34 v-11 M486 34 l8 5" />
      <path d="M560 12 q0 -8 6 -6 M566 12 l-26 14 M566 12 l26 14" fill="none" />
      <path d="M540 26 q26 -12 52 0 v54 h-52 Z" fill="#33415f" />
      <path d="M556 20 l10 14 l10 -14 Z" fill="#fff" />
      <path d="M566 34 l5 8 l-5 22 l-5 -22 Z" fill="var(--red)" />
    </>
  ),
}

type FloorRoomProps = SVGProps<SVGSVGElement> & { number: number }

export function FloorRoom({ number, ...svg }: FloorRoomProps) {
  return (
    <svg viewBox="0 0 600 100" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" {...svg}>
      <g className="scenery-line scenery-line-thin">
        <path d="M-400 94 H1000 V104 H-400 Z" fill="var(--wall-shade)" stroke="none" />
        {things[number]}
      </g>
    </svg>
  )
}
