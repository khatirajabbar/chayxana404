import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  BoxInBox, LongNote, NoBoxes, NotAComment, NothingPrinted, OpenBox, OverThreeLines, Quoted,
  RecipeProps, SameLine, SecretNote, SmallConsole, SmallLine, Stolen, SwitchedOff, TwoOnALine, TwoTexts,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const statements: Part = {
  title: { az: 'statement və nöqtəli vergül', en: 'statements and semicolons' },
  paragraphs: [
    {
      az: 'statement kompüterə verilən bir tam əmrdir. yazıda cümləni nöqtə ilə bitiririk, C#-da isə statement-i nöqtəli vergül `;` bitirir.',
      en: 'a statement is one complete instruction. in writing, a sentence ends with a full stop, and C# ends a statement with a semicolon `;`.',
    },
    {
      az: 'sətrin sonu compiler üçün heç nə demək deyil, o, `;` axtarır. ona görə bir sətrə iki statement yaza, ya da birini üç sətrə bölə bilərsən.',
      en: 'the end of a line means nothing to the compiler, it looks for the `;`. so you can put two statements on one line, or spread one over three lines.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri işarələrin ətrafında fırlanır. sətri necə yazaq?', en: 'xəzri is circling around the semicolons. how do we write the line?' },
  choices: [
    {
      label: { az: 'iki əmr, bir sətir', en: 'two instructions, one line' },
      mood: 'calm',
      says: { az: 'iki dənə `;` saydım. gözüm üstündədir.', en: 'i count two of them. i’ve got my eye on them.' },
      example: csharp('Console.WriteLine(1); Console.WriteLine(2);', '1\n2'),
      meaning: {
        az: 'sətir birdir, amma `;` ikidir, deməli statement də ikidir. işləyir, amma hər statement öz sətrində olanda kodu oxumaq daha rahatdır.',
        en: 'there is one line but two `;`, so there are two statements. it works, but one per line is easier to read.',
      },
      Picture: TwoOnALine,
    },
    {
      label: { az: 'bir əmr, üç sətir', en: 'one instruction, three lines' },
      mood: 'smug',
      says: { az: 'sətirləri uçurdum, heç nə olmadı.', en: 'i blew the lines apart. nothing happened.' },
      example: csharp('Console.WriteLine(\n    "tea"\n);', 'tea'),
      meaning: {
        az: 'compiler `;` görənə qədər oxuyur. boşluqlar və yeni sətirlər statement-i bitirmir.',
        en: 'the compiler reads until it sees the `;`. spaces and new lines do not end a statement.',
      },
      Picture: OverThreeLines,
    },
    {
      label: { az: '`;` oğurlanıb', en: 'the `;` got stolen' },
      mood: 'happy',
      says: { az: 'nə nöqtəli vergül? mən heç nə götürməmişəm!', en: 'what semicolon? i did not take anything!' },
      example: csharp('Console.WriteLine("tea")\nConsole.WriteLine("sugar");', 'error CS1002: ; expected'),
      meaning: {
        az: '`; expected`, yəni “burada `;` gözləyirdim”. compiler səhvi sətrin sonunda, `;` olmalı olan yerdə göstərir.',
        en: '`; expected` means “i was waiting for a `;` here”. the compiler points to the end of the line, where the `;` should be.',
      },
      Picture: Stolen,
    },
  ],
}

const printing: Part = {
  title: { az: 'ekrana yazmaq', en: 'printing to the screen' },
  paragraphs: [
    {
      az: '`Console.WriteLine("tea");` sətrini hissələrə bölək. `Console` proqramın mətn pəncərəsidir, `WriteLine` ona “bunu yaz və yeni sətrə keç” deyir, mötərizənin içində isə nəyi yazacağı durur.',
      en: 'let’s take `Console.WriteLine("tea");` apart. `Console` is the text window of the program, `WriteLine` tells it “write this and go to a new line”, and the parentheses hold what to write.',
    },
    {
      az: '`Console.Write` də yazır, amma yeni sətrə keçmir. növbəti yazı elə onun yanından davam edir.',
      en: '`Console.Write` writes too, but it does not go to a new line. the next text continues right after it.',
    },
    {
      az: 'qoşa dırnaq `"` arasındakı mətnə string deyilir və olduğu kimi yazılır. dırnaqsız yazını isə C# kod sayır: ədədi hesablayır, tanımadığı söz üçün isə səhv verir.',
      en: 'text between double quotes `"` is called a string and is printed exactly as it is. without quotes C# reads it as code: it works out numbers, and calls an unknown word an error.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo ekrana nə süzsün?', en: 'what should samo pour onto the screen?' },
  choices: [
    {
      label: same('`Console.Write`'),
      mood: 'calm',
      says: { az: 'kranı bağlamadım, arxası da gəldi.', en: 'i left the tap open, so the rest came too.' },
      example: csharp('Console.Write("tea");\nConsole.Write("pot");', 'teapot'),
      meaning: {
        az: 'iki statement, amma bir sətir çıxış: `Write` yeni sətrə keçmədi. aradakı boşluğu da özün yazmalısan.',
        en: 'two statements but one line of output: `Write` did not start a new line. if you want a space in between, you write it yourself.',
      },
      Picture: SameLine,
    },
    {
      label: { az: 'dırnaqla və dırnaqsız', en: 'with and without quotes' },
      mood: 'smug',
      says: { az: 'birini oxudum, o birini hesabladım.', en: 'one i read out, the other i worked out.' },
      example: csharp('Console.WriteLine("7 + 3");\nConsole.WriteLine(7 + 3);', '7 + 3\n10'),
      meaning: {
        az: '`"7 + 3"` sadə mətndir, C# onun içinə baxmır. `7 + 3` isə koddur, əvvəl hesablanır, sonra yazılır.',
        en: '`"7 + 3"` is only text, and C# does not look inside. `7 + 3` is code, so it is worked out first and then printed.',
      },
      Picture: Quoted,
    },
    {
      label: { az: 'dırnaqsız söz', en: 'a word without quotes' },
      mood: 'furious',
      says: { az: '`tea` kimdir? tanımıram!', en: 'who is `tea`? never heard of it!' },
      example: csharp('Console.WriteLine(tea);', "error CS0103: The name 'tea' does not exist in the current context"),
      meaning: {
        az: 'dırnaq olmayanda C# `tea` adlı bir şey axtarır və tapmır. səhv deyir ki, “burada belə ad yoxdur”.',
        en: 'without quotes C# looks for something with the name `tea` and finds nothing. the error says “there is no such name here”.',
      },
      Picture: NothingPrinted,
    },
  ],
}

const caseSensitive: Part = {
  title: { az: 'böyük və kiçik hərf', en: 'capital and small letters' },
  paragraphs: [
    {
      az: 'C# üçün `Tea`, `tea` və `TEA` üç ayrı sözdür. buna case sensitive deyilir: hərfin böyük-kiçikliyi əhəmiyyətlidir.',
      en: 'for C#, `Tea`, `tea` and `TEA` are three different words. this is called case sensitive: it matters if a letter is capital or small.',
    },
    {
      az: '`Console` və `WriteLine` kimi adlarda hər söz böyük hərflə başlayır, `WriteLine`-da iki söz var: write və line. C#-ın öz sözləri, yəni keyword-lər isə kiçik hərflədir: `class`, `static`, `void`.',
      en: 'in names like `Console` and `WriteLine` every word starts with a capital, and `WriteLine` has two words in it: write and line. the words of C# itself, the keywords, are small: `class`, `static`, `void`.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud hansı hərfi dəyişsin?', en: 'which letter should noxud change?' },
  choices: [
    {
      label: { az: 'dırnağın içində', en: 'inside the quotes' },
      mood: 'smug',
      says: { az: 'burada istədiyim kimi qışqıra bilərəm!', en: 'in here i can shout as much as i like!' },
      example: csharp('Console.WriteLine("Tea");\nConsole.WriteLine("TEA");', 'Tea\nTEA'),
      meaning: {
        az: 'string-in içi sənindir: necə yazsan, ekrana elə də çıxır.',
        en: 'the inside of a string is yours: it is printed just the way you wrote it.',
      },
      Picture: TwoTexts,
    },
    {
      label: same('`console`'),
      mood: 'shocked',
      says: { az: 'balaca `c`-dən bu qədər səs-küy?!', en: 'all this noise over one little `c`?!' },
      example: csharp('console.WriteLine("tea");', "error CS0103: The name 'console' does not exist in the current context"),
      meaning: {
        az: 'C# `Console`-u tanıyır, `console`-u yox. “does not exist” görəndə əvvəlcə adın hərflərini yoxla.',
        en: 'C# knows `Console`, not `console`. when you see “does not exist”, check the letters of the name first.',
      },
      Picture: SmallConsole,
    },
    {
      label: same('`Writeline`'),
      mood: 'crying',
      says: { az: 'bu dəfə `l`… mən hərflərdən küsdüm.', en: 'now it is the `l`… letters and i are not friends anymore.' },
      example: csharp('Console.Writeline("tea");', "error CS0117: 'Console' does not contain a definition for 'Writeline'"),
      meaning: {
        az: '`Console` tapıldı, amma içində `Writeline` adlı heç nə yoxdur. düzgün ad `WriteLine`-dır, `L` böyükdür.',
        en: '`Console` was found, but there is nothing called `Writeline` in it. the right name is `WriteLine`, with a capital `L`.',
      },
      Picture: SmallLine,
    },
  ],
}

const comments: Part = {
  title: { az: 'comment: insan üçün qeyd', en: 'comments: notes for people' },
  paragraphs: [
    {
      az: 'comment kodun içində insan üçün yazılmış qeyddir. compiler onu oxumadan keçir, proqrama heç bir təsiri yoxdur.',
      en: 'a comment is a note for people inside the code. the compiler skips it, and it does not change the program at all.',
    },
    {
      az: '`//` yazandan sonra həmin sətrin qalanı comment-dir. `/*` ilə `*/` arasındakı hər şey də comment-dir, neçə sətir olsa da.',
      en: 'after `//` the rest of that line is a comment. everything between `/*` and `*/` is a comment too, over as many lines as you like.',
    },
    {
      az: 'yaxşı comment “nə edir” yox, “niyə belə edir” sualına cavab verir. nə etdiyi kodun özündən görünür.',
      en: 'a good comment does not say what the code does but why it does it. the “what” is already in the code.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran kodda gizli qeydlər saxlayır:', en: 'kamran hides secret notes in the code:' },
  choices: [
    {
      label: same('`//`'),
      mood: 'smug',
      says: { az: 'bunu yalnız mən oxuyacağam.', en: 'nobody will read this but me.' },
      example: csharp('// lalə owes me one tea\nConsole.WriteLine("tea");', 'tea'),
      meaning: {
        az: 'compiler birinci sətri keçdi. qeyd ekrana çıxmır, amma kodu açan hər kəs onu görür, ona görə comment-də parol saxlama.',
        en: 'the compiler skipped the first line. the note is not printed, but everybody who opens the code can see it, so never keep passwords in comments.',
      },
      Picture: SecretNote,
    },
    {
      label: { az: 'sətri söndür', en: 'switch a line off' },
      mood: 'calm',
      says: { az: 'qənd sübutunu müvəqqəti gizlətdim.', en: 'i have hidden the sugar evidence for now.' },
      example: csharp('Console.WriteLine("tea");\n// Console.WriteLine("sugar");\nConsole.WriteLine("lemon");', 'tea\nlemon'),
      meaning: {
        az: 'əvvəlinə `//` qoyulan kod artıq kod deyil, işləmir. bir sətri silmədən yoxlamaq üçün belə edirlər.',
        en: 'code with `//` in front of it is not code anymore and does not run. people do this to try things without deleting the line.',
      },
      Picture: SwitchedOff,
    },
    {
      label: same('`/* */`'),
      mood: 'happy',
      says: { az: 'iş böyükdür, bir sətrə sığmadı.', en: 'it is a big case. one line was not enough.' },
      example: csharp('/* the cake is gone\n   and noxud knows why */\nConsole.WriteLine("tea"); // still hot', 'tea'),
      meaning: {
        az: 'iki sətirlik qeyd `/*` ilə başlayıb `*/` ilə bitir. `//` isə kodun sağında da dura bilər: solundakı kod işləyir.',
        en: 'the note of two lines starts with `/*` and ends with `*/`. `//` can also stand to the right of code: whatever is on its left still runs.',
      },
      Picture: LongNote,
    },
    {
      label: { az: '`//` dırnağın içində', en: '`//` inside the quotes' },
      mood: 'shocked',
      says: { az: 'gizli qeydim ekrana çıxdı!!!', en: 'my secret note is on the screen!!!' },
      example: csharp('Console.WriteLine("tea // no sugar");', 'tea // no sugar'),
      meaning: {
        az: 'dırnağın içində `//` comment deyil, adi mətndir. string-in içində hər şey olduğu kimi qalır.',
        en: 'inside quotes `//` is not a comment, it is plain text. everything in a string stays the way it is.',
      },
      Picture: NotAComment,
    },
  ],
}

const braces: Part = {
  title: { az: 'fiqurlu mötərizələr və `Main`', en: 'braces and `Main`' },
  paragraphs: [
    {
      az: 'fiqurlu mötərizələr `{ }` statement-ləri bir qutuya yığır. bu qutuya block deyilir. açdığın hər `{` üçün bir `}` olmalıdır, `}`-dən sonra isə adətən `;` yazılmır.',
      en: 'braces `{ }` put statements into one box, called a block. every `{` you open needs a `}`, and there is usually no `;` after a `}`.',
    },
    {
      az: 'adı olan belə block-a method deyilir, method-lar da class adlı daha böyük qutuda durur. hər ikisinin öz dərsi var. burada bir şeyi yadda saxla: proqram `Main` adlı method-dan başlayır.',
      en: 'a block like that with a name is called a method, and methods live in a bigger box called a class. both have their own lessons. for now remember one thing: a program starts at the method called `Main`.',
    },
    {
      az: 'bu qutuları özün yazmaya da bilərsən. onda statement-lər birbaşa fayla yazılır, `Main`-i isə compiler gizlicə özü yaradır. buna top-level statements deyilir, project-in yalnız bir faylında belə yazmaq olar.',
      en: 'you can also leave these boxes out. then the statements go straight into the file, and the compiler quietly makes `Main` for you. these are top-level statements, and only one file of a project can have them.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə çayı neçə qutuya qoysun?', en: 'how many boxes should lalə put the tea in?' },
  choices: [
    {
      label: { az: 'qutusuz', en: 'no boxes' },
      mood: 'happy',
      says: { az: 'qutu lazım deyil, buyur, çayın.', en: 'no box needed. here is your tea.' },
      example: csharp('Console.WriteLine("tea");', 'tea'),
      meaning: {
        az: 'top-level statement: `dotnet new console` da faylı belə yaradır. indiyədək yazdığımız hər şey belə idi.',
        en: 'a top-level statement: `dotnet new console` makes a file like this too. everything we wrote so far was like that.',
      },
      Picture: NoBoxes,
    },
    {
      label: { az: '`class` və `Main` ilə', en: 'with `class` and `Main`' },
      mood: 'calm',
      says: { az: 'qutunun içində qutu, onun içində çay.', en: 'a box in a box, and the tea is in there.' },
      example: csharp('class Program\n{\n    static void Main()\n    {\n        Console.WriteLine("tea");\n    }\n}', 'tea'),
      meaning: {
        az: 'nəticə eynidir, yalnız qutular görünür. köhnə kodlarda və imtahanlarda bu formaya çox rast gələcəksən. sətirlərin içəri çəkilməsi compiler üçün yox, sənin gözün üçündür.',
        en: 'the result is the same, only the boxes are visible. you will meet this form in older code and in exams. the lines are moved to the right for your eyes, not for the compiler.',
      },
      Picture: BoxInBox,
    },
    {
      label: { az: 'bir `}` unudulub', en: 'one `}` is missing' },
      mood: 'shocked',
      says: { az: 'qutunu bağlamamışam! hər şey töküldü!', en: 'i never closed the box! it all fell out!' },
      example: csharp('class Program\n{\n    static void Main()\n    {\n        Console.WriteLine("tea");\n    }', 'error CS1513: } expected'),
      meaning: {
        az: 'iki `{` var, `}` isə birdir. compiler faylın sonuna çatdı, amma `Program` qutusu hələ açıqdır.',
        en: 'there are two `{` but only one `}`. the compiler reached the end of the file while the `Program` box was still open.',
      },
      Picture: OpenBox,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'write-line', idea: 'printing',
    example: csharp('Console.Write("a"); Console.WriteLine("b");\nConsole.WriteLine("c");', 'ab\nc'),
    explanation: {
      az: '`Write` yeni sətrə keçmir, ona görə `b` onun yanına düşür. `WriteLine` isə yazandan sonra yeni sətrə keçir, `c` aşağıda çıxır.',
      en: '`Write` does not go to a new line, so `b` lands next to it. `WriteLine` does after writing, so `c` is printed below.',
    },
  },
  {
    kind: 'choice', id: 'count', idea: 'statements',
    question: { az: 'bu kodda neçə statement var?', en: 'how many statements are in this code?' },
    example: { language: 'csharp', code: 'Console.Write("tea"); Console.Write("pot");\nConsole.WriteLine(\n    "!"\n);' },
    options: [
      { az: '3, çünki üç dənə `;` var', en: '3, because there are three `;`' },
      { az: '4, çünki dörd sətir var', en: '4, because there are four lines' },
      { az: '1, çünki hamısı bir söz yazır', en: '1, because it all prints one word' },
      { az: '2, çünki `Write` iki dəfədir', en: '2, because `Write` is there twice' },
    ],
    explanation: {
      az: 'statement-i sətir yox, `;` bitirir. burada üç statement dörd sətrə yayılıb.',
      en: 'a statement ends with `;`, not with the line. here three statements are spread over four lines.',
    },
  },
  {
    kind: 'output', id: 'quotes', idea: 'printing',
    example: csharp('Console.WriteLine("2 + 2");\nConsole.WriteLine(2 + 2);', '2 + 2\n4'),
    explanation: {
      az: 'dırnağın içi mətndir, olduğu kimi çıxır. dırnaqsız `2 + 2` isə hesablanır.',
      en: 'the inside of quotes is text and is printed as it is. `2 + 2` without quotes is worked out.',
    },
  },
  {
    kind: 'output', id: 'comments', idea: 'comments',
    example: csharp('// Console.WriteLine("1");\nConsole.WriteLine("2"); // 3\n/* Console.WriteLine("4"); */\nConsole.WriteLine("// 5");', '2\n// 5'),
    explanation: {
      az: 'birinci və üçüncü sətir bütövlükdə comment-dir. axırıncıda isə `//` dırnağın içindədir, yəni mətnin bir hissəsidir.',
      en: 'the first and the third line are comments from start to end. in the last one `//` is inside the quotes, so it is part of the text.',
    },
  },
  {
    kind: 'choice', id: 'right-line', idea: 'case',
    question: { az: 'hansı sətir `lemon` yazır?', en: 'which line prints `lemon`?' },
    options: [
      same('`Console.WriteLine("lemon");`'),
      same('`Console.Writeline("lemon");`'),
      same('`console.WriteLine("lemon");`'),
      same('`Console.WriteLine(lemon);`'),
    ],
    explanation: {
      az: 'C# case sensitive-dir: `Console` böyük `C` ilə, `WriteLine` böyük `W` və `L` ilə yazılır. mətn isə dırnaqda olmalıdır.',
      en: 'C# is case sensitive: `Console` has a capital `C`, and `WriteLine` a capital `W` and `L`. and text needs quotes.',
    },
  },
  {
    kind: 'choice', id: 'expected', idea: 'braces',
    question: { az: 'compiler `error CS1513: } expected` yazır. nə baş verib?', en: 'the compiler says `error CS1513: } expected`. what happened?' },
    options: [
      { az: 'açılan bir block bağlanmayıb', en: 'a block was opened but not closed' },
      { az: 'kodda `}` lazım olandan bir dənə çoxdur', en: 'there is one `}` too many' },
      { az: '`}`-dən sonra `;` unudulub', en: 'a `;` is missing after a `}`' },
      { az: 'block-un içində statement yoxdur', en: 'there is no statement in the block' },
    ],
    explanation: {
      az: 'expected “gözləyirdim” deməkdir. compiler `}` gözləyirdi, amma tapmadı: `{` sayı `}` sayından çoxdur.',
      en: 'expected means “i was waiting for it”. the compiler was waiting for a `}` and did not find it: there are more `{` than `}`.',
    },
  },
  {
    kind: 'choice', id: 'start', idea: 'main',
    question: { az: 'bu proqram haradan başlayır?', en: 'where does this program start?' },
    example: { language: 'csharp', code: 'class Kitchen\n{\n    static void Wash()\n    {\n        Console.WriteLine("wash");\n    }\n\n    static void Main()\n    {\n        Console.WriteLine("open");\n    }\n}' },
    options: [
      { az: '`Main`-dən, harada yazılsa da', en: 'at `Main`, wherever it is written' },
      { az: '`Wash`-dan, çünki o yuxarıdadır', en: 'at `Wash`, because it comes first' },
      { az: '`Kitchen`-dən, çünki o ən böyük qutudur', en: 'at `Kitchen`, because it is the biggest box' },
      { az: 'ikisi də eyni anda başlayır', en: 'both of them start at the same time' },
    ],
    explanation: {
      az: 'başlanğıc nöqtəsi `Main`-dir. ekrana yalnız `open` çıxır, çünki `Wash`-ı heç kim işə salmır.',
      en: 'the starting point is `Main`. only `open` is printed, because nothing starts `Wash`.',
    },
  },
  {
    kind: 'choice', id: 'hidden-main', idea: 'main',
    question: { az: 'faylda bircə sətir var: `Console.WriteLine(4 + 4);`. `Main` haradadır?', en: 'a file has only one line: `Console.WriteLine(4 + 4);`. where is `Main`?' },
    options: [
      { az: 'compiler onu özü yaradır', en: 'the compiler makes it by itself' },
      { az: 'heç yerdə, ona görə proqram işləmir', en: 'nowhere, so the program does not run' },
      { az: '`Console`-un içində gizlənib', en: 'it is hidden inside `Console`' },
      { az: '`.csproj` faylında yazılıb', en: 'it is written in the `.csproj` file' },
    ],
    explanation: {
      az: 'bu top-level statement-dir. compiler onu gizli `Main`-in içinə qoyur.',
      en: 'this is a top-level statement. the compiler puts it into a hidden `Main`.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-statement', idea: 'statements',
    question: { az: 'statement nədir?', en: 'what is a statement?' },
    options: [
      { az: 'bir tam əmr, sonunda adətən `;` olur', en: 'one complete instruction, usually with a `;` at the end' },
      { az: 'kodun bir sətri, içində nə olursa olsun', en: 'one line of the code, whatever is on it' },
      { az: 'compiler-in oxumadığı bir qeyd', en: 'a note that the compiler does not read' },
    ],
    explanation: { az: 'statement-in harada bitdiyini sətir yox, `;` göstərir.', en: 'the `;` shows where a statement ends, not the line.' },
  },
  {
    kind: 'choice', id: 'k-case', idea: 'case',
    question: { az: '“C# case sensitive-dir” nə deməkdir?', en: 'what does “C# is case sensitive” mean?' },
    options: [
      { az: '`Tea` və `tea` onun üçün ayrı adlardır', en: 'for C#, `Tea` and `tea` are different names' },
      { az: 'bütün adlar böyük hərflə yazılmalıdır', en: 'every name has to be written in capitals' },
      { az: 'ekrana yalnız kiçik hərflər çıxır', en: 'only small letters are printed on the screen' },
    ],
    explanation: { az: 'bir hərfin böyük-kiçikliyi dəyişsə, ad başqa ad olur.', en: 'if one letter changes between capital and small, it is another name.' },
  },
  {
    kind: 'choice', id: 'k-comment', idea: 'comments',
    question: { az: 'proqrama təsir etmirsə, comment niyə lazımdır?', en: 'if comments do not change the program, why write them?' },
    options: [
      { az: 'kodu oxuyan insana niyə belə yazıldığını izah edir', en: 'they tell the person reading the code why it is written like that' },
      { az: 'compiler-ə kodu necə tərcümə edəcəyini izah edir', en: 'they tell the compiler how it should translate the code' },
      { az: 'proqramı işlədən adama ekranda kömək göstərir', en: 'they show help on the screen to the person using the program' },
    ],
    explanation: { az: 'comment yalnız kodun içində görünür və yalnız insan üçündür.', en: 'a comment can only be seen in the code, and it is only for people.' },
  },
  {
    kind: 'choice', id: 'k-top-level', idea: 'main',
    question: { az: 'top-level statements nədir?', en: 'what are top-level statements?' },
    options: [
      { az: '`class` və `Main` yazmadan birbaşa fayla yazılan statement-lər', en: 'statements written straight into the file, without `class` and `Main`' },
      { az: 'hər method-un birinci sətrində yazılan statement-lər', en: 'statements written on the first line of every method' },
      { az: 'faylın yuxarısında `//` ilə yazılan izahlar', en: 'explanations written with `//` at the top of a file' },
    ],
    explanation: { az: '`Main` yenə var, amma onu compiler yaradır. project-in yalnız bir faylında belə yazmaq olar.', en: 'there is still a `Main`, but the compiler makes it. only one file of a project can be written like this.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'sintaksis dilin yazı qaydalarıdır: statement adətən `;` ilə bitir, hər `{` bağlanır, hər hərf yerində olmalıdır.',
    en: 'syntax is the set of writing rules of a language: a statement usually ends with `;`, every `{` gets closed, and every letter has to be right.',
  },
  opening: {
    cast: { left: 'samo', behind: 'lale', right: 'xezri' },
    Props: RecipeProps,
    shots: [
      { seconds: 2, speaker: 'lale', text: { az: 'resepti yazdım. qənd olsun, duz olmasın!', en: 'here is the recipe. sugar, but no salt!' }, moods: { lale: 'happy' } },
      { seconds: 2, speaker: 'xezri', text: { az: 'bu xırda işarə mənə qalsın.', en: 'i’ll just keep this tiny mark.' }, moods: { xezri: 'smug' } },
      { seconds: 2.2, speaker: 'samo', text: { az: 'duz var, qənd yox. aydındır.', en: 'no sugar, just salt. got it.' }, moods: { samo: 'smug', xezri: 'happy' } },
      { seconds: 1.2, moods: { lale: 'loving', samo: 'calm', xezri: 'happy' } },
      { seconds: 1.8, speaker: 'lale', text: { az: 'bu niyə duzludur?!', en: 'why is this salty?!' }, moods: { lale: 'crying', samo: 'shocked', xezri: 'smug' } },
      { seconds: 2, speaker: 'xezri', text: { az: 'bir nöqtəli vergüldən nə olar ki?', en: 'it was only one semicolon!' }, moods: { xezri: 'shocked', lale: 'furious', samo: 'furious' } },
    ],
  },
  parts: [statements, printing, caseSensitive, comments, braces],
  mistakes: [
    {
      title: { az: 'mətni tək dırnaqda yazmaq', en: 'text in single quotes' },
      wrong: csharp("Console.WriteLine('tea');", 'error CS1012: Too many characters in character literal'),
      right: csharp('Console.WriteLine("tea");', 'tea'),
      why: {
        az: 'C#-da tək dırnaq `\'` yalnız bir simvol üçündür, mətn isə qoşa dırnaq `"` istəyir. JavaScript-də və ya Python-da ikisi də olur, burada yox.',
        en: 'in C# single quotes `\'` are for exactly one character, and text needs double quotes `"`. in JavaScript or Python both work, but not here.',
      },
    },
    {
      title: { az: 'kodu çatdan köçürmək', en: 'copying code from a chat' },
      wrong: csharp('Console.WriteLine(“tea”);', "error CS1056: Unexpected character '“'\nerror CS1056: Unexpected character '”'"),
      right: csharp('Console.WriteLine("tea");', 'tea'),
      why: {
        az: 'Word və bəzi çatlar düz dırnağı “qıvrım” dırnağa çevirir. C# yalnız düz dırnağı (`"`) tanıyır, ona görə dırnaqları silib yenidən yaz.',
        en: 'Word and some chats turn straight quotes into “curly” ones. C# only knows the straight `"`, so delete them and type them again.',
      },
    },
    {
      title: { az: '`Main` yerinə `main` yazmaq', en: 'writing `main` instead of `Main`' },
      wrong: csharp('class Program\n{\n    static void main()\n    {\n        Console.WriteLine("tea");\n    }\n}', "error CS5001: Program does not contain a static 'Main' method suitable for an entry point"),
      right: csharp('class Program\n{\n    static void Main()\n    {\n        Console.WriteLine("tea");\n    }\n}', 'tea'),
      why: {
        az: '`main` başqa addır. compiler böyük hərfli `Main` axtarır, tapmayanda da proqramın haradan başlayacağını bilmir. entry point elə “başlanğıc nöqtəsi” deməkdir.',
        en: '`main` is another name. the compiler looks for `Main` with a capital, and without it does not know where to start. entry point means exactly that: the starting point.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'statement-i adətən `;` bitirir, sətrin sonu yox', en: 'a statement usually ends with `;`, not with the end of the line' },
      { az: '`WriteLine` yeni sətrə keçir, `Write` keçmir', en: '`WriteLine` goes to a new line, `Write` does not' },
      { az: 'qoşa dırnaqda olan mətndir, qalanı koddur', en: 'text goes in double quotes, everything else is code' },
      { az: '`Console` və `console` ayrı adlardır', en: '`Console` and `console` are different names' },
      { az: '`//` sətrin sonuna qədər, `/* */` isə arada qalan hər şeyi comment edir', en: '`//` makes a comment up to the end of the line, `/* */` of everything in between' },
      { az: '`{` açdın, `}` ilə bağla', en: 'if you open a `{`, close it with a `}`' },
      { az: 'proqram `Main`-dən başlayır. yazmasan, compiler onu özü yaradır', en: 'a program starts at `Main`. if you leave it out, the compiler makes it' },
    ],
  },
  game: {
    kind: 'bug',
    task: { az: 'bu kod işə düşmür. hansı sətirdə səhv var?', en: 'this code does not start. which line has the mistake?' },
    example: csharp('class Program\n{\n    static void Main()\n    {\n        // one tea, please\n        Console.WriteLine("tea");\n        Console.WriteLine("sugar") // two;\n        Console.WriteLine("lemon");\n    }\n}', 'error CS1002: ; expected'),
    bugLine: 7,
    explanation: {
      az: '`;` var, amma `//`-dən sonra durur, yəni comment-in içindədir. compiler comment-i oxumur, ona görə statement bitməmiş qalır.',
      en: 'there is a `;`, but it stands after the `//`, inside the comment. the compiler does not read comments, so the statement never ends.',
    },
    fixed: csharp('class Program\n{\n    static void Main()\n    {\n        // one tea, please\n        Console.WriteLine("tea");\n        Console.WriteLine("sugar"); // two\n        Console.WriteLine("lemon");\n    }\n}', 'tea\nsugar\nlemon'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: general structure of a C# program', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/program-structure/' },
    { title: 'Microsoft Learn: top-level statements', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/program-structure/top-level-statements' },
    { title: 'Microsoft Learn: C# comments', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/tokens/comments' },
  ],
}
