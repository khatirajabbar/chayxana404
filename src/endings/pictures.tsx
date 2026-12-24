import type { ReactNode } from 'react'

// Backgrounds and things that more than one ending uses.

export function Backdrop({ color, table }: { color: string; table?: string }) {
  return (
    <>
      {/* Bigger than the picture, so there is no edge when a shot is drawn smaller. */}
      <rect x="-800" y="-800" width="3200" height="2400" fill={color} />
      {table && (
        <g className="scenery-line">
          <path d="M-800 740 H2400 V1600 H-800 Z" fill={table} strokeWidth="9" />
        </g>
      )}
    </>
  )
}

export function Plate({ x, y, children }: { x: number; y: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`} className="scenery-line" strokeWidth="7">
      <ellipse cx="0" cy="0" rx="130" ry="26" fill="#fff8e7" strokeWidth="7" />
      <ellipse cx="0" cy="-4" rx="82" ry="13" fill="#f3e3c3" strokeWidth="4" />
      {children}
    </g>
  )
}

export function SugarCube() {
  return (
    <g className="sugar">
      <path d="M-30 -8 V-52 L-8 -66 H40 V-22 L18 -8 Z" fill="#fff" strokeWidth="6" />
      <path d="M-30 -52 H18 V-8 M18 -52 L40 -66" fill="none" strokeWidth="6" />
    </g>
  )
}

export function Bell() {
  return (
    <g className="bell">
      <path d="M-34 -14 q4 -56 34 -56 t34 56 Z" fill="#ffc928" strokeWidth="6" />
      <circle cx="0" cy="-8" r="9" fill="var(--ink)" />
      <path d="M-9 -70 a9 9 0 1 1 18 0" fill="none" strokeWidth="6" />
    </g>
  )
}

export function WallClock({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className="scenery-line">
      <circle r="80" fill="#fff8e7" strokeWidth="9" />
      <path d="M0 0 V-34" strokeWidth="9" />
      {/* A line as long to both sides, so it turns around its own middle. */}
      <g className="clock-hand">
        <path d="M0 60 V-60" stroke="none" />
        <path d="M0 0 V-58" strokeWidth="6" stroke="var(--red)" />
      </g>
      <circle r="7" fill="var(--ink)" />
    </g>
  )
}

const cloudPlaces = [
  [120, 160], [430, 90], [760, 190], [1080, 80], [1400, 170], [240, 430], [600, 420], [950, 440],
  [1290, 430], [1540, 460], [60, 700], [380, 720], [720, 700], [1060, 720], [1400, 740],
]

// Steam that covers the whole picture.
export function SteamClouds() {
  return (
    <g className="scenery-line">
      {cloudPlaces.map(([x, y]) => (
        <circle key={`${x} ${y}`} className="cloud" cx={x} cy={y} r="230" fill="#fff" stroke="none" />
      ))}
    </g>
  )
}
