import type { Lesson, Part, Question } from '../../types'
import { program, serverOn } from '../../aspnet-core-fundamentals/teaHouseServer'
import { same } from '../examples'
import { realTimeHouse } from '../realTimeHouse'
import {
  AskedFourTimes, AskedOnce, BothTalk, Bytes, EverybodyHears, FromTheBookmark, HeardTwice, HeldRequest, LostTheTable, NewsArrives,
  NotASocket, OnceAMinute, OneTable, OthersHear, PlainMenu, QuestionProps, SatDownAgain, TableTalk, WrongName,
} from './pictures'

const website = serverOn(4123)
const house = realTimeHouse(4123)

// ---- part 1 ----

const kettle = 'int asked = 0;\napp.MapGet("/order", () =>\n{\n    asked++;\n    if (asked < 4) { return "not yet"; }\n    return "tea is ready";\n});'
const longPoll = 'var ready = new TaskCompletionSource<string>();\n\napp.MapGet("/order", async () => await ready.Task);\napp.MapPost("/ready", () =>\n    ready.SetResult("tea is ready"));'

const asking: Part = {
  title: { az: 'polling: “bəs indi?”', en: 'polling: “and now?”' },
  paragraphs: [
    {
      az: 'adi HTTP-də söhbəti həmişə qonaq başlayır: sorğu gəlir, server cavab verir, vəssalam. çay beş dəqiqə sonra hazır olsa, server bunu öz-özünə deyə bilmir. səhifə yenilənmədən xəbərin gəlməsinə real vaxtda əlaqə (real-time) deyilir.',
      en: 'in plain HTTP the guest always starts the conversation: a request comes, the server answers, and that is it. if the tea is ready five minutes later, the server can’t say so by itself. news that arrives without reloading the page is called real-time communication.',
    },
    {
      az: 'ən sadə yol polling-dir: səhifə hər 5 saniyədən bir soruşur. istənilən server bunu bacarır. əvəzində cavabların çoxu “hələ yox” olur, xəbər isə 5 saniyəyə qədər gecikə bilər. tez-tez soruşsan, serverin işi artır, seyrək soruşsan, gecikmə.',
      en: 'the simplest way is polling: the page asks every 5 seconds. every server can do that. in return, most answers are “not yet”, and the news can be up to 5 seconds late. ask more often and the server has more work, ask less often and the news comes later.',
    },
    {
      az: 'long polling-də server “hələ yox” demir, sorğunu əlində saxlayıb xəbər olanda cavab verir. qonaq cavabı alan kimi yeni sorğu göndərir.',
      en: 'in long polling the server does not say “not yet”. it holds on to the request and answers when there is news. as soon as the guest has the answer, the next request goes out.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud çay sifariş edib. hazır olduğunu necə bilsin?', en: 'noxud has ordered tea. how does he find out that it is ready?' },
  choices: [
    {
      label: { az: 'bir dəfə soruşur', en: 'asks once' },
      mood: 'crying',
      says: { az: 'yox dedilər. bir saatdır oturmuşam.', en: 'they said no. i’ve been sitting here for an hour.' },
      example: website(program(kettle), ['GET /order'], 'GET /order -> 200 not yet', { shown: kettle }),
      meaning: {
        az: 'cavab gəldi və sorğu bitdi. çay sonra hazır olsa da, serverin noxuda xəbər göndərməyə açıq yolu yoxdur.',
        en: 'the answer came, and the request is over. even when the tea is ready later, the server has no open line to tell noxud.',
      },
      Picture: AskedOnce,
    },
    {
      label: { az: 'dörd dəfə soruşur', en: 'asks four times' },
      mood: 'smug',
      says: { az: 'dördüncüdə təslim oldular! mən qalibəm!', en: 'the fourth time they gave in! i win!' },
      example: website(program(kettle), ['GET /order', 'GET /order', 'GET /order', 'GET /order'], 'GET /order -> 200 not yet\nGET /order -> 200 not yet\nGET /order -> 200 not yet\nGET /order -> 200 tea is ready', { shown: kettle }),
      meaning: {
        az: 'dörd sorğudan üçü boşa getdi. misalda çay dəqiqə ilə yox, dördüncü sualda hazır olur ki, nəticə hər dəfə eyni alınsın.',
        en: 'three of the four requests were for nothing. in this example the tea is ready at the fourth question and not after some minutes, so that the output is the same every time.',
      },
      Picture: AskedFourTimes,
    },
    {
      label: same('long polling'),
      mood: 'sleepy',
      says: { az: 'bir dəfə soruşdum… cavabı gözləyirəm… xrr…', en: 'i asked once… waiting for the answer… zzz…' },
      example: house({
        steps: longPoll,
        guests: 'var answer = Http.GetStringAsync("/order");\nConsole.WriteLine("noxud asks once");\nConsole.WriteLine("answered: " + answer.IsCompleted);\n\nawait Http.PostAsync("/ready", null);\nConsole.WriteLine("answer: " + await answer);',
        shown: longPoll,
      }, 'noxud asks once\nanswered: False\nanswer: tea is ready'),
      meaning: {
        az: '`TaskCompletionSource` özümüz bitirdiyimiz `Task`-dır: `SetResult` çağırılana qədər handler gözləyir. bir sorğu, bir cavab, “hələ yox” yoxdur. misal bir sifariş üçündür. ikinci `/ready` sorğusu xəta verər. əsl proqramda gözləmənin həddi də olur, çünki bağlantı əbədi açıq qalmır.',
        en: 'a `TaskCompletionSource` is a `Task` that we finish ourselves: the handler waits until somebody calls `SetResult`. one request, one answer, and no “not yet”. the example is for one order, a second request to `/ready` would fail. a real program also limits the waiting, because a connection does not stay open for ever.',
      },
      Picture: HeldRequest,
    },
  ],
}

// ---- part 2 ----

const news = 'app.MapGet("/kitchen", () =>\n    TypedResults.ServerSentEvents(News(), "kitchen"));\n\nasync IAsyncEnumerable<string> News()\n{\n    yield return "water boils";\n    await Task.Delay(100);\n    yield return "tea is ready";\n}'
const newsWithIds = 'app.MapGet("/kitchen", (HttpRequest request) =>\n{\n    string? id = request.Headers["Last-Event-ID"];\n    int.TryParse(id, out int last);\n    return TypedResults.ServerSentEvents(After(last));\n});\n\nasync IAsyncEnumerable<SseItem<string>> After(int last)\n{\n    string[] news = { "water", "tea", "cake" };\n    for (int i = last; i < news.Length; i++)\n    {\n        yield return new SseItem<string>(news[i])\n            { EventId = (i + 1).ToString() };\n        await Task.Delay(50);\n    }\n}'
const listen = 'Console.WriteLine(await Http.GetStringAsync("/kitchen"));'
const comeBack = 'var request = new HttpRequestMessage(HttpMethod.Get, "/kitchen");\nrequest.Headers.Add("Last-Event-ID", "1");\nvar response = await Http.SendAsync(request);\nConsole.WriteLine(await response.Content.ReadAsStringAsync());'

const oneWay: Part = {
  title: { az: 'server-sent events: server danışır, sən dinləyirsən', en: 'server-sent events: the server talks, you listen' },
  paragraphs: [
    {
      az: 'server-sent events-i (SSE) “cavabları real vaxtda göstərmək (streaming)” dərsində modelin cavabında görmüsən. indi serveri özümüz yazırıq. bu, bitməyən bir cavabdır: bağlantı açıq qalır, server xəbər olduqca yazır. yol birtərəflidir, serverdən qonağa.',
      en: 'you saw server-sent events (SSE) in the lesson “streaming responses in real time”, in the answer of a model. now we write the server ourselves. it is one response that does not end: the connection stays open, and the server writes whenever there is news. the road goes one way, from the server to the guest.',
    },
    {
      az: '.NET 10-dan bəri `TypedResults.ServerSentEvents` bunu hazır edir. ona xəbərləri bir-bir verən method lazımdır: tipi `IAsyncEnumerable<string>`, içində `yield return`. `return` method-u bitirir, `yield return` isə bir xəbər verib davam edir. cavabda hər xəbər `data:` ilə başlayan sətirdir, adı varsa, `event:` sətri də olur, boş sətir isə xəbəri bitirir.',
      en: 'since .NET 10, `TypedResults.ServerSentEvents` does this for you. it needs a method that gives the news one by one: its type is `IAsyncEnumerable<string>`, and inside stands `yield return`. a `return` ends the method, a `yield return` hands over one piece of news and goes on. in the response every piece of news is a line that starts with `data:`, with an `event:` line if it has a name, and an empty line ends it.',
    },
    {
      az: 'brauzerdə `new EventSource("/kitchen")` dinləyir. bağlantı bitəndə və ya kəsiləndə o, özü yenidən qoşulur. xəbərlərə nömrə (`id`) versən, qayıdanda sonuncu nömrəni `Last-Event-ID` header-ində göndərir və server qaldığı yerdən davam edə bilir. nömrəyə baxan kodu isə sən yazırsan.',
      en: 'in the browser `new EventSource("/kitchen")` listens. when the connection ends or breaks, it connects again by itself. if you give the news numbers (`id`), it sends the last number back in the header `Last-Event-ID`, and the server can go on from there. but the code that looks at the number is yours to write.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo mətbəxdən xəbər verir. qonaq nə eşidir?', en: 'samo reports from the kitchen. what does the guest hear?' },
  choices: [
    {
      label: { az: 'iki xəbər', en: 'two pieces of news' },
      mood: 'loving',
      says: { az: 'qaynayıram… hazırdır. soruşma, özüm deyirəm.', en: 'i’m boiling… it’s ready. don’t ask, i’ll tell you.' },
      example: house({ steps: news, guests: listen, shown: news }, 'event: kitchen\ndata: water boils\n\nevent: kitchen\ndata: tea is ready'),
      meaning: {
        az: 'bu, cavabın özüdür, olduğu kimi. `event` xəbərin adı, `data` məzmunu, boş sətir isə xəbərin sonudur. bir sorğuya iki xəbər gəldi.',
        en: 'this is the response itself, just as it came. `event` is the name of the news, `data` is what it says, and an empty line ends it. one request brought two pieces of news.',
      },
      Picture: NewsArrives,
    },
    {
      label: { az: 'qaldığı yerdən', en: 'from where it stopped' },
      mood: 'smug',
      says: { az: 'suyu eşitmisən. onda çaydan başlayıram.', en: 'you heard about the water. on to the tea.' },
      example: house({ steps: newsWithIds, guests: comeBack, usings: 'using System.Net.ServerSentEvents;\n', shown: newsWithIds }, 'data: tea\nid: 2\n\ndata: cake\nid: 3'),
      meaning: {
        az: 'qonaq “sonuncu 1-i eşitmişəm” deyə qayıtdı, server 2-dən davam etdi. `SseItem` xəbərlə nömrəsini birlikdə daşıyır. header-i burada brauzer yox, misalın qonağı özü yazıb (“bütün fayl”-da).',
        en: 'the guest came back saying “the last one i heard was 1”, and the server went on from 2. `SseItem` carries the news together with its number. here the header was written by the guest of this example and not by a browser (in “the whole file”).',
      },
      Picture: FromTheBookmark,
    },
    {
      label: { az: 'brauzerdə `EventSource`', en: '`EventSource` in the browser' },
      mood: 'shocked',
      says: { az: 'bitirdim axı! niyə yenə gəldin?!', en: 'but i was done! why are you back?!' },
      example: { language: 'javascript', code: "const kitchen = new EventSource('/kitchen')\n\nkitchen.addEventListener('kitchen', (event) => {\n  const line = document.createElement('li')\n  line.textContent = event.data\n  document.querySelector('ul').append(line)\n})" },
      meaning: {
        az: 'bu kodu “iki xəbər” düyməsindəki serverlə Chrome-da əllə yoxladıq, ona görə nəticə ayrıca yazılmayıb. iki xəbər gəldi, cavab bitdi, bir az sonra brauzer yenidən qoşuldu və eyni iki xəbər təkrar gəldi. dayandırmaq üçün `kitchen.close()` yaz, təkrar gəlməsin deyə xəbərlərə nömrə ver.',
        en: 'we tried this code by hand in Chrome with the server of the button “two pieces of news”, so there is no output under it. two pieces of news came, the response ended, and a little later the browser connected again and got the same two once more. to stop it, write `kitchen.close()`, and number the news so that they don’t come twice.',
      },
      Picture: HeardTwice,
    },
  ],
}

// ---- part 3 ----

const chat = 'app.UseWebSockets();\n\napp.Map("/chat", async (HttpContext context) =>\n{\n    if (!context.WebSockets.IsWebSocketRequest)\n    {\n        context.Response.StatusCode = 400;\n        return;\n    }\n    using var socket =\n        await context.WebSockets.AcceptWebSocketAsync();\n    await SendAsync(socket, "welcome");\n    string text = await ReadAsync(socket);\n    await SendAsync(socket, "you said: " + text);\n});'
const socketHelpers = 'async Task SendAsync(WebSocket socket, string text)\n{\n    byte[] bytes = Encoding.UTF8.GetBytes(text);\n    await socket.SendAsync(bytes.AsMemory(),\n        WebSocketMessageType.Text, true, default);\n}\n\nasync Task<string> ReadAsync(WebSocket socket)\n{\n    var bytes = new byte[1024];\n    var got = await socket.ReceiveAsync(\n        bytes.AsMemory(), default);\n    return Encoding.UTF8.GetString(bytes, 0, got.Count);\n}'
const socketTalk = 'using var line = new ClientWebSocket();\nawait line.ConnectAsync(\n    new Uri("ws://localhost:4123/chat"), default);\nConsole.WriteLine("server: " + await ReadAsync(line));\nConsole.WriteLine("lale: two teas");\nawait SendAsync(line, "two teas");\nConsole.WriteLine("server: " + await ReadAsync(line));'
const socketHouse = (guests: string, shown: string, prints: string) =>
  house({ steps: chat, extraSteps: '\n\n' + socketHelpers, guests, usings: 'using System.Net.WebSockets;\nusing System.Text;\n', shown }, prints)

const bothWays: Part = {
  title: { az: 'WebSocket: ikisi də danışır', en: 'WebSocket: both sides talk' },
  paragraphs: [
    {
      az: 'söhbətdə, oyunda, birgə yazılan sənəddə hər iki tərəf istədiyi an danışmalıdır. WebSocket bunun üçündür: bir bağlantı açılır və açıq qalır, onunla həm server, həm qonaq nə vaxt istəsə, mesaj göndərir.',
      en: 'in a chat, a game or a shared document both sides have to speak whenever they like. that is what WebSocket is for: one connection is opened and stays open, and both the server and the guest send messages over it at any time.',
    },
    {
      az: 'o, adi HTTP sorğusu kimi başlayır: qonaq “WebSocket-ə keçək” deyir, server 101 kodu ilə razılaşır, bundan sonra bağlantı daha adi sorğu-cavab deyil. ünvan `ws://` ilə, şifrəli bağlantıda `wss://` ilə yazılır. internetdə `wss` işlət. CORS WebSocket-i qorumur: hansı saytların qoşula biləcəyini `AllowedOrigins` ilə özün yazırsan.',
      en: 'it starts like an ordinary HTTP request: the guest says “let’s switch to WebSocket”, the server agrees with the code 101, and from then on it is no longer request and response. the address starts with `ws://`, or with `wss://` when the connection is encrypted. use `wss` on the internet. CORS does not protect a WebSocket: you list the sites that may connect yourself, with `AllowedOrigins`.',
    },
    {
      az: 'WebSocket yalnız boruyu verir. mesajın adı, kimə getdiyi, kəsiləndə yenidən qoşulmaq: hamısını özün yazırsan. ona görə Microsoft çox proqram üçün hazır kitabxananı, SignalR-ı məsləhət görür. o, növbəti hissədədir.',
      en: 'WebSocket only gives you the pipe. the names of messages, who gets them, connecting again after a break: you write all of that yourself. so for most apps Microsoft recommends a library that has it ready, SignalR. it comes in the next part.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə `/chat` ünvanına gəlir. nə baş verir?', en: 'lalə comes to the address `/chat`. what happens?' },
  choices: [
    {
      label: { az: 'söhbət', en: 'a conversation' },
      mood: 'happy',
      says: { az: 'mən ağzımı açmamış “xoş gəldin” dedi!', en: 'it said “welcome” before i opened my mouth!' },
      example: socketHouse(socketTalk, chat, 'server: welcome\nlale: two teas\nserver: you said: two teas'),
      meaning: {
        az: 'birinci sözü server dedi, adi HTTP-də bu olmur. mesajların hamısı bir bağlantı ilə getdi. `SendAsync(socket, …)` və `ReadAsync` bizim köməkçilərimizdir, içlərinə “byte-ların içinə bax” düyməsi ilə baxa bilərsən.',
        en: 'the server spoke first, and that can’t happen in plain HTTP. all the messages went over one connection. `SendAsync(socket, …)` and `ReadAsync` are helpers of our own, you can look inside with the button about bytes.',
      },
      Picture: BothTalk,
    },
    {
      label: { az: 'adi `GET`', en: 'a plain `GET`' },
      mood: 'shocked',
      says: { az: 'telefon xəttinə məktub atmışam!', en: 'i posted a letter into a phone line!' },
      example: socketHouse('var response = await Http.GetAsync("/chat");\nConsole.WriteLine((int)response.StatusCode);', chat, '400'),
      meaning: {
        az: 'bu sorğu WebSocket-ə keçməyi istəmədi. `IsWebSocketRequest` `false` oldu və handler 400, yəni “sorğu səhvdir” yazdı. `UseWebSockets()` sətrini unutsan, əsl WebSocket sorğusunda da belə olar.',
        en: 'this request did not ask to switch to WebSocket. `IsWebSocketRequest` was `false`, and the handler wrote 400, “bad request”. if you forget the line `UseWebSockets()`, the same happens to a real WebSocket request.',
      },
      Picture: NotASocket,
    },
    {
      label: { az: 'byte-ların içinə bax', en: 'look at the bytes' },
      mood: 'crying',
      says: { az: 'iki çay istədim, ədəd saydırırlar!', en: 'i ordered two teas, and now i’m counting numbers!' },
      example: socketHouse(socketTalk, socketHelpers, 'server: welcome\nlale: two teas\nserver: you said: two teas'),
      meaning: {
        az: 'WebSocket mətni byte-larla daşıyır, çevirməyi biz yazırıq. `true` “mesaj bitdi”, `default` isə burada “dayandırma düyməsi yoxdur” deməkdir. `ReadAsync` sadələşdirilib: 1024 byte-dan uzun mesaj hissə-hissə gələr və bu kod yalnız əvvəlini oxuyar.',
        en: 'WebSocket carries text as bytes, and we write the translation. `true` means “the message ends here”, and `default` means “no stop button” here. `ReadAsync` is simplified: a message longer than 1024 bytes comes in pieces, and this code would only read the beginning.',
      },
      Picture: Bytes,
    },
  ],
}

// ---- part 4 ----

const hubLists = 'builder.Services.AddSignalR();\n'
const mapHub = 'app.MapHub<TeaHub>("/tea");'
const ringHub = (who: string, name = 'Ready') => `class TeaHub : Hub\n{\n    public async Task Ring(string drink) =>\n        await Clients.${who}.SendAsync("${name}", drink);\n}`
const twoListeners = 'var lale = new Guest("lale");\nvar kamran = new Guest("kamran");\nawait lale.Line.StartAsync();\nawait kamran.Line.StartAsync();\n\nConsole.WriteLine("lale rings: tea");\nawait lale.Line.InvokeAsync("Ring", "tea");\nawait Guest.Everybody(Http, lale, kamran);'
const ringing = (hub: string, prints: string) =>
  house({ signalR: true, services: hubLists, steps: mapHub, classes: hub, guests: twoListeners, shown: hub }, prints)

const hubs: Part = {
  title: { az: 'SignalR: ortada duran hub', en: 'SignalR: the hub in the middle' },
  paragraphs: [
    {
      az: 'SignalR ASP.NET Core-un real vaxt kitabxanasıdır. WebSocket mümkündürsə, onu seçir, deyilsə, SSE-yə, o da olmasa, long polling-ə keçir. sən byte ilə yox, method adları ilə işləyirsən. server tərəf .NET-lə birlikdə gəlir: `AddSignalR()` və `MapHub<TeaHub>("/tea")` yazırsan.',
      en: 'SignalR is the real-time library of ASP.NET Core. it picks WebSocket when that is possible, otherwise SSE, and otherwise long polling. you work with names of methods and not with bytes. the server side comes with .NET: you write `AddSignalR()` and `MapHub<TeaHub>("/tea")`.',
    },
    {
      az: 'hub `Hub`-dan miras alan class-dır. onun `public` method-larını qonaq çağırır: `line.invoke("Ring", "tea")`. server də qonağa eyni cür müraciət edir: `Clients.All.SendAsync("Ready", drink)`. qonaq bu ada əvvəlcədən qulaq asır: `line.on("Ready", …)`.',
      en: 'a hub is a class that inherits from `Hub`. guests call its `public` methods: `line.invoke("Ring", "tea")`. the server speaks to the guests in the same way: `Clients.All.SendAsync("Ready", drink)`. a guest listens for that name in advance: `line.on("Ready", …)`.',
    },
    {
      az: '`Clients.All` hamıya, `Clients.Others` çağırandan başqa hamıya, `Clients.Caller` yalnız çağırana göndərir. ad iki tərəfdə hərfi-hərfinə eyni olmalıdır: compiler `"Ready"` mətninin düz yazıldığını yoxlamır.',
      en: '`Clients.All` sends to everybody, `Clients.Others` to everybody except the caller, `Clients.Caller` only to the caller. the name has to be spelled the same on both sides: the compiler does not check the text `"Ready"`.',
    },
    {
      az: 'hub-ın method-larını standart olaraq hər kəs çağıra bilər. giriş tələb edirsənsə, hub-a `[Authorize]` yaz.',
      en: 'by default anybody can call the methods of a hub. if you want a login first, put `[Authorize]` on the hub.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'lalə zəngi çalır, kamran da xətdədir. nərgiz kimə ötürsün?', en: 'lalə rings, and kamran is on the line too. who does nərgiz pass it on to?' },
  choices: [
    {
      label: same('`Clients.All`'),
      mood: 'happy',
      says: { az: 'hamı eşitsin: çay hazırdır!', en: 'hear this, everybody: tea is ready!' },
      example: ringing(ringHub('All'), 'lale rings: tea\nlale heard: tea\nkamran heard: tea'),
      meaning: {
        az: 'kamran heç nə soruşmamışdı, xəbər ona özü gəldi. qonaqlar C#-da yazılıb və “bütün fayl”-dadır: `Guest` hər `Ready` xəbərini siyahısına yazır.',
        en: 'kamran did not ask for anything, the news came to him by itself. the guests are written in C# and are in “the whole file”: a `Guest` writes down every `Ready` that arrives.',
      },
      Picture: EverybodyHears,
    },
    {
      label: same('`Clients.Others`'),
      mood: 'smug',
      says: { az: 'zəngi çalan onsuz da bilir.', en: 'whoever rings the bell knows already.' },
      example: ringing(ringHub('Others'), 'lale rings: tea\nlale heard: nothing\nkamran heard: tea'),
      meaning: {
        az: 'çağıranın öz ekranını onsuz da dəyişmisənsə, bu, yerinə düşür: məsələn, “lalə yazır…” xəbəri lalənin özünə lazım deyil.',
        en: 'this fits when the caller’s own screen has changed already: lalə does not need the news “lalə is typing…” herself.',
      },
      Picture: OthersHear,
    },
    {
      label: { az: 'adda bir hərf əskikdir', en: 'a letter is missing' },
      mood: 'furious',
      says: { az: '`Redy`? belə söz yoxdur! kim yazıb bunu?!', en: '`Redy`? there is no such word! who wrote this?!' },
      example: ringing(ringHub('All', 'Redy'), 'lale rings: tea\nlale heard: nothing\nkamran heard: nothing'),
      meaning: {
        az: 'server `Redy` göndərdi, qonaqlar isə `Ready` gözləyir. server tərəfdə nə xəta var, nə exception. bunun qarşısını `Hub<ITeaGuest>` alır: göndərilən adlar interface-in method-ları olur və onları compiler yoxlayır.',
        en: 'the server sent `Redy`, and the guests wait for `Ready`. on the server there is no error and no exception. `Hub<ITeaGuest>` prevents this: the names you send become methods of an interface, and the compiler checks them.',
      },
      Picture: WrongName,
    },
  ],
}

// ---- part 5 ----

const tableHub = 'class TeaHub : Hub\n{\n    public async Task Sit(string table) =>\n        await Groups.AddToGroupAsync(\n            Context.ConnectionId, table);\n\n    public async Task Ring(string table, string drink) =>\n        await Clients.Group(table)\n            .SendAsync("Ready", drink);\n}'
const tables = 'var noxud = new Guest("noxud");\nvar samo = new Guest("samo");\nvar kamran = new Guest("kamran");\nawait noxud.Line.StartAsync();\nawait samo.Line.StartAsync();\nawait kamran.Line.StartAsync();\n\nawait noxud.Line.InvokeAsync("Sit", "table 4");\nawait samo.Line.InvokeAsync("Sit", "table 4");\nawait kamran.Line.InvokeAsync("Sit", "table 1");\nawait samo.Line.InvokeAsync("Ring", "table 4", "tea");\nawait Guest.Everybody(Http, noxud, samo, kamran);'
const broken = (sitAgain: string) => `var noxud = new Guest("noxud");\nvar samo = new Guest("samo");\nvar back = new TaskCompletionSource();\n${sitAgain}noxud.Line.Reconnected += id =>\n{\n    back.SetResult();\n    return Task.CompletedTask;\n};\nawait noxud.Line.StartAsync();\nawait samo.Line.StartAsync();\nawait noxud.Line.InvokeAsync("Sit", "table 4");\nstring? oldId = noxud.Line.ConnectionId;\n\n// The network breaks, and the guest connects again by itself.\nawait Http.PostAsync("/cut", null);\nawait back.Task.WaitAsync(TimeSpan.FromSeconds(30));\nConsole.WriteLine("same id: "\n    + (noxud.Line.ConnectionId == oldId));\n\nawait Http.PostAsync("/ring", null);\nawait Guest.Everybody(Http, noxud);`
const ringRoute = '\n\n// For this page: somebody rings for table 4.\napp.MapPost("/ring", async (IHubContext<TeaHub> hub) =>\n    await hub.Clients.Group("table 4")\n        .SendAsync("Ready", "tea"));'
const sitAgain = 'void SitAgain(HubConnection line)\n{\n    line.Reconnected += async id =>\n    {\n        await line.InvokeAsync("Sit", "table 4");\n    };\n}'

const groups: Part = {
  title: { az: 'group: yalnız 4-cü masa eşitsin', en: 'groups: only table 4 should hear' },
  paragraphs: [
    {
      az: 'group adı olan bağlantılar dəstəsidir. hub `Groups.AddToGroupAsync(Context.ConnectionId, "table 4")` ilə çağıranı ora əlavə edir, `Clients.Group("table 4")` isə yalnız onlara göndərir. `Context.ConnectionId` bu bağlantının nömrəsidir, adamın yox: telefon və noutbuk iki bağlantıdır.',
      en: 'a group is a set of connections with a name. the hub adds the caller with `Groups.AddToGroupAsync(Context.ConnectionId, "table 4")`, and `Clients.Group("table 4")` only sends to those. `Context.ConnectionId` is the number of this connection and not of the person: a phone and a laptop are two connections.',
    },
    {
      az: 'internet kəsilir, bu adi işdir. `withAutomaticReconnect()` yazmısansa, qonaq özü yenidən qoşulur: standart olaraq dərhal, sonra 2, 10 və 30 saniyə gözləyib. dördü də alınmasa, əl çəkir. bu sətir olmasa, heç cəhd etmir.',
      en: 'networks break, that is normal. with `withAutomaticReconnect()` the guest connects again by itself: by default at once, then after waiting 2, 10 and 30 seconds. if all four fail, it gives up. without this line it does not even try.',
    },
    {
      az: 'server üçün isə qayıdan qonaq təzə qonaqdır: nömrəsi yenidir, group-u yoxdur. ona görə qayıdanda iki iş görürsən: group-a yenidən qoşulursan və arada nə dəyişdiyini adi sorğu ilə soruşursan, çünki kəsilən vaxt göndərilən xəbərlər adətən itir.',
      en: 'but for the server a guest who comes back is a new one: the number is new, and the group is gone. so after coming back you do two things: join the group again, and ask with an ordinary request what has changed, because news that was sent during the break is usually lost.',
    },
    {
      az: 'group təhlükəsizlik deyil. bizim `Sit` istənilən masanı qəbul edir. `Ring` də yoxlamır: 1-ci masadakı qonaq 4-cü masaya zəng çala bilir. masa gizlidirsə, hər iki method əvvəl adamın icazəsini yoxlamalıdır.',
      en: 'a group is not security. our `Sit` accepts any table. `Ring` does not check either: a guest at table 1 can ring for table 4. if a table is private, both methods have to check first what this person may do.',
    },
  ],
  who: 'kamran',
  tryIt: { az: '4-cü masaya zəng çalınır. kamran kimin eşitdiyini yazır.', en: 'the bell rings for table 4. kamran writes down who hears it.' },
  choices: [
    {
      label: { az: 'iki masa', en: 'two tables' },
      mood: 'crying',
      says: { az: 'mən 1-ci masadayam. mənə heç nə demirlər.', en: 'i’m at table 1. nobody tells me anything.' },
      example: house({ signalR: true, services: hubLists, steps: mapHub, classes: tableHub, guests: tables, shown: tableHub }, 'noxud heard: tea\nsamo heard: tea\nkamran heard: nothing'),
      meaning: {
        az: 'noxud və samo `Sit("table 4")` çağırıb, kamran isə `Sit("table 1")`. bir hub, amma xəbər yalnız bir group-a getdi.',
        en: 'noxud and samo called `Sit("table 4")`, and kamran called `Sit("table 1")`. it is one hub, but the news only went to one group.',
      },
      Picture: OneTable,
    },
    {
      label: { az: 'bağlantı kəsildi', en: 'the line broke' },
      mood: 'shocked',
      says: { az: 'noxud qayıdıb, amma masada yoxdur. sirr!', en: 'noxud is back, but not at the table. a mystery!' },
      example: house({ signalR: true, services: hubLists, steps: mapHub, extraSteps: ringRoute, classes: tableHub, guests: broken(''), shown: tableHub }, 'same id: False\nnoxud heard: nothing'),
      meaning: {
        az: 'serverdə bağlantını özümüz qəfil kəsdik, noxudun proqramı özü yenidən qoşuldu. nömrə dəyişdi, 4-cü masa isə köhnə nömrədə qaldı. noxud xətdədir, amma heç nə eşitmir, xəta da görmür.',
        en: 'we cut the line on the server without a warning, and noxud’s program connected again by itself. the number is new, and table 4 stayed with the old one. noxud is on the line but hears nothing, and sees no error.',
      },
      Picture: LostTheTable,
    },
    {
      label: { az: 'qayıdıb yenidən oturur', en: 'comes back and sits down again' },
      mood: 'smug',
      says: { az: 'qayıtdı, oturdu, eşitdi. iş bağlandı.', en: 'came back, sat down, heard it. case closed.' },
      example: house({ signalR: true, services: hubLists, steps: mapHub, extraSteps: ringRoute, classes: tableHub, guestMethods: sitAgain, guests: broken('SitAgain(noxud.Line);\n'), shown: sitAgain }, 'same id: False\nnoxud heard: tea'),
      meaning: {
        az: 'bu, C#-da yazılmış qonağın kodudur: `Reconnected` hər qayıdışdan sonra işləyir. brauzerdə onun adı `onreconnected`-dir. hub isə əvvəlkidir, “bütün fayl”-da.',
        en: 'this is code of the guest, written in C#: `Reconnected` runs after every comeback. in the browser its name is `onreconnected`. the hub is the same as before, in “the whole file”.',
      },
      Picture: SatDownAgain,
    },
  ],
}

// ---- part 6 ----

const choosing: Part = {
  title: { az: 'hansı nə vaxt?', en: 'which one when?' },
  paragraphs: [
    {
      az: 'əvvəl soruş: xəbər doğrudan bu saniyə lazımdır? menyu üçün adi sorğu bəsdir. bir neçə saniyə və ya dəqiqə gecikmə ziyan vermirsə, polling ən sadə yoldur. yalnız server danışırsa (lövhə, sifarişin vəziyyəti, modelin cavabı), SSE. hər iki tərəf danışırsa və ya group-lar lazımdırsa (söhbət, birgə yazı), SignalR.',
      en: 'first ask: is the news really needed this very second? for a menu an ordinary request is enough. if a delay of some seconds or minutes hurts nobody, polling is the simplest way. if only the server talks (a board, the state of an order, the answer of a model), take SSE. if both sides talk, or you need groups (a chat, writing together), take SignalR.',
    },
    {
      az: 'açıq bağlantı pulsuz deyil: hər biri serverdə yer tutur, qonaq susanda da. SSE HTTP/2 olmadan işləyəndə brauzer bir sayta cəmi 6 belə bağlantı açır, bütün tab-larla birlikdə.',
      en: 'an open connection is not free: each one takes up room on the server, even when nobody speaks. and when SSE runs without HTTP/2, a browser only opens 6 such connections to one site, all tabs together.',
    },
    {
      az: 'SignalR bir neçə serverdə işləyəndə hər server yalnız öz qonaqlarını tanıyır, “caching” dərsindəki iki yaddaş kimi. xəbər hamıya çatsın deyə serverlərin arasına ortaq vasitəçi qoyulur, məsələn Redis. ona backplane deyilir.',
      en: 'when SignalR runs on several servers, each server only knows its own guests, like the two memories in the lesson “caching”. so that news reaches everybody, a shared go-between is put between the servers, for example Redis. it is called a backplane.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma hər işə bir söz deyir. hansına baxaq?', en: 'dolma has one word for every job. which one shall we see?' },
  choices: [
    {
      label: { az: 'havanın temperaturu', en: 'the temperature outside' },
      mood: 'sleepy',
      says: { az: 'soruş.', en: 'ask.' },
      example: { language: 'javascript', code: "setInterval(async () => {\n  const response = await fetch('/weather')\n  document.querySelector('p').textContent =\n    await response.text()\n}, 60_000)" },
      meaning: {
        az: 'temperatur bir dəqiqə köhnə olsa, heç kim inciməz: polling. `60_000` elə 60000-dir, yəni bir dəqiqə, alt xətt yalnız oxumaq üçündür. ilk cavab da bir dəqiqədən sonra gəlir, ona görə səhifə açılanda bir dəfə ayrıca soruş. kodu Chrome-da yoxladıq (gözləməmək üçün 1 saniyə ilə).',
        en: 'nobody minds if the temperature is a minute old: polling. `60_000` is the same as 60000, one minute, the underscore only helps the eye. the first answer also comes after a minute, so ask once more when the page opens. we tried the code in Chrome (with 1 second, so as not to wait).',
      },
      Picture: OnceAMinute,
    },
    {
      label: { az: '4-cü masanın söhbəti', en: 'the chat of table 4' },
      mood: 'happy',
      says: { az: 'danışın.', en: 'talk.' },
      example: { language: 'javascript', code: "const line = new signalR.HubConnectionBuilder()\n  .withUrl('/tea')\n  .withAutomaticReconnect()\n  .build()\n\nline.on('Ready', (drink) => {\n  document.querySelector('p').textContent = drink\n})\nline.onreconnected(() => line.invoke('Sit', 'table 4'))\n\nawait line.start()\nawait line.invoke('Sit', 'table 4')" },
      meaning: {
        az: 'hər iki tərəf danışır, xəbər bir masaya gedir: SignalR. brauzer üçün ayrıca package lazımdır: `npm install @microsoft/signalr`. bu kodu beşinci hissənin hub-ı ilə Chrome-da əllə yoxladıq: zəng səhifəyə çatdı.',
        en: 'both sides talk, and the news goes to one table: SignalR. the browser needs a package of its own: `npm install @microsoft/signalr`. we tried this code by hand in Chrome with the hub of part five: the ring reached the page.',
      },
      Picture: TableTalk,
    },
    {
      label: { az: 'menyu', en: 'the menu' },
      mood: 'asleep',
      says: { az: 'heç nə.', en: 'nothing.' },
      example: { language: 'javascript', code: "const response = await fetch('/menu')\ndocument.querySelector('p').textContent =\n  await response.text()" },
      meaning: {
        az: 'menyu ayda bir dəyişir. səhifə açılanda bir sorğu bəsdir, real vaxt burada yalnız əlavə iş olardı. (bunu da Chrome-da yoxladıq.)',
        en: 'the menu changes once a month. one request when the page opens is enough, and real time would only be extra work here. (we tried this one in Chrome too.)',
      },
      Picture: PlainMenu,
    },
  ],
}

// ---- questions ----

const race = '// The guest prints only the lines that start with "data".\napp.MapGet("/race", () =>\n    TypedResults.ServerSentEvents(Laps(), "lap"));\n\nasync IAsyncEnumerable<int> Laps()\n{\n    yield return 7;\n    await Task.Delay(50);\n    yield return 8;\n}'
const quiz: Question[] = [
  {
    kind: 'choice', id: 'poll-late', idea: 'asking',
    question: { az: 'səhifə hər 30 saniyədən bir “məktub var?” soruşur. məktub sualdan bir saniyə sonra gəldi. qonaq onu nə vaxt görəcək?', en: 'a page asks “any mail?” every 30 seconds. a letter arrives one second after a question. when does the guest see it?' },
    options: [
      { az: 'təxminən 29 saniyə sonra', en: 'about 29 seconds later' },
      { az: 'həmin anda, server özü xəbər verəcək', en: 'at once, the server will tell the page' },
      { az: 'yalnız səhifəni özü yeniləyəndə', en: 'only after reloading the page' },
      { az: 'təxminən 1 saniyə sonra', en: 'about 1 second later' },
    ],
    explanation: {
      az: 'polling-də server gözləyir ki, soruşsunlar. növbəti sual 30-cu saniyədədir, yəni hələ 29 saniyə var.',
      en: 'with polling the server waits to be asked. the next question comes at second 30, and that is 29 seconds away.',
    },
  },
  {
    kind: 'choice', id: 'long-poll', idea: 'asking',
    question: { az: 'long polling adi polling-dən nə ilə fərqlənir?', en: 'how is long polling different from plain polling?' },
    options: [
      { az: 'server xəbər olana qədər sorğunu saxlayır', en: 'the server holds the request until there is news' },
      { az: 'səhifə sualları daha tez-tez göndərir', en: 'the page sends its questions more often' },
      { az: 'server sorğusuz da xəbər göndərir', en: 'the server sends news without any request' },
      { az: 'cavab adi polling-dəkindən uzun olur', en: 'the answer is longer than with plain polling' },
    ],
    explanation: {
      az: 'sorğu yenə var, yalnız cavab dərhal “hələ yox” deyil.',
      en: 'there still is a request, but the answer is not an immediate “not yet”.',
    },
  },
  {
    kind: 'output', id: 'sse-raw', idea: 'one-way',
    example: house({
      steps: race,
      guests: 'string all = await Http.GetStringAsync("/race");\nforeach (string line in all.Split(\'\\n\'))\n{\n    if (line.StartsWith("data")) { Console.WriteLine(line); }\n}',
      shown: race,
    }, 'data: 7\ndata: 8'),
    explanation: {
      az: 'hər `yield return` ayrıca xəbərdir, məzmunu `data:`-dan sonra yazılır. xəbərin adı `event: lap` ayrıca sətirdədir, onu qonaq çap etmir.',
      en: 'every `yield return` is one piece of news, and what it says comes after `data:`. the name, `event: lap`, is on a line of its own that this guest does not print.',
    },
  },
  {
    kind: 'choice', id: 'last-id', idea: 'one-way',
    question: { az: 'brauzer 5 nömrəli xəbərdən sonra əlaqəni itirdi və `EventSource` özü qayıtdı. `Last-Event-ID: 5` nə üçündür?', en: 'a browser lost the line after news number 5, and `EventSource` came back by itself. what is `Last-Event-ID: 5` for?' },
    options: [
      { az: 'server 6-cı xəbərdən davam edə bilsin deyə', en: 'so that the server can go on with number 6' },
      { az: 'server 5 dəfə yenidən cəhd etsin deyə', en: 'so that the server tries again 5 times' },
      { az: 'brauzer 5 saniyə gözləsin deyə', en: 'so that the browser waits for 5 seconds' },
      { az: 'yalnız 5 qonaq qoşula bilsin deyə', en: 'so that only 5 guests can connect' },
    ],
    explanation: {
      az: 'bu, eşidilən sonuncu xəbərin nömrəsidir. ona baxıb davam etmək serverdə sənin kodunun işidir.',
      en: 'it is the number of the last news that was heard. looking at it and going on from there is the job of your code on the server.',
    },
  },
  {
    kind: 'choice', id: 'socket-first', idea: 'both-ways',
    question: { az: 'şahmat oyununda hər iki oyunçu istədiyi an gediş göndərir və rəqibin gedişini dərhal görür. SSE niyə tək bəs etmir?', en: 'in a chess game both players send moves at any time and see the other’s move at once. why is SSE alone not enough?' },
    options: [
      { az: 'SSE ilə yalnız server göndərir', en: 'with SSE only the server sends' },
      { az: 'SSE yalnız şəkil daşıyır', en: 'SSE only carries pictures' },
      { az: 'SSE hər xəbər üçün yeni bağlantı açır', en: 'SSE opens a new connection for every piece of news' },
      { az: 'SSE brauzerdə işləmir', en: 'SSE does not work in a browser' },
    ],
    explanation: {
      az: 'gedişi göndərmək üçün başqa yol lazımdır. WebSocket və onun üstündəki SignalR ikitərəflidir.',
      en: 'you need another road to send your moves. WebSocket goes both ways, and so does SignalR on top of it.',
    },
  },
  {
    kind: 'choice', id: 'typing', idea: 'hub',
    question: { az: '“xəzri yazır…” sözünü xəzridən başqa hamı görməlidir. `TeaHub`-da nə yazırsan?', en: 'everybody except xəzri should see “xəzri is typing…”. what do you write in the hub?' },
    options: [
      same('`Clients.Others.SendAsync("Typing", "xezri")`'),
      same('`Clients.All.SendAsync("Typing", "xezri")`'),
      same('`Clients.Caller.SendAsync("Typing", "xezri")`'),
      same('`Clients.Group("xezri").SendAsync("Typing")`'),
    ],
    explanation: {
      az: '`Others` çağırandan başqa hamıdır. `Caller` tam tərsidir: yalnız çağıran.',
      en: '`Others` means everybody except the caller. `Caller` is the very opposite: only the caller.',
    },
  },
  {
    kind: 'choice', id: 'silent-page', idea: 'hub',
    question: { az: 'xəta yoxdur, hub-ın method-u işləyir, səhifədə isə heç nə dəyişmir. səhifə `line.on("NewOrder", …)` yazır. səbəb hansıdır?', en: 'there is no error, and the method of the hub runs, but nothing changes on the page. the page says `line.on("NewOrder", …)`. what is the reason?' },
    example: { language: 'csharp', code: 'public async Task Order(string drink) =>\n    await Clients.All.SendAsync("NewOrders", drink);' },
    options: [
      { az: 'göndərilən ad ilə gözlənilən ad fərqlidir', en: 'the name that is sent is not the one the page waits for' },
      { az: '`Clients.All` çağıranın özünə göndərmir', en: '`Clients.All` does not send to the caller' },
      { az: 'method `Task` qaytardığı üçün gözlənilmir', en: 'nobody waits for the method, because it returns a `Task`' },
      { az: 'hub yalnız rəqəm göndərə bilir', en: 'a hub can only send numbers' },
    ],
    explanation: {
      az: 'server `NewOrders` göndərir, səhifə `NewOrder` gözləyir. bu mətnləri compiler yoxlamır.',
      en: 'the server sends `NewOrders`, and the page waits for `NewOrder`. the compiler does not check these texts.',
    },
  },
  {
    kind: 'choice', id: 'after-tunnel', idea: 'groups',
    question: { az: 'qatar tuneldən çıxdı, telefon SignalR-a özü yenidən qoşuldu. amma “komanda 2” group-unun xəbərləri daha gəlmir. nə çatmır?', en: 'the train left the tunnel, and the phone connected to SignalR again by itself. but no more news comes from the group “team 2”. what is missing?' },
    options: [
      { az: 'qayıdandan sonra group-a yenidən qoşulmaq', en: 'joining the group again after coming back' },
      { az: 'köhnə `ConnectionId`-ni serverə göndərmək', en: 'sending the old `ConnectionId` to the server' },
      { az: 'hub-ın adını dəyişmək', en: 'giving the hub another name' },
      { az: '`withAutomaticReconnect()` yazmaq', en: 'writing `withAutomaticReconnect()`' },
    ],
    explanation: {
      az: 'telefon özü qoşulubsa, `withAutomaticReconnect()` var. server üçün isə bu, yeni bağlantıdır və heç bir group-da deyil.',
      en: 'the phone came back by itself, so `withAutomaticReconnect()` is there already. but for the server this is a new connection, and it is in no group.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-why', idea: 'asking',
    question: { az: 'adi HTTP-də server xəbəri niyə özü göndərə bilmir?', en: 'why can’t a server send news by itself in plain HTTP?' },
    options: [
      { az: 'söhbəti həmişə sorğu ilə qonaq başlayır', en: 'the guest always starts, with a request' },
      { az: 'server qonağın ünvanını heç vaxt bilmir', en: 'the server never knows the address of a guest' },
      { az: 'HTTP yalnız səhifə daşıya bilir', en: 'HTTP can only carry pages' },
    ],
    explanation: { az: 'cavab gedəndən sonra sorğu bitir. ona görə bağlantını açıq saxlayan yollar yaranıb.', en: 'after the answer the request is over. that is why there are ways to keep a connection open.' },
  },
  {
    kind: 'choice', id: 'k-direction', idea: 'both-ways',
    question: { az: 'SSE ilə WebSocket-in əsas fərqi nədir?', en: 'what is the main difference between SSE and WebSocket?' },
    options: [
      { az: 'SSE birtərəflidir, WebSocket ikitərəfli', en: 'SSE goes one way, WebSocket goes both ways' },
      { az: 'SSE şifrəlidir, WebSocket şifrəsiz', en: 'SSE is encrypted, WebSocket is not' },
      { az: 'SSE C#-dadır, WebSocket JavaScript-də', en: 'SSE is for C#, WebSocket is for JavaScript' },
    ],
    explanation: { az: 'ikisi də açıq qalan bağlantıdır, hər ikisi şifrəli ola bilər.', en: 'both keep a connection open, and both can be encrypted.' },
  },
  {
    kind: 'choice', id: 'k-hub', idea: 'hub',
    question: { az: 'SignalR-da hub nədir?', en: 'what is a hub in SignalR?' },
    options: [
      { az: 'method-larını qonaqlar çağıran server class-ı', en: 'a class on the server whose methods the guests call' },
      { az: 'bütün xəbərləri saxlayan database cədvəli', en: 'a database table that keeps the news' },
      { az: 'brauzerdə səhifəni yeniləyən düymə', en: 'a button in the browser that reloads the page' },
    ],
    explanation: { az: 'hub da qonaqlara ad ilə müraciət edir: `Clients.All.SendAsync("Ready", …)`.', en: 'and the hub calls the guests by a name too: `Clients.All.SendAsync("Ready", …)`.' },
  },
  {
    kind: 'choice', id: 'k-missed', idea: 'groups',
    question: { az: 'bağlantı qayıdandan sonra niyə adi sorğu ilə vəziyyəti də soruşursan?', en: 'after a reconnect, why do you also ask for the current state with an ordinary request?' },
    options: [
      { az: 'kəsilən vaxt göndərilən xəbərlər itə bilər', en: 'news that was sent during the break may be lost' },
      { az: 'SignalR adi sorğu olmadan işə düşmür', en: 'SignalR does not start without an ordinary request' },
      { az: 'server köhnə `ConnectionId`-ni gözləyir', en: 'the server is waiting for the old `ConnectionId`' },
    ],
    explanation: { az: 'xətdə olmayan bağlantı xəbəri eşitmir, server də onu adətən saxlamır.', en: 'a connection that is not there hears nothing, and usually the server does not keep the news for it.' },
  },
]

// ---- mistakes ----

const countingHub = 'class TeaHub : Hub\n{\n    private int glasses = 0;\n\n    public async Task Ring(string drink)\n    {\n        glasses++;\n        await Clients.All.SendAsync("Ready", drink + glasses);\n    }\n}'
const countingRight = 'class Till\n{\n    private int glasses = 0;\n    public int Next() => Interlocked.Increment(ref glasses);\n}\nclass TeaHub : Hub\n{\n    private readonly Till till;\n    public TeaHub(Till till) { this.till = till; }\n\n    public async Task Ring(string drink) =>\n        await Clients.All\n            .SendAsync("Ready", drink + till.Next());\n}'
const ringTwice = 'var noxud = new Guest("noxud");\nawait noxud.Line.StartAsync();\nawait noxud.Line.InvokeAsync("Ring", "tea ");\nawait noxud.Line.InvokeAsync("Ring", "tea ");\nawait Guest.Everybody(Http, noxud);'
const plainNews = news.replace('() =>\n    TypedResults.ServerSentEvents(News(), "kitchen"));', '() => News());')
const typeAndText = 'var response = await Http.GetAsync("/kitchen");\nConsole.WriteLine(response.Content.Headers.ContentType);\nConsole.WriteLine(await response.Content.ReadAsStringAsync());'

export const lesson: Lesson = {
  mainIdea: {
    az: 'server xəbəri özü çatdıra bilsin deyə bağlantı açıq saxlanılır. neçə tərəf danışırsa, yolu ona görə seçirsən.',
    en: 'to let a server bring news by itself, you keep a connection open. which kind depends on who has to talk.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'samo', right: 'dolma' },
    Props: QuestionProps,
    shots: [
      { seconds: 1.5, speaker: 'noxud', text: { az: 'çay hazırdır?', en: 'is the tea ready?' }, moods: { noxud: 'happy', dolma: 'asleep' } },
      { seconds: 1.2, speaker: 'samo', text: { az: 'yox.', en: 'no.' }, moods: { noxud: 'happy', dolma: 'asleep' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'bəs indi? bəs indi? bəs indi?', en: 'and now? and now? and now?' }, moods: { noxud: 'smug', samo: 'shocked', dolma: 'asleep' } },
      { seconds: 2.2, speaker: 'samo', text: { az: 'suallarına cavab verirəm, su soyuyur!', en: 'i keep answering, and the water gets cold!' }, moods: { samo: 'furious', noxud: 'smug', dolma: 'sleepy' } },
      { seconds: 1.4, speaker: 'dolma', text: { az: 'zəng.', en: 'bell.' }, moods: { dolma: 'sleepy', samo: 'loving', noxud: 'shocked' } },
      { seconds: 2.2, speaker: 'noxud', text: { az: 'dahiyanə! zəng nə vaxt çalacaq? bəs indi?', en: 'genius! when will it ring? and now?' }, moods: { noxud: 'happy', samo: 'crying', dolma: 'asleep' } },
    ],
  },
  parts: [asking, oneWay, bothWays, hubs, groups, choosing],
  mistakes: [
    {
      title: { az: 'məlumatı hub-ın field-ində saxlamaq', en: 'keeping data in a field of the hub' },
      wrong: house({ signalR: true, services: hubLists, steps: mapHub, classes: countingHub, guests: ringTwice, shown: countingHub }, 'noxud heard: tea 1, tea 1'),
      right: house({ signalR: true, services: 'builder.Services.AddSingleton<Till>();\n' + hubLists, steps: mapHub, classes: countingRight, guests: ringTwice, shown: countingRight }, 'noxud heard: tea 1, tea 2'),
      why: {
        az: 'hər çağırış üçün yeni hub obyekti yaranır, `glasses` də hər dəfə 0-dan başlayır. ortaq say singleton service-də durur, constructor ilə istənilir. `Interlocked.Increment` 1 əlavə edir və iki çağırış eyni ana düşəndə də düz sayır. qalmalı olan məlumatın yeri isə database-dir.',
        en: 'every call gets a new hub object, so `glasses` starts from 0 each time. a shared count lives in a singleton service, and the hub asks for it in the constructor. `Interlocked.Increment` adds 1 and counts right even when two calls come at the same moment. data that has to stay belongs in a database.',
      },
    },
    {
      title: { az: 'xəbərləri birbaşa qaytarmaq', en: 'returning the news directly' },
      wrong: house({ steps: plainNews, guests: typeAndText, shown: plainNews }, 'application/json; charset=utf-8\n["water boils","tea is ready"]'),
      right: house({ steps: news, guests: typeAndText, shown: news }, 'text/event-stream\nevent: kitchen\ndata: water boils\n\nevent: kitchen\ndata: tea is ready'),
      why: {
        az: 'handler `News()`-u özü qaytarsa, ASP.NET Core onu JSON array kimi yazır, `EventSource` isə `text/event-stream` tipli cavab gözləyir. xəbərləri `TypedResults.ServerSentEvents`-in içində qaytar. (birinci sətir cavabın `Content-Type`-ıdır.)',
        en: 'when the handler returns `News()` itself, ASP.NET Core writes it as a JSON array, but `EventSource` expects a response of the type `text/event-stream`. return the news inside `TypedResults.ServerSentEvents`. (the first line is the `Content-Type` of the response.)',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'adi HTTP-də söhbəti qonaq başlayır, server özü xəbər verə bilmir', en: 'in plain HTTP the guest starts, the server can’t bring news by itself' },
      { az: 'polling: vaxtaşırı soruşmaq. sadədir, amma gecikir', en: 'polling: asking again and again. simple, but late' },
      { az: 'SSE: birtərəfli axın, `EventSource` özü yenidən qoşulur', en: 'SSE: a one-way stream, and `EventSource` connects again by itself' },
      { az: 'WebSocket: açıq qalan ikitərəfli bağlantı', en: 'WebSocket: an open connection that goes both ways' },
      { az: 'SignalR: hub, method adları, `All`, `Others`, `Group`', en: 'SignalR: a hub, names of methods, `All`, `Others`, `Group`' },
      { az: 'yenidən qoşulan bağlantı serverə yenidir: group-a qayıt, vəziyyəti soruş', en: 'a connection that comes back is new to the server: join the group, ask for the state' },
      { az: 'xəbər bu saniyə lazım deyilsə, adi sorğu bəsdir', en: 'if the news can wait, an ordinary request is enough' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: 'hər işə ən sadə uyğun yolu tap.', en: 'find the simplest way that fits each job.' },
    pairs: [
      [{ az: 'ayda bir dəyişən menyu', en: 'a menu that changes once a month' }, { az: 'səhifə açılanda bir `fetch`', en: 'one `fetch` when the page opens' }],
      [{ az: 'temperatur, bir dəqiqə gecikə bilər', en: 'the temperature, a minute late is fine' }, { az: 'dəqiqədə bir polling', en: 'polling once a minute' }],
      [{ az: 'modelin cavabı söz-söz axır', en: 'the answer of a model, word by word' }, same('server-sent events')],
      [{ az: 'otaqları olan söhbət', en: 'a chat with rooms' }, { az: 'SignalR və group-lar', en: 'SignalR and groups' }],
      [{ az: 'xəbər çağırandan başqa hamıya', en: 'news for everybody except the caller' }, same('`Others`')],
      [{ az: 'bağlantı kəsilib qayıtdı', en: 'the connection broke and came back' }, { az: 'group-a yenidən qoşul', en: 'join the group again' }],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: overview of SignalR', url: 'https://learn.microsoft.com/en-us/aspnet/core/signalr/introduction?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: hubs', url: 'https://learn.microsoft.com/en-us/aspnet/core/signalr/hubs?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: users and groups', url: 'https://learn.microsoft.com/en-us/aspnet/core/signalr/groups?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: the JavaScript client and reconnecting', url: 'https://learn.microsoft.com/en-us/aspnet/core/signalr/javascript-client?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: SignalR on several servers', url: 'https://learn.microsoft.com/en-us/aspnet/core/signalr/scale?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: WebSockets in ASP.NET Core', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/websockets?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: TypedResults.ServerSentEvents', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis/responses?view=aspnetcore-10.0' },
    { title: 'MDN: using server-sent events', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events' },
  ],
}
