import type { LocalizedText } from './content/types'

// All interface text, typed in lowercase. Use it like this: uiText.gallery[locale]
export const uiText = {
  episodes: { az: 'epizodlar', en: 'episodes' },
  gallery: { az: 'qalereya', en: 'gallery' },
  settings: { az: 'ayarlar', en: 'settings' },
  episode: { az: 'epizod', en: 'episode' },
  mainMenu: { az: 'əsas menyu', en: 'main menu' },
  siteLanguage: { az: 'saytın dili', en: 'site language' },
  episodeNotReady: { az: 'bu epizod hələ hazır deyil.', en: "this episode isn't ready yet." },
  noEndingsYet: { az: 'hələ heç bir sonluq açılmayıb.', en: 'no endings unlocked yet.' },
  noSettingsYet: { az: 'burada hələ heç nə yoxdur.', en: 'nothing here yet.' },

  // x-ray
  previousStep: { az: 'əvvəlki addım', en: 'previous step' },
  nextStep: { az: 'növbəti addım', en: 'next step' },
  step: { az: 'addım', en: 'step' },
  startXRay: { az: 'başlamaq üçün → bas.', en: 'press → to start.' },
  variables: { az: 'dəyişənlər', en: 'variables' },
  printed: { az: 'ekrana çıxan', en: 'printed' },

  // cold open
  whatDoesItPrint: { az: 'bu kod nə çap edir?', en: 'what does this code print?' },
  justGuess: {
    az: 'hələ heç nə izah etməmişik, sadəcə təxmin et. düz tapıb-tapmadığını dərsdən sonra görəcəksən.',
    en: "nothing has been explained yet, so just guess. you'll see how you did after the lesson.",
  },
  line: { az: 'sətir', en: 'line' },
  goToLesson: { az: 'dərsə keç', en: 'go to the lesson' },

  // lesson cards
  back: { az: 'geri', en: 'back' },
  next: { az: 'irəli', en: 'next' },
  backToQuestion: { az: 'ilk suala qayıt', en: 'back to the first question' },

  // cold open, after the lesson
  sameQuestion: { az: 'yenə həmin sual', en: 'the same question again' },
  compareAnswers: {
    az: 'başda belə cavab vermişdin. indi kodun əslində nə etdiyinə addım-addım bax.',
    en: 'this is what you answered at the start. now go step by step and see what really happens.',
  },
  yourFirstAnswer: { az: 'sənin ilk cavabın', en: 'your first answer' },
  whatCSharpPrints: { az: 'C# nə çap edir', en: 'what C# prints' },
  backToEpisodes: { az: 'epizodlara qayıt', en: 'back to the episodes' },
} satisfies Record<string, LocalizedText>
