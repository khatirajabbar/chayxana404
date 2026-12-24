import { use, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { Character } from '../cast/Character'
import { PageTitle } from '../components/PageTitle'
import { Quiz } from '../components/Quiz'
import { findTopic, readyLessonIds } from '../content/course'
import { loadQuestions } from '../content/loadLesson'
import { mixQuestions } from '../content/questions'
import { createRandom } from '../engine/random'
import { useLocale } from '../locale'
import { addOnce, changeProgress } from '../storage/progress'
import { uiText } from '../uiText'
import './InterrogationScreen.css'

const questionCount = 12
const neededToPass = 9

export function InterrogationScreen() {
  const { topicId } = useParams()
  const found = findTopic(topicId)
  if (!found || readyLessonIds([found.topic]).length === 0) return <Navigate to="/" replace />
  return <Interrogation key={topicId} {...found} />
}

// kamran asks 12 questions from all the lessons of a topic.
function Interrogation({ floor, topic }: NonNullable<ReturnType<typeof findTopic>>) {
  const { locale } = useLocale()
  const lists = use(loadQuestions(readyLessonIds([topic]), ['kamran', 'quiz']))
  const [seed, setSeed] = useState(() => Date.now() % 100_000)
  const [stage, setStage] = useState<'start' | 'asking' | 'passed' | 'failed'>('start')
  const [rightCount, setRightCount] = useState(0)

  function finish(count: number) {
    setRightCount(count)
    setStage(count >= neededToPass ? 'passed' : 'failed')
    if (count >= neededToPass) {
      changeProgress((progress) => ({ ...progress, stamps: addOnce(progress.stamps, topic.id) }))
    }
  }

  return (
    <main className="interrogation" data-floor={floor.number}>
      <div className="hanging-sign">
        <PageTitle>{uiText.interrogation[locale]}</PageTitle>
        <p>{topic.title[locale]}</p>
      </div>

      {stage === 'asking' && (
        <Quiz
          questions={mixQuestions(lists, questionCount, createRandom(seed))}
          seed={seed}
          onFinish={finish}
          host="kamran"
        />
      )}

      {stage !== 'asking' && (
        <div className="interrogation-start">
          {stage === 'passed' && <p className="stamp">{uiText.caseClosed[locale]}</p>}
          <Character name="kamran" mood={stage === 'passed' ? 'shocked' : 'smug'} />
          <div className="paper" role="status">
            {stage === 'start' && <p>{uiText.aboutInterrogation[locale]}</p>}
            {stage !== 'start' && (
              <p>
                {uiText.yourScore[locale]}: {rightCount} / {questionCount}
              </p>
            )}
            {stage === 'failed' && <p>{uiText.caseOpen[locale]}</p>}
            {stage !== 'passed' && (
              <button
                type="button"
                className="button button-main"
                onClick={() => {
                  setSeed(seed + 1)
                  setStage('asking')
                }}
              >
                {uiText.startInterrogation[locale]} →
              </button>
            )}
            <Link to={`/floor/${floor.number}`} className="button">
              ← {uiText.floor[locale]} {floor.number}
            </Link>
          </div>
        </div>
      )}
    </main>
  )
}
