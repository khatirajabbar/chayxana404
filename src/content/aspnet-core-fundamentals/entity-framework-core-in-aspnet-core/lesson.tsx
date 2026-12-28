import type { Lesson, LocalizedText, Part, Question } from '../../types'
import { program, serverForLetters } from '../teaHouseServer'
import {
  ChangesARow, ContextComes, CostComesIn, CostGoesOut, EmptyFile, FromTheFile, FromTheServer, NoAddress, NobodyBringsIt, NotebookProps,
  OneEach, OneForAll, OnlyWhatIsNeeded, ReadsRows, TablesAtOnce, TablesByMigration, WritesARow,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// ---- the pieces that the examples are made of ----

// The same version as in the topic about Entity Framework Core.
const usings = '#:package Microsoft.EntityFrameworkCore.Sqlite@10.0.16\nusing Microsoft.EntityFrameworkCore;\n'
const drinkClass = (more = '') => `class Drink\n{\n    public int Id { get; set; }\n    public string Name { get; set; } = "";\n    public int Price { get; set; }\n${more}}`
const contextClass = 'class TeaHouse : DbContext\n{\n    public TeaHouse(DbContextOptions<TeaHouse> options)\n        : base(options) { }\n\n    public DbSet<Drink> Drinks { get; set; }\n}'
const classes = '\n\n' + contextClass + '\n\n' + drinkClass()
const register = 'builder.Services.AddDbContext<TeaHouse>(options =>\n    options.UseSqlite("Data Source=tea.db"));\n'

// The first lines after the endpoints: make the tables and one tea.
const firstRows = (tables: string) => `using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider
        .GetRequiredService<TeaHouse>();
${tables}    if (!await db.Drinks.AnyAsync())
    {
        db.Drinks.Add(new Drink { Name = "tea", Price = 2 });
        await db.SaveChangesAsync();
    }
}`
const created = '    await db.Database.EnsureCreatedAsync();\n'
const run = serverForLetters(4068)
type Settings = NonNullable<Parameters<typeof run>[3]>

// Endpoints with a database behind them. `shown` is what the example is about, the page folds the rest.
const teaHouse = (endpoints: string, requests: string[], prints: string, settings: Settings & { services?: string; tables?: string } = {}) => {
  const { services = register, tables = created, ...rest } = settings
  return run(program(endpoints + '\n\n' + firstRows(tables), services), requests, prints, { usings, classes, shown: endpoints, ...rest })
}
const development = { development: true }

const list = 'app.MapGet("/drinks", async (TeaHouse db) =>\n    await db.Drinks.ToListAsync());'
const oneTea = '[{"id":1,"name":"tea","price":2}]'
const upTo = (endpoints: string, services = register) => services + 'var app = builder.Build();\n\n' + endpoints

// ---- part 1 ----

const known = 'app.MapGet("/known", async (TeaHouse db) =>\n{\n    int before = db.Drinks.Local.Count;\n    await db.Drinks.ToListAsync();\n    return "known before: " + before;\n});'
const singleton = register.replace('tea.db"));', 'tea.db"),\n    ServiceLifetime.Singleton);')

const contextIsAService: Part = {
  title: { az: 'context də bir service-dir', en: 'the context is a service too' },
  paragraphs: [
    {
      az: 'server yaddaşında saxladığın siyahı server bağlananda itir. qalmalı olan database-də saxlanır. “ORM və Entity Framework-ə giriş” dərsindəki `DbContext` burada da həmin class-dır, yalnız onu bu dəfə `new` ilə sən yaratmırsan: service container yaradır.',
      en: 'a list in the memory of the server is gone when the server closes. what has to stay goes into a database. the `DbContext` from the lesson “introduction to ORM and Entity Framework” is the same class here, but this time you don’t make it with `new`: the service container does.',
    },
    {
      az: '`builder.Services.AddDbContext<TeaHouse>(options => options.UseSqlite(…))` context-i siyahıya yazır və hansı database olduğunu deyir. bu ayar context-ə constructor ilə çatır, ona görə class-da `DbContextOptions<TeaHouse>` alan constructor olmalıdır. sonra handler onu parametr kimi istəyir: `(TeaHouse db) => …`.',
      en: '`builder.Services.AddDbContext<TeaHouse>(options => options.UseSqlite(…))` puts the context on the list and says which database it is. that setting reaches the context through its constructor, so the class needs a constructor that takes `DbContextOptions<TeaHouse>`. then a handler asks for it as a parameter: `(TeaHouse db) => …`.',
    },
    {
      az: '`AddDbContext` context-i scoped yazır: hər sorğuya təzəsi, sorğu bitəndə `Dispose`. bu yaxşıdır, çünki context gördüyü obyektləri yadda saxlayır (EF onları izləyir), bir qonağın yaddaşı o birinə keçməməlidir. həm də bir context eyni anda iki iş görə bilməz: hər `Async` çağırışını `await` ilə gözlə.',
      en: '`AddDbContext` registers the context as scoped: a fresh one for every request, and a `Dispose` when the request ends. that is good, because a context remembers the objects it has seen (EF tracks them), and the memory of one guest should not reach the next one. a context also can’t do two things at the same time: wait for every `Async` call with `await`.',
    },
    {
      az: 'misallarda SQLite var: bütöv database bir fayldır, `tea.db`. SQLite-ın package-i `Microsoft.EntityFrameworkCore.Sqlite`-dır. başqa database üçün başqa package qoşulur və `UseSqlite` əvəzinə, məsələn, SQL Server üçün `UseSqlServer` yazılır.',
      en: 'the examples use SQLite: the whole database is one file, `tea.db`. the package for SQLite is `Microsoft.EntityFrameworkCore.Sqlite`. for another database you add another package and write, for example, `UseSqlServer` for SQL Server where `UseSqlite` stands now.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə menyunu database-dən oxumaq istəyir. context haradan gəlsin?', en: 'lalə wants to read the menu from the database. where should the context come from?' },
  choices: [
    {
      label: same('`AddDbContext`'),
      mood: 'happy',
      says: { az: 'istədim, gətirdilər. qapısını da özləri bağladı!', en: 'i asked, it came. they even close the door!' },
      example: teaHouse(list, ['GET /drinks'], 'GET /drinks -> 200 ' + oneTea, { shown: upTo(list) }),
      meaning: {
        az: 'handler-də nə `new`, nə `Dispose` var. siyahı JSON oldu. cədvəli və ilk çayı yaradan kod “bütün fayl”-dadır, ona üçüncü hissədə baxacağıq.',
        en: 'there is no `new` and no `Dispose` in the handler. the list became JSON. the code that makes the table and the first tea is in “the whole file”, we get to it in part three.',
      },
      Picture: ContextComes,
    },
    {
      label: { az: '`AddDbContext` unudulub', en: '`AddDbContext` is missing' },
      mood: 'shocked',
      says: { az: 'dəftəri istədim, məndən body istəyirlər?!', en: 'i asked for the notebook, they want a body?!' },
      example: run(program(list), ['GET /drinks'], 'GET /drinks -> 500 System.InvalidOperationException: Body was inferred but the method does not allow inferred body parameters.', { usings, classes, ...development }),
      meaning: {
        az: 'bu xətanı tanıyırsan: `TeaHouse` siyahıda yoxdur, framework onu body-dən oxumağa çalışır. bir sətir çatmır.',
        en: 'you know this error: `TeaHouse` is not on the list, and the framework tries to read it from the body. one line is missing.',
      },
      Picture: NobodyBringsIt,
    },
    {
      label: { az: 'iki sorğu, adi qeydiyyat', en: 'two requests, the usual way' },
      mood: 'calm',
      says: { az: 'hər gələnə təzə vərəq. köhnə söhbət qalmır.', en: 'a fresh page for everybody. no old stories.' },
      example: teaHouse(known, ['GET /known', 'GET /known'], 'GET /known -> 200 known before: 0\nGET /known -> 200 known before: 0', { shown: upTo(known) }),
      meaning: {
        az: '`Drinks.Local` context-in artıq yadda saxladığı içməlilərdir. hər iki sorğuda 0-dır: ikinci qonaq təzə context aldı.',
        en: '`Drinks.Local` holds the drinks that this context already remembers. it is 0 in both requests: the second guest got a fresh context.',
      },
      Picture: OneEach,
    },
    {
      label: { az: 'iki sorğu, `Singleton` ilə', en: 'two requests, with `Singleton`' },
      mood: 'crying',
      says: { az: 'hamı bir dəftərdə! kimin sözüdür bu?!', en: 'everybody in one notebook! who wrote this?!' },
      example: teaHouse(known, ['GET /known', 'GET /known'], 'GET /known -> 200 known before: 1\nGET /known -> 200 known before: 1', { services: singleton, shown: upTo(known, singleton) }),
      meaning: {
        az: 'birinci sorğu hələ heç nə oxumamış context bir içməli tanıyır: açılışdakı kodun əlavə etdiyi çay. bir context hamıya qalıb. iki sorğu eyni anda gəlsə, onu birlikdə işlədəcəklər, buna isə icazə yoxdur.',
        en: 'the first request has read nothing yet, and the context already knows a drink: the tea that the code at the start added. one context is left for everybody. if two requests come at the same moment, both use it at once, and that is not allowed.',
      },
      Picture: OneForAll,
    },
  ],
}

// ---- part 2 ----

const settingsFile = 'File.WriteAllText(\n    "appsettings.json", """\n{\n  "ConnectionStrings": {\n    "TeaHouse": "Data Source=tea.db"\n  }\n}\n""");\n'
const bigVariable = 'Environment.SetEnvironmentVariable(\n    "ConnectionStrings__TeaHouse",\n    "Data Source=big.db");\n'
const connected = 'var connection = builder.Configuration\n    .GetConnectionString("TeaHouse")\n    ?? throw new InvalidOperationException(\n        "no connection string TeaHouse");\nbuilder.Services.AddDbContext<TeaHouse>(options =>\n    options.UseSqlite(connection));\n'
const where = 'app.MapGet("/where", (TeaHouse db) =>\n    db.Database.GetConnectionString());'
const connect = (before: string, prints: string, shown: string) =>
  run(before + '\n' + program(where, connected), ['GET /where'], prints, { usings, classes, shown })

const theAddress: Part = {
  title: { az: 'database-in ünvanı koda yazılmır', en: 'the address of the database is not in the code' },
  paragraphs: [
    {
      az: 'öz kompüterində bir database var, serverdə başqası. deməli, ünvan ayardır, yeri də konfiqurasiyadır. ona connection string deyilir: içində faylın yolu, ya da serverin adı, database-in adı, istifadəçi olur.',
      en: 'there is one database on your computer and another one on the server. so the address is a setting, and it belongs in the configuration. it is called a connection string: it holds the path of a file, or the name of a server, the name of the database and a user.',
    },
    {
      az: 'bunun üçün hazır bölmə var: `ConnectionStrings`. `GetConnectionString("TeaHouse")` elə `Configuration["ConnectionStrings:TeaHouse"]` deməkdir. serverdə onu environment variable ilə əvəz edirsən, adı `ConnectionStrings__TeaHouse`-dur.',
      en: 'there is a section for it: `ConnectionStrings`. `GetConnectionString("TeaHouse")` means the same as `Configuration["ConnectionStrings:TeaHouse"]`. on the server you replace it with an environment variable called `ConnectionStrings__TeaHouse`.',
    },
    {
      az: 'olmayan açar `null` qaytarır, SQLite isə `null` ilə də səssizcə boş bir database açır və sən yalnız “no such table” görürsən. ona görə `??` ilə yoxla: solda `null` varsa, `throw` işləyir və server səbəbi deyib dayanır.',
      en: 'a missing key returns `null`, and with a `null` SQLite quietly opens an empty database, so all you see is “no such table”. so check it with `??`: when there is a `null` on its left, the `throw` runs, and the server says why and stops.',
    },
    {
      az: 'connection string-də parol varsa, o, `appsettings.json`-a yazılmır, o fayl Git-ə düşür.',
      en: 'a connection string with a password does not go into `appsettings.json`, that file ends up in Git.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri zirzəmidəki dəftəri axtarır. ünvanı kim dedi?', en: 'xəzri looks for the notebook in the cellar. who gave the address?' },
  choices: [
    {
      label: same('`appsettings.json`'),
      mood: 'happy',
      says: { az: 'zirzəmi, birinci qapı: tea.db! tapdım!', en: 'cellar, first door: tea.db! found it!' },
      example: connect(settingsFile, 'GET /where -> 200 Data Source=tea.db', settingsFile + '\nvar builder = WebApplication.CreateBuilder(args);\n' + connected),
      meaning: {
        az: 'kodda yalnız `TeaHouse` adı var, ünvan fayldan gəldi. `/where` yalnız bu misal üçündür: həqiqi saytda connection string heç vaxt qonağa göstərilmir.',
        en: 'the code only has the name `TeaHouse`, the address came from the file. `/where` is only for this example: a real site never shows its connection string to a guest.',
      },
      Picture: FromTheFile,
    },
    {
      label: { az: 'serverin environment variable-ı', en: 'an environment variable of the server' },
      mood: 'smug',
      says: { az: 'külək istiqamətini dəyişdi. indi big.db-yə!', en: 'the wind has turned. to big.db now!' },
      example: connect(settingsFile + bigVariable, 'GET /where -> 200 Data Source=big.db', settingsFile + bigVariable),
      meaning: {
        az: 'fayl da, kod da eynidir. variable sonra oxunduğu üçün qalib gəldi və server başqa database ilə işləyir.',
        en: 'the file and the code are the same. the variable is read later, so it won, and the server works with another database.',
      },
      Picture: FromTheServer,
    },
    {
      label: { az: 'heç kim', en: 'nobody' },
      mood: 'furious',
      says: { az: 'ünvan yoxdur?! onda qapını heç açmıram!', en: 'no address?! then i’m not even opening!' },
      example: connect('', 'Unhandled exception. System.InvalidOperationException: no connection string TeaHouse', connected),
      meaning: {
        az: 'server açılmadı və nəyin çatmadığını ad ilə dedi. `??` olmasa, səbəbi saatlarla cədvəllərdə axtarardın.',
        en: 'the server did not open, and it named what is missing. without the `??` you would search for the reason among the tables for hours.',
      },
      Picture: NoAddress,
    },
  ],
}

// ---- part 3 ----

const migrationUsings = usings + 'using Microsoft.EntityFrameworkCore.Infrastructure;\nusing Microsoft.EntityFrameworkCore.Migrations;\n'
const model = `        modelBuilder.Entity("Drink", b =>
        {
            b.Property<int>("Id").ValueGeneratedOnAdd();
            b.Property<string>("Name").IsRequired();
            b.Property<int>("Price");
            b.HasKey("Id");
            b.ToTable("Drinks");
        });
`
const migration = `

// The two classes below are what "dotnet ef migrations add Start" writes, a bit shorter.
[DbContext(typeof(TeaHouse))]
[Migration("20261228214242_Start")]
class Start : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Drinks",
            columns: table => new
            {
                Id = table.Column<int>(nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                Name = table.Column<string>(nullable: false),
                Price = table.Column<int>(nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Drinks", x => x.Id);
            });
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(name: "Drinks");
    }

    protected override void BuildTargetModel(ModelBuilder modelBuilder)
    {
${model}    }
}

[DbContext(typeof(TeaHouse))]
class TeaHouseModelSnapshot : ModelSnapshot
{
    protected override void BuildModel(ModelBuilder modelBuilder)
    {
${model}    }
}`
const migrated = '    await db.Database.MigrateAsync();\n'

const tablesFirst: Part = {
  title: { az: 'cədvəllər nə vaxt yaranır?', en: 'when are the tables made?' },
  paragraphs: [
    {
      az: '`AddDbContext` database yaratmır. cədvəl yoxdursa, birinci sorğu exception ilə bitir. cədvəlləri və ilk məlumatı `app.Run()`-dan əvvəl hazırlamaq olar. amma orada hələ sorğu yoxdur, context isə scoped-dur. ona görə “service container” dərsindəki kimi əl ilə scope açırıq: `app.Services.CreateScope()`.',
      en: '`AddDbContext` does not make a database. without the tables, the first request ends with an exception. you can prepare the tables and the first rows before `app.Run()`. but there is no request there yet, and the context is scoped. so we open a scope by hand, as in the lesson about the service container: `app.Services.CreateScope()`.',
    },
    {
      az: 'iki yol var. `EnsureCreatedAsync()` database yoxdursa, cədvəlləri birbaşa class-lardan yaradır. sınaq üçün rahatdır, amma sonrakı dəyişikliklərdən xəbəri olmur. `MigrateAsync()` isə hələ tətbiq olunmamış migration-ları işlədir, həqiqi layihədə bu lazımdır. ikisini birlikdə yazma: `EnsureCreated`-dən sonra migration “cədvəl artıq var” deyib yıxılır.',
      en: 'there are two ways. `EnsureCreatedAsync()` makes the tables straight from your classes when there is no database. that is handy for trying things out, but it knows nothing of later changes. `MigrateAsync()` runs the migrations that have not been applied yet, and that is what a real project needs. don’t write both: after `EnsureCreated` a migration fails with “the table already exists”.',
    },
    {
      az: 'migration-ları server açılanda işlətmək sadə saytlar üçün olar. Microsoft-un sənədi `Production`-da bunu yaxşı düşünməyi məsləhət görür: server cədvəlləri dəyişmək icazəsi almalı olur, SQL-i də işləməzdən əvvəl heç kim oxumur. orada migration adətən ayrıca addımdır.',
      en: 'running migrations at the start is fine for a simple site. Microsoft’s documentation tells you to think carefully before you do it in `Production`: the server needs the right to change tables, and nobody reads the SQL before it runs. there, a migration is usually a step of its own.',
    },
    {
      az: 'migration-ın özünü necə yaratmaq “migration-lar və database sxeminin dəyişməsi” dərsindədir. `dotnet ef migrations add` ASP.NET Core layihəsində də eyni əmrdir, context-i `Program.cs`-dəki qeydiyyatdan tapır.',
      en: 'how to make a migration is in the lesson “migrations and database schema evolution”. `dotnet ef migrations add` is the same command in an ASP.NET Core project, it finds the context through the registration in `Program.cs`.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud dəftəri ilk dəfə açır. cədvəli kim çəkib?', en: 'noxud opens the notebook for the first time. who drew the table?' },
  choices: [
    {
      label: { az: 'heç kim', en: 'nobody' },
      mood: 'shocked',
      says: { az: 'dəftər boşdur! direktorun menyusu hanı?!', en: 'it’s empty! where is the director’s menu?!' },
      example: run(program(list, register), ['GET /drinks'], "GET /drinks -> 500 Microsoft.Data.Sqlite.SqliteException (0x80004005): SQLite Error 1: 'no such table: Drinks'.", { usings, classes, ...development }),
      meaning: {
        az: 'SQLite boş fayl yaratdı, cədvəl isə yoxdur. xətanın mətni bunu açıq deyir (misal `Development`-dədir).',
        en: 'SQLite made an empty file, but there is no table in it. the text of the error says it clearly (the example runs in `Development`).',
      },
      Picture: EmptyFile,
    },
    {
      label: same('`EnsureCreatedAsync`'),
      mood: 'smug',
      says: { az: 'bir göz qırpımında! tarixçə nəyə lazımdır?', en: 'in the blink of an eye! who needs history?' },
      example: teaHouse(list, ['GET /drinks'], 'GET /drinks -> 200 ' + oneTea, { shown: firstRows(created) }),
      meaning: {
        az: '`AnyAsync()` “heç olmasa bir sətir varmı?” deyə soruşur. onsuz server hər açılanda menyuya bir çay da əlavə olunardı.',
        en: '`AnyAsync()` asks “is there at least one row?”. without it, every start of the server would add another tea to the menu.',
      },
      Picture: TablesAtOnce,
    },
    {
      label: same('`MigrateAsync`'),
      mood: 'happy',
      says: { az: 'hər addım yazılıb. mən buna idarəetmə deyirəm!', en: 'every step on record. that’s what i call management!' },
      example: teaHouse(
        'app.MapGet("/migrations", async (TeaHouse db) =>\n    await db.Database.GetAppliedMigrationsAsync());\n' + list, ['GET /migrations', 'GET /drinks'],
        'GET /migrations -> 200 ["20261228214242_Start"]\nGET /drinks -> 200 ' + oneTea,
        { usings: migrationUsings, tables: migrated, classes: classes + migration, shown: firstRows(migrated) },
      ),
      meaning: {
        az: 'cədvəli `Start` migration-ı yaratdı, adı da database-də qaldı. növbəti açılışda o, bir də işləməyəcək. migration “bütün fayl”-dadır.',
        en: 'the migration `Start` made the table, and its name stayed in the database. at the next start it will not run again. the migration is in “the whole file”.',
      },
      Picture: TablesByMigration,
    },
  ],
}

// ---- part 4 ----

const one = 'app.MapGet("/drinks/{id:int}", async (\n    int id, TeaHouse db) =>\n{\n    var drink = await db.Drinks.FindAsync(id);\n    return drink == null\n        ? Results.NotFound()\n        : Results.Ok(drink);\n});'
const post = 'app.MapPost("/drinks", async (\n    Drink drink, TeaHouse db) =>\n{\n    db.Drinks.Add(drink);\n    await db.SaveChangesAsync();\n    return Results.Created(\n        "/drinks/" + drink.Id, drink);\n});'
const put = 'app.MapPut("/drinks/{id:int}", async (\n    int id, Drink input, TeaHouse db) =>\n{\n    var drink = await db.Drinks.FindAsync(id);\n    if (drink == null)\n    {\n        return Results.NotFound();\n    }\n    drink.Price = input.Price;\n    await db.SaveChangesAsync();\n    return Results.NoContent();\n});'
const cocoa = 'POST /drinks\n{"name":"cocoa","price":4}'

const requestToRow: Part = {
  title: { az: 'sorğudan sətrə, sətirdən cavaba', en: 'from a request to a row, from a row to an answer' },
  paragraphs: [
    {
      az: 'EF hissəsini “Entity Framework ilə CRUD əməliyyatları” dərsindən bilirsən. burada yeni olan iki şeydir: hər method-un `Async` variantı və cavabın status kodu.',
      en: 'you know the EF part from the lesson “performing CRUD operations with Entity Framework”. two things are new here: the `Async` version of every method, and the status code of the answer.',
    },
    {
      az: 'database cavab verənə qədər server thread-i boş dayanmamalıdır. `ToListAsync`, `FindAsync` və `SaveChangesAsync` gözləyəndə thread-i buraxır, o da başqa qonağa xidmət edir. ona görə serverdə `Async` variantları seçilir, handler-in qabağında da `async` yazılır. bizim SQLite burada istisnadır: onun `Async` method-ları thread-i buraxmır. SQL Server və PostgreSQL kimi server database-lərində isə qazanc realdır.',
      en: 'while the database is working, a thread of the server should not just stand there. `ToListAsync`, `FindAsync` and `SaveChangesAsync` let the thread go while they wait, and it serves another guest. so on a server people pick the `Async` versions, and put an `async` in front of the handler. our SQLite is an exception: its `Async` methods do not let the thread go. with a database server like SQL Server or PostgreSQL the gain is real.',
    },
    {
      az: 'cavab belə seçilir. oxudun: `Results.Ok(drink)`, 200. sətir yoxdur: `Results.NotFound()`, 404. yaratdın: `Results.Created(ünvan, obyekt)`, 201, ünvan `Location` header-inə yazılır. dəyişdin və ya sildin: `Results.NoContent()`, 204, “oldu, əlavə sözüm yoxdur”.',
      en: 'this is how you pick the answer. you read something: `Results.Ok(drink)`, 200. there is no such row: `Results.NotFound()`, 404. you created something: `Results.Created(address, object)`, 201, and the address goes into the header `Location`. you changed or deleted something: `Results.NoContent()`, 204, “done, nothing more to say”.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə dəftərin başındadır. qonaq nə istəyir?', en: 'lalə keeps the notebook. what does the guest want?' },
  choices: [
    {
      label: { az: 'oxumaq', en: 'to read' },
      mood: 'calm',
      says: { az: 'birinci var. doqquzuncu? belə sətir yoxdur.', en: 'number one is here. nine? there’s no such row.' },
      example: teaHouse(one, ['GET /drinks/1', 'GET /drinks/9'], 'GET /drinks/1 -> 200 {"id":1,"name":"tea","price":2}\nGET /drinks/9 -> 404 '),
      meaning: {
        az: '`FindAsync` sətri açarı ilə axtarır, tapmayanda exception yox, `null` verir. onu 404-ə sən çevirirsən.',
        en: '`FindAsync` looks for a row by its key, and when there is none it gives `null` and no exception. you turn that into a 404.',
      },
      Picture: ReadsRows,
    },
    {
      label: { az: 'əlavə etmək', en: 'to add' },
      mood: 'happy',
      says: { az: 'yazdım və saxladım! nömrəsi ikidir.', en: 'written and saved! it’s number two.' },
      example: teaHouse(post + '\n' + list, [cocoa, 'GET /drinks'], cocoa + '\n-> 201 {"id":2,"name":"cocoa","price":4}\nGET /drinks -> 200 [{"id":1,"name":"tea","price":2},{"id":2,"name":"cocoa","price":4}]', { shown: post }),
      meaning: {
        az: 'JSON-dan `Drink` yarandı, `SaveChangesAsync` onu yazdı. `Id`-ni database verdi, EF də obyektə qoydu, ona görə cavabda görünür. (burada body-dən bütöv `Drink` oxuyuruq. bunun niyə təhlükəli olduğunu növbəti hissədə görəcəksən.)',
        en: 'the JSON became a `Drink`, and `SaveChangesAsync` wrote it. the database gave the `Id` and EF put it into the object, that is why it is in the answer. (here we read a whole `Drink` from the body. the next part shows why that is dangerous.)',
      },
      Picture: WritesARow,
    },
    {
      label: { az: 'dəyişmək', en: 'to change' },
      mood: 'smug',
      says: { az: 'qiymət beş oldu. artıq söz yoxdur.', en: 'the price is five now. nothing more to say.' },
      example: teaHouse(put + '\n' + list, ['PUT /drinks/1\n{"price":5}', 'PUT /drinks/9\n{"price":5}', 'GET /drinks'], 'PUT /drinks/1\n{"price":5}\n-> 204 \nPUT /drinks/9\n{"price":5}\n-> 404 \nGET /drinks -> 200 [{"id":1,"name":"tea","price":5}]', { shown: put }),
      meaning: {
        az: 'əvvəl sətri tapırıq, sonra property-ni dəyişirik, EF fərqi özü görür və yazır. silmək də belədir, ortada `db.Drinks.Remove(drink)` olur.',
        en: 'first we find the row, then we change the property, and EF sees the difference and writes it. deleting works the same way, with `db.Drinks.Remove(drink)` in the middle.',
      },
      Picture: ChangesARow,
    },
  ],
}

// ---- part 5 ----

const cost = '    public int Cost { get; set; } = 1;\n'
const withCost = { classes: '\n\n' + contextClass + '\n\n' + drinkClass(cost) }
const cheat = 'POST /drinks\n{"name":"cocoa","price":4,"cost":-100}'
const dtoClasses = '\n\nclass DrinkDto\n{\n    public int Id { get; set; }\n    public string Name { get; set; } = "";\n    public int Price { get; set; }\n}\n\nclass NewDrink\n{\n    public string Name { get; set; } = "";\n    public int Price { get; set; }\n}'
const dtoOut = 'app.MapGet("/drinks", async (TeaHouse db) =>\n    await db.Drinks\n        .Select(drink => new DrinkDto\n        {\n            Id = drink.Id,\n            Name = drink.Name,\n            Price = drink.Price\n        })\n        .ToListAsync());'
const dtoIn = 'app.MapPost("/drinks", async (\n    NewDrink input, TeaHouse db) =>\n{\n    var drink = new Drink\n    {\n        Name = input.Name,\n        Price = input.Price\n    };\n    db.Drinks.Add(drink);\n    await db.SaveChangesAsync();\n    return Results.Created(\n        "/drinks/" + drink.Id, null);\n});'

const overTheCounter: Part = {
  title: { az: 'cədvəl içəridə qalsın, qonağa DTO', en: 'the table stays inside, the guest gets a DTO' },
  paragraphs: [
    {
      az: 'entity cədvəlin güzgüsüdür, orada qonağa aid olmayan sütunlar da olur. `Drink`-ə indi `Cost` əlavə edirik: çayın bizə neçəyə başa gəldiyi. entity-ni olduğu kimi qaytarsan, `Cost` da gedir.',
      en: 'an entity is the mirror of a table, and a table also has columns that are none of the guest’s business. we now add a `Cost` to `Drink`: what the tea costs us. if you return the entity as it is, the `Cost` goes out with it.',
    },
    {
      az: 'əks tərəf daha təhlükəlidir. entity-ni body-dən oxusan, qonaq JSON-a istədiyi sahəni yazar, binding də doldurar. buna over-posting deyilir: göndərməli olduğundan artığını göndərmək.',
      en: 'the other direction is more dangerous. if you read the entity from the body, a guest can write any field into the JSON, and the binding fills it in. this is called over-posting: sending more than one is supposed to send.',
    },
    {
      az: 'həlli DTO-dur (data transfer object): yalnız gedib-gələn sahələri olan ayrıca kiçik class. biri qayıdan üçün (`DrinkDto`), biri gələn üçün (`NewDrink`). oxuyanda `Select` ilə entity-dən DTO düzəldirsən. bunun bir xeyri də var: “LINQ ilə sorğular və performansın əsasları” dərsindəki kimi, database-dən yalnız lazım olan sütunlar gəlir.',
      en: 'the solution is a DTO (data transfer object): a small class of its own that only has the fields that travel. one for what goes out (`DrinkDto`), one for what comes in (`NewDrink`). when you read, you make the DTO from the entity with `Select`. there is a bonus: as in the lesson “querying with LINQ and performance essentials”, only the columns you need come from the database.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud qonaqla dəftərin arasında durub. nə keçsin?', en: 'noxud stands between the guest and the notebook. what may pass?' },
  choices: [
    {
      label: { az: 'bütöv entity çölə', en: 'the whole entity goes out' },
      mood: 'shocked',
      says: { az: 'çayın bizə birə başa gəldiyini kim dedi?!', en: 'who told them that the tea costs us one?!' },
      example: teaHouse(list, ['GET /drinks'], 'GET /drinks -> 200 [{"id":1,"name":"tea","price":2,"cost":1}]', { ...withCost, shown: list }),
      meaning: {
        az: 'endpoint dəyişməyib, yalnız class-a property əlavə olundu. o da həmin gün JSON-a düşdü. sabah bu, parol ola bilər.',
        en: 'the endpoint has not changed, only a property was added to the class. and that same day it was in the JSON. tomorrow it could be a password.',
      },
      Picture: CostGoesOut,
    },
    {
      label: { az: 'bütöv entity içəri', en: 'the whole entity comes in' },
      mood: 'crying',
      says: { az: 'mənfi yüz?! kakao bizə pul verir?!', en: 'minus one hundred?! cocoa pays us?!' },
      example: teaHouse(post, [cheat], cheat + '\n-> 201 {"id":2,"name":"cocoa","price":4,"cost":-100}', { ...withCost, shown: post }),
      meaning: {
        az: 'qonaq bilmədiyi sahəni də doldurdu, heç kim dayandırmadı. eyni yolla `id` də göndərə bilər.',
        en: 'the guest filled in a field that is none of their business, and nobody stopped it. an `id` could be sent in the same way.',
      },
      Picture: CostComesIn,
    },
    {
      label: { az: 'yalnız DTO', en: 'only DTOs' },
      mood: 'smug',
      says: { az: 'mənim adım, mənim qiymətim. qalanı sirrdir.', en: 'my name, my price. the rest is a secret.' },
      example: teaHouse(dtoIn + '\n' + dtoOut, [cheat, 'GET /drinks'], cheat + '\n-> 201 \nGET /drinks -> 200 [{"id":1,"name":"tea","price":2},{"id":2,"name":"cocoa","price":4}]', { classes: withCost.classes + dtoClasses, shown: dtoIn }),
      meaning: {
        az: '`NewDrink`-də `Cost` yoxdur, ona görə `-100` heç yerə düşmədi. siyahı da `DrinkDto`-dan yığılıb. `Select` olan endpoint və class-lar “bütün fayl”-dadır.',
        en: 'there is no `Cost` in `NewDrink`, so the `-100` went nowhere. the list is made of `DrinkDto` too. the endpoint with `Select` and the classes are in “the whole file”.',
      },
      Picture: OnlyWhatIsNeeded,
    },
  ],
}

// ---- questions ----

const catClasses = '\n\nclass Shelter : DbContext\n{\n    public Shelter(DbContextOptions<Shelter> options)\n        : base(options) { }\n\n    public DbSet<Cat> Cats { get; set; }\n}\n\nclass Cat\n{\n    public int Id { get; set; }\n    public string Name { get; set; } = "";\n}'
const catEndpoint = 'app.MapGet("/cats/{id:int}", async (\n    int id, Shelter db) =>\n{\n    var cat = await db.Cats.FindAsync(id);\n    return cat == null\n        ? Results.NotFound()\n        : Results.Ok(cat);\n});'
const catProgram = program(
  catEndpoint + '\n\nusing (var scope = app.Services.CreateScope())\n{\n    var db = scope.ServiceProvider\n        .GetRequiredService<Shelter>();\n    await db.Database.EnsureCreatedAsync();\n}',
  'builder.Services.AddDbContext<Shelter>(options =>\n    options.UseSqlite("Data Source=cats.db"));\n',
)

const quiz: Question[] = [
  {
    kind: 'choice', id: 'which-lifetime', idea: 'service',
    question: { az: '`AddDbContext<Shop>(…)` yazıldı. eyni anda üç sorğu gəlir. neçə `Shop` obyekti işləyir?', en: '`AddDbContext<Shop>(…)` is in place, and three requests come at the same moment. how many `Shop` objects are at work?' },
    options: [
      { az: 'üç, hər sorğunun özününkü', en: 'three, one for each request' },
      { az: 'bir, hamı üçün eyni', en: 'one, the same for all' },
      { az: 'heç biri, `new Shop()` yazılmayıb', en: 'none, nobody wrote `new Shop()`' },
      { az: 'hər cədvəl üçün bir dənə', en: 'one for every table' },
    ],
    explanation: {
      az: '`AddDbContext` context-i scoped yazır. bir context-i iki sorğu eyni anda işlədə bilməz.',
      en: '`AddDbContext` registers the context as scoped. two requests must not use one context at the same time.',
    },
  },
  {
    kind: 'choice', id: 'server-address', idea: 'connection',
    question: { az: 'faylda `"ConnectionStrings": { "Shop": … }` var. serverdə başqa database lazımdır. hansı environment variable-ı qoyursan?', en: 'the file has `"ConnectionStrings": { "Shop": … }`. the server needs another database. which environment variable do you set?' },
    options: [
      same('`ConnectionStrings__Shop`'),
      same('`ConnectionStrings_Shop`'),
      same('`Shop__ConnectionString`'),
      same('`UseSqlite__Shop`'),
    ],
    explanation: {
      az: '`GetConnectionString("Shop")` çağırışı `ConnectionStrings:Shop` açarını oxuyur, variable-da `:` iki alt xətt olur.',
      en: '`GetConnectionString("Shop")` reads the key `ConnectionStrings:Shop`, and in a variable the `:` becomes two underscores.',
    },
  },
  {
    kind: 'choice', id: 'no-such-table', idea: 'tables',
    question: { az: 'yeni layihədə birinci sorğu “no such table: Cats” verir. nə unudulub?', en: 'in a new project the first request says “no such table: Cats”. what was forgotten?' },
    options: [
      { az: 'migration-ları tətbiq etmək', en: 'applying the migrations' },
      { az: 'context-i siyahıya yazmaq', en: 'putting the context on the list of services' },
      { az: 'handler-ə `async` yazmaq', en: 'writing `async` in front of the handler' },
      { az: '`Results.Ok` qaytarmaq', en: 'returning `Results.Ok`' },
    ],
    explanation: {
      az: 'context gəlib və database-ə çatıb, amma cədvəl hələ yaranmayıb. `AddDbContext` cədvəl yaratmır.',
      en: 'the context came and reached the database, but the table was never made. `AddDbContext` makes no tables.',
    },
  },
  {
    kind: 'choice', id: 'cat-seven', idea: 'crud',
    question: { az: 'cədvəl boşdur. `GET /cats/7` nə alır?', en: 'the table is empty. what does `GET /cats/7` get?' },
    example: run(catProgram, ['GET /cats/7'], 'GET /cats/7 -> 404 ', { usings, classes: catClasses, shown: catEndpoint }),
    options: [same('404'), same('500'), { az: '200 və `null`', en: '200 and `null`' }, { az: '204, boş cavab', en: '204, an empty answer' }],
    explanation: {
      az: '`FindAsync` tapmayanda `null` verir, exception atmır. kod `null` görüb 404 qaytarır.',
      en: '`FindAsync` gives `null` when it finds nothing, it does not throw. the code sees the `null` and returns a 404.',
    },
  },
  {
    kind: 'choice', id: 'code-for-create', idea: 'crud',
    question: { az: '`POST /cats` yeni sətir yaratdı. ən uyğun cavab hansıdır?', en: '`POST /cats` made a new row. which answer fits best?' },
    options: [
      same('`Results.Created("/cats/" + cat.Id, cat)`'),
      same('`Results.NotFound()`'),
      same('`Results.Problem("a new cat has arrived")`'),
      same('`Results.Ok("SaveChangesAsync")`'),
    ],
    explanation: {
      az: '201 “yaradıldı” deməkdir, `Location` header-i də yeni sətrin ünvanını deyir.',
      en: 'a 201 means “created”, and the header `Location` gives the address of the new row.',
    },
  },
  {
    kind: 'choice', id: 'guest-is-admin', idea: 'dto',
    question: { az: '`MapPost("/users", async (User user, Shop db) => …)`. `User` entity-sində `IsAdmin` var. təhlükə nədir?', en: '`MapPost("/users", async (User user, Shop db) => …)`. the entity `User` has an `IsAdmin`. what is the danger?' },
    options: [
      { az: 'qonaq JSON-da `"isAdmin": true` göndərə bilər', en: 'a guest can send `"isAdmin": true` in the JSON' },
      { az: '`IsAdmin` sütunu database-dən silinə bilər', en: 'the column `IsAdmin` can disappear from the database' },
      { az: 'server hər `User` üçün yenidən açılar', en: 'the server restarts for every `User`' },
      { az: 'binding `bool` tipini oxuya bilmir', en: 'the binding can’t read the type `bool`' },
    ],
    explanation: {
      az: 'bu, over-posting-dir. body üçün yalnız lazım olan sahələri saxlayan DTO yaz.',
      en: 'this is over-posting. write a DTO for the body that only has the fields you need.',
    },
  },
  {
    kind: 'choice', id: 'scope-at-start', idea: 'tables',
    question: { az: '`app.Run()`-dan əvvəl context lazımdır. niyə əvvəl `CreateScope()` yazılır?', en: 'you need the context before `app.Run()`. why is there a `CreateScope()` first?' },
    options: [
      { az: 'context scoped-dur, orada isə hələ sorğu yoxdur', en: 'the context is scoped, and there is no request yet' },
      { az: '`CreateScope()` database faylını yaradır', en: '`CreateScope()` makes the file of the database' },
      { az: 'onsuz `appsettings.json` oxunmur', en: 'without it, nobody reads `appsettings.json`' },
      { az: 'o, migration-ları işə salır', en: 'it runs the migrations' },
    ],
    explanation: {
      az: 'sorğu gələndə scope-u framework açır. burada onu özün açırsan, blok bitəndə context də bağlanır.',
      en: 'when a request comes, the framework opens the scope. here you open it yourself, and at the end of the block the context is closed too.',
    },
  },
  {
    kind: 'choice', id: 'why-async', idea: 'crud',
    question: { az: 'SQL Server ilə işləyən saytda `ToList()` əvəzinə `await ToListAsync()` nə verir?', en: 'on a site with SQL Server, what do you get from `await ToListAsync()` in place of `ToList()`?' },
    options: [
      { az: 'gözləyəndə thread başqa sorğuya keçə bilir', en: 'while it waits, the thread can serve another request' },
      { az: 'sorğunun SQL mətni daha qısa olur', en: 'the SQL of the query gets shorter' },
      { az: 'bir context iki sorğunu eyni anda aparır', en: 'one context runs two queries at the same time' },
      { az: 'dəyişikliklər `SaveChanges`-siz yazılır', en: 'changes are written without `SaveChanges`' },
    ],
    explanation: {
      az: 'SQL eynidir, database də eyni işi görür. qazanc boş dayanmayan thread-dədir.',
      en: 'the SQL is the same, and the database does the same work. what you win is a thread that does not stand around.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-add-db-context', idea: 'service',
    question: { az: '`AddDbContext` nə edir?', en: 'what does `AddDbContext` do?' },
    options: [
      { az: 'context-i service-lər siyahısına yazır', en: 'it puts the context on the list of services' },
      { az: 'database-də cədvəlləri yaradır', en: 'it makes the tables in the database' },
      { az: 'dəyişiklikləri database-ə yazır', en: 'it writes the changes to the database' },
    ],
    explanation: { az: 'cədvəlləri migration yaradır, dəyişiklikləri isə `SaveChangesAsync` yazır.', en: 'the tables come from a migration, and `SaveChangesAsync` writes the changes.' },
  },
  {
    kind: 'choice', id: 'k-connection-string', idea: 'connection',
    question: { az: 'connection string nədir?', en: 'what is a connection string?' },
    options: [
      { az: 'database-in harada olduğunu deyən ayar', en: 'a setting that says where the database is' },
      { az: 'iki cədvəli bir-birinə bağlayan sütun', en: 'a column that ties two tables together' },
      { az: 'endpoint-in ünvanına yazılan query', en: 'the query in the address of an endpoint' },
    ],
    explanation: { az: 'yeri konfiqurasiyadır, parol varsa, Git-ə düşməməlidir.', en: 'it belongs in the configuration, and with a password in it, it must not get into Git.' },
  },
  {
    kind: 'choice', id: 'k-dto', idea: 'dto',
    question: { az: 'DTO nə üçündür?', en: 'what is a DTO for?' },
    options: [
      { az: 'yalnız gedib-gəlməli olan sahələri daşımaq üçün', en: 'to carry only the fields that should travel' },
      { az: 'database-ə daha tez qoşulmaq üçün', en: 'to connect to the database faster' },
      { az: 'migration-ların tarixçəsini saxlamaq üçün', en: 'to keep the history of the migrations' },
    ],
    explanation: { az: 'entity cədvəlin güzgüsüdür, DTO isə qonaqla razılaşmanın.', en: 'an entity mirrors the table, a DTO mirrors what you agreed on with the guest.' },
  },
  {
    kind: 'choice', id: 'k-no-content', idea: 'crud',
    question: { az: 'sətir uğurla silindi. 204 nə deyir?', en: 'a row was deleted. what does a 204 say?' },
    options: [
      { az: 'alındı, göstərməyə bir şey yoxdur', en: 'it worked, there is nothing to show' },
      { az: 'belə sətir tapılmadı, heç nə silinmədi', en: 'there is no such row to delete' },
      { az: 'server indi məşğuldur', en: 'the server is busy right now' },
    ],
    explanation: { az: 'olmayan sətir üçün 404 qaytarılır.', en: 'for a row that does not exist you return a 404.' },
  },
]

// ---- mistakes ----

const noSave = 'app.MapPost("/drinks", (Drink drink, TeaHouse db) =>\n{\n    db.Drinks.Add(drink);\n    return "saved!";\n});'
const withSave = 'app.MapPost("/drinks", async (\n    Drink drink, TeaHouse db) =>\n{\n    db.Drinks.Add(drink);\n    await db.SaveChangesAsync();\n    return "saved!";\n});'
const bareContext = 'class TeaHouse : DbContext\n{\n    public DbSet<Drink> Drinks { get; set; }\n}'
const menuClass = '\n\nclass Menu\n{\n    private readonly TeaHouse db;\n    public Menu(TeaHouse db) { this.db = db; }\n\n    public async Task<int> CountAsync() =>\n        await db.Drinks.CountAsync();\n}'
const count = 'app.MapGet("/count", async (Menu menu) =>\n    await menu.CountAsync());'
const withMenu = (lifetime: string) => register + `builder.Services.Add${lifetime}<Menu>();\n`

export const lesson: Lesson = {
  mainIdea: {
    az: '`AddDbContext` ilə hər sorğu öz context-ini alır. ünvan konfiqurasiyadan, cədvəllər migration-dan gəlir, qonağa isə entity yox, DTO gedir.',
    en: 'with `AddDbContext` every request gets its own context. the address comes from the configuration, the tables from a migration, and the guest gets a DTO, not the entity.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'lale', right: 'xezri' },
    Props: NotebookProps,
    shots: [
      { seconds: 2, speaker: 'noxud', text: { az: 'yeni içməli yazdım! bax, bu kağıza!', en: 'i wrote a new drink! here, on this paper!' }, moods: { noxud: 'smug', lale: 'happy', xezri: 'calm' } },
      { seconds: 1.8, speaker: 'xezri', text: { az: 'hansı kağıza? fuuu…', en: 'which paper? whoosh…' }, moods: { xezri: 'smug', noxud: 'shocked', lale: 'shocked' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'menyum! uçdu menyum!', en: 'my menu! my menu flew away!' }, moods: { noxud: 'crying', xezri: 'happy', lale: 'shocked' } },
      { seconds: 2.2, speaker: 'lale', text: { az: 'dəftərə yaz. o, heç hara uçmur.', en: 'write it in the notebook. that one stays.' }, moods: { lale: 'happy', noxud: 'calm', xezri: 'calm' } },
      { seconds: 2.4, speaker: 'noxud', text: { az: 'yazdım! …“saxla” da deməliydim?', en: 'done! …was i supposed to say “save”?' }, moods: { noxud: 'shocked', lale: 'sleepy', xezri: 'smug' } },
    ],
  },
  parts: [contextIsAService, theAddress, tablesFirst, requestToRow, overTheCounter],
  mistakes: [
    {
      title: { az: '`SaveChangesAsync` yazmamaq', en: 'forgetting `SaveChangesAsync`' },
      wrong: teaHouse(noSave + '\n' + list, [cocoa, 'GET /drinks'], cocoa + '\n-> 200 saved!\nGET /drinks -> 200 ' + oneTea, { shown: noSave }),
      right: teaHouse(withSave + '\n' + list, [cocoa, 'GET /drinks'], cocoa + '\n-> 200 saved!\nGET /drinks -> 200 [{"id":1,"name":"tea","price":2},{"id":2,"name":"cocoa","price":4}]', { shown: withSave }),
      why: {
        az: 'qonaq “saved!” oxudu, database isə heç nə eşitmədi. `Add` yalnız context-in yaddaşına yazır, o da sorğu ilə birlikdə bağlandı. (misal qısa olsun deyə burada DTO yazmadıq.)',
        en: 'the guest read “saved!”, and the database heard nothing. `Add` only writes into the memory of the context, and that was closed together with the request. (we left out the DTO to keep the example short.)',
      },
    },
    {
      title: { az: 'context-də constructor unutmaq', en: 'a context without the constructor' },
      wrong: teaHouse(list, ['GET /drinks'], "Unhandled exception. System.ArgumentException: 'AddDbContext' was called with configuration, but the context type 'TeaHouse' only declares a parameterless constructor. This means that the configuration passed to 'AddDbContext' will never be used. If configuration is passed to 'AddDbContext', then 'TeaHouse' should declare a constructor that accepts a DbContextOptions<TeaHouse> and must pass it to the base constructor for DbContext.", { classes: '\n\n' + bareContext + '\n\n' + drinkClass(), shown: bareContext }),
      right: teaHouse(list, ['GET /drinks'], 'GET /drinks -> 200 ' + oneTea, { shown: contextClass }),
      why: {
        az: '`AddDbContext`-dəki ayar class-a constructor ilə çatır. constructor yoxdursa, ayarın gedəcəyi yer də yoxdur və server açılmır. `: base(options)` onu `DbContext`-in özünə ötürür.',
        en: 'the setting from `AddDbContext` reaches the class through the constructor. without it the setting has nowhere to go, and the server does not open. `: base(options)` passes it on to `DbContext` itself.',
      },
    },
    {
      title: { az: 'context istəyən service-i singleton yazmaq', en: 'a singleton that asks for the context' },
      wrong: teaHouse(count, ['GET /count'], "Unhandled exception. System.AggregateException: Some services are not able to be constructed (Error while validating the service descriptor 'ServiceType: Menu Lifetime: Singleton ImplementationType: Menu': Cannot consume scoped service 'TeaHouse' from singleton 'Menu'.)", { ...development, services: withMenu('Singleton'), classes: classes + menuClass, shown: upTo(count, withMenu('Singleton')) }),
      right: teaHouse(count, ['GET /count'], 'GET /count -> 200 1', { ...development, services: withMenu('Scoped'), classes: classes + menuClass, shown: upTo(count, withMenu('Scoped')) }),
      why: {
        az: 'singleton bir dəfə yaranır və aldığı context-i heç vaxt buraxmazdı. `Development` bunu açılışda tutur. context istəyən service-i scoped yaz.',
        en: 'a singleton is made once and would never let go of the context it got. `Development` catches this at the start. register a service that asks for the context as scoped.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`AddDbContext`: hər sorğuya öz context-i, `new` yazmırsan', en: '`AddDbContext`: a context for every request, and you never write `new`' },
      { az: 'connection string konfiqurasiyadadır, `GetConnectionString` onu oxuyur', en: 'the connection string is in the configuration, `GetConnectionString` reads it' },
      { az: 'cədvəlləri migration yaradır, açılışda `CreateScope()` lazımdır', en: 'migrations make the tables, and at the start you need `CreateScope()`' },
      { az: '`Async` variantını seç və hər dəfə `await` yaz', en: 'pick the `Async` version and write `await` every time' },
      { az: 'oxudun 200, yaratdın 201, dəyişdin 204, yoxdur 404', en: 'read: 200, created: 201, changed: 204, not there: 404' },
      { az: 'qonağa entity yox, DTO', en: 'the guest gets a DTO, not the entity' },
    ],
  },
  game: {
    kind: 'order',
    task: { az: 'içməlinin qiymətini dəyişən endpoint-i yığ. olmayan içməli 404 almalı, dəyişiklik də database-də qalmalıdır.', en: 'put together the endpoint that changes the price of a drink. an unknown drink has to get a 404, and the change has to stay in the database.' },
    lines: [
      'app.MapPut("/drinks/{id:int}", async (',
      '    int id, NewPrice input, TeaHouse db) =>',
      '{',
      '    var drink = await db.Drinks.FindAsync(id);',
      '    if (drink == null) { return Results.NotFound(); }',
      '    drink.Price = input.Price;',
      '    await db.SaveChangesAsync();',
      '    return Results.NoContent();',
      '});',
    ],
    explanation: {
      az: 'əvvəl tap, sonra `null`-u yoxla, yalnız ondan sonra dəyiş: olmayan obyektin qiyməti də yoxdur. `SaveChangesAsync` cavabdan əvvəldir, çünki `return`-dən sonra heç nə işləmir. `NewPrice` tək `Price` sahəsi olan DTO-dur.',
      en: 'find it first, then check for `null`, and only then change it: an object that does not exist has no price. `SaveChangesAsync` comes before the answer, because nothing runs after a `return`. `NewPrice` is a DTO with the single field `Price`.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: DbContext in ASP.NET Core with dependency injection', url: 'https://learn.microsoft.com/en-us/ef/core/dbcontext-configuration/' },
    { title: 'Microsoft Learn: connection strings', url: 'https://learn.microsoft.com/en-us/ef/core/miscellaneous/connection-strings' },
    { title: 'Microsoft Learn: applying migrations', url: 'https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/applying' },
    { title: 'Microsoft Learn: a minimal API with a database and DTOs', url: 'https://learn.microsoft.com/en-us/aspnet/core/tutorials/min-web-api?view=aspnetcore-10.0' },
  ],
}
