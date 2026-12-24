import type { SVGProps } from 'react'
import { getTimeOfDay, getWeather } from './sky'

// Places for the raindrops: x and y.
const drops = [
  [34, 40],
  [66, 70],
  [98, 36],
  [128, 84],
  [48, 104],
  [84, 118],
  [116, 124],
]

// A window that shows the sea, the real time of day and today's weather.
export function Window(svg: SVGProps<SVGSVGElement>) {
  const now = new Date()
  const isNight = getTimeOfDay(now) === 'night'
  const weather = getWeather(now)

  return (
    <svg viewBox="0 0 160 190" aria-hidden="true" {...svg}>
      <g className="scenery-line">
        <rect x="14" y="14" width="132" height="146" rx="10" fill="var(--sky)" />
        <circle cx="112" cy="50" r="17" fill={isNight ? '#fff4d6' : '#ffd23f'} />
        {isNight && <path d="M40 40 v.1 M64 62 v.1 M84 32 v.1 M36 84 v.1" stroke="#fff4d6" strokeWidth="5" />}
        <path d="M16 118 q16 -10 32 0 t32 0 t32 0 t32 0 V158 H16 Z" fill="var(--sea)" />
        <path d="M34 138 h18 M84 134 h24 M66 148 h16" stroke="#fff" strokeWidth="4" opacity="0.6" />
        {weather !== 'clear' && (
          <path
            className="scenery-cloud"
            d="M34 72 q-10 -18 10 -20 q8 -14 24 -6 q16 -4 18 10 q12 6 2 16 Z"
            fill="var(--cloud)"
          />
        )}
        {weather === 'rain' && (
          <g className="scenery-rain" stroke="#fff" strokeWidth="3">
            {drops.map(([x, y]) => (
              <path key={x} d={`M${x} ${y} l-5 14`} />
            ))}
          </g>
        )}
        <path d="M80 14 V160 M14 88 H146" stroke="var(--ink)" strokeWidth="13" />
        <path d="M80 14 V160 M14 88 H146" stroke="var(--wood-light)" strokeWidth="5" />
        <rect x="14" y="14" width="132" height="146" rx="10" fill="none" strokeWidth="15" />
        <rect x="14" y="14" width="132" height="146" rx="10" fill="none" stroke="var(--wood-light)" strokeWidth="6" />
        <path d="M4 162 h152 v14 h-152 Z" fill="var(--wood-light)" />
        {/* the curtain moves, because it is always windy here */}
        <path className="scenery-curtain" d="M8 8 h44 q2 40 -14 66 q-10 14 -30 16 Z" fill="var(--red)" />
        <path d="M0 8 H160" strokeWidth="9" />
      </g>
    </svg>
  )
}
