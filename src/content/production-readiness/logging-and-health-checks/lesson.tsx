import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import { program, serverOn } from '../../aspnet-core-fundamentals/teaHouseServer'
import {
  AliveAlone, DiaryProps, FoundByTable, FromInformation, FromWarning, LiveAsksDatabase, NamedValues, NotReady, OneCategory, OnlyLength, OnlyNumber,
  OnlyText, OrderOnEachLine, ReadyAgain, RestartRound, SameTrace, SwappedValues, TooTalkative, WholeOrder, WholeQuestion, WhoseLine,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// A program: the shown code, and the folded lines around it.
type Program = Example & { prints: string }
const run = (code: string, prints: string, around: { before?: string; after?: string } = {}): Program => ({ language: 'csharp', code, prints, ...around })
const website = serverOn(4140)

// ---- part 1 ----

const consolePackage = `#:package Microsoft.Extensions.Logging.Console@10.0.10
#:property PublishAot=false
using Microsoft.Extensions.Logging;

`
const kitchen = (setting = '') => `using var factory = LoggerFactory.Create(logging =>
    logging.AddConsole()${setting});
var log = factory.CreateLogger("Kitchen");

log.LogDebug("the water has 96 degrees");
log.LogInformation("one tea was sold");
log.LogWarning("the bank was slow");
log.LogError("order 7 was not saved");`

const levels: Part = {
  title: { az: 'log nədir və nə qədər vacibdir?', en: 'what is a log, and how important is it?' },
  paragraphs: [
    {
      az: 'sayt sənin kompüterində deyil, serverdə işləyir. gecə nəsə pozulsa, ekrana baxan yoxdur. log proqramın özü haqqında yazdığı gündəlikdir. `Console.WriteLine` da yazır, amma `ILogger` hər sətrə iki şey əlavə edir: nə qədər vacibdir və hansı class yazıb.',
      en: 'your site doesn’t run on your computer but on a server. if something breaks at night, nobody is looking at the screen. a log is the diary that a program keeps about itself. `Console.WriteLine` writes too, but `ILogger` adds two things to each line: how important it is, and which class wrote it.',
    },
    {
      az: 'vaciblik log level adlanır, azdan çoxa: `Trace` və `Debug` (xırda detallar), `Information` (adi iş: çay satıldı), `Warning` (qəribə hal, amma iş alındı), `Error` (bu iş alınmadı), `Critical` (hamıya aid qəza, məsələn disk dolub).',
      en: 'the importance is called the log level, from low to high: `Trace` and `Debug` (small details), `Information` (ordinary work: a tea was sold), `Warning` (something odd, but the work got done), `Error` (this piece of work failed), `Critical` (trouble for everybody, like a full disk).',
    },
    {
      az: 'ən aşağı level-i sən seçirsən, ondan aşağısı yazılmır. seçməsən, `Information`-dan başlayır. saytda logger-i özün yaratmırsan: constructor-da `ILogger<Kitchen>` istəyirsən, service container verir. level-lər isə `appsettings.json`-dadır, `Logging` hissəsində. konsol proqramında isə əvvəl `dotnet add package Microsoft.Extensions.Logging.Console --version 10.0.16` lazımdır, faylın başında da `using Microsoft.Extensions.Logging;`.',
      en: 'you choose the lowest level, and nothing below it is written. if you don’t, it starts at `Information`. in a site you don’t create the logger yourself: you ask for an `ILogger<Kitchen>` in the constructor, and the service container gives it to you. the levels are in `appsettings.json`, in the section `Logging`. a console program first needs `dotnet add package Microsoft.Extensions.Logging.Console --version 10.0.16`, and `using Microsoft.Extensions.Logging;` at the top of the file.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'mətbəx dörd sətir yazır. nərgiz hansıları saxlasın?', en: 'the kitchen writes four lines. which ones does nərgiz keep?' },
  choices: [
    {
      label: { az: 'heç nə seçməsin', en: 'no setting at all' },
      mood: 'calm',
      says: { az: 'suyun dərəcəsi mənə lazım deyil. qalanı qalsın.', en: 'i don’t need the water’s degrees. keep the rest.' },
      example: run(kitchen(), 'info: Kitchen[0]\n      one tea was sold\nwarn: Kitchen[0]\n      the bank was slow\nfail: Kitchen[0]\n      order 7 was not saved', { before: consolePackage }),
      meaning: {
        az: '`Debug` sətri yazılmadı. `info`, `warn`, `fail` konsolun qısaltmalarıdır: Information, Warning, Error. `Kitchen` category-dir, yəni kim yazıb. `[0]` hadisənin nömrəsidir, biz verməmişik deyə 0-dır.',
        en: 'the `Debug` line was not written. `info`, `warn` and `fail` are the short names of the console: Information, Warning, Error. `Kitchen` is the category, so who wrote it. `[0]` is the number of the event, it is 0 because we gave none.',
      },
      Picture: FromInformation,
    },
    {
      label: { az: '`Warning`-dən başlasın', en: 'from `Warning` up' },
      mood: 'smug',
      says: { az: 'yalnız pis xəbər. sakit gecədir.', en: 'only bad news. a quiet night.' },
      example: run(kitchen('\n        .SetMinimumLevel(LogLevel.Warning)'), 'warn: Kitchen[0]\n      the bank was slow\nfail: Kitchen[0]\n      order 7 was not saved', { before: consolePackage }),
      meaning: {
        az: 'log qısaldı, yerə və pula qənaət olundu. əvəzində satılan çay görünmür: “gecə ümumiyyətlə kimsə gəlib?” sualına bu log cavab vermir.',
        en: 'the log got shorter, which saves space and money. but the tea that was sold is gone: “did anybody come at night at all?” is a question this log can’t answer.',
      },
      Picture: FromWarning,
    },
    {
      label: { az: 'yalnız mətbəxdə `Debug`', en: '`Debug`, but only in the kitchen' },
      mood: 'furious',
      says: { az: 'mətbəxdə nəsə var. hər damlanı yazın!', en: 'something is going on in there. write down each drop!' },
      example: run(`using var factory = LoggerFactory.Create(logging =>
    logging.AddConsole()
        .AddFilter("Kitchen", LogLevel.Debug));
var log = factory.CreateLogger("Kitchen");
var bank = factory.CreateLogger("Bank");

log.LogDebug("the water has 96 degrees");
log.LogInformation("one tea was sold");
bank.LogDebug("calling the bank");
bank.LogInformation("2 manat were paid");`, 'dbug: Kitchen[0]\n      the water has 96 degrees\ninfo: Kitchen[0]\n      one tea was sold\ninfo: Bank[0]\n      2 manat were paid', { before: consolePackage }),
      meaning: {
        az: 'səhvi axtaranda bir category-ni ətraflı yazdırırsan, qalanları sakit qalır. işini bitirəndən sonra geri qaytar: `Debug` çox yer tutur və içində gizli məlumat ola bilər.',
        en: 'while you look for a mistake, one category writes in detail and the others stay quiet. put it back when you are done: `Debug` takes a lot of space and may hold private data.',
      },
      Picture: OneCategory,
    },
  ],
}

// ---- part 2 ----

const jsonLog = `${consolePackage}using var factory = LoggerFactory.Create(logging =>
    logging.AddJsonConsole(options =>
        options.JsonWriterOptions = new() { Indented = true }));
var log = factory.CreateLogger("Kitchen");

`
const listLog = `#:package Microsoft.Extensions.Diagnostics.Testing@10.11.1
#:property PublishAot=false
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Testing;

// This logger keeps its lines in a list, so that we can search them.
var log = new FakeLogger();

`
const search = `

// Which lines have a field "Table" with the value 4?
foreach (var line in log.Collector.GetSnapshot())
{
    if (line.GetStructuredStateValue("Table") == "4")
    {
        Console.WriteLine("found: " + line.Message);
    }
}`

const templates: Part = {
  title: { az: 'cümlə yox, adlı dəyərlər', en: 'named values instead of a sentence' },
  paragraphs: [
    {
      az: 'min sətirlik log-da “4-cü masada nə olub?” sualına gözlə cavab tapmaq olmur. structured logging hər dəyəri adı ilə saxlayır: `Table` 4-dür, `Manat` 8-dir. onda log-u cədvəl kimi axtara bilərsən.',
      en: 'in a log of a thousand lines you can’t answer “what happened at table 4?” by eye. structured logging keeps every value under a name: `Table` is 4, `Manat` is 8. then you can search the log like a table.',
    },
    {
      az: 'bunun üçün `"table {Table} paid {Manat} manat"` kimi bir message template yazılır, dəyərlər vergüldən sonra ayrıca verilir. bu, `$"…"` deyil: qabağında dollar yoxdur. `$` ilə yazsan, cümlə hazır mətn kimi gedir və adlar itir.',
      en: 'for that, `"table {Table} paid {Manat} manat"` is written as a message template, and the values come separately, after a comma. this is not `$"…"`: there is no dollar in front. with a `$` the sentence arrives as finished text, and the names are lost.',
    },
    {
      az: 'dəyərlər yerlərinə ada görə yox, sıraya görə düşür: birinci dəyər birinci mötərizəyə. bir də adı hər yerdə eyni saxla: bir yerdə `Table`, o birində `TableNo` yazsan, axtarış yarısını tapacaq.',
      en: 'the values go to their places by order and not by name: the first value to the first pair of braces. and use the same name everywhere: write `Table` in one place and `TableNo` in another, and a search will find only half.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran 4-cü masanın izini axtarır. log necə yazılıb?', en: 'kamran is on the trail of table 4. how was the log written?' },
  choices: [
    {
      label: { az: 'template ilə', en: 'with a template' },
      mood: 'happy',
      says: { az: 'ad, masa, məbləğ! ideal şahid!', en: 'name, table, sum! the perfect witness!' },
      example: run(`int table = 4;
int manat = 8;
log.LogInformation(
    "table {Table} paid {Manat} manat",
    table, manat);`, '{\n  "EventId": 0,\n  "LogLevel": "Information",\n  "Category": "Kitchen",\n  "Message": "table 4 paid 8 manat",\n  "State": {\n    "Table": 4,\n    "Manat": 8,\n    "{OriginalFormat}": "table {Table} paid {Manat} manat"\n  }\n}', { before: jsonLog }),
      meaning: {
        az: 'eyni logger, bu dəfə JSON yazır. `State`-də adlar və dəyərlər ayrıca durur, `{OriginalFormat}` isə template-in özüdür: bütün “ödədi” sətirlərini onunla tapmaq olar. (oxunsun deyə JSON-u sətirlərə böldürmüşük.)',
        en: 'the same kind of logger, this time it writes JSON. in `State` the names and values stand on their own, and `{OriginalFormat}` is the template itself: you can use it to find all “paid” lines. (we let it spread the JSON over several lines, to make it readable.)',
      },
      Picture: NamedValues,
    },
    {
      label: { az: '`$"…"` ilə', en: 'with `$"…"`' },
      mood: 'crying',
      says: { az: 'hər şeyi danışdı, heç nəyi göstərmədi…', en: 'it told me everything and showed me nothing…' },
      example: run(`int table = 4;
int manat = 8;
log.LogInformation(
    $"table {table} paid {manat} manat");`, '{\n  "EventId": 0,\n  "LogLevel": "Information",\n  "Category": "Kitchen",\n  "Message": "table 4 paid 8 manat",\n  "State": {\n    "{OriginalFormat}": "table 4 paid 8 manat"\n  }\n}', { before: jsonLog }),
      meaning: {
        az: 'insan üçün `Message` eynidir. amma `State`-də nə `Table` var, nə `Manat`. üstəlik hər masa üçün “template” də başqadır, oxşar sətirləri yığmaq olmur.',
        en: 'to a person the `Message` is the same. but `State` has no `Table` and no `Manat`. and the “template” is a different one for every table, so similar lines can’t be put together.',
      },
      Picture: OnlyText,
    },
    {
      label: { az: '`Table` = 4 axtarışı', en: 'a search for `Table` = 4' },
      mood: 'smug',
      says: { az: 'iki iz, bir masa. iş açıldı.', en: 'two traces, one table. case solved.' },
      example: run(`log.LogInformation(
    "table {Table} paid {Manat} manat", 4, 8);
log.LogInformation(
    "table {Table} paid {Manat} manat", 5, 4);
log.LogInformation(
    "table {Table} wants the bill", 4);`, 'found: table 4 paid 8 manat\nfound: table 4 wants the bill', { before: listLog, after: search }),
      meaning: {
        az: 'ikinci sətirdə də “4” var, amma bu, manatdır. adlı axtarış onu qarışdırmadı. axtaran kod “bütün fayl”-dadır. əsl saytda bunu log-ları yığan proqram edir.',
        en: 'the second line has a 4 in it too, but that one is manat. the search by name didn’t mix them up. the searching code is in “the whole file”. for a real site, a program that collects logs does this.',
      },
      Picture: FoundByTable,
    },
    {
      label: { az: 'dəyərlərin yeri dəyişib', en: 'with the values swapped' },
      mood: 'shocked',
      says: { az: 'səkkizinci masa? bizdə beş masa var!', en: 'table eight? we only have five!' },
      example: run(`int table = 4;
int manat = 8;
log.LogInformation(
    "table {Table} paid {Manat} manat",
    manat, table);`, '{\n  "EventId": 0,\n  "LogLevel": "Information",\n  "Category": "Kitchen",\n  "Message": "table 8 paid 4 manat",\n  "State": {\n    "Table": 8,\n    "Manat": 4,\n    "{OriginalFormat}": "table {Table} paid {Manat} manat"\n  }\n}', { before: jsonLog }),
      meaning: {
        az: 'ad `Table`, dəyər isə `manat`: C# bunu səhv saymır, xəta da yoxdur. yanlış log heç log olmamasından da pis ola bilər, çünki ona inanırsan.',
        en: 'the name is `Table`, but the value is `manat`: C# doesn’t see a mistake, and there is no error. a wrong log can be worse than none, because you believe it.',
      },
      Picture: SwappedValues,
    },
  ],
}

// ---- part 3 ----

const plainLog = `${consolePackage}using var factory = LoggerFactory.Create(logging =>
    logging.AddSimpleConsole(options =>
        options.SingleLine = true));
var log = factory.CreateLogger("Kitchen");

`
const orderRecord = `

record Order(int Id, int Manat, string Phone, string Card);`
const newOrder = `var order = new Order(
    7, 8, "050 404", "4040 4040");
`
const guestQuestion = `string question =
    "i am leyla, i have a nut allergy, call 050 404";
`

const secrets: Part = {
  title: { az: 'log-a nə yazmaq olmaz?', en: 'what must not go into a log?' },
  paragraphs: [
    {
      az: 'log-u çox adam oxuyur: komanda, bəzən başqa şirkətin log servisi. o, aylarla qala bilər, nüsxələri də olur. ona görə iki şey yazılmır: sirlər (parol, API key, token, kart nömrəsi) və şəxsi məlumat (ad, telefon, ünvan, sağlamlıq).',
      en: 'many people read a log: the team, and sometimes the log service of another company. it can stay for months, and there are copies. so two things stay out of it: secrets (passwords, API keys, tokens, card numbers) and personal data (names, phones, addresses, health).',
    },
    {
      az: 'onlar çox vaxt gizlicə düşür: bütöv obyekt yazılanda, sorğunun header-lərində və ünvanında, exception-un mesajında, `Debug` sətirlərində, scope-da. ona görə nəyi gizlətmək lazım olduğunu düşünmə, nəyi yazmaq lazım olduğunu seç: nömrə, məbləğ, nəticə.',
      en: 'they often slip in unseen: when a whole object is written, in the headers and the address of a request, in the message of an exception, in `Debug` lines, in a scope. so don’t think about what to hide, choose what to write: a number, a sum, a result.',
    },
    {
      az: 'süni intellektə göndərilən prompt və onun cavabı da belədir. qonaq oraya istədiyini yaza bilər: adını, xəstəliyini, hətta parolunu. onları adi log-a bütöv yazma. sirr artıq log-a düşübsə, sətri silmək azdır: həmin açarı da dəyiş.',
      en: 'a prompt that goes to an AI and its answer are like that too. a guest can write anything there: a name, an illness, even a password. don’t write them whole into an ordinary log. and if a secret is already in a log, deleting the line is not enough: replace the key as well.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud sifarişi və qonağın sualını gündəliyə yazır. nəyi yazsın?', en: 'noxud writes an order and a guest’s question into the diary. how much of it?' },
  choices: [
    {
      label: { az: 'bütün sifarişi', en: 'the whole order' },
      mood: 'happy',
      says: { az: 'hər şeyi yazdım! kartın nömrəsini də!', en: 'i wrote down everything! the card number too!' },
      example: run(`${newOrder}log.LogInformation("sold: {Order}", order);`, 'info: Kitchen[0] sold: Order { Id = 7, Manat = 8, Phone = 050 404, Card = 4040 4040 }', { before: plainLog, after: orderRecord }),
      meaning: {
        az: 'bir ad yazdıq, dörd dəyər çıxdı: `record` mətnə çevriləndə bütün sahələrini göstərir. sabah kimsə ona `Email` əlavə etsə, o da özü log-a düşəcək. (telefon və kart uydurmadır.)',
        en: 'we wrote one name and four values came out: a `record` shows all its fields when it turns into text. if somebody adds an `Email` to it tomorrow, that will land in the log by itself. (the phone and the card are made up.)',
      },
      Picture: WholeOrder,
    },
    {
      label: { az: 'nömrəsini və məbləği', en: 'its number and the sum' },
      mood: 'smug',
      says: { az: 'yeddinci sifariş. kimin? bilirəm, demirəm!', en: 'order seven. whose? i know, and i won’t tell!' },
      example: run(`${newOrder}log.LogInformation(
    "sold: order {Id}, {Manat} manat",
    order.Id, order.Manat);`, 'info: Kitchen[0] sold: order 7, 8 manat', { before: plainLog, after: orderRecord }),
      meaning: {
        az: 'sifarişin qalanı lazım olsa, icazəsi olan adam onu nömrə ilə database-də tapar. diqqət: nömrə də adama aparır, yəni log yenə hamıya açıq olmamalıdır.',
        en: 'if the rest of the order is needed, somebody with permission finds it in the database by its number. careful: the number leads to a person too, so the log still must not be open to everybody.',
      },
      Picture: OnlyNumber,
    },
    {
      label: { az: 'qonağın AI-a sualını', en: 'the guest’s question to the AI' },
      mood: 'shocked',
      says: { az: 'xəstəliyini gündəliyə yazdım?! bağışla!', en: 'i put an illness into the diary?! sorry!' },
      example: run(`${guestQuestion}log.LogInformation("asked: {Question}", question);`, 'info: Kitchen[0] asked: i am leyla, i have a nut allergy, call 050 404', { before: plainLog }),
      meaning: {
        az: 'bir sətirdə ad, sağlamlıq və telefon. qonaq bunu köməkçiyə yazmışdı, sənin komandana yox. (qonaq da, sualı da uydurmadır.)',
        en: 'a name, health and a phone number in one line. the guest wrote this to the assistant, not to your team. (the guest and the question are made up.)',
      },
      Picture: WholeQuestion,
    },
    {
      label: { az: 'sualın nömrəsini və uzunluğunu', en: 'the number and length of the question' },
      mood: 'happy',
      says: { az: 'qırx altı işarə! hansılar? sirr!', en: 'forty-six characters! which ones? a secret!' },
      example: run(`${guestQuestion}log.LogInformation(
    "question {Number}: {Length} characters",
    12, question.Length);`, 'info: Kitchen[0] question 12: 46 characters', { before: plainLog }),
      meaning: {
        az: 'xərci və xətanı axtarmaq üçün çox vaxt bu bəs edir. mətnlərin özü lazımdırsa, bu ayrıca qərardır: qonağa de, ayrıca yerdə qısa müddət saxla və kimin oxuya bildiyini məhdudlaşdır.',
        en: 'this is often enough to look into cost and errors. if you do need the texts, that is a decision of its own: tell the guests, keep them in a separate place for a short time, and limit who can read them.',
      },
      Picture: OnlyLength,
    },
  ],
}

// ---- part 4 ----

const steps = `Cook(7, "tea is ready");
Cook(8, "tea is ready");
Cook(8, "the oven broke");
Cook(7, "cake is ready");

`
const scopeLog = plainLog.replace('    logging.AddSimpleConsole(options =>\n        options.SingleLine = true));', '    logging.AddSimpleConsole(options =>\n    {\n        options.SingleLine = true;\n        options.IncludeScopes = true;\n    }));')

const correlation: Part = {
  title: { az: 'bu sətir kimindir? correlation', en: 'whose line is this? correlation' },
  paragraphs: [
    {
      az: 'saytda çox qonaq eyni anda olur və onların sətirləri log-da bir-birinə qarışır. correlation o deməkdir ki, bir işə aid bütün sətirlər eyni nömrəni daşıyır. onda bir nömrə ilə bir qonağın bütün hekayəsini yığırsan.',
      en: 'a site has many guests at the same moment, and their lines get mixed up in the log. correlation means that all lines of one piece of work carry the same number. with that number you can collect the whole story of one guest.',
    },
    {
      az: 'nömrəni hər sətrə əllə yazmaq lazım deyil. `log.BeginScope("order {Order}", 7)` scope açır: `using` bloku bitənə qədər yazılan hər sətir “order 7”-ni özü alır. konsolda bunu görmək üçün `IncludeScopes = true` lazımdır.',
      en: 'you don’t have to write the number into each line by hand. `log.BeginScope("order {Order}", 7)` opens a scope: until the `using` block ends, every line gets “order 7” by itself. to see it on the console you need `IncludeScopes = true`.',
    },
    {
      az: 'ASP.NET Core hər sorğuya özü bir nömrə verir: trace id. “xətaların idarəsi” dərsində xəta cavabındakı `traceId` bununla bağlıdır: qonaq onu sənə göndərsə, log-da həmin sorğunu tapa bilərsən: ortasındakı 32 işarəni axtar. konsol onu da yalnız `IncludeScopes = true` ilə göstərir. sayt başqa servisə zəng edəndə `HttpClient` nömrəni `traceparent` adlı header-də ötürür.',
      en: 'ASP.NET Core gives every request a number by itself: the trace id. the `traceId` in the error answers of the lesson “error handling” belongs to it: if a guest sends it to you, you can find that request in the log: search for the 32 characters in the middle. the console shows it only with `IncludeScopes = true` too. when your site calls another service, `HttpClient` passes the number on in a header called `traceparent`.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri iki sifarişin sətirlərini qarışdırdı. kimin peçi xarab olub?', en: 'xəzri mixed up the lines of two orders. whose oven broke?' },
  choices: [
    {
      label: { az: 'nömrəsiz sətirlər', en: 'lines without a number' },
      mood: 'happy',
      says: { az: 'hamısını qarışdırdım! indi tap görüm!', en: 'i shuffled them all! now go and find it!' },
      example: run(`${steps}void Cook(int order, string step)
{
    log.LogInformation("{Step}", step);
}`, 'info: Kitchen[0] tea is ready\ninfo: Kitchen[0] tea is ready\ninfo: Kitchen[0] the oven broke\ninfo: Kitchen[0] cake is ready', { before: plainLog }),
      meaning: {
        az: 'dörd düz sətir, amma sual cavabsız qalır: tortu gözləyən kimdir? iki qonaqla belədirsə, gör iki yüz qonaqla necə olar.',
        en: 'four correct lines, and still no answer: who is waiting for a cake? if it is like this with two guests, think of two hundred.',
      },
      Picture: WhoseLine,
    },
    {
      label: { az: 'hər sifarişə bir scope', en: 'a scope for each order' },
      mood: 'crying',
      says: { az: 'nömrələri üfürə bilmirəm… yapışıblar…', en: 'i can’t blow the numbers off… they’re stuck…' },
      example: run(`${steps}void Cook(int order, string step)
{
    using (log.BeginScope("order {Order}", order))
    {
        log.LogInformation("{Step}", step);
    }
}`, 'info: Kitchen[0] => order 7 tea is ready\ninfo: Kitchen[0] => order 8 tea is ready\ninfo: Kitchen[0] => order 8 the oven broke\ninfo: Kitchen[0] => order 7 cake is ready', { before: scopeLog }),
      meaning: {
        az: '`=>`-dan sonra scope yazılır. peç 8-ci sifarişdə xarab olub. `IncludeScopes = true` olan JSON-da `Order` ayrıca dəyər olur, onunla axtarmaq da olur.',
        en: 'the scope stands after the `=>`. the oven broke during order 8. in JSON with `IncludeScopes = true`, `Order` becomes a value of its own, so you can search for it too.',
      },
      Picture: OrderOnEachLine,
    },
    {
      label: { az: 'iki servis, bir trace id', en: 'two services, one trace id' },
      mood: 'shocked',
      says: { az: 'nömrə məndən tez çatdı?! necə?!', en: 'the number got there before me?! how?!' },
      example: website(program(`app.MapGet("/bake", () =>
    Activity.Current?.TraceId.ToString());

app.MapGet("/order", async (HttpClient client) =>
{
    var mine = Activity.Current?.TraceId.ToString();
    string baker = await client.GetStringAsync(
        "http://localhost:4140/bake");
    return "same trace id: " + (mine == baker);
});`, 'builder.Services.AddHttpClient();\n'), ['GET /order'], 'GET /order -> 200 same trace id: True', {
        usings: 'using System.Diagnostics;\n',
        files: `// The logs are on, as in an ordinary site, only the console stays quiet.
Environment.SetEnvironmentVariable(
    "Logging__LogLevel__Default", "Information");
Environment.SetEnvironmentVariable(
    "Logging__Console__LogLevel__Default", "None");
`,
      }),
      meaning: {
        az: '`Activity.Current` hazırkı sorğudur, `TraceId` onun nömrəsi. `/order` peçdən soruşdu, peç eyni nömrəni gördü. nömrə hər dəfə başqadır, ona görə yalnız eyni olub-olmadığını yazırıq. burada ikisi bir saytdadır, ayrı saytlarda da belə ötürülür.',
        en: '`Activity.Current` is the request that is running, and `TraceId` is its number. `/order` asked the baker, and the baker saw the same number. it is a new one each time, so we only write whether they match. here both are in one site, but it is passed on between separate sites too.',
      },
      Picture: SameTrace,
    },
  ],
}

// ---- parts 5 and 6 ----

const healthUsing = 'using Microsoft.Extensions.Diagnostics.HealthChecks;\n'
const checkDatabase = `

// Our switch in place of a real database.
HealthCheckResult AskDatabase()
{
    if (databaseWorks) { return HealthCheckResult.Healthy(); }
    return HealthCheckResult.Unhealthy(
        "no answer from db-404:5432");
}`
const health = (works: boolean, tags: string, maps: string) => `bool databaseWorks = ${works};

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddHealthChecks()
    .AddCheck("database", AskDatabase${tags});
var app = builder.Build();

${maps}
app.Run();`
const liveOnly = `app.MapHealthChecks("/live",
    new() { Predicate = check => false });`
const readyOnly = `app.MapHealthChecks("/ready", new()
{
    Predicate = check =>
        check.Tags.Contains("ready")
});`

const liveness: Part = {
  title: { az: 'liveness: sağsanmı?', en: 'liveness: are you alive?' },
  paragraphs: [
    {
      az: 'log-u sonra oxuyursan, health check isə indi cavab verir. bu, saytın xüsusi ünvanıdır, onu insan yox, platforma soruşur: saytı işlədən proqram, məsələn Kubernetes. o, bir neçə saniyədən bir sorğu göndərir və status code-a baxır: 200 yaxşıdır, 503 pis.',
      en: 'you read a log afterwards, but a health check answers now. it is a special address of your site, and it is not a person who asks but the platform: the program that runs your site, like Kubernetes. it sends a request every few seconds and looks at the status code: 200 is good, 503 is bad.',
    },
    {
      az: 'liveness bir sual verir: “proqram sağdır, yoxsa ilişib qalıb?”. cavab bir neçə dəfə dalbadal pis olsa, platforma saytı yenidən başladır (restart). ona görə bura yalnız restart-ın düzəldə biləcəyi şey yazılır. yoxlamanın kodu üçün `using Microsoft.Extensions.Diagnostics.HealthChecks;` yaz.',
      en: 'liveness asks one question: “is the program alive, or is it stuck?”. if the answer is bad several times in a row, the platform restarts the site. so only something that a restart can repair belongs here. for the code of a check, write `using Microsoft.Extensions.Diagnostics.HealthChecks;`.',
    },
    {
      az: 'database-i bura yazma. database yıxılanda restart onu qaldırmır, sənin sağlam saytını isə söndürür. ASP.NET Core-da `Predicate` hansı yoxlamaların işləyəcəyini seçir, `check => false` “heç biri” deməkdir: sayt cavab verirsə, deməli sağdır.',
      en: 'don’t put the database in here. when the database is down, a restart doesn’t bring it back, but it does switch off your healthy site. in ASP.NET Core, `Predicate` chooses which checks run, and `check => false` means “none of them”: if the site can answer, it is alive.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'database yıxılıb. platforma dolmadan soruşur: “sağsan?”', en: 'the database is down. the platform asks dolma: “are you alive?”' },
  choices: [
    {
      label: { az: '`/live` yalnız sayta baxır', en: '`/live` looks at the site only' },
      mood: 'sleepy',
      says: { az: 'sağam. işləmirəm, amma sağam.', en: 'alive. not working, but alive.' },
      example: website(health(false, '', liveOnly) + checkDatabase, ['GET /live'], 'GET /live -> 200 Healthy', { usings: healthUsing, shown: health(false, '', liveOnly) }),
      meaning: {
        az: 'database yoxdur, sayt isə cavab verir: 200 və `Healthy` (sağlam) sözü. restart olmadı. database-siz səhifələr, məsələn ana səhifə, işləməyə davam edir.',
        en: 'the database is gone, but the site answers: a 200 and the word `Healthy`. there is no restart. pages that don’t need the database, like the front page, go on working.',
      },
      Picture: AliveAlone,
    },
    {
      label: { az: '`/live` database-dən də soruşur', en: '`/live` asks the database too' },
      mood: 'furious',
      says: { az: 'database xəstədir, məni oyadırlar!', en: 'the database is ill, and they wake me up!' },
      example: website(health(false, '', 'app.MapHealthChecks("/live");') + checkDatabase, ['GET /live'], 'GET /live -> 503 Unhealthy', { usings: healthUsing, shown: health(false, '', 'app.MapHealthChecks("/live");') }),
      meaning: {
        az: '`Predicate` yoxdursa, bütün yoxlamalar işləyir. biri pisdirsə, cavab 503 `Unhealthy`-dir (sağlam deyil), platforma da sağlam saytı söndürüb-yandırır. `AskDatabase` bizim düymədir: `databaseWorks` onu yandırıb-söndürür.',
        en: 'without a `Predicate` all checks run. if one is bad, the answer is a 503 and `Unhealthy`, and the platform restarts a healthy site. `AskDatabase` is a switch of ours: `databaseWorks` turns it on and off.',
      },
      Picture: LiveAsksDatabase,
    },
    {
      label: { az: 'üç sayt, iki dəqiqə sonra', en: 'three sites, two minutes later' },
      mood: 'crying',
      says: { az: 'üçümüzü də oyatdılar. iki dəfə.', en: 'they woke all three of us. twice.' },
      example: run(`bool databaseWorks = false;
string[] sites = ["a", "b", "c"];

for (int minute = 1; minute <= 2; minute++)
{
    foreach (string site in sites)
    {
        // The mistake: a restart for the database.
        if (!databaseWorks)
        {
            Console.WriteLine(
                $"{minute}: restart {site}");
        }
    }
}`, '1: restart a\n1: restart b\n1: restart c\n2: restart a\n2: restart b\n2: restart c'),
      meaning: {
        az: 'bu, platformanın sadə modelidir. bir database yıxıldı, amma üç saytın hamısı eyni anda söndü, və database qalxana qədər belə davam edəcək. indi heç bir səhifə açılmır.',
        en: 'this is a simple model of the platform. one database went down, but all three sites went off at once, and it goes on until the database is back. now no page opens at all.',
      },
      Picture: RestartRound,
    },
  ],
}

const talkative = `app.MapHealthChecks("/ready", new()
{
    ResponseWriter = (context, report) =>
        context.Response.WriteAsync(
            report.Entries["database"].Description!)
});`

const readiness: Part = {
  title: { az: 'readiness: qonaq qəbul edirsənmi?', en: 'readiness: can you take guests?' },
  paragraphs: [
    {
      az: 'readiness başqa sualdır: “indi sənə qonaq göndərim?”. cavab pisdirsə, platforma saytı söndürmür, yalnız yeni sorğuları ona göndərmir və bir azdan yenə soruşur. saytın onsuz işləyə bilmədiyi şeylər, məsələn database, buraya yazılır.',
      en: 'readiness is another question: “shall i send you guests now?”. if the answer is bad, the platform doesn’t switch the site off, it only stops sending it new requests and asks again a little later. what your site can’t work without, like the database, belongs here.',
    },
    {
      az: 'yoxlamaya `tags: ["ready"]` işarəsi verilir, `/ready` ünvanı isə yalnız bu işarəli yoxlamaları işlədir. əsl saytda database-i `AddDbContextCheck<TeaHouse>(tags: ["ready"])` yoxlaya bilər: o, qoşula bilirmi, ona baxır. işarəni unutsan, `/ready` bu yoxlamanı işlətmir və database yıxılanda da 200 verə bilər. paketi: `dotnet add package Microsoft.Extensions.Diagnostics.HealthChecks.EntityFrameworkCore --version 10.0.16`. yoxlama tez olsun, çünki hər sorğuda yenidən işləyir.',
      en: 'a check gets the mark `tags: ["ready"]`, and the address `/ready` runs only the checks with that mark. in a real site `AddDbContextCheck<TeaHouse>(tags: ["ready"])` can do the checking: it looks whether it can connect. if you forget the mark, `/ready` skips this check and can say 200 even when the database is down. the package: `dotnet add package Microsoft.Extensions.Diagnostics.HealthChecks.EntityFrameworkCore --version 10.0.16`. keep a check quick, because it runs again with every request.',
    },
    {
      az: 'bu ünvanı yad adam da aça bilərsə, o, içəridə nə olduğunu bilməməlidir: server adı, versiya, xəta mətni yox, yalnız bir söz. default cavab elə belədir. daha yaxşısı: ünvanı yalnız daxili şəbəkəyə aç. (`RequireAuthorization()` da var, amma onda platforma da daxil ola bilməlidir, yoxsa düzgün cavab almır.) təfərrüat log-a getsin.',
      en: 'if strangers can open this address, it must not tell them what is inside: no server name, no version, no error text, only one word. the default answer is just that. better still: open the address to your inner network only. (there is `RequireAuthorization()` too, but then the platform has to log in as well, or it doesn’t get the right answer.) the details belong in the log.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo qapıda durub. qonaq buraxsın?', en: 'samo stands at the door. can guests come in?' },
  choices: [
    {
      label: { az: 'database yıxılıb', en: 'the database is down' },
      mood: 'smug',
      says: { az: 'qaynayıram, əzizim, amma su yoxdur. gözləyin.', en: 'i am hot, my dear, but there’s no water. wait.' },
      example: website(health(false, ',\n        tags: ["ready"]', `${liveOnly}\n${readyOnly}`) + checkDatabase, ['GET /live', 'GET /ready'], 'GET /live -> 200 Healthy\nGET /ready -> 503 Unhealthy', { usings: healthUsing, shown: health(false, ',\n        tags: ["ready"]', `${liveOnly}\n${readyOnly}`) }),
      meaning: {
        az: 'iki sual, iki cavab: sağdır, amma hazır deyil. restart yoxdur, yeni qonaq da göndərilmir. bütün saytlar eyni database-ə bağlıdırsa, heç biri hazır olmayacaq, buna görə qonağa göstərməyə bir səhifə də düşün.',
        en: 'two questions, two answers: alive, but not ready. no restart, and no new guests either. if all your sites use the same database, none of them will be ready, so think of a page to show the guests then.',
      },
      Picture: NotReady,
    },
    {
      label: { az: 'database qalxıb', en: 'the database is back' },
      mood: 'loving',
      says: { az: 'su gəldi! buyurun, əzizlərim!', en: 'the water is back! come in, my dears!' },
      example: website(health(true, ',\n        tags: ["ready"]', `${liveOnly}\n${readyOnly}`) + checkDatabase, ['GET /live', 'GET /ready'], 'GET /live -> 200 Healthy\nGET /ready -> 200 Healthy', { usings: healthUsing, shown: health(true, ',\n        tags: ["ready"]', `${liveOnly}\n${readyOnly}`) }),
      meaning: {
        az: 'kod eynidir, yalnız `databaseWorks` dəyişib. platforma növbəti sualda 200 aldı və qonaqları yenidən göndərdi. saytı heç kim söndürmədi.',
        en: 'the code is the same, only `databaseWorks` changed. the platform got a 200 the next time it asked, and it sends guests again. nobody had to switch the site off.',
      },
      Picture: ReadyAgain,
    },
    {
      label: { az: 'cavab hər şeyi danışır', en: 'the answer tells everything' },
      mood: 'happy',
      says: { az: 'qapıdakı yad adama evin planını verdim! nə var ki?', en: 'i gave a stranger the plan of our house! why?' },
      example: website(health(false, '', talkative) + checkDatabase, ['GET /ready'], 'GET /ready -> 503 no answer from db-404:5432', { usings: healthUsing, shown: health(false, '', talkative) }),
      meaning: {
        az: '`ResponseWriter` cavabı özün yazmağa imkan verir. burada o, yoxlamanın izahını olduğu kimi göndərdi: yad adam database-in adını və port-unu öyrəndi. (ünvan uydurmadır.) bu ayarı sil, default bir söz qalsın.',
        en: '`ResponseWriter` lets you write the answer yourself. here it sent out the description of the check as it is: a stranger learned the name and the port of the database. (the address is made up.) delete that setting, and the single word of the default comes back.',
      },
      Picture: TooTalkative,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'which-level', idea: 'levels',
    question: { az: 'bank birinci dəfə cavab vermədi, ikinci cəhddə ödəniş alındı. hansı level?', en: 'the bank didn’t answer at first, but the second attempt worked and the payment went through. which level?' },
    options: [same('`Warning`'), same('`Error`'), same('`Critical`'), same('`Trace`')],
    explanation: {
      az: 'qəribə hal olub, amma iş alınıb. `Error` ödəniş alınmayanda yazılır.',
      en: 'something odd happened, but the work got done. `Error` is for a payment that failed.',
    },
  },
  {
    kind: 'choice', id: 'minimum-level', idea: 'levels',
    question: { az: 'ən aşağı level `Warning` seçilib. neçə sətir yazılacaq?', en: 'the lowest level is set to `Warning`. how many lines will be written?' },
    example: { language: 'csharp', code: 'log.LogInformation("door opened");\nlog.LogDebug("the key was turned");\nlog.LogWarning("the lock is old");\nlog.LogError("the door fell off");\nlog.LogInformation("guest came in");' },
    options: [same('2'), same('1'), same('3'), same('5')],
    explanation: {
      az: '`Warning` və ondan yuxarı: `Warning` və `Error`. `Debug` və `Information` aşağıdadır.',
      en: '`Warning` and everything above it: `Warning` and `Error`. `Debug` and `Information` are below.',
    },
  },
  {
    kind: 'choice', id: 'dollar', idea: 'templates',
    question: { az: 'log-da `Room` dəyərinə görə axtarmaq istəyirsən. hansı sətir buna imkan verir?', en: 'you want to search the log by the value `Room`. which line makes that possible?' },
    options: [
      same('`log.LogInformation("room {Room} is free", 12)`'),
      same('`log.LogInformation($"room {Room} is free, yes")`'),
      same('`log.LogInformation("room " + Room + " is free")`'),
      same('`log.LogInformation("Room: 12 is free, really")`'),
    ],
    explanation: {
      az: 'dollarsız template və vergüldən sonra dəyər: logger ikisini ayrıca alır. qalanlarda ona hazır mətn çatır.',
      en: 'a template without a dollar, and the value after a comma: the logger gets the two separately. the others give it finished text.',
    },
  },
  {
    kind: 'choice', id: 'by-order', idea: 'templates',
    question: { az: 'bu sətir hansı mesajı yazır?', en: 'which message does this line write?' },
    example: { language: 'csharp', code: 'int seats = 6;\nint room = 2;\nlog.LogInformation(\n    "room {Room} has {Seats} seats",\n    seats, room);' },
    options: [same('room 6 has 2 seats'), same('room 2 has 6 seats'), same('room {Room} has {Seats} seats'), same('room 6 has 6 seats')],
    explanation: {
      az: 'dəyərlər sıra ilə düşür: birinci verilən `seats`, yəni 6, birinci yerə gedir. adlar uyğunlaşdırılmır.',
      en: 'the values go in by order: `seats` was given first, so its 6 goes to the first place. the names are not matched.',
    },
  },
  {
    kind: 'choice', id: 'log-the-chat', idea: 'secrets',
    question: { az: 'köməkçin bəzən səhv cavab verir. komanda yoldaşın “hər söhbəti bütöv log-a yazaq” deyir. ən böyük problem nədir?', en: 'your assistant sometimes answers wrongly. a teammate says “let’s write each conversation into the log”. what is the biggest problem?' },
    options: [
      { az: 'qonaqların yazdığı şəxsi məlumat log-da qalır', en: 'personal data that guests typed stays in the log' },
      { az: 'logger bir sətirdən uzun mətn yaza bilmir', en: 'a logger can’t write text longer than one line' },
      { az: 'model öz log-unu oxuyub cavabını dəyişir', en: 'the model reads its log and changes its answers' },
      { az: 'söhbətlər `Critical` level-i tələb edir', en: 'conversations have to use the level `Critical`' },
    ],
    explanation: {
      az: 'nömrə, uzunluq və nəticə yaz. mətnlər lazımdırsa, qonağa deyib ayrıca, qısa müddət və az adama açıq saxla.',
      en: 'write a number, a length and the result. if you need the texts, tell the guests and keep them apart, for a short time and for few eyes.',
    },
  },
  {
    kind: 'choice', id: 'mixed-lines', idea: 'correlation',
    question: { az: 'iki yüz qonağın sətirləri qarışıb. bir qonağın hekayəsini yığmaq üçün nə lazımdır?', en: 'the lines of two hundred guests are mixed up. what do you need to collect the story of one of them?' },
    options: [
      { az: 'bir sorğunun hər sətrində eyni nömrə', en: 'the same number on each line of a request' },
      { az: 'hər sətirdə başqa log level', en: 'another log level on each of the lines' },
      { az: 'hər sətir üçün yeni, təsadüfi nömrə', en: 'a new random number for each line' },
      { az: 'saytın daha tez-tez restart-ı', en: 'more frequent restarts of the site' },
    ],
    explanation: {
      az: 'buna correlation deyilir. scope və ya ASP.NET Core-un trace id-si nömrəni özü yapışdırır.',
      en: 'that is correlation. a scope, or the trace id of ASP.NET Core, puts the number there for you.',
    },
  },
  {
    kind: 'choice', id: 'live-with-database', idea: 'health',
    question: { az: '`/live` database-i yoxlayır. database on dəqiqəlik yıxıldı. saytlara nə olur?', en: '`/live` checks the database. the database goes down for ten minutes. what happens to the sites?' },
    options: [
      { az: 'sağlam olsalar da, təkrar-təkrar restart olunurlar', en: 'they are restarted again and again, though healthy' },
      { az: 'heç nə, platforma yalnız `/ready`-yə baxır', en: 'nothing, the platform only looks at `/ready`' },
      { az: 'restart olunurlar və database də onlarla qalxır', en: 'they are restarted, and that repairs the database' },
      { az: 'yalnız yeni qonaqları almırlar, qalanı işləyir', en: 'they take no new guests, everything else works' },
    ],
    explanation: {
      az: 'pis liveness restart deməkdir, restart isə database-i qaldırmır. “yeni qonaq almamaq” readiness-in işidir.',
      en: 'bad liveness means a restart, and a restart doesn’t bring the database back. “no new guests” is the job of readiness.',
    },
  },
  {
    kind: 'choice', id: 'public-health', idea: 'health',
    question: { az: '`/ready` internetdən hamıya açıqdır. cavabında nə olmalıdır?', en: '`/ready` is open to everybody on the internet. what should its answer contain?' },
    options: [
      { az: 'status code və bir söz', en: 'a status code and one word' },
      { az: 'xətanın mətni, amma qısa', en: 'the text of the error, but short' },
      { az: 'server-lərin adları və port-ları', en: 'the names and ports of the servers' },
      { az: 'son on log sətri', en: 'the last ten lines of the log' },
    ],
    explanation: {
      az: 'platformaya status code bəs edir. təfərrüat yad adama kömək edir, onun yeri log-dur.',
      en: 'the status code is enough for the platform. details help strangers, and their place is the log.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-structured', idea: 'templates',
    question: { az: 'structured logging nədir?', en: 'what is structured logging?' },
    options: [
      { az: 'hər dəyəri öz adı ilə saxlamaq', en: 'keeping each value under its name' },
      { az: 'hər log sətrini cədvəl kimi çəkmək', en: 'drawing each log line as a table' },
      { az: 'log-u level-lərə görə rəngləmək', en: 'colouring the log by its levels' },
    ],
    explanation: { az: 'onda “`Table` 4 olan sətirlər” kimi axtarmaq olur.', en: 'then you can search for “the lines where `Table` is 4”.' },
  },
  {
    kind: 'choice', id: 'k-secret-in-log', idea: 'secrets',
    question: { az: 'API key log-a düşüb. nə edirsən?', en: 'an API key landed in the log. what do you do?' },
    options: [
      { az: 'açarı dəyişirəm və sətri silirəm', en: 'i replace the key and delete the line' },
      { az: 'yalnız sətri silirəm, bu bəsdir', en: 'i delete the line, and that is enough' },
      { az: 'level-i `Debug` edirəm ki, görünməsin', en: 'i set its level to `Debug` to hide it' },
    ],
    explanation: { az: 'kimsə onu artıq oxumuş ola bilər, nüsxələri də var.', en: 'somebody may have read it already, and there are copies.' },
  },
  {
    kind: 'choice', id: 'k-live-ready', idea: 'health',
    question: { az: 'liveness ilə readiness-in fərqi nədir?', en: 'what is the difference between liveness and readiness?' },
    options: [
      { az: 'biri restart-a, o biri qonaq göndərməyə qərar verir', en: 'one decides about restarts, the other about guests' },
      { az: 'biri gündüz, o biri yalnız gecə saatlarında soruşulur', en: 'one is asked by day, and the other only at night' },
      { az: 'biri log yazır, o biri isə yazılmış log-u oxuyur', en: 'one writes the log, and the other one reads it' },
    ],
    explanation: { az: 'ona görə database readiness-də yoxlanır, liveness-də yox.', en: 'that is why the database is checked in readiness and not in liveness.' },
  },
  {
    kind: 'choice', id: 'k-scope', idea: 'correlation',
    question: { az: '`BeginScope` nə edir?', en: 'what does `BeginScope` do?' },
    options: [
      { az: 'blokdakı hər sətrə eyni məlumatı əlavə edir', en: 'it adds the same data to each line in the block' },
      { az: 'blokdakı sətirləri log-dan gizlədir', en: 'it hides the lines in the block from the log' },
      { az: 'blokda yazılanları bir sətrə yığır', en: 'it joins the lines in the block into a single one' },
    ],
    explanation: { az: 'məsələn “order 7”: nömrəni hər sətrə əllə yazmırsan.', en: '“order 7” for example: you don’t write the number into each line by hand.' },
  },
]

// ---- mistakes ----

const failing = (line: string) => `try
{
    int.Parse("two");
}
catch (Exception problem)
{
    ${line}
}`
const printError = `

var last = log.LatestRecord;
Console.WriteLine("message: " + last.Message);
Console.WriteLine("exception: "
    + (last.Exception?.GetType().Name ?? "none"));`

export const lesson: Lesson = {
  mainIdea: {
    az: 'canlı saytın iki səsi var: log nə baş verdiyini adlı dəyərlərlə yazır, health check isə “indi sağsan və hazırsan?” sualına cavab verir. heç biri sirr danışmamalıdır.',
    en: 'a live site has two voices: the log writes down what happened, with named values, and the health check answers “are you alive and ready right now?”. neither of them should tell secrets.',
  },
  opening: {
    cast: { left: 'nergiz', behind: 'noxud', right: 'kamran' },
    Props: DiaryProps,
    shots: [
      { seconds: 1.8, speaker: 'kamran', text: { az: 'gecə nə olub? gündəliyi oxuyuram.', en: 'what happened last night? let’s read the diary.' }, moods: { kamran: 'calm', noxud: 'happy', nergiz: 'calm' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: '“nəsə oldu.” “nəsə oldu.” “yenə nəsə oldu.”', en: '“something happened.” “something happened again.”' }, moods: { kamran: 'shocked', noxud: 'happy', nergiz: 'furious' } },
      { seconds: 1.6, speaker: 'nergiz', text: { az: 'bunu kim yazıb?', en: 'who wrote this?' }, moods: { nergiz: 'furious', noxud: 'smug', kamran: 'calm' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'mən! hər dəqiqə! heç nə buraxmadım!', en: 'me! every minute! i left nothing out!' }, moods: { noxud: 'happy', nergiz: 'furious', kamran: 'crying' } },
      { seconds: 1.6, speaker: 'nergiz', text: { az: 'bəs qazan hanı?', en: 'and where is the pot?' }, moods: { nergiz: 'shocked', noxud: 'calm', kamran: 'shocked' } },
      { seconds: 1.6, speaker: 'noxud', text: { az: 'nəsə oldu.', en: 'something happened.' }, moods: { noxud: 'smug', nergiz: 'furious', kamran: 'crying' } },
    ],
  },
  parts: [levels, templates, secrets, correlation, liveness, readiness],
  mistakes: [
    {
      title: { az: 'exception-un yalnız mesajını yazmaq', en: 'writing down only the message of an exception' },
      wrong: run(failing('log.LogError(problem.Message);'), 'message: The input string \'two\' was not in a correct format.\nexception: none', { before: listLog, after: printError }),
      right: run(failing('log.LogError(problem, "order {Id} failed", 7);'), 'message: order 7 failed\nexception: FormatException', { before: listLog, after: printError }),
      why: {
        az: 'birincidə xətanın növü və stack trace itib, hansı sifariş olduğu da bilinmir. exception-u birinci parametr kimi ver, onda logger onu bütöv saxlayır. exception-un mesajında da şəxsi məlumat ola bilər, burada olduğu kimi qonağın yazdığı söz.',
        en: 'the first one lost the kind of error and the stack trace, and nobody knows which order it was. pass the exception as the first parameter, then the logger keeps all of it. mind that the message of an exception can hold personal data too, here it repeats a word that the guest typed.',
      },
    },
    {
      title: { az: 'eyni şeyə iki ad vermək', en: 'two names for the same thing' },
      wrong: run('log.LogInformation("table {Table} sat down", 4);\nlog.LogInformation("table {TableNo} paid", 4);', 'found: table 4 sat down', { before: listLog, after: search }),
      right: run('log.LogInformation("table {Table} sat down", 4);\nlog.LogInformation("table {Table} paid", 4);', 'found: table 4 sat down\nfound: table 4 paid', { before: listLog, after: search }),
      why: {
        az: '`Table` axtarışı `TableNo`-nu tapmır. log-a baxan adam masanın pul ödəmədiyini düşünər. adları komanda ilə bir dəfə seç.',
        en: 'a search for `Table` doesn’t find `TableNo`. somebody who reads the log would think that the table never paid. choose the names once, together with your team.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'level-lər: `Trace`, `Debug`, `Information`, `Warning`, `Error`, `Critical`', en: 'levels: `Trace`, `Debug`, `Information`, `Warning`, `Error`, `Critical`' },
      { az: 'template yaz, `$"…"` yox: dəyərlər adları ilə qalır', en: 'write a template and not `$"…"`: the values keep their names' },
      { az: 'parol, token, kart və şəxsi məlumat log-a düşməsin. prompt və AI cavabı da', en: 'keep passwords, tokens, cards and personal data out of the log. prompts and AI answers too' },
      { az: 'bir işin bütün sətirləri eyni nömrəni daşısın: scope və ya trace id', en: 'all lines of one piece of work carry the same number: a scope or the trace id' },
      { az: 'liveness: restart lazımdırmı? database-ə baxma', en: 'liveness: is a restart needed? don’t look at the database' },
      { az: 'readiness: qonaq göndərmək olarmı? database-ə bax', en: 'readiness: can guests be sent? do look at the database' },
      { az: 'açıq health check yalnız bir söz deyir', en: 'a health check that is open to everybody says only one word' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: 'gecə çox şey olub! hər hadisəni yerinə qoy.', en: 'it was a busy night! match each event with its place.' },
    pairs: [
      [{ az: 'adi satış oldu', en: 'an ordinary sale' }, same('`Information`')],
      [{ az: 'bank yalnız ikinci cəhddə cavab verdi', en: 'the bank answered only at the second try' }, same('`Warning`')],
      [{ az: 'bir sifariş saxlanmadı', en: 'one order was not saved' }, same('`Error`')],
      [{ az: 'disk dolub, heç nə yazıla bilmir', en: 'the disk is full, nothing can be saved' }, same('`Critical`')],
      [{ az: '`/live` dalbadal pis cavab verir', en: '`/live` keeps giving a bad answer' }, { az: 'sayt restart olunur', en: 'the site is restarted' }],
      [{ az: '`/ready` pis cavab verdi', en: '`/ready` gave a bad answer' }, { az: 'yeni qonaq göndərilmir', en: 'no new guests are sent' }],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: logging in C# and .NET', url: 'https://learn.microsoft.com/en-us/dotnet/core/extensions/logging/overview' },
    { title: 'Microsoft Learn: health checks in ASP.NET Core', url: 'https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/health-checks?view=aspnetcore-10.0' },
    { title: 'Kubernetes: liveness, readiness and startup probes', url: 'https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/' },
    { title: 'OWASP: logging cheat sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html' },
    { title: 'W3C: Trace Context (the header traceparent)', url: 'https://www.w3.org/TR/trace-context/' },
  ],
}
