import { use, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { Character } from '../cast/Character'
import { ExampleCard } from '../components/ExampleCard'
import { MiniGame } from '../components/games/MiniGame'
import { PageTitle } from '../components/PageTitle'
import { PartSection } from '../components/PartSection'
import { Quiz } from '../components/Quiz'
import { SceneView } from '../components/SceneView'
import { TextWithCode } from '../components/TextWithCode'
import { findLesson, findTopic } from '../content/course'
import { loadLesson, loadQuestions } from '../content/loadLesson'
import type { Lesson } from '../content/types'
import { useLocale } from '../locale'
import { finishLesson } from '../storage/progress'
import { uiText } from '../uiText'
import './LessonScreen.css'

export function LessonScreen() {
  // The last part of the address: /lesson/operators-and-expressions
  const { lessonId } = useParams()
  const found = findLesson(lessonId)
  if (!found) return <Navigate to="/" replace />
  // A new key for every lesson, so nothing of the last one stays.
  return <LessonPage key={lessonId} lessonId={lessonId!} {...found} />
}

// Only on the dev server: /preview/csharp-fundamentals/enums opens a lesson that is written but
// not in the course list yet, so it can be checked first.
export function PreviewScreen() {
  const { topicId, lessonId } = useParams()
  const found = findTopic(topicId)
  if (!found || !lessonId) return <Navigate to="/" replace />
  return <LessonPage key={lessonId} lessonId={lessonId} {...found} lesson={{ title: { az: lessonId, en: lessonId } }} />
}

type LessonPageProps = { lessonId: string } & NonNullable<ReturnType<typeof findLesson>>

function LessonPage({ lessonId, floor, lesson: listed }: LessonPageProps) {
  const { locale } = useLocale()
  // `use` waits until the lesson is downloaded. App.tsx shows a kettle in the meantime.
  const lesson = use(loadLesson(lessonId))
  const { mainIdea, opening, parts, links } = lesson
  const Opening = typeof opening === 'function' ? opening : null

  return (
    <main className="lesson" data-floor={floor.number}>
      <section className="lesson-opening wallpaper">
        <div className="hanging-sign lesson-sign">
          <PageTitle>{listed.title[locale]}</PageTitle>
        </div>
        {Opening ? <Opening /> : <SceneView scene={opening as Exclude<typeof opening, Function>} />}
      </section>

      {/* The front of the counter, with the main idea on it. */}
      <section className="lesson-idea">
        <div className="paper">
          <h2>{uiText.mainIdea[locale]}</h2>
          <p>
            <TextWithCode text={mainIdea[locale]} />
          </p>
        </div>
      </section>

      {parts.map((part, index) => {
        if (typeof part !== 'function') return <PartSection key={index} part={part} number={index + 1} />
        const PartComponent = part
        return <PartComponent key={index} number={index + 1} />
      })}

      <Mistakes lesson={lesson} />
      <RememberCard lesson={lesson} />
      <GameSection lesson={lesson} />
      <QuizSection lessonId={lessonId} />

      <section className="lesson-end">
        {links && (
          <div className="paper">
            <h2>{uiText.readMore[locale]}</h2>
            <ul>
              {links.map(({ title, url }) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noreferrer">
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        <Link to={`/floor/${floor.number}`} className="button">
          ← {uiText.floor[locale]} {floor.number}
        </Link>
      </section>
    </main>
  )
}

function Mistakes({ lesson }: { lesson: Lesson }) {
  const { locale } = useLocale()

  return (
    <section className="lesson-mistakes">
      <h2 className="lesson-heading">{uiText.commonMistakes[locale]}</h2>
      {lesson.mistakes.map(({ title, wrong, right, why }) => (
        <article key={title.en} className="paper">
          <h3>
            <TextWithCode text={title[locale]} />
          </h3>
          <div className="mistake-pair">
            <div className="mistake-wrong">
              <p>✗ {uiText.wrongWay[locale]}</p>
              <ExampleCard example={wrong} />
            </div>
            <div className="mistake-right">
              <p>✓ {uiText.rightWay[locale]}</p>
              <ExampleCard example={right} />
            </div>
          </div>
          <p>
            <TextWithCode text={why[locale]} />
          </p>
        </article>
      ))}
    </section>
  )
}

// The whole lesson on one card.
function RememberCard({ lesson }: { lesson: Lesson }) {
  const { locale } = useLocale()
  const { lines, example } = lesson.remember

  return (
    <section className="lesson-remember wallpaper">
      <div className="paper">
        <h2>{uiText.rememberThis[locale]}</h2>
        <ul>
          {lines.map((line) => (
            <li key={line.en}>
              <TextWithCode text={line[locale]} />
            </li>
          ))}
        </ul>
        {example && <ExampleCard example={example} />}
      </div>
    </section>
  )
}

function GameSection({ lesson }: { lesson: Lesson }) {
  const { locale } = useLocale()
  const [seed, setSeed] = useState(() => Date.now() % 100_000)
  const [isDone, setIsDone] = useState(false)

  return (
    <section className="lesson-game">
      <h2 className="lesson-heading">{uiText.miniGame[locale]}</h2>
      <div className="paper">
        {/* A new seed is a new game. */}
        <MiniGame key={seed} game={lesson.game} seed={seed} onDone={() => setIsDone(true)} />
        {isDone && (
          <div className="game-done">
            <p>{uiText.gameDone[locale]}</p>
            <button
              type="button"
              className="button"
              onClick={() => {
                setSeed(seed + 1)
                setIsDone(false)
              }}
            >
              ↻ {uiText.playAgain[locale]}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

function QuizSection({ lessonId }: { lessonId: string }) {
  const { locale } = useLocale()
  const navigate = useNavigate()
  const [questions] = use(loadQuestions([lessonId], ['quiz']))
  const [seed] = useState(() => Date.now() % 100_000)
  const [isStarted, setIsStarted] = useState(false)

  function finish(rightCount: number) {
    finishLesson(lessonId)
    navigate(`/lesson/${lessonId}/reward`, { state: { rightCount, count: questions.length } })
  }

  return (
    <section className="lesson-quiz wallpaper">
      <h2 className="lesson-heading">{uiText.quiz[locale]}</h2>
      {isStarted ? (
        <Quiz questions={questions} seed={seed} onFinish={finish} />
      ) : (
        <div className="quiz-start">
          <Character name="noxud" mood="smug" />
          <div className="paper">
            <p>{uiText.aboutTheQuiz[locale]}</p>
            <button type="button" className="button button-main" onClick={() => setIsStarted(true)}>
              {uiText.startQuiz[locale]} →
            </button>
            <p>
              <strong>{uiText.classMode[locale]}:</strong> {uiText.aboutClassMode[locale]}
            </p>
            <Link to={`/lesson/${lessonId}/class`} className="button">
              {uiText.classMode[locale]}
            </Link>
          </div>
        </div>
      )}
    </section>
  )
}
