import type { ReactNode } from 'react'
import type { CastProps, Mood } from './mood'
import { sizes } from './sizes'
import { Blush, Boot, Bubble, Cloth, Drop, Eyes, Figure, Heart, Line, Mouth, OpenMouth, Steam, Stream, stroke, Tea, type Iris, type Pose, type Tones } from './shared'

const iris: Iris = { dark: '#3f5418', mid: '#8fae33', light: '#eff7a4', pupil: '#1d260c' }
const skin: Tones = { base: '#f3c9a4', shade: '#e0a37d', light: '#ffe2c8', line: '#8c4b36' }
const hair = { base: '#7a2f52', shade: '#571f3b', mid: '#92406a', shine: '#d182a6', line: '#451830' }
const jumper: Tones = { base: '#5f86a8', shade: '#456a8b', light: '#9cc0d8', line: '#2c4a66' }
const apron: Tones = { base: '#fff4df', shade: '#ead3ac', light: '#ffffff', line: '#94714a' }
const gloves: Tones = { base: '#ff93a8', shade: '#e5708a', light: '#ffc0cc', line: '#a53f5b' }
const clogs: Tones = { base: '#6da56b', shade: '#4d824e', light: '#b9dfb0', line: '#2f5833' }
const phones: Tones = { base: '#ff8a5c', shade: '#d9643a', light: '#ffc09c', line: '#8a3a1c' }
const lash = '#38142a'

/* ---------- how she stands: mostly she does not move ---------- */

type NergizPose = Pose & { phonesAt?: string }

const Leg = ({ x, y = 283, turn = 0, flip = false }: { x: number; y?: number; turn?: number; flip?: boolean }) => (
  <g transform={`rotate(${turn} ${x} 262)`}>
    <path d={`M${x} 250 V${y}`} fill="none" {...stroke('#2c2f49', 20)} /><path d={`M${x} 250 V${y}`} fill="none" stroke="#4b4f74" strokeWidth="14.5" />
    <Boot x={x} y={y} high={4} tones={clogs} flip={flip} />
  </g>
)
const standing = <><Leg x={80} /><Leg x={118} flip /></>

const poses: Record<Mood, NergizPose> = {
  // she dries a plate and looks at you
  calm: {
    tilt: 0, head: [4, 0, 0], feet: standing,
    arms: [
      { shoulder: [62, 190], elbow: [24, 226], wrist: [56, 232], front: true, thumb: -1 },
      { shoulder: [134, 190], elbow: [172, 224], wrist: [134, 222], front: true },
    ],
  },
  // for her this is a party
  happy: {
    tilt: 4, stretch: [0.98, 1.02], head: [-8, 0, 0], feet: <><Leg x={82} /><Leg x={118} turn={-16} flip /></>,
    arms: [
      { shoulder: [62, 190], elbow: [36, 220], wrist: [26, 246], thumb: -1 },
      { shoulder: [134, 190], elbow: [184, 212], wrist: [184, 170], thumb: -1 },
    ],
  },
  // arms crossed: she told you so
  smug: {
    tilt: -4, stretch: [0.97, 1.02], head: [8, 0, 0], feet: <><Leg x={76} /><Leg x={120} turn={-6} flip /></>,
    arms: [
      { shoulder: [62, 190], elbow: [30, 234], wrist: [104, 226], hand: 'fist' },
      { shoulder: [134, 190], elbow: [170, 230], wrist: [92, 236], hand: 'fist' },
    ],
  },
  shocked: {
    tilt: -5, stretch: [0.97, 1.04], head: [5, 0, -3], shoulders: 4, phonesAt: 'rotate(13 102 60) translate(4 -6)', feet: <><Leg x={84} turn={4} /><Leg x={114} turn={-10} flip /></>,
    arms: [
      { shoulder: [62, 192], elbow: [16, 214], wrist: [20, 176] },
      { shoulder: [134, 192], elbow: [182, 216], wrist: [146, 170], front: true, thumb: -1 },
    ],
  },
  crying: {
    tilt: 1, stretch: [1.03, 0.95], head: [-3, 0, 6], shoulders: 4, feet: <><Leg x={86} flip /><Leg x={112} /></>,
    arms: [
      { shoulder: [62, 192], elbow: [46, 222], wrist: [44, 248], thumb: -1 },
      { shoulder: [134, 192], elbow: [152, 222], wrist: [154, 248] },
    ],
  },
  furious: {
    tilt: 5, stretch: [1.03, 0.98], head: [-2, 2, 4], shoulders: 6, feet: <><Leg x={66} /><Leg x={132} flip /></>,
    arms: [
      { shoulder: [60, 190], elbow: [2, 208], wrist: [36, 236], hand: 'fist' },
      { shoulder: [136, 190], elbow: [194, 208], wrist: [160, 236], hand: 'fist' },
    ],
  },
  sleepy: {
    tilt: -4, stretch: [1, 0.98], head: [14, 4, 5], feet: <><Leg x={84} /><Leg x={114} flip /></>,
    arms: [
      { shoulder: [62, 192], elbow: [46, 224], wrist: [50, 252], thumb: -1 },
      { shoulder: [134, 192], elbow: [184, 204], wrist: [152, 160], hand: 'fist', front: true },
    ],
  },
  // asleep on her feet, still holding the plate
  asleep: {
    tilt: 6, stretch: [1, 0.97], head: [12, 2, 12], feet: standing,
    arms: [
      { shoulder: [62, 190], elbow: [38, 232], wrist: [70, 240], front: true, thumb: -1 },
      { shoulder: [134, 190], elbow: [160, 232], wrist: [126, 242], front: true },
    ],
  },
  loving: {
    tilt: 3, stretch: [1.02, 0.98], head: [9, 0, 2], feet: <><Leg x={86} flip /><Leg x={112} /></>,
    arms: [
      { shoulder: [62, 190], elbow: [24, 230], wrist: [60, 231], front: true, thumb: -1 },
      { shoulder: [134, 190], elbow: [174, 230], wrist: [136, 231], front: true },
    ],
  },
}

/* ---------- clothes and dishes ---------- */

const dress = 'M72 164 C58 186 50 222 44 254 Q70 266 98 264 Q128 266 154 254 C148 222 140 186 126 164 Z'
const Clothes = () => (
  <>
    <Cloth d={dress} tones={jumper} />
    <Cloth d="M72 204 C64 220 58 240 56 262 Q78 272 98 270 Q122 272 142 262 C140 240 134 220 126 204 Q98 210 72 204 Z" tones={apron} />
    {/* strings of the apron, and a wet spot */}
    <path d="M72 206 Q60 210 54 208 M126 206 Q138 210 145 208" fill="none" {...stroke(apron.line, 3)} />
    <path d="M124 252 c-6 -2 -6 -10 0 -11 c4 -3 10 0 8 5 c2 4 -3 8 -8 6 Z" fill="#cfe6ea" />
    <path d="M76 228 Q92 233 110 228 L112 246 Q94 254 78 247 Z" fill={apron.light} {...stroke(apron.line, 2.4)} />
    <path d="M84 229 V219 Q92 214 102 218 V230" fill="#ffd257" {...stroke('#a3731c', 2)} />
  </>
)
const Yoke = () => (
  <>
    <Cloth d="M74 160 C58 168 48 184 48 200 Q62 206 74 203 L124 203 Q138 206 150 200 C148 184 140 168 124 160 Z" tones={jumper} by="-3 -5" />
    <path d="M78 176 H122 L127 208 Q98 215 71 208 Z" fill={apron.base} {...stroke(apron.line)} />
    <path d="M78 176 C74 170 76 164 80 160 M122 176 C126 170 124 164 120 160" fill="none" {...stroke(apron.line, 6)} /><path d="M78 176 C74 170 76 164 80 160 M122 176 C126 170 124 164 120 160" fill="none" {...stroke(apron.base, 2)} />
    {/* a daffodil: that is what her name means */}
    <g transform="translate(110 192)">
      {[0, 72, 144, 216, 288].map((turn) => <ellipse key={turn} cy="-5.5" rx="3.2" ry="4.6" transform={`rotate(${turn})`} fill="#fff" {...stroke('#c9a24a', 1.4)} />)}
      <circle r="3.3" fill="#ffb52e" {...stroke('#b9741a', 1.4)} />
    </g>
  </>
)
const Plate = ({ x, y, turn = 0 }: { x: number; y: number; turn?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <circle r="27" fill="#fffdf8" {...stroke('#6b7f93', 2.8)} /><circle r="17.5" fill="none" stroke="#7fb3c9" strokeWidth="2.6" strokeDasharray="7 4" />
    <path d="M-18 -9 Q-13 -18 -3 -20" fill="none" {...stroke('#d3e4ec', 3.4)} />
  </g>
)
const BrokenPlate = () => (
  <g fill="#fffdf8" {...stroke('#6b7f93', 2.4)}>
    <path d="M14 290 L20 272 Q30 270 36 278 L30 291 Z" /><path d="M40 292 L44 280 L58 284 L56 293 Z" /><path d="M-6 293 L-2 284 L8 288 L6 294 Z" />
  </g>
)

/* ---------- her face ---------- */

const Brows = ({ d, width = 3.4 }: { d: string; width?: number }) => <Line d={d} color={lash} width={width} />
type Face = { brows: ReactNode; mouth: ReactNode; blush?: number; behind?: ReactNode; extra?: ReactNode }
const faces: Record<Mood, Face> = {
  calm: { brows: <Brows d="M71 99 h15 M120 99 h15" />, mouth: <Line d="M97 144 h12" width={3.2} /> },
  happy: { brows: <Brows d="M70 97 q8 -4 16 -1 M120 96 q8 -3 16 1" />, mouth: <Line d="M93 141.5 Q103 150 113 141.5" width={3.4} />, blush: 0.65 },
  smug: { brows: <Brows d="M70 101 h16 M119 91 q9 -7 18 0" />, mouth: <Line d="M94 145 Q106 147.5 115 139" width={3.4} />, blush: 0.5 },
  shocked: { brows: <Brows d="M69 86 q8 -6 16 -5 M121 81 q9 0 16 5" />, mouth: <OpenMouth d="M95 145 C94 138 99 137 103 137.5 C108 137 112 139 111 145 C112 152 107 155 103 154.5 C98 155 94 152 95 145 Z" />, extra: <Drop x={14} y={52} s={1.1} turn={34} /> },
  // one tear, that is all
  crying: { brows: <Brows d="M70 100 q8 -2 15 -6 M121 94 q7 4 15 6" />, mouth: <Line d="M95 147 q4 -4 8 -1.5 q4 2.5 9 -1" width={3.6} />, blush: 0.6, extra: <Stream x={133} y={132} long={18} turn={-6} /> },
  furious: { brows: <Brows d="M68 98 L87 106 M119 106 L138 98" width={5} />, mouth: <Line d="M95 147 Q103 142.5 112 147" width={3.4} />, blush: 0.75, behind: <><Steam x={26} y={82} flip={-1} s={0.95} /><Steam x={180} y={82} s={0.95} /></> },
  sleepy: { brows: <Brows d="M70 100 q8 -4 16 -2 M120 98 q8 -2 16 2" />, mouth: <OpenMouth d="M94 144 C93 138 98 135.5 103 136 C109 135.5 113 139 112 145 C112 151 108 153.5 103 153.5 C97 153.5 94 150 94 144 Z" tongue="M97 149 Q103 143 109.5 149 Q103 155 97 149 Z" /> },
  asleep: { brows: <Brows d="M70 103 h15 M121 103 h15" />, mouth: <Line d="M100 145 h9" width={3.2} />, blush: 0.55, extra: <Bubble x={99} y={134} r={11} /> },
  loving: { brows: <Brows d="M70 96 q8 -5 16 -2 M120 94 q8 -3 16 2" />, mouth: <Line d="M94 140.5 q4.5 6 9 .5 q5 5.5 10 -.5" width={3.2} />, blush: 0.85, extra: <><Heart x={10} y={48} turn={-10} /><Heart x={0} y={74} s={0.65} /></> },
}

const faceShape = 'M48 92 C42 110 42 132 58 146 C72 157 90 160 104 160 C120 160 140 156 152 143 C164 128 160 108 154 92 C132 62 68 62 48 92 Z'
const Cup = ({ x, flip }: { x: number; flip: 1 | -1 }) => (
  <g transform={`translate(${x} 112) scale(${flip} 1)`}>
    <path d="M-4 -22 C6 -24 14 -14 14 0 C14 14 6 24 -4 22 Z" fill="#5c4456" {...stroke(phones.line)} />
    <path d="M-4 -23 C-18 -22 -20 -10 -20 0 C-20 10 -18 22 -4 23 C1 14 1 -14 -4 -23 Z" fill={phones.base} {...stroke(phones.line)} />
    <path d="M-14 -11 C-16 -4 -16 4 -14 10" fill="none" {...stroke(phones.light, 3.4)} />
  </g>
)

// nərgiz washes the dishes and is always right. She hears you, even with the headphones on.
export function Nergiz({ mood = 'calm', talking = false, fullCheeks: _, ...svg }: CastProps) {
  const pose = poses[mood]
  const face = faces[mood]
  const furious = mood === 'furious'
  const half = { top: 8, inner: 0, outer: 1, look: [1.5, 1.5] as [number, number], lash: 0.8 }
  const head = (
    <g transform="translate(-8 -2) scale(1.03)">
      {face.behind}
      <path d="M32 96 C24 40 62 6 104 6 C148 6 184 42 174 96 C180 120 180 142 170 160 C158 166 146 162 138 152 C115 152 91 152 68 152 C60 164 46 168 34 160 C24 142 26 118 32 96 Z" fill={hair.shade} {...stroke(hair.line, 2.3)} />
      <path d={faceShape} fill={skin.base} />
      <path d="M46 108 C60 102 80 104 104 104 C126 104 146 102 158 108 L154 88 C132 58 68 58 48 92 Z" fill={skin.shade} opacity="0.75" />
      <path d={faceShape} fill="none" {...stroke(skin.line, 2.8)} />
      <Blush at={[[68, 139], [140, 139]]} color={furious ? '#e4553f' : '#e9735c'} opacity={face.blush ?? 0.4} rx={12} />
      <circle cx="126" cy="146" r="1.8" fill="#5b2b22" />
      <Eyes
        mood={mood} color={iris} lashColor={lash}
        first={{ x: 78, y: 118, side: -1, w: 1.1, h: 0.94 }} second={{ x: 128, y: 118, side: 1, w: 1.1, h: 0.94 }}
        own={{
          calm: [half, half],
          smug: [{ top: 3, inner: 0, outer: 0, look: [3, 1.5], lash: 0.8 }, { top: 5, inner: 0, outer: 0, look: [3, 1.5], lash: 0.8 }],
          shocked: [{ top: 27, bottom: 24, iris: 0.8, lash: 0.7 }, { top: 27, bottom: 24, iris: 0.8, lash: 0.7 }],
          crying: [{ top: 9, inner: -2, outer: 3, look: [0, 1], wet: true, lash: 0.8 }, { top: 9, inner: -2, outer: 3, look: [0, 1], wet: true, lash: 0.8 }],
          furious: [{ top: 6, inner: 3, outer: -3, look: [0, 1], iris: 1, lash: 1 }, { top: 6, inner: 3, outer: -3, look: [0, 1], iris: 1, lash: 1 }],
          sleepy: [{ top: 1, inner: 1, outer: 4, look: [0, 6], lash: 0.7 }, 'down'],
        }}
      />
      <path d="M101 131.5 h5" fill="none" {...stroke(skin.line, 2.4)} />
      <Mouth talking={talking} x={103} y={145}>{face.mouth}</Mouth>
      <path d="M36 156 C24 134 24 110 31 92 C28 38 64 6 104 6 C146 6 180 38 175 92 C182 112 182 136 170 157 C162 161 152 158 145 151 C156 136 158 114 152.8 95.1 Q152 92 149.3 93.6 C147 95 142 96.5 137 97 C136 93 134 90 134.3 90.3 Q132 88 131.2 91.1 C131 92 130 96 128 98.5 C118 100 108 100 98 99.5 C97 95 95 91 95.3 91.3 Q93 89 92.2 92.1 C92 93 91 96 90 99 C78 98 66 96 56 92 C48 114 50 136 62 151 C55 158 46 161 36 156 Z" fill={hair.base} {...stroke(hair.line, 2.3)} />
      <path d="M62 95 C62 70 74 50 92 40 C84 58 82 78 84 98 C76 98 68 97 62 95 Z M112 98.5 C116 78 112 56 104 40 C124 50 134 72 134 96 C128 98 120 98.5 112 98.5 Z" fill={hair.mid} />
      <path d="M37 92 C38 72 46 56 58 46 C61 47 61 50 59 52 C50 63 46 76 45 92 C44 99 37 99 37 92 Z M66 41 C72 36 80 33 88 31 C91 32 90 35 88 36 C80 39 75 42 70 46 C66 48 63 44 66 41 Z M150 50 C158 58 162 68 164 80 C164 86 158 86 157 81 C155 70 152 62 147 55 C146 51 147 48 150 50 Z" fill={hair.shine} opacity="0.75" />
      <g transform={pose.phonesAt}><g className="cast-phones">
        <path d="M30 108 C24 28 60 2 102 2 C144 2 182 28 176 108" fill="none" stroke={phones.line} strokeWidth="15.5" /><path d="M30 108 C24 28 60 2 102 2 C144 2 182 28 176 108" fill="none" stroke="#fff4df" strokeWidth="10" />
        <path d="M62 13 Q82 5 106 5" fill="none" {...stroke('#fff', 3)} />
        <Cup x={30} flip={1} /><Cup x={176} flip={-1} />
      </g></g>
      {face.brows}
      {face.extra}
    </g>
  )
  return (
    <svg viewBox={sizes.nergiz.viewBox} aria-hidden="true" {...svg}>
      <Figure
        pose={pose}
        arm={{ cloth: jumper, skin, glove: gloves }}
        torso={<Clothes />}
        behind={<path d="M64 172 C62 154 134 154 132 172 Z" fill={jumper.shade} {...stroke(jumper.line)} />}
        yoke={<Yoke />}
        head={head}
        held={
          mood === 'loving' ? <Tea x={98} y={218} />
          : mood === 'calm' ? <Plate x={100} y={218} turn={-8} />
          : mood === 'asleep' && <Plate x={98} y={236} turn={20} />
        }
      />
      {mood === 'shocked' && <BrokenPlate />}
    </svg>
  )
}
