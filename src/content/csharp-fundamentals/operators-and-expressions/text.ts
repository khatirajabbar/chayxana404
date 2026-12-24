import type { Shot } from '../../../components/ScenePlayer'

// All the text of the lesson "operators and expressions". Text between backticks is shown as code.

export const mainIdea = {
  az: 'operator dəyərlərlə bir iş görüb sənə yeni dəyər verir, bir neçəsini birləşdirəndə isə ifadə alınır.',
  en: 'an operator does one job with values and hands you back a new one, and when you combine a few you get an expression.',
}

// The opening scene: 11 sugar cubes, 4 glasses and noxud.
export const shots: Shot[] = [
  {
    seconds: 2.3,
    speakerX: 0,
    text: {
      az: '11 qənd, 4 stəkan. hamıya bərabər payla.',
      en: '11 sugar cubes, 4 glasses. share them out evenly.',
    },
  },
  {
    seconds: 1.7,
    speakerX: -120,
    text: { az: 'asandır. hərəyə 2.75!', en: 'easy. 2.75 each!' },
  },
  {
    seconds: 1.8,
    speakerX: 126,
    text: { az: 'bəs qəndi kim kəsəcək?', en: "and who's going to cut the sugar?" },
  },
  // Silence. The sugar is shared out.
  { seconds: 1.7 },
  {
    seconds: 1.8,
    speakerX: 0,
    text: { az: 'bəs qalan 3 qənd hanı?', en: 'so where are the other 3?' },
  },
  {
    seconds: 2,
    speakerX: -120,
    text: { az: 'hansı qənd?', en: 'what sugar?' },
  },
]

export const arithmetic = {
  title: { az: 'hesab əməlləri', en: 'arithmetic' },
  paragraphs: [
    {
      az: '`+`, `-` və `*` məktəbdən tanışdır. `/` isə bir az tərsdir: iki `int` (tam ədəd) bölünəndə cavab da `int` olur, nöqtədən sonrası atılır.',
      en: '`+`, `-` and `*` work like in school. `/` is a bit stubborn: two `int` values (whole numbers) give an `int`, and everything after the point is dropped.',
    },
    {
      az: 'ona görə `11 / 4` nəticəsi 2.75 yox, 2 olur: heç kim qəndi kəsmir. artıq qalanı `%` verir: `11 % 4` nəticəsi 3 olur, noxudun yediyi də elə odur.',
      en: "that's why `11 / 4` is 2, not 2.75: nobody cuts a sugar cube. `%` gives what is left over: `11 % 4` is 3, and that's exactly what noxud ate.",
    },
    {
      az: '`11.0 / 4` yazsan, 2.75 alarsan, çünki `11.0` artıq `int` deyil.',
      en: '`11.0 / 4` would be 2.75, because `11.0` is not an `int` anymore.',
    },
  ],
  tryIt: {
    az: 'indi sən payla! qəndi və stəkanı dəyiş, gör noxuda nə qalır.',
    en: "now you share them out! change the sugar and the glasses, and see what's left for noxud.",
  },
  sugar: { az: 'qənd', en: 'sugar cubes' },
  glasses: { az: 'stəkan', en: 'glasses' },
  perGlass: { az: 'hər stəkana düşən', en: 'in every glass' },
  left: { az: 'noxuda qalan', en: 'left for noxud' },
  // What noxud says when you change the numbers.
  someLeft: { az: 'qalıq mənimdir!', en: 'leftovers are mine!' },
  nothingLeft: { az: 'bəs mənim payım?', en: "where's my share?" },
  noGlasses: { az: 'stəkan yoxdur?!', en: 'no glasses?!' },
}
