import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  AlmostRight, BiggerJar, CashProps, Change, Copied, Declared, ExactMoney, FractionGone, GluedText, Guessed,
  NotANumber, OneCharacter, ReadAsNumber, Refilled, Sealed, SealedForever, StillEmpty, Text, WholeNumbers,
  WithFraction, WithoutM, WrongThing, YesOrNo,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example
// Code that src/engine runs, so it also has an x-ray.
const run = (code: string) => csharp(code, 'engine')

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const variables: Part = {
  title: { az: 'dəyişən nədir', en: 'what a variable is' },
  paragraphs: [
    {
      az: 'proqram nəyisə yadda saxlamalı olanda dəyişən lazımdır. dəyişən yaddaşda adı olan bir yerdir, üstünə ad yazılmış banka kimi: adını yazırsan, içindəki dəyəri alırsan.',
      en: 'when a program has to remember something, it needs a variable. a variable is a place in memory with a name, like a jar with a label: write the name and you get the value inside.',
    },
    {
      az: '`int glasses = 5;` üç şey deyir: tipi `int`, adı `glasses`, ilk dəyəri 5. buna declaration, yəni dəyişəni elan etmək deyilir. tip dəyişənin içində nə ola biləcəyini göstərir, bir dəfə yazılır və sonra dəyişmir.',
      en: '`int glasses = 5;` says three things: the type is `int`, the name is `glasses`, and the first value is 5. this is called a declaration. the type says what can be in the variable. you write it once, and it never changes.',
    },
    {
      az: 'adlar kiçik hərflə başlayır, növbəti sözlər böyük hərflə: `teaGlasses`. adda boşluq olmaz, rəqəmlə də başlamaz.',
      en: 'names start with a small letter, and every next word with a capital one: `teaGlasses`. a name can’t have spaces or start with a digit.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə stəkanların sayını bankada saxlayır:', en: 'lalə keeps the number of glasses in a jar:' },
  choices: [
    {
      label: { az: 'elan et', en: 'declare it' },
      mood: 'happy',
      says: { az: 'təzə banka, təzə ad, içində 5.', en: 'a new jar, a new name, and 5 inside.' },
      example: run('int glasses = 5;\nConsole.WriteLine(glasses);'),
      meaning: {
        az: '`WriteLine` dırnaqsız `glasses` görür, ona görə sözün özünü yox, dəyişənin dəyərini yazır.',
        en: '`WriteLine` sees `glasses` without quotes, so it prints the value of the variable and not the word.',
      },
      Picture: Declared,
    },
    {
      label: { az: 'dəyərini dəyiş', en: 'change the value' },
      mood: 'calm',
      says: { az: 'köhnə say getdi, indi 8-dir.', en: 'the old number is gone, now it is 8.' },
      example: run('int glasses = 5;\nglasses = 8;\nConsole.WriteLine(glasses);'),
      meaning: {
        az: 'ikinci sətirdə `int` yoxdur, çünki dəyişən artıq var. yalnız içindəki dəyər dəyişir, köhnəsi itir.',
        en: 'there is no `int` in the second line, because the variable already exists. only its value changes, and the old one is gone.',
      },
      Picture: Refilled,
    },
    {
      label: { az: 'başqasına köçür', en: 'copy it' },
      mood: 'smug',
      says: { az: 'dəftərə 5 yazmışam. sonrası məni maraqlandırmır.', en: 'i wrote down 5. what happened later is not my problem.' },
      example: run('int glasses = 5;\nint written = glasses;\nglasses = 8;\nConsole.WriteLine(written);\nConsole.WriteLine(glasses);'),
      meaning: {
        az: '`written = glasses` o andakı dəyəri, 5-i köçürür. iki dəyişən bir-birinə bağlanmır, ona görə `glasses` sonra dəyişəndə `written` 5 qalır.',
        en: '`written = glasses` copies the value of that moment, 5. it does not tie the two variables together, so `written` stays 5 when `glasses` changes later.',
      },
      Picture: Copied,
    },
    {
      label: { az: 'dəyər vermə', en: 'give it no value' },
      mood: 'shocked',
      says: { az: 'bankanın içi boşdur, mən nə deyim?!', en: 'the jar is empty. what am i supposed to say?!' },
      example: csharp('int glasses;\nConsole.WriteLine(glasses);', "error CS0165: Use of unassigned local variable 'glasses'"),
      meaning: {
        az: 'dəyərsiz elan etmək olar, amma oxumazdan əvvəl dəyər verməlisən. C# “yəqin 0-dır” deyib keçmir, kodu işə salmır.',
        en: 'you may declare a variable without a value, but it needs one before you read it. C# does not assume 0, it refuses to run the code.',
      },
      Picture: StillEmpty,
    },
  ],
}

const numbers: Part = {
  title: { az: 'ədədlər: `int` və `double`', en: 'numbers: `int` and `double`' },
  paragraphs: [
    {
      az: '`int` tam ədədlər üçündür: 3, 0, -12. saymaq lazımdırsa, `int` götür. ora təxminən 2 milyarda qədər ədəd sığır, daha böyüyü üçün `long` var.',
      en: '`int` is for whole numbers: 3, 0, -12. when you count things, use `int`. it holds numbers up to about 2 billion, and `long` is there for bigger ones.',
    },
    {
      az: '`double` kəsr ədədləri üçündür: 2.5 litr, 36.6 dərəcə. kodda kəsr həmişə nöqtə ilə yazılır, vergüllə yox. Azərbaycan dilində qurulmuş kompüterdə isə C# onu ekrana `2,5` kimi çıxarır, qorxma.',
      en: '`double` is for numbers with a fraction: 2.5 litres, 36.6 degrees. in code you always write a point. on a computer with Azerbaijani settings C# prints `2,5` with a comma, and that is fine.',
    },
    {
      az: '`double` ədədi ikilik formada, yəni 0 və 1-lərlə saxlayır. 0.1 kimi ədədlər orada tam dəqiq alınmır, çox kiçik səhv qalır. ölçü üçün bu problem deyil, pul üçün problemdir.',
      en: 'a `double` stores numbers in binary, with zeros and ones. numbers like 0.1 do not fit exactly, so a tiny error stays. that is fine for measuring, but not for money.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo nəyi ölçsün?', en: 'what should samo measure?' },
  choices: [
    {
      label: same('`int`'),
      mood: 'calm',
      says: { az: '12 qonaq. yarım qonaq hələ görməmişəm.', en: '12 guests. i have never seen half a guest.' },
      example: csharp('int guests = 12;\nConsole.WriteLine(guests);\nConsole.WriteLine(int.MaxValue);', '12\n2147483647'),
      meaning: {
        az: '`int` yalnız tam ədəd saxlayır. `int.MaxValue` ora sığan ən böyük ədəddir.',
        en: 'an `int` only holds whole numbers. `int.MaxValue` is the biggest number that fits in.',
      },
      Picture: WholeNumbers,
    },
    {
      label: same('`double`'),
      mood: 'happy',
      says: { az: 'iki litr yarım. qarnım doludur.', en: 'two and a half litres. my belly is full.' },
      example: csharp('double litres = 2.5;\nConsole.WriteLine(litres);\nConsole.WriteLine(litres + 1);', '2.5\n3.5'),
      meaning: {
        az: '`double` kəsri də saxlayır. `double` ilə `int` toplananda cavab `double` olur.',
        en: 'a `double` keeps the fraction too. adding a `double` and an `int` gives a `double`.',
      },
      Picture: WithFraction,
    },
    {
      label: same('`0.1 + 0.2`'),
      mood: 'shocked',
      says: { az: 'bu artıq damcı haradan gəldi?!', en: 'where did that extra drop come from?!' },
      example: csharp('double litres = 0.1 + 0.2;\nConsole.WriteLine(litres);', '0.30000000000000004'),
      meaning: {
        az: 'bu, C#-ın səhvi deyil. 0.1 və 0.2 ikilik formada yalnız təxmini saxlanır, toplayanda xırda səhv görünür.',
        en: 'this is not a bug in C#. in binary, 0.1 and 0.2 are only stored approximately, and adding them makes the tiny error visible.',
      },
      Picture: AlmostRight,
    },
  ],
}

const money: Part = {
  title: { az: 'pul üçün `decimal`', en: '`decimal` for money' },
  paragraphs: [
    {
      az: '`decimal` da kəsr ədədi saxlayır, amma onluq formada, bizim kağızda yazdığımız kimi. ona görə 0.1 orada tam dəqiq 0.1-dir. qiymət, maaş, hesab üçün həmişə `decimal` götür.',
      en: '`decimal` holds fractions too, but in tens, the way we write them on paper. so 0.1 is exactly 0.1. always use `decimal` for prices, salaries and bills.',
    },
    {
      az: 'ədədin sonuna `m` yaz: `0.1m`. `m`-siz `0.1` C# üçün `double`-dır. `double` isə özü-özünə `decimal`-a çevrilmir.',
      en: 'put an `m` after the number: `0.1m`. without it, C# reads `0.1` as a `double`, and a `double` does not turn into a `decimal` by itself.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz hesabı bağlayır:', en: 'nərgiz is doing the bill:' },
  choices: [
    {
      label: same('`0.1m + 0.2m`'),
      mood: 'happy',
      says: { az: 'qəpiyi qəpiyinə düzdür.', en: 'correct to the last penny.' },
      example: csharp('decimal price = 0.1m + 0.2m;\nConsole.WriteLine(price);', '0.3'),
      meaning: {
        az: 'eyni toplama, amma `decimal` ilə artıq damcı yoxdur.',
        en: 'the same sum as before, but with `decimal` there is no extra drop.',
      },
      Picture: ExactMoney,
    },
    {
      label: { az: 'qalığı qaytar', en: 'give the change' },
      mood: 'smug',
      says: { az: 'on səkkiz manat əlli qəpik. buyur.', en: 'eighteen fifty. here you are.' },
      example: csharp('decimal cash = 20.00m;\ndecimal tea = 1.50m;\nConsole.WriteLine(cash - tea);', '18.50'),
      meaning: {
        az: '`decimal` yazdığın sıfırları da yadda saxlayır, ona görə `18.5` yox, `18.50` çıxır.',
        en: 'a `decimal` also remembers the zeros you wrote, so it prints `18.50` and not `18.5`.',
      },
      Picture: Change,
    },
    {
      label: { az: '`m`-i unut', en: 'forget the `m`' },
      mood: 'furious',
      says: { az: 'bu nə puldur? möhürü yoxdur!', en: 'what kind of money is this? there is no stamp on it!' },
      example: csharp('decimal price = 0.1;\nConsole.WriteLine(price);', "error CS0664: Literal of type double cannot be implicitly converted to type 'decimal'; use an 'M' suffix to create a literal of this type"),
      meaning: {
        az: 'compiler həll yolunu da deyir: “use an \'M\' suffix”, yəni sonuna `m` əlavə et. böyük `M` də olar, kiçik `m` də.',
        en: 'the compiler even tells you what to do: “use an \'M\' suffix”, so add an `m` at the end. both `M` and `m` work.',
      },
      Picture: WithoutM,
    },
  ],
}

const textAndTruth: Part = {
  title: { az: '`bool`, `char` və `string`', en: '`bool`, `char` and `string`' },
  paragraphs: [
    {
      az: '`bool` yalnız iki dəyər tanıyır: `true` və ya `false`. “açıqdır?”, “ödənilib?” kimi hə/yox suallarının cavabıdır.',
      en: 'a `bool` knows only two values: `true` or `false`. it is for yes or no questions, like “is it open?” or “is it paid?”.',
    },
    {
      az: '`char` bir simvoldur və tək dırnaqda yazılır: `\'B\'`. `string` isə mətndir, istənilən uzunluqda, qoşa dırnaqda: `"dolma"`. `"B"` ilə `\'B\'` eyni şey deyil.',
      en: 'a `char` is one character, in single quotes: `\'B\'`. a `string` is text of any length, in double quotes: `"dolma"`. `"B"` and `\'B\'` are not the same thing.',
    },
    {
      az: 'dırnaqdakı rəqəm də mətndir. `"5"` ilə hesab aparmaq olmur.',
      en: 'a digit in quotes is text too. you can’t do maths with `"5"`.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma bir sözlə cavab verir. nə soruşaq?', en: 'dolma answers in one word. what do we ask?' },
  choices: [
    {
      label: same('`bool`'),
      mood: 'calm',
      says: { az: 'hə.', en: 'yes.' },
      example: csharp('bool open = true;\nConsole.WriteLine(open);', 'True'),
      meaning: {
        az: 'kodda `true` kiçik hərflədir, ekrana isə `True` çıxır.',
        en: 'in code `true` is small, but it is printed as `True`.',
      },
      Picture: YesOrNo,
    },
    {
      label: same('`char`'),
      mood: 'sleepy',
      says: { az: 'B.', en: 'B.' },
      example: csharp("char table = 'B';\nConsole.WriteLine(table);", 'B'),
      meaning: {
        az: 'tək dırnaq, tək simvol. ora iki hərf sığmır.',
        en: 'single quotes, single character. two letters do not fit.',
      },
      Picture: OneCharacter,
    },
    {
      label: same('`string`'),
      mood: 'happy',
      says: { az: 'dolma.', en: 'dolma.' },
      example: csharp('string guest = "dolma";\nConsole.WriteLine(guest);', 'dolma'),
      meaning: {
        az: 'ad, cümlə, ünvan, telefon nömrəsi: hamısı `string`-dir.',
        en: 'a name, a sentence, an address, a phone number: they are all a `string`.',
      },
      Picture: Text,
    },
    {
      label: same('`"2" + "3"`'),
      mood: 'smug',
      says: { az: 'iyirmi üç.', en: 'twenty-three.' },
      example: csharp('string a = "2";\nstring b = "3";\nConsole.WriteLine(a + b);', '23'),
      meaning: {
        az: '`+` ədədləri toplayır, `string`-ləri isə yan-yana yapışdırır. ona görə 5 yox, `23`.',
        en: '`+` adds numbers, but it glues strings together. so it is `23`, not 5.',
      },
      Picture: GluedText,
    },
  ],
}

const varAndConst: Part = {
  title: { az: '`var` və `const`', en: '`var` and `const`' },
  paragraphs: [
    {
      az: '`var` yazanda tipi compiler özü tapır: sağdakı dəyərə baxır. bu “tipsiz” demək deyil. tip bir dəfə seçilir və sonra dəyişmir.',
      en: 'with `var` the compiler finds the type by itself: it looks at the value on the right. this does not mean “no type”. the type is chosen once and never changes.',
    },
    {
      az: '`const` isə heç vaxt dəyişməyən dəyər üçündür: həftədə 7 gün, zalda 4 masa. kimsə səhvən dəyişmək istəsə, compiler icazə vermir. belə adlar böyük hərflə başlayır.',
      en: '`const` is for a value that never changes: 7 days in a week, 4 tables in the room. if somebody tries to change it by mistake, the compiler says no. these names start with a capital letter.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud bankaları özü idarə etmək istəyir:', en: 'noxud wants to be in charge of the jars:' },
  choices: [
    {
      label: same('`var`'),
      mood: 'smug',
      says: { az: 'içinə baxdım, tipini bildim. dahiyəm.', en: 'one look inside and i knew the type. genius.' },
      example: csharp('var glasses = 5;\nvar guest = "dolma";\nConsole.WriteLine(glasses);\nConsole.WriteLine(guest);', '5\ndolma'),
      meaning: {
        az: '`glasses` `int` oldu, `guest` isə `string`. elə bil tipləri özün yazmısan.',
        en: '`glasses` became an `int` and `guest` a `string`, just as if you had written the types yourself.',
      },
      Picture: Guessed,
    },
    {
      label: { az: '`var`-a başqa tip', en: 'another type into `var`' },
      mood: 'shocked',
      says: { az: '`var` axı hər şeyi götürürdü!', en: 'but i thought `var` takes anything!' },
      example: csharp('var glasses = 5;\nglasses = "five";', "error CS0029: Cannot implicitly convert type 'string' to 'int'"),
      meaning: {
        az: 'yox, götürmür. birinci sətirdə `glasses` artıq `int` olub, ora mətn qoymaq olmaz.',
        en: 'it does not. `glasses` became an `int` in the first line, and text can’t go in there.',
      },
      Picture: WrongThing,
    },
    {
      label: same('`const`'),
      mood: 'calm',
      says: { az: 'bağladım, açarını da uddum.', en: 'i locked it and swallowed the key.' },
      example: csharp('const int Tables = 4;\nConsole.WriteLine(Tables);', '4'),
      meaning: {
        az: '`const` dəyərini elə yarananda almalıdır. oxumaq adi dəyişən kimidir.',
        en: 'a `const` must get its value right where it is created. reading it works like with any variable.',
      },
      Picture: Sealed,
    },
    {
      label: { az: '`const`-u dəyiş', en: 'change the `const`' },
      mood: 'crying',
      says: { az: 'mənə bir masa da lazımdır! açar hanı?', en: 'i need one more table! where is the key?' },
      example: csharp('const int Tables = 4;\nTables = 5;', 'error CS0131: The left-hand side of an assignment must be a variable, property or indexer'),
      meaning: {
        az: 'mesaj belə deyir: `=`-in solunda dəyişə bilən bir şey olmalıdır. `const` isə dəyişən deyil.',
        en: 'the message says: on the left of `=` there must be something that can change. a `const` can’t.',
      },
      Picture: SealedForever,
    },
  ],
}

const conversion: Part = {
  title: { az: 'bir tipdən o birinə', en: 'from one type to another' },
  paragraphs: [
    {
      az: '`int`-dən `double`-a keçid özü baş verir, çünki heç nə itmir. buna implicit conversion deyilir.',
      en: 'going from `int` to `double` happens by itself, because nothing gets lost. this is an implicit conversion.',
    },
    {
      az: '`double`-dan və ya `decimal`-dan `int`-ə keçəndə kəsr itə bilər, ona görə C# səndən açıq razılıq istəyir: qarşısına `(int)` yazırsan. buna cast, yəni explicit conversion deyilir. cast yuvarlaqlaşdırmır, kəsri kəsib atır.',
      en: 'going from `double` or `decimal` to `int` can lose the fraction, so C# wants you to say it clearly: you write `(int)` in front. this is a cast, an explicit conversion. a cast does not round, it cuts the fraction off.',
    },
    {
      az: 'mətndən ədəd almaq üçün cast işləmir, `int.Parse("5")` lazımdır. o, mətni oxuyub ədədə çevirir.',
      en: 'a cast can’t turn text into a number. for that you need `int.Parse("5")`, which reads the text and gives a number.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri dəyərləri bankadan bankaya uçurur:', en: 'xəzri blows values from jar to jar:' },
  choices: [
    {
      label: { az: '`int`-dən `double`-a', en: '`int` to `double`' },
      mood: 'calm',
      says: { az: 'keçdi. çatanda hər şey yerində idi.', en: 'it flew over. nothing got lost on the way.' },
      example: csharp('int glasses = 5;\ndouble amount = glasses;\nConsole.WriteLine(amount / 2);', '2.5'),
      meaning: {
        az: 'cast lazım olmadı. `amount` artıq `double`-dır, ona görə yarısı 2.5 çıxır.',
        en: 'no cast needed. `amount` is a `double` now, so half of it is 2.5.',
      },
      Picture: BiggerJar,
    },
    {
      label: { az: '`(int)` ilə cast', en: 'a cast with `(int)`' },
      mood: 'smug',
      says: { az: 'hə, 99 qəpiyi mən götürmüşdüm.', en: 'yes, it was me. i took the 99.' },
      example: csharp('decimal cash = 19.99m;\nint inJar = (int)cash;\nConsole.WriteLine(inJar);\nConsole.WriteLine(cash);', '19\n19.99'),
      meaning: {
        az: '20 yox, 19: cast kəsri atır. `cash` özü isə dəyişmir, `inJar`-a onun kəsilmiş surəti gedir.',
        en: '19 and not 20: a cast drops the fraction. `cash` itself does not change, only the copy in `inJar` was cut.',
      },
      Picture: FractionGone,
    },
    {
      label: same('`int.Parse`'),
      mood: 'happy',
      says: { az: 'dırnaqları üfürdüm, içindən 5 çıxdı!', en: 'i blew the quotes away, and there was a 5!' },
      example: csharp('string written = "5";\nint glasses = int.Parse(written);\nConsole.WriteLine(glasses + 3);', '8'),
      meaning: {
        az: '`"5"` mətn idi, `int.Parse`-dan sonra 5 ədəddir və toplanır. klaviaturadan gələn hər şey əvvəlcə `string` olur, ona görə bu, tez-tez lazım olacaq.',
        en: '`"5"` was text. after `int.Parse` it is the number 5 and can be added. everything typed on a keyboard arrives as a `string`, so you will need this often.',
      },
      Picture: ReadAsNumber,
    },
    {
      label: same('`int.Parse("five")`'),
      mood: 'shocked',
      says: { az: 'bu rəqəm deyil, sözdür! hər şey dayandı!', en: 'that is a word, not a number! everything stopped!' },
      example: csharp('string written = "five";\nint glasses = int.Parse(written);\nConsole.WriteLine(glasses);', "Unhandled exception. System.FormatException: The input string 'five' was not in a correct format."),
      meaning: {
        az: 'compiler-in etirazı yoxdur: `written` `string`-dir. problem proqram işləyəndə çıxır və proqram dayanır. belə xəta exception adlanır, onun öz dərsi var.',
        en: 'the compiler does not complain: `written` is a `string`. the problem only shows up while the program runs, and the program stops. such an error is called an exception and has its own lesson.',
      },
      Picture: NotANumber,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'copy', idea: 'variables',
    example: run('int cups = 3;\nint plates = cups;\ncups = 7;\nplates = plates + 1;\nConsole.WriteLine(cups);\nConsole.WriteLine(plates);'),
    explanation: {
      az: '`plates` 3-ün surətini aldı və `cups`-dan ayrıldı. sonra `cups` 7 oldu, `plates` isə 3 + 1, yəni 4.',
      en: '`plates` got a copy of the 3, and that was the end of it. then `cups` became 7, and `plates` 3 + 1, so 4.',
    },
  },
  {
    kind: 'choice', id: 'price-type', idea: 'numbers',
    question: { az: 'paxlavanın qiymətini saxlamalısan. hansı sətir düzdür?', en: 'you have to store the price of a baklava. which line is right?' },
    options: [
      same('`decimal price = 2.40m;`'),
      same('`decimal price = 2.40;`'),
      same('`double price = 2.40m;`'),
      same('`int price = 2.40;`'),
    ],
    explanation: {
      az: 'pul üçün `decimal`, ədədin sonunda isə `m`. qalan üç sətir işə düşmür: tip ilə dəyər uyğun gəlmir.',
      en: 'money wants `decimal`, with an `m` after the number. the other three lines do not even start: the type and the value don’t match.',
    },
  },
  {
    kind: 'output', id: 'cast', idea: 'conversion',
    example: csharp('double litres = 7.8;\nint whole = (int)litres;\nConsole.WriteLine(whole);\nConsole.WriteLine(litres);', '7\n7.8'),
    explanation: {
      az: 'cast yuvarlaqlaşdırmır, kəsri atır: 7. `litres` isə olduğu kimi qalır.',
      en: 'a cast does not round, it drops the fraction: 7. `litres` stays the way it was.',
    },
  },
  {
    kind: 'output', id: 'text-number', idea: 'text',
    example: csharp('string age = "7";\nConsole.WriteLine(age + 1);\nConsole.WriteLine(int.Parse(age) + 1);', '71\n8'),
    explanation: {
      az: 'birincidə `age` mətndir, `+` 1-i onun yanına yapışdırır. ikincidə `int.Parse` əvvəlcə ədəd 7-ni verir.',
      en: 'in the first line `age` is text, and `+` glues the 1 to it. in the second one `int.Parse` gives the number 7 first.',
    },
  },
  {
    kind: 'choice', id: 'var-type', idea: 'var',
    question: { az: 'bu kodu işə salsan, nə olar?', en: 'what happens when you run this code?' },
    example: { language: 'csharp', code: 'var open = true;\nopen = "yes";' },
    options: [
      { az: 'işə düşmür: `open` artıq `bool`-dur', en: 'it does not start: `open` is already a `bool`' },
      { az: 'işləyir: `var` hər tipi götürür', en: 'it works: `var` takes any type' },
      { az: 'işləyir: `"yes"` özü `true` olur', en: 'it works: `"yes"` turns into `true`' },
      { az: 'işə düşmür: `var` yalnız ədəd üçündür', en: 'it does not start: `var` is only for numbers' },
    ],
    explanation: {
      az: '`var` tipi birinci dəyərdən götürür, burada `bool`. sonra ora `string` qoymaq olmaz.',
      en: '`var` takes the type from the first value, here `bool`. after that a `string` can’t go in.',
    },
  },
  {
    kind: 'choice', id: 'char-string', idea: 'text',
    question: { az: "`'A'` ilə `\"A\"` arasında fərq nədir?", en: "what is the difference between `'A'` and `\"A\"`?" },
    options: [
      { az: 'birincisi `char`, ikincisi `string`-dir', en: 'the first one is a `char`, the second one a `string`' },
      { az: 'birincisi `string`, ikincisi `char`-dır', en: 'the first one is a `string`, the second one a `char`' },
      { az: 'fərq yoxdur, ikisi də `string`-dir', en: 'there is none, both are a `string`' },
      { az: 'fərq yoxdur, ikisi də `char`-dır', en: 'there is none, both are a `char`' },
    ],
    explanation: {
      az: 'tək dırnaq bir simvoldur, `char`. qoşa dırnaq mətndir, içində bir hərf olsa da `string`-dir.',
      en: 'single quotes mean one character, a `char`. double quotes mean text, a `string`, even with one letter in it.',
    },
  },
  {
    kind: 'choice', id: 'tiny-error', idea: 'numbers',
    question: { az: 'bu kod niyə düz `3.3` yazmır?', en: 'why does this code not print exactly `3.3`?' },
    example: csharp('double sum = 1.1 + 2.2;\nConsole.WriteLine(sum);', '3.3000000000000003'),
    options: [
      { az: '`double` belə ədədləri ikilik formada təxmini saxlayır', en: 'a `double` stores such numbers in binary, only approximately' },
      { az: '`double` yalnız tam ədədlər üçün nəzərdə tutulub', en: 'a `double` is only made for whole numbers' },
      { az: '`Console.WriteLine` sonuna təsadüfi rəqəmlər əlavə edir', en: '`Console.WriteLine` puts random digits at the end' },
      { az: 'ədədlərin sonunda `m` olmadığı üçün compiler səhv edir', en: 'without an `m` after the numbers the compiler makes a mistake' },
    ],
    explanation: {
      az: '1.1 və 2.2 ikilik formaya tam sığmır. dəqiq cavab lazımdırsa, məsələn pul üçün, `decimal` götür.',
      en: '1.1 and 2.2 do not fit exactly into binary. when you need an exact answer, for example with money, use `decimal`.',
    },
  },
  {
    kind: 'choice', id: 'no-value', idea: 'variables',
    question: { az: 'bu kod nə edir?', en: 'what does this code do?' },
    example: { language: 'csharp', code: 'int glasses = 3;\nint sugar;\nConsole.WriteLine(glasses + sugar);' },
    options: [
      { az: 'işə düşmür, çünki `sugar`-a dəyər verilməyib', en: 'it does not start, because `sugar` never got a value' },
      { az: '3 yazır, çünki boş `int` 0-dır', en: 'it prints 3, because an empty `int` is 0' },
      { az: '`3sugar` yazır, çünki `sugar` mətndir', en: 'it prints `3sugar`, because `sugar` is text' },
      { az: '3 yazır, çünki boş dəyişən buraxılır', en: 'it prints 3, because an empty variable is skipped' },
    ],
    explanation: {
      az: 'compiler dəyərsiz dəyişəni oxumağa icazə vermir: `Use of unassigned local variable`.',
      en: 'the compiler does not let you read a variable without a value: `Use of unassigned local variable`.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-type', idea: 'variables',
    question: { az: 'dəyişənin tipi nəyi müəyyən edir?', en: 'what does the type of a variable decide?' },
    options: [
      { az: 'içində hansı dəyərlərin ola biləcəyini', en: 'which values can be in it' },
      { az: 'dəyərinin neçə dəfə dəyişəcəyini', en: 'how many times its value will change' },
      { az: 'ekranda hansı sətirdə çıxacağını', en: 'on which line of the screen it is printed' },
    ],
    explanation: { az: 'məsələn, `int`-in içində yalnız tam ədəd ola bilər. tip bir dəfə seçilir və dəyişmir.', en: 'for example, only whole numbers can be in an `int`. the type is chosen once and does not change.' },
  },
  {
    kind: 'choice', id: 'k-decimal', idea: 'numbers',
    question: { az: 'pulu niyə `double`-da yox, `decimal`-da saxlayırıq?', en: 'why do we keep money in a `decimal` and not in a `double`?' },
    options: [
      { az: '`decimal` 0.1 kimi ədədləri dəqiq saxlayır', en: 'a `decimal` stores numbers like 0.1 exactly' },
      { az: '`decimal` manat işarəsini özü əlavə edir', en: 'a `decimal` adds the currency sign by itself' },
      { az: '`double`-a yalnız kiçik ədədlər sığır', en: 'only small numbers fit into a `double`' },
    ],
    explanation: { az: '`double`-dakı xırda səhvlər minlərlə hesabda yığılıb görünən fərqə çevrilə bilər.', en: 'over thousands of bills, the tiny errors of `double` can add up to a difference you notice.' },
  },
  {
    kind: 'choice', id: 'k-implicit', idea: 'conversion',
    question: { az: '`int`-dən `double`-a cast lazım deyil, əksinə isə lazımdır. niyə?', en: 'you need no cast from `int` to `double`, but you need one the other way. why?' },
    options: [
      { az: '`double`-dan `int`-ə keçəndə kəsr itə bilər', en: 'going from `double` to `int` can lose the fraction' },
      { az: '`int`-dən `double`-a keçəndə kəsr itə bilər', en: 'going from `int` to `double` can lose the fraction' },
      { az: '`double` mətndir, onu əvvəlcə oxumaq lazımdır', en: 'a `double` is text and has to be read first' },
    ],
    explanation: { az: 'nəsə itə bilərsə, C# bunu bilə-bilə etdiyini görmək istəyir: `(int)` yazırsan.', en: 'when something can get lost, C# wants to see that you mean it: you write `(int)`.' },
  },
  {
    kind: 'choice', id: 'k-const', idea: 'var',
    question: { az: 'niyə adi dəyişən yox, `const` yazırıq?', en: 'why do we write `const` and not a normal variable?' },
    options: [
      { az: 'dəyəri heç kim səhvən dəyişə bilməsin deyə', en: 'so that nobody can change the value by mistake' },
      { az: 'tipini compiler özü tapsın deyə', en: 'so that the compiler finds the type by itself' },
      { az: 'dəyərini sonra vermək mümkün olsun deyə', en: 'so that it can get its value later' },
    ],
    explanation: { az: '`const` dəyərini yarananda alır və sonra dəyişmir. tipi tapdıran isə `var`-dır.', en: 'a `const` gets its value when it is created and never changes. the one that finds the type is `var`.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'dəyişən dəyəri adı ilə yadda saxlayır, tipi isə orada nə ola biləcəyini və onunla nə edə biləcəyini deyir.',
    en: 'a variable remembers a value under a name, and its type says what it can hold and what you can do with it.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'kamran', right: 'dolma' },
    Props: CashProps,
    shots: [
      { seconds: 2, speaker: 'kamran', text: { az: 'bu bankaya 19.99 manat qoydum.', en: 'i put 19.99 into this jar.' }, moods: { dolma: 'asleep' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'içində 19-dur. 99 qəpiyi kim oğurladı?', en: 'there is only 19 in it. who stole the 99?' }, moods: { kamran: 'smug', noxud: 'shocked', dolma: 'asleep' } },
      { seconds: 1.9, speaker: 'noxud', text: { az: 'mən yalnız qənd yeyirəm!', en: 'i only ever eat sugar!' }, moods: { noxud: 'crying', kamran: 'smug', dolma: 'asleep' } },
      { seconds: 1.8, speaker: 'dolma', text: { az: 'int.', en: 'int.' }, moods: { dolma: 'sleepy', kamran: 'shocked', noxud: 'shocked' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'int kimdir? qapıları bağlayın!', en: 'who is int? lock the doors!' }, moods: { kamran: 'furious', noxud: 'happy', dolma: 'asleep' } },
    ],
  },
  parts: [variables, numbers, money, textAndTruth, varAndConst, conversion],
  mistakes: [
    {
      title: { az: 'kəsri `int`-ə qoymaq', en: 'putting a fraction into an `int`' },
      wrong: csharp('int litres = 2.5;\nConsole.WriteLine(litres);', "error CS0266: Cannot implicitly convert type 'double' to 'int'. An explicit conversion exists (are you missing a cast?)"),
      right: csharp('double litres = 2.5;\nConsole.WriteLine(litres);', '2.5'),
      why: {
        az: 'mesaj cast təklif edir, amma onda 2 qalar. kəsr sənə lazımdırsa, tipi dəyiş: `double`, pul üçün `decimal`.',
        en: 'the message offers a cast, but that would leave you with 2. if you need the fraction, change the type: `double`, or `decimal` for money.',
      },
    },
    {
      title: { az: 'mətnlə hesab aparmaq', en: 'doing maths with text' },
      wrong: csharp('string glasses = "5";\nConsole.WriteLine(glasses + 3);', '53'),
      right: csharp('string glasses = "5";\nConsole.WriteLine(int.Parse(glasses) + 3);', '8'),
      why: {
        az: 'səhv mesajı yoxdur, ona görə bunu tapmaq çətindir. bir tərəf `string`-dirsə, `+` toplamır, yapışdırır.',
        en: 'there is no error message, so this one is hard to find. when one side is a `string`, `+` does not add, it glues.',
      },
    },
    {
      title: { az: 'eyni dəyişəni iki dəfə elan etmək', en: 'declaring the same variable twice' },
      wrong: csharp('int glasses = 5;\nint glasses = 8;\nConsole.WriteLine(glasses);', "error CS0128: A local variable or function named 'glasses' is already defined in this scope"),
      right: csharp('int glasses = 5;\nglasses = 8;\nConsole.WriteLine(glasses);', '8'),
      why: {
        az: 'tip yazmaq “təzə dəyişən yarat” deməkdir. dəyişən artıq varsa, yalnız adını yaz.',
        en: 'writing the type means “make a new variable”. when it already exists, only write its name.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'elan etmək: tip, ad, dəyər. tip bir dəfə yazılır', en: 'to declare: type, name, value. the type is written once' },
      { az: '`int` tam ədəd, `double` kəsr, `decimal` pul (`2.40m`)', en: '`int` for whole numbers, `double` for fractions, `decimal` for money (`2.40m`)' },
      { az: '`bool` hə/yox, `char` bir simvol `\'B\'`, `string` mətn `"dolma"`', en: '`bool` for yes or no, `char` for one character `\'B\'`, `string` for text `"dolma"`' },
      { az: '`var`: tipi compiler tapır, sonra dəyişmir', en: '`var`: the compiler finds the type, and then it stays' },
      { az: '`const`: dəyər heç vaxt dəyişmir', en: '`const`: the value never changes' },
      { az: '`(int)19.99` 19 verir, `int.Parse("5")` 5 verir', en: '`(int)19.99` gives 19, `int.Parse("5")` gives 5' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'hər müştəri nəyisə saxlamaq istəyir. ona düzgün tipi ver.', en: 'every customer wants to store something. give them the right type.' },
    customers: [
      { who: 'samo', order: { az: 'bu gün neçə stəkan çay süzdüyümü saxlamaq istəyirəm.', en: 'i want to store how many glasses of tea i poured today.' }, answers: [same('`int`'), same('`string`'), same('`bool`')] },
      { who: 'nergiz', order: { az: 'bir manat iyirmi qəpiklik qiyməti qəpiyinə qədər dəqiq saxla.', en: 'a price of 1.20, please, exact to the last penny.' }, answers: [same('`decimal`'), same('`double`'), same('`int`')] },
      { who: 'lale', order: { az: 'çayxana açıqdır, ya yox? saxlamaq istədiyim yalnız budur.', en: 'is the tea house open or not? that is all i need to store.' }, answers: [same('`bool`'), same('`char`'), same('`int`')] },
      { who: 'kamran', order: { az: 'şübhəlinin adını yaz. gizli saxla.', en: 'the name of my suspect. and keep it secret.' }, answers: [same('`string`'), same('`char`'), same('`bool`')] },
      { who: 'xezri', order: { az: 'küləyin sürəti: saniyədə 17.4 metr. təxmini də olar.', en: 'my wind speed: 17.4 metres per second. roughly is fine.' }, answers: [same('`double`'), same('`int`'), same('`string`')] },
      { who: 'dolma', order: { az: 'K.', en: 'K.' }, answers: [same('`char`'), same('`double`'), same('`bool`')] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: C# built-in types', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/built-in-types' },
    { title: 'Microsoft Learn: floating-point types (double, decimal)', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/floating-point-numeric-types' },
    { title: 'Microsoft Learn: casting and type conversions', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/types/casting-and-type-conversions' },
    { title: 'Microsoft Learn: const', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/const' },
  ],
}
