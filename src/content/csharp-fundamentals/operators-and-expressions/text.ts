import type { Shot } from '../../../components/ScenePlayer'

// All the text of the lesson "operators and expressions". Text between backticks is shown as code.

export const mainIdea = {
  az: 'operator dəyərlərlə iş görən işarədir, ifadə isə hesablananda bir dəyər verən kod parçasıdır: `2 + 3` ifadəsi 5 verir.',
  en: 'an operator is a sign that does a job with values, and an expression is a piece of code that works out to one value: `2 + 3` gives 5.',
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
      az: '`11 / 4` ifadəsində `/` operatordur, `11` və `4` isə operandlardır. `+`, `-` və `*` məktəbdən tanışdır. `/` isə bir az tərsdir: iki `int` (tam ədəd) bölünəndə cavab da `int` olur, nöqtədən sonrası atılır.',
      en: 'in `11 / 4` the `/` is the operator, and `11` and `4` are the operands. `+`, `-` and `*` work like in school. `/` is a bit stubborn: two `int` values (whole numbers) give an `int`, and everything after the point is dropped.',
    },
    {
      az: 'ona görə `11 / 4` 2.75 yox, 2 verir: heç kim qəndi kəsmir. yerdə qalanı isə `%` verir: `11 % 4` 3 verir, noxudun yediyi də elə odur.',
      en: "that's why `11 / 4` is 2, not 2.75: nobody cuts a sugar cube. `%` gives what is left over: `11 % 4` is 3, and that's exactly what noxud ate.",
    },
    {
      az: '`11.0 / 4` yazsan, 2.75 alarsan, çünki `11.0` `int` yox, `double`-dır, yəni kəsr hissəsi olan ədəd.',
      en: '`11.0 / 4` would be 2.75, because `11.0` is not an `int` but a `double`, a number with a fraction.',
    },
  ],
  tryIt: {
    az: 'indi sən payla! qəndin və stəkanların sayını dəyiş, gör noxuda nə qalır.',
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
