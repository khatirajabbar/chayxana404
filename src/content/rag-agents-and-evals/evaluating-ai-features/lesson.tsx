import type { Lesson, Part, Question } from '../../types'
import { csharp } from '../../ai-apps-with-dotnet/fakeModel'
import {
  CarefulRows, CaseByCase, EagerFinder, EasyCases, EdgeCases, ExactMiss, FieldMatch, Fooled, MiddleFinder, NoFinder, OneCase, SameSum,
  ShyFinder, SleepyRows, TasteProps, ThreeRuns, Tidied, TopAll, TopOne, TopTwo,
} from './pictures'

// ---- part 1 ----

const countRight = `int right = 0;
foreach (var c in cases)
{
    if (Sort(c.Message) == c.Expected)
    {
        right++;
    }
}
Console.WriteLine($"{right} / {cases.Length}");`
const sorter = `

record Case(string Message, string Expected);

// A model call would stand here. We use one simple rule.
partial class Program
{
    static string Sort(string message)
    {
        if (message.Contains("nut"))
        {
            return "allergy";
        }
        return "order";
    }
}`
const casesOf = (lines: string[]) => `Case[] cases =
[
${lines.map((line) => `    new(${line}),`).join('\n')}
];`
const easy = ['"any nuts in the cake?", "allergy"', '"one tea, please", "order"', '"two cakes to go", "order"']
const edge = ['"i can\'t have milk", "allergy"', '"you are nuts! 2 teas", "order"']
const sorted = (lines: string[], prints: string, whole = false) => {
  const list = casesOf(lines)
  return csharp(`${list}\n\n${countRight}${sorter}`, prints, whole ? `${list}\n\n${countRight}` : list)
}

const dataset: Part = {
  title: { az: 'hiss yox, siyahı', en: 'a list instead of a feeling' },
  paragraphs: [
    {
      az: 'prompt-u dəyişdin, iki sual verdin, “yaxşılaşıb” dedin. bu, hissdir. AI funksiyasını yoxlamağa eval (evaluation, qiymətləndirmə) deyilir. bunun üçün eval dataset lazımdır: sual və gözlənilən cavabdan ibarət hallar siyahısı.',
      en: 'you changed the prompt, asked two questions and said “it’s better now”. that is a feeling. checking an AI feature is called an eval (evaluation). it needs an eval dataset: a list of cases, each with a question and the expected answer.',
    },
    {
      az: 'asan hallar azdır. kənar halları (edge case) da əlavə et: qəribə yazılmış, iki mənalı, lazımsız və ya boş mətn. ən yaxşı mənbə əsl istifadədir: hər tapılan səhv yeni bir hal olur. adları və şəxsi məlumatları əvvəlcə sil.',
      en: 'easy cases are not enough. add edge cases too: text that is written strangely, has two meanings, is off topic or empty. the best source is real use: every mistake you find becomes a new case. remove names and personal data first.',
    },
    {
      az: 'gözlənilən cavabı modelin cavabına baxmazdan əvvəl insan yazır, yoxsa modelin səhvi “düz” sayıla bilər. bir neçə halı da kənara qoy və prompt-u onlara baxaraq düzəltmə: sonda onlar göstərir ki, prompt yeni suallarda da işləyir.',
      en: 'a person writes the expected answer before looking at the model’s answer, or else a mistake of the model may pass as “right”. also put a few cases aside and don’t tune the prompt while looking at them: in the end they show whether it works for new questions as well.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo mesajları ayıran funksiya yazıb: `allergy`, yoxsa `order`? nə ilə yoxlasın?', en: 'samo wrote a feature that sorts messages: `allergy` or `order`? what does he test it with?' },
  choices: [
    {
      label: { az: 'bir mesajla', en: 'one message' },
      mood: 'loving',
      says: { az: 'birdən bir! mən dahiyəm, əzizim!', en: 'one out of one! i am a genius, my dear!' },
      example: sorted(easy.slice(0, 1), '1 / 1', true),
      meaning: {
        az: 'yüz faiz, amma bir haldan heç nə bilinmir. `Sort`-un içində modelin yerinə bizim sadə qaydamız var: mesajda “nut” (qoz-fındıq) varsa, `allergy`. (`record` sahələri olan qısa class-dır.)',
        en: 'a hundred percent, but one case tells you nothing. inside `Sort` there is a simple rule of ours in place of a model: if the message contains “nut”, it is `allergy`. (a `record` is a short class with fields.)',
      },
      Picture: OneCase,
    },
    {
      label: { az: 'üç asan mesajla', en: 'three easy messages' },
      mood: 'smug',
      says: { az: 'üçdən üç! heykəlimi hara qoyuruq?', en: 'three out of three! where do we put my statue?' },
      example: sorted(easy, '3 / 3'),
      meaning: {
        az: 'yenə hamısı düz. amma bu mesajları samo özü yazıb, öz qaydasına uyğun. belə siyahı səhvi tapmır, tərifləyir. (sayan kod əvvəlki ilə eynidir.)',
        en: 'all right again. but samo wrote these messages himself, and they fit his rule. a list like this doesn’t find mistakes, it pays compliments. (the counting code is the same as before.)',
      },
      Picture: EasyCases,
    },
    {
      label: { az: '+ iki kənar hal', en: '+ two edge cases' },
      mood: 'crying',
      says: { az: 'süd də allergiyadır?! kim fikirləşərdi!', en: 'milk is an allergy too?! who would have thought!' },
      example: sorted([...easy, ...edge], '3 / 5'),
      meaning: {
        az: '“süd olmaz” mesajında “nut” yoxdur, “you are nuts!” (“dəlisən!”) isə allergiya deyil. funksiya dəyişmədi, biz onun zəif yerini gördük. eval bunun üçündür.',
        en: 'the message about milk has no “nut” in it, and “you are nuts!” is no allergy. the feature did not change, we just saw where it is weak. that is what an eval is for.',
      },
      Picture: EdgeCases,
    },
  ],
}

// ---- part 2 ----

const checks: Part = {
  title: { az: 'cavabı kodla yoxlamaq', en: 'checking the answer with code' },
  paragraphs: [
    {
      az: 'düz cavab bir sözdürsə, ədəddirsə və ya siyahıdan seçilirsə, onu kod yoxlaya bilər. bu, ən tez və ən etibarlı yoxlamadır, çünki eyni cavaba həmişə eyni qiyməti verir.',
      en: 'if the right answer is one word, a number or a choice from a list, code can check it. that is the quickest and most reliable check, because it always gives the same answer the same mark.',
    },
    {
      az: 'üç növü var. tam eynilik (exact match): `==`. təmizlənmiş eynilik: `Trim()` kənardakı boşluqları atır, `ToLowerInvariant()` hərfləri kiçildir, sonra müqayisə edirsən. üçüncüsü `Contains`-dir: “bu mətn onun içində varmı?”. o, böyük və kiçik hərfi fərqləndirir. sonuncu rahatdır, amma asan aldanır: “22-də yox” cümləsinin içində də 22 var.',
      en: 'there are three kinds. exact match: `==`. match after tidying up: `Trim()` drops the spaces at both ends, `ToLowerInvariant()` makes the letters small, then you compare. the third is `Contains`: “is this text somewhere inside it?”. it cares about capital letters. the last one is handy but easy to fool: the sentence “not at 22” also has a 22 in it.',
    },
    {
      az: 'ona görə funksiyanı yoxlamağa rahat qur: modeldən uzun cümlə yox, structured output istə və sahələri müqayisə et. sərbəst mətnin, məsələn izahın yaxşı olub-olmadığını isə kod başa düşmür. bu, növbəti dərsin mövzusudur.',
      en: 'so build the feature in a way that is easy to check: ask the model for structured output instead of a long sentence, and compare the fields. whether free text, like an explanation, is any good is something code can’t tell. that is the topic of the next lesson.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz cavabları yoxlayır. model nə yazıb?', en: 'nərgiz checks the answers. what did the model write?' },
  choices: [
    {
      label: { az: '“2 manat”, gözlənilən 2', en: '“2 manat”, expected 2' },
      mood: 'calm',
      says: { az: 'iki deyil. “iki manat”dır. səhv.', en: 'that’s not two. it’s “two manat”. wrong.' },
      example: csharp(`// the model wrote (we made it up):
string got = "2 manat";

Console.WriteLine(got == "2");`, 'False'),
      meaning: {
        az: 'insan üçün cavab düzdür, `==` üçün yox: bir işarə belə artıq olsa, mətnlər fərqlidir. sərt yoxlama düz cavabı səhv saya bilər.',
        en: 'for a person the answer is right, for `==` it is not: with a single extra character the texts are different. a strict check can mark a right answer as wrong.',
      },
      Picture: ExactMiss,
    },
    {
      label: { az: '“Tea ”, gözlənilən tea', en: '“Tea ”, expected tea' },
      mood: 'happy',
      says: { az: 'boşluğu sildim. çaydır.', en: 'wiped off the space. it’s tea.' },
      example: csharp(`// the model wrote (we made it up):
string got = "Tea ";
string clean = got.Trim().ToLowerInvariant();

Console.WriteLine(clean == "tea");`, 'True'),
      meaning: {
        az: 'mənası eyni olan yazılış fərqləri aradan qalxdı. `ToLowerInvariant()` kompüterin dil ayarından asılı deyil, ona görə hər yerdə eyni nəticəni verir.',
        en: 'differences in spelling that mean nothing are gone. `ToLowerInvariant()` doesn’t depend on the language settings of the computer, so it gives the same result everywhere.',
      },
      Picture: Tidied,
    },
    {
      label: { az: '“not at 22”, gözlənilən 22', en: '“not at 22”, expected 22' },
      mood: 'shocked',
      says: { az: 'keçdi?! “yox” yazıb axı.', en: 'it passed?! but it says “not”.' },
      example: csharp(`// the model wrote (we made it up):
string got = "not at 22, at 20";

Console.WriteLine(got.Contains("22"));`, 'True'),
      meaning: {
        az: 'yoxlama `True` verdi, cavab isə səhvdir. `Contains` mənaya yox, işarələrə baxır. eval-ın özünü də yoxla: “keçdi” olan bir neçə cavabı oxu.',
        en: 'the check says `True`, but the answer is wrong. `Contains` looks at characters, not at the meaning. check the eval too: read a few of the answers that passed.',
      },
      Picture: Fooled,
    },
    {
      label: { az: 'JSON sahəsi', en: 'a JSON field' },
      mood: 'smug',
      says: { az: 'bir sahə. bir ədəd. bitdi.', en: 'one field. one number. done.' },
      example: csharp(`#:property PublishAot=false
using System.Text.Json;

// the model wrote (we made it up):
string got = """{ "glasses": 2 }""";

var order = JsonSerializer.Deserialize<Order>(
    got, JsonSerializerOptions.Web)!;
Console.WriteLine(order.Glasses == 2);

record Order(int Glasses);`, 'True', `// the model wrote (we made it up):
string got = """{ "glasses": 2 }""";

var order = JsonSerializer.Deserialize<Order>(
    got, JsonSerializerOptions.Web)!;
Console.WriteLine(order.Glasses == 2);

record Order(int Glasses);`),
      meaning: {
        az: 'ədəd ədədlə müqayisə olunur, ətrafda söz yoxdur. bunu “structured output və tool / function calling” dərsində qurmuşduq, indi eval-ı da rahatlaşdırır.',
        en: 'a number is compared with a number, with no words around it. we built this in “structured output and tool / function calling”, and now it makes the eval easier as well.',
      },
      Picture: FieldMatch,
    },
  ],
}

// ---- part 3 ----

const accuracyCode = (got: string) => `// A = allergy, - = something else
string truth = "---A------";
string got   = "${got}";

int right = 0;
for (int i = 0; i < truth.Length; i++)
{
    if (got[i] == truth[i]) { right++; }
}
int accuracy = 100 * right / truth.Length;
Console.WriteLine($"accuracy: {accuracy}%");`

const accuracy: Part = {
  title: { az: 'accuracy və onun tələsi', en: 'accuracy and its trap' },
  paragraphs: [
    {
      az: 'accuracy ən sadə metrikadır: düz cavabların sayı bölünsün bütün halların sayına. metrika nəticəni bir ədədlə göstərən ölçüdür.',
      en: 'accuracy is the simplest metric: the number of right answers divided by the number of all cases. a metric is a measure that shows the result as one number.',
    },
    {
      az: 'tələ budur: axtardığın şey nadirdirsə, heç nə etməyən funksiya da yüksək bal alır. on mesajdan biri allergiyadırsa, həmişə “allergiya deyil” deyən funksiya 90% yığır və ən vacib mesajı gözdən qaçırır.',
      en: 'here is the trap: if the thing you look for is rare, a feature that does nothing also gets a high score. if one message in ten is about an allergy, a feature that always says “no allergy” gets 90% and misses the most important message.',
    },
    {
      az: 'ona görə əvvəl soruş: tənbəl cavab, yəni həmişə eyni cavab neçə faiz yığardı? sənin funksiyan bu ədəddən yaxşı olmalıdır. hansı səhvin daha baha olduğunu isə accuracy demir, hər səhvi eyni sayır.',
      en: 'so ask first: how many percent would the lazy answer get, always the same one? your feature has to beat that number. and accuracy doesn’t say which mistake costs more, it counts every mistake the same.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'on mesajdan biri allergiyadır. dolma necə işləyir?', en: 'one message in ten is about an allergy. how does dolma work?' },
  choices: [
    {
      label: { az: 'hamısına “yox” deyir', en: 'says “no” to all of them' },
      mood: 'asleep',
      says: { az: 'yox.', en: 'no.' },
      example: csharp(accuracyCode('----------'), 'accuracy: 90%'),
      meaning: {
        az: 'doqquz mesajda “yox” düz idi. dolma yatdığı üçün 90% aldı, allergiyası olan qonaq isə cavabsız qaldı. (hər işarə bir mesajdır, sətirləri biz yazmışıq.)',
        en: 'for nine messages “no” was right. dolma slept and got 90%, but the guest with the allergy got no help. (every character is one message, we wrote both lines.)',
      },
      Picture: SleepyRows,
    },
    {
      label: { az: 'oyanır və oxuyur', en: 'wakes up and reads' },
      mood: 'shocked',
      says: { az: 'qoz!', en: 'nuts!' },
      example: csharp(accuracyCode('--AA-A----'), 'accuracy: 80%'),
      meaning: {
        az: 'bal düşdü, funksiya isə bizim üçün yaxşılaşdı: allergiyanı tapdı, iki dəfə də nahaq həyəcan qaldırdı. bir ədəd bunu göstərmir, ona görə növbəti hissədə iki ədəd olacaq.',
        en: 'the score went down, but for us the feature got better: it found the allergy, and raised two false alarms. one number doesn’t show that, so the next part has two.',
      },
      Picture: CarefulRows,
    },
  ],
}

// ---- part 4 ----

const twoRows = (got: string) => `string truth = "AAAA------";
string got   = "${got}";`
const counting = `

int hit = 0, falseAlarm = 0, missed = 0;
for (int i = 0; i < truth.Length; i++)
{
    bool real = truth[i] == 'A';
    bool said = got[i] == 'A';
    if (said && real) { hit++; }
    if (said && !real) { falseAlarm++; }
    if (!said && real) { missed++; }
}`
const percents = `
int precision = 100 * hit / (hit + falseAlarm);
int recall = 100 * hit / (hit + missed);
Console.WriteLine($"precision: {precision}%");
Console.WriteLine($"recall: {recall}%");`
const measured = (got: string, prints: string, shown = twoRows(got)) => csharp(twoRows(got) + counting + percents, prints, shown)

const precisionRecall: Part = {
  title: { az: 'precision və recall', en: 'precision and recall' },
  paragraphs: [
    {
      az: 'üç şeyi say. tapıntı (`hit`): “allergiya” dedi və düz dedi. yalançı həyəcan (`falseAlarm`): dedi, amma elə deyil. qaçırılmış (`missed`): allergiya idi, o isə demədi.',
      en: 'count three things. a hit (`hit`): it said “allergy” and was right. a false alarm (`falseAlarm`): it said so, but it isn’t one. a miss (`missed`): it was an allergy, and it didn’t say so.',
    },
    {
      az: 'precision: “allergiya” dediklərinin neçə faizi həqiqətən allergiyadır, yəni `hit / (hit + falseAlarm)`. recall: bütün allergiyaların neçə faizini tapdı, yəni `hit / (hit + missed)`.',
      en: 'precision: how many percent of what it called “allergy” really was one, so `hit / (hit + falseAlarm)`. recall: how many percent of all the allergies it found, so `hit / (hit + missed)`.',
    },
    {
      az: 'biri artanda çox vaxt o biri azalır. hansı vacibdir? səhvin qiymətinə bax. allergiyanı gözdən qaçırmaq təhlükəlidir, orada recall yüksək olsun. yaxşı məktubu spam qovluğuna atmaq pisdir, orada precision yüksək olsun.',
      en: 'when one goes up, the other often goes down. which one matters? look at the price of the mistake. missing an allergy is dangerous, so recall should be high there. throwing a good letter into the spam folder is bad, so precision should be high there.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'dörd mesaj allergiya haqqındadır, altısı yox. kamran nə qədər şübhələnsin?', en: 'four messages are about allergies, six are not. how suspicious should kamran be?' },
  choices: [
    {
      label: { az: 'bir az', en: 'a little' },
      mood: 'calm',
      says: { az: 'yalnız sübut olanı deyirəm. birini.', en: 'i only name what i can prove. one.' },
      example: measured('A---------', 'precision: 100%\nrecall: 25%', twoRows('A---------') + counting),
      meaning: {
        az: 'dediyi bir dənə düz çıxdı, ona görə precision 100%-dir. amma dörd allergiyadan üçü gözdən qaçdı. faizləri hesablayan dörd sətir “bütün fayl”dadır. (`char` bir işarədir, tək dırnaqda yazılır: `\'A\'`.)',
        en: 'the only one he named was right, so precision is 100%. but three of the four allergies were missed. the four lines that work out the percents are in “the whole file”. (a `char` is one character, written in single quotes: `\'A\'`.)',
      },
      Picture: ShyFinder,
    },
    {
      label: { az: 'hamıdan', en: 'of everybody' },
      mood: 'furious',
      says: { az: 'çay istəyən də şübhəlidir!', en: 'whoever orders tea is a suspect too!' },
      example: measured('AAAAAA----', 'precision: 66%\nrecall: 100%'),
      meaning: {
        az: 'heç bir allergiya gözdən qaçmadı, amma altı həyəcandan ikisi yalançıdır. iki mesajı insan nahaq oxuyacaq. allergiya üçün bu, qəbul olunan qiymətdir. (`int` bölməsi 66,6-nın kəsrini atır.)',
        en: 'no allergy was missed, but two of the six alarms are false. a person will read two messages for nothing. for allergies that is a price worth paying. (dividing `int`s drops the fraction of 66.6.)',
      },
      Picture: EagerFinder,
    },
    {
      label: { az: 'ağlı başında', en: 'sensibly' },
      mood: 'smug',
      says: { az: 'dörd nəfər dedim. biri nahaq. bağışlasın.', en: 'i named four. one for nothing. my apologies.' },
      example: measured('AAA-A-----', 'precision: 75%\nrecall: 75%'),
      meaning: {
        az: 'üç tapıntı, bir yalançı həyəcan, bir qaçırılmış mesaj. accuracy burada 80% olardı və səhvlərdən birinin təhlükəli olduğunu gizlədərdi.',
        en: 'three hits, one false alarm, one miss. accuracy would be 80% here and would hide that one of the mistakes is dangerous.',
      },
      Picture: MiddleFinder,
    },
    {
      label: { az: 'heç kimdən', en: 'of nobody' },
      mood: 'asleep',
      says: { az: 'bu gün hamı günahsızdır.', en: 'today everybody is innocent.' },
      example: measured('----------', 'Unhandled exception. System.DivideByZeroException: Attempted to divide by zero.'),
      meaning: {
        az: 'heç kimə “allergiya” demədi, deməli `hit + falseAlarm` sıfırdır və precision-u hesablamaq olmur. `truth`-da heç bir `A` olmasa, recall da belə dağılar. əsl eval kodunda hər iki halı `if` ilə ayrıca yoxla. recall burada 0% olardı.',
        en: 'he called nothing an “allergy”, so `hit + falseAlarm` is zero and there is no precision to work out. with no `A` in `truth`, recall would crash the same way. in real eval code, catch both cases with an `if`. recall would be 0% here.',
      },
      Picture: NoFinder,
    },
  ],
}

// ---- part 5 ----

const searchCode = (k: number) => `int k = ${k};
int found = 0;

foreach (var c in cases)
{
    var top = Search(c.Question).Take(k);
    if (top.Contains(c.Page)) { found++; }
}

Console.WriteLine($"{found} / {cases.Length}");`
const searchBefore = `Case[] cases =
[
    new("when do you close", "hours.txt"),
    new("what is the apple cake", "cakes.txt"),
    new("is the cake on the wall new", "cakes.txt"),
    new("how long are you open", "hours.txt"),
];

`
const searchAfter = `

record Case(string Question, string Page);
record Page(string Name, string Text);

partial class Program
{
    static readonly Page[] book =
    [
        new("cakes.txt", "the apple cake has nuts"),
        new("wifi.txt", "the wifi code is on the wall"),
        new("hours.txt", "we close at 22"),
    ];

    // The page that shares the most words with the question comes first.
    static IEnumerable<string> Search(string question) =>
        book.OrderByDescending(page =>
                question.Split(' ').Intersect(page.Text.Split(' ')).Count())
            .Select(page => page.Name);
}`
const searched = (k: number, prints: string) => csharp(searchBefore + searchCode(k) + searchAfter, prints, searchCode(k))

const searchEval: Part = {
  title: { az: 'axtarış düz səhifəni tapdımı?', en: 'did the search find the right page?' },
  paragraphs: [
    {
      az: 'RAG-da iki şey səhv ola bilər: axtarış lazım olan səhifəni gətirməyib, ya da səhifə gəlib, model isə səhv cavab yazıb. çarələri fərqlidir, ona görə onları ayrıca ölç. (pipeline ardıcıl addımlar zənciridir, RAG-ın addımları “RAG pipeline qurmaq” dərsindədir.)',
      en: 'two things can go wrong in RAG: the search did not bring the page you need, or the page was there and the model still wrote a wrong answer. they need different repairs, so measure them separately. (a pipeline is a chain of steps, and the steps of RAG are in “building a RAG pipeline”.)',
    },
    {
      az: 'axtarış üçün hər sualın yanına düz səhifənin adını yaz. hit rate: sualların neçəsində düz səhifə ilk k nəticənin içindədir. bunun üçün cavab yazan modelə ehtiyac yoxdur, ona görə yoxlama tez və ucuzdur.',
      en: 'for the search, write the name of the right page next to every question. the hit rate: for how many questions the right page is among the first k results. this doesn’t need the model that writes the answer, so the check is quick and cheap.',
    },
    {
      az: 'k-nı böyütsən, hit rate azalmır, çox vaxt artır, amma prompt-a daha çox lazımsız mətn düşür. bütün səhifələri götürsən, nəticə həmişə 100%-dir və heç nə demir.',
      en: 'if you make k larger, the hit rate never falls and often grows, but more useless text gets into the prompt. take all the pages and the result is always 100%, which tells you nothing.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'kitabda üç səhifə var. noxud neçəsini gətirsin?', en: 'the book has three pages. how many does noxud bring?' },
  choices: [
    {
      label: { az: 'birincini, k = 1', en: 'the first one, k = 1' },
      mood: 'happy',
      says: { az: 'tapdım! yəqin! dördündən ikisini!', en: 'found it! i think! two out of four!' },
      example: searched(1, '2 / 4'),
      meaning: {
        az: 'dörd sualdan ikisində düz səhifə birincidir. burada axtarış ortaq sözləri sayır (`Search` və suallar bütün fayldadır). “cake on the wall” sualında wifi səhifəsi qabağa keçdi, çünki orada “on”, “the”, “wall” var.',
        en: 'for two of the four questions the right page comes first. the search here counts shared words (`Search` and the questions are in the whole file). for “cake on the wall” the wifi page came first, because it has “on”, “the” and “wall”.',
      },
      Picture: TopOne,
    },
    {
      label: { az: 'ilk ikisini, k = 2', en: 'the first two, k = 2' },
      mood: 'smug',
      says: { az: 'iki səhifə apardım, üçü düz çıxdı!', en: 'i brought two pages and got three right!' },
      example: searched(2, '3 / 4'),
      meaning: {
        az: 'tort səhifəsi ikinci yerdə idi, indi prompt-a düşür. “how long are you open” sualı hələ də alınmır: “open” sözü kitabda yoxdur. burada k yox, mənaya görə axtarış kömək edər.',
        en: 'the cake page was in second place, and now it gets into the prompt. the question “how long are you open” still fails: the word “open” is not in the book. there a search by meaning would help, not a larger k.',
      },
      Picture: TopTwo,
    },
    {
      label: { az: 'hamısını, k = 3', en: 'all of them, k = 3' },
      mood: 'happy',
      says: { az: 'hamısını gətirdim! yüz faiz! mükafat!', en: 'i brought them all! a hundred percent! prize!' },
      example: searched(3, '4 / 4'),
      meaning: {
        az: 'kitabda cəmi üç səhifə var, deməli noxud axtarmadı, hamısını daşıdı. ədəd yüksəkdir, amma axtarışın keyfiyyəti haqqında heç nə demir. k-nı həmişə nəticənin yanında yaz.',
        en: 'the book only has three pages, so noxud did not search, he carried everything. the number is high, but it says nothing about the search. always write k next to the result.',
      },
      Picture: TopAll,
    },
  ],
}

// ---- part 6 ----

const versionRows = `// + right, - wrong
string v1 = "+++-+-";
string v2 = "+-++-+";`
const versions: Part = {
  title: { az: 'iki versiyanı müqayisə etmək', en: 'comparing two versions' },
  paragraphs: [
    {
      az: 'yeni prompt, yeni model və ya yeni k: hər dəyişiklikdən sonra eyni siyahını yenidən işlət. bir dəfəyə bir şeyi dəyiş, yoxsa nəyin kömək etdiyini bilməyəcəksən.',
      en: 'a new prompt, a new model or a new k: after every change, run the same list again. change one thing at a time, or you won’t know what helped.',
    },
    {
      az: 'yalnız cəmə baxma. bal eyni qala bilər, amma başqa hallar düzəlib, başqaları sınıb. sınan halların siyahısını çap et və onları oxu.',
      en: 'don’t only look at the total. the score can stay the same while some cases got fixed and others broke. print the list of the broken cases and read them.',
    },
    {
      az: 'kiçik fərqə inanma: 10 halda bir hal 10 faiz deməkdir. model də eyni suala hər dəfə bir az başqa cavab verə bilər. siyahını böyüt və eyni versiyanı bir neçə dəfə işlət: fərq adi dəyişkənlikdən böyükdürmü?',
      en: 'don’t trust a small difference: with 10 cases, one case is 10 percent. and a model can answer the same question a little differently every time. make the list longer and run the same version several times: is the difference larger than the usual ups and downs?',
    },
  ],
  who: 'lale',
  tryIt: { az: 'yeni prompt hazırdır. lalə nəyə baxsın?', en: 'the new prompt is ready. what should lalə look at?' },
  choices: [
    {
      label: { az: 'cəmə', en: 'the total' },
      mood: 'calm',
      says: { az: 'dörd, dörd. fərq yoxdur?', en: 'four and four. no difference?' },
      example: csharp(`${versionRows}

Console.WriteLine(v1.Count(c => c == '+'));
Console.WriteLine(v2.Count(c => c == '+'));`, '4\n4'),
      meaning: {
        az: 'cəmlər eynidir. buradan “heç nə dəyişməyib” nəticəsi çıxarmaq səhv olardı: növbəti düyməyə bax. (hər işarə bir haldır, nəticələri biz yazmışıq.)',
        en: 'the totals are the same. it would be wrong to conclude that nothing changed: look at the next button. (every character is one case, we wrote the results.)',
      },
      Picture: SameSum,
    },
    {
      label: { az: 'hər hala ayrıca', en: 'every case' },
      mood: 'shocked',
      says: { az: 'ikisi sınıb! axırıncı dəfə işləyirdi!', en: 'two are broken! they worked last time!' },
      example: csharp(`${versionRows}

for (int i = 0; i < v1.Length; i++)
{
    if (v1[i] == '+' && v2[i] == '-')
    {
        Console.WriteLine($"broken: case {i}");
    }
}`, 'broken: case 1\nbroken: case 4'),
      meaning: {
        az: 'iki hal düzəldi, ikisi sındı (nömrələr 0-dan başlayır). sınanlar allergiya haqqındadırsa, yeni prompt-u buraxmaq olmaz, bal eyni olsa da.',
        en: 'two cases got fixed and two broke (the numbers start at 0). if the broken ones are about allergies, the new prompt must not go out, even with the same score.',
      },
      Picture: CaseByCase,
    },
    {
      label: { az: 'eyni versiyanı üç dəfə', en: 'the same version three times' },
      mood: 'furious',
      says: { az: 'heç nəyə toxunmamışam! niyə dəyişir?!', en: 'i didn’t touch anything! why does it change?!' },
      example: csharp(`// right answers out of 10, same prompt
int[] runs = [7, 9, 8];

Console.WriteLine(runs.Average());
Console.WriteLine(runs.Max() - runs.Min());`, '8\n2'),
      meaning: {
        az: 'eyni prompt 7 də verir, 9 da. deməli yeni versiya 9 alsa, bu hələ yaxşılaşma deyil: adi dəyişkənlik 2-dir. (ədədlər bizim nümunəmizdir.)',
        en: 'the same prompt gives a 7 one time and a 9 another. so if a new version gets a 9, that is no improvement yet: the usual ups and downs are 2. (the numbers are our example.)',
      },
      Picture: ThreeRuns,
    },
  ],
}

// ---- the quiz ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'which-cases', idea: 'dataset',
    question: { az: 'mağazanın köməkçisi üçün eval dataset yığırsan. hansı hallar ən faydalıdır?', en: 'you collect an eval dataset for the assistant of a shop. which cases are the most useful?' },
    options: [
      { az: 'adi suallar, kənar hallar və köhnə səhvlər', en: 'ordinary ones, edge cases and past mistakes' },
      { az: 'modelin indi hamısına düz cavab verdiyi suallar', en: 'questions that the model already answers right, all of them' },
      { az: 'bir sualın yüz dəfə təkrar olunmuş forması', en: 'one single question, copied a hundred times' },
      { az: 'yalnız ən çətin suallar, adiləri yoxlamağa dəyməz', en: 'only the hardest ones, ordinary ones need no checking' },
    ],
    explanation: {
      az: 'siyahı əsl istifadəyə oxşamalıdır, kənar hallar da daxil olmaqla. hamısı onsuz da keçirsə, eval heç nə öyrətmir.',
      en: 'the list should look like real use, edge cases included. if everything passes anyway, the eval teaches you nothing.',
    },
  },
  {
    kind: 'output', id: 'three-checks', idea: 'checks',
    example: csharp(`string got = " Order ";
string want = "order";

string clean = got.Trim().ToLowerInvariant();
Console.WriteLine(got == want);
Console.WriteLine(clean == want);
Console.WriteLine(got.Contains(want));`, 'False\nTrue\nFalse'),
    explanation: {
      az: 'boşluqlar və böyük “O” hərfi `==`-i pozur, təmizlənəndən sonra mətnlər eynidir. `Contains` də böyük hərfi fərqləndirir: “Order”-in içində “order” yoxdur.',
      en: 'the spaces and the capital “O” break `==`, after tidying up the texts are the same. `Contains` also cares about capital letters: there is no “order” inside “Order”.',
    },
  },
  {
    kind: 'choice', id: 'lazy-score', idea: 'accuracy',
    question: { az: '1000 ödənişdən 10-u fırıldaqdır. funksiya hamısına “normal” deyir. accuracy-si neçədir və bu yaxşıdırmı?', en: '10 of 1000 payments are fraud. a feature calls all of them “normal”. what is its accuracy, and is that good?' },
    options: [
      { az: '99%, amma faydasızdır', en: '99%, but it is useless' },
      { az: '99%, bu isə çox yaxşı işlədiyini göstərir', en: '99%, and that shows that it works very well' },
      { az: '0%, çünki axtardığı heç nəyi tapmadı', en: '0%, because it found nothing it was looking for' },
      { az: '1%, çünki ödənişlərin 1%-i fırıldaqdır', en: '1%, because 1% of the payments are fraud' },
    ],
    explanation: {
      az: '990 cavab düzdür: 990 / 1000 = 99%. recall isə sıfırdır.',
      en: '990 answers are right: 990 / 1000 = 99%. but recall is zero.',
    },
  },
  {
    kind: 'output', id: 'both-percents', idea: 'precision-recall',
    example: csharp(`int hit = 6;
int falseAlarm = 2;
int missed = 4;

int first = 100 * hit / (hit + falseAlarm);
int second = 100 * hit / (hit + missed);
Console.WriteLine(first);
Console.WriteLine(second);`, '75\n60'),
    explanation: {
      az: 'birinci precision-dur: 6 / 8 = 75%. ikinci recall-dur: 6 / 10 = 60%.',
      en: 'the first one is precision: 6 / 8 = 75%. the second one is recall: 6 / 10 = 60%.',
    },
  },
  {
    kind: 'choice', id: 'fire-alarm', idea: 'precision-recall',
    question: { az: 'funksiya kameradan yanğını tanıyır. hansı metrika birinci növbədə yüksək olmalıdır?', en: 'a feature spots fires on a camera. which metric has to be high first of all?' },
    options: [
      { az: 'recall, çünki yanğını qaçırmaq olmaz', en: 'recall, because no fire may be missed' },
      { az: 'precision, çünki yalançı həyəcan ümumiyyətlə olmamalıdır', en: 'precision, because there must never be a false alarm' },
      { az: 'accuracy, çünki hər səhvi düzgün ağırlıqla sayır', en: 'accuracy, because it gives every mistake its proper weight' },
      { az: 'fərqi yoxdur, üçü də eyni şeyi ölçür', en: 'it doesn’t matter, all three measure the same thing' },
    ],
    explanation: {
      az: 'bir neçə yalançı həyəcan zəhlə tökür, tapılmayan yanğın isə binanı yandırır.',
      en: 'a few false alarms are annoying, a fire that nobody notices burns down the house.',
    },
  },
  {
    kind: 'choice', id: 'search-or-model', idea: 'search',
    question: { az: 'RAG köməkçisi səhv cavab verdi. hit rate-ə görə düz səhifə ilk 3-ün içində idi və prompt-a düşmüşdü. nəyi yoxlayırsan?', en: 'a RAG assistant gave a wrong answer. the right page was among the first 3 and did get into the prompt. what do you check?' },
    options: [
      { az: 'prompt-u və modelin yazdığı cavabı', en: 'the prompt and what the model wrote' },
      { az: 'embedding modelini, çünki səhifəni tapmayıb', en: 'the embedding model, because it did not find the page' },
      { az: 'k-nı, onu kitabdakı səhifələrin sayına bərabər etməli', en: 'k, it should be as large as the number of pages in the book' },
      { az: 'heç nəyi, hit rate yüksəkdirsə, cavab da düzdür', en: 'nothing, with a high hit rate the answer is right as well' },
    ],
    explanation: {
      az: 'axtarış və cavab ayrı-ayrı ölçülür. düz səhifə modelə çatıbsa, səhv ondan sonradır.',
      en: 'the search and the answer are measured separately. if the right page reached the model, the mistake came after that.',
    },
  },
  {
    kind: 'output', id: 'broken-one', idea: 'versions',
    example: csharp(`string before = "++-+-";
string after  = "+++-+";
int broken = 0;

for (int i = 0; i < before.Length; i++)
{
    if (before[i] == '+' && after[i] == '-')
    {
        broken++;
    }
}
Console.WriteLine(broken);`, '1'),
    explanation: {
      az: 'cəm 3-dən 4-ə qalxıb, amma dördüncü hal əvvəl işləyirdi, indi yox. onu oxumaq lazımdır.',
      en: 'the total went from 3 to 4, but the fourth case used to work and now it doesn’t. somebody should read it.',
    },
  },
  {
    kind: 'choice', id: 'one-more-right', idea: 'versions',
    question: { az: '10 hallıq siyahıda köhnə prompt 7, yenisi 8 düz cavab verdi. hər biri bir dəfə işləyib. nə demək olar?', en: 'on a list of 10 cases the old prompt got 7 right and the new one 8. each ran once. what can you say?' },
    options: [
      { az: 'hələ az şey: fərq cəmi bir haldır', en: 'not much yet: the difference is one case' },
      { az: 'yeni prompt 10% yaxşıdır, onu dərhal buraxmaq olar', en: 'the new prompt is 10% better and can go out right away' },
      { az: 'yeni prompt pisdir, çünki 10-dan 10 almayıb', en: 'the new prompt is bad, because it did not get 10 out of 10' },
      { az: 'iki prompt eynidir, çünki heç biri mükəmməl deyil', en: 'the two prompts are the same, because neither is perfect' },
    ],
    explanation: {
      az: 'model eyni suala hər dəfə bir az başqa cavab verə bilər. bir hal adi dəyişkənlik ola bilər.',
      en: 'a model can answer the same question a little differently every time. one case may be the usual ups and downs.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-eval', idea: 'dataset',
    question: { az: 'eval dataset nədir?', en: 'what is an eval dataset?' },
    options: [
      { az: 'suallar və gözlənilən cavablar', en: 'questions with their expected answers' },
      { az: 'modelin öyrədildiyi bütün mətnlər', en: 'all the texts that the model was trained on' },
      { az: 'istifadəçilərin funksiyaya verdiyi ulduzlar', en: 'the stars that users give to the feature' },
    ],
    explanation: { az: 'hər dəyişiklikdən sonra eyni siyahı yenidən işlədilir.', en: 'the same list runs again after every change.' },
  },
  {
    kind: 'choice', id: 'k-precision-recall', idea: 'precision-recall',
    question: { az: 'precision ilə recall-un fərqi nədir?', en: 'what is the difference between precision and recall?' },
    options: [
      { az: 'biri dediyinin düzlüyüdür, o biri tapdığının payı', en: 'one is how often it is right, the other how much it finds' },
      { az: 'precision sürəti ölçür, recall isə yaddaşın həcmini', en: 'precision measures the speed, recall the size of the memory' },
      { az: 'fərqi yoxdur, ikisi də accuracy-nin başqa adıdır', en: 'there is none, both are other names for accuracy' },
    ],
    explanation: { az: 'precision: dediklərindən neçəsi düzdür. recall: axtarılanlardan neçəsini tapıb.', en: 'precision: how much of what it says is right. recall: how much of what there is it finds.' },
  },
  {
    kind: 'choice', id: 'k-held-out', idea: 'dataset',
    question: { az: 'niyə bir neçə halı kənarda saxlayırıq?', en: 'why do we keep a few cases aside?' },
    options: [
      { az: 'prompt-u yeni suallarda da yoxlamaq üçün', en: 'to test the prompt on new questions as well' },
      { az: 'eval daha tez bitsin və az token işlənsin deyə', en: 'so that the eval ends sooner and uses fewer tokens' },
      { az: 'çünki çətin halları siyahıya yazmaq olmaz', en: 'because hard cases must not be on the list' },
    ],
    explanation: { az: 'prompt-u eyni hallara baxıb düzəldirsənsə, o, məhz onlara uyğunlaşır.', en: 'if you tune a prompt while looking at the same cases, it fits exactly those.' },
  },
  {
    kind: 'choice', id: 'k-two-measures', idea: 'search',
    question: { az: 'niyə RAG-da axtarışı və cavabı ayrı ölçürük?', en: 'why do we measure the search and the answer separately in RAG?' },
    options: [
      { az: 'səhvin hansı hissədə olduğunu bilmək üçün', en: 'to know which part has the mistake' },
      { az: 'çünki ikisini bir proqramda işlətmək mümkün deyil', en: 'because the two can’t run in the same program' },
      { az: 'çünki axtarışın nəticəsini yalnız insan yoxlaya bilər', en: 'because only a person can check the result of a search' },
    ],
    explanation: { az: 'səhifə gəlməyibsə, prompt-u düzəltmək kömək etmir.', en: 'if the page never came, repairing the prompt doesn’t help.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'AI funksiyasını hisslə yox, eyni hallar siyahısı və düzgün seçilmiş ədədlərlə yoxla.',
    en: 'check an AI feature with the same list of cases and the right numbers, not with a feeling.',
  },
  opening: {
    cast: { left: 'samo', behind: 'nergiz', right: 'dolma' },
    Props: TasteProps,
    shots: [
      { seconds: 2, speaker: 'samo', text: { az: 'yeni çayım möhtəşəmdir! hamı bəyənir!', en: 'my new tea is superb! everybody loves it!' }, moods: { samo: 'loving', dolma: 'sleepy' } },
      { seconds: 1.4, speaker: 'nergiz', text: { az: 'hamı kimdir?', en: 'who is everybody?' }, moods: { samo: 'loving', dolma: 'sleepy' } },
      { seconds: 1.6, speaker: 'samo', text: { az: 'mən.', en: 'me.' }, moods: { samo: 'smug', dolma: 'sleepy' } },
      { seconds: 2, speaker: 'nergiz', text: { az: 'altı stəkan. altı nəfər. sayaq.', en: 'six glasses. six people. let’s count.' }, moods: { samo: 'shocked', dolma: 'sleepy' } },
      { seconds: 1.6, speaker: 'dolma', text: { az: 'duzlu.', en: 'salty.' }, moods: { samo: 'crying', nergiz: 'smug', dolma: 'sleepy' } },
    ],
  },
  parts: [dataset, checks, accuracy, precisionRecall, searchEval, versions],
  mistakes: [
    {
      title: { az: 'yalnız accuracy-yə baxmaq', en: 'looking at accuracy only' },
      wrong: csharp(`int right = 95, all = 100;
Console.WriteLine($"{100 * right / all}%");`, '95%'),
      right: csharp(`int hit = 0, missed = 5;
int recall = 100 * hit / (hit + missed);
Console.WriteLine($"recall: {recall}%");`, 'recall: 0%'),
      why: {
        az: 'eyni funksiyadır: 100 mesajdan 5-i allergiya idi, beşi də gözdən qaçıb. 95% gözəl görünür, 0% isə həqiqəti deyir.',
        en: 'it is the same feature: 5 of 100 messages were allergies, and all five were missed. 95% looks lovely, 0% tells the truth.',
      },
    },
    {
      title: { az: 'gözlənilən cavabı modeldən köçürmək', en: 'copying the expected answer from the model' },
      wrong: { language: 'csharp', code: `string answer = await AskAsync(question);
cases.Add(new(question, answer));` },
      right: { language: 'csharp', code: `// a person wrote the second text
cases.Add(new("when do you close?", "22"));` },
      why: {
        az: 'birincidə model özünü özü ilə müqayisə edir və səhvi də “gözlənilən” olur. cavab insandan və ya etibarlı mənbədən gəlməlidir.',
        en: 'in the first one the model is compared with itself, and its mistake becomes “expected”. the answer has to come from a person or a reliable source.',
      },
    },
    {
      title: { az: '`Contains`-ə kor-koranə inanmaq', en: 'trusting `Contains` blindly' },
      wrong: csharp(`string got = "we have no tea";
Console.WriteLine(got.Contains("tea"));`, 'True'),
      right: csharp(`// the feature answers with one word now
string got = "none";
Console.WriteLine(got == "tea");`, 'False'),
      why: {
        az: 'birinci cavab “çay yoxdur” deyir, yoxlama isə “tea” sözünü görüb keçirir. funksiyadan bir söz və ya JSON istəsən, dəqiq müqayisə etmək olar.',
        en: 'the first answer says that there is no tea, but the check sees the word “tea” and lets it pass. ask the feature for one word or for JSON, and you can compare exactly.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'eval dataset: suallar, gözlənilən cavablar və kənar hallar.', en: 'an eval dataset: questions, expected answers and edge cases.' },
      { az: 'kod yoxlaya bilirsə, kod yoxlasın: `==`, təmizləmə, JSON sahəsi.', en: 'if code can check it, let code check it: `==`, tidying up, a JSON field.' },
      { az: 'nadir şeydə accuracy aldadır.', en: 'accuracy misleads when the thing is rare.' },
      { az: 'precision = hit / (hit + yalançı həyəcan). recall = hit / (hit + qaçırılmış).', en: 'precision = hits / (hits + false alarms). recall = hits / (hits + misses).' },
      { az: 'RAG-da əvvəl soruş: düz səhifə ilk k-nın içində idimi?', en: 'in RAG ask first: was the right page among the first k?' },
      { az: 'versiyaları hal-hal müqayisə et, sınanları oxu.', en: 'compare versions case by case and read the broken ones.' },
      { az: 'kiçik fərq təsadüf ola bilər: təkrar işlət.', en: 'a small difference may be chance: run it again.' },
    ],
  },
  game: {
    kind: 'bug',
    task: {
      az: 'funksiya 6 allergiyadan 3-ünü tapıb, bir dəfə də nahaq həyəcan qaldırıb. recall 50 olmalıdır, kod isə 75 yazır. hansı sətir səhv ədədə bölür?',
      en: 'a feature found 3 of 6 allergies and raised one false alarm. recall should be 50, but the code prints 75. which line divides by the wrong number?',
    },
    example: csharp(`int hit = 3;
int falseAlarm = 1;
int missed = 3;
int found = hit + falseAlarm;
int all = hit + missed;
int recall = 100 * hit / found;
Console.WriteLine($"recall: {recall}%");`, 'recall: 75%'),
    bugLine: 6,
    explanation: {
      az: 'recall bütün əsl allergiyalara bölünür, yəni `all`-a. `found`-a bölsən, precision alınır.',
      en: 'recall divides by all the real allergies, so by `all`. dividing by `found` gives you precision.',
    },
    fixed: csharp(`int hit = 3;
int missed = 3;
int all = hit + missed;
int recall = 100 * hit / all;
Console.WriteLine($"recall: {recall}%");`, 'recall: 50%'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Claude docs: define success criteria and build evaluations', url: 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests' },
    { title: 'OpenAI docs: evaluation best practices', url: 'https://developers.openai.com/api/docs/guides/evaluation-best-practices' },
    { title: 'Google: accuracy, precision, recall', url: 'https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall' },
    { title: 'Microsoft Learn: the Microsoft.Extensions.AI.Evaluation libraries', url: 'https://learn.microsoft.com/en-us/dotnet/ai/evaluation/libraries' },
  ],
}
