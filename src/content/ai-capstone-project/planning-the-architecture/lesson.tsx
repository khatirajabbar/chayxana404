import type { Lesson, Part, Question } from '../../types'
import { apiOn } from '../../apis-and-web-security/apiHouse'
import { program } from '../../aspnet-core-fundamentals/teaHouseServer'
import { file, terminal } from '../../devops-and-deployment/terminal'
import { csharp, paper, same } from '../doorman'
import { worksheet } from '../Worksheet'
import {
  AskWay, BookingWay, FakeBehind, FourFolders, MenuWay, NobodyCatches, NothingFound, OneFile, RoomProps, SameWords, SevenAtThree, SilentBehind,
  SevenDoors, Skeleton, WrongArrow,
} from './pictures'

const run = apiOn(4180)

// ---- part 1 ----

const theWay: Part = {
  title: { az: 'əvvəl sorğunun yolunu çək', en: 'first draw the way of a request' },
  paragraphs: [
    {
      az: 'arxitektura planı böyük sxemdən başlamır. bir story götür və soruş: qonaq düyməni basandan cavabı görənə kimi sorğu haradan keçir? hər dayanacaq bir qutudur, qutular bitəndə planın əsası hazırdır.',
      en: 'an architecture plan does not start with a big diagram. take one story and ask: between the press of a button and the answer, where does the request go? every stop is a box, and when you have the boxes, you have the core of your plan.',
    },
    {
      az: '`Doorman`-da səhifə sorğunu endpoint-ə göndərir. endpoint JSON-u oxuyur, nüvədən (`Core`) qaydanı soruşur, anbara (`Data`) yazdırır və cavab verir. qayda yoxdursa, `Core`-dan keçmir. bu üç qatı “arxitektura, SOLID və design pattern-lər” dərsindən tanıyırsan.',
      en: 'in `Doorman` the page sends the request to an endpoint. the endpoint reads the JSON, asks the core about the rules, has the storage (data) save it, and answers. when there is no rule, the core is not on the way. you know these three layers from the lesson “architecture, SOLID and design patterns”.',
    },
    {
      az: 'AI API bizim evdə deyil: o, internetin o biri başındakı xidmətdir. sxemdə kənar xidməti ayrıca çək, çünki gecikə, susa və pul istəyə bilər.',
      en: 'the AI API does not live in our house: it is a service at the other end of the internet. draw outside services differently in your sketch, because they can be slow, be silent, and cost money.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri sorğu ilə birlikdə əsir. hansı yolla getsin?', en: 'xəzri blows along with a request. which way?' },
  choices: [
    {
      label: { az: 'menyuya bax', en: 'see the menu' },
      mood: 'happy',
      says: { az: 'girdim, götürdüm, çıxdım! ən qısa yol!', en: 'in, grab it, out! the shortest way!' },
      example: paper('GET /api/menu\n\n1. index.html asks for the menu\n2. Endpoints  reads the list\n3. Data       6 rows from SQLite\n<- 200, the menu as JSON'),
      meaning: {
        az: 'burada yoxlanacaq qayda yoxdur, ona görə `Core` yolda deyil. “qayda üçün” boş class yazmaq lazım deyil.',
        en: 'there is no rule to check here, so the core is not on the way. there is no need to write an empty class “for the rules”.',
      },
      Picture: MenuWay,
    },
    {
      label: { az: 'masa rezerv et', en: 'book a table' },
      mood: 'calm',
      says: { az: 'qayda otağında dayandırdılar. pasport istədilər.', en: 'they stopped me at the rules. passport, please.' },
      example: paper('POST /api/bookings\n\n1. book.html  sends the booking\n2. Endpoints  reads the JSON\n3. Core       hour 10-21? 1-6 people?\n4. Data       finds a table, saves\n<- 201, the number of the table'),
      meaning: {
        az: 'yolu endpoint idarə edir: əvvəl `Core`-dan qaydanı soruşur, sonra `Data`-ya yazdırır. `Core` database-i tanımır, saat və say qaydalarını isə `Data` yox, `Core` yoxlayır.',
        en: 'the endpoint runs the trip: first it asks the core about the rules, then it has the storage save. the core knows no database, and the rules about hours and people are checked by the core and not by the storage.',
      },
      Picture: BookingWay,
    },
    {
      label: { az: 'menyudan soruş', en: 'ask the menu' },
      mood: 'shocked',
      says: { az: 'bu qutu evdən kənardadır! soyuqdur orada!', en: 'this box is outside the house! it’s cold there!' },
      example: paper('POST /api/ask\n\n1. index.html sends the question\n2. Endpoints  reads the JSON\n3. Ai         asks for the notes\n4. Data       gives them\n5. AI API     outside, up to 10 s\n<- 200, an answer and the note'),
      meaning: {
        az: 'yeganə uzun və etibarsız addım beşincidir. onu ayrıca qutuda görmək iki qərar verdirir: gözləməyə hədd qoy, `/api/menu` və `/api/bookings` isə bu qutudan keçməsin.',
        en: 'step five is the only long and unreliable one. seeing it as a separate box leads to two decisions: put a limit on the waiting, and keep `/api/menu` and `/api/bookings` away from this box.',
      },
      Picture: AskWay,
    },
  ],
}

// ---- part 2 ----

const rulesFile = (using: string) =>
  file('Core/BookingRules.cs', `${using}namespace Doorman.Core;\n\npublic class BookingRules\n{\n}`)
const dataFile = file('Data/DoormanDb.cs', 'using Doorman.Core;\nnamespace Doorman.Data;')
const folders = (using: string) => `mkdir Core Data\n${rulesFile(using)}${dataFile}`

const folderPlan: Part = {
  title: { az: 'bir proqram, dörd qovluq', en: 'one program, four folders' },
  paragraphs: [
    {
      az: 'öyrənmə layihəsi üçün bir ASP.NET Core project-i çox vaxt bəs edir. hissələri qovluqlarla ayırırıq: `Endpoints`, `Core`, `Data`, `Ai`. səhifələr isə `wwwroot`-dadır: `app.UseStaticFiles()` statik faylları oradan verir.',
      en: 'for a project you learn from, one ASP.NET Core project is often enough. we separate its pieces with folders: `Endpoints`, `Core`, `Data` and `Ai`. the pages are in `wwwroot`: `app.UseStaticFiles()` serves the static files from there.',
    },
    {
      az: 'vacib olan qovluqların sayı yox, kimin kimi tanımasıdır. `Core` heç kimi tanımır. `Data` ilə `Ai` yalnız `Core`-u tanıyır. `Endpoints` isə `Core`-u və `Data`-nı çağırır, AI-ı isə yalnız `Core`-dakı interface ilə.',
      en: 'what matters is not the number of folders but who knows whom. `Core` knows nobody. `Data` and `Ai` only know `Core`. `Endpoints` calls `Core` and `Data`, and reaches the AI only through an interface in `Core`.',
    },
    {
      az: 'ayrı project-lərdə yanlış istiqaməti compiler tutur, qovluqlarda isə tutmur. ona görə hər qovluğa öz namespace-ini veririk (`Doorman.Core`, `Doorman.Data`) və `Core`-da `using Doorman.Data` olmadığını özümüz yoxlayırıq.',
      en: 'with separate projects the compiler catches a wrong direction, with folders it does not. so every folder gets its own namespace (`Doorman.Core`, `Doorman.Data`), and we check ourselves that there is no `using Doorman.Data` in `Core`.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo evin otaqlarını bölür. necə?', en: 'samo divides the house into rooms. how?' },
  choices: [
    {
      label: { az: 'hamısı bir faylda', en: 'all in one file' },
      mood: 'sleepy',
      says: { az: 'mətbəx, yataq, dam: bir otaq. sıxdır.', en: 'kitchen, bed, roof: one room. it’s tight.' },
      example: paper('Doorman/\n  Program.cs   everything\n  wwwroot/     3 pages'),
      meaning: {
        az: 'birinci gün bu normaldır. sonra saat qaydası üç endpoint-ə səpələnir və AI-dan “qaydanı dəyiş” istəyəndə o da bütün faylı oxuyub dəyişir.',
        en: 'on day one this is fine. later the rule about the hours is spread over three endpoints, and when you ask an AI to “change the rule”, it reads and changes the whole file too.',
      },
      Picture: OneFile,
    },
    {
      label: { az: 'dörd qovluq', en: 'four folders' },
      mood: 'loving',
      says: { az: 'hərəyə otaq. suyum da öz yerində.', en: 'a room for everybody. and my water in its place.' },
      example: paper('Doorman/\n  Program.cs   services, app.Run()\n  Endpoints/   menu, bookings, ask\n  Core/        entities, rules,\n               IMenuHelper, IMenuBook\n  Data/        DoormanDb, migrations\n  Ai/          MenuHelper\n  wwwroot/     index, book, tonight\nDoorman.Tests/ tests for Core first'),
      meaning: {
        az: 'hər story-nin yeri bəllidir. sağ sütun orada nə olacağını deyir: endpoint-lər, qaydalar, database, AI, səhifələr. testlər ayrıca project-dir.',
        en: 'every story has its place. the right column says what goes in: endpoints, rules, the database, the AI, the pages. the tests are a project of their own.',
      },
      Picture: FourFolders,
    },
    {
      label: { az: '`Core`-u yoxla', en: 'check `Core`' },
      mood: 'smug',
      says: { az: 'axtardım. susur. deməli, təmizdir.', en: 'i searched. silence. so it’s clean.' },
      example: terminal(folders(''), 'grep -r "Doorman.Data" Core', ''),
      meaning: {
        az: '`grep -r` qovluqdakı bütün fayllarda mətn axtarır (Windows-da Git Bash-da işləyir). heç nə çıxmadı: `Core` database-i tanımır, qaydaları database-siz test etmək olar.',
        en: '`grep -r` searches for a text in all the files of a folder (on Windows it works in Git Bash). nothing came out: `Core` does not know the database, so its rules can be tested without one.',
      },
      Picture: NothingFound,
    },
    {
      label: { az: 'yanlış ox', en: 'the wrong arrow' },
      mood: 'furious',
      says: { az: 'divarı kim deşib?! su gedir!', en: 'who drilled through the wall?! it’s leaking!' },
      example: terminal(folders('using Doorman.Data;\n'), 'grep -r "Doorman.Data" Core', 'Core/BookingRules.cs:using Doorman.Data;'),
      meaning: {
        az: 'kod compile olunur, amma qayda artıq database-ə bağlıdır. AI-ın yazdığı koddan sonra bu əmri işə sal: o, sənin planını tanımaya bilər.',
        en: 'the code compiles, but now a rule depends on the database. run this command after an AI wrote some code: it may not know your plan.',
      },
      Picture: WrongArrow,
    },
  ],
}

// ---- part 3 ----

const records = 'record BookingRequest(string GuestName, DateOnly Day,\n    int Hour, int People);\nrecord BookingAnswer(int Hour, int Table);'
const skeleton = 'app.MapPost("/api/bookings", (BookingRequest request) =>\n{\n    // No rules and no database yet.\n    var answer = new BookingAnswer(request.Hour, 3);\n    return Results.Json(answer, statusCode: 201);\n});'
const skeletonFile = program(skeleton) + '\n\n' + records
const fromSkeleton = skeletonFile.slice(skeletonFile.indexOf(skeleton))
const booking = (guest: string, people: number) =>
  `POST /api/bookings\n{"guestName":"${guest}","day":"2027-01-15","hour":19,"people":${people}}`

const contract: Part = {
  title: { az: 'əvvəl müqavilə, sonra kod', en: 'the contract before the code' },
  paragraphs: [
    {
      az: 'səhifə ilə server bir-biri ilə yalnız HTTP ilə danışır. ona görə endpoint-lərin siyahısını əvvəldən yaz: method, ünvan, nə gəlir, nə qayıdır, kim çağıra bilər. bu, onların arasındakı müqavilədir (API contract). qaydaları “controller-lərlə RESTful API qurmaq” dərsindəndir: ünvanda isim, işi isə method deyir.',
      en: 'the page and the server only talk over HTTP. so write the list of endpoints first: the method, the address, what goes in, what comes back, who may call it. this is the contract between them (the API contract). its rules are from the lesson “building RESTful APIs with controllers”: the address is a noun, and the method says what to do.',
    },
    {
      az: 'sonra walking skeleton qur: səhifədən serverə və geri bütün yolu keçən, amma içi hələ boş olan versiya. endpoint həmişə eyni cavabı verir. nəyə lazımdır? hissələrin bir-birinə uyğun gəldiyini birinci gün görürsən, axırıncı gün yox.',
      en: 'then build a walking skeleton: a version that goes all the way from the page to the server and back, but is still empty inside. the endpoint always gives the same answer. what for? you see on the first day, and not on the last one, that the pieces fit together.',
    },
    {
      az: 'skeleton-u serverə də tez qoy. bəzi problemlər yalnız deploy zamanı üzə çıxır.',
      en: 'put the skeleton on a server early too. some problems only show up when you deploy.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz səhifə ilə serverin arasındadır. nəyə baxaq?', en: 'nərgiz stands between the page and the server. what do we look at?' },
  choices: [
    {
      label: { az: 'yeddi endpoint', en: 'seven endpoints' },
      mood: 'calm',
      says: { az: 'yeddi qapı. ikisinin açarı yalnız lalədədir.', en: 'seven doors. only lalə has the key to two of them.' },
      example: paper('GET /api/menu\n    200\nGET /api/tables/free?day=&hour=&people=\n    200, 400\nPOST /api/bookings\n    201, 400, 409\nPOST /api/ask\n    200, 400, 503\nPOST /api/login\n    204, 401\n\nonly lale, after login:\nGET /api/bookings?day=\n    200, 400, 401\nDELETE /api/bookings/{id}\n    204, 401, 404'),
      meaning: {
        az: 'hər endpoint-in method-u, ünvanı və altında mümkün status-ları var. 409 “masa yoxdur”, 503 “AI indi cavab vermir” deməkdir. ünvanlarda feil yoxdur: `/api/bookTable` yox, `POST /api/bookings`.',
        en: 'every endpoint has its method, its address and the possible status codes under it. 409 means “no table left” and 503 “the AI does not answer right now”. there are no verbs in the addresses: not `/api/bookTable`, but `POST /api/bookings`.',
      },
      Picture: SevenDoors,
    },
    {
      label: { az: 'JSON-un adları', en: 'the names in the JSON' },
      mood: 'smug',
      says: { az: 'iki tərəf, eyni söz. mübahisə yoxdur.', en: 'two sides, the same words. no argument.' },
      example: paper('POST /api/bookings\nin:  { "guestName": "noxud",\n       "day": "2027-01-15",\n       "hour": 19, "people": 3 }\nout: { "hour": 19, "table": 3 }'),
      meaning: {
        az: 'səhifə `guestName` göndərir, C#-da `GuestName` oxunur. AI-a səhifəni və serveri ayrı-ayrı yazdırırsansa, bu misalı hər iki prompt-a qoy, yoxsa biri `name`, o biri `guest` yaza bilər.',
        en: 'the page sends `guestName`, and C# reads it as `GuestName`. if you let an AI write the page and the server separately, put this sample into both prompts. otherwise one may write `name` and the other `guest`.',
      },
      Picture: SameWords,
    },
    {
      label: same('walking skeleton'),
      mood: 'happy',
      says: { az: 'cavab gəldi! içi boş olsa da, gəldi!', en: 'an answer! it’s hollow, but it came!' },
      example: run(skeletonFile, [booking('noxud', 3)], `${booking('noxud', 3)}\n-> 201 {"hour":19,"table":3}`, { shown: fromSkeleton }),
      meaning: {
        az: '`record` yalnız dəyər daşıyan qısa class-dır. qayda da, database də yoxdur, amma sorğu serverə çatır, JSON oxunur və 201 qayıdır. indi səhifəni bunun üstündə yazmaq olar.',
        en: 'a `record` is a short class that only carries values. there are no rules and no database, but the request reaches the server, the JSON is read, and 201 comes back. now the page can be written on top of this.',
      },
      Picture: Skeleton,
    },
    {
      label: { az: '7 nəfər gəlir', en: '7 people come' },
      mood: 'shocked',
      says: { az: 'yeddi nəfər, dörd stul. kim “hə” dedi?', en: 'seven people, four chairs. who said yes?' },
      example: run(skeletonFile, [booking('xezri', 7)], `${booking('xezri', 7)}\n-> 201 {"hour":19,"table":3}`, { shown: fromSkeleton }),
      meaning: {
        az: 'skeleton hamıya “hə” deyir: 3 nömrəli masada 4 yer var, sorğuda 7 nəfər. o, yolu yoxlayır, qaydaları yox. onu hazır iş kimi göstərmə, qaydalar CRUD dərsində gələcək.',
        en: 'the skeleton says yes to everybody: table 3 has 4 seats, and the request has 7 people. it tests the way and not the rules. don’t show it as finished work, the rules come in the lesson about CRUD.',
      },
      Picture: SevenAtThree,
    },
  ],
}

// ---- part 4 ----

const coreInterface = 'record HelperAnswer(string Text, string Note);\n\ninterface IMenuHelper\n{\n    Task<HelperAnswer> AnswerAsync(string question);\n}'
const fake = 'class FakeHelper : IMenuHelper\n{\n    public Task<HelperAnswer> AnswerAsync(string question) =>\n        Task.FromResult(\n            new HelperAnswer("mint tea", "no caffeine"));\n}'
const silent = 'class SilentHelper : IMenuHelper\n{\n    public Task<HelperAnswer> AnswerAsync(string question) =>\n        throw new HttpRequestException("no answer");\n}'
const plainAsk = 'app.MapPost("/api/ask", async (\n    Question question, IMenuHelper helper) =>\n    await helper.AnswerAsync(question.Text));'
const carefulAsk = 'app.MapPost("/api/ask", async (\n    Question question, IMenuHelper helper) =>\n{\n    try\n    {\n        return Results.Ok(\n            await helper.AnswerAsync(question.Text));\n    }\n    catch (HttpRequestException)\n    {\n        return Results.Json(new HelperAnswer(\n            "sorry, please ask lale", ""),\n            statusCode: 503);\n    }\n});'
const menuEndpoint = 'app.MapGet("/api/menu", () =>\n    new List<string> { "mint tea: no caffeine" });'
const register = (name: string) => `builder.Services.AddScoped<IMenuHelper, ${name}>();\n`
const awake = 'POST /api/ask\n{"text":"nothing that keeps me awake"}'
const askApp = (endpoint: string, helper: string, code: string, shown: string, requests: string[], prints: string) =>
  run(program(endpoint + '\n\n' + menuEndpoint, register(helper)), requests, prints, {
    classes: `\n\nrecord Question(string Text);\n${coreInterface}\n${code}`, shown,
  })

const replaceable: Part = {
  title: { az: 'dəyişəni və susanı interface-in arxasına qoy', en: 'put what changes and what fails behind an interface' },
  paragraphs: [
    {
      az: 'hər şeyə interface yazmırıq. o, arxasında başqa bir şey dayana biləndə lazımdır. `Doorman`-da belə yer AI-dır: şirkət dəyişə bilər, testdə pul xərcləmək istəmirik, server də susa bilər.',
      en: 'we don’t write an interface for everything. we need one where something else may stand behind it. in `Doorman` that is the AI: the company may change, we don’t want to pay in tests, and the server may be silent.',
    },
    {
      az: '`Core`-da `IMenuHelper` durur. onun bir method-u var: sual verirsən, cavab və menyunun qeydi qayıdır. bu gün arxasında həmişə eyni cavabı verən `FakeHelper` dayanır, sonra əsl modeli çağıran `MenuHelper` gələcək. endpoint dəyişməyəcək. menyunun qeydlərini isə `Core`-dakı ikinci interface, `IMenuBook` verir: onu `Data` implement edir, ona görə `Ai` `Data`-nı tanımır.',
      en: 'in `Core` there is an `IMenuHelper` with one method: a question goes in, an answer and the note from the menu come back. today a `FakeHelper` stands behind it that always gives the same answer. later comes `MenuHelper`, which calls a real model. the endpoint will not change. the notes of the menu come through a second interface in `Core`, `IMenuBook`: `Data` implements it, so `Ai` does not have to know `Data`.',
    },
    {
      az: 'planda uğursuzluğun da yeri olsun. AI susanda endpoint xətanı tutur və 503 ilə “lalədən soruş” deyir. menyu endpoint-i isə `IMenuHelper`-dən xəbərsizdir, ona görə işləməyə davam edir.',
      en: 'plan a place for failure too. when the AI is silent, the endpoint catches the error and answers 503 with “ask lalə”. the menu endpoint knows nothing about `IMenuHelper`, so it goes on working.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'pərdənin arxasında kim cavab versin?', en: 'who should answer from behind the curtain?' },
  choices: [
    {
      label: same('`FakeHelper`'),
      mood: 'smug',
      says: { az: 'sual nə olsa, cavabım bir: nanə çayı!', en: 'whatever the question, my answer is mint tea!' },
      example: askApp(plainAsk, 'FakeHelper', fake, plainAsk, [awake], `${awake}\n-> 200 {"text":"mint tea","note":"no caffeine"}`),
      meaning: {
        az: 'cavabı model yox, bizim yazdığımız class verdi. amma səhifə artıq əsl JSON alır: açar da lazım deyil, pul da. `FakeHelper` “bütün fayl”-dadır.',
        en: 'the answer comes from a class that we wrote and not from a model. but the page already gets the real JSON, with no key and no cost. `FakeHelper` is in “the whole file”.',
      },
      Picture: FakeBehind,
    },
    {
      label: { az: 'AI susur, plan yoxdur', en: 'a silent AI and no plan' },
      mood: 'crying',
      says: { az: 'pərdənin arxasında heç kim yoxdur!', en: 'there is nobody behind the curtain!' },
      example: askApp(plainAsk, 'SilentHelper', silent, plainAsk, [awake, 'GET /api/menu'], `${awake}\n-> 500 \nGET /api/menu\n-> 200 ["mint tea: no caffeine"]`),
      meaning: {
        az: '`SilentHelper` hər suala exception atır: susan server belə görünür. heç kim tutmadı və 500 getdi, izahsız. menyu isə açıldı, çünki onun yolu AI-dan keçmir.',
        en: '`SilentHelper` throws an exception for every question: this is what a silent server looks like. nobody caught it, so a 500 went out without a word. the menu still opened, because its way does not pass the AI.',
      },
      Picture: NobodyCatches,
    },
    {
      label: { az: 'AI susur, plan var', en: 'a silent AI and a plan' },
      mood: 'happy',
      says: { az: 'bilmirəm, amma nəzakətlə bilmirəm!', en: 'i don’t know, but i say it politely!' },
      example: askApp(carefulAsk, 'SilentHelper', silent, carefulAsk, [awake, 'GET /api/menu'], `${awake}\n-> 503 {"text":"sorry, please ask lale","note":""}\nGET /api/menu\n-> 200 ["mint tea: no caffeine"]`),
      meaning: {
        az: '503 “xidmət indi əlçatan deyil” deməkdir. qonaq nə edəcəyini bilir, səhifə də eyni formada JSON alır. gözləməyə 10 saniyəlik həddi AI-ı qoşanda əlavə edəcəyik. vaxt bitəndə başqa exception gəlir, bu `catch` onu tutmur, ona görə onda onu da əlavə edəcəyik.',
        en: '503 means “the service is not available right now”. the guest knows what to do, and the page gets JSON in the same shape. we add the limit of 10 seconds when we connect the AI. running out of time throws another exception, which this `catch` does not catch, so we add that one too.',
      },
      Picture: SilentBehind,
    },
  ],
}

// ---- part 5 ----

const yourTurn = worksheet({
  title: { az: 'sənin planın', en: 'your plan' },
  paragraphs: [
    {
      az: 'əvvəl planı özün qur, sonra AI-a onu tənqid etdir. birinci ondan plan istəsən, sənin həcminə yox, böyük şirkətə uyğun bir şey ala bilərsən.',
      en: 'make the plan yourself first, then let an AI criticise it. if you ask it for a plan first, you may get one that fits a big company and not your size.',
    },
    {
      az: 'çətin dəyişən hər qərarı `PROJECT.md`-yə dörd sətirlə yaz: nə seçdin, niyə, nəyi seçmədin, nə vaxt yenidən baxacaqsan. buna architecture decision record (ADR) deyilir. bir aydan sonra “bunu niyə belə etmişəm?” sualına cavab hazır olur.',
      en: 'write every decision that is hard to change into `PROJECT.md`, in four lines: what you chose, why, what you did not choose, and when you will look at it again. this is called an architecture decision record (ADR). a month later it answers “why did i do it like this?”.',
    },
  ],
  who: 'kamran',
  says: { az: 'plan göstər. çatını tapacağam.', en: 'show me the plan. i’ll find the crack.' },
  questions: [
    {
      label: { az: 'ən vacib story və sorğunun yolu', en: 'the most important story and the way of its request' },
      ours: { az: 'masa rezerv etmək: book.html, Endpoints, Core, Data', en: 'booking a table: book.html, Endpoints, Core, Data' },
    },
    {
      label: { az: 'hissələr: hərəsi nə edir və kimi tanıyır', en: 'the pieces: what each one does and whom it knows' },
      ours: {
        az: 'Endpoints: HTTP, Core və Data-nı tanıyır. Core: qaydalar, heç kimi tanımır. Data: SQLite, Core-u tanıyır. Ai: modeli çağırır, Core-u tanıyır',
        en: 'Endpoints: HTTP, knows Core and Data. Core: the rules, knows nobody. Data: SQLite, knows Core. Ai: calls the model, knows Core',
      },
    },
    {
      label: { az: 'endpoint-lər', en: 'the endpoints' },
      ours: {
        az: 'GET /api/menu, GET /api/tables/free, POST /api/bookings, POST /api/ask, POST /api/login, lalə üçün GET və DELETE /api/bookings',
        en: 'GET /api/menu, GET /api/tables/free, POST /api/bookings, POST /api/ask, POST /api/login, and for lalə GET and DELETE /api/bookings',
      },
    },
    {
      label: { az: 'nə susa bilər və onda nə olur?', en: 'what may be silent, and what happens then?' },
      ours: { az: 'AI API: 503 və “lalədən soruş”, menyu işləyir', en: 'the AI API: 503 and “ask lalə”, the menu works' },
    },
  ],
  prompt: {
    az: 'layihəmin arxitektura planını yoxla. mən tək işləyirəm və öyrənirəm, bir server var.\nəsas yol: {0}\nhissələr: {1}\nendpoint-lər: {2}\nnə susa bilər: {3}\n\nkod yazma, yeni alət təklif etmə. bunları et:\n1. ən çoxu 3 risk yaz: hansı addımda nə sına bilər?\n2. endpoint siyahısında nə çatmır və ya artıqdır?\n3. hansı hissə başqasını tanımamalıdır, amma planıma görə tanıyır?\n4. planı sadələşdirmək üçün bir təklif ver.\nhər cavabda planımın hansı sətrindən danışdığını göstər.',
    en: 'review the architecture plan of my project. i work alone, i am learning, and there is one server.\nmain way: {0}\npieces: {1}\nendpoints: {2}\nwhat may be silent: {3}\n\ndo not write code and do not suggest new tools. do this:\n1. name at most 3 risks: which step can break, and how?\n2. what is missing from the endpoint list, or too much?\n3. which piece should not know another one, but does in my plan?\n4. make one suggestion that makes the plan simpler.\nin every answer, show which line of my plan you mean.',
  },
  checks: [
    { az: 'hər iradın yanında planımın konkret sətri var', en: 'every remark points to a line of my plan' },
    { az: 'yeni qutu təklif olunubsa, onu istəyən tələbi tapdım, tapmadımsa, rədd etdim', en: 'if it suggested a new box, i found the requirement for it, or i refused it' },
    { az: 'bir sorğunun yolunu barmağımla əvvəldən axıra izlədim', en: 'i followed one request with my finger from start to end' },
    { az: 'qəbul etdiyim qərarı və səbəbini `PROJECT.md`-yə yazdım', en: 'i wrote the decision i accepted and its reason into `PROJECT.md`' },
  ],
})

// ---- questions ----

const waiter = 'IKitchen kitchen = new ClosedKitchen();\ntry\n{\n    Console.WriteLine(kitchen.Cook("cake"));\n}\ncatch (InvalidOperationException)\n{\n    Console.WriteLine("only tea tonight");\n}\nConsole.WriteLine("thank you");\n\ninterface IKitchen { string Cook(string dish); }\nclass ClosedKitchen : IKitchen\n{\n    public string Cook(string dish) =>\n        throw new InvalidOperationException("closed");\n}'

const quiz: Question[] = [
  {
    kind: 'choice', id: 'first-step', idea: 'way',
    question: { az: 'arxitektura planına nədən başlayırıq?', en: 'where do we start with an architecture plan?' },
    options: [
      { az: 'bir story-nin sorğusunun keçdiyi yoldan', en: 'with the way of the request of one story' },
      { az: 'bütün class-ların tam siyahısından', en: 'with a full list of all the classes' },
      { az: 'ən məşhur şirkətlərin sxemindən', en: 'with a diagram from a famous company' },
      { az: 'serverlərin sayını seçməkdən', en: 'with choosing the number of servers' },
    ],
    explanation: {
      az: 'yolun hər dayanacağı bir qutudur. class-ların adı sonra, kod yazanda aydın olur.',
      en: 'every stop on the way is a box. the names of the classes become clear later, while you write the code.',
    },
  },
  {
    kind: 'choice', id: 'no-rule', idea: 'way',
    question: { az: 'yeni səhifə bütün tortların adını göstərir, yoxlanacaq qayda yoxdur. sorğu haradan keçir?', en: 'a new page shows the names of all cakes, and there is no rule to check. where does the request go?' },
    options: [
      { az: 'səhifə, endpoint, data', en: 'page, endpoint, data' },
      { az: 'səhifə, core, data', en: 'page, core, data' },
      { az: 'səhifə, data, endpoint', en: 'page, data, endpoint' },
      { az: 'səhifə, AI API, data', en: 'page, AI API, data' },
    ],
    explanation: {
      az: 'səhifə serverə yalnız endpoint-dən girir. qayda olmayanda core-un yolda işi yoxdur.',
      en: 'a page enters the server through an endpoint. without a rule the core has nothing to do on the way.',
    },
  },
  {
    kind: 'choice', id: 'who-may-know', idea: 'folders',
    question: { az: 'AI sənə kod yazıb. hansı sətir `Doorman`-ın planını pozur?', en: 'an AI wrote some code for you. which line breaks the plan of `Doorman`?' },
    options: [
      { az: '`Core/Rules.cs`: `using Doorman.Data;`', en: '`Core/Rules.cs`: `using Doorman.Data;`' },
      { az: '`Data/Db.cs`: `using Doorman.Core;`', en: '`Data/Db.cs`: `using Doorman.Core;`' },
      { az: '`Ai/Helper.cs`: `using Doorman.Core;`', en: '`Ai/Helper.cs`: `using Doorman.Core;`' },
      { az: '`Endpoints/Menu.cs`: `using Doorman.Data;`', en: '`Endpoints/Menu.cs`: `using Doorman.Data;`' },
    ],
    explanation: {
      az: '`Core` heç kimi tanımamalıdır. qalan üçündə oxlar icazə verilən tərəfə baxır.',
      en: '`Core` should know nobody. in the other three the arrows point the allowed way.',
    },
  },
  {
    kind: 'choice', id: 'folders-compiler', idea: 'folders',
    question: { az: '`Core` və `Data` bir project-in iki qovluğudur. `Core`-da `Data`-nın class-ı işlədilir. compiler nə edir?', en: '`Core` and `Data` are two folders of one project. a class from `Data` is used in `Core`. what does the compiler do?' },
    options: [
      { az: 'heç nə demir, bunu özümüz axtarmalıyıq', en: 'it says nothing, we have to look for it ourselves' },
      { az: 'error verir, çünki qovluqlar ayrıdır', en: 'it gives an error, because the folders are separate' },
      { az: 'class-ı özü başqa qovluğa köçürür', en: 'it moves the class into the other folder by itself' },
      { az: '`Core` qovluğunu proqramdan çıxarır', en: 'it leaves the folder `Core` out of the program' },
    ],
    explanation: {
      az: 'compiler üçün bu, bir proqramdır. istiqaməti yalnız ayrı project-lər arasında yoxlayır, ona görə `grep` ilə baxırıq.',
      en: 'for the compiler it is one program. it only checks the direction between separate projects, so we look with `grep`.',
    },
  },
  {
    kind: 'choice', id: 'good-address', idea: 'contract',
    question: { az: 'lalə yeni içki əlavə edəcək. müqaviləyə hansı sətir yazılsın?', en: 'lalə will add new drinks. which line goes into the contract?' },
    options: [same('`POST /api/menu`'), same('`GET /api/addDrink`'), same('`POST /api/createNewDrink`'), same('`GET /api/menu/add`')],
    explanation: {
      az: 'ünvan isimdir, nə edəcəyimizi method deyir: yaratmaq `POST`-dur. `GET` heç nə dəyişməməlidir.',
      en: 'the address is a noun, and the method says what we do: creating is `POST`. a `GET` should not change anything.',
    },
  },
  {
    kind: 'choice', id: 'what-skeleton', idea: 'contract',
    question: { az: 'walking skeleton işlədi: 201 qayıtdı. bu nəyi sübut edir?', en: 'the walking skeleton works: a 201 came back. what does that prove?' },
    options: [
      { az: 'səhifə ilə server bir-birinə bağlanır', en: 'the page and the server are connected' },
      { az: 'masa database-ə düz yazıldı', en: 'the table was saved in the database' },
      { az: 'bütün qaydalar artıq düz işləyir', en: 'all the rules work correctly' },
      { az: 'layihəni indi təhvil vermək olar', en: 'the project is ready to hand in' },
    ],
    explanation: {
      az: 'skeleton-un içi boşdur, həmişə eyni cavabı verir. o, yolu yoxlayır, qalanını hələ yazmaq lazımdır.',
      en: 'the skeleton is empty inside and always gives the same answer. it tests the way, and the rest still has to be written.',
    },
  },
  {
    kind: 'output', id: 'closed-kitchen', idea: 'interface',
    example: csharp(waiter, 'only tea tonight\nthank you'),
    explanation: {
      az: '`Cook` exception atır, `catch` onu tutur və ehtiyat cavabı yazır. proqram dayanmır, ona görə `thank you` da çıxır.',
      en: '`Cook` throws an exception, `catch` catches it and prints the spare answer. the program does not stop, so `thank you` comes out too.',
    },
  },
  {
    kind: 'choice', id: 'which-interface', idea: 'interface',
    question: { az: 'hansı yerdə interface-in xeyri ən aydındır?', en: 'in which place is the use of an interface clearest?' },
    options: [
      { az: 'başqa şirkətin SMS xidmətini çağıranda', en: 'calling the SMS service of another company' },
      { az: 'iki ədədi toplayan qısa method-da', en: 'a short method that adds two numbers' },
      { az: '`record Question(string Text)`-də', en: 'at `record Question(string Text)`' },
      { az: 'iş saatını saxlayan iki sabit ədəddə', en: 'two constant numbers for the opening hours' },
    ],
    explanation: {
      az: 'SMS xidməti dəyişə, susa və hər testdə pul istəyə bilər. qalan üçünün arxasında dayanacaq başqa bir şey yoxdur.',
      en: 'an SMS service can change, be silent and cost money in every test. for the other three there is nothing else that could stand behind them.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-contract', idea: 'contract',
    question: { az: 'API contract nədir?', en: 'what is an API contract?' },
    options: [
      { az: 'endpoint-lərin nə alıb nə qaytardığının siyahısı', en: 'a list of what the endpoints take and give back' },
      { az: 'AI şirkəti ilə imzalanan kağız müqavilə', en: 'a paper that you sign with the AI company' },
      { az: 'server işləyəndə yazılan log-ların siyahısı', en: 'a list of the logs that a running server writes' },
    ],
    explanation: { az: 'səhifəni və serveri yazan eyni adları və status-ları işlədir.', en: 'whoever writes the page and whoever writes the server use the same names and status codes.' },
  },
  {
    kind: 'choice', id: 'k-skeleton', idea: 'contract',
    question: { az: 'walking skeleton niyə birinci günlərdə qurulur?', en: 'why is a walking skeleton built in the first days?' },
    options: [
      { az: 'hissələrin uyğun gəldiyini tez görmək üçün', en: 'to see early that the pieces fit together' },
      { az: 'qaydaları heç vaxt yazmamaq üçün', en: 'so that the rules never have to be written' },
      { az: 'istifadəçilərdən tez pul almaq üçün', en: 'to take money from the users early' },
    ],
    explanation: { az: 'uyğunsuzluğu axırıncı gün tapmaq daha bahalıdır.', en: 'finding out on the last day that they don’t fit costs more.' },
  },
  {
    kind: 'choice', id: 'k-outside', idea: 'way',
    question: { az: 'sxemdə AI API niyə ayrıca çəkilir?', en: 'why do we draw the AI API differently in the sketch?' },
    options: [
      { az: 'kənar xidmətdir: gecikə və susa bilər', en: 'it is an outside service: slow or silent at times' },
      { az: 'AI-ın kodu başqa dildə yazılıb', en: 'the code of the AI is in another language' },
      { az: 'AI sorğuları həmişə birinci cavablayır', en: 'the AI is always the first to answer' },
    ],
    explanation: { az: 'ona görə gözləməyə hədd qoyuruq və menyunu ondan asılı etmirik.', en: 'so we put a limit on the waiting, and the menu does not depend on it.' },
  },
  {
    kind: 'choice', id: 'k-adr', idea: 'folders',
    question: { az: 'decision record-da nə yazılır?', en: 'what goes into a decision record?' },
    options: [
      { az: 'nəyi, niyə seçdik və nəyi seçmədik', en: 'what we chose, why, and what we did not choose' },
      { az: 'hər gün neçə sətir kod yazdığımız', en: 'how many lines of code we wrote each day' },
      { az: 'istifadəçilərin ad və parolları', en: 'the names and passwords of the users' },
    ],
    explanation: { az: 'qərara nə vaxt yenidən baxacağımızı da əlavə edirik.', en: 'we also add when we will look at the decision again.' },
  },
]

// ---- mistakes ----

const badName = 'POST /api/bookings\n{"name":"noxud","day":"2027-01-15","hour":19,"people":3}'
const answerWithName = skeletonFile
  .replace('new BookingAnswer(request.Hour, 3)', 'new BookingAnswer(\n        request.GuestName, 3)')
  .replace('record BookingAnswer(int Hour, int Table)', 'record BookingAnswer(string? GuestName, int Table)')
const shownNames = answerWithName.slice(answerWithName.indexOf('app.MapPost'))

export const lesson: Lesson = {
  mainIdea: {
    az: 'bir sorğunun yolunu çək, hissələrin kimi tanıdığını və nə danışdığını yaz, sonra içi boş yolu işə sal.',
    en: 'draw the way of one request, write down which pieces know each other and what they say, then make that empty way work.',
  },
  opening: {
    cast: { left: 'xezri', behind: 'noxud', right: 'lale' },
    Props: RoomProps,
    shots: [
      { seconds: 2, speaker: 'noxud', text: { az: 'yeni otaq tikdim! plan? nə plan?', en: 'i built a new room! plan? what plan?' }, moods: { noxud: 'smug', lale: 'happy' } },
      { seconds: 1.8, speaker: 'lale', text: { az: 'qəşəngdir. qapısı haradadır?', en: 'it’s lovely. where is the door?' }, moods: { noxud: 'shocked', lale: 'calm' } },
      { seconds: 2, speaker: 'xezri', text: { az: 'mən bacadan girdim! vıyyy!', en: 'i came in through the chimney! whoosh!' }, moods: { xezri: 'happy', noxud: 'shocked', lale: 'shocked' } },
      { seconds: 2.2, speaker: 'noxud', text: { az: 'çay da damdan gələcək. arxitekturadır!', en: 'and the tea comes from the roof. architecture!' }, moods: { noxud: 'happy', lale: 'shocked', xezri: 'loving' } },
      { seconds: 1.8, speaker: 'lale', text: { az: 'mənə bir qələm verin. təcili.', en: 'somebody give me a pencil. now.' }, moods: { lale: 'furious', noxud: 'calm', xezri: 'smug' } },
    ],
  },
  parts: [theWay, folderPlan, contract, replaceable, yourTurn],
  mistakes: [
    {
      title: { az: 'iki tərəfdə iki ad', en: 'two names for the same thing' },
      wrong: run(answerWithName, [badName], `${badName}\n-> 201 {"guestName":null,"table":3}`, { shown: shownNames }),
      right: run(answerWithName, [booking('noxud', 3)], `${booking('noxud', 3)}\n-> 201 {"guestName":"noxud","table":3}`, { shown: shownNames }),
      why: {
        az: 'səhifə `name` göndərdi, server `GuestName` gözləyir. xəta çıxmadı, qonaq isə adsız qaldı (`null`). belə dəyəri rədd etməyi validasiya dərsində edəcəyik, amma birinci çarə eyni müqavilədir.',
        en: 'the page sent `name`, and the server waits for `GuestName`. no error came out, but the guest has no name (`null`). we refuse such a value in the lesson about validation, but the first cure is one contract for both.',
      },
    },
    {
      title: { az: 'hər story üçün ayrı server', en: 'a server for every story' },
      wrong: paper('menu-service      its own server\nbooking-service   its own server\nask-service       its own server\nwho works on it:  1 person'),
      right: paper('Doorman           1 server\n  Endpoints, Core, Data, Ai\nwho works on it:  1 person'),
      why: {
        az: 'ayrı serverlər bir-biri ilə şəbəkə üzərindən danışır, hərəsini ayrıca qurmaq və izləmək lazımdır. bir nəfər üçün bu, story-lərə qalan vaxtı aparır. qovluqlar düz bölünübsə, sonra ayırmaq daha rahatdır.',
        en: 'separate servers talk over the network, and each one has to be set up and watched. for one person that eats the time for the stories. if the folders are well divided, splitting later is easier.',
      },
    },
    {
      title: { az: 'AI-dan bir cümlə ilə arxitektura istəmək', en: 'asking an AI for an architecture in one line' },
      wrong: paper('design the best architecture\nfor a booking app'),
      right: paper('here is my plan: 1 server, 4 folders,\n7 endpoints. i work alone.\nname at most 3 risks and point to\nthe line you mean.'),
      why: {
        az: '“ən yaxşı” kimin üçün? ölçünü demədiyin üçün model onu özü təxmin edir. öz planını və şərtlərini versən, cavabı sətir-sətir yoxlaya bilərsən.',
        en: 'the “best” for whom? you did not give your size, so the model guesses it. when you give it your plan and your limits, you can check the answer line by line.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'bir story götür, sorğunun yolunu çək: səhifə, endpoint, core, data', en: 'take one story and draw the way of its request: page, endpoint, core, data' },
      { az: 'kənar xidmətləri ayrıca göstər: gecikə və susa bilərlər', en: 'show outside services apart: they can be slow or silent' },
      { az: '`Core` heç kimi tanımır. qovluqlarda bunu özün yoxla', en: '`Core` knows nobody. with folders you check that yourself' },
      { az: 'API contract: method, ünvan, JSON, status, kim çağıra bilər', en: 'the API contract: method, address, JSON, status codes, who may call' },
      { az: 'walking skeleton: içi boş, amma əvvəldən axıra işləyən yol', en: 'a walking skeleton: empty inside, but the way works from start to end' },
      { az: 'dəyişən və susan hissə interface-in arxasında dursun', en: 'what changes or fails stands behind an interface' },
      { az: 'çətin dəyişən qərarı səbəbi ilə yaz', en: 'write down decisions that are hard to change, with the reason' },
    ],
  },
  game: {
    kind: 'order',
    task: { az: 'masa sorğusunun yolu qarışıb. dayanacaqları səhifədən başlayıb səhifədə bitənə kimi düz.', en: 'the way of a booking request got mixed up. put the stops in order, from the page and back to the page.' },
    lines: [
      'page:      fetch("/api/bookings", ...)',
      'Endpoints: MapPost reads the JSON',
      'Core:      hour 19? people 3? ok',
      'Data:      saves table 3, 19:00',
      'Endpoints: 201 { "table": 3 }',
      'page:      "table 3 is yours"',
    ],
    explanation: {
      az: 'endpoint yolda iki dəfə var: girişdə JSON-u oxuyur, çıxışda cavab verir. qayda yazmaqdan əvvəl yoxlanır, yoxsa database-ə səhv masa düşər.',
      en: 'the endpoint is on the way twice: it reads the JSON on the way in and answers on the way out. the rule is checked before saving, or a wrong booking would land in the database.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: common web application architectures', url: 'https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures' },
    { title: 'Microsoft Learn: architecture decision record (ADR)', url: 'https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record' },
    { title: 'Microsoft Learn: minimal APIs quick reference', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: static files in ASP.NET Core', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/static-files?view=aspnetcore-10.0' },
  ],
}
