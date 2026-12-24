import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import type { LocalizedText } from '../content/types'
import { useLocale } from '../locale'
import { uiText } from '../uiText'
import { prefersReducedMotion } from './reducedMotion'
import './ScenePlayer.css'

// One moment of a scene. Without a text nobody is speaking.
export type Shot = {
  seconds: number
  text?: LocalizedText
  // Where the speaker stands: the x of the drawing, with 0 in the middle.
  speakerX?: number
}

type ScenePlayerProps = {
  shots: Shot[]
  // Draws the scene. It gets the number of the current shot.
  children: (shotNumber: number) => ReactNode
}

// Plays a short scene, shot by shot, and stops at the last one.
export function ScenePlayer({ shots, children }: ScenePlayerProps) {
  const { locale } = useLocale()
  const [shotNumber, setShotNumber] = useState(0)
  const lastShot = shots.length - 1
  const isOver = shotNumber === lastShot
  // With reduced motion nothing moves by itself: there is a button for the next shot.
  const isManual = prefersReducedMotion()
  const { text, seconds, speakerX = 0 } = shots[shotNumber]

  useEffect(() => {
    if (isOver || isManual) return
    const timer = setTimeout(() => setShotNumber(shotNumber + 1), seconds * 1000)
    return () => clearTimeout(timer)
  }, [shotNumber, isOver, isManual, seconds])

  return (
    <div className="scene">
      {children(shotNumber)}
      {/* aria-live: a screen reader reads every new line out loud. */}
      <div className="scene-speech" aria-live="polite">
        {text && (
          <p
            // A new key makes a new bubble, so it pops up again.
            key={shotNumber}
            className="scene-bubble"
            // --side is -1 for the left, 0 for the middle and 1 for the right.
            style={{ '--speaker-x': speakerX, '--side': Math.sign(speakerX) } as CSSProperties}
          >
            {text[locale]}
          </p>
        )}
      </div>

      <div className="scene-buttons">
        {isOver ? (
          <button type="button" className="button" onClick={() => setShotNumber(0)}>
            ↻ {uiText.watchAgain[locale]}
          </button>
        ) : (
          <>
            {isManual && (
              <button
                type="button"
                className="button button-main"
                onClick={() => setShotNumber(shotNumber + 1)}
              >
                {uiText.nextShot[locale]}
              </button>
            )}
            <button type="button" className="button" onClick={() => setShotNumber(lastShot)}>
              {uiText.skip[locale]} →
            </button>
          </>
        )}
      </div>
    </div>
  )
}
