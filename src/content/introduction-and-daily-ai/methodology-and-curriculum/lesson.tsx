import type { Example, Lesson, Part, Question } from '../../types'
import {
  AiFloors, BrokeIt, ChangedIt, CloseAndSay, Comeback, DatabaseFloor, GoodQuestion, Guess, MadeSmall,
  ManyDays, OneNight, OnlyHelp, ProjectFloor, RanIt, ReadAgain, SwimProps, ThenCheck, WholeHouse,
} from './pictures'

// Steps, plans and questions: nothing here runs.
const text = (code: string): Example => ({ language: 'text', code })

// Code that src/engine runs, so nobody types the output by hand.
const run = (code: string) => ({ language: 'csharp', code, prints: 'engine' }) satisfies Example

const recall: Part = {
  title: { az: 'oxumaq yox, xatırlamaq', en: 'remember, don’t just read' },
  paragraphs: [
    {
      az: 'mətni ikinci dəfə oxuyanda hər şey tanış gəlir və elə bilirsən ki, artıq bilirsən. amma tanımaq başqadır, səhifə bağlı olanda özün deyə bilmək başqa.',
      en: 'when you read a text again, everything looks familiar and you feel that you know it. but recognising something is not the same as saying it yourself with the page closed.',
    },
    {
      az: 'cavabı yaddaşdan çıxarmağa active recall deyilir. öyrənmə üsullarını müqayisə edən böyük bir araşdırmada özünü yoxlamaq ən faydalı iki üsuldan biri çıxıb, təkrar oxumaq isə aşağı qiymət alıb.',
      en: 'pulling the answer out of your memory is called active recall. in a big review of study methods, testing yourself was one of the two most useful ones, and reading again got a low rating.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud dərsi necə öyrənsin?', en: 'how should noxud study the lesson?' },
  choices: [
    {
      label: { az: 'yenə oxusun', en: 'read it again' },
      mood: 'smug',
      says: { az: 'yeddinci dəfədir. bu şəkli tanıyıram!', en: 'seventh time. i know this picture!' },
      example: text('read the page\nread the page again\nread the page again'),
      meaning: {
        az: 'oxu, yenə oxu, yenə oxu. rahatdır, amma yaddaşın işləmir: cavab həmişə gözünün qabağındadır.',
        en: 'read, read again, read again. it is comfortable, but your memory does nothing: the answer is always in front of you.',
      },
      Picture: ReadAgain,
    },
    {
      label: { az: 'bağlasın və desin', en: 'close it and say it' },
      mood: 'shocked',
      says: { az: 'int tam ədəddir... bəs bool nə idi?!', en: 'int is a whole number... and bool was what?!' },
      example: text('read the page\nclose it\nsay it in your own words'),
      meaning: {
        az: 'oxu, bağla, öz sözünlə de. ilişdiyin yer məhz öyrənməli olduğun yerdir. indi onu bilirsən, əvvəl isə bilmirdin ki, bilmirsən.',
        en: 'the place where you get stuck is exactly what you still have to learn. now you know which one it is, and before you didn’t.',
      },
      Picture: CloseAndSay,
    },
    {
      label: { az: 'sonra yoxlasın', en: 'then check it' },
      mood: 'happy',
      says: { az: 'bool: ya true, ya false. tapdım!', en: 'bool: true or false. found it!' },
      example: text('say it in your own words\nopen the page\nfix what was wrong'),
      meaning: {
        az: 'özün de, sonra aç və səhvini düzəlt. yoxlamasan, səhv cavabı yadda saxlaya bilərsən. dərslərin axırındakı quiz elə bunun üçündür.',
        en: 'say it, then open the page and fix your mistakes. if you don’t check, you may remember a wrong answer. that is what the quiz at the end of every lesson is for.',
      },
      Picture: ThenCheck,
    },
  ],
}

const spacing: Part = {
  title: { az: 'bir gecə yox, bir neçə gün', en: 'a few days, not one night' },
  paragraphs: [
    {
      az: 'ikinci faydalı üsul spaced repetition-dır: eyni vaxtı bir günə yığmırsan, günlərə bölürsən. hər dəfə bir az unutmusan və yenə xatırlamalı olursan, yaddaş da bundan möhkəmlənir.',
      en: 'the second useful method is spaced repetition: you spread the same time over several days. each time you have forgotten a little and have to remember again, and that makes the memory stronger.',
    },
    {
      az: 'deməli bir az unutmaq normaldır, üsulun bir hissəsidir. bu saytda səhv etdiyin sual əvvəl 1, sonra daha 3, sonra daha 7 gündən sonra qayıdır, günü özün saymırsan.',
      en: 'so forgetting a little is normal, and it is part of the method. on this site a question you missed comes back after 1 day, then 3 days later, then 7 days after that, so you don’t have to count.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samonun 4 saatı var. onu necə bölsün?', en: 'samo has 4 hours. how should they be used?' },
  choices: [
    {
      label: { az: 'hamısı bir gecədə', en: 'all in one night' },
      mood: 'sleepy',
      says: { az: 'dördüncü saatdır... `if` kimdir?', en: 'hour four... who is `if`?' },
      example: text('day 0: 4 hours'),
      meaning: {
        az: 'sabahkı imtahan üçün bəlkə də çatar. amma bir həftə sonra çoxu yaddan çıxır, növbəti mövzu isə bunun üstündə qurulur.',
        en: 'it may be enough for tomorrow. but a week later most of it is gone, and the next topic is built on it.',
      },
      Picture: OneNight,
    },
    {
      label: { az: 'dörd günə bölsün', en: 'spread over four days' },
      mood: 'happy',
      says: { az: 'dəmini aldı. tələsmək olmaz!', en: 'nicely brewed. no need to rush!' },
      example: text('day 0: 1 hour\nday 1: 1 hour\nday 3: 1 hour\nday 7: 1 hour'),
      meaning: {
        az: 'vaxt eynidir, 4 saat. fərq aradakı günlərdədir: hər qayıdışda cavabı yaddaşından yenidən çıxarırsan.',
        en: 'the time is the same, 4 hours. the difference is the days in between: at every return you pull the answers out of your memory again.',
      },
      Picture: ManyDays,
    },
    {
      label: { az: 'səhv etdiyi sual', en: 'a question that went wrong' },
      mood: 'calm',
      says: { az: 'qayıtdın? otur, çay süzüm.', en: 'you are back? sit down, have a tea.' },
      example: text('today: wrong\n1 day later: ask again\n3 days after that: ask again\n7 days after that: ask again'),
      meaning: {
        az: 'səhv cavab ən faydalı siqnaldır: nəyi təkrar etməli olduğunu göstərir. bildiklərini yox, ilişdiklərini təkrarla.',
        en: 'a wrong answer is the most useful signal: it shows what to repeat. repeat the things you get stuck on, not the ones you already know.',
      },
      Picture: Comeback,
    },
  ],
}

const start = 'int glasses = 3;\nglasses = glasses + 2;\nConsole.WriteLine(glasses);'

const code: Part = {
  title: { az: 'kod: oxu, təxmin et, işlət, dəyiş', en: 'code: read, guess, run, change' },
  paragraphs: [
    {
      az: 'kodu işə salmazdan əvvəl təxmin et: ekrana nə çıxacaq? təxmin düz çıxmasa, elə orada nəyisə səhv başa düşmüsən. təxminsiz isə cavabı görüb “hə, bilirdim” deyirsən.',
      en: 'before you run code, guess: what will it print? if the guess is wrong, you have found something you misunderstood. without a guess you see the answer and say “sure, i knew that”.',
    },
    {
      az: 'aşağıdakı kod C# dilindədir. `int glasses = 3;` `glasses` adlı yer açıb ora 3 qoyur. `glasses = glasses + 2;` köhnə sayın üstünə 2 gəlib yerinə qoyur. `;` addımı bitirir.',
      en: 'the code below is C#. `int glasses = 3;` makes a place called `glasses` and puts 3 into it. `glasses = glasses + 2;` adds 2 to the old number and puts it back. the `;` ends a step.',
    },
    {
      az: '`Console.WriteLine(glasses);` içindəki ədədi ekrana yazır. dırnaqla `Console.WriteLine("glasses");` yazsan, ədəd yox, `glasses` sözünün özü çıxır.',
      en: '`Console.WriteLine(glasses);` prints the number that is inside. with quotes, `Console.WriteLine("glasses");`, you get the word `glasses` itself and not the number.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz kodla nə etsin?', en: 'what should nərgiz do with the code?' },
  choices: [
    {
      label: { az: 'oxu və təxmin et', en: 'read and guess' },
      mood: 'calm',
      says: { az: 'məncə 5. əvvəlcə yazdım, sonra baxacağam.', en: 'i say 5. i wrote it down before looking.' },
      example: { language: 'csharp', code: start },
      meaning: {
        az: 'kod hələ işləməyib. sətir-sətir get: 3 var idi, üstünə 2 gəldi. təxminini kağıza yaz ki, sonra dəyişə bilməyəsən.',
        en: 'the code has not run yet. go line by line: there were 3, and 2 were added. write your guess on paper, so that you can’t change it later.',
      },
      Picture: Guess,
    },
    {
      label: { az: 'işlət', en: 'run it' },
      mood: 'happy',
      says: { az: 'beş! düz demişəm!', en: 'five! i was right!' },
      example: run(start),
      meaning: {
        az: 'təxmin tutdu. tutmasa, “addım-addım göstər” düyməsini bas və hansı sətirdə başqa cür düşündüyünü tap.',
        en: 'the guess was right. if yours isn’t, press “show me step by step” and find the line where you thought something else.',
      },
      Picture: RanIt,
    },
    {
      label: { az: 'bir yeri dəyiş', en: 'change one thing' },
      mood: 'smug',
      says: { az: 'toplamanı vurma elədim. indi 6-dır.', en: 'plus became times. now it is 6.' },
      example: run('int glasses = 3;\nglasses = glasses * 2;\nConsole.WriteLine(glasses);'),
      meaning: {
        az: '`+` yerinə `*` (vurma) yazıldı, cavab 6 oldu. bir dəfədə bir yeri dəyiş, onda səbəbini dəqiq bilirsən.',
        en: '`+` became `*` (times), and the answer is 6. change one thing at a time, and you know exactly why the answer changed.',
      },
      Picture: ChangedIt,
    },
    {
      label: { az: 'bilərəkdən sındır', en: 'break it on purpose' },
      mood: 'shocked',
      says: { az: 'bir nöqtəli vergülə görə?!', en: 'all this for one semicolon?!' },
      example: { language: 'csharp', code: 'int glasses = 3;\nglasses = glasses * 2\nConsole.WriteLine(glasses);', prints: 'error CS1002: ; expected' },
      meaning: {
        az: 'ikinci sətrin sonundan `;` silindi və kod işə düşmədi. səhv mesajı nəyin çatmadığını deyir. onu özün yaratmısan, deməli başqa vaxt görəndə tanıyacaqsan.',
        en: 'the `;` at the end of the second line is gone, and the code does not start. the message says what is missing. you caused it yourself, so you will recognise it next time.',
      },
      Picture: BrokeIt,
    },
  ],
}

const asking: Part = {
  title: { az: 'cavabı olan sual', en: 'a question that can be answered' },
  paragraphs: [
    {
      az: 'ilişəndə sual ver, amma elə ver ki, cavab vermək mümkün olsun. üç şey yaz: nə istəyirdin, nə alındı və səhvi göstərən kod. səhv mesajı varsa, onu bütöv köçür.',
      en: 'when you are stuck, ask, but in a way that somebody can answer. write three things: what you wanted, what you got, and the code that shows it. if there is an error message, copy all of it.',
    },
    {
      az: 'kodu göndərməzdən əvvəl kiçilt: səhvə dəxli olmayan sətirləri çıxar. buna minimal example deyilir. o özü işləməlidir ki, qarşıdakı adam eyni səhvi görsün. kodu şəkil yox, mətn kimi göndər: şəkli işə salmaq olmur.',
      en: 'make the code small before you send it: take out the lines that have nothing to do with the problem. this is called a minimal example. it has to run on its own, so that the other person sees the same thing. send code as text and not as a picture: nobody can run a picture.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamrana iş gətirdilər. nə yazılıb?', en: 'there is a new case for kamran. what does it say?' },
  choices: [
    {
      label: { az: '“işləmir”', en: '“it does not work”' },
      mood: 'sleepy',
      says: { az: 'iz yoxdur. şahid yoxdur. yatıram.', en: 'no clues. no witness. good night.' },
      example: text('hi, my code does not work.\ndo you know why?'),
      meaning: {
        az: '“salam, kodum işləmir. bilirsən niyə?” hansı kod, nə alındı, nə gözlənilirdi? bunsuz kömək etmək istəyən də yalnız təxmin edə bilər.',
        en: 'which code, what came out, what was expected? without that, even somebody who wants to help can only guess.',
      },
      Picture: OnlyHelp,
    },
    {
      label: { az: 'minimal example', en: 'a minimal example' },
      mood: 'smug',
      says: { az: 'aha! dəlil əlimdədir.', en: 'aha! now i have evidence.' },
      example: text('i want: 1.5\ni get:  1\n\nint sugar = 3;\nint glasses = 2;\nConsole.WriteLine(sugar / glasses);'),
      meaning: {
        az: 'istədiyim: 1.5, alınan: 1, bu da üç sətirlik kod. `/` bölmədir. belə suala bir dəqiqədə cavab yazmaq olur.',
        en: 'what i want, what i get, and three lines of code. the `/` divides. a question like this can be answered in a minute.',
      },
      Picture: GoodQuestion,
    },
    {
      label: { az: 'kiçildəndə nə oldu', en: 'what the small one shows' },
      mood: 'happy',
      says: { az: 'işi özüm açdım! həmişəki kimi.', en: 'i solved it myself! as always.' },
      example: run('int sugar = 3;\nint glasses = 2;\nConsole.WriteLine(sugar / glasses);'),
      meaning: {
        az: 'C#-da iki tam ədəd bölünəndə kəsr hissəsi atılır. ətrafda yüz sətir olmayanda bu gözə dəyir. çox vaxt kodu kiçildəndə cavabı özün tapırsan.',
        en: 'in C#, dividing two whole numbers drops the part after the point. you notice it when there aren’t a hundred lines around it. very often you find the answer yourself while making the code small.',
      },
      Picture: MadeSmall,
    },
  ],
}

const course: Part = {
  title: { az: 'yeddi mərtəbə', en: 'seven floors' },
  paragraphs: [
    {
      az: 'kurs yeddi mərtəbədir: hazırlıq, C# və alqoritmlər, database və SQL, web, DevOps (proqramı işə buraxmaq), öz AI layihən və işə qəbul. mərtəbədə mövzular, mövzuda dərslər var.',
      en: 'the course has seven floors: setup, C# and algorithms, databases and SQL, web, DevOps (getting a program to its users), your own AI project, and hiring. a floor has topics, and a topic has lessons.',
    },
    {
      az: 'heç bir qapı kilidli deyil, hazır olan istənilən dərsi aça bilərsən. amma yuxarı mərtəbələr aşağıdakıların üstündə durur: məsələn, ORM C#-ı SQL-ə bağlayan alətdir, ona görə hər ikisindən sonra gəlir. ilişsən, səbəb çox vaxt aşağıda buraxdığın bir fikirdir.',
      en: 'no door is locked, and you can open any lesson that is ready. but the upper floors stand on the lower ones: an ORM, for example, is a tool that connects C# to SQL, so it comes after both. when you get stuck, the reason is often an idea you skipped further down.',
    },
    {
      az: 'kursun üç quiz-i var və onlarda AI, IDE və internet olmur. buna hazırlaşmaq üçün hər dərsdə sinif rejimi var: 15 dəqiqə, köməksiz.',
      en: 'the course has three quizzes, without AI, an IDE or the internet. class mode in every lesson is practice for them: 15 minutes and no help.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə səni hara aparsın?', en: 'where should lalə take you?' },
  choices: [
    {
      label: { az: 'bütün ev', en: 'the whole house' },
      mood: 'happy',
      says: { az: 'ev bir az əyridir, amma dözür!', en: 'the house is a bit crooked, but it stands!' },
      example: text('7 hiring\n6 AI capstone project\n5 DevOps\n4 web development\n3 database & SQL\n2 software architecture\n1 introduction & setup'),
      meaning: {
        az: 'aşağıdan yuxarı oxu. ən böyük mərtəbələr ikinci və dördüncüdür: C# ikincidə öyrənilir, dördüncüdə isə onunla web-proqramlar yazılır.',
        en: 'read it from the bottom up. the biggest floors are the second and the fourth: you learn C# on the second, and use it for web apps on the fourth.',
      },
      Picture: WholeHouse,
    },
    {
      label: { az: '3-cü mərtəbə', en: 'floor 3' },
      mood: 'calm',
      says: { az: 'bura iki pilləkənlə qalxırlar.', en: 'two staircases lead up here.' },
      example: text('C#  ---+\n       +--> ORM\nSQL ---+'),
      meaning: {
        az: 'SQL database-ə, yəni proqramın məlumat anbarına sual vermək üçündür. ORM isə C# kodunu həmin anbara bağlayır. ona görə pilləkənin ikisini də qalxmaq lazımdır.',
        en: 'SQL is for asking questions to a database, the place where a program keeps its data. an ORM connects C# code to that place. so you have to climb both staircases.',
      },
      Picture: DatabaseFloor,
    },
    {
      label: { az: 'AI harada?', en: 'where is the AI?' },
      mood: 'smug',
      says: { az: 'AI-ı bir otağa sığdıra bilmədik.', en: 'the AI did not fit into one room.' },
      example: text('1 how AI works\n2 LLM fundamentals\n3 AI apps with .NET\n4 RAG and agents\n6 your own AI project'),
      meaning: {
        az: 'AI ayrıca axırda gəlmir, mərtəbələrə paylanıb: əvvəl necə işlədiyi, sonra onu C# kodundan çağırmaq, axırda öz layihən.',
        en: 'AI does not wait at the end, it is spread over the floors: first how it works, then calling it from C# code, and at last your own project.',
      },
      Picture: AiFloors,
    },
    {
      label: { az: 'birbaşa layihəyə?', en: 'straight to the project?' },
      mood: 'shocked',
      says: { az: 'dam var, amma divar yoxdur!', en: 'there is a roof, but no walls!' },
      example: text('project\n  code          floor 2\n  data          floor 3\n  pages and API floor 4\n  deployment    floor 5'),
      meaning: {
        az: 'layihədə kod, məlumat, səhifələr və proqramı işə buraxmaq bir yerdə lazım olur. hərəsi öz mərtəbəsindən gəlir. ideyanı isə indidən dəftərə yaza bilərsən.',
        en: 'the project needs code, data, pages and a way to put it online, all at once. each comes from its own floor. but you can write your idea down today.',
      },
      Picture: ProjectFloor,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'familiar', idea: 'recall',
    question: { az: 'səhifəni üçüncü dəfə oxuyursan və hər şey tanışdır. bu nəyi sübut edir?', en: 'you read a page for the third time and everything is familiar. what does that prove?' },
    options: [
      { az: 'mətni tanıdığını, amma onu özün deyə biləcəyini yox', en: 'that you recognise the text, but not that you can say it yourself' },
      { az: 'mövzunu öyrəndiyini, növbəti dərsə keçə bilərsən', en: 'that you have learned the topic and can go on to the next one' },
      { az: 'yaddaşının yorulduğunu, bu mövzunu buraxmalısan', en: 'that your memory is tired and you should leave this topic' },
      { az: 'bir dəfə də oxusan, heç vaxt unutmayacağını', en: 'that after one more time you will never forget it' },
    ],
    explanation: {
      az: 'yoxlamaq üçün səhifəni bağla və öz sözünlə de. bu, active recall-dur.',
      en: 'to find out, close the page and say it in your own words. that is active recall.',
    },
  },
  {
    kind: 'choice', id: 'three-hours', idea: 'spacing',
    question: { az: 'bir mövzuya 3 saatın var. hansı plan spaced repetition-dır?', en: 'you have 3 hours for a topic. which plan is spaced repetition?' },
    options: [
      { az: 'bazar ertəsi, çərşənbə və şənbə bir saat', en: 'one hour on Monday, Wednesday and Saturday' },
      { az: 'şənbə günü ardıcıl üç saat, fasiləsiz', en: 'three hours in a row on Saturday, no breaks' },
      { az: 'şənbə günü eyni səhifəni üç dəfə oxumaq', en: 'reading the same page three times on Saturday' },
      { az: 'bir gündə üç mövzuya bir saat ayırmaq', en: 'one hour for each of three topics on one day' },
    ],
    explanation: {
      az: 'vaxt eynidir, amma aralarında günlər var. hər dəfə yenidən xatırlamalı olursan.',
      en: 'the time is the same, but there are days in between. every time you have to remember again.',
    },
  },
  {
    kind: 'output', id: 'guess-minus', idea: 'code',
    example: run('int sugar = 9;\nsugar = sugar - 4;\nConsole.WriteLine(sugar);'),
    explanation: {
      az: '9 var idi, 4 çıxıldı, 5 yerinə qoyuldu. ekrana yerin adı yox, içindəki ədəd çıxır.',
      en: 'there were 9, 4 were taken away, and 5 was put back. the number inside is printed, not the name of the place.',
    },
  },
  {
    kind: 'output', id: 'guess-two-steps', idea: 'code',
    example: run('int tea = 2;\ntea = tea * 3;\ntea = tea + 1;\nConsole.WriteLine(tea);'),
    explanation: {
      az: 'sətirlər yuxarıdan aşağı işləyir: 2, sonra 6, sonra 7. hər sətir əvvəlkinin qoyduğu ədədlə başlayır.',
      en: 'the lines run from top to bottom: 2, then 6, then 7. every line starts with the number that the one before left there.',
    },
  },
  {
    kind: 'choice', id: 'why-guess', idea: 'code',
    question: { az: 'niyə kodu işlətməzdən əvvəl təxmin edirik?', en: 'why do we guess before we run the code?' },
    options: [
      { az: 'yanlış təxmin nəyi səhv başa düşdüyümüzü göstərir', en: 'a wrong guess shows us what we misunderstood' },
      { az: 'düzgün təxmin kodun daha sürətli işləməsinə kömək edir', en: 'a right guess helps the code to run faster' },
      { az: 'təxmin düzdürsə, kodu işlətməyə ehtiyac qalmır', en: 'after a right guess there is no need to run the code' },
      { az: 'C# proqram başlamazdan əvvəl təxmini soruşur', en: 'C# asks for a guess before a program starts' },
    ],
    explanation: {
      az: 'təxmin sənin fikrindir, kodun cavabı isə faktdır. fərq varsa, öyrənəcəyin şeyi tapmısan.',
      en: 'the guess is your idea, and the answer of the code is a fact. if they differ, you have found something to learn.',
    },
  },
  {
    kind: 'choice', id: 'best-question', idea: 'asking',
    question: { az: 'kodun səhv nəticə verir. hansı suala cavab vermək daha rahatdır?', en: 'your code gives a wrong result. which question is easier to answer?' },
    options: [
      { az: '“7 gözləyirdim, 5 çıxdı. bu üç sətir özü işləyir: …”', en: '“i expected 7 and got 5. these three lines run alone: …”' },
      { az: '“kod səhv cavab verir. ekranın şəkli əlavədədir.”', en: '“the code gives a wrong answer. a picture is attached.”' },
      { az: '“bütün layihəni göndərirəm, 40 fayldır, baxarsan?”', en: '“here is the whole project, 40 files, could you look?”' },
      { az: '“dünən işləyirdi, bu gün işləmir. niyə belə olur?”', en: '“it worked yesterday but not today. why is that?”' },
    ],
    explanation: {
      az: 'nə gözlədiyin, nə alındığı və özü işləyən kiçik kod bir yerdədir. qarşıdakı adam köçürüb dərhal yoxlaya bilər.',
      en: 'it has what you expected, what you got and a small piece that runs on its own. the other person can copy it and check at once.',
    },
  },
  {
    kind: 'choice', id: 'one-change', idea: 'code',
    question: { az: 'kod işləyirdi. dörd sətri birdən dəyişdin, indi işləmir. burada əsas problem nədir?', en: 'the code worked. you changed four lines at once, and now it does not. what is the main problem here?' },
    options: [
      { az: 'səhvi hansı dəyişikliyin yaratdığı bilinmir', en: 'you can’t tell which change caused the error' },
      { az: 'C# bir dəfəyə dörd sətir dəyişməyə icazə vermir', en: 'C# does not allow four changed lines at once' },
      { az: 'dəyişəndən sonra kodu əzbərləmək lazım idi', en: 'you should have learned the code by heart after it' },
      { az: 'işləyən kodu ümumiyyətlə dəyişmək olmaz', en: 'code that works should never be changed at all' },
    ],
    explanation: {
      az: 'bir yeri dəyiş, işlət, bax. onda səbəb də, nəticə də göz qabağındadır.',
      en: 'change one thing, run it, look. then both the cause and the result are in plain sight.',
    },
  },
  {
    kind: 'choice', id: 'orm-order', idea: 'course',
    question: { az: 'niyə ORM mövzusu həm C#-dan, həm də SQL-dən sonra gəlir?', en: 'why does the topic ORM come after both C# and SQL?' },
    options: [
      { az: 'ORM bu ikisini birləşdirir, ona görə hər ikisi lazımdır', en: 'an ORM connects the two, so you need both of them' },
      { az: 'ORM ən qısa mövzudur, ona görə axıra saxlanılıb', en: 'the ORM topic is the shortest, so it was left for the end' },
      { az: 'ORM C#-ı əvəz edir, onu artıq işlətmirsən', en: 'an ORM replaces C#, so you don’t use that anymore' },
      { az: 'sıra təsadüfidir, mövzular bir-birindən asılı deyil', en: 'the order is random, the topics don’t depend on each other' },
    ],
    explanation: {
      az: 'yuxarıdakı mövzu aşağıdakıların üstündə durur. ilişsən, bir pillə aşağı düş.',
      en: 'a topic higher up stands on the ones below. when you get stuck, go down one step.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-recall', idea: 'recall',
    question: { az: 'active recall nədir?', en: 'what is active recall?' },
    options: [
      { az: 'cavabı baxmadan yaddaşdan çıxarmaq, sonra yoxlamaq', en: 'getting the answer out of your memory without looking, then checking' },
      { az: 'vacib yerləri rəngləyib ucadan bir də oxumaq', en: 'marking the important places and reading them aloud again' },
      { az: 'mövzunu günlərə bölüb hər gün bir hissəsini oxumaq', en: 'splitting a topic into days and reading one part each day' },
    ],
    explanation: { az: 'oxumaqda cavab qabağındadır, xatırlamaqda isə onu özün tapırsan.', en: 'when you read, the answer is in front of you. when you recall, you find it yourself.' },
  },
  {
    kind: 'choice', id: 'k-minimal', idea: 'asking',
    question: { az: 'minimal example necə olmalıdır?', en: 'what should a minimal example be like?' },
    options: [
      { az: 'qısa, özü işləyən və səhvi göstərən', en: 'short, able to run alone, and showing the problem' },
      { az: 'qısa, səhvi isə artıq düzəldilmiş', en: 'short, with the problem already fixed' },
      { az: 'bütün layihə, heç nəyi buraxmadan', en: 'the whole project, with nothing left out' },
    ],
    explanation: { az: 'səhv kiçik kodda görünmürsə, deməli onu yaradan sətri çıxarmısan. bu da izdir!', en: 'if the small code does not show the problem, you took out the line that causes it. that is a clue too!' },
  },
  {
    kind: 'choice', id: 'k-forget', idea: 'spacing',
    question: { az: 'üç gün sonra bir hissəsini unutmusan. bu, üsulun işləmədiyini göstərir?', en: 'after three days you have forgotten a part. does that mean the method failed?' },
    options: [
      { az: 'yox, unudub yenidən xatırlamaq yaddaşı möhkəmlədir', en: 'no, forgetting and remembering again makes memory stronger' },
      { az: 'hə, düzgün öyrənilən şey bir dəfədən sonra unudulmur', en: 'yes, what you learn properly is never forgotten' },
      { az: 'hə, deməli günlərə bölmək yox, bir gecədə oxumaq lazımdır', en: 'yes, so you should study in one night and not over days' },
    ],
    explanation: { az: 'ona görə səhv edilən sual 1, 3 və 7 gün sonra qayıdır.', en: 'that is why a missed question comes back after 1, 3 and 7 days.' },
  },
  {
    kind: 'choice', id: 'k-units', idea: 'course',
    question: { az: 'kurs necə qurulub?', en: 'how is the course built up?' },
    options: [
      { az: 'mərtəbədə mövzular, mövzuda dərslər var', en: 'a floor has topics, and a topic has lessons' },
      { az: 'dərsdə mövzular, mövzuda mərtəbələr var', en: 'a lesson has topics, and a topic has floors' },
      { az: 'mövzuda mərtəbələr, mərtəbədə dərslər var', en: 'a topic has floors, and a floor has lessons' },
    ],
    explanation: { az: 'cəmi yeddi mərtəbə var, sən indi birincidəsən.', en: 'there are seven floors, and you are on the first one.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'proqramlaşdırma baxmaqla yox, etməklə öyrənilir: təxmin et, işlət, dəyiş, bir neçə gündən sonra da yenə xatırla.',
    en: 'you learn programming by doing it and not by watching: guess, run, change, and remember it again a few days later.',
  },
  opening: {
    cast: { left: 'dolma', behind: 'kamran', right: 'noxud' },
    Props: SwimProps,
    shots: [
      { seconds: 2.2, speaker: 'noxud', text: { az: 'üzmək kitabını yeddi dəfə oxudum!', en: 'i read the swimming book seven times!' }, moods: { noxud: 'smug', dolma: 'sleepy' } },
      { seconds: 2, speaker: 'kamran', text: { az: 'bəs suya neçə dəfə girmisən?', en: 'and how often were you in the water?' }, moods: { kamran: 'smug', noxud: 'calm', dolma: 'sleepy' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'su? kitab tamam quru idi.', en: 'water? the book was perfectly dry.' }, moods: { noxud: 'shocked', dolma: 'calm' } },
      { seconds: 1.4, speaker: 'dolma', text: { az: 'şap!', en: 'splash!' }, moods: { dolma: 'happy', noxud: 'crying', kamran: 'shocked' } },
      { seconds: 2.2, speaker: 'noxud', text: { az: 'bunu 1-ci səhifədə yazmamışdılar!', en: 'nobody wrote that on page one!' }, moods: { noxud: 'crying', dolma: 'smug', kamran: 'happy' } },
    ],
  },
  parts: [recall, spacing, code, asking, course],
  mistakes: [
    {
      title: { az: 'bir anda üç yeri dəyişmək', en: 'changing three things at once' },
      wrong: text('change line 1, 2 and 3\nrun\nerror... which line was it?'),
      right: text('change line 1, run: works\nchange line 2, run: error\nit was line 2'),
      why: {
        az: 'hər dəyişiklikdən sonra işlət. onda səhv çıxanda axtaracağın yer bir sətirdir, bütün proqram yox.',
        en: 'run the code after every change. then, when an error appears, you only have one line to search and not the whole program.',
      },
    },
    {
      title: { az: 'kodu baxıb keçmək', en: 'only looking at code' },
      wrong: text('read the code\nread the answer: 6\n“sure, i knew that”'),
      right: text('read the code\nwrite your guess: 5\nrun it: 6\nfind out why'),
      why: {
        az: 'birincidə səhv başa düşdüyün yer gizli qalır. ikincidə təxminlə cavab uyğun gəlmədi və öyrənmək məhz oradan başladı.',
        en: 'in the first one your misunderstanding stays hidden. in the second one the guess and the answer did not match, and that is where the learning started.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'active recall: bağla, öz sözünlə de, sonra yoxla', en: 'active recall: close it, say it in your own words, then check' },
      { az: 'spaced repetition: eyni vaxtı bir neçə günə böl', en: 'spaced repetition: spread the same time over several days' },
      { az: 'kod: oxu, təxmin et, işlət, bir yeri dəyiş', en: 'code: read, guess, run, change one thing' },
      { az: 'yaxşı sual: nə istəyirdim, nə alındı, minimal example', en: 'a good question: what i wanted, what i got, a minimal example' },
      { az: 'yuxarı mərtəbələr aşağıdakıların üstündə durur', en: 'the upper floors stand on the lower ones' },
    ],
  },
  game: {
    kind: 'bug',
    task: {
      az: 'neçə stəkanın boş qaldığı çıxmalıdır, yəni 1. ekrana isə `free` sözü çıxır. hansı sətir günahkardır?',
      en: 'this should print how many glasses are free, so 1. but it prints the word `free`. which line is to blame?',
    },
    example: { language: 'csharp', code: 'int glasses = 4;\nint guests = 3;\nint free = glasses - guests;\nConsole.WriteLine("free");', prints: 'free' },
    bugLine: 4,
    explanation: {
      az: 'dırnaqların içindəki sözün özü ekrana çıxır. dırnaqsız `free` isə içindəki ədədi verir.',
      en: 'what stands between the quotes is printed as a word. without the quotes, `free` gives the number inside.',
    },
    fixed: run('int glasses = 4;\nint guests = 3;\nint free = glasses - guests;\nConsole.WriteLine(free);'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Kent State University: all study strategies not created equal', url: 'https://www.kent.edu/kent/news/success/all-study-strategies-not-created-equal-according-kent-state-researchers' },
    { title: 'Stack Overflow: how to create a minimal, reproducible example', url: 'https://stackoverflow.com/help/minimal-reproducible-example' },
  ],
}
