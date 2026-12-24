import { Link, Navigate, useParams } from 'react-router'
import { Samo } from '../cast/Samo'
import { PageTitle } from '../components/PageTitle'
import { findLesson } from '../content/course'
import { lessons } from '../content/lessons'
import { useLocale } from '../locale'
import { uiText } from '../uiText'
import './LessonScreen.css'

export function LessonScreen() {
  const { locale } = useLocale()
  // The last part of the address: /lesson/operators-and-expressions
  const { lessonId } = useParams()
  const found = findLesson(lessonId)
  if (!found) return <Navigate to="/" replace />

  const { floor, lesson } = found
  const { mainIdea, OpeningScene, parts } = lessons[lesson.id!]

  return (
    <main className="lesson" data-floor={floor.number}>
      <section className="lesson-opening wallpaper">
        <div className="hanging-sign lesson-sign">
          <PageTitle>{lesson.title[locale]}</PageTitle>
        </div>
        <OpeningScene />
      </section>

      {/* The front of the counter, with the main idea on it. */}
      <section className="lesson-idea">
        <div className="paper">
          <h2>{uiText.mainIdea[locale]}</h2>
          <p>{mainIdea[locale]}</p>
        </div>
      </section>

      {parts.map((Part, index) => (
        <Part key={index} />
      ))}

      {/* Step 4 part B puts the rest of the lesson here. */}
      <section className="lesson-rest">
        <Samo mood="asleep" />
        <div className="paper">
          <p>{uiText.restOfLesson[locale]}</p>
          <Link to={`/floor/${floor.number}`} className="button button-main">
            ← {uiText.floor[locale]} {floor.number}
          </Link>
        </div>
      </section>
    </main>
  )
}
