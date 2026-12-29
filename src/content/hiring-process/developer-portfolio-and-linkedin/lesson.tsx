import type { Lesson, Part, Question } from '../../types'
import { paper, same, terminal } from '../house'
import {
  BigTitle, ClearSteps, ClearTitle, CopiedOnes, EmptyReadme, GoodReadme, Nameless, NotYours, OneCommit, ProjectProps, RevokeFirst, ShortMessage,
  Silence, SixManat, StillThere, StrangeOffer, TeamPart, TenStarted, TwoLists, TwoWhole,
} from './pictures'
import { clearSteps, complete, deletedKey, forgotten, nameless, oneCommit } from './project'

// ---- part 1 ----

const fewButWhole: Part = {
  title: { az: 'iki-üç bitmiş layihə', en: 'two or three finished projects' },
  paragraphs: [
    {
      az: 'portfolio işlərini göstərdiyin yerdir. proqramçı üçün bu, çox vaxt GitHub profilidir, ayrıca sayt şərt deyil. baxan adamın vaxtı azdır: on başlanmış layihədə nəyə baxacağını bilmir, iki bitmiş layihədə isə bilir. (bu hissədəki nümunələr uydurmadır.)',
      en: 'a portfolio is the place where you show your work. for a developer it is often a GitHub profile, and you don’t need a website of your own. a visitor has little time: with ten started projects they don’t know where to look, with two finished ones they do. (the samples in this part are made up.)',
    },
    {
      az: '“bitmiş” böyük demək deyil. bir işi əvvəldən axıra görür, başqa kompüterdə də açılır, README-si və vacib yerlər üçün bir neçə testi var. GitHub profilində ən yaxşı işlərini yuxarıya bərkidə bilərsən (pin), ən çoxu altısını.',
      en: '“finished” does not mean big. it does one job from start to end, it also runs on another computer, and it has a README and a few tests for the important places. on a GitHub profile you can pin your best work to the top, six pieces at most.',
    },
    {
      az: 'haradan başlayasan? bu kursun “AI yekun layihəsi” mövzusu məhz belə layihə qurur. dərsə baxıb köçürülən tətbiqi də göstərmək olar, amma içində sənin öz qərarların olsun: başqa mövzu, yeni funksiya, öz testlərin.',
      en: 'where to start? the topic “AI capstone project” of this course builds exactly such a project. you may also show an app that you followed from a tutorial, but let it have decisions of your own: another subject, a new feature, your own tests.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud profilinə nə qoysun?', en: 'what should noxud put on his profile?' },
  choices: [
    {
      label: { az: 'on başlanğıc', en: 'ten beginnings' },
      mood: 'smug',
      says: { az: 'on ədəd! saymaq bilirsən?', en: 'ten of them! can you count?' },
      example: paper('tea-app       2 years without a change\ntea-app-2     no README\ntea-app-new   does not build\nchat          empty\n... and 6 more'),
      meaning: {
        az: 'baxan adam birinci açdığı layihəyə görə fikir yürüdür, o da işləmir. on ad heç bir bacarığı göstərmir. yarımçıqları silməyə ehtiyac yoxdur: onları private et (yalnız sən görəcəksən) və yaxşıları yuxarı bərkit.',
        en: 'visitors judge by the first project they open, and it does not run. ten names show no skill. you don’t have to delete the unfinished ones: make them private, so that only you see them, and pin the good ones.',
      },
      Picture: TenStarted,
    },
    {
      label: { az: 'üç köçürülmüş dərs', en: 'three copied tutorials' },
      mood: 'happy',
      says: { az: 'videodakı kimi oldu! hətta adı da eynidir.', en: 'just like in the video! even the name.' },
      example: paper('todo-app       as in the video\nweather-app    as in the video\ncalculator     as in the video'),
      meaning: {
        az: 'öyrənmək üçün yaxşıdır, amma sənin nə düşündüyün görünmür. müsahibədə “niyə belə etdin?” sualına cavab “videoda belə idi” olacaq. birini götür, öz ideyanla dəyiş, səbəbini də yaz.',
        en: 'it is good for learning, but it does not show what you were thinking. in an interview the answer to “why did you do it like this?” would be “the video did it”. take one, change it with an idea of your own, and write down why.',
      },
      Picture: CopiedOnes,
    },
    {
      label: { az: 'iki bütöv layihə', en: 'two whole projects' },
      mood: 'loving',
      says: { az: 'ikisi də açılır! özüm də inanmıram!', en: 'both of them run! i can’t believe it!' },
      example: paper('tea-orders     ASP.NET Core, EF Core\n  orders for a tea house, 14 tests\nmenu-helper    C#, RAG\n  answers questions about the menu\n  and shows where the answer is from'),
      meaning: {
        az: 'hər adın altında bir sətir var: nə edir və nə ilə yazılıb. biri backend-i, o biri AI-ı göstərir.',
        en: 'under every name there is a line: what it does and what it is made with. one shows backend work, the other one AI.',
      },
      Picture: TwoWhole,
    },
  ],
}

// ---- part 2 ----

const stranger = 'git clone shared.git tea-bill\ncd tea-bill\ndotnet run bill.cs 3'

const readme: Part = {
  title: { az: 'README: yad adam da işə salsın', en: 'the README: let a stranger run it' },
  paragraphs: [
    {
      az: '`README.md` layihənin əsas qovluğunda duran mətndir, GitHub onu repository səhifəsində özü göstərir. baxanların çoxu üçün birinci səhifə odur, kod ondan sonra gəlir.',
      en: '`README.md` is a text in the main folder of your project, and GitHub shows it on the page of the repository by itself. for many visitors it is the first page, and the code comes later.',
    },
    {
      az: 'beş şey yaz: nə edir (bir cümlə), nə lazımdır (məsələn .NET SDK, hansı versiya), hansı əmrlərlə açılır, nəticə necə görünür, nə hələ yoxdur. AI və ya başqası kömək edibsə, onu da yaz, növbəti hissələrdə buna baxacağıq.',
      en: 'write five things: what it does (one sentence), what it needs (the .NET SDK, for example, and which version), which commands start it, what the result looks like, and what is still missing. if an AI or another person helped, write that too. we get to it in a moment.',
    },
    {
      az: 'sonra yad adam sınağı: layihəni təzə qovluğa `git clone` ilə götür və yalnız README-də yazılanları et. “məndə işləyir” sözünün səbəbi çox vaxt commit olunmamış fayldır, onu belə tapırsan.',
      en: 'then comes the stranger test: get the project into a new folder with `git clone`, and do only what the README says. behind “it works on my computer” there is often a file that was never committed, and this is how you find it.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz yad adam olub layihəni açır. hansını?', en: 'nərgiz plays the stranger. which version?' },
  choices: [
    {
      label: { az: '“məndə işləyir”', en: '“it works on my computer”' },
      mood: 'crying',
      says: { az: 'README bir sözdür. o da ad.', en: 'the README is one word. and it is the name.' },
      example: terminal(forgotten, stranger, "Cloning into 'tea-bill'...\ndone.\nmenu.txt is missing"),
      meaning: {
        az: 'müəllif `menu.txt` faylını heç vaxt commit etməyib. öz kompüterində fayl var, ona görə heç nə hiss etməyib. təzə qovluq bunu bir dəqiqəyə göstərdi.',
        en: 'the author never committed the file `menu.txt`. it is there on their own computer, so they noticed nothing. a new folder showed it within a minute.',
      },
      Picture: EmptyReadme,
    },
    {
      label: { az: 'yaxşı README', en: 'a good README' },
      mood: 'happy',
      says: { az: 'oxudum. sual vermədim. qəribə hissdir.', en: 'i read it. i asked nobody. strange feeling.' },
      example: paper('# tea-bill\ncounts the bill for the tea.\n\n## run it\nyou need the .NET 10 SDK.\n  dotnet run bill.cs 3\nit prints: 6 manat\nthe price of a glass is in menu.txt.\n\n## not there yet\ndiscounts, more than one kind of tea'),
      meaning: {
        az: 'nə edir, nə lazımdır, hansı əmr, nə çıxmalıdır, nə çatmır. “hələ yoxdur” bölməsi zəiflik deyil: layihənin həddini bildiyini göstərir. (nümunə uydurmadır.)',
        en: 'what it does, what it needs, which command, what should come out, what is missing. the part “not there yet” is not a weakness: it shows that you know the limits of your project. (the example is made up.)',
      },
      Picture: GoodReadme,
    },
    {
      label: { az: 'sınaqdan keçəndə', en: 'when it passes the test' },
      mood: 'smug',
      says: { az: 'altı manat. mən yadam, amma alındı.', en: 'six manat. i am a stranger, and it worked.' },
      example: terminal(complete, stranger, "Cloning into 'tea-bill'...\ndone.\n6 manat"),
      meaning: {
        az: 'bu dəfə `menu.txt` də commit olunub. clone, qovluğa keçid, bir əmr və README-də vəd olunan cavab. (burada `shared.git` GitHub-dakı ünvanın yerindədir.)',
        en: 'this time `menu.txt` was committed too. a clone, into the folder, one command, and the answer that the README promised. (here `shared.git` stands for an address on GitHub.)',
      },
      Picture: SixManat,
    },
  ],
}

// ---- part 3 ----

const history: Part = {
  title: { az: 'commit tarixçəsi işin gedişini göstərir', en: 'the commit history shows how you work' },
  paragraphs: [
    {
      az: 'repository açıqdırsa, commit-lər də açıqdır. onlara baxan adam işin necə böyüdüyünü görür: kiçik addımlar, aydın mesajlar, səhv və onun düzəlişi. hər kəs onları oxumur, amma oxuyan üçün bu, sənin iş üslubundur.',
      en: 'if a repository is public, its commits are public too. someone who looks at them sees how the work grew: small steps, clear messages, a mistake and its fix. not everybody reads them, but for those who do, this is how you work.',
    },
    {
      az: 'yaxşı mesaj nəyin dəyişdiyini deyir: “fix the bill for 0 glasses”. bunun üçün hər bitmiş addımdan sonra commit et. commit-in özünü “Git-ə giriş və əsas əmrlər” dərsi izah edir.',
      en: 'a good message says what changed: “fix the bill for 0 glasses”. for that, commit after every finished step. the lesson “introduction to Git & basic commands” explains commits themselves.',
    },
    {
      az: 'tarixçəni gözəl görünsün deyə uydurma. tələsik commit-lərin varsa, qalsın, növbətiləri yaxşı yaz. aralıqsız yaşıl kvadratlar da məqsəd deyil: istirahət günü keyfiyyətə zərər vermir.',
      en: 'don’t invent a history to look good. if some of your commits were hasty, leave them and write the next ones better. an unbroken row of green squares is not a goal either: a day off does not hurt the quality.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran izlərə baxır. hansı tarixçə?', en: 'kamran follows the tracks. which history?' },
  choices: [
    {
      label: { az: 'bir commit', en: 'one commit' },
      mood: 'furious',
      says: { az: 'bütün iş bir gecədə? izlər silinib!', en: 'all of it in one night? someone wiped the tracks!' },
      example: terminal(oneCommit, 'git log --oneline', '9f8a829 final'),
      meaning: {
        az: 'layihə yaxşı ola bilər, amma necə yarandığı görünmür. işi başqa yerdə yazıb sonda bir dəfəyə yükləmisənsə, bunu README-də bir cümlə ilə de.',
        en: 'the project may be good, but nobody can see how it came about. if you wrote it somewhere else and uploaded it in one go, say so in one sentence of the README.',
      },
      Picture: OneCommit,
    },
    {
      label: { az: '“fix fix”', en: '“fix fix”' },
      mood: 'shocked',
      says: { az: '“asdf”? bu şifrəni aça bilmirəm.', en: '“asdf”? i can’t break this code.' },
      example: terminal(nameless, 'git log --oneline', '8d3b920 fix fix\ndf98916 fix 2\n9e3594b fix\n952d72c asdf\nc335566 start'),
      meaning: {
        az: 'addımlar var, amma heç biri nə etdiyini demir. bir ay sonra hansı “fix”-in nəyi düzəltdiyini sən özün də bilməyəcəksən.',
        en: 'there are steps, but none of them says what it did. in a month you won’t know yourself which “fix” fixed what.',
      },
      Picture: Nameless,
    },
    {
      label: { az: 'aydın addımlar', en: 'clear steps' },
      mood: 'happy',
      says: { az: 'səhv, sübut, düzəliş. gözəl iş!', en: 'mistake, proof, fix. beautiful work!' },
      example: terminal(clearSteps, 'git log --oneline', '25d1bb0 explain how to run it\n55906a0 fix the bill for 0 glasses\n5471470 test the bill for 0 glasses\n312125c save orders in the database\nfbaa5c5 add the menu page'),
      meaning: {
        az: 'aşağıdan yuxarı oxu: səhifə, database, səhvi göstərən test, düzəliş, izah. səhvin tarixçədə qalması pis deyil, onu necə tapıb düzəltdiyin görünür.',
        en: 'read it from the bottom up: a page, the database, a test that shows a bug, the fix, the explanation. a bug in the history is fine, because it shows how you found and fixed it.',
      },
      Picture: ClearSteps,
    },
  ],
}

// ---- part 4 ----

const aiNote: Part = {
  title: { az: 'AI nə edib? açıq yaz', en: 'what did the AI do? say it openly' },
  paragraphs: [
    {
      az: 'bu gün çox adam kodu AI ilə yazır, bunu gizlətməyə ehtiyac yoxdur. baxan adamı başqa şey maraqlandırır: qərarları kim verib, kod necə yoxlanıb və sən onu izah edə bilirsənmi? (bu hissədəki nümunələr uydurmadır.)',
      en: 'many people write code with AI today, and there is no need to hide it. what a visitor would like to know is something else: who made the decisions, how was the code checked, and can you explain it? (the samples in this part are made up.)',
    },
    {
      az: 'README-də üç sətir bəs edir: AI nəyi yazıb, mən nəyi yazıb qərar vermişəm, necə yoxlamışam. “AI kömək etdi” çox ümumi sözdür, “formaların HTML-ini AI yazıb” isə aydındır.',
      en: 'three lines in the README are enough: what the AI wrote, what i wrote and decided, how i checked it. “AI helped” is too general, and “an AI wrote the HTML of the forms” is clear.',
    },
    {
      az: 'komanda layihəsində də belədir: öz hissəni yaz. həddi sadədir: izah edə bilmədiyin kodu öz bacarığın kimi göstərmə. əvvəl onu öyrən, ya da layihədən çıxar.',
      en: 'the same goes for a team project: say which part is yours. the limit is simple: don’t show code as your skill if you can’t explain it. learn it first, or take it out of the project.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'README-də nə yazılsın?', en: 'what should the README say?' },
  choices: [
    {
      label: { az: 'heç nə', en: 'nothing' },
      mood: 'sleepy',
      says: { az: 'bəs?', en: 'and?' },
      example: paper('## about\nmade by nergiz.'),
      meaning: {
        az: 'yalan deyil, amma sual açıq qalır. müsahibədə “bu sətir niyə belədir?” soruşulanda cavab vermək çətinləşsə, inam bütün layihəyə azalır.',
        en: 'it is not a lie, but the question stays open. if “why is this line here?” gets no answer in an interview, people trust the whole project less.',
      },
      Picture: Silence,
    },
    {
      label: { az: 'üç aydın sətir', en: 'three clear lines' },
      mood: 'happy',
      says: { az: 'düzgün.', en: 'honest.' },
      example: paper('## how it was made\nAI:       the HTML of the forms,\n          a first version of 3 tests\nme:       the tables, the API,\n          the rules of the bill,\n          all the decisions\nchecked:  i read every line, ran the\n          tests, tried the forms'),
      meaning: {
        az: 'kim nəyi edib və nə ilə yoxlanıb. indi söhbət “AI işlətmisən?” sualından “hesab qaydasını necə qurmusan?” sualına keçir, sənin danışa biləcəyin yerə.',
        en: 'who did what, and how it was checked. now the talk moves from “did you use AI?” to “how did you design the rules of the bill?”, and that is where you have something to say.',
      },
      Picture: TwoLists,
    },
    {
      label: { az: 'komanda layihəsi', en: 'a team project' },
      mood: 'calm',
      says: { az: 'hissə-hissə.', en: 'shares.' },
      example: paper('## who did what\nnergiz:  orders and their tests\nnoxud:   the menu page\nlale:    design and the README'),
      meaning: {
        az: 'komanda işi də yaxşı layihədir. amma “biz etdik” cümləsi sənin nə bildiyini demir. adları yazmazdan əvvəl adamlardan icazə al.',
        en: 'team work makes a good project too. but “we did it” does not say what you can do. ask the others before you write their names.',
      },
      Picture: TeamPart,
    },
  ],
}

// ---- part 5 ----

const neverPublic: Part = {
  title: { az: 'nəyi heç vaxt açıq qoyma', en: 'what never goes public' },
  paragraphs: [
    {
      az: 'dörd şey açıq repository-yə düşməməlidir: parol və API key, başqalarının şəxsi məlumatı, işlədiyin yerin kodu, icazəsiz başqasının işi (dostunun ev tapşırığı da). test üçün uydurma ad və nömrə yaz.',
      en: 'four things do not belong in a public repository: passwords and API keys, personal data of others, code from your workplace, and other people’s work without permission (a friend’s homework too). for tests, invent names and numbers.',
    },
    {
      az: 'faylı silib yeni commit etmək kömək etmir: köhnə commit yerindədir və onu açmaq olur. açar bir dəfə də olsa push olunubsa, birinci onu ləğv et (revoke) və təzəsini yarat. GitHub-ın öz sənədi də bu addımı birinci yazır.',
      en: 'deleting the file in a new commit does not help: the old commit is still there and can be opened. if a key was pushed even once, first revoke it and make a new one. the documentation of GitHub puts this step first too.',
    },
    {
      az: 'commit-lərdə sənin email ünvanın da görünür, istəsən, GitHub ayarlarında onu gizlədə bilərsən. açarları kodun xaricində saxlamağı “secret-lər, konfiqurasiya və dependency təhlükəsizliyi” dərsi öyrədir.',
      en: 'your email address stands in your commits as well. if you like, you can hide it in the settings of GitHub. the lesson “secrets, configuration and dependency security” teaches how to keep keys outside of the code.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri açıq repository-də nə tapsın?', en: 'what does xəzri find in your public repository?' },
  choices: [
    {
      label: { az: 'silinmiş açar', en: 'a deleted key' },
      mood: 'happy',
      says: { az: 'silmisən? mən dünənə uçuram!', en: 'you deleted it? i can fly to yesterday!' },
      example: terminal(deletedKey, 'ls\ngit log --oneline\ngit show HEAD~1:settings.txt', 'settings.example.txt\n5278ba5 remove the key\n70d84f8 add settings\nAPI_KEY=tea-7431-invented'),
      meaning: {
        az: 'qovluqda `settings.txt` yoxdur, amma bir commit əvvəlki halı `git show` bir əmrlə göstərdi (`HEAD~1` “bir addım əvvəl” deməkdir). açar uydurmadır, qayda isə əsl açarlar üçün də eynidir.',
        en: 'there is no `settings.txt` in the folder, but `git show` opened it as it was one commit ago (`HEAD~1` means “one step back”). the key is invented, but it works the same way with real ones.',
      },
      Picture: StillThere,
    },
    {
      label: { az: 'ləğv olunmuş açar', en: 'a revoked key' },
      mood: 'crying',
      says: { az: 'açar tapdım, qapı açılmır. ədalətsizlik!', en: 'i found a key and it opens nothing. unfair!' },
      example: paper('1. revoke the key where you got it\n2. make a new one\n3. keep the new one out of the code\n4. add the file to .gitignore'),
      meaning: {
        az: 'ləğv olunmuş açar tarixçədə qalsa da, heç nə açmır. ona görə tarixçəni yenidən yazmaqdan əvvəl açarı dəyişmək lazımdır.',
        en: 'a revoked key may stay in the history, but it opens nothing. that is why changing the key comes before rewriting any history.',
      },
      Picture: RevokeFirst,
    },
    {
      label: { az: 'başqasının məlumatı', en: 'somebody else’s data' },
      mood: 'smug',
      says: { az: 'qonaqların siyahısı! hamıya oxuyum?', en: 'a list of guests! shall i read it to everybody?' },
      example: paper('guests.csv\n- real names, phones, debts     no\n- “guest 1, 000-00-00, 12”      yes\n\ncode from my job                no\nmy own small example            yes'),
      meaning: {
        az: 'əsl adamların məlumatını paylaşmağa icazən yoxdur, iş yerinin kodu da sənin deyil. ideyanı göstərmək istəyirsənsə, onu sıfırdan, uydurma məlumatla yaz.',
        en: 'you have no permission to share the data of real people, and code from your workplace is not yours. if you want to show the idea, write it again from zero, with invented data.',
      },
      Picture: NotYours,
    },
  ],
}

// ---- part 6 ----

const linkedIn: Part = {
  title: { az: 'LinkedIn: qısa və düz', en: 'LinkedIn: short and true' },
  paragraphs: [
    {
      az: 'LinkedIn iş haqqında sosial şəbəkədir: şirkətlər orada adam axtarır, sən də şirkətləri. adının altındakı sətrə headline deyilir. ora üç şey sığışdır: rolun, bildiyin texnologiyalar, nə qurduğun. tanımayan adam bir baxışa nə iş gördüyünü başa düşsün. (bu hissədəki nümunələr uydurmadır.)',
      en: 'LinkedIn is a social network about work: companies look for people there, and you look for companies. the line under your name is called the headline. fit three things into it: your role, the technologies you know, what you build. somebody who doesn’t know you should get at one glance what you do. (the samples in this part are made up.)',
    },
    {
      az: 'profilin portfolio ilə eyni şeyi desin: layihələrin linki, hər birinə bir cümlə. mətni AI ilə düzəldə bilərsən, amma etmədiyin işi əlavə etməyə qoyma və son variantı öz sözlərinlə yaz. hər gün post yazmaq şərt deyil.',
      en: 'let the profile say the same as your portfolio: links to your projects, with one sentence each. you may polish the text with an AI, but don’t let it add work you never did, and write the last version in your own words. you don’t have to post every day.',
    },
    {
      az: 'tanımadığın adama yazanda qısa yaz: kimsən, niyə məhz ona yazırsan, bir sual. ehtiyat da lazımdır: “işə qəbul olunmaq üçün” pul, bank kartı və ya parol istəyən adama heç nə göndərmə, söhbəti dayandır və profili şikayət et.',
      en: 'when you write to a stranger, keep it short: who you are, why you write to them, one question. and be careful: if someone wants money, a bank card or a password “so that you get the job”, send nothing, stop the conversation and report the profile.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo profilləri oxuyur. hansını?', en: 'samo reads profiles. which one?' },
  choices: [
    {
      label: { az: 'böyük sözlər', en: 'big words' },
      mood: 'asleep',
      says: { az: '“gələcəyin lideri”... xrrr.', en: '“leader of the future”... zzz.' },
      example: paper('noxud\nAI visionary | future leader'),
      meaning: {
        az: 'nə rol var, nə texnologiya, nə iş. “.NET developer” axtaran adam bu profili tapa da bilməz, çünki həmin sözlər orada yoxdur.',
        en: 'no role, no technology, no work. somebody searching for “.NET developer” may never find this profile, because the words are not in it.',
      },
      Picture: BigTitle,
    },
    {
      label: { az: 'aydın sətir', en: 'a clear line' },
      mood: 'happy',
      says: { az: 'oxudum, başa düşdüm, oyağam.', en: 'i read it, i got it, i am awake.' },
      example: paper('nergiz\njunior .NET developer | C#, SQL, RAG\n| i build small tools for a tea house\n\nfeatured: tea-orders (link)\n  an API for a tea house, with tests'),
      meaning: {
        az: 'rol, texnologiya, iş və yoxlanan link. “junior” yazmaq zəiflik deyil: axtaran adam kimi tapdığını bilir.',
        en: 'a role, technologies, work, and a link to check it. “junior” is not a weakness: whoever is searching knows who they found.',
      },
      Picture: ClearTitle,
    },
    {
      label: { az: 'ilk mesaj', en: 'a first message' },
      mood: 'calm',
      says: { az: 'dörd sətir. çayım da soyumadı.', en: 'four lines. my tea is still hot.' },
      example: paper('hello! i am learning .NET. i read your\npost about testing APIs and tried it\nin my project (link). one question:\ndo you test the database too?\nthank you!'),
      meaning: {
        az: 'niyə məhz ona yazdığın görünür və cavab vermək çox vaxt aparmır. “mənə iş tapın” cümləsinə isə cavab yazmaq çətindir. cavab gəlməsə, bu, sənin haqqında deyil: adamların vaxtı olmur.',
        en: 'it shows why you write to this person, and it doesn’t take long to answer. “please find me a job” is hard to answer. if no reply comes, it is not about you: people are busy.',
      },
      Picture: ShortMessage,
    },
    {
      label: { az: 'şübhəli təklif', en: 'a strange offer' },
      mood: 'furious',
      says: { az: 'əvvəl pul? məndə belə kran yoxdur!', en: 'money first? i have no tap for that!' },
      example: paper('“congratulations, you are hired!\nno interview needed. send 50 for your\ntraining and a photo of your card.”'),
      meaning: {
        az: 'müsahibə yoxdur, tələsdirir, pul və kart istəyir. pul yox, məlumat yox, cavab yox. şirkət tanınmışdırsa, əlaqəsini mesajdan yox, özün başqa mənbədən tap və soruş.',
        en: 'no interview, a rush, money and a card. so no money, no data, no reply. if the company is well known, find its contact yourself in another source and not in the message, and ask there.',
      },
      Picture: StrangeOffer,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'what-to-pin', idea: 'finished',
    question: { az: 'kamranın GitHub-da 12 repository-si var. hansı ikisini yuxarı bərkitsin?', en: 'kamran has 12 repositories on GitHub. which two should he pin?' },
    options: [
      { az: 'kiçik, amma işə düşən, README-li ikisini', en: 'two small ones that run, with README and tests' },
      { az: 'ən böyük ideyası olan, amma hələ açılmayan ikisini', en: 'two with the biggest ideas that don’t run yet' },
      { az: 'ən yeni yaratdığı, içi hələ boş olan ikisini', en: 'the two newest ones, which are still empty' },
      { az: 'dostunun yazdığı ən gözəl ikisini', en: 'the two prettiest ones, written by a friend' },
    ],
    explanation: {
      az: 'balaca bitmiş iş yoxlanır. açılmayan və boş layihə heç nə göstərmir, dostun işi isə kamranın deyil.',
      en: 'small finished work can be checked. a project that doesn’t run or is empty shows nothing, and the friend’s work is not his.',
    },
  },
  {
    kind: 'choice', id: 'missing-file', idea: 'readme',
    question: {
      az: 'layihə noxudda işləyir, `git clone` edən lalədə isə `recipes.json` tapılmır. ən ağlabatan səbəb hansıdır?',
      en: 'the project works for noxud. lalə runs `git clone`, and `recipes.json` is not found. what is the most likely reason?',
    },
    options: [
      { az: 'noxud faylı commit etməyib', en: 'noxud never committed the file' },
      { az: 'lalənin internetinin sürəti azdır', en: 'lalə has a slow internet connection' },
      { az: 'README çox uzundur', en: 'the README is too long' },
      { az: '`git clone` JSON fayllarını götürmür', en: '`git clone` leaves out JSON files' },
    ],
    explanation: {
      az: '`git clone` commit olunan hər şeyi gətirir. noxudun qovluğundakı commit olunmamış fayldan isə xəbəri yoxdur.',
      en: '`git clone` brings everything that was committed. it knows nothing about a file that only lies in noxud’s folder.',
    },
  },
  {
    kind: 'choice', id: 'readme-first', idea: 'readme',
    question: { az: 'README-yə görə yad adam layihəni işə sala bilmir. hansı sətir çatmır?', en: 'a stranger can’t start the project with this README. which line is missing?' },
    example: paper('# tea-timer\nrings when the tea is ready.\nneeds the .NET 10 SDK.\nnot there yet: a nicer sound'),
    options: [
      { az: 'hansı əmrlə açıldığı', en: 'the command that starts it' },
      { az: 'proqramın nə etdiyi', en: 'what the program does' },
      { az: 'nə qurmaq lazım olduğu', en: 'what has to be installed' },
      { az: 'nəyin hələ olmadığı', en: 'what is not there yet' },
    ],
    explanation: {
      az: 'nə etdiyi, SDK və çatmayan hissə yazılıb. `dotnet run` kimi əmr isə yoxdur.',
      en: 'it says what it does, names the SDK and what is missing. a command like `dotnet run` is not there.',
    },
  },
  {
    kind: 'choice', id: 'best-message', idea: 'history',
    question: { az: 'hansı commit mesajı bir il sonra da kömək edəcək?', en: 'which commit message still helps in a year?' },
    options: [same('reject orders without a table'), same('small changes in some files'), same('final version 2, really final'), same('work from monday evening')],
    explanation: {
      az: 'nəyin dəyişdiyini deyir: masasız sifariş rədd edilir. qalanları nə vaxt və ya nə qədər olduğunu deyir, nəyin dəyişdiyini yox.',
      en: 'it says what changed: orders without a table are rejected. the others say when or how much, but not what.',
    },
  },
  {
    kind: 'choice', id: 'ai-sentence', idea: 'ai',
    question: { az: 'AI haqqında hansı README sətri baxana ən çox şey deyir?', en: 'which README line about AI tells a visitor the most?' },
    options: [
      { az: '“CSS-i AI yazıb, qaydaları və testləri mən”', en: '“an AI wrote the CSS, i wrote the tests”' },
      { az: '“bu layihədə müasir AI alətlərindən istifadə olunub”', en: '“modern AI tools were used in this project”' },
      { az: '“AI bir az kömək edib, amma çox yox”', en: '“an AI helped a little, but not much”' },
      { az: '“layihə yüksək keyfiyyətli AI kodudur”', en: '“this project is high quality AI code”' },
    ],
    explanation: {
      az: 'burada kimin nəyi etdiyi yazılıb. “istifadə olunub” və “bir az” heç bir faylı göstərmir.',
      en: 'it says who did what. “were used” and “a little” point to no file at all.',
    },
  },
  {
    kind: 'choice', id: 'pushed-key', idea: 'secrets',
    question: { az: 'API key açıq repository-yə push olunub. birinci nə edirsən?', en: 'an API key was pushed to a public repository. what do you do first?' },
    options: [
      { az: 'açarı ləğv edib təzəsini yaradıram', en: 'i revoke the key and make a new one' },
      { az: 'faylı silib yeni commit edirəm', en: 'i delete the file in a new commit' },
      { az: 'repository-nin adını dəyişirəm', en: 'i give the repository another name' },
      { az: 'README-də “istifadə etməyin” yazıram', en: 'i write “please don’t use it” in the README' },
    ],
    explanation: {
      az: 'silinən fayl köhnə commit-də qalır. ləğv olunmuş açar isə kimin əlinə düşsə də, heç nə açmır.',
      en: 'a deleted file stays in the old commit. a revoked key opens nothing, no matter who has it.',
    },
  },
  {
    kind: 'choice', id: 'headline', idea: 'linkedin',
    question: { az: 'hansı headline kimin nə iş gördüyünü aydın deyir?', en: 'which headline makes clear what this person does?' },
    options: [
      same('junior backend developer | C#, PostgreSQL'),
      same('passionate about innovation and success'),
      same('dreamer, thinker, builder of the future'),
      same('open to every opportunity in every field'),
    ],
    explanation: {
      az: 'rol və texnologiyalar var. qalanları istənilən peşənin adamı yaza bilər.',
      en: 'it has a role and technologies. a person of any profession could write the others.',
    },
  },
  {
    kind: 'choice', id: 'fee', idea: 'linkedin',
    question: { az: '“işə qəbul olundunuz, təlim üçün əvvəlcə pul köçürün”. nə edirsən?', en: '“you are hired, please pay for your training first”. what do you do?' },
    options: [
      { az: 'heç nə göndərmirəm, şikayət edirəm', en: 'i send nothing and report the profile' },
      { az: 'yalnız yarısını köçürüb gözləyirəm', en: 'i pay only half of it and wait' },
      { az: 'pul yerinə kartımın şəklini göndərirəm', en: 'i send a photo of my card instead of money' },
      { az: 'şifrəmi verirəm ki, özləri baxsınlar', en: 'i give them my password so they can look' },
    ],
    explanation: {
      az: 'iş vədi ilə pul, kart və ya parol istəmək dələduzluğun tanış əlamətidir. yarısı da puldur.',
      en: 'asking for money, a card or a password in exchange for a job is a well-known sign of fraud. half of it is money too.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-finished', idea: 'finished',
    question: { az: 'portfolio üçün “bitmiş layihə” nə deməkdir?', en: 'what does “a finished project” mean for a portfolio?' },
    options: [
      { az: 'bir işi axıra çatdırır və başqasında da açılır', en: 'it does one job to the end and runs for others too' },
      { az: 'planlaşdırılan bütün funksiyalar içindədir', en: 'every feature that was ever planned is in it' },
      { az: 'ən azı bir il dayanmadan yazılıb', en: 'it was written for at least a year without a break' },
    ],
    explanation: { az: 'çatmayan funksiyaları README-də yazmaq olar.', en: 'missing features can stand in the README.' },
  },
  {
    kind: 'choice', id: 'k-stranger', idea: 'readme',
    question: { az: '“yad adam sınağı” necə aparılır?', en: 'how do you do the “stranger test”?' },
    options: [
      { az: 'təzə clone-da yalnız README-yə əməl edirsən', en: 'you clone into a new folder and only follow the README' },
      { az: 'layihəni öz qovluğunda bir də işə salırsan', en: 'you start the project once more in your own folder' },
      { az: 'README-ni ucadan oxuyub səhvləri düzəldirsən', en: 'you read the README aloud and fix the spelling' },
    ],
    explanation: { az: 'öz qovluğunda commit olunmamış fayllar da var, ona görə orada səhv görünmür.', en: 'your own folder also has the files you never committed, so the mistake stays hidden there.' },
  },
  {
    kind: 'choice', id: 'k-ai', idea: 'ai',
    question: { az: 'AI ilə yazılmış kodu portfolio-da göstərmək olarmı?', en: 'can you show code that an AI helped to write?' },
    options: [
      { az: 'hə, payını yazıb kodu izah edə bilirsənsə', en: 'yes, if you name its share and can explain the code' },
      { az: 'yox, bir sətri AI-ındırsa, bütün layihə sayılmır', en: 'no, one line from an AI makes the project worthless' },
      { az: 'hə, amma AI haqqında heç nə yazmamaq şərti ilə', en: 'yes, as long as you don’t mention the AI anywhere' },
    ],
    explanation: { az: 'qərar, yoxlama və izah sənindirsə, danışmağa sözün var.', en: 'if the decisions, the checks and the explanation are yours, you have something to say.' },
  },
  {
    kind: 'choice', id: 'k-delete', idea: 'secrets',
    question: { az: 'açarı yeni commit-də silmək niyə bəs etmir?', en: 'why is it not enough to delete a key in a new commit?' },
    options: [
      { az: 'köhnə commit tarixçədə qalır və oxunur', en: 'the old commit stays in the history' },
      { az: 'Git silinən faylı ertəsi gün geri qaytarır', en: 'Git brings a deleted file back the next day' },
      { az: 'GitHub commit-ləri yalnız bir ildən sonra göstərir', en: 'GitHub shows commits only after a year' },
    ],
    explanation: { az: 'ona görə birinci addım açarı ləğv etməkdir.', en: 'that is why the first step is to revoke the key.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'yad adamın açıb işə sala bildiyi iki layihə on yarımçıqdan çox şey deyir',
    en: 'two projects that a stranger can open and run say more than ten unfinished ones',
  },
  opening: {
    cast: { left: 'noxud', behind: 'samo', right: 'xezri' },
    Props: ProjectProps,
    shots: [
      { seconds: 1.8, speaker: 'noxud', text: { az: 'mənim on layihəm var! on!', en: 'i have ten projects! ten!' }, moods: { noxud: 'happy', xezri: 'smug' } },
      { seconds: 1.6, speaker: 'samo', text: { az: 'əla. hansı işləyir?', en: 'great. which one works?' }, moods: { noxud: 'happy' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'hamısının... adı var.', en: 'they all have... a name.' }, moods: { noxud: 'shocked', samo: 'sleepy' } },
      { seconds: 2.4, speaker: 'xezri', text: { az: 'səkkizini apardım. heç kim soruşmadı.', en: 'i took eight. nobody asked about them.' }, moods: { xezri: 'happy', noxud: 'crying' } },
      { seconds: 2.4, speaker: 'samo', text: { az: 'iki dənə qaldı. gəl birini bitirək.', en: 'two are left. let’s finish one.' }, moods: { samo: 'happy', noxud: 'smug' } },
    ],
  },
  parts: [fewButWhole, readme, history, aiNote, neverPublic, linkedIn],
  mistakes: [
    {
      title: { az: 'README-də əmr yazmamaq', en: 'a README without a command' },
      wrong: paper('# tea-bill\na cool project. just run it!'),
      right: paper('# tea-bill\ncounts the bill for the tea.\nneeds the .NET 10 SDK.\n  dotnet run bill.cs 3\nit prints: 6 manat'),
      why: {
        az: '“işə sal” sən üçün aydındır, çünki bunu yüz dəfə etmisən. yad adam üçün əmr və gözlənən cavab lazımdır.',
        en: '“just run it” is clear to you, because you did it a hundred times. a stranger needs the command and the expected answer.',
      },
    },
    {
      title: { az: 'silinən fayla güvənmək', en: 'trusting a deleted file' },
      wrong: paper('git rm settings.txt\ngit commit -m "remove the key"\n# done, nobody saw it'),
      right: paper('1. revoke the key, make a new one\n2. git rm settings.txt\n3. commit, add it to .gitignore'),
      why: {
        az: 'köhnə commit-i hər kəs aça bilər. təhlükəsiz edən faylı silmək yox, açarı ləğv etməkdir.',
        en: 'anybody can open the old commit. what makes you safe is revoking the key and not deleting the file.',
      },
    },
    {
      title: { az: 'profildə bilmədiyini “bilirəm” yazmaq', en: 'claiming skills you don’t have' },
      wrong: paper('expert in C#, Azure, Kubernetes, AI'),
      right: paper('C#, SQL: used in tea-orders (link)\nDocker: learning, one container runs'),
      why: {
        az: 'müsahibədə hər söz sual ola bilər. sübutu olan qısa siyahı ilə danışmaq uzun siyahını müdafiə etməkdən rahatdır.',
        en: 'every word can become a question in an interview. it is more comfortable to talk about a short list with proof than to defend a long one.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'iki-üç bitmiş layihə, yuxarıya bərkidilmiş', en: 'two or three finished projects, pinned to the top' },
      { az: 'README: nə edir, nə lazımdır, əmr, nəticə, nə yoxdur', en: 'README: what it does, what it needs, command, result, what is missing' },
      { az: 'təzə qovluğa clone et və yad adam kimi aç', en: 'clone it into a new folder and open it like a stranger' },
      { az: 'commit mesajı nəyin dəyişdiyini deyir', en: 'a commit message says what changed' },
      { az: 'AI nə edib, mən nə etmişəm, necə yoxlamışam', en: 'what the AI did, what i did, how i checked it' },
      { az: 'açar push olunubsa, birinci ləğv et', en: 'if a key was pushed, revoke it first' },
      { az: 'headline: rol, texnologiya, nə qurursan', en: 'headline: role, technology, what you build' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: 'qonaq layihəyə baxır və soruşur. cavab harada yazılıb?', en: 'a visitor looks at the project and asks. where is the answer?' },
    pairs: [
      [{ az: 'bunu necə açım?', en: 'how do i start this?' }, { az: 'README-dəki əmrlər', en: 'the commands in the README' }],
      [{ az: 'iş necə böyüyüb?', en: 'how did the work grow?' }, { az: 'commit tarixçəsi', en: 'the commit history' }],
      [{ az: 'kodu kim yazıb, sən, yoxsa AI?', en: 'who wrote it, you or an AI?' }, { az: 'README-nin “kim nə edib” sətirləri', en: 'the lines “who did what” in the README' }],
      [{ az: 'ən yaxşı işin hansıdır?', en: 'which is your best work?' }, { az: 'profildə yuxarı bərkidilənlər', en: 'what is pinned on the profile' }],
      [{ az: 'adını bilmirəm, sən nə iş görürsən?', en: 'we never met, what do you do?' }, { az: 'LinkedIn-də headline', en: 'the headline on LinkedIn' }],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'GitHub Docs: about the repository README file', url: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes' },
    { title: 'GitHub Docs: pinning items to your profile', url: 'https://docs.github.com/en/account-and-profile/how-tos/profile-customization/pinning-items-to-your-profile' },
    { title: 'GitHub Docs: removing sensitive data from a repository', url: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository' },
    { title: 'GitHub Docs: setting your commit email address', url: 'https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address' },
    { title: 'LinkedIn: professional community policies', url: 'https://www.linkedin.com/legal/professional-community-policies' },
  ],
}
