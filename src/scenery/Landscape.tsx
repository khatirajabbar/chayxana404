import { getTimeOfDay, getWeather } from './sky'

// The windy coast around the house: sea, far-away city, oil pumps and a tree bent by the wind.
export function Landscape() {
  const now = new Date()
  const isNight = getTimeOfDay(now) === 'night'
  const weather = getWeather(now)

  return (
    <svg className="landscape" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g className="scenery-line">
        <circle cx="1130" cy="140" r="52" fill={isNight ? '#fff4d6' : '#ffd23f'} />
        {isNight && (
          <>
            <circle cx="1112" cy="128" r="9" fill="#ecd9a8" stroke="none" />
            <circle cx="1146" cy="154" r="13" fill="#ecd9a8" stroke="none" />
            <path
              d="M120 90 v.1 M250 200 v.1 M330 60 v.1 M60 260 v.1 M1010 70 v.1 M1240 250 v.1 M1350 90 v.1 M1300 330 v.1 M170 330 v.1 M1020 300 v.1"
              stroke="#fff4d6"
              strokeWidth="7"
            />
          </>
        )}

        <g fill="var(--cloud)">
          <path className="scenery-cloud" d="M1190 250 q-16 -30 16 -34 q14 -26 44 -12 q34 -10 38 20 q26 10 6 26 Z" />
          {weather !== 'clear' && (
            <>
              <path className="scenery-cloud" d="M150 170 q-20 -34 20 -40 q18 -30 54 -12 q40 -10 44 22 q30 12 8 30 Z" />
              <path className="scenery-cloud" d="M960 200 q-14 -26 14 -30 q12 -20 38 -8 q28 -8 32 16 q20 8 4 22 Z" />
            </>
          )}
        </g>

        {/* the city, far away on the other side of the bay */}
        <g fill="var(--far)" stroke="none">
          <path d="M60 560 C62 500 84 480 92 440 C108 480 116 510 116 560 Z M120 560 C122 510 140 480 152 456 C164 490 168 520 168 560 Z M172 560 C174 520 190 500 200 474 C212 500 214 530 214 560 Z" />
          <path d="M0 560 v-40 h30 v-20 h26 v60 Z M220 560 v-46 h34 v18 h30 v28 Z M300 560 v-90 l5 -40 l5 40 v90 Z M330 560 v-34 h60 v34 Z M1060 560 v-24 h50 v-18 h40 v42 Z M1180 560 v-32 h80 v32 Z M1290 560 v-46 h36 v20 h50 v26 Z" />
        </g>

        <path d="M-10 556 H1450 V700 H-10 Z" fill="var(--sea)" />
        <g className="scenery-waves" stroke="#fff" strokeWidth="5" opacity="0.65" fill="none">
          <path d="M40 590 q14 -10 28 0 t28 0 M200 612 q14 -10 28 0 t28 0 M330 584 q14 -10 28 0 t28 0 M1000 604 q14 -10 28 0 t28 0 M1150 584 q14 -10 28 0 t28 0 M1310 610 q14 -10 28 0 t28 0" />
        </g>

        {/* oil pumps */}
        <g>
          <path d="M1262 664 l24 -78 l24 78 Z M1272 632 h28" fill="none" strokeWidth="8" />
          <g className="scenery-pump">
            <path d="M1220 590 L1352 574" strokeWidth="13" />
            <path d="M1220 574 q-18 14 -2 34 l10 -2 v-34 Z" fill="var(--red)" />
          </g>
          <path d="M1218 606 V664" strokeWidth="4" />
          <path d="M1330 664 v-34 h36 v34 Z" fill="var(--wood)" />
        </g>

        <path d="M-10 660 Q200 636 460 658 T980 654 T1450 662 V810 H-10 Z" fill="var(--sand)" />
        <path d="M60 700 h30 M250 760 h40 M1010 716 h34 M1180 770 h44 M1340 720 h26 M420 780 h26" strokeWidth="4" opacity="0.35" />

        {/* a tree that gave up fighting the wind */}
        <g className="scenery-tree">
          <path d="M1392 760 C1392 720 1380 700 1350 684" fill="none" strokeWidth="18" />
          <path d="M1392 760 C1392 720 1380 700 1350 684" fill="none" stroke="var(--wood)" strokeWidth="8" />
          <path d="M1370 690 C1330 640 1240 650 1214 684 C1240 676 1252 684 1262 696 C1290 686 1310 694 1320 706 C1340 696 1356 698 1370 690 Z" fill="#4f8f5a" />
        </g>
      </g>
      {weather === 'rain' && (
        <g className="scenery-rain" stroke="#fff" strokeWidth="3" opacity="0.55">
          {Array.from({ length: 60 }, (_, index) => (
            <path key={index} d={`M${(index * 97) % 1440} ${(index * 167) % 620} l-8 24`} />
          ))}
        </g>
      )}
    </svg>
  )
}
