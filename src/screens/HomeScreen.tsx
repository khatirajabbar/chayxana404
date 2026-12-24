import { Link } from 'react-router'
import { Lale } from '../cast/Lale'
import { Noxud } from '../cast/Noxud'
import { Samo } from '../cast/Samo'
import { floors, lessonsOf } from '../content/course'
import type { Floor } from '../content/types'
import { useLocale } from '../locale'
import { FloorRoom } from '../scenery/FloorRoom'
import { Landscape } from '../scenery/Landscape'
import { Roof } from '../scenery/Roof'
import { uiText } from '../uiText'
import './HomeScreen.css'

// The first written lesson of the course.
const firstLesson = lessonsOf(floors.flatMap((floor) => floor.topics)).find((lesson) => lesson.id)

export function HomeScreen() {
  const { locale } = useLocale()

  return (
    <main className="home">
      <Landscape />

      <div className="home-sign">
        <div className="home-board hanging-sign">
          <h1>{uiText.welcome[locale]}</h1>
          <p>{uiText.aboutTheHouse[locale]}</p>
          {firstLesson && (
            <>
              <p className="home-start">{uiText.startHere[locale]}:</p>
              <Link to={`/lesson/${firstLesson.id}`} className="button button-main">
                {firstLesson.title[locale]}
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="house">
        <Noxud className="house-noxud" mood="smug" />
        <Roof />
        {/* Floor 1 is first in the list, and HomeScreen.css draws it at the bottom. */}
        <ol className="house-floors">
          {floors.map((floor) => (
            <li key={floor.number} data-floor={floor.number}>
              <FloorLink floor={floor} />
            </li>
          ))}
        </ol>
      </div>

      <Lale className="home-lale" mood="happy" />
      <Samo className="home-samo" />
    </main>
  )
}

function FloorLink({ floor }: { floor: Floor }) {
  const { locale } = useLocale()
  const lessons = lessonsOf(floor.topics)
  const readyCount = lessons.filter((lesson) => lesson.id).length

  return (
    <Link to={`/floor/${floor.number}`} className="house-floor wallpaper">
      <FloorRoom number={floor.number} className="house-room" />
      <span className="house-label">
        <span className="house-number">{floor.number}</span>
        <span>
          <strong>{floor.title[locale]}</strong>
          <small>
            {lessons.length} {uiText.lessons[locale]}
            {readyCount > 0 && `, ${readyCount} ${uiText.ready[locale]}`}
          </small>
        </span>
      </span>
    </Link>
  )
}
