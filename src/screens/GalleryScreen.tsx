import { Link } from 'react-router'
import { Character } from '../cast/Character'
import { endingList } from '../endings/list'
import { useLocale } from '../locale'
import { Window } from '../scenery/Window'
import { useProgress } from '../storage/progress'
import { uiText } from '../uiText'
import './GalleryScreen.css'
import './SmallRoom.css'

// The endings you have seen hang here as pictures. The others are dark, with only a title.
export function GalleryScreen() {
  const { locale } = useLocale()
  const { endings: seen } = useProgress()

  return (
    <main className="small-room wallpaper" data-floor="6">
      <div className="hanging-sign">
        <h1>{uiText.gallery[locale]}</h1>
        <p>
          {endingList.filter(({ id }) => seen.includes(id)).length} / {endingList.length}
        </p>
      </div>
      {seen.length === 0 && <p className="paper">{uiText.noEndingsYet[locale]}</p>}
      <ul className="gallery">
        {endingList.map(({ id, title, star, mood, color }) => (
          <li key={id}>
            {seen.includes(id) ? (
              <Link to={`/ending/${id}`} className="frame" style={{ background: color }}>
                <Character name={star} mood={mood} />
                <span>▶ {title[locale]}</span>
              </Link>
            ) : (
              <div className="frame frame-locked">
                <b aria-hidden="true">?</b>
                <span>{title[locale]}</span>
                <span className="visually-hidden">{uiText.locked[locale]}</span>
              </div>
            )}
          </li>
        ))}
      </ul>
      <div className="small-room-people">
        <Window />
        <Character name="xezri" mood="smug" />
      </div>
    </main>
  )
}
