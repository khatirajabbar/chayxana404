import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import { program } from '../../aspnet-core-fundamentals/teaHouseServer'
import { apiOn } from '../apiHouse'
import { apiFile, ask, inChrome } from '../browserHouse'
import {
  Allowed, CurlReads, DeleteNo, LoginStops, NoCookie, NoCredentials, OrderArrives, OtherHost, OtherPort, PageReads, PreflightNo, PreflightYes,
  SameOrigin, SlashTooMuch, Stranger, TrayProps, WithCookie,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// ---- the API that all examples share ----

const endpoints = `var orders = new List<string>();

app.MapGet("/drinks", () => new[] { "tea", "cocoa" });
app.MapPost("/orders", (Order order) =>
{
    orders.Add(order.Drink);
    return Results.Created("/orders/" + orders.Count, order);
});
app.MapPost("/orders/tea", () =>
{
    orders.Add("tea");
    Console.WriteLine("api> orders: " + orders.Count);
    return "ordered";
});
app.MapDelete("/orders", () =>
{
    orders.Clear();
    return Results.NoContent();
});`
const classes = '\nrecord Order(string Drink);\n'

const corsWith = (rules: string) => `builder.Services.AddCors(options =>
    options.AddPolicy("shop", policy => policy
        ${rules}));`
const shopOnly = '.WithOrigins("http://localhost:4110")'
const json = '\n        .WithHeaders("Content-Type")'
const cookies = '\n        .AllowCredentials()'

const closed = { services: '', endpoints, classes }
const open = (rules: string) => ({ services: corsWith(rules), endpoints: 'app.UseCors("shop");\n\n' + endpoints, classes })

const getDrinks = "await ask('http://localhost:4111/drinks')"
const page = (api: Parameters<typeof inChrome>[0], script: string, prints: string, shown = script) => inChrome(api, script, shown, prints)

// ---- the same API with a login, for parts 2 and 5 ----

const identityUsings = `#:package Microsoft.AspNetCore.Identity.EntityFrameworkCore@10.0.16
#:package Microsoft.EntityFrameworkCore.Sqlite@10.0.16
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
`
const identityServices = `builder.Services.AddDbContext<TeaHouse>(options =>
    options.UseSqlite("Data Source=tea.db"));
builder.Services.AddAuthorization();
builder.Services.AddIdentityApiEndpoints<IdentityUser>()
    .AddEntityFrameworkStores<TeaHouse>();`
const rightOrder = 'app.UseCors("shop");\napp.UseAuthentication();\napp.UseAuthorization();'
const guarded = `app.MapGet("/orders", () => new[] { "tea" })
    .RequireAuthorization();`
const guest = `// Only for these examples: every start begins with an empty
// database and one guest with a made-up password.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<TeaHouse>();
    db.Database.EnsureDeleted();
    db.Database.EnsureCreated();
    var users = scope.ServiceProvider
        .GetRequiredService<UserManager<IdentityUser>>();
    var noxud = new IdentityUser { UserName = "noxud@404.example",
        Email = "noxud@404.example" };
    await users.CreateAsync(noxud, "Chickpea-1");
}`
const teaHouse = `
class TeaHouse : IdentityDbContext<IdentityUser>
{
    public TeaHouse(DbContextOptions<TeaHouse> options)
        : base(options) { }
}
`
const withLogin = (rules: string, order = rightOrder) => ({
  usings: identityUsings,
  services: corsWith(rules) + '\n' + identityServices,
  endpoints: `${order}\n\napp.MapIdentityApi<IdentityUser>();\n${guarded}\n\n${guest}`,
  classes: teaHouse,
})

const run = apiOn(4103)

// ---- curl, in a real terminal: the same API runs in the background ----

const curl = (code: string, prints: string): Example => ({
  language: 'bash',
  setup: `export DOTNET_NOLOGO=1 DOTNET_CLI_TELEMETRY_OPTOUT=1 DOTNET_GENERATE_ASPNET_CERTIFICATE=false
cat > api.cs <<'END'
${apiFile(closed).split('\n').slice(1).join('\n').replace(/ {4}Console\.WriteLine\("api> orders.*\n/, '')}
END
dotnet build api.cs -o out
dotnet out/api.dll > log.txt 2>&1 &
trap "kill $!" EXIT
until command curl -s http://localhost:4111/; do sleep 0.2; done
curl() { command curl -s "$@"; echo; }
`,
  code, prints,
})

// ---- part 1 ----

const origin: Part = {
  title: { az: 'origin: ünvanın üç hissəsi', en: 'the origin: three pieces of an address' },
  paragraphs: [
    {
      az: 'səhifə bir serverdə, API başqa serverdə ola bilər. brauzer burada bir qaydaya baxır: same-origin policy. bir saytın JavaScript-i başqa origin-dən gələn cavabı icazəsiz oxuya bilmir.',
      en: 'a page can live on one server and the API on another. the browser has a rule for this: the same-origin policy. the JavaScript of one site can’t read an answer from another origin without permission.',
    },
    {
      az: 'origin üç hissədir: scheme (`http`), host (`localhost`) və port (`4110`). üçü də eynidirsə, origin eynidir. ünvanın qalanı, yəni `/drinks`, sayılmır. ona görə öz kompüterindəki iki port da iki fərqli origin-dir.',
      en: 'an origin has three pieces: the scheme (`http`), the host (`localhost`) and the port (`4110`). when all three are the same, the origin is the same. the rest of the address, like `/drinks`, does not count. so two ports on your own computer are two different origins.',
    },
    {
      az: 'niyə belədir? brauzerin səninlə bağlı çox şeyi bilir, məsələn, başqa saytların cookie-lərini saxlayır. bu qayda olmasaydı, açdığın yad səhifə sənin adınla başqa saytdan məlumat oxumağa çalışa bilərdi.',
      en: 'why? your browser holds a lot that belongs to you, like the cookies of other sites. without this rule, a strange page that you open could try to read data from another site in your name.',
    },
    {
      az: 'cavab bağlananda `fetch` exception atır, JavaScript isə səbəbi görmür, yalnız `Failed to fetch` alır. əsl səbəb brauzerin konsolunda yazılır, ona görə əvvəl ora bax. (`fetch`, `response.ok` və `try` “Fetch API və AJAX” dərsindədir.)',
      en: 'when an answer is blocked, `fetch` throws, and the JavaScript does not see why, it only gets `Failed to fetch`. the real reason stands in the console of the browser, so look there first. (`fetch`, `response.ok` and `try` are in the lesson “Fetch API and AJAX”.)',
    },
    {
      az: 'bu dərsdə mağazanın səhifəsi 4110, API isə 4111 portundadır. çıxan mətni nümunələri yoxlayan proqram yox, Chrome 159 verdi (29 dekabr 2026): səhifəni proqramla açıb Chrome-un mesajlarını olduğu kimi köçürdük. səndə `Failed to load resource` sətrinin yerində `GET http://… net::ERR_FAILED 200 (OK)` kimi sətir görünə bilər, mənası eynidir. `chrome>` və `api>` sözlərini kimin yazdığı bilinsin deyə önə biz qoyduq. nümunələrdəki `ask` funksiyası `fetch` edib nəticəni konsola yazır, o, “bütün fayl”-dadır.',
      en: 'in this lesson, the page of the shop is on port 4110 and the API on port 4111. the output comes from Chrome 159 (29 December 2026) and not from the program that checks our examples: we opened the page with a script and copied the messages of Chrome exactly. where we have `Failed to load resource`, you may see a line like `GET http://… net::ERR_FAILED 200 (OK)`, which means the same. we put the words `chrome>` and `api>` in front to show who wrote what. the function `ask` in the examples does a `fetch` and writes the result into the console, it is in “the whole file”.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri mağazanın səhifəsindən içməli siyahısı istəyir. haradan?', en: 'xəzri asks for a list of drinks from the page of the shop. where?' },
  choices: [
    {
      label: { az: 'öz serverindən', en: 'from its own server' },
      mood: 'happy',
      says: { az: 'öz evim, öz qapım. icazə nəyə lazım?', en: 'my own house, my own door. who needs permission?' },
      example: page(closed, "await ask('/drinks')", 'chrome> 200 ["cake"]', ask + "\n\nawait ask('/drinks')"),
      meaning: {
        az: 'ünvanda host və port yoxdur, deməli, səhifənin öz origin-idir. CORS burada heç işə qarışmır.',
        en: 'the address has no host and no port, so it is the page’s own origin. CORS has nothing to do here.',
      },
      Picture: SameOrigin,
    },
    {
      label: { az: '4111 portundan', en: 'from port 4111' },
      mood: 'shocked',
      says: { az: 'çay gəldi, amma əlimə vermədilər!', en: 'the tea came, but they won’t hand it over!' },
      example: page(closed, getDrinks, 'api> GET /drinks -> 200\nchrome> Access to fetch at \'http://localhost:4111/drinks\' from origin \'http://localhost:4110\' has been blocked by CORS policy: No \'Access-Control-Allow-Origin\' header is present on the requested resource.\nchrome> Failed to load resource: net::ERR_FAILED\nchrome> Failed to fetch'),
      meaning: {
        az: 'birinci sətrə bax: API sorğunu alıb 200 qaytardı. cavabı saxlayan Chrome-dur, çünki orada `Access-Control-Allow-Origin` header-i yoxdur.',
        en: 'look at the first line: the API got the request and answered with a 200. it was Chrome that held the answer back, because the header `Access-Control-Allow-Origin` is not there.',
      },
      Picture: OtherPort,
    },
    {
      label: { az: '`localhost` yox, `127.0.0.1`', en: '`127.0.0.1` and not `localhost`' },
      mood: 'furious',
      says: { az: 'elə həmin kompüterdir! yalnız adını başqa cür dedim!', en: 'it’s the very same computer! i only used its other name!' },
      example: page(closed, "await ask('http://127.0.0.1:4110/drinks')", 'chrome> Access to fetch at \'http://127.0.0.1:4110/drinks\' from origin \'http://localhost:4110\' has been blocked by CORS policy: No \'Access-Control-Allow-Origin\' header is present on the requested resource.\nchrome> Failed to load resource: net::ERR_FAILED\nchrome> Failed to fetch'),
      meaning: {
        az: 'ikisi də sənin kompüterindir, amma brauzer host-un adını hərfi müqayisə edir. `localhost` və `127.0.0.1` fərqli origin-dir.',
        en: 'both are your own computer, but the browser compares the name of the host letter by letter. `localhost` and `127.0.0.1` are different origins.',
      },
      Picture: OtherHost,
    },
  ],
}

// ---- part 2 ----

const notAGuard: Part = {
  title: { az: 'CORS serveri qorumur', en: 'CORS does not protect the server' },
  paragraphs: [
    {
      az: 'CORS brauzerə verilən icazədir: “bu saytın səhifəsi mənim cavabımı oxuya bilər”. Microsoft-un sənədi açıq yazır: CORS təhlükəsizlik funksiyası deyil, o, same-origin policy-ni yumşaldır.',
      en: 'CORS is a permission for the browser: “the page of this site may read my answer”. Microsoft’s documentation says it openly: CORS is not a security feature, it relaxes the same-origin policy.',
    },
    {
      az: 'qaydanı brauzer yerinə yetirir. `curl`, telefon tətbiqi və ya C# proqramı brauzer deyil, onlar CORS-a baxmır. API-ni kimin oxuya biləcəyini server özü yoxlamalıdır: `[Authorize]` və “ASP.NET Core Identity ilə authentication və authorization” dərsindəki qaydalar bunun üçündür.',
      en: 'it is the browser that carries out the rule. `curl`, a phone app or a C# program is not a browser, and they don’t care about CORS. who may read the API has to be checked by the server itself: that is what `[Authorize]` and the rules from the lesson “authentication & authorization with ASP.NET Core Identity” are for.',
    },
    {
      az: 'bir şey də var: bağlanan cavabdır, sorğunun özü yox. sadə `GET` və bəzi sadə `POST` sorğuları serverə çatır və işini görür, yalnız nəticəsi səhifəyə verilmir.',
      en: 'one more thing: it is the answer that gets blocked, not the request. a simple `GET` and some simple `POST` requests do reach the server and do their work, only the result is not given to the page.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran CORS-u qapıçı sayır. gəlin yoxlayaq.', en: 'kamran takes CORS for a guard. let’s test that.' },
  choices: [
    {
      label: same('`curl`'),
      mood: 'shocked',
      says: { az: 'bu, yanımdan keçib getdi! salam da vermədi!', en: 'that one walked right past me! not even a hello!' },
      example: curl('curl http://localhost:4111/drinks\ncurl -X POST http://localhost:4111/orders/tea', '["tea","cocoa"]\nordered'),
      meaning: {
        az: 'API əvvəlki ilə eynidir, CORS icazəsi də yoxdur. `curl` cavabı oxudu, sifariş də verdi: onu saxlayan brauzer yoxdur. (`-X POST` method-u seçir. bunu brauzer yox, terminal göstərdi.)',
        en: 'the API is the same as before, with no CORS permission. `curl` read the answer and even placed an order: there is no browser to stop it. (`-X POST` picks the method. this output comes from a terminal, not from a browser.)',
      },
      Picture: CurlReads,
    },
    {
      label: { az: 'səhifədən sadə `POST`', en: 'a simple `POST` from the page' },
      mood: 'furious',
      says: { az: 'cavabı tutdum! …sifariş isə çoxdan mətbəxdədir.', en: 'i caught the answer! …but the order is already in the kitchen.' },
      example: page(closed, "await ask('http://localhost:4111/orders/tea',\n  { method: 'POST' })", 'api> orders: 1\napi> POST /orders/tea -> 200\nchrome> Access to fetch at \'http://localhost:4111/orders/tea\' from origin \'http://localhost:4110\' has been blocked by CORS policy: No \'Access-Control-Allow-Origin\' header is present on the requested resource.\nchrome> Failed to load resource: net::ERR_FAILED\nchrome> Failed to fetch'),
      meaning: {
        az: '`orders: 1`: sifariş yarandı. səhifə yalnız cavabı oxuya bilmədi. deməli, “CORS bağlayıb” o demək deyil ki, heç nə baş verməyib.',
        en: '`orders: 1`: the order was made. the page only could not read the answer. so “CORS blocked it” does not mean that nothing happened.',
      },
      Picture: OrderArrives,
    },
    {
      label: { az: '`curl`, giriş tələb olunur', en: '`curl`, and a login is needed' },
      mood: 'smug',
      says: { az: 'bax, əsl qapıçı budur. məndən öyrənib.', en: 'now that is a real guard. learned it from me.' },
      example: run(program(`${guarded}\n\n${guest}`, identityServices + '\n'), ['GET /orders'], 'GET /orders\n-> 401', { usings: identityUsings, classes: teaHouse, shown: guarded }),
      meaning: {
        az: 'bu dəfə `/orders`-də `RequireAuthorization()` var. qərarı server verdi, ona görə brauzer olmasa da işləyir. (bu sorğunu `curl` yox, C# proqramı göndərdi, o da brauzer deyil.)',
        en: 'this time, `/orders` has a `RequireAuthorization()`. the server made the decision, so it works without a browser too. (this request was sent by a C# program and not by `curl`, but that is no browser either.)',
      },
      Picture: LoginStops,
    },
  ],
}

// ---- part 3 ----

const allowDrinks = `app.UseCors("shop");\n\napp.MapGet("/drinks", () => new[] { "tea", "cocoa" });`
// The answer of the API with its CORS header, for a request that says where it comes from.
const asked = (rules: string, from: string, prints: string) =>
  run(program(allowDrinks, corsWith(rules) + '\n'), ['GET /drinks\nOrigin: ' + from], prints, {
    shown: corsWith(rules), headers: ['Access-Control-Allow-Origin', 'Access-Control-Allow-Credentials'],
  })

const permission: Part = {
  title: { az: 'icazəni API verir, adını yazaraq', en: 'the API gives the permission, by name' },
  paragraphs: [
    {
      az: 'icazə bir cavab header-idir. brauzer sorğuya səhifənin origin-ini yazır: `Origin: http://localhost:4110`. API razıdırsa, cavaba `Access-Control-Allow-Origin` əlavə edir. ikisi uyğundursa, səhifə cavabı oxuyur. deməli, düzəliş səhifədə yox, API-də edilir.',
      en: 'the permission is a header of the answer. the browser writes the origin of the page into the request: `Origin: http://localhost:4110`. if the API agrees, it adds an `Access-Control-Allow-Origin` to the answer. when the two match, the page can read it. so the repair belongs in the API, not in the page.',
    },
    {
      az: 'ASP.NET Core-da iki addım var. `AddCors` qaydanı, yəni policy-ni yazır və ona ad verir (burada `shop`). `UseCors("shop")` onu pipeline-a qoşur. `WithOrigins` icazəli origin-lərin siyahısıdır.',
      en: 'in ASP.NET Core this takes two steps. `AddCors` writes down the rule, called a policy, and gives it a name (`shop` here). `UseCors("shop")` puts it into the pipeline. `WithOrigins` is the list of allowed origins.',
    },
    {
      az: 'siyahıya yalnız tanıdığın saytları, dəqiq yaz. `AllowAnyOrigin()` hər sayta “oxu” deyir. bu, giriş tələb etməyən, hamıya açıq məlumat üçün ola bilər, qalan hallarda ad yaz.',
      en: 'write only sites that you know into the list, and write them exactly. `AllowAnyOrigin()` says “go ahead and read” to every site. that can be fine for public data that needs no login, otherwise write names.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz mətbəxin qapısına icazə siyahısı asır. kim soruşur?', en: 'nərgiz hangs a list of permissions on the kitchen door. who is asking?' },
  choices: [
    {
      label: { az: 'mağaza', en: 'the shop' },
      mood: 'happy',
      says: { az: 'siyahıdasan. buyur, qazana toxunma.', en: 'you are on the list. come in, hands off the pot.' },
      example: asked(shopOnly, 'http://localhost:4110', 'GET /drinks\nOrigin: http://localhost:4110\n-> 200 ["tea","cocoa"]\nAccess-Control-Allow-Origin: http://localhost:4110'),
      meaning: {
        az: '`Origin` siyahıda var, ona görə cavabda icazə header-i var. (bu nümunələrdə brauzerin sorğusunu C# proqramı təkrarlayır ki, header-lər görünsün.)',
        en: 'the `Origin` is on the list, so the permission header is in the answer. (in these examples a C# program repeats the request of the browser, to make the headers visible.)',
      },
      Picture: Allowed,
    },
    {
      label: { az: 'yad sayt', en: 'a strange site' },
      mood: 'smug',
      says: { az: 'adın yoxdur. çayı verdim, oxumağa icazə vermədim.', en: 'no name on the list. tea yes, permission to read no.' },
      example: asked(shopOnly, 'http://stranger.example', 'GET /drinks\nOrigin: http://stranger.example\n-> 200 ["tea","cocoa"]'),
      meaning: {
        az: 'header yoxdur, amma məlumat yenə göndərildi! brauzer onu yad səhifəyə verməz, C# proqramı isə oxudu. bu, ikinci hissənin sübutudur.',
        en: 'there is no header, but the data was sent all the same! a browser would not give it to the strange page, but the C# program read it. there is the proof for part two.',
      },
      Picture: Stranger,
    },
    {
      label: { az: 'mağaza, indi Chrome-da', en: 'the shop, now in Chrome' },
      mood: 'loving',
      says: { az: 'çay çatdı, səhifə içdi. nuş olsun!', en: 'the tea arrived and the page drank it. enjoy!' },
      example: page(open(shopOnly), getDrinks, 'api> GET /drinks -> 200\nchrome> 200 ["tea","cocoa"]', corsWith(shopOnly)),
      meaning: {
        az: 'birinci hissədə bağlanan sorğu indi keçdi. səhifədə heç nə dəyişmədi, yalnız API-yə policy əlavə olundu.',
        en: 'the request that was blocked in part one gets through now. nothing changed in the page, only the API got a policy.',
      },
      Picture: PageReads,
    },
    {
      label: { az: 'sonda artıq `/`', en: 'one `/` too many' },
      mood: 'shocked',
      says: { az: 'bir cızığa görə mağazanı içəri buraxmamışam?!', en: 'i turned the shop away because of one little line?!' },
      example: page(open(shopOnly.replace('4110', '4110/')), getDrinks, 'api> GET /drinks -> 200\nchrome> Access to fetch at \'http://localhost:4111/drinks\' from origin \'http://localhost:4110\' has been blocked by CORS policy: No \'Access-Control-Allow-Origin\' header is present on the requested resource.\nchrome> Failed to load resource: net::ERR_FAILED\nchrome> Failed to fetch', corsWith(shopOnly.replace('4110', '4110/'))),
      meaning: {
        az: 'origin `/` ilə bitmir, ona görə siyahıdakı yazı brauzerin göndərdiyi ilə eyni olmadı. ünvanı brauzerin zolağından köçürəndə bu tez-tez olur.',
        en: 'an origin does not end with a `/`, so the text on the list was not the same as what the browser sent. this happens easily when you copy an address out of the address bar.',
      },
      Picture: SlashTooMuch,
    },
  ],
}

// ---- part 4 ----

const postOrder = `await ask('http://localhost:4111/orders', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ drink: 'tea' }),
})`

const preflight: Part = {
  title: { az: 'preflight: brauzer əvvəl soruşur', en: 'preflight: the browser asks first' },
  paragraphs: [
    {
      az: 'JSON göndərən `POST`, `PUT` və ya `DELETE` başqa origin-ə gedəndə brauzer əvvəlcə ayrıca bir sorğu göndərir: `OPTIONS`. onun adı preflight-dır. mənası belədir: “bu səhifə belə bir method və belə header-lərlə gəlmək istəyir, olar?”',
      en: 'when a `POST` with JSON, a `PUT` or a `DELETE` goes to another origin, the browser first sends a separate request: `OPTIONS`. it is called a preflight. it means: “this page wants to come with this method and these headers, is that all right?”',
    },
    {
      az: 'API “yox” deyirsə, əsl sorğu heç göndərilmir. bu, sadə `GET`-dən fərqlidir: orada sorğu gedir, yalnız cavab bağlanır.',
      en: 'if the API says no, the real request is not sent at all. that is different from a simple `GET`: there the request goes out, and only the answer is blocked.',
    },
    {
      az: '`OPTIONS`-a cavabı özün yazmırsan, onu `UseCors` verir. sən yalnız policy-də icazələri yazırsan: header üçün `WithHeaders("Content-Type")`, method üçün `WithMethods("DELETE")`. JSON üçün `Content-Type` lazımdır. yalnız işlətdiyini yaz.',
      en: 'you don’t write the answer to the `OPTIONS` yourself, `UseCors` gives it. you only write the permissions into the policy: `WithHeaders("Content-Type")` for a header, `WithMethods("DELETE")` for a method. JSON needs the `Content-Type`. write only what you use.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo əvvəl soruşur, sonra tökür. səhifə nə göndərir?', en: 'samo asks first and pours later. what does the page send?' },
  choices: [
    {
      label: { az: 'JSON, icazəsiz', en: 'JSON, without permission' },
      mood: 'calm',
      says: { az: 'soruşdum. “yox” dedilər. tökmədim.', en: 'i asked. they said no. i did not pour.' },
      example: page(open(shopOnly), postOrder, 'api> OPTIONS /orders -> 204\nchrome> Access to fetch at \'http://localhost:4111/orders\' from origin \'http://localhost:4110\' has been blocked by CORS policy: Request header field content-type is not allowed by Access-Control-Allow-Headers in preflight response.\nchrome> Failed to load resource: net::ERR_FAILED\nchrome> Failed to fetch'),
      meaning: {
        az: 'terminalda yalnız `OPTIONS` var, `POST` heç gəlməyib. konsol səbəbi deyir: `content-type` header-inə icazə yoxdur.',
        en: 'there is only an `OPTIONS` in the terminal, the `POST` never came. the console tells the reason: the header `content-type` is not allowed.',
      },
      Picture: PreflightNo,
    },
    {
      label: { az: 'JSON, `WithHeaders` ilə', en: 'JSON, with `WithHeaders`' },
      mood: 'happy',
      says: { az: 'soruşdum, “olar” dedilər. indi tökürəm.', en: 'i asked, they said yes. now i pour.' },
      example: page(open(shopOnly + json), postOrder, 'api> OPTIONS /orders -> 204\napi> POST /orders -> 201\nchrome> 201 {"drink":"tea"}', corsWith(shopOnly + json)),
      meaning: {
        az: 'iki sorğu var: əvvəl `OPTIONS` 204, sonra əsl `POST` 201. səhifənin kodu əvvəlki ilə eynidir.',
        en: 'there are two requests: first the `OPTIONS` with a 204, then the real `POST` with a 201. the code of the page is the same as before.',
      },
      Picture: PreflightYes,
    },
    {
      label: same('`DELETE`'),
      mood: 'sleepy',
      says: { az: 'silmək? onu da ayrıca soruşmaq lazımdır.', en: 'delete? that needs a question of its own.' },
      example: page(open(shopOnly + json), "await ask('http://localhost:4111/orders',\n  { method: 'DELETE' })", 'api> OPTIONS /orders -> 204\nchrome> Access to fetch at \'http://localhost:4111/orders\' from origin \'http://localhost:4110\' has been blocked by CORS policy: Method DELETE is not allowed by Access-Control-Allow-Methods in preflight response.\nchrome> Failed to load resource: net::ERR_FAILED\nchrome> Failed to fetch'),
      meaning: {
        az: 'policy-də header var, method yoxdur. mesaj başqadır: “Method DELETE is not allowed”. `WithMethods("DELETE")` əlavə etmək lazımdır.',
        en: 'the policy has the header but not the method. the message is another one: “Method DELETE is not allowed”. it needs a `WithMethods("DELETE")`.',
      },
      Picture: DeleteNo,
    },
  ],
}

// ---- part 5 ----

const logIn = `const api = 'http://localhost:4111'
await ask(api + '/login?useCookies=true', {
  method: 'POST',
  credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'noxud@404.example', password: 'Chickpea-1' }),
})
`
const sendCookie = "await ask(api + '/orders', { credentials: 'include' })"

const auth: Part = {
  title: { az: 'giriş: cookie də icazə istəyir', en: 'login: the cookie needs permission too' },
  paragraphs: [
    {
      az: '`fetch` başqa origin-ə cookie göndərmir, gələn cookie-ni də saxlamır. bunu istəyirsənsə, hər sorğuda `credentials: \'include\'` yaz: girişdə də, sonrakı sorğularda da.',
      en: '`fetch` does not send cookies to another origin, and it does not keep the ones that come back. if you want that, write `credentials: \'include\'` in every request: at the login, and in the requests after it.',
    },
    {
      az: 'API də razı olmalıdır: policy-yə `AllowCredentials()` əlavə olunur, yanında da dəqiq adlar yazılır. `AllowAnyOrigin()` ilə birlikdə yazsan, ASP.NET Core exception atır və proqram açılmır.',
      en: 'the API has to agree as well: `AllowCredentials()` goes into the policy, and next to it stand exact names. together with `AllowAnyOrigin()`, ASP.NET Core throws an exception and the program does not start.',
    },
    {
      az: 'origin ilə site eyni şey deyil. site scheme və domendir, port sayılmır: `localhost:4110` və `localhost:4111` iki origin, amma bir site-dır. Identity-nin cookie-si `samesite=lax`-dır, ona görə burada gedir. səhifə ilə API tam ayrı domenlərdə olsa, belə cookie `fetch` ilə getmir. onda `SameSite=None; Secure` lazımdır, bəzi brauzerlər isə bunu da bağlaya bilər. ən rahatı ikisini bir domendə saxlamaqdır: `tea.example` və `api.tea.example` da bir site-dır.',
      en: 'an origin and a site are not the same. a site is the scheme and the domain, the port does not count: `localhost:4110` and `localhost:4111` are two origins but one site. the cookie of Identity is `samesite=lax`, so it travels here. if the page and the API were on two unrelated domains, such a cookie would not go along with a `fetch`. then you need `SameSite=None; Secure`, and some browsers may block that too. the easiest way is to keep both on one domain: `tea.example` and `api.tea.example` are one site too.',
    },
    {
      az: 'başqa yol token-dir: onu `Authorization` header-ində göndərirsən. onda `credentials` lazım deyil, amma bu header preflight-a səbəb olur və policy-də `WithHeaders("Content-Type", "Authorization")` olmalıdır.',
      en: 'the other way is a token: you send it in the header `Authorization`. then you don’t need `credentials`, but this header causes a preflight, and the policy needs `WithHeaders("Content-Type", "Authorization")`.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə noxudu mağazadan daxil edir. kim nəyi yazıb?', en: 'lalə logs noxud in from the shop. who wrote what?' },
  choices: [
    {
      label: { az: 'səhifə cookie-ni unudub', en: 'the page forgot the cookie' },
      mood: 'shocked',
      says: { az: 'indicə daxil olmuşdu! kartı evdə qalıb!', en: 'logged in a second ago! and the card is at home!' },
      example: page(withLogin(shopOnly + json + cookies), logIn + "await ask(api + '/orders')", 'api> OPTIONS /login -> 204\napi> POST /login -> 200\nchrome> 200 \napi> GET /orders -> 401\nchrome> Failed to load resource: the server responded with a status of 401 (Unauthorized)\nchrome> 401 '),
      meaning: {
        az: 'giriş alındı, ikinci sorğuda isə `credentials` yoxdur: cookie getmədi, API 401 verdi. bu, CORS xətası deyil, səhifə 401-i oxuya bildi. (parol uydurmadır. əsl səhifədə onu istifadəçi formaya yazır, kodda saxlanmır.)',
        en: 'the login worked, but the second request has no `credentials`: the cookie was not sent, and the API answered with a 401. this is not a CORS error, the page could read the 401. (the password is made up. on a real page the user types it into a form, it is not kept in the code.)',
      },
      Picture: NoCookie,
    },
    {
      label: { az: 'API razılıq verməyib', en: 'the API did not agree' },
      mood: 'furious',
      says: { az: 'kartı göstərdim, API gözünü yumdu!', en: 'i showed the card, and the API closed its eyes!' },
      example: page(withLogin(shopOnly + json), logIn + sendCookie, 'api> OPTIONS /login -> 204\nchrome> Access to fetch at \'http://localhost:4111/login?useCookies=true\' from origin \'http://localhost:4110\' has been blocked by CORS policy: Response to preflight request doesn\'t pass access control check: The value of the \'Access-Control-Allow-Credentials\' header in the response is \'\' which must be \'true\' when the request\'s credentials mode is \'include\'.\nchrome> Failed to load resource: net::ERR_FAILED\nchrome> Failed to fetch\napi> GET /orders -> 401\nchrome> Access to fetch at \'http://localhost:4111/orders\' from origin \'http://localhost:4110\' has been blocked by CORS policy: The value of the \'Access-Control-Allow-Credentials\' header in the response is \'\' which must be \'true\' when the request\'s credentials mode is \'include\'.\nchrome> Failed to load resource: net::ERR_FAILED\nchrome> Failed to fetch'),
      meaning: {
        az: 'səhifə düzdür, policy-də `AllowCredentials()` yoxdur. girişin preflight-ı keçmədi, ona görə `POST /login` heç göndərilmədi. sonrakı `GET` isə cookie-siz çatdı.',
        en: 'the page is right, but the policy has no `AllowCredentials()`. the preflight of the login failed, so the `POST /login` was never sent. the `GET` after it arrived without a cookie.',
      },
      Picture: NoCredentials,
    },
    {
      label: { az: 'hər iki tərəf yazıb', en: 'both sides wrote it' },
      mood: 'happy',
      says: { az: 'iki imza, bir çay. bitdi!', en: 'two signatures, one tea. done!' },
      example: page(withLogin(shopOnly + json + cookies), logIn + sendCookie, 'api> OPTIONS /login -> 204\napi> POST /login -> 200\nchrome> 200 \napi> GET /orders -> 200\nchrome> 200 ["tea"]', corsWith(shopOnly + json + cookies)),
      meaning: {
        az: 'səhifədə `credentials: \'include\'`, API-də isə `AllowCredentials()` və dəqiq origin var. üçü birlikdə işləyir.',
        en: '`credentials: \'include\'` in the page, `AllowCredentials()` and an exact origin in the API. the three work together.',
      },
      Picture: WithCookie,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'same-origin', idea: 'origin',
    question: { az: 'səhifə `https://tea.example/menu` ünvanındadır. hansı ünvan onunla eyni origin-dir?', en: 'a page is at `https://tea.example/menu`. which address has the same origin?' },
    options: [same('`https://tea.example/cart/2`'), same('`http://tea.example/menu`'), same('`https://api.tea.example/menu`'), same('`https://tea.example:8443/menu`')],
    explanation: {
      az: 'scheme, host və port eyni olmalıdır, host-dan sonrakı yol sayılmır. səhv ünvanların hərəsində bu üçündən biri fərqlidir.',
      en: 'the scheme, the host and the port have to be the same, the path after the host does not count. in each of the wrong addresses, one of the three differs.',
    },
  },
  {
    kind: 'choice', id: 'who-blocks', idea: 'guard',
    question: { az: 'konsolda “blocked by CORS policy” yazılıb. sadə `GET`-in cavabını kim saxladı?', en: 'the console says “blocked by CORS policy”. who held back the answer to a simple `GET`?' },
    options: [
      { az: 'brauzer, sorğu isə serverə çatmışdı', en: 'the browser, and the server did get the request' },
      { az: 'server, sorğunu oxumadan silib', en: 'the server, it threw the request away unread' },
      { az: 'internet provayderi, ünvanı bağlayıb', en: 'the internet provider, it closed the address' },
      { az: 'səhifənin öz JavaScript-i', en: 'the JavaScript of the page itself' },
    ],
    explanation: {
      az: 'icazə header-inə baxan brauzerdir. API işini görür və cavab göndərir.',
      en: 'it is the browser that looks at the permission header. the API does its work and sends an answer.',
    },
  },
  {
    kind: 'choice', id: 'cors-as-guard', idea: 'guard',
    question: { az: 'dostun deyir: “`/salaries` ünvanında giriş yoxdur, amma CORS-da yalnız bizim sayt var, deməli, qorunur”. nə çatmır?', en: 'a friend says: “`/salaries` has no login, but CORS only lists our site, so it is protected”. what is missing?' },
    options: [
      { az: 'serverdə giriş və icazə yoxlaması', en: 'a check on the server: login and permission' },
      { az: 'CORS siyahısında daha bir sayt', en: 'one more site on the CORS list' },
      { az: 'policy-də `WithMethods("DELETE")` sətri', en: 'the line `WithMethods("DELETE")` in the policy' },
      { az: 'səhifədə `credentials: \'include\'`', en: '`credentials: \'include\'` in the page' },
    ],
    explanation: {
      az: '`curl` kimi proqramlar CORS-a baxmır, maaşları rahat oxuyar. qorumaq serverin işidir.',
      en: 'a program like `curl` ignores CORS and would simply read the salaries. protecting them is the job of the server.',
    },
  },
  {
    kind: 'choice', id: 'where-to-fix', idea: 'permission',
    question: { az: '`https://books.example` səhifəsi `https://api.example`-in cavabını oxuya bilmir. düzəliş harada və nədir?', en: 'the page `https://books.example` can’t read the answer of `https://api.example`. what is the repair, and where?' },
    options: [
      { az: 'API-də `WithOrigins("https://books.example")`', en: '`WithOrigins("https://books.example")` in the API' },
      { az: 'API-də `WithOrigins("https://api.example")`', en: '`WithOrigins("https://api.example")` in the API' },
      { az: 'səhifədə `Access-Control-Allow-Origin` header-i', en: 'a header `Access-Control-Allow-Origin` in the page' },
      { az: 'səhifədə `WithOrigins("https://books.example")`', en: '`WithOrigins("https://books.example")` in the page' },
    ],
    explanation: {
      az: 'icazəni cavab verən tərəf, yəni API verir, siyahıya da soruşan səhifənin origin-i yazılır.',
      en: 'the side that answers, the API, gives the permission, and the list holds the origin of the page that asks.',
    },
  },
  {
    kind: 'choice', id: 'what-is-options', idea: 'preflight',
    question: { az: 'başqa origin-ə bir JSON `POST` göndərdin, terminalda isə ondan əvvəl `OPTIONS` göründü. bu nədir?', en: 'you sent one `POST` with JSON to another origin, and the terminal shows an `OPTIONS` before it. what is that?' },
    options: [
      { az: 'preflight: brauzer əvvəl icazə soruşur', en: 'a preflight: the browser asks for permission first' },
      { az: 'serverin özünə göndərdiyi bir sınaq', en: 'a test that the server sends to itself' },
      { az: 'JSON-u əvvəlcədən oxuyan ikinci `GET`', en: 'a second `GET` that reads the JSON in advance' },
      { az: 'uğursuz olmuş `POST`-un təkrarı', en: 'the repeat of a `POST` that failed' },
    ],
    explanation: {
      az: 'cavab uyğun olsa, əsl `POST` ardınca gedir. olmasa, heç göndərilmir.',
      en: 'when the answer fits, the real `POST` follows. when it does not, the `POST` is not sent at all.',
    },
  },
  {
    kind: 'choice', id: 'content-type-message', idea: 'preflight',
    question: { az: 'konsol yazır: “Request header field content-type is not allowed”. policy-yə nə əlavə edirsən?', en: 'the console says: “Request header field content-type is not allowed”. what do you add to the policy?' },
    options: [same('`WithHeaders("Content-Type")`'), same('`WithMethods("Content-Type")`'), same('`AllowCredentials()`'), same('`WithOrigins("Content-Type")`')],
    explanation: {
      az: 'mesaj header haqqındadır. `WithMethods` method-lar, `WithOrigins` isə origin-lər üçündür.',
      en: 'the message is about a header. `WithMethods` is for methods, and `WithOrigins` is for origins.',
    },
  },
  {
    kind: 'choice', id: 'silent-cookie', idea: 'cookies',
    question: { az: 'cookie ilə giriş alındı, API-də hər şey düzdür, amma başqa origin-ə gedən növbəti `fetch` 401 aldı. səhifənin kodunda nə unudulub?', en: 'the login with a cookie worked and the API is set up right, but the next `fetch` to another origin gets a 401. what was forgotten in the code of the page?' },
    options: [
      same('`credentials: \'include\'`'),
      same('`mode: \'include\'`'),
      same('`AllowCredentials()`'),
      same('`WithHeaders("Cookie")`'),
    ],
    explanation: {
      az: 'onsuz cookie başqa origin-ə getmir. `AllowCredentials()` isə API-nin C# kodudur.',
      en: 'without it, the cookie does not go to another origin. `AllowCredentials()` is C# code of the API.',
    },
  },
  {
    kind: 'choice', id: 'origin-or-site', idea: 'cookies',
    question: { az: '`http://localhost:3000` və `http://localhost:7000` haqqında hansı düzdür?', en: 'what is true about `http://localhost:3000` and `http://localhost:7000`?' },
    options: [
      { az: 'iki origin, bir site', en: 'two origins, one site' },
      { az: 'bir origin, iki site', en: 'one origin, two sites' },
      { az: 'bir origin, bir site', en: 'one origin, one site' },
      { az: 'iki origin, iki site', en: 'two origins, two sites' },
    ],
    explanation: {
      az: 'port origin-ə daxildir, site-a yox. ona görə CORS lazımdır, `samesite=lax` cookie isə gedə bilir.',
      en: 'the port belongs to an origin but not to a site. so you need CORS, while a `samesite=lax` cookie can still travel.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-origin', idea: 'origin',
    question: { az: 'origin nədən ibarətdir?', en: 'what is an origin made of?' },
    options: [
      { az: 'scheme, host və port', en: 'scheme, host and port' },
      { az: 'host, yol və query', en: 'host, path and query' },
      { az: 'yalnız domen adı', en: 'only the name of the domain' },
    ],
    explanation: { az: 'üçündən biri fərqlidirsə, origin də fərqlidir.', en: 'when one of the three differs, the origin differs.' },
  },
  {
    kind: 'choice', id: 'k-curl', idea: 'guard',
    question: { az: 'səhifə API-nin cavabını oxuya bilmir, `curl` isə oxuyur. niyə?', en: 'a page can’t read the answer of an API, but `curl` can. why?' },
    options: [
      { az: 'CORS qaydasını brauzer yerinə yetirir', en: 'it is the browser that carries out the CORS rule' },
      { az: '`curl` siyahıda özbaşına icazə alır', en: '`curl` gets onto the list of permissions by itself' },
      { az: '`curl` cavabı serverin faylından oxuyur', en: '`curl` reads the answer from a file of the server' },
    ],
    explanation: { az: '`curl` brauzer deyil. ona görə CORS girişin və icazənin yerini tutmur.', en: '`curl` is no browser. that is why CORS does not replace a login and a permission.' },
  },
  {
    kind: 'choice', id: 'k-preflight', idea: 'preflight',
    question: { az: 'preflight-a “yox” cavabı gəldi. `DELETE` serverə çatdı?', en: 'the preflight was answered with a no. did the `DELETE` reach the server?' },
    options: [
      { az: 'yox, brauzer onu göndərmədi', en: 'no, the browser did not send it' },
      { az: 'hə, yalnız cavabı bağlandı', en: 'yes, only its answer was blocked' },
      { az: 'hə, amma `GET` kimi', en: 'yes, but as a `GET`' },
    ],
    explanation: { az: 'sadə `GET`-də isə əksinədir: sorğu gedir, cavab bağlanır.', en: 'with a simple `GET` it is the other way round: the request goes out, and the answer is blocked.' },
  },
  {
    kind: 'choice', id: 'k-any-origin', idea: 'permission',
    question: { az: 'cookie ilə işləyən API-də niyə hər origin-ə “hə” demək olmaz?', en: 'why must an API that works with cookies not say yes to every origin?' },
    options: [
      { az: 'yad səhifə istifadəçinin adından məlumat oxuya bilər', en: 'a strange page could read data in the name of the user' },
      { az: 'cookie-lər çoxalar və sayt yavaş-yavaş ağırlaşar', en: 'there would be more and more cookies, and a slow site' },
      { az: 'brauzer eyni vaxtda yalnız bir origin tanıyır', en: 'a browser knows only one origin at a time' },
    ],
    explanation: { az: 'icazə siyahısına tanıdığın origin-ləri yaz.', en: 'write the origins that you know into the list.' },
  },
]

// ---- mistakes ----

const anyone = '.SetIsOriginAllowed(origin => true)' + cookies
const onlyCors = 'app.UseCors("shop");'

export const lesson: Lesson = {
  mainIdea: {
    az: 'səhifə başqa origin-dən gələn cavabı yalnız API icazə verəndə oxuyur, bu icazə CORS-dur. qaydanı brauzer yerinə yetirir, ona görə CORS serveri qorumur: girişi və icazəni server özü yoxlayır.',
    en: 'a page can read an answer from another origin only when the API allows it, and this permission is CORS. it is the browser that carries out the rule, so CORS does not protect the server: login and permissions are checked by the server itself.',
  },
  opening: {
    cast: { left: 'lale', behind: 'kamran', right: 'nergiz' },
    Props: TrayProps,
    shots: [
      { seconds: 2, speaker: 'lale', text: { az: 'qonşu mətbəxdən çay istəmişdim!', en: 'i ordered tea from the kitchen next door!' }, moods: { lale: 'happy', kamran: 'calm', nergiz: 'calm' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'çoxdan göndərmişəm. isti-isti.', en: 'sent it ages ago. nice and hot.' }, moods: { nergiz: 'smug', kamran: 'smug', lale: 'calm' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'çay burada. amma göstərə bilmərəm.', en: 'the tea is here. but i can’t show it to you.' }, moods: { kamran: 'smug', lale: 'furious', nergiz: 'calm' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'mətbəx icazə kağızı qoymayıb.', en: 'the kitchen didn’t add a permission slip.' }, moods: { kamran: 'calm', lale: 'furious', nergiz: 'furious' } },
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'yazdım: laləyə olar. noxuda yox.', en: 'there: lalə may. noxud may not.' }, moods: { nergiz: 'smug', lale: 'happy', kamran: 'calm' } },
    ],
  },
  parts: [origin, notAGuard, permission, preflight, auth],
  mistakes: [
    {
      title: { az: 'cookie ilə hər origin-ə “hə” demək', en: 'saying yes to every origin, with cookies' },
      wrong: asked(anyone, 'http://stranger.example', 'GET /drinks\nOrigin: http://stranger.example\n-> 200 ["tea","cocoa"]\nAccess-Control-Allow-Origin: http://stranger.example\nAccess-Control-Allow-Credentials: true'),
      right: asked(shopOnly + cookies, 'http://stranger.example', 'GET /drinks\nOrigin: http://stranger.example\n-> 200 ["tea","cocoa"]'),
      why: {
        az: '`AllowAnyOrigin()` exception atanda internetdə bu “həll”ə rast gəlmək olur. API kim soruşsa, onun adını geri yazır. cookie də həmin sorğu ilə gedirsə, yad səhifə istifadəçinin məlumatını oxuyar. siyahıya ad yaz.',
        en: 'when `AllowAnyOrigin()` throws, you may find this “solution” on the internet. the API writes back the name of whoever asks. if the cookie travels with such a request, a strange page reads the data of the user. write names into the list.',
      },
    },
    {
      title: { az: '401 əvəzinə CORS xətası', en: 'a CORS error in the place of a 401' },
      wrong: page(withLogin(shopOnly + cookies, onlyCors), "await ask('http://localhost:4111/orders')", 'chrome> Access to fetch at \'http://localhost:4111/orders\' from origin \'http://localhost:4110\' has been blocked by CORS policy: No \'Access-Control-Allow-Origin\' header is present on the requested resource.\nchrome> Failed to load resource: net::ERR_FAILED\nchrome> Failed to fetch', onlyCors),
      right: page(withLogin(shopOnly + cookies), "await ask('http://localhost:4111/orders')", 'api> GET /orders -> 401\nchrome> Failed to load resource: the server responded with a status of 401 (Unauthorized)\nchrome> 401 ', rightOrder),
      why: {
        az: 'yalnız `UseCors` yazılanda ASP.NET Core giriş yoxlamasını özü, ondan əvvəl qoşur. 401 CORS header-i olmadan qayıdır və səhifə onu oxuya bilmir. sıranı özün yaz: CORS, authentication, authorization. (sıra haqqında: “middleware” dərsi.)',
        en: 'when you only write `UseCors`, ASP.NET Core adds the login check by itself, in front of it. the 401 goes back without a CORS header, and the page can’t read it. write the order yourself: CORS, authentication, authorization. (more about the order: the lesson “middleware”.)',
      },
    },
    {
      title: { az: '`no-cors`-u düzəliş saymaq', en: 'taking `no-cors` for a repair' },
      wrong: page(closed, "await ask('http://localhost:4111/drinks',\n  { mode: 'no-cors' })", 'api> GET /drinks -> 200\nchrome> 0 '),
      right: page(open(shopOnly), getDrinks, 'api> GET /drinks -> 200\nchrome> 200 ["tea","cocoa"]', corsWith(shopOnly)),
      why: {
        az: 'qırmızı xəta itdi, cavab da. `no-cors` “cavabı oxumayacağam” deməkdir: status 0, mətn boş gəlir. düzəliş səhifədə yox, API-nin policy-sindədir.',
        en: 'the red error is gone, and so is the answer. `no-cors` means “i am not going to read the answer”: the status is 0 and the text is empty. the repair is not in the page but in the policy of the API.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'origin: scheme, host və port', en: 'an origin: scheme, host and port' },
      { az: 'icazəni API verir: `AddCors`, `WithOrigins`, `UseCors`', en: 'the API gives the permission: `AddCors`, `WithOrigins`, `UseCors`' },
      { az: 'CORS serveri qorumur, `curl` ona baxmır', en: 'CORS does not protect the server, `curl` ignores it' },
      { az: 'preflight: brauzer əvvəl `OPTIONS` ilə soruşur', en: 'preflight: the browser asks first, with an `OPTIONS`' },
      { az: 'cookie üçün: səhifədə `credentials: \'include\'`, API-də `AllowCredentials()`', en: 'for a cookie: `credentials: \'include\'` in the page, `AllowCredentials()` in the API' },
      { az: 'origin siyahısında dəqiq adlar yaz, “hamı” yox', en: 'write exact names into the list of origins, not “everybody”' },
      { az: '`Failed to fetch` görəndə konsolu oxu', en: 'when you see `Failed to fetch`, read the console' },
    ],
  },
  game: {
    kind: 'order',
    task: { az: 'səhifə başqa origin-ə JSON sifariş göndərir və hər şey alınır. addımları sıraya düz.', en: 'a page sends an order as JSON to another origin, and all goes well. put the steps in order.' },
    lines: [
      "page: fetch(url, { method: 'POST', … })",
      'browser: OPTIONS /orders',
      'api: 204, permissions',
      'browser: POST /orders',
      'api: 201, the new order',
      'page: await response.json()',
    ],
    explanation: {
      az: 'səhifə bir dəfə `fetch` yazdı, brauzer isə iki sorğu göndərdi: əvvəl icazə, sonra əsl iş. cavabı səhifə ən sonda oxuyur.',
      en: 'the page wrote one `fetch`, but the browser sent two requests: first the permission, then the real work. the page reads the answer at the very end.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: enable CORS in ASP.NET Core', url: 'https://learn.microsoft.com/en-us/aspnet/core/security/cors?view=aspnetcore-10.0' },
    { title: 'MDN: cross-origin resource sharing (CORS)', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS' },
    { title: 'MDN: same-origin policy', url: 'https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy' },
    { title: 'MDN: using HTTP cookies', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies' },
    { title: 'Microsoft Learn: use Identity to secure a web API backend', url: 'https://learn.microsoft.com/en-us/aspnet/core/security/authentication/identity-api-authorization?view=aspnetcore-10.0' },
  ],
}
