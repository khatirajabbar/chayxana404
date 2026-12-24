import { Link, Navigate, useParams } from 'react-router'
import { Noxud } from '../cast/Noxud'
import { PageTitle } from '../components/PageTitle'
import { floors } from '../content/course'
import type { ListedLesson } from '../content/types'
import { useLocale } from '../locale'
import { FloorRoom } from '../scenery/FloorRoom'
import { Window } from '../scenery/Window'
import { uiText } from '../uiText'
import './FloorScreen.css'

// Inside one floor. Every topic is a shelf, and every lesson is a tea tin on it.
export function FloorScreen() {
  const { locale } = useLocale()
  // The last part of the address: /floor/2
  const { floorNumber } = useParams()
  const floor = floors.find((one) => String(one.number) === floorNumber)
  if (!floor) return <Navigate to="/" replace />

  const above = floors.find((one) => one.number === floor.number + 1)
  const below = floors.find((one) => one.number === floor.number - 1)

  return (
    // A new key for every floor, so the title gets the focus again when you take the stairs.
    <main key={floor.number} className="floor wallpaper" data-floor={floor.number}>
      <div className="floor-room">
        <FloorRoom number={floor.number} className="floor-drawing" />
        <Window className="floor-window" />
        <div className="hanging-sign floor-sign">
          <p>
            {uiText.floor[locale]} {floor.number}
          </p>
          <PageTitle>{floor.title[locale]}</PageTitle>
        </div>
      </div>

      <nav className="floor-stairs">
        {below && (
          <Link to={`/floor/${below.number}`} className="button">
            ↓ {uiText.downstairs[locale]}
          </Link>
        )}
        <Link to="/" className="button">
          {uiText.teaHouse[locale]}
        </Link>
        {above && (
          <Link to={`/floor/${above.number}`} className="button">
            ↑ {uiText.upstairs[locale]}
          </Link>
        )}
      </nav>

      <div className="floor-topics">
        {floor.topics.map((topic) => (
          <section key={topic.title.en}>
            <h2 className="floor-topic">{topic.title[locale]}</h2>
            <ul className="floor-shelf">
              {topic.lessons.map((lesson) => (
                <li key={lesson.title.en}>
                  <Tin lesson={lesson} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <Noxud className="floor-noxud" mood="asleep" />
      </div>
    </main>
  )
}

function Tin({ lesson }: { lesson: ListedLesson }) {
  const { locale } = useLocale()

  if (lesson.id === undefined) {
    return (
      <div className="tin">
        <span className="tin-label">{lesson.title[locale]}</span>
        <small>{uiText.comingSoon[locale]}</small>
      </div>
    )
  }
  return (
    <Link to={`/lesson/${lesson.id}`} className="tin tin-ready">
      <span className="tin-label">{lesson.title[locale]}</span>
      <small>{uiText.ready[locale]}</small>
    </Link>
  )
}
