import { Link } from 'react-router'
import { Character } from '../cast/Character'
import { courseQuizzes, findLesson, findTopic, floors, lessonsOf, readyLessonIds } from '../content/course'
import type { Floor } from '../content/types'
import { useLocale } from '../locale'
import { FloorRoom } from '../scenery/FloorRoom'
import { Landscape } from '../scenery/Landscape'
import { Roof } from '../scenery/Roof'
import { dueQuestions, useProgress } from '../storage/progress'
import { uiText } from '../uiText'
import './HomeScreen.css'

const readyLessons = lessonsOf(floors.flatMap((floor) => floor.topics)).filter((lesson) => lesson.id)

// The quizzes of the course that already have questions.
const readyQuizzes = courseQuizzes.filter(
  ({ topicIds }) => readyLessonIds(topicIds.map((id) => findTopic(id)!.topic)).length > 0,
)

export function HomeScreen() {
  const { locale } = useLocale()
  const progress = useProgress()
  // The first lesson you have not finished yet.
  const nextLesson = readyLessons.find((lesson) => !progress.finished.includes(lesson.id!))
  // Questions of a lesson that is not in the course list anymore don't count.
  const waiting = dueQuestions(progress, new Date()).filter((key) => findLesson(key.split('/')[0]))

  return (
    <main className="home">
      <Landscape />

      <div className="home-sign">
        <div className="home-board hanging-sign">
          <h1>{uiText.welcome[locale]}</h1>
          <p>{uiText.aboutTheHouse[locale]}</p>
          {nextLesson && (
            <>
              <p className="home-start">
                {progress.finished.length === 0 ? uiText.startHere[locale] : uiText.goOnHere[locale]}:
              </p>
              <Link to={`/lesson/${nextLesson.id}`} className="button button-main">
                {nextLesson.title[locale]}
              </Link>
            </>
          )}
          {waiting.length > 0 && (
            <Link to="/comeback" className="button">
              ↻ {waiting.length} {uiText.waitingQuestions[locale]}
            </Link>
          )}
        </div>
      </div>

      <div className="house">
        <Character name="noxud" className="house-noxud" mood="smug" />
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

      {readyQuizzes.length > 0 && (
        <nav className="home-quizzes paper" aria-label={uiText.courseQuizzes[locale]}>
          <h2>{uiText.courseQuizzes[locale]}</h2>
          {readyQuizzes.map((quiz) => (
            <Link key={quiz.number} to={`/quiz/${quiz.number}`} className="button">
              {quiz.number}. {quiz.title[locale]}
            </Link>
          ))}
        </nav>
      )}

      <Character name="lale" className="home-lale" mood="happy" />
      <Character name="samo" className="home-samo" />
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
