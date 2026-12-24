import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  ClosedAfterBirth, ClosedAnyway, ClosedAtTheBrace, ClosedAtTheEnd, EmptyOrderProps, FilledByName, FilledIn, FreeOne, FreeOneGone,
  FullOne, InitializerLast, ListHoldsIt, NeverClosed, NobodyKnowsIt, RunsAtNew, ShortForgets, ShortOne, SomethingMissing, StillReached,
  TwoOrders, WhichRunsFirst, WrittenBack,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const fullConstructor = '    public Order(string guest, int sugar)\n    {\n        Guest = guest;\n        Sugar = sugar;\n    }'
const order = (constructors: string) =>
  `\n\nclass Order\n{\n    public string Guest { get; }\n    public int Sugar { get; }\n${constructors}\n}`
const showFirst = 'Console.WriteLine($"{first.Guest}: {first.Sugar}");'

const constructor: Part = {
  title: { az: 'constructor: obyekt yarananda işləyən kod', en: 'a constructor: code that runs when an object is made' },
  paragraphs: [
    {
      az: '`new Order()` yazıb dəyərləri sonra bir-bir doldursan, birini unuda bilərsən. onda yarımçıq obyekt alınır. constructor bunun qabağını alır: lazım olan hər şeyi elə `new` yazılan yerdə istəyir.',
      en: 'if you write `new Order()` and fill in the values one by one later, you may forget one, and then you have a half-finished object. a constructor prevents that: it asks for everything it needs right where you write `new`.',
    },
    {
      az: 'constructor method-a oxşayır, amma adı class-ın adı ilə eynidir və qabağında heç bir tip yazılmır, `void` da. onu özün çağırmırsan, hər `new` bir dəfə işlədir.',
      en: 'a constructor looks like a method, but it has the same name as the class, and no type in front of it, not even `void`. you don’t call it yourself: every `new` runs it once.',
    },
    {
      az: '`{ get; }` property-sinə constructor-un içində dəyər vermək olar. obyekt hazır olandan sonra isə yox.',
      en: 'a `{ get; }` property can get its value inside the constructor. once the object is finished, it can’t.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə sifariş kağızını doldurur:', en: 'lalə fills in the order form:' },
  choices: [
    {
      label: same('`new Order("dolma", 2)`'),
      mood: 'happy',
      says: { az: 'ad var, qənd var. bu kağız düzgündür!', en: 'a name and the sugar. now that is an order!' },
      example: csharp('Order first = new Order("dolma", 2);\n' + showFirst + order(fullConstructor), 'dolma: 2'),
      meaning: {
        az: 'argumentlər constructor-un parametrlərinə getdi, o da onları property-lərə yazdı. obyekt elə dolu yarandı.',
        en: 'the arguments went into the parameters of the constructor, and it wrote them into the properties. the object was complete from its first moment.',
      },
      Picture: FilledIn,
    },
    {
      label: { az: 'iki sifariş', en: 'two orders' },
      mood: 'calm',
      says: { az: 'blank eynidir, hərənin öz yazısı.', en: 'the same form, but each has its own words.' },
      example: csharp('Order first = new Order("dolma", 2);\nOrder second = new Order("samo", 0);\nConsole.WriteLine(first.Guest);\nConsole.WriteLine(second.Guest);' + order(fullConstructor), 'dolma\nsamo'),
      meaning: {
        az: '`new` iki dəfə yazılıb, constructor da iki dəfə işləyib, hər dəfə başqa obyekt üçün.',
        en: '`new` is there twice, so the constructor ran twice, each time for another object.',
      },
      Picture: TwoOrders,
    },
    {
      label: { az: 'nə vaxt işləyir?', en: 'when does it run?' },
      mood: 'shocked',
      says: { az: '`new` dedim, dərhal yazmağa başladı!', en: 'i said `new`, and it started writing at once!' },
      example: csharp('Console.WriteLine("before");\nOrder first = new Order("dolma");\nConsole.WriteLine("after");\n\nclass Order\n{\n    public Order(string guest)\n    {\n        Console.WriteLine($"for {guest}");\n    }\n}', 'before\nfor dolma\nafter'),
      meaning: {
        az: 'constructor elə `new` sətrində işlədi və yalnız o bitəndən sonra proqram növbəti sətrə keçdi.',
        en: 'the constructor ran right in the line with `new`, and only when it was done did the program go on.',
      },
      Picture: RunsAtNew,
    },
  ],
}

const cup = (members: string) => `Cup mine = new Cup();\nConsole.WriteLine(mine.Size);\n\nclass Cup\n{\n    public int Size { get; }\n${members}}`
const sizedCup = '    public Cup(int size)\n    {\n        Size = size;\n    }\n'

const defaultConstructor: Part = {
  title: { az: 'pulsuz constructor və onun yoxa çıxması', en: 'the free constructor, and how it disappears' },
  paragraphs: [
    {
      az: 'bəs indiyə qədər constructor yazmırdıq, `new Tea()` necə işləyirdi? class-da heç bir constructor yoxdursa, compiler boş birini özü əlavə edir. ona default constructor deyilir, parametri yoxdur.',
      en: 'but we never wrote a constructor before, so how did `new Tea()` work? if a class has no constructor at all, the compiler adds an empty one. it is called the default constructor, and it has no parameters.',
    },
    {
      az: 'öz constructor-unu yazan kimi bu hədiyyə yoxa çıxır. compiler belə düşünür: demək, obyektin necə yaranacağını özün bilirsən. boş `new Cup()` da lazımdırsa, parametrsiz constructor-u özün yazırsan.',
      en: 'the moment you write a constructor of your own, that gift is gone. the compiler thinks: so you know how these objects should be made. if you want an empty `new Cup()` as well, you write a constructor without parameters yourself.',
    },
  ],
  who: 'dolma',
  tryIt: { az: '`Cup` class-ında nə yazılıb?', en: 'what does the class `Cup` say?' },
  choices: [
    {
      label: { az: 'heç bir constructor', en: 'no constructor at all' },
      mood: 'happy',
      says: { az: 'pulsuz.', en: 'free.' },
      example: csharp(cup(''), '0'),
      meaning: {
        az: 'compiler-in əlavə etdiyi boş constructor işlədi. `Size`-a heç kim dəyər vermədi, ona görə 0-dır.',
        en: 'the empty constructor that the compiler added did its job. nobody gave `Size` a value, so it is 0.',
      },
      Picture: FreeOne,
    },
    {
      label: same('`Cup(int size)`'),
      mood: 'shocked',
      says: { az: 'itdi.', en: 'gone.' },
      example: csharp(cup(sizedCup), "error CS7036: There is no argument given that corresponds to the required parameter 'size' of 'Cup.Cup(int)'"),
      meaning: {
        az: 'indi yeganə yol `new Cup(3)` kimi ölçü verməkdir. mesaj da bunu deyir: “required” parametr üçün argument yoxdur.',
        en: 'now the only way is to give a size, like `new Cup(3)`. that is what the message says: there is no argument for the required parameter.',
      },
      Picture: FreeOneGone,
    },
    {
      label: { az: 'ikisi də', en: 'both' },
      mood: 'loving',
      says: { az: 'qayıtdı.', en: 'back.' },
      example: csharp(cup('    public Cup()\n    {\n        Size = 1;\n    }\n' + sizedCup), '1'),
      meaning: {
        az: 'parametrsiz constructor-u bu dəfə özümüz yazdıq, ona görə `Size`-ın 1-dən başlamasını da özümüz seçdik.',
        en: 'this time we wrote the constructor without parameters ourselves, so we could also decide that `Size` starts with 1.',
      },
      Picture: WrittenBack,
    },
  ],
}

const shortConstructor = '    public Order(string guest) : this(guest, 1)\n    {\n    }\n'

const chaining: Part = {
  title: { az: 'bir neçə constructor və `this(...)`', en: 'several constructors and `this(...)`' },
  paragraphs: [
    {
      az: 'method-lar kimi, constructor-un da overload-ları ola bilər: ad eyni, parametrlər fərqli. C# `new`-dakı argumentlərə baxıb birini seçir.',
      en: 'like methods, constructors can have overloads: the same name, different parameters. C# looks at the arguments after `new` and picks one.',
    },
    {
      az: 'eyni sətirləri hər constructor-da təkrar yazma. `: this(guest, 1)` “əvvəlcə o biri constructor-u bu dəyərlərlə işlət” deməkdir. buradakı `this` obyekt yox, həmin class-ın başqa constructor-udur. əvvəl o işləyir, sonra bu constructor-un öz bloku.',
      en: 'don’t repeat the same lines in every constructor. `: this(guest, 1)` means “run the other constructor with these values first”. here `this` is not the object, but another constructor of the same class. that one runs first, and then the block of this one.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'qəndin sayı deyilməyəndə noxud bir dənə yazır:', en: 'when nobody says how much sugar, noxud writes one:' },
  choices: [
    {
      label: same('`new Order("dolma", 2)`'),
      mood: 'calm',
      says: { az: 'hər şeyi dedin, mən də yazdım.', en: 'you told me everything, so i wrote it down.' },
      example: csharp('Order first = new Order("dolma", 2);\n' + showFirst + order(shortConstructor + fullConstructor), 'dolma: 2'),
      meaning: {
        az: 'iki argument var, ona görə iki parametrli constructor işlədi. qısası bu dəfə lazım olmadı.',
        en: 'there are two arguments, so the constructor with two parameters ran. the short one was not needed this time.',
      },
      Picture: FullOne,
    },
    {
      label: same('`new Order("dolma")`'),
      mood: 'smug',
      says: { az: 'qənd demədin? bir dənə məndən!', en: 'no word about sugar? one from me!' },
      example: csharp('Order first = new Order("dolma");\n' + showFirst + order(shortConstructor + fullConstructor), 'dolma: 1'),
      meaning: {
        az: 'qısa constructor işi uzununa ötürdü: ad çağırışdan, 1 isə `this(guest, 1)`-dən gəldi.',
        en: 'the short constructor passed the job on to the long one: the name came from the call, and the 1 from `this(guest, 1)`.',
      },
      Picture: ShortOne,
    },
    {
      label: { az: 'hansı əvvəl işləyir?', en: 'which one runs first?' },
      mood: 'happy',
      says: { az: 'əvvəl böyük qardaş, sonra balaca!', en: 'the big one first, then the little one!' },
      example: csharp('Order first = new Order("dolma");\n\nclass Order\n{\n    public Order(string guest) : this(guest, 1)\n    {\n        Console.WriteLine("short");\n    }\n    public Order(string guest, int sugar)\n    {\n        Console.WriteLine("full");\n    }\n}', 'full\nshort'),
      meaning: {
        az: '`this(...)` bloktan əvvəl gəlir: `full` yazıldı, sonra qısa constructor-un öz bloku `short` yazdı. obyekt isə birdir.',
        en: '`this(...)` comes before the block: `full` was printed, and then the block of the short constructor printed `short`. it is still one object.',
      },
      Picture: WhichRunsFirst,
    },
    {
      label: { az: '`this(...)`-i sil', en: 'remove `this(...)`' },
      mood: 'shocked',
      says: { az: 'qənd? hansı qənd? ağlımdan çıxıb!', en: 'sugar? what sugar? it slipped my mind!' },
      example: csharp('Order first = new Order("dolma");\n' + showFirst + order('    public Order(string guest)\n    {\n        Guest = guest;\n    }\n' + fullConstructor), 'dolma: 0'),
      meaning: {
        az: 'qısa constructor daha uzununu çağırmır və `Sugar`-ı özü də doldurmur, ona görə 0 qalır. hər overload obyekti tam hazır etməlidir.',
        en: 'the short constructor no longer calls the long one, and does not fill in `Sugar` either, so it stays 0. every overload has to finish the whole object.',
      },
      Picture: ShortForgets,
    },
  ],
}

const initializers: Part = {
  title: { az: 'object initializer: adı ilə doldurmaq', en: 'object initializers: filling in by name' },
  paragraphs: [
    {
      az: '`new Tea { Sugar = 2 }` yazanda dəyərləri property-lərin adı ilə verirsən. buna object initializer deyilir. nəyin nə olduğu dərhal görünür, sıranın əhəmiyyəti yoxdur. əvvəlcə constructor işləyir, sonra `{ }` içindəkilər.',
      en: 'with `new Tea { Sugar = 2 }` you give the values by the names of the properties. this is called an object initializer. you see at once what is what, and the order does not matter. the constructor runs first, and then what is inside the `{ }`.',
    },
    {
      az: 'property-yə iki söz kömək edir. `set` yerinə `init` yazsan, dəyər yalnız obyekt yarananda verilir, sonra dəyişmir. `required` isə “bunu doldurmadan obyekt yaratma” deməkdir.',
      en: 'two words help here. write `init` instead of `set`, and the value can only be given while the object is being made. `required` means “don’t make the object without filling this in”.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri tələsir. çayı necə sifariş versin?', en: 'xəzri is in a hurry. how should the tea be ordered?' },
  choices: [
    {
      label: same('`{ Sugar = 2, Lemon = 1 }`'),
      mood: 'happy',
      says: { az: 'iki qənd! bir limon! adı ilə deyirəm!', en: 'two sugars! one lemon! i say it by name!' },
      example: csharp('Tea mine = new Tea { Sugar = 2, Lemon = 1 };\nConsole.WriteLine(mine.Sugar);\nConsole.WriteLine(mine.Lemon);\n\nclass Tea\n{\n    public int Sugar { get; set; }\n    public int Lemon { get; set; }\n}', '2\n1'),
      meaning: {
        az: 'constructor yazmadan obyekti bir sətirdə doldurduq. `new Tea { … }` elə `new Tea() { … }` deməkdir.',
        en: 'we filled in the object in one line without writing a constructor. `new Tea { … }` is the same as `new Tea() { … }`.',
      },
      Picture: FilledByName,
    },
    {
      label: same('`new Tea(1) { Sugar = 3 }`'),
      mood: 'smug',
      says: { az: 'bir dedim, üç etdim. axırıncı söz mənimdir!', en: 'i said one, i made it three. the last word is mine!' },
      example: csharp('Tea mine = new Tea(1) { Sugar = 3 };\nConsole.WriteLine(mine.Sugar);\n\nclass Tea\n{\n    public int Sugar { get; set; }\n    public Tea(int sugar)\n    {\n        Sugar = sugar;\n        Console.WriteLine($"made with {sugar}");\n    }\n}', 'made with 1\n3'),
      meaning: {
        az: 'əvvəl constructor `Sugar`-ı 1 etdi, sonra initializer onu 3 ilə əvəz etdi.',
        en: 'first the constructor made `Sugar` 1, and then the initializer replaced it with 3.',
      },
      Picture: InitializerLast,
    },
    {
      label: same('`{ get; init; }`'),
      mood: 'furious',
      says: { az: 'fikrimi dəyişdim! necə yəni gecdir?!', en: 'i changed my mind! what do you mean, too late?!' },
      example: csharp('Tea mine = new Tea { Sugar = 2 };\nmine.Sugar = 5;\n\nclass Tea\n{\n    public int Sugar { get; init; }\n}', "error CS8852: Init-only property or indexer 'Tea.Sugar' can only be assigned in an object initializer, or on 'this' or 'base' in an instance constructor or an 'init' accessor."),
      meaning: {
        az: '`{ Sugar = 2 }` alındı, çünki obyekt hələ yaranırdı. ikinci sətirdə isə artıq gecdir.',
        en: '`{ Sugar = 2 }` was fine, because the object was still being made. in the second line it is too late.',
      },
      Picture: ClosedAfterBirth,
    },
    {
      label: same('`required`'),
      mood: 'shocked',
      says: { az: 'adımı demədən uçdum, məni qapıdan qaytardılar!', en: 'i flew in without my name, and they sent me back!' },
      example: csharp('Tea mine = new Tea { Sugar = 2 };\n\nclass Tea\n{\n    public required string Name { get; init; }\n    public int Sugar { get; init; }\n}', "error CS9035: Required member 'Tea.Name' must be set in the object initializer or attribute constructor."),
      meaning: {
        az: '`Name` `required`-dır, amma verilməyib. compiler unudulanı proqram işə düşməzdən əvvəl tapdı.',
        en: '`Name` is `required`, but nobody gave it. the compiler found what was forgotten before the program even started.',
      },
      Picture: SomethingMissing,
    },
  ],
}

const plainTea = '\n\nclass Tea\n{\n    public int Sugar { get; set; } = 2;\n}'

const lifetime: Part = {
  title: { az: 'obyekt nə vaxta qədər yaşayır?', en: 'how long does an object live?' },
  paragraphs: [
    {
      az: '`new` ilə yaratdığın obyekti silmək üçün əmr yoxdur. yaddaşı garbage collector (GC), yəni “zibilyığan” təmizləyir: heç cür çatmaq olmayan obyektləri tapır və yerini boşaldır.',
      en: 'there is no command to delete an object that you made with `new`. the garbage collector (GC) cleans up the memory: it finds the objects that nobody can reach anymore and frees their space.',
    },
    {
      az: '“çatmaq olur” (reachable) o deməkdir ki, obyektə hələ istifadə olunan bir dəyişəndən, `static` üzvdən, ya da belə yolla çatılan başqa obyektdən yol var. `= null` yazmaq obyekti silmir, yalnız bir yolu kəsir.',
      en: '“reachable” means that there is a way to the object: from a variable in use, from a `static` member, or from another object that can be reached. writing `= null` does not delete an object, it only cuts one of the ways.',
    },
    {
      az: 'GC-nin nə vaxt işləyəcəyini sən seçmirsən, bunu .NET özü qərar verir. adi proqramda ona qarışmaq lazım olmur.',
      en: 'you don’t choose when the GC runs, .NET decides that. in a normal program you leave it alone.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz yalnız heç kimin tanımadığı stəkanı yığışdırır:', en: 'nərgiz only clears away a glass that nobody knows:' },
  choices: [
    {
      label: { az: 'iki addan birini kəs', en: 'cut one of two names' },
      mood: 'calm',
      says: { az: 'dəymirəm, bunun hələ sahibi var.', en: 'i’ll leave it. somebody still wants this one.' },
      example: csharp('Tea? first = new Tea();\nTea? second = first;\nfirst = null;\nConsole.WriteLine(second.Sugar);' + plainTea, '2'),
      meaning: {
        az: '`first` artıq heç nəyə baxmır, amma `second` elə həmin obyektə baxır. obyekt yaşayır.',
        en: '`first` looks at nothing now, but `second` still looks at the very same object. the object lives on.',
      },
      Picture: StillReached,
    },
    {
      label: { az: 'ikisini də kəs', en: 'cut both' },
      mood: 'happy',
      says: { az: 'sahibsizdir. nə vaxt yusam, olar!', en: 'nobody’s. i can wash it whenever i like!' },
      example: csharp('Tea? first = new Tea();\nTea? second = first;\nfirst = null;\nsecond = null;\nConsole.WriteLine(first == second);' + plainTea, 'True'),
      meaning: {
        az: 'hər ikisi `null`-dur, çaya yol qalmadı. GC onu nə vaxtsa silə bilər. dərhal silinəcəyinə isə heç kim söz vermir.',
        en: 'both are `null`, and there is no way to the tea anymore. the GC may remove it at some point. nobody promises that it happens right away.',
      },
      Picture: NobodyKnowsIt,
    },
    {
      label: { az: 'siyahıda qalıb', en: 'it is still in a list' },
      mood: 'shocked',
      says: { az: 'az qala yuyurdum! masada adı yazılıb.', en: 'i nearly washed it! it is on the list of the table.' },
      example: csharp('List<Tea> table = new List<Tea>();\nTea? mine = new Tea();\ntable.Add(mine);\nmine = null;\nConsole.WriteLine(table.Count);\nConsole.WriteLine(table[0].Sugar);' + plainTea, '1\n2'),
      meaning: {
        az: '`mine` getdi, amma siyahı obyektin ünvanını saxlayır. siyahıya çatmaq olduqca içindəki çaya da çatmaq olur.',
        en: '`mine` is gone, but the list keeps the address of the object. as long as the list can be reached, so can the tea inside it.',
      },
      Picture: ListHoldsIt,
    },
  ],
}

const tap = '\n\nclass Tap : IDisposable\n{\n    public void Pour()\n    {\n        Console.WriteLine("tea");\n    }\n    public void Dispose()\n    {\n        Console.WriteLine("closed");\n    }\n}'

const disposing: Part = {
  title: { az: '`using`: işin bitdi, bağla', en: '`using`: close it when you are done' },
  paragraphs: [
    {
      az: 'GC yaddaşı təmizləyir, amma tələsmir. açıq fayl və ya database bağlantısı isə onu gözləməməlidir: işin bitən kimi bağlanmalıdır. belə class-larda `Dispose()` method-u olur, onu işlədəndə obyekt tutduğu şeyi buraxır.',
      en: 'the GC cleans up memory, but it takes its time. an open file or a database connection should not wait for it: it has to be closed as soon as you are done. such classes have a method called `Dispose()`, and when it runs, the object lets go of what it was holding.',
    },
    {
      az: '`using (…) { … }` blokdan çıxanda `Dispose()`-u özü çağırır, içəridə çıxan exception-u kənardakı `catch` tutanda da. `: IDisposable` class-ın “məndə `Dispose()` var” deyə söz verməsidir, belə sözləri abstraction dərsində açacağıq.',
      en: '`using (…) { … }` calls `Dispose()` by itself when the block ends, also when there is an exception inside and a `catch` outside catches it. `: IDisposable` is the promise of the class: “i have a `Dispose()`”. promises like that come in the lesson “abstraction”.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samonun kranı açıqdır. kim bağlayacaq?', en: 'samo’s tap is open. who will close it?' },
  choices: [
    {
      label: same('`using { }`'),
      mood: 'happy',
      says: { az: 'süzdüm, bağladım, rahatladım.', en: 'poured, closed, relaxed.' },
      example: csharp('using (Tap tap = new Tap())\n{\n    tap.Pour();\n}\nConsole.WriteLine("next guest");' + tap, 'tea\nclosed\nnext guest'),
      meaning: {
        az: '`Dispose()` heç yerdə çağırılmayıb, amma blokun `}`-ında işlədi və `closed` yazıldı.',
        en: 'nobody wrote a call to `Dispose()`, but it ran at the `}` of the block and printed `closed`.',
      },
      Picture: ClosedAtTheBrace,
    },
    {
      label: { az: '`using`-siz', en: 'without `using`' },
      mood: 'crying',
      says: { az: 'damır… damır… hələ də damır…', en: 'drip… drip… still dripping…' },
      example: csharp('Tap tap = new Tap();\ntap.Pour();\nConsole.WriteLine("next guest");' + tap, 'tea\nnext guest'),
      meaning: {
        az: '`closed` heç yazılmadı. `Dispose()`-u nə sən çağırdın, nə də kimsə sənin yerinə. GC də onu çağırmır.',
        en: '`closed` was never printed. you did not call `Dispose()`, and nobody did it for you. the GC does not call it either.',
      },
      Picture: NeverClosed,
    },
    {
      label: { az: 'içəridə exception', en: 'an exception inside' },
      mood: 'shocked',
      says: { az: 'stəkan yoxdur! amma kranı bağladım!', en: 'no cups! but i did close the tap!' },
      example: csharp('try\n{\n    using (Tap tap = new Tap())\n    {\n        throw new Exception("no cups");\n    }\n}\ncatch (Exception problem)\n{\n    Console.WriteLine(problem.Message);\n}\n\nclass Tap : IDisposable\n{\n    public void Dispose()\n    {\n        Console.WriteLine("closed");\n    }\n}', 'closed\nno cups'),
      meaning: {
        az: 'exception bloku yarıda kəsdi. `using` əvvəlcə `Dispose()`-u çağırdı, `catch` ondan sonra işlədi.',
        en: 'the exception broke the block off halfway. `using` called `Dispose()` first, and `catch` ran after that.',
      },
      Picture: ClosedAnyway,
    },
    {
      label: same('`using Tap tap = …;`'),
      mood: 'sleepy',
      says: { az: 'mötərizə yoxdur? axıra qədər açıq saxlayıram.', en: 'no braces? then i keep it open until the end.' },
      example: csharp('using Tap tap = new Tap();\ntap.Pour();\nConsole.WriteLine("next guest");' + tap, 'tea\nnext guest\nclosed'),
      meaning: {
        az: 'qısa yazılışdır: `Dispose()` dəyişənin yaşadığı blokun sonunda çağırılır. burada bu, proqramın sonudur, ona görə `closed` axırda yazıldı.',
        en: 'this is the short form: `Dispose()` is called at the end of the block where the variable lives. here that is the end of the program, so `closed` came last.',
      },
      Picture: ClosedAtTheEnd,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'free-chairs', idea: 'constructor',
    example: csharp('Room big = new Room(4);\nRoom small = new Room(1);\nConsole.WriteLine(big.Chairs);\nConsole.WriteLine(small.Chairs);\n\nclass Room\n{\n    public int Chairs { get; }\n    public Room(int tables)\n    {\n        Chairs = tables * 4;\n    }\n}', '16\n4'),
    explanation: {
      az: 'constructor hər `new` üçün ayrıca işləyir: `4 * 4`, sonra `1 * 4`.',
      en: 'the constructor runs once for every `new`: `4 * 4`, then `1 * 4`.',
    },
  },
  {
    kind: 'choice', id: 'only-one-way', idea: 'default',
    question: { az: '`Room` class-ında yeganə constructor budur. hansı sətir işləyir?', en: 'this is the only constructor of the class `Room`. which line works?' },
    example: { language: 'csharp', code: 'public Room(int tables)\n{\n    Chairs = tables * 4;\n}' },
    options: [same('`Room room = new Room(3);`'), same('`Room room = new Room();`'), same('`Room room = Room(3);`'), same('`Room room = new Room;`')],
    explanation: {
      az: 'öz constructor-un varsa, compiler boşunu daha əlavə etmir, `tables` mütləq verilməlidir. `new` də, mötərizə də lazımdır.',
      en: 'when you have a constructor of your own, the compiler no longer adds an empty one, so you must give `tables`. you need both `new` and the parentheses.',
    },
  },
  {
    kind: 'output', id: 'chain', idea: 'chaining',
    example: csharp('Cake cake = new Cake();\nConsole.WriteLine(cake.Pieces);\n\nclass Cake\n{\n    public int Pieces { get; set; }\n    public Cake() : this(6)\n    {\n        Pieces += 1;\n    }\n    public Cake(int pieces)\n    {\n        Pieces = pieces;\n    }\n}', '7'),
    explanation: {
      az: '`this(6)` əvvəl işləyir və `Pieces` 6 olur. sonra parametrsiz constructor-un öz bloku 1 əlavə edir.',
      en: '`this(6)` runs first and makes `Pieces` 6. then the block of the constructor without parameters adds 1.',
    },
  },
  {
    kind: 'output', id: 'initializer-order', idea: 'initializer',
    example: csharp('Bag bag = new Bag { Lemons = 5 };\nConsole.WriteLine(bag.Lemons);\n\nclass Bag\n{\n    public int Lemons { get; set; }\n    public Bag()\n    {\n        Lemons = 2;\n        Console.WriteLine(Lemons);\n    }\n}', '2\n5'),
    explanation: {
      az: 'əvvəl constructor işləyir və 2 yazır. `{ Lemons = 5 }` ondan sonra gəlir.',
      en: 'the constructor runs first and prints 2. `{ Lemons = 5 }` comes after it.',
    },
  },
  {
    kind: 'choice', id: 'init-required', idea: 'initializer',
    question: { az: '`public required int Number { get; init; }` nə tələb edir?', en: 'what does `public required int Number { get; init; }` ask for?' },
    options: [
      { az: 'obyekt yarananda dəyər ver, sonra onu dəyişmə', en: 'give a value when you make the object, don’t change it later' },
      { az: 'obyekt yarananda dəyər ver, sonra istədiyin vaxt dəyiş', en: 'give a value when you make the object, change it whenever you like' },
      { az: 'dəyəri obyekt yaranandan sonra, ayrıca sətirdə ver', en: 'give the value after the object is made, in a line of its own' },
      { az: 'dəyər vermə, onu compiler özü seçəcək', en: 'don’t give a value, the compiler will choose one' },
    ],
    explanation: {
      az: '`required` doldurmağı məcbur edir, `init` isə yalnız obyekt yarananda yazmağa icazə verir.',
      en: '`required` makes you fill it in, and `init` only allows writing while the object is being made.',
    },
  },
  {
    kind: 'choice', id: 'lost-cup', idea: 'lifetime',
    question: { az: 'proqram axırıncı sətrə çatanda GC hansı fincanı artıq silə bilər?', en: 'when the program reaches the last line, which cup may the GC already remove?' },
    example: { language: 'csharp', code: 'Cup? a = new Cup(1);\nCup? b = new Cup(2);\nCup? c = b;\na = b;\nb = null;\nConsole.WriteLine(a.Size + c.Size);' },
    options: [
      { az: 'yalnız 1-ci fincanı, ona yol qalmayıb', en: 'only cup 1, there is no way to it anymore' },
      { az: 'yalnız 2-ci fincanı, çünki `b` `null`-dur', en: 'only cup 2, because `b` is `null`' },
      { az: 'ikisini də, çünki hər ikisi köhnədir', en: 'both, because both are old' },
      { az: 'heç birini, çünki `delete` yazılmayıb', en: 'neither, because there is no `delete`' },
    ],
    explanation: {
      az: '`a = b`-dən sonra 1-ci fincana baxan yoxdur. 2-ciyə isə həm `a`, həm `c` baxır və axırıncı sətir onları işlədir, `b`-nin `null` olması onu itirmir.',
      en: 'after `a = b` nobody looks at cup 1. but both `a` and `c` look at cup 2, and the last line still uses them, so it is not lost when `b` becomes `null`.',
    },
  },
  {
    kind: 'output', id: 'using-door', idea: 'using',
    example: csharp('using (Door door = new Door())\n{\n    Console.WriteLine("in");\n}\nConsole.WriteLine("out");\n\nclass Door : IDisposable\n{\n    public Door()\n    {\n        Console.WriteLine("open");\n    }\n    public void Dispose()\n    {\n        Console.WriteLine("shut");\n    }\n}', 'open\nin\nshut\nout'),
    explanation: {
      az: '`new` constructor-u işlədir: `open`. sonra blok, blokun sonunda `Dispose()`, ondan sonra qalan kod.',
      en: '`new` runs the constructor: `open`. then comes the block, then `Dispose()` at its end, and then the rest of the code.',
    },
  },
  {
    kind: 'choice', id: 'null-is-not-delete', idea: 'lifetime',
    question: { az: '`cup = null;` nə edir?', en: 'what does `cup = null;` do?' },
    options: [
      { az: 'dəyişəni obyektdən ayırır, obyektin özünə toxunmur', en: 'it cuts the variable off, and does not touch the object' },
      { az: 'obyekti elə həmin sətirdə yaddaşdan silir', en: 'it removes the object from memory in that very line' },
      { az: 'obyektin bütün property-lərini 0 edir', en: 'it sets all the properties of the object to 0' },
      { az: 'obyektin `Dispose()` method-unu çağırır', en: 'it calls the `Dispose()` method of the object' },
    ],
    explanation: {
      az: 'obyektə başqa yol varsa, o, yaşayır. yol qalmayıbsa, GC onu özü istədiyi vaxt silir.',
      en: 'if there is another way to the object, it lives on. if there is none, the GC removes it when it sees fit.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-constructor', idea: 'constructor',
    question: { az: 'constructor nədir və adi method-dan nə ilə fərqlənir?', en: 'what is a constructor, and how is it different from a normal method?' },
    options: [
      { az: 'obyekt yarananda işləyir, adı class-ın adıdır, qayıdan tipi yazılmır', en: 'it runs when an object is made, is named like the class, and has no return type' },
      { az: 'obyekt silinəndə işləyir, adı class-ın adıdır, qayıdan tipi `void`-dir', en: 'it runs when an object is removed, is named like the class, and returns `void`' },
      { az: 'proqram başlayanda bir dəfə işləyir, adı `Main`-dir, obyekti yoxdur', en: 'it runs once when the program starts, is named `Main`, and has no object' },
    ],
    explanation: {
      az: 'onun işi obyekti ilk andan düzgün vəziyyətə gətirməkdir.',
      en: 'its job is to put the object into a correct state from its first moment.',
    },
  },
  {
    kind: 'choice', id: 'k-default', idea: 'default',
    question: { az: 'işləyən kodda class-a parametrli constructor əlavə etdin, köhnə `new Cup()` sətirləri səhv verdi. niyə?', en: 'you added a constructor with a parameter to a class, and the old lines with `new Cup()` broke. why?' },
    options: [
      { az: 'öz constructor-un olanda compiler boşunu daha əlavə etmir', en: 'the compiler no longer adds the empty one when you have your own' },
      { az: 'bir class-da ən çoxu bir obyekt yaratmaq olar, ikincisi səhvdir', en: 'a class can make one object at most, and a second one is an error' },
      { az: 'parametrli constructor obyektləri `static` edir, `new` işləmir', en: 'a constructor with a parameter makes the objects `static`, so `new` fails' },
    ],
    explanation: {
      az: 'həll iki cürdür: ya köhnə yerlərdə argument ver, ya da parametrsiz constructor-u özün yaz.',
      en: 'there are two ways out: give the argument in the old places, or write the constructor without parameters yourself.',
    },
  },
  {
    kind: 'choice', id: 'k-this-call', idea: 'chaining',
    question: { az: '`public Order(string guest) : this(guest, 1)` yazılışının xeyri nədir?', en: 'what is `public Order(string guest) : this(guest, 1)` good for?' },
    options: [
      { az: 'doldurma kodu bir constructor-da qalır, qısası ona dəyər ötürür', en: 'the filling-in stays in one constructor, and the short one passes values to it' },
      { az: 'iki obyekt yaranır, biri qısa, biri uzun constructor-la', en: 'it makes two objects, one with the short and one with the long constructor' },
      { az: 'constructor-u ikinci dəfə, `new`-suz çağırmaq mümkün olur', en: 'it lets you call the constructor a second time without `new`' },
    ],
    explanation: {
      az: 'eyni sətirləri iki yerdə yazmırsan, ona görə birində nəsə unutmaq da olmur.',
      en: 'you don’t write the same lines in two places, so you can’t forget one of them in one place.',
    },
  },
  {
    kind: 'choice', id: 'k-gc-dispose', idea: 'using',
    question: { az: 'GC varsa, `using` nəyə lazımdır?', en: 'if there is a GC, what do we need `using` for?' },
    options: [
      { az: 'fayl kimi şeyləri vaxtında bağlamaq üçün, GC yalnız yaddaşla məşğuldur', en: 'to close things like files in time, the GC only takes care of memory' },
      { az: 'yaddaşı təmizləmək üçün, GC yalnız faylları bağlamaqla məşğuldur', en: 'to clean up memory, the GC only takes care of closing files' },
      { az: 'GC-ni həmin sətirdə işə salmaq üçün, özü heç vaxt başlamır', en: 'to start the GC in that line, it never starts by itself' },
    ],
    explanation: {
      az: '`using` blokun sonunda `Dispose()`-u çağırır, exception çıxıb tutulanda da.',
      en: '`using` calls `Dispose()` at the end of the block, also after an exception that gets caught.',
    },
  },
]

const oneName = (constructor: string) =>
  `Order first = new Order("dolma");\nConsole.WriteLine($"[{first.Guest}]");\n\nclass Order\n{\n    public string Guest { get; }\n    public ${constructor}\n}`

export const lesson: Lesson = {
  mainIdea: {
    az: 'constructor obyekti ilk andan hazır edir, sonda isə ona yol qalmayanda garbage collector yaddaşı boşaldır.',
    en: 'a constructor makes an object ready from its first moment, and when nobody can reach it anymore, the garbage collector frees the memory.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'lale', right: 'xezri' },
    Props: EmptyOrderProps,
    shots: [
      { seconds: 1.8, speaker: 'noxud', text: { az: 'telefonla sifariş aldım. budur!', en: 'i took an order on the phone. here!' }, moods: { noxud: 'smug' } },
      { seconds: 1.7, speaker: 'lale', text: { az: 'bu ki boşdur. kimin sifarişidir?', en: 'but it’s empty. whose order is it?' }, moods: { lale: 'shocked', noxud: 'smug' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'soruşdum. “mənəm” dedi.', en: 'i asked. they said “it’s me”.' }, moods: { noxud: 'happy', lale: 'shocked' } },
      { seconds: 1.6, speaker: 'xezri', text: { az: 'düzdür, mənəm! hanı çayım?', en: 'that’s right, it’s me! where’s my tea?' }, moods: { xezri: 'happy', lale: 'furious' } },
      { seconds: 2, speaker: 'lale', text: { az: 'bundan sonra adsız sifariş yaranmır!', en: 'from now on: no name, no order!' }, moods: { lale: 'furious', noxud: 'shocked', xezri: 'shocked' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'yaxşı. sənin adını yazdım.', en: 'fine. i wrote your name.' }, moods: { noxud: 'smug', lale: 'crying', xezri: 'happy' } },
    ],
  },
  parts: [constructor, defaultConstructor, chaining, initializers, lifetime, disposing],
  mistakes: [
    {
      title: { az: 'constructor-un qabağına `void` yazmaq', en: 'writing `void` in front of a constructor' },
      wrong: csharp('Cup mine = new Cup(3);\nConsole.WriteLine(mine.Size);\n\nclass Cup\n{\n    public int Size { get; set; }\n    public void Cup(int size)\n    {\n        Size = size;\n    }\n}', "error CS0542: 'Cup': member names cannot be the same as their enclosing type"),
      right: csharp('Cup mine = new Cup(3);\nConsole.WriteLine(mine.Size);\n\nclass Cup\n{\n    public int Size { get; set; }\n    public Cup(int size)\n    {\n        Size = size;\n    }\n}', '3'),
      why: {
        az: '`void` yazan kimi C# onu adi method sayır, method isə class-la eyni adda ola bilməz. constructor-un qayıdan tipi heç yazılmır.',
        en: 'with `void`, C# takes it for a normal method, and a method can’t have the same name as its class. a constructor has no return type at all.',
      },
    },
    {
      title: { az: 'bərabərliyi tərsinə yazmaq', en: 'assigning the wrong way round' },
      wrong: csharp(oneName('Order(string guest)\n    {\n        guest = Guest;\n    }'), '[]'),
      right: csharp(oneName('Order(string guest)\n    {\n        Guest = guest;\n    }'), '[dolma]'),
      why: {
        az: '`=` sağdakını sola yazır. `guest = Guest` boş property-ni parametrə köçürür, obyekt isə boş qalır. xəta çıxmır, yalnız xəbərdarlıq.',
        en: '`=` writes the right side into the left. `guest = Guest` copies the empty property into the parameter, and the object stays empty. you only get warnings, no error.',
      },
    },
    {
      title: { az: 'constructor-da initializer-in dəyərini gözləmək', en: 'expecting the initializer’s value inside the constructor' },
      wrong: csharp('Tea mine = new Tea { Sugar = 3 };\nConsole.WriteLine(mine.Price);\n\nclass Tea\n{\n    public int Sugar { get; set; }\n    public int Price { get; }\n    public Tea()\n    {\n        Price = Sugar + 2;\n    }\n}', '2'),
      right: csharp('Tea mine = new Tea { Sugar = 3 };\nConsole.WriteLine(mine.Price);\n\nclass Tea\n{\n    public int Sugar { get; set; }\n    public int Price => Sugar + 2;\n}', '5'),
      why: {
        az: 'constructor işləyəndə `{ Sugar = 3 }` hələ gəlməmişdi, `Sugar` 0 idi. dəyər hesablama üçün lazımdırsa, onu constructor-un parametri et, ya da `=>` ilə hər dəfə hesabla.',
        en: 'when the constructor ran, `{ Sugar = 3 }` had not happened yet, so `Sugar` was 0. if you need the value for a calculation, make it a parameter of the constructor, or work it out every time with `=>`.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'constructor `new` ilə işləyir, adı class-ın adıdır, `void` yazılmır', en: 'a constructor runs with `new`, is named like the class, and has no `void`' },
      { az: 'öz constructor-unu yazanda pulsuz boş constructor yoxa çıxır', en: 'write a constructor of your own, and the free empty one is gone' },
      { az: '`: this(...)` əvvəl o biri constructor-u işlədir', en: '`: this(...)` runs the other constructor first' },
      { az: '`new Tea { Sugar = 2 }`: əvvəl constructor, sonra `{ }`', en: '`new Tea { Sugar = 2 }`: the constructor first, then the `{ }`' },
      { az: '`init` yalnız obyekt yarananda yazılır, `required` mütləq doldurulur', en: '`init` can only be written at the start, `required` must be filled in' },
      { az: 'obyektə yol qalmayanda GC onu özü istədiyi vaxt silir, `= null` silmək deyil', en: 'when nobody can reach an object, the GC removes it when it sees fit. `= null` does not delete' },
      { az: 'fayl kimi şeyləri `using` ilə aç, sonda `Dispose()` özü işləyir', en: 'open things like files with `using`, and `Dispose()` runs by itself at the end' },
    ],
  },
  game: {
    kind: 'bug',
    task: { az: 'proqram 8 yazmalıdır, 6 yazır. səhv hansı sətirdədir?', en: 'the program should print 8, but prints 6. which line has the bug?' },
    example: csharp('Cake cake = new Cake("plum", 8);\nConsole.WriteLine(cake.Pieces);\nclass Cake\n{\n    public string Name { get; }\n    public int Pieces { get; }\n    public Cake(string name) : this(name, 6)\n    {\n    }\n    public Cake(string name, int pieces)\n    {\n        Name = name;\n        Pieces = 6;\n    }\n}', '6'),
    bugLine: 13,
    explanation: {
      az: 'iki argument var, deməli uzun constructor işləyir. o isə `pieces` parametrinə baxmadan həmişə 6 yazır. 7-ci sətirdəki 6 düzdür: o, yalnız say deyilməyəndə lazımdır.',
      en: 'there are two arguments, so the long constructor runs. but it ignores the parameter `pieces` and always writes 6. the 6 in line 7 is fine: it is only for when nobody gives a number.',
    },
    fixed: csharp('Cake cake = new Cake("plum", 8);\nConsole.WriteLine(cake.Pieces);\n\nclass Cake\n{\n    public string Name { get; }\n    public int Pieces { get; }\n    public Cake(string name) : this(name, 6)\n    {\n    }\n    public Cake(string name, int pieces)\n    {\n        Name = name;\n        Pieces = pieces;\n    }\n}', '8'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: constructors', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/constructors' },
    { title: 'Microsoft Learn: object and collection initializers', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/object-and-collection-initializers' },
    { title: 'Microsoft Learn: fundamentals of garbage collection', url: 'https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/fundamentals' },
    { title: 'Microsoft Learn: the using statement', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/using' },
  ],
}
