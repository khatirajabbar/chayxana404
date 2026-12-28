import type { Example, Lesson, Part, Question } from '../../types'
import { claudePackage, csharp } from '../../ai-apps-with-dotnet/fakeModel'
import {
  EveryFour, EverySix, FewerPages, FirstReceipt, HouseBook, MarkMoves, MarkOnRules, NameInside, NeverRead, NoMark, OneGuest, Overnight,
  OwnAnswers, RulesFirst, SecondReceipt, ShortAnswer, ShortReceipt, TimeFirst, ToolChanged, TwentyGuests, TwoGuests, WholeHour,
} from './pictures'

// ---- part 1 ----

const sameMethod = `

// How many characters at the beginning are the same?
static int Same(string one, string two)
{
    int count = 0;
    while (count < one.Length && count < two.Length
        && one[count] == two[count])
    {
        count++;
    }
    return count;
}`
const compared = (code: string, prints: string) => csharp(`${code}

Console.WriteLine($"same: {Same(one, two)}");
Console.WriteLine($"all: {one.Length}");${sameMethod}`, prints, `${code}

Console.WriteLine($"same: {Same(one, two)}");
Console.WriteLine($"all: {one.Length}");`)

const sameStart: Part = {
  title: { az: 'cache eyni başlanğıcı saxlayır', en: 'the cache keeps the same beginning' },
  paragraphs: [
    {
      az: 'köməkçin hər sualda eyni qaydaları və eyni sənədi göndərir, model də hər dəfə onları əvvəldən oxuyur. prompt caching bu işi saxlayır: növbəti sorğu eyni sözlərlə başlayırsa, həmin hissə hazır götürülür. belə token-lər ucuzdur və cavab adətən daha tez başlayır.',
      en: 'your assistant sends the same rules and the same document with every question, and the model reads them from the start each time. prompt caching keeps that work: if the next request begins with the same words, that part is taken ready-made. such tokens are cheaper, and the answer usually starts sooner.',
    },
    {
      az: 'cache cavabı saxlamır. model hər suala yenə təzə cavab yazır, saxlanan yalnız oxunmuş başlanğıcdır. bu başlanğıca prefix deyilir.',
      en: 'the cache doesn’t keep answers. the model still writes a new answer to every question, only the part it has read at the beginning is kept. this beginning is called the prefix.',
    },
    {
      az: 'ən vacib qayda: prefix hərfi-hərfinə eyni olmalıdır. fərqli yerdən sonra gələn heç nə sayılmır, eyni olsa belə. ona görə dəyişməyən hissəni əvvələ, dəyişəni (vaxt, ad, sual) sona yaz.',
      en: 'the most important rule: the prefix must be the same letter by letter. nothing after the first difference counts, even if it is the same again. so put what stays the same first and what changes (the time, a name, the question) last.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'iki qonaq, iki sual. noxud prompt-u nədən başlasın?', en: 'two guests, two questions. what does noxud start the prompt with?' },
  choices: [
    {
      label: { az: 'qaydalardan', en: 'the rules' },
      mood: 'happy',
      says: { az: 'qaydalar eynidir! yalnız sualı oxudum!', en: 'the rules are the same! i only read the question!' },
      example: compared(`string rules =
    "we close at 22. tea is 2 manat. ";

string one = rules + "is there cake?";
string two = rules + "are you open?";`, 'same: 32\nall: 46'),
      meaning: {
        az: 'qaydalar bütövlükdə eyni qaldı, fərq yalnız sualda başlayır. (`Same` hərfləri sayır, bu bizim balaca modelimizdir. əsl cache token-lərlə və bütöv bloklarla işləyir.)',
        en: 'all of the rules stayed the same, the difference starts at the question. (`Same` counts letters, it is our own small model. a real cache works with tokens and whole blocks.)',
      },
      Picture: RulesFirst,
    },
    {
      label: { az: 'saatdan', en: 'the time' },
      mood: 'crying',
      says: { az: 'bir dəqiqə keçdi, hamısını yenidən oxudum!', en: 'one minute passed, and i read it all again!' },
      example: compared(`string rules =
    "we close at 22. tea is 2 manat. ";

string one = "12:01 " + rules + "is there cake?";
string two = "12:02 " + rules + "are you open?";`, 'same: 4\nall: 52'),
      meaning: {
        az: 'qaydalar dəyişməyib, amma onlardan əvvəlki bir rəqəm dəyişib. eyni olan yalnız “12:0”-dır. saat lazımdırsa, onu sualın yanına yaz.',
        en: 'the rules did not change, but one digit in front of them did. only “12:0” is the same. if you need the time, write it next to the question.',
      },
      Picture: TimeFirst,
    },
    {
      label: { az: 'qaydaların ortasında ad', en: 'a name inside the rules' },
      mood: 'shocked',
      says: { az: 'yarısına qədər tanış idi!', en: 'i knew it up to the middle!' },
      example: compared(`string one = "we close at 22. hello samo! "
    + "tea is 2 manat. is there cake?";
string two = "we close at 22. hello noxud! "
    + "tea is 2 manat. are you open?";`, 'same: 22\nall: 58'),
      meaning: {
        az: 'çayın qiyməti hər ikisində var, amma addan sonra gəldiyi üçün sayılmır. adı qaydalardan çıxarıb sualın yanına qoy.',
        en: 'both contain the price of tea, but it comes after the name, so it doesn’t count. take the name out of the rules and put it next to the question.',
      },
      Picture: NameInside,
    },
  ],
}

// ---- part 2 ----

// Shows the request that the real SDK would send.
const recorder = `

// It keeps the request instead of sending it to the internet.
class Recorder : HttpMessageHandler
{
    public string Body = "";

    protected override async Task<HttpResponseMessage> SendAsync(
        HttpRequestMessage request, CancellationToken token)
    {
        Body = await request.Content!.ReadAsStringAsync(token);
        return new HttpResponseMessage
        {
            Content = new StringContent("""
                {
                  "id": "msg_1", "type": "message", "role": "assistant",
                  "model": "claude-opus-5-6",
                  "content": [{ "type": "text", "text": "at 22" }],
                  "stop_reason": "end_turn", "stop_sequence": null,
                  "usage": { "input_tokens": 12, "output_tokens": 9 }
                }
                """),
        };
    }
}`
const sent = (code: string, field: string, prints: string) => csharp(`${claudePackage}using System.Text.Json;

string rules = "we close at 22.";
string question = "are you open?";

${code}

var recorder = new Recorder();
var client = new AnthropicClient
{
    ApiKey = "not a real key",
    HttpClient = new HttpClient(recorder),
};
await client.Messages.Create(request);
Console.WriteLine(JsonDocument.Parse(recorder.Body)
    .RootElement.GetProperty("${field}"));${recorder}`, prints, code)
const explicitMark = `var request = new MessageCreateParams
{
    Model = Model.ClaudeOpus5_6,
    MaxTokens = 1024,
    System = new List<TextBlockParam>
    {
        new() { Text = rules,
            CacheControl = new() },
    },
    Messages = [new UserMessageParam
        { Content = question }],
};`
const automaticMark = `var request = new MessageCreateParams
{
    Model = Model.ClaudeOpus5_6,
    MaxTokens = 1024,
    CacheControl = new(),
    System = rules,
    Messages = [new UserMessageParam
        { Content = question }],
};`
const openAi: Example = {
  language: 'json',
  code: `{
  "input": [
    { "role": "developer",
      "content": "we close at 22. …" },
    { "role": "user",
      "content": "are you open?" }
  ],
  "prompt_cache_options": {
    "mode": "implicit",
    "ttl": "30m"
  }
}`,
}

const turnOn: Part = {
  title: { az: 'necə yandırılır?', en: 'how do you turn it on?' },
  paragraphs: [
    {
      az: 'Claude API-də cache-i özün istəyirsən: `cache_control` işarəsi “buraya qədər saxla” deməkdir. sorğunun sırası həmişə belədir: `tools`, `system`, `messages`. işarə qoyduğun yerə qədər hamısı prefix-ə düşür. OpenAI-da isə caching standart olaraq açıqdır.',
      en: 'at the Claude API you ask for the cache yourself: the mark `cache_control` means “keep it up to here”. the order of a request is always `tools`, `system`, `messages`, and everything up to your mark belongs to the prefix. at OpenAI caching is on by default.',
    },
    {
      az: 'prefix-in ən kiçik uzunluğu var. 29 dekabr 2026-da Claude Opus 5.6, Sonnet 5.6 və Haiku 5.5 üçün bu 512 token-dir, bəzi köhnə modellərdə 4096-ya qədər. OpenAI-da GPT-5.6 və sonrakı modellərdə 1024-dür. qısadırsa, Claude API xəta vermir, amma heç nə də saxlamır.',
      en: 'a prefix has a minimum length. on 29 December 2026 it is 512 tokens for Claude Opus 5.6, Sonnet 5.6 and Haiku 5.5, and up to 4,096 for some older models. at OpenAI it is 1,024 for GPT-5.6 and later. if yours is shorter, the Claude API gives no error, it just doesn’t keep it.',
    },
    {
      az: 'ömrü də var. eyni tarixdə Claude-da standart ömür 5 dəqiqədir və hər istifadədə yenidən başlayır, istəsən 1 saat seçirsən. OpenAI-da GPT-5.6 və sonrakılarda ən azı 30 dəqiqədir. bu ədədlər dəyişir: işə başlayanda sənədə bax.',
      en: 'it also has a lifetime. on the same date it is 5 minutes at Claude by default, and it starts again with every use. you can choose 1 hour instead. at OpenAI it is at least 30 minutes for GPT-5.6 and later. these numbers change: look at the docs when you start.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz işarəni hara qoysun?', en: 'where does nərgiz put the mark?' },
  choices: [
    {
      label: { az: 'qaydaların sonuna', en: 'at the end of the rules' },
      mood: 'calm',
      says: { az: 'buraya qədər eynidir. bura işarə.', en: 'the same up to here. mark goes here.' },
      example: sent(explicitMark, 'system', '[{"type":"text","text":"we close at 22.","cache_control":{"type":"ephemeral"}}]'),
      meaning: {
        az: 'çap olunan SDK-nın həqiqətən göndərəcəyi `system` hissəsidir. `ephemeral` “müvəqqəti” deməkdir. hamının ortaq hissəsi bitən yerə qoy: sual hər dəfə fərqlidir, işarə onun üstündə olsa, cache heç vaxt oxunmaz. (mətnimiz nümunə üçün qısadır, əslində saxlanmazdı.)',
        en: 'the output is the `system` part that the SDK would really send. `ephemeral` means “for a short time”. put the mark where the shared part ends: the question is different every time, and with the mark on it the cache would never be read. (our text is short for the example, it would not really be kept.)',
      },
      Picture: MarkOnRules,
    },
    {
      label: { az: 'özü seçsin', en: 'let it choose' },
      mood: 'happy',
      says: { az: 'söhbət uzanır, işarə də gedir. mən otururam.', en: 'the conversation grows, the mark moves. i sit.' },
      example: sent(automaticMark, 'cache_control', '{"type":"ephemeral"}'),
      meaning: {
        az: 'işarə sorğunun özündədir. Claude API onu sonuncu uyğun bloka qoyur və söhbət uzandıqca irəli aparır. uzun söhbət üçün rahatdır. hər sorğuda başqa sual gedirsə və söhbət davam etmirsə, işarəni özün qoy.',
        en: 'the mark stands on the request itself. the Claude API puts it on the last suitable block and moves it forward as the conversation grows. that is handy for a long conversation. if every request is a new question and no conversation goes on, set the mark yourself.',
      },
      Picture: MarkMoves,
    },
    {
      label: { az: 'OpenAI-da', en: 'at OpenAI' },
      mood: 'sleepy',
      says: { az: 'işarəsiz də olur? yaxşı.', en: 'works without a mark? fine.' },
      example: openAi,
      meaning: {
        az: 'bu sətirləri yazmasan da caching işləyir: `implicit` və `30m` GPT-5.6 və sonrakı modellərin standart dəyərləridir. işarəni özün qoymaq da mümkündür (`prompt_cache_breakpoint`). prefix qaydası eynidir. sabit qaydaları `input`-un əvvəlinə, `developer` mesajına yaz: GPT-6.2-dən başlayaraq `instructions` sahəsi sona qoyulur və cache-ə düşmür. (forma sənəddəndir, mətnlər bizimdir.)',
        en: 'caching works even without these lines: `implicit` and `30m` are the defaults of GPT-5.6 and later. you can also set marks yourself (`prompt_cache_breakpoint`). the prefix rule is the same. put rules that stay the same into a `developer` message at the start of `input`: from GPT-6.2 on, the field `instructions` goes to the end and is not cached. (the shape is from the docs, the texts are ours.)',
      },
      Picture: NoMark,
    },
  ],
}

// ---- part 3 ----

const readUsage = `var usage = answer.Usage;
long written = usage.CacheCreationInputTokens ?? 0;
long read = usage.CacheReadInputTokens ?? 0;
long rest = usage.InputTokens;

Console.WriteLine($"written: {written}");
Console.WriteLine($"read: {read}");
Console.WriteLine($"rest: {rest}");
Console.WriteLine($"all: {written + read + rest}");`
const usageOf = (written: number, read: number, rest: number, prints: string) => csharp(`${claudePackage}
// We wrote the numbers of this answer, its shape is from the docs.
var client = new AnthropicClient
{
    ApiKey = "not a real key",
    HttpClient = new HttpClient(new FakeServer("""
        {
          "id": "msg_1", "type": "message", "role": "assistant",
          "model": "claude-opus-5-6",
          "content": [{ "type": "text", "text": "at 22" }],
          "stop_reason": "end_turn", "stop_sequence": null,
          "usage": {
            "cache_creation_input_tokens": ${written},
            "cache_read_input_tokens": ${read},
            "input_tokens": ${rest},
            "output_tokens": 9
          }
        }
        """)),
};
var answer = await client.Messages.Create(new MessageCreateParams
{
    Model = Model.ClaudeOpus5_6,
    MaxTokens = 1024,
    Messages = [new UserMessageParam { Content = "are you open?" }],
});

${readUsage}

class FakeServer(string json) : HttpMessageHandler
{
    protected override Task<HttpResponseMessage> SendAsync(
        HttpRequestMessage request, CancellationToken token)
        => Task.FromResult(new HttpResponseMessage
        {
            Content = new StringContent(json),
        });
}`, prints, readUsage)

const receipts: Part = {
  title: { az: '`usage`: həqiqətən işləyirmi?', en: '`usage`: does it really work?' },
  paragraphs: [
    {
      az: 'caching-in işlədiyini cavabdan bilmək olmur, cavab adi görünür. ona görə `usage` sahəsinə bax. Claude API input-u üç yerə bölür: `cache_creation_input_tokens` cache-ə yazılan, `cache_read_input_tokens` cache-dən oxunan, `input_tokens` isə qalan token-lərdir.',
      en: 'you can’t tell from the answer whether caching works, the answer looks the same. so look at `usage`. the Claude API splits the input in three: `cache_creation_input_tokens` were written to the cache, `cache_read_input_tokens` were read from it, and `input_tokens` are the rest.',
    },
    {
      az: 'bütün input bu üçünün cəmidir. yalnız `input_tokens`-ə baxsan, sorğu olduğundan çox balaca görünər. OpenAI-da başqadır: orada `input_tokens` hamısıdır, oxunan hissə isə onun içində `cached_tokens` adı ilə göstərilir.',
      en: 'the whole input is the sum of the three. look at `input_tokens` alone, and the request seems much smaller than it was. at OpenAI it is different: there `input_tokens` is everything, and the part that was read is shown inside it as `cached_tokens`.',
    },
    {
      az: 'yazılan və oxunan ikisi də hər dəfə 0-dırsa, prefix çox güman qısadır. hər dəfə yazılır, amma heç vaxt oxunmursa, prefix-in içində nəsə dəyişir.',
      en: 'if both written and read are 0 every time, the prefix is probably too short. if it is written every time but never read, something inside the prefix keeps changing.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran hər qəbzi yoxlayır. hansına baxsın?', en: 'kamran checks every receipt. which one should he look at?' },
  choices: [
    {
      label: { az: 'birinci sorğu', en: 'the first request' },
      mood: 'smug',
      says: { az: 'on min yazılıb! kim oxuyacaq? baxarıq.', en: 'ten thousand written! and who will read them? we’ll see.' },
      example: usageOf(10000, 0, 40, 'written: 10000\nread: 0\nrest: 40\nall: 10040'),
      meaning: {
        az: 'cache boş idi: 10000 token oxundu və saxlanıldı, 40 token-lik sual isə işarədən sonradır. (`?? 0` “dəyər yoxdursa, 0 götür” deməkdir. ədədləri biz yazmışıq, onları SDK oxuyub.)',
        en: 'the cache was empty: 10,000 tokens were read and stored, and the question of 40 tokens comes after the mark. (`?? 0` means “take 0 if there is no value”. we wrote the numbers, the SDK read them.)',
      },
      Picture: FirstReceipt,
    },
    {
      label: { az: 'ikinci sorğu', en: 'the second request' },
      mood: 'happy',
      says: { az: 'oxunub! ifadələr üst-üstə düşür!', en: 'it was read! the stories match!' },
      example: usageOf(0, 10000, 40, 'written: 0\nread: 10000\nrest: 40\nall: 10040'),
      meaning: {
        az: 'eyni 10000 token bu dəfə cache-dən gəldi. ümumi say dəyişmədi, çünki model yenə bütün mətni nəzərə alır. dəyişən qiymətdir.',
        en: 'the same 10,000 tokens came from the cache this time. the total stayed the same, because the model still takes all the text into account. what changes is the price.',
      },
      Picture: SecondReceipt,
    },
    {
      label: { az: 'çox qısa prefix', en: 'a prefix that is too short' },
      mood: 'furious',
      says: { az: 'işarə var, cache yoxdur! kim susur?', en: 'there is a mark but no cache! who is keeping quiet?' },
      example: usageOf(0, 0, 340, 'written: 0\nread: 0\nrest: 340\nall: 340'),
      meaning: {
        az: 'işarə qoyulub, xəta da yoxdur, amma 340 token ən kiçik uzunluqdan azdır. iki sıfır bunun əlamətidir.',
        en: 'the mark is there and there is no error, but 340 tokens are below the minimum length. the two zeros are the sign of that.',
      },
      Picture: ShortReceipt,
    },
  ],
}

// ---- part 4 ----

const rates = `// Claude Opus 5.6, 29 December 2026
double write = 1.25, read = 0.05;
`
const costCode = (guests: number, stays = true) => stays ? `${rates}int book = 10000, question = 40;
int guests = ${guests};

double without = guests * (book + question);
double withCache = book * write
    + (guests - 1) * book * read
    + guests * question;

Console.WriteLine($"without: {without}");
Console.WriteLine($"with: {withCache}");` : `// Claude Opus 5.6, 29 December 2026
double write = 1.25; // nothing is read
int book = 10000, question = 40;
int guests = ${guests};

double without = guests * (book + question);
double withCache = guests * book * write
    + guests * question;

Console.WriteLine($"without: {without}");
Console.WriteLine($"with: {withCache}");`

const money: Part = {
  title: { az: 'nə vaxt sərfəlidir?', en: 'when is it worth it?' },
  paragraphs: [
    {
      az: 'cache-ə yazmaq adi input-dan bahadır, oxumaq isə ucuzdur. Claude API-də 29 dekabr 2026-da 5 dəqiqəlik yazı adi input qiymətinin 1,25 misli, 1 saatlıq yazı 2 mislidir. oxumaq çox modeldə 0,1 misli, Opus 5.6 və Sonnet 5.6-da 0,05, Fable 5.2-də 0,025-dir.',
      en: 'writing to the cache costs more than ordinary input, and reading costs less. at the Claude API on 29 December 2026, a 5-minute write costs 1.25 times and a 1-hour write 2 times the ordinary price. reading costs 0.1 for most models, 0.05 for Opus 5.6 and Sonnet 5.6, and 0.025 for Fable 5.2.',
    },
    {
      az: 'OpenAI-da GPT-5.6 və sonrakılarda 30 dəqiqəlik yazı da 1,25 mislidir, oxumaq modeldən asılı olaraq 0,1 və ya 0,05. ona görə qiyməti əzbərləmə: əmsalları (neçə dəfə) sənəddən götür, öz ədədlərinlə hesabla.',
      en: 'at OpenAI a 30-minute write also costs 1.25 for GPT-5.6 and later, and reading 0.1 or 0.05, depending on the model. so don’t learn prices by heart: take the multipliers (how many times) from the docs and calculate with your own numbers.',
    },
    {
      az: 'buradakı ölçü pul deyil: 1 “bir adi input token-in qiyməti”dir. hesab yalnız input üçündür, cavabın token-ləri adi qiymətlə ayrıca gəlir. sorğuların bir-birinin ardınca, cache-in ömrü bitmədən gəldiyini güman edirik.',
      en: 'the unit here is not money: 1 means “the price of one ordinary input token”. it covers the input only, the tokens of the answer come on top at their ordinary price. we assume that the requests come one after another before the cache expires.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'kitab 10000 token-dir. neçə qonaq soruşacaq?', en: 'the book has 10,000 tokens. how many guests will ask?' },
  choices: [
    {
      label: { az: '1 qonaq', en: '1 guest' },
      mood: 'shocked',
      says: { az: 'qənaət üçün artıq pul verdim?!', en: 'i paid extra to save money?!' },
      example: csharp(costCode(1), 'without: 10040\nwith: 12540'),
      meaning: {
        az: 'yazdıq, amma heç kim oxumadı. bir dəfəlik sorğuda caching xərci artırır.',
        en: 'we wrote it, but nobody read it. for a single request caching raises the cost.',
      },
      Picture: OneGuest,
    },
    {
      label: { az: '2 qonaq', en: '2 guests' },
      mood: 'calm',
      says: { az: 'ikinci qonaqdan başlayır. maraqlıdır.', en: 'so it starts with the second guest. interesting.' },
      example: csharp(costCode(2), 'without: 20080\nwith: 13080'),
      meaning: {
        az: 'bir yazı və bir oxu: 1,25 + 0,05 = 1,3 kitab, caching-siz isə 2 kitab. bu əmsallarla ikinci sorğudan sərfəlidir.',
        en: 'one write and one read: 1.25 + 0.05 = 1.3 books, against 2 books without caching. with these multipliers it pays off from the second request.',
      },
      Picture: TwoGuests,
    },
    {
      label: { az: '20 qonaq', en: '20 guests' },
      mood: 'loving',
      says: { az: 'bu kitabı çərçivəyə salıram.', en: 'i’m going to frame this book.' },
      example: csharp(costCode(20), 'without: 200800\nwith: 22800'),
      meaning: {
        az: 'yazı bir dəfədir, qalan on doqquz sorğu yalnız oxuyur. bu bizim ədədlərimizin nəticəsidir. sənin prefix-in qısa, sualların uzundursa, fərq az olar.',
        en: 'it is written once, and the other nineteen requests only read. this is the result for our numbers. with a short prefix and long questions the difference is smaller.',
      },
      Picture: TwentyGuests,
    },
    {
      label: { az: '20 qonaq, prefix hər dəfə dəyişir', en: '20 guests, a new prefix each time' },
      mood: 'furious',
      says: { az: 'hər dəfə yazır, heç vaxt oxumur! kim saatı əvvələ yazıb?!', en: 'it always writes and never reads! who put the time first?!' },
      example: csharp(costCode(20, false), 'without: 200800\nwith: 250800'),
      meaning: {
        az: 'hər sorğu yazının qiymətini ödədi və heç biri oxumadı: caching-siz halda daha ucuz idi. səbəbi `usage`-da görünür: yazılan var, oxunan 0.',
        en: 'every request paid for writing, and none of them read: without caching it was cheaper. `usage` shows the reason: written tokens every time, 0 read.',
      },
      Picture: NeverRead,
    },
  ],
}

// ---- part 5 ----

const timeCode = (minutes: string, lifetime: number, write: string) => `int[] minutes = [${minutes}];
int lifetime = ${lifetime};
double cost = 0;
int last = -1000;

foreach (int now in minutes)
{
    bool alive = now - last < lifetime;
    cost += alive ? 0.05 : ${write};
    last = now;
}
Console.WriteLine($"cost: {cost:0.00} books");`

const breaking: Part = {
  title: { az: 'cache-i nə pozur?', en: 'what breaks the cache?' },
  paragraphs: [
    {
      az: 'birincisi, vaxt. ömür sorğunun başladığı andan sayılır və hər oxunanda təzələnir. sorğular arasında fasilə ömürdən uzundursa, növbəti sorğu yenidən yazır.',
      en: 'first, time. the lifetime counts from the start of a request, and every read renews it. if the pause between two requests is longer than the lifetime, the next one writes again.',
    },
    {
      az: 'ikincisi, dəyişiklik. sıra `tools`, `system`, `messages`-dir: nəyi dəyişsən, o və ondan sonra gələnlər pozulur. tool-un izahında bir söz dəyişsə, hamısı yenidən yazılır. sualı dəyişmək isə ondan əvvəlkilərə toxunmur. amma cache yalnız işarə olan yerdə saxlanır: `system` dəyişəndə `tools` qalsın deyə, `tools`-un sonunda da ayrıca işarə olmalıdır (Claude API-də ən çoxu 4 işarə).',
      en: 'second, changes. the order is `tools`, `system`, `messages`: whatever you change breaks itself and everything after it. one changed word in the description of a tool, and all of it is written again. changing the question doesn’t touch what stands before it. but the cache is only stored where a mark stands: for `tools` to survive a change in `system`, there has to be a mark at the end of `tools` too (at most 4 marks at the Claude API).',
    },
    {
      az: 'üçüncüsü, eyni anda göndərmək. cache birinci cavab başlayandan sonra hazır olur. on sorğunu birdən göndərsən, hər biri özü yaza bilər. əvvəl birini göndər, cavab başlasın, sonra qalanlarını.',
      en: 'third, sending all at once. the cache is ready after the first answer has started. send ten requests together, and each of them may write on its own. send one, wait until its answer starts, then send the others.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri nəyi pozsun?', en: 'what does xəzri get to break?' },
  choices: [
    {
      label: { az: 'heç nəyi: hər 4 dəqiqədən bir sual', en: 'nothing: a question every 4 minutes' },
      mood: 'sleepy',
      says: { az: 'hər dəfə çata bilmirəm. darıxdırıcıdır.', en: 'i’m always a minute late. boring.' },
      example: csharp(timeCode('0, 4, 8', 5, '1.25'), 'cost: 1.35 books'),
      meaning: {
        az: 'bir yazı, iki oxu: 1,25 + 0,05 + 0,05. səkkizinci dəqiqədə də yaşayır, çünki dördüncü dəqiqədəki oxu ömrü təzələdi. (ölçü bir kitabın adi qiymətidir, `:0.00` iki rəqəm göstərir.)',
        en: 'one write, two reads: 1.25 + 0.05 + 0.05. it is still alive in minute eight, because the read in minute four renewed it. (the unit is the ordinary price of one book, `:0.00` shows two digits.)',
      },
      Picture: EveryFour,
    },
    {
      label: { az: 'vaxtı: hər 6 dəqiqədən bir', en: 'the time: every 6 minutes' },
      mood: 'smug',
      says: { az: 'beş dəqiqə bitdi. fuu! kitab bağlandı.', en: 'five minutes are over. whoosh! the book is closed.' },
      example: csharp(timeCode('0, 6, 12', 5, '1.25'), 'cost: 3.75 books'),
      meaning: {
        az: 'hər sual bir dəqiqə gecikdi, üç dəfə yenidən yazıldı. caching-siz 3 kitab olardı, yəni belə daha bahadır.',
        en: 'every question came a minute late, and the book was written three times. without caching it would be 3 books, so this costs more.',
      },
      Picture: EverySix,
    },
    {
      label: { az: 'eyni fasilə, 1 saatlıq cache', en: 'the same pauses, a 1-hour cache' },
      mood: 'crying',
      says: { az: 'bir saat?! bu qədər gözləyə bilmərəm!', en: 'one hour?! i can’t wait that long!' },
      example: csharp(timeCode('0, 6, 12', 60, '2.0'), 'cost: 2.10 books'),
      meaning: {
        az: 'yazı bahalaşdı (2), amma bir dəfə oldu: 2 + 0,05 + 0,05. hansı ömrün sərfəli olduğunu sualların arasındakı fasilə göstərir. Claude SDK-da bunu `Ttl = Ttl.Ttl1h` ilə seçirsən.',
        en: 'the write got more expensive (2), but it happened once: 2 + 0.05 + 0.05. the pauses between your questions show which lifetime pays off. in the Claude SDK you choose it with `Ttl = Ttl.Ttl1h`.',
      },
      Picture: WholeHour,
    },
    {
      label: { az: 'tool-un izahını', en: 'the description of a tool' },
      mood: 'loving',
      says: { az: 'bir söz çəkdim, hamısı uçdu! gözəldir!', en: 'i pulled out one word and it all flew away! beautiful!' },
      example: csharp(`string[] order = ["tools", "system", "messages"];
string changed = "tools";

bool broken = false;
foreach (string part in order)
{
    if (part == changed) { broken = true; }
    if (broken) { Console.WriteLine($"again: {part}"); }
}`, 'again: tools\nagain: system\nagain: messages'),
      meaning: {
        az: '`tools` birincidir, ona görə hər şey pozuldu. `changed` `"system"` olsaydı, `tools` qalardı, əgər onun sonunda da işarə varsa. tool-ları və qaydaları gün ərzində dəyişmə, dəyişəni sona yaz.',
        en: '`tools` comes first, so everything broke. if `changed` were `"system"`, `tools` would survive, if it has a mark of its own. don’t change tools and rules during the day, and write what changes at the end.',
      },
      Picture: ToolChanged,
    },
  ],
}

// ---- part 6 ----

const otherWays: Part = {
  title: { az: 'xərci azaltmağın başqa yolları', en: 'other ways to spend less' },
  paragraphs: [
    {
      az: 'caching yalnız təkrarlanan input-u ucuzlaşdırır. output adətən input-dan bahadır: 29 dekabr 2026-da Claude Opus 5.6-da 5 dəfə. ona görə lazım olmayan uzun cavab istəmə.',
      en: 'caching only makes repeated input cheaper. output usually costs more than input: 5 times as much for Claude Opus 5.6 on 29 December 2026. so don’t ask for long answers that nobody needs.',
    },
    {
      az: 'az göndər: RAG-da lazımsız səhifələri at. tələsməyən işi, məsələn gecə işləyən eval-ı, batch ilə göndər: Claude və OpenAI-da o, yarı qiymətinədir, cavab isə 24 saata qədər çəkə bilər. hamıya eyni olan cavabı öz proqramında saxla, onda model heç çağırılmır.',
      en: 'send less: leave out the pages that RAG doesn’t need. send work that can wait, like an eval at night, as a batch: at Claude and OpenAI it costs half, but the answers may take up to 24 hours. and keep an answer that is the same for everybody in your own program, then no model is called at all.',
    },
    {
      az: 'kiçik model də ucuzdur, amma keyfiyyət dəyişə bilər. hər qənaətdən sonra eval siyahını işlət: ucuz səhv cavab baha başa gəlir. canlı proqramda ölçmək isə “AI-ın xərcini, token-lərini və gecikməsini izləmək” dərsində olacaq.',
      en: 'a smaller model is cheaper too, but the quality may change. run your eval list after every saving: a cheap wrong answer is expensive in the end. measuring in a live program comes in “monitoring AI cost, tokens and latency”.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo pula qənaət etməlidir. nədən başlasın?', en: 'samo has to save money. where does he start?' },
  choices: [
    {
      label: { az: 'cavabı qısaltmaqdan', en: 'with a shorter answer' },
      mood: 'crying',
      says: { az: 'şeirsiz?! ürəyim qaynamır, əzizim…', en: 'without the poem?! my heart won’t boil, my dear…' },
      example: csharp(`// 1 output token costs like 5 input tokens
// (Claude Opus 5.6, 29 December 2026)
int input = 1000;

Console.WriteLine(input + 800 * 5);
Console.WriteLine(input + 200 * 5);`, '5000\n2000'),
      meaning: {
        az: '800 token-lik cavab 200 oldu, hesab isə 5000-dən 2000-ə düşdü (ölçü bir adi input token-in qiymətidir). prompt-da uzunluğu yaz, `max_tokens` isə cavabı yarıda kəsən həddir, qısaltmır.',
        en: 'the answer went from 800 tokens to 200, and the bill from 5000 to 2000 (the unit is the price of one ordinary input token). write the length you want into the prompt. `max_tokens` is a limit that cuts an answer off, it doesn’t make it shorter.',
      },
      Picture: ShortAnswer,
    },
    {
      label: { az: 'az səhifə göndərməkdən', en: 'with fewer pages' },
      mood: 'calm',
      says: { az: 'səkkiz səhifədən üçü bəs edir.', en: 'three pages out of eight will do.' },
      example: csharp(`int page = 400, question = 40;

Console.WriteLine(8 * page + question);
Console.WriteLine(3 * page + question);`, '3240\n1240'),
      meaning: {
        az: 'tapılan səhifələr hər sualda fərqlidir, ona görə onları cache-ə salmaq çətindir. az səhifə göndərmək isə hər sualda işləyir. düz səhifənin hələ də gəldiyini hit rate ilə yoxla.',
        en: 'the pages that are found differ from question to question, so they are hard to cache. sending fewer works for every question. use the hit rate to check that the right page still comes.',
      },
      Picture: FewerPages,
    },
    {
      label: { az: 'öz cavab cache-indən', en: 'with a cache of answers' },
      mood: 'happy',
      says: { az: 'bunu artıq demişəm! yenə deyirəm!', en: 'i’ve said this before! and i’ll say it again!' },
      example: csharp(`var answers = new Dictionary<string, string>();
int calls = 0;
string[] questions = ["hours", "hours", "hours"];
foreach (string q in questions)
{
    if (!answers.ContainsKey(q))
    {
        calls++; // the model is called here
        answers[q] = "22"; // we wrote it
    }
}
Console.WriteLine(calls);`, '1'),
      meaning: {
        az: 'üç sual, bir model çağırışı. bu, prompt caching deyil: burada cavabı sən saxlayırsan. şəxsi cavabları belə paylaşma və saat dəyişəndə köhnəni sil.',
        en: 'three questions, one call to the model. this is not prompt caching: here you keep the answer yourself. don’t share personal answers like this, and delete the old one when the hours change.',
      },
      Picture: OwnAnswers,
    },
    {
      label: { az: 'gecəyə saxlamaqdan', en: 'with waiting for the night' },
      mood: 'asleep',
      says: { az: 'eval-ı yatanda qaynadıram… xrr…', en: 'i’ll boil the eval while i sleep… zzz…' },
      example: csharp(`// a batch costs half, 29 December 2026
double normal = 500 * 2000;
double batch = normal * 0.5;

Console.WriteLine(normal);
Console.WriteLine(batch);`, '1000000\n500000'),
      meaning: {
        az: '500 hallıq eval, hərəsi 2000 vahid (bizim ədədlərimiz). qonaq cavab gözləyirsə, batch olmaz: nəticə bir neçə dəqiqəyə də gələ bilər, 24 saata da.',
        en: 'an eval of 500 cases, 2000 units each (our numbers). a batch is no good while a guest is waiting: the results may take a few minutes or up to 24 hours.',
      },
      Picture: Overnight,
    },
  ],
}

// ---- the quiz ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'date-place', idea: 'prefix',
    question: { az: 'prompt-un ilk sətri “indi: 29 dekabr, 14:07:33” yazır, sonra 5000 token-lik təlimat gəlir. caching niyə işləmir?', en: 'the first line of a prompt says “now: 29 December, 14:07:33”, then come 5,000 tokens of instructions. why does caching not work?' },
    options: [
      { az: 'saniyələr dəyişir, ondan sonrakı heç nə eyni prefix sayılmır', en: 'the seconds change, and nothing after them counts as the same prefix' },
      { az: '5000 token cache üçün çox uzundur, onu hissələrə bölmək lazımdır', en: '5,000 tokens are too long for a cache and have to be cut into pieces' },
      { az: 'model tarixi başa düşmür və bütün təlimatı buraxır', en: 'the model doesn’t understand dates and skips the instructions' },
      { az: 'cache yalnız eyni sual təkrar verilsə işləyir', en: 'the cache only works when the very same question is asked again' },
    ],
    explanation: {
      az: 'tarixi sualın yanına, sona köçür. onda 5000 token-lik təlimat hər dəfə eyni qalır.',
      en: 'move the date to the end, next to the question. then the 5,000 tokens of instructions stay the same.',
    },
  },
  {
    kind: 'output', id: 'whole-input', idea: 'usage',
    example: csharp(`// usage at the Claude API
int input_tokens = 25;
int cache_read_input_tokens = 6000;
int cache_creation_input_tokens = 300;

int all = input_tokens
    + cache_read_input_tokens
    + cache_creation_input_tokens;
Console.WriteLine(all);`, '6325'),
    explanation: {
      az: 'üçünü topla: 25 + 6000 + 300. yalnız `input_tokens`-ə baxan adam sorğunun 25 token olduğunu düşünərdi.',
      en: 'add up all three: 25 + 6000 + 300. somebody who only looks at `input_tokens` would think the request had 25 tokens.',
    },
  },
  {
    kind: 'choice', id: 'two-zeros', idea: 'usage',
    question: { az: 'Claude API-də `cache_control` qoymusan. hər cavabda yazılan da, oxunan da 0-dır, xəta yoxdur. ən ağlabatan səbəb?', en: 'you set `cache_control` at the Claude API. in every answer both written and read are 0, and there is no error. what is the likely reason?' },
    options: [
      { az: 'prefix ən kiçik uzunluqdan qısadır', en: 'the prefix is below the minimum length' },
      { az: 'cache doludur, yer boşalmasını gözləyir', en: 'the cache is full and waits for free space' },
      { az: 'model cavabı cache-dən olduğu kimi köçürüb', en: 'the model copied its answer from the cache' },
      { az: 'API açarında caching üçün icazə yoxdur', en: 'the API key has no permission for caching' },
    ],
    explanation: {
      az: 'API belə halda susur və adi qaydada işləyir. bunu yalnız `usage` göstərir.',
      en: 'the API says nothing in this case and works the ordinary way. only `usage` shows it.',
    },
  },
  {
    kind: 'output', id: 'three-reads', idea: 'cost',
    example: csharp(`double write = 1.25;
double read = 0.1;
int prefix = 2000;
int requests = 4;

double cost = prefix * write
    + (requests - 1) * prefix * read;
Console.WriteLine(cost);`, '3100'),
    explanation: {
      az: 'bir yazı 2000 × 1,25 = 2500, üç oxu 3 × 2000 × 0,1 = 600. caching-siz 8000 olardı.',
      en: 'one write is 2000 × 1.25 = 2500, three reads are 3 × 2000 × 0.1 = 600. without caching it would be 8000.',
    },
  },
  {
    kind: 'choice', id: 'once-a-day', idea: 'cost',
    question: { az: 'hesabat gündə bir dəfə, bir sorğu ilə hazırlanır. cache-in ömrü 5 dəqiqədir. caching-i yandırmaq nə verər?', en: 'a report is made once a day with a single request. the cache lives for 5 minutes. what does turning on caching bring?' },
    options: [
      { az: 'xərci artırar: hər gün yazılır, heç kim oxumur', en: 'a higher cost: it is written every day and never read' },
      { az: 'xərci azaldar: dünənki prefix bu gün oxunar', en: 'a lower cost: today it reads the prefix of yesterday' },
      { az: 'heç nə dəyişməz: yazmaq adi input ilə eyni qiymətdədir', en: 'no change: writing costs the same as ordinary input' },
      { az: 'cavabı dəyişər: model dünənki hesabatı təkrarlayar', en: 'another answer: the model repeats the report of yesterday' },
    ],
    explanation: {
      az: 'bir gün 5 dəqiqədən uzundur. bir dəfəlik işdə yazının əlavə qiyməti boşa gedir. belə iş üçün batch-ə bax.',
      en: 'a day is longer than 5 minutes. for a one-time job the extra price of writing is wasted. look at a batch instead.',
    },
  },
  {
    kind: 'output', id: 'alive-or-not', idea: 'lifetime',
    example: csharp(`int[] minutes = [0, 3, 7, 20];
int last = -1000;

foreach (int now in minutes)
{
    bool alive = now - last < 5;
    Console.WriteLine(alive);
    last = now;
}`, 'False\nTrue\nTrue\nFalse'),
    explanation: {
      az: 'birinci sorğuda cache boşdur. 3 və 7-də fasilə 5 dəqiqədən azdır və hər oxu ömrü təzələyir. 20-yə qədər 13 dəqiqə keçib.',
      en: 'the first request finds nothing. at 3 and 7 the pause is under 5 minutes, and every read renews the lifetime. before 20 there are 13 minutes.',
    },
  },
  {
    kind: 'choice', id: 'change-system', idea: 'breaking',
    question: { az: 'sorğunun sırası `tools`, `system`, `messages`-dir və hər hissənin sonunda işarə var. `system`-də bir cümləni dəyişdin. nə yenidən yazılır?', en: 'a request has the order `tools`, `system`, `messages`, with a mark at the end of each part. you change one sentence in `system`. what is written again?' },
    options: [
      { az: '`system` və `messages`', en: '`system` and `messages`' },
      { az: 'yalnız `system`', en: 'only `system`' },
      { az: '`tools` və `system`', en: '`tools` and `system`' },
      { az: 'yalnız dəyişən cümlə', en: 'only the sentence that changed' },
    ],
    explanation: {
      az: 'dəyişən yer və ondan sonrakılar pozulur. `tools` ondan əvvəldir və öz işarəsi var, ona görə qalır.',
      en: 'the changed place and everything after it break. `tools` comes before it and has its own mark, so it survives.',
    },
  },
  {
    kind: 'choice', id: 'long-output', idea: 'other-ways',
    question: { az: 'sorğuların input-u qısa, cavabları isə çox uzundur. xərci azaltmaq üçün ilk nəyə baxırsan?', en: 'your requests have short input and very long answers. where do you look first to lower the cost?' },
    options: [
      { az: 'cavabın uzunluğuna: output adətən daha bahadır', en: 'at the length of the answers: output usually costs more' },
      { az: 'prompt caching-ə: o, output-u da ucuzlaşdırır', en: 'at prompt caching: it makes the output cheaper as well' },
      { az: 'cache-in ömrünə: 1 saat cavabları qısaldar', en: 'at the lifetime of the cache: 1 hour shortens the answers' },
      { az: 'input-u uzatmağa: uzun prompt həmişə ucuzdur', en: 'at making the input longer: long prompts are always cheap' },
    ],
    explanation: {
      az: 'caching təkrarlanan input üçündür. burada input onsuz da azdır, pul cavaba gedir.',
      en: 'caching is for input that repeats. there is little input here, the money goes into the answers.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-what', idea: 'prefix',
    question: { az: 'prompt caching nəyi saxlayır?', en: 'what does prompt caching keep?' },
    options: [
      { az: 'prompt-un oxunmuş eyni başlanğıcını', en: 'the beginning of a prompt that was already read' },
      { az: 'modelin əvvəlki suallara yazdığı cavabları', en: 'the answers the model wrote to earlier questions' },
      { az: 'istifadəçinin adını və söhbətin tarixçəsini', en: 'the name of the user and the history of the chat' },
    ],
    explanation: { az: 'cavab hər dəfə təzə yazılır.', en: 'the answer is written anew every time.' },
  },
  {
    kind: 'choice', id: 'k-order', idea: 'prefix',
    question: { az: 'niyə dəyişən məlumat prompt-un sonunda olmalıdır?', en: 'why should data that changes stand at the end of a prompt?' },
    options: [
      { az: 'fərqli yerdən sonrakı hər şey yenidən oxunur', en: 'everything after the first difference is read again' },
      { az: 'model prompt-un yalnız son sətrinə əməl edir', en: 'a model only follows the last line of a prompt' },
      { az: 'API prompt-un əvvəlində ədədləri qəbul etmir', en: 'an API accepts no numbers at the start of a prompt' },
    ],
    explanation: { az: 'prefix hərfi-hərfinə eyni olmalıdır.', en: 'the prefix has to be the same letter by letter.' },
  },
  {
    kind: 'choice', id: 'k-more-expensive', idea: 'cost',
    question: { az: 'caching nə vaxt xərci artırır?', en: 'when does caching raise the cost?' },
    options: [
      { az: 'yazılıb, amma ömrü bitənə qədər oxunmayanda', en: 'when it is written but not read before it expires' },
      { az: 'eyni prefix-i çoxlu sorğu dalbadal işlədəndə', en: 'when many requests in a row use the same prefix' },
      { az: 'prefix ən kiçik uzunluqdan iki dəfə uzun olanda', en: 'when the prefix is twice as long as the minimum' },
    ],
    explanation: { az: 'yazmaq adi input-dan bahadır, qənaət oxumaqdan gəlir.', en: 'writing costs more than ordinary input, the saving comes from reading.' },
  },
  {
    kind: 'choice', id: 'k-proof', idea: 'usage',
    question: { az: 'caching-in işlədiyini haradan bilirsən?', en: 'how do you know that caching works?' },
    options: [
      { az: '`usage`-da oxunan token-lərin sayından', en: 'from the number of tokens read in `usage`' },
      { az: 'cavabın əvvəlkindən daha qısa olmasından', en: 'from an answer that is shorter than the last one' },
      { az: 'xəta gəlməməsindən: xəta yoxdursa, işləyir', en: 'from getting no error: no error means it works' },
    ],
    explanation: { az: 'prefix qısa olanda xəta gəlmir, cache isə işləmir.', en: 'with a short prefix there is no error, and no cache either.' },
  },
]

const wrongPlace = `string prompt = $"{DateTime.Now}\\n{rules}\\n{q}";`
const rightPlace = `string prompt = $"{rules}\\n{DateTime.Now}\\n{q}";`

export const lesson: Lesson = {
  mainIdea: {
    az: 'dəyişməyən hissəni prompt-un əvvəlinə yaz, cache onu yenidən oxutmasın, qənaəti isə `usage` ilə yoxla.',
    en: 'put what never changes at the start of the prompt, so that the cache can reuse it, and check the saving with `usage`.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'nergiz', right: 'xezri' },
    Props: HouseBook,
    shots: [
      { seconds: 2.2, speaker: 'noxud', text: { az: 'çay neçəyədir? baxım. birinci səhifə…', en: 'how much is tea? let me see. page one…' }, moods: { noxud: 'happy', nergiz: 'sleepy' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'bu kitabı indicə oxudun.', en: 'you just read this book.' }, moods: { noxud: 'happy' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'hər sualda əvvəldən oxuyuram!', en: 'i start over for every question!' }, moods: { noxud: 'smug', nergiz: 'shocked' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'kitabı açıq saxla.', en: 'keep the book open.' }, moods: { noxud: 'loving' } },
      { seconds: 2.2, speaker: 'xezri', text: { az: 'birinci səhifəni dəyişdim. fuu!', en: 'i swapped the first page. whoosh!' }, moods: { xezri: 'smug', noxud: 'crying', nergiz: 'furious' } },
    ],
  },
  parts: [sameStart, turnOn, receipts, money, breaking, otherWays],
  mistakes: [
    {
      title: { az: 'saatı prompt-un əvvəlinə yazmaq', en: 'writing the time at the start' },
      wrong: { language: 'csharp', code: wrongPlace },
      right: { language: 'csharp', code: rightPlace },
      why: {
        az: '`DateTime.Now` hər sorğuda fərqlidir. əvvəldə olanda qaydalar heç vaxt cache-dən oxunmur, sonda olanda isə yalnız öz yerini dəyişir.',
        en: '`DateTime.Now` differs in every request. at the start it keeps the rules from ever being read from the cache, at the end it only changes its own place.',
      },
    },
    {
      title: { az: 'yalnız `input_tokens`-i saymaq', en: 'counting only `input_tokens`' },
      wrong: { language: 'csharp', code: 'long all = usage.InputTokens;' },
      right: { language: 'csharp', code: `long all = usage.InputTokens
    + (usage.CacheReadInputTokens ?? 0)
    + (usage.CacheCreationInputTokens ?? 0);` },
      why: {
        az: 'Claude API-də `InputTokens` yalnız işarədən sonrakı hissədir. cache-in token-ləri də hesaba yazılır, başqa əmsalla.',
        en: 'at the Claude API `InputTokens` is only the part after the mark. the tokens of the cache are on the bill as well, with another multiplier.',
      },
    },
    {
      title: { az: 'bir dəfəlik sorğunu cache-ə yazmaq', en: 'caching a one-time request' },
      wrong: csharp(`int text = 8000;
Console.WriteLine(text * 1.25);`, '10000'),
      right: csharp(`int text = 8000;
Console.WriteLine(text);`, '8000'),
      why: {
        az: 'bu mətn bir də göndərilməyəcəksə, onu oxuyan olmayacaq və yazının əlavə 25%-i boşa gedəcək. (5 dəqiqəlik yazı, Claude API, 29 dekabr 2026.)',
        en: 'if this text is never sent again, nobody will read it, and the extra 25% for writing is wasted. (a 5-minute write, the Claude API, 29 December 2026.)',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'cache cavabı yox, prompt-un eyni başlanğıcını saxlayır.', en: 'the cache keeps the same beginning of the prompt, not the answer.' },
      { az: 'sabit olan əvvəldə, dəyişən (vaxt, ad, sual) sonda.', en: 'what is stable goes first, what changes (time, name, question) last.' },
      { az: 'yazmaq adi input-dan baha, oxumaq ucuzdur: bir dəfəlik iş üçün lazım deyil.', en: 'writing costs more than ordinary input, reading less: not for one-time jobs.' },
      { az: 'ən kiçik uzunluq və ömür var. ədədləri işlədiyin gün sənəddən götür.', en: 'there is a minimum length and a lifetime. take the numbers from the docs of the day.' },
      { az: 'işlədiyini `usage`-dakı oxunan token-lər göstərir.', en: 'the tokens read in `usage` show whether it works.' },
      { az: 'dəyişiklik özündən sonra gələn hər şeyi pozur.', en: 'a change breaks everything that comes after it.' },
      { az: 'başqa yollar: qısa cavab, az səhifə, batch, öz cavab cache-in.', en: 'other ways: short answers, fewer pages, a batch, your own cache of answers.' },
    ],
  },
  game: {
    kind: 'order',
    task: {
      az: 'Claude API sorğusunu elə düz ki, cache işləsin. əvvəl `tools`, `system`, `messages` sırası, hər birinin içində də ən az dəyişən qabağa. işarə bütün qonaqlara ortaq olan hissədən dərhal sonra gəlir.',
      en: 'order a Claude API request so that the cache works. first the order `tools`, `system`, `messages`, and inside each of them what changes least comes first. the mark comes right after the part that all guests share.',
    },
    lines: [
      'tools: get_price',
      'system: rules (new every year)',
      'system: menu (new every week)',
      'cache_control',
      'messages: what this guest said before',
      'messages: the time and the new question',
    ],
    explanation: {
      az: 'burada bir işarə var, ona görə menyu dəyişəndə ondan əvvəlki hər şey bir dəfə yenidən yazılır. qaydaların sonuna ikinci işarə qoysan, tool-lar və qaydalar cache-də qalar. qonağın sözləri və saat işarədən sonradır, ona görə başqa qonaqların cache-ini pozmur.',
      en: 'there is one mark here, so when the menu changes, everything before the mark is written again once. put a second mark after the rules, and the tools and rules stay in the cache. the words of the guest and the time come after the mark, so they don’t break the cache of the others.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Claude docs: prompt caching', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-caching' },
    { title: 'Claude docs: pricing', url: 'https://platform.claude.com/docs/en/about-claude/pricing' },
    { title: 'Claude docs: batch processing', url: 'https://platform.claude.com/docs/en/build-with-claude/batch-processing' },
    { title: 'OpenAI docs: prompt caching', url: 'https://developers.openai.com/api/docs/guides/prompt-caching' },
    { title: 'OpenAI docs: batch', url: 'https://developers.openai.com/api/docs/guides/batch' },
  ],
}
