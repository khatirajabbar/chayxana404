import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  AddsItsOwn, BaseCannotSing, BoilingTable, ComesFromBase, EachItsWater, EvenFamilyLockedOut, FamilyKnows, LemonNotOnTheLabel,
  NameNotPassed, NamePassedUp, NobodyAfterMe, NoSuchConstructor, NotEveryDrinkIsTea, OneDoorForBoth, PlateFirst, StrangerAsks,
  TableHasOne, TeaIsADrink, ThroughTheCheck, WillProps,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const boiling = '\n\nclass Samovar\n{\n    public int Water = 2;\n    public void Boil()\n    {\n        Console.WriteLine("hot");\n    }\n}\nclass PartySamovar : Samovar\n{\n}'
const singing = '\n\nclass Samovar\n{\n    public int Water = 2;\n}\nclass PartySamovar : Samovar\n{\n    public void Sing()\n    {\n        Console.WriteLine("la la");\n    }\n}'

const baseAndDerived: Part = {
  title: { az: 'hazır class-ın üstündə yeni class', en: 'a new class on top of a ready one' },
  paragraphs: [
    {
      az: 'iki class-ın çox şeyi eynidirsə, onu iki dəfə yazma. ortaq hissəni bir class-a yığ, o biri onun üstündə qurulsun. buna inheritance, yəni miras deyilir.',
      en: 'when two classes have a lot in common, don’t write it twice. put the shared part into one class, and build the other one on top of it. this is called inheritance.',
    },
    {
      az: '`class PartySamovar : Samovar` yazırsan. miras verən `Samovar` base class-dır, miras alan `PartySamovar` isə derived class, yəni törəmə. base class-ın field-ləri, property-ləri və method-ları derived class-da da olur, üstünə özününkünü də əlavə edirsən.',
      en: 'you write `class PartySamovar : Samovar`. `Samovar`, which gives, is the base class. `PartySamovar`, which gets, is the derived class. the derived class has the fields, properties and methods of the base class too, and you add its own on top.',
    },
    {
      az: 'class-ın yalnız bir base class-ı ola bilər. amma zəncir uzana bilər: base class-ın öz base class-ı varsa, onunkular da gəlir.',
      en: 'a class can only have one base class. but the chain can be longer: if the base class has a base class of its own, you get the members of that one too.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo `PartySamovar`-dır, babası isə adi `Samovar`:', en: 'samo is a `PartySamovar`, his grandpa is a plain `Samovar`:' },
  choices: [
    {
      label: same('`samo.Boil()`'),
      mood: 'happy',
      says: { az: 'qaynamaq babadan qalıb, qanımdadır!', en: 'boiling runs in the family!' },
      example: csharp('PartySamovar samo = new PartySamovar();\nsamo.Boil();\nConsole.WriteLine(samo.Water);' + boiling, 'hot\n2'),
      meaning: {
        az: '`PartySamovar`-ın içində nə `Boil` yazılıb, nə də `Water`. ikisi də base class-dan, `Samovar`-dan gəlir.',
        en: 'neither `Boil` nor `Water` is written inside `PartySamovar`. both come from the base class, `Samovar`.',
      },
      Picture: ComesFromBase,
    },
    {
      label: same('`samo.Sing()`'),
      mood: 'loving',
      says: { az: 'la-la! bunu isə özüm əlavə etmişəm.', en: 'la la! and this one i added myself.' },
      example: csharp('PartySamovar samo = new PartySamovar();\nsamo.Sing();' + singing, 'la la'),
      meaning: {
        az: 'derived class miras aldıqlarının üstünə öz method-unu qoydu.',
        en: 'the derived class put its own method on top of what it got.',
      },
      Picture: AddsItsOwn,
    },
    {
      label: same('`grandpa.Sing()`'),
      mood: 'shocked',
      says: { az: 'baba, oxu! …baba?', en: 'sing, grandpa! …grandpa?' },
      example: csharp('Samovar grandpa = new Samovar();\ngrandpa.Sing();' + singing, "error CS1061: 'Samovar' does not contain a definition for 'Sing' and no accessible extension method 'Sing' accepting a first argument of type 'Samovar' could be found (are you missing a using directive or an assembly reference?)"),
      meaning: {
        az: 'miras bir tərəfə gedir: base class-dan derived class-a. `Samovar` `Sing`-dən xəbərsizdir.',
        en: 'inheritance goes one way, from the base class to the derived class. `Samovar` knows nothing about `Sing`.',
      },
      Picture: BaseCannotSing,
    },
    {
      label: { az: 'samo suyunu boşaldır', en: 'samo empties his water' },
      mood: 'smug',
      says: { az: 'mən boşaldım, baba hələ doludur!', en: 'i’m empty, but grandpa is still full!' },
      example: csharp('Samovar grandpa = new Samovar();\nPartySamovar samo = new PartySamovar();\nsamo.Water = 0;\nConsole.WriteLine(grandpa.Water);\n\nclass Samovar\n{\n    public int Water = 2;\n}\nclass PartySamovar : Samovar\n{\n}', '2'),
      meaning: {
        az: 'miras alınan class-ın quruluşudur, obyektin dəyəri yox. hər obyektin öz `Water`-i var, ona görə `samo.Water = 0` `grandpa`-ya toxunmur.',
        en: 'what gets inherited is the design of the class, not the value of an object. every object has its own `Water`, so `samo.Water = 0` does not touch `grandpa`.',
      },
      Picture: EachItsWater,
    },
  ],
}

const drinks = '\n\nclass Drink\n{\n    public int Sugar = 1;\n}\nclass Tea : Drink\n{\n    public int Lemon = 2;\n}'

const isA: Part = {
  title: { az: 'hər çay içməli şeydir, hər içməli şey çay deyil', en: 'every tea is a drink, not every drink is a tea' },
  paragraphs: [
    {
      az: '`Tea : Drink` yazanda deyirsən ki, çay da içməli bir şeydir. bu əlaqəyə is-a deyirlər. ona görə `Drink` lazım olan yerə `Tea` obyekti qoymaq olar: dəyişənə, siyahıya, method-un parametrinə.',
      en: 'with `Tea : Drink` you say that a tea is a drink. this relation is called is-a. that is why a `Tea` object can stand wherever a `Drink` is needed: in a variable, in a list, in the parameter of a method.',
    },
    {
      az: 'tərsi alınmır: içməli şey çay olmaya da bilər. bir incəlik də var: `Drink` tipli dəyişənlə yalnız `Drink`-də yazılanlara çatırsan, içində çay olsa da.',
      en: 'the other way round does not work: a drink may not be a tea. and there is one more thing: through a variable of type `Drink` you only reach what is written in `Drink`, even when there is a tea in it.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'soldakı dəyişənin tipidir, sağdakı gətirilən obyekt:', en: 'the type of the variable is on the left, the object that noxud brings on the right:' },
  choices: [
    {
      label: same('`Drink` ← `Tea`'),
      mood: 'happy',
      says: { az: 'içməli bir şey istədin, çay gətirdim. düzdür!', en: 'you asked for a drink, i brought a tea. correct!' },
      example: csharp('Drink mine = new Tea();\nConsole.WriteLine(mine.Sugar);' + drinks, '1'),
      meaning: {
        az: '`Tea` obyekti `Drink` tipli dəyişənə rahat girir, çünki `Drink`-də nə varsa, onda da var.',
        en: 'a `Tea` object fits into a variable of type `Drink`, because it has everything that a `Drink` has.',
      },
      Picture: TeaIsADrink,
    },
    {
      label: same('`Tea` ← `Drink`'),
      mood: 'smug',
      says: { az: 'çay istədin, “nəsə içməli” gətirdim. olmaz?', en: 'you asked for tea, i brought “some drink”. no?' },
      example: csharp('Tea mine = new Drink();\nConsole.WriteLine(mine.Lemon);' + drinks, "error CS0266: Cannot implicitly convert type 'Drink' to 'Tea'. An explicit conversion exists (are you missing a cast?)"),
      meaning: {
        az: '`new Drink()`-in `Lemon`-u yoxdur, ona görə compiler onu `Tea` yerinə qəbul etmir. mesajdakı “are you missing a cast?” burada kömək etməyəcək, aşağıdakı səhvlərə bax.',
        en: '`new Drink()` has no `Lemon`, so the compiler does not accept it as a `Tea`. the hint “are you missing a cast?” will not help here, see the mistakes below.',
      },
      Picture: NotEveryDrinkIsTea,
    },
    {
      label: same('`Drink` + `.Lemon`'),
      mood: 'shocked',
      says: { az: 'limonu var axı! etiketdə niyə yazılmayıb?', en: 'but it has lemon! why isn’t it on the label?' },
      example: csharp('Drink mine = new Tea();\nConsole.WriteLine(mine.Lemon);' + drinks, "error CS1061: 'Drink' does not contain a definition for 'Lemon' and no accessible extension method 'Lemon' accepting a first argument of type 'Drink' could be found (are you missing a using directive or an assembly reference?)"),
      meaning: {
        az: 'obyektdə `Lemon` var, amma compiler dəyişənin tipinə baxır: `Drink`-də `Lemon` yazılmayıb.',
        en: 'the object does have a `Lemon`, but the compiler looks at the type of the variable, and there is no `Lemon` in `Drink`.',
      },
      Picture: LemonNotOnTheLabel,
    },
    {
      label: { az: 'bir method, həm çay, həm şirə', en: 'one method, two drinks' },
      mood: 'happy',
      says: { az: 'çay da keçir, şirə də. qapı birdir!', en: 'tea gets in, juice gets in. one door for all!' },
      example: csharp('Show(new Tea());\nShow(new Juice());\n\nvoid Show(Drink one)\n{\n    Console.WriteLine(one.Sugar);\n}\n\nclass Drink\n{\n    public int Sugar = 1;\n}\nclass Tea : Drink { }\nclass Juice : Drink\n{\n    public Juice() { Sugar = 3; }\n}', '1\n3'),
      meaning: {
        az: '`Show` bir dəfə, `Drink` üçün yazılıb və bütün derived class-lar üçün işləyir. sabah `Coffee : Drink` yazsan, ona da yarayacaq.',
        en: '`Show` is written once, for a `Drink`, and it works for every derived class. if you write a `Coffee : Drink` tomorrow, it will fit too.',
      },
      Picture: OneDoorForBoth,
    },
  ],
}

const constructors: Part = {
  title: { az: 'əvvəl base class qurulur', en: 'the base class is built first' },
  paragraphs: [
    {
      az: 'constructor-lar miras qalmır: hər class öz constructor-unu yazır. amma derived obyekt yarananda base class-ın da constructor-u işləyir, özü də birinci. ev kimi: əvvəl birinci mərtəbə, sonra ikinci.',
      en: 'constructors are not inherited: every class writes its own. but when a derived object is made, a constructor of the base class runs too, and it runs first. like a house: first the ground floor, then the one above.',
    },
    {
      az: 'heç nə yazmasan, C# base class-ın parametrsiz constructor-unu çağırır. onun parametri varsa, dəyəri sən ötürürsən: `public Cake(string name) : base(name)`. `base` “miras aldığım class” deməkdir.',
      en: 'if you write nothing, C# calls the constructor of the base class without parameters. if it has parameters, you pass the values on: `public Cake(string name) : base(name)`. `base` means “the class i am built on”.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə tort düzəldir, `Cake : Dessert`:', en: 'lalə makes a cake, `Cake : Dessert`:' },
  choices: [
    {
      label: { az: 'kim birincidir?', en: 'who goes first?' },
      mood: 'calm',
      says: { az: 'əvvəl boşqab, sonra tort. tərsi pis olur.', en: 'first the plate, then the cake. never the other way.' },
      example: csharp('new Cake();\n\nclass Dessert\n{\n    public Dessert()\n    {\n        Console.WriteLine("plate");\n    }\n}\nclass Cake : Dessert\n{\n    public Cake()\n    {\n        Console.WriteLine("cake");\n    }\n}', 'plate\ncake'),
      meaning: {
        az: 'yalnız `new Cake()` yazmışıq, amma əvvəl `Dessert()` işlədi. `Cake()` başlayanda base hissə artıq hazırdır.',
        en: 'we only wrote `new Cake()`, but `Dessert()` ran first. when `Cake()` starts, the base part is ready.',
      },
      Picture: PlateFirst,
    },
    {
      label: same('`: base(name)`'),
      mood: 'happy',
      says: { az: 'adını yuxarı ötürdüm. gavalılı!', en: 'i passed the name up. it’s plum!' },
      example: csharp('Cake cake = new Cake("plum");\nConsole.WriteLine(cake.Name);\n\nclass Dessert\n{\n    public string Name;\n    public Dessert(string name)\n    {\n        Name = name;\n    }\n}\nclass Cake : Dessert\n{\n    public Cake(string name) : base(name) { }\n}', 'plum'),
      meaning: {
        az: '`Cake` adı alıb `base(name)` ilə `Dessert`-in constructor-una verdi, `Name`-i o yazdı. `{ }` boşdur, çünki `Cake`-in başqa işi yoxdur.',
        en: '`Cake` took the name and handed it to the constructor of `Dessert` with `base(name)`, and that one stored `Name`. the `{ }` is empty, because `Cake` has nothing else to do.',
      },
      Picture: NamePassedUp,
    },
    {
      label: { az: '`base` unudulub', en: '`base` forgotten' },
      mood: 'crying',
      says: { az: 'boşqab ad istəyir, mən isə demədim…', en: 'the plate wants a name, and i didn’t give one…' },
      example: csharp('Cake cake = new Cake();\n\nclass Dessert\n{\n    public string Name;\n    public Dessert(string name)\n    {\n        Name = name;\n    }\n}\nclass Cake : Dessert\n{\n    public Cake() { }\n}', "error CS7036: There is no argument given that corresponds to the required parameter 'name' of 'Dessert.Dessert(string)'"),
      meaning: {
        az: 'C# `Dessert()`-i özü çağırmaq istədi, amma belə constructor yoxdur: `Dessert` mütləq `name` istəyir. çıxış yolu: `public Cake() : base("plum") { }`.',
        en: 'C# tried to call `Dessert()` by itself, but there is no such constructor: `Dessert` insists on a `name`. the way out is `public Cake() : base("plum") { }`.',
      },
      Picture: NameNotPassed,
    },
    {
      label: { az: 'constructor miras qalır?', en: 'is it inherited?' },
      mood: 'shocked',
      says: { az: 'köhnə düymə mənimkində işləmir?!', en: 'the old button doesn’t work on mine?!' },
      example: csharp('Cake cake = new Cake("plum");\n\nclass Dessert\n{\n    public string Name = "";\n    public Dessert() { }\n    public Dessert(string name)\n    {\n        Name = name;\n    }\n}\nclass Cake : Dessert\n{\n}', "error CS1729: 'Cake' does not contain a constructor that takes 1 arguments"),
      meaning: {
        az: '`Dessert(string name)` var, amma o, `Dessert`-indir. `Cake` heç nə yazmayıb, ona görə yalnız `new Cake()` işləyər.',
        en: 'there is a `Dessert(string name)`, but it belongs to `Dessert`. `Cake` wrote none of its own, so only `new Cake()` would work.',
      },
      Picture: NoSuchConstructor,
    },
  ],
}

const recipes = (word: string, last: string) => `${last}\n\nclass Recipe\n{\n    ${word} string secret = "mint";\n}\nclass CakeRecipe : Recipe\n{\n    public string Hint() => "try " + secret;\n}`

const familySecret: Part = {
  title: { az: '`protected`: ailə sirri', en: '`protected`: a family secret' },
  paragraphs: [
    {
      az: 'base class-ın `private` üzvləri də obyektin içində var, amma derived class-ın kodu onları görmür. `private` elə `private`-dir, ailə üçün də qapalıdır.',
      en: 'the `private` members of the base class are inside the object too, but the code of the derived class can’t see them. `private` stays `private`, even for the family.',
    },
    {
      az: '`protected` ikisinin arasındadır: class-ın özü və ondan miras alan class-lar görür, kənardakılar yox. onu çox paylama: nə qədər çox class toxunursa, səhvi tapmaq bir o qədər çətindir.',
      en: '`protected` stands in between: the class itself and the classes derived from it can see the member, the outside can’t. don’t use it for everything: the more classes touch a value, the harder it is to find a mistake.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran reseptin sirrini axtarır:', en: 'kamran is after the secret of the recipe:' },
  choices: [
    {
      label: same('`private`'),
      mood: 'furious',
      says: { az: 'öz törəmələrindən də gizlədir!', en: 'it hides things from its own family!' },
      example: csharp(recipes('private', 'CakeRecipe cake = new CakeRecipe();\nConsole.WriteLine(cake.Hint());'), "error CS0122: 'Recipe.secret' is inaccessible due to its protection level"),
      meaning: {
        az: '`Hint` derived class-dadır, `secret` isə `Recipe`-nin `private` field-idir. miras almaq qıfılı açmır.',
        en: '`Hint` is in the derived class, and `secret` is a `private` field of `Recipe`. inheriting does not open the lock.',
      },
      Picture: EvenFamilyLockedOut,
    },
    {
      label: same('`protected`'),
      mood: 'smug',
      says: { az: 'nanə. ailədən biri ağzından qaçırdı.', en: 'mint. somebody in the family talked.' },
      example: csharp(recipes('protected', 'CakeRecipe cake = new CakeRecipe();\nConsole.WriteLine(cake.Hint());'), 'try mint'),
      meaning: {
        az: '`secret` indi `protected`-dir, ona görə `CakeRecipe`-nin öz kodu onu oxuya bilir.',
        en: '`secret` is `protected` now, so the code of `CakeRecipe` can read it.',
      },
      Picture: FamilyKnows,
    },
    {
      label: { az: '`protected`, kənardan', en: '`protected`, from outside' },
      mood: 'crying',
      says: { az: 'birbaşa soruşdum. “sən kimsən?” dedilər.', en: 'i asked directly. “and who are you?” they said.' },
      example: csharp(recipes('protected', 'CakeRecipe cake = new CakeRecipe();\nConsole.WriteLine(cake.secret);'), "error CS0122: 'Recipe.secret' is inaccessible due to its protection level"),
      meaning: {
        az: 'bu sətir heç bir class-ın içində deyil, yəni kənardır. kənardan baxanda `protected` ilə `private` arasında fərq yoxdur.',
        en: 'this line is not inside any of the classes, so it is outside. seen from there, `protected` is no different from `private`.',
      },
      Picture: StrangerAsks,
    },
    {
      label: { az: 'ailəyə də yoxlama ilə', en: 'the family gets checked too' },
      mood: 'happy',
      says: { az: 'qohumdur, amma qəbzini yenə yoxladım.', en: 'a relative, but i still checked the receipt.' },
      example: csharp('TipTill till = new TipTill();\ntill.Tip(5);\ntill.Tip(-100);\nConsole.WriteLine(till.Money);\n\nclass Till\n{\n    public int Money { get; private set; }\n    protected void Put(int amount)\n    {\n        if (amount > 0) { Money += amount; }\n    }\n}\nclass TipTill : Till\n{\n    public void Tip(int coins) { Put(coins); }\n}', '5'),
      meaning: {
        az: 'field-i yox, yoxlayan method-u `protected` etmək daha etibarlıdır: `TipTill` pul əlavə edir, amma `Money`-i mənfiyə sala bilmir.',
        en: 'it is safer to make a method that checks `protected`, not the field: `TipTill` can add money, but it can’t push `Money` below zero.',
      },
      Picture: ThroughTheCheck,
    },
  ],
}

const isOrHas: Part = {
  title: { az: 'is-a, yoxsa has-a?', en: 'is-a or has-a?' },
  paragraphs: [
    {
      az: 'miras almazdan əvvəl cümləni ucadan de: “çay içməli bir şeydir”. düz səslənir, inheritance olar. “masa samovardır”? yox. masanın samovarı var. bu, has-a əlaqəsidir.',
      en: 'before you inherit, say the sentence out loud: “a tea is a drink”. that sounds right, so inheritance fits. “a table is a samovar”? no. a table has a samovar. that relation is called has-a.',
    },
    {
      az: 'has-a üçün o biri obyekti field və ya property-də saxlayırsan. buna composition deyilir. şübhə edəndə bunu seç: hissəni sonra dəyişmək rahatdır, lazımsız method-lar da gəlmir.',
      en: 'for has-a, you keep the other object in a field or a property. this is called composition. when in doubt, choose it: a part can be swapped later, and no methods come along that you never wanted.',
    },
    {
      az: 'class-dan heç kim miras almasın deyirsənsə, `sealed class` yaz. `string` də belədir.',
      en: 'if nobody should build on your class, write `sealed class`. `string` is one of those.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'masa ilə samovarı necə bağlayaq?', en: 'how do we connect the table and the samovar?' },
  choices: [
    {
      label: { az: 'masanın samovarı var', en: 'the table has a samovar' },
      mood: 'happy',
      says: { az: 'üstündə.', en: 'on top.' },
      example: csharp('Table table = new Table();\nConsole.WriteLine(table.Pot.Water);\n\nclass Samovar\n{\n    public int Water = 2;\n}\nclass Table\n{\n    public Samovar Pot = new Samovar();\n}', '2'),
      meaning: {
        az: 'composition: `Table`-ın içində `Pot` adlı field var, orada `Samovar` obyekti durur. nöqtə ilə addım-addım gedirik: masa, samovar, su.',
        en: 'composition: `Table` has a field called `Pot`, and a `Samovar` object stands in it. with the dots we walk step by step: table, samovar, water.',
      },
      Picture: TableHasOne,
    },
    {
      label: { az: 'masa samovardır', en: 'the table is a samovar' },
      mood: 'shocked',
      says: { az: 'yanır!', en: 'fire!' },
      example: csharp('Table table = new Table();\ntable.Boil();\n\nclass Samovar\n{\n    public void Boil()\n    {\n        Console.WriteLine("hot");\n    }\n}\nclass Table : Samovar\n{\n}', 'hot'),
      meaning: {
        az: 'compiler susur, çünki mənanı yoxlamır. amma indi masa qaynayır və `Samovar` istəyən hər method-a masa da ötürmək olar.',
        en: 'the compiler says nothing, because it does not check the meaning. but now the table boils, and you can pass a table to every method that asks for a `Samovar`.',
      },
      Picture: BoilingTable,
    },
    {
      label: same('`sealed`'),
      mood: 'smug',
      says: { az: 'tayım yoxdur.', en: 'unique.' },
      example: csharp('BigDolma big = new BigDolma();\n\nsealed class Dolma\n{\n}\nclass BigDolma : Dolma\n{\n}', "error CS0509: 'BigDolma': cannot derive from sealed type 'Dolma'"),
      meaning: {
        az: '“cannot derive from sealed type”: `Dolma` möhürlənib, onun üstündə yeni class qurmaq olmur. `new Dolma()` isə əvvəlki kimi işləyir.',
        en: '“cannot derive from sealed type”: `Dolma` is sealed, so you can’t build a new class on it. `new Dolma()` still works as before.',
      },
      Picture: NobodyAfterMe,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'big-pot', idea: 'members',
    example: csharp('BigPot pot = new BigPot();\npot.Fill(2);\nConsole.WriteLine(pot.Cups + pot.Lids);\n\nclass Pot\n{\n    public int Cups = 3;\n    public void Fill(int n) { Cups += n; }\n}\nclass BigPot : Pot\n{\n    public int Lids = 4;\n}', '9'),
    explanation: {
      az: '`Cups` və `Fill` `Pot`-dan gəlir, `Lids` özününküdür: `3 + 2 + 4`.',
      en: '`Cups` and `Fill` come from `Pot`, `Lids` is its own: `3 + 2 + 4`.',
    },
  },
  {
    kind: 'choice', id: 'which-assignment', idea: 'is-a',
    question: { az: '`class VipGuest : Guest` yazılıb. hansı sətir compile olunur?', en: 'we have `class VipGuest : Guest`. which line compiles?' },
    options: [same('`Guest one = new VipGuest();`'), same('`VipGuest one = new Guest();`'), same('`Guest one : new VipGuest();`'), same('`VipGuest one = Guest;`')],
    explanation: {
      az: 'hər VIP qonaq qonaqdır, ona görə `Guest` dəyişəninə girir. hər qonaq isə VIP deyil. `:` class-ı yazanda işlənir, dəyər verəndə yox.',
      en: 'every VIP guest is a guest, so it fits into a `Guest` variable. but not every guest is a VIP. the `:` is for writing the class, not for giving a value.',
    },
  },
  {
    kind: 'output', id: 'three-floors', idea: 'constructors',
    example: csharp('new Pita();\n\nclass Food\n{\n    public Food() { Console.WriteLine(3); }\n}\nclass Bread : Food\n{\n    public Bread() { Console.WriteLine(1); }\n}\nclass Pita : Bread\n{\n    public Pita() { Console.WriteLine(2); }\n}', '3\n1\n2'),
    explanation: {
      az: 'zəncir ən yuxarıdakı base class-dan başlayır: `Pita()` işləməmiş `Bread()`, ondan da əvvəl `Food()` işləyir.',
      en: 'the chain starts at the topmost base class: before `Pita()` runs, `Bread()` runs, and before that `Food()`.',
    },
  },
  {
    kind: 'choice', id: 'not-inherited', idea: 'constructors',
    question: { az: 'base class-dan derived class-a nə miras qalmır?', en: 'what does a derived class not inherit from its base class?' },
    options: [
      { az: 'constructor-lar', en: 'the constructors' },
      { az: '`public` method-lar', en: 'the `public` methods' },
      { az: '`public` property-lər', en: 'the `public` properties' },
      { az: '`protected` field-lər', en: 'the `protected` fields' },
    ],
    explanation: {
      az: 'hər class öz constructor-unu yazır. base class-ınkını isə `: base(...)` ilə çağırırsan.',
      en: 'every class writes its own constructors, and calls the one of the base class with `: base(...)`.',
    },
  },
  {
    kind: 'output', id: 'price-plus', idea: 'constructors',
    example: csharp('Cake cake = new Cake(6);\nConsole.WriteLine(cake.Price);\n\nclass Dessert\n{\n    public int Price;\n    public Dessert(int cost) { Price = cost; }\n}\nclass Cake : Dessert\n{\n    public Cake(int cost) : base(cost + 2) { }\n}', '8'),
    explanation: {
      az: '`Cake` 6 aldı, base class-a isə `6 + 2` ötürdü. `Price`-ı `Dessert`-in constructor-u yazdı.',
      en: '`Cake` got 6, but passed `6 + 2` to the base class. the constructor of `Dessert` stored it in `Price`.',
    },
  },
  {
    kind: 'choice', id: 'who-sees-protected', idea: 'protected',
    question: { az: '`Pot`-da `protected int heat;` var. onu hansı kod görür?', en: '`Pot` has a `protected int heat;`. which code can see it?' },
    options: [
      { az: '`Pot`-un və `BigPot : Pot`-un öz kodu', en: 'the code of `Pot` and of `BigPot : Pot`' },
      { az: 'yalnız `Pot`-un öz kodu', en: 'only the code of `Pot` itself' },
      { az: '`BigPot : Pot`-un kodu, `Pot`-unku yox', en: 'the code of `BigPot : Pot`, but not of `Pot`' },
      { az: 'istənilən kod, `pot.heat` yazmaqla', en: 'any code that writes `pot.heat`' },
    ],
    explanation: {
      az: '`protected` class-ın özünə və derived class-lara açıqdır. yalnız özü görsəydi, `private` olardı, hamı görsəydi, `public`.',
      en: '`protected` is open to the class itself and to its derived classes. only itself would be `private`, everybody would be `public`.',
    },
  },
  {
    kind: 'choice', id: 'cafe-and-door', idea: 'has-a',
    question: { az: 'çayxananın qapısı var. `Cafe` və `Door` class-larını necə bağlamaq lazımdır?', en: 'the tea house has a door. how should the classes `Cafe` and `Door` be connected?' },
    options: [
      { az: '`Cafe`-də `Door` tipli property', en: 'a property of type `Door` in `Cafe`' },
      { az: '`class Cafe : Door`', en: '`class Cafe : Door`' },
      { az: '`class Door : Cafe`', en: '`class Door : Cafe`' },
      { az: '`Cafe`-də `sealed class Door`', en: 'a `sealed class Door` in `Cafe`' },
    ],
    explanation: {
      az: '“çayxana qapıdır” da, “qapı çayxanadır” da səhv səslənir. “çayxananın qapısı var” isə has-a-dır, yəni composition.',
      en: '“a tea house is a door” and “a door is a tea house” both sound wrong. “a tea house has a door” is has-a, so composition.',
    },
  },
  {
    kind: 'choice', id: 'two-bases', idea: 'members',
    question: { az: '`Drink` və `Plant` adi class-lardır. `class Tea : Drink, Plant` yazsan, nə olar?', en: '`Drink` and `Plant` are ordinary classes. what happens if you write `class Tea : Drink, Plant`?' },
    options: [
      { az: 'compiler səhv göstərər, base class bir dənə olur', en: 'the compiler shows an error, there can only be one base class' },
      { az: '`Tea` ikisinin də üzvlərini miras alar', en: '`Tea` inherits the members of both' },
      { az: '`Drink` base olar, `Plant` isə nəzərə alınmaz', en: '`Drink` becomes the base, and `Plant` is ignored' },
      { az: '`Drink` `Plant`-dan, `Tea` isə `Drink`-dən miras alar', en: '`Drink` inherits from `Plant`, and `Tea` from `Drink`' },
    ],
    explanation: {
      az: 'C#-da class-ın birbaşa yalnız bir base class-ı ola bilər. zəncir lazımdırsa, `Drink : Plant` ayrıca yazılmalıdır.',
      en: 'in C#, a class can only have one direct base class. if you want a chain, `Drink : Plant` has to be written separately.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-what-is', idea: 'members',
    question: { az: 'inheritance nədir?', en: 'what is inheritance?' },
    options: [
      { az: 'yeni class hazır class-ın üstündə qurulur və onun üzvlərini də alır', en: 'a new class is built on top of another one and gets its members too' },
      { az: 'yeni obyekt hazır obyektin dəyərlərinin nüsxəsini alır', en: 'a new object gets a copy of the values of another object' },
      { az: 'bir class başqasının obyektini öz field-ində saxlayır', en: 'a class keeps an object of another class in one of its fields' },
    ],
    explanation: {
      az: 'miras qalan quruluşdur, dəyərlər yox: hər obyektin öz dəyərləri olur. başqa obyekti field-də saxlamaq isə composition-dır.',
      en: 'what is inherited is the design, not the values: every object has its own. keeping another object in a field is composition.',
    },
  },
  {
    kind: 'choice', id: 'k-is-has', idea: 'has-a',
    question: { az: 'inheritance ilə composition arasında necə seçirsən?', en: 'how do you choose between inheritance and composition?' },
    options: [
      { az: '“bu, odur” düz səslənirsə, inheritance, “bunda o var”sa, composition', en: 'if “this is a that” sounds right, inheritance; if “this has a that”, composition' },
      { az: 'kod qısa olacaqsa, inheritance, uzun olacaqsa, composition', en: 'if the code gets shorter, inheritance; if it gets longer, composition' },
      { az: 'field-lər üçün inheritance, method-lar üçün composition', en: 'inheritance for the fields, composition for the methods' },
    ],
    explanation: {
      az: 'təkcə kodu qısaltmaq üçün miras almaq qaynayan masa yaradır. şübhə varsa, composition.',
      en: 'inheriting only to save some code gives you a table that boils. when in doubt, choose composition.',
    },
  },
  {
    kind: 'choice', id: 'k-base-type', idea: 'is-a',
    question: { az: '`Drink mine = new Tea();` niyə `mine.Lemon` yazmağa qoymur?', en: 'why can’t you write `mine.Lemon` after `Drink mine = new Tea();`?' },
    options: [
      { az: 'compiler dəyişənin tipinə baxır, `Drink`-də isə `Lemon` yoxdur', en: 'the compiler looks at the type of the variable, and `Drink` has no `Lemon`' },
      { az: '`Tea` obyekti `Drink`-ə çevriləndə `Lemon` silinir', en: 'the `Lemon` is deleted when the `Tea` object turns into a `Drink`' },
      { az: '`Lemon` derived class-da olduğu üçün avtomatik `private` olur', en: '`Lemon` is in the derived class, so it becomes `private` by itself' },
    ],
    explanation: {
      az: 'obyekt olduğu kimi qalır, `Lemon` da yerindədir. dəyişən yalnız ona hansı tərəfdən baxdığını deyir.',
      en: 'the object stays as it is, and the `Lemon` is still in it. the variable only says from which side you look at it.',
    },
  },
  {
    kind: 'choice', id: 'k-protected', idea: 'protected',
    question: { az: '`private` ilə `protected` nə ilə fərqlənir?', en: 'what is the difference between `private` and `protected`?' },
    options: [
      { az: '`protected`-i derived class-lar da görür, `private`-i yalnız class-ın özü', en: 'derived classes can see `protected` too, `private` is only for the class itself' },
      { az: '`private`-i derived class-lar da görür, `protected`-i yalnız class-ın özü', en: 'derived classes can see `private` too, `protected` is only for the class itself' },
      { az: '`protected`-i hamı oxuya bilir, amma yalnız class-ın özü dəyişir', en: 'everybody can read `protected`, but only the class itself can change it' },
    ],
    explanation: {
      az: 'kənardakı kod üçün ikisi də bağlıdır. “oxumaq olar, dəyişmək olmaz” isə `{ get; private set; }`-dir.',
      en: 'both are closed to the code outside. “you may read it but not change it” is `{ get; private set; }`.',
    },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'inheritance ilə yeni class hazır class-ın üstündə qurulur: ortaq hissə bir dəfə yazılır, fərqli olan əlavə edilir.',
    en: 'with inheritance you build a new class on top of another one: the shared part is written once, and you add what is different.',
  },
  opening: {
    cast: { left: 'dolma', behind: 'kamran', right: 'samo' },
    Props: WillProps,
    shots: [
      { seconds: 2, speaker: 'kamran', text: { az: 'baban yazıb: “nəyim varsa, samoya qalsın!”', en: 'your grandpa wrote: “samo gets all i have!”' }, moods: { kamran: 'calm', samo: 'crying', dolma: 'asleep' } },
      { seconds: 1.7, speaker: 'samo', text: { az: 'kranı! suyu! buxarı! mənimdir!', en: 'the tap! the water! the steam! mine!' }, moods: { samo: 'loving', kamran: 'happy', dolma: 'asleep' } },
      { seconds: 2, speaker: 'kamran', text: { az: 'bir də hər saat başı fit çalmağı.', en: 'and the whistling, every hour on the hour.' }, moods: { kamran: 'smug', samo: 'shocked', dolma: 'asleep' } },
      { seconds: 1.6, speaker: 'samo', text: { az: 'onu götürməsəm olmaz?', en: 'can i skip that one?' }, moods: { samo: 'crying', kamran: 'calm', dolma: 'asleep' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'seçmək olmur. hamısı birdən gəlir.', en: 'no picking. it all comes together.' }, moods: { kamran: 'smug', samo: 'shocked', dolma: 'asleep' } },
      { seconds: 1.8, speaker: 'samo', text: { az: 'fiiiiit! …bağışla, dolma.', en: 'wheeeeet! …sorry, dolma.' }, moods: { samo: 'smug', kamran: 'shocked', dolma: 'shocked' } },
    ],
  },
  parts: [baseAndDerived, isA, constructors, familySecret, isOrHas],
  mistakes: [
    {
      title: { az: 'miras qalan field-i təzədən yazmaq', en: 'writing an inherited field again' },
      wrong: csharp('SweetTea tea = new SweetTea();\ntea.Taste();\n\nclass Tea\n{\n    public int Sugar = 1;\n    public void Taste()\n    {\n        Console.WriteLine(Sugar);\n    }\n}\nclass SweetTea : Tea\n{\n    public int Sugar = 5;\n}', '1'),
      right: csharp('SweetTea tea = new SweetTea();\ntea.Taste();\n\nclass Tea\n{\n    public int Sugar = 1;\n    public void Taste()\n    {\n        Console.WriteLine(Sugar);\n    }\n}\nclass SweetTea : Tea\n{\n    public SweetTea() { Sugar = 5; }\n}', '5'),
      why: {
        az: 'birinci kodda obyektin iki ayrı `Sugar`-ı oldu və `Taste` öz class-ındakına baxdı. compiler yalnız xəbərdarlıq edir (`CS0108`). field artıq miras qalıb: təzəsini yaratma, constructor-da dəyərini dəyiş.',
        en: 'in the first code the object ends up with two separate `Sugar` fields, and `Taste` looks at the one of its own class. the compiler only gives a warning (`CS0108`). the field is already inherited: don’t make a new one, change its value in the constructor.',
      },
    },
    {
      title: { az: 'cast ilə `Drink`-i `Tea`-yə çevirməyə çalışmaq', en: 'trying to turn a drink into a tea with a cast' },
      wrong: csharp('Tea mine = (Tea)new Drink();\nConsole.WriteLine(mine.Lemon);' + drinks, "Unhandled exception. System.InvalidCastException: Unable to cast object of type 'Drink' to type 'Tea'."),
      right: csharp('Drink mine = new Tea();\nTea tea = (Tea)mine;\nConsole.WriteLine(tea.Lemon);' + drinks, '2'),
      why: {
        az: '`(Tea)` obyekti dəyişmir, compiler-ə “bu, çaydır, inan” deyir. obyekt doğrudan `Tea` kimi yaranıbsa, işləyir, yoxsa proqram işləyərkən dayanır. əvvəlcədən yoxlamağın yolu `is`-dir, o, polymorphism dərsindədir.',
        en: '`(Tea)` does not change the object, it tells the compiler “trust me, this is a tea”. if the object really was made as a `Tea`, it works. if not, the program stops while running. to check first there is `is`, which comes in the lesson “polymorphism”.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`class Tea : Drink`: `Drink` base class-dır, `Tea` derived class', en: '`class Tea : Drink`: `Drink` is the base class, `Tea` the derived class' },
      { az: 'miras qalan quruluşdur, hər obyektin dəyərləri özününküdür', en: 'the design is inherited, but every object has its own values' },
      { az: '`Drink mine = new Tea();` olar, `Tea mine = new Drink();` olmaz', en: '`Drink mine = new Tea();` works, `Tea mine = new Drink();` does not' },
      { az: 'constructor-lar miras qalmır. base class-ınkı birinci işləyir, dəyəri `: base(...)` ilə ötürürsən', en: 'constructors are not inherited. the one of the base class runs first, and `: base(...)` passes values to it' },
      { az: '`protected`: class-ın özü və derived class-lar', en: '`protected`: the class itself and its derived classes' },
      { az: '“bu, odur”: inheritance. “bunda o var”: composition. şübhə varsa, composition', en: '“is a”: inheritance. “has a”: composition. when in doubt, composition' },
      { az: 'base class bir dənə olur, `sealed` class-dan isə miras almaq olmur', en: 'there is only one base class, and nobody can inherit from a `sealed` class' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'hər qonağın cümləsinə uyğun kodu ver: miras, yoxsa içində saxlamaq?', en: 'serve the code that fits the sentence of each guest: inherit, or keep inside?' },
    customers: [
      { who: 'lale', order: { az: 'mənim plovum yeməkdir.', en: 'my pilaf is a food.' }, answers: [same('`class Pilaf : Food`'), same('`class Food : Pilaf`'), { az: '`Pilaf`-da `Food` field-i', en: 'a `Food` field in `Pilaf`' }] },
      { who: 'kamran', order: { az: 'paltomun cibi var.', en: 'my coat has a pocket.' }, answers: [{ az: '`Coat`-da `Pocket` field-i', en: 'a `Pocket` field in `Coat`' }, same('`class Coat : Pocket`'), same('`class Pocket : Coat`')] },
      { who: 'nergiz', order: { az: 'qulaqlığımdan heç kim miras almasın. heç kim!', en: 'nobody may inherit from my headphones. nobody!' }, answers: [same('`sealed class Headphones`'), same('`protected class Headphones`'), same('`class Headphones : base`')] },
      { who: 'noxud', order: { az: 'uşağımın adı əvvəl `Goat`-un constructor-una getsin.', en: 'send the name of my kid up to the constructor of `Goat`.' }, answers: [same('`Kid(string name) : base(name)`'), same('`Kid(string name) : Goat(name)`'), same('`Kid(string name) : this(name)`')] },
      { who: 'samo', order: { az: 'istiliyi mən görüm, bir də məndən miras alanlar.', en: 'only i and those derived from me may see the heat.' }, answers: [same('`protected int heat;`'), same('`private int heat;`'), same('`public int heat;`')] },
      { who: 'xezri', order: { az: '`Storm` da küləkdir. onu `Wind` dəyişəninə qoy!', en: 'a `Storm` is a wind too. put it into a `Wind` variable!' }, answers: [same('`Wind one = new Storm();`'), same('`Storm one = new Wind();`'), same('`Wind one : Storm;`')] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: inheritance', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/inheritance' },
    { title: 'Microsoft Learn: the protected keyword', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/protected' },
    { title: 'Microsoft Learn: the base keyword', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/base' },
    { title: 'Microsoft Learn: abstract and sealed classes', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/abstract-and-sealed-classes-and-class-members' },
  ],
}
