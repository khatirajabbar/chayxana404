import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  ChangedBefore, ChangedLater, EmptyJar, Fraction, FromItself, HalfKept, HalfLost, NewJar, NewValue,
  NumbersAdded, OpeningProps, SwapLost, SwapTooLate, SwapWithThird, Text, TextsJoined, WholeNumber, YesNo,
} from './pictures'

// Code that src/engine runs, so nobody types the output by hand.
const run = (code: string) => ({ language: 'csharp', code, prints: 'engine' }) satisfies Example

// Code the engine can't run. The output comes from a real run with dotnet.
const ran = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// The salt is in the sugar jar and the sugar is in the salt jar. noxud swaps them with two jars only.
const opening: Scene = {
  cast: { left: 'dolma', behind: 'nergiz', right: 'noxud' },
  Props: OpeningProps,
  shots: [
    {
      seconds: 2.6, speaker: 'nergiz', moods: { nergiz: 'calm', noxud: 'happy', dolma: 'sleepy' },
      text: { az: 'duzla qənd səhv bankadadır. yerini dəyiş.', en: 'salt and sugar are mixed up. swap them.' },
    },
    {
      seconds: 2.2, speaker: 'noxud', moods: { nergiz: 'shocked', noxud: 'smug', dolma: 'sleepy' },
      text: { az: 'birini o birinin içinə tökdüm!', en: 'i poured one into the other!' },
    },
    { seconds: 1.4, moods: { nergiz: 'shocked', noxud: 'calm', dolma: 'sleepy' } },
    {
      seconds: 2, speaker: 'noxud', moods: { nergiz: 'crying', noxud: 'shocked', dolma: 'sleepy' },
      text: { az: 'niyə ikisində də duz var?', en: 'why is there salt in both of them?' },
    },
    {
      seconds: 1.8, speaker: 'dolma', moods: { nergiz: 'shocked', noxud: 'shocked', dolma: 'smug' },
      text: { az: 'üçüncü.', en: 'third.' },
    },
  ],
}

const variable: Part = {
  title: { az: 'dəyişən: adı olan yer', en: 'a variable: a place with a name' },
  paragraphs: [
    {
      az: 'proqram işləyərkən məlumatı yadda saxlamalıdır: neçə stəkan var, qiymət nədir. bunun üçün kompüterin yaddaşında yer ayırıb ona ad veririk. belə yerə dəyişən (variable) deyilir. onu üstündə adı yazılmış banka kimi təsəvvür et.',
      en: 'a program has to remember things while it runs: how many glasses there are, what the price is. for that we take a place in the memory of the computer and give it a name. such a place is called a variable. think of a jar with its name on the lid.',
    },
    {
      az: '`int tea = 5;` üç iş görür: `int` bankaya nə sığdığını deyir (tam ədəd), `tea` onun adıdır, `= 5` isə içinə 5 qoyur. `;` addımın sonudur. `Console.WriteLine(tea);` bankanın içindəkini ekrana çıxarır.',
      en: '`int tea = 5;` does three things: `int` says what fits into the jar (a whole number), `tea` is its name, and `= 5` puts a 5 inside. the `;` ends the step. `Console.WriteLine(tea);` prints what is in the jar.',
    },
    {
      az: 'ad içindəkini anlatmalıdır: `glasses` yaxşıdır, `x` isə heç nə demir. adda boşluq olmur, ad rəqəmlə başlamır, `tea` ilə `Tea` isə iki ayrı addır.',
      en: 'a name should tell you what is inside: `glasses` is good, `x` says nothing. a name has no spaces and does not start with a digit, and `tea` and `Tea` are two different names.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz banka ilə nə etsin?', en: 'what should nərgiz do with the jar?' },
  choices: [
    {
      label: same('`int tea = 5;`'),
      mood: 'happy',
      says: { az: 'təzə banka, təzə yazı, içində beş.', en: 'a new jar, a new label, five inside.' },
      example: run('int tea = 5;\nConsole.WriteLine(tea);'),
      meaning: {
        az: 'dəyişən yarandı və ilk dəyərini aldı. diqqət et: ekrana `tea` sözü yox, içindəki 5 çıxır.',
        en: 'the variable was made and got its first value. notice that the screen shows the 5 inside, not the word `tea`.',
      },
      Picture: NewJar,
    },
    {
      label: same('`tea = 8;`'),
      mood: 'calm',
      says: { az: 'köhnə beşi atdım, səkkiz qoydum.', en: 'the old five is out, the eight is in.' },
      example: run('int tea = 5;\ntea = 8;\nConsole.WriteLine(tea);'),
      meaning: {
        az: 'ikinci sətirdə `int` yoxdur, çünki banka artıq var. `=` yalnız içindəkini dəyişir. 5 itdi: dəyişəndə eyni anda bir dəyər olur.',
        en: 'the second line has no `int`, because the jar is already there. `=` only changes what is inside. the 5 is gone: a variable holds one value at a time.',
      },
      Picture: NewValue,
    },
    {
      label: same('`int tea;`'),
      mood: 'shocked',
      says: { az: 'banka var, içi boşdur. nə deyim?', en: 'a jar with nothing in it. what do i say?' },
      example: ran('int tea;\nConsole.WriteLine(tea);', "error CS0165: Use of unassigned local variable 'tea'"),
      meaning: {
        az: 'bankanı yaratdıq, amma içinə heç nə qoymadıq. C# onu 0 saymır, “`tea`-yə hələ dəyər verilməyib” deyir və kodu işə salmır.',
        en: 'we made the jar and put nothing in it. C# does not treat that as 0. it says that `tea` has no value yet and does not run the code.',
      },
      Picture: EmptyJar,
    },
  ],
}

const types: Part = {
  title: { az: 'hansı data hansı tipə sığır', en: 'which kind of data goes where' },
  paragraphs: [
    {
      az: 'data tipi (data type) dəyişənə nəyin sığdığını və onunla nə etmək olduğunu deyir. dörd sual bəs edir: saydığım tam ədəddir? kəsri var? mətndir? yoxsa “hə” və ya “yox” cavabıdır?',
      en: 'a data type says what fits into a variable and what you can do with it. four questions get you far: is it a whole number i count with? does it have a fraction? is it text? is it a yes or no?',
    },
    {
      az: 'bunlar C#-da `int`, `double`, `string` və `bool` adlanır. mətn həmişə dırnaq içində yazılır. bütün tiplər C# əsaslarının “dəyişənlər və data tipləri” dərsindədir.',
      en: 'in C# these are `int`, `double`, `string` and `bool`. text always stands between quotes. the lesson “variables and data types” in C# fundamentals shows all the types.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə nəyi yazıb saxlasın?', en: 'what should lalə write down?' },
  choices: [
    {
      label: { az: 'qonaqların sayı', en: 'the number of guests' },
      mood: 'calm',
      says: { az: 'yeddi qonaq. yeddi yarım olmur.', en: 'seven guests. nobody is half a guest.' },
      example: run('int guests = 7;\nConsole.WriteLine(guests);'),
      meaning: {
        az: 'saydığın şeylər tam ədəddir, ona görə `int`. `int` kəsr saxlaya bilmir.',
        en: 'things you count are whole numbers, so this is an `int`. an `int` cannot hold a fraction.',
      },
      Picture: WholeNumber,
    },
    {
      label: { az: 'tortun çəkisi', en: 'the weight of a cake' },
      mood: 'smug',
      says: { az: 'iki kilo yarım. dadına baxmamışam!', en: 'two and a half kilos. i took no bite!' },
      example: ran('double weight = 2.5;\nConsole.WriteLine(weight);', '2.5'),
      meaning: {
        az: 'kəsri olan ədəd `double`-dır. kodda kəsr nöqtə ilə yazılır: `2.5`. kompüterin ayarları azərbaycancadırsa, ekranda `2,5` görə bilərsən, bu səhv deyil.',
        en: 'a number with a fraction is a `double`. in code the fraction comes after a point: `2.5`. on a computer with Azerbaijani settings the screen may show `2,5`, and that is fine.',
      },
      Picture: Fraction,
    },
    {
      label: { az: 'qapının kodu', en: 'the code of the door' },
      mood: 'shocked',
      says: { az: 'əvvəldəki sıfır itsə, bayırda qalarıq!', en: 'lose the first zero and we are locked out!' },
      example: ran('string code = "0404";\nConsole.WriteLine(code);', '0404'),
      meaning: {
        az: 'rəqəmlərdən ibarətdir, amma onunla hesab aparmırıq. ona görə mətndir: `string`. `int code = 0404;` yazsaydıq, ekrana 404 çıxardı, sıfır itərdi. telefon nömrəsi də belədir.',
        en: 'it is made of digits, but nobody does maths with it. so it is text, a `string`. with `int code = 0404;` the screen would say 404, and the zero would be lost. phone numbers are the same.',
      },
      Picture: Text,
    },
    {
      label: { az: 'açığıq, yoxsa yox?', en: 'are we open?' },
      mood: 'happy',
      says: { az: 'açığıq! bunun üçüncü cavabı yoxdur.', en: 'we are open! there is no third answer.' },
      example: run('bool open = true;\nConsole.WriteLine(open);'),
      meaning: {
        az: '`bool` cəmi iki dəyər alır: `true` (hə) və `false` (yox). dırnaqsız yazılır, çünki mətn deyil. ekrana böyük hərflə `True` çıxır.',
        en: 'a `bool` has only two values: `true` (yes) and `false` (no). there are no quotes, because it is not text. on the screen it gets a capital letter: `True`.',
      },
      Picture: YesNo,
    },
  ],
}

const operations: Part = {
  title: { az: 'eyni işarə, başqa iş', en: 'the same sign, another job' },
  paragraphs: [
    {
      az: 'dəyərlərlə görülən işə əməliyyat deyilir: toplama `+`, çıxma `-`, vurma `*`, bölmə `/`. nəticə data tipindən asılıdır, eyni işarə başqa tipdə başqa iş görə bilər.',
      en: 'a job you do with values is called an operation: adding `+`, subtracting `-`, multiplying `*`, dividing `/`. the result depends on the data type, and the same sign can do another job with another type.',
    },
    {
      az: '`+` ədədləri toplayır, mətnləri isə bir-birinə yapışdırır. `/` iki `int` arasında kəsri atır, heç olmasa bir tərəf kəsrli ədəddirsə, saxlayır. ətraflısı “operatorlar və ifadələr” dərsindədir.',
      en: '`+` adds numbers, but it glues texts together. `/` between two `int` values drops the fraction, and keeps it when at least one side is a number with a point. there is more in the lesson “operators and expressions”.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran hansı sübutu yoxlasın?', en: 'which evidence should kamran check?' },
  choices: [
    {
      label: same('`5 + 3`'),
      mood: 'calm',
      says: { az: 'səkkiz. burada sirr yoxdur.', en: 'eight. no mystery here.' },
      example: run('int a = 5;\nint b = 3;\nConsole.WriteLine(a + b);'),
      meaning: { az: 'iki tam ədəd: `+` onları toplayır.', en: 'two whole numbers: `+` adds them.' },
      Picture: NumbersAdded,
    },
    {
      label: same('`"5" + "3"`'),
      mood: 'shocked',
      says: { az: 'əlli üç?! kimsə hesabı saxtalaşdırıb!', en: 'fifty-three?! somebody faked the maths!' },
      example: ran('string a = "5";\nstring b = "3";\nConsole.WriteLine(a + b);', '53'),
      meaning: {
        az: 'dırnaq içində 5 ədəd deyil, bir işarəlik mətndir. `+` mətnləri yan-yana yapışdırır: “5” və “3” olur “53”.',
        en: 'between quotes, 5 is not a number but a text with one character. `+` glues texts together: “5” and “3” become “53”.',
      },
      Picture: TextsJoined,
    },
    {
      label: same('`7 / 2`'),
      mood: 'furious',
      says: { az: 'yarısı hanı? hamı yerində qalsın!', en: 'where is the half? nobody leaves!' },
      example: run('int cakes = 7;\nConsole.WriteLine(cakes / 2);'),
      meaning: {
        az: 'hər iki tərəf tam ədəddir, ona görə cavab da tam ədəddir. `.5` yuvarlaqlaşdırılmır, atılır.',
        en: 'both sides are whole numbers, so the answer is one too. the `.5` is not rounded, it is dropped.',
      },
      Picture: HalfLost,
    },
    {
      label: same('`7.0 / 2`'),
      mood: 'smug',
      says: { az: 'yarı tapıldı. iş bağlandı.', en: 'the half has been found. case closed.' },
      example: ran('double cakes = 7;\nConsole.WriteLine(cakes / 2);', '3.5'),
      meaning: {
        az: 'yalnız tip dəyişdi: `cakes` indi `double`-dır və 7-ni `7.0` kimi saxlayır. kəsr yerində qalır. düz tipi seçməyin faydası budur.',
        en: 'only the type changed: `cakes` is a `double` now and keeps the 7 as `7.0`. the fraction stays. this is why the right type matters.',
      },
      Picture: HalfKept,
    },
  ],
}

const sequence: Part = {
  title: { az: 'ardıcıllıq və trace table', en: 'sequence, and the trace table' },
  paragraphs: [
    {
      az: 'sətirlər yuxarıdan aşağı, bir-bir işləyir. buna sequence, yəni ardıcıllıq deyilir. `=` sağ tərəfi elə həmin an hesablayır və cavabı sola qoyur, sonra o hesabı unudur.',
      en: 'the lines run from top to bottom, one at a time. this is called a sequence. `=` works out the right side at that very moment, puts the answer on the left, and then forgets how it got it.',
    },
    {
      az: 'nə baş verdiyini görmək üçün cədvəl çək: hər dəyişənə bir sütun, dəyər qoyan hər sətrə bir sıra. buna trace table deyilir. imtahanda “bu kod nə çap edir?” sualının ən etibarlı yolu budur.',
      en: 'to see what happens, draw a table: a column for every variable and a row for every line that puts in a value. this is called a trace table. in an exam it is the safest way to answer “what does this code print?”.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo hesabı nə vaxt aparsın?', en: 'when should samo do the maths?' },
  choices: [
    {
      label: { az: '`tea` sonra dəyişir', en: '`tea` changes later' },
      mood: 'sleepy',
      says: { az: 'on dedim, on da qalır. məni oyatma.', en: 'i said ten, so ten it is. let me sleep.' },
      example: run('int tea = 5;\nint sugar = tea * 2;\ntea = 8;\nConsole.WriteLine(tea);\nConsole.WriteLine(sugar);'),
      meaning: {
        az: '`sugar` ikinci sətirdə hesablandı, onda `tea` 5 idi. sonra `tea` 8 oldu, amma `sugar` bundan xəbərsizdir və 10 qalır. dəyişənlər arasında ip yoxdur.',
        en: '`sugar` was worked out in the second line, when `tea` was 5. `tea` became 8 later, but `sugar` knows nothing about it and stays 10. there is no string between two variables.',
      },
      Picture: ChangedLater,
    },
    {
      label: { az: '`tea` əvvəl dəyişir', en: '`tea` changes first' },
      mood: 'happy',
      says: { az: 'indi səkkizdən hesabladım: on altı!', en: 'this time i counted from eight: sixteen!' },
      example: run('int tea = 5;\ntea = 8;\nint sugar = tea * 2;\nConsole.WriteLine(tea);\nConsole.WriteLine(sugar);'),
      meaning: {
        az: 'eyni sətirlər, başqa sıra. hesablama vaxtı `tea` artıq 8 idi, ona görə `sugar` 16 oldu.',
        en: 'the same lines in another order. `tea` was already 8 when the maths was done, so `sugar` is 16.',
      },
      Picture: ChangedBefore,
    },
    {
      label: same('`tea = tea + 1;`'),
      mood: 'smug',
      says: { az: 'riyaziyyat müəllimi bunu görməsin.', en: 'do not show this to a maths teacher.' },
      example: run('int tea = 5;\ntea = tea + 1;\ntea = tea * 2;\nConsole.WriteLine(tea);'),
      meaning: {
        az: 'riyaziyyatda belə bərabərlik olmaz. kodda isə `=` “bərabərdir” yox, “qoy” deməkdir: əvvəl sağ tərəf köhnə dəyərlə hesablanır, sonra cavab `tea` içinə düşür. 5, 6, 12.',
        en: 'in maths this cannot be true. but in code `=` means “put”, not “is equal to”: first the right side is worked out with the old value, then the answer goes into `tea`. 5, 6, 12.',
      },
      Picture: FromItself,
    },
  ],
}

const swap: Part = {
  title: { az: 'iki dəyərin yerini dəyişmək', en: 'swapping two values' },
  paragraphs: [
    {
      az: 'iki bankanın içindəkini dəyişmək üçün üçüncü banka lazımdır. birincini ora boşaldırsan, ikincini birinciyə, sonra üçüncüdəkini ikinciyə. kodda da belədir, çünki `=` köhnə dəyəri silir. bir fərqlə: `=` bankanı boşaltmır, dəyərin surətini götürür.',
      en: 'to swap what is in two jars you need a third jar. you empty the first one into it, pour the second into the first, and then the third into the second. code needs this too, because `=` wipes out the old value. one thing is different: `=` does not empty a jar, it takes a copy of the value.',
    },
    {
      az: 'üçüncü dəyişənə adətən `temp` deyirlər (temporary, yəni müvəqqəti). bu üç sətrə swap deyilir. ədədləri sıralayan alqoritmlərdə onunla yenə görüşəcəksən.',
      en: 'the third variable is usually called `temp`, for temporary. these three lines are called a swap. you will meet them again in algorithms that sort numbers.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud bir də cəhd edir. necə töksün?', en: 'noxud tries again. how should he pour?' },
  choices: [
    {
      label: { az: 'iki sətirlə', en: 'with two lines' },
      mood: 'shocked',
      says: { az: 'üç hara getdi? mən yeməmişəm!', en: 'where did the three go? i did not eat it!' },
      example: run('int jarA = 3;\nint jarB = 7;\njarA = jarB;\njarB = jarA;\nConsole.WriteLine(jarA);\nConsole.WriteLine(jarB);'),
      meaning: {
        az: '`jarA = jarB;` 3-ün üstünə 7 yazdı və 3 həmişəlik itdi. növbəti sətir `jarA`-dan artıq 7 götürür. nəticə: iki 7.',
        en: '`jarA = jarB;` put 7 over the 3, and the 3 was gone for good. the next line takes a 7 out of `jarA`. the result: two sevens.',
      },
      Picture: SwapLost,
    },
    {
      label: { az: '`temp` ilə', en: 'with `temp`' },
      mood: 'happy',
      says: { az: 'dolma haqlı imiş: üçüncü banka!', en: 'dolma was right: a third jar!' },
      example: run('int jarA = 3;\nint jarB = 7;\nint temp = jarA;\njarA = jarB;\njarB = temp;\nConsole.WriteLine(jarA);\nConsole.WriteLine(jarB);'),
      meaning: {
        az: '1: `temp` 3-ü saxlayır. 2: `jarA` 7 olur. 3: `jarB` saxlanmış 3-ü alır. heç nə itmədi.',
        en: '1: `temp` keeps the 3. 2: `jarA` becomes 7. 3: `jarB` gets the 3 that was kept. nothing is lost.',
      },
      Picture: SwapWithThird,
    },
    {
      label: { az: '`temp` gec gəlir', en: '`temp` comes too late' },
      mood: 'crying',
      says: { az: 'üçüncü banka da var idi, yenə olmadı!', en: 'i even had the third jar, and still no!' },
      example: run('int jarA = 3;\nint jarB = 7;\njarA = jarB;\nint temp = jarA;\njarB = temp;\nConsole.WriteLine(jarA);\nConsole.WriteLine(jarB);'),
      meaning: {
        az: '`temp` var, amma 3 ondan əvvəl silinib. o, 7-ni saxladı. qayda belədir: üstünə yazacağın dəyəri birinci saxla.',
        en: 'there is a `temp`, but the 3 was wiped out before it came. it kept a 7. the rule: first save the value that you are about to write over.',
      },
      Picture: SwapTooLate,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'last-value', idea: 'assignment', beliefIdea: 'assignment',
    example: run('int plates = 4;\nplates = 9;\nplates = plates - 2;\nConsole.WriteLine(plates);'),
    explanation: {
      az: '9 köhnə 4-ü silir. sonra 9-dan 2 çıxılır və 7 yenə `plates` içinə qoyulur.',
      en: 'the 9 wipes out the 4. then 2 is taken from the 9, and the 7 goes back into `plates`.',
    },
  },
  {
    kind: 'choice', id: 'which-type', idea: 'types',
    question: { az: 'çayxananın orta balı 4.7-dir. onu hansı tipdə saxlayaq?', en: 'the tea house has a rating of 4.7. which type should hold it?' },
    options: [same('`double`'), same('`int`'), same('`string`'), same('`bool`')],
    explanation: {
      az: 'kəsri olan ədəddir və onunla hesab aparmaq olar, ona görə `double`. `int` .7-ni saxlaya bilməz.',
      en: 'it is a number with a fraction, and you can do maths with it, so `double`. an `int` cannot hold the .7.',
    },
  },
  {
    kind: 'output', id: 'no-link', idea: 'sequence', beliefIdea: 'assignment',
    example: run('int cakes = 2;\nint price = cakes * 6;\ncakes = 5;\nConsole.WriteLine(price);'),
    explanation: {
      az: '`price` ikinci sətirdə hesablandı, onda `cakes` 2 idi: 12. `cakes` sonra dəyişsə də, `price` yenidən hesablanmır.',
      en: '`price` was worked out in the second line, when `cakes` was 2: 12. `cakes` changes later, but `price` is not worked out again.',
    },
  },
  {
    kind: 'choice', id: 'swap-lines', idea: 'swap',
    question: { az: 'hansı sətirlər `x` və `y`-in dəyərlərini düz dəyişir?', en: 'which lines really swap the values of `x` and `y`?' },
    options: [
      same('`temp = x;` `x = y;` `y = temp;`'),
      same('`temp = x;` `y = x;` `x = temp;`'),
      same('`temp = y;` `x = y;` `y = temp;`'),
      same('`x = y;` `temp = x;` `y = temp;`'),
    ],
    explanation: {
      az: 'əvvəl `x` saxlanır, sonra onun üstünə yazılır, sonra saxlanmış dəyər `y`-ə gedir. qalanlarında bir dəyər saxlanmadan silinir.',
      en: 'first `x` is saved, then it is written over, then the saved value goes to `y`. in the others one value is wiped out before anybody saved it.',
    },
  },
  {
    kind: 'output', id: 'plus-twice', idea: 'operations',
    example: ran('Console.WriteLine(1 + 2);\nConsole.WriteLine("1" + "2");', '3\n12'),
    explanation: {
      az: 'birincidə ədədlər var, `+` toplayır: 3. ikincidə mətnlər var, `+` yapışdırır: 12.',
      en: 'the first line has numbers, so `+` adds: 3. the second one has texts, so `+` glues them together: 12.',
    },
  },
  {
    kind: 'output', id: 'copy', idea: 'sequence', beliefIdea: 'assignment',
    example: run('int a = 6;\nint b = a;\na = a - 4;\nb = b + a;\nConsole.WriteLine(a);\nConsole.WriteLine(b);'),
    explanation: {
      az: 'trace table: `b` 6-nın surətini alır. `a` 2 olur, `b` isə 6 qalır. sonra `b` 6 + 2, yəni 8 olur.',
      en: 'the trace table: `b` gets a copy of the 6. `a` becomes 2 and `b` stays 6. then `b` is 6 + 2, so 8.',
    },
  },
  {
    kind: 'choice', id: 'digits-as-text', idea: 'types',
    question: { az: 'müştəri kartının nömrəsi 0075-dir. niyə `string` seçirik?', en: 'a customer card has the number 0075. why do we choose `string`?' },
    options: [
      { az: 'əvvəldəki sıfırlar itməsin, hesab da aparmırıq', en: 'to keep the zeros, and nobody does maths with it' },
      { az: '`int` dörd rəqəmli ədədi saxlaya bilmir', en: 'an `int` cannot hold a number with four digits' },
      { az: '`string` ilə toplama daha dəqiq alınır', en: 'adding is more exact with a `string`' },
      { az: 'içində sıfır olan hər ədəd C#-da mətn sayılır', en: 'every number with a zero in it counts as text' },
    ],
    explanation: {
      az: '`int` 0075-i 75 kimi saxlayardı. rəqəmlərdən ibarət olması hələ o demək deyil ki, bu, ədəddir.',
      en: 'an `int` would keep 0075 as 75. something made of digits is not always a number.',
    },
  },
  {
    kind: 'choice', id: 'no-value', idea: 'assignment',
    question: { az: 'bu kodu işə salanda nə olur?', en: 'what happens when you run this code?' },
    example: { language: 'csharp', code: 'int cups;\nConsole.WriteLine(cups);' },
    options: [
      { az: 'C# onu işə salmır, çünki `cups`-ın dəyəri yoxdur', en: 'C# does not run it, because `cups` has no value' },
      { az: '0 çap olunur, çünki boş `int` həmişə sıfır olur', en: 'it prints 0, because an empty `int` is zero' },
      { az: '`cups` sözü çap olunur, çünki adı budur', en: 'it prints the word `cups`, because that is the name' },
      { az: 'boş sətir çap olunur, çünki içi boşdur', en: 'it prints an empty line, because nothing is inside' },
    ],
    explanation: {
      az: 'yer ayrılıb, amma ora heç nə qoyulmayıb. C# təxmin etmir, `Use of unassigned local variable` səhvini göstərir.',
      en: 'there is a place, but nothing was put into it. C# does not guess, it shows the error `Use of unassigned local variable`.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-variable', idea: 'assignment',
    question: { az: 'dəyişən nədir?', en: 'what is a variable?' },
    options: [
      { az: 'yaddaşda adı olan yer, bir dəyər saxlayır', en: 'a place in memory with a name, holding one value' },
      { az: 'proqramda heç vaxt dəyişməyən bir ədəd', en: 'a number in a program that never changes' },
      { az: 'aldığı bütün dəyərləri saxlayan siyahı', en: 'a list that keeps all the values it ever got' },
    ],
    explanation: { az: 'yeni dəyər gələndə köhnəsi silinir. hamısını yadda saxlayan trace table-dır, onu isə sən çəkirsən.', en: 'when a new value comes in, the old one is gone. what keeps them all is the trace table, and you draw that yourself.' },
  },
  {
    kind: 'choice', id: 'k-why-types', idea: 'types',
    question: { az: 'data tipi nəyə lazımdır?', en: 'what is a data type for?' },
    options: [
      { az: 'nəyin sığdığını və əməliyyatın nə etdiyini deyir', en: 'it says what fits and what an operation will do' },
      { az: 'dəyərin neçə dəfə dəyişə biləcəyini deyir', en: 'it says how many times the value may change' },
      { az: 'dəyişənə hansı adın verilə biləcəyini deyir', en: 'it says which name the variable may have' },
    ],
    explanation: { az: 'məsələn, `+` `int`-ləri toplayır, `string`-ləri isə yapışdırır.', en: 'for example, `+` adds `int` values and glues `string` values together.' },
  },
  {
    kind: 'choice', id: 'k-temp', idea: 'swap',
    question: { az: 'swap üçün üçüncü dəyişən niyə lazımdır?', en: 'why does a swap need a third variable?' },
    options: [
      { az: '`=` köhnə dəyəri sildiyi üçün onu əvvəlcə saxlamalıyıq', en: '`=` wipes out the old value, so we have to save it first' },
      { az: 'C# bir sətirdə iki dəyişən işlətməyə icazə vermədiyi üçün', en: 'C# does not allow two variables in one line' },
      { az: 'üç dəyişənlə kod iki dəyişənlə olandan sürətli işlədiyi üçün', en: 'code with three variables is faster than code with two' },
    ],
    explanation: { az: '`temp` olmasa, birinci köçürmədən sonra hər iki dəyişəndə eyni dəyər olur.', en: 'without `temp` both variables hold the same value after the first copy.' },
  },
  {
    kind: 'choice', id: 'k-equals-sign', idea: 'assignment',
    question: { az: '`x = x + 1` riyaziyyatda mümkün deyil. kodda niyə düzdür?', en: '`x = x + 1` cannot be true in maths. why is it fine in code?' },
    options: [
      { az: 'burada `=` “qoy” deməkdir: köhnə dəyərə 1 gəl, yerinə qoy', en: '`=` means “put” here: add 1 to the old value and put it back' },
      { az: 'C# sol tərəfdəki `x`-i yeni, başqa bir dəyişən sayır', en: 'C# takes the `x` on the left for a new, different variable' },
      { az: 'C# bu sətri səhv sayır və ona görə üstündən keçir', en: 'C# thinks the line is wrong, so it skips it' },
    ],
    explanation: { az: 'əvvəl sağ tərəf hesablanır, sonra cavab sol tərəfdəki dəyişənə düşür.', en: 'the right side is worked out first, and then the answer goes into the variable on the left.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'dəyişən adı və tipi olan yerdir: tip ora nəyin sığdığını deyir, əməliyyatlar isə içindəki dəyəri addım-addım dəyişir.',
    en: 'a variable is a place with a name and a type: the type says what fits into it, and operations change its value step by step.',
  },
  opening,
  parts: [variable, types, operations, sequence, swap],
  mistakes: [
    {
      title: { az: 'dəyişənin adını dırnaq içinə almaq', en: 'putting the name of a variable in quotes' },
      wrong: { language: 'csharp', code: 'int tea = 5;\ntea = tea + 1;\nConsole.WriteLine("tea");', prints: 'tea' },
      right: { language: 'csharp', code: 'int tea = 5;\ntea = tea + 1;\nConsole.WriteLine(tea);', prints: '6' },
      why: {
        az: 'dırnaq “bu, mətndir” deməkdir. C# bankaya baxmır, yazdığın hərfləri olduğu kimi çap edir.',
        en: 'quotes mean “this is text”. C# does not look into the jar, it prints the letters exactly as you wrote them.',
      },
    },
    {
      title: { az: 'dəyəri dəyişəndə tipi bir də yazmaq', en: 'writing the type again to change a value' },
      wrong: {
        language: 'csharp', code: 'int tea = 5;\nint tea = 8;\nConsole.WriteLine(tea);',
        prints: "error CS0128: A local variable or function named 'tea' is already defined in this scope",
      },
      right: { language: 'csharp', code: 'int tea = 5;\ntea = 8;\nConsole.WriteLine(tea);', prints: '8' },
      why: {
        az: '`int` yazmaq “təzə banka yarat” deməkdir. eyni adda ikinci banka olmaz. tip yalnız birinci dəfə yazılır.',
        en: 'writing `int` means “make a new jar”. there cannot be a second jar with the same name. the type is only written the first time.',
      },
    },
    {
      title: { az: 'kəsrli ədədi `int`-ə qoymaq', en: 'putting a fraction into an `int`' },
      wrong: {
        language: 'csharp', code: 'int weight = 2.5;\nConsole.WriteLine(weight);',
        prints: "error CS0266: Cannot implicitly convert type 'double' to 'int'. An explicit conversion exists (are you missing a cast?)",
      },
      right: { language: 'csharp', code: 'double weight = 2.5;\nConsole.WriteLine(weight);', prints: '2.5' },
      why: {
        az: 'yarımı sığdırmağa yer yoxdur. C# onu səssizcə atmır, səndən soruşur. çəki və orta bal kimi kəsrli ədədlər üçün `double` götür. əsl proqramlarda pul üçün `decimal` işlədilir, onu C# əsaslarının “dəyişənlər və data tipləri” dərsində görəcəksən.',
        en: 'there is no room for the half. C# does not drop it in secret, it complains. for numbers with a fraction, like weights and averages, take a `double`. real programs use `decimal` for money, and the lesson “variables and data types” in C# fundamentals shows it.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'dəyişən: adı, tipi və bir dəyəri olan yer', en: 'variable: a place with a name, a type and one value' },
      { az: '`int` tam ədəd, `double` kəsrli ədəd, `string` mətn, `bool` “hə” və ya “yox”', en: '`int` whole number, `double` number with a fraction, `string` text, `bool` yes or no' },
      { az: '`=` “qoy” deməkdir: əvvəl sağ hesablanır, sonra köhnə dəyər silinir', en: '`=` means “put”: the right side is worked out first, then the old value is gone' },
      { az: 'hesab aparmadığın rəqəmlər (kod, telefon) mətndir', en: 'digits you do no maths with (codes, phone numbers) are text' },
      { az: 'dəyişənlər arasında ip yoxdur: birini dəyişəndə o biri yenidən hesablanmır', en: 'variables are not tied together: change one, and the other is not worked out again' },
      { az: 'swap üç addımdır: birincini `temp`-də saxla, üstünə yaz, saxladığını geri qoy', en: 'a swap has three steps: save one in `temp`, write over it, put the saved one back' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'hər müştəri nəsə yazdırmaq istəyir. onu hansı tipə qoyaq?', en: 'every customer wants something written down. which type should it go into?' },
    customers: [
      {
        who: 'noxud',
        order: { az: 'bu gün neçə qənd yemişəm? 11. yarımçıq yemirəm!', en: 'how many cubes did i eat today? 11. i never eat halves!' },
        answers: [same('`int`'), same('`bool`'), same('`string`')],
      },
      {
        who: 'xezri',
        order: { az: 'pəncərə açıqdır? bircə bunu yaz: “hə”, ya “yox”!', en: 'is the window open? just write yes or no!' },
        answers: [same('`bool`'), same('`int`'), same('`double`')],
      },
      {
        who: 'samo',
        order: { az: 'suyum 98.6 dərəcədir. kəsrini atma, inciyərəm.', en: 'my water is at 98.6 degrees. drop the .6 and i will be hurt.' },
        answers: [same('`double`'), same('`int`'), same('`bool`')],
      },
      {
        who: 'kamran',
        order: { az: 'gizli nömrəm 0052-dir. sıfırlar vacibdir!', en: 'my secret number is 0052. the zeros matter!' },
        answers: [same('`string`'), same('`int`'), same('`double`')],
      },
      {
        who: 'nergiz',
        order: { az: 'menyuya yeni ad yaz: “gecə çayı”.', en: 'a new name for the menu: “night tea”.' },
        answers: [same('`string`'), same('`bool`'), same('`double`')],
      },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: C# identifier names', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/coding-style/identifier-names' },
  ],
}
