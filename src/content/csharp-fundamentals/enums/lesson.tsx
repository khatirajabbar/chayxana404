import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  AnyTextGoes, FreeTea, FromZero, LargeChosen, LargePrice, LargeRead, LetterIgnored, MenuWithNumbers, NotDefined, NotOnTheBoard,
  NumberToName, OwnNumbers, SevenIsNobody, SevenRead, SizesProps, SmallLetter, SmallPrice, WholeMenu,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const sizes = '\n\nenum Size { Small, Medium, Large }'

const fewNames: Part = {
  title: { az: '`enum`: seçimlərin öz tipi', en: '`enum`: a type for choices' },
  paragraphs: [
    {
      az: 'bəzi dəyərlərin cəmi bir neçə variantı olur: stəkanın ölçüsü, həftənin günü, masanın vəziyyəti. `enum` ilə belə bir tip yaradıb variantların adlarını özün sadalayırsan.',
      en: 'some values have only a few options: the size of a glass, the day of the week, the state of a table. with `enum` you make a type for them and list the names of the options yourself.',
    },
    {
      az: 'kodun altındakı `enum Size { … }` sətri üç adı olan tip yaradır. dəyər həmişə tipin adı ilə yazılır: `Size.Large`. class kimi, `enum` da bu fayllarda statement-lərdən aşağıda durur.',
      en: 'the line `enum Size { … }` at the bottom of the code makes a type with three names. you write a value together with the name of its type: `Size.Large`. like a class, an `enum` stands below the statements in files like these.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz stəkanın ölçüsünü yazır. necə?', en: 'nərgiz writes down the size of the glass. how?' },
  choices: [
    {
      label: same('`Size.Large`'),
      mood: 'happy',
      says: { az: 'lövhədən seçdim: böyük!', en: 'picked from the board: large!' },
      example: csharp('Size size = Size.Large;\nConsole.WriteLine(size);\nConsole.WriteLine(size == Size.Small);' + sizes, 'Large\nFalse'),
      meaning: {
        az: '`size` dəyişəninin tipi `Size`-dır. ekrana adı yazılır, `==` isə iki seçimi müqayisə edir.',
        en: 'the type of the variable `size` is `Size`. its name is printed, and `==` compares two choices.',
      },
      Picture: LargeChosen,
    },
    {
      label: same('`Size.Lagre`'),
      mood: 'shocked',
      says: { az: '“lagre”? lövhədə belə ölçü yoxdur!', en: '“lagre”? there is no such size on the board!' },
      example: csharp('Size size = Size.Lagre;' + sizes, "error CS0117: 'Size' does not contain a definition for 'Lagre'"),
      meaning: {
        az: 'hərf səhvini compiler proqram işə düşməzdən əvvəl tapdı. enum-un əsas xeyri budur.',
        en: 'the compiler found the typo before the program started. this is the main reason to use an enum.',
      },
      Picture: NotOnTheBoard,
    },
    {
      label: { az: '`string` ilə: `"lagre"`', en: 'with a `string`: `"lagre"`' },
      mood: 'crying',
      says: { az: 'böyük istəmişdi, balaca verdim. niyə, bilmirəm…', en: 'they wanted a big one and got a small one. no idea why…' },
      example: csharp('string size = "lagre";\nif (size == "large")\n{\n    Console.WriteLine("big glass");\n}\nelse\n{\n    Console.WriteLine("small glass");\n}', 'small glass'),
      meaning: {
        az: '`string`-ə istənilən mətn düşür, ona görə compiler susur. səhv ancaq qonaq narazı olanda görünür.',
        en: 'any text fits into a `string`, so the compiler says nothing. you only notice the mistake when a guest complains.',
      },
      Picture: AnyTextGoes,
    },
  ],
}

const behind: Part = {
  title: { az: 'hər adın arxasında ədəd var', en: 'there is a number behind every name' },
  paragraphs: [
    {
      az: 'kompüter hər adı ədəd kimi saxlayır. özün yazmasan, birincisi 0, ikincisi 1 olur və belə davam edir. ədədi görmək üçün cast yazılır: `(int)Size.Large`.',
      en: 'the computer keeps every name as a number. if you don’t choose them, the first one is 0, the next one 1, and so on. to see the number, write a cast: `(int)Size.Large`.',
    },
    {
      az: 'ədədi özün də verə bilərsən: `Small = 100`. verilməyən ad özündən əvvəlkindən bir çox olur. əksinə, `(Size)2` ədəddən ad düzəldir, amma belə adın olub-olmadığını yoxlamır. ad yoxdursa, ekrana ədədin özü yazılır.',
      en: 'you can also choose the numbers: `Small = 100`. a name without one gets one more than the name before it. the other way round, `(Size)2` turns a number into a name, but it does not check that such a name exists. without a name, the number itself is printed.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran adların gizli kodlarını açır:', en: 'kamran cracks the secret codes of the names:' },
  choices: [
    {
      label: same('`(int)Size.Large`'),
      mood: 'smug',
      says: { az: 'demək böyüyün əsl adı 2-dir. bilirdim!', en: 'so Large is really called 2. i knew it!' },
      example: csharp('Console.WriteLine((int)Size.Small);\nConsole.WriteLine((int)Size.Large);' + sizes, '0\n2'),
      meaning: {
        az: 'sayma burada da 0-dan başlayır, ona görə üçüncü adın ədədi 2-dir.',
        en: 'counting starts at 0 here too, so the third name has the number 2.',
      },
      Picture: FromZero,
    },
    {
      label: same('`Small = 100`'),
      mood: 'calm',
      says: { az: 'yüz, iki yüz, üç yüz əlli. bunlar millilitrdir.', en: 'a hundred, two hundred, three fifty. millilitres.' },
      example: csharp('Console.WriteLine((int)Size.Small);\nConsole.WriteLine((int)Size.Large);\n\nenum Size { Small = 100, Medium = 200, Large = 350 }', '100\n350'),
      meaning: {
        az: 'ədədin mənası varsa, onu özün yaz. ədədlər fayla və ya database-ə yazılırsa, bu daha vacibdir: sonra araya yeni ad salsan, köhnə ədədlər dəyişməz.',
        en: 'when the number means something, write it yourself. it matters even more when the numbers go into a file or a database: if you add a name in between later, the old numbers stay the same.',
      },
      Picture: OwnNumbers,
    },
    {
      label: same('`(Size)2`'),
      mood: 'happy',
      says: { az: 'şifrə 2… və qapı açıldı: Large!', en: 'code 2… and the door opens: Large!' },
      example: csharp('Size size = (Size)2;\nConsole.WriteLine(size);' + sizes, 'Large'),
      meaning: {
        az: 'cast olmasa, compiler `int`-i `Size` dəyişəninə qoymağa icazə vermir. cast “bilirəm, nə edirəm” deməkdir.',
        en: 'without the cast the compiler does not let this `int` into a `Size` variable. a cast means “i know what i am doing”.',
      },
      Picture: NumberToName,
    },
    {
      label: same('`(Size)7`'),
      mood: 'shocked',
      says: { az: '7? belə şübhəli yoxdur, amma içəri girib!', en: '7? no such suspect, and yet it got in!' },
      example: csharp('Size size = (Size)7;\nConsole.WriteLine(size);' + sizes, '7'),
      meaning: {
        az: 'xəta olmadı! ada uyğun gəlməyən ədəd də saxlanılır və ekrana ədədin özü yazılır. kənardan gələn ədədi yoxla, necəsini son hissədə görəcəksən.',
        en: 'no error! a number without a name is kept too, and the number itself is printed. check numbers that come from outside. the last part shows how.',
      },
      Picture: SevenIsNobody,
    },
  ],
}

const priceOf = (size: string, prints: string) =>
  csharp(`Size size = Size.${size};\nint price = size switch\n{\n    Size.Small => 1,\n    Size.Medium => 2,\n    Size.Large => 3,\n    _ => 0\n};\nConsole.WriteLine(price);\n\nenum Size { Small, Medium, Large${size === 'Huge' ? ', Huge' : ''} }`, prints)

const deciding: Part = {
  title: { az: '`enum` və `switch`: yaxşı cütlük', en: '`enum` and `switch`: a good pair' },
  paragraphs: [
    {
      az: 'enum-un variantları əvvəlcədən bəllidir, ona görə hər biri üçün cavab yazmaq rahatdır. “control flow statement-ləri” dərsindəki switch expression burada yerinə düşür.',
      en: 'the options of an enum are known in advance, so it is easy to write an answer for each of them. the switch expression from the lesson “control flow statements” fits perfectly here.',
    },
    {
      az: '`Size.Small => 1` oxunur: “ölçü `Small`-dırsa, cavab 1-dir”. `_` isə “qalan hər şey” deməkdir, sonradan əlavə olunan adları da xətasız tutur. ona görə enum-a yeni ad əlavə edəndə `switch`-lərinə də baxmağı unutma.',
      en: 'read `Size.Small => 1` as “if the size is `Small`, the answer is 1”. the `_` means “everything else”, and it also takes names that are added later, without an error. so when you add a name to an enum, remember to look at your `switch`es too.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo qiyməti ölçüyə görə deyir. hansı ölçü?', en: 'samo tells the price by the size. which size?' },
  choices: [
    {
      label: same('`Size.Small`'),
      mood: 'calm',
      says: { az: 'balaca. bir manat. təşəkkür edirəm.', en: 'small. one manat. thank you.' },
      example: priceOf('Small', '1'),
      meaning: {
        az: 'birinci sətir uyğun gəldi və `price` 1 oldu.',
        en: 'the first line fits, so `price` is 1.',
      },
      Picture: SmallPrice,
    },
    {
      label: same('`Size.Large`'),
      mood: 'happy',
      says: { az: 'böyük. üç manat. qazanım artıq qaynayır!', en: 'large. three manat. my kettle is boiling already!' },
      example: priceOf('Large', '3'),
      meaning: {
        az: 'yalnız `size`-ın dəyəri dəyişdi, `switch` eyni qaldı.',
        en: 'only the value of `size` changed, the `switch` stayed the same.',
      },
      Picture: LargePrice,
    },
    {
      label: { az: 'yeni ad: `Huge`', en: 'a new name: `Huge`' },
      mood: 'shocked',
      says: { az: 'nəhəng. sıfır manat. pulsuzdur?!', en: 'huge. zero manat. it’s free?!' },
      example: priceOf('Huge', '0'),
      meaning: {
        az: 'enum-a `Huge` əlavə olunub, `switch`-ə isə yox. `_` onu tutub 0 verdi. xəta yoxdur, amma ən böyük çay pulsuz oldu: bu, logic error-dur.',
        en: 'somebody added `Huge` to the enum but not to the `switch`. the `_` caught it and gave 0. there is no error, but the biggest tea is free: that is a logic error.',
      },
      Picture: FreeTea,
    },
  ],
}

const reading: Part = {
  title: { az: 'mətndən enum-a', en: 'from text to an enum' },
  paragraphs: [
    {
      az: 'klaviaturadan və fayldan mətn gəlir, `Size` yox. `Enum.TryParse` mətnə uyğun adı axtarır: tapdısa, `True` qaytarır və cavabı `out Size size` ilə `size` dəyişəninə qoyur. tapmasa, `False` qaytarır, `size` isə ədədi 0 olan dəyəri alır.',
      en: 'a keyboard or a file gives you text, not a `Size`. `Enum.TryParse` looks for the name that fits the text: if it finds one, it returns `True` and puts the answer into the variable `size` through `out Size size`. if not, it returns `False`, and `size` gets the value with the number 0.',
    },
    {
      az: 'böyük-kiçik hərf fərqlidir: `"large"` tapılmır. baxılmasın deyə ikinci argument kimi `true` yaz. enum-dan mətnə isə `size.ToString()` ilə, ya da `$"{size}"` ilə keçirsən.',
      en: 'capital letters matter: `"large"` is not found. to ignore them, write `true` as the second argument. from an enum to text you go with `size.ToString()` or with `$"{size}"`.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri pəncərədən kağız uçurdur. üstündə nə yazılıb?', en: 'xəzri blows a note in through the window. what does it say?' },
  choices: [
    {
      label: same('`"Large"`'),
      mood: 'happy',
      says: { az: 'düz lövhədəki kimi yazmışam!', en: 'i wrote it just like on the board!' },
      example: csharp('bool ok = Enum.TryParse("Large", out Size size);\nConsole.WriteLine(ok);\nConsole.WriteLine(size);' + sizes, 'True\nLarge'),
      meaning: {
        az: 'ad hərfi-hərfinə uyğun gəldi. `size` indi mətn deyil, `Size.Large`-dır.',
        en: 'the name fits letter by letter. `size` is no longer text, it is `Size.Large`.',
      },
      Picture: LargeRead,
    },
    {
      label: same('`"large"`'),
      mood: 'furious',
      says: { az: 'bir hərfə görə mənə balaca çay verdilər!', en: 'one letter, and they gave me a small tea!' },
      example: csharp('bool ok = Enum.TryParse("large", out Size size);\nConsole.WriteLine(ok);\nConsole.WriteLine(size);' + sizes, 'False\nSmall'),
      meaning: {
        az: 'tapılmadı, amma `size` boş qalmır: ədədi 0 olan ad, yəni `Small` düşür. ona görə əvvəlcə `ok`-a bax, sonra `size`-a.',
        en: 'it was not found, but `size` is not empty: it gets the name with the number 0, which is `Small`. so look at `ok` first and at `size` after that.',
      },
      Picture: SmallLetter,
    },
    {
      label: same('`"large", true`'),
      mood: 'smug',
      says: { az: 'hərfin boyuna baxma, küləyə bax!', en: 'never mind the letters, mind the wind!' },
      example: csharp('bool ok = Enum.TryParse("large", true, out Size size);\nConsole.WriteLine(ok);\nConsole.WriteLine(size);' + sizes, 'True\nLarge'),
      meaning: {
        az: 'buradakı `true` “böyük-kiçik hərfə baxma” deməkdir. insanın yazdığı mətn üçün belə daha yaxşıdır.',
        en: 'the `true` here means “ignore capital and small letters”. that is better for text typed by people.',
      },
      Picture: LetterIgnored,
    },
    {
      label: same('`"7"`'),
      mood: 'shocked',
      says: { az: 'yeddi yazdım, qəbul etdilər?! hansı ölçüdür?', en: 'i wrote seven, and they took it?! what size is that?' },
      example: csharp('bool ok = Enum.TryParse("7", out Size size);\nConsole.WriteLine(ok);\nConsole.WriteLine(size);' + sizes, 'True\n7'),
      meaning: {
        az: '`TryParse` ədəd yazılmış mətni də qəbul edir və adın olub-olmadığını yoxlamır. bunun üçün növbəti hissədəki `Enum.IsDefined` var.',
        en: '`TryParse` also takes text with a number in it, and does not check that there is a name for it. for that there is `Enum.IsDefined`, in the next part.',
      },
      Picture: SevenRead,
    },
  ],
}

const allNames: Part = {
  title: { az: 'bütün adları gəzmək və yoxlamaq', en: 'walking through the names, and checking them' },
  paragraphs: [
    {
      az: 'menyuda bütün ölçüləri göstərmək istəyirsən? onları əllə yazma: `Enum.GetValues<Size>()` hamısını bir array-də verir. enum-a yeni ad əlavə etsən, menyu özü uzanar.',
      en: 'do you want to show all the sizes on a menu? don’t type them again: `Enum.GetValues<Size>()` gives you all of them in an array. add a name to the enum, and the menu gets longer by itself.',
    },
    {
      az: '`Enum.IsDefined(size)` isə yoxlayır: bu dəyərin enum-da adı varmı? `TryParse` `"7"` kimi mətni də qəbul edir, ona görə bu yoxlama lazım olur.',
      en: '`Enum.IsDefined(size)` checks: is there a name for this value in the enum? you need it, because `TryParse` accepts a text like `"7"` too.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud bütün ölçüləri görmək istəyir. çünki hamısını içəcək.', en: 'noxud wants to see all the sizes. the plan is to drink them all.' },
  choices: [
    {
      label: same('`GetValues`'),
      mood: 'happy',
      says: { az: 'balaca, orta, böyük. hərəsindən birini!', en: 'small, medium, large. one of each, please!' },
      example: csharp('Size[] sizes = Enum.GetValues<Size>();\nforeach (Size size in sizes)\n{\n    Console.WriteLine(size);\n}' + sizes, 'Small\nMedium\nLarge'),
      meaning: {
        az: '`foreach` hər adı bir dəfə verir. burada `< >` içində enum-un adı durur.',
        en: 'the `foreach` hands you every name once. the name of the enum stands in the `< >`.',
      },
      Picture: WholeMenu,
    },
    {
      label: { az: 'adı və qiyməti', en: 'the name and the price' },
      mood: 'shocked',
      says: { az: 'böyük dörd manat?! onda iki orta götürürəm.', en: 'four manat for a large?! two mediums, then.' },
      example: csharp('Size[] sizes = Enum.GetValues<Size>();\nforeach (Size size in sizes)\n{\n    Console.WriteLine($"{size}: {(int)size}");\n}\n\nenum Size { Small = 1, Medium = 2, Large = 4 }', 'Small: 1\nMedium: 2\nLarge: 4'),
      meaning: {
        az: 'bu dəfə ədədlər qiymətdir. `{size}` adı, `{(int)size}` isə arxasındakı ədədi yazır.',
        en: 'this time the numbers are prices. `{size}` writes the name, and `{(int)size}` the number behind it.',
      },
      Picture: MenuWithNumbers,
    },
    {
      label: same('`IsDefined`'),
      mood: 'smug',
      says: { az: '7 nömrəli ölçü? saxta stəkandır!', en: 'size number 7? that glass is a fake!' },
      example: csharp('Size size = (Size)7;\nConsole.WriteLine(size);\nConsole.WriteLine(Enum.IsDefined(size));' + sizes, '7\nFalse'),
      meaning: {
        az: '7-nin adı yoxdur, cavab `False`-dur. kənardan gələn dəyəri işlətməzdən əvvəl belə yoxla.',
        en: 'there is no name for 7, so the answer is `False`. check values from outside like this before you use them.',
      },
      Picture: NotDefined,
    },
  ],
}

const drinks = '\n\nenum Drink { Tea, Coffee, Milk }'

const quiz: Question[] = [
  {
    kind: 'output', id: 'taken-table', idea: 'numbers',
    example: csharp('Table table = Table.Taken;\nConsole.WriteLine(table);\nConsole.WriteLine((int)table);\n\nenum Table { Free, Taken, Closed }', 'Taken\n1'),
    explanation: {
      az: 'birinci sətir adı yazır. cast isə ədədi göstərir: `Free` 0-dır, `Taken` 1.',
      en: 'the first line prints the name. the cast shows the number: `Free` is 0, and `Taken` is 1.',
    },
  },
  {
    kind: 'output', id: 'floors', idea: 'numbers',
    example: csharp('Console.WriteLine((int)Floor.Hall);\nConsole.WriteLine((int)Floor.Roof);\n\nenum Floor { Cellar = 5, Hall, Roof = 9 }', '6\n9'),
    explanation: {
      az: '`Hall`-a ədəd verilməyib, ona görə `Cellar`-dan bir çoxdur: 6. `Roof`-un öz ədədi var.',
      en: '`Hall` has no number of its own, so it is one more than `Cellar`: 6. `Roof` has its own.',
    },
  },
  {
    kind: 'output', id: 'snow-plan', idea: 'switch',
    example: csharp('Weather today = Weather.Snow;\nstring plan = today switch\n{\n    Weather.Sun => "garden",\n    Weather.Rain => "window",\n    _ => "stove"\n};\nConsole.WriteLine(plan);\n\nenum Weather { Sun, Rain, Snow }', 'stove'),
    explanation: {
      az: '`Snow` üçün ayrıca sətir yoxdur, ona görə `_` cavab verir.',
      en: '`Snow` has no line of its own, so the `_` answers.',
    },
  },
  {
    kind: 'output', id: 'drink-eight', idea: 'numbers',
    example: csharp('Drink drink = (Drink)1;\nConsole.WriteLine(drink);\nConsole.WriteLine((Drink)8);' + drinks, 'Coffee\n8'),
    explanation: {
      az: '1 `Coffee`-dir, çünki sayma 0-dan başlayır. 8-in adı yoxdur, ona görə ədədin özü yazılır.',
      en: '1 is `Coffee`, because counting starts at 0. there is no name for 8, so the number itself is printed.',
    },
  },
  {
    kind: 'output', id: 'milk-typed', idea: 'text',
    example: csharp('string typed = "milk";\nbool ok = Enum.TryParse(typed, true, out Drink drink);\nConsole.WriteLine($"{ok} {drink}");\nConsole.WriteLine(Enum.GetValues<Drink>().Length);' + drinks, 'True Milk\n3'),
    explanation: {
      az: '`true` böyük-kiçik hərfə baxma deməkdir, ona görə `"milk"` tapıldı. enum-da üç ad var.',
      en: 'the `true` means “ignore capital letters”, so `"milk"` was found. there are three names in the enum.',
    },
  },
  {
    kind: 'choice', id: 'why-not-string', idea: 'type',
    question: { az: 'masanın vəziyyəti `free`, `taken` və ya `closed` olur. niyə `string` yox, enum?', en: 'a table is `free`, `taken` or `closed`. why an enum and not a `string`?' },
    options: [
      { az: 'səhv yazılmış adı compiler dərhal tapır', en: 'the compiler finds a misspelled name at once' },
      { az: 'enum-da mətn müqayisəsi böyük hərfə baxmır', en: 'an enum compares texts without looking at capitals' },
      { az: '`string` dəyişəninin dəyərini dəyişmək olmur', en: 'the value of a `string` variable can’t be changed' },
      { az: 'enum-a istənilən yeni söz proqram işləyəndə düşə bilir', en: 'an enum can take any new word while the program runs' },
    ],
    explanation: {
      az: '`Table.Fre` compile olunmur, `"fre"` isə səssizcə işləyir və səhv cavab verir.',
      en: '`Table.Fre` does not compile, but `"fre"` runs quietly and gives the wrong answer.',
    },
  },
  {
    kind: 'choice', id: 'tryparse-failed', idea: 'text',
    question: { az: '`Enum.TryParse` `False` qaytardı. `out` dəyişəninin içində nə var?', en: '`Enum.TryParse` returned `False`. what is in the `out` variable?' },
    options: [
      { az: 'ədədi 0 olan dəyər, ona görə ona inanma', en: 'the value with the number 0, so don’t trust it' },
      { az: 'yazılan mətnin özü, düzəldilməmiş halda', en: 'the text that was typed, just as it was' },
      { az: 'ada ən çox oxşayan enum dəyəri', en: 'the enum value whose name looks most like it' },
      { az: 'heç nə, dəyişən `null` olur', en: 'nothing, the variable is `null`' },
    ],
    explanation: {
      az: 'enum dəyişəni boş qala bilmir. əvvəlcə `bool` cavaba bax, sonra dəyişəni işlət.',
      en: 'an enum variable can’t be empty. look at the `bool` answer first, and use the variable after that.',
    },
  },
  {
    kind: 'choice', id: 'new-member', idea: 'switch',
    question: { az: '`enum Pay { Cash, Card }`-a `Phone` əlavə etdin. switch expression-da `_ => "cash desk"` var. `Pay.Phone` üçün nə olur?', en: 'you add `Phone` to `enum Pay { Cash, Card }`. a switch expression has `_ => "cash desk"`. what happens for `Pay.Phone`?' },
    options: [
      { az: '`"cash desk"` alınır, xəta görünmür', en: 'it gives `"cash desk"`, and you see no error' },
      { az: 'compiler xəta verir, `Phone` sətrini istəyir', en: 'the compiler gives an error and asks for a `Phone` line' },
      { az: 'proqram exception ilə dayanır', en: 'the program stops with an exception' },
      { az: '`"Phone"` alınır, çünki adı belədir', en: 'it gives `"Phone"`, because that is its name' },
    ],
    explanation: {
      az: '`_` qalan hər şeyi tutur, yeni adı da. ona görə yeni ad əlavə edəndə `switch`-lərə özün baxmalısan.',
      en: 'the `_` takes everything else, and the new name too. so when you add a name, look at your `switch`es yourself.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-enum', idea: 'type',
    question: { az: 'enum nədir?', en: 'what is an enum?' },
    options: [
      { az: 'variantlarının adları əvvəlcədən sadalanan tip', en: 'a type whose options are listed by name in advance' },
      { az: 'mətnləri nömrə ilə saxlayan, böyüyən siyahı', en: 'a growing list that keeps texts by number' },
      { az: 'yalnız iki dəyəri ola bilən `bool` növü', en: 'a kind of `bool` that can only have two values' },
    ],
    explanation: { az: 'məsələn, `enum Size { Small, Large }`. adların arxasında ədədlər durur.', en: 'for example `enum Size { Small, Large }`. behind the names there are numbers.' },
  },
  {
    kind: 'choice', id: 'k-own-numbers', idea: 'numbers',
    question: { az: 'enum-un ədədlərini nə vaxt özün yazmalısan?', en: 'when should you write the numbers of an enum yourself?' },
    options: [
      { az: 'ədədin mənası olanda və ya fayla, database-ə yazılanda', en: 'when they mean something, or go into a file or a database' },
      { az: 'həmişə, yoxsa kod compile olunmur', en: 'every time, or the code does not compile' },
      { az: 'enum-da üçdən çox ad olanda', en: 'when the enum has more than three names' },
    ],
    explanation: { az: 'özün yazmasan, araya salınan yeni ad qalanların ədədini dəyişir.', en: 'if you don’t, a new name in the middle changes the numbers of the ones after it.' },
  },
  {
    kind: 'choice', id: 'k-is-defined', idea: 'numbers',
    question: { az: '`(Size)7` xəta vermir. bunun adsız olduğunu necə bilirsən?', en: '`(Size)7` gives no error. how do you find out that it has no name?' },
    options: [
      { az: '`Enum.IsDefined` `False` qaytarır', en: '`Enum.IsDefined` returns `False`' },
      { az: '`Enum.TryParse("7", …)` `False` qaytarır', en: '`Enum.TryParse("7", …)` returns `False`' },
      { az: 'ekrana `null` yazılır', en: '`null` is printed on the screen' },
    ],
    explanation: { az: '`TryParse` `"7"`-ni qəbul edir, ekrana isə `7` yazılır. adı yalnız `IsDefined` yoxlayır.', en: '`TryParse` accepts `"7"`, and the screen shows `7`. `IsDefined` is the one that checks for a name.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'enum bir neçə adlı seçimi olan tipdir: səhv yazılmış adı compiler tapır, `switch` isə hər ad üçün cavab verir.',
    en: 'an enum is a type with a few named choices: the compiler finds a misspelled name, and a `switch` has an answer for each one.',
  },
  opening: {
    cast: { left: 'xezri', behind: 'lale', right: 'dolma' },
    Props: SizesProps,
    shots: [
      { seconds: 1.8, speaker: 'lale', text: { az: 'çay hansı ölçüdə olsun?', en: 'what size of tea would you like?' }, moods: { lale: 'happy' } },
      { seconds: 1.4, speaker: 'dolma', text: { az: 'böyükcə.', en: 'biggish.' }, moods: { dolma: 'calm', lale: 'shocked' } },
      { seconds: 2.2, speaker: 'xezri', text: { az: 'mənə ortadan böyük, nəhəngdən balaca!', en: 'above medium, but below gigantic!' }, moods: { xezri: 'happy', lale: 'shocked' } },
      { seconds: 2, speaker: 'lale', text: { az: 'belə stəkanım yoxdur…', en: 'i don’t have a glass like that…' }, moods: { lale: 'crying', xezri: 'smug' } },
      { seconds: 2.2, speaker: 'lale', text: { az: 'üç ölçü var: S, M, L. birini seç!', en: 'three sizes: S, M, L. pick one!' }, moods: { lale: 'smug', xezri: 'shocked' } },
      { seconds: 1.4, speaker: 'dolma', text: { az: 'L.', en: 'L.' }, moods: { dolma: 'loving', lale: 'happy', xezri: 'happy' } },
    ],
  },
  parts: [fewNames, behind, deciding, reading, allNames],
  mistakes: [
    {
      title: { az: 'enum-u mətnlə müqayisə etmək', en: 'comparing an enum with a text' },
      wrong: csharp('Size size = Size.Small;\nConsole.WriteLine(size == "Small");' + sizes, "error CS0019: Operator '==' cannot be applied to operands of type 'Size' and 'string'"),
      right: csharp('Size size = Size.Small;\nConsole.WriteLine(size == Size.Small);' + sizes, 'True'),
      why: {
        az: 'ekranda `Small` görünür, amma dəyərin tipi `Size`-dır, `string` deyil. enum-u enum ilə müqayisə et.',
        en: 'the screen shows `Small`, but the type of the value is `Size`, not `string`. compare an enum with an enum.',
      },
    },
    {
      title: { az: 'tipin adını yazmamaq', en: 'leaving out the name of the type' },
      wrong: csharp('Size size = Large;' + sizes, "error CS0103: The name 'Large' does not exist in the current context"),
      right: csharp('Size size = Size.Large;\nConsole.WriteLine(size);' + sizes, 'Large'),
      why: {
        az: 'compiler `Large` adlı dəyişən axtarır və tapmır. adın hansı enum-dan olduğunu yaz: `Size.Large`.',
        en: 'the compiler looks for a variable called `Large` and finds none. say which enum the name comes from: `Size.Large`.',
      },
    },
    {
      title: { az: 'seçilməmiş dəyəri nəzərə almamaq', en: 'forgetting that nobody may have chosen' },
      wrong: csharp('var order = new Order();\nConsole.WriteLine(order.Chosen);\n\nclass Order\n{\n    public Size Chosen;\n}\nenum Size { Small, Medium, Large }', 'Small'),
      right: csharp('var order = new Order();\nConsole.WriteLine(order.Chosen);\n\nclass Order\n{\n    public Size Chosen;\n}\nenum Size { None, Small, Medium, Large }', 'None'),
      why: {
        az: 'qonaq hələ ölçü seçməyib, proqram isə “small” deyir. enum field-i 0 ilə başlayır, ona görə 0-a “seçilməyib” mənalı ad ver, məsələn `None`.',
        en: 'the guest has not picked a size yet, but the program says “small”. an enum field starts at 0, so give the 0 a name that means “not chosen”, like `None`.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`enum Size { Small, Large }` bir neçə adlı seçimi olan tipdir', en: '`enum Size { Small, Large }` is a type with a few named choices' },
      { az: 'dəyər tipin adı ilə yazılır: `Size.Large`', en: 'write a value with the name of its type: `Size.Large`' },
      { az: 'arxasında ədəd var, özün verməsən, 0-dan başlayır: `(int)Size.Large` 1-dir', en: 'behind it is a number, from 0 unless you choose: `(int)Size.Large` is 1' },
      { az: '`(Size)7` xəta vermir, `Enum.IsDefined` ilə yoxla', en: '`(Size)7` gives no error, so check with `Enum.IsDefined`' },
      { az: 'mətndən: `Enum.TryParse("large", true, out Size size)`', en: 'from text: `Enum.TryParse("large", true, out Size size)`' },
      { az: 'hamısı: `Enum.GetValues<Size>()`', en: 'all of them: `Enum.GetValues<Size>()`' },
      { az: 'yeni ad əlavə etdinsə, `switch`-lərə də bax', en: 'when you add a name, look at your `switch`es too' },
    ],
  },
  game: {
    kind: 'bug',
    task: { az: 'cümədirsə, günü şənbəyə keçirmək istəyirik, amma compiler razı deyil. hansı sətir günahkardır?', en: 'if it is friday, we want to move on to saturday, but the compiler says no. which line is to blame?' },
    example: csharp('Day day = Day.Friday;\nif (day == Day.Friday)\n{\n    day = "Saturday";\n}\nConsole.WriteLine(day);\nenum Day { Friday, Saturday }', "error CS0029: Cannot implicitly convert type 'string' to 'Day'"),
    bugLine: 4,
    explanation: {
      az: 'dırnaqda yazılan mətndir, `day` isə `Day` tipindədir. enum dəyəri dırnaqsız, tipin adı ilə yazılır.',
      en: 'what stands in quotes is a text, but the type of `day` is `Day`. an enum value is written without quotes and with the name of its type.',
    },
    fixed: csharp('Day day = Day.Friday;\nif (day == Day.Friday)\n{\n    day = Day.Saturday;\n}\nConsole.WriteLine(day);\nenum Day { Friday, Saturday }', 'Saturday'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: enumeration types', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/enum' },
    { title: 'Microsoft Learn: the Enum class', url: 'https://learn.microsoft.com/en-us/dotnet/api/system.enum' },
  ],
}
