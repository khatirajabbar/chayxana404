import type { Example, Lesson, Part, Question } from '../../types'
import { chatPackage, csharp } from '../fakeModel'
import {
  ForgottenCard, FreshPage, KeptByServer, LastThree, NotebookProps, NoteCard, OneForAll, OnlyQuestion, RolesInJson, SavedFile,
  TenTurns, ThreeTurns, TornPair, TwoNotebooks, WholeNotebook, WithSummary,
} from './pictures'

const json = (code: string): Example => ({ language: 'json', code })
const plain = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Like a real model it knows only the messages of this one request. The rules are ours.
const fakeModel = `

// No real model: it only searches the messages that it gets.
class FakeModel : IChatClient
{
    public Task<ChatResponse> GetResponseAsync(
        IEnumerable<ChatMessage> messages,
        ChatOptions? options = null,
        CancellationToken token = default)
    {
        string name = "";
        string usual = "";
        string question = "";
        foreach (var message in messages)
        {
            question = message.Text;
            if (question.Contains("samo")) { name = "samo"; }
            if (question.Contains("no sugar")) { usual = "tea, no sugar"; }
        }

        string answer = "hello!";
        if (question == "who am i?")
        {
            answer = name == "" ? "i don't know you" : $"you are {name}";
        }
        if (question == "my usual, please")
        {
            answer = usual == "" ? "what is your usual?" : usual;
        }
        return Task.FromResult(new ChatResponse(
            new ChatMessage(ChatRole.Assistant, answer)));
    }

    // The interface wants these three as well.
    public IAsyncEnumerable<ChatResponseUpdate>
        GetStreamingResponseAsync(
            IEnumerable<ChatMessage> messages,
            ChatOptions? options = null,
            CancellationToken token = default)
        => throw new NotImplementedException();
    public object? GetService(Type type, object? key = null) => null;
    public void Dispose() { }
}
`
const chat = (shown: string, prints: string, start = '', end = '') =>
  csharp(chatPackage + '\nvar model = new FakeModel();\n' + start + shown + end + fakeModel, prints, shown)

// ---- part 1 ----

const talk = 'await AskAsync("i am samo");\nawait AskAsync("who am i?");\n'
const forgets = talk + `
async Task AskAsync(string text)
{
    var answer =
        await model.GetResponseAsync(text);
    Console.WriteLine(answer.Text);
}`
const remembers = 'var history = new List<ChatMessage>();\n' + talk + `
async Task AskAsync(string text)
{
    history.Add(new(ChatRole.User, text));
    var answer =
        await model.GetResponseAsync(history);
    history.AddMessages(answer);
    Console.WriteLine(answer.Text);
}`

const nothing: Part = {
  title: { az: 'API heç nəyi xatırlamır', en: 'the API remembers nothing' },
  paragraphs: [
    {
      az: 'ChatGPT-də və ya claude.ai-da model sanki əvvəlki sözünü xatırlayır. API-də isə hər sorğu ilk sorğudur: model yalnız bu sorğunun içində olanı görür. buna stateless deyilir.',
      en: 'in ChatGPT or on claude.ai the model seems to remember what you said before. at the API every request is the first one: the model only sees what is inside this request. that is called stateless.',
    },
    {
      az: 'söhbəti yaddaşda saxlayan proqramdır. o, bütün mesajları bir siyahıda (history) tutur və hər sualla birlikdə siyahının hamısını göndərir.',
      en: 'it is the program that keeps the conversation. it holds all the messages in a list (the history) and sends the whole list with every question.',
    },
    {
      az: 'siyahıya iki şey əlavə olunur: istifadəçinin sözü və modelin cavabı. ikisini də yazmasan, model öz dediyini də görməyəcək.',
      en: 'two things are added to the list: the words of the user and the answer of the model. if you leave one out, the model won’t even see what it said itself.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma modeldir: hər sualdan sonra yatır və hər şeyi unudur. ona nə göstərək?', en: 'dolma plays the model: after every question they sleep and forget everything. what do we show them?' },
  choices: [
    {
      label: { az: 'yalnız yeni sual', en: 'only the new question' },
      mood: 'sleepy',
      says: { az: 'kimsən?', en: 'who?' },
      example: chat(forgets, 'hello!\ni don\'t know you'),
      meaning: {
        az: 'ikinci sorğuda yalnız “who am i?” vardı, ad isə birinci sorğuda qaldı. (`FakeModel` əsl model deyil: bizim yazdığımız qaydalarla yalnız ona verilən mesajlarda axtarır.)',
        en: 'the second request only held “who am i?”, the name stayed behind in the first one. (`FakeModel` is no real model: it follows rules that we wrote and only searches the messages it is given.)',
      },
      Picture: OnlyQuestion,
    },
    {
      label: { az: 'dəftərin hamısı', en: 'the whole notebook' },
      mood: 'happy',
      says: { az: 'samo!', en: 'samo!' },
      example: chat(remembers, 'hello!\nyou are samo'),
      meaning: {
        az: 'model eynidir, dəyişən yalnız göndərdiyimiz siyahıdır. `history.AddMessages(answer)` modelin cavabını `assistant` rolu ilə siyahıya yazır. (`new(…)` burada `new ChatMessage(…)` deməkdir.)',
        en: 'the model is the same, only the list we send is different. `history.AddMessages(answer)` writes the answer of the model into the list with the role `assistant`. (`new(…)` means `new ChatMessage(…)` here.)',
      },
      Picture: WholeNotebook,
    },
    {
      label: { az: 'ikinci sorğunun içi', en: 'inside the second request' },
      mood: 'calm',
      says: { az: 'üç.', en: 'three.' },
      example: json('{\n  "model": "claude-opus-5-6",\n  "max_tokens": 1024,\n  "messages": [\n    { "role": "user",\n      "content": "i am samo" },\n    { "role": "assistant",\n      "content": "hello!" },\n    { "role": "user",\n      "content": "who am i?" }\n  ]\n}'),
      meaning: {
        az: 'Claude API-də eyni siyahı belə görünür. rollar növbələşir və söhbət `user` ilə başlayır. SDK ilə işləyəndə modelin cavabındakı blokları olduğu kimi geri göndər: içində mətndən başqa bloklar da ola bilər.',
        en: 'this is how the same list looks at the Claude API. the roles take turns, and the conversation starts with a `user`. when you work with the SDK, send the blocks of the model’s answer back exactly as they came: there can be more than text among them.',
      },
      Picture: RolesInJson,
    },
  ],
}

// ---- part 2 ----

const tokens = (turns: number) => `// our guess: a question has 20 tokens,
// a question with its answer has 100
int total = 0;
for (int turn = 1; turn <= ${turns}; turn++)
{
    int old = (turn - 1) * 100;
    int sent = old + 20;
    total += sent;
}
Console.WriteLine(total);`

const growing: Part = {
  title: { az: 'siyahı böyüyür, hesab da', en: 'the list grows, and so does the bill' },
  paragraphs: [
    {
      az: 'hər sualla köhnə mesajlar yenidən gedir və yenidən input token kimi sayılır. onuncu sual birinci qədər qısa olsa da, onunla doqquz köhnə sual və cavab gedir.',
      en: 'with every question all the old messages travel again, and they count as input tokens again. the tenth question may be as short as the first, but nine old questions and answers travel with it.',
    },
    {
      az: 'siyahı context window-a, yəni modelin bir dəfəyə görə bildiyi mətnə sığmalıdır. sığmasa, API xəta qaytarır. ondan xeyli əvvəl də çox uzun söhbətdə model vacib yeri gözdən qaçıra bilər.',
      en: 'the list has to fit into the context window, the text that a model can see at once. if it doesn’t, the API returns an error. and long before that, a model can overlook the important part of a very long conversation.',
    },
    {
      az: 'bəzi API-lər söhbəti öz serverində də saxlaya bilir. onda siyahını sən daşımırsan, amma köhnə token-lər yenə hesaba yazılır, söhbət də başqasının serverində qalır.',
      en: 'some APIs can also keep the conversation on their server. then you don’t carry the list yourself, but the old tokens are still billed, and the conversation stays on somebody else’s server.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə hesab dəftərini açır. söhbət nə qədər uzun olsun?', en: 'lalə opens the account book. how long is the conversation?' },
  choices: [
    {
      label: { az: '3 sual', en: '3 questions' },
      mood: 'calm',
      says: { az: 'üç yüz altmış. hələ dözmək olar.', en: 'three hundred and sixty. i can live with that.' },
      example: plain(tokens(3), '360'),
      meaning: {
        az: '20 + 120 + 220 = 360 input token. tarixçəsiz üç sual cəmi 60 token olardı. ədədlər bizim təxminimizdir, dəqiq sayı hər cavabın `usage` sahəsində görürsən.',
        en: '20 + 120 + 220 = 360 input tokens. without a history, three questions would be only 60. the numbers are our guess, the exact ones stand in the `usage` of every response.',
      },
      Picture: ThreeTurns,
    },
    {
      label: { az: '10 sual', en: '10 questions' },
      mood: 'shocked',
      says: { az: 'dörd min yeddi yüz?! on suala?!', en: 'four thousand seven hundred?! for ten questions?!' },
      example: plain(tokens(10), '4700'),
      meaning: {
        az: 'sual təxminən üç dəfə çoxaldı, cəm isə on üç dəfə, çünki hər yeni sual əvvəlkilərin hamısını yenidən aparır. uzun söhbətin bahası buradan gəlir.',
        en: 'about three times as many questions, but thirteen times the total, because every new question carries all the old ones again. that is what makes long conversations expensive.',
      },
      Picture: TenTurns,
    },
    {
      label: { az: 'söhbəti server saxlasın', en: 'let the server keep it' },
      mood: 'smug',
      says: { az: 'dəftəri qonşu saxlayır. oxumur, yəqin…', en: 'the neighbour keeps the notebook. i hope they don’t read it…' },
      example: json('// POST https://api.openai.com/v1/responses\n{\n  "model": "gpt-6.3-astra",\n  "previous_response_id": "resp_1",\n  "input": "who am i?"\n}'),
      meaning: {
        az: 'OpenAI-ın Responses API-si əvvəlki cavabın id-si ilə söhbəti davam etdirir. cavablar standart olaraq 30 gün saxlanır, `"store": false` bunu söndürür. zəncirdəki bütün köhnə token-lər yenə input kimi hesablanır. Claude API-də adi yol siyahını özün göndərməkdir.',
        en: 'the Responses API of OpenAI continues a conversation from the id of the last response. responses are kept for 30 days by default, and `"store": false` turns that off. all old tokens in the chain are still billed as input. at the Claude API the normal way is to send the list yourself.',
      },
      Picture: KeptByServer,
    },
  ],
}

// ---- part 3 ----

const longTalk = `
var history = new List<ChatMessage>
{
    new(ChatRole.User, "i am samo"),
    new(ChatRole.Assistant, "hello!"),
    new(ChatRole.User, "one tea"),
    new(ChatRole.Assistant, "ok"),
    new(ChatRole.User, "one cake"),
    new(ChatRole.Assistant, "ok"),
    new(ChatRole.User, "who am i?"),
};

`
const lastThree = `// history: 7 messages,
// the first one is "i am samo"
var sent = history.TakeLast(3).ToList();

var answer =
    await model.GetResponseAsync(sent);
Console.WriteLine(answer.Text);`
const withSummary = `var sent = new List<ChatMessage>
{
    new(ChatRole.System,
        "so far: the guest is samo, "
        + "ordered one tea"),
};
sent.AddRange(history.TakeLast(3));

var answer =
    await model.GetResponseAsync(sent);
Console.WriteLine(answer.Text);`

const fitting: Part = {
  title: { az: 'nəyi saxlayaq, nəyi ataq?', en: 'what to keep, what to throw away?' },
  paragraphs: [
    {
      az: 'uzun söhbəti qısaltmağın iki sadə yolu var: yalnız son mesajları saxlamaq, ya da köhnə hissəni bir neçə cümləlik xülasə ilə əvəz etmək. xülasəni çox vaxt modelin özünə yazdırırlar, bu da ayrıca bir sorğudur.',
      en: 'there are two simple ways to shorten a long conversation: keep only the last messages, or replace the old part with a summary of a few sentences. people often let the model write that summary, which is one more request.',
    },
    {
      az: 'hər iki halda nəsə itir. ona görə itməməli olanı (qonağın adı, sifarişi) tarixçədə yox, ayrıca dəyişənlərdə və ya bazada saxla.',
      en: 'something is lost either way. so keep what must not be lost (the name of the guest, the order) not in the history but in variables of its own or in a database.',
    },
    {
      az: 'istədiyin yerdən kəsmək olmaz: `tool_use` ilə `tool_result` bir yerdə qalmalıdır, qalan hissəni də yeni bir `user` sualından başlatmaq ən rahatıdır. bəzi yeni Claude modelləri düşünmə bloklarından əvvəlki mesajların dəyişmədiyini də yoxlayır: orada bütün köhnə siyahını xülasə ilə əvəz edib yeni söhbət başlatmaq daha etibarlıdır.',
      en: 'you can’t cut just anywhere: a `tool_use` must stay together with its `tool_result`, and it is simplest to let the rest start at a new question from the `user`. some new Claude models also check that nothing before a thinking block has changed: there it is safer to replace the whole old list with a summary and start a new conversation.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dəftər dolub. dolmaya hansı səhifələr qalsın?', en: 'the notebook is full. which pages does dolma get to keep?' },
  choices: [
    {
      label: { az: 'yalnız son üç mesaj', en: 'only the last three messages' },
      mood: 'shocked',
      says: { az: 'kim?', en: 'who?' },
      example: chat(lastThree, 'i don\'t know you', longTalk),
      meaning: {
        az: '`TakeLast(3)` siyahının son üç elementini götürür. ucuzdur, nəyin qalacağı da əvvəlcədən bəllidir, amma ad birinci mesajda idi və kəsildi. model səhv etmədi: ona göstərilməyəni deyə bilməzdi.',
        en: '`TakeLast(3)` takes the last three items of a list. it is cheap and predictable, but the name was in the first message and got cut off. the model made no mistake: it can’t tell what it was not shown.',
      },
      Picture: LastThree,
    },
    {
      label: { az: 'xülasə + son üç mesaj', en: 'a summary + the last three' },
      mood: 'happy',
      says: { az: 'samo!', en: 'samo!' },
      example: chat(withSummary, 'you are samo', longTalk),
      meaning: {
        az: 'ad xülasədədir, ona görə qaldı. xülasədə yazılmayan hər şey isə itdi (məsələn, “hello!”). bu xülasəni biz yazmışıq. modelə yazdırsan, oxu: vacib bir şeyi buraxa və ya səhv yaza bilər.',
        en: 'the name is in the summary, so it stayed. everything that the summary leaves out is gone (the “hello!”, for example). we wrote this summary. if a model writes it, read it: it can drop something important or get it wrong.',
      },
      Picture: WithSummary,
    },
    {
      label: { az: 'cütlüyün ortasından', en: 'right through a pair' },
      mood: 'crying',
      says: { az: 'cırıldı.', en: 'torn.' },
      example: json('"messages": [\n  // cut off here:\n  // "assistant": tool_use, id toolu_1\n  {\n    "role": "user",\n    "content": [\n      { "type": "tool_result",\n        "tool_use_id": "toolu_1",\n        "content": "2" }\n    ]\n  }\n]'),
      meaning: {
        az: 'nəticə qalıb, xahişi isə kəsilib: `toolu_1` artıq heç nəyi göstərmir. belə sorğu keçərli deyil. mesajların sayına yox, bütöv suallara görə kəs: qonağın sualından onun son cavabına qədər.',
        en: 'the result is still there, but its wish is gone: `toolu_1` points to nothing. such a request is not valid. cut by whole questions and not by the number of messages: from the question of the guest to its final answer.',
      },
      Picture: TornPair,
    },
  ],
}

// ---- part 4 ----

const twoGuests = 'await AskAsync("samo", "i am samo");\nawait AskAsync("dolma", "who am i?");\n'
const ownList = `var histories =
    new Dictionary<string,
        List<ChatMessage>>();
${twoGuests}
async Task AskAsync(
    string guest, string text)
{
    if (!histories.ContainsKey(guest))
    {
        histories[guest] =
            new List<ChatMessage>();
    }
    var history = histories[guest];
    history.Add(new(ChatRole.User, text));
    var answer =
        await model.GetResponseAsync(history);
    history.AddMessages(answer);
    Console.WriteLine($"{guest}: {answer.Text}");
}`
const sharedList = `var history = new List<ChatMessage>();
${twoGuests}
async Task AskAsync(
    string guest, string text)
{
    history.Add(new(ChatRole.User, text));
    var answer =
        await model.GetResponseAsync(history);
    history.AddMessages(answer);
    Console.WriteLine($"{guest}: {answer.Text}");
}`
const newTalkShown = `await AskAsync("samo", "i am samo");
await AskAsync("samo", "who am i?");

// the button "new conversation"
histories.Remove("samo");

await AskAsync("samo", "who am i?");`
const ownListStart = ownList.slice(0, ownList.indexOf(twoGuests))
const ownListEnd = ownList.slice(ownList.indexOf(twoGuests) + twoGuests.length)

const perGuest: Part = {
  title: { az: 'hər qonağa öz dəftəri', en: 'a notebook for every guest' },
  paragraphs: [
    {
      az: 'proqramdan bir neçə adam istifadə edirsə, hər söhbətin öz siyahısı olmalıdır. `Dictionary` bunun üçün yaxşıdır: açar söhbətin id-si, dəyər onun mesajlarıdır.',
      en: 'if several people use the program, every conversation needs its own list. a `Dictionary` is good for that: the key is the id of the conversation, the value its messages.',
    },
    {
      az: 'siyahı ortaq olsa, bir qonağın dedikləri o birinin cavabında çıxa bilər. bu, xırda səhv deyil: şəxsi məlumat sızır.',
      en: 'with a shared list, the words of one guest can show up in the answer to another. that is no small bug: private data leaks.',
    },
    {
      az: 'söhbətin kimə aid olduğunu proqram bilir, məsələn, giriş edən istifadəçidən. bunu modeldən soruşma və qonağın “mən samoyam” sözünə görə başqasının dəftərini açma.',
      en: 'the program knows whose conversation it is, for example from the user who logged in. don’t ask the model, and don’t open somebody’s notebook because a guest says “i am samo”.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri dəftərləri qarışdırmağı sevir. dolma “mən kiməm?” soruşanda nə olur?', en: 'xəzri loves to mix up notebooks. what happens when dolma asks “who am i?”' },
  choices: [
    {
      label: { az: 'hərəyə bir siyahı', en: 'one list each' },
      mood: 'crying',
      says: { az: 'hər dəftərdə ad var. işim çətinləşdi.', en: 'every notebook has a name. my job got harder.' },
      example: chat(ownList, 'samo: hello!\ndolma: i don\'t know you'),
      meaning: {
        az: 'dolmanın siyahısında samonun sözü yoxdur, ona görə model onu görmür. qonaq ilk dəfə yazanda `ContainsKey` `false` verir və ona boş siyahı açılır.',
        en: 'the words of samo are not in dolma’s list, so the model doesn’t see them. when a guest writes for the first time, `ContainsKey` is `false`, and the guest gets an empty list.',
      },
      Picture: TwoNotebooks,
    },
    {
      label: { az: 'hamıya bir siyahı', en: 'one list for all' },
      mood: 'loving',
      says: { az: 'hamının sirri bir yerdə! cənnətdir!', en: 'all the secrets in one place! paradise!' },
      example: chat(sharedList, 'samo: hello!\ndolma: you are samo'),
      meaning: {
        az: 'model yanılmadı: siyahıda doğrudan da “i am samo” yazılıb. səhv bizim kodumuzdadır. ad yerinə telefon nömrəsi və ya ünvan olsaydı, onu yad adam görərdi.',
        en: 'the model was not wrong: the list really says “i am samo”. the bug is in our code. if it had been a phone number or an address instead of a name, a stranger would have seen it.',
      },
      Picture: OneForAll,
    },
    {
      label: { az: '“yeni söhbət” düyməsi', en: 'the button “new conversation”' },
      mood: 'happy',
      says: { az: 'dəftər yox, sübut yox!', en: 'no notebook, no proof!' },
      example: chat(newTalkShown, 'samo: hello!\nsamo: you are samo\nsamo: i don\'t know you', ownListStart, '\n' + ownListEnd),
      meaning: {
        az: '`Remove` siyahını atır, növbəti sual boş siyahı ilə başlayır. mövzu dəyişəndə bu faydalıdır: köhnə söhbət həm token aparır, həm də yeni cavaba qarışa bilər.',
        en: '`Remove` throws the list away, and the next question starts with an empty one. that is useful when the topic changes: the old conversation costs tokens and can get mixed into the new answers.',
      },
      Picture: FreshPage,
    },
  ],
}

// ---- part 5 ----

const jsonUsing = 'using System.Text.Json;\n'
const savedShown = `string paper = JsonSerializer.Serialize(
    history, AIJsonUtilities.DefaultOptions);
File.WriteAllText(file, paper);

// the program was closed and opened again
var loaded = JsonSerializer
    .Deserialize<List<ChatMessage>>(
        File.ReadAllText(file),
        AIJsonUtilities.DefaultOptions)!;
loaded.Add(new(ChatRole.User, "who am i?"));

var answer =
    await model.GetResponseAsync(loaded);
Console.WriteLine(answer.Text);`
const saved = csharp(
  chatPackage + jsonUsing + `
var model = new FakeModel();
string file = Path.GetTempFileName();
var history = new List<ChatMessage>
{
    new(ChatRole.User, "i am samo"),
    new(ChatRole.Assistant, "hello!"),
};

` + savedShown + '\nFile.Delete(file);' + fakeModel, 'you are samo', savedShown)

const noteStart = 'var notes = new Dictionary<string, string>();\nnotes["samo"] = "drinks tea, no sugar";\n'
const noteEnd = `
// a new conversation, a day later
var history = new List<ChatMessage>();
if (notes.ContainsKey("samo"))
{
    history.Add(new(ChatRole.System,
        "the guest " + notes["samo"]));
}
history.Add(new(ChatRole.User,
    "my usual, please"));

var answer =
    await model.GetResponseAsync(history);
Console.WriteLine(answer.Text);`

const lasting: Part = {
  title: { az: 'proqram bağlanandan sonra: yaddaş', en: 'after the program is closed: memory' },
  paragraphs: [
    {
      az: 'dəyişəndəki siyahı proqramla birlikdə yox olur. söhbət sabah davam etməlidirsə, onu fayla və ya bazaya yazırsan və sonra geri oxuyursan.',
      en: 'a list in a variable disappears with the program. if a conversation has to go on tomorrow, you write it to a file or a database and read it back later.',
    },
    {
      az: 'uzunmüddətli yaddaş (memory) isə söhbətin özü deyil, ondan çıxarılan qısa qeydlərdir: “samo şəkərsiz içir”. yeni söhbət başlayanda proqram lazım olan qeydi sorğuya qoyur. yəni modelin yaddaşı da sənin göndərdiyin mətndir.',
      en: 'long-term memory is not the conversation itself but short notes taken from it: “samo drinks without sugar”. when a new conversation begins, the program puts the notes that matter into the request. so the memory of a model is also just text that you send.',
    },
    {
      az: 'qeydlər köhnələ bilər, səhv ola bilər, kimsə qəsdən yalan yazdıra bilər. ona görə qeydi yoxla, tarixini yaz, istifadəçiyə göstər və o istəyəndə sil. parol və kart nömrəsi kimi şeyləri yaddaşa yazma.',
      en: 'notes can get old or be wrong, and somebody can plant a false one on purpose. so check a note, write down its date, show it to the user and delete it when they ask. never put things like passwords or card numbers into the memory.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'çayxana bağlanır. səhərə nə qalsın?', en: 'the tea house is closing. what stays for tomorrow?' },
  choices: [
    {
      label: { az: 'bütün söhbət, faylda', en: 'the whole conversation, in a file' },
      mood: 'happy',
      says: { az: 'dəftər siyirtmədədir. gecən xeyrə!', en: 'the notebook is in the drawer. good night!' },
      example: saved,
      meaning: {
        az: '`Serialize` siyahını JSON mətninə, `Deserialize` isə mətni yenidən siyahıya çevirir. `AIJsonUtilities.DefaultOptions` mesajların tiplərini tanıyan hazır ayardır. çox istifadəçi üçün fayl yox, baza götür. bu fayl şəxsi söhbətdir, onu Git-ə qoyma.',
        en: '`Serialize` turns the list into JSON text, and `Deserialize` turns the text back into a list. `AIJsonUtilities.DefaultOptions` is a ready setting that knows the types of the messages. for many users take a database instead of a file. this file is a private conversation, so keep it out of Git.',
      },
      Picture: SavedFile,
    },
    {
      label: { az: 'yalnız bir qeyd', en: 'only one note' },
      mood: 'loving',
      says: { az: 'samo gəldi? şəkərsiz. bilirəm!', en: 'samo is here? no sugar. i know!' },
      example: chat(noteStart + noteEnd, 'tea, no sugar'),
      meaning: {
        az: 'söhbət yenidir, köhnə mesajların heç biri yoxdur. bir qeyd isə bəs etdi: proqram onu `System` mesajı kimi əvvələ qoydu. bir cümlə bütün tarixçədən qat-qat az token-dir. qeyd qonağın sözündən yaranır, ona görə içindəki əmr də `System` kimi oxuna bilər: yalnız yoxladığın qısa faktı yaz.',
        en: 'the conversation is new, with none of the old messages. one note was enough: the program put it at the start as a `System` message. a single sentence is far fewer tokens than a whole history. the note comes from the words of a guest, so an order hidden in it could be read as `System` too: only store a short fact that you have checked.',
      },
      Picture: NoteCard,
    },
    {
      label: { az: '“məni unut”', en: '“forget me”' },
      mood: 'crying',
      says: { az: 'sildim. indi yenə soruşmalıyam.', en: 'deleted. now i have to ask again.' },
      example: chat(noteStart + 'notes.Remove("samo");  // samo asked us to\n' + noteEnd, 'what is your usual?'),
      meaning: {
        az: 'qeyd silinib, model də bilmir. əsl proqramda qeydi, saxlanmış söhbəti və başqa surətləri də silməlisən. API-ni verən şirkət də sorğuları bir müddət saxlaya bilər, onun qaydasına bax. modelə “bunu unut” yazmaq isə heç nəyi silmir: o cümlə yalnız tarixçəyə əlavə olunur.',
        en: 'the note is gone, so the model doesn’t know. in a real program you also have to delete the saved conversation and other copies. the company behind the API may keep requests for a while too, so check its rules. writing “forget this” to the model deletes nothing: that sentence is only added to the history.',
      },
      Picture: ForgottenCard,
    },
  ],
}

// ---- common mistakes and the game ----

const wrongRole = `history.Add(new(ChatRole.User, text));
var answer =
    await model.GetResponseAsync(history);
Console.WriteLine(answer.Text);
history.Add(new(ChatRole.User, answer.Text));`
const rightRole = wrongRole.replace('history.Add(new(ChatRole.User, answer.Text));', 'history.AddMessages(answer);')

const quiz: Question[] = [
  {
    kind: 'choice', id: 'stateless', idea: 'stateless',
    question: { az: 'API-yə ikinci sorğuda yalnız “bəs qiyməti?” göndərdin. model nəyin qiymətindən danışdığını bilirmi?', en: 'your second request to the API holds only “and the price?”. does the model know the price of what?' },
    options: [
      { az: 'yox, birinci sorğu onun üçün yoxdur', en: 'no, for the model there was no first request' },
      { az: 'hə, eyni API key-dən gəldiyi üçün', en: 'yes, because it comes from the same API key' },
      { az: 'hə, əgər bir neçə saniyə keçibsə', en: 'yes, if only a few seconds have passed' },
      { az: 'yalnız sual ingiliscə yazılıbsa', en: 'only if the question is written in English' },
    ],
    explanation: { az: 'API stateless-dir: key hesabı tanıdır, söhbəti yox. əvvəlki mesajları özün göndərirsən.', en: 'the API is stateless: the key identifies the account and not the conversation. you send the earlier messages yourself.' },
  },
  {
    kind: 'output', id: 'count-messages', idea: 'history',
    example: plain('var history = new List<string>();\nfor (int turn = 1; turn <= 3; turn++)\n{\n    history.Add("user: question");\n    Console.WriteLine(history.Count);\n    history.Add("assistant: answer");\n}', '1\n3\n5'),
    explanation: { az: 'sual göndəriləndə siyahıda əvvəlki sual və cavabların hamısı, bir də yeni sual olur: 1, 3, 5.', en: 'when a question is sent, the list holds all earlier questions and answers plus the new question: 1, 3, 5.' },
  },
  {
    kind: 'output', id: 'tokens-sum', idea: 'growth',
    example: plain('int total = 0;\nint history = 0;\nfor (int turn = 1; turn <= 3; turn++)\n{\n    history += 50;\n    total += history;\n}\nConsole.WriteLine(total);', '300'),
    explanation: { az: '50 + 100 + 150 = 300. tarixçə hər dəfə yenidən gedir, ona görə cəm 150 deyil.', en: '50 + 100 + 150 = 300. the history travels again every time, so the total is not 150.' },
  },
  {
    kind: 'output', id: 'take-last', idea: 'fit',
    example: plain('var history = new List<string>\n{\n    "i am allergic to nuts",\n    "ok",\n    "one cake, please"\n};\nvar sent = history.TakeLast(1).ToList();\nConsole.WriteLine(sent.Count);\nConsole.WriteLine(sent[0]);', '1\none cake, please'),
    explanation: { az: 'allergiya haqqında cümlə kəsildi. belə şeyi tarixçəyə etibar etmə, ayrıca saxla.', en: 'the sentence about the allergy was cut off. don’t trust the history with something like that, keep it separately.' },
  },
  {
    kind: 'choice', id: 'where-to-cut', idea: 'fit',
    question: { az: 'tool işlədən söhbəti qısaldırsan. harada kəsmək düzgündür?', en: 'you shorten a conversation that uses tools. where is it right to cut?' },
    options: [
      { az: 'yeni bir `user` sualından əvvəl', en: 'right before a new question from the `user`' },
      { az: '`tool_use` ilə `tool_result` arasında', en: 'between a `tool_use` and its `tool_result`' },
      { az: 'həmişə dəqiq onuncu mesajdan sonra', en: 'always exactly after the tenth message' },
      { az: 'bütün `user` mesajlarını atıb cavabları saxla', en: 'drop all `user` messages and keep the answers' },
    ],
    explanation: { az: 'onda qalan hissə `user` ilə başlayır və heç bir cütlük bölünmür.', en: 'then the rest starts with a `user`, and no pair is torn apart.' },
  },
  {
    kind: 'choice', id: 'strange-name', idea: 'guests',
    question: { az: 'saytdakı köməkçi sənə başqa müştərinin ünvanını dedi. ən çox ehtimal olunan səbəb hansıdır?', en: 'the helper on a website tells you the address of another customer. what is the most likely reason?' },
    options: [
      { az: 'proqram iki söhbətə bir siyahı işlədir', en: 'the program uses one list for two conversations' },
      { az: 'model ünvanı öyrədilərkən əzbərləyib', en: 'the model learned the address in its training' },
      { az: 'context window çox böyük seçilib', en: 'the context window is too large' },
      { az: 'API key user secrets-də saxlanıb', en: 'the API key was kept in user secrets' },
    ],
    explanation: { az: 'model yalnız ona göndəriləni görür. başqasının mesajı sorğuya düşübsə, onu ora proqram qoyub.', en: 'the model only sees what it is sent. if somebody else’s message is in the request, the program put it there.' },
  },
  {
    kind: 'choice', id: 'memory-or-history', idea: 'memory',
    question: { az: 'qonaq bir ay sonra qayıdır. köməkçinin onun çayını şəkərsiz verməsi üçün ən münasib yol hansıdır?', en: 'a guest comes back after a month. what is the most sensible way for the helper to know “no sugar”?' },
    options: [
      { az: 'bir qeyd saxla və yeni söhbətə qoy', en: 'keep a note and add it to the new talk' },
      { az: 'bir ayın bütün mesajlarını hər dəfə göndər', en: 'send all messages of the month every time' },
      { az: 'modelə “bunu həmişə xatırla” yaz', en: 'write “always remember this” to the model' },
      { az: 'proqramı bir ay heç bağlama', en: 'don’t close the program for a month' },
    ],
    explanation: { az: '“həmişə xatırla” cümləsi yalnız həmin söhbətin siyahısındadır. qeyd isə bazada qalır.', en: '“always remember” only stands in the list of that one conversation. a note stays in the database.' },
  },
  {
    kind: 'choice', id: 'really-forget', idea: 'memory',
    question: { az: 'qonaq “məlumatlarımı sil” deyir. nə etməlisən?', en: 'a guest says “delete my data”. what do you have to do?' },
    options: [
      { az: 'qeydi və saxlanmış söhbəti silmək', en: 'delete the note and the saved conversation' },
      { az: 'modelə “onu unut” deyə mesaj göndərmək', en: 'send the model the message “forget this guest”' },
      { az: 'növbəti sorğuda `TakeLast(3)` işlətmək', en: 'use `TakeLast(3)` in the next request' },
      { az: 'başqa modelə keçmək, köhnəsi unudulsun', en: 'change to another model so that the old one forgets' },
    ],
    explanation: { az: 'məlumat modeldə yox, sənin faylında və ya bazandadır. (API-ni verən şirkətin saxlama qaydasına da bax.)', en: 'the data is not in the model but in your file or database. (also check how long the company behind the API keeps it.)' },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-stateless', idea: 'stateless',
    question: { az: '“API stateless-dir” nə deməkdir?', en: 'what does “the API is stateless” mean?' },
    options: [
      { az: 'sorğular arasında söhbəti xatırlamır', en: 'it remembers nothing between requests' },
      { az: 'internet olmadan da işləyə bilir', en: 'it can also work without the internet' },
      { az: 'hər suala həmişə eyni cavabı verir', en: 'it always gives the same answer to a question' },
    ],
    explanation: { az: 'yaddaş təəssüratını proqram yaradır: siyahını hər dəfə yenidən göndərir.', en: 'the program creates the feeling of a memory: it sends the list again every time.' },
  },
  {
    kind: 'choice', id: 'k-longer-costs', idea: 'growth',
    question: { az: 'uzun söhbətdə qısa sual niyə baha başa gəlir?', en: 'why is a short question expensive in a long conversation?' },
    options: [
      { az: 'onunla birlikdə bütün tarixçə yenidən gedir', en: 'the whole history travels with it again' },
      { az: 'qısa suala model həmişə uzun cavab yazır', en: 'the model always gives a short question a long answer' },
      { az: 'hər yeni sual üçün ayrıca key alınır', en: 'every new question needs a new key' },
    ],
    explanation: { az: 'köhnə mesajlar da hər dəfə input token kimi sayılır.', en: 'the old messages count as input tokens every time.' },
  },
  {
    kind: 'choice', id: 'k-summary', idea: 'fit',
    question: { az: 'son mesajları saxlamaqla xülasə arasında fərq nədir?', en: 'what is the difference between keeping the last messages and a summary?' },
    options: [
      { az: 'biri köhnəni tam atır, o biri qısa formada saxlayır', en: 'one drops the old part, the other keeps it in short' },
      { az: 'biri modeli dəyişir, o biri yalnız promptu', en: 'one changes the model, the other only the prompt' },
      { az: 'xülasədə heç nə itmir, son mesajlarda isə itir', en: 'a summary loses nothing, the last messages do' },
    ],
    explanation: { az: 'xülasədə də nəsə itir. itməməli olanı ayrıca saxla.', en: 'a summary loses something too. keep what must not be lost separately.' },
  },
  {
    kind: 'choice', id: 'k-memory', idea: 'memory',
    question: { az: 'uzunmüddətli yaddaş texniki olaraq nədir?', en: 'what is long-term memory, technically?' },
    options: [
      { az: 'saxlanan qeydlər, lazım olanda sorğuya qoyulur', en: 'saved notes that are put into a request when needed' },
      { az: 'modelin söhbətdən sonra yenidən öyrədilməsi', en: 'training the model again after the conversation' },
      { az: 'context window-un həmişəlik böyüdülməsi', en: 'making the context window larger for good' },
    ],
    explanation: { az: 'model dəyişmir. qeydi seçən, saxlayan və silən sənin proqramındır.', en: 'the model does not change. your program chooses, keeps and deletes the notes.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'model hər sualda yuxudan yeni oyanır. söhbəti sənin proqramın saxlayır və hər dəfə yenidən göstərir.',
    en: 'with every question the model wakes up anew. your program keeps the conversation and shows it again each time.',
  },
  opening: {
    cast: { left: 'lale', behind: 'dolma', right: 'xezri' },
    Props: NotebookProps,
    shots: [
      { seconds: 2.2, speaker: 'lale', text: { az: 'dolma, mən laləyəm. bir çay, zəhmət olmasa!', en: 'dolma, i’m lalə. one tea, please!' }, moods: { lale: 'happy', dolma: 'happy' } },
      { seconds: 1.4, moods: { dolma: 'asleep', xezri: 'smug' } },
      { seconds: 1.8, speaker: 'lale', text: { az: 'dolma! çayım hanı?', en: 'dolma! where is my tea?' }, moods: { lale: 'shocked', dolma: 'sleepy' } },
      { seconds: 1.6, speaker: 'dolma', text: { az: 'kimsən?', en: 'who?' }, moods: { lale: 'furious' } },
      { seconds: 2.2, speaker: 'lale', text: { az: 'yaxşı ki, hamısını dəftərə yazıram…', en: 'good thing i write it all in a notebook…' }, moods: { lale: 'smug', xezri: 'loving' } },
      { seconds: 2, speaker: 'xezri', text: { az: 'hansı dəftərə?', en: 'what notebook?' }, moods: { xezri: 'happy', lale: 'crying' } },
    ],
  },
  parts: [nothing, growing, fitting, perGuest, lasting],
  mistakes: [
    {
      title: { az: 'hər dəfə yalnız son sualı göndərmək', en: 'sending only the last question' },
      wrong: { language: 'csharp', code: 'var answer =\n    await model.GetResponseAsync(text);' },
      right: { language: 'csharp', code: 'history.Add(new(ChatRole.User, text));\nvar answer =\n    await model.GetResponseAsync(history);\nhistory.AddMessages(answer);' },
      why: {
        az: 'xəta çıxmır, model yalnız “unudur”. günah modeldə deyil: əvvəlki mesajlar sorğuda yoxdur.',
        en: 'there is no error, the model just “forgets”. it is not the model’s fault: the earlier messages are not in the request.',
      },
    },
    {
      title: { az: 'bir siyahını bütün qonaqlara işlətmək', en: 'using one list for all guests' },
      wrong: { language: 'csharp', code: 'var history = new List<ChatMessage>();\n// every guest writes in here' },
      right: { language: 'csharp', code: 'var histories =\n    new Dictionary<string, List<ChatMessage>>();\n// histories[guest] belongs to one guest' },
      why: {
        az: 'tək özün yoxlayanda hər şey işləyir. ikinci qonaq gələn kimi birincinin məlumatı ona görünə bilər.',
        en: 'everything works while you test it alone. as soon as a second guest comes, they may see the data of the first.',
      },
    },
    {
      title: { az: 'vacib məlumatı yalnız tarixçədə saxlamaq', en: 'keeping important facts only in the history' },
      wrong: { language: 'text', code: 'message 1:  i am allergic to nuts\n...\nmessage 41: one cake, please\n\nsent: only the last 11 messages' },
      right: { language: 'text', code: 'in the database:\n  guest 7, allergy: nuts\n\nsent: the note + the last 11 messages' },
      why: {
        az: 'tarixçə qısaldılanda birinci mesaj ilk kəsilən olur. belə məlumatı ayrıca saxla, hər sorğuya özün qoy, tortun tərkibini isə modeldən yox, kodla və ya insanla yoxla.',
        en: 'when the history is shortened, the first message is the first to go. store such a fact separately and put it into every request yourself, and let code or a person check what is in the cake, not the model.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'API stateless-dir: model yalnız bu sorğuda olanı görür.', en: 'the API is stateless: the model only sees what is in this request.' },
      { az: 'proqram history saxlayır: `user` sualı və `assistant` cavabı, ikisi də siyahıda.', en: 'the program keeps the history: the `user` question and the `assistant` answer, both in the list.' },
      { az: 'tarixçə hər dəfə yenidən gedir və hesablanır, server saxlayanda da.', en: 'the history travels and is billed again every time, even when a server keeps it.' },
      { az: 'qısaltmaq: son mesajlar və ya xülasə. nəsə həmişə itir, `tool_use` ilə `tool_result` bir yerdə qalır.', en: 'to shorten it: the last messages or a summary. something is always lost, and a `tool_use` stays with its `tool_result`.' },
      { az: 'hər söhbətə ayrı siyahı, kimin olduğunu isə proqram bilir.', en: 'one list per conversation, and the program knows whose it is.' },
      { az: 'yaddaş saxlanan qısa qeydlərdir: yoxla, göstər, istəyəndə sil.', en: 'memory is short notes that you save: check them, show them, delete them on request.' },
    ],
  },
  game: {
    kind: 'bug',
    task: { az: 'model öz cavablarını qonağın sözü sanır. səhv hansı sətirdədir?', en: 'the model takes its own answers for the words of the guest. which line is wrong?' },
    example: { language: 'csharp', code: wrongRole },
    bugLine: 5,
    explanation: {
      az: 'cavab siyahıya `User` rolu ilə yazılır, model də növbəti dəfə onu qonağın dediyi kimi oxuyur. `AddMessages` onu `Assistant` rolu ilə əlavə edir.',
      en: 'the answer goes into the list with the role `User`, so next time the model reads it as something the guest said. `AddMessages` adds it with the role `Assistant`.',
    },
    fixed: { language: 'csharp', code: rightRole },
  },
  quiz,
  kamran,
  links: [
    { title: 'Claude API: working with messages', url: 'https://platform.claude.com/docs/en/build-with-claude/working-with-messages' },
    { title: 'Claude API: context windows', url: 'https://platform.claude.com/docs/en/build-with-claude/context-windows' },
    { title: 'Claude API: compaction', url: 'https://platform.claude.com/docs/en/build-with-claude/compaction' },
    { title: 'OpenAI: conversation state', url: 'https://developers.openai.com/api/docs/guides/conversation-state' },
    { title: 'Microsoft Learn: IChatClient', url: 'https://learn.microsoft.com/en-us/dotnet/ai/ichatclient' },
  ],
}
