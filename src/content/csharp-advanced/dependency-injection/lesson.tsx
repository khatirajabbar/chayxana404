import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  BottleFits, ContainerWorks, DigsAWell, ElevenAtNight, FreshEveryTime, HandedOver, JuiceDoesNot, NothingForWater, NoWayIn, OneForAll,
  OneLineChanged, OnePerTable, RealTime, TapFits, TenOclock, WellProps,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const brew = '    public string Brew() =>\n        water.Get() + " tea";\n}'
const plainTap = '\nclass Tap\n{\n    public string Get() => "tap";\n}'
const ownWell = '\n\nclass Samovar\n{\n    Tap water = new Tap();\n' + brew + plainTap

const handedOver: Part = {
  title: { az: 'özün düzəltmə, qoy versinlər', en: 'don’t make it, let them hand it to you' },
  paragraphs: [
    {
      az: 'samovara su lazımdır. bir class-ın işləmək üçün ehtiyacı olan başqa obyektə dependency deyilir: burada `Samovar`-ın dependency-si `Tap`-dır, yəni kran.',
      en: 'a samovar needs water. another object that a class needs for its work is called a dependency: here the dependency of `Samovar` is a `Tap`.',
    },
    {
      az: '`Samovar` öz içində `new Tap()` yazsa, həmişəlik o krana bağlanır: başqa su vermək üçün class-ın özünü açıb dəyişməlisən. koddakı `Get() => "tap"` lambda deyil, `{ return "tap"; }` yazmağın qısa yoludur.',
      en: 'if `Samovar` writes `new Tap()` inside itself, it is tied to that tap for good: to give it other water, you have to open the class and change it. in the code, `Get() => "tap"` is not a lambda but a short way to write `{ return "tap"; }`.',
    },
    {
      az: 'dependency injection (DI) bunun tərsidir: class ona nə lazım olduğunu deyir, obyekti isə kənardan verirlər. ən çox constructor ilə verilir, buna constructor injection deyilir. constructor `new` yazanda işləyən hissədir, “constructor-lar və obyektin ömrü” dərsindən yadındadır.',
      en: 'dependency injection (DI) is the opposite: the class says what it needs, and somebody outside hands it over. mostly it comes in through the constructor, and that is called constructor injection. the constructor is the part that runs when you write `new`, remember the lesson “constructors and object lifetime”.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo suyu haradan alsın?', en: 'where should samo get the water?' },
  choices: [
    {
      label: { az: 'özü düzəldir', en: 'makes it alone' },
      mood: 'smug',
      says: { az: 'quyu mənimdir. heç kimə möhtac deyiləm.', en: 'it’s my own well. i need nobody.' },
      example: csharp('var samo = new Samovar();\nConsole.WriteLine(samo.Brew());' + ownWell, 'tap tea'),
      meaning: {
        az: 'işləyir. amma `new Samovar()` yazan adam içəridə kran olduğunu görmür, onu seçə də bilmir.',
        en: 'it works. but whoever writes `new Samovar()` does not see that there is a tap inside, and can’t choose another one.',
      },
      Picture: DigsAWell,
    },
    {
      label: { az: 'su şüşəsi ver', en: 'offer a bottle' },
      mood: 'furious',
      says: { az: 'yox! ancaq öz quyum! şüşəni götür!', en: 'no! only my own well! take that away!' },
      example: csharp('var bottle = new Bottle();\nvar samo = new Samovar(bottle);\nConsole.WriteLine(samo.Brew());' + ownWell + '\nclass Bottle\n{\n    public string Get() => "bottle";\n}', "error CS1729: 'Samovar' does not contain a constructor that takes 1 arguments"),
      meaning: {
        az: '`Samovar`-da kənardan nəsə qəbul edən constructor yoxdur. verməyə yer yoxdursa, dəyişməyə də yol yoxdur.',
        en: '`Samovar` has no constructor that takes anything from outside. where you can’t hand anything in, you can’t change anything.',
      },
      Picture: NoWayIn,
    },
    {
      label: { az: 'constructor ilə ver', en: 'through the constructor' },
      mood: 'loving',
      says: { az: 'suyu gətirdilər! mən ancaq dəmləyirəm.', en: 'they brought me water! i just brew.' },
      example: csharp('var tap = new Tap();\nvar samo = new Samovar(tap);\nConsole.WriteLine(samo.Brew());\n\nclass Samovar\n{\n    Tap water;\n    public Samovar(Tap given)\n    {\n        water = given;\n    }\n' + brew + plainTap, 'tap tea'),
      meaning: {
        az: 'ekranda eyni çaydır, amma kranı artıq `Samovar` yox, onu yaradan kod düzəldir. bütün fikir elə budur. növbəti hissədə ona başqa su da veririk.',
        en: 'the same tea on the screen, but now the tap is made by the code outside and not by `Samovar`. that is the whole idea. in the next part we give it other water too.',
      },
      Picture: HandedOver,
    },
  ],
}

const waterRule = '\ninterface IWater { string Get(); }'
const samovar = '\nclass Samovar\n{\n    IWater water;\n    public Samovar(IWater given)\n    {\n        water = given;\n    }\n' + brew
const tap = '\nclass Tap : IWater\n{\n    public string Get() => "tap";\n}'
const bottle = '\nclass Bottle : IWater\n{\n    public string Get() => "bottle";\n}'

const anyWater: Part = {
  title: { az: 'interface: “təki su olsun, haradan olur-olsun”', en: 'an interface: “any water will do”' },
  paragraphs: [
    {
      az: 'constructor `Tap` istəsə, yenə yalnız kran vermək olar. ona görə çox vaxt class yox, interface istənilir. interface söz verməkdir: `IWater` sözünü verən hər class-da `Get()` var. interface-də method-un yalnız adı və tipi yazılır, içi yox.',
      en: 'if the constructor asks for a `Tap`, you can still only hand it a tap. so it mostly asks for an interface and not for a class. an interface is a promise: every class that promises `IWater` has a `Get()`. an interface only lists the name and the type of a method, not what is inside.',
    },
    {
      az: '`Samovar` suyun haradan gəldiyini bilmir, bilməyə ehtiyacı da yoxdur. sən isə bir hərfini dəyişmədən ona kran, şüşə və ya quyu verə bilərsən.',
      en: '`Samovar` does not know where the water comes from, and it does not need to. you can hand it a tap, a bottle or a well without changing one letter of it.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz samoya nə versin?', en: 'what should nərgiz hand to samo?' },
  choices: [
    {
      label: same('`new Tap()`'),
      mood: 'calm',
      says: { az: 'krandan. adi gün, adi çay.', en: 'from the tap. normal day, normal tea.' },
      example: csharp('IWater water = new Tap();\nvar samo = new Samovar(water);\nConsole.WriteLine(samo.Brew());\n' + waterRule + samovar + tap, 'tap tea'),
      meaning: {
        az: '`Tap : IWater` o deməkdir ki, `Tap` bu sözü verib. ona görə `IWater` istəyən constructor onu qəbul edir.',
        en: '`Tap : IWater` says that `Tap` has made that promise. so a constructor that asks for an `IWater` accepts it.',
      },
      Picture: TapFits,
    },
    {
      label: same('`new Bottle()`'),
      mood: 'happy',
      says: { az: 'kran xarabdır? şüşə var. samo heç bilmədi!', en: 'tap broken? here’s a bottle. samo never knew!' },
      example: csharp('IWater water = new Bottle();\nvar samo = new Samovar(water);\nConsole.WriteLine(samo.Brew());\n' + waterRule + samovar + bottle, 'bottle tea'),
      meaning: {
        az: 'dəyişən yalnız birinci sətirdir. `Samovar` class-ı əvvəlki misaldakı ilə eynidir.',
        en: 'only the first line has changed. the class `Samovar` is the same as in the example before.',
      },
      Picture: BottleFits,
    },
    {
      label: same('`new Juice()`'),
      mood: 'shocked',
      says: { az: 'alma şirəsindən çay?! samo bizdən küsər!', en: 'tea from apple juice?! samo would quit!' },
      example: csharp('var juice = new Juice();\nvar samo = new Samovar(juice);\nConsole.WriteLine(samo.Brew());\n' + waterRule + samovar + '\nclass Juice\n{\n    public string Get() => "apple";\n}', "error CS1503: Argument 1: cannot convert from 'Juice' to 'IWater'"),
      meaning: {
        az: '`Juice`-da `Get()` var, amma `: IWater` yazılmayıb. C# oxşarlığa baxmır, sözün açıq verilməsini istəyir.',
        en: '`Juice` does have a `Get()`, but it does not say `: IWater`. C# does not care about looking alike, it wants the promise in writing.',
      },
      Picture: JuiceDoesNot,
    },
  ],
}

const door = '\ninterface IClock { int Hour(); }\nclass Door\n{\n    IClock clock;\n    public Door(IClock given)\n    {\n        clock = given;\n    }\n    public bool IsOpen() =>\n        clock.Hour() < 23;\n}'
const fakeClock = (hour: number) => `\nclass FakeClock : IClock\n{\n    public int Hour() => ${hour};\n}`

const fakes: Part = {
  title: { az: 'saxta saatla gecəni yoxlamaq', en: 'testing the night with a fake clock' },
  paragraphs: [
    {
      az: 'DI-nin ən böyük faydası test yazanda görünür. çayxana 23:00-da bağlanır. bunu yoxlamaq üçün gecəni gözləmək lazımdırmı? saat kənardan verilirsə, yox: test üçün saxta saat verirsən.',
      en: 'you see the biggest gift of DI when you write tests. the tea house closes at 23:00. do you have to wait for the night to check that? not if the clock comes from outside: for the test you hand over a fake one.',
    },
    {
      az: 'saxta (fake) obyekt həmin interface-in balaca class-ıdır, həmişə sənin dediyin cavabı verir. eyni yolla test zamanı əsl pul çıxmır, əsl məktub getmir, internet də lazım olmur.',
      en: 'a fake is a small class with the same interface that always gives the answer you want. in the same way, a test takes no real money, sends no real mail and needs no internet.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran qapını yoxlayır. qapıya hansı saatı verək?', en: 'kamran is checking the door. which clock does the door get?' },
  choices: [
    {
      label: { az: 'əsl saat', en: 'the real clock' },
      mood: 'sleepy',
      says: { az: 'gecəni gözləyirəm. termosum da var.', en: 'waiting for the night. i brought a thermos.' },
      example: { language: 'csharp', code: 'var door = new Door(new RealClock());\nConsole.WriteLine(door.IsOpen());\n' + door + '\nclass RealClock : IClock\n{\n    public int Hour() => DateTime.Now.Hour;\n}' },
      meaning: {
        az: '`DateTime.Now` kompüterin saatıdır, ona görə cavab kodu nə vaxt işə saldığından asılıdır. buna görə burada nəticə yazmadıq. əsl çayxanada isə məhz bu saat lazımdır.',
        en: '`DateTime.Now` is the clock of the computer, so the answer depends on when you run the code. that is why there is no output here. but in the real tea house this is the clock you want.',
      },
      Picture: RealTime,
    },
    {
      label: { az: 'saxta saat: 10', en: 'a fake clock: 10' },
      mood: 'happy',
      says: { az: 'saat on. qapı açıqdır. uydurdum, işlədi!', en: 'ten o’clock. open. i made it up, it works!' },
      example: csharp('var door = new Door(new FakeClock());\nConsole.WriteLine(door.IsOpen());\n' + door + fakeClock(10), 'True'),
      meaning: {
        az: '`FakeClock` saata baxmır, həmişə 10 qaytarır. `Door` isə aldadıldığını bilmir: onun üçün bu da bir `IClock`-dur.',
        en: '`FakeClock` looks at no clock, it always returns 10. `Door` does not know that it is being fooled: to it this is an `IClock` like any other.',
      },
      Picture: TenOclock,
    },
    {
      label: { az: 'saxta saat: 23', en: 'a fake clock: 23' },
      mood: 'smug',
      says: { az: 'günorta vaxtı gecə yarısını sorğuladım!', en: 'i questioned the night in the middle of the day!' },
      example: csharp('var door = new Door(new FakeClock());\nConsole.WriteLine(door.IsOpen());\n' + door + fakeClock(23), 'False'),
      meaning: {
        az: 'tam 23 ən şübhəli andır: `<` yazılıb, `<=` yox. saxta saatla bunu bir saniyəyə yoxladıq. testlərin özü “unit test, TDD və mocking” dərsindədir.',
        en: '23 sharp is the most suspicious moment: it says `<` and not `<=`. with a fake clock we checked it in a second. tests themselves belong to the lesson “unit testing, TDD and mocking”.',
      },
      Picture: ElevenAtNight,
    },
  ],
}

const packageLines = '#:package Microsoft.Extensions.DependencyInjection@10.0.16\nusing Microsoft.Extensions.DependencyInjection;\n\nvar services = new ServiceCollection();\n'
const askSamovar = 'var provider = services.BuildServiceProvider();\nprovider.GetRequiredService<Samovar>();\n'
// This samovar shows its water as soon as it is made, so the example stays short.
const shortSamovar = '\nclass Samovar\n{\n    public Samovar(IWater water)\n    {\n        Console.WriteLine(water.Get());\n    }\n}'

const container: Part = {
  title: { az: 'container: kim kimə lazımdır, o bilir', en: 'the container knows who needs whom' },
  paragraphs: [
    {
      az: 'proqram böyüyəndə hər şeyi əllə vermək yorur: `new Cafe(new Samovar(new Tap()), new Till(new Paper()))`. DI container bunu sənin yerinə edir. sən bir dəfə siyahı yazırsan (`ServiceCollection`): “`IWater` istəsələr, `Tap` ver”.',
      en: 'when a program grows, handing over everything yourself gets tiring: `new Cafe(new Samovar(new Tap()), new Till(new Paper()))`. a DI container does it for you. you write a list once (`ServiceCollection`): “if somebody asks for an `IWater`, give them a `Tap`”.',
    },
    {
      az: 'sonra `GetRequiredService<Samovar>()` yazırsan. container constructor-a baxır, orada `IWater` görür, əvvəl onu yaradır, sonra samovarı.',
      en: 'then you write `GetRequiredService<Samovar>()`. the container looks at the constructor, finds an `IWater` there, makes that first and then the samovar.',
    },
    {
      az: 'container ayrıca package-dədir. tək faylda birinci sətirdəki `#:package` onu yükləyir (.NET 10-dan bəri), adi project-də isə terminalda `dotnet add package Microsoft.Extensions.DependencyInjection` yazırsan. C#-da web proqramlar üçün olan ASP.NET Core-da o hazır gəlir. terminal `NU1903` xəbərdarlığı yazsa, deməli bir package-də təhlükəsizlik boşluğu tapılıb. adı `Microsoft.DotNet.ILCompiler`-dirsə, onu sən yox, .NET SDK yükləyib. SDK-nı yeni saxlamaq yaxşı vərdişdir.',
      en: 'the container lives in a package of its own. in a single file the `#:package` in the first line downloads it (since .NET 10). in a normal project you type `dotnet add package Microsoft.Extensions.DependencyInjection` in the terminal. ASP.NET Core, the part of .NET for web apps, already has it. if the terminal shows the warning `NU1903`, a security hole was found in some package. if its name is `Microsoft.DotNet.ILCompiler`, it was not you who added it but the .NET SDK. keeping the SDK up to date is a good habit.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə siyahını qapıya asır. nə yazsın?', en: 'lalə pins the list to the door. what should it say?' },
  choices: [
    {
      label: same('`<IWater, Tap>`'),
      mood: 'happy',
      says: { az: 'su krandan! yazdım, hamı bilsin.', en: 'water comes from the tap! now it’s official.' },
      example: csharp(packageLines + 'services.AddTransient<IWater, Tap>();\nservices.AddTransient<Samovar>();\n' + askSamovar + waterRule + shortSamovar + tap, 'tap'),
      meaning: {
        az: 'heç yerdə `new Samovar(...)` yazmadıq: container onu özü yaratdı və krana qoşdu. misal qısa olsun deyə, bu samovar suyunu elə constructor-da ekrana yazır. `AddTransient` sözünə növbəti hissədə baxırıq.',
        en: 'we did not write `new Samovar(...)` anywhere: the container made it and gave it the tap. to keep the example short, this samovar prints its water right in the constructor. the word `AddTransient` comes in the next part.',
      },
      Picture: ContainerWorks,
    },
    {
      label: same('`<IWater, Bottle>`'),
      mood: 'smug',
      says: { az: 'bir sətir dəyişdi, bütün çayxana şüşəyə keçdi!', en: 'one line, and the whole house drinks bottled!' },
      example: csharp(packageLines + 'services.AddTransient<IWater, Bottle>();\nservices.AddTransient<Samovar>();\n' + askSamovar + waterRule + shortSamovar + bottle, 'bottle'),
      meaning: {
        az: '`IWater` istəyən yüz class olsaydı da, yenə yalnız bu sətri dəyişərdik.',
        en: 'even if a hundred classes asked for an `IWater`, this would still be the only line to change.',
      },
      Picture: OneLineChanged,
    },
    {
      label: { az: 'suyu yazmağı unut', en: 'forget the water' },
      mood: 'shocked',
      says: { az: 'siyahıda su yoxdur! samo quru qaldı!', en: 'no water on the list! samo is running dry!' },
      example: csharp(packageLines + 'services.AddTransient<Samovar>();\n' + askSamovar + waterRule + shortSamovar, "Unhandled exception. System.InvalidOperationException: Unable to resolve service for type 'IWater' while attempting to activate 'Samovar'."),
      meaning: {
        az: 'mesajı belə oxu: “`Samovar`-ı yaratmaq istəyirdim, amma `IWater` üçün nə verəcəyimi heç kim deməyib”. compiler bunu görmür, xəta yalnız istəyəndə çıxır.',
        en: 'read the message like this: “i wanted to make a `Samovar`, but nobody told me what to give for `IWater`”. the compiler does not see that, the error only comes when you ask.',
      },
      Picture: NothingForWater,
    },
  ],
}

const twoGlasses = 'var provider = services.BuildServiceProvider();\nvar a = provider.GetRequiredService<Glass>();\nvar b = provider.GetRequiredService<Glass>();\nConsole.WriteLine(a == b);\n\nclass Glass { }'
const scopes = 'var provider = services.BuildServiceProvider();\nvar table1 = provider.CreateScope().ServiceProvider;\nvar table2 = provider.CreateScope().ServiceProvider;\nvar a = table1.GetRequiredService<Glass>();\nvar b = table1.GetRequiredService<Glass>();\nvar c = table2.GetRequiredService<Glass>();\nConsole.WriteLine(a == b);\nConsole.WriteLine(a == c);\n\nclass Glass { }'

const lifetimes: Part = {
  title: { az: 'lifetime: stəkan nə qədər yaşayır?', en: 'lifetimes: how long does a glass live?' },
  paragraphs: [
    {
      az: 'container-dən eyni şeyi iki dəfə istəsən, eyni obyekti verir, yoxsa təzəsini? bunu siyahıya yazanda seçirsən, adı da lifetime-dır.',
      en: 'if you ask the container for the same thing twice, do you get the same object or a new one? you decide that when you write the list, and it is called the lifetime.',
    },
    {
      az: '`AddTransient`: hər istəyəndə təzəsi. `AddSingleton`: bütün proqrama bir dənə. `AddScoped`: bir scope-un içində bir dənə. web proqramda hər sorğu (request) bir scope-dur, yəni bir masanın öz stəkanı.',
      en: '`AddTransient`: a new one every time you ask. `AddSingleton`: one for the whole program. `AddScoped`: one inside a scope. in a web app every request is a scope of its own, like one glass per table.',
    },
    {
      az: '`a == b` burada “eyni obyektdir?” soruşur, bunu “tiplər, obyektlər və instance-lar” dərsində görmüşdük.',
      en: 'here `a == b` asks “is it the same object?”, as we saw in the lesson “types, objects and instances”.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma iki dəfə stəkan istəyir. nə alır?', en: 'dolma asks for a glass twice. what comes?' },
  choices: [
    {
      label: same('`AddTransient`'),
      mood: 'happy',
      says: { az: 'təzə!', en: 'fresh!' },
      example: csharp(packageLines + 'services.AddTransient<Glass>();\n' + twoGlasses, 'False'),
      meaning: {
        az: 'iki istək, iki obyekt. yüngül və içində heç nə saxlamayan class-lar üçün rahatdır.',
        en: 'you asked twice, so there are two objects. this suits light classes that keep nothing inside.',
      },
      Picture: FreshEveryTime,
    },
    {
      label: same('`AddSingleton`'),
      mood: 'shocked',
      says: { az: 'eyni.', en: 'same.' },
      example: csharp(packageLines + 'services.AddSingleton<Glass>();\n' + twoGlasses, 'True'),
      meaning: {
        az: 'obyekt bir dəfə yarandı, hamı onu paylaşır. içində bir qonağın məlumatını saxlasan, o biri qonaq da görər, ona görə ehtiyatlı ol.',
        en: 'the object was made once, and everybody shares it. if you keep the data of one guest in it, the next guest sees it too, so be careful.',
      },
      Picture: OneForAll,
    },
    {
      label: same('`AddScoped`'),
      mood: 'sleepy',
      says: { az: 'bizimki.', en: 'ours.' },
      example: csharp(packageLines + 'services.AddScoped<Glass>();\n' + scopes, 'True\nFalse'),
      meaning: {
        az: '`table1`-in içində obyekt birdir, `table2` isə öz obyektini aldı. burada scope-ları əllə açdıq, ASP.NET Core isə hər sorğu üçün özü açır.',
        en: 'inside `table1` there is one object, and `table2` got its own. here we opened the scopes by hand, but ASP.NET Core opens one for every request by itself.',
      },
      Picture: OnePerTable,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'oven-timer', idea: 'injection',
    question: { az: 'bu class-ın problemi nədir?', en: 'what is the problem with this class?' },
    example: { language: 'csharp', code: 'class Oven\n{\n    Timer timer = new Timer();\n    public void Bake() { timer.Start(); }\n}' },
    options: [
      { az: 'ona kənardan başqa `Timer` vermək olmur', en: 'you can’t hand it another `Timer` from outside' },
      { az: '`new` yalnız top-level statement-lərdə yazılır', en: '`new` is only allowed in top-level statements' },
      { az: '`Bake()` hər çağırışda təzə `Timer` yaradır', en: '`Bake()` makes a new `Timer` at every call' },
      { az: 'constructor-u olmayan class işə düşmür', en: 'a class without a constructor does not run' },
    ],
    explanation: {
      az: '`Oven` öz `Timer`-ini içəridə düzəldir. test üçün saxta timer vermək istəsən, class-ın özünü dəyişməlisən.',
      en: '`Oven` makes its own `Timer` inside. to give it a fake one for a test, you would have to change the class.',
    },
  },
  {
    kind: 'output', id: 'two-bells', idea: 'interface',
    example: csharp('new Door(new Dog());\nnew Door(new Bell());\n\ninterface ISound { string Make(); }\nclass Bell : ISound\n{\n    public string Make() => "ding";\n}\nclass Dog : ISound\n{\n    public string Make() => "woof";\n}\nclass Door\n{\n    public Door(ISound sound)\n    {\n        Console.WriteLine(sound.Make());\n    }\n}', 'woof\nding'),
    explanation: {
      az: '`Door` bir dənə class-dır, amma hər qapıya başqa `ISound` verilib: birinciyə it, ikinciyə zəng.',
      en: '`Door` is one class, but each door got another `ISound`: the first one a dog, the second one a bell.',
    },
  },
  {
    kind: 'choice', id: 'which-constructor', idea: 'injection',
    question: { az: '`Letter` class-ına məktub göndərən `ISender` lazımdır. constructor injection hansıdır?', en: 'the class `Letter` needs an `ISender`. which one is constructor injection?' },
    options: [
      same('`public Letter(ISender s) { sender = s; }`'),
      same('`public Letter() { sender = new Sender(); }`'),
      same('`ISender sender = new Sender();`'),
      same('`static ISender sender = new Sender();`'),
    ],
    explanation: {
      az: 'yalnız `Letter(ISender s)` obyekti kənardan alır. qalanlarında `Letter` onu özü düzəldir.',
      en: 'only `Letter(ISender s)` gets the object from outside. in the others `Letter` makes it itself.',
    },
  },
  {
    kind: 'output', id: 'rainy-day', idea: 'fake',
    example: csharp('var shop = new Shop(new FakeSky());\nConsole.WriteLine(shop.Offer());\n\ninterface ISky { bool Rains(); }\nclass FakeSky : ISky\n{\n    public bool Rains() => true;\n}\nclass Shop\n{\n    ISky sky;\n    public Shop(ISky given) { sky = given; }\n    public string Offer()\n    {\n        if (sky.Rains()) { return "umbrella"; }\n        return "ice cream";\n    }\n}', 'umbrella'),
    explanation: {
      az: 'saxta səma həmişə `true` deyir, yəni yağış yağır. bayırda günəş olsa da, `Shop`-un yağışlı günü yoxlanıldı.',
      en: 'the fake sky always says `true`, it rains. the rainy day of the `Shop` was tested, even if the sun is out.',
    },
  },
  {
    kind: 'output', id: 'lamp-and-cup', idea: 'lifetime',
    example: csharp(packageLines + 'services.AddSingleton<Lamp>();\nservices.AddTransient<Cup>();\nvar p = services.BuildServiceProvider();\nConsole.WriteLine(\n    p.GetRequiredService<Cup>() ==\n    p.GetRequiredService<Cup>());\nConsole.WriteLine(\n    p.GetRequiredService<Lamp>() ==\n    p.GetRequiredService<Lamp>());\n\nclass Lamp { }\nclass Cup { }', 'False\nTrue'),
    explanation: {
      az: '`Cup` transient-dir: iki istək, iki obyekt. `Lamp` singleton-dur: hər dəfə eyni obyekt gəlir.',
      en: '`Cup` is transient: we asked twice and got two objects. `Lamp` is a singleton: the same object comes every time.',
    },
  },
  {
    kind: 'choice', id: 'two-requests', idea: 'lifetime',
    question: { az: 'web proqramda `Cart` `AddScoped` ilə yazılıb. iki sorğu gəldi, hərəsi `Cart`-ı üç dəfə istədi. neçə `Cart` yarandı?', en: 'in a web app `Cart` is added with `AddScoped`. two requests came in, and each one asked for the `Cart` three times. how many `Cart`s were made?' },
    options: [
      { az: '2, hər sorğuya bir dənə', en: '2, one for every request' },
      { az: '6, hər istəyə bir dənə', en: '6, one every time somebody asked' },
      { az: '1, bütün proqrama bir dənə', en: '1, one for the whole program' },
      { az: '3, bir sorğudakı istəklər qədər', en: '3, as many as one request asked for' },
    ],
    explanation: {
      az: 'scoped bir scope-un içində birdir, sorğu isə bir scope-dur. 6 transient-də, 1 singleton-da olardı.',
      en: 'scoped means one inside a scope, and a request is a scope. transient would give 6, singleton 1.',
    },
  },
  {
    kind: 'choice', id: 'missing-line', idea: 'container',
    question: { az: '`Kitchen`-in constructor-u `IOven` istəyir, amma siyahıya yalnız `Kitchen` yazılıb. nə olur?', en: 'the constructor of `Kitchen` asks for an `IOven`, but only `Kitchen` is on the list. what happens?' },
    options: [
      { az: '`Kitchen` istənəndə exception olur', en: 'there is an exception when you ask for `Kitchen`' },
      { az: 'compiler xəta verir, proqram işə düşmür', en: 'the compiler gives an error, the program does not start' },
      { az: '`Kitchen` yaranır, `IOven` isə `null` olur', en: '`Kitchen` is made, and its `IOven` is `null`' },
      { az: 'container uyğun class-ı özü tapıb verir', en: 'the container finds a class that fits by itself' },
    ],
    explanation: {
      az: 'container yalnız siyahıda olanı bilir: “Unable to resolve service for type \'IOven\'”. compiler siyahını yoxlamır.',
      en: 'the container only knows what is on the list: “Unable to resolve service for type \'IOven\'”. the compiler does not check the list.',
    },
  },
  {
    kind: 'choice', id: 'why-interface', idea: 'interface',
    question: { az: '`class Taxi { public Taxi(Car car) ... }`. niyə `Car` yerinə `ICar` yazmaq daha rahatdır?', en: '`class Taxi { public Taxi(Car car) ... }`. why is it handier to write `ICar` instead of `Car`?' },
    options: [
      { az: '`Taxi`-yə `ICar` sözü verən hər class-ı vermək olar', en: 'you can hand `Taxi` any class that promises `ICar`' },
      { az: '`Taxi` onda `Car`-ı constructor-suz da ala bilər', en: 'then `Taxi` can get the `Car` without a constructor' },
      { az: 'interface-dən birbaşa `new ICar()` yazmaq olur', en: 'you can write `new ICar()` directly' },
      { az: '`ICar` yazanda proqram daha sürətli işləyir', en: 'the program runs faster with `ICar`' },
    ],
    explanation: {
      az: 'elektrikli maşın da, test üçün saxta maşın da uyğun gəlir. interface özü yalnız sözdür, ondan `new` ilə obyekt yaratmaq olmur.',
      en: 'an electric car fits, and so does a fake one for a test. the interface itself is only a promise, you can’t make an object from it with `new`.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-di', idea: 'injection',
    question: { az: 'dependency injection nədir?', en: 'what is dependency injection?' },
    options: [
      { az: 'class-a lazım olan obyekti ona kənardan vermək', en: 'handing a class the objects it needs from outside' },
      { az: 'class-ın lazım olan obyekti özü yaratması', en: 'a class making the objects it needs by itself' },
      { az: 'proqrama internetdən əlavə package yükləmək', en: 'downloading extra packages for a program' },
    ],
    explanation: { az: 'container bunun üçün rahat alətdir, amma DI onsuz da olur: adi constructor bəsdir.', en: 'a container is a handy tool for it, but DI works without one too: a plain constructor is enough.' },
  },
  {
    kind: 'choice', id: 'k-testing', idea: 'fake',
    question: { az: 'DI test yazmağa necə kömək edir?', en: 'how does DI help with testing?' },
    options: [
      { az: 'əsl obyektin yerinə saxtasını vermək olur', en: 'you can hand over a fake instead of the real object' },
      { az: 'container testləri özü yazıb işə salır', en: 'the container writes and runs the tests itself' },
      { az: 'DI olan kodda səhv olmur, test lazım deyil', en: 'code with DI has no bugs, so it needs no tests' },
    ],
    explanation: { az: 'saxta saat, saxta ödəniş, saxta məktub: test tez və hər dəfə eyni cavabla işləyir.', en: 'a fake clock, a fake payment, a fake mail: the test is fast and gives the same answer every time.' },
  },
  {
    kind: 'choice', id: 'k-three-lifetimes', idea: 'lifetime',
    question: { az: 'singleton, scoped və transient nə ilə fərqlənir?', en: 'how do singleton, scoped and transient differ?' },
    options: [
      { az: 'proqrama bir, scope-a bir, hər istəyə bir obyekt', en: 'one object per program, one per scope, a new one every time you ask' },
      { az: 'hər istəyə bir, scope-a bir, proqrama bir obyekt', en: 'a new object every time you ask, one per scope, one per program' },
      { az: 'bir, iki və ya üç constructor parametri olan class', en: 'classes with one, two or three constructor parameters' },
    ],
    explanation: { az: 'sırası ilə: singleton bütün proqram, scoped bir sorğu, transient hər dəfə təzə.', en: 'in this order: singleton for the whole program, scoped for one web request, transient new every time.' },
  },
  {
    kind: 'choice', id: 'k-container', idea: 'container',
    question: { az: 'DI container nə edir?', en: 'what does a DI container do?' },
    options: [
      { az: 'siyahıya baxıb obyektləri yaradır və bir-birinə verir', en: 'it looks at a list, makes the objects and hands them to each other' },
      { az: 'proqramı istənilən kompüterdə işləyən qutuya yığır', en: 'it packs the program into a box that runs on any computer' },
      { az: 'çox dəyəri bir yerdə saxlayır, `List` və `Dictionary` kimi', en: 'it keeps many values together, like a `List` or a `Dictionary`' },
    ],
    explanation: { az: 'proqramı qutuya yığan Docker-dir, onun da container-i var, amma bu, tamam başqa şeydir.', en: 'the one that packs programs into boxes is Docker. it has containers too, but they are something else entirely.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'class ona lazım olanı özü düzəltmir, constructor-da istəyir. onda ona başqa su, başqa saat, başqa database vermək olur, testdə isə saxtasını.',
    en: 'a class does not make what it needs, it asks for it in its constructor. then you can change the water, the clock or the database from outside, and use a fake one in a test.',
  },
  opening: {
    cast: { left: 'xezri', behind: 'samo', right: 'nergiz' },
    Props: WellProps,
    shots: [
      { seconds: 1.6, speaker: 'nergiz', text: { az: 'samo, xəzriyə bir çay!', en: 'samo, one tea for xəzri!' }, moods: { nergiz: 'happy', xezri: 'happy' } },
      { seconds: 2, speaker: 'samo', text: { az: 'oldu. əvvəlcə bir quyu qazım.', en: 'sure. first i’ll dig a well.' }, moods: { samo: 'calm', nergiz: 'shocked' } },
      { seconds: 1.7, speaker: 'xezri', text: { az: 'quyu?! bir stəkan çaya görə?!', en: 'a well?! for one glass of tea?!' }, moods: { xezri: 'shocked', nergiz: 'shocked' } },
      { seconds: 2.3, speaker: 'samo', text: { az: 'sonra boru, nasos… cüməyə hazırdır.', en: 'then pipes, a pump… ready by friday.' }, moods: { samo: 'smug', xezri: 'crying', nergiz: 'sleepy' } },
      { seconds: 2, speaker: 'nergiz', text: { az: 'sən dəmlə, suyu mən verərəm!', en: 'you brew, i’ll hand you the water!' }, moods: { nergiz: 'happy', samo: 'shocked', xezri: 'loving' } },
      { seconds: 1.7, speaker: 'samo', text: { az: 'bəs mənim quyum?..', en: 'but what about my well?..' }, moods: { samo: 'crying', nergiz: 'happy', xezri: 'happy' } },
    ],
  },
  parts: [handedOver, anyWater, fakes, container, lifetimes],
  mistakes: [
    {
      title: { az: 'verilən obyekti almayıb özü `new` yazmaq', en: 'ignoring the gift and writing `new` anyway' },
      wrong: csharp('var samo = new Samovar(new Bottle());\nConsole.WriteLine(samo.Brew());\n' + waterRule + samovar.replace('water = given;', 'water = new Tap();') + tap + bottle, 'tap tea'),
      right: { language: 'csharp', code: samovar.trim() },
      why: {
        az: 'constructor suyu istəyir, amma işlətmir. xəta yoxdur, şüşə verdik, krandan çay gəldi. verilən obyekti field-ə yazanda (`water = given;`) `bottle tea` alınır.',
        en: 'the constructor asks for water and does not use it. there is no error, but we gave a bottle and got tea from the tap. put what you are given into the field (`water = given;`), and you get `bottle tea`.',
      },
    },
    {
      title: { az: 'interface-i siyahıya yazmamaq', en: 'leaving the interface off the list' },
      wrong: csharp(packageLines + 'services.AddTransient<Tap>();\nvar provider = services.BuildServiceProvider();\nvar water = provider\n    .GetRequiredService<IWater>();\nConsole.WriteLine(water.Get());\n' + waterRule + tap, "Unhandled exception. System.InvalidOperationException: No service for type 'IWater' has been registered."),
      right: { language: 'csharp', code: 'services.AddTransient<IWater, Tap>();' },
      why: {
        az: '`AddTransient<Tap>()` yalnız “`Tap` istəsələr” deməkdir. container `Tap`-ın həm də `IWater` olduğunu özündən tapmır, solda istənilən, sağda verilən tip yazılır.',
        en: '`AddTransient<Tap>()` only means “if somebody asks for a `Tap`”. the container does not guess that a `Tap` is an `IWater` too: write the type they ask for on the left, and the type you give on the right.',
      },
    },
    {
      title: { az: 'singleton-a scoped obyekt vermək', en: 'giving a scoped object to a singleton' },
      wrong: csharp(packageLines + 'services.AddScoped<Glass>();\nservices.AddSingleton<Waiter>();\nvar provider = services\n    .BuildServiceProvider(validateScopes: true);\nprovider.GetRequiredService<Waiter>();\n\nclass Glass { }\nclass Waiter\n{\n    public Waiter(Glass glass) { }\n}', "Unhandled exception. System.InvalidOperationException: Cannot consume scoped service 'Glass' from singleton 'Waiter'."),
      right: { language: 'csharp', code: 'services.AddScoped<Glass>();\nservices.AddScoped<Waiter>();' },
      why: {
        az: 'singleton bütün proqram boyu yaşayır və masanın stəkanını da özü ilə saxlayardı: hamı bir stəkandan içərdi. `validateScopes: true` bunu yoxlayır, ASP.NET Core development mühitində özü də yoxlayır.',
        en: 'a singleton lives as long as the program, and it would keep the glass of one table all that time: everybody would drink from it. `validateScopes: true` checks for that, and ASP.NET Core does it by itself in the development environment.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'dependency class-ın işləmək üçün ehtiyacı olan başqa obyektdir', en: 'a dependency is another object that a class needs for its work' },
      { az: 'dependency-ni class-ın içində `new` ilə yaratma, constructor-da istə', en: 'don’t make a dependency with `new` inside the class, ask for it in the constructor' },
      { az: 'class yox, interface istə: `Samovar(IWater given)`', en: 'ask for an interface and not for a class: `Samovar(IWater given)`' },
      { az: 'testdə əslinin yerinə saxtasını ver', en: 'in a test, hand over a fake instead of the real thing' },
      { az: 'container siyahıya baxıb hər şeyi özü yaradır: `AddTransient<IWater, Tap>()`', en: 'the container makes everything from a list: `AddTransient<IWater, Tap>()`' },
      { az: 'transient: hər dəfə təzə, scoped: sorğuya bir, singleton: proqrama bir', en: 'transient: new every time, scoped: one per web request, singleton: one per program' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'hər müştəriyə işinə uyğun həlli ver.', en: 'give every customer the solution that fits.' },
    customers: [
      { who: 'nergiz', order: { az: 'hər dəfə təzə, heç kimin toxunmadığı dəsmal istəyirəm!', en: 'i want a fresh napkin every time, untouched by anybody!' }, answers: [same('`AddTransient<Napkin>()`'), same('`AddSingleton<Napkin>()`'), same('`AddScoped<Napkin>()`')] },
      { who: 'kamran', order: { az: 'divar saatı birdir, bütün çayxana ona baxır.', en: 'there is one clock on the wall, and the whole house looks at it.' }, answers: [same('`AddSingleton<WallClock>()`'), same('`AddTransient<WallClock>()`'), same('`AddScoped<WallClock>()`')] },
      { who: 'dolma', order: { az: 'hər sorğuya bir hesab.', en: 'one bill per request.' }, answers: [same('`AddScoped<Bill>()`'), same('`AddSingleton<Bill>()`'), same('`AddTransient<Bill>()`')] },
      { who: 'noxud', order: { az: 'gecə 23-ü günorta yoxlamaq istəyirəm. dahiyəm axı!', en: 'i want to test 11 at night at noon. i am a genius after all!' }, answers: [same('`new Door(new FakeClock())`'), same('`new Door(new RealClock())`'), same('`Thread.Sleep(…)`')] },
      { who: 'lale', order: { az: 'suyu dəyişəndə `Samovar`-ı açmaq istəmirəm.', en: 'i don’t want to open `Samovar` whenever the water changes.' }, answers: [same('`Samovar(IWater given)`'), same('`water = new Tap();`'), same('`Samovar(Tap given)`')] },
      { who: 'xezri', order: { az: '`IWater` istədim, “not registered” dedi! siyahıya nə yazaq?', en: 'i asked for `IWater` and it said “not registered”! what goes on the list?' }, answers: [same('`AddTransient<IWater, Tap>()`'), same('`AddTransient<Tap>()`'), same('`AddTransient<Samovar>()`')] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: dependency injection in .NET', url: 'https://learn.microsoft.com/en-us/dotnet/core/extensions/dependency-injection' },
    { title: 'Microsoft Learn: service lifetimes', url: 'https://learn.microsoft.com/en-us/dotnet/core/extensions/dependency-injection/service-lifetimes' },
    { title: 'Microsoft Learn: file-based apps and #:package', url: 'https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps' },
  ],
}
