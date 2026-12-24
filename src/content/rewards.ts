import { thingColors, thingNames, type ThingColor, type ThingName } from '../scenery/Thing'
import { floors, lessonsOf } from './course'
import type { LocalizedText } from './types'

const things: Record<ThingName, LocalizedText> = {
  lamp: { az: 'lampa', en: 'lamp' },
  lantern: { az: 'fənər', en: 'lantern' },
  clock: { az: 'saat', en: 'clock' },
  picture: { az: 'şəkil', en: 'picture' },
  garland: { az: 'bayraqcıqlar', en: 'garland' },
  rug: { az: 'xalça', en: 'rug' },
  cat: { az: 'pişik', en: 'cat' },
  teapot: { az: 'çaynik', en: 'teapot' },
  plant: { az: 'dibçək', en: 'plant pot' },
  radio: { az: 'radio', en: 'radio' },
  cushion: { az: 'yastıq', en: 'cushion' },
  stool: { az: 'kətil', en: 'stool' },
  books: { az: 'kitablar', en: 'books' },
  vase: { az: 'güldan', en: 'vase' },
  bird: { az: 'quş', en: 'bird' },
  chess: { az: 'şahmat', en: 'chess set' },
  candle: { az: 'şam', en: 'candle' },
  umbrella: { az: 'çətir', en: 'umbrella' },
  jar: { az: 'banka', en: 'jar' },
  pomegranate: { az: 'nar', en: 'pomegranate' },
}

const colors: Record<ThingColor, LocalizedText> = {
  red: { az: 'qırmızı', en: 'red' },
  yellow: { az: 'sarı', en: 'yellow' },
  teal: { az: 'firuzəyi', en: 'teal' },
  blue: { az: 'mavi', en: 'blue' },
  pink: { az: 'çəhrayı', en: 'pink' },
  purple: { az: 'bənövşəyi', en: 'purple' },
  green: { az: 'yaşıl', en: 'green' },
  orange: { az: 'narıncı', en: 'orange' },
  cream: { az: 'krem rəngli', en: 'cream' },
}

const colorNames = Object.keys(thingColors) as ThingColor[]
const allLessons = lessonsOf(floors.flatMap((floor) => floor.topics))

// The thing a lesson brings, by its place in the course list. After 20 things the list starts
// again with the next colour, so no two lessons bring the same one.
export function rewardOf(place: number) {
  const round = Math.floor(place / thingNames.length)
  const thing = thingNames[place % thingNames.length]
  const color = colorNames[((place % thingNames.length) + round) % colorNames.length]
  return {
    thing,
    color,
    name: {
      az: `${colors[color].az} ${things[thing].az}`,
      en: `${colors[color].en} ${things[thing].en}`,
    },
  }
}

// The same, by the id of the lesson. Nothing if the lesson is not in the course list.
export function rewardOfLesson(lessonId: string) {
  const place = allLessons.findIndex((lesson) => lesson.id === lessonId)
  return place === -1 ? undefined : rewardOf(place)
}
