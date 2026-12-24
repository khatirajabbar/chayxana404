import { Eyes } from './Eyes'
import type { CastProps, Mood } from './mood'
import './cast.css'

const skin = '#f7c59b'
const coat = '#ffc928'
const coatShade = '#eda212'
const hair = '#6a3543'
const hairShade = '#4f2531'

const mouths: Partial<Record<Mood, string>> = {
  calm: 'M88 124 q12 8 24 0',
  happy: 'M82 120 q18 26 36 0 Z',
  smug: 'M90 126 q14 4 22 -6',
  shocked: 'M92 126 a8 10 0 1 0 16 0 a8 10 0 1 0 -16 0 Z',
  asleep: 'M94 126 q6 4 12 0',
}

// lalə runs the night shift. Her raincoat is far too big for her, and she wears it indoors.
export function Lale({ mood = 'calm', talking = false, fullCheeks: _, ...svg }: CastProps) {
  return (
    <svg viewBox="0 0 200 300" aria-hidden="true" {...svg}>
      <g className="cast-line">
        {/* boots */}
        <path d="M58 266 h34 v18 q0 10 -10 10 h-28 q-8 -2 -4 -12 Z" fill="#d8432f" />
        <path d="M142 266 h-34 v18 q0 10 10 10 h28 q8 -2 4 -12 Z" fill="#d8432f" />

        <g className="cast-breathe">
          {/* the hood, hanging down behind her neck */}
          <path d="M36 146 q0 -34 64 -34 t64 34 q-4 30 -64 30 t-64 -30 Z" fill={coatShade} />
          {/* the coat */}
          <path
            d="M70 148 C44 164 30 222 24 268 Q100 290 176 268 C170 222 156 164 130 148 Q100 166 70 148 Z"
            fill={coat}
          />
          <path
            d="M132 152 C154 166 168 222 173 266 Q156 271 140 274 C148 232 146 188 132 152 Z"
            fill={coatShade}
            stroke="none"
          />
          <path d="M100 160 V282" />
          <path d="M112 236 h30 v18 q-15 10 -30 0 Z" fill={coat} />
          {[184, 214, 244].map((y) => (
            <circle key={y} cx="88" cy={y} r="5" fill="#fff4d6" />
          ))}
          {/* the sleeves are so long that you never see her hands */}
          <path
            d="M66 158 C34 168 14 206 12 238 Q14 254 34 254 Q52 252 54 238 C56 214 66 196 78 184 Z"
            fill={coat}
          />
          <path d="M13 230 q20 10 42 2" fill="none" />
          <g className="cast-arm">
            <path
              d="M134 158 C166 168 186 206 188 238 Q186 254 166 254 Q148 252 146 238 C144 214 134 196 122 184 Z"
              fill={coat}
            />
            <path d="M187 230 q-20 10 -42 2" fill="none" />
          </g>
        </g>

        <g className="cast-head">
          {/* hair behind the head */}
          <path d="M30 96 C24 26 176 26 170 96 C172 128 150 142 100 142 C50 142 28 128 30 96 Z" fill={hair} />
          <circle cx="37" cy="104" r="9" fill={skin} />
          <circle cx="163" cy="104" r="9" fill={skin} />
          {/* the face, widest at the cheeks */}
          <path
            d="M44 86 C44 50 156 50 156 86 C168 126 136 148 100 148 C64 148 32 126 44 86 Z"
            fill={skin}
          />
          <ellipse cx="58" cy="118" rx="13" ry="9" fill="#f08a6c" stroke="none" />
          <ellipse cx="142" cy="118" rx="13" ry="9" fill="#f08a6c" stroke="none" />
          {/* the fringe */}
          <path
            d="M38 96 C34 34 84 26 112 38 C150 32 168 60 162 96 C152 84 142 74 134 60 C118 78 70 84 58 78 C50 82 44 88 38 96 Z"
            fill={hair}
          />
          <path d="M112 38 C124 42 132 50 134 60" fill="none" stroke={hairShade} />

          <Eyes mood={mood} left={76} right={124} y={102} lid={skin} />
          {mood === 'smug' && <path d="M112 82 q12 -10 24 -4" fill="none" />}
          <path d={mouths[mood]} fill={mood === 'calm' || mood === 'smug' ? 'none' : '#a8323a'} className={talking ? 'cast-mouth-rest' : undefined} />
          {talking && (
            <ellipse cx="100" cy="127" rx="11" ry="9" fill="#a8323a" className="cast-mouth-open" />
          )}

          {/* the braid comes over her shoulder */}
          <path d="M34 112 q-14 10 -6 24 q8 10 22 4 q10 -12 0 -24 q-8 -8 -16 -4 Z" fill={hair} />
          <path d="M26 138 q-10 12 0 24 q12 8 22 -2 q8 -12 -2 -22 q-12 -6 -20 0 Z" fill={hair} />
          <path d="M28 164 q-8 12 2 22 q10 6 18 -4 q6 -12 -4 -20 q-10 -4 -16 2 Z" fill={hair} />
          <path d="M32 194 q-8 14 4 26 q14 -8 8 -26 Z" fill={hair} />
          <rect x="29" y="184" width="19" height="11" rx="5" fill="#d8432f" />
        </g>
      </g>
    </svg>
  )
}
