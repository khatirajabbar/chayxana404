import type { ReactNode } from 'react'
import type { CastProps, Mood } from './mood'
import { sizes } from './sizes'
import { Blush, Bubble, Drop, Eyes, Heart, Line, Mouth, OpenMouth, Steam, Stream, stroke, Tea, type Iris, type P, type Tones } from './shared'

const iris: Iris = { dark: '#3f2115', mid: '#96562b', light: '#ffd08f', pupil: '#1c0d09' }
const wool: Tones = { base: '#f0d09a', shade: '#d9ab69', light: '#fdeccb', line: '#8f5f30' }
const horn: Tones = { base: '#b98a63', shade: '#94683f', light: '#ddb891', line: '#694626' }
const hoof: Tones = { base: '#6d4a37', shade: '#50331f', light: '#a07a62', line: '#3e2517' }
const pink: Tones = { base: '#f6b3a0', shade: '#e28f7e', light: '#ffd5c8', line: '#a55f4d' }
const collar: Tones = { base: '#d8432f', shade: '#a93121', light: '#ff9c80', line: '#7a2318' }
const lash = '#4a2816'

/* ---------- wool ---------- */

// A fluffy outline: soft tufts around an oval, each a little different, all combed downwards.
function fluff(cx: number, cy: number, rx: number, ry: number, tufts: number, long: number): string {
  const point = (angle: number, more: number) => `${(cx + Math.cos(angle) * (rx + more)).toFixed(1)} ${(cy + Math.sin(angle) * (ry + more)).toFixed(1)}`
  const step = (Math.PI * 2) / tufts
  let d = `M${point(-Math.PI / 2, 0)}`
  for (let i = 0; i < tufts; i++) {
    const start = -Math.PI / 2 + i * step
    const size = long * (0.75 + 0.35 * Math.sin(i * 7.3))
    const comb = Math.cos(start + step / 2) > 0 ? 0.72 : 0.28 // the tip leans down on both sides
    d += ` Q${point(start + step * (comb > 0.5 ? 0.35 : 0.02), size * 1.05)} ${point(start + step * comb, size)} Q${point(start + step * (comb > 0.5 ? 0.98 : 0.65), size * 1.05)} ${point(start + step, 0)}`
  }
  return d + ' Z'
}

/* ---------- how he stands ---------- */

type NoxudPose = {
  tilt: number; stretch: P; lift?: number
  head: [number, number, number] // turn, right, down
  ears: [number, number] // the straight ear and the folded one
  legs: [P, P, number, number][] // from, to, bend sideways, 1 = in front of the body
  body?: [number, number, number, number]
  fluff?: number
  armsUp?: [P, P][] // front legs in front of everything
}
const stand: NoxudPose['legs'] = [[[70, 250], [64, 280], 0, 0], [[126, 250], [132, 280], 0, 0], [[84, 262], [82, 284], 0, 1], [[112, 262], [114, 284], 0, 1]]
const back: NoxudPose['legs'] = [[[78, 256], [70, 283], 0, 0], [[118, 256], [126, 283], 0, 0]]

const poses: Record<Mood, NoxudPose> = {
  calm: { tilt: 0, stretch: [1, 1], head: [-5, 0, 0], ears: [0, 0], legs: stand },
  happy: { tilt: 5, stretch: [0.97, 1.04], lift: 22, head: [-7, 0, 0], ears: [-26, -18], legs: [[[78, 256], [62, 280], 0, 0], [[118, 256], [136, 278], 0, 0]], armsUp: [[[72, 244], [38, 226]], [[124, 244], [160, 228]]] },
  // nose up, one hoof on his chest
  smug: { tilt: 5, stretch: [0.96, 1.03], head: [9, 3, -3], ears: [-10, 0], legs: [...back, [[112, 262], [116, 284], 0, 1]], armsUp: [[[72, 246], [84, 264]]] },
  shocked: { tilt: 0, stretch: [0.96, 1.06], lift: 15, head: [4, 0, -5], ears: [-38, -34], fluff: 17, legs: [[[72, 250], [52, 280], 0, 0], [[124, 250], [146, 280], 0, 0], [[84, 262], [74, 286], 0, 1], [[112, 262], [122, 286], 0, 1]] },
  crying: { tilt: -2, stretch: [1.04, 0.94], head: [-8, 0, 7], ears: [34, 26], legs: [[[70, 262], [58, 284], 0, 1], [[126, 262], [138, 284], 0, 1]], body: [98, 254, 45, 33], armsUp: [[[78, 252], [84, 278]], [[118, 252], [110, 278]]] },
  // about to charge
  furious: { tilt: -7, stretch: [1.05, 0.96], head: [-5, -7, 10], ears: [-14, -20], fluff: 14, legs: [[[74, 250], [84, 280], 0, 0], [[128, 250], [148, 280], 0, 0], [[82, 262], [62, 284], 0, 1], [[114, 262], [122, 284], 0, 1]] },
  sleepy: { tilt: 5, stretch: [1.01, 0.98], head: [12, 4, 5], ears: [26, 12], legs: stand },
  // a loaf
  asleep: { tilt: 0, stretch: [1.04, 0.95], head: [-11, -6, 30], ears: [36, 26], legs: [[[70, 276], [52, 284], 0, 1], [[122, 276], [140, 284], 0, 1]], body: [102, 262, 58, 28] },
  loving: { tilt: -4, stretch: [1.02, 0.98], head: [-9, 0, 0], ears: [-12, 4], legs: back, armsUp: [[[72, 246], [80, 258]], [[126, 246], [118, 258]]] },
}

function Leg({ from, to }: { from: P; to: P }) {
  const turn = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI - 90
  return (
    <g>
      <path d={`M${from} L${to}`} fill="none" {...stroke(wool.line, 24)} strokeLinecap="butt" />
      <path d={`M${from} L${to}`} fill="none" {...stroke(wool.base, 18)} />
      <g transform={`translate(${to[0]} ${to[1]}) rotate(${turn.toFixed(1)})`}>
        <path d="M-11 -5 Q0 -9 11 -5 L12.5 5 Q12 8 2 7.5 L0 3.5 L-2 7.5 Q-12 8 -12.5 5 Z" fill={hoof.base} {...stroke(hoof.line, 2.8)} />
        <path d="M-7 -2 Q-5 -3.5 -2 -3.7" fill="none" {...stroke(hoof.light, 2.4)} />
      </g>
    </g>
  )
}

/* ---------- his face ---------- */

const Brow = ({ d, width = 4 }: { d: string; width?: number }) => <Line d={d} color={lash} width={width} />
type Face = { brows: ReactNode; mouth: ReactNode; blush?: number; behind?: ReactNode; extra?: ReactNode }
const faces: Record<Mood, Face> = {
  calm: { brows: <Brow d="M62 146 q8 -5 15 -1 M116 144 q8 -4 15 2" />, mouth: <Line d="M88 205 Q93 210 98 204.5 Q103 210 109 204" color={lash} width={3.2} /> },
  happy: { brows: <Brow d="M61 146 q8 -8 16 -4 M116 142 q9 -4 16 4" />, mouth: <OpenMouth d="M84 203 Q91 208 98 203.5 Q105 208 112 202.5 C112 215 105 218 98 218 C91 218 84 214 84 203 Z" tongue="M89 213 Q98 208 107 213 Q103 217 98 217 Q93 217 89 213 Z" />, blush: 0.65 },
  smug: { brows: <Brow d="M60 153 h16 M116 141 q9 -8 18 0" />, mouth: <Line d="M85 204.5 Q92 210 98 205 Q107 213 116 200.5" color={lash} width={3.6} />, blush: 0.55 },
  shocked: { brows: <Brow d="M56 141 q6 -8 14 -10 M126 131 q9 2 14 10" />, mouth: <OpenMouth d="M87 209 C86 202 92 203 98 202.5 C105 202 111 203 110 210 C111 218 105 221 98 220.5 C91 221 86 217 87 209 Z" tongue="M90 215 Q98 210 107 215 Q103 220 98 219.5 Q93 220 90 215 Z" />, extra: <><Drop x={24} y={88} turn={32} s={1.2} /><Drop x={172} y={86} turn={-32} s={1.2} /></> },
  crying: { brows: <Brow d="M60 154 q8 -4 15 -13 M121 141 q7 9 15 13" />, mouth: <Line d="M84 209 q4 -7 7.5 -2 q3.5 3.5 7 -.5 q4 -4 7.5 .5 q3.5 3 7 -1.5" color={lash} width={3.6} />, blush: 0.65, extra: <><Stream x={62} y={190} long={18} turn={7} /><Stream x={135} y={190} long={18} turn={-7} /></> },
  furious: { brows: <Brow d="M56 147 Q68 150 80 160 M115 160 Q127 149 139 146" width={6} />, mouth: <Line d="M88 210 Q98 201 109 210" color={lash} width={3.6} />, blush: 0.95, extra: <><Steam x={36} y={128} flip={-1} s={1.05} /><Steam x={160} y={126} s={1.05} /></> },
  sleepy: { brows: <Brow d="M60 150 q8 -7 16 -4 M118 147 q8 -3 16 3" />, mouth: <OpenMouth d="M88 209 C87 203 92 202 98 202 C104 202 109 203 108 209 C108 216 104 219 98 219 C92 219 88 216 88 209 Z" tongue="M91 214 Q98 208 105 214 Q98 220.5 91 214 Z" /> },
  asleep: { brows: <Brow d="M61 156 q7 -3 14 0 M120 156 q7 -3 14 0" />, mouth: <Line d="M90 206 Q94 209 98 205.5 Q102 209 107 205.5" color={lash} width={3} />, blush: 0.6, extra: <Bubble x={92} y={194} r={13} /> },
  loving: { brows: <Brow d="M60 144 q8 -9 16 -5 M118 139 q9 -4 16 5" />, mouth: <Line d="M87 204 Q93 211 98 204.5 Q104 211 110 203.5" color={lash} width={3.2} />, blush: 0.9, extra: <><Heart x={14} y={98} s={1.2} /><Heart x={-6} y={122} s={0.8} /></> },
}

// noxud is a baby goat, round like a chickpea. He fits in lalə's pocket and is sure that he runs the place.
export function Noxud({ mood = 'calm', talking = false, fullCheeks = false, ...svg }: CastProps) {
  const pose = poses[mood]
  const face = faces[mood]
  const { tilt, stretch, lift = 0, head: [turn, right, down], ears, legs, body = [98, 246, 45, 34], fluff: long = 10, armsUp = [] } = pose
  const furious = mood === 'furious'
  const leg = ([from, to]: NoxudPose['legs'][number]) => <Leg key={to.join()} from={from} to={to} />
  const cheeks: P[] = fullCheeks ? [[46, 196], [150, 196]] : [[50, 192], [146, 192]]
  return (
    <svg viewBox={sizes.noxud.viewBox} aria-hidden="true" {...svg}>
      {lift > 0 && <ellipse cx="98" cy="291" rx="40" ry="5" fill="#3a1d12" opacity="0.18" />}
      <g transform={`translate(0 ${-lift}) rotate(${tilt} 98 288) translate(98 288) scale(${stretch.join(' ')}) translate(-98 -288)`}>
        <g className="cast-breathe">
          <g className="cast-tail"><path d="M138 236 C146 220 160 222 160 230 C170 230 170 242 160 244 C156 254 142 252 136 246 Z" fill={wool.light} {...stroke(wool.line, 3)} /></g>
          {legs.filter((one) => !one[3]).map(leg)}
          <path d={fluff(...body, 13, 8)} fill={wool.shade} {...stroke(wool.line, 3.2)} />
          <ellipse cx={body[0] - 4} cy={body[1] - 5} rx={body[2] - 3} ry={body[3] - 4} fill={wool.base} />
          <path d={fluff(body[0] - 2, body[1] + 2, 19, 15, 9, 6)} fill={wool.light} />
          {legs.filter((one) => one[3]).map(leg)}
          <g transform={`translate(${right} ${down}) rotate(${turn} 98 210)`}>
            <g className="cast-head">
              {/* the ears: one straight, one folded */}
              <g transform={`rotate(${-ears[0]} 42 158)`}><g className="cast-ear">
                <path d="M50 146 C30 136 2 140 -8 156 C0 172 32 178 50 168 Z" fill={wool.base} {...stroke(wool.line, 3.2)} /><path d="M42 153 C28 147 12 149 4 157 C14 165 30 167 42 163 Z" fill={pink.base} />
              </g></g>
              <g transform={`rotate(${ears[1]} 154 156)`}>
                <path d="M146 142 C162 130 184 132 194 144 C190 152 180 158 174 164 L148 166 Z" fill={wool.base} {...stroke(wool.line, 3.2)} />
                <path d="M194 144 C198 158 192 174 178 184 C166 178 160 164 164 150 C174 152 186 150 194 144 Z" fill={wool.light} {...stroke(wool.line, 3.2)} />
              </g>
              {/* tiny horns */}
              {[-1, 1].map((side) => (
                <g key={side} transform={`translate(98 110) scale(${side} 1)`}>
                  <path d="M10 8 C10 -8 16 -18 28 -22 C31 -21 31 -18 30 -16 C27 -8 28 0 30 8 Z" fill={horn.base} {...stroke(horn.line, 3)} /><path d="M14 -3 Q21 -1 28 -3 M17 -11 Q22 -9 28 -10" fill="none" {...stroke(horn.line, 2)} />
                </g>
              ))}
              <path d={fluff(98, 164, 62, 52, 17, long)} fill={wool.shade} {...stroke(wool.line, 3.2)} />
              <ellipse cx="95" cy="160" rx="60" ry="50" fill={wool.base} />
              {face.behind}
              {/* cheeks full of sugar */}
              {fullCheeks && cheeks.map(([x, y]) => <circle key={x} cx={x} cy={y - 3} r="25" fill={wool.base} />)}
              {fullCheeks && <path d="M26 180 C14 196 26 222 50 218 C58 217 64 214 68 209 M170 180 C182 196 170 222 146 218 C138 217 132 214 128 209" fill="none" {...stroke(wool.line, 3.2)} />}
              <ellipse cx="98" cy="201" rx="25" ry="17" fill={wool.light} />
              <Blush at={cheeks} color={furious ? '#e4553f' : '#f08a68'} opacity={face.blush ?? 0.45} rx={13} ry={8.5} />
              <Eyes
                mood={mood} color={iris} lashColor={lash} flick={false}
                first={{ x: 68, y: 174, side: -1, w: 1.28, h: 1.14 }} second={{ x: 128, y: 174, side: 1, w: 1.28, h: 1.14 }}
                own={{
                  smug: [{ top: 5, inner: 0, outer: 0, look: [2, 1.5] }, { top: 9, inner: 0, outer: -1, look: [2, 1.5] }],
                  shocked: [{ top: 27, bottom: 24, iris: 0.82, lash: 0.7 }, { top: 27, bottom: 24, iris: 0.82, lash: 0.7 }],
                }}
              />
              <path d="M91 190 Q98 186.5 105 190 Q106 195 98 199.5 Q90 195 91 190 Z" fill={pink.shade} {...stroke(pink.line, 2.4)} /><path d="M95 191.5 h3" fill="none" {...stroke(pink.light, 2)} />
              {fullCheeks ? (
                <>
                  <g transform="rotate(14 104 209)"><path d="M97 203 h13 v12 h-13 Z" fill="#ffffff" {...stroke('#a9b6bf', 2.2)} /><path d="M100 206.5 h4" fill="none" {...stroke('#dfe8ec', 2)} /></g>
                  <path d="M86 206 Q92 210 98 205.5 Q105 210 111 205" fill="none" {...stroke(lash, 3.4)} />
                </>
              ) : (
                <Mouth talking={talking} x={98} y={209}>{face.mouth}</Mouth>
              )}
              {/* the curl on his forehead */}
              <path d="M76 116 C72 104 84 98 92 104 C94 92 112 92 112 104 C122 102 126 114 118 120 C116 128 108 130 104 124 C102 134 92 134 90 124 C84 128 76 124 76 116 Z" fill={wool.light} {...stroke(wool.line, 3)} />
              <path d="M86 112 q4 -3 7 1 M102 108 q5 -1 6 4" fill="none" {...stroke(wool.shade, 2.4)} />
              {/* the shine */}
              <path d="M46 138 C50 130 56 125 64 122 C67 123 66 126 63 128 C58 131 54 136 51 142 C48 145 43 143 46 138 Z" fill="#fffaf0" />
              {face.brows}
              {face.extra}
            </g>
          </g>
          {/* the collar with the bell */}
          {mood !== 'asleep' && (
            <g transform={`translate(${right * 0.5} ${down * 0.6})`}>
              <path d="M64 222 Q98 240 132 222 L134 231 Q98 250 62 231 Z" fill={collar.base} {...stroke(collar.line, 3)} />
              <g className="cast-bell"><path d="M98 236 C108 236 108 246 111 251 Q98 256 85 251 C88 246 88 236 98 236 Z" fill="#ffc928" {...stroke('#a35c12', 2.8)} /><circle cx="98" cy="255" r="3" fill="#a35c12" /><path d="M92.5 245 q.5 -4 3.5 -5" fill="none" {...stroke('#fff3c4', 2.2)} /></g>
            </g>
          )}
          {mood === 'loving' && <Tea x={99} y={254} s={1.35} />}
          {armsUp.map(([from, to]) => <Leg key={to.join()} from={from} to={to} />)}
        </g>
      </g>
    </svg>
  )
}
