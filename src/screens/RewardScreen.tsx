import { Link, Navigate, useLocation, useParams } from 'react-router'
import { Character } from '../cast/Character'
import { PageTitle } from '../components/PageTitle'
import { rewardOfLesson } from '../content/rewards'
import { useLocale } from '../locale'
import { Thing } from '../scenery/Thing'
import { useProgress } from '../storage/progress'
import { uiText } from '../uiText'
import './RewardScreen.css'

// After every quiz, whatever the score: something new for the tea house, then an ending.
export function RewardScreen() {
  const { locale } = useLocale()
  const { lessonId = '' } = useParams()
  const { finished } = useProgress()
  // The score comes along from the quiz. After a refresh or class mode it is not there.
  const score = useLocation().state as { rightCount: number; count: number } | null
  const reward = rewardOfLesson(lessonId)
  if (!reward || !finished.includes(lessonId)) return <Navigate to={`/lesson/${lessonId}`} replace />

  return (
    <main className="reward wallpaper" data-floor="5">
      <div className="hanging-sign">
        <PageTitle>{uiText.newThing[locale]}</PageTitle>
      </div>
      <div className="reward-people">
        <Character name="lale" mood="happy" />
        <Thing name={reward.thing} color={reward.color} className="reward-thing" />
        <Character name="noxud" mood="loving" />
      </div>
      <div className="paper">
        <p className="reward-name">{reward.name[locale]}</p>
        {score && (
          <p>
            {uiText.yourScore[locale]}: {score.rightCount} / {score.count}
          </p>
        )}
        {score && score.rightCount < score.count && <p>{uiText.missedReturn[locale]}</p>}
        <div className="reward-buttons">
          <Link to="/ending" className="button button-main">
            {uiText.seeEnding[locale]} →
          </Link>
          <Link to="/room" className="button">
            {uiText.toMyRoom[locale]}
          </Link>
        </div>
      </div>
    </main>
  )
}
