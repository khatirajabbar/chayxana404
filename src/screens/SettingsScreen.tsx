import { Character } from '../cast/Character'
import { useLocale } from '../locale'
import { Window } from '../scenery/Window'
import { changeProgress, useProgress } from '../storage/progress'
import { uiText } from '../uiText'
import './SmallRoom.css'

export function SettingsScreen() {
  const { locale } = useLocale()
  const { reactions } = useProgress()

  return (
    <main className="small-room wallpaper" data-floor="3">
      <div className="hanging-sign">
        <h1>{uiText.settings[locale]}</h1>
      </div>
      <div className="paper setting">
        <span id="reactions">{uiText.reactions[locale]}</span>
        <button
          type="button"
          className="button"
          role="switch"
          aria-checked={reactions}
          aria-labelledby="reactions"
          onClick={() => changeProgress((progress) => ({ ...progress, reactions: !reactions }))}
        >
          {reactions ? uiText.on[locale] : uiText.off[locale]}
        </button>
      </div>
      <div className="small-room-people">
        <Window />
        <Character name="samo" mood={reactions ? 'happy' : 'asleep'} />
      </div>
    </main>
  )
}
