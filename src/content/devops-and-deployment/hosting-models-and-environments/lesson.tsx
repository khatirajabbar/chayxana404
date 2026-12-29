import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import { terminal } from '../terminal'
import { project, published, running } from './house'
import {
  AtHome, Forgot, NoSuchRoom, Opened, OtherBuild, OtherSetting, PackedBox, Platform, Rehearsal, Remembered, RoofProps, SameBuild, Serverless, Stage,
  StaticHosting, TwoCopies, VirtualMachine, WithRuntime, WrongFolder,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// ---- part 1: a small web project that says the price when it starts ----

const priceProgram = `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/", () => "hot tea");

Console.WriteLine("tea: " + app.Configuration["TeaPrice"]);
app.Run();`
const two = { 'appsettings.json': '{ "TeaPrice": 2 }' }
const teaHouse = project(priceProgram, two)
const box = published(priceProgram, two)
const byHand: LocalizedText = { az: '29 dekabr 2026-da çap etdi (qısaldılıb)', en: 'printed on 29 December 2026 (shortened)' }

const publish: Part = {
  title: { az: 'serverə nə gedir: `dotnet publish`', en: 'what goes to the server: `dotnet publish`' },
  paragraphs: [
    {
      az: 'öz kompüterində `dotnet run` yazırsan: o, kodu build edir və işə salır, bunun üçün SDK və kodun özü lazımdır. serverə isə mətbəxi yox, hazır yeməyi aparırlar. `dotnet publish -o ../out` proqramı `out` qovluğuna yığır: build olunmuş `TeaHouse.dll`, ayar faylları və lazım olan paketlər.',
      en: 'on your computer you type `dotnet run`: it builds the code and starts it, and for that it needs the SDK and the code. but you don’t take the kitchen to the server, you take the finished meal. `dotnet publish -o ../out` packs the program into the folder `out`: the built `TeaHouse.dll`, the settings files and the packages it needs.',
    },
    {
      az: 'serverdə onu `dotnet TeaHouse.dll` işə salır. bunun üçün SDK lazım deyil, ASP.NET Core runtime bəs edir: hazır proqramı işlədən hissə. `--self-contained` runtime-ı da qovluğa qoyur, onda serverdə .NET quraşdırmaq lazım gəlmir.',
      en: 'on the server, `dotnet TeaHouse.dll` starts it. you don’t need the SDK for that, the ASP.NET Core runtime is enough: the piece that runs finished programs. `--self-contained` puts the runtime into the folder too, and then .NET does not have to be installed on the server.',
    },
    {
      az: '`launchSettings.json` bu qovluğa düşmür. ona görə mühit `Production`, port 5000 olur. bu dərsdəki serverlər həqiqətən işləyib, yalnız sınaqda port 4172 idi, biz onu 5000 ilə əvəz etmişik. mesajların da bir hissəsini çıxarmışıq.',
      en: '`launchSettings.json` does not go into this folder. so the environment is `Production`, and the port is 5000. the servers in this lesson really ran, only the port was 4172 when we tried it, and we wrote 5000 instead. we also left out some of the messages.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud çayxananı qutuya yığıb serverə aparır. proqram çayın qiymətini `appsettings.json`-dan oxuyur.', en: 'noxud packs the tea house into a box and takes it to the server. the program reads the price of tea from `appsettings.json`.' },
  choices: [
    {
      label: { az: 'qutuya yığ', en: 'pack the box' },
      mood: 'smug',
      says: { az: 'mətbəxi qoydum qalsın. çayı götürdüm.', en: 'i left the kitchen. i took the tea.' },
      example: terminal(teaHouse, 'dotnet publish -o ../out\nls ../out', 'TeaHouse -> /home/lale/tea-house/out/\nappsettings.json\nTeaHouse\nTeaHouse.deps.json\nTeaHouse.dll\nTeaHouse.pdb\nTeaHouse.runtimeconfig.json\nTeaHouse.staticwebassets.endpoints.json\nweb.config'),
      meaning: {
        az: '`Program.cs` siyahıda yoxdur: serverə build olunmuş `TeaHouse.dll` gedir, kodun özü yox. `publish` kodu `Release` rejimində, yəni istifadəçilər üçün build edir.',
        en: '`Program.cs` is not in the list: the built `TeaHouse.dll` goes to the server, not the code. `publish` builds in the mode `Release`, the one for real users.',
      },
      Picture: PackedBox,
    },
    {
      label: { az: 'qutunu aç və işə sal', en: 'open the box and start it' },
      mood: 'happy',
      says: { az: 'açdım, qaynadı! yolda dağılmayıb!', en: 'opened it, and it boils! nothing broke on the way!' },
      example: terminal(teaHouse + 'dotnet publish -o ../out\n', 'cd ../out\ndotnet TeaHouse.dll', 'tea: 2\nNow listening on: http://localhost:5000\nHosting environment: Production\nContent root path: /home/lale/tea-house/out'),
      meaning: {
        az: 'proqram qiyməti yanındakı `appsettings.json`-dan oxudu. mühiti heç kim yazmayıb, deməli, `Production`-dır.',
        en: 'the program read the price from the `appsettings.json` next to it. nobody set an environment, so it is `Production`.',
      },
      Picture: Opened,
    },
    {
      label: { az: 'başqa qovluqdan işə sal', en: 'start it from another folder' },
      mood: 'shocked',
      says: { az: 'çay neçəyədir? boş yer qədər?!', en: 'how much is the tea? as much as nothing?!' },
      example: terminal(teaHouse + 'dotnet publish -o ../out\n', 'cd ..\ndotnet out/TeaHouse.dll', 'tea:\nNow listening on: http://localhost:5000\nHosting environment: Production\nContent root path: /home/lale/tea-house'),
      meaning: {
        az: '`Content root path` ayarların axtarıldığı qovluqdur, adətən terminalın durduğu yer. orada `appsettings.json` yoxdur: xəta çıxmadı, qiymət isə boş qaldı. əvvəl `cd` ilə `out`-a keç.',
        en: '`Content root path` is the folder where the settings are looked for, usually the one your terminal is in. there is no `appsettings.json` there: no error, but the price is empty. go into `out` with `cd` first.',
      },
      Picture: WrongFolder,
    },
    {
      label: same('`--self-contained`'),
      mood: 'crying',
      says: { az: 'qutuya mətbəxin yarısını qoydum. belim!', en: 'half the kitchen is in this box. my back!' },
      example: { language: 'bash', code: 'dotnet publish -o ../out\ndotnet publish -o ../big --self-contained\nls ../out | wc -l\nls ../big | wc -l', prints: '9\n335', outputTitle: byHand },
      meaning: {
        az: 'bunu təzə `dotnet new web` layihəsində əl ilə işlətdik: 9 fayl əvəzinə 335, qalanı .NET-in özüdür (say sistemə və versiyaya görə dəyişir). bu qutu yalnız build olunduğu növ sistemdə işləyir (`-r linux-x64` ilə serverin növünü yazırsan). .NET-in təhlükəsizlik yeniləmələri də artıq sənin işindir: yenidən publish edirsən.',
        en: 'we ran this by hand in a fresh project from `dotnet new web`: 335 files instead of 9, and the rest is .NET itself (the number depends on the system and the version). this box only runs on the kind of system it was built for (with `-r linux-x64` you name the kind of the server). and security updates of .NET are now your job too: you publish again.',
      },
      Picture: WithRuntime,
    },
  ],
}

// ---- part 2 ----

const table = (mine: string[], rows = ['data', 'program', '.NET', 'system', 'machine']): Example => ({
  language: 'text',
  code: rows.map((row) => row.padEnd(9) + '-> ' + (mine.includes(row) ? 'you' : 'provider')).join('\n'),
})

const models: Part = {
  title: { az: 'damı kim düzəldir: hosting modelləri', en: 'who fixes the roof: hosting models' },
  paragraphs: [
    {
      az: 'hosting proqramının yaşadığı yerdir. modellər bir sualla fərqlənir: nəyə sən baxırsan, nəyə isə provider, yəni yeri verən şirkət? serverin öz otağındadırsa, hər şey sənindir: dəmir, elektrik, əməliyyat sistemi, yeniləmələr.',
      en: 'hosting is the place where your program lives. the models differ in one question: what do you look after, and what does the provider, the company that gives you the place? if the server stands in your own room, all of it is yours: the metal, the electricity, the operating system, the updates.',
    },
    {
      az: 'virtual maşında (VM) dəmirə provider baxır, sən isə içi boş kompüter alırsan: sistemin yeniləmələri, .NET və proqram səndədir. platformada (PaaS) sən yalnız proqramı verirsən, sistemi və .NET-i provider saxlayır.',
      en: 'with a virtual machine (VM) the provider looks after the metal, and you get an empty computer: the updates of the system, .NET and the program are yours. on a platform (PaaS) you only hand over your program, and the provider keeps the system and .NET.',
    },
    {
      az: 'serverless adına baxma, server yenə var. sən funksiyalar verirsən, provider onları yalnız sorğu gələndə işlədir. uzun sakitlikdən sonra ilk sorğu çox vaxt ləng olur, çünki proqram yenidən oyanır: buna cold start deyilir.',
      en: 'don’t let the name serverless fool you, there is still a server. you hand over functions, and the provider runs them only when a request comes. after a long silence the first request is often slow, because the program has to wake up: this is called a cold start.',
    },
    {
      az: 'static hosting isə yalnız hazır faylları verir: HTML, CSS, JavaScript, şəkil. orada C# işləmir. səhifələrini ora qoya bilərsən, API üçün isə yuxarıdakılardan biri lazımdır.',
      en: 'static hosting only gives out finished files: HTML, CSS, JavaScript, pictures. no C# runs there. you can put your pages there, but an API needs one of the others.',
    },
    {
      az: 'bir şey bütün modellərdə səndə qalır: data-n, istifadəçi hesabları, giriş icazələri və ayarlar. qiymətlər və limitlər isə tez-tez dəyişir, seçməzdən əvvəl provider-in öz səhifəsinə bax.',
      en: 'one thing stays with you in every model: your data, the accounts of your users, who may get in, and the settings. prices and limits change often, so look at the provider’s own page before you choose.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'gecə saat üçdə nəsə sınıb. kamran soruşur: kim oyanır?', en: 'something broke at three in the morning. kamran asks: who gets up?' },
  choices: [
    {
      label: { az: 'virtual maşın', en: 'virtual machine' },
      mood: 'sleepy',
      says: { az: 'sən oyanırsan. bina mənim deyil, açar səndədir.', en: 'you get up. not my building, and you have the key.' },
      example: table(['data', 'program', '.NET', 'system']),
      meaning: {
        az: 'ən çox azadlıq buradadır: istədiyini quraşdırırsan. əvəzi budur ki, sistemi yeniləməsən, onun açıq qalan zəifliyi də sənindir. (cədvəllər təxminidir, sərhədi hər provider özü yazır.)',
        en: 'this gives you the most freedom: you install what you like. the price is that when you don’t update the system, its open weakness is yours too. (the tables are a rough picture, every provider writes down its own border.)',
      },
      Picture: VirtualMachine,
    },
    {
      label: { az: 'platforma', en: 'platform' },
      mood: 'happy',
      says: { az: 'dam axırsa, onlar oyanır. çay bitsə, sən.', en: 'if the roof leaks, they get up. if the tea is gone, you do.' },
      example: table(['data', 'program']),
      meaning: {
        az: 'publish olunmuş qovluğu verirsən, .NET versiyasını ayardan seçirsən, qalanı platformadadır. proqramındakı bug isə yenə sənindir: platforma sənin kodunu düzəltmir.',
        en: 'you hand over the published folder, choose the version of .NET in the settings, and the platform does the rest. a bug in your program is still yours: a platform does not repair your code.',
      },
      Picture: Platform,
    },
    {
      label: same('serverless'),
      mood: 'smug',
      says: { az: 'burada hamı yatır. qapı döyülənə qədər.', en: 'everybody is asleep here. until somebody knocks.' },
      example: table(['data', 'program']),
      meaning: {
        az: 'baxılası şeylər platformadakı kimidir, fərq vaxtdadır: funksiya adətən yalnız sorğu olanda işləyir və çox vaxt elə ona görə ödənilir. gün boyu sorğu gəlirsə, bu üstünlük azalır.',
        en: 'you look after the same things as on a platform. the difference is the time: a function usually runs only when there is a request, and that is often what you pay for. if requests come all day, this advantage shrinks.',
      },
      Picture: Serverless,
    },
    {
      label: same('static hosting'),
      mood: 'shocked',
      says: { az: 'menyu var, mətbəx yoxdur! şübhəli yerdir!', en: 'a menu but no kitchen! what a suspicious place!' },
      example: { language: 'text', code: 'index.html   -> you\nsite.css     -> you\nProgram.cs   -> nobody runs it here\nsystem       -> provider\nmachine      -> provider' },
      meaning: {
        az: '`fetch` ilə API çağıran səhifə burada yaşaya bilər, API-nin özü isə yox. baxılası şey azdır, çünki sorğuya cavab verən kod yoxdur.',
        en: 'a page that calls an API with `fetch` can live here, but the API itself can’t. there is little to look after, because there is no code that answers requests.',
      },
      Picture: StaticHosting,
    },
  ],
}

// ---- part 3 ----

const counter = `var app = WebApplication.CreateBuilder(args).Build();
int orders = 0;

app.MapPost("/orders", () =>
{
    orders++;
    return orders;
});

app.Run();`
const counterInFile = counter.replace('int orders = 0;\n', 'string book = "../orders.txt";\n')
  .replace('    orders++;\n    return orders;', '    File.AppendAllText(book, "tea\\n");\n    return File.ReadAllLines(book).Length;')
// The program that is running was published, and Program.cs lies next to it so that the page can show it.
const withCode = (program: string) => published(program) + 'cp ../TeaHouse/Program.cs .\n'
const order = 'curl -X POST localhost:5000/orders'

const memory: Part = {
  title: { az: 'serverin yaddaşı dolab deyil', en: 'the memory of a server is not a cupboard' },
  paragraphs: [
    {
      az: 'platforma proqramını istənilən vaxt yenidən başlada bilər: yeni versiya gəlib, maşın dəyişib, serverless-də isə sakitlik olub. adi dəyişəndəki hər şey bu anda itir.',
      en: 'a platform may restart your program at any time: a new version came, the machine was changed, or, with serverless, it was quiet for a while. everything in an ordinary variable is lost at that moment.',
    },
    {
      az: 'sorğu çoxalanda isə platforma proqramın bir neçə nüsxəsini yanaşı işlədə bilər. hər nüsxənin öz yaddaşı var, sorğunun hansına düşəcəyini sən seçmirsən.',
      en: 'and when there are many requests, a platform can run several copies of your program side by side. each copy has its own memory, and you don’t choose which one gets a request.',
    },
    {
      az: 'ona görə qalmalı olan data proqramdan kənarda saxlanır, adətən database-də. bunu qurana qədər diskə də arxayın olma: bir çox platformada proqramın yanındakı fayllar yeni versiya ilə birlikdə silinir. “caching” dərsindəki `IMemoryCache` də belə yaddaşdadır: itsə, data yenidən oxunur.',
      en: 'so data that has to stay is kept outside the program, usually in a database. don’t count on the disk either: on many platforms, files next to the program are gone when a new version comes. the `IMemoryCache` from the lesson “caching” lives in this memory too: when it is lost, the data is read again.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'hər sorğu bir çay sifarişidir, cavab isə sifarişlərin sayıdır. xəzri aradan keçir.', en: 'every request orders one tea, and the answer is the number of orders. xəzri blows through.' },
  choices: [
    {
      label: { az: 'proqram yenidən başlayır', en: 'the program restarts' },
      mood: 'smug',
      says: { az: 'bir üfürdüm, hər şeyi unutdu. mən heç nə etmədim!', en: 'one little puff, and it forgot everything. not me!' },
      example: terminal(running(withCode(counter), { restartAfter: 2 }), `cat Program.cs\n${order}\n${order}\n# the platform starts the program again\n${order}`, 'var app = WebApplication.CreateBuilder(args).Build();\nint orders = 0;\n\napp.MapPost("/orders", () =>\n{\n    orders++;\n    return orders;\n});\n\napp.Run();\n1\n2\n1'),
      meaning: {
        az: 'üçüncü sifarişə 3 yox, 1 dedi: `orders` yenidən 0-dan başladı. xəta yoxdur, status code-lar 200-dür, sifarişlər isə yoxa çıxıb.',
        en: 'the third order got a 1 and not a 3: `orders` started from 0 again. there is no error, the status codes are 200, and the orders are gone.',
      },
      Picture: Forgot,
    },
    {
      label: { az: 'iki nüsxə yanaşı', en: 'two copies side by side' },
      mood: 'shocked',
      says: { az: 'iki çayxana var! hansı düz deyir?', en: 'there are two tea houses! which one is right?' },
      example: terminal(running(withCode(counter), { twoCopies: true }), `${order}\n${order}\ncurl -X POST localhost:5001/orders`, '1\n2\n1'),
      meaning: {
        az: 'eyni proqram iki portda işləyir. cəmi üç sifariş var, amma birinci nüsxə 2, ikinci 1 deyir. heç biri düzgün cavabı bilmir.',
        en: 'the same program runs on two ports. there are three orders, but one copy says 2 and the other says 1. neither of them knows the right answer.',
      },
      Picture: TwoCopies,
    },
    {
      label: { az: 'say kənarda saxlanır', en: 'the number is kept outside' },
      mood: 'crying',
      says: { az: 'üfürürəm, üfürürəm, unutmur!', en: 'i blow and blow, and it won’t forget!' },
      example: terminal(running(withCode(counterInFile), { restartAfter: 2 }), `cat Program.cs\n${order}\n${order}\n# the platform starts the program again\n${order}`, 'var app = WebApplication.CreateBuilder(args).Build();\nstring book = "../orders.txt";\n\napp.MapPost("/orders", () =>\n{\n    File.AppendAllText(book, "tea\\n");\n    return File.ReadAllLines(book).Length;\n});\n\napp.Run();\n1\n2\n3'),
      meaning: {
        az: 'say 3-dür, proqramın yenidən başlaması ona dəymədi. burada database-in yerini proqramdan kənardakı fayl oynayır ki, nümunə qısa olsun. əsl saytda fayl yox, database işlət: iki nüsxə bir fayla eyni anda yazsa, qarışıq yaranar.',
        en: 'the number is 3, the restart did not touch it. to keep the example short, a file outside the program plays the database. on a real site use a database instead of a file: two copies that write to one file at the same time make a mess.',
      },
      Picture: Remembered,
    },
  ],
}

// ---- part 4 ----

const roomProgram = `var app = WebApplication.CreateBuilder(args).Build();

Console.WriteLine(app.Environment.EnvironmentName
    + ": " + app.Configuration["Database"]);
app.Run();`
const rooms = published(roomProgram, {
  'appsettings.json': '{ "Database": "none" }',
  'appsettings.Development.json': '{ "Database": "tea-laptop" }',
  'appsettings.Staging.json': '{ "Database": "tea-rehearsal" }',
  'appsettings.Production.json': '{ "Database": "tea-real" }',
})

const environments: Part = {
  title: { az: 'ev, məşq, səhnə: üç mühit', en: 'home, rehearsal, stage: three environments' },
  paragraphs: [
    {
      az: '`Development` və `Production` tanışdır (“ASP.NET Core layihəsi qurmaq” dərsi). bir çox komanda araya üçüncüsünü qoyur: `Staging`, yəni məşq. o, `Production`-a mümkün qədər oxşayan ayrıca serverdir, amma qonaqlar ora girmir və data-sı əsl deyil.',
      en: 'you know `Development` and `Production` (the lesson “setting up an ASP.NET Core project”). many teams put a third one in between: `Staging`, the rehearsal. it is a separate server that is as much like `Production` as possible, but guests don’t go there, and its data is not the real one.',
    },
    {
      az: 'niyə lazımdır? “öz kompüterimdə işləyir” serverdə işləyəcəyinə söz vermir: orada başqa sistem, başqa ayarlar, başqa database var. fərqi `Staging`-də tapmaq qonaqların qarşısında tapmaqdan yaxşıdır.',
      en: 'what is it for? “it works on my computer” is no promise that it works on the server: the system, the settings and the database are different there. it is better to find the difference in `Staging` than in front of the guests.',
    },
    {
      az: 'proqram adı `ASPNETCORE_ENVIRONMENT`-dən oxuyur və həmin adın faylını da götürür: `appsettings.Staging.json`. ad sərbəst mətndir. səhv yazsan, xəta olmur, sadəcə o adda fayl tapılmır.',
      en: 'the program reads the name from `ASPNETCORE_ENVIRONMENT` and takes the file with that name too: `appsettings.Staging.json`. the name is free text. if you misspell it, there is no error, it just finds no file with that name.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz eyni qovluğu işə salır, yalnız mühitin adı dəyişir. proqram hansı database-i götürəcək?', en: 'nərgiz starts the same folder, only the name of the environment changes. which database will it take?' },
  choices: [
    {
      label: same('`Development`'),
      mood: 'calm',
      says: { az: 'evdəyəm. burada boşqab da sındırmaq olar.', en: 'i’m at home. here i may even break a plate.' },
      example: terminal(rooms, 'ASPNETCORE_ENVIRONMENT=Development dotnet TeaHouse.dll', 'Development: tea-laptop\nNow listening on: http://localhost:5000\nHosting environment: Development\nContent root path: /home/lale/tea-house/out'),
      meaning: {
        az: 'kompüterindəki database: silib yenidən doldurmaq olar. (dəyişəni əmrin qarşısında yazmaq macOS və Linux üçündür.)',
        en: 'the database on your computer: you can delete it and fill it again. (writing the variable in front of the command works on macOS and Linux.)',
      },
      Picture: AtHome,
    },
    {
      label: same('`Staging`'),
      mood: 'smug',
      says: { az: 'baş məşqdir. zal boşdur, işıq əsldir.', en: 'dress rehearsal. the hall is empty, the lights are real.' },
      example: terminal(rooms, 'ASPNETCORE_ENVIRONMENT=Staging dotnet TeaHouse.dll', 'Staging: tea-rehearsal\nNow listening on: http://localhost:5000\nHosting environment: Staging\nContent root path: /home/lale/tea-house/out'),
      meaning: {
        az: 'qovluq həmin qovluqdur, database isə məşq üçündür. `IsDevelopment()` burada `false`-dur: xətanın mətni `Production`-dakı kimi gizlədilir.',
        en: 'it is the same folder, but the database is for rehearsals. `IsDevelopment()` is `false` here: the text of an error is hidden, like in `Production`.',
      },
      Picture: Rehearsal,
    },
    {
      label: { az: 'heç nə yazma', en: 'write nothing' },
      mood: 'happy',
      says: { az: 'pərdə! çaylar əsl, qonaqlar əsl!', en: 'curtain up! real tea, real guests!' },
      example: terminal(rooms, 'dotnet TeaHouse.dll', 'Production: tea-real\nNow listening on: http://localhost:5000\nHosting environment: Production\nContent root path: /home/lale/tea-house/out'),
      meaning: {
        az: 'ad yazılmayanda `Production` götürülür. bu, ehtiyatlı seçimdir: unudulan server xətanın mətnini yad adama göstərmir. amma öz kompüterində belə açsan, əsl database-ə qoşula bilərsən.',
        en: 'without a name it is `Production`. that is the careful choice: a server that somebody forgot does not show the text of errors to strangers. but if you start it like this on your computer, you may be connected to the real database.',
      },
      Picture: Stage,
    },
    {
      label: { az: '`Stagin`, hərf düşüb', en: '`Stagin`, a letter is missing' },
      mood: 'furious',
      says: { az: 'bir hərf! mənə bir hərf borclusunuz!', en: 'one letter! you owe me one letter!' },
      example: terminal(rooms, 'ASPNETCORE_ENVIRONMENT=Stagin dotnet TeaHouse.dll', 'Stagin: none\nNow listening on: http://localhost:5000\nHosting environment: Stagin\nContent root path: /home/lale/tea-house/out'),
      meaning: {
        az: 'xəta yoxdur, proqram açıldı. `appsettings.Stagin.json` olmadığı üçün `appsettings.json`-dakı `none` qaldı. ona görə server açılanda `Hosting environment` sətrinə bax.',
        en: 'there is no error, the program started. there is no `appsettings.Stagin.json`, so the `none` from `appsettings.json` stayed. so look at the line `Hosting environment` when a server starts.',
      },
      Picture: NoSuchRoom,
    },
  ],
}

// ---- part 5: the published folder is copied to two "servers", which are folders here ----

const twoServers = teaHouse + 'dotnet publish -o ../out\n'
const copied = twoServers + 'cp -R ../out ../staging\ncp -R ../out ../production\n'

const sameBox: Part = {
  title: { az: 'bir dəfə yığ, hər yerə eynisini apar', en: 'build once, take the same thing everywhere' },
  paragraphs: [
    {
      az: '`Staging`-də yoxladığın qovluq `Production`-a gedən qovluğun özü olmalıdır. hər mühit üçün yenidən publish etsən, arada kod və ya paket dəyişə bilər, onda yoxlamadığın şeyi buraxırsan.',
      en: 'the folder you checked in `Staging` should be the very folder that goes to `Production`. if you publish again for each environment, the code or a package may have changed in between, and then you release something you never checked.',
    },
    {
      az: 'fərqli olan yalnız ayarlardır. onlar kənardan gəlir: mühitin faylından və ya serverin environment variable-ından (“konfiqurasiya və options” dərsi). parollar isə heç bir fayla yazılmır, yeri “secret-lər, konfiqurasiya və dependency təhlükəsizliyi” dərsindədir.',
      en: 'only the settings are different. they come from outside: from the file of the environment or from an environment variable of the server (the lesson “configuration and options”). passwords don’t go into any of these files, their place is in the lesson “secrets, configuration and dependency security”.',
    },
    {
      az: '`diff -rq` iki qovluğu tutuşdurur və fərqli faylları deyir. heç nə deməsə, qovluqlar eynidir. `cp -R` isə qovluğun surətini çıxarır. burada iki qovluq iki serverin yerini oynayır.',
      en: '`diff -rq` compares two folders and names the files that differ. if it says nothing, the folders are the same. `cp -R` copies a folder. here two folders play the two servers.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo məşqdə bəyənilən çayı səhnəyə aparır. eyni çaydır?', en: 'samo brings the tea that everybody liked at the rehearsal to the stage. is it the same tea?' },
  choices: [
    {
      label: { az: 'eyni qovluğu apar', en: 'take the same folder' },
      mood: 'calm',
      says: { az: 'bir dəfə dəmlədim. iki stəkana süzdüm.', en: 'i brewed once. i poured two glasses.' },
      example: terminal(twoServers, 'cp -R ../out ../staging\ncp -R ../out ../production\ndiff -rq ../staging ../production', ''),
      meaning: {
        az: 'heç nə çap olunmadı: fərq yoxdur. deməli, `Staging`-də gördüyün `Production`-da işləyəcək kodun özüdür.',
        en: 'nothing was printed: there is no difference. so what you saw in `Staging` is the very code that will run in `Production`.',
      },
      Picture: SameBuild,
    },
    {
      label: { az: '`Production` üçün yenidən yığ', en: 'build again for `Production`' },
      mood: 'furious',
      says: { az: 'kim çaydanıma nanə atdı?!', en: 'who put mint into my pot?!' },
      example: terminal(copied + `sed 's/hot tea/mint tea/' Program.cs > new.txt\nmv new.txt Program.cs\n`, '# somebody changed Program.cs after the check\ndotnet publish -o ../production\ndiff -rq ../staging ../production', 'TeaHouse -> /home/lale/tea-house/production/\nFiles ../staging/TeaHouse.dll and ../production/TeaHouse.dll differ\nFiles ../staging/TeaHouse.pdb and ../production/TeaHouse.pdb differ'),
      meaning: {
        az: 'yoxlamadan sonra kimsə kodu dəyişdi, yeni publish onu da götürdü. serverdə heç kimin yoxlamadığı `TeaHouse.dll` işləyir. (`.pdb` xətaların sətir nömrələri üçün olan fayldır.)',
        en: 'somebody changed the code after the check, and the new publish took that along. now a `TeaHouse.dll` runs on the server that nobody has checked. (a `.pdb` is a file for the line numbers of errors.)',
      },
      Picture: OtherBuild,
    },
    {
      label: { az: 'yalnız ayarı dəyiş', en: 'only change a setting' },
      mood: 'happy',
      says: { az: 'çay həmin çaydır. qiyməti qapıda yazdım.', en: 'the same tea. i wrote the price on the door.' },
      example: terminal(copied + 'cd ../production\n', 'TeaPrice=3 dotnet TeaHouse.dll', 'tea: 3\nNow listening on: http://localhost:5000\nHosting environment: Production\nContent root path: /home/lale/tea-house/production'),
      meaning: {
        az: 'faylda 2 yazılıb, environment variable isə ondan güclüdür. qovluğa toxunmadıq, yenidən build etmədik, amma bu serverdə çay 3 manatdır.',
        en: 'the file says 2, but an environment variable is stronger. we did not touch the folder and did not build again, and still tea costs 3 on this server.',
      },
      Picture: OtherSetting,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'what-travels', idea: 'publish',
    question: { az: '`Shop` layihəsini `dotnet publish -o ../out` ilə yığdın. `out` qovluğunda nə var?', en: 'you packed the project `Shop` with `dotnet publish -o ../out`. what is in the folder `out`?' },
    options: [
      { az: '`Shop.dll`, ayarlar və lazım olan paketlər', en: '`Shop.dll`, the settings and the packages it needs' },
      { az: '`Program.cs` və bütün kod faylları', en: '`Program.cs` and all the files with code' },
      { az: '.NET SDK və `Shop.csproj` faylı', en: 'the .NET SDK and the file `Shop.csproj`' },
      { az: 'yalnız `launchSettings.json` faylı', en: 'only the file `launchSettings.json`' },
    ],
    explanation: { az: 'serverə build olunmuş proqram gedir. kod və SDK orada lazım deyil.', en: 'the built program goes to the server. the code and the SDK are not needed there.' },
  },
  {
    kind: 'choice', id: 'server-needs', idea: 'publish',
    question: { az: 'adi publish etdin, `--self-contained` yazmadın. `dotnet Shop.dll` işləsin deyə serverdə nə quraşdırılmalıdır?', en: 'you published in the ordinary way, without `--self-contained`. what has to be installed on the server for `dotnet Shop.dll`?' },
    options: [
      same('ASP.NET Core runtime'),
      same('Visual Studio Code'),
      same('Git'),
      { az: 'heç nə, qutuda .NET də var', en: 'nothing, .NET is in the box' },
    ],
    explanation: { az: 'runtime hazır proqramı işlədir. .NET yalnız `--self-contained` ilə qutuya düşür.', en: 'the runtime runs finished programs. .NET is only in the box with `--self-contained`.' },
  },
  {
    kind: 'choice', id: 'who-updates', idea: 'models',
    question: { az: 'əməliyyat sistemində zəiflik tapılıb. hansı halda yeniləməni özün qurmalısan?', en: 'a weakness was found in the operating system. in which case do you have to install the update yourself?' },
    options: [
      { az: 'proqram virtual maşındadır', en: 'the program is on a virtual machine' },
      { az: 'proqram platformadadır (PaaS)', en: 'the program is on a platform (PaaS)' },
      { az: 'proqram serverless funksiyadır', en: 'the program is a serverless function' },
      { az: 'səhifə static hosting-dədir', en: 'the page is on static hosting' },
    ],
    explanation: { az: 'virtual maşında dəmirə provider baxır, sistemə isə sən.', en: 'with a virtual machine, the provider looks after the metal, and you look after the system.' },
  },
  {
    kind: 'choice', id: 'static-limit', idea: 'models',
    question: { az: 'layihəndə HTML səhifə və C# API var. hansı bölgü işləyər?', en: 'your project has an HTML page and a C# API. which split works?' },
    options: [
      { az: 'səhifə static hosting-də, API platformada', en: 'the page on static hosting, the API on a platform' },
      { az: 'API static hosting-də, səhifə platformada', en: 'the API on static hosting, the page on a platform' },
      { az: 'ikisi də static hosting-də', en: 'both of them on static hosting' },
      { az: 'API brauzerdə, səhifə static hosting-də', en: 'the API in the browser, the page on static hosting' },
    ],
    explanation: { az: 'static hosting yalnız hazır fayl verir, C# kodunu işlətmir.', en: 'static hosting only gives out finished files, it does not run C# code.' },
  },
  {
    kind: 'choice', id: 'lost-cart', idea: 'memory',
    question: { az: 'səbət adi `List`-dədir, serverin yaddaşında. platforma proqramı yenidən başlatdı. səbətdə nə var?', en: 'a shopping cart is in an ordinary `List` in the memory of the server. the platform restarted the program. what is in the cart?' },
    options: [
      { az: 'heç nə, yaddaş boşdan başlayır', en: 'nothing, the memory starts out empty' },
      { az: 'hər şey, `List` diskə yazılır', en: 'everything, a `List` is written to the disk' },
      { az: 'yalnız axırıncı əlavə olunan', en: 'only the thing that was added last' },
      { az: 'hər şey, platforma yaddaşı köçürür', en: 'everything, a platform moves the memory' },
    ],
    explanation: { az: 'qalmalı olan data proqramdan kənarda, adətən database-də saxlanır.', en: 'data that has to stay is kept outside the program, usually in a database.' },
  },
  {
    kind: 'choice', id: 'why-staging', idea: 'environments',
    question: { az: '`Staging` nə üçündür?', en: 'what is `Staging` for?' },
    options: [
      { az: 'buraxmazdan əvvəl əslinə oxşar yerdə yoxlamaq', en: 'to check in a place like the real one before a release' },
      { az: 'saytın köhnə versiyalarını arxivdə saxlamaq', en: 'to keep old versions of the site in an archive' },
      { az: 'əsl qonaqların data-sını dəyişib sınamaq', en: 'to try things out on the data of real guests' },
      { az: 'proqramı öz kompüterində daha tez yazmaq', en: 'to write the program faster on your computer' },
    ],
    explanation: { az: 'o, `Production`-a oxşayır, amma qonaqlar və onların data-sı orada deyil.', en: 'it is like `Production`, but the guests and their data are not there.' },
  },
  {
    kind: 'choice', id: 'typo', idea: 'environments',
    question: { az: 'serverdə `ASPNETCORE_ENVIRONMENT=Stageing` yazılıb. layihədə `appsettings.Staging.json` var. nə olur?', en: 'the server says `ASPNETCORE_ENVIRONMENT=Stageing`. the project has an `appsettings.Staging.json`. what happens?' },
    options: [
      { az: 'proqram açılır, amma o faylı oxumur', en: 'the program starts, but it does not read that file' },
      { az: 'proqram açılmır, adı tanımadığını deyir', en: 'the program does not start, it says the name is unknown' },
      { az: 'proqram özü ən yaxın adı seçir', en: 'the program picks the name that is closest' },
      { az: 'proqram `Development`-ə keçir', en: 'the program changes to `Development`' },
    ],
    explanation: { az: 'mühitin adı sərbəst mətndir. bu adda fayl tapılmır, yalnız `appsettings.json` qalır.', en: 'the name of an environment is free text. there is no file with this name, so only `appsettings.json` is left.' },
  },
  {
    kind: 'choice', id: 'build-once', idea: 'same-build',
    question: { az: '`Staging`-də hər şey yaxşıdır. `Production`-a nə aparırsan?', en: 'all is well in `Staging`. what do you take to `Production`?' },
    options: [
      { az: 'yoxlanan qovluğu, başqa ayarlarla', en: 'the folder that was checked, with other settings' },
      { az: 'həmin an yenidən publish olunan qovluğu', en: 'a folder that you publish again right then' },
      { az: 'yoxlanan qovluğu, `Staging` ayarları ilə', en: 'the folder that was checked, with the `Staging` settings' },
      { az: 'layihənin kodunu, serverdə `dotnet run` üçün', en: 'the code of the project, for a `dotnet run` there' },
    ],
    explanation: { az: 'yenidən yığanda arada nəsə dəyişə bilər. mühitləri ayarlar fərqləndirir, build yox.', en: 'if you build again, something may have changed in between. the settings make the difference, not the build.' },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-vm-paas', idea: 'models',
    question: { az: 'virtual maşınla platforma (PaaS) arasında əsas fərq nədir?', en: 'what is the main difference between a virtual machine and a platform (PaaS)?' },
    options: [
      { az: 'virtual maşında sistemə və .NET-ə sən baxırsan', en: 'on a virtual machine you look after the system and .NET' },
      { az: 'virtual maşında dəmirə də sən baxırsan', en: 'on a virtual machine you look after the metal too' },
      { az: 'platformada proqramındakı bug-ları provider düzəldir', en: 'on a platform the provider repairs the bugs in your program' },
    ],
    explanation: { az: 'hər ikisində dəmir provider-dədir, proqram və data isə səndə.', en: 'in both, the metal belongs to the provider, and the program and the data are yours.' },
  },
  {
    kind: 'choice', id: 'k-cold-start', idea: 'models',
    question: { az: 'cold start nədir?', en: 'what is a cold start?' },
    options: [
      { az: 'yatmış proqram oyananda ilk sorğunun ləngiməsi', en: 'a slow first request, because a sleeping program wakes up' },
      { az: 'yeni yaradılan layihənin ilk dəfə build olunması', en: 'the first time that a new project is built' },
      { az: 'serverin soyuq otaqda yenidən qoşulması', en: 'a server that is switched on again in a cold room' },
    ],
    explanation: { az: 'serverless-də funksiya sorğu gələndə işləyir, uzun sakitlikdən sonra isə əvvəl başlamalıdır.', en: 'a serverless function runs when a request comes, and after a long silence it has to start first.' },
  },
  {
    kind: 'choice', id: 'k-two-copies', idea: 'memory',
    question: { az: 'platforma proqramın iki nüsxəsini işlədir. sayğac niyə dəyişəndə saxlanmamalıdır?', en: 'a platform runs two copies of your program. why should a counter not be kept in a variable?' },
    options: [
      { az: 'hər nüsxənin öz yaddaşı var, saylar ayrılır', en: 'each copy has its own memory and count' },
      { az: 'dəyişənin dəyərini cəmi bir dəfə oxumaq olur', en: 'the value of a variable can only be read once' },
      { az: '`int` bu qədər sifarişi saxlaya bilmir', en: 'an `int` can’t hold that many orders' },
    ],
    explanation: { az: 'hər iki nüsxənin gördüyü yer lazımdır, məsələn, database.', en: 'it needs a place that both copies see, like a database.' },
  },
  {
    kind: 'choice', id: 'k-default', idea: 'environments',
    question: { az: 'mühitin adı heç yerdə yazılmayıb. proqram özünü hansı mühitdə sayır?', en: 'nobody wrote down the name of the environment. where does the program think it is?' },
    options: [same('`Production`'), same('`Development`'), same('`Staging`')],
    explanation: { az: 'unudulan server ən ehtiyatlı mühitdə açılır.', en: 'a server that somebody forgot starts in the most careful environment.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'proqramı bir dəfə publish et, eyni qovluğu hər mühitə başqa ayarlarla apar. hosting modeli isə deyir ki, qalanına kim baxır.',
    en: 'publish your program once and take the same folder to every environment, with other settings. the hosting model says who looks after the rest.',
  },
  opening: {
    cast: { left: 'kamran', behind: 'nergiz', right: 'xezri' },
    Props: RoofProps,
    shots: [
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'çayxananı internetə köçürürük! bəs hara?', en: 'we are moving the tea house online! but where to?' }, moods: { nergiz: 'happy', kamran: 'calm', xezri: 'calm' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'öz binamızı tikək. damı da özümüz örtərik.', en: 'let’s build our own house. roof and all.' }, moods: { kamran: 'smug', nergiz: 'shocked', xezri: 'calm' } },
      { seconds: 2.2, speaker: 'xezri', text: { az: 'mənim evimdə dam yoxdur. çox rahatdır!', en: 'my place has no roof. it’s very handy!' }, moods: { xezri: 'happy', nergiz: 'shocked', kamran: 'furious' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'dam axanda kim oyanacaq?', en: 'and who gets up when the roof leaks?' }, moods: { nergiz: 'furious', kamran: 'shocked', xezri: 'calm' } },
      { seconds: 2, speaker: 'kamran', text: { az: 'şübhəli sualdır. heç kim cavab vermir.', en: 'a suspicious question. nobody answers.' }, moods: { kamran: 'calm', nergiz: 'furious', xezri: 'sleepy' } },
    ],
  },
  parts: [publish, models, memory, environments, sameBox],
  mistakes: [
    {
      title: { az: 'serverdə `dotnet run` yazmaq', en: 'typing `dotnet run` on the server' },
      wrong: terminal(teaHouse, 'dotnet run', 'tea: 2\nNow listening on: http://localhost:5082\nHosting environment: Development\nContent root path: /home/lale/tea-house/TeaHouse'),
      right: terminal(box, 'dotnet TeaHouse.dll', 'tea: 2\nNow listening on: http://localhost:5000\nHosting environment: Production\nContent root path: /home/lale/tea-house/out'),
      why: {
        az: 'kod qovluğu ilə birlikdə `launchSettings.json` da serverə getdi. `dotnet run` onu oxuyur və mühiti `Development` edir: xətaların içi yad adamlara görünər. serverdə publish olunmuş proqramı işə sal.',
        en: 'the folder with the code took `launchSettings.json` to the server too. `dotnet run` reads it and sets `Development`: strangers would see the inside of your errors. on a server, start the published program.',
      },
    },
    {
      title: { az: 'server yalnız özünü dinləyir', en: 'a server that only listens to itself' },
      wrong: terminal(box, 'dotnet TeaHouse.dll', 'tea: 2\nNow listening on: http://localhost:5000\nHosting environment: Production\nContent root path: /home/lale/tea-house/out'),
      right: terminal(box, 'dotnet TeaHouse.dll --urls "http://*:5000"', 'tea: 2\nNow listening on: http://[::]:5000\nHosting environment: Production\nContent root path: /home/lale/tea-house/out'),
      why: {
        az: '`localhost` “yalnız bu kompüter” deməkdir: başqa kompüterdən gələn qonaq qapını tapmır. `*` bütün şəbəkə ünvanlarını dinlədir, `[::]` də elə budur. əgər eyni maşında sorğuları qəbul edib sənə ötürən başqa server (reverse proxy) varsa, `localhost` düzdür. HTTPS adətən həmin serverdə olur. (macOS-də 5000 portunu AirPlay tuta bilər. `address already in use` görsən, başqa port yaz, məsələn 5050.)',
        en: '`localhost` means “only this computer”: a guest from another computer does not find the door. `*` listens on all network addresses, and that is what `[::]` says too. if another server on the same machine takes the requests and passes them on to you (a reverse proxy), `localhost` is right. HTTPS is usually handled by that server. (on macOS, AirPlay may already use port 5000. if you see `address already in use`, take another port, like 5050.)',
      },
    },
    {
      title: { az: 'faylı birbaşa serverdə düzəltmək', en: 'repairing a file directly on the server' },
      wrong: terminal(copied, `echo '{ "TeaPrice": 4 }' > ../production/appsettings.json\n# next week: a new version\ndotnet publish -o ../out\ncp -R ../out/. ../production\ncat ../production/appsettings.json`, 'TeaHouse -> /home/lale/tea-house/out/\n{ "TeaPrice": 2 }'),
      right: terminal(copied, `echo '{ "TeaPrice": 4 }' > appsettings.json\n# next week: a new version\ndotnet publish -o ../out\ncp -R ../out/. ../production\ncat ../production/appsettings.json`, 'TeaHouse -> /home/lale/tea-house/out/\n{ "TeaPrice": 4 }'),
      why: {
        az: 'serverdə yazılan 4 növbəti versiya ilə itdi, yenə 2 oldu, səbəbini isə heç kim bilmir. qalıcı dəyişikliyi layihədə et (ikinci nümunə) və commit et, ya da serverin environment variable-ında saxla.',
        en: 'the 4 that was written on the server got lost with the next version. it is 2 again, and nobody knows why. make a lasting change in the project (the second example) and commit it, or keep it in an environment variable of the server.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`dotnet publish -o ../out` → `cd ../out` → `dotnet TeaHouse.dll`', en: '`dotnet publish -o ../out` → `cd ../out` → `dotnet TeaHouse.dll`' },
      { az: 'virtual maşın: sistem, .NET və proqram səndə. platforma: proqram səndə', en: 'virtual machine: the system, .NET and the program are yours. platform: the program is' },
      { az: 'serverless: sorğu gələndə işləyir, ilki ləng ola bilər (cold start)', en: 'serverless: runs when a request comes, the first may be slow (cold start)' },
      { az: 'static hosting: yalnız fayl verir, C# işlətmir', en: 'static hosting: only gives out files, runs no C#' },
      { az: 'data, hesablar və ayarlar həmişə səndədir', en: 'data, accounts and settings are always yours' },
      { az: 'yaddaşdakı data proqram yenidən başlayanda itir: database işlət', en: 'data in memory is lost at a restart: use a database' },
      { az: 'bir build, hər mühitdə başqa ayarlar. ad yoxdursa: `Production`', en: 'one build, other settings in every environment. no name: `Production`' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'hər müştərinin proqramı ev axtarır. uyğun olanı təklif et.', en: 'each customer has a program that needs a home. offer the one that fits.' },
    customers: [
      { who: 'nergiz', order: { az: 'yalnız HTML menyum var. kod işləmir, server istəmirəm!', en: 'i only have a menu in HTML. no code, and i want no server!' }, answers: [same('static hosting'), { az: 'virtual maşın', en: 'a virtual machine' }, { az: 'öz serverin', en: 'your own server' }] },
      { who: 'lale', order: { az: 'C# API-m var. sistemi və .NET-i başqası yeniləsin.', en: 'i have a C# API. somebody else should update the system and .NET.' }, answers: [{ az: 'platforma (PaaS)', en: 'a platform (PaaS)' }, { az: 'virtual maşın', en: 'a virtual machine' }, same('static hosting')] },
      { who: 'kamran', order: { az: 'sistemə özüm girib gizli alətimi quracağam. dəmiri isə almıram.', en: 'i want to get into the system and install my secret tool. but i won’t buy any metal.' }, answers: [{ az: 'virtual maşın', en: 'a virtual machine' }, { az: 'platforma (PaaS)', en: 'a platform (PaaS)' }, { az: 'öz serverin', en: 'your own server' }] },
      { who: 'dolma', order: { az: 'ayda bir sorğu. qalanı yuxu.', en: 'one request a month. then sleep.' }, answers: [same('serverless'), { az: 'öz serverin', en: 'your own server' }, { az: 'virtual maşın', en: 'a virtual machine' }] },
      { who: 'samo', order: { az: 'hər şey mənim otağımda olsun, dəmir də mənim!', en: 'all of it stays in my room, and the metal is mine too!' }, answers: [{ az: 'öz serverin', en: 'your own server' }, same('serverless'), { az: 'platforma (PaaS)', en: 'a platform (PaaS)' }] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: publishing .NET apps', url: 'https://learn.microsoft.com/en-us/dotnet/core/deploying/' },
    { title: 'Microsoft Learn: ASP.NET Core environments', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/environments?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: host and deploy ASP.NET Core', url: 'https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: shared responsibility', url: 'https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility' },
    { title: 'GitHub Docs: what is GitHub Pages?', url: 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages' },
  ],
}
