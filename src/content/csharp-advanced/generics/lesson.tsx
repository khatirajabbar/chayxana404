import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  AnythingGoes, BiggerNumber, BiggerWord, BoxOfNumber, BoxOfText, BoxProps, CastBack, GuestsAtTables, LeftHand, NoRule,
  NumberedBag, RightHand, TeaNotComparable, TwoBoxes, TwoKinds, TypeWritten, WithNumbers, WrongCast, WrongThing, WrongTypes,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const box = '\n\nclass Box<T>\n{\n    public T Item;\n    public Box(T item)\n    {\n        Item = item;\n    }\n}'

const oneBox: Part = {
  title: { az: 'bir qutu, istənilən tip', en: 'one box, any type' },
  paragraphs: [
    {
      az: 'ədəd saxlayan qutu üçün bir class, mətn saxlayan qutu üçün başqa bir class yazsan, fərq bircə sözdə olacaq: tipdə. qalan hər şey köçürülüb. birində səhv tapsan, gərək o birini də düzəldəsən.',
      en: 'if you write one class for a box with a number and another class for a box with a text, they differ in a single word: the type. everything else is copied. find a mistake in one, and you have to fix the other one too.',
    },
    {
      az: 'generic class həmin sözün yerini açıq saxlayır: `class Box<T>`. `T` tip parametridir (type parameter), yəni hələ seçilməmiş tipin adı. `new Box<int>(5)` yazanda hər `T`-nin yerini `int` tutur, `new Box<string>("jam")` yazanda isə `string`.',
      en: 'a generic class leaves that word open: `class Box<T>`. `T` is a type parameter, the name of a type that nobody has chosen yet. in `new Box<int>(5)` every `T` becomes `int`, and in `new Box<string>("jam")` it becomes `string`.',
    },
    {
      az: 'class-ın içindəki `Box(T item)` constructor-dur: `new` yazanda işləyir, burada da `Item`-a ilk dəyərini verir.',
      en: 'the `Box(T item)` inside the class is a constructor: it runs when you write `new`, and here it gives `Item` its first value.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud qutu düzəldir. necə?', en: 'noxud is making boxes. how?' },
  choices: [
    {
      label: { az: 'hər tipə bir class', en: 'one class per type' },
      mood: 'sleepy',
      says: { az: 'iki qutu hazırdır. qalıb otuz səkkizi…', en: 'two boxes done. thirty-eight to go…' },
      example: csharp('var a = new IntBox(5);\nvar b = new TextBox("jam");\nConsole.WriteLine(a.Item);\nConsole.WriteLine(b.Item);\n\nclass IntBox\n{\n    public int Item;\n    public IntBox(int i) { Item = i; }\n}\nclass TextBox\n{\n    public string Item;\n    public TextBox(string i) { Item = i; }\n}', '5\njam'),
      meaning: {
        az: 'işləyir, amma iki class-ın fərqi ancaq `int` və `string` sözləridir. sabah `bool` lazım olsa, üçüncüsünü yazmalısan.',
        en: 'it works, but the two classes only differ in the words `int` and `string`. if you need a `bool` tomorrow, you write a third one.',
      },
      Picture: TwoBoxes,
    },
    {
      label: same('`Box<int>`'),
      mood: 'happy',
      says: { az: 'etiketə “ədəd” yazdım. bitdi!', en: 'i wrote “number” on the label. done!' },
      example: csharp('var box = new Box<int>(5);\nConsole.WriteLine(box.Item + 1);' + box, '6'),
      meaning: {
        az: '`T` burada `int`-dir, deməli `Item` da əsl `int`-dir və onunla hesab aparmaq olur.',
        en: 'here `T` is `int`, so `Item` is a real `int`, and you can calculate with it.',
      },
      Picture: BoxOfNumber,
    },
    {
      label: same('`Box<string>`'),
      mood: 'smug',
      says: { az: 'eyni qutu, başqa etiket. mən dahiyəm!', en: 'same box, other label. i am a genius!' },
      example: csharp('var box = new Box<string>("jam");\nConsole.WriteLine(box.Item.ToUpper());' + box, 'JAM'),
      meaning: {
        az: 'class-ın bir hərfi də dəyişmədi. indi `Item` `string`-dir, ona görə `ToUpper()` də var.',
        en: 'not one letter of the class has changed. now `Item` is a `string`, so it has `ToUpper()`.',
      },
      Picture: BoxOfText,
    },
    {
      label: { az: '`Box<int>`-ə mürəbbə', en: 'jam into a `Box<int>`' },
      mood: 'furious',
      says: { az: 'ədəd qutusuna mürəbbə tökdülər! yapışdım!', en: 'who put jam in the number box? i am stuck!' },
      example: csharp('var box = new Box<int>("jam");\nConsole.WriteLine(box.Item);' + box, "error CS1503: Argument 1: cannot convert from 'string' to 'int'"),
      meaning: {
        az: '`T` “nə gəldi” demək deyil. `Box<int>` yazdınsa, compiler hər yerdə `int` gözləyir və səhvi proqram işə düşməmiş göstərir.',
        en: '`T` does not mean “anything goes”. once you write `Box<int>`, the compiler expects an `int` everywhere and shows the mistake before the program starts.',
      },
      Picture: WrongThing,
    },
  ],
}

const pick = '\n\nT Pick<T>(bool left, T a, T b)\n{\n    if (left) { return a; }\n    return b;\n}'

const genericMethod: Part = {
  title: { az: 'generic method: tipi özü tapır', en: 'a generic method finds the type itself' },
  paragraphs: [
    {
      az: '`T` təkcə class-ın yox, method-un da ola bilər. onda `<T>` method-un adından sonra yazılır: `T Pick<T>(bool left, T a, T b)`. oxuyuruq: `Pick` bir `bool` və iki `T` alır, bir `T` qaytarır.',
      en: 'a single method can have a `T` too. then the `<T>` stands after the name of the method: `T Pick<T>(bool left, T a, T b)`. read it like this: `Pick` takes a `bool` and two `T`s, and gives back one `T`.',
    },
    {
      az: 'çağıranda `<int>` yazmaq çox vaxt lazım gəlmir: compiler argumentlərə baxıb `T`-ni özü tapır. buna type inference deyilir. tapa bilməsə, xəta verir.',
      en: 'when you call it, you mostly don’t need to write `<int>`: the compiler looks at the arguments and works out `T` by itself. this is called type inference. if it can’t work it out, you get an error.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri iki əlini arxasında gizlədib. seç!', en: 'xəzri is hiding both hands. choose one!' },
  choices: [
    {
      label: same('`Pick(true, "tea", "jam")`'),
      mood: 'happy',
      says: { az: 'sol əl! çay çıxdı. içmişdim onu…', en: 'left hand! it’s tea. well, it was tea…' },
      example: csharp('Console.WriteLine(Pick(true, "tea", "jam"));' + pick, 'tea'),
      meaning: {
        az: 'iki argument da `string`-dir, deməli bu çağırışda `T`-nin yerini `string` tutdu. qaytarılan dəyər də `string`-dir.',
        en: 'both arguments are `string`s, so in this call `T` became `string`. what comes back is a `string` too.',
      },
      Picture: LeftHand,
    },
    {
      label: same('`Pick(false, 3, 8)`'),
      mood: 'smug',
      says: { az: 'sağ əldə səkkiz qənd var idi. halal olsun!', en: 'eight sugars in the right hand. well done!' },
      example: csharp('int sugar = Pick(false, 3, 8);\nConsole.WriteLine(sugar + 1);' + pick, '9'),
      meaning: {
        az: 'eyni method, bu dəfə `T` `int`-dir. cavabı düz `int` dəyişəninə yazdıq, heç nəyi çevirmədik.',
        en: 'the same method, and this time `T` is `int`. the answer went straight into an `int` variable, without converting anything.',
      },
      Picture: RightHand,
    },
    {
      label: same('`Pick(true, "tea", 5)`'),
      mood: 'shocked',
      says: { az: 'bir əldə çay, bir əldə beş?! özüm çaşdım!', en: 'tea in one hand, five in the other?! even i am lost!' },
      example: csharp('Console.WriteLine(Pick(true, "tea", 5));' + pick, "error CS0411: The type arguments for method 'Pick<T>(bool, T, T)' cannot be inferred from the usage. Try specifying the type arguments explicitly."),
      meaning: {
        az: '`T` bir çağırışda bir tipdir. burada isə biri `string`, o biri `int` istəyir. compiler ortaq cavab tapmadı.',
        en: 'in one call `T` is one type. here one argument wants `string` and the other `int`. the compiler found no answer that suits both.',
      },
      Picture: WrongTypes,
    },
    {
      label: same('`Pick<double>(true, 3, 8)`'),
      mood: 'calm',
      says: { az: 'tipi sən dedin, mən də ona görə tutdum.', en: 'you named the type, so that’s how i hold it.' },
      example: csharp('Console.WriteLine(Pick<double>(true, 3, 8) / 2);\nConsole.WriteLine(Pick(true, 3, 8) / 2);' + pick, '1.5\n1'),
      meaning: {
        az: '`T`-ni özün yazsan, compiler axtarmır. birincidə 3 `double` kimi qayıtdı və yarısı 1.5 oldu, ikincidə isə `int` qaldı.',
        en: 'if you write the `T` yourself, the compiler does not search. in the first line 3 came back as a `double`, and half of it is 1.5. in the second line it stayed an `int`.',
      },
      Picture: TypeWritten,
    },
  ],
}

const listInside: Part = {
  title: { az: '`List<T>`-ni sən çoxdan tanıyırsan', en: 'you have known `List<T>` for a while' },
  paragraphs: [
    {
      az: '`List<T>` .NET-də hazır yazılmış generic class-dır. içində `Add(T item)` kimi method-lar var. `List<int>` yazanda hamısı `int`-lə, `List<string>` yazanda hamısı `string`-lə işləyir. siyahının özü “collection-lar və list-lər” dərsindədir.',
      en: '`List<T>` is a generic class that comes with .NET. inside it are methods like `Add(T item)`. with `List<int>` all of them work with `int`, with `List<string>` all of them work with `string`. the list itself belongs to the lesson “collections and lists”.',
    },
    {
      az: 'tip parametri bir neçə dənə də ola bilər: `Dictionary<TKey, TValue>` ikisini istəyir, açarın və dəyərin tipini. bir neçə olanda adları `T` ilə başlayır ki, tip olduqları görünsün.',
      en: 'there can be more than one type parameter: `Dictionary<TKey, TValue>` wants two, the type of the key and the type of the value. when there are several, their names start with a `T`, so you can see that they are types.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma `< >`-in içinə baxır. orada nə var?', en: 'dolma looks inside the `< >`. what is there?' },
  choices: [
    {
      label: same('`List<int>`'),
      mood: 'calm',
      says: { az: 'ədədlər.', en: 'numbers.' },
      example: csharp('var teas = new List<int>();\nteas.Add(4);\nint first = teas[0];\nConsole.WriteLine(first * 2);', '8'),
      meaning: {
        az: '`Add` burada yalnız `int` alır, `teas[0]` da `int` verir. ona görə nəticəni birbaşa vurmaq olur.',
        en: 'here `Add` only takes an `int`, and `teas[0]` gives an `int`. that is why you can multiply it right away.',
      },
      Picture: WithNumbers,
    },
    {
      label: { az: 'iki tip parametri', en: 'two type parameters' },
      mood: 'happy',
      says: { az: 'cütlük.', en: 'couple.' },
      example: csharp('var order = new Pair<string, int>("tea", 3);\nConsole.WriteLine(order.Left);\nConsole.WriteLine(order.Right + 1);\n\nclass Pair<TLeft, TRight>\n{\n    public TLeft Left;\n    public TRight Right;\n    public Pair(TLeft left, TRight right)\n    {\n        Left = left;\n        Right = right;\n    }\n}', 'tea\n4'),
      meaning: {
        az: 'öz class-ımıza da iki tip parametri verdik. `TLeft` `string`, `TRight` `int` oldu. eyni tip olmaları da mümkündür.',
        en: 'we gave our own class two type parameters. `TLeft` became `string` and `TRight` became `int`. they may be the same type as well.',
      },
      Picture: TwoKinds,
    },
    {
      label: same('`List<List<string>>`'),
      mood: 'sleepy',
      says: { az: 'masalar.', en: 'tables.' },
      example: csharp('var tables = new List<List<string>>();\ntables.Add(new List<string> { "samo" });\ntables.Add(new List<string> { "lale", "noxud" });\nConsole.WriteLine(tables.Count);\nConsole.WriteLine(tables[1][0]);', '2\nlale'),
      meaning: {
        az: '`T`-nin yerinə başqa bir generic tip də qoymaq olar. burada hər masa qonaqların siyahısıdır: `tables[1]` ikinci masa, `[0]` oradakı birinci qonaq.',
        en: 'another generic type can stand in for `T`. here every table is a list of guests: `tables[1]` is the second table, and `[0]` is the first guest there.',
      },
      Picture: GuestsAtTables,
    },
  ],
}

const whyNotObject: Part = {
  title: { az: 'bəs niyə `object` yox?', en: 'so why not `object`?' },
  paragraphs: [
    {
      az: 'C#-da hər dəyəri `object` kimi saxlamaq olar. onda bir `List<object>` hər şeyi götürər, generics nəyə lazımdır? problem çıxaranda başlayır: compiler artıq içindəkinin nə olduğunu bilmir.',
      en: 'in C# every value can be kept as an `object`. then a single `List<object>` would take everything, so why generics? the trouble starts when you take things out: the compiler no longer knows what is inside.',
    },
    {
      az: 'dəyərin öz tipini cast ilə özün deməlisən: `(int)bag[0]`. səhv desən, bunu compiler yox, işləyən proqram göstərir: `InvalidCastException`. generics isə tipi əvvəldən yazdırır, həm cast lazım olmur, həm də səhv vaxtında görünür.',
      en: 'you have to name its real type yourself with a cast: `(int)bag[0]`. if you are wrong, it is not the compiler that tells you but the running program: `InvalidCastException`. generics make you write the type at the start, so there is no cast, and mistakes show up in time.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran qaranlıq kisəyə əlini salır. içində nə var?', en: 'kamran reaches into a dark bag. what is in there?' },
  choices: [
    {
      label: same('`bag[0] + 1`'),
      mood: 'shocked',
      says: { az: 'bərk bir şeydir. ədəddir, yoxsa daş?', en: 'something hard. a number, or a stone?' },
      example: csharp('var bag = new List<object> { 5, "tea" };\nConsole.WriteLine(bag[0] + 1);', "error CS0019: Operator '+' cannot be applied to operands of type 'object' and 'int'"),
      meaning: {
        az: 'sən bilirsən ki, orada 5 var. compiler isə yalnız `object` görür, `object`-in üstünə 1 gəlmək olmur.',
        en: 'you know that there is a 5 in it. the compiler only sees an `object`, and you can’t add 1 to an `object`.',
      },
      Picture: AnythingGoes,
    },
    {
      label: same('`(int)bag[0] + 1`'),
      mood: 'smug',
      says: { az: 'detektiv hissim deyir: ədəddir. düz tapdım!', en: 'my detective nose says: a number. correct!' },
      example: csharp('var bag = new List<object> { 5, "tea" };\nConsole.WriteLine((int)bag[0] + 1);', '6'),
      meaning: {
        az: 'cast ilə compiler-ə söz verdik: “orada `int` var”. söz düz çıxdı, proqram işlədi.',
        en: 'with the cast we made the compiler a promise: “there is an `int` in there”. the promise was true, so the program worked.',
      },
      Picture: CastBack,
    },
    {
      label: same('`(int)bag[1] + 1`'),
      mood: 'crying',
      says: { az: 'bu da ədəd… vay, isti çaydır!', en: 'this one is a number too… ouch, hot tea!' },
      example: csharp('var bag = new List<object> { 5, "tea" };\nConsole.WriteLine((int)bag[1] + 1);', "Unhandled exception. System.InvalidCastException: Unable to cast object of type 'System.String' to type 'System.Int32'."),
      meaning: {
        az: 'compiler sözümüzə inandı və susdu. səhv yalnız proqram işləyəndə üzə çıxdı, bəlkə də müştərinin qabağında.',
        en: 'the compiler believed us and said nothing. the mistake only came out while the program was running, maybe in front of a customer.',
      },
      Picture: WrongCast,
    },
    {
      label: same('`List<int>`'),
      mood: 'calm',
      says: { az: 'kisənin üstündə yazılıb. sirr qalmadı. heyf!', en: 'it says so on the bag. no mystery left. pity!' },
      example: csharp('var bag = new List<int> { 5, 7 };\nConsole.WriteLine(bag[0] + 1);', '6'),
      meaning: {
        az: 'cast yoxdur. `"tea"` əlavə etmək istəsəydik, compiler dərhal dayandırardı.',
        en: 'there is no cast. if we tried to add `"tea"`, the compiler would stop us right away.',
      },
      Picture: NumberedBag,
    },
  ],
}

const bigger = '\n\nT Bigger<T>(T a, T b)\n    where T : IComparable<T>\n{\n    if (a.CompareTo(b) > 0) { return a; }\n    return b;\n}'

const constraints: Part = {
  title: { az: '`where`: hər tip girə bilməz', en: '`where`: not every type gets in' },
  paragraphs: [
    {
      az: '`T` istənilən tip ola bildiyi üçün, method-un içində onunla demək olar heç nə etmək olmur: compiler bilmir ki, onu müqayisə etmək mümkündürmü. `where` şərt qoyur (constraint), əvəzində compiler sənə daha çox şeyə icazə verir.',
      en: 'since `T` can be any type, there is almost nothing you may do with it inside the method: the compiler can’t tell whether it can be compared. `where` sets a condition (a constraint), and in return the compiler allows you more.',
    },
    {
      az: 'şərt çox vaxt interface olur, yəni “bu method-lar məndə var” sözü. `where T : IComparable<T>` yalnız müqayisə oluna bilən tipləri buraxır. onlarda `a.CompareTo(b)` var: `a` böyükdürsə, müsbət ədəd, bərabərdirsə, 0, kiçikdirsə, mənfi ədəd qaytarır.',
      en: 'the condition is often an interface, a promise that says “i have these methods”. `where T : IComparable<T>` only lets in types that can be compared. they have `a.CompareTo(b)`: it returns a positive number if `a` is bigger, 0 if they are equal, and a negative number if `a` is smaller.',
    },
    {
      az: 'başqa şərtlər də var: `where T : class` yalnız reference type, `where T : struct` yalnız value type, `where T : new()` isə boş mötərizə ilə `new T()` yazmaq olan tipləri buraxır.',
      en: 'there are other conditions too: `where T : class` lets in only reference types, `where T : struct` only value types, and `where T : new()` types that you can make with empty brackets, as `new T()`.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə qapıda durub, böyüyü seçir. kim girir?', en: 'lalə stands at the door and picks the bigger one. who gets in?' },
  choices: [
    {
      label: { az: '`where` yoxdur', en: 'no `where`' },
      mood: 'shocked',
      says: { az: 'siz kimsiniz? sizi nə ilə ölçüm?', en: 'who are you two? how do i measure you?' },
      example: csharp('Console.WriteLine(Bigger(3, 8));\n\nT Bigger<T>(T a, T b)\n{\n    if (a > b) { return a; }\n    return b;\n}', "error CS0019: Operator '>' cannot be applied to operands of type 'T' and 'T'"),
      meaning: {
        az: 'biz `int` veririk, amma compiler method-a baxanda hər mümkün `T`-ni düşünür. hamısında `>` yoxdur, məsələn, iki `string`-i belə müqayisə etmək olmur.',
        en: 'we pass `int`s, but when the compiler looks at the method, it thinks of every possible `T`. not all of them have `>`, for example you can’t compare two `string`s with it.',
      },
      Picture: NoRule,
    },
    {
      label: same('`Bigger(3, 8)`'),
      mood: 'happy',
      says: { az: 'müqayisə olunursunuz? keçin! səkkiz qalır.', en: 'you can be compared? come in! eight stays.' },
      example: csharp('Console.WriteLine(Bigger(3, 8));' + bigger, '8'),
      meaning: {
        az: '`int` tipi `IComparable<int>` sözünü verib, ona görə şərtdən keçdi. indi method-un içində `CompareTo` yazmaq olur.',
        en: '`int` has made the promise `IComparable<int>`, so it passes the condition. now you may write `CompareTo` inside the method.',
      },
      Picture: BiggerNumber,
    },
    {
      label: same('`Bigger("cake", "tea")`'),
      mood: 'loving',
      says: { az: 'əlifbada çay axırdadır. qalib çaydır!', en: 'tea comes last in the alphabet. tea wins!' },
      example: csharp('Console.WriteLine(Bigger("cake", "tea"));' + bigger, 'tea'),
      meaning: {
        az: '`string` də müqayisə olunur, amma uzunluğuna yox, əlifba sırasına görə. `"tea"` sonra gəldiyi üçün “böyükdür”.',
        en: '`string`s can be compared too, but by the alphabet and not by length. `"tea"` comes later, so it is the “bigger” one.',
      },
      Picture: BiggerWord,
    },
    {
      label: { az: 'öz `Tea` class-ımız', en: 'our own class `Tea`' },
      mood: 'furious',
      says: { az: 'iki çay. hansı böyükdür? qaydası yoxdur!', en: 'two teas. which one is bigger? there is no rule!' },
      example: csharp('Bigger(new Tea(), new Tea());' + bigger + '\n\nclass Tea { }', "error CS0311: The type 'Tea' cannot be used as type parameter 'T' in the generic type or method 'Bigger<T>(T, T)'. There is no implicit reference conversion from 'Tea' to 'System.IComparable<Tea>'."),
      meaning: {
        az: '`Tea` necə müqayisə olunduğunu heç yerdə deməyib. `where` onu qapıda, yəni çağırışda saxladı, method-un içində yox.',
        en: '`Tea` never said how it can be compared. `where` stopped it at the door, at the call, and not inside the method.',
      },
      Picture: TeaNotComparable,
    },
  ],
}

const shelf = '\n\nclass Shelf<T>\n{\n    List<T> things = new List<T>();\n    public void Put(T thing)\n    {\n        things.Add(thing);\n    }\n    public T Last()\n    {\n        return things[things.Count - 1];\n    }\n}'

const quiz: Question[] = [
  {
    kind: 'output', id: 'shelf-last', idea: 'class',
    example: csharp('var ages = new Shelf<int>();\nages.Put(6);\nages.Put(40);\nConsole.WriteLine(ages.Last() + 2);' + shelf, '42'),
    explanation: {
      az: '`T` `int`-dir, ona görə `Last()` əsl `int` qaytarır: axırıncı 40-dır, üstünə 2 gəlir.',
      en: '`T` is `int`, so `Last()` returns a real `int`: the last one is 40, plus 2.',
    },
  },
  {
    kind: 'choice', id: 'crate-double', idea: 'class',
    question: { az: '`class Crate<T>`-nin içində `public T Weight;` yazılıb. `new Crate<double>()` üçün `Weight` hansı tipdədir?', en: 'inside `class Crate<T>` it says `public T Weight;`. what type is `Weight` for a `new Crate<double>()`?' },
    options: [same('`double`'), same('`T`'), same('`object`'), same('`Crate`')],
    explanation: {
      az: '`< >` içində `double` seçildi, ona görə bu obyekt üçün hər `T` `double`-dır.',
      en: 'the `< >` says `double`, so for this object every `T` is a `double`.',
    },
  },
  {
    kind: 'output', id: 'middle-one', idea: 'method',
    example: csharp('int[] tables = { 4, 9, 2 };\nstring[] names = { "ali", "leyla", "aysu" };\nConsole.WriteLine(Middle(tables));\nConsole.WriteLine(Middle(names));\n\nT Middle<T>(T[] three)\n{\n    return three[1];\n}', '9\nleyla'),
    explanation: {
      az: 'bir method, iki çağırış: `T` birincidə `int`, ikincidə `string` oldu. index 1 isə ikinci elementdir.',
      en: 'one method, two calls: `T` was `int` in the first and `string` in the second. and index 1 is the second element.',
    },
  },
  {
    kind: 'choice', id: 'same-call', idea: 'method',
    question: { az: '`bool Same<T>(T a, T b)` method-u var. hansı çağırışda compiler `T`-ni tapa bilmir?', en: 'there is a method `bool Same<T>(T a, T b)`. in which call can’t the compiler work out `T`?' },
    options: [same('`Same("7", 7)`'), same('`Same(7, 7)`'), same('`Same("a", "b")`'), same('`Same(true, false)`')],
    explanation: {
      az: '`"7"` `string`-dir, `7` isə `int`. `T` bir çağırışda bir tip olur, bu ikisinə isə ortaq tip tapılmır. dəyərlərin fərqli olması problem deyil.',
      en: '`"7"` is a `string` and `7` is an `int`. in one call `T` is one type, and there is none that suits both. different values are no problem.',
    },
  },
  {
    kind: 'choice', id: 'object-list', idea: 'object',
    question: { az: 'bu kodda nə baş verir?', en: 'what happens in this code?' },
    example: { language: 'csharp', code: 'var pockets = new List<object> { "key" };\nint coins = (int)pockets[0];' },
    options: [
      { az: 'işə düşür və `InvalidCastException` ilə dayanır', en: 'it starts, and stops with an `InvalidCastException`' },
      { az: 'compiler `"key"`-in ədəd olmadığını görüb xəta verir', en: 'the compiler sees that `"key"` is no number and gives an error' },
      { az: 'cast mətni ədədə çevirə bilmir və `coins` 0 olur', en: 'the cast can’t turn the text into a number, so `coins` is 0' },
      { az: '`coins` mətndəki hərflərin sayını, yəni 3-ü alır', en: '`coins` gets the number of letters in the text, 3' },
    ],
    explanation: {
      az: 'compiler `pockets[0]`-ı yalnız `object` kimi görür və cast-a inanır. `List<string>` olsaydı, səhv proqram işə düşməmiş görünərdi.',
      en: 'the compiler sees `pockets[0]` as an `object` and trusts the cast. with a `List<string>` the mistake would show before the program starts.',
    },
  },
  {
    kind: 'output', id: 'smaller-one', idea: 'constraint',
    example: csharp('Console.WriteLine(First(12, 7));\nConsole.WriteLine(First("plum", "fig"));\n\nT First<T>(T a, T b)\n    where T : IComparable<T>\n{\n    if (a.CompareTo(b) < 0) { return a; }\n    return b;\n}', '7\nfig'),
    explanation: {
      az: '`CompareTo` `a` kiçik olanda mənfi ədəd verir. burada `a` hər iki dəfə böyükdür, ona görə `b` qayıdır: 7 və əlifbada qabaqda duran `fig`.',
      en: '`CompareTo` is negative when `a` is smaller. here `a` is the bigger one both times, so `b` comes back: 7, and `fig`, which is earlier in the alphabet.',
    },
  },
  {
    kind: 'choice', id: 'what-where-does', idea: 'constraint',
    question: { az: '`void Store<T>(T thing) where T : class` nə deyir?', en: 'what does `void Store<T>(T thing) where T : class` say?' },
    options: [
      { az: '`Store` yalnız reference type qəbul edir', en: '`Store` only takes reference types' },
      { az: '`Store` yalnız `class` sözü yazılan faylda işləyir', en: '`Store` only works in a file with the word `class`' },
      { az: '`thing` çağırışda avtomatik class-a çevrilir', en: '`thing` is turned into a class at the call' },
      { az: '`Store` hər çağırışda təzə bir class yaradır', en: '`Store` makes a new class at every call' },
    ],
    explanation: {
      az: '`where` heç nəyi çevirmir, yalnız şərt qoyur. `Store(5)` xəta verər, çünki `int` value type-dır.',
      en: '`where` converts nothing, it only sets a condition. `Store(5)` would be an error, because `int` is a value type.',
    },
  },
  {
    kind: 'choice', id: 'dictionary-two', idea: 'list',
    question: { az: '`Dictionary<string, bool>`-da niyə iki tip yazılır?', en: 'why does `Dictionary<string, bool>` have two types?' },
    options: [
      { az: 'biri açarın, o biri dəyərin tipidir', en: 'one is the type of the key, the other of the value' },
      { az: 'hər element ya `string`, ya da `bool` ola bilər', en: 'every element may be either a `string` or a `bool`' },
      { az: '`string` avtomatik olaraq `bool`-a çevrilir', en: 'the `string` is converted into a `bool` by itself' },
      { az: 'ikincisi birinci tapılmayanda işlənən ehtiyatdır', en: 'the second one is a spare if the first is missing' },
    ],
    explanation: {
      az: '`Dictionary<TKey, TValue>`-nun iki tip parametri var, hər birini ayrıca seçirsən.',
      en: '`Dictionary<TKey, TValue>` has two type parameters, and you choose each of them separately.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-generic', idea: 'class',
    question: { az: 'generics nədir?', en: 'what are generics?' },
    options: [
      { az: 'tipi işlədənin seçdiyi class və method-lar', en: 'classes and methods whose type is chosen by the user of the code' },
      { az: 'compiler-in tipləri yoxlamadığı class və method-lar', en: 'classes and methods whose types the compiler does not check' },
      { az: 'yalnız ədədlərlə işləyən class və method-lar', en: 'classes and methods that only work with numbers' },
    ],
    explanation: { az: 'yoxlama itmir: tip seçiləndən sonra compiler hər yerdə onu gözləyir.', en: 'the checks stay: once a type is chosen, the compiler expects it everywhere.' },
  },
  {
    kind: 'choice', id: 'k-not-object', idea: 'object',
    question: { az: '`List<int>` `List<object>`-dən nə ilə yaxşıdır?', en: 'what makes a `List<int>` better than a `List<object>`?' },
    options: [
      { az: 'cast lazım deyil, səhv tipi compiler tutur', en: 'it needs no cast, and the compiler catches a wrong type' },
      { az: 'içinə istənilən tipdən dəyər qoymaq olur', en: 'you can put values of any type into it' },
      { az: 'elementlərini özü kiçikdən böyüyə düzür', en: 'it sorts its elements from small to big by itself' },
    ],
    explanation: { az: '`List<object>`-də səhv cast yalnız proqram işləyəndə üzə çıxır.', en: 'with a `List<object>` a wrong cast only comes out while the program runs.' },
  },
  {
    kind: 'choice', id: 'k-where', idea: 'constraint',
    question: { az: 'generic method-da `where` niyə yazılır?', en: 'why do you write `where` in a generic method?' },
    options: [
      { az: '`T`-yə şərt qoyur, əvəzində method-larını açır', en: 'it limits `T`, and in return you may use its methods' },
      { az: 'siyahıdan şərtə uyğun gələn elementləri seçir', en: 'it picks the elements of a list that fit a condition' },
      { az: 'method-un hansı faylda axtarılacağını göstərir', en: 'it says in which file to look for the method' },
    ],
    explanation: { az: 'elementləri seçən növbəti dərsdəki LINQ-in `Where`-idir, o, böyük hərflədir və method-dur.', en: 'the one that picks elements is the `Where` of LINQ, from the next lesson. it has a capital letter, and it is a method.' },
  },
  {
    kind: 'choice', id: 'k-inference', idea: 'method',
    question: { az: 'type inference nədir?', en: 'what is type inference?' },
    options: [
      { az: 'compiler-in tipi argumentlərə baxıb özünün tapması', en: 'the compiler works out the type from the arguments' },
      { az: 'proqramın işləyəndə dəyişənin tipini dəyişməsi', en: 'the program changes the type of a variable as it runs' },
      { az: 'bir tipin cast ilə başqa bir tipə çevrilməsi', en: 'one type is turned into another one with a cast' },
    ],
    explanation: { az: 'ona görə `Pick<int>(true, 3, 8)` yerinə `Pick(true, 3, 8)` yazmaq bəsdir.', en: 'that is why `Pick(true, 3, 8)` is enough and you don’t need `Pick<int>(true, 3, 8)`.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'generic kod tipi əvvəlcədən seçmir: yerinə `T` yazır, tipi isə onu işlədən deyir. kod bir dənədir, compiler isə yenə hər şeyi yoxlayır.',
    en: 'generic code does not choose its type in advance: it writes `T`, and whoever uses it names the type. there is one piece of code, and the compiler still checks everything.',
  },
  opening: {
    cast: { left: 'samo', behind: 'noxud', right: 'nergiz' },
    Props: BoxProps,
    shots: [
      { seconds: 2, speaker: 'noxud', text: { az: 'çay qutusu, tort qutusu, mürəbbə qutusu!', en: 'a tea box, a cake box, a jam box!' }, moods: { noxud: 'smug' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'bunların hamısı eyni qutudur ki.', en: 'but these are all the same box.' }, moods: { noxud: 'smug', nergiz: 'sleepy' } },
      { seconds: 1.9, speaker: 'samo', text: { az: 'mənə də corab qutusu lazımdır.', en: 'i need a box for my socks.' }, moods: { samo: 'calm', noxud: 'shocked' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'corab?! hər şeyi təzədən düzəldirəm…', en: 'socks?! i have to start all over…' }, moods: { noxud: 'crying', nergiz: 'shocked' } },
      { seconds: 2.4, speaker: 'nergiz', text: { az: 'bir qutu, boş etiket. adını sonra yazarsan!', en: 'one box, empty label. fill it in later!' }, moods: { nergiz: 'happy', noxud: 'happy' } },
      { seconds: 1.6, speaker: 'samo', text: { az: 'düzünə qalsa, bir corabım var.', en: 'to be honest, i own one sock.' }, moods: { samo: 'shocked', noxud: 'shocked', nergiz: 'happy' } },
    ],
  },
  parts: [oneBox, genericMethod, listInside, whyNotObject, constraints],
  mistakes: [
    {
      title: { az: 'işlədəndə də `T` yazmaq', en: 'writing `T` when you use it' },
      wrong: csharp('var box = new Box<T>(5);\nConsole.WriteLine(box.Item);' + box, "error CS0246: The type or namespace name 'T' could not be found (are you missing a using directive or an assembly reference?)\nerror CS1503: Argument 1: cannot convert from 'int' to 'T'"),
      right: csharp('var box = new Box<int>(5);\nConsole.WriteLine(box.Item);' + box, '5'),
      why: {
        az: '`T` yalnız `Box<T>`-nin öz içində var. qutunu yaradanda boş yer qalmamalıdır, əsl tipi yaz.',
        en: '`T` only exists inside `Box<T>` itself. when you make a box, nothing may stay open: write the real type.',
      },
    },
    {
      title: { az: '`where`-i unudub `CompareTo` yazmaq', en: 'using `CompareTo` and forgetting `where`' },
      wrong: csharp('Console.WriteLine(Bigger(3, 8));\n\nT Bigger<T>(T a, T b)\n{\n    if (a.CompareTo(b) > 0) { return a; }\n    return b;\n}', "error CS7036: There is no argument given that corresponds to the required parameter 'comparisonType' of 'MemoryExtensions.CompareTo(ReadOnlySpan<char>, ReadOnlySpan<char>, StringComparison)'"),
      right: csharp('Console.WriteLine(Bigger(3, 8));' + bigger, '8'),
      why: {
        az: 'mesaj çaşdırır: compiler `T`-də `CompareTo` tapmayıb və mətnlər üçün yazılmış başqa bir `CompareTo`-ya baxıb. sənə argument yox, `where T : IComparable<T>` çatmır.',
        en: 'the message is confusing: the compiler found no `CompareTo` on `T` and looked at another `CompareTo` that is made for texts. you are not missing an argument, you are missing `where T : IComparable<T>`.',
      },
    },
    {
      title: { az: '`List<string>`-i `List<object>` saymaq', en: 'taking a `List<string>` for a `List<object>`' },
      wrong: csharp('var names = new List<string> { "samo" };\nList<object> things = names;\nConsole.WriteLine(things.Count);', "error CS0029: Cannot implicitly convert type 'System.Collections.Generic.List<string>' to 'System.Collections.Generic.List<object>'"),
      right: csharp('var names = new List<string> { "samo" };\nvar things = new List<object>();\nforeach (string name in names)\n{\n    things.Add(name);\n}\nConsole.WriteLine(things.Count);', '1'),
      why: {
        az: 'hər `string` bir `object`-dir, amma siyahılar ayrı-ayrı tiplərdir. icazə olsaydı, `things.Add(5)` adların arasına ədəd salardı.',
        en: 'every `string` is an `object`, but the two lists are different types. if this were allowed, `things.Add(5)` would put a number among the names.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`class Box<T>`: `T` hələ seçilməmiş tipin adıdır', en: '`class Box<T>`: `T` is the name of a type that is not chosen yet' },
      { az: '`new Box<int>(5)` yazanda hər `T`-nin yerini `int` tutur', en: 'in `new Box<int>(5)` every `T` becomes `int`' },
      { az: 'generic method-da `<T>` addan sonra durur, çağıranda compiler onu çox vaxt özü tapır', en: 'in a generic method the `<T>` stands after the name, and at the call the compiler mostly works it out itself' },
      { az: '`List<T>` və `Dictionary<TKey, TValue>` hazır generic class-lardır', en: '`List<T>` and `Dictionary<TKey, TValue>` are ready-made generic classes' },
      { az: '`object` hər şeyi götürür, amma cast istəyir və səhvi gec göstərir', en: '`object` takes everything, but it needs casts and shows mistakes late' },
      { az: '`where T : IComparable<T>` şərt qoyur, əvəzində `CompareTo` işlədirsən', en: '`where T : IComparable<T>` sets a condition, and in return you may use `CompareTo`' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: 'xəzri etiketləri qoparıb. hər kodu öz izahına qaytar.', en: 'xəzri tore off the labels. match every piece of code with its meaning.' },
    pairs: [
      [same('`List<bool>`'), { az: 'yalnız `true` və `false` saxlayır', en: 'only holds `true` and `false`' }],
      [same('`class Box<T>`'), { az: 'tipi hələ seçilməmiş class', en: 'a class whose type is still open' }],
      [same('`Dictionary<int, string>`'), { az: 'iki tip parametri dolub', en: 'two type parameters are filled in' }],
      [same('`where T : struct`'), { az: 'yalnız value type girə bilər', en: 'only value types may come in' }],
      [same('`List<object>`'), { az: 'hər şeyi götürür, çıxaranda cast istəyir', en: 'takes anything, wants a cast on the way out' }],
      [same('`Pick(true, 3, 8)`'), { az: '`T`-ni compiler özü tapır', en: 'the compiler works out `T`' }],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: generic types and methods', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/generics' },
    { title: 'Microsoft Learn: constraints on type parameters', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/generics/constraints-on-type-parameters' },
  ],
}
