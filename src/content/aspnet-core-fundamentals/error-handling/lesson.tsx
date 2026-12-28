import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import { program, serverForLetters } from '../teaHouseServer'
import {
  BareNumber, BrokenPlateProps, DeskIsClosed, EachTheirPart, EmptyAnswer, FellOver, FilledIn, KnownToTheDesk, NobodyKnows, NotMyBusiness,
  OwnWords, PoliteNo, ProblemCard, SaysTooMuch, TeaIsThere, TwoReaders,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// Every example shows the lines that it is about, the page folds the rest. JSON answers stand on several lines.
const run = serverForLetters(4067)
const website: typeof run = (code, requests, prints, settings) => run(code, requests, prints, { whole: true, ...settings })
const between = (code: string, from: string, to = '\n\napp.Run') => code.slice(code.indexOf(from), code.indexOf(to))

// The standard answers of the framework, as the guest gets them.
const anError = '{\n  "type": "https://tools.ietf.org/html/rfc9110#section-15.6.1",\n  "title": "An error occurred while processing your request.",\n  "status": 500\n}'
const notFound = '{\n  "type": "https://tools.ietf.org/html/rfc9110#section-15.5.5",\n  "title": "Not Found",\n  "status": 404\n}'
const teaIsFinished = '{\n  "type": "https://tools.ietf.org/html/rfc9110#section-15.5.10",\n  "title": "the tea is finished",\n  "status": 409\n}'

// ---- part 1 ----

const drinks = 'string[] drinks = ["tea", "cocoa"];\n\n'
const first = drinks + 'app.MapGet("/drinks/{name}", (string name) =>\n    drinks.First(drink => drink == name));'
const asked = drinks + 'app.MapGet("/drinks/{name}", (string name) =>\n    drinks.Contains(name)\n        ? Results.Ok(name)\n        : Results.NotFound());'

const whose: Part = {
  title: { az: 'bu kimin səhvidir?', en: 'whose mistake is it?' },
  paragraphs: [
    {
      az: 'iş iki cür alınmaya bilər. birincisi gözləniləndir: qonaq menyuda olmayan içməli istəyir. bu, proqramın xətası deyil, normal cavabdır. onu özün qaytarırsan: `Results.NotFound()`, yəni 404. 4 ilə başlayan kodlar “sorğuya bax” deməkdir.',
      en: 'things can go wrong in two ways. the first one is expected: a guest asks for a drink that is not on the menu. that is not an error of the program, it is a normal answer. you return it yourself: `Results.NotFound()`, a 404. codes that start with 4 mean “look at your request”.',
    },
    {
      az: 'ikincisi sürprizdir: fayl yoxa çıxıb, database cavab vermir, kodda səhv var. onda exception atılır. onu heç kim tutmasa, framework özü tutur və 500 göndərir. 5 ilə başlayan kodlar “səhv bizdədir” deməkdir. server bağlanmır, o biri qonaqlara xidmət davam edir.',
      en: 'the second one is a surprise: a file has disappeared, the database does not answer, the code has a bug. then an exception is thrown. if nobody catches it, the framework does and sends a 500. codes that start with 5 mean “the mistake is ours”. the server does not close, the other guests are still served.',
    },
    {
      az: 'fərq vacibdir. 404 alan qonaq ünvanı düzəldir, 500 alan isə gözləyir. gözlənilən hal üçün exception atılsa, qonaq “server xarabdır” düşünür, sən də olmayan xətanı axtarırsan.',
      en: 'the difference is important. a guest with a 404 corrects the address, a guest with a 500 waits. if you let an exception out for something expected, the guest thinks that the server is broken, and you hunt for a bug that isn’t there.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'menyuda çay və kakao var. nərgiz sifarişi necə axtarsın?', en: 'tea and cocoa are on the menu. how should nərgiz look for an order?' },
  choices: [
    {
      label: { az: 'çay istəyirlər, `First` ilə', en: 'they want tea, with `First`' },
      mood: 'smug',
      says: { az: 'çay? var. mənim menyumda hər şey var.', en: 'tea? we have it. my menu has everything.' },
      example: website(program(first), ['GET /drinks/tea'], 'GET /drinks/tea -> 200 tea', { shown: first }),
      meaning: {
        az: '`First` siyahıda uyğun gələn ilk elementi qaytarır. çay var, ona görə hər şey yaxşı görünür. səhv hələ gizlidir.',
        en: '`First` returns the first element that fits. there is tea, so everything looks fine. the mistake is still hiding.',
      },
      Picture: TeaIsThere,
    },
    {
      label: { az: 'kola istəyirlər, yenə `First` ilə', en: 'they want cola, still `First`' },
      mood: 'shocked',
      says: { az: 'kola soruşdular, mətbəx yerə yıxıldı!', en: 'they asked for cola, and the kitchen fell over!' },
      example: website(program(first), ['GET /drinks/cola'], 'GET /drinks/cola -> 500 System.InvalidOperationException: Sequence contains no matching element', { shown: first, development: true, whole: false }),
      meaning: {
        az: '`First` heç nə tapmayanda exception atır. qonaq adi sual verdi, cavab isə “server xarabdır” oldu. (misal `Development`-dədir, ona görə xətanın mətni görünür.)',
        en: '`First` throws when it finds nothing. the guest asked a normal question, and the answer was “the server is broken”. (the example runs in `Development`, so you can see the text of the error.)',
      },
      Picture: FellOver,
    },
    {
      label: { az: 'kola, `NotFound` ilə', en: 'cola, with `NotFound`' },
      mood: 'happy',
      says: { az: 'yoxdur. bu da cavabdır. növbəti!', en: 'we don’t have it. that’s an answer too. next!' },
      example: website(program(asked), ['GET /drinks/tea', 'GET /drinks/cola'], 'GET /drinks/tea -> 200 "tea"\nGET /drinks/cola -> 404 ', { shown: asked }),
      meaning: {
        az: 'əvvəl baxırıq, sonra cavab veririk. exception yoxdur, 404 isə doğrudur: server işləyir, belə içməli yoxdur. `Results.Ok` mətni JSON kimi yazır, dırnaqlar ondandır.',
        en: 'first we look, then we answer. there is no exception, and the 404 is true: the server works, there just is no such drink. `Results.Ok` writes the text as JSON, that is where the quotes come from.',
      },
      Picture: PoliteNo,
    },
  ],
}

// ---- part 2 ----

const brokenTea = 'app.MapGet("/tea", () =>\n    int.Parse("two") + " glasses");'
const problems = 'builder.Services.AddProblemDetails();\n'
const handler = 'app.UseExceptionHandler();\n\n'
const caught = program(handler + brokenTea, problems)
const logged: Example = {
  language: 'text',
  code: 'fail: Microsoft.AspNetCore.Diagnostics\n      .ExceptionHandlerMiddleware[1]\n  An unhandled exception has occurred\n  while executing the request.\n  System.FormatException: The input string\n  \'two\' was not in a correct format.\n     …\n     at Program.<>c.<<Main>$>b__0_3()\n     in /example.cs:line 92\n     …',
}

const onePlace: Part = {
  title: { az: 'hamısını bir yerdə tut', en: 'catch them all in one place' },
  paragraphs: [
    {
      az: 'hər handler-ə `try` yazmaq lazım deyil. “middleware” dərsindəki `UseExceptionHandler` arxasında duran hamının exception-unu tutur. orada ona cavab üçün ünvan vermişdik. API üçün daha rahat yol var: `AddProblemDetails()` yaz, sonra `UseExceptionHandler()` mötərizəsi boş qalsın.',
      en: 'you don’t have to write a `try` in every handler. `UseExceptionHandler` from the lesson “middleware” catches the exceptions of everybody behind it. there we gave it an address for the answer. for an API there is something handier: write `AddProblemDetails()`, and then leave the brackets of `UseExceptionHandler()` empty.',
    },
    {
      az: 'onda qonaq boş 500 yox, JSON alır. onun forması standartdır, adı ProblemDetails-dir: `type` (xəta növünün ünvanı), `title` (qısa ad), `status` (kod), lazım olsa `detail` (izah). hər API eyni formanı işlədəndə, onu oxuyan proqram xətanı harada axtaracağını bilir.',
      en: 'then the guest gets JSON and not an empty 500. it has a standard shape called ProblemDetails: `type` (an address for the kind of error), `title` (a short name), `status` (the code) and sometimes `detail` (an explanation). when every API uses the same shape, the program that reads it knows where to look for the error.',
    },
    {
      az: 'exception-un öz mətni JSON-da yoxdur, bu da qəsdəndir. mətn serverin log-una yazılır, yəni özü üçün saxladığı qeydlərə. qonağa az, özünə çox: qonaq bilməlidir ki, nəsə alınmadı, sən isə harada olduğunu bilməlisən.',
      en: 'the text of the exception is not in the JSON, and that is on purpose. it goes into the log of the server, the notes that it keeps for itself. little for the guest, a lot for you: the guest has to know that something went wrong, and you have to know where.',
    },
    {
      az: 'cavabda `traceId` də olur: sorğunun nömrəsi, onunla log-da həmin sorğunu tapırsan. o, hər dəfə başqadır, ona görə misallardan çıxarmışıq. JSON-u da oxunaqlı olsun deyə sətirlərə bölmüşük.',
      en: 'the answer also has a `traceId`: the number of the request, which helps you find it in the log. it is another one every time, so we took it out of the examples. we also put the JSON on several lines to make it readable.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'mətbəxdə nəsə qırıldı. dolma nə görür?', en: 'something broke in the kitchen. what does dolma see?' },
  choices: [
    {
      label: { az: 'heç nə qoşulmayıb', en: 'nothing is added' },
      mood: 'sleepy',
      says: { az: 'boşdur.', en: 'empty.' },
      example: website(program(brokenTea), ['GET /tea'], 'GET /tea -> 500 '),
      meaning: {
        az: 'exception-u framework tutdu, server işləyir. qonaq isə yalnız kodu gördü, bir söz belə yoxdur.',
        en: 'the framework caught the exception, and the server is still running. but the guest only saw the code, without a single word.',
      },
      Picture: EmptyAnswer,
    },
    {
      label: { az: 'ProblemDetails qoşulub', en: 'with ProblemDetails' },
      mood: 'calm',
      says: { az: 'aydındır.', en: 'i see.' },
      example: website(caught, ['GET /tea'], 'GET /tea -> 500 ' + anError, { shown: between(caught, problems) }),
      meaning: {
        az: 'iki sətir bütün endpoint-lərə aiddir. `two` sözü və `FormatException` adı cavabda yoxdur.',
        en: 'two lines, and they work for all endpoints. the word `two` and the name `FormatException` are not in the answer.',
      },
      Picture: ProblemCard,
    },
    {
      label: { az: 'həmin anda log', en: 'the log at that moment' },
      mood: 'shocked',
      says: { az: 'uzundur.', en: 'long.' },
      example: logged,
      meaning: {
        az: 'bunu qonaq yox, sən görürsən: hansı exception, mətni nədir, hansı sətirdə. bu, əvvəlki proqramın log-udur, bir az qısaltmışıq: “…” olan yerdə sətirlər, faylın qabağından isə qovluğun adı çıxarılıb, uzun sətirlər bölünüb.',
        en: 'you see this, not the guest: which exception, its text, and the line of the code. it is the log of the program with ProblemDetails, made shorter: lines are left out where you see “…”, so is the folder in front of the file, and long lines are broken.',
      },
      Picture: TwoReaders,
    },
  ],
}

// ---- part 3 ----

const bare = 'app.MapGet("/cake", () => Results.NotFound());'
const own = 'app.MapGet("/tea", () => Results.Problem(\n    title: "the tea is finished",\n    detail: "come back in ten minutes",\n    statusCode: 503));'
const pages = 'app.UseStatusCodePages();\n\n'
const withPages = program(pages + bare, problems)

const sameShape: Part = {
  title: { az: 'öz sözünlə: `Results.Problem`', en: 'in your own words: `Results.Problem`' },
  paragraphs: [
    {
      az: 'eyni formanı özün də doldura bilərsən, bunun üçün `Results.Problem(title: …, detail: …, statusCode: …)` yazırsan. bu, exception deyil, adi cavabdır: sən nə baş verdiyini bilirsən və qonağa deyirsən. “indi yox, sonra gəl” üçün kod 503-dür.',
      en: 'you can also fill in the same shape yourself, `Results.Problem(title: …, detail: …, statusCode: …)` does it. this is not an exception but a normal answer: you know what happened, and you tell the guest. the code for “not now, come back later” is 503.',
    },
    {
      az: '`Results.NotFound()` isə boş 404 göndərir. `UseStatusCodePages()` boş xəta cavablarına mətn yazırdı. `AddProblemDetails()` da yazılıbsa, o mətn ProblemDetails formasında olur. yazılmayan ünvanların 404-ü də belə dolur.',
      en: '`Results.NotFound()` sends an empty 404. you know `UseStatusCodePages()`, it puts a text into empty error answers. together with `AddProblemDetails()` that text has the shape of a ProblemDetails. the 404 of an address that nobody wrote is filled in the same way.',
    },
    {
      az: '“routing və model binding” dərsində validation-ın cavabı da bu ailədəndir: `title` və yanında `errors`.',
      en: 'the answer of the validation in the lesson “routing & model binding” belongs to the same family: a `title`, and next to it `errors`.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran qonağa pis xəbər verməlidir. necə?', en: 'kamran has to give a guest bad news. how?' },
  choices: [
    {
      label: { az: 'yalnız rəqəm', en: 'only a number' },
      mood: 'smug',
      says: { az: 'dörd yüz dörd. qalanını özün tap, müttəhim.', en: 'four hundred and four. work it out, suspect.' },
      example: website(program(bare), ['GET /cake'], 'GET /cake -> 404 ', { shown: bare }),
      meaning: {
        az: '404-ü bilən üçün kifayətdir. amma API-ni oxuyan proqram JSON gözləyir, body isə boşdur.',
        en: 'enough for somebody who knows what a 404 is. but a program that reads your API expects JSON, and the body is empty.',
      },
      Picture: BareNumber,
    },
    {
      label: { az: 'öz sözləri ilə', en: 'a title and a detail' },
      mood: 'happy',
      says: { az: 'çay bitib. on dəqiqəyə olacaq. iş bağlandı!', en: 'the tea is finished. ten minutes. case closed!' },
      example: website(program(own), ['GET /tea'], 'GET /tea -> 503 {\n  "type": "https://tools.ietf.org/html/rfc9110#section-15.6.4",\n  "title": "the tea is finished",\n  "status": 503,\n  "detail": "come back in ten minutes"\n}', { shown: own }),
      meaning: {
        az: '`title` nə olduğunu, `detail` nə etməli olduğunu deyir. `type`-ı biz yazmadıq, framework koda görə özü qoydu.',
        en: 'the `title` says what happened, the `detail` says what to do about it. we did not write the `type`, the framework picked it by the code.',
      },
      Picture: OwnWords,
    },
    {
      label: { az: '`UseStatusCodePages` doldursun', en: '`UseStatusCodePages` fills it in' },
      mood: 'calm',
      says: { az: 'formanı doldurdular. mənə iş qalmadı.', en: 'the form fills itself. nothing left for me.' },
      example: website(withPages, ['GET /cake', 'GET /soup'], 'GET /cake -> 404 ' + notFound + '\nGET /soup -> 404 ' + notFound, { shown: between(withPages, problems) }),
      meaning: {
        az: '`/cake` handler-in 404-üdür, `/soup` isə ümumiyyətlə yazılmayıb. ikisi də eyni formanı aldı.',
        en: 'the 404 of `/cake` comes from its handler, and nobody ever wrote a `/soup`. both got the same shape.',
      },
      Picture: FilledIn,
    },
  ],
}

// ---- part 4 ----

const usings = 'using Microsoft.AspNetCore.Diagnostics;\n'
const handlerClass = (answer: string) => `class NoTeaHandler : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(
        HttpContext context, Exception exception,
        CancellationToken token)
    {
        if (exception is not NoTeaException)
        {
            return ${answer};
        }
        await Results.Problem(
            title: exception.Message, statusCode: 409)
            .ExecuteAsync(context);
        return true;
    }
}`
const kitchen = '\n\nclass NoTeaException : Exception\n{\n    public NoTeaException(string text) : base(text) { }\n}\n\nstatic class Kitchen\n{\n    public static string Brew() =>\n        throw new NoTeaException("the tea is finished");\n}'
const register = 'builder.Services.AddExceptionHandler<NoTeaHandler>();\n'
const brew = 'app.MapGet("/tea", () => Kitchen.Brew());'
const cakes = 'app.MapGet("/cakes", () =>\n    int.Parse("two") + " cakes");'
const withDesk = (steps: string, answer = 'false') => program(steps, register + problems) + '\n\n' + handlerClass(answer) + kitchen
const desk = (steps: string, requests: string[], prints: string, shown: string, answer = 'false') => website(withDesk(steps, answer), requests, prints, { usings, shown })

const translator: Part = {
  title: { az: 'exception-ları tanıyan bir masa', en: 'one desk that knows the exceptions' },
  paragraphs: [
    {
      az: 'bəzən qayda dərinlikdə pozulur: `Kitchen.Brew()` çayın bitdiyini bilir, amma HTTP kodlarından xəbəri yoxdur. o, öz exception-unu atır: `NoTeaException`. onu HTTP cavabına çevirən bir yer lazımdır. bunun üçün `IExceptionHandler` interface-i var.',
      en: 'sometimes a rule is broken deep inside: `Kitchen.Brew()` knows that the tea is finished, but it knows nothing about HTTP codes. it throws an exception of its own: `NoTeaException`. some place has to turn that into an HTTP answer. for this there is the interface `IExceptionHandler`.',
    },
    {
      az: 'onun bir method-u var: `TryHandleAsync`. exception-u alır və iki cavabdan birini verir. `true`: “bu mənlikdir, cavabı yazdım”. `false`: “tanımıram, sıradakına ötür”. `true` deyirsənsə, status kodunu və body-ni özün yazmalısan. bunu `Results.Problem(…).ExecuteAsync(context)` edir.',
      en: 'it has one method: `TryHandleAsync`. it gets the exception and gives one of two answers. `true`: “that is mine, i wrote the response”. `false`: “i don’t know this one, pass it on”. when you say `true`, you have to write the status code and the body yourself. `Results.Problem(…).ExecuteAsync(context)` does that.',
    },
    {
      az: 'üç sətir lazımdır: `AddExceptionHandler<NoTeaHandler>()` onu siyahıya yazır, `AddProblemDetails()` tanınmayanlara cavab verir, `UseExceptionHandler()` isə hamısını işə salır. axırıncısı olmasa, class-ını heç kim çağırmır.',
      en: 'three lines are needed: `AddExceptionHandler<NoTeaHandler>()` puts it on the list, `AddProblemDetails()` answers for the ones that nobody knows, and `UseExceptionHandler()` sets everything in motion. without the last one, nobody calls your class.',
    },
    {
      az: '409 “sorğu indiki vəziyyətlə uyğun gəlmir” deməkdir. .NET 10-da `true` deyilən exception log-a yazılmır, çünki o artıq sürpriz deyil. method-un `CancellationToken` parametri sorğu yarımçıq dayananda xəbər verir, burada bizə lazım deyil.',
      en: 'a 409 means “the request does not fit the situation right now”. in .NET 10, an exception that was answered with `true` is not written to the log, because it is no longer a surprise. the parameter `CancellationToken` tells the method when a request was cut off, we don’t need it here.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran exception masasında oturub. hansı iş gəldi?', en: 'kamran sits at the desk for exceptions. which case comes in?' },
  choices: [
    {
      label: same('`NoTeaException`'),
      mood: 'smug',
      says: { az: 'bunu tanıyıram! çay işi! 409!', en: 'i know this one! the tea case! 409!' },
      example: desk(handler + brew, ['GET /tea'], 'GET /tea -> 409 ' + teaIsFinished, handlerClass('false')),
      meaning: {
        az: 'exception `Kitchen`-dən çıxdı, masa onu tanıdı və 409 yazdı. endpoint-də nə `try` var, nə `catch`. `Kitchen` və qeydiyyat “bütün fayl”-dadır.',
        en: 'the exception came out of `Kitchen`, the desk knew it and wrote a 409. the endpoint has no `try` and no `catch`. `Kitchen` and the registration are in “the whole file”.',
      },
      Picture: KnownToTheDesk,
    },
    {
      label: same('`FormatException`'),
      mood: 'calm',
      says: { az: 'bu mənim işim deyil. ötürün.', en: 'not my case. pass it on.' },
      example: desk(handler + cakes, ['GET /cakes'], 'GET /cakes -> 500 ' + anError, between(withDesk(handler + cakes), register)),
      meaning: {
        az: 'masa `false` dedi, cavabı ProblemDetails verdi, exception isə log-a düşdü. tanımadığın xətaya “həll etdim” demə.',
        en: 'the desk said `false`, ProblemDetails answered, and the exception went into the log. never say “solved” about an error that you don’t know.',
      },
      Picture: NotMyBusiness,
    },
    {
      label: { az: '`UseExceptionHandler` unudulub', en: '`UseExceptionHandler` is missing' },
      mood: 'crying',
      says: { az: 'masadayam! hazıram! niyə heç kim gəlmir?!', en: 'i’m at my desk! i’m ready! why is nobody coming?!' },
      example: desk(brew, ['GET /tea'], 'GET /tea -> 500 ', between(withDesk(brew), register)),
      meaning: {
        az: 'class siyahıdadır, amma exception-u tutan middleware yoxdur. xəbərdarlıq da gəlmədi, qonaq boş 500 aldı.',
        en: 'the class is on the list, but there is no middleware that catches the exception. there was no warning either, and the guest got an empty 500.',
      },
      Picture: DeskIsClosed,
    },
  ],
}

// ---- part 5 ----

const recipe = (caughtPart: string, path = 'recipe.txt') => `app.MapGet("/recipe", () =>
{
    try
    {
        return Results.Ok(
            File.ReadAllText("${path}"));
    }
${caughtPart}
});`
const swallow = recipe('    catch\n    {\n        return Results.Ok("");\n    }')
const leak = recipe('    catch (Exception problem)\n    {\n        return Results.Problem(problem.Message);\n    }', '/home/lale/recipe.txt')
const specific = recipe('    catch (FileNotFoundException)\n    {\n        app.Logger.LogWarning("recipe.txt is missing");\n        return Results.Problem(\n            title: "no recipe today", statusCode: 503);\n    }')

const inTheCatch: Part = {
  title: { az: '`catch` yazırsansa, içində nə olsun?', en: 'if you write a `catch`, what goes into it?' },
  paragraphs: [
    {
      az: '`try` və `catch` yenə də lazım olur: nə baş verəcəyini bilirsən və ona ağıllı cavabın var. onda konkret exception-u tut: `catch (FileNotFoundException)`. qalan hər şeyi burax, bir yerdəki `UseExceptionHandler` tutsun.',
      en: 'you still need `try` and `catch` sometimes: when you know what can happen and have a sensible answer. then catch that one exception: `catch (FileNotFoundException)`. let everything else go, `UseExceptionHandler` catches it in its one place.',
    },
    {
      az: 'iki tələ var. birincisi xətanı udmaqdır: boş `catch` hər şeyi gizlədir, cavab 200 olur, problemi günlərlə heç kim görmür. ikincisi `exception.Message`-i qonağa göndərməkdir. framework-ün mətnində qovluq adları, SQL, server ünvanı ola bilər. Microsoft-un sənədi də belə məlumatı qonağa verməməyi deyir.',
      en: 'there are two traps. the first is swallowing the error: an empty `catch` hides everything, the answer is a 200, and nobody sees the problem for days. the second is sending `exception.Message` to the guest. a text of the framework can hold folder names, SQL or the address of a server. Microsoft’s documentation also says not to give such information to clients.',
    },
    {
      az: 'düzgün bölgü belədir: qonağa sənin yazdığın qısa söz, log-a əsl səbəb: `app.Logger.LogWarning(…)`. öz exception-unun mətnini göndərmək olar, çünki onu qonaq üçün özün yazmısan.',
      en: 'the right split is this: a short text that you wrote for the guest, and the real reason for the log: `app.Logger.LogWarning(…)`. the text of your own exception may go out, because you wrote it for the guest yourself.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'resept faylı yoxa çıxıb. nərgiz `catch`-də nə yazsın?', en: 'the recipe file is gone. what should nərgiz write in the `catch`?' },
  choices: [
    {
      label: { az: 'heç nə olmamış kimi davransın', en: 'act as if nothing happened' },
      mood: 'smug',
      says: { az: 'hər şey əladır. heç nə görmədim.', en: 'all is well. i saw nothing.' },
      example: website(program(swallow), ['GET /recipe'], 'GET /recipe -> 200 ""', { shown: swallow }),
      meaning: {
        az: 'kod 200-dür, resept isə boşdur. qonaq reseptin boş olduğuna inanır, log-da da iz yoxdur.',
        en: 'the code is a 200, and the recipe is empty. the guest believes that the recipe is empty, and there is no trace in the log.',
      },
      Picture: NobodyKnows,
    },
    {
      label: { az: 'exception-un mətnini göndərsin', en: 'send the text of the exception' },
      mood: 'furious',
      says: { az: 'kim qonağa bizim qovluqları göstərdi?!', en: 'who showed the guest our folders?!' },
      example: website(program(leak), ['GET /recipe'], 'GET /recipe -> 500 {\n  "type": "https://tools.ietf.org/html/rfc9110#section-15.6.1",\n  "title": "An error occurred while processing your request.",\n  "status": 500,\n  "detail": "Could not find a part of the path \'/home/lale/recipe.txt\'."\n}', { shown: leak }),
      meaning: {
        az: '`detail` sətrinə bax: qonaq indi serverdəki qovluğu və istifadəçinin adını bilir. ona bu lazım deyil, pis niyyətli adama isə lazımdır.',
        en: 'look at the `detail`: now the guest knows a folder on the server and the name of a user. they don’t need that, but somebody with bad intentions does.',
      },
      Picture: SaysTooMuch,
    },
    {
      label: { az: 'log-a səbəb, qonağa üzr', en: 'the reason to the log, sorry to the guest' },
      mood: 'happy',
      says: { az: 'qonağa üzr, dəftərə səbəb. belə olur.', en: 'sorry for the guest, facts for the notebook. done.' },
      example: website(program(specific), ['GET /recipe'], 'GET /recipe\nwarn: example[0]\n      recipe.txt is missing\n-> 503 {\n  "type": "https://tools.ietf.org/html/rfc9110#section-15.6.4",\n  "title": "no recipe today",\n  "status": 503\n}', { notes: 'steps', logs: true, shown: specific }),
      meaning: {
        az: '`warn` ilə başlayan qeyd serverin terminalındadır, qonaq onu görmür. qonaq nə olduğunu başa düşdü, sən isə hansı faylı axtaracağını bilirsən.',
        en: 'the note that starts with `warn` is in the terminal of the server, the guest does not see it. the guest understood what happened, and you know which file to look for.',
      },
      Picture: EachTheirPart,
    },
  ],
}

// ---- questions ----

const cats = 'string[] cats = ["Mia", "Tom"];\n\n'
const quiz: Question[] = [
  {
    kind: 'choice', id: 'whose-code', idea: 'expected',
    question: { az: 'qonaq silinmiş bir elanı açmaq istəyir. handler nə qaytarsın?', en: 'a guest opens an ad that was deleted. what should the handler return?' },
    options: [
      same('`Results.NotFound()`'),
      same('`throw new Exception("gone")`'),
      same('`Results.Ok("")`'),
      same('`Results.Problem(statusCode: 500)`'),
    ],
    explanation: {
      az: 'bu gözlənilən haldır, server işləyir. düzgün cavab 404-dür, 500 isə “bizdə nəsə sınıb” demək olardı.',
      en: 'this is expected, and the server works fine. the right answer is a 404, a 500 would say “something broke here”.',
    },
  },
  {
    kind: 'choice', id: 'first-throws', idea: 'expected',
    question: { az: '`GET /cats/Leo` nə alır?', en: 'what does `GET /cats/Leo` get?' },
    example: website(program(cats + 'app.MapGet("/cats/{name}", (string name) =>\n    cats.First(cat => cat == name));'), ['GET /cats/Leo'], 'GET /cats/Leo -> 500 ', { shown: cats + 'app.MapGet("/cats/{name}", (string name) =>\n    cats.First(cat => cat == name));' }),
    options: [same('500'), same('404'), { az: '200 və boş mətn', en: '200 and an empty text' }, { az: '200 və `Mia`', en: '200 and `Mia`' }],
    explanation: {
      az: '`First` tapmayanda exception atır, framework də onu 500-ə çevirir. 404-ü özün yazmalısan.',
      en: '`First` throws when it finds nothing, and the framework turns that into a 500. the 404 is something you have to write yourself.',
    },
  },
  {
    kind: 'choice', id: 'after-exception', idea: 'one-place',
    question: { az: 'bir endpoint exception atdı, onu heç kim tutmadı. serverə nə olur?', en: 'an endpoint threw an exception and nobody caught it. what happens to the server?' },
    options: [
      { az: '500 göndərir və işinə davam edir', en: 'it sends a 500 and carries on' },
      { az: 'bağlanır, yenidən açmaq lazımdır', en: 'it closes and has to be started again' },
      { az: 'həmin endpoint-i siyahıdan silir', en: 'it removes that endpoint from its list' },
      { az: 'sorğunu bir də təkrar edir', en: 'it runs the request a second time' },
    ],
    explanation: {
      az: 'exception-u axırda framework özü tutur. o biri qonaqlar heç nə hiss etmir.',
      en: 'in the end the framework catches it. the other guests notice nothing.',
    },
  },
  {
    kind: 'choice', id: 'where-is-text', idea: 'one-place',
    question: { az: '`Production`, `AddProblemDetails` və `UseExceptionHandler` var. exception-un mətni haradadır?', en: '`Production`, with `AddProblemDetails` and `UseExceptionHandler`. where is the text of the exception?' },
    options: [
      { az: 'serverin log-unda', en: 'in the log of the server' },
      { az: 'JSON-un `title` sahəsində', en: 'in the field `title` of the JSON' },
      { az: 'JSON-un `type` sahəsində', en: 'in the field `type` of the JSON' },
      { az: 'heç yerdə, o itir', en: 'nowhere, it is lost' },
    ],
    explanation: {
      az: 'qonağa ümumi mətn gedir, əsl səbəb isə log-a yazılır.',
      en: 'the guest gets a general text, and the real reason is written to the log.',
    },
  },
  {
    kind: 'choice', id: 'fill-empty-404', idea: 'shape',
    question: { az: '`AddProblemDetails()` yazılıb, amma yazılmayan ünvanların 404-ü boş gəlir. nə əlavə edirsən?', en: '`AddProblemDetails()` is there, but the 404 of an unknown address comes empty. what do you add?' },
    options: [
      same('`app.UseStatusCodePages()`'),
      same('`app.UseStaticFiles()`'),
      same('`catch { return ""; }`'),
      same('`throw new Exception("404")`'),
    ],
    explanation: {
      az: 'o, qayıdışda boş xəta cavablarını görür və ProblemDetails ilə doldurur. burada exception yoxdur, ona görə `UseExceptionHandler` işə qarışmır.',
      en: 'on the way out it sees empty error answers and fills them with a ProblemDetails. there is no exception here, so `UseExceptionHandler` has nothing to do.',
    },
  },
  {
    kind: 'choice', id: 'true-or-false', idea: 'desk',
    question: { az: '`TryHandleAsync` tanımadığı exception aldı. nə qaytarsın?', en: '`TryHandleAsync` got an exception that it does not know. what should it return?' },
    options: [
      { az: '`false`, qoy sıradakı baxsın', en: '`false`, so that the next one takes a look' },
      { az: '`true`, qonaq gözləməsin', en: '`true`, so that the guest does not wait' },
      { az: '`null`, cavab yoxdur', en: '`null`, because there is no answer' },
      { az: 'heç nə, exception-u yenidən atsın', en: 'nothing, it should throw it again' },
    ],
    explanation: {
      az: '`true` “cavabı yazdım” deməkdir. cavab yazılmayıbsa, qonaq boş xəta alar və log-da da iz qalmaz.',
      en: '`true` means “i wrote the response”. if nobody wrote one, the guest gets an empty error, and there is no trace in the log.',
    },
  },
  {
    kind: 'choice', id: 'always-200', idea: 'catch',
    question: { az: 'sayt həftələrlə boş siyahı göstərir, bütün cavablar 200-dür, log təmizdir. kodda nə axtarırsan?', en: 'a site has shown an empty list for weeks, every answer is a 200, and the log is clean. what do you look for in the code?' },
    options: [
      { az: 'xətanı udan boş `catch`', en: 'a `catch` that swallows the error' },
      { az: 'artıq yazılmış `UseExceptionHandler`', en: 'a `UseExceptionHandler` that is too much' },
      { az: 'səhv yerdə duran `NotFound()`', en: 'a `NotFound()` in the wrong place' },
      { az: 'constraint-i olmayan route', en: 'a route without a constraint' },
    ],
    explanation: {
      az: 'exception tutulub, amma heç kimə deyilməyib. `NotFound()` olsaydı, kod 404 olardı.',
      en: 'the exception was caught, and nobody was told. with a `NotFound()` the code would be a 404.',
    },
  },
  {
    kind: 'choice', id: 'too-much-told', idea: 'catch',
    question: { az: 'bu kodda təhlükəli olan nədir?', en: 'what is dangerous in this code?' },
    example: { language: 'csharp', code: 'catch (Exception problem)\n{\n    return Results.Problem(problem.Message);\n}' },
    options: [
      { az: 'exception-un daxili mətni qonağa gedir', en: 'the inner text of the exception goes to the guest' },
      { az: 'cavabın kodu 200 olur, xəta görünmür', en: 'the code of the answer is 200, so the error is hidden' },
      { az: '`Results.Problem` serveri bağlayır', en: '`Results.Problem` closes the server' },
      { az: '`catch`-dən cavab qaytarmaq olmaz', en: 'a `catch` is not allowed to return an answer' },
    ],
    explanation: {
      az: 'mətndə qovluq, SQL və ya server adı ola bilər. mətni log-a yaz, qonağa öz sözünü göndər.',
      en: 'the text can hold a folder, SQL or the name of a server. write it to the log, and send the guest your own words.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-five', idea: 'expected',
    question: { az: '5 ilə başlayan status kodu nə deyir?', en: 'what does a status code that starts with 5 say?' },
    options: [
      { az: 'səhv server tərəfdədir', en: 'the mistake is on the side of the server' },
      { az: 'səhv qonağın sorğusundadır', en: 'the mistake is in the request of the guest' },
      { az: 'hər şey yaxşı keçdi', en: 'everything went well' },
    ],
    explanation: { az: '4 ilə başlayanlar sorğuya, 2 ilə başlayanlar uğura aiddir.', en: 'codes with 4 are about the request, codes with 2 are about success.' },
  },
  {
    kind: 'choice', id: 'k-problem-details', idea: 'shape',
    question: { az: 'ProblemDetails nədir?', en: 'what is a ProblemDetails?' },
    options: [
      { az: 'xəta cavabının standart JSON forması', en: 'a standard JSON shape for error answers' },
      { az: 'bütün xətaları düzəldən bir class', en: 'a class that repairs all errors' },
      { az: 'serverin gizli log faylı', en: 'the secret log file of the server' },
    ],
    explanation: { az: 'sahələri: `type`, `title`, `status` və lazım olsa `detail`.', en: 'its fields are `type`, `title`, `status` and sometimes `detail`.' },
  },
  {
    kind: 'choice', id: 'k-one-place', idea: 'one-place',
    question: { az: 'niyə hər handler-ə `try` yazmırıq?', en: 'why don’t we write a `try` in every handler?' },
    options: [
      { az: '`UseExceptionHandler` hamısını bir yerdə tutur', en: '`UseExceptionHandler` catches them all in one place' },
      { az: 'ASP.NET Core `try` və `catch` yazmağı qadağan edir', en: 'ASP.NET Core does not allow `try` and `catch`' },
      { az: 'handler-in içindən heç vaxt exception çıxmır', en: 'an exception never comes out of a handler' },
    ],
    explanation: { az: '`try` yalnız ağıllı cavabın olan konkret xəta üçündür.', en: 'a `try` is for one specific error that you have a sensible answer for.' },
  },
  {
    kind: 'choice', id: 'k-guest-or-log', idea: 'catch',
    question: { az: 'faylın serverdəki yolu hara yazılmalıdır?', en: 'where does the path of a file on the server belong?' },
    options: [
      { az: 'log-a', en: 'in the log' },
      { az: 'qonağın cavabına', en: 'in the answer to the guest' },
      { az: 'cavabın header-inə', en: 'in a header of the answer' },
    ],
    explanation: { az: 'səbəb sənə lazımdır, qonağa isə qısa izah bəsdir.', en: 'you need the reason, and a short explanation is enough for the guest.' },
  },
]

// ---- mistakes ----

const missingDetails = program(handler + brokenTea)
const lateHandler = 'app.Use((HttpContext context, RequestDelegate next) =>\n    throw new Exception("the door is stuck"));\napp.UseExceptionHandler();'
const earlyHandler = 'app.UseExceptionHandler();\napp.Use((HttpContext context, RequestDelegate next) =>\n    throw new Exception("the door is stuck"));'

export const lesson: Lesson = {
  mainIdea: {
    az: 'gözlənilən hala özün 4xx cavabı verirsən. gözlənilməyən exception-u isə bir yer tutur: qonağa qısa ProblemDetails, log-a əsl səbəb.',
    en: 'you answer what is expected with a 4xx yourself. the unexpected exception is caught in one place: a short ProblemDetails for the guest, the real reason for the log.',
  },
  opening: {
    cast: { left: 'kamran', behind: 'nergiz', right: 'dolma' },
    Props: BrokenPlateProps,
    shots: [
      { seconds: 1.6, speaker: 'dolma', text: { az: 'qırıldı.', en: 'crash.' }, moods: { dolma: 'shocked', kamran: 'shocked', nergiz: 'furious' } },
      { seconds: 2.4, speaker: 'kamran', text: { az: 'qonaqlar! üçüncü rəf, sol künc, saat 21:04!', en: 'guests! third shelf, left corner, 9:04 pm!' }, moods: { kamran: 'furious', nergiz: 'shocked', dolma: 'calm' } },
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'qonağa bir cümlə bəsdir: üzr istəyirik.', en: 'one word is enough for a guest: sorry.' }, moods: { nergiz: 'smug', kamran: 'shocked', dolma: 'sleepy' } },
      { seconds: 2, speaker: 'kamran', text: { az: 'bəs dəlillərim? onlar hara getsin?', en: 'and my evidence? where does it go?' }, moods: { kamran: 'crying', nergiz: 'calm', dolma: 'sleepy' } },
      { seconds: 2, speaker: 'nergiz', text: { az: 'dəftərə. orada mən oxuyacağam.', en: 'into the notebook. i will read it there.' }, moods: { nergiz: 'happy', kamran: 'loving', dolma: 'asleep' } },
    ],
  },
  parts: [whose, onePlace, sameShape, translator, inTheCatch],
  mistakes: [
    {
      title: { az: '`UseExceptionHandler()` var, `AddProblemDetails()` yoxdur', en: '`UseExceptionHandler()` without `AddProblemDetails()`' },
      wrong: website(missingDetails, ['GET /tea'], "Unhandled exception. System.InvalidOperationException: An error occurred when configuring the exception handler middleware. Either the 'ExceptionHandlingPath' or the 'ExceptionHandler' property must be set in 'UseExceptionHandler()'. Alternatively, set one of the aforementioned properties in 'Startup.ConfigureServices' as follows: 'services.AddExceptionHandler(options => { ... });' or configure to generate a 'ProblemDetails' response in 'service.AddProblemDetails()'.", { shown: between(missingDetails, 'var app') }),
      right: website(caught, ['GET /tea'], 'GET /tea -> 500 ' + anError, { shown: between(caught, problems) }),
      why: {
        az: 'server açılmır: middleware bilmir ki, cavab haradan gəlsin. mətn uzundur, amma həlli sonunda yazılıb: `AddProblemDetails()`.',
        en: 'the server does not open: the middleware does not know where the answer should come from. the text is long, but the solution stands at its end: `AddProblemDetails()`.',
      },
    },
    {
      title: { az: 'tutanı axırda yazmaq', en: 'writing the catcher last' },
      wrong: website(program(lateHandler, problems), ['GET /tea'], 'GET /tea -> 500 ', { shown: lateHandler }),
      right: website(program(earlyHandler, problems), ['GET /tea'], 'GET /tea -> 500 ' + anError, { shown: earlyHandler }),
      why: {
        az: 'middleware yalnız özündən sonrakıların exception-unu tutur. `UseExceptionHandler` birinci dursun ki, hamının xətasını görsün.',
        en: 'a middleware only catches exceptions of the ones behind it. `UseExceptionHandler` should stand first, so that it sees everybody’s errors.',
      },
    },
    {
      title: { az: 'gözlənilən hal üçün 500 buraxmaq', en: 'letting out a 500 for something expected' },
      wrong: website(program(first), ['GET /drinks/cola'], 'GET /drinks/cola -> 500 ', { shown: first }),
      right: website(program(asked), ['GET /drinks/cola'], 'GET /drinks/cola -> 404 ', { shown: asked }),
      why: {
        az: 'olmayan içməli xəta deyil, sualın cavabıdır. əvvəl yoxla, sonra 404 qaytar.',
        en: 'a drink that is not there is not an error, it is the answer to a question. check first, then return a 404.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'gözlənilən hal: 4xx cavabını özün qaytarırsan', en: 'something expected: you return a 4xx yourself' },
      { az: 'sürpriz: exception, `UseExceptionHandler` və 500', en: 'a surprise: an exception, `UseExceptionHandler` and a 500' },
      { az: '`AddProblemDetails` cavaba standart JSON forması verir', en: '`AddProblemDetails` gives the answer a standard JSON shape' },
      { az: '`IExceptionHandler`: `true` “cavabı yazdım”, `false` “sıradakına ötür”', en: '`IExceptionHandler`: `true` is “i wrote the answer”, `false` is “pass it on”' },
      { az: 'qonağa qısa söz, log-a əsl səbəb', en: 'a short text for the guest, the real reason for the log' },
      { az: 'boş `catch` xətanı düzəltmir, gizlədir', en: 'an empty `catch` does not fix an error, it hides it' },
    ],
  },
  game: {
    kind: 'bug',
    task: {
      az: '`/tea` düz 409 alır. `/cakes` isə boş 500 alır və log-da heç nə yazılmır. səhv hansı sətirdədir?',
      en: '`/tea` gets its 409 as it should. but `/cakes` gets an empty 500, and nothing is written to the log. which line is wrong?',
    },
    example: desk(handler + brew + '\n' + cakes, ['GET /tea', 'GET /cakes'], 'GET /tea -> 409 ' + teaIsFinished + '\nGET /cakes -> 500 ', handlerClass('true'), 'true'),
    bugLine: 9,
    explanation: {
      az: 'masa tanımadığı exception üçün də `true` deyir, yəni “cavabı yazdım”. amma heç nə yazmayıb. framework ona inanır: nə ProblemDetails göndərir, nə log-a yazır.',
      en: 'the desk says `true` for exceptions that it does not know, so “i wrote the answer”. but it wrote nothing. the framework believes it: no ProblemDetails, and no line in the log.',
    },
    fixed: desk(handler + brew + '\n' + cakes, ['GET /tea', 'GET /cakes'], 'GET /tea -> 409 ' + teaIsFinished + '\nGET /cakes -> 500 ' + anError, handlerClass('false')),
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: handle errors in ASP.NET Core', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/error-handling?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: handle errors in APIs', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/error-handling-api?view=aspnetcore-10.0' },
    { title: 'RFC 9457: problem details for HTTP APIs', url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
  ],
}
