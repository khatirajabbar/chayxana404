import { PageTitle } from '../components/PageTitle'
import { TextWithCode } from '../components/TextWithCode'
import { XRay } from '../components/XRay'
import type { LessonCard } from '../content/types'
import { useLocale } from '../locale'
import { uiText } from '../uiText'

type LessonProps = {
  card: LessonCard
  cardNumber: number
  cardCount: number
  onBack: () => void
  onNext: () => void
}

// One lesson card: a short text and code to go through.
export function Lesson({ card, cardNumber, cardCount, onBack, onNext }: LessonProps) {
  const { locale } = useLocale()

  return (
    <main className="episode">
      <div>
        <p className="episode-count">
          {cardNumber} / {cardCount}
        </p>
        <PageTitle>{card.title[locale]}</PageTitle>
      </div>
      <p className="episode-text">
        <TextWithCode text={card.text[locale]} />
      </p>
      <XRay code={card.code} />
      <div className="episode-buttons">
        {/* The first card has no way back, because the first answer is already given. */}
        {cardNumber > 1 && (
          <button type="button" className="button" onClick={onBack}>
            {uiText.back[locale]}
          </button>
        )}
        <button type="button" className="button button-main" onClick={onNext}>
          {cardNumber < cardCount ? uiText.next[locale] : uiText.backToQuestion[locale]}
        </button>
      </div>
    </main>
  )
}
