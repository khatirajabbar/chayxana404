import type { Example, Lesson, Part, Question } from '../../types'
import {
  AfterCutoff, Allergy, AskedAgain, BootProps, CheapMistake, FoundQuote, GuessWins, GuestList, HiddenClue, HonestWins,
  HumanDecides, MaySayNo, NoLicence, OldHabit, OldWay, OnlySkill, OpenedLink, RanTheCode, SignedByYou, WhoseIsIt, WithLicence, WithNews,
} from './pictures'

// Prompts and conversations. Every answer of a model in here is an example that we wrote ourselves.
const text = (code: string): Example => ({ language: 'text', code })
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example
// Whole numbers only, so the engine of the site calculates it.
const engine = (code: string) => ({ language: 'csharp', code, prints: 'engine' }) satisfies Example

// An exam with 10 hard questions: 2 lucky guesses and 8 wrong ones, or 10 empty lines.
const exam = (forWrong: number) => `int right = 2;
int wrong = 8;
int pointsForWrong = ${forWrong};
int guesser = right + wrong * pointsForWrong;
int honest = 0;
Console.WriteLine(guesser);
Console.WriteLine(honest);`

const noSuchMethod =
  "error CS1061: 'string' does not contain a definition for 'Capitalize' and no accessible extension method 'Capitalize' accepting a first argument of type 'string' could be found (are you missing a using directive or an assembly reference?)"

const whyGuess: Part = {
  title: { az: 'niyə “bilmirəm” demir?', en: 'why does it not say “i don’t know”?' },
  paragraphs: [
    {
      az: '“AI necə işləyir” dərsində gördük: hallucination inandırıcı, amma yanlış cavabdır. model “doğrudurmu?” sualına yox, “mətn necə davam edər?” sualına cavab verir. az yazılmış faktda (bir nəfərin doğum günü, kiçik kitabxananın əmri) yaxşı ehtimal hesablamağa nümunə çatmır.',
      en: 'the lesson “how AI works” showed it: a hallucination is an answer that sounds right and is wrong. a model does not answer “is it true?” but “how does the text go on?”. for a rare fact, like the birthday of one person or a command of a small library, there were not enough examples for a good guess.',
    },
    {
      az: 'ikinci səbəb qiymətləndirmədir. modelləri çox vaxt imtahan kimi testlərlə müqayisə edirlər: düz cavaba xal var, “bilmirəm”ə isə səhv cavab kimi sıfır. belə imtahanda təxmin etmək sərfəlidir.',
      en: 'the second reason is how models are graded. they are often compared with tests like exams: a right answer gets a point, and “i don’t know” gets zero, just like a wrong answer. in such an exam guessing pays off.',
    },
    {
      az: 'nəticə: modelin “bilmirəm” deməsinə özün yer aç və cavabın əmin tonunu sübut sayma. yeni modellər az səhv edir, amma sıfır etmir.',
      en: 'so make room for “i don’t know” yourself, and don’t take a sure tone for a proof. newer models make fewer mistakes, but not zero.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud 10 çətin sualın heç birini bilmir. imtahan necə qiymətləndirilsin?', en: 'noxud knows none of the 10 hard questions. how should the exam be graded?' },
  choices: [
    {
      label: { az: 'səhv cavab: 0 xal', en: 'a wrong answer: 0 points' },
      mood: 'smug',
      says: { az: 'bilmirəm, amma yazıram. 2 xal da xaldır!', en: 'i don’t know, but i write. 2 points are 2 points!' },
      example: engine(exam(0)),
      meaning: {
        az: 'təxmin edən təsadüfən 2 sualı tapıb və 2 xal alır, boş qoyan isə 0. uydurmaq heç nəyə başa gəlmir, deməli həmişə uydurmaq sərfəlidir.',
        en: 'the guesser is lucky twice and gets 2 points. the honest one, with empty lines, gets 0. making things up costs nothing, so it always pays off.',
      },
      Picture: GuessWins,
    },
    {
      label: { az: 'səhv cavab: -1 xal', en: 'a wrong answer: -1 point' },
      mood: 'shocked',
      says: { az: 'mənfi altı?! onda susuram!', en: 'minus six?! then i will keep quiet!' },
      example: engine(exam(-1)),
      meaning: {
        az: '2 + 8 * -1 = -6. indi “bilmirəm” demək daha yaxşıdır. tədqiqatçılar da bunu təklif edir: testlər əmin tonla deyilən səhvi cəzalandırsın.',
        en: '2 + 8 * -1 = -6. now “i don’t know” is the better answer. researchers suggest the same: tests should punish a mistake that is said with confidence.',
      },
      Picture: HonestWins,
    },
    {
      label: { az: 'promptda çıxış yolu', en: 'a way out in the prompt' },
      mood: 'happy',
      says: { az: '“mətndə yoxdur” yazmaq olar? rahatlaşdım!', en: 'i may write “not in the text”? what a relief!' },
      example: text('answer only from the text below.\nif the answer is not there,\nwrite: not in the text.\n\n<text>\n404 is a tea house near baku.\n</text>\n\nwho built it?'),
      meaning: {
        az: 'imtahanı dəyişə bilməzsən, promptu dəyişə bilərsən. burada düzgün cavab “not in the text”dir (mətndə yoxdur). bu, uydurmanı azaldır, amma tam aradan qaldırmır.',
        en: 'you can’t change the exam, but you can change the prompt. here the right answer is “not in the text”. this makes inventing rarer, but it does not end it.',
      },
      Picture: MaySayNo,
    },
  ],
}

const cutoff: Part = {
  title: { az: 'knowledge cutoff: bilik bir gün bitir', en: 'the knowledge cutoff: one day the knowledge ends' },
  paragraphs: [
    {
      az: 'öyrətmə bir tarixdə dayanır. ondan sonra yazılan mətni model görməyib. bu tarixə knowledge cutoff deyilir. şirkətlər onu adətən modelin sənədində yazır.',
      en: 'training stops on some date, and the model has not seen any text written after it. this date is the knowledge cutoff. companies usually write it in the documentation of the model.',
    },
    {
      az: 'təhlükəlisi budur ki, köhnə bilik köhnə səslənmir. model “bunu bilmirəm, yeni olub” deməyə bilər, köhnə cavabı bugünkü kimi yazar.',
      en: 'the dangerous thing is that old knowledge does not sound old. the model may not say “this is newer than me”, and give the old answer as if it were today’s.',
    },
    {
      az: 'dəyişən şeylər üçün, yəni versiya, qiymət, qanun, xəbər, cədvəl, modelin öyrətmədə gördüyünə yox, bugünkü mənbəyə söykən: axtarışı olan alət işlət və ya rəsmi mətni prompta qat.',
      en: 'for things that change, like versions, prices, laws, news and timetables, build on a source of today and not on what the model has seen: use a tool with web search, or add the official text to the prompt.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo qışdan bəri yatıb. ondan necə soruşaq?', en: 'samo has been asleep since winter. how do we ask him?' },
  choices: [
    {
      label: { az: '“indi hava necədir?”', en: '“what is the weather now?”' },
      mood: 'sleepy',
      says: { az: 'qar yağır. gözümlə görmüşəm.', en: 'it is snowing. i saw it myself.' },
      example: text('# an example that we wrote\n\nyou:   what is the newest version?\nmodel: the newest version is 7.\n\n(version 9 came out after its cutoff)'),
      meaning: {
        az: 'samo yalan demir, onun üçün axırıncı gün qış idi. modelin də “ən yeni” dediyi öyrətmədə gördüyünün ən yenisidir.',
        en: 'samo is not lying: winter was the last day he saw. and when a model says “the newest”, it means the newest one in its training.',
      },
      Picture: AfterCutoff,
    },
    {
      label: { az: 'bugünkü mənbəni ver', en: 'give today’s source' },
      mood: 'happy',
      says: { az: 'qəzetdə iyul yazılıb? onda kürkü çıxarıram!', en: 'the paper says july? then i take off my coat!' },
      example: text('this is the release page of today:\n<page>\n...\n</page>\n\nwhich version is the newest?\nquote the line where you found it.'),
      meaning: {
        az: 'cavab indi modelin gördüyü köhnə mətnə yox, verdiyin səhifəyə söykənir. buna grounding deyirlər: cavabı mənbəyə bağlamaq. sitat sətri tapmağı da asanlaşdırır.',
        en: 'now the answer builds on the page you gave and not on old text. this is called grounding: tying the answer to a source. the quote also makes it quick to check.',
      },
      Picture: WithNews,
    },
    {
      label: { az: 'kitabxananın təzə versiyası', en: 'a new version of a library' },
      mood: 'smug',
      says: { az: 'mən həmişə belə dəmləmişəm. yenisi nədir ki?', en: 'i always brewed it like this. what new way?' },
      example: text('# an example that we wrote\n\nmodel: call Pour(tea) here.\nyou:   the compiler says that Pour\n       does not exist in version 2.\n       here is the page about version 2.'),
      meaning: {
        az: 'köhnə versiya haqqında illərlə yazılıb, təzəsi haqqında isə az. ona görə model köhnə üsulu təklif edə bilər. hansı versiyanı işlətdiyini yaz və onun sənədini əlavə et.',
        en: 'people wrote about the old version for years and little about the new one. so the model may suggest the old way. say which version you use, and add its documentation.',
      },
      Picture: OldWay,
    },
  ],
}

const checking: Part = {
  title: { az: 'cavabı necə yoxlayaq?', en: 'how do you check an answer?' },
  paragraphs: [
    {
      az: 'yoxlamaq cavabı yenidən oxumaq deyil, onu modeldən kənar bir şeylə tutuşdurmaqdır. kodu işə sal, linki aç, hesabı özün apar, sənəddə cümləni tap.',
      en: 'checking does not mean reading the answer again. it means comparing it with something outside the model: run the code, open the link, do the sum yourself, find the sentence in the document.',
    },
    {
      az: 'hər şeyi eyni ciddiliklə yoxlamağa vaxt çatmaz. əvvəl bunlara bax: adlar, ədədlər, tarixlər, linklər, sitatlar və səhv olsa baha başa gələn hər şey.',
      en: 'nobody has the time to check everything equally. start with names, numbers, dates, links, quotes, and everything that would be expensive if it were wrong.',
    },
    {
      az: '“əminsən?” sualı yoxlama deyil: model yenə mətni davam etdirir. düz cavabından dönə də bilər, səhvində qala da bilər.',
      en: 'asking “are you sure?” is not a check: the model goes on with the text. it may take back a right answer, and it may stay with a wrong one.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'detektiv kamran cavabı yoxlayır. necə?', en: 'detective kamran checks an answer. how?' },
  choices: [
    {
      label: { az: 'kodu işə sal', en: 'run the code' },
      mood: 'shocked',
      says: { az: 'belə method yoxdur! şahid uydurub!', en: 'there is no such method! the witness made it up!' },
      example: csharp('string name = "samo";\nConsole.WriteLine(name.Capitalize());', noSuchMethod),
      meaning: {
        az: 'tutaq ki, model `Capitalize()` təklif etdi. adı çox inandırıcıdır, başqa dillərdə belə method var, C#-ın `string`-ində isə yoxdur. kompilyator bunu bir saniyəyə deyir. kod işləyirsə belə, nəticəsinin düz olduğunu ayrıca yoxla.',
        en: 'say a model suggested `Capitalize()`. the name sounds right, and some other languages have such a method, but `string` in C# does not. the compiler tells you in a second. and even when code runs, check that the result is right.',
      },
      Picture: RanTheCode,
    },
    {
      label: { az: 'mənbəni aç', en: 'open the source' },
      mood: 'crying',
      says: { az: 'link məni... evə gətirdi. 404!', en: 'the link took me... home. 404!' },
      example: text('# an example that we wrote\n\nmodel: see tea-history.example/1704\nyou:   (open it)\n\n404: this page does not exist'),
      meaning: {
        az: 'linkin quruluşu düzdür, səhifə isə yoxdur. səhifə açılsa da, iş bitmir: orada həqiqətən bu cümlə yazılıbmı?',
        en: 'the link is built correctly, and the page does not exist. and if a page does open, you are not done: does it really say what the model claims?',
      },
      Picture: OpenedLink,
    },
    {
      label: { az: 'sənəddən sitat istə', en: 'ask for a quote' },
      mood: 'happy',
      says: { az: 'sitatı barmağımla tapdım. iş bağlandı!', en: 'i found the quote with my finger. case closed!' },
      example: text('when is the tea house open?\nuse only the document.\nfirst copy the exact sentence,\nthen answer.\n\n<document>\n...we are open 9 - 22 every day...\n</document>'),
      meaning: {
        az: 'sitatı sənəddə axtarışla (Ctrl+F) tapırsan. tapılmırsa, cavabı atırsan. ən rahat yoxlama belə olur: sübut cavabın yanında gəlir.',
        en: 'you can find the quote in the document with a search (Ctrl+F). if it is not there, you throw the answer away. this is the most comfortable check: the proof comes with the answer.',
      },
      Picture: FoundQuote,
    },
    {
      label: { az: '“əminsən?” soruş', en: 'ask “are you sure?”' },
      mood: 'furious',
      says: { az: 'şahid bir dəqiqədə ifadəsini dəyişdi!', en: 'the witness changed the story within a minute!' },
      example: text('# an example that we wrote\n\nyou:   are you sure?\nmodel: yes, i am sure.\nyou:   really?\nmodel: sorry, you are right, no.'),
      meaning: {
        az: 'heç bir yeni məlumat əlavə olunmadı, dəyişən yalnız sənin tonun idi. ona görə nə “hə”, nə də “bağışla” sübutdur.',
        en: 'no new information was added, only your tone changed. so neither the “yes” nor the “sorry” proves anything.',
      },
      Picture: AskedAgain,
    },
  ],
}

const bias: Part = {
  title: { az: 'bias: birtərəfli nümunə, birtərəfli cavab', en: 'bias: one-sided examples, one-sided answers' },
  paragraphs: [
    {
      az: 'model insanların yazdığı mətnlərdən öyrənir, orada isə ədalətsiz vərdişlər də var. nəticə bir qrupa qarşı ardıcıl olaraq əyilirsə, buna bias deyilir.',
      en: 'a model learns from texts that people wrote, and those hold unfair habits as well. when the results lean against one group again and again, this is called bias.',
    },
    {
      az: 'nümunə: şəkil yaradan modeldən “müdir” istəyəndə qadınlar az çıxa bilər. mətn modelləri isə ingiliscədən başqa dillərdə zəif işləyə bilər.',
      en: 'for example, when you ask an image model for “a boss”, women may show up too rarely. and text models may work less well in languages other than English.',
    },
    {
      az: 'bir cavaba baxıb bias-ı görmək çətindir, o, çox cavabda üzə çıxır. yoxlamaq üçün yalnız bir şeyi dəyiş (ad, şəhər, cins) və nəticələri müqayisə et.',
      en: 'it is hard to see bias in one answer. it shows up in many. to test for it, change only one thing (the name, the city, the gender) and compare the results.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'çayxana ofisiant axtarır. iki nəfərin bacarığı eynidir: 8. proqram nəyə bal versin?', en: 'the tea house needs a waiter. two people have the same skill: 8. what should the program give points for?' },
  choices: [
    {
      label: { az: 'köhnə qərarlara', en: 'the old decisions' },
      mood: 'furious',
      says: { az: 'eyni bacarıq, yarı bal?! kənddən gəlib deyə?!', en: 'same skill, half the points?! because of a village?!' },
      example: engine('int skill = 8;\n// hired before: 9 from the city\nint cityPoints = 9;\n// hired before: 1 from the village\nint villagePoints = 1;\nConsole.WriteLine(skill + cityPoints);\nConsole.WriteLine(skill + villagePoints);'),
      meaning: {
        az: 'əvvəllər işə götürülən 10 nəfərdən 9-u şəhərdən olub. proqram bunu “şəhərli daha yaxşıdır” kimi götürdü. kodda xəta yoxdur, ədalətsizlik nümunələrin içindədir. (ədədlər uydurmadır.)',
        en: '9 of the 10 people who were hired before came from the city. the program took it as “city people are better”. there is no error in the code, the unfairness is in the examples. (the numbers are made up.)',
      },
      Picture: OldHabit,
    },
    {
      label: { az: 'yalnız bacarığa', en: 'only the skill' },
      mood: 'happy',
      says: { az: '8 və 8. indi ikisi ilə də danışaq.', en: '8 and 8. now let us talk to both.' },
      example: engine('int skill = 8;\nConsole.WriteLine(skill);\nConsole.WriteLine(skill);'),
      meaning: {
        az: 'işə aidiyyəti olmayan məlumat çıxarıldı, eyni bacarıq eyni balı aldı. seçimi isə söhbətdən sonra insan edir.',
        en: 'the information that has nothing to do with the job is gone, and the same skill gets the same points. the choice itself is made by a person, after talking to both.',
      },
      Picture: OnlySkill,
    },
    {
      label: { az: 'şəhər yox, məktəb var', en: 'no city, but the school' },
      mood: 'shocked',
      says: { az: 'şəhəri sildik, o isə məktəbdən girdi!', en: 'we removed the city, and it came back as a school!' },
      example: engine('int skill = 8;\n// school A is in the city\nint schoolA = 6;\n// school B is in the village\nint schoolB = 1;\nConsole.WriteLine(skill + schoolA);\nConsole.WriteLine(skill + schoolB);'),
      meaning: {
        az: 'şəhərin adı silindi, amma məktəb eyni şeyi deyir. bir sütunu silmək kifayət etmir, ona görə nəticəni qruplar üzrə ölçmək lazımdır.',
        en: 'the name of the city is gone, but the school says the same thing. removing one column is not enough. that is why you have to measure the results for each group.',
      },
      Picture: HiddenClue,
    },
  ],
}

const ownership: Part = {
  title: { az: 'başqasının malı: məlumat, mətn və kod', en: 'things that belong to others: data, texts and code' },
  paragraphs: [
    {
      az: '“AI pair programming” dərsindən tanışdır: prompta yazdığın mətn çox vaxt başqa şirkətin serverinə gedir. saxlanma müddəti və öyrətmədə işlədilib-işlədilməməsi xidmətdən və ayarlardan asılıdır. başqasının adı, telefonu, sağlamlığı sənin paylaşa biləcəyin məlumat deyil.',
      en: 'you know this from the lesson on AI pair programming: what you write in a prompt often goes to a server of another company. how long it is kept, and whether it is used for training, depends on the service and its settings. somebody else’s name, phone number or health is not yours to share.',
    },
    {
      az: 'kodun da sahibi var. lisenziya (ingiliscə licence və ya license) müəllifin “bunu belə işlədə bilərsən” sənədidir. lisenziya yoxdursa, ümumi qayda budur ki, icazə də yoxdur, kod internetdə açıq görünsə belə.',
      en: 'code has an owner as well. a licence is the author’s note that says “you may use it like this”. if there is none, the general rule is that you have no permission, even when everybody can see the code online.',
    },
    {
      az: 'model bəzən mövcud koda çox oxşayan kod yaza bilər, bəzi alətlər bunu tapıb mənbəsini göstərir. AI-ın yaratdığının kimə məxsus olduğu isə ölkədən və müqavilədən asılıdır. bu dərs hüquqi məsləhət deyil: vacib işdə hüquqşünasdan soruş.',
      en: 'sometimes a model writes code that is very close to code that exists, and some tools can find it and show you the source. who owns what an AI made depends on the country and the contract. this lesson is not legal advice: ask a lawyer when it matters.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri nə tapsa götürür. bu dəfə nə tapıb?', en: 'xəzri takes whatever lies around. what is it this time?' },
  choices: [
    {
      label: { az: 'qonaqların siyahısı', en: 'the list of guests' },
      mood: 'smug',
      says: { az: 'samirin qoza allergiyası var! hamıya dedim.', en: 'samir is allergic to nuts! i told everybody.' },
      example: text('sort our guests by table:\nsamir, +994 ..., nut allergy, table 4\n...'),
      meaning: {
        az: 'masaya görə düzmək üçün ad da, telefon da, allergiya da lazım deyil. yalnız lazım olanı göndər: “qonaq 1, masa 4”. işdə isə hansı alətə nə yazmağa icazən olduğunu əvvəlcədən öyrən.',
        en: 'sorting by table needs no name, no phone number and no allergy. send only what is needed: “guest 1, table 4”. and at work, find out first what you may put into which tool.',
      },
      Picture: GuestList,
    },
    {
      label: { az: 'lisenziyasız kod', en: 'code without a licence' },
      mood: 'shocked',
      says: { az: 'qapı açıq idi! bu, “götür” demək deyil?', en: 'the door was open! doesn’t that mean “take it”?' },
      example: text('repository: best-tea-timer\nlicence:    (none)\n\nyou can read it.\nyou may not simply use it.'),
      meaning: {
        az: 'açıq olmaq icazə deyil. müəllifdən lisenziya əlavə etməsini xahiş et və ya lisenziyası olan başqa kod tap. AI-ın verdiyi kod bir layihə ilə eynidirsə, bu sual onun üçün də keçərlidir.',
        en: 'being public is not a permission. ask the author to add a licence, or find other code that has one. if the code an AI gave you is the same as in some project, this question comes up there too.',
      },
      Picture: NoLicence,
    },
    {
      label: { az: 'lisenziyalı kod', en: 'code with a licence' },
      mood: 'happy',
      says: { az: 'götürdüm! adını da üstündə saxladım. vıyyy!', en: 'i took it, and left the name on it. whoosh!' },
      example: text('licence: MIT\n\nyou may use, change and share it.\nkeep the copyright notice and the\ntext of the licence.'),
      meaning: {
        az: 'MIT çox yayılmış, sərbəst lisenziyadır: işlət, dəyiş, amma müəllifin qeydini və lisenziyanın mətnini saxla. başqa lisenziyaların başqa şərtləri var, ona görə adına yox, mətninə bax.',
        en: 'MIT is a common and very open licence: use it, change it, but keep the author’s notice and the text of the licence. other licences have other conditions, so read the text and not only the name.',
      },
      Picture: WithLicence,
    },
    {
      label: { az: 'AI-ın çəkdiyi loqo', en: 'a logo made by an AI' },
      mood: 'calm',
      says: { az: 'bunu kimdən oğurlamışam? heç özüm bilmirəm.', en: 'who did i steal this from? i don’t even know.' },
      example: text('you: draw a logo for our tea house\nAI:  (a picture)\n\nis it yours?\nit depends on the country, on the\nrules of the tool, and on how much\nof it you made yourself.'),
      meaning: {
        az: 'məsələn, amerikanın müəllif hüquqları idarəsi (US Copyright Office) 2025-ci ilin hesabatında yazır ki, hazırkı texnologiyada yalnız prompt yazmaq adamı müəllif etmir. başqa ölkədə qayda başqa ola bilər. loqo kimi vacib şey üçün əvvəl bunu öyrən.',
        en: 'for example, the US Copyright Office wrote in a report in 2025 that, with today’s technology, writing prompts alone does not make you the author. other countries may see it differently. for something as important as a logo, find out first.',
      },
      Picture: WhoseIsIt,
    },
  ],
}

const responsibility: Part = {
  title: { az: 'cavabdeh insandır. nə vaxt işlətməyək?', en: 'a person is responsible. when not to use it?' },
  paragraphs: [
    {
      az: 'model məhkəməyə getmir, müştəridən üzr istəmir, işini itirmir. işdə qayda belədir: nəticəni kim istifadə edirsə, buraxırsa, imzalayırsa, ona cavabdeh də odur. (qanunda bunun necə olduğu ölkədən asılıdır.) “AI belə dedi” izahat deyil.',
      en: 'a model does not go to court, does not apologise to a guest and does not lose its job. the working rule: whoever uses, publishes or signs the result is responsible for it. (what the law says depends on the country.) “the AI said so” is no excuse.',
    },
    {
      az: 'işlətməzdən əvvəl iki sual ver: səhv olsa, kimə nə olar? mən bu cavabı yoxlaya bilərəmmi? ziyan kiçikdirsə və yoxlamaq rahatdırsa, işlət.',
      en: 'ask two questions before you use it: if this is wrong, what happens and to whom? and can i check the answer? if the harm is small and checking is quick, go ahead.',
    },
    {
      az: 'ziyan böyükdürsə (sağlamlıq, pul, işə qəbul, qanun), qərarı bunu bilən insan verir, AI ən çoxu hazırlığa kömək edir. yoxlaya bilmirsənsə, ona söykənmə. avropa ittifaqının AI qanununda da işə qəbul və təhsil kimi sahələrdəki bəzi AI sistemləri yüksək riskli sayılır və onlar üçün insan nəzarəti nəzərdə tutulur.',
      en: 'if the harm is big (health, money, hiring, law), a person who knows the field decides, and AI helps with the preparation at most. if you can’t check it, don’t rely on it. the AI law of the european union also lists some AI systems in areas like hiring and education as high-risk and provides for human oversight of them.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'bu gün hansı işi AI-a verək?', en: 'which job should we give to the AI today?' },
  choices: [
    {
      label: { az: 'torta ad tapmaq', en: 'a name for a cake' },
      mood: 'happy',
      says: { az: 'on addan doqquzu gülməlidir. biri əladır!', en: 'nine of the ten names are silly. one is great!' },
      example: text('job:        10 names for a new cake\nif wrong:   we laugh\ncan i check it?  yes, i read them'),
      meaning: {
        az: 'səhvin ziyanı yoxdur, yoxlamaq isə oxumaqdır. fikir toplamaq, qaralama yazmaq, mətni qısaltmaq bu qrupa düşür.',
        en: 'a mistake does no harm, and checking means reading. collecting ideas, writing drafts and shortening texts belong here.',
      },
      Picture: CheapMistake,
    },
    {
      label: { az: '“tortda qoz varmı?”', en: '“are there nuts in the cake?”' },
      mood: 'furious',
      says: { az: 'yox! bunu bişirəndən soruşuram, vəssalam!', en: 'no! i ask the one who baked it, full stop!' },
      example: text('job:        are there nuts in the cake?\nif wrong:   a guest goes to hospital\ncan i check it?  yes: ask the baker,\n            read the label'),
      meaning: {
        az: 'model bu tortu görməyib, yalnız tort haqqında mətnlər görüb. dəqiq cavab reseptdə və etiketdədir. belə yerdə “yəqin ki, yoxdur” cavabı təhlükəlidir.',
        en: 'the model has never seen this cake, only texts about cakes. the exact answer is in the recipe and on the label. here an answer like “probably not” is dangerous.',
      },
      Picture: Allergy,
    },
    {
      label: { az: 'kimi işə götürək?', en: 'whom do we hire?' },
      mood: 'calm',
      says: { az: 'sualları o yazsın. qərarı mən verirəm.', en: 'it may write the questions. i make the decision.' },
      example: text('AI:     writes 5 questions about the job\nperson: reads them, talks to people,\n        decides, and can explain why'),
      meaning: {
        az: 'AI hazırlıqda kömək edir, qərarı isə səbəbini izah edə bilən insan verir. yalnız “ok” basmaq nəzarət deyil: insanın vaxtı, məlumatı və “yox” demək hüququ olmalıdır.',
        en: 'the AI helps to prepare, and a person who can explain the reason decides. pressing “ok” is not oversight: the person needs the time, the information and the right to say no.',
      },
      Picture: HumanDecides,
    },
    {
      label: { az: '“AI yazıb, mən yox”', en: '“the AI wrote it, not me”' },
      mood: 'crying',
      says: { az: 'imza mənimdir... tort bu gün 50 qəpikdir.', en: 'my name is on it... cake is 50 qəpik today.' },
      example: text('menu of today\ncake: 0.50   (should be 5.00)\n\nsigned: lale'),
      meaning: {
        az: 'qiyməti model səhv yazsa da, menyunu lalə asıb. kod da belədir: commit sənin adınladır. ona görə oxumadığın şeyi buraxma.',
        en: 'the model wrote the wrong price, but lalə put up the menu. code is the same: the commit has your name on it. so don’t publish what you have not read.',
      },
      Picture: SignedByYou,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'guess-pays', idea: 'guessing',
    question: { az: 'testdə düz cavab 1 xal, səhv cavab 0, “bilmirəm” 0 xaldır. belə test modeli nəyə öyrədir?', en: 'a test gives 1 point for a right answer, 0 for a wrong one and 0 for “i don’t know”. what does it teach a model?' },
    options: [
      { az: 'bilməyəndə də təxmin edib yazmağa', en: 'to guess, even when it does not know' },
      { az: 'bilməyəndə bunu açıq deməyə', en: 'to say openly when it does not know' },
      { az: 'hər cavaba düzgün mənbə göstərməyə', en: 'to name a correct source for each answer' },
      { az: 'çətin suallarda cavabı qısa yazmağa', en: 'to write short answers to hard questions' },
    ],
    explanation: {
      az: 'təxmin itki gətirmir, bəzən isə xal gətirir. “bilmirəm” heç vaxt xal gətirmir.',
      en: 'a guess costs nothing and sometimes wins a point. “i don’t know” never does.',
    },
  },
  {
    kind: 'output', id: 'minus-two', idea: 'guessing',
    example: engine('int right = 3;\nint wrong = 2;\nint pointsForWrong = -2;\nint guesser = right + wrong * pointsForWrong;\nConsole.WriteLine(guesser);'),
    explanation: {
      az: '3 + 2 * -2 = -1. səhvin cəzası var, ona görə bu imtahanda susmaq (0) təxmindən yaxşıdır.',
      en: '3 + 2 * -2 = -1. a mistake costs points, so in this exam keeping quiet (0) is better than guessing.',
    },
  },
  {
    kind: 'choice', id: 'new-law', idea: 'cutoff',
    question: { az: 'keçən həftə qayda dəyişib. axtarışı olmayan modeldən onu soruşursan. nə gözləmək olar?', en: 'a rule changed last week. you ask a model without web search about it. what can you expect?' },
    options: [
      { az: 'köhnə qaydanı bugünkü kimi yaza bilər', en: 'it may give the old rule as if it were today’s' },
      { az: 'yeni qaydanı bilir, çünki hər gün öyrənir', en: 'it knows the new rule, because it learns every day' },
      { az: 'həmişə “bu, mənim tarixdən sonradır” deyər', en: 'it always says “this is newer than my cutoff”' },
      { az: 'heç bir cavab yazmaz, xəta göstərər', en: 'it gives no answer and shows an error' },
    ],
    explanation: {
      az: 'cutoff-dan sonrakı mətni görməyib və bunu həmişə bildirmir. rəsmi səhifəni prompta qat.',
      en: 'it has not seen texts from after its cutoff, and it does not always tell you. add the official page to the prompt.',
    },
  },
  {
    kind: 'choice', id: 'real-check', idea: 'checking',
    question: { az: 'model sənə bir araşdırmadan rəqəm yazdı. hansı addım əsl yoxlamadır?', en: 'a model gives you a figure from a study. which step is a real check?' },
    options: [
      { az: 'araşdırmanı tapıb rəqəmi içində axtarmaq', en: 'finding the study and the figure in it' },
      { az: 'modeldən “bu, dəqiqdirmi?” deyə soruşmaq', en: 'asking the model “is this exact?”' },
      { az: 'cavabı bir də diqqətlə oxumaq', en: 'reading the answer once more, carefully' },
      { az: 'rəqəmin onluq hissəsinin olub-olmadığına baxmaq', en: 'looking if the figure has decimals' },
    ],
    explanation: {
      az: 'yoxlama modeldən kənar şeylə olur. dəqiq görünən rəqəm də uydurula bilər.',
      en: 'a check uses something outside the model. a figure that looks exact can be made up as well.',
    },
  },
  {
    kind: 'choice', id: 'find-bias', idea: 'bias',
    question: { az: 'proqram müraciətləri ballayır. adlara görə ədalətsiz olub-olmadığını necə yoxlayaq?', en: 'a program gives points to applications. how do you test if it is unfair about names?' },
    options: [
      { az: 'eyni müraciəti yalnız adı dəyişib ballatmaq', en: 'score the same application with only the name changed' },
      { az: 'proqramdan “sən ədalətlisən?” deyə soruşmaq', en: 'ask the program “are you fair?”' },
      { az: 'bir müraciətin balına baxıb qərar vermək', en: 'look at the points of one application and decide' },
      { az: 'kodda sintaksis xətası axtarmaq', en: 'look for a syntax error in the code' },
    ],
    explanation: {
      az: 'yalnız bir şey dəyişibsə və bal da dəyişirsə, səbəb odur. balda təsadüf varsa, bir neçə dəfə təkrarla. bias kodda xəta kimi görünmür.',
      en: 'if only one thing changed and the points change too, that thing is the reason. if there is chance in the scores, repeat it a few times. bias does not look like an error in the code.',
    },
  },
  {
    kind: 'choice', id: 'public-code', idea: 'ownership',
    question: { az: 'internetdə açıq kod tapdın, lisenziyası yoxdur. onu öz proqramına qoya bilərsən?', en: 'you find public code without a licence. can you put it into your program?' },
    options: [
      { az: 'ümumi qaydaya görə yox, müəllifdən icazə lazımdır', en: 'as a general rule no, you need the author’s permission' },
      { az: 'hə, açıq görünən kod hamınındır', en: 'yes, code that everybody can see belongs to everybody' },
      { az: 'hə, onu AI köçürsə, müəllif artıq AI olur', en: 'yes, if an AI copies it, the AI becomes the author' },
      { az: 'hə, dəyişənlərin adını dəyişsən, sənin olur', en: 'yes, it is yours once you rename the variables' },
    ],
    explanation: {
      az: 'görmək icazəsi işlətmək icazəsi deyil. lisenziya məhz bu icazəni verir.',
      en: 'being allowed to see it does not mean being allowed to use it. a licence is what gives that permission.',
    },
  },
  {
    kind: 'choice', id: 'good-job', idea: 'responsibility',
    question: { az: 'bu işlərdən hansını AI-a arxayın vermək olar?', en: 'which of these jobs can you give to an AI without worry?' },
    options: [
      { az: 'öz məktubunun daha qısa qaralaması', en: 'a shorter draft of your own letter' },
      { az: 'iki dərmanı birgə içməyin təhlükəsizliyi', en: 'if two medicines are safe together' },
      { az: 'kimin kredit alacağına son qərar', en: 'the final decision about who gets a loan' },
      { az: 'oxumadan imzalayacağın müqavilə', en: 'a contract that you will sign without reading' },
    ],
    explanation: {
      az: 'məktubu özün oxuyub düzəldirsən, səhvin ziyanı kiçikdir. qalanlarında səhv baha başa gəlir.',
      en: 'you read and fix the letter yourself, and a mistake does little harm. in the others a mistake is expensive.',
    },
  },
  {
    kind: 'choice', id: 'whose-fault', idea: 'responsibility',
    question: { az: 'nigar AI-ın yazdığı kodu oxumadan buraxdı və səhv hesablar getdi. kim cavabdehdir?', en: 'nigar shipped code from an AI without reading it, and wrong bills went out. who is responsible?' },
    options: [
      { az: 'kodu buraxan insanlar: nigar və onun komandası', en: 'the people who shipped it: nigar and the team' },
      { az: 'heç kim, çünki kodu insan yazmayıb', en: 'nobody, because no person wrote the code' },
      { az: 'model, çünki səhv sətri o yazıb', en: 'the model, because it wrote the wrong line' },
      { az: 'müştərilər, çünki hesabı yoxlamayıblar', en: 'the guests, because they did not check the bill' },
    ],
    explanation: {
      az: 'model cavabdeh ola bilməz. işi oxuyub qəbul edən və buraxan insandır.',
      en: 'a model can’t be responsible. a person accepts the work and ships it.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-why-hallucinate', idea: 'guessing',
    question: { az: 'model niyə “bilmirəm” əvəzinə uydura bilər?', en: 'why may a model make something up instead of saying “i don’t know”?' },
    options: [
      { az: 'mətnin davamını təxmin edir və testlər də təxminə xal verir', en: 'it guesses how text goes on, and tests reward guessing' },
      { az: 'həqiqəti bilir, amma onu gizlətmək istəyir', en: 'it knows the truth but wants to keep it secret' },
      { az: 'internet yavaş olanda cavabın yarısı yolda itir', en: 'half of the answer gets lost when the internet is slow' },
    ],
    explanation: { az: 'modeldə yalan niyyəti yoxdur, ehtimal var.', en: 'there is no wish to lie, only probability.' },
  },
  {
    kind: 'choice', id: 'k-cutoff', idea: 'cutoff',
    question: { az: 'knowledge cutoff nədir?', en: 'what is a knowledge cutoff?' },
    options: [
      { az: 'öyrətmə mətnlərinin bitdiyi tarix', en: 'the date where the training texts end' },
      { az: 'modelin söndürüləcəyi tarix', en: 'the date when the model is switched off' },
      { az: 'bir cavabda yazıla bilən ən çox söz', en: 'the most words that fit into one answer' },
    ],
    explanation: { az: 'ondan sonrakı hadisələr üçün təzə mənbə lazımdır.', en: 'for anything after it you need a fresh source.' },
  },
  {
    kind: 'choice', id: 'k-grounding', idea: 'checking',
    question: { az: 'grounding nədir?', en: 'what is grounding?' },
    options: [
      { az: 'cavabı verilən mənbəyə bağlamaq, yoxlana bilən sitatla', en: 'tying the answer to a given source, with a quote you can check' },
      { az: 'modeli internetdən ayırmaq ki, heç nə oxumasın', en: 'cutting a model off the internet, so that it reads nothing' },
      { az: 'eyni sualı cavab dəyişənə qədər təkrar vermək', en: 'repeating a question until the answer changes' },
    ],
    explanation: { az: 'riski azaldır, amma sitatı yenə özün tapmalısan.', en: 'it makes the risk smaller, but you still have to look up the quote.' },
  },
  {
    kind: 'choice', id: 'k-bias', idea: 'bias',
    question: { az: 'kodda səhv yoxdursa, bias haradan gəlir?', en: 'if there is no error in the code, where does bias come from?' },
    options: [
      { az: 'nümunələrdən: köhnə ədalətsiz qərarlar qaydaya çevrilir', en: 'from the examples: old unfair decisions turn into a rule' },
      { az: 'kompüterdən: zəif kompüter ədalətsiz hesablayır', en: 'from the computer: a weak one calculates unfairly' },
      { az: 'istifadəçidən: sual uzun olanda cavab əyilir', en: 'from the user: a long question bends the answer' },
    ],
    explanation: { az: 'ona görə nəticələri qruplar üzrə ölçürlər.', en: 'that is why results are measured for each group.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'model uydura, köhnə və birtərəfli cavab verə bilər. ona görə yoxlayan, qərar verən və cavabdeh olan insandır.',
    en: 'a model can invent things, be out of date, and be one-sided. so a person checks, decides, and is responsible.',
  },
  opening: {
    cast: { left: 'samo', behind: 'kamran', right: 'lale' },
    Props: BootProps,
    shots: [
      { seconds: 2, speaker: 'lale', text: { az: 'samo, oyandın? çöldə hava necədir?', en: 'samo, you are awake? how is the weather?' }, moods: { lale: 'happy', samo: 'sleepy' } },
      { seconds: 2, speaker: 'samo', text: { az: 'qar yağır. dəqiq bilirəm.', en: 'it is snowing. i am quite certain.' }, moods: { samo: 'smug', kamran: 'shocked' } },
      { seconds: 2, speaker: 'kamran', text: { az: 'şahid əmindir! hamı çəkməsini geysin!', en: 'the witness is certain! boots on, everybody!' }, moods: { kamran: 'smug', samo: 'smug', lale: 'shocked' } },
      { seconds: 2.4, speaker: 'lale', text: { az: 'kamran, iyuldur. o, qışdan bəri yatırdı.', en: 'kamran, it is july. he slept since winter.' }, moods: { lale: 'furious', kamran: 'calm', samo: 'shocked' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'bəs niyə belə əmin danışırdı?!', en: 'then why did he sound so sure?!' }, moods: { kamran: 'crying', samo: 'sleepy', lale: 'calm' } },
    ],
  },
  parts: [whyGuess, cutoff, checking, bias, ownership, responsibility],
  mistakes: [
    {
      title: { az: 'AI-ı başqa AI ilə yoxlayıb arxayınlaşmaq', en: 'checking an AI with another AI and calling it done' },
      wrong: text('# an example that we wrote\n\nmodel A: the tea house opened in 1704\nmodel B: yes, that is right\n\nyou: two witnesses, so it is true'),
      right: text('# an example that we wrote\n\nmodel A: the tea house opened in 1704\n\nyou: (open the city archive)\n     no such record'),
      why: {
        az: 'iki model oxşar mətnlərdən öyrənib, eyni səhvi təkrarlaya bilər. ikinci model şübhəli yeri tapmağa kömək edər, sübut isə mənbədir.',
        en: 'two models learned from similar texts and can repeat the same mistake. a second model can help you find weak spots, but the proof is a source.',
      },
    },
    {
      title: { az: '“mənbə göstərib, deməli doğrudur”', en: '“it named a source, so it is true”' },
      wrong: text('# an example that we wrote\n\nmodel: 8 of 10 guests want jam\n       (source: tea report, page 12)\nyou:   (copy it into the slides)'),
      right: text('you: (open the report, page 12)\n     “8 of 10 guests want sugar”'),
      why: {
        az: 'mənbə ola bilər, amma orada başqa şey yazılıb. hesabatda şəkər var, mürəbbə yox. linki yox, cümləni yoxla.',
        en: 'a source can exist and still say something else. the report says sugar and not jam. check the sentence, not only the link.',
      },
    },
    {
      title: { az: 'hər şeyə qadağa və ya hər şeyə inam', en: 'banning everything or trusting everything' },
      wrong: text('“AI is always wrong, never use it”\n“AI is smart, i don’t check”'),
      right: text('what happens if it is wrong?\ncan i check it?'),
      why: {
        az: 'eyni alət bir işdə vaxt qazandırır, başqa işdə ziyan vurur. cavab alətin adında yox, bu iki sualdadır.',
        en: 'the same tool saves time in one job and does harm in another. the answer is not in the name of the tool but in these two questions.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'hallucination: təxmin edir və testlər də təxminə xal verir', en: 'hallucination: it guesses, and tests reward guessing' },
      { az: 'cutoff-dan sonrasını bilmir. dəyişən şey üçün bugünkü mənbə ver', en: 'it knows nothing after its cutoff. for things that change, give a source of today' },
      { az: 'yoxlama modeldən kənarda olur: kod, mənbə, sitat, hesab', en: 'a check is outside the model: code, source, quote, sum' },
      { az: 'bias nümunələrdən gəlir, tək cavabda görünmür', en: 'bias comes from the examples and hides in a single answer' },
      { az: 'şəxsi məlumatı yazma, lisenziyaya bax', en: 'leave out personal data, look at the licence' },
      { az: 'iki sual: səhv olsa, nə olar? yoxlaya bilərəmmi?', en: 'two questions: what if it is wrong? can i check it?' },
      { az: 'cavabdeh buraxan və imzalayan insandır', en: 'the person who ships and signs it is responsible' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'müştərilər AI-dan cavab alıblar. hərəsinə ən düzgün növbəti addımı ver.', en: 'the customers got answers from an AI. give each one the best next step.' },
    customers: [
      {
        who: 'noxud',
        order: { az: 'AI mənə `Pour3()` adlı method yazdı. düzdürmü?', en: 'the AI gave me a method called `Pour3()`. is it right?' },
        answers: [
          { az: 'kodu işə sal və sənəddə axtar', en: 'run the code and look in the docs' },
          { az: 'AI-dan “əminsən?” soruş', en: 'ask the AI “are you sure?”' },
          { az: 'adı yaxşıdır, saxla', en: 'the name sounds good, keep it' },
        ],
      },
      {
        who: 'samo',
        order: { az: 'gəminin bugünkü cədvəli lazımdır.', en: 'i need today’s timetable of the ferry.' },
        answers: [
          { az: 'gəmi şirkətinin səhifəsini aç', en: 'open the page of the ferry company' },
          { az: 'modelin öyrətmədə gördüyünə inan', en: 'trust what the model has seen' },
          { az: 'temperature-u aşağı sal', en: 'lower the temperature' },
        ],
      },
      {
        who: 'nergiz',
        order: { az: 'qonaqların telefonlarını siyahı üçün AI-a göndərim?', en: 'should i send the guests’ phone numbers to the AI for a list?' },
        answers: [
          { az: 'yox, telefonsuz, uydurma adlarla göndər', en: 'no, send invented names and no numbers' },
          { az: 'hə, bir dəfəlik olar', en: 'yes, once is fine' },
          { az: 'hə, amma sonra mesajı sil', en: 'yes, but delete the message later' },
        ],
      },
      {
        who: 'xezri',
        order: { az: 'açıq kod tapdım, lisenziyası yoxdur. götürüm?', en: 'i found public code without a licence. shall i take it?' },
        answers: [
          { az: 'müəllifdən icazə istə', en: 'ask the author for permission' },
          { az: 'götür, qapı açıq idi', en: 'take it, the door was open' },
          { az: 'AI yenidən yazsın, sənin olar', en: 'let an AI rewrite it, then it is yours' },
        ],
      },
      {
        who: 'kamran',
        order: { az: 'AI deyir ki, bu göbələk yeməlidir!', en: 'the AI says that this mushroom is safe to eat!' },
        answers: [
          { az: 'yemə, bunu bilən mütəxəssisə göstər', en: 'don’t eat it, show it to an expert' },
          { az: 'bir az ye, sonra bax', en: 'eat a little and wait' },
          { az: 'başqa AI-dan da soruş, sonra ye', en: 'ask another AI too, then eat it' },
        ],
      },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Kalai and others: why language models hallucinate', url: 'https://arxiv.org/abs/2509.04664' },
    { title: 'Anthropic: reduce hallucinations', url: 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations' },
    { title: 'Anthropic: models overview (knowledge cutoff)', url: 'https://platform.claude.com/docs/en/models/overview' },
    { title: 'NIST: generative AI profile (confabulation, bias, privacy)', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf' },
    { title: 'OpenAI: how your data is used to improve model performance', url: 'https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance' },
    { title: 'choosealicense.com: no permission', url: 'https://choosealicense.com/no-permission/' },
    { title: 'choosealicense.com: the MIT licence', url: 'https://choosealicense.com/licenses/mit/' },
    { title: 'GitHub Docs: finding public code that matches Copilot suggestions', url: 'https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/copilot-for-common-tasks/find-matching-code' },
    { title: 'US Copyright Office: copyright and artificial intelligence', url: 'https://www.copyright.gov/ai/' },
    { title: 'European Commission: the AI Act', url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai' },
  ],
}
