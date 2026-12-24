import type { ReactNode } from 'react'
import { thingColors, type ThingColor } from './Thing'

// Small things for the scenes and the pictures of a lesson. x is always the middle of the thing,
// and y is the table it stands on. TeaGlass and SugarCubes live in their own files.

type Place = { x: number; y: number; scale?: number }

function At({ x, y, scale = 1, children }: Place & { children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className="scenery-line" fill="none">
      {children}
    </g>
  )
}

function Label({ y, size = 18, children }: { y: number; size?: number; children: ReactNode }) {
  return (
    <text x="0" y={y} textAnchor="middle" className="scenery-text" style={{ fontSize: size }}>
      {children}
    </text>
  )
}

// A variable: a jar with its name on the lid and its value inside. The value it had before can
// stand above it, crossed out.
export function Jar({ name, value, oldValue, color = 'yellow', ...place }: Place & { name: string; value: ReactNode; oldValue?: string; color?: ThingColor }) {
  // Long names make the jar wider. A letter is about 10 wide.
  const half = Math.max(34, String(name).length * 5.5 + 10, String(value ?? '').length * 6.5 + 12)
  return (
    <At {...place}>
      <path d={`M${-half} -4 V-62 q0 -10 10 -10 H${half - 10} q10 0 10 10 V-4 q0 4 -4 4 H${-half + 4} q-4 0 -4 -4 Z`} fill="#fff" />
      <path d={`M${-half + 4} -100 h${half * 2 - 8} v28 h${-(half * 2 - 8)} Z`} fill={thingColors[color]} />
      <Label y={-80}>{name}</Label>
      <Label y={oldValue ? -14 : -26} size={23}>
        {value}
      </Label>
      {oldValue && (
        <g opacity="0.6">
          <Label y={-46} size={17}>
            {oldValue}
          </Label>
          <path d="M-14 -46 L14 -58" strokeWidth="3" />
        </g>
      )}
    </At>
  )
}

// A paper note with one or more lines of text.
export function Note({ lines, color = 'cream', ...place }: Place & { lines: string[]; color?: ThingColor }) {
  const half = Math.max(...lines.map((line) => line.length)) * 5.5 + 14
  const height = lines.length * 25 + 17
  return (
    <At {...place}>
      <path d={`M${-half} 0 V${-height} H${half} V0 Z`} fill={thingColors[color]} />
      {lines.map((line, index) => (
        <Label key={index} y={-height + 28 + index * 25} size={18}>
          {line}
        </Label>
      ))}
    </At>
  )
}

// A wooden box with a label, for example one place of an array.
export function Crate({ label, children, color, ...place }: Place & { label?: string; children?: ReactNode; color?: ThingColor }) {
  return (
    <At {...place}>
      <path d="M-30 0 V-58 H30 V0 Z" fill={color ? thingColors[color] : 'var(--wood-light)'} />
      <Label y={-21} size={22}>
        {children}
      </Label>
      {label && <Label y={24}>{label}</Label>}
    </At>
  )
}

export function Plate({ children, ...place }: Place & { children?: ReactNode }) {
  return (
    <At {...place}>
      <path d="M-46 -8 H46 Q38 0 20 0 H-20 Q-38 0 -46 -8 Z" fill="#fff8e7" />
      <Label y={-16}>{children}</Label>
    </At>
  )
}

// From one place to another, for example from a value to its variable.
export function Arrow({ from, to }: { from: [number, number]; to: [number, number] }) {
  const angle = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI
  return (
    <g className="scenery-line" fill="none">
      <path d={`M${from[0]} ${from[1]} L${to[0]} ${to[1]}`} />
      <path d="M-13 -9 L0 0 L-13 9" transform={`translate(${to[0]} ${to[1]}) rotate(${angle})`} />
    </g>
  )
}

// A round sign with ✓ or ✗.
export function Sign({ ok, ...place }: Place & { ok: boolean }) {
  return (
    <At {...place}>
      <circle cx="0" cy="-26" r="24" fill={ok ? '#9ed08d' : '#f08a75'} />
      <path d={ok ? 'M-11 -26 l8 9 l14 -18' : 'M-9 -35 l18 18 M9 -35 l-18 18'} />
    </At>
  )
}
