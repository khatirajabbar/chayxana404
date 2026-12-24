import { Samo } from '../cast/Samo'
import { useLocale } from '../locale'
import { Window } from '../scenery/Window'
import { uiText } from '../uiText'
import './SmallRoom.css'

export function SettingsScreen() {
  const { locale } = useLocale()

  return (
    <main className="small-room wallpaper" data-floor="3">
      <div className="hanging-sign">
        <h1>{uiText.settings[locale]}</h1>
      </div>
      <p className="paper">{uiText.noSettingsYet[locale]}</p>
      <div className="small-room-people">
        <Window />
        <Samo />
      </div>
    </main>
  )
}
