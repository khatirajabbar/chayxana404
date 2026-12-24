import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { LocalizedText } from './content/types'
import { readValue, writeValue } from './storage/storage'

// 'az' or 'en': the language the website is shown in.
export type Locale = keyof LocalizedText

type LocaleContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

// Azerbaijani is the default, so anything except a saved 'en' means 'az'.
function readSavedLocale(): Locale {
  return readValue('locale') === 'en' ? 'en' : 'az'
}

// Goes around the whole app, so every page knows the current locale.
export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(readSavedLocale)

  useEffect(() => {
    writeValue('locale', locale)
    // Tells the browser and screen readers which language the page is in.
    document.documentElement.lang = locale
  }, [locale])

  return <LocaleContext value={{ locale, setLocale }}>{children}</LocaleContext>
}

export function useLocale(): LocaleContextValue {
  const value = useContext(LocaleContext)
  if (value === null) {
    throw new Error('useLocale only works inside LocaleProvider')
  }
  return value
}
