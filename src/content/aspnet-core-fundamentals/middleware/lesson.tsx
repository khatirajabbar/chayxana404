import type { Lesson, LocalizedText, Part, Question } from '../../types'
import { program, serverOn } from '../teaHouseServer'
import {
  BellClass, BillInConstructor, BillPerRequest, CatchesTheFall, CounterFirst, FileSlipsOut, GuardFirst, InAndOut, JustPassing, OtherDoor,
  SeesTheStatus, TicketProps, TurnsBack, TwoLayers, WeAreClosed, WordsForTheCode,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })
const website = serverOn(4064)
const steps = { notes: 'steps' } as const

// The middleware of this lesson. `shown` is the piece between Build() and Run().
const says = (name: string) => `app.Use(async (context, next) =>\n{\n    Console.WriteLine("${name} in");\n    await next(context);\n    Console.WriteLine("${name} out");\n});`
const guard = 'app.Use(async (context, next) =>\n{\n    if (!context.Request.Query.ContainsKey("ticket"))\n    {\n        context.Response.StatusCode = 403;\n        await context.Response.WriteAsync("no ticket");\n        return;\n    }\n    await next(context);\n});'
const counter = 'app.Use(async (context, next) =>\n{\n    Console.WriteLine("seen: " + context.Request.Path);\n    await next(context);\n});'
const tea = 'app.MapGet("/tea", () => "hot tea");'
const loudTea = 'app.MapGet("/tea", () =>\n{\n    Console.WriteLine("tea is made");\n    return "hot tea";\n});'
const shown = (code: string) => ({ shown: code })

// ---- part 1 ----

const askStatus = 'app.Use(async (context, next) =>\n{\n    await next(context);\n    Console.WriteLine(\n        "status " + context.Response.StatusCode);\n});'

const inAndOut: Part = {
  title: { az: 'gedəndə də, qayıdanda da', en: 'on the way in and on the way out' },
  paragraphs: [
    {
      az: 'sorğu endpoint-ə birbaşa çatmır. yolda bir sıra addımdan keçir, hər birinə middleware deyilir. bütün sıranın adı pipeline-dır (hərfən “boru xətti”). hər sorğu eyni pipeline-dan keçir, hansı ünvanı istəməsindən asılı olmayaraq.',
      en: 'a request does not get to the endpoint directly. on the way it passes a row of steps, and each one is called a middleware. the whole row is the pipeline. every request goes through the same pipeline, whatever address it asks for.',
    },
    {
      az: 'middleware-i `app.Use` ilə yazırsan. `context` bu sorğunun özüdür: `context.Request` gələn, `context.Response` gedən tərəfdir. `await next(context)` “sıradakına keç və o bitənə qədər gözlə” deməkdir.',
      en: 'you write a middleware with `app.Use`. the `context` is everything about this request: `context.Request` is what came in, `context.Response` is what goes out. `await next(context)` means “on to the next one, and wait until it has finished”.',
    },
    {
      az: 'ona görə bir middleware iki dəfə söz deyə bilir: `next`-dən əvvəlki sətirlər sorğu gedəndə, sonrakılar cavab qayıdanda işləyir. bir neçəsi varsa, birinci girən axırıncı çıxır.',
      en: 'that is why one middleware can speak twice: the lines before `next` run when the request goes in, the lines after it when the response comes back. when there are several, the first one in is the last one out.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran qapıda durur, bir qonaq çay istəyir. terminalda nə yazılacaq?', en: 'kamran stands at the door, and a guest wants tea. what will the terminal say?' },
  choices: [
    {
      label: { az: 'tək kamran', en: 'kamran alone' },
      mood: 'smug',
      says: { az: 'girəni də yazdım, çıxanı da. heç kim qaçmaz!', en: 'noted going in, noted coming out. no escape!' },
      example: website(program(says('kamran') + '\n\n' + loudTea), ['GET /tea'], 'GET /tea\nkamran in\ntea is made\nkamran out\n-> 200 hot tea', { ...steps, ...shown(says('kamran')) }),
      meaning: {
        az: 'birinci sətir qonağın sorğusu, axırıncı onun aldığı cavabdır. aradakıları server yazıb: çay iki kamran sətrinin arasında hazırlandı. endpoint “bütün fayl”-dadır.',
        en: 'the first line is the request of the guest, and the last one is the answer that arrived. the server wrote the ones in between: the tea was made between the two lines of kamran. the endpoint is in “the whole file”.',
      },
      Picture: InAndOut,
    },
    {
      label: { az: 'kamran, sonra samo', en: 'kamran, then samo' },
      mood: 'calm',
      says: { az: 'birinci mən gördüm, axırıncı da mən buraxdım.', en: 'i saw them first, and i let them go last.' },
      example: website(program(says('kamran') + '\n' + says('samo') + '\n\n' + loudTea), ['GET /tea'], 'GET /tea\nkamran in\nsamo in\ntea is made\nsamo out\nkamran out\n-> 200 hot tea', { ...steps, ...shown(says('kamran') + '\n' + says('samo')) }),
      meaning: {
        az: 'gedişdə kodda yazılan sıradır, qayıdışda onun tərsi. kamranın `next`-i samonu, samonun `next`-i endpoint-i çağırdı.',
        en: 'on the way in it is the order of the code, on the way out the other way round. the `next` of kamran called samo, and the `next` of samo called the endpoint.',
      },
      Picture: TwoLayers,
    },
    {
      label: { az: '`next`-dən sonra status', en: 'the status, after `next`' },
      mood: 'happy',
      says: { az: 'nə alıblar? hə, 404. bilirdim ki, tort yoxdur!', en: 'what did they get? aha, 404. no cake, i knew it!' },
      example: website(program(askStatus + '\n\n' + tea), ['GET /tea', 'GET /cake'], 'GET /tea\nstatus 200\n-> 200 hot tea\nGET /cake\nstatus 404\n-> 404 ', { ...steps, ...shown(askStatus) }),
      meaning: {
        az: 'status kodu `next`-dən sonra oxunur, çünki əvvəl cavab hələ yoxdur. `/cake` ünvanı yazılmayıb, amma sorğu yenə pipeline-dan keçdi.',
        en: 'the status code is read after `next`, because before that there is no answer yet. the address `/cake` does not exist, but the request still went through the pipeline.',
      },
      Picture: SeesTheStatus,
    },
  ],
}

// ---- part 2 ----

const closed = 'app.Run(async context =>\n    await context.Response.WriteAsync("we are closed"));'
const withAndWithout = ['GET /tea', 'GET /tea?ticket=7']

const nextOrNot: Part = {
  title: { az: '`next` yoxdursa, yol burada bitir', en: 'without `next`, the way ends here' },
  paragraphs: [
    {
      az: 'middleware `next`-i çağırmaya da bilər. onda cavabı özü yazır, sorğu isə geri qayıdır: sıradakıların və endpoint-in bundan xəbəri olmur. buna short-circuit deyilir: yol yarıda kəsilir.',
      en: 'a middleware does not have to call `next`. then it writes the response itself, and the request turns back: the ones behind it and the endpoint never hear of it. this is called a short circuit.',
    },
    {
      az: 'nəzarətçi belə işləyir. misalda bilet ünvandakı `?ticket=7` query parametridir. `Query.ContainsKey("ticket")` onun olub-olmadığını yoxlayır. yoxdursa, `StatusCode = 403` qoyuruq (403 “icazə yoxdur” deməkdir), `WriteAsync` body-ni yazır, `return` isə method-dan çıxır.',
      en: 'this is how a guard works. in the example the ticket is the query parameter `?ticket=7` in the address. `Query.ContainsKey("ticket")` checks whether it is there. if not, we set `StatusCode = 403` (403 means “not allowed”), `WriteAsync` writes the body, and `return` leaves the method.',
    },
    {
      az: 'içinə funksiya yazılan `app.Run(…)` həmişə yolun sonudur: onun `next`-i yoxdur, hər sorğuya özü cavab verir. boş mötərizəli `app.Run()` isə tanıdığın sətirdir, serveri açır. adları eynidir, işləri başqa.',
      en: '`app.Run(…)` with a function inside is always the end of the road: it has no `next` and answers every request itself. `app.Run()` with empty brackets is the line you know, it opens the server. they have the same name and different jobs.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'iki sorğu gəlir: biletsiz və biletli. samonun qabağında kim dursun?', en: 'two requests come, one without a ticket and one with. who should stand in front of samo?' },
  choices: [
    {
      label: { az: 'sayğac', en: 'a counter' },
      mood: 'calm',
      says: { az: 'saydılar, buraxdılar. mən dəmləyirəm.', en: 'they get counted and pass. i brew.' },
      example: website(program(counter + '\n\n' + tea), withAndWithout, 'GET /tea\nseen: /tea\n-> 200 hot tea\nGET /tea?ticket=7\nseen: /tea\n-> 200 hot tea', { ...steps, ...shown(counter) }),
      meaning: {
        az: 'bu middleware yalnız baxır və hamını ötürür, `next` həmişə çağırılır. `context.Request.Path` ünvanın `?`-dən əvvəlki hissəsidir.',
        en: 'this middleware only looks and lets everybody through, `next` is always called. `context.Request.Path` is the part of the address before the `?`.',
      },
      Picture: JustPassing,
    },
    {
      label: { az: 'nəzarətçi', en: 'a guard' },
      mood: 'loving',
      says: { az: 'biletsizə çay dəmləmədim. yorulmadım da.', en: 'no tea for no ticket. and no work for me.' },
      example: website(program(guard + '\n\n' + tea), withAndWithout, 'GET /tea -> 403 no ticket\nGET /tea?ticket=7 -> 200 hot tea', shown(guard)),
      meaning: {
        az: 'biletsiz sorğu endpoint-ə heç çatmadı. bir yoxlama bütün ünvanları qoruyur, onu hər handler-də təkrar yazmırsan.',
        en: 'the request without a ticket never reached the endpoint. one check protects all the addresses, and you don’t repeat it in every handler.',
      },
      Picture: TurnsBack,
    },
    {
      label: same('`app.Run(async context => …)`'),
      mood: 'asleep',
      says: { az: 'bağlıyıq. bu gecə hamı bir cavab alır.', en: 'closed. tonight everybody gets one answer.' },
      example: website(program(closed + '\n\n' + tea), ['GET /tea', 'GET /cake'], 'GET /tea -> 200 we are closed\nGET /cake -> 200 we are closed', shown(closed + '\n\n' + tea)),
      meaning: {
        az: '`/tea` yazılıb, amma ona növbə çatmır. belə bir sətir təmir vaxtı işə yarayır, təsadüfən qalanda isə bütün saytı bağlayır.',
        en: '`/tea` is written down, but nobody gets that far. a line like this is useful during repairs, but one that was left by accident closes the whole site.',
      },
      Picture: WeAreClosed,
    },
  ],
}

// ---- part 3 ----

const menuFile = 'Directory.CreateDirectory("wwwroot");\nFile.WriteAllText("wwwroot/menu.txt", "tea, cocoa");\n'
const filesFirst = 'app.UseStaticFiles();\n' + guard

const order: Part = {
  title: { az: 'kim birinci dursun?', en: 'who stands first?' },
  paragraphs: [
    {
      az: 'middleware-lər `Program.cs`-də yazıldığı sıra ilə işləyir. sətirlərin yerini dəyişsən, proqram da dəyişir, amma compiler heç nə demir.',
      en: 'middleware run in the order in which `Program.cs` adds them. swap two lines and the app behaves differently, but the compiler says nothing.',
    },
    {
      az: '`MapGet` sətirləri bu sıraya düşmür. endpoint-lər pipeline-ın sonundadır, `Use` sətri onlardan sonra yazılsa belə. oxuyan çaşmasın deyə əvvəl `Use`, sonra `Map` yazılır.',
      en: 'the `MapGet` lines are not part of this order. the endpoints are at the end of the pipeline, even when a `Use` line is written after them. people write `Use` first and `Map` after it, so that nobody gets confused.',
    },
    {
      az: '`app.UseStaticFiles()` hazır middleware-dir: `wwwroot` qovluğundakı faylları (şəkil, CSS) göndərir. faylı tapsa, cavabı özü verir və sorğu irəli getmir. deməli, ondan sonra duran nəzarətçi həmin faylları qorumur.',
      en: '`app.UseStaticFiles()` is a ready-made middleware: it sends the files from the folder `wwwroot` (pictures, CSS). when it finds the file, it answers itself and the request goes no further. so a guard that stands behind it does not protect those files.',
    },
    {
      az: 'Microsoft-un sənədində adi sıra belədir: xətaları tutan, HTTPS-ə yönəldən, fayllar, sonra authentication (sən kimsən?), sonra authorization (sənə olarmı?), axırda endpoint-lər. əvvəl kim olduğunu bilmək lazımdır ki, icazəsinə baxasan.',
      en: 'the usual order in Microsoft’s documentation is: the one that catches errors, the one that sends people to HTTPS, files, then authentication (who are you?), then authorization (are you allowed to?), and the endpoints at the end. you have to know who somebody is before you can check what they may do.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud qapıdakıları düzür. hansı sıra ilə?', en: 'noxud lines them up at the door. in which order?' },
  choices: [
    {
      label: { az: 'sayğac, sonra nəzarətçi', en: 'counter, then guard' },
      mood: 'smug',
      says: { az: 'iki qonaq! içəri girən birdir, amma iki!', en: 'two guests! only one got in, but still two!' },
      example: website(program(counter + '\n' + guard + '\n\n' + tea), withAndWithout, 'GET /tea\nseen: /tea\n-> 403 no ticket\nGET /tea?ticket=7\nseen: /tea\n-> 200 hot tea', { ...steps, ...shown(counter + '\n' + guard) }),
      meaning: {
        az: 'sayğac birinci durur, ona görə qaytarılan sorğunu da görür. bütün sorğuları qeyd etmək istəyirsənsə, bu sıra düzdür.',
        en: 'the counter stands first, so it also sees the request that is turned away. this is the right order when you want to note every request.',
      },
      Picture: CounterFirst,
    },
    {
      label: { az: 'nəzarətçi, sonra sayğac', en: 'guard, then counter' },
      mood: 'shocked',
      says: { az: 'bir?! o biri qonağım hanı?!', en: 'one?! where is my other guest?!' },
      example: website(program(guard + '\n' + counter + '\n\n' + tea), withAndWithout, 'GET /tea\n-> 403 no ticket\nGET /tea?ticket=7\nseen: /tea\n-> 200 hot tea', { ...steps, ...shown(guard + '\n' + counter) }),
      meaning: {
        az: 'eyni iki middleware, yerləri dəyişib. biletsiz sorğu nəzarətçidən qayıtdı, sayğacın ondan xəbəri olmadı.',
        en: 'the same two middleware in the other order. the request without a ticket turned back at the guard, and the counter never heard of it.',
      },
      Picture: GuardFirst,
    },
    {
      label: { az: 'fayllar, sonra nəzarətçi', en: 'files, then guard' },
      mood: 'crying',
      says: { az: 'menyumu biletsiz apardılar! nəzarətçi arxada idi!', en: 'they took my menu, no ticket! the guard was behind!' },
      example: website(program(filesFirst + '\n\n' + tea), ['GET /menu.txt', 'GET /tea'], 'GET /menu.txt -> 200 tea, cocoa\nGET /tea -> 403 no ticket', { files: menuFile, ...shown(filesFirst) }),
      meaning: {
        az: 'fayl nəzarətçidən əvvəl verildi. loqo və CSS üçün bu yaxşıdır, gizli sənəd üçün yox: beləsini `wwwroot`-a qoyma. (misal öz qovluğunda `wwwroot/menu.txt` yaradır.)',
        en: 'the file was handed out before the guard. that is fine for a logo or CSS, but not for a secret document: don’t put one into `wwwroot`. (the example makes `wwwroot/menu.txt` in its own folder.)',
      },
      Picture: FileSlipsOut,
    },
  ],
}

// ---- part 4 ----

const oops = 'app.UseExceptionHandler("/oops");\n\napp.MapGet("/oops", () => "sorry, the kitchen slipped");\napp.MapGet("/tea", () =>\n    int.Parse("two") + " glasses");'

const readyMade: Part = {
  title: { az: 'hazır middleware-lər: `Use…`', en: 'ready-made middleware: `Use…`' },
  paragraphs: [
    {
      az: 'adətən middleware-i özün yazmırsan, hazırını qoşursan. adları `Use` ilə başlayır. `UseExceptionHandler("/oops")` arxasındakı exception-u tutur və cavabı `/oops` ünvanından alır. ona görə birinci durmalıdır: özündən əvvəldəkinin xətasını tuta bilməz.',
      en: 'most of the time you don’t write a middleware, you add a ready-made one. their names start with `Use`. `UseExceptionHandler("/oops")` catches an exception from behind it and takes the answer from the address `/oops`. that is why it should stand first: it can’t catch the error of somebody in front of it.',
    },
    {
      az: '`UseHttpsRedirection()` adi `http` ilə gələnə 307 kodu və `https` ünvanı göndərir, brauzer oraya özü keçir. bunun üçün server HTTPS portunu bilməlidir. `UseStatusCodePages()` isə 404 kimi boş cavablara qısa mətn yazır.',
      en: '`UseHttpsRedirection()` answers a request over `http` with the code 307 and the `https` address, and the browser goes there by itself. for that the server has to know the HTTPS port. `UseStatusCodePages()` puts a short text into empty answers like a 404.',
    },
    {
      az: 'bəzilərini `WebApplication` özü qoyur: `Development`-də xətanın mətnini göstərən səhifə ən əvvəldədir, sonra ünvana uyğun endpoint-i seçən routing gəlir, axırda isə seçilmiş endpoint işləyir.',
      en: '`WebApplication` adds some of them by itself: in `Development` the page with the text of an error comes first, then routing, which picks the endpoint for the address, and at the very end the chosen endpoint runs.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə hazır köməkçi seçir. hansını?', en: 'lalə picks a ready-made helper. which one?' },
  choices: [
    {
      label: same('`UseExceptionHandler`'),
      mood: 'happy',
      says: { az: 'mətbəxdə nəsə yandı? üzr istədik, davam edirik!', en: 'something burned? we said sorry and carried on!' },
      example: website(program(oops), ['GET /tea'], 'GET /tea -> 500 sorry, the kitchen slipped', shown(oops)),
      meaning: {
        az: 'qonaq boş 500 yox, səliqəli cavab aldı, kod isə yenə 500-dür. daha yaxşı üsullar “xətaların idarəsi” dərsindədir.',
        en: 'the guest got a tidy answer and not an empty 500, and the code is still 500. better ways are in the lesson “error handling”.',
      },
      Picture: CatchesTheFall,
    },
    {
      label: same('`UseHttpsRedirection`'),
      mood: 'calm',
      says: { az: 'bu qapı yox, o biri. orada söhbət gizli qalır.', en: 'not this door, the other one. it keeps secrets.' },
      example: website(program('app.UseHttpsRedirection();\n\n' + tea), ['GET /tea'], 'GET /tea -> 307 Location: https://localhost:4079/tea', { files: 'Environment.SetEnvironmentVariable(\n    "ASPNETCORE_HTTPS_PORT", "4079");\n' }),
      meaning: {
        az: 'çay verilmədi, yeni ünvan verildi. `Location` cavabın header-idir. 4079 bu misalın HTTPS portudur, onu “bütün fayl”-da demişik.',
        en: 'the guest got a new address and no tea. `Location` is a header of the response. 4079 is the HTTPS port of this example, we set it in “the whole file”.',
      },
      Picture: OtherDoor,
    },
    {
      label: same('`UseStatusCodePages`'),
      mood: 'smug',
      says: { az: 'boş-boş baxmaqdansa, bir söz deyək.', en: 'better a few words than a blank stare.' },
      example: website(program('app.UseStatusCodePages();\n\n' + tea), ['GET /cake'], 'GET /cake -> 404 Status Code: 404; Not Found'),
      meaning: {
        az: 'bu middleware qayıdışda işləyir: baxır ki, kod xətadır, body boşdur, və ora mətn yazır.',
        en: 'this middleware works on the way out: it sees an error code and an empty body, and writes a text into it.',
      },
      Picture: WordsForTheCode,
    },
  ],
}

// ---- part 5 ----

const bell = 'class Bell\n{\n    private readonly RequestDelegate next;\n    public Bell(RequestDelegate next)\n    {\n        this.next = next;\n        Console.WriteLine("bell is hung");\n    }\n\n    public async Task InvokeAsync(HttpContext context)\n    {\n        Console.WriteLine("ding");\n        await next(context);\n    }\n}'
const bill = '\n\nclass Bill\n{\n    public int Glasses { get; set; }\n}\n\n'
const billInConstructor = 'class Counter\n{\n    private readonly RequestDelegate next;\n    private readonly Bill bill;\n    public Counter(RequestDelegate next, Bill bill)\n    {\n        this.next = next;\n        this.bill = bill;\n    }\n\n    public async Task InvokeAsync(HttpContext context)\n    {\n        bill.Glasses++;\n        Console.WriteLine("glasses: " + bill.Glasses);\n        await next(context);\n    }\n}'
const billInInvoke = 'class Counter\n{\n    private readonly RequestDelegate next;\n    public Counter(RequestDelegate next) { this.next = next; }\n\n    public async Task InvokeAsync(\n        HttpContext context, Bill bill)\n    {\n        bill.Glasses++;\n        Console.WriteLine("glasses: " + bill.Glasses);\n        await next(context);\n    }\n}'
const useCounter = program('app.UseMiddleware<Counter>();\n\n' + tea, 'builder.Services.AddScoped<Bill>();\n') + bill
const twoTeas = ['GET /tea', 'GET /tea']

const ownClass: Part = {
  title: { az: 'öz class-ında middleware', en: 'a middleware in its own class' },
  paragraphs: [
    {
      az: 'middleware böyüyəndə onu class-a köçürürlər və `app.UseMiddleware<Bell>()` ilə qoşurlar. constructor `RequestDelegate next` alır: sıradakını çağıran funksiya. hər sorğuda isə `InvokeAsync(HttpContext context)` işləyir. framework method-u məhz bu ada görə tapır.',
      en: 'when a middleware grows, it moves into a class, and you add it with `app.UseMiddleware<Bell>()`. the constructor takes a `RequestDelegate next`, the function that calls the next one. and `InvokeAsync(HttpContext context)` runs in every request. the framework finds the method by this name.',
    },
    {
      az: 'belə middleware bir dəfə, server açılanda yaranır və hamıya xidmət edir. constructor-a verdiyin scoped obyekt onun içində qalardı: “service container” dərsindəki captive dependency. `Development`-də server belə kodla açılmır.',
      en: 'a middleware like this is made once, when the server starts, and it serves everybody. a scoped object in its constructor would stay inside it: the captive dependency from the lesson about the service container. in `Development` the server does not open with such code.',
    },
    {
      az: 'scoped service-i `InvokeAsync`-in parametri kimi istə: `Bill bill` elə `HttpContext context`-dən sonra yazılır. onda hər sorğu öz obyektini alır. (`Bill` o dərsdəki hesabdır, stəkanları sayır.)',
      en: 'ask for a scoped service as a parameter of `InvokeAsync`: `Bill bill` goes right after `HttpContext context`. then every request gets its own object. (`Bill` is the bill from that lesson, it counts glasses.)',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz qapıya öz köməkçisini qoyur. necə yazsın?', en: 'nərgiz wants a helper at the door. how to write it?' },
  choices: [
    {
      label: { az: 'zəng class-ı', en: 'a class for the bell' },
      mood: 'smug',
      says: { az: 'bir dəfə asdım, hər gələndə çalır.', en: 'i hung it once, and it rings for everybody.' },
      example: website(program('app.UseMiddleware<Bell>();\n\n' + tea) + '\n\n' + bell, twoTeas, 'bell is hung\nGET /tea\nding\n-> 200 hot tea\nGET /tea\nding\n-> 200 hot tea', { ...steps, ...shown(bell) }),
      meaning: {
        az: '`bell is hung` bir dəfə, hələ sorğu gəlməmiş çıxdı: constructor. `ding` isə hər sorğuda.',
        en: '`bell is hung` came once, before any request: that is the constructor. `ding` came with every request.',
      },
      Picture: BellClass,
    },
    {
      label: { az: 'hesab constructor-da', en: 'the bill in the constructor' },
      mood: 'furious',
      says: { az: 'ikinci qonağa iki stəkan? kamran, yenə sən?!', en: 'two glasses for the second guest? kamran, again?!' },
      example: website(useCounter + billInConstructor, twoTeas, 'GET /tea\nglasses: 1\n-> 200 hot tea\nGET /tea\nglasses: 2\n-> 200 hot tea', { ...steps, ...shown(billInConstructor) }),
      meaning: {
        az: '`Bill` scoped yazılıb, amma middleware birinci aldığını buraxmır. bu misal `Production`-dadır, ona görə səssiz işləyir.',
        en: '`Bill` is registered as scoped, but the middleware never lets go of the first one. this example runs in `Production`, so nobody complains.',
      },
      Picture: BillInConstructor,
    },
    {
      label: { az: 'hesab `InvokeAsync`-də', en: 'the bill in `InvokeAsync`' },
      mood: 'happy',
      says: { az: 'hərəyə öz hesabı. mən demişdim.', en: 'a bill for each of them. as i said.' },
      example: website(useCounter + billInInvoke, twoTeas, 'GET /tea\nglasses: 1\n-> 200 hot tea\nGET /tea\nglasses: 1\n-> 200 hot tea', { ...steps, development: true, ...shown(billInInvoke) }),
      meaning: {
        az: 'framework parametri hər sorğunun öz scope-undan verir. bu misal `Development`-də də xətasız açıldı.',
        en: 'the framework takes the parameter from the scope of each request. this example also opened in `Development` without an error.',
      },
      Picture: BillPerRequest,
    },
  ],
}

// ---- questions ----

const quizNight = program(says('cat') + '\n' + says('dog') + '\n\napp.MapGet("/", () => "home");')

const quiz: Question[] = [
  {
    kind: 'choice', id: 'cat-and-dog', idea: 'in-and-out',
    question: { az: '`GET /` gəldi. server terminala hansı sıra ilə yazır?', en: 'a `GET /` comes in. in which order does the server write?' },
    example: website(quizNight, ['GET /'], 'GET /\ncat in\ndog in\ndog out\ncat out\n-> 200 home', { ...steps, ...shown(says('cat') + '\n' + says('dog')) }),
    options: [
      same('`cat in`, `dog in`, `dog out`, `cat out`'),
      same('`cat in`, `cat out`, `dog in`, `dog out`'),
      same('`cat in`, `dog in`, `cat out`, `dog out`'),
      same('`dog in`, `cat in`, `cat out`, `dog out`'),
    ],
    explanation: {
      az: '`cat`-in `next`-i `dog`-u çağırır və onu gözləyir. birinci girən axırıncı çıxır.',
      en: 'the `next` of `cat` calls `dog` and waits for it. the first one in is the last one out.',
    },
  },
  {
    kind: 'choice', id: 'no-next', idea: 'next',
    question: { az: 'middleware cavabı yazdı, `next`-i isə çağırmadı. endpoint nə edir?', en: 'a middleware wrote the response and did not call `next`. what does the endpoint do?' },
    options: [
      { az: 'heç nə, sorğu ona çatmır', en: 'nothing, the request never gets there' },
      { az: 'yenə işləyir, amma cavabı atılır', en: 'it runs anyway, but its answer is thrown away' },
      { az: 'middleware-dən əvvəl işləyib bitib', en: 'it has already run, before the middleware' },
      { az: '404 qaytarır', en: 'it returns a 404' },
    ],
    explanation: {
      az: 'buna short-circuit deyilir: sorğu middleware-dən geri qayıdır.',
      en: 'this is a short circuit: the request turns back at the middleware.',
    },
  },
  {
    kind: 'choice', id: 'log-everything', idea: 'order',
    question: { az: 'biletsizləri də qeyd etmək istəyirsən, amma qeydlərdə yalnız biletlilər var. nə etməli?', en: 'you want to note the guests without a ticket too, but your notes only have the ones with a ticket. what helps?' },
    options: [
      { az: 'qeyd edəni nəzarətçidən əvvəl yazmaq', en: 'adding the one that takes notes before the guard' },
      { az: 'qeyd edəni nəzarətçidən sonra yazmaq', en: 'adding the one that takes notes after the guard' },
      { az: 'nəzarətçini `MapGet`-dən sonra yazmaq', en: 'writing the guard after the `MapGet` lines' },
      { az: 'nəzarətçinin kodunu 404-ə dəyişmək', en: 'changing the code of the guard to 404' },
    ],
    explanation: {
      az: 'nəzarətçi biletsizi geri qaytarır, arxasında duran onu görmür. `MapGet`-in yeri isə heç nəyi dəyişmir.',
      en: 'the guard turns them back, and whoever stands behind it does not see them. the place of `MapGet` changes nothing.',
    },
  },
  {
    kind: 'choice', id: 'secret-file', idea: 'order',
    question: { az: '`wwwroot/salaries.txt` faylını hər kəs aça bilir. nəzarətçi işləyir, `/tea` biletsiz açılmır. səbəb nədir?', en: 'anybody can open the file `wwwroot/salaries.txt`. the guard works, and `/tea` does not open without a ticket. why?' },
    example: { language: 'csharp', code: 'app.UseStaticFiles();\napp.UseMiddleware<Guard>();' },
    options: [
      { az: 'fayl nəzarətçiyə çatmamış verilir', en: 'the file is handed out before the guard' },
      { az: 'nəzarətçi `.txt` fayllarını tanımır', en: 'the guard does not know `.txt` files' },
      { az: '`wwwroot` yalnız `Development`-də var', en: '`wwwroot` only exists in `Development`' },
      { az: 'fayllar üçün `MapGet` yazılmayıb', en: 'there is no `MapGet` for the files' },
    ],
    explanation: {
      az: '`UseStaticFiles` faylı tapıb cavabı özü verir. belə fayl `wwwroot`-da ümumiyyətlə olmamalıdır.',
      en: '`UseStaticFiles` finds the file and answers by itself. a file like this should not be in `wwwroot` at all.',
    },
  },
  {
    kind: 'choice', id: 'two-runs', idea: 'next',
    question: { az: '`GET /cats` nə cavab alır?', en: 'what does `GET /cats` get?' },
    example: website(program('app.Run(async context =>\n    await context.Response.WriteAsync("moved"));\n\napp.MapGet("/cats", () => "meow");'), ['GET /cats'], 'GET /cats -> 200 moved'),
    options: [same('`moved`'), same('`meow`'), same('`movedmeow`'), { az: '404, boş body', en: '404 with an empty body' }],
    explanation: {
      az: 'içində funksiya olan `app.Run(…)` hər sorğuya özü cavab verir, `next`-i yoxdur. axırıncı `app.Run()` isə serveri açır.',
      en: '`app.Run(…)` with a function inside answers every request itself and has no `next`. the last line, `app.Run()`, opens the server.',
    },
  },
  {
    kind: 'choice', id: 'who-then-may', idea: 'order',
    question: { az: 'niyə əvvəl `UseAuthentication()`, sonra `UseAuthorization()` yazılır?', en: 'why does `UseAuthentication()` stand before `UseAuthorization()`?' },
    options: [
      { az: 'icazəyə baxmaq üçün əvvəl kim olduğunu bilmək lazımdır', en: 'to check what somebody may do, you first have to know who it is' },
      { az: 'adlar əlifba sırası ilə yazılmalıdır, yoxsa compiler xəta verir', en: 'the names must be in alphabetical order, or the compiler complains' },
      { az: 'authentication faylları göndərir, authorization isə səhifələri', en: 'authentication sends the files, authorization sends the pages' },
      { az: 'ikinci yazılan middleware heç vaxt işləmir', en: 'a middleware that is written second never runs' },
    ],
    explanation: {
      az: 'authentication “sən kimsən?”, authorization “sənə olarmı?” sualıdır. sıra səhv olanda compiler susur.',
      en: 'authentication asks “who are you?”, authorization asks “are you allowed to?”. when the order is wrong, the compiler says nothing.',
    },
  },
  {
    kind: 'choice', id: 'error-in-front', idea: 'ready-made',
    question: { az: 'exception `Greeter` middleware-indən çıxır. `/oops` cavabı gələcəkmi?', en: 'the exception comes from the middleware `Greeter`. will the answer from `/oops` arrive?' },
    example: website(
      program('app.UseMiddleware<Greeter>();\napp.UseExceptionHandler("/oops");\n\napp.MapGet("/oops", () => "sorry");\napp.MapGet("/", () => "home");')
        + '\n\nclass Greeter\n{\n    public Greeter(RequestDelegate next) { }\n    public Task InvokeAsync(HttpContext context)\n    {\n        throw new Exception("no voice today");\n    }\n}',
      ['GET /'], 'GET / -> 500 ',
    ),
    options: [
      { az: 'yox, boş 500 gələcək', en: 'no, there will be an empty 500' },
      { az: 'hə, `sorry` gələcək', en: 'yes, `sorry` will come' },
      { az: 'yox, `home` gələcək', en: 'no, `home` will come' },
      { az: 'yox, server bağlanacaq', en: 'no, the server will close' },
    ],
    explanation: {
      az: '`UseExceptionHandler` yalnız özündən sonrakıların exception-unu tutur. onu birinci yazmaq lazımdır.',
      en: '`UseExceptionHandler` only catches exceptions of the ones behind it. it has to come first.',
    },
  },
  {
    kind: 'choice', id: 'scoped-in-class', idea: 'own-class',
    question: { az: 'middleware class-ına scoped `Orders` lazımdır. onu harada istəyirsən?', en: 'your middleware class needs the scoped service `Orders`. where do you ask for it?' },
    options: [
      { az: '`InvokeAsync`-in parametrində', en: 'in the parameters of `InvokeAsync`' },
      { az: 'constructor-un parametrində', en: 'in the parameters of the constructor' },
      { az: '`InvokeAsync`-in içində, `new Orders()` ilə', en: 'inside `InvokeAsync`, with `new Orders()`' },
      { az: '`UseMiddleware<Orders>()` sətrində', en: 'in the line `UseMiddleware<Orders>()`' },
    ],
    explanation: {
      az: 'class bir dəfə yaranır, `InvokeAsync` isə hər sorğuda işləyir və parametrləri o sorğunun scope-undan alır.',
      en: 'the class is made once, but `InvokeAsync` runs in every request and gets its parameters from the scope of that request.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-middleware', idea: 'in-and-out',
    question: { az: 'middleware nədir?', en: 'what is a middleware?' },
    options: [
      { az: 'hər sorğunun yolunda duran addım', en: 'a step on the way of every request' },
      { az: 'server ilə database arasındakı kabel', en: 'the cable between a server and a database' },
      { az: 'bir ünvana cavab verən handler', en: 'the handler that answers at one address' },
    ],
    explanation: { az: 'handler bir ünvanındır, middleware isə hansı ünvan olursa-olsun, sorğunu görür.', en: 'a handler belongs to one address, but a middleware sees the request whatever the address is.' },
  },
  {
    kind: 'choice', id: 'k-next', idea: 'next',
    question: { az: '`await next(context)` nə edir?', en: 'what does `await next(context)` do?' },
    options: [
      { az: 'sıradakını çağırır və o bitənə qədər gözləyir', en: 'it calls the next one and waits until it has finished' },
      { az: 'cavabı gözləmədən dərhal qonağa göndərir', en: 'it sends the response to the guest at once' },
      { az: 'növbəti qonağın sorğusuna keçir', en: 'it goes on to the request of the next guest' },
    ],
    explanation: { az: 'ondan sonrakı sətirlər cavab qayıdanda işləyir.', en: 'the lines after it run when the response comes back.' },
  },
  {
    kind: 'choice', id: 'k-forbidden', idea: 'next',
    question: { az: 'sorğunu geri qaytaran middleware-də nə olmamalıdır?', en: 'a middleware turns a request away. what must not happen then?' },
    options: [
      { az: '`next`-in çağırılması', en: 'a call of `next`' },
      { az: 'status kodunun yazılması', en: 'setting a status code' },
      { az: 'body-yə mətn yazılması', en: 'writing a text into the body' },
    ],
    explanation: { az: '`next` çağırılsa, endpoint yenə işləyər.', en: 'if `next` is called, the endpoint runs anyway.' },
  },
  {
    kind: 'choice', id: 'k-class-once', idea: 'own-class',
    question: { az: '`UseMiddleware<Bell>()` ilə qoşulan `Bell` class-ının constructor-u neçə dəfə işləyir?', en: 'you add the class `Bell` with `UseMiddleware<Bell>()`. how often does its constructor run?' },
    options: [
      { az: 'bir dəfə, server açılanda', en: 'once, when the server starts' },
      { az: 'hər sorğuda bir dəfə', en: 'once in every request' },
      { az: 'hər endpoint üçün bir dəfə', en: 'once for every endpoint' },
    ],
    explanation: { az: 'hər sorğuda işləyən `InvokeAsync`-dir.', en: '`InvokeAsync` is the one that runs in every request.' },
  },
]

// ---- mistakes ----

const forgotReturn = guard.replace('        await context.Response.WriteAsync("no ticket");\n        return;\n', '')
const slowTea = '\n\napp.MapGet("/tea", async () =>\n{\n    await Task.Delay(100);\n    return "hot tea";\n});'
const late = 'app.Use(async (context, next) =>\n{\n    await next(context);\n    context.Response.Headers["X-House"] = "404";\n});'
const early = 'app.Use(async (context, next) =>\n{\n    context.Response.Headers["X-House"] = "404";\n    await next(context);\n});'

export const lesson: Lesson = {
  mainIdea: {
    az: 'hər sorğu middleware-lərdən keçib endpoint-ə çatır, cavab da eyni yolla qayıdır. sıranı sən yazırsan.',
    en: 'every request passes the middleware on its way to the endpoint, and the response comes back the same way. you write the order.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'samo', right: 'kamran' },
    Props: TicketProps,
    shots: [
      { seconds: 2, speaker: 'noxud', text: { az: 'içdim, sağ olun! mən getdim!', en: 'lovely tea, thanks! bye!' }, moods: { noxud: 'happy', samo: 'calm', kamran: 'sleepy' } },
      { seconds: 2, speaker: 'samo', text: { az: 'kamran, sən bilet yoxlamalı idin.', en: 'kamran, you were going to check the tickets.' }, moods: { samo: 'calm', kamran: 'shocked', noxud: 'smug' } },
      { seconds: 2, speaker: 'kamran', text: { az: 'yoxlayıram! dayan! bilet!', en: 'i am checking! stop! ticket!' }, moods: { kamran: 'furious', noxud: 'smug', samo: 'calm' } },
      { seconds: 2, speaker: 'samo', text: { az: 'çay içilib. sən məndən sonra durmusan.', en: 'the tea is gone. you stand behind me.' }, moods: { samo: 'smug', kamran: 'shocked', noxud: 'happy' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'cinayətkar həmişə sıranı bilir…', en: 'criminals always know the order…' }, moods: { kamran: 'crying', samo: 'sleepy', noxud: 'loving' } },
    ],
  },
  parts: [inAndOut, nextOrNot, order, readyMade, ownClass],
  mistakes: [
    {
      title: { az: '403 yazıb yenə `next`-i çağırmaq', en: 'writing 403 and calling `next` anyway' },
      wrong: website(program(forgotReturn + '\n\n' + loudTea), ['GET /tea'], 'GET /tea\ntea is made\n-> 403 hot tea', { ...steps, ...shown(forgotReturn) }),
      right: website(program(guard + '\n\n' + loudTea), ['GET /tea'], 'GET /tea\n-> 403 no ticket', { ...steps, ...shown(guard) }),
      why: {
        az: 'kod 403-dür, çay isə yenə hazırlanıb və göndərilib. status kodu yazmaq yolu kəsmir: `return` lazımdır.',
        en: 'the code says 403, but the tea was made and sent anyway. setting a status code does not end the road: you need the `return`.',
      },
    },
    {
      title: { az: '`next`-in qabağında `await`-i unutmaq', en: 'forgetting the `await` before `next`' },
      wrong: website(program(says('kamran').replace('await next', 'next') + slowTea), ['GET /tea'], 'GET /tea\nkamran in\nkamran out\n-> 200 ', { ...steps, ...shown(says('kamran').replace('await next', 'next')) }),
      right: website(program(says('kamran') + slowTea), ['GET /tea'], 'GET /tea\nkamran in\nkamran out\n-> 200 hot tea', { ...steps, ...shown(says('kamran')) }),
      why: {
        az: 'middleware çayı gözləmədən bitdi, qonaq da boş 200 aldı. compiler `CS4014` xəbərdarlığı yazır: “this call is not awaited”. xəbərdarlıqları oxu.',
        en: 'the middleware finished without waiting for the tea, and the guest got an empty 200. the compiler warns you with `CS4014`: “this call is not awaited”. read your warnings.',
      },
    },
    {
      title: { az: 'cavab gedəndən sonra header yazmaq', en: 'writing a header after the response has left' },
      wrong: website(program(late + '\n\n' + tea), ['GET /tea'], 'Error while copying content to a stream.', shown(late)),
      right: website(program(early + '\n\n' + tea), ['GET /tea'], 'GET /tea -> 200 hot tea', shown(early)),
      why: {
        az: 'header-lər body-dən əvvəl göndərilir. `next` qayıdanda çay artıq yolda idi, server xəta verdi və cavab yarımçıq qaldı (xətanın mətnini qonağın proqramı yazıb). header və status kodunu `next`-dən əvvəl yaz.',
        en: 'headers are sent before the body. when `next` came back, the tea was already on its way, so the server threw an error and the response broke off (the text of the error comes from the program of the guest). write headers and the status code before `next`.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'middleware hər sorğunun yolundakı addımdır, hamısı birlikdə pipeline-dır', en: 'a middleware is a step on the way of every request, and together they are the pipeline' },
      { az: '`next`-dən əvvəl: gediş, `next`-dən sonra: qayıdış', en: 'before `next`: on the way in, after `next`: on the way out' },
      { az: '`next` çağırılmasa, sorğu geri qayıdır', en: 'without a call of `next`, the request turns back' },
      { az: 'sıra `Program.cs`-dəki sıradır, compiler onu yoxlamır', en: 'the order is the order in `Program.cs`, and the compiler does not check it' },
      { az: 'xətalar, HTTPS, fayllar, kimsən, olarmı, endpoint', en: 'errors, HTTPS, files, who are you, may you, endpoint' },
      { az: 'class-ın constructor-u bir dəfə, `InvokeAsync` hər sorğuda işləyir', en: 'the constructor of the class runs once, `InvokeAsync` in every request' },
    ],
  },
  game: {
    kind: 'order',
    task: { az: '`Program.cs`-i yığ. middleware-lər Microsoft-un sənədindəki adi sıra ilə dursun, endpoint isə onlardan sonra.', en: 'put `Program.cs` together. the middleware stand in the usual order from Microsoft’s documentation, and the endpoint comes after them.' },
    lines: [
      'var app = builder.Build();',
      'app.UseExceptionHandler("/oops");',
      'app.UseHttpsRedirection();',
      'app.UseStaticFiles();',
      'app.UseAuthentication();',
      'app.UseAuthorization();',
      'app.MapGet("/tea", () => "hot tea");',
      'app.Run();',
    ],
    explanation: {
      az: 'xətaları tutan hamıdan əvvəldir ki, hamının xətasını görsün. sonra HTTPS, fayllar, “sən kimsən?”, “sənə olarmı?”. endpoint yolun sonudur, `app.Run()` isə qapını açır. əsl proqramda authentication və authorization-ın service-lərini də `Build()`-dən əvvəl siyahıya yazmaq lazımdır, yoxsa server açılmır. onu Identity dərsində edəcəyik.',
      en: 'the one that catches errors comes first, so that it sees everybody’s errors. then HTTPS, files, “who are you?” and “are you allowed to?”. the endpoint is the end of the road, and `app.Run()` opens the door. in a real program the services of authentication and authorization also have to be on the list before `Build()`, or the server does not open. we do that in the lesson about Identity.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: ASP.NET Core middleware and its order', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/middleware/?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: write your own middleware', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/middleware/write?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: static files and wwwroot', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/static-files?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: HTTPS redirection', url: 'https://learn.microsoft.com/en-us/aspnet/core/security/enforcing-ssl?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: what WebApplication adds by itself', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis/webapplication?view=aspnetcore-10.0' },
  ],
}
