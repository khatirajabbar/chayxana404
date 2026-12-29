import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import { program } from '../../aspnet-core-fundamentals/teaHouseServer'
import { apiOn } from '../apiHouse'
import {
  Apostrophe, BecomesTag, BossMay, FailsClosed, FailsOpen, FirstThree, KnownCard, LastFour, Leaks, LockProps, NextThree, NoButton, NoRule,
  Parameter, PlainName, PlainText, RoleRule, StaysText, TellsAll, TellsNothing, TellsPolitely,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })
const list = (code: string): Example => ({ language: 'text', code })

const run = apiOn(4104)

// ---- a login for part 2, without passwords: only for these examples ----

const cardUsings = 'using System.Security.Claims;\nusing Microsoft.AspNetCore.Authentication;\n'
const cardServices = `// Only for this example: whoever visits /enter/lale gets the card
// of lale, without a password. A real site uses Identity.
builder.Services.AddAuthentication("card").AddCookie("card", options =>
{
    options.Events.OnRedirectToLogin = context =>
    {
        context.Response.StatusCode = 401;
        return Task.CompletedTask;
    };
    options.Events.OnRedirectToAccessDenied = context =>
    {
        context.Response.StatusCode = 403;
        return Task.CompletedTask;
    };
});
builder.Services.AddAuthorization();
`
const enter = `app.MapGet("/enter/{name}", async (string name, HttpContext context) =>
{
    var claims = new List<Claim> { new Claim(ClaimTypes.Name, name) };
    if (name == "lale")
    {
        claims.Add(new Claim(ClaimTypes.Role, "Boss"));
    }
    var card = new ClaimsIdentity(claims, "card");
    await context.SignInAsync("card", new ClaimsPrincipal(card));
});`
const withCard = (shown: string, requests: string[], prints: string) =>
  run(program(shown + '\n\n' + enter, cardServices), requests, prints, { usings: cardUsings, shown })

// ---- a small database for part 3 ----

const dataUsings = '#:package Microsoft.EntityFrameworkCore.Sqlite@10.0.16\nusing Microsoft.EntityFrameworkCore;\n'
const dataServices = 'builder.Services.AddDbContext<TeaHouse>(options =>\n    options.UseSqlite("Data Source=tea.db"));\n'
const fill = `// Only for these examples: every start begins with the same drinks.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<TeaHouse>();
    db.Database.EnsureDeleted();
    db.Database.EnsureCreated();
    db.Drinks.Add(new Drink { Name = "tea", Price = 2 });
    db.Drinks.Add(new Drink { Name = "noxud's cocoa", Price = 4 });
    db.Drinks.Add(new Drink { Name = "secret recipe", Secret = true });
    db.SaveChanges();
}`
const dataClasses = `

class Search { public string Name { get; set; } = ""; }

class Order
{
    public string Drink { get; set; } = "";
    public int Price { get; set; }
}

class Drink
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Price { get; set; }
    public bool Secret { get; set; }
}

class TeaHouse : DbContext
{
    public TeaHouse(DbContextOptions<TeaHouse> options)
        : base(options) { }
    public DbSet<Drink> Drinks => Set<Drink>();
}`
const withData = (shown: string, requests: string[], prints: string) =>
  run(program(shown + '\n\n' + fill, dataServices), requests, prints, { usings: dataUsings, classes: dataClasses, shown })

// ---- part 1 ----

const map: Part = {
  title: { az: 'OWASP Top 10: on risk qrupu', en: 'the OWASP Top 10: ten groups of risks' },
  paragraphs: [
    {
      az: 'OWASP proqram təhlükəsizliyi ilə məşğul olan açıq icmadır. onun Top 10 siyahısı web tətbiqlərində ən vacib sayılan risk qruplarını göstərir. indiki buraxılış 2025-dir: nömrələri və adları 29 dekabr 2026-da owasp.org-dan götürdük.',
      en: 'OWASP is an open community that works on the security of software. its Top 10 lists the groups of risks that are seen as the most important ones for web apps. the current edition is 2025: we took the numbers and names from owasp.org on 29 December 2026.',
    },
    {
      az: 'səkkiz qrup yoxlanmış tətbiqlərin məlumatından, ikisi mütəxəssislərin səsverməsindən seçilib. bu, bilməli olduğun hər şeyin siyahısı deyil. ona başlanğıc xəritəsi kimi bax: “mənim proqramımda bu ola bilərmi?”',
      en: 'eight groups were chosen from data about tested apps, and two by a survey among people who work in this field. it is not a list of all there is to know. treat it as a map to start with: “could this happen in my program?”',
    },
    {
      az: 'bu dərsdə dördünü öz kiçik proqramımızda görəcəyik: A01, A02, A05 və A10. hər səhvin yanında düzəlişi var. bunları yalnız öz proqramında yoxla: başqasının sistemini icazəsiz sınamaq olmaz.',
      en: 'in this lesson we look at four of them in our own tiny programs: A01, A02, A05 and A10. next to every mistake stands its repair. try these things only on your own program: testing somebody else’s system without permission is not all right.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samonun divarında on qıfıl asılıb. hansılara baxaq?', en: 'ten locks hang on samo’s wall. which ones do we look at?' },
  choices: [
    {
      label: same('A01 – A03'),
      mood: 'calm',
      says: { az: 'qapı, qayda, qonşudan alınan un.', en: 'the door, the rules, the flour from next door.' },
      example: list('A01 Broken Access Control\nA02 Security Misconfiguration\nA03 Software Supply Chain Failures'),
      meaning: {
        az: 'A01: kimsə icazəsi olmayan işi görə bilir (2-ci hissə). A02: ayarlar təhlükəli qalıb (5-ci hissə). A03: işlətdiyin paketlər və build alətləri, bu, “secret-lər, konfiqurasiya və dependency təhlükəsizliyi” dərsindədir.',
        en: 'A01: somebody can do what they are not allowed to do (part 2). A02: settings were left in a dangerous state (part 5). A03: the packages and build tools that you use, that is in the lesson “secrets, configuration and dependency security”.',
      },
      Picture: FirstThree,
    },
    {
      label: same('A04 – A06'),
      mood: 'sleepy',
      says: { az: 'zəif möhür, yad söz, pis cızılmış plan.', en: 'a weak seal, a stranger’s words, a badly drawn plan.' },
      example: list('A04 Cryptographic Failures\nA05 Injection\nA06 Insecure Design'),
      meaning: {
        az: 'A04: məlumat zəif şifrələnib və ya heç şifrələnməyib, məsələn, HTTPS yoxdur. A05: yad mətn əmrə çevrilir (3-cü və 4-cü hissə). A06: qayda planda yoxdur, məsələn, qiyməti qonaq özü yazır (“çox buraxılan səhvlər”də).',
        en: 'A04: data is encrypted badly or not at all, for example without HTTPS. A05: a stranger’s text turns into a command (parts 3 and 4). A06: a rule is missing in the plan, for example, guests write the price themselves (see the common mistakes).',
      },
      Picture: NextThree,
    },
    {
      label: same('A07 – A10'),
      mood: 'smug',
      says: { az: 'kim girdi, nə dəyişdi, kim gördü, sınanda nə oldu.', en: 'who came in, what changed, who saw it, what if it breaks.' },
      example: list('A07 Authentication Failures\nA08 Software or Data Integrity Failures\nA09 Security Logging and Alerting Failures\nA10 Mishandling of Exceptional Conditions'),
      meaning: {
        az: 'A07: giriş zəifdir (Identity dərsi). A08: kodun və ya məlumatın yolda dəyişmədiyini heç kim yoxlamır. A09: hücum qeyd olunmur və ya heç kimə xəbər getmir. A10: proqram gözlənilməz halda səhv davranır (6-cı hissə), bu qrup 2025-də yenidir.',
        en: 'A07: the login is weak (the Identity lesson). A08: nobody checks whether code or data was changed on its way. A09: an attack is not written down, or nobody is told. A10: the program does the wrong thing when something unexpected happens (part 6), this group is new in 2025.',
      },
      Picture: LastFour,
    },
  ],
}

// ---- part 2 ----

const pageEndpoint = `app.MapGet("/", (HttpContext context) =>
    context.User.IsInRole("Boss")
        ? "<button>clear all orders</button>"
        : "<p>welcome</p>").RequireAuthorization();`
const clearOpen = `app.MapDelete("/orders", () => Results.NoContent())
    .RequireAuthorization();`
const clearBoss = `app.MapDelete("/orders", () => Results.NoContent())
    .RequireAuthorization(rule => rule.RequireRole("Boss"));`

const access: Part = {
  title: { az: 'A01: gizli düymə qıfıl deyil', en: 'A01: a hidden button is not a lock' },
  paragraphs: [
    {
      az: 'siyahının birincisi broken access control-dur: istifadəçi icazəsi olmayan işi görə bilir. “ASP.NET Core Identity ilə authentication və authorization” dərsində yad sifarişin nömrəsini yazmağı gördük. bu da onun qohumudur: düymə gizlədilir, endpoint isə açıq qalır.',
      en: 'the first one on the list is broken access control: a user can do something they are not allowed to do. in the lesson “authentication & authorization with ASP.NET Core Identity” we saw somebody type the number of another person’s order. here is a relative of it: the button is hidden, but the endpoint stays open.',
    },
    {
      az: 'səhifə yalnız rahatlıqdır. sorğunu brauzersiz də göndərmək olur, ona görə qaydanı server hər dəfə özü yoxlamalıdır. minimal API-də rolu belə tələb edirsən: `RequireAuthorization(rule => rule.RequireRole("Boss"))`. bu, controller-dəki `[Authorize(Roles = "Boss")]` ilə eyni işdir.',
      en: 'the page is only a convenience. a request can be sent without a browser too, so the server itself has to check the rule every time. in a minimal API, you ask for a role like this: `RequireAuthorization(rule => rule.RequireRole("Boss"))`. it does the same as `[Authorize(Roles = "Boss")]` on a controller.',
    },
    {
      az: '2025 siyahısında CSRF də bu qrupdadır: başqa sayt sənin brauzerinə sənin adınla sorğu göndərtdirir. `samesite=lax` cookie başqa saytdan gələn `POST` ilə getmir, amma linklə açılan `GET` ilə gedir. ona görə `GET` heç nə dəyişməməlidir. MVC formalarında isə antiforgery token də yoxlanır (“MVC və Razor Views” dərsi).',
      en: 'in the 2025 list, CSRF belongs to this group too: another site makes your browser send a request in your name. a `samesite=lax` cookie does not travel with a `POST` from another site, but it does with a `GET` that is opened by a link. so a `GET` must not change anything. in MVC forms, the antiforgery token is checked as well (the lesson “MVC & Razor Views”).',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran düyməni gizlətdi və işi bitmiş saydı. noxud nə edir?', en: 'kamran hid the button and called it a day. what does noxud do?' },
  choices: [
    {
      label: { az: 'səhifəni açır', en: 'opens the page' },
      mood: 'smug',
      says: { az: 'düyməni gizlətdim. məsələ bağlandı.', en: 'i hid the button. case closed.' },
      example: withCard(pageEndpoint, ['noxud: GET /enter/noxud', 'noxud: GET /'], 'noxud: GET /enter/noxud\n-> 200\nnoxud: GET /\n-> 200 <p>welcome</p>'),
      meaning: {
        az: 'noxudun səhifəsində düymə yoxdur. gözəl görünür, amma bu, yalnız HTML-dir. (`/enter/noxud` parolsuz giriş kartı verir, o, yalnız bu nümunə üçündür.)',
        en: 'there is no button on noxud’s page. it looks fine, but it is only HTML. (`/enter/noxud` hands out a card without a password, that is only for this example.)',
      },
      Picture: NoButton,
    },
    {
      label: { az: 'sorğunu birbaşa göndərir', en: 'sends the request directly' },
      mood: 'shocked',
      says: { az: 'düymə yox idi! nəyi basdı bu?!', en: 'there was no button! what did they press?!' },
      example: withCard(clearOpen, ['noxud: GET /enter/noxud', 'noxud: DELETE /orders'], 'noxud: GET /enter/noxud\n-> 200\nnoxud: DELETE /orders\n-> 204'),
      meaning: {
        az: 'endpoint yalnız “daxil olub?” soruşur. 204: noxud bütün sifarişləri silə bilərdi. (nümunədə əsl sifariş yoxdur, endpoint yalnız 204 qaytarır.)',
        en: 'the endpoint only asks “logged in?”. 204: noxud could have deleted all orders. (there are no real orders in the example, the endpoint only returns the 204.)',
      },
      Picture: NoRule,
    },
    {
      label: { az: 'qayda serverdədir', en: 'the rule is on the server' },
      mood: 'calm',
      says: { az: 'indi qapının özündəyəm. rolunu göstər.', en: 'now i stand at the door itself. show me your role.' },
      example: withCard(clearBoss, ['noxud: GET /enter/noxud', 'noxud: DELETE /orders'], 'noxud: GET /enter/noxud\n-> 200\nnoxud: DELETE /orders\n-> 403'),
      meaning: {
        az: '403: server noxudu tanıyır, `Boss` rolu isə yoxdur. düymənin görünüb-görünməməsi artıq əhəmiyyətsizdir.',
        en: '403: the server knows noxud, but the role `Boss` is missing. whether the button can be seen does not matter any more.',
      },
      Picture: RoleRule,
    },
    {
      label: { az: 'eynisini lalə göndərir', en: 'lalə sends the same' },
      mood: 'happy',
      says: { az: 'müdirdir. düyməsi də var, icazəsi də.', en: 'the boss. has the button, and the permission.' },
      example: withCard(clearBoss, ['lale: GET /enter/lale', 'lale: DELETE /orders'], 'lale: GET /enter/lale\n-> 200\nlale: DELETE /orders\n-> 204'),
      meaning: {
        az: 'qayda bu işi görməli olan adama da mane olmamalıdır. ona görə hər iki halı yoxla: icazəsi olanı və olmayanı.',
        en: 'the rule must not stop the people who do need it. so test both: somebody with the permission and somebody without it.',
      },
      Picture: BossMay,
    },
  ],
}

// ---- part 3 ----

const glued = `app.MapPost("/search", (Search search, TeaHouse db) =>
{
    string sql = "SELECT * FROM Drinks WHERE Secret = 0"
        + " AND Name = '" + search.Name + "'";
    return db.Drinks.FromSqlRaw(sql)
        .Select(drink => drink.Name).ToList();
});`
const parameter = `app.MapPost("/search", (Search search, TeaHouse db) =>
    db.Drinks.FromSql($"""
        SELECT * FROM Drinks WHERE Secret = 0
        AND Name = {search.Name}
        """)
        .Select(drink => drink.Name).ToList());`
const search = (name: string) => `POST /search\n{"name":"${name}"}`
const strange = search("x' OR 'a' = 'a")

const sql: Part = {
  title: { az: 'A05: yad mətn SQL olanda', en: 'A05: when a stranger’s text becomes SQL' },
  paragraphs: [
    {
      az: 'injection budur: istifadəçinin yazdığı mətn məlumat kimi qalmır, əmrin bir hissəsinə çevrilir. ən məşhuru SQL injection-dır. səbəbi budur: SQL mətni `+` ilə yapışdırılır.',
      en: 'this is injection: a text that a user typed does not stay data, it becomes part of a command. SQL injection is the best known one. the reason is this: the SQL text is glued together with a `+`.',
    },
    {
      az: '`FromSqlRaw(sql)` ona verilən mətni olduğu kimi bazaya göndərir. mətndə tək dırnaq varsa, baza onu “ad burada bitdi” kimi oxuyur, qalanını isə SQL sayır.',
      en: '`FromSqlRaw(sql)` sends the text it gets to the database just as it is. when there is a single quote in the text, the database reads it as “the name ends here” and takes the rest for SQL.',
    },
    {
      az: 'düzəliş parameter-dir: SQL ayrıca, dəyər ayrıca gedir, dəyər heç vaxt əmr kimi oxunmur. `FromSql($"… {search.Name}")` xarici görünüşü ilə mətnə bənzəyir, amma EF Core mötərizədəkini parameter edir. adi LINQ sorğuları da, məsələn, `Where(drink => drink.Name == name)`, dəyəri mətnə yapışdırmır.',
      en: 'the repair is a parameter: the SQL and the value travel separately, and the value is never read as a command. `FromSql($"… {search.Name}")` looks like a glued text, but EF Core turns what is in the braces into a parameter. ordinary LINQ queries like `Where(drink => drink.Name == name)` don’t glue the value into the text either.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgizdən ada görə içməli soruşurlar. kim nə yazıb?', en: 'nərgiz is asked for a drink by its name. what did they write?' },
  choices: [
    {
      label: same('`tea`'),
      mood: 'calm',
      says: { az: 'çay? var. növbəti.', en: 'tea? got it. next.' },
      example: withData(glued, [search('tea')], 'POST /search\n{"name":"tea"}\n-> 200 ["tea"]'),
      meaning: {
        az: 'hər şey düz görünür. ona görə belə səhv uzun müddət gözə dəymir. (axtarış sözünü body-də göndərdik ki, rahat oxunsun.)',
        en: 'everything looks fine. that is why a mistake like this can go unnoticed for a long time. (we send the search text in the body, so that it is easy to read.)',
      },
      Picture: PlainName,
    },
    {
      label: same('`noxud\'s cocoa`'),
      mood: 'shocked',
      says: { az: 'bir dırnaq işarəsi mətbəxi dayandırdı!', en: 'one little apostrophe stopped the whole kitchen!' },
      example: withData(glued, [search("noxud's cocoa")], 'POST /search\n{"name":"noxud\'s cocoa"}\n-> 500'),
      meaning: {
        az: 'qonaq pis heç nə istəmirdi, adda sadəcə `\'` var. baza adı `noxud`-da bitmiş saydı, `s cocoa` isə SQL kimi oxundu və sorğu sındı. bu, təhlükənin ilk əlamətidir.',
        en: 'this guest meant no harm, the name just has a `\'` in it. for the database, the name ended after `noxud`, it read `s cocoa` as SQL, and the query broke. this is the first sign of the danger.',
      },
      Picture: Apostrophe,
    },
    {
      label: { az: 'ad yox, SQL parçası', en: 'a piece of SQL, no name' },
      mood: 'furious',
      says: { az: 'gizli reseptim! onu kim menyuya çıxartdı?!', en: 'my secret recipe! who put that on the menu?!' },
      example: withData(glued, [strange], 'POST /search\n{"name":"x\' OR \'a\' = \'a"}\n-> 200 ["tea","noxud\'s cocoa","secret recipe"]'),
      meaning: {
        az: 'şərt indi belə oxunur: ya gizli olmayan `x`, ya da `\'a\' = \'a\'`. ikincisi hər sətir üçün doğrudur, ona görə gizli resept də gəldi.',
        en: 'the condition now reads: either a drink `x` that is not secret, or `\'a\' = \'a\'`. the second one is true for every row, so the secret recipe came along.',
      },
      Picture: Leaks,
    },
    {
      label: { az: 'eyni mətn, parameter ilə', en: 'the same text, as a parameter' },
      mood: 'smug',
      says: { az: 'belə adlı içməlim yoxdur. vəssalam.', en: 'i have no drink by that name. that’s all.' },
      example: withData(parameter, [strange, search("noxud's cocoa")], 'POST /search\n{"name":"x\' OR \'a\' = \'a"}\n-> 200 []\nPOST /search\n{"name":"noxud\'s cocoa"}\n-> 200 ["noxud\'s cocoa"]'),
      meaning: {
        az: 'baza bütün mətni ad kimi axtardı və tapmadı. `noxud\'s cocoa` isə artıq normal tapılır: eyni düzəliş həm səhvi, həm təhlükəni aradan qaldırdı.',
        en: 'the database looked for the whole text as a name and did not find it. and `noxud\'s cocoa` is found now: the same repair took away both the bug and the danger.',
      },
      Picture: Parameter,
    },
  ],
}

// ---- part 4 ----

const bookRaw = `var notes = new List<string>();

app.MapPost("/notes", (Note note) => notes.Add(note.Text));

app.MapGet("/notes", () => Results.Content(
    "<p>" + notes.Last() + "</p>", "text/html"));`
const bookSafe = bookRaw.replace('notes.Last()', 'WebUtility.HtmlEncode(notes.Last())')
const noteClass = '\n\nclass Note { public string Text { get; set; } = ""; }'
const withNotes = (code: string, note: string, prints: string) =>
  run(program(code), [`POST /notes\n{"text":"${note}"}`, 'GET /notes'], prints, { usings: 'using System.Net;\n', classes: noteClass, shown: code })

const xss: Part = {
  title: { az: 'A05: yad mətn HTML olanda', en: 'A05: when a stranger’s text becomes HTML' },
  paragraphs: [
    {
      az: 'eyni səhv HTML-də də olur və cross-site scripting, qısaca XSS adlanır. bir qonağın yazdığı mətn başqa qonaqların brauzerində HTML kimi oxunur. içində `<script>` və ya `onerror` olsa, yad kod sənin saytının adından işləyə bilər.',
      en: 'the same mistake exists in HTML, where it is called cross-site scripting, or XSS. a text typed by one guest is read as HTML in the browsers of other guests. with a `<script>` or an `onerror` in it, a stranger’s code could run in the name of your site.',
    },
    {
      az: 'düzəliş mətni yazdığın yerə görə çevirməkdir. HTML mətni üçün `<` işarəsi `&lt;` olur, brauzer onu göstərir, amma tag saymır. buna encoding deyilir, C#-da onu `WebUtility.HtmlEncode(text)` edir.',
      en: 'the repair is to translate the text for the place where you write it. in the text of an HTML page, a `<` becomes `&lt;`, which the browser shows without taking it for a tag. this is called encoding, and in C# `WebUtility.HtmlEncode(text)` does it.',
    },
    {
      az: 'adətən bunu özün yazmırsan: Razor-da `@` HTML-in içində bunu özü edir (`<script>`-in içinə isə yad mətn yazma), JavaScript-də `textContent` işlət (“DOM və BOM ilə iş” dərsi). təhlükə onları keçəndədir: C#-da HTML-i `+` ilə yığanda, `Html.Raw` və ya `innerHTML` işlədəndə.',
      en: 'usually you don’t write this yourself: in Razor, the `@` does it inside HTML (but don’t put a stranger’s text inside a `<script>`), and in JavaScript you use `textContent` (the lesson “DOM & BOM manipulation”). it gets dangerous when you go around them: when you build HTML with a `+` in C#, or use `Html.Raw` or `innerHTML`.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud rəy kitabına yazır. səhifədə nə çıxır?', en: 'noxud writes into the guest book. what comes out on the page?' },
  choices: [
    {
      label: { az: 'adi mətn', en: 'ordinary text' },
      mood: 'happy',
      says: { az: '“çay yaxşıdır”. yazdım, imzaladım, yaladım.', en: '“good tea”. written, signed, licked.' },
      example: withNotes(bookRaw, 'good tea', 'POST /notes\n{"text":"good tea"}\n-> 200\nGET /notes\n-> 200 <p>good tea</p>'),
      meaning: {
        az: 'mətn `<p>` içinə düşdü. bu nümunə yenə düzgün görünür. (`Last()` siyahının son rəyidir.)',
        en: 'the text went into the `<p>`. again, this example looks right. (`Last()` is the last note in the list.)',
      },
      Picture: PlainText,
    },
    {
      label: { az: 'mətnin içində tag', en: 'a tag in the text' },
      mood: 'smug',
      says: { az: 'böyük başlıq yazdım! direktora belə yaraşır!', en: 'i wrote a huge heading! as a director should!' },
      example: withNotes(bookRaw, '<h1>free tea</h1>', 'POST /notes\n{"text":"<h1>free tea</h1>"}\n-> 200\nGET /notes\n-> 200 <p><h1>free tea</h1></p>'),
      meaning: {
        az: '`<h1>` olduğu kimi getdi, brauzer onu başlıq edəcək. bizdə yalnız zərərsiz başlıqdır, amma həmin yolla kod da gələ bilərdi.',
        en: 'the `<h1>` went out as it was, and a browser will make it a heading. here it is just a harmless heading, but code could come in the same way.',
      },
      Picture: BecomesTag,
    },
    {
      label: { az: 'eynisi, `HtmlEncode` ilə', en: 'the same, with `HtmlEncode`' },
      mood: 'crying',
      says: { az: 'başlığım balaca yazıya çevrildi! haqsızlıqdır!', en: 'my heading turned into tiny text! unfair!' },
      example: withNotes(bookSafe, '<h1>free tea</h1>', 'POST /notes\n{"text":"<h1>free tea</h1>"}\n-> 200\nGET /notes\n-> 200 <p>&lt;h1&gt;free tea&lt;/h1&gt;</p>'),
      meaning: {
        az: 'brauzer indi `<h1>free tea</h1>` yazısını hərf-hərf göstərir. məlumat itmədi, sadəcə əmr olmaqdan çıxdı.',
        en: 'a browser now shows the text `<h1>free tea</h1>` letter by letter. nothing was lost, it just stopped being a command.',
      },
      Picture: StaysText,
    },
  ],
}

// ---- part 5 ----

const recipe = 'app.MapGet("/recipe", () =>\n    File.ReadAllText("/srv/tea/recipe.txt"));'
const handled = 'app.UseExceptionHandler();\n\n' + recipe

const settings: Part = {
  title: { az: 'A02: xəta səhifəsi çox danışanda', en: 'A02: when the error page talks too much' },
  paragraphs: [
    {
      az: 'security misconfiguration o deməkdir ki, kod düzdür, amma ayar təhlükəlidir: hazır parol dəyişdirilməyib, lazımsız endpoint açıq qalıb, xəta cavabı daxili məlumatı göstərir.',
      en: 'security misconfiguration means that the code is fine but a setting is dangerous: a default password was never changed, an endpoint that nobody needs is open, an error answer shows inner details.',
    },
    {
      az: '`Development` mühitində ASP.NET Core xətanın bütün təfərrüatını göstərir. sənə kömək edir, yad adama isə qovluqların, class-ların və cədvəllərin adını deyir. ona görə internetdəki server `Production` olmalıdır. mühit yazılmayıbsa, .NET onsuz da `Production` sayır.',
      en: 'in the environment `Development`, ASP.NET Core shows every detail of an error. that helps you, but it tells a stranger the names of folders, classes and tables. so a server on the internet has to be `Production`. when no environment is set, .NET takes `Production` anyway.',
    },
    {
      az: 'istifadəçiyə qısa cavab, sənə isə log lazımdır. `UseExceptionHandler()` və `AddProblemDetails()` qısa cavabı verir (“xətaların idarəsi” dərsi), təfərrüat serverin log-unda qalır.',
      en: 'the user needs a short answer, and you need the log. `UseExceptionHandler()` and `AddProblemDetails()` give the short answer (the lesson “error handling”), and the details stay in the log of the server.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'resept faylı yoxdur. xəzri qapının altından nə oxuyur?', en: 'the recipe file is missing. what does xəzri read under the door?' },
  choices: [
    {
      label: same('`Development`'),
      mood: 'smug',
      says: { az: 'qovluğun adını da yazıblar. sağ olsunlar!', en: 'they even wrote down the folder. how kind!' },
      example: run(program(recipe), ['GET /recipe'], 'GET /recipe\n-> 500 System.IO.DirectoryNotFoundException: Could not find a part of the path \'/srv/tea/recipe.txt\'.', { development: true }),
      meaning: {
        az: 'bu, yalnız birinci sətirdir, davamında kodun yolu və sətir nömrələri var. yad adam indi serverdə `/srv/tea` adlı qovluq olduğunu bilir.',
        en: 'this is only the first line, the paths and line numbers of the code come after it. a stranger now knows that the server uses a folder called `/srv/tea`.',
      },
      Picture: TellsAll,
    },
    {
      label: same('`Production`'),
      mood: 'calm',
      says: { az: 'bir nömrə. nə ad, nə yol. darıxdırıcıdır.', en: 'a number. no name, no path. how boring.' },
      example: run(program(recipe), ['GET /recipe'], 'GET /recipe\n-> 500'),
      meaning: {
        az: 'kod eynidir, yalnız mühit dəyişdi. body boşdur, səbəb isə serverin log-undadır.',
        en: 'the code is the same, only the environment changed. the body is empty, and the reason is in the log of the server.',
      },
      Picture: TellsNothing,
    },
    {
      label: same('`Production` + `UseExceptionHandler`'),
      mood: 'happy',
      says: { az: 'nəzakətli cavab, sirri yoxdur. xoşuma gəldi.', en: 'a polite answer without secrets. i like it.' },
      example: run(program(handled, 'builder.Services.AddProblemDetails();\n'), ['GET /recipe'], 'GET /recipe\n-> 500 {\n  "type": "https://tools.ietf.org/html/rfc9110#section-15.6.1",\n  "title": "An error occurred while processing your request.",\n  "status": 500\n}', { shown: handled, whole: true }),
      meaning: {
        az: 'səhifə və ya tətbiq bu JSON-u oxuyub düzgün mesaj göstərə bilər, içində qovluq adı yoxdur. (hər dəfə dəyişən `traceId`-ni çıxardıq, JSON-u sətirlərə böldük.)',
        en: 'a page or an app can read this JSON and show a proper message, and there is no folder name in it. (we took out the `traceId`, which is another one every time, and put the JSON on several lines.)',
      },
      Picture: TellsPolitely,
    },
  ],
}

// ---- part 6 ----

const cellar = (answer: string) => `bool IsBoss(int card)
{
    try
    {
        return roles[card] == "Boss";
    }
    catch (KeyNotFoundException)
    {
        return ${answer};
    }
}`
const cellarCode = (answer: string) => `var roles = new Dictionary<int, string> { [7] = "Boss", [8] = "Guest" };

app.MapGet("/cellar/{card:int}", (int card) =>
{
    if (IsBoss(card))
    {
        return Results.Ok("jam, honey, cash");
    }
    return Results.StatusCode(403);
});

${cellar(answer)}`
const atCellar = (answer: string, card: number, prints: string) =>
  run(program(cellarCode(answer)), [`GET /cellar/${card}`], prints, { shown: cellar(answer) })

const failing: Part = {
  title: { az: 'A10: yoxlama sınanda qapı bağlı qalsın', en: 'A10: when the check breaks, the door stays shut' },
  paragraphs: [
    {
      az: 'A10 2025-də yeni qrupdur: proqram gözlənilməz halı səhv idarə edir. ən təhlükəlisi budur ki, icazə yoxlaması xəta verir və proqram “onda keçsin” deyir. buna fail open deyilir.',
      en: 'A10 is a new group in 2025: a program handles something unexpected in the wrong way. the most dangerous case is a permission check that fails while the program says “let them through, then”. this is called failing open.',
    },
    {
      az: 'düzgünü fail closed-dur: əmin deyilsənsə, cavab “yox”dur. `catch` blokunda özündən soruş: “burada səhv nəticə çıxsa, kim nə qazanır?”',
      en: 'the right way is to fail closed: when you are not sure, the answer is no. in a `catch` block, ask yourself: “if this result is wrong, who gains what?”',
    },
    {
      az: 'aşağıda kartların rolu bir `Dictionary`-dədir. orada olmayan nömrəni `roles[card]` ilə istəyəndə `KeyNotFoundException` atılır.',
      en: 'below, the roles of the cards are in a `Dictionary`. when you ask for a number that is not in there with `roles[card]`, a `KeyNotFoundException` is thrown.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma zirzəminin qapısında mürgüləyir. hansı kart gəldi?', en: 'dolma dozes at the cellar door. which card is it?' },
  choices: [
    {
      label: { az: 'kart 7', en: 'card 7' },
      mood: 'calm',
      says: { az: 'keç.', en: 'pass.' },
      example: atCellar('true', 7, 'GET /cellar/7\n-> 200 "jam, honey, cash"'),
      meaning: {
        az: 'kart 7 müdirindir, yoxlama xətasız işlədi. səhv hələ görünmür.',
        en: 'card 7 belongs to the boss, and the check ran without an error. the mistake can’t be seen yet.',
      },
      Picture: KnownCard,
    },
    {
      label: { az: 'kart 99, `return true`', en: 'card 99, `return true`' },
      mood: 'sleepy',
      says: { az: 'olsun.', en: 'fine.' },
      example: atCellar('true', 99, 'GET /cellar/99\n-> 200 "jam, honey, cash"'),
      meaning: {
        az: 'belə kart yoxdur. exception atıldı, `catch` isə “müdirdir” dedi. uydurma nömrə tanış kartdan (məsələn, qonağın kartı 8-dən) çox hüquq qazandı.',
        en: 'there is no such card. an exception was thrown, and the `catch` said “it’s the boss”. a made-up number got more rights than a known card like the guest’s card 8.',
      },
      Picture: FailsOpen,
    },
    {
      label: { az: 'kart 99, `return false`', en: 'card 99, `return false`' },
      mood: 'smug',
      says: { az: 'yox.', en: 'no.' },
      example: atCellar('false', 99, 'GET /cellar/99\n-> 403'),
      meaning: {
        az: 'bir söz dəyişdi: əmin deyilsə, qapı bağlıdır. əsl proqramda bunu log-a da yaz ki, kimsə görsün.',
        en: 'one word changed: when in doubt, the door is shut. in a real program, write it into the log too, so that somebody sees it.',
      },
      Picture: FailsClosed,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'what-is-it', idea: 'map',
    question: { az: 'OWASP Top 10 nədir?', en: 'what is the OWASP Top 10?' },
    options: [
      { az: 'web-dəki vacib risk qruplarının siyahısı', en: 'a list of important groups of risks in web apps' },
      { az: 'proqramdakı bütün səhvləri özü tapan alət', en: 'a tool that finds all the mistakes in a program' },
      { az: 'ən çox hücuma məruz qalan on saytın adı', en: 'the names of the ten sites that are attacked most' },
      { az: '.NET-in təhlükəsizlik paketlərinin toplusu', en: 'a collection of security packages for .NET' },
    ],
    explanation: {
      az: 'o, başlanğıc xəritəsidir. siyahıda olmayan risklər də var.',
      en: 'it is a map to start with. there are risks that are not on it, too.',
    },
  },
  {
    kind: 'choice', id: 'hidden-link', idea: 'access',
    question: { az: 'müəllim olmayanlar üçün “qiyməti dəyiş” düyməsi gizlədilib. endpoint yalnız girişi yoxlayır. nə etmək lazımdır?', en: 'the button “change grade” is hidden from everybody who is not a teacher. the endpoint only checks the login. what has to be done?' },
    options: [
      { az: 'endpoint-də müəllim rolunu tələb etmək', en: 'ask for the role of a teacher at the endpoint' },
      { az: 'düyməni CSS ilə daha yaxşı gizlətmək', en: 'hide the button better, with CSS' },
      { az: 'endpoint-in ünvanını uzun etmək', en: 'make the address of the endpoint longer' },
      { az: 'heç nə, düymə görünmürsə, bəsdir', en: 'nothing, a hidden button is enough' },
    ],
    explanation: {
      az: 'sorğunu düyməsiz də göndərmək olur, ona görə qaydanı server yoxlamalıdır.',
      en: 'a request can be sent without a button, so the server has to check the rule.',
    },
  },
  {
    kind: 'choice', id: 'odd-name', idea: 'sql',
    question: { az: 'axtarış SQL mətnini `+` ilə yığır. `O\'Neil` adını axtaranda 500 gəlir. ən düzgün düzəliş hansıdır?', en: 'a search builds its SQL text with a `+`. looking for the name `O\'Neil` gives a 500. what is the best repair?' },
    options: [
      { az: 'dəyəri parameter kimi göndərmək, məsələn, `FromSql` ilə', en: 'send the value as a parameter, for example with `FromSql`' },
      { az: 'adında dırnaq olan istifadəçiləri qeydiyyata almamaq', en: 'not let anybody register who has a quote in their name' },
      { az: 'xətanı `catch` ilə tutub boş siyahı qaytarmaq', en: 'catch the error and return an empty list' },
      { az: 'mətni `FromSqlRaw`-a verməzdən əvvəl qısaltmaq', en: 'shorten the text before it goes to `FromSqlRaw`' },
    ],
    explanation: {
      az: '500 yalnız əlamətdir: ad SQL kimi oxunur. parameter olanda ad məlumat kimi qalır.',
      en: 'the 500 is only a sign: the name is read as SQL. as a parameter, the name stays data.',
    },
  },
  {
    kind: 'choice', id: 'which-sql', idea: 'sql',
    question: { az: '`city` istifadəçidən gəlir. hansı sətir onu SQL mətninə yapışdırır?', en: '`city` comes from a user. which line glues it into the SQL text?' },
    options: [
      same('`FromSqlRaw("… WHERE City = \'" + city + "\'")`'),
      same('`FromSql($"SELECT * FROM Shops WHERE City = {city}")`'),
      same('`Where(shop => shop.City == city)`'),
      same('`FromSqlRaw("SELECT * FROM Shops")`'),
    ],
    explanation: {
      az: '`+` hazır mətn yaradır. `FromSql($"…")` və `Where` dəyəri parameter kimi göndərir. sadə `SELECT`-də isə `city` heç yoxdur.',
      en: 'the `+` makes one finished text. `FromSql($"…")` and `Where` send the value as a parameter. and the plain `SELECT` has no `city` in it at all.',
    },
  },
  {
    kind: 'choice', id: 'encoded', idea: 'xss',
    question: { az: 'rəydə `<b>wow</b>` yazılıb, C# onu `HtmlEncode` ilə səhifəyə qoyur. istifadəçi nə görür?', en: 'a comment says `<b>wow</b>`, and C# puts it on the page with `HtmlEncode`. what does the user see?' },
    options: [
      { az: '`<b>wow</b>` yazısını', en: 'the text `<b>wow</b>`' },
      { az: 'qalın hərflərlə `wow` sözünü', en: 'the word `wow` in bold letters' },
      { az: 'adi hərflərlə `wow` sözünü', en: 'the word `wow` in ordinary letters' },
      { az: 'boş yer, rəy silinir', en: 'an empty place, the comment is deleted' },
    ],
    explanation: {
      az: 'encoding heç nəyi silmir, `<` işarəsini `&lt;` edir. brauzer onu göstərir, tag saymır.',
      en: 'encoding deletes nothing, it turns the `<` into `&lt;`. the browser shows it and does not take it for a tag.',
    },
  },
  {
    kind: 'choice', id: 'public-server', idea: 'settings',
    question: { az: 'saytın xəta səhifəsində fayl yolları və kod sətirləri görünür. əvvəl nəyi yoxlayırsan?', en: 'the error page of a site shows file paths and lines of code. what do you check first?' },
    options: [
      { az: 'serverdə mühit `Development` qalmayıb ki?', en: 'is the server still in `Development`?' },
      { az: 'bazada parollar hash-lənib, yoxsa yox?', en: 'are the passwords in the database hashed?' },
      { az: 'CORS policy-də neçə origin var?', en: 'how many origins are in the CORS policy?' },
      { az: 'istifadəçinin brauzeri köhnə deyil ki?', en: 'is the browser of the user too old?' },
    ],
    explanation: {
      az: 'təfərrüatlı xəta `Development` üçündür. `Production`-da ətraflı məlumat log-da qalmalıdır.',
      en: 'detailed errors are made for `Development`. in `Production`, the details belong in the log.',
    },
  },
  {
    kind: 'choice', id: 'catch-answer', idea: 'failing',
    question: { az: 'ödənişi yoxlayan `IsPaid()` xəta verə bilər. `catch`-də nə qaytarmaq fail closed olar?', en: '`IsPaid()` checks a payment and may fail. what do you return in the `catch` to fail closed?' },
    options: [
      same('`return false;`'),
      same('`return true;`'),
      { az: 'son istifadəçinin nəticəsini', en: 'the result of the last user' },
      { az: 'təsadüfi `true` və ya `false`', en: 'a random `true` or `false`' },
    ],
    explanation: {
      az: 'əmin deyilsənsə, cavab “yox”dur. əks halda xəta yaratmaq pulsuz almağın yoluna çevrilər.',
      en: 'when you are not sure, the answer is no. otherwise, causing an error becomes a way to get things for free.',
    },
  },
  {
    kind: 'choice', id: 'lax-get', idea: 'access',
    question: { az: 'giriş cookie-si `samesite=lax`-dır. başqa saytdakı link `GET /delete-account` açır və hesabı silir. niyə cookie kömək etmədi?', en: 'the login cookie is `samesite=lax`. a link on another site opens `GET /delete-account`, and the account is gone. why did the cookie not help?' },
    options: [
      { az: 'lax cookie linklə açılan `GET` ilə gedir', en: 'a lax cookie travels with a `GET` opened by a link' },
      { az: 'lax cookie yalnız `POST` ilə gedir', en: 'a lax cookie travels only with a `POST`' },
      { az: 'lax cookie parolu da link-ə yazır', en: 'a lax cookie writes the password into the link' },
      { az: 'lax cookie bir dəqiqədən sonra silinir', en: 'a lax cookie is deleted after a minute' },
    ],
    explanation: {
      az: 'ona görə `GET` heç nə dəyişməməlidir. silmək üçün `GET` olmayan sorğu işlət.',
      en: 'that is why a `GET` must not change anything. for deleting, use a request that is not a `GET`.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-first', idea: 'map',
    question: { az: '2025 siyahısında birinci yerdə nə durur?', en: 'what is in first place on the 2025 list?' },
    options: [same('Broken Access Control'), same('Injection'), same('Cryptographic Failures')],
    explanation: { az: 'istifadəçi icazəsi olmayan işi görə bilir. injection isə A05-dir.', en: 'a user can do what they are not allowed to do. injection is A05.' },
  },
  {
    kind: 'choice', id: 'k-injection', idea: 'sql',
    question: { az: 'SQL injection ilə XSS-in ortaq səbəbi nədir?', en: 'what do SQL injection and XSS have in common?' },
    options: [
      { az: 'yad mətn məlumat yox, əmr kimi oxunur', en: 'a stranger’s text is read as a command' },
      { az: 'hər ikisi yalnız zəif paroldan yaranır', en: 'both of them only come from weak passwords' },
      { az: 'hər ikisi yalnız SQLite bazasında olur', en: 'both of them only happen with SQLite' },
    ],
    explanation: { az: 'birində əmr SQL-dir, o birində HTML və ya JavaScript.', en: 'in one of them the command is SQL, in the other one HTML or JavaScript.' },
  },
  {
    kind: 'choice', id: 'k-from-sql', idea: 'sql',
    question: { az: '`FromSql($"… {name}")` içindəki `name` bazaya necə gedir?', en: 'how does the `name` in `FromSql($"… {name}")` get to the database?' },
    options: [
      { az: 'parameter kimi, SQL-dən ayrı', en: 'as a parameter, apart from the SQL' },
      { az: 'SQL mətninə yapışdırılmış halda', en: 'glued into the text of the SQL' },
      { az: 'getmir, C# sonra özü süzür', en: 'it does not, C# filters afterwards' },
    ],
    explanation: { az: 'mətni özün `+` ilə yığıb `FromSqlRaw`-a versən, bu qorunma yoxdur.', en: 'if you glue the text with a `+` yourself and give it to `FromSqlRaw`, this protection is gone.' },
  },
  {
    kind: 'choice', id: 'k-error-details', idea: 'settings',
    question: { az: '`Production`-da xətanın təfərrüatı harada olmalıdır?', en: 'where do the details of an error belong in `Production`?' },
    options: [
      { az: 'serverin log-unda', en: 'in the log of the server' },
      { az: 'istifadəçinin gördüyü səhifədə', en: 'on the page that the user sees' },
      { az: 'heç yerdə, xətanı gizlətmək lazımdır', en: 'nowhere, an error has to be hidden' },
    ],
    explanation: { az: 'istifadəçiyə qısa cavab, sənə isə səbəb lazımdır.', en: 'the user needs a short answer, and you need the reason.' },
  },
]

// ---- mistakes ----

const guestPrice = 'app.MapPost("/orders", (Order order) => order);'
const ownPrice = `app.MapPost("/orders", (Order order, TeaHouse db) =>
{
    var drink = db.Drinks.FirstOrDefault(
        one => one.Name == order.Drink && !one.Secret);
    if (drink == null)
    {
        return Results.NotFound();
    }
    order.Price = drink.Price;
    return Results.Ok(order);
});`
const cleaned = glued.replace('search.Name + ', 'search.Name.Replace("\'", "") + ')
const cheap = 'POST /orders\n{"drink":"tea","price":0}'
const loginLog = (what: string) => `app.MapPost("/login", (Login login) =>
{
    Console.WriteLine("log: login of " + login.Email${what});
    return Results.Ok();
});`
const logged = (code: string, prints: string) =>
  run(program(code), ['POST /login\n{"email":"noxud@404.example","password":"Chickpea-1"}'], prints, {
    shown: code, classes: '\n\nclass Login\n{\n    public string Email { get; set; } = "";\n    public string Password { get; set; } = "";\n}',
  })

// ---- the game ----

const cakes = (value: string) => `app.MapGet("/cakes/{name}", (string name) =>
{
    string title = "<h1>our cakes</h1>";
    string safe = WebUtility.HtmlEncode(name);
    string hello = "<p>for " + ${value} + "</p>";
    return Results.Content(title + hello, "text/html");
});`
const cakePage = (value: string, prints: string) =>
  run(program(cakes(value)), ['GET /cakes/%3Cb%3Elale'], prints, { usings: 'using System.Net;\n', shown: cakes(value) })

export const lesson: Lesson = {
  mainIdea: {
    az: 'təhlükəsizlik səhvlərinin çoxu iki yerdən gəlir: server nəyisə yoxlamır və ya yad mətnə inanır. qaydanı serverdə yoxla, yad mətni məlumat kimi saxla, əmin deyilsənsə, “yox” de.',
    en: 'many security mistakes come from two places: the server does not check something, or it trusts a stranger’s text. check the rules on the server, keep a stranger’s text as data, and when in doubt, say no.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'samo', right: 'kamran' },
    Props: LockProps,
    shots: [
      { seconds: 2, speaker: 'kamran', text: { az: 'qapıya on qıfıl vurdum. heç kim girməz!', en: 'i put ten locks on the door. nobody gets in!' }, moods: { kamran: 'smug', samo: 'calm', noxud: 'calm' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'mən içərideyəm.', en: 'i am inside.' }, moods: { noxud: 'smug', kamran: 'shocked', samo: 'calm' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'necə?! hansı qıfılı açdın?', en: 'how?! which lock did you open?' }, moods: { kamran: 'shocked', noxud: 'happy', samo: 'calm' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'heç birini. pəncərə açıq idi.', en: 'none. the window was open.' }, moods: { noxud: 'smug', kamran: 'crying', samo: 'sleepy' } },
      { seconds: 2.2, speaker: 'samo', text: { az: 'mən açmışdım. isti idi.', en: 'that was me. it was hot in here.' }, moods: { samo: 'calm', kamran: 'furious', noxud: 'happy' } },
    ],
  },
  parts: [map, access, sql, xss, settings, failing],
  mistakes: [
    {
      title: { az: 'qiyməti qonaqdan soruşmaq', en: 'asking the guest for the price' },
      wrong: withData(guestPrice, [cheap], 'POST /orders\n{"drink":"tea","price":0}\n-> 200 {"drink":"tea","price":0}'),
      right: withData(ownPrice, [cheap], 'POST /orders\n{"drink":"tea","price":0}\n-> 200 {"drink":"tea","price":2}'),
      why: {
        az: 'səhifədə qiymət düz ola bilər, amma body-ni qonaq istədiyi kimi yazır. qiymət, rol, sahibin id-si kimi dəyərləri server öz bazasından götürməlidir. bu, A06-ya yaxındır: qayda planda yox idi.',
        en: 'the price may be right on the page, but guests can write whatever they like into the body. values like a price, a role or the id of an owner have to come from the server’s own database. this is close to A06: the rule was missing in the plan.',
      },
    },
    {
      title: { az: 'yad mətni “təmizləmək”', en: '“cleaning” a stranger’s text' },
      wrong: withData(cleaned, [search("noxud's cocoa")], 'POST /search\n{"name":"noxud\'s cocoa"}\n-> 200 []'),
      right: withData(parameter, [search("noxud's cocoa")], 'POST /search\n{"name":"noxud\'s cocoa"}\n-> 200 ["noxud\'s cocoa"]'),
      why: {
        az: 'dırnağı silmək xətanı gizlətdi, amma axtarış sındı: `noxuds cocoa` adlı içməli yoxdur. üstəlik, belə siyahıda bir işarəni unutmaq asandır. mətni dəyişmə, parameter kimi göndər.',
        en: 'deleting the quote hid the error but broke the search: there is no drink called `noxuds cocoa`. and it is easy to forget a sign on such a list. don’t change the text, send it as a parameter.',
      },
    },
    {
      title: { az: 'parolu log-a yazmaq', en: 'writing a password into the log' },
      wrong: logged(loginLog(' + " " + login.Password'), 'log: login of noxud@404.example Chickpea-1\nPOST /login\n{"email":"noxud@404.example","password":"Chickpea-1"}\n-> 200'),
      right: logged(loginLog('\n        .ReplaceLineEndings(" ")'), 'log: login of noxud@404.example\nPOST /login\n{"email":"noxud@404.example","password":"Chickpea-1"}\n-> 200'),
      why: {
        az: 'log-u çox adam oxuyur, faylı da uzun müddət qalır. A09 “qeyd et” deyir, amma parolu, token-i və kart nömrəsini yox. `ReplaceLineEndings(" ")` yad mətndəki yeni sətirləri boşluğa çevirir, yoxsa kimsə log-a saxta sətir yaza bilər. (parol uydurmadır, giriş isə burada yoxlanmır.)',
        en: 'many people read a log, and its file stays around for a long time. A09 tells you to write things down, but not a password, a token or a card number. `ReplaceLineEndings(" ")` turns line breaks in a stranger’s text into spaces, otherwise somebody could write a false line into the log. (the password is made up, and this login checks nothing.)',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'OWASP Top 10 xəritədir, bütün qaydalar deyil', en: 'the OWASP Top 10 is a map, not all the rules' },
      { az: 'A01: gizli düymə qorumur, qaydanı endpoint yoxlayır', en: 'A01: a hidden button protects nothing, the endpoint checks the rule' },
      { az: 'A05: SQL-ə dəyəri parameter kimi ver, `+` ilə yox', en: 'A05: give SQL a value as a parameter, not with a `+`' },
      { az: 'A05: HTML-ə yad mətni encoding ilə yaz', en: 'A05: write a stranger’s text into HTML with encoding' },
      { az: 'A02: internetdəki server `Production` olsun', en: 'A02: a server on the internet should be `Production`' },
      { az: 'A10: yoxlama sınanda cavab “yox”dur', en: 'A10: when a check breaks, the answer is no' },
      { az: 'yalnız öz proqramını sına', en: 'only test your own program' },
    ],
  },
  game: {
    kind: 'bug',
    task: { az: 'qonağın adı səhifədə yazılır. hansı sətir yad mətni HTML-ə olduğu kimi buraxır?', en: 'the name of a guest is written on the page. which line lets a stranger’s text into the HTML as it is?' },
    example: cakePage('name', 'GET /cakes/%3Cb%3Elale\n-> 200 <h1>our cakes</h1><p>for <b>lale</p>'),
    bugLine: 5,
    explanation: {
      az: 'təhlükəsiz mətn `safe` hazır idi, amma sətirdə `name` işlədilib. hazırlamaq bəs etmir, həmin dəyəri də işlətmək lazımdır. (`%3C` və `%3E` ünvanda `<` və `>` deməkdir.)',
      en: 'the safe text was ready in `safe`, but this line uses `name`. it is not enough to prepare it, you have to use it. (in the address, `%3C` and `%3E` mean `<` and `>`.)',
    },
    fixed: cakePage('safe', 'GET /cakes/%3Cb%3Elale\n-> 200 <h1>our cakes</h1><p>for &lt;b&gt;lale</p>'),
  },
  quiz,
  kamran,
  links: [
    { title: 'OWASP Top 10:2025', url: 'https://top10.owasp.org/2025/' },
    { title: 'OWASP: A01 Broken Access Control', url: 'https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/' },
    { title: 'OWASP: A05 Injection', url: 'https://top10.owasp.org/2025/A05_2025-Injection/' },
    { title: 'Microsoft Learn: SQL queries in EF Core', url: 'https://learn.microsoft.com/en-us/ef/core/querying/sql-queries' },
    { title: 'Microsoft Learn: prevent cross-site scripting', url: 'https://learn.microsoft.com/en-us/aspnet/core/security/cross-site-scripting?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: prevent CSRF attacks', url: 'https://learn.microsoft.com/en-us/aspnet/core/security/anti-request-forgery?view=aspnetcore-10.0' },
  ],
}
