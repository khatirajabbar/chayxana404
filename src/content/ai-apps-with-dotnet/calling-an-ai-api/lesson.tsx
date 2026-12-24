import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import { answerJson, chatPackage, claudePackage, csharp, fakeServer, piece, question } from '../fakeModel'
import {
  ClaudeParcel, DeadKey, FakeInPlug, FirstTry, GiveUp, KeyDrawer, KeyInFile, KeyOutside, LetterProps, OnePlug, OpenAiParcel,
  RefusedAnswer, RequestLetter, ResponseLetter, ThirdTry, TornAnswer, TwoAddresses, WholeAnswer, WrongSeal,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (both: string): LocalizedText => ({ az: both, en: both })
const text = (code: string): Example => ({ language: 'text', code })
const json = (code: string): Example => ({ language: 'json', code })
const plain = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// ---- part 1 ----

const letter: Part = {
  title: { az: 'bir məktub gedir, bir məktub qayıdır', en: 'one letter goes out, one letter comes back' },
  paragraphs: [
    {
      az: 'claude.ai və ya ChatGPT insan üçün səhifədir. proqramın isə başqa qapısı var: API. API bir proqramın o birindən nəyi, hansı formada istəyə biləcəyini deyən qaydalardır.',
      en: 'claude.ai or ChatGPT is a page for people. a program has another door: the API. an API is the set of rules that says what one program can ask of another, and in which form.',
    },
    {
      az: 'proqramın HTTP ilə bir sorğu (request) göndərir və bir cavab (response) alır. HTTP brauzerin saytlarla danışdığı dildir. ikisinin də içi JSON-dur: adlar və dəyərlər olan adi mətn.',
      en: 'your program sends one request over HTTP and gets one response. HTTP is the language that a browser speaks with websites. both have JSON inside: plain text with names and values.',
    },
    {
      az: 'sorğuda ən azı üç şey var: hansı model, cavab ən çoxu neçə token ola bilər və mesajlar. model sənin kompüterində deyil, ona görə hər sual internetlə gedir, vaxt aparır və token-lərə görə hesablanır.',
      en: 'a request holds at least three things: which model, how many tokens the answer may have, and the messages. the model is not on your computer, so every question travels over the internet, takes time and is billed by tokens.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri bu dəfə oğurlamır, daşıyır. hansı məktubu açaq?', en: 'for once xəzri carries things instead of stealing them. which letter do we open?' },
  choices: [
    {
      label: { az: 'gedən məktub', en: 'the letter that goes out' },
      mood: 'happy',
      says: { az: 'açmadım! bir az açdım.', en: 'i didn’t open it! only a little.' },
      example: json('// POST https://api.anthropic.com/v1/messages\n{\n  "model": "claude-opus-5-6",\n  "max_tokens": 1024,\n  "messages": [\n    {\n      "role": "user",\n      "content": "how much is tea?"\n    }\n  ]\n}'),
      meaning: {
        az: 'birinci sətir JSON deyil, ünvandır: `POST` “sənə məlumat göndərirəm” deməkdir. `role` mesajı kimin yazdığını deyir: `user` sənin tərəfin, `assistant` modeldir. burada bir model adı yazmalı idik, indiki adları rəsmi səhifədən götür (aşağıdakı linklər).',
        en: 'the first line is not JSON but the address: `POST` means “i am sending you data”. `role` says who wrote a message: `user` is your side, `assistant` is the model. we had to write some model name here; take today’s names from the official page (links below).',
      },
      Picture: RequestLetter,
    },
    {
      label: { az: 'qayıdan məktub', en: 'the letter that comes back' },
      mood: 'smug',
      says: { az: 'cavab iki sözdür, zərf isə doludur!', en: 'the answer is tiny, and the envelope is full!' },
      example: json('{\n  "type": "message",\n  "role": "assistant",\n  "content": [\n    { "type": "text",\n      "text": "tea is 2 manat." }\n  ],\n  "stop_reason": "end_turn",\n  "usage": { "input_tokens": 12,\n             "output_tokens": 9 }\n}'),
      meaning: {
        az: 'forma rəsmi sənəddəndir, bir neçə sahəni çıxarmışıq, dəyərləri isə özümüz yazmışıq. mətn `content` siyahısının içindədir. `stop_reason` modelin niyə dayandığını, `usage` neçə token getdiyini deyir.',
        en: 'the shape comes from the official documentation. we left a few fields out and wrote the values ourselves. the text sits inside the list `content`. `stop_reason` says why the model stopped, and `usage` how many tokens it took.',
      },
      Picture: ResponseLetter,
    },
    {
      label: { az: 'eyni sual, başqa ünvan', en: 'the same question, another address' },
      mood: 'calm',
      says: { az: 'küçə başqadır, yol eynidir.', en: 'another street, the same road.' },
      example: json('// POST https://api.openai.com/v1/responses\n{\n  "model": "gpt-6.3-astra",\n  "input": "how much is tea?"\n}'),
      meaning: {
        az: 'bu, OpenAI-ın Responses API-sidir. fikir eynidir: ünvan, model, sual. sahələrin adları isə başqadır (`messages` yerinə `input`), ona görə bir şirkətin JSON-unu o birinə olduğu kimi göndərmək olmaz.',
        en: 'this is the Responses API of OpenAI. the idea is the same: an address, a model, a question. but the fields have other names (`input` instead of `messages`), so the JSON for one company does not work for the other as it is.',
      },
      Picture: TwoAddresses,
    },
  ],
}

// ---- part 2 ----

const readKey = 'string? key = Environment\n    .GetEnvironmentVariable("ANTHROPIC_API_KEY");\n\nif (key == null)\n{\n    Console.WriteLine("no key, i stop here");\n}\nelse\n{\n    Console.WriteLine("key found");\n}'

const secret: Part = {
  title: { az: 'möhür: API key', en: 'the seal: the API key' },
  paragraphs: [
    {
      az: 'API key uzun, gizli bir mətndir. sorğunun header-ində, yəni zərfin üstündəki qeydlərdə gedir və “bu sorğu filankəsindir” deyir. key kimdədirsə, sənin adına sorğu göndərə bilir, hesab isə sənə gəlir.',
      en: 'an API key is a long secret text. it travels in a header, which is a note on the outside of the envelope, and says “this request belongs to that account”. whoever has your key can send requests in your name, and you get the bill.',
    },
    {
      az: 'ona görə key heç vaxt kodda, Git-də, promptda və ya brauzerə gedən səhifədə olmur. proqram onu kənardan oxuyur: ya environment variable-dan (əməliyyat sisteminin proqrama verdiyi adlı dəyər), ya da user secrets-dən (.NET-in layihədən kənarda saxladığı fayl).',
      en: 'so a key is never in the code, in Git, in a prompt or in a page that goes to a browser. the program reads it from outside: from an environment variable (a named value that the operating system hands to a program) or from user secrets (a file that .NET keeps outside the project).',
    },
    {
      az: 'key sızıbsa, yəni başqası görübsə, onu Git-dən silmək kömək etmir: köhnə commit-lər və surətlər qalır. key-i dərhal onu verən saytda söndürürsən.',
      en: 'if a key has leaked, meaning that somebody else could see it, deleting it from Git does not help: old commits and copies stay. you switch the key off at once on the site that gave it to you.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran möhürü axtarır. onu harada saxlayaq?', en: 'kamran is looking for the seal. where do we keep it?' },
  choices: [
    {
      label: same('environment variable'),
      mood: 'calm',
      says: { az: 'möhür yoxdursa, məktub da yoxdur.', en: 'no seal, no letter.' },
      example: plain(readKey, 'no key, i stop here'),
      meaning: {
        az: '`string?`-dəki `?` “burada `null` da ola bilər” deməkdir. biz key vermədən işlətdik, proqram da bunu sual göndərməmişdən əvvəl dedi. key-in özünü heç vaxt ekrana yazma. (dəyər environment variable-da da adi mətndir, gizlədilmiş deyil.)',
        en: 'the `?` in `string?` means “this may be `null`”. we ran it without a key, and the program says so before it sends anything. never print the key itself. (in an environment variable the value is plain text too, it is not encrypted.)',
      },
      Picture: KeyOutside,
    },
    {
      label: same('user secrets'),
      mood: 'happy',
      says: { az: 'siyirtmə evdədir, layihədə yox. ağıllıdır!', en: 'the drawer is at home, not in the project. clever!' },
      example: { language: 'bash', code: '# once, in the folder of the project\ndotnet user-secrets init\ndotnet user-secrets set "AiKey" "<your key>"\n\n# for a program in a single file\ndotnet user-secrets set "AiKey" "<your key>" \\\n  --file tea.cs' },
      meaning: {
        az: 'key istifadəçi qovluğunda, layihədən kənarda saxlanır, ona görə commit-ə düşmür. C# onu `Microsoft.Extensions.Configuration.UserSecrets` paketi ilə oxuyur: `config["AiKey"]`. bu yalnız öz kompüterin üçündür və fayl şifrələnmir.',
        en: 'the key is kept in your user folder, outside the project, so it can’t get into a commit. C# reads it with the package `Microsoft.Extensions.Configuration.UserSecrets`: `config["AiKey"]`. this is only for your own computer, and the file is not encrypted.',
      },
      Picture: KeyDrawer,
    },
    {
      label: { az: 'elə kodun içində', en: 'right in the code' },
      mood: 'furious',
      says: { az: 'möhürü menyuya çəkiblər?! ay aman!', en: 'they stamped the seal on the menu?!' },
      example: { language: 'csharp', code: '// never like this:\nstring key = "sk-ant-...";\n\n// git add .\n// git commit -m "it works"\n// git push' },
      meaning: {
        az: 'üç əmr və key GitHub-dadır. repo gizli olsa da, onu görən hər kəs, hər surət və hər köhnə commit key-i saxlayır. key-in qabağına `const` və ya başqa ad qoymaq heç nəyi dəyişmir.',
        en: 'three commands, and the key is on GitHub. even in a private repo, everybody with access, every copy and every old commit has it. writing `const` in front of it or giving it another name changes nothing.',
      },
      Picture: KeyInFile,
    },
    {
      label: { az: 'key sızıb!', en: 'the key has leaked!' },
      mood: 'shocked',
      says: { az: 'əvvəl kilidi dəyiş, sonra oğrunu axtar!', en: 'first change the lock, then look for the thief!' },
      example: text('1. disable or delete the key\n   on the site that gave it to you\n2. make a new key,\n   put it where secrets live\n3. look at the usage:\n   are there requests you don’t know?\n4. tell the people you work with\n5. now clean up the code'),
      meaning: {
        az: 'sıra vacibdir: key söndürülənə qədər hər dəqiqə başqasının sorğusu gedə bilər. hər proqram üçün ayrı key və xərc limiti olanda ziyan da az olur, söndürmək də rahat olur.',
        en: 'the order matters: until the key is off, somebody else’s requests can go out every minute. with one key per program and a spending limit, there is less damage, and switching off hurts less.',
      },
      Picture: DeadKey,
    },
  ],
}

// ---- part 3 ----

const claudeCall = `AnthropicClient client = new();

var answer = await client.Messages.Create(new()
{
    Model = Model.ClaudeOpus5_6,
    MaxTokens = 1024,
    Messages = [new UserMessageParam
        { Content = "how much is tea?" }],
});
foreach (var block in answer.Content)
{
    if (block.TryPickText(out var text))
    {
        Console.WriteLine(text.Text);
    }
}`
const openAiCall = `string key = Environment
    .GetEnvironmentVariable("OPENAI_API_KEY")!;
ResponsesClient client = new(key);

ResponseResult answer =
    await client.CreateResponseAsync(
        "gpt-6.3-astra",
        "how much is tea?");

Console.WriteLine(answer.GetOutputText());`
const commonCall = `IChatClient chat = new AnthropicClient()
    .AsIChatClient("claude-opus-5-6");

// or, with the packages for OpenAI:
// chat = new ResponsesClient(key)
//     .AsIChatClient("gpt-6.3-astra");

var answer = await chat.GetResponseAsync(
    "how much is tea?");
Console.WriteLine(answer.Text);`
const fakeCall = `IChatClient chat =
    new FakeModel("tea is 2 manat.");

var answer = await chat.GetResponseAsync(
    "how much is tea?");
Console.WriteLine(answer.Text);`

const fakeModel = `

// It is no model at all: it always gives the answer that we wrote.
class FakeModel(string answer) : IChatClient
{
    public Task<ChatResponse> GetResponseAsync(
        IEnumerable<ChatMessage> messages,
        ChatOptions? options = null,
        CancellationToken token = default)
    {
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

const sdk: Part = {
  title: { az: 'SDK: zərfi sənin yerinə hazırlayan paket', en: 'the SDK: a package that packs the envelope for you' },
  paragraphs: [
    {
      az: 'JSON-u əl ilə yazmaq olar, amma şirkətlər SDK verir: ünvanı, header-ləri və JSON-u özü düzəldən hazır paket. sən C# obyekti verirsən, C# obyekti alırsan. çağırışın cavabı gec gəlir, ona görə qabağında `await` var.',
      en: 'you could write the JSON by hand, but the companies offer an SDK: a ready package that builds the address, the headers and the JSON itself. you hand over C# objects and get C# objects back. the answer takes a while, so there is an `await` in front of the call.',
    },
    {
      az: 'NuGet-də rəsmi paketlərin adı `Anthropic` və `OpenAI`-dır. key-i kodda yazmırsan: `new AnthropicClient()` onu `ANTHROPIC_API_KEY` environment variable-ından özü oxuyur.',
      en: 'on NuGet the official packages are called `Anthropic` and `OpenAI`. you don’t write the key in the code: `new AnthropicClient()` reads it from the environment variable `ANTHROPIC_API_KEY` by itself.',
    },
    {
      az: 'hər SDK-nın öz sözləri var. Microsoft-un `Microsoft.Extensions.AI` paketi ortaq interface verir: `IChatClient`. kodun qalanı yalnız onu tanıyır, arxasında kimin durduğunu isə bir yerdə seçirsən. testdə orada saxta model də dura bilər.',
      en: 'every SDK has its own words. Microsoft’s package `Microsoft.Extensions.AI` brings a common interface: `IChatClient`. the rest of your code only knows that one, and you choose in one place who stands behind it. in a test that can even be a fake model.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz məktubu əl ilə yazmaqdan bezib. nə ilə göndərsin?', en: 'nərgiz is tired of writing letters by hand. what does she send them with?' },
  choices: [
    {
      label: { az: 'Claude paketi', en: 'the Claude package' },
      mood: 'happy',
      says: { az: 'möhürü də özü tapır. nəhayət, kimsə işləyir!', en: 'it even finds the seal. finally somebody works here!' },
      example: piece('#:package Anthropic@13.25.0\n#:property PublishAot=false\nusing Anthropic;\nusing Anthropic.Models.Messages;\n\n' + claudeCall, claudeCall),
      meaning: {
        az: 'burada nəticə yoxdur: işləmək üçün key lazımdır, biz isə bu kodu yalnız compile etmişik. `new()` tipi təkrar yazmamaq üçündür, `[ … ]` isə siyahı düzəldir. `Content` bloklar siyahısıdır, `TryPickText` “bu blok mətndirsə, mənə ver” deməkdir.',
        en: 'there is no output here: it needs a key to run, and we only compiled this code. `new()` saves writing the type again, and `[ … ]` makes a list. `Content` is a list of blocks, and `TryPickText` means “if this block is text, give it to me”.',
      },
      Picture: ClaudeParcel,
    },
    {
      label: { az: 'OpenAI paketi', en: 'the OpenAI package' },
      mood: 'calm',
      says: { az: 'bunda başqa cürdür. yenə mən haqlıyam.', en: 'this one is different. and i’m still right.' },
      example: piece('#:package OpenAI@2.15.0\n#:property PublishAot=false\nusing OpenAI.Responses;\n#pragma warning disable OPENAI001\n\n' + openAiCall, openAiCall),
      meaning: {
        az: 'yenə yalnız compile olunub. key-i özün oxuyub verirsən. sondakı `!` “bilirəm ki, `null` deyil” vədidir, əsl proqramda əvvəl yoxla. bu paketdə `ResponsesClient` hələ dəyişə bilər deyə işarələnib, ona görə yuxarıda `#pragma` sətri var.',
        en: 'again only compiled. you read the key and hand it over yourself. the `!` at the end is a promise, “i know it is not `null`”; check it first in a real program. in this package `ResponsesClient` is still marked as “may change”, that is why the file has a `#pragma` line at the top.',
      },
      Picture: OpenAiParcel,
    },
    {
      label: same('`IChatClient`'),
      mood: 'smug',
      says: { az: 'kim cavab verir? mənə nə. cavab versin.', en: 'who answers? i don’t care. just answer.' },
      example: piece('#:package Anthropic@13.25.0\n#:package Microsoft.Extensions.AI@11.1.0\n#:property PublishAot=false\nusing Anthropic;\nusing Microsoft.Extensions.AI;\n\n' + commonCall, commonCall),
      meaning: {
        az: 'yalnız birinci sətir şirkəti tanıyır. ondan aşağıdakı kod dəyişmir. ortaq interface hər şeyi örtmür: bir şirkətin xüsusi imkanı üçün yenə onun öz SDK-sı lazım ola bilər. (OpenAI üçün paketin adı `Microsoft.Extensions.AI.OpenAI`-dır.)',
        en: 'only the first line knows the company. the code below it stays the same. a common interface does not cover everything: for a special feature of one company you may still need its own SDK. (for OpenAI the package is `Microsoft.Extensions.AI.OpenAI`.)',
      },
      Picture: OnePlug,
    },
    {
      label: { az: 'saxta model', en: 'a fake model' },
      mood: 'happy',
      says: { az: 'kukla cavab verir. heç olmasa mübahisə etmir!', en: 'a puppet answers. at least it never argues!' },
      example: csharp(chatPackage + '\n' + fakeCall + fakeModel, 'tea is 2 manat.', fakeCall),
      meaning: {
        az: 'bu, həqiqətən işlədi: internetsiz, key-siz, pulsuz. `FakeModel` bizim class-dır və həmişə bizim yazdığımız cavabı verir. bu mövzuda nəticəsi görünən hər nümunə belədir: modelin yerində bizim saxta class durur.',
        en: 'this one really ran: without the internet, a key or a bill. `FakeModel` is our own class and always gives the answer that we wrote. every example with an output in this topic works like that: our fake class stands in for the model.',
      },
      Picture: FakeInPlug,
    },
  ],
}

// ---- part 4 ----

const statusStart = claudePackage + question + '\n'
const statusEnd = answerJson + `
// The type names are from the documentation of the errors, the message is ours.
static (int, string) Reply(int status)
{
    string type = status switch
    {
        401 => "authentication_error",
        429 => "rate_limit_error",
        _ => "overloaded_error",
    };
    string error = $$"""
        {
          "type": "error",
          "error": { "type": "{{type}}", "message": "no" },
          "request_id": "req_1"
        }
        """;
    string tea = """{ "type": "text", "text": "tea is 2 manat." }""";
    return (status,
        status == 200 ? Answer("end_turn", tea) : error);
}
` + fakeServer
const sending = (replies: string) => `var server = new FakeServer(
    ${replies});
var client = server.Client();
try
{
    await client.Messages.Create(question);
    Console.WriteLine("answer is here");
}
catch (AnthropicApiException problem)
{
    int status = (int)problem.StatusCode;
    Console.WriteLine($"error {status}");
}
Console.WriteLine($"sent: {server.Count}");`
const status = (replies: string, prints: string) => csharp(statusStart + sending(replies) + '\n' + statusEnd, prints, sending(replies))

const errors: Part = {
  title: { az: 'qapı bağlıdırsa: status code və yenidən cəhd', en: 'when the door is shut: status codes and trying again' },
  paragraphs: [
    {
      az: 'hər HTTP cavabının status code-u var: 200 “alındı”, 4 ilə başlayan “sorğuda, hesabda və ya limitdə problem var”, 5 ilə başlayan “server tərəfində problem var” deməkdir. SDK xətanı exception kimi atır.',
      en: 'every HTTP response has a status code: 200 means “it worked”, a 4 at the start means “a problem with the request, the account or a limit”, a 5 at the start “a problem on the server’s side”. the SDK throws an error as an exception.',
    },
    {
      az: 'əsas sual budur: gözləyib təkrar göndərmək kömək edərmi? 401-də (key səhvdir) və 400-də (sorğu səhvdir) etməz: eyni məktub eyni cavabı alar. 429 (çox tez-tez göndərirsən), 500 (serverdə xəta) və server dolu olanda gələn kod (Claude-da 529, OpenAI-da 503) isə çox vaxt keçib gedir.',
      en: 'the main question is: does it help to wait and send it again? not with 401 (wrong key) or 400 (wrong request): the same letter gets the same answer. but 429 (you send too often), 500 (an error on the server) and the code for an overloaded server (529 at Claude, 503 at OpenAI) often pass.',
    },
    {
      az: 'yaxşı təkrar hər dəfə bir az daha çox gözləyir və cəhdlərin sayına hədd qoyur. server `retry-after` header-ində neçə saniyə gözləməli olduğunu yazıbsa, ona əməl edir. rəsmi SDK bunu özü edir. dərininə “dayanıqlıq: retry, timeout və circuit breaker” dərsində baxacağıq.',
      en: 'a good retry waits a little longer each time and has a limit. if the server says how many seconds to wait in the header `retry-after`, it follows that. the official SDK does this by itself. the lesson “resilience: retry, timeout and circuit breaker” goes deeper.',
    },
    {
      az: 'diqqət: xərc həddi dolanda da xəta gəlir. şirkətdən və həddin növündən asılı olaraq bu, 429 və ya 400 olur. onda bir az gözləmək kömək etmir. heç cavab gəlməyə də bilər: vaxt bitir, internet kəsilir. bunlar ayrı exception-lardır.',
      en: 'careful: reaching a spending limit gives an error too. it is 429 or 400, depending on the company and the kind of limit. then waiting a little does not help. and sometimes there is no response at all: the time runs out, or the internet is down. those are different exceptions.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri neçə dəfə gedib-gələcək?', en: 'how many times will xəzri have to run?' },
  choices: [
    {
      label: same('200'),
      mood: 'happy',
      says: { az: 'bir yol, bir cavab. bu gün mənim günümdür!', en: 'one trip, one answer. this is my day!' },
      example: status('Reply(200)', 'answer is here\nsent: 1'),
      meaning: {
        az: 'SDK əsl SDK-dır, yalnız internetin yerində bizim `FakeServer` durur: hansı status-u yazsaq, onu qaytarır və sorğuları sayır. 200 gəldi, bir sorğu bəs etdi.',
        en: 'the SDK is the real one, only our `FakeServer` stands where the internet would be: it returns the status that we write and counts the requests. a 200 came, and one request was enough.',
      },
      Picture: FirstTry,
    },
    {
      label: same('401'),
      mood: 'shocked',
      says: { az: 'möhür saxtadır dedilər. vallah, mən deyiləm!', en: 'they say the seal is wrong. it wasn’t me!' },
      example: status('Reply(401)', 'error 401\nsent: 1'),
      meaning: {
        az: 'SDK ikinci dəfə göndərmədi: key səhvdirsə, yüz dəfə göndərsən də, səhvdir. burada insan lazımdır: key-i yoxla, müddəti bitib-bitmədiyinə bax.',
        en: 'the SDK did not send it a second time: a wrong key is still wrong after a hundred tries. this needs a person: check the key and whether it has expired.',
      },
      Picture: WrongSeal,
    },
    {
      label: same('429, 429, 200'),
      mood: 'sleepy',
      says: { az: '“sonra gəl” dedilər. gəldim. yenə gəldim.', en: '“come back later”. i did. and again.' },
      example: status('Reply(429), Reply(429), Reply(200)', 'answer is here\nsent: 3'),
      meaning: {
        az: 'kodumuzda heç bir dövr yoxdur, amma üç sorğu getdi: SDK iki dəfə gözləyib özü təkrar göndərdi. `catch` işləmədi, çünki sonda cavab gəldi. gözləmə vaxtı isə proqramı ləngidir.',
        en: 'there is no loop in our code, and still three requests went out: the SDK waited and sent it again by itself, twice. the `catch` did not run, because an answer came in the end. but the waiting makes the program slower.',
      },
      Picture: ThirdTry,
    },
    {
      label: { az: '529, hər dəfə', en: '529, every time' },
      mood: 'crying',
      says: { az: 'üç dəfə getdim! dördüncüyə ayağım yoxdur.', en: 'three trips! i have no legs for a fourth.' },
      example: status('Reply(529)', 'error 529\nsent: 3'),
      meaning: {
        az: 'bir cəhd və iki təkrar: bu SDK-nın standart həddi budur, `MaxRetries` ilə dəyişir (OpenAI paketində üç təkrardır). sonra exception atır. indi sən qərar verirsən: “model cavab vermir, bir azdan yoxla” yaz və proqramı işlək saxla.',
        en: 'one try and two retries: that is the default limit of this SDK, and `MaxRetries` changes it (the OpenAI package retries three times). then it throws. now it is up to you: say “the model is not answering, try again soon”, and keep the program running.',
      },
      Picture: GiveUp,
    },
  ],
}

// ---- part 5 ----

const stopEnd = answerJson + `
static AnthropicClient Fake(string stop, string text)
{
    string block = text == ""
        ? ""
        : $$"""{ "type": "text", "text": "{{text}}" }""";
    return new FakeServer((200, Answer(stop, block))).Client();
}
` + fakeServer
const reading = (stop: string, words: string) => `var client = Fake("${stop}",
    "${words}");
var answer = await client.Messages
    .Create(question);

foreach (var block in answer.Content)
{
    if (block.TryPickText(out var text))
    {
        Console.WriteLine(text.Text);
    }
}
if (answer.StopReason != "end_turn")
{
    Console.WriteLine("look at this one again");
}`
const stopped = (stop: string, words: string, prints: string) =>
  csharp(claudePackage + question + '\n' + reading(stop, words) + '\n' + stopEnd, prints, reading(stop, words))

const stop: Part = {
  title: { az: '200 gəldi, amma cavab bütövdürmü?', en: 'a 200 came, but is the answer whole?' },
  paragraphs: [
    {
      az: '200 yalnız “sorğu işləndi” deməkdir. cavabın axıra çatıb-çatmadığını stop reason deyir: `end_turn` model sözünü özü bitirib, `max_tokens` sənin qoyduğun həddə çatıb və kəsilib, `refusal` model cavab verməkdən imtina edib.',
      en: '200 only means “the request went through”. the stop reason tells you whether the answer reached its end: `end_turn` means that the model finished by itself, `max_tokens` that it hit the limit you set and was cut, `refusal` that the model declined to answer.',
    },
    {
      az: '`max_tokens` hədddir, istək deyil: model ona baxıb cavabı qısaltmır, cavab orada kəsilir. bəzi modellər cavabdan əvvəl düşünür və həmin token-lər də bu həddə sayılır, ona görə çox kiçik həddə mətn heç başlamaya bilər.',
      en: '`max_tokens` is a limit and not a wish: the model does not make its answer shorter to fit, it is just cut off there. some models think before they answer, and those tokens count too, so with a very small limit the text may not even begin.',
    },
    {
      az: '`content`-də mətndən başqa bloklar da ola bilər, məsələn, düşünmə bloku. bloku yerinə görə yox, tipinə görə seç. OpenAI-da eyni fikrin başqa adı var: `status` `incomplete` olur, səbəb isə `incomplete_details`-dədir.',
      en: '`content` can hold other blocks besides text, for example a thinking block. pick a block by its type, not by its position. OpenAI has other names for the same idea: `status` is `incomplete`, and the reason stands in `incomplete_details`.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz zərfi işığa tutur. içindən nə çıxsın?', en: 'nərgiz holds the envelope up to the light. what is inside?' },
  choices: [
    {
      label: same('`end_turn`'),
      mood: 'happy',
      says: { az: 'axırında nöqtə var. qəbul edirəm.', en: 'it ends with a full stop. accepted.' },
      example: stopped('end_turn', 'tea is 2 manat.', 'tea is 2 manat.'),
      meaning: {
        az: 'model sözünü özü bitirib. bu, cavabın düz olduğunu demir, yalnız bütöv olduğunu deyir. (cavabı da, `stop_reason`-u da biz yazmışıq.)',
        en: 'the model finished by itself. that does not say that the answer is right, only that it is whole. (we wrote both the answer and the `stop_reason`.)',
      },
      Picture: WholeAnswer,
    },
    {
      label: same('`max_tokens`'),
      mood: 'furious',
      says: { az: '“və şəkə”?! cümlənin yarısı hanı?', en: '“and with sug”?! where is the other half?' },
      example: stopped('max_tokens', 'tea is 2 manat, and with sug', 'tea is 2 manat, and with sug\nlook at this one again'),
      meaning: {
        az: 'xəta yoxdur, exception yoxdur, status 200-dür, cavab isə yarımçıqdır. yoxlamasan, qonağa yarım cümlə gedər. həddi artır və ya daha qısa cavab istə. (cavabı biz yazmışıq.)',
        en: 'no error, no exception, the status is 200, and the answer is cut in half. without the check, the guest gets half a sentence. raise the limit, or ask for a shorter answer. (we wrote the answer.)',
      },
      Picture: TornAnswer,
    },
    {
      label: same('`refusal`'),
      mood: 'shocked',
      says: { az: 'zərf boşdur. mənimlə küsülüdür?', en: 'the envelope is empty. is it upset with me?' },
      example: stopped('refusal', '', 'look at this one again'),
      meaning: {
        az: 'imtina da 200 ilə gəlir. burada heç bir mətn bloku yoxdur, ona görə dövr heç nə yazmadı. boş cavab proqramı dayandırmamalıdır: istifadəçiyə nə baş verdiyini de. eyni sualı təkrar-təkrar göndərmək çıxış yolu deyil. (cavabı biz yazmışıq.)',
        en: 'a refusal comes with a 200 as well. there is no text block here, so the loop printed nothing. an empty answer must not break the program: tell the user what happened. sending the same question over and over is not the way out. (we wrote the answer.)',
      },
      Picture: RefusedAnswer,
    },
  ],
}

// ---- common mistakes ----

const thinkingStart = claudePackage + question + `
// We wrote this answer: first a thinking block, then the text.
var client = new FakeServer((200, Answer("end_turn", """
    { "type": "thinking", "thinking": "", "signature": "abc" },
    { "type": "text", "text": "tea is 2 manat." }
    """))).Client();
`
const byPlace = `var answer = await client.Messages
    .Create(question);
var first = answer.Content[0];
if (first.TryPickText(out var text))
{
    Console.WriteLine(text.Text);
}
else
{
    Console.WriteLine("where is the text?");
}`
const byType = `var answer = await client.Messages
    .Create(question);
foreach (var block in answer.Content)
{
    if (block.TryPickText(out var text))
    {
        Console.WriteLine(text.Text);
    }
}`
const againAndAgain = `for (int i = 1; i <= 3; i++)
{
    try
    {
        await client.Messages.Create(question);
        break;
    }
    catch (AnthropicApiException)
    {
        Console.WriteLine("again!");
    }
}`
const stopAt401 = `try
{
    await client.Messages.Create(question);
}
catch (AnthropicUnauthorizedException)
{
    Console.WriteLine("check the key");
}`
const wrongKey = '\nvar client = new FakeServer(Reply(401)).Client();\n'

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'who-pays', idea: 'key',
    question: { az: 'dostun sənin API key-ini tapıb öz oyununda işlədir. nə baş verir?', en: 'a friend finds your API key and uses it in a game. what happens?' },
    options: [
      { az: 'sorğular sənin adına gedir, hesab sənə gəlir', en: 'the requests go out in your name, and you get the bill' },
      { az: 'key başqa kompüterdə işləmir, xəta verir', en: 'the key does not work on another computer' },
      { az: 'model dostunun səsini tanımır və susur', en: 'the model does not know your friend and stays silent' },
      { az: 'hər ikinizə yarı-yarı hesab gəlir', en: 'both of you get one half of the bill' },
    ],
    explanation: { az: 'key “kim göndərir” sualının tək cavabıdır. onu kimin yazdığını server görmür.', en: 'the key is the only answer to “who is sending this?”. the server can’t see who typed it.' },
  },
  {
    kind: 'choice', id: 'leaked-first', idea: 'key',
    question: { az: 'key-i səhvən GitHub-a push etdin. birinci nə edirsən?', en: 'you pushed a key to GitHub by mistake. what do you do first?' },
    options: [
      { az: 'key-i verən saytda onu söndürürəm', en: 'i switch the key off where i got it' },
      { az: 'faylı silib yeni commit göndərirəm', en: 'i delete the file and push a new commit' },
      { az: 'repo-nu gizli edirəm və gözləyirəm', en: 'i make the repo private and wait' },
      { az: 'dəyişənin adını başqa cür yazıram', en: 'i give the variable another name' },
    ],
    explanation: { az: 'köhnə commit-də və surətlərdə key qalır. yalnız sönmüş key təhlükəsizdir.', en: 'the key stays in the old commit and in copies. only a key that is off is harmless.' },
  },
  {
    kind: 'output', id: 'missing-key', idea: 'key',
    example: plain('string? key = Environment\n    .GetEnvironmentVariable("NO_SUCH_TEA_KEY");\nif (key == null)\n{\n    Console.WriteLine("stop");\n}\nelse\n{\n    Console.WriteLine("send");\n}', 'stop'),
    explanation: { az: 'belə environment variable yoxdur, ona görə `null` qayıdır. proqram sorğu göndərməmişdən əvvəl dayanır.', en: 'there is no such environment variable, so it returns `null`. the program stops before it sends a request.' },
  },
  {
    kind: 'output', id: 'count-tries', idea: 'retry',
    example: plain('int[] replies = { 529, 429, 200, 200 };\nint sent = 0;\nforeach (int status in replies)\n{\n    sent++;\n    if (status == 200)\n    {\n        break;\n    }\n}\nConsole.WriteLine(sent);', '3'),
    explanation: { az: 'iki uğursuz cavabdan sonra üçüncü sorğu 200 alır və `break` dövrü dayandırır. dördüncü heç göndərilmir.', en: 'after two failures the third request gets a 200, and `break` stops the loop. a fourth one is never sent.' },
  },
  {
    kind: 'choice', id: 'which-retry', idea: 'retry',
    question: { az: 'hansı xətada bir az gözləyib eyni sorğunu təkrar göndərmək məntiqlidir?', en: 'with which error does it make sense to wait a little and send the same request again?' },
    options: [
      { az: '529: server hazırda çox doludur', en: '529: the server is overloaded right now' },
      { az: '401: key səhvdir və ya vaxtı bitib', en: '401: the key is wrong or has expired' },
      { az: '400: sorğunun forması düzgün deyil', en: '400: the form of the request is wrong' },
      { az: 'heç birində: xəta həmişə sondur', en: 'with none of them: an error is always final' },
    ],
    explanation: { az: 'dolu server boşala bilər. səhv key və səhv sorğu isə özü-özünə düzəlmir.', en: 'an overloaded server can recover. a wrong key or a wrong request does not repair itself.' },
  },
  {
    kind: 'choice', id: 'status-200-cut', idea: 'stop',
    question: { az: 'status 200, `stop_reason` isə `max_tokens`. bu nə deməkdir?', en: 'the status is 200 and the `stop_reason` is `max_tokens`. what does that mean?' },
    options: [
      { az: 'sorğu alındı, cavab isə həddə çatıb kəsildi', en: 'the request worked, but the answer was cut at the limit' },
      { az: 'sorğu alınmadı, SDK onu təkrar göndərəcək', en: 'the request failed, and the SDK will send it again' },
      { az: 'model sualı çox uzun saydı və oxumadı', en: 'the model found the question too long and skipped it' },
      { az: 'cavab bütövdür və ən yüksək keyfiyyətdədir', en: 'the answer is whole and of the highest quality' },
    ],
    explanation: { az: 'status sorğu haqqındadır, stop reason isə cavabın harada bitdiyi haqqında. ikisinə də baxırsan.', en: 'the status is about the request, the stop reason about where the answer ended. you check both.' },
  },
  {
    kind: 'output', id: 'cut-check', idea: 'stop',
    example: plain('string text = "we have tea, cake and";\nstring stop = "max_tokens";\nif (stop == "end_turn")\n{\n    Console.WriteLine(text);\n}\nelse\n{\n    Console.WriteLine("ask again");\n}', 'ask again'),
    explanation: { az: 'stop reason `end_turn` deyil, ona görə yarımçıq mətn qonağa göstərilmir.', en: 'the stop reason is not `end_turn`, so the half text is not shown to the guest.' },
  },
  {
    kind: 'choice', id: 'why-interface', idea: 'sdk',
    question: { az: 'kodun `IChatClient` ilə işləyir. sabah başqa şirkətin modelini yoxlamaq istəyirsən. nə dəyişir?', en: 'your code works with `IChatClient`. tomorrow you want to try the model of another company. what changes?' },
    options: [
      { az: 'client-in yaradıldığı yer, qalan kod yox', en: 'the place where the client is made, not the rest' },
      { az: 'heç nə: interface şirkəti özü seçir', en: 'nothing: the interface picks the company itself' },
      { az: 'hər çağırış, çünki method-ların adı başqadır', en: 'every call, because the methods have other names' },
      { az: 'proqramlaşdırma dili, C# birinə bağlıdır', en: 'the programming language, C# is tied to one' },
    ],
    explanation: { az: 'qalan kod yalnız interface-i tanıyır. arxasında kimin durduğunu bir sətirdə yazırsan.', en: 'the rest of the code only knows the interface. who stands behind it is written in one place.' },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-api', idea: 'request',
    question: { az: 'proqram modeldən API ilə necə cavab alır?', en: 'how does a program get an answer from a model through an API?' },
    options: [
      { az: 'HTTP sorğusu göndərir və JSON cavabını oxuyur', en: 'it sends an HTTP request and reads the JSON response' },
      { az: 'modeli yükləyir və onu öz içində işə salır', en: 'it downloads the model and runs it inside itself' },
      { az: 'claude.ai səhifəsini açıb düymələri özü basır', en: 'it opens the page claude.ai and presses the buttons' },
    ],
    explanation: { az: 'model serverdə qalır. SDK da içəridə eyni HTTP sorğusunu göndərir.', en: 'the model stays on the server. inside, the SDK sends the same HTTP request.' },
  },
  {
    kind: 'choice', id: 'k-key-place', idea: 'key',
    question: { az: 'öz kompüterində API key-i harada saxlayırsan və niyə?', en: 'where do you keep an API key on your own computer, and why?' },
    options: [
      { az: 'user secrets-də: layihədən kənardadır, Git-ə düşmür', en: 'in user secrets: outside the project, so not in Git' },
      { az: 'kodda, `const` kimi: onu heç kim dəyişə bilmir', en: 'in the code as a `const`: nobody can change it there' },
      { az: 'system prompt-da: model onu özü istifadə edir', en: 'in the system prompt: the model uses it by itself' },
    ],
    explanation: { az: 'environment variable da olar. ikisi də şifrələnmir, amma ikisi də koddan kənardadır.', en: 'an environment variable works too. neither is encrypted, but both are outside the code.' },
  },
  {
    kind: 'choice', id: 'k-retry-rule', idea: 'retry',
    question: { az: 'yaxşı təkrar cəhd (retry) necə olur?', en: 'what does a good retry look like?' },
    options: [
      { az: 'getdikcə daha çox gözləyir və sayına hədd qoyur', en: 'it waits longer each time and has a limit' },
      { az: 'cavab gələnə qədər fasiləsiz, sonsuz göndərir', en: 'it sends without a pause until an answer comes' },
      { az: 'hər xətada təkrar göndərir, 401-də də', en: 'it sends again after every error, 401 as well' },
    ],
    explanation: { az: 'dolu serverə fasiləsiz sorğu göndərmək onu daha da doldurur.', en: 'sending to an overloaded server without a pause only makes it worse.' },
  },
  {
    kind: 'choice', id: 'k-stop', idea: 'stop',
    question: { az: 'status code ilə stop reason arasında fərq nədir?', en: 'what is the difference between a status code and a stop reason?' },
    options: [
      { az: 'biri sorğunun, o biri cavabın necə bitdiyini deyir', en: 'one is about the request, the other about the answer' },
      { az: 'biri Claude-da, o biri yalnız OpenAI-da olur', en: 'one exists at Claude, and the other only at OpenAI' },
      { az: 'fərq yoxdur, biri ədəddir, o biri onun adıdır', en: 'there is none, one is a number and the other its name' },
    ],
    explanation: { az: '200 gələndə də cavab yarımçıq və ya boş ola bilər.', en: 'even with a 200 the answer can be cut or empty.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'proqramın modelə məktub göndərir və məktub alır. key-i gizli saxla, xətanı və yarımçıq cavabı yoxla.',
    en: 'your program sends the model a letter and gets a letter back. keep the key secret, and check for errors and half answers.',
  },
  opening: {
    cast: { left: 'xezri', behind: 'nergiz', right: 'kamran' },
    Props: LetterProps,
    shots: [
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'modelə yazdım: “çay neçəyədir?”', en: 'i wrote to the model: “how much is tea?”' }, moods: { nergiz: 'smug' } },
      { seconds: 2, speaker: 'xezri', text: { az: 'möhür vur, aparım!', en: 'put the seal on, i’ll carry it!' }, moods: { xezri: 'happy' } },
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'möhürü menyuya da vurdum, itməsin.', en: 'i stamped it on the menu too. for safety.' }, moods: { nergiz: 'happy', kamran: 'shocked' } },
      { seconds: 2.4, speaker: 'xezri', text: { az: 'indi bütün şəhər sənin adına yazır!', en: 'now the whole town writes in your name!' }, moods: { xezri: 'loving', nergiz: 'shocked', kamran: 'furious' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'hesab gəldi. çay iki manatdır, məktublar isə…', en: 'the bill is here. it’s not for the tea.' }, moods: { kamran: 'smug', nergiz: 'crying', xezri: 'happy' } },
    ],
  },
  parts: [letter, secret, sdk, errors, stop],
  mistakes: [
    {
      title: { az: 'key-i koda yazmaq', en: 'writing the key into the code' },
      wrong: { language: 'csharp', code: 'string key = "sk-ant-...";' },
      right: { language: 'csharp', code: 'string? key = Environment\n    .GetEnvironmentVariable("ANTHROPIC_API_KEY");' },
      why: {
        az: '“hələlik qoy qalsın” deyib yazılan key bir commit ilə tarixçədə qalır. sızıbsa, silmək yox, söndürmək lazımdır.',
        en: 'a key that is written down “just for now” is in the history after one commit. if it has leaked, deleting is not enough: switch it off.',
      },
    },
    {
      title: { az: 'mətni birinci blokda axtarmaq', en: 'looking for the text in the first block' },
      wrong: csharp(thinkingStart + byPlace + '\n' + answerJson + fakeServer, 'where is the text?', byPlace),
      right: csharp(thinkingStart + byType + '\n' + answerJson + fakeServer, 'tea is 2 manat.', byType),
      why: {
        az: 'bu cavabda (biz yazmışıq) birinci blok düşünmə blokudur, mətn ikincidir. `Content[0]` bir gün işləyir, o biri gün yox. blokları gəz və tipinə bax.',
        en: 'in this answer (we wrote it) the first block is a thinking block, and the text comes second. `Content[0]` works on one day and fails on the next. go through the blocks and look at the type.',
      },
    },
    {
      title: { az: 'hər xətada təkrar göndərmək', en: 'sending it again after every error' },
      wrong: csharp(statusStart + wrongKey + againAndAgain + '\n' + statusEnd, 'again!\nagain!\nagain!', againAndAgain),
      right: csharp(statusStart + wrongKey + stopAt401 + '\n' + statusEnd, 'check the key', stopAt401),
      why: {
        az: 'server hər dəfə 401 qaytarır, key isə öz-özünə düzəlmir. keçici xətaları SDK onsuz da özü təkrar edir. sənin `catch`-in insana nə etməli olduğunu deməlidir.',
        en: 'the server returns 401 every time, and the key does not repair itself. the SDK already retries the errors that can pass. your `catch` should tell a person what to do.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'API çağırışı: bir HTTP sorğusu gedir, bir JSON cavabı gəlir. SDK zərfi sənin yerinə hazırlayır.', en: 'an API call: one HTTP request goes out, one JSON response comes back. an SDK packs the envelope for you.' },
      { az: 'key yalnız environment variable-da və ya user secrets-dədir. sızıbsa: söndür, yenisini al, istifadəyə bax.', en: 'the key only lives in an environment variable or in user secrets. if it leaks: switch it off, make a new one, look at the usage.' },
      { az: '`IChatClient` fərqli şirkətlər üçün ortaq interface-dir, testdə arxasında saxta model dura bilər.', en: '`IChatClient` is a common interface for different companies, and in a test a fake model can stand behind it.' },
      { az: '400 və 401: gözləmək kömək etmir, düzəlt. 429, 500, 529: gözlə və təkrar et, amma həddi olsun.', en: '400 and 401: waiting does not help, fix it. 429, 500, 529: wait and retry, but with a limit.' },
      { az: '200 “cavab bütövdür” demək deyil. `stop_reason`-a bax: `end_turn`, `max_tokens`, `refusal`.', en: '200 does not mean “the answer is whole”. look at the `stop_reason`: `end_turn`, `max_tokens`, `refusal`.' },
      { az: 'bloku yerinə görə yox, tipinə görə seç.', en: 'pick a block by its type, not by its position.' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'xəzri zərflərlə qayıdıb. hər birinə nə edək?', en: 'xəzri is back with the envelopes. what do we do with each one?' },
    customers: [
      { who: 'xezri', order: { az: '401! “möhür səhvdir” dedilər.', en: '401! they said the seal is wrong.' }, answers: [{ az: 'key-i yoxla', en: 'check the key' }, { az: 'gözlə və təkrar et', en: 'wait and retry' }, { az: '`max_tokens`-i artır', en: 'raise `max_tokens`' }] },
      { who: 'dolma', order: { az: '529. doludur.', en: '529. full.' }, answers: [{ az: 'gözlə və təkrar et', en: 'wait and retry' }, { az: 'key-i yoxla', en: 'check the key' }, { az: 'cavabı göstər', en: 'show the answer' }] },
      { who: 'samo', order: { az: '200 gəldi, amma `stop_reason` `max_tokens`-dir, əzizim.', en: 'a 200, my dear, but the `stop_reason` is `max_tokens`.' }, answers: [{ az: 'cavab kəsilib, həddi artır', en: 'it was cut, raise the limit' }, { az: 'cavabı olduğu kimi göstər', en: 'show the answer as it is' }, { az: 'yeni key al', en: 'get a new key' }] },
      { who: 'lale', order: { az: '200 və `end_turn`. nəhayət!', en: '200 and `end_turn`. finally!' }, answers: [{ az: 'mətn blokunu oxu', en: 'read the text block' }, { az: 'gözlə və təkrar et', en: 'wait and retry' }, { az: 'key-i söndür', en: 'switch the key off' }] },
      { who: 'kamran', order: { az: 'key-i GitHub-da tapdım!', en: 'i found the key on GitHub!' }, answers: [{ az: 'key-i dərhal söndür', en: 'switch the key off now' }, { az: 'faylı sil, bəsdir', en: 'delete the file, done' }, { az: 'gözlə və təkrar et', en: 'wait and retry' }] },
      { who: 'nergiz', order: { az: '400! guya sorğunun forması səhvdir.', en: '400! they claim my request has the wrong form.' }, answers: [{ az: 'sorğunu düzəlt', en: 'fix the request' }, { az: 'eynisini təkrar göndər', en: 'send the same again' }, { az: 'yeni key al', en: 'get a new key' }] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Claude API: errors', url: 'https://platform.claude.com/docs/en/api/errors' },
    { title: 'Claude API: models', url: 'https://platform.claude.com/docs/en/models/overview' },
    { title: 'Claude API: API keys', url: 'https://platform.claude.com/docs/en/manage-claude/api-keys' },
    { title: 'Claude API: stop reasons', url: 'https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons' },
    { title: 'OpenAI: quickstart', url: 'https://developers.openai.com/api/docs/quickstart' },
    { title: 'OpenAI: models', url: 'https://developers.openai.com/api/docs/models' },
    { title: 'Microsoft Learn: IChatClient', url: 'https://learn.microsoft.com/en-us/dotnet/ai/ichatclient' },
    { title: 'Microsoft Learn: app secrets in development', url: 'https://learn.microsoft.com/en-us/aspnet/core/security/app-secrets' },
  ],
}
