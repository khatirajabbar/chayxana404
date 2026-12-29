import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  AlertAt80, AverageLine, ByFeature, CallCard, FailedCard, LongAnswerCost, LongChatCost, MetricNames, NothingKnown, OtherQuestions, OverBudget,
  PoemProps, ShortCost, ShorterPrompt, SmallerModel, SpanCard, SpanWithText, StopAtBudget, ThreeTimes, TwoPercentiles, TwoTimes,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// A program: the shown code, and the folded lines around it.
type Program = Example & { prints: string }
const run = (code: string, prints: string, around: { before?: string; after?: string } = {}): Program => ({ language: 'csharp', code, prints, ...around })

// ---- part 1 ----

const clockAndLog = `#:package Microsoft.Extensions.Logging.Console@10.0.10
#:package Microsoft.Extensions.TimeProvider.Testing@10.11.1
#:property PublishAot=false
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Time.Testing;

using var factory = LoggerFactory.Create(logging =>
    logging.AddSimpleConsole(options =>
        options.SingleLine = true));
var log = factory.CreateLogger("AI");

// A fake clock: our pretend model turns it.
var clock = new FakeTimeProvider();

`
const pretendModel = `

// Not a real model: the answer and the numbers are ours.
Answer AskModel(string question)
{
    clock.Advance(TimeSpan.FromMilliseconds(1200));
    return new Answer("until ten", 300, 40);
}

record Answer(string Text, int Input, int Output);`
const silentModel = `

// Not a real model: it stays silent for nine seconds.
Answer AskModel(string question)
{
    clock.Advance(TimeSpan.FromSeconds(9));
    throw new TimeoutException();
}

record Answer(string Text, int Input, int Output);`
const streamingModel = `

// Not a real model: the pieces and the times are ours.
IEnumerable<string> StreamModel(string question)
{
    clock.Advance(TimeSpan.FromMilliseconds(400));
    yield return "until ";
    clock.Advance(TimeSpan.FromMilliseconds(2600));
    yield return "ten";
}`

const perCall: Part = {
  title: { az: 'hər çağırışdan nə yazırıq?', en: 'what do we write down about each call?' },
  paragraphs: [
    {
      az: 'adi funksiya hər dəfə eyni işi görür. AI modelə çağırış isə belə deyil: bir sual qısa cavab alır, o biri üç səhifə, və hərəsinin öz qiyməti, öz vaxtı var. hesab ayın sonunda gəlir. ona görə hər çağırışdan bir log sətri qalmalıdır.',
      en: 'an ordinary function does the same work each time. a call to an AI model doesn’t: one question gets a short answer, another gets three pages, and each has its own price and its own time. the bill comes at the end of the month. so each call should leave one line in the log.',
    },
    {
      az: 'bu sətirdə beş şey olsun: saytın hansı işi (feature, məsələn `chat`) və hansı model, prompt-un versiyası, input və output token-lər, vaxt, nəticə. token mətnin kiçik parçasıdır, input sənin göndərdiyin, output modelin yazdığıdır. bəzi modellər cavabdan əvvəl düşünür, o token-lər də output sayılır və ödənilir. ona görə mətnin uzunluğuna yox, cavabla gələn token sayına bax. vaxta latency (gecikmə) deyilir: sualdan cavaba qədər keçən müddət. alınmayan çağırışı da yaz: ən yavaşlar çox vaxt məhz timeout olanlardır.',
      en: 'put five things on that line: which feature and which model, the version of the prompt, the input and output tokens, the time, and the result. a token is a small piece of text: input is what you send, output is what the model writes. some models think before they answer, and those tokens count and cost as output too. so don’t go by the length of the text, go by the token count that comes with the answer. the time is called latency: how long it takes from the question to the answer. write down calls that failed too: the slowest ones are often those that timed out.',
    },
    {
      az: 'sualın və cavabın mətnini bura yazma: içində qonağın şəxsi məlumatı və ya sirri ola bilər. niyə belədir və mətn lazım olsa nə etməli, “müşahidə: structured logging və health check-lər” dərsində var. bu dərsdə əsl model çağırılmır: cavablar, vaxtlar və token sayları bizimdir.',
      en: 'don’t write the text of the question or the answer here: it can hold personal data or secrets of a guest. the lesson “observability: structured logging and health checks” says why, and what to do if you need the texts. no real model is called in this lesson: the answers, the times and the token counts are ours.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran bir çağırışın izini axtarır. nə qalıb?', en: 'kamran looks for the traces of one call. what is left of it?' },
  choices: [
    {
      label: { az: 'yalnız cavab', en: 'only the answer' },
      mood: 'crying',
      says: { az: 'şahid cavab verdi və yoxa çıxdı…', en: 'the witness answered and vanished…' },
      example: run(`var answer = AskModel("when do you close?");
Console.WriteLine(answer.Text);`, 'until ten', { before: clockAndLog, after: pretendModel }),
      meaning: {
        az: 'qonaq razıdır, amma sabah “dünən niyə yavaş idi?” və ya “hesab niyə artıb?” deyə soruşsalar, cavab yoxdur. bunu sonradan öyrənmək olmur.',
        en: 'the guest is happy, but if somebody asks tomorrow “why was it slow?” or “why did the bill grow?”, there is no answer. you can’t find that out afterwards.',
      },
      Picture: NothingKnown,
    },
    {
      label: { az: 'bir log sətri', en: 'one line in the log' },
      mood: 'happy',
      says: { az: 'vaxt, yer, miqdar! hər şey burada!', en: 'time, place, amount! it’s all here!' },
      example: run(`long start = clock.GetTimestamp();
var answer = AskModel("when do you close?");
var time = clock.GetElapsedTime(start);

log.LogInformation(
    "{Feature} {Prompt}: {In}+{Out} tokens, {Ms} ms",
    "chat", "v3", answer.Input, answer.Output,
    time.TotalMilliseconds);`, 'info: AI[0] chat v3: 300+40 tokens, 1200 ms', { before: clockAndLog, after: pretendModel }),
      meaning: {
        az: '`GetTimestamp` başlanğıcı yadda saxlayır, `GetElapsedTime` ondan keçən vaxtı verir. burada saat saxtadır, əslində `TimeProvider.System` olur. sual və cavab sətirdə yoxdur. qısa olsun deyə modelin adını yazmadıq, sən onu da yaz.',
        en: '`GetTimestamp` remembers the start, `GetElapsedTime` gives the time since then. the clock here is a fake one, for real it is `TimeProvider.System`. the question and the answer are not in the line. to keep it short we left out the name of the model, but you should write that too.',
      },
      Picture: CallCard,
    },
    {
      label: { az: 'alınmayan çağırış', en: 'a call that failed' },
      mood: 'shocked',
      says: { az: 'cavab yoxdur, amma doqquz saniyə var!', en: 'no answer, but nine seconds are gone!' },
      example: run(`long start = clock.GetTimestamp();
try
{
    AskModel("when do you close?");
}
catch (TimeoutException)
{
    var time = clock.GetElapsedTime(start);
    log.LogError("{Feature} {Result}, {Ms} ms",
        "chat", "timeout", time.TotalMilliseconds);
}`, 'fail: AI[0] chat timeout, 9000 ms', { before: clockAndLog, after: silentModel }),
      meaning: {
        az: 'yalnız alınan çağırışları yazsan, ən yavaş olanlar siyahıdan düşür və hər şey yaxşı görünür. token sayı burada bilinmir, amma pulsuz olduğunu düşünmə: server cavabı yazıb göndərə bilməmiş ola bilər. (qısa olsun deyə exception-un özünü logger-ə vermədik.)',
        en: 'if you only write down the calls that worked, the slowest ones are missing and everything looks fine. the tokens are unknown here, but don’t take it for free: the server may have written an answer that never arrived. (to keep it short, we didn’t pass the exception itself to the logger.)',
      },
      Picture: FailedCard,
    },
    {
      label: { az: 'streaming: iki vaxt', en: 'streaming: two times' },
      mood: 'smug',
      says: { az: 'ilk söz tez gəldi. qalanı… düşünürdü.', en: 'the first word came fast. the rest… was thinking.' },
      example: run(`long start = clock.GetTimestamp();
double first = 0;
foreach (string piece in StreamModel("open?"))
{
    if (first == 0) { first = Since(start); }
}
Console.WriteLine($"first {first} ms");
Console.WriteLine($"whole {Since(start)} ms");

double Since(long begin) =>
    clock.GetElapsedTime(begin).TotalMilliseconds;`, 'first 400 ms\nwhole 3000 ms', { before: clockAndLog, after: streamingModel }),
      meaning: {
        az: 'cavab hissə-hissə gələndə qonaq ilk sözü nə vaxt gördüyünü hiss edir (time to first token), sən isə bütün müddəti də bilməlisən. ikisini ayrı yaz. streaming-in özü “cavabları real vaxtda göstərmək (streaming)” dərsindədir.',
        en: 'when an answer arrives in pieces, a guest feels when the first word appears (the time to first token), but you need to know the whole time as well. write down both. streaming itself is in the lesson “streaming responses in real time”.',
      },
      Picture: TwoTimes,
    },
  ],
}

// ---- part 2 ----

const prices = `// Our own made-up prices, in manat for a million tokens.
decimal inputPrice = 3;
decimal outputPrice = 15;

`
const costOf = `

decimal Cost(int input, int output)
{
    return (input * inputPrice
        + output * outputPrice) / 1_000_000;
}`

const cost: Part = {
  title: { az: 'token-lərdən qiymətə', en: 'from tokens to a price' },
  paragraphs: [
    {
      az: 'qiymət çox vaxt bir milyon token üçün yazılır, input və output üçün ayrıca. düstur belədir: input × input qiyməti + output × output qiyməti, sonra hamısı bir milyona bölünür. pul üçün `double` yox, `decimal` götür.',
      en: 'prices are usually given for a million tokens, separately for input and output. the formula: input × the input price + output × the output price, and then divide it all by a million. for money use `decimal`, not `double`.',
    },
    {
      az: 'bu dərsin qiymətləri uydurmadır: input 3 manat, output 15 manat. əsl qiymətlər modeldən asılıdır və dəyişir, ona görə onları koda səpmə: bir yerdə, tarixi ilə saxla. cache-dən oxunan token-in ayrıca qiyməti var, bu “prompt caching ilə xərc və performans” dərsindədir. dəqiq məbləği isə həmişə provider-in hesabı deyir.',
      en: 'the prices in this lesson are made up: 3 manat for input, 15 manat for output. real prices depend on the model and change, so don’t scatter them over your code: keep them in one place, with a date. tokens read from a cache have a price of their own, see the lesson “cost and performance optimization with prompt caching”. the exact sum is always the one on the provider’s bill.',
    },
    {
      az: 'söhbətdə hər sualla bütün əvvəlki yazışma da yenidən göndərilir. ona görə uzun söhbətdə qısa sualın da input-u böyük olur. xərci feature-lərə görə topla, onda pulun hara getdiyi görünür.',
      en: 'in a conversation, the whole earlier chat is sent again with each question. so in a long chat even a short question has a large input. add up the cost for each feature, and you see where the money goes.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo hesabı görüb qaynayır. hansı çağırış bahadır?', en: 'samo sees the bill and boils. which call is the expensive one?' },
  choices: [
    {
      label: { az: 'qısa sual, qısa cavab', en: 'a short question and answer' },
      mood: 'happy',
      says: { az: 'qəpik də deyil! bir stəkan da süz.', en: 'not even a penny! pour another one.' },
      example: run('Console.WriteLine(Cost(input: 300, output: 40));', '0.0015', { before: prices, after: costOf }),
      meaning: {
        az: '300 × 3 = 900, 40 × 15 = 600, cəmi 1500, bölünsün bir milyon: 0.0015 manat. kiçik görünür, amma gündə min belə çağırış 1.5 manatdır.',
        en: '300 × 3 = 900, 40 × 15 = 600, together 1500, divided by a million: 0.0015 manat. it looks tiny, but a thousand such calls a day cost 1.5 manat.',
      },
      Picture: ShortCost,
    },
    {
      label: { az: 'qısa sual, uzun cavab', en: 'a short question, a long answer' },
      mood: 'shocked',
      says: { az: 'əzizim, saatı soruşdum, dastan gəldi!', en: 'my dear, i asked the time and got a saga!' },
      example: run('Console.WriteLine(Cost(input: 300, output: 800));', '0.0129', { before: prices, after: costOf }),
      meaning: {
        az: 'sual eynidir, cavab uzundur: qiymət 0.0015-dən 0.0129-a qalxdı. pulun çoxu output-dadır. prompt-da qısa cavab istə. `max_tokens` cavabı kəsir, modelə qısa yazmağı öyrətmir.',
        en: 'the same question with a long answer: from 0.0015 up to 0.0129. most of the money is in the output. ask for a short answer in the prompt. `max_tokens` cuts an answer off, it doesn’t teach the model to be brief.',
      },
      Picture: LongAnswerCost,
    },
    {
      label: { az: 'uzun söhbətdə qısa sual', en: 'a short question in a long chat' },
      mood: 'sleepy',
      says: { az: 'hər dəfə hekayəni əvvəldən danışırıq…', en: 'we tell the story from the start each time…' },
      example: run('Console.WriteLine(Cost(input: 3000, output: 40));', '0.0096', { before: prices, after: costOf }),
      meaning: {
        az: 'yeni sual bir cümlədir, input isə 3000 token: qalanı köhnə yazışmadır. söhbəti qısaltmaq və ya xülasə etmək kömək edir, amma model unudulan şeyi bilməyəcək.',
        en: 'the new question is one sentence, but the input has 3000 tokens: the rest is the old chat. shortening or summarising it helps, but the model won’t know what you dropped.',
      },
      Picture: LongChatCost,
    },
    {
      label: { az: 'bir günün xərci, feature-lərə görə', en: 'one day, feature by feature' },
      mood: 'furious',
      says: { az: 'menyu yazısı?! onu heç kim oxumur!', en: 'the menu texts?! nobody reads those!' },
      example: run(`var chat = Cost(input: 300, output: 40) * 1000;
var menu = Cost(input: 300, output: 800) * 500;

Console.WriteLine($"chat: {chat:0.00}");
Console.WriteLine($"menu text: {menu:0.00}");`, 'chat: 1.50\nmenu text: 6.45', { before: prices, after: costOf }),
      meaning: {
        az: '`chat` iki dəfə çox çağırılıb, amma pulu `menu text` yeyir. yalnız ümumi məbləği görsəydin, yanlış yeri düzəldə bilərdin. `0.00` iki rəqəm göstərir.',
        en: '`chat` was called twice as often, but `menu text` eats the money. with only the total you might have repaired the wrong place. `0.00` shows two digits.',
      },
      Picture: ByFeature,
    },
  ],
}

// ---- part 3 ----

const tenTimes = `// Ten answer times in ms, made up and already sorted.
int[] times = [800, 900, 900, 1000, 1000,
    1000, 1100, 1100, 1200, 11000];

`
const percentile = `

// Nearest rank: count p percent of the list, rounded up.
int Percentile(int[] sorted, int p)
{
    int rank = (int)Math.Ceiling(
        sorted.Length * p / 100.0);
    return sorted[rank - 1];
}`

const latency: Part = {
  title: { az: 'orta vaxt yalan danışa bilər', en: 'an average can mislead you' },
  paragraphs: [
    {
      az: 'bir çağırışın vaxtı az şey deyir, minlərlə vaxtı isə bir-bir oxumaq olmur. orta qiymət (average) rahatdır, amma bir çox yavaş çağırış onu yuxarı çəkir və heç kimin görmədiyi bir rəqəm çıxır.',
      en: 'the time of one call says little, and nobody can read thousands of them. an average is handy, but one very slow call pulls it up, and the result can be a number that no guest has ever seen.',
    },
    {
      az: 'percentile başqa sual verir. p50: çağırışların ən azı yarısı bu vaxta qədər bitib, yəni adi qonaq. p95: 100 çağırışdan ən azı 95-i bu vaxta qədər bitib, qalan ən çoxu 5-i bundan yavaş ola bilər. p95 bədbəxt qonaqları göstərir.',
      en: 'a percentile asks something else. p50: at least half of the calls were done by this time, so this is the ordinary guest. p95: at least 95 of 100 calls were done by this time, and at most 5 can be slower. p95 shows you the unlucky guests.',
    },
    {
      az: 'biz belə hesablayırıq (nearest rank): vaxtları sırala, neçə vaxt varsa, onun faizini tap, yuxarı yuvarlaqlaşdır, həmin yerdəki vaxtı götür. 10 vaxtın p95-i: 10 × 95 / 100 = 9.5, yuxarı yuvarlaqlaşanda 10, yəni onuncu vaxt. başqa alətlər iki qonşu vaxt arasında hesablaya bilər, ona görə onların rəqəmi bir az fərqlənir. az vaxtla p95 çox şey demir: üç vaxtın p95-i elə ən yavaşıdır.',
      en: 'we calculate it like this (nearest rank): sort the times, take the percent of how many there are, round up, and take the time at that place. p95 of 10 times: 10 × 95 / 100 = 9.5, rounded up that is 10, so the tenth time. other tools may work out a value between two neighbours, so their number can differ a little. with few times p95 says little: the p95 of three times is just the slowest one.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'on çağırış olub, biri dolmanı çox gözlətdi. hansı rəqəmə baxsın?', en: 'ten calls came in, and one of them kept dolma waiting. which number is worth a look?' },
  choices: [
    {
      label: { az: 'orta vaxta', en: 'the average' },
      mood: 'sleepy',
      says: { az: 'iki saniyə? mən on bir gözlədim…', en: 'two seconds? i waited eleven…' },
      example: run('Console.WriteLine($"average: {times.Average()} ms");', 'average: 2000 ms', { before: tenTimes }),
      meaning: {
        az: 'on vaxtın heç biri 2000 deyil. doqquz qonaq təxminən 1 saniyə, biri 11 saniyə gözləyib. orta rəqəm nə birincilərə uyğundur, nə sonuncuya. siyahı “bütün fayl”-dadır.',
        en: 'none of the ten times is 2000. nine guests waited about 1 second and one waited 11. the average fits neither the nine nor the one. the list is in “the whole file”.',
      },
      Picture: AverageLine,
    },
    {
      label: { az: 'p50 və p95-ə', en: 'p50 and p95' },
      mood: 'shocked',
      says: { az: 'on bir saniyə! bax, bu mənəm!', en: 'eleven seconds! look, that’s me!' },
      example: run(`Console.WriteLine($"p50: {Percentile(times, 50)} ms");
Console.WriteLine($"p95: {Percentile(times, 95)} ms");`, 'p50: 1000 ms\np95: 11000 ms', { before: tenTimes, after: percentile }),
      meaning: {
        az: 'iki rəqəm iki hekayə danışır: adi qonaq 1 saniyə, ən bədbəxti 11 saniyə gözləyib. amma 10 vaxtda p95 elə ən yavaş vaxtdır, bir çağırış onu dəyişir.',
        en: 'two numbers tell two stories: an ordinary guest waited 1 second, the unluckiest one 11. but with 10 times, p95 is just the slowest one, and a single call changes it.',
      },
      Picture: TwoPercentiles,
    },
    {
      label: { az: 'cəmi üç çağırışın p95-inə', en: 'the p95 of only three calls' },
      mood: 'smug',
      says: { az: 'üç nəfərdən statistika. əla. yatdım.', en: 'statistics from three people. great. good night.' },
      example: run(`int[] few = [900, 1000, 4000];

Console.WriteLine($"p50: {Percentile(few, 50)} ms");
Console.WriteLine($"p95: {Percentile(few, 95)} ms");
Console.WriteLine($"slowest: {few.Max()} ms");`, 'p50: 1000 ms\np95: 4000 ms\nslowest: 4000 ms', { after: percentile }),
      meaning: {
        az: 'üç rəqəmin 95 faizi yenə sonuncudur. bizim üsulla p95 yalnız 20 vaxtdan başlayaraq ən yavaşdan ayrılır, etibarlı olması üçün isə yüzlərlə vaxt yaxşıdır. yanında həmişə neçə çağırış olduğunu yaz.',
        en: '95 percent of three numbers is the last one again. with our way of counting, p95 only starts to differ from the slowest time at 20 times, and to trust it, hundreds are better. always write down next to it how many calls there were.',
      },
      Picture: ThreeTimes,
    },
  ],
}

// ---- part 4 ----

const day = `// A made-up day: what each hour costs, in manat.
decimal[] hours = [2, 1, 1, 0.5m, 0.9m];
decimal budget = 5;
decimal spent = 0;

`

const budgets: Part = {
  title: { az: 'büdcə və alert', en: 'a budget and an alert' },
  paragraphs: [
    {
      az: 'log özü səni çağırmır. alert bir qaydadır: rəqəm həddi keçəndə bir insana xəbər gedir. yaxşı alert bir iş tələb edir. hər xırda şeyə çalan zəngi isə bir həftəyə hamı eşitməməyə öyrəşir.',
      en: 'a log doesn’t call you by itself. an alert is a rule: when a number passes a limit, a person gets a message. a good alert asks for something to be done. and a bell that rings for every little thing is one that everybody stops hearing after a week.',
    },
    {
      az: 'xərc üçün gündəlik büdcə qoy. iki hədd olsun: 80 faizdə insana xəbər ver, büdcəyə sığmayanda modeli çağırma. onda qonaq səhv yox, sadə bir cavab almalıdır, məsələn “köməkçi bu gün yorulub, bizə zəng et”.',
      en: 'set a budget for each day. use two limits: at 80 percent tell a person, and when a call no longer fits the budget, don’t call the model. the guest should then get a plain answer and not an error, like “the assistant is tired today, please phone us”.',
    },
    {
      az: 'vaxt üçün də belədir: bir yavaş çağırışa yox, məsələn son bir saatın p95-inə hədd qoy. bir qonaq bütün büdcəni yeyə bilər, ona görə hər qonağa da ayrıca hədd lazımdır. bir çox provider öz səhifəsində də xərc həddi qoymağa imkan verir: onu da qoy, sənin kodunda səhv ola bilər.',
      en: 'the same goes for time: don’t set a limit on one slow call, but on the p95 of the last hour, for example. one guest can eat the whole budget, so each guest needs a limit too. many providers also let you set a spending limit on their own page: use that as well, because your code can have a mistake.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'günə 5 manat var, hər saat pul gedir. nərgiz nə etsin?', en: 'there are 5 manat for the day, and each hour costs money. what does nərgiz do?' },
  choices: [
    {
      label: { az: 'axşam baxsın', en: 'look in the evening' },
      mood: 'furious',
      says: { az: 'beş dedim! kim qırx qəpik artıq xərclədi?!', en: 'i said five! who spent forty more?!' },
      example: run(`foreach (decimal cost in hours)
{
    spent += cost;
}
Console.WriteLine($"spent {spent} of {budget}");`, 'spent 5.4 of 5', { before: day }),
      meaning: {
        az: 'saatların xərci uydurmadır və “bütün fayl”-dadır. rəqəm düzdür, amma gec gəldi: pul artıq gedib. dövrə girib modeli təkrar-təkrar çağıran bir proqram bir gecədə daha çox xərcləyə bilərdi.',
        en: 'what each hour costs is made up and stands in “the whole file”. the sum is right, but it came too late: the money is gone. a program stuck in a loop that calls the model again and again could have spent far more in one night.',
      },
      Picture: OverBudget,
    },
    {
      label: { az: '80 faizdə xəbər alsın', en: 'get a message at 80 percent' },
      mood: 'smug',
      says: { az: 'dörd manat. indi mətbəxə bir baş çəkim.', en: 'four manat. time to visit the kitchen.' },
      example: run(`bool told = false;
foreach (decimal cost in hours)
{
    spent += cost;
    if (!told && spent >= budget * 0.8m)
    {
        told = true;
        Console.WriteLine($"alert: {spent} of {budget}");
    }
}`, 'alert: 4 of 5', { before: day }),
      meaning: {
        az: '`told` olmasaydı, 80 faizdən sonra hər saat yeni xəbər gələrdi. xəbər insana baxmağa vaxt verir, amma özü heç nəyi dayandırmır: bu gün yenə 5.4 manat xərclənəcək. (`Console` telefona gedən xəbərin yerindədir.)',
        en: 'without `told` there would be a new message each hour after 80 percent. the message gives a person time to look, but it stops nothing by itself: this day still costs 5.4 manat. (the `Console` stands in for a message to a phone.)',
      },
      Picture: AlertAt80,
    },
    {
      label: { az: 'büdcəyə sığmayanı dayandırsın', en: 'stop what doesn’t fit the budget' },
      mood: 'calm',
      says: { az: 'bu günlük bəsdir. sabah gəlin.', en: 'that is enough for today. come back tomorrow.' },
      example: run(`foreach (decimal cost in hours)
{
    if (spent + cost > budget)
    {
        Console.WriteLine("no call: over budget");
        continue;
    }
    spent += cost;
}
Console.WriteLine($"spent {spent} of {budget}");`, 'no call: over budget\nspent 4.5 of 5', { before: day }),
      meaning: {
        az: 'yoxlama çağırışdan əvvəldir. amma əsl qiymət cavabdan sonra bilinir, ona görə əvvəlcə təxmin edirsən: input-u sayırsan, output üçün `max_tokens` götürürsən. eyni anda gələn çağırışlar da həddi bir az keçə bilər.',
        en: 'the check comes before the call. but the real cost is known only after the answer, so you estimate first: count the input, and take `max_tokens` for the output. calls that run at the same moment can still go a little over the limit.',
      },
      Picture: StopAtBudget,
    },
  ],
}

// ---- part 5 ----

const telemetryHead = `#:package Microsoft.Extensions.AI@10.11.1
#:package OpenTelemetry@1.22.0
#:package OpenTelemetry.Exporter.InMemory@1.22.0
#:property PublishAot=false
using System.Diagnostics;
using Microsoft.Extensions.AI;
using OpenTelemetry;
using OpenTelemetry.Metrics;
using OpenTelemetry.Trace;

`
const spansHere = `${telemetryHead}// The exporter puts the finished spans into this list.
var spans = new List<Activity>();
using var tracing = Sdk.CreateTracerProviderBuilder()
    .AddSource("tea-house")
    .AddInMemoryExporter(spans)
    .Build();

`
const metricsHere = `${telemetryHead}// The exporter puts the metrics into this list.
var metrics = new List<Metric>();
using var meters = Sdk.CreateMeterProviderBuilder()
    .AddMeter("tea-house")
    .AddInMemoryExporter(metrics)
    .Build();

`
const fakeChat = `

// Not a real model: the answer and the token counts are ours.
class FakeModel : IChatClient
{
    public Task<ChatResponse> GetResponseAsync(
        IEnumerable<ChatMessage> messages,
        ChatOptions? options = null,
        CancellationToken stop = default)
    {
        var text = new ChatMessage(ChatRole.Assistant, "until ten");
        return Task.FromResult(new ChatResponse(text)
        {
            ModelId = "our-model",
            Usage = new()
            {
                InputTokenCount = 300,
                OutputTokenCount = 40,
            },
        });
    }

    public IAsyncEnumerable<ChatResponseUpdate>
        GetStreamingResponseAsync(
            IEnumerable<ChatMessage> messages,
            ChatOptions? options = null,
            CancellationToken stop = default)
    {
        throw new NotSupportedException();
    }

    public object? GetService(Type type, object? key = null)
    {
        if (type != typeof(ChatClientMetadata)) { return null; }
        return new ChatClientMetadata(
            "tea-house", null, "our-model");
    }

    public void Dispose() { }
}`
const showSpan = `

tracing.ForceFlush();
Console.WriteLine("span: " + spans[0].DisplayName);
foreach (var field in spans[0].TagObjects)
{
    if (field.Key.Contains("usage"))
    {
        Console.WriteLine(field.Key + ": " + field.Value);
    }
    // The messages are long JSON, we only print the texts in it.
    if (field.Key.Contains("messages"))
    {
        foreach (string line in $"{field.Value}".Split('\\n'))
        {
            if (line.Contains("content"))
            {
                Console.WriteLine(field.Key + ": " + line.Trim());
            }
        }
    }
}`

const telemetry: Part = {
  title: { az: 'OpenTelemetry: hazır ölçü', en: 'OpenTelemetry: ready-made measuring' },
  paragraphs: [
    {
      az: 'hər şeyi əllə ölçmək lazım deyil. OpenTelemetry açıq standartdır: proqram ölçdüklərini hansı formada yazır və başqa proqramlara necə göndərir. onda bir gün qrafik çəkən proqramı dəyişsən, öz kodunu yenidən yazmırsan.',
      en: 'you don’t have to measure everything by hand. OpenTelemetry is an open standard for how a program writes down what it measures and sends it to other programs. so if you change the program that draws your charts one day, you don’t rewrite your code.',
    },
    {
      az: 'iki söz lazım olacaq. span bir işin yazısıdır: adı, nə qədər çəkdiyi, sahələri. metric çox işin rəqəmləridir, məsələn token-lərin sayı. exporter onları göndərən hissədir. bizdə o, heç yerə göndərmir, proqramın içindəki siyahıya yığır.',
      en: 'you need two words. a span is the record of one piece of work: its name, how long it took, its fields. a metric is the numbers of many pieces of work, like token counts. the exporter is the part that sends them out. ours sends nothing anywhere, it collects them in a list inside the program.',
    },
    {
      az: '`Microsoft.Extensions.AI` paketində `IChatClient`-ə `UseOpenTelemetry` əlavə edirsən, qalanını o yazır. `EnableSensitiveData` default olaraq `false`-dur: token sayları span-a yazılır, sual və cavab yox. pulu da yazmır, çünki sənin qiymətlərini bilmir. AI üçün sahə adları hələ hazırlanır və dəyişə bilər, ona görə paketi yeniləyəndə qrafiklərini yoxla. paketlər: `dotnet add package Microsoft.Extensions.AI --version 10.11.1` və `dotnet add package OpenTelemetry --version 1.22.0`. əsl saytda siyahının yerinə qrafik proqramına göndərən exporter lazımdır, o, ayrıca paketdir.',
      en: 'with the package `Microsoft.Extensions.AI` you add `UseOpenTelemetry` to an `IChatClient`, and it writes the rest. `EnableSensitiveData` is `false` by default: the token counts go into the span, the question and the answer don’t. the money isn’t there either, because it doesn’t know your prices. the names of the fields for AI are still in development and may change, so check your charts when you update the package. the packages: `dotnet add package Microsoft.Extensions.AI --version 10.11.1` and `dotnet add package OpenTelemetry --version 1.22.0`. a real site needs an exporter that sends to your chart program instead of our list, and that is a separate package.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə modelin yanına bir sayğac qoyur. o nə yazacaq?', en: 'lalə puts a meter next to the model. what will it write down?' },
  choices: [
    {
      label: { az: 'default ayarla bir span', en: 'a span, with the defaults' },
      mood: 'happy',
      says: { az: 'rəqəmlər var, söz-söhbət yoxdur!', en: 'all the numbers and none of the gossip!' },
      example: run(`IChatClient chat = new FakeModel().AsBuilder()
    .UseOpenTelemetry(sourceName: "tea-house")
    .Build();

await chat.GetResponseAsync("call me: 050 404");`, 'span: chat our-model\ngen_ai.usage.input_tokens: 300\ngen_ai.usage.output_tokens: 40', { before: spansHere, after: showSpan + fakeChat }),
      meaning: {
        az: '`sourceName` addır, exporter hansı yazıları yığacağını onunla bilir. span-da başqa sahələr də var, biz yalnız token və mətn sahələrini çap edirik. telefon nömrəsi (uydurmadır) heç yerdə yoxdur.',
        en: '`sourceName` is a name that tells the exporter which records to collect. the span has other fields too, we only print those for tokens and texts. the phone number (a made-up one) is nowhere to be seen.',
      },
      Picture: SpanCard,
    },
    {
      label: same('`EnableSensitiveData = true`'),
      mood: 'shocked',
      says: { az: 'vay! qonağın nömrəsi qrafiklərin yanındadır!', en: 'oh no! the guest’s number is next to the charts!' },
      example: run(`IChatClient chat = new FakeModel().AsBuilder()
    .UseOpenTelemetry(sourceName: "tea-house",
        configure: options =>
            options.EnableSensitiveData = true)
    .Build();

await chat.GetResponseAsync("call me: 050 404");`, 'span: chat our-model\ngen_ai.input.messages: "content": "call me: 050 404"\ngen_ai.output.messages: "content": "until ten"\ngen_ai.usage.input_tokens: 300\ngen_ai.usage.output_tokens: 40', { before: spansHere, after: showSpan + fakeChat }),
      meaning: {
        az: 'indi `messages` sahələrində bütün söhbət var (uzun JSON-dur, biz yalnız mətnləri çap edirik) və span hara gedirsə, o da ora gedir. bunu öz kompüterində, uydurma suallarla sınamaq olar. canlı saytda isə `false` qalsın.',
        en: 'now the `messages` fields hold the whole conversation (it is long JSON, we only print the texts), and it travels wherever the span goes. that is fine on your own computer with made-up questions. on a live site, leave it `false`.',
      },
      Picture: SpanWithText,
    },
    {
      label: { az: 'metric-lər', en: 'the metrics' },
      mood: 'smug',
      says: { az: 'iki sayğac, pulsuz gəldi. xoşuma gəldi.', en: 'two meters came with it for free. i like that.' },
      example: run(`IChatClient chat = new FakeModel().AsBuilder()
    .UseOpenTelemetry(sourceName: "tea-house")
    .Build();

await chat.GetResponseAsync("when do you close?");
meters.ForceFlush();

foreach (var metric in metrics)
{
    Console.WriteLine(
        $"{metric.Name} ({metric.Unit})");
}`, 'gen_ai.client.token.usage ({token})\ngen_ai.client.operation.duration (s)', { before: metricsHere, after: fakeChat }),
      meaning: {
        az: 'token-lər və saniyə ilə vaxt özü ölçülür. p95-i qrafik çəkən proqram bunlardan hesablayır. `ForceFlush` “indi göndər” deməkdir. mötərizədə ölçü vahidi var: token və saniyə (`s`). bunlar paketin 10.11.1 versiyasının adlarıdır, standartın bugünkü mətnində artıq başqa adlar yazılıb.',
        en: 'tokens and the time in seconds are measured for you. the program that draws your charts works out the p95 from them. `ForceFlush` means “send it now”. the unit is in brackets: tokens and seconds (`s`). these are the names in version 10.11.1 of the package, and today’s text of the standard already has other names.',
      },
      Picture: MetricNames,
    },
  ],
}

// ---- part 6 ----

const reportEnd = `

record Report(string Name, decimal Cost, int Right);`
const showReports = `
foreach (var one in reports)
{
    decimal each = one.Cost / one.Right;
    Console.WriteLine($"{one.Name}: {one.Cost}, "
        + $"{one.Right} right, {each:0.0000} per right");
}`

const versions: Part = {
  title: { az: 'iki versiyanı müqayisə etmək', en: 'comparing two versions' },
  paragraphs: [
    {
      az: 'prompt-u və ya modeli dəyişəndə üç şeyə birlikdə bax: xərc, vaxt, keyfiyyət. yalnız ucuzluğa baxsan, pis cavablar “qənaət” kimi görünür. keyfiyyəti necə ölçmək “AI funksiyalarını qiymətləndirmək: eval dataset və metrikalar” dərsindədir, burada onun nəticəsini hazır götürürük.',
      en: 'when you change the prompt or the model, look at three things together: cost, time and quality. if you only look at the price, bad answers look like savings. how to measure quality is in the lesson “evaluating AI features: eval datasets and metrics”, here we take its result as given.',
    },
    {
      az: 'müqayisə ədalətli olsun: hər iki versiyaya eyni sualları ver. bir gün qısa, o biri gün uzun suallar gəlibsə, fərq versiyadan yox, suallardan ola bilər.',
      en: 'keep the comparison fair: give both versions the same questions. if one day brought short questions and the next one long ones, the difference may come from the questions and not from the version.',
    },
    {
      az: 'xərclə keyfiyyəti bir rəqəmdə birləşdirmək olar: düzgün cavabın qiyməti, yəni ümumi xərc bölünsün düzgün cavabların sayına. amma o hər şeyi demir: səhv cavabdan inciyən qonağın qiyməti orada yoxdur. ona görə keyfiyyətə ayrıca aşağı hədd də qoy.',
      en: 'you can put cost and quality into one number: the price of a right answer, so the whole cost divided by the number of right answers. but it doesn’t say everything: the guest who was upset by a wrong answer is not in it. so set a lowest limit for quality as well.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri `v3`-ü daha ucuzu ilə əvəz etmək istəyir. hansı ilə? (rəqəmlər bizimdir)', en: 'xəzri wants to replace `v3` with something cheaper. with what? (the numbers are ours)' },
  choices: [
    {
      label: { az: '`v4`: qısa prompt', en: '`v4`: a shorter prompt' },
      mood: 'happy',
      says: { az: 'artıq sözləri üfürüb apardım!', en: 'i blew the extra words away!' },
      example: run(`Report[] reports =
[
    new("v3", 0.60m, 90),
    new("v4", 0.45m, 91),
];`, 'v3: 0.60, 90 right, 0.0067 per right\nv4: 0.45, 91 right, 0.0049 per right', { after: showReports + reportEnd }),
      meaning: {
        az: 'hər versiya eyni 100 suala cavab verib. xərc dörddə bir azaldı, keyfiyyət düşmədi. 90 ilə 91-in fərqinə sevinmə, 100 sualda bu təsadüf ola bilər. vaxta da bax, sonra dəyiş.',
        en: 'both versions answered the same 100 questions. the cost fell by a quarter and the quality didn’t drop. don’t celebrate 91 against 90, with 100 questions that can be chance. look at the time as well, and then switch.',
      },
      Picture: ShorterPrompt,
    },
    {
      label: { az: '`mini`: yarı qiymətə model', en: '`mini`: a model at half the price' },
      mood: 'crying',
      says: { az: 'yarı qiymətə aldım… çoxu səhv çıxdı…', en: 'i got it at half price… and most of it is wrong…' },
      example: run(`Report[] reports =
[
    new("v3", 0.60m, 90),
    new("mini", 0.30m, 40),
];`, 'v3: 0.60, 90 right, 0.0067 per right\nmini: 0.30, 40 right, 0.0075 per right', { after: showReports + reportEnd }),
      meaning: {
        az: 'hesab iki dəfə azaldı, amma düzgün cavab bahalaşdı: 0.0067-dən 0.0075-ə. üstəlik 100 qonaqdan 60-ı səhv cavab aldı. bu, bizim rəqəmlərdir: başqa işdə kiçik model tamamilə bəs edə bilər.',
        en: 'the bill was halved, but a right answer got dearer: from 0.0067 to 0.0075. and 60 of the 100 guests got a wrong one. these are our numbers: for another task a small model may be quite enough.',
      },
      Picture: SmallerModel,
    },
    {
      label: { az: 'bazar ertəsini çərşənbə axşamı ilə', en: 'monday against tuesday' },
      mood: 'smug',
      says: { az: 'ucuzlaşdı! səbəb? təbii ki, mən!', en: 'it got cheaper! why? because of me, of course!' },
      example: run(`// Input tokens of three questions with v3:
int[] monday = [3000, 2800, 3200];
// and of three other questions with v4:
int[] tuesday = [300, 250, 350];

Console.WriteLine($"v3: {monday.Average()} tokens");
Console.WriteLine($"v4: {tuesday.Average()} tokens");`, 'v3: 3000 tokens\nv4: 300 tokens'),
      meaning: {
        az: '`v4` on dəfə qənaətli görünür, amma çərşənbə axşamı yalnız qısa suallar gəlib. eyni sualları hər ikisinə ver, yoxsa hava ilə prompt-u müqayisə edirsən.',
        en: '`v4` looks ten times leaner, but tuesday’s questions were just shorter. give the same questions to both, or you are comparing the prompt with the weather.',
      },
      Picture: OtherQuestions,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'line-of-a-call', idea: 'per call',
    question: { az: 'hər AI çağırışından bir log sətri yazırsan. oraya nə düşməməlidir?', en: 'you write one log line for each AI call. what should stay out of it?' },
    options: [
      { az: 'qonağın sualının mətni', en: 'the text of the guest’s question' },
      { az: 'prompt-un versiyası', en: 'the version of the prompt' },
      { az: 'output token-lərin sayı', en: 'the number of output tokens' },
      { az: 'cavabın neçə ms çəkdiyi', en: 'how many ms the answer took' },
    ],
    explanation: {
      az: 'mətndə şəxsi məlumat və ya sirr ola bilər. rəqəmlər və versiya isə xərci və vaxtı araşdırmağa bəs edir.',
      en: 'the text can hold personal data or secrets. numbers and a version are enough to look into cost and time.',
    },
  },
  {
    kind: 'choice', id: 'cost-of-a-call', idea: 'cost',
    question: { az: 'bir milyon input token 2 manat, output 10 manatdır. 1000 input və 500 output token neçəyədir?', en: 'a million input tokens cost 2 manat, a million output tokens 10. what do 1000 input and 500 output tokens cost?' },
    options: [same('0.007'), same('0.003'), same('0.012'), same('7')],
    explanation: {
      az: '1000 × 2 = 2000, 500 × 10 = 5000, cəmi 7000. bir milyona böləndə 0.007 manat.',
      en: '1000 × 2 = 2000, 500 × 10 = 5000, together 7000. divided by a million that is 0.007 manat.',
    },
  },
  {
    kind: 'choice', id: 'growing-chat', idea: 'cost',
    question: { az: 'söhbət uzandıqca qısa suallar da bahalaşır. niyə?', en: 'the longer a chat gets, the more even short questions cost. why?' },
    options: [
      { az: 'köhnə yazışma hər dəfə yenidən göndərilir', en: 'the old chat is sent again each time' },
      { az: 'model hər sualda output qiymətini artırır', en: 'the model raises the output price as it goes' },
      { az: 'log-lar da modelə input kimi göndərilir', en: 'the logs are sent to the model as input too' },
      { az: 'gecikmə artdıqca token-lər də bahalaşır', en: 'tokens get dearer when the latency grows' },
    ],
    explanation: {
      az: 'input yalnız son sual deyil, bütün söhbətdir. ona görə hər növbəti sualın input-u böyüyür.',
      en: 'the input is the whole conversation and not just the last question. so it grows with each question.',
    },
  },
  {
    kind: 'output', id: 'average-of-five', idea: 'percentiles',
    example: run(`int[] seconds = [1, 1, 1, 2, 20];
int sum = 0;
foreach (int one in seconds)
{
    sum += one;
}
Console.WriteLine(sum / seconds.Length);`, '5'),
    explanation: {
      az: 'cəm 25-dir, 5-ə böləndə 5 çıxır. amma heç kim 5 saniyə gözləməyib: dörd nəfər ən çoxu 2, biri 20 saniyə.',
      en: 'the sum is 25, divided by 5 that makes 5. but nobody waited 5 seconds: four waited 2 at most, and one waited 20.',
    },
  },
  {
    kind: 'choice', id: 'which-place', idea: 'percentiles',
    question: { az: '40 sıralanmış vaxt var. dərsin üsulu ilə (nearest rank) p95 hansı vaxtdır?', en: 'you have 40 sorted times. counted the way of this lesson (nearest rank), which of them is p95?' },
    options: [
      { az: '38-ci', en: 'number 38' },
      { az: '40-cı', en: 'number 40' },
      { az: '20-ci', en: 'number 20' },
      { az: '35-ci', en: 'number 35' },
    ],
    explanation: {
      az: '40-ın 95 faizi 38-dir, yuvarlaqlaşdırmağa ehtiyac yoxdur. iki çağırış bundan yavaş ola bilər.',
      en: '95 percent of 40 is 38, and there is nothing to round. two calls can be slower than that.',
    },
  },
  {
    kind: 'choice', id: 'good-alert', idea: 'budget',
    question: { az: 'hansı alert ən faydalıdır?', en: 'which alert is the most useful one?' },
    options: [
      { az: 'gündəlik büdcənin 80 faizi xərclənib', en: '80 percent of the daily budget is spent' },
      { az: 'bir çağırış orta vaxtdan yavaş olub', en: 'one call was slower than the average' },
      { az: 'model yeni bir suala cavab verib', en: 'the model has answered a new question' },
      { az: 'ayın hesabı gəlib və ödənilib', en: 'the monthly bill has come and is paid' },
    ],
    explanation: {
      az: 'o vaxtında gəlir və bir iş tələb edir: nə pul yeyir, bax. bir yavaş çağırış hər gün olur, ödənmiş hesab isə gecdir.',
      en: 'it comes in time and asks for something to be done: look at what eats the money. one slow call happens every day, and a paid bill is too late.',
    },
  },
  {
    kind: 'choice', id: 'telemetry-default', idea: 'telemetry',
    question: { az: '`UseOpenTelemetry` əlavə etdin, başqa heç nə dəyişmədin. span-da nə olacaq?', en: 'you added `UseOpenTelemetry` and changed nothing else. what will be in the span?' },
    options: [
      { az: 'token sayları, amma söhbətin mətni yox', en: 'token counts, but no text of the chat' },
      { az: 'söhbətin mətni, amma token sayları yox', en: 'the text of the chat, but no token counts' },
      { az: 'token sayları və onların manatla qiyməti', en: 'token counts and their price in manat' },
      { az: 'yalnız sualın mətni, cavabsız və rəqəmsiz', en: 'only the question, no answer and no numbers' },
    ],
    explanation: {
      az: '`EnableSensitiveData` default olaraq `false`-dur. qiyməti isə paket bilmir, onu sən hesablayırsan.',
      en: '`EnableSensitiveData` is `false` by default. and the package doesn’t know prices, you calculate the cost.',
    },
  },
  {
    kind: 'choice', id: 'right-answer-price', idea: 'versions',
    question: { az: 'hər versiya eyni 100 suala cavab verib. hansında düzgün cavab ən ucuz başa gəlir?', en: 'each version answered the same 100 questions. which one has the cheapest right answers?' },
    options: [
      { az: '0.40 manat, 80 düzgün', en: '0.40 manat, 80 right' },
      { az: '0.30 manat, 50 düzgün', en: '0.30 manat, 50 right' },
      { az: '0.90 manat, 90 düzgün', en: '0.90 manat, 90 right' },
      { az: '0.20 manat, 20 düzgün', en: '0.20 manat, 20 right' },
    ],
    explanation: {
      az: '0.40 / 80 = 0.005. qalanları 0.006, 0.01 və 0.01-dir. ən kiçik hesab ən ucuz düzgün cavab demək deyil.',
      en: '0.40 / 80 = 0.005. the others are 0.006, 0.01 and 0.01. the smallest bill doesn’t mean the cheapest right answer.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-p95', idea: 'percentiles',
    question: { az: 'p95 = 3 saniyə nə deməkdir?', en: 'what does p95 = 3 seconds mean?' },
    options: [
      { az: 'çağırışların ən azı 95 faizi 3 saniyəyə bitib', en: 'at least 95 percent of calls were done in 3 seconds' },
      { az: 'çağırışların 95 faizi 3 saniyədən çox çəkib', en: '95 percent of the calls took longer than 3 seconds' },
      { az: '95 çağırışın orta vaxtı təxminən 3 saniyə olub', en: 'the average time of 95 calls was about 3 seconds' },
    ],
    explanation: { az: 'qalan ən çoxu 5 faiz bundan yavaş ola bilər.', en: 'the rest, 5 percent at most, can be slower.' },
  },
  {
    kind: 'choice', id: 'k-few', idea: 'percentiles',
    question: { az: 'cəmi 3 vaxtın var. onların p95-i nə göstərir?', en: 'you only have 3 times. what does their p95 show?' },
    options: [
      { az: 'ən yavaş çağırışı', en: 'the slowest call' },
      { az: 'adi qonağın vaxtını', en: 'the time of an ordinary guest' },
      { az: 'növbəti 95 çağırışı', en: 'the next 95 calls' },
    ],
    explanation: { az: 'bizim üsulla 95 faiz yuxarı yuvarlaqlaşır və sonuncu vaxta düşür.', en: 'counted our way, 95 percent rounds up to the last time.' },
  },
  {
    kind: 'choice', id: 'k-failed', idea: 'per call',
    question: { az: 'yalnız alınan çağırışların vaxtını yazırsan. nə itir?', en: 'you only write down the time of calls that worked. what gets lost?' },
    options: [
      { az: 'timeout olan ən yavaşlar', en: 'the slowest ones, which timed out' },
      { az: 'prompt-un versiyası və modelin adı', en: 'the version of the prompt and the model' },
      { az: 'qısa cavabların output token-ləri', en: 'the output tokens of the short answers' },
    ],
    explanation: { az: 'onlarsız rəqəmlər yaxşı görünür, qonaqlar isə gözləyir.', en: 'without them the numbers look good while guests are waiting.' },
  },
  {
    kind: 'choice', id: 'k-fair', idea: 'versions',
    question: { az: 'iki prompt-un xərcini müqayisə edirsən. nə eyni olmalıdır?', en: 'you compare the cost of two prompts. what has to be the same?' },
    options: [
      { az: 'verilən suallar', en: 'the questions they get' },
      { az: 'cavabların uzunluğu', en: 'the length of the answers' },
      { az: 'prompt-ların mətni', en: 'the text of the prompts' },
    ],
    explanation: { az: 'yoxsa fərqin prompt-dan, yoxsa suallardan gəldiyini bilmirsən.', en: 'otherwise you can’t tell whether the prompt or the questions made the difference.' },
  },
]

// ---- mistakes and the game ----

const wrongUnit = `int input = 300;
int output = 40;

// Made-up prices: 3 and 15 for a million.
`
const oneCall = (outputLine: string) => `// Prices in manat for a million tokens:
decimal inputPrice = 3;
decimal outputPrice = 15;
int input = 1000;
int output = 2000;

decimal cost = input * inputPrice / 1_000_000;
${outputLine}
Console.WriteLine(cost);`

export const lesson: Lesson = {
  mainIdea: {
    az: 'hər AI çağırışının qiyməti və vaxtı başqadır. hər birindən token-ləri, vaxtı, versiyanı və nəticəni yaz, onda xərci hesablaya, nəyin yavaş olduğunu görə və iki versiyanı ədalətli müqayisə edə bilərsən.',
    en: 'each AI call has its own price and its own time. write down the tokens, the time, the version and the result of each one, and you can calculate the cost, see what is slow and compare two versions fairly.',
  },
  opening: {
    cast: { left: 'dolma', behind: 'xezri', right: 'samo' },
    Props: PoemProps,
    shots: [
      { seconds: 1.8, speaker: 'samo', text: { az: 'AI köməkçimiz bütün gecə işləyib!', en: 'our AI assistant worked all night!' }, moods: { samo: 'happy', xezri: 'happy', dolma: 'sleepy' } },
      { seconds: 1.8, speaker: 'xezri', text: { az: 'bir qonağa doqquz hissəli dastan yazıb!', en: 'it wrote a guest a poem in nine parts!' }, moods: { xezri: 'loving', samo: 'loving', dolma: 'sleepy' } },
      { seconds: 1.6, speaker: 'dolma', text: { az: 'qonaq nə soruşmuşdu?', en: 'what did the guest ask?' }, moods: { dolma: 'calm', xezri: 'happy', samo: 'happy' } },
      { seconds: 1.4, speaker: 'xezri', text: { az: '“açıqsınız?”', en: '“are you open?”' }, moods: { xezri: 'smug', dolma: 'calm', samo: 'shocked' } },
      { seconds: 1.8, speaker: 'samo', text: { az: 'bu nədir? hesab? hər hissəyə görə?!', en: 'what’s this? a bill? for each part?!' }, moods: { samo: 'shocked', xezri: 'shocked', dolma: 'calm' } },
      { seconds: 1.8, speaker: 'dolma', text: { az: '“bəli” yazsaydı, ucuz olardı.', en: '“yes” would have been cheaper.' }, moods: { dolma: 'smug', samo: 'crying', xezri: 'crying' } },
    ],
  },
  parts: [perCall, cost, latency, budgets, telemetry, versions],
  mistakes: [
    {
      title: { az: 'pul hesabında tam ədədlərin bölünməsi', en: 'dividing whole numbers in a sum of money' },
      wrong: run(`${wrongUnit}int cost = (input * 3 + output * 15)
    / 1_000_000;
Console.WriteLine(cost);`, '0'),
      right: run(`${wrongUnit}decimal cost = (input * 3 + output * 15)
    / 1_000_000m;
Console.WriteLine(cost);`, '0.0015'),
      why: {
        az: 'iki `int` böləndə vergüldən sonrası atılır: 1500 / 1000000 sıfırdır, hesabat da “pulsuzdur” deyir. `m` hərfi ədədi `decimal` edir və kəsr qalır.',
        en: 'when you divide two `int`s, everything after the point is dropped: 1500 / 1000000 is zero, and your report says “it’s free”. the letter `m` makes the number a `decimal`, and the fraction stays.',
      },
    },
    {
      title: { az: 'p95-i sıralanmamış siyahıdan götürmək', en: 'taking p95 from a list that isn’t sorted' },
      wrong: run(`int[] times = [1000, 9000, 900, 1100];
Console.WriteLine(Percentile(times, 95));`, '1100', { after: percentile }),
      right: run(`int[] times = [1000, 9000, 900, 1100];
Array.Sort(times);
Console.WriteLine(Percentile(times, 95));`, '9000', { after: percentile }),
      why: {
        az: 'birinci dəfə elə axırıncı gələn çağırışın vaxtı çıxdı, 9 saniyə gözləyən qonaq gizləndi. əvvəl `Array.Sort`, sonra yeri say. (`Percentile` dərsdəki funksiyadır.)',
        en: 'the first time we just got the call that came last, and the guest who waited 9 seconds stayed hidden. first `Array.Sort`, then count the place. (`Percentile` is the function from the lesson.)',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'hər çağırışdan yaz: feature, model, prompt versiyası, token-lər, vaxt, nəticə', en: 'write down for each call: feature, model, prompt version, tokens, time, result' },
      { az: 'sualın və cavabın mətni adi log-a düşməsin', en: 'keep the text of questions and answers out of the ordinary log' },
      { az: 'xərc = (input × qiymət + output × qiymət) / 1 000 000, `decimal` ilə', en: 'cost = (input × price + output × price) / 1,000,000, with `decimal`' },
      { az: 'p50 adi qonaqdır, p95 bədbəxt qonaq. neçə çağırış olduğunu da yaz', en: 'p50 is the ordinary guest, p95 the unlucky one. say how many calls there were' },
      { az: 'büdcə: 80 faizdə insana xəbər, sığmayanda dayan', en: 'budget: at 80 percent tell a person, stop when it no longer fits' },
      { az: 'versiyaları eyni suallarla müqayisə et: xərc, vaxt, keyfiyyət', en: 'compare versions on the same questions: cost, time, quality' },
    ],
  },
  game: {
    kind: 'bug',
    task: { az: 'hesabat 0.009 manat deyir, provider-in hesabı isə 0.033! hansı sətir səhvdir?', en: 'our report says 0.009 manat, but the provider’s bill says 0.033! which line is wrong?' },
    example: { language: 'csharp', code: oneCall('cost += output * inputPrice / 1_000_000;') },
    bugLine: 8,
    explanation: {
      az: 'output token-lər input qiymətinə vurulub. onların öz qiyməti var: 2000 × 15 / 1 000 000 = 0.03.',
      en: 'the output tokens were multiplied by the input price. they have a price of their own: 2000 × 15 / 1,000,000 = 0.03.',
    },
    fixed: run(oneCall('cost += output * outputPrice / 1_000_000;'), '0.033'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: IChatClient (telemetry)', url: 'https://learn.microsoft.com/en-us/dotnet/ai/ichatclient' },
    { title: 'Microsoft Learn: EnableSensitiveData', url: 'https://learn.microsoft.com/en-us/dotnet/api/microsoft.extensions.ai.opentelemetrychatclient.enablesensitivedata' },
    { title: 'OpenTelemetry: .NET', url: 'https://opentelemetry.io/docs/languages/dotnet/' },
    { title: 'OpenTelemetry: conventions for generative AI', url: 'https://github.com/open-telemetry/semantic-conventions-genai' },
    { title: 'Claude: pricing', url: 'https://platform.claude.com/docs/en/about-claude/pricing' },
    { title: 'Claude: rate limits and spend limits', url: 'https://platform.claude.com/docs/en/api/rate-limits' },
  ],
}
