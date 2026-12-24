import { useId, type ReactNode } from 'react'
import type { CastProps, Mood } from './mood'
import { sizes } from './sizes'
import { Blush, Boot, Bubble, Cloth, Drop, Eyes, Figure, Heart, Line, Mouth, OpenMouth, SittingFoot, Steam, Stream, stroke, Tea, type Iris, type Pose, type Tones } from './shared'

const iris: Iris = { dark: '#223f66', mid: '#4a86c4', light: '#c2ecff', pupil: '#101d33' }
const skin: Tones = { base: '#f8d0a6', shade: '#e9ad7e', light: '#ffe5c6', line: '#93502f' }
const hair = { base: '#4a3a47', shade: '#32253a', mid: '#5e4b59', shine: '#a08898', line: '#2a1d26' }
const coat: Tones = { base: '#cf6a48', shade: '#a94a32', light: '#ee9a70', line: '#76301f' }
const shoes: Tones = { base: '#5b7f86', shade: '#41616a', light: '#a9cdd1', line: '#2c464d' }
const lash = '#2a1d26'

/* ---------- how he stands ---------- */

// the last three numbers of `moustache`: where it sits, and how far it has turned
type KamranPose = Pose & { coat?: 'flying' | 'sitting'; moustache: [number, number, number] }

// legs in striped socks, because the coat ends at his knees
const Leg = ({ x, turn = 0, flip = false }: { x: number; turn?: number; flip?: boolean }) => (
  <g transform={`rotate(${turn} ${x} 262)`}>
    <path d={`M${x} 248 V282`} fill="none" {...stroke('#76614f', 21)} /><path d={`M${x} 248 V282`} fill="none" stroke="#fbecd2" strokeWidth="15.5" />
    <path d={`M${x - 7.5} 266 h15 M${x - 7.5} 273 h15`} fill="none" stroke="#5b7f86" strokeWidth="3.2" />
    <Boot x={x} y={283} high={6} tones={shoes} flip={flip} />
  </g>
)
const standing = <><Leg x={80} /><Leg x={117} flip /></>

const poses: Record<Mood, KamranPose> = {
  calm: {
    tilt: 2, head: [6, 0, 0], feet: standing, moustache: [113, 137, -17],
    arms: [
      { shoulder: [62, 190], elbow: [34, 226], wrist: [64, 226], front: true, thumb: -1 },
      { shoulder: [134, 190], elbow: [158, 220], wrist: [156, 244] },
    ],
  },
  happy: {
    tilt: 5, stretch: [0.98, 1.03], lift: 12, head: [7, 0, 0], coat: 'flying', moustache: [112, 134, 15],
    feet: <><Leg x={76} turn={26} /><Leg x={122} turn={-10} flip /></>,
    arms: [
      { shoulder: [62, 190], elbow: [20, 216], wrist: [6, 190] },
      { shoulder: [134, 192], elbow: [180, 204], wrist: [188, 166], thumb: -1 },
    ],
  },
  // twirls the end of his moustache
  smug: {
    tilt: -5, stretch: [0.96, 1.03], head: [-3, -2, 0], moustache: [112, 138, -14],
    feet: <><Leg x={74} /><Leg x={122} turn={-8} flip /></>,
    arms: [
      { shoulder: [62, 190], elbow: [8, 210], wrist: [38, 232], hand: 'fist' },
      { shoulder: [134, 192], elbow: [190, 206], wrist: [160, 162], hand: 'fist', front: true },
    ],
  },
  shocked: {
    tilt: -7, stretch: [0.95, 1.05], head: [-5, 0, -4], shoulders: 4, moustache: [128, 159, 76],
    feet: <><Leg x={80} /><Leg x={124} turn={-24} flip /></>,
    arms: [
      { shoulder: [62, 192], elbow: [6, 206], wrist: [8, 162], front: true },
      { shoulder: [134, 192], elbow: [190, 200], wrist: [190, 152], thumb: -1, front: true },
    ],
  },
  crying: {
    tilt: 3, stretch: [1.04, 0.94], head: [9, 0, 6], shoulders: 5, moustache: [111, 138, -4],
    feet: <><Leg x={86} flip /><Leg x={112} /></>,
    arms: [
      { shoulder: [62, 192], elbow: [44, 220], wrist: [36, 246] },
      { shoulder: [134, 192], elbow: [152, 220], wrist: [160, 246], thumb: -1 },
    ],
  },
  furious: {
    tilt: 8, stretch: [1.04, 0.97], head: [-3, 5, 5], shoulders: 7, moustache: [112, 137, 5],
    feet: <><Leg x={62} turn={6} /><Leg x={134} turn={-6} flip /></>,
    arms: [
      { shoulder: [60, 190], elbow: [36, 212], wrist: [14, 232], hand: 'fist' },
      { shoulder: [136, 190], elbow: [160, 214], wrist: [178, 238], hand: 'fist' },
    ],
  },
  sleepy: {
    tilt: -6, stretch: [1, 0.97], head: [15, 6, 6], moustache: [118, 152, -26],
    feet: <><Leg x={84} /><Leg x={112} /></>,
    arms: [
      { shoulder: [62, 192], elbow: [48, 222], wrist: [52, 250] },
      { shoulder: [134, 192], elbow: [154, 222], wrist: [166, 248], thumb: -1 },
    ],
  },
  // sits with the moustache on his forehead
  asleep: {
    head: [-15, -6, 9], sit: 32, coat: 'sitting', moustache: [106, 90, 8],
    feet: <><SittingFoot x={58} y={280} turn={-18} tones={shoes} /><SittingFoot x={130} y={281} turn={22} tones={shoes} /></>,
    arms: [
      { shoulder: [62, 190], elbow: [38, 224], wrist: [72, 224], hand: 'fist' },
      { shoulder: [134, 190], elbow: [160, 226], wrist: [122, 226], hand: 'fist' },
    ],
  },
  loving: {
    tilt: 4, stretch: [1.02, 0.98], head: [10, 0, 1], moustache: [111, 135, 12],
    feet: <><Leg x={86} flip /><Leg x={114} turn={-6} /></>,
    arms: [
      { shoulder: [62, 190], elbow: [26, 230], wrist: [61, 231], front: true, thumb: -1 },
      { shoulder: [134, 190], elbow: [172, 230], wrist: [136, 231], front: true },
    ],
  },
}

/* ---------- the coat with too many pockets ---------- */

const coats = {
  normal: 'M72 166 C58 186 48 224 42 258 Q70 268 98 265 Q128 268 154 258 C150 224 140 186 126 166 Z',
  flying: 'M72 166 C60 190 44 226 24 246 Q58 268 98 260 Q140 268 172 246 C154 226 138 190 126 166 Z',
  sitting: 'M72 198 C52 222 28 252 18 280 Q30 293 58 290 Q98 296 140 290 Q168 293 178 280 C168 252 146 222 126 198 Z',
}

function Pocket({ x, y, turn, w = 24, children }: { x: number; y: number; turn: number; w?: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      {children}
      <path d={`M${-w / 2} 0 H${w / 2} L${w / 2 - 1} 14 Q0 19 ${1 - w / 2} 14 Z`} fill={coat.base} {...stroke(coat.line, 2.4)} />
      <path d={`M${-w / 2 - 1} -1 H${w / 2 + 1} L${w / 2} 5 L0 8 L${-w / 2} 5 Z`} fill={coat.light} {...stroke(coat.line, 2.2)} />
    </g>
  )
}
const Pencil = () => <><path d="M-4 0 V-13 L-1 -19 L2 -13 V0 Z" fill="#f6c445" {...stroke('#8a5a1c', 1.9)} /><path d="M-2.3 -16.5 L-1 -19 L.4 -16.5 Z" fill="#4a3324" /></>
const Paper = () => <><path d="M-6 0 V-12 H7 V0 Z" fill="#fffdf8" {...stroke('#a08d78', 1.9)} /><path d="M-3 -8 H4 M-3 -4.5 H3" fill="none" {...stroke('#a08d78', 1.4)} /></>

function Coat({ shape, paint }: { shape: keyof typeof coats; paint: string }) {
  const sit = shape === 'sitting' ? 22 : 0
  return (
    <>
      <Cloth d={coats[shape]} tones={coat}><path d={coats[shape]} fill={paint} /></Cloth>
      <g transform={`translate(0 ${sit})`}>
        <path d="M112 172 Q116 210 113 262" fill="none" {...stroke(coat.line, 2.4)} />
        {!sit && (
          <>
            <Pocket x={66} y={240} turn={6} w={28}><Pencil /></Pocket>
            <Pocket x={134} y={238} turn={-7} w={26}><Paper /></Pocket>
            <Pocket x={95} y={226} turn={3} w={20} />
          </>
        )}
        <Pocket x={72} y={209} turn={-5} w={22} />
        <Pocket x={133} y={210} turn={6} w={20}><Pencil /></Pocket>
        <circle cx="105" cy={sit ? 224 : 250} r="4" fill="#fbecd2" {...stroke(coat.line, 2.2)} />
      </g>
    </>
  )
}

/* ---------- curls ---------- */

// Every curl is a ball of hair with a spiral in it: x, y, size, turn.
type Curl = [number, number, number, number]
const back: Curl[] = [
  [40, 112, 12, 0], [31, 92, 15, 40], [33, 69, 16, 80], [43, 47, 17, 120], [61, 31, 17, 160], [83, 21, 18, 190], [107, 17, 19, 220],
  [130, 23, 17, 250], [149, 37, 17, 290], [163, 56, 16, 320], [168, 78, 14, 350], [161, 97, 11, 20],
]
const inner: Curl[] = [[60, 52, 13, 30], [82, 43, 14, 90], [106, 38, 14, 170], [129, 45, 13, 230], [148, 58, 11, 280]]
const front: Curl[] = [[53, 84, 13, 30], [152, 82, 11, 300], [68, 67, 16, 70], [140, 68, 13, 260], [94, 61, 17, 110], [119, 64, 15, 200]]

const Spiral = ([x, y, r, turn]: Curl) => (
  <path key={`${x} ${y}`} transform={`translate(${x} ${y}) rotate(${turn}) scale(${r / 16})`} d="M9 6 C4 13 -8 11 -9 1 C-9 -8 3 -11 6 -3 C8 3 -1 6 -3 1" fill="none" {...stroke(hair.shade, 2.6)} />
)
// two springs that never lie down
const springs = 'M100 10 C88 0 94 -14 104 -10 C112 -6 104 2 99 -3 M118 8 C120 -4 132 -10 137 -3'

/* ---------- his face ---------- */

// Bushy brows are filled shapes, not lines.
const Brow = ({ x, y, turn = 0, flip = 1 }: { x: number; y: number; turn?: number; flip?: 1 | -1 }) => (
  <path d="M-10 2 C-6 -5 5 -6 11 0 C6 1 -2 1 -8 5 Z" transform={`translate(${x} ${y}) rotate(${turn}) scale(${flip} 1)`} fill={lash} {...stroke(lash, 1.4)} />
)
const Moustache = ({ at: [x, y, turn], sad }: { at: [number, number, number]; sad: boolean }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <g className="cast-moustache">
      <path
        d={sad ? 'M0 -4 C-6 -8 -16 -4 -19 10 C-13 7 -6 7 0 2 C6 7 13 7 19 10 C16 -4 6 -8 0 -4 Z' : 'M0 -4 C-6 -9 -15 -7 -18 -1 C-20 2 -24 1 -25 -4 C-29 4 -21 11 -13 8 C-7 7 -3 5 0 2 C3 5 7 7 13 8 C21 11 29 4 25 -4 C24 1 20 2 18 -1 C15 -7 6 -9 0 -4 Z'}
        fill="#4b3a44" {...stroke(hair.line, 2)}
      />
      <path d={sad ? 'M-14 0 Q-10 -4 -6 -3 M6 -3 Q10 -4 14 0' : 'M-15 0 Q-10 -4 -5 -3 M5 -3 Q10 -4 15 0'} fill="none" {...stroke(hair.shine, 1.8)} />
      {/* sticky tape, because the glue gave up */}
      <path d="M-30 -5 L-17 -10 L-13.5 -3 L-26.5 2.5 Z" transform={turn > 0 && turn < 40 ? 'scale(-1 1)' : undefined} fill="#fff6cf" opacity="0.92" {...stroke('#cdb06a', 1.6)} />
    </g>
  </g>
)

type Face = { brows: ReactNode; mouth: ReactNode; blush?: number; behind?: ReactNode; extra?: ReactNode }
const faces: Record<Mood, Face> = {
  calm: { brows: <><Brow x={84} y={88} turn={-4} flip={-1} /><Brow x={129} y={86} turn={4} /></>, mouth: <Line d="M105 149 Q113 153.5 121 148" width={3} /> },
  happy: {
    brows: <><Brow x={84} y={86} turn={-8} flip={-1} /><Brow x={130} y={84} turn={8} /></>,
    mouth: <><OpenMouth d="M98 143 Q111 147 125 142 C126 152 119 156 111 156 C103 156 97 151 98 143 Z" /><path d="M104 145.5 h6.5 v4 h-6 Z M114 145.3 h6 l-.5 4 h-5.5 Z" fill="#fffdf8" /></>,
    blush: 0.6,
  },
  smug: { brows: <><Brow x={84} y={98} turn={6} flip={-1} /><Brow x={129} y={82} turn={-6} /></>, mouth: <Line d="M99 149 Q112 155 124 145" width={3.4} />, blush: 0.5 },
  shocked: {
    brows: <><Brow x={83} y={80} turn={-16} flip={-1} /><Brow x={131} y={78} turn={16} /></>,
    mouth: <OpenMouth d="M95 145 C95 137 102 138 108 137.5 C115 136 121 139 120 146 C121 154 115 160 107.5 159.5 C100 161 94 153 95 145 Z" tongue="M99 153 Q107 147 116 153 Q112 159 107 158.5 Q102 158.5 99 153 Z" />,
    extra: <><Drop x={190} y={62} turn={-34} s={1.1} /><Drop x={12} y={56} turn={34} s={0.9} /></>,
  },
  crying: {
    brows: <><Brow x={86} y={91} turn={-24} flip={-1} /><Brow x={128} y={89} turn={24} /></>,
    mouth: <OpenMouth d="M99 150 q4 -4 8 -1.5 q5 -3 10 .5 q5 1 4 5 q-5 -1 -10 1 q-6 -1 -11 0 q-3 -2 -1 -5 Z" />,
    blush: 0.65,
    extra: <><Stream x={77} y={131} long={16} turn={6} /><Stream x={140} y={131} long={13} turn={-7} /></>,
  },
  furious: {
    brows: <><Brow x={85} y={97} turn={24} flip={-1} /><Brow x={129} y={96} turn={-24} /></>,
    mouth: <><path d="M101 147 h20 q4 4 0 8 h-20 q-4 -4 0 -8 Z" fill="#fffdf8" {...stroke('#7a2a2a', 2.4)} /><path d="M107 147 v8 M112 147 v8 M117 147 v8" fill="none" {...stroke('#7a2a2a', 1.7)} /></>,
    blush: 0.8,
    behind: <><Steam x={40} y={36} flip={-1} /><Steam x={158} y={36} /></>,
  },
  sleepy: { brows: <><Brow x={84} y={92} turn={-14} flip={-1} /><Brow x={130} y={88} turn={12} /></>, mouth: <OpenMouth d="M100 141 C99 134 105 132 110 132.5 C116 132 121 136 120 142 C120 148 115 150 110 150 C104 150 100 147 100 141 Z" tongue="M103 145 Q110 139.5 117 145 Q110 151 103 145 Z" /> },
  asleep: { brows: <><Brow x={84} y={103} turn={-4} flip={-1} /><Brow x={129} y={103} turn={4} /></>, mouth: <OpenMouth d="M104 146 Q110 142 116 146 Q116 151 110 151 Q104 151 104 146 Z" />, blush: 0.5, extra: <Bubble x={106} y={132} r={11} /> },
  loving: {
    brows: <><Brow x={84} y={86} turn={-12} flip={-1} /><Brow x={130} y={84} turn={12} /></>,
    mouth: <OpenMouth d="M101 145 Q111 149 121 144 C121 153 104 156 101 145 Z" />,
    blush: 0.75,
    extra: <><Heart x={192} y={74} turn={10} /><Heart x={196} y={100} s={0.65} /></>,
  },
}

const faceShape = 'M50 90 C45 104 43 120 48 133 C56 150 82 158 106 158 C130 158 150 148 155 130 C158 116 154 102 150 88 C134 56 68 54 50 90 Z'
const faceShapeOpen = 'M50 90 C45 104 43 120 48 133 C56 154 82 164 107 164 C132 164 150 151 155 130 C158 116 154 102 150 88 C134 56 68 54 50 90 Z'
const faceShapePuffed = 'M50 90 C46 104 38 112 39 126 C41 148 76 159 106 159 C138 159 162 146 162 126 C162 110 154 102 150 88 C134 56 68 54 50 90 Z'

const collar = 'M74 162 C62 168 54 178 48 194 Q60 204 74 202 L126 202 Q142 204 152 194 C144 178 136 168 124 162 Z'

const Notebook = () => (
  <g transform="translate(90 222) rotate(-12)">
    <path d="M-14 -17 H14 V15 H-14 Z" fill="#5b7f86" {...stroke('#2c464d', 2.6)} /><path d="M-9 -11 H9 V-1 H-9 Z" fill="#fffdf8" />
    <path d="M-6 -7.5 H6 M-6 -4 H3" fill="none" {...stroke('#a08d78', 1.5)} /><path d="M-10 -20 v5 M-4 -20 v5 M2 -20 v5 M8 -20 v5" fill="none" {...stroke('#2c464d', 2)} />
  </g>
)

// kamran, nine years old, is a detective. His moustache is held on with sticky tape, and never straight.
export function Kamran({ mood = 'calm', talking = false, fullCheeks: _, ...svg }: CastProps) {
  const id = 'k' + useId().replace(/\W/g, '')
  const paint = `url(#${id})`
  const pose = poses[mood]
  const face = faces[mood]
  const puffed = mood === 'furious'
  const shape = puffed ? faceShapePuffed : mood === 'shocked' ? faceShapeOpen : faceShape
  const head = (
    <g transform="translate(-6 0) scale(1.03)">
      {face.behind}
      <path d="M38 112 C36 140 60 152 100 152 C140 152 164 136 160 100 Z" fill={hair.shade} />
      {back.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="none" stroke={hair.line} strokeWidth="5" />)}
      <path d={springs} fill="none" {...stroke(hair.line, 9.6)} /><path d={springs} fill="none" {...stroke(hair.base, 5)} />
      {back.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={hair.base} />)}
      <ellipse cx="100" cy="72" rx="62" ry="50" fill={hair.base} />
      {back.map(Spiral)}
      {inner.map(Spiral)}
      {/* the ear */}
      <path d="M52 112 C42 104 32 112 35 123 C37 133 46 137 54 131 Z" fill={skin.base} {...stroke(skin.line, 2.8)} /><path d="M41 117 q6 0 6 8" fill="none" {...stroke(skin.line, 1.9)} />
      <path d={shape} fill={skin.base} />
      <path d="M46 108 C54 96 64 100 72 98 C86 104 100 98 112 99 C126 102 138 96 154 108 L152 88 C130 50 66 50 48 88 Z" fill={skin.shade} opacity="0.7" />
      <path d={shape} fill="none" {...stroke(skin.line, 2.8)} />
      <Blush at={puffed ? [[56, 137], [151, 136]] : [[66, 136], [144, 135]]} color={puffed ? '#ee5a4a' : '#ee7f63'} opacity={face.blush ?? 0.42} />
      <Eyes
        mood={mood} color={iris} lashColor={lash} flick={false}
        first={{ x: 85, y: 115, side: -1, w: 1.14, h: 1 }} second={{ x: 130, y: 115, side: 1, w: 0.98, h: 0.97 }}
        own={{
          smug: [{ top: 4, inner: 1, outer: 0, look: [3, 1], lash: 0.6 }, { top: 16, look: [3, 1] }],
          sleepy: [{ top: 6, inner: 0, outer: 5, look: [0, 5], lash: 0.5 }, 'down'],
          shocked: [{ top: 27, bottom: 24, iris: 0.8, lash: 0.7 }, { top: 27, bottom: 24, iris: 0.8, lash: 0.7 }],
        }}
      />
      <path d="M105 127 C106 131.5 113 131.5 114 127.5" fill="none" {...stroke(skin.line, 2.3)} />
      <Mouth talking={talking} x={112} y={150}>{face.mouth}</Mouth>
      {front.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={hair.mid} {...stroke(hair.line, 2.3)} />)}
      <path d="M56 76 C60 50 80 40 104 40 C126 40 144 50 148 74 C130 62 74 60 56 76 Z" fill={hair.base} />
      {front.map(Spiral)}
      {/* the shine, broken by the curls */}
      <path d="M38 58 C44 44 54 36 64 32 C66 34 66 37 63 39 C54 44 48 51 45 60 C42 66 36 65 38 58 Z M80 24 C88 18 98 15 106 16 C108 18 107 21 104 21 C97 21 90 24 84 28 C80 30 77 27 80 24 Z" fill={hair.shine} opacity="0.75" />
      {face.brows}
      <Moustache at={pose.moustache} sad={mood === 'crying'} />
      {face.extra}
    </g>
  )
  return (
    <svg viewBox={sizes.kamran.viewBox} aria-hidden="true" {...svg}>
      <pattern id={id} width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(6)">
        <path d="M4 0 V17 M0 4 H17" stroke="#8f3a28" strokeWidth="3.6" opacity="0.55" /><path d="M12.5 0 V17 M0 12.5 H17" stroke="#ffe3b5" strokeWidth="1.6" opacity="0.8" />
      </pattern>
      <Figure
        scale={0.92}
        pose={pose}
        arm={{ cloth: coat, skin, paint }}
        torso={<Coat shape={pose.coat ?? 'normal'} paint={paint} />}
        behind={<path d="M44 176 C38 146 160 144 158 172 C156 190 48 194 44 176 Z" fill={coat.shade} {...stroke(coat.line)} />}
        yoke={
          <>
            <path d={collar} fill={coat.base} /><path d={collar} fill={paint} />
            {/* the big collar is turned up */}
            <path d="M58 158 C48 166 46 180 50 194 L108 206 C98 188 84 170 76 158 Z" fill={coat.light} {...stroke(coat.line)} />
            <path d="M144 158 C154 166 156 180 152 192 L109 206 C118 186 124 170 128 158 Z" fill={coat.light} {...stroke(coat.line)} />
          </>
        }
        head={head}
        held={mood === 'loving' ? <Tea x={98} y={218} /> : mood === 'calm' && <Notebook />}
      />
    </svg>
  )
}
