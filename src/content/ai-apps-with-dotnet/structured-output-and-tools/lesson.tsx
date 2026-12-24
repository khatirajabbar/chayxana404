import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import { answerJson, chatPackage, csharp, fakeServer } from '../fakeModel'
import {
  AutoRound, ChattyJson, CleanJson, CutOrder, EmptyForm, ErrorRound, FilledForm, FormProps, GoodOrder, HonestGap, HugeOrder,
  MissingField, NoEnd, OtherForm, PizzaOrder, ToolCard, TwoRounds, Wish, WishAnswered, WishForgotten,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (both: string): LocalizedText => ({ az: both, en: both })
const json = (code: string): Example => ({ language: 'json', code })

// ---- part 1 ----

const jsonStart = '#:property PublishAot=false\nusing System.Text.Json;\n\n'
const orderClass = `class Order
{
    public string Drink { get; set; } = "";
    public int Glasses { get; set; }
}`
const parse = (answer: string) => `// the model wrote (we made it up):
string answer = """
    ${answer}
    """;
var order = JsonSerializer
    .Deserialize<Order>(answer,
        JsonSerializerOptions.Web)!;
Console.WriteLine(
    $"{order.Glasses} x {order.Drink}");

${orderClass}`
// The class is only shown in the first example.
const parsed = (answer: string, prints: string, withClass = false) =>
  csharp(jsonStart + parse(answer), prints, withClass ? parse(answer) : parse(answer).replace('\n\n' + orderClass, ''))

const toObject: Part = {
  title: { az: 'cümlə yox, obyekt', en: 'an object instead of a sentence' },
  paragraphs: [
    {
      az: 'model mətn yazır. insan “iki çay, buyurun” cümləsini başa düşür, proqrama isə ayrı-ayrı dəyərlər lazımdır: hansı məhsul, neçə stəkan. ona görə modeldən JSON istəyirik.',
      en: 'a model writes text. a person understands “two teas, here you are”, but a program needs separate values: which product, how many glasses. so we ask the model for JSON.',
    },
    {
      az: 'JSON-u C# obyektinə çevirməyə deserialize deyilir. bunu .NET-in `JsonSerializer` class-ı edir: `"drink"` adlı dəyəri `Drink` property-sinə qoyur. `JsonSerializerOptions.Web` JSON-dakı kiçik hərflə başlayan adları tanıması üçündür.',
      en: 'turning JSON into a C# object is called deserializing. the .NET class `JsonSerializer` does it: it puts the value named `"drink"` into the property `Drink`. `JsonSerializerOptions.Web` makes it accept names in JSON that start with a small letter.',
    },
    {
      az: '“yalnız JSON yaz” xahişdir. model çox vaxt əməl edir, amma həmişə yox: qabağına salam yaza, bir sahəni buraxa bilər.',
      en: '“write only JSON” is a request. the model mostly follows it, but not always: it can write a greeting in front or leave out a field.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo modeldir və çox danışmağı sevir. nə yazsın?', en: 'samo plays the model, and he loves to talk. what does he write?' },
  choices: [
    {
      label: { az: 'təmiz JSON', en: 'clean JSON' },
      mood: 'calm',
      says: { az: 'şeirsiz… çətin oldu, əzizim.', en: 'without a poem… that was hard, my dear.' },
      example: parsed('{ "drink": "tea", "glasses": 2 }', '2 x tea', true),
      meaning: {
        az: 'mətn obyekt oldu: `order.Glasses` artıq `int`-dir, onunla hesablamaq olar. (`"""` çoxsətirli mətnin başı və sonudur.)',
        en: 'the text became an object: `order.Glasses` is an `int` now, and you can calculate with it. (`"""` starts and ends a text of several lines.)',
      },
      Picture: CleanJson,
    },
    {
      label: { az: '“əlbəttə, əzizim! …”', en: '“of course, my dear! …”' },
      mood: 'loving',
      says: { az: 'salam vermədən olar? ayıbdır!', en: 'without saying hello? how rude!' },
      example: parsed('sure! { "drink": "tea", "glasses": 2 }', 'Unhandled exception. System.Text.Json.JsonException: \'s\' is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.'),
      meaning: {
        az: 'JSON düzdür, qabağındakı bir söz isə hər şeyi pozdu: `JsonSerializer` mətnin birinci hərfindən JSON gözləyir. insan üçün nəzakət olan şey burada exception-dur.',
        en: 'the JSON itself is fine, but one word in front of it spoiled everything: `JsonSerializer` expects JSON from the very first letter. what is polite for a person is an exception here.',
      },
      Picture: ChattyJson,
    },
    {
      label: { az: 'bir sahə yoxdur', en: 'one field is missing' },
      mood: 'smug',
      says: { az: 'sayını soruşmadın ki, əzizim.', en: 'you never asked how many, my dear.' },
      example: parsed('{ "drink": "tea" }', '0 x tea'),
      meaning: {
        az: 'xəta yoxdur, bu daha pisdir: `Glasses`-in tipi `int`-dir, ona görə öz standart dəyəri olan 0-da qaldı. proqram “qonaq sıfır istəyib” ilə “model sayı yazmayıb” arasındakı fərqi görmür.',
        en: 'there is no error, and that is worse: `Glasses` is an `int`, so it kept its default value 0. the program can’t tell “the guest wants zero” from “the model did not write a number”.',
      },
      Picture: MissingField,
    },
  ],
}

// ---- part 2 ----

const claudeStart = `#:package Anthropic@13.25.0
#:property PublishAot=false
using System.Text.Json;
using Anthropic;
using Anthropic.Models.Messages;
using Anthropic.Services;
`
const structuredStart = claudeStart + `
var request = new MessageCreateParams
{
    Model = Model.ClaudeOpus5_6,
    MaxTokens = 1024,
    Messages = [new UserMessageParam
        { Content = "two teas, please" }],
};
// We wrote this answer.
string words = """{ "drink": "tea", "glasses": 2 }""";
var client = new FakeServer((200, Answer("end_turn",
    $$"""{ "type": "text", "text": {{JsonSerializer.Serialize(words)}} }"""
    ))).Client();

`
const structuredCall = `var answer = await client.Messages
    .Create<Order>(request);

foreach (var block in answer.Content)
{
    if (block.Parsed() is Order order)
    {
        Console.WriteLine(
            $"{order.Glasses} x {order.Drink}");
    }
}`
const honest = `// the model wrote (we made it up):
string answer = """
    { "drink": "tea" }
    """;
var order = JsonSerializer
    .Deserialize<Order>(answer,
        JsonSerializerOptions.Web)!;
if (order.Glasses == null)
{
    Console.WriteLine("how many glasses?");
}

class Order
{
    public string Drink { get; set; } = "";
    public int? Glasses { get; set; }
}`

const schema: Part = {
  title: { az: 'structured output: boş vərəqi əvvəlcədən ver', en: 'structured output: hand over the empty form first' },
  paragraphs: [
    {
      az: 'xahiş etmək əvəzinə sorğu ilə birlikdə JSON schema göndərə bilərsən. schema boş anket kimidir: hansı sahələr var, hər birinin tipi nədir, hansı mütləqdir.',
      en: 'instead of only asking nicely, you can send a JSON schema with the request. a schema is like an empty form: which fields there are, what type each one has, and which ones are required.',
    },
    {
      az: 'API modelin cavabını bu formaya məcbur edir. buna structured output deyilir. artıq salam, izah və ya unudulmuş sahə olmur, bir şərtlə: cavab normal bitib. `refusal` və ya `max_tokens` olanda forma yarımçıq qala bilər.',
      en: 'the API then holds the model’s answer to this form. that is called structured output. no more greetings, explanations or forgotten fields, on one condition: the answer ended normally. with `refusal` or `max_tokens` the form can be left unfinished.',
    },
    {
      az: 'C#-da schema-nı əl ilə yazmırsan: SDK onu sənin class-ından düzəldir. sahə mütləqdirsə, amma qonaq onu deməyibsə, model nəsə uydura bilər. ona görə belə sahəni `int?` yaz: SDK onu mütləq sahələrdən çıxarır.',
      en: 'in C# you don’t write the schema by hand: the SDK builds it from your class. if a field is required but the guest never said it, the model may make something up. so write such a field as `int?`: the SDK then takes it off the required list.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud anket düzəldib. harasına baxaq?', en: 'noxud has made a form. what shall we look at?' },
  choices: [
    {
      label: same('`Create<Order>`'),
      mood: 'happy',
      says: { az: 'class verdim, class aldım. dahiyəm!', en: 'class in, class out. i am a genius!' },
      example: csharp(structuredStart + structuredCall + '\n' + answerJson + '\n' + orderClass + '\n' + fakeServer, '2 x tea', structuredCall),
      meaning: {
        az: '`<Order>` SDK-ya “cavab bu class-a uyğun olsun” deyir, `Parsed()` hazır obyekti verir, `is Order order` isə ona `order` adını qoyur. `Order` class-ı əvvəlki ilə eynidir. cavab kəsilibsə, bu kod exception atır: növbəti hissəyə bax. (SDK əsldir, cavabı biz yazmışıq.)',
        en: '`<Order>` tells the SDK “the answer has to fit this class”, `Parsed()` gives you the finished object, and `is Order order` names it `order`. the class `Order` is the same as before. if the answer was cut, this code throws an exception: see the next part. (the SDK is real, we wrote the answer.)',
      },
      Picture: FilledForm,
    },
    {
      label: { az: 'göndərilən schema', en: 'the schema that is sent' },
      mood: 'smug',
      says: { az: 'anketdə şeir üçün yer yoxdur. bilərəkdən!', en: 'the form has no space for poems. on purpose!' },
      example: json('"output_config": {\n  "format": {\n    "type": "json_schema",\n    "schema": {\n      "type": "object",\n      "properties": {\n        "drink": { "type": "string" },\n        "glasses": { "type": "integer" }\n      },\n      "required": ["drink", "glasses"],\n      "additionalProperties": false\n    }\n  }\n}'),
      meaning: {
        az: 'bunu biz yazmadıq: əvvəlki düymədəki kod işləyəndə SDK `Order` class-ından düzəldib sorğuya qoydu. `required` “mütləq yaz”, `additionalProperties: false` isə “başqa heç nə əlavə etmə” deməkdir.',
        en: 'we did not write this: when the code of the first button ran, the SDK built it from the class `Order` and put it into the request. `required` means “must be there”, and `additionalProperties: false` “add nothing else”.',
      },
      Picture: EmptyForm,
    },
    {
      label: { az: 'OpenAI-da', en: 'at OpenAI' },
      mood: 'calm',
      says: { az: 'eyni anket, başqa qovluq.', en: 'the same form in another folder.' },
      example: json('"text": {\n  "format": {\n    "type": "json_schema",\n    "name": "order",\n    "strict": true,\n    "schema": {\n      // the same schema as before\n    }\n  }\n}'),
      meaning: {
        az: 'schema-nın özü eynidir, yeri və ətrafı başqadır: `output_config` yerinə `text`, üstəlik `name` və `strict`. imtina olanda da cavab bu formaya uyğun gəlmir, ayrıca `refusal` kimi gəlir.',
        en: 'the schema itself is the same, only its place is different: `text` instead of `output_config`, plus a `name` and `strict`. a refusal does not fit the form here either, it comes separately as a `refusal`.',
      },
      Picture: OtherForm,
    },
    {
      label: { az: 'qonaq sayı deməyib', en: 'the guest never said how many' },
      mood: 'shocked',
      says: { az: 'bilmirəm deməyə də yer lazımdır!', en: 'a form needs room for “i don’t know”!' },
      example: csharp(jsonStart + honest, 'how many glasses?', honest),
      meaning: {
        az: '`int?` “ədəd və ya `null`” deməkdir. model sahəni yazmayıb, ona görə `Glasses` 0 yox, `null` qaldı, proqram da qonaqdan soruşur. (schema-nı əl ilə yazanda başqa yol da var: sahə mütləq qalır, tipi isə `["integer", "null"]` olur. OpenAI-ın structured output-u bu yolu tələb edir.)',
        en: '`int?` means “a number or `null`”. the model left the field out, so `Glasses` stayed `null` and not 0, and the program asks the guest. (if you write the schema by hand, there is another way: the field stays required, and its type is `["integer", "null"]`. structured output at OpenAI demands this way.)',
      },
      Picture: HonestGap,
    },
  ],
}

// ---- part 3 ----

const checkOrder = (stop: string, answer: string) => `// the model wrote (we made it up):
string stop = "${stop}";
string answer = """
    ${answer}
    """;
Console.WriteLine(Check(stop, answer));` + checkMethod
const checkMethod = `

string Check(string stop, string answer)
{
    if (stop != "end_turn")
    {
        return "not finished";
    }
    Order order = Read(answer);
    if (!menu.Contains(order.Drink))
    {
        return "not on the menu";
    }
    if (order.Glasses < 1 || order.Glasses > 10)
    {
        return "ask lale";
    }
    return "take the order";
}`
// The method is only shown in the first example.
const checkedOrder = (stop: string, answer: string, prints: string, withMethod = false) =>
  csharp(jsonStart + 'var menu = new List<string> { "tea", "cake" };\n\n' + checkOrder(stop, answer) + '\n\nstatic Order Read(string answer) =>\n    JsonSerializer.Deserialize<Order>(\n        answer, JsonSerializerOptions.Web)!;\n\n' + orderClass, prints, withMethod ? checkOrder(stop, answer) : checkOrder(stop, answer).replace(checkMethod, ''))

const rightForm: Part = {
  title: { az: 'forma düzdür, bəs içi?', en: 'the form is right, but what about the content?' },
  paragraphs: [
    {
      az: 'schema yalnız formaya zəmanət verir: `glasses` tam ədəddir. o ədədin ağlabatan olduğuna zəmanət vermir. 500 də tam ədəddir.',
      en: 'a schema only guarantees the form: `glasses` is a whole number. it does not guarantee that the number makes sense. 500 is a whole number too.',
    },
    {
      az: 'ona görə sıra belədir: əvvəl stop reason-a bax, sonra JSON-u obyektə çevir, sonra dəyərləri öz qaydalarınla yoxla. modelin yazdığı hər şeyə saytdakı anketi dolduran naməlum adamın yazısı kimi bax.',
      en: 'so the order is: first look at the stop reason, then turn the JSON into an object, then check the values with your own rules. treat everything a model writes like a form that a stranger filled in on your website.',
    },
    {
      az: 'qiymət, endirim, icazə kimi şeyləri modeldən ümumiyyətlə alma, onları öz məlumatlarından oxu. modelin işi qonağın cümləsini başa düşməkdir.',
      en: 'things like prices, discounts and permissions should not come from the model at all: read them from your own data. the model’s job is to understand the sentence of the guest.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran doldurulmuş anketi yoxlayır. içində nə var?', en: 'kamran checks the finished form. what does it say?' },
  choices: [
    {
      label: { az: '2 çay', en: '2 teas' },
      mood: 'calm',
      says: { az: 'şübhəli dərəcədə normaldır.', en: 'suspiciously normal.' },
      example: checkedOrder('end_turn', '{ "drink": "tea", "glasses": 2 }', 'take the order', true),
      meaning: {
        az: '`Read` JSON-u obyektə çevirən kiçik method-dur (bütün fayldadır), `menu` isə `tea` və `cake`-dir. üç yoxlamanın üçü də keçdi: cavab bütövdür, çay menyudadır, say 1 ilə 10 arasındadır. sifarişi yalnız indi qəbul edirik.',
        en: '`Read` is a small method that turns the JSON into an object (see the whole file), and `menu` holds `tea` and `cake`. it passed all three checks: the answer is whole, tea is on the menu, and the number is between 1 and 10. only now do we take the order.',
      },
      Picture: GoodOrder,
    },
    {
      label: { az: '500 çay', en: '500 teas' },
      mood: 'shocked',
      says: { az: 'beş yüz?! kim bu qədər susayıb?', en: 'five hundred?! who is that thirsty?' },
      example: checkedOrder('end_turn', '{ "drink": "tea", "glasses": 500 }', 'ask lale'),
      meaning: {
        az: 'JSON düzgündür, schema razıdır, sifariş isə inandırıcı deyil. həddi C# qoyur, qərarı isə insan verir. bəzi API-lər schema-da minimum və maksimumu ya qəbul etmir, ya da nəzərə almır, ona görə yoxlama kodda olmalıdır. `Check` “2 çay”dakı ilə eynidir (bütün fayldadır).',
        en: 'the JSON is valid and the schema is happy, but the order is hard to believe. C# sets the limit, and a person decides. some APIs reject or ignore a minimum and maximum in a schema, so the check belongs in the code. `Check` is the same as at “2 teas” (see the whole file).',
      },
      Picture: HugeOrder,
    },
    {
      label: { az: '1 pizza', en: '1 pizza' },
      mood: 'furious',
      says: { az: 'bu çayxanada pizza olmayıb və olmayacaq!', en: 'there has never been a pizza in this house!' },
      example: checkedOrder('end_turn', '{ "drink": "pizza", "glasses": 1 }', 'not on the menu'),
      meaning: {
        az: 'pizza da `string`-dir. nəyin mövcud olduğunu yalnız sənin məlumatların bilir. (schema-da icazəli dəyərlərin siyahısını, `enum`-u vermək də olar, menyu isə hər gün dəyişə bilər.) `Check` “2 çay”dakı ilə eynidir (bütün fayldadır).',
        en: 'pizza is a `string` as well. only your own data knows what exists. (a schema can also hold a list of allowed values, an `enum`, but a menu may change every day.) `Check` is the same as at “2 teas” (see the whole file).',
      },
      Picture: PizzaOrder,
    },
    {
      label: { az: 'kəsilmiş cavab', en: 'a cut answer' },
      mood: 'smug',
      says: { az: 'sübutun yarısı cırılıb. işə baxılmır.', en: 'half of the evidence is torn off. case closed.' },
      example: checkedOrder('max_tokens', '{ "drink": "te', 'not finished'),
      meaning: {
        az: 'cavab `max_tokens` həddində kəsilib. stop reason-a əvvəl baxdığımız üçün yarımçıq JSON-u heç oxumadıq. əks halda `JsonException` alardıq. həddi artırıb yenidən soruşmaq olar. `Check` “2 çay”dakı ilə eynidir (bütün fayldadır).',
        en: 'the answer was cut at the `max_tokens` limit. because we looked at the stop reason first, we never tried to read the half JSON. otherwise it would be a `JsonException`. you can raise the limit and ask again. `Check` is the same as at “2 teas” (see the whole file).',
      },
      Picture: CutOrder,
    },
  ],
}

// ---- part 4 ----

const tool: Part = {
  title: { az: 'tool: model xahiş edir, sən edirsən', en: 'a tool: the model asks, you do it' },
  paragraphs: [
    {
      az: 'model bugünkü qiyməti bilmir və sənin bazanı görmür. ona tool verə bilərsən: sənin C# method-un haqqında təsvir. tool / function calling budur (OpenAI buna function deyir).',
      en: 'the model does not know today’s price and can’t see your database. you can give it a tool: a description of one of your C# methods. this is tool calling, or function calling (OpenAI says function).',
    },
    {
      az: 'ən vacib yeri: model method-u özü işlətmir. o, “`get_price`-ı `tea` ilə çağır” yazıb dayanır, `stop_reason` da `tool_use` olur. method-u sənin proqramın işlədir və nəticəni növbəti sorğuda göndərir.',
      en: 'the most important thing: the model does not run the method. it writes “call `get_price` with `tea`” and stops, with the `stop_reason` `tool_use`. your program runs the method and sends the result in the next request.',
    },
    {
      az: 'model hansı tool-un lazım olduğunu təsvirdən anlayır. ona görə təsvirdə tool-un nə etdiyini, nə vaxt lazım olduğunu və nə qaytardığını yaz.',
      en: 'the model finds the right tool by its description. so write what the tool does, when it is needed and what it returns.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud indi modeldir: mətbəxə girə bilmir, yalnız kağız ötürür. hansı kağıza baxaq?', en: 'noxud is the model now: he can’t enter the kitchen, he only passes notes. which note do we read?' },
  choices: [
    {
      label: { az: 'tool-un təsviri', en: 'the description of the tool' },
      mood: 'calm',
      says: { az: 'demək, qiyməti soruşmaq olar. yazdım.', en: 'so i may ask for a price. noted.' },
      example: json('{\n  "name": "get_price",\n  "description": "Returns today’s price of\n    one drink in manat. Use it for every\n    question about prices.",\n  "input_schema": {\n    "type": "object",\n    "properties": {\n      "drink": { "type": "string" }\n    },\n    "required": ["drink"]\n  }\n}'),
      meaning: {
        az: 'bunu hər sorğuda `tools` siyahısında göndərirsən. `input_schema` artıq tanışdır: method-un parametrləri üçün anketdir. (təsviri oxunaqlı olsun deyə üç sətrə böldük, əsl JSON-da bir sətirdir. OpenAI-da sahənin adı `parameters`-dir.)',
        en: 'you send this in the list `tools` with every request. you know `input_schema` already: it is a form for the parameters of the method. (we broke the description into three lines to make it readable, in real JSON it is one. at OpenAI the field is called `parameters`.)',
      },
      Picture: ToolCard,
    },
    {
      label: { az: 'modelin xahişi', en: 'the wish of the model' },
      mood: 'happy',
      says: { az: 'xahiş yazdım. indi gözləyirəm. acam da.', en: 'i wrote my wish. now i wait. hungry, too.' },
      example: json('{\n  "role": "assistant",\n  "content": [\n    {\n      "type": "tool_use",\n      "id": "toolu_1",\n      "name": "get_price",\n      "input": { "drink": "tea" }\n    }\n  ],\n  "stop_reason": "tool_use"\n}'),
      meaning: {
        az: 'hələ heç nə işləməyib, bu yalnız mətndir. `id` bu xahişin nömrəsidir. `input` da modelin yazısıdır, ona görə method-u işlətməzdən əvvəl yoxlanır. (forma sənəddəndir, qısaldılıb, dəyərlər bizimdir.)',
        en: 'nothing has run yet, this is only text. the `id` is the number of this wish. the `input` was written by the model too, so check it before you run the method. (the shape is from the documentation, shortened, the values are ours.)',
      },
      Picture: Wish,
    },
    {
      label: { az: 'proqramın cavabı', en: 'the answer of the program' },
      mood: 'loving',
      says: { az: 'iki manat! indi cümlə qura bilərəm.', en: 'two manat! now i can write a sentence.' },
      example: json('{\n  "role": "user",\n  "content": [\n    {\n      "type": "tool_result",\n      "tool_use_id": "toolu_1",\n      "content": "2"\n    }\n  ]\n}'),
      meaning: {
        az: 'növbəti sorğuda sual, modelin xahişi və bu nəticə birlikdə gedir. `tool_use_id` nəticənin hansı xahişə aid olduğunu deyir. OpenAI-da eyni cütlük `function_call` və `function_call_output`-dur, onları `call_id` bağlayır.',
        en: 'the next request holds the question, the wish of the model and this result together. `tool_use_id` says which wish the result belongs to. at OpenAI the same pair is called `function_call` and `function_call_output`, joined by a `call_id`.',
      },
      Picture: WishAnswered,
    },
    {
      label: { az: 'cavab unudulub', en: 'the answer is forgotten' },
      mood: 'crying',
      says: { az: 'xahişim cavabsız qaldı! 404 kimi.', en: 'nobody answered my wish! like a 404.' },
      example: json('// status 400\n{\n  "type": "error",\n  "error": {\n    "type": "invalid_request_error",\n    "message": "...`tool_use` ids were\n      found without `tool_result` blocks\n      immediately after..."\n  }\n}'),
      meaning: {
        az: 'hər `tool_use`-dan dərhal sonra ona aid `tool_result` gəlməlidir, yoxsa API bütün sorğunu qəbul etmir. model bir dəfəyə iki xahiş yazıbsa, ikisinə də cavab ver. (mətn rəsmi sənəddəndir, qısaldılıb.)',
        en: 'every `tool_use` must be followed at once by its `tool_result`, or the API rejects the whole request. if the model wrote two wishes at a time, answer both. (the text comes from the official documentation, shortened.)',
      },
      Picture: WishForgotten,
    },
  ],
}

// ---- part 5 ----

const loopStart = claudeStart + `
var getPrice = new Tool
{
    Name = "get_price",
    Description = "Returns today's price of one drink in manat. "
        + "Use it for every question about prices.",
    InputSchema = new InputSchema(
        new Dictionary<string, JsonElement>
        {
            ["properties"] = JsonSerializer.SerializeToElement(
                new { drink = new { type = "string" } }),
            ["required"] = JsonSerializer.SerializeToElement(
                new[] { "drink" }),
        }),
};
List<MessageParam> messages =
    [new UserMessageParam { Content = "what does it cost?" }];
`
const loop = `for (int step = 1; step <= 3; step++)
{
    var answer = await AskAsync(messages);
    messages.Add(FromModel(answer));
    if (answer.StopReason != "tool_use")
    {
        Console.WriteLine(TextOf(answer));
        break;
    }
    messages.Add(RunTools(answer));
}
Console.WriteLine($"asked: {server.Count}");`
const runTools = `UserMessageParam RunTools(Message answer)
{
    var results = new List<ContentBlockParam>();
    foreach (var block in answer.Content)
    {
        if (block.TryPickToolUse(out var wish))
        {
            string drink = "";
            if (wish.Input.TryGetValue(
                "drink", out var value))
            {
                drink = value.ToString();
            }
            results.Add(Answered(wish.ID, drink));
        }
    }
    return new UserMessageParam { Content = results };
}
`
const answered = `ToolResultBlockParam Answered(
    string id, string drink)
{
    try
    {
        int price = GetPrice(drink);
        return new() { ToolUseID = id,
            Content = $"{price}" };
    }
    catch (ArgumentException problem)
    {
        return new() { ToolUseID = id,
            Content = problem.Message,
            IsError = true };
    }
}`
const loopEnd = `

Task<Message> AskAsync(List<MessageParam> messages) =>
    server.Client().Messages.Create(new MessageCreateParams
    {
        Model = Model.ClaudeOpus5_6,
        MaxTokens = 1024,
        Messages = messages,
        Tools = [getPrice],
    });

// The answer of the model goes back exactly as it came.
static AssistantMessageParam FromModel(Message answer) => new()
{
    Content = answer.Content
        .Select(block => new ContentBlockParam(block.Json))
        .ToList(),
};

static string TextOf(Message answer)
{
    foreach (var block in answer.Content)
    {
        if (block.TryPickText(out var text))
        {
            return text.Text;
        }
    }
    return "";
}

` + runTools + '\n' + answered + `

static int GetPrice(string drink)
{
    Console.WriteLine($"GetPrice({drink})");
    var prices = new Dictionary<string, int> { ["tea"] = 2, ["cake"] = 5 };
    if (!prices.ContainsKey(drink))
    {
        throw new ArgumentException("not on the menu");
    }
    return prices[drink];
}

// The two kinds of answers. We wrote both.
static (int, string) Wish(string drink) => (200, Answer("tool_use",
    $$"""{ "type": "tool_use", "id": "toolu_1", "name": "get_price", "input": { "drink": "{{drink}}" } }"""));
static (int, string) Says(string text) => (200, Answer("end_turn",
    $$"""{ "type": "text", "text": "{{text}}" }"""));
` + answerJson + fakeServer
const serverLine = (replies: string) => `var server = new FakeServer(\n    ${replies});\n`
const looped = (replies: string, prints: string, shown = '') => {
  const visible = shown || serverLine(replies) + loop
  return csharp(loopStart + '\n' + serverLine(replies) + loop + loopEnd, prints, visible)
}

const autoShown = `IChatClient chat = model.AsBuilder()
    .UseFunctionInvocation()
    .Build();
var options = new ChatOptions
{
    Tools = [AIFunctionFactory.Create(
        GetPrice, "get_price")],
};
var answer = await chat.GetResponseAsync(
    "how much is tea?", options);
Console.WriteLine(answer.Text);`
const autoMethod = `

[Description("Today's price of a drink")]
static int GetPrice(string drink)
{
    Console.WriteLine($"GetPrice({drink})");
    return 2;
}`
const auto = chatPackage.replace('using Microsoft', 'using System.ComponentModel;\nusing Microsoft') + `
// We wrote both answers: first a wish, then a sentence.
var model = new FakeModel(
    new FunctionCallContent("call_1", "get_price",
        new Dictionary<string, object?> { ["drink"] = "tea" }),
    new TextContent("tea is 2 manat."));

` + autoShown + autoMethod + `

class FakeModel(params AIContent[] answers) : IChatClient
{
    int next = 0;

    public Task<ChatResponse> GetResponseAsync(
        IEnumerable<ChatMessage> messages,
        ChatOptions? options = null,
        CancellationToken token = default)
    {
        var message = new ChatMessage(
            ChatRole.Assistant, [answers[next]]);
        next++;
        return Task.FromResult(new ChatResponse(message));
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

const rounds: Part = {
  title: { az: 'dövr: xahiş, nəticə, yenə sual', en: 'the loop: wish, result, ask again' },
  paragraphs: [
    {
      az: 'bir sual bir neçə sorğu ola bilər. proqram dövrdə işləyir: modeldən soruş, `tool_use` gəlibsə, method-u işlət, nəticəni siyahıya əlavə et və yenə soruş. başqa stop reason gələndə dayan.',
      en: 'one question can take several requests. the program works in a loop: ask the model; if a `tool_use` comes, run the method, add the result to the list and ask again. stop at any other stop reason.',
    },
    {
      az: 'dövrün həddi olmalıdır. model eyni şeyi təkrar-təkrar istəyə bilər, hər sorğu isə vaxt və token aparır.',
      en: 'the loop needs a limit. a model can ask for the same thing again and again, and every request costs time and tokens.',
    },
    {
      az: 'method xəta verəndə proqram dağılmamalıdır. xətanı da nəticə kimi, `is_error` işarəsi ilə göndər: model onu oxuyub qonağa izah edə və ya başqa yol seçə bilər.',
      en: 'when a method fails, the program must not crash. send the error as a result too, marked with `is_error`: the model can read it and explain it to the guest, or try another way.',
    },
    {
      az: 'tool yazır, silir və ya pul xərcləyirsə, onu işlətməzdən əvvəl insandan təsdiq al. tool-un qaytardığı mətn də yad mətndir: “prompt injection və LLM təhlükəsizliyi” dərsini xatırla.',
      en: 'if a tool writes, deletes or spends money, ask a person before you run it. and the text that a tool returns is foreign text too: remember the lesson “prompt injection and LLM security”.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran hər addımı sayır. model nə etsin?', en: 'kamran counts every step. what does the model do?' },
  choices: [
    {
      label: { az: 'qiyməti soruşur', en: 'it asks for a price' },
      mood: 'happy',
      says: { az: 'iki sorğu, bir cavab. iş açıldı!', en: 'two requests, one answer. case solved!' },
      example: looped('Wish("tea"), Says("tea is 2 manat.")', 'GetPrice(tea)\ntea is 2 manat.\nasked: 2'),
      meaning: {
        az: 'birinci sorğuya xahiş gəldi, `GetPrice` işlədi, ikinci sorğuya isə mətn. SDK və method əsldir, modelin iki cavabını (`Wish` və `Says`) biz yazmışıq. `FromModel` cavabı siyahıya olduğu kimi qoyur, `RunTools` xahişləri yerinə yetirir (bütün fayldadır).',
        en: 'the first request brought a wish, `GetPrice` ran, and the second request brought the text. the SDK and the method are real, we wrote the two answers of the model (`Wish` and `Says`). `FromModel` puts an answer into the list as it came, and `RunTools` fulfils the wishes (see the whole file).',
      },
      Picture: TwoRounds,
    },
    {
      label: { az: 'pizzanın qiymətini soruşur', en: 'it asks for the price of pizza' },
      mood: 'smug',
      says: { az: 'xəta da ifadədir. protokola yaz!', en: 'an error is a statement too. write it down!' },
      example: looped('Wish("pizza"), Says("we have no pizza.")', 'GetPrice(pizza)\nwe have no pizza.\nasked: 2', answered),
      meaning: {
        az: 'dövr eynidir, burada nəticəni hazırlayan method-u göstəririk. `GetPrice` exception atdı, `catch` isə onu `IsError = true` olan nəticəyə çevirdi. proqram davam etdi. bura exception-un bütün içini yox, modelə lazım olan qısa mətni yaz.',
        en: 'the loop is the same, here we show the method that prepares the result. `GetPrice` threw an exception, and the `catch` turned it into a result with `IsError = true`. the program went on. send a short text that helps the model, not everything inside the exception.',
      },
      Picture: ErrorRound,
    },
    {
      label: { az: 'dayanmadan eyni şeyi soruşur', en: 'it keeps asking for the same thing' },
      mood: 'furious',
      says: { az: 'üç dəfə dedim: iki manat! bəsdir!', en: 'i told you three times: two manat! enough!' },
      example: looped('Wish("tea")', 'GetPrice(tea)\nGetPrice(tea)\nGetPrice(tea)\nasked: 3'),
      meaning: {
        az: 'saxta server axırıncı cavabını təkrarlayır, ona görə model hey xahiş yazır. `step <= 3` dövrü dayandırdı. hədd olmasaydı, bu proqram heç vaxt bitməzdi, hesab isə artardı.',
        en: 'the fake server repeats its last answer, so the model keeps writing wishes. `step <= 3` stopped the loop. without the limit this program would never end, and the bill would grow.',
      },
      Picture: NoEnd,
    },
    {
      label: { az: 'hazır dövr', en: 'a ready-made loop' },
      mood: 'sleepy',
      says: { az: 'dövrü başqası fırladır? mən yatdım.', en: 'somebody else runs the loop? good night.' },
      example: csharp(auto, 'GetPrice(tea)\ntea is 2 manat.', autoShown),
      meaning: {
        az: '`UseFunctionInvocation()` eyni dövrü sənin yerinə aparır, `AIFunctionFactory` isə method-dan həm schema-nı, həm təsviri çıxarır (method və onun `Description`-u bütün fayldadır). adı özün ver: yoxsa belə bir faylda tool-un adı `_Main_g_GetPrice_0_0` olur. rahatdır, amma method-lar soruşmadan işləyir: təhlükəli tool üçün təsdiqi özün qoy.',
        en: '`UseFunctionInvocation()` runs the same loop for you, and `AIFunctionFactory` takes both the schema and the description from the method (the method and its `Description` are in the whole file). give it a name yourself: without one, the tool in a file like this is called `_Main_g_GetPrice_0_0`. it is handy, but the methods run without asking: add the approval for a dangerous tool yourself.',
      },
      Picture: AutoRound,
    },
  ],
}

// ---- common mistakes ----

const minus = '// the model wrote (we made it up):\nstring answer = """\n    { "drink": "tea", "glasses": -3 }\n    """;\nvar order = JsonSerializer\n    .Deserialize<Order>(answer,\n        JsonSerializerOptions.Web)!;\n'
const noCheck = minus + 'Console.WriteLine(\n    $"{order.Glasses * 2} manat");'
const withCheck = minus + 'if (order.Glasses < 1 || order.Glasses > 10)\n{\n    Console.WriteLine("ask the guest");\n}'
const plain = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

const quiz: Question[] = [
  {
    kind: 'choice', id: 'who-runs', idea: 'tool',
    question: { az: 'model `tool_use` bloku ilə `delete_order` istədi. sifarişi kim silir?', en: 'the model asks for `delete_order` in a `tool_use` block. who deletes the order?' },
    options: [
      { az: 'proqramın, method-u işlətsə', en: 'your program, if it runs the method' },
      { az: 'model, cavabı göndərdiyi anda', en: 'the model, as soon as it sends the answer' },
      { az: 'SDK, paketi quraşdırdığın üçün', en: 'the SDK, because you installed the package' },
      { az: 'API-nin serveri, bazana qoşulub', en: 'the server of the API, through your database' },
    ],
    explanation: { az: '`tool_use` yalnız xahişdir. proqram onu yoxlaya, insandan soruşa və ya rədd edə bilər.', en: 'a `tool_use` is only a wish. the program can check it, ask a person or say no.' },
  },
  {
    kind: 'output', id: 'missing-becomes-zero', idea: 'object',
    example: csharp(jsonStart + 'string answer = """{ "name": "dolma" }""";\nvar guest = JsonSerializer\n    .Deserialize<Guest>(answer,\n        JsonSerializerOptions.Web)!;\nConsole.WriteLine(guest.Name);\nConsole.WriteLine(guest.Table);\n\nclass Guest\n{\n    public string Name { get; set; } = "";\n    public int Table { get; set; }\n}', 'dolma\n0', 'string answer = """{ "name": "dolma" }""";\nvar guest = JsonSerializer\n    .Deserialize<Guest>(answer,\n        JsonSerializerOptions.Web)!;\nConsole.WriteLine(guest.Name);\nConsole.WriteLine(guest.Table);\n\nclass Guest\n{\n    public string Name { get; set; } = "";\n    public int Table { get; set; }\n}'),
    explanation: { az: '`table` JSON-da yoxdur. xəta çıxmır, `int` standart dəyəri olan 0-da qalır.', en: '`table` is not in the JSON. there is no error, the `int` just keeps its default value 0.' },
  },
  {
    kind: 'choice', id: 'schema-promise', idea: 'schema',
    question: { az: 'schema-da `price` tam ədəddir və cavab normal bitib. nəyə əmin ola bilərsən?', en: 'in the schema `price` is a whole number, and the answer ended normally. what can you be sure of?' },
    options: [
      { az: '`price` var və tam ədəddir', en: '`price` is there and is a whole number' },
      { az: '`price` menyudakı qiymətlə eynidir', en: '`price` is the same as on the menu' },
      { az: '`price` sıfırdan böyük ədəddir', en: '`price` is a number greater than zero' },
      { az: '`price` ümumiyyətlə olmaya da bilər', en: '`price` may be missing altogether' },
    ],
    explanation: { az: 'schema formaya baxır, mənaya yox. -7 də tam ədəddir.', en: 'a schema looks at the form and not at the meaning. -7 is a whole number too.' },
  },
  {
    kind: 'output', id: 'check-table', idea: 'check',
    example: plain('int table = 40;  // from the model\nint tables = 12;\nif (table >= 1 && table <= tables)\n{\n    Console.WriteLine($"go to {table}");\n}\nelse\n{\n    Console.WriteLine("no such table");\n}', 'no such table'),
    explanation: { az: '40 düzgün `int`-dir, amma zalda 12 stol var. bunu yalnız sənin yoxlaman tutur.', en: '40 is a proper `int`, but there are 12 tables. only your own check catches that.' },
  },
  {
    kind: 'choice', id: 'first-check', idea: 'check',
    question: { az: 'structured output cavabı gəldi. birinci nəyə baxırsan?', en: 'a structured output answer has arrived. what do you look at first?' },
    options: [
      { az: 'stop reason-a: cavab bütövdürmü', en: 'the stop reason: is the answer whole' },
      { az: 'dəyərlərə: ağlabatandırmı', en: 'the values: do they make sense' },
      { az: 'heç nəyə: schema hər şeyi yoxlayıb', en: 'nothing: the schema checked it all' },
      { az: '`usage`-ə: neçə token gedib', en: '`usage`: how many tokens it took' },
    ],
    explanation: { az: 'kəsilmiş JSON-u obyektə çevirmək olmur. dəyərlərin növbəsi ondan sonradır.', en: 'JSON that was cut can’t be turned into an object. the values come after that.' },
  },
  {
    kind: 'output', id: 'loop-limit', idea: 'loop',
    example: plain('string stop = "tool_use";\nint asked = 0;\nfor (int step = 1; step <= 4; step++)\n{\n    asked++;\n    if (step == 2)\n    {\n        stop = "end_turn";\n    }\n    if (stop != "tool_use")\n    {\n        break;\n    }\n}\nConsole.WriteLine(asked);', '2'),
    explanation: { az: 'birinci addımda `tool_use`-dur, dövr davam edir. ikincidə `end_turn` gəlir və `break` işləyir.', en: 'in the first step it is `tool_use`, so the loop goes on. in the second, `end_turn` comes and `break` runs.' },
  },
  {
    kind: 'choice', id: 'two-wishes', idea: 'tool',
    question: { az: 'modelin bir cavabında iki `tool_use` bloku var. növbəti sorğuda nə olmalıdır?', en: 'one answer of the model holds two `tool_use` blocks. what has to be in the next request?' },
    options: [
      { az: 'öz id-ləri ilə iki `tool_result`', en: 'two `tool_result`s, each with its own id' },
      { az: 'yalnız birinciyə aid `tool_result`', en: 'a `tool_result` for the first one only' },
      { az: 'iki nəticənin cəmi olan bir ədəd', en: 'one number, the sum of both results' },
      { az: 'eyni sual, nəticələr olmadan', en: 'the same question without any results' },
    ],
    explanation: { az: 'bir xahiş belə cavabsız qalsa, sorğu 400 ilə qayıdır.', en: 'if even one wish has no answer, the request comes back with a 400.' },
  },
  {
    kind: 'choice', id: 'tool-throws', idea: 'loop',
    question: { az: '`GetPrice` exception atdı. dövrdə ən yaxşı davranış hansıdır?', en: '`GetPrice` threw an exception. what is best inside the loop?' },
    options: [
      { az: 'qısa mətni `is_error` ilə modelə göndərmək', en: 'send the model a short text with `is_error`' },
      { az: 'exception-u buraxmaq, proqram dayansın', en: 'let the exception go, the program may stop' },
      { az: 'xətanı gizlədib nəticəyə 0 yazmaq', en: 'hide the error and write 0 as the result' },
      { az: 'nəticə göndərmədən yenidən soruşmaq', en: 'ask again without sending a result' },
    ],
    explanation: { az: '0 yalan qiymətdir, nəticəsiz sorğu isə 400 alır. xətanı görən model qonağa düz izah edə bilər.', en: '0 would be a false price, and a request without a result gets a 400. a model that sees the error can explain it.' },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-structured', idea: 'schema',
    question: { az: 'structured output “yalnız JSON yaz” cümləsindən nə ilə fərqlənir?', en: 'how is structured output different from the sentence “write only JSON”?' },
    options: [
      { az: 'cavabı schema-ya API məcbur edir, cümlə isə xahişdir', en: 'the API holds the answer to a schema, the sentence only asks' },
      { az: 'cavabın düz olmasına zəmanət verir, cümlə isə vermir', en: 'it guarantees a correct answer, and the sentence does not' },
      { az: 'fərq yoxdur, structured output həmin cümlənin adıdır', en: 'there is none, it is only the name of that sentence' },
    ],
    explanation: { az: 'forma zəmanətlidir, məzmunu yenə sən yoxlayırsan.', en: 'the form is guaranteed, the content is still yours to check.' },
  },
  {
    kind: 'choice', id: 'k-tool-path', idea: 'tool',
    question: { az: 'tool calling-in yolu necədir?', en: 'what is the path of a tool call?' },
    options: [
      { az: 'model xahiş yazır, proqram işlədir, nəticə modelə qayıdır', en: 'the model writes a wish, the program runs it, the result goes back' },
      { az: 'proqram xahiş yazır, model method-u işlədib nəticəni verir', en: 'the program writes a wish, the model runs the method' },
      { az: 'model method-u özü işlədir və yalnız nəticəni göstərir', en: 'the model runs the method itself and only shows the result' },
    ],
    explanation: { az: 'son sözü proqram deyir: işlətmək, soruşmaq və ya rədd etmək.', en: 'the program has the last word: run it, ask first, or refuse.' },
  },
  {
    kind: 'choice', id: 'k-limit', idea: 'loop',
    question: { az: 'tool dövrünə niyə hədd qoyulur?', en: 'why does a tool loop have a limit?' },
    options: [
      { az: 'model dayanmadan tool istəyə bilər', en: 'a model may never stop asking, and that costs time and tokens' },
      { az: 'API üç sorğudan artığını onsuz da qəbul etmir', en: 'the API does not accept more than three requests anyway' },
      { az: 'C#-da `for` dövrü həddsiz yazıla bilmir', en: 'a `for` loop can’t be written without a limit in C#' },
    ],
    explanation: { az: 'həddə çatanda istifadəçiyə nə baş verdiyini deyirsən.', en: 'when the limit is reached, you tell the user what happened.' },
  },
  {
    kind: 'choice', id: 'k-description', idea: 'tool',
    question: { az: 'tool-un təsviri kim üçündür?', en: 'who is the description of a tool for?' },
    options: [
      { az: 'model üçün: tool-un nə vaxt lazım olduğunu göstərir', en: 'for the model: it learns from it when a tool is needed' },
      { az: 'compiler üçün: method-un tiplərini oradan oxuyur', en: 'for the compiler: it reads the types of the method there' },
      { az: 'yalnız başqa proqramçılar üçün, adi şərh kimi', en: 'only for other programmers, like an ordinary comment' },
    ],
    explanation: { az: 'qısa və qaranlıq təsvir səhv tool və ya heç bir tool deməkdir.', en: 'a short, vague description leads to the wrong tool, or to none.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'modeldən mətn yox, obyekt istə, ona tool-lar ver. amma cavabı sən yoxlayırsan, method-u da sən işlədirsən.',
    en: 'ask the model for an object instead of a text, and give it tools. but you check the answer, and you run the method.',
  },
  opening: {
    cast: { left: 'samo', behind: 'noxud', right: 'kamran' },
    Props: FormProps,
    shots: [
      { seconds: 2, speaker: 'noxud', text: { az: 'nə istəyirlər? adı və sayı de!', en: 'what do they want? name and number!' }, moods: { noxud: 'happy' } },
      { seconds: 2, speaker: 'samo', text: { az: 'əlbəttə, əzizim! necə gözəl sualdır…', en: 'of course, my dear! what a lovely question…' }, moods: { samo: 'loving' } },
      { seconds: 2, speaker: 'samo', text: { az: 'bir axşam, küləkli bir axşam, çay…', en: 'one evening, one windy evening, some tea…' }, moods: { samo: 'loving', noxud: 'sleepy', kamran: 'asleep' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'neçə stəkan?!', en: 'how many glasses?!' }, moods: { noxud: 'furious', samo: 'shocked', kamran: 'shocked' } },
      { seconds: 2, speaker: 'kamran', text: { az: 'bu anketi doldur. şeir üçün yer yoxdur.', en: 'fill in this form. no space for poems.' }, moods: { kamran: 'smug', samo: 'shocked' } },
      { seconds: 2, speaker: 'samo', text: { az: 'çay. iki. …ürəyim ağrıyır.', en: 'tea. two. …my heart hurts.' }, moods: { samo: 'crying', noxud: 'happy' } },
    ],
  },
  parts: [toObject, schema, rightForm, tool, rounds],
  mistakes: [
    {
      title: { az: 'dəyərə yoxlamadan inanmaq', en: 'trusting a value without a check' },
      wrong: csharp(jsonStart + noCheck + '\n\n' + orderClass, '-6 manat', noCheck),
      right: csharp(jsonStart + withCheck + '\n\n' + orderClass, 'ask the guest', withCheck),
      why: {
        az: '-3 düzgün `int`-dir, JSON da düzgündür. yoxlama olmasa, çayxana qonağa altı manat borclu qalır.',
        en: '-3 is a proper `int`, and the JSON is valid. without a check the tea house owes the guest six manat.',
      },
    },
    {
      title: { az: 'tool-un təsvirini bir sözlə yazmaq', en: 'describing a tool in one word' },
      wrong: json('{\n  "name": "get",\n  "description": "price"\n}'),
      right: json('{\n  "name": "get_price",\n  "description": "Returns today’s price of\n    one drink in manat. Use it for every\n    question about prices. It fails if the\n    drink is not on the menu."\n}'),
      why: {
        az: 'model method-un kodunu görmür, yalnız bu mətni görür. nə etdiyini, nə vaxt lazım olduğunu və nə vaxt alınmadığını yaz. (sətirlərə oxunaqlı olsun deyə böldük.)',
        en: 'the model never sees the code of your method, only this text. write what it does, when it is needed and when it fails. (we broke the lines only to make them readable.)',
      },
    },
    {
      title: { az: 'yalnız nəticəni göndərmək', en: 'sending only the result' },
      wrong: { language: 'text', code: 'request 2:\n  user:      tool_result (toolu_1): 2' },
      right: { language: 'text', code: 'request 2:\n  user:      how much is tea?\n  assistant: tool_use (toolu_1)\n  user:      tool_result (toolu_1): 2' },
      why: {
        az: 'API əvvəlki sorğunu xatırlamır. nəticənin hansı xahişə aid olduğunu bilmək üçün sual da, modelin xahişi də siyahıda qalmalıdır. bunun səbəbi növbəti dərsin mövzusudur.',
        en: 'the API does not remember the request before. to know which wish a result belongs to, the question and the wish of the model have to stay in the list. the reason is the topic of the next lesson.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`JsonSerializer.Deserialize<Order>(…)` JSON mətnini C# obyektinə çevirir. artıq söz exception verir, çatışmayan sahə isə səssizcə 0 olur.', en: '`JsonSerializer.Deserialize<Order>(…)` turns JSON into a C# object. an extra word is an exception, a missing field silently becomes 0.' },
      { az: 'structured output: schema sorğu ilə gedir və cavabın formasını təmin edir.', en: 'structured output: a schema goes with the request and secures the form of the answer.' },
      { az: 'yoxlama sırası: stop reason, JSON, dəyərlər. düz forma düz məzmun demək deyil.', en: 'the order of checks: stop reason, JSON, values. the right form does not mean the right content.' },
      { az: 'tool: model xahiş yazır (`tool_use`), proqram method-u işlədir və nəticəni göndərir (`tool_result`).', en: 'a tool: the model writes a wish (`tool_use`), the program runs the method and sends the result (`tool_result`).' },
      { az: 'hər xahişə bir nəticə, xəta olsa da (`is_error`).', en: 'one result for every wish, even if it is an error (`is_error`).' },
      { az: 'dövrün həddi, təhlükəli tool-un təsdiqi olsun.', en: 'the loop has a limit, and a dangerous tool needs approval.' },
    ],
  },
  game: {
    kind: 'order',
    task: { az: 'qonaq çayın qiymətini soruşur. addımları sıraya düz.', en: 'a guest asks for the price of tea. put the steps in order.' },
    lines: [
      'request 1: the question + the tools',
      'response 1: tool_use get_price(tea)',
      'C#: GetPrice("tea") returns 2',
      'request 2: all of it + tool_result 2',
      'response 2: "tea is 2 manat."',
      'C#: end_turn, so print the text',
    ],
    explanation: {
      az: 'model birinci cavabda yalnız xahiş yazır. method-u C# işlədir, nəticə ikinci sorğuda gedir və yalnız ondan sonra cümlə gəlir.',
      en: 'in its first response the model only writes a wish. C# runs the method, the result goes out in the second request, and only then does the sentence come.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Claude API: structured outputs', url: 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs' },
    { title: 'Claude API: define tools', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools' },
    { title: 'Claude API: handle tool calls', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls' },
    { title: 'OpenAI: structured outputs', url: 'https://developers.openai.com/api/docs/guides/structured-outputs' },
    { title: 'OpenAI: function calling', url: 'https://developers.openai.com/api/docs/guides/function-calling' },
    { title: 'Microsoft Learn: IChatClient', url: 'https://learn.microsoft.com/en-us/dotnet/ai/ichatclient' },
    { title: 'Microsoft Learn: how to deserialize JSON', url: 'https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/deserialization' },
  ],
}
