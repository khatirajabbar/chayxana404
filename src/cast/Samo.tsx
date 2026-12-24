import type { ReactNode } from 'react'
import type { CastProps, Mood } from './mood'
import { sizes } from './sizes'
import { Blush, Boot, Bubble, Cloth, Drop, Eyes, Heart, Line, Mouth, OpenMouth, SittingFoot, Stream, stroke, Tea, type Iris, type P, type Tones } from './shared'

const iris: Iris = { dark: '#7c2410', mid: '#dd5f28', light: '#ffd37c', pupil: '#33100a' }
const brass: Tones = { base: '#e9b549', shade: '#c5862b', light: '#fadb86', line: '#7d4b14' }
const red: Tones = { base: '#d5472f', shade: '#a93121', light: '#ff9c80', line: '#7a2318' }
const china: Tones = { base: '#fff8ea', shade: '#e2d2bd', light: '#ffffff', line: '#7d5a45' }
const lash = '#5a2c0f'

/* ---------- how he stands ---------- */

type SamoPose = {
  tilt: number; stretch: P; lift?: number; sit?: number
  arms: [string, string] // each arm is one curve that ends in a round knob
  knobs: [P, P]
  pot: [number, number, number] // the teapot on his head: turn, right, up
  lid?: number // how far the lid of the teapot jumps
  legs?: ReactNode
  front?: boolean // the arms are in front of his face
}
const Leg = ({ x, turn = 0, y = 283, flip = false }: { x: number; turn?: number; y?: number; flip?: boolean }) => <Boot x={x} y={y} turn={turn} flip={flip} tones={brass} high={18} />
const legs = <><Leg x={78} /><Leg x={118} flip /></>
// hands on the hips: then his arms look like the handles they are
const hips: Pick<SamoPose, 'arms' | 'knobs'> = { arms: ['M44 192 C14 184 6 214 38 230', 'M152 192 C182 184 190 214 158 230'], knobs: [[38, 230], [158, 230]] }

const poses: Record<Mood, SamoPose> = {
  calm: { tilt: 0, stretch: [1, 1], ...hips, pot: [0, 0, 0], legs },
  happy: {
    tilt: -5, stretch: [0.98, 1.03], lift: 9, arms: ['M44 194 C24 196 10 184 10 164', 'M152 194 C172 196 186 184 186 164'], knobs: [[10, 162], [186, 162]], pot: [9, 2, 2], lid: 5,
    legs: <><Leg x={74} y={280} turn={18} /><Leg x={122} y={276} turn={-22} flip /></>,
  },
  smug: { tilt: 6, stretch: [0.98, 1.02], arms: [hips.arms[0], 'M152 196 C178 190 176 220 142 224'], knobs: [[38, 230], [140, 226]], pot: [-10, -2, 0], legs: <><Leg x={74} /><Leg x={122} turn={-6} flip /></> },
  shocked: {
    tilt: 6, stretch: [0.95, 1.06], lift: 7, arms: ['M44 194 C18 200 4 184 4 158', 'M152 194 C178 200 192 184 192 150'], knobs: [[4, 156], [192, 148]], pot: [14, 6, 14], lid: 17,
    legs: <><Leg x={72} y={277} turn={22} /><Leg x={122} y={282} turn={-10} flip /></>,
  },
  crying: { tilt: -2, stretch: [1.04, 0.94], arms: ['M44 200 C22 212 22 236 34 246', 'M152 200 C174 212 174 236 162 246'], knobs: [[34, 247], [162, 247]], pot: [-7, -2, 0], legs: <><Leg x={86} flip /><Leg x={110} /></> },
  furious: {
    tilt: -6, stretch: [1.05, 0.96], arms: ['M44 192 C24 196 14 212 8 232', 'M152 192 C172 196 182 212 190 230'], knobs: [[8, 234], [190, 232]], pot: [6, 0, 5], lid: 13,
    legs: <><Leg x={66} turn={6} /><Leg x={130} turn={-6} flip /></>,
  },
  sleepy: { tilt: 5, stretch: [1.01, 0.98], arms: ['M36 216 C24 226 22 244 26 254', 'M160 214 C196 212 190 178 158 186'], knobs: [[26, 256], [153, 189]], front: true, pot: [13, 6, 0], legs: <><Leg x={82} /><Leg x={114} flip /></> },
  // he sits down on the floor to sleep
  asleep: { tilt: 0, stretch: [1.04, 0.96], sit: 20, arms: ['M44 206 C28 216 22 236 24 254', 'M152 206 C168 216 174 236 172 254'], knobs: [[24, 255], [172, 255]], pot: [-15, -6, 0], legs: <><SittingFoot x={66} y={280} turn={-20} tones={brass} /><SittingFoot x={130} y={280} turn={20} tones={brass} /></> },
  loving: { tilt: -4, stretch: [1.02, 0.98], arms: ['M36 218 C14 236 34 262 72 254', 'M160 218 C182 236 162 262 124 254'], knobs: [[76, 253], [121, 253]], front: true, pot: [-8, -2, 1], lid: 3, legs: <><Leg x={86} flip /><Leg x={110} /></> },
}

const Arm = ({ d, knob: [x, y] }: { d: string; knob: P }) => (
  <g>
    <path d={d} fill="none" {...stroke(red.line, 17)} /><path d={d} fill="none" {...stroke(red.base, 11.5)} />
    <path d={d} fill="none" transform="translate(-1.5 -2.5)" {...stroke(red.light, 2.6)} strokeDasharray="14 60" strokeDashoffset="-12" />
    <circle cx={x} cy={y} r="11" fill={brass.base} {...stroke(brass.line, 2.8)} /><path d={`M${x - 6} ${y - 1} q1 -5 5 -6`} fill="none" {...stroke(brass.light, 2.8)} />
  </g>
)

/* ---------- steam: it shows his mood ---------- */

const Cloud = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => {
  const puffs = [[-15, 4, 9], [-5, -6, 12], [10, -5, 11], [18, 5, 8], [2, 6, 11]]
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}><g className="cast-puff">
      {puffs.map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} fill="none" {...stroke('#b08d80', 4.6 / s)} />)}
      {puffs.map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} fill="#fffdf8" />)}
      <path d="M-12 7 q6 5 12 0 M4 -2 q6 4 11 -2" fill="none" {...stroke('#e4d3c8', 2.2)} />
    </g></g>
  )
}
const Wisp = ({ d }: { d: string }) => <g className="cast-steam"><path d={d} fill="none" {...stroke('#b08d80', 7)} /><path d={d} fill="none" {...stroke('#fffdf8', 3.8)} /></g>

const steam: Record<Mood, ReactNode> = {
  calm: <Wisp d="M54 92 C46 84 60 78 52 68 C47 61 54 56 52 50" />,
  happy: <><Wisp d="M58 86 C48 78 62 70 54 60 C49 53 57 48 55 42" /><Wisp d="M108 66 C100 58 114 52 106 42" /></>,
  smug: <Wisp d="M54 90 C44 84 40 72 48 66 C56 61 62 72 54 75" />,
  shocked: <><Cloud x={52} y={62} s={0.8} /><Cloud x={148} y={70} s={0.75} /></>,
  crying: <><Cloud x={98} y={62} s={1.05} /><Drop x={76} y={84} s={0.7} /><Drop x={122} y={86} s={0.7} /></>,
  furious: <><Cloud x={42} y={76} s={1.15} /><Cloud x={154} y={72} s={1.2} /><Cloud x={98} y={46} s={1.35} /></>,
  sleepy: <Wisp d="M56 92 C51 87 58 83 54 77" />,
  asleep: null,
  loving: <><Heart x={50} y={78} s={0.9} turn={-12} /><Heart x={36} y={54} s={1.2} turn={-6} /><Heart x={64} y={42} s={0.75} turn={10} /></>,
}

const Teapot = ({ lid = 0 }: { lid?: number }) => (
  <g>
    <path d="M126 112 C146 102 152 126 128 132" fill="none" {...stroke(china.line, 9.5)} /><path d="M126 112 C146 102 152 126 128 132" fill="none" {...stroke(china.base, 4.5)} />
    <path d="M72 116 C62 114 60 104 50 98 L46 104 C52 112 58 128 74 132 Z" fill={china.base} {...stroke(china.line, 2.8)} />
    <Cloth d="M68 118 C68 102 128 102 128 118 C130 134 118 142 98 142 C78 142 66 134 68 118 Z" tones={china} by="-5 -4" />
    {/* a pomegranate branch painted on the pot */}
    <path d="M80 128 Q98 134 116 126" fill="none" {...stroke('#5d8c3b', 2)} /><circle cx="98" cy="125" r="6" fill="#d8453a" /><path d="M95.5 119 l2.5 -3.5 l2.5 3.5 Z" fill="#d8453a" />
    <path d="M84 126 q-4 -7 -8 -2 q3 5 8 2 Z M112 125 q3 -7 8 -3 q-2 5 -8 3 Z" fill="#7fae52" />
    <g transform={`translate(0 ${-lid}) rotate(${lid} 98 106)`}><g className="cast-lid">
      <path d="M78 107 C80 96 116 96 118 107 Q98 112 78 107 Z" fill={red.base} {...stroke(red.line, 2.8)} /><path d="M86 103 q5 -3 10 -3" fill="none" {...stroke(red.light, 2.4)} />
      <circle cx="98" cy="95" r="4.6" fill={brass.base} {...stroke(brass.line, 2.6)} />
    </g></g>
  </g>
)

/* ---------- his face ---------- */

// Brows like two bent pieces of tin.
const Brow = ({ x, y, turn, flip = 1 }: { x: number; y: number; turn: number; flip?: 1 | -1 }) => (
  <path d="M-14 3 C-10 -5 6 -6 14 -2 C15 1 14 3 12 3.5 C4 1 -6 2 -11 6 Z" transform={`translate(${x} ${y}) rotate(${turn}) scale(${flip} 1)`} fill={brass.line} {...stroke(lash, 1.6)} />
)
type Face = { brows: ReactNode; mouth: ReactNode; blush?: number; extra?: ReactNode }
const faces: Record<Mood, Face> = {
  // calm still looks grumpy
  calm: { brows: <><Brow x={72} y={175} turn={13} flip={-1} /><Brow x={124} y={175} turn={-13} /></>, mouth: <Line d="M87 246 Q98 240.5 109 246" color={lash} width={3.2} /> },
  happy: { brows: <><Brow x={72} y={170} turn={-6} flip={-1} /><Brow x={124} y={170} turn={6} /></>, mouth: <OpenMouth d="M82 238 Q98 243 114 238 C114 252 106 256 98 256 C90 256 82 252 82 238 Z" tongue="M88 251 Q98 245.5 108 251 Q104 255 98 255 Q92 255 88 251 Z" />, blush: 0.6 },
  smug: { brows: <><Brow x={72} y={180} turn={4} flip={-1} /><Brow x={124} y={169} turn={-4} /></>, mouth: <Line d="M84 242 Q100 251 113 239" color={lash} width={3.4} />, blush: 0.5 },
  shocked: { brows: <><Brow x={71} y={163} turn={-16} flip={-1} /><Brow x={125} y={163} turn={16} /></>, mouth: <OpenMouth d="M86 246 C85 239 91 239 98 238.5 C105 238 111 240 110 247 C111 255 105 258 98 257.5 C91 258 85 254 86 246 Z" tongue="M89 252 Q98 246.5 107 252 Q102 257 98 256.5 Q93 257 89 252 Z" />, extra: <><Drop x={26} y={140} turn={34} s={0.9} /><Drop x={170} y={138} turn={-34} s={0.9} /></> },
  crying: { brows: <><Brow x={74} y={174} turn={-20} flip={-1} /><Brow x={122} y={174} turn={20} /></>, mouth: <Line d="M82 249 q4 -7 8 -2.5 q4 3.5 8 -.5 q4 -4 8 .5 q4 3 7 -1.5" color={lash} width={3.4} />, blush: 0.6, extra: <><Stream x={63} y={214} long={17} turn={6} /><Stream x={133} y={214} long={17} turn={-6} /></> },
  furious: { brows: <><Brow x={74} y={182} turn={24} flip={-1} /><Brow x={122} y={182} turn={-24} /></>, mouth: <><path d="M84 241 h28 q4 5 0 10 h-28 q-4 -5 0 -10 Z" fill="#fffdf8" {...stroke(lash, 2.6)} /><path d="M91 241 v10 M98 241 v10 M105 241 v10" fill="none" {...stroke(lash, 1.8)} /></>, blush: 0.95 },
  sleepy: { brows: <><Brow x={72} y={174} turn={-4} flip={-1} /><Brow x={124} y={172} turn={6} /></>, mouth: <OpenMouth d="M88 246 C87 240 92 238 98 238 C104 238 109 240 108 246 C108 253 104 256 98 256 C92 256 88 253 88 246 Z" tongue="M91 251 Q98 245 105 251 Q98 257.5 91 251 Z" /> },
  asleep: { brows: <><Brow x={72} y={184} turn={-2} flip={-1} /><Brow x={124} y={184} turn={2} /></>, mouth: <Line d="M91 247 q7 5 14 0" color={lash} width={3.2} />, blush: 0.5 },
  loving: { brows: <><Brow x={72} y={169} turn={-14} flip={-1} /><Brow x={124} y={169} turn={14} /></>, mouth: null, blush: 0.9 },
}

const body = 'M58 158 C32 176 26 212 42 240 C54 258 74 268 98 268 C122 268 142 258 154 240 C170 212 164 176 138 158 Z'

// samo is the samovar. He complains about everything and keeps everybody warm. Look at the steam to see how he feels.
export function Samo({ mood = 'calm', talking = false, fullCheeks: _, ...svg }: CastProps) {
  const pose = poses[mood]
  const face = faces[mood]
  const { tilt, stretch, lift = 0, sit = 0, arms, knobs, pot, lid } = pose
  const armsDrawn = arms.map((d, i) => <Arm key={d} d={d} knob={knobs[i]} />)
  const furious = mood === 'furious'
  return (
    <svg viewBox={sizes.samo.viewBox} aria-hidden="true" {...svg}>
      {lift > 0 && <ellipse cx="98" cy="291" rx="44" ry="5" fill="#3a1d12" opacity="0.18" />}
      {!sit && <g transform={`translate(0 ${-lift})`}>{pose.legs}</g>}
      <g transform={`translate(0 ${-lift}) rotate(${tilt} 98 288) translate(98 288) scale(${stretch.join(' ')}) translate(-98 ${sit - 288})`}>
        <g className="cast-breathe">
          {steam[mood]}
          {!pose.front && armsDrawn}
          <g transform={`translate(${pot[1]} ${-pot[2]}) rotate(${pot[0]} 98 144)`}><Teapot lid={lid} /></g>
          {/* the crown the teapot stands on */}
          <Cloth d="M66 142 Q98 136 130 142 L126 154 Q98 149 70 154 Z" tones={brass} by="-5 -3" />
          <Cloth d={body} tones={brass} by="-11 -8">
            {furious && <path d={body} fill="#e2502f" opacity="0.28" />}
            <path d="M38 226 C52 250 144 250 158 226 L160 290 H36 Z" fill={brass.shade} opacity="0.35" />
          </Cloth>
          {/* the shine: one band, broken once */}
          <path d="M44 186 C48 176 54 170 62 166 C66 166 66 170 63 172 C56 177 52 184 50 192 C47 198 41 194 44 186 Z M42 204 C42 202 47 201 48 204 C48 210 49 214 51 218 C51 222 46 223 44 219 C42 214 42 209 42 204 Z" fill="#fff1c2" />
          <Cloth d="M52 152 Q98 142 144 152 Q148 158 144 164 Q98 155 52 164 Q48 158 52 152 Z" tones={brass} by="-4 -3" />
          <Blush at={[[52, 220], [144, 220]]} color={furious ? '#dd3f28' : '#ec6f43'} opacity={face.blush ?? 0.4} rx={11} ry={7.5} />
          <Eyes
            mood={mood} color={iris} lashColor={lash} flick={false}
            first={{ x: 70, y: 198, side: -1, w: 1.2, h: 1 }} second={{ x: 126, y: 198, side: 1, w: 1.2, h: 1 }}
            own={{
              calm: [{ top: 12, inner: 4, outer: -3, look: [0.5, 1.5], lash: 1.2 }, { top: 12, inner: 4, outer: -3, look: [0.5, 1.5], lash: 1.2 }],
              smug: [{ top: 4, inner: 1, outer: 0, look: [3, 1.5] }, { top: 9, inner: 1, outer: -1, look: [3, 1.5] }],
              shocked: [{ top: 27, bottom: 24, iris: 0.8, lash: 0.7 }, { top: 27, bottom: 24, iris: 0.8, lash: 0.7 }],
              sleepy: [{ top: 2, inner: 1, outer: 4, look: [0, 6], lash: 0.8 }, 'down'],
            }}
          />
          {face.brows}
          {/* the tap is his nose */}
          <g transform={mood === 'furious' ? 'rotate(-4 98 214)' : undefined}>
            <path d="M92 214 H104 V220 C112 220 114 226 113 234 H103.5 C104 229 102 228.5 98 228.5 C93 228.5 91 224 92 214 Z" fill="#ffe9a6" {...stroke(brass.line, 2.6)} />
            <path d="M98 214 V206" fill="none" {...stroke(brass.line, 6)} /><path d="M86 203 Q98 198.5 110 203 Q112 206 110 208 Q98 204.5 86 208 Q84 206 86 203 Z" fill={red.base} {...stroke(red.line, 2.4)} />
            {mood === 'sleepy' && <Drop x={108.5} y={246} s={0.6} />}
          </g>
          {face.mouth && <Mouth talking={talking} x={98} y={247}>{face.mouth}</Mouth>}
          {face.extra}
          {mood === 'asleep' && <Bubble x={106} y={234} r={11} />}
          {mood === 'loving' && <Tea x={98} y={246} s={1.15} />}
          {pose.front && armsDrawn}
        </g>
      </g>
      {sit > 0 && pose.legs}
    </svg>
  )
}
