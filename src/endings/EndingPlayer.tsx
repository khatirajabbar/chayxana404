import gsap from 'gsap'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../components/reducedMotion'
import { useLocale } from '../locale'
import { uiText } from '../uiText'
import './EndingPlayer.css'
import type { Ending } from './types'

type EndingPlayerProps = {
  ending: Ending
  isNew: boolean
  // The ending is over, or somebody skipped it.
  onSeen: () => void
  onLeave: () => void
}

// Plays one ending on the whole screen, shot by shot. Then it cuts to black.
export function EndingPlayer({ ending, isNew, onSeen, onLeave }: EndingPlayerProps) {
  const { locale } = useLocale()
  const [number, setNumber] = useState(0)
  const [showText, setShowText] = useState(false)
  const stage = useRef<SVGSVGElement>(null)
  const isStill = prefersReducedMotion()
  const isOver = number >= ending.shots.length
  const shot = ending.shots[number]

  // Before the browser paints the new shot, so nothing flashes.
  useLayoutEffect(() => {
    if (!shot) return
    setShowText(isStill || !shot.textAfter)
    // With reduced motion a shot is a still picture, and a button goes to the next one.
    if (isStill) return

    const timeline = gsap.timeline({ onComplete: () => setNumber(number + 1) })
    // The movement comes first: without a time of its own, a step starts after everything before it.
    shot.animate?.(timeline, (selector) => [...stage.current!.querySelectorAll(selector)])
    if (shot.textAfter) timeline.call(() => setShowText(true), [], shot.textAfter)
    // Does nothing, but keeps the shot on the screen for its whole time.
    timeline.to({}, { duration: shot.seconds }, 0)
    // Longer movements are cut off when the shot is over.
    if (timeline.duration() > shot.seconds) {
      timeline.call(() => setNumber(number + 1), [], shot.seconds)
    }
    return () => {
      timeline.revert()
    }
  }, [number, shot, isStill])

  useEffect(() => {
    if (isOver) onSeen()
    // Only when the ending is over, not every time the page is drawn again.
  }, [isOver])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      if (isOver) onLeave()
      else setNumber(ending.shots.length)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [ending, isOver, onLeave])

  if (isOver) {
    return (
      <main className="ending">
        <div className="ending-over" role="status">
          {isNew && <p>{uiText.newEnding[locale]}:</p>}
          <h1>{ending.title[locale]}</h1>
        </div>
        <div className="ending-buttons">
          <button type="button" className="button button-main" autoFocus onClick={onLeave}>
            {uiText.goOn[locale]} →
          </button>
          <button type="button" className="button" onClick={() => setNumber(0)}>
            ↻ {uiText.watchAgain[locale]}
          </button>
        </div>
      </main>
    )
  }

  const { Picture, text } = shot
  return (
    <main className="ending">
      <h1 className="visually-hidden">{ending.title[locale]}</h1>
      <svg ref={stage} className="ending-stage" viewBox="0 0 1600 900" aria-hidden="true">
        {/* A new key for every shot, so nothing of the last movement stays. */}
        <g key={number} className="shot">
          <Picture />
        </g>
      </svg>
      <p className="ending-text" aria-live="polite">
        {showText && text?.[locale]}
      </p>
      <div className="ending-buttons">
        {isStill && (
          <button type="button" className="button button-main" onClick={() => setNumber(number + 1)}>
            {uiText.nextShot[locale]}
          </button>
        )}
        <button type="button" className="button" onClick={() => setNumber(ending.shots.length)}>
          {uiText.skip[locale]} →
        </button>
      </div>
    </main>
  )
}
