import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  BrokenPath, CutAtCommas, CutOut, FilledIn, FirstAndLast, Found, Glued, GrowingNote, GuestListProps, HiddenSpace, LetterStays,
  LoudIsKept, LoudIsLost, NothingFilledIn, OnlySpaces, OtherLetter, QuotesInside, SameName, SpaceCutOff, Swapped, TooFar,
  TwoDigits, TwoLines, WholePath,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const filling: Part = {
  title: { az: 'mətnin içinə dəyər qoymaq', en: 'putting values into a text' },
  paragraphs: [
    {
      az: '`string` mətndir. onu dəyərlərlə `+` ilə yapışdıra bilərsən, amma dırnaq və boşluqlarda azmaq olur. ona görə çox vaxt `$` yazılışı işlədilir: `$"{guest}: {teas} teas"`.',
      en: 'a `string` is text. you can glue values to it with `+`, but it is easy to get lost in the quotes and spaces. so people mostly use the form with `$`: `$"{guest}: {teas} teas"`.',
    },
    {
      az: 'buna string interpolation deyilir. dırnaqdan əvvəl `$` qoyursan, `{ }` içindəki ifadə hesablanır və cavabı mətnə yazılır.',
      en: 'this is called string interpolation. you put a `$` before the quotes, and whatever stands in `{ }` is worked out and written into the text.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz hesab yazır. necə yazsın?', en: 'nərgiz is writing the bill. how?' },
  choices: [
    {
      label: { az: '`+` ilə', en: 'with `+`' },
      mood: 'sleepy',
      says: { az: 'yapışqan, kağız, yapışqan, kağız…', en: 'glue, paper, glue, paper…' },
      example: csharp('string guest = "samo";\nint teas = 3;\nConsole.WriteLine(guest + ": " + teas + " teas");', 'samo: 3 teas'),
      meaning: {
        az: 'dörd hissə yan-yana yapışdı. boşluqları özün yazmalısan: `": "` və `" teas"`.',
        en: 'four pieces were glued together. you have to write the spaces yourself: `": "` and `" teas"`.',
      },
      Picture: Glued,
    },
    {
      label: same('`$"{teas} teas"`'),
      mood: 'happy',
      says: { az: 'hazır blank! adı və sayı özü dolur.', en: 'a ready form! the name and number fill themselves in.' },
      example: csharp('string guest = "samo";\nint teas = 3;\nConsole.WriteLine($"{guest}: {teas} teas");\nConsole.WriteLine($"{teas * 2} sugars");', 'samo: 3 teas\n6 sugars'),
      meaning: {
        az: '`{guest}` yerinə dəyişənin dəyəri yazıldı. mötərizədə hesab da ola bilər: `{teas * 2}` 6 verir.',
        en: 'the value of the variable took the place of `{guest}`. there can be maths in the braces too: `{teas * 2}` gives 6.',
      },
      Picture: FilledIn,
    },
    {
      label: same('`{price:F2}`'),
      mood: 'smug',
      says: { az: 'qəpiyi də yazıram. burada hər şey ciddidir.', en: 'two decimals, please. we are a serious place.' },
      example: csharp('double price = 2.5;\nConsole.WriteLine($"{price} manat");\nConsole.WriteLine($"{price:F2} manat");', '2.5 manat\n2.50 manat'),
      meaning: {
        az: 'iki nöqtədən sonra format yazılır. `F2` “nöqtədən sonra iki rəqəm” deməkdir. `price`-ın özü dəyişmir, yalnız görünüşü. Azərbaycan ayarlarında nöqtə yerinə vergül görəcəksən: `2,50`.',
        en: 'after the colon comes the format. `F2` means “two digits after the point”. `price` itself does not change, only how it looks. with Azerbaijani settings you will see a comma instead of the point: `2,50`.',
      },
      Picture: TwoDigits,
    },
    {
      label: { az: '`$` unudulub', en: 'the `$` is missing' },
      mood: 'shocked',
      says: { az: 'qonağa boş blank verdim! ayıb oldu…', en: 'i gave the guest an empty form! how embarrassing…' },
      example: csharp('int teas = 3;\nConsole.WriteLine("{teas} teas");', '{teas} teas'),
      meaning: {
        az: '`$` olmayanda `{teas}` adi mətndir və olduğu kimi yazılır. compiler xəta vermir, ona görə ekrana bax.',
        en: 'without the `$`, `{teas}` is ordinary text and is printed as it is. the compiler gives no error, so look at the screen.',
      },
      Picture: NothingFilledIn,
    },
  ],
}

const escapes: Part = {
  title: { az: '`\\` işarəsi: gizli əmrlər', en: 'the `\\`: hidden instructions' },
  paragraphs: [
    {
      az: 'yeni sətri və ya dırnağı mətnin içinə necə yazasan? C#-da bunun üçün `\\` var. o, növbəti simvolla birlikdə bir simvol sayılır: `\\n` yeni sətirdir, `\\"` dırnaqdır, `\\\\` isə `\\`-in özü.',
      en: 'how do you put a new line or a quote inside a text? C# has the `\\` for that. together with the next character it counts as one character: `\\n` is a new line, `\\"` is a quote, and `\\\\` is the `\\` itself.',
    },
    {
      az: 'buna escape sequence deyilir. Windows-da fayl ünvanları `\\` ilə dolu olur, ona görə dırnaqdan əvvəl `@` qoymaq da olar: onda `\\` adi simvoldur.',
      en: 'this is called an escape sequence. file paths on Windows are full of `\\`, so you can also put an `@` before the quotes: then `\\` is an ordinary character.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri mətnin içinə üfürür. nə yazılıb?', en: 'xəzri blows into the text. what is written there?' },
  choices: [
    {
      label: same('`\\n`'),
      mood: 'happy',
      says: { az: 'bir üfürdüm, tort aşağı düşdü!', en: 'one puff, and the cake fell down a line!' },
      example: csharp('Console.WriteLine("tea\\ncake");', 'tea\ncake'),
      meaning: {
        az: '`\\n` ekranda görünmür, sətri bölür. kodda iki işarədir, mətndə isə bir simvol.',
        en: 'you don’t see `\\n` on the screen, it breaks the line. it is two signs in the code and one character in the text.',
      },
      Picture: TwoLines,
    },
    {
      label: same('`\\"`'),
      mood: 'smug',
      says: { az: '“açığıq”. dırnaq içində, yəni şübhəlidir.', en: '“open”. in quotes, so it sounds suspicious.' },
      example: csharp('Console.WriteLine("sign: \\"open\\"");', 'sign: "open"'),
      meaning: {
        az: '`\\` olmasaydı, mətn `open`-dan əvvəlki dırnaqda bitərdi və compiler xəta verərdi.',
        en: 'without the `\\` the text would end at the quote before `open`, and the compiler would give an error.',
      },
      Picture: QuotesInside,
    },
    {
      label: same('`"C:\\new"`'),
      mood: 'shocked',
      says: { az: 'qovluğu uçurtdum?! mən heç üfürmədim!', en: 'i blew the folder apart?! i didn’t even puff!' },
      example: csharp('Console.WriteLine("C:\\new");', 'C:\new'),
      meaning: {
        az: 'qovluğun adı `new` idi, amma `\\n` yeni sətir kimi oxundu. xəta mesajı yoxdur, mətn isə korlanıb.',
        en: 'the folder is called `new`, but `\\n` was read as a new line. there is no error message, and the text is broken.',
      },
      Picture: BrokenPath,
    },
    {
      label: same('`@"C:\\new"`'),
      mood: 'calm',
      says: { az: 'baxıram, toxunmuram. ünvan yerindədir.', en: 'i look and don’t touch. the path is fine.' },
      example: csharp('Console.WriteLine(@"C:\\new");\nConsole.WriteLine("C:\\\\new");', 'C:\\new\nC:\\new'),
      meaning: {
        az: 'iki yol var: ya `@`, ya da `\\`-i iki dəfə yazmaq. ikisi də eyni mətni verir.',
        en: 'there are two ways: an `@`, or writing the `\\` twice. both give the same text.',
      },
      Picture: WholePath,
    },
  ],
}

const unchanging: Part = {
  title: { az: 'string yerində dəyişmir', en: 'a string never changes in place' },
  paragraphs: [
    {
      az: 'yaradılmış `string`-in mətni dəyişmir, buna immutable deyilir. `ToUpper`, `Trim`, `Replace` kimi method-lar mətni düzəltmir, sənə təzə `string` qaytarır.',
      en: 'once a `string` is made, its text does not change. this is called immutable. methods like `ToUpper`, `Trim` and `Replace` don’t fix the text, they return a new `string`.',
    },
    {
      az: 'ona görə nəticəni harasa yazmalısan: `sign = sign.ToUpper();`. dövrdə minlərlə dəfə mətn yapışdırırsansa, hər dəfə təzə `string` yaranır. bunun üçün `StringBuilder` var: o, mətni öz içində yığır.',
      en: 'so you have to put the result somewhere: `sign = sign.ToUpper();`. if a loop glues text thousands of times, it makes a new `string` each time. for that there is `StringBuilder`, which collects the text inside itself.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud qapıdakı lövhəni böyük hərflərlə istəyir:', en: 'noxud wants the sign on the door in capitals:' },
  choices: [
    {
      label: same('`sign.ToUpper();`'),
      mood: 'crying',
      says: { az: 'qışqırdım, amma lövhə eşitmədi!', en: 'i shouted, but the sign didn’t hear me!' },
      example: csharp('string sign = "open";\nsign.ToUpper();\nConsole.WriteLine(sign);', 'open'),
      meaning: {
        az: '`"OPEN"` yarandı, amma heç kim onu götürmədi. `sign` hələ də `"open"`-dır. xəta mesajı da yoxdur.',
        en: '`"OPEN"` was made, but nobody took it. `sign` is still `"open"`, and there is no error message.',
      },
      Picture: LoudIsLost,
    },
    {
      label: same('`sign = sign.ToUpper();`'),
      mood: 'happy',
      says: { az: 'böyük hərflər! indi hamı oxuya bilər.', en: 'big letters! now everybody can read it.' },
      example: csharp('string sign = "open";\nsign = sign.ToUpper();\nConsole.WriteLine(sign);', 'OPEN'),
      meaning: {
        az: 'köhnə mətn dəyişmədi. `sign` indi təzə `string`-ə baxır.',
        en: 'the old text did not change. `sign` now looks at a new `string`.',
      },
      Picture: LoudIsKept,
    },
    {
      label: same("`sign[0] = 'O';`"),
      mood: 'furious',
      says: { az: 'bir hərfcik! bircəciyini dəyişim də!', en: 'one little letter! just let me change one!' },
      example: csharp("string sign = \"open\";\nsign[0] = 'O';", "error CS0200: Property or indexer 'string.this[int]' cannot be assigned to -- it is read only"),
      meaning: {
        az: 'hərfə baxmaq olar, dəyişmək olmaz: “read only”. array-də bu işləyərdi, `string`-də yox.',
        en: 'you may look at a letter, but not change it: “read only”. in an array this would work, in a `string` it does not.',
      },
      Picture: LetterStays,
    },
    {
      label: same('`StringBuilder`'),
      mood: 'smug',
      says: { az: 'bir kağıza yazıram, hər dəfə təzəsinə yox.', en: 'i keep writing on one page, not a new one each time.' },
      example: csharp('var note = new System.Text.StringBuilder();\nfor (int i = 1; i <= 5; i++)\n{\n    note.Append(i);\n}\nConsole.WriteLine(note.ToString());', '12345'),
      meaning: {
        az: '`Append` mətnin axırına əlavə edir, `ToString()` isə hazır `string`-i verir. `System.Text` onun .NET-də olduğu yerin adıdır. bir neçə söz üçün buna ehtiyac yoxdur, `$` bəsdir.',
        en: '`Append` adds to the end, and `ToString()` gives you the finished `string`. `System.Text` is the place in .NET where it is kept. for a few words you don’t need it, `$` is enough.',
      },
      Picture: GrowingNote,
    },
  ],
}

const looking: Part = {
  title: { az: 'mətnin içinə baxmaq', en: 'looking inside a text' },
  paragraphs: [
    {
      az: 'string-də hərflər array-dəki kimi 0-dan nömrələnib: `guest[0]` birinci hərfdir və tipi `char`-dır. `Length` simvolların sayıdır, boşluqlar da sayılır.',
      en: 'the letters of a string are numbered from 0, like in an array: `guest[0]` is the first one, and it is a `char`. `Length` is the number of characters, and spaces count too.',
    },
    {
      az: '`Contains` “varmı?” sualına cavab verir, `IndexOf` “harada?” sualına. `Substring(4, 4)` parça kəsir: 4-cü index-dən başla, 4 simvol götür. ikinci ədəd yazılmasa, axıra qədər gedir. mətndə o qədər simvol yoxdursa, exception olur.',
      en: '`Contains` answers “is it there?”, and `IndexOf` answers “where?”. `Substring(4, 4)` cuts out a piece: start at index 4, take 4 characters. without the second number it goes to the end. if the text does not have that many characters, you get an exception.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran sifariş kağızını lupa ilə oxuyur:', en: 'kamran reads the order with a magnifying glass:' },
  choices: [
    {
      label: same('`guest[0]`'),
      mood: 'calm',
      says: { az: 'şübhəlinin adı n ilə başlayır…', en: 'the suspect’s name starts with an n…' },
      example: csharp('string guest = "nergiz";\nConsole.WriteLine(guest[0]);\nConsole.WriteLine(guest[^1]);\nConsole.WriteLine(guest.Length);', 'n\nz\n6'),
      meaning: {
        az: 'altı hərf var, index-lər 0-dan 5-ə qədərdir. `^1` axırdan birincidir, array-lərdə olduğu kimi.',
        en: 'there are six letters, with the indexes 0 to 5. `^1` is the first from the end, just like in arrays.',
      },
      Picture: FirstAndLast,
    },
    {
      label: same('`Contains`, `IndexOf`'),
      mood: 'smug',
      says: { az: 'limon var! süd isə itkindir. maraqlıdır…', en: 'lemon: found! milk: missing. interesting…' },
      example: csharp('string order = "tea with lemon";\nConsole.WriteLine(order.Contains("lemon"));\nConsole.WriteLine(order.IndexOf("with"));\nConsole.WriteLine(order.IndexOf("milk"));', 'True\n4\n-1'),
      meaning: {
        az: '`with` 4-cü index-dən başlayır, çünki boşluq da simvoldur. tapılmayanda `IndexOf` -1 qaytarır.',
        en: '`with` starts at index 4, because the space is a character too. when nothing is found, `IndexOf` returns -1.',
      },
      Picture: Found,
    },
    {
      label: same('`Substring`'),
      mood: 'happy',
      says: { az: 'iki sübut kəsdim: çay və limon!', en: 'i cut out two pieces of evidence: tea and lemon!' },
      example: csharp('string order = "tea with lemon";\nConsole.WriteLine(order.Substring(0, 3));\nConsole.WriteLine(order.Substring(9));', 'tea\nlemon'),
      meaning: {
        az: '`(0, 3)` 0-dan başlayıb 3 simvol götürür. `(9)` isə 9-cu index-dən axıra qədər. `order` özü bütöv qalır.',
        en: '`(0, 3)` starts at 0 and takes 3 characters. `(9)` goes from index 9 to the end. `order` itself stays whole.',
      },
      Picture: CutOut,
    },
    {
      label: { az: 'mətndən kənara', en: 'past the end' },
      mood: 'shocked',
      says: { az: 'qayçı havanı kəsdi! orada hərf yoxdur!', en: 'my scissors cut thin air! no letters there!' },
      example: csharp('string order = "tea";\nConsole.WriteLine(order.Substring(1, 5));', "Unhandled exception. System.ArgumentOutOfRangeException: Index and length must refer to a location within the string. (Parameter 'length')"),
      meaning: {
        az: '1-ci index-dən sonra cəmi 2 simvol var, biz isə 5 istədik. C# olanı verib susmur, exception ilə dayanır.',
        en: 'from index 1 there are only 2 characters, and we asked for 5. C# does not quietly give you what is there, it stops with an exception.',
      },
      Picture: TooFar,
    },
  ],
}

const cutting: Part = {
  title: { az: 'bölmək, təmizləmək, əvəz etmək', en: 'splitting, trimming, replacing' },
  paragraphs: [
    {
      az: 'data çox vaxt bir uzun mətn kimi gəlir: `"tea,cake,jam"`. `Split(",")` onu hər vergüldə kəsir və `string[]` qaytarır. bunun əksini “C#-da array-lər” dərsindən tanıyırsan: `string.Join`.',
      en: 'data often arrives as one long text: `"tea,cake,jam"`. `Split(",")` cuts it at every comma and returns a `string[]`. you know the opposite from the lesson “arrays in C#”: `string.Join`.',
    },
    {
      az: '`Trim()` mətnin əvvəlindəki və axırındakı boşluqları atır, ortadakılara toxunmur. `Replace("a", "b")` isə tapdığı bütün `a`-ları `b` ilə əvəz edir.',
      en: '`Trim()` throws away the spaces at the start and at the end, and leaves those in the middle alone. `Replace("a", "b")` puts a `b` in the place of all the `a`s it finds.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə uzun sifarişi mətbəx üçün hazırlayır:', en: 'lalə prepares a long order for the kitchen:' },
  choices: [
    {
      label: same('`Split(",")`'),
      mood: 'happy',
      says: { az: 'bir kağızdan üç sifariş çıxdı!', en: 'three orders out of one piece of paper!' },
      example: csharp('string order = "tea,cake,jam";\nstring[] items = order.Split(",");\nConsole.WriteLine(items.Length);\nConsole.WriteLine(items[1]);', '3\ncake'),
      meaning: {
        az: 'iki vergül üç hissə verir. vergüllərin özü heç bir hissəyə düşmür.',
        en: 'two commas make three pieces. the commas themselves are in none of them.',
      },
      Picture: CutAtCommas,
    },
    {
      label: { az: '`", "` və `Trim()`', en: '`", "` and `Trim()`' },
      mood: 'shocked',
      says: { az: 'tortun qabağında boşluq gizlənib!', en: 'a space is hiding in front of the cake!' },
      example: csharp('string order = "tea, cake, jam";\nstring[] items = order.Split(",");\nConsole.WriteLine($"[{items[1]}]");\nConsole.WriteLine($"[{items[1].Trim()}]");', '[ cake]\n[cake]'),
      meaning: {
        az: 'yalnız vergüldə kəsdik, boşluq isə hissədə qaldı. gözlə görünmür, ona görə yoxlayanda mətni `[ ]` arasına almaq yaxşı üsuldur.',
        en: 'we cut only at the comma, so the space stayed in the piece. you can’t see it, so putting the text between `[ ]` is a good trick when you check.',
      },
      Picture: SpaceCutOff,
    },
    {
      label: same('`Replace`'),
      mood: 'smug',
      says: { az: 'süd qurtarıb. hamıya mürəbbə!', en: 'we’re out of milk. jam for everyone!' },
      example: csharp('string order = "tea with milk, milk cake";\nConsole.WriteLine(order.Replace("milk", "jam"));', 'tea with jam, jam cake'),
      meaning: {
        az: 'birincisini yox, hər iki `milk`-i dəyişdi. `order`-in özündə hələ `milk` yazılıb, çünki string immutable-dır.',
        en: 'it replaced both `milk`s, not only the first. `order` itself still says `milk`, because strings are immutable.',
      },
      Picture: Swapped,
    },
  ],
}

const comparing: Part = {
  title: { az: 'iki mətni müqayisə etmək', en: 'comparing two texts' },
  paragraphs: [
    {
      az: '`==` string-lərdə mətnə baxır, amma çox dəqiqdir: `"Dolma"` ilə `"dolma"` fərqlidir, axırdakı bir boşluq da fərq sayılır. insanın yazdığını yoxlayanda əvvəlcə `Trim()` et və böyük-kiçik hərfə baxma.',
      en: 'for strings `==` looks at the text, but it is very exact: `"Dolma"` and `"dolma"` are different, and so is one extra space at the end. when a person typed it, `Trim()` it first and ignore capital letters.',
    },
    {
      az: 'bir tələ də var: `ToUpper()` kompüterin dilinə baxır. Azərbaycan ayarlarında `"tip".ToUpper()` `TIP` yox, `TİP` verir. müqayisə üçün `OrdinalIgnoreCase` daha etibarlıdır, o, dilə baxmır.',
      en: 'there is one more trap: `ToUpper()` looks at the language of the computer. with Azerbaijani settings `"tip".ToUpper()` gives `TİP` and not `TIP`. for comparing, `OrdinalIgnoreCase` is safer, because it does not look at the language.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma adını qapıda yazır. siyahıda `dolma` var:', en: 'dolma types a name at the door. the list says `dolma`:' },
  choices: [
    {
      label: same('`"Dolma" == "dolma"`'),
      mood: 'crying',
      says: { az: 'mənəm.', en: 'it’s me.' },
      example: csharp('string typed = "Dolma";\nConsole.WriteLine(typed == "dolma");\nConsole.WriteLine(typed == "Dolma");', 'False\nTrue'),
      meaning: {
        az: '`D` və `d` iki ayrı simvoldur, ona görə `==` `False` verir.',
        en: '`D` and `d` are two different characters, so `==` says `False`.',
      },
      Picture: OtherLetter,
    },
    {
      label: same('`OrdinalIgnoreCase`'),
      mood: 'happy',
      says: { az: 'tanıdılar.', en: 'recognised.' },
      example: csharp('string typed = "Dolma";\nbool same = typed.Equals("dolma",\n    StringComparison.OrdinalIgnoreCase);\nConsole.WriteLine(same);', 'True'),
      meaning: {
        az: '`Equals` də müqayisə edir, ikinci argument isə necə etməli olduğunu deyir. `IgnoreCase` “böyük-kiçik hərfə baxma” deməkdir.',
        en: '`Equals` compares too, and its second argument says how. `IgnoreCase` means “don’t look at capital or small letters”.',
      },
      Picture: SameName,
    },
    {
      label: same('`"dolma "`'),
      mood: 'furious',
      says: { az: 'boşluq?!', en: 'a space?!' },
      example: csharp('string typed = "dolma ";\nConsole.WriteLine(typed == "dolma");\nConsole.WriteLine(typed.Trim() == "dolma");', 'False\nTrue'),
      meaning: {
        az: 'axırdakı boşluq ekranda görünmür, amma simvoldur. `Trim()` onu atandan sonra mətnlər eyni oldu.',
        en: 'you can’t see the space at the end, but it is a character. after `Trim()` removed it, the texts were the same.',
      },
      Picture: HiddenSpace,
    },
    {
      label: { az: 'yalnız boşluq', en: 'only spaces' },
      mood: 'sleepy',
      says: { az: '…', en: '…' },
      example: csharp('string typed = "   ";\nConsole.WriteLine(typed == "");\nConsole.WriteLine(string.IsNullOrWhiteSpace(typed));', 'False\nTrue'),
      meaning: {
        az: 'üç boşluq boş mətn deyil. `string.IsNullOrWhiteSpace` hər üç halda `True` verir: `null`, `""` və yalnız boşluqlar.',
        en: 'three spaces are not an empty text. `string.IsNullOrWhiteSpace` says `True` in all three cases: `null`, `""` and nothing but spaces.',
      },
      Picture: OnlySpaces,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'sugar-capital', idea: 'immutable',
    example: csharp('string word = "sugar";\nstring other = word.Replace("s", "S");\nConsole.WriteLine(word);\nConsole.WriteLine(other[0]);', 'sugar\nS'),
    explanation: {
      az: '`Replace` `word`-ü dəyişmir, təzə `string` qaytarır. `other` `"Sugar"`-dır, birinci hərfi `S`.',
      en: '`Replace` does not change `word`, it returns a new `string`. `other` is `"Sugar"`, and its first letter is `S`.',
    },
  },
  {
    kind: 'output', id: 'table-guests', idea: 'interpolation',
    example: csharp('int table = 4;\nint guests = 2;\nConsole.WriteLine($"{table}{guests}");\nConsole.WriteLine($"{table + guests}");', '42\n6'),
    explanation: {
      az: 'birincidə iki dəyər yan-yana yazılır. ikincidə `+` mötərizənin içindədir, ona görə əvvəl toplanır.',
      en: 'the first one writes the two values side by side. in the second one the `+` is inside the braces, so they are added first.',
    },
  },
  {
    kind: 'output', id: 'three-names', idea: 'split',
    example: csharp('string names = "lale;samo;noxud";\nstring[] parts = names.Split(";");\nConsole.WriteLine(parts[2].Length);\nConsole.WriteLine(string.Join("+", parts));', '5\nlale+samo+noxud'),
    explanation: {
      az: '`parts[2]` üçüncü hissədir: `"noxud"`, 5 hərf. `Join` hissələri bu dəfə `+` ilə birləşdirir.',
      en: '`parts[2]` is the third piece: `"noxud"`, 5 letters. `Join` puts them together again, this time with a `+`.',
    },
  },
  {
    kind: 'output', id: 'room-code', idea: 'inside',
    example: csharp('string code = "A-105";\nConsole.WriteLine(code.Substring(2));\nConsole.WriteLine(code.IndexOf("-"));', '105\n1'),
    explanation: {
      az: '`A` 0-dadır, `-` 1-də. `Substring(2)` 2-ci index-dən axıra qədər götürür.',
      en: '`A` is at 0 and `-` at 1. `Substring(2)` takes everything from index 2 to the end.',
    },
  },
  {
    kind: 'output', id: 'with-and-without-at', idea: 'escape',
    example: csharp('Console.WriteLine("1\\n2");\nConsole.WriteLine(@"1\\n2");', '1\n2\n1\\n2'),
    explanation: {
      az: 'birincidə `\\n` yeni sətirdir. ikincidə `@` var, ona görə `\\` və `n` olduğu kimi yazılır.',
      en: 'in the first one `\\n` is a new line. the second one has an `@`, so the `\\` and the `n` are printed as they are.',
    },
  },
  {
    kind: 'choice', id: 'yes-from-guest', idea: 'compare',
    question: { az: 'qonaq `"YES "` yazıb, axırda boşluq da var. sən `"yes"` gözləyirsən. müqayisədən əvvəl və müqayisədə nə lazımdır?', en: 'a guest typed `"YES "`, with a space at the end. you expect `"yes"`. what does the comparison need?' },
    options: [
      { az: 'həm `Trim()`, həm də `OrdinalIgnoreCase`', en: 'both `Trim()` and `OrdinalIgnoreCase`' },
      { az: 'yalnız `Trim()`, sonra adi `==`', en: 'only `Trim()`, and then a plain `==`' },
      { az: 'yalnız `OrdinalIgnoreCase`, `Trim()`-siz', en: 'only `OrdinalIgnoreCase`, without `Trim()`' },
      { az: 'heç nə, `==` insan kimi oxuyur', en: 'nothing, `==` reads like a person does' },
    ],
    explanation: {
      az: 'burada iki fərq var: hərflərin böyüklüyü və axırdakı boşluq. hərəsinin öz dərmanı var.',
      en: 'there are two differences here: the capital letters and the space at the end. each one needs its own cure.',
    },
  },
  {
    kind: 'choice', id: 'jam-too-long', idea: 'inside',
    question: { az: 'bu kod nə edir?', en: 'what does this code do?' },
    example: { language: 'csharp', code: 'string word = "jam";\nConsole.WriteLine(word.Substring(2, 3));' },
    options: [
      { az: 'exception ilə dayanır', en: 'it stops with an exception' },
      { az: '`m` yazır, çünki o biri hərflər yoxdur', en: 'it prints `m`, because there are no more letters' },
      { az: '`am` yazır: 2-cidən 3-cü hərfə qədər', en: 'it prints `am`: from letter 2 to letter 3' },
      { az: 'boş sətir yazır', en: 'it prints an empty line' },
    ],
    explanation: {
      az: '2-ci index-də yalnız `m` qalıb, ikinci ədəd isə 3 simvol istəyir. `ArgumentOutOfRangeException` olur.',
      en: 'at index 2 only `m` is left, but the second number asks for 3 characters. you get an `ArgumentOutOfRangeException`.',
    },
  },
  {
    kind: 'choice', id: 'name-still-spaced', idea: 'immutable',
    question: { az: '`name.Trim();` yazdın, amma `name`-in boşluqları qaldı. niyə?', en: 'you wrote `name.Trim();`, but `name` still has its spaces. why?' },
    options: [
      { az: '`Trim` təzə string qaytardı, sən isə onu saxlamadın', en: '`Trim` returned a new string, and you did not keep it' },
      { az: '`Trim` yalnız mətnin ortasındakı boşluqları silir', en: '`Trim` only removes the spaces in the middle of a text' },
      { az: '`Trim` yalnız `Console.WriteLine` içində işləyir', en: '`Trim` only works inside a `Console.WriteLine`' },
      { az: '`Trim`-ə hansı simvolu siləcəyini mütləq yazmalısan', en: 'you must tell `Trim` which character to remove' },
    ],
    explanation: {
      az: 'string immutable-dır. düzgünü: `name = name.Trim();`.',
      en: 'strings are immutable. the right way is `name = name.Trim();`.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-immutable', idea: 'immutable',
    question: { az: '“string immutable-dır” nə deməkdir?', en: 'what does “strings are immutable” mean?' },
    options: [
      { az: 'yaradılmış mətn dəyişmir, method-lar təzəsini qaytarır', en: 'a finished text does not change, methods return a new one' },
      { az: '`string` dəyişəninə ikinci dəfə dəyər vermək olmur', en: 'you can’t give a `string` variable a second value' },
      { az: 'string-in içindəki hərfləri oxumaq qadağandır', en: 'you are not allowed to read the letters of a string' },
    ],
    explanation: { az: 'dəyişənə başqa `string` qoymaq olar, amma mövcud mətnin hərflərini dəyişmək olmaz.', en: 'you can put another `string` into the variable, but you can’t change the letters of the one that exists.' },
  },
  {
    kind: 'choice', id: 'k-interpolation', idea: 'interpolation',
    question: { az: 'dırnaqdan əvvəlki `$` nə edir?', en: 'what does the `$` before the quotes do?' },
    options: [
      { az: '`{ }` içindəki ifadənin dəyərini mətnə yazır', en: 'it writes the value of what is in `{ }` into the text' },
      { az: 'mətni pul formatında, valyuta ilə göstərir', en: 'it shows the text as money, with a currency' },
      { az: '`\\` işarəsini adi simvola çevirir', en: 'it turns the `\\` into an ordinary character' },
    ],
    explanation: { az: 'bu, string interpolation-dır. `\\`-i adi simvola çevirən isə `@`-dır.', en: 'this is string interpolation. the one that makes `\\` ordinary is the `@`.' },
  },
  {
    kind: 'choice', id: 'k-builder', idea: 'immutable',
    question: { az: '`StringBuilder` nə vaxt lazımdır?', en: 'when do you need a `StringBuilder`?' },
    options: [
      { az: 'dövrdə mətni çox dəfə uzadanda', en: 'when a loop makes a text longer many times' },
      { az: 'iki sözü bir dəfə birləşdirəndə', en: 'when you join two words a single time' },
      { az: 'iki mətni müqayisə edəndə', en: 'when you compare two texts' },
    ],
    explanation: { az: 'hər `+` təzə string yaradır. `StringBuilder` mətni öz içində yığır və axırda bir string verir.', en: 'every such `+` makes a new string. a `StringBuilder` collects the text inside itself and gives you one string at the end.' },
  },
  {
    kind: 'choice', id: 'k-contains-indexof', idea: 'inside',
    question: { az: '`Contains` ilə `IndexOf` arasında fərq nədir?', en: 'what is the difference between `Contains` and `IndexOf`?' },
    options: [
      { az: 'birincisi hə-yox deyir, ikincisi yerini', en: 'the first one says yes or no, the second one where' },
      { az: 'birincisi hərf axtarır, ikincisi söz', en: 'the first one looks for a letter, the second one for a word' },
      { az: 'birincisi yerini deyir, ikincisi sayını', en: 'the first one says where, the second one how many' },
    ],
    explanation: { az: '`Contains` `bool` qaytarır, `IndexOf` isə ədəd: başladığı index, ya da -1.', en: '`Contains` returns a `bool`, and `IndexOf` a number: the index where it starts, or -1.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'string hərflərin sırasıdır: içinə baxmaq, bölmək, müqayisə etmək olar, amma hər dəyişiklik təzə string yaradır.',
    en: 'a string is a row of characters: you can look inside, split it and compare it, but every change makes a new string.',
  },
  opening: {
    cast: { left: 'dolma', behind: 'kamran', right: 'nergiz' },
    Props: GuestListProps,
    shots: [
      { seconds: 1.8, speaker: 'kamran', text: { az: 'yalnız siyahıdakılar girə bilər. adın?', en: 'only guests on the list. your name?' }, moods: { kamran: 'smug' } },
      { seconds: 1.4, speaker: 'dolma', text: { az: 'Dolma.', en: 'Dolma.' }, moods: { kamran: 'calm' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'siyahıdakı kiçik d ilədir. sən o deyilsən!', en: 'ours has a small d. you are not the one!' }, moods: { kamran: 'smug', dolma: 'shocked', nergiz: 'shocked' } },
      { seconds: 1.4, moods: { kamran: 'smug', dolma: 'crying', nergiz: 'furious' } },
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'ada bax, hərfin boyuna yox!', en: 'look at the name, not at the big letter!' }, moods: { nergiz: 'furious', kamran: 'shocked', dolma: 'crying' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'dolma! səni gözləyirdik!', en: 'dolma! we’ve been waiting for you!' }, moods: { kamran: 'happy', dolma: 'loving', nergiz: 'happy' } },
    ],
  },
  parts: [filling, escapes, unchanging, looking, cutting, comparing],
  mistakes: [
    {
      title: { az: '`Substring`-in ikinci ədədini son index sanmaq', en: 'taking the second number of `Substring` for the last index' },
      wrong: csharp('string order = "tea with lemon";\nConsole.WriteLine(order.Substring(4, 8));', 'with lem'),
      right: csharp('string order = "tea with lemon";\nConsole.WriteLine(order.Substring(4, 4));', 'with'),
      why: {
        az: '`with` 4-dən 7-yə qədərdir, amma ikinci ədəd “hara qədər” yox, “neçə simvol” deməkdir. dörd hərf istəyirsənsə, 4 yaz.',
        en: '`with` stands from 4 to 7, but the second number does not mean “up to where”, it means “how many”. for four letters write 4.',
      },
    },
    {
      title: { az: 'rəqəm yazılmış hərfi ədəd sanmaq', en: 'taking a digit in a text for a number' },
      wrong: csharp('string table = "12";\nint number = table[0];\nConsole.WriteLine(number);', '49'),
      right: csharp('string table = "12";\nint number = int.Parse(table);\nConsole.WriteLine(number);', '12'),
      why: {
        az: "`table[0]` 1 ədədi deyil, `'1'` simvoludur. onu `int`-ə qoyanda simvolun kompüterdəki kodu çıxır: 49. mətni ədədə `int.Parse` çevirir.",
        en: "`table[0]` is not the number 1 but the character `'1'`. put it into an `int`, and you get the code of that character in the computer: 49. `int.Parse` turns text into a number.",
      },
    },
  ],
  remember: {
    lines: [
      { az: '`$"{teas} teas"` dəyəri mətnin içinə yazır, `$` olmasa, yazmır', en: '`$"{teas} teas"` writes the value into the text, but only with the `$`' },
      { az: '`\\n` yeni sətir, `\\"` dırnaq, `@"..."` içində `\\` adi simvoldur', en: '`\\n` is a new line, `\\"` a quote, and in `@"..."` the `\\` is ordinary' },
      { az: 'string immutable-dır: `name = name.Trim();` yaz, nəticəni saxla', en: 'strings are immutable: write `name = name.Trim();` and keep the result' },
      { az: 'birinci hərf `word[0]`, uzunluq `word.Length`', en: 'the first letter is `word[0]`, the length is `word.Length`' },
      { az: '`Contains` varmı, `IndexOf` harada, `Substring(başlanğıc, say)` parça', en: '`Contains`: is it there, `IndexOf`: where, `Substring(start, count)`: a piece' },
      { az: '`Split` array verir, `string.Join` onu geri birləşdirir', en: '`Split` gives you an array, `string.Join` puts it back together' },
      { az: '`==` dəqiqdir: böyük hərf də, boşluq da fərq sayılır', en: '`==` is exact: a capital letter counts, and so does a space' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: 'hər ifadəni verdiyi dəyərlə tutuşdur.', en: 'match every expression with the value it gives.' },
    pairs: [
      [same('`"lemon"[0]`'), same('`l`')],
      [same('`"lemon".Length`'), same('`5`')],
      [same('`"lemon".IndexOf("m")`'), same('`2`')],
      [same('`"lemon".Substring(3)`'), same('`on`')],
      [same('`"lemon".Replace("l", "m")`'), same('`memon`')],
      [same('`"lemon".Contains("tea")`'), same('`False`')],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: strings', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/strings/' },
    { title: 'Microsoft Learn: string interpolation', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/tokens/interpolated' },
    { title: 'Microsoft Learn: how to compare strings', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/how-to/compare-strings' },
  ],
}
