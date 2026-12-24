import type { ReactNode, SVGProps } from 'react'

// The things that fill up the tea house. Every finished lesson brings one.
// They are all drawn in a box of 100 by 100 and stand on its bottom line. Hanging things hang
// from its top line.
export const thingNames = [
  'lamp', 'lantern', 'clock', 'picture', 'garland', 'rug', 'cat', 'teapot', 'plant', 'radio',
  'cushion', 'stool', 'books', 'vase', 'bird', 'chess', 'candle', 'umbrella', 'jar', 'pomegranate',
] as const
export type ThingName = (typeof thingNames)[number]

export const hangingThings: ThingName[] = ['lamp', 'lantern', 'clock', 'picture', 'garland', 'bird']

export const thingColors = {
  red: '#d8432f', yellow: '#ffc928', teal: '#5cbcb3', blue: '#5a93cf', pink: '#f08fa5',
  purple: '#8d60a9', green: '#6fa860', orange: '#f08c3a', cream: '#fff3d6',
}
export type ThingColor = keyof typeof thingColors

const wood = 'var(--wood-light)'
const cream = '#fff8e7'

const drawings: Record<ThingName, (color: string) => ReactNode> = {
  lamp: (color) => (
    <>
      <path d="M50 0 V38" />
      <path d="M38 78 a12 12 0 0 0 24 0 Z" fill="var(--yellow)" />
      <path d="M12 78 q4 -42 38 -42 t38 42 Z" fill={color} />
    </>
  ),
  lantern: (color) => (
    <>
      <path d="M50 0 V20 M38 20 h24" />
      <path d="M28 32 q22 -14 44 0 l6 46 q-28 14 -56 0 Z" fill={color} />
      <path d="M50 26 V84 M38 28 q-10 26 -4 55 M62 28 q10 26 4 55" fill="none" />
      <path d="M50 86 v12" />
    </>
  ),
  clock: (color) => (
    <>
      <path d="M50 0 V16" />
      <circle cx="50" cy="54" r="38" fill={color} />
      <circle cx="50" cy="54" r="27" fill={cream} />
      <path d="M50 38 V54 L62 60" fill="none" />
    </>
  ),
  picture: (color) => (
    <>
      <path d="M50 4 L24 24 M50 4 L76 24" />
      <path d="M8 24 h84 v64 h-84 Z" fill={wood} />
      <path d="M20 36 h60 v40 h-60 Z" fill={color} />
      <path d="M20 76 l18 -22 l12 12 l12 -16 l18 26 Z" fill={cream} />
    </>
  ),
  garland: (color) => (
    <>
      <path d="M0 12 Q50 62 100 12" fill="none" />
      <path d="M10 21 l22 13 l-16 16 Z M68 34 l22 -13 l-6 29 Z" fill={color} />
      <path d="M38 36 h24 l-12 26 Z" fill="var(--yellow)" />
    </>
  ),
  rug: (color) => (
    <>
      <path d="M4 100 l12 -34 h68 l12 34 Z" fill={color} />
      <path d="M22 92 l6 -18 h44 l6 18 Z" fill={cream} />
      <path d="M50 76 l14 7 l-14 7 l-14 -7 Z" fill="var(--teal)" />
    </>
  ),
  cat: (color) => (
    <>
      <path d="M74 96 q22 -4 16 -34 q-1 -8 -8 -4 q2 20 -12 20" fill={color} />
      <path d="M24 98 q-4 -40 24 -44 q30 2 28 44 Z" fill={color} />
      <path d="M20 44 l-2 -30 l18 12 q14 -5 26 0 l18 -12 l-2 30 q-4 22 -28 22 t-30 -22 Z" fill={color} />
      <path d="M31 42 q5 5 10 0 M56 42 q5 5 10 0 M44 52 l5 4 l5 -4" fill="none" />
      <path d="M40 98 v-14 M56 98 v-14" />
    </>
  ),
  teapot: (color) => (
    <>
      <path d="M78 52 q22 -6 16 14 q-4 14 -20 14" fill="none" />
      <path d="M24 74 q-14 -4 -20 -26 l12 -4 q4 12 14 14 Z" fill={color} />
      <path d="M20 68 q0 -28 32 -28 t32 28 q0 30 -32 30 t-32 -30 Z" fill={color} />
      <path d="M34 42 q18 -16 36 0 Z" fill={cream} />
      <circle cx="52" cy="28" r="6" fill={cream} />
      <path d="M52 58 l9 11 l-9 11 l-9 -11 Z" fill={cream} />
    </>
  ),
  plant: (color) => (
    <>
      <path d="M50 66 q-34 -2 -38 -36 q32 2 38 36 q-10 -36 8 -58 q18 24 -4 58 q8 -28 36 -28 q-4 28 -40 28 Z" fill="#6fa860" />
      <path d="M28 66 h44 l-6 33 h-32 Z" fill={color} />
    </>
  ),
  radio: (color) => (
    <>
      <path d="M66 44 L88 12" />
      <path d="M8 44 h84 q4 0 4 4 v46 q0 4 -4 4 h-84 q-4 0 -4 -4 v-46 q0 -4 4 -4 Z" fill={color} />
      <circle cx="32" cy="71" r="16" fill={cream} />
      <path d="M58 60 h26 M58 72 h26" />
      <circle cx="64" cy="85" r="4" fill={cream} />
      <circle cx="80" cy="85" r="4" fill={cream} />
    </>
  ),
  cushion: (color) => (
    <>
      <path d="M12 62 q38 -10 76 0 q-6 17 0 34 q-38 8 -76 0 q6 -17 0 -34 Z" fill={color} />
      <path d="M50 70 l12 9 l-12 9 l-12 -9 Z" fill={cream} />
    </>
  ),
  stool: (color) => (
    <>
      <path d="M26 58 L18 99 M74 58 L82 99 M24 80 H76" />
      <path d="M16 44 q34 -10 68 0 v12 q-34 8 -68 0 Z" fill={color} />
    </>
  ),
  books: (color) => (
    <>
      <path d="M12 82 h72 v16 h-72 Z" fill={color} />
      <path d="M20 66 h68 v16 h-68 Z" fill={cream} />
      <path d="M14 50 h60 v16 h-60 Z" fill="var(--teal)" />
      <path d="M26 82 v16 M34 66 v16 M28 50 v16" />
    </>
  ),
  vase: (color) => (
    <>
      <path d="M50 58 V26 M44 58 L28 32 M56 58 L74 34" />
      <circle cx="50" cy="18" r="11" fill="var(--yellow)" />
      <circle cx="26" cy="30" r="9" fill={cream} />
      <circle cx="76" cy="31" r="9" fill={cream} />
      <path d="M38 56 h24 q-4 10 8 20 q4 18 -10 23 h-20 q-14 -5 -10 -23 q12 -10 8 -20 Z" fill={color} />
    </>
  ),
  bird: (color) => (
    <>
      <path d="M50 0 V12" />
      <path d="M18 92 V48 q0 -36 32 -36 t32 36 V92 Z" fill="#fff" fillOpacity="0.35" />
      <path d="M34 92 V20 M66 92 V20 M12 92 h76" fill="none" />
      <path d="M34 66 q2 -20 20 -18 q10 2 10 10 l8 3 l-8 4 q-4 14 -18 12 q-8 0 -16 5 Z" fill={color} />
      <circle cx="56" cy="58" r="2" />
    </>
  ),
  chess: (color) => (
    <>
      <path d="M6 82 h88 v16 h-88 Z" fill={wood} />
      <path d="M22 82 q8 -14 4 -26 h12 q-4 12 4 26 Z" fill={color} />
      <circle cx="32" cy="48" r="9" fill={color} />
      <path d="M58 82 q8 -20 4 -34 h16 q-4 14 4 34 Z" fill={cream} />
      <path d="M58 48 v-14 l8 6 l4 -10 l4 10 l8 -6 v14 Z" fill={cream} />
    </>
  ),
  candle: (color) => (
    <>
      <path d="M50 10 q16 18 0 28 q-16 -10 0 -28 Z" fill="var(--yellow)" />
      <path d="M50 38 v8" />
      <path d="M36 46 h28 v40 h-28 Z" fill={color} />
      <path d="M18 86 h64 q-4 12 -20 12 h-24 q-16 0 -20 -12 Z" fill={wood} />
    </>
  ),
  umbrella: (color) => (
    <>
      <path d="M50 34 V84 q0 12 12 12 t10 -12" fill="none" />
      <path d="M4 56 q4 -44 46 -44 t46 44 q-10 -10 -23 0 q-12 -10 -23 0 q-11 -10 -23 0 q-12 -10 -23 0 Z" fill={color} />
      <path d="M50 12 V4" />
    </>
  ),
  jar: (color) => (
    <>
      <path d="M20 98 V44 q0 -10 10 -10 h40 q10 0 10 10 V98 Z" fill={color} />
      <path d="M26 18 h48 v16 h-48 Z" fill={wood} />
      <path d="M32 54 h36 v26 h-36 Z" fill={cream} />
    </>
  ),
  pomegranate: (color) => (
    <>
      <path d="M40 34 l-6 -20 l12 8 l6 -14 l6 14 l12 -8 l-6 20 Z" fill={color} />
      <circle cx="52" cy="64" r="34" fill={color} />
      <path d="M34 58 q2 -12 14 -14" fill="none" stroke={cream} />
    </>
  ),
}

type ThingProps = SVGProps<SVGSVGElement> & { name: ThingName; color: ThingColor }

export function Thing({ name, color, ...svg }: ThingProps) {
  return (
    <svg viewBox="-3 -3 106 106" aria-hidden="true" {...svg}>
      <g className="scenery-line thing-line" fill="none">
        {drawings[name](thingColors[color])}
      </g>
    </svg>
  )
}
