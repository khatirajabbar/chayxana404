import { useLocale } from '../locale'
import { uiText } from '../uiText'

export function GalleryScreen() {
  const { locale } = useLocale()

  return (
    <main>
      <h1>{uiText.gallery[locale]}</h1>
      <p>{uiText.noEndingsYet[locale]}</p>
    </main>
  )
}
