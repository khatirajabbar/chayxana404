import { Eyes } from './Eyes'
import type { CastProps, Mood } from './mood'
import './cast.css'

const fur = '#efcb87'
const furShade = '#d9a95c'
const furLight = '#fbe8bd'

const mouths: Partial<Record<Mood, string>> = {
  calm: 'M88 131 q12 8 24 0',
  happy: 'M84 127 q16 22 32 0 Z',
  smug: 'M86 132 q18 8 28 -7',
  shocked: 'M92 133 a8 9 0 1 0 16 0 a8 9 0 1 0 -16 0 Z',
  asleep: 'M94 132 q6 4 12 0',
}

type NoxudProps = CastProps & {
  // Cheeks full of sugar.
  fullCheeks?: boolean
}

// noxud, a baby goat. Very sure of himself.
export function Noxud({ mood = 'calm', talking = false, fullCheeks = false, ...svg }: NoxudProps) {
  return (
    <svg viewBox="0 -6 200 236" aria-hidden="true" {...svg}>
      <g className="cast-line">
        <g className="cast-breathe">
          <path className="cast-tail" d="M140 168 q26 -18 24 6 q-8 14 -26 12 Z" fill={furLight} />
          {/* back legs, body, front legs */}
          <path d="M58 180 v32 h22 v-30 Z M142 180 v32 h-22 v-30 Z" fill={furShade} />
          <path d="M56 176 C52 140 72 128 100 128 C128 128 148 140 144 176 C140 204 60 204 56 176 Z" fill={fur} />
          <path d="M122 134 C144 146 150 172 138 190 Q128 198 116 199 C132 180 134 156 122 134 Z" fill={furShade} stroke="none" />
          <path d="M74 184 v38 h20 v-36 M106 186 v36 h20 v-38" fill={fur} />
          <path d="M74 212 h20 v11 h-20 Z M106 212 h20 v11 h-20 Z" fill="#7a4a35" />
        </g>

        <g className="cast-head">
          {/* the straight ear, and the folded one */}
          <path className="cast-ear" d="M50 76 C26 56 6 58 4 70 C6 88 34 98 52 94 Z" fill={fur} />
          <path d="M18 72 q14 0 26 12" fill="none" stroke={furShade} />
          <path d="M148 74 C160 46 184 42 190 54 C192 62 186 66 180 66 Z" fill={furShade} />
          <path d="M150 90 C158 66 176 54 190 56 C198 72 188 100 176 102 C168 92 160 90 150 90 Z" fill={fur} />
          {/* horns */}
          <path d="M66 50 C58 26 62 8 82 0 C80 14 88 26 92 42 Z M134 50 C142 26 138 8 118 0 C120 14 112 26 108 42 Z" fill="#c98f5e" />
          <path d="M66 30 l16 -6 M134 30 l-16 -6" fill="none" />

          {/* wide at the eyes, narrow at the mouth */}
          <path
            d="M44 78 C44 38 156 38 156 78 C156 102 138 108 132 126 C127 146 116 152 100 152 C84 152 73 146 68 126 C62 108 44 102 44 78 Z"
            fill={fur}
          />
          <path d="M100 96 C120 96 131 110 128 126 C124 143 115 149 100 149 C85 149 76 143 72 126 C69 110 80 96 100 96 Z" fill={furLight} stroke="none" />
          {/* the tuft between his horns */}
          <path d="M80 54 q-6 -24 12 -30 q-2 8 4 10 q6 -12 16 -10 q-4 10 8 28 q-20 12 -40 2 Z" fill={furLight} />
          {fullCheeks && (
            <>
              <circle cx="62" cy="124" r="21" fill={fur} />
              <circle cx="138" cy="124" r="21" fill={fur} />
              {/* the corner of a sugar cube is still sticking out */}
              <rect x="102" y="126" width="17" height="17" rx="3" fill="#fff" transform="rotate(18 110 134)" />
            </>
          )}
          <path d="M90 106 h20 q2 10 -10 13 q-12 -3 -10 -13 Z" fill="#d9776a" />

          <Eyes mood={mood} left={70} right={130} y={82} lid={fur} goat />
          {mood === 'smug' && <path d="M116 62 q14 -12 30 0" fill="none" />}
          <path d={mouths[mood]} fill={mood === 'calm' || mood === 'smug' ? 'none' : '#a8323a'} className={talking ? 'cast-mouth-rest' : undefined} />
          {talking && (
            <ellipse cx="100" cy="134" rx="11" ry="9" fill="#a8323a" className="cast-mouth-open" />
          )}

          {/* the collar, the bell and his first few beard hairs */}
          <path d="M66 146 q34 18 68 0 l2 12 q-36 20 -72 0 Z" fill="#d8432f" />
          <g className="cast-bell">
            <path d="M86 192 q2 -22 14 -22 t14 22 Z" fill="#ffc928" />
            <circle cx="100" cy="195" r="4" fill="var(--ink)" stroke="none" />
          </g>
          <path d="M88 149 q2 16 8 20 q2 -6 5 -8 q3 6 8 8 q4 -8 3 -20 q-12 5 -24 0 Z" fill={furLight} />
        </g>
      </g>
    </svg>
  )
}
