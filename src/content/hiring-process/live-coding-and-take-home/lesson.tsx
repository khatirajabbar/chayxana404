import type { Lesson, Part, Question } from '../../types'
import { unitTests } from '../../production-readiness/testRuns'
import { csharp, paper } from '../house'
import {
  AiExpected, AllowedNoted, Aloud, AnswerProps, EdgeCases, FoundBug, FourHours, GreenTests, NobodySaid, NoEnd, NoGlasses, NormalCase, NotAllowed,
  Quiet, SameNumber, StepOne, StepThree, StepTwo, StrangeRepo, Stuck, ThreeSpellings,
} from './pictures'

// The finished answer of the whole lesson. The examples that test it fold it away.
const mostOrdered = (clean: string) => `string MostOrdered(string[] orders)
{
    var counts = new Dictionary<string, int>();
    string best = "none";
    int most = 0;
    foreach (string order in orders)
    {
        string name = ${clean};
        counts.TryGetValue(name, out int count);
        counts[name] = count + 1;
    }
    foreach (string order in orders)
    {
        string name = ${clean};
        if (counts[name] > most)
        {
            best = name;
            most = counts[name];
        }
    }
    return best;
}`
const finished = '\n\n// ---- the finished method ----\n\n' + mostOrdered('order.Trim().ToLower()')
const careless = '\n\n// ---- the method without ToLower ----\n\n' + mostOrdered('order')

// ---- part 1 ----

const clarify: Part = {
  title: { az: 'əvvəl sual, sonra kod', en: 'questions first, code second' },
  paragraphs: [
    {
      az: 'live coding birlikdə kod yazmaqdır: kiçik tapşırıq verirlər, sən həll edirsən, onlar baxır və soruşur. bu dərsdə tapşırığımız belədir: “sifarişlərin siyahısı var. ən çox hansı içki sifariş olunub?” (bu hissədəki söhbətlər uydurmadır.)',
      en: 'live coding means writing code together: you get a small task and solve it while they watch and ask. our task in this lesson: “here is a list of orders. which drink was ordered most?” (the talks in this part are made up.)',
    },
    {
      az: 'sadə görünür, amma tapşırıqda deyilməyən şeylər var. siyahı boşdursa? iki içki eyni saydadırsa? `Tea` və `tea` eyni şeydirmi? iki-üç belə sual ver, cavabı kodun üstündə comment kimi yaz. bu, vaxt itkisi deyil: səhv tapşırığı həll etməkdən qoruyur.',
      en: 'it looks simple, but some things are left unsaid. what if the list is empty? what if two drinks have the same number? are `Tea` and `tea` the same? ask two or three such questions and write the answers as a comment above your code. it isn’t a waste of time: it saves you from solving the wrong task.',
    },
    {
      az: 'sonra tapşırığı öz sözlərinlə təkrar et və kiçik nümunə de: “tea, cake, tea verilsə, cavab tea olmalıdır, düzdür?” razılaşandan sonra başla.',
      en: 'then repeat the task in your own words with a small example: “for tea, cake, tea the answer should be tea, right?” start once you agree.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz tapşırığın boş yerini tapır. hansını?', en: 'nərgiz finds a hole in the task. which one?' },
  choices: [
    {
      label: { az: 'siyahı boşdur', en: 'an empty list' },
      mood: 'sleepy',
      says: { az: 'heç kim gəlməyib. ən sevimli günüm.', en: 'nobody came. my favourite kind of day.' },
      example: paper('you:   no orders: what do i return?\nthey:  the word “none” is fine\n\n// no orders -> "none"'),
      meaning: {
        az: 'bir çox kod boş siyahıda exception atır. razılaşma varsa, nə yazacağını bilirsən, onlar da bunu düşündüyünü görür.',
        en: 'a lot of code throws an exception for an empty list. with an agreement you know what to write, and they see that you thought of it.',
      },
      Picture: NoGlasses,
    },
    {
      label: { az: 'bərabərlik', en: 'a tie' },
      mood: 'smug',
      says: { az: 'çay iki, tort iki. dava başlayır.', en: 'tea two, cake two. here comes the fight.' },
      example: paper('you:   two drinks, the same number?\nthey:  take the one that came first\n\n// a tie -> the first one in the list'),
      meaning: {
        az: 'başqa cavab da ola bilərdi: ikisini də qaytar. onda method-un nəticəsi bir söz yox, siyahı olardı. ona görə bunu yazmazdan əvvəl bilmək yaxşıdır.',
        en: 'the answer could have been “return both”. then the method would return a list and not one word. that is why it is good to know before you write.',
      },
      Picture: SameNumber,
    },
    {
      label: { az: '`Tea` və `tea`', en: '`Tea` and `tea`' },
      mood: 'furious',
      says: { az: 'dörd cür yazıblar. bir çaydır!', en: 'four spellings. it is one tea!' },
      example: paper('you:   are "Tea" and "tea " the same?\nthey:  yes, people type in a hurry\n\n// ignore spaces and capital letters'),
      meaning: {
        az: 'insan yazan mətndə artıq boşluq və böyük hərf adi haldır. `Trim()` kənardakı boşluqları silir, `ToLower()` hərfləri kiçildir.',
        en: 'extra spaces and capital letters are normal in text that people type. `Trim()` removes the spaces at the ends, and `ToLower()` makes the letters small.',
      },
      Picture: ThreeSpellings,
    },
  ],
}

// ---- part 2 ----

const orders = 'string[] orders =\n    { "tea", "cake", "tea" };\n'

const smallSteps: Part = {
  title: { az: 'kiçik, işləyən addımlar', en: 'small steps that work' },
  paragraphs: [
    {
      az: 'hamısını birdən yazma. əvvəl ən sadə hissə: bir içkini say. işə sal, cavaba bax. sonra bütün içkiləri say. sonra ən böyüyünü tap. hər addımın sonunda işləyən kod var, vaxt bitsə belə, göstərməyə sözün olur.',
      en: 'don’t write it all at once. the simplest piece first: count one drink. run it and look at the answer. then count all the drinks. then find the biggest number. after every step you have code that works, so even if the time runs out, you have something to show.',
    },
    {
      az: '`Dictionary` burada yaxşı seçimdir: açar içkinin adı, dəyər onun sayıdır. `TryGetValue` açar yoxdursa, `count`-a 0 qoyur, biz də 1 əlavə edirik. onu “collection-lar və list-lər” dərsində görmüşdük.',
      en: 'a `Dictionary` is a good choice here: the key is the name of the drink, and the value is its number. if there is no such key, `TryGetValue` puts 0 into `count`, and we add 1. we met it in the lesson “collections and lists”.',
    },
    {
      az: 'ən qısa həlli axtarma. sadə və oxunan kod sonra yaxşılaşdırıla bilər: “əvvəlcə sadəsini yazıram, sonra baxarıq” demək normaldır.',
      en: 'don’t hunt for the shortest solution. simple code that people can read can be improved later: it is fine to say “i write the simple one first, then we’ll see”.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud bir addım atır. hansını?', en: 'noxud takes one step. which?' },
  choices: [
    {
      label: { az: 'bir içkini say', en: 'count one drink' },
      mood: 'smug',
      says: { az: 'çay: iki! mən hazıram! hələ yox?', en: 'tea: two! i’m done! not yet?' },
      example: csharp(orders + 'int teas = 0;\nforeach (string name in orders)\n{\n    if (name == "tea")\n    {\n        teas++;\n    }\n}\nConsole.WriteLine(teas);', '2'),
      meaning: {
        az: 'tapşırığın hamısı deyil, amma dövr düz işləyir və cavabı gözlə yoxlamaq olur. indi növbəti addım üçün möhkəm yer var.',
        en: 'it is not the whole task, but the loop works, and you can check the answer by eye. now there is firm ground for the next step.',
      },
      Picture: StepOne,
    },
    {
      label: { az: 'hamısını say', en: 'count them all' },
      mood: 'happy',
      says: { az: 'hər içkiyə bir qutu! mən qutu sevirəm!', en: 'a box for every drink! i love boxes!' },
      example: csharp(orders + 'var counts = new Dictionary<string, int>();\nforeach (string name in orders)\n{\n    counts.TryGetValue(name, out int count);\n    counts[name] = count + 1;\n}\nConsole.WriteLine(counts["tea"]);\nConsole.WriteLine(counts["cake"]);', '2\n1'),
      meaning: {
        az: 'siyahını bir dəfə gəzdik və bütün saylar hazırdır. içkilərin adlarını əvvəlcədən bilmək lazım deyil.',
        en: 'we went through the list once, and all the numbers are ready. we don’t have to know the names of the drinks in advance.',
      },
      Picture: StepTwo,
    },
    {
      label: { az: 'ən böyüyünü tap', en: 'find the biggest' },
      mood: 'loving',
      says: { az: 'çay qalib! alqış! kimə? çaya!', en: 'tea wins! applause! for whom? for tea!' },
      example: csharp('string best = "none";\nint most = 0;\nforeach (string name in orders)\n{\n    if (counts[name] > most)\n    {\n        best = name;\n        most = counts[name];\n    }\n}\nConsole.WriteLine(best);', 'tea', {
        before: orders + 'var counts = new Dictionary<string, int>();\ncounts["tea"] = 2;\ncounts["cake"] = 1;\n\n',
      }),
      meaning: {
        az: 'siyahını yenə əvvəldən gəzirik və hər içkinin sayına baxırıq. yalnız daha böyük say `best`-i dəyişir, ona görə bərabərlikdə birinci gələn qalır. `best` əvvəldən `"none"`-dur, ona görə boş siyahının cavabı da hazırdır.',
        en: 'we go through the list from the start again and look at the number of each drink. only a bigger number changes `best`, so in a tie the one that came first stays. `best` starts as `"none"`, so the answer for an empty list is ready too.',
      },
      Picture: StepThree,
    },
  ],
}

// ---- part 3 ----

const testIt: Part = {
  title: { az: '“işləyir” demə, göstər', en: 'don’t say it works, show it' },
  paragraphs: [
    {
      az: 'üç addımı `MostOrdered` adlı bir method-a yığdıq (tam kodu nümunələrin altında aça bilərsən). indi əvvəldə verdiyin suallar test olur: adi hal, boş siyahı, bərabərlik, böyük hərf. razılaşdığın hər cavab bir yoxlamadır. boş siyahı və bərabərlik kimi hallara edge case (kənar hal) deyilir. `ToLower` unudulsa, proqram xəta vermir, səhv cavab deyir: bunu yalnız yoxlama göstərir.',
      en: 'we put the three steps into one method called `MostOrdered` (you can open the full code in the examples). now the questions from the start become tests: the normal case, an empty list, a tie, capital letters. every answer you agreed on is a check. cases like an empty list or a tie are called edge cases. if you forget `ToLower`, the program shows no error, it gives a wrong answer: only a check shows you that.',
    },
    {
      az: 'canlı tapşırıqda bir neçə `Console.WriteLine` bəs edə bilər. ev tapşırığında isə əsl testlər yaz, məsələn xUnit ilə. testlə səhvi özün tapsan, sakitcə de və düzəlt: bu, minus deyil, iş belə görülür.',
      en: 'in a live task a few `Console.WriteLine` lines may be enough. in a take-home write real tests, with xUnit for example. if a test shows you a bug, say so calmly and fix it: this is no minus, it is how the work is done.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran method-u sorğulayır. nə ilə?', en: 'kamran questions the method. with what?' },
  choices: [
    {
      label: { az: 'adi hal', en: 'the normal case' },
      mood: 'calm',
      says: { az: 'ifadə düzdür. hələlik.', en: 'the story holds. for now.' },
      example: csharp('string[] evening =\n    { "tea", "cake", "tea" };\nConsole.WriteLine(MostOrdered(evening));', 'tea', { after: finished }),
      meaning: {
        az: 'razılaşdığımız nümunə: iki çay, bir tort. bu yoxlama lazımdır, amma tək başına az şey deyir.',
        en: 'the example we agreed on: two teas, one cake. this check is needed, but it says little on its own.',
      },
      Picture: NormalCase,
    },
    {
      label: { az: 'kənar hallar', en: 'the edge cases' },
      mood: 'smug',
      says: { az: 'boş otaq, əkizlər, qışqıran çay. tanışdır.', en: 'an empty room, twins, a shouting tea. seen it.' },
      example: csharp('string[] nobody = { };\nstring[] tie = { "cake", "tea" };\nstring[] hurry =\n    { "cake", "Tea", " TEA " };\nConsole.WriteLine(MostOrdered(nobody));\nConsole.WriteLine(MostOrdered(tie));\nConsole.WriteLine(MostOrdered(hurry));', 'none\ncake\ntea', { after: finished }),
      meaning: {
        az: 'qaydanın kənarındakı üç hal. üçü də əvvəldə razılaşdığımız cavabı verdi: `none`, birinci gələn, bir `tea`.',
        en: 'three cases at the edge of the rule. all three gave the answer we agreed on: `none`, the one that came first, and one `tea`.',
      },
      Picture: EdgeCases,
    },
    {
      label: { az: '`ToLower` olmasa', en: 'without `ToLower`' },
      mood: 'shocked',
      says: { az: 'tort qalib gəlib? saxtakarlıq!', en: 'cake won? this vote was rigged!' },
      example: csharp('string[] evening =\n    { "Tea", "tea", "TEA", "cake", "cake" };\nConsole.WriteLine(MostOrdered(evening));', 'cake', { after: careless }),
      meaning: {
        az: 'üç çay üç ayrı ad kimi sayılıb: 1, 1, 1. tort isə 2. proqram xəta vermədi, amma səhv cavab dedi. belə səhvi yalnız cavabını əvvəlcədən bildiyin yoxlama göstərir.',
        en: 'three teas were counted as three different names: 1, 1, 1. cake has 2. the program showed no error, but it gave a wrong answer. a check whose answer you know beforehand is what catches this.',
      },
      Picture: FoundBug,
    },
    {
      label: { az: 'xUnit testləri', en: 'xUnit tests' },
      mood: 'happy',
      says: { az: 'üç şahid, bir ifadə. iş bağlandı!', en: 'three witnesses, one story. case closed!' },
      example: unitTests('public class MostOrderedTests\n{\n    [Theory]\n    [InlineData("tea,cake,tea", "tea")]\n    [InlineData("cake,Tea,TEA", "tea")]\n    [InlineData("", "none")]\n    public void Finds_it(string text, string drink)\n    {\n        string[] orders = text.Split(\',\',\n            StringSplitOptions.RemoveEmptyEntries);\n        Assert.Equal(drink, Bar.MostOrdered(orders));\n    }\n}', 'Total: 3, Failed: 0', {
        rest: '\n\npublic static class Bar\n{\n' + ('public static ' + mostOrdered('order.Trim().ToLower()')).split('\n').map((line) => '    ' + line).join('\n') + '\n}',
      }),
      meaning: {
        az: '`[Theory]` eyni testi hər `[InlineData]` sətri üçün bir dəfə işlədir: birinci mətn sifarişlər, o biri gözlənən cavabdır. `Split` mətni vergüldən bölür, `RemoveEmptyEntries` boş parçaları atır. ev tapşırığında belə testlər səndən sonra da işləyir.',
        en: '`[Theory]` runs the same test once for every `[InlineData]` line: the first text is the orders, the other one is the expected answer. `Split` cuts the text at the commas, and `RemoveEmptyEntries` throws away empty pieces. in a take-home such tests keep working after you are gone.',
      },
      Picture: GreenTests,
    },
  ],
}

// ---- part 4 ----

const aloud: Part = {
  title: { az: 'ucadan düşün, ilişəndə də', en: 'think aloud, also when you are stuck' },
  paragraphs: [
    {
      az: 'onlar ekranı görür, fikrini yox. nə etdiyini qısa cümlələrlə de: “əvvəl sayıram, sonra müqayisə edəcəyəm”. düşünmək üçün susmaq da olar, amma bildir: “bir dəqiqə düşünmək istəyirəm”. (bu hissədəki nümunələr uydurmadır.)',
      en: 'they can see your screen but not your thoughts. say what you are doing in short sentences: “first i count, then i compare”. you may also be quiet to think, but tell them: “i need a minute to think”. (the samples in this part are made up.)',
    },
    {
      az: 'ilişmək adi haldır, həyəcan da. üç şey de: nə gözləyirdim, nə aldım, indi nəyi yoxlayıram. sonra kiçilt: iki elementli siyahı götür, arada `Console.WriteLine` qoy. ipucu verirlərsə, qəbul et, işdə də kömək belə olur.',
      en: 'getting stuck is normal, and so is being nervous. say three things: what i expected, what i got, what i check now. then make it smaller: take a list of two, put a `Console.WriteLine` in between. if they give you a hint, take it, that is how people help each other at work too.',
    },
    {
      az: 'syntax-ı unutsan, de: “bu method-un dəqiq adını sənəddə yoxlayardım”. bir çox yerdə sənədə baxmağa icazə verirlər, soruş.',
      en: 'if you forget some syntax, say “i would look up the exact name of this method in the docs”. in many places you may open the docs, so ask.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo qulaq asır. nə eşidir?', en: 'samo listens. what does he hear?' },
  choices: [
    {
      label: { az: 'on dəqiqə sükut', en: 'ten minutes of silence' },
      mood: 'asleep',
      says: { az: 'xrrr. bitdi? başladı?', en: 'zzz. is it over? did it start?' },
      example: paper('10:00  “ok”\n10:10  “hmm”\n10:15  “it does not work”'),
      meaning: {
        az: 'bəlkə də çox yaxşı fikirləri olub, amma heç kim bilmir. ipucu verə bilən adam da nəyə kömək edəcəyini görmür.',
        en: 'maybe there were great ideas, but nobody knows. and whoever could give a hint doesn’t see what to help with.',
      },
      Picture: Quiet,
    },
    {
      label: { az: 'qısa cümlələr', en: 'short sentences' },
      mood: 'happy',
      says: { az: 'radio kimi. xoş dalğadır.', en: 'like the radio. a nice station.' },
      example: paper('“i start with counting one drink.”\n“works. now all drinks, with a\n Dictionary, because i look things up\n by name.”\n“next the biggest number. then i test\n the empty list.”'),
      meaning: {
        az: 'nə, niyə, sonra nə. hər sətri şərh etmək lazım deyil, yalnız qərarları de. evdə bir tapşırığı ucadan danışaraq həll et, ikinci dəfə daha rahat gedir.',
        en: 'what, why, what next. you don’t have to comment on every line, just on the decisions. solve one task at home while talking aloud, the second time goes more smoothly.',
      },
      Picture: Aloud,
    },
    {
      label: { az: 'ilişəndə', en: 'when stuck' },
      mood: 'calm',
      says: { az: 'kran tıxanıb. panika yox, baxırıq.', en: 'the tap is blocked. no panic, we look.' },
      example: paper('“i expected tea, i got cake.\n so the counting must be wrong.\n i print the counts for a short list.\n ... Tea and tea are two keys.\n i add ToLower.”'),
      meaning: {
        az: 'gözlədiyim, aldığım, yoxladığım. bu, əsl debugging-dir və düz cavab qədər çox şey göstərir.',
        en: 'expected, got, checked. this is real debugging, and it shows as much as a right answer.',
      },
      Picture: Stuck,
    },
  ],
}

// ---- part 5 ----

const takeHome: Part = {
  title: { az: 'ev tapşırığı: vaxtın sərhədi var', en: 'the take-home: time has a limit' },
  paragraphs: [
    {
      az: 'take-home evdə görülən tapşırıqdır. əvvəl üç şeyi yaz və soruş: son tarix, təxmini neçə saat, nə mütləqdir. sonra əvvəl əsas hissəni bitir, bəzəyi yox. az, amma işləyən və testli həll yarımçıq saraydan yaxşı görünür. (bu hissədəki nümunələr uydurmadır.)',
      en: 'a take-home is a task you do at home. first write down three things, and ask if they are unclear: the deadline, roughly how many hours, what is a must. then finish the core first and not the decoration. a small solution that works and has tests looks better than half a palace. (the samples in this part are made up.)',
    },
    {
      az: 'README-də bunlar olsun: necə açılır, hansı qərarları verdin, nəyi vaxta görə etmədin, AI-ı harada işlətdin. sonra müsahibədə çox vaxt bu kodu danışırsınız, ona görə hər sətri izah edə bilməlisən. bir neçə günlük pulsuz iş istəyirlərsə, həcmi azaltmağı xahiş etmək və ya imtina etmək olar.',
      en: 'the README should say how to run it, which decisions you made, what you left out because of the time, and where you used an AI. afterwards you often talk about this code in an interview, so you have to be able to explain every line. if they ask for several days of free work, you may ask for a smaller task or say no.',
    },
    {
      az: 'ehtiyat: saxta “müsahibə tapşırığı” ilə virus yayan dələduzlar var. tanımadığın repository-ni öz kompüterində nə işə sal, nə də editorda aç: `npm install` da, qovluğu açmaq da kod işlədə bilər. gözəl sayt və LinkedIn profili sübut deyil, saxta şirkətlərdə də olur. şirkətin əlaqəsini mesajdakı linkdən yox, özün başqa mənbədən tap. kodu brauzerdə oxu. işə salmaq lazımdırsa, bunu yalnız ayrıca virtual maşında et, orada parolların və şəxsi faylların olmasın.',
      en: 'be careful: there are criminals who spread malware through fake “interview tasks”. don’t run an unknown repository on your own computer, and don’t open it in your editor either: `npm install` and even opening the folder can run code. a nice website and a LinkedIn profile prove nothing, fake companies have them too. find the company’s contact yourself in another source, not through the link in the message. read the code in the browser. if you must run it, do it only in a separate virtual machine without your passwords and files.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzriyə ev tapşırığı gəldi. necə olsun?', en: 'xəzri got a take-home. how does it go?' },
  choices: [
    {
      label: { az: 'dörd saat, əsas hissə', en: 'four hours, the core' },
      mood: 'happy',
      says: { az: 'bitirdim və getdim! özüm də təəccüblüyəm.', en: 'i finished and left! i surprised myself.' },
      example: paper('the task: an order API, about 4 hours\n\n## README\nrun it:     dotnet run\ntests:      dotnet test (9 tests)\ndecisions:  SQLite, needs no server\nleft out:   login, it would be next\nAI:         first version of the\n            tests, i fixed 2 of them'),
      meaning: {
        az: '“left out” sətri çatışmazlıq deyil, qərardır: vaxt az idi, əsas hissəni seçdin və bunu dedin.',
        en: 'the line “left out” is not a flaw but a decision: time was short, you chose the core, and you said so.',
      },
      Picture: FourHours,
    },
    {
      label: { az: 'dörd gün, saray', en: 'four days, a palace' },
      mood: 'crying',
      says: { az: 'xəritə var, qaranlıq rejim var... sifariş yoxdur.', en: 'a map, a dark mode... and no orders.' },
      example: paper('done:      login, dark mode, a map,\n           animated tea glasses\nnot done:  saving an order'),
      meaning: {
        az: 'istənilən bir şey idi: sifarişi saxlamaq. əlavələr maraqlı idi, amma vaxtı yedi. hər dəfə “bu, tapşırıqda var?” soruş.',
        en: 'they asked for one thing: saving an order. the extras were fun, but they ate the time. ask yourself each time: “is this in the task?”',
      },
      Picture: NoEnd,
    },
    {
      label: { az: 'naməlum repository', en: 'an unknown repository' },
      mood: 'furious',
      says: { az: 'mən oğruyam, bunu görən kimi tanıdım!', en: 'i’m a thief. i know one when i see one!' },
      example: paper('“hi! great profile! the task is in\nthis project. install it and run it\nin the next 30 minutes, then send a\nscreenshot.”'),
      meaning: {
        az: 'tanış olmayan adam, tələsdirir, dərhal işə salmağı istəyir. dayan: qovluğu açma, şirkətin əlaqəsini mesajdan yox, başqa mənbədən tap və soruş. əsl işəgötürən bir gün gözləyə bilər.',
        en: 'a stranger, a rush, and you should run it at once. stop: don’t open the folder, find the company’s contact in another source and not in the message, and ask there. a real employer can wait for a day.',
      },
      Picture: StrangeRepo,
    },
  ],
}

// ---- part 6 ----

const aiRules: Part = {
  title: { az: 'AI olar? qaydanı soruş', en: 'is AI allowed? ask for the rule' },
  paragraphs: [
    {
      az: 'vahid qayda yoxdur. bəzi şirkətlər müsahibədə AI-a icazə vermir, bəziləri verir, bəziləri isə məhz onunla necə işlədiyini görmək istəyir. mərhələdən mərhələyə də dəyişə bilər: evdə olar, canlı söhbətdə yox. (bu hissədəki nümunələr uydurmadır.)',
      en: 'there is no single rule. some companies don’t allow AI in interviews, some do, and some want to see how you work with it. it can change from stage to stage too: allowed at home, not allowed in the live talk. (the samples in this part are made up.)',
    },
    {
      az: 'yazılı qayda varsa, ona əməl et. yoxdursa, başlamazdan əvvəl soruş. gizli işlətmək pis fikirdir: üzə çıxsa, inam itir, çıxmasa, bacarmadığın işə düşə bilərsən.',
      en: 'if there is a written rule, follow it. if not, ask before you start. using it in secret is a bad idea: if it comes out, the trust is gone, and if it doesn’t, you may end up in a job you can’t do.',
    },
    {
      az: 'icazə olanda da iş sənindir: AI-a tapşırığı aydın de, cavabı oxu, test et, səhvi düzəlt və hər sətri izah et. şirkətin kodunu və məlumatını icazəsiz AI alətinə köçürmə.',
      en: 'when it is allowed, the work is still yours: give the AI a clear task, read the answer, test it, fix the mistakes and explain every line. don’t paste the company’s code or data into an AI tool without permission.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma qaydanı oxuyur. nə yazılıb?', en: 'dolma reads the rule. what does it say?' },
  choices: [
    {
      label: { az: '“olmaz”', en: '“not allowed”' },
      mood: 'calm',
      says: { az: 'söndür.', en: 'off.' },
      example: paper('rule:  no AI tools in the live task\n\nyou:   “understood, i switched off\n        the suggestions in my editor.\n        may i open the C# docs?”'),
      meaning: {
        az: 'editorun kod təklifləri də AI ola bilər, onları əvvəlcədən söndür. sənədə baxmaq ayrı məsələdir, ona görə ayrıca soruş.',
        en: 'the code suggestions of your editor may be AI as well, so switch them off beforehand. looking into the docs is another matter, so ask about it separately.',
      },
      Picture: NotAllowed,
    },
    {
      label: { az: '“olar, amma yaz”', en: '“allowed, but tell us”' },
      mood: 'happy',
      says: { az: 'yaz.', en: 'write.' },
      example: paper('rule:  AI is fine, tell us where\n\n## AI\n- first version of the tests: AI.\n  2 of 9 were wrong, i fixed them\n- the SQL query: mine\n- an AI explained an error text to me'),
      meaning: {
        az: 'harada, nə üçün, necə yoxlanıb. “2-si səhv idi” cümləsi AI-dan daha çox səni göstərir: sən onu oxumusan.',
        en: 'where, what for, how it was checked. the sentence “2 were wrong” says more about you than about the AI: you read its work.',
      },
      Picture: AllowedNoted,
    },
    {
      label: { az: '“işlət, baxaq”', en: '“use it, we watch”' },
      mood: 'smug',
      says: { az: 'yoxla.', en: 'check.' },
      example: paper('you:  “write MostOrdered. an empty\n      list gives none, capital letters\n      don’t matter.”\nAI:   counts.MaxBy(p => p.Value).Key\nyou:  “this one fails for an empty\n      list. i test it, then i fix it.”'),
      meaning: {
        az: 'burada baxılan prompt deyil, mühakimədir: aydın şərt, şübhə, test. `MaxBy` ən böyük dəyərli cütü tapır, amma boş `Dictionary`-də exception atır. (AI-ın cavabını nümunə üçün biz yazmışıq.)',
        en: 'what counts here is your judgement and not the prompt: clear conditions, doubt, a test. `MaxBy` finds the pair with the biggest value, but it throws an exception for an empty `Dictionary`. (we wrote this answer of the AI as an example.)',
      },
      Picture: AiExpected,
    },
    {
      label: { az: 'heç nə yazılmayıb', en: 'it says nothing' },
      mood: 'sleepy',
      says: { az: 'soruş.', en: 'ask.' },
      example: paper('“hello! before i start the task: may\ni use an AI assistant? if yes, i will\nwrite down where i used it. thank\nyou!”'),
      meaning: {
        az: 'bir sətirlik sual hər iki tərəfi rahatladır. cavab gəlmirsə, işlətmədən başla və bunu README-də yaz.',
        en: 'one short question makes it easy for both sides. if no answer comes, start without it and say so in the README.',
      },
      Picture: NobodySaid,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'first-minute', idea: 'clarify',
    question: { az: 'tapşırıq: “ən bahalı içkini tap”. kod yazmazdan əvvəl hansı sual kömək edir?', en: 'the task: “find the most expensive drink”. which question helps before you write code?' },
    options: [
      { az: 'menyu boşdursa, nə qaytarım?', en: 'what should i return if the menu is empty?' },
      { az: 'başqa namizədlər nə yazıb?', en: 'what did the other candidates write?' },
      { az: 'kodum neçə sətir olmalıdır?', en: 'how many lines should my code have?' },
      { az: 'cavabı mənə indi deyə bilərsiniz?', en: 'could you tell me the solution now?' },
    ],
    explanation: {
      az: 'boş menyu tapşırıqda deyilməyib və kodu dəyişir. sətir sayı və başqalarının kodu isə tapşırığı aydınlaşdırmır.',
      en: 'the task doesn’t mention an empty menu, and it changes the code. the number of lines and other people’s code don’t make the task clearer.',
    },
  },
  {
    kind: 'output', id: 'count-guests', idea: 'steps',
    example: csharp('string[] guests = { "samo", "lale", "samo" };\nvar visits = new Dictionary<string, int>();\nforeach (string name in guests)\n{\n    visits.TryGetValue(name, out int count);\n    visits[name] = count + 1;\n}\nConsole.WriteLine(visits["samo"]);\nConsole.WriteLine(visits.Count);', '2\n2'),
    explanation: {
      az: 'samo iki dəfə gəlib. `visits.Count` isə açarların sayıdır: `samo` və `lale`, yəni 2.',
      en: 'samo came twice. `visits.Count` is the number of keys: `samo` and `lale`, so 2.',
    },
  },
  {
    kind: 'output', id: 'tie-keeps-first', idea: 'tests',
    example: csharp('int[] glasses = { 3, 5, 5 };\nint most = 0;\nint place = 0;\nfor (int i = 0; i < glasses.Length; i++)\n{\n    if (glasses[i] > most)\n    {\n        most = glasses[i];\n        place = i;\n    }\n}\nConsole.WriteLine(place);', '1'),
    explanation: {
      az: 'birinci 5-in yeri 1-dir. o biri 5 gələndə `5 > 5` düz deyil, ona görə birinci gələn qalır. bərabərlikdə razılaşdığımız qayda da budur.',
      en: 'the first 5 has the place 1. when the other 5 comes, `5 > 5` is false, so the one that came first stays. this is the rule we agreed on for a tie.',
    },
  },
  {
    kind: 'choice', id: 'time-runs-out', idea: 'steps',
    question: { az: 'live coding-də beş dəqiqə qalıb. kim daha yaxşı vəziyyətdədir?', en: 'five minutes are left in a live task. who is in the better position?' },
    options: [
      { az: 'nərgiz: iki addım işləyir, üçüncünü sözlə izah edir', en: 'nərgiz: two steps work, and the third one gets explained' },
      { az: 'noxud: hamısı yazılıb, amma bir dəfə də işə salınmayıb', en: 'noxud: all of it is written, but it never ran once' },
      { az: 'xəzri: ən qısa həlli hələ də internetdə axtarır', en: 'xəzri: still searching the web for the shortest solution' },
      { az: 'samo: susub, çünki ideyanın pis olduğunu düşünür', en: 'samo: silent, because the idea may be a bad one' },
    ],
    explanation: {
      az: 'işləyən iki addım və aydın plan göstərilə bilir. işə salınmayan kodda nə olduğu isə məlum deyil.',
      en: 'two working steps and a clear plan can be shown. with code that never ran, nobody knows what it does.',
    },
  },
  {
    kind: 'choice', id: 'stuck-words', idea: 'aloud',
    question: { az: 'kod gözlədiyin cavabı vermir. nə demək faydalıdır?', en: 'your code doesn’t give the answer you expected. what is useful to say?' },
    options: [
      { az: '“2 gözləyirdim, 1 aldım, sayları çap edirəm”', en: '“i expected 2 and got 1, so i print the counts”' },
      { az: '“evdə həmişə işləyirdi, burada niyəsə yox”', en: '“at home it always worked, strange”' },
      { az: '“bu tapşırıq düz qurulmayıb, başqasını verin”', en: '“this task is badly made, give me another one”' },
      { az: 'heç nə: susub hər şeyi silmək daha yaxşıdır', en: 'nothing: it is better to delete it all in silence' },
    ],
    explanation: {
      az: 'gözlənən, alınan və növbəti yoxlama. qarşındakı fikrini görür və ipucu verə bilir.',
      en: 'expected, got, and the next check. the others can follow your thoughts and give you a hint.',
    },
  },
  {
    kind: 'choice', id: 'left-out', idea: 'home',
    question: { az: 'ev tapşırığında vaxt bitdi, login hazır deyil (o, mütləq deyildi). nə edirsən?', en: 'the time for the take-home is over and the login isn’t ready (it was not a must). what do you do?' },
    options: [
      { az: 'README-də yazıram ki, vaxta görə saxlamışam', en: 'i say in the README that it is missing' },
      { az: 'yarımçıq login-i heç nə demədən göndərirəm', en: 'i send the half-made login and say nothing' },
      { az: 'bir həftə gecikirəm, amma login də olur', en: 'i am a week late, but the login is in' },
      { az: 'əsas hissəni silib yalnız login yazıram', en: 'i drop the core and write only the login' },
    ],
    explanation: {
      az: 'nəyi və niyə etmədiyin yazılıbsa, bu, qərardır. açılmayan yarımçıq hissə isə baxanı çaşdırır.',
      en: 'if you write what is missing and why, it is a decision. a half-made piece without a word only confuses the reader.',
    },
  },
  {
    kind: 'choice', id: 'thirty-minutes', idea: 'home',
    question: { az: 'tanımadığın adam repository göndərir: “30 dəqiqəyə işə sal”. nə edirsən?', en: 'a stranger sends you a repository: “run it within 30 minutes”. what do you do?' },
    options: [
      { az: 'açmıram, şirkəti başqa mənbədən yoxlayıram', en: 'i don’t open it, i check the company elsewhere' },
      { az: 'yalnız `npm install` edirəm, o, heç nə işlətmir', en: 'i only do `npm install`, that never runs anything' },
      { az: 'tez işə salıram, çünki vaxt azdır', en: 'i run it quickly, because time is short' },
      { az: 'dostumun kompüterində işə salıram', en: 'i run it on a friend’s computer' },
    ],
    explanation: {
      az: 'tələsdirmək xəbərdarlıq əlamətidir. `npm install` da layihənin öz skriptini işlədə bilir, dostunun kompüteri isə eyni dərəcədə zərər görər.',
      en: 'the rush is a warning sign. `npm install` can run the project’s own scripts too, and a friend’s computer would suffer just as much.',
    },
  },
  {
    kind: 'choice', id: 'no-rule', idea: 'ai',
    question: { az: 'tapşırıqda AI haqqında heç nə yazılmayıb. ən düzgün addım hansıdır?', en: 'the task says nothing about AI. what is the best thing to do?' },
    options: [
      { az: 'başlamazdan əvvəl qısa mesajla soruşmaq', en: 'ask in a short message before starting' },
      { az: 'işlətmək və soruşsalar, boynuna almaq', en: 'use it and admit it if they ask' },
      { az: 'işlətmək və kodun üslubunu dəyişib gizlətmək', en: 'use it and change the style to hide it' },
      { az: 'tapşırıqdan imtina etmək, çünki qayda yoxdur', en: 'refuse the task, because there is no rule' },
    ],
    explanation: {
      az: 'şirkətlərin qaydası fərqlidir, bir sual isə bir dəqiqə çəkir. sonradan boynuna almaq əvvəldən deməklə eyni deyil.',
      en: 'companies have different rules, and one question takes a minute. admitting it later is not the same as saying it first.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-edge', idea: 'tests',
    question: { az: '`MostOrdered` üçün hansı siyahı edge case-dir?', en: 'which list is an edge case for `MostOrdered`?' },
    options: [
      { az: 'boş siyahı', en: 'an empty list' },
      { az: 'iki çay və bir tort', en: 'two teas and one cake' },
      { az: 'üç çay və iki su', en: 'three teas and two waters' },
    ],
    explanation: { az: 'edge case qaydanın kənarında durur: boş, bərabər, qəribə yazılmış.', en: 'an edge case stands at the edge of the rule: empty, a tie, a strange spelling.' },
  },
  {
    kind: 'choice', id: 'k-silent-bug', idea: 'tests',
    question: { az: '`ToLower` olmayanda proqram nə etdi?', en: 'what did the program do without `ToLower`?' },
    options: [
      { az: 'səssizcə səhv cavab dedi', en: 'it quietly gave a wrong answer' },
      { az: 'exception atıb dayandı', en: 'it threw an exception and stopped' },
      { az: 'düz cavab verdi, amma yavaş', en: 'it gave the right answer, but slowly' },
    ],
    explanation: { az: '`Tea`, `tea` və `TEA` üç ayrı açar oldu, tort qalib gəldi.', en: '`Tea`, `tea` and `TEA` became three keys, and cake won.' },
  },
  {
    kind: 'choice', id: 'k-secret', idea: 'ai',
    question: { az: 'AI qadağandırsa, onu gizli işlətmək niyə pis fikirdir?', en: 'if AI is not allowed, why is it a bad idea to use it in secret?' },
    options: [
      { az: 'üzə çıxsa, sənə inam itər', en: 'if it comes out, they stop trusting you' },
      { az: 'AI müsahibə vaxtı heç vaxt düz cavab vermir', en: 'an AI never gives right answers during an interview' },
      { az: 'gizli işlədilən AI kodu compile olunmur', en: 'code from a secret AI does not compile' },
    ],
    explanation: { az: 'qayda bir mesajla bilinir. gizli işlətsən, bacarmadığın işə də düşə bilərsən.', en: 'one message tells you the rule. if you hide it, you may end up in a job you can’t do.' },
  },
  {
    kind: 'choice', id: 'k-start', idea: 'home',
    question: { az: 'ev tapşırığında birinci nəyi bitirmək lazımdır?', en: 'what should you finish first in a take-home?' },
    options: [
      { az: 'tapşırıqda mütləq olan əsas hissəni', en: 'the core that the task calls a must' },
      { az: 'gözəl görünən animasiyaları', en: 'the animations that look nice' },
      { az: 'istənilməyən, amma maraqlı funksiyanı', en: 'a fun feature that nobody asked for' },
    ],
    explanation: { az: 'qalanı vaxt qalsa, qalmasa, README-də “left out”.', en: 'the rest comes if there is time, and if not, it goes under “left out” in the README.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'düz sual, kiçik addımlar, test və dürüst AI qeydi tələsik yazılmış “mükəmməl” koddan çox şey göstərir',
    en: 'a good question, small steps, a test and an honest note about AI show more than “perfect” code written in a hurry',
  },
  opening: {
    cast: { left: 'noxud', behind: 'samo', right: 'nergiz' },
    Props: AnswerProps,
    shots: [
      { seconds: 1.5, speaker: 'noxud', text: { az: 'bitirdim!', en: 'finished!' }, moods: { noxud: 'smug', nergiz: 'shocked' } },
      { seconds: 2, speaker: 'nergiz', text: { az: 'mən hələ sualı oxumamışam.', en: 'i haven’t read you the question yet.' }, moods: { nergiz: 'calm', noxud: 'smug' } },
      { seconds: 2, speaker: 'samo', text: { az: 'cavab 42-dir. bəs nəyin cavabı?', en: 'the answer is 42. but to what?' }, moods: { samo: 'sleepy', noxud: 'happy' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'onu siz tapın! mən öz işimi gördüm.', en: 'you find out! i did my part.' }, moods: { noxud: 'smug', nergiz: 'furious' } },
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'gəl əvvəldən. bu dəfə sualla başla.', en: 'once more. with the question first.' }, moods: { nergiz: 'happy', noxud: 'shocked', samo: 'happy' } },
    ],
  },
  parts: [clarify, smallSteps, testIt, aloud, takeHome, aiRules],
  mistakes: [
    {
      title: { az: 'boş siyahını unutmaq', en: 'forgetting the empty list' },
      wrong: csharp('string[] orders = { };\nstring best = orders[0];\nConsole.WriteLine(best);', 'Unhandled exception. System.IndexOutOfRangeException: Index was outside the bounds of the array.'),
      right: csharp('string[] orders = { };\nstring best = "none";\nif (orders.Length > 0)\n{\n    best = orders[0];\n}\nConsole.WriteLine(best);', 'none'),
      why: {
        az: 'boş siyahıda birinci element yoxdur, ona görə `orders[0]` proqramı dayandırır. əvvəl başlanğıc cavab qoy, sonra yoxla.',
        en: 'an empty list has no first element, so `orders[0]` stops the program. set a starting answer first, then check.',
      },
    },
    {
      title: { az: 'izah edə bilmədiyin kodu göndərmək', en: 'sending code you can’t explain' },
      wrong: paper('they:  why is there a lock here?\nyou:   no idea, the AI put it there.'),
      right: paper('you:   an AI suggested a lock. here\n       only one thread uses the list,\n       so i took it out.'),
      why: {
        az: 'hər sətri oxu və bir sual ver: “bu niyə lazımdır?” cavab yoxdursa, öyrən və ya sil. (söhbət uydurmadır.)',
        en: 'read every line and ask one question: “why is this needed?” if there is no answer, learn it or delete it. (the talk is made up.)',
      },
    },
    {
      title: { az: 'nə vaxt dayanacağını bilməmək', en: 'not knowing when to stop' },
      wrong: paper('about 4 hours -> i spent 40\nand did not mention it'),
      right: paper('about 4 hours -> i spent 5\nREADME: “it took me 5 hours.\nleft out: login”'),
      why: {
        az: 'gizlədilən 40 saat yanlış gözlənti yaradır və səni yorur. düz yazılan vaxt isə söhbət üçün yaxşı başlanğıcdır. (rəqəmlər uydurmadır.)',
        en: 'forty hidden hours create wrong expectations and wear you out. an honest number is a good start for the conversation. (the numbers are made up.)',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'əvvəl soruş: boş? bərabər? böyük hərf?', en: 'ask first: empty? a tie? capital letters?' },
      { az: 'kiçik addım, işə sal, növbəti addım', en: 'a small step, run it, the next step' },
      { az: 'razılaşdığın hər cavab bir testdir', en: 'every answer you agreed on is a test' },
      { az: 'ilişəndə: gözlədim, aldım, indi yoxlayıram', en: 'when stuck: i expected, i got, now i check' },
      { az: 'ev tapşırığı: əsas hissə, testlər, README, nə etmədim', en: 'take-home: the core, tests, README, what i left out' },
      { az: 'naməlum repository-ni öz kompüterində nə aç, nə işə sal', en: 'don’t open or run an unknown repository on your own computer' },
      { az: 'AI qaydasını əvvəldən soruş, hər sətri izah et', en: 'ask for the AI rule beforehand, explain every line' },
    ],
  },
  game: {
    kind: 'order',
    task: {
      az: '`counts` adlı boş `Dictionary` hazırdır. noxud bir sifarişi saymalı idi, amma sətirləri qarışdırdı. sıraya düz: sonda `tea: 1` çap olunsun.',
      en: 'an empty `Dictionary` called `counts` is ready. noxud had to count one order, but mixed up the lines. put them in order, so that `tea: 1` is printed at the end.',
    },
    lines: [
      'string order = " Tea ";',
      'string name = order.Trim().ToLower();',
      'counts.TryGetValue(name, out int count);',
      'count = count + 1;',
      'counts[name] = count;',
      'Console.WriteLine(name + ": " + counts[name]);',
    ],
    explanation: {
      az: 'əvvəl adı təmizlə, sonra köhnə sayı soruş (hələ yoxdur, yəni 0), 1 əlavə et, geri yaz, axırda çap et. hər sətir ondan əvvəlkinin nəticəsini işlədir.',
      en: 'first clean the name, then ask for the old number (there is none yet, so 0), add 1, store it, and print at the end. every line uses the result of the one before.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: Dictionary.TryGetValue', url: 'https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.dictionary-2.trygetvalue' },
    { title: 'Microsoft Learn: unit testing C# with xUnit', url: 'https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-csharp-with-xunit' },
    { title: 'MDN: finding a job as a web developer', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Soft_skills/Finding_a_job' },
    { title: 'Atlassian (21 September 2026): From fake interviews to malicious repositories: Disrupting Contagious Interview', url: 'https://www.atlassian.com/blog/how-we-build/disrupting-contagious-interview' },
  ],
}
