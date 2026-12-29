import type { Lesson, Part, Question } from '../../types'
import { csharp, paper } from '../doorman'
import { worksheet } from '../Worksheet'
import {
  AtTheDoor, Everybody, FortyWishes, FourPieces, HalfOfAll, LaterJar, LettersOnly, Nobody, OnePath, OpenHours, OtherWords, TooBig, ToolPile,
  WishProps,
} from './pictures'

// ---- part 1 ----

const problemFirst: Part = {
  title: { az: 'texnologiyadan yox, problemdən başla', en: 'start with a problem, not with a technology' },
  paragraphs: [
    {
      az: 'bu mövzuda öz layihəni quracaqsan. yanında bir nümunə də böyüyəcək: 404-ün qapısında duran balaca sayt, adı `Doorman`, yəni qapıçı. hər dərs ona bir addım əlavə edir, sən də eyni addımı öz ideyanla atırsan.',
      en: 'in this topic you build a project of your own. an example grows next to it: a small website that stands at the door of 404, called `Doorman`. every lesson adds one step to it, and you take the same step with your own idea.',
    },
    {
      az: 'ideyanı üç sualla yoxla. kimin problemidir? ona nə mane olur? indi bunu necə həll edir? üçüncü sual çox şey deyir: indiki yol onu qane edirsə, sənin proqramına keçməyə səbəbi yoxdur.',
      en: 'test an idea with three questions. whose problem is it? what gets in their way? how do they deal with it today? the third one tells you a lot: if they are happy with the way they do it now, they have no reason to switch to your program.',
    },
    {
      az: 'öyrənmək üçün layihədə üç şey də lazımdır: sual verə biləcəyin bir istifadəçi, işlətməyə icazən olan məlumat və vaxtında bitirə biləcəyin həcm.',
      en: 'a project for learning needs three more things: a user you can really ask, data you are allowed to use, and a size you can finish in time.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə üç ideya eşidir. hansına qulaq assın?', en: 'lalə hears three ideas. which one should she listen to?' },
  choices: [
    {
      label: { az: '“AI-lı bir şey”', en: '“something with AI”' },
      mood: 'sleepy',
      says: { az: 'gözəl. bəs kim üçün?', en: 'lovely. and who is it for?' },
      example: paper('idea:    something with AI agents\nwho:     ?\nproblem: ?\ntoday:   ?'),
      meaning: {
        az: 'burada alət var, problem yoxdur. kimin üçün, nəyi həll etdiyi yazılmayıb, ona görə işin nə vaxt bitdiyini də bilmək olmaz.',
        en: 'there is a tool here but no problem. it doesn’t say for whom or what it solves, so you can’t tell when the work is done either.',
      },
      Picture: Nobody,
    },
    {
      label: { az: '“hamı üçün sayt”', en: '“a site for everybody”' },
      mood: 'shocked',
      says: { az: 'hamı? bizdə cəmi dörd masa var!', en: 'everybody? we have four tables!' },
      example: paper('idea:    one site for all tea houses\nwho:     everybody\nproblem: they need everything\ntoday:   in many different ways'),
      meaning: {
        az: '“hamı” ilə danışmaq olmur. bir çayxananın bir problemini həll et, işə yarasa, sonra böyüdərsən.',
        en: 'you can’t talk to “everybody”. solve one problem of one tea house. if that helps, you can make it bigger later.',
      },
      Picture: Everybody,
    },
    {
      label: { az: '“qapıda sual verirlər”', en: '“they ask at the door”' },
      mood: 'happy',
      says: { az: 'bu mənəm! əlimdə çaynik, qapıda üç sual!', en: 'that’s me! a teapot in my hands, three questions at the door!' },
      example: paper('idea:    Doorman, a page for our door\nwho:     guests of 404\nproblem: they ask about the menu and\n         the tables while lale pours tea\ntoday:   they wait, or they leave'),
      meaning: {
        az: 'qonaq menyu və masa haqqında soruşur, lalənin isə əli dolu olur. indi qonaq ya gözləyir, ya çıxıb gedir. problem aydındır, menyu bizimdir, lalədən də istədiyin vaxt soruşmaq olar.',
        en: 'guests ask about the menu and the tables while lalə has her hands full. today they wait or leave. the problem is clear, the menu is our own, and you can ask lalə whenever you like.',
      },
      Picture: AtTheDoor,
    },
  ],
}

// ---- part 2 ----

const rows = '    "mint tea: no caffeine",\n    "apple cake: walnuts inside",\n    "quince jam: no nuts"'
const search = (word: string, menu = rows) =>
  `var menu = new List<string>\n{\n${menu}\n};\nint found = 0;\nforeach (string line in menu)\n{\n    if (line.Contains("${word}"))\n    {\n        Console.WriteLine(line);\n        found = found + 1;\n    }\n}\nConsole.WriteLine("found: " + found);`

const whereIsAi: Part = {
  title: { az: 'AI burada doğrudan lazımdırmı?', en: 'does this really need AI?' },
  paragraphs: [
    {
      az: 'dəqiq qaydası olan işi adi kod görsün: iş saatı, boş masa, hesab. kod hər dəfə eyni cavabı verir, hər sual üçün pul istəmir, testi də qısa olur.',
      en: 'let ordinary code do the work that has an exact rule: opening hours, free tables, the bill. code gives the same answer every time, costs nothing per question, and its test is short.',
    },
    {
      az: 'insanlar isə sualı öz sözləri ilə verir. menyuda “no caffeine” yazılıb, qonaq “məni oyaq saxlamasın” deyir. ortaq söz yoxdur, məna isə eynidir. AI-ın lazım ola biləcəyi yer budur: sərbəst dil, şəkil, uzun mətn.',
      en: 'but people ask in words of their own. the menu says “no caffeine”, and the guest says “nothing that keeps me awake”. there is no word in common, but the meaning is the same. this is where AI may be worth it: free language, pictures, long texts.',
    },
    {
      az: 'AI-ın da qiyməti var: hər sual pul və vaxt aparır, cavab da səhv ola bilər. ona görə əvvəlcədən soruş: səhv cavab nəyə başa gələr? bizdə allergiyası olan qonağa pis təsir edə bilər. deməli, `Doorman` cavabın yanında menyunun qeydini göstərəcək, allergiya sualını isə laləyə göndərəcək.',
      en: 'AI has its price too: every question costs money and time, and the answer can be wrong. so ask in advance: what would a wrong answer cost? here it could hurt a guest with an allergy. so `Doorman` will show the note from the menu next to its answer, and send questions about allergies to lalə.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud üç suala adi kodla cavab axtarır. hansında ilişir?', en: 'noxud answers three questions with plain code. where does he get stuck?' },
  choices: [
    {
      label: { az: '“açıqsınız?”', en: '“are you open?”' },
      mood: 'smug',
      says: { az: 'saata baxdım. AI-a ehtiyacım yoxdur!', en: 'i looked at the clock. no AI needed!' },
      example: csharp('Console.WriteLine(IsOpen(21));\nConsole.WriteLine(IsOpen(22));\n\nbool IsOpen(int hour) =>\n    hour >= 10 && hour < 22;', 'True\nFalse'),
      meaning: {
        az: '404 saat 10-dan 22-yə kimi işləyir. qayda bir sətirdir və hər dəfə düz cavab verir. bəlkə kod da lazım deyil: iş saatını səhifədə yazmaq bəs edir.',
        en: '404 is open from 10 to 22. the rule is one line and right every time. you may not even need code: writing the hours on the page is enough.',
      },
      Picture: OpenHours,
    },
    {
      label: { az: '“nəyin içində `nuts` var?”', en: '“what has `nuts` in it?”' },
      mood: 'happy',
      says: { az: 'üç dənədən ikisini tapdım! biri… “yoxdur” deyir?', en: 'i found two of three! one of them says… “no”?' },
      example: csharp(search('nuts'), 'apple cake: walnuts inside\nquince jam: no nuts\nfound: 2'),
      meaning: {
        az: '`Contains` hərflərə baxır. `walnuts` sözünün içində `nuts` var, `no nuts` yazısında da. ona görə qozsuz mürəbbə də siyahıya düşdü.',
        en: '`Contains` looks at letters. there is a `nuts` inside `walnuts`, and one in `no nuts` too. so the jam without nuts landed on the list as well.',
      },
      Picture: LettersOnly,
    },
    {
      label: { az: '“məni oyaq saxlamasın”', en: '“nothing that keeps me awake”' },
      mood: 'crying',
      says: { az: 'menyuda “awake” yoxdur! nanə çayı isə baxır.', en: 'no “awake” on the menu! the mint tea just looks at me.' },
      example: csharp(search('awake'), 'found: 0'),
      meaning: {
        az: 'cavab menyudadır: `mint tea`. amma `awake` sözü heç yerdə yazılmayıb, ona görə söz axtarışı 0 tapdı. model mənaya baxıb bu iki cümləni bağlaya bilər. `Doorman`-da AI yalnız bu iş üçün olacaq.',
        en: 'the answer is on the menu: `mint tea`. but the word `awake` is nowhere, so the word search found 0. a model can connect the two sentences by meaning. in `Doorman`, AI gets this job and no other.',
      },
      Picture: OtherWords,
    },
  ],
}

// ---- part 3 ----

const mvp: Part = {
  title: { az: 'MVP: balaca, amma bütöv', en: 'the MVP: small, but whole' },
  paragraphs: [
    {
      az: 'MVP (minimum viable product) məhsulun əsl insanların işlədə bildiyi ən balaca versiyasıdır. məqsədi öyrənməkdir: işlədirlərmi, harada ilişirlər? scope, yəni həcm isə nəyin bu versiyaya girdiyi, nəyin girmədiyidir.',
      en: 'an MVP (minimum viable product) is the smallest version of a product that real people can use. its purpose is to learn: do they use it, and where do they get stuck? the scope is what goes into this version and what stays out.',
    },
    {
      az: 'balaca o demək deyil ki, hər şeyin yarısı olsun. bir istifadəçi bir işi əvvəldən axıra kimi görə bilməlidir.',
      en: 'small does not mean half of everything. one user has to be able to do one thing from the beginning to the end.',
    },
    {
      az: 'hər imkan (feature) üçün soruş: bu olmasa, istifadəçi gəldiyi işi yenə görə bilərmi? görə bilirsə, onu “sonra” siyahısına yaz. siyahı itmir, yalnız gözləyir.',
      en: 'ask this about every feature: could the user still do what they came for without it? if yes, write it on the “later” list. the list is not lost, it only waits.',
    },
    {
      az: 'bizim məsləhətimiz: bütöv yolu vaxtının yarısında bitirə biləcəyin qədər kəs. testlər, serverə qoymaq və təqdimat da vaxt aparacaq.',
      en: 'our advice: cut until the whole path fits into half of your time. tests, putting it on a server and the presentation need time too.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo birinci versiyanı seçir. hansı siyahını götürsün?', en: 'samo picks the first version. which list should he take?' },
  choices: [
    {
      label: { az: '40 imkanın hamısı', en: 'all 40 features' },
      mood: 'shocked',
      says: { az: 'dron? mən hələ qaynamağı təzə öyrənmişəm.', en: 'a drone? i have only just learned to boil.' },
      example: paper('version 1\n- table map        - drone\n- online payment   - voice\n- loyalty points   - 3 more houses\n- ... and 34 more'),
      meaning: {
        az: 'hər biri maraqlıdır, amma birlikdə heç vaxt bitmir. heç bir qonaq da ondan istifadə etmədiyi üçün hansının lazım olduğunu öyrənmirsən.',
        en: 'each one sounds nice, but together they never get finished. and since no guest uses any of it, you don’t learn which ones matter.',
      },
      Picture: FortyWishes,
    },
    {
      label: { az: 'hər şeyin yarısı', en: 'half of everything' },
      mood: 'crying',
      says: { az: 'yarım stəkan çay olar. yarım stəkan yox.', en: 'half a tea is fine. half a glass is not.' },
      example: paper('version 1\nmenu:  the page, but no prices\nask:   the box, but no answer\nbook:  the form, but nothing is saved\nmap:   a grey square'),
      meaning: {
        az: 'dörd səhifə var, heç biri işi axıra çatdırmır. qonaq masa rezerv edə bilmir. minimum var, viable (işə yarayan) yoxdur.',
        en: 'there are four pages, and none of them finishes the job. a guest can’t book a table. it is minimum, but not viable, which means it is no use yet.',
      },
      Picture: HalfOfAll,
    },
    {
      label: { az: 'bir bütöv yol', en: 'one whole path' },
      mood: 'loving',
      says: { az: 'menyu, sual, masa. sonra da çay. fışşş.', en: 'the menu, a question, a table. then tea. fsssh.' },
      example: paper('version 1\n1. see the menu with prices and notes\n2. ask the menu in your own words\n3. book a table for one hour\n4. lale sees the bookings of tonight'),
      meaning: {
        az: 'qonaq menyunu görür, sual verir, bir saatlıq masa rezerv edir, lalə də bu axşamın siyahısını görür. dördüncü olmasa, masa rezerv olunar, amma heç kim bilməz. dördü birlikdə bir yoldur.',
        en: 'a guest sees the menu, asks a question and books a table for one hour, and lalə sees tonight’s list. without the fourth, a table would be booked and nobody would know. the four together are one path.',
      },
      Picture: OnePath,
    },
    {
      label: { az: '“sonra” siyahısı', en: 'the “later” list' },
      mood: 'calm',
      says: { az: 'atmadıq. bankaya qoyduq.', en: 'we didn’t throw them away. they are in a jar.' },
      example: paper('later\n- online payment: guests pay at the table\n- loyalty points: nobody asked for them\n- table map: we have 4 tables'),
      meaning: {
        az: 'hər “sonra”-nın yanında səbəb var: qonaq onsuz da masada ödəyir, xalı heç kim istəməyib, dörd masaya xəritə lazım deyil. səbəb yazılanda eyni mübahisəni hər həftə təzədən etmirsən.',
        en: 'every “later” has a reason next to it: guests pay at the table anyway, nobody asked for points, and four tables need no map. with a reason written down, you don’t have the same argument again every week.',
      },
      Picture: LaterJar,
    },
  ],
}

// ---- part 4 ----

const pitch: Part = {
  title: { az: 'pitch: bir nəfəsə layihən', en: 'the pitch: your project in one breath' },
  paragraphs: [
    {
      az: 'pitch layihənin 2-3 cümləlik izahıdır. dörd parçası var: kim üçündür, problem nədir, proqram nə edir, AI niyə lazımdır.',
      en: 'a pitch explains your project in 2 or 3 sentences. it has four pieces: who it is for, what the problem is, what the program does, and why it needs AI.',
    },
    {
      az: 'texnologiyaların adı burada deyil. dinləyən əvvəl “bu nəyə lazımdır?” sualına cavab istəyir, “nə ilə yazılıb?” sualı sonra gəlir.',
      en: 'the names of your technologies don’t belong here. first the listener wants to know what it is good for, and only later what it is made of.',
    },
    {
      az: 'pitch həm də sənin üçündür. onu iki-üç cümlədə deyə bilmirsənsə, adətən həcm hələ çox böyükdür və ya problem aydın deyil. layihə sənədlərini burada ingiliscə yazırıq, sən öz dilində yaza bilərsən.',
      en: 'the pitch is for you too. if you can’t say it in two or three sentences, the scope is often still too big or the problem is not clear yet. we write our project papers in English, and you can use your own language.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran hər pitch-dən şübhələnir. ona nə deyək?', en: 'kamran is suspicious of every pitch. what do we tell him?' },
  choices: [
    {
      label: { az: 'alətlərin adları', en: 'the names of the tools' },
      mood: 'furious',
      says: { az: 'dörd ləqəb eşitdim. bəs cinayət nədir?!', en: 'i heard four aliases. and what is the crime?!' },
      example: paper('Doorman is an ASP.NET Core app with\nEF Core, RAG and Docker.'),
      meaning: {
        az: 'dörd parçadan heç biri yoxdur: nə istifadəçi, nə problem, nə proqramın gördüyü iş, nə də AI-ın səbəbi. eyni cümləni minlərlə başqa layihə haqqında da demək olar.',
        en: 'none of the four pieces is here: no user, no problem, not what the program does, and no reason for the AI. you could say the same sentence about thousands of other projects.',
      },
      Picture: ToolPile,
    },
    {
      label: { az: 'böyük vəd', en: 'the big promise' },
      mood: 'shocked',
      says: { az: 'bütün dünya? sübutun varmı?', en: 'the whole world? do you have any proof?' },
      example: paper('Doorman will change how the whole world\ndrinks tea, and it is never wrong.'),
      meaning: {
        az: 'yoxlamaq olmur və ikinci yarısı düz deyil: AI səhv edə bilər. böyük söz bir sual doğurur, yəni sübut hanı.',
        en: 'you can’t check it, and the second half is not true: an AI can be wrong. big words raise one question, and that is where the proof is.',
      },
      Picture: TooBig,
    },
    {
      label: { az: 'dörd parça', en: 'the four pieces' },
      mood: 'happy',
      says: { az: 'kim, nə, necə, niyə. iş aydındır.', en: 'who, what, how, why. case is clear.' },
      example: paper('Doorman is for guests of 404 who have a\nquestion while lale has her hands full.\nit answers from our own menu and books\na table. people ask in their own words,\nso a model matches them with the notes.'),
      meaning: {
        az: 'kim: 404-ün qonaqları. problem: lalənin əli doludur. nə edir: menyudan cavab verir, masa rezerv edir. AI niyə: insanlar öz sözləri ilə soruşur, model bu sözləri menyunun qeydləri ilə tutuşdurur.',
        en: 'who: guests of 404. problem: lalə has her hands full. what it does: answers from the menu and books a table. why AI: people ask in their own words, and a model matches those words with the notes on the menu.',
      },
      Picture: FourPieces,
    },
  ],
}

// ---- part 5 ----

const yourTurn = worksheet({
  title: { az: 'indi sənin ideyan', en: 'now your own idea' },
  paragraphs: [
    {
      az: 'suallara qısa cavab ver. cavabların prompt-a düzülür. onu tanıdığın AI alətinə verirsən ki, ideyanı tərifləməsin, sınağa çəksin.',
      en: 'answer the questions in a few words. your answers go into a prompt. give it to an AI tool that you know, so that it tests your idea and doesn’t just praise it.',
    },
    {
      az: 'qərarı AI vermir. o, sənin istifadəçini tanımır və yanıla bilər. ən dəyərli cavab əsl insandandır: birinə göstər və “indi bunu necə edirsən?” soruş.',
      en: 'the AI does not decide. it doesn’t know your user, and it can be wrong. the most valuable answer comes from a real person: show it to one and ask “how do you do this today?”.',
    },
  ],
  who: 'noxud',
  says: { az: 'mənim ideyam: ot satan sayt!', en: 'my idea: a site that sells grass!' },
  questions: [
    { label: { az: 'kim üçündür?', en: 'who is it for?' }, ours: { az: '404-ün qonaqları', en: 'guests of 404' } },
    {
      label: { az: 'ona nə mane olur?', en: 'what gets in their way?' },
      ours: { az: 'lalənin əli dolu olanda suallarına cavab verən yoxdur', en: 'nobody answers their questions while lalə has her hands full' },
    },
    { label: { az: 'indi bunu necə həll edir?', en: 'how do they deal with it today?' }, ours: { az: 'gözləyir və ya çıxıb gedir', en: 'they wait or leave' } },
    {
      label: { az: 'birinci versiya nə edir? (ən çoxu 4 şey)', en: 'what does version 1 do? (4 things at most)' },
      ours: { az: 'menyu, menyuya sual, masa rezerv etmək, bu axşamın siyahısı', en: 'the menu, questions to the menu, booking a table, tonight’s list' },
    },
    {
      label: { az: 'AI niyə lazımdır, adi kod niyə bəs etmir?', en: 'why does it need AI, why is plain code not enough?' },
      ours: { az: 'qonaqlar menyudakı sözlərlə yox, öz sözləri ilə soruşur', en: 'guests ask in their own words and not in the words of the menu' },
    },
  ],
  prompt: {
    az: 'mən proqramlaşdırma öyrənirəm və bir layihə planlayıram.\nkim üçün: {0}\nproblem: {1}\nindi necə həll edir: {2}\nbirinci versiya: {3}\nAI niyə lazımdır: {4}\n\nkod yazma və ideyanı tərifləmə. bunları et:\n1. bu layihənin alınmamasının 3 mümkün səbəbini yaz.\n2. birinci versiyadan nəyi çıxarmaq olar? səbəbini de.\n3. AI-ın yerinə adi kod bəs edən yer varsa, göstər.\n4. əsl istifadəçiyə verəcəyim 3 sual yaz.\nbilmədiyin şeyi təxmin etmə, məndən soruş.',
    en: 'i am learning to program and planning a project.\nwho it is for: {0}\nproblem: {1}\nhow they deal with it today: {2}\nversion 1: {3}\nwhy it needs AI: {4}\n\ndo not write code and do not praise the idea. do this:\n1. name 3 possible reasons why this project could fail.\n2. what could i leave out of version 1? say why.\n3. show me any place where plain code would do instead of AI.\n4. write 3 questions for a real user.\nif you do not know something, do not guess, ask me.',
  },
  checks: [
    { az: 'səbəblər mənim layihəm haqqındadır, hər layihəyə yaraşan ümumi sözlər deyil', en: 'the reasons are about my project and not general words that fit any project' },
    { az: 'yeni imkan təklif edibsə, “sonra” siyahısına yazdım, birinci versiyaya yox', en: 'if it suggested new features, i put them on the “later” list and not into version 1' },
    { az: 'rəqəm və ya “araşdırma” göstəribsə, mənbəni özüm açıb oxudum', en: 'if it named numbers or “studies”, i opened the source and read it myself' },
    { az: 'suallardan ən azı birini əsl insana verdim', en: 'i asked a real person at least one of the questions' },
  ],
})

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'first-line', idea: 'problem',
    question: { az: 'dörd ideyadan hansı problemdən başlayır?', en: 'which of these four ideas starts with a problem?' },
    options: [
      { az: 'nərgiz sifarişləri kağızda itirir', en: 'nərgiz keeps losing orders on paper' },
      { az: 'MCP ilə işləyən bir proqram', en: 'a program that uses MCP' },
      { az: 'agentləri olan müasir sayt', en: 'a modern site with agents' },
      { az: 'hamı üçün universal köməkçi', en: 'a universal helper for everybody' },
    ],
    explanation: {
      az: 'burada adam da var, ona mane olan şey də. qalanlarında ya alətin adı, ya da ümumi söz var.',
      en: 'here is a person and something that gets in their way. the others only name a tool or stay general.',
    },
  },
  {
    kind: 'choice', id: 'today-is-fine', idea: 'problem',
    question: { az: 'samo suyun dərəcəsini termometrlə ölçür və bundan razıdır. noxud ona “istilik proqramı” yazmaq istəyir. hansı sual ideyanın zəif yerini göstərir?', en: 'samo measures the heat of the water with a thermometer and is happy with it. noxud wants to write a “heat app” for him. which question shows the weak spot of the idea?' },
    options: [
      { az: 'samo indi bunu necə həll edir?', en: 'how does samo deal with this today?' },
      { az: 'proqramın adı necə olsun?', en: 'what should the program be called?' },
      { az: 'hansı database daha sürətlidir?', en: 'which database is faster?' },
      { az: 'səhifə hansı rəngdə olsun?', en: 'which colour should the page have?' },
    ],
    explanation: {
      az: 'indiki yol onu qane edir, deməli proqrama keçməyə səbəbi yoxdur.',
      en: 'he is happy with the way he does it now, so he has no reason to switch to a program.',
    },
  },
  {
    kind: 'choice', id: 'plain-code', idea: 'ai',
    question: { az: 'bu işlərdən hansı üçün adi kod kifayətdir?', en: 'for which of these jobs is plain code enough?' },
    options: [
      { az: 'hesaba 10% xidmət haqqı əlavə etmək', en: 'adding 10% for service to the bill' },
      { az: 'qonağın şikayətini bir cümləyə yığmaq', en: 'putting a guest’s complaint into one sentence' },
      { az: 'şəkildə hansı tort olduğunu demək', en: 'saying which cake is in a photo' },
      { az: 'öz sözləri ilə yazılmış sualı anlamaq', en: 'understanding a question in free words' },
    ],
    explanation: {
      az: 'faizin dəqiq qaydası var: kod hər dəfə eyni düz cavabı verir. qalan üçü sərbəst dil və şəkildir.',
      en: 'a percentage has an exact rule: code gives the same right answer every time. the other three are free language and pictures.',
    },
  },
  {
    kind: 'output', id: 'honey-search', idea: 'ai',
    example: csharp(search('honey', '    "pakhlava: honey",\n    "saffron tea: honey",\n    "black tea: no honey"'), 'pakhlava: honey\nsaffron tea: honey\nblack tea: no honey\nfound: 3'),
    explanation: {
      az: '`Contains` mənaya yox, hərflərə baxır. `no honey` yazısında da `honey` var, ona görə balsız çay da tapıldı.',
      en: '`Contains` looks at letters and not at meaning. `no honey` contains `honey` too, so the tea without honey was found as well.',
    },
  },
  {
    kind: 'choice', id: 'half-pages', idea: 'mvp',
    question: { az: 'xəzrinin MVP-sində səkkiz səhifə var. qonaq forma doldurur, amma heç nə yadda qalmır. burada nə çatmır?', en: 'xəzri’s MVP has eight pages. a guest fills in the form, but nothing is saved. what is missing here?' },
    options: [
      { az: 'əvvəldən axıra çatan bir yol', en: 'one path that reaches the end' },
      { az: 'doqquzuncu səhifə', en: 'a ninth page' },
      { az: 'səhifələr üçün gözəl animasiya', en: 'nice animations for the pages' },
      { az: 'başqa çayxanalar üçün versiya', en: 'a version for other tea houses' },
    ],
    explanation: {
      az: 'MVP balaca ola bilər, amma işə yaramalıdır. bir işi bitirən iki səhifə bitirməyən səkkizindən yaxşıdır.',
      en: 'an MVP may be small, but it has to be useful. two pages that finish one job are better than eight that don’t.',
    },
  },
  {
    kind: 'choice', id: 'needed-now', idea: 'mvp',
    question: { az: 'yeni layihə: nərgiz sifarişi telefonda yazır, samo onu mətbəxdə oxuyur. hansı imkan birinci versiyaya girməlidir?', en: 'a new project: nərgiz types an order into a phone, and samo reads it in the kitchen. which feature has to be in version 1?' },
    options: [
      { az: 'samonun sifarişləri gördüyü siyahı', en: 'a list where samo sees the orders' },
      { az: 'sifarişlərin aylıq rəngli hesabatı', en: 'a colourful report for every month' },
      { az: 'sifarişi səslə yazdırmaq', en: 'saying an order out loud' },
      { az: 'hər qonağa bonus xalları', en: 'bonus points for every guest' },
    ],
    explanation: {
      az: 'siyahı olmasa, sifariş mətbəxə çatmır və yol yarımçıq qalır. o biri üçü olmasa da, iş görülür.',
      en: 'without the list the order never reaches the kitchen, and the path stops halfway. without the other three the job still gets done.',
    },
  },
  {
    kind: 'choice', id: 'missing-piece', idea: 'pitch',
    question: { az: 'pitch: “`Lost404` 404-ü tapa bilməyən qonaqlar üçündür. küçələrin adı yoxdur və onlar azırlar. qonaq gördüyünü yazır, proqram yolu deyir.” dörd parçadan hansı çatmır?', en: 'a pitch: “`Lost404` is for guests who can’t find 404. the streets have no names, and they get lost. a guest writes what they see, and the program tells the way.” which of the four pieces is missing?' },
    options: [
      { az: 'AI-ın niyə lazım olduğu', en: 'why it needs AI' },
      { az: 'kim üçün olduğu', en: 'who it is for' },
      { az: 'problemin nə olduğu', en: 'what the problem is' },
      { az: 'proqramın nə etdiyi', en: 'what the program does' },
    ],
    explanation: {
      az: 'qonaqlar, azmaq və yol göstərmək var. “qonaqlar gördüklərini öz sözləri ilə yazır” kimi bir səbəb isə deyilməyib.',
      en: 'the guests, getting lost and showing the way are all there. a reason like “guests describe what they see in their own words” is not.',
    },
  },
  {
    kind: 'choice', id: 'cost-of-wrong', idea: 'ai',
    question: { az: '`Doorman` allergiya haqqında sualı niyə laləyə göndərir?', en: 'why does `Doorman` send questions about allergies to lalə?' },
    options: [
      { az: 'səhv cavab insana zərər verə bilər', en: 'a wrong answer could hurt somebody' },
      { az: 'model belə sözləri oxuya bilmir', en: 'a model can’t read such words' },
      { az: 'menyuda heç bir qeyd yazılmayıb', en: 'the menu has no notes at all' },
      { az: 'belə sual heç vaxt verilmir', en: 'nobody ever asks such a question' },
    ],
    explanation: {
      az: 'AI-ı bir işə qoymazdan əvvəl səhvin nəyə başa gələcəyini soruşuruq. burada qiyməti çox yüksəkdir.',
      en: 'before we give a job to an AI, we ask what a mistake would cost. here the price is too high.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-mvp', idea: 'mvp',
    question: { az: 'MVP nədir?', en: 'what is an MVP?' },
    options: [
      { az: 'insanların işlədə bildiyi ən balaca versiya', en: 'the smallest version that people can really use' },
      { az: 'bütün imkanları olan son versiya', en: 'the final version with all its features' },
      { az: 'yalnız proqramçının gördüyü qaralama', en: 'a draft that only the programmer ever sees' },
    ],
    explanation: { az: 'onu ona görə tez çıxarırıq ki, insanların nə etdiyini görüb öyrənək.', en: 'we bring it out early so that we can watch what people do and learn from it.' },
  },
  {
    kind: 'choice', id: 'k-later', idea: 'mvp',
    question: { az: 'bir imkanı “sonra” siyahısına nə vaxt yazırıq?', en: 'when does a feature go on the “later” list?' },
    options: [
      { az: 'o olmadan da istifadəçi işini görə bilirsə', en: 'when the user can do the job without it' },
      { az: 'onu yazmaq bizə maraqlı deyilsə', en: 'when we don’t enjoy writing it' },
      { az: 'AI onu birinci təklif edibsə', en: 'when an AI was the first to suggest it' },
    ],
    explanation: { az: 'ölçü istifadəçinin gəldiyi işdir, bizim həvəsimiz yox.', en: 'the measure is what the user came for, not what we feel like doing.' },
  },
  {
    kind: 'choice', id: 'k-why-ai', idea: 'ai',
    question: { az: '`Doorman`-da AI-ın işi nədir?', en: 'what is the job of the AI in `Doorman`?' },
    options: [
      { az: 'sərbəst sualı menyunun qeydləri ilə tutuşdurmaq', en: 'matching a free question with the notes on the menu' },
      { az: 'saat 19-da boş masa olub-olmadığını hesablamaq', en: 'working out whether a table is free at 19' },
      { az: 'çayxananın açıq olub-olmadığını demək', en: 'saying whether the tea house is open' },
    ],
    explanation: { az: 'boş masa və iş saatı dəqiq qaydadır, onları kod edir.', en: 'free tables and opening hours follow exact rules, and code does those.' },
  },
  {
    kind: 'choice', id: 'k-pitch', idea: 'pitch',
    question: { az: 'pitch-ə alətlərin adlarını niyə yazmırıq?', en: 'why do we leave the names of the tools out of a pitch?' },
    options: [
      { az: 'əvvəl bunun nəyə lazım olduğu maraqlıdır', en: 'people first want to know what it is for' },
      { az: 'alətlərin adını demək qanunla qadağandır', en: 'it is against the law to name the tools' },
      { az: 'alətləri heç vaxt heç kimə demək olmaz', en: 'you must never tell anybody about the tools' },
    ],
    explanation: { az: '“nə ilə yazılıb?” sualına sonra cavab verirsən, növbəti dərs də elə bunun haqqındadır.', en: 'what it is made of comes later, and the next lesson is about that.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'bir adamın bir problemini götür, onu əvvəldən axıra həll edən ən balaca versiyanı seç və AI-ı yalnız adi kodun bəs etmədiyi yerə qoy.',
    en: 'take one problem of one kind of person, choose the smallest version that solves it from start to end, and use AI only where plain code is not enough.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'lale', right: 'samo' },
    Props: WishProps,
    shots: [
      { seconds: 2, speaker: 'lale', text: { az: 'mənə bir şey lazımdır: qapıya cavab versin.', en: 'i need one thing: answer the door for me.' }, moods: { noxud: 'happy' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'yazdım! xəritə, xallar, səs, radio…', en: 'noted! a map, points, a voice, a radio…' }, moods: { noxud: 'smug', lale: 'shocked' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: '…bir də dron! stəkanı havadan gətirsin!', en: '…and a drone! tea from the sky!' }, moods: { noxud: 'loving', lale: 'shocked', samo: 'shocked' } },
      { seconds: 1.4, moods: { noxud: 'happy', lale: 'crying', samo: 'sleepy' } },
      { seconds: 2.2, speaker: 'samo', text: { az: 'qırx istək. qapı isə hələ də döyülür.', en: 'forty wishes. and somebody still knocks.' }, moods: { samo: 'sleepy', noxud: 'shocked', lale: 'furious' } },
    ],
  },
  parts: [problemFirst, whereIsAi, mvp, pitch, yourTurn],
  mistakes: [
    {
      title: { az: 'əvvəl aləti, sonra problemi seçmək', en: 'choosing the tool first and the problem later' },
      wrong: paper('i want to build something with agents.\nwhat could they do at 404?'),
      right: paper('guests get no answer at the door.\nwhat is the simplest thing that helps?'),
      why: {
        az: 'birinci sual alətə iş axtarır, ona görə sonda heç kimin istəmədiyi proqram alına bilər. ikinci sualın cavabı bəzən AI olur, bəzən qapıya vurulan bir kağız.',
        en: 'the first question looks for work for a tool, and may end in a program that nobody asked for. the answer to the second one is sometimes AI, and sometimes a paper on the door.',
      },
    },
    {
      title: { az: 'AI-ın səhvsiz olacağını vəd etmək', en: 'promising that the AI is never wrong' },
      wrong: paper('Doorman always knows what is in the cake.'),
      right: paper('Doorman answers from the notes on our\nmenu and shows the note.\nallergies: please ask lale.'),
      why: {
        az: 'model menyunu düz oxusa da, səhv cümlə yaza bilər. birinci vədi tutmaq mümkün deyil, ikincisini isə qonaq özü yoxlaya bilir, çünki qeyd gözünün qabağındadır.',
        en: 'a model can read the menu and still write a wrong sentence. nobody can keep the first promise. the second one a guest can check, because the note is right there.',
      },
    },
    {
      title: { az: 'AI-dan “ideyam yaxşıdır?” soruşmaq', en: 'asking an AI “is my idea good?”' },
      wrong: paper('is my idea good?'),
      right: paper('name 3 possible reasons why this could\nfail, and one question for a real guest.'),
      why: {
        az: 'birinci sualda model layihəni tanımır və tərif yazması çox asandır. ikincisi konkret iş istəyir. cavabı yenə də əsl qonaqla yoxla.',
        en: 'with the first question the model knows nothing about the project, and praise is an easy reply. the second one asks for something concrete. check the result with a real guest anyway.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'üç sual: kimin problemidir, nə mane olur, indi necə həll edir', en: 'three questions: whose problem, what gets in the way, how do they deal with it today' },
      { az: 'dəqiq qayda varsa, adi kod. sərbəst dil və ya şəkildirsə, bəlkə AI', en: 'an exact rule means plain code. free language or pictures mean maybe AI' },
      { az: 'AI-dan əvvəl soruş: səhv cavab nəyə başa gələr?', en: 'before you use AI, ask what a wrong answer would cost' },
      { az: 'MVP balaca, amma bütövdür: bir iş əvvəldən axıra', en: 'an MVP is small but whole: one job from start to end' },
      { az: 'o olmadan da iş görülürsə, “sonra” siyahısına yaz, səbəbi ilə', en: 'if it works without it, put it on the “later” list, with a reason' },
      { az: 'pitch: kim, problem, nə edir, AI niyə', en: 'the pitch: who, problem, what it does, why AI' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'hərə `Doorman` üçün bir istək gətirib. ən ağıllı qərarı ver.', en: 'everybody brings a wish for `Doorman`. make the wisest decision.' },
    customers: [
      {
        who: 'noxud',
        order: { az: 'qonaqlar səhifədə kartla ödəsin! birinci versiyada!', en: 'let guests pay by card on the page! in version 1!' },
        answers: [
          { az: 'sonra: qonaq onsuz da masada ödəyir', en: 'later: guests pay at the table anyway' },
          { az: 'indi: ödənişsiz masa rezerv etmək olmaz', en: 'now: no booking works without a payment' },
          { az: 'heç vaxt: saytda kartla ödəmək olmur', en: 'never: a website can’t take cards' },
        ],
      },
      {
        who: 'lale',
        order: { az: 'masa yazılsın, amma mənə bir siyahı lazımdır, yoxsa bilmərəm.', en: 'tables get booked, but i need a list, or i won’t know.' },
        answers: [
          { az: 'indi: siyahısız yol yarımçıq qalır', en: 'now: without the list the path stops halfway' },
          { az: 'sonra: qonaq gələndə özü deyər', en: 'later: guests can tell you when they come' },
          { az: 'AI hər axşam siyahını uydursun', en: 'let an AI make up a list every evening' },
        ],
      },
      {
        who: 'xezri',
        order: { az: 'açıq olub-olmadığınızı da AI desin, vıyyy!', en: 'let the AI say whether you are open, whoosh!' },
        answers: [
          { az: 'AI lazım deyil: iş saatını səhifədə yazırıq', en: 'no AI needed: the hours stand on the page' },
          { az: 'olar: saatı model hamıdan yaxşı bilir', en: 'yes: a model knows the time better than anybody' },
          { az: 'olar: hər sualda AI olmasa, müasir deyil', en: 'yes: without AI in every answer it isn’t modern' },
        ],
      },
      {
        who: 'dolma',
        order: { az: 'yuxum qaçmasın. nə içim?', en: 'nothing that wakes me up. what do i drink?' },
        answers: [
          { az: 'AI-ın işi: sual menyudakı sözlərlə deyil', en: 'a job for the AI: these aren’t the words of the menu' },
          { az: '`Contains("wakes")` ilə menyuda axtarırıq', en: 'we search the menu with `Contains("wakes")`' },
          { az: 'cavab yoxdur, menyuda heç nə uyğun deyil', en: 'no answer, nothing on the menu fits' },
        ],
      },
      {
        who: 'kamran',
        order: { az: 'fıstığa allergiyam var. proqram mənə zəmanət versin!', en: 'i’m allergic to peanuts. i want a guarantee from the program!' },
        answers: [
          { az: 'zəmanət yox: bunu laləyə göndəririk', en: 'no guarantee: this one goes to lalə' },
          { az: 'model “fıstıq yoxdur” desə, bəs edir', en: 'if the model says “no peanuts”, that is enough' },
          { az: 'sualı saxlayıb heç bir cavab vermirik', en: 'we keep the question and don’t reply at all' },
        ],
      },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Agile Alliance: minimum viable product (MVP)', url: 'https://www.agilealliance.org/glossary/mvp/' },
    { title: 'Google, People + AI Guidebook: user needs, and when AI is worth it', url: 'https://pair.withgoogle.com/chapter/user-needs/' },
    { title: 'Google, Rules of Machine Learning: rule 1', url: 'https://developers.google.com/machine-learning/guides/rules-of-ml' },
  ],
}
