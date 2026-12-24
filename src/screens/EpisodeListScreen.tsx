import { useLocale } from '../locale'
import { uiText } from '../uiText'

export function EpisodeListScreen() {
  const { locale } = useLocale()

  return (
    <main>
      <h1>{uiText.episodes[locale]}</h1>
      <p>{uiText.noEpisodesYet[locale]}</p>
    </main>
  )
}
