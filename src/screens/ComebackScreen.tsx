import { use, useState } from 'react'
import { Link } from 'react-router'
import { Character } from '../cast/Character'
import { PageTitle } from '../components/PageTitle'
import { Quiz } from '../components/Quiz'
import { findLesson } from '../content/course'
import { loadQuestions } from '../content/loadLesson'
import { useLocale } from '../locale'
import { dueQuestions, getProgress } from '../storage/progress'
import { uiText } from '../uiText'
import './InterrogationScreen.css'

// Missed questions that are waiting for you today.
export function ComebackScreen() {
  const { locale } = useLocale()
  // Read once, so the list does not get shorter while you answer it.
  const [keys] = useState(() => dueQuestions(getProgress(), new Date()))
  const lessonIds = [...new Set(keys.map((key) => key.split('/')[0]))].filter((id) => findLesson(id))
  const lists = use(loadQuestions(lessonIds, ['quiz', 'kamran']))
  const questions = lists.flat().filter(({ key }) => keys.includes(key))
  const [isDone, setIsDone] = useState(false)

  return (
    <main className="interrogation" data-floor="3">
      <div className="hanging-sign">
        <PageTitle>{uiText.comeback[locale]}</PageTitle>
      </div>
      {questions.length > 0 && !isDone ? (
        <Quiz questions={questions} seed={keys.length} onFinish={() => setIsDone(true)} host="nergiz" />
      ) : (
        <div className="interrogation-start">
          <Character name="nergiz" mood={isDone ? 'happy' : 'sleepy'} />
          <div className="paper">
            <p role="status">{isDone ? uiText.comebackDone[locale] : uiText.nothingWaiting[locale]}</p>
            <Link to="/" className="button button-main">
              {uiText.backToTeaHouse[locale]}
            </Link>
          </div>
        </div>
      )}
    </main>
  )
}
