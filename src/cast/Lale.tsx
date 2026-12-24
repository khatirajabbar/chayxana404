import type { ReactNode } from 'react'
import type { CastProps, Mood } from './mood'
import { sizes } from './sizes'
import {
  at, Blush, Boot, bootTones, Braid, Bubble, Cloth, Drop, Eyes, Figure, Freckles, Heart, Line, Mouth, OpenMouth, SittingFoot, Steam, Stream, stroke, Tea,
  type Iris, type P, type Pose, type Tones,
} from './shared'

const iris: Iris = { dark: '#134a4c', mid: '#2c9a8c', light: '#a5f5d6', pupil: '#0b2e33' }
const skin: Tones = { base: '#ffdfc4', shade: '#f7bf9d', light: '#fff0de', line: '#a2553d' }
const hair: Tones & { mid: string; shine: string } = { base: '#6d3f2f', shade: '#54301f', mid: '#814d39', light: '#8f5a40', shine: '#bb8259', line: '#5c3022' }
const coat: Tones = { base: '#ffcb3d', shade: '#f0a627', light: '#ffe27d', line: '#a35c12' }
const coatInside = '#c97a1c'
const lash = '#3d201c'

/* ---------- how she stands ---------- */

type LalePose = Pose & { coat?: Coat; plait: [P, P, P, P]; tuft?: string }
type Coat = 'normal' | 'flying' | 'sitting'

const plaitDown: [P, P, P, P] = [[166, 136], [212, 150], [160, 186], [186, 222]]
const standing = <><Boot x={80} y={283} /><Boot x={118} y={283} flip /></>
const droop = 'translate(-3 1) skewX(26) scale(1.05 0.62)'

const poses: Record<Mood, LalePose> = {
  calm: {
    tilt: -1, head: [-5, 0, 0], plait: plaitDown, feet: standing,
    arms: [
      { shoulder: [62, 190], elbow: [34, 222], wrist: [18, 256], hand: 'none' },
      { shoulder: [134, 190], elbow: [174, 222], wrist: [137, 239], hand: 'none' },
    ],
  },
  happy: {
    tilt: -5, stretch: [0.98, 1.03], lift: 11, head: [-6, 0, 0], coat: 'flying',
    plait: [[164, 132], [196, 154], [212, 134], [208, 98]],
    feet: <><Boot x={74} y={280} turn={14} /><Boot x={126} y={274} turn={-24} flip /></>,
    arms: [
      { shoulder: [62, 190], elbow: [14, 214], wrist: [-6, 172] },
      { shoulder: [134, 192], elbow: [172, 220], wrist: [194, 190], hand: 'flop' },
    ],
  },
  smug: {
    tilt: 6, stretch: [0.95, 1.03], head: [3, 3, 0], plait: [[166, 136], [206, 148], [166, 186], [188, 216]],
    feet: <><Boot x={76} y={283} /><Boot x={124} y={283} flip /></>,
    arms: [
      { shoulder: [62, 188], elbow: [2, 206], wrist: [33, 234], hand: 'fist' },
      { shoulder: [134, 190], elbow: [162, 218], wrist: [170, 252], hand: 'none' },
    ],
  },
  shocked: {
    tilt: 8, stretch: [0.96, 1.04], head: [-5, -1, -3], shoulders: 4, plait: [[166, 136], [222, 150], [180, 84], [197, 50]], tuft: 'scale(1.05 1.2)',
    feet: <><Boot x={66} y={277} turn={26} /><Boot x={116} y={283} flip /></>,
    arms: [
      { shoulder: [62, 192], elbow: [-8, 190], wrist: [14, 118], hand: 'flop', front: true },
      { shoulder: [134, 192], elbow: [186, 214], wrist: [146, 165], thumb: -1, front: true },
    ],
  },
  crying: {
    tilt: -2, stretch: [1.04, 0.94], head: [-8, 0, 5], shoulders: 6, plait: [[166, 136], [198, 148], [166, 190], [182, 220]], tuft: droop,
    feet: <><Boot x={86} y={283} flip /><Boot x={112} y={283} /></>,
    arms: [
      { shoulder: [58, 192], elbow: [24, 244], wrist: [62, 214], hand: 'fist', front: true },
      { shoulder: [138, 192], elbow: [164, 246], wrist: [126, 215], hand: 'fist', front: true },
    ],
  },
  furious: {
    tilt: -8, stretch: [1.04, 0.97], head: [4, -6, 5], shoulders: 7, plait: [[166, 134], [200, 126], [178, 172], [204, 182]],
    feet: <><Boot x={62} y={283} /><Boot x={138} y={283} flip /></>,
    arms: [
      { shoulder: [60, 190], elbow: [34, 220], wrist: [16, 250], hand: 'fist' },
      { shoulder: [136, 190], elbow: [170, 218], wrist: [192, 244], hand: 'fist' },
    ],
  },
  sleepy: {
    tilt: 7, stretch: [0.98, 0.98], head: [9, 1, 4], plait: [[166, 138], [198, 150], [162, 188], [178, 216]], tuft: droop,
    feet: <><Boot x={84} y={283} /><Boot x={114} y={283} /></>,
    arms: [
      { shoulder: [62, 192], elbow: [-14, 204], wrist: [22, 162], hand: 'fist', front: true },
      { shoulder: [134, 190], elbow: [156, 226], wrist: [152, 268], hand: 'none' },
    ],
  },
  asleep: {
    head: [15, 6, 9], sit: 32, coat: 'sitting', plait: [[166, 136], [194, 148], [160, 172], [180, 194]], tuft: droop,
    feet: <><SittingFoot x={56} y={280} turn={-22} /><SittingFoot x={118} y={281} turn={20} /></>,
    arms: [
      { shoulder: [62, 190], elbow: [30, 212], wrist: [18, 240], hand: 'none' },
      { shoulder: [134, 190], elbow: [162, 210], wrist: [174, 240], hand: 'none' },
    ],
  },
  loving: {
    tilt: -4, stretch: [1.02, 0.98], head: [-10, 0, 1], plait: plaitDown,
    feet: <><Boot x={86} y={283} flip /><Boot x={114} y={283} turn={-10} /></>,
    arms: [
      { shoulder: [62, 190], elbow: [20, 232], wrist: [62, 233], front: true, thumb: -1 },
      { shoulder: [134, 190], elbow: [174, 234], wrist: [130, 234], front: true },
    ],
  },
}

const coats: Record<Coat, string> = {
  normal: 'M71.6 164 C49.6 187.7 32 234.9 23.2 269.4 Q32 282.2 48.5 275.8 Q62.8 288.7 82.6 282.2 Q102.4 291.9 122.2 282.2 Q138.7 288.7 151.9 275.8 Q166.2 279 175 267.2 C166.2 232.8 153 187.7 128.8 164 Z',
  flying: 'M71.6 164 C54 191.9 38.6 228.5 5.6 256.4 Q12.2 271.5 29.8 267.2 Q45.2 280.1 67.2 271.5 Q91.4 282.2 115.6 271.5 Q137.6 280.1 155.2 267.2 Q177.2 271.5 190.4 252.1 C159.6 226.3 146.4 189.8 128.8 164 Z',
  sitting: 'M74 196 C50 220 20 250 10 278 Q16 292 40 289 Q66 296 96 291 Q130 296 154 289 Q182 292 186 276 C174 248 150 220 126 196 Z',
}
const cape = 'M74 160 C54 168 44 184 42 199 Q54 207 68 202 Q84 212 100 204 Q116 212 130 202 Q144 206 154 196 C152 182 142 168 126 160 Z'

const Button = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r="4.6" fill="#fff2d2" {...stroke(coat.line, 2.4)} />

const Pocket = ({ spoon }: { spoon: boolean }) => (
  <g>
    {spoon && (
      <>
        <path d="M126 238 L131 222" fill="none" {...stroke('#7b7f8c', 5.4)} /><path d="M126 238 L131 222" fill="none" {...stroke('#e8ecf2', 2.6)} />
        <ellipse cx="133" cy="216" rx="5" ry="7" transform="rotate(16 133 216)" fill="#e8ecf2" {...stroke('#7b7f8c', 2.2)} />
      </>
    )}
    <path d="M106 236 Q122 239 138 234 L141 251 Q126 259 109 254 Z" fill={coat.base} {...stroke(coat.line, 2.6)} />
    <path d="M106.5 242 Q122 245 139 240" fill="none" {...stroke(coat.line, 2)} />
  </g>
)

function CoatBody({ shape, spoon }: { shape: Coat; spoon: boolean }) {
  const folds = {
    normal: 'M80 200 Q75 240 78 281 M48 274 Q48 263 53 255 M152 274 Q152 264 149 256',
    flying: 'M80 200 Q72 240 68 270 M30 266 Q38 254 45 246 M155 266 Q150 254 144 246',
    // the coat lies over her knees
    sitting: 'M80 236 Q74 250 80 268 M36 258 Q52 240 72 256 M100 257 Q120 240 138 258',
  }
  return (
    <>
      <Cloth d={coats[shape]} by="-8 -8" tones={coat} />
      <path d={folds[shape]} fill="none" {...stroke(coat.line, 2.2)} />
      {shape !== 'sitting' && <Pocket spoon={spoon} />}
      {(shape === 'sitting' ? [250] : [222, 244]).map((y) => <Button key={y} x={86} y={y} />)}
    </>
  )
}

/* ---------- her plait ---------- */

function Plait({ curve }: { curve: [P, P, P, P] }) {
  const [x, y] = curve[3]
  const [x0, y0] = at(...curve, 0.97)
  const turn = (Math.atan2(y - y0, x - x0) * 180) / Math.PI - 90
  return (
    <>
      <g transform={`translate(${x} ${y}) rotate(${turn.toFixed(1)})`}>
        <path d="M2.7 5.9 C-12 9 -12 19 -8.1 24 Q-5 28 -3.4 23.1 C-4 25 -3 23 -5.6 25.6 Q-2 22 0.3 26.6 C0 26 4 29 3.9 29 Q9 29 7.1 24.2 C7 24 7 21 8 19 C10 20 12 20 14 19 C12 13 9 8 8.3 6.6 Q6 2 2.7 5.9 Z" fill={hair.base} {...stroke(hair.line, 2.3)} />
        <path d="M0 8 Q-3 14 -3 19" fill="none" {...stroke(hair.light, 2)} />
      </g>
      <Braid curve={curve} count={7} from={31} to={17} tones={hair} />
      <g transform={`translate(${x} ${y}) rotate(${turn.toFixed(1)})`}>
        <path d="M-8 -3 Q0 -6 8 -3 V4 Q0 7 -8 4 Z" fill={bootTones.base} {...stroke(bootTones.line, 2.3)} />
      </g>
      {/* the hair behind her ear, gathered into the plait */}
      <path d="M140 112 C158 112 176 122 179 134 C181 146 172 153 162 151 C152 150 144 144 138 136 Z" fill={hair.base} {...stroke(hair.line, 2.3)} />
    </>
  )
}

/* ---------- her face ---------- */

const Brows = ({ d, width = 3 }: { d: string; width?: number }) => <Line d={d} color={lash} width={width} />

type Face = { brows: ReactNode; mouth: ReactNode; blush?: number; behind?: ReactNode; extra?: ReactNode }

const faces: Record<Mood, Face> = {
  calm: { brows: <Brows d="M58 95 q6 -5 12 -3 M102 91 q9 -5 18 2" />, mouth: <Line d="M76 141.5 Q84 148.5 93 141" width={3.2} /> },
  happy: {
    brows: <Brows d="M57 96 q7 -8 14 -5 M102 90 q10 -8 19 2" />,
    mouth: <OpenMouth d="M73 137 Q84 141 97 136 C98 148 92 153.5 85 153.5 C78 153.5 73 148 73 137 Z" tongue="M77 148.5 Q85 142.5 93.5 148 Q90.5 152.5 85 152.5 Q79.5 152.5 77 148.5 Z" />,
    blush: 0.6,
  },
  smug: { brows: <Brows d="M56 104 h16 M101 84 q9 -12 21 -3" width={3.4} />, mouth: <Line d="M70 144.5 Q84 151 95 143.5 Q100 140 100.5 134.5" width={3.6} />, blush: 0.52 },
  shocked: {
    brows: <Brows d="M52 88 q6 -9 15 -12 M102 75 q12 2 19 11" />,
    mouth: <OpenMouth d="M69 145 C69 136 77 138.5 85 137 C93 135 101 137 101 145 C103 153 97 161.5 86 160.5 C75 162.5 67 154 69 145 Z" tongue="M74 154 Q80 147.5 86 150.5 Q93 147 97 153 Q93 159 86 159 Q78 160 74 154 Z" />,
    blush: 0.42,
    extra: <><Drop x={22} y={62} turn={34} s={1.1} /><Drop x={40} y={36} s={0.8} turn={44} /><Drop x={178} y={52} s={0.9} turn={-34} /></>,
  },
  crying: {
    brows: <Brows d="M55 101 q5 -8 14 -13 M101 87 q11 4 18 12" />,
    mouth: <Line d="M73 148 q3.5 -6 7 -2 q3.5 3 6.5 -1 q3.5 -3.5 6.5 .5 q3 3 5 -.5" width={3.6} />,
    blush: 0.65,
    extra: <><Stream x={60} y={134} long={14} turn={8} /><Stream x={117} y={134} long={17} turn={-6} /></>,
  },
  furious: {
    brows: <Brows d="M53 95 Q63 97 75 107 M95 107 Q108 95 124 93" width={4.8} />,
    mouth: <><Line d="M77 148 Q84 140 92 147.5" /><Line d="M82 151.5 q3 1 5 -.2" /></>,
    blush: 0.85,
    behind: <><Steam x={56} y={40} flip={-1} /><Steam x={164} y={52} /></>,
  },
  sleepy: {
    brows: <Brows d="M57 102 q6 -10 14 -11 M102 86 q11 -4 20 7" />,
    mouth: <OpenMouth d="M75 145 C75 137 80 134.5 85 134.5 C91 134.5 95 138 95 145 C95 152 90 154.5 85 154.5 C79 154.5 75 152 75 145 Z" tongue="M78 149.5 Q85 142.5 92.5 149 Q90 153.3 85 153.3 Q80.5 153.3 78 149.5 Z" />,
    extra: <Drop x={133} y={125} s={0.75} turn={-20} />,
  },
  asleep: { brows: <Brows d="M58 99 q7 -4 13 -2 M102 97 q9 -4 18 1" />, mouth: <Line d="M88 146 q4 3 8 -.5" />, blush: 0.55, extra: <Bubble x={81} y={134} r={11} /> },
  loving: {
    brows: <Brows d="M57 93 q7 -8 14 -6 M103 86 q10 -4 18 5" />,
    mouth: <OpenMouth d="M77 141 Q82 145 86 141 Q90 145 96 140 C95 151 80 152 77 141 Z" />,
    blush: 0.75,
    extra: <><Heart x={14} y={78} /><Heart x={8} y={104} s={0.65} /></>,
  },
}

const faceShape = 'M47 88 C45 98 40 108 40 120 C40 141 62 157 85 157 C110 157 140 144 149 119 C155 104 152 92 150 84 C130 56 60 50 47 88 Z'
// her chin drops when she screams
const faceShapeOpen = 'M47 88 C45 98 40 108 40 120 C40 144 62 164 85 164 C110 164 140 147 149 119 C155 104 152 92 150 84 C130 56 60 50 47 88 Z'
const faceShapePuffed = 'M47 88 C45 98 32 110 32 127 C32 146 60 157 85 157 C112 157 148 150 153 127 C157 108 152 92 150 84 C130 56 60 50 47 88 Z'

// The front hair in one line: up the left side, over the top, down the right with a flick over the plait, then back along the fringe.
const frontHair = 'M39.3 131.7 C37 128 35 121 35 117.1 Q35 112 31.8 116 C31 117 25 120 22.1 120 Q17 120 20.6 116.4 C25 112 29 102 31 90 C31 60 50 22 108 22 C152 22 180 62 173 110 C175 120 181 128 185.3 129.9 Q190 132 185.3 134.1 C179 137 169 137 166.4 135.5 Q162 133 161.4 138.1 C161 141 158 147 154.9 149.7 Q151 153 152.4 148.1 C155 139 154 128 150 118 C153 100 149 86 144 79.1 Q141 75 140.4 80.1 C140 84 135 89 131.6 90.7 Q127 93 127.5 87.9 C128 82 123 73 119.1 70.1 Q115 67 114.3 72.1 C113 81 104 91 91.9 94.6 Q87 96 89.6 91.6 C93 86 93 77 92 74.7 Q90 70 88 74.7 C85 82 74 90 64.1 91.3 Q59 92 61.3 87.4 C62 86 62 82 62.2 83 Q61 78 57.9 82.1 C52 90 47 112 43 131 Q42 136 39.3 131.7 Z'
// the same, but the lock in front of her far cheek is short, because the cheeks puff up
const frontHairShort = 'M34.7 107.4 C35 108 35 106 35.2 107 Q34 102 33 107 C31 117 25 120 22.1 120 Q17 120 20.6 116.4 C25 112 29 102 31 90 C31 60 50 22 108 22 C152 22 180 62 173 110 C175 120 181 128 185.3 129.9 Q190 132 185.3 134.1 C179 137 169 137 166.4 135.5 Q162 133 161.4 138.1 C161 141 158 147 154.9 149.7 Q151 153 152.4 148.1 C155 139 154 128 150 118 C153 100 149 86 144 79.1 Q141 75 140.4 80.1 C140 84 135 89 131.6 90.7 Q127 93 127.5 87.9 C128 82 123 73 119.1 70.1 Q115 67 114.3 72.1 C113 81 104 91 91.9 94.6 Q87 96 89.6 91.6 C93 86 93 77 92 74.7 Q90 70 88 74.7 C85 82 74 90 64.1 91.3 Q59 92 61.3 87.4 C62 86 62 82 62.2 83 Q61 78 56.9 81 C50 86 42 100 39 107.3 Q37 112 34.7 107.4 Z'

// lalə runs the night shift. Her raincoat is far too big for her, and she wears it indoors.
export function Lale({ mood = 'calm', talking = false, ...svg }: CastProps) {
  const face = faces[mood]
  const pose = poses[mood]
  const furious = mood === 'furious'
  const holds = mood === 'loving'
  const shape = furious ? faceShapePuffed : mood === 'shocked' ? faceShapeOpen : faceShape
  const head = (
    <g transform="translate(-7 -1) scale(1.05)">
      {face.behind}
      {/* hair behind the head, with wisps at the nape */}
      <path d="M36 100 C28 50 66 22 106 22 C150 22 182 58 170 104 C168 122 164 132 160 140 C162 148 166 152 167.1 152.4 Q172 154 167.4 156.3 C162 159 154 158 151.9 156.3 Q148 153 149 158 C149 158 152 162 151.9 161.9 Q156 165 150.9 165 C144 165 134 160 128 152 C80 156 44 140 36 100 Z" fill={hair.shade} {...stroke(hair.line, 2.3)} />
      <Plait curve={pose.plait} />
      <path d={shape} fill={skin.base} />
      <path d="M44 104 C48 96 54 95 60 97 C74 96 84 101 94 99 C104 96 116 99 128 97 C138 96 146 105 149 124 L152 90 C130 50 60 50 47 88 Z" fill={skin.shade} opacity="0.75" />
      <path d="M58 150 Q72 157 85 157 Q106 157 124 148 Q104 152.5 86 152.5 Q70 152.5 58 150 Z" fill={skin.shade} />
      <path d={shape} fill="none" {...stroke(skin.line, 2.8)} />
      <Blush at={furious ? [[45, 136], [131, 138]] : [[55, 138], [128, 138]]} color={furious ? '#ee5a4a' : undefined} opacity={face.blush ?? 0.45} />
      <Freckles x={furious ? 45 : 56} y={136.5} /><Freckles x={128} y={136.5} />
      <g fill="#b9623e"><circle cx="77" cy="129.5" r="1.7" /><circle cx="83.5" cy="127" r="1.7" /><circle cx="90" cy="129.5" r="1.7" /></g>
      <Eyes mood={mood} color={iris} lashColor={lash} first={{ x: 67, y: 117, side: -1, w: 0.94, h: 1.06 }} second={{ x: 111, y: 117, side: 1, w: 1.16, h: 1.1 }}
        own={{
          smug: [{ top: 3.5, inner: 0, outer: -1, look: [3, 1.5], lash: 0.7 }, { top: 5.5, inner: 0, outer: -1, look: [3, 1.5], lash: 0.7 }],
          shocked: [{ top: 27, bottom: 24, iris: 0.82, look: [0, 0.5], lash: 0.7 }, { top: 27, bottom: 24, iris: 0.82, look: [0, 0.5], lash: 0.7 }],
        }}
      />
      <path d="M81 132 q2.3 2.3 4.6 .3" fill="none" {...stroke(skin.line, 2.2)} />
      <Mouth talking={talking} x={85} y={146}>{face.mouth}</Mouth>

      {/* the tuft on top droops and stands up with her mood */}
      <g transform="translate(112 26)"><g transform={pose.tuft}>
        <path d="M24.1 3.2 C-30 -6 -38 -12 -46.9 -11.4 Q-52 -11 -48.1 -14.3 C-38 -23 -17 -23 -10.1 -14.1 Q-7 -10 -7.6 -15.1 C-8 -19 -2 -28 7.1 -30.6 Q12 -32 9.5 -27.5 C7 -23 7 -15 12 -8 C18 -12 25 -13 28.2 -11.8 Q33 -10 28.3 -8 C26 -7 23 -2 24.5 3.1 Q26 8 24.1 3.2 Z" fill={hair.base} {...stroke(hair.line, 2.3)} />
      </g></g>
      <path d={furious ? frontHairShort : frontHair} fill={hair.base} {...stroke(hair.line, 2.3)} />
      {/* no outline between the tuft and the head: it grows out of it */}
      <g transform="translate(112 26)"><g transform={pose.tuft}>
        <path d="M-24 5 C-22 -4 -14 -6 -6 -6 C4 -8 20 -6 24.5 7 C16 14 -14 14 -24 5 Z" fill={hair.base} />
        <path d="M-12 -9 C-18 -14 -26 -16 -34 -15 M4 -9 C2 -15 3 -20 6 -24" fill="none" {...stroke(hair.light, 2)} />
      </g></g>
      {/* the clumps in a lighter tone, and the shadow side */}
      <path d="M59 92 C62 86 62 82 61 78 C68 60 82 46 102 36 C92 48 89 58 90 70 C85 82 74 90 59 92 Z M127 93 C128 82 123 73 115 67 C112 54 114 44 120 34 C134 44 141 58 141 75 C140 84 135 89 127 93 Z" fill={hair.mid} />
      <path d="M150 118 C158 98 158 74 146 50 C160 64 172 84 169 108 C166 122 160 136 154 146 C155 136 154 127 150 118 Z" fill={hair.shade} opacity="0.6" />
      {/* the shine follows the clumps */}
      <path d="M49 80 C50 62 61 50 76 43 C66 54 59 66 56 80 C54 86 49 86 49 80 Z M80 52 C85 46 91 43 98 41 C93 47 90 52 88 59 C86 64 78 60 80 52 Z M124 46 C130 50 134 56 136 63 C136 68 130 68 128 62 C127 56 125 51 124 46 Z" fill={hair.shine} opacity="0.85" />
      {face.brows}
      {face.extra}
    </g>
  )
  return (
    <svg viewBox={sizes.lale.viewBox} aria-hidden="true" {...svg}>
      <Figure
        pose={pose}
        arm={{ cloth: coat, skin, loose: 1.28, hidden: 7 }}
        torso={<CoatBody shape={pose.coat ?? 'normal'} spoon={!holds && mood !== 'calm'} />}
        behind={
          <>
            <path d="M30 176 C16 138 60 134 98 134 C146 132 188 142 178 176 C174 194 134 194 100 194 C70 194 36 194 30 176 Z" fill={coat.shade} {...stroke(coat.line)} />
            <path d="M46 172 C40 150 160 146 164 168 C160 182 52 184 46 172 Z" fill={coatInside} />
          </>
        }
        yoke={
          <>
            <Cloth d={cape} by="-3 -6" tones={coat} />
            <path d="M80 164 Q77 186 79 205" fill="none" {...stroke(coat.line, 2.4)} />
            {!holds && <Button x={87} y={186} />}
          </>
        }
        over={mood === 'calm' && <Pocket spoon={false} />}
        head={head}
        held={holds && <Tea x={96} y={217} />}
      />
    </svg>
  )
}
