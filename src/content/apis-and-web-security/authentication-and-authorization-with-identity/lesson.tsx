import type { Lesson, LocalizedText, Part, Question } from '../../types'
import { program } from '../../aspnet-core-fundamentals/teaHouseServer'
import { apiOn } from '../apiHouse'
import {
  DoorProps, ForgottenRule, GetsCookie, GetsToken, GoodPassword, Hashed, LaleEmpties, Leak, LockedOut, LogsOut, NobodyAsks, NobodyEmpties,
  NoRole, NotYours, NoxudAsks, NoxudEmpties, OnlyMine, OpenMenu, OwnOrder, SameEmail, WeakPassword,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// ---- the program that all examples share ----

const usings = `#:package Microsoft.AspNetCore.Identity.EntityFrameworkCore@10.0.16
#:package Microsoft.EntityFrameworkCore.Sqlite@10.0.16
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
`

const roleLine = '    .AddRoles<IdentityRole>()\n'
const services = `builder.Services.AddDbContext<TeaHouse>(options =>
    options.UseSqlite("Data Source=tea.db"));
builder.Services.AddAuthorization();
builder.Services
    .AddIdentityApiEndpoints<IdentityUser>()
${roleLine}    .AddEntityFrameworkStores<TeaHouse>();`

const makeRole = `    var roles = scope.ServiceProvider
        .GetRequiredService<RoleManager<IdentityRole>>();
    await roles.CreateAsync(new IdentityRole("Boss"));`

const guests = `// Only for these examples: every start begins with an empty
// database, two guests with short ids and made-up passwords.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<TeaHouse>();
    await db.Database.EnsureDeletedAsync();
    await db.Database.EnsureCreatedAsync();

${makeRole}

    var users = scope.ServiceProvider
        .GetRequiredService<UserManager<IdentityUser>>();
    var lale = new IdentityUser { Id = "lale-1",
        UserName = "lale@404.example", Email = "lale@404.example" };
    var noxud = new IdentityUser { Id = "noxud-2",
        UserName = "noxud@404.example", Email = "noxud@404.example" };
    await users.CreateAsync(lale, "Tea-404!");
    await users.CreateAsync(noxud, "Chickpea-1");
    await users.AddToRoleAsync(lale, "Boss");

    db.Orders.Add(new Order { Id = 1, What = "tea", OwnerId = "lale-1" });
    db.Orders.Add(new Order { Id = 2, What = "cabbage", OwnerId = "noxud-2" });
    await db.SaveChangesAsync();
}`

const logout = `app.MapPost("/logout",
    async (SignInManager<IdentityUser> signIn) =>
    {
        await signIn.SignOutAsync();
        return Results.Ok();
    }).RequireAuthorization();`

const identityLines = 'app.MapIdentityApi<IdentityUser>();\napp.MapControllers();'
const whole = program(`${identityLines}\n\n${logout}\n\n${guests}`, `builder.Services.AddControllers();\n${services}\n`)

const menuDoor = `[ApiController]
[Route("[controller]")]
public class MenuController : ControllerBase
{
    [HttpGet]
    public string Get() => "tea, cocoa";
}`
const readCash = '    [HttpGet]\n    public string Count() => "42 manat";'
const emptyCash = '    [Authorize(Roles = "Boss")]\n    [HttpDelete]\n    public IActionResult TakeAll() => NoContent();'
const cashTop = '[ApiController]\n[Route("[controller]")]\n[Authorize]\npublic class CashController : ControllerBase\n{\n'
const cash = cashTop + readCash + '\n\n' + emptyCash + '\n}'

const getOrder = `    [HttpGet("{id:int}")]
    public ActionResult<Order> GetOne(int id)
    {
        var order = db.Orders.Find(id);
        if (order == null || order.OwnerId != MyId)
            return NotFound();
        return order;
    }`
const getOrders = `    [HttpGet]
    public List<Order> GetMine() => db.Orders
        .Where(order => order.OwnerId == MyId)
        .ToList();`
const addOrder = `    [HttpPost]
    public Order Add(NewOrder input)
    {
        var order = new Order {
            What = input.What, OwnerId = MyId };
        db.Orders.Add(order);
        db.SaveChanges();
        return order;
    }`
const orders = `[ApiController]
[Route("[controller]")]
[Authorize]
public class OrdersController : ControllerBase
{
    private readonly TeaHouse db;
    public OrdersController(TeaHouse db) { this.db = db; }

    private string MyId =>
        User.FindFirstValue(ClaimTypes.NameIdentifier)!;

${getOrders}

${getOrder}

${addOrder}
}`

const data = `public class TeaHouse : IdentityDbContext<IdentityUser>
{
    public TeaHouse(DbContextOptions<TeaHouse> options)
        : base(options) { }

    public DbSet<Order> Orders => Set<Order>();
}`
const model = `

${data}

public class Order
{
    public int Id { get; set; }
    public string What { get; set; } = "";
    public string OwnerId { get; set; } = "";
}

public class NewOrder
{
    public string What { get; set; } = "";
    public string OwnerId { get; set; } = "";
}`

const run = apiOn(4102)
type Settings = NonNullable<Parameters<typeof run>[3]>
// Shows a piece of the program. The rest is folded. `swap` changes one piece of it for this example.
const house = (shown: string, requests: string[], prints: string, settings: Settings = {}, swap: [string, string] = ['', '']) => {
  const change = (text: string) => (swap[0] ? text.replace(swap[0], () => swap[1]) : text)
  const classes = '\n\n' + [menuDoor, cash, orders].join('\n\n') + model
  return run(change(whole), requests, prints, { usings, classes: change(classes), shown, ...settings })
}

const noxudIn = 'noxud: POST /login?useCookies=true\n{"email":"noxud@404.example","password":"Chickpea-1"}'
const laleIn = 'lale: POST /login?useCookies=true\n{"email":"lale@404.example","password":"Tea-404!"}'

// ---- part 1 ----

const openCash = cashTop.replace('[Authorize]\n', '')

const twoQuestions: Part = {
  title: { az: 'iki sual: kimsən? icazən var?', en: 'two questions: who are you? are you allowed?' },
  paragraphs: [
    {
      az: 'authentication “kimsən?” sualıdır: adını deyirsən və bunu sübut edirsən, məsələn, parolla. authorization “bunu etməyə icazən var?” sualıdır. əvvəl birincisi gəlir: kim olduğunu bilmədən icazəni yoxlamaq olmur.',
      en: 'authentication asks “who are you?”: you say your name and prove it, with a password for example. authorization asks “are you allowed to do this?”. the first one comes first: nobody can check what you may do without knowing who you are.',
    },
    {
      az: 'cavab kodları da ikidir. 401: səni tanımıram, əvvəl daxil ol. 403: səni tanıyıram, amma buna icazən yoxdur. 401-in rəsmi adı “Unauthorized” çaşdırır, əslində o, authentication haqqındadır.',
      en: 'there are two answer codes as well. 401: i don’t know you, log in first. 403: i know you, but you are not allowed to do this. the official name of 401, “Unauthorized”, is confusing: it is really about authentication.',
    },
    {
      az: 'controller-ə qapıçı qoymaq üçün üstünə `[Authorize]` yazılır: içəri yalnız daxil olmuş istifadəçi keçir. yazılmayan yerdə qapı hamıya açıqdır, ASP.NET Core sənə bunu xatırlatmır. (minimal API-də eyni işi `.RequireAuthorization()` görür. “middleware” dərsindəki `UseAuthentication` və `UseAuthorization`-ı isə service-ləri siyahıda olanda `WebApplication` özü qoşur.)',
      en: 'to put a guard in front of a controller, you write `[Authorize]` above it: only a user who has logged in gets through. where it is not written, the door is open to everybody, and ASP.NET Core does not remind you. (in a minimal API, `.RequireAuthorization()` does the same job. `UseAuthentication` and `UseAuthorization` from the lesson “middleware” are added by `WebApplication` itself when their services are on the list.)',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran bu dəfə rəsmən qapıçıdır. qapıya kim gəlir?', en: 'this time, kamran is officially the guard. who comes to the door?' },
  choices: [
    {
      label: { az: 'adsız qonaq, menyu', en: 'a nameless guest, the menu' },
      mood: 'calm',
      says: { az: 'menyuya hamı baxa bilər. mən də səni süzürəm.', en: 'anybody may look at the menu. and i look at you.' },
      example: house(menuDoor, ['GET /menu'], 'GET /menu\n-> 200 tea, cocoa'),
      meaning: {
        az: '`MenuController`-in üstündə `[Authorize]` yoxdur. menyu üçün bu düzdür: açıq qalmalıdır.',
        en: 'there is no `[Authorize]` above the `MenuController`. for a menu that is right: it should be open.',
      },
      Picture: OpenMenu,
    },
    {
      label: { az: 'adsız qonaq, kassa', en: 'a nameless guest, the cash box' },
      mood: 'smug',
      says: { az: 'adın? yoxdur? onda kassa da yoxdur.', en: 'your name? none? then there is no cash box either.' },
      example: house(cashTop + readCash, ['GET /cash'], 'GET /cash\n-> 401'),
      meaning: {
        az: '401: server bu sorğunu göndərəni tanımır. action işləmədi.',
        en: '401: the server doesn’t know who sent this request. the action did not run.',
      },
      Picture: NobodyAsks,
    },
    {
      label: { az: 'noxud, daxil olub', en: 'noxud, logged in' },
      mood: 'furious',
      says: { az: 'sənədi düzdür. təəssüf ki, düzdür.', en: 'the papers are real. sadly, they are real.' },
      example: house(cashTop + readCash, [noxudIn, 'noxud: GET /cash'], 'noxud: POST /login?useCookies=true\n{"email":"noxud@404.example","password":"Chickpea-1"}\n-> 200\nnoxud: GET /cash\n-> 200 42 manat'),
      meaning: {
        az: 'birinci sorğu ilə noxud kim olduğunu sübut etdi (necə, üçüncü hissədə görəcəksən), ikincisi qapıdan keçdi. sadə `[Authorize]` “daxil olubsa, bəsdir” deməkdir.',
        en: 'with the first request noxud proved who they are (you will see how in part three), and the second one got through. a plain `[Authorize]` means “logged in is enough”.',
      },
      Picture: NoxudAsks,
    },
    {
      label: { az: '`[Authorize]` unudulub', en: 'the `[Authorize]` was forgotten' },
      mood: 'shocked',
      says: { az: 'mən harada dayanmalıydım?! heç kim demədi!', en: 'where should i have stood?! nobody told me!' },
      example: house(openCash + readCash, ['GET /cash'], 'GET /cash\n-> 200 42 manat', {}, [cashTop, openCash]),
      meaning: {
        az: 'adsız qonaq kassanı gördü, xəta da çıxmadı. ona görə yeni controller yazanda əvvəl soruş: bura kim girə bilər?',
        en: 'a nameless guest saw the cash, and there was no error. so when you write a new controller, ask first: who may come in here?',
      },
      Picture: ForgottenRule,
    },
  ],
}

// ---- part 2 ----

const peek = `app.MapGet("/book", (TeaHouse db) => {
    var row = db.Users.First(u => u.Id == "noxud-2");
    return row.Email + " | " + row.PasswordHash![..12] + "…";
});`
const twoHashes = `app.MapGet("/hash", () => {
    var hasher = new PasswordHasher<string>();
    string one = hasher.HashPassword("", "Chickpea-1");
    string two = hasher.HashPassword("", "Chickpea-1");
    return (one == two) + " " + hasher
        .VerifyHashedPassword("", two, "Chickpea-1");
});`

const book: Part = {
  title: { az: 'Identity: qonaqların dəftəri', en: 'Identity: the book of guests' },
  paragraphs: [
    {
      az: 'parolları, qeydiyyatı və girişi özün sıfırdan yazma: bu sahədə kiçik səhv böyük ziyan vurur. ASP.NET Core Identity bu işi görən hazır sistemdir. istifadəçiləri sənin verilənlər bazanda, öz cədvəllərində saxlayır.',
      en: 'don’t write passwords, registration and login from zero yourself: in this field, a small mistake does great harm. ASP.NET Core Identity is a ready system for it. it keeps the users in your database, in tables of its own.',
    },
    {
      az: 'üç şey yazılır. `DbContext` sadə `DbContext`-dən yox, `IdentityDbContext<IdentityUser>`-dən törəyir, cədvəllər oradan gəlir. `AddIdentityApiEndpoints` service-ləri, `MapIdentityApi` isə `/register`, `/login` kimi hazır endpoint-ləri qoşur. əvvəl paketi qoşursan: `dotnet add package Microsoft.AspNetCore.Identity.EntityFrameworkCore`. cədvəllər isə tanıdığın yolla yaranır: `dotnet ef migrations add`, sonra `database update`. (nümunələr bazanı hər dəfə sıfırdan qurur.)',
      en: 'you write three things. your `DbContext` inherits from `IdentityDbContext<IdentityUser>` and not from the plain `DbContext`, that is where the tables come from. `AddIdentityApiEndpoints` adds the services, and `MapIdentityApi` adds ready endpoints like `/register` and `/login`. first you add the package: `dotnet add package Microsoft.AspNetCore.Identity.EntityFrameworkCore`. the tables are made the way you know: `dotnet ef migrations add`, then `database update`. (the examples build the database from zero every time.)',
    },
    {
      az: 'parolun özü bazada saxlanmır, hash-i saxlanır. hash birtərəfli hesablamadır: paroldan hash almaq olur, hash-dən parolu geri oxumaq yox. girişdə yazılan parol eyni qayda ilə hesablanıb yoxlanır. hash-ə hər dəfə təsadüfi əlavə, salt qatılır, ona görə eyni parolların hash-ləri fərqli olur. baza oğurlansa belə, içində hazır parollar olmur, amma zəif parolu yenə də sınaya-sınaya tapmaq mümkündür.',
      en: 'the password itself is not stored, its hash is. a hash is a one-way calculation: you can get from the password to the hash, but you can’t read the password back out of the hash. at login, the typed password is calculated in the same way and checked. something random, the salt, is mixed into every hash, so equal passwords get different hashes. even if the database is stolen, there are no ready passwords in it, but a weak password can still be found by trying again and again.',
    },
    {
      az: 'adi qaydalar: parol ən azı 6 simvol, içində böyük və kiçik hərf, rəqəm və başqa bir işarə. bu, ayarlarda dəyişir. Identity e-poçtun həqiqətən sənin olduğunu özü yoxlamır, bunun üçün təsdiq məktubu ayrıca qurulur.',
      en: 'the usual rules: a password has at least 6 characters, with a capital and a small letter, a digit and some other sign. the settings can change that. Identity does not check by itself that an email address is really yours, a confirmation email has to be set up separately.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz qonaqları dəftərə yazır. nə baş verir?', en: 'nərgiz writes the guests into the book. what happens?' },
  choices: [
    {
      label: { az: 'yeni qonaq', en: 'a new guest' },
      mood: 'happy',
      says: { az: 'özümü də yazdım. birinci qaşıq mənimdir.', en: 'i wrote myself in, too. the first spoon is mine.' },
      example: house(services, ['POST /register\n{"email":"nergiz@404.example","password":"Kitchen-7"}'], 'POST /register\n{"email":"nergiz@404.example","password":"Kitchen-7"}\n-> 200'),
      meaning: {
        az: '200, body boşdur. nə action yazdıq, nə də SQL: `/register` endpoint-i `MapIdentityApi`-dən gəldi. (`.AddRoles` dördüncü hissədədir. ünvanlar və parollar uydurmadır.)',
        en: '200 with an empty body. we wrote no action and no SQL: the endpoint `/register` came from `MapIdentityApi`. (`.AddRoles` belongs to part four. the addresses and passwords are made up.)',
      },
      Picture: GoodPassword,
    },
    {
      label: { az: 'parol: `tea`', en: 'the password `tea`' },
      mood: 'furious',
      says: { az: 'bu parol deyil, sifarişdir!', en: 'that’s not a password, that’s an order!' },
      example: house(identityLines, ['POST /register\n{"email":"xezri@404.example","password":"tea"}'], 'POST /register\n{"email":"xezri@404.example","password":"tea"}\n-> 400 {\n  "type": "https://tools.ietf.org/html/rfc9110#section-15.5.1",\n  "title": "One or more validation errors occurred.",\n  "status": 400,\n  "errors": {\n    "PasswordTooShort": [\n      "Passwords must be at least 6 characters."\n    ],\n    "PasswordRequiresNonAlphanumeric": [\n      "Passwords must have at least one non alphanumeric character."\n    ],\n    "PasswordRequiresDigit": [\n      "Passwords must have at least one digit (\'0\'-\'9\')."\n    ],\n    "PasswordRequiresUpper": [\n      "Passwords must have at least one uppercase (\'A\'-\'Z\')."\n    ]\n  }\n}', { whole: true }),
      meaning: {
        az: 'dörd qayda pozulub, dördü də ayrıca yazılıb. dəftərə heç nə düşmədi.',
        en: 'four rules were broken, and each of them is listed. nothing went into the book.',
      },
      Picture: WeakPassword,
    },
    {
      label: { az: 'eyni e-poçt', en: 'the same email' },
      mood: 'smug',
      says: { az: 'noxud artıq yazılıb. biri bəsdir.', en: 'noxud is in the book already. one is enough.' },
      example: house(identityLines, ['POST /register\n{"email":"noxud@404.example","password":"Another-1"}'], 'POST /register\n{"email":"noxud@404.example","password":"Another-1"}\n-> 400 {\n  "type": "https://tools.ietf.org/html/rfc9110#section-15.5.1",\n  "title": "One or more validation errors occurred.",\n  "status": 400,\n  "errors": {\n    "DuplicateUserName": [\n      "Username \'noxud@404.example\' is already taken."\n    ]\n  }\n}', { whole: true }),
      meaning: {
        az: 'eyni adla iki istifadəçi olmur. bir şeyə də diqqət et: bu cavab kənar adama noxudun burada qeydiyyatda olduğunu deyir. bəzi saytlar bunu qəsdən gizlədir.',
        en: 'there can’t be two users with the same name. notice one more thing: this answer tells a stranger that noxud is registered here. some sites hide that on purpose.',
      },
      Picture: SameEmail,
    },
    {
      label: { az: 'dəftərə baxmaq', en: 'a look into the book' },
      mood: 'shocked',
      says: { az: 'mən bunu yazmamışam. bu nə dildədir?', en: 'i never wrote that. what language is this?' },
      example: house(peek + '\n\n' + twoHashes, ['GET /book', 'GET /hash'], 'GET /book\n-> 200 noxud@404.example | AQAAAAIAAYag…\nGET /hash\n-> 200 False Success', {}, [logout, peek + '\n\n' + twoHashes + '\n\n' + logout]),
      meaning: {
        az: 'bazada parol yox, hash var (ilk 12 işarəsini göstərdik). eyni parolun iki hash-i fərqli çıxdı, `False`: hər dəfə içinə təsadüfi əlavə, salt qatılır. yoxlama yenə alındı, `Success`. bu iki endpoint yalnız dərs üçündür, əsl saytda hash-i heç kimə göstərmə.',
        en: 'the database holds a hash and no password (we show its first 12 signs). two hashes of the same password came out different, `False`: something random, the salt, is mixed in every time. checking still worked, `Success`. these two endpoints are only for the lesson, on a real site don’t show a hash to anybody.',
      },
      Picture: Hashed,
    },
  ],
}

// ---- part 3 ----

const wrong = 'dolma: POST /login\n{"email":"noxud@404.example","password":"Cabbage-1"}'
const right = 'noxud: POST /login\n{"email":"noxud@404.example","password":"Chickpea-1"}'

const login: Part = {
  title: { az: 'giriş: cookie, yoxsa token?', en: 'login: a cookie or a token?' },
  paragraphs: [
    {
      az: 'HTTP yaddaşsızdır, server əvvəlki sorğunu xatırlamır. hər sorğuda parol göndərməmək üçün server girişdən sonra bir sübut verir, sən də onu sonrakı sorğularla göndərirsən.',
      en: 'HTTP has no memory, the server does not remember the request before. so that you don’t send your password every time, the server gives you a proof after the login, and you send it along with the next requests.',
    },
    {
      az: '`/login?useCookies=true` cookie verir: brauzer onu saxlayır və həmin sayta gedən sorğulara özü qoşur. Microsoft brauzer tətbiqləri üçün bunu tövsiyə edir. query olmasa, body-də access token gəlir. onu proqram özü saxlayır və `Authorization: Bearer …` header-ində göndərir, məsələn, telefon tətbiqi.',
      en: '`/login?useCookies=true` gives you a cookie: the browser keeps it and adds it by itself to requests that go to that site. Microsoft recommends this for apps in the browser. without the query, an access token comes in the body. a program, like a phone app, has to keep it and send it in the header `Authorization: Bearer …`.',
    },
    {
      az: 'cookie və ya token kimin əlindədirsə, server onu həmin adam sayır. ona görə hər ikisi parol kimi qorunur, sayt da HTTPS ilə işləyir. (bizim nümunələr yalnız öz kompüterimizdə, HTTP ilə işləyir.)',
      en: 'whoever holds the cookie or the token is that person to the server. so both are guarded like a password, and the site runs on HTTPS. (our examples run only on our own computer, with HTTP.)',
    },
    {
      az: 'parolu sınaya-sınaya tapmaq istəyənə qarşı lockout var: adi ayarda beş səhvdən sonra hesab 5 dəqiqə bağlanır. çıxış üçün hazır endpoint yoxdur, `/logout`-u özün yazırsan.',
      en: 'there is a lockout against somebody who tries to guess a password: with the usual settings, an account is closed for 5 minutes after five mistakes. there is no ready endpoint for leaving, you write `/logout` yourself.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri giriş masasının yanında fırlanır. nə istəyirsən?', en: 'xəzri is circling the login desk. what do you want?' },
  choices: [
    {
      label: { az: 'cookie ilə daxil ol', en: 'log in with a cookie' },
      mood: 'happy',
      says: { az: 'peçenye! …yeyilmir? onda niyə belə adlanır?', en: 'a cookie! …you can’t eat it? then why the name?' },
      example: house(identityLines, [noxudIn, 'noxud: GET /cash'], 'noxud: POST /login?useCookies=true\n{"email":"noxud@404.example","password":"Chickpea-1"}\n-> 200\nSet-Cookie: .AspNetCore.Identity.Application=CfDJ8…; path=/; samesite=lax; httponly\nnoxud: GET /cash\n-> 200 42 manat', { headers: ['Set-Cookie'] }),
      meaning: {
        az: 'ikinci sorğuda parol yoxdur, cookie-ni client özü göndərdi. `httponly`: səhifədəki JavaScript onu oxuya bilmir. `samesite=lax`: başqa saytdan göndərilən `POST`-a brauzer bu cookie-ni qoşmur, bu da CSRF-ə qarşı kömək edir. `GET` linkində isə qoşur, ona görə `GET` heç nə dəyişməməlidir. (cookie-nin uzun dəyərini `…` ilə qısaltdıq, bitmə tarixini çıxardıq.)',
        en: 'there is no password in the second request, the client sent the cookie by itself. `httponly`: the JavaScript of the page can’t read it. `samesite=lax`: the browser does not add this cookie to a `POST` from another site, which helps against CSRF. it does add it to a `GET` link, so a `GET` must not change anything. (we shortened the long value of the cookie with a `…` and took out the date on which it ends.)',
      },
      Picture: GetsCookie,
    },
    {
      label: { az: 'token ilə daxil ol', en: 'log in with a token' },
      mood: 'smug',
      says: { az: 'bunu cibimə qoyum? yox, bu dəfə qaytarıram.', en: 'shall i pocket this one? no, you get it back this time.' },
      example: house(identityLines, [right, 'noxud: GET /cash', 'noxud: GET /cash\nAuthorization: Bearer {token}'], 'noxud: POST /login\n{"email":"noxud@404.example","password":"Chickpea-1"}\n-> 200 {\n  "tokenType": "Bearer",\n  "accessToken": "CfDJ8…",\n  "expiresIn": 3600,\n  "refreshToken": "CfDJ8…"\n}\nnoxud: GET /cash\n-> 401\nnoxud: GET /cash\nAuthorization: Bearer {token}\n-> 200 42 manat', { whole: true }),
      meaning: {
        az: 'token-i heç kim avtomatik qoşmur: header-siz 401, header ilə 200. token 3600 saniyə, yəni bir saat yaşayır, sonra `refreshToken` ilə `/refresh`-dən təzəsi alınır. (`{token}` yerində əsl token göndərildi.)',
        en: 'nobody adds a token by itself: without the header it is a 401, with it a 200. the token lives for 3600 seconds, one hour, and then the `refreshToken` gets you a new one from `/refresh`. (the real token was sent in the place of `{token}`.)',
      },
      Picture: GetsToken,
    },
    {
      label: { az: 'parolu təxmin et', en: 'guess the password' },
      mood: 'shocked',
      says: { az: 'dolma beş dəfə səhv yazdı, noxud bayırda qaldı!', en: 'dolma got it wrong five times, now noxud is locked out!' },
      example: house(identityLines, [wrong, wrong, wrong, wrong, wrong, right], 'dolma: POST /login\n{"email":"noxud@404.example","password":"Cabbage-1"}\n-> 401 {"type":"https://tools.ietf.org/html/rfc9110#section-15.5.2","title":"Unauthorized","status":401,"detail":"Failed"}\ndolma: POST /login\n{"email":"noxud@404.example","password":"Cabbage-1"}\n-> 401 {"type":"https://tools.ietf.org/html/rfc9110#section-15.5.2","title":"Unauthorized","status":401,"detail":"Failed"}\ndolma: POST /login\n{"email":"noxud@404.example","password":"Cabbage-1"}\n-> 401 {"type":"https://tools.ietf.org/html/rfc9110#section-15.5.2","title":"Unauthorized","status":401,"detail":"Failed"}\ndolma: POST /login\n{"email":"noxud@404.example","password":"Cabbage-1"}\n-> 401 {"type":"https://tools.ietf.org/html/rfc9110#section-15.5.2","title":"Unauthorized","status":401,"detail":"Failed"}\ndolma: POST /login\n{"email":"noxud@404.example","password":"Cabbage-1"}\n-> 401 {"type":"https://tools.ietf.org/html/rfc9110#section-15.5.2","title":"Unauthorized","status":401,"detail":"LockedOut"}\nnoxud: POST /login\n{"email":"noxud@404.example","password":"Chickpea-1"}\n-> 401 {"type":"https://tools.ietf.org/html/rfc9110#section-15.5.2","title":"Unauthorized","status":401,"detail":"LockedOut"}'),
      meaning: {
        az: 'beşinci səhv hesabı bağladı, ona görə altıncı sorğuda düzgün parol da kömək etmədi. `Failed` isə parolun, yoxsa e-poçtun səhv olduğunu demir.',
        en: 'the fifth mistake closed the account, so in the sixth request even the right password did not help. and `Failed` doesn’t say whether it was the password or the email that was wrong.',
      },
      Picture: LockedOut,
    },
    {
      label: { az: 'çıx', en: 'log out' },
      mood: 'loving',
      says: { az: 'külək kimi gəldim, külək kimi də getdim.', en: 'i came like the wind, and i leave like the wind.' },
      example: house(logout, [noxudIn, 'noxud: POST /logout', 'noxud: GET /cash'], 'noxud: POST /login?useCookies=true\n{"email":"noxud@404.example","password":"Chickpea-1"}\n-> 200\nnoxud: POST /logout\n-> 200\nnoxud: GET /cash\n-> 401'),
      meaning: {
        az: '`SignOutAsync` client-ə cookie-ni silməyi deyir. amma serverdə heç nə ləğv olunmur: kimsə cookie-ni əvvəlcədən köçürübsə, o surət vaxtı bitənə qədər işləyə bilər. access token də belədir, onu proqram özü atmalıdır.',
        en: '`SignOutAsync` tells the client to delete the cookie. but nothing is cancelled on the server: if somebody copied the cookie before, the copy can work until its time is over. an access token is the same, the program itself has to throw it away.',
      },
      Picture: LogsOut,
    },
  ],
}

// ---- part 4 ----

const plainEmpty = emptyCash.replace('    [Authorize(Roles = "Boss")]\n', '')

const rolesPart: Part = {
  title: { az: 'rol: hər daxil olan müdir deyil', en: 'roles: not everybody inside is the boss' },
  paragraphs: [
    {
      az: 'rol istifadəçi qrupunun adıdır, məsələn, `Boss`. `[Authorize(Roles = "Boss")]` qapıçıya deyir: daxil olmaq bəs etmir, bu rol da lazımdır.',
      en: 'a role is the name of a group of users, like `Boss`. `[Authorize(Roles = "Boss")]` tells the guard: being logged in is not enough, this role is needed as well.',
    },
    {
      az: 'etiketlər toplanır. class-ın üstündə `[Authorize]`, action-ın üstündə `[Authorize(Roles = "Boss")]` varsa, hər ikisi ödənməlidir. yaxşı vərdiş: class-ı bağla, daha sərt qaydanı ayrı-ayrı action-lara yaz.',
      en: 'the attributes add up. with `[Authorize]` above the class and `[Authorize(Roles = "Boss")]` above an action, both must be met. a good habit: close the class, and write the stricter rule on single actions.',
    },
    {
      az: 'rollar üçün `.AddRoles<IdentityRole>()` lazımdır. rolu qonaq özü seçmir, onu server verir: `users.AddToRoleAsync(lale, "Boss")`. adı hər yerdə eyni yaz: `Boss` və `boss` adətən eyni rol sayılmır.',
      en: 'roles need `.AddRoles<IdentityRole>()`. guests don’t choose their own role, the server gives it: `users.AddToRoleAsync(lale, "Boss")`. write the name the same everywhere: `Boss` and `boss` usually don’t count as the same role.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud kassanı boşaltmaq istəyir. qapıda kim durub?', en: 'noxud wants to empty the cash box. who is at the door?' },
  choices: [
    {
      label: { az: 'noxud özü', en: 'noxud, of course' },
      mood: 'crying',
      says: { az: 'direktoram dedim! “tanıyırıq, yox” dedilər!', en: 'i said i’m the director! they said “we know you, and no”!' },
      example: house(emptyCash, [noxudIn, 'noxud: DELETE /cash'], 'noxud: POST /login?useCookies=true\n{"email":"noxud@404.example","password":"Chickpea-1"}\n-> 200\nnoxud: DELETE /cash\n-> 403'),
      meaning: {
        az: '403: server noxudu tanıyır, amma onun `Boss` rolu yoxdur. yenidən daxil olmaq kömək etməz.',
        en: '403: the server knows noxud, but they don’t have the role `Boss`. logging in again would not help.',
      },
      Picture: NoxudEmpties,
    },
    {
      label: { az: 'lalə', en: 'lalə' },
      mood: 'shocked',
      says: { az: 'müdir laləymiş?! mənə niyə deməyiblər?', en: 'lalə is the boss?! why did nobody tell me?' },
      example: house(emptyCash, [laleIn, 'lale: DELETE /cash'], 'lale: POST /login?useCookies=true\n{"email":"lale@404.example","password":"Tea-404!"}\n-> 200\nlale: DELETE /cash\n-> 204'),
      meaning: {
        az: '`AddToRoleAsync` laləyə `Boss` rolunu vermişdi (“bütün fayl”-da var), ona görə action işlədi və 204 qayıtdı. (dərsdə əsl kassa yoxdur, `TakeAll` yalnız 204 qaytarır.)',
        en: '`AddToRoleAsync` had given lalə the role `Boss` (it is in “the whole file”), so the action ran and a 204 came back. (there is no real cash box in this lesson, `TakeAll` only returns the 204.)',
      },
      Picture: LaleEmpties,
    },
    {
      label: { az: 'adsız qonaq', en: 'a nameless guest' },
      mood: 'smug',
      says: { az: 'bunu heç tanımırlar. mən hələ məşhuram!', en: 'they don’t even know this one. at least i’m famous!' },
      example: house(emptyCash, ['DELETE /cash'], 'DELETE /cash\n-> 401'),
      meaning: {
        az: '401, 403 yox: rolu soruşmaq üçün əvvəl adamı tanımaq lazımdır.',
        en: 'a 401 and not a 403: before anybody can ask about a role, they have to know who it is.',
      },
      Picture: NobodyEmpties,
    },
    {
      label: { az: 'noxud, rol yazılmayıb', en: 'noxud, and no role is asked' },
      mood: 'happy',
      says: { az: 'açıqdır! kassa boşdur, kələm doludur!', en: 'it’s open! the cash is gone, the cabbage is here!' },
      example: house(cashTop + readCash + '\n\n' + plainEmpty, [noxudIn, 'noxud: DELETE /cash'], 'noxud: POST /login?useCookies=true\n{"email":"noxud@404.example","password":"Chickpea-1"}\n-> 200\nnoxud: DELETE /cash\n-> 204', {}, [emptyCash, plainEmpty]),
      meaning: {
        az: 'class-ın üstündəki `[Authorize]` yalnız “daxil olub?” soruşur. qeydiyyatdan keçən hər kəs kassanı boşalda bilərdi.',
        en: 'the `[Authorize]` above the class only asks “logged in?”. anybody who registers could empty the cash box.',
      },
      Picture: NoRole,
    },
  ],
}

// ---- part 5 ----

const leakOrder = getOrder.replace(' || order.OwnerId != MyId', '')

const mine: Part = {
  title: { az: 'yalnız öz sifarişin', en: 'only your own order' },
  paragraphs: [
    {
      az: 'rol “nə etmək olar?” sualına cavab verir. bir sual da qalır: “kiminkini?” noxud sifarişlərə baxa bilər, amma yalnız özününkülərə. bunu `[Authorize]` bilmir, çünki sifarişin kimə aid olduğu bazada yazılıb. yoxlamanı action-da özün yazırsan.',
      en: 'a role answers “what may you do?”. one more question is left: “whose?” noxud may look at orders, but only at their own. an `[Authorize]` can’t know this, because the owner of an order is written in the database. you write this check yourself, in the action.',
    },
    {
      az: 'kim olduğunu controller-də `User` deyir. içində claim-lər var: istifadəçi haqqında kiçik məlumatlar. `User.FindFirstValue(ClaimTypes.NameIdentifier)` onun id-sini verir. koddakı `MyId` məhz budur, onu controller-də özümüz yazmışıq. bu dəyər cookie və ya token-dən gəlir, onu server yaradıb, qonaq dəyişə bilmir.',
      en: 'in a controller, `User` tells who it is. it holds claims: small facts about the user. `User.FindFirstValue(ClaimTypes.NameIdentifier)` gives the user’s id. `MyId` in the code is exactly this, a property that we wrote in the controller. this value comes from the cookie or the token, the server made it, and a guest can’t change it.',
    },
    {
      az: 'ünvandakı nömrəni isə hər kəs dəyişə bilər: `/orders/2` yerinə `/orders/1` yazmaq bir saniyəlik işdir. yad sifariş üçün 404 qaytarırıq: 403 “belə sifariş var, amma sənin deyil” deyərdi, bu da artıq məlumatdır.',
      en: 'but anybody can change the number in the address: it takes a second to write `/orders/1` in the place of `/orders/2`. for somebody else’s order we return a 404: a 403 would say “there is such an order, but it isn’t yours”, and that is already information.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma sifariş dəftərini yastıq edib. noxud nəyi açır?', en: 'dolma uses the order book as a pillow. what does noxud open?' },
  choices: [
    {
      label: { az: 'öz sifarişini', en: 'their own order' },
      mood: 'sleepy',
      says: { az: 'kələm.', en: 'cabbage.' },
      example: house(getOrder, [noxudIn, 'noxud: GET /orders/2'], 'noxud: POST /login?useCookies=true\n{"email":"noxud@404.example","password":"Chickpea-1"}\n-> 200\nnoxud: GET /orders/2\n-> 200 {"id":2,"what":"cabbage","ownerId":"noxud-2"}'),
      meaning: {
        az: 'sifarişin `ownerId`-si `noxud-2`-dir, `MyId` də elədir. (Identity adətən uzun id yaradır, nümunədə qısasını özümüz verdik.)',
        en: 'the `ownerId` of the order is `noxud-2`, and so is `MyId`. (Identity usually makes long ids, we gave short ones for the example.)',
      },
      Picture: OwnOrder,
    },
    {
      label: { az: 'lalənin sifarişini', en: 'lalə’s order' },
      mood: 'calm',
      says: { az: 'yoxdur.', en: 'none.' },
      example: house(getOrder, [noxudIn, 'noxud: GET /orders/1'], 'noxud: POST /login?useCookies=true\n{"email":"noxud@404.example","password":"Chickpea-1"}\n-> 200\nnoxud: GET /orders/1\n-> 404 {"type":"https://tools.ietf.org/html/rfc9110#section-15.5.5","title":"Not Found","status":404}'),
      meaning: {
        az: 'sifariş var, amma sahibi `lale-1`-dir. noxud üçün cavab, olmayan sifarişin cavabı ilə eynidir. (`traceId`-ni çıxarmışıq.)',
        en: 'the order exists, but its owner is `lale-1`. noxud gets the same answer as for an order that is not there. (we took out the `traceId`.)',
      },
      Picture: NotYours,
    },
    {
      label: { az: 'eynisini, yoxlama yoxdur', en: 'the same, without the check' },
      mood: 'shocked',
      says: { az: 'oxudu!', en: 'peeked!' },
      example: house(leakOrder, [noxudIn, 'noxud: GET /orders/1'], 'noxud: POST /login?useCookies=true\n{"email":"noxud@404.example","password":"Chickpea-1"}\n-> 200\nnoxud: GET /orders/1\n-> 200 {"id":1,"what":"tea","ownerId":"lale-1"}', {}, [getOrder, leakOrder]),
      meaning: {
        az: 'noxud düz daxil olub, `[Authorize]` də yerindədir, amma yad sifariş oxundu. bu səhv “broken access control” adlanır və web tətbiqlərində çox rast gəlinir.',
        en: 'noxud logged in properly, and the `[Authorize]` is there, but somebody else’s order was read. this mistake is called “broken access control”, and web apps often have it.',
      },
      Picture: Leak,
    },
    {
      label: { az: 'bütün siyahını', en: 'the whole list' },
      mood: 'happy',
      says: { az: 'bir.', en: 'one.' },
      example: house(getOrders, [noxudIn, 'noxud: GET /orders'], 'noxud: POST /login?useCookies=true\n{"email":"noxud@404.example","password":"Chickpea-1"}\n-> 200\nnoxud: GET /orders\n-> 200 [{"id":2,"what":"cabbage","ownerId":"noxud-2"}]'),
      meaning: {
        az: 'bazada iki sifariş var, noxuda biri gəldi: `Where` siyahını sahibinə görə süzür. yoxlama təkcə “biri” üçün yox, siyahı üçün də lazımdır.',
        en: 'there are two orders in the database, and noxud got one: the `Where` filters the list by owner. the list needs the check just as much as the single order.',
      },
      Picture: OnlyMine,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'librarian', idea: 'questions',
    question: { az: 'kitabxanada oxucu biletini göstərirsən, işçi şəklinə baxıb səni tanıyır. bu hansıdır?', en: 'in a library you show your card, and the librarian checks that it is you. which one is this?' },
    options: [same('authentication'), same('authorization'), same('hash'), same('lockout')],
    explanation: {
      az: 'sual “kimsən?” idi. nadir kitablar otağına girməyə icazən olub-olmadığı isə authorization-dır.',
      en: 'the question was “who are you?”. whether you may enter the room with the rare books is authorization.',
    },
  },
  {
    kind: 'choice', id: 'student-grades', idea: 'questions',
    question: { az: 'tələbə daxil olub və yalnız müəllimlərə açıq action-ı çağırır. qapıçı hansı kodu qaytarır?', en: 'a student is logged in and calls an action that is only for teachers. which code does the guard return?' },
    options: [same('403'), same('401'), same('201'), same('204')],
    explanation: {
      az: 'server tələbəni tanıyır, çatmayan icazədir. 401 “səni tanımıram” demək olardı.',
      en: 'the server knows the student, what is missing is the permission. a 401 would mean “i don’t know you”.',
    },
  },
  {
    kind: 'choice', id: 'stored-password', idea: 'book',
    question: { az: 'Identity istifadəçinin parolunu bazada necə saxlayır?', en: 'how does Identity store a user’s password in the database?' },
    options: [
      { az: 'hash kimi, içində təsadüfi salt ilə', en: 'as a hash with a random salt in it' },
      { az: 'yazıldığı kimi, ayrıca cədvəldə', en: 'just as it was typed, in another table' },
      { az: 'saxlamır, hər dəfə e-poçtla göndərir', en: 'not at all, it is emailed every time' },
      { az: 'tərsinə çevrilmiş hərflərlə', en: 'with its letters turned around' },
    ],
    explanation: {
      az: 'hash-dən parolu geri oxumaq olmur, salt isə eyni parolların hash-lərini fərqli edir.',
      en: 'the password can’t be read back out of a hash, and the salt makes the hashes of equal passwords different.',
    },
  },
  {
    kind: 'choice', id: 'token-forgotten', idea: 'login',
    question: { az: 'telefon tətbiqi `/login`-dən access token aldı, amma sonrakı sorğu 401 verdi. ən çox ehtimal olunan səbəb hansıdır?', en: 'a phone app got an access token from `/login`, but its next request gives a 401. what is the most likely reason?' },
    options: [
      { az: 'token `Authorization` header-ində göndərilməyib', en: 'the token was not sent in the header `Authorization`' },
      { az: 'token yalnız bir sorğu üçün keçərlidir', en: 'a token is only valid for one request' },
      { az: 'istifadəçinin `Boss` rolu yoxdur', en: 'the user does not have the role `Boss`' },
      { az: 'server cookie-ni silib', en: 'the server has deleted the cookie' },
    ],
    explanation: {
      az: 'cookie-dən fərqli olaraq, token-i heç kim avtomatik qoşmur. rol çatmasaydı, 403 olardı.',
      en: 'unlike a cookie, a token is not added by itself. a missing role would be a 403.',
    },
  },
  {
    kind: 'choice', id: 'two-attributes', idea: 'roles',
    question: { az: 'class-ın üstündə `[Authorize]`, `Delete` action-ının üstündə `[Authorize(Roles = "Teacher")]` var. `Delete`-i kim çağıra bilər?', en: 'there is `[Authorize]` above the class and `[Authorize(Roles = "Teacher")]` above the action `Delete`. who can call `Delete`?' },
    options: [
      { az: 'daxil olmuş və `Teacher` rolu olan istifadəçi', en: 'a user who is logged in and has the role `Teacher`' },
      { az: 'daxil olmuş hər kəs, çünki class-ın qaydası əsasdır', en: 'anybody logged in, the rule of the class wins' },
      { az: 'hər kəs, iki etiket bir-birini ləğv edir', en: 'anybody, two attributes cancel each other' },
      { az: 'heç kim, iki etiket yazmaq olmaz', en: 'nobody, you can’t write two attributes' },
    ],
    explanation: { az: 'etiketlər toplanır: hər ikisi ödənməlidir.', en: 'the attributes add up: both of them have to be met.' },
  },
  {
    kind: 'choice', id: 'other-letter', idea: 'own',
    question: { az: 'daxil olmuş istifadəçi `/letters/7` yerinə `/letters/8` yazdı və yad məktubu oxudu. nə çatmır?', en: 'a logged-in user wrote `/letters/8` in the place of `/letters/7` and read somebody else’s letter. what is missing?' },
    options: [
      { az: 'action-da məktubun sahibini yoxlamaq', en: 'a check of the letter’s owner in the action' },
      { az: 'daha uzun parol', en: 'a longer password' },
      { az: 'class-ın üstündə `[Authorize]`', en: 'an `[Authorize]` above the class' },
      { az: '`/logout` endpoint-i', en: 'an endpoint `/logout`' },
    ],
    explanation: {
      az: 'istifadəçi onsuz da daxil olub, ona görə `[Authorize]` onu saxlamazdı. məktubun sahibi bazadadır, onu action müqayisə etməlidir.',
      en: 'the user is logged in anyway, so an `[Authorize]` would not stop them. the owner of the letter is in the database, and the action has to compare.',
    },
  },
  {
    kind: 'choice', id: 'who-am-i', idea: 'own',
    question: { az: 'yeni məktubun sahibinin id-sini haradan götürmək olar?', en: 'where should the owner’s id of a new letter come from?' },
    options: [
      { az: 'controller-dəki `User`-in claim-lərindən', en: 'from the claims of `User` in the controller' },
      { az: 'JSON body-dəki `ownerId` sahəsindən', en: 'from the field `ownerId` in the JSON body' },
      { az: 'ünvandakı `?owner=` query-sindən', en: 'from the query `?owner=` in the address' },
      { az: 'səhifədəki gizli forma xanasından', en: 'from a hidden form field on the page' },
    ],
    explanation: {
      az: 'body, query və xananı qonaq özü yazır, istədiyi id-ni göndərə bilər. claim-lər isə serverin verdiyi sübutdan oxunur.',
      en: 'a guest writes the body, the query and the field, and can send any id. the claims are read from the proof that the server gave.',
    },
  },
  {
    kind: 'choice', id: 'new-controller', idea: 'questions',
    question: { az: 'yeni `SalaryController` yazdın, üstünə heç bir qayda yazmadın, başqa ayar da yoxdur. onu kim aça bilər?', en: 'you wrote a new `SalaryController` with no rule above it, and there are no other settings. who can open it?' },
    options: [
      { az: 'hər kəs, daxil olmayan da', en: 'everybody, even without a login' },
      { az: 'yalnız daxil olmuş istifadəçilər', en: 'only users who are logged in' },
      { az: 'yalnız `Boss` rolu olanlar', en: 'only users with the role `Boss`' },
      { az: 'heç kim, qayda yazılana qədər', en: 'nobody, until there is a rule' },
    ],
    explanation: { az: '`[Authorize]` yazılmayan qapı açıqdır və heç bir xəta çıxmır.', en: 'a door without `[Authorize]` is open, and there is no error.' },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-codes', idea: 'questions',
    question: { az: '401 ilə 403-ün fərqi nədir?', en: 'what is the difference between 401 and 403?' },
    options: [
      { az: '401: tanımıram. 403: tanıyıram, icazən yoxdur', en: '401: i don’t know you. 403: i know you, but no' },
      { az: '401: parol zəifdir. 403: parol səhvdir', en: '401: a weak password. 403: a wrong password' },
      { az: '401: ünvan yoxdur. 403: server xarabdır', en: '401: no such address. 403: a broken server' },
    ],
    explanation: { az: '401-də daxil olmaq kömək edə bilər, 403-də yox.', en: 'logging in may help with a 401, but not with a 403.' },
  },
  {
    kind: 'choice', id: 'k-own-system', idea: 'book',
    question: { az: 'niyə parol sistemini özün yazmırsan, Identity işlədirsən?', en: 'why do you use Identity and don’t write a password system yourself?' },
    options: [
      { az: 'bu işdə kiçik səhv böyük ziyan vurur', en: 'a small mistake here does great harm' },
      { az: 'C#-da mətn müqayisə etmək olmur', en: 'you can’t compare texts in C#' },
      { az: 'Identity-də heç vaxt səhv olmur', en: 'Identity never has any mistakes' },
    ],
    explanation: { az: 'hash, salt, lockout və token-lər artıq oradadır. sən onu düzgün qoşursan və yeniləyirsən.', en: 'hashes, salt, lockout and tokens are already in there. your job is to connect it correctly and keep it up to date.' },
  },
  {
    kind: 'choice', id: 'k-cookie', idea: 'login',
    question: { az: 'brauzerdə cookie ilə token-in əsas fərqi nədir?', en: 'in a browser, what is the main difference between the cookie and the token?' },
    options: [
      { az: 'cookie-ni brauzer özü göndərir, token-i sənin kodun', en: 'the browser sends the cookie itself, your code sends the token' },
      { az: 'cookie-nin içində parol var, token-in içində yox', en: 'there is a password in the cookie, but not in the token' },
      { az: 'cookie oğurlansa, heç nə olmur', en: 'nothing happens when a cookie is stolen' },
    ],
    explanation: { az: 'hər ikisi sübutdur: kimin əlindədirsə, server onu həmin istifadəçi sayır.', en: 'both are a proof: whoever holds it is that user to the server.' },
  },
  {
    kind: 'choice', id: 'k-role-or-owner', idea: 'own',
    question: { az: '`[Authorize(Roles = "Guest")]` yazdın. noxud lalənin sifarişini oxuya bilər?', en: 'you wrote `[Authorize(Roles = "Guest")]`. can noxud read lalə’s order?' },
    options: [
      { az: 'hər ikisi `Guest`-dirsə, bəli: sahibi yoxlanmır', en: 'if both are a `Guest`, yes: nobody checks the owner' },
      { az: 'xeyr, rol sifarişin sahibini də yoxlayır', en: 'no, a role checks the owner of the order as well' },
      { az: 'xeyr, sifarişi yalnız `Boss` oxuya bilir', en: 'no, only a `Boss` can read orders' },
    ],
    explanation: { az: 'rol qrupdur. “kimindir?” sualını action bazadan yoxlayır.', en: 'a role is a group. the question “whose is it?” is checked by the action, with the database.' },
  },
]

// ---- mistakes ----

const trusting = addOrder.replace('OwnerId = MyId', 'OwnerId = input.OwnerId')
const onlyFirst = cashTop.replace('[Authorize]\n', '') + readCash.replace('    [HttpGet]', '    [Authorize]\n    [HttpGet]') + '\n\n    [HttpGet("history")]\n    public string History() => "monday: 42 manat";\n}'
const bothClosed = cashTop + readCash + '\n\n    [HttpGet("history")]\n    public string History() => "monday: 42 manat";\n}'
const onLale = 'noxud: POST /orders\n{"what":"40 cakes","ownerId":"lale-1"}'

export const lesson: Lesson = {
  mainIdea: {
    az: 'authentication “kimsən?”, authorization “buna icazən var?” sualıdır. qeydiyyatı, parol hash-ini və girişi Identity görür, qaydaları isə sən yazırsan: kim girə bilər, hansı rol lazımdır, məlumat kimindir.',
    en: 'authentication asks “who are you?”, authorization asks “are you allowed to?”. Identity does the registration, the password hashes and the login, and you write the rules: who may come in, which role is needed, and whose data it is.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'lale', right: 'kamran' },
    Props: DoorProps,
    shots: [
      { seconds: 2, speaker: 'noxud', text: { az: 'mən laləyəm. kassanı aç!', en: 'i am lalə. open the cash box!' }, moods: { noxud: 'smug', kamran: 'calm', lale: 'furious' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'ola bilər. parol?', en: 'could be. password?' }, moods: { kamran: 'smug', noxud: 'shocked', lale: 'calm' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'parol… mə-ə-ə?', en: 'the password is… meh-eh-eh?' }, moods: { noxud: 'happy', kamran: 'furious', lale: 'smug' } },
      { seconds: 1.8, speaker: 'lale', text: { az: 'lalə mənəm! məni tanıyırsan!', en: 'i am lalə! you know me!' }, moods: { lale: 'furious', kamran: 'calm', noxud: 'shocked' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'o da belə dedi. parol?', en: 'that’s what the goat said. password?' }, moods: { kamran: 'smug', lale: 'crying', noxud: 'happy' } },
    ],
  },
  parts: [twoQuestions, book, login, rolesPart, mine],
  mistakes: [
    {
      title: { az: 'yeni action-ı bağlamağı unutmaq', en: 'forgetting to close a new action' },
      wrong: house(onlyFirst, ['GET /cash', 'GET /cash/history'], 'GET /cash\n-> 401\nGET /cash/history\n-> 200 monday: 42 manat', {}, [cash, onlyFirst]),
      right: house(bothClosed, ['GET /cash', 'GET /cash/history'], 'GET /cash\n-> 401\nGET /cash/history\n-> 401', {}, [cash, bothClosed]),
      why: {
        az: 'etiket bir action-ın üstündə idi, sonradan yazılan `History` açıq qaldı. class-ın üstünə yaz: onda yeni action-lar da əvvəldən bağlı olur.',
        en: 'the attribute was above one action, and `History`, which was written later, stayed open. write it above the class: then new actions are born closed.',
      },
    },
    {
      title: { az: 'sahibin id-sini body-dən götürmək', en: 'taking the owner’s id from the body' },
      wrong: house(trusting, [noxudIn, onLale], 'noxud: POST /login?useCookies=true\n{"email":"noxud@404.example","password":"Chickpea-1"}\n-> 200\nnoxud: POST /orders\n{"what":"40 cakes","ownerId":"lale-1"}\n-> 200 {"id":3,"what":"40 cakes","ownerId":"lale-1"}', {}, [addOrder, trusting]),
      right: house(addOrder, [noxudIn, onLale], 'noxud: POST /login?useCookies=true\n{"email":"noxud@404.example","password":"Chickpea-1"}\n-> 200\nnoxud: POST /orders\n{"what":"40 cakes","ownerId":"lale-1"}\n-> 200 {"id":3,"what":"40 cakes","ownerId":"noxud-2"}'),
      why: {
        az: 'noxud qırx tortu lalənin adına yazdırdı. body-ni qonaq yazır, ona görə “mən kiməm” sualının cavabı oradan yox, `User`-dən gəlir. `NewOrder`-dən `OwnerId`-ni tamam silmək daha da yaxşıdır.',
        en: 'noxud put forty cakes on lalə’s bill. the body is written by the guest, so the answer to “who am i” comes from `User` and not from there. taking `OwnerId` out of `NewOrder` completely is even better.',
      },
    },
    {
      title: { az: '`AddRoles` unudulub', en: 'forgetting `AddRoles`' },
      wrong: house(services.replace(roleLine, ''), ['GET /menu'], 'Unhandled exception. System.InvalidOperationException: No service for type \'Microsoft.AspNetCore.Identity.RoleManager`1[Microsoft.AspNetCore.Identity.IdentityRole]\' has been registered.', {}, [roleLine, '']),
      right: house(services, ['GET /menu'], 'GET /menu\n-> 200 tea, cocoa'),
      why: {
        az: 'proqram açılanda `Boss` rolunu yaratmaq istəyir, amma service container-də `RoleManager` yoxdur. onu `.AddRoles<IdentityRole>()` qoşur.',
        en: 'when the program starts, it wants to make the role `Boss`, but there is no `RoleManager` in the service container. `.AddRoles<IdentityRole>()` puts it there.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'authentication: kimsən? alınmasa, 401', en: 'authentication: who are you? if it fails, 401' },
      { az: 'authorization: icazən var? yoxdursa, 403', en: 'authorization: are you allowed? if not, 403' },
      { az: '`[Authorize]` yazılmayan qapı açıqdır', en: 'a door without `[Authorize]` is open' },
      { az: 'parol sistemini özün yazma, Identity işlət: o, hash saxlayır', en: 'don’t write your own password system, use Identity: it stores hashes' },
      { az: 'brauzer üçün cookie, başqa proqramlar üçün `Authorization: Bearer`', en: 'a cookie for the browser, `Authorization: Bearer` for other programs' },
      { az: '`[Authorize(Roles = "Boss")]` rolu yoxlayır, sahibi yox', en: '`[Authorize(Roles = "Boss")]` checks the role, not the owner' },
      { az: '“bu mənimdir?” sualını action-da, `User`-in id-si ilə yoxla', en: 'check “is this mine?” in the action, with the id from `User`' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: 'qapıda nə baş verir? hər vəziyyəti cavabı ilə birləşdir.', en: 'what happens at the door? match every situation with its answer.' },
    pairs: [
      [{ az: 'adsız qonaq bağlı qapıda', en: 'a nameless guest at a closed door' }, same('401')],
      [{ az: 'tanış qonaq, rolu çatmır', en: 'a known guest without the right role' }, same('403')],
      [{ az: 'yad sifarişin nömrəsi yazılıb', en: 'the number of somebody else’s order' }, { az: 'action sahibinə baxır, 404', en: 'the action looks at the owner, 404' }],
      [{ az: 'beş dəfə səhv parol', en: 'a wrong password, five times' }, same('lockout')],
      [{ az: 'dəftərdə parolun yeri', en: 'the password’s place in the book' }, same('hash')],
      [{ az: 'telefon tətbiqinin sübutu', en: 'the proof of a phone app' }, same('`Authorization: Bearer …`')],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: use Identity to secure a web API backend', url: 'https://learn.microsoft.com/en-us/aspnet/core/security/authentication/identity-api-authorization?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: configure ASP.NET Core Identity', url: 'https://learn.microsoft.com/en-us/aspnet/core/security/authentication/identity-configuration?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: introduction to authorization', url: 'https://learn.microsoft.com/en-us/aspnet/core/security/authorization/introduction?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: role-based authorization', url: 'https://learn.microsoft.com/en-us/aspnet/core/security/authorization/roles?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: resource-based authorization', url: 'https://learn.microsoft.com/en-us/aspnet/core/security/authorization/resourcebased?view=aspnetcore-10.0' },
    { title: 'MDN: 401 Unauthorized', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/401' },
  ],
}
