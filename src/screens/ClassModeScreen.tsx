import { use } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { ClassMode } from '../components/ClassMode'
import { PageTitle } from '../components/PageTitle'
import { findLesson } from '../content/course'
import { loadQuestions } from '../content/loadLesson'
import { mixQuestions } from '../content/questions'
import { createRandom } from '../engine/random'
import { useLocale } from '../locale'
import { finishLesson } from '../storage/progress'
import { uiText } from '../uiText'
import './PlainScreen.css'

// The quiz of one lesson, the way it is in class.
export function ClassModeScreen() {
  const { lessonId } = useParams()
  const found = findLesson(lessonId)
  if (!found) return <Navigate to="/" replace />
  return <LessonClassMode key={lessonId} lessonId={lessonId!} title={found.lesson.title} />
}

function LessonClassMode({ lessonId, title }: { lessonId: string; title: { az: string; en: string } }) {
  const { locale } = useLocale()
  const navigate = useNavigate()
  const lists = use(loadQuestions([lessonId], ['quiz']))

  return (
    <main className="plain-screen">
      <div className="paper">
        <PageTitle>
          {uiText.classMode[locale]}: {title[locale]}
        </PageTitle>
        <p>{uiText.aboutClassMode[locale]}</p>
      </div>
      <ClassMode
        name={lessonId}
        pickQuestions={(seed) => mixQuestions(lists, 8, createRandom(seed))}
        onLeave={() => {
          finishLesson(lessonId)
          navigate(`/lesson/${lessonId}/reward`)
        }}
      />
    </main>
  )
}
