import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  Built, Libraries, OnlyCode, OrderProps, PackageComes, PackageMissing, PackageUsed, Ran, RanFromDll,
  Refused, Runtime, Sdk, Translated, TranslatedTwo, Version10, Version11, Version8,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example
const terminal = (code: string, prints?: string): Example => ({ language: 'bash', code, prints })

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const compiler: Part = {
  title: { az: 'proqram, dil və compiler', en: 'program, language and compiler' },
  paragraphs: [
    {
      az: 'proqram kompüterə verilən əmrlərin siyahısıdır. kompüterin özü isə yalnız 0 və 1-lərdən ibarət machine code-u başa düşür.',
      en: 'a program is a list of instructions for a computer. but the computer itself only understands machine code, which is made of zeros and ones.',
    },
    {
      az: 'insan elə yaza bilməz, ona görə proqramlaşdırma dilləri var. C# (“si şarp” oxunur) onlardan biridir. onu yazan da, oxuyan da insandır.',
      en: 'people can’t write like that, so there are programming languages. C# (say “see sharp”) is one of them, and people can write it and read it.',
    },
    {
      az: 'aradakı tərcüməçinin adı compiler-dir. o, kodu əvvəldən axıra yoxlayır və tərcümə edir. bir yeri başa düşməsə, səhvi göstərir və proqram heç başlamır.',
      en: 'the translator in between is called the compiler. it checks the whole code and translates it. if it does not understand one place, it shows the error and the program never starts.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgizə tərcüməyə nə verək?', en: 'what should nərgiz translate?' },
  choices: [
    {
      label: { az: 'bir əmr', en: 'one instruction' },
      mood: 'happy',
      says: { az: 'bir çay. tərcümə etdim, getdi!', en: 'one tea. translated and sent!' },
      example: csharp('Console.WriteLine("tea");', 'tea'),
      meaning: {
        az: '`Console.WriteLine` əmri dırnaqların arasındakı mətni ekrana yazır. dırnaqların özü yazılmır.',
        en: '`Console.WriteLine` puts the text between the quotes on the screen. the quotes themselves are not printed.',
      },
      Picture: Translated,
    },
    {
      label: { az: 'iki əmr', en: 'two instructions' },
      mood: 'calm',
      says: { az: 'əvvəl çay, sonra qənd. sıra ilə.', en: 'first tea, then sugar. in that order.' },
      example: csharp('Console.WriteLine("tea");\nConsole.WriteLine("sugar");', 'tea\nsugar'),
      meaning: {
        az: 'əmrlər yuxarıdan aşağı, bir-bir yerinə yetirilir. sətirlərin yerini dəyişsən, nəticə də dəyişər.',
        en: 'instructions run from top to bottom, one after another. swap the lines and the result changes too.',
      },
      Picture: TranslatedTwo,
    },
    {
      label: { az: 'ikincidə bir hərf səhvi', en: 'a typo in the second one' },
      mood: 'furious',
      says: { az: '“WritLine”? belə söz yoxdur. heç nə göndərmirəm!', en: '“WritLine”? no such word. i am sending nothing!' },
      example: csharp('Console.WriteLine("tea");\nConsole.WritLine("sugar");', "error CS0117: 'Console' does not contain a definition for 'WritLine'"),
      meaning: {
        az: 'birinci sətir düz olsa da, `tea` ekrana çıxmadı. compiler əvvəlcə bütün kodu yoxlayır, səhv varsa, proqram heç başlamır.',
        en: 'the first line is fine, but `tea` was not printed either. the compiler checks all the code first, and with an error in it the program never starts.',
      },
      Picture: Refused,
    },
  ],
}

const platform: Part = {
  title: { az: '.NET: runtime, library-lər və SDK', en: '.NET: runtime, libraries and SDK' },
  paragraphs: [
    {
      az: 'C# dildir. .NET (“dot net”) isə bu dildə yazılmış proqramların işlədiyi platformadır. pulsuzdur, Windows, macOS və Linux-da işləyir.',
      en: 'C# is a language. .NET (say “dot net”) is the platform that programs written in it run on. it is free, and it works on Windows, macOS and Linux.',
    },
    {
      az: 'runtime hazır proqramı işlədən hissədir. library isə hazır kod yığımıdır: `Console` da, `Math` da .NET-in öz library-lərindən gəlir.',
      en: 'the runtime is the part that runs a finished program. a library is a collection of ready-made code: `Console` and `Math` both come from the libraries of .NET itself.',
    },
    {
      az: 'SDK proqramçının alət qutusudur: compiler, `dotnet` əmri, library-lər və runtime hamısı içindədir. proqram yazmaq üçün SDK, hazır proqramı işlətmək üçün isə runtime bəsdir: .NET-in öz library-ləri onunla birlikdə gəlir.',
      en: 'the SDK is the toolbox of a programmer: the compiler, the `dotnet` command, the libraries and the runtime are all inside. to write programs you need the SDK. to run a finished one the runtime is enough: the libraries of .NET itself come with it.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo qutudan nə çıxarsın?', en: 'what should samo take out of the box?' },
  choices: [
    {
      label: { az: 'library', en: 'a library' },
      mood: 'smug',
      says: { az: 'hazırı var. niyə özüm düşünüm?', en: 'it already exists. why think myself?' },
      example: csharp('Console.WriteLine(Math.Max(7, 4));', '7'),
      meaning: {
        az: '`Math.Max` iki ədəddən böyüyünü verir. onu sən yazmadın, .NET-in library-sində hazır idi.',
        en: '`Math.Max` gives the bigger one of two numbers. you did not write it, it was ready in a .NET library.',
      },
      Picture: Libraries,
    },
    {
      label: same('runtime'),
      mood: 'calm',
      says: { az: 'məni yandırmasan, heç nə qaynamaz.', en: 'nothing boils until you light me.' },
      example: terminal('dotnet --list-runtimes', 'Microsoft.AspNetCore.App 10.0.2 [/usr/local/share/dotnet/shared/Microsoft.AspNetCore.App]\nMicrosoft.NETCore.App 10.0.2 [/usr/local/share/dotnet/shared/Microsoft.NETCore.App]'),
      meaning: {
        az: 'bu əmr terminalda, yəni əmrlərin mətnlə yazıldığı pəncərədə işləyir. kompüterdəki runtime-ları göstərir: `NETCore` əsasdır, `AspNetCore` veb-proqramlar üçündür. səndə rəqəmlər və qovluqlar başqa ola bilər.',
        en: 'you type this in the terminal, a window for typed commands. it lists the runtimes on a computer: `NETCore` is the basic one, `AspNetCore` is for web apps. your numbers and folders may be different.',
      },
      Picture: Runtime,
    },
    {
      label: same('SDK'),
      mood: 'happy',
      says: { az: 'bütün qutunu götür, usta!', en: 'take the whole box, master!' },
      example: terminal('dotnet --list-sdks', '10.0.102 [/usr/local/share/dotnet/sdk]'),
      meaning: {
        az: 'kompüterdəki SDK-lar. kursda sənə bu lazımdır. runtime onunla birlikdə gəlir, ayrıca yükləmirsən.',
        en: 'the SDKs on a computer. this is what you need for the course. the runtime comes with it, so there is nothing else to download.',
      },
      Picture: Sdk,
    },
  ],
}

const fromFileToScreen: Part = {
  title: { az: '`.cs` faylından ekrana', en: 'from a `.cs` file to the screen' },
  paragraphs: [
    {
      az: 'proqramın qovluğuna project deyilir. kod `Program.cs` faylında, project-in ayarları isə `TeaHouse.csproj` faylında olur.',
      en: 'the folder of a program is called a project. the code is in `Program.cs`, and the settings of the project are in `TeaHouse.csproj`.',
    },
    {
      az: 'tərcümə iki addımdır. əvvəlcə compiler C# kodunu IL adlı aralıq dilə çevirir və `.dll` faylına yazır. bu addımın adı build-dir.',
      en: 'the translation has two steps. first the compiler turns C# into a language in between, called IL, and writes it into a `.dll` file. this step is called a build.',
    },
    {
      az: 'sonra proqram işləyəndə runtime-ın JIT compiler-i IL-i bu kompüterin machine code-una çevirir. ona görə eyni `.dll` həm Windows-da, həm də Mac-də işləyə bilir.',
      en: 'then, while the program runs, the JIT compiler of the runtime turns IL into the machine code of this computer. that is why the same `.dll` can run on Windows and on a Mac.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran kodun izinə düşüb. terminala nə yazsın?', en: 'kamran is following the code. what should he type?' },
  choices: [
    {
      label: same('`dotnet new`'),
      mood: 'calm',
      says: { az: 'boş qovluq… indi isə bir fayl. maraqlıdır.', en: 'an empty folder… and now a file. interesting.' },
      example: terminal('dotnet new console -o TeaHouse', 'The template "Console App" was created successfully.'),
      meaning: {
        az: '`TeaHouse` qovluğunda təzə project yaranır: `Program.cs` və `TeaHouse.csproj`. `console` o deməkdir ki, proqram yalnız mətnlə işləyir, pəncərəsi yoxdur. (cavabın yalnız ilk sətrini göstəririk.)',
        en: 'this makes a new project in the folder `TeaHouse`: `Program.cs` and `TeaHouse.csproj`. `console` means the program only works with text and has no window. (we only show the first line of the answer.)',
      },
      Picture: OnlyCode,
    },
    {
      label: same('`dotnet build`'),
      mood: 'smug',
      says: { az: 'aha! yeni iz: bir `.dll` faylı.', en: 'aha! a new clue: a `.dll` file.' },
      example: terminal('cd TeaHouse\ndotnet build', 'Build succeeded.\n    0 Warning(s)\n    0 Error(s)'),
      meaning: {
        az: '`cd` qovluğun içinə girir. `dotnet build` kodu yoxlayıb IL-ə çevirir, amma proqramı işə salmır. (burada çıxan yazının yalnız sonunu göstəririk.)',
        en: '`cd` goes into the folder. `dotnet build` checks the code and turns it into IL, but does not run the program. (only the end of what it prints is shown here.)',
      },
      Picture: Built,
    },
    {
      label: same('`dotnet run`'),
      mood: 'happy',
      says: { az: 'danışdı! ekranda bir cümlə var!', en: 'it talked! there is a sentence on the screen!' },
      example: terminal('dotnet run', 'Hello, World!'),
      meaning: {
        az: '`dotnet run` lazım olanda özü build edir, sonra proqramı işə salır. təzə project-in içində `Hello, World!` yazan bir sətir hazır olur.',
        en: '`dotnet run` builds by itself when that is needed, and then runs the program. a new project already has one line in it that prints `Hello, World!`.',
      },
      Picture: Ran,
    },
    {
      label: { az: '`.dll` özü', en: 'the `.dll` itself' },
      mood: 'shocked',
      says: { az: '`Program.cs`-ə heç baxmadı?!', en: 'it did not even look at `Program.cs`?!' },
      example: terminal('dotnet bin/Debug/net10.0/TeaHouse.dll', 'Hello, World!'),
      meaning: {
        az: 'hazır `.dll`-i runtime birbaşa işlədir. C# faylı artıq lazım deyil, onun tərcüməsi `.dll`-in içindədir. (qovluğun adı .NET versiyasından asılıdır: .NET 11-də `net11.0` olur.)',
        en: 'the runtime runs a finished `.dll` directly. the C# file is not needed anymore, its translation is inside the `.dll`. (the folder name depends on your .NET version: with .NET 11 it is `net11.0`.)',
      },
      Picture: RanFromDll,
    },
  ],
}

const nuget: Part = {
  title: { az: 'NuGet: başqalarının hazır kodu', en: 'NuGet: code from other people' },
  paragraphs: [
    {
      az: 'hər şeyi özün yazmalı deyilsən. proqramçılar library-lərini paket kimi paylaşır. .NET-də paketləri tapıb gətirən alətin adı NuGet-dir, paketlər isə nuget.org saytındadır.',
      en: 'you don’t have to write everything yourself. programmers share their libraries as packages. in .NET the tool that finds and brings them is called NuGet, and the packages are on nuget.org.',
    },
    {
      az: 'paketi project-ə bir dəfə əlavə edirsən, sonra faylın başında `using` yazıb işlədirsən. `using Humanizer;` belə deyir: bu faylda Humanizer-in kodunu işlədəcəyəm.',
      en: 'you add a package to the project once, and then write `using` at the top of the file. `using Humanizer;` says: i am going to use the code of Humanizer in this file.',
    },
    {
      az: 'paket yad adamın kodudur və sənin proqramının içində işləyir. ona görə tanınan və yenilənən paketləri seç.',
      en: 'a package is a stranger’s code running inside your program. so choose packages that are well known and kept up to date.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri külək kimi gedib-gəlir. nə gətirsin?', en: 'xəzri comes and goes like the wind. what should we ask for?' },
  choices: [
    {
      label: { az: 'paketi əlavə et', en: 'add the package' },
      mood: 'happy',
      says: { az: 'bu dəfə oğurlamadım, gətirdim!', en: 'this time i did not steal, i delivered!' },
      example: terminal('dotnet package add Humanizer'),
      meaning: {
        az: 'NuGet paketi yükləyir və adını, versiyasını `.csproj` faylına yazır. .NET 9 və ondan köhnə SDK-larda sözlərin sırası başqadır: `dotnet add package Humanizer`.',
        en: 'NuGet downloads the package and writes its name and version into the `.csproj` file. in the .NET 9 SDK and older ones the words are in another order: `dotnet add package Humanizer`.',
      },
      Picture: PackageComes,
    },
    {
      label: { az: 'paketi işlət', en: 'use the package' },
      mood: 'smug',
      says: { az: 'bir stəkan verdin, al, çoxu!', en: 'you gave me one glass. here are many!' },
      // The package only exists inside a project, so this ran in the project TeaHouse.
      example: { language: 'text', code: 'using Humanizer;\n\nConsole.WriteLine("glass".Pluralize());', prints: 'glasses' },
      meaning: {
        az: '`Pluralize` ingilis sözünün cəmini tapır. .NET-in özündə belə şey yoxdur, onu paket gətirdi.',
        en: '`Pluralize` finds the plural of an English word. .NET itself has nothing like that, it came with the package.',
      },
      Picture: PackageUsed,
    },
    {
      label: { az: 'əlavə etmədən işlət', en: 'use it without adding it' },
      mood: 'shocked',
      says: { az: 'nə paket? mənə heç nə deməmisən!', en: 'what package? you never told me!' },
      example: csharp('using Humanizer;\n\nConsole.WriteLine("glass".Pluralize());', "error CS0246: The type or namespace name 'Humanizer' could not be found (are you missing a using directive or an assembly reference?)"),
      meaning: {
        az: 'kod eynidir, amma paket project-də yoxdur. `using` heç nə yükləmir, yalnız project-də olanı işlətməyə icazə verir.',
        en: 'the code is the same, but the package is not in the project. `using` downloads nothing. it only lets you use what the project already has.',
      },
      Picture: PackageMissing,
    },
  ],
}

const versions: Part = {
  title: { az: 'hansı versiya?', en: 'which version?' },
  paragraphs: [
    {
      az: 'hər il noyabrda təzə .NET çıxır, onunla da təzə C#. project-in hansı .NET üçün yazıldığı `.csproj` faylındakı `TargetFramework` sətrindədir.',
      en: 'a new .NET comes out every November, and a new C# with it. the line `TargetFramework` in the `.csproj` file says which .NET a project is made for.',
    },
    {
      az: 'versiyalar növbə ilə gedir: LTS (Long Term Support) 3 il, STS (Standard Term Support) 2 il dəstək alır. dəstək səhvlərin və təhlükəsizlik boşluqlarının düzəldilməsi deməkdir.',
      en: 'versions take turns: LTS (Long Term Support) is supported for 3 years, STS (Standard Term Support) for 2. support means that bugs and security holes get fixed.',
    },
    {
      az: 'köhnə işlərdə “.NET Framework” adını da görəcəksən. o, yalnız Windows üçün olan köhnə .NET-dir. təzə proqramlar adi .NET ilə yazılır.',
      en: 'in old projects you will also see the name “.NET Framework”. that is the old .NET, only for Windows. new programs are written with plain .NET.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolmadan soruş, bir sözlə cavab verəcək:', en: 'ask dolma, the answer will be one word:' },
  choices: [
    {
      label: same('.NET 10'),
      mood: 'calm',
      says: { az: 'etibarlı.', en: 'reliable.' },
      example: { language: 'text', code: '<TargetFramework>net10.0</TargetFramework>' },
      meaning: {
        az: 'LTS versiyasıdır, 2025-ci ilin noyabrında çıxıb. dəstəyi 2028-ci ilin noyabrına qədərdir. onun dili C# 14-dür.',
        en: 'an LTS version from November 2025. it is supported until November 2028, and its language is C# 14.',
      },
      Picture: Version10,
    },
    {
      label: same('.NET 11'),
      mood: 'happy',
      says: { az: 'təptəzə.', en: 'fresh.' },
      example: { language: 'text', code: '<TargetFramework>net11.0</TargetFramework>' },
      meaning: {
        az: 'STS versiyasıdır, 2026-cı ilin noyabrında çıxıb, dili C# 15-dir. bir il cavandır, amma dəstəyi .NET 10 ilə eyni vaxtda, 2028-ci ilin noyabrında bitir.',
        en: 'an STS version from November 2026, with C# 15. it is a year younger, but its support ends together with .NET 10, in November 2028.',
      },
      Picture: Version11,
    },
    {
      label: same('.NET 8'),
      mood: 'sleepy',
      says: { az: 'köhnəlib.', en: 'expired.' },
      example: { language: 'text', code: '<TargetFramework>net8.0</TargetFramework>' },
      meaning: {
        az: 'dəstəyi 2026-cı ilin noyabrında bitib. proqram yenə işləyir, amma təzə tapılan təhlükəsizlik boşluqları artıq düzəldilmir. ona görə project-i yeni versiyaya keçirirlər.',
        en: 'its support ended in November 2026. a program still runs, but newly found security holes are not fixed anymore. so people move the project to a newer version.',
      },
      Picture: Version8,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'csharp-or-dotnet', idea: 'platform',
    question: { az: 'C# ilə .NET arasında fərq nədir?', en: 'what is the difference between C# and .NET?' },
    options: [
      { az: 'C# dildir, .NET isə o dildə yazılmış proqramları işlədən platformadır', en: 'C# is a language, and .NET is the platform that runs programs written in it' },
      { az: '.NET dildir, C# isə o dildə yazılmış proqramları işlədən platformadır', en: '.NET is a language, and C# is the platform that runs programs written in it' },
      { az: 'fərq yoxdur, .NET elə C# dilinin təzə versiyasının adıdır', en: 'there is none, .NET is just the name of the newest version of C#' },
      { az: 'C# Windows üçün yazılan dildir, .NET isə Mac və Linux üçün', en: 'C# is the language for Windows, and .NET is the one for Mac and Linux' },
    ],
    explanation: {
      az: 'kodu C# dilində yazırsan. runtime, library-lər və alətlər isə .NET-dən gəlir.',
      en: 'you write code in C#. the runtime, the libraries and the tools come from .NET.',
    },
  },
  {
    kind: 'output', id: 'top-to-bottom', idea: 'compiler',
    example: csharp('Console.WriteLine("open");\nConsole.WriteLine(Math.Max(3, 9));', 'open\n9'),
    explanation: {
      az: 'əmrlər yuxarıdan aşağı gedir. birincisi mətni yazır, ikincisi 3 və 9-dan böyüyünü.',
      en: 'instructions run from top to bottom. the first one prints the text, the second one prints the bigger one of 3 and 9.',
    },
  },
  {
    kind: 'choice', id: 'typo', idea: 'compiler',
    question: { az: 'sonuncu sətirdə hərf səhvi var. proqramı işə salsan, nə olar?', en: 'there is a typo in the last line. what happens when you run the program?' },
    example: { language: 'csharp', code: 'Console.WriteLine("lemon");\nConsole.WriteLine("sugar");\nConsole.WriteLin("tea");' },
    options: [
      { az: 'compiler səhvi göstərir, ekrana `lemon` da çıxmır', en: 'the compiler shows an error, and not even `lemon` is printed' },
      { az: '`lemon` və `sugar` çıxır, sonra proqram dayanır', en: '`lemon` and `sugar` are printed, then the program stops' },
      { az: 'səhv sətir buraxılır, qalan iki sətir işləyir', en: 'the wrong line is skipped, and the other two lines work' },
      { az: 'compiler sözü özü düzəldir və üçü də çıxır', en: 'the compiler fixes the word itself, and all three are printed' },
    ],
    explanation: {
      az: 'compiler proqram başlamazdan əvvəl bütün kodu yoxlayır. bir səhv varsa, heç bir sətir işləmir.',
      en: 'the compiler checks all the code before the program starts. with one error in it, no line runs at all.',
    },
  },
  {
    kind: 'choice', id: 'only-run', idea: 'platform',
    question: { az: 'dostun sənin hazır `.dll` proqramını yalnız işlətmək istəyir, kod yazmır. ona nə bəsdir?', en: 'a friend only wants to run your finished `.dll` and does not write code. what is enough for them?' },
    options: [
      { az: '.NET runtime', en: 'the .NET runtime' },
      { az: 'C# compiler', en: 'the C# compiler' },
      { az: 'NuGet paketi', en: 'a NuGet package' },
      { az: '`Program.cs` faylı', en: 'the file `Program.cs`' },
    ],
    explanation: {
      az: 'hazır proqramı runtime işlədir. compiler və qalan alətlər yalnız proqram yazana lazımdır, onlar SDK-nın içindədir.',
      en: 'the runtime runs finished programs. only somebody who writes programs needs the compiler and the other tools, and those are in the SDK.',
    },
  },
  {
    kind: 'choice', id: 'inside-dll', idea: 'steps',
    question: { az: '`dotnet build` bitdi. `.dll` faylının içində nə var?', en: '`dotnet build` is done. what is inside the `.dll` file?' },
    options: [
      { az: 'IL, yəni aralıq dildə olan kod', en: 'IL, the code in the language in between' },
      { az: 'C# kodunun olduğu kimi surəti', en: 'a copy of the C# code as it was' },
      { az: 'proqramın ekrana yazdığı mətnlər', en: 'the text that the program printed' },
      { az: 'compiler-in tapdığı səhvlərin siyahısı', en: 'a list of errors the compiler found' },
    ],
    explanation: {
      az: 'build C#-ı IL-ə çevirir. proqram hələ işləməyib, ekrana da heç nə yazmayıb.',
      en: 'a build turns C# into IL. the program has not run yet, so it has not printed anything.',
    },
  },
  {
    kind: 'choice', id: 'jit', idea: 'steps',
    question: { az: 'IL nə vaxt və kim tərəfindən machine code-a çevrilir?', en: 'when is IL turned into machine code, and by whom?' },
    options: [
      { az: 'proqram işləyəndə, runtime-ın JIT compiler-i', en: 'while the program runs, by the JIT compiler of the runtime' },
      { az: 'proqram yazılanda, `Program.cs` faylı özü', en: 'while the program is written, by the file `Program.cs` itself' },
      { az: 'paket əlavə olunanda, NuGet', en: 'while a package is added, by NuGet' },
      { az: 'project yarananda, `dotnet new` əmri', en: 'while the project is created, by the command `dotnet new`' },
    ],
    explanation: {
      az: 'C# compiler IL yazır, JIT isə onu proqram işləyəndə bu kompüterin machine code-una çevirir.',
      en: 'the C# compiler writes IL, and the JIT turns it into the machine code of this computer while the program runs.',
    },
  },
  {
    kind: 'choice', id: 'using', idea: 'nuget',
    question: { az: 'internetdən kod köçürdün, birinci sətri `using CsvHelper;`. compiler bu adı tapmır. nə çatmır?', en: 'you copied code from the internet, and its first line is `using CsvHelper;`. the compiler can’t find that name. what is missing?' },
    options: [
      { az: 'paket project-ə əlavə olunmayıb', en: 'the package was not added to the project' },
      { az: '`using` faylın sonunda olmalı idi', en: '`using` should be at the end of the file' },
      { az: 'proqram əvvəlcə bir dəfə işləməlidir', en: 'the program has to run once first' },
      { az: 'kompüterdə .NET runtime yoxdur', en: 'there is no .NET runtime on the computer' },
    ],
    explanation: {
      az: '`using` heç nə yükləmir. əvvəlcə `dotnet package add CsvHelper` lazımdır.',
      en: '`using` does not download anything. `dotnet package add CsvHelper` has to come first.',
    },
  },
  {
    kind: 'choice', id: 'support', idea: 'versions',
    question: { az: 'bir .NET versiyasının dəstəyi bitdi. onunla yazılmış proqrama nə olur?', en: 'the support of a .NET version has ended. what happens to a program written with it?' },
    options: [
      { az: 'işləyir, amma təhlükəsizlik boşluqları daha düzəldilmir', en: 'it still runs, but security holes are not fixed anymore' },
      { az: 'həmin gün dayanır və bir daha açılmır', en: 'it stops on that day and never opens again' },
      { az: 'özü yeni versiyaya keçir, heç nə etmirsən', en: 'it moves to the new version by itself, you do nothing' },
      { az: 'işləyir, amma yalnız Windows kompüterlərində', en: 'it still runs, but only on Windows computers' },
    ],
    explanation: {
      az: 'dəstək düzəlişlər deməkdir. düzəliş gəlmirsə, proqram getdikcə təhlükəli olur, ona görə yeni versiyaya keçmək lazımdır.',
      en: 'support means fixes. without them a program gets less and less safe, so it should move to a newer version.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-sdk', idea: 'platform',
    question: { az: 'SDK ilə runtime arasında fərq nədir?', en: 'what is the difference between the SDK and the runtime?' },
    options: [
      { az: 'runtime hazır proqramı işlədir, SDK-da isə yazmaq üçün alətlər də var', en: 'the runtime runs finished programs, and the SDK also has the tools to write them' },
      { az: 'SDK hazır proqramı işlədir, runtime-da isə yazmaq üçün alətlər də var', en: 'the SDK runs finished programs, and the runtime also has the tools to write them' },
      { az: 'runtime Windows üçündür, SDK isə macOS və Linux üçün eyni şeydir', en: 'the runtime is for Windows, and the SDK is the same thing for macOS and Linux' },
    ],
    explanation: { az: 'SDK-nın içində compiler, `dotnet` əmri, library-lər və runtime var.', en: 'inside the SDK are the compiler, the `dotnet` command, the libraries and the runtime.' },
  },
  {
    kind: 'choice', id: 'k-il', idea: 'steps',
    question: { az: 'niyə compiler C#-ı birbaşa machine code-a yox, IL-ə çevirir?', en: 'why does the compiler turn C# into IL and not directly into machine code?' },
    options: [
      { az: 'eyni `.dll` müxtəlif kompüterlərdə işləyə bilsin deyə', en: 'so that the same `.dll` can run on different computers' },
      { az: 'proqramçı `.dll` faylını açıb rahat oxusun deyə', en: 'so that a programmer can open the `.dll` and read it easily' },
      { az: 'proqram heç bir runtime olmadan işləyə bilsin deyə', en: 'so that the program can run without any runtime' },
    ],
    explanation: { az: 'IL konkret kompüterə bağlı deyil. hər kompüterdə oranın JIT compiler-i onu öz machine code-una çevirir.', en: 'IL does not belong to one kind of computer. on every computer its JIT compiler turns it into the right machine code.' },
  },
  {
    kind: 'choice', id: 'k-run', idea: 'steps',
    question: { az: '`dotnet build` ilə `dotnet run` nə ilə fərqlənir?', en: 'how are `dotnet build` and `dotnet run` different?' },
    options: [
      { az: '`build` yalnız tərcümə edir, `run` proqramı işə də salır', en: '`build` only translates, `run` also starts the program' },
      { az: '`build` proqramı işə salır, `run` yalnız tərcümə edir', en: '`build` starts the program, `run` only translates' },
      { az: '`build` project yaradır, `run` ona paket əlavə edir', en: '`build` creates a project, `run` adds a package to it' },
    ],
    explanation: { az: '`dotnet run` lazım olanda əvvəlcə build edir, sonra proqramı işə salır.', en: '`dotnet run` builds first when that is needed, and then starts the program.' },
  },
  {
    kind: 'choice', id: 'k-lts', idea: 'versions',
    question: { az: 'LTS ilə STS versiyaları nə ilə fərqlənir?', en: 'how are LTS and STS versions different?' },
    options: [
      { az: 'dəstək müddəti ilə: LTS 3 il, STS 2 il', en: 'by how long they are supported: LTS 3 years, STS 2 years' },
      { az: 'dəstək müddəti ilə: LTS 2 il, STS 3 il', en: 'by how long they are supported: LTS 2 years, STS 3 years' },
      { az: 'qiyməti ilə: LTS pulludur, STS isə pulsuz', en: 'by their price: LTS costs money, STS is free' },
    ],
    explanation: { az: 'hər ikisi pulsuzdur. Long Term daha uzun, Standard Term daha qısa müddət deməkdir.', en: 'both are free. Long Term is the longer time, Standard Term the shorter one.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'kompüterə nə edəcəyini C# dilində yazırsan, .NET isə yazdığını tərcümə edib işə salır.',
    en: 'you write what the computer should do in C#, and .NET translates it and runs it.',
  },
  opening: {
    cast: { left: 'kamran', behind: 'nergiz', right: 'samo' },
    Props: OrderProps,
    shots: [
      { seconds: 1.8, speaker: 'kamran', text: { az: 'bir çay, zəhmət olmasa.', en: 'one tea, please.' }, moods: { samo: 'sleepy' } },
      { seconds: 1.2, moods: { kamran: 'smug', samo: 'sleepy' } },
      { seconds: 2.2, speaker: 'samo', text: { az: 'mən yalnız 0 və 1-i başa düşürəm.', en: 'i only understand 0 and 1.' }, moods: { samo: 'smug', kamran: 'shocked' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'bəs çay 0 və 1-də necə olur?!', en: 'and how do you say tea in 0 and 1?!' }, moods: { kamran: 'crying', samo: 'calm' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'narahat olma, tərcümə edirəm.', en: 'don’t worry, i’ll translate.' }, moods: { nergiz: 'smug', kamran: 'shocked' } },
      { seconds: 2, speaker: 'samo', text: { az: 'aa, çay! elə bayaqdan deyərdin.', en: 'oh, tea! why didn’t you say so?' }, moods: { samo: 'happy', kamran: 'loving', nergiz: 'happy' } },
    ],
  },
  parts: [compiler, platform, fromFileToScreen, nuget, versions],
  mistakes: [
    {
      title: { az: '`dotnet run`-ı başqa qovluqda yazmaq', en: 'running `dotnet run` in the wrong folder' },
      wrong: terminal('dotnet new console -o TeaHouse\ndotnet run', "Couldn't find a project to run."),
      right: terminal('dotnet new console -o TeaHouse\ncd TeaHouse\ndotnet run', 'Hello, World!'),
      why: {
        az: '`dotnet run` project-i olduğun qovluqda axtarır. project `TeaHouse` qovluğunun içindədir, ona görə əvvəlcə `cd` ilə ora gir. (cavablar burada qısaldılıb.)',
        en: '`dotnet run` looks for a project in the folder you are in. the project is inside `TeaHouse`, so go there with `cd` first. (the answers are shortened here.)',
      },
    },
    {
      title: { az: 'kodu dəyişib köhnə `.dll`-i işlətmək', en: 'changing the code and running the old `.dll`' },
      wrong: terminal('# Program.cs: Console.WriteLine("tea");\ndotnet bin/Debug/net10.0/TeaHouse.dll', 'Hello, World!'),
      right: terminal('# Program.cs: Console.WriteLine("tea");\ndotnet run', 'tea'),
      why: {
        az: '`.dll` özü dəyişmir, içində əvvəlki tərcümə qalır. `dotnet run` isə dəyişikliyi görür və yenidən build edir. (`#` ilə başlayan sətir əmr deyil, qeyddir.)',
        en: 'a `.dll` does not change by itself, the old translation is still in it. `dotnet run` sees the change and builds again. (the line that starts with `#` is a note, not a command.)',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'C# dil, .NET isə platformadır', en: 'C# is the language, .NET is the platform' },
      { az: 'yol belədir: C# → compiler → IL (`.dll`) → JIT → machine code', en: 'the way is: C# → compiler → IL (`.dll`) → JIT → machine code' },
      { az: 'compiler səhv tapsa, proqram heç başlamır', en: 'if the compiler finds an error, the program never starts' },
      { az: 'işlətmək üçün runtime, yazmaq üçün SDK lazımdır', en: 'you need the runtime to run programs and the SDK to write them' },
      { az: 'NuGet hazır kodu paket kimi gətirir', en: 'NuGet brings ready-made code as packages' },
      { az: 'LTS 3 il, STS 2 il dəstək alır', en: 'LTS is supported for 3 years, STS for 2' },
    ],
    example: terminal('dotnet new console -o TeaHouse\ncd TeaHouse\ndotnet run', 'Hello, World!'),
  },
  game: {
    kind: 'pairs',
    task: { az: 'kim nə iş görür? cütlərini tap.', en: 'who does what? find the pairs.' },
    pairs: [
      [same('C#'), { az: 'sənin yazdığın dil', en: 'the language you write' }],
      [same('compiler'), { az: 'C#-ı IL-ə çevirir', en: 'turns C# into IL' }],
      [same('JIT'), { az: 'IL-i machine code-a çevirir', en: 'turns IL into machine code' }],
      [same('SDK'), { az: 'proqram yazanın alət qutusu', en: 'the toolbox for writing programs' }],
      [same('NuGet'), { az: 'başqalarının paketlərini gətirir', en: 'brings packages from other people' }],
      [same('`.csproj`'), { az: 'project-in ayarları olan fayl', en: 'the file with the project settings' }],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: introduction to .NET', url: 'https://learn.microsoft.com/en-us/dotnet/core/introduction' },
    { title: 'Microsoft Learn: managed execution process (IL, JIT)', url: 'https://learn.microsoft.com/en-us/dotnet/standard/managed-execution-process' },
    { title: 'Microsoft: .NET support policy', url: 'https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core' },
    { title: 'Microsoft Learn: dotnet package add', url: 'https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-package-add' },
    { title: 'Microsoft Learn: what is NuGet', url: 'https://learn.microsoft.com/en-us/nuget/what-is-nuget' },
  ],
}
