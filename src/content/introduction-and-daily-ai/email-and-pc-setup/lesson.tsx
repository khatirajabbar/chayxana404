import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  ClearSubject, FirstProgram, FolderInside, FoundSdk, FourRequests, FromTheTop, LetterProps, LongPassword,
  NewFolder, NoKitchen, NoSubject, NotInstalled, OneUp, SameFolder, SamePassword, SecondFactor,
  ShortPassword, Typo, WentIn, WhereAmI, WholeLetter,
} from './pictures'

// Emails, passwords and paths: nothing here runs.
const text = (code: string): Example => ({ language: 'text', code })

// Every answer after a command came out of a real terminal. With a setup, `npm run check:examples`
// runs it again. Without one, the answer depends on the computer.
const terminal = (code: string, prints: string, setup?: string) => ({ language: 'bash', code, prints, setup }) satisfies Example

const noxudsFolder = 'mkdir -p ../../noxud/tea-house\ncd ../../noxud/tea-house\necho "one tea" > order.txt'
const samosFolder = 'mkdir ../../samo\ncd ../../samo'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const email: Part = {
  title: { az: 'cavab alan email', en: 'an email that gets an answer' },
  paragraphs: [
    {
      az: 'kursda da, işdə də çox şey email ilə həll olunur. məktubun mövzusu (subject) açılmamışdan görünür. ona görə orada “salam” yox, işin özü yazılmalıdır.',
      en: 'on a course and at work, a lot is settled by email. people see the subject before they open the letter. so it should name the matter, and not just say “hello”.',
    },
    {
      az: 'mətn qısa olsun: salamlaş, nə baş verdiyini de, bir şey xahiş et, təşəkkür edib adını yaz. oxuyan adam sənin ekranını görmür, bildiklərini də bilmir.',
      en: 'keep the text short: say hello, say what happened, ask for one thing, say thank you and write your name. the reader can’t see your screen and does not know what you know.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə hansı məktubu açsın?', en: 'which letter should lalə open?' },
  choices: [
    {
      label: { az: 'mövzusuz', en: 'no subject' },
      mood: 'shocked',
      says: { az: 'nə işləmir? kim yazır? harada?!', en: 'what does not work? who is this? where?!' },
      example: text('to: lale@404.example\nsubject:\n\nit does not work. help!'),
      meaning: {
        az: 'məktubda “işləmir, kömək et!” yazılıb, vəssalam. lalə əvvəlcə üç sual verməlidir, deməli cavab gec gələcək.',
        en: 'the letter says “it does not work, help!” and nothing else. lalə has to ask three questions first, so the answer will take longer.',
      },
      Picture: NoSubject,
    },
    {
      label: { az: 'aydın mövzu', en: 'a clear subject' },
      mood: 'calm',
      says: { az: 'hə, 12 nömrəli sifariş. bilirəm!', en: 'ah, order number 12. i know that one!' },
      example: text('to: lale@404.example\nsubject: order 12: wrong tea'),
      meaning: {
        az: 'mövzuda yazılıb: “12 nömrəli sifariş: səhv çay”. məktub açılmamış nə haqqında olduğu bəllidir, sonra axtaranda da tapılır.',
        en: 'the matter is clear before the letter is open, and later it is easy to find by searching.',
      },
      Picture: ClearSubject,
    },
    {
      label: { az: 'bütöv məktub', en: 'the whole letter' },
      mood: 'happy',
      says: { az: 'aydındır! qara çay gəlir.', en: 'got it! black tea is on its way.' },
      example: text('subject: order 12: wrong tea\n\nhi lalə,\ni ordered black tea and got green tea.\ncould you bring a black one to table 3?\n\nthank you,\nkamran'),
      meaning: {
        az: 'nə istəmişdi (qara çay), nə gəldi (yaşıl çay), indi nə xahiş edir (3 nömrəli masaya qarasını gətirmək). sonda təşəkkür və ad. cavab vermək üçün başqa heç nə lazım deyil.',
        en: 'what was ordered, what came, and what is needed now. a thank you and a name at the end. nothing else is needed to answer it.',
      },
      Picture: WholeLetter,
    },
    {
      label: { az: 'dörd xahiş birdən', en: 'four requests at once' },
      mood: 'sleepy',
      says: { az: 'çayı gətirdim. qalanı nə idi?', en: 'i brought the tea. what was the rest?' },
      example: text('subject: a few things\n\nblack tea for table 3?\nalso, the door is stuck.\nand when do you close?\ni lost my hat too.'),
      meaning: {
        az: 'çay, qapı, bağlanma saatı, itən papaq: hamısı bir məktubda. belə olanda çox vaxt birincisinə cavab gəlir, qalanı unudulur. bir məktuba bir xahiş yaz.',
        en: 'the tea, the door, closing time and a lost hat, all in one letter. often only the first one gets an answer and the rest is forgotten. one letter, one request.',
      },
      Picture: FourRequests,
    },
  ],
}

const passwords: Part = {
  title: { az: 'hesablar və parollar', en: 'accounts and passwords' },
  paragraphs: [
    {
      az: 'parolu ən çox uzunluq qoruyur: ən azı 16 simvol götür. çox işlənən sözləri və `123` kimi sonluqları proqramlar lap əvvəldə yoxlayır.',
      en: 'length protects a password the most: use at least 16 characters. common words and endings like `123` are the first things that programs try.',
    },
    {
      az: 'hər hesaba ayrı parol lazımdır, amma hamısını yadda saxlamaq olmur. bunu password manager edir: uzun parolları özü yaradır, qoruyur və yerinə yazır. sən bir uzun əsas parolu yadda saxlayırsan.',
      en: 'every account needs its own password, but nobody can remember them all. a password manager can: it makes long passwords, keeps them safe and fills them in. you remember one long main password.',
    },
    {
      az: 'two-factor (2FA) ikinci sübut istəyir: paroldan sonra, məsələn, telefonundakı kodu. bu kodu heç kimə demə, “dəstək xidmətindənəm” deyənə də.',
      en: 'two-factor (2FA) asks for a second proof: after the password, for example, a code on your phone. never tell anybody that code, not even somebody who says they are from support.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran hesabı açmağa çalışır. onu nə gözləsin?', en: 'kamran is trying to get in. what should be waiting?' },
  choices: [
    {
      label: same('`tea123`'),
      mood: 'smug',
      says: { az: 'birinci cəhddə açdım. detektivəm axı!', en: 'open on the first try. i am a detective!' },
      example: text('password: tea123\n\n6 characters'),
      meaning: {
        az: 'qısadır, sözü də hamı bilir. axırdakı `123` onu qorumur, ən çox yazılan sonluqlardan biridir.',
        en: 'it is short, and everybody knows the word. the `123` does not protect it, it is one of the most common endings.',
      },
      Picture: ShortPassword,
    },
    {
      label: { az: 'uzun və təsadüfi', en: 'long and random' },
      mood: 'crying',
      says: { az: 'yaş... doqquz... skripka?! bu nədir?!', en: 'wet... nine... violin?! what is this?!' },
      example: text('password: wet-nine-violin-cloud-bus\n\n25 characters'),
      meaning: {
        az: 'bir-birinə dəxli olmayan sözlər həm uzundur, həm yadda qalır. əsas parol üçün yaxşı üsuldur. amma məhz bu parolu işlətmə, o artıq burada yazılıb.',
        en: 'words that have nothing to do with each other are long, and you can still remember them. it is a good way to make a main password. just don’t use this one, it is printed here.',
      },
      Picture: LongPassword,
    },
    {
      label: { az: 'hər yerdə eyni parol', en: 'the same one everywhere' },
      mood: 'happy',
      says: { az: 'birini tapdım, üçü açıldı!', en: 'i found one and three doors opened!' },
      example: text('email:  tea123\nbank:   tea123\ncinema: tea123'),
      meaning: {
        az: 'kinoteatrın saytından parollar oğurlansa, həmin parolu email və bankda da yoxlayacaqlar. email xüsusilə vacibdir: başqa hesabların parolu ora gələn məktubla dəyişdirilir.',
        en: 'if passwords are stolen from the cinema’s site, somebody will try them on the email and the bank too. the email matters most: the passwords of other accounts are reset through it.',
      },
      Picture: SamePassword,
    },
    {
      label: { az: 'parol bilinir, 2FA var', en: 'known password, but 2FA' },
      mood: 'shocked',
      says: { az: 'parol düzdür! bəs qapı niyə açılmır?!', en: 'the password is right! so why is it locked?!' },
      example: text('password: tea123   correct\ncode from the phone: ?'),
      meaning: {
        az: 'ikinci sübut kamranda yoxdur, çünki telefon səndədir. parol oğurlansa belə, hesab bağlı qalır. ən azı email üçün 2FA-nı aktiv et.',
        en: 'kamran does not have the second proof, because you have the phone. the account stays closed even with a stolen password. turn 2FA on for your email at least.',
      },
      Picture: SecondFactor,
    },
  ],
}

const paths: Part = {
  title: { az: 'fayl, qovluq və path', en: 'files, folders and paths' },
  paragraphs: [
    {
      az: 'fayl adı olan məlumatdır: mətn, şəkil, kod. adın sonu, məsələn `.txt` və ya `.cs`, növünü göstərir (C# kodu `.cs` olur). qovluq (folder) faylları və başqa qovluqları saxlayır.',
      en: 'a file is information with a name: a text, a picture, code. the end of the name, like `.txt` or `.cs`, shows what kind it is (`.cs` is C# code). a folder holds files and other folders.',
    },
    {
      az: 'path faylın ünvanıdır: `menu/drinks.txt` “menu qovluğuna gir, orada drinks.txt” deməkdir. macOS və Linux-da `/`, Windows-da adətən `\\` yazılır.',
      en: 'a path is the address of a file: `menu/drinks.txt` means “go into the folder menu, and there is drinks.txt”. macOS and Linux write `/`, and Windows usually writes `\\`.',
    },
    {
      az: 'relative path olduğun qovluqdan başlayır, `..` isə “bir qovluq yuxarı” deməkdir. absolute path lap yuxarıdan başlayır, ona görə harada olmağından asılı deyil.',
      en: 'a relative path starts in the folder you are in, and `..` means “one folder up”. an absolute path starts at the very top, so it does not matter where you are.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'qırmızı nişan nərgizin yeridir. faylı necə tapsın?', en: 'the red pin is where nərgiz is. how does she find the file?' },
  choices: [
    {
      label: same('`order.txt`'),
      mood: 'happy',
      says: { az: 'elə buradadır, əlimin altında!', en: 'right here, under my hand!' },
      example: text('you are in: tea-house\npath: order.txt'),
      meaning: {
        az: 'fayl olduğun qovluqdadırsa, relative path elə faylın adıdır.',
        en: 'when the file is in the folder you are in, the relative path is simply its name.',
      },
      Picture: SameFolder,
    },
    {
      label: same('`menu/drinks.txt`'),
      mood: 'calm',
      says: { az: 'əvvəl menu otağına girirəm.', en: 'first i go into the menu room.' },
      example: text('you are in: tea-house\npath: menu/drinks.txt'),
      meaning: {
        az: 'hər `/` bir qovluğun içinə girməkdir. axırıncı ad faylın özüdür.',
        en: 'every `/` goes into one more folder. the last name is the file itself.',
      },
      Picture: FolderInside,
    },
    {
      label: same('`../order.txt`'),
      mood: 'smug',
      says: { az: 'bir otaq geri, sonra tapıram.', en: 'one room back, and there it is.' },
      example: text('you are in: menu\npath: ../order.txt'),
      meaning: {
        az: 'indi `menu` qovluğundasan. fayl eyni fayldır, amma sən başqa yerdəsən, ona görə relative path da dəyişdi.',
        en: 'now you are in the folder `menu`. it is the same file, but you are in another place, so the relative path changed.',
      },
      Picture: OneUp,
    },
    {
      label: { az: 'absolute path', en: 'an absolute path' },
      mood: 'shocked',
      says: { az: 'küçədən başlayan tam ünvan!', en: 'the full address, from the street!' },
      example: text('/home/noxud/tea-house/order.txt'),
      meaning: {
        az: 'ən yuxarıdakı `/`-dən başlayır, hansı qovluqda olursan ol, eyni faylı göstərir. Windows-da belə path adətən `C:\\` ilə başlayır.',
        en: 'it starts at the `/` at the very top and points to the same file from every folder. on Windows such a path usually starts with `C:\\`.',
      },
      Picture: FromTheTop,
    },
  ],
}

const commands: Part = {
  title: { az: 'terminal: kompüterə yazılan əmrlər', en: 'the terminal: typed commands' },
  paragraphs: [
    {
      az: 'terminal əmrləri mətnlə yazdığın pəncərədir: yazırsan, Enter basırsan, cavab altında çıxır. proqramçı alətlərinin çoxu orada işləyir, həm də əmri köçürüb dostuna göndərmək olur. macOS-da Terminal, Windows-da isə PowerShell proqramını axtarıb aç.',
      en: 'a terminal is a window for typed commands: you type, press Enter, and the answer comes out below. many programming tools work there, and you can copy a command and send it to a friend. to open one, search for the program Terminal on macOS, or PowerShell on Windows.',
    },
    {
      az: 'ilk beş əmr: `pwd` haradayam, `ls` burada nə var, `cd` başqa qovluğa keç, `mkdir` qovluq yarat, `cat` faylın mətnini göstər. `#` ilə başlayan sətir əmr deyil, qeyddir.',
      en: 'your first five: `pwd` where am i, `ls` what is here, `cd` go to another folder, `mkdir` make a folder, `cat` show the text of a file. a line that starts with `#` is a note and not a command.',
    },
    {
      az: 'bu sözlər macOS, Linux və Windows PowerShell-də işləyir, cavabın görünüşü isə fərqlənə bilər. `mkdir` və `cd` alınanda heç nə yazmaya bilər: səssizlik burada yaxşı xəbərdir.',
      en: 'these words work on macOS, on Linux and in PowerShell on Windows, but the answers may look different. when `mkdir` and `cd` succeed they may print nothing: silence is good news here.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud `tea-house` qovluğundadır. nə yazsın?', en: 'noxud is in the folder `tea-house`. what should he type?' },
  choices: [
    {
      label: same('`pwd`'),
      mood: 'smug',
      says: { az: 'mən həmişə haradasa olduğumu bilirəm!', en: 'i always know that i am somewhere!' },
      example: terminal('pwd', '/home/noxud/tea-house', noxudsFolder),
      meaning: {
        az: '`pwd` olduğun qovluğun absolute path-ini göstərir. azanda birinci bunu yaz.',
        en: '`pwd` shows the absolute path of the folder you are in. when you are lost, type this first.',
      },
      Picture: WhereAmI,
    },
    {
      label: same('`mkdir menu`'),
      mood: 'happy',
      says: { az: 'yeni otaq tikdim, bir sözlə!', en: 'i built a new room with one word!' },
      example: terminal('mkdir menu\nls', 'menu\norder.txt', noxudsFolder),
      meaning: {
        az: '`mkdir menu` səssizcə qovluğu yaratdı. sonra `ls` bu qovluqdakıları sadaladı: təzə `menu` və əvvəldən olan `order.txt`.',
        en: '`mkdir menu` made the folder without a word. then `ls` listed what is here: the new `menu`, and `order.txt` that was there before.',
      },
      Picture: NewFolder,
    },
    {
      label: same('`cd menu`'),
      mood: 'calm',
      says: { az: 'girdim. indi buradayam.', en: 'i went in. i am here now.' },
      example: terminal('cd menu\npwd', '/home/noxud/tea-house/menu', noxudsFolder + '\nmkdir menu'),
      meaning: {
        az: '`cd` səni qovluğun içinə keçirir, indi əmrlər orada işləyir. geri, bir qovluq yuxarı qayıtmaq üçün `cd ..` yaz.',
        en: '`cd` moves you into the folder, and now your commands work there. to go back, one folder up, type `cd ..`.',
      },
      Picture: WentIn,
    },
    {
      label: same('`cd kitchen`'),
      mood: 'shocked',
      says: { az: 'divara dəydim! mətbəx yoxdur!', en: 'i ran into a wall! there is no kitchen!' },
      example: terminal('cd kitchen', 'cd: no such file or directory: kitchen'),
      meaning: {
        az: '“belə fayl və ya qovluq yoxdur”. heç nə xarab olmadı, sən yerindəsən. `ls` yaz və adı yoxla. mesajın sözləri səndə bir az başqa ola bilər.',
        en: 'nothing is broken, and you are still where you were. type `ls` and check the name. the words of the message may be a little different on your computer.',
      },
      Picture: NoKitchen,
    },
  ],
}

const tools: Part = {
  title: { az: 'editor, IDE və SDK', en: 'editor, IDE and SDK' },
  paragraphs: [
    {
      az: 'kod adi mətndir və editor-da yazılır, məsələn VS Code-da. IDE bir pəncərədə daha çoxunu yığır: yazmaq, işə salmaq, səhv axtarmaq. Windows üçün Visual Studio belə proqramdır.',
      en: 'code is plain text, and you write it in an editor, for example VS Code. an IDE puts more into one window: writing, running and looking for bugs. Visual Studio for Windows is one.',
    },
    {
      az: 'editor kodu yazmağa kömək edir, C# kodunu işə salan isə .NET SDK-dır: .NET C# proqramlarının işlədiyi mühitdir, SDK isə proqram qurmaq üçün alətlər dəsti. onu ayrıca quraşdırmaq lazım ola bilər. içində nə olduğunu “C# və onun ekosisteminə giriş” dərsində görəcəksən.',
      en: 'the editor helps you write, but it is the .NET SDK that runs C# code: .NET is what C# programs run on, and an SDK is a set of tools for building programs. you may have to install it separately. the lesson “introduction to C# and its ecosystem” shows what is inside.',
    },
    {
      az: 'quraşdırandan sonra yoxla: təzə terminal aç və `dotnet --version` yaz. nömrə çıxdısa, hazırdır. “not found” (Windows-da “is not recognized”) çıxdısa, terminal belə proqram tapmadı.',
      en: 'check after installing: open a new terminal and type `dotnet --version`. if a number comes out, you are ready. “not found” (on Windows “is not recognized”) means that the terminal could not find such a program.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo SDK-nı yoxlayır. terminal nə desin?', en: 'samo is checking the SDK. what does the terminal say?' },
  choices: [
    {
      label: { az: 'nömrə çıxdı', en: 'a number' },
      mood: 'happy',
      says: { az: 'qaynamağa hazıram!', en: 'ready to boil!' },
      example: terminal('dotnet --version', '10.0.102'),
      meaning: {
        az: 'SDK yerindədir, nömrə onun versiyasıdır. səndə başqa rəqəmlər ola bilər.',
        en: 'the SDK is there, and the number is its version. yours may be different.',
      },
      Picture: FoundSdk,
    },
    {
      label: { az: 'hərf səhvi', en: 'a typo' },
      mood: 'sleepy',
      says: { az: '“dotnte”? o, bizdə işləmir.', en: '“dotnte”? nobody by that name here.' },
      example: terminal('dotnte --version', 'zsh: command not found: dotnte'),
      meaning: {
        az: 'SDK yerindədir, amma əmrin adında iki hərf yerini dəyişib. “command not found” görəndə əvvəl yazdığını oxu. (`zsh` macOS terminalında əmrləri oxuyan proqramın adıdır.)',
        en: 'the SDK is there, but two letters of the command changed places. when you see “command not found”, first read what you typed. (`zsh` is the program that reads commands in the macOS terminal.)',
      },
      Picture: Typo,
    },
    {
      label: { az: 'SDK yoxdur', en: 'no SDK' },
      mood: 'crying',
      says: { az: 'su yoxdur, od yoxdur. nə edim?', en: 'no water and no fire. what do i do?' },
      example: terminal('dotnet --version', 'sh: dotnet: not found'),
      meaning: {
        az: 'əmr düz yazılıb, deməli SDK quraşdırılmayıb, ya da terminal quraşdırmadan əvvəl açılıb. rəsmi saytdan quraşdır və təzə terminalda yenə yoxla.',
        en: 'the command is right, so either the SDK is not installed, or this terminal was open before you installed it. install it from the official site and check again in a new terminal.',
      },
      Picture: NotInstalled,
    },
    {
      label: { az: 'ilk proqram', en: 'the first program' },
      mood: 'loving',
      says: { az: 'salam verdi! kompüter salam verdi!', en: 'it said hello! the computer said hello!' },
      example: { language: 'csharp', code: 'Console.WriteLine("hello");', prints: 'hello' },
      meaning: {
        az: 'bu sətri `hello.cs` faylına yaz, terminalda `cd` ilə həmin faylın qovluğuna keç və `dotnet run hello.cs` yaz. ekrana `hello` çıxırsa, hər şey düz qurulub. (.NET 10 və ondan yeni SDK lazımdır.)',
        en: 'write this line into the file `hello.cs`, go to the folder of that file with `cd`, and type `dotnet run hello.cs`. if `hello` comes out, everything is set up. (this needs the SDK of .NET 10 or newer.)',
      },
      Picture: FirstProgram,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'subject', idea: 'email',
    question: { az: 'proqramı quraşdıra bilmirsən və kömək istəyirsən. hansı mövzu daha yaxşıdır?', en: 'you can’t install a program and need help. which subject is the best?' },
    options: [
      { az: '“.NET SDK quraşdırılmır: Windows”', en: '“can’t install the .NET SDK: Windows”' },
      { az: '“çox təcili!!! zəhmət olmasa oxuyun”', en: '“very urgent!!! please read this”' },
      { az: '“salam, bir sualım var idi”', en: '“hello, i had a question”' },
      { az: '“kompüter, email və digər məsələlər”', en: '“computer, email and other matters”' },
    ],
    explanation: {
      az: 'yalnız birincisi işin özünü deyir. qalanlarını açmadan nə haqqında olduğunu bilmək olmur.',
      en: 'only the first one names the matter. with the others you can’t know what it is about until you open the letter.',
    },
  },
  {
    kind: 'choice', id: 'leak', idea: 'passwords',
    question: { az: 'oyun saytından parollar oğurlanıb. sənin oradakı parolun email-ində də var. nə təhlükədədir?', en: 'passwords were stolen from a game site. you use the same one for your email. what is in danger?' },
    options: [
      { az: 'oyun da, email də, email-ə bağlı hesablar da', en: 'the game, the email, and the accounts tied to that email' },
      { az: 'yalnız oyun hesabı, çünki oğurluq orada olub', en: 'only the game account, because that is where the theft was' },
      { az: 'heç nə, çünki email başqa şirkətin saytıdır', en: 'nothing, because the email belongs to another company' },
      { az: 'yalnız email, çünki oyunda vacib heç nə yoxdur', en: 'only the email, because nothing in the game matters' },
    ],
    explanation: {
      az: 'oğurlanan parolu başqa saytlarda da yoxlayırlar. email açılsa, oradan başqa hesabların parolunu dəyişmək olur.',
      en: 'stolen passwords get tried on other sites as well. and whoever opens the email can reset the passwords of other accounts from there.',
    },
  },
  {
    kind: 'choice', id: 'second-proof', idea: 'passwords',
    question: { az: 'kimsə parolunu öyrənib, amma hesabda 2FA aktivdir. hesaba girmək üçün ona daha nə lazımdır?', en: 'somebody knows your password, but 2FA is on. what else do they need to get in?' },
    options: [
      { az: 'ikinci sübut, məsələn telefonundakı kod', en: 'the second proof, like the code on your phone' },
      { az: 'heç nə, çünki düz parol hər şeyi açır', en: 'nothing, because the right password opens everything' },
      { az: 'eyni parolu ardıcıl iki dəfə yazmaq', en: 'to type the same password twice in a row' },
      { az: 'sənin password manager proqramının adı', en: 'the name of the password manager you use' },
    ],
    explanation: {
      az: 'two-factor iki ayrı sübut deməkdir. ona görə koda parol kimi bax: heç kimə demə.',
      en: 'two-factor means two separate proofs. so treat the code like a password: never tell it to anybody.',
    },
  },
  {
    kind: 'choice', id: 'one-up', idea: 'paths',
    question: { az: '`cakes` qovluğundasan. `prices.txt` isə bir qovluq yuxarıdadır. hansı relative path düzdür?', en: 'you are in the folder `cakes`, and `prices.txt` is one folder up. which relative path is right?' },
    options: [same('`../prices.txt`'), same('`prices.txt`'), same('`cakes/prices.txt`'), same('`/prices.txt`')],
    explanation: {
      az: '`..` bir qovluq yuxarı çıxarır. `/prices.txt` isə `/` ilə başlayır, yəni absolute path-dir və lap yuxarıda axtarır.',
      en: '`..` goes one folder up. `/prices.txt` starts with `/`, so it is an absolute path and looks at the very top.',
    },
  },
  {
    kind: 'output', id: 'where-now', idea: 'terminal',
    example: terminal('# you are in /home/samo\nmkdir kitchen\ncd kitchen\nmkdir shelf\ncd ..\npwd', '/home/samo', samosFolder),
    explanation: {
      az: '`cd kitchen` içəri saldı, `cd ..` geri çıxardı. `mkdir` səni heç yerə aparmır, yalnız qovluq yaradır.',
      en: '`cd kitchen` went in, and `cd ..` came back out. `mkdir` does not take you anywhere, it only makes a folder.',
    },
  },
  {
    kind: 'choice', id: 'silence', idea: 'terminal',
    question: { az: '`mkdir cakes` yazdın, Enter basdın, heç nə çıxmadı. bu çox güman nə deməkdir?', en: 'you typed `mkdir cakes` and pressed Enter, and nothing came out. what does that most likely mean?' },
    options: [
      { az: 'qovluq yarandı, `ls` ilə görə bilərsən', en: 'the folder was made, and `ls` will show it' },
      { az: 'əmr işləmədi, onu bir də yazmalısan', en: 'the command failed, and you should type it again' },
      { az: 'terminal dondu, onu bağlamaq lazımdır', en: 'the terminal is stuck, and you should close it' },
      { az: 'qovluq yarandı və sən artıq onun içindəsən', en: 'the folder was made, and you are inside it now' },
    ],
    explanation: {
      az: 'alınmasa, səhv mesajı çıxardı. içinə keçmək üçün isə ayrıca `cd cakes` lazımdır.',
      en: 'if it had failed, there would be an error message. to go inside you still need `cd cakes`.',
    },
  },
  {
    kind: 'choice', id: 'editor-only', idea: 'tools',
    question: { az: 'VS Code var, `hello.cs` yazılıb. terminal isə `dotnet: not found` deyir. nə çatmır?', en: 'you have VS Code and the file `hello.cs`, but the terminal says `dotnet: not found`. what is missing?' },
    options: [
      { az: '.NET SDK, çünki C# kodunu o işə salır', en: 'the .NET SDK, because that is what runs C# code' },
      { az: 'ikinci editor, çünki biri kifayət etmir', en: 'a second editor, because one of them is not enough' },
      { az: '`.txt` sonluğu, çünki kod adi mətndir', en: 'the ending `.txt`, because code is plain text' },
      { az: 'password manager, çünki SDK parol istəyir', en: 'a password manager, because the SDK wants one' },
    ],
    explanation: {
      az: 'editor kodu yazmaq üçündür. `dotnet` əmri SDK ilə birlikdə gəlir.',
      en: 'an editor is for writing the code. the command `dotnet` comes with the SDK.',
    },
  },
  {
    kind: 'choice', id: 'not-found', idea: 'tools',
    question: { az: 'Docker adlı proqramı yoxlayırsan: `docker --version` yazdın və `command not found: docker` çıxdı. bu mesaj nə deyir?', en: 'you are checking a program called Docker: you typed `docker --version` and got `command not found: docker`. what does this message say?' },
    options: [
      { az: 'terminal bu adda proqram tapmadı', en: 'the terminal did not find a program with that name' },
      { az: 'proqram var, amma versiyası köhnədir', en: 'the program is there, but its version is too old' },
      { az: 'olduğun qovluqda belə fayl yoxdur', en: 'there is no such file in the folder you are in' },
      { az: 'terminal xarab olub, yenidən quraşdır', en: 'the terminal is broken and has to be installed again' },
    ],
    explanation: {
      az: 'əvvəl yazılışı yoxla. düzdürsə, proqram quraşdırılmayıb və ya terminal köhnədir: təzəsini aç.',
      en: 'check the spelling first. if it is right, the program is not installed, or the terminal is an old one: open a new one.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-absolute', idea: 'paths',
    question: { az: 'absolute path ilə relative path arasında fərq nədir?', en: 'what is the difference between an absolute and a relative path?' },
    options: [
      { az: 'absolute lap yuxarıdan, relative olduğun qovluqdan başlayır', en: 'absolute starts at the very top, relative in the folder you are in' },
      { az: 'absolute olduğun qovluqdan, relative lap yuxarıdan başlayır', en: 'absolute starts in the folder you are in, relative at the very top' },
      { az: 'absolute qovluqlar üçündür, relative yalnız fayllar üçün', en: 'absolute is for folders, and relative is only for files' },
    ],
    explanation: { az: 'yerini dəyişəndə relative path dəyişir, absolute path isə yox.', en: 'when you move, the relative path changes and the absolute one does not.' },
  },
  {
    kind: 'choice', id: 'k-manager', idea: 'passwords',
    question: { az: 'password manager nəyə lazımdır?', en: 'what is a password manager for?' },
    options: [
      { az: 'hər hesaba ayrı uzun parol yaradıb saxlamaq üçün', en: 'to make and keep a separate long password for every account' },
      { az: 'bütün hesablara eyni uzun parolu qoymaq üçün', en: 'to put the same long password on every account' },
      { az: 'parolun yanında telefona ikinci kod göndərmək üçün', en: 'to send a second code to your phone next to the password' },
    ],
    explanation: { az: 'sən yalnız əsas parolu yadda saxlayırsan, qalanını o bilir.', en: 'you only remember the main password, and it knows the rest.' },
  },
  {
    kind: 'choice', id: 'k-ide', idea: 'tools',
    question: { az: 'editor ilə IDE nə ilə fərqlənir?', en: 'how is an editor different from an IDE?' },
    options: [
      { az: 'editor-da kod yazılır, IDE isə onu həm də işə salır', en: 'you write code in an editor, and an IDE can also run it' },
      { az: 'editor kodu işə salır, IDE isə yalnız faylları saxlayır', en: 'an editor runs the code, and an IDE only keeps the files' },
      { az: 'editor C# üçündür, IDE isə başqa bütün dillər üçün', en: 'an editor is for C#, and an IDE is for all the other languages' },
    ],
    explanation: { az: 'VS Code editor-dur, Visual Studio isə IDE.', en: 'VS Code is an editor, and Visual Studio is an IDE.' },
  },
  {
    kind: 'choice', id: 'k-lost', idea: 'terminal',
    question: { az: 'terminalda harada olduğunu unutdun. hansı iki əmr kömək edir?', en: 'you forgot where you are in the terminal. which two commands help?' },
    options: [
      { az: '`pwd` yerini, `ls` ətrafındakıları göstərir', en: '`pwd` shows the place, and `ls` shows what is around' },
      { az: '`cat` yerini, `mkdir` ətrafındakıları göstərir', en: '`cat` shows the place, and `mkdir` shows what is around' },
      { az: '`cd` yerini, `cat` ətrafındakıları göstərir', en: '`cd` shows the place, and `cat` shows what is around' },
    ],
    explanation: { az: '`cat` faylın mətnini göstərir, `mkdir` qovluq yaradır, `cd` yerini dəyişir.', en: '`cat` shows the text of a file, `mkdir` makes a folder, and `cd` moves you.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'kod yazmazdan əvvəl iş yerini qurursan: aydın email, qorunan hesablar, yerini bildiyin fayllar və cavab verən terminal.',
    en: 'before you write code you set up your workplace: clear emails, safe accounts, files you can find and a terminal that answers.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'nergiz', right: 'samo' },
    Props: LetterProps,
    shots: [
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'məktub gəlib: “təcili! işləmir!”', en: 'a letter: “urgent! it does not work!”' }, moods: { nergiz: 'shocked', samo: 'calm' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'nə işləmir? kim yazıb?', en: 'what does not work? who wrote it?' }, moods: { noxud: 'shocked', nergiz: 'calm', samo: 'calm' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'yazmayıb. mövzu da boşdur.', en: 'it does not say. the subject is empty.' }, moods: { nergiz: 'crying', samo: 'sleepy' } },
      { seconds: 2.2, speaker: 'samo', text: { az: 'üç gündür cavab gözləyirəm!', en: 'i have been waiting for three days!' }, moods: { samo: 'furious', nergiz: 'shocked', noxud: 'shocked' } },
      { seconds: 2.2, speaker: 'noxud', text: { az: 'samo, sən elə buradasan ki!', en: 'samo, you are standing right here!' }, moods: { noxud: 'happy', samo: 'smug', nergiz: 'sleepy' } },
    ],
  },
  parts: [email, passwords, paths, commands, tools],
  mistakes: [
    {
      title: { az: 'qovluğun adında boşluq', en: 'a space in the name of a folder' },
      wrong: terminal('mkdir tea house\nls', 'house\ntea', ''),
      right: terminal('mkdir tea-house\nls', 'tea-house', ''),
      why: {
        az: 'macOS və Linux terminalında boşluq sözləri ayırır, ona görə bir yox, iki qovluq yarandı. adlarda boşluq yerinə `-` yaz.',
        en: 'in the terminal of macOS and Linux a space separates words, so this made two folders. use `-` instead of a space in names.',
      },
    },
    {
      title: { az: 'əmri başqa qovluqda yazmaq', en: 'typing a command in the wrong folder' },
      wrong: terminal('cat order.txt', 'cat: order.txt: No such file or directory', noxudsFolder + '\ncd ..'),
      right: terminal('cd tea-house\ncat order.txt', 'one tea', noxudsFolder + '\ncd ..'),
      why: {
        az: 'fayl itməyib, `tea-house` qovluğunun içindədir. `order.txt` relative path-dir, yalnız olduğun qovluqda axtarılır.',
        en: 'the file is not lost, it is inside the folder `tea-house`. `order.txt` is a relative path, so it is only looked for in the folder you are in.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'email: aydın mövzu, qısa mətn, bir xahiş, təşəkkür və ad', en: 'an email: clear subject, short text, one request, thanks and a name' },
      { az: 'parol: ən azı 16 simvol, hər hesaba ayrı, password manager-də', en: 'a password: at least 16 characters, one per account, in a password manager' },
      { az: '2FA ikinci sübutdur, kodu heç kimə demə', en: '2FA is a second proof, and you never tell anybody the code' },
      { az: 'relative path olduğun yerdən, absolute path lap yuxarıdan başlayır', en: 'a relative path starts where you are, an absolute one at the very top' },
      { az: '`pwd` haradayam, `ls` nə var, `cd` keç, `mkdir` yarat, `cat` göstər', en: '`pwd` where am i, `ls` what is here, `cd` go, `mkdir` make, `cat` show' },
      { az: 'editor yazmaq üçün, .NET SDK isə C#-ı işə salmaq üçündür', en: 'the editor is for writing, the .NET SDK is for running C#' },
    ],
    example: terminal('dotnet --version', '10.0.102'),
  },
  game: {
    kind: 'order',
    task: {
      az: '`tea-house` qovluğunu, onun içində də `menu` qovluğunu yarat. axırda terminal `.../tea-house/menu` yazmalıdır.',
      en: 'make the folder `tea-house`, and the folder `menu` inside it. at the end the terminal should print `.../tea-house/menu`.',
    },
    lines: ['mkdir tea-house', 'cd tea-house', 'mkdir menu', 'cd menu', 'pwd'],
    explanation: {
      az: 'qovluğa girmək üçün əvvəl onu yaratmaq lazımdır. `pwd` isə axırda durur, çünki son yerini göstərməlidir.',
      en: 'you have to make a folder before you can go into it. and `pwd` comes last, because it should show where you ended up.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'CISA: use strong passwords', url: 'https://www.cisa.gov/audiences/individuals-and-families/use-strong-passwords' },
    { title: 'CISA: turn on multifactor authentication', url: 'https://www.cisa.gov/audiences/individuals-and-families/mfa' },
    { title: 'MDN: command line crash course', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line' },
    { title: 'Microsoft Learn: check installed .NET versions', url: 'https://learn.microsoft.com/en-us/dotnet/core/install/how-to-detect-installed-versions' },
    { title: 'Visual Studio Code: getting started with C#', url: 'https://code.visualstudio.com/docs/csharp/get-started' },
  ],
}
