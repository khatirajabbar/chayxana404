import type { Lesson, LocalizedText, Part, Question } from '../../types'
import { csharp, drinkClass, logMethods, program, programWithSql } from '../teaHouse'
import {
  AddedThenCalm, BackAgain, BothChanged, ByName, ChangedThenCalm, DeletedThenGone, EveryRow, FoundInTheBook, Inserted, Listening, NeverSaved,
  NobodyThere, NoSuchRow, NotSeen, OnePriceChanged, OnlyNoted, TakenAway, TwoAtOnce, TwoPricesProps,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const drinks = ['Drink Drinks']
// The page shows the steps. What happens before them, the entity and the context are folded.
const quiet = (steps: string, prints: string, folded = '') => csharp(program(folded + steps, drinkClass, drinks), prints, steps.trim())
const loud = (steps: string, prints: string, folded = '') => csharp(programWithSql(folded + steps, drinkClass, drinks), prints, steps.trim())

const newTea = 'var tea = new Drink { Name = "tea", Price = 2 };\n'
const newCocoa = 'var cocoa = new Drink\n    { Name = "cocoa", Price = 4 };\n'
const insert = 'INSERT INTO "Drinks" ("Name", "Price")\nVALUES (@p0, @p1)\nRETURNING "Id";\n'

const create: Part = {
  title: { az: 'create: `Add` qeyd edir, `SaveChanges` yazır', en: 'create: `Add` takes a note, `SaveChanges` writes' },
  paragraphs: [
    {
      az: 'məlumatla dörd iş görülür: yaratmaq, oxumaq, dəyişmək, silmək. ingiliscə create, read, update, delete, qısaca CRUD. EF ilə hamısı eyni yolla gedir: obyektlərlə işləyirsən, sonra `SaveChanges()` çağırırsan.',
      en: 'there are four jobs to do with data: create, read, update and delete, in short CRUD. with EF they all go the same way: you work with objects, and then you call `SaveChanges()`.',
    },
    {
      az: '`Add` database-ə toxunmur, obyekti yalnız context-in yaddaşına yazır. `SaveChanges()` yığılan dəyişiklikləri SQL kimi göndərir: ya hamısı yazılır, ya heç biri. qaytardığı ədəd toxunulan sətirlərin sayıdır. `Id`-ni də database verir, o vaxta qədər `Id` 0-dır. web proqramda eyni işi `await db.SaveChangesAsync()` görür.',
      en: '`Add` does not touch the database, it only puts the object into the memory of the context. `SaveChanges()` sends the collected changes as SQL: either all of them are saved, or none. the number it returns is the number of rows it touched. the `Id` comes from the database too, until then it is 0. in web apps, `await db.SaveChangesAsync()` does the same job.',
    },
    {
      az: 'göndərilən SQL-i görmək üçün bu dərsdə context-ə `LogTo` əlavə etmişik, `LogTo` düyməsi onu göstərir. misallarda SQL `db.ShowSql = true` yazandan sonra görünür.',
      en: 'to see the SQL that is sent, the context in this lesson has a `LogTo`, and the button `LogTo` shows it. in the examples you see the SQL after `db.ShowSql = true`.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud təzə çayı qeyd edir. sonra?', en: 'noxud takes a note of the new tea. and then?' },
  choices: [
    {
      label: { az: 'yalnız `Add`', en: 'only `Add`' },
      mood: 'smug',
      says: { az: 'dəftərdədir! database? o nədir ki?', en: 'it’s in my notebook! database? what database?' },
      example: quiet(newTea + 'db.Drinks.Add(tea);\n\nint count = db.Drinks.Count();\nConsole.WriteLine("rows: " + count);\nConsole.WriteLine("id: " + tea.Id);\n', 'rows: 0\nid: 0'),
      meaning: {
        az: '`Count()` database-dən soruşdu, orada isə hələ sətir yoxdur. nömrəni database verir, ona görə `Id` də 0-dır.',
        en: '`Count()` asked the database, and there is no row there yet. the number comes from the database, so the `Id` is still 0 too.',
      },
      Picture: OnlyNoted,
    },
    {
      label: same('`SaveChanges()`'),
      mood: 'happy',
      says: { az: 'qaçdım, yazdırdım, nömrəsini də gətirdim!', en: 'ran down, got it written, brought the number!' },
      example: loud('db.ShowSql = true;\n' + newTea + 'db.Drinks.Add(tea);\ndb.SaveChanges();\nConsole.WriteLine("id: " + tea.Id);\n', insert + 'id: 1'),
      meaning: {
        az: 'tanış `INSERT`-dir. `@p0` və `@p1` parametrlərdir: dəyərlər (`tea` və 2) SQL mətninin içində yox, ayrıca gedir. `RETURNING "Id"` təzə nömrəni qaytarır, EF də onu `tea.Id`-yə yazır.',
        en: 'an `INSERT` as you know it. `@p0` and `@p1` are parameters: the values (`tea` and 2) travel separately and not inside the SQL text. `RETURNING "Id"` gives back the new number, and EF puts it into `tea.Id`.',
      },
      Picture: Inserted,
    },
    {
      label: { az: 'iki `Add`, bir save', en: 'two `Add`s, one save' },
      mood: 'loving',
      says: { az: 'iki qeyd, bir gediş. ağıllıyam axı!', en: 'two notes, one trip. that’s how smart i am!' },
      example: loud('db.ShowSql = true;\n' + newTea + newCocoa + 'db.Drinks.Add(tea);\ndb.Drinks.Add(cocoa);\nint rows = db.SaveChanges();\nConsole.WriteLine("rows: " + rows);\n', insert + insert + 'rows: 2'),
      meaning: {
        az: 'hər `Add`-dan sonra `SaveChanges()` yazmaq lazım deyil. bir çağırış hamısını birlikdə yazır, 2 də toxunulan sətirlərin sayıdır.',
        en: 'you don’t need a `SaveChanges()` after every `Add`. one call writes them all together, and the 2 is the number of rows it touched.',
      },
      Picture: TwoAtOnce,
    },
    {
      label: same('`LogTo`'),
      mood: 'smug',
      says: { az: 'EF-in hər sözünü eşidirəm. casus keçiyəm!', en: 'i hear every word EF says. spy goat!' },
      example: csharp(programWithSql('db.ShowSql = true;\n' + newTea + 'db.Drinks.Add(tea);\ndb.SaveChanges();\n', drinkClass, drinks), insert.trim(), logMethods),
      meaning: {
        az: '`LogTo` EF-in hər əmrini bizim `Print` method-una verir, o da yalnız SQL-i göstərir. `Print` “bütün fayl”-dadır. öz proqramında `options.LogTo(Console.WriteLine);` bəsdir: SQL-i görürsən, yanında çoxlu başqa mesaj da gəlir.',
        en: '`LogTo` hands every command of EF to our method `Print`, which shows only the SQL. `Print` is in “the whole file”. in your own program `options.LogTo(Console.WriteLine);` is enough: you see the SQL, with a lot of other messages around it.',
      },
      Picture: Listening,
    },
  ],
}

// Two drinks are saved, and then the context forgets them, like at the start of a new program.
const seeded = newTea + newCocoa + 'db.Drinks.AddRange(tea, cocoa);\ndb.SaveChanges();\ndb.ChangeTracker.Clear();\n\n'
const columns = 'SELECT "d"."Id", "d"."Name", "d"."Price"\nFROM "Drinks" AS "d"\n'

const read: Part = {
  title: { az: 'read: siyahı, yoxsa bir sətir?', en: 'read: a list or one row?' },
  paragraphs: [
    {
      az: 'oxumaq üçün LINQ yazırsan. `ToList()` uyğun gələn bütün sətirləri, `First(...)` onların birincisini verir. primary key-i bilirsənsə, `Find(2)` ən qısa yoldur.',
      en: 'to read, you write LINQ. `ToList()` gives you all the rows that fit, `First(...)` the first of them. if you know the primary key, `Find(2)` is the shortest way.',
    },
    {
      az: 'tapılmayanda `First` exception verir, `FirstOrDefault` və `Find` isə `null` qaytarır. `null`-u işlətməzdən əvvəl yoxla.',
      en: 'when there is nothing, `First` throws an exception, while `FirstOrDefault` and `Find` return `null`. check for `null` before you use the result.',
    },
    {
      az: 'hər misaldan əvvəl iki içməli saxlanır: 2 manatlıq `tea` və 4 manatlıq `cocoa` (`AddRange` bir neçə obyekti birdən əlavə edir). bunu `ToList()` düyməsində görürsən, sonra bu sətirlər “bütün fayl”-dadır. `ChangeTracker.Clear()` isə context-in yaddaşını boşaldır, sanki proqram yenicə işə düşüb.',
      en: 'before each example we save two drinks: `tea` for 2 manat and `cocoa` for 4 (`AddRange` adds several objects at once). the `ToList()` button shows these lines, later they are in “the whole file”. `ChangeTracker.Clear()` empties the memory of the context, as if the program had just started.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran içməli axtarır:', en: 'kamran is looking for a drink:' },
  choices: [
    {
      label: same('`ToList()`'),
      mood: 'calm',
      says: { az: 'hamısı sıraya düzülsün. adlarınızı deyin.', en: 'everybody in a line. names, please.' },
      example: loud(seeded + 'db.ShowSql = true;\nvar all = db.Drinks.ToList();\nforeach (var d in all)\n{\n    Console.WriteLine(d.Id + " " + d.Name);\n}\n', columns + '1 tea\n2 cocoa'),
      meaning: {
        az: 'bir `SELECT`, iki sətir, iki `Drink` obyekti. minlərlə sətir olan cədvəldə belə hamısını gətirməzdən əvvəl `Where` ilə süz.',
        en: 'one `SELECT`, two rows, two `Drink` objects. in a table with thousands of rows, filter with `Where` before you fetch them all like this.',
      },
      Picture: EveryRow,
    },
    {
      label: same('`First(...)`'),
      mood: 'smug',
      says: { az: 'adı “tea”. birincini tutdum, dayandım.', en: 'name: “tea”. got the first one, case closed.' },
      example: loud('db.ShowSql = true;\nvar found = db.Drinks\n    .First(d => d.Name == "tea");\nConsole.WriteLine(found.Price);\n', columns + 'WHERE "d"."Name" = \'tea\'\nLIMIT 1\n2', seeded),
      meaning: {
        az: '`LIMIT 1` “bir sətir bəsdir” deməkdir. database birincini tapıb dayanır, qalanları göndərmir.',
        en: '`LIMIT 1` means “one row is enough”. the database finds the first one and stops, it does not send the rest.',
      },
      Picture: ByName,
    },
    {
      label: { az: '`Find(2)` iki dəfə', en: '`Find(2)` twice' },
      mood: 'shocked',
      says: { az: 'ikinci dəfə anbara düşmədi! haradan bildi?', en: 'no trip to the cellar this time! how did it know?' },
      example: loud('db.ShowSql = true;\nvar one = db.Drinks.Find(2);\nvar two = db.Drinks.Find(2);\nConsole.WriteLine(one == two);\n', columns + 'WHERE "d"."Id" = @p\nLIMIT 1\nTrue', seeded),
      meaning: {
        az: '`Find` iki dəfə çağırıldı, SQL isə bir dəfə getdi. `Find` əvvəl context-in yaddaşına baxır, obyekt oradadırsa, elə onu verir. `True` də onu göstərir ki, bu, eyni obyektdir.',
        en: 'we called `Find` twice, but the SQL was sent once. `Find` looks into the memory of the context first, and if the object is there, you get that one. the `True` says so too: it is the same object.',
      },
      Picture: FoundInTheBook,
    },
    {
      label: same('`Find(9)`'),
      mood: 'furious',
      says: { az: 'doqquz nömrə yoxdur?! yalan izdir!', en: 'there is no number nine?! a false trail!' },
      example: quiet('var lost = db.Drinks.Find(9);\nConsole.WriteLine(lost == null);\n', 'True', seeded),
      meaning: {
        az: 'xəta olmadı, `null` gəldi. yoxlamadan `lost.Name` yazsaydıq, `NullReferenceException` alardıq.',
        en: 'there was no error, just a `null`. if we had written `lost.Name` without checking, we would get a `NullReferenceException`.',
      },
      Picture: NobodyThere,
    },
  ],
}

const loadTea = 'var found = db.Drinks\n    .First(d => d.Name == "tea");\n'
const loadedLoud = (steps: string, prints: string) => loud(loadTea + 'db.ShowSql = true;\n' + steps, prints, seeded)

const update: Part = {
  title: { az: 'update: property-ni dəyiş, vəssalam', en: 'update: change the property, that’s all' },
  paragraphs: [
    {
      az: 'context-dən oxuduğun obyekti EF izləyir: ilk dəyərlərini yadda saxlayır. buna change tracking deyilir. ona görə ayrıca “dəyişdir” əmri yoxdur, property-yə təzə dəyər yazırsan.',
      en: 'EF keeps an eye on every object that you read from the context: it remembers the values it had at first. this is called change tracking. so there is no special “update” command, you just give the property a new value.',
    },
    {
      az: '`SaveChanges()` köhnə dəyərləri yenilərlə müqayisə edir və yalnız fərqli sütunlar üçün `UPDATE` göndərir. fərq yoxdursa, heç nə göndərmir.',
      en: '`SaveChanges()` compares the old values with the new ones, and sends an `UPDATE` only for the columns that differ. if there is no difference, it sends nothing.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə menyuda çayı dəyişir:', en: 'lalə changes the tea on the menu:' },
  choices: [
    {
      label: { az: 'yalnız qiymət', en: 'only the price' },
      mood: 'happy',
      says: { az: 'çay 3 manat oldu. hamıya elan edin!', en: 'tea is 3 manat now. tell everybody!' },
      example: loadedLoud('found.Price = 3;\ndb.SaveChanges();\n', 'UPDATE "Drinks" SET "Price" = @p0\nWHERE "Id" = @p1\nRETURNING 1;'),
      meaning: {
        az: '`Name` dəyişmədi, SQL-də də yoxdur. `WHERE "Id"`-ni EF özü yazır, ona görə bir sətir dəyişir. `RETURNING 1` SQLite-a aiddir: EF sətrin həqiqətən tapıldığını belə yoxlayır.',
        en: '`Name` did not change, so it is not in the SQL. EF writes the `WHERE "Id"` itself, so one row changes. `RETURNING 1` belongs to SQLite: this is how EF checks that the row was really found.',
      },
      Picture: OnePriceChanged,
    },
    {
      label: { az: 'ad və qiymət', en: 'the name and the price' },
      mood: 'smug',
      says: { az: 'təzə ad, təzə qiymət, köhnə çay.', en: 'new name, new price, same old tea.' },
      example: loadedLoud('found.Name = "hot tea";\nfound.Price = 3;\ndb.SaveChanges();\n', 'UPDATE "Drinks" SET "Name" = @p0, "Price" = @p1\nWHERE "Id" = @p2\nRETURNING 1;'),
      meaning: {
        az: 'iki dəyişiklik, bir `UPDATE`. EF obyektin bütün fərqlərini bir əmrə yığır.',
        en: 'two changes, one `UPDATE`. EF puts everything that changed in the object into one command.',
      },
      Picture: BothChanged,
    },
    {
      label: { az: 'dəyiş və geri qaytar', en: 'change it and change it back' },
      mood: 'shocked',
      says: { az: 'üç yazdım, peşman oldum. heç kim bilmədi!', en: 'i wrote three, i regretted it. nobody noticed!' },
      example: loadedLoud('found.Price = 3;\nfound.Price = 2;\nint rows = db.SaveChanges();\nConsole.WriteLine("rows: " + rows);\n', 'rows: 0'),
      meaning: {
        az: 'EF neçə dəfə yazdığını saymır, axırdakı dəyəri ilk dəyərlə tutuşdurur. 2 elə 2-dir, ona görə SQL yoxdur.',
        en: 'EF does not count how often you wrote, it compares the last value with the first one. 2 is still 2, so there is no SQL.',
      },
      Picture: BackAgain,
    },
  ],
}

const remove: Part = {
  title: { az: 'delete: `Remove` da `SaveChanges`-i gözləyir', en: 'delete: `Remove` waits for `SaveChanges` too' },
  paragraphs: [
    {
      az: 'silmək üçün əvvəl obyekti tapırsan, sonra `Remove`-a verirsən. sətir hələ yerindədir: `DELETE` yalnız `SaveChanges()` çağırılanda gedir.',
      en: 'to delete, you first find the object and then hand it to `Remove`. the row is still there: the `DELETE` is only sent when you call `SaveChanges()`.',
    },
    {
      az: '`Remove` hər sətri primary key ilə silir, ona görə SQL dərsindəki “`WHERE`-i unutdum, hamısı getdi” qəzası burada olmur. amma silinən sətir geri qayıtmır, əvvəlcə düz obyekti tapdığını yoxla.',
      en: '`Remove` deletes a row by its primary key, so the accident “i forgot the `WHERE` and everything is gone” does not happen here. but a deleted row does not come back, so check first that you have found the right object.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri menyudan nəsə aparmaq istəyir:', en: 'xəzri wants to take something off the menu:' },
  choices: [
    {
      label: { az: 'kakaonu sil', en: 'delete the cocoa' },
      mood: 'smug',
      says: { az: 'vuuu! kakao dənizə uçdu!', en: 'whoosh! the cocoa flew into the sea!' },
      example: loud('var found = db.Drinks\n    .First(d => d.Name == "cocoa");\ndb.ShowSql = true;\ndb.Drinks.Remove(found);\ndb.SaveChanges();\n', 'DELETE FROM "Drinks"\nWHERE "Id" = @p0\nRETURNING 1;', seeded),
      meaning: {
        az: 'bir obyekt, bir sətir. `Remove`-dan sonra `SaveChanges()` olmasaydı, kakao menyuda qalardı.',
        en: 'one object, one row. without the `SaveChanges()` after `Remove`, the cocoa would still be on the menu.',
      },
      Picture: TakenAway,
    },
    {
      label: { az: '`Add`, sonra `Remove`', en: '`Add`, then `Remove`' },
      mood: 'happy',
      says: { az: 'mürəbbəni yazılmamış oğurladım!', en: 'i stole the jam before it was written down!' },
      example: loud('db.ShowSql = true;\nvar jam = new Drink { Name = "jam", Price = 1 };\ndb.Drinks.Add(jam);\ndb.Drinks.Remove(jam);\nint rows = db.SaveChanges();\nConsole.WriteLine("rows: " + rows);\n', 'rows: 0'),
      meaning: {
        az: '`jam` database-ə heç vaxt düşməmişdi. EF onun qeydini yaddaşdan sildi, nə `INSERT` getdi, nə də `DELETE`.',
        en: 'the `jam` had never reached the database. EF dropped the note from its memory, so there was no `INSERT` and no `DELETE`.',
      },
      Picture: NeverSaved,
    },
    {
      label: { az: 'olmayan sətri sil', en: 'delete a row that isn’t there' },
      mood: 'shocked',
      says: { az: 'boş havanı oğurladım?!', en: 'did i just steal thin air?!' },
      example: quiet('db.Drinks.Remove(new Drink { Id = 9 });\ndb.SaveChanges();\n', 'Unhandled exception. Microsoft.EntityFrameworkCore.DbUpdateConcurrencyException: The database operation was expected to affect 1 row(s), but actually affected 0 row(s); data may have been modified or deleted since entities were loaded. See https://go.microsoft.com/fwlink/?LinkId=527962 for information on understanding and handling optimistic concurrency exceptions.', seeded),
      meaning: {
        az: 'EF “bir sətir silinməlidir” gözləyirdi, 0 oldu. bu xəta çox vaxt o deməkdir ki, sən oxuyandan sonra həmin sətri başqası silib və ya dəyişib. SQL-in özü isə 0 sətir siləndə xəta vermirdi.',
        en: 'EF expected to delete one row, and it was 0. this error mostly means that somebody else has deleted or changed the row since you read it. plain SQL would not complain about deleting 0 rows.',
      },
      Picture: NoSuchRow,
    },
  ],
}

const show = '\nConsole.WriteLine(db.Entry(tea).State);\n'

const states: Part = {
  title: { az: 'EF hər obyektin vəziyyətini bilir', en: 'EF knows the state of every object' },
  paragraphs: [
    {
      az: 'context izlədiyi hər obyektə bir vəziyyət (state) verir. `SaveChanges()` SQL-i məhz buna baxıb seçir: `Added` üçün `INSERT`, `Modified` üçün `UPDATE`, `Deleted` üçün `DELETE`.',
      en: 'the context gives every object that it tracks a state. this is what `SaveChanges()` looks at to choose the SQL: `INSERT` for `Added`, `UPDATE` for `Modified`, `DELETE` for `Deleted`.',
    },
    {
      az: '`Unchanged` “oxunub, dəyişməyib”, `Detached` isə “bu obyekti tanımıram” deməkdir. `db.Entry(tea).State` vəziyyəti göstərir. “niyə yazılmadı?” sualına cavab çox vaxt buradadır.',
      en: '`Unchanged` means “read, but not changed”, and `Detached` means “i don’t know this object”. `db.Entry(tea).State` shows you the state. the answer to “why was it not saved?” is often right there.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma çayın etiketini oxuyur:', en: 'dolma reads the tag on the tea:' },
  choices: [
    {
      label: { az: 'yalnız `new`', en: 'only `new`' },
      mood: 'sleepy',
      says: { az: 'kimdir?', en: 'who?' },
      example: quiet(newTea + show.trimStart(), 'Detached'),
      meaning: {
        az: 'obyekt var, amma context-in ondan xəbəri yoxdur. `SaveChanges()` onu görməyəcək.',
        en: 'the object exists, but the context has not heard of it. `SaveChanges()` will not see it.',
      },
      Picture: NotSeen,
    },
    {
      label: same('`Add`'),
      mood: 'happy',
      says: { az: 'təzə!', en: 'new!' },
      example: quiet(newTea + 'db.Drinks.Add(tea);' + show + 'db.SaveChanges();' + show, 'Added\nUnchanged'),
      meaning: {
        az: '`Added` “yazılacaq” deməkdir. yazılandan sonra obyekt database ilə eynidir, ona görə `Unchanged` olur.',
        en: '`Added` means “will be written”. once it is written, the object is the same as the row, so it becomes `Unchanged`.',
      },
      Picture: AddedThenCalm,
    },
    {
      label: { az: 'qiyməti dəyiş', en: 'change the price' },
      mood: 'calm',
      says: { az: 'dəyişib.', en: 'changed.' },
      example: quiet(newTea + 'db.Drinks.Add(tea);\ndb.SaveChanges();\n\ntea.Price = 3;' + show + 'db.SaveChanges();' + show, 'Modified\nUnchanged'),
      meaning: {
        az: 'EF-ə heç nə demədik, yalnız property-yə yazdıq. fərqi özü tapdı.',
        en: 'we told EF nothing, we only wrote to the property. it found the difference by itself.',
      },
      Picture: ChangedThenCalm,
    },
    {
      label: same('`Remove`'),
      mood: 'crying',
      says: { az: 'əlvida.', en: 'goodbye.' },
      example: quiet(newTea + 'db.Drinks.Add(tea);\ndb.SaveChanges();\n\ndb.Drinks.Remove(tea);' + show + 'db.SaveChanges();' + show + 'Console.WriteLine(tea.Name);\n', 'Deleted\nDetached\ntea'),
      meaning: {
        az: 'sətir silindi, context obyekti unutdu. C#-dakı obyektin özü isə hələ yaddaşdadır, adını da deyir.',
        en: 'the row is deleted, and the context has forgotten the object. but the C# object itself is still in memory, and it still knows its name.',
      },
      Picture: DeletedThenGone,
    },
  ],
}

const guestClass = '\nclass Guest\n{\n    public int Id { get; set; }\n    public string Name { get; set; } = "";\n    public int Visits { get; set; }\n}\n'
const guests = (steps: string, prints: string) => csharp(program(steps, guestClass, ['Guest Guests']), prints, steps.trim())

const quiz: Question[] = [
  {
    kind: 'output', id: 'who-is-saved', idea: 'save',
    example: guests('var a = new Guest { Name = "samo" };\nvar b = new Guest { Name = "noxud" };\ndb.Guests.Add(a);\ndb.SaveChanges();\ndb.Guests.Add(b);\nConsole.WriteLine(db.Guests.Count());\n', '1'),
    explanation: {
      az: '`SaveChanges()`-dən sonra əlavə olunan `noxud`-dur, o hələ yalnız context-in yaddaşındadır. `Count()` database-dəki sətirləri sayır.',
      en: '`noxud` was added after the `SaveChanges()`, so for now that row is only in the memory of the context. `Count()` counts the rows in the database.',
    },
  },
  {
    kind: 'choice', id: 'visits-sql', idea: 'tracking',
    question: { az: 'axırıncı sətir hansı SQL-i göndərir?', en: 'which SQL does the last line send?' },
    example: { language: 'csharp', code: 'var guest = db.Guests\n    .First(g => g.Name == "kamran");\nguest.Visits = guest.Visits + 1;\ndb.SaveChanges();' },
    options: [
      same('`UPDATE "Guests" SET "Visits" = …`'),
      same('`UPDATE "Guests" SET "Name" = …, "Visits" = …`'),
      same('`INSERT INTO "Guests" ("Name", "Visits") …`'),
      same('`SELECT "g"."Id", "g"."Name", "g"."Visits" …`'),
    ],
    explanation: {
      az: 'EF yalnız dəyişən sütunu yazır, `Name` isə köhnə qalıb. `SELECT` də var, amma onu `First` göndərir.',
      en: 'EF only writes the column that changed, and `Name` is still the old one. there is a `SELECT` too, but it was sent by `First`.',
    },
  },
  {
    kind: 'choice', id: 'id-before', idea: 'save',
    question: { az: '`Add(guest)` yazdın, `SaveChanges()` hələ yox. `guest.Id` nəyə bərabərdir?', en: 'you wrote `Add(guest)`, but no `SaveChanges()` yet. what is `guest.Id`?' },
    options: [
      { az: '0, nömrəni yazılanda database verəcək', en: '0, the database gives the number when it is saved' },
      { az: '1, nömrəni `Add` dərhal özü verir', en: '1, `Add` gives the number right away' },
      { az: '`null`, nömrə hələ təyin olunmayıb', en: '`null`, because the number is not set yet' },
      { az: 'xəta, `Id`-ni özün yazmalı idin', en: 'an error, you had to type the `Id` yourself' },
    ],
    explanation: {
      az: '`int` boş qala bilmir, hazır dəyəri 0-dır. `SaveChanges()`-dən sonra EF database-in verdiyi nömrəni ora yazır.',
      en: 'an `int` can’t be empty, its default value is 0. after `SaveChanges()`, EF puts the number from the database there.',
    },
  },
  {
    kind: 'choice', id: 'find-missing', idea: 'read',
    question: { az: 'cədvəldə `Id`-si 40 olan qonaq yoxdur. hansı sətir xətasız işləyir və `null` verir?', en: 'there is no guest with the `Id` 40. which line works without an error and gives `null`?' },
    options: [
      same('`db.Guests.Find(40)`'),
      same('`db.Guests.First(g => g.Id == 40)`'),
      same('`db.Guests.Remove(40)`'),
      same('`db.Guests.Add(40)`'),
    ],
    explanation: {
      az: '`First` tapmayanda exception verir. `Add` və `Remove` nömrə yox, `Guest` obyekti istəyir.',
      en: '`First` throws an exception when it finds nothing. `Add` and `Remove` want a `Guest` object and not a number.',
    },
  },
  {
    kind: 'output', id: 'two-states', idea: 'tracking',
    example: guests('var g = new Guest { Name = "dolma" };\ndb.Guests.Add(g);\ndb.SaveChanges();\nConsole.WriteLine(db.Entry(g).State);\ng.Visits = g.Visits + 1;\nConsole.WriteLine(db.Entry(g).State);\n', 'Unchanged\nModified'),
    explanation: {
      az: 'saxlanandan sonra obyekt sətirlə eynidir: `Unchanged`. `Visits` 0-dan 1-ə keçən kimi `Modified` olur, `UPDATE` isə hələ getməyib.',
      en: 'after saving, the object is the same as the row: `Unchanged`. when `Visits` goes from 0 to 1 it becomes `Modified`, but no `UPDATE` has been sent yet.',
    },
  },
  {
    kind: 'choice', id: 'same-name-again', idea: 'tracking',
    question: { az: 'EF-in izlədiyi qonağın adı `"lale"`-dir. `guest.Name = "lale";` və `SaveChanges()` yazdın. nə göndərilir?', en: 'EF tracks a guest called `"lale"`. you write `guest.Name = "lale";` and `SaveChanges()`. what is sent?' },
    options: [
      { az: 'heç nə, dəyər dəyişməyib', en: 'nothing, the value has not changed' },
      { az: 'yalnız `Name` üçün `UPDATE`', en: 'an `UPDATE`, only for `Name`' },
      { az: 'bütün sütunlar üçün `UPDATE`', en: 'an `UPDATE` for all the columns' },
      { az: '`DELETE`, sonra təzə `INSERT`', en: 'a `DELETE` and then a new `INSERT`' },
    ],
    explanation: {
      az: 'EF property-yə yazıb-yazmadığına yox, köhnə və yeni dəyərin fərqinə baxır.',
      en: 'EF does not care whether you wrote to the property, it looks for a difference between the old value and the new one.',
    },
  },
  {
    kind: 'choice', id: 'remove-only', idea: 'save',
    question: { az: 'proqram `db.Guests.Remove(guest);` sətri ilə bitir. qonağın sətri necə olur?', en: 'the program ends with the line `db.Guests.Remove(guest);`. what happens to the row of this guest?' },
    options: [
      { az: 'cədvəldə qalır, `DELETE` getməyib', en: 'it stays in the table, no `DELETE` was sent' },
      { az: 'dərhal silinir, `Remove` bunun üçündür', en: 'it is deleted at once, that is what `Remove` does' },
      { az: '`using` context-i bağlayanda silinir', en: 'it is deleted when `using` closes the context' },
      { az: 'qalır, amma bütün sütunları `NULL` olur', en: 'it stays, but all of its columns become `NULL`' },
    ],
    explanation: {
      az: 'bağlanan context yığdığı dəyişiklikləri özü yazmır. onları yalnız `SaveChanges()` göndərir.',
      en: 'a context that closes does not write its collected changes by itself. only `SaveChanges()` sends them.',
    },
  },
  {
    kind: 'choice', id: 'one-of-three', idea: 'save',
    question: { az: 'bir `SaveChanges()` üç qonaq yazır, birini database qəbul etmir. neçə qonaq yazılır?', en: 'one `SaveChanges()` writes three guests, and the database refuses one of them. how many are saved?' },
    options: [
      { az: 'heç biri: ya üçü də, ya heç biri', en: 'none: it is all three or nothing' },
      { az: 'ikisi, pis olan isə atılır', en: 'two, and the bad one is left out' },
      { az: 'pis olana qədər yazılanlar', en: 'the ones that came before the bad one' },
      { az: 'üçü də, xəta yalnız xəbərdarlıqdır', en: 'all three, the error is only a warning' },
    ],
    explanation: {
      az: 'bir `SaveChanges()` ya hamısını yazır, ya heç birini. yarımçıq yazılmış məlumat qalmır.',
      en: 'one `SaveChanges()` writes everything or nothing. no half-saved data is left behind.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-tracking', idea: 'tracking',
    question: { az: 'change tracking nədir?', en: 'what is change tracking?' },
    options: [
      { az: 'context oxuduğu obyektlərdə nəyin dəyişdiyini izləyir', en: 'the context watches what changes in the objects it has read' },
      { az: 'database hər sətrin bütün köhnə versiyalarını saxlayır', en: 'the database keeps all the old versions of every row' },
      { az: 'Git koddakı hər dəyişikliyi commit kimi yadda saxlayır', en: 'Git remembers every change in the code as a commit' },
    ],
    explanation: { az: 'buna görə yalnız fərqli sütunlar üçün `UPDATE` gedir.', en: 'that is why an `UPDATE` is only sent for the columns that differ.' },
  },
  {
    kind: 'choice', id: 'k-savechanges', idea: 'save',
    question: { az: '`Add` ilə `SaveChanges` işi necə bölüşür?', en: 'how do `Add` and `SaveChanges` share the work?' },
    options: [
      { az: '`Add` context-də qeyd edir, `SaveChanges` SQL göndərir', en: '`Add` takes a note in the context, `SaveChanges` sends the SQL' },
      { az: '`Add` SQL göndərir, `SaveChanges` nəticəni yoxlayır', en: '`Add` sends the SQL, `SaveChanges` checks the result' },
      { az: '`Add` cədvəl yaradır, `SaveChanges` ona sətir yazır', en: '`Add` creates the table, `SaveChanges` writes a row into it' },
    ],
    explanation: { az: 'buna görə bir neçə dəyişikliyi yığıb bir dəfəyə yazmaq olur.', en: 'that is why you can collect several changes and write them all at once.' },
  },
  {
    kind: 'choice', id: 'k-find-first', idea: 'read',
    question: { az: '`Find` ilə `First` nə ilə fərqlənir?', en: 'how do `Find` and `First` differ?' },
    options: [
      { az: '`Find` key ilə tapır və əvvəl context-in yaddaşına baxır', en: '`Find` goes by the key and looks into the memory of the context first' },
      { az: '`Find` bütün uyğun sətirləri, `First` birini verir', en: '`Find` gives all the rows that fit, `First` gives one' },
      { az: '`Find` tapmayanda exception verir, `First` isə `null`', en: 'when there is nothing, `Find` throws an exception and `First` gives `null`' },
    ],
    explanation: { az: '`First` istənilən şərtlə işləyir, amma tapmayanda exception verir. `Find` isə `null` qaytarır.', en: '`First` takes any condition, but throws an exception when nothing fits. `Find` returns `null`.' },
  },
  {
    kind: 'choice', id: 'k-states', idea: 'tracking',
    question: { az: 'obyektin vəziyyəti `Modified`-dir. `SaveChanges()` nə edəcək?', en: 'the state of an object is `Modified`. what will `SaveChanges()` do?' },
    options: [
      { az: '`UPDATE` göndərəcək', en: 'send an `UPDATE`' },
      { az: '`INSERT` göndərəcək', en: 'send an `INSERT`' },
      { az: 'ona toxunmayacaq', en: 'leave it alone' },
    ],
    explanation: { az: '`INSERT` göndərən vəziyyət `Added`-dir, toxunulmayan isə `Unchanged` və `Detached` obyektlərdir.', en: 'the `INSERT` is for `Added`, and the ones left alone are `Unchanged` and `Detached`.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'obyekti əlavə et, dəyiş və ya sil: EF bunları yaddaşında qeyd edir. database-ə isə hər şey `SaveChanges()` çağırılanda, SQL kimi gedir.',
    en: 'add, change or remove an object, and EF keeps a note of it in its memory. everything goes to the database as SQL when you call `SaveChanges()`.',
  },
  opening: {
    cast: { left: 'kamran', behind: 'lale', right: 'noxud' },
    Props: TwoPricesProps,
    shots: [
      { seconds: 1.8, speaker: 'lale', text: { az: 'təzə qiymət! çay oldu 3 manat.', en: 'new price! tea is 3 manat now.' }, moods: { lale: 'happy', noxud: 'smug' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'kassa hələ də 2 yazır. şübhəli…', en: 'the till still says 2. suspicious…' }, moods: { kamran: 'smug', lale: 'shocked' } },
      { seconds: 1.8, speaker: 'lale', text: { az: 'noxud! bunu yazdırmamısan?', en: 'noxud! didn’t you get it written down?' }, moods: { lale: 'furious', noxud: 'shocked', kamran: 'calm' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'yazmışam! öz dəftərimə. bax!', en: 'i did! in my own notebook. look!' }, moods: { noxud: 'smug', lale: 'crying', kamran: 'shocked' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'heç kim “SaveChanges” demədi axı!', en: 'nobody said “SaveChanges”, did they!' }, moods: { noxud: 'furious', lale: 'shocked', kamran: 'happy' } },
      { seconds: 1.4, speaker: 'lale', text: { az: 'SaveChanges!!!', en: 'SaveChanges!!!' }, moods: { lale: 'furious', noxud: 'shocked', kamran: 'crying' } },
    ],
  },
  parts: [create, read, update, remove, states],
  mistakes: [
    {
      title: { az: '`SaveChanges()`-i unutmaq', en: 'forgetting `SaveChanges()`' },
      wrong: quiet(newTea + 'db.Drinks.Add(tea);\ndb.SaveChanges();\n\ntea.Price = 3;\ndb.ChangeTracker.Clear();\nConsole.WriteLine(db.Drinks.First().Price);\n', '2'),
      right: quiet(newTea + 'db.Drinks.Add(tea);\ndb.SaveChanges();\n\ntea.Price = 3;\ndb.SaveChanges();\ndb.ChangeTracker.Clear();\nConsole.WriteLine(db.Drinks.First().Price);\n', '3'),
      why: {
        az: 'xəta yoxdur, ona görə bunu tapmaq çətindir: ekranda qiymət 3-dür, database-də isə 2 qalıb. yadda saxla: dəyişiklik etdinsə, axırda `SaveChanges()` olmalıdır.',
        en: 'there is no error, which makes this hard to find: in your object the price is 3, but the database still says 2. remember: after a change there has to be a `SaveChanges()`.',
      },
    },
    {
      title: { az: 'yarımçıq obyekti `Update`-ə vermək', en: 'handing half an object to `Update`' },
      wrong: quiet('db.Drinks.Update(\n    new Drink { Id = 1, Price = 3 });\ndb.SaveChanges();\nvar row = db.Drinks.First(d => d.Id == 1);\nConsole.WriteLine("[" + row.Name + "] " + row.Price);\n', '[] 3', seeded),
      right: quiet('var row = db.Drinks.First(d => d.Id == 1);\nrow.Price = 3;\ndb.SaveChanges();\nConsole.WriteLine("[" + row.Name + "] " + row.Price);\n', '[tea] 3', seeded),
      why: {
        az: 'cədvəldə 1 nömrəli sətir 2 manatlıq `tea`-dir. `Update` izlənməyən obyekti `Modified` edir və bütün sütunlarını yazır. `Name` boş idi, ona görə çayın adı da silindi. əvvəl sətri oxu, sonra lazım olanı dəyiş.',
        en: 'row number 1 in the table is `tea` for 2 manat. `Update` marks an untracked object as `Modified` and writes all of its columns. `Name` was empty, so the tea lost its name. read the row first, and then change what you need.',
      },
    },
    {
      title: { az: 'xətanın yalnız birinci sətrini oxumaq', en: 'reading only the first line of the error' },
      wrong: quiet(newTea + 'db.Drinks.Add(tea);\ndb.Drinks.Add(new Drink { Name = null! });\ndb.SaveChanges();\n', 'Unhandled exception. Microsoft.EntityFrameworkCore.DbUpdateException: An error occurred while saving the entity changes. See the inner exception for details.'),
      right: quiet(newTea + 'db.Drinks.Add(tea);\ndb.Drinks.Add(new Drink { Name = null! });\ntry\n{\n    db.SaveChanges();\n}\ncatch (DbUpdateException problem)\n{\n    Console.WriteLine(\n        problem.InnerException?.Message);\n}\nConsole.WriteLine(db.Drinks.Count());\n', "SQLite Error 19: 'NOT NULL constraint failed: Drinks.Name'.\n0"),
      why: {
        az: '`DbUpdateException` yalnız “yazılmadı” deyir. səbəb onun içindəki exception-dadır: `InnerException`. `?.` “varsa, davam et” deməkdir: `InnerException` `null` olsa, proqram dayanmır. burada adsız içməlini `NOT NULL` buraxmadı. çay da yazılmadı, sətirlərin sayı 0-dır: ya hamısı, ya heç biri.',
        en: '`DbUpdateException` only says “not saved”. the reason is in the exception inside it, the `InnerException`. `?.` means “go on if there is one”: if the `InnerException` is `null`, the program does not stop. here `NOT NULL` refused the drink without a name. the tea was not saved either, there are 0 rows: all or nothing.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'CRUD: create, read, update, delete', en: 'CRUD: create, read, update, delete' },
      { az: '`Add` və `Remove` yalnız qeyd edir, SQL-i `SaveChanges()` göndərir', en: '`Add` and `Remove` only take a note, `SaveChanges()` sends the SQL' },
      { az: 'dəyişmək üçün: oxu, property-yə yaz, `SaveChanges()`', en: 'to change something: read it, write to the property, `SaveChanges()`' },
      { az: 'context oxuduğu obyekti izləyir və yalnız fərqli sütunları yazır', en: 'the context tracks what it has read and only writes the columns that differ' },
      { az: '`Find(id)` tapmayanda `null` verir, `First` exception', en: 'when there is nothing, `Find(id)` gives `null` and `First` throws an exception' },
      { az: 'vəziyyətlər: `Added`, `Modified`, `Deleted`, `Unchanged`, `Detached`', en: 'the states: `Added`, `Modified`, `Deleted`, `Unchanged`, `Detached`' },
      { az: 'bir `SaveChanges()`: ya hamısı yazılır, ya heç biri', en: 'one `SaveChanges()`: everything is saved, or nothing' },
    ],
    example: { language: 'csharp', code: 'var tea = db.Drinks\n    .First(d => d.Name == "tea");\ntea.Price = 3;\ndb.SaveChanges();' },
  },
  game: {
    kind: 'serve',
    task: { az: 'hər müştəriyə işini görən sətri ver.', en: 'give every customer the line that does the job.' },
    customers: [
      { who: 'nergiz', order: { az: 'menyuya limonad əlavə etmək üçün context-ə qeyd ver!', en: 'have the context take a note: lemonade joins the menu!' }, answers: [same('`db.Drinks.Add(lemonade);`'), same('`db.Drinks.Find(lemonade);`'), same('`db.Drinks.ToList();`')] },
      { who: 'lale', order: { az: 'hər şeyi qeyd etmişəm. indi database-ə yazılsın!', en: 'i’ve noted everything. now into the database with it!' }, answers: [same('`db.SaveChanges();`'), same('`db.ChangeTracker.Clear();`'), same('`db.Drinks.Count();`')] },
      { who: 'kamran', order: { az: 'mənə `Id`-si 5 olan içməlini tap. yoxdursa, `null` ver.', en: 'find me the drink with the `Id` 5. if there is none, give me `null`.' }, answers: [same('`db.Drinks.Find(5)`'), same('`db.Drinks.First(d => d.Id == 5)`'), same('`db.Drinks.Count()`')] },
      { who: 'samo', order: { az: 'oxuduğun çay ucuzlaşsın: 1 manat.', en: 'make the tea you have read cheaper: 1 manat.' }, answers: [same('`tea.Price = 1;`'), same('`db.Drinks.Add(tea);`'), same('`db.Drinks.Remove(tea);`')] },
      { who: 'xezri', order: { az: 'kakaonu menyudan üfür getsin!', en: 'blow the cocoa off the menu!' }, answers: [same('`db.Drinks.Remove(cocoa);`'), same('`cocoa = null;`'), same('`db.Drinks.Find(cocoa.Id);`')] },
      { who: 'dolma', order: { az: 'vəziyyəti?', en: 'its state?' }, answers: [same('`db.Entry(tea).State`'), same('`tea.State`'), same('`db.Drinks.Add(tea)`')] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: basic SaveChanges', url: 'https://learn.microsoft.com/en-us/ef/core/saving/basic' },
    { title: 'Microsoft Learn: change tracking', url: 'https://learn.microsoft.com/en-us/ef/core/change-tracking/' },
    { title: 'Microsoft Learn: simple logging (LogTo)', url: 'https://learn.microsoft.com/en-us/ef/core/logging-events-diagnostics/simple-logging' },
    { title: 'Microsoft Learn: Find', url: 'https://learn.microsoft.com/en-us/ef/core/change-tracking/entity-entries#find-and-findasync' },
  ],
}
