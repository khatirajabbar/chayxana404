import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  DataShapes, DecisionShape, FiveGlasses, FourGuests, NeverStop, OpeningProps, Ovals, PrintedTooEarly,
  ProcessShape, SevenGuests, StopAtOne, StopAtThree, TraceOne, TraceThree, TraceTwo, TwelveGlasses, TwoGuests,
} from './pictures'

// Code that src/engine runs, so nobody types the output by hand.
const run = (code: string) => ({ language: 'csharp', code, prints: 'engine' }) satisfies Example

// Code with an if. The engine can't run it, so the output comes from a real run with dotnet.
const ran = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Steps in plain English. This is not code yet, so nothing runs it.
const steps = (code: string): Example => ({ language: 'text', code })

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// kamran explains one order in nine pages, and the wind reads faster than anybody else.
const opening: Scene = {
  cast: { left: 'kamran', behind: 'lale', right: 'xezri' },
  Props: OpeningProps,
  shots: [
    {
      seconds: 2.2, speaker: 'kamran', moods: { kamran: 'smug' },
      text: { az: 'çay necə sifariş verilir: cəmi 9 səhifə.', en: 'how to order tea: only 9 pages.' },
    },
    {
      seconds: 1.8, speaker: 'lale', moods: { kamran: 'smug', lale: 'shocked', xezri: 'smug' },
      text: { az: 'bir stəkan çay üçün?!', en: 'for one glass of tea?!' },
    },
    { seconds: 1.6, moods: { kamran: 'shocked', lale: 'shocked', xezri: 'happy' } },
    {
      seconds: 2.6, speaker: 'kamran', moods: { kamran: 'crying', lale: 'calm', xezri: 'smug' },
      text: { az: 'bu qalıb: “yoxsa, 2-ci səhifəyə qayıt”.', en: 'this is left: “if not, go back to page 2”.' },
    },
    {
      seconds: 2.4, speaker: 'lale', moods: { kamran: 'shocked', lale: 'happy', xezri: 'loving' },
      text: { az: 'mən onu bir şəkildə çəkdim.', en: 'i drew all of it in one picture.' },
    },
  ],
}

const shapes: Part = {
  title: { az: 'dörd forma', en: 'four shapes' },
  paragraphs: [
    {
      az: 'flowchart alqoritmin şəklidir. hər addım bir formanın içində yazılır və formanın özü addımın nə iş gördüyünü deyir. ona görə uzun mətni oxumadan alqoritmi bir baxışa görürsən.',
      en: 'a flowchart is a picture of an algorithm. every step stands inside a shape, and the shape tells you what kind of step it is. so you see the whole algorithm at a glance, without reading a long text.',
    },
    {
      az: 'oval başlanğıcı və sonu göstərir, paraleloqram input və output-u, düzbucaqlı hesablamanı (process), romb isə sualı (decision).',
      en: 'an oval is the start or the end, a parallelogram is input or output, a rectangle is a calculation (process), and a diamond is a question (decision).',
    },
    {
      az: 'koddakı `int guests = 4;` tam ədəd üçün `guests` adlı yer, yəni dəyişən açır və ora 4 qoyur. `Console.WriteLine(...);` mötərizənin içindəkini ekrana çıxarır. `;` addımın sonudur.',
      en: 'in the code, `int guests = 4;` makes a place called `guests` for a whole number, a variable, and puts 4 into it. `Console.WriteLine(...);` prints what is inside the parentheses. the `;` ends the step.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə hansı formanı əlavə etsin?', en: 'which shape should lalə add?' },
  choices: [
    {
      label: { az: 'oval', en: 'oval' },
      mood: 'calm',
      says: { az: 'başladıq... və bitirdik. rahat iş.', en: 'we started... and we finished. nice job.' },
      example: steps('start\nend'),
      meaning: {
        az: 'hər flowchart `start` ovalı ilə başlayır, `end` ovalı ilə bitir. aralarında hələ addım yoxdur, ona görə bu alqoritm heç nə etmir.',
        en: 'every flowchart begins with the oval `start` and finishes with the oval `end`. there are no steps between them yet, so this algorithm does nothing.',
      },
      Picture: Ovals,
    },
    {
      label: { az: '+ paraleloqram', en: '+ parallelogram' },
      mood: 'happy',
      says: { az: 'dörd qonaq gəldi, dördünü də yazdım.', en: 'four guests came in, and i wrote down four.' },
      example: run('int guests = 4;\nConsole.WriteLine(guests);'),
      meaning: {
        az: 'birinci paraleloqram input-dur: məlumat içəri girir. ikincisi output-dur: məlumat ekrana çıxır. burada input-u klaviaturadan almaq əvəzinə koda özümüz yazmışıq.',
        en: 'the first parallelogram is the input: information goes in. the second one is the output: information comes out on the screen. here we typed the input into the code instead of asking for it on the keyboard.',
      },
      Picture: DataShapes,
    },
    {
      label: { az: '+ düzbucaqlı', en: '+ rectangle' },
      mood: 'smug',
      says: { az: 'hərəyə iki qənd. hesabladım!', en: 'two cubes each. worked it out!' },
      example: run('int guests = 4;\nint cubes = guests * 2;\nConsole.WriteLine(cubes);'),
      meaning: {
        az: 'düzbucaqlıda iş görülür: `*` vurur, cavab `cubes` dəyişəninə düşür. düzbucaqlı heç nə soruşmur və heç nə çap etmir.',
        en: 'the rectangle is where work gets done: `*` multiplies, and the answer goes into the variable `cubes`. a rectangle asks nothing and prints nothing.',
      },
      Picture: ProcessShape,
    },
    {
      label: { az: '+ romb', en: '+ diamond' },
      mood: 'shocked',
      says: { az: 'üçdən çoxdurlar? böyük masa!', en: 'more than three of them? the big table!' },
      example: ran('int guests = 4;\nif (guests > 3)\n{\n    Console.WriteLine("big table");\n}', 'big table'),
      meaning: {
        az: 'romb sual verir. kodda bu `if`-dir, yəni “əgər”. `{ }` içindəki sətir yalnız cavab “hə” olanda işləyir. dırnaqların içindəki mətn olduğu kimi çap olunur.',
        en: 'the diamond asks a question. in code this is an `if`. the line between `{ }` only runs when the answer is yes. the text between the quotes is printed as it is.',
      },
      Picture: DecisionShape,
    },
  ],
}

const arrows: Part = {
  title: { az: 'oxlar və iki yol', en: 'arrows, and two ways to go' },
  paragraphs: [
    {
      az: 'ox növbəti addımı göstərir. oxlar olmasa, formalar kağıza səpilmiş fiqurlardır, sıra bilinmir.',
      en: 'an arrow shows the next step. without arrows the shapes are only drawings on paper, and nobody knows the order.',
    },
    {
      az: 'düzbucaqlıdan və paraleloqramdan bir ox çıxır. rombdan isə iki ox çıxır və üstlərində `yes` (hə) və `no` (yox) yazılır. proqram hər dəfə onlardan yalnız biri ilə gedir.',
      en: 'one arrow leaves a rectangle or a parallelogram. two arrows leave a diamond, and they are marked `yes` and `no`. the program always takes only one of the two.',
    },
    {
      az: 'kodda `no` oxunun adı `else`-dir, yəni “əks halda”. şərtlərin özünü “control flow: şərtlər” dərsində ətraflı görəcəksən.',
      en: 'in code the `no` arrow is called `else`. the lesson “control flow: conditional statements” has much more about this.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri hansı oxla əssin?', en: 'which arrow will xəzri blow along?' },
  choices: [
    {
      label: same('`guests = 7`'),
      mood: 'happy',
      says: { az: 'yeddi! vıyyy, sola!', en: 'seven! whoosh, to the left!' },
      example: ran('int guests = 7;\nif (guests > 4)\n{\n    Console.WriteLine("big table");\n}\nelse\n{\n    Console.WriteLine("small table");\n}', 'big table'),
      meaning: {
        az: '7 4-dən böyükdür, cavab “hə”dir. proqram `yes` oxu ilə gedir. qırıq xətlə çəkilmiş yola heç girmir.',
        en: '7 is greater than 4, so the answer is yes. the program follows the `yes` arrow. it never enters the way with the dashes.',
      },
      Picture: SevenGuests,
    },
    {
      label: same('`guests = 2`'),
      mood: 'calm',
      says: { az: 'iki nəfər? onda sağa əsirəm.', en: 'only two? then i blow to the right.' },
      example: ran('int guests = 2;\nif (guests > 4)\n{\n    Console.WriteLine("big table");\n}\nelse\n{\n    Console.WriteLine("small table");\n}', 'small table'),
      meaning: {
        az: 'cavab “yox”dur, ona görə `no` oxu işləyir, kodda isə `else` hissəsi. sonra hər iki yol yenə bir yerdə, `end`-də görüşür.',
        en: 'the answer is no, so the program follows the `no` arrow, the `else` part of the code. later both ways meet again at `end`.',
      },
      Picture: TwoGuests,
    },
    {
      label: same('`guests = 4`'),
      mood: 'shocked',
      says: { az: 'düz dörd?! indi hara əsim?', en: 'exactly four?! so where do i blow now?' },
      example: ran('int guests = 4;\nif (guests > 4)\n{\n    Console.WriteLine("big table");\n}\nelse\n{\n    Console.WriteLine("small table");\n}', 'small table'),
      meaning: {
        az: '4 4-dən böyük deyil, bərabərdir. deməli cavab “yox”dur. rombda düz sərhəddə duran ədədi həmişə ayrıca yoxla, səhv ən çox orada olur.',
        en: '4 is not greater than 4, it is equal. so the answer is no. always check the number that is exactly at the limit of a diamond, because most mistakes are made there.',
      },
      Picture: FourGuests,
    },
  ],
}

const tracing: Part = {
  title: { az: 'barmaqla izləmək', en: 'tracing with your finger' },
  paragraphs: [
    {
      az: 'flowchart-ı kompütersiz də yoxlamaq olar: barmağını `start`-a qoy, oxlarla get və dəyişən hər dəfə dəyişəndə yeni dəyərini yaz. buna tracing deyilir, yazdığın cədvələ isə trace table.',
      en: 'you can test a flowchart without a computer: put your finger on `start`, follow the arrows, and write down the new value each time a variable changes. this is called tracing, and what you write is a trace table.',
    },
    {
      az: '`sugar = sugar + 1` belə oxunur: `sugar` içindəki ədədi götür, 1 əlavə et, cavabı yerinə qoy. cədvəldə axırıncı sətir indiki dəyərdir, yuxarıdakılar köhnədir.',
      en: 'read `sugar = sugar + 1` like this: take the number in `sugar`, add 1, put the answer back. the last row of the table is the value now, and the rows above it are old.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran izə düşdü. qənd neçədən başlasın?', en: 'kamran is on the trail. how many cubes at the start?' },
  choices: [
    {
      label: same('`sugar = 1`'),
      mood: 'smug',
      says: { az: 'bir idi, iki oldu. iz aydındır.', en: 'it was one, now it is two. a clear trail.' },
      example: ran('int sugar = 1;\nsugar = sugar + 1;\nif (sugar > 3)\n{\n    sugar = 3;\n}\nConsole.WriteLine(sugar);', '2'),
      meaning: {
        az: 'cədvəl: 1, 2. romb 2-ni yoxlayır: 3-dən böyük deyil. `no` oxu birbaşa çapa aparır, ekrana 2 çıxır.',
        en: 'the table says 1, 2. the diamond checks the 2: it is not greater than 3. the `no` arrow goes straight to the print, and 2 comes out.',
      },
      Picture: TraceOne,
    },
    {
      label: same('`sugar = 2`'),
      mood: 'calm',
      says: { az: 'üç! şübhəlidir, amma icazəlidir.', en: 'three! suspicious, but allowed.' },
      example: ran('int sugar = 2;\nsugar = sugar + 1;\nif (sugar > 3)\n{\n    sugar = 3;\n}\nConsole.WriteLine(sugar);', '3'),
      meaning: {
        az: 'cədvəl: 2, 3. 3 3-dən böyük deyil, ona görə yenə `no`. diqqət et: romb birinci dəyəri yox, artıq dəyişmiş dəyəri yoxlayır.',
        en: 'the table says 2, 3. 3 is not greater than 3, so it is `no` again. notice that the diamond checks the value after the change, not the first one.',
      },
      Picture: TraceTwo,
    },
    {
      label: same('`sugar = 3`'),
      mood: 'shocked',
      says: { az: 'dörd oldu! birini geri qoyun!', en: 'it is four! put one back!' },
      example: ran('int sugar = 3;\nsugar = sugar + 1;\nif (sugar > 3)\n{\n    sugar = 3;\n}\nConsole.WriteLine(sugar);', '3'),
      meaning: {
        az: 'cədvəl: 3, 4, 3. bu dəfə cavab “hə” çıxdı, `yes` oxu ilə gedib `sugar`-a 3 qoyuruq. ekranda yenə 3 var, amma yol başqa idi. bunu yalnız cədvəl göstərir.',
        en: 'the table says 3, 4, 3. this time the answer is yes, and the `yes` arrow leads to the box that puts 3 into `sugar`. the screen says 3 again, but the way was a different one. only the table shows that.',
      },
      Picture: TraceThree,
    },
  ],
}

const goingBack: Part = {
  title: { az: 'geri qayıdan ox', en: 'an arrow that goes back' },
  paragraphs: [
    {
      az: 'ox yuxarıdakı addıma da qayıda bilər. onda həmin addımlar yenidən işləyir. buna loop, yəni dövr deyilir.',
      en: 'an arrow can also go back to a step above it. then those steps run once more. this is called a loop.',
    },
    {
      az: 'loop-dan çıxmaq üçün yolda bir romb olmalıdır: nə vaxtsa cavab dəyişir və ox `end`-ə aparır. burada `>=` “böyükdür və ya bərabərdir” deməkdir.',
      en: 'to get out of a loop there has to be a diamond on the way: at some point the answer changes, and the arrow leads to `end`. `>=` means “greater than or equal to”.',
    },
    {
      az: 'aşağıda addımlar C# yox, pseudocode ilə, yəni sadə sözlərlə yazılıb. loop-un kodu “dövrlər” dərsindədir.',
      en: 'the steps below are not C# but pseudocode, plain words. the code for a loop comes in the lesson “loops”.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud qəndi nə vaxta qədər atsın?', en: 'how long may noxud go on adding sugar?' },
  choices: [
    {
      label: same('`sugar >= 3`'),
      mood: 'happy',
      says: { az: 'bir, iki, üç. çatdım!', en: 'one, two, three. made it!' },
      example: steps('sugar = 0\n1. sugar = sugar + 1\n2. sugar >= 3 ?\n   no:  go back to step 1\n   yes: end'),
      meaning: {
        az: 'cavab iki dəfə “yox” çıxdı və ox geri qaytardı. `sugar` 3 olanda cavab “hə” çıxdı və loop bitdi.',
        en: 'the answer was no two times, and the arrow went back. when `sugar` was 3, the answer was yes and the loop was over.',
      },
      Picture: StopAtThree,
    },
    {
      label: same('`sugar >= 1`'),
      mood: 'crying',
      says: { az: 'bircə dənə? bu ki heç nədir!', en: 'just one? that is nothing!' },
      example: steps('sugar = 0\n1. sugar = sugar + 1\n2. sugar >= 1 ?\n   no:  go back to step 1\n   yes: end'),
      meaning: {
        az: 'birinci yoxlamada cavab “hə” çıxır, geri qayıdan ox heç işləmir. addım 1 bir dəfə yerinə yetirildi.',
        en: 'the very first check says yes, so the arrow back is never used. step 1 ran once.',
      },
      Picture: StopAtOne,
    },
    {
      label: { az: 'romb yoxdur', en: 'no diamond' },
      mood: 'loving',
      says: { az: 'bu flowchart-ı çərçivəyə salaq!', en: 'let us frame this flowchart!' },
      example: steps('sugar = 0\n1. sugar = sugar + 1\n2. go back to step 1'),
      meaning: {
        az: 'heç kim “bəsdir?” soruşmur, ona görə `end`-ə aparan yol yoxdur. proqram dayanmır. belə loop-a infinite loop, yəni sonsuz dövr deyilir.',
        en: 'nobody asks “is it enough?”, so no way leads to `end`. the program never stops. this is called an infinite loop.',
      },
      Picture: NeverStop,
    },
  ],
}

const toCode: Part = {
  title: { az: 'flowchart-dan koda', en: 'from a flowchart to code' },
  paragraphs: [
    {
      az: 'məsələ: bir çay 2 manatdır, 10 və daha çox çay alana 3 manat endirim var. əvvəl şəkli çək, sonra oxlarla gedib hər formanı koda çevir.',
      en: 'the problem: a glass of tea costs 2 manat, and whoever takes 10 or more gets 3 manat off. draw it first, then follow the arrows and turn every shape into code.',
    },
    {
      az: 'düzbucaqlı bir sətir olur, output paraleloqramı `Console.WriteLine`, romb isə `if`. `yes` yolunda nə varsa, `{ }` içinə düşür. yolların görüşdüyü yerdən sonrakı addım isə `{ }`-dən kənarda qalır.',
      en: 'a rectangle becomes one line, the output parallelogram becomes `Console.WriteLine`, and the diamond becomes an `if`. whatever is on the `yes` way goes between `{ }`. the step after the two ways meet stays outside the `{ }`.',
    },
    {
      az: '`no` yolunda heç bir addım yoxdursa, `else` yazmağa ehtiyac yoxdur.',
      en: 'when the `no` way has no steps, you do not need an `else`.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz hansı hesabı yazsın?', en: 'which bill should nərgiz write?' },
  choices: [
    {
      label: same('`teas = 12`'),
      mood: 'happy',
      says: { az: 'on iki stəkan! endirim sizindir.', en: 'twelve glasses! the discount is yours.' },
      example: ran('int teas = 12;\nint total = teas * 2;\nif (teas >= 10)\n{\n    total = total - 3;\n}\nConsole.WriteLine(total);', '21'),
      meaning: {
        az: '`12 * 2` 24 verir. romb “hə” deyir, `{ }` içindəki sətir 3 çıxır: 21. sonra çap olunur.',
        en: '`12 * 2` is 24. the diamond says yes, and the line between `{ }` takes 3 away: 21. then it is printed.',
      },
      Picture: TwelveGlasses,
    },
    {
      label: same('`teas = 5`'),
      mood: 'calm',
      says: { az: 'beş stəkan, on manat. endirimsiz.', en: 'five glasses, ten manat. no discount.' },
      example: ran('int teas = 5;\nint total = teas * 2;\nif (teas >= 10)\n{\n    total = total - 3;\n}\nConsole.WriteLine(total);', '10'),
      meaning: {
        az: 'romb “yox” deyir və `{ }` içi atlanır. çap `{ }`-dən kənardadır, ona görə hər iki halda işləyir.',
        en: 'the diamond says no, and everything between `{ }` is skipped. the print stands outside the `{ }`, so it runs in both cases.',
      },
      Picture: FiveGlasses,
    },
    {
      label: { az: 'çap rombdan qabaqdadır', en: 'print before the diamond' },
      mood: 'shocked',
      says: { az: 'müştəri çeki aldı, endirim isə qaldı!', en: 'they got the bill without the discount!' },
      example: ran('int teas = 12;\nint total = teas * 2;\nConsole.WriteLine(total);\nif (teas >= 10)\n{\n    total = total - 3;\n}', '24'),
      meaning: {
        az: 'bircə formanın yeri dəyişdi. endirim hesablanır, amma 24 artıq çap olunub. bunu şəkildə görmək kodda görməkdən rahatdır.',
        en: 'only one shape moved. the discount is still worked out, but 24 was already printed. it is easier to notice this in the drawing than in the code.',
      },
      Picture: PrintedTooEarly,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'shape-of-step', idea: 'shapes',
    question: { az: '`price = cakes * 5` addımı hansı formada yazılır?', en: 'which shape does the step `price = cakes * 5` get?' },
    options: [
      { az: 'düzbucaqlıda', en: 'a rectangle' },
      { az: 'rombda', en: 'a diamond' },
      { az: 'paraleloqramda', en: 'a parallelogram' },
      { az: 'ovalda', en: 'an oval' },
    ],
    explanation: {
      az: 'burada hesablama gedir, bu isə process-dir. romb sual üçündür, paraleloqram input və output üçün, oval başlanğıc və son üçün.',
      en: 'this is a calculation, a process. a diamond is for questions, a parallelogram for input and output, and an oval for the start and the end.',
    },
  },
  {
    kind: 'output', id: 'no-way', idea: 'decision',
    example: ran('int plates = 3;\nif (plates > 5)\n{\n    Console.WriteLine("wash");\n}\nelse\n{\n    Console.WriteLine("rest");\n}', 'rest'),
    explanation: {
      az: '3 5-dən böyük deyil. proqram `no` oxu ilə, yəni `else` ilə gedir. iki yoldan yalnız biri işləyir.',
      en: '3 is not greater than 5. the program follows the `no` arrow, which is the `else`. only one of the two ways runs.',
    },
  },
  {
    kind: 'choice', id: 'two-exits', idea: 'decision',
    question: { az: 'rombdan neçə ox çıxır və niyə?', en: 'how many arrows leave a diamond, and why?' },
    options: [
      { az: 'iki: “hə” üçün və “yox” üçün', en: 'two: one for yes and one for no' },
      { az: 'bir: həmişə növbəti addıma aparır', en: 'one: it always leads to the next step' },
      { az: 'iki: proqram hər ikisi ilə gedir', en: 'two: the program goes along both' },
      { az: 'dörd: rombun hər küncündən biri', en: 'four: one from every corner' },
    ],
    explanation: {
      az: 'sualın iki cavabı var, hər cavabın da öz yolu. amma bir dəfəyə yalnız bir yolla gedilir.',
      en: 'the question has two answers, and each has its own way. but the program takes only one of them at a time.',
    },
  },
  {
    kind: 'output', id: 'trace-double', idea: 'trace',
    example: ran('int tea = 4;\ntea = tea * 2;\nif (tea > 6)\n{\n    tea = tea - 1;\n}\nConsole.WriteLine(tea);', '7'),
    explanation: {
      az: 'trace table: 4, 8, 7. romb 4-ü yox, artıq dəyişmiş 8-i yoxlayır, cavab “hə” olur və 1 çıxılır.',
      en: 'the trace table: 4, 8, 7. the diamond checks the 8, not the 4. the answer is yes, and 1 is taken away.',
    },
  },
  {
    kind: 'output', id: 'at-the-limit', idea: 'decision',
    example: ran('int cups = 3;\nint price = cups * 4;\nif (cups > 3)\n{\n    price = price - 2;\n}\nConsole.WriteLine(price);', '12'),
    explanation: {
      az: '3 3-dən böyük deyil, deməli `no` yolu: 2 çıxılmır. çap `{ }`-dən kənardadır, ona görə 12 çıxır.',
      en: '3 is not greater than 3, so it is the `no` way: the 2 is not taken away. the print is outside the `{ }`, so 12 comes out.',
    },
  },
  {
    kind: 'choice', id: 'loop-result', idea: 'loop',
    question: { az: 'son addımda `sugar` neçə olur?', en: 'how much is `sugar` at the end?' },
    example: steps('sugar = 0\n1. sugar = sugar + 2\n2. sugar >= 5 ?\n   no:  go back to step 1\n   yes: end'),
    options: [same('6'), same('5'), same('4'), same('2')],
    explanation: {
      az: 'trace table: 0, 2, 4, 6. 4 olanda cavab hələ “yox”dur, ona görə bir də 2 əlavə olunur. 5-in özünə heç vaxt düşmürük, 6 isə 5-dən böyükdür.',
      en: 'the trace table: 0, 2, 4, 6. at 4 the answer is still no, so 2 more are added. we never land on 5 itself, and 6 is greater than 5.',
    },
  },
  {
    kind: 'choice', id: 'missing-end', idea: 'loop',
    question: {
      az: 'flowchart-da son ox həmişə birinci addıma qayıdır, romb isə yoxdur. nə baş verəcək?',
      en: 'the last arrow of a flowchart always goes back to the first step, and there is no diamond. what will happen?',
    },
    options: [
      { az: 'proqram heç vaxt `end`-ə çatmayacaq', en: 'the program will never get to `end`' },
      { az: 'addımlar iki dəfə işləyib dayanacaq', en: 'the steps will run twice and then stop' },
      { az: 'proqram heç başlamayacaq', en: 'the program will not even start' },
      { az: 'proqram dayanmaq vaxtını özü seçəcək', en: 'the program will choose when to stop' },
    ],
    explanation: {
      az: 'bu infinite loop-dur. çıxış üçün sual, yəni romb lazımdır.',
      en: 'this is an infinite loop. the way out needs a question, so a diamond.',
    },
  },
  {
    kind: 'choice', id: 'where-in-code', idea: 'to-code',
    question: {
      az: 'romb: `age > 6`. `yes` oxu “buy a ticket” çapına aparır. sonra iki yol birləşir və “sit down” çap olunur. “sit down” kodda harada durur?',
      en: 'a diamond says `age > 6`. its `yes` arrow leads to printing “buy a ticket”. then both ways meet, and “sit down” is printed. where does “sit down” go in the code?',
    },
    options: [
      { az: '`if`-in `{ }` hissəsindən sonra', en: 'after the `{ }` of the `if`' },
      { az: '`if`-in `{ }` hissəsinin içində', en: 'inside the `{ }` of the `if`' },
      { az: '`else`-in `{ }` hissəsinin içində', en: 'inside the `{ }` of an `else`' },
      { az: '`if` sətrindən əvvəl', en: 'before the line with the `if`' },
    ],
    explanation: {
      az: 'yollar birləşəndən sonrakı addım hamı üçündür, ona görə `{ }`-dən kənarda və ondan sonra yazılır.',
      en: 'the step after the ways meet is for everybody, so it stands outside the `{ }` and after them.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-why', idea: 'shapes',
    question: { az: 'kod yazmazdan əvvəl flowchart niyə çəkilir?', en: 'why draw a flowchart before writing code?' },
    options: [
      { az: 'addımları və yolları kod yazmadan görüb yoxlamaq üçün', en: 'to see and check the steps and the ways without code' },
      { az: 'C# flowchart olmayan proqramı işə salmadığı üçün', en: 'because C# does not run a program without a flowchart' },
      { az: 'flowchart kodu özü yazdığı və səhvləri düzəltdiyi üçün', en: 'because a flowchart writes the code and fixes mistakes' },
    ],
    explanation: {
      az: 'flowchart insan üçündür. səhv ox kağızda bir dəqiqəyə düzəlir, kodda isə onu hələ tapmaq lazımdır.',
      en: 'a flowchart is for people. a wrong arrow is fixed on paper in a minute, and in code you have to find it first.',
    },
  },
  {
    kind: 'choice', id: 'k-process-decision', idea: 'shapes',
    question: { az: 'process ilə decision arasında fərq nədir?', en: 'what is the difference between a process and a decision?' },
    options: [
      { az: 'process iş görür, bir oxu var. decision soruşur, iki oxu var', en: 'a process does work, with one arrow out. a decision asks, with two' },
      { az: 'process soruşur, iki oxu var. decision iş görür, bir oxu var', en: 'a process asks, with two arrows out. a decision does work, with one' },
      { az: 'process başlanğıcdadır, decision isə həmişə sonda durur', en: 'a process is at the start, and a decision is always at the end' },
    ],
    explanation: { az: 'process düzbucaqlıdır, decision isə romb.', en: 'a process is a rectangle, and a decision is a diamond.' },
  },
  {
    kind: 'choice', id: 'k-trace', idea: 'trace',
    question: { az: 'trace table nəyi göstərir?', en: 'what does a trace table show?' },
    options: [
      { az: 'dəyişənlərin addım-addım aldığı dəyərləri', en: 'the values of the variables, step by step' },
      { az: 'flowchart-dakı bütün formaların siyahısını', en: 'a list of the shapes in the flowchart' },
      { az: 'yalnız ekrana çıxan son cavabı', en: 'only the last answer on the screen' },
    ],
    explanation: {
      az: 'son cavab düz olsa da, yol səhv ola bilər. cədvəl isə yolu göstərir.',
      en: 'the last answer can be right even when the way was wrong. the table shows the way.',
    },
  },
  {
    kind: 'choice', id: 'k-if-else', idea: 'to-code',
    question: { az: 'romb və onun iki oxu C# kodunda nəyə çevrilir?', en: 'what do a diamond and its two arrows become in C#?' },
    options: [
      { az: 'romb `if` olur, `no` yolu `else`', en: 'the diamond is an `if`, the `no` way is the `else`' },
      { az: 'romb `else` olur, `no` yolu `if`', en: 'the diamond is an `else`, the `no` way is the `if`' },
      { az: 'hər ox ayrıca `Console.WriteLine` olur', en: 'every arrow is a `Console.WriteLine`' },
    ],
    explanation: {
      az: '`yes` yolu `if`-in `{ }` hissəsidir. `no` yolunda addım yoxdursa, `else` yazılmır.',
      en: 'the `yes` way is the part between the `{ }` of the `if`. when the `no` way has no steps, there is no `else`.',
    },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'flowchart alqoritmin şəklidir: formalar addımların nə etdiyini, oxlar isə hansı sıra ilə getdiyini göstərir.',
    en: 'a flowchart is a picture of an algorithm: the shapes show what the steps do, and the arrows show the order they go in.',
  },
  opening,
  parts: [shapes, arrows, tracing, goingBack, toCode],
  mistakes: [
    {
      title: { az: 'rombda `no` oxunu unutmaq', en: 'a diamond without a `no` arrow' },
      wrong: steps('guests > 4 ?\n   yes: big table'),
      right: steps('guests > 4 ?\n   yes: big table\n   no:  small table'),
      why: {
        az: '2 qonaq gəlsə, birinci şəkildə barmağın rombda ilişib qalır: getməyə yer yoxdur. “yox” cavabında heç nə etmək lazım deyilsə belə, oxu çək və növbəti addıma apar.',
        en: 'with 2 guests your finger gets stuck in the first drawing: there is nowhere to go. even when nothing has to happen for “no”, draw the arrow and lead it to the next step.',
      },
    },
    {
      title: { az: '`no` yolundakı addımı hamının yoluna qoymaq', en: 'putting a step of the `no` way where everybody passes' },
      wrong: {
        language: 'csharp',
        code: 'int guests = 7;\nif (guests > 4)\n{\n    Console.WriteLine("big table");\n}\nConsole.WriteLine("small table");',
        prints: 'big table\nsmall table',
      },
      right: {
        language: 'csharp',
        code: 'int guests = 7;\nif (guests > 4)\n{\n    Console.WriteLine("big table");\n}\nelse\n{\n    Console.WriteLine("small table");\n}',
        prints: 'big table',
      },
      why: {
        az: '`{ }`-dən sonrakı sətir yolların birləşdiyi yerdən sonradır, ona görə həmişə işləyir. yalnız “yox” üçün olan addım `else` içində durmalıdır.',
        en: 'a line after the `{ }` comes after the ways have met, so it always runs. a step that is only for “no” belongs inside the `else`.',
      },
    },
    {
      title: { az: 'hesablamadan əvvəl çap etmək', en: 'printing before calculating' },
      wrong: {
        language: 'csharp',
        code: 'int guests = 4;\nConsole.WriteLine(cubes);\nint cubes = guests * 2;',
        prints: "error CS0841: Cannot use local variable 'cubes' before it is declared",
      },
      right: { language: 'csharp', code: 'int guests = 4;\nint cubes = guests * 2;\nConsole.WriteLine(cubes);', prints: '8' },
      why: {
        az: 'oxlar üzrə get: çapa çatanda `cubes` hələ yaranmayıb. C# da elə bunu deyir. çap paraleloqramı düzbucaqlıdan sonra gəlməlidir.',
        en: 'follow the arrows: when you get to the print, there is no `cubes` yet. C# says exactly that. the parallelogram that prints has to come after the rectangle.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'oval: start və end. paraleloqram: input və output', en: 'oval: start and end. parallelogram: input and output' },
      { az: 'düzbucaqlı: hesablama (process). romb: sual (decision)', en: 'rectangle: calculation (process). diamond: question (decision)' },
      { az: 'rombdan iki ox çıxır, `yes` və `no`. proqram yalnız biri ilə gedir', en: 'two arrows leave a diamond, `yes` and `no`. the program takes only one' },
      { az: 'yoxlamaq üçün oxlarla get və hər yeni dəyəri trace table-a yaz', en: 'to test it, follow the arrows and write every new value into a trace table' },
      { az: 'geri qayıdan ox loop-dur, çıxmaq üçün romb lazımdır', en: 'an arrow that goes back is a loop, and it needs a diamond to get out' },
      { az: 'kodda romb `if` olur, `yes` yolu `{ }` içinə düşür, `no` yolu `else` olur', en: 'in code a diamond is an `if`, the `yes` way goes between `{ }`, and the `no` way is the `else`' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: 'xəzri flowchart-ı dağıtdı. hər parçanı öz formasına qaytar.', en: 'xəzri blew the flowchart apart. put every piece back into its shape.' },
    pairs: [
      [{ az: '`tea > 10`', en: '`tea > 10`' }, { az: 'romb', en: 'diamond' }],
      [{ az: '`price = tea * 2`', en: '`price = tea * 2`' }, { az: 'düzbucaqlı', en: 'rectangle' }],
      [{ az: '`price`-ı ekrana çıxar', en: 'print `price`' }, { az: 'paraleloqram', en: 'parallelogram' }],
      [{ az: 'alqoritm burada bitir', en: 'the algorithm ends here' }, { az: 'oval', en: 'oval' }],
      [{ az: 'indi bu addımdan o birinə keç', en: 'now go from this step to that one' }, { az: 'ox', en: 'arrow' }],
    ],
  },
  quiz,
  kamran,
  links: [{ title: 'Wikipedia: Flowchart', url: 'https://en.wikipedia.org/wiki/Flowchart' }],
}
