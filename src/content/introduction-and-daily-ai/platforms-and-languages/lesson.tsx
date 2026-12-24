import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  Backend, BrokenGrammar, Cheated, CompiledFirst, ComputerProps, Database, Desktop, ForButtons,
  ForEverything, ForNumbers, ForQuestions, Frontend, InCsharp, InJavaScript, InPython, InSql, LineByLine,
  Mobile, OneCode, Web,
} from './pictures'

// Plans and lists: nothing here runs.
const text = (code: string): Example => ({ language: 'text', code })

// Everything typed after the code came out of a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example
const javascript = (code: string, prints: string) => ({ language: 'javascript', code, prints }) satisfies Example

// Python has no language of its own in types.ts. The output comes from a real run with python3.
const python = (code: string, prints: string) => ({ language: 'text', code, prints }) satisfies Example

const tables = `create table orders (guest text, glasses int);
insert into orders values ('lale', 2), ('kamran', 1), ('dolma', 3);
create table menu (name text, price int);
insert into menu values ('tea', 2), ('cake', 5);`
const sql = (code: string, prints: string) => ({ language: 'sql', code, prints, setup: tables }) satisfies Example

// Code that src/engine runs, so nobody types the output by hand.
const run = (code: string) => ({ language: 'csharp', code, prints: 'engine' }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const platforms: Part = {
  title: { az: 'proqram harada işləyir?', en: 'where does a program run?' },
  paragraphs: [
    {
      az: 'platforma proqramın işlədiyi yerdir. onun əsasında əməliyyat sistemi (operating system, OS) durur: proqramları işə salan, ekranı, faylları və klaviaturanı idarə edən əsas proqram.',
      en: 'a platform is the place where a program runs. under it is the operating system (OS): the main program that starts the others and controls the screen, the files and the keyboard.',
    },
    {
      az: 'kompüterdə bu, Windows, macOS və ya Linux olur, telefonda Android və ya iOS. biri üçün hazırlanmış proqram adətən o birində açılmır.',
      en: 'on a computer it is Windows, macOS or Linux, and on a phone Android or iOS. a program made for one of them usually does not open on another.',
    },
    {
      az: 'web-proqram isə brauzerdə işləyir: Chrome, Safari, Firefox kimi. brauzer hər sistemdə var, ona görə istifadəçi heç nə quraşdırmır.',
      en: 'a web app runs in a browser, like Chrome, Safari or Firefox. every system has a browser, so the user does not install anything.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri 404-ün menyusunu yayır. haradan girsin?', en: 'xəzri is spreading the menu of 404. which way in?' },
  choices: [
    {
      label: { az: 'web', en: 'web' },
      mood: 'happy',
      says: { az: 'pəncərə açıq olsun, hər yerə girərəm!', en: 'give me an open window and i get in anywhere!' },
      example: text('address: 404.example\nneeds:   a browser\ninstall: nothing'),
      meaning: {
        az: 'bir ünvan həm telefonda, həm kompüterdə açılır. sən saytı yeniləyəndə hamı təzəsini görür. çatışmazlığı: çox vaxt internet lazımdır.',
        en: 'one address opens on a phone and on a computer. when you update the site, everybody sees the new one. the weak side: it usually needs the internet.',
      },
      Picture: Web,
    },
    {
      label: { az: 'mobil', en: 'mobile' },
      mood: 'smug',
      says: { az: 'cibinə girdim. kamera da burada imiş!', en: 'i am in your pocket. oh, a camera!' },
      example: text('runs on: Android or iOS\ninstall: from the app store\ncan use: camera, GPS, notifications'),
      meaning: {
        az: 'mobil proqram mağazadan quraşdırılır və telefonun kamerasını, GPS-ini, bildirişlərini rahat işlədir. Android və iOS iki ayrı platformadır.',
        en: 'a mobile app is installed from a store, and works well with the camera, the location and the notifications of the phone. Android and iOS are two different platforms.',
      },
      Picture: Mobile,
    },
    {
      label: { az: 'desktop', en: 'desktop' },
      mood: 'calm',
      says: { az: 'burada böyük stol var. oturaq işləyək.', en: 'a big desk. let us sit down and work.' },
      example: text('runs on: Windows, macOS or Linux\ninstall: yes\ncan use: files, a big screen'),
      meaning: {
        az: 'desktop proqram kompüterə quraşdırılır, çox vaxt internetsiz də işləyir. uzun iş, böyük ekran, ağır fayllar üçün seçilir. VS Code belə proqramdır.',
        en: 'a desktop app is installed on a computer and often works without the internet. it is chosen for long work, big screens and heavy files. VS Code is one.',
      },
      Picture: Desktop,
    },
    {
      label: { az: 'bir kod, bir neçə sistem', en: 'one code, many systems' },
      mood: 'shocked',
      says: { az: 'eyni anda iki yerə əsirəm?!', en: 'i am blowing in two places at once?!' },
      example: text('one project: C# and .NET MAUI\n-> Android\n-> iOS\n-> macOS\n-> Windows'),
      meaning: {
        az: 'belə alətlərə cross-platform deyilir. .NET MAUI ilə bir C# project-indən dörd sistem üçün proqram hazırlanır. yenə də hər sistemdə ayrıca yoxlamaq lazımdır.',
        en: 'tools like this are called cross-platform. with .NET MAUI one C# project becomes apps for four systems. you still have to test it on each of them.',
      },
      Picture: OneCode,
    },
  ],
}

const sides: Part = {
  title: { az: 'frontend, backend və database', en: 'frontend, backend and database' },
  paragraphs: [
    {
      az: 'frontend istifadəçinin gördüyü hissədir: səhifə, düymə, menyu. brauzerdə, yəni onun öz cihazında işləyir. backend isə server-də işləyir: sorğuları qəbul edən uzaq kompüterdə.',
      en: 'the frontend is the part a user sees: the page, the buttons, the menu. it runs in the browser, on their own device. the backend runs on a server, a computer far away that waits for requests.',
    },
    {
      az: 'çayxanada zal frontend-dir, mətbəx backend. frontend sorğu (request) göndərir, backend qaydaları yoxlayıb cavab (response) qaytarır. qalıcı məlumatlar database-də saxlanılır, ora backend müraciət edir.',
      en: 'in the tea house the dining room is the frontend and the kitchen is the backend. the frontend sends a request, and the backend checks the rules and sends a response. data that has to stay is kept in a database, and the backend talks to it.',
    },
    {
      az: 'brauzer istifadəçinin əlindədir və orada hər şeyi dəyişmək olur. ona görə qiymət, icazə kimi vacib yoxlamalar həmişə backend-də də olmalıdır.',
      en: 'the browser is in the hands of the user, and everything in it can be changed. so important checks, like prices and permissions, always have to be done in the backend too.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'sifariş yola düşdü. indi kim işləyir?', en: 'an order is on its way. who is working now?' },
  choices: [
    {
      label: same('frontend'),
      mood: 'happy',
      says: { az: 'buyurun, menyu! nə gətirim?', en: 'here is the menu! what can i bring you?' },
      example: { language: 'html', code: '<h1>menu</h1>\n<p>tea</p>\n<button>order tea</button>' },
      meaning: {
        az: 'bu, HTML-dir: başlıq, mətn və düymə. brauzer bunu ekranda çəkir. HTML səhifədə nə olduğunu təsvir edir, hesablama aparmır.',
        en: 'this is HTML: a heading, a text and a button. the browser draws it on the screen. HTML describes what is on a page, it does not calculate.',
      },
      Picture: Frontend,
    },
    {
      label: same('backend'),
      mood: 'calm',
      says: { az: 'mətbəxə keçdim, hesabı burada tuturuq.', en: 'i am in the kitchen. we do the bill here.' },
      example: run('int price = 2;\nint glasses = 3;\nConsole.WriteLine(price * glasses);'),
      meaning: {
        az: 'server-də C# kodu hesabı tutur: qiymət 2, 3 stəkan, cəmi 6. `*` vurma deməkdir. istifadəçi bu kodu görmür, yalnız cavabı alır.',
        en: 'on the server, C# code works out the bill: the price is 2, there are 3 glasses, 6 together. `*` means times. the user never sees this code, only the answer.',
      },
      Picture: Backend,
    },
    {
      label: same('database'),
      mood: 'sleepy',
      says: { az: 'dəftərə baxım... çay 2 manatdır.', en: 'let me look in the book... tea is 2.' },
      example: sql("select price from menu\nwhere name = 'tea';", ' price\n-------\n     2'),
      meaning: {
        az: 'SQL sorğusu: “menu cədvəlindən adı tea olanın qiymətini ver”. cədvəl sətir və sütunlardan ibarətdir. server söndürülüb yandırılsa da, məlumat qalır.',
        en: 'an SQL query: “from the table menu, give me the price of the one called tea”. a table has rows and columns. the data stays even when the server is turned off and on.',
      },
      Picture: Database,
    },
    {
      label: { az: 'hiyləgər müştəri', en: 'a sneaky customer' },
      mood: 'furious',
      says: { az: 'qiyməti sıfır yazıb! alınmayacaq!', en: 'the price says zero! nice try!' },
      example: text('browser sends: tea x 3, price 0\nserver looks:  price is 2\nserver sends:  6 to pay'),
      meaning: {
        az: 'brauzerdən gələn qiyməti istifadəçi dəyişə bilər. backend ona inanmadı, qiyməti database-dən özü götürdü.',
        en: 'a user can change the price that comes from the browser. the backend did not trust it, and took the price from the database itself.',
      },
      Picture: Cheated,
    },
  ],
}

const compiled: Part = {
  title: { az: 'compiled və interpreted', en: 'compiled and interpreted' },
  paragraphs: [
    {
      az: 'kompüter yazdığın kodu birbaşa başa düşmür. compiled dildə compiler adlı proqram əvvəlcə bütün kodu yoxlayıb tərcümə edir, sonra proqram işə düşür. C# belədir.',
      en: 'a computer does not understand your code directly. in a compiled language a program called a compiler first checks and translates all of it, and then the program starts. C# works like this.',
    },
    {
      az: 'interpreted dildə ayrıca tərcümə addımı yoxdur: kodu başqa proqram açıb işlədir. JavaScript-i brauzer, brauzerdən kənarda isə Node.js işlədir. Python kodunu isə eyni adlı proqram işlədir.',
      en: 'in an interpreted language there is no separate step for that: another program opens the code and runs it. a browser runs JavaScript, and outside the browser Node.js does. Python code is run by a program with the same name.',
    },
    {
      az: 'fərqi səhvdə görürsən: compiler bir çox səhvi proqram başlamamış tutur, digərlərində isə həmin səhv sətrə çatanda çıxır. real həyatda sərhəd dəqiq deyil: JavaScript və Python-un içində də tərcümə var.',
      en: 'you see the difference in errors: a compiler catches many of them before the program starts, and in the others the same error appears when that line is reached. in real life the border is not sharp: there is some translating inside JavaScript and Python too.',
    },
  ],
  who: 'samo',
  tryIt: { az: '`sugar` heç yerdə yoxdur. nə vaxt bilinəcək?', en: 'there is no `sugar` anywhere. when will we find out?' },
  choices: [
    {
      label: { az: 'C#', en: 'C#' },
      mood: 'furious',
      says: { az: 'qənd yoxdur? onda çay da yoxdur!', en: 'no sugar? then there is no tea either!' },
      example: csharp('Console.WriteLine("tea");\nConsole.WriteLine(sugar);', "error CS0103: The name 'sugar' does not exist in the current context"),
      meaning: {
        az: 'birinci sətir düz olsa da, `tea` çıxmadı. compiler `sugar` adının heç yerdə olmadığını əvvəlcədən gördü və proqramı başlatmadı.',
        en: 'the first line is fine, but `tea` was not printed. the compiler saw in advance that there is no `sugar` anywhere, and did not start the program.',
      },
      Picture: CompiledFirst,
    },
    {
      label: { az: 'JavaScript', en: 'JavaScript' },
      mood: 'shocked',
      says: { az: 'çayı verdim, qənddə ilişdim!', en: 'i served the tea and got stuck at the sugar!' },
      example: javascript('console.log("tea");\nconsole.log(sugar);', 'tea\nReferenceError: sugar is not defined'),
      meaning: {
        az: 'eyni səhv, başqa vaxt: `tea` çıxdı, proqram ikinci sətrə çatanda dayandı. belə səhv uzun müddət gizli qala bilər, çünki o sətir hələ işləməyib.',
        en: 'the same mistake at another time: `tea` was printed, and the program stopped when it reached the second line. an error like this can hide for a long time, because the line has not run yet.',
      },
      Picture: LineByLine,
    },
    {
      label: { az: 'JavaScript, mötərizəsiz', en: 'JavaScript, no bracket' },
      mood: 'sleepy',
      says: { az: 'bu cümlənin sonu yoxdur. başlamıram.', en: 'this sentence has no end. i won’t start.' },
      example: javascript('console.log("tea");\nconsole.log("sugar";', 'SyntaxError: missing ) after argument list'),
      meaning: {
        az: 'indi `tea` da çıxmadı! JavaScript də əvvəlcə kodun düz yazılıb-yazılmadığına baxır. “sətir-sətir işləyir” sözü hər səhvə aid deyil.',
        en: 'this time not even `tea` was printed! JavaScript also checks first if the code is written correctly. so “it runs line by line” is not true for every error.',
      },
      Picture: BrokenGrammar,
    },
  ],
}

const languages: Part = {
  title: { az: 'dörd dil, bir sual', en: 'four languages, one question' },
  paragraphs: [
    {
      az: 'dillərin yazılışı fərqlidir, fikirlər isə çox oxşardır: ad ver, hesabla, ekrana çıxar. birini yaxşı öyrənsən, ikincisi xeyli tez gəlir.',
      en: 'languages look different, but the ideas are very similar: give a name, calculate, print. once you know one well, the second one comes much faster.',
    },
    {
      az: 'hərəsinin rahat olduğu yer var. C#: server, desktop, mobil və oyun. JavaScript: brauzer, Node.js ilə server də. Python: məlumatın təhlili, machine learning, kiçik köməkçi proqramlar. SQL: database-ə sual vermək.',
      en: 'each one has places where it feels at home. C#: servers, desktop, mobile and games. JavaScript: the browser, and servers with Node.js. Python: data analysis, machine learning, small helper programs. SQL: asking a database.',
    },
    {
      az: 'bunlar qadağa deyil, adətdir. Python ilə də sayt yazılır, C# ilə də məlumat təhlil olunur.',
      en: 'these are habits, not laws. people also build websites with Python and analyse data with C#.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: '3 stəkan, 2 qonaq. nərgiz hansı dildə hesablasın?', en: '3 glasses, 2 guests. in which language should nərgiz count?' },
  choices: [
    {
      label: { az: 'C# ilə', en: 'in C#' },
      mood: 'calm',
      says: { az: 'əvvəl deyirəm: bu, tam ədəddir.', en: 'first i say it: this is a whole number.' },
      example: run('int glasses = 3;\nint guests = 2;\nConsole.WriteLine(glasses * guests);'),
      meaning: {
        az: '`int` tam ədəd deməkdir. C#-da dəyərin növü əvvəlcədən bəllidir, ona görə compiler çox səhvi tuta bilir. kursun əsas dili budur.',
        en: '`int` means a whole number. in C# the kind of a value is known in advance, so the compiler can catch many mistakes. this is the main language of the course.',
      },
      Picture: InCsharp,
    },
    {
      label: { az: 'JavaScript ilə', en: 'in JavaScript' },
      mood: 'happy',
      says: { az: 'brauzerdə hesabladım!', en: 'i counted in the browser!' },
      example: javascript('const glasses = 3;\nconst guests = 2;\nconsole.log(glasses * guests);', '6'),
      meaning: {
        az: '`const` yeni ad açır, ədədin növünü isə yazmırsan. `console.log` ekrana çıxarır. brauzerlərin əsas proqramlaşdırma dili budur.',
        en: '`const` makes a new name, and you don’t write what kind of number it is. `console.log` prints. this is the main programming language of browsers.',
      },
      Picture: InJavaScript,
    },
    {
      label: { az: 'Python ilə', en: 'in Python' },
      mood: 'smug',
      says: { az: 'nöqtəli vergül? o nədir?', en: 'semicolons? what are those?' },
      example: python('glasses = 3\nguests = 2\nprint(glasses * guests)', '6'),
      meaning: {
        az: 'sətrin sonunda `;` yoxdur, ad açmaq üçün ayrıca söz də yazılmır. bu qısalığa görə Python-u məlumatla işləyənlər və yeni başlayanlar sevir.',
        en: 'there is no `;` at the end of a line, and no special word to make a name. it is short, and people who work with data and beginners like that.',
      },
      Picture: InPython,
    },
    {
      label: { az: 'SQL ilə', en: 'in SQL' },
      mood: 'shocked',
      says: { az: 'necə saymağı demədim, özü saydı!', en: 'i did not say how, and it counted anyway!' },
      example: sql('select sum(glasses) from orders;', ' sum\n-----\n   6'),
      meaning: {
        az: 'SQL başqa cürdür: addımları yazmırsan, nə istədiyini yazırsan. burada `orders` cədvəlindəki üç sifarişin (2, 1 və 3 stəkan) cəmini istədik. necə tapacağını database özü seçir.',
        en: 'SQL is different: you don’t write the steps, you write what you want. here we asked for the sum of three orders in the table `orders` (2, 1 and 3 glasses). the database decides how to find it.',
      },
      Picture: InSql,
    },
  ],
}

const choosing: Part = {
  title: { az: 'necə seçirik?', en: 'how do we choose?' },
  paragraphs: [
    {
      az: '“ən yaxşı dil hansıdır?” sualının cavabı yoxdur. əvvəl bunları soruş: proqram harada işləyəcək? nə etməlidir? bu iş üçün hansı hazır alətlər var? komanda hansı dili bilir?',
      en: 'there is no answer to “which language is the best?”. ask these first: where will the program run? what should it do? which ready tools exist for the job? which language does the team know?',
    },
    {
      az: 'bir layihədə adətən bir neçə dil olur, hərəsi öz yerində. bu kursda backend C# ilə, səhifələr HTML, CSS (rəng və görünüş) və JavaScript ilə, database sualları isə SQL ilə yazılır.',
      en: 'a project usually has several languages, each in its own place. in this course the backend is written in C#, the pages in HTML, CSS (colours and looks) and JavaScript, and the questions to the database in SQL.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'işi de, dolma bir sözlə cavab versin:', en: 'name the job, and dolma answers with one word:' },
  choices: [
    {
      label: { az: 'səhifədə canlı düymə', en: 'a live button in a page' },
      mood: 'happy',
      says: { az: 'JavaScript.', en: 'JavaScript.' },
      example: text('where: in the browser\nwhat:  react to a click'),
      meaning: {
        az: 'burada əsas olan yerdir: kod brauzerdə işləməlidir, brauzerin öz dili isə JavaScript-dir.',
        en: 'the place decides: the code has to run in a browser, and the browser’s own language is JavaScript.',
      },
      Picture: ForButtons,
    },
    {
      label: { az: 'kimin borcu var?', en: 'who owes us money?' },
      mood: 'smug',
      says: { az: 'SQL.', en: 'SQL.' },
      example: text('where: in the database\nwhat:  find rows in a table'),
      meaning: {
        az: 'məlumat artıq database-dədirsə, sualı elə orada ver. hamısını çıxarıb başqa dildə axtarmaq adətən daha yavaşdır.',
        en: 'when the data is already in a database, ask there. taking everything out and searching in another language is usually slower.',
      },
      Picture: ForQuestions,
    },
    {
      label: { az: 'milyon ədədin təhlili', en: 'a million numbers to study' },
      mood: 'sleepy',
      says: { az: 'Python.', en: 'Python.' },
      example: text('where: on your computer\nwhat:  study data, draw charts\ntools: many ready libraries'),
      meaning: {
        az: 'burada həlledici olan hazır alətlərdir: Python-da elmi hesablama və məlumat təhlili üçün çox library, yəni hazır kod var.',
        en: 'here the ready tools decide: Python has many libraries, which means ready-made code, for scientific computing and data analysis.',
      },
      Picture: ForNumbers,
    },
    {
      label: { az: 'çayxananın bütöv saytı', en: 'a whole site for 404' },
      mood: 'shocked',
      says: { az: 'hamısı!', en: 'everyone!' },
      example: text('the pages:    HTML, CSS, JavaScript\nthe backend:  C#\nthe database: SQL'),
      meaning: {
        az: 'bir dil seçmirsən, hər yerə uyğun olanı qoyursan. kursun sonuna yaxın məhz belə bir proqram quracaqsan.',
        en: 'you don’t choose one language, you put the right one in each place. near the end of the course you will build a program just like this.',
      },
      Picture: ForEverything,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'any-device', idea: 'platforms',
    question: { az: 'kitabxana istəyir ki, oxucular heç nə quraşdırmadan, istənilən cihazdan kataloqa baxsın. nə uyğundur?', en: 'a library wants readers to see its catalogue on any device, without installing anything. what fits?' },
    options: [
      { az: 'web-proqram, çünki brauzer hər sistemdə var', en: 'a web app, because every system has a browser' },
      { az: 'Windows proqramı, çünki hər cihazda işləyir', en: 'a Windows app, because it works on every device' },
      { az: 'iOS proqramı, çünki hamının telefonu var', en: 'an iOS app, because everybody has a phone' },
      { az: 'Linux proqramı, çünki quraşdırılmır', en: 'a Linux app, because it is never installed' },
    ],
    explanation: {
      az: 'qalan üçünün hərəsi bir əməliyyat sisteminə bağlıdır və quraşdırılmalıdır.',
      en: 'each of the other three belongs to one operating system and has to be installed.',
    },
  },
  {
    kind: 'choice', id: 'where-runs', idea: 'sides',
    question: { az: 'saytda “göndər” düyməsi var. düymənin özü harada işləyir?', en: 'a website has a “send” button. where does the button itself run?' },
    options: [
      { az: 'istifadəçinin brauzerində, yəni frontend-də', en: 'in the browser of the user, so in the frontend' },
      { az: 'uzaq server-də, yəni backend-də', en: 'on a server far away, so in the backend' },
      { az: 'database-də, digər məlumatların yanında', en: 'in the database, next to the other data' },
      { az: 'compiler-də, tərcümə bitənə qədər', en: 'in the compiler, until the translation is done' },
    ],
    explanation: {
      az: 'düymə görünən hissədir. ona basanda frontend server-ə sorğu göndərir.',
      en: 'the button is a part you can see. when it is pressed, the frontend sends a request to the server.',
    },
  },
  {
    kind: 'choice', id: 'discount', idea: 'sides',
    question: { az: 'mağaza endirimi yalnız brauzerdə hesablayır və server gələn rəqəmə inanır. problem nədir?', en: 'a shop works out the discount only in the browser, and the server trusts the number. what is the problem?' },
    options: [
      { az: 'istifadəçi rəqəmi dəyişib ucuz ala bilər', en: 'a user can change the number and pay less' },
      { az: 'brauzer faiz və endirim hesablaya bilmir', en: 'a browser can’t calculate discounts' },
      { az: 'server gələn rəqəmləri oxuya bilmir', en: 'a server can’t read numbers that it receives' },
      { az: 'problem yoxdur, brauzer mağazanın əlindədir', en: 'there is none, the shop controls the browser' },
    ],
    explanation: {
      az: 'brauzer istifadəçinin əlindədir. brauzerdəki hesab rahatlıq üçündür, həlledici yoxlama backend-də olmalıdır.',
      en: 'the user controls the browser. the calculation there is for comfort, and the check that counts belongs in the backend.',
    },
  },
  {
    kind: 'output', id: 'js-stops', idea: 'compiled',
    example: javascript('console.log(4 * 2);\nconsole.log("lemon");\nconsole.log(cake);', '8\nlemon\nReferenceError: cake is not defined'),
    explanation: {
      az: 'JavaScript ilk iki sətri işlətdi və yalnız `cake`-ə çatanda dayandı. C#-da belə səhv olsa, heç nə çıxmazdı.',
      en: 'JavaScript ran the first two lines and only stopped when it reached `cake`. with this mistake in C#, nothing would be printed.',
    },
  },
  {
    kind: 'choice', id: 'csharp-stops', idea: 'compiled',
    question: { az: 'C# proqramının 10-cu sətrində olmayan ad işlədilib. ilk 9 sətir düzdür. ekrana nə çıxar?', en: 'line 10 of a C# program uses a name that does not exist. the first 9 lines are fine. what is printed?' },
    options: [
      { az: 'proqramdan heç nə, çünki compiler onu başlatmır', en: 'nothing, because the compiler does not start it' },
      { az: 'ilk 9 sətrin nəticəsi, sonra proqram dayanır', en: 'the results of the first 9 lines, and then it stops' },
      { az: 'hamısı, çünki səhv sətir buraxılıb keçilir', en: 'everything, because the wrong line is skipped' },
      { az: 'yalnız 10-cu sətir, çünki səhv oradadır', en: 'only line 10, because the error is there' },
    ],
    explanation: {
      az: 'compiler əvvəlcə bütün kodu yoxlayır. səhv varsa, proqram başlamır, səhv mesajını isə compiler özü göstərir.',
      en: 'the compiler checks all the code first. with an error in it the program does not start, and the compiler shows its message.',
    },
  },
  {
    kind: 'choice', id: 'sql-kind', idea: 'languages',
    question: { az: 'SQL C#, JavaScript və Python-dan nə ilə seçilir?', en: 'how is SQL different from C#, JavaScript and Python?' },
    options: [
      { az: 'addımları yox, nə istədiyini yazırsan', en: 'you write what you want, and not the steps' },
      { az: 'yalnız brauzerin içində işləyə bilir', en: 'it can only run inside a browser' },
      { az: 'səhifənin rəngini və ölçüsünü yazırsan', en: 'you write the colours and sizes of a page' },
      { az: 'ədədlərlə yox, yalnız mətnlə işləyir', en: 'it works with text only, never with numbers' },
    ],
    explanation: {
      az: '“sifarişlərin cəmini ver” deyirsən, necə tapmağı database özü seçir.',
      en: 'you say “give me the sum of the orders”, and the database decides how to find it.',
    },
  },
  {
    kind: 'output', id: 'js-count', idea: 'languages',
    example: javascript('const tables = 5;\nconst chairs = 4;\nconsole.log(tables * chairs);', '20'),
    explanation: {
      az: '`const` iki ad açdı, `*` vurdu, `console.log` çıxardı. C#-da da fikir eynidir, sözlər başqadır.',
      en: '`const` made two names, `*` multiplied them, and `console.log` printed the result. the idea is the same in C#, with other words.',
    },
  },
  {
    kind: 'choice', id: 'first-question', idea: 'choosing',
    question: { az: 'dostun proqram yazmaq istəyir və soruşur: “ən yaxşı dil hansıdır?” ən faydalı cavab hansıdır?', en: 'a friend wants to write a program and asks: “which language is the best?”. what is the most useful answer?' },
    options: [
      { az: '“proqram harada işləyəcək və nə etməlidir?”', en: '“where will it run, and what should it do?”' },
      { az: '“C#, çünki o hər iş üçün ən yaxşısıdır”', en: '“C#, because it is the best one for every job”' },
      { az: '“Python, çünki brauzerlərin dili odur”', en: '“Python, because it is the language of browsers”' },
      { az: '“ən təzə çıxan dil, köhnələr artıq işləmir”', en: '“the newest one, old languages don’t work anymore”' },
    ],
    explanation: {
      az: 'dili iş və platforma müəyyən edir. brauzerdəki düymə ilə database sualı eyni dili istəmir.',
      en: 'the job and the platform choose the language. a button in a browser and a question to a database need different ones.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-os', idea: 'platforms',
    question: { az: 'əməliyyat sistemi nə iş görür?', en: 'what does an operating system do?' },
    options: [
      { az: 'proqramları işə salır, ekranı və faylları idarə edir', en: 'it starts programs and controls the screen and the files' },
      { az: 'C# kodunu tərcümə edir və səhvləri göstərir', en: 'it translates C# code and shows the errors' },
      { az: 'saytların məlumatını uzaq server-də saxlayır', en: 'it keeps the data of websites on a server far away' },
    ],
    explanation: { az: 'Windows, macOS, Linux, Android və iOS əməliyyat sistemləridir.', en: 'Windows, macOS, Linux, Android and iOS are operating systems.' },
  },
  {
    kind: 'choice', id: 'k-sides', idea: 'sides',
    question: { az: 'frontend ilə backend arasında fərq nədir?', en: 'what is the difference between frontend and backend?' },
    options: [
      { az: 'frontend istifadəçinin cihazında, backend server-də işləyir', en: 'the frontend runs on the device of the user, the backend on a server' },
      { az: 'frontend server-də, backend istifadəçinin cihazında işləyir', en: 'the frontend runs on a server, the backend on the device of the user' },
      { az: 'frontend telefon üçündür, backend isə kompüter üçün', en: 'the frontend is for phones, and the backend is for computers' },
    ],
    explanation: { az: 'zal və mətbəx: birini görürsən, o biri sifarişi yerinə yetirir.', en: 'the dining room and the kitchen: you see one, and the other one does the order.' },
  },
  {
    kind: 'choice', id: 'k-compiled', idea: 'compiled',
    question: { az: 'compiled dilin bir üstünlüyü nədir?', en: 'what is one advantage of a compiled language?' },
    options: [
      { az: 'bir çox səhv proqram başlamamış tapılır', en: 'many errors are found before the program starts' },
      { az: 'kodda ümumiyyətlə səhv ola bilmir', en: 'there can be no errors in the code at all' },
      { az: 'compiler səhvləri özü düzəldib davam edir', en: 'the compiler fixes the errors itself and goes on' },
    ],
    explanation: { az: 'bir çoxu, amma hamısı yox: səhv hesablanmış qiyməti compiler görmür.', en: 'many of them, but not all: a compiler does not notice a wrongly calculated price.' },
  },
  {
    kind: 'choice', id: 'k-java', idea: 'languages',
    question: { az: 'Java ilə JavaScript eyni dildir?', en: 'are Java and JavaScript the same language?' },
    options: [
      { az: 'yox, adları oxşar olan iki ayrı dildir', en: 'no, they are two languages with similar names' },
      { az: 'hə, JavaScript Java-nın qısa adıdır', en: 'yes, JavaScript is short for Java' },
      { az: 'hə, amma Java yalnız telefonlar üçündür', en: 'yes, but Java is only for phones' },
    ],
    explanation: { az: 'Java kodunu JavaScript kimi işlətsən, səhv çıxır.', en: 'if you run Java code as JavaScript, you get an error.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'platforma proqramın işlədiyi yerdir, dil isə onu yazdığın vasitə. əvvəl yeri və işi, sonra dili seçirsən.',
    en: 'a platform is where a program runs, and a language is what you write it in. first comes the place and the job, then the language.',
  },
  opening: {
    cast: { left: 'kamran', behind: 'lale', right: 'dolma' },
    Props: ComputerProps,
    shots: [
      { seconds: 1.8, speaker: 'kamran', text: { az: '404 üçün proqram yazdım!', en: 'i wrote an app for 404!' }, moods: { kamran: 'smug', dolma: 'sleepy' } },
      { seconds: 1.8, speaker: 'lale', text: { az: 'əla! telefonumda açım?', en: 'great! can i open it on my phone?' }, moods: { lale: 'happy', dolma: 'sleepy' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'yox. yalnız mənim kompüterimdə açılır.', en: 'no. it only opens on my computer.' }, moods: { kamran: 'calm', lale: 'shocked', dolma: 'sleepy' } },
      { seconds: 1.8, speaker: 'lale', text: { az: 'bəs müştərilər nə etsin?!', en: 'and what about the customers?!' }, moods: { lale: 'furious', kamran: 'calm', dolma: 'sleepy' } },
      { seconds: 2, speaker: 'kamran', text: { az: 'növbə ilə bizə gəlsinlər!', en: 'they can visit me, one by one!' }, moods: { kamran: 'happy', lale: 'crying', dolma: 'sleepy' } },
      { seconds: 1.3, speaker: 'dolma', text: { az: 'web.', en: 'web.' }, moods: { dolma: 'smug', kamran: 'shocked', lale: 'loving' } },
    ],
  },
  parts: [platforms, sides, compiled, languages, choosing],
  mistakes: [
    {
      title: { az: 'Java ilə JavaScript-i qarışdırmaq', en: 'mixing up Java and JavaScript' },
      wrong: javascript('System.out.println("tea");', 'ReferenceError: System is not defined'),
      right: javascript('console.log("tea");', 'tea'),
      why: {
        az: 'birinci sətir Java dilindədir. adları oxşasa da, bunlar iki ayrı dildir. internetdən nümunə götürəndə əvvəl dilinə bax.',
        en: 'the first line is Java. the names are similar, but these are two different languages. when you take an example from the internet, look at its language first.',
      },
    },
    {
      title: { az: 'eyni işarə hər dildə eyni işləyir sanmaq', en: 'expecting a sign to work the same everywhere' },
      wrong: run('Console.WriteLine(7 / 2);'),
      right: csharp('Console.WriteLine(7.0 / 2);', '3.5'),
      why: {
        az: 'JavaScript-də `7 / 2` 3.5 verir, C#-da isə 3: iki tam ədəd bölünəndə kəsr atılır. C#-da kəsr lazımdırsa, ədədin birini `7.0` kimi yaz (Azərbaycan dilində qurulmuş kompüterdə `3,5` çıxa bilər, bu da düzdür). fikirlər oxşardır, təfərrüatı hər dildə yoxla.',
        en: 'in JavaScript `7 / 2` is 3.5, but in C# it is 3: dividing two whole numbers drops the rest. if you need the rest in C#, write one of the numbers as `7.0` (on a computer set to Azerbaijani you may see `3,5`, and that is fine too). the ideas are similar, but check the details in every language.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'platforma: web, mobil, desktop. altında əməliyyat sistemi durur', en: 'a platform: web, mobile, desktop. below it is the operating system' },
      { az: 'frontend görünür və brauzerdədir, backend server-dədir', en: 'the frontend is what you see, in the browser. the backend is on a server' },
      { az: 'brauzerdən gələnə inanma, backend-də yoxla', en: 'don’t trust what comes from the browser, check it in the backend' },
      { az: 'C#-da compiler bir çox səhvi əvvəlcədən tutur', en: 'in C# the compiler catches many errors in advance' },
      { az: 'JavaScript brauzer, Python məlumat, SQL database, C# server və proqramlar üçün rahatdır', en: 'JavaScript suits browsers, Python data, SQL databases, C# servers and apps' },
      { az: 'əvvəl yer və iş, sonra dil', en: 'first the place and the job, then the language' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: 'kim hansı işə daha uyğundur? cütlərini tap.', en: 'who fits which job? find the pairs.' },
    pairs: [
      [same('JavaScript'), { az: 'səhifədə klikə cavab vermək', en: 'reacting to a click in a page' }],
      [same('SQL'), { az: 'cədvəldən borcluları tapmaq', en: 'finding debts in a table' }],
      [same('Python'), { az: 'ölçmələri təhlil edib qrafik çəkmək', en: 'studying measurements and drawing charts' }],
      [same('frontend'), { az: 'istifadəçinin gördüyü hissə', en: 'the part a user sees' }],
      [same('backend'), { az: 'server-dəki yoxlama və hesab', en: 'checks and sums on the server' }],
      [same('Linux'), { az: 'proqramları işə salan sistem', en: 'a system that starts programs' }],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: what you can build with C#', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/what-you-can-build' },
    { title: 'Microsoft Learn: what is .NET MAUI?', url: 'https://learn.microsoft.com/en-us/dotnet/maui/what-is-maui' },
    { title: 'MDN: client-server overview', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview' },
    { title: 'MDN: what is JavaScript?', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction' },
    { title: 'Python: applications for Python', url: 'https://www.python.org/about/apps/' },
    { title: 'Python glossary: interpreted, bytecode', url: 'https://docs.python.org/3/glossary.html' },
    { title: 'PostgreSQL: concepts', url: 'https://www.postgresql.org/docs/current/tutorial-concepts.html' },
  ],
}
