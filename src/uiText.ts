import type { LocalizedText } from './content/types'

// All interface text, typed in lowercase. Use it like this: uiText.gallery[locale]
export const uiText = {
  episodes: { az: 'epizodlar', en: 'episodes' },
  gallery: { az: 'qalereya', en: 'gallery' },
  settings: { az: 'ayarlar', en: 'settings' },
  episode: { az: 'epizod', en: 'episode' },
  mainMenu: { az: 'əsas menyu', en: 'main menu' },
  siteLanguage: { az: 'saytın dili', en: 'site language' },
  noEpisodesYet: { az: 'hələ epizod yoxdur.', en: 'no episodes yet.' },
  episodeNotReady: { az: 'bu epizod hələ hazır deyil.', en: "this episode isn't ready yet." },
  noEndingsYet: { az: 'hələ heç bir sonluq açılmayıb.', en: 'no endings unlocked yet.' },
  noSettingsYet: { az: 'burada hələ heç nə yoxdur.', en: 'nothing here yet.' },
} satisfies Record<string, LocalizedText>
