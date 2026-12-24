import { useId, type ReactNode } from 'react'
import type { Mood } from './mood'

export type P = [number, number]
export type Tones = { base: string; shade: string; light: string; line: string }
export type Iris = { dark: string; mid: string; light: string; pupil: string }

export const stroke = (color: string, width = 3) =>
  ({ stroke: color, strokeWidth: width, strokeLinejoin: 'round', strokeLinecap: 'round' }) as const

export const mouthLineColor = '#7a2a2a'
export const water = { base: '#d6f3ff', line: '#7fc0d8' }

/* ---------- eyes ---------- */

export type EyeLook = {
  top?: number // height of the upper lid, bigger is more open
  bottom?: number
  inner?: number // how low the two corners are
  outer?: number
  look?: P
  iris?: number // size of the iris
  lash?: number // how thick the lash line is
  star?: boolean // a sparkle in place of the round highlight
  wet?: boolean // a rim of tears inside the lower lid
}
export type EyeProps = EyeLook & {
  x: number; y: number
  side: 1 | -1 // which way the outer corner points
  w?: number; h?: number
  color: Iris
  lashColor?: string
  flick?: boolean // the long lash at the outer corner
}

// One eye: white, iris in three tones, pupil, highlights, then the lash line on top.
export function Eye(p: EyeProps) {
  const id = 'e' + useId().replace(/\W/g, '')
  const { top = 23, bottom = 22, inner = 0, outer = -1, look = [0, 0], iris = 1.13, w = 1, h = 1, lash = 1, flick = true, lashColor = '#3d201c' } = p
  const shape = `M-13 ${inner} C-15 ${-top} 14 ${-top} 14 ${outer} C15 ${bottom} -13 ${bottom} -13 ${inner} Z`
  const corner = flick ? `L20 ${outer - 8.5} Q19 ${outer - 1} 14.5 ${outer + 3}` : `Q16.5 ${outer} 14.5 ${outer + 3}`
  const lashes = `M-14 ${inner + 1} C-16 ${-top - 2 * lash} 12 ${-top - 5 * lash} 15.5 ${outer - 5} ${corner} C13 ${-top + 1.5} -13 ${-top + 0.5} -13 ${inner + 1} Z`
  const lid = -top * 0.75
  const low = bottom * 0.75
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${w} ${h})`}>
      <defs>
        <clipPath id={id + 'c'}><path d={shape} transform={`scale(${p.side} 1)`} /></clipPath>
        <linearGradient id={id + 'g'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.1" stopColor={p.color.dark} />
          <stop offset="0.55" stopColor={p.color.mid} />
          <stop offset="1" stopColor={p.color.light} />
        </linearGradient>
      </defs>
      <path d={shape} transform={`scale(${p.side} 1)`} fill="#fffdf8" />
      <g clipPath={`url(#${id}c)`}>
        <g transform={`translate(${look[0]} ${look[1]}) scale(${iris})`}>
          <ellipse rx="11.6" ry="15.4" fill={p.color.dark} />
          <ellipse rx="10.2" ry="14" fill={`url(#${id}g)`} />
          <ellipse cy="8.5" rx="6.6" ry="4.4" fill={p.color.light} opacity="0.75" />
          <ellipse cy="-0.5" rx="5" ry="7.4" fill={p.color.pupil} />
        </g>
        {/* the shadow of the upper lid */}
        <path d={`M-20 -30 H20 V${lid + 7} Q0 ${lid + 1} -20 ${lid + 7} Z`} fill="#4a2540" opacity="0.28" />
        <g transform={`translate(${look[0] * 0.8} ${look[1] * 0.8 + (24 - top) * 0.35}) scale(${Math.max(iris, 0.72)})`} fill="#fff">
          {p.star
            ? <path d="M-4.5 -14 Q-3.5 -9 1.5 -8 Q-3.5 -7 -4.5 -1 Q-5.5 -7 -10 -8 Q-5.5 -9 -4.5 -14 Z" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
            : <ellipse cx="-4.4" cy="-6.6" rx="4.6" ry="5.4" transform="rotate(12 -4 -7)" />}
          <circle cx="5.2" cy="6" r="2.5" />
          <circle cx="4.8" cy="-8.2" r="1.4" opacity="0.9" />
        </g>
        {p.wet && <path d={`M-18 ${low - 6} q4 -3.5 8 -.5 t8 0 t8 -.5 t12 0 V${low + 8} H-18 Z`} fill={water.base} {...stroke(water.line, 1.5)} />}
      </g>
      <path d={lashes} transform={`scale(${p.side} 1)`} fill={lashColor} />
    </g>
  )
}

// A closed eye: curved up when happy, down when asleep.
export function ClosedEye({ x, y, side, w = 1, up, color = '#3d201c', flick = true }: { x: number; y: number; side: 1 | -1; w?: number; up: boolean; color?: string; flick?: boolean }) {
  const d = up
    ? flick
      ? 'M-16 5 C-11 -15 11 -16 17 1 L22 -2 Q21 5 17 6 C10 -8 -5 -7 -12 6 C-13 8 -17 8 -16 5 Z'
      : 'M-16 5 C-12 -15 12 -15 16.5 4 C17 8 13.5 8.5 12.5 6 C7 -7 -6 -7 -12 6 C-13 8 -17 8 -16 5 Z'
    : flick
      ? 'M-15 2 C-9 14 9 14 16 0 Q21 -1 21 5 L17 4 C11 19 -10 19 -16.5 4 C-17.5 1 -16 0 -15 2 Z'
      : 'M-15 2 C-9 14 9 14 15 2 C16.5 0 18.5 1.5 17 4 C11 19 -10 19 -16.5 4 C-17.5 1 -16 0 -15 2 Z'
  return <path d={d} transform={`translate(${x} ${y}) scale(${w * side} ${w})`} fill={color} />
}

type EyePlace = { x: number; y: number; side: 1 | -1; w: number; h: number }

// How the two eyes look in every mood. Characters can change single moods.
export type Look = 'up' | 'down' | EyeLook
export const looks: Record<Mood, [Look, Look]> = {
  calm: [{ top: 22, look: [-0.8, 0.8] }, { top: 22, look: [-0.8, 0.8] }],
  happy: ['up', 'up'],
  smug: [{ top: 11, inner: -1, outer: -3, look: [3, 1.5], lash: 0.4 }, { top: 13, inner: -1, outer: -3, look: [3, 1.5], lash: 0.4 }],
  shocked: [{ top: 27, bottom: 24, iris: 0.93, look: [0, 0.5], lash: 0.7 }, { top: 27, bottom: 24, iris: 0.93, look: [0, 0.5], lash: 0.7 }],
  crying: [{ top: 21, inner: -5, outer: 3, look: [0, -0.5], iris: 1.16, wet: true }, { top: 21, inner: -5, outer: 3, look: [0, -0.5], iris: 1.16, wet: true }],
  furious: [{ top: 16, inner: 5, outer: -7, look: [0, 1], iris: 1.02, lash: 0.7 }, { top: 16, inner: 5, outer: -7, look: [0, 1], iris: 1.02, lash: 0.7 }],
  sleepy: ['down', { top: 6, inner: 0, outer: 6, look: [0, 5], lash: 0.4 }],
  asleep: ['down', 'down'],
  loving: [{ top: 25, bottom: 23, iris: 1.2, look: [0, 1], star: true }, { top: 25, bottom: 23, iris: 1.2, look: [0, 1], star: true }],
}

export function Eyes({ mood, first, second, color, lashColor, flick = true, own = {} }: {
  mood: Mood; first: EyePlace; second: EyePlace; color: Iris; lashColor?: string; flick?: boolean
  own?: Partial<Record<Mood, [Look, Look]>>
}) {
  const pair = own[mood] ?? looks[mood]
  const blinks = pair.every((look) => typeof look === 'object')
  return (
    <g className={blinks ? 'cast-eyes' : undefined}>
      {[first, second].map((place, i) => {
        const look = pair[i]
        return typeof look === 'string'
          ? <ClosedEye key={i} x={place.x} y={place.y + (look === 'up' ? 0 : 3)} side={place.side} w={place.w * 0.86} up={look === 'up'} color={lashColor} flick={flick} />
          : <Eye key={i} {...place} {...look} color={color} lashColor={lashColor} flick={flick} />
      })}
    </g>
  )
}

/* ---------- small face parts ---------- */

export const Line = ({ d, color = mouthLineColor, width = 2.6 }: { d: string; color?: string; width?: number }) => <path d={d} fill="none" {...stroke(color, width)} />

export const OpenMouth = ({ d, tongue }: { d: string; tongue?: string }) => (
  <>
    <path d={d} fill="#a83f49" {...stroke(mouthLineColor, 2.4)} />
    {tongue && <path d={tongue} fill="#f3938c" />}
  </>
)

// The normal mouth and an open one that take turns while the character talks.
export function Mouth({ talking, x, y, children }: { talking: boolean; x: number; y: number; children: ReactNode }) {
  return (
    <>
      <g className={talking ? 'cast-mouth-rest' : undefined}>{children}</g>
      {talking && (
        <g className="cast-mouth-open">
          <g transform={`translate(${x} ${y})`}><OpenMouth d="M-8 -5 Q0 -9 8 -5 C8 5 -7 6 -8 -5 Z" tongue="M-5 .5 Q1 -3.5 5.5 .5 Q1 4 -5 .5 Z" /></g>
        </g>
      )}
    </>
  )
}

export const Blush = ({ at, color = '#f58f7c', opacity = 0.5, rx = 11, ry = 7 }: { at: P[]; color?: string; opacity?: number; rx?: number; ry?: number }) => (
  <g fill={color} opacity={opacity}>{at.map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={rx} ry={ry} />)}</g>
)

export function Freckles({ x, y }: { x: number; y: number }) {
  return (
    <g fill="#b9623e">
      <circle cx={x - 6.5} cy={y} r="1.9" /><circle cx={x} cy={y + 3} r="1.9" /><circle cx={x + 6} cy={y - 0.6} r="1.9" />
    </g>
  )
}

/* ---------- things that show a feeling ---------- */

export function Drop({ x, y, s = 1, turn = 0 }: { x: number; y: number; s?: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
      <path d="M0 -9 C2 -4 7 -1 7 4.5 A7 7 0 0 1 -7 4.5 C-7 -1 -2 -4 0 -9 Z" fill={water.base} {...stroke(water.line, 1.7 / s)} />
      <ellipse cx="-2.5" cy="2.5" rx="1.7" ry="2.6" fill="#fff" />
    </g>
  )
}

// One stream down a cheek that ends in a fat drop. x, y is the lower lid.
export const Stream = ({ x, y, long = 18, turn = 0 }: { x: number; y: number; long?: number; turn?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <path d={`M-2.5 0 C-3 ${long * 0.5} -6.5 ${long * 0.7} -6.5 ${long} A6.5 6.5 0 0 0 6.5 ${long} C6.5 ${long * 0.7} 3 ${long * 0.5} 2.5 0`} fill={water.base} {...stroke(water.line, 1.7)} />
    <ellipse cx="-2" cy={long + 0.5} rx="1.6" ry="2.6" fill="#fff" />
  </g>
)

// A sleep bubble. x, y is the nostril.
export const Bubble = ({ x, y, r = 11 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="cast-bubble">
      <path d={`M0 0 C-1 ${r * 0.3} ${-r * 0.2} ${r * 0.3} ${-r * 0.3} ${r * 0.35} A${r} ${r} 0 1 0 ${r * 0.1} ${r * 0.75} C${r * 0.1} ${r * 0.5} 2 ${r * 0.3} 0 0 Z`} fill="#e4f7ff" opacity="0.9" {...stroke(water.line, 1.9)} />
      <path d={`M${-r * 1.55} ${r * 1.1} q0 ${-r * 0.5} ${r * 0.45} ${-r * 0.65}`} fill="none" {...stroke('#fff', 2.6)} />
    </g>
  </g>
)

// Steam that starts at the head and grows as it flies away.
export function Steam({ x, y, flip = 1, s = 1, turn = 0 }: { x: number; y: number; flip?: 1 | -1; s?: number; turn?: number }) {
  const puffs = [[0, 0, 4], [9, -5, 6], [20, -9, 8], [15, -18, 7], [27, -19, 7.5]]
  return (
    <g transform={`translate(${x} ${y}) scale(${flip * s} ${s}) rotate(${turn})`}>
      <g className="cast-puff">
        {puffs.map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} fill="none" {...stroke('#b08d80', 4.4 / s)} />)}
        {puffs.map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} fill="#fffdf8" />)}
        <path d="M15 -7 q5 4 9 -1" fill="none" {...stroke('#e4d3c8', 2)} />
      </g>
    </g>
  )
}

export const Heart = ({ x, y, s = 1, turn = 0 }: { x: number; y: number; s?: number; turn?: number }) => (
  <path d="M0 9 C-13 1 -11 -10 -4 -9 Q0 -8 1 -4 Q4 -9 8 -8 C15 -6 10 5 0 9 Z" transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`} fill="#ee5f62" {...stroke('#a63a45', 2 / s)} />
)

// Tea in an armudu glass. x, y is the middle of its waist.
export const Tea = ({ x, y, s = 1.4 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="cast-steam" d="M-4 -23 C-7 -26 -1 -29 -4 -33 M4 -23 C1 -26 7 -29 4 -33" fill="none" {...stroke('#fffdf8', 2.4)} />
    <path d="M-12 -20 H12 C12 -8 5 -6 6 0 C7 7 12 9 11 19 Q0 24 -11 19 C-12 9 -7 7 -6 0 C-5 -6 -12 -8 -12 -20 Z" fill="#eafaf6" {...stroke('#6b4a3c', 2)} />
    <path d="M-10 -13 H10 C9 -7 3.5 -5 4.5 1 C5 8 10 10 9.5 17.5 Q0 21 -9.5 17.5 C-10 10 -5 8 -4.5 1 C-3.5 -5 -9 -7 -10 -13 Z" fill="#c24a22" />
    <path d="M-6.5 -10 Q-6 -6 -3 -4 M-6.5 15 Q-6.5 10 -4 8" fill="none" {...stroke('#ff9f63', 2)} />
  </g>
)

/* ---------- clothes, arms and legs ---------- */

// Cloth with a shadow along its right and lower edge: the same shape again, moved up and left.
export function Cloth({ d, by = '-7 -7', tones, children }: { d: string; by?: string; tones: Tones; children?: ReactNode }) {
  const id = 'c' + useId().replace(/\W/g, '')
  return (
    <>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill={tones.shade} />
      <g clipPath={`url(#${id})`}>
        <path d={d} transform={`translate(${by})`} fill={tones.base} stroke={tones.base} strokeWidth="4" />
        {children}
      </g>
      <path d={d} fill="none" {...stroke(tones.line)} />
    </>
  )
}

// An arm goes from the shoulder over the elbow to the wrist. `flop` is an empty sleeve end that hangs over.
export type Arm = { shoulder: P; elbow: P; wrist: P; hand?: 'open' | 'fist' | 'none' | 'flop'; thumb?: 1 | -1; front?: boolean }
export type SleeveLook = {
  cloth: Tones; skin: Tones; cuff?: Tones
  paint?: string // a pattern over the cloth
  glove?: Tones
  loose?: number // 1 fits, 1.3 is far too wide
  hidden?: number // how far the hand stays inside the sleeve
}

const between = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

// The middle line of an arm: straight, a wide bend at the elbow, straight again.
function armLine({ shoulder, elbow, wrist }: Arm): P[] {
  const from = between(shoulder, elbow, 0.4)
  const to = between(wrist, elbow, 0.45)
  const bend = Array.from({ length: 13 }, (_, i) => between(between(from, elbow, i / 12), between(elbow, to, i / 12), i / 12))
  return [shoulder, ...bend, wrist]
}

const cuffShape = 'M-14 -5 Q0 -8 14 -5 Q17 -4 16.5 2 Q16.5 6.5 13.5 7 Q0 10.5 -13.5 7 Q-16.5 6.5 -16.5 2 Q-17 -4 -14 -5 Z'

export function Sleeve({ part = 'all', cloth, skin, cuff = cloth, paint, glove, loose = 1, hidden = 0, ...arm }: Arm & SleeveLook & { part?: 'all' | 'forearm' }) {
  const { wrist, hand = 'open', thumb = 1 } = arm
  const points = armLine(arm)
  const [bx, by] = points[points.length - 2]
  const turn = (Math.atan2(wrist[1] - by, wrist[0] - bx) * 180) / Math.PI - 90
  // in front of the face only the lower half of the arm is drawn again; its outline starts a bit later, so no seam shows
  const outline = `M${(part === 'all' ? points : points.slice(9)).join(' L')}`
  const fill = `M${(part === 'all' ? points : points.slice(7)).join(' L')}`
  const palm = glove ?? skin
  const end = glove ?? cuff
  const width = 23
  const wide = 15 * loose
  const flare = `M-11.5 -26 C-12 -16 ${-wide} -10 ${-wide} 0 H${wide} C${wide} -10 12 -16 11.5 -26`
  const out = wrist[0] < 98 ? -1 : 1
  return (
    <g fill="none" strokeLinejoin="round">
      <path d={outline} stroke={cloth.line} strokeWidth={width + 6} />
      <g transform={`translate(${wrist[0]} ${wrist[1]}) rotate(${turn.toFixed(1)})`}><path d={flare} {...stroke(cloth.line, 6)} strokeLinecap="butt" /></g>
      <path d={fill} stroke={cloth.base} strokeWidth={width} />
      <g transform={`translate(${wrist[0]} ${wrist[1]}) rotate(${turn.toFixed(1)})`}><path d={flare} fill={cloth.base} /></g>
      {paint && <path d={fill} stroke={paint} strokeWidth={width} />}
      {hand === 'flop' ? (
        <g transform={`translate(${wrist[0]} ${wrist[1]}) scale(${out} 1)`}>
          <path d="M-18 6 C-20 -16 2 -30 20 -20 C36 -10 36 10 36 26 L6 27 C8 16 6 10 0 8 Z" fill={cloth.base} />
          <path d="M-18 6 C-20 -16 2 -30 20 -20 C36 -10 36 10 36 26 L6 27 C8 16 6 10 0 8" {...stroke(cloth.line)} />
          <path d="M8 -9 Q18 -6 20 6" {...stroke(cloth.line, 2)} />
          <g transform={`translate(21 26) rotate(-2) scale(${loose})`}><path d={cuffShape} fill={end.light} {...stroke(end.line, 2.8 / loose)} /><path d="M-11 6 Q0 1.5 11 6 Q0 10 -11 6 Z" fill={end.line} /></g>
        </g>
      ) : (
        <g transform={`translate(${wrist[0]} ${wrist[1]}) rotate(${turn.toFixed(1)}) scale(${thumb} 1)`}>
          {hand !== 'none' && (
            <g transform={`translate(0 ${-hidden})`}>
              <path
                d={hand === 'open'
                  ? 'M-10 2 C-14 13 -11 27 0 27.5 C6 27.5 10 23 10.5 17.5 C15 19.5 20 15.5 18 10.5 C16.5 6.5 12 7 9.5 2 Z'
                  : 'M-10 2 C-16 10 -13 24 -1 24 C12 24 17 13 10 2 Z'}
                fill={palm.base} {...stroke(palm.line, 2.4)}
              />
              <path d={hand === 'open' ? 'M10.5 17.5 Q7.5 16 7.5 12.5' : 'M-5 23 V17 M2 23.5 V17.5'} {...stroke(palm.line, 2)} />
            </g>
          )}
          <g transform={`scale(${loose} 1)`}>
            <path d={cuffShape} fill={end.light} {...stroke(end.line, 2.8)} />
            {hand === 'none' && <path d="M-11 6 Q0 1.5 11 6 Q0 10 -11 6 Z" fill={end.line} />}
          </g>
        </g>
      )}
    </g>
  )
}

export const bootTones: Tones = { base: '#dc4a36', shade: '#b53426', light: '#ffab98', line: '#7c2219' }

export function Boot({ x, y, turn = 0, flip = false, tones = bootTones, high = 20 }: { x: number; y: number; turn?: number; flip?: boolean; tones?: Tones; high?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${flip ? -1 : 1} 1)`}>
      <path d={`M-9 ${-high} V-2 C-14 0 -17 4 -16 9 Q0 13 11 9 V${-high} Z`} fill={tones.base} {...stroke(tones.line, 2.8)} />
      <path d={`M4 ${-high + 2} V8.5 Q8 8.5 9.6 8 V${-high + 2} Z`} fill={tones.shade} />
      <path d="M-11 4 Q-9 1 -5 1" fill="none" {...stroke(tones.light, 2.2)} />
    </g>
  )
}

// A foot of somebody who sits on the floor with straight legs: a short shaft and the sole, toes outward.
export const SittingFoot = ({ x, y, turn, tones = bootTones }: { x: number; y: number; turn: number; tones?: Tones }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <path d="M-10 -24 L-11 0 H11 L10 -24 Z" fill={tones.shade} {...stroke(tones.line, 2.8)} />
    <path d="M-12 1 C-13 -10 -8 -16 0 -16 C8 -16 13 -10 12 1 C11 9 7 12 0 12 C-7 12 -11 9 -12 1 Z" fill={tones.base} {...stroke(tones.line, 2.8)} />
    <path d="M-6 -7 Q0 -10 6 -7" fill="none" {...stroke(tones.light, 2.2)} />
  </g>
)

/* ---------- how a whole body stands ---------- */

export type Pose = {
  tilt?: number // the whole body leans from the feet, in degrees
  stretch?: P // squash and stretch: width, height
  lift?: number // how far off the floor
  head?: [number, number, number] // the head: turn, move right, move down
  shoulders?: number // pulled up
  sit?: number // how far the upper body sinks when sitting
  arms: [Arm, Arm]
  feet?: ReactNode
}

type FigureProps = {
  pose: Pose
  scale?: number
  shadow?: boolean
  arm: SleeveLook
  behind?: ReactNode // hood or scarf, behind the neck
  torso: ReactNode
  yoke?: ReactNode // collar or cape: the sleeves come out from under it
  over?: ReactNode // on top of the arms
  head: ReactNode
  held?: ReactNode
}

// Puts one person together in the right order, from back to front. The feet stand at (98, 292).
export function Figure({ pose, scale = 1, arm, behind, torso, yoke, over, head, held }: FigureProps) {
  const { tilt = 0, stretch = [1, 1], lift = 0, head: [turn, right, down] = [0, 0, 0], shoulders = 0, sit = 0, arms } = pose
  const upper = `translate(0 ${sit - shoulders})`
  return (
    <g transform={`translate(98 292) scale(${scale}) translate(-98 -292)`}>
      {lift > 0 && <ellipse cx="98" cy="291" rx="44" ry="5" fill="#3a1d12" opacity="0.18" />}
      <g transform={`translate(0 ${-lift})`}>{!sit && pose.feet}</g>
      <g transform={`translate(0 ${-lift}) rotate(${tilt} 98 288) translate(98 288) scale(${stretch.join(' ')}) translate(-98 -288)`}>
        <g className="cast-breathe">
          {!sit && torso}
          <g transform={upper}>{behind}</g>
          {sit > 0 && <>{torso}{pose.feet}</>}
          <g transform={upper}>
            <Sleeve {...arms[0]} {...arm} /><Sleeve {...arms[1]} {...arm} />
            {yoke}
            {over}
            <g transform={`translate(${right} ${down}) rotate(${turn} 94 158)`}><g className="cast-head">{head}</g></g>
            {held}
            {arms.map((one, i) => one.front && <Sleeve key={i} {...one} {...arm} part="forearm" />)}
          </g>
        </g>
      </g>
    </g>
  )
}

/* ---------- plait ---------- */

export const at = (a: P, b: P, c: P, d: P, t: number): P => {
  const u = 1 - t
  return [0, 1].map((i) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]) as P
}

// A plait: fat strands laid left, right, left, right along a curve, getting thinner.
export function Braid({ curve, count, from, to, tones }: { curve: [P, P, P, P]; count: number; from: number; to: number; tones: Tones }) {
  const lobes: ReactNode[] = []
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count
    const [x, y] = at(...curve, t)
    const [x2, y2] = at(...curve, t + 0.01)
    const angle = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI
    const size = (from + (to - from) * t) / 20
    const side = i % 2 ? 1 : -1
    lobes.push(
      <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)}) scale(${size.toFixed(2)} ${(side * size).toFixed(2)})`}>
        <path d="M-13 9 C-10 17 6 14 13 -1 C15 -7 9 -9 3 -8 C-6 -6 -16 0 -13 9 Z" fill={tones.base} {...stroke(tones.line, 2.3 / size)} />
        <path d="M-11 9 C-8 14 4 12 10 2 C2 8 -6 9 -11 9 Z" fill={side > 0 ? tones.shade : tones.light} opacity="0.8" />
      </g>,
    )
  }
  return <>{lobes}</>
}
