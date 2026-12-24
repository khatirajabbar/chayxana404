import type { Lesson, LocalizedText, Part, Question } from '../../types'
import { contextOnly, csharp, openDb, packageLines, program, programWithSql } from '../teaHouse'
import {
  EmptyBetween, EmptyList, FansOfTea, FullList, GuestIsNull, GuestOfOrder, HiddenColumn, LostOrdersProps, MayHaveNobody, NobodyIsNine,
  NotLoaded, NumberAndThread, OrdersGoToo, OrdersStay, Strangers, ThreePairs, TiedByGuest, TiedByList, WithGlasses,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const sets = ['Guest Guests', 'Order Orders']
const start = '    public int Id { get; set; }\n'
const nameLine = '    public string Name { get; set; } = "";\n'
const ordersLine = '    public List<Order> Orders { get; set; }\n        = new List<Order>();\n'
const guestWith = (more: string) => `\nclass Guest\n{\n${start}${nameLine}${more}}\n`
const orderWith = (more: string) => `\nclass Order\n{\n${start}    public int Glasses { get; set; }\n${more}}\n`
const required = '    public int GuestId { get; set; }\n    public Guest? Guest { get; set; }\n'
const optional = required.replace('int GuestId', 'int? GuestId')

const both = guestWith(ordersLine) + orderWith(required)
const bothOptional = guestWith(ordersLine) + orderWith(optional)

// The page shows the steps. What happens before them, the entities and the context are folded.
const quiet = (steps: string, prints: string, folded = '', entities = both) => csharp(program(folded + steps, entities, sets), prints, steps.trim())
const loud = (steps: string, prints: string, folded = '') => csharp(programWithSql(folded + steps, both, sets), prints, steps.trim())

// The script has several commands with a ; between them. The program shows the one it is about.
const scriptOf = (number: number, entities: string, names: string[]) => packageLines + openDb +
  `var script = db.Database.GenerateCreateScript();\nvar parts = script.Split(";");\nConsole.WriteLine(parts[${number}].Trim());\n` + entities + contextOnly(...names)
const ordersTable = (guestId: string) =>
  'CREATE TABLE "Orders" (\n    "Id" INTEGER NOT NULL CONSTRAINT "PK_Orders" PRIMARY KEY AUTOINCREMENT,\n    "Glasses" INTEGER NOT NULL' + guestId + '\n)'
const foreignKey = '    CONSTRAINT "FK_Orders_Guests_GuestId" FOREIGN KEY ("GuestId") REFERENCES "Guests" ("Id")'

const oneToMany: Part = {
  title: { az: 'bir qonaq, çox sifariş', en: 'one guest, many orders' },
  paragraphs: [
    {
      az: 'bir qonağın çox sifarişi ola bilər, hər sifariş isə bir qonağındır. buna one-to-many deyilir. database-də bunu “çox” tərəfdəki foreign key saxlayır: hər sifarişin sətrində `GuestId` var.',
      en: 'one guest can have many orders, and every order belongs to one guest. this is called one-to-many. in the database a foreign key on the “many” side keeps it: there is a `GuestId` in the row of every order.',
    },
    {
      az: 'C#-da isə nömrənin yanında obyektin özü də durur: `order.Guest` sifarişin sahibi, `guest.Orders` qonağın sifarişləridir. başqa entity-yə aparan belə property-yə navigation property deyilir. onlar sütun olmur.',
      en: 'in C# there is not only the number but also the object itself: `order.Guest` is the owner of the order, and `guest.Orders` are the orders of a guest. a property that leads to another entity like this is called a navigation property. it does not become a column.',
    },
    {
      az: 'EF əlaqəni adlardan tapır: `Guest` navigation property-si və `GuestId` nömrəsi. əlaqənin məcburi olub-olmadığını `GuestId`-nin tipi deyir. `Guest?`-dəki `?` isə başqa şeydir: obyekt hələ gətirilməyibsə, `null` olur.',
      en: 'EF finds the relationship by the names: the navigation `Guest` and the number `GuestId`. the type of `GuestId` says if the guest is required. the `?` in `Guest?` means something else: the object is `null` as long as it is not loaded.',
    },
    {
      az: 'siyahını boş `List` ilə başladırıq ki, `Add` yazanda `null` olmasın.',
      en: 'we start the list as an empty `List`, so that it is not `null` when you write `Add`.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran sifarişdən qonağa ip çəkir. class-larda nə yazılıb?', en: 'kamran ties a thread from order to guest. what do the classes say?' },
  choices: [
    {
      label: same('`int GuestId`'),
      mood: 'smug',
      says: { az: 'hər sifarişin sahibi var. heç kim qaça bilməz!', en: 'every order has an owner. nobody gets away!' },
      example: csharp(scriptOf(1, both, sets), ordersTable(',\n    "GuestId" INTEGER NOT NULL,\n' + foreignKey + ' ON DELETE CASCADE'), both.trim()),
      meaning: {
        az: 'altda EF-in `Orders` cədvəli üçün yazdığı SQL var. foreign key-i özün yazmadın, EF onu düzəltdi. `GuestId` `int`-dir, boş qala bilməz: qonaqsız sifariş olmur. `ON DELETE CASCADE`-ə 5-ci hissədə baxırıq.',
        en: 'below is the SQL that EF writes for the table `Orders`. you did not write the foreign key, EF made it. `GuestId` is an `int` and can’t stay empty: there is no order without a guest. part 5 is about the `ON DELETE CASCADE`.',
      },
      Picture: NumberAndThread,
    },
    {
      label: same('`int? GuestId`'),
      mood: 'calm',
      says: { az: 'sahibi bilinməyən sifariş? iş açıq qalır.', en: 'an order with an unknown owner? case open.' },
      example: csharp(scriptOf(1, bothOptional, sets), ordersTable(',\n    "GuestId" INTEGER NULL,\n' + foreignKey), orderWith(optional).trim()),
      meaning: {
        az: '`?` olanda `GuestId` boş (`NULL`) qala bilər: sifariş var, qonaq hələ məlum deyil. buna optional əlaqə deyilir, birincisi isə required idi.',
        en: 'with the `?`, `GuestId` may be `NULL`: there is an order, but we don’t know the guest yet. this is called an optional relationship, the first one was required.',
      },
      Picture: MayHaveNobody,
    },
    {
      label: { az: 'yalnız `guest.Orders`', en: 'only `guest.Orders`' },
      mood: 'shocked',
      says: { az: 'nömrəni yazmamışam, cədvəldə isə var!', en: 'i never wrote that number, but there it is!' },
      example: csharp(scriptOf(1, guestWith(ordersLine) + orderWith(''), sets), ordersTable(',\n    "GuestId" INTEGER NULL,\n' + foreignKey), (guestWith(ordersLine) + orderWith('')).trim()),
      meaning: {
        az: '`Order`-də nə `Guest`, nə `GuestId` var. EF siyahıdan əlaqəni başa düşdü və sütunu özü əlavə etdi, amma boş qala bilən kimi. `GuestId`-ni özün yazanda qaydasını da sən seçirsən.',
        en: 'the class `Order` has neither a `Guest` nor a `GuestId`. EF understood the relationship from the list and added the column itself, but as one that may stay empty. if you write `GuestId` yourself, you choose the rule.',
      },
      Picture: HiddenColumn,
    },
    {
      label: { az: 'heç bir əlaqə', en: 'no link at all' },
      mood: 'crying',
      says: { az: 'iz itdi. kimin sifarişidir?!', en: 'the trail is cold. whose orders are these?!' },
      example: csharp(scriptOf(1, guestWith('') + orderWith(''), sets), ordersTable(''), (guestWith('') + orderWith('')).trim()),
      meaning: {
        az: 'iki `DbSet` hələ əlaqə demək deyil. class-lar bir-birini tanımır, cədvəldə də qonağın nömrəsinə yer yoxdur.',
        en: 'two `DbSet`s don’t make a relationship. the classes don’t know each other, so the table has no place for the number of the guest.',
      },
      Picture: Strangers,
    },
  ],
}

const newKamran = 'var kamran = new Guest { Name = "kamran" };\n'
const insertGuest = 'INSERT INTO "Guests" ("Name")\nVALUES (@p0)\nRETURNING "Id";\n'
const insertOrder = (a: string, b: string) => `INSERT INTO "Orders" ("Glasses", "GuestId")\nVALUES (${a}, ${b})\nRETURNING "Id";\n`

const tie: Part = {
  title: { az: 'obyektləri əlaqələndir, nömrəni EF yazsın', en: 'tie the objects, let EF write the numbers' },
  paragraphs: [
    {
      az: 'təzə qonağın nömrəsi hələ yoxdur, onu database verəcək. bəs sifarişə nə yazaq? heç nə: obyektləri bir-biri ilə əlaqələndir. `kamran.Orders.Add(order)` və ya `order.Guest = kamran` eyni işi görür.',
      en: 'a new guest has no number yet, the database will give it. so what do we write into the order? nothing: tie the objects together. `kamran.Orders.Add(order)` and `order.Guest = kamran` do the same job.',
    },
    {
      az: '`SaveChanges()` əvvəl qonağı yazır, nömrəsini alır və onu sifarişin `GuestId`-sinə qoyur. bir obyekti `Add` edəndə onunla əlaqəli təzə obyektlər də əlavə olunur.',
      en: '`SaveChanges()` writes the guest first, gets the number and puts it into the `GuestId` of the order. when you `Add` one object, the new objects tied to it are added too.',
    },
    {
      az: 'qonaq artıq database-dədirsə, obyekti oxumadan nömrəni də yaza bilərsən: `GuestId = 1`. amma belə nömrəli qonaq yoxdursa, foreign key sifarişi buraxmır.',
      en: 'if the guest is already in the database, you can also write the number without reading the object: `GuestId = 1`. but if there is no guest with that number, the foreign key refuses the order.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə sifarişi qonaqla əlaqələndirir:', en: 'lalə ties an order to a guest:' },
  choices: [
    {
      label: { az: 'siyahı ilə', en: 'through the list' },
      mood: 'happy',
      says: { az: 'kamranı yazdım, sifarişlər də dalınca gəldi!', en: 'i added kamran, and the orders came along!' },
      example: loud('db.ShowSql = true;\n' + newKamran + 'kamran.Orders.Add(new Order { Glasses = 2 });\nkamran.Orders.Add(new Order { Glasses = 1 });\ndb.Guests.Add(kamran);\ndb.SaveChanges();\n', insertGuest + insertOrder('@p1', '@p2') + insertOrder('@p0', '@p1')),
      meaning: {
        az: 'bir `Guests.Add`, üç `INSERT`. sifarişləri ayrıca əlavə etmədik, `GuestId`-ni də yazmadıq.',
        en: 'one `Guests.Add` and three `INSERT`s. we did not add the orders one by one, and we did not write a `GuestId`.',
      },
      Picture: TiedByList,
    },
    {
      label: same('`order.Guest = kamran`'),
      mood: 'smug',
      says: { az: 'bu dəfə o biri ucundan bağladım. yenə tutdu!', en: 'i tied the other end this time. it holds!' },
      example: quiet(newKamran + 'var order = new Order { Glasses = 2 };\norder.Guest = kamran;\ndb.Orders.Add(order);\ndb.SaveChanges();\n\nConsole.WriteLine(order.GuestId);\nConsole.WriteLine(kamran.Orders.Count);\n', '1\n1'),
      meaning: {
        az: '`GuestId`-yə özümüz heç nə yazmadıq, amma o, 1 oldu. siyahıya da toxunmadıq, sifariş isə `kamran.Orders`-dadır: EF ipin o biri ucunu özü bağlayır.',
        en: 'we did not write anything into `GuestId`, but it became 1. we did not touch the list either, and still the order is in `kamran.Orders`: EF ties the other end of the thread itself.',
      },
      Picture: TiedByGuest,
    },
    {
      label: same('`GuestId = 9`'),
      mood: 'furious',
      says: { az: '9 nömrəli qonaq kimdir? mən belə adam tanımıram!', en: 'who is guest number 9? i know no such person!' },
      example: quiet('db.Orders.Add(new Order\n    { Glasses = 2, GuestId = 9 });\ntry\n{\n    db.SaveChanges();\n}\ncatch (DbUpdateException problem)\n{\n    Console.WriteLine(\n        problem.InnerException?.Message);\n}\n', "SQLite Error 19: 'FOREIGN KEY constraint failed'."),
      meaning: {
        az: 'nömrəni əllə yazanda EF onun düz olduğunu yoxlamır, amma database-dəki foreign key buraxmır. SQL dərsindəki constraint EF ilə də sənin qoruyucundur.',
        en: 'if you type the number yourself, EF does not check it, but the foreign key in the database refuses it. the constraints from the SQL lessons protect you with EF too.',
      },
      Picture: NobodyIsNine,
    },
  ],
}

const saved = newKamran + 'kamran.Orders.Add(new Order { Glasses = 2 });\nkamran.Orders.Add(new Order { Glasses = 1 });\ndb.Guests.Add(kamran);\ndb.SaveChanges();\ndb.ChangeTracker.Clear();\n\n'
const countOrders = (include: string) => `db.ShowSql = true;\nvar guests = db.Guests${include}\n    .ToList();\nforeach (var g in guests)\n{\n    int count = g.Orders.Count;\n    Console.WriteLine(g.Name + ": " + count);\n}\n`

const include: Part = {
  title: { az: '`Include`: əlaqəli olanı da gətir', en: '`Include`: bring what is tied to it' },
  paragraphs: [
    {
      az: '`db.Guests.ToList()` yalnız qonaqları gətirir, sifarişlərini yox. EF əlaqəli məlumatı özbaşına oxumur: qonağın minlərlə sifarişi ola bilər. siyahı boş görünür, amma bu, “sifariş yoxdur” demək deyil, “gətirilməyib” deməkdir.',
      en: '`db.Guests.ToList()` only brings the guests and not their orders. EF does not read related data on its own: a guest may have thousands of orders. the list looks empty, but that does not mean “no orders”, it means “not loaded”.',
    },
    {
      az: 'lazımdırsa, `Include(g => g.Orders)` ilə açıq istəyirsən. EF bunu SQL-də `JOIN` ilə edir. bir addım da dərinə getmək olar: `Order`-in `Drink` navigation property-si də olsaydı, arxasınca `.ThenInclude(o => o.Drink)` yazardın.',
      en: 'if you need them, ask for them: `Include(g => g.Orders)`. EF does this with a `JOIN` in SQL. you can go one step deeper too: if `Order` also had a navigation property `Drink`, you would add `.ThenInclude(o => o.Drink)` after it.',
    },
    {
      az: 'context-in izlədiyi obyektləri EF özü əlaqələndirir, buna görə siyahı bəzən `Include`-suz da dolu olur. bizi çaşdırmasın deyə misallar kamranı iki sifarişlə saxlayır, sonra `ChangeTracker.Clear()` yazır. bunu “`Include`-suz” düyməsində görürsən, sonra “bütün fayl”-da.',
      en: 'EF ties together the objects that the context already tracks, so sometimes the list is full without an `Include`. to keep this from fooling us, the examples save kamran with two orders and then call `ChangeTracker.Clear()`. the button “without `Include`” shows these lines, later they are in “the whole file”.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'kamranın iki sifarişi var. noxud nə tapacaq?', en: 'kamran has two orders. what will noxud find?' },
  choices: [
    {
      label: { az: '`Include`-suz', en: 'without `Include`' },
      mood: 'smug',
      says: { az: 'kamran heç nə sifariş verməyib. dəqiq bilirəm!', en: 'kamran ordered nothing. i’m absolutely sure!' },
      example: loud(saved + countOrders(''), 'SELECT "g"."Id", "g"."Name"\nFROM "Guests" AS "g"\nkamran: 0'),
      meaning: {
        az: 'SQL-də `Orders` sözü yoxdur, deməli sifarişləri heç kim soruşmayıb. xəta da çıxmadı, ona görə bu 0-a inanmaq asandır. inanma, SQL-ə bax.',
        en: 'the word `Orders` is not in the SQL, so nobody has asked for the orders. there was no error either, and that makes it tempting to believe this 0. don’t, look at the SQL.',
      },
      Picture: EmptyList,
    },
    {
      label: same('`Include(g => g.Orders)`'),
      mood: 'happy',
      says: { az: 'aha! ikisi də gəldi! elə belə də demişdim!', en: 'aha! both of them! just like i said!' },
      example: loud(countOrders('\n    .Include(g => g.Orders)'), 'SELECT "g"."Id", "g"."Name", "o"."Id", "o"."Glasses", "o"."GuestId"\nFROM "Guests" AS "g"\nLEFT JOIN "Orders" AS "o" ON "g"."Id" = "o"."GuestId"\nORDER BY "g"."Id"\nkamran: 2', saved),
      meaning: {
        az: 'bir sorğu, iki cədvəl. `LEFT JOIN` ona görədir ki, sifarişi olmayan qonaq da siyahıda qalsın. EF sətirləri özü yığır: bir `Guest`, içində iki `Order`.',
        en: 'one query, two tables. it is a `LEFT JOIN`, so that a guest without orders stays on the list. EF puts the rows together itself: one `Guest` with two `Order`s inside.',
      },
      Picture: FullList,
    },
    {
      label: { az: 'sifarişdən qonağa', en: 'from order to guest' },
      mood: 'loving',
      says: { az: 'ipi o biri ucundan çəkdim, kamran çıxdı!', en: 'i pulled the other end, and out came kamran!' },
      example: loud('db.ShowSql = true;\nvar orders = db.Orders\n    .Include(o => o.Guest)\n    .ToList();\nConsole.WriteLine(orders[0].Guest?.Name);\n', 'SELECT "o"."Id", "o"."Glasses", "o"."GuestId", "g"."Id", "g"."Name"\nFROM "Orders" AS "o"\nINNER JOIN "Guests" AS "g" ON "o"."GuestId" = "g"."Id"\nkamran', saved),
      meaning: {
        az: '`GuestId` boş ola bilmir, hər sifarişin qonağı var, ona görə EF `INNER JOIN` seçdi. `Guest?.Name` “qonaq varsa, adını ver” deməkdir.',
        en: '`GuestId` can’t be empty and every order has a guest, so EF chose an `INNER JOIN`. `Guest?.Name` means “if there is a guest, give me the name”.',
      },
      Picture: GuestOfOrder,
    },
    {
      label: { az: '`Guest` gətirilməyib', en: '`Guest` was not loaded' },
      mood: 'shocked',
      says: { az: 'sahibi yoxdur?! bayaq burada idi!', en: 'no owner?! kamran was here a minute ago!' },
      example: quiet('var order = db.Orders.First();\nConsole.WriteLine(order.GuestId);\nConsole.WriteLine(order.Guest.Name);\n', '1\nUnhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.', saved),
      meaning: {
        az: 'nömrə `Orders` sətrindədir, ona görə `GuestId` 1-dir. `Guest` isə başqa cədvəldədir və gətirilməyib, `null`-dur. siyahı boş qalırdı, tək obyekt isə belə yerdə proqramı dayandırır.',
        en: 'the number is in the row of `Orders`, so `GuestId` is 1. but the `Guest` lives in another table and was not loaded, so it is `null`. a list just stays empty, while a single object stops the program here.',
      },
      Picture: GuestIsNull,
    },
  ],
}

const fansClasses = `\nclass Guest\n{\n${start}${nameLine}    public List<Drink> Favorites { get; set; }\n        = new List<Drink>();\n}\n` +
  `\nclass Drink\n{\n${start}${nameLine}    public List<Guest> Fans { get; set; }\n        = new List<Guest>();\n}\n`
const fanSets = ['Guest Guests', 'Drink Drinks']
const threeNew = 'var tea = new Drink { Name = "tea" };\n' + newKamran + 'var dolma = new Guest { Name = "dolma" };\n'
const twoFans = 'kamran.Favorites.Add(tea);\ndolma.Favorites.Add(tea);\ndb.Guests.AddRange(kamran, dolma);\ndb.SaveChanges();\n'

const fans = (steps: string, prints: string, folded = '') => csharp(program(folded + steps, fansClasses, fanSets), prints, steps.trim())

const manyToMany: Part = {
  title: { az: 'many-to-many: ortada üçüncü cədvəl', en: 'many-to-many: a third table in between' },
  paragraphs: [
    {
      az: 'kamran bir neçə içməlini sevir, çayı da bir neçə qonaq sevir. hər iki tərəfdə “çox”dur, buna many-to-many deyilir. bir foreign key burada bəs etmir, ortada cütləri saxlayan üçüncü cədvəl lazımdır: join table.',
      en: 'kamran loves several drinks, and several guests love tea. both sides are “many”, and this is called many-to-many. one foreign key is not enough here, you need a third table in between that keeps the pairs: a join table.',
    },
    {
      az: 'hər iki class-a siyahı yazırsan: `guest.Favorites` və `drink.Fans`. ortadakı cədvəli EF özü yaradır və özü doldurur, onun üçün class yazmırsan.',
      en: 'you write a list into both classes: `guest.Favorites` and `drink.Fans`. EF creates and fills the table in between itself, you don’t write a class for it.',
    },
    {
      az: 'cütün öz məlumatı varsa, məsələn neçə stəkan, ortadakı cədvəl üçün class-ı özün yazırsan.',
      en: 'if the pair has data of its own, like the number of glasses, you write the class for the table in between yourself.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz kimin nəyi sevdiyini yazır:', en: 'nərgiz writes down who loves what:' },
  choices: [
    {
      label: { az: 'ortadakı cədvəl', en: 'the table in between' },
      mood: 'shocked',
      says: { az: 'iki class yazdım, üç cədvəl çıxdı?!', en: 'i wrote two classes and got three tables?!' },
      example: csharp(scriptOf(2, fansClasses, fanSets), 'CREATE TABLE "DrinkGuest" (\n    "FansId" INTEGER NOT NULL,\n    "FavoritesId" INTEGER NOT NULL,\n    CONSTRAINT "PK_DrinkGuest" PRIMARY KEY ("FansId", "FavoritesId"),\n    CONSTRAINT "FK_DrinkGuest_Drinks_FavoritesId" FOREIGN KEY ("FavoritesId") REFERENCES "Drinks" ("Id") ON DELETE CASCADE,\n    CONSTRAINT "FK_DrinkGuest_Guests_FansId" FOREIGN KEY ("FansId") REFERENCES "Guests" ("Id") ON DELETE CASCADE\n)', fansClasses.trim()),
      meaning: {
        az: 'iki sütun, iki foreign key. primary key hər iki sütundan ibarətdir, ona görə eyni cüt iki dəfə yazıla bilməz. adları EF class və property adlarından düzəldir.',
        en: 'two columns, two foreign keys. the primary key is made of both columns, so the same pair can’t be there twice. EF builds the names from your classes and properties.',
      },
      Picture: EmptyBetween,
    },
    {
      label: same('`Favorites.Add(...)`'),
      mood: 'happy',
      says: { az: 'hərəsi öz içməlisini seçdi. cütləri EF yazdı!', en: 'each picked a drink. EF wrote the pairs!' },
      example: fans('var tea = new Drink { Name = "tea" };\nvar cocoa = new Drink { Name = "cocoa" };\n' + newKamran + 'var dolma = new Guest { Name = "dolma" };\nkamran.Favorites.Add(tea);\ndolma.Favorites.Add(cocoa);\ndb.Guests.AddRange(kamran, dolma);\nint rows = db.SaveChanges();\nConsole.WriteLine("rows: " + rows);\n', 'rows: 6'),
      meaning: {
        az: '6 sətir yazıldı: iki qonaq, iki içməli, `DrinkGuest`-də isə iki cüt. cütü silmək üçün də siyahıdan çıxarırsan: `kamran.Favorites.Remove(tea)`. çayın özü qalır.',
        en: '6 rows were written: two guests, two drinks, and two pairs in `DrinkGuest`. to delete a pair, you take it off the list: `kamran.Favorites.Remove(tea)`. the tea itself stays.',
      },
      Picture: ThreePairs,
    },
    {
      label: { az: 'çayı kim sevir?', en: 'who loves tea?' },
      mood: 'loving',
      says: { az: 'çayın fan klubu! mən də yazılım!', en: 'the fan club of tea! sign me up!' },
      example: fans(twoFans + 'db.ChangeTracker.Clear();\n\nvar drink = db.Drinks\n    .Include(d => d.Fans)\n    .First();\nforeach (var fan in drink.Fans)\n{\n    Console.WriteLine(fan.Name);\n}\n', 'kamran\ndolma', threeNew),
      meaning: {
        az: 'bir tərəfdən yazdıq (`Favorites`), o biri tərəfdən oxuduq (`Fans`). `Include` burada iki `JOIN` göndərir, çünki yol ortadakı cədvəldən keçir.',
        en: 'we wrote from one side (`Favorites`) and read from the other (`Fans`). the `Include` sends two `JOIN`s here, because the way goes through the table in between.',
      },
      Picture: FansOfTea,
    },
    {
      label: { az: 'cütün öz məlumatı var', en: 'the pair has its own data' },
      mood: 'smug',
      says: { az: 'kim, nə, neçə stəkan. bu, elə sifarişdir ki!', en: 'who, what, how many. that’s simply an order!' },
      example: { language: 'csharp', code: 'class Order\n{\n    public int Id { get; set; }\n    public int GuestId { get; set; }\n    public Guest? Guest { get; set; }\n    public int DrinkId { get; set; }\n    public Drink? Drink { get; set; }\n    public int Glasses { get; set; }\n}' },
      meaning: {
        az: 'SQL dərslərindəki `orders` cədvəli elə budur: qonaqla içməlinin arasında durur, `glasses` isə cütün öz məlumatıdır. EF üçün bu, iki one-to-many-dir. bu, yalnız class-dır, ona görə nəticə yoxdur.',
        en: 'this is the table `orders` from the SQL lessons: it stands between guests and drinks, and `glasses` belongs to the pair. to EF these are two one-to-manys. it is only a class, so there is no output.',
      },
      Picture: WithGlasses,
    },
  ],
}

const cascade: Part = {
  title: { az: 'qonaq silinəndə sifarişlər necə olur?', en: 'the guest is deleted: what about the orders?' },
  paragraphs: [
    {
      az: 'silinən qonağın nömrəsi sifarişlərdə qala bilməz, foreign key buna icazə vermir. EF-in adi qaydası `GuestId`-nin tipindən asılıdır.',
      en: 'the number of a deleted guest can’t stay in the orders, the foreign key does not allow it. what EF does by default depends on the type of `GuestId`.',
    },
    {
      az: '`int GuestId`: sifariş qonaqsız ola bilmir, qonaqla birlikdə silinir. buna cascade delete deyilir. `int? GuestId`: sifariş qalır, `GuestId`-si `NULL` olur, amma bunun üçün sifarişlər `Include` ilə oxunmalıdır.',
      en: '`int GuestId`: an order can’t be without a guest, so it is deleted with the guest. this is called cascade delete. `int? GuestId`: the order stays and its `GuestId` becomes `NULL`, but for that the orders have to be read with an `Include`.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'kamranın iki sifarişi var. xəzri onu siyahıdan üfürür:', en: 'kamran has two orders. xəzri blows kamran off the list:' },
  choices: [
    {
      label: same('`int GuestId`'),
      mood: 'smug',
      says: { az: 'bir üfürdüm, üçü uçdu!', en: 'one puff, and three things flew away!' },
      example: quiet('var guest = db.Guests.First();\ndb.Guests.Remove(guest);\ndb.SaveChanges();\nConsole.WriteLine(db.Orders.Count());\n', '0', saved),
      meaning: {
        az: 'sifarişləri heç oxumadıq, onları `ON DELETE CASCADE` ilə database özü sildi. rahatdır, amma təhlükəlidir: bir qonağı silib bir illik hesabı itirmək olar.',
        en: 'we did not even read the orders, the database deleted them itself because of `ON DELETE CASCADE`. handy, but dangerous: delete one guest, and a year of bills may be gone.',
      },
      Picture: OrdersGoToo,
    },
    {
      label: { az: '`int?` və `Include`', en: '`int?` with `Include`' },
      mood: 'happy',
      says: { az: 'adını apardım, stəkanları qalsın!', en: 'i took the name, the glasses can stay!' },
      example: quiet('var guest = db.Guests\n    .Include(g => g.Orders)\n    .First();\ndb.Guests.Remove(guest);\ndb.SaveChanges();\n\nConsole.WriteLine(db.Orders.Count());\nvar order = db.Orders.First();\nConsole.WriteLine(order.GuestId == null);\n', '2\nTrue', saved, bothOptional),
      meaning: {
        az: 'iki sifariş yerindədir, sahibləri isə boşdur. EF əvvəl onların `GuestId`-sini `NULL` etdi, sonra qonağı sildi.',
        en: 'both orders are still there, but they have no owner. EF first set their `GuestId` to `NULL` and then deleted the guest.',
      },
      Picture: OrdersStay,
    },
    {
      label: { az: '`int?`, `Include`-suz', en: '`int?` without `Include`' },
      mood: 'shocked',
      says: { az: 'uçmur! ip buraxmır!', en: 'it won’t fly! the thread is holding it!' },
      example: quiet('var guest = db.Guests.First();\ndb.Guests.Remove(guest);\ntry\n{\n    db.SaveChanges();\n}\ncatch (DbUpdateException problem)\n{\n    Console.WriteLine(\n        problem.InnerException?.Message);\n}\n', "SQLite Error 19: 'FOREIGN KEY constraint failed'.", saved, bothOptional),
      meaning: {
        az: 'EF sifarişlərdən xəbərsiz idi, onların nömrəsini boşaltmadı. database isə sifarişi olan qonağı buraxmadı. heç nə silinmədi.',
        en: 'EF did not know about the orders, so it did not clear their numbers. and the database would not let go of a guest who still has orders. nothing was deleted.',
      },
      Picture: NotLoaded,
    },
  ],
}

const shelfClasses = '\nclass Shelf\n{\n    public int Id { get; set; }\n    public string Color { get; set; } = "";\n    public List<Jar> Jars { get; set; }\n        = new List<Jar>();\n}\n\nclass Jar\n{\n    public int Id { get; set; }\n    public string Label { get; set; } = "";\n    public int ShelfId { get; set; }\n    public Shelf? Shelf { get; set; }\n}\n'
const shelves = (steps: string, prints: string) => csharp(program(steps, shelfClasses, ['Shelf Shelves', 'Jar Jars']), prints, steps.trim())
const shelfSaved = 'var red = new Shelf { Color = "red" };\nred.Jars.Add(new Jar { Label = "mint" });\nred.Jars.Add(new Jar { Label = "sugar" });\ndb.Shelves.Add(red);\ndb.SaveChanges();\n'

const quiz: Question[] = [
  {
    kind: 'choice', id: 'where-is-the-key', idea: 'one-to-many',
    question: { az: 'bir rəfdə (`Shelf`) çox banka (`Jar`) var. foreign key hansı cədvəldə durur?', en: 'one shelf (`Shelf`) holds many jars (`Jar`). which table has the foreign key?' },
    options: [
      { az: '`Jars`-da: hər bankada rəfin nömrəsi', en: 'in `Jars`: every jar has the number of its shelf' },
      { az: '`Shelves`-də: hər rəfdə bankanın nömrəsi', en: 'in `Shelves`: every shelf has the number of its jar' },
      { az: 'hər ikisində: rəfdə də, bankada da nömrə', en: 'in both: a number in the shelf and in the jar' },
      { az: 'üçüncü cədvəldə: rəf və banka cütləri', en: 'in a third table: pairs of a shelf and a jar' },
    ],
    explanation: {
      az: 'nömrə “çox” tərəfdədir: bankanın bir rəfi var, bir `ShelfId` bəsdir. üçüncü cədvəl many-to-many üçündür.',
      en: 'the number is on the “many” side: a jar has one shelf, so one `ShelfId` is enough. a third table is for many-to-many.',
    },
  },
  {
    kind: 'output', id: 'jars-of-red', idea: 'saving',
    example: shelves(shelfSaved + '\nConsole.WriteLine(db.Jars.Count());\nConsole.WriteLine(red.Jars[1].ShelfId);\n', '2\n1'),
    explanation: {
      az: 'yalnız rəfi `Add` etdik, siyahısındakı iki banka da yazıldı. rəf birinci sətirdir, nömrəsi 1-dir, EF onu hər bankanın `ShelfId`-sinə qoydu.',
      en: 'we only added the shelf, but the two jars on its list were saved too. the shelf is the first row, so its number is 1, and EF put it into the `ShelfId` of every jar.',
    },
  },
  {
    kind: 'choice', id: 'navigation-column', idea: 'one-to-many',
    question: { az: '`Jar`-dakı property-lərdən hansı sütun olmur?', en: 'which of these properties of `Jar` does not become a column?' },
    example: { language: 'csharp', code: 'class Jar\n{\n    public int Id { get; set; }\n    public string Label { get; set; } = "";\n    public int ShelfId { get; set; }\n    public Shelf? Shelf { get; set; }\n}' },
    options: [same('`Shelf`'), same('`ShelfId`'), same('`Label`'), same('`Id`')],
    explanation: {
      az: '`Shelf` navigation property-dir, başqa entity-yə aparır. database-də əlaqəni `ShelfId` nömrəsi saxlayır.',
      en: '`Shelf` is a navigation property, it leads to another entity. in the database the number `ShelfId` keeps the relationship.',
    },
  },
  {
    kind: 'output', id: 'forgotten-include', idea: 'include',
    example: shelves(shelfSaved + 'db.ChangeTracker.Clear();\n\nvar a = db.Shelves.First();\nConsole.WriteLine(a.Jars.Count);\ndb.ChangeTracker.Clear();\nvar b = db.Shelves\n    .Include(s => s.Jars).First();\nConsole.WriteLine(b.Jars.Count);\n', '0\n2'),
    explanation: {
      az: 'birinci sorğu yalnız rəfi gətirdi, siyahı boş qaldı. ikincisi `Include` ilə bankaları da istədi. bankaların özü hər iki halda database-dədir.',
      en: 'the first query only brought the shelf, and the list stayed empty. the other one asked for the jars too, with an `Include`. the jars were in the database both times.',
    },
  },
  {
    kind: 'choice', id: 'null-shelf', idea: 'include',
    question: { az: 'bankanı database-dən oxudun. `jar.ShelfId` 3-dür, `jar.Shelf.Color` isə `NullReferenceException` verir. səbəb nədir?', en: 'you read a jar from the database. `jar.ShelfId` is 3, but `jar.Shelf.Color` gives a `NullReferenceException`. why?' },
    options: [
      { az: 'rəf `Include` ilə gətirilməyib', en: 'the shelf was not loaded with an `Include`' },
      { az: '3 nömrəli rəf database-də yoxdur', en: 'there is no shelf number 3 in the database' },
      { az: 'rəfin rəngi cədvəldə boş qalıb', en: 'the color of the shelf is empty in the table' },
      { az: '`SaveChanges()` hələ çağırılmayıb', en: '`SaveChanges()` has not been called yet' },
    ],
    explanation: {
      az: 'nömrə bankanın öz sətrindədir, rəf isə başqa cədvəldə. olmayan rəfin nömrəsini foreign key heç yazmağa qoymazdı.',
      en: 'the number is in the row of the jar, the shelf is in another table. and the foreign key would never have accepted the number of a missing shelf.',
    },
  },
  {
    kind: 'choice', id: 'recipes-and-cooks', idea: 'many-to-many',
    question: { az: 'bir aşpaz çox resept bilir, bir resepti çox aşpaz bilir. hansı class-lar buna uyğundur?', en: 'a cook knows many recipes, and a recipe is known by many cooks. which classes fit?' },
    options: [
      { az: '`Cook`-da `List<Recipe>`, `Recipe`-də `List<Cook>`', en: 'a `List<Recipe>` in `Cook` and a `List<Cook>` in `Recipe`' },
      { az: '`Cook`-da `RecipeId`, `Recipe`-də `CookId`', en: 'a `RecipeId` in `Cook` and a `CookId` in `Recipe`' },
      { az: '`Recipe`-də `CookId`, `Cook`-da `List<Recipe>`', en: 'a `CookId` in `Recipe` and a `List<Recipe>` in `Cook`' },
      { az: 'iki ayrı `DbSet`, class-larda heç bir əlaqə', en: 'two separate `DbSet`s and no link in the classes' },
    ],
    explanation: {
      az: 'hər iki tərəf “çox”dursa, hər iki tərəfdə siyahı olur, ortadakı cədvəli EF yaradır. `CookId` ilə reseptin yalnız bir aşpazı ola bilərdi.',
      en: 'if both sides are “many”, both sides get a list, and EF creates the table in between. with a `CookId`, a recipe could only have one cook.',
    },
  },
  {
    kind: 'choice', id: 'remove-shelf', idea: 'cascade',
    question: { az: '`Jar`-da `public int ShelfId` yazılıb. bankası olan rəfi sildin və saxladın. bankalar necə olur?', en: '`Jar` has a `public int ShelfId`. you delete a shelf that has jars, and save. what happens to the jars?' },
    options: [
      { az: 'rəflə birlikdə onlar da silinir', en: 'they are deleted together with the shelf' },
      { az: 'qalırlar, `ShelfId` boşalır (`NULL`)', en: 'they stay, and their `ShelfId` becomes `NULL`' },
      { az: 'qalırlar, `ShelfId` 0 olur', en: 'they stay, and their `ShelfId` becomes 0' },
      { az: 'boş qalan başqa rəfə keçirlər', en: 'they move to another shelf with free space' },
    ],
    explanation: {
      az: '`int` boş qala bilmir, yəni banka rəfsiz ola bilmir. EF-in adi qaydası burada cascade delete-dir. `NULL` üçün `int?` lazım idi.',
      en: 'an `int` can’t be empty, so a jar can’t be without a shelf. the default of EF here is cascade delete. for a `NULL` you would need an `int?`.',
    },
  },
  {
    kind: 'choice', id: 'tie-new-jar', idea: 'saving',
    question: { az: '`shelf` təzə yaradılıb, hələ saxlanmayıb. bankanı onunla necə əlaqələndirirsən?', en: '`shelf` is brand new and not saved yet. how do you tie a jar to it?' },
    options: [
      same('`shelf.Jars.Add(jar);`'),
      same('`jar.ShelfId = shelf.Id;`'),
      same('`jar.Id = shelf.Id;`'),
      same('`db.Jars.Include(shelf);`'),
    ],
    explanation: {
      az: 'saxlanmamış rəfin `Id`-si hələ 0-dır, onu köçürsən, 0 yazmış olarsan. obyektləri əlaqələndirsən, düz nömrəni EF `SaveChanges()` zamanı qoyur.',
      en: 'the `Id` of an unsaved shelf is still 0, so copying it would only copy a 0. if you tie the objects, EF puts in the right number during `SaveChanges()`.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-navigation', idea: 'one-to-many',
    question: { az: 'navigation property nədir?', en: 'what is a navigation property?' },
    options: [
      { az: 'bir entity-dən onunla əlaqəli entity-yə aparan property', en: 'a property that leads from one entity to a related one' },
      { az: 'cədvəlin primary key-i olan və özü artan property', en: 'the property that is the primary key and counts by itself' },
      { az: 'database-in ünvanını və parolunu saxlayan property', en: 'the property that keeps the address and the password of the database' },
    ],
    explanation: { az: '`order.Guest` bir obyektə, `guest.Orders` isə siyahıya aparır.', en: '`order.Guest` leads to one object, and `guest.Orders` leads to a list.' },
  },
  {
    kind: 'choice', id: 'k-fk-and-navigation', idea: 'one-to-many',
    question: { az: '`GuestId` ilə `Guest` nə ilə fərqlənir?', en: 'how do `GuestId` and `Guest` differ?' },
    options: [
      { az: '`GuestId` nömrədir, `Guest` isə obyektin özü', en: '`GuestId` is a number, `Guest` is the object itself' },
      { az: '`GuestId` obyektin özüdür, `Guest` onun adı', en: '`GuestId` is the object itself, `Guest` is its name' },
      { az: 'fərq yoxdur, ikisi də eyni sütunu göstərir', en: 'they don’t, both of them show the same column' },
    ],
    explanation: { az: 'nömrə sətirlə birlikdə həmişə gəlir, obyekt isə yalnız gətiriləndə, məsələn `Include` ilə.', en: 'the number always comes with the row, the object only when it is loaded, for example with an `Include`.' },
  },
  {
    kind: 'choice', id: 'k-include', idea: 'include',
    question: { az: '`Include` nə edir?', en: 'what does `Include` do?' },
    options: [
      { az: 'əlaqəli məlumatı da eyni sorğu ilə gətirir', en: 'it brings the related data along with the query' },
      { az: 'iki entity arasında təzə əlaqə yaradır', en: 'it creates a new relationship between two entities' },
      { az: 'cədvələ foreign key sütunu əlavə edir', en: 'it adds a foreign key column to the table' },
    ],
    explanation: { az: 'əlaqə class-larda onsuz da var. `Include` yalnız “onu da gətir” deyir, SQL-də bu, `JOIN`-dir.', en: 'the relationship is already there in the classes. `Include` only says “bring that too”, and in SQL this is a `JOIN`.' },
  },
  {
    kind: 'choice', id: 'k-many-to-many', idea: 'many-to-many',
    question: { az: 'many-to-many üçün niyə üçüncü cədvəl lazımdır?', en: 'why does many-to-many need a third table?' },
    options: [
      { az: 'bir foreign key yalnız bir sətri göstərə bilir', en: 'because one foreign key can only point to one row' },
      { az: 'database iki cədvəldən artıq saxlaya bilmir', en: 'because a database can’t hold more than two tables' },
      { az: 'EF hər sorğunun nəticəsini orada saxlayır', en: 'because EF keeps the result of every query there' },
    ],
    explanation: { az: 'ortadakı cədvəldə hər cütün öz sətri var, ona görə istənilən qədər cüt yazmaq olur.', en: 'in the table between them every pair has its own row, so there can be as many pairs as you like.' },
  },
]

// The mistake with the list: the steps and the class Guest right below them.
function listFile(list: string, prints: string) {
  const steps = newKamran + 'kamran.Orders.Add(new Order { Glasses = 2 });\nConsole.WriteLine(kamran.Orders.Count);\n'
  return csharp(program(steps, guestWith(list) + orderWith(required), sets), prints, (steps + guestWith(list)).trim())
}

export const lesson: Lesson = {
  mainIdea: {
    az: 'entity-lər bir-biri ilə navigation property vasitəsilə əlaqələnir, cədvəllərdə isə foreign key ilə. EF ikisini uyğunlaşdırır, amma əlaqəli məlumatı `Include` yazanda gətirir.',
    en: 'entities are tied together with navigation properties, and their tables with foreign keys. EF keeps the two in step, and brings the related data along when you write `Include`.',
  },
  opening: {
    cast: { left: 'dolma', behind: 'nergiz', right: 'xezri' },
    Props: LostOrdersProps,
    shots: [
      { seconds: 1.9, speaker: 'nergiz', text: { az: 'bu sifarişlərin adı hanı? kimindir?', en: 'these orders have no names! whose are they?' }, moods: { nergiz: 'shocked', dolma: 'sleepy', xezri: 'smug' } },
      { seconds: 1.8, speaker: 'xezri', text: { az: 'adları uçurdum. indi sürprizdir!', en: 'i blew the names away. now it’s a surprise!' }, moods: { xezri: 'happy', nergiz: 'furious', dolma: 'sleepy' } },
      { seconds: 1.3, speaker: 'dolma', text: { az: 'mənim.', en: 'mine.' }, moods: { dolma: 'smug', nergiz: 'calm', xezri: 'shocked' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'hamısı sənin ola bilməz, dolma!', en: 'they can’t all be yours, dolma!' }, moods: { nergiz: 'furious', dolma: 'loving', xezri: 'happy' } },
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'hər sifarişə qonağın nömrəsi və bir ip!', en: 'every order gets a guest number and a thread!' }, moods: { nergiz: 'smug', dolma: 'shocked', xezri: 'crying' } },
      { seconds: 1.5, speaker: 'xezri', text: { az: 'ipi də… çəkmək olar?', en: 'may i… pull the thread?' }, moods: { xezri: 'smug', nergiz: 'furious', dolma: 'asleep' } },
    ],
  },
  parts: [oneToMany, tie, include, manyToMany, cascade],
  mistakes: [
    {
      title: { az: 'boş siyahıya inanmaq', en: 'believing the empty list' },
      wrong: { language: 'csharp', code: 'var guest = db.Guests.First();\nif (guest.Orders.Count == 0)\n{\n    db.Guests.Remove(guest);\n    db.SaveChanges();\n}' },
      right: { language: 'csharp', code: 'var guest = db.Guests\n    .Include(g => g.Orders)\n    .First();\nif (guest.Orders.Count == 0)\n{\n    db.Guests.Remove(guest);\n    db.SaveChanges();\n}' },
      why: {
        az: '“sifarişi yoxdur, silək” deyirik, amma sifarişlər ola bilər, biz onları gətirməmişik. cascade delete ilə onlar da silinər. siyahıya baxan kod varsa, yuxarıda `Include` olmalıdır.',
        en: '“no orders, let’s delete the guest”. but the orders were only not loaded, and with cascade delete they would be deleted too. where code looks at the list, there has to be an `Include` above it.',
      },
    },
    {
      title: { az: 'siyahını `new` ilə başlatmamaq', en: 'not starting the list with `new`' },
      wrong: listFile('    public List<Order> Orders { get; set; }\n', 'Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.'),
      right: listFile(ordersLine, '1'),
      why: {
        az: 'property var, siyahının özü isə yoxdur: `Orders`-in dəyəri `null`-dur. compiler bunun üçün xəbərdarlıq edir, amma proqram işə düşür. boş siyahı ilə başlasan, `Add` işləyir.',
        en: 'there is a property but no list: `Orders` is `null`. the compiler warns you about it, but the program still starts. begin with an empty list, and `Add` works.',
      },
    },
    {
      title: { az: 'hər sifariş üçün təzə qonaq yaratmaq', en: 'making a new guest for every order' },
      wrong: quiet('db.Orders.Add(new Order\n    { Guest = new Guest { Name = "kamran" } });\ndb.Orders.Add(new Order\n    { Guest = new Guest { Name = "kamran" } });\ndb.SaveChanges();\nConsole.WriteLine(db.Guests.Count());\n', '2'),
      right: quiet(newKamran + 'db.Orders.Add(new Order { Guest = kamran });\ndb.Orders.Add(new Order { Guest = kamran });\ndb.SaveChanges();\nConsole.WriteLine(db.Guests.Count());\n', '1'),
      why: {
        az: 'EF ada baxmır: hər `new Guest` təzə sətirdir, ona görə iki kamran yarandı. qonaq artıq varsa, onu database-dən oxu (`First`, `Find`) və həmin obyektlə əlaqələndir.',
        en: 'EF does not look at the name: every `new Guest` is a new row, so now there are two kamrans. if the guest already exists, read them from the database (`First`, `Find`) and tie that object.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'one-to-many: foreign key “çox” tərəfdədir (`Order.GuestId`)', en: 'one-to-many: the foreign key is on the “many” side (`Order.GuestId`)' },
      { az: 'navigation property obyektə aparır, sütun olmur: `order.Guest`, `guest.Orders`', en: 'a navigation property leads to an object and is no column: `order.Guest`, `guest.Orders`' },
      { az: 'obyektləri əlaqələndir, nömrələri `SaveChanges()` özü yazır', en: 'tie the objects, and `SaveChanges()` writes the numbers' },
      { az: 'əlaqəli məlumat özü gəlmir: `Include(g => g.Orders)` yaz, bu, `JOIN`-dir', en: 'related data does not come by itself: write `Include(g => g.Orders)`, which is a `JOIN`' },
      { az: 'many-to-many: hər iki tərəfdə siyahı, ortada EF-in yaratdığı cədvəl', en: 'many-to-many: a list on both sides, and a table in between made by EF' },
      { az: '`int GuestId`: qonaq silinəndə sifarişlər də silinir. `int?`: `NULL` ola bilər', en: '`int GuestId`: delete the guest, and the orders go too. `int?`: it may be `NULL`' },
    ],
    example: { language: 'csharp', code: 'var guests = db.Guests\n    .Include(g => g.Orders)\n    .ToList();' },
  },
  game: {
    kind: 'bug',
    task: { az: 'kamran 5 stəkan içib, hesab isə 0 göstərir. səhv hansı sətirdədir?', en: 'kamran had 5 glasses, but the bill says 0. which line has the bug?' },
    example: { language: 'csharp', code: 'var guests = db.Guests.ToList();\nforeach (var guest in guests)\n{\n    int glasses = guest.Orders\n        .Sum(o => o.Glasses);\n    Console.WriteLine(guest.Name);\n    Console.WriteLine(glasses);\n}' },
    bugLine: 1,
    explanation: {
      az: 'cəm düz yazılıb, amma toplanası heç nə yoxdur: birinci sətir yalnız qonaqları gətirir, sifarişləri yox. boş siyahının cəmi 0-dır.',
      en: 'the sum is written correctly, but there is nothing to add up: the line at the top only brings the guests and not their orders. the sum of an empty list is 0.',
    },
    fixed: { language: 'csharp', code: 'var guests = db.Guests\n    .Include(g => g.Orders)\n    .ToList();\nforeach (var guest in guests)\n{\n    int glasses = guest.Orders\n        .Sum(o => o.Glasses);\n    Console.WriteLine(guest.Name);\n    Console.WriteLine(glasses);\n}' },
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: one-to-many relationships', url: 'https://learn.microsoft.com/en-us/ef/core/modeling/relationships/one-to-many' },
    { title: 'Microsoft Learn: many-to-many relationships', url: 'https://learn.microsoft.com/en-us/ef/core/modeling/relationships/many-to-many' },
    { title: 'Microsoft Learn: eager loading (Include)', url: 'https://learn.microsoft.com/en-us/ef/core/querying/related-data/eager' },
    { title: 'Microsoft Learn: cascade delete', url: 'https://learn.microsoft.com/en-us/ef/core/saving/cascade-delete' },
  ],
}
