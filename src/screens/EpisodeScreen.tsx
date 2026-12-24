import { useLocale } from '../locale'
import { uiText } from '../uiText'

export function EpisodeScreen() {
  const { locale } = useLocale()

  return (
    <main>
      <h1>{uiText.episode[locale]}</h1>
      <p>{uiText.episodeNotReady[locale]}</p>
    </main>
  )
}
