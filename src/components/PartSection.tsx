import { useState } from 'react'
import { Actor } from '../cast/Actor'
import { sizes } from '../cast/sizes'
import type { Part } from '../content/types'
import { useLocale } from '../locale'
import { ExampleCard } from './ExampleCard'
import './PartSection.css'
import { TextWithCode } from './TextWithCode'

// One important part: the explanation on the wall, a character that acts it out, and a counter
// with buttons. Every button changes the scene and the code together.
export function PartSection({ part, number }: { part: Part; number: number }) {
  const { locale } = useLocale()
  const [chosen, setChosen] = useState(0)
  const { label, mood, says, example, meaning, Picture } = part.choices[chosen]

  return (
    <section className="part wallpaper">
      <div className="part-wall">
        <div className="paper part-text">
          <h2>
            {number}. <TextWithCode text={part.title[locale]} />
          </h2>
          {part.paragraphs.map((paragraph) => (
            <p key={paragraph.en}>
              <TextWithCode text={paragraph[locale]} />
            </p>
          ))}
        </div>

        <div className="acting">
          <p className="acting-says" aria-live="polite">
            <TextWithCode text={says[locale]} />
          </p>
          <svg viewBox="0 0 540 250" aria-hidden="true">
            {Picture && <Picture />}
            {/* Alone in the picture, so small characters may be bigger than usual. */}
            <Actor name={part.who} mood={mood} x={448} y={242} scale={230 / sizes[part.who].floor} />
          </svg>
        </div>
      </div>

      <div className="part-counter">
        <div className="choices">
          <p className="choices-try">
            <TextWithCode text={part.tryIt[locale]} />
          </p>
          <div className="choices-buttons">
            {part.choices.map((choice, index) => (
              <button
                key={choice.label.en}
                type="button"
                className="button"
                aria-pressed={index === chosen}
                onClick={() => setChosen(index)}
              >
                <span>
                  <TextWithCode text={choice.label[locale]} />
                </span>
              </button>
            ))}
          </div>
          <p className="choices-meaning" aria-live="polite">
            <TextWithCode text={meaning[locale]} />
          </p>
        </div>
        <div className="paper">
          {/* A new key, so the x-ray closes when the code changes. */}
          <ExampleCard key={label.en} example={example} />
        </div>
      </div>
    </section>
  )
}
