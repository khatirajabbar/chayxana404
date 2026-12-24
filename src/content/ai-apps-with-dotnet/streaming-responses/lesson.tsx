import type { Example, Lesson, Part, Question } from '../../types'
import { chatPackage, claudePackage, csharp, piece, question, streamModel, streamServer } from '../fakeModel'
import {
  AllAtOnce, AllNames, CutAtTheEnd, CutWord, ErrorInside, Glued, HalfJson, NobodyStops, OneByOne, OnlyText, OtherNames,
  QuietEnd, RawLetter, Stopped, TooLate, TrayProps, Unheard,
} from './pictures'

const plain = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// A file with our fake model. `pieces` are the parts of the answer, and we wrote them.
const usings = chatPackage + 'using System.Runtime.CompilerServices;\nusing System.Text.Json;\n'
const chat = (pieces: string, shown: string, prints: string, { log = false, end = '' } = {}) =>
  csharp(`${usings}\nIChatClient chat = new FakeModel(\n    ${pieces});\n\n${shown}${end}${streamModel(log)}`, prints, shown)

// A file with the real Claude SDK and our fake server.
const claude = (events: string, shown: string, prints: string) =>
  csharp(`${claudePackage}using System.Text.Json;\n${question}\nvar server = new FakeServer(\n    ${events});\nvar client = server.Client();\n\n${shown}${streamServer}`, prints, shown)

const teaPieces = '"tea ", "is 2 ", "manat."'

// ---- part 1 ----

const waitingShown = `var answer = await chat
    .GetResponseAsync(
        "how much is tea?");
Console.WriteLine(
    $"screen: {answer.Text}");`
const streamingShown = `var stream = chat
    .GetStreamingResponseAsync(
        "how much is tea?");
await foreach (var update in stream)
{
    Console.WriteLine(
        $"screen: {update.Text}");
}`
const cutShown = `string all = "";
var stream = chat
    .GetStreamingResponseAsync(
        "one more, please");
await foreach (var update in stream)
{
    Console.WriteLine(
        update.Text.Contains("cake"));
    all += update.Text;
}
Console.WriteLine(
    all.Contains("cake"));`

const waiting: Part = {
  title: { az: 'hamısını gözləmək, yoxsa hissə-hissə almaq', en: 'wait for all of it, or take it in pieces' },
  paragraphs: [
    {
      az: 'model cavabı əvvəldən axıra, token-token yazır. adi çağırışda sən hamısını gözləyirsən: ekran boşdur, sonra bütün mətn bir anda gəlir. uzun cavabda adam elə bilir ki, proqram donub.',
      en: 'a model writes its answer from start to end, token by token. with an ordinary call you wait for all of it: the screen is empty, and then the whole text comes at once. with a long answer people think that the program is stuck.',
    },
    {
      az: 'streaming budur: hazır olan parça dərhal göndərilir. model bundan tez yazmır, amma ilk sözlər daha tez görünür.',
      en: 'this is streaming: every piece is sent as soon as it is ready. the model doesn’t write faster because of it, but the first words are visible sooner.',
    },
    {
      az: 'C#-da gələn parçalar `await foreach` ilə oxunur. bu elə `foreach`-dir, amma növbəti parça hələ yoxdursa, onu gözləyir və proqramı dondurmur. parça söz demək deyil: söz ortadan bölünə bilər.',
      en: 'in C# you read the pieces with `await foreach`. it is a `foreach` that waits when the next piece is not there yet, without freezing the program. a piece is not a word: a word can be cut in the middle.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo modeldir və üç stəkan çay süzür. nə vaxt gətirsin?', en: 'samo plays the model and pours three glasses. when does he bring them?' },
  choices: [
    {
      label: { az: 'hamısı hazır olanda', en: 'when all are ready' },
      mood: 'calm',
      says: { az: 'gözlə, əzizim. tam olsun.', en: 'wait, my dear. it must be complete.' },
      example: chat(teaPieces, waitingShown, 'model: tea\nmodel: is 2\nmodel: manat.\nscreen: tea is 2 manat.', { log: true }),
      meaning: {
        az: 'əvvəl üç `model:` sətri çıxdı, ekran isə yalnız axırda doldu. `GetResponseAsync` bütün cavabı bir yerdə qaytarır. (`FakeModel` bizim saxta modeldir, parçaları da biz yazmışıq.)',
        en: 'three `model:` lines came first, and the screen was filled only at the end. `GetResponseAsync` returns the whole answer in one go. (`FakeModel` is our fake model, and we wrote the pieces too.)',
      },
      Picture: AllAtOnce,
    },
    {
      label: { az: 'hər stəkanı süzən kimi', en: 'each one as it is poured' },
      mood: 'happy',
      says: { az: 'biri hazır! biri də! hələ var!', en: 'one is ready! another one! there is more!' },
      example: chat(teaPieces, streamingShown, 'model: tea\nscreen: tea\nmodel: is 2\nscreen: is 2\nmodel: manat.\nscreen: manat.', { log: true }),
      meaning: {
        az: 'parçaları yenə biz yazmışıq. indi sətirlər növbələşir: model parçanı verir, ekran onu dərhal göstərir. `GetStreamingResponseAsync` parçaları tək-tək verir, `update.Text` isə yalnız yeni parçadır. əsl proqramda `Console.Write` yazırsan ki, mətn bir sətirdə davam etsin.',
        en: 'we wrote the pieces again. now the lines take turns: the model hands out a piece, and the screen shows it at once. `GetStreamingResponseAsync` gives you the pieces one at a time, and `update.Text` is only the new piece. in a real program you use `Console.Write`, so the text goes on in the same line.',
      },
      Picture: OneByOne,
    },
    {
      label: { az: 'söz ortadan bölünüb', en: 'a word is cut in two' },
      mood: 'shocked',
      says: { az: 'to… nəfəsim çatmadı… rt!', en: 'ca… i ran out of steam… ke!' },
      example: chat('"one ca", "ke, please"', cutShown, 'False\nFalse\nTrue'),
      meaning: {
        az: '“one ca” və “ke, please” parçalarını biz yazmışıq. ona görə heç birində `cake` tapılmadı. mətnin içində nəsə axtaranda tək parçaya yox, yığılmış mətnə bax. (`Contains` “içində varmı?” deməkdir.)',
        en: 'we wrote the pieces “one ca” and “ke, please”. neither of them contains `cake`. when you look for something, look at the collected text and not at a single piece. (`Contains` means “is it in there?”.)',
      },
      Picture: CutWord,
    },
  ],
}

// ---- part 2 ----

const rawLetter: Example = {
  language: 'text',
  code: `event: message_start
data: {"type": "message_start", ...}

event: content_block_delta
data: {"type": "content_block_delta",
  "index": 0, "delta":
  {"type": "text_delta", "text": "tea "}}

event: message_delta
data: {"type": "message_delta", "delta":
  {"stop_reason": "end_turn"}, ...}

event: message_stop
data: {"type": "message_stop"}`,
}
const answerEvents = `Event.Start, Event.Open,
    Event.Text("tea "), Event.Text("is 2 manat."),
    Event.Close, Event.End("end_turn"), Event.Last`
const textShown = `var stream = client.Messages
    .CreateStreaming(question);
await foreach (var item in stream)
{
    if (item.TryPickContentBlockDelta(
            out var d)
        && d.Delta.TryPickText(out var t))
    {
        Console.Write(t.Text);
    }
}`
const namesShown = `var stream = client.Messages
    .CreateStreaming(question);
await foreach (var item in stream)
{
    Console.WriteLine(item.Type.Raw());
}`
const openAiShown = `var stream = await client
    .CreateResponseStreamingAsync(
        "gpt-6.3-astra",
        "how much is tea?");
await foreach (var update in stream)
{
    if (update is
        StreamingResponseOutputTextDeltaUpdate d)
    {
        Console.Write(d.Delta);
    }
}`
const openAi = piece(`#:package OpenAI@2.15.0
#:property PublishAot=false
#pragma warning disable OPENAI001
using OpenAI.Responses;

string key = Environment
    .GetEnvironmentVariable("OPENAI_API_KEY")!;
ResponsesClient client = new(key);

${openAiShown}
`, openAiShown)

const events: Part = {
  title: { az: 'bir cavab, çoxlu event', en: 'one response, many events' },
  paragraphs: [
    {
      az: 'sorğuda `"stream": true` yazanda server bir JSON əvəzinə kiçik xəbərlər göndərir. hər birinə event deyilir. onları daşıyan forma server-sent events (SSE) adlanır: bağlantı açıq qalır, server yazdıqca yazır.',
      en: 'with `"stream": true` in the request, the server sends small messages instead of one JSON. each of them is called an event. the format that carries them is called server-sent events (SSE): the connection stays open, and the server keeps writing.',
    },
    {
      az: 'hər event mətn gətirmir. Claude API-də əvvəl `message_start` gəlir, sonra blok açılır, `content_block_delta` event-ləri mətni parça-parça gətirir, blok bağlanır, `message_delta` stop reason-u deyir, `message_stop` isə hər şeyi bitirir. delta “yeni gələn fərq” deməkdir.',
      en: 'not every event brings text. at the Claude API `message_start` comes first, then a block opens, the `content_block_delta` events bring the text piece by piece, the block closes, `message_delta` tells the stop reason, and `message_stop` ends it all. delta means “what is new”.',
    },
    {
      az: 'SDK bu xəbərləri C# obyektinə çevirir. sabah yeni növ event əlavə oluna bilər, ona görə tanımadığın event-in yanından sakitcə keç.',
      en: 'the SDK turns these messages into C# objects. new kinds of events may be added tomorrow, so let your code quietly pass by an event that it doesn’t know.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz mətbəxdən gələn xəbərləri dinləyir. nə eşidir?', en: 'nərgiz listens to the messages from the kitchen. what does she hear?' },
  choices: [
    {
      label: { az: 'xam xəbərlər', en: 'the raw messages' },
      mood: 'calm',
      says: { az: '“başladı. çay. bitdi.” radio kimi.', en: '“start. tea. stop.” like a radio.' },
      example: rawLetter,
      meaning: {
        az: 'forma rəsmi sənəddəndir. biz bir neçə event-i və sahəni buraxmışıq, uzun sətirləri bölmüşük, dəyərləri özümüz yazmışıq. `event` xəbərin adıdır, `data` isə içindəki JSON.',
        en: 'the shape comes from the official documentation. we left out some events and fields, broke the long lines and wrote the values ourselves. `event` is the name of the message, and `data` is the JSON inside it.',
      },
      Picture: RawLetter,
    },
    {
      label: { az: 'yalnız mətn', en: 'only the text' },
      mood: 'happy',
      says: { az: 'səs-küyü süzdüm. çay qaldı.', en: 'i filtered out the noise. tea is left.' },
      example: claude(answerEvents, textShown, 'tea is 2 manat.'),
      meaning: {
        az: 'SDK əsldir, internetin yerində bizim `FakeServer` durur, cavabı da biz yazmışıq. iki `TryPick` iki sual verir: bu event blokun yeni parçasıdır? içindəki mətndir? `out var d` tapılanı `d` dəyişəninə qoyur. başqa bütün event-lər sakitcə ötürülür.',
        en: 'the SDK is real, our `FakeServer` stands where the internet would be, and we wrote the answer. the two `TryPick` calls ask two questions: is this event a new piece of a block? is there text in it? `out var d` puts what was found into the variable `d`. all other events are passed by.',
      },
      Picture: OnlyText,
    },
    {
      label: { az: 'bütün adlar', en: 'all the names' },
      mood: 'smug',
      says: { az: 'yeddi xəbər. ikisi çaydan.', en: 'seven messages. two were about tea.' },
      example: claude(answerEvents, namesShown, 'message_start\ncontent_block_start\ncontent_block_delta\ncontent_block_delta\ncontent_block_stop\nmessage_delta\nmessage_stop'),
      meaning: {
        az: 'saxta serverin event-lərini biz yazmışıq. `Raw()` event-in adını mətn kimi verir. qısa bir cavab üçün yeddi event gəldi, mətni isə yalnız iki `content_block_delta` gətirdi. əsl server araya `ping` də qoya bilər: o yalnız bağlantının açıq olduğunu göstərir.',
        en: 'we wrote the events of the fake server. `Raw()` gives the name of an event as text. seven events came for one short answer, and only the two `content_block_delta` brought text. a real server may also put a `ping` in between: it only shows that the connection is still open.',
      },
      Picture: AllNames,
    },
    {
      label: { az: 'OpenAI-da', en: 'at OpenAI' },
      mood: 'calm',
      says: { az: 'başqa radio, eyni xəbər.', en: 'another station, the same news.' },
      example: openAi,
      meaning: {
        az: 'bu kodu yalnız compile etmişik, işləmək üçün key lazımdır. `update is ... d` “bu növdəndirsə, adı `d` olsun” deməkdir. fikir eynidir, adlar başqadır: mətni `response.output_text.delta` gətirir, sonda `response.completed` gəlir. hər iki şirkət üçün eyni kod istəyirsənsə, birinci hissədəki `IChatClient` fərqi gizlədir.',
        en: 'we only compiled this code, it needs a key to run. `update is ... d` means “if it is of this kind, call it `d`”. the idea is the same and the names differ: `response.output_text.delta` brings the text, and `response.completed` comes at the end. if you want the same code for both companies, the `IChatClient` from the first part hides the difference.',
      },
      Picture: OtherNames,
    },
  ],
}

// ---- part 3 ----

const gatherShown = `var history = new List<ChatMessage>();
history.Add(new(ChatRole.User, "price?"));

var stream = chat
    .GetStreamingResponseAsync(history);
List<ChatResponseUpdate> updates = [];
await foreach (var update in stream)
{
    Console.Write(update.Text);
    updates.Add(update);
}
history.AddMessages(updates);
Console.WriteLine();
Console.WriteLine(history.Count);`
// Prints the text of one event, like in part 2.
const showMethod = `

// Prints the text of one event, like in part 2.
void Show(RawMessageStreamEvent item)
{
    if (item.TryPickContentBlockDelta(out var d)
        && d.Delta.TryPickText(out var text))
    {
        Console.Write(text.Text);
    }
}`
const reasonShown = `await foreach (var item in stream)
{
    Show(item);
    if (item.TryPickDelta(out var end))
    {
        Console.WriteLine();
        Console.WriteLine(
            end.Delta.StopReason);
    }
}`
const reason = csharp(`${claudePackage}using System.Text.Json;
${question}
var server = new FakeServer(
    Event.Start, Event.Open,
    Event.Text("tea is 2 "), Event.Text("manat, and with"),
    Event.Close, Event.End("max_tokens"), Event.Last);
var stream = server.Client().Messages
    .CreateStreaming(question);

${reasonShown}${showMethod}${streamServer}`, 'tea is 2 manat, and with\nmax_tokens', reasonShown)
const halfShown = `string json = "";
await foreach (var update in stream)
{
    json += update.Text;
    Console.WriteLine(CanRead(json));
}`
const canRead = `

bool CanRead(string text)
{
    try
    {
        JsonDocument.Parse(text);
        return true;
    }
    catch (JsonException)
    {
        return false;
    }
}`
const half = csharp(`${usings}
IChatClient chat = new FakeModel(
    """{ "drink": "te""", """a", "glasses": 2 }""");
var stream = chat.GetStreamingResponseAsync("two teas");

${halfShown}${canRead}${streamModel()}`, 'False\nTrue', halfShown)

const together: Part = {
  title: { az: 'parçaları yığ: axırı da vacibdir', en: 'collect the pieces: the end matters too' },
  paragraphs: [
    {
      az: 'ekrana yazmaq azdır. növbəti sualda model öz cavabını görməlidir, ona görə parçaları yığıb bütöv mesaj kimi tarixçəyə əlavə edirsən.',
      en: 'writing to the screen is not enough. with the next question the model has to see its own answer, so you collect the pieces and add them to the history as one whole message.',
    },
    {
      az: 'stop reason yalnız axırda gəlir. mətn gələndə cavabın sona çatıb-çatmayacağını hələ bilmirsən. ona görə axırıncı event-lərə də bax.',
      en: 'the stop reason only comes at the end. while the text is arriving, you don’t know yet if the answer will be complete. so look at the last events too.',
    },
    {
      az: 'JSON istəmisənsə, yarısı işə yaramır: bağlanmamış mötərizəni `JsonSerializer` oxumur. JSON-u sona qədər yığ, sonra oxu və yoxla. tool xahişinin parametrləri də belə parça-parça gəlir.',
      en: 'if you asked for JSON, half of it is useless: `JsonSerializer` can’t read a bracket that was never closed. collect the JSON to the end, then read and check it. the parameters of a tool wish arrive in pieces like this too.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'stəkanlar bir-bir gəldi. samo nəyi yoxlasın?', en: 'the glasses came one by one. what should samo check?' },
  choices: [
    {
      label: { az: 'hamısını yığ', en: 'collect them all' },
      mood: 'happy',
      says: { az: 'üç parça, bir gözəl cümlə!', en: 'three pieces, one lovely sentence!' },
      example: chat(teaPieces, gatherShown, 'tea is 2 manat.\n2'),
      meaning: {
        az: 'cavabın parçalarını biz yazmışıq. hər parça həm ekrana, həm `updates` siyahısına getdi. `history.AddMessages(updates)` onlardan bir `assistant` mesajı düzəltdi: sual və cavab. `Count` siyahıdakı mesajların sayıdır.',
        en: 'we wrote the pieces of the answer. every piece went to the screen and into the list `updates`. `history.AddMessages(updates)` made one `assistant` message out of them: the question and the answer. `Count` is the number of messages in the list.',
      },
      Picture: Glued,
    },
    {
      label: { az: 'axırda səbəb gəldi', en: 'the reason came last' },
      mood: 'furious',
      says: { az: '“və yanında”… nə yanında?!', en: '“and with”… with what?!' },
      example: reason,
      meaning: {
        az: 'qonaq mətni artıq oxudu, `max_tokens` isə ondan sonra gəldi. mətni geri götürə bilmirsən, amma “cavab yarımçıqdır” yaza və davamını istəyə bilərsən. (`Show` bizim method-dur, ikinci hissədəki kimi yalnız mətni çap edir. cavabı və səbəbi biz yazmışıq.)',
        en: 'the guest has already read the text, and `max_tokens` came after it. you can’t take the text back, but you can write “this answer is incomplete” and ask for the rest. (`Show` is our own method and prints only the text, like in part 2. we wrote the answer and the reason.)',
      },
      Picture: CutAtTheEnd,
    },
    {
      label: { az: 'yarım JSON', en: 'half a JSON' },
      mood: 'shocked',
      says: { az: 'yarım sifarişi necə dəmləyim?', en: 'how do i brew half an order?' },
      example: half,
      meaning: {
        az: 'JSON-un iki parçasını biz yazmışıq. birinci parçadan sonra o hələ bağlanmayıb, oxumaq alınmır. ikincidən sonra bütövdür. `CanRead` bizim kiçik method-dur (bütün fayldadır): oxumağa çalışır, `JsonException` gəlsə, `false` qaytarır.',
        en: 'we wrote the two pieces of this JSON. after the first one it is not closed yet, so it can’t be read. after the second it is whole. `CanRead` is our own small method (it is in the whole file): it tries to read and returns `false` when a `JsonException` comes.',
      },
      Picture: HalfJson,
    },
  ],
}

// ---- part 4 ----

// The same program three times: only the token and the pressed button change.
const storyProgram = (token: string, press: string) => `var stop = new CancellationTokenSource();
var stream = chat
    .GetStreamingResponseAsync(
        "a story"${token});
try
{
    await foreach (var update in stream)
    {
        Console.WriteLine(update.Text);${press}
    }
}
catch (OperationCanceledException)
{
    Console.WriteLine("stopped");
}`
const press = '\n        stop.Cancel();'
const withToken = ',\n        cancellationToken: stop.Token'
const telling = (token: string, pressed: string, prints: string, shown: string) =>
  csharp(`${usings}
IChatClient chat = new FakeModel(
    "one day ", "a goat ", "drank tea.");

${storyProgram(token, pressed)}${streamModel()}`, prints, shown)
const pressing = `    await foreach (var update in stream)
    {
        Console.WriteLine(update.Text);
        stop.Cancel();
    }`
const noWire = `var stop = new CancellationTokenSource();
var stream = chat
    .GetStreamingResponseAsync(
        "a story");`

const stopping: Part = {
  title: { az: 'dayan düyməsi: `CancellationToken`', en: 'the stop button: `CancellationToken`' },
  paragraphs: [
    {
      az: 'uzun cavabın yarısında qonaq fikrini dəyişə bilər. onda qalanını gözləmək də, yazdırmaq da mənasızdır. ona görə streaming olan yerdə dayan düyməsi də olur.',
      en: 'halfway through a long answer a guest may change their mind. then it makes no sense to wait for the rest or to have it written. so where there is streaming, there is a stop button too.',
    },
    {
      az: 'C#-da bunun iki hissəsi var. `CancellationTokenSource` düymədir: `Cancel()` onu basır. `Token` isə düymədən gedən məftildir: onu çağırışa ötürürsən ki, o da xəbər tutsun. buradakı token mətn parçası olan token deyil, yalnız adları eynidir.',
      en: 'in C# this has two halves. the `CancellationTokenSource` is the button: `Cancel()` presses it. the `Token` is the wire that leads away from it: you pass it to the call, so the call hears about it. this token has nothing to do with the pieces of text called tokens, only the name is the same.',
    },
    {
      az: 'dayandırılan çağırış `OperationCanceledException` atır. bu xəta yox, istənilən nəticədir, ona görə onu ayrıca tuturuq. dayandırılan cavab yarımçıqdır: tarixçəyə bütöv cavab kimi yazma.',
      en: 'a call that was stopped throws an `OperationCanceledException`. that is no failure but what was wanted, so we catch it separately. a stopped answer is incomplete: don’t write it into the history as a whole one.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'samo yenə nağıl başladı. nərgiz neyləsin?', en: 'samo has started a story again. what does nərgiz do?' },
  choices: [
    {
      label: { az: 'axıra qədər dinləyir', en: 'listens to the end' },
      mood: 'sleepy',
      says: { az: 'keçi çay içdi. həyatım dəyişdi.', en: 'a goat drank tea. my life has changed.' },
      example: telling(withToken, '', 'one day\na goat\ndrank tea.', storyProgram(withToken, '')),
      meaning: {
        az: 'nağılı biz yazmışıq. düyməni heç kim basmadı, ona görə üç parçanın üçü də gəldi. məftil çəkilib, amma işə düşməyib.',
        en: 'we wrote the story. nobody pressed the button, so all three pieces came. the wire is there, but nothing went through it.',
      },
      Picture: NobodyStops,
    },
    {
      label: { az: 'dayan düyməsini basır', en: 'presses stop' },
      mood: 'smug',
      says: { az: '“bir gün” bəs etdi.', en: '“one day” was enough.' },
      example: telling(withToken, press, 'one day\nstopped', pressing),
      meaning: {
        az: 'nağıl bizimdir, model də saxtadır. proqram əvvəlki seçimdəki ilə eynidir (bütün fayldadır), yalnız `stop.Cancel()` əlavə olunub. birinci parçadan sonra `stop.Cancel()` çağırdıq. saxta model növbəti parçanı verməmişdən əvvəl token-ə baxdı və dayandı. `catch` proqramı sakitcə davam etdirdi. əsl proqramda `Cancel()` düymənin kodunda durur.',
        en: 'the story is ours, and the model is a fake. the program is the same as in the choice before (it is in the whole file), only `stop.Cancel()` is new. after the first piece we called `stop.Cancel()`. before handing out the next piece, the fake model looked at the token and stopped. the `catch` let the program go on calmly. in a real program `Cancel()` stands in the code of the button.',
      },
      Picture: Stopped,
    },
    {
      label: { az: 'basır, amma məftil yoxdur', en: 'presses it, but there is no wire' },
      mood: 'furious',
      says: { az: 'basıram! basıram! o danışır!', en: 'i’m pressing it! it keeps talking!' },
      example: telling('', press, 'one day\na goat\ndrank tea.', noWire),
      meaning: {
        az: 'nağıl yenə bizimdir, `stop.Cancel()` də yerindədir (bütün fayldadır). burada isə `stop.Token` çağırışa ötürülməyib. `Cancel()` işlədi, amma onu eşidən olmadı: nağıl axıra çatdı, “stopped” isə çap olunmadı. xəta da yoxdur, ona görə bu səhvi tapmaq çətindir.',
        en: 'the story is ours again, and `stop.Cancel()` is still there (in the whole file). but here `stop.Token` was not passed to the call. `Cancel()` worked, but nobody heard it: the story went on to the end, and “stopped” was never printed. there is no error either, so this mistake is hard to find.',
      },
      Picture: Unheard,
    },
  ],
}

// ---- part 5 ----

const errorShown = `try
{
    await foreach (var item in stream)
    {
        Show(item);
    }
}
catch (AnthropicSseException problem)
{
    Console.WriteLine();
    Console.WriteLine(
        problem.Type?.Raw());
}
Console.WriteLine(server.Count);`
const broken = (events: string, shown: string, prints: string) =>
  csharp(`${claudePackage}using System.Text.Json;
${question}
var server = new FakeServer(
    ${events});
var stream = server.Client().Messages
    .CreateStreaming(question);

${shown}${showMethod}${streamServer}`, prints, shown)
const quietShown = `bool finished = false;
await foreach (var item in stream)
{
    Show(item);
    if (item.TryPickStop(out _))
    {
        finished = true;
    }
}
Console.WriteLine();
Console.WriteLine(finished);`
const lateShown = `string all = "";
await foreach (var update in stream)
{
    Console.Write(update.Text);
    all += update.Text;
}
Console.WriteLine();
if (all.Contains("free"))
{
    Console.WriteLine("too late!");
}`
const late = csharp(`${usings}
IChatClient chat = new FakeModel("cake is ", "free ", "today!");
var stream = chat.GetStreamingResponseAsync("cake?");

${lateShown}${streamModel()}`, 'cake is free today!\ntoo late!', lateShown)

const breaking: Part = {
  title: { az: 'axın yarıda kəsilir', en: 'the stream breaks halfway' },
  paragraphs: [
    {
      az: 'adi çağırışda xəta status code ilə gəlir. streaming-də isə 200 lap əvvəldə gəlib, xəta ondan sonra, event kimi gələ bilər. Claude-un C# SDK-sı onda `AnthropicSseException` atır və sorğunu özü təkrarlamır.',
      en: 'with an ordinary call an error comes as a status code. with streaming the 200 came right at the start, and an error can follow later, as an event. the C# SDK for Claude then throws an `AnthropicSseException` and does not send the request again by itself.',
    },
    {
      az: 'internet də kəsilə bilər. bəzən exception gəlir, bəzən isə axın sakitcə bitir. ona görə yeganə etibarlı işarə axırıncı event-dir: Claude-da `message_stop`, OpenAI-da `response.completed`. o gəlməyibsə, cavab yarımçıqdır. gəlibsə, stop reason-a da bax.',
      en: 'the internet can fail as well. sometimes there is an exception, and sometimes the stream just ends quietly. so the last event is the one sign you can rely on: `message_stop` at Claude, `response.completed` at OpenAI. if it did not come, the answer is incomplete. if it did come, look at the stop reason too.',
    },
    {
      az: 'bir zəif tərəfi də var: mətni bütöv görməmişdən əvvəl göstərirsən, deməli əvvəlcədən yoxlaya bilmirsən. qiymət, icazə, sifariş kimi vacib cavabı streaming ilə göstərmə: yığ, yoxla, sonra göstər.',
      en: 'and there is a price: you show the text before you have seen all of it, so you can’t check it first. don’t stream an important answer like a price, a permission or an order: collect it, check it, then show it.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo çay süzəndə nəsə baş verdi. nə?', en: 'something happened while samo was pouring. what?' },
  choices: [
    {
      label: { az: 'ortada xəta gəldi', en: 'an error in the middle' },
      mood: 'shocked',
      says: { az: 'qaynadım… daşdım… bağışla!', en: 'i boiled… i boiled over… sorry!' },
      example: broken('Event.Start, Event.Open,\n    Event.Text("tea "), Event.Text("is 2 "),\n    Event.Overloaded', errorShown, 'tea is 2\noverloaded_error\n1'),
      meaning: {
        az: 'cavabı da, xətanı da biz yazmışıq. yarım cümlə ekranda qaldı, sonra Claude-un `overloaded_error` xətası gəldi: server doludur. axırıncı sətir göndərilən sorğuların sayıdır: sorğu bir dəfə getdi, SDK onu təkrarlamadı. yenidən soruşmağı sən həll edirsən, onda yarım mətni ekrandan sil. (`Show` yenə yalnız mətni çap edir.)',
        en: 'we wrote both the answer and the error. half a sentence stayed on the screen, then came the `overloaded_error` of Claude: the server is full. the last line is the number of requests: it went out once, and the SDK did not repeat it. it is up to you to ask again, and then remove the half text from the screen. (`Show` again prints only the text.)',
      },
      Picture: ErrorInside,
    },
    {
      label: { az: 'səssizcə kəsildi', en: 'it went quiet' },
      mood: 'asleep',
      says: { az: '…', en: '…' },
      example: broken('Event.Start, Event.Open,\n    Event.Text("tea "), Event.Text("is 2 ")', quietShown, 'tea is 2\nFalse'),
      meaning: {
        az: 'yarımçıq cavabı biz yazmışıq. heç bir exception yoxdur! `TryPickStop` “bu, axırıncı event-dir?” deyə soruşur. dövr adi qaydada bitdi, amma `message_stop` gəlmədi, ona görə `finished` dəyişəninin dəyəri `false` qaldı. bu yoxlama olmasaydı, yarım cavab bütöv sayılardı.',
        en: 'we wrote this unfinished answer. there is no exception at all! `TryPickStop` asks “is this the last event?”. the loop ended normally, but `message_stop` never came, so `finished` stayed `false`. without this check, half an answer would count as a whole one.',
      },
      Picture: QuietEnd,
    },
    {
      label: { az: 'yoxlama gecikdi', en: 'the check came too late' },
      mood: 'crying',
      says: { az: 'tortu pulsuz elan etmişəm…', en: 'i have announced free cake…' },
      example: late,
      meaning: {
        az: 'yoxlama düz işlədi, amma qonaq cümləni artıq oxumuşdu. nağıl üçün bu risk kiçikdir, qiymət üçün yox. OpenAI-ın sənədi də deyir ki, yarım mətni yoxlamaq daha çətindir. (cavabı biz yazmışıq.)',
        en: 'the check itself worked, but the guest had already read the sentence. for a story that risk is small, for a price it isn’t. the documentation of OpenAI also says that partial text is harder to check. (we wrote the answer.)',
      },
      Picture: TooLate,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'why-stream', idea: 'waiting',
    question: { az: 'streaming-i yandırdın. nə dəyişdi?', en: 'you switched streaming on. what has changed?' },
    options: [
      { az: 'ilk sözlər daha tez görünür', en: 'the first words are visible sooner' },
      { az: 'model bütün cavabı daha tez yazır', en: 'the model writes the whole answer faster' },
      { az: 'cavab daha az token aparır', en: 'the answer takes fewer tokens' },
      { az: 'cavabın düzgünlüyü artır', en: 'the answer is more often right' },
    ],
    explanation: { az: 'model eyni işi görür. fərq budur ki, hazır parçalar gözləmədən göndərilir.', en: 'the model does the same work. the difference is that finished pieces are sent without waiting.' },
  },
  {
    kind: 'output', id: 'collect', idea: 'pieces',
    example: plain('string[] pieces = {\n    "two ", "gla", "sses" };\nstring all = "";\nforeach (string piece in pieces)\n{\n    all += piece;\n}\nConsole.WriteLine(all);\nConsole.WriteLine(\n    pieces.Contains("glasses"));', 'two glasses\nFalse'),
    explanation: { az: 'yığılmış mətndə söz bütövdür, amma siyahıdakı heç bir parça tam “glasses” deyil.', en: 'the word is whole in the collected text, but none of the pieces in the list is exactly “glasses”.' },
  },
  {
    kind: 'choice', id: 'which-event', idea: 'events',
    question: { az: 'Claude API-də mətnin yeni parçasını hansı event gətirir?', en: 'at the Claude API, which event brings a new piece of the text?' },
    options: [
      { az: '`content_block_delta`', en: '`content_block_delta`' },
      { az: '`message_start`', en: '`message_start`' },
      { az: '`content_block_stop`', en: '`content_block_stop`' },
      { az: '`message_stop`', en: '`message_stop`' },
    ],
    explanation: { az: 'delta “yeni gələn fərq” deməkdir. qalanları açır, bağlayır və bitirir.', en: 'delta means “what is new”. the others open, close and end things.' },
  },
  {
    kind: 'output', id: 'last-event', idea: 'end',
    example: plain('string[] events = {\n    "message_start",\n    "content_block_delta" };\nbool finished = false;\nforeach (string name in events)\n{\n    if (name == "message_stop")\n    {\n        finished = true;\n    }\n}\nConsole.WriteLine(finished);', 'False'),
    explanation: { az: '`message_stop` gəlməyib, deməli bu cavab yarımçıqdır, exception olmasa da.', en: '`message_stop` never came, so this answer is incomplete, even without an exception.' },
  },
  {
    kind: 'choice', id: 'json-half', idea: 'pieces',
    question: { az: 'streaming ilə JSON gəlir. onu nə vaxt `Deserialize` edirsən?', en: 'JSON arrives by streaming. when do you call `Deserialize`?' },
    options: [
      { az: 'hamısı yığılandan sonra', en: 'once all of it is collected' },
      { az: 'hər parça gələndə', en: 'each time a piece comes' },
      { az: 'birinci mötərizə açılanda', en: 'when the first bracket opens' },
      { az: 'heç vaxt, SDK bunu qadağan edir', en: 'never, the SDK forbids it' },
    ],
    explanation: { az: 'yarım JSON düzgün JSON deyil, `JsonException` gəlir.', en: 'half a JSON is not valid JSON, and a `JsonException` comes.' },
  },
  {
    kind: 'choice', id: 'no-wire', idea: 'cancel',
    question: { az: '`stop.Cancel()` çağırırsan, cavab isə gəlməkdə davam edir. ən çox ehtimal olunan səbəb?', en: 'you call `stop.Cancel()`, and the answer keeps coming. what is the most likely reason?' },
    options: [
      { az: '`stop.Token` çağırışa ötürülməyib', en: '`stop.Token` was not passed to the call' },
      { az: '`Cancel` yalnız cavabdan sonra işləyir', en: '`Cancel` only works after the answer' },
      { az: 'modelin token-ləri hələ qurtarmayıb', en: 'the model still has tokens left' },
      { az: '`catch` bloku yazılmayıb', en: 'there is no `catch` block' },
    ],
    explanation: { az: 'düymə basılıb, amma çağırışa gedən məftil yoxdur.', en: 'the button was pressed, but no wire leads to the call.' },
  },
  {
    kind: 'choice', id: 'after-200', idea: 'break',
    question: { az: 'Claude-dan status 200 gəldi, yarım cümlə yazıldı, sonra server doldu. xəta necə gəlir?', en: 'Claude answered with status 200, half a sentence came, and then the server was full. how does the error arrive?' },
    options: [
      { az: 'axının içində, event kimi', en: 'inside the stream, as an event' },
      { az: 'status sonradan 529 olur', en: 'the status turns into 529 later' },
      { az: 'SDK gizlicə yenidən soruşur', en: 'the SDK secretly asks again' },
      { az: 'hələ proqram build olunanda', en: 'when the program is built' },
    ],
    explanation: { az: 'status bir dəfə, lap əvvəldə gəlir. sonrakı xəta event-dir, SDK onu exception-a çevirir.', en: 'the status comes once, right at the start. a later error is an event, and the SDK turns it into an exception.' },
  },
  {
    kind: 'choice', id: 'not-stream', idea: 'check',
    question: { az: 'hansı cavabı göstərməzdən əvvəl tam yığıb yoxlamaq lazımdır?', en: 'which answer should be collected and checked before you show it?' },
    options: [
      { az: 'qonağın ödəyəcəyi məbləği', en: 'the amount to be paid' },
      { az: 'keçi haqqında uzun nağılı', en: 'a long story about a goat' },
      { az: 'çay dəmləmək üçün məsləhəti', en: 'some advice on brewing tea' },
      { az: 'ad günü üçün təbrik mətnini', en: 'a text for a birthday card' },
    ],
    explanation: { az: 'səhv məbləği qonaq oxuyandan sonra geri götürmək olmur. nağılda isə gözləmək daha çox bezdirir.', en: 'you can’t take back a wrong amount once the guest has read it. with a story, waiting is the bigger problem.' },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-streaming', idea: 'waiting',
    question: { az: 'streaming nədir?', en: 'what is streaming?' },
    options: [
      { az: 'cavabın parça-parça göndərilməsi', en: 'sending an answer piece by piece' },
      { az: 'cavabın bir neçə modelə bölünməsi', en: 'sharing one answer between several models' },
      { az: 'cavabın video kimi yazılması', en: 'recording an answer as a video' },
    ],
    explanation: { az: 'bağlantı açıq qalır, parçalar SSE event-ləri kimi gəlir.', en: 'the connection stays open, and the pieces arrive as SSE events.' },
  },
  {
    kind: 'choice', id: 'k-source-token', idea: 'cancel',
    question: { az: '`CancellationTokenSource` ilə onun `Token`-i arasında fərq nədir?', en: 'what is the difference between a `CancellationTokenSource` and its `Token`?' },
    options: [
      { az: 'biri dayandırır, o biri bu xəbəri çatdırır', en: 'one gives the stop, the other passes it on' },
      { az: 'biri mətni sayır, o biri pulu', en: 'one counts the text, the other the money' },
      { az: 'biri Claude üçündür, o biri OpenAI üçün', en: 'one is for Claude, the other for OpenAI' },
    ],
    explanation: { az: '`Cancel()` source-dadır, çağırışa isə `Token` ötürülür.', en: '`Cancel()` belongs to the source, and the `Token` is passed to the call.' },
  },
  {
    kind: 'choice', id: 'k-stop-reason', idea: 'end',
    question: { az: 'streaming-də stop reason-u niyə əvvəldən bilmirsən?', en: 'with streaming, why don’t you know the stop reason from the start?' },
    options: [
      { az: 'model hələ yazır, səbəb axırda gəlir', en: 'the model is still writing, it comes last' },
      { az: 'streaming-də stop reason ümumiyyətlə yoxdur', en: 'streaming has no stop reason at all' },
      { az: 'onu yalnız key-in sahibi görə bilir', en: 'only the owner of the key can see it' },
    ],
    explanation: { az: 'Claude API-də onu axıra yaxın gələn `message_delta` gətirir.', en: 'at the Claude API it is brought by `message_delta`, near the end.' },
  },
  {
    kind: 'choice', id: 'k-price', idea: 'check',
    question: { az: 'streaming-in zəif tərəfi hansıdır?', en: 'what is the weak side of streaming?' },
    options: [
      { az: 'mətn yoxlanmamış oxunur', en: 'text is shown unchecked' },
      { az: 'cavabı saxlamaq mümkün olmur', en: 'the answer can’t be saved' },
      { az: 'yalnız ingiliscə işləyir', en: 'it only works in English' },
    ],
    explanation: { az: 'bütöv mətni görməmiş onu yoxlamaq olmur. vacib cavabı əvvəl yığ, sonra göstər.', en: 'you can’t check a text before you have all of it. collect an important answer first, then show it.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'cavab parça-parça gəlir: gələni göstər, hamısını yığ, axırına çatıb-çatmadığını yoxla.',
    en: 'the answer comes in pieces: show what arrives, collect all of it, and check that it reached its end.',
  },
  opening: {
    cast: { left: 'nergiz', behind: 'samo', right: 'dolma' },
    Props: TrayProps,
    shots: [
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'samo, üç çay. haradadır?', en: 'samo, three teas. where are they?' }, moods: { dolma: 'sleepy' } },
      { seconds: 2, speaker: 'samo', text: { az: 'hamısı hazır olanda gətirəcəyəm.', en: 'i will bring them when all are ready.' }, moods: { samo: 'smug' } },
      { seconds: 1.4, moods: { nergiz: 'furious', dolma: 'asleep' } },
      { seconds: 1.8, speaker: 'dolma', text: { az: 'bir-bir.', en: 'one-by-one.' }, moods: { nergiz: 'shocked', dolma: 'calm' } },
      { seconds: 2, speaker: 'samo', text: { az: 'biri gəldi! qalanı yoldadır!', en: 'here is one! the rest is on its way!' }, moods: { samo: 'happy', nergiz: 'happy' } },
      { seconds: 2, speaker: 'nergiz', text: { az: 'bu axırıncıdır? yoxsa yatdın?', en: 'is this the last one? or did you doze off?' }, moods: { samo: 'asleep', dolma: 'asleep', nergiz: 'smug' } },
    ],
  },
  parts: [waiting, events, together, stopping, breaking],
  mistakes: [
    {
      title: { az: '`await` sözünü unutmaq', en: 'forgetting the word `await`' },
      wrong: chat(teaPieces, 'var stream = chat\n    .GetStreamingResponseAsync(\n        "how much is tea?");\nforeach (var update in stream)\n{\n    Console.Write(update.Text);\n}', 'error CS8414: foreach statement cannot operate on variables of type \'IAsyncEnumerable<ChatResponseUpdate>\' because \'IAsyncEnumerable<ChatResponseUpdate>\' does not contain a public instance or extension definition for \'GetEnumerator\'. Did you mean \'await foreach\' rather than \'foreach\'?'),
      right: chat(teaPieces, 'var stream = chat\n    .GetStreamingResponseAsync(\n        "how much is tea?");\nawait foreach (var update in stream)\n{\n    Console.Write(update.Text);\n}', 'tea is 2 manat.'),
      why: {
        az: 'adi `foreach` hazır siyahı istəyir, burada isə növbəti parçanı gözləmək lazımdır. compiler özü də `await foreach` məsləhət görür.',
        en: 'a plain `foreach` wants a finished list, but here you have to wait for the next piece. the compiler itself suggests `await foreach`.',
      },
    },
    {
      title: { az: 'hər dəfə bütün mətni yenidən çap etmək', en: 'printing the whole text again each time' },
      wrong: chat(teaPieces, 'var stream = chat\n    .GetStreamingResponseAsync(\n        "how much is tea?");\nstring all = "";\nawait foreach (var update in stream)\n{\n    all += update.Text;\n    Console.Write(all);\n}', 'tea tea is 2 tea is 2 manat.'),
      right: chat(teaPieces, 'var stream = chat\n    .GetStreamingResponseAsync(\n        "how much is tea?");\nstring all = "";\nawait foreach (var update in stream)\n{\n    all += update.Text;\n    Console.Write(update.Text);\n}', 'tea is 2 manat.'),
      why: {
        az: '`all` yığmaq üçündür, ekrana isə yalnız yeni parça lazımdır.',
        en: '`all` is for collecting, the screen only needs the new piece.',
      },
    },
    {
      title: { az: 'yarım cavabı bütöv saymaq', en: 'taking half an answer for a whole one' },
      wrong: { language: 'text', code: 'the stream ends\n-> save the text as the answer' },
      right: { language: 'text', code: 'at Claude:\n-> did message_stop come?\n-> is the stop reason end_turn?\n-> only then save it' },
      why: {
        az: 'axın səssizcə də kəsilə bilər, limitə də çata bilər. hər iki halda ekranda səliqəli görünən yarım mətn qalır.',
        en: 'a stream can end quietly, or it can reach the limit. either way the screen holds half a text that looks tidy.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'streaming: hazır parça dərhal gəlir. ilk söz tez görünür, model isə tezləşmir.', en: 'streaming: every piece comes as soon as it is ready. the first word is visible sooner, the model is not faster.' },
      { az: 'C#-da `await foreach` ilə oxunur. parça söz demək deyil.', en: 'in C# you read it with `await foreach`. a piece is not a word.' },
      { az: 'Claude API-də mətn `content_block_delta` ilə, stop reason `message_delta` ilə, son `message_stop` ilə gəlir.', en: 'at the Claude API the text comes with `content_block_delta`, the stop reason with `message_delta`, the end with `message_stop`.' },
      { az: 'parçaları yığ, bütöv mesajı tarixçəyə yaz. JSON-u yalnız axırda oxu.', en: 'collect the pieces and write the whole message into the history. read JSON only at the end.' },
      { az: 'dayandırmaq üçün `stop.Token` çağırışa ötürülür, `stop.Cancel()` basılır.', en: 'to stop, pass `stop.Token` to the call and press `stop.Cancel()`.' },
      { az: 'xəta 200-dən sonra da gələ bilər, axın səssizcə də bitə bilər.', en: 'an error can come after the 200, and a stream can also end quietly.' },
      { az: 'vacib cavabı əvvəl yoxla, sonra göstər.', en: 'check an important answer first, then show it.' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: 'nərgiz mətbəxdən event-ləri eşidir. hər event nə deməkdir?', en: 'nərgiz hears the events from the kitchen. what does each of them mean?' },
    pairs: [
      [{ az: '`message_start`', en: '`message_start`' }, { az: 'cavab başlayır, hələ boşdur', en: 'the response begins, still empty' }],
      [{ az: '`content_block_start`', en: '`content_block_start`' }, { az: 'yeni blok açılır', en: 'a new block opens' }],
      [{ az: '`content_block_delta`', en: '`content_block_delta`' }, { az: 'mətnin yeni parçası', en: 'a new piece of the text' }],
      [{ az: '`content_block_stop`', en: '`content_block_stop`' }, { az: 'blok bağlanır', en: 'the block closes' }],
      [{ az: '`message_delta`', en: '`message_delta`' }, { az: 'stop reason gəlir', en: 'the stop reason arrives' }],
      [{ az: '`message_stop`', en: '`message_stop`' }, { az: 'hər şey bitdi', en: 'everything is done' }],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Claude API: streaming messages', url: 'https://platform.claude.com/docs/en/build-with-claude/streaming' },
    { title: 'Claude API: handle errors', url: 'https://platform.claude.com/docs/en/api/handle-errors' },
    { title: 'OpenAI: streaming responses', url: 'https://developers.openai.com/api/docs/guides/streaming-responses' },
    { title: 'Microsoft Learn: IChatClient', url: 'https://learn.microsoft.com/en-us/dotnet/ai/ichatclient' },
    { title: 'Microsoft Learn: cancellation in managed threads', url: 'https://learn.microsoft.com/en-us/dotnet/standard/threading/cancellation-in-managed-threads' },
    { title: 'MDN: using server-sent events', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events' },
  ],
}
