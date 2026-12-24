import type { Example, Lesson, Part, Question, Scene } from '../../types'
import {
  AiDrives, BackToCommit, BothThink, CleanStart, DoorProps, InventedGuests, KeyFliesAway, KeyStaysHome, MoreThanWeAsked, NewKey,
  NobodyLooks, NoLimits, NoSuchCommand, OnlyAiThinks, OnlyAWish, OnlyWhatWeAsked, TenDoesNot, TwelveWorks, WholeTask, YouDrive, YouThink,
} from './pictures'

// Tasks and conversations. Every answer of an AI in here is an example that we wrote ourselves.
const text = (code: string): Example => ({ language: 'text', code })

// Every answer after a command came out of a real terminal. `setup` is what happened in the folder before.
const terminal = (setup: string, code: string, prints: string) => ({ language: 'bash', setup, code, prints }) satisfies Example

// ---- what the folder looked like before an example ----

const newRepository = 'git init -b main\ngit config user.name lale\ngit config user.email lale@404.example'
const menuCommitted = `${newRepository}\n# add "tea 2" to menu.txt\n# add "cake 5" to menu.txt\ngit add menu.txt\ngit commit -m "add the menu"`
const teaChanged = `${menuCommitted}\n# change "tea 2" to "tea 3" in menu.txt`
const cakeChangedToo = `${teaChanged}\n# change "cake 5" to "cake 6" in menu.txt`
const newFile = `${menuCommitted}\n# add "tea 3" to prices.txt`
const signTwice = `${newRepository}
# add "open" to sign.txt
git add sign.txt
git commit -m "add the sign"
# change "open" to "closed" in sign.txt
git add sign.txt
git commit -m "close for today"
# change "closed" to "party" in sign.txt`

const discount = (total: number) => `int total = ${total};\nif (total > 10) total = total - 1;\nConsole.WriteLine(total);`

const opening: Scene = {
  cast: { left: 'noxud', behind: 'lale', right: 'xezri' },
  Props: DoorProps,
  shots: [
    {
      seconds: 1.4, speaker: 'lale', moods: { lale: 'calm', noxud: 'happy' },
      text: { az: 'noxud, qapını…', en: 'noxud, the door…' },
    },
    {
      seconds: 1.8, speaker: 'noxud', moods: { noxud: 'smug', lale: 'shocked', xezri: 'happy' },
      text: { az: 'hazırdır! çıxarıb gətirdim.', en: 'done! i took it off and brought it.' },
    },
    {
      seconds: 1.8, speaker: 'lale', moods: { lale: 'crying', noxud: 'happy', xezri: 'happy' },
      text: { az: '…ört deyəcəkdim.', en: '…needs closing, i was going to say.' },
    },
    {
      seconds: 2, speaker: 'xezri', moods: { xezri: 'loving', lale: 'crying', noxud: 'calm' },
      text: { az: 'vıyyy! qapısız çayxana, arzumdur!', en: 'whoosh! no door! a dream come true!' },
    },
    {
      seconds: 2, speaker: 'noxud', moods: { noxud: 'shocked', lale: 'furious', xezri: 'happy' },
      text: { az: 'cümlənin qalanı da var idi?', en: 'there was more to that sentence?' },
    },
  ],
}

const roles: Part = {
  title: { az: 'driver və navigator', en: 'driver and navigator' },
  paragraphs: [
    {
      az: 'pair programming iki nəfərin bir kod üzərində birgə işləməsidir. driver yazır. navigator yola baxır: hara gedirik, nəyi unutduq, bu düzdürmü? rolları tez-tez dəyişirlər.',
      en: 'pair programming means that two people work on one piece of code. the driver types. the navigator watches the road: where are we going, what did we forget, is this right? they swap roles often.',
    },
    {
      az: 'AI ilə də belədir. GitHub Copilot editor-da sən yazdıqca boz mətnlə davamını təklif edir. ona tapşırıq da vermək olur. Claude Code isə tapşırığı özü addım-addım görür: faylları oxuyur, dəyişir, əmrləri işə salır.',
      en: 'it is the same with an AI. GitHub Copilot sits in your editor and suggests the next piece in grey while you type. you can give it whole tasks too. Claude Code takes a task and works through it step by step: it reads files, changes them and runs commands.',
    },
    {
      az: 'AI çox vaxt driver olur, navigator isə həmişə sənsən. nəticəyə görə cavabdeh də sənsən. alətləri “AI kod alətləri” dərsində müqayisə edəcəyik.',
      en: 'the AI is often the driver, but the navigator is always you. and you are the one who answers for the result. the lesson “AI coding tools” will compare the tools.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'sükan arxasında kim otursun?', en: 'who should be at the wheel?' },
  choices: [
    {
      label: { az: 'sən yazırsan', en: 'you type' },
      mood: 'calm',
      says: { az: 'mən yazıram, o pıçıldayır.', en: 'i type, and it whispers.' },
      example: text('# an example that we wrote\n\nyou type:   cof\nCopilot:    coffee 4   (grey)\n\nTab = take it\nEsc = no, thanks'),
      meaning: {
        az: 'driver sənsən, Copilot yalnız təklif edir. `Tab` təklifi qəbul edir, `Esc` rədd edir. `Tab` basmazdan əvvəl oxu: 4 sənin qiymətindir, yoxsa onun təxmini?',
        en: 'you are the driver, and Copilot only suggests. `Tab` takes the suggestion, `Esc` refuses it. read before you press `Tab`: is 4 your price, or just its guess?',
      },
      Picture: YouDrive,
    },
    {
      label: { az: 'AI yazır, sən baxırsan', en: 'the AI types, you watch' },
      mood: 'happy',
      says: { az: 'sən sür, mən xəritəyə baxıram!', en: 'you drive, i have the map!' },
      example: { language: 'bash', code: 'cd tea-house\nclaude' },
      meaning: {
        az: 'Claude Code terminalda layihə qovluğunda `claude` əmri ilə açılır (əvvəl quraşdırmaq və hesaba girmək lazımdır, adətən ödənişli hesab tələb olunur). editor-da da işləyir. bəzi rejimlərdə soruşmadan dəyişir. `Shift+Tab` rejimi dəyişir: Manual rejimində faylı dəyişməzdən əvvəl səndən soruşur, başlayanda bunu seç.',
        en: 'in the terminal you open Claude Code with the command `claude`, inside the folder of your project (install it and log in first, usually with a paid account). it works in editors too. in some modes it makes changes without asking. `Shift+Tab` switches the mode: in Manual mode it asks before it edits a file, so choose that one when you start out.',
      },
      Picture: AiDrives,
    },
    {
      label: { az: 'heç kim baxmır', en: 'nobody is watching' },
      mood: 'shocked',
      says: { az: 'bəs yola kim baxır?! dəniz gəlir!', en: 'then who watches the road?! that is the sea!' },
      example: text('# an example that we wrote\n\nyou: make the menu better\nAI:  done! i changed 14 files.\nyou: great, thanks!'),
      meaning: {
        az: 'AI yazdı, sən isə oxumadan “əla” dedin. indi 14 faylda nə dəyişdiyini heç kim bilmir. navigator yoxdursa, bu, pair programming deyil.',
        en: 'the AI typed, and you said “great” without reading. now nobody knows what changed in 14 files. without a navigator this is not pair programming.',
      },
      Picture: NobodyLooks,
    },
  ],
}

const task: Part = {
  title: { az: 'yaxşı tapşırıq: dörd sual', en: 'a good task: four questions' },
  paragraphs: [
    {
      az: 'AI fikrini oxumur. yazmadığını təxmin edir, təxmin isə qapını yerindən çıxara bilər. ona görə tapşırıqda dörd suala cavab ver.',
      en: 'the AI can’t read your mind. it guesses what you left out, and a guess can take a door off its hinges. so answer four questions in your task.',
    },
    {
      az: '1. məqsəd: nə alınmalıdır? 2. kontekst: hansı fayl, niyə, orada indi nə var? 3. hədd: nəyə toxunmaq olmaz? 4. yoxlama: düz olduğunu necə biləcəyik?',
      en: '1. goal: what should come out? 2. context: which file, why, what is there already? 3. limits: what must not be touched? 4. check: how will we know that it is right?',
    },
    {
      az: 'dördünü də yaza bilmirsənsə, iş hələ sənin özünə aydın deyil. onda əvvəl soruş: “mənə sual ver, nə çatmır?” kod istəmək hələ tezdir.',
      en: 'if you can’t write down all four, the job is not clear to you yet. then start with “ask me questions, what is missing?”. it is too early to ask for code.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxuda AI kimi tapşırıq ver. necə deyək?', en: 'give noxud a task as if he were the AI. how do we put it?' },
  choices: [
    {
      label: { az: '“menyunu düzəlt”', en: '“fix the menu”' },
      mood: 'smug',
      says: { az: 'düzəltdim! indi hamısı ot yeməyidir.', en: 'fixed! now everything on it is grass.' },
      example: text('fix the menu'),
      meaning: {
        az: '“menyunu düzəlt”, vəssalam. nəyi, harada, necə? dörd qutunun dördü də boşdur, ona görə qərarların hamısını noxud verdi.',
        en: 'nothing but “fix the menu”. what, where, how? all four boxes are empty, so noxud made every decision himself.',
      },
      Picture: OnlyAWish,
    },
    {
      label: { az: 'məqsəd və kontekst var', en: 'with goal and context' },
      mood: 'happy',
      says: { az: 'çay 3 oldu! tortu da bahalaşdırdım, bonus!', en: 'tea is 3! i raised the cake too, as a bonus!' },
      example: text('raise the price of tea to 3.\nthe prices are in menu.txt,\none line for each thing.'),
      meaning: {
        az: 'iş aydındır: `menu.txt`-də çayı 3 et. amma hədd deyilməyib, ona görə tort da “kömək üçün” dəyişdi. yoxlama yolu da yoxdur.',
        en: 'the job is clear: make the tea 3 in `menu.txt`. but no limits were given, so the cake changed too, “to help”. and nothing says how to check.',
      },
      Picture: NoLimits,
    },
    {
      label: { az: 'dördü də var', en: 'with all four' },
      mood: 'calm',
      says: { az: 'bir sətir. bitdi. darıxdırıcı idi.', en: 'one line. done. how boring.' },
      example: text('raise the price of tea to 3.\nthe prices are in menu.txt,\none line for each thing.\ndo not change any other line or file.\ncheck: git diff shows one changed line.'),
      meaning: {
        az: 'hədd: başqa sətrə və fayla toxunma. yoxlama: `git diff` bir dəyişmiş sətir göstərsin. indi nəticəni təxminlə yox, baxmaqla qiymətləndirirsən. tapşırığı azərbaycanca da yaza bilərsən.',
        en: 'the limits: no other line and no other file. the check: `git diff` shows one changed line. now you judge the result by looking and not by guessing. you can write the task in your own language too.',
      },
      Picture: WholeTask,
    },
  ],
}

const smallSteps: Part = {
  title: { az: 'kiçik addım: commit, tapşırıq, diff', en: 'small steps: commit, task, diff' },
  paragraphs: [
    {
      az: 'AI-a tapşırıq verməzdən əvvəl öz işini commit et. o, sənin qayıdacağın yerdir: nəsə alınmasa, `git restore .` izlənən bütün faylları staging area-dakı hala qaytarır, bizdə bu, son commit-dəki haldır.',
      en: 'before you give the AI a task, commit your own work. that is the place you can go back to: if something goes wrong, `git restore .` brings all tracked files back to the staging area, which here is the same as the last commit.',
    },
    {
      az: 'sonra bir kiçik iş istə, bitəndə `git diff`-i oxu. hər dəyişmiş sətir üçün soruş: bunu mən istəmişdim? bəyəndinsə, commit et və növbəti işə keç. 14 faylı bir dəfəyə oxumağa heç kimin səbri çatmır, bir sətri isə bir baxışa görürsən.',
      en: 'then ask for one small thing, and when it is done, read the `git diff`. for every changed line ask: did i want this? if you like it, commit and go on to the next thing. nobody has the patience to read 14 files at once, but one line you see at a glance.',
    },
    {
      az: '`git diff` hələ izlənməyən təzə faylları göstərmir, `git restore .` da onlara toxunmur. ona görə `git status`-a da bax. Claude Code-un öz geri qayıtma əmri də var, `/rewind`, amma rəsmi sənəd deyir ki, o, Git-in yerini tutmur.',
      en: '`git diff` does not show new files that are not tracked yet, and `git restore .` does not touch them. so look at `git status` too. Claude Code has its own way back, `/rewind`, but its documentation says that it does not replace Git.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'tapşırıq: “yalnız çayı 3 et”. lalə hansı andadır?', en: 'the task: “make the tea 3 and nothing else”. where is lalə now?' },
  choices: [
    {
      label: { az: 'başlamazdan əvvəl', en: 'before the start' },
      mood: 'calm',
      says: { az: 'öz işim yerindədir. indi gəl, köməkçi!', en: 'my own work is safe. come on, helper!' },
      example: terminal(menuCommitted, 'git status', 'On branch main\nnothing to commit, working tree clean'),
      meaning: {
        az: '“working tree clean”: commit olunmamış heç nə yoxdur. bundan sonra görünən hər dəyişiklik AI-ındır, səninki ilə qarışmır.',
        en: '“working tree clean” means that nothing is left to commit. every change that shows up from now on is from the AI and does not mix with yours.',
      },
      Picture: CleanStart,
    },
    {
      label: { az: 'nəticə düzdür', en: 'the result is right' },
      mood: 'happy',
      says: { az: 'bir sətir istədim, bir sətir gəldi!', en: 'i asked for one line and got one line!' },
      example: terminal(teaChanged, 'git diff', 'diff --git a/menu.txt b/menu.txt\nindex f63170c..dc85eaa 100644\n--- a/menu.txt\n+++ b/menu.txt\n@@ -1,2 +1,2 @@\n-tea 2\n+tea 3\n cake 5'),
      meaning: {
        az: 'yalnız çay dəyişib, tapşırıqda da bu idi. indi `git add menu.txt` və `git commit`: növbəti addım üçün yeni qayıdış yerin var.',
        en: 'only the tea changed, and that was the task. now `git add menu.txt` and `git commit`: you have a new place to go back to for the next step.',
      },
      Picture: OnlyWhatWeAsked,
    },
    {
      label: { az: 'istəmədiyimiz dəyişiklik var', en: 'there is something extra' },
      mood: 'furious',
      says: { az: 'tortu kim bahalaşdırdı?!', en: 'who made the cake dearer?!' },
      example: terminal(cakeChangedToo, 'git diff', 'diff --git a/menu.txt b/menu.txt\nindex f63170c..b1f5d0b 100644\n--- a/menu.txt\n+++ b/menu.txt\n@@ -1,2 +1,2 @@\n-tea 2\n-cake 5\n+tea 3\n+cake 6'),
      meaning: {
        az: '`cake 6` tapşırıqda yox idi. AI “işi bitirdim” desə belə, bunu yalnız diff göstərir. ya düzəliş istə, ya da hamısını geri qaytar.',
        en: '`cake 6` was not in the task. even if the AI says “i am done”, only the diff shows this. ask for a fix, or take everything back.',
      },
      Picture: MoreThanWeAsked,
    },
    {
      label: { az: 'geri qaytar', en: 'take it back' },
      mood: 'sleepy',
      says: { az: 'heç nə olmayıb. çay içək, yenidən yazaq.', en: 'nothing happened. some tea, then we try again.' },
      example: terminal(cakeChangedToo, 'git restore .\ngit status\ncat menu.txt', 'On branch main\nnothing to commit, working tree clean\ntea 2\ncake 5'),
      meaning: {
        az: 'commit etdiyin menyu yerindədir. indi tapşırığı daha aydın yaz: burada hədd çatmırdı.',
        en: 'the menu that you committed is back. now write the task more clearly: this time the limits were missing.',
      },
      Picture: BackToCommit,
    },
  ],
}

const checking: Part = {
  title: { az: 'AI yanılanda bunu necə bilirsən', en: 'how to notice that the AI is wrong' },
  paragraphs: [
    {
      az: 'AI inamla yazır, səhv olanda da. Copilot-un öz sənədi deyir ki, kod düzgün görünə bilər, amma düzgün olmaya bilər. gözəl cümlə sübut deyil, sübut işə salıb gördüyün nəticədir.',
      en: 'an AI writes with confidence, even when it is wrong. the documentation of Copilot itself says that code can look valid without being correct. a nice sentence is not a proof. a proof is a result that you ran and saw.',
    },
    {
      az: 'ən çox bunlardan şübhələn: heç yerdə tapılmayan əmr və ya ad, tapşırıqda olmayan dəyişiklik, nəticəsi göstərilməyən “hamısını yoxladım”. belə vaxtda soruş: “hansı əmri işə saldın, nə çıxdı?” sonra rəsmi sənədə bax.',
      en: 'be suspicious of a command or name that you can’t find anywhere, of a change that was not in the task, and of “i tested everything” without a result. ask: “which command did you run, and what came out?”. then look at the official documentation.',
    },
    {
      az: 'test qaydanı nümunələrlə yoxlamaqdır: nə verirəm, nə gözləyirəm, nə çıxır? gözlədiyini əvvəlcədən yaz. ən çox səhv sərhəddə gizlənir: qayda “10 və daha çox” deyirsə, məhz 10-u yoxla.',
      en: 'a test checks a rule with examples: what goes in, what do i expect, what comes out? write down what you expect first. mistakes love to hide at the edge: if the rule says “10 or more”, test exactly 10.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo AI-ın işini yoxlayır. nəyi işə salsın?', en: 'samo is checking the AI’s work. what should he run?' },
  choices: [
    {
      label: { az: 'uydurma əmri', en: 'an invented command' },
      mood: 'shocked',
      says: { az: 'yüz ildir qaynayıram, belə əmr görməmişəm!', en: 'i have boiled for a hundred years. never heard of it!' },
      example: terminal(menuCommitted, 'git undo', "git: 'undo' is not a git command. See 'git --help'.\n\nThe most similar command is\n\tbundle"),
      meaning: {
        az: 'tutaq ki, AI sənə “`git undo` yaz” dedi. adı çox inandırıcıdır, amma Git-də belə əmr yoxdur. Git özü ona oxşar başqa əmr təklif edir, o da bizə lazım olan deyil. tanımadığın əmri işə salmazdan əvvəl sənəddə axtar.',
        en: 'say an AI told you to type `git undo`. the name sounds right, but Git has no such command. Git offers another one that is spelled a bit like it, and that is not what we need either. look up a command you don’t know before you run it.',
      },
      Picture: NoSuchCommand,
    },
    {
      label: { az: '12 manatlıq hesabı', en: 'a bill of 12 manat' },
      mood: 'smug',
      says: { az: '12-dən 11 oldu. imzalayıram!', en: '12 became 11. i will sign that!' },
      example: { language: 'csharp', code: discount(12), prints: '11' },
      meaning: {
        az: 'qayda: hesab 10 və daha çoxdursa, 1 manat endirim. kodu hələ oxuya bilməsən də, yoxlaya bilərsən: 12 verdik, 11 gözlədik, 11 çıxdı. bir uğurlu nümunə isə hələ az sübutdur.',
        en: 'the rule: 1 manat off if the bill is 10 or more. you can check this even if you can’t read the code yet: 12 went in, we expected 11, and 11 came out. but one good example does not prove much.',
      },
      Picture: TwelveWorks,
    },
    {
      label: { az: 'düz 10 manatlıq hesabı', en: 'a bill of exactly 10' },
      mood: 'furious',
      says: { az: 'endirim hanı?! buxarım çıxır!', en: 'where is my discount?! i am steaming!' },
      example: { language: 'csharp', code: discount(10), prints: '10' },
      meaning: {
        az: 'gözlədiyimiz 9 idi, 10 çıxdı. koddakı `>` “böyükdür” deməkdir, 10 isə 10-dan böyük deyil. xəta mesajı da yoxdur, səhvi yalnız sərhəddəki test tapdı. (kod bizim nümunəmizdir. “böyükdür və ya bərabərdir” `>=` ilə yazılır.)',
        en: 'we expected 9 and got 10. the `>` in the code means “greater than”, and 10 is not greater than 10. there is no error message: only a test at the edge found it. (the code is our own example. “greater than or equal” is written `>=`.)',
      },
      Picture: TenDoesNot,
    },
  ],
}

const secrets: Part = {
  title: { az: 'AI-a heç vaxt verilməyənlər', en: 'what you never give to an AI' },
  paragraphs: [
    {
      az: 'söhbətə yazdığın mətn sənin kompüterində qalmır: cavab hazırlamaq üçün şirkətin serverinə gedir. Copilot kursorun ətrafındakı kodu və açıq faylları da göndərə bilər, Claude Code isə layihə qovluğundakı faylları oxuyur.',
      en: 'what you type into the chat does not stay on your computer: it goes to a server of the company to get you an answer. Copilot can also send the code around your cursor and the files you have open, and Claude Code reads files in the folder of the project.',
    },
    {
      az: 'ona görə bunları vermə: parol, açar (key: proqramın parolu kimi uzun kod), başqasının adı, telefonu, sənədi, işlədiyin yerin məxfi faylları. `.gitignore` yalnız Git üçündür: AI aləti o faylı yenə oxuya bilər.',
      en: 'so never give it these: passwords, keys (a key is a long code that works like a password for a program), names, phone numbers and papers of other people, secret files from work. `.gitignore` is only for Git: an AI tool may still read such a file.',
    },
    {
      az: 'əvəzində quruluşu göstər, dəyəri yox: `key: ...` yaz, qonaqları uydur. açar bir dəfə çıxıbsa, mesajı silmək kömək etmir. onu ləğv et (revoke) və təzəsini al.',
      en: 'show the shape and not the value instead: write `key: ...` and invent the guests. if a key got out once, deleting the message does not help. cancel it (revoke) and get a new one.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri söhbətdən nə oğurlaya bilər?', en: 'what can xəzri steal from the chat?' },
  choices: [
    {
      label: { az: 'əsl açarı', en: 'the real key' },
      mood: 'happy',
      says: { az: 'açar! özün verdin, vıyyy!', en: 'a key! you gave it to me yourself, whoosh!' },
      example: text('# an example, the key is invented\n\nwhy can’t i log in?\nname: tea-house\nkey: 404-samo-boils-at-100'),
      meaning: {
        az: 'səhvi tapmaq üçün açarın özü lazım deyildi. indi isə o, başqa kompüterdədir və söhbətin tarixçəsində qalıb.',
        en: 'the key itself was not needed to find the mistake. now it is on another computer and in the history of the chat.',
      },
      Picture: KeyFliesAway,
    },
    {
      label: { az: 'nöqtələri', en: 'three dots' },
      mood: 'crying',
      says: { az: 'üç nöqtə? bununla qapı açılmır ki!', en: 'three dots? they don’t open any door!' },
      example: text('why can’t i log in?\nname: tea-house\nkey: ...   (24 characters)'),
      meaning: {
        az: 'AI quruluşu görür, dəyəri görmür. sualına cavab vermək üçün çox vaxt bu bəsdir.',
        en: 'the AI sees the shape and not the value. most of the time that is enough to answer your question.',
      },
      Picture: KeyStaysHome,
    },
    {
      label: { az: 'uydurma qonaqları', en: 'invented guests' },
      mood: 'furious',
      says: { az: '“guest 1” kimdir? belə adam yoxdur!', en: 'who is “guest 1”? there is no such person!' },
      example: text('sort this list by table:\nguest 1, table 7\nguest 2, table 3\nguest 3, table 5'),
      meaning: {
        az: 'əsl adlar və telefonlar başqalarının şəxsi məlumatıdır, onları paylaşmağa icazən yoxdur. siyahını masaya görə düzmək üçün uydurma adlar da kifayətdir.',
        en: 'real names and phone numbers are other people’s personal data, and they are not yours to share. invented names are enough for sorting a list by table.',
      },
      Picture: InventedGuests,
    },
    {
      label: { az: 'köhnə açarı', en: 'an old key' },
      mood: 'shocked',
      says: { az: 'kilidi dəyişiblər! açar işləmir!', en: 'they changed the lock! the key is useless!' },
      example: text('the key got out? do this now:\n\n1. cancel the old key\n2. make a new one\n3. keep it out of the chat and of Git'),
      meaning: {
        az: 'açarı verən saytda köhnəsini ləğv et, təzəsini yarat. oğurlanmış açar artıq heç nə açmır. GitHub da Git-ə düşmüş açar üçün birinci bunu məsləhət görür.',
        en: 'on the site that gave you the key, cancel the old one and make a new one. then the stolen key opens nothing. GitHub gives the same advice first for a key that got into Git.',
      },
      Picture: NewKey,
    },
  ],
}

const learning: Part = {
  title: { az: 'öyrənəndə AI sənin yerinə düşünməsin', en: 'when you learn, don’t let the AI think for you' },
  paragraphs: [
    {
      az: 'hazır cavabı oxuyanda adama elə gəlir ki, başa düşüb. sonra boş səhifə açılır və heç nə yaza bilmirsən. bu kursun quizlərində AI yoxdur, deməli bilik sənin başında olmalıdır.',
      en: 'reading a finished answer feels like understanding. then comes an empty page, and nothing happens. the quizzes of this course ban AI, so the knowledge has to be in your own head.',
    },
    {
      az: 'sıra belə olsun: əvvəl özün cəhd et, ilişəndə ipucu istə, həll alınanda onu öz sözlərinlə izah et. AI-a “kodu yazma, mənə sual ver” demək olar, bu da tapşırığın həddidir.',
      en: 'do it in this order: try it yourself first, ask for a hint when you are stuck, and explain the solution in your own words when it works. you can tell an AI “don’t write the code, ask me questions”. that is a limit in your task too.',
    },
    {
      az: 'sadə qayda: izah edə bilmədiyin sətri commit etmə. səhv çıxanda onu düzəldən sən olacaqsan.',
      en: 'a simple rule: don’t commit a line that you can’t explain. when it breaks, you will be the one to fix it.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'sabah quiz var. noxud AI-a nə yazsın?', en: 'there is a quiz tomorrow. what should noxud write to the AI?' },
  choices: [
    {
      label: { az: '“mənim yerimə yaz”', en: '“write it for me”' },
      mood: 'asleep',
      says: { az: 'xrr... mən hər şeyi bilirəm... xrr...', en: 'zzz... i know everything... zzz...' },
      example: text('here is my homework.\nwrite the whole solution.'),
      meaning: {
        az: 'tapşırıq hazır oldu, amma fikirləşən AI idi. sabah quizdə o olmayacaq. işdə vaxt qazandıran üsul öyrənəndə vaxtını oğurlayır.',
        en: 'the homework is done, but the AI did the thinking. it will not be there in the quiz tomorrow. what saves time at work steals it from you when you learn.',
      },
      Picture: OnlyAiThinks,
    },
    {
      label: { az: '“bir ipucu ver”', en: '“give me a hint”' },
      mood: 'happy',
      says: { az: 'aha! qalanını özüm tapdım!', en: 'aha! i found the rest myself!' },
      example: text('i want to undo my last change in menu.txt.\ni tried git status and got stuck.\ngive me one hint, not the command.'),
      meaning: {
        az: 'nə istədiyin, nəyi sınadığın və hədd yazılıb: bir ipucu, əmrin özü yox. axırıncı addımı sən atırsan, yadda qalan da elə o addım olur.',
        en: 'it says what you want, what you tried, and the limit: one hint, not the command. you take the last step yourself, and that is the step you will remember.',
      },
      Picture: BothThink,
    },
    {
      label: { az: '“məni yoxla”', en: '“test me”' },
      mood: 'shocked',
      says: { az: 'sualı mən verəcəkdim! nə staging?!', en: 'i wanted to ask the questions! staging what?!' },
      example: text('ask me 5 questions about git add\nand git commit, one at a time.\nwait for my answer.\nthen tell me what i got wrong.'),
      meaning: {
        az: 'indi düşünən sənsən, AI isə müəllim köməkçisidir. onun da yanıla biləcəyini unutma: şübhəli cavabı dərslə və ya rəsmi sənədlə tutuşdur.',
        en: 'now you are the one who thinks, and the AI helps like a tutor. remember that it can be wrong as well: compare a strange answer with the lesson or the documentation.',
      },
      Picture: YouThink,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'who-navigates', idea: 'roles',
    question: { az: 'AI faylları özü dəyişir. bu vaxt sənin işin nədir?', en: 'the AI is changing the files by itself. what is your job meanwhile?' },
    options: [
      { az: 'navigator: istiqaməti seçmək və nəticəni yoxlamaq', en: 'navigator: choosing the way and checking the result' },
      { az: 'driver: onun yazdığını eyni anda köçürmək', en: 'driver: copying what it types at the same time' },
      { az: 'heç nə: nəticəyə görə AI cavabdehdir', en: 'nothing: the AI answers for the result' },
      { az: 'hakim: yalnız ən axırda təşəkkür etmək', en: 'judge: only saying thank you at the end' },
    ],
    explanation: {
      az: 'yazan driver-dir, yola baxan navigator. commit sənin adınla gedir, cavabdeh də sənsən.',
      en: 'the driver types, and the navigator watches the road. the commit goes out under your name, and you answer for it.',
    },
  },
  {
    kind: 'choice', id: 'missing-piece', idea: 'task',
    question: { az: 'bu tapşırıqda dörd şeydən hansı çatmır?', en: 'which of the four things is missing in this task?' },
    example: text('add "water 1" to the end of menu.txt.\nthe file has one price on each line.\ncheck: git diff shows one new line.'),
    options: [
      { az: 'hədd: nəyə toxunmaq olmaz', en: 'limits: what must not be touched' },
      { az: 'məqsəd: nə alınmalıdır', en: 'goal: what should come out' },
      { az: 'kontekst: hansı fayl, içində nə var', en: 'context: which file and what is in it' },
      { az: 'yoxlama: düz olduğunu necə bilirik', en: 'check: how we know that it is right' },
    ],
    explanation: {
      az: 'nə etmək, harada və necə yoxlamaq yazılıb. “başqa heç nəyi dəyişmə” isə yoxdur, deməli AI istəmədiyin işi də görə bilər.',
      en: 'it says what to do, where, and how to check it. it does not say “change nothing else”, so the AI may do more than you want.',
    },
  },
  {
    kind: 'output', id: 'back-to-commit', idea: 'steps',
    example: terminal(signTwice, '# commit 1, sign.txt says: open\n# commit 2, sign.txt says: closed\n# the AI changes it to: party\ngit restore .\ncat sign.txt', 'closed'),
    explanation: {
      az: '`git restore .` AI-ın commit olunmamış dəyişikliyini atır. son commit-də `closed` yazılmışdı. ona görə tapşırıqdan əvvəl commit etmək sərfəlidir.',
      en: '`git restore .` throws away the change of the AI, which was not committed. the last commit says `closed`. this is why it pays to commit before you give a task.',
    },
  },
  {
    kind: 'choice', id: 'extra-change', idea: 'steps',
    question: { az: 'tapşırıq “qəhvəni 5 et” idi. AI “hazırdır” deyir, diff isə budur. nə edirsən?', en: 'the task was “make the coffee 5”. the AI says “done”, and this is the diff. what do you do?' },
    example: text(' tea 2\n-coffee 4\n+coffee 5\n-juice 3'),
    options: [
      { az: 'commit etmirəm: şirə silinib, istəməmişdim', en: 'i don’t commit: juice is gone, and i did not ask for that' },
      { az: 'commit edirəm: qəhvə düzdür, qalanı xırdalıqdır', en: 'i commit: the coffee is right, and the rest is a detail' },
      { az: 'commit edirəm: `-juice 3` əlavə olunan sətirdir', en: 'i commit: `-juice 3` is a line that was added' },
      { az: 'commit etmirəm: qəhvənin qiyməti dəyişməyib', en: 'i don’t commit: the price of coffee did not change' },
    ],
    explanation: {
      az: '`-` silinən sətirdir. qəhvə 4-dən 5-ə keçib, amma şirə də yoxa çıxıb. “hazırdır” sözünə yox, diff-ə bax.',
      en: 'a `-` is a line that was removed. the coffee went from 4 to 5, but the juice disappeared as well. trust the diff and not the word “done”.',
    },
  },
  {
    kind: 'choice', id: 'edge-test', idea: 'checking',
    question: { az: 'qayda: “5 və daha çox çay alana tort pulsuzdur”. AI kodu yazdı, 8 çay ilə düz işləyir. növbəti test hansı olsun?', en: 'the rule: “whoever buys 5 teas or more gets a free cake”. the AI wrote the code, and it works for 8 teas. which test comes next?' },
    options: [
      { az: '5 çay, çünki sərhəd oradadır', en: '5 teas, because the edge is there' },
      { az: '9 çay, çünki 8-dən bir çoxdur', en: '9 teas, because that is one more than 8' },
      { az: '80 çay, çünki böyük ədəddir', en: '80 teas, because it is a big number' },
      { az: 'lazım deyil, 8 ilə artıq işlədi', en: 'none, because it worked for 8 already' },
    ],
    explanation: {
      az: '8, 9 və 80 qaydanın eyni tərəfindədir. “və daha çox” sözlərinin düz başa düşülüb-düşülmədiyini yalnız 5 göstərir.',
      en: '8, 9 and 80 are all on the same side of the rule. only 5 shows whether “or more” was understood.',
    },
  },
  {
    kind: 'choice', id: 'unknown-command', idea: 'checking',
    question: { az: 'AI heç vaxt görmədiyin bir əmr yazdı və “bu, hər şeyi düzəldəcək” dedi. birinci nə edirsən?', en: 'the AI gives you a command that you have never seen and says “this will fix everything”. what do you do first?' },
    options: [
      { az: 'rəsmi sənəddə nə etdiyinə baxıram', en: 'look up what it does in the documentation' },
      { az: 'dərhal işə salıram, sonra baxaram', en: 'run it right away and see what happens' },
      { az: 'AI-dan soruşuram: “əminsən?”', en: 'ask the AI: “are you sure?”' },
      { az: 'onu iki dəfə işə salıb tutuşdururam', en: 'run it twice and compare the two' },
    ],
    explanation: {
      az: 'AI səhv olanda da “əminəm” deyə bilər. əmr mövcud olmaya, ya da faylları silə bilər. bunu sənəd deyir.',
      en: 'an AI can say “yes, i am sure” even when it is wrong. the command may not exist, or it may delete files. the documentation tells you.',
    },
  },
  {
    kind: 'choice', id: 'leaked-key', idea: 'secrets',
    question: { az: 'səhvən əsl açarı AI söhbətinə yapışdırdın və göndərdin. ən vacib addım hansıdır?', en: 'by mistake you pasted a real key into the chat with an AI and sent it. what is the most important step?' },
    options: [
      { az: 'açarı ləğv edib təzəsini yaratmaq', en: 'cancel the key and make a new one' },
      { az: 'göndərdiyim mesajı söhbətdən silmək', en: 'delete the message from the chat' },
      { az: 'açarın adını `.gitignore`-a yazmaq', en: 'write the key into `.gitignore`' },
      { az: 'AI-dan açarı unutmasını xahiş etmək', en: 'ask the AI to forget the key' },
    ],
    explanation: {
      az: 'mətn artıq kompüterindən çıxıb, onu geri çağırmaq olmur. ləğv edilmiş açar isə heç kimə lazım deyil.',
      en: 'the text has already left your computer, and you can’t call it back. but a key that was cancelled is of no use to anybody.',
    },
  },
  {
    kind: 'choice', id: 'learn-with-ai', idea: 'learning',
    question: { az: 'sabah AI-sız quiz var. hansı xahiş sənə daha çox kömək edər?', en: 'tomorrow there is a quiz without AI. which request helps you the most?' },
    options: [
      { az: '“mənə 5 sual ver, sonra səhvlərimi de”', en: '“ask me 5 questions, then tell me my mistakes”' },
      { az: '“5 sualı özün həll et, mən oxuyum”', en: '“solve 5 questions yourself, and i will read”' },
      { az: '“bu mövzunu mənim yerimə öyrən”', en: '“learn this topic for me, please”' },
      { az: '“ev tapşırığımı axıra qədər yaz”', en: '“write my homework to the very end”' },
    ],
    explanation: {
      az: 'AI sual verəndə cavabı yaddaşından sən çıxarırsan, quizdə də elə bunu edəcəksən. oxumaq isə bilmək hissi verir, amma yoxlamır.',
      en: 'when the AI asks, you have to get the answers out of your own memory, and that is what you will do in the quiz. reading feels like knowing, but it does not test you.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-driver-navigator', idea: 'roles',
    question: { az: 'pair programming-də driver ilə navigator nə edir?', en: 'what do the driver and the navigator do in pair programming?' },
    options: [
      { az: 'driver kodu yazır, navigator istiqamətə və səhvlərə baxır', en: 'the driver types the code, the navigator watches the way and the mistakes' },
      { az: 'driver istiqamətə və səhvlərə baxır, navigator kodu yazır', en: 'the driver watches the way and the mistakes, the navigator types the code' },
      { az: 'hər ikisi ayrı fayl yazır, axırda faylları birləşdirirlər', en: 'both write separate files, and at the end they join the files' },
    ],
    explanation: { az: 'AI ilə işləyəndə navigator həmişə insandır.', en: 'when you work with an AI, the navigator is always the human.' },
  },
  {
    kind: 'choice', id: 'k-commit-first', idea: 'steps',
    question: { az: 'AI-a tapşırıq verməzdən əvvəl niyə commit edirik?', en: 'why do we commit before we give the AI a task?' },
    options: [
      { az: 'onun dəyişikliyini ayrıca görmək və geri qaytara bilmək üçün', en: 'to see its changes on their own and be able to take them back' },
      { az: 'AI yalnız commit olunmuş faylları dəyişə bildiyi üçün', en: 'because an AI can only change files that were committed' },
      { az: 'commit-dən sonra AI daha az səhv etdiyi üçün', en: 'because an AI makes fewer mistakes after a commit' },
    ],
    explanation: { az: 'commit etməsən, `git restore .` sənin öz işini də AI-ınkı ilə birgə atar.', en: 'without the commit `git restore .` would throw away your own work together with that of the AI.' },
  },
  {
    kind: 'choice', id: 'k-confident', idea: 'checking',
    question: { az: 'AI “hamısını yoxladım, işləyir” yazır. bu, sübutdurmu?', en: 'the AI writes “i tested everything, it works”. is that a proof?' },
    options: [
      { az: 'yox, hansı əmrin nə göstərdiyini görmək lazımdır', en: 'no, you need to see which command showed what' },
      { az: 'hə, çünki AI yoxlamadığı şeyi yaza bilməz', en: 'yes, because an AI can’t write what it did not test' },
      { az: 'hə, əgər bunu iki dəfə təkrar edibsə', en: 'yes, if it says so for a second time' },
    ],
    explanation: { az: 'inamlı ton nəticə deyil. əmri və onun cavabını istə, vacib yerləri özün işə sal.', en: 'a confident tone is not a result. ask for the command and its answer, and run the important parts yourself.' },
  },
  {
    kind: 'choice', id: 'k-secrets', idea: 'secrets',
    question: { az: 'fayl `.gitignore`-dadır. deməli AI aləti onu görə bilməz?', en: 'a file is in `.gitignore`. so an AI tool can’t see it?' },
    options: [
      { az: 'görə bilər, `.gitignore` yalnız Git-ə aiddir', en: 'it can, because `.gitignore` is only for Git' },
      { az: 'görə bilməz, `.gitignore` faylı kilidləyir', en: 'it can’t, because `.gitignore` locks the file' },
      { az: 'görə bilməz, fayl qovluqdan silinir', en: 'it can’t, because the file leaves the folder' },
    ],
    explanation: { az: 'fayl kompüterdə adi fayl kimi durur. onu commit-dən qoruyursan, oxunmaqdan yox.', en: 'it is still an ordinary file on your computer. you keep it out of the commits, but not from being read.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'AI sürətlə yazan köməkçidir, yola baxan isə sənsən: aydın tapşırıq ver, kiçik addımla get, diff-i oxu, nəticəni özün yoxla.',
    en: 'an AI is a helper that types fast, and you are the one who watches the road: give a clear task, go in small steps, read the diff and check the result yourself.',
  },
  opening,
  parts: [roles, task, smallSteps, checking, secrets, learning],
  mistakes: [
    {
      title: { az: 'commit etmədiyin işin üstünə AI buraxmaq', en: 'letting the AI loose on work that is not committed' },
      wrong: terminal(menuCommitted, '# you:\n# add "juice 3" to menu.txt\n# the AI, and it is a mistake:\n# change "tea 2" to "tea 9" in menu.txt\ngit restore .\ncat menu.txt', 'tea 2\ncake 5'),
      right: terminal(menuCommitted, '# you:\n# add "juice 3" to menu.txt\ngit add menu.txt\ngit commit -m "add juice"\n# the AI, and it is a mistake:\n# change "tea 2" to "tea 9" in menu.txt\ngit restore .\ncat menu.txt', '[main a9ba974] add juice\n 1 file changed, 1 insertion(+)\ntea 2\ncake 5\njuice 3'),
      why: {
        az: 'Git kimin nə yazdığını ayırmır: commit olunmamış nə varsa, `git restore .` hamısını atır. birincidə şirə də getdi. əvvəl öz işini commit et, sonra tapşırıq ver.',
        en: 'Git does not know who wrote what: `git restore .` throws away everything that was not committed. in the first one the juice went too. commit your own work first, then give the task.',
      },
    },
    {
      title: { az: 'təzə faylları gözdən qaçırmaq', en: 'missing the new files' },
      wrong: terminal(newFile, 'git diff', ''),
      right: terminal(newFile, 'git status --short', '?? prices.txt'),
      why: {
        az: 'AI `prices.txt` adlı təzə fayl yaradıb. `git diff` untracked faylları göstərmir, ona görə susur. əvvəl `git status`-a, sonra diff-ə bax.',
        en: 'the AI made a new file called `prices.txt`. `git diff` does not show untracked files, so it says nothing. look at `git status` first and then at the diff.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'driver yazır, navigator yola baxır. AI ilə navigator həmişə sənsən', en: 'the driver types, the navigator watches the road. with an AI the navigator is always you' },
      { az: 'tapşırıq = məqsəd + kontekst + hədd + yoxlama', en: 'a task = goal + context + limits + check' },
      { az: 'commit → bir kiçik tapşırıq → `git status`, `git diff` → commit və ya `git restore .`', en: 'commit → one small task → `git status`, `git diff` → commit or `git restore .`' },
      { az: 'inamlı cavab sübut deyil: işə sal, sərhəddəki dəyəri yoxla, sənədə bax', en: 'a confident answer is no proof: run it, test the edge, look at the documentation' },
      { az: 'parol, açar və başqasının məlumatı söhbətə yazılmır. çıxıbsa, açarı dəyiş', en: 'no passwords, keys or other people’s data in the chat. if a key got out, change it' },
      { az: 'öyrənəndə cavab yox, ipucu istə. izah edə bilmədiyini commit etmə', en: 'when you learn, ask for hints and not answers. don’t commit what you can’t explain' },
    ],
  },
  game: {
    kind: 'bug',
    task: {
      az: 'AI-a dedik: “yalnız qəhvənin qiymətini 5 et”. diff-də xahiş etmədiyimiz bir dəyişiklik var. tap!',
      en: 'we told the AI: “make the coffee 5 and change nothing else”. one change in the diff was not in the task. find it!',
    },
    example: text(' tea 2\n-coffee 4\n+coffee 5\n cake 5\n open 9-22\n-closed on monday'),
    bugLine: 6,
    explanation: {
      az: '`-closed on monday`: bu sətir silinib. indi qonaqlar bazar ertəsi də gələcək, qapıda isə heç kim olmayacaq. silinən sətirlər də oxunmalıdır.',
      en: '`-closed on monday`: this line was removed. now guests will come on monday too, and nobody will be there. read the removed lines as well.',
    },
    fixed: text(' tea 2\n-coffee 4\n+coffee 5\n cake 5\n open 9-22\n closed on monday'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Claude Code: Overview', url: 'https://code.claude.com/docs/en/overview' },
    { title: 'Claude Code: Best practices', url: 'https://code.claude.com/docs/en/best-practices' },
    { title: 'Claude Code: Permission modes', url: 'https://code.claude.com/docs/en/permission-modes' },
    { title: 'Claude Code: Checkpointing', url: 'https://code.claude.com/docs/en/checkpointing' },
    { title: 'GitHub Docs: What is GitHub Copilot?', url: 'https://docs.github.com/en/copilot/get-started/what-is-github-copilot' },
    { title: 'GitHub Docs: Best practices for Copilot', url: 'https://docs.github.com/en/copilot/get-started/best-practices' },
    { title: 'GitHub Docs: Copilot inline suggestions', url: 'https://docs.github.com/en/copilot/responsible-use/inline-suggestions' },
    { title: 'martinfowler.com: On pair programming', url: 'https://martinfowler.com/articles/on-pair-programming.html' },
  ],
}
