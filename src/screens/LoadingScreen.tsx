import { useLocale } from '../locale'
import { uiText } from '../uiText'
import './SmallRoom.css'

export function LoadingScreen() {
  const { locale } = useLocale()
  return (
    <main className="small-room wallpaper" data-floor="2">
      <p className="paper" role="status">
        {uiText.loading[locale]}
      </p>
    </main>
  )
}
