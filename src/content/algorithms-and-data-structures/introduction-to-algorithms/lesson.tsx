import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  Endless, FourGuests, HalfOfEight, HalfOfSixteen, HundredRows, LuckyTwo, MissingStep, NoGuests, OneByOne,
  OpeningProps, PageByPage, RightFive, RightOrder, RightZero, SomeSugar, TenGuests, TwoCubes, WithAnEnd,
  WithFormula, WrongFive, WrongOrder,
} from './pictures'

// Code that src/engine runs, so nobody types the output by hand.
const run = (code: string) => ({ language: 'csharp', code, prints: 'engine' }) satisfies Example

// Steps in plain English. This is not code yet, so nothing runs it.
const steps = (code: string): Example => ({ language: 'text', code })

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// noxud follows the list word for word, and the list is in the wrong order.
const opening: Scene = {
  cast: { left: 'noxud', behind: 'nergiz', right: 'samo' },
  Props: OpeningProps,
  shots: [
    {
      seconds: 2.2, speaker: 'nergiz', moods: { nergiz: 'happy' },
      text: { az: 'siyahı budur: çayı süz, stəkanı qoy.', en: 'the list: pour the tea, put down a glass.' },
    },
    {
      seconds: 1.8, speaker: 'noxud', moods: { noxud: 'smug', samo: 'shocked', nergiz: 'shocked' },
      text: { az: 'çayı süzdüm!', en: 'tea poured!' },
    },
    { seconds: 1.4, moods: { noxud: 'smug', samo: 'shocked', nergiz: 'shocked' } },
    {
      seconds: 1.8, speaker: 'noxud', moods: { noxud: 'happy', samo: 'furious', nergiz: 'shocked' },
      text: { az: 'stəkanı da qoydum!', en: 'and the glass is down!' },
    },
    {
      seconds: 2.4, speaker: 'samo', moods: { samo: 'sleepy', noxud: 'smug', nergiz: 'crying' },
      text: { az: 'siyahıda nə yazılıbsa, onu edib.', en: 'he did exactly what the list said.' },
    },
  ],
}

const order: Part = {
  title: { az: 'addımlar və onların sırası', en: 'steps and their order' },
  paragraphs: [
    {
      az: 'alqoritm bir işi görmək üçün addımların siyahısıdır. çay resepti də alqoritmdir: stəkanı götür, çayı süz, müştəriyə ver.',
      en: 'an algorithm is a list of steps that gets a job done. a tea recipe is one too: take a glass, pour the tea, serve it.',
    },
    {
      az: 'kompüter addımları yuxarıdan aşağı, bir-bir yerinə yetirir. sıra səhvdirsə, çox vaxt bunu sənə demir. unutduğun addımı da özündən əlavə etmir.',
      en: 'a computer follows the steps from top to bottom, one at a time. it often does not tell you that the order is wrong, and it never adds a step that you forgot.',
    },
    {
      az: 'aşağıdakı kod C# dilindədir. `Console.WriteLine("...");` dırnaqların içindəki mətni ekrana çıxarır. `;` isə addımın bitdiyini bildirir, cümlənin sonundakı nöqtə kimi.',
      en: 'the code below is C#. `Console.WriteLine("...");` prints the text between the quotes on the screen. the `;` says that the step ends here, like the full stop of a sentence.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samoya hansı siyahını verək?', en: 'which list should samo get?' },
  choices: [
    {
      label: { az: 'düz sıra', en: 'the right order' },
      mood: 'happy',
      says: { az: 'stəkan, çay, müştəri. rahat iş.', en: 'glass, tea, customer. nice and calm.' },
      example: {
        language: 'csharp',
        code: 'Console.WriteLine("take a glass");\nConsole.WriteLine("pour the tea");\nConsole.WriteLine("serve it");',
        prints: 'take a glass\npour the tea\nserve it',
      },
      meaning: {
        az: 'üç sətir, üç addım. C# birinci sətirdən başlayır və hər sətri növbə ilə yerinə yetirir.',
        en: 'three lines, three steps. C# starts at the first line and runs every line in turn.',
      },
      Picture: RightOrder,
    },
    {
      label: { az: 'iki addımın yeri dəyişib', en: 'two steps swapped' },
      mood: 'furious',
      says: { az: 'mən süzürəm, bəs stəkan hanı?!', en: 'i am pouring, so where is the glass?!' },
      example: {
        language: 'csharp',
        code: 'Console.WriteLine("pour the tea");\nConsole.WriteLine("take a glass");\nConsole.WriteLine("serve it");',
        prints: 'pour the tea\ntake a glass\nserve it',
      },
      meaning: {
        az: 'addımlar eynidir, sıra başqadır, nəticə də başqadır. C# etiraz etmədi: kod işləyir, amma iş səhv görülür.',
        en: 'the same steps in another order give another result. C# did not complain: the code runs, but it does the wrong thing.',
      },
      Picture: WrongOrder,
    },
    {
      label: { az: 'bir addım unudulub', en: 'one step forgotten' },
      mood: 'smug',
      says: { az: 'buyurun, boş stəkan. nuş olsun.', en: 'here you go, an empty glass. enjoy.' },
      example: {
        language: 'csharp',
        code: 'Console.WriteLine("take a glass");\nConsole.WriteLine("serve it");',
        prints: 'take a glass\nserve it',
      },
      meaning: {
        az: 'çay süzmək yazılmayıb, ona görə heç kim çay süzmədi. kompüter nə demək istədiyini yox, nə yazdığını icra edir.',
        en: 'nobody wrote “pour the tea”, so nobody poured it. a computer does what you wrote, not what you meant.',
      },
      Picture: MissingStep,
    },
  ],
}

const inputOutput: Part = {
  title: { az: 'input və output', en: 'input and output' },
  paragraphs: [
    {
      az: 'input alqoritmə verdiyin məlumatdır, output isə ondan aldığın cavab. nərgiz qonaqların sayını götürür (input), hərəyə 2 qənd hesablayır və qəndin sayını deyir (output).',
      en: 'the input is what you give to an algorithm, and the output is the answer you get back. nərgiz takes the number of guests (input), counts 2 sugar cubes for each, and tells you how many cubes she needs (output).',
    },
    {
      az: 'input dəyişəndə addımlar dəyişmir. ona görə bir dəfə yazılan alqoritm həm 4, həm də 400 qonaq üçün işləyir.',
      en: 'the input can change while the steps stay the same. so an algorithm that is written once works for 4 guests and for 400.',
    },
    {
      az: '`int guests = 4;` tam ədəd üçün `guests` adlı yer açır və ora 4 qoyur. belə adlı yerə dəyişən deyilir. `*` vurma işarəsidir.',
      en: '`int guests = 4;` makes a place called `guests` for a whole number and puts 4 into it. a place with a name is called a variable. `*` means “times”.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'bu axşam neçə qonaq gəlsin?', en: 'how many guests are coming tonight?' },
  choices: [
    {
      label: same('`guests = 4`'),
      mood: 'calm',
      says: { az: 'dörd nəfər? səkkiz qənd.', en: 'four people? eight cubes.' },
      example: run('int guests = 4;\nint cubes = guests * 2;\nConsole.WriteLine(cubes);'),
      meaning: {
        az: 'input 4-dür. ikinci sətir onu 2-yə vurur və cavabı `cubes` adlı yerə qoyur. ekrana çıxan 8 output-dur.',
        en: 'the input is 4. the second line multiplies it by 2 and puts the answer into `cubes`. the 8 on the screen is the output.',
      },
      Picture: FourGuests,
    },
    {
      label: same('`guests = 10`'),
      mood: 'happy',
      says: { az: 'on nəfər! hesab eyni hesabdır.', en: 'ten people! the maths is the same.' },
      example: run('int guests = 10;\nint cubes = guests * 2;\nConsole.WriteLine(cubes);'),
      meaning: {
        az: 'yalnız birinci sətir, yəni input dəyişdi. addımlar eyni qaldı, output isə 20 oldu.',
        en: 'only the first line changed, the input. the steps are the same, and the output is 20 now.',
      },
      Picture: TenGuests,
    },
    {
      label: same('`guests = 0`'),
      mood: 'sleepy',
      says: { az: 'heç kim gəlmir? onda sıfır.', en: 'nobody is coming? then zero.' },
      example: run('int guests = 0;\nint cubes = guests * 2;\nConsole.WriteLine(cubes);'),
      meaning: {
        az: '0 da tam hüquqlu input-dur. alqoritm işləyir və output verir: 0. “cavab 0-dır” ilə “cavab yoxdur” eyni şey deyil.',
        en: '0 is a perfectly good input. the algorithm runs and gives an output: 0. “the answer is 0” is not the same as “there is no answer”.',
      },
      Picture: NoGuests,
    },
  ],
}

const exactAndFinite: Part = {
  title: { az: 'dəqiq addımlar və son', en: 'exact steps, and an end' },
  paragraphs: [
    {
      az: 'hər addım dəqiq olmalıdır: onu oxuyan hər kəs eyni işi görməlidir. “bir az qənd at” hərə üçün bir cürdür, “2 qənd at” isə hamı üçün eynidir.',
      en: 'every step has to be exact: everybody who reads it should do the same thing. “add some sugar” means something else to each person, “add 2 cubes” means the same to all.',
    },
    {
      az: 'alqoritmin sonu da olmalıdır. nə vaxt dayanmaq lazım olduğunu yazmasan, kompüter addımları təkrar-təkrar yerinə yetirər.',
      en: 'an algorithm also has to end. if you never say when to stop, the computer repeats the steps again and again.',
    },
    {
      az: 'aşağıda iki siyahı kod deyil: addımlar sadə sözlərlə yazılıb. buna pseudocode deyilir. proqramçılar fikri kod yazmazdan əvvəl belə qurur.',
      en: 'two of the lists below are not code: the steps are written in plain words. this is called pseudocode. programmers use it to sort out an idea before they write code.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxuda qənd barədə nə deyək?', en: 'what do we tell noxud about the sugar?' },
  choices: [
    {
      label: { az: '“bir az qənd at”', en: '“add some sugar”' },
      mood: 'shocked',
      says: { az: 'bir az nə qədərdir? bir vedrə?', en: 'how much is some? a bucket?' },
      example: {
        language: 'csharp',
        code: 'int sugar = some;\nConsole.WriteLine(sugar);',
        prints: "error CS0103: The name 'some' does not exist in the current context",
      },
      meaning: {
        az: 'C# `some` sözünü tanımır, ona görə kodu heç işə salmır. mesaj deyir: burada `some` adlı heç nə yoxdur.',
        en: 'C# does not know the word `some`, so it does not even start. the message says: there is nothing called `some` here.',
      },
      Picture: SomeSugar,
    },
    {
      label: { az: '“2 qənd at”', en: '“add 2 cubes”' },
      mood: 'calm',
      says: { az: 'iki. bunu başa düşdüm.', en: 'two. that i understand.' },
      example: run('int sugar = 2;\nConsole.WriteLine(sugar);'),
      meaning: {
        az: 'indi addım dəqiqdir. kod hər dəfə, hər kompüterdə eyni işi görür.',
        en: 'now the step is exact. the code does the same thing every time and on every computer.',
      },
      Picture: TwoCubes,
    },
    {
      label: { az: 'sonu olmayan siyahı', en: 'a list with no end' },
      mood: 'happy',
      says: { az: 'dayan demədilər. mən də dayanmadım!', en: 'nobody said stop. so i did not stop!' },
      example: steps('1. add one sugar cube\n2. go back to step 1'),
      meaning: {
        az: 'hər addım dəqiqdir, amma siyahı heç vaxt bitmir. belə siyahı alqoritm sayılmır, çünki cavaba çatmır.',
        en: 'every step is exact, but the list never ends. it does not count as an algorithm, because it never gets to an answer.',
      },
      Picture: Endless,
    },
    {
      label: { az: '“3 olanda dayan”', en: '“stop at 3”' },
      mood: 'crying',
      says: { az: 'üç oldu... dayanmalıyam...', en: 'three already... i have to stop...' },
      example: steps('1. add one sugar cube\n2. if there are 3 cubes: stop\n3. go back to step 1'),
      meaning: {
        az: 'dayanma şərti var, deməli siyahı mütləq bitəcək. təkrar etmək olar, əsas odur ki, son olsun.',
        en: 'there is a rule for stopping, so the list is sure to end. repeating is fine, as long as there is an end.',
      },
      Picture: WithAnEnd,
    },
  ],
}

const correctness: Part = {
  title: { az: 'düzgün alqoritm', en: 'a correct algorithm' },
  paragraphs: [
    {
      az: 'alqoritm həll etməli olduğu məsələdə hər mümkün input üçün düz cavab verirsə, ona düzgün deyirik. bir sınaqdan düz çıxması hələ sübut deyil.',
      en: 'an algorithm is correct when it gives the right answer for every possible input of its problem. passing one test proves nothing yet.',
    },
    {
      az: 'məsələ belədir: hər qonağa 2 qənd. kamran qonaqların sayını 2-yə yox, öz-özünə vurub. bax gör, bu səhv nə vaxt gizlənir.',
      en: 'the problem: 2 cubes for every guest. kamran multiplied the number of guests by itself and not by 2. see when this mistake hides.',
    },
    {
      az: 'ona görə alqoritmi bir neçə input ilə yoxla: adi birini, ən kiçiyini, çox böyüyünü. 0 kimi sərhəddə duran input-a edge case deyilir.',
      en: 'so test with several inputs: a normal one, the smallest one, a very big one. an input right at the limit, like 0, is called an edge case.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamranın hesabını yoxla.', en: "check kamran's maths." },
  choices: [
    {
      label: { az: '`guests * guests`, 2 qonaq', en: '`guests * guests`, 2 guests' },
      mood: 'smug',
      says: { az: 'dörd qənd. iş bağlandı.', en: 'four cubes. case closed.' },
      example: run('int guests = 2;\nint cubes = guests * guests;\nConsole.WriteLine(cubes);'),
      meaning: {
        az: '2 qonağa 4 qənd: cavab düzdür, amma təsadüfən. `2 * 2` hər iki yolla eyni ədədi verir, səhv isə gizli qalır.',
        en: '4 cubes for 2 guests is right, but only by luck. `2 * 2` gives the same number either way, and the mistake stays hidden.',
      },
      Picture: LuckyTwo,
    },
    {
      label: { az: '`guests * guests`, 5 qonaq', en: '`guests * guests`, 5 guests' },
      mood: 'shocked',
      says: { az: 'iyirmi beş?! kimsə qəndi oğurlayır!', en: 'twenty-five?! somebody is stealing sugar!' },
      example: run('int guests = 5;\nint cubes = guests * guests;\nConsole.WriteLine(cubes);'),
      meaning: {
        az: '10 olmalı idi, 25 çıxdı. bircə səhv cavab kifayətdir: alqoritm düzgün deyil.',
        en: 'it should be 10, and it is 25. one wrong answer is enough: the algorithm is not correct.',
      },
      Picture: WrongFive,
    },
    {
      label: { az: '`guests * 2`, 5 qonaq', en: '`guests * 2`, 5 guests' },
      mood: 'calm',
      says: { az: 'on. mən də elə bunu demişdim.', en: 'ten. that is what i said all along.' },
      example: run('int guests = 5;\nint cubes = guests * 2;\nConsole.WriteLine(cubes);'),
      meaning: {
        az: 'indi addım məsələnin dediyini edir: hər qonağa 2. ona görə başqa saylarda da düz çıxır.',
        en: 'now the step does what the problem says: 2 for every guest. so it is right for other numbers too.',
      },
      Picture: RightFive,
    },
    {
      label: { az: '`guests * 2`, 0 qonaq', en: '`guests * 2`, 0 guests' },
      mood: 'sleepy',
      says: { az: 'qonaq yoxdur, şahid də yoxdur.', en: 'no guests, no witnesses.' },
      example: run('int guests = 0;\nint cubes = guests * 2;\nConsole.WriteLine(cubes);'),
      meaning: {
        az: 'edge case də keçdi: 0 qonağa 0 qənd. proqramlar çox vaxt məhz belə input-larda ilişir, ona görə onları ayrıca yoxla.',
        en: 'the edge case is fine too: 0 cubes for 0 guests. programs often trip over exactly such inputs, so always test them.',
      },
      Picture: RightZero,
    },
  ],
}

const twoAlgorithms: Part = {
  title: { az: 'bir məsələ, iki alqoritm', en: 'one problem, two algorithms' },
  paragraphs: [
    {
      az: 'eyni məsələnin bir neçə düzgün həlli ola bilər. lalə stəkanlardan piramida qurub: üst sırada 1 stəkan, altında 2, sonra 3... cəmi neçə stəkan var?',
      en: 'one problem can have several correct solutions. lalə built a pyramid of glasses: 1 in the top row, 2 below it, then 3... how many are there in total?',
    },
    {
      az: 'birinci yol sıraları bir-bir toplayır. ikinci yol qısa formuladır: sıraların sayını özündən bir böyük ədədə vur, sonra 2-yə böl.',
      en: 'the first way adds the rows one by one. the second way is a short formula: multiply the number of rows by the next number, then divide by 2.',
    },
    {
      az: 'kodda `+` toplama, `/` bölmədir. mötərizənin içi birinci hesablanır.',
      en: 'in code `+` adds and `/` divides. what is inside the parentheses is worked out first.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'stəkanları necə sayaq?', en: 'how should we count the glasses?' },
  choices: [
    {
      label: { az: 'bir-bir topla, 5 sıra', en: 'add one by one, 5 rows' },
      mood: 'calm',
      says: { az: 'bir, üç, altı, on, on beş.', en: 'one, three, six, ten, fifteen.' },
      example: run('int total = 1 + 2 + 3 + 4 + 5;\nConsole.WriteLine(total);'),
      meaning: {
        az: '5 sıra üçün 4 toplama lazım oldu. hər yeni sıra daha bir toplama deməkdir.',
        en: '5 rows took 4 additions. every new row means one more addition.',
      },
      Picture: OneByOne,
    },
    {
      label: { az: 'formula ilə, 5 sıra', en: 'with the formula, 5 rows' },
      mood: 'happy',
      says: { az: 'heç saymadım, yenə 15!', en: 'i did not even count, and still 15!' },
      example: run('int rows = 5;\nint total = rows * (rows + 1) / 2;\nConsole.WriteLine(total);'),
      meaning: {
        az: 'cavab eynidir: 15. burada 3 əməl var: toplama, vurma, bölmə. deməli hər iki alqoritm düzgündür.',
        en: 'the same answer: 15. there are 3 operations here: one addition, one multiplication, one division. so both algorithms are correct.',
      },
      Picture: WithFormula,
    },
    {
      label: { az: 'formula ilə, 100 sıra', en: 'with the formula, 100 rows' },
      mood: 'loving',
      says: { az: 'yüz sıra, yenə üç əməl!', en: 'a hundred rows, and still three operations!' },
      example: run('int rows = 100;\nint total = rows * (rows + 1) / 2;\nConsole.WriteLine(total);'),
      meaning: {
        az: 'bir-bir toplasaydıq, 99 toplama lazım idi. formula isə yenə 3 əməllə bitir. fərq input böyüyəndə üzə çıxır.',
        en: 'adding one by one would take 99 additions. the formula still needs only 3 operations. the difference shows when the input grows.',
      },
      Picture: HundredRows,
    },
  ],
}

const stepCount: Part = {
  title: { az: 'addımların sayı niyə vacibdir', en: 'why the number of steps matters' },
  paragraphs: [
    {
      az: 'sifariş dəftəri tarixə görə düzülüb və sənə bir gün lazımdır. birinci yol: səhifələrə əvvəldən bir-bir baxırsan. ikinci yol: ortasını açıb soruşursan ki, axtardığım gün hansı yarıdadır. o biri yarıya daha baxmırsan.',
      en: 'the order book is sorted by date, and you need one day. the first way: look at the pages one by one from the start. the second way: open the middle and ask which half has your day. you never look at the other half again.',
    },
    {
      az: 'addımları adətən ən pis hal üçün sayırlar, yəni axtardığın lap axırda çıxanda. buna worst case deyilir.',
      en: 'steps are usually counted for the worst case, when the thing you want turns up at the very end.',
    },
    {
      az: '`pages = pages / 2;` belə oxunur: `pages` içindəki ədədi 2-yə böl, cavabı yenə `pages` içinə qoy. köhnə ədəd silinir.',
      en: 'read `pages = pages / 2;` like this: take the number in `pages`, divide it by 2, and put the answer back into `pages`. the old number is gone.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma o günü necə tapsın?', en: 'how should dolma find that day?' },
  choices: [
    {
      label: { az: '8 səhifə, bir-bir', en: '8 pages, one by one' },
      mood: 'sleepy',
      says: { az: 'yoruldum.', en: 'tired.' },
      example: steps('1. look at the next page\n2. if it is the right day: stop\n3. go back to step 1'),
      meaning: {
        az: 'axtardığın gün son səhifədədirsə, 8 səhifənin 8-inə də baxırsan. 1000 səhifə olsaydı, 1000 dəfə baxardın.',
        en: 'if your day is on the last page, you look at all 8 pages. with 1000 pages you would look 1000 times.',
      },
      Picture: PageByPage,
    },
    {
      label: { az: '8 səhifə, yarıya bölə-bölə', en: '8 pages, cutting in half' },
      mood: 'smug',
      says: { az: 'yarı.', en: 'half.' },
      example: run('int pages = 8;\npages = pages / 2;\nConsole.WriteLine(pages);\npages = pages / 2;\nConsole.WriteLine(pages);\npages = pages / 2;\nConsole.WriteLine(pages);'),
      meaning: {
        az: 'ekrandakı hər ədəd bir sualdan sonra qalan səhifələrin sayıdır. 3 sualdan sonra bir səhifə qalır, o da axtardığındır.',
        en: 'every number on the screen is how many pages are left after one question. after 3 questions one page is left, and it is the one you want.',
      },
      Picture: HalfOfEight,
    },
    {
      label: { az: '16 səhifə, yarıya bölə-bölə', en: '16 pages, cutting in half' },
      mood: 'loving',
      says: { az: 'dörd.', en: 'four.' },
      example: run('int pages = 16;\npages = pages / 2;\nConsole.WriteLine(pages);\npages = pages / 2;\nConsole.WriteLine(pages);\npages = pages / 2;\nConsole.WriteLine(pages);\npages = pages / 2;\nConsole.WriteLine(pages);'),
      meaning: {
        az: 'dəftər iki dəfə qalınlaşdı, sual isə cəmi bir dənə artdı. 1000 səhifəyə də 10 sual bəs edir. amma dəftər sıralanmayıbsa, bu üsul işləmir.',
        en: 'the book got twice as thick, and that cost only one more question. even 1000 pages need just 10 questions. but this only works when the book is sorted.',
      },
      Picture: HalfOfSixteen,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'top-to-bottom', idea: 'order',
    example: run('int cakes = 2;\nConsole.WriteLine(cakes);\ncakes = cakes + 3;\nConsole.WriteLine(cakes);'),
    explanation: {
      az: 'sətirlər yuxarıdan aşağı işləyir. birinci çapda `cakes` hələ 2-dir, 3 yalnız ondan sonra əlavə olunur: 5.',
      en: 'the lines run from top to bottom. at the first print `cakes` is still 2, and the 3 is only added after that: 5.',
    },
  },
  {
    kind: 'choice', id: 'which-input', idea: 'input-output',
    question: { az: 'bu alqoritmin input-u nədir?', en: 'what is the input of this algorithm?' },
    example: run('int tables = 6;\nint chairs = tables * 4;\nConsole.WriteLine(chairs);'),
    options: [
      { az: 'masaların sayı, 6', en: 'the number of tables, 6' },
      { az: 'stulların sayı, 24', en: 'the number of chairs, 24' },
      { az: '4-ə vurmaq addımı', en: 'the step “times 4”' },
      { az: 'ekrana çıxarmaq addımı', en: 'the step that prints' },
    ],
    explanation: {
      az: 'input alqoritmə verdiyindir: 6 masa. 24 stul isə output-dur, yəni ondan aldığın cavab.',
      en: 'the input is what you give to the algorithm: 6 tables. the 24 chairs are the output, the answer you get back.',
    },
  },
  {
    kind: 'choice', id: 'exact-step', idea: 'exact',
    question: { az: 'hansı addım alqoritm üçün kifayət qədər dəqiqdir?', en: 'which step is exact enough for an algorithm?' },
    options: [
      { az: 'çayı 5 dəqiqə dəmlə', en: 'let the tea brew for 5 minutes' },
      { az: 'çayı yaxşıca dəmlə', en: 'let the tea brew properly' },
      { az: 'çayı bir müddət dəmlə', en: 'let the tea brew for a while' },
      { az: 'çayı dadlı olana qədər dəmlə', en: 'let the tea brew until it is tasty' },
    ],
    explanation: {
      az: '5 dəqiqə hamı üçün 5 dəqiqədir. “yaxşıca”, “bir müddət” və “dadlı” isə hərə üçün bir cürdür.',
      en: '5 minutes are 5 minutes for everybody. “properly”, “a while” and “tasty” mean something else to each person.',
    },
  },
  {
    kind: 'choice', id: 'no-end', idea: 'finite',
    question: { az: 'bu siyahı niyə alqoritm sayılmır?', en: 'why does this list not count as an algorithm?' },
    example: steps('1. take a plate\n2. wash the plate\n3. go back to step 1'),
    options: [
      { az: 'nə vaxt dayanmaq lazım olduğu yazılmayıb', en: 'it does not say when to stop' },
      { az: 'eyni addımı iki dəfə etmək olmaz', en: 'a step must not be done twice' },
      { az: 'addımlar kodla yox, sözlə yazılıb', en: 'the steps are words and not code' },
      { az: 'üç addım alqoritm üçün həddən artıq azdır', en: 'three steps are too few' },
    ],
    explanation: {
      az: 'təkrar etmək olar, sözlə yazmaq da. çatışmayan sondur, məsələn: “boşqab qalmayıbsa, dayan”.',
      en: 'repeating is fine, and so are plain words. what is missing is an end, for example: “if no plates are left: stop”.',
    },
  },
  {
    kind: 'output', id: 'new-input', idea: 'input-output',
    example: run('int hours = 3;\nint teas = hours * 5;\nteas = teas + 2;\nConsole.WriteLine(teas);'),
    explanation: {
      az: 'input 3-dür. addımlar sıra ilə: `3 * 5` 15 verir, sonra üstünə 2 gəlir və output 17 olur.',
      en: 'the input is 3. step by step: `3 * 5` gives 15, then 2 is added, and the output is 17.',
    },
  },
  {
    kind: 'choice', id: 'one-test', idea: 'correct',
    question: {
      az: 'bu kod 2 tortun qiymətini tapmalıdır. nərgiz onu bir dəfə yoxladı və 4 düz cavab idi. alqoritm düzgündür?',
      en: 'this code should find the price of 2 cakes. nərgiz tested it once, and 4 was the right answer. is the algorithm correct?',
    },
    example: run('int price = 2;\nint total = price + 2;\nConsole.WriteLine(total);'),
    options: [
      { az: 'yox, qiymət 5 olanda 10 yerinə 7 verir', en: 'no, for a price of 5 it gives 7 and not 10' },
      { az: 'hə, çünki sınaqda cavab düz çıxdı', en: 'yes, because the answer in the test was right' },
      { az: 'hə, çünki C# heç bir səhv göstərmədi', en: 'yes, because C# did not show any error' },
      { az: 'yox, çünki input-u kodda yazmaq olmaz', en: 'no, because an input must not stand in the code' },
    ],
    explanation: {
      az: 'düzgün alqoritm hər input üçün düz cavab verir. burada `price * 2` olmalı idi, `2 + 2` isə təsadüfən eyni ədədi verdi.',
      en: 'a correct algorithm is right for every input. it should be `price * 2`, and `2 + 2` gave the same number by luck.',
    },
  },
  {
    kind: 'choice', id: 'halving', idea: 'steps',
    question: {
      az: 'sıralanmış dəftərdə 32 səhifə var. hər sual səhifələrin yarısını kənara qoyur. bir səhifə qalana qədər neçə sual lazımdır?',
      en: 'a sorted book has 32 pages. every question throws out half of them. how many questions until one page is left?',
    },
    options: [same('5'), same('2'), same('16'), same('32')],
    explanation: {
      az: '32, sonra 16, 8, 4, 2, 1. hər bölmə bir sualdır: cəmi 5. 32 isə bir-bir baxanda ən pis haldır.',
      en: '32, then 16, 8, 4, 2, 1. that is 5 cuts, so 5 questions. 32 would be the worst case of going one by one.',
    },
  },
  {
    kind: 'choice', id: 'fewer-steps', idea: 'steps',
    question: {
      az: 'iki alqoritmin ikisi də düzgündür. eyni input üçün biri 10, o biri 1000 addım atır. fərq nədədir?',
      en: 'two algorithms are both correct. for the same input one takes 10 steps and the other 1000. what is the difference?',
    },
    options: [
      { az: 'cavab eynidir, birincisi daha az iş görür', en: 'same answer, but the first one does less work' },
      { az: 'ikincinin cavabı daha dəqiqdir, çünki çox yoxlayır', en: 'the second one is more exact, as it checks more' },
      { az: 'birincinin cavabı təxminidir, çünki tələsir', en: 'the first one only guesses, as it is in a hurry' },
      { az: 'fərq yoxdur, kompüter üçün addımlar pulsuzdur', en: 'none, steps cost a computer nothing' },
    ],
    explanation: {
      az: 'düzgün alqoritm düz cavab verir, addımı az da olsa, çox da. amma hər addım vaxt aparır, input böyüyəndə bu hiss olunur.',
      en: 'a correct algorithm gives the right answer with few steps or with many. but every step takes time, and you feel it when the input grows.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-what', idea: 'exact',
    question: { az: 'alqoritm nədir?', en: 'what is an algorithm?' },
    options: [
      { az: 'məsələni həll edən və sonu olan dəqiq addımlar', en: 'exact steps that solve a problem and come to an end' },
      { az: 'C# dilində yazılmış və səhvsiz işləyən hər proqram', en: 'any program in C# that runs without an error' },
      { az: 'bir məsələnin ən sürətli və ən qısa həll yolu', en: 'the fastest and shortest way to solve a problem' },
    ],
    explanation: {
      az: 'alqoritm fikrin özüdür. onu sözlə də yaza bilərsən, C# ilə də. ən sürətli olması şərt deyil.',
      en: 'the algorithm is the idea itself. you can write it in words or in C#, and it does not have to be the fastest one.',
    },
  },
  {
    kind: 'choice', id: 'k-input-output', idea: 'input-output',
    question: { az: 'input ilə output arasında fərq nədir?', en: 'what is the difference between input and output?' },
    options: [
      { az: 'input alqoritmə verilən, output ondan alınandır', en: 'the input goes into the algorithm, the output comes out' },
      { az: 'input birinci addımdır, output isə sonuncu addım', en: 'the input is the first step, the output the last one' },
      { az: 'input həmişə sabit qalır, output isə dəyişir', en: 'the input always stays the same, the output changes' },
    ],
    explanation: {
      az: 'ikisi də addım yox, məlumatdır. input dəyişə bilər, addımlar isə eyni qalır.',
      en: 'both are information, not steps. the input can change while the steps stay the same.',
    },
  },
  {
    kind: 'choice', id: 'k-edge-case', idea: 'correct',
    question: { az: 'edge case nədir və niyə yoxlanılır?', en: 'what is an edge case, and why do we test it?' },
    options: [
      { az: 'sərhəddə duran input-dur, səhvlər orada tez-tez gizlənir', en: 'an input right at the limit, where mistakes often hide' },
      { az: 'səhv yazılmış addımdır, onu tapıb siyahıdan silirlər', en: 'a step with a mistake, which we find and delete' },
      { az: 'ən çox rast gəlinən input-dur, onu yoxlamaq bəs edir', en: 'the most common input, so testing only that is enough' },
    ],
    explanation: {
      az: 'məsələn, 0 qonaq. adi saylarda düz işləyən alqoritm belə yerdə ilişə bilər.',
      en: 'for example 0 guests. an algorithm that is fine with normal numbers can trip right there.',
    },
  },
  {
    kind: 'choice', id: 'k-sorted', idea: 'steps',
    question: { az: 'yarıya bölmə üsulu nə vaxt işləyir?', en: 'when does cutting in half work?' },
    options: [
      { az: 'səhifələr əvvəlcədən sıralananda', en: 'when the pages are already sorted' },
      { az: 'səhifələrin sayı az olanda', en: 'when there are only a few pages' },
      { az: 'axtardığın səhifə ortada olanda', en: 'when your page is in the middle' },
    ],
    explanation: {
      az: 'sıra yoxdursa, ortadakı səhifə sənə o biri səhifələr barədə heç nə demir və heç bir yarını ata bilmirsən.',
      en: 'without an order the middle page tells you nothing about the others, so you cannot throw out any half.',
    },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'alqoritm məsələni həll edən dəqiq addımların siyahısıdır: input alır, addımları sıra ilə yerinə yetirir, sona çatır və output verir.',
    en: 'an algorithm is a list of exact steps that solves a problem: it takes an input, follows the steps in order, comes to an end and gives an output.',
  },
  opening,
  parts: [order, inputOutput, exactAndFinite, correctness, twoAlgorithms, stepCount],
  mistakes: [
    {
      title: { az: 'cavabı hesablamazdan əvvəl çap etmək', en: 'printing the answer before it is worked out' },
      wrong: { language: 'csharp', code: 'int total = 0;\nConsole.WriteLine(total);\ntotal = 3 * 2;', prints: '0' },
      right: { language: 'csharp', code: 'int total = 0;\ntotal = 3 * 2;\nConsole.WriteLine(total);', prints: '6' },
      why: {
        az: 'C# aşağıdakı sətri əvvəlcədən görüb gözləmir. çap edəndə `total` içində nə varsa, onu göstərir.',
        en: 'C# does not look ahead and wait for the line below. it prints whatever is in `total` at that moment.',
      },
    },
    {
      title: { az: 'addımı yalnız bir input üçün yazmaq', en: 'writing a step for one input only' },
      wrong: { language: 'csharp', code: 'int guests = 7;\nint cubes = 4 * 2;\nConsole.WriteLine(guests);\nConsole.WriteLine(cubes);', prints: '7\n8' },
      right: { language: 'csharp', code: 'int guests = 7;\nint cubes = guests * 2;\nConsole.WriteLine(guests);\nConsole.WriteLine(cubes);', prints: '7\n14' },
      why: {
        az: 'dünən 4 qonaq var idi və 4 koda yapışıb qalıb. addımda ədədin özünü yox, input-un adını yaz: `guests`.',
        en: 'there were 4 guests yesterday, and the 4 got stuck in the code. use the name of the input in the step, `guests`, and not the number.',
      },
    },
    {
      title: { az: '`;` işarəsini unutmaq', en: 'forgetting the `;`' },
      wrong: { language: 'csharp', code: 'Console.WriteLine("pour the tea")', prints: 'error CS1002: ; expected' },
      right: { language: 'csharp', code: 'Console.WriteLine("pour the tea");', prints: 'pour the tea' },
      why: {
        az: 'C# addımın harada bitdiyini təxmin etmir. mesaj deyir: burada `;` gözləyirdim. kod da işə düşmür.',
        en: 'C# does not guess where a step ends. the message says: i expected a `;` here. and the code does not start.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'alqoritm: məsələni həll edən dəqiq addımlar, sonu da var', en: 'algorithm: exact steps that solve a problem and come to an end' },
      { az: 'kompüter yuxarıdan aşağı gedir və yalnız yazdığını edir', en: 'a computer goes from top to bottom and does only what you wrote' },
      { az: 'input verirsən, output alırsan. input dəyişir, addımlar yox', en: 'you give an input and get an output. the input changes, the steps do not' },
      { az: 'düzgün alqoritm hər input üçün düz cavab verir, bir sınaq bəs etmir', en: 'a correct algorithm is right for every input, so one test is not enough' },
      { az: 'edge case, məsələn 0, ayrıca yoxlanılır', en: 'always test the edge cases, like 0' },
      { az: 'iki alqoritm eyni cavabı verirsə, input böyüyəndə az addım atanı daha sürətlidir', en: 'if two algorithms give the same answer, the one with fewer steps is faster when the input grows' },
    ],
  },
  game: {
    kind: 'order',
    task: {
      az: '6 qonaq gəlir. hərəyə 2 qənd düşür, bir qutuda 4 qənd var, bir qutu 3 manatdır. sətirləri elə düz ki, sonda xərc çap olunsun.',
      en: '6 guests are coming. everyone gets 2 sugar cubes, a box holds 4 cubes and costs 3 manat. put the lines in order, so that the cost is printed at the end.',
    },
    lines: [
      'int guests = 6;',
      'int cubes = guests * 2;',
      'int boxes = cubes / 4;',
      'int cost = boxes * 3;',
      'Console.WriteLine(cost);',
    ],
    explanation: {
      az: 'hər addım ondan əvvəlkinin cavabını işlədir: 6 qonaq, 12 qənd, 3 qutu, 9 manat. `cubes` hələ yoxdursa, qutuları hesablamaq olmaz.',
      en: 'every step uses the answer of the step before: 6 guests, 12 cubes, 3 boxes, 9 manat. you cannot work out the boxes while there is no `cubes` yet.',
    },
  },
  quiz,
  kamran,
}
