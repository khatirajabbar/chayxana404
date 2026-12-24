import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  CounterGone, EveryLetter, GoneOutside, HowFull, JumpsOverThree, MadeInside, NeverReached, NoArm, NoBreak, NoRound,
  OneToThree, OnlyInner, ReachesOut, StopsAtThree, ThreeRounds, ToCoffee, ToDefault, TwoLabels, WashedFirst, WashingProps,
  WhoMakesIt, ZeroToTwo,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const scope: Part = {
  title: { az: 'scope: dəyişən harada yaşayır', en: 'scope: where a variable lives' },
  paragraphs: [
    {
      az: '`if` və `else`-i “control flow: şərtlər” dərsindən tanıyırsan. bu dərs C#-ın qalan yollarını göstərir: seçim üçün `switch`, təkrar üçün dörd dövr. hamısında kod `{ }` blokunun içində durur, ona görə blokdan başlayaq.',
      en: 'you know `if` and `else` from the lesson “control flow: conditional statements”. this lesson shows the other ways C# has: `switch` for choosing, and four loops for repeating. all of them keep code in a `{ }` block, so we start with the block.',
    },
    {
      az: 'blokun içində yaranan dəyişən yalnız orada yaşayır. dəyişənin göründüyü yerə onun scope-u deyilir. içəridən çöldəki dəyişənləri görmək olur, çöldən içəridəkiləri yox.',
      en: 'a variable made inside a block only lives there. the place where a variable can be seen is called its scope. from the inside you can see the variables outside, but not the other way round.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgizin mətbəxi bir blokdur. orada nə baş verir?', en: 'the kitchen of nərgiz is a block. what happens in there?' },
  choices: [
    {
      label: { az: 'içəridə yarat, içəridə işlət', en: 'make it inside, use it inside' },
      mood: 'happy',
      says: { az: 'artıq stəkanları mətbəxdə saydım. ikidir.', en: 'i counted the extra glasses in my kitchen. two.' },
      example: csharp('int glasses = 5;\nif (glasses > 3)\n{\n    int extra = glasses - 3;\n    Console.WriteLine(extra);\n}', '2'),
      meaning: {
        az: '`extra` blokun içində yaranır və orada oxunur. `glasses` çöldə yaranıb, amma blok onu da görür.',
        en: '`extra` is made inside the block and read there. `glasses` was made outside, but the block can see it too.',
      },
      Picture: MadeInside,
    },
    {
      label: { az: 'çöldəkini içəridən dəyiş', en: 'change the outer one from inside' },
      mood: 'calm',
      says: { az: 'zaldakı stəkanları da mən yudum. biri qaldı.', en: 'i took the glasses from the hall as well. one left.' },
      example: csharp('int glasses = 5;\nif (glasses > 3)\n{\n    glasses = 1;\n}\nConsole.WriteLine(glasses);', '1'),
      meaning: {
        az: '`int` yazılmayıb, deməli təzə dəyişən yaranmır, çöldəki `glasses` dəyişir. blok bitəndən sonra da 1 qalır.',
        en: 'there is no `int`, so no new variable is made: the `glasses` outside changes. it is still 1 after the block has ended.',
      },
      Picture: ReachesOut,
    },
    {
      label: { az: 'içəridə yarat, çöldə oxu', en: 'make it inside, read it outside' },
      mood: 'furious',
      says: { az: 'mətbəxdən heç nə çıxmır! qayda belədir!', en: 'nothing leaves my kitchen! house rules!' },
      example: csharp('int glasses = 5;\nif (glasses > 3)\n{\n    int extra = glasses - 3;\n    Console.WriteLine(extra);\n}\nConsole.WriteLine(extra);', "error CS0103: The name 'extra' does not exist in the current context"),
      meaning: {
        az: '“current context” indiki scope deməkdir: burada `extra` adlı heç nə yoxdur. dəyişən blokdan sonra da lazımdırsa, onu blokdan əvvəl yarat.',
        en: '“the current context” is the scope you are in, and nothing here is called `extra`. if you need a variable after the block, make it before the block.',
      },
      Picture: GoneOutside,
    },
  ],
}

const maker = (drink: string, prints: string) =>
  csharp(
    `string drink = "${drink}";\nswitch (drink)\n{\n    case "tea":\n        Console.WriteLine("samo");\n        break;\n    case "coffee":\n        Console.WriteLine("lale");\n        break;\n    default:\n        Console.WriteLine("none");\n        break;\n}`,
    prints,
  )

const switchStatement: Part = {
  title: { az: '`switch`: bir dəyər, çox cavab', en: '`switch`: one value, many answers' },
  paragraphs: [
    {
      az: 'eyni dəyişəni bir neçə hazır dəyərlə yoxlayanda `else if` zənciri uzanır. `switch` dəyərə bir dəfə baxır və birbaşa uyğun `case`-ə keçir.',
      en: 'when you compare one variable with many fixed values, a chain of `else if` gets long. a `switch` looks at the value once and goes straight to the `case` that fits.',
    },
    {
      az: '`default` heç bir `case` uyğun gəlməyəndə işləyir. o olmasa da kod işləyir, onda heç nə baş vermir.',
      en: '`default` runs when no `case` fits. you may leave it out, and then nothing happens in that situation.',
    },
    {
      az: '`break` “çıx” deməkdir: `switch` bitir və proqram ondan sonrakı sətirdən davam edir. kod yazdığın hər `case` belə bir çıxışla bitməlidir.',
      en: '`break` means “leave”: the `switch` is over, and the program goes on after it. every `case` that has code must end with a way out like this.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma sifarişə baxıb deyir: kim hazırlayır?', en: 'dolma looks at the order and says who makes it.' },
  choices: [
    {
      label: same('`"coffee"`'),
      mood: 'calm',
      says: { az: 'lalə.', en: 'lalə.' },
      example: maker('coffee', 'lale'),
      meaning: {
        az: '`"coffee"` ikinci `case`-ə uyğundur. orada `lale` yazılır, sonra `break` `switch`-dən çıxarır.',
        en: '`"coffee"` fits the second `case`. it prints `lale`, and then `break` leaves the `switch`.',
      },
      Picture: ToCoffee,
    },
    {
      label: same('`"juice"`'),
      mood: 'sleepy',
      says: { az: 'heç kim.', en: 'nobody.' },
      example: maker('juice', 'none'),
      meaning: {
        az: 'şirə üçün `case` yoxdur, ona görə `default` işləyir.',
        en: 'there is no `case` for juice, so `default` runs.',
      },
      Picture: ToDefault,
    },
    {
      label: { az: 'bir cavab, iki `case`', en: 'two `case`s, one answer' },
      mood: 'happy',
      says: { az: 'eynidir.', en: 'same.' },
      example: csharp('string drink = "herbal";\nswitch (drink)\n{\n    case "tea":\n    case "herbal":\n        Console.WriteLine("samo");\n        break;\n    default:\n        Console.WriteLine("none");\n        break;\n}', 'samo'),
      meaning: {
        az: 'iki `case` alt-alta durub, aralarında kod yoxdur. onda ikisi də eyni kodu işlədir.',
        en: 'two `case`s stand under each other with no code between them. then both of them run the same code.',
      },
      Picture: TwoLabels,
    },
    {
      label: { az: '`break`-i unut', en: 'forget the `break`' },
      mood: 'shocked',
      says: { az: 'çıxış?', en: 'exit?' },
      example: csharp('string drink = "tea";\nswitch (drink)\n{\n    case "tea":\n        Console.WriteLine("samo");\n    case "coffee":\n        Console.WriteLine("lale");\n        break;\n}', "error CS0163: Control cannot fall through from one case label ('case \"tea\":') to another"),
      meaning: {
        az: '“fall through” bir `case`-dən o birinə düşmək deməkdir. JavaScript, C və Java-da buna icazə var, C#-da isə compiler dayandırır.',
        en: 'to “fall through” is to drop from one `case` into the next. JavaScript, C and Java allow it, but in C# the compiler stops you.',
      },
      Picture: NoBreak,
    },
  ],
}

const switchExpression: Part = {
  title: { az: 'switch expression: seçimdən dəyər alınır', en: 'the switch expression: choosing gives a value' },
  paragraphs: [
    {
      az: 'çox vaxt `switch` bir iş görmür, bir dəyər seçir. bunun üçün qısa forması var: `dəyişən switch { ... }`. ona switch expression deyilir, çünki özü bir dəyər verir və onu dərhal dəyişənə yaza bilərsən.',
      en: 'very often a `switch` does no work, it only picks a value. there is a short form for that: `variable switch { ... }`. it is called a switch expression because it gives a value, and you can put it straight into a variable.',
    },
    {
      az: '`=>` işarəsinin solunda “nə olsa”, sağında “cavab nədir” durur. `case`, `break` yazılmır. `_` “qalan hər şey” deməkdir, yəni buranın `default`-u. sonda `;` olur, çünki bu, bütöv bir statement-dir.',
      en: 'left of the `=>` stands what to look for, right of it the answer. there is no `case` and no `break`. `_` means “anything else”, the `default` of this form. there is a `;` at the end, because all of it is one statement.',
    },
    {
      az: 'solda `< 5` kimi müqayisə də yaza bilərsən. sətirlər yuxarıdan aşağı yoxlanır, birinci uyğun gələn qazanır.',
      en: 'on the left you can also write a comparison like `< 5`. the lines are tried from top to bottom, and the first one that fits wins.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud özünü seçim maşını elan edib. nə verək?', en: 'noxud claims to be a choosing machine. what goes in?' },
  choices: [
    {
      label: same('`"tea"`'),
      mood: 'smug',
      says: { az: 'çay girdi, samo çıxdı. mən dahiyəm.', en: 'tea goes in, samo comes out. i am a genius.' },
      example: csharp('string drink = "tea";\nstring who = drink switch\n{\n    "tea" => "samo",\n    "coffee" => "lale",\n    _ => "none"\n};\nConsole.WriteLine(who);', 'samo'),
      meaning: {
        az: '`"tea"` birinci sətrə uyğundur, bütün ifadənin dəyəri `"samo"` olur və `who`-ya yazılır.',
        en: '`"tea"` fits the first line, so the value of the whole expression is `"samo"`, and it goes into `who`.',
      },
      Picture: WhoMakesIt,
    },
    {
      label: same('`guests = 7`'),
      mood: 'happy',
      says: { az: 'yeddi qonaq? doludur! özüm saydım.', en: 'seven guests? full! i counted them myself.' },
      example: csharp('int guests = 7;\nstring size = guests switch\n{\n    0 => "empty",\n    < 5 => "calm",\n    _ => "full"\n};\nConsole.WriteLine(size);', 'full'),
      meaning: {
        az: '7 0 deyil, 5-dən kiçik də deyil. qalır `_`, o hər şeyi tutur.',
        en: '7 is not 0, and it is not less than 5. that leaves `_`, which catches everything.',
      },
      Picture: HowFull,
    },
    {
      label: { az: '`_` olmadan, `"juice"`', en: '`"juice"`, without `_`' },
      mood: 'crying',
      says: { az: 'şirə?! mənə şirədən danışmamışdılar!', en: 'juice?! nobody told me about juice!' },
      example: csharp('string drink = "juice";\nstring who = drink switch\n{\n    "tea" => "samo",\n    "coffee" => "lale"\n};\nConsole.WriteLine(who);', 'Unhandled exception. System.Runtime.CompilerServices.SwitchExpressionException: Non-exhaustive switch expression failed to match its input.'),
      meaning: {
        az: 'ifadə mütləq bir dəyər verməlidir, verməyə isə heç nə tapmadı, ona görə proqram dayandı. `switch` statement-də belə olmur, o, heç nə etmədən keçir. compiler bu barədə əvvəlcədən warning göstərir.',
        en: 'the expression has to give a value and found none, so the program stopped. a `switch` statement would just do nothing here. the compiler warns you about this before you run it.',
      },
      Picture: NoArm,
    },
    {
      label: { az: 'geniş şərt yuxarıda', en: 'the wide one on top' },
      mood: 'shocked',
      says: { az: 'körpələr pulsuz sətrə heç vaxt çatmır ki!', en: 'but the babies never get to the free line!' },
      example: csharp('int age = 4;\nstring price = age switch\n{\n    < 18 => "half",\n    < 6 => "free",\n    _ => "full"\n};\nConsole.WriteLine(price);', 'error CS8510: The pattern is unreachable. It has already been handled by a previous arm of the switch expression or it is impossible to match.'),
      meaning: {
        az: '6-dan kiçik hər ədəd 18-dən də kiçikdir, ona görə ikinci sətrə heç nə çata bilməz (unreachable). compiler bunu görüb dayandırır. dar şərti yuxarıya qoy.',
        en: 'every number below 6 is also below 18, so nothing can ever reach the second line: it is unreachable. the compiler sees that and stops you. put the narrow one on top.',
      },
      Picture: NeverReached,
    },
  ],
}

const whileAndDo: Part = {
  title: { az: '`while` və `do`: əvvəl sual, yoxsa əvvəl iş?', en: '`while` and `do`: ask first, or work first?' },
  paragraphs: [
    {
      az: 'dövr (loop) eyni bloku təkrar-təkrar işlədir. ideyanın özü “dövrlər: təkrarlanan addımlar” dərsindədir, burada C#-da necə yazıldığına baxırıq.',
      en: 'a loop runs the same block again and again. the idea itself belongs to the lesson “loops: iterative constructs”, and here we look at how C# writes it.',
    },
    {
      az: '`while (şərt)` hər dəfə blokdan əvvəl soruşur: `true`-dursa, blok işləyir, `false`-dursa, dövr bitir. `do { ... } while (şərt);` isə əvvəl işi görür, sonra soruşur. ona görə `do` ən azı bir dəfə işləyir və sonunda `;` var.',
      en: '`while (condition)` asks before every round: on `true` the block runs, on `false` the loop is over. `do { ... } while (condition);` works first and asks afterwards. so a `do` always runs at least once, and it ends with a `;`.',
    },
    {
      az: 'blokun içində nəsə şərti dəyişməlidir. dəyişməsə, dövr heç vaxt bitmir. belə proqramı terminalda ctrl + c ilə dayandırırlar.',
      en: 'something inside the block has to change the condition. otherwise the loop never ends. you stop such a program in the terminal with ctrl + c.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'gecə növbəsi, lavabo. çirkli stəkan neçədir?', en: 'night shift, at the sink. how many dirty glasses are there?' },
  choices: [
    {
      label: same('`while`, 3'),
      mood: 'sleepy',
      says: { az: 'iki qaldı… bir qaldı… yatmağa getdim.', en: 'two left… one left… off to bed.' },
      example: csharp('int dirty = 3;\nwhile (dirty > 0)\n{\n    dirty--;\n    Console.WriteLine(dirty);\n}', '2\n1\n0'),
      meaning: {
        az: 'sual dörd dəfə verildi: 3, 2 və 1 üçün `true`, 0 üçün `false`. blok üç dəfə işlədi, `dirty--` hər dəfə bir azaltdı.',
        en: 'the question was asked four times: `true` for 3, 2 and 1, and `false` for 0. the block ran three times, and `dirty--` took one away each time.',
      },
      Picture: ThreeRounds,
    },
    {
      label: same('`while`, 0'),
      mood: 'happy',
      says: { az: 'heç nə yoxdur? ən gözəl gecə!', en: 'nothing to wash? best night ever!' },
      example: csharp('int dirty = 0;\nwhile (dirty > 0)\n{\n    dirty--;\n    Console.WriteLine(dirty);\n}\nConsole.WriteLine("done");', 'done'),
      meaning: {
        az: 'birinci cavab elə `false`-dur, ona görə blok bir dəfə də işləmədi. `while` üçün bu, normaldır.',
        en: 'the very first answer is `false`, so the block did not run even once. for a `while` that is perfectly normal.',
      },
      Picture: NoRound,
    },
    {
      label: same('`do`, 0'),
      mood: 'furious',
      says: { az: 'təmiz stəkanı niyə yudum mən?!', en: 'why did i just wash a clean glass?!' },
      example: csharp('int dirty = 0;\ndo\n{\n    Console.WriteLine("wash");\n    dirty--;\n}\nwhile (dirty > 0);\nConsole.WriteLine(dirty);', 'wash\n-1'),
      meaning: {
        az: '`do` şərtə baxmadan bir dəfə işlədi və `dirty` -1 oldu. sual yalnız bundan sonra verildi. iş heç lazım olmaya bilərsə, `while` yaz.',
        en: '`do` ran once without looking at the condition, and `dirty` became -1. the question came only after that. when there may be nothing to do, write a `while`.',
      },
      Picture: WashedFirst,
    },
  ],
}

const forAndForeach: Part = {
  title: { az: '`for` sayır, `foreach` gəzir', en: '`for` counts, `foreach` walks through' },
  paragraphs: [
    {
      az: 'neçə dəfə təkrarlanacağını bilirsənsə, `for` yaz. mötərizədə üç hissə var, aralarında `;`: başlanğıc, şərt, addım. `for (int i = 1; i <= 3; i++)` belə oxunur: 1-dən başla, 3-ə qədər get, hər dəfə bir artır.',
      en: 'when you know how many rounds you want, write a `for`. there are three things in the parentheses with a `;` between them: the start, the condition and the step. read `for (int i = 1; i <= 3; i++)` as: start at 1, go on up to 3, add one each time.',
    },
    {
      az: 'sıra belədir: başlanğıc bir dəfə işləyir, sonra hər dövrədə şərt, blok, addım. `i++` blokdan sonra işləyir, əvvəl yox.',
      en: 'the order is: the start runs once, and then every round is condition, block, step. the `i++` runs after the block, not before it.',
    },
    {
      az: '`foreach` saymır. o, bir neçə şeydən ibarət olan dəyərin içini başdan sona gəzir. mətn, məsələn, hərflərdən ibarətdir. “C#-da array-lər” dərsində ona çox ehtiyacın olacaq.',
      en: '`foreach` does not count. it takes a value that is made of several things and visits them from first to last. a text, for example, is made of characters. you will need it a lot in the lesson “arrays in C#”.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo stəkanları necə saysın?', en: 'how should samo count the glasses?' },
  choices: [
    {
      label: same('`i = 1; i <= 3`'),
      mood: 'happy',
      says: { az: 'bir, iki, üç. süzdüm, bitdi.', en: 'one, two, three. poured and done.' },
      example: csharp('for (int i = 1; i <= 3; i++)\n{\n    Console.WriteLine(i);\n}', '1\n2\n3'),
      meaning: {
        az: '`i` 4 olanda `4 <= 3` `false` verir və dövr bitir. blok üç dəfə işlədi.',
        en: 'when `i` gets to 4, `4 <= 3` is `false`, and the loop is over. the block ran three times.',
      },
      Picture: OneToThree,
    },
    {
      label: same('`i = 0; i < 3`'),
      mood: 'smug',
      says: { az: 'proqramçı kimi sayıram: sıfır, bir, iki.', en: 'i count like a programmer: zero, one, two.' },
      example: csharp('for (int i = 0; i < 3; i++)\n{\n    Console.WriteLine(i);\n}', '0\n1\n2'),
      meaning: {
        az: 'yenə üç dövrə var, amma ədədlər 0-dan başlayır və 3 yazılmır. C#-da ən çox bu forma işlənir: `< 3` birbaşa “3 dəfə” deməkdir.',
        en: 'it is three rounds again, but the numbers start at 0, and 3 is not printed. this is the most common form in C#: `< 3` tells you “3 times”.',
      },
      Picture: ZeroToTwo,
    },
    {
      label: same('`foreach`, `"tea"`'),
      mood: 'calm',
      says: { az: 'hərf-hərf içirəm. ləzzətlidir.', en: 'i drink it letter by letter. delicious.' },
      example: csharp('string word = "tea";\nforeach (char letter in word)\n{\n    Console.WriteLine(letter);\n}', 't\ne\na'),
      meaning: {
        az: 'hər dövrədə `letter` növbəti hərfi alır. nə sayğac var, nə şərt: hərflər bitəndə dövr özü bitir.',
        en: 'in every round `letter` gets the next character. there is no counter and no condition: the loop ends when the characters do.',
      },
      Picture: EveryLetter,
    },
    {
      label: { az: '`i`-ni dövrdən sonra oxu', en: 'read `i` after the loop' },
      mood: 'shocked',
      says: { az: 'neçə süzdüyümü unutdum… `i` hanı?', en: 'i forgot how many i poured… where is `i`?' },
      example: csharp('for (int i = 1; i <= 3; i++)\n{\n    Console.WriteLine(i);\n}\nConsole.WriteLine(i);', "error CS0103: The name 'i' does not exist in the current context"),
      meaning: {
        az: 'mötərizədə yaranan `i`-nin scope-u yalnız dövrdür. bunun yaxşı tərəfi də var: növbəti `for`-da `int i`-ni rahat yenidən yaza bilərsən.',
        en: 'the scope of an `i` made in the parentheses is the loop only. that is handy too: your next `for` can use `int i` again.',
      },
      Picture: CounterGone,
    },
  ],
}

const breakAndContinue: Part = {
  title: { az: '`break` çıxır, `continue` atlayır', en: '`break` leaves, `continue` skips' },
  paragraphs: [
    {
      az: '`break`-i `switch`-dən tanıyırsan. dövrdə də eyni işi görür: dövr orada bitir, qalan təkrarlar olmur. məsələn, axtardığını tapdınsa, daha axtarmağa dəyməz.',
      en: 'you know `break` from the `switch`. it does the same in a loop: the loop ends right there, and the remaining rounds don’t happen. if you have found what you were looking for, why go on?',
    },
    {
      az: '`continue` isə dövrü bitirmir. yalnız bu dövrənin qalanını buraxıb növbətiyə keçir. `for`-da bu vaxt `i++` yenə işləyir.',
      en: '`continue` does not end the loop. it only drops the rest of this round and goes to the next one. in a `for` the `i++` still runs.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'beş stəkan var, üçüncü xəzrinin xoşuna gəldi.', en: 'there are five glasses, and xəzri likes the third one.' },
  choices: [
    {
      label: same('`break`'),
      mood: 'smug',
      says: { az: 'üçüncünü götürüb qaçdım. bağlayın!', en: 'took the third one and ran. close the shop!' },
      example: csharp('for (int i = 1; i <= 5; i++)\n{\n    if (i == 3)\n    {\n        break;\n    }\n    Console.WriteLine(i);\n}\nConsole.WriteLine("closed");', '1\n2\nclosed'),
      meaning: {
        az: '`i` 3 olanda dövr bitdi: nə 3, nə 4, nə 5 yazıldı. proqram isə dayanmadı, dövrdən sonrakı sətrə keçdi. `break` `if`-dən yox, dövrdən çıxarır.',
        en: 'the loop ended when `i` was 3, so 3, 4 and 5 were never printed. the program itself did not stop, it went on after the loop. a `break` leaves the loop, not the `if`.',
      },
      Picture: StopsAtThree,
    },
    {
      label: same('`continue`'),
      mood: 'happy',
      says: { az: 'birini götürdüm, siz davam edin!', en: 'i only took one, please carry on!' },
      example: csharp('for (int i = 1; i <= 5; i++)\n{\n    if (i == 3)\n    {\n        continue;\n    }\n    Console.WriteLine(i);\n}', '1\n2\n4\n5'),
      meaning: {
        az: 'yalnız 3 buraxıldı: həmin dövrədə `Console.WriteLine`-a çatmadıq. sonra dövr 4-lə davam etdi.',
        en: 'only 3 is missing: that round never got to the `Console.WriteLine`. then the loop went on with 4.',
      },
      Picture: JumpsOverThree,
    },
    {
      label: { az: '`break`, dövrün içində dövr', en: '`break`, a loop inside a loop' },
      mood: 'shocked',
      says: { az: 'bu masadan qovdular, o biri masa qaldı!', en: 'thrown out at one table, but there is another!' },
      example: csharp('for (int table = 1; table <= 2; table++)\n{\n    for (int glass = 1; glass <= 3; glass++)\n    {\n        if (glass == 2)\n        {\n            break;\n        }\n        Console.WriteLine(table);\n    }\n}', '1\n2'),
      meaning: {
        az: 'adi `break` yalnız ən yaxın dövrdən və ya `switch`-dən çıxır. içəridəki dövr hər masada bir stəkandan sonra bitdi, çöldəki isə iki masanı da gəzdi.',
        en: 'a plain `break` only leaves the nearest loop or `switch` around it. the inner loop ended after one glass at each table, and the outer one still visited both tables.',
      },
      Picture: OnlyInner,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'odd-ones', idea: 'break',
    example: csharp('for (int n = 1; n <= 6; n++)\n{\n    if (n % 2 == 0)\n    {\n        continue;\n    }\n    Console.WriteLine(n);\n}', '1\n3\n5'),
    explanation: {
      az: 'cüt ədədlərdə `continue` dövrənin qalanını buraxır, ona görə yalnız təklər yazılır.',
      en: 'for even numbers `continue` drops the rest of the round, so only the odd ones are printed.',
    },
  },
  {
    kind: 'output', id: 'sugar-goes', idea: 'while',
    example: csharp('int sugar = 10;\nwhile (sugar > 4)\n{\n    sugar -= 3;\n}\nConsole.WriteLine(sugar);', '4'),
    explanation: {
      az: '10, 7, 4. `4 > 4` `false` verir, dövr bitir və son dəyər yazılır.',
      en: '10, 7, 4. `4 > 4` is `false`, so the loop ends, and the last value is printed.',
    },
  },
  {
    kind: 'output', id: 'do-once', idea: 'while',
    example: csharp('int guests = 9;\ndo\n{\n    guests++;\n}\nwhile (guests < 5);\nConsole.WriteLine(guests);', '10'),
    explanation: {
      az: '`do` əvvəl işləyir: 10. sonra `10 < 5` `false` verir. `while` olsaydı, 9 qalardı.',
      en: '`do` works first: 10. then `10 < 5` is `false`. with a `while` it would have stayed 9.',
    },
  },
  {
    kind: 'output', id: 'second-floor', idea: 'switch',
    example: csharp('int floor = 2;\nint price = 1;\nswitch (floor)\n{\n    case 1:\n        price = 2;\n        break;\n    case 2:\n        price += 4;\n        break;\n}\nConsole.WriteLine(price);', '5'),
    explanation: {
      az: 'yalnız `case 2` işləyir: `1 + 4`. `default` yoxdur və burada lazım da deyil.',
      en: 'only `case 2` runs: `1 + 4`. there is no `default`, and it is not needed here.',
    },
  },
  {
    kind: 'output', id: 'afternoon', idea: 'switch',
    example: csharp('int hour = 14;\nint price = hour switch\n{\n    < 12 => 2,\n    < 18 => 3,\n    _ => 5\n};\nConsole.WriteLine(price * 2);', '6'),
    explanation: {
      az: '14 12-dən kiçik deyil, 18-dən kiçikdir. ifadənin dəyəri 3 olur, sonra o, 2-yə vurulur.',
      en: '14 is not less than 12, but it is less than 18. the value of the expression is 3, and then it is multiplied by 2.',
    },
  },
  {
    kind: 'choice', id: 'where-is-last', idea: 'scope',
    question: { az: 'bu kod niyə işə düşmür?', en: 'why does this code not start?' },
    example: { language: 'csharp', code: 'for (int i = 1; i <= 3; i++)\n{\n    int last = i * 10;\n}\nConsole.WriteLine(last);' },
    options: [
      { az: '`last` dövrün blokunda yaranıb, çöldə görünmür', en: '`last` was made in the block of the loop and can’t be seen outside' },
      { az: '`last` üç dəfə yaranır, bir ada isə bir dəfə icazə var', en: '`last` is made three times, and a name can only be used once' },
      { az: '`i` mötərizədə yaranıb, ona görə blokda oxunmur', en: '`i` was made in the parentheses and can’t be read in the block' },
      { az: '`last` yalnız dövr `break` ilə bitəndə yadda qalır', en: '`last` is only remembered when the loop ends with a `break`' },
    ],
    explanation: {
      az: 'dövrdən sonra lazımdırsa, `int last = 0;` sətrini dövrdən əvvəl yaz, blokda isə yalnız dəyərini dəyiş.',
      en: 'if you need it after the loop, write `int last = 0;` before the loop, and only change its value in the block.',
    },
  },
  {
    kind: 'choice', id: 'steps-of-for', idea: 'for',
    question: { az: '`for (int i = 0; i < 4; i++)` dövründə `i++` nə vaxt işləyir?', en: 'when does the `i++` run in `for (int i = 0; i < 4; i++)`?' },
    options: [
      { az: 'hər dövrədə, blokdan sonra', en: 'in every round, after the block' },
      { az: 'hər dövrədə, blokdan əvvəl', en: 'in every round, before the block' },
      { az: 'bir dəfə, dövr başlayanda', en: 'once, when the loop starts' },
      { az: 'bir dəfə, dövr bitəndə', en: 'once, when the loop ends' },
    ],
    explanation: {
      az: 'sıra belədir: şərt, blok, addım. ona görə birinci dövrədə `i` hələ 0-dır.',
      en: 'the order is condition, block, step. that is why `i` is still 0 in the first round.',
    },
  },
  {
    kind: 'choice', id: 'no-match', idea: 'switch',
    question: { az: 'switch expression-da heç bir sətir uyğun gəlmir, `_` də yazılmayıb. nə baş verir?', en: 'in a switch expression no line fits, and there is no `_`. what happens?' },
    options: [
      { az: 'proqram exception ilə dayanır', en: 'the program stops with an exception' },
      { az: 'ifadənin dəyəri 0 olur', en: 'the value of the expression is 0' },
      { az: 'sonuncu sətrin cavabı götürülür', en: 'the answer of the last line is used' },
      { az: 'heç nə olmur, proqram davam edir', en: 'nothing, the program simply goes on' },
    ],
    explanation: {
      az: 'ifadə dəyər verməlidir. verə bilmirsə, `SwitchExpressionException` yaranır. ona görə sonda `_` yaz.',
      en: 'an expression has to give a value. when it can’t, you get a `SwitchExpressionException`. so end it with a `_`.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-while-do', idea: 'while',
    question: { az: '`while` ilə `do ... while` arasında fərq nədir?', en: 'what is the difference between `while` and `do ... while`?' },
    options: [
      { az: '`while` blokdan əvvəl soruşur, `do` sonra, ona görə `do` ən azı bir dəfə işləyir', en: '`while` asks before the block, `do` asks after it, so a `do` runs at least once' },
      { az: '`do` blokdan əvvəl soruşur, `while` sonra, ona görə `while` ən azı bir dəfə işləyir', en: '`do` asks before the block, `while` asks after it, so a `while` runs at least once' },
      { az: '`while` ədədlərlə işləyir, `do` isə mətnin hərflərini bir-bir gəzir', en: '`while` works with numbers, and `do` visits the characters of a text one by one' },
    ],
    explanation: { az: 'şərt əvvəldən `false`-dursa, `while` heç işləmir, `do` isə bir dəfə işləyir.', en: 'when the condition is `false` from the start, a `while` never runs, and a `do` runs once.' },
  },
  {
    kind: 'choice', id: 'k-break-continue', idea: 'break',
    question: { az: '`break` ilə `continue` dövrdə nə ilə fərqlənir?', en: 'how do `break` and `continue` differ in a loop?' },
    options: [
      { az: '`break` dövrü bitirir, `continue` növbəti dövrəyə keçir', en: '`break` ends the loop, `continue` goes to the next round' },
      { az: '`break` proqramı bitirir, `continue` yalnız dövrü bitirir', en: '`break` ends the program, `continue` only ends the loop' },
      { az: '`break` növbəti dövrəyə keçir, `continue` dövrü bitirir', en: '`break` goes to the next round, `continue` ends the loop' },
    ],
    explanation: { az: '`break`-dən sonra proqram dövrdən sonrakı sətirdən davam edir.', en: 'after a `break` the program goes on with the line after the loop.' },
  },
  {
    kind: 'choice', id: 'k-switches', idea: 'switch',
    question: { az: 'switch expression `switch` statement-dən nə ilə fərqlənir?', en: 'how is a switch expression different from a `switch` statement?' },
    options: [
      { az: 'expression bir dəyər verir, statement isə uyğun kodu işlədir', en: 'an expression gives a value, a statement runs the code that fits' },
      { az: 'expression yalnız ədədlərlə, statement yalnız mətnlə işləyir', en: 'an expression only takes numbers, a statement only takes text' },
      { az: 'expression dövrdür, statement isə bir dəfə işləyən seçimdir', en: 'an expression is a loop, a statement is a choice that runs once' },
    ],
    explanation: { az: 'ona görə `string who = drink switch { ... };` yazmaq olur. statement-i isə dəyişənə yazmaq olmaz.', en: 'that is why you can write `string who = drink switch { ... };`. you can’t put a statement into a variable.' },
  },
  {
    kind: 'choice', id: 'k-scope', idea: 'scope',
    question: { az: 'scope nədir?', en: 'what is a scope?' },
    options: [
      { az: 'kodun dəyişənin göründüyü hissəsi', en: 'the part of the code where a variable can be seen' },
      { az: 'dəyişənin saxlaya bildiyi ən böyük dəyər', en: 'the biggest value that a variable can hold' },
      { az: 'dövrün neçə dəfə təkrarlanacağı', en: 'how many times a loop is going to repeat' },
    ],
    explanation: { az: 'blokda yaranan dəyişən yalnız o blokda və onun içindəki bloklarda görünür.', en: 'a variable made in a block can be seen in that block and in the blocks inside it.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'control flow statement-ləri hansı sətrin işləyəcəyini və neçə dəfə təkrarlanacağını seçir.',
    en: 'control flow statements decide which lines run, and how many times.',
  },
  opening: {
    cast: { left: 'nergiz', behind: 'xezri', right: 'dolma' },
    Props: WashingProps,
    shots: [
      { seconds: 2, speaker: 'nergiz', text: { az: 'çirkli stəkan olduqca yuyuram.', en: 'while there is a dirty glass, i wash.' }, moods: { nergiz: 'happy', dolma: 'sleepy' } },
      { seconds: 1.8, speaker: 'xezri', text: { az: 'içdim! buyur, bu da çirkli.', en: 'finished! here, another dirty one.' }, moods: { xezri: 'happy', dolma: 'sleepy' } },
      { seconds: 1.8, speaker: 'xezri', text: { az: 'bunu da içdim! və bunu!', en: 'and this one! and this one!' }, moods: { xezri: 'smug', nergiz: 'shocked', dolma: 'sleepy' } },
      { seconds: 2, speaker: 'nergiz', text: { az: 'bu dövr nə vaxt bitəcək?!', en: 'when does this loop end?!' }, moods: { nergiz: 'crying', xezri: 'happy' } },
      { seconds: 1.4, speaker: 'dolma', text: { az: 'break.', en: 'break.' }, moods: { nergiz: 'shocked', xezri: 'shocked' } },
      { seconds: 1.8, moods: { nergiz: 'furious', xezri: 'shocked', dolma: 'smug' } },
    ],
  },
  parts: [scope, switchStatement, switchExpression, whileAndDo, forAndForeach, breakAndContinue],
  mistakes: [
    {
      title: { az: '`for` sətrinin sonuna `;` qoymaq', en: 'putting a `;` after the `for` line' },
      wrong: csharp('int glasses = 0;\nfor (int i = 0; i < 3; i++);\n{\n    glasses++;\n}\nConsole.WriteLine(glasses);', '1'),
      right: csharp('int glasses = 0;\nfor (int i = 0; i < 3; i++)\n{\n    glasses++;\n}\nConsole.WriteLine(glasses);', '3'),
      why: {
        az: '`;` dövrü elə orada bitirir: üç dəfə heç nə təkrarlanır, blok isə sonra bir dəfə işləyir. bu, xəta deyil, compiler yalnız warning göstərir.',
        en: 'the `;` ends the loop right there: it repeats nothing three times, and the block runs once afterwards. this is not an error, the compiler only shows a warning.',
      },
    },
    {
      title: { az: 'cəmi dövrün içində yaratmaq', en: 'making the total inside the loop' },
      wrong: csharp('for (int i = 1; i <= 3; i++)\n{\n    int sum = 0;\n    sum += i;\n    Console.WriteLine(sum);\n}', '1\n2\n3'),
      right: csharp('int sum = 0;\nfor (int i = 1; i <= 3; i++)\n{\n    sum += i;\n    Console.WriteLine(sum);\n}', '1\n3\n6'),
      why: {
        az: 'blokdakı dəyişən hər dövrədə yenidən yaranır və yenə 0-dan başlayır. yadda qalmalı olanı dövrdən əvvəl yarat.',
        en: 'a variable in the block is made again in every round and starts at 0 again. make whatever has to be remembered before the loop.',
      },
    },
    {
      title: { az: '`foreach`-in dəyişənini dəyişmək', en: 'changing the variable of a `foreach`' },
      wrong: csharp('foreach (char letter in "tea")\n{\n    letter = \'x\';\n}', "error CS1656: Cannot assign to 'letter' because it is a 'foreach iteration variable'"),
      right: csharp('foreach (char letter in "tea")\n{\n    char other = letter;\n    if (other == \'a\')\n    {\n        other = \'n\';\n    }\n    Console.Write(other);\n}', 'ten'),
      why: {
        az: '`foreach` sənə hər şeyi yalnız oxumaq üçün verir. başqa dəyər lazımdırsa, onu öz dəyişəninə köçür.',
        en: '`foreach` hands you each thing for reading only. if you need another value, copy it into a variable of your own.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'blokda yaranan dəyişən blokdan çöldə görünmür: bu, scope-dur', en: 'a variable made in a block can’t be seen outside it: that is scope' },
      { az: '`switch` bir dəyəri hazır `case`-lərlə tutuşdurur, `break` çıxarır, `default` qalanlar üçündür', en: '`switch` compares one value with fixed `case`s, `break` leaves it, `default` is for the rest' },
      { az: 'switch expression dəyər verir: `x switch { 1 => "a", _ => "b" }`', en: 'a switch expression gives a value: `x switch { 1 => "a", _ => "b" }`' },
      { az: '`while` əvvəl soruşur, `do` əvvəl işləyir (ən azı bir dəfə)', en: '`while` asks first, `do` works first (at least once)' },
      { az: '`for (başlanğıc; şərt; addım)` sayır, `foreach` hər şeyi bir-bir gəzir', en: '`for (start; condition; step)` counts, `foreach` visits every single thing' },
      { az: '`break` dövrü bitirir, `continue` növbəti dövrəyə keçir', en: '`break` ends the loop, `continue` goes to the next round' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'hər müştəri bir iş danışır. ona uyğun C# sözünü ver.', en: 'every customer describes a job. give them the C# word that fits.' },
    customers: [
      { who: 'samo', order: { az: 'düz on stəkan süzəcəyəm, birdən ona qədər sayıram.', en: 'i pour exactly ten glasses and count from one to ten.' }, answers: [same('`for`'), same('`switch`'), same('`break`')] },
      { who: 'nergiz', order: { az: 'çirkli stəkan olduqca yuyuram. bəlkə heç biri yoxdur, onda heç başlamıram.', en: 'i wash as long as there are dirty glasses. if there are none, i don’t even start.' }, answers: [same('`while`'), same('`do`'), same('`switch`')] },
      { who: 'noxud', order: { az: 'içməlinin adı bir dənədir, hazır cavabım isə dörd dənə.', en: 'one name of a drink, and four ready answers to choose from.' }, answers: [same('`switch`'), same('`while`'), same('`continue`')] },
      { who: 'kamran', order: { az: 'şübhəlinin adını hərf-hərf oxu. saymağa ehtiyac yoxdur.', en: 'read the name of my suspect letter by letter. no counting needed.' }, answers: [same('`foreach`'), same('`switch`'), same('`break`')] },
      { who: 'lale', order: { az: 'əvvəl bir dəfə dadıram, sonra soruşuram: bir də lazımdır?', en: 'i taste it once first, and then i ask: one more time?' }, answers: [same('`do`'), same('`while`'), same('`foreach`')] },
      { who: 'xezri', order: { az: 'dövrdəyik. bu stəkanı burax, növbətiyə keç!', en: 'we are in a loop. skip this glass and go to the next one!' }, answers: [same('`continue`'), same('`break`'), same('`do`')] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: selection statements (if, switch)', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/selection-statements' },
    { title: 'Microsoft Learn: switch expression', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/switch-expression' },
    { title: 'Microsoft Learn: iteration statements (for, foreach, do, while)', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/iteration-statements' },
    { title: 'Microsoft Learn: jump statements (break, continue)', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/jump-statements' },
  ],
}
