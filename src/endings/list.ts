import type { CharacterName, Mood } from '../cast/mood'
import type { LocalizedText } from '../content/types'

// What the gallery needs to know. The endings themselves and GSAP are only downloaded when you
// watch one, so the titles here have to stay the same as there. endings.test.ts checks that.
export const endingList: {
  id: string
  title: LocalizedText
  star: CharacterName
  mood: Mood
  color: string
}[] = [
  { id: 'last-sugar', title: { az: 'son qənd', en: 'the last sugar cube' }, star: 'noxud', mood: 'smug', color: '#f6a6b2' },
  { id: 'queue', title: { az: 'növbə', en: 'the queue' }, star: 'lale', mood: 'calm', color: '#8fc7ea' },
  { id: 'cold-tea', title: { az: 'çay soyuqdur', en: 'the tea is cold' }, star: 'samo', mood: 'furious', color: '#e2542c' },
]
