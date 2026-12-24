import type { ReactNode } from 'react'
import type { CastProps, Mood } from './mood'
import { sizes } from './sizes'
import { Blush, Bubble, Cloth, ClosedEye, Drop, Eye, Heart, Line, Mouth, OpenMouth, Steam, Stream, stroke, Tea, type Iris, type P, type Tones } from './shared'

const iris: Iris = { dark: '#1f2a4a', mid: '#4f62a0', light: '#c3d2ff', pupil: '#0f1428' }
const fur: Tones = { base: '#e6e9f0', shade: '#bfc6d6', light: '#ffffff', line: '#646b83' }
const leaf: Tones = { base: '#86b356', shade: '#628f3e', light: '#b4d683', line: '#3f6427' }
const lash = '#3b3f55'

/* ---------- how she sleeps ---------- */

type DolmaPose = {
  roll: number; stretch: P // the whole bundle
  head: [number, number, number] // turn, right, down
  flipper?: [number, number, number] // the front flipper outside the blanket: right, down, turn
  tail?: number // the tail flippers at the other end
  hood?: boolean // the blanket is pulled over her head
}
const poses: Record<Mood, DolmaPose> = {
  calm: { roll: 0, stretch: [1, 1], head: [-6, 0, 0], tail: 0 },
  happy: { roll: -5, stretch: [0.99, 1.03], head: [-10, 0, -4], flipper: [128, 250, -48], tail: -24 },
  smug: { roll: 0, stretch: [1.02, 0.98], head: [8, 4, -2], flipper: [44, 266, 14], tail: 10 },
  shocked: { roll: 3, stretch: [0.98, 1.05], head: [3, 0, -13], flipper: [136, 240, -66], tail: -38 },
  crying: { roll: 0, stretch: [1.02, 0.96], head: [-10, 0, 7], flipper: [98, 258, 8], tail: 14 },
  furious: { roll: -4, stretch: [1.03, 0.98], head: [-4, 0, 5], tail: -30, hood: true },
  sleepy: { roll: 0, stretch: [1, 0.98], head: [10, 5, 3], tail: 6 },
  asleep: { roll: 0, stretch: [1.05, 0.9], head: [-14, -3, 5], flipper: [26, 276, 24], tail: 16 },
  loving: { roll: 0, stretch: [1.01, 1], head: [-8, 0, -3], flipper: [88, 262, 2], tail: -14 },
}

const Flipper = ({ at: [x, y, turn] }: { at: [number, number, number] }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <path d="M-10 -10 C6 -16 26 -12 36 -2 C40 4 34 9 28 7 C27 12 20 13 16 10 C10 14 -4 14 -10 8 Z" fill={fur.base} {...stroke(fur.line, 3)} />
    <path d="M28 7 L23 2 M16 10 L13 4" fill="none" {...stroke(fur.line, 2)} />
  </g>
)
const bundle = 'M52 198 C80 176 132 176 168 196 C196 210 208 236 204 262 C202 282 186 292 160 292 L56 292 C30 292 20 274 22 250 C24 226 34 208 52 198 Z'

/* ---------- her face ---------- */

type Face = { eyes: ReactNode; mouth: ReactNode; blush?: number; extra?: ReactNode }
const eyes = (up: boolean, left = 0, right = 0) => (
  <>
    <g transform={`rotate(${left} 48 206)`}><ClosedEye x={48} y={206} side={-1} w={0.98} up={up} color={lash} flick={false} /></g>
    <g transform={`rotate(${right} 102 206)`}><ClosedEye x={102} y={206} side={1} w={1.04} up={up} color={lash} flick={false} /></g>
  </>
)
const catMouth = (width = 3) => <Line d="M64 234 Q69 239 74 233.5 Q80 239 86 233.5" color={lash} width={width} />

const faces: Record<Mood, Face> = {
  calm: { eyes: eyes(false), mouth: catMouth() },
  // she dreams of fish
  happy: {
    eyes: eyes(true), mouth: <OpenMouth d="M63 232 Q69 236 74 232.5 Q80 236 87 231.5 C87 243 80 246 75 246 C69 246 63 242 63 232 Z" tongue="M67 241.5 Q75 236.5 83 241 Q79 245 75 245 Q71 245 67 241.5 Z" />, blush: 0.7,
    extra: <g transform="translate(150 142)"><g className="cast-puff">
      <path d="M-22 14 C-40 12 -38 -10 -22 -10 C-20 -26 6 -28 12 -16 C30 -20 38 0 24 8 C22 20 2 22 -4 14 C-10 20 -20 20 -22 14 Z" fill="#fffdf8" {...stroke('#b08d80', 2.4)} /><circle cx="-26" cy="24" r="4.5" fill="#fffdf8" {...stroke('#b08d80', 2.2)} /><circle cx="-34" cy="34" r="2.6" fill="#fffdf8" {...stroke('#b08d80', 2)} />
      <path d="M-18 0 C-8 -11 6 -9 12 0 L21 -7 V7 L12 0 C6 9 -8 10 -18 0 Z" fill="#7fb9d6" {...stroke('#3a6c88', 2.2)} /><circle cx="-9" cy="-1.5" r="1.7" fill="#24465a" />
    </g></g>,
  },
  smug: { eyes: <>{eyes(false, -6, 6)}<Line d="M36 189 h16 M94 184 q8 -8 18 -2" color={lash} width={3.4} /></>, mouth: <Line d="M62 234 Q68 240 74 234.5 Q84 243 94 229" color={lash} width={3.4} />, blush: 0.6 },
  // one eye comes half open. That is as shocked as she gets.
  shocked: {
    eyes: (
      <>
        <ClosedEye x={48} y={206} side={-1} w={0.98} up={false} color={lash} flick={false} />
        <Eye x={102} y={204} side={1} w={1.2} h={1.1} top={10} inner={0} outer={1} look={[-2, 1]} iris={0.92} lash={0.8} color={iris} lashColor={lash} flick={false} />
        <Line d="M38 186 q8 -5 16 -1 M92 178 q10 -10 21 -2" color={lash} width={3.4} />
      </>
    ),
    mouth: <OpenMouth d="M67 240 C66 234 70 233 75 233 C81 232.5 84 235 83 240 C84 246 80 248.5 75 248 C70 248.5 66 246 67 240 Z" />,
    extra: <Drop x={10} y={166} turn={30} s={1.1} />,
  },
  crying: { eyes: <>{eyes(false, 14, -14)}<Line d="M36 194 q8 -2 15 -9 M99 184 q7 7 16 9" color={lash} width={3.2} /></>, mouth: <Line d="M61 238 q4 -7 7.5 -2 q3.5 3.5 6.5 -.5 q4 -4 7.5 .5 q3.5 3 6 -1.5" color={lash} width={3.4} />, blush: 0.7, extra: <><Stream x={42} y={216} long={20} turn={9} /><Stream x={110} y={216} long={20} turn={-9} /></> },
  furious: { eyes: <>{eyes(false, 12, -12)}<Line d="M34 185 Q48 187 60 198 M90 198 Q103 186 118 184" color={lash} width={5} /></>, mouth: <Line d="M63 239 Q75 229 87 239" color={lash} width={3.4} />, blush: 0.95, extra: <><Steam x={18} y={152} flip={-1} s={0.8} /><Steam x={126} y={148} s={0.8} /></> },
  sleepy: { eyes: eyes(false, 0, 0), mouth: <OpenMouth d="M63 241 C62 234 68 232.5 75 232.5 C82 232.5 88 234 87 241 C87 249 82 252 75 252 C68 252 63 249 63 241 Z" tongue="M67 246 Q75 239.5 83.5 246 Q75 254 67 246 Z" />, extra: <Drop x={120} y={210} s={0.8} turn={-24} /> },
  asleep: { eyes: eyes(false), mouth: <Line d="M70 236 Q75 240 81 235.5" color={lash} />, blush: 0.65, extra: <Bubble x={69} y={224} r={12} /> },
  loving: { eyes: eyes(true), mouth: catMouth(3.2), blush: 0.9, extra: <><Heart x={18} y={148} s={0.75} /><Heart x={130} y={142} s={1.1} turn={10} /></> },
}

// dolma is a Caspian seal pup, rolled up in a green blanket like the filling of a vine leaf. She is always asleep.
export function Dolma({ mood = 'calm', talking = false, fullCheeks: _, ...svg }: CastProps) {
  const pose = poses[mood]
  const face = faces[mood]
  const [turn, right, down] = pose.head
  const furious = mood === 'furious'
  return (
    <svg viewBox={sizes.dolma.viewBox} aria-hidden="true" {...svg}>
      <g transform={`rotate(${pose.roll} 110 292) translate(110 292) scale(${pose.stretch.join(' ')}) translate(-110 -292)`}>
        <g className="cast-breathe">
          {/* the tail looks out at the other end */}
          <g transform={`rotate(${pose.tail ?? 0} 192 262)`}><g className="cast-tail">
            <path d="M190 250 C206 244 214 232 226 226 C236 224 240 232 236 240 C244 242 246 252 238 256 C226 262 210 268 196 272 Z" fill={fur.base} {...stroke(fur.line, 3)} /><path d="M236 240 L220 248" fill="none" {...stroke(fur.line, 2.2)} />
          </g></g>
          <Cloth d={bundle} tones={leaf} by="-8 -9">
            {/* the blanket has the veins of a leaf */}
            <path d="M60 236 C100 220 150 222 204 254 M112 224 C118 210 128 200 142 190 M144 226 C152 214 164 206 178 202 M104 226 C112 244 118 264 118 292 M140 226 C152 242 160 264 162 292 M172 236 C184 250 190 268 190 286" fill="none" {...stroke(leaf.shade, 3)} />
            <path d="M120 196 C134 190 148 192 160 198 M170 206 q8 4 13 10" fill="none" {...stroke(leaf.light, 5)} />
          </Cloth>
          {/* the folded edge */}
          <path d="M150 292 C168 276 182 262 204 258 C204 280 188 292 160 292 Z" fill={leaf.light} {...stroke(leaf.line, 2.8)} />
          <g transform={`translate(${right} ${down}) rotate(${turn} 75 252)`}>
            <g className="cast-head">
              <path d="M75 148 C112 148 134 176 134 208 C134 238 112 258 75 258 C38 258 16 238 16 208 C16 176 38 148 75 148 Z" fill={fur.shade} {...stroke(fur.line, 3)} />
              <path d="M72 151 C106 151 127 177 127 205 C127 234 106 252 72 252 C40 252 19 236 19 206 C19 177 42 151 72 151 Z" fill={fur.base} />
              {/* soft spots, and the shine */}
              <g fill={fur.shade} opacity="0.85"><ellipse cx="92" cy="162" rx="8" ry="5" transform="rotate(18 92 162)" /><ellipse cx="110" cy="173" rx="5" ry="3.6" transform="rotate(40 110 173)" /><ellipse cx="76" cy="168" rx="4" ry="3" /><ellipse cx="122" cy="192" rx="3" ry="4.6" /></g>
              <path d="M30 184 C35 172 43 164 53 160 C57 161 56 164 53 166 C45 170 40 177 36 187 C33 191 28 189 30 184 Z" fill="#fff" />
              {face.eyes}
              <Blush at={[[34, 224], [117, 224]]} color={furious ? '#e4553f' : '#f493a0'} opacity={face.blush ?? 0.5} rx={12} ry={8} />
              {/* two round cheeks with whiskers, and the nose */}
              <path d="M75 224 C66 214 47 220 48 232 C49 243 66 246 75 236 C84 246 102 243 102 232 C103 220 84 214 75 224 Z" fill={fur.light} />
              <path d="M56 229 h.1 M60 235 h.1 M94 229 h.1 M90 235 h.1" fill="none" {...stroke(fur.line, 2.6)} />
              <path d="M44 229 L26 225 M45 236 L29 238 M106 229 L124 225 M105 236 L121 238" fill="none" {...stroke(fur.line, 1.9)} />
              <path d="M67 219 Q75 215.5 83 219 Q83 225 75 229 Q67 225 67 219 Z" fill="#4c4f66" {...stroke('#33364a', 2)} /><path d="M71 220 h4" fill="none" {...stroke('#a7abc2', 2.2)} />
              <Mouth talking={talking} x={75} y={240}>{face.mouth}</Mouth>
              {/* the blanket pulled over her head, with the stalk of the leaf */}
              {pose.hood
                ? <path d="M10 222 C2 172 34 136 76 136 C120 136 150 172 140 224 C136 230 130 228 128 220 C126 190 108 170 75 170 C42 170 26 190 22 220 C20 228 14 230 10 222 Z" fill={leaf.base} {...stroke(leaf.line)} />
                : <path d="M52 156 C56 140 90 136 100 152 C94 162 62 166 52 156 Z" fill={leaf.base} {...stroke(leaf.line, 2.8)} />}
              <path d={pose.hood ? 'M76 138 C74 128 78 122 86 120 M76 140 C74 152 74 160 75 168' : 'M77 144 C75 134 79 127 88 124 M60 154 Q76 146 92 151'} fill="none" {...stroke(leaf.line, pose.hood ? 4 : 3)} />
              {face.extra}
            </g>
          </g>
          {/* the blanket is tucked in under her chin */}
          <path d="M8 270 C22 254 48 262 76 262 C104 262 126 250 144 262 C152 274 146 292 132 292 L28 292 C10 292 2 282 8 270 Z" fill={leaf.base} {...stroke(leaf.line)} />
          <path d="M22 278 C50 272 96 274 134 270" fill="none" {...stroke(leaf.light, 4)} />
          {pose.flipper && <Flipper at={pose.flipper} />}
          {mood === 'loving' && <Tea x={136} y={258} s={1.3} />}
        </g>
      </g>
    </svg>
  )
}
