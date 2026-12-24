import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  BaseAnswers, BaseCatchesAll, BothAnswers, CoatCounts, FaceCounts, ItIsAGoat, ListOfNames, NoSuchButton, NotAGoat, NotAllowed,
  OwnAnswer, SameButtonNewTea, SameVariable, ThirdArrives, TowerProps, TwoAnswers, TwoButtons, TwoInLine,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const windGreets = (word: string, wind: string) =>
  `Wind xezri = new Wind();\nConsole.WriteLine(xezri.Greet());\n\nclass Guest\n{\n    public ${word}string Greet()\n    {\n        return "hello";\n    }\n}\nclass Wind : Guest\n{\n${wind}}`
const override = (answer: string) => `    public override string Greet()\n    {\n        return ${answer};\n    }\n`

const virtualOverride: Part = {
  title: { az: '`virtual` və `override`: miras qalan cavabı dəyişmək', en: '`virtual` and `override`: a new answer for an inherited method' },
  paragraphs: [
    {
      az: 'derived class base class-ın method-unu miras alır. bəs ona başqa cür cavab lazımdırsa? base class method-a `virtual` yazır, yəni “bunu dəyişmək olar”. derived class isə `override` ilə öz variantını yazır.',
      en: 'a derived class inherits the methods of its base class. but what if it needs a different answer? the base class writes `virtual` on the method, which means “you may change this”. the derived class then writes its own version with `override`.',
    },
    {
      az: '`override` yazmaq məcburi deyil: yazmasan, base class-ın cavabı qalır. base class-ın variantını da itirmirsən, içəridən `base.Greet()` ilə çağırmaq olur.',
      en: 'you don’t have to `override`: if you don’t, the answer of the base class stays. and its version is not lost either, you can call it from inside with `base.Greet()`.',
    },
    {
      az: 'base class icazə verməyibsə, `override` etmək olmur. icazənin ikinci yolu `abstract`-dır, o, növbəti dərsdədir.',
      en: 'if the base class did not allow it, you can’t override. there is a second way to allow it, `abstract`, and it comes in the next lesson.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri `Wind : Guest`-dir. necə salam versin?', en: 'xəzri is a `Wind : Guest`. how should he greet?' },
  choices: [
    {
      label: { az: '`override` yoxdur', en: 'no `override`' },
      mood: 'sleepy',
      says: { az: 'salam. hamı kimi. darıxdırıcı.', en: 'hello. like everybody. boring.' },
      example: csharp(windGreets('virtual ', ''), 'hello'),
      meaning: {
        az: '`Wind` öz cavabını yazmayıb, ona görə `Guest`-in `Greet()`-i işlədi.',
        en: '`Wind` did not write an answer of its own, so the `Greet()` of `Guest` ran.',
      },
      Picture: BaseAnswers,
    },
    {
      label: same('`override`'),
      mood: 'happy',
      says: { az: 'vuuuş! bu, mənim salamımdır!', en: 'whoosh! now that is my greeting!' },
      example: csharp(windGreets('virtual ', override('"whoosh"')), 'whoosh'),
      meaning: {
        az: '`override` `Wind` üçün `Greet()`-in cavabını əvəz etdi. `Guest`-in özündə heç nə dəyişmədi, adi qonaq yenə `hello` deyir.',
        en: '`override` replaced the answer of `Greet()` for `Wind`. nothing changed in `Guest` itself, a plain guest still says `hello`.',
      },
      Picture: OwnAnswer,
    },
    {
      label: same('`base.Greet()`'),
      mood: 'smug',
      says: { az: 'əvvəl ədəb, sonra külək.', en: 'manners first, then the wind.' },
      example: csharp(windGreets('virtual ', override('base.Greet() + ", whoosh"')), 'hello, whoosh'),
      meaning: {
        az: '`base.Greet()` `Guest`-in variantını çağırdı, `Wind` onun üstünə özününkünü əlavə etdi. `base.` yazmasan, method özünü çağırar və proqram `Stack overflow.` ilə dayanar.',
        en: '`base.Greet()` called the version of `Guest`, and `Wind` added its own to it. if you leave out `base.`, the method calls itself, and the program stops with `Stack overflow.`',
      },
      Picture: BothAnswers,
    },
    {
      label: { az: '`virtual` yoxdur', en: 'no `virtual`' },
      mood: 'furious',
      says: { az: 'mənə icazə verməyiblər! kim yazıb bunu?!', en: 'i’m not allowed to! who wrote this?!' },
      example: csharp(windGreets('', override('"whoosh"')), "error CS0506: 'Wind.Greet()': cannot override inherited member 'Guest.Greet()' because it is not marked virtual, abstract, or override"),
      meaning: {
        az: 'base class “dəyişmək olar” deməyib. həll `Guest`-dədir: `Greet`-ə `virtual` yazmaq lazımdır.',
        en: 'the base class never said “you may change this”. the solution is in `Guest`: `Greet` needs the word `virtual`.',
      },
      Picture: NotAllowed,
    },
  ],
}

const guestClasses = 'class Guest\n{\n    public virtual string Greet() => "hello";\n}\nclass Wind : Guest\n{\n    public override string Greet() => "whoosh";\n}\nclass Goat : Guest\n{\n    public override string Greet() => "meh";\n}'
const seal = '\nclass Seal : Guest\n{\n    public override string Greet() => "arf";\n}'
const greetAll = (guests: string) =>
  `List<Guest> line = new List<Guest>\n{\n    ${guests}\n};\nforeach (Guest one in line)\n{\n    Console.WriteLine(one.Greet());\n}\n\n`

const oneCall: Part = {
  title: { az: 'bir çağırış, hərənin öz cavabı', en: 'one call, everyone’s own answer' },
  paragraphs: [
    {
      az: '`Goat` da, `Wind` də `Guest`-dir, deməli hamısı bir `Guest` siyahısına yığılır. dövrdə bir sətir yazırsan: `one.Greet()`. hərə öz cavabını verir. buna polymorphism deyilir, yunanca “çoxşəkilli” deməkdir.',
      en: 'a `Goat` is a `Guest` and so is a `Wind`, so they all fit into one list of `Guest`. in the loop you write a single line: `one.Greet()`. everyone gives their own answer. this is polymorphism, a Greek word for “many-shaped”.',
    },
    {
      az: '`virtual` method-un hansı variantının işləyəcəyini proqram işləyəndə obyekt həll edir, dəyişənin tipi yox. dəyişən `Guest`-dir, içində `Goat` varsa, keçi mələyir.',
      en: 'which version of a `virtual` method runs is decided while the program is running, and by the object, not by the type of the variable. the variable is a `Guest`, but if there is a `Goat` in it, it bleats.',
    },
    {
      az: 'ən böyük xeyri: təzə class əlavə edəndə dövrə toxunmursan. yeri gəlmişkən, `{ return "meh"; }` yerinə qısaca `=> "meh"` yazmaq olur.',
      en: 'the biggest advantage: when you add a new class, you don’t touch the loop. by the way, `=> "meh"` is a short way to write `{ return "meh"; }`.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz növbədəkilərin hamısına eyni sözü deyir:', en: 'nərgiz says the same word to everyone in line:' },
  choices: [
    {
      label: { az: 'iki qonaq', en: 'two guests' },
      mood: 'calm',
      says: { az: '“salam ver” dedim. biri əsdi, biri mələdi.', en: 'i said “greet”. one blew, one bleated.' },
      example: csharp(greetAll('new Wind(), new Goat()') + guestClasses, 'whoosh\nmeh'),
      meaning: {
        az: 'dövrdə nə `if` var, nə də `Wind` və `Goat` adları. hər obyekt öz `override`-ını işlətdi.',
        en: 'there is no `if` in the loop, and no `Wind` or `Goat`. every object used its own `override`.',
      },
      Picture: TwoInLine,
    },
    {
      label: { az: 'suiti də gəldi', en: 'a seal joins' },
      mood: 'happy',
      says: { az: 'təzə qonaq! mən isə heç nə dəyişmədim.', en: 'a new guest! and i didn’t change a thing.' },
      example: csharp(greetAll('new Wind(), new Goat(), new Seal()') + guestClasses + seal, 'whoosh\nmeh\narf'),
      meaning: {
        az: '`Seal` class-ı əlavə olundu və siyahıya düşdü. `foreach` isə bir hərf də dəyişmədi.',
        en: 'the class `Seal` was added and put into the list. the `foreach` did not change by a single letter.',
      },
      Picture: ThirdArrives,
    },
    {
      label: { az: 'polymorphism olmasa', en: 'without polymorphism' },
      mood: 'furious',
      says: { az: 'hər təzə qonağa təzə `if`? bir də yazmaram!', en: 'a new `if` for every guest? never again!' },
      example: csharp('string[] line = { "wind", "goat", "seal" };\nforeach (string one in line)\n{\n    if (one == "wind")\n    {\n        Console.WriteLine("whoosh");\n    }\n    else if (one == "goat")\n    {\n        Console.WriteLine("meh");\n    }\n    else\n    {\n        Console.WriteLine("?");\n    }\n}', 'whoosh\nmeh\n?'),
      meaning: {
        az: 'burada cavabları qonaqlar yox, dövr bilir. suiti üçün `else if` yazmaq yaddan çıxıb, compiler isə bunu demir.',
        en: 'here the loop knows the answers, not the guests. somebody forgot the `else if` for the seal, and the compiler does not say so.',
      },
      Picture: ListOfNames,
    },
    {
      label: { az: 'eyni dəyişən, başqa obyekt', en: 'same variable, other object' },
      mood: 'shocked',
      says: { az: 'ad eynidir, səs başqadır!', en: 'the same name, but a different voice!' },
      example: csharp('Guest one = new Goat();\nConsole.WriteLine(one.Greet());\none = new Wind();\nConsole.WriteLine(one.Greet());\n\n' + guestClasses, 'meh\nwhoosh'),
      meaning: {
        az: 'çağırış da, dəyişənin tipi də eynidir. fərqli olan içindəki obyektdir, cavabı da o seçir.',
        en: 'the call is the same, and so is the type of the variable. what changed is the object in it, and that is what picks the answer.',
      },
      Picture: SameVariable,
    },
  ],
}

const sealGreets = (word: string, top: string) =>
  `${top}\n\nclass Guest\n{\n    public virtual string Greet() => "hello";\n}\nclass Seal : Guest\n{\n    public ${word}string Greet() => "arf";\n}`

const hiding: Part = {
  title: { az: 'tələ: `override` əvəzinə gizlətmək', en: 'the trap: hiding instead of overriding' },
  paragraphs: [
    {
      az: '`override` sözünü unutsan, proqram yenə işləyir, amma başqa cür. derived class-da eyni adlı ikinci, ayrı bir method yaranır və base class-ınkını gizlədir. buna hiding deyilir.',
      en: 'if you forget the word `override`, the program still runs, but in another way. the derived class gets a second, separate method with the same name, and it hides the one of the base class. this is called hiding.',
    },
    {
      az: 'fərq burada görünür: `override`-da obyektə baxılır, hiding-də isə dəyişənin tipinə. compiler xəbərdarlıq edir. gizlətməyi bilərəkdən istəyirsənsə, method-a `new` yazırsan və xəbərdarlıq itir. çox vaxt isə sənə `override` lazımdır.',
      en: 'here is the difference: with `override` the object counts, with hiding the type of the variable. the compiler gives a warning. if you really want to hide the method, you write `new` on it, and the warning goes away. but most of the time, `override` is what you need.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'dolma qonaq paltosu geyinib. kamran üzə baxır, yoxsa paltoya?', en: 'dolma wears a guest’s coat. does kamran look at the face or at the coat?' },
  choices: [
    {
      label: same('`override`'),
      mood: 'smug',
      says: { az: 'palto qonağındır, səs isə suitinin. tutuldun!', en: 'the coat of a guest, the voice of a seal. got you!' },
      example: csharp(sealGreets('override ', 'Guest one = new Seal();\nConsole.WriteLine(one.Greet());'), 'arf'),
      meaning: {
        az: 'dəyişən `Guest` tiplidir (palto), obyekt isə `Seal` (üz). `override` olanda obyektə baxılır.',
        en: 'the variable is of type `Guest` (the coat), the object is a `Seal` (the face). with `override`, the object counts.',
      },
      Picture: FaceCounts,
    },
    {
      label: { az: 'heç bir söz yoxdur', en: 'no word at all' },
      mood: 'calm',
      says: { az: 'palto qonaq paltosudur. deməli, adi qonaqdır.', en: 'it’s a guest’s coat. so it’s just a guest.' },
      example: csharp(sealGreets('', 'Guest one = new Seal();\nConsole.WriteLine(one.Greet());'), 'hello'),
      meaning: {
        az: '`Seal`-in `Greet`-i ayrıca method-dur. `Guest` tipli dəyişən ondan xəbərsizdir və `Guest`-inkini çağırır. xəta yoxdur, yalnız `CS0114` xəbərdarlığı.',
        en: 'the `Greet` of `Seal` is a separate method. a variable of type `Guest` does not know about it and calls the one of `Guest`. there is no error, only the warning `CS0114`.',
      },
      Picture: CoatCounts,
    },
    {
      label: { az: '`new`, iki dəyişən', en: '`new`, two variables' },
      mood: 'shocked',
      says: { az: 'bir suiti, iki cür salam?! başım gicəlləndi…', en: 'one seal, two greetings?! my head is spinning…' },
      example: csharp(sealGreets('new ', 'Seal dolma = new Seal();\nGuest one = dolma;\nConsole.WriteLine(dolma.Greet());\nConsole.WriteLine(one.Greet());'), 'arf\nhello'),
      meaning: {
        az: 'obyekt birdir, amma cavab dəyişənin tipindən asılıdır: `Seal` ilə baxanda `arf`, `Guest` ilə baxanda `hello`. method-dakı `new` obyekt yaradan `new` deyil, “bilərəkdən gizlədirəm” deməkdir.',
        en: 'there is one object, but the answer depends on the type of the variable: through `Seal` it is `arf`, through `Guest` it is `hello`. this `new` on a method is not the one that makes objects, it means “i am hiding this on purpose”.',
      },
      Picture: TwoAnswers,
    },
  ],
}

const askGoat = (object: string) =>
  `Guest one = new ${object}();\nif (one is Goat goat)\n{\n    Console.WriteLine(goat.Chew());\n}\nelse\n{\n    Console.WriteLine("no goat");\n}\n\nclass Guest { }\nclass Seal : Guest { }\nclass Goat : Guest\n{\n    public string Chew() => "crunch";\n}`

const askingIs: Part = {
  title: { az: '`is`: sən doğrudan keçisən?', en: '`is`: are you really a goat?' },
  paragraphs: [
    {
      az: '`Guest` tipli dəyişənlə `Goat`-un özünə aid method-u çağırmaq olmur. əvvəl soruş: `if (one is Goat goat)`. cavab hədirsə, obyekt həm də `Goat` tipli `goat` dəyişəninə düşür və keçinin `public` nəyi varsa, əlçatan olur.',
      en: 'through a `Guest` variable you can’t call a method that only `Goat` has. so ask first: `if (one is Goat goat)`. if the answer is yes, the object also lands in the variable `goat` of type `Goat`, and you can reach everything `public` that a goat has.',
    },
    {
      az: '`is` miras zəncirini də sayır: keçi üçün `one is Guest` də doğrudur. ona görə bir neçə sual verəndə əvvəl derived class-ı, sonra base class-ı soruş.',
      en: '`is` counts the whole family: for a goat, `one is Guest` is true as well. so when you ask several questions, ask for the derived class first and for the base class after it.',
    },
    {
      az: 'hər class üçün bir `is` yazmağa başlamısansa, dayan: böyük ehtimalla `virtual` method lazımdır.',
      en: 'if you find yourself writing an `is` for every class, stop: what you need is probably a `virtual` method.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'belə gövşəməyi yalnız keçi bacarır. soruşaq:', en: 'only a goat can chew like that. let’s ask:' },
  choices: [
    {
      label: { az: 'içində `Goat` var', en: 'there is a `Goat` in it' },
      mood: 'happy',
      says: { az: 'bəli, mənəm! xırç. bu salfet kimin idi?', en: 'yes, it’s me! crunch. whose napkin was this?' },
      example: csharp(askGoat('Goat'), 'crunch'),
      meaning: {
        az: 'yoxlama doğru oldu, obyekt `goat` dəyişəninə düşdü. `goat.Chew()` işləyir, `one.Chew()` isə compile olunmazdı.',
        en: 'the check was true, and the object landed in the variable `goat`. `goat.Chew()` works, while `one.Chew()` would not compile.',
      },
      Picture: ItIsAGoat,
    },
    {
      label: { az: 'içində `Seal` var', en: 'there is a `Seal` in it' },
      mood: 'smug',
      says: { az: 'bu, dolmadır. salfet yemir, zövqü yoxdur.', en: 'that’s dolma. doesn’t eat napkins. no taste.' },
      example: csharp(askGoat('Seal'), 'no goat'),
      meaning: {
        az: '`is` proqramı dayandırmır, `false` qaytarır və `else` işləyir. `(Goat)one` yazsaydıq, proqram `InvalidCastException` ilə dayanardı.',
        en: '`is` does not stop the program, it gives `false`, and the `else` runs. with `(Goat)one` the program would stop with an `InvalidCastException`.',
      },
      Picture: NotAGoat,
    },
    {
      label: { az: 'əvvəl `Guest` soruş', en: 'ask for `Guest` first' },
      mood: 'crying',
      says: { az: 'keçi olduğumu soruşan olmadı…', en: 'nobody even asked if i was a goat…' },
      example: csharp('Guest one = new Goat();\nif (one is Guest)\n{\n    Console.WriteLine("guest");\n}\nelse if (one is Goat)\n{\n    Console.WriteLine("goat");\n}\n\nclass Guest { }\nclass Goat : Guest { }', 'guest'),
      meaning: {
        az: 'keçi də qonaqdır, ona görə birinci şərt doğru oldu və ikinciyə növbə çatmadı. xüsusi olanı yuxarıda yaz.',
        en: 'a goat is a guest, so the first condition was true, and the second one never got its turn. put the more special one on top.',
      },
      Picture: BaseCatchesAll,
    },
  ],
}

const overloads: Part = {
  title: { az: '`override` ilə overload-u qarışdırma', en: 'overriding is not overloading' },
  paragraphs: [
    {
      az: 'overloading ilə “method-lar və parametrlər” dərsində tanış olmusan: ad eynidir, parametrlər fərqli. hansının işləyəcəyini mötərizədəki argument-lərə görə compiler seçir.',
      en: 'you met overloading in the lesson “methods and parameters”: the same name, but different parameters. the compiler chooses which one runs by the arguments in the parentheses.',
    },
    {
      az: 'overriding-də isə ad da, parametrlər də eynidir, class fərqlidir. seçim proqram işləyəndə, obyektə görə olur. qısaca: overload köhnənin yanına təzəsini qoyur, override köhnəni əvəz edir.',
      en: 'with overriding, the name and the parameters are the same, and the class is different. the choice is made while the program runs, by the object. in short: an overload puts a new one next to the old one, an override replaces it.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samoda `Pour` düyməsi var. nə edək?', en: 'samo has a `Pour` button. what shall we do?' },
  choices: [
    {
      label: same('overload'),
      mood: 'calm',
      says: { az: 'iki düyməm var: “bir” və “neçə dənə?”.', en: 'i have two buttons: “one” and “how many?”.' },
      example: csharp('Samovar samo = new Samovar();\nConsole.WriteLine(samo.Pour());\nConsole.WriteLine(samo.Pour(3));\n\nclass Samovar\n{\n    public string Pour() => "1 cup";\n    public string Pour(int cups)\n    {\n        return cups + " cups";\n    }\n}', '1 cup\n3 cups'),
      meaning: {
        az: 'bir class-da iki `Pour` var. `Pour()` birincini, `Pour(3)` ikincini çağırır. miras burada heç lazım deyil.',
        en: 'there are two `Pour` methods in one class. `Pour()` calls the first, `Pour(3)` the second. no inheritance is needed for that.',
      },
      Picture: TwoButtons,
    },
    {
      label: same('override'),
      mood: 'happy',
      says: { az: 'düymə həmin düymədir, çay isə buzlu!', en: 'the same button, but now the tea is iced!' },
      example: csharp('Samovar samo = new IceSamovar();\nConsole.WriteLine(samo.Pour());\n\nclass Samovar\n{\n    public virtual string Pour() => "hot";\n}\nclass IceSamovar : Samovar\n{\n    public override string Pour() => "iced";\n}', 'iced'),
      meaning: {
        az: '`samo.Pour()` əvvəlki kimi yazılır, amma obyekt `IceSamovar`-dır və onun `override`-ı işləyir.',
        en: '`samo.Pour()` is written as before, but the object is an `IceSamovar`, and its `override` runs.',
      },
      Picture: SameButtonNewTea,
    },
    {
      label: { az: '`override`, başqa parametrlə', en: '`override` with other parameters' },
      mood: 'shocked',
      says: { az: 'belə düyməm yox idi ki, dəyişəsən!', en: 'i never had a button like that to change!' },
      example: csharp('Samovar samo = new IceSamovar();\n\nclass Samovar\n{\n    public virtual string Pour() => "hot";\n}\nclass IceSamovar : Samovar\n{\n    public override string Pour(int cups)\n    {\n        return cups + " iced";\n    }\n}', "error CS0115: 'IceSamovar.Pour(int)': no suitable method found to override"),
      meaning: {
        az: '`override` base class-da eyni adlı və eyni parametrli method axtarır. `Pour(int cups)` orada yoxdur, deməli əvəz etməyə də heç nə yoxdur.',
        en: '`override` looks in the base class for a method with the same name and the same parameters. there is no `Pour(int cups)` there, so there is nothing to replace.',
      },
      Picture: NoSuchButton,
    },
  ],
}

const desserts = 'class Dessert\n{\n    public virtual string Taste() => "sweet";\n}\nclass Cake : Dessert\n{\n    public override string Taste() => "plum";\n}'

const quiz: Question[] = [
  {
    kind: 'output', id: 'dessert-variable', idea: 'override',
    example: csharp('Dessert one = new Cake();\nConsole.WriteLine(one.Taste());\n\n' + desserts, 'plum'),
    explanation: {
      az: 'dəyişən `Dessert` tiplidir, amma `override` olanda obyektə baxılır, o isə `Cake`-dir.',
      en: 'the variable is of type `Dessert`, but with `override` the object counts, and that is a `Cake`.',
    },
  },
  {
    kind: 'output', id: 'jelly-has-none', idea: 'override',
    example: csharp('Dessert[] plate = { new Jelly(), new Cake() };\nforeach (Dessert one in plate)\n{\n    Console.WriteLine(one.Taste());\n}\n\n' + desserts + '\nclass Jelly : Dessert\n{\n}', 'sweet\nplum'),
    explanation: {
      az: '`Jelly` `override` yazmayıb, ona görə miras qalan cavabı verir. `Cake` isə öz cavabını deyir.',
      en: '`Jelly` has no `override`, so it gives the inherited answer. `Cake` gives its own.',
    },
  },
  {
    kind: 'output', id: 'hidden-price', idea: 'hiding',
    example: csharp('Plate small = new Plate();\nDish one = small;\nConsole.WriteLine(small.Price());\nConsole.WriteLine(one.Price());\n\nclass Dish\n{\n    public int Price() => 4;\n}\nclass Plate : Dish\n{\n    public new int Price() => 9;\n}', '9\n4'),
    explanation: {
      az: 'burada `override` yox, `new` var, yəni hiding. dəyişən `Plate` tiplidirsə, 9, `Dish` tiplidirsə, 4. obyekt isə birdir.',
      en: 'this is `new` and not `override`, so it is hiding. a variable of type `Plate` gives 9, one of type `Dish` gives 4. the object is the same.',
    },
  },
  {
    kind: 'choice', id: 'who-decides', idea: 'override',
    question: { az: '`one.Taste()` yazılıb, `Taste` isə `virtual`-dır. hansı class-ın variantının işləyəcəyini nə həll edir?', en: 'the code says `one.Taste()`, and `Taste` is `virtual`. what decides which class’s version runs?' },
    options: [
      { az: 'dəyişəndəki obyektin tipi', en: 'the type of the object in the variable' },
      { az: 'dəyişənin elan olunmuş tipi', en: 'the type the variable was declared with' },
      { az: 'faylda axırıncı yazılmış class', en: 'the class that comes last in the file' },
      { az: 'heç nə, həmişə base class işləyir', en: 'nothing, it is always the base class' },
    ],
    explanation: {
      az: 'dəyişənin tipi nəyi çağırmağın mümkün olduğunu deyir, `virtual` method-un hansı variantının işləyəcəyini isə obyekt.',
      en: 'the type of the variable says what you can call at all. which version of a `virtual` method runs is up to the object.',
    },
  },
  {
    kind: 'output', id: 'base-plus', idea: 'override',
    example: csharp('Tea one = new LemonTea();\nConsole.WriteLine(one.Price());\n\nclass Tea\n{\n    public virtual int Price() => 2;\n}\nclass LemonTea : Tea\n{\n    public override int Price()\n    {\n        return base.Price() + 3;\n    }\n}', '5'),
    explanation: {
      az: '`LemonTea`-nin variantı işləyir. o, əvvəl `base.Price()` ilə 2-ni alır, sonra 3 əlavə edir.',
      en: 'the version of `LemonTea` runs. it first gets 2 from `base.Price()` and then adds 3.',
    },
  },
  {
    kind: 'output', id: 'count-cakes', idea: 'is',
    example: csharp('Dessert[] plate =\n{\n    new Cake(), new Dessert(), new Cake()\n};\nint found = 0;\nforeach (Dessert one in plate)\n{\n    if (one is Cake)\n    {\n        found++;\n    }\n}\nConsole.WriteLine(found);\n\nclass Dessert { }\nclass Cake : Dessert { }', '2'),
    explanation: {
      az: 'iki obyekt `Cake`-dir. ortadakı adi `Dessert`-dir: hər tort şirniyyatdır, hər şirniyyat tort deyil.',
      en: 'two of the objects are cakes. the one in the middle is a plain `Dessert`: every cake is a dessert, but not every dessert is a cake.',
    },
  },
  {
    kind: 'choice', id: 'overload-or-override', idea: 'overload',
    question: { az: '`Cup`-da `virtual void Fill()` var. `BigCup : Cup`-a nə yazsan, bu, overload olar?', en: '`Cup` has a `virtual void Fill()`. which method in `BigCup : Cup` is an overload of it?' },
    options: [same('`public void Fill(int ml)`'), same('`public override void Fill()`'), same('`public new void Fill()`'), same('`public void FillAll()`')],
    explanation: {
      az: 'overload: ad eyni, parametrlər fərqli. `override` köhnəni əvəz edir, `new` gizlədir, `FillAll` isə tamam başqa addır.',
      en: 'an overload has the same name and different parameters. `override` replaces the old one, `new` hides it, and `FillAll` is a different name altogether.',
    },
  },
  {
    kind: 'choice', id: 'new-class-loop', idea: 'one-call',
    question: { az: 'dövr `List<Guest>`-də hər kəsə `Greet()` deyir. təzə `Cat : Guest` class-ı yazdın. dövrdə nə dəyişməlidir?', en: 'a loop calls `Greet()` on everyone in a `List<Guest>`. you write a new class `Cat : Guest`. what has to change in the loop?' },
    options: [
      { az: 'heç nə, pişik öz cavabını özü verir', en: 'nothing, the cat brings its own answer' },
      { az: 'pişik üçün bir `if` əlavə olunmalıdır', en: 'it needs one more `if` for the cat' },
      { az: '`Guest one` `Cat one` olmalıdır', en: '`Guest one` has to become `Cat one`' },
      { az: 'pişiklər üçün ikinci dövr lazımdır', en: 'the cats need a second loop' },
    ],
    explanation: {
      az: '`Cat` da `Guest`-dir, siyahıya girir və öz `override`-ını özü ilə gətirir.',
      en: 'a `Cat` is a `Guest`, so it fits into the list, and it brings its own `override` along.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-what-is', idea: 'one-call',
    question: { az: 'polymorphism nədir?', en: 'what is polymorphism?' },
    options: [
      { az: 'eyni çağırışa hər obyekt öz class-ına görə cavab verir', en: 'every object answers the same call in the way of its own class' },
      { az: 'bir obyekt işləyərkən tipini bir neçə dəfə dəyişir', en: 'an object changes its type several times while the program runs' },
      { az: 'bir class eyni anda bir neçə class-dan miras alır', en: 'a class inherits from several classes at the same time' },
    ],
    explanation: {
      az: 'obyektin tipi heç vaxt dəyişmir. fərqli olan eyni sətrin arxasında hansı obyektin durmasıdır.',
      en: 'the type of an object never changes. what changes is which object stands behind the same line of code.',
    },
  },
  {
    kind: 'choice', id: 'k-override-overload', idea: 'overload',
    question: { az: 'overriding ilə overloading-in fərqi nədir?', en: 'what is the difference between overriding and overloading?' },
    options: [
      { az: 'override miras qalan method-u əvəz edir, overload başqa parametrlərlə yanına qoyulur', en: 'an override replaces an inherited method, an overload stands next to it with other parameters' },
      { az: 'override başqa parametrlərlə yanına qoyulur, overload miras qalan method-u əvəz edir', en: 'an override stands next to it with other parameters, an overload replaces an inherited method' },
      { az: 'ikisi eyni şeydir, biri method-lar, o biri property-lər üçün işlənir', en: 'they are the same, one word is for methods and the other one for properties' },
    ],
    explanation: {
      az: 'overload-u argument-lərə görə compiler seçir. override-ı isə proqram işləyəndə obyekt müəyyən edir.',
      en: 'the compiler picks an overload by the arguments. an override is picked by the object while the program runs.',
    },
  },
  {
    kind: 'choice', id: 'k-override-new', idea: 'hiding',
    question: { az: 'method-dakı `override` ilə `new` arasında fərq nədir?', en: 'what is the difference between `override` and `new` on a method?' },
    options: [
      { az: '`override`-da obyektin tipinə baxılır, `new`-da dəyişənin tipinə', en: 'with `override` the type of the object counts, with `new` the type of the variable' },
      { az: '`override`-da dəyişənin tipinə baxılır, `new`-da obyektin tipinə', en: 'with `override` the type of the variable counts, with `new` the type of the object' },
      { az: '`override` method-u əvəz edir, `new` isə hər çağırışda təzə obyekt yaradır', en: '`override` replaces the method, and `new` makes a new object on every call' },
    ],
    explanation: {
      az: '`new` base class-ın method-unu yalnız gizlədir. base class tipli dəyişənlə baxanda köhnə method yenə oradadır.',
      en: '`new` only hides the method of the base class. look through a variable of the base type, and the old one is still there.',
    },
  },
  {
    kind: 'choice', id: 'k-too-many-is', idea: 'is',
    question: { az: 'dövrdə hər class üçün `if (one is ...)` yazılıb. bunun nəyi pisdir?', en: 'a loop has an `if (one is ...)` for every class. what is bad about that?' },
    options: [
      { az: 'hər təzə class üçün dövrü də dəyişməlisən, unutsan, compiler demir', en: 'every new class means a change in the loop, and the compiler does not remind you' },
      { az: '`is` obyektin tipini dəyişir, ona görə sonrakı yoxlamalar səhv olur', en: '`is` changes the type of the object, so the checks after it go wrong' },
      { az: '`is` yalnız bir dəfə işləyir, ona görə ikinci `if` xəta verir', en: '`is` only works once, so the second `if` gives an error' },
    ],
    explanation: {
      az: 'base class-da bir `virtual` method olsa, hər class cavabını özündə saxlayar və dövrdə bir çağırış qalar.',
      en: 'with one `virtual` method in the base class, every class keeps its own answer, and one call is left in the loop.',
    },
  },
]

const drinksToSum = (word: string) =>
  `Drink[] order = { new Drink(), new Juice() };\nint total = 0;\nforeach (Drink one in order)\n{\n    total += one.Price();\n}\nConsole.WriteLine(total);\nclass Drink\n{\n    public virtual int Price() => 2;\n}\nclass Juice : Drink\n{\n    public ${word}int Price() => 5;\n}`

const windOnTheList = (method: string) =>
  `Guest one = new Wind();\nConsole.WriteLine(one.Greet());\n\nclass Guest\n{\n    public virtual string Greet() => "hello";\n}\nclass Wind : Guest\n{\n    public ${method}() => "whoosh";\n}`

export const lesson: Lesson = {
  mainIdea: {
    az: 'polymorphism odur ki, sən bir çağırış yazırsan, hər obyekt isə ona öz class-ına görə cavab verir.',
    en: 'polymorphism means that you write one call, and every object answers it in the way of its own class.',
  },
  opening: {
    cast: { left: 'dolma', behind: 'lale', right: 'xezri' },
    Props: TowerProps,
    shots: [
      { seconds: 2.2, speaker: 'lale', text: { az: 'dolma, sən əl elə! xəzri, sən gülümsə!', en: 'dolma, you wave! xəzri, you smile!' }, moods: { lale: 'happy', dolma: 'sleepy', xezri: 'calm' } },
      { seconds: 1.8, speaker: 'xezri', text: { az: 'bəs ikinci qonağa nə edim?', en: 'and what do i do for the second guest?' }, moods: { xezri: 'shocked', lale: 'shocked', dolma: 'sleepy' } },
      { seconds: 2, speaker: 'lale', text: { az: 'bir-bir deyə bilmərəm! “salam verin”, vəssalam!', en: 'i can’t tell you one by one! just “greet them”!' }, moods: { lale: 'furious', xezri: 'happy', dolma: 'calm' } },
      { seconds: 1.4, speaker: 'dolma', text: { az: 'salam.', en: 'hello.' }, moods: { dolma: 'happy', lale: 'loving', xezri: 'smug' } },
      { seconds: 1.8, speaker: 'xezri', text: { az: 'vuuuuuş! xoş gəldiniz!', en: 'whoooosh! welcome!' }, moods: { xezri: 'happy', lale: 'shocked', dolma: 'shocked' } },
      { seconds: 2, speaker: 'lale', text: { az: 'söz bir idi. salam… iki cür çıxdı.', en: 'i said one thing. and got… two greetings.' }, moods: { lale: 'crying', xezri: 'smug', dolma: 'calm' } },
    ],
  },
  parts: [virtualOverride, oneCall, hiding, askingIs, overloads],
  mistakes: [
    {
      title: { az: 'obyekti yazdırıb yalnız class-ın adını görmək', en: 'printing an object and only seeing the name of its class' },
      wrong: csharp('Tea mine = new Tea();\nConsole.WriteLine(mine);\n\nclass Tea\n{\n    public int Sugar = 2;\n}', 'Tea'),
      right: csharp('Tea mine = new Tea();\nConsole.WriteLine(mine);\n\nclass Tea\n{\n    public int Sugar = 2;\n    public override string ToString()\n    {\n        return "tea, sugar: " + Sugar;\n    }\n}', 'tea, sugar: 2'),
      why: {
        az: 'C#-da hər class axırda `object`-dən miras alır, orada isə `virtual` `ToString()` var. `Console.WriteLine` onu çağırır. öz cavabını yazmasan, tipin adı çıxır.',
        en: 'in C#, every class inherits from `object` in the end, and that one has a `virtual` `ToString()`. `Console.WriteLine` calls it. if you don’t write your own answer, you get the name of the type.',
      },
    },
    {
      title: { az: '`override`-sız yazıb adda hərf səhvi etmək', en: 'a typo in the name, and no `override`' },
      wrong: csharp(windOnTheList('string Great'), 'hello'),
      right: csharp(windOnTheList('override string Greet'), 'whoosh'),
      why: {
        az: '`Great` tamam başqa method-dur, ona görə compiler xəbərdarlıq da etmir. `override string Great` yazsaydın, `CS0115` xətası çıxardı: base class-da belə method yoxdur. deməli, `override` səni həm də hərf səhvindən qoruyur.',
        en: '`Great` is a completely different method, so there is not even a warning. `override string Great` would give the error `CS0115`: there is no such method in the base class. so `override` also protects you from typos.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'base class `virtual` ilə icazə verir, derived class `override` ilə öz cavabını yazır', en: 'the base class allows it with `virtual`, the derived class writes its own answer with `override`' },
      { az: '`Guest one = new Goat();` yazılıbsa, `one.Greet()` keçinin cavabını verir: obyektə baxılır', en: 'after `Guest one = new Goat();`, `one.Greet()` gives the answer of the goat: the object counts' },
      { az: 'təzə class gələndə siyahını gəzən dövr dəyişmir', en: 'when a new class arrives, the loop over the list stays the same' },
      { az: '`override` unudulsa, method yalnız gizlədilir və dəyişənin tipinə baxılır', en: 'without `override` the method is only hidden, and the type of the variable counts' },
      { az: '`if (one is Goat goat)`: həm soruşur, həm `Goat` tipli dəyişən verir', en: '`if (one is Goat goat)` asks, and gives you a variable of type `Goat`' },
      { az: 'overload: ad eyni, parametrlər fərqli. override: ad və parametrlər eyni, class fərqli', en: 'overload: same name, other parameters. override: same name and parameters, other class' },
    ],
  },
  game: {
    kind: 'bug',
    task: { az: 'adi `Drink` 2, `Juice` 5 manatdır. proqram 7 yazmalıdır, 4 yazır. səhv hansı sətirdədir?', en: 'a plain drink costs 2 and a juice 5 manat. the program should print 7, but it prints 4. which line is wrong?' },
    example: csharp(drinksToSum(''), '4'),
    bugLine: 14,
    explanation: {
      az: '`override` yoxdur, ona görə `Juice`-un `Price`-ı `Drink`-inkini yalnız gizlədir. dövrdə dəyişən `Drink` tiplidir və hər dəfə 2 alır.',
      en: 'the `override` is missing, so the `Price` of `Juice` only hides the one of `Drink`. the variable in the loop is of type `Drink`, and it gets 2 every time.',
    },
    fixed: csharp(drinksToSum('override '), '7'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: polymorphism', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/polymorphism' },
    { title: 'Microsoft Learn: when to use override and new', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/knowing-when-to-use-override-and-new-keywords' },
    { title: 'Microsoft Learn: the is operator', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/is' },
    { title: 'Microsoft Learn: how to override ToString', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/how-to-override-the-tostring-method' },
  ],
}
