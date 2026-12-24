import type { CastProps, Mood } from './mood'
import './cast.css'

const brass = '#e9a93a'
const brassShade = '#bf7a1f'
const brassLight = '#ffdc82'

// How far the eyelids hang down, from 0 (wide open) to 34 (shut).
const lids: Partial<Record<Mood, number>> = { calm: 17, happy: 11, smug: 21, shocked: 0, asleep: 34 }

// samo, an old samovar with a teapot on his head and a tap for a nose.
export function Samo({ mood = 'calm', talking = false, fullCheeks: _, ...svg }: CastProps) {
  return (
    <svg viewBox="0 0 200 300" aria-hidden="true" {...svg}>
      <Steam thick={mood === 'shocked'} />
      <g className="cast-line">
        {/* stubby legs and the foot */}
        <path d="M66 262 q-22 8 -20 30 h22 q0 -16 14 -26 Z M134 262 q22 8 20 30 h-22 q0 -16 -14 -26 Z" fill={brassShade} />
        <path d="M58 250 h84 q8 0 8 9 t-8 9 h-84 q-8 0 -8 -9 t8 -9 Z" fill={brass} />

        <g className="cast-breathe">
          {/* handles */}
          <path d="M38 152 C2 142 0 194 36 194" fill="none" stroke="var(--ink)" strokeWidth="16" />
          <path d="M38 152 C2 142 0 194 36 194" fill="none" stroke="#d8432f" strokeWidth="7" />
          <path d="M162 152 C198 142 200 194 164 194" fill="none" stroke="var(--ink)" strokeWidth="16" />
          <path d="M162 152 C198 142 200 194 164 194" fill="none" stroke="#d8432f" strokeWidth="7" />
          {/* the belly */}
          <path d="M50 124 C20 150 28 218 70 250 H130 C172 218 180 150 150 124 Z" fill={brass} />
          <path d="M130 126 H148 C175 152 168 216 128 247 H110 C144 214 152 160 130 126 Z" fill={brassShade} stroke="none" />
          <path d="M48 150 C40 172 44 194 56 214" fill="none" stroke={brassLight} strokeWidth="8" />
          {/* the rim */}
          <path d="M50 108 h100 q8 0 8 10 t-8 10 h-100 q-8 0 -8 -10 t8 -10 Z" fill={brassLight} />

          {/* the teapot on his head */}
          <g className="cast-lid">
            <path d="M136 72 q30 -14 26 14 q-6 14 -28 10" fill="none" stroke="var(--ink)" strokeWidth="13" />
            <path d="M136 72 q30 -14 26 14 q-6 14 -28 10" fill="none" stroke="#fff8e7" strokeWidth="4" />
            <path d="M66 92 C48 92 48 66 30 60 q8 -10 20 -4 q12 10 22 14 Z" fill="#fff8e7" />
            <path d="M60 82 C60 52 140 52 140 82 C140 100 126 108 100 108 C74 108 60 100 60 82 Z" fill="#fff8e7" />
            <path d="M72 60 q28 -18 56 0 q-28 10 -56 0 Z" fill="#d8432f" />
            <circle cx="100" cy="46" r="7" fill="#d8432f" />
            <path d="M100 74 l7 9 l-7 9 l-7 -9 Z M80 78 l5 6 l-5 6 l-5 -6 Z M120 78 l5 6 l-5 6 l-5 -6 Z" fill="#2f8f8a" stroke="none" />
          </g>

          {/* eyes */}
          <g className="cast-eyes">
            {[73, 127].map((x) => (
              <g key={x}>
                <circle cx={x} cy="158" r="17" fill="#fff" />
                <circle cx={x} cy={mood === 'smug' ? 164 : 161} r={mood === 'shocked' ? 4 : 7} fill="var(--ink)" stroke="none" />
                <Lid x={x} drop={lids[mood] ?? 17} />
              </g>
            ))}
          </g>

          {/* the tap, which is also his nose */}
          <path d="M90 182 h20 v10 q18 2 18 16 v10 h-15 v-7 q0 -4 -5 -4 h-18 Z" fill={brassLight} />
          <path d="M80 172 h40 q5 0 5 5.5 t-5 5.5 h-40 q-5 0 -5 -5.5 t5 -5.5 Z" fill="#d8432f" />
          {/* mouth */}
          <path
            d={mood === 'shocked' ? 'M84 234 q16 -10 32 0' : mood === 'happy' ? 'M78 228 q22 14 44 0' : 'M82 232 h36'}
            fill="none"
            className={talking ? 'cast-mouth-rest' : undefined}
          />
          {talking && (
            <ellipse cx="100" cy="232" rx="13" ry="8" fill="#7d2b22" className="cast-mouth-open" />
          )}
        </g>
      </g>
    </svg>
  )
}

// The top part of a circle with radius 17: the lower the lid hangs, the bigger the part.
function Lid({ x, drop }: { x: number; drop: number }) {
  if (drop === 0) return null
  if (drop === 34) {
    return (
      <>
        <circle cx={x} cy="158" r="17" fill={brassShade} />
        <path d={`M${x - 16} 162 q16 10 32 0`} fill="none" />
      </>
    )
  }
  const bottom = 141 + drop
  const half = Math.sqrt(17 ** 2 - (bottom - 158) ** 2)
  const big = drop > 17 ? 1 : 0
  return (
    <path
      d={`M${x - half} ${bottom} A17 17 0 ${big} 1 ${x + half} ${bottom} Z`}
      fill={brassShade}
    />
  )
}

function Steam({ thick }: { thick: boolean }) {
  if (thick) {
    return (
      <g className="cast-steam-thick" fill="#fff" stroke="var(--ink)" strokeWidth="5">
        <path d="M20 40 q-12 -22 12 -26 q8 -16 24 -6 q18 -10 24 8 q18 6 4 22 q-12 12 -30 4 q-22 10 -34 -2 Z" />
        <path d="M124 36 q-10 -18 10 -22 q8 -12 22 -4 q18 -4 20 12 q12 14 -4 20 q-14 10 -26 0 q-14 6 -22 -6 Z" />
      </g>
    )
  }
  return (
    <g fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round">
      <path className="cast-steam" d="M88 30 q-10 -10 0 -18 t0 -14" />
      <path className="cast-steam cast-steam-late" d="M112 30 q-10 -10 0 -18 t0 -14" />
    </g>
  )
}
