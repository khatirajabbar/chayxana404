import { useState } from 'react'
import { useParams } from 'react-router'
import { episodes } from '../content/episodes'
import type { Episode } from '../content/types'
import { useLocale } from '../locale'
import { uiText } from '../uiText'
import { ColdOpen } from './ColdOpen'
import { ColdOpenAgain } from './ColdOpenAgain'
import { Lesson } from './Lesson'
import './EpisodeScreen.css'

export function EpisodeScreen() {
  const { locale } = useLocale()
  // The last part of the address: /episode/operators
  const { episodeId } = useParams()
  const episode = episodes.find((one) => one.id === episodeId)

  if (!episode) {
    return (
      <main className="episode">
        <h1>{uiText.episode[locale]}</h1>
        <p>{uiText.episodeNotReady[locale]}</p>
      </main>
    )
  }
  return <EpisodePages episode={episode} />
}

// Page 0 is the cold open, then one page per lesson card, then the cold open again.
function EpisodePages({ episode }: { episode: Episode }) {
  const [page, setPage] = useState(0)
  const [firstAnswer, setFirstAnswer] = useState<string[]>([])
  const { coldOpenCode, lessonCards } = episode

  const goBack = () => setPage(page - 1)
  const goNext = () => setPage(page + 1)

  if (page === 0) {
    return (
      <ColdOpen
        code={coldOpenCode}
        onAnswer={(answer) => {
          setFirstAnswer(answer)
          goNext()
        }}
      />
    )
  }
  if (page <= lessonCards.length) {
    const card = lessonCards[page - 1]
    return (
      <Lesson
        // A new key starts the page fresh, so the x-ray is at the beginning again.
        key={card.id}
        card={card}
        cardNumber={page}
        cardCount={lessonCards.length}
        onBack={goBack}
        onNext={goNext}
      />
    )
  }
  return <ColdOpenAgain code={coldOpenCode} firstAnswer={firstAnswer} onBack={goBack} />
}
