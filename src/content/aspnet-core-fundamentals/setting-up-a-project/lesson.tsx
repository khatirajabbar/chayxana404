import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  besideProject, changedWhileRunning, changedWhileWatching, inEmptyFolder, inProject, inRepository, startedTwice, watching, whileRunning,
  wrongDoor,
} from '../newProject'
import { program, serverOn } from '../teaHouseServer'
import {
  BothDoors, DoorNumberProps, FirstDoor, FolderIsMade, FourFiles, FreshTea, Listening, NobodySaidAnything, NoCellarHere, SecondTerminal,
  StaleTea, TellsAll, TellsNothing, WatchTalks, WebInside, WrongFolder,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })
const website = serverOn(4061)
const json = (code: string): Example => ({ language: 'json', code })
const text = (code: string): Example => ({ language: 'text', code })

// ---- part 1 ----

const folder: Part = {
  title: { az: 'bir əmr, hazır layihə', en: 'one command, and the project is there' },
  paragraphs: [
    {
      az: 'tək fayl sınaq üçün rahatdır, əsl web proqram isə layihədir: bir qovluq, içində kod, ayarlar və `.csproj` faylı. onu `dotnet new web -o TeaHouse` yaradır. `web` template-in, yəni hazır başlanğıcın adıdır, `-o`-dan sonra qovluğun adı gəlir. başqa template-lər də var: `webapi` API nümunəsi, `mvc` səhifələr üçün. hamısını `dotnet new list` göstərir.',
      en: 'a single file is handy for trying things out, but a real web app is a project: a folder with code, settings and a `.csproj` file. `dotnet new web -o TeaHouse` makes one. `web` is the name of the template, a start that is already written, and after `-o` comes the name of the folder. there are more templates: `webapi` is an example of an API, `mvc` is for pages. `dotnet new list` shows them all.',
    },
    {
      az: 'qovluqda kod `Program.cs`-dədir, proqramın ayarları `appsettings.json`-da (ona “konfiqurasiya və options” dərsində baxacağıq), öz kompüterində necə işə düşəcəyi isə `Properties/launchSettings.json`-da. `obj` və sonra yaranan `bin` qovluqlarını .NET özü doldurur, onlara əl vurma.',
      en: 'in the folder, the code is in `Program.cs`, the settings of the app are in `appsettings.json` (we look at it in the lesson “configuration and options”), and how it starts on your own computer is in `Properties/launchSettings.json`. the folders `obj` and later `bin` are filled by .NET itself, leave them alone.',
    },
    {
      az: '`TeaHouse.csproj` layihənin təsviridir. birinci sətirdəki `Microsoft.NET.Sdk.Web` “bu, web layihədir” deməkdir: ASP.NET Core onunla gəlir, ayrıca paket yükləmirsən. console layihəsində orada `Microsoft.NET.Sdk` yazılır.',
      en: '`TeaHouse.csproj` describes the project. `Microsoft.NET.Sdk.Web` in its first line means “this is a web project”: ASP.NET Core comes with it, and you don’t download a package. in a console project that line says `Microsoft.NET.Sdk`.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə təzə layihə açır. nəyə baxaq?', en: 'lalə starts a new project. what shall we look at?' },
  choices: [
    {
      label: same('`dotnet new web`'),
      mood: 'happy',
      says: { az: 'bir əmr, bir çayxana. boyası da qurumuşdur!', en: 'one command, one tea house. the paint is dry too!' },
      example: inEmptyFolder('dotnet new web -o TeaHouse', 'The template "ASP.NET Core Empty" was created successfully.'),
      meaning: {
        az: '`web` template-inin tam adı “ASP.NET Core Empty”-dir: içində ən az şey olan web layihə. (cavabın yalnız birinci sətrini göstəririk.)',
        en: 'the full name of the template `web` is “ASP.NET Core Empty”: a web project with as little in it as possible. (we only show the first line of the answer.)',
      },
      Picture: FolderIsMade,
    },
    {
      label: { az: 'qovluğun içi', en: 'inside the folder' },
      mood: 'calm',
      says: { az: 'dörd fayl, iki qovluq. mebel sonra gələcək.', en: 'four files, two folders. the furniture comes later.' },
      example: inProject('ls', 'appsettings.Development.json\nappsettings.json\nobj\nProgram.cs\nProperties\nTeaHouse.csproj'),
      meaning: {
        az: '`ls` qovluqdakıları göstərir (köhnə Windows terminalında `dir`). `Program.cs`-də tanıdığın sətirlər var: builder, `Build()`, bir `MapGet` və `app.Run()`. `appsettings` fayllarında ayarlar durur, adında `Development` olan yalnız öz kompüterin üçündür.',
        en: '`ls` shows what is in a folder (`dir` in the old Windows terminal). `Program.cs` has the lines you know: a builder, `Build()`, one `MapGet` and `app.Run()`. the `appsettings` files hold settings, and the one with `Development` in its name is only for your own computer.',
      },
      Picture: FourFiles,
    },
    {
      label: same('`TeaHouse.csproj`'),
      mood: 'smug',
      says: { az: 'çayxananın sənədi. “web” yazılıb, imza da var.', en: 'the papers of the house. it says “web”, all legal.' },
      example: inProject('cat TeaHouse.csproj', '<Project Sdk="Microsoft.NET.Sdk.Web">\n\n  <PropertyGroup>\n    <TargetFramework>net10.0</TargetFramework>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>enable</ImplicitUsings>\n  </PropertyGroup>\n\n</Project>'),
      meaning: {
        az: '`cat` faylı göstərir. `net10.0` .NET versiyasıdır, səndə daha yeni SDK varsa, nömrə də yeni olar. `ImplicitUsings` ən çox lazım olan `using` sətirlərini özü əlavə edir, `Nullable` isə mümkün `null`-lar haqqında xəbərdarlıqları açır.',
        en: '`cat` shows a file. `net10.0` is the .NET version, with a newer SDK the number is newer too. `ImplicitUsings` adds the `using` lines that are needed most, and `Nullable` turns on the warnings about a possible `null`.',
      },
      Picture: WebInside,
    },
  ],
}

// ---- part 2 ----

const listening = 'Now listening on: http://localhost:5082\nApplication started. Press Ctrl+C to shut down.\nHosting environment: Development\nContent root path: /home/lale/tea-house/TeaHouse'

const running: Part = {
  title: { az: '`dotnet run`: qapı açıldı', en: '`dotnet run`: the door is open' },
  paragraphs: [
    {
      az: '`cd TeaHouse` ilə layihənin qovluğuna keçirsən, `dotnet run` onu build edir və işə salır. əmr indiki qovluqda `.csproj` axtarır, ona görə başqa qovluqda yazsan, layihəni tapmır.',
      en: 'you go into the folder of the project with `cd TeaHouse`, and `dotnet run` builds and starts it. the command looks for a `.csproj` in the folder where you are, so in another folder it does not find the project.',
    },
    {
      az: 'ən vacib sətir `Now listening on: …`-dır: server bu ünvanı dinləyir. həmin ünvanı brauzerdə aç. bu terminal artıq serverindir, başqa əmr üçün ikinci terminal lazımdır. serveri bu terminalda Ctrl + C dayandırır.',
      en: 'the most important line is `Now listening on: …`: the server listens at this address. open it in a browser. this terminal belongs to the server now, for other commands you need a second one. Ctrl + C in this terminal stops the server.',
    },
    {
      az: 'əsl terminalda hər mesajın üstündə `info: Microsoft.Hosting.Lifetime[…]` yazılır, birinci iki sətirdə də hansı ayarların oxunduğu və `Building...` olur. burada onları çıxarmışıq. əmrlər həqiqətən işləyib, amma sınaqda server 4062 portunda idi: çıxan mətndə portu 5082 (faylsız işə salanda 5000), qovluğu isə `/home/lale/tea-house` ilə əvəz etmişik.',
      en: 'in a real terminal there is an `info: Microsoft.Hosting.Lifetime[…]` above every message, and the first two lines say which settings are used and `Building...`. we left them out here. the commands really ran, but in our test the server was on port 4062: in the output we replaced the port with 5082 (5000 when it starts without the file) and the folder with `/home/lale/tea-house`.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud serveri işə salır. hansı terminala baxaq?', en: 'noxud starts the server. which terminal shall we watch?' },
  choices: [
    {
      label: same('`dotnet run`'),
      mood: 'smug',
      says: { az: 'açıqdır! nömrəsi də var: 5082!', en: 'we are open! it even has a number: 5082!' },
      example: inProject('dotnet run', listening),
      meaning: {
        az: 'server işləyir və gözləyir. `Hosting environment` proqramın harada işlədiyini sandığını, `Content root path` isə layihənin qovluğunu deyir.',
        en: 'the server is running and waiting. `Hosting environment` says where the app thinks it is running, and `Content root path` is the folder of the project.',
      },
      Picture: Listening,
    },
    {
      label: { az: 'ikinci terminal: `curl`', en: 'second terminal: `curl`' },
      mood: 'happy',
      says: { az: 'özüm soruşdum, özüm cavab verdim!', en: 'i asked, and i answered myself!' },
      example: whileRunning('curl -i http://localhost:5082/', 'HTTP/1.1 200 OK\nContent-Type: text/plain; charset=utf-8\nServer: Kestrel\n\nHello World!'),
      meaning: {
        az: 'cavabı Kestrel verdi: ASP.NET Core-un öz web serveri. brauzer də eynisini alır, yalnız `Hello World!` göstərir. (`Date` və `Transfer-Encoding` header-lərini çıxarmışıq.)',
        en: 'the answer came from Kestrel, the web server inside ASP.NET Core. a browser gets the same and shows only `Hello World!`. (we left out the headers `Date` and `Transfer-Encoding`.)',
      },
      Picture: SecondTerminal,
    },
    {
      label: { az: 'səhv qovluqda', en: 'in the wrong folder' },
      mood: 'shocked',
      says: { az: 'çayxanam yox oldu! dünən burada idi!', en: 'my tea house is gone! it was here yesterday!' },
      example: besideProject('dotnet run', "Couldn't find a project to run. Ensure a project exists in /home/lale/tea-house, or pass the path to the project using --project."),
      meaning: {
        az: 'layihə silinməyib, o, `TeaHouse` qovluğunun içindədir. `cd TeaHouse` yaz və yenidən yoxla. mesaj özü də hansı qovluğa baxdığını deyir.',
        en: 'the project is not deleted, it is inside the folder `TeaHouse`. type `cd TeaHouse` and try again. the message even says which folder it looked in.',
      },
      Picture: WrongFolder,
    },
  ],
}

// ---- part 3 ----

const profile = (name: string, url: string) => json(`"${name}": {
  "commandName": "Project",
  "dotnetRunMessages": true,
  "launchBrowser": true,
  "applicationUrl": "${url}",
  "environmentVariables": {
    "ASPNETCORE_ENVIRONMENT": "Development"
  }
}`)

const doors: Part = {
  title: { az: 'qapının nömrəsi: `launchSettings.json`', en: 'the number on the door: `launchSettings.json`' },
  paragraphs: [
    {
      az: 'hər təzə layihə öz portlarını təsadüfi alır: HTTP üçün 5000 ilə 5300, HTTPS üçün 7000 ilə 7300 arasında. bizimkilər 5082 və 7106 oldu, səndə başqa olacaq. onlar `Properties/launchSettings.json` faylında yazılıb və orada dəyişə bilərsən.',
      en: 'every new project gets random ports: between 5000 and 5300 for HTTP, between 7000 and 7300 for HTTPS. ours are 5082 and 7106, yours will be different. they are written in `Properties/launchSettings.json`, and you can change them there.',
    },
    {
      az: 'faylda profillər var. heç nə deməsən, `dotnet run` birincisini, `http`-ni götürür. o birini `dotnet run --launch-profile https` əmri ilə seçirsən. HTTPS üçün sertifikat lazımdır: SDK özü yaradır, amma brauzer ona yalnız `dotnet dev-certs https --trust` əmrindən sonra inanır. onu Windows və macOS-də bir dəfə yazırsan.',
      en: 'the file has profiles. if you say nothing, `dotnet run` takes the first one, `http`. the command `dotnet run --launch-profile https` chooses the other one. HTTPS needs a certificate. the SDK makes one, but a browser only trusts it after the command `dotnet dev-certs https --trust`, which you type once on Windows and macOS.',
    },
    {
      az: 'bu fayl yalnız sənin kompüterin üçündür, əsl serverə getmir. onu oxumadan işə salsan (`--no-launch-profile`), Kestrel hazır ünvanı götürür: `http://localhost:5000`.',
      en: 'this file is only for your own computer, it does not travel to the real server. if you start without reading it (`--no-launch-profile`), Kestrel takes its default address: `http://localhost:5000`.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz hansı qapını döysün?', en: 'which door should nərgiz knock on?' },
  choices: [
    {
      label: { az: '`http` profili', en: 'the profile `http`' },
      mood: 'calm',
      says: { az: 'beş min səksən iki. əlimə yazdım.', en: 'five thousand and eighty-two. i wrote it down.' },
      example: profile('http', 'http://localhost:5082'),
      meaning: {
        az: '`applicationUrl` ünvandır. `environmentVariables` proqrama verilən adlı dəyərlərdir, `Development` də oradan gəlir. `launchBrowser` Visual Studio və `dotnet watch` üçündür: brauzeri özləri açsınlar.',
        en: '`applicationUrl` is the address. `environmentVariables` are named values handed to the app, and this is where `Development` comes from. `launchBrowser` is for Visual Studio and `dotnet watch`: they should open the browser themselves.',
      },
      Picture: FirstDoor,
    },
    {
      label: { az: '`https` profili', en: 'the profile `https`' },
      mood: 'smug',
      says: { az: 'iki qapı var. bu birində söhbəti eşitmirlər.', en: 'two doors. behind this one nobody can listen in.' },
      example: profile('https', 'https://localhost:7106;http://localhost:5082'),
      meaning: {
        az: 'bir profildə iki ünvan ola bilər, aralarında `;` durur. 7106 portunda söhbət şifrələnir, 5082 isə adi qapı kimi qalır.',
        en: 'one profile can have two addresses, with a `;` between them. on port 7106 the conversation is encrypted, and 5082 stays as the plain door.',
      },
      Picture: BothDoors,
    },
    {
      label: { az: 'faylsız', en: 'without the file' },
      mood: 'shocked',
      says: { az: 'qapı köçüb! çayxana da ciddi olub!', en: 'the door has moved! and the place got serious!' },
      example: inProject('dotnet run --no-launch-profile', 'Now listening on: http://localhost:5000\nApplication started. Press Ctrl+C to shut down.\nHosting environment: Production\nContent root path: /home/lale/tea-house/TeaHouse'),
      meaning: {
        az: 'bir yox, iki şey dəyişdi: port 5000 oldu, `Development` də `Production` oldu. çünki ikisini də bu fayl yazırdı.',
        en: 'not one but two things changed: the port is 5000, and `Development` is now `Production`. both of them came from that file.',
      },
      Picture: NobodySaidAnything,
    },
  ],
}

// ---- part 4 ----

const burned = program('app.MapGet("/tea", () =>\n    int.Parse("two") + " glasses");')
const cellar = program('if (app.Environment.IsDevelopment())\n{\n    app.MapGet("/cellar", () => "3 jars left");\n}\n\napp.MapGet("/tea", () => "hot tea");')

const stage: Part = {
  title: { az: 'evdə məşq, səhnədə tamaşa: mühitlər', en: 'rehearsal and stage: environments' },
  paragraphs: [
    {
      az: 'proqram harada işlədiyini `ASPNETCORE_ENVIRONMENT` environment variable-ından bilir. orada mühitin adı yazılır: sənin kompüterində `Development`, qonaqların girdiyi serverdə `Production`. heç nə yazılmayıbsa, proqram özünü `Production` sayır.',
      en: 'an app learns where it is running from the environment variable `ASPNETCORE_ENVIRONMENT`. it holds the name of the environment: `Development` on your computer, `Production` on the server that guests visit. if nothing is written there, the app takes itself for `Production`.',
    },
    {
      az: '`Development`-də exception olanda cavaba xətanın adı, mətni və kodun sətri düşür. sənə kömək edir, yad adama isə proqramın içini göstərir. ona görə `Production`-da qonaq boş 500 alır.',
      en: 'in `Development`, an exception puts its name, its message and the line of the code into the response. that helps you, but it shows a stranger the inside of your app. so in `Production` the guest gets an empty 500.',
    },
    {
      az: 'öz kodun da `if (app.Environment.IsDevelopment())` ilə mühitə baxa bilər. bu `if`-in içindəki endpoint əsl serverdə yaranmır.',
      en: 'with `if (app.Environment.IsDevelopment())` your own code can look at the environment too. an endpoint inside this `if` does not exist on the real server.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'eyni xəta iki yerdə. kamran nə görəcək?', en: 'the same error in two places. what will kamran see?' },
  choices: [
    {
      label: same('`Development`'),
      mood: 'loving',
      says: { az: 'adı, səbəbi, sətri… ən gözəl istintaq!', en: 'a name, a motive, a line… what a lovely case!' },
      example: website(burned, ['GET /tea'], "GET /tea -> 500 System.FormatException: The input string 'two' was not in a correct format.", { development: true }),
      meaning: {
        az: 'cavabın yalnız birinci sətrini göstəririk. ondan sonra xətanın kodda hansı sətirdən çıxdığı gəlir. brauzerdə bu, ayrıca bir səhifədir: developer exception page.',
        en: 'we only show the first line of the response. after it comes where in the code the error happened. in a browser this is a page of its own, the developer exception page.',
      },
      Picture: TellsAll,
    },
    {
      label: same('`Production`'),
      mood: 'furious',
      says: { az: 'beş yüz. vəssalam?! ifadə verməkdən qaçırlar!', en: 'five hundred. that’s it?! they refuse to testify!' },
      example: website(burned, ['GET /tea'], 'GET /tea -> 500 '),
      meaning: {
        az: 'kod eynidir, amma qonaq yalnız 500 görür. xətanın özü serverin log-larına yazılır, sən onu orada oxuyursan.',
        en: 'the code is the same, but the guest only sees a 500. the error itself goes into the logs of the server, and that is where you read it.',
      },
      Picture: TellsNothing,
    },
    {
      label: same('`if (…IsDevelopment())`'),
      mood: 'smug',
      says: { az: 'zirzəmi yoxdur. məşqdə var idi. maraqlıdır…', en: 'no cellar here. there was one in rehearsal. hm…' },
      example: website(cellar, ['GET /cellar', 'GET /tea'], 'GET /cellar -> 404 \nGET /tea -> 200 hot tea'),
      meaning: {
        az: 'bu misal `Production`-da işlədi. şərt `false` oldu, `/cellar` ünvanı heç yazılmadı. `Development`-də həmin ünvan `3 jars left` verir.',
        en: 'this example ran in `Production`. the `if` was `false`, so the address `/cellar` was never written down. in `Development` the same address gives `3 jars left`.',
      },
      Picture: NoCellarHere,
    },
  ],
}

// ---- part 5 ----

const twoCurls = 'curl http://localhost:5082/\n\n# Program.cs: "Hello World!" -> "hot tea", saved\n\ncurl http://localhost:5082/'

const freshness: Part = {
  title: { az: 'dəyişdim, saxladım, bəs niyə köhnədir?', en: 'i changed it and saved it, so why is it old?' },
  paragraphs: [
    {
      az: '`dotnet run` kodu bir dəfə build edir və onun nəticəsini işlədir. faylı sonra dəyişsən, işləyən serverin bundan xəbəri olmur. ya Ctrl + C ilə dayandırıb yenidən işə salırsan, ya da əvvəldən `dotnet watch` yazırsan.',
      en: '`dotnet run` builds the code once and runs the result. when you change the file afterwards, the running server does not know about it. either you stop it with Ctrl + C and start it again, or you type `dotnet watch` in the first place.',
    },
    {
      az: '`dotnet watch` fayllara göz qoyur. saxlayan kimi dəyişikliyi işləyən proqrama ötürür, buna hot reload deyilir. bəzi dəyişiklikləri belə ötürmək olmur. onda terminalda soruşur ki, serveri yenidən işə salsınmı: `y` “hə” deməkdir. bunu istənilən vaxt özün də edə bilərsən: Ctrl + R.',
      en: '`dotnet watch` keeps an eye on the files. as soon as you save, it passes the change on to the running app, and that is called hot reload. some changes can’t be passed on like this. then it asks in the terminal whether to restart the server: `y` means yes. you can restart it yourself at any time, with Ctrl + R.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'server işləyir, cavabı dəyişirik. dolma nə içəcək?', en: 'the server is running, and we change the answer. what will dolma get?' },
  choices: [
    {
      label: { az: '`dotnet run` ilə', en: 'with `dotnet run`' },
      mood: 'sleepy',
      says: { az: 'köhnə.', en: 'old.' },
      example: changedWhileRunning(twoCurls, 'Hello World!\nHello World!'),
      meaning: {
        az: 'fayl təzədir, server köhnədir. `#` ilə başlayan sətir əmr deyil, redaktorda etdiyimiz işin qeydidir.',
        en: 'the file is new, the server is old. the line with the `#` is not a command, it is a note about what we did in the editor.',
      },
      Picture: StaleTea,
    },
    {
      label: { az: '`dotnet watch` ilə', en: 'with `dotnet watch`' },
      mood: 'loving',
      says: { az: 'təzə!', en: 'fresh!' },
      example: changedWhileWatching(twoCurls, 'Hello World!\nhot tea'),
      meaning: {
        az: 'əmrlər eynidir, serveri isə `dotnet watch` işə salıb. ikinci `curl` artıq təzə cavabı aldı.',
        en: 'the commands are the same, but the server was started with `dotnet watch`. the second `curl` already got the new answer.',
      },
      Picture: FreshTea,
    },
    {
      label: { az: '`watch` nə danışır?', en: 'what does `watch` say?' },
      mood: 'calm',
      says: { az: 'gördü.', en: 'noticed.' },
      example: watching('dotnet watch', 'dotnet watch 🔥 Hot reload enabled.\ndotnet watch ⌚ File updated: ./Program.cs\ndotnet watch 🔥 [TeaHouse (net10.0)] Hot reload succeeded.'),
      meaning: {
        az: 'aradakı mesajları çıxarmışıq, onlar `dotnet run`-dakılardır. `File updated` faylın saxlandığını gördü, `Hot reload succeeded` isə dəyişiklik serverə çatdı deməkdir.',
        en: 'we left out the messages in between, they are the ones of `dotnet run`. `File updated` means that it saw you save the file, and `Hot reload succeeded` that the change has reached the server.',
      },
      Picture: WatchTalks,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'not-a-web-project', idea: 'project',
    question: { az: '`Program.cs` düzdür, amma `The name \'WebApplication\' does not exist` xətası gəlir. `.csproj` faylına bax: səbəb nədir?', en: '`Program.cs` is fine, but there is an error: `The name \'WebApplication\' does not exist`. look at the `.csproj` file: why?' },
    example: text('<Project Sdk="Microsoft.NET.Sdk">\n\n  <PropertyGroup>\n    <TargetFramework>net10.0</TargetFramework>\n  </PropertyGroup>\n\n</Project>'),
    options: [
      { az: 'Sdk-nın sonunda `.Web` yoxdur', en: 'the Sdk does not end in `.Web`' },
      { az: '`net10.0` web üçün köhnədir', en: '`net10.0` is too old for the web' },
      { az: 'port nömrəsi yazılmayıb', en: 'there is no port number in it' },
      { az: '`appsettings.json` göstərilməyib', en: 'it does not mention `appsettings.json`' },
    ],
    explanation: {
      az: '`Microsoft.NET.Sdk` console layihəsi üçündür. ASP.NET Core `Microsoft.NET.Sdk.Web` ilə gəlir. port isə `launchSettings.json`-da yazılır.',
      en: '`Microsoft.NET.Sdk` is for console projects. ASP.NET Core comes with `Microsoft.NET.Sdk.Web`. and the port is written in `launchSettings.json`.',
    },
  },
  {
    kind: 'choice', id: 'open-which', idea: 'running',
    question: { az: '`dotnet run` bunu yazdı. brauzerdə hansı ünvanı açırsan?', en: '`dotnet run` printed this. which address do you open in the browser?' },
    example: text('Now listening on: http://localhost:5217\nApplication started. Press Ctrl+C to shut down.\nHosting environment: Development\nContent root path: /home/samo/bakery'),
    options: [same('`http://localhost:5217`'), same('`http://localhost:5000`'), same('`https://localhost:5217`'), same('`/home/samo/bakery`')],
    explanation: {
      az: '`Now listening on` serverin dinlədiyi ünvandır. burada yalnız `http` var, `https` yoxdur. axırıncı sətir ünvan yox, qovluqdur.',
      en: '`Now listening on` is the address at which the server listens. there is only `http` here and no `https`. the last line is a folder and not an address.',
    },
  },
  {
    kind: 'choice', id: 'friend-port', idea: 'doors',
    question: { az: 'dostun da `dotnet new web` yazdı, amma onun serveri 5164 portundadır, səninki 5082. niyə?', en: 'your friend typed `dotnet new web` too, but that server is on port 5164 and yours on 5082. why?' },
    options: [
      { az: 'hər təzə layihəyə təsadüfi port yazılır', en: 'every new project gets a random port' },
      { az: 'port layihənin adından hesablanır', en: 'the port is worked out from the project name' },
      { az: '5082 bütün dünyada artıq tutulub', en: '5082 is already taken in the whole world' },
      { az: 'server hər işə düşəndə portu dəyişir', en: 'a server changes its port at every start' },
    ],
    explanation: {
      az: 'port layihə yarananda seçilir və `launchSettings.json`-a yazılır. ondan sonra sən dəyişməsən, eyni qalır.',
      en: 'the port is chosen when the project is made, and written into `launchSettings.json`. after that it stays the same, unless you change it.',
    },
  },
  {
    kind: 'choice', id: 'without-the-file', idea: 'environments',
    question: { az: 'layihəni `launchSettings.json`-suz işə saldın, başqa heç nə demədin. hansı doğrudur?', en: 'you start a project without its `launchSettings.json` and say nothing else. what is true?' },
    options: [
      { az: 'port 5000, mühit `Production`', en: 'port 5000, environment `Production`' },
      { az: 'port 5000, mühit `Development`', en: 'port 5000, environment `Development`' },
      { az: 'təsadüfi port, mühit `Production`', en: 'a random port, environment `Production`' },
      { az: 'xəta olur, server açılmır', en: 'there is an error, the server does not open' },
    ],
    explanation: {
      az: 'Kestrel-in hazır ünvanı `http://localhost:5000`-dir. mühit yazılmayanda isə proqram özünü `Production` sayır.',
      en: 'the default address of Kestrel is `http://localhost:5000`. and without the name of an environment, an app takes itself for `Production`.',
    },
  },
  {
    kind: 'choice', id: 'empty-500', idea: 'environments',
    question: { az: 'evdə xətanın mətnini görürdün. əsl serverdə eyni sorğu boş 500 verir. nə baş verib?', en: 'at home you saw the text of the error. on the real server the same request gives an empty 500. what happened?' },
    options: [
      { az: 'mühit `Production`-dır, xətanın mətni log-lardadır', en: 'it runs in `Production`, the text of the error is in the logs' },
      { az: 'əsl serverdə exception olmur, 500 başqa səbəbdəndir', en: 'there are no exceptions on a real server, the 500 has another reason' },
      { az: 'Kestrel yalnız evdə işləyir, serverdə başqası cavab verir', en: 'Kestrel only works at home, somebody else answers on the server' },
      { az: 'xətanın mətnini brauzer təhlükəsizlik üçün silir', en: 'the browser removes the text of the error to be safe' },
    ],
    explanation: {
      az: '`Development` xətanın içini göstərir, `Production` isə yad adama heç nə demir. mətni serverin öz log-larında tapırsan.',
      en: '`Development` shows the inside of the error, `Production` tells a stranger nothing. you find the text in the logs of the server.',
    },
  },
  {
    kind: 'choice', id: 'test-data', idea: 'environments',
    question: { az: 'bu proqram əsl serverdə, `Production`-da işləyir. `GET /fill` nə cavab alır?', en: 'this app runs on the real server, in `Production`. what does `GET /fill` get?' },
    example: website(program('if (app.Environment.IsDevelopment())\n{\n    app.MapGet("/fill", () => "10 test guests");\n}\n\napp.MapGet("/", () => "welcome");'), ['GET /fill'], 'GET /fill -> 404 '),
    options: [same('404'), same('200, `10 test guests`'), same('200, `welcome`'), same('500')],
    explanation: {
      az: 'şərt `false`-dur, `MapGet` sətri işləmir, yəni belə ünvan yoxdur. `welcome` yalnız `/` ünvanının cavabıdır.',
      en: 'the `if` is `false`, so the `MapGet` line does not run and there is no such address. `welcome` is only the answer of `/`.',
    },
  },
  {
    kind: 'choice', id: 'saved-but-old', idea: 'fresh',
    question: { az: 'server `dotnet run` ilə açılıb. faylda qiyməti dəyişib saxladın, səhifəni yenilədin, qiymət köhnədir. nə etmək lazımdır?', en: 'the server was started with `dotnet run`. you change a price in the file, save it and reload the page, but the price is the old one. what helps?' },
    options: [
      { az: 'Ctrl + C basıb serveri yenidən işə salmaq', en: 'pressing Ctrl + C and starting the server again' },
      { az: 'faylı bir də saxlamaq, birincisi çatmayıb', en: 'saving the file again, the first time got lost' },
      { az: '`launchSettings.json`-da portu dəyişmək', en: 'changing the port in `launchSettings.json`' },
      { az: 'layihəni `dotnet new` ilə yenidən yaratmaq', en: 'making the project again with `dotnet new`' },
    ],
    explanation: {
      az: 'işləyən server əvvəlki build-dən yaranıb. `dotnet watch` ilə açılsaydı, dəyişikliyi özü götürərdi.',
      en: 'the running server was made from the build before. if you had started it with `dotnet watch`, it would have picked up the change by itself.',
    },
  },
  {
    kind: 'choice', id: 'no-project-here', idea: 'running',
    question: { az: 'bu xətadan sonra birinci nə edirsən?', en: 'what do you do first after this error?' },
    example: text("Couldn't find a project to run. Ensure a project exists in /home/samo, or pass the path to the project using --project."),
    options: [
      { az: '`cd` ilə `.csproj` olan qovluğa keçirəm', en: 'use `cd` to reach the `.csproj`' },
      { az: 'SDK-nı silib yenidən yükləyirəm', en: 'remove the SDK and install it again' },
      { az: '`Program.cs`-ə `app.Run()` əlavə edirəm', en: 'add `app.Run()` to `Program.cs`' },
      { az: '`--launch-profile https` yazıram', en: 'type `--launch-profile https`' },
    ],
    explanation: {
      az: '`dotnet run` indiki qovluqda `.csproj` axtarır, `/home/samo`-da isə o yoxdur. kod burada günahkar deyil, ona heç baxılmayıb.',
      en: '`dotnet run` looks for a `.csproj` in the folder where you are, and `/home/samo` has none. the code is not to blame, nobody has looked at it yet.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-launch-settings', idea: 'doors',
    question: { az: '`launchSettings.json` nə üçündür?', en: 'what is `launchSettings.json` for?' },
    options: [
      { az: 'layihənin öz kompüterində necə işə düşəcəyini deyir', en: 'it says how the project starts on your own computer' },
      { az: 'əsl serverin ünvanını və parolunu saxlayır', en: 'it keeps the address and the password of the real server' },
      { az: 'layihənin hansı .NET versiyasını istədiyini deyir', en: 'it says which version of .NET the project wants' },
    ],
    explanation: { az: 'portlar və `Development` oradadır, fayl isə əsl serverə getmir. .NET versiyası `.csproj`-dadır.', en: 'the ports and `Development` are in there, and the file does not go to the real server. the .NET version is in the `.csproj`.' },
  },
  {
    kind: 'choice', id: 'k-environments', idea: 'environments',
    question: { az: 'niyə `Production`-da xətanın mətnini qonağa göstərmirik?', en: 'why don’t we show guests the text of an error in `Production`?' },
    options: [
      { az: 'yad adama proqramın içi görünərdi', en: 'a stranger would see the inside of the app' },
      { az: 'mətn göndərmək serveri dayandırır', en: 'sending the text stops the server' },
      { az: 'brauzerlər belə mətni göstərə bilmir', en: 'browsers can’t show text like that' },
    ],
    explanation: { az: 'mətn itmir, serverin log-larına yazılır.', en: 'the text is not lost, it goes into the logs of the server.' },
  },
  {
    kind: 'choice', id: 'k-watch', idea: 'fresh',
    question: { az: '`dotnet watch` ilə `dotnet run` nə ilə fərqlənir?', en: 'how is `dotnet watch` different from `dotnet run`?' },
    options: [
      { az: '`watch` saxlanan dəyişikliyi işləyən proqrama ötürür', en: 'it passes saved changes on to the running app' },
      { az: '`watch` proqramı build etmədən işə salır', en: 'it starts the app without building it' },
      { az: '`watch` hazır proqramı əsl serverə göndərir', en: 'it sends the app to the real server' },
    ],
    explanation: { az: 'dəyişikliyi ötürə bilməsə, serveri yenidən işə salmaq üçün səndən icazə istəyir.', en: 'if it can’t pass a change on, it asks you whether to restart the server.' },
  },
  {
    kind: 'choice', id: 'k-template', idea: 'project',
    question: { az: '`dotnet new web` əmrindəki `web` nədir?', en: 'what is the `web` in `dotnet new web`?' },
    options: [
      { az: 'template-in, yəni hazır başlanğıcın adı', en: 'the name of the template, a ready-made start' },
      { az: 'təzə layihənin qovluğunun adı', en: 'the name of the folder of the new project' },
      { az: 'layihənin internetdən yüklənəcəyi ünvan', en: 'the address the project is downloaded from' },
    ],
    explanation: { az: 'qovluğun adı `-o`-dan sonra yazılır.', en: 'the name of the folder comes after `-o`.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: '`dotnet new web` layihəni yaradır, `dotnet run` qapını açır. qapının nömrəsi `launchSettings.json`-dadır.',
    en: '`dotnet new web` makes the project, `dotnet run` opens the door. the number of the door is in `launchSettings.json`.',
  },
  opening: {
    cast: { left: 'lale', behind: 'dolma', right: 'nergiz' },
    Props: DoorNumberProps,
    shots: [
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'bir saatdır 5000-i döyürəm! açan yoxdur!', en: 'i’ve knocked at 5000 for an hour! nobody opens!' }, moods: { nergiz: 'furious', lale: 'calm', dolma: 'asleep' } },
      { seconds: 2, speaker: 'lale', text: { az: 'bizim qapı 5082-dir ki.', en: 'but our door is 5082.' }, moods: { lale: 'shocked', nergiz: 'furious', dolma: 'asleep' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'beş min səksən iki?! kim seçib onu?!', en: 'five thousand and eighty-two?! who picked that?!' }, moods: { nergiz: 'shocked', lale: 'calm', dolma: 'sleepy' } },
      { seconds: 1.4, speaker: 'dolma', text: { az: 'təsadüf.', en: 'chance.' }, moods: { dolma: 'sleepy', nergiz: 'shocked', lale: 'smug' } },
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'gələn dəfə pəncərədən girəcəyəm.', en: 'next time i’ll come in through the window.' }, moods: { nergiz: 'smug', lale: 'happy', dolma: 'asleep' } },
    ],
  },
  parts: [folder, running, doors, stage, freshness],
  mistakes: [
    {
      title: { az: 'eyni layihəni iki terminalda açmaq', en: 'starting the same project in two terminals' },
      wrong: startedTwice('dotnet run', 'Failed to bind to address http://127.0.0.1:5082: address already in use.'),
      right: inProject('dotnet run', listening),
      why: {
        az: 'bir portu eyni anda bir proqram dinləyə bilər. əvvəlki server hələ işləyir: onun terminalını tapıb Ctrl + C bas, sonra yenidən başla. (uzun xətanın əsas cümləsini göstəririk. `127.0.0.1` elə `localhost`-dur.)',
        en: 'only one program can listen on a port at a time. the server from before is still running: find its terminal, press Ctrl + C and start again. (we show the main sentence of a long error. `127.0.0.1` is just `localhost`.)',
      },
    },
    {
      title: { az: 'portu dərsdən köçürmək', en: 'copying the port from a tutorial' },
      wrong: wrongDoor('curl http://localhost:5123/', "curl: (7) Failed to connect to localhost port 5123: Couldn't connect to server"),
      right: whileRunning('curl http://localhost:5082/', 'Hello World!'),
      why: {
        az: 'dərsdəki port həmin müəllifin layihəsinindir. öz ünvanını `Now listening on` sətrindən götür. (xətadan millisaniyələri çıxarmışıq.)',
        en: 'the port in a tutorial belongs to the project of its author. take your own address from the line `Now listening on`. (we left the milliseconds out of the error.)',
      },
    },
    {
      title: { az: '`bin` və `obj` qovluqlarını Git-ə vermək', en: 'giving the folders `bin` and `obj` to Git' },
      wrong: inRepository('git status --short', '?? Program.cs\n?? Properties/\n?? TeaHouse.csproj\n?? appsettings.Development.json\n?? appsettings.json\n?? bin/\n?? obj/'),
      right: inRepository('dotnet new gitignore\ngit status --short', 'The template "dotnet gitignore file" was created successfully.\n\n?? .gitignore\n?? Program.cs\n?? Properties/\n?? TeaHouse.csproj\n?? appsettings.Development.json\n?? appsettings.json'),
      why: {
        az: '`bin` və `obj` hər build-də yenidən yaranır, tarixçədə yalnız yer tutur. `dotnet new gitignore` .NET üçün hazır `.gitignore` yazır, Git o qovluqları daha görmür. bunu birinci commit-dən əvvəl et.',
        en: '`bin` and `obj` are made again at every build, in the history they only take up space. `dotnet new gitignore` writes a `.gitignore` made for .NET, and Git does not see those folders any more. do it before the first commit.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`dotnet new web -o Ad` layihə yaradır, `cd Ad` ilə içinə keçirsən', en: '`dotnet new web -o Name` makes a project, `cd Name` takes you into it' },
      { az: '`dotnet run` işə salır, ünvan `Now listening on` sətrindədir, Ctrl + C dayandırır', en: '`dotnet run` starts it, the address is in the line `Now listening on`, Ctrl + C stops it' },
      { az: 'portlar və profillər `Properties/launchSettings.json`-da', en: 'ports and profiles are in `Properties/launchSettings.json`' },
      { az: 'bu fayl olmasa: port 5000 və `Production`', en: 'without that file: port 5000 and `Production`' },
      { az: '`Development` xətanın mətnini göstərir, `Production` gizlədir', en: '`Development` shows the text of an error, `Production` hides it' },
      { az: 'kod dəyişəndə ya yenidən başlat, ya da `dotnet watch` ilə aç', en: 'when the code changes, start again, or use `dotnet watch` from the start' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'hər müştəriyə lazım olan əmri, faylı və ya düyməni ver.', en: 'give every customer the command, the file or the key they need.' },
    customers: [
      { who: 'lale', order: { az: 'təzə web layihə lazımdır, adı da TeaHouse olsun!', en: 'i need a new web project, and call it TeaHouse!' }, answers: [same('`dotnet new web -o TeaHouse`'), same('`dotnet run web -o TeaHouse`'), same('`dotnet new console -o TeaHouse`')] },
      { who: 'nergiz', order: { az: 'qapının nömrəsi hansı fayldadır? yenə pəncərəyə dırmaşmayım!', en: 'which file has the number of the door? i’m done with windows!' }, answers: [same('`launchSettings.json`'), same('`TeaHouse.csproj`'), same('`Program.cs`')] },
      { who: 'noxud', order: { az: 'faylı saxlayan kimi server yenilənsin. Ctrl + C-dən dırnağım ağrıyır!', en: 'the server should update when i save. my hoof hurts from Ctrl + C!' }, answers: [same('`dotnet watch`'), same('`dotnet run`'), same('`dotnet new watch`')] },
      { who: 'samo', order: { az: 'gecdir. serveri söndür, yataq.', en: 'it’s late. stop the server, let’s sleep.' }, answers: [same('Ctrl + C'), same('Ctrl + R'), same('`app.Run()`')] },
      { who: 'kamran', order: { az: 'əsl serverdə yad adam xətanın içini görməsin. mühitin adı nədir?', en: 'on the real server, no stranger may see inside an error. which environment?' }, answers: [same('`Production`'), same('`Development`'), same('`localhost`')] },
      { who: 'dolma', order: { az: 'şifrəli qapı.', en: 'encrypted door.' }, answers: [same('`dotnet run --launch-profile https`'), same('`dotnet run --launch-profile http`'), same('`dotnet run --no-launch-profile`')] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: templates of dotnet new', url: 'https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-new-sdk-templates' },
    { title: 'Microsoft Learn: the Web SDK', url: 'https://learn.microsoft.com/en-us/aspnet/core/razor-pages/web-sdk?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: ports and addresses of Kestrel', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/servers/kestrel/endpoints?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: environments and launchSettings.json', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/environments?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: HTTPS and the development certificate', url: 'https://learn.microsoft.com/en-us/aspnet/core/security/enforcing-ssl?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: dotnet watch', url: 'https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-watch' },
    { title: 'Microsoft Learn: dotnet run', url: 'https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-run' },
  ],
}
