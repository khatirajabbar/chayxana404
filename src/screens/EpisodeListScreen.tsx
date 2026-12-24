import { Link } from 'react-router'
import { episodes } from '../content/episodes'
import { useLocale } from '../locale'
import { uiText } from '../uiText'
import './EpisodeListScreen.css'

export function EpisodeListScreen() {
  const { locale } = useLocale()

  return (
    <main>
      <h1>{uiText.episodes[locale]}</h1>
      <ul className="episode-list">
        {episodes.map((episode) => (
          <li key={episode.id}>
            <Link to={`/episode/${episode.id}`}>{episode.title[locale]}</Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
