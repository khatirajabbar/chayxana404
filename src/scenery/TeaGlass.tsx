// An armudu, the pear-shaped tea glass, on its saucer. x is its middle and y the table.
export function TeaGlass({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className="scenery-line">
      <ellipse cx="0" cy="-3" rx="26" ry="6" fill="#fff8e7" />
      <path d="M-15 -52 C-13 -36 -9 -34 -10 -28 C-20 -18 -16 -6 0 -6 C16 -6 20 -18 10 -28 C9 -34 13 -36 15 -52 Z" fill="#fff" fillOpacity="0.55" />
      <path d="M-13 -42 C-12 -35 -8 -33 -10 -28 C-20 -18 -16 -6 0 -6 C16 -6 20 -18 10 -28 C8 -33 12 -35 13 -42 Z" fill="#b5401f" stroke="none" />
      <path d="M-9 -20 q0 6 4 9" stroke="#f0915f" strokeWidth="3" fill="none" />
      <path d="M-15 -52 C-13 -36 -9 -34 -10 -28 C-20 -18 -16 -6 0 -6 C16 -6 20 -18 10 -28 C9 -34 13 -36 15 -52 Z" fill="none" />
    </g>
  )
}
