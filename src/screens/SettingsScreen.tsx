import { useLocale } from '../locale'
import { uiText } from '../uiText'

export function SettingsScreen() {
  const { locale } = useLocale()

  return (
    <main>
      <h1>{uiText.settings[locale]}</h1>
      <p>{uiText.noSettingsYet[locale]}</p>
    </main>
  )
}
