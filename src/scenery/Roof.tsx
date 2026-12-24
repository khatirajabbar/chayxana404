// The crooked roof, with the name of the tea house on it. Two of the bulbs flicker.
export function Roof() {
  return (
    <svg className="roof" viewBox="0 0 560 130" aria-hidden="true">
      <g className="scenery-line">
        {/* the stove pipe */}
        <path d="M430 78 V30 h30 v60 Z" fill="#7b8794" />
        <path d="M422 20 h46 v13 h-46 Z" fill="#7b8794" />
        <path d="M6 122 L96 56 Q280 28 474 62 L556 120 Q280 98 6 122 Z" fill="var(--red)" />
        <path d="M66 98 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0" fill="none" opacity="0.45" />
        {/* the sign */}
        <path d="M206 74 v18 M344 70 v22" strokeWidth="8" />
        <path d="M184 6 L372 2 L376 74 L180 80 Z" fill="var(--ink)" />
        <g fill="var(--yellow)" className="roof-numbers">
          <path d="M218 14 h15 v28 h8 v12 h-8 v16 h-14 v-16 h-26 v-12 Z M219 30 l-9 12 h9 Z" fillRule="evenodd" />
          <path className="roof-flicker" d="M278 12 q22 0 22 28 t-22 28 t-22 -28 t22 -28 Z M278 25 q-8 0 -8 15 t8 15 t8 -15 t-8 -15 Z" fillRule="evenodd" />
          <path d="M340 11 h15 v28 h8 v12 h-8 v16 h-14 v-16 h-26 v-12 Z M341 27 l-9 12 h9 Z" fillRule="evenodd" />
        </g>
      </g>
      <g className="roof-smoke" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity="0.85">
        <path d="M446 12 q-14 -10 0 -20 t4 -20" />
      </g>
    </svg>
  )
}
