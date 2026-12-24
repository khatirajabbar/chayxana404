import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  CountDown, EmptiedEveryTime, JumpsOverZero, NoneDirty, NothingChanges, OneDirty, OneToThree, OneToTwo,
  OpeningProps, PrintedAfter, PrintedInside, Stairs, StopsInTime, TenTables, ThreeDirty, TwoTables, ZeroToTwo,
} from './pictures'

// Code with a loop. The engine can't run it, so the output comes from a real run with dotnet.
const ran = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Code that never ends, so nobody can run it to the end and copy what it prints.
const endless = (code: string): Example => ({ language: 'csharp', code })

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// noxud needs three things: the step, the rule for going on, and the end. He gets them one by one.
const opening: Scene = {
  cast: { left: 'noxud', behind: 'lale', right: 'nergiz' },
  Props: OpeningProps,
  shots: [
    {
      seconds: 1.8, speaker: 'lale', moods: { lale: 'calm', noxud: 'happy' },
      text: { az: 'noxud, stəkanı yu.', en: 'noxud, wash the glass.' },
    },
    {
      seconds: 1.8, speaker: 'noxud', moods: { noxud: 'smug', lale: 'calm' },
      text: { az: 'birini yudum. gedim?', en: 'washed one. can i go?' },
    },
    {
      seconds: 2.4, speaker: 'lale', moods: { lale: 'furious', noxud: 'shocked', nergiz: 'smug' },
      text: { az: 'yu, dayanma!', en: 'keep washing, do not stop!' },
    },
    { seconds: 1.4, moods: { noxud: 'happy', lale: 'happy', nergiz: 'happy' } },
    {
      seconds: 2.6, speaker: 'noxud', moods: { noxud: 'loving', lale: 'shocked', nergiz: 'shocked' },
      text: { az: 'təmizləri də yuyuram! dayan demədilər!', en: 'now the clean ones! nobody said stop!' },
    },
  ],
}

const washing = (dirty: number, prints: string) =>
  ran(`int dirty = ${dirty};\nwhile (dirty > 0)\n{\n    Console.WriteLine(dirty);\n    dirty = dirty - 1;\n}\nConsole.WriteLine("clean");`, prints)

const whileLoop: Part = {
  title: { az: '`while`: nə qədər ki', en: '`while`: as long as' },
  paragraphs: [
    {
      az: 'eyni addımları dəfələrlə yazmaq əvəzinə onları bir dəfə yazıb təkrar etdiririk. buna loop, yəni dövr deyilir. hər təkrarın adı iteration-dur.',
      en: 'instead of writing the same steps many times, we write them once and let them repeat. this is called a loop. every repetition is called an iteration.',
    },
    {
      az: '`while` “nə qədər ki” deməkdir. C# mötərizədəki şərti yoxlayır: `true`-dursa, `{ }` içindəki bloku işlədir və yenə şərtə qayıdır. `false`-dursa, blokdan sonrakı sətrə keçir.',
      en: 'C# checks the condition between the parentheses. when it is `true`, it runs the block between `{ }` and goes back to the condition. when it is `false`, it moves on to the line after the block.',
    },
    {
      az: '`int dirty = 3;` tam ədəd üçün `dirty` adlı yer açıb ora 3 qoyur. `Console.WriteLine(...);` ekrana yazır. `dirty = dirty - 1;` köhnə dəyərdən 1 çıxıb yerinə qoyur. `;` addımın sonudur.',
      en: '`int dirty = 3;` makes a place called `dirty` for a whole number and puts 3 into it. `Console.WriteLine(...);` prints. `dirty = dirty - 1;` takes 1 from the old value and puts the answer back. the `;` ends a step.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'neçə çirkli stəkan var?', en: 'how many glasses are dirty?' },
  choices: [
    {
      label: same('`dirty = 3`'),
      mood: 'happy',
      says: { az: 'üç, iki, bir... hamısı təmiz!', en: 'three, two, one... all clean!' },
      example: washing(3, '3\n2\n1\nclean'),
      meaning: {
        az: 'blok 3 dəfə işlədi. şərt isə 4 dəfə yoxlandı: axırıncı dəfə `0 > 0` `false` verdi və loop bitdi.',
        en: 'the block ran 3 times. but the condition was checked 4 times: the last time `0 > 0` was `false`, and the loop was over.',
      },
      Picture: ThreeDirty,
    },
    {
      label: same('`dirty = 1`'),
      mood: 'smug',
      says: { az: 'birini yudum, işim bitdi.', en: 'washed one, and i am done.' },
      example: washing(1, '1\nclean'),
      meaning: {
        az: 'bir iteration. `if`-dən fərqi budur: `while` blokdan sonra geri qayıdıb şərti bir də yoxlayır.',
        en: 'one iteration. this is the difference from an `if`: after the block, `while` goes back and checks the condition again.',
      },
      Picture: OneDirty,
    },
    {
      label: same('`dirty = 0`'),
      mood: 'asleep',
      says: { az: 'xrrr...', en: 'zzz...' },
      example: washing(0, 'clean'),
      meaning: {
        az: 'şərt elə birinci yoxlamada `false` oldu. blok heç işləmədi: loop sıfır dəfə də dönə bilər, bu səhv deyil.',
        en: 'the condition was `false` at the very first check. the block never ran: a loop may go round zero times, and that is not an error.',
      },
      Picture: NoneDirty,
    },
  ],
}

const counting = (head: string, prints: string) => ran(`for (${head})\n{\n    Console.WriteLine(i);\n}`, prints)

const forLoop: Part = {
  title: { az: '`for`: sayı bilinəndə', en: '`for`: when you know how many' },
  paragraphs: [
    {
      az: 'neçə dəfə təkrar edəcəyini bilirsənsə, `for` rahatdır. sayğacın üç işi bir sətirdədir: haradan başlayır, nə vaxta qədər gedir, hər dövrədən sonra necə dəyişir.',
      en: 'when you know how many times to repeat, `for` is handy. it has three jobs in one line: where the counter starts, how long to go on, and how the counter changes after every round.',
    },
    {
      az: '`for (int i = 1; i <= 3; i++)` belə oxunur: `i` 1-dən başlasın, `i <= 3` nə qədər ki `true`-dur, bloku işlət, hər blokdan sonra `i`-ni 1 artır. `i++` elə `i = i + 1` deməkdir, `<=` isə “kiçik və ya bərabər”.',
      en: 'read `for (int i = 1; i <= 3; i++)` like this: start `i` at 1, run the block as long as `i <= 3` is `true`, and add 1 to `i` after every block. `i++` means `i = i + 1`, and `<=` means “less than or equal to”.',
    },
    {
      az: 'sayını əvvəlcədən bilmirsənsə, `while` götür: “stəkanlar təmizlənənə qədər”.',
      en: 'when you do not know the number in advance, take `while`: “until the glasses are clean”.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo necə saysın?', en: 'how should samo count?' },
  choices: [
    {
      label: same('`i = 1; i <= 3`'),
      mood: 'calm',
      says: { az: 'bir çay, iki çay, üç çay.', en: 'one tea, two teas, three teas.' },
      example: counting('int i = 1; i <= 3; i++', '1\n2\n3'),
      meaning: {
        az: '3 dəfə. `i` 4 olanda `4 <= 3` `false` verir və blok daha işləmir.',
        en: '3 times. when `i` is 4, `4 <= 3` is `false`, and the block does not run anymore.',
      },
      Picture: OneToThree,
    },
    {
      label: same('`i = 1; i < 3`'),
      mood: 'shocked',
      says: { az: 'üçüncü çay hanı? birini az süzmüşəm!', en: 'where is the third one? i am one short!' },
      example: counting('int i = 1; i < 3; i++', '1\n2'),
      meaning: {
        az: 'bir işarə, bir çay az. `3 < 3` `false`-dur. bu səhvin adı da var: off-by-one, yəni bir dənə az, ya da bir dənə çox.',
        en: 'one sign, one tea less. `3 < 3` is `false`. this mistake has a name: off-by-one, one too few or one too many.',
      },
      Picture: OneToTwo,
    },
    {
      label: same('`i = 0; i < 3`'),
      mood: 'smug',
      says: { az: 'sıfırdan sayıram, yenə üç çay olur.', en: 'i count from zero and still pour three.' },
      example: counting('int i = 0; i < 3; i++', '0\n1\n2'),
      meaning: {
        az: 'yenə 3 dəfə: 0, 1, 2. proqramçılar adətən belə yazır, çünki `i < 3` içindəki 3 birbaşa təkrarların sayıdır. array-lərdə bu çox işinə yarayacaq.',
        en: '3 times again: 0, 1, 2. programmers usually write it this way, because the 3 in `i < 3` is exactly the number of rounds. it will help you a lot with arrays.',
      },
      Picture: ZeroToTwo,
    },
    {
      label: same('`i = 3; i > 0; i--`'),
      mood: 'happy',
      says: { az: 'üç, iki, bir... qaynadı!', en: 'three, two, one... it boils!' },
      example: counting('int i = 3; i > 0; i--', '3\n2\n1'),
      meaning: {
        az: '`i--` hər dəfə 1 azaldır. şərt də dəyişib: indi aşağı gedirik, ona görə `i > 0` yoxlanır.',
        en: '`i--` takes away 1 every time. the condition changed too: we are going down now, so it checks `i > 0`.',
      },
      Picture: CountDown,
    },
  ],
}

const collecting: Part = {
  title: { az: 'cavabı yığmaq', en: 'collecting an answer' },
  paragraphs: [
    {
      az: 'loop çox vaxt bir cavab yığır: cəm, say, ən böyük ədəd. bunun üçün loop-dan əvvəl bir dəyişən açırsan və hər iteration-da onu yeniləyirsən.',
      en: 'a loop often collects one answer: a sum, a count, the biggest number. for that you make a variable before the loop and update it in every iteration.',
    },
    {
      az: 'üç yerə fikir ver: başlanğıc loop-dan əvvəl (`total = 0`), əlavə etmək içəridə, cavabı çap etmək isə çox vaxt sonra.',
      en: 'watch the three places: the start stands before the loop (`total = 0`), the adding inside, and the printing usually after it.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz 1-dən 4-ə qədər toplayır. nəyi dəyişək?', en: 'nərgiz adds up 1 to 4. what should we change?' },
  choices: [
    {
      label: { az: 'sonda çap et', en: 'print at the end' },
      mood: 'happy',
      says: { az: 'on! bir rəqəm, bir çek.', en: 'ten! one number, one bill.' },
      example: ran('int total = 0;\nfor (int i = 1; i <= 4; i++)\n{\n    total = total + i;\n}\nConsole.WriteLine(total);', '10'),
      meaning: {
        az: '`total` addım-addım böyüdü: 1, 3, 6, 10. çap `{ }`-dən kənardadır, ona görə yalnız son cavab göründü.',
        en: '`total` grew step by step: 1, 3, 6, 10. the print stands outside the `{ }`, so only the last answer shows.',
      },
      Picture: PrintedAfter,
    },
    {
      label: { az: 'içəridə çap et', en: 'print inside' },
      mood: 'shocked',
      says: { az: 'dörd çek çıxdı! hansını verim?', en: 'four bills came out! which one is it?' },
      example: ran('int total = 0;\nfor (int i = 1; i <= 4; i++)\n{\n    total = total + i;\n    Console.WriteLine(total);\n}', '1\n3\n6\n10'),
      meaning: {
        az: '`{ }` içində nə varsa, hər iteration-da təkrar olunur. çap da 4 dəfə oldu və aralıq cavablar göründü.',
        en: 'whatever stands between `{ }` is repeated in every iteration. it printed 4 times and showed the answers on the way.',
      },
      Picture: PrintedInside,
    },
    {
      label: { az: '`total = 0` içəridə', en: '`total = 0` inside' },
      mood: 'crying',
      says: { az: 'hər dəfə hesabı sıfırdan başlayıram...', en: 'i start from zero every single time...' },
      example: ran('int total = 0;\nfor (int i = 1; i <= 4; i++)\n{\n    total = 0;\n    total = total + i;\n}\nConsole.WriteLine(total);', '4'),
      meaning: {
        az: 'hər iteration köhnə cəmi silir. axırda yalnız sonuncu `i`, yəni 4 qalır. başlanğıc dəyər loop-dan əvvəl bir dəfə verilir.',
        en: 'every iteration wipes out the old sum. only the last `i` is left at the end, the 4. the start value is set once, before the loop.',
      },
      Picture: EmptiedEveryTime,
    },
  ],
}

const ending: Part = {
  title: { az: 'loop nə vaxt bitir', en: 'when a loop ends' },
  paragraphs: [
    {
      az: 'blokun içində nəsə dəyişməlidir ki, şərt nə vaxtsa `false` olsun. olmasa, loop heç vaxt bitmir. buna infinite loop, yəni sonsuz dövr deyilir.',
      en: 'something in the block has to change, so that the condition becomes `false` at some point. if not, the loop never ends. this is called an infinite loop.',
    },
    {
      az: 'C# bunu səhv saymır: proqram işləyir, işləyir və donmuş kimi görünür. terminalda onu Ctrl + C dayandırır.',
      en: 'C# does not call this an error: the program runs and runs, and looks frozen. in the terminal you stop it with Ctrl + C.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran bu loop-un niyə bitmədiyini araşdırır.', en: 'kamran wants to know why this loop never ends.' },
  choices: [
    {
      label: { az: 'heç nə dəyişmir', en: 'nothing changes' },
      mood: 'shocked',
      says: { az: 'beş, beş, beş... şahid təkrarlayır!', en: 'five, five, five... the witness is stuck!' },
      example: endless('int sugar = 5;\nwhile (sugar > 0)\n{\n    Console.WriteLine(sugar);\n}'),
      meaning: {
        az: 'blokda `sugar`-ı dəyişən sətir yoxdur, şərt həmişə `true` qalır. ekran 5-lərlə dolur və dayanmır.',
        en: 'no line in the block changes `sugar`, so the condition stays `true`. the screen fills up with 5s and does not stop.',
      },
      Picture: NothingChanges,
    },
    {
      label: same('`sugar != 0`'),
      mood: 'furious',
      says: { az: 'sıfırın üstündən tullanıb qaçdı!', en: 'it jumped over the zero and got away!' },
      example: endless('int sugar = 5;\nwhile (sugar != 0)\n{\n    Console.WriteLine(sugar);\n    sugar = sugar - 2;\n}'),
      meaning: {
        az: '`!=` “bərabər deyil” deməkdir. `sugar` dəyişir, amma 5, 3, 1, -1 gedir və düz 0-a heç vaxt düşmür. şərt yenə həmişə `true`-dur.',
        en: '`!=` means “not equal to”. `sugar` does change, but it goes 5, 3, 1, -1 and never lands exactly on 0. so the condition is `true` forever again.',
      },
      Picture: JumpsOverZero,
    },
    {
      label: same('`sugar > 0`'),
      mood: 'smug',
      says: { az: 'bu dəfə hər iki yolu bağladım.', en: 'this time i blocked every way out.' },
      example: ran('int sugar = 5;\nwhile (sugar > 0)\n{\n    Console.WriteLine(sugar);\n    sugar = sugar - 2;\n}\nConsole.WriteLine("stop");', '5\n3\n1\nstop'),
      meaning: {
        az: '-1 də `sugar > 0` şərtini pozur, ona görə loop bitir. düz bir ədədi gözləməkdənsə, `>` və ya `<` ilə sərhəd qoymaq etibarlıdır.',
        en: '-1 also breaks `sugar > 0`, so the loop ends. a limit with `>` or `<` is safer than waiting for one exact number.',
      },
      Picture: StopsInTime,
    },
  ],
}

const nested: Part = {
  title: { az: 'loop-un içində loop', en: 'a loop inside a loop' },
  paragraphs: [
    {
      az: 'blokun içində başqa bir loop da ola bilər. buna nested loop deyilir. çöldəki loop bir dəfə dönür, içəridəki isə bu vaxt əvvəldən axıra qədər işləyir.',
      en: 'a block can have another loop inside. this is called a nested loop. while the outer loop goes round once, the inner one runs from its start to its end.',
    },
    {
      az: 'saat əqrəbləri kimi: böyük əqrəb tam dövrə vurur, kiçik əqrəb bir rəqəm irəliləyir. burada çöldə masalar, içəridə həmin masanın çaylarıdır. `21` 2-ci masanın 1-ci çayı deməkdir.',
      en: 'like the hands of a clock: the long hand goes all the way round, and the short one moves by one number. here the outer loop is for the tables, and the inner one for the teas of that table. `21` means table 2, tea 1.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə çayları masalara necə paylasın?', en: 'how should lalə bring the teas to the tables?' },
  choices: [
    {
      label: { az: '2 masa, hərəsinə 3 çay', en: '2 tables, 3 teas each' },
      mood: 'happy',
      says: { az: 'birinci masa bitdi, keçdim ikinciyə.', en: 'table one is done, on to table two.' },
      example: ran('for (int table = 1; table <= 2; table++)\n{\n    for (int tea = 1; tea <= 3; tea++)\n    {\n        Console.WriteLine(table * 10 + tea);\n    }\n}', '11\n12\n13\n21\n22\n23'),
      meaning: {
        az: '`table` 1 ikən `tea` 1, 2, 3 olur. sonra `table` 2 olur və `tea` yenə 1-dən başlayır. cəmi `2 * 3`, yəni 6 dəfə.',
        en: 'while `table` is 1, `tea` goes 1, 2, 3. then `table` becomes 2, and `tea` starts at 1 again. that is `2 * 3`, so 6 times.',
      },
      Picture: TwoTables,
    },
    {
      label: { az: '10 masa, hərəsinə 3 çay', en: '10 tables, 3 teas each' },
      mood: 'shocked',
      says: { az: 'otuz çay?! ayaqlarım ağrıyır!', en: 'thirty teas?! my poor feet!' },
      example: ran('int teas = 0;\nfor (int table = 1; table <= 10; table++)\n{\n    for (int tea = 1; tea <= 3; tea++)\n    {\n        teas = teas + 1;\n    }\n}\nConsole.WriteLine(teas);', '30'),
      meaning: {
        az: 'iç-içə loop-larda addımların sayı vurulur: `10 * 3`. 1000 masa və 1000 çay olsa, bir milyon addım olardı. ona görə nested loop böyük input-da yavaşlayır.',
        en: 'in nested loops the steps multiply: `10 * 3`. with 1000 tables and 1000 teas it would be a million steps. so nested loops get slow when the input is big.',
      },
      Picture: TenTables,
    },
    {
      label: same('`tea <= table`'),
      mood: 'smug',
      says: { az: 'hər masaya öz nömrəsi qədər çay!', en: 'every table gets as many as its number!' },
      example: ran('for (int table = 1; table <= 3; table++)\n{\n    for (int tea = 1; tea <= table; tea++)\n    {\n        Console.WriteLine(table * 10 + tea);\n    }\n}', '11\n21\n22\n31\n32\n33'),
      meaning: {
        az: 'içəridəki loop-un sonu çöldəkinin sayğacından asılıdır. 1, 2, 3 dəfə, cəmi 6. imtahanda pilləkən kimi şəkillər çap edən kodlar belə qurulur.',
        en: 'the end of the inner loop depends on the counter of the outer one. 1, 2 and 3 times, 6 in total. code that prints stairs in an exam is built like this.',
      },
      Picture: Stairs,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'while-steps', idea: 'while',
    example: ran('int cakes = 7;\nwhile (cakes > 2)\n{\n    cakes = cakes - 2;\n}\nConsole.WriteLine(cakes);', '1'),
    explanation: {
      az: '7, 5, 3, 1. 3 hələ 2-dən böyükdür, ona görə bir dəfə də çıxılır. 1-də şərt `false` olur.',
      en: '7, 5, 3, 1. the 3 is still greater than 2, so 2 is taken away once more. at 1 the condition is `false`.',
    },
  },
  {
    kind: 'output', id: 'for-values', idea: 'for',
    example: ran('for (int i = 2; i < 5; i++)\n{\n    Console.WriteLine(i * 2);\n}', '4\n6\n8'),
    explanation: {
      az: '`i` 2, 3, 4 olur. 5-də `5 < 5` `false`-dur. hər dəfə `i` yox, onun iki misli çap olunur.',
      en: '`i` is 2, 3 and 4. at 5, `5 < 5` is `false`. what gets printed is not `i` but twice as much.',
    },
  },
  {
    kind: 'choice', id: 'five-times', idea: 'for',
    question: { az: 'hansı loop düz 5 dəfə dönür?', en: 'which loop goes round exactly 5 times?' },
    options: [
      same('`for (int i = 0; i < 5; i++)`'),
      same('`for (int i = 0; i <= 5; i++)`'),
      same('`for (int i = 1; i < 5; i++)`'),
      same('`for (int i = 5; i < 5; i++)`'),
    ],
    explanation: {
      az: '0, 1, 2, 3, 4: beş dəfə. ikinci loop 6 dəfə dönür, üçüncü 4 dəfə, dördüncü isə heç dönmür.',
      en: '0, 1, 2, 3, 4: five times. the second one goes 6 times, the third 4 times, and the fourth never.',
    },
  },
  {
    kind: 'output', id: 'doubling', idea: 'collect',
    example: ran('int result = 1;\nfor (int i = 1; i <= 4; i++)\n{\n    result = result * 2;\n}\nConsole.WriteLine(result);', '16'),
    explanation: {
      az: 'trace: 1, 2, 4, 8, 16. blok 4 dəfə işləyir və hər dəfə köhnə `result` ikiqat olur.',
      en: 'the trace: 1, 2, 4, 8, 16. the block runs 4 times, and each time the old `result` doubles.',
    },
  },
  {
    kind: 'output', id: 'zero-times', idea: 'while',
    example: ran('int cups = 9;\nwhile (cups < 5)\n{\n    cups = cups + 1;\n}\nConsole.WriteLine(cups);', '9'),
    explanation: {
      az: '9 5-dən kiçik deyil. şərt ilk yoxlamada `false`-dur, blok heç işləmir.',
      en: '9 is not less than 5. the condition is `false` at the first check, so the block never runs.',
    },
  },
  {
    kind: 'choice', id: 'why-endless', idea: 'end',
    question: { az: 'bu loop niyə 10-da dayanmır?', en: 'why does this loop not stop at 10?' },
    example: endless('int plates = 1;\nwhile (plates < 10)\n{\n    Console.WriteLine("wash");\n    plates = plates - 1;\n}'),
    options: [
      { az: '`plates` azalır və həmişə 10-dan kiçik qalır', en: '`plates` goes down and always stays below 10' },
      { az: '`plates` heç vaxt dəyişmir və həmişə 1 qalır', en: '`plates` does not change and always stays 1' },
      { az: '`while` şərti yalnız bir dəfə yoxlayır', en: '`while` checks the condition only once' },
      { az: 'blokda çap var, o isə loop-u uzadır', en: 'the block prints, and that makes it longer' },
    ],
    explanation: {
      az: 'dəyişmək azdır, düz tərəfə dəyişmək lazımdır. `plates + 1` olsaydı, 10-a çatardı.',
      en: 'changing is not enough, it has to change in the right direction. with `plates + 1` it would get to 10.',
    },
  },
  {
    kind: 'output', id: 'nested-count', idea: 'nested',
    example: ran('int count = 0;\nfor (int a = 1; a <= 4; a++)\n{\n    for (int b = 1; b <= 2; b++)\n    {\n        count = count + 1;\n    }\n}\nConsole.WriteLine(count);', '8'),
    explanation: {
      az: 'çöldəki loop 4 dəfə dönür, hər dəfə içəridəki 2 dəfə: `4 * 2`, yəni 8. toplama yox, vurma.',
      en: 'the outer loop goes round 4 times, and each time the inner one 2 times: `4 * 2`, so 8. they multiply, they do not add.',
    },
  },
  {
    kind: 'choice', id: 'which-loop', idea: 'for',
    question: {
      az: 'müştəri “bəsdir” deyənə qədər çay süzürük. hansı loop daha uyğundur?',
      en: 'we pour tea until the customer says “enough”. which loop fits better?',
    },
    options: [
      { az: '`while`, çünki neçə dəfə olacağı bilinmir', en: '`while`, because nobody knows how many times' },
      { az: '`for`, çünki hər loop-da sayğac olmalıdır', en: '`for`, because every loop needs a counter' },
      { az: '`for`, çünki `while` yalnız ədədlərlə işləyir', en: '`for`, because `while` only works with numbers' },
      { az: 'nested loop, çünki müştəri də var, çay da', en: 'a nested loop, for the customer and the tea' },
    ],
    explanation: {
      az: 'say əvvəlcədən bəllidirsə, `for`. şərtdən asılıdırsa, `while`.',
      en: 'if the number is known in advance, `for`. if it depends on a condition, `while`.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-for-while', idea: 'for',
    question: { az: '`for` ilə `while` arasında fərq nədir?', en: 'what is the difference between `for` and `while`?' },
    options: [
      { az: '`for` sayğacı bir sətirdə saxlayır, `while`-da yalnız şərt var', en: '`for` has a counter in its line, `while` only a condition' },
      { az: '`for` həmişə bitir, `while` isə heç vaxt öz-özünə bitmir', en: '`for` always ends, and `while` never ends by itself' },
      { az: '`for` bloku bir dəfə işlədir, `while` isə dəfələrlə', en: '`for` runs the block once, and `while` many times' },
    ],
    explanation: { az: 'ikisi də eyni işi görə bilər. `for` say bəlli olanda, `while` bəlli olmayanda rahatdır.', en: 'both can do the same job. `for` is handy when the number is known, `while` when it is not.' },
  },
  {
    kind: 'choice', id: 'k-infinite', idea: 'end',
    question: { az: 'infinite loop nədir və necə yaranır?', en: 'what is an infinite loop, and where does it come from?' },
    options: [
      { az: 'şərti heç vaxt `false` olmayan loop, ona görə dayanmır', en: 'a loop whose condition never turns `false`, so it does not stop' },
      { az: 'şərti ilk yoxlamada `false` olan loop, bloku heç işləmir', en: 'a loop whose condition is `false` at first, so it never runs' },
      { az: 'çox böyük ədədə qədər sayan loop, axırda yenə də dayanır', en: 'a loop that counts to a very big number and stops in the end' },
    ],
    explanation: { az: 'C# bunu səhv saymır, proqram donmuş kimi görünür.', en: 'C# does not call it an error, the program only looks frozen.' },
  },
  {
    kind: 'choice', id: 'k-off-by-one', idea: 'for',
    question: { az: 'off-by-one səhvi nədir?', en: 'what is an off-by-one error?' },
    options: [
      { az: 'loop bir dəfə az və ya bir dəfə çox dönür', en: 'the loop goes round once too few or too many' },
      { az: 'loop-un sayğacı həmişə 1-dən başlayır', en: 'the counter of the loop always starts at 1' },
      { az: 'loop yalnız bir dəfə dönüb dayanır', en: 'the loop goes round only once and stops' },
    ],
    explanation: { az: 'çox vaxt `<` ilə `<=` qarışanda, ya da 0 ilə 1 qarışanda olur.', en: 'it mostly happens when `<` and `<=` get mixed up, or 0 and 1.' },
  },
  {
    kind: 'choice', id: 'k-before-loop', idea: 'collect',
    question: { az: 'cəmi yığan dəyişən niyə loop-dan əvvəl açılır?', en: 'why do we make the variable for the sum before the loop?' },
    options: [
      { az: 'içəridə olsa, hər iteration onu sıfırdan başladar', en: 'inside, every iteration would reset it to zero' },
      { az: 'içəridə olsa, C# loop-u heç işə salmaz', en: 'inside, C# would not run the loop at all' },
      { az: 'loop-dan əvvəl açılan dəyişən daha sürətlidir', en: 'a variable that is made before a loop is faster' },
    ],
    explanation: { az: 'başlanğıc bir dəfə, əlavə hər dəfə.', en: 'the start happens once, the adding every time.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'loop eyni addımları şərt `true` olduqca təkrar edir: bir dəfə yazırsan, lazım olan qədər işləyir.',
    en: 'a loop repeats the same steps as long as its condition is `true`: you write them once, and they run as often as needed.',
  },
  opening,
  parts: [whileLoop, forLoop, collecting, ending, nested],
  mistakes: [
    {
      title: { az: '0-dan başlayıb `<=` yazmaq', en: 'starting at 0 and writing `<=`' },
      wrong: ran('for (int i = 0; i <= 3; i++)\n{\n    Console.WriteLine("tea");\n}', 'tea\ntea\ntea\ntea'),
      right: ran('for (int i = 0; i < 3; i++)\n{\n    Console.WriteLine("tea");\n}', 'tea\ntea\ntea'),
      why: {
        az: '3 çay istəyirdik, 0, 1, 2, 3 isə dörd ədəddir. 0-dan başlayırsansa, `<` yaz.',
        en: 'we wanted 3 teas, but 0, 1, 2, 3 are four numbers. when you start at 0, write `<`.',
      },
    },
    {
      title: { az: '`for` sətrinin sonuna `;` qoymaq', en: 'putting a `;` after the `for` line' },
      wrong: ran('for (int i = 1; i <= 3; i++);\n{\n    Console.WriteLine("tea");\n}', 'tea'),
      right: ran('for (int i = 1; i <= 3; i++)\n{\n    Console.WriteLine("tea");\n}', 'tea\ntea\ntea'),
      why: {
        az: '`;` loop-u elə orada bitirir: üç dəfə “heç nə” təkrar olunur. blok isə loop-a aid deyil və bir dəfə işləyir. C# burada yalnız xəbərdarlıq verir, kod isə işləyir.',
        en: 'the `;` ends the loop right there: it repeats “nothing” three times. the block does not belong to the loop and runs once. C# only shows a warning here, and the code still runs.',
      },
    },
    {
      title: { az: 'cəmi loop-un içində açmaq', en: 'making the sum inside the loop' },
      wrong: ran('for (int i = 1; i <= 3; i++)\n{\n    int total = 0;\n    total = total + i;\n}\nConsole.WriteLine(total);', "error CS0103: The name 'total' does not exist in the current context"),
      right: ran('int total = 0;\nfor (int i = 1; i <= 3; i++)\n{\n    total = total + i;\n}\nConsole.WriteLine(total);', '6'),
      why: {
        az: '`{ }` içində açılan dəyişən yalnız orada yaşayır. loop bitəndə `total` da yoxa çıxır, çap edən sətir onu tapmır.',
        en: 'a variable that is made between `{ }` only lives there. when the loop is over, `total` is gone, and the line that prints cannot find it.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`while (şərt)`: əvvəl yoxla, sonra işlət, sonra yenə yoxla', en: '`while (condition)`: check, run, check again' },
      { az: '`for (başlanğıc; şərt; dəyişiklik)`: neçə dəfə olacağı bəllidirsə', en: '`for (start; condition; change)`: when you know how many times' },
      { az: '`i = 0; i < n` düz `n` dəfə dönür', en: '`i = 0; i < n` goes round exactly `n` times' },
      { az: 'cəm: loop-dan əvvəl 0, içəridə əlavə et, sonra çap et', en: 'a sum: 0 before the loop, add inside, print after it' },
      { az: 'blokda nəsə dəyişməsə, loop bitmir', en: 'if nothing changes in the block, the loop never ends' },
      { az: 'nested loop-da saylar vurulur: 10 dəfə 3, yəni 30 addım', en: 'in nested loops the numbers multiply: 10 times 3 is 30 steps' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'müştəri loop-u deyir, sən isə neçə çay olduğunu. loop neçə dəfə dönür?', en: 'every customer orders with a loop. how many times does it go round?' },
    customers: [
      {
        who: 'kamran',
        order: same('`for (int i = 1; i <= 4; i++)`'),
        answers: [same('4'), same('3'), same('5')],
      },
      {
        who: 'xezri',
        order: same('`for (int i = 0; i < 6; i++)`'),
        answers: [same('6'), same('5'), same('7')],
      },
      {
        who: 'nergiz',
        order: same('`for (int i = 2; i <= 4; i++)`'),
        answers: [same('3'), same('2'), same('4')],
      },
      {
        who: 'noxud',
        order: same('`for (int i = 5; i > 0; i--)`'),
        answers: [same('5'), same('4'), same('0')],
      },
      {
        who: 'dolma',
        order: same('`for (int i = 3; i < 3; i++)`'),
        answers: [same('0'), same('1'), same('3')],
      },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: iteration statements (for, while)', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/iteration-statements' },
  ],
}
