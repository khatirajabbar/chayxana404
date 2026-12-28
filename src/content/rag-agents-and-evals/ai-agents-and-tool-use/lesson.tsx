import type { Lesson, Part, Question } from '../../types'
import { chatPackage, csharp } from '../../ai-apps-with-dotnet/fakeModel'
import {
  AgentWay, BlindError, CakesProps, FinishedInTime, FixedFree, FixedFull, HelpfulError, JustBelieve, LimitReached, LookYourself, OneCake,
  SaidNo, SaidYes, SameStep, StepLog, StillWaiting, TwoCakes,
} from './pictures'

// It looks up the last thing it sees in our list. If the answer is the name of a tool, it asks for that tool.
const fakeModel = `

// No real model: it looks up the last thing it sees in our list.
class FakeModel(Dictionary<string, string> decisions)
    : IChatClient
{
    int calls = 0;

    public Task<ChatResponse> GetResponseAsync(
        IEnumerable<ChatMessage> messages,
        ChatOptions? options = null,
        CancellationToken token = default)
    {
        string seen = "";
        foreach (var content in messages.Last().Contents)
        {
            if (content is TextContent text) { seen = text.Text; }
            if (content is FunctionResultContent result)
            {
                seen = $"{result.Result}";
            }
        }
        // After the last round the library takes the tools away.
        if (options?.Tools is null or { Count: 0 }) { seen = "no tools"; }
        // "get_price pizza" is the tool get_price with the word pizza.
        string[] wish = decisions[seen].Split(' ', 2);
        bool isTool = options?.Tools?
            .Any(tool => tool.Name == wish[0]) ?? false;
        calls++;
        AIContent answer = isTool
            ? new FunctionCallContent($"call_{calls}", wish[0],
                new Dictionary<string, object?> { ["name"] = wish.Last() })
            : new TextContent(decisions[seen]);
        return Task.FromResult(new ChatResponse(
            new ChatMessage(ChatRole.Assistant, [answer])));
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
}`
const chat = (shown: string, prints: string, before = '', after = '') =>
  csharp(`${chatPackage}\n${before}${shown}${after}${fakeModel}`, prints, shown)

// ---- part 1 ----

const tableMethods = (free: number) => `

static int FreeTables()
{
    Console.WriteLine("FreeTables()");
    return ${free};
}

static string WaitingList()
{
    Console.WriteLine("WaitingList()");
    return "number 4";
}`
const fixedShown = `int free = FreeTables();
if (free > 0)
{
    Console.WriteLine("the table is yours");
}
else
{
    Console.WriteLine("sorry, we are full");
}`
const fixed = (free: number, prints: string) => csharp(fixedShown + tableMethods(free).split('\n\nstatic string')[0], prints, fixedShown)
const agentShown = `// it sees -> it wants (we wrote this list)
var decisions =
    new Dictionary<string, string>
{
    ["a table, please"] = "free_tables",
    ["0"] = "waiting_list",
    ["number 4"] = "you are number 4",
};
var agent = BuildAgent(decisions);
var answer = await agent.GetResponseAsync(
    "a table, please", options);
Console.WriteLine(answer.Text);`

const whoChooses: Part = {
  title: { az: 'növbəti addımı kim seçir?', en: 'who chooses the next step?' },
  paragraphs: [
    {
      az: 'tool nədir, model onu necə istəyir, dövr necə işləyir: bunlar “structured output və tool / function calling” dərsindədir. burada başqa sual var: addımların sırasını kim yazır?',
      en: 'what a tool is, how a model asks for one and how the loop works is in “structured output and tool / function calling”. here is another question: who writes the order of the steps?',
    },
    {
      az: 'workflow-da sıranı sən kodda yazırsan. içində model çağırışı da ola bilər, amma yol dəyişmir. agentdə isə hər nəticədən sonra növbəti addımı model seçir. ona görə agent əvvəlcədən yazmadığın vəziyyətdən də çıxa bilər.',
      en: 'in a workflow you write the order in code. it may contain calls to a model, but the way stays the same. in an agent the model chooses the next step after every result. that is why an agent can get out of a situation you never wrote down.',
    },
    {
      az: 'bunun qiyməti var: agent adətən daha çox sorğu göndərir, hər dəfə başqa yolla gedə bilər və bir səhvi növbəti addımlara da keçir. addımları əvvəlcədən yaza bilirsənsə, workflow yaz: onu yoxlamaq da rahatdır.',
      en: 'this has a price: an agent usually sends more requests, may take another way every time, and carries one mistake into the next steps. if you can write the steps down in advance, write a workflow: it is also easier to test.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'qonaq masa istəyir. nərgiz necə işləsin?', en: 'a guest wants a table. how should nərgiz work?' },
  choices: [
    {
      label: { az: 'workflow, 2 boş masa', en: 'a workflow, 2 free tables' },
      mood: 'calm',
      says: { az: 'var. otur.', en: 'free. sit.' },
      example: fixed(2, 'FreeTables()\nthe table is yours'),
      meaning: {
        az: 'yol əvvəlcədən yazılıb: say, sonra `if`. burada model lazım deyil. tez, ucuz və hər dəfə eynidir.',
        en: 'the way is written in advance: count, then `if`. no model is needed here. it is quick, cheap and the same every time.',
      },
      Picture: FixedFree,
    },
    {
      label: { az: 'workflow, boş masa yoxdur', en: 'a workflow, no free table' },
      mood: 'sleepy',
      says: { az: 'yoxdur. bitdi.', en: 'full. done.' },
      example: fixed(0, 'FreeTables()\nsorry, we are full'),
      meaning: {
        az: 'çayxanada gözləmə siyahısı da var, amma bu kodda onu heç kim yazmayıb. çıxışı bilirsənsə, bir sətir əlavə et: bunun üçün agent lazım deyil.',
        en: 'the tea house has a waiting list too, but nobody wrote it into this code. if you know the way out, add a line: you don’t need an agent for that.',
      },
      Picture: FixedFull,
    },
    {
      label: { az: 'agent, boş masa yoxdur', en: 'an agent, no free table' },
      mood: 'smug',
      says: { az: 'dolu. onda siyahı.', en: 'full. then the list.' },
      example: chat(agentShown, 'FreeTables()\nWaitingList()\nyou are number 4', `var options = new ChatOptions
{
    Tools =
    [
        AIFunctionFactory.Create(FreeTables, "free_tables"),
        AIFunctionFactory.Create(WaitingList, "waiting_list"),
    ],
};

`, `

// The ready-made loop of Microsoft.Extensions.AI.
static IChatClient BuildAgent(Dictionary<string, string> decisions)
    => new FakeModel(decisions)
        .AsBuilder().UseFunctionInvocation().Build();` + tableMethods(0)),
      meaning: {
        az: 'heç bir `if` yoxdur: `0`-ı görəndən sonra gözləmə siyahısını model istədi. qərarları burada biz yazmışıq, dövr və method-lar isə əsldir. əsl model başqa yol da seçə bilərdi.',
        en: 'there is no `if` here: after seeing `0`, the model asked for the waiting list. we wrote its decisions, but the loop and the methods are real. a real model could also have chosen another way.',
      },
      Picture: AgentWay,
    },
  ],
}

// ---- part 2 ----

const washBefore = (dirty: number) => `// We wrote what the model decides.
var decisions = new Dictionary<string, string>
{
    ["wash the glasses"] = "wash_one",
    ["4 left"] = "wash_one", ["3 left"] = "wash_one",
    ["2 left"] = "wash_one", ["1 left"] = "wash_one",
    ["0 left"] = "all clean!",
    ["no tools"] = "i washed what i could",
};
int dirty = ${dirty};
string WashOne()
{
    dirty--;
    Console.WriteLine($"{dirty} left");
    return $"{dirty} left";
}
var options = new ChatOptions
{
    Tools = [AIFunctionFactory.Create(WashOne, "wash_one")],
};

`
const washShown = `var agent = new FakeModel(decisions)
    .AsBuilder()
    .UseFunctionInvocation(configure: x =>
        x.MaximumIterationsPerRequest = 3)
    .Build();
var answer = await agent.GetResponseAsync(
    "wash the glasses", options);

Console.WriteLine($"model: {answer.Text}");
Console.WriteLine($"really left: {dirty}");`

const whenToStop: Part = {
  title: { az: 'nə vaxt dayanır?', en: 'when does it stop?' },
  paragraphs: [
    {
      az: 'agent model tool istəməyəndə, yəni adi cavab yazanda dayanır. buna arxayın olmaq olmaz: model fırlana bilər. ona görə həddi kod qoyur: addımların sayı, vaxt, token və ya pul.',
      en: 'an agent stops when the model asks for no tool, so when it writes an ordinary answer. you can’t rely on that: a model can go round in circles. so the code sets the limit: the number of steps, the time, the tokens or the money.',
    },
    {
      az: '`Microsoft.Extensions.AI`-də bu hədd `MaximumIterationsPerRequest`-dir: tool-larla ən çox neçə dəfə get-gəl olsun. standart dəyəri 40-dır (29 dekabr 2026). balaca iş üçün bu çoxdur, öz ədədini yaz.',
      en: 'in `Microsoft.Extensions.AI` this limit is `MaximumIterationsPerRequest`: how many rounds with tools one task may take. its default is 40 (29 December 2026). that is a lot for a small job, so write a number of your own.',
    },
    {
      az: 'həddə çatmaq uğur deyil, amma xəta da gəlmir: kitabxana sonuncu sorğunu tool-suz göndərir və model adi cümlə yazır. ona görə iş həqiqətən bitibmi, kodda özün yoxla və yarımçıq işi istifadəçidən gizlətmə. eyni tool eyni parametrlərlə dalbadal təkrarlanırsa, həddi gözləmədən dayandırmaq olar.',
      en: 'reaching the limit is no success, but there is no error either: the library sends one last request without tools, and the model writes an ordinary sentence. so check in code whether the job is really finished, and don’t hide unfinished work from the user. if the same tool with the same parameters comes again and again, you can stop even before the limit.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'hədd tool-larla 3 dövrədir. noxudun qarşısında nə var?', en: 'the limit is 3 rounds with tools. what is noxud facing?' },
  choices: [
    {
      label: { az: '2 çirkli stəkan', en: '2 dirty glasses' },
      mood: 'happy',
      says: { az: 'yudum! yudum! hazırdır!', en: 'washed! washed! done!' },
      example: chat(washShown, '1 left\n0 left\nmodel: all clean!\nreally left: 0', washBefore(2)),
      meaning: {
        az: 'üç sorğu getdi: ikisinə tool istəyi, üçüncüyə adi cavab gəldi. agent həddən əvvəl özü bitirdi, `dirty` də 0-dır. (modelin sözlərini biz yazmışıq.)',
        en: 'three requests went out: two brought a wish for a tool, the third an ordinary answer. the agent finished by itself before the limit, and `dirty` is 0. (we wrote the words of the model.)',
      },
      Picture: FinishedInTime,
    },
    {
      label: { az: '5 çirkli stəkan', en: '5 dirty glasses' },
      mood: 'crying',
      says: { az: 'hələ qalıb! məni dayandırdılar!', en: 'there are more! they made me stop!' },
      example: chat(washShown, '4 left\n3 left\n2 left\nmodel: i washed what i could\nreally left: 2', washBefore(5)),
      meaning: {
        az: 'kod eynidir, iş isə çoxdur. üç dövrədən sonra kitabxana tool-ları götürdü və model yalnız cümlə yaza bildi. xəta yoxdur, `answer.Text` adi cavaba oxşayır. iki stəkanın qaldığını yalnız `dirty` göstərir. (cümləni biz yazmışıq.)',
        en: 'the code is the same, the job is larger. after three rounds the library took the tools away, and the model could only write a sentence. there is no error, `answer.Text` looks like an ordinary answer. only `dirty` shows that two glasses are left. (we wrote the sentence.)',
      },
      Picture: LimitReached,
    },
    {
      label: { az: 'eyni addım üç dəfə', en: 'the same step three times' },
      mood: 'smug',
      says: { az: 'bəlkə indi boşalıb? bəs indi?', en: 'maybe it’s free now? and now?' },
      example: csharp(`string[] steps =
[
    "free_tables()", "free_tables()",
    "free_tables()",
];

var last = steps.TakeLast(3);
if (steps.Length >= 3
    && last.Distinct().Count() == 1)
{
    Console.WriteLine("stop, ask a person");
}`, 'stop, ask a person'),
      meaning: {
        az: '`TakeLast(3)` son üç addımı götürür, `Distinct()` təkrarları atır. bir fərqli addım qalırsa, agent yerində fırlanır. (bəzən eyni sualı təkrar vermək düzgündür, məsələn nəsə gözləyəndə.)',
        en: '`TakeLast(3)` takes the last three steps, `Distinct()` drops the repeats. if one different step is left, the agent is going round in circles. (sometimes asking again is right, for example while waiting for something.)',
      },
      Picture: SameStep,
    },
  ],
}

// ---- part 3 ----

const priceBefore = (second: string) => `var model = new FakeModel(new()
{
    ["how much is pizza?"] = "get_price pizza",
    ${second},
});
var agent = model.AsBuilder().UseFunctionInvocation().Build();
var answer = await agent.GetResponseAsync(
    "how much is pizza?", new ChatOptions
    {
        Tools = [AIFunctionFactory.Create(GetPrice, "get_price")],
    });
foreach (var message in answer.Messages)
{
    foreach (var content in message.Contents)
    {
        if (content is FunctionResultContent result)
        {
            Console.WriteLine($"the model sees: {result.Result}");
        }
    }
}
Console.WriteLine(answer.Text);

`
const throws = `static int GetPrice(string name)
{
    if (name == "pizza")
    {
        throw new ArgumentException(
            "not on the menu");
    }
    return 2;
}`
const tells = `static string GetPrice(string name)
{
    if (name == "pizza")
    {
        return "no pizza. we have tea, cake";
    }
    return "2 manat";
}`

const toolFails: Part = {
  title: { az: 'tool xəta verəndə', en: 'when a tool fails' },
  paragraphs: [
    {
      az: 'tool-un xətası da agent üçün məlumatdır. yaxşı xəta mətni nəyin alınmadığını və indi nə etmək olacağını deyir. exception-un bütün mətnini modelə göndərmə: içində fayl yolu, server adı və ya sirr ola bilər.',
      en: 'the error of a tool is information for the agent too. a good error text says what went wrong and what is possible now. don’t send the whole text of an exception to the model: it can hold a file path, the name of a server or a secret.',
    },
    {
      az: 'oxuyan tool-u təkrar çağırmaq adətən təhlükəsizdir. sifariş edən, ödəyən, göndərən tool-u isə yox: cavabın gəlməməsi işin görülmədiyini sübut etmir. bəlkə sifariş çatıb, yalnız cavab yolda itib.',
      en: 'calling a tool that reads once more is usually safe. a tool that orders, pays or sends is different: a missing answer does not prove that nothing happened. maybe the order arrived and only the answer got lost.',
    },
    {
      az: 'çarəsi: hər işə bir nömrə ver (idempotency key) və təkrar edəndə həmin nömrəni göndər. qəbul edən tərəf gördüyü nömrələri saxlayır və tanış nömrə gələndə işi ikinci dəfə görmür. C#-da bunun üçün `HashSet` rahatdır: hər dəyəri bir dəfə saxlayır, `Add` isə dəyər yenidirsə `true`, artıq varsa `false` qaytarır.',
      en: 'the cure: give every job a number (an idempotency key) and send the same number when you try again. the receiver keeps the numbers it has seen, and when a known one arrives, it does not do the job a second time. in C# a `HashSet` is handy for this: it keeps every value once, and `Add` returns `true` if the value is new and `false` if it is there already.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri cavabları aparır. agent nə görür?', en: 'xəzri carries answers away. what does the agent see?' },
  choices: [
    {
      label: { az: 'method exception atır', en: 'the method throws' },
      mood: 'smug',
      says: { az: 'nəsə oldu. nə olduğunu demirəm.', en: 'something happened. i’m not telling what.' },
      example: chat(throws, 'the model sees: Error: Function failed.\nsorry, something went wrong', priceBefore('["Error: Function failed."] = "sorry, something went wrong"')),
      meaning: {
        az: 'proqram dağılmadı, amma kitabxana exception-un mətnini gizlətdi və modelə yalnız “xəta oldu” dedi. təhlükəsizdir, faydası isə azdır. həmişə belə deyil: standart ayarda dalbadal dördüncü xətada kitabxana exception-u sənə atır, onu `catch` ilə tut. (modelin cavabını biz yazmışıq.)',
        en: 'the program did not crash, but the library hid the text of the exception and only told the model that it failed. that is safe, but not much help. it doesn’t go on forever: by default, at the fourth error in a row the library throws the exception at you, so `catch` it. (we wrote the answer of the model.)',
      },
      Picture: BlindError,
    },
    {
      label: { az: 'method izah edir', en: 'the method explains' },
      mood: 'happy',
      says: { az: 'pizza yoxdur, tort var. aparım?', en: 'no pizza, but there is cake. shall i carry it?' },
      example: chat(tells, 'the model sees: no pizza. we have tea, cake\nno pizza today. how about cake?', priceBefore('["no pizza. we have tea, cake"] = "no pizza today. how about cake?"')),
      meaning: {
        az: 'bu mətni modelin oxuyacağını bilib yazmışıq: nə yoxdur və əvəzində nə var. qonaq cavabda seçim görür. (modelin cavabını yenə biz yazmışıq.)',
        en: 'we wrote this text knowing that the model will read it: what is missing, and what there is instead. the guest gets a choice. (again we wrote the answer of the model.)',
      },
      Picture: HelpfulError,
    },
    {
      label: { az: 'sifarişin cavabı itir', en: 'the answer to an order gets lost' },
      mood: 'loving',
      says: { az: 'cavab məndədir. sən yenə göndər.', en: 'i have the answer. just send it again.' },
      example: csharp(`int cakes = 0;

for (int time = 1; time <= 2; time++)
{
    cakes++; // the order arrives
    Console.WriteLine("no answer");
}

Console.WriteLine($"cakes: {cakes}");`, 'no answer\nno answer\ncakes: 2'),
      meaning: {
        az: 'agent “cavab yoxdur”u “sifariş yoxdur” kimi başa düşdü və təkrar etdi. mətbəxə isə iki sifariş çatdı. (burada mətbəx də, itən cavab da bizim oyunumuzdur.)',
        en: 'the agent took “no answer” for “no order” and tried again. but two orders reached the kitchen. (the kitchen and the lost answer are played by us here.)',
      },
      Picture: TwoCakes,
    },
    {
      label: { az: 'sifarişin nömrəsi var', en: 'the order has a number' },
      mood: 'furious',
      says: { az: 'nömrə qoyublar! zarafatım alınmadı!', en: 'they wrote a number on it! there goes my joke!' },
      example: csharp(`var known = new HashSet<string>();
int cakes = 0;

for (int time = 1; time <= 2; time++)
{
    if (known.Add("order-17"))
    {
        cakes++;
    }
}

Console.WriteLine($"cakes: {cakes}");`, 'cakes: 1'),
      meaning: {
        az: 'birinci dəfə `Add` `true` qaytardı, ikinci dəfə `false`. təkrar sorğu tanındı və ikinci tort hazırlanmadı.',
        en: 'the first time `Add` returned `true`, the second time `false`. the repeated request was recognised, and nobody made a second cake.',
      },
      Picture: OneCake,
    },
  ],
}

// ---- part 4 ----

const askFirst = `var order = new ApprovalRequiredAIFunction(
    AIFunctionFactory.Create(
        OrderCake, "order_cake"));
var options =
    new ChatOptions { Tools = [order] };

var answer = await agent.GetResponseAsync(
    history, options);
history.AddMessages(answer);`
const orderBefore = (last: string) => `// We wrote what the model decides.
var agent = new FakeModel(new()
{
    ["we need a cake"] = "order_cake chocolate",
    ${last},
}).AsBuilder().UseFunctionInvocation().Build();
var history = new List<ChatMessage>
{
    new(ChatRole.User, "we need a cake"),
};

`
const orderMethod = `

static string OrderCake(string name)
{
    Console.WriteLine($"OrderCake({name})");
    return "ordered";
}`
const decide = (yes: boolean) => `var ask = answer.Messages.Last().Contents
    .OfType<ToolApprovalRequestContent>()
    .First();
var call = (FunctionCallContent)ask.ToolCall;
Console.WriteLine(
    $"{call.Name}({call.Arguments!["name"]})?");

// the person says ${yes ? 'yes' : 'no'}:
var reply = ask.CreateResponse(approved: ${yes});
history.Add(new(ChatRole.User, [reply]));
answer = await agent.GetResponseAsync(
    history, options);
Console.WriteLine(answer.Text);`

const approval: Part = {
  title: { az: 'nəyə insan “hə” deməlidir?', en: 'what needs a yes from a person?' },
  paragraphs: [
    {
      az: 'hər tool üçün soruş: səhv olsa, geri qaytara bilərikmi? menyunu oxumağı agent özü etsin. pul göndərmək, silmək, müştəriyə yazmaq kimi işlərdən əvvəl isə insan təsdiqləsin. agentə lazım olmayan tool-u ümumiyyətlə vermə.',
      en: 'ask about every tool: if it goes wrong, can we take it back? an agent may read the menu by itself. but before it sends money, deletes something or writes to a customer, a person should approve. and don’t give an agent a tool it doesn’t need.',
    },
    {
      az: 'C#-da tool-u `ApprovalRequiredAIFunction` içinə qoyursan. model onu istəyəndə hazır dövr method-u çağırmır, sənə `ToolApprovalRequestContent` qaytarır. insan cavab verir, sən cavabı tarixçəyə yazıb dövrü davam etdirirsən. model bir cavabda bir neçə tool istəyə bilər: onda hər istəyə ayrıca cavab ver, yoxsa növbəti çağırış exception atır. nümunədə bir istək var, ona görə `First()` bəs edir.',
      en: 'in C# you put the tool into an `ApprovalRequiredAIFunction`. when the model wants it, the ready-made loop does not call the method, it hands you a `ToolApprovalRequestContent`. a person answers, you write the answer into the history and let the loop go on. a model may want several tools in one answer: then answer every request, or the next call throws an exception. the example has one request, so `First()` is enough.',
    },
    {
      az: 'insana “agent davam etsin?” yox, dəqiq işi göstər: hansı tool, hansı parametrlər. hər xırda şeydə soruşsan, insan oxumadan “hə” basmağa öyrəşir. ona görə sualları yalnız vacib işlərə saxla.',
      en: 'don’t show the person “may the agent go on?”, show the exact action: which tool, which parameters. if you ask about every little thing, people get used to pressing “yes” without reading. so keep the questions for the actions that matter.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'agent tort sifariş etmək istəyir. lalə nə desin?', en: 'the agent wants to order a cake. what does lalə say?' },
  choices: [
    {
      label: { az: 'hələ cavab verməyib', en: 'she has not answered yet' },
      mood: 'calm',
      says: { az: 'gözlə. mən hələ oxuyuram.', en: 'wait. i am still reading.' },
      example: chat(askFirst, '', orderBefore('["ordered"] = "the cake is ordered"'), orderMethod),
      meaning: {
        az: 'heç nə çap olunmadı: `OrderCake` işləmədi. `answer`-in içində adi cavab yox, təsdiq istəyi var. proqram onu saxlayıb insanı bir saat da gözləyə bilər.',
        en: 'nothing was printed: `OrderCake` did not run. `answer` holds no ordinary answer but a request for approval. the program can store it and wait for the person, even for an hour.',
      },
      Picture: StillWaiting,
    },
    {
      label: { az: '“hə”', en: '“yes”' },
      mood: 'happy',
      says: { az: 'bir dənə. şokoladlı. hə.', en: 'one. chocolate. yes.' },
      example: chat(decide(true), 'order_cake(chocolate)?\nOrderCake(chocolate)\nthe cake is ordered', orderBefore('["ordered"] = "the cake is ordered"') + askFirst + '\n\n', orderMethod),
      meaning: {
        az: 'insan işin adını və parametrini gördü. `CreateResponse(approved: true)` tarixçəyə yazıldı, dövr davam etdi və method yalnız indi işlədi. (modelin cümləsini biz yazmışıq.)',
        en: 'the person saw the name of the action and its parameter. `CreateResponse(approved: true)` went into the history, the loop went on, and only now did the method run. (we wrote the sentence of the model.)',
      },
      Picture: SaidYes,
    },
    {
      label: { az: '“yox”', en: '“no”' },
      mood: 'furious',
      says: { az: 'dünənki tort hələ durur! yox!', en: 'yesterday’s cake is still here! no!' },
      example: chat(decide(false), 'order_cake(chocolate)?\nfine, no cake', orderBefore('["Tool call invocation rejected."] = "fine, no cake"') + askFirst + '\n\n', orderMethod),
      meaning: {
        az: 'method heç işləmədi. model tool-un nəticəsi yerinə rədd cavabını gördü və başqa cümlə yazdı (onu biz yazmışıq). “yox”-u model yox, sənin kodun yerinə yetirir.',
        en: 'the method never ran. instead of a result the model saw the refusal and wrote another sentence (we wrote it). it is your code that enforces the “no”, not the model.',
      },
      Picture: SaidNo,
    },
  ],
}

// ---- part 5 ----

const proof: Part = {
  title: { az: '“hazırdır” sübut deyil', en: '“done” is no proof' },
  paragraphs: [
    {
      az: 'agentin son cümləsi də modelin yazdığı mətndir. “testlər keçir”, “sifariş göndərildi”, “hamısı təmizdir” səhv ola bilər. cümləyə yox, işin nəticəsinə bax: testi özün işə sal, bazadakı sətri oxu, faylın olduğunu yoxla.',
      en: 'the last sentence of an agent is also text written by a model. “the tests pass”, “the order is sent”, “all clean” can be wrong. look at the result, not at the sentence: run the test yourself, read the row in the database, check that the file is there.',
    },
    {
      az: 'hər addımı da yaz: hansı tool, hansı parametrlər, hansı nəticə. buna log (jurnal) deyilir. agent səhv edəndə cavaba baxıb heç nə anlamaq olmur, log isə səhvin hansı addımda başladığını göstərir. sirləri log-a yazma.',
      en: 'write down every step as well: which tool, which parameters, which result. this is called a log. when an agent goes wrong, its answer often tells you nothing, but the log shows at which step it started. don’t write secrets into the log.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'agent “hamısı təmizdir” yazdı. kamran nə etsin?', en: 'the agent wrote “all clean”. what does kamran do?' },
  choices: [
    {
      label: { az: 'inansın', en: 'believe it' },
      mood: 'sleepy',
      says: { az: 'bu gün şübhələnməyəcəyəm. bir dəfəlik.', en: 'no suspicions today. just this once.' },
      example: csharp(`// the agent wrote (we made it up):
string answer = "all clean!";

Console.WriteLine(answer);`, 'all clean!'),
      meaning: {
        az: 'kod cümləni olduğu kimi göstərdi. iki stəkan isə hələ çirklidir, amma proqram bunu yoxlamadı, istifadəçinin isə xəbəri yoxdur.',
        en: 'the code showed the sentence as it was. two glasses are still dirty, but the program did not check, and the user does not know.',
      },
      Picture: JustBelieve,
    },
    {
      label: { az: 'özü saysın', en: 'count for himself' },
      mood: 'smug',
      says: { az: 'bilirdim! ikisi çirklidir! kim gizlədib?', en: 'i knew it! two are dirty! who hid them?' },
      example: csharp(`// the agent wrote (we made it up):
string answer = "all clean!";
int dirty = 2;

if (dirty == 0)
{
    Console.WriteLine(answer);
}
else
{
    Console.WriteLine($"not done: {dirty} left");
}`, 'not done: 2 left'),
      meaning: {
        az: 'yoxlama modeldən asılı deyil: ədəd sənin proqramındandır. nəticəni agentə qaytarsan, işə davam edə bilər, yenə də hədd daxilində.',
        en: 'the check does not depend on the model: the number comes from your program. hand the result back to the agent and it can go on working, again within the limit.',
      },
      Picture: LookYourself,
    },
    {
      label: { az: 'log-u açsın', en: 'open the log' },
      mood: 'calm',
      says: { az: 'cəmi üç stəkan yuyulub. maraqlıdır…', en: 'only three glasses were washed. interesting…' },
      example: csharp(`string[] log =
[
    "count -> 5", "wash -> 4",
    "wash -> 3", "wash -> 2",
    "stop",
];

int step = 1;
foreach (string line in log)
{
    Console.WriteLine($"{step} {line}");
    step++;
}`, '1 count -> 5\n2 wash -> 4\n3 wash -> 3\n4 wash -> 2\n5 stop'),
      meaning: {
        az: 'log-da səhvin yeri görünür: agent beşinci addımda, 2 stəkan qalmış dayanıb. (bu log-u biz yazmışıq. əsl proqramda hər sətri sənin kodun yazır.)',
        en: 'the log shows the place of the mistake: the agent stopped at step 5 with 2 glasses left. (we wrote this log. in a real program your code writes every line.)',
      },
      Picture: StepLog,
    },
  ],
}

// ---- the quiz ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'nightly-report', idea: 'workflow',
    question: { az: 'hər gecə proqram satışları oxuyur, modelə bir cümləlik xülasə yazdırır və onu saxlayır. nə qurmaq lazımdır?', en: 'every night a program reads the sales, lets a model write a one-sentence summary and stores it. what should you build?' },
    options: [
      { az: 'workflow, çünki addımların sırası bəllidir', en: 'a workflow, because the order of the steps is known' },
      { az: 'agent, çünki içində model çağırılan hər proqram agentdir', en: 'an agent, because every program that calls a model is one' },
      { az: 'agent, çünki o, eyni işi daha az sorğu ilə görür', en: 'an agent, because it does the same job with fewer requests' },
      { az: 'heç biri, model yalnız chat pəncərəsində işləyir', en: 'neither, a model only works inside a chat window' },
    ],
    explanation: {
      az: 'workflow-un içində model ola bilər. fərq budur: növbəti addımı burada kod seçir, model yox.',
      en: 'a workflow may contain a model. the difference: here the code chooses the next step, not the model.',
    },
  },
  {
    kind: 'output', id: 'limit-first', idea: 'limits',
    example: csharp(`int plates = 6;
int steps = 0;

while (plates > 0 && steps < 4)
{
    plates--;
    steps++;
}

Console.WriteLine(plates);
Console.WriteLine(plates > 0);`, '2\nTrue'),
    explanation: {
      az: 'dövrü iş yox, 4 addımlıq hədd bitirdi: 6 - 4 = 2 boşqab qaldı. `True` “iş yarımçıqdır” deməkdir.',
      en: 'the limit of 4 steps ended the loop, not the job: 6 - 4 = 2 plates are left. `True` means that the job is unfinished.',
    },
  },
  {
    kind: 'choice', id: 'after-limit', idea: 'limits',
    question: { az: 'agent addım həddinə çatdı, iş isə bitməyib. proqram istifadəçiyə nə göstərməlidir?', en: 'an agent reached its step limit, and the job is not finished. what should the program show the user?' },
    options: [
      { az: 'nəyin edildiyini, nəyin isə yarımçıq qaldığını', en: 'what was done, and what is still unfinished' },
      { az: 'heç nə: həddə çatmaq işin uğurla bitməsi deməkdir', en: 'nothing: reaching the limit means the job ended well' },
      { az: 'modelin son mətnini, o, nəticəni ən yaxşı biləndir', en: 'the last text of the model, it knows the result best' },
      { az: 'heç nə: hədd götürülməli və dövr davam etməlidir', en: 'nothing: the limit should go and the loop should go on' },
    ],
    explanation: {
      az: 'həddi kod qoyub, işin bitdiyini isə heç kim deməyib. yarımçıq işi açıq göstər, davamına insan qərar versin.',
      en: 'the code set the limit, and nobody said that the job is done. show it as unfinished and let a person decide how to go on.',
    },
  },
  {
    kind: 'output', id: 'known-orders', idea: 'retry',
    example: csharp(`string[] requests = ["a7", "b2", "a7"];
var known = new HashSet<string>();
int teas = 0;

foreach (string number in requests)
{
    if (known.Add(number))
    {
        teas++;
    }
}

Console.WriteLine(teas);`, '2'),
    explanation: {
      az: 'üç sorğu gəldi, amma `a7` təkrardır: ikinci dəfə `Add` `false` qaytarır. iki çay hazırlanır.',
      en: 'three requests came in, but `a7` is a repeat: the second time `Add` returns `false`. two teas are made.',
    },
  },
  {
    kind: 'choice', id: 'payment-silent', idea: 'retry',
    question: { az: 'agent ödəniş tool-unu çağırdı, cavab gəlmədi. ən təhlükəsiz davam hansıdır?', en: 'an agent called the payment tool, and no answer came. what is the safest way to go on?' },
    options: [
      { az: 'eyni ödəniş nömrəsi ilə bir də göndərmək', en: 'sending it again with the same payment number' },
      { az: 'yeni nömrə ilə təkrar etmək, birincisi onsuz da alınmayıb', en: 'trying again with a new number, the first one failed anyway' },
      { az: 'istifadəçiyə “ödənildi” yazmaq, cavab yəqin gecikir', en: 'telling the user “paid”, the answer is probably just late' },
      { az: 'cavab gələnə qədər saniyədə bir dəfə təkrar ödəmək', en: 'paying again once a second until an answer comes' },
    ],
    explanation: {
      az: 'cavabın olmaması heç nəyi sübut etmir. eyni nömrəni tanıyan server ikinci dəfə pul çıxmır.',
      en: 'a missing answer proves nothing. a server that recognises the number does not take the money twice.',
    },
  },
  {
    kind: 'choice', id: 'show-what', idea: 'approval',
    question: { az: 'agent müştəriyə məktub göndərmək istəyir. təsdiq pəncərəsində nə yazılmalıdır?', en: 'an agent wants to send a letter to a customer. what should the approval window say?' },
    options: [
      { az: 'kimə getdiyi və məktubun bütün mətni', en: 'who it goes to, and the whole text of the letter' },
      { az: '“agent davam etsin?” və böyük bir “hə” düyməsi', en: '“may the agent go on?” and a large “yes” button' },
      { az: 'modelin adı və işlətdiyi token-lərin sayı', en: 'the name of the model and how many tokens it used' },
      { az: 'heç nə, məktub getdikdən sonra xəbər vermək bəsdir', en: 'nothing, it is enough to tell the person afterwards' },
    ],
    explanation: {
      az: 'insan tool-u və parametrləri görməlidir. nəyi təsdiqlədiyini bilməyən adamın “hə”-si qorumur.',
      en: 'the person has to see the tool and its parameters. a “yes” from somebody who doesn’t know to what protects nothing.',
    },
  },
  {
    kind: 'choice', id: 'without-asking', idea: 'approval',
    question: { az: 'hansı tool-u hər dəfə insandan soruşmadan işlətmək olar?', en: 'which tool may run without asking a person every time?' },
    options: [
      { az: 'hamıya açıq menyunu oxuyan', en: 'the one that reads the public menu' },
      { az: 'köhnə sifarişləri silən', en: 'the one that deletes old orders' },
      { az: 'qonağın kartından pul çıxan', en: 'the one that charges a guest’s card' },
      { az: 'bütün qonaqlara mesaj göndərən', en: 'the one that sends a message to all guests' },
    ],
    explanation: {
      az: 'oxumaq heç nəyi dəyişmir və menyu sirr deyil. qalanlarını geri qaytarmaq çətindir.',
      en: 'reading changes nothing, and the menu is no secret. the others are hard to take back.',
    },
  },
  {
    kind: 'choice', id: 'tests-pass', idea: 'proof',
    question: { az: 'agent yazır: “səhvi düzəltdim, bütün testlər keçir.” proqram nə etməlidir?', en: 'an agent writes: “i fixed the bug, all tests pass.” what should the program do?' },
    options: [
      { az: 'testləri özü işə salıb nəticəsinə baxmalıdır', en: 'run the tests itself and look at the result' },
      { az: 'cavabı qəbul etməlidir, agentin tool-ları var idi', en: 'accept the answer, the agent had tools after all' },
      { az: 'modeldən soruşmalıdır: “buna əminsən?”', en: 'ask the model: “are you sure about that?”' },
      { az: 'cavabda “keçir” sözünün olduğunu yoxlamalıdır', en: 'check that the answer contains the word “pass”' },
    ],
    explanation: {
      az: 'cavab, “əminəm” də daxil olmaqla, modelin mətnidir. testin nəticəsi isə modeldən asılı deyil.',
      en: 'the answer is text by a model, and so is “i’m sure”. the result of a test does not depend on the model.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-difference', idea: 'workflow',
    question: { az: 'workflow ilə agentin fərqi nədir?', en: 'what is the difference between a workflow and an agent?' },
    options: [
      { az: 'workflow-da yolu kod, agentdə isə model seçir', en: 'code chooses the way in a workflow, a model in an agent' },
      { az: 'workflow-da model olmur, agentdə isə həmişə bir neçə model olur', en: 'a workflow has no model, and an agent always has several' },
      { az: 'workflow yavaşdır, agent isə eyni işi həmişə daha tez görür', en: 'a workflow is slow, and an agent always does the same job faster' },
    ],
    explanation: { az: 'addımlar əvvəlcədən bəllidirsə, workflow daha sadə və ucuzdur.', en: 'if the steps are known in advance, a workflow is simpler and cheaper.' },
  },
  {
    kind: 'choice', id: 'k-limit', idea: 'limits',
    question: { az: 'niyə həddi modelə yox, koda tapşırırıq?', en: 'why do we leave the limit to the code and not to the model?' },
    options: [
      { az: 'fırlanan model dayanmalı olduğunu özü görməyə bilər', en: 'a model that goes in circles may not see that it should stop' },
      { az: 'model ədədləri ümumiyyətlə oxuya bilmədiyi üçün', en: 'because a model is not able to read numbers at all' },
      { az: 'kodda hədd yazmaq modelin cavabını doğru edir', en: 'because a limit in code makes the answer of the model true' },
    ],
    explanation: { az: 'hədd xərci və ziyanı məhdudlaşdırır, amma işi bitirmir.', en: 'a limit caps the cost and the damage, but it does not finish the job.' },
  },
  {
    kind: 'choice', id: 'k-key', idea: 'retry',
    question: { az: 'idempotency key nə üçündür?', en: 'what is an idempotency key for?' },
    options: [
      { az: 'təkrar gələn eyni iş ikinci dəfə görülməsin deyə', en: 'so that the same job, sent again, is not done twice' },
      { az: 'agentin API açarını başqalarından gizlətmək üçün', en: 'to hide the API key of the agent from others' },
      { az: 'tool-un cavabını daha tez qaytarması üçün', en: 'so that a tool returns its answer more quickly' },
    ],
    explanation: { az: 'bu, işin nömrəsidir. təkrar edəndə nömrə dəyişmir.', en: 'it is the number of the job. it stays the same when you try again.' },
  },
  {
    kind: 'choice', id: 'k-approval', idea: 'approval',
    question: { az: 'niyə hər addımda insandan təsdiq istəmirik?', en: 'why don’t we ask a person to approve every step?' },
    options: [
      { az: 'insan tez-tez soruşulanda oxumadan “hə” basır', en: 'asked too often, people press “yes” without reading' },
      { az: 'çünki agent insandan az səhv edir, təsdiq onu yavaşıdır', en: 'because an agent makes fewer mistakes than people do' },
      { az: 'çünki təsdiqi bir söhbətdə yalnız bir dəfə istəmək olur', en: 'because approval can only be asked for once per conversation' },
    ],
    explanation: { az: 'sualı geri qaytarmaq çətin olan işlərə saxla.', en: 'keep the question for the actions that are hard to take back.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'agent növbəti addımı özü seçir. nə vaxt dayanacağını və nəyə icazəsi olduğunu isə sənin kodun müəyyən edir.',
    en: 'an agent chooses its next step itself. when it stops and what it may do is decided by your code.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'lale', right: 'kamran' },
    Props: CakesProps,
    shots: [
      { seconds: 1.8, speaker: 'lale', text: { az: 'noxud, bir tort sifariş et.', en: 'noxud, order a cake.' }, moods: { noxud: 'happy' } },
      { seconds: 2.2, speaker: 'noxud', text: { az: 'etdim! cavab gəlmədi. yenə etdim!', en: 'done! no answer came. so i did it again!' }, moods: { noxud: 'happy' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'neçə dəfə? dəqiq ədəd de.', en: 'how often? give me a number.' }, moods: { lale: 'shocked', noxud: 'smug' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'cavab gələnə qədər!', en: 'until somebody answers!' }, moods: { lale: 'shocked', noxud: 'happy' } },
      { seconds: 2.4, speaker: 'lale', text: { az: 'nə vaxt dayanacağını deməmişəm…', en: 'i never said when to stop…' }, moods: { lale: 'crying', noxud: 'smug', kamran: 'smug' } },
    ],
  },
  parts: [whoChooses, whenToStop, toolFails, approval, proof],
  mistakes: [
    {
      title: { az: 'hədsiz dövr', en: 'a loop without a limit' },
      wrong: { language: 'csharp', code: `while (!done)
{
    done = await StepAsync();
}` },
      right: { language: 'csharp', code: `for (int step = 1; step <= 8 && !done; step++)
{
    done = await StepAsync();
}
if (!done)
{
    Console.WriteLine("unfinished");
}` },
      why: {
        az: 'model heç vaxt “hazırdır” deməsə, birinci dövr bitmir və hər addım token aparır. ikinci 8 addımdan sonra dayanır və bunu gizlətmir.',
        en: 'if the model never says “done”, the first loop does not end, and every step costs tokens. the second one stops after 8 steps and does not hide it.',
      },
    },
    {
      title: { az: 'ödənişi yeni nömrə ilə təkrarlamaq', en: 'repeating a payment with a new number' },
      wrong: { language: 'csharp', code: `for (int i = 0; i < 3; i++)
{
    string key = Guid.NewGuid().ToString();
    if (await PayAsync(key, 20)) { break; }
}` },
      right: { language: 'csharp', code: `string key = Guid.NewGuid().ToString();
for (int i = 0; i < 3; i++)
{
    if (await PayAsync(key, 20)) { break; }
}` },
      why: {
        az: '`Guid.NewGuid()` hər dəfə yeni, təkrarlanmayan nömrə yaradır. cavab yolda itsə, dövr təkrarlayır və server başqa nömrə ilə yeni ödəniş görür. nömrəni bir dəfə, dövrdən əvvəl yarat.',
        en: '`Guid.NewGuid()` makes a new unique number every time. if an answer gets lost, the loop tries again, and the server sees a new payment with another number. make the number once, before the loop.',
      },
    },
    {
      title: { az: 'təhlükəli tool-u qaydaya tapşırmaq', en: 'leaving a dangerous tool to a rule' },
      wrong: { language: 'csharp', code: `string rules = "never delete without asking";
Tools = [deleteOrder];` },
      right: { language: 'csharp', code: `Tools =
[
    new ApprovalRequiredAIFunction(
    deleteOrder),
];` },
      why: {
        az: 'prompt-dakı qayda xahişdir, model onu poza bilər. təsdiqi kod istəyəndə method insansız işləyə bilmir.',
        en: 'a rule in the prompt is a request, and a model can break it. when the code asks for approval, the method can’t run without a person.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'addımlar bəllidirsə, workflow. növbəti addım nəticədən asılıdırsa, agent.', en: 'the steps are known: a workflow. the next step depends on results: an agent.' },
      { az: 'həddi kod qoyur: addım, vaxt, token və ya pul.', en: 'the code sets the limit: steps, time, tokens or money.' },
      { az: 'həddə çatmaq uğur deyil, işin yarımçıq qaldığını de.', en: 'reaching the limit is no success, say that the job is unfinished.' },
      { az: 'xəta mətni agentə nə edə biləcəyini desin, sirri yox.', en: 'an error text should tell the agent what is possible, and no secrets.' },
      { az: 'cavab gəlmədisə, iş görülmüş ola bilər: eyni nömrə ilə təkrar et.', en: 'no answer doesn’t mean nothing happened: try again with the same number.' },
      { az: 'geri qaytarmaq çətin olan işi insan təsdiqləyir.', en: 'a person approves what is hard to take back.' },
      { az: '“hazırdır” cümləsini yox, işin nəticəsini yoxla.', en: 'check the result of the work, not the sentence “done”.' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: 'agent işləyir, sən baxırsan. hər vəziyyətə düzgün addımı tap.', en: 'the agent works and you watch. find the right move for every situation.' },
    pairs: [
      [{ az: 'eyni addım dalbadal təkrarlanır', en: 'the same step comes again and again' }, { az: 'dövrü dayandır, insandan soruş', en: 'stop the loop, ask a person' }],
      [{ az: 'sifarişin cavabı itib', en: 'the answer to an order got lost' }, { az: 'eyni nömrə ilə təkrar et', en: 'try again with the same number' }],
      [{ az: 'bütün addımlar əvvəlcədən bəllidir', en: 'all steps are known in advance' }, { az: 'agent yox, workflow yaz', en: 'write a workflow, not an agent' }],
      [{ az: 'agent pul göndərmək istəyir', en: 'the agent wants to send money' }, { az: 'işi göstər, insan təsdiqləsin', en: 'show the action, let a person approve' }],
      [{ az: 'agent “hazırdır” yazır', en: 'the agent writes “done”' }, { az: 'nəticəni kodla yoxla', en: 'check the result with code' }],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: FunctionInvokingChatClient', url: 'https://learn.microsoft.com/en-us/dotnet/api/microsoft.extensions.ai.functioninvokingchatclient' },
    { title: 'Microsoft Learn: ApprovalRequiredAIFunction', url: 'https://learn.microsoft.com/en-us/dotnet/api/microsoft.extensions.ai.approvalrequiredaifunction' },
    { title: 'Anthropic: building effective agents', url: 'https://www.anthropic.com/engineering/building-effective-agents' },
    { title: 'OWASP: excessive agency', url: 'https://genai.owasp.org/llmrisk/llm062025-excessive-agency/' },
  ],
}
