import type { Lesson, LocalizedText, Part, Question } from '../../types'
import { context, contextOnly, csharp, drinkClass, openDb, packageLines, program } from '../teaHouse'
import {
  AllRows, ByEf, ByHand, CheapInOrder, InAFile, InMemory, MayBeEmpty, MinusFive, NoKey, NothingCreated, NoTranslation, OnAServer,
  OneColumn, OneMore, OnlyCheap, OrderProps, OwnSql, ThreeAndThree, TypoInCode, TypoInText,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const drinks = ['Drink Drinks']
const plainDrink = '\nclass Drink\n{\n    public string Name { get; set; } = "";\n    public int Price { get; set; }\n}'

const readByHand = (select: string) => `command.CommandText =
    "${select}";
using var row = command.ExecuteReader();
while (row.Read())
{
    var d = new Drink
    {
        Name = row.GetString(0),
        Price = row.GetInt32(1)
    };
    Console.WriteLine(d.Name + " " + d.Price);
}`
const byHand = (select: string, prints: string) => csharp(`#:package Microsoft.Data.Sqlite@10.0.16
using Microsoft.Data.Sqlite;

using var db = new SqliteConnection(
    "Data Source=:memory:");
db.Open();
var command = db.CreateCommand();
command.CommandText =
    "CREATE TABLE Drinks" +
    "(Name text, Price int);" +
    "INSERT INTO Drinks VALUES ('tea', 2);";
command.ExecuteNonQuery();

${readByHand(select)}
${plainDrink}`, prints, readByHand(select))

const teaByEf = (name: string) => `var tea = new Drink { Name = "tea", Price = 2 };
db.Drinks.Add(tea);
db.SaveChanges();

foreach (var d in db.Drinks)
{
    Console.WriteLine(${name} + " " + d.Price);
}`
const byEf = (name: string) => program(teaByEf(name) + '\n', drinkClass, drinks)

// A program that shows only what happens. The entity and the context are folded.
const steps = (code: string, prints: string, entities = drinkClass, sets = drinks) => csharp(program(code + '\n', entities, sets), prints, code)

const translator: Part = {
  title: { az: 'iki dil, bir tərcüməçi', en: 'two languages, one translator' },
  paragraphs: [
    {
      az: 'C#-da məlumat obyektdədir, database-də isə cədvəlin sətrində. arada kimsə sətri obyektə, obyekti sətrə çevirməlidir. bunu əllə edəndə SQL-i mətn kimi yazır, hər sütunu özün oxuyursan.',
      en: 'in C# the data lives in objects, in a database it lives in the rows of a table. somebody has to turn rows into objects and objects into rows. if you do that by hand, you write SQL as text and read every column yourself.',
    },
    {
      az: 'bu çevirməni sənin yerinə edən kitabxanaya ORM (object-relational mapper) deyilir. class cədvələ, property sütuna, obyekt sətrə uyğun gəlir. Microsoft-un .NET üçün ORM-i Entity Framework Core-dur, qısaca EF Core və ya EF.',
      en: 'a library that does this for you is called an ORM (object-relational mapper). a class matches a table, a property matches a column, and an object matches a row. Microsoft’s ORM for .NET is Entity Framework Core, in short EF Core or EF.',
    },
    {
      az: 'EF package-dədir, `#:package` sətri onu yükləyir. `PublishAot=false` tək faylla işləyəndə lazımdır: onsuz `dotnet run` proqramı elə rejimdə yığır ki, EF orada işləmir.',
      en: 'EF comes in a package, and the `#:package` line downloads it. `PublishAot=false` is needed when you work with a single file: without it `dotnet run` builds the program in a mode in which EF does not work.',
    },
    {
      az: 'adi project-də bu iki sətrin yerinə terminalda `dotnet add package Microsoft.EntityFrameworkCore.Sqlite --version 10.0.16` yazırsan. versiyanın birinci ədədi .NET-in versiyası ilə eyni olmalıdır, burada hər ikisi 10-dur. `--version` yazmasan, ən yenisi gəlir və sənin .NET-inə uyğun olmaya bilər.',
      en: 'in a normal project you type `dotnet add package Microsoft.EntityFrameworkCore.Sqlite --version 10.0.16` in the terminal instead of these two lines. the first number of the version should match your .NET, here both are 10. if you leave out `--version`, you get the newest one, and that may not fit your .NET.',
    },
    {
      az: 'EF proqramı uzun olur, ona görə misallarda yalnız vacib sətirləri görürsən. qalanı altındakı “bütün fayl”-dadır: açıb oxuya, bir `.cs` faylına köçürüb özün də işə sala bilərsən.',
      en: 'EF programs get long, so the examples only show the lines that matter. the rest is below, in “the whole file”: open it to read it, or copy it into a `.cs` file and run it yourself.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'sətri obyektə kim çevirsin?', en: 'who turns the row into an object?' },
  choices: [
    {
      label: { az: 'özüm, əllə', en: 'me, by hand' },
      mood: 'sleepy',
      says: { az: 'sıfırıncı sütun ad, birinci qiymət… yoruldum.', en: 'column zero is the name, one is… i’m tired.' },
      example: byHand('SELECT Name, Price FROM Drinks', 'tea 2'),
      meaning: {
        az: 'işləyir, amma `GetString(0)` sütunu nömrəsi ilə oxuyur. SQL-də sütunların yerini dəyişsən, bu kodu da dəyişməlisən. cədvəl 20 sütunludursa, belə 20 sətir yazırsan.',
        en: 'it works, but `GetString(0)` reads a column by its number. if you swap the columns in the SQL, you have to change this code too. and a table with 20 columns needs 20 lines like that.',
      },
      Picture: ByHand,
    },
    {
      label: { az: 'EF', en: 'EF' },
      mood: 'loving',
      says: { az: 'obyekt verdim, obyekt aldım. SQL hanı?', en: 'object in, object out. where’s the SQL?' },
      example: csharp(byEf('d.Name'), 'tea 2', packageLines + openDb + teaByEf('d.Name')),
      meaning: {
        az: 'SQL yazmadıq, sütun oxumadıq. `Add` obyekti siyahıya alır, `SaveChanges` onu database-ə yazır, `foreach` isə sətirləri hazır `Drink` obyektləri kimi verir. `TeaHouse` class-ı “bütün fayl”-dadır, onu növbəti iki hissədə açırıq.',
        en: 'we wrote no SQL and read no columns. `Add` puts the object on a list, `SaveChanges` writes it to the database, and `foreach` hands us the rows as ready `Drink` objects. the class `TeaHouse` is in “the whole file”, and it is the topic of the next two parts.',
      },
      Picture: ByEf,
    },
    {
      label: { az: 'əllə, hərf səhvi ilə', en: 'by hand, with a typo' },
      mood: 'shocked',
      says: { az: 'işə düşdü, sonra müştərinin yanında partladı!', en: 'it started, then blew up in front of a guest!' },
      example: byHand('SELECT Nme, Price FROM Drinks', "Unhandled exception. Microsoft.Data.Sqlite.SqliteException (0x80004005): SQLite Error 1: 'no such column: Nme'."),
      meaning: {
        az: 'compiler üçün dırnaqdakı SQL adi mətndir, içinə baxmır. `Nme` səhvi yalnız bu sətir işləyəndə üzə çıxır.',
        en: 'to the compiler, SQL in quotes is just text, and it does not look inside. the typo `Nme` only comes out when this line runs.',
      },
      Picture: TypoInText,
    },
    {
      label: { az: 'EF, hərf səhvi ilə', en: 'EF, with a typo' },
      mood: 'smug',
      says: { az: 'qapıdan içəri buraxmadı. düz də elədi!', en: 'it didn’t even get through the door. good!' },
      example: csharp(byEf('d.Nme'), "error CS1061: 'Drink' does not contain a definition for 'Nme' and no accessible extension method 'Nme' accepting a first argument of type 'Drink' could be found (are you missing a using directive or an assembly reference?)", teaByEf('d.Nme')),
      meaning: {
        az: 'indi `Name` C# property-sidir, ona görə səhvi compiler proqram işə düşməmiş tapır.',
        en: 'now `Name` is a C# property, so the compiler finds the typo before the program even starts.',
      },
      Picture: TypoInCode,
    },
  ],
}

const printScript = 'Console.WriteLine(\n    db.Database.GenerateCreateScript());\n'
const drinkWith = (properties: string) => `\nclass Drink\n{\n${properties.split('\n').map((line) => '    public ' + line).join('\n')}\n}`
const script = (properties: string) => packageLines + openDb + printScript + drinkWith(properties) + '\n' + contextOnly(...drinks)
// The question to EF and the class. The context stays the same, so it is folded.
const changed = (properties: string, prints: string) => csharp(script(properties), prints, openDb.trim() + '\n' + printScript + drinkWith(properties))
const table = (...columns: string[]) =>
  'CREATE TABLE "Drinks" (\n    "Id" INTEGER NOT NULL CONSTRAINT "PK_Drinks" PRIMARY KEY AUTOINCREMENT,\n' + columns.map((column) => '    ' + column).join(',\n') + '\n);'
const id = 'int Id { get; set; }\n'
const name = 'string Name { get; set; } = "";\n'
const price = 'int Price { get; set; }'

const threePieces: Part = {
  title: { az: 'entity, `DbSet` və `DbContext`', en: 'the entity, the `DbSet` and the `DbContext`' },
  paragraphs: [
    {
      az: 'cədvələ uyğun gələn class-a entity deyilir. burada entity `Drink`-dir. adı `Id` (və ya `DrinkId`) olan property primary key olur, bunu EF addan başa düşür.',
      en: 'a class that matches a table is called an entity. here the entity is `Drink`. a property called `Id` (or `DrinkId`) becomes the primary key, EF understands that from the name.',
    },
    {
      az: '`DbContext` database ilə söhbətin özüdür. ondan öz class-ını törədirsən: `class TeaHouse : DbContext`. içindəki hər `DbSet` bir cədvəldir: `DbSet<Drink> Drinks` sətri “`Drink` obyektləri `Drinks` cədvəlindədir” deyir.',
      en: 'a `DbContext` is a conversation with the database. you derive your own class from it: `class TeaHouse : DbContext`. every `DbSet` in it is a table: the line `DbSet<Drink> Drinks` says “the `Drink` objects are in the table `Drinks`”.',
    },
    {
      az: 'söhbət bitəndə context bağlanmalıdır, `using var db` bunu proqramın axırında özü edir. `GenerateCreateScript()` isə heç nə yaratmır, yalnız cədvəl üçün EF-in yazacağı SQL-i göstərir.',
      en: 'a conversation has to end, and `using var db` closes the context at the end of the program by itself. `GenerateCreateScript()` creates nothing, it only shows the SQL that EF would write for the table.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə `Drink` class-ını dəyişir. cədvəl necə olur?', en: 'lalə changes the class `Drink`. what happens to the table?' },
  choices: [
    {
      label: { az: 'üç property', en: 'three properties' },
      mood: 'happy',
      says: { az: 'üç sətir yazdım, üç sütun oldu!', en: 'i wrote three lines and got three columns!' },
      example: csharp(script(id + name + price), table('"Name" TEXT NOT NULL', '"Price" INTEGER NOT NULL'), (drinkWith(id + name + price) + '\n' + contextOnly(...drinks)).trim()),
      meaning: {
        az: 'burada entity və context var, `OnConfiguring`-ə növbəti hissədə baxırıq. `int` sütunda `INTEGER`, `string` isə `TEXT` oldu. qiymətlərimiz bütöv manatdır, ona görə `int` bəs edir. qəpik də lazımdırsa, `decimal` yaz. EF adları dırnağa alır. PostgreSQL-də böyük hərfli belə ada SQL-i özün yazanda da dırnaq lazımdır: `SELECT * FROM "Drinks"`.',
        en: 'here are the entity and the context, `OnConfiguring` is the topic of the next part. `int` became `INTEGER`, and `string` became `TEXT`. our prices are whole manats, so an `int` is enough. if you need qəpik too, use `decimal`. EF puts the names in quotes. in PostgreSQL a name with a capital letter needs them in your own SQL too: `SELECT * FROM "Drinks"`.',
      },
      Picture: ThreeAndThree,
    },
    {
      label: { az: '`bool Hot` əlavə et', en: 'add `bool Hot`' },
      mood: 'loving',
      says: { az: 'isti, yoxsa soyuq? indi bilinəcək!', en: 'hot or cold? now we’ll know!' },
      example: changed(id + name + price + '\nbool Hot { get; set; }', table('"Name" TEXT NOT NULL', '"Price" INTEGER NOT NULL', '"Hot" INTEGER NOT NULL')),
      meaning: {
        az: 'yeni property yeni sütun deməkdir. EF onu SQLite-da 0 və 1 kimi, `INTEGER` sütununda saxlayır. PostgreSQL-də sütun `boolean` olur. amma hazır cədvələ bu sütun özü əlavə olunmur: `EnsureCreated()` mövcud cədvəli dəyişmir. bunun üçün migration lazımdır.',
        en: 'a new property means a new column. in SQLite, EF keeps it as 0 or 1 in an `INTEGER` column. in PostgreSQL the column is a `boolean`. but a table that already exists does not get the column: `EnsureCreated()` never changes existing tables. that takes a migration.',
      },
      Picture: OneMore,
    },
    {
      label: same('`string? Name`'),
      mood: 'calm',
      says: { az: 'adsız içməli? bir dənə var: samonun sirri.', en: 'a drink without a name? samo has one.' },
      example: changed(id + 'string? Name { get; set; }\n' + price, table('"Name" TEXT NULL', '"Price" INTEGER NOT NULL')),
      meaning: {
        az: 'bir sual işarəsi sütunun qaydasını dəyişdi: `NOT NULL` əvəzinə `NULL`, yəni boş qala bilər. EF C#-dakı `?` işarəsinə baxır.',
        en: 'one question mark changed the rule of the column: `NULL` in place of `NOT NULL`, so it may stay empty. EF looks at the `?` in your C#.',
      },
      Picture: MayBeEmpty,
    },
    {
      label: { az: '`Id` yerinə `Code`', en: '`Code`, not `Id`' },
      mood: 'shocked',
      says: { az: 'açarı tapmır! kod da nömrədir axı!', en: 'it can’t find the key! a code is a number too!' },
      example: changed('int Code { get; set; }\n' + name + price, "Unhandled exception. System.InvalidOperationException: The entity type 'Drink' requires a primary key to be defined. If you intended to use a keyless entity type, call 'HasNoKey' in 'OnModelCreating'. For more information on keyless entity types, see https://go.microsoft.com/fwlink/?linkid=2141943."),
      meaning: {
        az: 'EF hansı property-nin açar olduğunu addan tapa bilmədi. adını `Id` qoy, ya da property-nin üstündə `[Key]` yaz (yuxarıda `using System.ComponentModel.DataAnnotations;` lazımdır).',
        en: 'EF could not tell from the names which property is the key. call it `Id`, or write `[Key]` above the property (this needs `using System.ComponentModel.DataAnnotations;` at the top).',
      },
      Picture: NoKey,
    },
  ],
}

const visits = `using (var first = new TeaHouse())
{
    first.Drinks.Add(new Drink { Name = "tea" });
    first.SaveChanges();
}
using (var second = new TeaHouse())
{
    int count = second.Drinks.Count();
    Console.WriteLine("Count " + count);
    second.Database.EnsureDeleted();
}`
const twoVisits = (source: string) => packageLines + '\n' + visits + '\n' + drinkClass + context(drinks, source)
const countWithoutTables = openDb.trim() + '\nConsole.WriteLine(db.Drinks.Count());\n' + contextOnly(...drinks)

const connection: Part = {
  title: { az: 'bağlantı: hansı database, harada?', en: 'the connection: which database, and where?' },
  paragraphs: [
    {
      az: 'context hara qoşulacağını `OnConfiguring` method-undan öyrənir. `UseSqlite("Data Source=tea.db")` “SQLite, `tea.db` faylı” deməkdir. dırnaqdakı mətnə connection string deyilir.',
      en: 'the context learns from the method `OnConfiguring` where to connect. `UseSqlite("Data Source=tea.db")` means “SQLite, the file `tea.db`”. the text in quotes is called a connection string.',
    },
    {
      az: 'EF-i bir database növü ilə danışdıran package-ə provider deyilir. burada SQLite götürmüşük, çünki server quraşdırmaq lazım deyil. PostgreSQL üçün iki yer dəyişir: package və `UseNpgsql(...)`.',
      en: 'a package that lets EF talk to one kind of database is called a provider. here we use SQLite, because you don’t have to install a server. for PostgreSQL two places change: the package and `UseNpgsql(...)`.',
    },
    {
      az: '`EnsureCreated()` cədvəllər hələ yoxdursa, onları yaradır. əsl layihədə bu işi migration-lar görür, onların ayrıca dərsi var.',
      en: '`EnsureCreated()` creates the tables if there are none yet. in a real project migrations do this job, and they have a lesson of their own.',
    },
    {
      az: '`:memory:` database-i faylda yox, yaddaşda qurur. o, bağlantı (connection) açıq olduğu müddətdə yaşayır, ona görə constructor-da `OpenConnection()` yazmışıq. bu mövzunun misalları belə işləyir ki, hər dəfə təmiz başlasın. fayl və ya server ilə işləyəndə `OpenConnection()` yazma: EF bağlantını özü açıb bağlayır.',
      en: '`:memory:` builds the database in memory and not in a file. it lives as long as the connection is open, that is why the constructor says `OpenConnection()`. the examples of this topic work like this, so that every run starts clean. with a file or a server, leave `OpenConnection()` out: EF opens and closes the connection itself.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'birinci context çayı yazır, ikincisi sayır:', en: 'the first context saves a tea, the second one counts:' },
  choices: [
    {
      label: { az: '`tea.db` faylı', en: 'the file `tea.db`' },
      mood: 'happy',
      says: { az: 'qalıb!', en: 'still there!' },
      example: csharp(twoVisits('tea.db'), 'Count 1', visits),
      meaning: {
        az: 'birinci context bağlandı, çay isə faylda qaldı. proqram sönüb yenidən işə düşsəydi də, orada olardı. axırda `EnsureDeleted()` bütün database-i silir ki, misal arxasınca iz qoymasın. əsl database-də bu sətri yazma!',
        en: 'the first context was closed, but the tea stayed in the file. it would still be there if the program stopped and started again. at the end `EnsureDeleted()` deletes the whole database, so the example leaves nothing behind. never write that line for a real one!',
      },
      Picture: InAFile,
    },
    {
      label: same('`:memory:`'),
      mood: 'crying',
      says: { az: 'uçdu.', en: 'gone.' },
      example: csharp(twoVisits(':memory:'), 'Count 0', context(drinks).trim()),
      meaning: {
        az: 'iki context yenə eyni işi görür, yalnız `TeaHouse`-dakı connection string dəyişdi. birinci bağlantı ilə birlikdə onun database-i də yox oldu, ikincisi özünə təzə, boş database açdı. test və misal üçün rahatdır, əsl məlumat üçün yaramaz.',
        en: 'the two contexts do the same as before, only the connection string in `TeaHouse` has changed. when the first connection closed, its database was gone too, and the second one opened a new, empty one. that is handy for tests and examples, but no place for real data.',
      },
      Picture: InMemory,
    },
    {
      label: same('PostgreSQL'),
      mood: 'calm',
      says: { az: 'server.', en: 'server.' },
      example: { language: 'csharp', code: '#:package Npgsql.EntityFrameworkCore.PostgreSQL@10.0.4\n\n// inside OnConfiguring:\noptions.UseNpgsql(\n    "Host=localhost;" +\n    "Database=tea_house;" +\n    "Username=postgres;" +\n    "Password=...");' },
      meaning: {
        az: 'bunun üçün server lazımdır, ona görə burada nəticə yox, yalnız dəyişən yerlər var. `Drink` class-ı və LINQ eyni qalır, constructor-dakı `OpenConnection()` isə artıq lazım deyil. əsl parolu koda və Git-ə yazma, onu harada saxlamağın ayrıca dərsi var.',
        en: 'this needs a server, so there is no output here, only the places that change. the class `Drink` and the LINQ stay the same, and the `OpenConnection()` in the constructor is no longer needed. never put a real password into your code or into Git: there is a lesson about where it belongs.',
      },
      Picture: OnAServer,
    },
    {
      label: { az: 'cədvəlləri yaratma', en: 'don’t create the tables' },
      mood: 'shocked',
      says: { az: 'boşdur?!', en: 'empty?!' },
      example: csharp(packageLines + '\n' + countWithoutTables + '\n' + drinkClass, "Unhandled exception. Microsoft.Data.Sqlite.SqliteException (0x80004005): SQLite Error 1: 'no such table: Drinks'.", countWithoutTables),
      meaning: {
        az: 'class yazmaq cədvəl yaratmır. burada `EnsureCreated()` sətri yoxdur: EF sorğunu göndərdi, database isə “belə cədvəl yoxdur” dedi.',
        en: 'writing a class does not create a table. there is no `EnsureCreated()` here: EF sent its query, and the database answered “no such table”.',
      },
      Picture: NothingCreated,
    },
  ],
}

const ask = (query: string, prints: string) => {
  const code = `var query = ${query};\nConsole.WriteLine(query.ToQueryString());`
  return csharp(packageLines + openDb + code + '\n' + drinkClass + contextOnly(...drinks), prints, code)
}
const everyColumn = 'SELECT "d"."Id", "d"."Name", "d"."Price"\nFROM "Drinks" AS "d"'

const lambdaToSql: Part = {
  title: { az: 'LINQ yazırsan, SQL gedir', en: 'you write LINQ, and SQL is sent' },
  paragraphs: [
    {
      az: '`db.Drinks`-ə də `List`-dəki kimi `Where`, `OrderBy`, `Select` yazırsan. amma `List`-də lambda hər element üçün işləyirdi. burada isə EF lambda-nı oxuyub SQL-ə çevirir, axtarışı database edir, sənə yalnız nəticə gəlir.',
      en: 'on `db.Drinks` you write `Where`, `OrderBy` and `Select`, like on a `List`. but on a `List` your lambda runs for every element. here EF reads the lambda and turns it into SQL, the database does the searching, and only the result comes to you.',
    },
    {
      az: '`ToQueryString()` həmin SQL-i göstərir, database-ə isə heç nə göndərmir. sorğu yalnız nəticə istəyəndə gedir: `foreach`, `ToList()`, `Count()`. bu, LINQ dərsindən tanış olan deferred execution-dur.',
      en: '`ToQueryString()` shows you that SQL and sends nothing to the database. the query is only sent when you want the result: with `foreach`, `ToList()` or `Count()`. this is deferred execution, you know it from the LINQ lesson.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo yalnız SQL başa düşür. ona nə çatır?', en: 'samo only understands SQL. what arrives?' },
  choices: [
    {
      label: same('`db.Drinks`'),
      mood: 'calm',
      says: { az: 'SELECT, FROM. nəhayət, düz-əməlli dil.', en: 'SELECT, FROM. finally, a proper language.' },
      example: ask('db.Drinks', everyColumn),
      meaning: {
        az: 'şərt yoxdur, ona görə bütün sətirlər istənir. `AS "d"` cədvələ qısa ad verir: `"d"."Name"`, yəni “`Drinks`-in `Name` sütunu”.',
        en: 'there is no condition, so this asks for all rows. `AS "d"` gives the table a short name: `"d"."Name"` means “the column `Name` of `Drinks`”.',
      },
      Picture: AllRows,
    },
    {
      label: same('`Where(d => d.Price < 3)`'),
      mood: 'happy',
      says: { az: 'kakao rəfdə qalır. aparmıram.', en: 'the cocoa stays on the shelf. not carrying it.' },
      example: ask('db.Drinks\n    .Where(d => d.Price < 3)', everyColumn + '\nWHERE "d"."Price" < 3'),
      meaning: {
        az: 'lambda `WHERE` oldu. bahalı içməlilər database-dən çıxmır, proqrama yalnız uyğun sətirlər gəlir.',
        en: 'the lambda became a `WHERE`. the expensive drinks never leave the database, only the rows that fit come to the program.',
      },
      Picture: OnlyCheap,
    },
    {
      label: { az: '`Where` və `OrderBy`', en: '`Where` and `OrderBy`' },
      mood: 'smug',
      says: { az: 'süzdüm, düzdüm. ikisi bir gedişə.', en: 'picked and sorted. both in one trip.' },
      example: ask('db.Drinks\n    .Where(d => d.Price < 3)\n    .OrderBy(d => d.Name)', everyColumn + '\nWHERE "d"."Price" < 3\nORDER BY "d"."Name"'),
      meaning: {
        az: 'zəncirin iki halqası bir SQL sorğusuna yığıldı. EF hər halqa üçün ayrıca sorğu göndərmir.',
        en: 'both links of the chain ended up in one SQL query. EF does not send a query for every link.',
      },
      Picture: CheapInOrder,
    },
    {
      label: same('`Select(d => d.Name)`'),
      mood: 'sleepy',
      says: { az: 'yalnız adlar? lap yaxşı. yük yüngüldür.', en: 'only the names? good. less to carry.' },
      example: ask('db.Drinks\n    .Select(d => d.Name)', 'SELECT "d"."Name"\nFROM "Drinks" AS "d"'),
      meaning: {
        az: 'bir sütun istədik, SQL də yalnız onu soruşdu. bunun sürətə təsirini bu mövzunun axırıncı dərsində görəcəksən.',
        en: 'we wanted one column, so the SQL only asks for that one. the last lesson of this topic shows what this does for the speed.',
      },
      Picture: OneColumn,
    },
  ],
}

const limits: Part = {
  title: { az: 'EF nəyi etmir', en: 'what EF does not do' },
  paragraphs: [
    {
      az: 'EF hər C# kodunu SQL-ə çevirə bilmir: sənin öz method-unu database tanımır. belə şərt `Where`-də durursa, sorğu göndərilmir, exception olur.',
      en: 'EF can’t turn every piece of C# into SQL: the database does not know your own methods. if there is one in a `Where`, no query is sent and you get an exception.',
    },
    {
      az: 'SQL-i də unutmaq olmaz. bəzən sorğunu özün yazırsan, bunun üçün `FromSql` var. sorğunun niyə yavaş olduğunu başa düşmək üçün də onun SQL-ini oxuya bilməlisən.',
      en: 'and you can’t forget your SQL. sometimes you write a query yourself, `FromSql` is there for that. and to understand why a query is slow, you have to be able to read its SQL.',
    },
    {
      az: 'EF sənin yerinə də düşünmür. menyuda mənfi qiymət olmaz, amma bunu EF bilmir: constraint-i və yoxlamanı özün qoymalısan.',
      en: 'EF does not think for you either. a menu has no negative prices, but EF does not know that: constraints and checks are up to you.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran EF-i sorğu-suala tutur:', en: 'kamran is questioning EF:' },
  choices: [
    {
      label: { az: 'öz method-um', en: 'my own method' },
      mood: 'furious',
      says: { az: '“IsGood” kimdir? database onu tanımır!', en: 'who is “IsGood”? the database never heard of that!' },
      example: steps(`try
{
    db.Drinks
        .Where(d => Taste.IsGood(d))
        .ToList();
}
catch (InvalidOperationException problem)
{
    var text = problem.Message.Split(". ")[0];
    Console.WriteLine(text);
}`, "The LINQ expression 'DbSet<Drink>()\n    .Where(d => Taste.IsGood(d))' could not be translated", `
class Taste
{
    public static bool IsGood(Drink d)
    {
        return d.Price < 3;
    }
}
` + drinkClass),
      meaning: {
        az: '`IsGood` qiyməti 3-dən az olan içməliyə `true` verir, onu özümüz yazmışıq. “could not be translated”, yəni SQL-ə çevrilmədi. mesaj uzundur, `Split` ilə yalnız birinci cümləsini götürdük. compiler bunu tutmur, xəta sorğu işləyəndə çıxır. həlli: şərti lambda-nın özündə yaz, `d.Price < 3`.',
        en: '`IsGood` is our own method, it says `true` to a drink with a price below 3. “could not be translated” into SQL. the message is long, with `Split` we only took its first sentence. the compiler does not catch this, the error comes when the query runs. the way out: write the condition in the lambda itself, `d.Price < 3`.',
      },
      Picture: NoTranslation,
    },
    {
      label: same('`FromSql`'),
      mood: 'smug',
      says: { az: 'bunu özüm yazım. SQL-i unutmamışam!', en: 'let me write this one. i remember my SQL!' },
      example: steps(`var tea = new Drink { Name = "tea", Price = 2 };
db.Drinks.Add(tea);
db.SaveChanges();

int max = 3;
var cheap = db.Drinks.FromSql(
    $"SELECT * FROM Drinks WHERE Price < {max}");
foreach (var d in cheap)
{
    Console.WriteLine(d.Name);
}`, 'tea'),
      meaning: {
        az: 'SQL sənindir, nəticə yenə `Drink` obyektləridir. `{max}` mətnin içinə yapışdırılmır: EF onu ayrıca, parametr kimi göndərir. bunun niyə vacib olduğunu web təhlükəsizliyi dərsində görəcəksən. PostgreSQL-də isə böyük hərfli adlar dırnaqda olmalıdır: `"Drinks"` və `"Price"`.',
        en: 'the SQL is yours, and the result is still `Drink` objects. `{max}` is not glued into the text: EF sends it separately, as a parameter. you will see why that matters in the lesson on web security. in PostgreSQL, names with a capital letter need quotes: `"Drinks"` and `"Price"`.',
      },
      Picture: OwnSql,
    },
    {
      label: { az: 'qiymət -5', en: 'a price of -5' },
      mood: 'shocked',
      says: { az: 'çay içirəm, üstəlik pul alıram?!', en: 'i drink tea and they pay me?!' },
      example: steps(`var tea = new Drink { Name = "tea", Price = -5 };
db.Drinks.Add(tea);
db.SaveChanges();

int sum = db.Drinks.Sum(d => d.Price);
Console.WriteLine(sum);`, '-5'),
      meaning: {
        az: 'xəta yoxdur, cəm də mənfi çıxdı. `int` üçün -5 də ədəddir, cədvəldə də `CHECK` yoxdur. çayxananın qaydasını EF özündən uydurmur.',
        en: 'no error, and even the total is negative. to an `int`, -5 is a number like any other, and there is no `CHECK` in the table. EF does not make up the rules of your tea house.',
      },
      Picture: MinusFive,
    },
  ],
}

const cakeClass = '\nclass Cake\n{\n    public int Id { get; set; }\n    public string Name { get; set; } = "";\n    public int Slices { get; set; }\n}\n'

const quiz: Question[] = [
  {
    kind: 'choice', id: 'cakes-table', idea: 'pieces',
    question: { az: 'EF bu koddan hansı cədvəli düzəldir?', en: 'which table does EF make from this code?' },
    example: { language: 'csharp', code: cakeClass.trim() + '\n\n// inside the DbContext:\npublic DbSet<Cake> Cakes { get; set; }' },
    options: [
      { az: '`Cakes`: `Id`, `Name`, `Slices` sütunları ilə', en: '`Cakes`, with the columns `Id`, `Name`, `Slices`' },
      { az: '`DbSet`: `Cake` adlı bircə sütunu ilə', en: '`DbSet`, with a single column called `Cake`' },
      { az: '`Cakes`: yalnız `Name`, `Slices` sütunları ilə', en: '`Cakes`, only with the columns `Name` and `Slices`' },
      { az: 'heç birini, SQL-i özün yazmalısan', en: 'none, you have to write the SQL yourself' },
    ],
    explanation: {
      az: 'cədvəlin adı `DbSet` property-sinin adıdır: `Cakes`. hər property bir sütundur, `Id` də sütundur, həm də primary key.',
      en: 'the table is called like the `DbSet` property: `Cakes`. every property is a column, and so is `Id`, which is also the primary key.',
    },
  },
  {
    kind: 'choice', id: 'row-is-object', idea: 'orm',
    question: { az: '`Cakes` cədvəlində 5 sətir var. `db.Cakes.ToList()` nə verir?', en: 'the table `Cakes` has 5 rows. what does `db.Cakes.ToList()` give you?' },
    options: [
      { az: 'içində 5 `Cake` obyekti olan siyahı', en: 'a list with 5 `Cake` objects in it' },
      { az: 'içində 5 mətn sətri olan siyahı', en: 'a list with 5 lines of text in it' },
      { az: '5 `DbSet` olan siyahı, hər sətrə biri', en: 'a list with 5 `DbSet`s, one per row' },
      { az: 'cədvəlin SQL-i yazılmış bir `string`', en: 'one `string` with the SQL of the table' },
    ],
    explanation: {
      az: 'ORM-in işi budur: hər sətirdən bir obyekt düzəldir, sütunları property-lərə yazır. SQL-i mətn kimi görmək üçün `ToQueryString()` var.',
      en: 'that is the job of an ORM: it makes an object from every row and puts the columns into its properties. to see the SQL as text there is `ToQueryString()`.',
    },
  },
  {
    kind: 'choice', id: 'missing-key', idea: 'pieces',
    question: { az: 'bu entity ilə proqram “requires a primary key” deyib dayanır. hansı dəyişiklik kömək edir?', en: 'with this entity the program stops and says “requires a primary key”. which change helps?' },
    example: { language: 'csharp', code: 'class Spoon\n{\n    public int Number { get; set; }\n    public string Metal { get; set; } = "";\n}' },
    options: [
      { az: '`Number`-in adını `Id` etmək', en: 'renaming `Number` to `Id`' },
      { az: '`Number`-i `string` etmək', en: 'turning `Number` into a `string`' },
      { az: '`Metal`-ı `string?` etmək', en: 'turning `Metal` into a `string?`' },
      { az: '`EnsureCreated()`-i silmək', en: 'removing `EnsureCreated()`' },
    ],
    explanation: {
      az: 'EF açarı addan tapır: `Id` və ya `SpoonId`. `Number` nömrə olsa da, onun üçün adi sütundur.',
      en: 'EF finds the key by its name: `Id` or `SpoonId`. `Number` may be a number, but to EF it is a column like any other.',
    },
  },
  {
    kind: 'choice', id: 'which-sql', idea: 'linq-to-sql',
    question: { az: '`db.Cakes.Where(c => c.Slices > 6)` üçün SQL-in axırıncı sətri hansıdır?', en: 'what is the last line of the SQL for `db.Cakes.Where(c => c.Slices > 6)`?' },
    options: [
      same('`WHERE "c"."Slices" > 6`'),
      same('`SELECT "c"."Slices" > 6`'),
      same('`ORDER BY "c"."Slices" > 6`'),
      same('`FROM "Cakes" AS "c"`'),
    ],
    explanation: {
      az: 'EF lambda-nı oxuyub `WHERE`-ə çevirir. `FROM` sətri də var, amma ondan əvvəl gəlir. təkcə `FROM` ilə qalsaydı, bütün tortlar gələrdi.',
      en: 'EF reads the lambda and turns it into a `WHERE`. the line with `FROM` is there too, but before it. with the `FROM` alone, all the cakes would come.',
    },
  },
  {
    kind: 'output', id: 'cakes-output', idea: 'linq-to-sql',
    example: steps(`db.Cakes.Add(new Cake
    { Name = "plum", Slices = 8 });
db.Cakes.Add(new Cake
    { Name = "nut", Slices = 4 });
db.Cakes.Add(new Cake
    { Name = "apple", Slices = 7 });
db.SaveChanges();

var big = db.Cakes
    .Where(c => c.Slices > 6)
    .OrderBy(c => c.Name);
foreach (var cake in big)
{
    Console.WriteLine(cake.Name);
}`, 'apple\nplum', cakeClass, ['Cake Cakes']),
    explanation: {
      az: '4 dilimlik `nut` `WHERE`-dən keçmir. qalan iki tort `ORDER BY` ilə əlifba sırasına düzülür.',
      en: '`nut` with its 4 slices does not get through the `WHERE`. the other two are sorted by the alphabet with `ORDER BY`.',
    },
  },
  {
    kind: 'choice', id: 'move-to-postgres', idea: 'connection',
    question: { az: 'proqram SQLite ilə işləyir, sən onu PostgreSQL-ə keçirirsən. nə mütləq dəyişir?', en: 'your program works with SQLite, and you move it to PostgreSQL. what has to change?' },
    options: [
      { az: 'provider package-i və connection string olan sətir', en: 'the provider package and the line with the connection string' },
      { az: 'hər entity class-ı və onların bütün property-ləri', en: 'every entity class and all of their properties' },
      { az: 'bütün LINQ sətirləri, onları SQL ilə əvəz edirsən', en: 'all the LINQ lines, you replace them with SQL' },
      { az: 'heç nə, EF database-in növünü özü tapıb seçir', en: 'nothing, EF finds out the kind of database by itself' },
    ],
    explanation: {
      az: 'hansı database ilə danışdığını EF `UseSqlite` və ya `UseNpgsql` sətrindən bilir. entity-lər və LINQ C#-dır, SQL provider-ə uyğun yazılır.',
      en: 'EF knows which database it is talking to from the line with `UseSqlite` or `UseNpgsql`. the entities and the LINQ are C#, and the SQL is written to suit the provider.',
    },
  },
  {
    kind: 'choice', id: 'no-such-table', idea: 'connection',
    question: { az: 'class da, `DbSet` də yazılıb, proqram isə “no such table: Cakes” deyir. səbəb nədir?', en: 'the class and the `DbSet` are there, but the program says “no such table: Cakes”. why?' },
    options: [
      { az: 'database-də bu cədvəli hələ heç nə yaratmayıb', en: 'nothing has created this table in the database yet' },
      { az: 'cədvəldə hələ bir dənə də olsun sətir yoxdur', en: 'there is not a single row in the table yet' },
      { az: '`Cake` class-ında `Id` adlı property yoxdur', en: 'the class `Cake` has no property called `Id`' },
      { az: 'compiler `Cakes` adında hərf səhvi tapıb', en: 'the compiler has found a typo in the name `Cakes`' },
    ],
    explanation: {
      az: 'C#-dakı class yalnız təsvirdir. cədvəli `EnsureCreated()` və ya migration yaradır. boş cədvəl isə xəta vermir, onda yalnız nəticə boş olur.',
      en: 'the class in C# is only a description. `EnsureCreated()` or a migration makes the table. an empty table is no error, you only get an empty result.',
    },
  },
  {
    kind: 'choice', id: 'own-method', idea: 'limits',
    question: { az: '`db.Cakes.Where(c => Oven.IsFresh(c))` “could not be translated” xətası verir. `IsFresh` sənin yazdığın method-dur. niyə?', en: '`db.Cakes.Where(c => Oven.IsFresh(c))` gives the error “could not be translated”. `IsFresh` is a method that you wrote. why?' },
    options: [
      { az: 'EF sənin method-unu SQL-ə çevirə bilmir', en: 'EF can’t turn your method into SQL' },
      { az: '`Where`-də yalnız `==` işarəsi yazıla bilər', en: 'a `Where` may only contain the sign `==`' },
      { az: '`Cakes` cədvəlində heç bir təzə tort yoxdur', en: 'there is no fresh cake in the table `Cakes`' },
      { az: 'provider və connection string yazılmayıb', en: 'the provider and connection string are missing' },
    ],
    explanation: {
      az: 'translate burada “SQL-ə çevirmək” deməkdir. şərti lambda-da property-lərlə yazsan, məsələn `c.Slices > 6`, EF onu çevirir.',
      en: 'to translate means “to turn into SQL” here. if you write the condition with the properties, for example `c.Slices > 6`, EF can do it.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-orm', idea: 'orm',
    question: { az: 'ORM nə edir?', en: 'what does an ORM do?' },
    options: [
      { az: 'obyektlərlə cədvəl sətirləri arasında çevirmə aparır', en: 'it converts between objects and the rows of tables' },
      { az: 'məlumatı diskdə saxlayır, database-i əvəz edir', en: 'it stores the data on disk and replaces the database' },
      { az: 'SQL sorğularını yoxlayır və səhvlərini düzəldir', en: 'it checks SQL queries and repairs their mistakes' },
    ],
    explanation: { az: 'məlumatı yenə database saxlayır. EF Core onunla C# obyektlərinin arasında dayanır.', en: 'the database still stores the data. EF Core stands between it and your C# objects.' },
  },
  {
    kind: 'choice', id: 'k-context-set', idea: 'pieces',
    question: { az: '`DbContext` ilə `DbSet` nə ilə fərqlənir?', en: 'how do a `DbContext` and a `DbSet` differ?' },
    options: [
      { az: '`DbContext` database ilə söhbətdir, `DbSet` onun bir cədvəli', en: 'a `DbContext` is the conversation with the database, a `DbSet` is one table in it' },
      { az: '`DbSet` database ilə söhbətdir, `DbContext` onun bir cədvəli', en: 'a `DbSet` is the conversation with the database, a `DbContext` is one table in it' },
      { az: '`DbContext` cədvəlin bir sətridir, `DbSet` isə onun bir sütunu', en: 'a `DbContext` is one row of a table, a `DbSet` is one of its columns' },
    ],
    explanation: { az: 'bir context-də bir neçə `DbSet` ola bilər: `Drinks`, `Guests`, `Orders`.', en: 'one context can have several `DbSet`s: `Drinks`, `Guests`, `Orders`.' },
  },
  {
    kind: 'choice', id: 'k-connection-string', idea: 'connection',
    question: { az: 'connection string nə üçündür?', en: 'what is a connection string for?' },
    options: [
      { az: 'database-in harada olduğunu və ona necə qoşulmağı deyir', en: 'it says where the database is and how to connect to it' },
      { az: 'iki cədvəli ortaq nömrə ilə bir-birinə bağlayır', en: 'it links two tables with the help of a shared number' },
      { az: 'LINQ zəncirinin halqalarını bir sorğuda birləşdirir', en: 'it joins the links of a LINQ chain into one query' },
    ],
    explanation: { az: 'SQLite-da fayl adı bəsdir, serverdə isə ünvan, database adı, istifadəçi və parol lazım olur.', en: 'for SQLite a file name is enough, a server needs an address, the name of the database, a user and a password.' },
  },
  {
    kind: 'choice', id: 'k-still-sql', idea: 'limits',
    question: { az: 'EF Core işlədirsənsə, SQL bilmək niyə yenə lazımdır?', en: 'if you use EF Core, why do you still need to know SQL?' },
    options: [
      { az: 'EF-in göndərdiyi sorğunu oxuyub problemi tapmaq üçün', en: 'to read the query that EF sends and find the problem' },
      { az: 'hər LINQ sətrinin altında onun SQL-ini də yazmaq üçün', en: 'to write the SQL under every line of LINQ as well' },
      { az: 'lazım deyil, EF olan proqram SQL göndərmir', en: 'you don’t, a program with EF sends no SQL' },
    ],
    explanation: { az: 'SQL yenə var, yalnız onu EF yazır. nə yazdığını başa düşən adam problemi də tapır.', en: 'the SQL is still there, only EF writes it. whoever understands it can find the problem.' },
  },
]

// ---- the files of the mistakes ----

const fieldName = 'int Id { get; set; }\nstring Name = "";'
const guestClass = '\nclass Guest\n{\n    public int Id { get; set; }\n    public string Name { get; set; } = "";\n}\n'
const forgottenSet = 'db.Add(new Guest { Name = "kamran" });\n' + contextOnly(...drinks)
const noProvider = 'class TeaHouse : DbContext\n{\n    public DbSet<Drink> Drinks { get; set; }\n}'

export const lesson: Lesson = {
  mainIdea: {
    az: 'ORM C# obyektləri ilə database cədvəlləri arasında tərcüməçidir. sən LINQ və obyektlərlə işləyirsən, SQL-i Entity Framework Core yazır.',
    en: 'an ORM is a translator between C# objects and database tables. you work with LINQ and objects, and Entity Framework Core writes the SQL.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'samo', right: 'nergiz' },
    Props: OrderProps,
    shots: [
      { seconds: 1.8, speaker: 'noxud', text: { az: 'samo! iki manata nə var?', en: 'samo! what can i get for two manat?' }, moods: { noxud: 'happy', samo: 'calm' } },
      { seconds: 1.9, speaker: 'samo', text: { az: 'başa düşmədim. SQL danış.', en: 'i don’t understand. speak SQL.' }, moods: { samo: 'sleepy', noxud: 'shocked' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'SE… SELEKT… çay! mənə çay!', en: 'SE… SELEKT… tea! give me tea!' }, moods: { noxud: 'crying', samo: 'furious', nergiz: 'shocked' } },
      { seconds: 1.5, speaker: 'samo', text: { az: 'syntax error.', en: 'syntax error.' }, moods: { samo: 'smug', noxud: 'furious' } },
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'dayan, tərcüməçin mən olum. mən ORM-əm!', en: 'let me translate for you. i’m the ORM!' }, moods: { nergiz: 'smug', noxud: 'loving', samo: 'shocked' } },
      { seconds: 1.8, speaker: 'samo', text: { az: 'nəhayət, düz-əməlli adam. buyur, çay.', en: 'finally, somebody sensible. here, tea.' }, moods: { samo: 'happy', noxud: 'happy', nergiz: 'happy' } },
    ],
  },
  parts: [translator, threePieces, connection, lambdaToSql, limits],
  mistakes: [
    {
      title: { az: 'property yerinə field yazmaq', en: 'writing a field and not a property' },
      wrong: csharp(script(fieldName), 'CREATE TABLE "Drinks" (\n    "Id" INTEGER NOT NULL CONSTRAINT "PK_Drinks" PRIMARY KEY AUTOINCREMENT\n);', drinkWith(fieldName).trim()),
      right: { language: 'csharp', code: drinkWith(id + name.trimEnd()).trim() },
      why: {
        az: 'xəta yoxdur, amma cədvəldə `Name` sütunu da yoxdur: ad heç vaxt saxlanmayacaq. EF özü yalnız `{ get; set; }` olan property-ləri sütuna çevirir, field-lərə baxmır.',
        en: 'there is no error, but there is no column `Name` either: the name would never be saved. by itself EF only turns properties with `{ get; set; }` into columns, it passes over fields.',
      },
    },
    {
      title: { az: '`DbSet`-i unutmaq', en: 'forgetting the `DbSet`' },
      wrong: csharp(packageLines + openDb + forgottenSet + '\n' + guestClass + drinkClass, "Unhandled exception. System.InvalidOperationException: The entity type 'Guest' was not found. Ensure that the entity type has been added to the model.", forgottenSet),
      right: { language: 'csharp', code: 'class TeaHouse : DbContext\n{\n    public DbSet<Drink> Drinks { get; set; }\n    public DbSet<Guest> Guests { get; set; }\n    // ...\n}' },
      why: {
        az: 'class yazmaq bəs etmir, context ondan xəbər tutmalıdır. mesajdakı model EF-in tanıdığı entity-lərin təsviridir, `DbSet<Guest>` sətri `Guest`-i ora salır.',
        en: 'writing the class is not enough, the context has to know about it. the model in the message is the description of all entities that EF knows, and the line `DbSet<Guest>` puts `Guest` into it.',
      },
    },
    {
      title: { az: 'provider-i seçməmək', en: 'not choosing a provider' },
      wrong: csharp(packageLines + openDb + 'Console.WriteLine(db.Drinks.Count());\n' + drinkClass + '\n' + noProvider, "Unhandled exception. System.InvalidOperationException: No database provider has been configured for this DbContext. A provider can be configured by overriding the 'DbContext.OnConfiguring' method or by using 'AddDbContext' on the application service provider. If 'AddDbContext' is used, then also ensure that your DbContext type accepts a DbContextOptions<TContext> object in its constructor and passes it to the base constructor for DbContext.", noProvider),
      right: { language: 'csharp', code: contextOnly(...drinks).trim() },
      why: {
        az: 'package-i yükləmək hələ seçmək deyil: context-ə hansı database olduğunu deməlisən. mesajdakı `AddDbContext` ASP.NET Core-dakı yoldur, ona öz dərsində baxacağıq.',
        en: 'downloading the package is not choosing it yet: you have to tell the context which database to use. the `AddDbContext` in the message is the way to do it in ASP.NET Core, and it gets its own lesson.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'ORM obyektlə sətir arasında tərcüməçidir, Microsoft-un .NET üçün ORM-i EF Core-dur', en: 'an ORM translates between objects and rows, Microsoft’s ORM for .NET is EF Core' },
      { az: 'entity: class cədvəl, property sütun, obyekt sətir', en: 'an entity: the class is a table, a property a column, an object a row' },
      { az: '`Id` və ya `DrinkId` adlı property primary key olur', en: 'a property called `Id` or `DrinkId` becomes the primary key' },
      { az: '`DbContext` database ilə söhbət, `DbSet<Drink>` bir cədvəldir', en: 'a `DbContext` is the conversation, a `DbSet<Drink>` is one table' },
      { az: '`UseSqlite` və ya `UseNpgsql` + connection string: hansı database və harada', en: '`UseSqlite` or `UseNpgsql` + connection string: which database, and where' },
      { az: 'class yazmaq cədvəl yaratmır: `EnsureCreated()` və ya migration lazımdır', en: 'a class does not create the table: you need `EnsureCreated()` or a migration' },
      { az: '`ToQueryString()` EF-in yazdığı SQL-i göstərir', en: '`ToQueryString()` shows the SQL that EF writes' },
    ],
    example: { language: 'csharp', code: 'using var db = new TeaHouse();\nvar cheap = db.Drinks\n    .Where(d => d.Price < 3)\n    .ToList();' },
  },
  game: {
    kind: 'pairs',
    task: { az: 'C# tərəfini database tərəfi ilə tap.', en: 'match the C# side with the database side.' },
    pairs: [
      [same('`DbSet<Drink> Drinks`'), { az: '`Drinks` cədvəli', en: 'the table `Drinks`' }],
      [same('`public int Price { get; set; }`'), { az: 'adi bir sütun', en: 'an ordinary column' }],
      [same('`new Drink { Name = "tea" }`'), { az: 'bir sətir', en: 'one row' }],
      [same('`public int Id { get; set; }`'), same('`PRIMARY KEY`')],
      [same('`Where(d => d.Price < 3)`'), same('`WHERE "d"."Price" < 3`')],
      [same('`OrderBy(d => d.Price)`'), same('`ORDER BY "d"."Price"`')],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: Entity Framework Core', url: 'https://learn.microsoft.com/en-us/ef/core/' },
    { title: 'Microsoft Learn: entity types', url: 'https://learn.microsoft.com/en-us/ef/core/modeling/entity-types' },
    { title: 'Microsoft Learn: DbContext configuration', url: 'https://learn.microsoft.com/en-us/ef/core/dbcontext-configuration/' },
    { title: 'Microsoft Learn: EnsureCreated', url: 'https://learn.microsoft.com/en-us/ef/core/managing-schemas/ensure-created' },
    { title: 'Microsoft Learn: SQL queries (FromSql)', url: 'https://learn.microsoft.com/en-us/ef/core/querying/sql-queries' },
    { title: 'Microsoft Learn: EF Core releases', url: 'https://learn.microsoft.com/en-us/ef/core/what-is-new/' },
  ],
}
