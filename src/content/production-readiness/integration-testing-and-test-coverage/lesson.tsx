import type { Example, Lesson, Part, Question } from '../../types'
import { siteTests, unitTests } from '../testRuns'
import {
  BankCalled, BillAlone, BillWired, BrokenWire, CopyOfField, CoverageHalf, CoverageFull, CoverageGreenLie, CoverageOrder, EmptyAgain, FirstTea, JsonAnswer,
  ManyAndFew, NoPage, OwnRooms, PageText, PlayMoney, SecondTea, SharedRoom, SweptRoom, TeaConflict, TestProps,
} from './pictures'

// ---- part 1 ----

const pageTest = (name: string, test: string, isAsync = true) => `public class ${name}
{
    [Fact]
    public ${isAsync ? 'async Task' : 'void'} ${test}
}`
const billClass = `public class Bill
{
    public int Total(int glasses)
    {
        int total = glasses * 2;
        if (glasses >= 5) { total -= 2; }
        return total;
    }
}`
const billPage = `app.MapGet("/bill/{glasses}",
    (int glasses, [FromServices] Bill bill) =>
        bill.Total(glasses));

app.Run();`
const billTest = pageTest('BillPageTests', `Bill_page_works()
    {
        using var site =
            new WebApplicationFactory<Program>();
        var client = site.CreateClient();

        var answer = await client.GetAsync("/bill/5");
        Assert.Equal(
            HttpStatusCode.OK, answer.StatusCode);
    }`)
const fromServices = 'using Microsoft.AspNetCore.Mvc;\n'

const together: Part = {
  title: { az: 'hissələr birlikdə işləyirmi?', en: 'do the parts work together?' },
  paragraphs: [
    {
      az: '“unit test, TDD və mocking” dərsində kodun bir hissəsini tək yoxladıq. amma sayt hissələrin birləşməsidir: route, service container, JSON, database. hər hissə tək düz işləyib birlikdə xarab ola bilər. bunu integration test tutur: o, bir neçə əsl hissəni birlikdə işlədir.',
      en: 'in the lesson “unit testing, TDD and mocking” we tested one piece alone. but a site is pieces put together: the route, the service container, JSON, the database. each can work alone and still fail together. an integration test catches that: it runs several real pieces at once.',
    },
    {
      az: 'integration testdə (ikinci düymə) `WebApplicationFactory<Program>` sənin saytını testin içində işə salır, `CreateClient()` ona sorğu göndərən `HttpClient` verir. sonra hər şey tanışdır: sorğu göndər, cavabın status code-unu yoxla. `using var` test bitəndə saytı bağlayır.',
      en: 'in the integration test (the second button), `WebApplicationFactory<Program>` starts your site inside the test, and `CreateClient()` gives you an `HttpClient` that sends requests to it. the rest you know: send a request, check the status code of the answer. `using var` closes the site when the test ends.',
    },
    {
      az: 'səhifə hesabı `Bill` class-ından soruşur. `[FromServices] Bill bill` “bunu service container-dən götür” deməkdir. ora isə onu `AddScoped<Bill>()` qoyur. bu sətir unudulsa, container `Bill`-i tapmır və səhifə 500 qaytarır, `Bill`-in öz testi isə yaşıl qalır.',
      en: 'the page asks the class `Bill` for the total. `[FromServices] Bill bill` means “take this from the service container”, and `AddScoped<Bill>()` is what puts it there. if that line is forgotten, the container doesn’t find `Bill` and the page returns a 500, while the test of `Bill` itself stays green.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə hesab səhifəsini açmaq istəyir. hansı test ona xəbərdarlıq edər?', en: 'lalə wants to open the page with the bill. which test would warn her?' },
  choices: [
    {
      label: { az: '`Bill`-in unit testi', en: 'the unit test of `Bill`' },
      mood: 'happy',
      says: { az: 'hesab düzdür! açırıq qapıları!', en: 'the bill is right! open the doors!' },
      example: unitTests(pageTest('BillTests', `Five_glasses_cost_eight()
    {
        int total = new Bill().Total(5);
        Assert.Equal(8, total);
    }`, false), 'Total: 1, Failed: 0', { rest: billClass }),
      meaning: {
        az: '`Bill` düz hesablayır, test də düz deyir. amma o, `Bill`-i özü `new` ilə yaratdı. sayt onu tapa bilirmi, bu test bilmir və bilə də bilməz.',
        en: '`Bill` calculates correctly, and the test is right about it. but it made the `Bill` itself with `new`. whether the site can find one, this test doesn’t know and can’t know.',
      },
      Picture: BillAlone,
    },
    {
      label: { az: 'səhifənin integration testi', en: 'the integration test of the page' },
      mood: 'shocked',
      says: { az: 'qapı açıldı, arxasında divar var!', en: 'the door opens, and there’s a wall behind it!' },
      example: siteTests(billTest, 'BillPageTests.Bill_page_works [FAIL]\n  Assert.Equal() Failure: Values differ\n  Expected: OK\n  Actual:   InternalServerError\nTotal: 1, Failed: 1', {
        usings: fromServices, program: `var builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\n\n${billPage}\n\n`, rest: billClass,
      }),
      meaning: {
        az: '`InternalServerError` 500-dür. `Bill` düzdür, `Program.cs`-də isə (“bütün fayl”-a bax) `AddScoped<Bill>()` yoxdur, container onu tapmır. qonaq da eyni xətanı görərdi.',
        en: '`InternalServerError` is a 500. `Bill` is fine, but `Program.cs` (look into “the whole file”) has no `AddScoped<Bill>()`, so the container doesn’t find it. a guest would have got the same error.',
      },
      Picture: BrokenWire,
    },
    {
      label: { az: '`AddScoped` əlavə olunandan sonra', en: 'after adding `AddScoped`' },
      mood: 'loving',
      says: { az: 'bir sətir! bütün divar bir sətir imiş!', en: 'one line! the whole wall was one line!' },
      example: siteTests(`var builder = WebApplication.CreateBuilder(args);
builder.Services.AddScoped<Bill>();
var app = builder.Build();

${billPage}`, 'Total: 1, Failed: 0', { usings: fromServices, rest: `// ---- the test ----\n\n${billTest}\n\n${billClass}` }),
      meaning: {
        az: 'bu, `Program.cs`-dir, test isə dəyişməyib. indi route, container və `Bill` birlikdə yoxlandı. bu səhifədə `Program.cs` və testlər bir fayldadır, səndə ayrı project-lər olacaq. testlər işləyəndə server-in öz mesajlarını söndürmüşük, xUnit-in yazdığından isə yenə yalnız yıxılan testləri və sayı göstəririk.',
        en: 'this is `Program.cs`, and the test is the same as before. now the route, the container and `Bill` were checked together. on this page `Program.cs` and the tests share a file, you will have separate projects. we switched off the messages of the server while the tests run, and from what xUnit prints we again only show the failed tests and the count.',
      },
      Picture: BillWired,
    },
  ],
}

// ---- part 2 ----

const menuProgram = (price = 'Price') => `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/", () => "hot tea");
app.MapGet("/menu/{name}", (string name) =>
{
    if (name != "tea") { return Results.NotFound(); }
    return Results.Ok(new { Name = "tea", ${price} = 2 });
});
app.Run();

`
const menuTest = (test: string) => `public class MenuTests
{
    [Fact]
    public async Task ${test}
}`
const priceTest = menuTest(`Tea_costs_two()
    {
        using var site =
            new WebApplicationFactory<Program>();
        var client = site.CreateClient();

        var tea = await client
            .GetFromJsonAsync<Drink>("/menu/tea");
        Assert.Equal(2, tea!.Price);
    }`) + '\n\npublic record Drink(string Name, int Price);'

const factory: Part = {
  title: { az: 'testin içindəki sayt: `WebApplicationFactory`', en: 'a site inside the test: `WebApplicationFactory`' },
  paragraphs: [
    {
      az: '`WebApplicationFactory` sənin əsl `Program.cs`-ni işlədir, amma şəbəkəsiz: sorğu port-dan keçmir, yaddaşda birbaşa sayta çatır. buna görə sürətlidir və port tutulu olsa da mane olmur.',
      en: '`WebApplicationFactory` runs your real `Program.cs`, but without a network: a request doesn’t go through a port, it reaches the site inside the memory. so it is quick, and a port that is taken doesn’t matter.',
    },
    {
      az: 'öz test project-inə belə qoşulur: `dotnet add package Microsoft.AspNetCore.Mvc.Testing --version 10.0.16` (birinci ədəd .NET-inki ilə eyni olsun). test project-inin `.csproj` faylında birinci sətri `<Project Sdk="Microsoft.NET.Sdk.Web">` et, test faylının başına isə bunları yaz: `using System.Net;`, `using Microsoft.AspNetCore.Mvc.Testing;`, `using Microsoft.AspNetCore.TestHost;`.',
      en: 'this is how you add it to your own test project: `dotnet add package Microsoft.AspNetCore.Mvc.Testing --version 10.0.16` (the first number should match your .NET). make the first line of the `.csproj` file of the test project `<Project Sdk="Microsoft.NET.Sdk.Web">`, and start the test file with these: `using System.Net;`, `using Microsoft.AspNetCore.Mvc.Testing;`, `using Microsoft.AspNetCore.TestHost;`.',
    },
    {
      az: 'testdə sayta qonaq kimi baxırsan: ünvan yazırsan, status code, mətn və ya JSON alırsan. `GetStringAsync` mətni, `GetFromJsonAsync<Drink>` isə JSON-dan düzəldilmiş obyekti qaytarır. JSON-da belə adlı sahə yoxdursa, `int` 0 qalır. içəridə hansı class-ın işlədiyi testə lazım deyil.',
      en: 'in the test you look at the site like a guest: you write an address and get a status code, a text or JSON. `GetStringAsync` returns the text, and `GetFromJsonAsync<Drink>` an object made from the JSON. if the JSON has no field with that name, an `int` stays 0. which class did the work inside is not the business of the test.',
    },
    {
      az: 'sayt testdə `Development` mühitində başlayır, başqasını özün seçə bilərsən. integration testləri ayrıca project-ə qoymaq məsləhətdir: onda tez olan unit testləri tək işlətmək olur.',
      en: 'inside a test the site starts in the environment `Development`, unless you choose another. it is good to keep integration tests in a project of their own: then you can run the quick unit tests alone.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri sayta qapısız girir. nəyi yoxlasın?', en: 'xəzri gets into the site without a door. what should he check?' },
  choices: [
    {
      label: { az: 'səhifənin mətnini', en: 'the text of a page' },
      mood: 'happy',
      says: { az: 'port yoxdur! divardan keçdim, fuu!', en: 'no port! i came through the wall, whoosh!' },
      example: siteTests(menuTest(`Home_page_says_hot_tea()
    {
        using var site =
            new WebApplicationFactory<Program>();
        var client = site.CreateClient();

        string text = await client.GetStringAsync("/");
        Assert.Equal("hot tea", text);
    }`), 'Total: 1, Failed: 0', { program: menuProgram() }),
      meaning: {
        az: 'ünvanın əvvəlini yazmadıq, client onu özü bilir. bu test üçün `dotnet run` lazım deyildi: saytı test özü başlatdı və bağladı.',
        en: 'we didn’t write the start of the address, the client knows it. there was no need for `dotnet run`: the test started the site itself and closed it again.',
      },
      Picture: PageText,
    },
    {
      label: { az: 'olmayan içkini', en: 'a drink that isn’t there' },
      mood: 'smug',
      says: { az: 'milkshake istədim. nəzakətlə qovdular.', en: 'i asked for a milkshake. they said no, politely.' },
      example: siteTests(menuTest(`Unknown_drink_is_not_found()
    {
        using var site =
            new WebApplicationFactory<Program>();
        var client = site.CreateClient();

        var answer = await client
            .GetAsync("/menu/milkshake");
        Assert.Equal(HttpStatusCode.NotFound,
            answer.StatusCode);
    }`), 'Total: 1, Failed: 0', { program: menuProgram() }),
      meaning: {
        az: '404 burada düz cavabdır, ona görə test yaşıldır. xəta hallarını da yoxla. `GetAsync` 404-də exception atmır, `GetStringAsync` isə atır.',
        en: 'a 404 is the right answer here, so the test is green. check the bad cases too. `GetAsync` doesn’t throw an exception for a 404, but `GetStringAsync` does.',
      },
      Picture: NoPage,
    },
    {
      label: { az: 'JSON-dakı qiyməti', en: 'the price in the JSON' },
      mood: 'calm',
      says: { az: 'iki manat. bunu küləksiz də oxuyardım.', en: 'two manat. i could read that without any wind.' },
      example: siteTests(priceTest, 'Total: 1, Failed: 0', { program: menuProgram() }),
      meaning: {
        az: '`Drink` record-unu test özü üçün yazıb: saytdan gözlədiyi forma budur. `tea!`-dəki `!` “bu, null deyil” deməkdir.',
        en: 'the test has its own record `Drink`: that is the shape it expects from the site. the `!` in `tea!` means “this is not null”.',
      },
      Picture: JsonAnswer,
    },
    {
      label: { az: 'kimsə `Price`-ı `Cost` edəndən sonra', en: 'the same, after `Price` became `Cost`' },
      mood: 'crying',
      says: { az: 'çay sıfır manatdır? sevinim, yoxsa ağlayım?', en: 'tea for zero manat? do i laugh or cry?' },
      example: siteTests(priceTest, 'MenuTests.Tea_costs_two [FAIL]\n  Assert.Equal() Failure: Values differ\n  Expected: 2\n  Actual:   0\nTotal: 1, Failed: 1', { program: menuProgram('Cost') }),
      meaning: {
        az: 'test eynidir. saytda isə JSON-un adı dəyişib, `Price` tapılmadı və 0 qaldı. saytı işlədən telefon tətbiqi də belə pozulardı. C#-ın compiler-i bunu görmür, çünki aralarında yalnız mətn var.',
        en: 'the test is the same. but in the site a name in the JSON changed, so there was no `Price`, and it stayed 0. a phone app that uses the site would break like this too. the C# compiler doesn’t see it, because all that is between them is text.',
      },
      Picture: CopyOfField,
    },
  ],
}

// ---- part 3 ----

const database = `#:package Microsoft.EntityFrameworkCore.Sqlite@10.0.16
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
`
const dbStart = `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<TeaHouse>(options =>
    options.UseSqlite("Data Source=tea.db"));
var app = builder.Build();

`
const addDrink = (save: string) => `app.MapPost("/drinks/{name}",
    async (string name, TeaHouse db) =>
{
    db.Drinks.Add(new Drink { Name = name });
${save}
    return Results.Ok();
});
app.Run();`
const plainSave = '    await db.SaveChangesAsync();'
const dbProgram = `${dbStart}${addDrink(plainSave)}\n\n`
const model = `public class Drink
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
}

public class TeaHouse(DbContextOptions<TeaHouse> options)
    : DbContext(options)
{
    public DbSet<Drink> Drinks => Set<Drink>();

    // The database allows every name only once.
    protected override void OnModelCreating(ModelBuilder model)
    {
        model.Entity<Drink>()
            .HasIndex(drink => drink.Name).IsUnique();
    }
}`
const testSite = (open = true) => `public class TestSite : WebApplicationFactory<Program>
{
${open ? '    SqliteConnection db = new("Data Source=:memory:");\n\n' : ''}    protected override void ConfigureWebHost(
        IWebHostBuilder builder)
    {
${open ? '        db.Open();\n' : ''}        builder.ConfigureTestServices(services =>
            services.AddDbContext<TeaHouse>(options =>
                options.UseSqlite(${open ? 'db' : '\n                    "Data Source=:memory:"'})));
    }
}`
const makeTables = `public static class Tables
{
    public static void Make(TestSite site)
    {
        using var scope = site.Services.CreateScope();
        scope.ServiceProvider
            .GetRequiredService<TeaHouse>()
            .Database.EnsureCreated();
    }
}`
const drinkTest = (body: string, name: string) => `public class DrinkTests
{
    [Fact]
    public async Task ${name}()
    {
        using var site = new TestSite();
        Tables.Make(site);
        var client = site.CreateClient();
${body}
    }
}`
const oneTea = drinkTest(`
        var answer = await client
            .PostAsync("/drinks/tea", null);
        Assert.Equal(
            HttpStatusCode.OK, answer.StatusCode);`, 'Tea_can_be_added')
const twoTeas = drinkTest(`
        await client.PostAsync("/drinks/tea", null);
        var again = await client
            .PostAsync("/drinks/tea", null);
        Assert.Equal(HttpStatusCode.Conflict,
            again.StatusCode);`, 'Same_tea_twice_is_a_conflict')
const dbRest = `${testSite()}\n\n${makeTables}\n\n${model}`

const throwaway: Part = {
  title: { az: 'əsl, amma birdəfəlik database', en: 'a real database that you throw away' },
  paragraphs: [
    {
      az: 'database-in öz qaydaları var. bizim cədvəldə ad təkrarlana bilməz (unique index). testdə database-in yerinə adi `List` qoysan, o, ikinci “tea”-ni də sakitcə götürər, və test əsl saytda olmayan bir şeyi yaşıl göstərər. ona görə integration testdə əsl database işlət.',
      en: 'a database has rules of its own. in our table a name can’t repeat (a unique index). if a test puts a plain `List` in its place, the list quietly takes a second “tea” too, and the test is green about something the real site doesn’t do. so use a real database in an integration test.',
    },
    {
      az: 'amma saytın öz database-ini yox: hər test üçün boş, sonra atılan bir database. aşağıdakı `TestSite` `WebApplicationFactory`-dən törəyir və `ConfigureTestServices` ilə bir şeyi dəyişir: `tea.db` faylı əvəzinə yaddaşda duran SQLite. `Data Source=:memory:` belə database deməkdir. o, connection açıq olduğu müddətdə yaşayır.',
      en: 'but not the database of the site: an empty one for each test, thrown away afterwards. the class `TestSite` below inherits from `WebApplicationFactory`, and changes one thing with `ConfigureTestServices`: instead of the file `tea.db` it uses SQLite in memory. that is what `Data Source=:memory:` means. such a database lives as long as its connection is open.',
    },
    {
      az: 'dürüst olaq: saytın PostgreSQL işlədirsə, SQLite onun yerini tam tutmur, məsələn mətnləri başqa cür müqayisə edə bilər. üstəlik buradakı `TestSite` belə saytda olduğu kimi işləmir: EF Core iki database növünü birlikdə görüb exception atır, əvvəl köhnə ayarı silmək lazımdır (`services.RemoveAll<IDbContextOptionsConfiguration<TeaHouse>>()`). EF Core sənədləri əsl saytdakı database ilə yoxlamağı məsləhət görür. Testcontainers kitabxanası bunun üçün Docker-də birdəfəlik PostgreSQL açır. burada onu işlətmədik.',
      en: 'to be honest: if your site uses PostgreSQL, SQLite is not a full stand-in, it may compare texts differently for example. and this `TestSite` doesn’t work there as it is: EF Core sees two kinds of database at once and throws an exception, so the old setting has to be removed first (`services.RemoveAll<IDbContextOptionsConfiguration<TeaHouse>>()`). the EF Core docs advise testing against the database that the real site uses. the library Testcontainers starts a throwaway PostgreSQL in Docker for that. we did not run it here.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud menyuya çay əlavə edir. sonra bir də.', en: 'noxud adds tea to the menu. and then again.' },
  choices: [
    {
      label: { az: 'bir çay, `TestSite` ilə', en: 'one tea, with `TestSite`' },
      mood: 'happy',
      says: { az: 'təzə database! hələ heç yerini yeməmişəm!', en: 'a fresh database! i haven’t eaten any of it yet!' },
      example: siteTests(testSite(), 'Total: 1, Failed: 0', { usings: database, program: dbProgram, rest: `${oneTea}\n\n${makeTables}\n\n${model}` }),
      meaning: {
        az: '`Tables.Make(site)` boş database-də cədvəlləri yaradır. test (o, “bütün fayl”-dadır) `/drinks/tea` ünvanına `POST` göndərdi və 200 aldı. əsl `tea.db` faylına heç nə yazılmadı.',
        en: '`Tables.Make(site)` makes the tables in the empty database. the test (it is in “the whole file”) sent a `POST` to `/drinks/tea` and got a 200. nothing was written to the real file `tea.db`.',
      },
      Picture: FirstTea,
    },
    {
      label: { az: 'eyni çay iki dəfə', en: 'the same tea twice' },
      mood: 'shocked',
      says: { az: 'ikinci çayı kim istəmədi?! database?!', en: 'who said no to my second tea?! the database?!' },
      example: siteTests(twoTeas, 'DrinkTests.Same_tea_twice_is_a_conflict [FAIL]\n  Assert.Equal() Failure: Values differ\n  Expected: Conflict\n  Actual:   InternalServerError\nTotal: 1, Failed: 1', { usings: database, program: dbProgram, rest: dbRest }),
      meaning: {
        az: 'biz 409 `Conflict` (“bu artıq var”) gözləyirdik. database ikinci sətri qəbul etmədi, `SaveChangesAsync` exception atdı, sayt isə bunu tutmur: 500. `List` ilə bu səhvi görməzdik.',
        en: 'we expected a 409 `Conflict` (“this is already there”). the database refused the second row, `SaveChangesAsync` threw an exception, and the site doesn’t catch it: 500. with a `List` we would not have seen this.',
      },
      Picture: SecondTea,
    },
    {
      label: { az: 'sayt düzələndən sonra', en: 'after the site is fixed' },
      mood: 'smug',
      says: { az: '“artıq var”. bunu qaba suya da desinlər.', en: '“already there”. tell that to my empty cup.' },
      example: siteTests(addDrink(`    try
    {
        await db.SaveChangesAsync();
    }
    catch (DbUpdateException)
    {
        return Results.Conflict();
    }`), 'Total: 1, Failed: 0', { usings: database, program: dbStart, rest: `// ---- the test ----\n\n${twoTeas}\n\n${dbRest}` }),
      meaning: {
        az: 'eyni test indi yaşıldır. diqqət: `DbUpdateException` saxlamağın başqa xətalarında da atılır. böyük saytda əvvəlcə səbəbin həqiqətən təkrar ad olduğunu yoxla.',
        en: 'the same test is green now. careful: `DbUpdateException` is thrown for other errors while saving too. in a bigger site, first make sure that the reason really was a repeated name.',
      },
      Picture: TeaConflict,
    },
    {
      label: { az: '`db.Open()` olmadan', en: 'without `db.Open()`' },
      mood: 'crying',
      says: { az: 'cədvəl elə indi burada idi! yemədim, and olsun!', en: 'the table was right here! i didn’t eat it, honest!' },
      example: siteTests(testSite(false), 'DrinkTests.Tea_can_be_added [FAIL]\n  Assert.Equal() Failure: Values differ\n  Expected: OK\n  Actual:   InternalServerError\nTotal: 1, Failed: 1', { usings: database, program: dbProgram, rest: `${oneTea}\n\n${makeTables}\n\n${model}` }),
      meaning: {
        az: 'burada EF Core connection-u özü açıb-bağlayır. hər bağlananda yaddaşdakı database silinir: `Tables.Make(site)` cədvəli bir database-də yaratdı, sorğu başqa, boş birinə düşdü.',
        en: 'here EF Core opens and closes the connection itself. each time it closes, the database in memory is gone: `Tables.Make(site)` made the table in one database, and the request met another, empty one.',
      },
      Picture: EmptyAgain,
    },
  ],
}

// ---- part 4 ----

const post = `        var answer = await client
            .PostAsync("/drinks/tea", null);
        Assert.True(answer.IsSuccessStatusCode);`
const count = `        await client.PostAsync("/drinks/tea", null);
        string count = await client
            .GetStringAsync("/drinks/count");
        Assert.Equal("1", count);`
const countPage = dbProgram.replace('app.Run();', 'app.MapGet("/drinks/count", (TeaHouse db) => db.Drinks.Count());\napp.Run();')
const countTests = `public class CountTests
{
    [Fact]
    public async Task One_tea_means_one_row()
    {
        using var site = new TestSite();
        Tables.Make(site);
        var client = site.CreateClient();
${count}
    }
}`
const sharedClass = (setup: string) => `public class DrinkTests : IClassFixture<TestSite>
{
    private readonly HttpClient client;

    public DrinkTests(TestSite site)
    {
        ${setup}
        client = site.CreateClient();
    }

    [Fact]
    public async Task Tea_can_be_added()
    {
${post}
    }

    [Fact]
    public async Task One_tea_means_one_row()
    {
${count}
    }
}`
const sweep = `public static class Sweep
{
    public static void Drinks(TestSite site)
    {
        Tables.Make(site);
        using var scope = site.Services.CreateScope();
        scope.ServiceProvider
            .GetRequiredService<TeaHouse>()
            .Drinks.ExecuteDelete();
    }
}`

const alone: Part = {
  title: { az: 'testlər bir-birinin izini görməsin', en: 'tests that leave nothing behind' },
  paragraphs: [
    {
      az: 'database yadda saxlayır, testlər üçün bu təhlükəlidir: bir testin yazdığı sətir o birini poza bilər. hər test elə başlamalıdır ki, guya ondan əvvəl heç kim olmayıb.',
      en: 'a database remembers, and for tests that is a danger: a row that one test wrote can break the next. every test should start as if nobody had been there before.',
    },
    {
      az: 'üç yol var. hər testə öz saytı və öz database-i: ən təmiz, bir az yavaş. bir ortaq sayt: `IClassFixture<TestSite>` yazsan, xUnit saytı class üçün bir dəfə yaradır və constructor-a verir. bu tezdir, amma database də ortaqdır. üçüncüsü: ortaq sayt, amma hər testdən əvvəl cədvəlləri boşalt.',
      en: 'there are three ways. a site and a database for each test: the cleanest, a little slower. one shared site: with `IClassFixture<TestSite>` xUnit makes the site once for the class and hands it to the constructor. that is quicker, but the database is shared too. and the third: a shared site, with the tables emptied before each test.',
    },
    {
      az: 'niyə sonra yox, əvvəl? test ortada yıxılsa, sondakı təmizlik işləməyə bilər. əvvəldə təmizləsən, əvvəlki testin necə bitməsi vacib deyil. constructor buna uyğundur: xUnit onu hər testdən əvvəl çağırır.',
      en: 'why before and not after? if a test stops half way, the cleaning at its end may never run. if you clean first, it doesn’t matter how the last test ended. the constructor is a good place: xUnit calls it before each test.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'iki test, hərəsi bir çay əlavə edir. harada yatsınlar?', en: 'two tests, and each adds one tea. where do they sleep?' },
  choices: [
    {
      label: { az: 'hərəsi öz saytında', en: 'each in its own site' },
      mood: 'asleep',
      says: { az: 'öz otağım. öz yastığım. narahat etməyin.', en: 'my own room. my own pillow. do not disturb.' },
      example: siteTests(`public class DrinkTests
{
    [Fact]
    public async Task Tea_can_be_added()
    {
        using var site = new TestSite();
        Tables.Make(site);
        var client = site.CreateClient();
${post}
    }
}`, 'Total: 2, Failed: 0', { usings: database, program: countPage, rest: `${countTests}\n\n${dbRest}` }),
      meaning: {
        az: 'hər `new TestSite()` öz connection-u və öz boş database-i ilə gəlir. ikinci test “bütün fayl”-dadır. hər ikisi “tea” yazdı, amma başqa-başqa yerlərə.',
        en: 'every `new TestSite()` comes with its own connection and its own empty database. the second test is in “the whole file”. both wrote “tea”, but in different places.',
      },
      Picture: OwnRooms,
    },
    {
      label: { az: 'bir ortaq saytda', en: 'in one shared site' },
      mood: 'furious',
      says: { az: 'yatağımda çay var. kim qoydu?', en: 'there’s tea in my bed. who put it there?' },
      example: siteTests(sharedClass('Tables.Make(site);'), 'DrinkTests.Tea_can_be_added [FAIL]\n  Assert.True() Failure\n  Expected: True\n  Actual:   False\nTotal: 2, Failed: 1', { usings: database, program: countPage, rest: dbRest, byName: true }),
      meaning: {
        az: 'testlərdən hansı əvvəl işləsə, “tea” onundur, o biri isə təkrar ada ilişir. kod düzdür, testlər bir-birini pozub. (sıra dəyişməsin deyə burada testləri ad sırası ilə işlətdik.)',
        en: 'whichever test runs first gets its “tea”, and the other one trips over the repeated name. the code is right, the tests broke each other. (to keep the order the same, we ran them by name here.)',
      },
      Picture: SharedRoom,
    },
    {
      label: { az: 'ortaq saytda, amma əvvəlcə süpür', en: 'in a shared site, swept first' },
      mood: 'sleepy',
      says: { az: 'süpürün, sonra oyadın. ya da oyatmayın.', en: 'sweep, then wake me up. or don’t.' },
      example: siteTests(sweep, 'Total: 2, Failed: 0', { usings: database, program: countPage, rest: `${sharedClass('Sweep.Drinks(site);')}\n\n${dbRest}`, byName: true }),
      meaning: {
        az: 'test class-ı eynidir, yalnız constructor-da `Tables.Make(site)` əvəzinə `Sweep.Drinks(site)` yazılıb. o, hər testdən əvvəl cədvəli boşaldır: `ExecuteDelete()` bütün sətirləri silir. sayt bir dəfə başlayır, testlər isə təmiz yerdən.',
        en: 'the test class is the same, only its constructor calls `Sweep.Drinks(site)` in place of `Tables.Make(site)`. that empties the table before each test: `ExecuteDelete()` deletes all rows. the site starts once, and still every test starts clean.',
      },
      Picture: SweptRoom,
    },
  ],
}

// ---- part 5 ----

const payProgram = `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddScoped<ICard, RealCard>();
var app = builder.Build();

app.MapPost("/buy/{manat}", (int manat, ICard card) =>
    card.Pay(manat) ? "tea" : "no tea");
app.Run();

`
const cards = (fake: string) => `public interface ICard { bool Pay(int manat); }

// In a real site this would call the bank.
public class RealCard : ICard
{
    public bool Pay(int manat)
    {
        throw new Exception("the real bank was called");
    }
}${fake}`
const fakeCard = `

public class FakeCard : ICard
{
    public bool Pay(int manat) => manat <= 10;
}`
const buy = (name: string, site: string, manat: number, expected: string) => `public class BuyTests
{
    [Fact]
    public async Task ${name}()
    {
        using var site = ${site};
        var client = site.CreateClient();

        var answer = await client
            .PostAsync("/buy/${manat}", null);
        string text = await answer.Content
            .ReadAsStringAsync();
        Assert.Equal("${expected}", text);
    }
}`
const paySite = `public class TestSite : WebApplicationFactory<Program>
{
    protected override void ConfigureWebHost(
        IWebHostBuilder builder)
    {
        builder.ConfigureTestServices(services =>
            services.AddScoped<ICard, FakeCard>());
    }
}`

const realOrFake: Part = {
  title: { az: 'nə əsl qalır, nə dəyişir?', en: 'what stays real, and what doesn’t?' },
  paragraphs: [
    {
      az: 'integration testdə öz hissələrin əsl qalır: route-lar, container, sənin class-ların, database. başqasının sistemi isə fake olur: bank, məktub göndərən servis, süni intellekt modeli. onları testdən çağırmaq pul, vaxt və təsadüf deməkdir.',
      en: 'in an integration test your own parts stay real: the routes, the container, your classes, the database. the systems of others are faked: the bank, the service that sends mail, an AI model. calling those from a test means money, time and luck.',
    },
    {
      az: 'dəyişmək üçün yenə `ConfigureTestServices` var: o, `Program.cs`-dən sonra işləyir. eyni interface iki dəfə qeyd olunanda container sonuncunu verir, burada da `ICard` üçün bizim `FakeCard`-ı.',
      en: '`ConfigureTestServices` does the swap again: it runs after `Program.cs`. when an interface is registered twice, the container gives the last one, so here our `FakeCard` for `ICard`.',
    },
    {
      az: 'integration test unit testdən yavaşdır və yıxılanda səbəb çox yerdə ola bilər. ona görə qaydaların hər halını unit testlə yoxla, integration testi isə vacib yollara saxla: “qonaq çay ala bilir”, “sifariş yadda qalır”.',
      en: 'an integration test is slower than a unit test, and when it fails, the reason can be in many places. so check every case of a rule with unit tests, and keep integration tests for the important paths: “a guest can buy tea”, “an order is saved”.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz satışı yoxlayır. bank necə olsun?', en: 'nərgiz tests a sale. what about the bank?' },
  choices: [
    {
      label: { az: 'bank fake, qalanı əsl', en: 'a fake bank, the rest real' },
      mood: 'calm',
      says: { az: 'pul oyuncaqdır. qayda əsldir.', en: 'the money is a toy. the rules are not.' },
      example: siteTests(paySite, 'Total: 1, Failed: 0', { program: payProgram, rest: `${buy('A_guest_can_buy_tea', 'new TestSite()', 4, 'tea')}\n\n${cards(fakeCard)}` }),
      meaning: {
        az: '`FakeCard` 10 manata qədər “hə” deyir. test `/buy/4` ünvanına `POST` göndərib “tea” aldı: route, container və endpoint əsl idi.',
        en: '`FakeCard` says yes up to 10 manat. the test sent a `POST` to `/buy/4` and got “tea”: the route, the container and the endpoint were real.',
      },
      Picture: PlayMoney,
    },
    {
      label: { az: 'dəyişməyi unutduq', en: 'we forgot the swap' },
      mood: 'furious',
      says: { az: 'bank zəng edir! testdən! indi!', en: 'the bank is on the phone! from a test! now!' },
      example: siteTests(`public class BuyTests
{
    [Fact]
    public async Task A_guest_can_buy_tea()
    {
        using var site =
            new WebApplicationFactory<Program>();
        var client = site.CreateClient();

        var answer = await client
            .PostAsync("/buy/4", null);
        Assert.Equal(
            HttpStatusCode.OK, answer.StatusCode);
    }
}`, 'BuyTests.A_guest_can_buy_tea [FAIL]\n  Assert.Equal() Failure: Values differ\n  Expected: OK\n  Actual:   InternalServerError\nTotal: 1, Failed: 1', { program: payProgram, rest: cards('') }),
      meaning: {
        az: 'bu səhifədə `RealCard` banka getmir, onun yerinə exception atır, bunu biz belə yazdıq. həqiqi kodda isə test əsl pulla ödəniş edə bilərdi. testdə əsl açarlar və şifrələr olmasın.',
        en: 'on this page `RealCard` doesn’t go to a bank, it throws an exception instead, we wrote it that way. in real code the test might have paid with real money. keep real keys and passwords away from tests.',
      },
      Picture: BankCalled,
    },
    {
      label: { az: 'qaydanın halları: unit testlə', en: 'the cases of a rule: with unit tests' },
      mood: 'smug',
      says: { az: 'dörd sual, server yox. qabları da yudum.', en: 'four questions, no server. i did the dishes too.' },
      example: unitTests(`public class BillTests
{
    [Theory]
    [InlineData(0, 0)]
    [InlineData(1, 2)]
    [InlineData(4, 8)]
    [InlineData(5, 8)]
    public void Total_is_right(
        int glasses, int expected)
    {
        int total = new Bill().Total(glasses);
        Assert.Equal(expected, total);
    }
}`, 'Total: 4, Failed: 0', { rest: billClass }),
      meaning: {
        az: 'bu dörd hal üçün dörd dəfə sayt açmağa ehtiyac yoxdur. onları unit testlər yoxlayır. bir integration test isə hesab səhifəsinin `Bill`-ə çatdığını göstərir.',
        en: 'there is no need to start a site four times for these four cases. unit tests check them, and one integration test shows that the page reaches `Bill`.',
      },
      Picture: ManyAndFew,
    },
  ],
}

// ---- part 6 ----

const listing = (marks: string, sign = '-'): Example => {
  const lines = ['{', '    int total = glasses * 2;', '    if (glasses >= 5)', '    {', `        total ${sign}= 2;`, '    }', '    return total;', '}']
  return { language: 'text', code: ['   public int Total(int glasses)', ...lines.map((line, index) => `${marks[index]}  ${line}`)].join('\n') }
}
const coverageOf = (lines: number, branches: number) => `lines-covered="${lines}" lines-valid="8"\nbranches-covered="${branches}" branches-valid="2"`

const coverage: Part = {
  title: { az: 'test coverage nə deyir, nə demir', en: 'what test coverage says, and what it doesn’t' },
  paragraphs: [
    {
      az: 'test coverage testlər işləyəndə kodun hansı hissəsinin icra olunduğunu göstərir. line coverage: neçə sətir işlədi? branch coverage: `if` kimi yerlərdə yolların neçəsindən keçildi? hər `if`-in iki yolu var: şərt doğru olanda və olmayanda.',
      en: 'test coverage shows which part of the code ran while the tests ran. line coverage: how many lines ran? branch coverage: at places like an `if`, how many of the paths were taken? every `if` has two: when the condition is true, and when it isn’t.',
    },
    {
      az: 'coverage sənə boşluğu göstərir: işləməyən sətri heç bir test yoxlamayıb. amma işləyən sətir yoxlanmış sətir deyil. `Assert`-i olmayan test də sətirləri “örtür”. ona görə yüksək faiz testlərin yaxşı olduğunu sübut etmir.',
      en: 'coverage shows you the gaps: a line that never ran was not checked by any test. but a line that ran is not a line that was checked. a test without an `Assert` “covers” lines too. so a high percentage is no proof that the tests are good.',
    },
    {
      az: 'faizi məqsəd etmə, sual kimi işlət: “bu qırmızı sətir vacibdirmi?”. ödəniş qaydası örtülməyibsə, test yaz. sadə bir ad qaytaran sətir üçün isə 100% xətrinə test yazmağa dəyməyə bilər.',
      en: 'don’t make the percentage a goal, use it as a question: “does this line that never ran matter?”. if it is a rule about payment, write a test. for a line that returns a name, a test just to reach 100% may not be worth it.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran izləri yoxlayır: testlər `Total`-ın harasından keçib?', en: 'kamran follows the footprints: where in `Total` have the tests been?' },
  choices: [
    {
      label: { az: 'bir test: 2 stəkan', en: 'one test: 2 glasses' },
      mood: 'shocked',
      says: { az: 'üç sətirdə toz var! ora heç kim girməyib!', en: 'three lines are dusty! nobody has been there!' },
      example: listing('+++---++'),
      meaning: {
        az: '`+` işləyən, `-` işləməyən sətirdir. 8 sətirdən 5-i işlədi (62,5%), iki yoldan biri keçildi (50%). endirim heç yoxlanmayıb. ədədlər əsl ölçmədəndir, işarələri hesabatdan bura biz köçürdük.',
        en: '`+` is a line that ran, `-` one that didn’t. 5 of 8 lines ran (62.5%), and one of two paths was taken (50%). the discount was never checked. the numbers come from a real run, the marks we copied here from the report.',
      },
      Picture: CoverageHalf,
    },
    {
      label: { az: 'iki test: 2 və 5 stəkan', en: 'two tests: 2 and 5 glasses' },
      mood: 'smug',
      says: { az: 'hər yerdə iz var. iş bağlandı. bəlkə.', en: 'footprints everywhere. case closed. maybe.' },
      example: listing('++++++++'),
      meaning: {
        az: '8 sətirdən 8-i, iki yoldan ikisi: 100%. hər iki sətirdə `Assert` də var, ona görə bu dəfə ədəd yaxşı xəbərdir. amma o demir ki, 4 stəkan, yəni sərhəd yoxlanıb.',
        en: '8 of 8 lines, both paths: 100%. both rows have an `Assert` as well, so this time the number is good news. but it doesn’t say whether 4 glasses, the border, was checked.',
      },
      Picture: CoverageFull,
    },
    {
      label: { az: '100%, `Assert` isə yoxdur', en: '100%, and no `Assert`' },
      mood: 'furious',
      says: { az: 'hamı oradan keçib, heç kim baxmayıb!', en: 'they all walked past, and nobody looked!' },
      example: listing('++++++++', '+'),
      meaning: {
        az: 'koda bax: endirim çıxılmaq əvəzinə əlavə olunur (`+=`). testlər isə `Total`-ı çağırıb cavaba baxmır. nəticə: 100% və iki yaşıl test. bunu həqiqətən işlədib gördük.',
        en: 'look at the code: the discount is added and not taken off (`+=`). but the tests call `Total` and never look at the answer. the result: 100% and two green tests. we ran this and saw it.',
      },
      Picture: CoverageGreenLie,
    },
    {
      label: { az: 'özün necə ölçəsən?', en: 'how do you measure it yourself?' },
      mood: 'calm',
      says: { az: 'bir əmr. sonra lupa.', en: 'one command. then the magnifying glass.' },
      example: { language: 'bash', code: 'dotnet test --collect:"XPlat Code Coverage"', prints: coverageOf(5, 1), outputTitle: { az: 'coverage.cobertura.xml-dən dörd ədəd', en: 'four numbers from coverage.cobertura.xml' } },
      meaning: {
        az: 'xUnit şablonunda bunun aləti (coverlet) hazırdır. hesabat `TestResults` qovluğunda XML faylıdır, burada ondan yalnız dörd ədədi göstəririk. ReportGenerator adlı alət ondan oxunaqlı HTML səhifə düzəldir. (bir testlə, 2 stəkanla ölçdük.)',
        en: 'the xUnit template already has the tool for this (coverlet). the report is an XML file in the folder `TestResults`, and we only show four numbers of it here. a tool called ReportGenerator turns it into an HTML page you can read. (measured with the one test, 2 glasses.)',
      },
      Picture: CoverageOrder,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'green-but-500', idea: 'integration',
    question: { az: '`Prices` class-ının bütün unit testləri yaşıldır, `/prices` səhifəsi isə 500 verir. ən ağlabatan izah hansıdır?', en: 'all unit tests of the class `Prices` are green, but the page `/prices` gives a 500. which explanation fits best?' },
    options: [
      { az: '`Prices` container-ə qeyd olunmayıb', en: '`Prices` was not registered in the container' },
      { az: 'unit testlər səhifəni gec yoxlayıb', en: 'the unit tests checked the page too late' },
      { az: '`Prices`-in unit testləri həddən çoxdur', en: 'there are too many unit tests for `Prices`' },
      { az: 'coverage faizi 100-ə çatmayıb', en: 'the coverage has not reached 100 percent' },
    ],
    explanation: {
      az: 'unit test class-ı özü `new` ilə yaradır. saytın onu tapa bilməməsi yalnız hissələr birlikdə işləyəndə görünür.',
      en: 'a unit test makes the class itself with `new`. that the site can’t find it only shows when the pieces run together.',
    },
  },
  {
    kind: 'choice', id: 'no-port', idea: 'factory',
    question: { az: 'kompüterdə saytın port-u tutuludur. `WebApplicationFactory` ilə yazılmış testlərə nə olur?', en: 'the port of the site is taken on your computer. what happens to tests that use `WebApplicationFactory`?' },
    options: [
      { az: 'işləyirlər, sorğular port-dan keçmir', en: 'they run, their requests don’t use a port' },
      { az: 'port boşalana qədər gözləyirlər', en: 'they wait until the port is free' },
      { az: 'yıxılırlar, server başlaya bilmir', en: 'they fail, the server can’t start' },
      { az: 'başqa kompüterdəki sayta keçirlər', en: 'they switch to a site on another computer' },
    ],
    explanation: {
      az: 'sayt testin içində, yaddaşda işləyir və client onunla birbaşa danışır.',
      en: 'the site runs inside the test, in memory, and the client talks to it directly.',
    },
  },
  {
    kind: 'choice', id: 'renamed-json', idea: 'factory',
    question: { az: 'sayt `{ "cost": 3 }` göndərir. test nə göstərir?', en: 'the site sends `{ "cost": 3 }`. what does this test say?' },
    example: { language: 'csharp', code: 'var cake = await client\n    .GetFromJsonAsync<Cake>("/cake");\nAssert.Equal(3, cake!.Price);\n\npublic record Cake(int Price);' },
    options: [
      { az: 'yıxılır: gözlənilən 3, alınan 0', en: 'it fails: expected 3, actual 0' },
      { az: 'keçir: ədəd hər halda 3-dür', en: 'it passes: the number is a 3 anyway' },
      { az: 'yıxılır: gözlənilən 0, alınan 3', en: 'it fails: expected 0, actual 3' },
      { az: 'compile olunmur: `cost` tapılmır', en: 'it doesn’t compile: there is no `cost`' },
    ],
    explanation: {
      az: '`Price` adlı sahə gəlmədi, ona görə `int` 0 qaldı. compiler JSON-un içinə baxmır.',
      en: 'no field called `Price` arrived, so the `int` stayed 0. the compiler doesn’t look inside the JSON.',
    },
  },
  {
    kind: 'choice', id: 'why-not-a-list', idea: 'database',
    question: { az: 'e-poçt cədvəldə təkrarlana bilməz. bunu integration testdə yoxlayanda database-in yerinə niyə `List` qoymaq olmaz?', en: 'an e-mail can’t repeat in the table. why shouldn’t a `List` replace the database when you test that?' },
    options: [
      { az: '`List` bu qaydanı bilmir və ikincisini də götürər', en: 'a `List` doesn’t know the rule and takes the second one' },
      { az: '`List` testdə database-dən qat-qat yavaş işləyir', en: 'a `List` is many times slower than a database in a test' },
      { az: '`List`-ə yalnız bir e-poçt yazmaq mümkündür', en: 'a `List` has room for one e-mail and no more' },
      { az: '`List` test bitəndən sonra da diskdə qalır', en: 'a `List` stays on the disk after the test has ended' },
    ],
    explanation: {
      az: 'unique index database-in qaydasıdır. onu yalnız database özü göstərə bilər.',
      en: 'a unique index is a rule of the database, so only the database itself can show it.',
    },
  },
  {
    kind: 'choice', id: 'memory-is-gone', idea: 'database',
    question: { az: 'yaddaşdakı SQLite database-i nə vaxt itir?', en: 'when does an SQLite database in memory disappear?' },
    options: [
      { az: 'connection-u bağlananda', en: 'when its connection is closed' },
      { az: 'ilk sətir yazılanda', en: 'when the first row is written' },
      { az: 'üstündən bir gün keçəndə', en: 'when a day has passed' },
      { az: 'EF Core cədvəl yaradanda', en: 'when EF Core makes a table' },
    ],
    explanation: {
      az: 'buna görə `TestSite` connection-u əvvəldən açır və test boyu açıq saxlayır.',
      en: 'that is why `TestSite` opens the connection at the start and keeps it open during the test.',
    },
  },
  {
    kind: 'choice', id: 'alone-green', idea: 'isolation',
    question: { az: 'test tək işləyəndə yaşıldır, bütün class ilə birlikdə isə hərdən qırmızı. əvvəlcə nəyə baxarsan?', en: 'a test is green alone, but sometimes red when the whole class runs. where do you look first?' },
    options: [
      { az: 'testlər eyni database-i paylaşırmı?', en: 'do the tests share one database?' },
      { az: 'status code-lar düz yazılıbmı?', en: 'are the status codes written correctly?' },
      { az: 'coverage faizi kifayətdirmi?', en: 'is the coverage high enough?' },
      { az: 'route-un adı çox uzundurmu?', en: 'is the name of the route too long?' },
    ],
    explanation: {
      az: 'nəticə qonşu testlərdən asılıdırsa, çox güman ki, onlardan iz qalır. hər testə öz database-ini ver və ya cədvəlləri əvvəlcədən boşalt.',
      en: 'if the result depends on the neighbours, they are probably leaving something behind. give every test its own database, or empty the tables first.',
    },
  },
  {
    kind: 'choice', id: 'what-to-fake', idea: 'integration',
    question: { az: 'integration testdə `POST /orders` sifarişi yadda saxlayır və SMS göndərir. nəyi fake etməli?', en: 'in an integration test, `POST /orders` saves an order and sends an SMS. what should be faked?' },
    options: [
      { az: 'SMS göndərən servisi', en: 'the service that sends the SMS' },
      { az: 'sifarişi saxlayan database-i', en: 'the database that saves the order' },
      { az: '`/orders` route-unu', en: 'the route `/orders`' },
      { az: 'service container-i', en: 'the service container' },
    ],
    explanation: {
      az: 'SMS başqasının sistemidir, pul və vaxt aparır. qalanı sənin hissələrindir, onları birlikdə yoxlamaq istəyirsən.',
      en: 'the SMS is a system of somebody else, it costs money and time. the rest are your own parts, and you want to see them work together.',
    },
  },
  {
    kind: 'choice', id: 'hundred-percent', idea: 'coverage',
    question: { az: 'hesabatda line coverage 100%-dir. bundan əminliklə nə bilirsən?', en: 'the report says 100% line coverage. what do you know for sure?' },
    options: [
      { az: 'testlər zamanı hər sətir ən azı bir dəfə işləyib', en: 'every line ran at least once during the tests' },
      { az: 'hər sətrin nəticəsi `Assert` ilə yoxlanıb', en: 'the result of every line was checked with an `Assert`' },
      { az: 'kodda yoxlanan səhvlərin hamısı düzəldilib', en: 'all mistakes in the tested code have been repaired' },
      { az: 'hər `if`-in hər iki yolundan keçilib', en: 'both paths of every `if` have been taken' },
    ],
    explanation: {
      az: 'yolları branch coverage sayır. məsələn bir sətirlik `if` işləyibsə, line coverage onu sayır, o biri yol isə yoxlanmamış qala bilər.',
      en: 'paths are counted by branch coverage. an `if` on one line counts as covered once it ran, though its other path may never have been taken.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-difference', idea: 'integration',
    question: { az: 'unit test ilə integration testin fərqi nədir?', en: 'what is the difference between a unit test and an integration test?' },
    options: [
      { az: 'biri bir hissəni tək, o biri bir neçəsini birlikdə yoxlayır', en: 'one checks a piece alone, the other several together' },
      { az: 'biri C#-da, o biri yalnız SQL-də yazılır', en: 'one is written in C#, the other only in SQL' },
      { az: 'biri kodu yoxlayır, o biri kodu özü düzəldir', en: 'one checks the code, the other repairs it by itself' },
    ],
    explanation: { az: 'ona görə integration test route, container və database arasındakı səhvləri görür.', en: 'that is why an integration test sees mistakes between the route, the container and the database.' },
  },
  {
    kind: 'choice', id: 'k-factory', idea: 'factory',
    question: { az: '`WebApplicationFactory` nə edir?', en: 'what does `WebApplicationFactory` do?' },
    options: [
      { az: 'saytı testin içində, yaddaşda işə salır', en: 'it starts the site inside the test, in memory' },
      { az: 'saytı internetdə hamı üçün açır', en: 'it opens the site to everybody on the internet' },
      { az: 'saytın bütün class-larını fake edir', en: 'it turns all classes of the site into fakes' },
    ],
    explanation: { az: '`CreateClient()` isə bu sayta sorğu göndərən `HttpClient` verir.', en: 'and `CreateClient()` gives an `HttpClient` that sends requests to it.' },
  },
  {
    kind: 'choice', id: 'k-how-many', idea: 'integration',
    question: { az: 'niyə hər şeyi integration testlə yoxlamırıq?', en: 'why don’t we check everything with integration tests?' },
    options: [
      { az: 'yavaşdır və səhvin yeri çətin tapılır', en: 'they are slower, and mistakes are harder to find' },
      { az: 'onlar yalnız GET sorğularını tanıyır', en: 'they can only send GET requests to the site' },
      { az: 'onlarda `Assert` işlətmək olmur', en: 'they can’t check an answer with an `Assert`' },
    ],
    explanation: { az: 'qaydaların hallarını unit testlər, vacib yolları integration testlər yoxlayır.', en: 'unit tests check the cases of a rule, integration tests the important paths.' },
  },
  {
    kind: 'choice', id: 'k-coverage', idea: 'coverage',
    question: { az: 'test coverage-in ən yaxşı faydası nədir?', en: 'what is test coverage best for?' },
    options: [
      { az: 'heç bir testin çatmadığı kodu göstərir', en: 'it shows code that no test has reached' },
      { az: 'testlərin yaxşı yazıldığını sübut edir', en: 'it proves that the tests are written well' },
      { az: 'saytın nə qədər sürətli olduğunu ölçür', en: 'it measures how quick the site is' },
    ],
    explanation: { az: 'işləyən sətir isə hələ yoxlanmış sətir deyil.', en: 'a line that ran is not yet a line that was checked.' },
  },
]

// ---- mistakes ----

const waitTest = (wait: string) => `public class MenuTests
{
    [Fact]
    public async Task Milkshake_is_on_the_menu()
    {
        using var site =
            new WebApplicationFactory<Program>();
        var client = site.CreateClient();
        ${wait}client.GetStringAsync("/menu/milkshake");
    }
}`
const fileTest = (site: string) => `public class DrinkTests
{
    [Fact]
    public async Task Real_file_is_not_touched()
    {
        using var site = ${site};
        Tables.Make(site);
        var client = site.CreateClient();
        await client.PostAsync("/drinks/tea", null);
        Assert.False(File.Exists("tea.db"));
    }
}`

const nullTest = (check: string) => `[Fact]
public async Task Order_page_works()
{
    using var site = new TestSite();
    var client = site.CreateClient();
    var answer = await client.GetAsync("/orders");
${check}
}`

export const lesson: Lesson = {
  mainIdea: {
    az: 'integration test saytın əsl hissələrini birlikdə işlədir və unit testin görə bilmədiyini tutur. test coverage isə hara çatmadığını göstərir, nəyin yaxşı yoxlandığını yox.',
    en: 'an integration test runs the real parts of a site together and catches what a unit test can’t see. test coverage shows where no test has been, not what was checked well.',
  },
  opening: {
    cast: { left: 'nergiz', behind: 'samo', right: 'xezri' },
    Props: TestProps,
    shots: [
      { seconds: 2, speaker: 'nergiz', text: { az: 'qapaq yoxlanıb. çaynik yoxlanıb. hamısı yaşıl.', en: 'lid checked. teapot checked. all green.' }, moods: { nergiz: 'calm', samo: 'smug', xezri: 'happy' } },
      { seconds: 1.8, speaker: 'samo', text: { az: 'onda bir çay süzün, əzizim!', en: 'then pour us a tea, my dear!' }, moods: { samo: 'loving', nergiz: 'calm', xezri: 'happy' } },
      { seconds: 2, speaker: 'xezri', text: { az: 'qapaq çaynikə oturmur! hər yer çay oldu!', en: 'the lid doesn’t fit! there’s tea everywhere!' }, moods: { xezri: 'shocked', nergiz: 'shocked', samo: 'crying' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'ayrı-ayrılıqda işləyirdilər!', en: 'they worked separately!' }, moods: { nergiz: 'furious', samo: 'shocked', xezri: 'smug' } },
      { seconds: 2, speaker: 'samo', text: { az: 'ayrı-ayrılıqda biz də yaxşı ailəyik.', en: 'separately, we are a lovely family too.' }, moods: { samo: 'smug', nergiz: 'furious', xezri: 'happy' } },
    ],
  },
  parts: [together, factory, throwaway, alone, realOrFake, coverage],
  mistakes: [
    {
      title: { az: 'testdə saytın öz database-ini işlətmək', en: 'using the database of the site in a test' },
      wrong: siteTests(fileTest('new WebApplicationFactory<Program>()').replace('var site = new', 'var site =\n            new'), 'DrinkTests.Real_file_is_not_touched [FAIL]\n  Assert.False() Failure\n  Expected: False\n  Actual:   True\nTotal: 1, Failed: 1', { usings: database, program: dbProgram, rest: `${makeTables.replace('TestSite', 'WebApplicationFactory<Program>')}\n\n${model}` }),
      right: siteTests(fileTest('new TestSite()'), 'Total: 1, Failed: 0', { usings: database, program: dbProgram, rest: dbRest }),
      why: {
        az: 'birinci test `Program.cs`-dəki ünvanı olduğu kimi işlətdi və əsl `tea.db` faylına çay yazdı. ikincisi yaddaşdakı database-ə yazdı. testin əsl məlumata çatmasına yol vermə.',
        en: 'the first test used the address in `Program.cs` as it is, and wrote a tea into the real file `tea.db`. the second one wrote into the database in memory. don’t let a test reach real data.',
      },
    },
    {
      title: { az: 'testdə `await` yazmağı unutmaq', en: 'forgetting `await` in a test' },
      wrong: siteTests(waitTest(''), 'Total: 1, Failed: 0', { program: menuProgram() }),
      right: siteTests(waitTest('await '), 'MenuTests.Milkshake_is_on_the_menu [FAIL]\n  System.Net.Http.HttpRequestException : Response status code does not indicate success: 404 (Not Found).\nTotal: 1, Failed: 1', { program: menuProgram() }),
      why: {
        az: '`/menu/milkshake` 404 verir, `GetStringAsync` də buna görə exception atır. `await` olmasa, test cavabı gözləmədən bitir və yaşıl olur. compiler bunun üçün `CS4014` xəbərdarlığı verir, onu oxu.',
        en: '`/menu/milkshake` gives a 404, so `GetStringAsync` throws an exception. without `await` the test ends before the answer comes, and it is green. the compiler has the warning `CS4014` for this, do read it.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'unit test: bir hissə tək. integration test: bir neçə əsl hissə birlikdə', en: 'unit test: one piece alone. integration test: several real pieces together' },
      { az: '`WebApplicationFactory<Program>` saytı testin içində, port-suz işlədir', en: '`WebApplicationFactory<Program>` runs the site inside the test, without a port' },
      { az: '`ConfigureTestServices` test üçün service-i dəyişir', en: '`ConfigureTestServices` swaps a service for the test' },
      { az: 'öz hissələrin əsl qalsın. bank, SMS və süni intellekt fake olsun', en: 'keep your own parts real. fake the bank, the SMS and the AI' },
      { az: 'hər test təmiz database ilə başlasın', en: 'let every test start with a clean database' },
      { az: 'coverage boşluğu göstərir, testin keyfiyyətini yox', en: 'coverage shows the gaps, not how good a test is' },
    ],
  },
  game: {
    kind: 'bug',
    task: {
      az: '`/orders` 500 qaytarır, test isə yaşıldır! hansı sətir bunu buraxır?',
      en: '`/orders` returns a 500, and the test is still green! which line lets that through?',
    },
    example: { language: 'csharp', code: nullTest('    Assert.True(answer != null);') },
    bugLine: 7,
    explanation: {
      az: '`answer != null` “cavab varmı?” deyə soruşur. 500 də cavabdır. status code-u soruşmaq lazımdır.',
      en: '`answer != null` asks “is there an answer?”. a 500 is an answer too. ask for the status code.',
    },
    fixed: { language: 'csharp', code: nullTest('    Assert.Equal(\n        HttpStatusCode.OK, answer.StatusCode);') },
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: integration tests in ASP.NET Core', url: 'https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: EF Core, choosing a testing strategy', url: 'https://learn.microsoft.com/en-us/ef/core/testing/choosing-a-testing-strategy' },
    { title: 'Microsoft Learn: EF Core, testing without the real database', url: 'https://learn.microsoft.com/en-us/ef/core/testing/testing-without-the-database' },
    { title: 'Microsoft Learn: code coverage for unit tests', url: 'https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-code-coverage' },
    { title: 'Testcontainers for .NET', url: 'https://dotnet.testcontainers.org/' },
  ],
}

