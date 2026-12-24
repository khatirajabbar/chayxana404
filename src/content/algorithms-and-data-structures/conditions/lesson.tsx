import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  Boiling, Cake, CakeNobodyGets, Cookie, FiveIsFree, InsideBoth, NoGuests, NotBoiling, NotOpen, Nothing,
  OneDoorForBoth, OpeningProps, SixIsFree, SixPays, StreetDoor, StuckBetween, TwoGuests, TwoQuestions,
} from './pictures'

// Code with an if. The engine can't run it, so the output comes from a real run with dotnet.
const ran = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// samo has a rule without a condition, and the wind opens the door all night.
const opening: Scene = {
  cast: { left: 'xezri', behind: 'samo', right: 'dolma' },
  Props: OpeningProps,
  shots: [
    {
      seconds: 2.4, speaker: 'samo', moods: { samo: 'smug', xezri: 'calm', dolma: 'sleepy' },
      text: { az: 'qapı açılır, çay süzürəm. işim budur.', en: 'the door opens, i pour a tea. that is my job.' },
    },
    {
      seconds: 1.8, speaker: 'xezri', moods: { samo: 'calm', xezri: 'happy', dolma: 'sleepy' },
      text: { az: 'vıyyy! açıldı! bir də açıldı!', en: 'whoosh! open! and open again!' },
    },
    { seconds: 1.4, moods: { samo: 'shocked', xezri: 'happy', dolma: 'sleepy' } },
    {
      seconds: 2.4, speaker: 'samo', moods: { samo: 'crying', xezri: 'smug', dolma: 'calm' },
      text: { az: 'altı stəkan çay, bir nəfər də müştəri yox!', en: 'six glasses of tea and not one customer!' },
    },
    {
      seconds: 1.8, speaker: 'dolma', moods: { samo: 'shocked', xezri: 'shocked', dolma: 'smug' },
      text: { az: 'əgər.', en: 'if.' },
    },
  ],
}

const oneGuestOrMore = (guests: number, prints: string) =>
  ran(`int guests = ${guests};\nif (guests > 0)\n{\n    Console.WriteLine("pour the tea");\n}\nConsole.WriteLine("close the door");`, prints)

const onlyIf: Part = {
  title: { az: '`if`: yalnız şərt ödənəndə', en: '`if`: only when it is true' },
  paragraphs: [
    {
      az: 'adi sətir həmişə işləyir. `if` (“əgər”) isə əvvəlcə sual verir. mötərizədəki suala şərt (condition) deyilir, cavabı ya `true` (hə), ya da `false` (yox) olur.',
      en: 'a normal line always runs. an `if` asks a question first. the question between the parentheses is called the condition, and its answer is `true` or `false`.',
    },
    {
      az: 'cavab `true`-dursa, `{ }` içindəki sətirlər işləyir. bu hissəyə blok deyilir. `false`-dursa, proqram bloku atlayıb davam edir. `if` sətrinin sonunda `;` olmur.',
      en: 'when it is `true`, the lines between `{ }` run. this part is called a block. when it is `false`, the program skips the block and goes on after it. the line with the `if` has no `;` at its end.',
    },
    {
      az: 'suallar belə yazılır: `>` böyükdür, `<` kiçikdir, `>=` böyük və ya bərabərdir, `<=` kiçik və ya bərabərdir, `==` bərabərdir, `!=` fərqlidir. `int` tam ədəd üçün yer açır, `Console.WriteLine(...);` isə ekrana yazır, sondakı `;` addımı bitirir.',
      en: 'this is how you ask: `>` greater, `<` less, `>=` greater or equal, `<=` less or equal, `==` equal, `!=` not equal. `int` makes a place for a whole number, `Console.WriteLine(...);` prints on the screen, and the `;` ends the step.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'qapı açıldı. içəri neçə nəfər girdi?', en: 'the door opened. how many people came in?' },
  choices: [
    {
      label: same('`guests = 2`'),
      mood: 'happy',
      says: { az: 'nəhayət, əsl adamlar! süzürəm.', en: 'real people at last! pouring.' },
      example: oneGuestOrMore(2, 'pour the tea\nclose the door'),
      meaning: {
        az: '`guests > 0` `true` verir, blok işləyir. sonra proqram blokdan sonrakı sətrə keçir.',
        en: '`guests > 0` is `true`, so the block runs. then the program goes on with the line after the block.',
      },
      Picture: TwoGuests,
    },
    {
      label: same('`guests = 0`'),
      mood: 'smug',
      says: { az: 'külək imiş. çay süzmürəm.', en: 'only the wind. no tea for you.' },
      example: oneGuestOrMore(0, 'close the door'),
      meaning: {
        az: '0 0-dan böyük deyil, şərt `false`-dur və blok atlanır. son sətir blokdan kənardadır, ona görə hər halda işləyir.',
        en: '0 is not greater than 0. the condition is `false`, and the block is skipped. the last line stands outside the block, so it runs anyway.',
      },
      Picture: NoGuests,
    },
    {
      label: same('`if (open)`'),
      mood: 'sleepy',
      says: { az: 'bağlıyıq. yuxum var.', en: 'we are closed. let me sleep.' },
      example: ran('bool open = false;\nif (open)\n{\n    Console.WriteLine("come in");\n}\nConsole.WriteLine("done");', 'done'),
      meaning: {
        az: '`bool` elə `true` və ya `false` saxlayan dəyişəndir, ona görə şərt kimi təkcə adını yazmaq bəsdir. `open` `false`-dur, blok atlanır.',
        en: 'a `bool` is a variable that holds `true` or `false`, so its name alone is enough as a condition. `open` is `false`, and the block is skipped.',
      },
      Picture: NotOpen,
    },
  ],
}

const water = (degrees: number, prints: string) =>
  ran(`int water = ${degrees};\nif (water >= 100)\n{\n    Console.WriteLine("make tea");\n}\nelse\n{\n    Console.WriteLine("wait");\n}`, prints)

const withElse: Part = {
  title: { az: '`else`: ya bu, ya o', en: '`else`: one or the other' },
  paragraphs: [
    {
      az: '`else` “əks halda” deməkdir. şərt `false` olanda onun bloku işləyir. iki blokdan həmişə məhz biri işləyir: heç vaxt ikisi birdən, heç vaxt heç biri.',
      en: '`else` means “otherwise”. its block runs when the condition is `false`. exactly one of the two blocks runs: never both, and never none.',
    },
    {
      az: '`else`-in öz şərti yoxdur, mötərizə də yazılmır: o, qalan hər şeydir.',
      en: 'an `else` has no condition of its own and no parentheses: it stands for everything that is left.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'su qaynayıbmı?', en: 'is the water boiling yet?' },
  choices: [
    {
      label: same('`water = 100`'),
      mood: 'happy',
      says: { az: 'qaynadı! çay vaxtıdır!', en: 'it boils! tea time!' },
      example: water(100, 'make tea'),
      meaning: {
        az: '`>=` bərabər olanda da `true` verir, ona görə 100 keçir. `else` blokuna baxılmır.',
        en: '`>=` is also `true` when both are equal, so 100 is enough. the `else` block is skipped.',
      },
      Picture: Boiling,
    },
    {
      label: same('`water = 60`'),
      mood: 'sleepy',
      says: { az: 'hələ ilıqdır... gözləyirik...', en: 'still lukewarm... we wait...' },
      example: water(60, 'wait'),
      meaning: {
        az: 'şərt `false`-dur, birinci blok atlanır və `else` bloku işləyir.',
        en: 'the condition is `false`, so the first block is skipped and the `else` block runs.',
      },
      Picture: NotBoiling,
    },
    {
      label: { az: '`else` yox, iki `if`', en: 'two `if`s, no `else`' },
      mood: 'shocked',
      says: { az: 'həm “əyləş” dedim, həm “yer yoxdur”?!', en: 'i said “sit down” and “no seats”?!' },
      example: ran('int seats = 1;\nif (seats > 0)\n{\n    Console.WriteLine("sit down");\n    seats = seats - 1;\n}\nif (seats == 0)\n{\n    Console.WriteLine("no seats");\n}', 'sit down\nno seats'),
      meaning: {
        az: 'iki ayrı `if` iki ayrı sualdır. birinci blok `seats`-i 0 etdi, ikinci `if` isə təzə dəyəri yoxladı və o da işlədi. bir qərar veririksə, `else` yaz: onda yalnız bir blok işləyər.',
        en: 'two separate `if`s are two separate questions. the first block made `seats` 0, and the second `if` checked the new value, so it ran too. for one decision use an `else`: then only one block can run.',
      },
      Picture: TwoQuestions,
    },
  ],
}

// The gifts, from the top condition to the bottom one.
const gifts = (glasses: number, first: [number, string], second: [number, string], prints: string) =>
  ran(
    `int glasses = ${glasses};\nif (glasses >= ${first[0]})\n{\n    Console.WriteLine("${first[1]}");\n}\nelse if (glasses >= ${second[0]})\n{\n    Console.WriteLine("${second[1]}");\n}\nelse\n{\n    Console.WriteLine("nothing");\n}`,
    prints,
  )

const elseIf: Part = {
  title: { az: '`else if` və şərtlərin sırası', en: '`else if`, and why the order matters' },
  paragraphs: [
    {
      az: 'seçim ikidən çoxdursa, araya `else if` qoyulur. bu gün aksiya var: 10 stəkan içənə tort, 3 stəkan içənə peçenye.',
      en: 'when there are more than two ways, put an `else if` in between. today there are gifts: a cake for 10 glasses, a cookie for 3.',
    },
    {
      az: 'C# şərtləri yuxarıdan aşağı yoxlayır, birinci `true`-da dayanır, onun blokunu işlədir və qalanlarına heç baxmır. ona görə ən sərt şərt yuxarıda durmalıdır.',
      en: 'C# checks the conditions from top to bottom, stops at the first `true`, runs that block and does not even look at the rest. so the strictest condition has to stand on top.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'müştəri neçə stəkan içib?', en: 'how many glasses did the customer have?' },
  choices: [
    {
      label: same('`glasses = 12`'),
      mood: 'happy',
      says: { az: 'on iki stəkan! tort sizindir.', en: 'twelve glasses! the cake is yours.' },
      example: gifts(12, [10, 'cake'], [3, 'cookie'], 'cake'),
      meaning: {
        az: 'birinci şərt `true` oldu. 12 3-dən də çoxdur, amma ikinci şərt artıq yoxlanmır: bir hədiyyə bəsdir.',
        en: 'the first condition is `true`. 12 is more than 3 as well, but the second condition is not checked anymore: one gift is enough.',
      },
      Picture: Cake,
    },
    {
      label: same('`glasses = 5`'),
      mood: 'calm',
      says: { az: 'beş stəkan. buyur, peçenye.', en: 'five glasses. here is a cookie.' },
      example: gifts(5, [10, 'cake'], [3, 'cookie'], 'cookie'),
      meaning: {
        az: 'birinci şərt `false`, ikinci `true`. ikinci şərtə çatmışıqsa, deməli `glasses` mütləq 10-dan azdır, bunu ayrıca yazmağa ehtiyac yoxdur.',
        en: 'the first condition is `false`, the second is `true`. once we get to the second one, `glasses` must be less than 10, so there is no need to write that.',
      },
      Picture: Cookie,
    },
    {
      label: same('`glasses = 1`'),
      mood: 'sleepy',
      says: { az: 'bir stəkan? sağ ol, gələn dəfəyə.', en: 'one glass? thank you, maybe next time.' },
      example: gifts(1, [10, 'cake'], [3, 'cookie'], 'nothing'),
      meaning: {
        az: 'heç bir şərt `true` olmadı, ona görə `else` işlədi. `else` yazılmasaydı, ekrana heç nə çıxmazdı.',
        en: 'no condition was `true`, so the `else` ran. without the `else` nothing would be printed at all.',
      },
      Picture: Nothing,
    },
    {
      label: { az: 'sıra tərsinədir, 12', en: 'wrong order, 12' },
      mood: 'crying',
      says: { az: 'on iki stəkana bir peçenye? biabır oldum!', en: 'one cookie for twelve glasses? how embarrassing!' },
      example: gifts(12, [3, 'cookie'], [10, 'cake'], 'cookie'),
      meaning: {
        az: '12 `glasses >= 3` şərtinə də uyğundur və proqram elə orada dayanır. tortu heç kim, heç vaxt ala bilməz. C# səhv göstərmir, onu özün tapmalısan.',
        en: '12 also passes `glasses >= 3`, and the program stops right there. nobody can ever get the cake. C# shows no error, you have to find this one yourself.',
      },
      Picture: CakeNobodyGets,
    },
  ],
}

const doors = (open: boolean, tables: number, prints: string) =>
  ran(
    `bool open = ${open};\nint tables = ${tables};\nif (open)\n{\n    if (tables > 0)\n    {\n        Console.WriteLine("come in");\n    }\n}\nelse\n{\n    Console.WriteLine("closed");\n}`,
    prints,
  )

const nested: Part = {
  title: { az: 'şərtin içində şərt', en: 'a condition inside a condition' },
  paragraphs: [
    {
      az: 'blokun içində başqa bir `if` də ola bilər. buna nested, yəni iç-içə şərt deyilir. içəridəki sual yalnız çöldəki `true` olanda verilir: əvvəl küçə qapısı, sonra zalın qapısı.',
      en: 'a block can have another `if` inside. this is called a nested condition. the inner question is only asked when the outer one is `true`: first the street door, then the door of the hall.',
    },
    {
      az: '`else`-in hansı `if`-ə aid olduğuna fikir ver. burada o, çöldəkinindir, içəridəki `if`-in isə `else`-i yoxdur. boşluqlar (indentation) bunu gözə göstərir.',
      en: 'watch which `if` an `else` belongs to. here it belongs to the outer one, and the inner `if` has no `else`. the spaces at the start of the lines (indentation) let you see that.',
    },
    {
      az: 'iki sual birlikdə bir sualdırsa, onları `&&` (“və”) ilə bir `if`-də yazmaq olar. onu “operatorlar və ifadələr” dərsində görəcəksən.',
      en: 'when two questions are really one, you can join them in a single `if` with `&&`, which means “and”. you will see more of it in the lesson “operators and expressions”.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri içəri girmək istəyir. nə baş versin?', en: 'xəzri wants to get in. what should happen?' },
  choices: [
    {
      label: { az: 'açıqdır, 2 boş masa', en: 'open, 2 free tables' },
      mood: 'happy',
      says: { az: 'iki qapı da açıq! daxil oldum!', en: 'both doors are open! i am in!' },
      example: doors(true, 2, 'come in'),
      meaning: {
        az: 'çöldəki şərt `true`, içəridəki də `true`. yalnız onda `come in` çap olunur.',
        en: 'the outer condition is `true`, and so is the inner one. only then `come in` is printed.',
      },
      Picture: InsideBoth,
    },
    {
      label: { az: 'açıqdır, boş masa yox', en: 'open, no free tables' },
      mood: 'shocked',
      says: { az: 'girdim, amma heç kim heç nə demir...', en: 'i got in, and nobody says a word...' },
      example: doors(true, 0, ''),
      meaning: {
        az: 'ekrana heç nə çıxmadı. çöldəki şərt `true` idi, ona görə `else` işləmədi. içəridəki `false` oldu, onun isə `else`-i yoxdur. müştəri cavabsız qaldı.',
        en: 'nothing was printed. the outer condition was `true`, so the `else` did not run. the inner one was `false`, and it has no `else`. the customer got no answer.',
      },
      Picture: StuckBetween,
    },
    {
      label: { az: 'bağlıdır, 2 boş masa', en: 'closed, 2 free tables' },
      mood: 'furious',
      says: { az: 'küçə qapısı bağlıdır! pəncərə hanı?', en: 'the street door is shut! where is the window?' },
      example: doors(false, 2, 'closed'),
      meaning: {
        az: 'çöldəki şərt `false` oldu. masaların sayı heç yoxlanmadı, birbaşa `else` işlədi.',
        en: 'the outer condition is `false`. nobody checked the number of tables, the program went straight to the `else`.',
      },
      Picture: StreetDoor,
    },
    {
      label: { az: '`&&` ilə, boş masa yox', en: 'with `&&`, no free tables' },
      mood: 'smug',
      says: { az: '“bağlıdır”? açıqsınız ki, görürəm!', en: '“closed”? you are open, i can see you!' },
      example: ran('bool open = true;\nint tables = 0;\nif (open && tables > 0)\n{\n    Console.WriteLine("come in");\n}\nelse\n{\n    Console.WriteLine("closed");\n}', 'closed'),
      meaning: {
        az: '`&&` hər iki tərəfin `true` olmasını istəyir. kod qısaldı, amma `else` indi iki fərqli səbəbi qarışdırır: bağlıyıq, yoxsa yer yoxdur? hər səbəbin öz cavabı olmalıdırsa, iç-içə şərt yaxşıdır.',
        en: '`&&` wants both sides to be `true`. the code is shorter, but the `else` now mixes up two reasons: are we closed, or are we full? when each reason needs its own answer, nested conditions are better.',
      },
      Picture: OneDoorForBoth,
    },
  ],
}

const age = (years: number, sign: string, prints: string) =>
  ran(`int age = ${years};\nif (age ${sign} 6)\n{\n    Console.WriteLine("free");\n}\nelse\n{\n    Console.WriteLine("2 manat");\n}`, prints)

const boundaries: Part = {
  title: { az: 'sərhəd dəyərləri', en: 'boundary values' },
  paragraphs: [
    {
      az: 'şərtin cavabının dəyişdiyi yerə sərhəd deyilir. şərtlərdə ən çox buraxılan səhv məhz oradadır: `<` yazılıb, `<=` lazım imiş.',
      en: 'the place where the answer of a condition changes is called the boundary. most mistakes with conditions sit right there: it says `<` and it should say `<=`.',
    },
    {
      az: '“uşaqlara çay pulsuzdur, 6 yaş da daxil olmaqla”. bunu yoxlamaq üçün təsadüfi yaşlar yox, üç ədəd götür: sərhəddən bir az aşağı, düz sərhəd, bir az yuxarı. burada 5, 6 və 7.',
      en: '“tea is free for children up to 6, and 6 is included.” to test this do not take random ages, take three numbers: just below the boundary, the boundary itself, and just above it. here that is 5, 6 and 7.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'kassada dolma oturub. kim gəlir?', en: 'dolma is at the till. who is next?' },
  choices: [
    {
      label: { az: '`age < 6`, yaş 5', en: '`age < 6`, age 5' },
      mood: 'calm',
      says: { az: 'pulsuz.', en: 'free.' },
      example: age(5, '<', 'free'),
      meaning: {
        az: '5 6-dan kiçikdir, cavab düzdür. amma bu sınaq səhvi göstərmədi, çünki sərhədin özünə dəymədik.',
        en: '5 is less than 6, and the answer is right. but this test did not show the mistake, because we did not touch the boundary itself.',
      },
      Picture: FiveIsFree,
    },
    {
      label: { az: '`age < 6`, yaş 6', en: '`age < 6`, age 6' },
      mood: 'shocked',
      says: { az: 'səhv.', en: 'wrong.' },
      example: age(6, '<', '2 manat'),
      meaning: {
        az: '6 6-dan kiçik deyil, ona görə `else` işlədi. qayda isə “6 da daxil” deyirdi. bircə bu sınaq səhvi üzə çıxardı.',
        en: '6 is not less than 6, so the `else` ran. but the rule said that 6 is included. only this test brought the mistake to light.',
      },
      Picture: SixPays,
    },
    {
      label: { az: '`age <= 6`, yaş 6', en: '`age <= 6`, age 6' },
      mood: 'loving',
      says: { az: 'düzdür.', en: 'right.' },
      example: age(6, '<=', 'free'),
      meaning: {
        az: '`<=` 6-nı da içəri alır. 7 isə yenə ödəyəcək. cümlədə “ən azı”, “ən çoxu”, “daxil” sözlərini axtar: onlar `>=` və ya `<=` deməkdir.',
        en: '`<=` lets the 6 in too, and a 7 still pays. look for words like “at least”, “at most” and “included”: they mean `>=` or `<=`.',
      },
      Picture: SixIsFree,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'skipped', idea: 'if',
    example: ran('int cakes = 2;\nif (cakes > 2)\n{\n    cakes = 0;\n}\nConsole.WriteLine(cakes);', '2'),
    explanation: {
      az: '2 2-dən böyük deyil, blok atlanır və `cakes` dəyişmir. çap isə blokdan kənardadır.',
      en: '2 is not greater than 2, so the block is skipped and `cakes` does not change. the print stands outside the block.',
    },
  },
  {
    kind: 'output', id: 'first-true', idea: 'order',
    example: ran('int score = 95;\nif (score >= 50)\n{\n    Console.WriteLine("pass");\n}\nelse if (score >= 90)\n{\n    Console.WriteLine("great");\n}\nelse\n{\n    Console.WriteLine("again");\n}', 'pass'),
    explanation: {
      az: '95 birinci şərtə uyğundur və proqram orada dayanır. `great` üçün `score >= 90` yuxarıda durmalı idi.',
      en: '95 passes the first condition, and the program stops there. to get `great`, `score >= 90` has to stand on top.',
    },
  },
  {
    kind: 'choice', id: 'at-least', idea: 'boundary',
    question: { az: '“ən azı 18 yaş lazımdır.” hansı şərt düzdür?', en: '“you have to be at least 18.” which condition is right?' },
    options: [same('`age >= 18`'), same('`age > 18`'), same('`age == 18`'), same('`age <= 18`')],
    explanation: {
      az: '“ən azı 18” 18-in özünü də içəri alır. `>` yazsan, düz 18 yaşında olan çöldə qalar.',
      en: '“at least 18” includes 18 itself. with `>` somebody who is exactly 18 stays outside.',
    },
  },
  {
    kind: 'output', id: 'two-ifs', idea: 'else',
    example: ran('int cups = 5;\nif (cups > 3)\n{\n    cups = 1;\n}\nif (cups < 3)\n{\n    Console.WriteLine("wash more");\n}\nelse\n{\n    Console.WriteLine("enough");\n}', 'wash more'),
    explanation: {
      az: 'birinci `if` `cups`-ı 1 etdi. ikinci `if` ayrıca sualdır və təzə dəyəri yoxlayır: 1 3-dən kiçikdir.',
      en: 'the first `if` made `cups` 1. the second `if` is a new question and checks the new value: 1 is less than 3.',
    },
  },
  {
    kind: 'choice', id: 'how-many-blocks', idea: 'else',
    question: {
      az: '`if`, iki `else if` və axırda `else` var. bir dəfəyə neçə blok işləyir?',
      en: 'there is an `if`, two `else if`s and an `else` at the end. how many blocks run in one go?',
    },
    options: [
      { az: 'həmişə məhz biri', en: 'always exactly one' },
      { az: 'şərti `true` olanların hamısı', en: 'every one with a `true` condition' },
      { az: 'ən çoxu biri, bəzən heç biri', en: 'at most one, sometimes none' },
      { az: 'dördü də, yuxarıdan aşağı', en: 'all four, from top to bottom' },
    ],
    explanation: {
      az: 'birinci `true`-dan sonra qalanlara baxılmır. heç biri `true` deyilsə, `else` işləyir. “bəzən heç biri” yalnız `else` olmayanda düzdür.',
      en: 'after the first `true` nobody looks at the rest. if none is `true`, the `else` runs. “sometimes none” is only right when there is no `else`.',
    },
  },
  {
    kind: 'output', id: 'nested', idea: 'nested',
    example: ran('int tea = 4;\nbool sugar = false;\nif (tea > 0)\n{\n    if (sugar)\n    {\n        Console.WriteLine("sweet");\n    }\n    Console.WriteLine("serve");\n}\nelse\n{\n    Console.WriteLine("empty");\n}', 'serve'),
    explanation: {
      az: 'çöldəki şərt `true`-dur, içəri giririk. `sugar` `false`-dur, `sweet` atlanır. `serve` isə yalnız çöldəki blokun içindədir, ona görə çap olunur.',
      en: 'the outer condition is `true`, so we go in. `sugar` is `false`, so `sweet` is skipped. `serve` is only inside the outer block, so it is printed.',
    },
  },
  {
    kind: 'choice', id: 'what-to-test', idea: 'boundary',
    question: { az: '`guests <= 10` şərtini hansı ədədlərlə yoxlamaq ən faydalıdır?', en: 'which numbers are the best test for `guests <= 10`?' },
    options: [same('9, 10, 11'), same('1, 2, 3'), same('5, 50, 500'), same('0, 20, 40')],
    explanation: {
      az: 'cavab 10 ilə 11 arasında dəyişir. sərhədin altını, özünü və üstünü yoxlayanda `<` ilə `<=` qarışıqlığı dərhal görünür.',
      en: 'the answer changes between 10 and 11. testing below, at and above the boundary shows at once if `<` and `<=` were mixed up.',
    },
  },
  {
    kind: 'choice', id: 'which-value', idea: 'order',
    question: { az: '`t`-nin hansı dəyərində ekrana `warm` çıxır?', en: 'for which value of `t` does the code print `warm`?' },
    example: {
      language: 'csharp',
      code: 'if (t > 30)\n{\n    Console.WriteLine("hot");\n}\nelse if (t > 20)\n{\n    Console.WriteLine("warm");\n}\nelse\n{\n    Console.WriteLine("cold");\n}',
    },
    options: [same('30'), same('31'), same('20'), same('10')],
    explanation: {
      az: '30 30-dan böyük deyil, amma 20-dən böyükdür: `warm`. 31 `hot` verir, 20 və 10 isə `cold`.',
      en: '30 is not greater than 30, but it is greater than 20: `warm`. 31 gives `hot`, and 20 and 10 give `cold`.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-condition', idea: 'if',
    question: { az: '`if`-in mötərizəsində nə yazılır?', en: 'what goes between the parentheses of an `if`?' },
    options: [
      { az: 'şərt: cavabı `true` və ya `false` olan sual', en: 'a condition: a question with the answer `true` or `false`' },
      { az: 'blok: şərt ödənəndə işləyən sətirlər', en: 'a block: the lines that run when it is true' },
      { az: 'say: blokun neçə dəfə təkrar olunacağını deyir', en: 'a number: it says how many times the block is repeated' },
    ],
    explanation: { az: 'blok `{ }` içindədir. `if` heç nəyi təkrarlamır, blok ya bir dəfə işləyir, ya da heç.', en: 'the block stands between `{ }`. an `if` repeats nothing: the block runs once or not at all.' },
  },
  {
    kind: 'choice', id: 'k-else-if', idea: 'else',
    question: { az: '`else if` ilə bir neçə ayrı `if` arasında fərq nədir?', en: 'what is the difference between `else if` and several separate `if`s?' },
    options: [
      { az: '`else if`-də birinci `true`-da dayanılır, ayrı `if`-lərin hamısı yoxlanır', en: '`else if` stops at the first `true`, separate `if`s are all checked' },
      { az: '`else if`-də hamısı yoxlanır, ayrı `if`-lər birinci `true`-da dayanır', en: '`else if`s are all checked, separate `if`s stop at the first `true`' },
      { az: 'nəticə həmişə eynidir, `else if` yalnız kodu qısaldır', en: 'the result is always the same, `else if` only makes it shorter' },
    ],
    explanation: { az: 'bir qərar üçün `else if`, bir-birinə aid olmayan suallar üçün ayrı `if`-lər.', en: '`else if` for one decision, separate `if`s for questions that have nothing to do with each other.' },
  },
  {
    kind: 'choice', id: 'k-strict-first', idea: 'order',
    question: { az: '`>= 3` və `>= 10` şərtlərindən hansı yuxarıda durmalıdır və niyə?', en: 'which should stand on top, `>= 3` or `>= 10`, and why?' },
    options: [
      { az: '`>= 10`, yoxsa 10 və çoxu elə `>= 3`-də ilişib qalar', en: '`>= 10`, or else 10 and more already get caught by `>= 3`' },
      { az: '`>= 3`, çünki ədədlər həmişə kiçikdən böyüyə yoxlanır', en: '`>= 3`, as numbers are always checked from small to big' },
      { az: 'fərqi yoxdur, C# ən uyğun şərti özü tapır', en: 'it does not matter, C# finds the condition that fits best' },
    ],
    explanation: { az: 'C# “ən uyğun”u axtarmır, birinci `true`-nu götürür.', en: 'C# does not look for the “best” one, it takes the first `true`.' },
  },
  {
    kind: 'choice', id: 'k-boundary', idea: 'boundary',
    question: { az: '`x < 5` ilə `x <= 5` hansı tam ədəddə fərqli cavab verir?', en: 'for which whole number do `x < 5` and `x <= 5` give different answers?' },
    options: [
      { az: 'yalnız 5-də', en: 'only for 5' },
      { az: 'yalnız 4-də', en: 'only for 4' },
      { az: '5-dən böyük hər ədəddə', en: 'for every number above 5' },
    ],
    explanation: { az: '5 üçün `<` `false`, `<=` isə `true` verir. ona görə sərhədi ayrıca yoxlayırıq.', en: 'for 5, `<` gives `false` and `<=` gives `true`. this is why we test the boundary itself.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'şərt proqrama seçim verir: `if` sual verir və cavaba görə bir bloku işlədir, başqasını atlayır.',
    en: 'a condition lets a program choose: an `if` asks a question, and the answer decides which block runs and which one is skipped.',
  },
  opening,
  parts: [onlyIf, withElse, elseIf, nested, boundaries],
  mistakes: [
    {
      title: { az: 'şərtdə `==` yerinə `=` yazmaq', en: 'writing `=` instead of `==` in a condition' },
      wrong: {
        language: 'csharp',
        code: 'int guests = 5;\nif (guests = 5)\n{\n    Console.WriteLine("big table");\n}',
        prints: "error CS0029: Cannot implicitly convert type 'int' to 'bool'",
      },
      right: {
        language: 'csharp',
        code: 'int guests = 5;\nif (guests == 5)\n{\n    Console.WriteLine("big table");\n}',
        prints: 'big table',
      },
      why: {
        az: 'tək `=` soruşmur, dəyər qoyur. `if` isə `true` və ya `false` gözləyir. mesaj da bunu deyir: `int`-dən `bool` alınmır.',
        en: 'a single `=` does not ask, it puts a value in. but an `if` waits for `true` or `false`. that is what the message says: an `int` cannot become a `bool`.',
      },
    },
    {
      title: { az: '`{ }` işarələrini yazmamaq', en: 'leaving out the `{ }`' },
      wrong: {
        language: 'csharp',
        code: 'int guests = 2;\nif (guests > 5)\n    Console.WriteLine("big table");\n    Console.WriteLine("more chairs");\nConsole.WriteLine("tea for 2");',
        prints: 'more chairs\ntea for 2',
      },
      right: {
        language: 'csharp',
        code: 'int guests = 2;\nif (guests > 5)\n{\n    Console.WriteLine("big table");\n    Console.WriteLine("more chairs");\n}\nConsole.WriteLine("tea for 2");',
        prints: 'tea for 2',
      },
      why: {
        az: '`{ }` olmasa, `if`-ə yalnız bir sətir aid olur. ikinci sətrin sağa çəkilməsi C# üçün heç nə demək deyil. bir sətir üçün belə `{ }` yaz.',
        en: 'without `{ }` only one line belongs to the `if`. the spaces before the second line mean nothing to C#. write the `{ }` even for a single line.',
      },
    },
    {
      title: { az: 'bir qərar üçün ayrı-ayrı `if`-lər yazmaq', en: 'separate `if`s for a single decision' },
      wrong: {
        language: 'csharp',
        code: 'int glasses = 12;\nif (glasses >= 10)\n{\n    Console.WriteLine("cake");\n}\nif (glasses >= 3)\n{\n    Console.WriteLine("cookie");\n}',
        prints: 'cake\ncookie',
      },
      right: {
        language: 'csharp',
        code: 'int glasses = 12;\nif (glasses >= 10)\n{\n    Console.WriteLine("cake");\n}\nelse if (glasses >= 3)\n{\n    Console.WriteLine("cookie");\n}',
        prints: 'cake',
      },
      why: {
        az: 'hər müştəriyə bir hədiyyə düşməli idi. ayrı `if`-lər bir-birindən xəbərsizdir, 12 hər ikisindən keçir. `else if` isə birincidən sonra dayanır.',
        en: 'every customer should get one gift. separate `if`s know nothing about each other, and 12 passes both. an `else if` stops after the first one.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`if (şərt) { ... }`: blok yalnız şərt `true` olanda işləyir', en: '`if (condition) { ... }`: the block only runs when the condition is `true`' },
      { az: '`else`: qalan bütün hallar, öz şərti yoxdur', en: '`else`: everything that is left, with no condition of its own' },
      { az: '`else if`: birinci `true` qalib gəlir, qalanlarına baxılmır', en: '`else if`: the first `true` wins, and nobody looks at the rest' },
      { az: 'ən sərt şərti yuxarı qoy: əvvəl `>= 10`, sonra `>= 3`', en: 'put the strictest condition on top: `>= 10` before `>= 3`' },
      { az: 'içəridəki `if` yalnız çöldəki `true` olanda yoxlanır', en: 'an inner `if` is only checked when the outer one is `true`' },
      { az: 'sərhədi yoxla: altı, özü, üstü. “ən azı” `>=` deməkdir', en: 'test the boundary: below, at, above. “at least” means `>=`' },
      { az: '`=` qoyur, `==` soruşur', en: '`=` puts a value in, `==` asks' },
    ],
  },
  game: {
    kind: 'bug',
    task: {
      az: 'qayda: ən azı 5 çay alana 1 manat endirim. düz 5 çay alan müştəri 9 yerinə 10 manat ödədi. səhv sətri tap.',
      en: 'the rule: 1 manat off for at least 5 teas. a customer with exactly 5 teas paid 10 manat and not 9. find the line with the bug.',
    },
    example: ran('int teas = 5;\nint price = teas * 2;\nif (teas > 5)\n{\n    price = price - 1;\n}\nConsole.WriteLine(price);', '10'),
    bugLine: 3,
    explanation: {
      az: '`teas > 5` 5-in özünü çöldə qoyur. “ən azı 5” `>=` ilə yazılır.',
      en: '`teas > 5` leaves out the 5 itself. “at least 5” is written with `>=`.',
    },
    fixed: ran('int teas = 5;\nint price = teas * 2;\nif (teas >= 5)\n{\n    price = price - 1;\n}\nConsole.WriteLine(price);', '9'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: if and switch statements', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/selection-statements' },
  ],
}
