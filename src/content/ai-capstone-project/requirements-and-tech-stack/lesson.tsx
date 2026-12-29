import type { Lesson, Part, Question } from '../../types'
import { csharp, paper, same } from '../doorman'
import { worksheet } from '../Worksheet'
import {
  AiAsleep, DoneWhen, GoodTeaProps, JustFast, NoReason, NutsStory, OneFile, OnlyATool, OnlyLale, ReasonNextToTool, RightEdge, ShinyThings,
  SmallMenu, TableStory, TenSeconds, WorksWell, WrongEdge,
} from './pictures'

// ---- part 1 ----

const stories: Part = {
  title: { az: 'user story: kim, nə, niyə', en: 'a user story: who, what, why' },
  paragraphs: [
    {
      az: 'requirement, yəni tələb proqramın nə etməli olduğunu deyir. onu istifadəçinin gözü ilə yazmağın sadə yolu user story-dir: kim, nə istəyir, niyə istəyir. ingiliscə şablonu belədir: `as a… i want to… so that…`.',
      en: 'a requirement says what the program has to do. a simple way to write it through the eyes of the user is a user story: who wants what, and why. the usual pattern is `as a… i want to… so that…`.',
    },
    {
      az: 'ən vacib hissə “niyə”-dir. səbəbi yazmaqda çətinlik çəkirsənsə, bəlkə bu imkan heç lazım deyil. səbəb həm də başqa həll yolu tapmağa kömək edir.',
      en: 'the “why” matters most. if you struggle to write the reason, maybe you don’t need the feature. a reason also helps you find another solution.',
    },
    {
      az: 'story-də alət adı olmur: “database lazımdır” yox, “masam yadda qalsın”. birincisi həlldir, ikincisi tələb. `Doorman`-ın MVP-sindəki dörd iş üçün dörd story yazırıq. dördüncüsü lalənindir: günün siyahısını görür və ləğv olunan rezervasiyanı (booking) silir ki, masa boş qalmasın.',
      en: 'a story doesn’t name tools: it says “my table should be remembered” and not “we need a database”. the second is a solution, the first is a requirement. for the four jobs in the MVP of `Doorman` we write four stories. the fourth one is lalə’s: she sees the list of the day and deletes a cancelled booking, so that the table doesn’t stay empty.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz kartlara story yazır. hansı kart işə yarayır?', en: 'nərgiz writes stories on cards. which card is any use?' },
  choices: [
    {
      label: { az: '“Redis lazımdır”', en: '“we need Redis”' },
      mood: 'sleepy',
      says: { az: 'Redis kimdir? masa yazdırıb?', en: 'who is Redis? did they book a table?' },
      example: paper('story ?\nwe need Redis.'),
      meaning: {
        az: 'bu, həllin adıdır. kimə və niyə lazım olduğu yazılmayıb, ona görə bitdiyini də yoxlamaq olmaz. (Redis məlumatı yaddaşda saxlayan ayrıca proqramdır.)',
        en: 'this is the name of a solution. it doesn’t say who needs it or why, so nobody can check when it is done. (Redis is a separate program that keeps data in memory.)',
      },
      Picture: OnlyATool,
    },
    {
      label: { az: 'menyuya sual', en: 'a question to the menu' },
      mood: 'happy',
      says: { az: 'kim: qonaq. niyə: gözləmək istəmir. aydındır.', en: 'who: a guest. why: no waiting. clear.' },
      example: paper('story 2\nas a guest\ni want to ask the menu in my own words\nso that i can order without waiting\nfor lale.'),
      meaning: {
        az: 'qonaq öz sözləri ilə soruşmaq istəyir ki, laləni gözləmədən sifariş versin. AI sözü yoxdur: bu story-ni başqa yolla da həll etmək olar, qərarı sonra veririk.',
        en: 'the guest wants to ask in their own words, to order without waiting for lalə. the word AI is not in there: the story could be solved in another way too, and we decide that later.',
      },
      Picture: NutsStory,
    },
    {
      label: { az: 'masa rezerv etmək', en: 'booking a table' },
      mood: 'calm',
      says: { az: 'üç nəfər, saat yeddi. yazdım.', en: 'three people, seven o’clock. noted.' },
      example: paper('story 3\nas a guest\ni want to book a table for one hour\nso that i do not walk to 404 for nothing.'),
      meaning: {
        az: 'səbəb: boş yerə gəlməmək. deməli, qonağa “rezerv olundu” sözü və masanın nömrəsi lazımdır. səbəb olmasa, bunu asanlıqla unudardıq.',
        en: 'the reason: not walking there for nothing. so the guest needs to see “booked” and the number of the table. without the reason we could easily forget that.',
      },
      Picture: TableStory,
    },
    {
      label: { az: '“niyə”-siz kart', en: 'a card without a “why”' },
      mood: 'shocked',
      says: { az: 'hər stəkana ulduz. niyə? “qəşəngdir”.', en: 'stars for every glass. why? “it’s pretty”.' },
      example: paper('story 5\nas a guest\ni want to rate every glass of tea\nso that ...'),
      meaning: {
        az: 'qonaq stəkana niyə qiymət versin? səbəbi tapa bilmirik, ona görə kart “sonra” siyahısına gedir.',
        en: 'why would a guest rate a glass? we can’t find a reason, so the card goes onto the “later” list.',
      },
      Picture: NoReason,
    },
  ],
}

// ---- part 2 ----

const canBook = (rule: string) =>
  `Console.WriteLine(" 9: " + CanBook(9));\nConsole.WriteLine("10: " + CanBook(10));\nConsole.WriteLine("21: " + CanBook(21));\nConsole.WriteLine("22: " + CanBook(22));\n\nbool CanBook(int hour) =>\n    ${rule};`

const criteria: Part = {
  title: { az: 'nə vaxt hazırdır?', en: 'when is it done?' },
  paragraphs: [
    {
      az: '“yaxşı işləsin” hər kəs üçün başqa şeydir. ona görə hər story-yə bir neçə acceptance criteria yazılır: “bu olanda hazırdır” siyahısı. hər sətri “hə” və ya “yox” ilə yoxlamaq olmalıdır.',
      en: '“it should work well” means something else to everybody. so every story gets a few acceptance criteria: a list of “it is done when…”. for each line the answer must be yes or no.',
    },
    {
      az: 'yaxşı sətirdə rəqəm və misal olur, xüsusən sərhəddə. 404 saat 22-də bağlanır, masa bir saatlıqdır. deməli, sonuncu masa 21-dədir: 21 yazılır, 22 rədd edilir.',
      en: 'a good line has a number and an example, above all at the edges. 404 closes at 22, and a table is booked for one hour. so the last booking is at 21: 21 is saved and 22 is refused.',
    },
    {
      az: 'nəyin alınmamalı olduğunu da yaz: “7 nəfər rədd edilir, çünki ən böyük masa 6 nəfərlikdir”. bu sətirlər sonra testlərə çevriləcək.',
      en: 'write down what must not work too: “7 people are refused, because our biggest table has 6 seats”. later these lines become your tests.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran “hazırdır” sözünə inanmır. ona nə göstərək?', en: 'kamran doesn’t trust the word “done”. what do we show him?' },
  choices: [
    {
      label: { az: '“yaxşı işləyir”', en: '“it works well”' },
      mood: 'furious',
      says: { az: 'yaxşı? kimin dilində yaxşı?', en: 'well? in whose language?' },
      example: paper('booking is done when\n- it works well\n- it is easy to use'),
      meaning: {
        az: 'bu iki sətri yoxlamaq olmur: biri “hə” deyər, o biri “yox”. mübahisə iş bitəndən sonraya qalır.',
        en: 'nobody can check these two lines: one person says yes, another one no. the argument is only moved to the end.',
      },
      Picture: WorksWell,
    },
    {
      label: { az: 'yoxlama siyahısı', en: 'a list to check' },
      mood: 'happy',
      says: { az: 'hə, hə, hə. imzalayıram.', en: 'yes, yes, yes. i’ll sign that.' },
      example: paper('booking is done when\n- hours 10 to 21 are saved, 22 is refused\n- 1 to 6 people are saved, 7 are refused\n- one table has one booking per hour\n- a day or hour in the past\n  is refused\n- the guest sees the number of the table'),
      meaning: {
        az: 'saat 10-21, 1-6 nəfər, bir masaya bir saatda bir qonaq, keçmiş günə və saata yox, sonda masanın nömrəsi. hər sətrin cavabı “hə” və ya “yox”-dur.',
        en: 'hours 10 to 21, 1 to 6 people, one booking per table and hour, no day or hour in the past, and the number of the table at the end. every line has a yes or a no.',
      },
      Picture: DoneWhen,
    },
    {
      label: { az: 'saat qaydası kodda', en: 'the rule for hours in code' },
      mood: 'smug',
      says: { az: '9 yalan danışır, 21 doğru. ifadələr uyğundur.', en: '9 is out, 21 is in. the statements match.' },
      example: csharp(canBook('hour >= 10 && hour <= 21'), ' 9: False\n10: True\n21: True\n22: False'),
      meaning: {
        az: 'siyahıdakı birinci sətir burada dörd yoxlama oldu: hər sərhədin iki tərəfi. nəticə siyahı ilə üst-üstə düşür.',
        en: 'the first line of the list has become four checks here: both sides of each edge. the output agrees with the list.',
      },
      Picture: RightEdge,
    },
    {
      label: same('`hour <= 22`'),
      mood: 'shocked',
      says: { az: 'saat 22! qapı bağlı, qonaq içəridə!', en: '22 o’clock! the door is shut, the guest inside!' },
      example: csharp(canBook('hour >= 10 && hour <= 22'), ' 9: False\n10: True\n21: True\n22: True'),
      meaning: {
        az: 'kod xətasız işləyir, amma 22 üçün `True` deyir. “22 rədd edilir” sətri olmasaydı, bu səhvi bağlı qapının qabağında qalan qonaq tapardı.',
        en: 'the code runs without an error, but it says `True` for 22. without the line “22 is refused”, a guest in front of a closed door would have found this bug.',
      },
      Picture: WrongEdge,
    },
  ],
}

// ---- part 3 ----

const quality: Part = {
  title: { az: 'nə etməsi yox, necə etməsi', en: 'not what it does, but how well' },
  paragraphs: [
    {
      az: 'story-lər proqramın nə etdiyini deyir (functional tələblər). bir də non-functional tələblər var: nə qədər tez, kim görə bilər, bir hissə işləməsə nə olur, neçəyə başa gəlir.',
      en: 'stories say what the program does (functional requirements). then there are non-functional requirements: how fast, who may see it, what happens when a piece fails, what it costs.',
    },
    {
      az: 'bunlar da ölçülən olsun. “sürətli” yox, “10 saniyəyə cavab gəlməsə, üzr istəyir və laləni göstərir”. “təhlükəsiz” yox, “qonaqların siyahısını yalnız login olan lalə görür”.',
      en: 'make these measurable too. not “fast”, but “after 10 seconds without an answer it says sorry and points to lalə”. not “safe”, but “only lalə, logged in, sees the list of guests”.',
    },
    {
      az: 'AI olan layihədə üç sualı mütləq ver. AI susanda nə qalır? bir günə ən çoxu neçə sual pulu ödəyirik? qonağın yazdığı mətn hara gedir? bizdə: menyu və masa AI-sız da işləyir, gündə ən çoxu 100 sual, sual isə AI şirkətinin serverinə gedir və səhifə bunu qonağa deyir.',
      en: 'a project with AI always needs three more questions. what is left when the AI is silent? how many questions a day do we pay for at most? where does the text of the guest go? ours: the menu and the booking work without the AI, at most 100 questions a day, and the question goes to a server of the AI company, which the page tells the guest.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri `Doorman`-ı sınayır. nə etsin?', en: 'xəzri puts `Doorman` to the test. what should he try?' },
  choices: [
    {
      label: { az: '“sürətli və təhlükəsiz”', en: '“fast and safe”' },
      mood: 'happy',
      says: { az: 'məndən sürətli? ölç, görək! vıyyy!', en: 'faster than me? go on, measure it! whoosh!' },
      example: paper('Doorman is fast and safe.'),
      meaning: {
        az: 'heç nə ölçülmür: nədən sürətli, kimdən təhlükəsiz? bu cümlə ilə nə test yazmaq olar, nə də alət seçmək.',
        en: 'nothing can be measured: faster than what, safe from whom? you can’t write a test from this sentence and can’t choose a tool with it.',
      },
      Picture: JustFast,
    },
    {
      label: { az: 'cavabı gecikdir', en: 'delay the answer' },
      mood: 'smug',
      says: { az: 'cavabı tutub saxladım! on saniyə… oy.', en: 'i held the answer back! ten seconds… oh.' },
      example: paper('Q1  after 10 seconds without an answer:\n    "sorry, please ask lale"'),
      meaning: {
        az: 'qonaq fırlanan işarəyə baxıb qalmır. rəqəm yazılıb, deməli “dayanıqlıq” dərsindəki timeout-un ölçüsü də hazırdır.',
        en: 'the guest is not left staring at a spinner. there is a number, so the size of the timeout from the lesson “resilience” is decided too.',
      },
      Picture: TenSeconds,
    },
    {
      label: { az: 'siyahını oxu', en: 'read the list' },
      mood: 'furious',
      says: { az: 'kim gəlir, bilmək istəyirəm! qapı niyə bağlıdır?!', en: 'i want to know who is coming! why is it locked?!' },
      example: paper('Q2  the list of tonight shows names.\n    only lale sees it, after login.'),
      meaning: {
        az: 'qonağın adı, günü və saatı şəxsi məlumatdır. tələb indi yazılıb, ona görə login-i planın əvvəlindən nəzərə alırıq.',
        en: 'the name, the day and the hour of a guest are personal data. the requirement is written down now, so the login is in the plan from the start.',
      },
      Picture: OnlyLale,
    },
    {
      label: { az: 'AI-ı üfür, getsin', en: 'blow the AI away' },
      mood: 'shocked',
      says: { az: 'AI-ı apardım! menyu yenə açılır?!', en: 'i took the AI! and the menu still opens?!' },
      example: paper('Q3  without the AI, the menu and the\n    booking still work.\nQ4  at most 100 questions a day.'),
      meaning: {
        az: 'AI kənar xidmətdir və bəzən cavab vermir. bu tələb arxitekturaya da təsir edir: menyu səhifəsi AI-ı gözləməməlidir. hədd isə xərci saxlayır.',
        en: 'the AI is an outside service, and sometimes it does not answer. this requirement shapes the architecture too: the menu page must not wait for the AI. the limit keeps the cost down.',
      },
      Picture: AiAsleep,
    },
  ],
}

// ---- part 4 ----

const menuSize = 'var menu = new List<string>\n{\n    "black tea, 2: strong, with lemon",\n    "mint tea, 3: no caffeine",\n    "saffron tea, 4: sweet, with honey",\n    "apple cake, 5: walnuts inside",\n    "pakhlava, 4: walnuts and honey",\n    "quince jam, 2: no nuts"\n};\nint letters = menu.Sum(line => line.Length);\nConsole.WriteLine(menu.Count + " lines");\nConsole.WriteLine(letters + " characters");'

const stack: Part = {
  title: { az: 'tech stack: hər alətin bir səbəbi', en: 'the tech stack: a reason for every tool' },
  paragraphs: [
    {
      az: 'tech stack layihədə işlətdiyin dillərin, framework-lərin və xidmətlərin siyahısıdır. o, tələblərdən sonra gəlir. hər alətin yanında bir tələb dursun: göstərə bilmirsənsə, alət hələ lazım deyil.',
      en: 'a tech stack is the list of languages, frameworks and services that a project uses. it comes after the requirements. every tool gets a requirement next to it: if you can’t point to one, you don’t need the tool yet.',
    },
    {
      az: 'iki tanış alətdən ikisi də tələbə cavab verirsə, bildiyini götür: vaxtın layihəyə qalsın. yeni bir şey öyrənmək istəyirsənsə, bir dənə seç, hamısını birdən yox.',
      en: 'if two tools both do the job, take the one you know and keep your time for the project. if you want to learn something new, choose one new thing and not all of them at once.',
    },
    {
      az: 'versiyanı AI-dan soruşma, rəsmi səhifədə bax: model köhnə versiyanı yaza bilər. .NET-in dəstək səhifəsinə görə, .NET 10 LTS-dir (uzun müddət dəstəklənən versiya) və 14 noyabr 2028-ə kimi yenilənəcək. bu səhifəni dərsin sonunda tapacaqsan.',
      en: 'don’t take versions from an AI, look at the official page: a model may name an old one. according to the support page of .NET, .NET 10 is an LTS version (long term support) and gets updates until november 14, 2028. you find that page at the end of the lesson.',
    },
    {
      az: '`Doorman` bir çayxana üçündür, ona görə database-i SQLite-dır: ayrıca server yox, bir fayl. SQLite-ın öz səhifəsi də onu az və orta gedişli saytların çoxu üçün uyğun sayır. çox server eyni database-ə yazacaqsa, PostgreSQL kimi ayrıca database serveri seçilir.',
      en: '`Doorman` is for one tea house, so its database is SQLite: one file and no separate server. the page of SQLite itself calls it a good fit for most sites with low to medium traffic. if many servers have to write to the same database, you choose a separate database server, like PostgreSQL.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo hər alətdən soruşur: “sən niyə buradasan?”', en: 'samo asks every tool: “why are you here?”' },
  choices: [
    {
      label: { az: '`Doorman`-ın siyahısı', en: 'the list for `Doorman`' },
      mood: 'calm',
      says: { az: 'hərəsinin bir işi var. mənim kimi.', en: 'each of them has a job. like me.' },
      example: paper('C#, ASP.NET Core 10\n  the pages and the API\nEF Core 10, SQLite\n  bookings are saved\nHTML, CSS, JavaScript\n  three small pages\none AI API\n  free questions\nASP.NET Core Identity\n  only lale sees names\nxUnit\n  the rules are tested'),
      meaning: {
        az: 'üstdə alət, altında səbəb. hamısını kursdan tanıyırsan. AI API-ni bir interface-in arxasında saxlayacağıq ki, şirkəti sonra dəyişmək olsun.',
        en: 'the tool first, its reason under it. you know all of them from the course. the AI API will stand behind an interface, so that we can change the company later.',
      },
      Picture: ReasonNextToTool,
    },
    {
      label: { az: 'niyə SQLite?', en: 'why SQLite?' },
      mood: 'loving',
      says: { az: 'bir fayl. bir ev. rahatlıq.', en: 'one file. one house. peace.' },
      example: paper('decision: SQLite\nneeded for: story 3, bookings are saved\nwhy:        one house, one server, one file\nnot chosen: PostgreSQL, a second server\n            to look after\nchange it:  when a second server comes'),
      meaning: {
        az: 'qərarın yanında nəyi seçmədiyimiz və nə vaxt fikrimizi dəyişəcəyimiz də yazılıb. EF Core kodun çoxunu qoruyur, amma başqa database-ə keçəndə migration-ları və sorğuları yenə yoxlamaq lazımdır.',
        en: 'next to the decision stand the option we did not take and the moment when we would change our mind. EF Core protects most of the code, but moving to another database still means checking the migrations and the queries.',
      },
      Picture: OneFile,
    },
    {
      label: { az: 'vector database lazımdır?', en: 'do we need a vector database?' },
      mood: 'smug',
      says: { az: 'altı sətir üçün anbar? cibimə sığır.', en: 'a warehouse for six lines? they fit in my pocket.' },
      example: csharp(menuSize, '6 lines\n170 characters'),
      meaning: {
        az: '`Sum` sətirlərin uzunluğunu toplayır. bütün menyu bir mesaja rahat sığır, axtarışa ehtiyac yoxdur. minlərlə səhifə olsaydı, “vector database-lərlə iş” dərsinə qayıdardıq.',
        en: '`Sum` adds up the lengths of the lines. the whole menu fits easily into one message, so there is nothing to search for. with thousands of pages we would go back to the lesson “working with vector databases”.',
      },
      Picture: SmallMenu,
    },
    {
      label: { az: '“böyüklər belə edir”', en: '“the big ones do it”' },
      mood: 'furious',
      says: { az: 'beş server? dörd masaya? fışşş!', en: 'five servers? for four tables? fsssh!' },
      example: paper('5 microservices   ?\n3 databases       ?\na message queue   ?\nKubernetes        ?'),
      meaning: {
        az: 'sağ tərəf boşdur: heç bir tələb bunları istəmir. hər yeni alət qurulmalı, öyrənilməli və qorunmalıdır, bu da layihənin vaxtından gedir.',
        en: 'the right side is empty: no requirement asks for any of this. every extra tool has to be set up, learned and looked after, and that time is taken from your project.',
      },
      Picture: ShinyThings,
    },
  ],
}

// ---- part 5 ----

const yourTurn = worksheet({
  title: { az: 'sənin tələblərin', en: 'your requirements' },
  paragraphs: [
    {
      az: 'birinci versiyandakı ən vacib işi götür və bir story yaz. AI alətindən kod yox, sual istə: onun ən faydalı işi burada unutduğun sərhəd hallarını xatırlatmaqdır.',
      en: 'take the most important job of your version 1 and write one story. ask the AI tool for questions and not for code: here it helps most by reminding you of the edge cases you forgot.',
    },
    {
      az: 'cavab qayda uydura bilər. sənin evinin qaydalarını (saat, say, kim görür) yalnız sən və istifadəçin bilir.',
      en: 'its answer may invent rules. only you and your user know the rules of your house: the hours, the numbers, who may see what.',
    },
  ],
  who: 'dolma',
  says: { az: '“niyə.”', en: '“why.”' },
  questions: [
    { label: { az: 'kim?', en: 'who?' }, ours: { az: '404-ün qonağı', en: 'a guest of 404' } },
    { label: { az: 'nə istəyir?', en: 'what do they want?' }, ours: { az: 'bir saatlıq masa rezerv etmək', en: 'to book a table for one hour' } },
    { label: { az: 'niyə?', en: 'why?' }, ours: { az: 'boş yerə gəlməmək üçün', en: 'so that they don’t walk there for nothing' } },
    {
      label: { az: 'bildiyin qaydalar və rəqəmlər', en: 'the rules and numbers you know' },
      ours: { az: 'saat 10-21, 1-6 nəfər, bir masaya bir saatda bir qonaq', en: 'hours 10 to 21, 1 to 6 people, one booking per table and hour' },
    },
    {
      label: { az: 'istifadə edəcəyin alətlər', en: 'the tools you want to use' },
      ours: { az: 'ASP.NET Core 10, EF Core, SQLite', en: 'ASP.NET Core 10, EF Core, SQLite' },
    },
  ],
  prompt: {
    az: 'layihəm üçün tələb yazıram.\nuser story: {0} istəyir: {1}. səbəb: {2}.\nbildiyim qaydalar: {3}\nalətlər: {4}\n\nkod yazma. bunları et:\n1. bu story üçün ən çoxu 6 acceptance criteria yaz. hər birinə “hə” və ya “yox” demək mümkün olsun.\n2. sərhəd hallarını ayrıca sadala.\n3. mənim yazmadığım qaydanı uydurma, onu sual kimi yaz.\n4. alətlərdən hansının bu story-yə lazım olmadığını de.',
    en: 'i am writing requirements for my project.\nuser story: {0} wants: {1}. the reason: {2}.\nrules i know: {3}\ntools: {4}\n\ndo not write code. do this:\n1. write at most 6 acceptance criteria for this story. it must be possible to answer each one with yes or no.\n2. list the edge cases separately.\n3. do not invent a rule that i did not write, ask it as a question.\n4. tell me which of the tools this story does not need.',
  },
  checks: [
    { az: 'hər sətrə “hə” və ya “yox” deyə bilirəm', en: 'i can answer every line with yes or no' },
    { az: 'içində mənim demədiyim rəqəm yoxdur, varsa, istifadəçidən soruşdum', en: 'there is no number i did not give, or i asked my user about it' },
    { az: 'sərhədin iki tərəfi də var (bizdə 21 və 22)', en: 'both sides of each edge are there (ours: 21 and 22)' },
    { az: 'versiyaları AI-ın cavabından yox, rəsmi səhifədən götürdüm', en: 'i took versions from the official page and not from the answer' },
  ],
})

// ---- questions ----

const seats = 'Console.WriteLine(Fits(0));\nConsole.WriteLine(Fits(6));\nConsole.WriteLine(Fits(7));\n\nbool Fits(int people) =>\n    people >= 1 && people <= 6;'
const delivery = 'Console.WriteLine(IsFree(19));\nConsole.WriteLine(IsFree(20));\nConsole.WriteLine(IsFree(21));\n\n// Requirement: delivery is free from 20 manat.\nbool IsFree(int total) => total > 20;'

const quiz: Question[] = [
  {
    kind: 'choice', id: 'whole-story', idea: 'story',
    question: { az: 'hansı kartda kim, nə və niyə, üçü də var?', en: 'which card has all three: who, what and why?' },
    options: [
      { az: 'samo suyun azaldığını bilmək istəyir ki, vaxtında doldursun', en: 'samo wants to know when water runs low, to refill in time' },
      { az: 'səhifəyə böyük yaşıl düymə və yanına axtarış qutusu qoyaq', en: 'let’s put a big green button and a search box on the page' },
      { az: 'proqram suyun səviyyəsini hər saat database-ə yazmalıdır', en: 'the program must save the water level to a database every hour' },
      { az: 'noxud rəngli qrafiklər və yeni bir səhifə istəyir', en: 'noxud wants colourful charts and one more page' },
    ],
    explanation: {
      az: 'samo, suyun azaldığını bilmək, vaxtında doldurmaq. noxudun kartında səbəb yoxdur, o biri ikisində isə adam da yoxdur.',
      en: 'samo, knowing that water runs low, refilling in time. noxud’s card has no reason, and the other two have no person either.',
    },
  },
  {
    kind: 'choice', id: 'solution-or-need', idea: 'story',
    question: { az: '“bizə PostgreSQL lazımdır” cümləsi niyə tələb deyil?', en: 'why is “we need PostgreSQL” not a requirement?' },
    options: [
      { az: 'həllin adını deyir, ehtiyacı yox', en: 'it names a solution and not a need' },
      { az: 'PostgreSQL .NET ilə işləmir', en: 'PostgreSQL does not work with .NET' },
      { az: 'tələblər yalnız rəqəmdən ibarət olur', en: 'requirements consist of numbers only' },
      { az: 'tələbi yalnız proqramçı yaza bilər', en: 'only programmers may write requirements' },
    ],
    explanation: {
      az: 'ehtiyac “sifarişlər itməsin” kimi olardı. ona cavab PostgreSQL də ola bilər, SQLite da.',
      en: 'the need would be something like “orders must not get lost”. PostgreSQL can be the answer to that, and so can SQLite.',
    },
  },
  {
    kind: 'choice', id: 'yes-or-no', idea: 'criteria',
    question: { az: 'hansı sətir yaxşı acceptance criteria-dır?', en: 'which line is a good acceptance criterion?' },
    options: [
      { az: 'boş ad göndəriləndə masa rezerv olunmur', en: 'with an empty name no table is booked' },
      { az: 'səhifə hamının xoşuna gəlir', en: 'everybody likes the page' },
      { az: 'rezervasiya rahat və müasirdir', en: 'booking is comfortable and modern' },
      { az: 'proqram mümkün qədər az səhv edir', en: 'the program makes as few mistakes as possible' },
    ],
    explanation: {
      az: 'boş ad göndərib baxırsan: yazıldı, ya yox. qalanlarının cavabı kimdən soruşduğundan asılıdır.',
      en: 'you send an empty name and look: booked or not. the answer to the others depends on whom you ask.',
    },
  },
  {
    kind: 'output', id: 'seats-edge', idea: 'criteria',
    example: csharp(seats, 'False\nTrue\nFalse'),
    explanation: {
      az: '1-dən 6-ya kimi, hər ikisi daxil olmaqla. 0 və 7 sərhədin o biri tərəfindədir.',
      en: 'from 1 to 6, both included. 0 and 7 are on the other side of the edges.',
    },
  },
  {
    kind: 'choice', id: 'free-delivery', idea: 'criteria',
    question: { az: 'tələb: 20 manatdan başlayaraq çatdırılma pulsuzdur (20 də daxil). kod işlədi. nə demək olar?', en: 'the requirement: delivery is free from 20 manat (20 included). the code ran. what can you say?' },
    example: csharp(delivery, 'False\nFalse\nTrue'),
    options: [
      { az: 'səhv 20-dədir: `>=` yazılmalı idi', en: 'the bug is at 20: it should be `>=`' },
      { az: 'səhv 19-dadır: `True` olmalı idi', en: 'the bug is at 19: it should be `True`' },
      { az: 'səhv 21-dədir: `False` olmalı idi', en: 'the bug is at 21: it should be `False`' },
      { az: 'səhv yoxdur, xəta mesajı çıxmadı', en: 'there is no bug, no error was shown' },
    ],
    explanation: {
      az: '20 manat pulsuz olmalıdır, kod isə `False` deyir. bunu yalnız sərhəddəki rəqəmi yoxlayanda görürük.',
      en: '20 manat should be free, and the code says `False`. you only see it when you check the number at the edge.',
    },
  },
  {
    kind: 'choice', id: 'how-well', idea: 'quality',
    question: { az: 'bunlardan hansı non-functional tələbdir?', en: 'which of these is a non-functional requirement?' },
    options: [
      { az: 'hesab 3 saniyəyə hazır olur', en: 'the bill is ready within 3 seconds' },
      { az: 'qonaq masanı ləğv edə bilir', en: 'a guest can cancel a table' },
      { az: 'lalə yeni içki əlavə edir', en: 'lalə adds a new drink' },
      { az: 'nərgiz hesabı çap edir', en: 'nərgiz prints the bill' },
    ],
    explanation: {
      az: 'o, nə etdiyini yox, nə qədər tez etdiyini deyir. qalan üçü proqramın gördüyü işdir.',
      en: 'it says how fast and not what. the other three are things that the program does.',
    },
  },
  {
    kind: 'choice', id: 'ai-is-down', idea: 'quality',
    question: { az: '`Doorman`-da AI şirkətinin serveri bir saat işləmir. tələblərə görə nə olmalıdır?', en: 'the server of the AI company is down for an hour. what should happen in `Doorman`, by its requirements?' },
    options: [
      { az: 'menyu və masa işləyir, sual laləyə gedir', en: 'menu and booking work, questions go to lalə' },
      { az: 'bütün səhifələr bir saatlıq bağlanır', en: 'all the pages are closed for that hour' },
      { az: 'səhifə server qayıdana kimi gözləyir', en: 'the page waits until the server is back' },
      { az: 'cavabları proqram özü uydurur', en: 'the program makes up the answers itself' },
    ],
    explanation: {
      az: 'iki tələb birlikdə: AI olmayanda menyu və masa işləyir, 10 saniyəyə cavab gəlməsə, qonağa “lalədən soruş” deyilir.',
      en: 'two requirements together: without the AI the menu and the booking work, and after 10 seconds without an answer the guest is told to ask lalə.',
    },
  },
  {
    kind: 'choice', id: 'why-this-tool', idea: 'stack',
    question: { az: 'yoldaşın stack-ə message queue əlavə edib. “nəyə lazımdır?” sualına “müasirdir” deyir. nə edirsən?', en: 'your teammate put a message queue into the stack. asked what it is for, they say “it is modern”. what do you do?' },
    options: [
      { az: 'onu istəyən tələb tapılana kimi çıxarıram', en: 'take it out until a requirement asks for it' },
      { az: 'saxlayıram, bəlkə bir gün lazım olar', en: 'keep it, maybe we need it one day' },
      { az: 'yanına başqa müasir alətlər də qoyuram', en: 'put some more modern tools next to it' },
      { az: 'AI-dan ona uyğun tələb uydurmasını istəyirəm', en: 'ask an AI to invent a requirement for it' },
    ],
    explanation: {
      az: 'əvvəl tələb, sonra alət. hər artıq alət qurulmaq və qorunmaq istəyir.',
      en: 'first the requirement, then the tool. every extra tool has to be set up and looked after.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-story', idea: 'story',
    question: { az: 'user story hansı üç suala cavab verir?', en: 'which three questions does a user story answer?' },
    options: [
      { az: 'kim, nə istəyir, niyə', en: 'who, what do they want, why' },
      { az: 'nə vaxt, harada, neçəyə', en: 'when, where, for how much' },
      { az: 'hansı dil, server, database', en: 'which language, server, database' },
    ],
    explanation: { az: 'ən vacibi axırıncıdır: səbəb tapılmırsa, imkanın özü şübhəlidir.', en: 'the last one matters most: without a reason the feature itself is suspicious.' },
  },
  {
    kind: 'choice', id: 'k-criteria', idea: 'criteria',
    question: { az: 'acceptance criteria nəyə lazımdır?', en: 'what are acceptance criteria for?' },
    options: [
      { az: 'işin nə vaxt bitdiyini yoxlamağa', en: 'checking when the work is done' },
      { az: 'proqramın qiymətini hesablamağa', en: 'working out the price of the program' },
      { az: 'ən sürətli dili seçməyə', en: 'choosing the fastest language' },
    ],
    explanation: { az: 'hər sətrə “hə” və ya “yox” deyirik. hamısı “hə”-dirsə, story hazırdır.', en: 'each line gets a yes or a no. when all of them say yes, the story is done.' },
  },
  {
    kind: 'choice', id: 'k-functional', idea: 'quality',
    question: { az: 'functional və non-functional tələbin fərqi nədir?', en: 'what is the difference between functional and non-functional requirements?' },
    options: [
      { az: 'biri nə etdiyini, o biri necə etdiyini deyir', en: 'one says what it does, the other how well' },
      { az: 'biri işləyən, o biri işləməyən koddur', en: 'one is code that works, the other code that doesn’t' },
      { az: 'biri mütləqdir, o birini yazmaq lazım deyil', en: 'one is a must, and the other needn’t be written' },
    ],
    explanation: { az: 'masa rezerv etmək functional tələbdir. siyahını yalnız lalənin görməsi non-functional.', en: 'booking a table is functional. that only lalə sees the list is non-functional.' },
  },
  {
    kind: 'choice', id: 'k-stack', idea: 'stack',
    question: { az: '`Doorman` niyə SQLite işlədir?', en: 'why does `Doorman` use SQLite?' },
    options: [
      { az: 'bir ev, bir server: bir fayl bəs edir', en: 'one house, one server: one file is enough' },
      { az: 'başqa database-lər pulsuz deyil', en: 'no other database is free of charge' },
      { az: 'EF Core yalnız SQLite tanıyır', en: 'EF Core only knows SQLite' },
    ],
    explanation: { az: 'çox server eyni database-ə yazmalı olsa, qərara yenidən baxarıq.', en: 'if many servers had to write to the same database, we would look at the decision again.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'əvvəl kimə, nə və niyə lazım olduğunu və “hazırdır” sözünün nə demək olduğunu yaz, alətləri sonra bu siyahıya görə seç.',
    en: 'first write down who needs what and why, and what “done” means. then choose the tools that this list asks for.',
  },
  opening: {
    cast: { left: 'kamran', behind: 'samo', right: 'nergiz' },
    Props: GoodTeaProps,
    shots: [
      { seconds: 1.6, speaker: 'kamran', text: { az: 'mənə bir yaxşı çay.', en: 'one good tea for me.' }, moods: { kamran: 'calm' } },
      { seconds: 1.6, speaker: 'samo', text: { az: 'buyur. yaxşıdır.', en: 'here you are. it’s good.' }, moods: { samo: 'smug' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'bu yaxşı deyil! istidir! böyükdür!', en: 'this isn’t good! it’s hot! it’s big!' }, moods: { kamran: 'furious', samo: 'shocked' } },
      { seconds: 2.2, speaker: 'nergiz', text: { az: '“yaxşı” neçə dərəcədir? yazıram.', en: 'how many degrees is “good”? i’m writing.' }, moods: { nergiz: 'calm', samo: 'sleepy', kamran: 'shocked' } },
      { seconds: 2, speaker: 'samo', text: { az: 'səksən. bunu üç çay əvvəl deyəydin.', en: 'eighty. you could’ve said so three teas ago.' }, moods: { samo: 'sleepy', kamran: 'happy', nergiz: 'smug' } },
    ],
  },
  parts: [stories, criteria, quality, stack, yourTurn],
  mistakes: [
    {
      title: { az: 'iki tələbi bir sətirdə gizlətmək', en: 'hiding several requirements in one line' },
      wrong: paper('- a guest can book, change, cancel\n  and share a table'),
      right: paper('- a guest can book a table\n\nlater\n- change a booking\n- cancel it online (they tell lale today)\n- share it'),
      why: {
        az: 'birinci sətirdə dörd iş var, ona görə “hazırdır?” sualına cavab “qismən” olur. ayıranda görünür ki, birinci versiyaya biri lazımdır.',
        en: 'the first line holds four jobs, so the answer to “is it done?” is “partly”. once they are apart, you see that version 1 needs one of them.',
      },
    },
    {
      title: { az: 'yalnız hər şey düz gedəndə nə olacağını yazmaq', en: 'only writing what happens when all goes well' },
      wrong: paper('done when\n- the guest gets a table'),
      right: paper('done when\n- the guest gets a table and its number\n- no table is free: the page says so\n- 7 people: refused, with the reason'),
      why: {
        az: 'masa olmayanda nə baş verir? tələbdə yoxdursa, kod yazan özü təxmin edəcək, AI da. pis hallar da tələbdir.',
        en: 'what happens when no table is free? if the requirements don’t say it, whoever writes the code will guess, and so will an AI. bad cases are requirements too.',
      },
    },
    {
      title: { az: 'AI-ın uydurduğu qaydanı qəbul etmək', en: 'accepting a rule that the AI made up' },
      wrong: paper('# an example that we wrote\nAI: a booking can be cancelled up to\n    24 hours before.\nyou: ok, i will build that.'),
      right: paper('# an example that we wrote\nAI: a booking can be cancelled up to\n    24 hours before.\nyou: that is not my rule. lale decides.\n     write it as a question.'),
      why: {
        az: 'cümlə ağlabatan səslənir, amma bu evdə 24 saat qaydasını heç kim qoymayıb. (söhbəti biz yazmışıq.) qaydanın sahibi istifadəçidir.',
        en: 'the sentence sounds reasonable, but nobody in this house ever made a 24-hour rule. (we wrote this conversation.) the rules belong to your user.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'user story: kim, nə istəyir, niyə. alət adı yoxdur', en: 'a user story: who, what, why. no names of tools' },
      { az: 'acceptance criteria: hər sətrə “hə” və ya “yox”', en: 'acceptance criteria: every line gets a yes or a no' },
      { az: 'sərhədin iki tərəfini yaz: 21 olar, 22 olmaz', en: 'write both sides of an edge: 21 is fine, 22 is not' },
      { az: 'non-functional: nə qədər tez, kim görür, nə sınanda nə qalır, neçəyədir', en: 'non-functional: how fast, who may see it, what is left when something fails, what it costs' },
      { az: 'AI susanda proqramın qalanı işləsin', en: 'when the AI is silent, the rest should go on working' },
      { az: 'əvvəl tələb, sonra alət. səbəbsiz alət siyahıdan çıxır', en: 'first the requirement, then the tool. a tool without a reason goes' },
      { az: 'versiyanı rəsmi səhifədən götür', en: 'take versions from the official page' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: 'solda arzu var, sağda yoxlanıla bilən tələb. hər arzunun tələbini tap.', en: 'wishes on the left, requirements you can check on the right. find the pairs.' },
    pairs: [
      [{ az: 'sayt sürətli olsun', en: 'the site should be fast' }, { az: 'menyu 2 saniyəyə açılır', en: 'the menu opens within 2 seconds' }],
      [{ az: 'adlar təhlükəsiz olsun', en: 'names should be safe' }, { az: 'siyahını login olmuş lalədən başqa heç kim görmür', en: 'nobody but lalə, logged in, sees the list' }],
      [{ az: 'masalar qarışmasın', en: 'no mess with the tables' }, { az: 'bir masaya bir saatda bir rezervasiya olur', en: 'one table gets one booking per hour' }],
      [{ az: 'AI-a inanmaq olsun', en: 'we want to trust the AI' }, { az: 'cavabın yanında menyunun qeydi görünür', en: 'the note from the menu stands next to the answer' }],
      [{ az: 'heç nə dayanmasın', en: 'nothing should ever stop' }, { az: 'AI susanda da masa rezerv etmək olur', en: 'booking works even when the AI is silent' }],
      [{ az: 'ucuz başa gəlsin', en: 'it should be cheap' }, { az: 'gündə ən çoxu 100 sual modelə gedir', en: 'at most 100 questions a day go to the model' }],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'GOV.UK service manual: writing user stories', url: 'https://www.gov.uk/service-manual/agile-delivery/writing-user-stories' },
    { title: '.NET support policy: versions and their end of support', url: 'https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core' },
    { title: 'SQLite: appropriate uses for SQLite', url: 'https://sqlite.org/whentouse.html' },
  ],
}
