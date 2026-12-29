import type { Lesson, Part, Question } from '../../types'
import { csharp, paper, same } from '../house'
import {
  AiAdded, AiLimited, CopiedAdvert, FactCheck, ForAi, ForDotNet, JustDuty, Learning, LettersInside, NoSource, NotForMe, OneColumn,
  PageForBeginner, PagesProps, PageWithJob, PhotoOfPage, ShortName, ThreePieces, TooPrivate, TwoColumns, TwoPieces,
} from './pictures'

// ---- part 1 ----

const onePage: Part = {
  title: { az: 'bir səhifə, aydın bölmələr', en: 'one page, clear sections' },
  paragraphs: [
    {
      az: 'CV bacarığının, işinin və təhsilinin qısa xülasəsidir. məqsədi səni işə götürtmək deyil, söhbətə çağırtdırmaqdır. oxuyan adamın qarşısında çoxlu CV olur, ona görə lazım olanı tez tapmalıdır.',
      en: 'a CV is a short summary of your skills, your work and your education. its job is not to get you hired but to get you invited to a talk. the reader has many of them on the table, so they have to find what they need quickly.',
    },
    {
      az: 'yeni başlayan üçün bir səhifə adətən bəs edir. bölmələr: ad və əlaqə (email, telefon, GitHub, LinkedIn), 2-3 sətirlik xülasə, bacarıqlar, layihələr, təhsil. iş təcrübən varsa, onu bacarıqlardan yuxarı qoy, yoxdursa, layihələr onun yerini tutur.',
      en: 'for a beginner one page is usually enough. the sections: name and contact (email, phone, GitHub, LinkedIn), a summary of 2 or 3 lines, skills, projects, education. if you have work experience, put it above the skills. if not, your projects take its place.',
    },
    {
      az: 'şəxsiyyət vəsiqəsinin nömrəsi, dəqiq ev ünvanı, yaş və ailə vəziyyəti orada lazım deyil. böyük britaniyanın dövlət karyera xidməti də yaş və ailə vəziyyətini yazmamağı məsləhət görür. elan nəsə əlavə istəyirsə, əvvəl niyə lazım olduğunu soruş.',
      en: 'your ID number, exact home address, age and family status are not needed there. the public careers service of the UK also advises to leave out age and family status. if an advert asks for something extra, ask first why they need it.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə stolda yer açır. hansı səhifə?', en: 'lalə makes room on the table. which page?' },
  choices: [
    {
      label: { az: 'iş təcrübəsi yoxdur', en: 'no work experience yet' },
      mood: 'happy',
      says: { az: 'bir baxış, beş bölmə. çayım hələ istidir!', en: 'one look, five sections. my tea is still hot!' },
      example: paper('NERGIZ\nnergiz@example.com | github (link)\n\nSUMMARY\njunior .NET developer. builds small\nweb APIs with tests. looking for a\nfirst job.\n\nSKILLS     C#, ASP.NET Core, SQL, Git\nPROJECTS   tea-orders, menu-helper\nEDUCATION  AI software engineering'),
      meaning: {
        az: 'layihələr iş təcrübəsinin yerində durur. xülasə rolu, işi və nə axtardığını deyir. (CV uydurmadır, 404 adlı çayxanadakı nərgiz üçün yazmışıq.)',
        en: 'the projects stand where the work would be. the summary says the role, what you do and what you are looking for. (the CV is made up, we wrote it for nərgiz of a tea house called 404.)',
      },
      Picture: PageForBeginner,
    },
    {
      label: { az: 'başqa sahədə işləmisən', en: 'you worked in another field' },
      mood: 'calm',
      says: { az: 'ofisiantlıq da işdir. mən bilirəm!', en: 'waiting tables is work too. i should know!' },
      example: paper('WORK\nwaiter, a tea house called 404,\n2 years\n- up to 12 tables in one evening\n- taught 2 new colleagues\n\nPROJECTS\ntea-orders: an idea from that work'),
      meaning: {
        az: 'başqa sahədəki iş boş yer deyil: məsuliyyəti, insanlarla işi göstərir. bir-iki sətir bəs edir. layihənin ideyası oradan gəlibsə, bunu da yaz. (iş yeri və rəqəmlər uydurmadır.)',
        en: 'work in another field is not an empty space: it shows responsibility and that you can work with people. a line or two is enough. if it gave you the idea for your project, say that too. (the job and the numbers are made up.)',
      },
      Picture: PageWithJob,
    },
    {
      label: { az: 'nə artıqdır?', en: 'what is too much?' },
      mood: 'shocked',
      says: { az: 'vəsiqə nömrəsi? bunu mənə niyə verirsən?!', en: 'your ID number? why do you give me that?!' },
      example: paper('leave out:\n- ID number, exact home address\n- age, family status, religion\n- school grades from years ago\n- “computer: Word, internet”\n- “references on request”'),
      meaning: {
        az: 'birinci ikisi təhlükəsizlik üçündür: CV çox əldən keçir. qalanları yer tutur, cavab vermir. Word bilmək .NET roluna heç nə əlavə etmir.',
        en: 'the first two are about safety: a CV passes through many hands. the others take up space and answer nothing. knowing Word adds nothing for a .NET role.',
      },
      Picture: TooPrivate,
    },
  ],
}

// ---- part 2 ----

const threePieces: Part = {
  title: { az: 'güclü sətir: nə, nə ilə, nə alındı', en: 'a strong line: what, with what, what came out' },
  paragraphs: [
    {
      az: '“layihələrdə iştirak etmişəm” heç nə demir. yaxşı sətirdə üç şey var: nə etmisən (fellə başla: qurdum, düzəltdim, sürətləndirdim), nə ilə etmisən və nə alınıb. (bu hissədəki nümunələr uydurmadır.)',
      en: '“i took part in projects” says nothing. a good line has three things: what you did (start with a verb: built, fixed, sped up), what you did it with, and what came out of it. (the samples in this part are made up.)',
    },
    {
      az: 'nəticə mütləq pul və ya faiz deyil. “14 testi var”, “bir əmrlə açılır”, “iki dost bir həftə işlədib” də nəticədir. rəqəm yazırsansa, necə ölçdüyünü bilməlisən. ölçməmisənsə, rəqəm yazma.',
      en: 'a result does not have to be money or a percentage. “has 14 tests”, “starts with one command” and “two friends used it for a week” are results too. if you write a number, you have to know how you measured it. if you didn’t measure, leave the number out.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo bir sətri dadır. nə çatmır?', en: 'samo tastes a line. what is missing?' },
  choices: [
    {
      label: { az: '“cavabdeh idim”', en: '“responsible for”' },
      mood: 'sleepy',
      says: { az: 'isti su. dadı yoxdur.', en: 'hot water. no taste.' },
      example: paper('- was responsible for backend tasks\n  in a web project'),
      meaning: {
        az: 'hansı işlər? hansı layihə? minlərlə adam eyni sətri yaza bilər, ona görə o, səni tanıtmır.',
        en: 'which tasks? which project? thousands of people could write the same line, so it doesn’t introduce you.',
      },
      Picture: JustDuty,
    },
    {
      label: { az: 'nə və nə ilə', en: 'what, and with what' },
      mood: 'calm',
      says: { az: 'çay var. indi dəmini gözləyirəm.', en: 'there is tea. now let it brew.' },
      example: paper('- built an API for the orders of a\n  tea house with ASP.NET Core and EF\n  Core'),
      meaning: {
        az: 'artıq danışmaq olar: iş də var, alət də. amma bitibmi, işləyirmi, heç kim bilmir.',
        en: 'now there is something to talk about: the work and the tools. but nobody knows if it was finished or if it runs.',
      },
      Picture: TwoPieces,
    },
    {
      label: { az: 'üçü də', en: 'all three' },
      mood: 'loving',
      says: { az: 'bax bu, dəmlənib!', en: 'now that is brewed!' },
      example: paper('- built an API for the orders of a\n  tea house with ASP.NET Core and EF\n  Core: 14 tests, starts with one\n  command (link)'),
      meaning: {
        az: 'nəticə iddia deyil, yoxlanan şeydir: linkə bas, testləri işə sal. müsahibədə də bu sətirdən ən azı üç sual çıxır, hamısının cavabını sən bilirsən.',
        en: 'the result is not a claim but something to check: open the link and run the tests. in an interview this line gives at least three questions, and you know the answers to all of them.',
      },
      Picture: ThreePieces,
    },
    {
      label: { az: 'havadan rəqəm', en: 'a number from thin air' },
      mood: 'furious',
      says: { az: '300 faiz? kimin termometri ilə?', en: '300 percent? whose thermometer?' },
      example: paper('- made the system 300% faster\n\n“how did you measure it?”\n“...”'),
      meaning: {
        az: 'ilk sual “necə ölçdün?” olacaq. cavabın yoxdursa, qalan sətirlərə də inam itir. ölçmüsənsə, yaz: “100 sifariş üçün 4 saniyə idi, 1 oldu”.',
        en: 'the first question will be “how did you measure it?”. without an answer, people stop trusting the other lines too. if you did measure, write it: “4 seconds for 100 orders before, 1 after”.',
      },
      Picture: NoSource,
    },
  ],
}

// ---- part 3 ----

const matching = (advert: string, cv: string) => `string[] advert = { ${advert} };
string cv = "${cv}";
foreach (string word in advert)
{
    bool found = cv.Contains(word);
    Console.WriteLine(word + ": " + found);
}`

const readTheAdvert: Part = {
  title: { az: 'elanı oxu və dürüst uyğunlaşdır', en: 'read the advert and match it honestly' },
  paragraphs: [
    {
      az: 'elanda iki siyahı axtar: mütləq olanlar (must have) və üstünlük sayılanlar (nice to have). mütləq olanlardan çoxu səndə varsa, hamısı olmasa da, müraciət etməyə dəyər. sonra CV-ni o elana görə düz: uyğun layihə yuxarı, uyğun bacarıq birinci.',
      en: 'look for two lists in an advert: what you must have, and what is nice to have. if you have most of the must-haves, it is worth applying, even without all of them. then arrange your CV for this advert: the project that fits goes to the top, the skill that fits comes first.',
    },
    {
      az: 'çox CV əvvəlcə ATS-dən keçir. bu, müraciətləri yığan və içində açar sözlər axtara bilən proqramdır. hər proqram başqa cür işləyir. sadəsi hərflərə baxır, mənaya yox: elanda “Entity Framework Core”, CV-də isə “EF Core” yazılıbsa, tapmaya bilər. bildiyin şeyi elandakı sözlə yaz.',
      en: 'many CVs first go through an ATS, a program that collects applications and can search them for keywords. every program works in its own way. a simple one looks at letters and not at meaning: if the advert says “Entity Framework Core” and your CV says “EF Core”, it may not find it. if you know something, use the word from the advert.',
    },
    {
      az: 'bilmədiyini yazma. öyrənirsənsə, bunu de: “Docker (öyrənirəm)”. proqram sözü tapır, adam isə düzünü oxuyur.',
      en: 'don’t write what you don’t know. if you are learning it, say so: “Docker (learning)”. the program finds the word, and the person reads the truth.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran sözləri tutuşdurur. CV-də nə yazılıb?', en: 'kamran compares the words. what does the CV say?' },
  choices: [
    {
      label: same('PostgreSQL'),
      mood: 'shocked',
      says: { az: 'SQL PostgreSQL-in içində gizlənib!', en: 'SQL was hiding inside PostgreSQL!' },
      example: csharp(matching('"C#", "SQL", "Docker"', 'C#, PostgreSQL, Git'), 'C#: True\nSQL: True\nDocker: False'),
      meaning: {
        az: '`Contains` hərfləri axtarır. `SQL` hərfləri `PostgreSQL`-in içində olduğu üçün tapıldı. yaxşı alındı, amma təsadüfən. (bu, sadələşdirilmiş nümunədir, əsl ATS-lər fərqli ola bilər.)',
        en: '`Contains` looks for letters. it found `SQL` because the letters are inside `PostgreSQL`. good, but by luck. (this is a simplified example, a real ATS may work differently.)',
      },
      Picture: LettersInside,
    },
    {
      label: { az: 'başqa ad', en: 'another name' },
      mood: 'furious',
      says: { az: 'eyni adam, iki ad. klassik hiylə!', en: 'one person, two names. a classic trick!' },
      example: csharp(matching('"C#", "EF Core", ".NET"', 'C#, EF Core, dotnet'), 'C#: True\nEF Core: True\n.NET: False'),
      meaning: {
        az: 'adam üçün `dotnet` və `.NET` eynidir, sadə söz axtarışı üçün yox. elandakı yazılışı işlət: `.NET`. uzun adı varsa, ikisini də yaz: “Entity Framework Core (EF Core)”.',
        en: 'for a person `dotnet` and `.NET` are the same, for a simple word search they are not. use the spelling of the advert: `.NET`. if there is a long name, write both: “Entity Framework Core (EF Core)”.',
      },
      Picture: ShortName,
    },
    {
      label: { az: '“öyrənirəm”', en: '“learning”' },
      mood: 'happy',
      says: { az: 'şahid düzünü deyir. ilk dəfədir!', en: 'the witness tells the truth. for once!' },
      example: csharp(matching('"C#", "SQL", "Docker"', 'C#, SQL, Docker (learning)'), 'C#: True\nSQL: True\nDocker: True'),
      meaning: {
        az: 'söz tapıldı və heç kim aldadılmadı. müsahibədə “Docker-də nə etmisən?” soruşulsa, cavabın hazırdır: “ilk container-i işə salmışam”.',
        en: 'the word was found, and nobody was fooled. if somebody asks “what did you do with Docker?”, your answer is ready: “i got my first container running”.',
      },
      Picture: Learning,
    },
    {
      label: { az: 'elanı köçürmək', en: 'copying the advert' },
      mood: 'smug',
      says: { az: 'üçdə üç. çox təmizdir. şübhəlidir.', en: 'three of three. too clean. suspicious.' },
      example: csharp(matching('"C#", "Azure", "Docker"', 'C#, Azure, Docker'), 'C#: True\nAzure: True\nDocker: True'),
      meaning: {
        az: 'proqram “hə” dedi, amma sonra adam gəlir və Azure haqqında soruşur. bilmədiyin sözlə qazanılan dəvət sənin də vaxtını aparır.',
        en: 'the program said yes, but then a person comes and asks about Azure. an invitation won with a word you don’t know costs your time too.',
      },
      Picture: CopiedAdvert,
    },
  ],
}

// ---- part 4 ----

const readableFile: Part = {
  title: { az: 'proqram faylı oxuya bilsin', en: 'a file that a program can read' },
  paragraphs: [
    {
      az: 'gözəl dizayn proqramı çaşdıra bilər. iki sütun, cədvəl, səhifənin üst və alt kənarına (header, footer) yazılan əlaqə, şəkil içində mətn: bunları bəzi ATS-lər oxuya bilmir. bir sütun və adi başlıqlar (skills, projects, education) daha etibarlıdır.',
      en: 'a pretty design can confuse a program. two columns, tables, contact details in the header or footer of the page, text inside a picture: some ATS can’t read these. one column and ordinary headings (skills, projects, education) are safer.',
    },
    {
      az: 'elanda istənilən formatı göndər, çox vaxt PDF və ya Word olur. sınaq bir dəqiqədir: PDF-dəki mətni siçanla seç, köçür və adi mətn redaktoruna qoy. sıra düzdürsə və hərflər yerindədirsə, yaxşıdır. heç nə seçilmirsə, çox güman ki, səhifə şəkildir.',
      en: 'send the format that the advert asks for, often PDF or Word. the test takes a minute: select the text of the PDF with the mouse, copy it and paste it into a plain text editor. if the order is right and all letters are there, it is fine. if nothing can be selected, the page is most likely a picture.',
    },
    {
      az: 'fayla adını ver: `nergiz-cv.pdf`. `cv-son-2-yeni.pdf` isə başqalarınınkı ilə qarışır.',
      en: 'put your name on the file: `nergiz-cv.pdf`. a `cv-final-2-new.pdf` gets mixed up with everybody else’s.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud CV-ni proqram kimi oxuyur. hansını?', en: 'noxud reads a CV like a program. which one?' },
  choices: [
    {
      label: { az: 'bir sütun', en: 'one column' },
      mood: 'happy',
      says: { az: 'yuxarıdan aşağı. mən də bacarıram!', en: 'from top to bottom. even i can do it!' },
      example: csharp(`string[] page =
{
    "SKILLS", "C#, SQL", "Git",
    "PROJECTS", "tea-orders", "14 tests"
};
foreach (string line in page)
{
    Console.WriteLine(line);
}`, 'SKILLS\nC#, SQL\nGit\nPROJECTS\ntea-orders\n14 tests'),
      meaning: {
        az: 'sətirlər ardıcıl gəlir, hər başlığın altında özününkü durur. burada səhv salmağa yer yoxdur.',
        en: 'the lines come one after another, and under every heading stands what belongs to it. there is little to get wrong here.',
      },
      Picture: OneColumn,
    },
    {
      label: { az: 'iki sütun', en: 'two columns' },
      mood: 'shocked',
      says: { az: 'Git 14 test? bu nə dildir?', en: 'Git 14 tests? what language is this?' },
      example: csharp(`string[] left =
    { "SKILLS", "C#, SQL", "Git" };
string[] right =
    { "PROJECTS", "tea-orders", "14 tests" };
for (int i = 0; i < left.Length; i++)
{
    Console.WriteLine(left[i] + " " + right[i]);
}`, 'SKILLS PROJECTS\nC#, SQL tea-orders\nGit 14 tests'),
      meaning: {
        az: 'bəzi proqramlar səhifəni soldan sağa, sətir-sətir oxuyur. onda iki sütun bir cümləyə qarışır və başlıqlar mənasını itirir. (sadələşdirilmiş nümunədir.)',
        en: 'some programs read a page from left to right, row by row. then two columns melt into one sentence, and the headings lose their meaning. (this is a simplified example.)',
      },
      Picture: TwoColumns,
    },
    {
      label: { az: 'şəkil', en: 'a picture' },
      mood: 'crying',
      says: { az: 'baxıram, baxıram... rəng görürəm.', en: 'i look and look... i see colours.' },
      example: csharp('// what a simple program gets\n// from a picture: no letters\nstring text = "";\nConsole.WriteLine("letters: " + text.Length);\nConsole.WriteLine(text.Contains("C#"));', 'letters: 0\nFalse'),
      meaning: {
        az: 'adam şəkildə yazını görür, sadə proqram isə yox. bəzi proqramlar şəkildən yazı tanıya bilir (OCR), amma buna güvənmə.',
        en: 'a person sees the writing in a picture, a simple program does not. some programs can recognise text in pictures (OCR), but don’t rely on it.',
      },
      Picture: PhotoOfPage,
    },
  ],
}

// ---- part 5 ----

const twoRoles: Part = {
  title: { az: '.NET rolu və AI rolu', en: 'a .NET role and an AI role' },
  paragraphs: [
    {
      az: 'eyni adam, eyni həqiqət, başqa sıra. .NET backend elanı üçün API, database və test olan layihəni yuxarı qoy. AI elanı üçün model çağıran layihəni: RAG, tool calling, eval.',
      en: 'the same person, the same truth, another order. for a .NET backend advert, the project with an API, a database and tests goes to the top. for an AI advert it is the one that calls a model: RAG, tool calling, evals.',
    },
    {
      az: 'AI layihəsində “ChatGPT ilə işləmişəm” az şey deyir. bunları yaz: cavab hansı mənbədən gəlir, keyfiyyəti nə ilə ölçmüsən (eval, yəni gözlənən cavabları olan sual siyahısı), səhv cavaba və xərcə qarşı nə etmisən.',
      en: 'for an AI project, “i worked with ChatGPT” says little. write this: where the answers come from, how you measured the quality (an eval, which is a list of questions with expected answers), and what you did about wrong answers and cost.',
    },
    {
      az: 'elan hələ sənin üçün deyilsə, onu saxla: orada tez-tez təkrar olunan sözlər nəyi öyrənməli olduğunu göstərir.',
      en: 'if an advert is not for you yet, keep it: the words that come up again and again show you what to learn next.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz eyni CV-ni üç elana göstərir. hansına?', en: 'nərgiz shows the same CV to three adverts. which one?' },
  choices: [
    {
      label: { az: '.NET elanı', en: 'a .NET advert' },
      mood: 'calm',
      says: { az: 'database birinci. AI ikinci. eyni mən.', en: 'database first. AI second. still me.' },
      example: paper('advert: C#, ASP.NET Core, SQL\n\nPROJECTS\n1. tea-orders: an order API with\n   ASP.NET Core, EF Core, PostgreSQL.\n   14 tests, starts with one command\n2. menu-helper: answers questions\n   about a menu with RAG'),
      meaning: {
        az: 'elandakı üç söz birinci layihədə görünür (SQL PostgreSQL ilə). ikinci layihə qalır, amma qısalır. (elan və layihələr uydurmadır.)',
        en: 'all three words of the advert show up in the first project (SQL through PostgreSQL). the second project stays, but it gets shorter. (the advert and the projects are made up.)',
      },
      Picture: ForDotNet,
    },
    {
      label: { az: 'AI elanı', en: 'an AI advert' },
      mood: 'smug',
      says: { az: 'otuz sual verdim. iyirmi altısı düz.', en: 'i asked thirty questions. 26 right.' },
      example: paper('advert: LLM apps, RAG, evals, C#\n\nPROJECTS\n1. menu-helper: answers questions\n   about a menu with RAG, shows the\n   source. says “i don’t know” if\n   nothing fits.\n   eval: 30 questions, 26 right\n2. tea-orders: an API with 14 tests'),
      meaning: {
        az: '26/30 mükəmməl rəqəm deyil, amma dürüstdür və necə ölçdüyünü göstərir. qalan 4 sual haqqında danışmaq yaxşı söhbət mövzusudur. eval-ları “AI funksiyalarını qiymətləndirmək: eval dataset və metrikalar” dərsi izah edir. (rəqəmlər uydurmadır.)',
        en: '26 of 30 is not perfect, but it is honest and shows how you measured. the other 4 questions make a good topic to talk about. the lesson “evaluating AI features: eval datasets and metrics” explains evals. (the numbers are made up.)',
      },
      Picture: ForAi,
    },
    {
      label: { az: 'hələ mənim deyil', en: 'not for me yet' },
      mood: 'sleepy',
      says: { az: 'səkkiz il? bu elan qalsın, mən böyüyüm.', en: 'eight years? keep the advert, i’ll grow.' },
      example: paper('advert: 8 years, leads a team, C#\n\nnot now. but words that come often:\nAzure   seen in 6 of 10 adverts\nDocker  seen in 7 of 10 adverts\n-> learn Docker next'),
      meaning: {
        az: 'əsas şərtlər uyğun deyil, burada müraciət etməmək normaldır. on elanda sözləri saymaq isə öyrənmə planı verir. (saylar nümunədir, bazar statistikası deyil.)',
        en: 'the main conditions don’t fit, so it is fine not to apply. but counting the words in ten adverts gives you a plan for learning. (the counts are an example and not market statistics.)',
      },
      Picture: NotForMe,
    },
  ],
}

// ---- part 6 ----

const aiEdits: Part = {
  title: { az: 'CV-ni AI ilə düzəltmək', en: 'polishing a CV with an AI' },
  paragraphs: [
    {
      az: 'AI dili düzəltmək, uzun cümləni qısaltmaq və elanla tutuşdurmaq üçün yaxşı köməkçidir. təhlükə budur: “daha təsirli et” deyəndə o, olmayan təcrübə və rəqəm əlavə edə bilər. CV-də yazılan hər şeyə isə sən cavabdehsən.',
      en: 'an AI is a good helper for fixing the language, shortening a long sentence and comparing with an advert. the danger is this: when you say “make it more impressive”, it may add experience and numbers that never existed. and you are responsible for everything in your CV.',
    },
    {
      az: 'prompt-da hədd qoy: yeni fakt əlavə etmə, nəyi dəyişdiyini göstər, əmin deyilsənsə soruş. telefonunu və ünvanını prompt-a yazma, mətni düzəltmək üçün lazım deyil. sonra hər sətri öz səsinlə oxu: müsahibədə belə danışmayacaqsansa, dəyiş.',
      en: 'set limits in the prompt: add no new facts, show what you changed, ask if you are not sure. leave your phone and address out, they are not needed for editing. then read every line aloud: if you would never say it like that in an interview, change it.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri AI-a nə desin?', en: 'what should xəzri tell the AI?' },
  choices: [
    {
      label: { az: '“təsirli et”', en: '“make it impressive”' },
      mood: 'happy',
      says: { az: 'bankda beş il! haradan gəldi? mən gətirdim!', en: 'five years at a bank! from where? i blew it in!' },
      example: paper('you: make my CV more impressive\n\nAI:  “experienced engineer, 5 years\n     in banking, led a team of 12,\n     built tea-orders for millions of\n     users”'),
      meaning: {
        az: 'yalnız `tea-orders` doğrudur, qalanını AI uydurub. mətn səliqəlidir, ona görə səhv gözə dəymir. (AI-ın cavabını nümunə üçün biz yazmışıq.)',
        en: 'only `tea-orders` is true, the AI made up the rest. the text looks neat, so the mistake is not easy to see. (we wrote this answer of the AI as an example.)',
      },
      Picture: AiAdded,
    },
    {
      label: { az: 'həddi olan prompt', en: 'a prompt with limits' },
      mood: 'crying',
      says: { az: 'heç nə əlavə etməyə qoymur!', en: 'it won’t let me add anything!' },
      example: paper('fix the English of these 5 lines and\nmake them shorter. add no facts,\nnumbers or skills that are not in the\ntext. show old and new next to each\nother. if anything is unclear, ask me.'),
      meaning: {
        az: 'iş konkretdir, hədd aydındır, köhnə və yeni yan-yanadır. fərqi bir baxışda görürsən və hər dəyişikliyi özün qəbul edirsən.',
        en: 'the task is concrete, the limits are clear, and old and new stand side by side. you see the difference at a glance and accept every change yourself.',
      },
      Picture: AiLimited,
    },
    {
      label: { az: 'son yoxlama', en: 'the last check' },
      mood: 'calm',
      says: { az: 'üç sual. küləksiz.', en: 'three questions. no wind.' },
      example: paper('for every line:\n- is it true?\n- can i show or explain it?\n- would i say it like this?'),
      meaning: {
        az: 'bir “yox” varsa, sətri düzəlt və ya sil. son addım kimi mətni başqa adama da oxut: sənin görmədiyin hərf səhvini o görə bilər.',
        en: 'if one answer is “no”, fix the line or delete it. as a last step let another person read it: they may see the typo that you don’t.',
      },
      Picture: FactCheck,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'strong-line', idea: 'line',
    question: { az: 'hansı sətirdə nə edildiyi, nə ilə edildiyi və nəticə var?', en: 'which line has what was done, with what, and a result?' },
    options: [
      { az: 'xUnit ilə hesabı test etdim, 2 səhv tapdım', en: 'tested the bill with xUnit and found 2 bugs' },
      { az: 'xUnit və C# ilə yaxşı tanışam, həvəsliyəm', en: 'know xUnit and C# well and am motivated' },
      { az: 'komandada testlərə cavabdeh olmuşam', en: 'was responsible for the tests in a team' },
      { az: 'böyük layihənin hesab hissəsində iştirak etdim', en: 'took part in the billing of a big project' },
    ],
    explanation: {
      az: 'iş: hesabı test etmək. alət: xUnit. nəticə: 2 tapılmış səhv. qalanlarında nə alındığı yazılmayıb.',
      en: 'the work: testing the bill. the tool: xUnit. the result: 2 bugs found. the others don’t say what came out.',
    },
  },
  {
    kind: 'output', id: 'letters-only', idea: 'match',
    example: csharp(`string cv = "GitHub, JavaScript, SQL";
Console.WriteLine(cv.Contains("Git"));
Console.WriteLine(cv.Contains("Java"));
Console.WriteLine(cv.Contains("C#"));`, 'True\nTrue\nFalse'),
    explanation: {
      az: '`Contains` hərflərə baxır: `Git` `GitHub`-ın, `Java` da `JavaScript`-in içindədir, halbuki Java başqa dildir.',
      en: '`Contains` looks at letters: `Git` is inside `GitHub`, and `Java` inside `JavaScript`, although Java is another language.',
    },
  },
  {
    kind: 'choice', id: 'unknown-skill', idea: 'match',
    question: { az: 'elanda Docker istənilir. noxud onu bu həftə öyrənməyə başlayıb. CV-də nə yazsın?', en: 'an advert asks for Docker. noxud started learning it this week. what should the CV say?' },
    options: [
      same('Docker (learning)'),
      same('Docker (expert)'),
      { az: 'Docker, 3 il', en: 'Docker, 3 years' },
      { az: 'heç nə, öyrənmək sayılmır', en: 'nothing, learning does not count' },
    ],
    explanation: {
      az: 'söz də var, həqiqət də. uydurma səviyyə birinci sualda açılır, öyrənməyin özü isə müsbət məlumatdır.',
      en: 'the word is there and the truth too. an invented level falls apart at the first question, and learning is good news in itself.',
    },
  },
  {
    kind: 'choice', id: 'select-text', idea: 'file',
    question: { az: 'PDF-dəki mətni siçanla seçmək olmur. ən ağlabatan səbəb hansıdır?', en: 'you can’t select the text of a PDF with the mouse. what is the most likely reason?' },
    options: [
      { az: 'səhifə çox güman ki, şəkildir', en: 'the page is probably a picture' },
      { az: 'fayl xüsusi olaraq ATS üçün hazırlanıb', en: 'the file was made specially for an ATS' },
      { az: 'şrift çox kiçikdir, böyütmək lazımdır', en: 'the font is too small and has to be bigger' },
      { az: 'CV çox uzundur, bir səhifə silinməlidir', en: 'the CV is too long, one page has to go' },
    ],
    explanation: {
      az: 'seçilən mətn varsa, onu proqram da götürə bilir. şəkildə isə hərflər yox, rənglər var.',
      en: 'if text can be selected, a program can take it too. a picture has colours in it and no letters.',
    },
  },
  {
    kind: 'choice', id: 'must-and-nice', idea: 'match',
    question: {
      az: 'elan: “mütləq: C#, SQL, Git, REST. üstünlük: Azure”. səndə C#, SQL və Git var, REST-i öyrənirsən. nə edirsən?',
      en: 'an advert says: “must have: C#, SQL, Git, REST. nice to have: Azure”. you know C#, SQL and Git, and you are learning REST. what do you do?',
    },
    options: [
      { az: 'müraciət edirəm və REST-i öyrəndiyimi yazıram', en: 'i apply and write that i am learning REST' },
      { az: 'müraciət etmirəm, çünki Azure bilmirəm', en: 'i don’t apply, because i don’t know Azure' },
      { az: 'müraciət edirəm və hamısını bildiyimi yazıram', en: 'i apply and write that i know all of them' },
      { az: 'gözləyirəm ki, əvvəl beşini də mükəmməl bilim', en: 'i wait until i know all five of them perfectly' },
    ],
    explanation: {
      az: 'mütləq olanların çoxu səndədir, Azure isə yalnız üstünlükdür. öyrəndiyini əvvəldən yazmaq hamının vaxtına qənaətdir.',
      en: 'you have most of the must-haves, and Azure is only nice to have. saying what you are learning from the start saves everybody time.',
    },
  },
  {
    kind: 'choice', id: 'ai-project', idea: 'roles',
    question: { az: 'AI rolu üçün hansı sətir layihə haqqında daha çox şey deyir?', en: 'which line says more about a project for an AI role?' },
    options: [
      { az: 'RAG köməkçi: mənbəni göstərir, 20 sualdan 17-si düz', en: 'RAG helper: shows its source, 17 of 20 questions right' },
      { az: 'AI köməkçi: ən müasir modellə, çox ağıllı cavablar', en: 'AI helper: the most modern model, very smart answers' },
      { az: 'ChatGPT, Claude və başqa AI alətlərini yaxşı bilirəm', en: 'i know ChatGPT, Claude and other AI tools very well' },
      { az: 'AI ilə inqilabi layihə, heç vaxt səhv etmir', en: 'a revolutionary AI project that never makes mistakes' },
    ],
    explanation: {
      az: 'cavabın haradan gəldiyi və keyfiyyətin necə ölçüldüyü yazılıb. “ağıllı” və “heç vaxt” yoxlanmır.',
      en: 'it says where the answers come from and how the quality was measured. “smart” and “never” can’t be checked.',
    },
  },
  {
    kind: 'choice', id: 'ai-invented', idea: 'ai',
    question: { az: 'AI CV-nə “komandaya rəhbərlik etmişəm” cümləsini əlavə edib. bu, düz deyil. nə edirsən?', en: 'an AI added “led a team” to your CV. it isn’t true. what do you do?' },
    options: [
      { az: 'silirəm və qalan sətirləri də yoxlayıram', en: 'i delete it and check the other lines too' },
      { az: 'saxlayıram, çünki cümlə yaxşı səslənir', en: 'i keep it, because the sentence sounds good' },
      { az: 'saxlayıram, çünki onu mən yox, AI yazıb', en: 'i keep it, because the AI wrote it and not me' },
      { az: 'bir az yumşaldıram: “demək olar rəhbər”', en: 'i soften it a little: “almost led a team”' },
    ],
    explanation: {
      az: 'CV sənin adınladır, kimin yazmasından asılı olmayaraq. bir uydurma varsa, başqası da ola bilər.',
      en: 'the CV carries your name, no matter who wrote it. where there is one invention, there may be more.',
    },
  },
  {
    kind: 'choice', id: 'top-of-page', idea: 'page',
    question: { az: 'iş təcrübəsi olmayan yeni başlayanın CV-sində nə iş təcrübəsinin yerini tutur?', en: 'in the CV of a beginner without a job so far, what takes the place of work experience?' },
    options: [
      { az: 'layihələr', en: 'projects' },
      { az: 'hobbilər', en: 'hobbies' },
      { az: 'ailə haqqında məlumat', en: 'facts about the family' },
      { az: 'məktəb qiymətləri', en: 'school grades' },
    ],
    explanation: {
      az: 'layihə nə edə bildiyini göstərir və linklə yoxlanır.',
      en: 'a project shows what you can do, and a link lets people check it.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-pieces', idea: 'line',
    question: { az: 'güclü CV sətrində hansı üç şey olur?', en: 'which three things does a strong CV line have?' },
    options: [
      { az: 'nə etmisən, nə ilə, nə alınıb', en: 'what you did, with what, what came out' },
      { az: 'şirkət, vəzifə, maaş', en: 'the company, the title, the salary' },
      { az: 'həvəs, məsuliyyət, komanda ruhu', en: 'motivation, responsibility, team spirit' },
    ],
    explanation: { az: 'üçü də olanda sətir yoxlanır və söhbət açır.', en: 'with all three, the line can be checked and starts a conversation.' },
  },
  {
    kind: 'choice', id: 'k-ats', idea: 'file',
    question: { az: 'ATS nədir?', en: 'what is an ATS?' },
    options: [
      { az: 'müraciətləri yığan proqram', en: 'a program that collects applications' },
      { az: 'CV-ni sənin yerinə yazan AI modeli', en: 'an AI model that writes the CV for you' },
      { az: 'işə qəbul müqaviləsinin birinci səhifəsi', en: 'the first page of a contract of employment' },
    ],
    explanation: { az: 'içində söz də axtara bilər, ona görə sadə quruluş və elandakı sözlər kömək edir.', en: 'it can search them for words too, so a simple layout and the words of the advert help.' },
  },
  {
    kind: 'choice', id: 'k-number', idea: 'line',
    question: { az: 'CV-yə rəqəm yazmazdan əvvəl nəyi bilməlisən?', en: 'what do you have to know before you put a number into a CV?' },
    options: [
      { az: 'onu necə ölçdüyünü', en: 'how you measured it' },
      { az: 'başqalarının hansı rəqəmi yazdığını', en: 'which number other people write' },
      { az: 'hansı rəqəmin daha təsirli göründüyünü', en: 'which number looks more impressive' },
    ],
    explanation: { az: 'müsahibədə ilk sual çox vaxt elə budur. ölçməmisənsə, rəqəmsiz yaz.', en: 'it is often the first question in an interview. if you didn’t measure, write it without a number.' },
  },
  {
    kind: 'choice', id: 'k-two-roles', idea: 'roles',
    question: { az: 'eyni CV .NET və AI elanı üçün nə ilə fərqlənə bilər?', en: 'how may the same CV differ for a .NET and an AI advert?' },
    options: [
      { az: 'layihələrin sırası ilə', en: 'in the order of the projects' },
      { az: 'təcrübə illərinin sayı ilə', en: 'in the number of years of experience' },
      { az: 'bilmədiyin texnologiyaların siyahısı ilə', en: 'in a list of technologies you don’t know' },
    ],
    explanation: { az: 'faktlar dəyişmir, sıra dəyişir.', en: 'the facts stay the same, the order changes.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'yaxşı CV sətri nə etdiyini, nə ilə etdiyini və nə alındığını deyir, hamısı da doğrudur',
    en: 'a good CV line says what you did, with what and what came out, and all of it is true',
  },
  opening: {
    cast: { left: 'noxud', behind: 'lale', right: 'dolma' },
    Props: PagesProps,
    shots: [
      { seconds: 1.8, speaker: 'lale', text: { az: 'noxud, CV-n 23 səhifədir?!', en: 'noxud, your CV has 23 pages?!' }, moods: { lale: 'shocked', noxud: 'smug', dolma: 'sleepy' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'birinci səhifədə doğuluram!', en: 'i am born on page one!' }, moods: { noxud: 'happy', dolma: 'sleepy' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'doqquzuncuda səhər yeməyi başlayır.', en: 'on page nine, breakfast begins.' }, moods: { noxud: 'happy', lale: 'crying', dolma: 'asleep' } },
      { seconds: 2, speaker: 'lale', text: { az: 'C# haradadır? 21-ci səhifədə?', en: 'where is the C#? on page 21?' }, moods: { lale: 'furious', noxud: 'smug', dolma: 'asleep' } },
      { seconds: 1.6, speaker: 'dolma', text: { az: 'qısalt.', en: 'shorter.' }, moods: { dolma: 'calm', noxud: 'shocked', lale: 'loving' } },
    ],
  },
  parts: [onePage, threePieces, readTheAdvert, readableFile, twoRoles, aiEdits],
  mistakes: [
    {
      title: { az: 'vəzifəni yazmaq, işi yox', en: 'writing the duty and not the work' },
      wrong: paper('- responsible for the database'),
      right: paper('- designed 4 PostgreSQL tables for\n  orders and stopped double bookings\n  with a UNIQUE constraint'),
      why: {
        az: '“cavabdeh idim” nə etdiyini demir. düzəldilmiş sətirdə iş, alət və nəticə var: iki qonaq eyni masanı eyni saata yaza bilmir. (nümunə uydurmadır.)',
        en: '“responsible for” doesn’t say what you did. the corrected line has the work, the tool and the result: two guests can’t book the same table for the same hour. (the example is made up.)',
      },
    },
    {
      title: { az: 'hamıya eyni CV', en: 'the same CV for everybody' },
      wrong: paper('one file, sent to 40 adverts'),
      right: paper('for each advert:\n1. mark the must-haves\n2. move the best project to the top\n3. use the spelling of the advert\n4. add nothing that is not true'),
      why: {
        az: 'bu, 15-20 dəqiqəlik işdir və oxuyan axtardığını yuxarıda tapır. faktlar dəyişmir, yalnız sıra dəyişir.',
        en: 'it takes 15 to 20 minutes, and the reader finds what they look for at the top. the facts don’t change, only the order does.',
      },
    },
    {
      title: { az: 'bacarığı ulduzla ölçmək', en: 'measuring skills in stars' },
      wrong: paper('C#      *****\nSQL     ****\nDocker  ***'),
      right: paper('C#, SQL: used in tea-orders (link)\nDocker: learning, one container runs'),
      why: {
        az: 'ulduzun ölçüsü yoxdur: beş nəyə görə beşdir? harada işlətdiyini yazsan, oxuyan özü qiymət verə bilir.',
        en: 'stars have no scale: five out of what? if you say where you used a skill, the reader can judge for themselves.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'yeni başlayana adətən bir səhifə bəs edir', en: 'for a beginner one page is usually enough' },
      { az: 'sətir: nə etdim, nə ilə, nə alındı', en: 'a line: what i did, with what, what came out' },
      { az: 'rəqəm yalnız ölçülübsə', en: 'a number only if you measured it' },
      { az: 'elandakı yazılışı işlət, bilmədiyini yazma', en: 'use the spelling of the advert, leave out what you don’t know' },
      { az: 'bir sütun, adi başlıqlar, seçilə bilən mətn', en: 'one column, ordinary headings, text that can be selected' },
      { az: 'AI dili düzəldir, faktı yox. hər sətrə sən cavabdehsən', en: 'an AI fixes the language, not the facts. you answer for every line' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'qonaqlar CV-lərini gətirib. hərəsinə ən dürüst və faydalı cavabı ver.', en: 'the guests brought their CVs. give each one the honest and useful answer.' },
    customers: [
      {
        who: 'noxud',
        order: { az: '“proqramı 500% sürətləndirdim” yazdım. ölçməmişəm, bəs nə olsun?', en: 'i wrote “made it 500% faster”. i never measured it. so what?' },
        answers: [
          { az: 'rəqəmi sil və ya əvvəl ölç', en: 'delete the number, or measure first' },
          { az: '500 çoxdur, 200 yaz', en: '500 is too much, write 200' },
          { az: 'qalsın, heç kim soruşmaz', en: 'keep it, nobody will ask' },
        ],
      },
      {
        who: 'lale',
        order: { az: 'CV-m iki rəngli sütundadır və cədvəli var. proqram oxuyarmı?', en: 'my CV has two colourful columns and a table. can a program read it?' },
        answers: [
          { az: 'oxumaya bilər, bir sütuna keç', en: 'maybe not, go for one column' },
          { az: 'hə, rəng proqrama kömək edir', en: 'yes, colours help a program' },
          { az: 'şəklini çəkib göndər', en: 'take a photo of it and send that' },
        ],
      },
      {
        who: 'xezri',
        order: { az: 'elanda `.NET` yazılıb, məndə “dotnet”. fərqi var?', en: 'the advert says `.NET`, my CV says “dotnet”. does it matter?' },
        answers: [
          { az: 'elandakı kimi `.NET` yaz', en: 'write `.NET` like the advert' },
          { az: 'elanı olduğu kimi köçür', en: 'copy the whole advert' },
          { az: 'ikisini də sil', en: 'delete both words' },
        ],
      },
      {
        who: 'dolma',
        order: { az: 'vəsiqə. nömrə. lazımdır?', en: 'ID. number. needed?' },
        answers: [
          { az: 'yox, CV-də lazım deyil', en: 'no, not in a CV' },
          { az: 'hə, birinci sətirdə', en: 'yes, in the first line' },
          { az: 'hə, amma kiçik hərflə', en: 'yes, but in small print' },
        ],
      },
      {
        who: 'nergiz',
        order: { az: 'AI mənə “5 il təcrübə” yazıb. mən cəmi beş aydır öyrənirəm.', en: 'the AI gave me “5 years of experience”. i have been learning for five months.' },
        answers: [
          { az: 'düzəlt: beş aydır öyrənirsən', en: 'correct it: learning for five months' },
          { az: 'saxla, beş onsuz da beşdir', en: 'keep it, five is five' },
          { az: '“3 il” yaz, orta yol olsun', en: 'write “3 years” and meet in the middle' },
        ],
      },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'National Careers Service (UK): how to write a CV', url: 'https://nationalcareers.service.gov.uk/careers-advice/cv-sections' },
    { title: 'University of Georgia Career Center: how applicant tracking systems read a resume', url: 'https://career.uga.edu/news/beating_the_robots' },
    { title: 'Europass (European Union): create your CV', url: 'https://europass.europa.eu/en/create-europass-cv' },
  ],
}
