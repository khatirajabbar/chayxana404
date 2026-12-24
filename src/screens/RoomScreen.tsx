import { Character } from '../cast/Character'
import { PageTitle } from '../components/PageTitle'
import { rewardOfLesson } from '../content/rewards'
import { useLocale } from '../locale'
import { hangingThings, Thing } from '../scenery/Thing'
import { useProgress } from '../storage/progress'
import { uiText } from '../uiText'
import './RoomScreen.css'

type Reward = NonNullable<ReturnType<typeof rewardOfLesson>>

// Your own room in the tea house. It starts empty, and every finished lesson brings something.
export function RoomScreen() {
  const { locale } = useLocale()
  const { finished } = useProgress()
  const things = finished.flatMap((lessonId) => rewardOfLesson(lessonId) ?? [])
  const hanging = things.filter(({ thing }) => hangingThings.includes(thing))
  const standing = things.filter(({ thing }) => !hangingThings.includes(thing))

  return (
    <main className="room wallpaper" data-floor="1">
      <div className="hanging-sign">
        <PageTitle>{uiText.myRoom[locale]}</PageTitle>
        <p>
          {things.length} {uiText.thingsHere[locale]}
        </p>
      </div>
      {things.length === 0 ? (
        <p className="paper">{uiText.roomIsEmpty[locale]}</p>
      ) : (
        <Row things={hanging} className="room-hanging" />
      )}
      <Row things={standing} className="room-standing" />
      <div className="room-floor">
        {/* The room gets livelier too: more friends come when there is more to see. */}
        <Character name="samo" mood={things.length === 0 ? 'asleep' : 'calm'} />
        {things.length >= 1 && <Character name="noxud" mood="happy" />}
        {things.length >= 5 && <Character name="dolma" mood="asleep" />}
        {things.length >= 10 && <Character name="nergiz" mood="sleepy" />}
      </div>
    </main>
  )
}

function Row({ things, className }: { things: Reward[]; className: string }) {
  const { locale } = useLocale()
  if (things.length === 0) return null

  return (
    <ul className={`room-row ${className}`}>
      {things.map(({ thing, color, name }) => (
        <li key={name.en} title={name[locale]}>
          <Thing name={thing} color={color} role="img" aria-hidden={false} aria-label={name[locale]} />
        </li>
      ))}
    </ul>
  )
}
