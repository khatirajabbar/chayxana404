import type { Example, Lesson, Part, Question } from '../../types'
import { bookingClass, csharp, oneBookingRule, paper, same, withDatabase } from '../doorman'
import { worksheet } from '../Worksheet'
import {
  CleanBooking, DecimalMoney, DoubleMoney, FirstDraft, GuestStaysColumn, NextHour, NoAnswer, NoteProps, NumberHours, OldAnswer, OneLeft,
  PromptPaper, RedPencil, SecondRefused, TableNine, TextHours, ThreeTables, TonightList, TwoFit, TwoOnOneTable,
} from './pictures'

// Classes that are only looked at, not run.
const sketch = (code: string): Example => ({ language: 'csharp', code })

// ---- part 1 ----

const isFree = 'var table = new TeaTable { Id = 1 };\n\n// Noxud books table 1 for 19:00.\ntable.IsFree = false;\n\nConsole.WriteLine("free at 19? " + table.IsFree);\nConsole.WriteLine("free at 20? " + table.IsFree);\n\nclass TeaTable\n{\n    public int Id { get; set; }\n    public bool IsFree { get; set; } = true;\n}'

const nouns: Part = {
  title: { az: 'story-lərdən cədvəllərə', en: 'from stories to tables' },
  paragraphs: [
    {
      az: 'data modeli hansı cədvəllərin olacağını, sütunlarını və bir-biri ilə əlaqəsini deyir. onu story-lərdən çıxarırıq: isimlərin altından xətt çək. “qonaq bir saatlıq masa yazdırır” cümləsində masa və rezervasiya (booking) var.',
      en: 'a data model says which tables there are, their columns, and how they are connected. we get it from the stories: underline the nouns. “a guest books a table for one hour” has a table and a booking.',
    },
    {
      az: 'hər isim cədvəl olmur. özü haqqında bir neçə məlumat saxlanan və çox sayda olan şey cədvəldir. bir dəyər isə sütundur: qonaqdan bizə yalnız adı lazımdır, ona görə `GuestName` elə `Bookings`-in sütunudur.',
      en: 'not every noun becomes a table. a thing that comes in many copies, with several facts about each, is a table. a single value is a column: all we need of a guest is the name, so `GuestName` is just a column of `Bookings`.',
    },
    {
      az: 'hesablana bilən şeyi saxlama. “masa boşdurmu?” sualının cavabı saatdan asılıdır və rezervasiyalardan tapılır. onu ayrıca sütunda saxlasan, iki yerdə iki cür cavab ola bilər.',
      en: 'don’t store what you can work out. whether a table is free depends on the hour, and the bookings tell you. if you keep it in a column of its own, two places can give two different answers.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz dəftəri səliqəyə salır. nə cədvəl olsun?', en: 'nərgiz is tidying up the notebook. what becomes a table?' },
  choices: [
    {
      label: { az: 'üç cədvəl', en: 'three tables' },
      mood: 'smug',
      says: { az: 'menyu, masalar, rezervasiyalar. vəssalam.', en: 'the menu, the tables, the bookings. done.' },
      example: paper('MenuItems  Id, Name, Price, Note\nTables     Id, Seats\nBookings   Id, GuestName, Day, Hour,\n           People, TableId\n\none table has many bookings'),
      meaning: {
        az: 'menyu sual-cavab üçün, masalar və rezervasiyalar masa üçündür. `TableId` foreign key-dir: hər rezervasiya bir masanı göstərir, bir masanın isə çox rezervasiyası olur. dörd story-yə bu bəs edir. lalənin login-i üçün cədvəlləri isə Identity özü gətirir, onları biz çəkmirik.',
        en: 'the menu is for the questions, the tables and bookings are for booking. `TableId` is a foreign key: each booking points to one table, and one table has many bookings. that is enough for the four stories. the tables for lalə’s login come with Identity, we don’t design those.',
      },
      Picture: ThreeTables,
    },
    {
      label: { az: '`Guests` cədvəli?', en: 'a table `Guests`?' },
      mood: 'calm',
      says: { az: 'ad bəsdir. ayaqqabı ölçüsünü soruşmuram.', en: 'the name will do. i don’t ask for shoe sizes.' },
      example: paper('Guests  Id, Name, Phone, Birthday\n\nwhich story needs it?\n- see the menu     no\n- ask the menu     no\n- book a table     only the name\n- list of tonight  only the name'),
      meaning: {
        az: 'heç bir story telefon və ya ad günü istəmir. artıq şəxsi məlumat həm işdir, həm risk: saxlamadığın şey oğurlana bilməz. qonaqların hesabı olsa, bu cədvəl onda yaranar.',
        en: 'no story asks for a phone number or a birthday. extra personal data means extra work and extra risk: what you don’t store can’t be stolen. if guests get accounts one day, that is when this table comes.',
      },
      Picture: GuestStaysColumn,
    },
    {
      label: { az: '`IsFree` sütunu?', en: 'a column `IsFree`?' },
      mood: 'shocked',
      says: { az: 'saat 20-də də “dolu” yazılıb. axı boşdur!', en: 'it says “taken” at 20 too. but it’s empty!' },
      example: csharp(isFree, 'free at 19? False\nfree at 20? False'),
      meaning: {
        az: 'masa 20-də boşdur, amma `IsFree` bir dəyər saxlayır və saatdan xəbəri yoxdur. düzgün yol: sütun saxlama, həmin gün və saata rezervasiya olub-olmadığını soruş.',
        en: 'the table is free at 20, but `IsFree` holds one value and knows nothing about hours. the right way is to have no such column and to ask whether there is a booking for that day and hour.',
      },
      Picture: OldAnswer,
    },
  ],
}

// ---- part 2 ----

const aiDraft: Part = {
  title: { az: 'AI qaralama yazır, sən redaktorsan', en: 'the AI writes a draft, you are the editor' },
  paragraphs: [
    {
      az: 'AI data modelinin qaralamasını tez yazır. ona story-ləri, qaydaları, stack-i və hədləri ver: “story-də olmayan sütun əlavə etmə”. həddi yazmasan, adətən rast gəlinən sütunları da qata bilər, onlar isə sənə lazım olmaya bilər.',
      en: 'an AI is quick at drafting a data model. give it the stories, the rules, the stack and the limits: “add no column that is not in a story”. without limits it may add columns that are common elsewhere and that you don’t need.',
    },
    {
      az: 'sonra hər sütuna dörd sual ver. onu hansı story istəyir? tipi düzdürmü? hesablana bilirmi? əlaqədirsə, foreign key varmı?',
      en: 'then ask every column four questions. which story needs it? is its type right? can it be worked out? if it points to another table, is there a foreign key?',
    },
    {
      az: 'niyə burada bu qədər diqqətliyik? ekranı dəyişmək rahatdır, içində məlumat olan cədvəli dəyişmək isə migration və ehtiyat istəyir. ona görə modelə kod yazılmamış bax.',
      en: 'why so careful here? a screen is quick to change, but changing a table with data in it takes a migration and care. so review the model before the code is written.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud AI-ı oynayır, qələm isə səndədir. hansı mərhələdəyik?', en: 'noxud plays the AI, and you hold the pencil. which stage are we at?' },
  choices: [
    {
      label: { az: 'prompt', en: 'the prompt' },
      mood: 'calm',
      says: { az: 'story, qayda, hədd… bəs mənim fantaziyam?', en: 'stories, rules, limits… and my imagination?' },
      example: paper('draft the EF Core 10 entities for this.\nstories: book a table for one hour;\n  lale sees the bookings of a day.\nrules: hour 10-21, people 1-6,\n  one booking per table and hour.\nadd no column that no story needs.\nif something is unclear, ask me.'),
      meaning: {
        az: 'dörd parça var: story-lər, qaydalar, stack (EF Core 10) və hədlər. axırıncı sətir modelə təxmin etmək əvəzinə sual vermək yolu açır.',
        en: 'four pieces are there: the stories, the rules, the stack (EF Core 10) and the limits. the last line gives the model a way to ask and not to guess.',
      },
      Picture: PromptPaper,
    },
    {
      label: { az: 'hədsiz qaralama', en: 'a draft without limits' },
      mood: 'smug',
      says: { az: 'yeddi sütun! depoziti də özüm uydurdum!', en: 'seven columns! i made up the deposit myself!' },
      example: sketch('// An example that we wrote ourselves.\nclass Booking\n{\n    public int Id { get; set; }\n    public string GuestName { get; set; } = "";\n    public string Phone { get; set; } = "";\n    public string Time { get; set; } = "";\n    public int TableNumber { get; set; }\n    public double Deposit { get; set; }\n    public bool IsPaid { get; set; }\n}'),
      meaning: {
        az: 'bu qaralamanı biz yazmışıq ki, redaktə etməyə bir şey olsun. ilk baxışda ağıllı görünür və compile olunur. indi dörd sualı ver.',
        en: 'we wrote this draft so that there is something to edit. at first sight it looks sensible, and it compiles. now ask the four questions.',
      },
      Picture: FirstDraft,
    },
    {
      label: { az: 'qırmızı qələm', en: 'the red pencil' },
      mood: 'crying',
      says: { az: 'depozitim! sən onu tanımağa macal tapmadın!', en: 'my deposit! you never got to know it!' },
      example: paper('Phone        no story needs it: out\nDeposit      we take no payment: out\nIsPaid       the same: out\nTime         text: use Day and Hour\nTableNumber  no foreign key: TableId\nPeople       missing! see rule 1-6'),
      meaning: {
        az: 'üç sütun çıxır, `Time` iki sütuna bölünür, `TableNumber` əlaqəyə çevrilir. ən gizli səhv isə çatmayan sütundur: `People` olmasa, 1-6 qaydasını yoxlamaq olmur. ona görə qaydaları da bir-bir gəz.',
        en: 'three columns go, `Time` becomes two columns, and `TableNumber` becomes a real connection. the best hidden mistake is the missing column: without `People` you can’t check the rule 1 to 6. so walk through the rules one by one too.',
      },
      Picture: RedPencil,
    },
    {
      label: { az: 'son variant', en: 'the final version' },
      mood: 'happy',
      says: { az: 'qısadır, amma mənimdir! yarısı.', en: 'it’s short, but it’s mine! half of it.' },
      example: sketch(bookingClass.trimEnd()),
      meaning: {
        az: '`TableId` və `Table` birlikdə əlaqədir: “əlaqələr və navigation property-lər” dərsində gördün. `DateOnly` saatsız tarixdir. `Table`-dakı `?` onun `null` ola biləcəyini deyir: EF masanı yalnız istəyəndə gətirir. üç class da `Core` qovluğundadır: qaydalar onlardan danışır, `Core` isə `Data`-nı tanımır. `DoormanDb` `Data`-dadır.',
        en: '`TableId` and `Table` together are the relationship, as in the lesson “modeling relationships and navigation properties”. `DateOnly` is a date without a time. the `?` at `Table` says that it may be `null`: EF only brings the table when you ask for it. all three classes live in the folder `Core`: the rules talk about them, and `Core` does not know `Data`. `DoormanDb` lives in `Data`.',
      },
      Picture: CleanBooking,
    },
  ],
}

// ---- part 3 ----

const sortHours = (type: string, values: string) =>
  `var hours = new List<${type}> { ${values} };\nhours.Sort();\nforeach (var hour in hours)\n{\n    Console.WriteLine(hour);\n}`

const types: Part = {
  title: { az: 'tip də bir qərardır', en: 'the type is a decision too' },
  paragraphs: [
    {
      az: 'sütunun tipi nəyi müqayisə edə, sıralaya və toplaya biləcəyini həll edir. mətn hər şeyi qəbul edir: “9:00”, “axşam”, “yəqin”. ona görə tarix, say və pul üçün mətn seçmə.',
      en: 'the type of a column decides what you can compare, sort and add up. text accepts everything: “9:00”, “evening”, “probably”. so don’t use text for dates, counts and money.',
    },
    {
      az: '`Doorman`-da gün `DateOnly`, saat isə `int`-dir, çünki masa həmişə tam saatda başlayır. 19:30 da lazım olsaydı, `TimeOnly` seçərdik.',
      en: 'in `Doorman` the day is a `DateOnly`, and the hour is an `int`, because a booking always starts on the full hour. if we needed 19:30 too, we would take `TimeOnly`.',
    },
    {
      az: '404-də qiymətlər tam manatdır, ona görə `Price`-ın tipi `int`-dir. səndə qəpik də varsa, `decimal` götür, `double` yox: `double` 0.1 kimi kəsrləri təxmini saxlayır.',
      en: 'prices at 404 are whole manat, so `Price` is an `int`. if you have cents too, take `decimal` and not `double`: a `double` stores fractions like 0.1 only approximately.',
    },
    {
      az: 'bir tələ də var. sınağımızda (EF Core 10.0.16, SQLite) kompüter azərbaycan ayarında olanda `OrderBy` 10.5-i 9.25-dən əvvəl qoydu, ingilis ayarında isə düz sıraladı. səbəb: EF mətn kimi saxlanan ədədi kompüterin ayarı ilə oxuyur, orada isə nöqtə minlikləri ayırır, yəni 9.25 925 olur. `decimal`-i SQLite-da sıralayırsansa, nəticəyə özün bax, səhvdirsə, `ToList()`-dən sonra sırala.',
      en: 'there is a trap too. in our test (EF Core 10.0.16, SQLite) `OrderBy` put 10.5 before 9.25 on a computer with Azerbaijani settings, and sorted correctly with English ones. the reason: EF reads the stored text with the settings of the computer, and there a point separates thousands, so 9.25 becomes 925. if you sort a `decimal` in SQLite, look at the result yourself, and if it is wrong, sort after `ToList()`.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran hər tipi sorğu-sual edir. hansından başlasın?', en: 'kamran interrogates the types. who goes first?' },
  choices: [
    {
      label: { az: 'saat mətn kimi', en: 'hours as text' },
      mood: 'furious',
      says: { az: '9 niyə 21-dən sonra gəlir?! yalan!', en: 'why does 9 come after 21?! lies!' },
      example: csharp(sortHours('string', '"9:00", "21:00", "10:00"'), '10:00\n21:00\n9:00'),
      meaning: {
        az: 'mətn işarə-işarə müqayisə olunur: “1”, “2”, “9”. lalənin siyahısında səhər qonağı axırıncı olardı. xəta mesajı isə yoxdur.',
        en: 'text is compared character by character: “1”, “2”, “9”. on lalə’s list the guest of the morning would come last. and there is no error message.',
      },
      Picture: TextHours,
    },
    {
      label: { az: 'saat ədəd kimi', en: 'hours as numbers' },
      mood: 'calm',
      says: { az: '9, 10, 21. ifadə möhkəmdir.', en: '9, 10, 21. a solid statement.' },
      example: csharp(sortHours('int', '9, 21, 10'), '9\n10\n21'),
      meaning: {
        az: 'ədəd ədəd kimi sıralanır, `hour >= 10 && hour <= 21` qaydası da birbaşa yazılır.',
        en: 'numbers are sorted as numbers, and the rule `hour >= 10 && hour <= 21` can be written directly.',
      },
      Picture: NumberHours,
    },
    {
      label: { az: 'pul `double` ilə', en: 'money as `double`' },
      mood: 'shocked',
      says: { az: 'bu artıq qəpik haradan gəldi?!', en: 'where did that extra bit come from?!' },
      example: csharp('double total = 0.1 + 0.2;\nConsole.WriteLine(total);\nConsole.WriteLine(total == 0.3);', '0.30000000000000004\nFalse'),
      meaning: {
        az: '`double` ikilik kəsrlərlə işləyir və 0.1-i dəqiq saxlaya bilmir. fərq balacadır, amma `==` artıq `False` deyir, uzun hesabda isə yığıla bilər. (kompüter azərbaycan ayarındadırsa, nöqtə əvəzinə vergül görəcəksən.)',
        en: '`double` works with binary fractions and can’t hold 0.1 exactly. the difference is tiny, but `==` already says `False`, and in a long bill it can add up. (with Azerbaijani settings your computer prints a comma and not a point.)',
      },
      Picture: DoubleMoney,
    },
    {
      label: { az: 'pul `decimal` ilə', en: 'money as `decimal`' },
      mood: 'happy',
      says: { az: 'qəpiyinə kimi düzdür. sərbəstsən.', en: 'right to the last cent. you’re free to go.' },
      example: csharp('decimal total = 0.1m + 0.2m;\nConsole.WriteLine(total);\nConsole.WriteLine(total == 0.3m);', '0.3\nTrue'),
      meaning: {
        az: '`decimal` onluq kəsrləri olduğu kimi saxlayır. ədədin sonundakı `m` onun `decimal` olduğunu deyir.',
        en: '`decimal` keeps decimal fractions as they are. the `m` after a number says that it is a `decimal`.',
      },
      Picture: DecimalMoney,
    },
  ],
}

// ---- part 4 ----

const bookMethod = 'void Book(string guest, int hour, int tableId)\n{\n    db.Bookings.Add(new Booking { GuestName = guest,\n        Day = new DateOnly(2027, 1, 15), Hour = hour,\n        People = 2, TableId = tableId });\n    db.SaveChanges();\n    Console.WriteLine(guest + ": saved");\n}'
const twoCalls = (first: string, second: string) =>
  `try\n{\n    ${first}\n    ${second}\n}\ncatch (DbUpdateException problem)\n{\n    var cause = problem.GetBaseException();\n    Console.WriteLine(cause.Message);\n}`
const noxudAt19 = 'Book("noxud", 19, 1);'
const xezriAt19 = 'Book("xezri", 19, 1);'
const uniqueError = "SQLite Error 19: 'UNIQUE constraint failed: Bookings.TableId, Bookings.Day, Bookings.Hour'."
const bookings = (calls: string, prints: string, rules?: string) =>
  withDatabase(calls + '\n\n' + bookMethod, prints, { shown: calls, rules })

const guards: Part = {
  title: { az: 'qaydanı database da qorusun', en: 'let the database guard the rules too' },
  paragraphs: [
    {
      az: 'bəzi qaydaları kod tək qoruya bilmir. iki qonaq eyni saniyədə eyni masanı istəsə, ikisinin də yoxlaması “boşdur” deyə bilər və ikisi də yazılar.',
      en: 'some rules can’t be guarded by code alone. if two guests ask for the same table in the same second, the check may say “free” to both of them, and both get saved.',
    },
    {
      az: 'ona görə qaydanı database-ə də yaz. masa, gün və saatın birlikdə təkrarlanmaması üçün unique index qoyulur: `HasIndex(…).IsUnique()`. EF Core-da onu context-in `OnModelCreating` method-unda yazırsan. foreign key isə olmayan masanı rezerv etməyin qabağını alır.',
      en: 'so write the rule into the database too. a unique index says that table, day and hour together may not repeat: `HasIndex(…).IsUnique()`. in EF Core you write it in the method `OnModelCreating` of the context. and the foreign key stops bookings for a table that does not exist.',
    },
    {
      az: 'misallarda database yaddaşdadır və hər dəfə boş başlayır. öz layihəndə `Microsoft.EntityFrameworkCore.Sqlite` package-i (biz 10.0.16 ilə yoxladıq) və migration-lar olacaq: “migration-lar və database sxeminin dəyişməsi” dərsinə bax. yeni migration-da `unique: true` yazıldığını gözünlə gör.',
      en: 'in our examples the database is in memory and starts empty every time. your project will have the package `Microsoft.EntityFrameworkCore.Sqlite` (we tested with 10.0.16) and migrations: see the lesson “migrations and database schema evolution”. look into the new migration and find `unique: true` with your own eyes.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'iki qonaq bir masaya gəlir. qapıda nə baş verir?', en: 'two guests come to one table. what happens at the door?' },
  choices: [
    {
      label: { az: 'index yoxdur', en: 'no index' },
      mood: 'crying',
      says: { az: 'ikisi də eyni stulda oturub!', en: 'they are both on the same chair!' },
      example: bookings(twoCalls(noxudAt19, xezriAt19), 'noxud: saved\nxezri: saved', ''),
      meaning: {
        az: 'eyni masa, eyni gün, eyni saat, database isə etiraz etmədi. ona heç kim demədi ki, bu üçü birlikdə təkrarlanmamalıdır.',
        en: 'the same table, the same day, the same hour, and the database did not mind. nobody told it that these three may not repeat together.',
      },
      Picture: TwoOnOneTable,
    },
    {
      label: { az: 'unique index var', en: 'a unique index' },
      mood: 'smug',
      says: { az: 'bu masa tutulub. dəftər özü deyir!', en: 'this one is taken. the book says so itself!' },
      example: bookings(twoCalls(noxudAt19, xezriAt19), 'noxud: saved\n' + uniqueError),
      meaning: {
        az: 'EF `DbUpdateException` atdı, `GetBaseException()` əsl səbəbi göstərir: üç sütun birlikdə təkrarlanıb. qonağa bu mətni yox, 409 və “bu saat tutulub” göstərəcəyik. `Book` və index “bütün fayl”-dadır.',
        en: 'EF threw a `DbUpdateException`, and `GetBaseException()` shows the real cause: the three columns together were there already. the guest will not see this text, but a 409 and “this hour is taken”. `Book` and the index are in “the whole file”.',
      },
      Picture: SecondRefused,
    },
    {
      label: { az: 'başqa saat', en: 'another hour' },
      mood: 'happy',
      says: { az: 'biri qalxır, o biri oturur. rəqs kimi!', en: 'one gets up, the other sits down. like a dance!' },
      example: bookings(twoCalls(noxudAt19, 'Book("xezri", 20, 1);'), 'noxud: saved\nxezri: saved'),
      meaning: {
        az: 'masa eynidir, saat başqadır, üçlük də başqa olur. index-ə yalnız `TableId` yazsaydıq, hər masa ömründə bir dəfə yazıla bilərdi.',
        en: 'the table is the same, the hour is not, so the three together are different. with only `TableId` in the index, every table could be booked once in its life.',
      },
      Picture: NextHour,
    },
    {
      label: { az: '9 nömrəli masa', en: 'table number 9' },
      mood: 'shocked',
      says: { az: '9? bizdə 4 masa var. damda oturacaq?', en: '9? we have 4 tables. is that one on the roof?' },
      example: bookings(twoCalls(noxudAt19, 'Book("xezri", 19, 9);'), "noxud: saved\nSQLite Error 19: 'FOREIGN KEY constraint failed'."),
      meaning: {
        az: '`Tables`-da 9 yoxdur, foreign key belə rezervasiyanı qəbul etmədi. qaralamadakı `TableNumber` adi ədəd olduğu üçün 9-u da saxlayardı.',
        en: 'there is no 9 in `Tables`, and the foreign key refused the booking. the `TableNumber` of the draft was a plain number and would have stored the 9.',
      },
      Picture: TableNine,
    },
  ],
}

// ---- part 5 ----

const someBookings = `var day = new DateOnly(2027, 1, 15);
db.Bookings.AddRange(
    new Booking { GuestName = "kamran", Day = day,
        Hour = 20, People = 1, TableId = 1 },
    new Booking { GuestName = "noxud", Day = day,
        Hour = 19, People = 3, TableId = 3 },
    new Booking { GuestName = "dolma", Day = day,
        Hour = 12, People = 2, TableId = 1 });
db.SaveChanges();

`
const freeAt = (hour: number) =>
  `var free = db.Tables.Where(table =>\n    table.Seats >= 3 &&\n    !db.Bookings.Any(booking =>\n        booking.TableId == table.Id &&\n        booking.Day == day &&\n        booking.Hour == ${hour}));\nforeach (var table in free.OrderBy(t => t.Seats))\n{\n    Console.WriteLine("table " + table.Id);\n}`
const tonight = 'var list = db.Bookings\n    .Where(booking => booking.Day == day)\n    .OrderBy(booking => booking.Hour);\nforeach (var booking in list)\n{\n    Console.WriteLine(booking.Hour + ":00 "\n        + booking.GuestName\n        + ", table " + booking.TableId);\n}'
const ask = (query: string, prints: string) => withDatabase(someBookings + query, prints, { shown: query })

const askTheModel: Part = {
  title: { az: 'modeli story-lərlə yoxla', en: 'test the model with your stories' },
  paragraphs: [
    {
      az: 'model hazır görünəndə ona story-lərin suallarını ver. bir neçə uydurma sətir əlavə et (buna seed data deyilir) və hər story üçün bir sorğu yaz. cavab çıxmırsa, bir sütun və ya əlaqə çatmır.',
      en: 'when the model looks finished, ask it the questions of your stories. add a few invented rows (this is called seed data) and write one query per story. if there is no way to get the answer, a column or a connection is missing.',
    },
    {
      az: 'misallarda üç rezervasiya var: dolma saat 12-də, noxud 19-da, kamran 20-də. sorğudakı `!db.Bookings.Any(…)` “belə bir rezervasiya yoxdur” deməkdir: `Any` ən azı birinin olub-olmadığını deyir, `!` isə onu tərsinə çevirir.',
      en: 'in the examples there are three bookings: dolma at 12, noxud at 19 and kamran at 20. `!db.Bookings.Any(…)` in the query means “there is no such booking”: `Any` says whether there is at least one, and `!` turns that around.',
    },
    {
      az: 'sınaq üçün əsl qonaqların adını işlətmə: uydurma adlar eyni işi görür.',
      en: 'don’t use the names of real guests for a test: invented ones do the same job.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo dəftərə sual verir. hansını?', en: 'samo asks the notebook a question. which one?' },
  choices: [
    {
      label: { az: '3 nəfər, saat 20', en: '3 people at 20' },
      mood: 'calm',
      says: { az: '3 və 4 boşdur. seçim var, tələsmə.', en: '3 and 4 are free. there’s a choice, no rush.' },
      example: ask(freeAt(20), 'table 3\ntable 4'),
      meaning: {
        az: 'saat 20-də yalnız kamranın 1 nömrəli masası tutulub. 3 nəfər üçün ən azı 3 yer lazımdır, ona görə 1 və 2 onsuz da çıxır.',
        en: 'at 20 only kamran’s table 1 is taken. three people need at least 3 seats, so 1 and 2 are out anyway.',
      },
      Picture: TwoFit,
    },
    {
      label: { az: '3 nəfər, saat 19', en: '3 people at 19' },
      mood: 'smug',
      says: { az: '3-də noxud oturur. 4 qaldı.', en: 'noxud is at 3. that leaves 4.' },
      example: ask(freeAt(19), 'table 4'),
      meaning: {
        az: 'eyni sorğu, başqa saat. noxudun rezervasiyası 3 nömrəli masanı çıxardı. `IsFree` sütunu olmadan düz cavab aldıq.',
        en: 'the same query, another hour. noxud’s booking took table 3 out. we got the right answer without a column `IsFree`.',
      },
      Picture: OneLeft,
    },
    {
      label: { az: 'axşamın siyahısı', en: 'the list of the day' },
      mood: 'loving',
      says: { az: 'üç qonaq, sıra ilə. suyu qızdırıram.', en: 'three guests, in order. i’ll heat the water.' },
      example: ask(tonight, '12:00 dolma, table 1\n19:00 noxud, table 3\n20:00 kamran, table 1'),
      meaning: {
        az: 'lalənin story-si də cavab aldı. sətirlər qarışıq əlavə olunmuşdu, `OrderBy` isə `Hour` ədəd olduğu üçün düz sıraladı.',
        en: 'the story of lalə has its answer too. the rows were added in a mixed order, and `OrderBy` sorts them correctly because `Hour` is a number.',
      },
      Picture: TonightList,
    },
    {
      label: { az: '“kim onlayn ödəyib?”', en: '“who paid online?”' },
      mood: 'sleepy',
      says: { az: 'dəftərdə belə söhbət yoxdur.', en: 'no such story in this book.' },
      example: paper('question: who paid online?\ntables:   no column can answer this\nstories:  none asks for it\n-> later, no new column now'),
      meaning: {
        az: 'model cavab verə bilmir, amma bu səhv deyil: heç bir story bunu soruşmur. sütunu story gələndə, migration ilə əlavə edərik.',
        en: 'the model can’t answer, but that is no mistake: no story asks this. when such a story comes, we add the column with a migration.',
      },
      Picture: NoAnswer,
    },
  ],
}

// ---- part 6 ----

const yourTurn = worksheet({
  title: { az: 'sənin cədvəllərin', en: 'your tables' },
  paragraphs: [
    {
      az: 'əvvəl kağızda özün qaralamasını çək: hansı isim cədvəldir, hansı sütun? sonra prompt-u göndər və iki variantı müqayisə et. fərq olan hər yer yaxşı sualdır.',
      en: 'sketch it on paper yourself first: which noun is a table, which one a column? then send the prompt and compare the two versions. every difference is a good question.',
    },
    {
      az: 'prompt-a əsl istifadəçilərin məlumatını qoyma: cədvəlin quruluşu bəs edir.',
      en: 'don’t put data of real users into the prompt: the structure of the tables is enough.',
    },
  ],
  who: 'noxud',
  says: { az: 'mənim cədvəlim: `Grass`. sütun: `Taste`!', en: 'my table: `Grass`. column: `Taste`!' },
  questions: [
    {
      label: { az: 'birinci versiyanın story-ləri', en: 'the stories of version 1' },
      ours: { az: 'menyuya bax, menyudan soruş, bir saatlıq masa rezerv et, günün siyahısını gör', en: 'see the menu, ask the menu, book a table for one hour, see the list of a day' },
    },
    { label: { az: 'cədvəl olacaq isimlər', en: 'the nouns that become tables' }, ours: { az: 'menyunun sətri, masa, rezervasiya', en: 'menu item, table, booking' } },
    {
      label: { az: 'pozulmamalı qaydalar', en: 'the rules that must hold' },
      ours: { az: 'bir masaya bir saatda bir rezervasiya, 1-6 nəfər, saat 10-21', en: 'one booking per table and hour, 1 to 6 people, hours 10 to 21' },
    },
    { label: { az: 'saxlanmayacaq məlumat', en: 'data you will not store' }, ours: { az: 'telefon, email, masanın boş olub-olmaması', en: 'phone, email, whether a table is free' } },
  ],
  prompt: {
    az: 'layihəm üçün data modelinin qaralamasını yaz: EF Core 10, SQLite.\nstory-lər: {0}\ncədvəllər: {1}\nqaydalar: {2}\nbunları database-də saxlama: {3}\n\nqaydaların:\n1. heç bir story-nin istəmədiyi sütun əlavə etmə.\n2. hər sütunun yanında onu istəyən story-ni yaz.\n3. hər qayda üçün de: onu database qorusun (unique index, foreign key, check), yoxsa kod?\n4. hesablana bilən dəyəri sütun etmə.\n5. mənə aydın olmayan şeylər haqqında ən çoxu 3 sual ver.\nyalnız entity class-larını və OnModelCreating-i yaz.',
    en: 'draft a data model for my project: EF Core 10, SQLite.\nstories: {0}\ntables: {1}\nrules: {2}\ndo not store: {3}\n\nyour rules:\n1. add no column that no story needs.\n2. next to every column, name the story that needs it.\n3. for every rule, say who guards it: the database (unique index, foreign key, check) or the code?\n4. do not make a column out of something that can be worked out.\n5. ask me at most 3 questions about what is unclear.\nwrite only the entity classes and OnModelCreating.',
  },
  checks: [
    { az: 'hər sütun üçün bir story göstərə bilirəm', en: 'i can point to a story for every column' },
    { az: 'hər qayda üçün lazım olan sütun var (bizdə az qala `People` unudulurdu)', en: 'every rule has the column it needs (we almost forgot `People`)' },
    { az: 'tarix, say və pul mətn deyil, pul `double` deyil', en: 'dates, counts and money are not text, and money is not a `double`' },
    { az: 'kodu işə saldım, qaydanı bilərəkdən pozdum və database onu rədd etdi', en: 'i ran the code, broke a rule on purpose, and the database refused it' },
    { az: 'hər story üçün bir sorğu yazdım və cavab aldım', en: 'i wrote one query per story and got an answer' },
  ],
})

// ---- questions ----

const wrongIndex = oneBookingRule.replace('booking.TableId', 'booking.GuestName')
const asRule = (rule: string) => rule.trimEnd().split('\n').map((line) => line.slice(8)).join('\n')
const gameCalls = twoCalls(noxudAt19, xezriAt19) + '\n\n' + bookMethod
const gameExample = (rule: string, prints: string) => {
  // The game shows the rule itself, in the middle of the whole program.
  const { before = '', code, after = '' } = withDatabase(gameCalls, prints, { rules: rule })
  const program = (before + code + after).replace(rule, asRule(rule) + '\n')
  return csharp(program, prints, asRule(rule))
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'table-or-column', idea: 'tables',
    question: { az: 'story: “nərgiz hər kitabın adını, müəllifini və rəfini yazır”. minlərlə kitab var. nə cədvəl olur?', en: 'the story: “nərgiz writes down the title, author and shelf of every book”. there are thousands of books. what becomes a table?' },
    options: [
      { az: 'kitablar: ad, müəllif və rəf sütundur', en: 'the books: title, author and shelf are columns' },
      { az: 'kitabın adı: hər ad üçün ayrı cədvəl', en: 'the title: one table for every title' },
      { az: 'nərgiz: kitabları o yazdığı üçün', en: 'nərgiz: because she writes them down' },
      { az: 'heç nə: hamısı bir uzun mətn olsun', en: 'nothing: keep it all as one long text' },
    ],
    explanation: {
      az: 'kitablar çoxdur və hərəsinin bir neçə məlumatı var. ad tək dəyərdir, ona görə sütundur.',
      en: 'there are many books, each with several facts. a title is a single value, so it is a column.',
    },
  },
  {
    kind: 'choice', id: 'computed', idea: 'tables',
    question: { az: '`Orders`-da hər içkinin qiyməti və sayı var. hansı sütun artıqdır?', en: '`Orders` has the price and the number of every drink. which column is one too many?' },
    options: [
      { az: '`Sum`: qiymətin saya hasili', en: '`Sum`: the price times the number' },
      { az: '`Count`: neçə stəkan istənib', en: '`Count`: how many glasses' },
      { az: '`DrinkId`: hansı içkidir', en: '`DrinkId`: which drink it is' },
      { az: '`Day`: sətir hansı gün yazılıb', en: '`Day`: on which day it was written' },
    ],
    explanation: {
      az: 'cəmi o biri iki sütundan hesablamaq olur. ayrıca saxlasan, say dəyişəndə köhnə qala bilər.',
      en: 'the sum can be worked out from two other columns. if it is stored, it may stay old when the number changes.',
    },
  },
  {
    kind: 'choice', id: 'review-draft', idea: 'draft',
    question: { az: 'story: “qonaq çaya 1-dən 5-ə kimi ulduz verir”. AI-ın qaralamasında `Rating` class-ında `Id`, `DrinkId`, `Color` var. əsas səhv nədir?', en: 'the story: “a guest gives a tea 1 to 5 stars”. the AI’s draft of the class `Rating` has `Id`, `DrinkId` and `Color`. what is the main mistake?' },
    options: [
      { az: 'ulduzların sayı üçün sütun yoxdur', en: 'there is no column for the stars' },
      { az: '`Id` sütunu burada olmamalıdır', en: 'the column `Id` should not be here' },
      { az: '`DrinkId` mətn tipində olmalıdır', en: '`DrinkId` should be of a text type' },
      { az: 'class-ın adı azərbaycanca deyil', en: 'the name of the class is in English' },
    ],
    explanation: {
      az: '`Color` artıqdır, amma daha pisi odur ki, story-nin özü saxlanmır. çatmayan sütunu qaydaları bir-bir gəzəndə tapırsan.',
      en: '`Color` is too much, but it is worse that the story itself is not stored. you find a missing column by walking through the rules.',
    },
  },
  {
    kind: 'output', id: 'text-sort', idea: 'types',
    example: csharp('var tables = new List<string> { "2", "12", "3" };\ntables.Sort();\nforeach (var table in tables)\n{\n    Console.WriteLine(table);\n}', '12\n2\n3'),
    explanation: {
      az: 'bunlar mətndir, ona görə birinci işarə müqayisə olunur: “1” “2”-dən əvvəldir. ədəd olsaydı, 2, 3, 12 çıxardı.',
      en: 'these are texts, so the first characters are compared: “1” comes before “2”. as numbers they would be 2, 3, 12.',
    },
  },
  {
    kind: 'choice', id: 'money-type', idea: 'types',
    question: { az: 'başqa evdə çay 2.35 manatdır və `Price` manatla saxlanır. tipi nə olsun?', en: 'in another house a tea costs 2.35 manat, and `Price` is stored in manat. which type should it have?' },
    options: [same('`decimal`'), same('`double`'), same('`string`'), same('`int`')],
    explanation: {
      az: '`decimal` 2.35-i dəqiq saxlayır. `double` təxmini saxlayır, `int`-də qəpik yoxdur, mətni isə toplamaq olmur.',
      en: '`decimal` keeps 2.35 exactly. a `double` is approximate, an `int` has no cents, and you can’t add up texts.',
    },
  },
  {
    kind: 'choice', id: 'same-second', idea: 'guards',
    question: { az: 'kod yazmazdan əvvəl “masa boşdurmu?” yoxlayır. database-dəki unique index yenə niyə lazımdır?', en: 'the code checks “is the table free?” before it saves. why do we still need the unique index in the database?' },
    options: [
      { az: 'iki sorğu eyni anda “boşdur” görə bilər', en: 'two requests may see “free” at the same moment' },
      { az: 'index olmasa, kod compile olunmur', en: 'without an index the code does not compile' },
      { az: 'index qonağın adını yoxlayıb düzəldir', en: 'the index checks and corrects the guest’s name' },
      { az: 'index masaların sayını avtomatik artırır', en: 'the index adds more tables automatically' },
    ],
    explanation: {
      az: 'hər ikisi yoxlamadan keçir, sonra ikisi də yazır. axırıncı sözü database deyir.',
      en: 'both pass the check, and then both save. the database has the last word.',
    },
  },
  {
    kind: 'choice', id: 'which-index', idea: 'guards',
    question: { az: 'qayda: bir müəllim bir gündə bir saata yalnız bir dərs qoya bilər. hansı sütunlar birlikdə unique olmalıdır?', en: 'the rule: a teacher can only have one lesson per day and hour. which columns must be unique together?' },
    options: [same('`TeacherId, Day, Hour`'), same('`TeacherId`'), same('`Day, Hour`'), same('`Id, TeacherId, Hour`')],
    explanation: {
      az: 'yalnız `TeacherId` olsa, müəllimin ömründə bir dərsi olar. `Day, Hour` başqa müəllimləri də bağlayar. `Id` isə onsuz da hər sətirdə fərqlidir və heç nəyi tutmaz.',
      en: 'with only `TeacherId` a teacher gets one lesson for life. `Day, Hour` would block the other teachers. and `Id` is different in every row anyway, so it catches nothing.',
    },
  },
  {
    kind: 'choice', id: 'cannot-answer', idea: 'ask',
    question: { az: 'story: “lalə hər masada neçə nəfər olacağını görür”. sorğu yazırsan, amma cavab üçün sütun tapmırsan. nə edirsən?', en: 'the story: “lalə sees how many people come to each table”. you write the query, but no column has the answer. what do you do?' },
    options: [
      { az: 'modelə `People` sütunu əlavə edirəm', en: 'add a column `People` to the model' },
      { az: 'story-ni silirəm, model hazırdır', en: 'delete the story, the model is finished' },
      { az: 'hər masa üçün 2 nəfər yazıram', en: 'print 2 people for every table' },
      { az: 'başqa database proqramına keçirəm', en: 'move to another database program' },
    ],
    explanation: {
      az: 'story birinci versiyadadırsa, model ona cavab verməlidir. bunu indi tapmaq cədvəl dolu olandan sonra tapmaqdan yaxşıdır.',
      en: 'if the story is in version 1, the model has to answer it. finding out now is better than when the table is full.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-model', idea: 'tables',
    question: { az: 'data modeli nədir?', en: 'what is a data model?' },
    options: [
      { az: 'cədvəllər, sütunlar, əlaqələr', en: 'tables, columns, connections' },
      { az: 'cavab yazan dil modeli (LLM)', en: 'a language model that writes answers' },
      { az: 'database serverinin markası və qiyməti', en: 'the brand and price of the database server' },
    ],
    explanation: { az: 'adları oxşayır, amma AI modeli ilə əlaqəsi yoxdur.', en: 'the names are alike, but it has nothing to do with an AI model.' },
  },
  {
    kind: 'choice', id: 'k-editor', idea: 'draft',
    question: { az: 'AI-ın verdiyi hər sütuna birinci hansı sualı veririk?', en: 'what is the first question for every column from an AI?' },
    options: [
      { az: 'onu hansı story istəyir?', en: 'which story needs it?' },
      { az: 'adı neçə hərfdir?', en: 'how many letters does it have?' },
      { az: 'başqa saytlarda da varmı?', en: 'do other sites have it too?' },
    ],
    explanation: { az: 'story tapılmırsa, sütun çıxır. sonra tipini, hesablana bildiyini və əlaqəsini yoxlayırıq.', en: 'without a story the column goes. then we check its type, whether it can be worked out, and its connection.' },
  },
  {
    kind: 'choice', id: 'k-isfree', idea: 'tables',
    question: { az: '`Doorman` masanın boş olduğunu haradan bilir?', en: 'how does `Doorman` know that a table is free?' },
    options: [
      { az: 'o gün və saata rezervasiya olmadığından', en: 'there is no booking for that day and hour' },
      { az: '`Tables`-dakı `IsFree` sütunundan', en: 'from the column `IsFree` in `Tables`' },
      { az: 'AI modelinin verdiyi təxmindən', en: 'from a guess of the AI model' },
    ],
    explanation: { az: 'cavab saatdan asılıdır, ona görə hər dəfə rezervasiyalardan hesablanır.', en: 'the answer depends on the hour, so it is worked out from the bookings each time.' },
  },
  {
    kind: 'choice', id: 'k-less-data', idea: 'draft',
    question: { az: 'qonağın telefonunu niyə saxlamırıq?', en: 'why don’t we store the phone number of a guest?' },
    options: [
      { az: 'heç bir story istəmir, artıq risk olar', en: 'no story needs it, and it would be a risk' },
      { az: 'SQLite telefon nömrəsini saxlaya bilmir', en: 'SQLite can’t store a phone number' },
      { az: 'nömrə `decimal` tipində olmalıdır', en: 'the number would have to be a `decimal`' },
    ],
    explanation: { az: 'saxlamadığın şəxsi məlumat oğurlana da bilməz.', en: 'personal data that you don’t store can’t be stolen either.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'cədvəlləri story-lərdən çıxar, qaralamanı AI yazsın, hər sütunu və qaydanı isə sən yoxla və database-ə sübut etdir.',
    en: 'get your tables from the stories and let an AI write the draft. you check every column and every rule, and let the database prove it.',
  },
  opening: {
    cast: { left: 'kamran', behind: 'nergiz', right: 'dolma' },
    Props: NoteProps,
    shots: [
      { seconds: 1.8, speaker: 'kamran', text: { az: 'masam hazırdır? yazdırmışdım.', en: 'is my table ready? i booked.' }, moods: { kamran: 'smug', dolma: 'asleep' } },
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'yazılıb: “kamran, axşam, yəqin”.', en: 'it says: “kamran, evening, probably”.' }, moods: { nergiz: 'calm', dolma: 'asleep' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'hansı axşam?! hansı masa?!', en: 'which evening?! which table?!' }, moods: { kamran: 'furious', nergiz: 'shocked', dolma: 'asleep' } },
      { seconds: 1.4, moods: { kamran: 'crying', nergiz: 'shocked', dolma: 'sleepy' } },
      { seconds: 1.8, speaker: 'dolma', text: { az: 'cədvəl.', en: 'table.' }, moods: { dolma: 'sleepy', nergiz: 'loving', kamran: 'shocked' } },
    ],
  },
  parts: [nouns, aiDraft, types, guards, askTheModel, yourTurn],
  mistakes: [
    {
      title: { az: 'bir neçə dəyəri bir sütuna yığmaq', en: 'squeezing several values into one column' },
      wrong: csharp('var booking = "noxud, 15 january, 19, 3";\nConsole.WriteLine(booking.Contains("19"));\n\nvar other = "samo, 19 january, 12, 2";\nConsole.WriteLine(other.Contains("19"));', 'True\nTrue'),
      right: csharp('var noxud = new Booking { Day = 15, Hour = 19 };\nvar samo = new Booking { Day = 19, Hour = 12 };\nConsole.WriteLine(noxud.Hour == 19);\nConsole.WriteLine(samo.Hour == 19);\n\nclass Booking\n{\n    public int Day { get; set; }\n    public int Hour { get; set; }\n}', 'True\nFalse'),
      why: {
        az: 'birinci kodda “saat 19-a kim yazılıb?” sualı samonu da tapır, çünki onun tarixi 19-dur. hər dəyərin öz sütunu olanda nəyi soruşduğun bəlli olur. (misalı qısaltmaq üçün `Day` burada ədəddir.)',
        en: 'in the first code “who booked for 19 o’clock?” finds samo too, because of the date. with a column for every value it is clear what you ask. (to keep it short, `Day` is a number here.)',
      },
    },
    {
      title: { az: 'AI-ın modelini oxumadan migration etmək', en: 'migrating an AI’s model without reading it' },
      wrong: paper('1. copy the classes of the AI\n2. dotnet ef migrations add First\n3. dotnet ef database update\n4. look at the columns one day'),
      right: paper('1. ask every column the 4 questions\n2. dotnet ef migrations add First\n3. read the new migration file\n4. dotnet ef database update'),
      why: {
        az: 'kodun compile olunması modelin düz olduğunu demir. migration faylı cədvəlin necə olacağını göstərir: onu oxumaq database-ə toxunmazdan əvvəlki axırıncı rahat dayanacaqdır.',
        en: 'that the code compiles does not mean that the model is right. the migration file shows what the tables will look like: reading it is the last quiet stop before the database is touched.',
      },
    },
    {
      title: { az: 'hər ehtimala qarşı sütun', en: 'columns just in case' },
      wrong: sketch('class TeaTable\n{\n    public int Id { get; set; }\n    public int Seats { get; set; }\n    public string Color { get; set; } = "";\n    public string Extra1 { get; set; } = "";\n    public string Extra2 { get; set; } = "";\n}'),
      right: sketch('class TeaTable\n{\n    public int Id { get; set; }\n    public int Seats { get; set; }\n}'),
      why: {
        az: 'boş sütunları kimsə doldurmalı, yoxlamalı və izah etməlidir. yeni story gələndə bir migration sütunu əlavə edir, onda adı da, tipi də düz seçilir.',
        en: 'somebody has to fill, check and explain empty columns. when a new story comes, one migration adds the column, and then you know its right name and type.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'story-dəki isim: çoxdur və bir neçə məlumatı varsa, cədvəldir, tək dəyərdirsə, sütun', en: 'a noun in a story: many copies with several facts make a table, a single value is a column' },
      { az: 'hesablana biləni saxlama', en: 'don’t store what you can work out' },
      { az: 'AI qaralama yazır. hər sütuna: hansı story, hansı tip, hesablanırmı, foreign key varmı?', en: 'the AI writes a draft. for every column: which story, which type, can it be worked out, is there a foreign key?' },
      { az: 'hər qayda üçün lazım olan sütunu axtar: çatmayanı görmək çətindir', en: 'look for the column that each rule needs: a missing one is hard to see' },
      { az: 'tarix, say və pul mətn olmasın. qəpik varsa, `decimal`', en: 'no text for dates, counts and money. with cents, use `decimal`' },
      { az: 'eyni anda gələn iki sorğudan unique index qoruyur', en: 'a unique index protects you from two requests at the same moment' },
      { az: 'seed data ilə hər story üçün bir sorğu yaz', en: 'with seed data, write one query per story' },
    ],
  },
  game: {
    kind: 'bug',
    task: {
      az: 'qayda: bir masaya bir gündə bir saatda bir rezervasiya. amma noxud və xəzri eyni masaya, eyni saata yazıldılar. index-in hansı sətri səhvdir?',
      en: 'the rule: one booking per table, day and hour. but noxud and xəzri both got the same table at the same hour. which line of the index is wrong?',
    },
    example: gameExample(wrongIndex, 'noxud: saved\nxezri: saved'),
    bugLine: 3,
    explanation: {
      az: 'index masaya yox, qonağın adına baxır: “noxud, gün, 19” və “xezri, gün, 19” fərqlidir, ona görə ikisi də keçdi. `TableId` yazılanda ikincisi rədd edilir.',
      en: 'the index looks at the name of the guest and not at the table: “noxud, day, 19” and “xezri, day, 19” are different, so both passed. with `TableId` the second one is refused.',
    },
    fixed: gameExample(oneBookingRule, 'noxud: saved\n' + uniqueError),
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: indexes in EF Core, also unique ones', url: 'https://learn.microsoft.com/en-us/ef/core/modeling/indexes' },
    { title: 'Microsoft Learn: relationship conventions in EF Core', url: 'https://learn.microsoft.com/en-us/ef/core/modeling/relationships/conventions' },
    { title: 'Microsoft Learn: limitations of the SQLite provider', url: 'https://learn.microsoft.com/en-us/ef/core/providers/sqlite/limitations' },
    { title: 'Microsoft Learn: double and decimal in C#', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/floating-point-numeric-types' },
  ],
}
