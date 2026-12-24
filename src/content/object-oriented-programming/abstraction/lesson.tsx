import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  Choir, DrinkProps, FakePlugged, JuiceForgot, JuiceForgotQuietly, KettlePlugged, NobodyKnowsWhat, NoFieldInContract, OnlySamoFits,
  ParentAndContract, RealTea, SamoPlugged, SamoSigned, SharedPart, SharedPrice, SignedButSilent, TeaAnswers, TooGeneral, TwoContracts,
  TwoParents,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const drinkClass = (word: string) => `${word}class Drink\n{\n    public int Sugar = 1;\n}`

const abstractClass: Part = {
  title: { az: '`abstract class`: obyekt yalnız törəmələrindən yaranır', en: '`abstract class`: only its derived classes make objects' },
  paragraphs: [
    {
      az: 'abstraction vacib olanı göstərib təfərrüatı gizlətməkdir. çay istəyənə kranı göstərirsən, içəridəki boruları yox. C#-da bunun iki aləti var: abstract class və interface.',
      en: 'abstraction means showing what matters and hiding the details. you show a guest the tap, not the pipes inside. C# has two tools for it: the abstract class and the interface.',
    },
    {
      az: 'bəzi class-lar çox ümumidir. rəfdə “içməli bir şey” adlı məhsul yoxdur: çay var, şirə var. belə class-ın qabağına `abstract` yazırsan və compiler ondan `new` ilə obyekt yaratmağa qoymur.',
      en: 'some classes are too general. there is no “drink” on the shelf: there is tea, and there is juice. you write `abstract` in front of such a class, and the compiler does not let anyone make an object of it with `new`.',
    },
    {
      az: 'tip kimi isə işləyir: `Drink` dəyişəni, `List<Drink>` siyahısı olur, içinə `Drink`-dən miras alan class-ların obyektləri düşür. miras qalan field və method-lar da yerindədir.',
      en: 'as a type it still works: you can have a `Drink` variable or a `List<Drink>`, and put objects of the derived classes into them. the inherited fields and methods are there as well.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'kamran “içməli bir şey” istəyib. noxud nə gətirsin?', en: 'kamran ordered “a drink”. what should noxud bring?' },
  choices: [
    {
      label: { az: 'adi class, `new Drink()`', en: 'plain class, `new Drink()`' },
      mood: 'smug',
      says: { az: 'buyur, içməli bir şey. nədir? bilmirəm, içilir də!', en: 'here, a drink. what kind? no idea. a drink!' },
      example: csharp('Drink one = new Drink();\nConsole.WriteLine(one.Sugar);\n\n' + drinkClass(''), '1'),
      meaning: {
        az: 'compiler etiraz etmədi və heç kimə lazım olmayan bir obyekt yarandı: bir qəndi olan “nəsə”.',
        en: 'the compiler did not mind, and now there is an object that nobody needs: “something” with one sugar.',
      },
      Picture: NobodyKnowsWhat,
    },
    {
      label: { az: '`abstract`, `new Drink()`', en: '`abstract`, `new Drink()`' },
      mood: 'shocked',
      says: { az: 'mətbəx geri qaytardı: “adını de!”', en: 'the kitchen sent me back: “which one?!”' },
      example: csharp('Drink one = new Drink();\nConsole.WriteLine(one.Sugar);\n\n' + drinkClass('abstract '), "error CS0144: Cannot create an instance of the abstract type or interface 'Drink'"),
      meaning: {
        az: 'bir söz əlavə olundu və səhv proqram işləməmiş tutuldu. “abstract type” elə `abstract` yazılmış tip deməkdir.',
        en: 'one more word, and the mistake is caught before the program even runs. an “abstract type” is a type with the word `abstract`.',
      },
      Picture: TooGeneral,
    },
    {
      label: { az: '`abstract`, `new Tea()`', en: '`abstract`, `new Tea()`' },
      mood: 'happy',
      says: { az: 'çay! bax, bunu içmək olar.', en: 'tea! now that is something you can drink.' },
      example: csharp('Drink one = new Tea();\nConsole.WriteLine(one.Sugar);\n\n' + drinkClass('abstract ') + '\nclass Tea : Drink\n{\n}', '1'),
      meaning: {
        az: '`Tea` abstract deyil, ona görə obyekti yaranır. `Sugar` ona abstract class-dan miras qalıb.',
        en: '`Tea` is not abstract, so you can make an object of it. it inherited `Sugar` from the abstract class.',
      },
      Picture: RealTea,
    },
  ],
}

const serveClasses = (base: string, tea: string) =>
  `abstract class Drink\n{\n${base}\n}\n${tea}`
const abstractServe = '    public abstract string Serve();'
const teaServes = 'class Tea : Drink\n{\n    public override string Serve() => "glass";\n}'

const abstractMethod: Part = {
  title: { az: '`abstract` method: cavabını sən yazmalısan', en: 'an `abstract` method: you have to answer' },
  paragraphs: [
    {
      az: 'hər `Drink` süfrəyə verilir, amma necə? `Drink` bunu bilmir, `Tea` bilir. onda `Drink`-də yalnız sualı yazırsan: `public abstract string Serve();`. gövdəsi, yəni `{ }` hissəsi yoxdur, nöqtəli vergüllə bitir.',
      en: 'every drink gets served, but how? `Drink` does not know, `Tea` does. so in `Drink` you only write the question: `public abstract string Serve();`. it has no body, meaning no `{ }`, and ends with a semicolon.',
    },
    {
      az: 'özü abstract olmayan hər derived class buna `override` ilə cavab yazmalıdır, yoxsa compile olunmur. `virtual`-dan fərqi budur: `virtual`-ın hazır cavabı var, dəyişmək istəyə bağlıdır. `abstract`-ın cavabı yoxdur, yazmaq məcburidir.',
      en: 'every derived class that is not abstract itself has to answer it with `override`, or the program does not compile. that is the difference to `virtual`: a `virtual` method has an answer already, and changing it is up to you. an `abstract` one has none, and you must write it.',
    },
    {
      az: 'class-da bircə `abstract` method varsa, class-ın özü də `abstract` olmalıdır. yanında adi field və method-lar da ola bilər.',
      en: 'if a class has even one `abstract` method, the class itself has to be `abstract` too. it may have ordinary fields and methods as well.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə hər `Drink`-dən soruşur: səni nədə verim?', en: 'lalə asks every drink: what do i serve you in?' },
  choices: [
    {
      label: { az: 'çay cavab verir', en: 'the tea answers' },
      mood: 'happy',
      says: { az: 'stəkanda! elə bilirdim.', en: 'in a glass! i knew it.' },
      example: csharp('Drink one = new Tea();\nConsole.WriteLine(one.Serve());\n\n' + serveClasses(abstractServe, teaServes), 'glass'),
      meaning: {
        az: 'çağırış `Drink` dəyişəni ilədir, cavab `Tea`-dən gəlir. bu, polymorphism-dir, hazır cavab isə heç yoxdur.',
        en: 'the call goes through a `Drink` variable, and the answer comes from `Tea`. that is polymorphism, only this time without a ready answer.',
      },
      Picture: TeaAnswers,
    },
    {
      label: { az: 'şirə unudub', en: 'the juice forgot' },
      mood: 'furious',
      says: { az: 'şirə, cavab ver! bir addım da getmirik!', en: 'juice, answer me! nobody moves until you do!' },
      example: csharp('Drink one = new Juice();\nConsole.WriteLine(one.Serve());\n\n' + serveClasses(abstractServe, 'class Juice : Drink\n{\n}'), "error CS0534: 'Juice' does not implement inherited abstract member 'Drink.Serve()'"),
      meaning: {
        az: 'compiler deyir: `Juice` miras aldığı `Drink.Serve()`-ə cavab yazmayıb. unutmaq mümkün deyil.',
        en: 'the compiler says that `Juice` did not write an answer for the `Drink.Serve()` it inherited. there is no way to forget it.',
      },
      Picture: JuiceForgot,
    },
    {
      label: { az: '`virtual` olsaydı', en: 'if it were `virtual`' },
      mood: 'crying',
      says: { az: 'şirə susdu, mən də ovcuma tökdüm…', en: 'the juice said nothing, so i used my hands…' },
      example: csharp('Drink one = new Juice();\nConsole.WriteLine(one.Serve());\n\n' + serveClasses('    public virtual string Serve() => "?";', 'class Juice : Drink\n{\n}'), '?'),
      meaning: {
        az: 'kod compile olundu, çünki `virtual`-ın hazır cavabı var. `Juice` unudulub, bunu isə yalnız ekranda görürük.',
        en: 'the code compiled, because `virtual` has an answer ready. `Juice` was forgotten, and we only find out on the screen.',
      },
      Picture: JuiceForgotQuietly,
    },
    {
      label: { az: 'ortaq hissə `Drink`-də', en: 'the shared part in `Drink`' },
      mood: 'smug',
      says: { az: '“buyur” deməyi hamıya bir dəfə öyrətdim.', en: 'i taught all of them “here you go” just once.' },
      example: csharp('Drink one = new Tea();\nConsole.WriteLine(one.Bring());\n\n' + serveClasses(`${abstractServe}\n    public string Bring()\n    {\n        return "here: " + Serve();\n    }`, teaServes), 'here: glass'),
      meaning: {
        az: '`Bring` adi method-dur, `Drink`-də bir dəfə yazılıb. içində `Serve()`-i çağırır, cavabını isə hər derived class özü verir.',
        en: '`Bring` is an ordinary method, written once in `Drink`. inside it calls `Serve()`, and every drink gives its own answer to that.',
      },
      Picture: SharedPart,
    },
  ],
}

const singer = 'interface ISinger\n{\n    string Sing();\n}'
const singingSamo = 'class Samovar : ISinger\n{\n    public string Sing() => "wheee";\n}'

const interfaces: Part = {
  title: { az: 'interface: nə bacarırsan?', en: 'an interface: what can you do?' },
  paragraphs: [
    {
      az: 'samovar da oxuyur, keçi də. bunlar qohum deyil, ortaq base class da uydurmaq istəmirik. interface müqavilə kimidir: “kim imza atırsa, `Sing()`-i olmalıdır”. necə oxumağı hərə özü yazır.',
      en: 'the samovar sings, and so does the goat. they are not related, and we don’t want to invent a common base class. an interface is like a contract: “whoever signs must have a `Sing()`”. how to sing is up to each of them.',
    },
    {
      az: '`interface ISinger` yazılır, adı adətən `I` ilə başlayır. class onu `:`-dən sonra yazır. method-un qabağına `public` lazımdır, `override` isə lazım deyil: burada əvəz etməyə heç nə yox idi.',
      en: 'you write `interface ISinger`, and by habit the name starts with an `I`. a class puts it after the `:`. the method needs `public` in front, but no `override`: there was nothing to replace.',
    },
    {
      az: 'interface də tipdir: `ISinger` dəyişəni və ya array-i olur, `new ISinger()` isə olmur. bir class bir neçə interface götürə bilər, vergüllə. base class da varsa, o, birinci yazılır. `using` ilə işlətdiyimiz `IDisposable` də interface-dir, yəni verilən söz: “məndə `Dispose()` var”.',
      en: 'an interface is a type too: you can have an `ISinger` variable or array, but not a `new ISinger()`. one class can take several interfaces, with commas. if there is a base class as well, it comes first. the `IDisposable` we met with `using` is an interface too, the promise “i have a `Dispose()`”.',
    },
  ],
  who: 'samo',
  tryIt: { az: '404-ün xoruna yazılmaq istəyirik:', en: 'we want to join the choir of 404:' },
  choices: [
    {
      label: { az: 'imza at və oxu', en: 'sign and sing' },
      mood: 'happy',
      says: { az: 'fiiiit! bu, si bemol idi.', en: 'wheee! that was a b flat.' },
      example: csharp('ISinger one = new Samovar();\nConsole.WriteLine(one.Sing());\n\n' + singer + '\n' + singingSamo, 'wheee'),
      meaning: {
        az: '`ISinger` nə istəyirsə, `Samovar`-da var. buna “interface-i implement edir” deyirlər. ona görə samovar `ISinger` dəyişəninə girir.',
        en: '`Samovar` does what `ISinger` asks for. people say that it implements the interface. that is why it fits into an `ISinger` variable.',
      },
      Picture: SamoSigned,
    },
    {
      label: { az: 'imza at, amma oxuma', en: 'sign, but don’t sing' },
      mood: 'shocked',
      says: { az: 'boğazım ağrıyır… buraxmırlar?', en: 'i have a sore throat… no excuses?' },
      example: csharp('ISinger one = new Samovar();\n\n' + singer + '\nclass Samovar : ISinger\n{\n}', "error CS0535: 'Samovar' does not implement interface member 'ISinger.Sing()'"),
      meaning: {
        az: 'müqavilədə `Sing()` var, class-da yox. compiler bunu işə salmamış tutur.',
        en: 'the contract has a `Sing()`, the class does not. the compiler catches this before anything runs.',
      },
      Picture: SignedButSilent,
    },
    {
      label: { az: 'keçi ilə xor', en: 'a choir with the goat' },
      mood: 'crying',
      says: { az: 'keçi ilə bir xorda?! mən, tenor?!', en: 'in one choir with a goat?! me, a tenor?!' },
      example: csharp('ISinger[] choir = { new Samovar(), new Goat() };\nforeach (ISinger one in choir)\n{\n    Console.WriteLine(one.Sing());\n}\n\n' + singer + '\n' + singingSamo + '\nclass Goat : ISinger\n{\n    public string Sing() => "meh";\n}', 'wheee\nmeh'),
      meaning: {
        az: '`Samovar` və `Goat`-un ortaq base class-ı yazılmayıb, onları bir array-ə interface yığdı. dövrə də yalnız `Sing()` lazımdır.',
        en: 'we wrote no common base class for `Samovar` and `Goat`. it is the interface that brings them into one array. and `Sing()` is all the loop needs.',
      },
      Picture: Choir,
    },
    {
      label: { az: 'iki interface', en: 'two interfaces' },
      mood: 'smug',
      says: { az: 'həm oxuyuram, həm qızdırıram. iki maaş!', en: 'i sing and i heat. two salaries!' },
      example: csharp('Samovar samo = new Samovar();\nConsole.WriteLine(samo.Sing());\nConsole.WriteLine(samo.Heat());\n\n' + singer + '\ninterface IHeater\n{\n    string Heat();\n}\nclass Samovar : ISinger, IHeater\n{\n    public string Sing() => "wheee";\n    public string Heat() => "hot";\n}', 'wheee\nhot'),
      meaning: {
        az: 'base class bir dənə olur, interface isə bir neçə. class onların hamısının method-larını yazmalıdır.',
        en: 'there can only be one base class, but several interfaces. the class has to write the methods of all of them.',
      },
      Picture: TwoContracts,
    },
  ],
}

const heaters = (parameter: string, argument: string, classes: string) =>
  `Boil(new ${argument}());\n\nvoid Boil(${parameter} heater)\n{\n    Console.WriteLine(heater.Heat());\n}\n\n${classes}`
const heater = (name: string, says: string, contract = ' : IHeater') => `class ${name}${contract}\n{\n    public string Heat() => "${says}";\n}`
const heaterContract = 'interface IHeater\n{\n    string Heat();\n}\n'

const againstInterface: Part = {
  title: { az: 'konkret class-a yox, interface-ə bağlan', en: 'depend on the interface, not on one class' },
  paragraphs: [
    {
      az: 'mətbəxə nə lazımdır? samovar yox, suyu qızdıran nəsə. parametrin tipini `IHeater` yazsan, bu müqaviləni imzalayan hər class keçir: samovar, çaydan, sabah alınacaq təzə cihaz. mətbəxin kodu isə dəyişmir.',
      en: 'what does the kitchen need? not a samovar, but something that heats water. if the type of the parameter is `IHeater`, every class that signed this contract will do: the samovar, the kettle, the new machine you buy tomorrow. and the code of the kitchen does not change.',
    },
    {
      az: 'ingiliscə buna “coding against an interface” deyirlər. o biri xeyri test-dir: əsl cihazın yerinə saxtasını qoyub kodunu yoxlaya bilirsən. böyük proqramlarda verilənlər bazası və ödəniş belə əvəz olunur.',
      en: 'people call this “coding against an interface”. it also helps with tests: you can plug in a fake instead of the real thing and check your code. in big programs, databases and payments are swapped like this.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz su qaynadır. nə qoşaq?', en: 'nərgiz boils water. what shall we plug in?' },
  choices: [
    {
      label: same('`Samovar`'),
      mood: 'calm',
      says: { az: 'yavaş qaynayır, amma dadı var.', en: 'it’s slow, but you can taste the difference.' },
      example: csharp(heaters('IHeater', 'Samovar', heaterContract + heater('Samovar', 'slow and tasty')), 'slow and tasty'),
      meaning: {
        az: '`Boil` yalnız `IHeater`-i tanıyır. arxasında `Samovar` durduğunu bilmir və bilməsinə ehtiyac da yoxdur.',
        en: '`Boil` only knows `IHeater`. it does not know that there is a `Samovar` behind it, and it does not need to.',
      },
      Picture: SamoPlugged,
    },
    {
      label: same('`Kettle`'),
      mood: 'happy',
      says: { az: 'samo məzuniyyətdədir. çaydanı qoşdum, çıq!', en: 'samo is on holiday. i plugged in the kettle. click!' },
      example: csharp(heaters('IHeater', 'Kettle', heaterContract + heater('Kettle', 'click')), 'click'),
      meaning: {
        az: 'yalnız çağırışdakı class dəyişdi. `Boil`-un içində bir hərf də dəyişmədi.',
        en: 'only the class in the call changed. not a letter changed inside `Boil`.',
      },
      Picture: KettlePlugged,
    },
    {
      label: { az: 'parametr `Samovar` olsaydı', en: 'if it asked for a `Samovar`' },
      mood: 'furious',
      says: { az: 'çaydan qızdırır axı! niyə girmir?!', en: 'but the kettle heats too! why won’t it fit?!' },
      example: csharp(heaters('Samovar', 'Kettle', heater('Samovar', 'slow and tasty', '') + '\n' + heater('Kettle', 'click', '')), "error CS1503: Argument 1: cannot convert from 'Kettle' to 'Samovar'"),
      meaning: {
        az: '`Kettle`-də də `Heat()` var, amma `Boil` konkret `Samovar` istəyir. eyni adlı method kifayət deyil, tip uyğun olmalıdır.',
        en: '`Kettle` has a `Heat()` as well, but `Boil` insists on a `Samovar`. a method with the same name is not enough, the type has to match.',
      },
      Picture: OnlySamoFits,
    },
    {
      label: { az: 'test üçün saxta', en: 'a fake for the test' },
      mood: 'smug',
      says: { az: 'işıq pulu yazılmır. mətbəx isə inandı!', en: 'no electricity bill. and the kitchen bought it!' },
      example: csharp(heaters('IHeater', 'FakeHeater', heaterContract + heater('FakeHeater', 'not hot')), 'not hot'),
      meaning: {
        az: '`FakeHeater` heç nə qızdırmır, amma müqaviləni yerinə yetirir. `Boil`-un düz işlədiyini əsl cihazsız yoxladıq.',
        en: '`FakeHeater` heats nothing, but it keeps the contract. we checked that `Boil` works without the real machine.',
      },
      Picture: FakePlugged,
    },
  ],
}

const whichOne: Part = {
  title: { az: 'abstract class, yoxsa interface?', en: 'abstract class or interface?' },
  paragraphs: [
    {
      az: 'abstract class: class-lar qohumdur (is-a) və ortaq kodları var: field-lər, constructor, hazır method-lar. amma base class bir dənə olur, onu düşünüb seç.',
      en: 'an abstract class: the classes are related (is-a) and share code, such as fields, a constructor and finished methods. but there is only one base class, so choose it well.',
    },
    {
      az: 'interface: qohum olmayan class-lar eyni işi bacarır, ya da class-ın başqa base class-ı artıq var. interface-də obyektin field-i olmur. ikisini birlikdə də işlətmək olar.',
      en: 'an interface: classes that are not related can do the same thing, or a class already has another base class. an interface can’t have fields for the object. and you can use both together.',
    },
    {
      az: 'incəlik: interface method-una hazır gövdə yazmaq da mümkündür (default implementation), amma başlayanda interface-i təmiz müqavilə kimi saxla.',
      en: 'a detail: an interface can also give a method a ready body (a default implementation), but at the beginning, keep your interfaces pure contracts.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran istintaq aparır: hansı lazımdır?', en: 'kamran investigates: which one is needed?' },
  choices: [
    {
      label: { az: 'ortaq qiymət', en: 'a shared price' },
      mood: 'smug',
      says: { az: 'ikisinin də qiyməti eynidir. qohumdurlar!', en: 'the same price on both. they are related!' },
      example: csharp('Console.WriteLine(new Tea().Price);\nConsole.WriteLine(new Juice().Price);\n\nabstract class Drink\n{\n    public int Price = 2;\n}\nclass Tea : Drink { }\nclass Juice : Drink { }', '2\n2'),
      meaning: {
        az: '`Price` bir dəfə, abstract class-da yazılıb. ortaq field varsa, seçim abstract class-dır.',
        en: '`Price` is written once, in the abstract class. when there is a shared field, choose an abstract class.',
      },
      Picture: SharedPrice,
    },
    {
      label: { az: 'interface-də field', en: 'a field in an interface' },
      mood: 'shocked',
      says: { az: 'müqavilənin içindən buz çıxdı! əriyir!', en: 'there is ice inside the contract! it’s melting!' },
      example: csharp('interface ICold\n{\n    int Ice;\n}', 'error CS0525: Interfaces cannot contain instance fields'),
      meaning: {
        az: 'interface dəyər saxlamır. “instance field” obyektin öz field-i deməkdir. `int Ice { get; }` isə olar: bu, “oxunan `Ice` olsun” tələbidir.',
        en: 'an interface does not store values. an “instance field” is a field that every object has. `int Ice { get; }` is fine: that only asks for an `Ice` you can read.',
      },
      Picture: NoFieldInContract,
    },
    {
      label: { az: 'iki base class', en: 'two base classes' },
      mood: 'furious',
      says: { az: 'iki atası var?! sənədlər saxtadır!', en: 'two fathers?! these papers are forged!' },
      example: csharp('abstract class Drink { }\nabstract class Plant { }\nclass Tea : Drink, Plant { }', "error CS1721: Class 'Tea' cannot have multiple base classes: 'Drink' and 'Plant'"),
      meaning: {
        az: 'abstract olsa da, class class-dır: base class yalnız bir dənə ola bilər. ikincisi interface olmalıdır.',
        en: 'abstract or not, a class is a class: there can only be one base class. the second one has to be an interface.',
      },
      Picture: TwoParents,
    },
    {
      label: { az: 'ikisi birdən', en: 'both together' },
      mood: 'happy',
      says: { az: 'atası `Drink`-dir, peşəsi soyutmaq. iş bağlandı!', en: 'a drink by birth, cold by profession. case closed!' },
      example: csharp('IceTea mine = new IceTea();\nConsole.WriteLine(mine.Price);\nConsole.WriteLine(mine.Ice());\n\nabstract class Drink\n{\n    public int Price = 2;\n}\ninterface ICold\n{\n    int Ice();\n}\nclass IceTea : Drink, ICold\n{\n    public int Ice() => 3;\n}', '2\n3'),
      meaning: {
        az: '`Price` hazır gəldi, çünki `Drink` class-dır. `Ice()`-ı isə `IceTea` özü yazmalı oldu, çünki `ICold` yalnız tələb edir.',
        en: '`Price` came ready, because `Drink` is a class. `IceTea` had to write `Ice()` itself, because `ICold` only asks for it.',
      },
      Picture: ParentAndContract,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'which-line-fails', idea: 'abstract-class',
    question: { az: '`abstract class Dessert` və `class Cake : Dessert` yazılıb. hansı sətir compile olunmur?', en: 'we have `abstract class Dessert` and `class Cake : Dessert`. which line does not compile?' },
    options: [same('`Dessert one = new Dessert();`'), same('`Dessert one = new Cake();`'), same('`Cake one = new Cake();`'), same('`List<Dessert> all = new List<Dessert>();`')],
    explanation: {
      az: 'abstract class-dan obyekt yaratmaq olmur. tip kimi isə işləyir: dəyişən də, siyahı da `Dessert` tipli ola bilər.',
      en: 'you can’t make an object of an abstract class. as a type it works: a variable or a list can be of type `Dessert`.',
    },
  },
  {
    kind: 'output', id: 'cook-pay', idea: 'abstract-method',
    example: csharp('Worker one = new Cook();\nConsole.WriteLine(one.Pay());\n\nabstract class Worker\n{\n    public abstract int Hours();\n    public int Pay() => Hours() * 3;\n}\nclass Cook : Worker\n{\n    public override int Hours() => 5;\n}', '15'),
    explanation: {
      az: '`Pay` base class-da hazır yazılıb, `Hours()`-un cavabını isə `Cook` verir: `5 * 3`.',
      en: '`Pay` is finished in the base class, and `Cook` answers `Hours()`: `5 * 3`.',
    },
  },
  {
    kind: 'choice', id: 'abstract-or-virtual', idea: 'abstract-method',
    question: { az: 'hər derived class öz cavabını mütləq yazsın, unudan compile olunmasın. base class-da nə yazırsan?', en: 'every derived class must write its own answer, and must not compile if it forgets. what do you write in the base class?' },
    options: [same('`public abstract int Size();`'), same('`public virtual int Size() => 0;`'), same('`public override int Size() => 0;`'), same('`public int Size() => 0;`')],
    explanation: {
      az: '`virtual`-ın hazır cavabı var, ona görə unudan class da compile olunur. `abstract`-ın cavabı yoxdur, yazmaq məcburidir.',
      en: '`virtual` has an answer ready, so a class that forgets still compiles. `abstract` has none, so everybody must write one.',
    },
  },
  {
    kind: 'output', id: 'sweet-sum', idea: 'interface',
    example: csharp('ISweet[] shelf = { new Honey(), new Jam() };\nint sum = 0;\nforeach (ISweet one in shelf)\n{\n    sum += one.Sugar();\n}\nConsole.WriteLine(sum);\n\ninterface ISweet\n{\n    int Sugar();\n}\nclass Honey : ISweet\n{\n    public int Sugar() => 9;\n}\nclass Jam : ISweet\n{\n    public int Sugar() => 6;\n}', '15'),
    explanation: {
      az: 'array-in tipi interface-dir, hər obyekt isə `Sugar()`-a öz cavabını verir: `9 + 6`.',
      en: 'the type of the array is an interface, and every object gives its own answer to `Sugar()`: `9 + 6`.',
    },
  },
  {
    kind: 'choice', id: 'cat-line', idea: 'interface',
    question: { az: '`Pet` və `Animal` class-dır, `ISinger` və `IHunter` interface. hansı düzdür?', en: '`Pet` and `Animal` are classes, `ISinger` and `IHunter` are interfaces. which one is right?' },
    options: [same('`class Cat : Pet, ISinger, IHunter`'), same('`class Cat : Pet, Animal, ISinger`'), same('`class Cat : ISinger, IHunter, Pet`'), same('`class Cat : ISinger : IHunter`')],
    explanation: {
      az: 'base class bir dənə olur və birinci yazılır, interface-lər vergüllə onun ardınca gəlir.',
      en: 'there is only one base class, and it comes first. the interfaces follow it, with commas.',
    },
  },
  {
    kind: 'choice', id: 'sign-without-method', idea: 'interface',
    question: { az: '`interface IClock { int Hour(); }` var. sən `class Phone : IClock { }` yazdın. nə olur?', en: 'there is an `interface IClock { int Hour(); }`. you write `class Phone : IClock { }`. what happens?' },
    options: [
      { az: 'compiler səhv göstərir: `Hour()` yazılmayıb', en: 'the compiler shows an error: `Hour()` is missing' },
      { az: 'compile olunur, `Hour()` 0 qaytarır', en: 'it compiles, and `Hour()` gives 0' },
      { az: 'compile olunur, `Hour()` çağırılanda dayanır', en: 'it compiles, and stops when `Hour()` is called' },
      { az: '`Phone` özü abstract class-a çevrilir', en: '`Phone` turns into an abstract class' },
    ],
    explanation: {
      az: 'müqaviləyə imza atan class onun bütün method-larını yazmalıdır. compiler bunu proqram işləməmiş yoxlayır.',
      en: 'a class that signs the contract has to write all of its methods. the compiler checks this before the program runs.',
    },
  },
  {
    kind: 'output', id: 'ring-twice', idea: 'against-interface',
    example: csharp('Ring(new Horn());\nRing(new Bell());\n\nvoid Ring(ISound one)\n{\n    Console.WriteLine(one.Play());\n}\n\ninterface ISound\n{\n    string Play();\n}\nclass Bell : ISound\n{\n    public string Play() => "ding";\n}\nclass Horn : ISound\n{\n    public string Play() => "beep";\n}', 'beep\nding'),
    explanation: {
      az: '`Ring` yalnız `ISound` tanıyır. əvvəl `Horn`, sonra `Bell` göndərilib, class-ların yazılma sırasının isə fərqi yoxdur.',
      en: '`Ring` only knows `ISound`. first it got a `Horn` and then a `Bell`. the order in which the classes are written does not matter.',
    },
  },
  {
    kind: 'choice', id: 'shared-field', idea: 'which-one',
    question: { az: '`Cat` və `Dog` ev heyvanıdır, ikisində də eyni `Name` field-i və hazır `Eat()` method-u var. ortaq hissəni harada yazırsan?', en: '`Cat` and `Dog` are pets. both have the same field `Name` and the same finished method `Eat()`. where do you write the shared part?' },
    options: [
      { az: '`abstract class Pet`-də', en: 'in an `abstract class Pet`' },
      { az: '`interface IPet`-də', en: 'in an `interface IPet`' },
      { az: '`sealed class Pet`-də', en: 'in a `sealed class Pet`' },
      { az: '`Cat`-da, `Dog : Cat`', en: 'in `Cat`, with `Dog : Cat`' },
    ],
    explanation: {
      az: 'qohumdurlar və ortaq field-ləri var: abstract class. interface obyektin field-ini saxlaya bilmir, `sealed`-dən miras alınmır, it də pişik deyil.',
      en: 'they are related and share a field: an abstract class. an interface can’t hold fields for the object, nobody inherits from `sealed`, and a dog is not a cat.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-abstraction', idea: 'abstract-class',
    question: { az: 'abstraction nədir?', en: 'what is abstraction?' },
    options: [
      { az: 'vacib olanı göstərmək, necə edildiyini isə gizlətmək', en: 'showing what matters and hiding how it is done' },
      { az: 'field-ləri `private` edib dəyərləri yoxlamaq', en: 'making the fields `private` and checking the values' },
      { az: 'ortaq kodu bir class-a yığıb ondan miras almaq', en: 'putting shared code into one class and inheriting it' },
    ],
    explanation: {
      az: '`private` və yoxlama encapsulation-dır, ortaq kodu miras almaq inheritance. abstraction “nə”ni “necə”dən ayırır.',
      en: '`private` and checks are encapsulation, inheriting shared code is inheritance. abstraction separates the “what” from the “how”.',
    },
  },
  {
    kind: 'choice', id: 'k-class-or-interface', idea: 'which-one',
    question: { az: 'abstract class ilə interface-in əsas fərqi nədir?', en: 'what is the main difference between an abstract class and an interface?' },
    options: [
      { az: 'abstract class ortaq field saxlayır və bir dənə olur, interface-dən bir neçəsini götürmək olar', en: 'an abstract class can hold shared fields, but you get only one. of interfaces you can take several' },
      { az: 'interface ortaq field saxlayır və bir dənə olur, abstract class-dan bir neçəsini götürmək olar', en: 'an interface can hold shared fields, but you get only one. of abstract classes you can take several' },
      { az: 'abstract class-dan `new` ilə obyekt yaranır, interface-dən isə heç vaxt yaranmır', en: 'you can make an object of an abstract class with `new`, but never of an interface' },
    ],
    explanation: {
      az: 'ikisindən də `new` ilə obyekt yaratmaq olmur. qohumluq və ortaq kod üçün abstract class, bacarıq üçün interface.',
      en: 'you can’t use `new` on either of them. take an abstract class for relatives with shared code, and an interface for an ability.',
    },
  },
  {
    kind: 'choice', id: 'k-why-interface', idea: 'against-interface',
    question: { az: 'niyə method-un parametri `Samovar` yox, `IHeater` olsun?', en: 'why should the parameter of a method be an `IHeater` and not a `Samovar`?' },
    options: [
      { az: 'başqa cihaz, ya da test üçün saxtası method dəyişmədən qoşulur', en: 'another machine, or a fake for a test, can be plugged in without changing the method' },
      { az: 'interface-lə çağırılan method adi method-dan sürətli işləyir', en: 'a method that is called through an interface runs faster than an ordinary one' },
      { az: '`Samovar` class olduğu üçün parametr kimi yazıla bilməz', en: '`Samovar` is a class, so it can’t be used as a parameter' },
    ],
    explanation: {
      az: 'class da parametr ola bilər, amma onda method yalnız o class-la, bir də ondan miras alanlarla işləyər.',
      en: 'a class can be a parameter too, but then the method only works with that class and the ones derived from it.',
    },
  },
  {
    kind: 'choice', id: 'k-no-new', idea: 'abstract-class',
    question: { az: 'niyə `new Drink()` yazmaq olmur, `Drink` abstract-dırsa?', en: 'why can’t you write `new Drink()` when `Drink` is abstract?' },
    options: [
      { az: 'natamamdır: method-larının cavabı olmaya bilər, onu derived class tamamlayır', en: 'it is unfinished: its methods may have no answer, and a derived class completes it' },
      { az: 'gizlidir: `abstract` onu `private` edir, yalnız öz class-ı görür', en: 'it is hidden: `abstract` makes it `private`, so only its own class can see it' },
      { az: 'boşdur: abstract class-da nə field, nə də hazır method ola bilər', en: 'it is empty: an abstract class can have neither fields nor finished methods' },
    ],
    explanation: {
      az: 'abstract class-da field də, hazır method da ola bilər. amma cavabsız method qalıbsa, obyekt o method çağırılanda nə edərdi?',
      en: 'an abstract class can have fields and finished methods. but with a method that has no answer, what would the object do when it is called?',
    },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'abstraction “nə etməli”ni “necə etməli”dən ayırır: abstract class və interface tələbi yazır, cavabı isə başqa class verir.',
    en: 'abstraction separates what to do from how to do it: an abstract class or an interface asks, and another class gives the answer.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'nergiz', right: 'kamran' },
    Props: DrinkProps,
    shots: [
      { seconds: 1.5, speaker: 'kamran', text: { az: 'mənə içməli bir şey gətirin.', en: 'bring me a drink.' }, moods: { kamran: 'smug', noxud: 'happy' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'hansı? çay, şirə, ayran?', en: 'which one? tea, juice, ayran?' }, moods: { nergiz: 'calm', kamran: 'calm' } },
      { seconds: 1.6, speaker: 'kamran', text: { az: 'fərqi yoxdur. içməli olsun.', en: 'doesn’t matter. just a drink.' }, moods: { kamran: 'smug', nergiz: 'furious', noxud: 'smug' } },
      { seconds: 1.7, speaker: 'noxud', text: { az: 'hazırdır! əsl “içməli bir şey”.', en: 'done! one genuine drink.' }, moods: { noxud: 'happy', nergiz: 'shocked', kamran: 'happy' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'stəkan boşdur. dəlil də yoxdur!', en: 'the glass is empty. not even evidence!' }, moods: { kamran: 'shocked', noxud: 'smug', nergiz: 'calm' } },
      { seconds: 2.2, speaker: 'noxud', text: { az: '“içməli bir şey”dir də. adı var, dadı yox!', en: 'it’s a drink in general. a name, but no taste!' }, moods: { noxud: 'smug', kamran: 'crying', nergiz: 'happy' } },
    ],
  },
  parts: [abstractClass, abstractMethod, interfaces, againstInterface, whichOne],
  mistakes: [
    {
      title: { az: 'interface method-unda `public` unutmaq', en: 'forgetting `public` on the method of an interface' },
      wrong: csharp('ISinger one = new Goat();\nConsole.WriteLine(one.Sing());\n\n' + singer + '\nclass Goat : ISinger\n{\n    string Sing() => "meh";\n}', "error CS0737: 'Goat' does not implement interface member 'ISinger.Sing()'. 'Goat.Sing()' cannot implement an interface member because it is not public."),
      right: csharp('ISinger one = new Goat();\nConsole.WriteLine(one.Sing());\n\n' + singer + '\nclass Goat : ISinger\n{\n    public string Sing() => "meh";\n}', 'meh'),
      why: {
        az: 'interface-də `public` yazılmır, çünki orada method onsuz da hamıya açıqdır. class-da isə heç nə yazmasan, method `private` olur, müqavilə isə açıq method istəyir.',
        en: 'you don’t write `public` in the interface, because its methods are open to everybody anyway. but in a class, a method without a word is `private`, and the contract wants an open one.',
      },
    },
    {
      title: { az: 'interface üçün `override` yazmaq', en: 'writing `override` for an interface' },
      wrong: csharp('IHeater one = new Kettle();\nConsole.WriteLine(one.Heat());\n\n' + heaterContract + 'class Kettle : IHeater\n{\n    public override string Heat() => "hot";\n}', "error CS0115: 'Kettle.Heat()': no suitable method found to override"),
      right: csharp('IHeater one = new Kettle();\nConsole.WriteLine(one.Heat());\n\n' + heaterContract + 'class Kettle : IHeater\n{\n    public string Heat() => "hot";\n}', 'hot'),
      why: {
        az: '`override` base class-dakı method-u əvəz edir. interface base class deyil, ona görə compiler əvəz etməyə method tapmır. `override` yalnız base class-dakı `virtual` və ya `abstract` method üçün lazımdır.',
        en: '`override` replaces a method of the base class. an interface is not a base class, so the compiler finds nothing to replace. you only need `override` for a `virtual` or `abstract` method of a base class.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'abstract class: `new` olmur, ortaq field və hazır method-lar olur', en: 'an abstract class: no `new`, but shared fields and finished methods' },
      { az: '`abstract` method-un gövdəsi yoxdur, derived class cavabı `override` ilə yazmalıdır', en: 'an `abstract` method has no body, and the derived class must answer with `override`' },
      { az: '`virtual`: istəsən dəyiş. `abstract`: mütləq yaz', en: '`virtual`: change it if you like. `abstract`: you must write it' },
      { az: 'interface müqavilədir: “bunu bacarmalısan”. method `public` olur, `override` yazılmır', en: 'an interface is a contract: “you must be able to do this”. the method is `public`, without `override`' },
      { az: '`class IceTea : Drink, ICold`: base class bir dənə və birinci, interface-lər bir neçə', en: '`class IceTea : Drink, ICold`: one base class, and it comes first. interfaces can be many' },
      { az: 'parametr interface olsa, arxasındakı class-ı method-a toxunmadan dəyişə bilərsən', en: 'with an interface as the parameter, you can swap the class behind it without touching the method' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: 'hər sözü onun etdiyi işlə birləşdir.', en: 'match every word with what it does.' },
    pairs: [
      [same('abstract class'), { az: '`new` olmur, amma ortaq field-ləri var', en: 'no `new`, but it has shared fields' }],
      [same('abstract method'), { az: 'gövdəsi yoxdur, cavab məcburidir', en: 'has no body, an answer is required' }],
      [same('virtual method'), { az: 'hazır cavabı var, istəsən dəyişərsən', en: 'has an answer, change it if you like' }],
      [same('interface'), { az: 'müqavilə, bir class bir neçəsini götürür', en: 'a contract, and a class can take several' }],
      [same('override'), { az: 'miras qalan method-a öz cavabını yazır', en: 'gives an inherited method a new answer' }],
      [same('sealed class'), { az: 'ondan heç kim miras ala bilmir', en: 'nobody can inherit from it' }],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: abstract and sealed classes', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/abstract-and-sealed-classes-and-class-members' },
    { title: 'Microsoft Learn: interfaces', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/interfaces' },
    { title: 'Microsoft Learn: the interface keyword', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/interface' },
  ],
}
