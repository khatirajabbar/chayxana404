import { use, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { ClassMode } from '../components/ClassMode'
import { PageTitle } from '../components/PageTitle'
import { courseQuizzes, findTopic, readyLessonIds } from '../content/course'
import { loadQuestions } from '../content/loadLesson'
import { mixQuestions } from '../content/questions'
import { createRandom } from '../engine/random'
import { useLocale } from '../locale'
import { readSession } from '../storage/classMode'
import { uiText } from '../uiText'
import './PlainScreen.css'

const questionCount = 15

// One of the three quizzes of the course, always in class mode.
export function CourseQuizScreen() {
  const { quizNumber } = useParams()
  const quiz = courseQuizzes.find((one) => String(one.number) === quizNumber)
  const lessonIds = quiz ? readyLessonIds(quiz.topicIds.map((id) => findTopic(id)!.topic)) : []
  if (!quiz || lessonIds.length === 0) return <Navigate to="/" replace />
  return <CourseQuiz key={quiz.number} quiz={quiz} lessonIds={lessonIds} />
}

type CourseQuizProps = { quiz: (typeof courseQuizzes)[number]; lessonIds: string[] }

function CourseQuiz({ quiz, lessonIds }: CourseQuizProps) {
  const { locale } = useLocale()
  const navigate = useNavigate()
  const lists = use(loadQuestions(lessonIds, ['quiz', 'kamran']))
  const name = `course-${quiz.number}`
  // After a refresh in the middle of the quiz, go straight back to it.
  const [isStarted, setIsStarted] = useState(() => readSession(name) !== null)

  return (
    <main className="plain-screen">
      <div className="paper">
        <PageTitle>
          {uiText.courseQuiz[locale]} {quiz.number}: {quiz.title[locale]}
        </PageTitle>
        <p>{uiText.aboutCourseQuiz[locale]}</p>
        {!isStarted && (
          <button type="button" className="button button-main" onClick={() => setIsStarted(true)}>
            {uiText.start[locale]} →
          </button>
        )}
      </div>
      {isStarted && (
        <ClassMode
          name={name}
          pickQuestions={(seed) => mixQuestions(lists, questionCount, createRandom(seed))}
          onLeave={() => navigate('/')}
        />
      )}
    </main>
  )
}
