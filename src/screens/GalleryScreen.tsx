import { Noxud } from '../cast/Noxud'
import { useLocale } from '../locale'
import { Window } from '../scenery/Window'
import { uiText } from '../uiText'
import './SmallRoom.css'

export function GalleryScreen() {
  const { locale } = useLocale()

  return (
    <main className="small-room wallpaper" data-floor="6">
      <div className="hanging-sign">
        <h1>{uiText.gallery[locale]}</h1>
      </div>
      <p className="paper">{uiText.noEndingsYet[locale]}</p>
      <div className="small-room-people">
        <Window />
        <Noxud mood="smug" />
      </div>
    </main>
  )
}
