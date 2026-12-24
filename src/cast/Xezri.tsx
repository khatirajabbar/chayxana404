import type { ReactNode } from 'react'
import type { CastProps, Mood } from './mood'
import { sizes } from './sizes'
import { Blush, Bubble, Cloth, Drop, Eyes, Figure, Heart, Line, Mouth, OpenMouth, Steam, Stream, stroke, Tea, type Iris, type Pose, type Tones } from './shared'

const iris: Iris = { dark: '#7a3d12', mid: '#dd922b', light: '#ffeaa0', pupil: '#3a1a0c' }
const skin: Tones = { base: '#ffe6d8', shade: '#f3c3b4', light: '#fff3ea', line: '#a25a55' }
const hair = { base: '#a091c6', shade: '#7d6ea8', mid: '#b8abd9', shine: '#e9e2f8', line: '#584a80' }
const wool: Tones = { base: '#f6ead3', shade: '#dcc6a2', light: '#fffaf0', line: '#8d6f4c' }
const shorts: Tones = { base: '#5d5a86', shade: '#444168', light: '#8784b3', line: '#302e4e' }
const scarf: Tones = { base: '#2fa193', shade: '#1f7d74', light: '#8be0cc', line: '#125850' }
const lash = '#3f3360'

/* ---------- how he hangs in the air ---------- */

type XezriPose = Pose & { scarf: keyof typeof tails }

// The two ends of the scarf. They fly to the right, like his hair, and never touch the ground.
const tails = {
  breeze: ['M130 176 C160 186 170 160 196 172 C214 180 222 172 232 164', 'M126 184 C150 206 170 186 190 200 C204 210 214 206 222 200'],
  up: ['M130 172 C160 176 172 150 188 142 C204 134 210 120 224 110', 'M128 180 C160 192 180 172 200 168 C216 164 222 152 234 148'],
  droop: ['M130 178 C152 186 160 204 166 222 C170 234 176 238 182 240', 'M124 184 C140 200 142 216 144 230 C146 240 150 244 156 248'],
  whip: ['M130 174 C150 156 162 190 180 170 C196 150 208 184 230 158', 'M126 184 C146 176 156 210 176 192 C192 178 204 206 222 192'],
}

// One foot is bare. The wind took the other sock too, but it brought that one back.
const Foot = ({ x, y, turn = 0, flip = false, sock = false }: { x: number; y: number; turn?: number; flip?: boolean; sock?: boolean }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${flip ? -1 : 1} 1)`}>
    {sock ? (
      <>
        <path d="M-7 -30 L-7 -6 C-11 -4 -20 -3 -21 3 C-21 9 -10 9 0 9 C7 9 10 6 10 1 L9 -30 Z" fill="#f2a08a" {...stroke('#8f4334', 2.6)} />
        <path d="M-6 -13 H8.5 M-6 -20 H8.5" fill="none" stroke="#fff3e0" strokeWidth="4" />
      </>
    ) : (
      <>
        <path d="M-6 -30 L-6 -6 C-10 -4 -15 -1 -15 4 C-15 9 -8 9 0 9 C7 9 9 6 9 1 L8 -30 Z" fill={skin.base} {...stroke(skin.line, 2.6)} />
        <path d="M-10 8 v-3.5 M-5.5 8.5 v-3.5" fill="none" {...stroke(skin.line, 1.7)} />
      </>
    )}
  </g>
)

const poses: Record<Mood, XezriPose> = {
  calm: {
    tilt: 3, lift: 9, head: [-4, 0, 0], scarf: 'breeze', feet: <><Foot x={82} y={278} turn={10} /><Foot x={114} y={276} turn={26} sock /></>,
    arms: [
      { shoulder: [62, 190], elbow: [30, 212], wrist: [20, 236] },
      { shoulder: [134, 190], elbow: [168, 216], wrist: [146, 238], hand: 'none' },
    ],
  },
  happy: {
    tilt: -10, lift: 24, stretch: [0.98, 1.03], head: [-4, 0, 0], scarf: 'up', feet: <><Foot x={80} y={272} turn={34} /><Foot x={118} y={270} turn={56} sock /></>,
    arms: [
      { shoulder: [62, 190], elbow: [14, 198], wrist: [2, 162] },
      { shoulder: [134, 192], elbow: [176, 214], wrist: [196, 196], thumb: -1 },
    ],
  },
  // both hands behind his head, lying back on the wind
  smug: {
    tilt: 14, lift: 18, head: [-8, 0, 0], scarf: 'breeze', feet: <><Foot x={74} y={270} turn={40} /><Foot x={98} y={276} turn={-6} sock /></>,
    arms: [
      { shoulder: [62, 190], elbow: [2, 200], wrist: [30, 234], hand: 'fist' },
      { shoulder: [134, 190], elbow: [170, 214], wrist: [146, 238], hand: 'none' },
    ],
  },
  shocked: {
    tilt: 8, lift: 26, stretch: [0.95, 1.05], head: [-4, 0, -4], shoulders: 4, scarf: 'up', feet: <><Foot x={72} y={272} turn={24} /><Foot x={122} y={272} turn={-20} flip sock /></>,
    arms: [
      { shoulder: [62, 192], elbow: [6, 206], wrist: [-4, 160], front: true },
      { shoulder: [134, 192], elbow: [182, 216], wrist: [150, 170], thumb: -1, front: true },
    ],
  },
  crying: {
    tilt: -2, lift: 3, stretch: [1.04, 0.94], head: [-9, 0, 6], shoulders: 6, scarf: 'droop', feet: <><Foot x={88} y={280} flip /><Foot x={110} y={280} sock /></>,
    arms: [
      { shoulder: [58, 192], elbow: [22, 240], wrist: [58, 212], hand: 'fist', front: true },
      { shoulder: [138, 192], elbow: [158, 220], wrist: [152, 246], hand: 'none' },
    ],
  },
  furious: {
    tilt: -9, lift: 12, stretch: [1.04, 0.97], head: [3, -5, 5], shoulders: 7, scarf: 'whip', feet: <><Foot x={66} y={278} turn={12} /><Foot x={128} y={276} turn={-10} flip sock /></>,
    arms: [
      { shoulder: [60, 190], elbow: [38, 216], wrist: [18, 238], hand: 'fist' },
      { shoulder: [136, 190], elbow: [164, 212], wrist: [184, 232], hand: 'fist' },
    ],
  },
  sleepy: {
    tilt: 8, lift: 4, head: [9, 2, 5], scarf: 'droop', feet: <><Foot x={84} y={280} turn={6} /><Foot x={112} y={280} turn={10} sock /></>,
    arms: [
      { shoulder: [62, 192], elbow: [44, 222], wrist: [44, 250] },
      { shoulder: [134, 192], elbow: [186, 208], wrist: [161, 160], hand: 'fist', front: true },
    ],
  },
  // curled up in the air
  asleep: {
    tilt: 15, lift: 20, stretch: [1, 0.97], head: [-2, -4, 8], scarf: 'droop', feet: <><Foot x={62} y={262} turn={58} /><Foot x={78} y={272} turn={50} sock /></>,
    arms: [
      { shoulder: [62, 190], elbow: [24, 226], wrist: [62, 228], hand: 'fist' },
      { shoulder: [134, 190], elbow: [162, 230], wrist: [118, 232], hand: 'fist' },
    ],
  },
  loving: {
    tilt: -3, lift: 12, stretch: [1.02, 0.98], head: [-9, 0, 1], scarf: 'up', feet: <><Foot x={86} y={276} flip turn={-8} /><Foot x={112} y={274} turn={22} sock /></>,
    arms: [
      { shoulder: [62, 190], elbow: [26, 230], wrist: [60, 231], front: true, thumb: -1 },
      { shoulder: [134, 190], elbow: [170, 230], wrist: [133, 231], front: true },
    ],
  },
}

/* ---------- clothes ---------- */

const sweater = 'M70 166 C54 186 46 214 42 238 Q50 250 70 250 L128 250 Q148 250 154 238 C150 214 142 184 126 166 Z'

const Clothes = ({ pocket }: { pocket: boolean }) => (
  <>
    <Cloth d="M56 238 C50 252 52 264 56 268 Q74 274 92 268 L98 256 L104 268 Q122 274 140 268 C144 262 146 250 140 238 Z" tones={shorts} />
    <Cloth d={sweater} tones={wool}>
      {/* knitted wind */}
      <path d="M36 214 q10 -9 20 0 t20 0 t20 0 t20 0 t20 0 t24 0" fill="none" {...stroke(scarf.base, 4)} />
      <path d="M36 224 q10 -9 20 0 t20 0 t20 0 t20 0 t20 0 t24 0" fill="none" {...stroke(hair.mid, 4)} />
    </Cloth>
    <path d="M45 238 Q50 243 70 243 L128 243 Q146 243 151 238 M62 243 v6 M74 243 v7 M86 243 v7 M98 243 v7 M110 243 v7 M122 243 v7 M134 243 v6" fill="none" {...stroke(wool.line, 2)} />
    {pocket && <Loot />}
  </>
)

// One of nərgiz's rubber gloves, which she is still looking for.
const Loot = () => (
  <g transform="translate(118 222) rotate(6)">
    <path d="M-7 2 C-9 -8 -12 -14 -9 -16 C-6 -17 -5 -12 -4 -10 C-5 -17 -5 -21 -2 -21 C1 -21 1 -15 1 -11 C2 -17 4 -20 6 -19 C9 -18 7 -12 6 -9 C9 -12 12 -12 12 -9 C12 -6 8 -2 7 2 Z" fill="#ff93a8" {...stroke('#a53f5b', 2)} />
    <path d="M-13 0 H13 L12 15 Q0 20 -12 15 Z" fill={wool.light} {...stroke(wool.line, 2.4)} /><path d="M-9 5 H9" fill="none" stroke={wool.line} strokeWidth="1.6" strokeDasharray="3 2.5" />
  </g>
)

const Tail = ({ d }: { d: string }) => (
  <g>
    <path d={d} fill="none" stroke={scarf.line} strokeWidth="24" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={scarf.base} strokeWidth="18.5" strokeLinejoin="round" />
    {/* stripes across, made with a dashed line */}
    <path d={d} fill="none" stroke={scarf.light} strokeWidth="18.5" strokeDasharray="5 19" strokeDashoffset="-8" />
    <path d={d} fill="none" stroke={scarf.line} strokeWidth="24" pathLength="100" strokeDasharray="2.6 200" strokeDashoffset="-97.4" />
  </g>
)

/* ---------- his face ---------- */

const Brows = ({ d, width = 3 }: { d: string; width?: number }) => <Line d={d} color={lash} width={width} />

type Face = { brows: ReactNode; mouth: ReactNode; blush?: number; behind?: ReactNode; extra?: ReactNode }
const faces: Record<Mood, Face> = {
  calm: { brows: <Brows d="M57 95 q8 -4 15 2 M101 95 q8 -8 20 -5" />, mouth: <><Line d="M76 143 Q88 149.5 99 140" width={3} /><path d="M91 145 l2.6 4 l2.6 -5.5 Z" fill="#fffdf8" {...stroke('#7a2a2a', 1.6)} /></> },
  happy: {
    brows: <Brows d="M56 95 q8 -8 16 -2 M101 92 q9 -10 21 -4" />,
    mouth: <><OpenMouth d="M71 139 Q86 143 102 135 C103 148 95 156 86 155.5 C77 155 71 149 71 139 Z" tongue="M76 150 Q86 143.5 96 149 Q92 154.5 86 154.5 Q80 154 76 150 Z" /><path d="M90 141 l3 5.5 l3.6 -6.6 Z" fill="#fffdf8" /></>,
    blush: 0.6,
  },
  smug: { brows: <Brows d="M56 101 q8 -2 16 3 M101 87 q9 -11 21 -5" width={3.4} />, mouth: <><path d="M72 143 Q88 148 102 135 Q100 151 87 151.5 Q77 151 72 143 Z" fill="#fffdf8" {...stroke('#7a2a2a', 2.6)} /><path d="M75 147 Q88 150 100 141" fill="none" {...stroke('#7a2a2a', 1.6)} /></>, blush: 0.5 },
  shocked: {
    brows: <Brows d="M52 89 q6 -9 15 -10 M104 79 q12 0 19 9" />,
    mouth: <><OpenMouth d="M73 146 C72 138 79 139 86 138 C93 136 99 139 99 146 C100 154 94 159.5 86 159 C78 160 72 154 73 146 Z" tongue="M77 153 Q86 147.5 95 153 Q91 158.5 86 158 Q80 158.5 77 153 Z" /><path d="M89 139 l2.5 4.5 l3 -4.3 Z" fill="#fffdf8" /></>,
    extra: <><Drop x={18} y={76} turn={24} s={1.1} /><Drop x={30} y={48} s={0.8} turn={40} /></>,
  },
  crying: {
    brows: <Brows d="M55 100 q6 -8 15 -12 M103 87 q11 4 17 12" />,
    mouth: <Line d="M72 148 q4 -7 8 -2.5 q4 3 7 -1 q4 -4 8 1 q3 3 5 -1" width={3.6} />,
    blush: 0.65,
    extra: <><Stream x={60} y={131} long={15} turn={8} /><Stream x={117} y={131} long={18} turn={-6} /></>,
  },
  furious: {
    brows: <Brows d="M52 93 Q64 96 75 106 M97 106 Q108 95 124 91" width={4.8} />,
    mouth: <><path d="M74 145 Q88 139 101 144 Q102 152 98 152.5 Q88 149 78 153 Q73 152 74 145 Z" fill="#fffdf8" {...stroke('#7a2a2a', 2.4)} /><path d="M81 143 v8 M88 142 v8 M95 142.5 v8.5" fill="none" {...stroke('#7a2a2a', 1.7)} /></>,
    blush: 0.85,
    behind: <><Steam x={46} y={48} flip={-1} /></>,
  },
  sleepy: { brows: <Brows d="M56 97 q7 -7 15 -5 M102 89 q10 -5 19 3" />, mouth: <OpenMouth d="M77 146 C76 139 81 136 87 136.5 C93 136 97 140 96 146 C96 152 92 155 87 155 C81 155 77 152 77 146 Z" tongue="M80 150 Q87 144 93.5 150 Q87 156 80 150 Z" /> },
  asleep: { brows: <Brows d="M57 98 q7 -4 14 -1 M102 95 q9 -4 18 1" />, mouth: <Line d="M88 146 q5 4 10 -1" width={3} />, blush: 0.55, extra: <Bubble x={79} y={134} r={11} /> },
  loving: { brows: <Brows d="M55 92 q8 -8 16 -4 M102 88 q10 -7 19 1" />, mouth: <OpenMouth d="M76 142 Q81 146 86 142 Q91 146 98 140 C97 152 80 154 76 142 Z" />, blush: 0.75, extra: <><Heart x={16} y={78} /><Heart x={10} y={104} s={0.65} /></> },
}

// one strand rolls up at the end, like wind on an old map
const gust = 'M108 34 C134 6 168 -10 200 -14 C230 -17 234 14 214 15 C201 15 201 1 211 1'
const faceShape = 'M48 86 C43 100 40 112 43 126 C48 142 68 159 86 159 C108 159 138 146 147 122 C152 108 151 96 148 84 C128 52 62 52 48 86 Z'

// xəzri is the north wind, and small. The wind always blows from the left, so everything he owns flies to the right.
export function Xezri({ mood = 'calm', talking = false, fullCheeks: _, ...svg }: CastProps) {
  const pose = poses[mood]
  const face = faces[mood]
  const furious = mood === 'furious'
  const low = pose.scarf === 'droop'
  const head = (
    <g transform="translate(-6 0) scale(1.04)">
      {face.behind}
      {/* the hair that streams away behind him */}
      <g className="cast-hair"><g transform={low ? 'rotate(10 120 60)' : mood === 'shocked' ? 'rotate(-14 140 70)' : undefined}>
        <path d={gust} fill="none" {...stroke(hair.line, 17)} /><path d={gust} fill="none" {...stroke(hair.mid, 12.4)} />
        <path d="M100 50 C130 30 180 26 210.9 31.2 Q216 32 213.4 36.4 C210 42 198 48 191.1 49.2 Q186 50 191 51 C206 54 226 50 237.2 45.8 Q242 44 239.7 48.6 C232 64 208 74 189.1 72.4 Q184 72 188.4 74.5 C198 80 214 84 222.9 82.7 Q228 82 224.6 85.9 C214 98 190 100 174.9 95.5 Q170 94 172.6 98.4 C176 104 186 112 191 113 Q196 114 191.2 115.8 C180 120 162 116 148 104 C120 96 100 80 100 50 Z" fill={hair.shade} {...stroke(hair.line, 2.3)} />
      </g></g>
      <path d="M60 80 C60 130 90 150 128 140 C156 130 164 100 156 70 Z" fill={hair.shade} />
      {/* the ear */}
      <path d="M144 106 C152 97 163 103 161 115 C160 126 151 131 142 126 Z" fill={skin.base} {...stroke(skin.line, 2.8)} /><path d="M155 109 q-6 1 -6 9" fill="none" {...stroke(skin.line, 1.9)} />
      <path d={faceShape} fill={skin.base} />
      <path d="M44 106 C52 97 62 98 72 98 C88 92 104 98 120 96 C134 94 142 100 149 112 L148 84 C128 50 62 50 48 86 Z" fill={skin.shade} opacity="0.65" />
      <path d={faceShape} fill="none" {...stroke(skin.line, 2.8)} />
      <Blush at={[[58, 135], [126, 136]]} color={furious ? '#ee5a4a' : '#f28a92'} opacity={face.blush ?? 0.45} />
      <Eyes
        mood={mood} color={iris} lashColor={lash} flick={false}
        first={{ x: 66, y: 115, side: -1, w: 0.95, h: 0.98 }} second={{ x: 111, y: 115, side: 1, w: 1.14, h: 1.02 }}
        own={{
          calm: [{ top: 17, inner: 3, outer: -5, look: [1, 0.5] }, { top: 17, inner: 3, outer: -5, look: [1, 0.5] }],
          smug: [{ top: 4, inner: 2, outer: -4, look: [3, 1], lash: 0.7 }, { top: 6, inner: 2, outer: -4, look: [3, 1], lash: 0.7 }],
          shocked: [{ top: 27, bottom: 24, iris: 0.8, lash: 0.7 }, { top: 27, bottom: 24, iris: 0.8, lash: 0.7 }],
          sleepy: [{ top: 4, inner: 1, outer: 5, look: [0, 5], lash: 0.5 }, 'down'],
        }}
      />
      {/* a pointed nose, red from the cold */}
      <ellipse cx="80" cy="130" rx="6" ry="4.5" fill="#f28a92" opacity="0.6" /><path d="M81 125.5 Q75 130 82 132.5" fill="none" {...stroke(skin.line, 2.3)} />
      <Mouth talking={talking} x={88} y={146}>{face.mouth}</Mouth>
      <path d="M42 107.3 C32 84 40 52 61.6 38.7 Q66 36 61 34.8 C58 34 50 28 48.3 24.6 Q46 20 50.6 22.3 C58 26 72 26 84 24 C104 14 128 14 150 10 C166 8 180 2 187.7 -3.2 Q192 -6 191.3 -0.9 C190 8 180 18 172.6 21.7 Q168 24 173.1 24.7 C182 26 196 22 203.4 18.3 Q208 16 206.2 20.8 C202 32 188 42 177 44.8 Q172 46 176.6 48.3 C180 50 190 50 193 49.2 Q198 48 195.5 52.4 C190 62 174 66 167.1 64.8 Q162 64 164.3 68.6 C168 76 170 90 167.4 99.1 Q166 104 161.7 101.2 C160 100 156 96 155.6 94.9 Q154 90 151.2 94.3 C150 96 146 98 145.1 98 Q140 98 141.2 93 C142 90 142 84 140.8 82.3 Q138 78 136.1 82.8 C134 88 124 94 117.1 94 Q112 94 115.1 89.9 C118 86 120 80 119.6 78.9 Q118 74 114.7 77.9 C108 86 94 92 83.1 92 Q78 92 81.6 88.4 C84 86 86 82 86 81.1 Q86 76 81.6 78.5 C72 84 56 94 46.8 107.7 Q44 112 42 107.3 Z" fill={hair.base} {...stroke(hair.line, 2.3)} />
      <path d="M62 84 C74 58 104 44 140 40 C112 54 98 66 92 86 C82 80 72 80 62 84 Z M112 92 C116 74 132 62 158 56 C142 68 136 78 136 92 C128 88 120 88 112 92 Z" fill={hair.mid} />
      <path d="M54 66 C62 48 78 36 98 31 C101 32 100 35 97 37 C82 44 70 54 62 68 C57 73 51 72 54 66 Z M110 28 C122 24 134 22 146 20 C148 22 146 25 143 26 C133 28 124 30 115 34 C110 35 107 31 110 28 Z" fill={hair.shine} opacity="0.85" />
      {face.brows}
      {face.extra}
    </g>
  )
  return (
    <svg viewBox={sizes.xezri.viewBox} aria-hidden="true" {...svg}>
      <Figure
        scale={0.9}
        pose={pose}
        arm={{ cloth: wool, skin }}
        torso={<Clothes pocket={mood !== 'loving' && mood !== 'asleep'} />}
        behind={<g className="cast-scarf">{tails[pose.scarf].map((d) => <Tail key={d} d={d} />)}</g>}
        yoke={
          <>
            <path d="M54 158 C44 168 44 186 54 194 C74 206 122 206 142 194 C152 186 152 168 142 158 Z" fill={scarf.base} {...stroke(scarf.line)} />
            <path d="M52 178 C74 192 122 192 144 178" fill="none" {...stroke(scarf.line, 2.2)} />
            <path d="M62 190 l4 7 M80 194 l2 8 M116 194 l-2 8 M134 189 l-5 8" fill="none" {...stroke(scarf.light, 4)} />
            <path d="M122 172 C136 168 148 176 146 188 C144 200 128 202 122 194 C116 186 116 176 122 172 Z" fill={scarf.base} {...stroke(scarf.line, 2.8)} /><path d="M126 180 q8 -3 13 3" fill="none" {...stroke(scarf.line, 2)} />
          </>
        }
        head={head}
        held={mood === 'loving' && <Tea x={97} y={219} />}
      />
    </svg>
  )
}
