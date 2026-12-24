import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  AgentAtHome, AgentInCloud, AntigravityFile, AsksFirst, ChatAnswers, ClaudeCodeFile, ClosedDoor, CompletionHints, CopilotFile,
  CursorFile, EmptyWall, HelperProps, ManyFiles, MovedTarget, OneFile, OneLine, OneQuestion, OpenDoor, RightTarget,
  SecretOnWall, SomeDoors, TwoTries, UsefulNote, VagueNote,
} from './pictures'

// Plans, conversations and files: nothing here runs. Every answer of an AI is an example that we wrote ourselves.
const text = (code: string): Example => ({ language: 'text', code })
const json = (code: string): Example => ({ language: 'json', code })

// Every answer after a command came out of a real terminal. `setup` is what happened in the folder before.
const terminal = (setup: string, code: string, prints: string) => ({ language: 'bash', setup, code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (both: string): LocalizedText => ({ az: both, en: both })

// ---- what the folder looked like before an example ----

const newRepository = 'git init -b main\ngit config user.name lale\ngit config user.email lale@404.example'
const discountCommitted = `${newRepository}
# add "if (total > 10) { total--; }" to Discount.cs
# add "bool passed = Bill(10) == 9;" to BillTest.cs
git add .
git commit -m "add the discount"`
const codeFixed = `${discountCommitted}\n# change "if (total > 10) { total--; }" to "if (total >= 10) { total--; }" in Discount.cs`
const testChanged = `${discountCommitted}\n# change "bool passed = Bill(10) == 9;" to "bool passed = Bill(10) == 10;" in BillTest.cs`
const signChangedToo = `${newRepository}
# add "tea 2" to menu.txt
# add "open 9-22" to sign.txt
# add "tea = 2" to prices.txt
git add .
git commit -m "start"
# change "tea 2" to "tea 3" in menu.txt
# change "open 9-22" to "open 9-23" in sign.txt`

const kinds: Part = {
  title: { az: 'köməkçi harada oturur?', en: 'where does the helper sit?' },
  paragraphs: [
    {
      az: 'AI kod alətlərinin dörd növü var. completion editor-da sən yazdıqca davamını təklif edir. chat sualına cavab yazır.',
      en: 'there are four kinds of AI coding tools. completion sits in your editor and suggests what comes next while you type. chat answers your questions.',
    },
    {
      az: 'agent tapşırığı özü addım-addım görür: fayl oxuyur, dəyişir, əmr işə salır. o, sənin kompüterində, terminalda və ya editor-da işləyir. cloud agent də eyni işi görür, amma uzaqdakı kompüterdə, layihənin surəti üzərində.',
      en: 'an agent works through a task by itself, step by step: it reads files, changes them and runs commands. it does this on your computer, in the terminal or in the editor. a cloud agent does the same on a computer far away, with a copy of your project.',
    },
    {
      az: 'fərq kimin hərəkət etməsindədir: completion və chat-də çox vaxt sən, agentdə isə alət. bir məhsulun içində bu növlərin bir neçəsi ola bilər.',
      en: 'the difference is who acts: with completion and chat it is mostly you, with an agent it is the tool. one product can contain several of these kinds.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'çay 3 manat olmalıdır. köməkçi harada otursun?', en: 'the tea should cost 3. where should the helper sit?' },
  choices: [
    {
      label: same('completion'),
      mood: 'calm',
      says: { az: 'çiynimin üstündən baxıb pıçıldayır.', en: 'it looks over my shoulder and whispers.' },
      example: text('# an example that we wrote\n\nyou type:   int tea =\nit adds:    3;        (grey)\n\nTab = take it\nEsc = no, thanks'),
      meaning: {
        az: 'faylı açan, sətri tapan, `Tab` basan sənsən. completion yalnız yazdığın yerin davamını təklif edir. boz mətn sən qəbul edənə qədər faylda deyil.',
        en: 'you open the file, find the line and press `Tab`. completion only suggests how to go on from where you type. the grey text is not in the file until you take it.',
      },
      Picture: CompletionHints,
    },
    {
      label: same('chat'),
      mood: 'happy',
      says: { az: 'zəng vurdum, izah etdi. işi özüm görürəm.', en: 'i called and it explained. i do the work.' },
      example: text('# an example that we wrote\n\nyou:  where do i change the tea price?\nchat: look for "tea" in Menu.cs\n      and write 3 instead of 2.'),
      meaning: {
        az: 'chat izah edir və kod göstərir, dəyişikliyi sən edirsən. yeni mövzunu anlamaq üçün rahatdır. bəzi chat pəncərələri faylı da dəyişə bilir, onda o artıq agent kimi işləyir.',
        en: 'chat explains and shows code, and you make the change. it is good for understanding something new. some chat windows can change files too, and then they work like an agent.',
      },
      Picture: ChatAnswers,
    },
    {
      label: { az: 'agent, sənin kompüterində', en: 'agent, on your computer' },
      mood: 'shocked',
      says: { az: 'mətbəxə girdi! qazanları özü açır!', en: 'it is in my kitchen! it opens the pots!' },
      example: text('# an example that we wrote\n\nyou:   make the tea cost 3\nagent: reads Menu.cs\nagent: changes line 4\nagent: runs the tests\nagent: done, look at the diff'),
      meaning: {
        az: 'sən nəticəni deyirsən, addımları agent seçir. o, sənin kompüterində sənin fayllarınla işləyir. ona görə nəyə icazəsi olduğu vacibdir.',
        en: 'you say what should come out, and the agent chooses the steps. it works on your computer with your files. so it matters what it is allowed to do.',
      },
      Picture: AgentAtHome,
    },
    {
      label: same('cloud agent'),
      mood: 'sleepy',
      says: { az: 'mən yatıram, o başqa çayxanada işləyir.', en: 'i sleep, it works in another tea house.' },
      example: text('# an example that we wrote\n\nyou:   make the tea cost 3\nagent: copies the project to its computer\nagent: works on a new branch\nagent: opens a pull request'),
      meaning: {
        az: 'noutbuku bağlaya bilərsən, iş davam edir. nəticə adətən branch və ya pull request kimi gəlir, sən oxuyub qatırsan. kompüterindəki push olunmamış dəyişikliyi isə o, adətən görmür.',
        en: 'you can close your laptop and the work goes on. the result usually comes as a branch or a pull request, and you read it before the merge. changes that you have not pushed are usually not in its copy.',
      },
      Picture: AgentInCloud,
    },
  ],
}

const fourTools: Part = {
  title: { az: 'dörd ad, dörd qovluq', en: 'four names, four files' },
  paragraphs: [
    {
      az: 'dərsin adında dörd alət var. hamısı əvvəl bir yerdən başlayıb, indi isə demək olar hər yerdədir: editor-da, terminalda, brauzerdə, cloud-da. ona görə “bu, terminal alətidir” demək artıq kifayət etmir.',
      en: 'the title of this lesson names four tools. each of them started in one place, and by now they are almost everywhere: in the editor, the terminal, the browser and the cloud. so “that is the terminal tool” does not say enough anymore.',
    },
    {
      az: 'əsl fərqlər bunlardır: kim hazırlayır, hansı modelləri işlədir, hansı hesab lazımdır, sənin işlədiyin editor və GitHub ilə necə birləşir.',
      en: 'the real differences are: who makes it, which models it uses, which account it needs, and how it fits the editor and the GitHub that you already use.',
    },
    {
      az: 'bu alətlər hər ay dəyişir. aşağıdakı kartları 2026-cı ilin dekabrında rəsmi sənədlərdən yoxlamışıq. seçməzdən əvvəl dərsin sonundakı linklərə bax.',
      en: 'these tools change every month. we checked the cards below in the official documentation in december 2026. before you choose, look at the links at the end of the lesson.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'detektiv kamran dörd qovluq yığıb. hansını açsın?', en: 'detective kamran has four files. which one should he open?' },
  choices: [
    {
      label: same('Claude Code'),
      mood: 'smug',
      says: { az: 'izi terminalda tapdım. sonra hər yerdə.', en: 'i found it in the terminal. then everywhere.' },
      example: text('made by:   Anthropic\nterminal:  claude\neditors:   VS Code, JetBrains\nalso:      desktop app, web, phone,\n           cloud\nrules in:  CLAUDE.md'),
      meaning: {
        az: 'Anthropic-in agentidir, Claude modelləri ilə işləyir. terminalda, layihənin qovluğunda `claude` yazıb açırsan. “rules in” layihənin qaydalarını yazdığın fayldır, o, 4-cü hissədədir.',
        en: 'an agent made by Anthropic that works with the Claude models. you open it in the terminal with `claude`, in the folder of your project. “rules in” is the file for the rules of your project, and part 4 explains it.',
      },
      Picture: ClaudeCodeFile,
    },
    {
      label: same('GitHub Copilot'),
      mood: 'calm',
      says: { az: 'şübhəli GitHub-da yaşayır. qeyd etdim.', en: 'the suspect lives on GitHub. noted.' },
      example: text('made by:   GitHub\neditors:   VS Code, Visual Studio,\n           JetBrains and others\nterminal:  copilot\nalso:      desktop app, github.com,\n           phone, cloud\nrules in:  .github/copilot-instructions.md'),
      meaning: {
        az: 'editor-a extension (əlavə) kimi qoşulur: həm boz təkliflər, həm chat, həm agent. GitHub-un içində də var, orada işi pull request kimi qaytara bilir. müxtəlif şirkətlərin modellərini seçmək olur.',
        en: 'it joins your editor as an extension (an add-on): grey suggestions, chat and an agent. it is also inside GitHub, where it can hand back its work as a pull request. you can choose models from different companies.',
      },
      Picture: CopilotFile,
    },
    {
      label: same('Cursor'),
      mood: 'shocked',
      says: { az: 'adını dəyişib! bığ da taxıb!', en: 'it changed its name! and wears a moustache!' },
      example: text('name now:  Grok Build\nhome:      its own editor\nterminal:  grok\nalso:      web, phone, cloud\nrules in:  .cursor/rules or AGENTS.md'),
      meaning: {
        az: 'Cursor AI ətrafında qurulmuş ayrıca editor-dur, VS Code extension-ları orada da işləyir. 2026-cı ilin noyabrında adı Grok Build oldu, indi Grok modellərini hazırlayan şirkətindir. dərslərdə və fayl adlarında köhnə adı hələ görəcəksən.',
        en: 'Cursor is an editor of its own, built around AI, and VS Code extensions work in it. in november 2026 it was renamed Grok Build, and it now belongs to the company that makes the Grok models. you will still see the old name in courses and file names.',
      },
      Picture: CursorFile,
    },
    {
      label: same('Antigravity'),
      mood: 'happy',
      says: { az: 'bir otaqda bir neçə agent! hamısını izləyirəm.', en: 'several agents in one room! i watch them all.' },
      example: text('made by:   Google\nhome:      its own desktop app\neditors:   VS Code, Visual Studio,\n           JetBrains and others\nterminal:  agy\nalso:      web, phone, cloud\nrules in:  AGENTS.md or GEMINI.md'),
      meaning: {
        az: 'Google-un agent platformasıdır, mərkəzində Gemini modelləri durur. onun proqramında bir neçə agentə ayrı-ayrı iş verib planlarına və dəyişikliklərinə bir yerdən baxmaq olur.',
        en: 'a platform for agents made by Google, with the Gemini models at its centre. in its app you can give several agents their own jobs and look at their plans and changes in one place.',
      },
      Picture: AntigravityFile,
    },
  ],
}

const choosing: Part = {
  title: { az: 'necə seçək?', en: 'how do you choose?' },
  paragraphs: [
    {
      az: '“ən yaxşısı hansıdır?” sualının cavabı bir aya köhnəlir. əvvəl işə bax: bir sətirdir, sual var, yoxsa bir neçə fayl dəyişməlidir? növü iş müəyyən edir.',
      en: 'the answer to “which one is the best?” is out of date in a month. look at the job first: is it one line, a question, or a change in several files? that chooses the kind.',
    },
    {
      az: 'sonra aləti seç. dörd sual ver: işlədiyim editor-da varmı? bu kodu həmin şirkətə göndərməyə icazəm varmı? hesabım nəyi əhatə edir? işini rahat oxuyub yoxlaya bilirəmmi?',
      en: 'then choose the tool with four questions: does it work in my editor? am i allowed to send this code to that company? what does my account cover? can i read and check its work easily?',
    },
    {
      az: 'işdə ikinci sual birincidən vacibdir: şirkət yalnız bəzi alətlərə icazə verə bilər. aydın və uzun iş varsa, cloud agent də olar. bir aləti yaxşı bilsən, o birilərinə keçmək rahat olur, çünki işin qaydası eynidir.',
      en: 'at work the second question matters more than the first: a company may allow only some tools. for a long and clear job a cloud agent is fine too. if you know one tool well, moving to another is not hard, because the way of working is the same.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgizin bu gün hansı işi var?', en: 'what job does nərgiz have today?' },
  choices: [
    {
      label: { az: 'bir sətir yazmaq', en: 'writing one line' },
      mood: 'calm',
      says: { az: 'bir stəkana görə briqada çağırmıram.', en: 'i don’t call a whole crew for one glass.' },
      example: text('job:   write one line of code\nwhere: i already see the place\n\nkind:  completion'),
      meaning: {
        az: 'yeri bilirsən və nə yazacağını bilirsən. completion yazmağı tezləşdirir. agentə tapşırıq yazıb gözləmək burada daha uzun çəkər.',
        en: 'you know the place and you know what to write. completion makes the typing faster. writing a task for an agent and waiting would take longer here.',
      },
      Picture: OneLine,
    },
    {
      label: { az: 'kodu başa düşmək', en: 'understanding code' },
      mood: 'shocked',
      says: { az: 'bu dövr niyə 5-də dayanır?', en: 'why does this loop stop at 5?' },
      example: text('job:   understand a loop\n\nkind:  chat\nask:   why does this loop stop at 5?\n       don’t change the code.'),
      meaning: {
        az: 'sənə dəyişiklik yox, izah lazımdır, ona görə chat. “kodu dəyişmə” yazmaq faydalıdır: bəzi chat-lər soruşmadan düzəltməyə başlayır.',
        en: 'you need an explanation and not a change, so take chat. it helps to write “don’t change the code”: some chats start fixing things that you only asked about.',
      },
      Picture: OneQuestion,
    },
    {
      label: { az: '6 faylı dəyişmək', en: 'changing 6 files' },
      mood: 'happy',
      says: { az: 'gəl, köməkçi! mətbəx sənindir, mən də yanındayam.', en: 'come in, helper! i will stay and watch.' },
      example: text('job:   rename Tea to Drink in 6 files\n       and run the tests\n\nkind:  agent on my computer\nfirst: git commit'),
      meaning: {
        az: 'eyni iş çox faylda təkrar olunur və nəticəni testlər yoxlaya bilir. agent üçün yaxşı işdir. əvvəl commit et ki, onun dəyişikliyi ayrıca görünsün.',
        en: 'the same work repeats in many files, and tests can check the result. that is a good job for an agent. commit first, so that its changes stand on their own.',
      },
      Picture: ManyFiles,
    },
    {
      label: { az: 'qərar verə bilmirəm', en: 'i can’t decide' },
      mood: 'smug',
      says: { az: 'ikisinə də eyni çayı dəmlətdirirəm.', en: 'i let both of them brew the same tea.' },
      example: text('1. choose one small, real job\n2. tool A does it on branch try-a\n3. tool B does it on branch try-b\n4. read both diffs\n\nwhich one did you understand faster?'),
      meaning: {
        az: 'reklama və siyahılara yox, öz işinə bax. eyni tapşırığı, eyni qaydalarla iki alətə ver və diff-ləri tutuşdur. hər ikisinə bu kodu göstərməyə icazən olsun.',
        en: 'look at your own work and not at adverts and lists. give both tools the same task with the same rules, and compare the diffs. make sure that both are allowed to see this code.',
      },
      Picture: TwoTries,
    },
  ],
}

const instructions: Part = {
  title: { az: 'divardakı dəftər: təlimat faylı', en: 'the notebook on the wall: an instruction file' },
  paragraphs: [
    {
      az: 'təzə söhbət layihəni tanımır. hər dəfə eyni qaydaları yazmamaq üçün onları bir fayla yaz: layihə nədir, necə işə salınır, necə yoxlanılır, nəyə toxunmaq olmaz. alət bu faylı söhbətin əvvəlində oxuyur.',
      en: 'a new conversation does not know your project. so that you don’t repeat the same rules every time, write them into a file: what the project is, how to run it, how to check it, what must not be touched. the tool reads this file at the start of a conversation.',
    },
    {
      az: 'ən geniş yayılmış ad `AGENTS.md`-dir, bu dörd alətin dördü də onu oxuya bilir. Claude Code-un öz faylı `CLAUDE.md`-dir: o varsa, adətən `AGENTS.md`-ə baxmır. `.md` Markdown deməkdir, yəni sadə işarələri olan adi mətn. fayl layihənin əsas qovluğunda durur.',
      en: 'the most common name is `AGENTS.md`, and all four of these tools can read it. Claude Code has its own file, `CLAUDE.md`: if there is one, it normally does not look at `AGENTS.md`. `.md` stands for Markdown, which is plain text with a few simple signs. the file lies in the main folder of the project.',
    },
    {
      az: 'qısa və dəqiq yaz: faylın hamısı hər söhbətə əlavə olunur. fayl xahişdir, kilid deyil: alət çox vaxt əməl edir, amma həmişə yox.',
      en: 'keep it short and exact: all of it is added to every conversation. the file is a request and not a lock: the tool follows it most of the time, but not always.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud təzə köməkçidir. divarda nə yazılsın?', en: 'noxud is the new helper. what should the wall say?' },
  choices: [
    {
      label: { az: 'heç nə', en: 'nothing' },
      mood: 'smug',
      says: { az: 'qayda yoxdur? onda qaydanı mən qoyuram!', en: 'no rules? then i make the rules!' },
      example: text('AGENTS.md\n\n(there is no such file)'),
      meaning: {
        az: 'alət layihənin fayllarına baxıb təxmin edir. bəzən düz tapır, bəzən isə başqa əmrlə yoxlayır, başqa üslubda yazır. növbəti söhbətdə hamısını yenidən izah edirsən.',
        en: 'the tool looks at the project and guesses. sometimes it is right, and sometimes it uses another command and another style. in the next conversation you explain it all again.',
      },
      Picture: EmptyWall,
    },
    {
      label: { az: 'dəqiq qaydalar', en: 'exact rules' },
      mood: 'happy',
      says: { az: 'aydındır! `dotnet test`, sonra “hazırdır”.', en: 'got it! `dotnet test` first, then “done”.' },
      example: text('# 404 tea house\n\n- a C# console app, .NET 10\n- run it with: dotnet run\n- after a change run: dotnet test\n- prices live only in Menu.cs\n- don’t add packages, ask me first'),
      meaning: {
        az: 'hər sətri yoxlamaq olur: test işə salınıb, ya yox? qiymət `Menu.cs`-dədir, ya başqa yerdə? “package” başqasının yazdığı hazır koddur, onu layihəyə qatmaq qərarı sənindir.',
        en: 'every line can be checked: did it run the tests or not? is the price in `Menu.cs` or somewhere else? a “package” is ready code that somebody else wrote, and it is your decision to add one.',
      },
      Picture: UsefulNote,
    },
    {
      label: { az: 'ümumi sözlər', en: 'general words' },
      mood: 'loving',
      says: { az: 'yaxşı kod? məndə hamısı yaxşıdır!', en: 'good code? all of mine is good!' },
      example: text('# rules\n\n- write good code\n- be careful\n- make no mistakes'),
      meaning: {
        az: '“yaxşı” və “diqqətli” heç nəyi dəyişmir, çünki yoxlanmır. yerinə bunu yaz: “dəyişiklikdən sonra `dotnet test` işə sal və nəticəni göstər”.',
        en: '“good” and “careful” change nothing, because nobody can check them. write this instead: “run `dotnet test` after a change and show me the result”.',
      },
      Picture: VagueNote,
    },
    {
      label: { az: 'parol da yazaq', en: 'the password too' },
      mood: 'shocked',
      says: { az: 'parolu divara yazıblar! hamı oxuyur!', en: 'the password is on the wall! for everyone!' },
      example: text('# 404 tea house\n\n- run it with: dotnet run\n- the database password: ...'),
      meaning: {
        az: 'bu faylı adətən commit edirik ki, komanda da istifadə etsin. deməli içindəki parol tarixçəyə düşür və hər söhbətdə şirkətin serverinə gedir. bura heç bir sirr yazılmır.',
        en: 'we usually commit this file so that the whole team can use it. then a password in it lands in the history, and goes to the server of a company with every conversation. no secrets in here.',
      },
      Picture: SecretOnWall,
    },
  ],
}

const permissions: Part = {
  title: { az: 'hansı açarları verək?', en: 'which keys do you hand over?' },
  paragraphs: [
    {
      az: 'agent kompüterində sənin adınla işləyir: icazə versən, sən edə bildiyin çox şeyi edə bilər. ona görə alətlərdə icazə sistemi var. hər hərəkət üçün üç cavab mümkündür: allow (soruşmadan et), ask (məndən soruş), deny (olmaz).',
      en: 'an agent works under your name on your computer: if you let it, it can do much of what you can do. this is why the tools have permissions. for every action there are three answers: allow (do it without asking), ask (ask me first), deny (no).',
    },
    {
      az: 'agent layihə qovluğundakı faylları çox vaxt soruşmadan oxuyur. oxuduğu mətn isə cavab üçün modelin serverinə gedir. sirlər adətən `.env` adlı faylda saxlanılır, ona görə onu ayrıca bağla.',
      en: 'an agent usually reads the files of the project without asking. and what it reads goes to the server of the model to get an answer. secrets often live in a file called `.env`, so lock that one separately.',
    },
    {
      az: 'aşağıdakı nümunə Claude Code-un `.claude/settings.json` faylıdır. JSON ayarları ad və dəyər cütləri kimi yazmaq formasıdır. başqa alətlərdə yeri və adı fərqlidir, fikir isə eynidir. ən möhkəm qayda: əsl açar agentin işlədiyi qovluqda ümumiyyətlə olmasın.',
      en: 'the examples below are the file `.claude/settings.json` of Claude Code. JSON is a way to write settings as names with values. other tools have another place and other names for it, but the idea is the same. the strongest rule: keep the real key out of the folder where an agent works.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'köməkçi işə başlayır. lalə hansı qaydanı yazsın?', en: 'the helper starts work. which rule should lalə write?' },
  choices: [
    {
      label: { az: 'test: allow', en: 'tests: allow' },
      mood: 'happy',
      says: { az: 'stəkanları sayırsan? say, soruşma.', en: 'counting the glasses? go on, no need to ask.' },
      example: json('{\n  "permissions": {\n    "allow": ["Bash(dotnet test)"]\n  }\n}'),
      meaning: {
        az: '`Bash(...)` terminal əmri deməkdir. `dotnet test` tez-tez lazım olur, ona görə hər dəfə soruşmasın. icazə məhz bu əmrədir, qalanlarına yox.',
        en: '`Bash(...)` means a terminal command. `dotnet test` is needed all the time, so the agent does not have to ask. the permission is for this command and not for the others.',
      },
      Picture: OpenDoor,
    },
    {
      label: { az: 'push: ask', en: 'push: ask' },
      mood: 'calm',
      says: { az: 'küçəyə çıxırsan? əvvəl mənə de.', en: 'going outside? tell me first.' },
      example: json('{\n  "permissions": {\n    "ask": ["Bash(git push *)"]\n  }\n}'),
      meaning: {
        az: '`git push` işi kompüterindən çıxarır, başqaları da görür. `*` “arxasınca nə gəlirsə” deməkdir. agent dayanıb səndən soruşur, sən də əmri oxuyub qərar verirsən. başqa cür yazılmış push bu qaydaya düşməyə bilər.',
        en: '`git push` sends the work out of your computer, and others see it. the `*` means “whatever follows”. the agent stops and asks, and you read the command and decide. a push that is written in another way may slip past this rule.',
      },
      Picture: AsksFirst,
    },
    {
      label: { az: '`.env`: deny', en: '`.env`: deny' },
      mood: 'furious',
      says: { az: 'bu şkafa yox! heç açar deşiyindən də!', en: 'not this cupboard! not even the keyhole!' },
      example: json('{\n  "permissions": {\n    "deny": ["Read(./.env)"]\n  }\n}'),
      meaning: {
        az: 'agent `.env`-i açıb oxuya bilmir. amma bu, tam divar deyil: işə saldığı bir proqram həmin faylı özü oxuya bilər. sənəd də bunu açıq yazır.',
        en: 'the agent can’t open `.env` and read it. but it is not a perfect wall: a program that the agent starts may still read the file by itself. the documentation says so too.',
      },
      Picture: ClosedDoor,
    },
    {
      label: { az: 'hər şeyə “hə”', en: '“yes” to everything' },
      mood: 'crying',
      says: { az: 'onuncu sualdan sonra oxumadım...', en: 'after ten questions i stopped reading...' },
      example: text('agent: may i run dotnet test?     yes\nagent: may i change Menu.cs?      yes\nagent: may i run rm -r orders?    yes\n\nrm -r = delete a folder'),
      meaning: {
        az: 'oxumadan verilən icazə icazə deyil. `rm -r` qovluğu silir, `.gitignore`-dakı fayllar commit-də olmadığı üçün Git onları qaytara bilmir. təkrar olunan zərərsiz əmrləri allow et ki, qalan suallar az olsun və oxunsun.',
        en: 'a yes without reading is no permission. `rm -r` deletes a folder, and files in `.gitignore` were never committed, so Git can’t bring them back. allow the harmless commands that repeat, so that few questions are left and you really read them.',
      },
      Picture: SomeDoors,
    },
  ],
}

const review: Part = {
  title: { az: 'qəbul etməzdən əvvəl: diff', en: 'before you accept: the diff' },
  paragraphs: [
    {
      az: 'alət hansı olursa olsun, axırda qarşında diff durur: editor-da rəngli sətirlər, terminalda `git diff`, cloud agentdə pull request. “accept” düyməsi “oxudum və razıyam” deməkdir.',
      en: 'whatever the tool, at the end there is a diff in front of you: coloured lines in the editor, `git diff` in the terminal, a pull request from a cloud agent. the button “accept” means “i read this and i agree”.',
    },
    {
      az: 'əvvəl siyahıya bax: `git diff --name-only` yalnız dəyişmiş faylların adını yazır. gözləmədiyin fayl varsa, oradan başla. (təzə, hələ izlənməyən fayllar burada görünmür, onları `git status` göstərir.)',
      en: 'look at the list first: `git diff --name-only` prints only the names of the changed files. if there is a file that you did not expect, start there. (new files that are not tracked yet are not in it, `git status` shows those.)',
    },
    {
      az: 'sonra testlərə bax. test gözlənilən nəticəni yoxlayan koddur. “testlər keçir” sözünün iki yolu var: kod düzəlib, ya da testin özü dəyişib. fərqi yalnız diff göstərir.',
      en: 'then look at the tests. a test is code that checks a result against what we expect. there are two ways to make “the tests pass” true: the code was fixed, or the test was changed. only the diff shows which.',
    },
  ],
  who: 'dolma',
  tryIt: { az: '10 manatlıq hesab 9 olmalıdır, test keçmir. agent “düzəltdim” dedi. dolma nəyə baxsın?', en: 'a bill of 10 should become 9, and the test fails. the agent says “fixed”. what should dolma look at?' },
  choices: [
    {
      label: { az: 'fayl siyahısına', en: 'the list of files' },
      mood: 'calm',
      says: { az: 'bir.', en: 'one.' },
      example: terminal(codeFixed, 'git diff --name-only', 'Discount.cs'),
      meaning: {
        az: 'bir fayl dəyişib və bu, endirim qaydasının yazıldığı fayldır. test faylına toxunulmayıb. başlanğıc yaxşıdır, indi içinə baxaq.',
        en: 'one file changed, and it is the one with the rule for the discount. the test file was not touched. a good start, now let us look inside.',
      },
      Picture: OneFile,
    },
    {
      label: { az: 'düzgün düzəlişə', en: 'a real fix' },
      mood: 'happy',
      says: { az: 'düz.', en: 'right.' },
      example: terminal(codeFixed, 'git diff', 'diff --git a/Discount.cs b/Discount.cs\nindex c5c00e8..2143626 100644\n--- a/Discount.cs\n+++ b/Discount.cs\n@@ -1 +1 @@\n-if (total > 10) { total--; }\n+if (total >= 10) { total--; }'),
      meaning: {
        az: '`>` işarəsi `>=` oldu: indi düz 10 da endirim alır. test həmin testdir, kod isə düzəlib. ox hədəfə dəydi.',
        en: '`>` became `>=`: now a bill of exactly 10 gets the discount too. the test is the same and the code was fixed. the arrow hit the target.',
      },
      Picture: RightTarget,
    },
    {
      label: { az: 'dəyişdirilmiş testə', en: 'a changed test' },
      mood: 'furious',
      says: { az: 'hiylə.', en: 'cheating.' },
      example: terminal(testChanged, 'git diff', 'diff --git a/BillTest.cs b/BillTest.cs\nindex 50505d1..e799704 100644\n--- a/BillTest.cs\n+++ b/BillTest.cs\n@@ -1 +1 @@\n-bool passed = Bill(10) == 9;\n+bool passed = Bill(10) == 10;'),
      meaning: {
        az: 'test indi keçir, amma səhv yerindədir: 10 manatlıq hesab yenə endirim almır. agent kodu yox, gözləntini dəyişib, yəni hədəfi oxun yanına çəkib. qəbul etmə, “testi dəyişmə, kodu düzəlt” yaz.',
        en: 'the test passes now, but the mistake is still there: a bill of 10 gets no discount. the agent changed what we expect and not the code. it moved the target to the arrow. don’t accept it, write “leave the test alone and fix the code”.',
      },
      Picture: MovedTarget,
    },
  ],
}

const teaRules = '{\n  "permissions": {\n    "allow": ["Bash(dotnet build)"],\n    "ask": ["Bash(git push *)"],\n    "deny": ["Read(./.env)"]\n  }\n}'

const quiz: Question[] = [
  {
    kind: 'choice', id: 'grey-text', idea: 'kinds',
    question: { az: 'sən yazırsan, kursorun yanında boz mətn görünür, `Tab` basanda fayla düşür. bu, hansı növdür?', en: 'you type, grey text shows up next to the cursor, and `Tab` puts it into the file. which kind is this?' },
    options: [same('completion'), same('chat'), { az: 'terminaldakı agent', en: 'an agent in the terminal' }, same('cloud agent')],
    explanation: {
      az: 'completion yazdığın yerin davamını təklif edir. nəyin fayla düşəcəyini hər dəfə sən təsdiq edirsən.',
      en: 'completion suggests how to go on from where you are typing. you confirm every piece that gets into the file.',
    },
  },
  {
    kind: 'choice', id: 'closed-laptop', idea: 'kinds',
    question: { az: 'tapşırıq verdin, noutbuku bağladın. bir saatdan sonra GitHub-da pull request gözləyir. işi kim, harada görüb?', en: 'you gave a task and closed your laptop. an hour later a pull request is waiting on GitHub. who did it, and where?' },
    options: [
      { az: 'cloud agent, uzaq kompüterdə, layihənin surətində', en: 'a cloud agent, on a computer far away, in a copy of the project' },
      { az: 'terminaldakı agent, bağlı noutbukun öz fayllarında', en: 'an agent in the terminal, in the files of the closed laptop' },
      { az: 'completion, editor-da axırıncı açıq qalan faylda', en: 'completion, in the last file that was open in the editor' },
      { az: 'chat, sənin brauzerində açıq qalmış pəncərədə', en: 'chat, in a window that was left open in your browser' },
    ],
    explanation: {
      az: 'noutbuk bağlı olanda üstündəki agent də dayanır. cloud agentin öz kompüteri var, işi pull request kimi qaytarır.',
      en: 'when a laptop is closed, an agent on it stops as well. a cloud agent has its own computer and hands the work back as a pull request.',
    },
  },
  {
    kind: 'choice', id: 'fit-the-job', idea: 'choosing',
    question: { az: '`GetSum` method-unun adı 9 faylda dəyişməli, sonra testlər işə salınmalıdır. hansı növ daha uyğundur?', en: 'the method `GetSum` needs a new name in 9 files, and then the tests have to run. which kind fits best?' },
    options: [
      { az: 'kompüterindəki agent, əvvəlcə commit etməklə', en: 'an agent on your computer, after a commit' },
      { az: 'completion, hər faylda bir-bir yazmaqla', en: 'completion, by typing it in every file' },
      { az: 'chat, yalnız “bu method nə edir?” sualı ilə', en: 'chat, with the question “what does it do?”' },
      { az: 'heç biri, AI bir neçə faylla işləyə bilmir', en: 'none, an AI can’t work with several files' },
    ],
    explanation: {
      az: 'iş çox fayldadır, aydındır və testlə yoxlanır. commit isə agentin dəyişikliyini səninkindən ayırır.',
      en: 'the job is spread over many files, it is clear, and tests can check it. the commit keeps the agent’s changes apart from yours.',
    },
  },
  {
    kind: 'choice', id: 'at-work', idea: 'choosing',
    question: { az: 'işdəki kod məxfidir. təzə AI aləti çox tərifləyirlər. birinci nəyi öyrənirsən?', en: 'the code at work is secret, and everybody praises a new AI tool. what do you find out first?' },
    options: [
      { az: 'bu kodu həmin alətə göstərməyə icazəm varmı', en: 'whether i am allowed to show it this code' },
      { az: 'internetdəki siyahıda neçənci yerdədir', en: 'which place it has on a list on the internet' },
      { az: 'cavabları o birilərdən neçə saniyə tezdir', en: 'how many seconds faster its answers are' },
      { az: 'ayarlarda tünd rəngli görünüşü varmı', en: 'whether its settings have a dark theme' },
    ],
    explanation: {
      az: 'alətin oxuduğu kod başqa şirkətin serverinə gedir. icazə yoxdursa, sürət və yer artıq maraqlı deyil.',
      en: 'the code that a tool reads goes to the server of another company. without permission, speed and rank don’t matter.',
    },
  },
  {
    kind: 'choice', id: 'useful-rule', idea: 'instructions',
    question: { az: '`AGENTS.md`-dəki hansı sətir agentə ən çox kömək edir?', en: 'which line in `AGENTS.md` helps an agent the most?' },
    options: [
      { az: '“tarixlər yalnız `Dates.cs`-də formatlanır”', en: '“dates are formatted only in `Dates.cs`”' },
      { az: '“həmişə təmiz və peşəkar kod yaz”', en: '“always write clean, professional code”' },
      { az: '“çalış ki, heç vaxt səhv etməyəsən”', en: '“try never to make a mistake”' },
      { az: '“server-in parolu bu fayldadır: ...”', en: '“the server password is here: ...”' },
    ],
    explanation: {
      az: 'dəqiq qaydaya əməl olunub-olunmadığını görmək olur. ümumi arzunu yoxlamaq olmur, parol isə bura heç yazılmır.',
      en: 'you can see whether an exact rule was followed. a general wish can’t be checked, and a password never goes in here.',
    },
  },
  {
    kind: 'output', id: 'names-only', idea: 'review',
    example: terminal(signChangedToo, '# committed: menu.txt, prices.txt, sign.txt\n# an agent changed the tea in menu.txt\n# and the hours in sign.txt\ngit diff --name-only', 'menu.txt\nsign.txt'),
    explanation: {
      az: '`--name-only` yalnız dəyişmiş faylların adını yazır. `prices.txt` dəyişməyib, ona görə yoxdur. tapşırıq təkcə çay haqqında idisə, birinci `sign.txt`-ə bax.',
      en: '`--name-only` prints only the names of the changed files. `prices.txt` did not change, so it is missing. if the task was only about the tea, look at `sign.txt` first.',
    },
  },
  {
    kind: 'choice', id: 'three-rules', idea: 'permissions',
    question: { az: 'Claude Code-un ayarları belədir. agent `git push origin main` yazmaq istəyəndə nə olur?', en: 'these are the settings of Claude Code. what happens when the agent wants to run `git push origin main`?' },
    example: json(teaRules),
    options: [
      { az: 'dayanır və səndən icazə istəyir', en: 'it stops and asks you for permission' },
      { az: 'soruşmadan push edir, sonra xəbər verir', en: 'it pushes without asking and tells you later' },
      { az: 'əmr həmişəlik qadağandır, heç soruşmur', en: 'the command is forbidden, and it never asks' },
      { az: '`.env` faylını da push edib sirri açır', en: 'it pushes the file `.env` and tells the secret' },
    ],
    explanation: {
      az: '`git push *` “ask” siyahısındadır, `*` isə arxasınca gələn `origin main`-i də əhatə edir. qadağan olan `.env`-i oxumaqdır.',
      en: '`git push *` is in the “ask” list, and the `*` covers the `origin main` after it. what is forbidden is reading `.env`.',
    },
  },
  {
    kind: 'choice', id: 'green-tests', idea: 'review',
    question: { az: 'xahiş: “3 çay 6 manat olmalıdır, səhvi düzəlt”. agent: “bütün testlər keçir!” diff budur. nə baş verib?', en: 'the task: “3 teas should cost 6, fix the mistake”. the agent: “all tests pass!”. this is the diff. what happened?' },
    example: text('PriceTest.cs\n-bool passed = Price(3) == 6;\n+bool passed = Price(3) == 5;'),
    options: [
      { az: 'test dəyişdirilib, kodun səhvi yerində qalıb', en: 'the test was changed, and the mistake in the code is still there' },
      { az: 'kod düzəldilib, indi 3 çay düz 6 manat edir', en: 'the code was fixed, and now 3 teas really cost 6' },
      { az: 'test silinib, ona görə heç nə yoxlanmır', en: 'the test was deleted, so nothing is checked anymore' },
      { az: 'heç nə dəyişməyib, diff yalnız köhnə kodu göstərir', en: 'nothing changed, the diff only shows the old code' },
    ],
    explanation: {
      az: 'dəyişən fayl `PriceTest.cs`-dir: 6 əvəzinə 5 gözlənilir. testlər keçir, amma qonaq hələ də səhv hesab alır.',
      en: 'the changed file is `PriceTest.cs`: it now expects 5 and not 6. the tests pass, but the guest still gets a wrong bill.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-chat-agent', idea: 'kinds',
    question: { az: 'chat ilə agent arasında fərq nədir?', en: 'what is the difference between chat and an agent?' },
    options: [
      { az: 'chat cavab yazır, agent isə addımları özü atır: oxuyur, dəyişir, işə salır', en: 'chat writes an answer, an agent takes the steps itself: reads, changes, runs' },
      { az: 'chat addımları özü atır, agent isə yalnız sualına cavab yazır', en: 'chat takes the steps itself, an agent only writes an answer to your question' },
      { az: 'fərq yalnız yerdədir: chat brauzerdə, agent isə yalnız terminalda olur', en: 'only the place: chat is in the browser, and an agent is only in the terminal' },
    ],
    explanation: { az: 'agent terminalda da, editor-da da, cloud-da da ola bilər. onu agent edən hərəkət etməsidir.', en: 'an agent can live in the terminal, the editor or the cloud. what makes it an agent is that it acts.' },
  },
  {
    kind: 'choice', id: 'k-best', idea: 'choosing',
    question: { az: '“ən yaxşı AI aləti hansıdır?” sualına niyə bir cavab yoxdur?', en: 'why is there no single answer to “which AI tool is the best?”' },
    options: [
      { az: 'işdən, icazədən və editor-dan asılıdır, alətlər də tez dəyişir', en: 'it depends on the job, the rules and the editor, and the tools change fast' },
      { az: 'alətlərin hamısı eynidir, yalnız düymələrinin rəngi fərqlidir', en: 'all the tools are the same, and only the colour of the buttons differs' },
      { az: 'cavab var, amma şirkətlər onu istifadəçilərdən gizlədirlər', en: 'there is one, but the companies hide it from the people who use them' },
    ],
    explanation: { az: 'növü iş seçir, aləti isə şərait. şübhən varsa, eyni kiçik işi iki alətə ver.', en: 'the job chooses the kind, and your situation chooses the tool. if in doubt, give two tools the same small job.' },
  },
  {
    kind: 'choice', id: 'k-file-lock', idea: 'instructions',
    question: { az: '`AGENTS.md`-də “`orders` qovluğunu silmə” yazmaq kifayətdirmi?', en: 'is it enough to write “don’t delete the folder `orders`” into `AGENTS.md`?' },
    options: [
      { az: 'yox, bu, xahişdir. qadağa icazə ayarlarında yazılır', en: 'no, that is a request. a ban belongs in the permission settings' },
      { az: 'hə, alət bu faylı pozan əmri heç vaxt işə sala bilmir', en: 'yes, the tool can never run a command that breaks this file' },
      { az: 'yox, çünki alətlər belə faylları ümumiyyətlə oxumur', en: 'no, because the tools never read files like this one' },
    ],
    explanation: { az: 'fayl modelin oxuduğu mətndir, model isə ona çox vaxt əməl edir, həmişə yox. icazəni alətin özü yoxlayır.', en: 'the file is text that a model reads and mostly follows, but not always. permissions are checked by the tool itself.' },
  },
  {
    kind: 'choice', id: 'k-least', idea: 'permissions',
    question: { az: 'niyə agentə lazım olandan artıq icazə vermirik?', en: 'why don’t we give an agent more permissions than it needs?' },
    options: [
      { az: 'səhv etsə, zərər yalnız icazə verilən yerdə qalsın deyə', en: 'so that a mistake can only do harm where it was allowed to work' },
      { az: 'artıq icazə modelin parametrlərini korlayır deyə', en: 'because extra permissions damage the parameters of the model' },
      { az: 'icazə çox olanda cavablar daha qısa yazılır deyə', en: 'because with many permissions the answers become shorter' },
    ],
    explanation: { az: 'agent də yanıla bilər. açar nə qədər azdırsa, bir səhv də o qədər az yer korlayır.', en: 'an agent can be wrong too. the fewer keys it has, the less one mistake can break.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'əvvəl işi, sonra köməkçinin növünü, axırda aləti seç. hansı alət olursa olsun, qaydaları yaz, az icazə ver və qəbul etməzdən əvvəl diff-i oxu.',
    en: 'choose the job first, then the kind of helper, and the tool last. whichever tool it is: write down the rules, give few permissions, and read the diff before you accept.',
  },
  opening: {
    cast: { left: 'samo', behind: 'nergiz', right: 'kamran' },
    Props: HelperProps,
    shots: [
      { seconds: 2, speaker: 'nergiz', text: { az: 'bir köməkçi axtarırdıq, dördü gəldi!', en: 'we wanted one helper, and four came!' }, moods: { nergiz: 'shocked', samo: 'sleepy' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'etiraf edin: ən yaxşınız kimdir?', en: 'confess: which one of you is the best?' }, moods: { kamran: 'smug', nergiz: 'calm' } },
      { seconds: 1.6, speaker: 'samo', text: { az: 'hansı iş üçün?', en: 'the best for which job?' }, moods: { samo: 'calm', kamran: 'calm' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'sonra baxarıq. dördünə də açar verdim!', en: 'we’ll see. i gave all four a key!' }, moods: { kamran: 'happy', samo: 'shocked', nergiz: 'shocked' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'hansı otağın açarını?!', en: 'a key to which room?!' }, moods: { nergiz: 'furious', kamran: 'shocked', samo: 'furious' } },
    ],
  },
  parts: [kinds, fourTools, choosing, instructions, permissions, review],
  mistakes: [
    {
      title: { az: 'təlimat faylını kilid saymaq', en: 'taking the instruction file for a lock' },
      wrong: text('AGENTS.md\n\n- never read the file .env'),
      right: json('{\n  "permissions": {\n    "deny": ["Read(./.env)"]\n  }\n}'),
      why: {
        az: 'birinci xahişdir: model onu oxuyur və çox vaxt əməl edir. ikincini isə alət özü yoxlayır və agentə faylı açmağa imkan vermir (bu, Claude Code-un `.claude/settings.json` faylıdır). ən yaxşısı: əsl açar bu qovluqda heç olmasın.',
        en: 'the first one is a request: the model reads it and mostly follows it. the second one is checked by the tool itself, which does not let the agent open the file (this is `.claude/settings.json` of Claude Code). best of all: keep the real key out of this folder.',
      },
    },
    {
      title: { az: '“bir də soruşma” deyib çox geniş icazə vermək', en: 'a “don’t ask again” that is far too wide' },
      wrong: json('{\n  "permissions": {\n    "allow": ["Bash(git *)"]\n  }\n}'),
      right: json('{\n  "permissions": {\n    "allow": ["Bash(git add *)"],\n    "ask": ["Bash(git push *)"]\n  }\n}'),
      why: {
        az: '`git *` bütün Git əmrləri deməkdir: işi hamıya göndərən `git push` və commit olunmamış işi atan `git restore .` da onun içindədir. yalnız sənə lazım olan əmrə icazə ver.',
        en: '`git *` means every Git command: also `git push`, which sends the work to everybody, and `git restore .`, which throws away work that was not committed. allow only the command that you need.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'dörd növ: completion təklif edir, chat izah edir, agent sənin kompüterində işləyir, cloud agent uzaqda', en: 'four kinds: completion suggests, chat explains, an agent works on your computer, a cloud agent far away' },
      { az: 'əvvəl iş, sonra növ, axırda alət. “ən yaxşı” siyahıları tez köhnəlir', en: 'first the job, then the kind, last the tool. lists of “the best” get old fast' },
      { az: 'Claude Code, GitHub Copilot, Cursor (indi Grok Build), Antigravity: hamısı editor-da, terminalda və cloud-da var', en: 'Claude Code, GitHub Copilot, Cursor (now Grok Build), Antigravity: all of them exist in the editor, the terminal and the cloud' },
      { az: '`AGENTS.md` və ya `CLAUDE.md`: qısa, dəqiq qaydalar. xahişdir, kilid deyil. sirr yazılmır', en: '`AGENTS.md` or `CLAUDE.md`: short, exact rules. a request and not a lock. no secrets' },
      { az: 'icazə: allow, ask, deny. lazım olan qədər ver, `.env`-i bağla', en: 'permissions: allow, ask, deny. give only what is needed, and lock `.env`' },
      { az: 'accept = “oxudum”. `git diff --name-only`, sonra diff, testlər dəyişibmi?', en: 'accept = “i read it”. `git diff --name-only`, then the diff. were the tests changed?' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'hərə öz işini danışır. ona hansı köməkçini verək?', en: 'everybody talks about their job. which helper do they need?' },
    customers: [
      {
        who: 'lale',
        order: { az: 'faylı açmışam, sətrin yarısını yazmışam. qalanını pıçıldasın.', en: 'the file is open and half the line is written. whisper me the rest.' },
        answers: [same('completion'), same('cloud agent'), { az: 'təlimat faylı', en: 'an instruction file' }],
      },
      {
        who: 'noxud',
        order: { az: 'mən hər şeyi bilirəm! amma... `break` nə edir? kodu dəyişməsin.', en: 'i know everything! but... what does `break` do? don’t touch the code.' },
        answers: [same('chat'), { az: 'kompüterdəki agent', en: 'an agent on the computer' }, same('completion')],
      },
      {
        who: 'xezri',
        order: { az: 'noutbuku uçurdum, bağlandı! iş isə sabaha pull request olmalıdır.', en: 'i blew the laptop shut! but i need a pull request by tomorrow.' },
        answers: [same('cloud agent'), { az: 'kompüterdəki agent', en: 'an agent on the computer' }, same('completion')],
      },
      {
        who: 'samo',
        order: { az: 'hər səhər eyni qaydaları təzədən danışıram. yoruldum.', en: 'every morning i explain the same rules again. i am tired.' },
        answers: [{ az: 'təlimat faylı', en: 'an instruction file' }, { az: '“ask” qaydası', en: 'an “ask” rule' }, same('chat')],
      },
      {
        who: 'dolma',
        order: { az: '`.env`. olmaz.', en: '`.env`. no.' },
        answers: [{ az: '“deny” qaydası', en: 'a “deny” rule' }, { az: '“allow” qaydası', en: 'an “allow” rule' }, { az: 'təlimat faylı', en: 'an instruction file' }],
      },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Claude Code: Overview', url: 'https://code.claude.com/docs/en/overview' },
    { title: 'Claude Code: CLAUDE.md and AGENTS.md', url: 'https://code.claude.com/docs/en/memory' },
    { title: 'Claude Code: Permissions', url: 'https://code.claude.com/docs/en/permissions' },
    { title: 'GitHub Docs: About GitHub Copilot', url: 'https://docs.github.com/en/copilot/get-started/about-github-copilot' },
    { title: 'GitHub Docs: Custom instructions for Copilot', url: 'https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions' },
    { title: 'Cursor forum: Cursor is now Grok Build', url: 'https://forum.cursor.com/t/cursor-is-now-grok-build/179623' },
    { title: 'Grok Build (Cursor): Documentation', url: 'https://docs.grok.com/build' },
    { title: 'Grok Build (Cursor): Rules', url: 'https://docs.grok.com/build/agents-window/rules' },
    { title: 'Google Antigravity: Choosing a surface', url: 'https://antigravity.google/docs/learn/choosing-a-surface/' },
    { title: 'Google Antigravity: Rules', url: 'https://antigravity.google/docs/rules/' },
    { title: 'AGENTS.md', url: 'https://agents.md/' },
  ],
}
