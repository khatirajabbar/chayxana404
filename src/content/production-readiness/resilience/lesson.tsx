import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  AllAtOnce, DefaultLimit, GaveUp, HandlerRetries, HandlerStops, HungUp, InTime, LongerWaits, NewKeys, NoSuchCake, Opens, PaidOnce, PaidTwice,
  PhoneProps, PostAgain, PostOnce, ProbeFails, ProbeWorks, RetryAfter, SpreadOut, StaysClosed, ThirdTime, TooShort,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// A program: the shown code, and the folded lines around it.
type Program = Example & { prints: string }
const run = (code: string, prints: string, around: { before?: string; after?: string } = {}): Program => ({ language: 'csharp', code, prints, ...around })

// ---- part 1 ----

const bakery = (codes: string) => ({
  before: `var bakery = new Bakery(${codes});\n\n`,
  after: `

// The bakery is ours. It gives these status codes, one after another.
class Bakery(params int[] codes)
{
    int next = 0;
    public int Ask()
    {
        int code = codes[Math.Min(next, codes.Length - 1)];
        next++;
        return code;
    }
}`,
})
const tryThree = `for (int attempt = 1; attempt <= 3; attempt++)
{
    int code = bakery.Ask();
    Console.WriteLine($"try {attempt}: {code}");
    if (code == 200) { break; }

    bool canHelp =
        code is 408 or 429 or >= 500;
    if (!canHelp) { break; }
}`

const whichErrors: Part = {
  title: { az: 'hansı xətada yenidən cəhd etmək olar?', en: 'after which errors may you try again?' },
  paragraphs: [
    {
      az: 'saytın başqa servislərə zəng edir: bank, çörəkxana, süni intellekt. onlar gec-tez cavab verməyəcək. dayanıqlıq (resilience) belə günlərdə də saytın öz işini görə bilməsidir. birinci alət retry-dır: uğursuz sorğunu bir də göndərmək.',
      en: 'your site calls other services: a bank, a bakery, an AI. sooner or later one of them won’t answer. resilience means that your site can still do its job on such a day. the first tool is the retry: sending a failed request once more.',
    },
    {
      az: 'retry yalnız keçici xətada kömək edir, yəni bir az sonra özü düzələ bilən xətada: 408 (vaxt bitdi), 429 (çox sorğu), 500-lər (server-in dərdi), kəsilən bağlantı. 400 və ya 404-də isə eyni sorğu eyni cavabı alacaq: sorğunu düzəltmək lazımdır. oxşar siyahını “C#-dan Claude / OpenAI API çağırmaq” dərsində də görmüsən.',
      en: 'a retry only helps with a transient error, one that may go away by itself: 408 (out of time), 429 (too many requests), the 500s (trouble on the server), a lost connection. after a 400 or a 404 the same request will get the same answer: the request has to change. you met a similar list in the lesson “calling the Claude / OpenAI API from C#” too.',
    },
    {
      az: 'həmişə hədd qoy, məsələn üç cəhd. retry bencil alətdir: sənə kömək edir, amma onsuz da çətinlik çəkən server-ə əlavə iş verir. burada yalnız soruşuruq. sifarişi və ödənişi təkrarlamaq isə təhlükəlidir, ona 5-ci və 6-cı hissədə baxırıq.',
      en: 'always set a limit, three attempts for example. a retry is a selfish tool: it helps you, but it gives more work to a server that is already struggling. here we only ask. repeating an order or a payment is dangerous, parts 5 and 6 look at that.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə çörəkxanadan soruşur: tort varmı? çörəkxana nə cavab verir?', en: 'lalə asks the bakery: is there any cake? what does the bakery answer?' },
  choices: [
    {
      label: { az: '503, 503, sonra 200', en: '503, 503, then 200' },
      mood: 'happy',
      says: { az: 'üçüncü zəngdə tort! bilirdim ki, evdədirlər!', en: 'cake on the third call! i knew they were home!' },
      example: run(tryThree, 'try 1: 503\ntry 2: 503\ntry 3: 200', bakery('503, 503, 200')),
      meaning: {
        az: '503 “server indi cavab verə bilmir” deməkdir və keçici ola bilər. üçüncü cəhd alındı, qonaq xətanı heç görmədi. çörəkxananı biz yazmışıq, o, bu kodları növbə ilə verir.',
        en: '503 means “the server can’t answer right now”, and that may pass. the third attempt worked, and the guest never saw an error. we wrote this bakery ourselves, it gives these codes in turn.',
      },
      Picture: ThirdTime,
    },
    {
      label: same('404'),
      mood: 'smug',
      says: { az: 'belə tort yoxdur. yüz dəfə soruşsam da!', en: 'no such cake. not even if i ask a hundred times!' },
      example: run(tryThree, 'try 1: 404', bakery('404')),
      meaning: {
        az: 'kod eynidir. `canHelp` `false` oldu və dövr dayandı. burada retry yalnız vaxt itirərdi. `code is 408 or 429 or >= 500` “bunlardan biridirmi?” deməkdir.',
        en: 'the code is the same. `canHelp` was `false`, and the loop stopped. a retry would only have wasted time. `code is 408 or 429 or >= 500` means “is it one of these?”.',
      },
      Picture: NoSuchCake,
    },
    {
      label: { az: 'həmişə 503', en: '503 every time' },
      mood: 'crying',
      says: { az: 'üç dəfə zəng etdim. tortsuz qaldıq…', en: 'i called three times. there will be no cake…' },
      example: run(tryThree, 'try 1: 503\ntry 2: 503\ntry 3: 503', bakery('503')),
      meaning: {
        az: 'hədd olmasaydı, bu dövr çörəkxana açılana qədər fırlanardı. üç cəhddən sonra dayan və qonağa aydın cavab ver: “tort hazırda yoxdur”. saytın qalan hissəsi işləməyə davam etsin.',
        en: 'without the limit this loop would go on until the bakery opens again. stop after three attempts and give the guest a clear answer: “no cake right now”. let the rest of the site carry on.',
      },
      Picture: GaveUp,
    },
  ],
}

// ---- part 2 ----

const guests = (wait: string) => `string[] guests =
    ["lale", "kamran", "xezri", "noxud"];
foreach (string guest in guests)
{
    ${wait}
    Console.WriteLine($"{guest}: second {wait}");
}`

const waiting: Part = {
  title: { az: 'nə qədər gözləyək? backoff və jitter', en: 'how long to wait? backoff and jitter' },
  paragraphs: [
    {
      az: 'dərhal yenidən zəng etsən, server-in özünə gəlməyə vaxtı olmur. exponential backoff hər cəhddən sonra gözləməni iki dəfə artırır: 1, 2, 4, 8 saniyə. yuxarı hədd də qoy, yoxsa qonaq dəqiqələrlə gözləyər. kodda bunu `Math.Min(wait * 2, 10)` edir: iki ədəddən kiçiyini götürür.',
      en: 'if you call again at once, the server has no time to recover. exponential backoff doubles the wait after each attempt: 1, 2, 4, 8 seconds. put a cap on it too, or a guest ends up waiting for minutes. in code `Math.Min(wait * 2, 10)` does that: it takes the smaller of two numbers.',
    },
    {
      az: 'amma bir problem qalır. server yıxılanda hamının sorğusu eyni anda uğursuz olur. hamı eyni qədər gözləsə, hamı yenə eyni anda qayıdır və server-i bir də yıxır. jitter gözləməyə təsadüf qatır, zənglər zamana yayılır.',
      en: 'one problem is left. when a server falls over, everybody’s request fails at the same moment. if all of them wait equally long, they all come back at the same moment and knock it over again. jitter adds chance to the wait, so the calls spread out.',
    },
    {
      az: 'bəzən server vaxtı özü deyir: cavabda `Retry-After: 6` header-i varsa, 6 saniyə gözləmədən qayıtma. bu, sənin hesabından daha dəqiqdir.',
      en: 'sometimes the server tells you the time itself: if the answer has the header `Retry-After: 6`, don’t come back before 6 seconds have passed. that is better than your own guess.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'çörəkxana yıxıldı. xəzri hamını nə vaxt geri göndərsin?', en: 'the bakery fell over. when should xəzri send everybody back?' },
  choices: [
    {
      label: { az: 'hər dəfə daha gec: backoff', en: 'later each time: backoff' },
      mood: 'calm',
      says: { az: 'bir, iki, dörd, səkkiz… mən də yoruluram.', en: 'one, two, four, eight… even i get tired.' },
      example: run(`int wait = 1;
for (int attempt = 1; attempt <= 5; attempt++)
{
    Console.WriteLine($"try {attempt}: wait {wait} s");
    wait = Math.Min(wait * 2, 10);
}`, 'try 1: wait 1 s\ntry 2: wait 2 s\ntry 3: wait 4 s\ntry 4: wait 8 s\ntry 5: wait 10 s'),
      meaning: {
        az: '`Math.Min(wait * 2, 10)` ikisindən kiçiyini götürür: 16 yox, 10. kod yalnız vaxtları hesablayır. əsl proqramda bu yerdə `await Task.Delay(…)` olardı.',
        en: '`Math.Min(wait * 2, 10)` takes the smaller of the two: 10 and not 16. this code only works out the times. a real program would have an `await Task.Delay(…)` here.',
      },
      Picture: LongerWaits,
    },
    {
      label: { az: 'hamını 4 saniyədən sonra', en: 'everybody after 4 seconds' },
      mood: 'smug',
      says: { az: 'dördü birdən! qapı yerindən çıxdı, fuu!', en: 'all four at once! there goes the door, whoosh!' },
      example: run(guests('int wait = 4;'), 'lale: second 4\nkamran: second 4\nxezri: second 4\nnoxud: second 4'),
      meaning: {
        az: 'hərə təklikdə düz edir, birlikdə isə dörd zəng eyni saniyəyə düşür. dörd nəfər yox, dörd min nəfər təsəvvür et.',
        en: 'each of them does the right thing alone, but together four calls land in the same second. now think of four thousand.',
      },
      Picture: AllAtOnce,
    },
    {
      label: { az: 'hərəni başqa vaxtda: jitter', en: 'each at another time: jitter' },
      mood: 'happy',
      says: { az: 'səpələdim! biri bura, biri ora!', en: 'i scattered them! one here, one there!' },
      example: run(guests('int wait = random.Next(1, 9);'), 'lale: second 7\nkamran: second 3\nxezri: second 2\nnoxud: second 7', { before: '// 404 is a fixed seed: the numbers are the same in every run.\nvar random = new Random(404);\n\n' }),
      meaning: {
        az: '`random.Next(1, 9)` 1-dən 8-ə qədər ədəd verir. ikisi yenə üst-üstə düşə bilər, amma dördü birdən gəlmir. səhifədə nəticə dəyişməsin deyə təsadüfün başlanğıcını (seed) sabit yazmışıq, sən yazma.',
        en: '`random.Next(1, 9)` gives a number from 1 to 8. two of them can still meet, but not all four come at once. to keep the result on this page the same, we fixed the start of the random numbers (the seed). don’t do that in your own site.',
      },
      Picture: SpreadOut,
    },
    {
      label: { az: 'server özü vaxt deyib', en: 'when the server says so' },
      mood: 'shocked',
      says: { az: '“altı saniyə” dedi. beşdə gəlsəm, küsəcək!', en: 'it said “six seconds”. at five it will sulk!' },
      example: run(`int ownWait = 1;
int? retryAfter = 6;  // from the header

int wait = retryAfter ?? ownWait;
Console.WriteLine($"wait {wait} s");`, 'wait 6 s'),
      meaning: {
        az: '`??` “solda dəyər varsa onu, yoxdursa sağdakını götür” deməkdir. header olmasaydı, `retryAfter` `null` olardı və öz 1 saniyəmiz qalardı. ədədi burada əllə yazmışıq.',
        en: '`??` means “take the left one if it has a value, or else the right one”. without the header `retryAfter` would be `null`, and our own 1 second would stay. here we typed in the number by hand.',
      },
      Picture: RetryAfter,
    },
  ],
}

// ---- part 3 ----

const clockBefore = `#:package Microsoft.Extensions.TimeProvider.Testing@10.11.1
#:property PublishAot=false
using Microsoft.Extensions.Time.Testing;

// A fake clock: we turn it, so nobody has to wait.
var clock = new FakeTimeProvider();
int cakes = 0;

`
const clockAfter = `

// An oven that needs this many seconds.
Task BakeAsync(int seconds, CancellationToken token)
{
    cakes++;
    return Task.Delay(TimeSpan.FromSeconds(seconds), clock, token);
}

// Turns the clock, second by second, until the work is over.
async Task Play(Task work)
{
    while (!work.IsCompleted)
    {
        clock.Advance(TimeSpan.FromSeconds(1));
        await Task.Delay(5);
    }
    await work;
}`
const order = `async Task Order(int bake, int limit)
{
    using var timeout = new CancellationTokenSource(
        TimeSpan.FromSeconds(limit), clock);
    try
    {
        await BakeAsync(bake, timeout.Token);
        Console.WriteLine("cake");
    }
    catch (OperationCanceledException)
    {
        Console.WriteLine($"no cake after {limit} s");
    }
}`
const around = { before: clockBefore, after: clockAfter }

const timeouts: Part = {
  title: { az: 'timeout: nə vaxta qədər gözləyək?', en: 'timeout: when do we stop waiting?' },
  paragraphs: [
    {
      az: 'ən pis cavab xəta deyil, heç gəlməyən cavabdır. sorğu gözləyir, qonaq gözləyir, onun arxasında yeni sorğular yığılır. timeout hədd qoyur: bu qədər saniyədən sonra gözləmə. limitsiz gözləyən sorğu saxlama.',
      en: 'the worst answer is not an error, it is the one that never comes. the request waits, the guest waits, and new requests pile up behind them. a timeout sets a limit: stop waiting after so many seconds. leave no request that can wait forever.',
    },
    {
      az: 'C#-da bunu `CancellationTokenSource` edir. vaxt bitəndə onun `Token`-i “dayan” siqnalı verir, `await` isə `OperationCanceledException` atır. nümunələrdə saat saxtadır və onu biz fırladırıq, ona görə 20 saniyə gözləmirsən. `Play` bu saatı iş bitənə qədər irəli çəkir.',
      en: 'in C# a `CancellationTokenSource` does this. when the time is up, its `Token` gives the signal “stop”, and the `await` throws an `OperationCanceledException`. the clock in the examples is a fake one that we turn, so you don’t wait 20 seconds. `Play` moves it forward until the work is over.',
    },
    {
      az: 'neçə saniyə? servisin adi vaxtını ölç və ondan bir az yuxarı götür. çox uzun hədd qonağı saxlayır, çox qısası isə işləyən servisi də uğursuz sayır. retry varsa, iki hədd lazımdır: bir cəhd üçün və bütün cəhdlər üçün birlikdə.',
      en: 'how many seconds? measure how long the service usually takes and go a little above that. a limit that is too long keeps the guest waiting, and one that is too short counts a working service as broken. with retries you need two limits: one for a single attempt, and one for all of them together.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma torta görə oyaq qalıb. nə qədər gözləsin?', en: 'dolma stayed awake for a cake. how long to wait?' },
  choices: [
    {
      label: { az: 'tort 2 saniyə, hədd 3', en: 'cake 2 seconds, limit 3' },
      mood: 'calm',
      says: { az: 'iki saniyə. dözdüm.', en: 'two seconds. i managed.' },
      example: run(`await Play(Order(bake: 2, limit: 3));\n\n${order}`, 'cake', around),
      meaning: {
        az: 'tort həddən əvvəl hazır oldu, siqnal işə düşmədi. `bake: 2` yazılışı parametrin adını göstərir, oxumaq rahat olsun deyə.',
        en: 'the cake was ready before the limit, so the signal never came. writing `bake: 2` names the parameter, which makes it easier to read.',
      },
      Picture: InTime,
    },
    {
      label: { az: 'tort 20 saniyə, hədd 3', en: 'cake 20 seconds, limit 3' },
      mood: 'sleepy',
      says: { az: 'üç saniyə. bəsdir. gecəniz xeyrə.', en: 'three seconds. enough. good night.' },
      example: run(`await Play(Order(bake: 20, limit: 3));\n\n${order}`, 'no cake after 3 s', around),
      meaning: {
        az: '3-cü saniyədə token “dayan” dedi və `catch` işlədi. qonaq 20 yox, 3 saniyədən sonra cavab aldı. token yalnız onu dinləyən koda təsir edir, ona görə onu hər `…Async` method-una ötür.',
        en: 'at second 3 the token said “stop”, and the `catch` ran. the guest got an answer after 3 seconds and not after 20. a token only stops code that listens to it, so pass it on to every `…Async` method.',
      },
      Picture: HungUp,
    },
    {
      label: { az: 'tort 2 saniyə, hədd 1, üç cəhd', en: 'cake 2 seconds, limit 1, three attempts' },
      mood: 'furious',
      says: { az: 'üç tort bişib. mənə heç biri çatmayıb.', en: 'three cakes were baked. i got none.' },
      example: run(`for (int attempt = 1; attempt <= 3; attempt++)
{
    await Play(Order(bake: 2, limit: 1));
}
Console.WriteLine($"cakes started: {cakes}");`, 'no cake after 1 s\nno cake after 1 s\nno cake after 1 s\ncakes started: 3', { before: clockBefore, after: `\n\n${order}${clockAfter}` }),
      meaning: {
        az: 'çörəkxana sağlamdır, amma 1 saniyəlik hədd heç vaxt bəs etmir. üstəlik retry işi üç dəfə başlatdı. çox qısa timeout və retry birlikdə server-i özümüzün yıxmağımız deməkdir.',
        en: 'the bakery is fine, but a limit of 1 second is never enough. and the retry started the work three times. a timeout that is too short, together with retries, can bring a healthy server down.',
      },
      Picture: TooShort,
    },
    {
      label: { az: '`HttpClient`-in öz həddi', en: 'the limit of `HttpClient` itself' },
      mood: 'asleep',
      says: { az: 'yüz saniyə… oyadarsınız…', en: 'a hundred seconds… wake me then…' },
      example: { language: 'csharp', code: 'var client = new HttpClient();\nclient.Timeout = TimeSpan.FromSeconds(10);' },
      meaning: {
        az: 'heç nə yazmasan, `HttpClient` 100 saniyə gözləyir. səhifəyə baxan qonaq üçün bu, çox uzundur. token də versən, ikisindən qısası işləyir. (bu, yalnız bir parçadır, çap etdiyi heç nə yoxdur.)',
        en: 'if you write nothing, `HttpClient` waits for 100 seconds. for a guest in front of a page that is very long. if you pass a token as well, the shorter of the two counts. (this is only a piece, it prints nothing.)',
      },
      Picture: DefaultLimit,
    },
  ],
}

// ---- part 4 ----

const breaker = `class Breaker
{
    int failures = 0;
    int openUntil = 0;

    public string Call(int now, bool works)
    {
        if (now < openUntil) { return "blocked"; }
        if (works) { failures = 0; return "cake"; }

        failures++;
        if (failures >= 3) { openUntil = now + 10; }
        return "error";
    }
}`
const phone = (calls: [number, boolean][]) => ['var breaker = new Breaker();', ...calls.map(([now, works]) => `Show(${now}, breaker.Call(${now}, ${works}));`)].join('\n')
const show = `

void Show(int now, string answer)
{
    Console.WriteLine($"{now} s: {answer}");
}`
const broken = 'var breaker = new Breaker();\nbreaker.Call(0, false);\nbreaker.Call(1, false);\nbreaker.Call(2, false);\n'

const circuit: Part = {
  title: { az: 'circuit breaker: bir müddət zəng etmə', en: 'circuit breaker: stop calling for a while' },
  paragraphs: [
    {
      az: 'çörəkxana bağlıdırsa, hər qonaq üçün üç cəhd və üç timeout boş yerə gedir. circuit breaker evdəki elektrik qoruyucusu kimidir: xəta çoxalanda dövrəni açır və sorğunu heç göndərmir. qonaq dərhal cavab alır, server isə dincəlir.',
      en: 'if the bakery is closed, three attempts and three timeouts are wasted on each guest. a circuit breaker is like the fuse box at home: when there are too many errors, it opens the circuit and doesn’t send the request at all. the guest gets an answer at once, and the server gets a rest.',
    },
    {
      az: 'üç halı var. closed: hər şey qaydasındadır, sorğular keçir. open: sorğular dərhal bloklanır. half-open: gözləmə bitib, bir sınaq sorğusu buraxılır. o alınsa, yenə closed, alınmasa, yenə open. adlara diqqət: elektrikdə qapalı dövrə işləyir, açıq dövrə yox.',
      en: 'it has three states. closed: all is well, requests go through. open: requests are blocked at once. half-open: the wait is over, and one trial request is let through. if it works, back to closed, if not, back to open. mind the names: with electricity, a closed circuit is the one that works.',
    },
    {
      az: 'buradakı `Breaker` sadə modeldir: dalbadal 3 xətadan sonra 10 saniyə bağlayır. `now` saniyədir, onu özümüz veririk. əsl kitabxanalar adətən müəyyən müddətdəki xətaların faizinə baxır və eyni anda gələn sorğuları da nəzərə alır.',
      en: 'the `Breaker` here is a simple model: after 3 errors in a row it blocks for 10 seconds. `now` is the second, and we pass it in ourselves. real libraries usually look at the share of errors in a period of time, and also handle requests that come at the same moment.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran çörəkxanaya zəng edir. nə baş verir?', en: 'kamran is calling the bakery. what happens?' },
  choices: [
    {
      label: { az: 'bir təsadüfi xəta', en: 'one error by chance' },
      mood: 'calm',
      says: { az: 'bir səhv hələ cinayət deyil. müşahidədəyəm.', en: 'one mistake is not a crime. i’m watching.' },
      example: run(phone([[0, true], [1, false], [2, true]]), '0 s: cake\n1 s: error\n2 s: cake', { after: `${show}\n\n${breaker}` }),
      meaning: {
        az: 'closed: üç zəngin hamısı çörəkxanaya çatdı. uğurlu zəng `failures`-i sıfırladı. `true` “çörəkxana işləyir” deməkdir. `Breaker` “bütün fayl”-da və növbəti düymədədir.',
        en: 'closed: all three calls reached the bakery. the one that worked set `failures` back to 0. `true` means “the bakery works”. `Breaker` is in “the whole file” and under the next button.',
      },
      Picture: StaysClosed,
    },
    {
      label: { az: 'dalbadal üç xəta', en: 'three errors in a row' },
      mood: 'furious',
      says: { az: 'üç sübut! xətti kəsin!', en: 'three pieces of evidence! cut the line!' },
      example: run(breaker, '0 s: error\n1 s: error\n2 s: error\n3 s: blocked\n4 s: blocked', { before: `${phone([[0, false], [1, false], [2, false], [3, false], [4, false]])}${show}\n\n` }),
      meaning: {
        az: 'üçüncü xətada `openUntil` 2 + 10 = 12 oldu: open. 3-cü və 4-cü saniyədə çörəkxanaya heç zəng getmədi. zənglər “bütün fayl”-dadır.',
        en: 'at the third error `openUntil` became 2 + 10 = 12: open. at seconds 3 and 4 no call went to the bakery at all. the calls are in “the whole file”.',
      },
      Picture: Opens,
    },
    {
      label: { az: '12-ci saniyə: sınaq alındı', en: 'second 12: the trial works' },
      mood: 'happy',
      says: { az: 'şübhəli danışdı! torta icazə verirəm!', en: 'the suspect has spoken! cake is allowed!' },
      example: run(`Show(11, breaker.Call(11, true));
Show(12, breaker.Call(12, true));
Show(13, breaker.Call(13, true));`, '11 s: blocked\n12 s: cake\n13 s: cake', { before: `// The three errors from before.\n${broken}\n`, after: `${show}\n\n${breaker}` }),
      meaning: {
        az: '11-də çörəkxana artıq işləyirdi, breaker isə hələ bağlayırdı: bu, onun qiymətidir. 12-də sınaq keçdi, `failures` 0 oldu, yenə closed.',
        en: 'at 11 the bakery worked again, but the breaker was still blocking: that is its price. at 12 the trial went through, `failures` became 0, and it is closed again.',
      },
      Picture: ProbeWorks,
    },
    {
      label: { az: '12-ci saniyə: sınaq alınmadı', en: 'second 12: the trial fails' },
      mood: 'smug',
      says: { az: 'bir zəng bəs etdi. iş hələ açıqdır. dövrə də.', en: 'one call was enough. the case is open. so is the circuit.' },
      example: run(`Show(11, breaker.Call(11, false));
Show(12, breaker.Call(12, false));
Show(13, breaker.Call(13, false));`, '11 s: blocked\n12 s: error\n13 s: blocked', { before: `// The three errors from before.\n${broken}\n`, after: `${show}\n\n${breaker}` }),
      meaning: {
        az: '`failures` hələ 3 idi, ona görə bir uğursuz sınaq yenə open etdi, bu dəfə 22-yə qədər. çörəkxanaya üç yox, yalnız bir zəng getdi.',
        en: '`failures` was still 3, so one failed trial was enough to open it again, this time until 22. only one call went to the bakery and not three.',
      },
      Picture: ProbeFails,
    },
  ],
}

// ---- part 5 ----

const handler = (options = '') => `services
    .AddHttpClient("bakery")
    .AddStandardResilienceHandler(${options});`
const web = (codes: string, method: string) => ({
  before: `#:package Microsoft.Extensions.Http.Resilience@10.11.1
#:package Microsoft.Extensions.TimeProvider.Testing@10.11.1
#:property PublishAot=false
using System.Net;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Http.Resilience;
using Microsoft.Extensions.Time.Testing;

// A fake clock, so that the real waits take no time here.
var clock = new FakeTimeProvider();
var services = new ServiceCollection();
services.AddSingleton<TimeProvider>(clock);

`,
  after: `

// No network: our own bakery answers in place of a real server.
services.AddHttpClient("bakery")
    .ConfigurePrimaryHttpMessageHandler(() => new Bakery(${codes}));
var client = services.BuildServiceProvider()
    .GetRequiredService<IHttpClientFactory>()
    .CreateClient("bakery");

var request = new HttpRequestMessage(
    HttpMethod.${method}, "https://bakery.example/cakes");
var sending = client.SendAsync(request);
while (!sending.IsCompleted)
{
    clock.Advance(TimeSpan.FromSeconds(1));
    await Task.Delay(50);
}
var answer = await sending;
Console.WriteLine($"answer: {(int)answer.StatusCode}");

class Bakery(params int[] codes) : HttpMessageHandler
{
    int next = 0;
    protected override Task<HttpResponseMessage> SendAsync(
        HttpRequestMessage request, CancellationToken token)
    {
        int code = codes[Math.Min(next, codes.Length - 1)];
        next++;
        Console.WriteLine($"{request.Method}: {code}");
        return Task.FromResult(
            new HttpResponseMessage((HttpStatusCode)code));
    }
}`,
})

const library: Part = {
  title: { az: 'hazır alət: `AddStandardResilienceHandler`', en: 'a ready tool: `AddStandardResilienceHandler`' },
  paragraphs: [
    {
      az: 'bunları hər dəfə əllə yazmaq lazım deyil. Microsoft-un `Microsoft.Extensions.Http.Resilience` paketi (içində Polly kitabxanası var) `HttpClient`-ə hamısını birdən qoşur: ümumi timeout 30 saniyə, 3 retry (backoff və jitter ilə), circuit breaker, bir cəhd üçün timeout 10 saniyə. bir də eyni anda gedən sorğuların sayına hədd.',
      en: 'you don’t have to write all this by hand each time. the package `Microsoft.Extensions.Http.Resilience` from Microsoft (with the library Polly inside) adds it all to an `HttpClient`: a total timeout of 30 seconds, 3 retries with backoff and jitter, a circuit breaker, and a timeout of 10 seconds for one attempt. and a limit on how many requests run at once.',
    },
    {
      az: '3 retry birinci sorğudan əlavədir, yəni ən çoxu 4 sorğu. o, 500-lərdə, 408 və 429-da, bağlantı xətasında və cəhdin timeout-unda təkrarlayır. bu ədədlər paketin default-larıdır və dəyişdirilə bilər.',
      en: 'the 3 retries come on top of the first request, so there are 4 requests at most. it retries after the 500s, 408 and 429, a failed connection, and the timeout of an attempt. these numbers are the defaults of the package, and you can change them.',
    },
    {
      az: 'diqqət: default olaraq `POST` da təkrarlanır. “tort sifariş et” iki dəfə çatsa, iki tort gələ bilər. `options.Retry.DisableForUnsafeHttpMethods()` POST, PUT, PATCH və DELETE üçün retry-ı söndürür. bir client-ə yalnız bir belə handler qoş.',
      en: 'careful: by default a `POST` is retried too. if “order a cake” arrives twice, two cakes may come. `options.Retry.DisableForUnsafeHttpMethods()` switches retries off for POST, PUT, PATCH and DELETE. add only one such handler to a client.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz hazır aləti qoşur. çörəkxana nə görür?', en: 'nərgiz plugs in the ready tool. what does the bakery see?' },
  choices: [
    {
      label: { az: '`GET`: 503, 503, sonra 200', en: '`GET`: 503, 503, then 200' },
      mood: 'calm',
      says: { az: 'üç sətir kod. dövr yazmadım. yaxşı.', en: 'three lines of code. no loop. good.' },
      example: run(handler(), 'GET: 503\nGET: 503\nGET: 200\nanswer: 200', web('503, 503, 200', 'Get')),
      meaning: {
        az: 'ilk üç sətri bizim saxta çörəkxana yazır, sonuncunu isə qonaq görür. client bir sorğu göndərdi, handler onu iki dəfə təkrarladı. gözləmələri saxta saatla keçdik.',
        en: 'our fake bakery writes the first three lines, the last one is what the guest sees. the client sent one request, and the handler repeated it twice. the fake clock skipped the waits.',
      },
      Picture: HandlerRetries,
    },
    {
      label: { az: '`GET`: 404', en: '`GET`: 404' },
      mood: 'smug',
      says: { az: 'yox deyilibsə, yoxdur. ikinci dəfə soruşmur.', en: 'no means no. it doesn’t ask twice.' },
      example: run(handler(), 'GET: 404\nanswer: 404', web('404', 'Get')),
      meaning: {
        az: '404 keçici xəta deyil, handler onu olduğu kimi qaytardı.',
        en: 'a 404 is not a transient error, so the handler passed it on as it is.',
      },
      Picture: HandlerStops,
    },
    {
      label: { az: '`POST`: 503, 503, sonra 200', en: '`POST`: 503, 503, then 200' },
      mood: 'furious',
      says: { az: 'üç dəfə sifariş?! üç tortu kim yuyacaq?!', en: 'three orders?! who washes up after three cakes?!' },
      example: run(handler(), 'POST: 503\nPOST: 503\nPOST: 200\nanswer: 200', web('503, 503, 200', 'Post')),
      meaning: {
        az: 'kod eynidir, yalnız sorğu `POST`-dur. 503 həmişə “heç nə etmədim” demək deyil: server sifarişi yazıb, cavab verəndə yıxıla bilərdi. onda üç sifariş olardı.',
        en: 'the code is the same, only the request is a `POST`. a 503 doesn’t always mean “i did nothing”: the server may have written down the order and failed while answering. then there would be three orders.',
      },
      Picture: PostAgain,
    },
    {
      label: { az: '`POST`, retry söndürülüb', en: '`POST`, with retries off' },
      mood: 'happy',
      says: { az: 'bir dəfə soruşdu. mədəni alətdir.', en: 'it asked once. a tool with manners.' },
      example: run(handler('options =>\n        options.Retry.DisableForUnsafeHttpMethods()'), 'POST: 503\nanswer: 503', web('503, 503, 200', 'Post')),
      meaning: {
        az: 'sorğu bir dəfə getdi, xəta isə sənin koduna qayıtdı. indi nə edəcəyini sən seçirsən. timeout və circuit breaker `POST` üçün də işləyir.',
        en: 'the request went out once, and the error came back to your code. now you decide what to do. the timeout and the circuit breaker still work for a `POST`.',
      },
      Picture: PostOnce,
    },
  ],
}

// ---- part 6 ----

const bank = `class Bank
{
    public int Taken { get; private set; }
    Dictionary<string, string> answers = new();

    public string Pay(string key, int manat)
    {
        if (answers.ContainsKey(key))
        {
            return answers[key];
        }
        Taken += manat;
        answers[key] = "paid";
        return "paid";
    }
}`
const simpleBank = `class Bank
{
    public int Taken { get; private set; }

    public string Pay(int manat)
    {
        Taken += manat;
        return "paid";
    }
}`

const payment: Part = {
  title: { az: 'ödənişin təkrarı: idempotency key', en: 'paying again: the idempotency key' },
  paragraphs: [
    {
      az: 'ən çətin hal: ödənişi göndərdin, cavab isə yolda itdi. bank pulu aldımı? bilmirsən. təkrarlasan, iki dəfə ala bilər, təkrarlamasan, bəlkə heç almayıb. timeout da belədir: sən gözləməyi dayandırdın, amma o tərəf işi görə bilər.',
      en: 'the hardest case: you sent a payment, and the answer got lost on the way. did the bank take the money? you don’t know. if you try again, it may take it twice, and if you don’t, it may not have taken it at all. a timeout is like that too: you stopped waiting, but the other side may still do the work.',
    },
    {
      az: 'idempotent əməliyyat bir neçə dəfə təkrarlananda da nəticə bir dəfəlik kimi qalır. ödəniş özü belə deyil, onu idempotency key belə edir: hər ödəniş üçün bir dəfə yaradılan açar. server açarı və ilk cavabı yadda saxlayır, eyni açar bir də gəlsə, pulu yenidən almır, köhnə cavabı qaytarır.',
      en: 'an operation is idempotent if repeating it leaves the same result as doing it once. a payment isn’t like that by itself, an idempotency key makes it so: a key that you create once for each payment. the server remembers the key and its first answer, and if the same key comes again, it takes no money and returns the old answer.',
    },
    {
      az: 'məsələn Stripe-ın API-si bunun üçün `Idempotency-Key` header-ini qəbul edir. açarı server dəstəkləməlidir: tanımayan server ona baxmaz. “AI agentlər, tool use və müstəqil qərarlar” dərsində agent də sifarişi belə qoruyurdu.',
      en: 'the API of Stripe, for example, takes a header called `Idempotency-Key` for this. the server has to support it: one that doesn’t know the key will ignore it. in the lesson “AI agents, tool use, and autonomous decisions” the agent protected an order the same way.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud 4 manat ödəyir, birinci cavab yolda itir. necə təkrarlasın?', en: 'noxud pays 4 manat, and the first answer gets lost. how should noxud try again?' },
  choices: [
    {
      label: { az: 'açarsız', en: 'without a key' },
      mood: 'crying',
      says: { az: 'bir çaya iki dəfə ödədim? bari iki çay verin…', en: 'i paid twice for one tea? then bring me two…' },
      example: run(`var bank = new Bank();
bank.Pay(4);  // the answer got lost
bank.Pay(4);  // so we try again
Console.WriteLine($"taken: {bank.Taken} manat");`, 'taken: 8 manat', { after: `\n\n${simpleBank}` }),
      meaning: {
        az: 'bank üçün bunlar iki ayrı ödənişdir. ikisini bir-birinə bağlayan heç nə yoxdur, ona görə 8 manat aldı. bankı biz yazmışıq, itən cavabı da özümüz uydurmuşuq.',
        en: 'to the bank these are two payments. nothing ties them together, so it took 8 manat. we wrote the bank ourselves, and the lost answer is made up too.',
      },
      Picture: PaidTwice,
    },
    {
      label: { az: 'hər iki dəfə eyni açarla', en: 'with the same key both times' },
      mood: 'smug',
      says: { az: 'açarı yemədim! ilk dəfədir! və işlədi!', en: 'i didn’t eat the key! that’s a first! and it worked!' },
      example: run(`var bank = new Bank();
string key = "order-404";
bank.Pay(key, 4);  // the answer got lost
bank.Pay(key, 4);  // so we try again
Console.WriteLine($"taken: {bank.Taken} manat");

${bank}`, 'taken: 4 manat'),
      meaning: {
        az: 'ikinci dəfə açar siyahıda idi: bank pula toxunmadı, köhnə “paid” cavabını qaytardı. əsl bankda siyahı database-də durur, eyni anda gələn iki sorğunu və eyni açarla başqa məbləği də yoxlamaq lazımdır.',
        en: 'the second time the key was on the list: the bank left the money alone and returned the old answer “paid”. a real bank keeps this list in a database, and it also has to handle two requests at the same moment, and the same key with another amount.',
      },
      Picture: PaidOnce,
    },
    {
      label: { az: 'hər cəhdə yeni açar', en: 'with a new key for each attempt' },
      mood: 'shocked',
      says: { az: 'iki açar düzəltdim ki, etibarlı olsun!', en: 'i made two keys, to be extra safe!' },
      example: run(`var bank = new Bank();
for (int attempt = 1; attempt <= 2; attempt++)
{
    string key = Guid.NewGuid().ToString();
    bank.Pay(key, 4);
}
Console.WriteLine($"taken: {bank.Taken} manat");`, 'taken: 8 manat', { after: `\n\n${bank}` }),
      meaning: {
        az: '`Guid.NewGuid()` təkrarlanmayan açar yaradır, bu yaxşıdır. amma yeri səhvdir: dövrün içində hər cəhd yeni ödəniş kimi görünür. açarı dövrdən əvvəl, bir dəfə yarat.',
        en: '`Guid.NewGuid()` makes a key that won’t repeat, and that is good. but it is in the wrong place: inside the loop, every attempt looks like a new payment. create the key once, before the loop.',
      },
      Picture: NewKeys,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'which-retry', idea: 'retry',
    question: { az: 'hansı cavabdan sonra eyni sorğunu bir də göndərmək məntiqlidir?', en: 'after which answer does it make sense to send the same request again?' },
    options: [same('503'), same('400'), same('404'), same('200')],
    explanation: {
      az: '503 keçici ola bilər. 400 və 404-də sorğunun özü dəyişməlidir, 200 isə uğurdur.',
      en: 'a 503 may pass. after a 400 or a 404 the request itself has to change, and a 200 is a success.',
    },
  },
  {
    kind: 'output', id: 'capped-backoff', idea: 'backoff',
    example: run(`int wait = 2;
for (int attempt = 1; attempt <= 4; attempt++)
{
    Console.Write(wait + " ");
    wait = Math.Min(wait * 2, 6);
}`, '2 4 6 6'),
    explanation: {
      az: 'gözləmə iki dəfə artır, amma 6-dan yuxarı qalxmır: 8 və 12 əvəzinə 6 qalır.',
      en: 'the wait doubles, but it never goes above 6: where it would be 8 and 12, it stays 6.',
    },
  },
  {
    kind: 'choice', id: 'why-jitter', idea: 'backoff',
    question: { az: 'min telefon tətbiqi server yıxılandan düz 8 saniyə sonra hamısı birdən qayıdır. nə çatışmır?', en: 'a server fell over, and exactly 8 seconds later a thousand phone apps all come back at once. what is missing?' },
    options: [
      { az: 'jitter: gözləməyə bir az təsadüf', en: 'jitter: a little chance in the wait' },
      { az: 'backoff: gözləmənin uzanması', en: 'backoff: waits that get longer' },
      { az: 'timeout: gözləmənin həddi', en: 'a timeout: a limit to the waiting' },
      { az: 'açar: sorğunun öz adı', en: 'a key: a name for each request' },
    ],
    explanation: {
      az: 'onlar gözləyib, amma hamısı eyni qədər. jitter qayıdışları zamana yayır.',
      en: 'they did wait, but all of them equally long. jitter spreads out the moments when they return.',
    },
  },
  {
    kind: 'choice', id: 'timeout-too-short', idea: 'timeout',
    question: { az: 'servis adətən 3 saniyəyə cavab verir. timeout 1 saniyə, üstəlik 3 retry var. nə baş verər?', en: 'a service usually answers after 3 seconds. the timeout is 1 second, and there are 3 retries. what will happen?' },
    options: [
      { az: 'servis sağlam olsa da, sorğular uğursuz olar və işi artar', en: 'requests fail though the service is healthy, and its work grows' },
      { az: 'retry-lar servisi sürətləndirər və o, 1 saniyəyə çatdırar', en: 'the retries speed the service up until it takes 1 second' },
      { az: 'üç cəhdin vaxtı toplanar və cavab üçüncü saniyədə gələr', en: 'the three attempts add up, and the answer comes at second 3' },
      { az: 'timeout servisin adi vaxtını öyrənib özünü uzadar', en: 'the timeout learns the usual time and makes itself longer' },
    ],
    explanation: {
      az: 'hər cəhd sıfırdan başlayır və 1-ci saniyədə kəsilir. servis isə eyni işə bir neçə dəfə başlayır.',
      en: 'each attempt starts from zero and is cut off at second 1. meanwhile the service starts the same work several times.',
    },
  },
  {
    kind: 'choice', id: 'open-state', idea: 'circuit',
    question: { az: 'circuit breaker open halındadır, yeni sorğu gəldi. nə olur?', en: 'the circuit breaker is open, and a new request comes. what happens?' },
    options: [
      { az: 'server-ə getmədən dərhal rədd olunur', en: 'it is refused at once and never reaches the server' },
      { az: 'server-ə gedir, çünki dövrə açıqdır', en: 'it goes to the server, because the circuit is open' },
      { az: 'server düzələnə qədər növbədə gözləyir', en: 'it waits in a queue until the server is repaired' },
      { az: 'üç dəfə təkrarlanır, sonra rədd olunur', en: 'it is tried three times and then refused' },
    ],
    explanation: {
      az: 'elektrikdəki kimi: açıq dövrədən cərəyan keçmir. sınaq sorğusu yalnız gözləmə bitəndən sonra, half-open halında buraxılır.',
      en: 'as with electricity: nothing flows through an open circuit. a trial request is let through only after the wait, when it is half-open.',
    },
  },
  {
    kind: 'choice', id: 'half-open-fails', idea: 'circuit',
    question: { az: 'half-open halında sınaq sorğusu uğursuz oldu. breaker hansı hala keçir?', en: 'the breaker is half-open, and the trial request fails. which state comes next?' },
    options: [same('open'), same('closed'), same('half-open'), { az: 'heç biri, silinir', en: 'none, it is removed' }],
    explanation: {
      az: 'server hələ hazır deyil, ona görə yenə bir müddət bloklayır.',
      en: 'the server isn’t ready yet, so it blocks for another while.',
    },
  },
  {
    kind: 'choice', id: 'default-post', idea: 'library',
    question: { az: '`AddStandardResilienceHandler()` heç bir option-suz qoşulub. `POST /orders` 503 aldı. handler nə edir?', en: '`AddStandardResilienceHandler()` was added with no options. `POST /orders` gets a 503. what does the handler do?' },
    options: [
      { az: 'sorğunu təkrarlayır, sifariş iki dəfə yazıla bilər', en: 'it repeats the request, and the order may be saved twice' },
      { az: '`POST` olduğu üçün təkrarlamır, 503-ü qaytarır', en: 'it doesn’t repeat it, because it is a `POST`' },
      { az: '`POST`-u `GET`-ə çevirib təhlükəsiz göndərir', en: 'it turns the `POST` into a `GET`, which is safe' },
      { az: 'sorğuya özü idempotency key əlavə edir', en: 'it adds an idempotency key to the request by itself' },
    ],
    explanation: {
      az: 'default olaraq bütün method-lar təkrarlanır. ya `DisableForUnsafeHttpMethods()` yaz, ya da server-in tanıdığı açar göndər.',
      en: 'by default all methods are retried. write `DisableForUnsafeHttpMethods()`, or send a key that the server knows.',
    },
  },
  {
    kind: 'choice', id: 'where-is-the-key', idea: 'idempotency',
    question: { az: 'ödəniş ən çoxu 3 dəfə təkrarlanır. idempotency key nə vaxt yaradılmalıdır?', en: 'a payment is tried 3 times at most. when should the idempotency key be created?' },
    options: [
      { az: 'bir dəfə, birinci cəhddən əvvəl', en: 'once, before the first attempt' },
      { az: 'hər cəhddən əvvəl yenidən', en: 'again before every attempt' },
      { az: 'yalnız birinci cəhd uğursuz olanda', en: 'only when the first attempt fails' },
      { az: 'ödəniş uğurla bitəndən sonra', en: 'after the payment has gone through' },
    ],
    explanation: {
      az: 'bütün cəhdlər eyni açarı daşımalıdır, birincisi də. birinci cəhd açarsız getsə, bank ikincisini onunla bağlaya bilməz.',
      en: 'all attempts have to carry the same key, the first one too. if the first goes without a key, the bank can’t connect the second one to it.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-transient', idea: 'retry',
    question: { az: 'keçici (transient) xəta nədir?', en: 'what is a transient error?' },
    options: [
      { az: 'bir az sonra özü düzələ bilən xəta', en: 'an error that may go away by itself' },
      { az: 'səhv yazılmış ünvana görə yaranan xəta', en: 'an error caused by a wrong address' },
      { az: 'yalnız testlərdə görünən xəta', en: 'an error that only shows up in tests' },
    ],
    explanation: { az: 'retry məhz belə xətalar üçündür: 408, 429, 500-lər, kəsilən bağlantı.', en: 'retries are for these: 408, 429, the 500s, a lost connection.' },
  },
  {
    kind: 'choice', id: 'k-breaker', idea: 'circuit',
    question: { az: 'retry varsa, circuit breaker nəyə lazımdır?', en: 'if there are retries, what is a circuit breaker for?' },
    options: [
      { az: 'uzun nasazlıqda boş sorğuları dayandırmaq üçün', en: 'to stop useless requests in a long outage' },
      { az: 'xəta verən sorğunu daha tez-tez təkrarlamaq üçün', en: 'to repeat a failed request more often' },
      { az: 'server-i uzaqdan söndürüb yandırmaq üçün', en: 'to switch the server off and on from far away' },
    ],
    explanation: { az: 'retry qısa xətaya, breaker isə uzananına qarşıdır.', en: 'a retry is for short trouble, a breaker for trouble that lasts.' },
  },
  {
    kind: 'choice', id: 'k-timeout-lost', idea: 'idempotency',
    question: { az: 'ödəniş sorğun timeout oldu. pul çıxılıbmı?', en: 'your payment request timed out. was the money taken?' },
    options: [
      { az: 'bilinmir, sorğu ora çatmış ola bilər', en: 'you can’t know, the request may have arrived' },
      { az: 'xeyr, timeout əməliyyatı geri qaytarır', en: 'no, a timeout undoes the operation' },
      { az: 'hə, timeout yalnız uğurdan sonra gəlir', en: 'yes, a timeout only comes after a success' },
    ],
    explanation: { az: 'timeout yalnız sənin gözləməyini dayandırır. ona görə təkrar üçün idempotency key lazımdır.', en: 'a timeout only ends your own waiting. that is why trying again needs an idempotency key.' },
  },
  {
    kind: 'choice', id: 'k-two-limits', idea: 'timeout',
    question: { az: 'retry olan yerdə niyə iki timeout qoyulur?', en: 'why are there two timeouts where there are retries?' },
    options: [
      { az: 'biri bir cəhd, o biri hamısı birlikdə üçün', en: 'one for a single attempt, one for all together' },
      { az: 'biri işləməsə, ehtiyatda o biri qalsın', en: 'one is a spare in case the other breaks' },
      { az: 'biri `GET`, o biri `POST` sorğuları üçün', en: 'one is for `GET` and the other for `POST`' },
    ],
    explanation: { az: 'yoxsa hər cəhd qısa olsa da, qonaq cəmi çox uzun gözləyə bilər.', en: 'otherwise each attempt is short, but the guest may wait very long in total.' },
  },
]

// ---- mistakes ----

const layers = (inner: number) => `int calls = 0;
for (int outer = 1; outer <= 3; outer++)
{
    AskBakery();
}
Console.WriteLine($"calls: {calls}");

void AskBakery()
{
    for (int inner = 1; inner <= ${inner}; inner++)
    {
        calls++;  // it fails every time
    }
}`

export const lesson: Lesson = {
  mainIdea: {
    az: 'başqa servis cavab verməyəndə saytın dözməlidir: keçici xətanı hədlə və getdikcə daha gec təkrarla, gözləməyə timeout qoy, uzun nasazlıqda zəngi circuit breaker-lə kəs, ödənişi isə yalnız açarla təkrarla.',
    en: 'when another service doesn’t answer, your site has to cope: retry a transient error a few times and later each time, put a timeout on waiting, stop calling with a circuit breaker when the trouble lasts, and repeat a payment only with a key.',
  },
  opening: {
    cast: { left: 'kamran', behind: 'noxud', right: 'lale' },
    Props: PhoneProps,
    shots: [
      { seconds: 1.8, speaker: 'kamran', text: { az: 'çörəkxana telefonu götürmür. qəribədir.', en: 'the bakery doesn’t pick up. suspicious.' }, moods: { kamran: 'calm', noxud: 'happy', lale: 'happy' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'mən zəng edirəm! yenə! yenə! yenə!', en: 'i’ll call! again! again! again!' }, moods: { noxud: 'happy', kamran: 'shocked', lale: 'happy' } },
      { seconds: 2, speaker: 'lale', text: { az: 'gəlin hamımız birdən zəng edək!', en: 'let’s all call at the same time!' }, moods: { lale: 'happy', noxud: 'happy', kamran: 'shocked' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'telefonlarını pəncərədən atdılar.', en: 'they threw their phone out of the window.' }, moods: { kamran: 'shocked', lale: 'shocked', noxud: 'shocked' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'deməli, xətt boşaldı? bir də zəng edim!', en: 'so the line is free now? one more call!' }, moods: { noxud: 'smug', kamran: 'crying', lale: 'furious' } },
    ],
  },
  parts: [whichErrors, waiting, timeouts, circuit, library, payment],
  mistakes: [
    {
      title: { az: 'hər qatda ayrıca retry yazmaq', en: 'retries in every layer' },
      wrong: run(layers(3), 'calls: 9'),
      right: run(layers(1), 'calls: 3'),
      why: {
        az: 'iki qatın hərəsi 3 dəfə cəhd edir: 3 × 3 = 9 sorğu. beş qatda bu, 243 olardı. retry-ı bir yerdə saxla.',
        en: 'two layers try 3 times each: 3 × 3 = 9 requests. with five layers it would be 243. keep the retries in one place.',
      },
    },
    {
      title: { az: 'hər sorğuya yeni circuit breaker yaratmaq', en: 'a new circuit breaker for every request' },
      wrong: run(`for (int now = 0; now < 5; now++)
{
    var breaker = new Breaker();
    Console.WriteLine(breaker.Call(now, false));
}`, 'error\nerror\nerror\nerror\nerror', { after: `\n\n${breaker}` }),
      right: run(`var breaker = new Breaker();
for (int now = 0; now < 5; now++)
{
    Console.WriteLine(breaker.Call(now, false));
}`, 'error\nerror\nerror\nblocked\nblocked', { after: `\n\n${breaker}` }),
      why: {
        az: 'breaker xətaları sayır. hər dəfə yenisini yaratsan, sayğac sıfırdan başlayır və o, heç vaxt open olmur. eyni servisə gedən sorğular bir breaker-i paylaşmalıdır.',
        en: 'a breaker counts errors. if you make a new one each time, the count starts at zero, and it never opens. requests to the same service have to share one breaker.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'retry: yalnız keçici xətada (408, 429, 500-lər) və hədlə', en: 'retry: only after a transient error (408, 429, the 500s), and with a limit' },
      { az: 'backoff gözləməni uzadır, jitter hamının birdən qayıtmasının qarşısını alır', en: 'backoff makes the waits longer, jitter keeps everybody from coming back at once' },
      { az: 'hər sorğuya timeout qoy. `HttpClient`-in default-u 100 saniyədir', en: 'put a timeout on every request. the default of `HttpClient` is 100 seconds' },
      { az: 'circuit breaker: closed keçirir, open bloklayır, half-open sınayır', en: 'circuit breaker: closed lets through, open blocks, half-open tries' },
      { az: '`AddStandardResilienceHandler` hamısını qoşur, amma `POST`-u da təkrarlayır', en: '`AddStandardResilienceHandler` adds it all, but it retries a `POST` too' },
      { az: 'ödənişi təkrarlayanda bütün cəhdlər eyni idempotency key-i daşısın', en: 'when you repeat a payment, all attempts carry the same idempotency key' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'hamının servisi nasazdır! hər kəsə lazım olan aləti ver.', en: 'everybody has trouble with a service! give each of them the right tool.' },
    customers: [
      { who: 'lale', order: { az: 'xəritə servisi bir dəfə 503 verdi. bir an sonra düzəlir!', en: 'the map service gave one 503. it’s usually fine a moment later!' }, answers: [{ az: 'bir az gözlə, retry et', en: 'wait a little, then retry' }, same('circuit breaker'), same('idempotency key')] },
      { who: 'dolma', order: { az: 'hava servisi cavab vermir. xəta da vermir. gözləyirəm.', en: 'the weather service gives no answer. no error either. i wait.' }, answers: [same('timeout'), same('jitter'), same('idempotency key')] },
      { who: 'xezri', order: { az: 'min telefon eyni saniyədə qayıdır! qapını yıxdılar!', en: 'a thousand phones come back in the same second! there goes the door!' }, answers: [same('jitter'), same('timeout'), same('idempotency key')] },
      { who: 'nergiz', order: { az: 'SMS servisi bir saatdır işləmir. hər qonaq boşuna gözləyir!', en: 'the SMS service has been down for an hour. each guest waits for nothing!' }, answers: [same('circuit breaker'), { az: 'daha çox retry', en: 'more retries' }, same('idempotency key')] },
      { who: 'noxud', order: { az: 'pulu göndərdim, cavab itdi! bir də göndərim, amma iki dəfə çıxmasın!', en: 'i sent the money and the answer got lost! i want to send it again, but pay once!' }, answers: [same('idempotency key'), same('jitter'), same('circuit breaker')] },
      { who: 'kamran', order: { az: 'cavab 404-dür. sübut: belə səhifə yoxdur.', en: 'the answer is a 404. the evidence: there is no such page.' }, answers: [{ az: 'retry etmə, ünvanı yoxla', en: 'no retry, check the address' }, { az: 'backoff ilə retry et', en: 'retry with backoff' }, same('circuit breaker')] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: build resilient HTTP apps', url: 'https://learn.microsoft.com/en-us/dotnet/core/resilience/http-resilience' },
    { title: 'Polly: retry', url: 'https://www.pollydocs.org/strategies/retry.html' },
    { title: 'Polly: circuit breaker', url: 'https://www.pollydocs.org/strategies/circuit-breaker.html' },
    { title: 'AWS: timeouts, retries, and backoff with jitter', url: 'https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter' },
    { title: 'Stripe: idempotent requests', url: 'https://docs.stripe.com/api/idempotent_requests' },
    { title: 'Microsoft Learn: HttpClient.Timeout', url: 'https://learn.microsoft.com/en-us/dotnet/api/system.net.http.httpclient.timeout' },
  ],
}
