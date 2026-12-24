import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import { contextOnly, csharp, openDb, packageLines } from '../teaHouse'
import {
  BothAgree, DatabaseToo, DoorOnThePlanProps, EmptyAgain, FilesTogether, FileThrownAway, FirstFiles, FoundNothing, FoundOneChange, InSql,
  NotInTheSnapshot, OneMoreStep, OneStepBack, OnlyMyTable, OnlyTheClass, OnlyTheClassSent, PriceBecameGlasses, PriceDropped, SameVersion,
  SugarAdded, SugarLost, TeaStays, TwoApplied, TwoWaiting,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const sets = ['Drink Drinks']
const sugarLine = '    public int Sugar { get; set; }\n'
const drinkWith = (more = '') =>
  `\nclass Drink\n{\n    public int Id { get; set; }\n    public string Name { get; set; } = "";\n    public int Price { get; set; }\n${more}}\n`

// ---- part 1: a database file from yesterday, without migrations ----

const yesterday = `// Yesterday's database: the table Drinks and one tea.
// Start fresh, so that you can run this file again.
db.Database.EnsureDeleted();
db.Database.ExecuteSqlRaw("""
    CREATE TABLE "Drinks" (
        "Id" INTEGER PRIMARY KEY,
        "Name" TEXT NOT NULL,
        "Price" INTEGER NOT NULL
    );
    INSERT INTO "Drinks" VALUES (1, 'tea', 2);
    """);

`
const inFile = contextOnly(...sets).replace(':memory:', 'tea.db')
const today = (steps: string, prints: string, drink = drinkWith(sugarLine)) =>
  csharp(packageLines + openDb + yesterday + steps + drink + inFile, prints, (steps + drink).trim())

// ---- the later parts: two migrations, written like `dotnet ef migrations add` writes them ----

const usings = 'using Microsoft.EntityFrameworkCore.Infrastructure;\nusing Microsoft.EntityFrameworkCore.Migrations;\n'
const modelLines = (more: string) => `        modelBuilder.Entity("Drink", b =>
        {
            b.Property<int>("Id").ValueGeneratedOnAdd();
            b.Property<string>("Name").IsRequired();
            b.Property<int>("Price");
${more}            b.HasKey("Id");
            b.ToTable("Drinks");
        });
`
const migrationFiles = `
// The three classes below are what "dotnet ef migrations add" writes, a bit shorter.
[DbContext(typeof(TeaHouse))]
[Migration("20261224182934_Start")]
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
${modelLines('')}    }
}

[DbContext(typeof(TeaHouse))]
[Migration("20261224182938_AddSugar")]
class AddSugar : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<int>(
            name: "Sugar",
            table: "Drinks",
            nullable: false,
            defaultValue: 0);
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(name: "Sugar", table: "Drinks");
    }
}

[DbContext(typeof(TeaHouse))]
class TeaHouseModelSnapshot : ModelSnapshot
{
    protected override void BuildModel(ModelBuilder modelBuilder)
    {
${modelLines('            b.Property<int>("Sugar");\n')}    }
}
`
const migrationContext = contextOnly(...sets).replace(
  '\n    protected override void OnConfiguring',
  '\n    public TeaHouse()\n    {\n        Database.OpenConnection();\n    }\n\n    protected override void OnConfiguring',
)
const withMigrations = (steps: string, prints: string, drink = drinkWith(sugarLine), shown = steps.trim()) =>
  csharp(packageLines + usings + openDb + steps + drink + migrationFiles + migrationContext, prints, shown)

// Commands for the terminal. Without prints: they need a project of their own, so the check can't run them again.
const terminal = (code: string): Example => ({ language: 'bash', code })
const piece = (code: string): Example => ({ language: 'csharp', code })

// Both methods of a migration, only the lines that matter.
const upAndDown = (up: string, down: string) => piece(`void Up(...)\n{\n${up}\n}\n\nvoid Down(...)\n{\n${down}\n}`)

const why: Part = {
  title: { az: 'class dəyişdi, database yox', en: 'the class changed, the database did not' },
  paragraphs: [
    {
      az: 'proqram böyüdükcə entity-lər dəyişir: içməliyə bir property də lazım olur. amma cədvəl artıq var, içində də məlumat. class-a sətir yazmaq o cədvələ toxunmur, `EnsureCreated()` də toxunmur: o yalnız cədvəl olmayanda yaradır.',
      en: 'as a program grows, its entities change: a drink needs one more property. but the table already exists, with data in it. a new line in the class does not touch that table, and `EnsureCreated()` does not either: it only creates tables when there are none.',
    },
    {
      az: 'migration bunun üçündür: database-in quruluşunu (schema-sını) bir addım dəyişən C# faylı. hər dəyişikliyə bir migration yazılır, addımlar sıra ilə işləyir. məlumat qalır, amma sütun və ya cədvəl silən addım onun içindəkini də silir.',
      en: 'this is what a migration is for: a C# file that changes the structure of the database (its schema) by one step. every change gets its own migration, and the steps run in order. your data stays, but a step that drops a column or a table also deletes what is in it.',
    },
    {
      az: 'burada database bir fayldır: `tea.db`. dünəndən qalıb, içində `Drinks` cədvəli və bir çay var. onu quran sətirlər “bütün fayl”-dadır. `ExecuteSqlRaw` yazdığın SQL-i olduğu kimi database-ə göndərir.',
      en: 'here the database is a file, `tea.db`. it is from yesterday, with a table `Drinks` and one tea in it. the lines that make it are in “the whole file”. `ExecuteSqlRaw` sends the SQL that you write to the database as it is.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri bu gün çaya “neçə qaşıq şəkər?” əlavə etmək istəyir:', en: 'today xəzri wants to add “how many spoons of sugar?” to the drinks:' },
  choices: [
    {
      label: { az: 'class köhnədir', en: 'the old class' },
      mood: 'happy',
      says: { az: 'plan ev kimidir. uçuram!', en: 'the plan looks like the house. off i fly!' },
      example: today('db.Database.EnsureCreated();\nvar tea = db.Drinks.First();\nConsole.WriteLine(tea.Name);\n', 'tea', drinkWith()),
      meaning: {
        az: 'class-da nə varsa, cədvəldə də o var, ona görə sorğu işləyir. `EnsureCreated()` cədvəli gördü və heç nə etmədi.',
        en: 'what is in the class is also in the table, so the query works. `EnsureCreated()` saw the table and did nothing.',
      },
      Picture: BothAgree,
    },
    {
      label: { az: 'class-a `Sugar` yaz', en: 'add `Sugar` to the class' },
      mood: 'shocked',
      says: { az: 'bam! planda qapı vardı axı!', en: 'bang! but there was a door on the plan!' },
      example: today('db.Database.EnsureCreated();\nvar tea = db.Drinks.First();\nConsole.WriteLine(tea.Name);\n', "Unhandled exception. Microsoft.Data.Sqlite.SqliteException (0x80004005): SQLite Error 1: 'no such column: d.Sugar'."),
      meaning: {
        az: 'EF class-a baxıb SQL-də `Sugar` sütununu da istədi. cədvəl isə dünənkidir: “no such column”, belə sütun yoxdur.',
        en: 'EF looked at the class and asked for the column `Sugar` in its SQL. but the table is the one from yesterday: “no such column”.',
      },
      Picture: OnlyTheClass,
    },
    {
      label: { az: 'sil, yenidən yarat', en: 'delete and create again' },
      mood: 'crying',
      says: { az: 'evi uçurdum, qapı düzəldi. bəs çay hanı?', en: 'i blew the house down. nice door. where is the tea?' },
      example: today('db.Database.EnsureDeleted();\ndb.Database.EnsureCreated();\nConsole.WriteLine(db.Drinks.Count());\n', '0'),
      meaning: {
        az: '`EnsureDeleted()` bütün database-i silir. təzə cədvəldə `Sugar` var, çay isə yoxdur: 0 sətir. evdə, sınaq üçün olar. qonaqların məlumatı olan yerdə heç vaxt.',
        en: '`EnsureDeleted()` deletes the whole database. the new table has a `Sugar`, but the tea is gone: 0 rows. fine at home, when you are trying things out. never where the data of real guests is.',
      },
      Picture: EmptyAgain,
    },
    {
      label: { az: 'SQL-i əllə yaz', en: 'write the SQL by hand' },
      mood: 'smug',
      says: { az: 'burada deşdim. o biri evdə? xəbərim yoxdur.', en: 'i made a hole here. the other house? no idea.' },
      example: today('db.Database.ExecuteSqlRaw(\n    "ALTER TABLE Drinks ADD COLUMN " +\n    "Sugar INTEGER NOT NULL DEFAULT 0");\nvar tea = db.Drinks.First();\nConsole.WriteLine(tea.Name + " " + tea.Sugar);\n', 'tea 0'),
      meaning: {
        az: 'işlədi, çay da qaldı. amma yalnız bu kompüterdə. dostunun və serverin database-i bundan xəbərsizdir, bu SQL də heç yerdə saxlanmayıb. migration elə bu addımı fayla yazır.',
        en: 'it worked, and the tea is still there. but only on this computer. your friend’s database and the server know nothing about it, and this SQL is not kept anywhere. a migration writes exactly this step into a file.',
      },
      Picture: OnlyMyTable,
    },
  ],
}

const create: Part = {
  title: { az: '`migrations add`: addımı yazdır', en: '`migrations add`: have the step written' },
  paragraphs: [
    {
      az: 'migration-ları terminaldan `dotnet ef` aləti yaradır. ona bir faylın yox, adi project lazımdır (`dotnet new console`), project-də də `Design` package-i olmalıdır. alətlə package-lərin versiyası EF Core-un versiyası ilə eyni olsun: .NET 10-da `10.0.16`.',
      en: 'the tool `dotnet ef` makes migrations from the terminal. it needs a normal project (`dotnet new console`) and not a single file, and the project needs the package `Design`. the tool and the packages should have the same version as your EF Core: `10.0.16` for .NET 10.',
    },
    {
      az: 'əvvəl class-ı dəyişirsən, sonra `dotnet ef migrations add AddSugar` yazırsan. ad nəyin dəyişdiyini deyir, commit mesajı kimi. əmr `Migrations` qovluğuna fayllar yazır, database-ə isə toxunmur.',
      en: 'first you change the class, then you type `dotnet ef migrations add AddSugar`. the name says what changed, like a commit message. the command writes files into the folder `Migrations`, and it does not touch the database.',
    },
    {
      az: 'EF fərqi necə tapır? qovluqda snapshot var: class-ların axırıncı migration-dakı halı. EF bugünkü class-ları onunla tutuşdurur, fərqi migration-a yazır, snapshot-ı da təzələyir.',
      en: 'how does EF find the difference? there is a snapshot in the folder: what the classes looked like at the last migration. EF compares it with the classes of today, writes the difference into the migration, and updates the snapshot.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz hər addımı dəftərə yazdırır:', en: 'nərgiz wants every step in the book:' },
  choices: [
    {
      label: { az: 'aləti hazırla', en: 'get the tool' },
      mood: 'calm',
      says: { az: 'qələm, dəftər, mürəkkəb. hamısı bir rəngdə!', en: 'pen, book, ink. all in the same colour!' },
      example: terminal('dotnet tool install --global \\\n  dotnet-ef --version 10.0.16\n\ndotnet add package \\\n  --version 10.0.16 \\\n  Microsoft.EntityFrameworkCore.Design'),
      meaning: {
        az: 'aləti kompüterə bir dəfə quraşdırırsan, package-i isə hər project-ə. `--version` yazmasan, `Design` package-inin ən təzəsi seçilir, o isə .NET 11 istəyir və .NET 10 project-ində `NU1202` xətası verir. sətrin axırındakı `\\` “əmr aşağıda davam edir” deməkdir. Windows-da əmri bir sətirdə yaz.',
        en: 'you install the tool once on your computer, and the package in every project. without `--version` you get the newest `Design` package. it wants .NET 11, and in a .NET 10 project you get the error `NU1202`. the `\\` at the end of a line means “the command goes on below”. on Windows, write the command on one line.',
      },
      Picture: SameVersion,
    },
    {
      label: same('`migrations add Start`'),
      mood: 'happy',
      says: { az: 'birinci səhifə: evi başdan tikirik!', en: 'page one: we build the house from the start!' },
      example: terminal('dotnet ef migrations add Start\nls Migrations\n# 20261224182934_Start.Designer.cs\n# 20261224182934_Start.cs\n# TeaHouseModelSnapshot.cs'),
      meaning: {
        az: '`#` ilə başlayan sətirlərdə yaranan fayllar var. addım `_Start.cs`-dədir, `Designer` faylını EF özü üçün yazır, `TeaHouseModelSnapshot.cs` isə snapshot-dır. rəqəm yaranma vaxtıdır: 2026-cı il, 12-ci ay, 24-ü, 18:29:34 (UTC, Bakıda 4 saat çoxdur). fayllar ona görə sıra ilə düzülür. səndə rəqəm başqa olacaq.',
        en: 'the lines that start with `#` show the files it made. the step is in `_Start.cs`, EF writes the `Designer` file for itself, and `TeaHouseModelSnapshot.cs` is the snapshot. the number is the time: year 2026, month 12, day 24, 18:29:34 (in UTC, Baku is 4 hours ahead). that keeps the files in order. your number will be different.',
      },
      Picture: FirstFiles,
    },
    {
      label: same('`migrations add AddSugar`'),
      mood: 'loving',
      says: { az: 'bütün kitabı yox, bir sətri yazdım!', en: 'not the whole book again, only one line!' },
      example: piece('// Drink.cs: public int Sugar { get; set; }\n// dotnet ef migrations add AddSugar\n\nmigrationBuilder.AddColumn<int>(\n    name: "Sugar",\n    table: "Drinks",\n    type: "INTEGER",\n    nullable: false,\n    defaultValue: 0);'),
      meaning: {
        az: 'yuxarıda sənin sətrin və əmrin, aşağıda EF-in yazdığı faylın əsas hissəsi var. snapshot-da `Sugar` yox idi, class-da var, deməli bir sütun əlavə olunmalıdır. köhnə sətirlər `defaultValue`-dan 0 alacaq.',
        en: 'on top there is your line and your command, below it the main part of the file that EF wrote. `Sugar` was not in the snapshot but is in the class, so one column has to be added. the old rows will get the 0 from `defaultValue`.',
      },
      Picture: FoundOneChange,
    },
    {
      label: { az: 'heç nə dəyişməyib', en: 'nothing has changed' },
      mood: 'sleepy',
      says: { az: 'səhifə açdım, yazmağa söz yoxdur…', en: 'i opened a page and have nothing to write…' },
      example: piece('// dotnet ef migrations add Nothing\n\nvoid Up(...)\n{\n}\n\nvoid Down(...)\n{\n}'),
      meaning: {
        az: 'class-lar snapshot ilə eynidir, ona görə migration boş çıxdı. xəta yoxdur. boş migration görürsənsə, çox vaxt ya class-ı yadda saxlamamısan, ya da onu dəyişməmisən. `dotnet ef migrations remove` ilə sil.',
        en: 'the classes are the same as the snapshot, so the migration is empty. that is no error. an empty migration often means that you did not save the class or did not change it. remove it with `dotnet ef migrations remove`.',
      },
      Picture: FoundNothing,
    },
  ],
}

const read: Part = {
  title: { az: 'işlətməzdən əvvəl oxu: `Up` və `Down`', en: 'read it before you run it: `Up` and `Down`' },
  paragraphs: [
    {
      az: 'hər migration-da iki method var. `Up` irəli gedir: dəyişikliyi edir. `Down` geri qaytarır: `Up` sütun əlavə edirsə, `Down` onu silir.',
      en: 'every migration has two methods. `Up` goes forward: it makes the change. `Down` takes it back: if `Up` adds a column, `Down` drops it.',
    },
    {
      az: 'bu faylı oxumadan işlətmə. EF yalnız class-ın əvvəlini və axırını görür, nə demək istədiyini yox. bir property itib, eyni tipli başqası gəlibsə, bu, ad dəyişmək idi, yoxsa iki ayrı iş?',
      en: 'don’t run this file without reading it. EF only sees the class before and after, not what you meant. if one property is gone and another one of the same type has come, was that a new name or two separate changes?',
    },
    {
      az: 'EF təxmin edir: ya `RenameColumn` yazır (sütunun adı dəyişir, içindəkilər qalır), ya da `DropColumn` və `AddColumn` (köhnə sütun içindəkilərlə silinir, təzəsi yaranır). Microsoft-un səhifəsindəki misalda ikincisi çıxıb, bizim misalda birincisi, ona görə hər dəfə fayla bax. təxmin səhvdirsə, faylı özün düzəlt.',
      en: 'EF guesses: it writes either a `RenameColumn` (the column gets a new name and keeps what is in it) or a `DropColumn` and an `AddColumn` (the old column is deleted with everything in it, and a new one is made). the example on Microsoft’s page got the second one, ours got the first, so look at the file every time. if the guess is wrong, fix the file yourself.',
    },
    {
      az: 'aşağıdakı fayllar `dotnet ef`-dən çıxanlardır, yalnız qısaldılıb: `(...)` olan yerdə parametr var, başlıqdakı `protected override` sözləri də yazılmayıb.',
      en: 'the files below came out of `dotnet ef`, only shortened: there is a parameter where you see `(...)`, and the words `protected override` in front of the methods are left out.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran faylı ifadə kimi oxuyur. class-da nə dəyişib?', en: 'kamran reads the file like a statement. what changed in the class?' },
  choices: [
    {
      label: { az: '`Sugar` əlavə olundu', en: '`Sugar` was added' },
      mood: 'calm',
      says: { az: 'gəlib, bir sütun qoyub. ifadə düzdür.', en: 'came in, left a column. the story checks out.' },
      example: upAndDown('    migrationBuilder.AddColumn<int>(\n        name: "Sugar",\n        table: "Drinks",\n        type: "INTEGER",\n        nullable: false,\n        defaultValue: 0);', '    migrationBuilder.DropColumn(\n        name: "Sugar",\n        table: "Drinks");'),
      meaning: {
        az: '`Up` sütun əlavə edir, `Down` onu silir. istədiyimiz də bu idi. köhnə içməlilər qalır.',
        en: '`Up` adds a column and `Down` drops it. that is what we wanted, and the old drinks stay.',
      },
      Picture: SugarAdded,
    },
    {
      label: { az: 'onun SQL-i', en: 'its SQL' },
      mood: 'smug',
      says: { az: 'indi də database-in dilində təkrar et!', en: 'now say it again in the language of the database!' },
      example: { language: 'sql', code: '-- dotnet ef migrations script Start AddSugar\n\nBEGIN TRANSACTION;\nALTER TABLE "Drinks"\n  ADD "Sugar" INTEGER NOT NULL DEFAULT 0;\n\nINSERT INTO "__EFMigrationsHistory"\n  ("MigrationId", "ProductVersion")\nVALUES\n  (\'20261224182938_AddSugar\', \'10.0.16\');\nCOMMIT;' },
      meaning: {
        az: '`migrations script` heç nəyi işlətmir, SQL-i yazıb göstərir: `Start`-dan sonra, `AddSugar`-a qədər (o da daxil). `ALTER TABLE` ilə bir yerdə tarixçə cədvəlinə də sətir yazılır, onu növbəti hissədə görəcəyik.',
        en: '`migrations script` runs nothing, it only shows the SQL: everything after `Start`, up to and including `AddSugar`. together with the `ALTER TABLE` a row goes into a history table, which we meet in the next part.',
      },
      Picture: InSql,
    },
    {
      label: { az: '`Price` getdi, `Glasses` gəldi', en: '`Price` left, `Glasses` came' },
      mood: 'shocked',
      says: { az: 'bu, Price-dır! saxta bığ taxıb!', en: 'that’s Price! wearing a fake moustache!' },
      example: upAndDown('    migrationBuilder.RenameColumn(\n        name: "Price",\n        table: "Drinks",\n        newName: "Glasses");', '    migrationBuilder.RenameColumn(\n        name: "Glasses",\n        table: "Drinks",\n        newName: "Price");'),
      meaning: {
        az: 'qiyməti sildik, stəkanların sayını əlavə etdik. ikisi də `int`-dir, EF də “adı dəyişib” deyə təxmin etdi. nəticədə 2 manat 2 stəkan olur, xəbərdarlıq da yoxdur. belə olanda `RenameColumn`-u həm `Up`-da, həm də `Down`-da `DropColumn` və `AddColumn` ilə əvəz et.',
        en: 'we removed the price and added the number of glasses. both are an `int`, so EF guessed “it has a new name”. now 2 manat turn into 2 glasses, and there was no warning. in a case like this, replace `RenameColumn` with a `DropColumn` and an `AddColumn`, in both `Up` and `Down`.',
      },
      Picture: PriceBecameGlasses,
    },
    {
      label: { az: '`Price` silindi', en: '`Price` was deleted' },
      mood: 'furious',
      says: { az: 'dayan! bu fayl sübutu məhv edir!', en: 'stop! this file destroys the evidence!' },
      example: upAndDown('    migrationBuilder.DropColumn(\n        name: "Price",\n        table: "Drinks");', '    migrationBuilder.AddColumn<int>(\n        name: "Price",\n        table: "Drinks",\n        type: "INTEGER",\n        nullable: false,\n        defaultValue: 0);'),
      meaning: {
        az: 'terminal xəbərdarlıq etdi: “may result in the loss of data”, məlumat itə bilər. `Down` sütunu qaytarır, qiymətləri yox: hamısı 0 olacaq. bu xəbərdarlığı görəndə faylı mütləq oxu.',
        en: 'the terminal gave a warning: “may result in the loss of data”. `Down` brings back the column but not the prices: they would all be 0. when you see this warning, always read the file.',
      },
      Picture: PriceDropped,
    },
  ],
}

const listIds = (from: string, before = '') => `${before}var ids = db.Database.${from}();\nforeach (var id in ids)\n{\n    Console.WriteLine(id);\n}\n`

const apply: Part = {
  title: { az: 'tətbiq et: `database update`', en: 'apply it: `database update`' },
  paragraphs: [
    {
      az: '`dotnet ef database update` hələ işləməmiş migration-ların `Up`-ını sıra ilə işlədir. database yoxdursa, onu da yaradır. proqramın içindən eyni işi `db.Database.Migrate()` görür. misallarda onu yazırıq ki, nəticə görünsün. `Start` və `AddSugar` faylları “bütün fayl”-dadır.',
      en: '`dotnet ef database update` runs the `Up` of every migration that has not run yet, in order. if there is no database, it creates one. `db.Database.Migrate()` does the same from inside a program, and we use it in the examples so that you can see a result. the files `Start` and `AddSugar` are in “the whole file”.',
    },
    {
      az: 'EF nəyin işlədiyini haradan bilir? database-in özündə `__EFMigrationsHistory` adlı cədvəl var, tətbiq olunan hər migration ora bir sətir kimi yazılır. ora düşməyənlərə pending, yəni “gözləyən” deyilir. `Migrate()` ilə `EnsureCreated()`-i qarışdırma: `EnsureCreated()` bu tarixçəni yazmır.',
      en: 'how does EF know what has run? in the database itself there is a table called `__EFMigrationsHistory`, and every migration that was applied gets a row there. the others are called pending, which means “waiting”. don’t mix `Migrate()` with `EnsureCreated()`: `EnsureCreated()` does not write this history.',
    },
    {
      az: 'bu əmr öz kompüterin üçün rahatdır. əsl serverdə isə təhlükəlidir: SQL-i görmədən işlədirsən, orada isə insanların məlumatı var. Microsoft-un məsləhəti: SQL-i yoxlamaq lazımdırsa, onu `migrations script` ilə çıxar, bir nəfər də oxusun, sonra işlət. bu iş avtomatik gedirsə, migration bundle var: migration-ları işlədən hazır proqram.',
      en: 'this command is handy on your own computer. on the real server it is dangerous: you run SQL that you have not seen, on the data of real people. Microsoft’s advice: if the SQL has to be checked, get it with `migrations script`, let somebody else read it, and then run it. if this happens automatically, there is the migration bundle: a ready program that runs the migrations.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'iki migration yazılıb: `Start` və `AddSugar`. samo nə etsin?', en: 'two migrations are written, `Start` and `AddSugar`. what should samo do?' },
  choices: [
    {
      label: { az: 'hələ heç nə', en: 'nothing yet' },
      mood: 'sleepy',
      says: { az: 'iki kağız gözləyir. mən də gözləyirəm.', en: 'two papers are waiting. so am i.' },
      example: withMigrations(listIds('GetPendingMigrations'), '20261224182934_Start\n20261224182938_AddSugar'),
      meaning: {
        az: 'fayllar var, database isə boşdur: ikisi də pending-dir. terminalda buna `dotnet ef migrations list` ilə baxırsan, gözləyənlərin yanında `(Pending)` yazılır.',
        en: 'the files are there, but the database is empty: both are pending. in the terminal, `dotnet ef migrations list` shows you this, with `(Pending)` next to the ones that wait.',
      },
      Picture: TwoWaiting,
    },
    {
      label: { az: 'tətbiq etsin', en: 'apply them' },
      mood: 'happy',
      says: { az: 'birinci addım. ikinci addım. fışş!', en: 'step one. step two. pshhh!' },
      example: withMigrations(listIds('GetAppliedMigrations', 'db.Database.Migrate();\n\n'), '20261224182934_Start\n20261224182938_AddSugar'),
      meaning: {
        az: 'əvvəl cədvəl yarandı, sonra ona `Sugar` sütunu əlavə olundu. ikisi də tarixçəyə yazıldı, siyahı məhz oradan gəlir.',
        en: 'first the table was created, then it got the column `Sugar`. both were written into the history, and that is where this list comes from.',
      },
      Picture: TwoApplied,
    },
    {
      label: { az: 'iki dəfə tətbiq etsin', en: 'apply them twice' },
      mood: 'calm',
      says: { az: 'bunu etmişəm. bir də niyə edim?', en: 'done that already. why do it again?' },
      example: withMigrations('db.Database.Migrate();\ndb.Drinks.Add(new Drink { Name = "tea" });\ndb.SaveChanges();\n\ndb.Database.Migrate();\nConsole.WriteLine(db.Drinks.Count());\n', '1'),
      meaning: {
        az: 'ikinci `Migrate()` tarixçəyə baxdı: gözləyən yoxdur, heç nə işləmədi. cədvəl yenidən yaranmadı, çay da yerindədir.',
        en: 'the second `Migrate()` looked at the history: nothing is waiting, so nothing ran. the table was not made again, and the tea is still there.',
      },
      Picture: TeaStays,
    },
    {
      label: { az: '`City`-ni yazıb unutsun', en: 'add `City` and forget' },
      mood: 'furious',
      says: { az: 'kağızı olmayan işi görmürəm!', en: 'no paper, no work!' },
      example: withMigrations(
        'try\n{\n    db.Database.Migrate();\n}\ncatch (InvalidOperationException e)\n{\n    var parts = e.Message.Split("\': ");\n    Console.WriteLine(parts[1].Split(" See")[0]);\n}\n',
        "The model for context 'TeaHouse' has pending changes. Add a new migration before updating the database.",
        drinkWith(sugarLine + '    public string City { get; set; } = "";\n'),
      ),
      meaning: {
        az: '`Drink` class-ına `City` yazıldı, onun migration-ı isə yaradılmadı. EF class-ı snapshot ilə tutuşdurdu və işləməkdən imtina etdi: əvvəl `migrations add`, sonra `database update`. mesaj uzundur, `Split` ilə yalnız ortasını götürdük.',
        en: 'the class `Drink` got a `City`, but nobody made a migration for it. EF compared the class with the snapshot and refused to work: first `migrations add`, then `database update`. the message is long, with `Split` we only took the middle.',
      },
      Picture: NotInTheSnapshot,
    },
  ],
}

const back: Part = {
  title: { az: 'geri qayıtmaq', en: 'going back' },
  paragraphs: [
    {
      az: 'necə qayıtmağın bir sualdan asılıdır: migration artıq harada tətbiq olunub? heç yerdə: `dotnet ef migrations remove` axırıncı migration-ın fayllarını silir, snapshot-ı da əvvəlki halına qaytarır.',
      en: 'how you go back depends on one question: where has the migration already been applied? nowhere: `dotnet ef migrations remove` deletes the files of the last migration and puts the snapshot back to how it was.',
    },
    {
      az: 'yalnız öz kompüterində: əvvəl `dotnet ef database update Start` yaz. EF `Start`-dan sonrakı migration-ların `Down`-ını işlədir və database `Start`-dakı halına qayıdır. proqramda bunu `Migrate("Start")` edir. sonra `remove` işləyir.',
      en: 'only on your own computer: type `dotnet ef database update Start` first. EF runs the `Down` of every migration after `Start`, and the database is back to where it was at `Start`. in a program `Migrate("Start")` does this. after that `remove` works.',
    },
    {
      az: 'komandanın və ya serverin database-ində: köhnə addımı silmə, onu düzəldən təzə migration yaz. `Down` quruluşu qaytarır, silinmiş məlumatı yox.',
      en: 'in the database of your team or on the server: don’t delete the old step, write a new migration that corrects it. `Down` brings back the structure, not the data that was deleted.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud şəkərdən imtina edir. `AddSugar` harada tətbiq olunub?', en: 'noxud gives up sugar. where has `AddSugar` been applied?' },
  choices: [
    {
      label: { az: 'heç yerdə', en: 'nowhere' },
      mood: 'happy',
      says: { az: 'kağızı yedim. heç kim görmədi!', en: 'i ate the paper. nobody saw a thing!' },
      example: terminal('dotnet ef migrations remove'),
      meaning: {
        az: 'terminal nə etdiyini deyir: “Removing migration”, sonra “Reverting the model snapshot”. `Sugar` property-si class-da qalır, onu özün sil.',
        en: 'the terminal says what it does: “Removing migration”, then “Reverting the model snapshot”. the property `Sugar` is still in the class, delete it yourself.',
      },
      Picture: FileThrownAway,
    },
    {
      label: { az: 'öz database-imdə', en: 'in my own database' },
      mood: 'calm',
      says: { az: 'əvvəl bir addım geri. sonra yeyirəm.', en: 'one step back first. then i eat it.' },
      example: terminal('dotnet ef database update Start\ndotnet ef migrations remove'),
      meaning: {
        az: '`database update` sətri `AddSugar`-ın `Down`-ını işlədir və sütunu silir. onu yazmasan, `remove` imtina edir: “has already been applied to the database”.',
        en: 'the `database update` line runs the `Down` of `AddSugar` and drops the column. without it `remove` refuses: “has already been applied to the database”.',
      },
      Picture: OneStepBack,
    },
    {
      label: { az: 'geri, sonra yenə irəli', en: 'back, then forward again' },
      mood: 'crying',
      says: { az: 'qayıtdım! bəs mənim üç qaşıq şəkərim?!', en: 'i’m back! but where are my three spoons?!' },
      example: withMigrations('db.Database.Migrate();\nvar tea = new Drink { Name = "tea", Sugar = 3 };\ndb.Drinks.Add(tea);\ndb.SaveChanges();\n\ndb.Database.Migrate("Start");\ndb.Database.Migrate();\n\ndb.ChangeTracker.Clear();\nConsole.WriteLine(db.Drinks.First().Sugar);\n', '0'),
      meaning: {
        az: '`Down` sütunu içindəki 3 ilə birlikdə sildi. `Up` təzə, boş sütun qoydu və `defaultValue` 0 yazdı. çayın özü isə qaldı. geri qayıtmaq ehtiyat nüsxə (backup) deyil.',
        en: '`Down` dropped the column together with the 3 in it. `Up` made a new column, and `defaultValue` filled it with 0. the tea itself is still there. going back does not replace a backup.',
      },
      Picture: SugarLost,
    },
    {
      label: { az: 'hamının database-ində', en: 'in everybody’s database' },
      mood: 'smug',
      says: { az: 'keçmişi yemirəm. təzə kağız yazıram.', en: 'i don’t eat the past. i write a new paper.' },
      example: terminal('# delete Sugar from the class Drink\ndotnet ef migrations add RemoveSugar\ndotnet ef database update'),
      meaning: {
        az: '`#` olan sətir əmr deyil, editor-da görülən işdir. geri yox, irəli gedirik: üçüncü migration sütunu silir. `AddSugar` tarixçədə qalır, hamı eyni yolu keçir.',
        en: 'the line with the `#` is not a command, you do that in your editor. we go forward and not back: a third migration drops the column. `AddSugar` stays in the history, and everybody walks the same steps.',
      },
      Picture: OneMoreStep,
    },
  ],
}

// ---- part 6: a repository with the first migration in it, and AddSugar just made ----

const start = '20261224182934_Start'
const sugar = '20261224182938_AddSugar'
const beforeCommit = `git init -b main
git config user.name lale
git config user.email lale@404.example
mkdir Migrations
echo "class Drink" > Drink.cs
echo "class TeaHouse" > TeaHouse.cs
echo "one" > Migrations/TeaHouseModelSnapshot.cs
touch Migrations/${start}.cs Migrations/${start}.Designer.cs
git add .
git commit -m "add the first migration"
echo "with sugar" >> Drink.cs
echo "two" > Migrations/TeaHouseModelSnapshot.cs
touch Migrations/${sugar}.cs Migrations/${sugar}.Designer.cs
echo "data" > tea.db`
const staged = (code: string, prints: string): Example => ({ language: 'bash', setup: beforeCommit, code: `${code}\ngit diff --staged --name-only`, prints })
const newFiles = `Migrations/${sugar}.Designer.cs\nMigrations/${sugar}.cs\nMigrations/TeaHouseModelSnapshot.cs`

const intoGit: Part = {
  title: { az: 'Git-ə nə düşür?', en: 'what goes into Git?' },
  paragraphs: [
    {
      az: 'migration koddur, ona görə Git-ə düşür: dəyişən class, `Migrations` qovluğundakı bütün təzə fayllar və snapshot bir commit-də. dostun kodu alır, `dotnet ef database update` yazır və onun database-i də səninki kimi olur.',
      en: 'a migration is code, so it goes into Git: the changed class, all the new files in the folder `Migrations` and the snapshot, in one commit. your friend gets the code, types `dotnet ef database update`, and their database looks like yours.',
    },
    {
      az: 'database-in özü (`tea.db`) Git-ə düşmür. hərənin öz database-i olur, Git isə onu düzəldən addımları saxlayır. adını `.gitignore`-a yaz.',
      en: 'the database itself (`tea.db`) stays out of Git. everybody has their own database, and Git keeps the steps that build it. write its name into `.gitignore`.',
    },
    {
      az: 'iki nəfər ayrı branch-lərdə eyni vaxtda migration yaratsa, hərəsinin snapshot-ında o birinin dəyişikliyi olmur. ona görə danışın: əvvəl biri birləşdirsin, sonra o biri öz migration-ını yaratsın. ikisi də artıq yaranıbsa: birləşdirməzdən əvvəl öz migration-ını sil (class-dakı dəyişiklik qalsın), dostunun kodunu götür, sonra onu yenidən yarat.',
      en: 'if two people make a migration at the same time on two branches, neither snapshot has the change of the other one. so talk to each other: one of you merges first, and then the other one makes their migration. if both already exist: before you merge, remove your own migration (keep the change in the class), take your friend’s code, and then make yours again.',
    },
  ],
  who: 'lale',
  tryIt: { az: '`AddSugar` hazırdır. lalə commit-ə nə seçir?', en: '`AddSugar` is ready. what does lalə pick for the commit?' },
  choices: [
    {
      label: { az: 'kod və migration', en: 'code and migration' },
      mood: 'happy',
      says: { az: 'plan da, addımlar da. ev evdə qalsın!', en: 'the plan and the steps. the house stays home!' },
      example: staged('# add "tea.db" to .gitignore\ngit add .', `.gitignore\nDrink.cs\n${newFiles}`),
      meaning: {
        az: '`git diff --staged --name-only` növbəti commit-ə düşən faylların yalnız adını göstərir. `tea.db` bu siyahıda yoxdur, `Start` isə əvvəlki commit-dədir.',
        en: '`git diff --staged --name-only` shows only the names of the files that go into the next commit. `tea.db` is not on the list, and `Start` is in an older commit.',
      },
      Picture: FilesTogether,
    },
    {
      label: { az: '`.gitignore`-suz', en: 'without `.gitignore`' },
      mood: 'shocked',
      says: { az: 'evi də götürmüşəm?! qonaqlarla birlikdə?!', en: 'did i pack the whole house?! with the guests?!' },
      example: staged('git add .', `Drink.cs\n${newFiles}\ntea.db`),
      meaning: {
        az: '`tea.db` də siyahıdadır. içindəki məlumat, məsələn qonaqların telefonları, tarixçədə qalar, hərənin database-i də o birininkinin üstünə yazılar.',
        en: '`tea.db` is on the list too. the data in it, like the phone numbers of guests, would stay in the history, and people would keep overwriting each other’s database.',
      },
      Picture: DatabaseToo,
    },
    {
      label: { az: 'yalnız `Drink.cs`', en: 'only `Drink.cs`' },
      mood: 'crying',
      says: { az: 'planı göndərdim, addımları unutdum…', en: 'i sent the plan and forgot the steps…' },
      example: staged('git add Drink.cs', 'Drink.cs'),
      meaning: {
        az: 'dostunda class-da `Sugar` var, migration isə yoxdur. `database update` yazanda bayaqkı xətanı alacaq: “has pending changes”. migration-ın fayllarını class ilə bir yerdə göndər.',
        en: 'your friend gets a class with `Sugar` but no migration. with `database update` they get the error from part 4: “has pending changes”. send the files of the migration together with the class.',
      },
      Picture: OnlyTheClassSent,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'new-property', idea: 'why',
    question: {
      az: '`Cakes` cədvəli var və doludur. `Cake` class-ına `Weight` property-si yazdın, başqa heç nə etmədin. `db.Cakes.ToList()` nə edər?',
      en: 'the table `Cakes` exists and has rows. you added a property `Weight` to the class `Cake` and did nothing else. what will `db.Cakes.ToList()` do?',
    },
    options: [
      { az: 'xəta verər: cədvəldə `Weight` sütunu yoxdur', en: 'fail: the table has no column `Weight`' },
      { az: 'cədvələ `Weight` sütununu özü əlavə edər', en: 'add the column `Weight` to the table by itself' },
      { az: 'tortları verər, `Weight` hamısında 0 olar', en: 'return the cakes, each one with a `Weight` of 0' },
      { az: 'cədvəli silib təzə sütunla yenidən yaradar', en: 'delete the table and make it again with the column' },
    ],
    explanation: {
      az: 'EF SQL-i class-a görə yazır və `Weight`-i də istəyir. cədvəl isə yalnız migration (və ya əllə yazılmış SQL) ilə dəyişir.',
      en: 'EF writes the SQL from the class, so it asks for `Weight` too. the table only changes with a migration (or with SQL that you write by hand).',
    },
  },
  {
    kind: 'choice', id: 'after-add', idea: 'create',
    question: {
      az: '`Drink`-ə yeni property yazıb `dotnet ef migrations add AddOrigin` işlətdin. indi nə dəyişib?',
      en: 'you gave `Drink` a new property and ran `dotnet ef migrations add AddOrigin`. what has changed now?',
    },
    options: [
      { az: '`Migrations` qovluğu: təzə fayllar və snapshot', en: 'the folder `Migrations`: new files and the snapshot' },
      { az: 'database: cədvəldə təzə sütun var', en: 'the database: the table has a new column' },
      { az: 'həm qovluq, həm də database', en: 'both the folder and the database' },
      { az: 'yalnız `__EFMigrationsHistory` cədvəli', en: 'only the table `__EFMigrationsHistory`' },
    ],
    explanation: {
      az: '`add` addımı yazır, amma işlətmir. database-i `dotnet ef database update` dəyişir.',
      en: '`add` writes the step but does not run it. the database changes with `dotnet ef database update`.',
    },
  },
  {
    kind: 'choice', id: 'guessed-rename', idea: 'read',
    question: {
      az: '`Guest`-dən `Phone`-u sildin, `City`-ni əlavə etdin. ikisi də `string`-dir. migration-da bu sətirlər çıxdı. belə tətbiq etsən, nə olar?',
      en: 'you deleted `Phone` from `Guest` and added `City`. both are a `string`. the migration has these lines. what happens if you apply it like this?',
    },
    example: piece('migrationBuilder.RenameColumn(\n    name: "Phone",\n    table: "Guests",\n    newName: "City");'),
    options: [
      { az: 'telefon nömrələri `City` sütununda qalar', en: 'the phone numbers end up in the column `City`' },
      { az: 'telefonlar silinər, `City` boş olar', en: 'the phone numbers are deleted and `City` is empty' },
      { az: 'cədvəldə həm `Phone`, həm də `City` olar', en: 'the table has both a `Phone` and a `City`' },
      { az: 'EF xəta verər, çünki mənalar fərqlidir', en: 'EF fails, because they mean different things' },
    ],
    explanation: {
      az: '`RenameColumn` yalnız sütunun adını dəyişir, içindəkilər qalır. EF eyni tipə baxıb təxmin edib. burada `DropColumn` və `AddColumn` lazımdır.',
      en: '`RenameColumn` only changes the name of the column, everything inside it stays. EF saw the same type and guessed. what you need here is a `DropColumn` and an `AddColumn`.',
    },
  },
  {
    kind: 'choice', id: 'down-of-up', idea: 'read',
    question: { az: '`Up`-da yalnız bu var. `Down`-da nə olmalıdır?', en: 'this is all there is in `Up`. what should be in `Down`?' },
    example: piece('migrationBuilder.DropColumn(\n    name: "Notes",\n    table: "Orders");'),
    options: [
      { az: '`Orders`-ə `Notes` sütununu əlavə etmək', en: 'adding the column `Notes` to `Orders`' },
      { az: '`Orders`-dən `Notes` sütununu silmək', en: 'dropping the column `Notes` from `Orders`' },
      { az: '`Orders` cədvəlini bütövlükdə silmək', en: 'dropping the whole table `Orders`' },
      { az: 'silinmiş qeydlərin mətnini geri yazmaq', en: 'writing back the text of the deleted notes' },
    ],
    explanation: {
      az: '`Down` əks işi görür: sütunu qaytarır. qeydlərin mətni isə silinib, onu `Down` bilmir.',
      en: '`Down` does the opposite of `Up`: it brings the column back. but the text of the notes is gone, and `Down` does not know it.',
    },
  },
  {
    kind: 'output', id: 'one-waiting', idea: 'apply',
    example: withMigrations('// the project has two migrations:\n// Start, and after it AddSugar\ndb.Database.Migrate("Start");\n\nvar waiting = db.Database\n    .GetPendingMigrations();\nConsole.WriteLine(waiting.Count());\n', '1'),
    explanation: {
      az: '`Migrate("Start")` yalnız adı yazılan migration-a qədər gedir. tarixçədə yalnız o var, `AddSugar` isə gözləyir.',
      en: '`Migrate("Start")` stops at `Start`. only that one is in the history, and `AddSugar` is still waiting.',
    },
  },
  {
    kind: 'output', id: 'rows-after-down', idea: 'back',
    example: withMigrations('// Start makes the table Drinks,\n// AddSugar adds the column Sugar\ndb.Database.Migrate();\ndb.Drinks.Add(new Drink { Name = "cocoa" });\ndb.Drinks.Add(new Drink { Name = "mocha" });\ndb.SaveChanges();\n\ndb.Database.Migrate("Start");\nConsole.WriteLine(db.Drinks.Count());\n', '2'),
    explanation: {
      az: '`AddSugar`-ın `Down`-ı yalnız `Sugar` sütununu silir. cədvəl `Start`-dandır, iki içməli də oradadır.',
      en: 'the `Down` of `AddSugar` only drops the column `Sugar`. the table is from `Start`, and the two drinks are still in it.',
    },
  },
  {
    kind: 'choice', id: 'shared-mistake', idea: 'back',
    question: {
      az: '`AddTable` migration-ı dünən serverdə tətbiq olunub. bu gün onda səhv tapdın. nə edirsən?',
      en: 'the migration `AddTable` was applied on the server yesterday. today you find a mistake in it. what do you do?',
    },
    options: [
      { az: 'səhvi düzəldən təzə migration yaradıram', en: 'i make a new migration that corrects it' },
      { az: '`AddTable` faylında səhvi düzəldirəm', en: 'i correct the mistake in the file of `AddTable`' },
      { az: '`AddTable`-ı `migrations remove` ilə silirəm', en: 'i delete `AddTable` with `migrations remove`' },
      { az: 'tarixçə cədvəlindən onun sətrini silirəm', en: 'i delete its row from the history table' },
    ],
    explanation: {
      az: 'serverin tarixçəsində `AddTable` var, ona görə dəyişdirilmiş fayl orada bir də işləməz. təzə addım isə hər yerdə eyni cür işləyər.',
      en: '`AddTable` is in the history of the server, so the changed file would not run there again. a new step runs the same way everywhere.',
    },
  },
  {
    kind: 'choice', id: 'commit-what', idea: 'git',
    question: { az: '`AddPhone` migration-ı hazırdır. onunla bir commit-ə nə düşməməlidir?', en: 'the migration `AddPhone` is ready. what should not go into the commit with it?' },
    options: [
      { az: '`tea.db`, yəni database faylı', en: '`tea.db`, the database file' },
      { az: '`Guest.cs`, yəni dəyişən class', en: '`Guest.cs`, the class that changed' },
      { az: '`TeaHouseModelSnapshot.cs`', en: '`TeaHouseModelSnapshot.cs`' },
      { az: '`…_AddPhone.Designer.cs`', en: '`…_AddPhone.Designer.cs`' },
    ],
    explanation: {
      az: 'class, migration-ın iki faylı və snapshot bir yerdə gedir. database isə hərənin özündə olur, onu addımlar qurur.',
      en: 'the class, both files of the migration and the snapshot go together. the database is different for everybody, and the steps build it.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-what', idea: 'why',
    question: { az: 'de görüm, migration nədir?', en: 'tell me, what is a migration?' },
    options: [
      { az: 'database-in quruluşunu bir addım dəyişən kod', en: 'code that changes the database structure by one step' },
      { az: 'database-dəki məlumatın ehtiyat nüsxəsi', en: 'a backup of the data in the database' },
      { az: 'məlumatı bir serverdən o birinə köçürmək', en: 'moving the data from one server to another' },
      { az: 'LINQ sorğusunu SQL-ə çevirən class', en: 'a class that turns a LINQ query into SQL' },
    ],
    explanation: {
      az: 'hər dəyişiklik ayrıca fayldır, fayllar sıra ilə işləyir, ona görə hər database eyni hala gəlir.',
      en: 'every change is a file of its own and the files run in order, so every database ends up the same.',
    },
  },
  {
    kind: 'choice', id: 'k-ensure', idea: 'why',
    question: { az: '`EnsureCreated()` ilə `Migrate()` arasında fərq nədir?', en: 'what is the difference between `EnsureCreated()` and `Migrate()`?' },
    options: [
      { az: '`EnsureCreated()` mövcud cədvəli dəyişmir, `Migrate()` dəyişə bilir', en: '`EnsureCreated()` can’t change an existing table, `Migrate()` can' },
      { az: '`EnsureCreated()` faylla, `Migrate()` yalnız serverlə işləyir', en: '`EnsureCreated()` works with a file, `Migrate()` only with a server' },
      { az: '`EnsureCreated()` cədvəli dəyişir, `Migrate()` onu yalnız yaradır', en: '`EnsureCreated()` changes a table, `Migrate()` only creates it' },
      { az: 'fərq yoxdur, `Migrate()` onun təzə adıdır', en: 'there is none, `Migrate()` is only its new name' },
    ],
    explanation: {
      az: '`EnsureCreated()` cədvəl varsa, heç nə etmir və tarixçə yazmır. `Migrate()` isə gözləyən addımları işlədir.',
      en: 'when there are tables, `EnsureCreated()` does nothing, and it writes no history. `Migrate()` runs the steps that are waiting.',
    },
  },
  {
    kind: 'choice', id: 'k-snapshot', idea: 'create',
    question: { az: 'snapshot faylı nəyə lazımdır?', en: 'what is the snapshot file for?' },
    options: [
      { az: 'növbəti migration üçün fərqi tapmağa', en: 'finding the difference for the next migration' },
      { az: 'cədvəldəki sətirləri geri qaytarmağa', en: 'bringing back the rows of a table' },
      { az: 'hansı migration-ların işlədiyini bilməyə', en: 'knowing which migrations have already run' },
      { az: 'serverdə SQL-i daha tez işlətməyə', en: 'running the SQL faster on the server' },
    ],
    explanation: {
      az: 'snapshot class-ların axırıncı migration-dakı halıdır. nəyin işlədiyi isə database-dəki `__EFMigrationsHistory` cədvəlindədir.',
      en: 'the snapshot is what the classes looked like at the last migration. what has run is in the table `__EFMigrationsHistory` in the database.',
    },
  },
  {
    kind: 'choice', id: 'k-script', idea: 'apply',
    question: { az: 'əsl server üçün niyə əvvəl `migrations script` ilə SQL çıxarılır?', en: 'for the real server, why do people get the SQL with `migrations script` first?' },
    options: [
      { az: 'işləməzdən əvvəl insan onu oxuya bilsin', en: 'so that a person can read it before it runs' },
      { az: 'çünki serverdə migration heç işləmir', en: 'because migrations never work on a server' },
      { az: 'çünki script silinən məlumatı qaytarır', en: 'because a script brings deleted data back' },
      { az: 'migration fayllarını Git-ə salmamaq üçün', en: 'to keep the migration files out of Git' },
    ],
    explanation: {
      az: 'serverdə əsl məlumat var. səhv `DropColumn`-u oxuyanda tutmaq, işləyəndən sonra tutmaqdan yaxşıdır.',
      en: 'there is real data on the server. it is better to catch a wrong `DropColumn` while reading than after it has run.',
    },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'migration database-in quruluşunu bir addım dəyişən C# faylıdır. class dəyişir, `migrations add` addımı yazır, `database update` onu tətbiq edir. məlumat qalır, amma sütun və ya cədvəl silən addım onun içindəkini də silir. addımlar Git-ə düşür və hamıda eyni olur.',
    en: 'a migration is a C# file that changes the structure of the database by one step. the class changes, `migrations add` writes the step, and `database update` applies it. the data stays, unless a step drops a column or a table. the steps go into Git, and they are the same for everybody.',
  },
  opening: {
    cast: { left: 'xezri', behind: 'samo', right: 'kamran' },
    Props: DoorOnThePlanProps,
    shots: [
      { seconds: 2, speaker: 'xezri', text: { az: 'planda özümə qırmızı qapı çəkdim!', en: 'i drew myself a red door on the plan!' }, moods: { xezri: 'happy', kamran: 'calm' } },
      { seconds: 1.8, speaker: 'xezri', text: { az: 'indi ondan çölə uçuram. vıııj!', en: 'now i fly out through it. whoosh!' }, moods: { xezri: 'smug', samo: 'shocked' } },
      { seconds: 1.6, speaker: 'samo', text: { az: 'bam. ora divardır.', en: 'bang. that is a wall.' }, moods: { xezri: 'crying', samo: 'sleepy', kamran: 'shocked' } },
      { seconds: 2, speaker: 'kamran', text: { az: 'plan dəyişib. evin isə xəbəri yoxdur.', en: 'the plan changed. nobody told the house.' }, moods: { kamran: 'smug', xezri: 'crying' } },
      { seconds: 2.2, speaker: 'samo', text: { az: 'əvvəl addımları yaz. sonra ev dəyişsin.', en: 'write down the steps. then change the house.' }, moods: { samo: 'calm', xezri: 'shocked', kamran: 'happy' } },
      { seconds: 1.6, speaker: 'xezri', text: { az: 'bəs geri qaytarmaq üçün də addım var?', en: 'and are there steps for going back?' }, moods: { xezri: 'loving', samo: 'shocked' } },
    ],
  },
  parts: [why, create, read, apply, back, intoGit],
  mistakes: [
    {
      title: { az: '`EnsureCreated()` ilə `Migrate()`-i qarışdırmaq', en: 'mixing `EnsureCreated()` and `Migrate()`' },
      wrong: withMigrations('db.Database.EnsureCreated();\ndb.Database.Migrate();\nConsole.WriteLine(db.Drinks.Count());\n', "Unhandled exception. Microsoft.Data.Sqlite.SqliteException (0x80004005): SQLite Error 1: 'table \"Drinks\" already exists'."),
      right: withMigrations('db.Database.Migrate();\nConsole.WriteLine(db.Drinks.Count());\n', '0'),
      why: {
        az: '`EnsureCreated()` cədvəli yaratdı, amma tarixçəyə heç nə yazmadı. `Migrate()` tarixçəni boş görüb `Start`-ı işlətdi, cədvəl isə artıq var idi. migration-a keçəndə `EnsureCreated()` sətrini də, onun yaratdığı sınaq database-ini də sil: onda tarixçə yoxdur və xəta təkrar olunar. içində lazımlı məlumat varsa, silmə, əvvəl bilən birindən soruş.',
        en: '`EnsureCreated()` made the table but wrote nothing into the history. `Migrate()` saw an empty history and ran `Start`, but the table was already there. when you move to migrations, delete the `EnsureCreated()` line and also the test database that it made: that one has no history, so you would get the same error again. if there is data in it that you need, don’t delete it, ask somebody who knows first.',
      },
    },
    {
      title: { az: 'tətbiq olunmuş migration-ı düzəltmək', en: 'editing a migration that has already run' },
      wrong: terminal('# write City into the old file ..._Start.cs\ndotnet ef database update'),
      right: terminal('# write City into the class Drink\ndotnet ef migrations add AddCity\ndotnet ef database update'),
      why: {
        az: '`Start` tarixçədədir, ona görə bir də işləmir. terminal “already up to date” deyir, `City` sütunu isə yoxdur. yeni dəyişiklik yeni migration deməkdir.',
        en: '`Start` is in the history, so it does not run again. the terminal says “already up to date”, and there is still no column `City`. a new change means a new migration.',
      },
    },
    {
      title: { az: 'migration faylını əllə silmək', en: 'deleting the migration file by hand' },
      wrong: terminal('rm Migrations/*_AddSugar*\ndotnet ef migrations add AddSugar'),
      right: terminal('dotnet ef migrations remove\ndotnet ef migrations add AddSugar'),
      why: {
        az: '`rm` faylları sildi, snapshot-da isə `Sugar` qaldı. EF fərq görmür və təzə migration boş çıxır. `migrations remove` hər ikisini geri qaytarır.',
        en: '`rm` deleted the files, but `Sugar` is still in the snapshot. EF sees no difference, and the new migration is empty. `migrations remove` takes care of both.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'class-ı dəyişmək cədvəli dəyişmir, bunun üçün migration lazımdır', en: 'changing the class does not change the table, that takes a migration' },
      { az: '`migrations add` addımı fayla yazır, `database update` onu database-də işlədir', en: '`migrations add` writes the step into a file, `database update` runs it on the database' },
      { az: '`Up` irəli, `Down` geri. işlətməzdən əvvəl oxu: `RenameColumn` səhv təxmin ola bilər', en: '`Up` goes forward, `Down` goes back. read before you run: a `RenameColumn` can be a wrong guess' },
      { az: 'nəyin işlədiyi database-dəki `__EFMigrationsHistory` cədvəlində yazılır', en: 'what has run is written in the table `__EFMigrationsHistory` in the database' },
      { az: 'heç yerdə tətbiq olunmayıbsa, `migrations remove`. hamıda varsa, təzə migration', en: 'not applied anywhere: `migrations remove`. already applied for everybody: a new migration' },
      { az: 'Git-ə class, migration faylları və snapshot düşür. database faylı düşmür', en: 'the class, the migration files and the snapshot go into Git. the database file does not' },
    ],
    example: terminal('dotnet ef migrations add AddSugar\ndotnet ef database update'),
  },
  game: {
    kind: 'order',
    task: {
      az: 'lalə içməliyə `Sugar` əlavə edir. SQL-i oxuyacaq, sonra öz database-ində sınayacaq, işləsə, dostları ilə paylaşacaq. addımları düz:',
      en: 'lalə adds `Sugar` to the drinks. first comes reading the SQL, then a try in lalə’s own database, and only if that works it is shared with friends. put the steps in order:',
    },
    lines: [
      '# add Sugar to the class Drink',
      'dotnet ef migrations add AddSugar',
      'dotnet ef migrations script Start AddSugar',
      'dotnet ef database update',
      'git add .',
      'git commit -m "add sugar to drinks"',
    ],
    explanation: {
      az: 'class dəyişməsə, migration boş çıxar. `script` heç nəyi işlətmir, ona görə `update`-dən əvvəl baxmaq rahatdır. Git-ə isə sınanmış addım düşür.',
      en: 'if the class has not changed, the migration is empty. `script` runs nothing, so it is good to look at it before the `update`. and Git gets a step that has been tried.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: migrations overview', url: 'https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/' },
    { title: 'Microsoft Learn: managing migrations', url: 'https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/managing' },
    { title: 'Microsoft Learn: applying migrations', url: 'https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/applying' },
    { title: 'Microsoft Learn: migrations in team environments', url: 'https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/teams' },
    { title: 'Microsoft Learn: the dotnet ef tool', url: 'https://learn.microsoft.com/en-us/ef/core/cli/dotnet' },
  ],
}
