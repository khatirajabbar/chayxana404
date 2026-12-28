import type { Lesson, LocalizedText, Part, Question } from '../../types'
import { program, serverOn } from '../teaHouseServer'
import {
  AlreadyThere, BillIsCaught, EverybodyScoped, ListIsClosed, LongBillProps, NobodyWashes, NoScopeHere, NotOnTheList, OneBillEach,
  OneBillForAll, OnTheList, OwnScope, StaysAllNight, StoppedAtTheStart, TwoBillsEach, WashedAfterGuest,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })
const run = serverOn(4063)
// The classes after `app.Run();` are folded, if the example does not say what to show.
const website: typeof run = (code, requests, prints, settings) =>
  run(code, requests, prints, { shown: code.slice(0, code.indexOf('app.Run();') + 'app.Run();'.length), ...settings })
const atHome = { development: true } as const

// ---- part 1 ----

const askForPrices = 'app.MapGet("/price", (IPrices prices) =>\n    "tea: " + prices.Of("tea"));'
const pricesInterface = '\n\ninterface IPrices\n{\n    int Of(string drink);\n}'
const nightPrices = pricesInterface + '\n\nclass NightPrices : IPrices\n{\n    public int Of(string drink) => 3;\n}'
const addPrices = 'builder.Services.AddSingleton\n    <IPrices, NightPrices>();\n'

const theList: Part = {
  title: { az: 'siyahı `builder.Services`-dədir', en: 'the list is `builder.Services`' },
  paragraphs: [
    {
      az: '“dependency injection” dərsində container-i özümüz yaratmışdıq: siyahıya baxıb obyektləri özü düzəldən proqram hissəsi. ASP.NET Core-da o, hazır gəlir. siyahı `builder.Services`-dir, içindəki hər obyektə service deyilir.',
      en: 'in the C# lesson “dependency injection” we made a container ourselves: the part of a program that makes objects from a list. ASP.NET Core brings one along. the list is `builder.Services`, and each object on it is called a service.',
    },
    {
      az: 'siyahını `Build()`-dən əvvəl yazırsan. `Build()` onu bağlayır, sonra əlavə etmək olmur. service lazım olanda isə onu handler-in parametri kimi istəyirsən: `(IPrices prices) => …`. sorğu gələndə framework obyekti tapıb verir.',
      en: 'you write the list before `Build()`. `Build()` closes it, and nothing can be added after that. when you need a service, you ask for it as a parameter of the handler: `(IPrices prices) => …`. when a request comes, the framework finds the object and hands it over.',
    },
    {
      az: 'siyahıda olmayan class və ya interface görəndə framework onu service saymır. elə bilir ki, bu, sorğunun body-sindən oxunmalı məlumatdır (`string` və `int` kimi sadə tipləri isə ünvanda axtarır). `GET`-də isə body gözləmir və xəta verir. belə xəta görsən, əvvəlcə siyahıya bax.',
      en: 'when a class or an interface is not on the list, the framework does not take it for a service. it thinks this is data that should be read from the body of the request (simple types like `string` and `int` it looks for in the address). but it expects no body with a `GET`, so there is an error. when you see one like that, check the list first.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə qiymət siyahısını istəyir. onu nə vaxt yazıblar?', en: 'lalə asks for the price list. when was it written down?' },
  choices: [
    {
      label: { az: '`Build()`-dən əvvəl', en: 'before `Build()`' },
      mood: 'happy',
      says: { az: 'istədim, verdilər. kim yazıb, bilmirəm də!', en: 'i asked and i got it. no idea who wrote it!' },
      example: website(program(askForPrices, addPrices) + nightPrices, ['GET /price'], 'GET /price -> 200 tea: 3'),
      meaning: {
        az: 'handler `IPrices` istədi, siyahıda onun qarşısında `NightPrices` durur, framework də onu verdi. heç yerdə `new` yoxdur. `interface` və class “bütün fayl”-dadır.',
        en: 'the handler asked for an `IPrices`, the list says `NightPrices` for it, and the framework handed that over. there is no `new` anywhere. the `interface` and the class are in “the whole file”.',
      },
      Picture: OnTheList,
    },
    {
      label: { az: 'heç vaxt', en: 'never' },
      mood: 'shocked',
      says: { az: 'qiymətləri qonaqdan soruşur?! özü yazsın?!', en: 'it asks the guest for the prices?! really?!' },
      example: website(program(askForPrices) + pricesInterface, ['GET /price'], 'GET /price -> 500 System.InvalidOperationException: Body was inferred but the method does not allow inferred body parameters.', atHome),
      meaning: {
        az: 'xəta “body” deyir, əslində siyahıda bir sətir çatmır. bu mətni yalnız `Development`-də görürsən (birinci sətrini göstəririk), `Production`-da boş 500 olur.',
        en: 'the error talks about a “body”, but what is really missing is a line on the list. you only see this text in `Development` (we show its first line), in `Production` it is an empty 500.',
      },
      Picture: NotOnTheList,
    },
    {
      label: { az: '`Build()`-dən sonra', en: 'after `Build()`' },
      mood: 'crying',
      says: { az: 'bir sətir gecikdim! qələmi əlimdən aldılar!', en: 'one line too late! they took my pen away!' },
      example: website(
        'var builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\n\nbuilder.Services.AddSingleton\n    <IPrices, NightPrices>();\n\napp.Run();' + nightPrices,
        [], 'Unhandled exception. System.InvalidOperationException: The service collection cannot be modified because it is read-only.',
      ),
      meaning: {
        az: '`read-only` “yalnız oxumaq olar” deməkdir. server heç açılmadı. qayda belədir: `builder.Services` sətirləri `builder.Build()`-dən yuxarıda durur.',
        en: '`read-only` means that it can be read but not changed. the server did not even open. the rule is: the lines with `builder.Services` stand above `builder.Build()`.',
      },
      Picture: ListIsClosed,
    },
  ],
}

// ---- part 2 ----

const bill = '\n\nclass Bill\n{\n    public int Glasses { get; set; }\n}'
const waiter = bill + '\n\nclass Waiter\n{\n    private readonly Bill bill;\n    public Waiter(Bill bill) { this.bill = bill; }\n\n    public void Bring() { bill.Glasses++; }\n}'
const services = (billLife: string, waiterLife: string) => `builder.Services.Add${billLife}<Bill>();\nbuilder.Services.Add${waiterLife}<Waiter>();\n`
const order = 'app.MapGet("/order", (Waiter waiter, Bill bill) =>\n{\n    waiter.Bring();\n    return "you pay for " + bill.Glasses;\n});'
const twoOrders = ['GET /order', 'GET /order']

const oneRequest: Part = {
  title: { az: 'hər sorğu bir scope-dur', en: 'every request is a scope' },
  paragraphs: [
    {
      az: 'lifetime-ları artıq tanıyırsan. web-də yeni olan budur: framework hər sorğu üçün bir scope açır, cavabdan sonra bağlayır. `AddScoped` ona görə “bir sorğuya bir obyekt” deməkdir.',
      en: 'you already know the lifetimes. this is what is new on the web: the framework opens a scope for every request and closes it after the response. so `AddScoped` means “one object per request”.',
    },
    {
      az: 'misalda `Bill` hesabdır, neçə stəkan içildiyini saxlayır. `Waiter` hesabı constructor-dan alır, `Bring()` isə ona bir stəkan yazır. handler hesabı özü də istəyir və oxuyur (hər iki class “bütün fayl”-dadır). sual budur: ikisinə eyni hesab düşür?',
      en: 'in the example `Bill` keeps count of the glasses. the `Waiter` gets the bill through the constructor, and `Bring()` puts one glass on it. the handler asks for the bill too, and reads it (both classes are in “the whole file”). the question is: do both of them get the same bill?',
    },
    {
      az: '`AddScoped`: bir sorğunun içində eyni, növbəti sorğuda təzə. `AddTransient`: hər istəyənə ayrıca, hətta bir sorğunun içində. `AddSingleton`: bütün qonaqlara bir dənə. singleton-u eyni anda çox sorğu işlədir, ona görə ya içi dəyişməsin, ya da buna hazır yazılsın.',
      en: '`AddScoped`: the same one inside a request, a new one in the next. `AddTransient`: a separate one for everybody who asks, even inside one request. `AddSingleton`: one for all the guests. many requests use a singleton at the same time, so it should either never change, or be written with that in mind.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'iki qonaq bir-birinin ardınca bir stəkan çay istəyir. `Bill` necə yazılsın?', en: 'two guests order one glass each, one after the other. how should `Bill` be registered?' },
  choices: [
    {
      label: same('`AddScoped`'),
      mood: 'happy',
      says: { az: 'bir stəkan içdim, bir stəkan yazılıb. ədalət!', en: 'one glass drunk, one glass on the bill. justice!' },
      example: website(program(order, services('Scoped', 'Scoped')) + waiter, twoOrders, 'GET /order -> 200 you pay for 1\nGET /order -> 200 you pay for 1'),
      meaning: {
        az: 'sorğunun içində ofisiantın da, handler-in də hesabı eynidir. növbəti qonaq isə təmiz hesabla başladı.',
        en: 'inside the request, the waiter and the handler hold the same bill. and the next guest started with a clean one.',
      },
      Picture: OneBillEach,
    },
    {
      label: same('`AddTransient`'),
      mood: 'smug',
      says: { az: 'sıfır? onda bir stəkan da gətir. bir də.', en: 'zero? then bring me another one. and another.' },
      example: website(program(order, services('Transient', 'Scoped')) + waiter, twoOrders, 'GET /order -> 200 you pay for 0\nGET /order -> 200 you pay for 0'),
      meaning: {
        az: 'ofisiant bir hesaba yazdı, handler başqa, boş hesabı oxudu. xəta yoxdur, rəqəm isə səhvdir.',
        en: 'the waiter wrote on one bill, and the handler read another one, an empty one. there is no error, but the number is wrong.',
      },
      Picture: TwoBillsEach,
    },
    {
      label: same('`AddSingleton`'),
      mood: 'furious',
      says: { az: 'o biri stəkanı mən içməmişəm! əsib gedirəm!', en: 'that other glass was not mine! i’m blowing out of here!' },
      example: website(program(order, services('Singleton', 'Scoped')) + waiter, twoOrders, 'GET /order -> 200 you pay for 1\nGET /order -> 200 you pay for 2'),
      meaning: {
        az: 'bir hesab hamıya xidmət edir, ikinci qonaq birincinin çayını da ödəyir. bir qonağa aid məlumat singleton-da durmamalıdır.',
        en: 'one bill serves everybody, and the second guest also pays for the tea of the first one. data that belongs to one guest must not live in a singleton.',
      },
      Picture: OneBillForAll,
    },
  ],
}

// ---- part 3 ----

const glass = '\n\nclass Glass : IDisposable\n{\n    public Glass() { Console.WriteLine("  glass out"); }\n    public void Dispose()\n    {\n        Console.WriteLine("  glass washed");\n    }\n}'
const pour = 'app.MapGet("/tea", (Glass glass) =>\n{\n    Console.WriteLine("  tea poured");\n    return "hot tea";\n});'
const quiet = { notes: 'quiet' } as const
const twoTeas = ['GET /tea', 'GET /tea']

const washing: Part = {
  title: { az: 'stəkanı kim yuyur?', en: 'who washes the glass?' },
  paragraphs: [
    {
      az: 'bəzi obyektlər işini bitirəndə bağlanmalıdır, məsələn database bağlantısı. onların `Dispose()` method-u olur. qayda belədir: obyekti kim yaradıbsa, o da bağlayır. container-in yaratdığını container özü bağlayır.',
      en: 'some objects have to be closed when their work is done, a connection to a database for example. they have a `Dispose()` method. the rule is: whoever made the object closes it. what the container made is closed by the container.',
    },
    {
      az: 'scoped və transient obyektlər sorğunun sonunda, singleton isə server sönəndə bağlanır. sən container-dən aldığın obyektə `Dispose()` də, `using` də yazmırsan.',
      en: 'scoped and transient objects are closed at the end of the request, a singleton when the server stops. you write neither `Dispose()` nor `using` for an object that you got from the container.',
    },
    {
      az: 'bunun tərsi də doğrudur. handler-də özün `new Glass()` yazdınsa, container ondan xəbərsizdir. onda `using` sənin işindir. misaldakı `Glass` yarananda `glass out`, `Dispose()` çağırılanda `glass washed` yazır.',
      en: 'it works the other way round too. when you write `new Glass()` in a handler yourself, the container knows nothing about it. then the `using` is your job. the `Glass` of the example writes `glass out` when it is made, and `glass washed` when `Dispose()` is called.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'iki qonaq çay içir, nərgiz qabları yuyur. stəkan haradandır?', en: 'two guests drink tea, and nərgiz does the dishes. where does the glass come from?' },
  choices: [
    {
      label: same('`AddScoped<Glass>()`'),
      mood: 'calm',
      says: { az: 'qonaq getdi, stəkan yuyuldu. dünya belə olmalıdır.', en: 'guest gone, glass clean. as the world should be.' },
      example: website(program(pour, 'builder.Services.AddScoped<Glass>();\n') + glass, twoTeas, 'GET /tea\n  glass out\n  tea poured\n  glass washed\nGET /tea\n  glass out\n  tea poured\n  glass washed', quiet),
      meaning: {
        az: 'serverin terminalını göstəririk. `glass washed` cavab hazır olandan sonra çıxır: sorğu bitdi, scope bağlandı, `Dispose()` çağırıldı.',
        en: 'this is the terminal of the server. `glass washed` comes after the handler has finished: the request is over, the scope closes, and `Dispose()` is called.',
      },
      Picture: WashedAfterGuest,
    },
    {
      label: same('`AddSingleton<Glass>()`'),
      mood: 'shocked',
      says: { az: 'hamı bir stəkandan içir?! mən görməmişəm.', en: 'everybody drinks from one glass?! i saw nothing.' },
      example: website(program(pour, 'builder.Services.AddSingleton<Glass>();\n') + glass, twoTeas, 'GET /tea\n  glass out\n  tea poured\nGET /tea\n  tea poured', quiet),
      meaning: {
        az: 'stəkan bir dəfə, ilk lazım olanda yarandı. o, server sönəndə bağlanacaq. burada görünmür, çünki misalın qonaqları proqramı birdən kəsir.',
        en: 'the glass was made once, when it was needed for the first time. it will be closed when the server stops. you don’t see that here, because the guests of this example cut the program off.',
      },
      Picture: StaysAllNight,
    },
    {
      label: { az: 'handler-də `new Glass()`', en: '`new Glass()` in the handler' },
      mood: 'furious',
      says: { az: 'çirkli stəkan qalağı! kim çıxarıbsa, yusun!', en: 'a pile of dirty glasses! whoever took them, wash!' },
      example: website(program(pour.replace('(Glass glass)', '()').replace('{\n', '{\n    var glass = new Glass();\n')) + glass, twoTeas, 'GET /tea\n  glass out\n  tea poured\nGET /tea\n  glass out\n  tea poured', quiet),
      meaning: {
        az: 'hər sorğuda təzə stəkan, `glass washed` isə yoxdur. `using var glass = new Glass();` yazsaydıq, handler bitəndə yuyulardı.',
        en: 'a new glass in every request, and no `glass washed`. with `using var glass = new Glass();` it would be washed at the end of the handler.',
      },
      Picture: NobodyWashes,
    },
  ],
}

// ---- part 4 ----

const keepingWaiter = bill + '\n\nclass Waiter\n{\n    private readonly Bill bill;\n    public Waiter(Bill bill) { this.bill = bill; }\n\n    public string Bring()\n    {\n        bill.Glasses++;\n        return "you pay for " + bill.Glasses;\n    }\n}'
const bring = 'app.MapGet("/order", (Waiter waiter) =>\n    waiter.Bring());'

const captive: Part = {
  title: { az: 'əsir düşmüş hesab: captive dependency', en: 'the bill that was caught: captive dependency' },
  paragraphs: [
    {
      az: 'singleton-un constructor-u bir dəfə işləyir və aldığını ömürlük saxlayır. singleton `Waiter` scoped `Bill` alsa, bir hesab server sönənə qədər onda qalar və bütün qonaqlara xidmət edər. siyahıda `AddScoped` yazılıb, amma hesab daha scoped deyil. buna captive dependency, yəni əsir düşmüş dependency deyilir.',
      en: 'the constructor of a singleton runs once, and the singleton keeps what it got for life. if a singleton `Waiter` takes a scoped `Bill`, one bill stays with it until the server stops and serves all the guests. the list says `AddScoped`, but the bill is not scoped any more. this is called a captive dependency, one that was taken prisoner.',
    },
    {
      az: '`Development`-də ASP.NET Core siyahını açılışda yoxlayır və belə səhvi görəndə server açılmır. `Production`-da bu yoxlama yoxdur: proqram işləyir, qonaqların məlumatı isə qarışır.',
      en: 'in `Development`, ASP.NET Core checks the list at the start, and with a mistake like this the server does not open. in `Production` this check is off: the app runs, and the data of the guests gets mixed up.',
    },
    {
      az: 'qayda: obyekt özündən qısa yaşayanı saxlamamalıdır. ən sadə həll saxlayanı da scoped etməkdir. singleton-un transient obyekti saxlaması da ona bənzəyir, amma ona heç `Development`-də də xəbərdarlıq olmur.',
      en: 'the rule: an object should not hold on to something that lives shorter than itself. the simplest cure is to make the holder scoped too. a singleton that keeps a transient object is a similar case, but that one gives no warning, not even in `Development`.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran ofisiantı izləyir. siyahıda nə yazılıb, harada işləyir?', en: 'kamran shadows the waiter. what does the list say, and where does it run?' },
  choices: [
    {
      label: { az: 'singleton, `Production`-da', en: 'singleton, in `Production`' },
      mood: 'shocked',
      says: { az: 'hesabı cibində gizlədir! səhərdən bəri!', en: 'there’s a bill in that pocket! since this morning!' },
      example: website(program(bring, services('Scoped', 'Singleton')) + keepingWaiter, twoOrders, 'GET /order -> 200 you pay for 1\nGET /order -> 200 you pay for 2'),
      meaning: {
        az: '`Bill` üçün `AddScoped` yazılıb, amma nəticə singleton kimidir. nə xəta var, nə xəbərdarlıq.',
        en: 'the list says `AddScoped` for `Bill`, but it behaves like a singleton. there is no error and no warning.',
      },
      Picture: BillIsCaught,
    },
    {
      label: { az: 'singleton, `Development`-də', en: 'singleton, in `Development`' },
      mood: 'smug',
      says: { az: 'qapıda tutdum! hələ çay süzülməmişdi!', en: 'caught at the door! before the first tea!' },
      example: website(program(bring, services('Scoped', 'Singleton')) + keepingWaiter, twoOrders, "Unhandled exception. System.AggregateException: Some services are not able to be constructed (Error while validating the service descriptor 'ServiceType: Waiter Lifetime: Singleton ImplementationType: Waiter': Cannot consume scoped service 'Bill' from singleton 'Waiter'.)", atHome),
      meaning: {
        az: 'mətn uzundur, axırını oxu: singleton `Waiter` scoped `Bill` ala bilməz. kod eynidir, server isə heç açılmadı. bu yaxşı xəbərdir: səhv evdə tapıldı.',
        en: 'the text is long, so read its end: a singleton `Waiter` can’t take a scoped `Bill`. the code is the same, but the server never opened. that is good news: the mistake was found at home.',
      },
      Picture: StoppedAtTheStart,
    },
    {
      label: { az: 'ikisi də scoped', en: 'both scoped' },
      mood: 'sleepy',
      says: { az: 'hər masaya öz ofisiantı… şübhəli heç nə yoxdur.', en: 'a waiter for each table… nothing to suspect.' },
      example: website(program(bring, services('Scoped', 'Scoped')) + keepingWaiter, twoOrders, 'GET /order -> 200 you pay for 1\nGET /order -> 200 you pay for 1', atHome),
      meaning: {
        az: 'ofisiant da sorğu ilə birgə yaranır və gedir, özü ilə köhnə hesab aparmır. bu misal `Development`-də işlədi, yoxlamadan da keçdi.',
        en: 'the waiter comes and goes with the request now and carries no old bill around. this example ran in `Development` and passed the check.',
      },
      Picture: EverybodyScoped,
    },
  ],
}

// ---- part 5 ----

const outside: Part = {
  title: { az: 'sorğu yoxdursa, scope haradan?', en: 'no request, so where is the scope?' },
  paragraphs: [
    {
      az: 'bəzən service hələ qonaq gəlməmiş lazım olur, məsələn server açılanda. onu `app.Services`-dən `GetRequiredService<Bill>()` ilə istəmək olar. amma sorğu yoxdur, deməli, scope da yoxdur. scoped obyekt üçün scope-u özün açırsan: `app.Services.CreateScope()`. `using` bitəndə o, bağlanır.',
      en: 'sometimes you need a service before any guest has come, for example while the server starts. you can ask `app.Services` for it with `GetRequiredService<Bill>()`. but there is no request, so there is no scope. for a scoped object you open one yourself: `app.Services.CreateScope()`. it closes at the end of the `using`.',
    },
    {
      az: 'handler-in içində bunların heç biri lazım deyil: orada parametr yazmaq kifayətdir.',
      en: 'inside a handler you need none of this, there a parameter is enough.',
    },
    {
      az: 'siyahıda framework-ün öz service-ləri də var, onları sən yazmırsan: qeydlər üçün `ILogger<…>`, ayarlar üçün `IConfiguration`, mühit üçün `IWebHostEnvironment`. adətən `Add` ilə başlayan bir method da siyahıya bir dəstə service yazır, `AddControllers()` kimi.',
      en: 'the list also holds services of the framework itself, you don’t register those: `ILogger<…>` for notes, `IConfiguration` for settings, `IWebHostEnvironment` for the environment. and one method that starts with `Add` often puts a whole set of services on the list, like `AddControllers()`.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud açılışdan əvvəl obyekt istəyir. necə?', en: 'noxud wants an object before opening time. how?' },
  choices: [
    {
      label: { az: 'birbaşa `app.Services`-dən', en: 'straight from `app.Services`' },
      mood: 'shocked',
      says: { az: 'direktora “olmaz” dedilər! direktora!', en: 'they told the boss “no”! the boss!' },
      example: website(
        program('var bill = app.Services\n    .GetRequiredService<Bill>();\nConsole.WriteLine("glasses: " + bill.Glasses);', 'builder.Services.AddScoped<Bill>();\n') + bill,
        [], "Unhandled exception. System.InvalidOperationException: Cannot resolve scoped service 'Bill' from root provider.", atHome,
      ),
      meaning: {
        az: '`root provider` heç bir sorğuya aid olmayan əsas container-dir. ondan alınan scoped obyekt server sönənə qədər qalardı, ona görə `Development` buraxmır.',
        en: 'the `root provider` is the main container, which belongs to no request. a scoped object from there would stay until the server stops, so `Development` does not allow it.',
      },
      Picture: NoScopeHere,
    },
    {
      label: same('`CreateScope()`'),
      mood: 'smug',
      says: { az: 'özümə masa açdım, işimi gördüm, yığışdırdım.', en: 'i set a table, did my work and cleared it.' },
      example: website(
        program('using (var scope = app.Services.CreateScope())\n{\n    var bill = scope.ServiceProvider\n        .GetRequiredService<Bill>();\n    Console.WriteLine("glasses: " + bill.Glasses);\n}', 'builder.Services.AddScoped<Bill>();\n') + bill,
        [], 'glasses: 0', atHome,
      ),
      meaning: {
        az: 'obyekti bu dəfə `scope.ServiceProvider`-dən istədik. mötərizə bağlananda scope da, içindəkilər də bağlanır. Entity Framework Core dərsində başlanğıc məlumatı belə yazacağıq.',
        en: 'this time we asked `scope.ServiceProvider` for the object. at the closing brace the scope is closed, with everything in it. in the lesson about Entity Framework Core we will write the first data like this.',
      },
      Picture: OwnScope,
    },
    {
      label: { az: 'framework-ün service-i', en: 'a service of the framework' },
      mood: 'happy',
      says: { az: 'heç nə yazmadım, yenə verdilər! şöhrət budur!', en: 'i registered nothing and still got it! that’s fame!' },
      example: website(program('app.MapGet("/where", (IWebHostEnvironment house) =>\n    house.EnvironmentName);'), ['GET /where'], 'GET /where -> 200 Production'),
      meaning: {
        az: '`IWebHostEnvironment` siyahıda onsuz da var, `CreateBuilder` yazıb. `app.Environment` də eyni məlumatı verir, amma service-i siyahıdakı istənilən class-ın constructor-unda da istəmək olur.',
        en: '`IWebHostEnvironment` is on the list already, `CreateBuilder` put it there. `app.Environment` gives you the same information, but a service can also be asked for in the constructor of any class on the list.',
      },
      Picture: AlreadyThere,
    },
  ],
}

// ---- questions ----

const seller = '\n\nclass Menu { }\n\nclass Basket\n{\n    private int cakes = 0;\n    public string AddCake()\n    {\n        cakes++;\n        return "cakes: " + cakes;\n    }\n}'
const bakery = (life: string, prints: string) => website(
  program('app.MapGet("/buy", (Seller seller) => seller.Sell());', `builder.Services.AddSingleton<Menu>();\nbuilder.Services.AddScoped<Basket>();\nbuilder.Services.Add${life}<Seller>();\n`).replace(';\n\napp.Run();', ';\napp.Run();')
    + '\n\nclass Seller\n{\n    private readonly Basket basket;\n    public Seller(Basket basket) { this.basket = basket; }\n    public string Sell() => basket.AddCake();\n}' + seller,
  ['GET /buy', 'GET /buy'], prints,
  {
    shown: `builder.Services.AddSingleton<Menu>();\nbuilder.Services.AddScoped<Basket>();\nbuilder.Services.Add${life}<Seller>();\nvar app = builder.Build();\n\napp.MapGet("/buy", (Seller seller) => seller.Sell());\napp.Run();\n\nclass Seller\n{\n    private readonly Basket basket;\n    public Seller(Basket basket) { this.basket = basket; }\n    public string Sell() => basket.AddCake();\n}`,
  },
)

const visits = (life: string) => program('app.MapGet("/", (Visits visits) =>\n    "visits: " + visits.Next());', `builder.Services.Add${life}<Visits>();\n`)
  + '\n\nclass Visits\n{\n    private int count = 0;\n    public int Next() => Interlocked.Increment(ref count);\n}'

const quiz: Question[] = [
  {
    kind: 'choice', id: 'list-too-late', idea: 'list',
    question: { az: 'server açılmır: `The service collection cannot be modified because it is read-only.` səbəb nədir?', en: 'the server does not open: `The service collection cannot be modified because it is read-only.` why?' },
    example: website('var builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\nbuilder.Services.AddScoped<Orders>();\napp.Run();\n\nclass Orders { }', [], 'Unhandled exception. System.InvalidOperationException: The service collection cannot be modified because it is read-only.', { shown: 'var app = builder.Build();\nbuilder.Services.AddScoped<Orders>();\napp.Run();\n\nclass Orders { }' }),
    options: [
      { az: '`AddScoped` sətri `Build()`-dən sonra yazılıb', en: 'the `AddScoped` line comes after `Build()`' },
      { az: '`Orders` class-ının içi boşdur', en: 'the class `Orders` is empty' },
      { az: '`AddScoped` yalnız interface qəbul edir', en: '`AddScoped` only takes interfaces' },
      { az: 'proqramda heç bir `MapGet` yoxdur', en: 'there is no `MapGet` in the program' },
    ],
    explanation: {
      az: '`Build()` siyahını bağlayır. sətri ondan yuxarı qaldır. boş class da, interface-siz class da siyahıya yazıla bilər.',
      en: '`Build()` closes the list. move the line above it. an empty class or a class without an interface can be on the list, too.',
    },
  },
  {
    kind: 'choice', id: 'body-was-inferred', idea: 'list',
    question: { az: '`GET /mail` sorğusu evdə, `Development`-də belə xəta verir: `Body was inferred but the method does not allow inferred body parameters`. birinci nəyi yoxlayırsan?', en: '`GET /mail` fails in `Development` with `Body was inferred but the method does not allow inferred body parameters`. what do you check first?' },
    example: { language: 'csharp', code: 'app.MapGet("/mail", (Postman postman) => postman.Read());' },
    options: [
      { az: '`Postman` service siyahısında varmı', en: 'whether `Postman` is on the list `builder.Services`' },
      { az: 'brauzer sorğuya body qoyubmu', en: 'whether the browser put a body into the request' },
      { az: '`Read()` method-u `async`-dirmi', en: 'whether the method `Read()` is `async`' },
      { az: '`launchSettings.json`-da port düzdürmü', en: 'whether the port in `launchSettings.json` is right' },
    ],
    explanation: {
      az: 'framework siyahıda olmayan class-ı body-dən oxumağa çalışır. `Postman` siyahıya yazılsa, xəta gedəcək.',
      en: 'the framework tries to read a class that is not on the list from the body. with `Postman` on the list the error goes away.',
    },
  },
  {
    kind: 'choice', id: 'shared-basket', idea: 'scope',
    question: { az: 'onlayn mağazada iki müştəri bir-birinin səbətindəki malları görür. səbət belə yazılıb. nə səhvdir?', en: 'in an online shop, two customers see each other’s things in their baskets. this is how the basket is registered. what is wrong?' },
    example: { language: 'csharp', code: 'builder.Services.AddSingleton<Basket>();' },
    options: [
      { az: 'bir səbət bütün müştərilərə ortaqdır', en: 'all the customers share one basket' },
      { az: 'hər müştəri iki səbət alır', en: 'every customer gets two baskets' },
      { az: 'səbət hər sorğunun sonunda silinir', en: 'the basket is deleted after every request' },
      { az: 'səbət siyahıya yazılmayıb', en: 'the basket is not on the list' },
    ],
    explanation: {
      az: 'singleton bütün proqrama bir dənədir. bir adama aid məlumat orada qalmamalıdır. səbət sorğudan sonra da yaşamalıdırsa, yeri database-dir.',
      en: 'a singleton is one object for the whole program. data that belongs to one person must not stay there. if a basket has to outlive the request, its place is a database.',
    },
  },
  {
    kind: 'choice', id: 'zero-steps', idea: 'scope',
    question: { az: '`Dog` constructor-dan `Steps` alır, `Walk()` ona bir addım yazır. `GET /walk` nə qaytarır?', en: '`Dog` gets a `Steps` through the constructor, and `Walk()` adds one step to it. what does `GET /walk` return?' },
    example: website(
      program('app.MapGet("/walk", (Dog dog, Steps steps) =>\n{\n    dog.Walk();\n    return "steps: " + steps.Count;\n});', 'builder.Services.AddTransient<Steps>();\nbuilder.Services.AddScoped<Dog>();\n')
        + '\n\nclass Steps\n{\n    public int Count { get; set; }\n}\n\nclass Dog\n{\n    private readonly Steps steps;\n    public Dog(Steps steps) { this.steps = steps; }\n    public void Walk() { steps.Count++; }\n}',
      ['GET /walk'], 'GET /walk -> 200 steps: 0',
    ),
    options: [same('`steps: 0`'), same('`steps: 1`'), same('`steps: 2`'), { az: 'xəta, 500', en: 'an error, 500' }],
    explanation: {
      az: '`AddTransient` hər istəyənə ayrıca obyekt verir: it öz `Steps`-inə yazdı, handler başqasını oxudu. `AddScoped<Steps>()` olsaydı, `steps: 1` çıxardı.',
      en: '`AddTransient` gives a separate object to everybody who asks: the dog wrote on its own `Steps`, and the handler read another one. with `AddScoped<Steps>()` it would be `steps: 1`.',
    },
  },
  {
    kind: 'choice', id: 'who-closes', idea: 'washing',
    question: { az: '`Database` scoped-dur və `Dispose()` method-u var. handler onu parametr kimi aldı. kim bağlayır?', en: '`Database` is scoped and has a `Dispose()` method. a handler got it as a parameter. who closes it?' },
    options: [
      { az: 'container özü, sorğunun sonunda', en: 'the container, at the end of the request' },
      { az: 'handler, axırıncı sətirdə `Dispose()` ilə', en: 'the handler, with `Dispose()` in its last line' },
      { az: 'container özü, server sönəndə', en: 'the container, when the server stops' },
      { az: 'heç kim, scoped obyekt bağlanmır', en: 'nobody, scoped objects are not closed' },
    ],
    explanation: {
      az: 'kim yaradıbsa, o bağlayır. server sönəndə bağlanan singleton-lardır.',
      en: 'whoever made it closes it. the ones that are closed when the server stops are singletons.',
    },
  },
  {
    kind: 'choice', id: 'only-in-production', idea: 'captive',
    question: { az: 'singleton `Mailer` scoped `User` alır. proqram `Production`-da xətasız açılır. nə baş verəcək?', en: 'a singleton `Mailer` takes a scoped `User`. the app starts in `Production` without an error. what will happen?' },
    options: [
      { az: '`Mailer` bütün sorğularda eyni bir `User`-i işlədəcək', en: '`Mailer` will use one and the same `User` in every request' },
      { az: 'hər sorğuda `Mailer` təzə `User` alacaq', en: '`Mailer` will get a new `User` in every request' },
      { az: 'birinci sorğudan sonra `User` yerinə `null` olacaq', en: 'after the first request, `User` will be `null`' },
      { az: '`Mailer` özü scoped-a çevriləcək', en: '`Mailer` will turn into a scoped service' },
    ],
    explanation: {
      az: 'singleton-un constructor-u bir dəfə işləyir, aldığı obyekt də onda qalır. bu, captive dependency-dir. `Development`-də server açılmazdı.',
      en: 'the constructor of a singleton runs once, and what it got stays with it. this is a captive dependency. in `Development` the server would not have opened.',
    },
  },
  {
    kind: 'choice', id: 'read-the-end', idea: 'captive',
    question: { az: 'xətanın axırı belədir: `Cannot consume scoped service \'Orders\' from singleton \'Report\'`. hansı düzəliş işləyir?', en: 'the error ends like this: `Cannot consume scoped service \'Orders\' from singleton \'Report\'`. which change is right?' },
    options: [
      { az: '`Report`-u da `AddScoped` ilə yazmaq', en: 'registering `Report` with `AddScoped` too' },
      { az: '`Orders`-i siyahıdan silmək', en: 'taking `Orders` off the list' },
      { az: 'mühiti `Production` etmək', en: 'changing the environment to `Production`' },
      { az: '`Report` sətrini `Build()`-dən sonra yazmaq', en: 'writing the `Report` line after `Build()`' },
    ],
    explanation: {
      az: 'onda ikisi də bir sorğu yaşayır. `Production` xətanı yox etmir, yalnız yoxlamanı söndürür.',
      en: 'then both of them live for one request. `Production` does not remove the mistake, it only turns off the check.',
    },
  },
  {
    kind: 'choice', id: 'before-guests', idea: 'outside',
    question: { az: 'server açılanda, sorğulardan əvvəl scoped `Stock` lazımdır. hansı düzdür?', en: 'you need the scoped `Stock` while the server starts, before any requests. what is right?' },
    options: [
      { az: '`CreateScope()` ilə scope açıb ondan istəmək', en: 'opening a scope with `CreateScope()` and asking it' },
      { az: '`app.Services`-dən birbaşa istəmək', en: 'asking `app.Services` directly' },
      { az: '`MapGet`-ə `Stock` parametri yazmaq', en: 'writing a `Stock` parameter in a `MapGet`' },
      { az: '`launchSettings.json`-a `Stock` əlavə etmək', en: 'adding `Stock` to `launchSettings.json`' },
    ],
    explanation: {
      az: 'sorğu yoxdursa, scope-u özün açırsan. `MapGet`-in parametri yalnız sorğu gələndə verilir.',
      en: 'without a request you open the scope yourself. a parameter of `MapGet` is only handed over when a request comes.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-scope', idea: 'scope',
    question: { az: 'web proqramda `AddScoped` nə deməkdir?', en: 'what does `AddScoped` mean in a web app?' },
    options: [
      { az: 'bir sorğunun içində bir obyekt', en: 'one object inside one request' },
      { az: 'hər qonağa ömürlük bir obyekt', en: 'one object per guest, for life' },
      { az: 'bütün proqrama bir obyekt', en: 'one object for the whole program' },
    ],
    explanation: { az: 'eyni qonağın növbəti sorğusu da təzə obyekt alır: scope adam yox, sorğudur.', en: 'even the next request of the same guest gets a new object: the scope is the request and not the person.' },
  },
  {
    kind: 'choice', id: 'k-captive', idea: 'captive',
    question: { az: 'captive dependency nədir?', en: 'what is a captive dependency?' },
    options: [
      { az: 'uzun yaşayan obyekt qısa yaşayanı özündə saxlayır', en: 'a long-lived object holds on to a short-lived one' },
      { az: 'iki obyekt constructor-da bir-birini istəyir', en: 'two objects ask for each other in the constructor' },
      { az: 'service siyahıya iki dəfə yazılıb', en: 'a service was put on the list twice' },
    ],
    explanation: { az: 'ən məşhur halı: singleton-un içində scoped obyekt.', en: 'the most famous case is a scoped object inside a singleton.' },
  },
  {
    kind: 'choice', id: 'k-dispose', idea: 'washing',
    question: { az: 'container-dən aldığın obyektə niyə `using` yazmırsan?', en: 'why don’t you write `using` for an object from the container?' },
    options: [
      { az: 'onu container yaradıb, container də bağlayacaq', en: 'the container made it, and the container will close it' },
      { az: 'belə obyektlərin `Dispose()` method-u olmur', en: 'such objects never have a `Dispose()` method' },
      { az: '`using` yalnız fayllar üçündür', en: '`using` is only for files' },
    ],
    explanation: { az: 'sən bağlasan, həmin obyekti işlədən başqa kod bağlı obyektlə qalar.', en: 'if you close it, other code that uses the same object is left with a closed one.' },
  },
  {
    kind: 'choice', id: 'k-singleton', idea: 'scope',
    question: { az: 'singleton üçün hansı obyekt uyğundur?', en: 'which object is a good singleton?' },
    options: [
      { az: 'heç vaxt dəyişməyən menyu', en: 'a menu that never changes' },
      { az: 'qonağın indiki hesabı', en: 'the current bill of a guest' },
      { az: 'sorğunu göndərənin adı', en: 'the name of whoever sent the request' },
    ],
    explanation: { az: 'onu eyni anda çox sorğu oxuyur, dəyişən heç nə yoxdursa, qarışan da olmur.', en: 'many requests read it at the same time, and where nothing changes, nothing can get mixed up.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'service-ləri `builder.Services`-ə yazırsan, framework onları hər sorğuya özü verir və özü yığışdırır.',
    en: 'you put services on the list `builder.Services`, and the framework hands them to every request and clears them away.',
  },
  opening: {
    cast: { left: 'xezri', behind: 'kamran', right: 'lale' },
    Props: LongBillProps,
    shots: [
      { seconds: 2, speaker: 'xezri', text: { az: 'bir stəkan çay içdim. hesabı verin, uçum!', en: 'i had one tea. the bill, and i’m off!' }, moods: { xezri: 'happy', kamran: 'calm', lale: 'calm' } },
      { seconds: 2, speaker: 'kamran', text: { az: 'qırx stəkan. imza at.', en: 'forty glasses. sign here.' }, moods: { kamran: 'smug', xezri: 'shocked', lale: 'calm' } },
      { seconds: 2.2, speaker: 'lale', text: { az: 'kamran, bu, hamının hesabıdır!', en: 'kamran, that’s everybody’s bill!' }, moods: { lale: 'shocked', kamran: 'smug', xezri: 'furious' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'bir dəftər, bir şübhəli. rahatdır.', en: 'one bill, one suspect. it’s practical.' }, moods: { kamran: 'smug', lale: 'crying', xezri: 'furious' } },
      { seconds: 2, speaker: 'xezri', text: { az: 'onda hesabı küləyə verirəm!', en: 'then the bill is gone with the wind!' }, moods: { xezri: 'smug', kamran: 'crying', lale: 'happy' } },
    ],
  },
  parts: [theList, oneRequest, washing, captive, outside],
  mistakes: [
    {
      title: { az: 'dependency-nin öz dependency-sini unutmaq', en: 'forgetting the dependency of a dependency' },
      wrong: website(program(bring, 'builder.Services.AddScoped<Waiter>();\n') + keepingWaiter, ['GET /order'], "Unhandled exception. System.AggregateException: Some services are not able to be constructed (Error while validating the service descriptor 'ServiceType: Waiter Lifetime: Scoped ImplementationType: Waiter': Unable to resolve service for type 'Bill' while attempting to activate 'Waiter'.)", atHome),
      right: website(program(bring, services('Scoped', 'Scoped')) + keepingWaiter, ['GET /order'], 'GET /order -> 200 you pay for 1', atHome),
      why: {
        az: '`Waiter` siyahıdadır, amma onun constructor-u `Bill` istəyir, o isə yoxdur. xətada iki ad var: `while attempting to activate`-dən sonrakı istəyəndir, ondan əvvəlki isə çatmayan.',
        en: '`Waiter` is on the list, but its constructor asks for a `Bill`, and that one is not. there are two names in the error: the one after `while attempting to activate` is asking, and the one before it is missing.',
      },
    },
    {
      title: { az: 'container-in obyektini özün bağlamaq', en: 'closing an object of the container yourself' },
      wrong: website(program(pour.replace('{\n    Console.WriteLine("  tea poured");\n', '{\n    using (glass)\n    {\n        Console.WriteLine("  tea poured");\n    }\n'), 'builder.Services.AddSingleton<Glass>();\n') + glass, twoTeas, 'GET /tea\n  glass out\n  tea poured\n  glass washed\nGET /tea\n  tea poured\n  glass washed', quiet),
      right: website(program(pour, 'builder.Services.AddSingleton<Glass>();\n') + glass, twoTeas, 'GET /tea\n  glass out\n  tea poured\nGET /tea\n  tea poured', quiet),
      why: {
        az: 'birinci qonaq ortaq obyekti bağladı, ikinci qonaq bağlı obyektlə qaldı. bu, database bağlantısı olsaydı, ikinci sorğu xəta alardı. `using`-i yalnız `new` ilə özün yaratdığına yaz.',
        en: 'the first guest closed an object that everybody shares, and the second one was left with a closed object. if this were a connection to a database, the second request would fail. write `using` only for what you made yourself with `new`.',
      },
    },
    {
      title: { az: 'scoped obyektdən yaddaş gözləmək', en: 'expecting a scoped object to remember' },
      wrong: website(visits('Scoped'), ['GET /', 'GET /'], 'GET / -> 200 visits: 1\nGET / -> 200 visits: 1', { shown: visits('Scoped') }),
      right: website(visits('Singleton'), ['GET /', 'GET /'], 'GET / -> 200 visits: 1\nGET / -> 200 visits: 2', { shown: visits('Singleton') }),
      why: {
        az: 'scoped sayğac hər sorğuda sıfırdan başlayır. ortaq sayğac singleton olmalıdır. onu eyni anda çox sorğu artırır, ona görə `count++` yox, `Interlocked.Increment` yazmışıq: heç bir artırma itmir. server sönəndə isə say yenə silinir, qalmalı məlumat database-ə yazılır.',
        en: 'a scoped counter starts from zero in every request. a shared counter has to be a singleton. many requests add to it at the same time, so we wrote `Interlocked.Increment` and not `count++`: that way no addition gets lost. when the server stops, the number is gone anyway, and data that has to stay goes into a database.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'siyahı `builder.Services`-dir və `Build()`-dən əvvəl yazılır', en: 'the list is `builder.Services`, and you write it before `Build()`' },
      { az: 'service-i handler-in parametri və ya constructor ilə istəyirsən', en: 'you ask for a service as a parameter of a handler or in a constructor' },
      { az: 'hər sorğu bir scope-dur, `AddScoped` bir sorğuya bir obyektdir', en: 'every request is a scope, and `AddScoped` is one object per request' },
      { az: 'singleton hamıya ortaqdır, bir qonağın məlumatını orada saxlama', en: 'a singleton is shared by all, don’t keep the data of one guest in it' },
      { az: 'container yaratdığını özü bağlayır, sən yalnız öz `new`-unu', en: 'the container closes what it made, you only close your own `new`' },
      { az: 'singleton scoped obyekt almamalıdır: captive dependency', en: 'a singleton must not take a scoped object: captive dependency' },
      { az: 'sorğudan kənarda scope-u `CreateScope()` ilə özün açırsan', en: 'outside a request you open a scope yourself with `CreateScope()`' },
    ],
  },
  game: {
    kind: 'bug',
    task: { az: 'ikinci müştəri birincinin tortunu da ödəyir. hansı sətir günahkardır?', en: 'the second customer pays for the cake of the first one too. which line is to blame?' },
    example: bakery('Singleton', 'GET /buy -> 200 cakes: 1\nGET /buy -> 200 cakes: 2'),
    bugLine: 3,
    explanation: {
      az: '`Basket` düzgün, scoped yazılıb. amma `Seller` singleton-dur və aldığı səbəti ömürlük özündə saxlayır. `Menu` isə singleton qala bilər: onun içində heç kimin məlumatı yoxdur.',
      en: '`Basket` is scoped, and that is right. but `Seller` is a singleton and keeps the basket it got for life. `Menu` can stay a singleton, it holds nobody’s data.',
    },
    fixed: bakery('Scoped', 'GET /buy -> 200 cakes: 1\nGET /buy -> 200 cakes: 1'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: dependency injection in ASP.NET Core', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/dependency-injection?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: service lifetimes', url: 'https://learn.microsoft.com/en-us/dotnet/core/extensions/dependency-injection/service-lifetimes' },
    { title: 'Microsoft Learn: guidelines, disposal and captive dependency', url: 'https://learn.microsoft.com/en-us/dotnet/core/extensions/dependency-injection/guidelines' },
    { title: 'Microsoft Learn: where handler parameters come from', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis/parameter-binding?view=aspnetcore-10.0' },
  ],
}
