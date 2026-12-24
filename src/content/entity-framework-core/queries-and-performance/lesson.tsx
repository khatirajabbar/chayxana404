import type { Lesson, LocalizedText, Part, Question } from '../../types'
import { csharp, drinkClass, program, programThatCounts, programWithSql } from '../teaHouse'
import {
  AllWrittenDown, ChangeNotSeen, EveryColumn, FourTrips, GlassByGlassProps, HalfAndHalf, HundredTrips, NoTrip, NothingWrittenDown,
  OneFullTray, OneTrip, OneTripTwoLooks, OnlyANumber, OnlyNames, PickedAtHome, PickedInTheCellar, TwoColumns, TwoTrips, WithLimit,
  WithOrder, WithWhere,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// ---- the folded beginning: a full cellar, or guests with orders ----

const drinks = ['Drink Drinks']
const thousandDrinks = `for (int i = 0; i < 1000; i++)
{
    db.Drinks.Add(new Drink
        { Name = "drink " + i, Price = i % 10 + 1 });
}
db.SaveChanges();
db.ChangeTracker.Clear();
`
const guestSets = ['Guest Guests', 'Order Orders']
const guestClasses = `
class Guest
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public List<Order> Orders { get; set; }
        = new List<Order>();
}

class Order
{
    public int Id { get; set; }
    public int Glasses { get; set; }
    public int GuestId { get; set; }
    public Guest? Guest { get; set; }
}
`
const saveGuest = (name: string, glasses: string) => `    var guest = new Guest { Name = ${name} };
    guest.Orders.Add(new Order { Glasses = ${glasses} });
    guest.Orders.Add(new Order { Glasses = 1 });
    db.Guests.Add(guest);
`
const threeGuests = `var names = new List<string> { "lale", "samo", "noxud" };
foreach (var name in names)
{
${saveGuest('name', '2')}}
db.SaveChanges();
db.ChangeTracker.Clear();
`
const hundredGuests = `for (int i = 0; i < 100; i++)
{
${saveGuest('"guest " + i', '2')}}
db.SaveChanges();
db.ChangeTracker.Clear();
`

const reset = 'db.Queries = 0;\n\n'
// Counts the queries.
const counted = (steps: string, prints: string) => csharp(programThatCounts(thousandDrinks + reset + steps, drinkClass, drinks), prints, steps.trim())
const countedGuests = (steps: string, prints: string, guests = threeGuests) =>
  csharp(programThatCounts(guests + reset + steps, guestClasses, guestSets), prints, steps.trim())
// Shows what the context has read.
const quiet = (steps: string, prints: string, more = '') => csharp(program(thousandDrinks + '\n' + steps, more + drinkClass, drinks), prints, steps.trim())
const read = '\nvar read = db.ChangeTracker.Entries();\nConsole.WriteLine(read.Count());\n'

const recipeDrink = drinkClass.replace('Price { get; set; }\n', 'Price { get; set; }\n    public string Recipe { get; set; } = "";\n')
// Prints the SQL of a query without sending it.
const sqlOf = (query: string, prints: string, drink = drinkClass) => {
  const steps = `var query = ${query};\nConsole.WriteLine(query.ToQueryString());\n`
  return csharp(program(steps, drink, drinks), prints, steps.trim())
}
// Prints the SQL that is really sent.
const sent = (steps: string, prints: string, drink = drinkClass) =>
  csharp(programWithSql('db.ShowSql = true;\n' + steps, drink, drinks), prints, steps.trim())

const whenItRuns: Part = {
  title: { az: 'sorğu nə vaxt gedir?', en: 'when is the query sent?' },
  paragraphs: [
    {
      az: '`db.Drinks.Where(...)` yazmaq hələ database-ə getmək deyil. bu, yazılmış, amma göndərilməmiş sifarişdir. EF onu yalnız cavab lazım olanda göndərir: `foreach`, `ToList()`, `First()`, `Count()`. LINQ dərsindəki deferred execution budur.',
      en: 'writing `db.Drinks.Where(...)` does not go to the database yet. it is an order that is written but not sent. EF only sends it when you need the answer: with `foreach`, `ToList()`, `First()` or `Count()`. this is the deferred execution from the LINQ lesson.',
    },
    {
      az: 'indi bunun qiyməti də var: hər göndəriş database-ə bir yoldur, server başqa kompüterdədirsə, həm də şəbəkə ilə. eyni sorğudan iki dəfə cavab istəsən, iki dəfə gedir. cavab bir neçə dəfə lazımdırsa, bir dəfə `ToList()` yaz.',
      en: 'now it also has a cost: every time is a trip to the database, and over the network if the server is another computer. ask the same query for an answer twice, and it goes twice. if you need the answer several times, write `ToList()` once.',
    },
    {
      az: 'misallarda 1000 içməli var, 200-ünün qiyməti 3-dən azdır. onları yazan sətirlər “bütün fayl”-dadır. `db.Queries` bizim öz sayğacımızdır: EF hər SQL göndərəndə `LogTo` onu bir vahid artırır.',
      en: 'the examples have 1000 drinks, and 200 of them have a price below 3. the lines that save them are in “the whole file”. `db.Queries` is a counter of our own: every time EF sends some SQL, `LogTo` adds one to it.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma nə vaxt oyanıb anbara gedir?', en: 'when does dolma wake up and go to the cellar?' },
  choices: [
    {
      label: { az: 'yalnız `Where`', en: 'only `Where`' },
      mood: 'asleep',
      says: { az: 'xrr.', en: 'zzz.' },
      example: counted('var cheap = db.Drinks\n    .Where(d => d.Price < 3);\n\nConsole.WriteLine(db.Queries);\n', '0'),
      meaning: {
        az: 'sıfır sorğu. `cheap` cavab deyil, sualın özüdür. cavab istəyən olmayıb.',
        en: 'zero queries. `cheap` is not the answer, it is the question. nobody has asked for the answer yet.',
      },
      Picture: NoTrip,
    },
    {
      label: { az: '`ToList()` ilə', en: 'with `ToList()`' },
      mood: 'happy',
      says: { az: 'gətirdim.', en: 'done.' },
      example: counted('var cheap = db.Drinks\n    .Where(d => d.Price < 3)\n    .ToList();\n\nConsole.WriteLine(db.Queries);\n', '1'),
      meaning: {
        az: '`ToList()` sorğunu göndərdi və 200 içməlini siyahıya yığdı. `cheap` indi adi `List<Drink>`-dir.',
        en: '`ToList()` sent the query and put the 200 drinks into a list. `cheap` is now an ordinary `List<Drink>`.',
      },
      Picture: OneTrip,
    },
    {
      label: { az: 'iki dəfə soruş', en: 'ask twice' },
      mood: 'sleepy',
      says: { az: 'yenə?', en: 'again?' },
      example: counted('var cheap = db.Drinks\n    .Where(d => d.Price < 3);\n\nConsole.WriteLine(cheap.Count());\nConsole.WriteLine(cheap.Count());\nConsole.WriteLine(db.Queries);\n', '200\n200\n2'),
      meaning: {
        az: 'eyni sual, eyni cavab, iki yol. `cheap` cavabı yadda saxlamır, hər `Count()` yeni SQL göndərir.',
        en: 'the same question, the same answer, two trips. `cheap` does not remember the answer, and every `Count()` sends new SQL.',
      },
      Picture: TwoTrips,
    },
    {
      label: { az: '`ToList()`, sonra iki dəfə', en: '`ToList()`, then twice' },
      mood: 'smug',
      says: { az: 'buradadır.', en: 'here.' },
      example: counted('var cheap = db.Drinks\n    .Where(d => d.Price < 3)\n    .ToList();\n\nConsole.WriteLine(cheap.Count);\nConsole.WriteLine(cheap.Count);\nConsole.WriteLine(db.Queries);\n', '200\n200\n1'),
      meaning: {
        az: 'bir yol. mötərizəsiz `Count` siyahının öz sayıdır, database-ə getmir. əvəzində siyahı köhnələ bilər: bu arada başqası içməli əlavə etsə, onu görmürsən.',
        en: 'one trip. `Count` without brackets is the count of the list, it does not go to the database. the price for that: the list can get old. if somebody adds a drink in the meantime, you don’t see it.',
      },
      Picture: OneTripTwoLooks,
    },
  ],
}

const seeTheSql: Part = {
  title: { az: 'SQL-ə bax, təxmin etmə', en: 'look at the SQL, don’t guess' },
  paragraphs: [
    {
      az: 'sorğuya hər yeni LINQ addımı SQL-ə bir hissə artırır: `Where`-dən `WHERE` yaranır, `OrderBy`-dan isə `ORDER BY`. neçə addım yazsan da, axırda bir SQL gedir.',
      en: 'every LINQ step that you add puts one more piece into the SQL: a `Where` becomes `WHERE`, an `OrderBy` becomes `ORDER BY`. however many steps you write, one piece of SQL is sent at the end.',
    },
    {
      az: 'onu görməyin iki yolu var. `ToQueryString()` sorğunun SQL-ini mətn kimi verir, göndərmir. `LogTo` (CRUD dərsindəki) isə həqiqətən göndərilən hər SQL-i göstərir, `Count()`-un SQL-ini də.',
      en: 'there are two ways to see it. `ToQueryString()` gives you the SQL of a query as text and does not send it. `LogTo` (from the CRUD lesson) shows every piece of SQL that is really sent, the one of a `Count()` too.',
    },
    {
      az: 'proqram yavaşdırsa, bununla başla: neçə sorğu gedir və hər biri nə istəyir?',
      en: 'if a program is slow, start here: how many queries are sent, and what does each of them ask for?',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə sifariş kağızına addımlar əlavə edir:', en: 'lalə adds steps to the order slip:' },
  choices: [
    {
      label: same('`Where`'),
      mood: 'calm',
      says: { az: 'yalnız ucuzları. yazdım.', en: 'only the cheap ones. got it.' },
      example: sqlOf('db.Drinks\n    .Where(d => d.Price < 3)', 'SELECT "d"."Id", "d"."Name", "d"."Price"\nFROM "Drinks" AS "d"\nWHERE "d"."Price" < 3'),
      meaning: {
        az: 'süzməni database edir: yalnız uyğun sətirlər yola çıxır.',
        en: 'the database does the filtering: only the rows that fit are sent.',
      },
      Picture: WithWhere,
    },
    {
      label: same('`+ OrderBy`'),
      mood: 'happy',
      says: { az: 'əlifba ilə olsun, zəhmət olmasa!', en: 'by the alphabet, please!' },
      example: sqlOf('db.Drinks\n    .Where(d => d.Price < 3)\n    .OrderBy(d => d.Name)', 'SELECT "d"."Id", "d"."Name", "d"."Price"\nFROM "Drinks" AS "d"\nWHERE "d"."Price" < 3\nORDER BY "d"."Name"'),
      meaning: {
        az: 'bir sətir C#, bir sətir SQL. sıralamanı da database edir.',
        en: 'one more line of C#, one more line of SQL. the database does the sorting too.',
      },
      Picture: WithOrder,
    },
    {
      label: same('`+ Take(3)`'),
      mood: 'smug',
      says: { az: 'üçü bəsdir. anbarı daşımırıq.', en: 'three will do. we are not moving the cellar.' },
      example: sqlOf('db.Drinks\n    .Where(d => d.Price < 3)\n    .OrderBy(d => d.Name)\n    .Take(3)', '.param set @p 3\n\nSELECT "d"."Id", "d"."Name", "d"."Price"\nFROM "Drinks" AS "d"\nWHERE "d"."Price" < 3\nORDER BY "d"."Name"\nLIMIT @p'),
      meaning: {
        az: '`Take(3)` SQL-də `LIMIT`-ə çevrilir: 200 yox, ən çoxu 3 sətir gəlir. `@p` parametrdir, dəyəri yuxarıdakı `.param` sətrindədir. böyük siyahını ekrana belə hissə-hissə çıxarırlar.',
        en: '`Take(3)` becomes a `LIMIT`: at most 3 rows come, not 200. `@p` is a parameter, its value is in the `.param` line above it. this is how a long list is shown page by page.',
      },
      Picture: WithLimit,
    },
    {
      label: same('`Count(...)`'),
      mood: 'loving',
      says: { az: 'daşıma, say! bir rəqəm gətir.', en: 'don’t carry them, count them! bring me a number.' },
      example: sent('int cheap = db.Drinks\n    .Count(d => d.Price < 3);\n', 'SELECT COUNT(*)\nFROM "Drinks" AS "d"\nWHERE "d"."Price" < 3'),
      meaning: {
        az: '`Count` sorğunu elə orada göndərir və `int` qaytarır, ona görə SQL-i `LogTo` ilə göstərdik (sətirləri “bütün fayl”-dadır). içməlilər gəlmir, database sayır və bir rəqəm göndərir.',
        en: '`Count` sends the query right there and returns an `int`, so we show the SQL with `LogTo` (its lines are in “the whole file”). no drinks are sent: the database counts them and answers with one number.',
      },
      Picture: OnlyANumber,
    },
  ],
}

const queryOrList: Part = {
  title: { az: 'sorğu, yoxsa siyahı? kim süzür?', en: 'a query or a list? who does the filtering?' },
  paragraphs: [
    {
      az: '`db.Drinks`-ə yazdığın `Where` sənə `IQueryable<Drink>` qaytarır: hələ göndərilməmiş sorğu. ona yazdığın addım SQL-ə düşür. `ToList()`-dən sonra isə əlində `List<Drink>` var, yəni yaddaşdakı obyektlər. ondan sonrakı `Where` C#-da işləyir.',
      en: 'a `Where` on `db.Drinks` gives you an `IQueryable<Drink>`: a query that was not sent yet. a step that you add to it goes into the SQL. after `ToList()` you have a `List<Drink>`, which means objects in memory. a `Where` after that runs in C#.',
    },
    {
      az: 'dəyişənin və ya method-un parametrinin tipini `IEnumerable<Drink>` yazsan da belə olur: C# onun sorğu olduğunu görmür, bütün sətirlər gəlir və `Where` C#-da işləyir.',
      en: 'the same happens if you give a variable or a method parameter the type `IEnumerable<Drink>`: C# does not see that it is a query, all the rows are fetched, and the `Where` runs in C#.',
    },
    {
      az: 'cavab eyni çıxır, ona görə səhvi görmək çətindir. fərq yoldadır: süzməni database etsə, 200 sətir gəlir, sən etsən, 1000-i də gəlir, 800-ünü atırsan.',
      en: 'the answer is the same, so the mistake is hard to see. the difference is on the road: if the database filters, 200 rows are sent. if you do it, all 1000 are sent, and you throw 800 away.',
    },
    {
      az: '`ChangeTracker.Entries()` context-in izlədiyi obyektlərdir. onların sayı burada neçə sətir oxunduğunu göstərir.',
      en: '`ChangeTracker.Entries()` are the objects that the context tracks. here their number tells us how many rows were read.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxuda 3 manatdan ucuz içməlilər lazımdır:', en: 'noxud needs the drinks below 3 manat:' },
  choices: [
    {
      label: { az: '`Where`, sonra `ToList`', en: '`Where`, then `ToList`' },
      mood: 'happy',
      says: { az: 'iki yüzü yola sığdı. heç birini yemədim!', en: 'two hundred, carried home. i ate none!' },
      example: quiet('var cheap = db.Drinks\n    .Where(d => d.Price < 3)\n    .ToList();\nConsole.WriteLine(cheap.Count);\n' + read, '200\n200'),
      meaning: {
        az: '200 lazım idi, 200 oxundu. şərt SQL-dədir.',
        en: 'we needed 200 and read 200. the condition is in the SQL.',
      },
      Picture: PickedInTheCellar,
    },
    {
      label: { az: '`ToList`, sonra `Where`', en: '`ToList`, then `Where`' },
      mood: 'crying',
      says: { az: 'bütün anbarı belimdə gətirmişəm!', en: 'i carried the whole cellar on my back!' },
      example: quiet('var cheap = db.Drinks\n    .ToList()\n    .Where(d => d.Price < 3);\nConsole.WriteLine(cheap.Count());\n' + read, '200\n1000'),
      meaning: {
        az: 'iki sətrin yeri dəyişdi, cavab eyni qaldı, amma 1000 sətir oxundu. bir milyon sətirlik cədvəldə bir milyon olardı.',
        en: 'two lines changed places. the answer is the same, but 1000 rows were read. in a table with a million rows it would be a million.',
      },
      Picture: PickedAtHome,
    },
    {
      label: { az: '`IEnumerable` tipi ilə', en: 'with the type `IEnumerable`' },
      mood: 'shocked',
      says: { az: 'mən ki `ToList` yazmamışdım!', en: 'but i never wrote `ToList`!' },
      example: quiet('IEnumerable<Drink> all = db.Drinks;\nvar cheap = all\n    .Where(d => d.Price < 3);\nConsole.WriteLine(cheap.Count());\n' + read, '200\n1000'),
      meaning: {
        az: '`IEnumerable<Drink>` “bir-bir keçə biləcəyin içməlilər” deməkdir, sorğu olduğu bu tipdə görünmür. compiler ona görə C#-dakı `Where`-i seçir. method-un parametri belə yazılanda da eyni şey olur. `var` və ya `IQueryable<Drink>` yaz.',
        en: '`IEnumerable<Drink>` means “drinks that you can go through”, and the type no longer says that this is a query. so the compiler picks the `Where` of C#. the same happens when a method has a parameter of this type. write `var` or `IQueryable<Drink>`.',
      },
      Picture: PickedAtHome,
    },
    {
      label: { az: 'öz method-unla', en: 'with your own method' },
      mood: 'smug',
      says: { az: 'kobud işi anbar görsün, dadına mən baxım.', en: 'the cellar does the heavy work, i do the tasting.' },
      example: quiet('var good = db.Drinks\n    .Where(d => d.Price < 3)\n    .AsEnumerable()\n    .Where(d => Taste.IsGood(d));\nConsole.WriteLine(good.Count());\n' + read, '100\n200', `
class Taste
{
    public static bool IsGood(Drink drink)
    {
        return drink.Price == 2;
    }
}
`),
      meaning: {
        az: '`IsGood`-u özümüz yazmışıq, database onu tanımır. birbaşa `Where`-ə yazsan, EF xəta verir: “could not be translated”. ona görə əvvəl SQL bacardığını süzür, `AsEnumerable()`-dan sonra C# davam edir. 200 sətir oxundu, 1000 yox.',
        en: '`IsGood` is our own method, and the database does not know it. if you put it straight into the query, EF fails with “could not be translated”. so SQL first filters what it can, and after `AsEnumerable()` C# goes on. 200 rows were read, not 1000.',
      },
      Picture: HalfAndHalf,
    },
  ],
}

const loop = (list: string, sum: string, after = '') =>
  `var guests = db.Guests${list};\nforeach (var guest in guests)\n{\n    int glasses = ${sum}\n        .Sum(o => o.Glasses);\n${after}}\n`
const askInside = 'db.Orders\n        .Where(o => o.GuestId == guest.Id)'
const printGuest = '    Console.WriteLine($"{guest.Name} {glasses}");\n'

const nPlusOne: Part = {
  title: { az: 'N+1: döngünün içindəki sorğu', en: 'N+1: a query inside a loop' },
  paragraphs: [
    {
      az: 'qonaqları gətirirsən, sonra döngüdə hər qonağın sifarişlərini ayrıca soruşursan. qonaqlar üçün 1 sorğu, sonra hər qonağa bir sorğu: N qonaqda N+1. buna N+1 problemi deyilir.',
      en: 'you fetch the guests, and then inside a loop you ask for the orders of each guest. that is 1 query for the guests and then one for every guest: N+1 for N guests. this is called the N+1 problem.',
    },
    {
      az: 'öz kompüterində üç qonaqla heç nə hiss olunmur. qonaqlar çoxaldıqca sorğular da çoxalır, hər biri ayrıca yoldur.',
      en: 'on your own computer with three guests you notice nothing. but with more guests there are more queries, and each one is a trip of its own.',
    },
    {
      az: 'həlli: nə lazım olduğunu əvvəldən de. `Include` ilə sifarişlər qonaqlarla bir sorğuda gəlir. burada hər qonağın iki sifarişi var, cəmi 3 stəkan.',
      en: 'the way out: say in advance what you need. with `Include` the orders come in the same query as the guests. here every guest has two orders, 3 glasses in total.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri hər qonağın hesabı üçün anbara uçur:', en: 'xəzri flies to the cellar for every guest’s bill:' },
  choices: [
    {
      label: { az: 'döngüdə soruş, 3 qonaq', en: 'ask in the loop, 3 guests' },
      mood: 'happy',
      says: { az: 'dörd dəfə uçdum. vıııj! əla hava!', en: 'i flew four times. whoosh! lovely weather!' },
      example: countedGuests(loop('.ToList()', askInside, printGuest) + 'Console.WriteLine(db.Queries);\n', 'lale 3\nsamo 3\nnoxud 3\n4'),
      meaning: {
        az: 'qonaqlar üçün 1, sonra lalə, samo və noxud üçün bir-bir: 4 sorğu. cavab düzdür, ona görə heç kim şübhələnmir.',
        en: '1 for the guests, then one each for lale, samo and noxud: 4 queries. the answer is right, so nobody gets suspicious.',
      },
      Picture: FourTrips,
    },
    {
      label: { az: 'döngüdə soruş, 100 qonaq', en: 'ask in the loop, 100 guests' },
      mood: 'crying',
      says: { az: 'yüz bir… küləyin də nəfəsi var axı…', en: 'a hundred and one… even the wind runs out of breath…' },
      example: countedGuests(loop('.ToList()', askInside) + 'Console.WriteLine(db.Queries);\n', '101', hundredGuests),
      meaning: {
        az: 'kod eynidir, yalnız qonaqlar çoxdur: 101 sorğu. problem kodda yox, məlumat artanda üzə çıxır.',
        en: 'the same code, only more guests: 101 queries. you don’t see the problem in the code, it shows up when the data grows.',
      },
      Picture: HundredTrips,
    },
    {
      label: same('`Include`'),
      mood: 'smug',
      says: { az: 'bir uçuş, dolu padnos. mən dahiyəm.', en: 'one flight, a full tray. i am a genius.' },
      example: countedGuests(loop('\n    .Include(g => g.Orders)\n    .ToList()', 'guest.Orders', printGuest) + 'Console.WriteLine(db.Queries);\n', 'lale 3\nsamo 3\nnoxud 3\n1'),
      meaning: {
        az: '1 sorğu: sifarişlər `JOIN` ilə bir yerdə gəldi. döngüdəki `guest.Orders` artıq yaddaşdakı siyahıdır. 100 qonaqda da 1 sorğu olardı.',
        en: '1 query: the orders came along with a `JOIN`. inside the loop `guest.Orders` is a list in memory now. with 100 guests it would still be 1 query.',
      },
      Picture: OneFullTray,
    },
  ],
}

const onlyNeeded: Part = {
  title: { az: 'yalnız lazım olan sütunlar', en: 'only the columns you need' },
  paragraphs: [
    {
      az: '`ToList()` entity-nin bütün sütunlarını gətirir. ekrana yalnız ad yazacaqsansa, uzun `Recipe` mətni boş yerə yol gəlir. `Select` ilə nə lazım olduğunu deyirsən, SQL də yalnız onu istəyir.',
      en: '`ToList()` brings all the columns of the entity. if you only show the name, the long text in `Recipe` travels for nothing. with `Select` you say what you need, and the SQL asks only for that.',
    },
    {
      az: 'bir neçə sütun üçün `new { d.Name, d.Price }` yazılır. bu, anonymous type-dır: adı olmayan balaca class, C# onu özü düzəldir, property-ləri `Name` və `Price` olur.',
      en: 'for several columns you write `new { d.Name, d.Price }`. this is an anonymous type: a small class without a name that C# makes for you, with the properties `Name` and `Price`.',
    },
    {
      az: 'belə nəticə entity deyil, yalnız oxumaq üçündür. dəyişib saxlamaq istəyirsənsə, entity-ni gətir.',
      en: 'a result like this is not an entity, it is only for reading. if you want to change and save something, fetch the entity.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz menyuya içməlilərin adını yazır:', en: 'nərgiz writes the names of the drinks on the menu:' },
  choices: [
    {
      label: { az: 'bütün entity', en: 'the whole entity' },
      mood: 'shocked',
      says: { az: 'bir ad istədim, resept kitabı gəldi!', en: 'i asked for a name and got the cookbook!' },
      example: sqlOf('db.Drinks', 'SELECT "d"."Id", "d"."Name", "d"."Price", "d"."Recipe"\nFROM "Drinks" AS "d"', recipeDrink),
      meaning: {
        az: 'dörd sütun gəlir. `Recipe` hər içməli üçün uzun mətndir, menyuya isə düşmür.',
        en: 'four columns are sent. `Recipe` is a long text for every drink, and it is not even on the menu.',
      },
      Picture: EveryColumn,
    },
    {
      label: same('`Select(d => d.Name)`'),
      mood: 'happy',
      says: { az: 'ad. yalnız ad. gözəldir!', en: 'the name. only the name. beautiful!' },
      example: sqlOf('db.Drinks\n    .Select(d => d.Name)', 'SELECT "d"."Name"\nFROM "Drinks" AS "d"', recipeDrink),
      meaning: {
        az: 'bir sütun. `ToList()` yazsan, `List<string>` alarsan: adların siyahısı.',
        en: 'one column. add `ToList()` and you get a `List<string>`, a list of names.',
      },
      Picture: OnlyNames,
    },
    {
      label: { az: 'ad və qiymət', en: 'name and price' },
      mood: 'loving',
      says: { az: 'ad solda, qiymət sağda. menyu hazırdır!', en: 'name on the left, price on the right. a menu!' },
      example: sqlOf('db.Drinks\n    .Select(d => new { d.Name, d.Price })', 'SELECT "d"."Name", "d"."Price"\nFROM "Drinks" AS "d"', recipeDrink),
      meaning: {
        az: 'iki sütun. nəticədə hər elementin `Name` və `Price` property-si var, `Recipe`-si isə yoxdur.',
        en: 'two columns. every element of the result has a `Name` and a `Price`, but no `Recipe`.',
      },
      Picture: TwoColumns,
    },
    {
      label: { az: '`ToList`, sonra `Select`', en: '`ToList`, then `Select`' },
      mood: 'furious',
      says: { az: 'kitab yenə gəldi! gec dedik!', en: 'the cookbook again! we said it too late!' },
      example: sent('var names = db.Drinks\n    .ToList()\n    .Select(d => d.Name);\n', 'SELECT "d"."Id", "d"."Name", "d"."Price", "d"."Recipe"\nFROM "Drinks" AS "d"', recipeDrink),
      meaning: {
        az: '`ToList()` sorğunu artıq göndərib, dörd sütun da gəlib. `Select` yaddaşdakı siyahıdan ad götürür. `Where`-dəki kimi: əvvəl nə istədiyini de, `ToList()` axırda olsun.',
        en: '`ToList()` has already sent the query, with all four columns. `Select` only takes the names from a list in memory. it is the same as with `Where`: first say what you want, and put `ToList()` at the end.',
      },
      Picture: EveryColumn,
    },
  ],
}

const oneTea = 'db.Drinks.Add(new Drink { Name = "tea", Price = 2 });\ndb.SaveChanges();\ndb.ChangeTracker.Clear();\n\n'
const noTracking: Part = {
  title: { az: '`AsNoTracking`: yalnız oxuyuram', en: '`AsNoTracking`: i am only reading' },
  paragraphs: [
    {
      az: 'CRUD dərsindən bilirsən: EF oxuduğu entity-ləri izləyir ki, `SaveChanges()` dəyişikliyi tapsın. bunun üçün hər obyektin ilk halını da yadda saxlayır. siyahını yalnız göstərirsənsə, bu iş boşunadır.',
      en: 'you know from the CRUD lesson that EF tracks the entities it reads, so that `SaveChanges()` can find a change. for this it also remembers how every object looked at first. if you only show the list, that work is for nothing.',
    },
    {
      az: '`AsNoTracking()` “izləmə, yalnız oxuyuram” deməkdir. SQL eyni qalır, dəyişən yaddaşdakı işdir. Microsoft-un sənədində belə yazılıb: gətirdiyin entity-ləri dəyişməyəcəksənsə, bunu işlət.',
      en: '`AsNoTracking()` means “don’t track, i am only reading”. the SQL stays the same, what changes is the work in memory. the Microsoft docs say: if you are not going to change the entities that you fetch, use it.',
    },
    {
      az: 'əksi də düzdür: dəyişib saxlayacaqsansa, onu yazma. izlənməyən obyektin dəyişikliyini `SaveChanges()` görmür. bir fərq də var: eyni sətir nəticədə iki dəfə gəlsə, izləyəndə bir obyekt olur, `AsNoTracking()` ilə iki ayrı obyekt.',
      en: 'it also works the other way round: if you want to change and save, leave it out. `SaveChanges()` does not see a change in an object that is not tracked. one more difference: if the same row comes twice in a result, you get one object with tracking and two separate objects with `AsNoTracking()`.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo 1000 içməlini oxuyur. dəftərinə yazsın?', en: 'samo reads 1000 drinks. should they go into the notebook?' },
  choices: [
    {
      label: { az: 'adi sorğu', en: 'an ordinary query' },
      mood: 'sleepy',
      says: { az: 'min içməli. mini də dəftərdə. qolum ağrıdı.', en: 'a thousand drinks, all in my notebook. my arm hurts.' },
      example: quiet('var all = db.Drinks.ToList();\nConsole.WriteLine(all.Count);\n' + read, '1000\n1000'),
      meaning: {
        az: '1000 obyekt gəldi, 1000-i də izlənir. dəyişəcəksənsə, bu lazımdır.',
        en: '1000 objects came, and all 1000 are tracked. you need this if you are going to change them.',
      },
      Picture: AllWrittenDown,
    },
    {
      label: same('`AsNoTracking()`'),
      mood: 'happy',
      says: { az: 'oxudum, yazmadım. yüngüləm!', en: 'read them, wrote down nothing. i feel light!' },
      example: quiet('var all = db.Drinks\n    .AsNoTracking()\n    .ToList();\nConsole.WriteLine(all.Count);\n' + read, '1000\n0'),
      meaning: {
        az: 'eyni 1000 içməli, izlənən isə 0-dır. yalnız göstərmək üçün belə yaxşıdır.',
        en: 'the same 1000 drinks, but 0 of them are tracked. good for a list that you only show.',
      },
      Picture: NothingWrittenDown,
    },
    {
      label: { az: 'dəyiş və saxla', en: 'change and save' },
      mood: 'shocked',
      says: { az: 'üç dedin? dəftərdə belə şey yoxdur.', en: 'three, you said? not in my notebook.' },
      example: csharp(
        program(oneTea + 'var tea = db.Drinks\n    .AsNoTracking()\n    .First();\ntea.Price = 3;\ndb.SaveChanges();\n\nConsole.WriteLine(db.Drinks.First().Price);\n', drinkClass, drinks),
        '2',
        'var tea = db.Drinks\n    .AsNoTracking()\n    .First();\ntea.Price = 3;\ndb.SaveChanges();\n\nConsole.WriteLine(db.Drinks.First().Price);',
      ),
      meaning: {
        az: 'çay 2 manat idi, 3 yazdıq, database-də yenə 2-dir. xəta da yoxdur. context `tea`-ni izləmir, ona görə `SaveChanges()` yazmağa heç nə tapmadı.',
        en: 'the tea was 2 manat, we wrote 3, and the database still says 2. there is no error either. the context does not track `tea`, so `SaveChanges()` found nothing to write.',
      },
      Picture: ChangeNotSeen,
    },
    {
      label: { az: '`Select` ilə ad', en: 'names with `Select`' },
      mood: 'calm',
      says: { az: 'ad dəftərə yazılmır. o, içməli deyil.', en: 'a name does not go in the book. it is no drink.' },
      example: quiet('var names = db.Drinks\n    .Select(d => d.Name)\n    .ToList();\nConsole.WriteLine(names.Count);\n' + read, '1000\n0'),
      meaning: {
        az: 'gələnlər `string`-dir, entity deyil, ona görə izlənən heç nə yoxdur. burada `AsNoTracking()` yazmağa ehtiyac qalmır.',
        en: 'what came are `string`s and not entities, so there is nothing to track. you don’t need `AsNoTracking()` here.',
      },
      Picture: NothingWrittenDown,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'count-queries', idea: 'when',
    example: counted('// db.Queries counts the SQL that is sent\nvar dear = db.Drinks\n    .Where(d => d.Price > 8);\nvar sorted = dear.OrderBy(d => d.Name);\nvar list = sorted.ToList();\n\nConsole.WriteLine(db.Queries);\n', '1'),
    explanation: {
      az: '`Where` və `OrderBy` yalnız sorğunu qurur. onu `ToList()` göndərir, hər ikisi bir SQL-də gedir.',
      en: '`Where` and `OrderBy` only build the query. `ToList()` sends it, with both of them in one piece of SQL.',
    },
  },
  {
    kind: 'output', id: 'first-and-count', idea: 'when',
    example: counted('// db.Queries counts the SQL that is sent\nvar dear = db.Drinks\n    .Where(d => d.Price > 8);\nvar first = dear.First();\nint many = dear.Count();\nvar list = dear.ToList();\n\nConsole.WriteLine(db.Queries);\n', '3'),
    explanation: {
      az: '`First()`, `Count()` və `ToList()` cavab istəyir, hərəsi öz sorğusunu göndərir. `dear` cavabı yadda saxlamır.',
      en: '`First()`, `Count()` and `ToList()` each want an answer, and each sends its own query. `dear` does not remember an answer.',
    },
  },
  {
    kind: 'choice', id: 'rows-sent', idea: 'list',
    question: {
      az: '`Cakes` cədvəlində 500 tort var, 20-si şokoladlıdır. bu kod database-dən neçə sətir gətirir?',
      en: 'the table `Cakes` has 500 cakes, and 20 of them are chocolate cakes. how many rows does this code bring from the database?',
    },
    example: { language: 'csharp', code: 'var cakes = db.Cakes.ToList();\nvar dark = cakes\n    .Where(c => c.Taste == "chocolate")\n    .ToList();' },
    options: [same('500'), same('20'), same('520'), same('480')],
    explanation: {
      az: '`db.Cakes.ToList()` cədvəlin hamısını gətirir. sonrakı `Where` yaddaşdakı siyahıda işləyir və database-ə getmir.',
      en: '`db.Cakes.ToList()` brings the whole table. the `Where` after it works on the list in memory and does not go to the database.',
    },
  },
  {
    kind: 'choice', id: 'parameter-type', idea: 'list',
    question: {
      az: 'bu method-da `Where` harada işləyir?',
      en: 'where does the `Where` in this method run?',
    },
    example: { language: 'csharp', code: 'int CountDear(IEnumerable<Cake> cakes)\n{\n    return cakes\n        .Where(c => c.Price > 20)\n        .Count();\n}\n\nint dear = CountDear(db.Cakes);' },
    options: [
      { az: 'C#-da: bütün tortlar gəlir, sonra süzülür', en: 'in C#: all cakes are fetched and then filtered' },
      { az: 'database-də: şərt SQL-ə `WHERE` kimi düşür', en: 'in the database: it becomes a `WHERE` in the SQL' },
      { az: 'heç yerdə: `ToList()` olmadan işləmir', en: 'nowhere: without `ToList()` it does not run' },
      { az: 'database-də, amma hər tort üçün ayrıca', en: 'in the database, but once for every cake' },
    ],
    explanation: {
      az: 'parametrin tipi `IEnumerable<Cake>`-dir, sorğu olduğu görünmür, C#-ın `Where`-i seçilir. `IQueryable<Cake>` yazılsaydı, şərt SQL-ə düşərdi.',
      en: 'the type of the parameter is `IEnumerable<Cake>`, which does not say that this is a query, so the `Where` of C# is used. with `IQueryable<Cake>` the condition would go into the SQL.',
    },
  },
  {
    kind: 'choice', id: 'how-many-queries', idea: 'n-plus-one',
    question: {
      az: '`Tables` cədvəlində 20 masa var. bu kod neçə sorğu göndərir?',
      en: 'there are 20 rows in `Tables`. how many queries does this code send?',
    },
    example: { language: 'csharp', code: 'var tables = db.Tables.ToList();\nforeach (var table in tables)\n{\n    int guests = db.Guests\n        .Count(g => g.TableId == table.Id);\n    Console.WriteLine(guests);\n}' },
    options: [same('21'), same('1'), same('2'), same('20')],
    explanation: {
      az: 'masalar üçün 1, sonra hər masada bir `Count`: 1 + 20. bu, N+1 problemidir.',
      en: '1 for the tables, then one `Count` for each of them: 1 + 20. this is the N+1 problem.',
    },
  },
  {
    kind: 'choice', id: 'only-two-columns', idea: 'columns',
    question: {
      az: 'ekranda qonağın adı və telefonu lazımdır. `Guest`-də uzun `Notes` mətni də var. hansı sorğu yalnız iki sütun istəyir?',
      en: 'the screen shows the name and the phone of each guest. `Guest` also has a long text `Notes`. which query asks for only two columns?',
    },
    options: [
      same('`db.Guests.Select(g => new { g.Name, g.Phone }).ToList()`'),
      same('`db.Guests.ToList().Select(g => new { g.Name, g.Phone })`'),
      same('`db.Guests.AsNoTracking().ToList()`'),
      same('`db.Guests.Take(2).ToList()`'),
    ],
    explanation: {
      az: '`ToList()`-dən əvvəl yazılan `Select` SQL-ə düşür. `AsNoTracking()` sütunlara toxunmur, `Take(2)` isə iki sətir deməkdir, iki sütun yox.',
      en: 'when `Select` comes before `ToList()`, it goes into the SQL. `AsNoTracking()` does not touch the columns, and `Take(2)` means two rows, not two columns.',
    },
  },
  {
    kind: 'choice', id: 'where-no-tracking', idea: 'tracking',
    question: { az: '`AsNoTracking()` harada yerinə düşür?', en: 'where does `AsNoTracking()` fit?' },
    options: [
      { az: 'menyu ekranda göstərilir, heç nə dəyişmir', en: 'the menu is shown on a screen, nothing changes' },
      { az: 'çayın qiyməti oxunur, artırılır və saxlanır', en: 'the price of tea is read, raised and saved' },
      { az: 'köhnə sifarişin stəkan sayı dəyişdirilir', en: 'an old order is found and its glasses are changed' },
      { az: 'cədvələ `Add` ilə təzə qonaq yazılır', en: 'a new guest is saved in the table with `Add`' },
    ],
    explanation: {
      az: 'yalnız oxuyanda izləməyə ehtiyac yoxdur. dəyişikliyi `SaveChanges()`-in görməsi üçün isə obyekt izlənməlidir.',
      en: 'when you only read, there is no need for tracking. but for `SaveChanges()` to see a change, the object has to be tracked.',
    },
  },
  {
    kind: 'output', id: 'tracked-now', idea: 'tracking',
    example: quiet('// the table has 1000 drinks\nvar some = db.Drinks\n    .OrderBy(d => d.Id)\n    .Take(5)\n    .ToList();\n\nvar tracked = db.ChangeTracker.Entries();\nConsole.WriteLine(tracked.Count());\n', '5'),
    explanation: {
      az: '`Take(5)` SQL-də `LIMIT` oldu: yalnız 5 sətir gəldi, onlar da izlənir.',
      en: '`Take(5)` became a `LIMIT` in the SQL: only 5 rows came, and those are tracked.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-queryable', idea: 'list',
    question: { az: '`IQueryable<Drink>` ilə `List<Drink>` arasında fərq nədir?', en: 'what is the difference between `IQueryable<Drink>` and `List<Drink>`?' },
    options: [
      { az: 'biri göndərilməmiş sorğudur, o biri yaddaşdakı obyektlər', en: 'one is a query that was not sent, the other is objects in memory' },
      { az: 'biri bir obyekt saxlayır, o biri isə bir neçə obyekt', en: 'one holds a single object, the other holds several objects' },
      { az: 'biri yalnız oxumaq üçündür, o biri yalnız yazmaq üçün', en: 'one is only for reading, the other is only for writing' },
      { az: 'biri SQL mətnidir, o biri isə cədvəlin öz adıdır', en: 'one is the text of the SQL, the other is the table name' },
    ],
    explanation: {
      az: 'ona görə `Where` birincidə SQL-ə düşür, `List`-də isə C#-da işləyir.',
      en: 'that is why a `Where` on an `IQueryable` goes into the SQL, while on a `List` it runs in C#.',
    },
  },
  {
    kind: 'choice', id: 'k-n-plus-one', idea: 'n-plus-one',
    question: { az: 'N+1 problemi nədir?', en: 'what is the N+1 problem?' },
    options: [
      { az: 'siyahıya bir sorğu, sonra hər elementinə bir sorğu', en: 'one query for a list, then one more for each element' },
      { az: 'siyahının axırından bir element artıq oxumaq', en: 'reading one element past the end of a list' },
      { az: 'hər sətirdə bir artıq sütun gətirmək', en: 'fetching one column too many in every row' },
      { az: 'bir sorğuda həddən çox `Include` yazmaq', en: 'writing too many `Include`s in one query' },
    ],
    explanation: {
      az: 'sorğuların sayı sətirlərlə birlikdə artır. `Include` və ya bir `Select` ilə hamısı bir sorğuda gəlir.',
      en: 'the number of queries grows with the number of rows. with `Include` or one `Select` everything comes in a single query.',
    },
  },
  {
    kind: 'choice', id: 'k-slow', idea: 'sql',
    question: { az: 'səhifə yavaşdır. əvvəl nəyə baxırsan?', en: 'a page is slow. what do you look at first?' },
    options: [
      { az: 'neçə SQL göndərilir və hər biri nə istəyir', en: 'how many queries are sent and what they ask for' },
      { az: 'class-ların və property-lərin adları nə qədər uzundur', en: 'how long the names of the classes are' },
      { az: 'hansı sorğularda `var` sözü yazılıb', en: 'which of the queries use the word `var`' },
      { az: 'neçə `DbSet` var və hansı sıra ilə yazılıb', en: 'how many `DbSet`s there are and in what order' },
    ],
    explanation: {
      az: '`LogTo` göndərilən SQL-ləri göstərir. çox sorğu, çox sətir və artıq sütunlar orada görünür.',
      en: '`LogTo` shows the SQL that is sent. too many queries, too many rows and unneeded columns are all visible there.',
    },
  },
  {
    kind: 'choice', id: 'k-no-tracking', idea: 'tracking',
    question: { az: '`AsNoTracking()` nəyi dəyişir?', en: 'what does `AsNoTracking()` change?' },
    options: [
      { az: 'context obyektləri izləmir, SQL eyni qalır', en: 'the context does not track the objects, the SQL is the same' },
      { az: 'SQL-ə `WHERE` artırır, az sətir gəlir', en: 'it adds a `WHERE` to the SQL, so fewer rows are sent' },
      { az: 'sorğunu bir də göndərməmək üçün yadda saxlayır', en: 'it remembers the result, so the query is not sent again' },
      { az: 'cədvəli kilidləyir, heç kim yaza bilmir', en: 'it locks the table, so nobody else is able to write' },
    ],
    explanation: {
      az: 'yaddaşdakı iş azalır. əvəzində belə obyektin dəyişikliyini `SaveChanges()` görmür.',
      en: 'there is less work in memory. in return, `SaveChanges()` does not see changes in these objects.',
    },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'LINQ sorğusu cavab istəyəndə SQL olub database-ə gedir. az yol, az sətir, az sütun: süzməni database etsin, `ToList()` axırda olsun, döngünün içində sorğu olmasın.',
    en: 'a LINQ query turns into SQL and goes to the database when you want the answer. few trips, few rows, few columns: let the database do the filtering, put `ToList()` at the end, and keep queries out of loops.',
  },
  opening: {
    cast: { left: 'xezri', behind: 'nergiz', right: 'noxud' },
    Props: GlassByGlassProps,
    shots: [
      { seconds: 2, speaker: 'nergiz', text: { az: 'xəzri, anbardan üç stəkan gətir!', en: 'xəzri, three glasses from the cellar!' }, moods: { nergiz: 'happy', xezri: 'calm', noxud: 'loving' } },
      { seconds: 1.6, speaker: 'xezri', text: { az: 'biri gəldi! yenə uçuram!', en: 'here is one! off i go again!' }, moods: { xezri: 'happy', noxud: 'calm' } },
      { seconds: 1.6, speaker: 'xezri', text: { az: 'biri də! yenə uçuram!', en: 'another one! off i go again!' }, moods: { xezri: 'happy', nergiz: 'shocked', noxud: 'sleepy' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'saçım dağıldı! neçə yol qalıb?', en: 'my hair! how many trips are left?' }, moods: { noxud: 'furious', nergiz: 'shocked', xezri: 'smug' } },
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'padnos var axı! üçünü birdən gətir!', en: 'we own a tray! bring all three at once!' }, moods: { nergiz: 'furious', xezri: 'shocked', noxud: 'smug' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'axşama yüz qonaq gəlir…', en: 'tonight we have a hundred guests…' }, moods: { noxud: 'sleepy', nergiz: 'crying', xezri: 'crying' } },
    ],
  },
  parts: [whenItRuns, seeTheSql, queryOrList, nPlusOne, onlyNeeded, noTracking],
  mistakes: [
    {
      title: { az: 'saymaq üçün hamısını gətirmək', en: 'fetching everything just to count it' },
      wrong: quiet('int many = db.Drinks.ToList().Count;\nConsole.WriteLine(many);\n' + read, '1000\n1000'),
      right: quiet('int many = db.Drinks.Count();\nConsole.WriteLine(many);\n' + read, '1000\n0'),
      why: {
        az: 'hər iki kod 1000 yazır. `ToList().Count` bunun üçün 1000 obyekt gətirdi, `Count()` isə database-dən bir rəqəm aldı.',
        en: 'both print 1000. `ToList().Count` fetched 1000 objects for it, while `Count()` got one number from the database.',
      },
    },
    {
      title: { az: 'hər ehtimala qarşı `Include`', en: 'an `Include` just in case' },
      wrong: csharp(program(threeGuests + '\nvar guests = db.Guests\n    .Include(g => g.Orders)\n    .ToList();\n' + read, guestClasses, guestSets), '9', 'var guests = db.Guests\n    .Include(g => g.Orders)\n    .ToList();\n' + read.trimEnd()),
      right: csharp(program(threeGuests + '\nvar guests = db.Guests\n    .ToList();\n' + read, guestClasses, guestSets), '3', 'var guests = db.Guests\n    .ToList();\n' + read.trimEnd()),
      why: {
        az: 'ekrana yalnız üç ad yazılırdısa, altı sifariş boş yerə gəldi. `Include` N+1-in dərmanıdır, amma əlaqəli məlumat həqiqətən lazım olanda.',
        en: 'if you only wanted to show three names, six orders came for nothing. `Include` cures N+1, but only use it when you really need the related data.',
      },
    },
    {
      title: { az: '`OrderBy`-sız `Take`', en: '`Take` without `OrderBy`' },
      wrong: { language: 'csharp', code: 'var page = db.Drinks\n    .Take(3)\n    .ToList();' },
      right: { language: 'csharp', code: 'var page = db.Drinks\n    .OrderBy(d => d.Id)\n    .Take(3)\n    .ToList();' },
      why: {
        az: 'SQL-də `ORDER BY` yoxdursa, database sətirlərin sırasına zəmanət vermir: “hansı üçü?” sualı açıq qalır. sınayanda düz görünə bilər, sonra dəyişə bilər.',
        en: 'without an `ORDER BY` in the SQL the database does not promise any order, so “which three?” stays open. it may look right when you try it, and change later.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'sorğunu `ToList()`, `First()`, `Count()`, `foreach` göndərir, `Where` yox', en: '`ToList()`, `First()`, `Count()` and `foreach` send the query, `Where` does not' },
      { az: '`IQueryable`-a yazılan addım SQL-ə düşür, `ToList()`-dən sonrakı C#-da işləyir', en: 'a step on an `IQueryable` goes into the SQL, a step after `ToList()` runs in C#' },
      { az: 'döngüdə sorğu N+1 deməkdir. əlaqəli məlumatı `Include` ilə bir dəfəyə gətir', en: 'a query in a loop means N+1. fetch related data in one go with `Include`' },
      { az: '`Select` ilə yalnız lazım olan sütunları istə', en: 'use `Select` to ask only for the columns you need' },
      { az: 'yalnız oxuyursansa, `AsNoTracking()`. saxlayacaqsansa, onsuz', en: 'only reading: `AsNoTracking()`. going to save: without it' },
      { az: 'təxmin etmə, SQL-ə bax: `ToQueryString()` və `LogTo`', en: 'don’t guess, look at the SQL: `ToQueryString()` and `LogTo`' },
    ],
    example: { language: 'csharp', code: 'var menu = db.Drinks\n    .Where(d => d.Price < 3)\n    .OrderBy(d => d.Name)\n    .Select(d => new { d.Name, d.Price })\n    .ToList();' },
  },
  game: {
    kind: 'serve',
    task: { az: 'hər qonağa dediyinə uyğun sorğu ver. anbardan artıq heç nə gəlməsin:', en: 'give each guest the query they ask for, and bring nothing extra from the cellar:' },
    customers: [
      {
        who: 'kamran', order: { az: 'neçə içməli var? mənə bir rəqəm bəsdir.', en: 'how many drinks are there? one number will do.' },
        answers: [same('`db.Drinks.Count()`'), same('`db.Drinks.ToList().Count`'), same('`db.Drinks.Take(1)`')],
      },
      {
        who: 'lale', order: { az: '5 manatdan baha içməlilərin siyahısı lazımdır.', en: 'i need a list of the drinks above 5 manat.' },
        answers: [same('`db.Drinks.Where(d => d.Price > 5).ToList()`'), same('`db.Drinks.ToList().Where(d => d.Price > 5)`'), same('`db.Drinks.Take(5).ToList()`')],
      },
      {
        who: 'dolma', order: { az: 'adlar.', en: 'names.' },
        answers: [same('`db.Drinks.Select(d => d.Name).ToList()`'), same('`db.Drinks.ToList().Select(d => d.Name)`'), same('`db.Drinks.AsNoTracking().ToList()`')],
      },
      {
        who: 'xezri', order: { az: 'hər qonaq sifarişləri ilə birlikdə, bir uçuşda!', en: 'every guest with their orders, in one flight!' },
        answers: [same('`db.Guests.Include(g => g.Orders).ToList()`'), same('`db.Guests.ToList()`'), same('`db.Orders.Count()`')],
      },
      {
        who: 'samo', order: { az: 'içməlilərin bütün sütunlarını göstərirəm. heç nəyi izləmə!', en: 'i show the drinks with all their columns. don’t track a thing!' },
        answers: [same('`db.Drinks.AsNoTracking().ToList()`'), same('`db.Drinks.ToList()`'), same('`db.Drinks.Select(d => d.Name).ToList()`')],
      },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: efficient querying', url: 'https://learn.microsoft.com/en-us/ef/core/performance/efficient-querying' },
    { title: 'Microsoft Learn: how queries work', url: 'https://learn.microsoft.com/en-us/ef/core/querying/how-query-works' },
    { title: 'Microsoft Learn: tracking and no-tracking queries', url: 'https://learn.microsoft.com/en-us/ef/core/querying/tracking' },
    { title: 'Microsoft Learn: client and server evaluation', url: 'https://learn.microsoft.com/en-us/ef/core/querying/client-eval' },
    { title: 'Microsoft Learn: simple logging (LogTo)', url: 'https://learn.microsoft.com/en-us/ef/core/logging-events-diagnostics/simple-logging' },
  ],
}
