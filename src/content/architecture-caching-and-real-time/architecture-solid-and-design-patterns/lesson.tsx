import type { Lesson, Part, Question } from '../../types'
import { program, serverOn } from '../../aspnet-core-fundamentals/teaHouseServer'
import { csharp, same } from '../examples'
import {
  BothChanged, BrokenPromise, Chain, ClientFactory, FiveThings, KeepsPromises, NewCard, OneLine, OneNailProps, OneRoom, OrderOfOffers,
  PileOfIfs, RuleAlone, SameNumber, SharedTotal, ThreeRooms, TwoOwners, TwoSmallPromises, Wrapped, WrongWay,
} from './pictures'

const website = serverOn(4121)

// ---- part 1 ----

const pages = 'File.WriteAllLines("notebook.txt", new[]\n    { "noxud", "noxud", "samo", "noxud", "noxud" });\n'
const allInOne = 'app.MapGet("/free", (string guest) =>\n{\n    int glasses = File.ReadLines("notebook.txt")\n        .Count(line => line == guest);\n    return "free: " + (glasses % 5 == 4);\n});'
const core = 'interface INotebook\n{\n    int GlassesOf(string guest);\n}\nclass Loyalty\n{\n    private readonly INotebook notebook;\n    public Loyalty(INotebook notebook)\n    {\n        this.notebook = notebook;\n    }\n    public bool NextIsFree(string guest) =>\n        notebook.GlassesOf(guest) % 5 == 4;\n}'
const paper = 'class PaperNotebook : INotebook\n{\n    public int GlassesOf(string guest) =>\n        File.ReadLines("notebook.txt")\n            .Count(line => line == guest);\n}'
const layered = '// ---- core: the rule ----\n' + core + '\n\n// ---- storage: the file ----\n' + paper
const layeredDoor = program(
  'app.MapGet("/free", (string guest, Loyalty loyalty) =>\n    "free: " + loyalty.NextIsFree(guest));',
  'builder.Services.AddScoped<INotebook, PaperNotebook>();\nbuilder.Services.AddScoped<Loyalty>();\n',
)
const twoGuests = ['GET /free?guest=noxud', 'GET /free?guest=samo']
const twoAnswers = 'GET /free?guest=noxud -> 200 free: True\nGET /free?guest=samo -> 200 free: False'
const fake = 'class Fake : INotebook\n{\n    private readonly int glasses;\n    public Fake(int glasses) { this.glasses = glasses; }\n    public int GlassesOf(string guest) => glasses;\n}'

const layers: Part = {
  title: { az: 'qatlar: kim kimi tanıyır?', en: 'layers: who knows whom?' },
  paragraphs: [
    {
      az: 'arxitektura proqramın hansı hissələrə bölündüyü və hansı hissənin hansını tanıdığıdır. böyük proqramlarda adətən üç qat (layer) olur: qapı sorğunu alıb cavab verir (endpoint-lər, səhifələr), nüvə (core) evin qaydalarını saxlayır, anbar isə fayl və database ilə işləyir.',
      en: 'architecture is which pieces a program is cut into, and which piece knows about which. bigger programs often have three layers: the door takes requests and answers them (endpoints, pages), the core holds the rules of the house, and the storage works with files and the database.',
    },
    {
      az: 'nümunənin qaydası: hər beşinci stəkan pulsuzdur. dəftərdə (`notebook.txt`) hər stəkan üçün qonağın adı bir sətirdə yazılıb. dörd stəkan içibsə, növbəti pulsuzdur: `glasses % 5 == 4`.',
      en: 'the rule in our example: every fifth glass is free. in the notebook (`notebook.txt`) there is one line with the name of the guest for every glass. after four glasses the next one is free: `glasses % 5 == 4`.',
    },
    {
      az: 'nüvə faylı tanımamalıdır. ona görə `INotebook` interface-i nüvənin özündə durur, `PaperNotebook` isə anbarda onu implement edir. proqram işləyəndə qayda dəftəri çağırır, kodda isə anbar nüvəni tanıyır, nüvə anbarı yox. buna dependency inversion deyilir: asılılığın istiqaməti çevrilib. “dependency injection” isə obyekti constructor-dan verməkdir, biri o birinə kömək edir.',
      en: 'the core should not know the file. so the interface `INotebook` lives in the core, and `PaperNotebook` implements it in the storage. when the program runs, the rule calls the notebook, but in the code the storage knows the core and the core does not know the storage. this is called dependency inversion: the dependency was turned around. “dependency injection” is handing the object in through the constructor, and the two help each other.',
    },
    {
      az: 'interface-in arxasında hansı class-ın duracağını proqramın başlanğıcı həll edir: `Program.cs`-dəki service siyahısı. böyük proqramda hər qat adətən ayrıca project olur, project isə yalnız ona qoşulan project-ləri görür. onda səhv istiqaməti compiler özü tutur.',
      en: 'which class stands behind the interface is decided where the program starts: on the service list in `Program.cs`. in a bigger program each layer is often a project of its own, and a project only sees the projects it has a reference to. then the compiler itself catches a wrong direction.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz pulsuz çay qaydasını harada saxlasın?', en: 'where should nərgiz keep the rule about the free tea?' },
  choices: [
    {
      label: { az: 'hamısı qapıda', en: 'all of it at the door' },
      mood: 'calm',
      says: { az: 'dəftər, qayda, qapı: hamısı bir cibimdə.', en: 'notebook, rule, door: all in one pocket.' },
      example: website(program(allInOne), twoGuests, twoAnswers, { files: pages, shown: allInOne }),
      meaning: {
        az: 'işləyir, balaca proqram üçün də pis deyil. amma qaydanı yoxlamaq üçün server açmalı və fayl hazırlamalısan, ikinci səhifəyə də lazım olsa, qaydanı köçürəcəksən.',
        en: 'it works, and for a small program that is fine. but to check the rule you have to open a server and prepare a file, and when a second page needs the rule, you will copy it.',
      },
      Picture: OneRoom,
    },
    {
      label: { az: 'üç qat', en: 'three layers' },
      mood: 'smug',
      says: { az: 'hərəyə öz otağı. qapını da döyüb gir.', en: 'a room for each. and knock before you enter.' },
      example: website(layeredDoor + '\n\n' + layered, twoGuests, twoAnswers, { files: pages, shown: layered }),
      meaning: {
        az: 'cavab eynidir, amma `Loyalty`-də nə fayl var, nə sorğu. dəftəri sabah database-ə köçürsən, yeni class yazıb siyahıda bir sətri dəyişəcəksən. qapı və service siyahısı “bütün fayl”-dadır, bir faylda üç qatı şərhlərlə ayırmışıq.',
        en: 'the answers are the same, but `Loyalty` knows no file and no request. if the notebook moves to a database tomorrow, you write a new class and change one line on the list. the door and the service list are in “the whole file”, and in this one file only comments separate the layers.',
      },
      Picture: ThreeRooms,
    },
    {
      label: { az: 'qayda tək', en: 'the rule alone' },
      mood: 'happy',
      says: { az: 'dəftər uydurmadır, qayda əsl. bəs edir.', en: 'the notebook is made up, the rule is real.' },
      example: csharp('var four = new Loyalty(new Fake(4));\nvar three = new Loyalty(new Fake(3));\nConsole.WriteLine(four.NextIsFree("dolma"));\nConsole.WriteLine(three.NextIsFree("dolma"));\n\n' + fake, 'True\nFalse', '\n\n' + core),
      meaning: {
        az: 'server də, fayl da yoxdur, nüvə isə olduğu kimidir. saxta dəftəri “dependency injection” dərsindən tanıyırsan. qayda hər şeydən ayrı olanda onu bir anda yoxlayırsan.',
        en: 'there is no server and no file, and the core is the same as before. you know fakes from the lesson “dependency injection”. when a rule stands apart from everything else, you can check it in a moment.',
      },
      Picture: RuleAlone,
    },
    {
      label: { az: 'nüvə anbarı çağırır', en: 'the core calls the storage' },
      mood: 'furious',
      says: { az: 'mətbəxdən anbarın divarını sökürsən?!', en: 'you’re tearing down the wall to the storage?!' },
      example: csharp('class Loyalty\n{\n    private readonly PaperNotebook notebook =\n        new PaperNotebook();\n\n    public bool NextIsFree(string guest) =>\n        notebook.GlassesOf(guest) % 5 == 4;\n}', "error CS0246: The type or namespace name 'PaperNotebook' could not be found (are you missing a using directive or an assembly reference?)", '\n\nclass Program { static void Main() { } }'),
      meaning: {
        az: 'nüvə project-i anbara qoşulmayıb, ona görə `PaperNotebook` adını tanımır. (iki project açmadıq: bu faylda o class yoxdur, compiler isə eyni sözü deyir.) xətanı susdurmaq üçün anbarı nüvəyə qoşma, nüvəyə interface yaz.',
        en: 'the project of the core has no reference to the storage, so it does not know the name `PaperNotebook`. (we did not make two projects: the class is not in this file, and the compiler says the same thing.) don’t silence the error with a reference to the storage, write an interface in the core.',
      },
      Picture: WrongWay,
    },
  ],
}

// ---- part 2 ----

const evening = 'var prices = new List<int> { 3, 3, 4 };\nvar till = new Till();\nConsole.WriteLine(till.Bill(prices));\nConsole.WriteLine(till.Report(prices));'
const till = (sum: string) => `class Till\n{\n    int Total(List<int> prices) => ${sum};\n\n    public string Bill(List<int> prices) =>\n        "guest pays " + Total(prices);\n    public string Report(List<int> prices) =>\n        "we earned " + Total(prices);\n}`
const twoPapers = 'class Bill\n{\n    public string Text(List<int> prices) =>\n        "guest pays " + prices.Sum();\n}\nclass Report\n{\n    public string Text(List<int> prices) =>\n        "we earned " + (prices.Sum() - 3);\n}'

const oneReason: Part = {
  title: { az: 'S: dəyişmək üçün bir səbəb', en: 'S: one reason to change' },
  paragraphs: [
    {
      az: 'SOLID beş qaydanın baş hərfləridir. onların bir məqsədi var: bir yeri dəyişəndə başqa yer sınmasın. birincisi single responsibility-dir: class-ın dəyişmək üçün bir səbəbi olsun.',
      en: 'SOLID are the first letters of five principles. they share one goal: when you change one place, another one should not break. the first is the single responsibility principle: a class should have one reason to change.',
    },
    {
      az: '“bir iş” bir method demək deyil. sual belədir: bu class-ın dəyişməsini kim istəyə bilər? qonağın hesabını qonaqlar, gecənin hesabatını isə müdir dəyişdirmək istəyir. iki ayrı adamdırsa, class da iki olsun.',
      en: '“one job” does not mean one method. the question is: who could ask for a change in this class? guests ask about their bill, and the boss asks about the report of the night. two different people, so two classes.',
    },
    {
      az: 'nümunədə `Total` ikisinə də xidmət edir. müdir deyir: hesabatdan qəndin pulunu, 3 manatı çıx.',
      en: 'in the example, `Total` serves both. the boss says: take the 3 manat for the sugar out of the report.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran həm hesaba baxır, həm hesabata. nə dəyişir?', en: 'kamran looks at the bill and at the report. what changes?' },
  choices: [
    {
      label: { az: 'müdirdən əvvəl', en: 'before the boss came' },
      mood: 'calm',
      says: { az: 'iki kağız, bir rəqəm. hələlik şübhə yoxdur.', en: 'two papers, one number. no suspicion so far.' },
      example: csharp(evening + '\n\n' + till('prices.Sum()'), 'guest pays 10\nwe earned 10'),
      meaning: {
        az: 'iki kağız təsadüfən eyni cəmi göstərir, ona görə `Total` bir dəfə yazılıb. problem hələ görünmür.',
        en: 'the two papers happen to show the same sum, so `Total` was written once. the problem is not visible yet.',
      },
      Picture: SharedTotal,
    },
    {
      label: { az: '`Total`-dan 3 çıxıldı', en: '`Total` minus 3' },
      mood: 'shocked',
      says: { az: 'on manat içdim, yeddi yazılıb?! kimdir bunu edən?!', en: 'i drank for ten and pay seven?! who did this?!' },
      example: csharp(evening + '\n\n' + till('prices.Sum() - 3'), 'guest pays 7\nwe earned 7'),
      meaning: {
        az: 'hesabat düzəldi, qonağın hesabı isə sındı: o, 3 manat az ödəyir. xəta da yoxdur, çünki kod öz işini görür.',
        en: 'the report is right now, but the bill is broken: the guest pays 3 manat too little. there is no error either, the code does what it was told.',
      },
      Picture: BothChanged,
    },
    {
      label: { az: 'iki class', en: 'two classes' },
      mood: 'smug',
      says: { az: 'iki şübhəli, iki otaq. indi danışarlar.', en: 'two suspects, two rooms. now they’ll talk.' },
      example: csharp('var prices = new List<int> { 3, 3, 4 };\nConsole.WriteLine(new Bill().Text(prices));\nConsole.WriteLine(new Report().Text(prices));\n\n' + twoPapers, 'guest pays 10\nwe earned 7'),
      meaning: {
        az: 'hesabat dəyişəndə `Bill`-ə heç kim toxunmur. `prices.Sum()` iki yerdə yazılıb və bu normaldır: bu iki cəm başqa-başqa suallara cavab verir.',
        en: 'when the report changes, nobody touches `Bill`. `prices.Sum()` is written in two places, and that is fine: the two sums answer different questions.',
      },
      Picture: TwoOwners,
    },
  ],
}

// ---- part 3 ----

const ifTill = 'class Till\n{\n    public int Total(int sum, string offer)\n    {\n        if (offer == "goat") { return sum / 2; }\n        if (offer == "windy") { return sum - 2; }\n        return sum;\n    }\n}'
const offers = 'interface IOffer { int Price(int sum); }\n\nclass Till\n{\n    public int Total(int sum, IOffer offer) =>\n        offer.Price(sum);\n}'
const goat = 'class Goat : IOffer\n{\n    public int Price(int sum) => sum / 2;\n}'
const windy = 'class Windy : IOffer\n{\n    public int Price(int sum) => sum - 2;\n}'
const sleepy = 'class Sleepy : IOffer\n{\n    public int Price(int sum) => 1;\n}'

const addDontEdit: Part = {
  title: { az: 'O: köhnəyə toxunma, yanına əlavə et', en: 'O: add next to it, don’t open it' },
  paragraphs: [
    {
      az: 'open/closed: kod genişlənməyə açıq, dəyişməyə bağlı olsun. yəni yeni hal gələndə işləyən class-ı açmırsan, yanına yeni class yazırsan.',
      en: 'open/closed: code should be open for extension and closed for modification. so when a new case comes, you don’t open a class that works, you write a new one next to it.',
    },
    {
      az: 'kassada hər endirim bir `if`-dir. hər yeni endirim üçün `Till` açılır, köhnə endirimlər də hər dəfə risk altına düşür. əvəzində endirim interface olur: `IOffer`. `Till` yalnız `Price`-ı çağırır, hesabı endirimin özü bilir.',
      en: 'at our till every offer is an `if`. for every new offer the `Till` is opened, and the old offers are at risk each time. instead, the offer becomes an interface: `IOffer`. the `Till` only calls `Price`, and each offer knows its own sum.',
    },
    {
      az: 'bu həllin adı var: strategy pattern. bir işin bir neçə üsulu varsa, hər üsul öz class-ında durur və kənardan verilir. nə vaxt lazımdır? hallar doğrudan artanda. ömründə iki halı olan yerdə `if` daha aydındır.',
      en: 'this solution has a name: the strategy pattern. when one job can be done in several ways, each way gets its own class and is handed in from outside. when do you need it? when the cases really keep coming. where there will only ever be two, an `if` is clearer.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'cəm 10 manatdır. lalə endirimi necə versin?', en: 'the sum is 10 manat. how does lalə give the discount?' },
  choices: [
    {
      label: { az: '`if`-lər', en: 'a pile of `if`s' },
      mood: 'crying',
      says: { az: 'yuxulu qonağa endirim demişdim axı! hanı?!', en: 'i promised the sleepy guest an offer! where is it?!' },
      example: csharp('var till = new Till();\nConsole.WriteLine(till.Total(10, "goat"));\nConsole.WriteLine(till.Total(10, "windy"));\nConsole.WriteLine(till.Total(10, "sleepy"));\n\n' + ifTill, '5\n8\n10'),
      meaning: {
        az: '`"sleepy"` üçün `if` yazılmayıb, qonaq səssizcə tam qiymət ödəyir. düzəltmək üçün işləyən `Till`-i açmalıyıq.',
        en: 'there is no `if` for `"sleepy"`, so that guest silently pays the full price. to fix it, we have to open the `Till` that already works.',
      },
      Picture: PileOfIfs,
    },
    {
      label: { az: 'yeni class', en: 'a new class' },
      mood: 'happy',
      says: { az: 'yeni endirim, yeni kart! kassaya dəymədim!', en: 'new offer, new card! i never touched the till!' },
      example: csharp('var till = new Till();\nConsole.WriteLine(till.Total(10, new Goat()));\nConsole.WriteLine(till.Total(10, new Windy()));\nConsole.WriteLine(till.Total(10, new Sleepy()));\n\n' + sleepy, '5\n8\n1', '\n\n' + offers + '\n\n' + goat + '\n\n' + windy),
      meaning: {
        az: '`Sleepy` əlavə olundu, qalan hər şey “bütün fayl”-da olduğu kimi qalıb. endirimi unutmaq da çətinləşdi: `Sleepy` class-ı olmasa, kod compile olunmaz.',
        en: '`Sleepy` was added, and all the rest stayed as it was, in “the whole file”. it is also harder to forget one: without a class `Sleepy` the code does not compile.',
      },
      Picture: NewCard,
    },
    {
      label: { az: 'iki endirim birdən', en: 'two offers at once' },
      mood: 'shocked',
      says: { az: 'eyni iki kart, amma biri 3, biri 4?!', en: 'the same two cards, but 3 here and 4 there?!' },
      example: csharp('IOffer[] first = { new Goat(), new Windy() };\nIOffer[] second = { new Windy(), new Goat() };\nConsole.WriteLine(TotalOf(first));\nConsole.WriteLine(TotalOf(second));\n\nint TotalOf(IOffer[] offers)\n{\n    int sum = 10;\n    foreach (var offer in offers)\n    {\n        sum = offer.Price(sum);\n    }\n    return sum;\n}', '3\n4', '\n\n' + offers.split('\n')[0] + '\n\n' + goat + '\n\n' + windy),
      meaning: {
        az: 'class-lar düzdür, amma sıra da qaydanın bir hissəsidir: 10 / 2 - 2 = 3, (10 - 2) / 2 = 4. pattern bu qərarı sənin yerinə vermir.',
        en: 'the classes are right, but the order is part of the rule too: 10 / 2 - 2 = 3, and (10 - 2) / 2 = 4. a pattern does not make that decision for you.',
      },
      Picture: OrderOfOffers,
    },
  ],
}

// ---- part 4 ----

const maker = 'interface ITeaMaker\n{\n    string Boil();\n    string Whistle();\n}'
const samovarOf = (names: string) => `class Samovar : ${names}\n{\n    public string Boil() => "samovar boils";\n    public string Whistle() => "samovar whistles";\n}`
const brokenPan = 'class Pan : ITeaMaker\n{\n    public string Boil() => "pan boils";\n    public string Whistle() =>\n        throw new NotSupportedException("no whistle");\n}'
const loop = 'foreach (var maker in kitchen)\n{\n    Console.WriteLine(maker.Whistle());\n}'
const small = 'interface IBoiler { string Boil(); }\ninterface IWhistler { string Whistle(); }\n\n' + samovarOf('IBoiler, IWhistler') + '\nclass Pan : IBoiler\n{\n    public string Boil() => "pan boils";\n}'

const promises: Part = {
  title: { az: 'L və I: verdiyin sözü tut, artığını vermə', en: 'L and I: keep your promises, and make small ones' },
  paragraphs: [
    {
      az: 'interface söz verməkdir. L, yəni Liskov substitution deyir: sözü verən hər class onu doğrudan tutmalıdır. çağıran kod arxada kimin durduğunu bilmir və sürprizlə qarşılaşmamalıdır. söz verib `NotSupportedException` atmaq sözü pozmaqdır. miras alan class üçün də belədir: o, əsas class-ın yerinə qoyulanda çağıran kod düz işləməyə davam etməlidir.',
      en: 'an interface is a promise. L, the Liskov substitution principle, says: every class that makes the promise has to keep it. the calling code does not know who stands behind the interface, and it should not be surprised. to promise and then throw a `NotSupportedException` is to break your word. the same goes for a class that inherits: when it stands in for its base class, the calling code has to go on working.',
    },
    {
      az: 'I, yəni interface segregation belə sözlərin niyə pozulduğunu izah edir: interface çox şey istəyir. `ITeaMaker` həm qaynatmaq, həm fit çalmaq istəyir, qazan isə fit çala bilmir. böyük interface-i balacalara böl, hər class bacardığını imzalasın.',
      en: 'I, the interface segregation principle, explains why such promises get broken: the interface asks for too much. `ITeaMaker` wants boiling and whistling, but a pan can’t whistle. cut a big interface into small ones, and let every class sign what it can do.',
    },
    {
      az: 'beşinci hərf D isə dependency inversion-dır, onu birinci hissədə gördün: qayda fayla yox, interface-ə bağlanır.',
      en: 'the fifth letter, D, is dependency inversion, and you saw it in part one: the rule depends on an interface and not on a file.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo mətbəxdəkilərə fit çaldırır. kim söz verib?', en: 'samo makes the kitchen whistle. who promised to?' },
  choices: [
    {
      label: { az: 'tək samovar', en: 'only the samovar' },
      mood: 'loving',
      says: { az: 'fışşş… bu, mənim mahnımdır.', en: 'fsssh… this is my song.' },
      example: csharp('var kitchen = new List<ITeaMaker>\n{\n    new Samovar()\n};\n' + loop, 'samovar whistles', '\n\n' + maker + '\n\n' + samovarOf('ITeaMaker')),
      meaning: {
        az: 'samovar həm qaynadır, həm fit çalır. `ITeaMaker` onun üçün yazılıb, ona görə problem görünmür.',
        en: 'the samovar boils and whistles. `ITeaMaker` was written with the samovar in mind, so you see no problem.',
      },
      Picture: KeepsPromises,
    },
    {
      label: { az: 'qazan da söz verdi', en: 'the pan promised too' },
      mood: 'shocked',
      says: { az: 'qazan, bacarmırsansa, niyə imza atdın?!', en: 'pan, why did you sign if you can’t?!' },
      example: csharp('var kitchen = new List<ITeaMaker>\n{\n    new Samovar(),\n    new Pan()\n};\n' + loop + '\n\n' + brokenPan, 'samovar whistles\nUnhandled exception. System.NotSupportedException: no whistle', '\n\n' + maker + '\n\n' + samovarOf('ITeaMaker')),
      meaning: {
        az: 'compiler razı qaldı, çünki method yazılıb. dövr isə qazana çatanda proqram dayandı: L pozulub.',
        en: 'the compiler was happy, because the method is there. but when the loop came to the pan, the program stopped: L is broken.',
      },
      Picture: BrokenPromise,
    },
    {
      label: { az: 'iki balaca interface', en: 'two small interfaces' },
      mood: 'smug',
      says: { az: 'qazan xora düşmədi. qulağım dincəldi.', en: 'the pan is not in the choir. my ears thank you.' },
      example: csharp('var kitchen = new List<IWhistler>\n{\n    new Samovar(),\n    new Pan()\n};\n\n' + small, "error CS1950: The best overloaded Add method 'List<IWhistler>.Add(IWhistler)' for the collection initializer has some invalid arguments\nerror CS1503: Argument 1: cannot convert from 'Pan' to 'IWhistler'"),
      meaning: {
        az: 'eyni səhv indi qonaq gəlməmiş tutulur. ikinci sətri oxu: `Pan` heç vaxt fit çalmağa söz verməyib. onu siyahıdan çıxarsan, kod compile olunar.',
        en: 'the same mistake is now caught before any guest arrives. read the second line: `Pan` never promised to whistle. take it off the list and the code compiles.',
      },
      Picture: TwoSmallPromises,
    },
  ],
}

// ---- part 5 ----

const watched = 'class WatchedNotebook : INotebook\n{\n    private readonly INotebook inner;\n    public WatchedNotebook(INotebook inner)\n    {\n        this.inner = inner;\n    }\n\n    public int GlassesOf(string guest)\n    {\n        Console.WriteLine("asked about " + guest);\n        return inner.GlassesOf(guest);\n    }\n}'
const noted = (name: string) => `app.Use(async (context, next) =>\n{\n    Console.WriteLine("${name}");\n    await next(context);\n});`

const patterns: Part = {
  title: { az: 'pattern: tanış problemin adı olan həlli', en: 'a pattern: a known answer with a name' },
  paragraphs: [
    {
      az: 'design pattern tez-tez rast gəlinən problemin sınanmış həllidir. o, hazır kod və ya package deyil, fikirdir. ən böyük xeyri addır: “burada decorator var” deyirsən, yoldaşın bir səhifə izahsız başa düşür.',
      en: 'a design pattern is a proven answer to a problem that keeps coming back. it is an idea, and not a package or finished code. its name is worth the most: you say “there is a decorator here”, and your teammate understands without a page of explanation.',
    },
    {
      az: 'decorator obyekti eyni interface-li başqa obyektə bürüyür: o, öz işini görür, sonra içindəkini çağırır. köhnə class dəyişmir. chain of responsibility sorğunu zəncirlə ötürür, hər halqa ya cavab verir, ya növbətini çağırır: middleware pipeline-ı elə qurulub.',
      en: 'a decorator wraps an object in another one with the same interface: it does its own small job and then calls the one inside. the old class does not change. chain of responsibility passes a request along a chain, and every link either answers or calls the next one: the middleware pipeline is built like this.',
    },
    {
      az: 'factory obyekt yaratmağı öz üzərinə götürür. ASP.NET Core-da `IHttpClientFactory` başqa serverə sorğu göndərən `HttpClient`-ləri belə verir, ünvan kimi ayarları isə bir yerdə, başlanğıcda yazırsan.',
      en: 'a factory takes over the making of objects. in ASP.NET Core `IHttpClientFactory` hands out `HttpClient` objects, which send requests to other servers, and settings like the address are written once, at the start.',
    },
    {
      az: 'başqalarını da artıq işlətmisən. MVC ekranı məlumatdan ayıran pattern-dir. Entity Framework-ün `DbContext`-i isə öz sənədində iki pattern-in birləşməsi adlanır: repository (məlumatın qapısı) və unit of work (dəyişiklikləri bir yerdə yazmaq). ona görə hər layihədə `DbContext`-in üstünə öz repository-ni yazmaq məcburi deyil.',
      en: 'you have used others already. MVC is a pattern that keeps the screen apart from the data. and the documentation of `DbContext` in Entity Framework calls it a combination of two patterns: repository (the door to the data) and unit of work (saving changes together). so you don’t have to put a repository of your own on top of `DbContext` in every project.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri üç pattern-in içindən əsib keçir. hansından başlasın?', en: 'xəzri blows through three patterns. which one first?' },
  choices: [
    {
      label: same('decorator'),
      mood: 'smug',
      says: { az: 'dəftəri küləyə bükdüm. içi yerindədir!', en: 'i wrapped the notebook in wind. it’s still inside!' },
      example: csharp('INotebook notebook =\n    new WatchedNotebook(new Fake(4));\nvar loyalty = new Loyalty(notebook);\nConsole.WriteLine(loyalty.NextIsFree("noxud"));\n\n' + watched, 'asked about noxud\nTrue', '\n\n' + core + '\n\n' + fake),
      meaning: {
        az: '`Loyalty` də, içəridəki dəftər də dəyişmədi, amma indi hər sual qeyd olunur. növbəti dərsin mövzusu caching çox vaxt məhz belə, decorator kimi qoşulur.',
        en: 'neither `Loyalty` nor the notebook inside has changed, but now every question is noted. caching, the subject of the next lesson, is often added like this, as a decorator.',
      },
      Picture: Wrapped,
    },
    {
      label: same('factory'),
      mood: 'happy',
      says: { az: 'ünvanı bir dəfə dedim, indi hər dəfə tapır!', en: 'i gave the address once, and now it always finds it!' },
      example: website(
        program('app.MapGet("/tea", () => "hot tea");\napp.MapGet("/order", async (IHttpClientFactory factory) =>\n{\n    var kitchen = factory.CreateClient("kitchen");\n    return "here: " + await kitchen.GetStringAsync("/tea");\n});', 'builder.Services.AddHttpClient("kitchen", client =>\n{\n    client.BaseAddress =\n        new Uri("http://localhost:4121");\n});\n'),
        ['GET /order'], 'GET /order -> 200 here: hot tea',
        { shown: 'builder.Services.AddHttpClient("kitchen", client =>\n{\n    client.BaseAddress =\n        new Uri("http://localhost:4121");\n});\nvar app = builder.Build();\n\napp.MapGet("/tea", () => "hot tea");\napp.MapGet("/order", async (IHttpClientFactory factory) =>\n{\n    var kitchen = factory.CreateClient("kitchen");\n    return "here: " + await kitchen.GetStringAsync("/tea");\n});' },
      ),
      meaning: {
        az: 'handler ünvanı bilmir, yalnız `"kitchen"` adını deyir. misal qısa olsun deyə mətbəx elə bu serverin özüdür, əslində başqa ünvan olardı. `GetStringAsync` cavabı mətn kimi gətirir.',
        en: 'the handler does not know the address, it only says the name `"kitchen"`. to keep the example short, the kitchen is this same server, and in real life it would be another address. `GetStringAsync` brings the answer as text.',
      },
      Picture: ClientFactory,
    },
    {
      label: same('chain of responsibility'),
      mood: 'calm',
      says: { az: 'birinin yanından keçdim, o birinin də. çay!', en: 'past the first one, past the second. tea!' },
      example: website(program(noted('kamran') + '\n' + noted('samo') + '\n\napp.MapGet("/tea", () => "hot tea");'), ['GET /tea'], 'GET /tea\nkamran\nsamo\n-> 200 hot tea', { notes: 'steps', shown: noted('kamran') + '\n' + noted('samo') + '\n\napp.MapGet("/tea", () => "hot tea");' }),
      meaning: {
        az: 'hər halqa yalnız `next`-i tanıyır, zəncirin uzunluğunu bilmir. yeni halqa əlavə edəndə köhnələri açmırsan: bu həm də O qaydasıdır. kodu “middleware” dərsindən tanıyırsan.',
        en: 'every link only knows its `next` and not how long the chain is. to add a link you don’t open the old ones: that is also the O principle. you know the code from the lesson “middleware”.',
      },
      Picture: Chain,
    },
  ],
}

// ---- part 6 ----

const five = 'interface IOffer { int Price(int sum); }\nclass WindyOffer : IOffer\n{\n    public int Price(int sum) => sum - 2;\n}\ninterface IOfferFactory { IOffer Make(); }\nclass OfferFactory : IOfferFactory\n{\n    public IOffer Make() => new WindyOffer();\n}\nclass Checkout\n{\n    private readonly IOfferFactory factory;\n    public Checkout(IOfferFactory f) { factory = f; }\n    public int Pay(int sum) => factory.Make().Price(sum);\n}'

const tooMuch: Part = {
  title: { az: 'nə vaxt artıqdır?', en: 'when is it too much?' },
  paragraphs: [
    {
      az: 'hər interface və hər class oxuyan üçün bir addım yoldur. onu ödəməyə dəyər, əgər qarşılığında nəsə alırsan: hallar doğrudan artır, ya da arxada fayl, database, saat, başqa server durur və testdə saxtası lazımdır.',
      en: 'every interface and every class is one more step for the reader. it is worth paying when you get something for it: the cases really keep coming, or there is a file, a database, a clock or another server behind it that you want to fake in a test.',
    },
    {
      az: '“bəlkə bir gün lazım olar” kifayət deyil. sadə yaz, ikinci-üçüncü hal gələndə dəyiş. işləyən kodun davranışını saxlayıb quruluşunu yaxşılaşdırmağa refactoring deyilir. SOLID də qanun deyil, sual verməyin yoludur: burada dəyişiklik nəyi sındırar?',
      en: '“we may need it one day” is not enough. write it simply, and change it when the second or third case comes. improving the structure of working code without changing what it does is called refactoring. SOLID is not a law either, it is a way to ask: what would break here after a change?',
    },
    {
      az: 'təkrardan qaçmağın da həddi var. eyni qayda iki yerdədirsə, birləşdir. iki şey təsadüfən oxşayırsa, ayrı qalsın: səhv birləşdirmək təkrardan pisdir.',
      en: 'avoiding repetition has a limit too. when the same rule stands in two places, make it one. when two things only look alike by accident, leave them apart: joining the wrong things is worse than repeating.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'küləkli gündə 2 manat endirim var. noxud nə qursun?', en: 'on windy days there are 2 manat off. what does noxud build?' },
  choices: [
    {
      label: { az: 'bir method', en: 'one method' },
      mood: 'sleepy',
      says: { az: 'bu qədər? bəs mənim möhtəşəm planım?', en: 'that’s it? what about my grand plan?' },
      example: csharp('Console.WriteLine(WindyPrice(10));\n\nint WindyPrice(int sum) => sum - 2;', '8'),
      meaning: {
        az: 'bir hal var, dəyişəcəyi də görünmür. adı aydın olan bir method kifayətdir.',
        en: 'there is one case, and nothing says that it will change. one method with a clear name is enough.',
      },
      Picture: OneLine,
    },
    {
      label: { az: 'beş tip', en: 'five types' },
      mood: 'smug',
      says: { az: 'zavod qurdum! bir endirim buraxır!', en: 'i built a factory! it makes one discount!' },
      example: csharp('var checkout = new Checkout(new OfferFactory());\nConsole.WriteLine(checkout.Pay(10));\n\n' + five, '8'),
      meaning: {
        az: 'cavab eynidir, amma “neçə manat endirimdir?” sualına cavab tapmaq üçün beş tip oxuyursan. pattern-lər düz yazılıb, amma həll etməli problem yoxdur.',
        en: 'the answer is the same, but to find out how big the discount is, you read five types. the patterns are written correctly, there is just no problem for them to solve.',
      },
      Picture: FiveThings,
    },
    {
      label: { az: 'iki dənə 3-ü birləşdir', en: 'join the two 3s' },
      mood: 'shocked',
      says: { az: 'çayı bahalaşdırdım, stol artdı?! mebelçiyəm!', en: 'i raised the price and got a new table?! magic!' },
      example: csharp('Console.WriteLine("tea: " + House.Three);\nConsole.WriteLine("tables: " + House.Three);\n\nclass House\n{\n    // It was 3. Tea got more expensive.\n    public const int Three = 4;\n}', 'tea: 4\ntables: 4'),
      meaning: {
        az: 'çayın qiyməti də, stolların sayı da 3 idi, noxud onları bir dəyişmədə birləşdirdi. qiymət qalxanda stolların sayı da “artdı”. `const` proqram işləyəndə dəyişməyən dəyərdir. bu ikisi ayrı olmalı idi.',
        en: 'the price of tea and the number of tables were both 3, so noxud joined them. when the price went up, the tables “grew” too. a `const` is a value that does not change while the program runs. these two should have stayed apart.',
      },
      Picture: SameNumber,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'core-knows', idea: 'layers',
    question: { az: 'nüvədə `Salary` qaydası var, məbləğlər database-dədir. `ISalaries` interface-i harada durmalıdır?', en: 'the core has a rule `Salary`, and the amounts are in a database. where should the interface `ISalaries` live?' },
    options: [
      { az: 'nüvədə, onu işlədən qaydanın yanında', en: 'in the core, next to the rule that uses it' },
      { az: 'anbarda, database class-ının yanında', en: 'in the storage, next to the database class' },
      { az: 'qapıda, endpoint-lərin yanında', en: 'at the door, next to the endpoints' },
      { az: 'interface lazım deyil, qayda database-i açsın', en: 'nowhere, the rule should open the database' },
    ],
    explanation: {
      az: 'interface nüvədə olanda anbar nüvəni tanıyır, nüvə isə heç kimi. interface anbarda olsaydı, nüvə yenə anbara bağlı qalardı.',
      en: 'with the interface in the core, the storage knows the core, and the core knows nobody. if it lived in the storage, the core would still be tied to the storage.',
    },
  },
  {
    kind: 'output', id: 'fake-rule', idea: 'layers',
    example: csharp('var rule = new Discount(new FakeVisits(12));\nConsole.WriteLine(rule.IsRegular("xezri"));\n\ninterface IVisits { int Of(string guest); }\nclass Discount\n{\n    private readonly IVisits visits;\n    public Discount(IVisits visits)\n    {\n        this.visits = visits;\n    }\n    public bool IsRegular(string guest) =>\n        visits.Of(guest) > 10;\n}\nclass FakeVisits : IVisits\n{\n    private readonly int count;\n    public FakeVisits(int count) { this.count = count; }\n    public int Of(string guest) => count;\n}', 'True'),
    explanation: {
      az: 'saxta obyekt hər ada 12 deyir, 12 > 10 isə doğrudur. qaydanı database-siz yoxladıq.',
      en: 'the fake says 12 for every name, and 12 > 10 is true. we checked the rule without a database.',
    },
  },
  {
    kind: 'choice', id: 'two-people', idea: 'single',
    question: { az: '`Menu` class-ı həm qiymətləri hesablayır, həm menyunun rəngini seçir. aşpaz qiyməti, rəssam rəngi dəyişmək istəyir. hansı qayda pozulur?', en: 'the class `Menu` works out the prices and also picks the colour of the menu. the cook asks for new prices, the painter for new colours. which principle is broken?' },
    options: [
      { az: 'S: dəyişmək üçün iki səbəb var', en: 'S: the class has two reasons to change' },
      { az: 'L: class verdiyi sözü tutmur', en: 'L: the class does not keep its promise' },
      { az: 'D: qayda birbaşa fayla bağlanıb', en: 'D: a rule depends on a file' },
      { az: 'heç biri: class bir dənədir', en: 'none: it is only one class' },
    ],
    explanation: {
      az: 'iki ayrı adam eyni class-ın dəyişməsini istəyir. rəngi dəyişən qiyməti sındıra bilər.',
      en: 'two different people ask for changes in the same class. whoever changes the colour may break the prices.',
    },
  },
  {
    kind: 'output', id: 'offers-in-order', idea: 'open',
    example: csharp('IStep[] steps = { new Double(), new Less() };\nint sum = 5;\nforeach (var step in steps)\n{\n    sum = step.Do(sum);\n}\nConsole.WriteLine(sum);\n\ninterface IStep { int Do(int sum); }\nclass Double : IStep\n{\n    public int Do(int sum) => sum * 2;\n}\nclass Less : IStep\n{\n    public int Do(int sum) => sum - 1;\n}', '9'),
    explanation: {
      az: 'əvvəl 5 * 2 = 10, sonra 10 - 1 = 9. sıra tərsinə olsaydı, 8 çıxardı.',
      en: 'first 5 * 2 = 10, then 10 - 1 = 9. the other way round it would be 8.',
    },
  },
  {
    kind: 'choice', id: 'new-export', idea: 'open',
    question: { az: '`Printer` hesabı hansı formada yazacağını `IFormat`-dan öyrənir. yeni forma, PDF lazım oldu. O qaydası ilə nə edirsən?', en: '`Printer` learns from an `IFormat` how to write the bill. now you need a new format, PDF. what do you do by the O principle?' },
    options: [
      { az: '`IFormat`-ı implement edən `PdfFormat` yazıram', en: 'write a class `PdfFormat` that implements `IFormat`' },
      { az: '`Printer`-in içinə `if (format == "pdf")` yazıram', en: 'write `if (format == "pdf")` inside `Printer`' },
      { az: '`Printer`-i köçürüb adını `PdfPrinter` qoyuram', en: 'copy `Printer` and name the copy `PdfPrinter`' },
      { az: '`IFormat`-a `WritePdf()` method-u əlavə edirəm', en: 'add a method `WritePdf()` to `IFormat`' },
    ],
    explanation: {
      az: 'işləyən `Printer`-ə toxunmursan. `IFormat`-a yeni method yazsan, köhnə formaların hamısı onu da yazmalı olar.',
      en: 'you don’t touch the `Printer` that works. a new method in `IFormat` would have to be written in all the old formats too.',
    },
  },
  {
    kind: 'choice', id: 'penguin', idea: 'promises',
    question: { az: '`IBird`-də `Sing()` və `Fly()` var. `Penguin.Fly()` `NotSupportedException` atır. ən yaxşı düzəliş hansıdır?', en: '`IBird` has `Sing()` and `Fly()`. `Penguin.Fly()` throws a `NotSupportedException`. what is the best repair?' },
    options: [
      { az: '`IBird`-i `ISinger` və `IFlyer`-ə bölmək', en: 'cutting `IBird` into `ISinger` and `IFlyer`' },
      { az: '`Fly()`-ı boş saxlamaq ki, xəta çıxmasın', en: 'leaving `Fly()` empty, so there is no error' },
      { az: 'çağıran yerdə `if (bird is Penguin)` yazmaq', en: 'writing `if (bird is Penguin)` where it is called' },
      { az: 'exception-u `try/catch` ilə udmaq', en: 'swallowing the exception with a `try/catch`' },
    ],
    explanation: {
      az: 'pinqvin yalnız `ISinger`-i imzalayır, uçmağa söz vermir. boş `Fly()` sözü yenə pozur, yalnız səssizcə.',
      en: 'the penguin only signs `ISinger` and never promises to fly. an empty `Fly()` still breaks the promise, only silently.',
    },
  },
  {
    kind: 'choice', id: 'which-pattern', idea: 'patterns',
    question: { az: '`LoudBell` `IBell`-i implement edir və constructor-da başqa bir `IBell` alır. bu hansı pattern-dir?', en: '`LoudBell` implements `IBell` and takes another `IBell` in its constructor. which pattern is this?' },
    example: csharp('IBell bell = new LoudBell(new SmallBell());\nbell.Ring();\n\ninterface IBell { void Ring(); }\nclass SmallBell : IBell\n{\n    public void Ring() => Console.WriteLine("ding");\n}\nclass LoudBell : IBell\n{\n    private readonly IBell inner;\n    public LoudBell(IBell inner) { this.inner = inner; }\n    public void Ring()\n    {\n        Console.WriteLine("attention!");\n        inner.Ring();\n    }\n}', 'attention!\nding'),
    options: [same('decorator'), same('factory'), same('repository'), same('unit of work')],
    explanation: {
      az: 'zəng eyni interface-li başqa zəngə bürünüb: öz sözünü deyir, sonra içindəkini çağırır.',
      en: 'a bell is wrapped in another one with the same interface: it says its own word and then calls the one inside.',
    },
  },
  {
    kind: 'choice', id: 'enough', idea: 'too-much',
    question: { az: 'yoldaşın bir sətirlik hesab üçün interface, factory və üç class yazıb: “bəlkə bir gün lazım olar”. ən yaxşı cavab hansıdır?', en: 'for a one-line sum, your teammate wrote an interface, a factory and three classes: “we may need it one day”. what is the best reply?' },
    options: [
      { az: 'indi sadə yazaq, ikinci hal gələndə dəyişərik', en: 'keep it simple now, change it when a second case comes' },
      { az: 'yaxşıdır, pattern çox olduqca kod yaxşılaşır', en: 'good, the more patterns, the better the code' },
      { az: 'yaxşıdır, SOLID hər hesab üçün interface istəyir', en: 'good, SOLID asks for an interface for every sum' },
      { az: 'pis fikirdir, interface proqramlarda işlədilmir', en: 'bad idea, interfaces are not used in real programs' },
    ],
    explanation: {
      az: 'hər class oxuyan üçün bir addımdır və qarşılığında nəsə verməlidir. interface özü isə pis deyil.',
      en: 'every class is one more step for the reader and has to give something back. there is nothing wrong with interfaces themselves.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-inversion', idea: 'layers',
    question: { az: 'dependency inversion nəyi çevirir?', en: 'what does dependency inversion turn around?' },
    options: [
      { az: 'nüvə anbarı yox, anbar nüvəni tanıyır', en: 'the storage knows the core, not the reverse' },
      { az: 'proqram axırdan əvvələ işləyir', en: 'the program runs from its end to its start' },
      { az: 'database sorğunu özü göndərir', en: 'the database sends the requests itself' },
    ],
    explanation: { az: 'interface nüvədədir, onu anbar implement edir. işləmə sırası dəyişmir.', en: 'the interface is in the core, and the storage implements it. the order in which things run does not change.' },
  },
  {
    kind: 'choice', id: 'k-solid', idea: 'single',
    question: { az: 'SOLID qaydalarının ortaq məqsədi nədir?', en: 'what is the common goal of the SOLID principles?' },
    options: [
      { az: 'bir yeri dəyişəndə başqa yer sınmasın', en: 'a change in one place should not break another' },
      { az: 'proqram daha sürətli işləsin', en: 'the program should run faster' },
      { az: 'class-ların sayı mümkün qədər çox olsun', en: 'there should be as many classes as possible' },
    ],
    explanation: { az: 'onlar kodun quruluşuna aiddir, sürətinə yox. artıq class isə oxumağı çətinləşdirir.', en: 'they are about the structure of the code and not about speed. and extra classes make it harder to read.' },
  },
  {
    kind: 'choice', id: 'k-pattern', idea: 'patterns',
    question: { az: 'design pattern nədir?', en: 'what is a design pattern?' },
    options: [
      { az: 'tez-tez çıxan problemin adı olan həlli', en: 'a named solution to a problem that keeps coming back' },
      { az: 'NuGet-dən yüklənən hazır kod', en: 'finished code that you download from NuGet and call' },
      { az: 'səhifənin rəngləri və şriftləri', en: 'the colours and fonts of a page' },
    ],
    explanation: { az: 'pattern fikirdir, kodunu hər dəfə öz probleminə görə yazırsan.', en: 'a pattern is an idea, and you write its code to fit your own problem.' },
  },
  {
    kind: 'choice', id: 'k-chain', idea: 'patterns',
    question: { az: 'middleware pipeline-ı hansı pattern-ə oxşayır?', en: 'which pattern is the middleware pipeline like?' },
    options: [
      { az: 'chain of responsibility: növbə ilə ötürmək', en: 'chain of responsibility: passing it along' },
      { az: 'strategy: bir işin dəyişən üsulları', en: 'strategy: ways of doing one job that can be swapped' },
      { az: 'factory: obyekti başqasına yaratdırmaq', en: 'factory: letting something else create the object' },
    ],
    explanation: { az: 'hər halqa ya özü cavab verir, ya növbətini çağırır.', en: 'every link either answers itself or calls the next one.' },
  },
]

// ---- mistakes ----

const quietWatch = watched.replace('        return inner.GlassesOf(guest);', '        return 0;')
const askTwice = 'var loyalty = new Loyalty(\n    new WatchedNotebook(new Fake(4)));\nConsole.WriteLine(loyalty.NextIsFree("noxud"));\n\n'
const paid = (report: string) => `var bill = new Bill();\nConsole.WriteLine("bill: " + bill.Total(10));\nConsole.WriteLine("receipt: " + ${report});\n\nclass Bill\n{\n    // The discount was 1. Now it is 2.\n    public int Total(int sum) => sum - 2;\n}`

export const lesson: Lesson = {
  mainIdea: {
    az: 'proqramı elə böl ki, bir qayda dəyişəndə yalnız bir yer dəyişsin, və bölməyi problem doğrudan olanda et.',
    en: 'cut a program into pieces so that a changed rule changes one place, and cut when there really is a problem.',
  },
  opening: {
    cast: { left: 'nergiz', behind: 'samo', right: 'noxud' },
    Props: OneNailProps,
    shots: [
      { seconds: 2.2, speaker: 'noxud', text: { az: 'hər şeyi bir mismardan asmışam! dahiyəm!', en: 'i hung everything on one nail! genius!' }, moods: { noxud: 'smug', samo: 'sleepy' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'mənə ancaq menyu lazımdır.', en: 'i only need the menu.' }, moods: { noxud: 'smug' } },
      { seconds: 1.4, moods: { nergiz: 'shocked', samo: 'shocked', noxud: 'shocked' } },
      { seconds: 2.2, speaker: 'samo', text: { az: 'lampa düşdü. kranım da onunla getdi.', en: 'the lamp fell. my tap went with it.' }, moods: { samo: 'crying', nergiz: 'shocked', noxud: 'calm' } },
      { seconds: 2.2, speaker: 'noxud', text: { az: 'amma mismara bax! yerindədir!', en: 'but look at that nail! still there!' }, moods: { noxud: 'happy', nergiz: 'furious', samo: 'crying' } },
    ],
  },
  parts: [layers, oneReason, addDontEdit, promises, patterns, tooMuch],
  mistakes: [
    {
      title: { az: 'qaydanı web-ə bağlamaq', en: 'tying a rule to the web' },
      wrong: csharp('var loyalty = new Loyalty();\n\nclass Loyalty\n{\n    public bool NextIsFree(HttpContext context) =>\n        context.Request.Query["glasses"] == "4";\n}', "error CS0246: The type or namespace name 'HttpContext' could not be found (are you missing a using directive or an assembly reference?)"),
      right: csharp('var loyalty = new Loyalty();\nConsole.WriteLine(loyalty.NextIsFree(4));\n\nclass Loyalty\n{\n    public bool NextIsFree(int glasses) =>\n        glasses % 5 == 4;\n}', 'True'),
      why: {
        az: 'bu, console proqramıdır, o, `HttpContext`-i tanımır. deməli qaydanı serverdən kənarda işlətmək olmur. qayda stəkanların sayını istəsin, ünvandan oxumaq isə qapının işidir.',
        en: 'this is a console program, and it does not know `HttpContext`. so the rule can’t be used outside a server. let the rule ask for the number of glasses, and leave reading the address to the door.',
      },
    },
    {
      title: { az: 'decorator-da içəridəkini çağırmamaq', en: 'a decorator that forgets the one inside' },
      wrong: csharp(askTwice + quietWatch, 'asked about noxud\nFalse', '\n\n' + core + '\n\n' + fake),
      right: csharp(askTwice + watched, 'asked about noxud\nTrue', '\n\n' + core + '\n\n' + fake),
      why: {
        az: 'qeyd yazıldı, amma sual dəftərə çatmadı, 0 qayıtdı və noxud pulsuz çayını itirdi. decorator öz işini görüb `inner`-i çağırmalı, cavabını da qaytarmalıdır.',
        en: 'the note was written, but the question never reached the notebook, 0 came back, and noxud lost a free tea. a decorator does its own job, then calls `inner` and returns its answer.',
      },
    },
    {
      title: { az: 'bir qaydanı iki yerdə saxlamaq', en: 'keeping one rule in two places' },
      wrong: csharp(paid('(10 - 1)'), 'bill: 8\nreceipt: 9'),
      right: csharp(paid('bill.Total(10)'), 'bill: 8\nreceipt: 8'),
      why: {
        az: 'endirim bir yerdə dəyişdi, köçürülmüş yerdə köhnə qaldı. bu iki rəqəm həmişə eyni olmalıdır, deməli qayda birdir və bir yerdə durmalıdır. ikinci hissədəki hesab və hesabat isə iki ayrı qayda idi.',
        en: 'the discount changed in one place and stayed old in the copy. these two numbers must be the same, so it is one rule and needs one home. the bill and the report of part two were two different rules.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'qapı, nüvə, anbar: qayda nüvədə durur və heç kimi tanımır', en: 'door, core, storage: the rule lives in the core and knows nobody' },
      { az: 'S: class-ın dəyişmək üçün bir səbəbi olsun', en: 'S: a class should have one reason to change' },
      { az: 'O: yeni hal üçün yeni class yaz, işləyəni açma', en: 'O: for a new case write a new class, don’t open the one that works' },
      { az: 'L: verdiyin sözü tut. I: balaca söz ver', en: 'L: keep your promise. I: make small promises' },
      { az: 'D: qayda fayla və ya database-ə yox, interface-ə bağlansın', en: 'D: a rule depends on an interface, not on a file or a database' },
      { az: 'strategy, decorator, factory, chain of responsibility: tanış həllərin adları', en: 'strategy, decorator, factory, chain of responsibility: names of known answers' },
      { az: 'problem yoxdursa, pattern də lazım deyil', en: 'no problem, no pattern' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'hər qonağın kodunda bir dərd var. ona uyğun həlli ver.', en: 'every guest has trouble with their code. serve the answer that fits.' },
    customers: [
      {
        who: 'kamran',
        order: { az: 'müdir üçün `Total`-ı dəyişdim, qonaqların hesabı da dəyişdi!', en: 'i changed `Total` for the boss, and the bills of the guests changed too!' },
        answers: [
          { az: 'hesabı və hesabatı iki class-a ayır', en: 'put the bill and the report into two classes' },
          { az: '`Total`-ı factory ilə yarat, ikisi də oradan alsın', en: 'make `Total` with a factory that both papers use' },
          { az: 'interface-i balacalara böl, hər method-a birini', en: 'cut the interface into small ones, one per method' },
        ],
      },
      {
        who: 'lale',
        order: { az: 'hər həftə yeni endirim gəlir, mən də hər dəfə `Till`-ə bir `if` yazıram.', en: 'a new offer comes every week, and each time i write one more `if` into the `Till`.' },
        answers: [
          { az: 'strategy: hər endirimə öz class-ı', en: 'strategy: a class for every offer' },
          { az: 'decorator: `Till`-i `Till`-ə bürü', en: 'decorator: wrap the `Till` in a `Till`' },
          { az: 'bütün `if`-ləri bir sətrə yığ', en: 'squeeze all the `if`s into one line' },
        ],
      },
      {
        who: 'samo',
        order: { az: 'interface məndən `Fly()` istəyir. mən samovaram.', en: 'the interface wants a `Fly()` from me. i am a samovar.' },
        answers: [
          { az: 'interface-i böl, bacardığını imzala', en: 'cut the interface, and sign what you can do' },
          { az: '`Fly()`-da `NotSupportedException` at', en: 'throw a `NotSupportedException` in `Fly()`' },
          { az: '`Fly()`-ı boş yaz, heç kim bilməz', en: 'leave `Fly()` empty, nobody will notice' },
        ],
      },
      {
        who: 'nergiz',
        order: { az: 'bir sətirlik qaydanı yoxlamaq üçün hər dəfə database açıram. bezdim.', en: 'to check a rule of one line i open a database every time. i’ve had enough.' },
        answers: [
          { az: 'qayda interface istəsin, testdə saxtasını ver', en: 'let the rule ask for an interface, and hand it a fake' },
          { az: 'qaydanı endpoint-in içinə köçür, orada yoxla', en: 'move the rule into the endpoint and check it there' },
          { az: 'qaydanı database class-ına yaz, bir yerdə olsun', en: 'write the rule into the database class, all in one place' },
        ],
      },
      {
        who: 'noxud',
        order: { az: 'dəftərə hər baxanı yazmaq istəyirəm! amma dəftərin class-ına dəymək olmaz!', en: 'i want to note everybody who looks into the notebook! but i can’t touch its class!' },
        answers: [
          { az: 'decorator: dəftəri eyni interface-li class-a bürü', en: 'decorator: wrap it in a class with the same interface' },
          { az: 'strategy: dəftəri iki yerə böl, biri baxanlara', en: 'strategy: cut the notebook in two, one for the readers' },
          { az: 'factory: hər baxan üçün yeni dəftər yaradıb ver', en: 'factory: make a new notebook for everybody who looks' },
        ],
      },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: architectural principles', url: 'https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles' },
    { title: 'Microsoft Learn: common web application architectures and layers', url: 'https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures' },
    { title: 'MSDN Magazine: the dangers of violating SOLID principles in C#', url: 'https://learn.microsoft.com/en-us/archive/msdn-magazine/2014/may/csharp-best-practices-dangers-of-violating-solid-principles-in-csharp' },
    { title: 'Microsoft Learn: HTTP requests with IHttpClientFactory', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/http-requests?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: DbContext, unit of work and repository', url: 'https://learn.microsoft.com/en-us/dotnet/api/microsoft.entityframeworkcore.dbcontext?view=efcore-10.0' },
  ],
}
