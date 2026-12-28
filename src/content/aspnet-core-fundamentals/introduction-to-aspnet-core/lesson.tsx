import type { Lesson, LocalizedText, Part, Question } from '../../types'
import { program, serverOn } from '../teaHouseServer'
import {
  AsJson, BothReadZero, ControllerRoom, DoorNeverOpened, DoorOpen, KnowsWhere, MenuProps, MinimalRoom, OneAfterAnother, PlainText, RealPage,
  SideBySide, StaysOpen, TagsAsText, TooLate, TwoRooms, WritesItDown,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })
const website = serverOn(4060)

// ---- part 1 ----

const hello = 'app.MapGet("/", () => "Hello World!");'

const fourSteps: Part = {
  title: { az: 'dörd addım: hazırla, qur, yaz, aç', en: 'four steps: prepare, build, map, open' },
  paragraphs: [
    {
      az: 'ASP.NET Core C# ilə web proqram yazmaq üçün framework-dür. framework hazır qurulmuş proqramdır, sənin kodunu lazım olanda özü çağırır. portu dinləmək, HTTP-ni oxumaq, cavabı göndərmək artıq yazılıb. sən yalnız deyirsən ki, hansı sorğuya nə cavab verilsin.',
      en: 'ASP.NET Core is a framework for writing web apps in C#. a framework is a program that is already built, and it calls your code when it needs it. listening on a port, reading HTTP, sending the response: all that is written. you only say which request gets which answer.',
    },
    {
      az: '`Program.cs` faylı dörd addımdır. `CreateBuilder` hazırlıq görür: ayarları oxuyur, lazım olan obyektləri yığır (`args` əmrdən sonra terminalda yazılan sözlərdir). `Build()` bunlardan `app`-ı qurur. `Map` ilə başlayan sətirlər ünvanları yazır. `app.Run()` isə qapını açır və sorğu gözləyir.',
      en: 'the file `Program.cs` has four steps. `CreateBuilder` prepares things: it reads the settings and collects the objects you will need (`args` are the words typed after the command in the terminal). `Build()` turns that into the `app`. the lines that start with `Map` write down the addresses. and `app.Run()` opens the door and waits for requests.',
    },
    {
      az: '`app.Run()` server sönənə qədər bitmir, məsələn sən Ctrl + C basana qədər. ona görə o, axırıncı sətirdir: ondan sonra yazılan ünvandan serverin xəbəri olmur.',
      en: '`app.Run()` does not finish until the server stops, for example when you press Ctrl + C. that is why it is the last line: the server never hears of an address that is written after it.',
    },
    {
      az: 'misallar həqiqətən işləyib. “bütün fayl”-da qonaqlar var: sorğu göndərir, `->` işarəsindən sonra status kodunu və body-ni yazır, sonda isə misal bitsin deyə proqramı bağlayırlar. səndə server açıq qalacaq. ən üstdəki `#:sdk Microsoft.NET.Sdk.Web` tək faylın web proqram olduğunu deyir.',
      en: 'the examples really ran. “the whole file” also has the guests: they send requests, write down the status code and the body after the `->`, and close the program at the end so that the example finishes. your own server will stay open. the line `#:sdk Microsoft.NET.Sdk.Web` at the top says that this single file is a web app.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud çayxanasını açır. `Program.cs`-də nə dursun?', en: 'noxud opens his tea house. what should `Program.cs` say?' },
  choices: [
    {
      label: { az: 'dörd addımın hamısı', en: 'all four steps' },
      mood: 'smug',
      says: { az: 'dörd sətir, bir çayxana. direktorunuz danışır!', en: 'four lines, one tea house. your director speaking!' },
      example: website(program(hello), ['GET /', 'GET /tea'], 'GET / -> 200 Hello World!\nGET /tea -> 404 '),
      meaning: {
        az: 'bütöv bir web proqram budur. `/` ünvanı yazılıb, cavabı da var. `/tea` yazılmayıb, ona görə framework özü 404 verdi.',
        en: 'this is a complete web app. the address `/` is written down and has an answer. `/tea` is not, so the framework answered with a 404 by itself.',
      },
      Picture: DoorOpen,
    },
    {
      label: { az: '`app.Run()` yoxdur', en: 'no `app.Run()`' },
      mood: 'crying',
      says: { az: 'hər şey hazır idi… qapını kim açacaqdı?!', en: 'all was ready… who was supposed to open the door?!' },
      example: website(program(hello).replace('\n\napp.Run();', ''), ['GET /'], ''),
      meaning: {
        az: 'xəta yoxdur, amma server də yoxdur. proqram axırıncı sətrə çatdı və bitdi, qonaqlar isə qapıda qaldı.',
        en: 'there is no error, but there is no server either. the program reached its last line and ended, and the guests were left at the door.',
      },
      Picture: DoorNeverOpened,
    },
    {
      label: { az: 'tort `Run`-dan sonra', en: 'the cake after `Run`' },
      mood: 'shocked',
      says: { az: 'tortu yazmışam! niyə 404 deyir?!', en: 'i did write down the cake! why does it say 404?!' },
      example: website(
        'var builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\n\napp.MapGet("/tea", () => "hot tea");\napp.Run();\napp.MapGet("/cake", () => "nut cake");',
        ['GET /tea', 'GET /cake'], 'GET /tea -> 200 hot tea\nGET /cake -> 404 ',
      ),
      meaning: {
        az: 'proqram `app.Run()` sətrində dayanıb gözləyir. tort sətrinə növbə yalnız server sönəndə çatacaq, onda isə qonaq yoxdur.',
        en: 'the program stands at `app.Run()` and waits. the line with the cake has to wait until the server stops, and then there are no guests.',
      },
      Picture: TooLate,
    },
  ],
}

// ---- part 2 ----

const drink = '\n\nclass Drink\n{\n    public string Name { get; set; } = "";\n    public int Price { get; set; }\n}'
const typed = { notes: 'types' } as const

const endpoints: Part = {
  title: { az: 'endpoint: ünvan və ona cavab verən funksiya', en: 'an endpoint: an address and its function' },
  paragraphs: [
    {
      az: '`app.MapGet("/tea", () => "hot tea")` bir endpoint yaradır: HTTP method-u (`GET`), path (`/tea`) və handler, yəni sorğu gələndə çağırılan funksiya. eyni path-a həm `MapGet`, həm `MapPost` yazmaq olar. path-da böyük və kiçik hərfin fərqi yoxdur: `/TEA` da eyni ünvandır.',
      en: '`app.MapGet("/tea", () => "hot tea")` makes one endpoint: an HTTP method (`GET`), a path (`/tea`) and a handler, the function that is called when the request comes. the same path can have a `MapGet` and a `MapPost`. capital letters make no difference in the path: `/TEA` is the same address.',
    },
    {
      az: 'handler nə qaytarırsa, framework ondan cavab düzəldir. `string` olduğu kimi, adi mətn kimi gedir (`text/plain`). başqa obyekt JSON-a çevrilir (`application/json`), property adlarının birinci hərfi də kiçilir: `Name` yox, `name`.',
      en: 'the framework makes a response from whatever the handler returns. a `string` goes out as it is, as plain text (`text/plain`). any other object is turned into JSON (`application/json`), and its property names start with a small letter: `name` and not `Name`.',
    },
    {
      az: 'mətnin içində HTML olsa da, `string` yenə adi mətndir. səhifə göndərmək üçün `Results.Content(html, "text/html")` yazıb növünü özün deyirsən. misallarda status kodundan sonra cavabın `Content-Type`-ını da yazmışıq.',
      en: 'a `string` stays plain text even when there is HTML in it. to send a page, write `Results.Content(html, "text/html")` and name the type yourself. in these examples we also wrote the `Content-Type` of the response after the status code.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samonun handler-i nə qaytarsın?', en: 'what should samo’s handler return?' },
  choices: [
    {
      label: { az: 'mətn', en: 'a text' },
      mood: 'calm',
      says: { az: 'nə dedimsə, onu da apardılar.', en: 'they carried out exactly what i said.' },
      example: website(program('app.MapGet("/tea", () => "hot tea");'), ['GET /tea'], 'GET /tea -> 200 text/plain hot tea', typed),
      meaning: {
        az: '`string` qaytardıq, framework 200 kodunu və `text/plain` header-ini özü yazdı.',
        en: 'we returned a `string`, and the framework added the code 200 and the header `text/plain` by itself.',
      },
      Picture: PlainText,
    },
    {
      label: { az: 'obyekt', en: 'an object' },
      mood: 'smug',
      says: { az: 'çayın pasportu da var: adı, qiyməti.', en: 'my tea has papers: a name and a price.' },
      example: website(
        program('app.MapGet("/tea", () =>\n    new Drink { Name = "tea", Price = 2 });') + drink,
        ['GET /tea'], 'GET /tea -> 200 application/json {"name":"tea","price":2}', typed,
      ),
      meaning: {
        az: '`Drink` obyekti özü JSON oldu, `JsonSerializer` yazmadıq. JavaScript-dəki `fetch` bunu `drink.name` kimi oxuyacaq.',
        en: 'the `Drink` object became JSON by itself, we did not write a `JsonSerializer`. a `fetch` in JavaScript will read it as `drink.name`.',
      },
      Picture: AsJson,
    },
    {
      label: { az: 'HTML olan mətn', en: 'a text with HTML' },
      mood: 'shocked',
      says: { az: 'qonaq böyük hərf istədi, mötərizə aldı!', en: 'the guest wanted big letters and got brackets!' },
      example: website(program('app.MapGet("/tea", () =>\n    "<h1>hot tea</h1>");'), ['GET /tea'], 'GET /tea -> 200 text/plain <h1>hot tea</h1>', typed),
      meaning: {
        az: 'cavabda `text/plain` yazılıb, yəni “bu, adi mətndir”. brauzer başlıq çəkmir, tag-ləri olduğu kimi göstərir.',
        en: 'the response says `text/plain`, “this is ordinary text”. a browser does not draw a heading, it shows the tags as they are.',
      },
      Picture: TagsAsText,
    },
    {
      label: same('`Results.Content`'),
      mood: 'happy',
      says: { az: 'indi səhifədir. çərçivəyə salın!', en: 'now it’s a page. put it in a frame!' },
      example: website(
        program('app.MapGet("/tea", () => Results.Content(\n    "<h1>hot tea</h1>", "text/html"));'),
        ['GET /tea'], 'GET /tea -> 200 text/html <h1>hot tea</h1>', typed,
      ),
      meaning: {
        az: 'body eynidir, dəyişən yalnız `Content-Type`-dır. böyük səhifələri C#-ın içində mətn kimi yazmırlar, bunun üçün “MVC və Razor Views” dərsi var.',
        en: 'the body is the same, only the `Content-Type` is different. nobody writes big pages as text inside C#, the lesson “MVC & Razor Views” shows the way for that.',
      },
      Picture: RealPage,
    },
  ],
}

// ---- part 3 ----

const box: Part = {
  title: { az: 'qutunun içində hazır nə var?', en: 'what is already in the box?' },
  paragraphs: [
    {
      az: 'dörd sətrin arxasında çox şey hazır gəlir. sorğuları Kestrel adlı web server qəbul edir. üstəgəl logging (qeydlər), configuration (ayarlar), DI container və middleware (hər sorğunun yolundakı addımlar) var. axırıncı üçünün bu mövzuda öz dərsi olacaq.',
      en: 'a lot comes ready behind those four lines. a web server called Kestrel receives the requests. there is also logging (notes), configuration (settings), a DI container and middleware (the steps on the way of every request). the last three get their own lessons in this topic.',
    },
    {
      az: 'log serverin özü üçün yazdığı qeyddir: qonaq onu görmür, sən terminalda görürsən. `app.Logger.LogInformation("…")` belə bir qeyd yazır. `info` qeydin nə qədər vacib olduğunu bildirir, daha ciddiləri `warn` və `fail`-dır.',
      en: 'a log is a note that the server writes for itself: the guest does not see it, you see it in the terminal. `app.Logger.LogInformation("…")` writes such a note. `info` says how important it is, and `warn` and `fail` are more serious.',
    },
    {
      az: '`app.Environment` proqramın harada işlədiyini deyir: sənin kompüterində `Development`, əsl serverdə `Production`. heç nə yazılmayıbsa, `Production` sayılır. növbəti dərs bunu açacaq.',
      en: '`app.Environment` says where the program is running: `Development` on your computer, `Production` on the real server. if nobody has said anything, it counts as `Production`. the next lesson opens this up.',
    },
    {
      az: 'handler-də exception çıxsa, framework onu tutur: həmin qonaq 500 alır, server isə işləməyə davam edir.',
      en: 'when there is an exception in a handler, the framework catches it: that guest gets a 500, and the server goes on working.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran qutunu axtarır. nə tapsın?', en: 'kamran searches the box. what should he find?' },
  choices: [
    {
      label: same('`app.Logger`'),
      mood: 'happy',
      says: { az: 'kimsə hər çayı qeyd edir. işimi əlimdən alırlar!', en: 'somebody writes down every tea. they’re after my job!' },
      example: website(
        program('app.MapGet("/tea", () =>\n{\n    app.Logger.LogInformation("one more tea");\n    return "hot tea";\n});'),
        ['GET /tea'], 'GET /tea\ninfo: example[0]\n      one more tea', { notes: 'quiet', logs: true },
      ),
      meaning: {
        az: 'bu dəfə qonağın aldığını yox, serverin terminalını göstəririk. `example` proqramın, yəni faylımızın adıdır, `[0]` isə qeydin nömrəsi. `Console.WriteLine`-dan fərqi budur ki, belə qeydləri vacibliyinə görə süzmək olur.',
        en: 'this time we show the terminal of the server, not what the guest got. `example` is the name of the program, which is our file, and `[0]` is the number of the note. unlike `Console.WriteLine`, notes like these can be filtered by how important they are.',
      },
      Picture: WritesItDown,
    },
    {
      label: same('`app.Environment`'),
      mood: 'smug',
      says: { az: 'haradayıq? “production”. deməli, zarafat yoxdur.', en: 'where are we? “production”. so, no jokes.' },
      example: website(program('app.MapGet("/where", () =>\n    app.Environment.EnvironmentName);'), ['GET /where'], 'GET /where -> 200 Production'),
      meaning: {
        az: 'eyni proqram evdə və əsl serverdə özünü bir az fərqli apara bilər. fərqi bu ada baxıb edir.',
        en: 'the same program can behave a little differently at home and on the real server. this name is what it looks at.',
      },
      Picture: KnowsWhere,
    },
    {
      label: { az: 'handler-də exception', en: 'an exception in a handler' },
      mood: 'shocked',
      says: { az: 'çay yandı, amma dükan açıqdır! kim tutdu onu?', en: 'the tea burned, the shop is open! who caught it?' },
      example: website(
        program('app.MapGet("/tea", () =>\n    int.Parse("two") + " glasses");\napp.MapGet("/cake", () => "nut cake");'),
        ['GET /tea', 'GET /cake'], 'GET /tea -> 500 \nGET /cake -> 200 nut cake',
      ),
      meaning: {
        az: '`int.Parse("two")` exception verdi. console proqramı burada dayanardı, server isə 500 göndərib növbəti qonağa keçdi. xətaları səliqəli göstərmək “xətaların idarəsi” dərsindədir.',
        en: '`int.Parse("two")` threw an exception. a console program would stop here, but the server sent a 500 and went on to the next guest. showing errors in a tidy way belongs to the lesson “error handling”.',
      },
      Picture: StaysOpen,
    },
  ],
}

// ---- part 4 ----

const slowAndFast = program('app.MapGet("/pilaf", async () =>\n{\n    await Task.Delay(500);\n    return "pilaf";\n});\napp.MapGet("/tea", () => "tea");')
const together = { notes: 'together' } as const

const manyGuests: Part = {
  title: { az: 'çoxlu qonaq eyni anda gəlir', en: 'many guests come at the same time' },
  paragraphs: [
    {
      az: 'server bir sorğunu bitirməmiş o birini qəbul edə bilir. hər sorğu üçün handler ayrıca çağırılır, içindəki lokal dəyişənlər də hər sorğunun özününküdür.',
      en: 'a server can take the next request before it has finished the one before. the handler is called separately for each request, and the local variables inside belong to that request alone.',
    },
    {
      az: 'handler `async` ola bilər. database və ya başqa server cavab verənə qədər `await` thread-i buraxır, o da bu vaxt başqa qonağa baxır. ona görə belə gözləmələri `await` ilə yaz, `Thread.Sleep` və `.Result` isə thread-i boş yerə tutur.',
      en: 'a handler can be `async`. while a database or another server gets its answer ready, `await` lets go of the thread, and the thread looks after another guest in the meantime. so write waits like that with `await`. `Thread.Sleep` and `.Result` hold the thread for nothing.',
    },
    {
      az: 'handler-dən kənardakı dəyişən isə hamıya ortaqdır. iki sorğu onu eyni anda oxuyub yazsa, birinin dəyişikliyi itə bilər. itməməli məlumatın yeri database-dir.',
      en: 'but a variable outside the handler is shared by everybody. when two requests read and write it at the same time, one of the changes can get lost. data that must not get lost belongs in a database.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'biri plov istəyir (yarım saniyə çəkir), biri çay. necə gəlsinlər?', en: 'one guest wants pilaf (it takes half a second), one wants tea. how should they come?' },
  choices: [
    {
      label: { az: 'bir-birinin ardınca', en: 'one after the other' },
      mood: 'calm',
      says: { az: 'əvvəl plov, sonra çay. sakit gündür.', en: 'first the pilaf, then the tea. a quiet day.' },
      example: website(slowAndFast, ['GET /pilaf', 'GET /tea'], 'GET /pilaf -> 200 pilaf\nGET /tea -> 200 tea', { shown: 'app.MapGet("/pilaf", async () =>\n{\n    await Task.Delay(500);\n    return "pilaf";\n});\napp.MapGet("/tea", () => "tea");' }),
      meaning: {
        az: 'ikinci qonaq birinci cavab gələndən sonra soruşdu, ona görə sıra eynidir. `Task.Delay(500)` burada yavaş database-in rolunu oynayır.',
        en: 'the second guest asked after the first answer had come, so the order is the same. `Task.Delay(500)` plays the part of a slow database here.',
      },
      Picture: OneAfterAnother,
    },
    {
      label: { az: 'ikisi birdən', en: 'both at once' },
      mood: 'smug',
      says: { az: 'plov bişir, mən çayı verdim. gözləməyə nə var?', en: 'the pilaf cooks, i served the tea. why wait?' },
      example: website(slowAndFast, ['GET /pilaf', 'GET /tea'], 'GET /tea -> 200 tea\nGET /pilaf -> 200 pilaf', { ...together, shown: 'app.MapGet("/pilaf", async () =>\n{\n    await Task.Delay(500);\n    return "pilaf";\n});\napp.MapGet("/tea", () => "tea");' }),
      meaning: {
        az: 'server eynidir, amma sorğular bir anda getdi. çay plovu gözləmədi və birinci çatdı.',
        en: 'it is the same server, but the requests left at the same moment. the tea did not wait for the pilaf and arrived first.',
      },
      Picture: SideBySide,
    },
    {
      label: { az: 'ikisi ortaq sayğaca yazır', en: 'both write to one counter' },
      mood: 'furious',
      says: { az: 'iki stəkan verdim, dəftərdə birdir!', en: 'i served two glasses, and the book says one!' },
      example: website(
        program('int glasses = 0;\n\napp.MapGet("/tea", async () =>\n{\n    int now = glasses;\n    await Task.Delay(300);\n    glasses = now + 1;\n    return "glasses: " + glasses;\n});'),
        ['GET /tea', 'GET /tea'], 'GET /tea -> 200 glasses: 1\nGET /tea -> 200 glasses: 1',
        { ...together, shown: 'int glasses = 0;\n\napp.MapGet("/tea", async () =>\n{\n    int now = glasses;\n    await Task.Delay(300);\n    glasses = now + 1;\n    return "glasses: " + glasses;\n});' },
      ),
      meaning: {
        az: 'hər iki sorğu 0 oxudu, gözlədi və 1 yazdı. `now` hər sorğunun özününküdür, `glasses` isə ortaqdır. biri digərinin yazdığını görmədi.',
        en: 'both requests read a 0, waited and wrote a 1. each request has its own `now`, but `glasses` is shared. neither of them saw what the other one wrote.',
      },
      Picture: BothReadZero,
    },
  ],
}

// ---- part 5 ----

const mvcUsing = 'using Microsoft.AspNetCore.Mvc;\n'
const teaController = '\n\npublic class TeaController : ControllerBase\n{\n    [HttpGet("/tea")]\n    public string Get() => "hot tea";\n}'
const addControllers = 'builder.Services.AddControllers();\n'

const styles: Part = {
  title: { az: 'bir əsas, bir neçə üslub', en: 'one base, several styles' },
  paragraphs: [
    {
      az: 'indiyədək yazdığımız üslubun adı minimal API-dir: endpoint-lər birbaşa `Program.cs`-dədir. Microsoft yeni HTTP API-lər üçün bunu tövsiyə edir.',
      en: 'the style we have used so far is called minimal API: the endpoints stand right in `Program.cs`. Microsoft recommends it for new HTTP APIs.',
    },
    {
      az: 'ikinci üslub controller-dir: endpoint-lər bir class-ın method-larıdır, üstlərində `[HttpGet("/tea")]` kimi attribute, yəni etiket olur. bunun üçün `AddControllers()` və `MapControllers()` yazılır. belə layihələr çoxdur, ona görə ikisini də oxuya bilməlisən.',
      en: 'the second style is the controller: the endpoints are methods of a class, with an attribute like `[HttpGet("/tea")]` above them, which is a label. for that you write `AddControllers()` and `MapControllers()`. there are many projects like this, so you should be able to read both.',
    },
    {
      az: 'HTML səhifəni serverdə C# ilə yığmaq üçün MVC və Razor Pages, brauzerdə C# ilə canlı səhifələr üçün Blazor var. hamısının altında eyni builder, eyni service-lər, eyni middleware durur, ona görə bu mövzu hamısına lazımdır.',
      en: 'to put HTML pages together on the server with C# there are MVC and Razor Pages, and for pages that react to the user, written in C#, there is Blazor. under all of them are the same builder, the same services and the same middleware, so they all need this topic.',
    },
    {
      az: 'internetdə `Startup.cs` faylı olan cavab görsən, o, .NET 5 və daha köhnə layihələrdəndir. indi həmin kod `Program.cs`-də yazılır.',
      en: 'if you find an answer on the internet with a file called `Startup.cs`, it comes from the time of .NET 5 or before. today that code goes into `Program.cs`.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə çayı hansı üslubda versin?', en: 'in which style should lalə serve the tea?' },
  choices: [
    {
      label: { az: 'minimal API', en: 'a minimal API' },
      mood: 'happy',
      says: { az: 'bir sətir, bir stəkan. bu gecə tez bitəcək!', en: 'one line, one glass. an early night for once!' },
      example: website(program('app.MapGet("/tea", () => "hot tea");'), ['GET /tea'], 'GET /tea -> 200 hot tea'),
      meaning: {
        az: 'ünvan və cavab yan-yanadır. balaca API-də hər şey bir baxışda görünür.',
        en: 'the address and the answer stand side by side. in a small API you see all of it at a glance.',
      },
      Picture: MinimalRoom,
    },
    {
      label: { az: 'controller', en: 'a controller' },
      mood: 'calm',
      says: { az: 'çay şöbəsi ayrıca otaqdadır. qapıda lövhə var.', en: 'the tea department has its own room. see the sign.' },
      example: website(program('app.MapControllers();', addControllers) + teaController, ['GET /tea'], 'GET /tea -> 200 hot tea', { usings: mvcUsing }),
      meaning: {
        az: 'qonaq fərqi görmür, cavab eynidir. çayla bağlı bütün endpoint-lər bir class-da yığıla bilər. controller-ləri “controller-lərlə RESTful API qurmaq” dərsində öyrənəcəyik.',
        en: 'the guest sees no difference, the answer is the same. all the endpoints about tea can live in one class. we learn controllers in the lesson “building RESTful APIs with controllers”.',
      },
      Picture: ControllerRoom,
    },
    {
      label: { az: 'ikisi bir proqramda', en: 'both in one program' },
      mood: 'loving',
      says: { az: 'bir mətbəx, iki otaq. heç kim küsmədi!', en: 'one kitchen, two rooms. nobody is offended!' },
      example: website(
        program('app.MapControllers();\napp.MapGet("/cake", () => "nut cake");', addControllers) + teaController,
        ['GET /tea', 'GET /cake'], 'GET /tea -> 200 hot tea\nGET /cake -> 200 nut cake', { usings: mvcUsing },
      ),
      meaning: {
        az: 'çayı controller, tortu `MapGet` verdi. üslublar bir-birinə mane olmur, çünki əsas birdir.',
        en: 'the controller served the tea, and `MapGet` the cake. the styles don’t get in each other’s way, because the base is the same.',
      },
      Picture: TwoRooms,
    },
  ],
}

// ---- questions ----

const shop = (steps: string) => ({ language: 'csharp', code: program(steps) }) as const

const quiz: Question[] = [
  {
    kind: 'choice', id: 'ends-at-once', idea: 'steps',
    question: { az: 'bu proqramı işə salanda xəta yoxdur, amma dərhal bitir. nə çatmır?', en: 'this program starts without an error, but it ends at once. what is missing?' },
    example: { language: 'csharp', code: 'var builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\napp.MapGet("/cats", () => "meow");' },
    options: [
      same('`app.Run();`'),
      same('`app.MapPost("/cats", …);`'),
      same('`Console.ReadLine();`'),
      same('`builder.Build();`'),
    ],
    explanation: {
      az: '`app.Run()` serveri açır və sorğu gözləyir. `Console.ReadLine()` proqramı saxlayardı, amma qapı yenə bağlı qalardı.',
      en: '`app.Run()` opens the server and waits for requests. `Console.ReadLine()` would keep the program alive, but the door would still be closed.',
    },
  },
  {
    kind: 'choice', id: 'dog-after-run', idea: 'steps',
    question: { az: '`GET /dogs` nə cavab alır?', en: 'what does `GET /dogs` get?' },
    example: website(
      'var app = WebApplication.CreateBuilder(args).Build();\n\napp.MapGet("/cats", () => "meow");\napp.Run();\napp.MapGet("/dogs", () => "woof");',
      ['GET /cats', 'GET /dogs'], 'GET /cats -> 200 meow\nGET /dogs -> 404 ',
    ),
    options: [
      { az: '404, server bu ünvanı hələ tanımır', en: '404, the server does not know this address yet' },
      { az: '200 və `woof`, sıranın fərqi yoxdur', en: '200 and `woof`, the order makes no difference' },
      { az: '500, çünki sətir səhv yerdədir', en: '500, because the line is in the wrong place' },
      { az: '200 və `meow`, birinci endpoint cavab verir', en: '200 and `meow`, the first endpoint answers' },
    ],
    explanation: {
      az: 'proqram `app.Run()`-da gözləyir, it sətrinə server sönəndən sonra çatacaq. ünvan tapılmayanda cavab 404-dür.',
      en: 'the program waits at `app.Run()`, and it reaches the line with the dog only after the server has stopped. an address that is not found gives a 404.',
    },
  },
  {
    kind: 'choice', id: 'cat-json', idea: 'answers',
    question: { az: '`GET /cat` cavabının body-si hansıdır?', en: 'what is the body of the response to `GET /cat`?' },
    example: website(
      program('app.MapGet("/cat", () =>\n    new Cat { Name = "mimi", Age = 3 });') + '\n\nclass Cat\n{\n    public string Name { get; set; } = "";\n    public int Age { get; set; }\n}',
      ['GET /cat'], 'GET /cat -> 200 {"name":"mimi","age":3}',
    ),
    options: [
      same('`{"name":"mimi","age":3}`'),
      same('`{"Name":"mimi","Age":3}`'),
      same('`Cat`'),
      same('`mimi, 3`'),
    ],
    explanation: {
      az: 'obyekt JSON olur, property adlarının birinci hərfi isə kiçilir.',
      en: 'an object becomes JSON, and its property names start with a small letter.',
    },
  },
  {
    kind: 'choice', id: 'bold-bird', idea: 'answers',
    question: { az: 'brauzer bu cavabda qalın yazı yox, `<b>bird</b>` göstərir. niyə?', en: 'the browser shows `<b>bird</b>` here and not bold letters. why?' },
    example: shop('app.MapGet("/bird", () => "<b>bird</b>");'),
    options: [
      { az: '`string` HTML yox, adi mətn kimi gedir', en: 'a `string` goes out as plain text' },
      { az: 'brauzer `<b>` tag-ini tanımır', en: 'browsers don’t know the tag `<b>`' },
      { az: 'HTML-i yalnız `MapPost` göndərə bilər', en: 'only `MapPost` can send HTML' },
      { az: '`app.Run()`-dan əvvəl HTML göndərmək olmaz', en: 'you can’t send HTML before `app.Run()`' },
    ],
    explanation: {
      az: 'növü özün deməlisən: `Results.Content("<b>bird</b>", "text/html")`.',
      en: 'you have to name the type yourself: `Results.Content("<b>bird</b>", "text/html")`.',
    },
  },
  {
    kind: 'choice', id: 'after-the-crash', idea: 'box',
    question: { az: '`/a` ünvanının handler-i exception verdi. növbəti qonaq `/b`-ni istəyir, onun handler-i düzdür. nə alır?', en: 'the handler of `/a` threw an exception. the next guest asks for `/b`, and that handler is fine. what comes back?' },
    options: [
      { az: '`/b`-nin adi cavabını, 200 ilə', en: 'the normal answer of `/b`, with a 200' },
      { az: '500, çünki server artıq xarabdır', en: '500, because the server is broken now' },
      { az: 'heç nə, proqram exception-dan dayanıb', en: 'nothing, the exception stopped the program' },
      { az: '404, exception ünvanları silir', en: '404, an exception removes the addresses' },
    ],
    explanation: {
      az: 'framework exception-u tutur və 500-ü yalnız o sorğuya verir. server işləməyə davam edir.',
      en: 'the framework catches the exception and gives the 500 to that one request. the server goes on working.',
    },
  },
  {
    kind: 'choice', id: 'soup-and-bread', idea: 'together',
    question: { az: '`/soup` və `/bread` sorğuları eyni anda göndərilir. hansı cavab birinci gəlir?', en: 'requests for `/soup` and `/bread` are sent at the same moment. which answer comes first?' },
    example: website(
      program('app.MapGet("/bread", () => "bread");\napp.MapGet("/soup", async () =>\n{\n    await Task.Delay(700);\n    return "soup";\n});'),
      ['GET /soup', 'GET /bread'], 'GET /bread -> 200 bread\nGET /soup -> 200 soup', together,
    ),
    options: [
      { az: '`/bread`, o, şorbanı gözləmir', en: '`/bread`, it does not wait for the soup' },
      { az: '`/soup`, çünki o, `async`-dir', en: '`/soup`, because it is `async`' },
      { az: 'ikisi də eyni anda, 700 ms sonra', en: 'both at the same time, after 700 ms' },
      { az: '`/bread`, çünki kodda birinci yazılıb', en: '`/bread`, because it stands first in the code' },
    ],
    explanation: {
      az: 'hər sorğu ayrıca işlənir, çörək isə gözləmədən hazırdır. `Map` sətirlərinin sırası burada rol oynamır.',
      en: 'every request is handled on its own, and the bread is ready without a wait. the order of the `Map` lines plays no part here.',
    },
  },
  {
    kind: 'choice', id: 'whose-variable', idea: 'together',
    question: { az: 'yüz qonaq eyni anda gəlir. hansı dəyişən hamıya ortaqdır?', en: 'a hundred guests come at once. which variable do they share?' },
    example: shop('int visits = 0;\n\napp.MapGet("/hi", () =>\n{\n    string hello = "hi";\n    visits++;\n    return hello;\n});'),
    options: [
      { az: 'yalnız `visits`', en: 'only `visits`' },
      { az: 'yalnız `hello`', en: 'only `hello`' },
      { az: '`visits` və `hello`', en: '`visits` and `hello`' },
      { az: 'heç biri', en: 'neither of them' },
    ],
    explanation: {
      az: '`visits` handler-dən kənardadır, ona görə birdir. `hello` hər sorğu üçün yenidən yaranır.',
      en: '`visits` is outside the handler, so there is only one. `hello` is made again for every request.',
    },
  },
  {
    kind: 'choice', id: 'old-answer', idea: 'styles',
    question: { az: 'internetdə tapdığın həll “bunu `Startup.cs` faylına yaz” deyir, səndə isə belə fayl yoxdur. nə deməkdir?', en: 'a solution from the internet says “write this in `Startup.cs`”, but you have no such file. what does that mean?' },
    options: [
      { az: 'həll köhnədir, bu kodun yeri indi `Program.cs`-dir', en: 'it is an old one, that code goes into `Program.cs` now' },
      { az: 'layihə xarab yaranıb, onu yenidən yaratmalısan', en: 'your project is broken, you have to make it again' },
      { az: '`Startup.cs` yalnız minimal API-də olmur', en: '`Startup.cs` is only missing in a minimal API' },
      { az: 'həll ASP.NET Core yox, JavaScript üçündür', en: 'the solution is for JavaScript, not for ASP.NET Core' },
    ],
    explanation: {
      az: '`Startup.cs` .NET 5 və daha köhnə layihələrin faylıdır. indiki layihələrdə hazırlıq da, ünvanlar da `Program.cs`-dədir.',
      en: '`Startup.cs` belongs to projects of .NET 5 and before. in the projects of today, `Program.cs` holds both the preparation and the addresses.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-framework', idea: 'steps',
    question: { az: 'framework nədir?', en: 'what is a framework?' },
    options: [
      { az: 'hazır qurulmuş proqram, sənin kodunu özü çağırır', en: 'a program that is already built and calls your code' },
      { az: 'C#-ın web üçün düzəldilmiş ayrıca dili', en: 'a separate language made from C# for the web' },
      { az: 'saytı göstərən proqram, məsələn brauzer', en: 'a program that shows a site, for example a browser' },
    ],
    explanation: { az: 'ASP.NET Core-da sən handler yazırsan, onu nə vaxt çağırmağı framework bilir.', en: 'in ASP.NET Core you write the handler, and the framework knows when to call it.' },
  },
  {
    kind: 'choice', id: 'k-build-run', idea: 'steps',
    question: { az: '`builder.Build()` ilə `app.Run()` nə ilə fərqlənir?', en: 'how do `builder.Build()` and `app.Run()` differ?' },
    options: [
      { az: 'birincisi `app`-ı qurur, ikincisi qapını açır', en: 'the first one makes the `app`, the second one opens the door' },
      { az: 'birincisi compiler-dir, ikincisi testləri işlədir', en: 'the first one is the compiler, the second one runs tests' },
      { az: 'birincisi evdə, ikincisi əsl serverdə yazılır', en: 'the first one is for home, the second one for the real server' },
    ],
    explanation: { az: 'ikisinin arasında `Map` sətirləri durur: `app` artıq var, amma sorğu hələ gəlmir.', en: 'the `Map` lines stand between the two: the `app` is there, but no requests are coming yet.' },
  },
  {
    kind: 'choice', id: 'k-endpoint', idea: 'answers',
    question: { az: 'endpoint nədən ibarətdir?', en: 'what is an endpoint made of?' },
    options: [
      { az: 'HTTP method-u, path və cavab verən funksiya', en: 'an HTTP method, a path and a function that answers' },
      { az: 'server, port və məlumat üçün database', en: 'a server, a port and a database for the data' },
      { az: 'status kodu, header-lər və body', en: 'a status code, headers and a body' },
    ],
    explanation: { az: 'status kodu, header-lər və body cavabın hissələridir, onları handler-in qaytardığından framework düzəldir.', en: 'a status code, headers and a body are the parts of a response. the framework makes them from what the handler returns.' },
  },
  {
    kind: 'choice', id: 'k-styles', idea: 'styles',
    question: { az: 'minimal API ilə controller arasında fərq nədir?', en: 'what is the difference between a minimal API and a controller?' },
    options: [
      { az: 'birində endpoint `Map` sətridir, o birində class-ın method-u', en: 'in one an endpoint is a `Map` line, in the other a method of a class' },
      { az: 'biri yalnız mətn, o biri yalnız JSON qaytarır', en: 'one can only return a text, the other one can only return JSON' },
      { az: 'biri Kestrel ilə işləyir, o birinə server lazım deyil', en: 'one works with Kestrel, the other one needs no server' },
    ],
    explanation: { az: 'altdakı əsas eynidir, ona görə ikisi bir proqramda da ola bilər.', en: 'the base under them is the same, so both can live in one program.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'ASP.NET Core serveri hazır verir. sən `Program.cs`-də yalnız deyirsən: hansı ünvana hansı funksiya cavab versin.',
    en: 'ASP.NET Core gives you a server that is ready. in `Program.cs` you only say which function answers at which address.',
  },
  opening: {
    cast: { left: 'nergiz', behind: 'noxud', right: 'samo' },
    Props: MenuProps,
    shots: [
      { seconds: 2, speaker: 'noxud', text: { az: 'öz çayxanamı açıram! direktor mənəm!', en: 'i’m opening my own tea house! i’m the boss!' }, moods: { noxud: 'smug', nergiz: 'calm', samo: 'sleepy' } },
      { seconds: 2, speaker: 'nergiz', text: { az: 'bəs qapı? soba? kim qarşılayacaq?', en: 'and the door? the stove? who greets the guests?' }, moods: { nergiz: 'calm', noxud: 'smug' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'menyum var. qalanını… bilmirəm.', en: 'i have a menu. the rest… no idea.' }, moods: { noxud: 'shocked', nergiz: 'smug' } },
      { seconds: 2.3, speaker: 'samo', text: { az: 'qalanı hazırdır. sən menyunu yaz.', en: 'the rest is ready. you write the menu.' }, moods: { samo: 'smug', noxud: 'shocked' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'bilirdim! hər şeyi özüm qurmuşam!', en: 'i knew it! i built it all myself!' }, moods: { noxud: 'smug', nergiz: 'shocked', samo: 'sleepy' } },
    ],
  },
  parts: [fourSteps, endpoints, box, manyGuests, styles],
  mistakes: [
    {
      title: { az: 'property yazmayıb field yazmaq', en: 'writing fields and not properties' },
      wrong: website(
        program('app.MapGet("/tea", () =>\n    new Drink { Name = "tea", Price = 2 });') + '\n\nclass Drink\n{\n    public string Name = "";\n    public int Price;\n}',
        ['GET /tea'], 'GET /tea -> 200 {}', { shown: 'class Drink\n{\n    public string Name = "";\n    public int Price;\n}' },
      ),
      right: website(
        program('app.MapGet("/tea", () =>\n    new Drink { Name = "tea", Price = 2 });') + drink,
        ['GET /tea'], 'GET /tea -> 200 {"name":"tea","price":2}', { shown: drink.trim() },
      ),
      why: {
        az: 'JSON yalnız `public` property-lərdən yığılır. field-lər düşmür, xəta da çıxmır: `{}` gəlirsə, `{ get; set; }` yazıb-yazmadığına bax.',
        en: 'the JSON is made only from the `public` properties. fields are left out, and there is no error: when you get `{}`, check whether you wrote `{ get; set; }`.',
      },
    },
    {
      title: { az: 'bir ünvanı iki dəfə yazmaq', en: 'writing the same address twice' },
      wrong: website(program('app.MapGet("/tea", () => "hot tea");\napp.MapGet("/tea", () => "cold tea");'), ['GET /tea'], 'GET /tea -> 500 '),
      right: website(program('app.MapGet("/tea", () => "hot tea");\napp.MapGet("/iced-tea", () => "cold tea");'), ['GET /tea', 'GET /iced-tea'], 'GET /tea -> 200 hot tea\nGET /iced-tea -> 200 cold tea'),
      why: {
        az: 'eyni method və eyni path iki endpoint-ə uyğun gəlir. framework birincisini seçmir, `AmbiguousMatchException` verir (ambiguous “birmənalı deyil” deməkdir). compiler də bunu görəndə `ASP0022` xəbərdarlığı yazır.',
        en: 'the same method and the same path fit two endpoints. the framework does not pick the first one, it throws an `AmbiguousMatchException` (ambiguous means “it could be either”). when the compiler sees it, it warns you with `ASP0022`.',
      },
    },
    {
      title: { az: '`MapPost` ünvanını brauzerdə açmaq', en: 'opening a `MapPost` address in the browser' },
      wrong: website(program('app.MapPost("/orders", () => "order saved");'), ['GET /orders'], 'GET /orders -> 405 '),
      right: website(program('app.MapPost("/orders", () => "order saved");'), ['POST /orders'], 'POST /orders -> 200 order saved'),
      why: {
        az: 'ünvan sətrinə yazıb Enter basanda brauzer həmişə `GET` göndərir, bu path-da isə yalnız `POST` var: 405. `POST`-u yoxlamaq üçün `curl -X POST http://localhost:5000/orders`, form və ya `fetch` lazımdır (5000 yerinə öz serverinin portunu yaz).',
        en: 'when you type an address and press Enter, the browser always sends a `GET`, but this path only has a `POST`: 405. to try a `POST` you need `curl -X POST http://localhost:5000/orders`, a form or `fetch` (put the port of your own server in place of 5000).',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`CreateBuilder` hazırlayır, `Build` qurur, `Map…` ünvan yazır, `Run` açır', en: '`CreateBuilder` prepares, `Build` makes the app, `Map…` writes an address, `Run` opens' },
      { az: '`app.Run()` axırıncı sətirdir', en: '`app.Run()` is the last line' },
      { az: 'endpoint: method, path və handler', en: 'an endpoint: a method, a path and a handler' },
      { az: '`string` mətn kimi, obyekt JSON kimi gedir, HTML üçün `Results.Content`', en: 'a `string` goes out as text, an object as JSON, and HTML needs `Results.Content`' },
      { az: 'exception bir sorğuya 500 verir, server işləyir', en: 'an exception gives one request a 500, and the server goes on' },
      { az: 'gözləmələr `await` ilə, handler-dən kənar dəyişən isə hamıya ortaqdır', en: 'wait with `await`, and remember that a variable outside the handler is shared' },
      { az: 'minimal API və controller eyni əsas üzərindədir', en: 'minimal APIs and controllers stand on the same base' },
    ],
    example: website(program('app.MapGet("/tea", () => "hot tea");'), ['GET /tea'], 'GET /tea -> 200 hot tea'),
  },
  game: {
    kind: 'pairs',
    task: { az: 'hər sətri gördüyü işlə birləşdir.', en: 'match every line with the job it does.' },
    pairs: [
      [same('`CreateBuilder`'), { az: 'ayarları oxuyub hazırlıq görür', en: 'reads the settings and prepares things' }],
      [same('`Build()`'), { az: 'hazırlıqdan `app` obyektini qurur', en: 'turns the preparation into the `app` object' }],
      [same('`MapGet(…)`'), { az: 'bir ünvana cavab verən funksiyanı yazır', en: 'writes down the function that answers at an address' }],
      [same('`app.Run()`'), { az: 'serveri açıb sorğu gözləyir', en: 'opens the server and waits for requests' }],
      [same('`Results.Content(…)`'), { az: 'cavabın HTML səhifə olduğunu deyir', en: 'says that the answer is an HTML page' }],
      [same('`LogInformation(…)`'), { az: 'serverin terminalına qeyd yazır', en: 'writes a note in the terminal of the server' }],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: overview of ASP.NET Core', url: 'https://learn.microsoft.com/en-us/aspnet/core/overview?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: ASP.NET Core fundamentals', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: WebApplication and WebApplicationBuilder', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis/webapplication?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: responses of minimal APIs', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis/responses?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: minimal APIs and controllers', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/apis?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: best practices, don’t block', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/best-practices?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: file-based apps and #:sdk', url: 'https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps' },
  ],
}
