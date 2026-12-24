import { Link, Navigate, useParams } from 'react-router'
import { Character } from '../cast/Character'
import { PageTitle } from '../components/PageTitle'
import { floors, readyLessonIds } from '../content/course'
import { rewardOfLesson } from '../content/rewards'
import type { ListedLesson } from '../content/types'
import { useLocale } from '../locale'
import { FloorRoom } from '../scenery/FloorRoom'
import { Thing } from '../scenery/Thing'
import { Window } from '../scenery/Window'
import { useProgress } from '../storage/progress'
import { uiText } from '../uiText'
import './FloorScreen.css'

// Inside one floor. Every topic is a shelf, and every lesson is a tea tin on it.
export function FloorScreen() {
  const { locale } = useLocale()
  const { stamps } = useProgress()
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
            {readyLessonIds([topic]).length > 0 && (
              <div className="floor-kamran">
                <Link to={`/topic/${topic.id}/interrogation`} className="button">
                  {uiText.interrogation[locale]}
                </Link>
                {stamps.includes(topic.id) && <span className="floor-stamp">{uiText.stampHere[locale]}</span>}
              </div>
            )}
          </section>
        ))}
        <Character name="dolma" className="floor-sleeper" mood="asleep" />
      </div>
    </main>
  )
}

function Tin({ lesson }: { lesson: ListedLesson }) {
  const { locale } = useLocale()
  const { finished } = useProgress()

  if (lesson.id === undefined) {
    return (
      <div className="tin">
        <span className="tin-label">{lesson.title[locale]}</span>
        <small>{uiText.comingSoon[locale]}</small>
      </div>
    )
  }
  const isFinished = finished.includes(lesson.id)
  const reward = rewardOfLesson(lesson.id)

  return (
    <Link to={`/lesson/${lesson.id}`} className={`tin ${isFinished ? 'tin-finished' : 'tin-ready'}`}>
      {/* The thing this lesson brought stands on its tin. */}
      {isFinished && reward && <Thing name={reward.thing} color={reward.color} className="tin-thing" />}
      <span className="tin-label">{lesson.title[locale]}</span>
      <small>{isFinished ? `✓ ${uiText.finishedLesson[locale]}` : uiText.ready[locale]}</small>
    </Link>
  )
}
