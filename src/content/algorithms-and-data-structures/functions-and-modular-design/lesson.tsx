import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  BuiltFromParts, CalledOnce, CalledTwice, CopyGoesIn, NameNotFound, NeverCalled, NoArgument,
  NothingComesBack, OnePlace, OpeningProps, ReturnedToNobody, TenTeas, ThreeCopies, ThreeTeas, TwoReturned,
  ValueComesBack,
} from './pictures'

// Code with functions. The engine can't run it, so the output comes from a real run with dotnet.
const ran = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// Five copies of one recipe, and the correction reaches only four of them.
const opening: Scene = {
  cast: { left: 'kamran', behind: 'nergiz', right: 'samo' },
  Props: OpeningProps,
  shots: [
    {
      seconds: 2.4, speaker: 'nergiz', moods: { nergiz: 'happy', samo: 'calm' },
      text: { az: 'resepti beş masa üçün beş dəfə yazdım.', en: 'i wrote the recipe five times, one per table.' },
    },
    {
      seconds: 2, speaker: 'kamran', moods: { kamran: 'crying', nergiz: 'shocked' },
      text: { az: '9 dəqiqə dəmləmisiniz? zəhərdir!', en: 'brewed for 9 minutes? this is poison!' },
    },
    {
      seconds: 2, speaker: 'nergiz', moods: { nergiz: 'smug', kamran: 'crying' },
      text: { az: 'düzəltdim: 5 dəqiqə. dörd kağızda.', en: 'fixed: 5 minutes. on four papers.' },
    },
    {
      seconds: 1.8, speaker: 'kamran', moods: { kamran: 'furious', nergiz: 'shocked', samo: 'sleepy' },
      text: { az: 'beşinci mənim idi.', en: 'the fifth one was mine.' },
    },
    {
      seconds: 2.2, speaker: 'samo', moods: { samo: 'smug', nergiz: 'happy', kamran: 'loving' },
      text: { az: 'resept bir dənə olsun, hamı ona baxsın.', en: 'keep one recipe, and let everybody use it.' },
    },
  ],
}

const makeTea = '\n\nvoid MakeTea()\n{\n    Console.WriteLine("boil");\n    Console.WriteLine("pour");\n}'

const define: Part = {
  title: { az: 'funksiya: adı olan addımlar', en: 'a function: steps with a name' },
  paragraphs: [
    {
      az: 'funksiya bir iş görən addımlara verilən addır. addımları bir dəfə yazırsan, sonra adını çəkəndə hamısı işləyir. samonun resepti kimi: “çay dəmlə” deyirik, qalanını özü bilir.',
      en: 'a function is a name for some steps that do one job. you write the steps once, and saying the name runs them all. like samo\'s recipe: we say “make tea”, and samo knows the rest.',
    },
    {
      az: '`void MakeTea()` və ondan sonrakı `{ }` funksiyanı təsvir edir, buna definition deyilir. `MakeTea();` isə onu çağırır, bu da call-dur. `void`-un nə olduğunu 3-cü hissədə görəcəksən.',
      en: '`void MakeTea()` and the `{ }` after it describe the function: this is the definition. `MakeTea();` runs it: this is a call. part 3 explains what `void` is.',
    },
    {
      az: '`Console.WriteLine(...);` də funksiyadır, onu başqaları yazıb: mötərizədəkini ekrana çıxarır. `;` addımın sonudur. C# belə funksiyalara method deyir, ətraflısı C# əsaslarının “method-lar və parametrlər” dərsindədir.',
      en: '`Console.WriteLine(...);` is a function too, written by somebody else: it prints what is between the parentheses. the `;` ends a step. C# calls such functions methods, and there is more in the lesson “methods and parameters” of C# fundamentals.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samonu neçə dəfə çağıraq?', en: 'how many times should we call samo?' },
  choices: [
    {
      label: { az: 'bir dəfə', en: 'once' },
      mood: 'happy',
      says: { az: 'çağırdın? gəldim. qaynatdım, süzdüm.', en: 'you called? boiled it, poured it.' },
      example: ran(`MakeTea();${makeTea}`, 'boil\npour'),
      meaning: {
        az: 'proqram `MakeTea();` sətrinə çatanda funksiyanın içinə keçir, addımları yerinə yetirir və çağırıldığı yerə qayıdır.',
        en: 'at the line `MakeTea();` the program goes into the function, follows its steps, and comes back to where it was called.',
      },
      Picture: CalledOnce,
    },
    {
      label: { az: 'iki dəfə', en: 'twice' },
      mood: 'calm',
      says: { az: 'bir də? resept elə həmin reseptdir.', en: 'again? the recipe is still the same.' },
      example: ran(`MakeTea();\nMakeTea();${makeTea}`, 'boil\npour\nboil\npour'),
      meaning: {
        az: 'addımlar bir dəfə yazılıb, iki dəfə işləyib. təkrar yazmaq əvəzinə təkrar çağırırıq.',
        en: 'the steps are written once and run twice. we do not write them again, we call them again.',
      },
      Picture: CalledTwice,
    },
    {
      label: { az: 'heç çağırma', en: 'never' },
      mood: 'asleep',
      says: { az: 'xrrr... məni çağıran olmadı...', en: 'zzz... nobody called me...' },
      example: ran(makeTea.trim(), ''),
      meaning: {
        az: 'təsvir hələ iş görmək deyil. definition resepti yalnız saxlayır, addımlar call olmadan işləmir.',
        en: 'describing is not doing. the definition only keeps the recipe, and without a call the steps never run.',
      },
      Picture: NeverCalled,
    },
  ],
}

const printPrice = '\n\nvoid PrintPrice(int teas)\n{\n    Console.WriteLine(teas * 2);\n}'

const parameters: Part = {
  title: { az: 'parametr: funksiyaya nə verirsən', en: 'parameters: what you hand in' },
  paragraphs: [
    {
      az: 'funksiya hər dəfə başqa dəyərlə işləyə bilər. bunun üçün mötərizədə parametr yazılır: `int teas` deyir ki, “mənə tam ədəd ver, içəridə adı `teas` olacaq”. bu, alqoritmin input-udur.',
      en: 'a function can work with another value each time. for that it has a parameter between its parentheses: `int teas` says “give me a whole number, and in here it is called `teas`”. this is the input of an algorithm.',
    },
    {
      az: '`PrintPrice(3)` çağıranda 3 `teas`-in içinə düşür. parametr təsvirdəki addır, argument isə çağıranda verdiyin dəyər: burada 3. bir çay 2 manatdır, `*` vurur. parametr bir neçə olsa, aralarında vergül qoyulur və dəyərlər həmin sıra ilə verilir.',
      en: 'when you call `PrintPrice(3)`, the 3 goes into `teas`. the parameter is the name in the definition, and the argument is the value you give in the call: the 3. a tea costs 2 manat, and `*` multiplies. if there are several parameters, put commas between them and give the values in the same order.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə neçə çayın qiymətini desin?', en: 'how many teas should lalə work out?' },
  choices: [
    {
      label: same('`PrintPrice(3)`'),
      mood: 'happy',
      says: { az: 'üç çay, altı manat.', en: 'three teas, six manat.' },
      example: ran(`PrintPrice(3);${printPrice}`, '6'),
      meaning: {
        az: 'argument 3-dür. funksiya işləyən müddətdə `teas` 3 olur və `3 * 2` çap edilir.',
        en: 'the argument is 3. while the function runs, `teas` is 3, and `3 * 2` is printed.',
      },
      Picture: ThreeTeas,
    },
    {
      label: { az: 'bir də `PrintPrice(10)`', en: 'and `PrintPrice(10)`' },
      mood: 'smug',
      says: { az: 'on çay da olar. qayda dəyişmir.', en: 'ten teas are fine too. same rule.' },
      example: ran(`PrintPrice(3);\nPrintPrice(10);${printPrice}`, '6\n20'),
      meaning: {
        az: 'hər call öz argumentini gətirir. ikinci dəfə `teas` 10-dur, birincinin 3-ü artıq yoxdur.',
        en: 'every call brings its own argument. the second time `teas` is 10, and the 3 of the first call is gone.',
      },
      Picture: TenTeas,
    },
    {
      label: same('`PrintPrice()`'),
      mood: 'shocked',
      says: { az: 'neçə çay? fikirlərini oxuya bilmirəm!', en: 'how many teas? i cannot read minds!' },
      example: ran(`PrintPrice();${printPrice}`, "error CS7036: There is no argument given that corresponds to the required parameter 'teas' of 'PrintPrice(int)'"),
      meaning: {
        az: 'funksiya bir dəyər istəyir, biz isə vermədik. C# deyir: `teas` parametri üçün argument yoxdur. kod işə düşmür.',
        en: 'the function wants a value, and we gave none. C# says: there is no argument for the parameter `teas`. the code does not start.',
      },
      Picture: NoArgument,
    },
  ],
}

const price = '\n\nint Price(int teas)\n{\n    return teas * 2;\n}'

const returning: Part = {
  title: { az: '`return`: funksiya cavab qaytarır', en: '`return`: the function gives an answer back' },
  paragraphs: [
    {
      az: 'çap edən funksiya cavabı ekrana yazır və unudur. `return` isə cavabı çağıran yerə qaytarır: onu dəyişənə qoya, toplaya, başqa funksiyaya verə bilərsən. bu, alqoritmin output-udur.',
      en: 'a function that prints puts the answer on the screen and forgets it. `return` hands the answer back to the place of the call: there you can put it into a variable, add it up or give it to another function. this is the output of an algorithm.',
    },
    {
      az: 'adın qabağındakı söz nə qaytarıldığını deyir: `int Price(...)` tam ədəd qaytarır, `void` isə “heç nə qaytarmıram” deməkdir. `return` funksiyanı elə orada bitirir, ondan sonrakı sətirlər işləmir.',
      en: 'the word before the name says what comes back: `int Price(...)` returns a whole number, and `void` means “i return nothing”. `return` also ends the function right there, and the lines after it do not run.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz cavabla nə etsin?', en: 'what should nərgiz do with the answer?' },
  choices: [
    {
      label: same('`Price(3) + Price(4)`'),
      mood: 'happy',
      says: { az: 'altı, səkkiz... iki masa, bir çek!', en: 'six, eight... two tables, one bill!' },
      example: ran(`int total = Price(3) + Price(4);\nConsole.WriteLine(total);${price}`, '14'),
      meaning: {
        az: 'hər call-un yerinə onun qaytardığı dəyər keçir: `6 + 8`. sonra 14 `total` dəyişəninə düşür.',
        en: 'the value that comes back takes the place of its call: `6 + 8`. then the 14 goes into the variable `total`.',
      },
      Picture: TwoReturned,
    },
    {
      label: same('`Price(3);`'),
      mood: 'sleepy',
      says: { az: 'cavabı dedim. eşidən oldu?', en: 'i told you the answer. anybody listening?' },
      example: ran(`Price(3);${price}`, ''),
      meaning: {
        az: 'funksiya işlədi və 6 qaytardı, amma heç kim onu götürmədi və 6 itdi. qaytarmaq çap etmək deyil.',
        en: 'the function ran and returned 6, but nobody took it, and it was lost. returning is not printing.',
      },
      Picture: ReturnedToNobody,
    },
    {
      label: { az: '`void`-dan cavab gözlə', en: 'expect an answer from `void`' },
      mood: 'shocked',
      says: { az: 'çekdə altı var, əlimdə isə heç nə!', en: 'the bill says six, my hands are empty!' },
      example: ran(`int total = PrintPrice(3);${printPrice}`, "error CS0029: Cannot implicitly convert type 'void' to 'int'"),
      meaning: {
        az: '`PrintPrice` yalnız çap edə bilər, geri heç nə vermir. deməli `total`-a qoymağa dəyər yoxdur və C# kodu işə salmır.',
        en: '`PrintPrice` can only print and gives nothing back. so there is no value for `total`, and C# does not run the code.',
      },
      Picture: NothingComesBack,
    },
  ],
}

const scope: Part = {
  title: { az: 'içəridəki içəridə qalır', en: 'what is inside stays inside' },
  paragraphs: [
    {
      az: 'funksiyanın parametrləri və içində açılan dəyişənlər yalnız orada yaşayır. bir dəyişənin göründüyü yerə scope deyilir. çöldəki kod içəridəkini görmür.',
      en: 'the parameters of a function and the variables made inside it only live there. the part of the code where a variable can be seen is called its scope. the code outside does not see what is inside.',
    },
    {
      az: '`int` verəndə funksiya dəyərin surətini alır. o, öz surətini dəyişir, səninki yerində qalır. dəyişikliyi almaq istəyirsənsə, onu `return` ilə qaytar və `=` ilə yerinə qoy.',
      en: 'when you hand in an `int`, the function gets a copy of the value. it changes its own copy, and yours stays as it was. if you want the change, `return` it and put it in place with `=`.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud funksiyanın içində bir qənd əlavə edir.', en: 'noxud adds a sugar cube inside the function.' },
  choices: [
    {
      label: { az: 'surəti dəyişir', en: 'changes the copy' },
      mood: 'shocked',
      says: { az: 'əlavə etdim də! niyə yenə beşdir?', en: 'but i did add one! why is it still five?' },
      example: ran('int sugar = 5;\nAddOne(sugar);\nConsole.WriteLine(sugar);\n\nvoid AddOne(int cubes)\n{\n    cubes = cubes + 1;\n}', '5'),
      meaning: {
        az: '`cubes` 5-in surətini aldı və 6 oldu. funksiya bitdi, `cubes` da yoxa çıxdı. `sugar`-a heç kim toxunmadı.',
        en: '`cubes` got a copy of the 5 and became 6. the function ended, and `cubes` was gone. nobody touched `sugar`.',
      },
      Picture: CopyGoesIn,
    },
    {
      label: { az: '`return` ilə qaytarır', en: 'hands it back with `return`' },
      mood: 'happy',
      says: { az: 'al, altı! özün yerinə qoy.', en: 'here, six! now put it in its place.' },
      example: ran('int sugar = 5;\nsugar = AddOne(sugar);\nConsole.WriteLine(sugar);\n\nint AddOne(int cubes)\n{\n    return cubes + 1;\n}', '6'),
      meaning: {
        az: 'funksiya 6 qaytarır, `sugar = ...` isə onu köhnə 5-in yerinə yazır. dəyişikliyi çöldəki kod özü edir.',
        en: 'the function returns 6, and `sugar = ...` puts it in the place of the old 5. the code outside makes the change itself.',
      },
      Picture: ValueComesBack,
    },
    {
      label: { az: '`cubes`-ı çöldə çap et', en: 'print `cubes` outside' },
      mood: 'smug',
      says: { az: 'cibimdə nə olduğunu deməyəcəyəm.', en: 'i will not tell what is in my pocket.' },
      example: ran('AddOne(5);\nConsole.WriteLine(cubes);\n\nvoid AddOne(int cubes)\n{\n    cubes = cubes + 1;\n}', "error CS0103: The name 'cubes' does not exist in the current context"),
      meaning: {
        az: '`cubes`-ın scope-u funksiyanın `{ }` hissəsidir. çöldə belə ad yoxdur, C# da elə bunu deyir. yaxşı cəhəti: iki funksiya eyni adı işlədə bilər, bir-birinə mane olmaz.',
        en: 'the scope of `cubes` is the `{ }` of the function. outside there is no such name, and C# says so. the good side: two functions can use the same name and never get in each other\'s way.',
      },
      Picture: NameNotFound,
    },
  ],
}

const modular: Part = {
  title: { az: 'böyük məsələni bölmək', en: 'cutting a big problem into pieces' },
  paragraphs: [
    {
      az: 'modullu dizayn (modular design) böyük məsələni kiçik hissələrə bölməkdir: hər funksiya bir iş görür və adı o işi deyir. hissələri ayrı-ayrı yazmaq, yoxlamaq və başa düşmək olur.',
      en: 'modular design means cutting a big problem into small pieces: every function does one job, and its name says which. you can write, test and understand the pieces one at a time.',
    },
    {
      az: 'ən böyük qazancı nəsə dəyişəndə görürsən: qayda bir yerdə yazılıbsa, bir yerdə düzəlir. çay bu gün 2 manatdan 3 manata qalxdı.',
      en: 'you feel the biggest win when something changes: a rule that is written in one place is fixed in one place. today the price of a tea went up from 2 to 3 manat.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran çekləri yoxlayır: 3, 5 və 4 çay.', en: 'kamran checks the bills: 3, 5 and 4 teas.' },
  choices: [
    {
      label: { az: 'qayda üç yerdə', en: 'the rule in three places' },
      mood: 'furious',
      says: { az: 'birinci çek köhnə qiymətlədir! kim edib?', en: 'the first bill has the old price! who did it?' },
      example: ran('Console.WriteLine(3 * 2);\nConsole.WriteLine(5 * 3);\nConsole.WriteLine(4 * 3);', '6\n15\n12'),
      meaning: {
        az: 'iki sətir düzəldilib, biri unudulub. C# səhv göstərmir, cavab isə 9 yerinə 6-dır. nərgizin düzəltməyi unutduğu beşinci kağız elə budur.',
        en: 'two lines were fixed, and one was forgotten. C# shows no error, but the answer is 6 and not 9. this is the fifth paper that nərgiz forgot.',
      },
      Picture: ThreeCopies,
    },
    {
      label: { az: 'qayda bir funksiyada', en: 'the rule in one function' },
      mood: 'smug',
      says: { az: 'bir yer, bir şübhəli. iş rahatlaşdı.', en: 'one place, one suspect. much better.' },
      example: ran('Console.WriteLine(Price(3));\nConsole.WriteLine(Price(5));\nConsole.WriteLine(Price(4));\n\nint Price(int teas)\n{\n    return teas * 3;\n}', '9\n15\n12'),
      meaning: {
        az: 'yalnız `Price`-ın içində 2-ni 3 etdik, üç çek də düzəldi. çağıran kod qiyməti bilmir və bilməli də deyil.',
        en: 'we changed the 2 to a 3 inside `Price` only, and all three bills are right. the code that calls it does not know the price, and it does not have to.',
      },
      Picture: OnePlace,
    },
    {
      label: { az: 'funksiya funksiyanı çağırır', en: 'a function calls a function' },
      mood: 'happy',
      says: { az: 'xidmət haqqı bir manat. ayrıca yazılıb!', en: 'one manat for service. nicely separate!' },
      example: ran('Console.WriteLine(Bill(5));\n\nint Price(int teas)\n{\n    return teas * 3;\n}\nint Bill(int teas)\n{\n    return Price(teas) + 1;\n}', '16'),
      meaning: {
        az: '`Bill` çayların qiymətini özü hesablamır, `Price`-dan soruşur: 15, üstünə 1 manat xidmət haqqı. kiçik funksiyalardan böyük proqram belə qurulur.',
        en: '`Bill` does not work out the price of the teas, it asks `Price`: 15, plus 1 manat for service. this is how small functions become a big program.',
      },
      Picture: BuiltFromParts,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'jump-and-back', idea: 'call',
    example: ran('Console.WriteLine("start");\nWash();\nConsole.WriteLine("end");\n\nvoid Wash()\n{\n    Console.WriteLine("wash");\n}', 'start\nwash\nend'),
    explanation: {
      az: 'proqram `Wash();` sətrində funksiyaya keçir, `wash` yazır və qayıdıb `end` ilə davam edir. funksiyanın aşağıda yazılması sıranı dəyişmir.',
      en: 'at `Wash();` the program goes into the function, prints `wash`, comes back and goes on with `end`. it does not matter that the function is written at the bottom.',
    },
  },
  {
    kind: 'choice', id: 'argument', idea: 'parameter',
    question: { az: 'bu kodda hansı argumentdir, hansı parametr?', en: 'which one is the argument here, and which one the parameter?' },
    example: { language: 'csharp', code: 'Pour(5);\n\nvoid Pour(int cups)\n{\n    Console.WriteLine(cups);\n}' },
    options: [
      { az: '5 argumentdir, `cups` parametrdir', en: '5 is the argument, `cups` is the parameter' },
      { az: '`cups` argumentdir, 5 parametrdir', en: '`cups` is the argument, 5 is the parameter' },
      { az: '`Pour` argumentdir, `cups` parametrdir', en: '`Pour` is the argument, `cups` is the parameter' },
      { az: '5 argumentdir, `Pour` parametrdir', en: '5 is the argument, `Pour` is the parameter' },
    ],
    explanation: {
      az: 'çağıranda verdiyin dəyər argumentdir. təsvirdə onu qarşılayan ad isə parametrdir. `Pour` funksiyanın adıdır.',
      en: 'the value you give in the call is the argument. the name that receives it in the definition is the parameter. `Pour` is the name of the function.',
    },
  },
  {
    kind: 'output', id: 'inside-out', idea: 'return',
    example: ran('Console.WriteLine(Double(Double(3)));\n\nint Double(int x)\n{\n    return x * 2;\n}', '12'),
    explanation: {
      az: 'əvvəl içəridəki call: `Double(3)` 6 qaytarır. sonra həmin 6 çöldəkinə argument olur: 12.',
      en: 'the inner call goes first: `Double(3)` returns 6. then that 6 is the argument of the outer one: 12.',
    },
  },
  {
    kind: 'output', id: 'copy-in', idea: 'scope',
    example: ran('int cups = 4;\nint rest = Break(cups);\nConsole.WriteLine(cups);\nConsole.WriteLine(rest);\n\nint Break(int glasses)\n{\n    glasses = glasses - 1;\n    return glasses;\n}', '4\n3'),
    explanation: {
      az: '`glasses` 4-ün surətidir və 3 olur. həmin 3 qayıdıb `rest`-ə düşür. `cups`-a isə heç kim yeni dəyər qoymadı.',
      en: '`glasses` is a copy of the 4 and becomes 3. that 3 comes back and goes into `rest`. but nobody put a new value into `cups`.',
    },
  },
  {
    kind: 'output', id: 'return-ends', idea: 'return',
    example: ran('int left = Rest(9, 4);\nConsole.WriteLine(left);\n\nint Rest(int had, int ate)\n{\n    return had - ate;\n    Console.WriteLine("done");\n}', '5'),
    explanation: {
      az: '`return` funksiyanı bitirir, ona görə `done` heç vaxt çap olunmur. argumentlər sıra ilə düşür: `had` 9, `ate` 4.',
      en: '`return` ends the function, so `done` is never printed. the arguments go in by their order: `had` is 9, `ate` is 4.',
    },
  },
  {
    kind: 'choice', id: 'void-or-int', idea: 'return',
    question: { az: '`int cakes = Count();` yazmaq istəyirik. funksiya necə başlamalıdır?', en: 'we want to write `int cakes = Count();`. how does the function have to start?' },
    options: [same('`int Count()`'), same('`void Count()`'), same('`return Count()`'), same('`Count(int cakes)`')],
    explanation: {
      az: 'dəyişənə tam ədəd düşməlidir, deməli funksiya `int` qaytarmalıdır. `void` heç nə qaytarmır.',
      en: 'a whole number has to go into the variable, so the function must return an `int`. a `void` returns nothing.',
    },
  },
  {
    kind: 'choice', id: 'nobody-called', idea: 'call',
    question: { az: 'bu proqram nə çap edir?', en: 'what does this program print?' },
    example: { language: 'csharp', code: 'int teas = 3;\nConsole.WriteLine(teas);\n\nvoid Bye()\n{\n    Console.WriteLine("bye");\n}' },
    options: [
      { az: 'yalnız 3', en: 'only 3' },
      { az: '3, sonra bye', en: '3 and then bye' },
      { az: 'yalnız bye', en: 'only bye' },
      { az: 'heç nə', en: 'nothing' },
    ],
    explanation: {
      az: '`Bye` təsvir olunub, amma heç kim onu çağırmır. `Bye();` sətri olsaydı, `bye` də çıxardı.',
      en: '`Bye` is defined, but nobody calls it. with a line `Bye();` it would print `bye` too.',
    },
  },
  {
    kind: 'choice', id: 'why-one-place', idea: 'modular',
    question: {
      az: 'endirim qaydası kodun 6 yerində təkrarlanır. onu bir funksiyaya çıxarmağın əsas faydası nədir?',
      en: 'the rule for a discount stands in 6 places of the code. what is the main reason to move it into one function?',
    },
    options: [
      { az: 'qayda dəyişəndə bir yeri düzəldirsən', en: 'when the rule changes, you fix one place' },
      { az: 'proqram altı dəfə sürətli işləyir', en: 'the program runs six times faster' },
      { az: 'funksiyanın içində səhv ola bilməz', en: 'there can be no mistake in a function' },
      { az: 'funksiya çağırılmasa da işləyir', en: 'a function also runs without a call' },
    ],
    explanation: {
      az: 'funksiyada da səhv ola bilər, sürət isə məqsəd deyil. amma səhvi bir dəfə düzəldəndə hər yerdə düzəlir.',
      en: 'a function can be wrong too, and speed is not the point. but once you fix it, it is fixed everywhere.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-definition-call', idea: 'call',
    question: { az: 'definition ilə call arasında fərq nədir?', en: 'what is the difference between a definition and a call?' },
    options: [
      { az: 'definition addımları təsvir edir, call onları işə salır', en: 'the definition describes the steps, the call runs them' },
      { az: 'definition addımları işə salır, call onları təsvir edir', en: 'the definition runs the steps, the call describes them' },
      { az: 'definition çap edir, call isə cavabı geri qaytarır', en: 'the definition prints, the call gives the answer back' },
    ],
    explanation: { az: 'bir definition, istədiyin qədər call.', en: 'one definition, and as many calls as you like.' },
  },
  {
    kind: 'choice', id: 'k-return-print', idea: 'return',
    question: { az: '`return` ilə ekrana çap etmək arasında fərq nədir?', en: 'what is the difference between `return` and printing?' },
    options: [
      { az: '`return` dəyəri koda qaytarır, çap isə yalnız ekranda göstərir', en: '`return` gives the value to the code, printing only shows it' },
      { az: '`return` dəyəri yalnız ekranda göstərir, çap isə koda qaytarır', en: '`return` only shows the value, printing gives it to the code' },
      { az: 'fərq yoxdur, hər ikisi dəyəri həm göstərir, həm qaytarır', en: 'there is none, both show the value and give it back' },
    ],
    explanation: { az: 'ekrana çıxan dəyərlə hesab aparmaq olmur, qaytarılanla olur.', en: 'you cannot do maths with something on the screen, but you can with a returned value.' },
  },
  {
    kind: 'choice', id: 'k-scope', idea: 'scope',
    question: { az: 'scope nədir?', en: 'what is a scope?' },
    options: [
      { az: 'dəyişənin göründüyü kod hissəsi', en: 'the part of the code where a variable can be seen' },
      { az: 'dəyişənin çöldən aldığı dəyərin surəti', en: 'the copy of a value that a variable gets from outside' },
      { az: 'funksiyanın qaytardığı dəyərin tipi', en: 'the type of the value that a function returns' },
    ],
    explanation: { az: 'funksiyanın içində açılan dəyişən çöldə görünmür.', en: 'a variable made inside a function cannot be seen outside.' },
  },
  {
    kind: 'choice', id: 'k-modular', idea: 'modular',
    question: { az: 'modullu dizayn nə deməkdir?', en: 'what does modular design mean?' },
    options: [
      { az: 'proqramı hərəsi bir iş görən hissələrə bölmək', en: 'cutting a program into pieces with one job each' },
      { az: 'bütün addımları bir böyük funksiyaya yığmaq', en: 'collecting all the steps in one big function' },
      { az: 'eyni kodu hər lazım olan yerə köçürmək', en: 'copying the same code to every place that needs it' },
    ],
    explanation: { az: 'kiçik hissəni ayrıca yoxlamaq, düzəltmək və yenidən işlətmək olur.', en: 'a small piece can be tested, fixed and used again on its own.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'funksiya bir iş görən addımlara ad verir: dəyər verirsən, cavab alırsan, böyük proqramı isə belə kiçik hissələrdən qurursan.',
    en: 'a function gives a name to steps that do one job: you hand in values, you get an answer back, and you build big programs from such small pieces.',
  },
  opening,
  parts: [define, parameters, returning, scope, modular],
  mistakes: [
    {
      title: { az: 'çağıranda mötərizəni unutmaq', en: 'forgetting the parentheses in a call' },
      wrong: ran('int total = Price;\nConsole.WriteLine(total);\n\nint Price()\n{\n    return 6;\n}', "error CS0428: Cannot convert method group 'Price' to non-delegate type 'int'. Did you intend to invoke the method?"),
      right: ran('int total = Price();\nConsole.WriteLine(total);\n\nint Price()\n{\n    return 6;\n}', '6'),
      why: {
        az: '`Price` funksiyanın özüdür, `Price()` isə onu çağırmaqdır. mesajın sonu ipucu verir: “bəlkə çağırmaq istəyirdin?”. parametr olmasa da, `()` yazılır.',
        en: '`Price` is the function itself, `Price()` calls it. the end of the message gives you a hint: did you want to call it? write the `()` even when there are no parameters.',
      },
    },
    {
      title: { az: 'hesablayıb qaytarmamaq', en: 'working it out and not returning it' },
      wrong: ran('Console.WriteLine(Price(3));\n\nint Price(int teas)\n{\n    int total = teas * 2;\n}', "error CS0161: 'Price(int)': not all code paths return a value"),
      right: ran('Console.WriteLine(Price(3));\n\nint Price(int teas)\n{\n    int total = teas * 2;\n    return total;\n}', '6'),
      why: {
        az: '`int` yazıb tam ədəd söz vermisən, amma geri heç nə qayıtmır. `total` içəridə hesablanıb orada da itir.',
        en: 'with `int` you promised a whole number, but nothing comes back. `total` is worked out inside and gets lost there.',
      },
    },
    {
      title: { az: 'argumentləri səhv sıra ilə vermək', en: 'arguments in the wrong order' },
      wrong: ran('Console.WriteLine(Change(2, 10));\n\nint Change(int paid, int price)\n{\n    return paid - price;\n}', '-8'),
      right: ran('Console.WriteLine(Change(10, 2));\n\nint Change(int paid, int price)\n{\n    return paid - price;\n}', '8'),
      why: {
        az: 'müştəri 10 manat verib, qiymət 2 manatdır. C# adlara yox, sıraya baxır: birinci argument birinci parametrə düşür. ikisi də `int`-dir, ona görə səhv mesajı çıxmır, yalnız qəribə cavab alırsan.',
        en: 'the customer paid 10 manat, and the price is 2. C# goes by the order and not by the names: the first argument goes into the first parameter. both are `int`, so there is no error message, only a strange answer.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'definition təsvir edir, call işə salır. çağırılmayan funksiya işləmir', en: 'a definition describes, a call runs. a function nobody calls does nothing' },
      { az: 'parametr təsvirdəki addır, argument verdiyin dəyər', en: 'the parameter is the name in the definition, the argument is the value you give' },
      { az: '`return` cavabı qaytarır və funksiyanı bitirir', en: '`return` gives the answer back and ends the function' },
      { az: '`void`: heç nə qaytarmır. çap etmək qaytarmaq deyil', en: '`void`: nothing comes back. printing is not returning' },
      { az: 'içəridə açılan dəyişən çöldə görünmür, `int` isə surət kimi gedir', en: 'a variable made inside cannot be seen outside, and an `int` goes in as a copy' },
      { az: 'bir funksiya, bir iş: qayda bir yerdə yazılır, bir yerdə düzəlir', en: 'one function, one job: a rule is written in one place and fixed in one place' },
    ],
  },
  game: {
    kind: 'bug',
    task: {
      az: '4 çay 8 manat olmalıdır, ekrana isə 4 çıxır. səhv sətri tap.',
      en: '4 teas should cost 8 manat, but the screen says 4. find the line with the bug.',
    },
    example: ran('int total = Price(4);\nConsole.WriteLine(total);\nint Price(int teas)\n{\n    int sum = teas * 2;\n    return teas;\n}', '4'),
    bugLine: 6,
    explanation: {
      az: '`sum` düz hesablanıb, amma funksiya onu yox, `teas`-i, yəni aldığı 4-ü geri qaytarır.',
      en: '`sum` is worked out correctly, but the function gives back `teas`, the 4 it was given, and not `sum`.',
    },
    fixed: ran('int total = Price(4);\nConsole.WriteLine(total);\nint Price(int teas)\n{\n    int sum = teas * 2;\n    return sum;\n}', '8'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: methods in C#', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/methods' },
  ],
}
