import type { Lesson, LocalizedText, Part, Question } from '../../types'
import { csharp, piece } from '../../ai-apps-with-dotnet/fakeModel'
import { withBoth, withCosine, withCount, cosineMethod, countMethod } from '../teaSearch'
import {
  ExactNumber, FoundNothing, FoundTea, FoundTooMuch, HalfShared, HotDrink, MenuNumbers, MenuProps, NearestAnyway, NoArrow, NothingShared,
  OppositesNear, RealModel, SugarTea, TeaSugar, TwiceAsLong, TwoMaps, UnderTheLine, WarmFirst,
} from './pictures'

const same = (both: string): LocalizedText => ({ az: both, en: both })

// ---- part 1 ----

const findLetters = (wish: string) => `string[] menu =
    ["black tea", "spiced milk", "ice cream"];
string wish = "${wish}";

var found = menu
    .Where(dish => dish.Contains(wish))
    .ToList();
Console.WriteLine($"found: {found.Count}");
foreach (string dish in found)
{
    Console.WriteLine(dish);
}`

const letters: Part = {
  title: { az: 'adi axtarış hərflərə baxır', en: 'ordinary search looks at letters' },
  paragraphs: [
    {
      az: '`Contains` və SQL-dəki `LIKE` bir şeyə baxır: bu hərflər mətndə varmı? mənadan xəbərləri yoxdur.',
      en: '`Contains`, and `LIKE` in SQL, check one thing: are these letters in the text? they know nothing about the meaning.',
    },
    {
      az: 'ona görə iki cür yanılırlar. eyni şeyi başqa sözlə desən, tapmırlar. hərflər təsadüfən uyğun gəlsə, lazımsız şeyi də tapırlar.',
      en: 'so they go wrong in two ways. say the same thing in other words, and they find nothing. if the letters match by accident, they also find what nobody wanted.',
    },
    {
      az: 'semantik axtarış mənaya görə axtarışdır. bu dərsdə onu hissə-hissə quracağıq.',
      en: 'semantic search is search by meaning. in this lesson we build it piece by piece.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud menyuda qonağın dediyi hərfləri axtarır. qonaq nə desin?', en: 'noxud searches the menu for the letters the guest says. what does the guest say?' },
  choices: [
    {
      label: same('tea'),
      mood: 'happy',
      says: { az: 'var! hərf-hərf var!', en: 'got it! letter by letter!' },
      example: csharp(findLetters('tea'), 'found: 1\nblack tea'),
      meaning: {
        az: 'qonaq menyudakı sözün özünü dedi. belə hallarda adi axtarış sürətli və dəqiqdir. (`Where` şərtə uyğun olanları saxlayır, `ToList` onları siyahıya yığır.)',
        en: 'the guest used the very word on the menu. in such cases ordinary search is fast and exact. (`Where` keeps the items that fit the condition, `ToList` puts them into a list.)',
      },
      Picture: FoundTea,
    },
    {
      label: same('something warm'),
      mood: 'crying',
      says: { az: 'isti heç nə yoxdur… çayı iç, soyuyur.', en: 'we have nothing warm… drink your tea, it’s getting cold.' },
      example: csharp(findLetters('something warm'), 'found: 0'),
      meaning: {
        az: 'çay istidir, amma menyuda “warm” yazılmayıb. insan bunu dərhal anlayır, hərf müqayisəsi isə yox.',
        en: 'tea is warm, but the word “warm” is not on the menu. a person gets it at once, a comparison of letters doesn’t.',
      },
      Picture: FoundNothing,
    },
    {
      label: same('ice'),
      mood: 'shocked',
      says: { az: 'buz istədiniz, buyurun: ədviyyatlı süd!', en: 'you asked for ice? here is your spiced milk!' },
      example: csharp(findLetters('ice'), 'found: 2\nspiced milk\nice cream'),
      meaning: {
        az: '“spiced” (ədviyyatlı) sözünün içində də `ice` hərfləri var. hərflər uyğundur, məna isə yox.',
        en: 'the letters `ice` are inside “spiced” too. the letters match, the meaning doesn’t.',
      },
      Picture: FoundTooMuch,
    },
  ],
}

// ---- part 2 ----

const countWords = (text: string) => `string[] words =
    ["tea", "sugar", "warm", "milk"];

double[] vector =
    Count("${text}", words);
Console.WriteLine(string.Join(" ", vector));`
const firstCount = countWords('tea with sugar') + '\n\n' + countMethod

const realModelFile = `#:package Microsoft.Extensions.AI@11.1.0
#:property PublishAot=false
using Microsoft.Extensions.AI;

static async Task ShowAsync(
    IEmbeddingGenerator<string, Embedding<float>>
        generator)
{
    ReadOnlyMemory<float> vector =
        await generator.GenerateVectorAsync(
            "a hot drink");
    Console.WriteLine(vector.Length);
}
`
const realModelShown = realModelFile.slice(realModelFile.indexOf('static async')).trimEnd()

const vectors: Part = {
  title: { az: 'mətn vektora çevrilir', en: 'a text becomes a vector' },
  paragraphs: [
    {
      az: 'vektor ədədlərin sıralı siyahısıdır, C#-da adi array. mətnin mənasını göstərən vektora embedding deyilir. bunu “LLM necə işləyir: token, embedding və kontekst” dərsində xəritədəki yerə bənzətmişdik.',
      en: 'a vector is an ordered list of numbers, in C# an ordinary array. a vector that stands for the meaning of a text is called an embedding. in “how LLMs work: tokens, embeddings, and context” we compared it to a place on a map.',
    },
    {
      az: 'əsl embedding-i ayrıca model hazırlayır, bunun üçün isə açar və ya öz kompüterində işləyən model lazımdır. burada özümüz sadə bir üsul yazdıq: dörd sözün hər biri mətndə neçə dəfə keçir? bu, həqiqətən işləyir, amma yalnız siyahıdakı sözləri tanıyır.',
      en: 'a real embedding comes from a model of its own, and that takes a key or a model that runs on your computer. here we wrote a simple method ourselves: how often does each of four words appear in the text? it really runs, but it only knows the words on its list.',
    },
    {
      az: 'əsl model isə çoxlu mətndən öyrənib. “hot” və “warm” ayrı sözlərdir, amma o, belə sözləri adətən yaxın yerlərə qoyur. ədədləri də çoxdur: OpenAI-ın `text-embedding-3-small` modelində standart olaraq 1536.',
      en: 'a real model has learned from a lot of text. “hot” and “warm” are different words, but it usually puts such words in nearby places. it also has far more numbers: 1536 by default for `text-embedding-3-small` from OpenAI.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz mətni ədədlərə çevirir. hansı mətni verək?', en: 'nərgiz turns a text into numbers. which text do we hand over?' },
  choices: [
    {
      label: same('tea with sugar'),
      mood: 'calm',
      says: { az: 'bir, bir, sıfır, sıfır. aydındır.', en: 'one, one, zero, zero. clear.' },
      example: csharp(firstCount, '1 1 0 0'),
      meaning: {
        az: 'hər yer bir sözündür: 1 dəfə tea, 1 dəfə sugar. “with” siyahıda yoxdur, atıldı. `Split` mətni sözlərə bölür, `Array.IndexOf` sözün yerini verir, tapmasa -1.',
        en: 'every place belongs to one word: tea once, sugar once. “with” is not on the list and was dropped. `Split` cuts the text into words, `Array.IndexOf` gives the place of a word, or -1 if it is not there.',
      },
      Picture: TeaSugar,
    },
    {
      label: same('sugar with tea'),
      mood: 'smug',
      says: { az: 'çay içində şəkər, şəkər içində çay. mənə birdir.', en: 'sugar in tea, tea in sugar. all the same to me.' },
      example: withCount(countWords('sugar with tea'), '1 1 0 0'),
      meaning: {
        az: 'eyni vektor: saymaq sözlərin sırasını itirir. əsl model bütün cümləni oxuyur, sıra da ona təsir edir.',
        en: 'the same vector: counting loses the order of the words. a real model reads the whole sentence, and the order matters to it.',
      },
      Picture: SugarTea,
    },
    {
      label: same('a hot drink'),
      mood: 'shocked',
      says: { az: 'dörd sıfır. məndə heç nə yoxdur.', en: 'four zeros. i have nothing.' },
      example: withCount(countWords('a hot drink'), '0 0 0 0'),
      meaning: {
        az: 'siyahıda “warm” var, “hot” yoxdur, ona görə üsulumuz bu mətnin mənasını tamam itirdi. saymağın əsl modeldən ən böyük fərqi budur.',
        en: '“warm” is on the list and “hot” is not, so our method lost the meaning of this text completely. this is the biggest difference from a real model.',
      },
      Picture: HotDrink,
    },
    {
      label: { az: 'əsl model ilə', en: 'with a real model' },
      mood: 'calm',
      says: { az: 'bunu mən saya bilmərəm. ora açar lazımdır.', en: 'i can’t count that. it takes a key.' },
      example: piece(realModelFile, realModelShown),
      meaning: {
        az: '`IEmbeddingGenerator` .NET-də müxtəlif şirkətlərin embedding modelləri üçün ümumi interfeysdir, `float` isə `double` kimi kəsr ədəddir, yalnız az yer tutur. kod kompilyasiya olunur, amma onu işlətməmişik: burada açar yoxdur. ona görə nəticə də yazmırıq.',
        en: '`IEmbeddingGenerator` is the common .NET interface for the embedding models of different companies, and a `float` is a number with decimals like `double` that takes less room. this code compiles, but we have not run it: there is no key here. so we don’t show a result either.',
      },
      Picture: RealModel,
    },
  ],
}

// ---- part 3 ----

const compare = (a: string, b: string) => `double[] a = [${a}];
double[] b = [${b}];

Console.WriteLine($"{Cosine(a, b):F2}");`
const cosineShown = compare('1, 1, 0', '2, 2, 0') + '\n\n' + cosineMethod

const cosine: Part = {
  title: { az: 'cosine similarity: iki ox nə qədər eyni yerə baxır?', en: 'cosine similarity: do two arrows point the same way?' },
  paragraphs: [
    {
      az: 'vektoru sıfırdan çıxan ox kimi təsəvvür et. cosine similarity iki oxun arasındakı bucağa baxır: 1 eyni istiqamət deməkdir, 0 isə düz bucaq, yəni oxşarlıq yoxdur. mənfi ədəd də mümkündür, əks istiqamət üçün.',
      en: 'think of a vector as an arrow that starts at zero. cosine similarity looks at the angle between two arrows: 1 means the same direction, 0 means a right angle, so nothing alike. it can be negative too, for opposite directions.',
    },
    {
      az: 'hesab belədir: eyni yerdəki ədədləri vur və topla, sonra oxların uzunluğuna böl. bölmə uzunluğun təsirini götürür, ona görə uzun mətn uzun olduğuna görə qalib gəlmir.',
      en: 'the calculation: multiply the numbers that stand in the same place, add them up, then divide by the lengths of the arrows. the division takes the length out, so a long text doesn’t win for being long.',
    },
    {
      az: 'hamısı sıfır olan vektorun istiqaməti yoxdur. onda sıfırı sıfıra bölürük və `NaN` (ədəd deyil) alınır.',
      en: 'a vector of zeros has no direction. then we divide zero by zero and get `NaN`, “not a number”.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə iki oxu tutuşdurur. ədədlər sözlərin sayıdır.', en: 'lalə compares two arrows. the numbers are word counts.' },
  choices: [
    {
      label: { az: 'eyni, amma iki dəfə uzun', en: 'the same, but twice as long' },
      mood: 'happy',
      says: { az: 'biri qısa danışır, biri uzun. dedikləri birdir.', en: 'one is brief, one goes on and on. both say the same.' },
      example: csharp(cosineShown, '1.00'),
      meaning: {
        az: 'uzunluq fərqlidir, istiqamət eynidir, nəticə 1.00. `Math.Sqrt` kvadrat kökdür, `:F2` nöqtədən sonra iki rəqəm göstərir. .NET-də bunun hazırı var: `TensorPrimitives.CosineSimilarity` (`System.Numerics.Tensors` paketində).',
        en: 'the lengths differ, the direction is the same, the result is 1.00. `Math.Sqrt` is the square root, `:F2` shows two digits after the point. .NET has a ready-made one: `TensorPrimitives.CosineSimilarity` (in the package `System.Numerics.Tensors`).',
      },
      Picture: TwiceAsLong,
    },
    {
      label: { az: 'yarısı ortaqdır', en: 'half of it is shared' },
      mood: 'calm',
      says: { az: 'çayda razıyıq, qalanında yox.', en: 'we agree on the tea. not on the rest.' },
      example: withCosine(compare('1, 1, 0', '1, 0, 1'), '0.50'),
      meaning: {
        az: 'yalnız birinci yerdə ikisi də 1-dir. cəm 1, uzunluqların hasili 2, nəticə 0.50.',
        en: 'only in the first place both have a 1. the sum is 1, the product of the lengths is 2, the result is 0.50.',
      },
      Picture: HalfShared,
    },
    {
      label: { az: 'ortaq heç nə yoxdur', en: 'nothing is shared' },
      mood: 'furious',
      says: { az: 'bunların söhbəti tutmayacaq.', en: 'these two will have nothing to talk about.' },
      example: withCosine(compare('1, 1, 0', '0, 0, 1'), '0.00'),
      meaning: {
        az: 'hər hasil sıfırdır, deməli cəm də. şəkildə oxlar düz bucaq altında durur.',
        en: 'every product is zero, and so is the sum. in the picture the arrows stand at a right angle.',
      },
      Picture: NothingShared,
    },
    {
      label: { az: 'hamısı sıfır', en: 'all zeros' },
      mood: 'shocked',
      says: { az: 'bu ox hanı?!', en: 'where is the arrow?!' },
      example: withCosine(compare('1, 1, 0', '0, 0, 0'), 'NaN'),
      meaning: {
        az: 'istiqamətsiz ox heç nə ilə tutuşdurulmur. `double`-da sıfırı sıfıra böləndə xəta çıxmır, səssizcə `NaN` alınır, ona görə boş mətni əvvəlcədən yoxla.',
        en: 'an arrow without a direction can’t be compared. with `double`, zero divided by zero throws no error, it quietly gives `NaN`. so check for empty texts first.',
      },
      Picture: NoArrow,
    },
  ],
}

// ---- part 4 ----

const menuLines = `Dish[] menu =
[
    // warm, sweet, wifi: we made them up
    new("tea", [9, 1, 0]),
    new("cocoa", [8, 7, 0]),
    new("ice cream", [0, 9, 0]),
];`
const dishRecord = '\n\nrecord Dish(string Name, double[] Numbers);'
const ranked = (wish: string, words: string) => `// "${words}"
double[] wish = [${wish}];

var nearest = menu
    .OrderByDescending(dish =>
        Cosine(wish, dish.Numbers))
    .Take(2);
foreach (var dish in nearest)
{
    double score = Cosine(wish, dish.Numbers);
    Console.WriteLine($"{score:F2} {dish.Name}");
}`
const limited = `// "what is the wifi password?"
double[] wish = [0, 1, 9];

var nearest = menu
    .Where(dish =>
        Cosine(wish, dish.Numbers) >= 0.7)
    .ToList();
if (nearest.Count == 0)
{
    Console.WriteLine("nothing fits");
}`
const search = (shown: string, prints: string) =>
  csharp(`${menuLines}\n\n${shown}\n\n${cosineMethod}${dishRecord}`, prints, shown)
const menuShown = `${menuLines}

var tea = menu[0];
var cocoa = menu[1];
double score =
    Cosine(tea.Numbers, cocoa.Numbers);
Console.WriteLine($"{score:F2}");`

const nearest: Part = {
  title: { az: 'axtarış: ən yaxın olanlar', en: 'the search: whoever is nearest' },
  paragraphs: [
    {
      az: 'indi hər şey bir yerə yığılır. menyudakı hər yemək üçün vektor bir dəfə hazırlanıb saxlanır. qonaq nəsə deyəndə onun sözü də eyni modellə vektora çevrilir, sonra hamısı ilə tutuşdurulur və ən yaxınları götürülür.',
      en: 'now everything comes together. the vector of every dish on the menu is made once and stored. when a guest says something, those words are turned into a vector by the same model, then compared with all the others, and the nearest are taken.',
    },
    {
      az: 'neçə nəticə götürdüyünə top k deyilir: k = 2 iki nəticə deməkdir. bizim menyunun ədədlərini əllə yazmışıq, modeldən gəlmir. hər vektorda üç ədəd var: nə qədər isti, nə qədər şirin, nə qədər internetlə bağlı.',
      en: 'how many results you take is called top k: k = 2 means two results. the numbers of our menu are hand-made and don’t come from a model. every vector has three numbers: how warm, how sweet, how much about the internet.',
    },
    {
      az: 'diqqət: “ən yaxın” həmişə var, heç nə uyğun gəlməsə də. ona görə çox vaxt hədd də qoyulur: oxşarlıq bundan azdırsa, “tapılmadı” de. həddi öz mətnlərinlə yoxlayıb seç, hər modeldə başqadır.',
      en: 'careful: there is always a “nearest”, even if nothing fits. so people often add a limit: below this similarity, say “nothing found”. choose the limit by testing with your own texts, it is different for every model.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo ən yaxın olanı süzür. nəyi tutuşduraq?', en: 'samo pours whatever is nearest. what do we compare?' },
  choices: [
    {
      label: { az: 'çayla kakaonu', en: 'tea with cocoa' },
      mood: 'happy',
      says: { az: 'qohumdurlar. mən istini tanıyıram.', en: 'they are cousins. i know warm when i see it.' },
      example: csharp(`${menuShown}\n\n${cosineMethod}${dishRecord}`, '0.82', menuShown),
      meaning: {
        az: 'menyunun ədədləri budur. ikisi də istidir, amma kakao xeyli şirindir, ona görə 1.00 yox, 0.82. `record Dish` adı və ədədləri bir yerdə saxlayan qısa class-dır.',
        en: 'these are the numbers of the menu. both are warm, but cocoa is much sweeter, so it is 0.82 and not 1.00. `record Dish` is a short class that keeps a name and its numbers together.',
      },
      Picture: MenuNumbers,
    },
    {
      label: { az: '“isti bir şey”', en: '“something warm”' },
      mood: 'loving',
      says: { az: 'çay! birinci mən! həmişə mən!', en: 'tea! first place! always me!' },
      example: search(ranked('9, 1, 0', 'something warm'), '1.00 tea\n0.82 cocoa'),
      meaning: {
        az: 'birinci hissədə tapılmayan sorğu indi çayı tapdı, menyuda “warm” sözü olmasa da. (qonağın sözünə ədədləri də biz vermişik.) `OrderByDescending` böyükdən kiçiyə düzür, `Take(2)` ilk ikisini götürür.',
        en: 'the wish that found nothing in part 1 now finds tea, although “warm” is not written on the menu. (we gave the wish its numbers too.) `OrderByDescending` sorts from large to small, `Take(2)` takes the first two.',
      },
      Picture: WarmFirst,
    },
    {
      label: { az: '“wifi parolu nədir?”', en: '“what is the wifi password?”' },
      mood: 'shocked',
      says: { az: 'parol… dondurmadır?', en: 'the password is… ice cream?' },
      example: search(ranked('0, 1, 9', 'what is the wifi password?'), '0.11 ice cream\n0.07 cocoa'),
      meaning: {
        az: 'heç biri uyğun deyil, amma `Take(2)` yenə iki nəticə verdi. sıranın birincisi olmaq yaxşı cavab olmaq demək deyil: ədədə də bax.',
        en: 'nothing fits, but `Take(2)` still returned two results. being first in the row does not make it a good answer: look at the number too.',
      },
      Picture: NearestAnyway,
    },
    {
      label: { az: 'eyni sual, hədd ilə', en: 'the same question with a limit' },
      mood: 'calm',
      says: { az: 'məndə yoxdur. açıq deyirəm.', en: 'i don’t have that. and i say so.' },
      example: search(limited, 'nothing fits'),
      meaning: {
        az: '0.7 bu üç yemək üçün seçdiyimiz həddir, qayda deyil. həddi çox qaldırsan, düzgün nəticələr də itər.',
        en: '0.7 is the limit we picked for these three dishes, not a rule. set it too high, and you lose good results as well.',
      },
      Picture: UnderTheLine,
    },
  ],
}

// ---- part 5 ----

const opposites = `string[] words =
    ["tea", "with", "no", "sugar"];

double[] a = Count("tea with sugar", words);
double[] b = Count("tea no sugar", words);
Console.WriteLine($"{Cosine(a, b):F2}");`
const twoModels = `string[] ours = ["tea", "sugar"];
string[] theirs = ["sugar", "tea"];

double[] a = Count("tea", ours);
double[] b = Count("tea", theirs);
Console.WriteLine($"{Cosine(a, b):F2}");`
const exact = `string[] notes =
[
    "order 1407: two teas",
    "order 1470: one cake",
];
foreach (string note in notes)
{
    if (note.Contains("1407"))
    {
        Console.WriteLine(note);
    }
}`

const limits: Part = {
  title: { az: 'yaxın olmaq doğru olmaq deyil', en: 'near does not mean right' },
  paragraphs: [
    {
      az: 'yaxın vektor “eyni mövzudadır” deməkdir, “eyni şeyi deyir” yox. “şəkərli çay” və “şəkərsiz çay” mövzuca qonşudur, qonaq üçün isə əksdir. əsl modellə də belə cütləri özün yoxla.',
      en: 'a near vector means “about the same thing”, not “says the same thing”. tea with sugar and tea without sugar are neighbours by topic and opposites for the guest. test such pairs with a real model too.',
    },
    {
      az: 'adətən hər modelin öz xəritəsi var. modeli hazırlayan şirkət “bunlar uyğundur” deməyibsə, iki müxtəlif modelin vektorları tutuşdurulmur, ölçüləri eyni olsa belə. modeli dəyişəndə bütün saxlanmış mətnlərin vektorunu yenidən hazırla.',
      en: 'usually every model has a map of its own. unless their maker says that they fit together, vectors of two different models can’t be compared, even if they have the same size. when you change the model, make the vectors of all stored texts again.',
    },
    {
      az: 'sifariş nömrəsi, kod və ya ad kimi dəqiq sözlərdə adi axtarış çox vaxt daha yaxşıdır, embedding belə dəqiq uyğunluğu buraxa bilər. bir çox sistem ikisini birləşdirir, buna hybrid search deyilir.',
      en: 'for exact words like an order number, a code or a name, ordinary search is often better, and embeddings can miss such an exact match. many systems combine the two, and that is called hybrid search.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran ədədlərə inanmır. nəyi yoxlasın?', en: 'kamran doesn’t trust the numbers. what should be checked?' },
  choices: [
    {
      label: { az: 'şəkərli və şəkərsiz', en: 'with sugar and no sugar' },
      mood: 'shocked',
      says: { az: 'əkizdirlər? biri yalan danışır!', en: 'twins, are they? one of them is lying!' },
      example: withBoth(opposites, '0.67'),
      meaning: {
        az: 'üç sözdən ikisi ortaqdır, ona görə 0.67 alındı. bizim üsul “no” sözünün hər şeyi çevirdiyini bilmir.',
        en: 'two of the three words are shared, so the result is 0.67. our method has no idea that the word “no” turns everything around.',
      },
      Picture: OppositesNear,
    },
    {
      label: { az: 'iki müxtəlif xəritə', en: 'two different maps' },
      mood: 'furious',
      says: { az: 'eyni çay, amma biri birini tanımır? şübhəlidir.', en: 'the same tea, and they don’t know each other? suspicious.' },
      example: withBoth(twoModels, '0.00'),
      meaning: {
        az: 'mətn eynidir: “tea”. amma birinci siyahıda çay birinci yerdədir, ikincidə ikinci. xəta çıxmadı, nəticə isə mənasızdır. iki modelin vektorlarını qarışdıranda da belə olur.',
        en: 'the text is the same: “tea”. but tea has the first place on one list and the second place on the other. there was no error, and the result means nothing. mixing the vectors of two models goes wrong in the same way.',
      },
      Picture: TwoMaps,
    },
    {
      label: { az: '1407 nömrəli sifariş', en: 'order 1407' },
      mood: 'smug',
      says: { az: 'nömrə nömrədir. məna axtarmıram.', en: 'a number is a number. i am not looking for meaning.' },
      example: csharp(exact, 'order 1407: two teas'),
      meaning: {
        az: '1407 ilə 1470 mövzuca eynidir: ikisi də sifarişdir. bizə isə məhz biri lazımdır, onu `Contains` və ya `WHERE id = 1407` dəqiq tapır.',
        en: '1407 and 1470 are the same topic: both are orders. but we need exactly one of them, and `Contains` or `WHERE id = 1407` finds just that one.',
      },
      Picture: ExactNumber,
    },
  ],
}

// ---- the quiz ----

const quiz: Question[] = [
  {
    kind: 'output', id: 'cake-letters', idea: 'letters',
    example: csharp(`string[] shelf =
    ["pancake", "cake", "sweet pie"];
int found = shelf
    .Count(box => box.Contains("cake"));
Console.WriteLine(found);`, '2'),
    explanation: {
      az: '`Contains` hərflərə baxır, “pancake” sözünün içində də `cake` var. şirin piroq isə mənaca yaxındır, amma hərfləri başqadır. (`Count` şərtə uyğun olanları sayır.)',
      en: '`Contains` looks at letters, and `cake` is inside “pancake” too. the sweet pie is close in meaning, but its letters are different. (`Count` counts the items that fit the condition.)',
    },
  },
  {
    kind: 'output', id: 'count-milk', idea: 'vectors',
    example: withCount(`string[] words = ["cake", "milk", "tea"];
double[] vector =
    Count("milk and tea and milk", words);
Console.WriteLine(string.Join(" ", vector));`, '0 2 1'),
    explanation: {
      az: 'yerlər `words` siyahısının sırası ilədir: cake 0, milk 2, tea 1. “and” siyahıda yoxdur.',
      en: 'the places follow the order of the list `words`: cake 0, milk 2, tea 1. “and” is not on the list.',
    },
  },
  {
    kind: 'choice', id: 'longer-text', idea: 'cosine',
    question: { az: '`[3, 1]` və `[6, 2]` vektorlarının cosine similarity-si nədir?', en: 'what is the cosine similarity of the vectors `[3, 1]` and `[6, 2]`?' },
    options: [
      { az: '1, çünki istiqamət eynidir', en: '1, because the direction is the same' },
      { az: '2, çünki ikinci iki dəfə böyükdür', en: '2, because the second is twice as large' },
      { az: '0.5, çünki birinci ikincinin yarısıdır', en: '0.5, because the first is half of the second' },
      { az: '0, çünki heç bir ədəd eyni deyil', en: '0, because no number is the same' },
    ],
    explanation: {
      az: 'bütün ədədlər eyni dəfə böyüyüb, ona görə ox uzanır, amma dönmür. cosine similarity yalnız istiqamətə baxır.',
      en: 'all the numbers grew by the same factor, so the arrow gets longer but doesn’t turn. cosine similarity only looks at the direction.',
    },
  },
  {
    kind: 'output', id: 'no-overlap', idea: 'cosine',
    example: withCosine(`double[] lemon = [0, 4, 0];
double[] bread = [2, 0, 5];
Console.WriteLine(Cosine(lemon, bread));`, '0'),
    explanation: {
      az: 'hər yerdə ədədlərdən biri sıfırdır, hasillərin cəmi də 0. ortaq heç nə yoxdur.',
      en: 'in every place one of the two numbers is zero, so the sum of the products is 0. they have nothing in common.',
    },
  },
  {
    kind: 'choice', id: 'always-nearest', idea: 'search',
    question: { az: 'kitab axtarışı heç vaxt “tapılmadı” demir: “təyyarə təmiri” yazanda da üç yemək kitabı çıxır. niyə?', en: 'the book search never says “nothing found”: even for “repairing planes” it shows three cookbooks. why?' },
    options: [
      { az: 'ən yaxın üç kitabı götürür, oxşarlığa hədd qoyulmayıb', en: 'it takes the three nearest books, with no limit for the similarity' },
      { az: 'model təyyarə sözünü yemək sözü kimi öyrənib', en: 'the model has learned that a plane is a kind of food' },
      { az: 'vektorlar xarab olub, kitabları yenidən yükləmək lazımdır', en: 'the vectors are broken, and the books must be loaded again' },
      { az: 'cosine similarity həmişə 1 verir, bütün kitablar eynidir', en: 'cosine similarity always gives 1, so all books are the same' },
    ],
    explanation: {
      az: 'top k həmişə k nəticə verir, nə qədər uzaq olsalar da. hədd qoysan, uyğun olmayanlar düşür.',
      en: 'top k always gives k results, however far away they are. a limit drops the ones that don’t fit.',
    },
  },
  {
    kind: 'choice', id: 'new-model', idea: 'models',
    question: { az: 'komanda daha yeni embedding modelinə keçdi, amma köhnə vektorları saxladı. sorğular yeni modellə çevrilir. nə baş verər?', en: 'a team moves to a newer embedding model but keeps the old vectors. the wishes go through the new model. what happens?' },
    options: [
      { az: 'nəticələr mənasız olar, bütün mətnləri yenidən çevirmək lazımdır', en: 'the results make no sense, and all texts have to be embedded again' },
      { az: 'axtarış daha yaxşı olar, çünki yeni model köhnə vektorları düzəldir', en: 'the search gets better, because the new model repairs the old vectors' },
      { az: 'heç nə dəyişməz, çünki mətnlərin mənası eyni qalıb', en: 'nothing changes, because the meaning of the texts is still the same' },
      { az: 'yalnız yeni əlavə olunan mətnlər tapılmaz, köhnələr tapılar', en: 'only new texts are not found any more, the old ones still are' },
    ],
    explanation: {
      az: 'adətən hər modelin öz xəritəsi var. iki ayrı xəritənin yerləri tutuşdurulmur.',
      en: 'every model has a map of its own. places on two different maps can’t be compared.',
    },
  },
  {
    kind: 'choice', id: 'open-closed', idea: 'limits',
    question: { az: '“mağaza bazar günü açıqdır” və “mağaza bazar günü bağlıdır” cümlələrinin vektorları çox yaxın çıxdı. bundan nə çıxır?', en: 'the vectors of “the shop is open on sunday” and “the shop is closed on sunday” turn out very close. what does that tell you?' },
    options: [
      { az: 'mövzuları eynidir, hansının doğru olduğunu isə bu ədəd demir', en: 'they are about the same thing, but the number doesn’t say which one is true' },
      { az: 'iki cümlə eyni şeyi deyir, birini silmək olar', en: 'the two sentences say the same, so one of them can be deleted' },
      { az: 'embedding modeli xarabdır, əks mənalar həmişə 0 verməlidir', en: 'the embedding model is broken, opposites must always give 0' },
      { az: 'cümlələr eyni uzunluqdadır, ədəd yalnız bunu göstərir', en: 'the sentences have the same length, and that is all the number shows' },
    ],
    explanation: {
      az: 'yaxınlıq mövzu haqqındadır. əks fikirlər də eyni mövzuda olur, ona görə tapılan mətni oxumaq lazımdır.',
      en: 'closeness is about the topic. opposite statements can share a topic, so the text that was found still has to be read.',
    },
  },
  {
    kind: 'choice', id: 'code-search', idea: 'limits',
    question: { az: 'dəstək saytında “E-4021” xəta kodunu yazırsan. hansı axtarış məhz bu kodu ən etibarlı tapar?', en: 'on a support page you type the error code “E-4021”. which search is most reliable for exactly this code?' },
    options: [
      { az: 'hərfləri dəqiq tutuşduran adi axtarış', en: 'ordinary search that compares the exact letters' },
      { az: 'yalnız vektorla axtarış, çünki mənanı bilir', en: 'only the search with vectors, because it knows the meaning' },
      { az: 'k-sı daha böyük olan vektor axtarışı', en: 'a search with vectors and a larger k' },
      { az: 'həddi sıfır olan vektor axtarışı', en: 'a search with vectors and a limit of zero' },
    ],
    explanation: {
      az: 'kodda mənadan çox dəqiq uyğunluq vacibdir. suallar üçün vektor, kodlar üçün hərflər: ikisini birləşdirəndə hybrid search alınır.',
      en: 'with a code the exact match counts more than the meaning. vectors for questions, letters for codes: together they make a hybrid search.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-embedding-vector', idea: 'vectors',
    question: { az: 'mətnin embedding-i nədir?', en: 'what is the embedding of a text?' },
    options: [
      { az: 'mənasını göstərən ədədlər siyahısı', en: 'a list of numbers that stands for its meaning' },
      { az: 'yerə qənaət üçün sıxılmış mətn', en: 'the text, packed to save space' },
      { az: 'mətndəki hərflərin sıra nömrələri', en: 'the numbers of the letters in the text' },
    ],
    explanation: { az: 'onu embedding modeli hazırlayır, yaxın mənalar yaxın vektorlar alır.', en: 'an embedding model makes it, and similar meanings get nearby vectors.' },
  },
  {
    kind: 'choice', id: 'k-semantic', idea: 'search',
    question: { az: 'semantik axtarış adi axtarışdan nə ilə fərqlənir?', en: 'how is semantic search different from ordinary search?' },
    options: [
      { az: 'hərfləri yox, mənanın yaxınlığını tutuşdurur', en: 'it compares how close the meanings are, not the letters' },
      { az: 'eyni hərfləri axtarır, amma daha sürətli', en: 'it looks for the same letters, only faster' },
      { az: 'yalnız düz cavabları göstərir, səhvləri yox', en: 'it only shows true answers and no wrong ones' },
    ],
    explanation: { az: 'sözlər başqa olsa da tapır, amma doğruluğa zəmanət vermir.', en: 'it finds things said in other words, but it does not guarantee that they are true.' },
  },
  {
    kind: 'choice', id: 'k-same-model', idea: 'models',
    question: { az: 'niyə sorğunu və saxlanmış mətnləri eyni model çevirməlidir?', en: 'why must the same model embed the question and the stored texts?' },
    options: [
      { az: 'hər modelin xəritəsi başqadır, yerlər uyğun gəlməz', en: 'every model has its own map, and the places would not match' },
      { az: 'iki model eyni açarla işləyə bilmir', en: 'two models can’t be used with the same key' },
      { az: 'ikinci model mətnləri oxuyub dəyişər', en: 'the second model would read the texts and change them' },
    ],
    explanation: { az: 'müxtəlif modellərin vektorları arasındakı ədəd adətən heç nə demir.', en: 'a number between vectors of different models usually says nothing.' },
  },
  {
    kind: 'choice', id: 'k-topk', idea: 'search',
    question: { az: 'top k ilə oxşarlıq həddi arasında fərq nədir?', en: 'what is the difference between top k and a limit for the similarity?' },
    options: [
      { az: 'top k sayı təyin edir, hədd isə uyğun olmayanı atır', en: 'top k sets how many, the limit drops what doesn’t fit' },
      { az: 'top k keyfiyyəti, hədd isə sayı təyin edir', en: 'top k sets the quality, the limit sets how many' },
      { az: 'fərqi yoxdur, ikisi də eyni nəticəni verir', en: 'there is none, both give the same result' },
    ],
    explanation: { az: 'top k uyğun nəticə olmasa da k dənə qaytarır, hədd isə boş nəticəyə icazə verir.', en: 'top k returns k results even when none fits, a limit allows an empty result.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'mətni ədədlərə çevirsən, mənaca yaxın olanları hesablayıb tapa bilərsən.',
    en: 'turn texts into numbers, and you can calculate which ones are close in meaning.',
  },
  opening: {
    cast: { left: 'kamran', behind: 'noxud', right: 'samo' },
    Props: MenuProps,
    shots: [
      { seconds: 2, speaker: 'kamran', text: { az: 'mənə isti bir şey.', en: 'something warm, please.' } },
      { seconds: 2.2, speaker: 'noxud', text: { az: 'axtarıram… menyuda “isti” sözü yoxdur!', en: 'searching… no “warm” on the menu!' }, moods: { noxud: 'calm' } },
      { seconds: 2, speaker: 'samo', text: { az: 'bəs mən nəyəm?!', en: 'and what am i?!' }, moods: { samo: 'furious' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'sən çaysan. “isti” yazılmayıb.', en: 'you are tea. it doesn’t say “warm”.' }, moods: { samo: 'shocked', noxud: 'smug' } },
      { seconds: 2, speaker: 'kamran', text: { az: 'soyuqqanlı cinayətdir.', en: 'a cold-blooded crime.' }, moods: { kamran: 'shocked', samo: 'crying' } },
    ],
  },
  parts: [letters, vectors, cosine, nearest, limits],
  mistakes: [
    {
      title: { az: 'top k-nı “uyğun nəticələr” sanmaq', en: 'taking top k for “results that fit”' },
      wrong: search(ranked('0, 1, 9', 'what is the wifi password?').replace('Take(2)', 'Take(1)'), '0.11 ice cream'),
      right: search(limited, 'nothing fits'),
      why: {
        az: '`Take` ədədə baxmır. uyğun heç nə olmaya bilərsə, hədd qoy və boş nəticəni də düşün.',
        en: '`Take` doesn’t look at the number. if there may be nothing that fits, add a limit and plan for an empty result.',
      },
    },
    {
      title: { az: 'boş mətni unutmaq', en: 'forgetting the empty text' },
      wrong: withBoth(`string[] words = ["tea", "sugar"];
double[] a = Count("tea", words);
double[] b = Count("", words);
Console.WriteLine(Cosine(a, b) >= 0.7);
Console.WriteLine(Cosine(a, b) < 0.7);`, 'False\nFalse'),
      right: { language: 'csharp', code: `if (string.IsNullOrWhiteSpace(text))
{
    Console.WriteLine("please write a question");
    return;
}` },
      why: {
        az: '`NaN` nə böyükdür, nə kiçik: hər iki müqayisə `False` verir. boş və ya yalnız boşluqdan ibarət mətni əvvəlcədən qaytar.',
        en: '`NaN` is neither larger nor smaller: both comparisons give `False`. send back a text that is empty or only spaces before you search.',
      },
    },
    {
      title: { az: 'yaxın mətni doğru cavab saymaq', en: 'taking a near text for a true answer' },
      wrong: { language: 'text', code: 'question: is there tea without sugar?\nnearest:  we have tea with sugar\nanswer:   yes!' },
      right: { language: 'text', code: 'question: is there tea without sugar?\nnearest:  we have tea with sugar\nread it:  this does not answer the question' },
      why: {
        az: 'axtarış mövzunu tapır, cavabı yox. tapılan mətni ya insan, ya da onu oxuyan bir model yoxlamalıdır. bunu “RAG pipeline qurmaq” dərsində quracağıq.',
        en: 'the search finds the topic and not the answer. a person, or a model that reads the text, has to check it. we build that in “building a RAG pipeline”.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'embedding: mətnin mənasını göstərən vektor, yəni ədədlər siyahısı.', en: 'an embedding is a vector, a list of numbers, that stands for the meaning of a text.' },
      { az: 'cosine similarity istiqaməti tutuşdurur: 1 eyni, 0 ortaq heç nə.', en: 'cosine similarity compares directions: 1 is the same, 0 is nothing in common.' },
      { az: 'semantik axtarış: sorğunu vektora çevir, hamısı ilə tutuşdur, ən yaxın k-nı götür.', en: 'semantic search: turn the question into a vector, compare it with all, take the nearest k.' },
      { az: '“ən yaxın” həmişə var. uyğun olmaya bilərsə, hədd qoy.', en: 'there is always a “nearest”. if nothing may fit, add a limit.' },
      { az: 'sorğu və mətnlər eyni modellə. model dəyişdi, vektorlar yenidən.', en: 'the same model for questions and texts. new model, new vectors.' },
      { az: 'yaxın mövzu deməkdir, doğru yox. kodlar və nömrələr üçün adi axtarış.', en: 'near means the same topic, not true. for codes and numbers use ordinary search.' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'qonaqlar gəldi. hər birinə nə demək lazımdır?', en: 'the guests are here. what is the right thing to tell each of them?' },
    customers: [
      {
        who: 'kamran',
        order: { az: 'mənim sifarişim 2093-dür. onu necə tapaq?', en: 'my order is number 2093. how do we find it?' },
        answers: [
          { az: 'dəqiq nömrə ilə, adi axtarışla', en: 'by the exact number, with ordinary search' },
          { az: 'mənaca ən yaxın sifarişi götürək', en: 'let’s take the order with the nearest meaning' },
          { az: 'nömrəni vektora çevirək', en: 'let’s turn the number into a vector' },
        ],
      },
      {
        who: 'nergiz',
        order: { az: '“boğazım ağrıyır” yazdım, heç nə tapmadı. ballı çay isə var.', en: 'i typed “my throat hurts” and found nothing. but there is tea with honey.' },
        answers: [
          { az: 'burada mənaya görə axtarış lazımdır', en: 'this needs a search by meaning' },
          { az: 'böyük hərflərlə yaz', en: 'type it in capital letters' },
          { az: '`Contains`-i iki dəfə işlət', en: 'use `Contains` twice' },
        ],
      },
      {
        who: 'xezri',
        order: { az: 'iki vektorum var: `[1, 0]` və `[0, 1]`. dostdurlar?', en: 'i have two vectors: `[1, 0]` and `[0, 1]`. are they friends?' },
        answers: [
          { az: 'ortaq heç nələri yoxdur: 0', en: 'they have nothing in common: 0' },
          { az: 'tam eynidirlər: 1', en: 'they are exactly the same: 1' },
          { az: 'yarı-yarıya: 0.5', en: 'half and half: 0.5' },
        ],
      },
      {
        who: 'samo',
        order: { az: 'yeni embedding modeli aldım! köhnə vektorları neyləyim?', en: 'i got a new embedding model! what about the old vectors?' },
        answers: [
          { az: 'bütün mətnləri yeni modellə yenidən çevir', en: 'embed all the texts again with the new model' },
          { az: 'saxla, yeni model onları da başa düşür', en: 'keep them, the new model understands them too' },
          { az: 'hər ədədə 1 əlavə et', en: 'add 1 to every number' },
        ],
      },
      {
        who: 'lale',
        order: { az: 'ən yaxın nəticə 0.05 çıxdı. qonağa göstərim?', en: 'the nearest result has 0.05. do i show it to the guest?' },
        answers: [
          { az: 'həddən aşağıdırsa, “tapılmadı” de', en: 'if it is below the limit, say “nothing found”' },
          { az: 'göstər, birincidirsə, düzdür', en: 'show it, the first one is always right' },
          { az: 'əvvəlcə 20-yə vur, sonra göstər', en: 'multiply it by 20 and then show it' },
        ],
      },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'OpenAI: vector embeddings', url: 'https://developers.openai.com/api/docs/guides/embeddings' },
    { title: 'Claude docs: embeddings', url: 'https://platform.claude.com/docs/en/build-with-claude/embeddings' },
    { title: 'Microsoft Learn: IEmbeddingGenerator', url: 'https://learn.microsoft.com/en-us/dotnet/ai/iembeddinggenerator' },
    { title: 'Microsoft Learn: TensorPrimitives.CosineSimilarity', url: 'https://learn.microsoft.com/en-us/dotnet/api/system.numerics.tensors.tensorprimitives.cosinesimilarity' },
    { title: 'Anthropic: contextual retrieval (embeddings and exact matches)', url: 'https://www.anthropic.com/engineering/contextual-retrieval' },
  ],
}
