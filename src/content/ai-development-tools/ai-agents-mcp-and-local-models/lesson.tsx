import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  AsksYou, FullSize, HostClientServer, LoopDone, LoopLimit, NoTap, OffersPrompt, OffersResource, OffersTool, OneAnswer, OneSocket,
  OnMyComputer, OwnPlugs, Quantized, RunsFreely, SugarProps, ThingMissing, ToolMissing, ToolWorks, TooBig, UnknownServer,
} from './pictures'

// Plans, conversations and files: nothing here runs.
const text = (code: string): Example => ({ language: 'text', code })
const json = (code: string): Example => ({ language: 'json', code })

// Everything typed after the code came out of a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Code that src/engine runs, so nobody types the output by hand.
const run = (code: string) => ({ language: 'csharp', code, prints: 'engine' }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (both: string): LocalizedText => ({ az: both, en: both })

// ---- a tiny agent. `Model` is a method of two lines that plays the part of the LLM ----

const sweetModel = `string Model(int cubes)
{
    if (cubes < 2) { return "add sugar"; }
    return "done";
}`
const neverSweetModel = `string Model(int cubes)
{
    return "add sugar";
}`
const agent = (model: string) => `int sugar = 0;

for (int step = 1; step <= 5; step++)
{
    string next = Model(sugar);
    Console.WriteLine(step + ": " + next);
    if (next == "done") { break; }
    sugar++;
}

${model}`

const useTool = (call: string) => `Console.WriteLine(${call});

string Use(string tool, string input)
{
    if (tool != "get_price")
    {
        return "error: no such tool";
    }
    if (input == "tea") { return "2"; }
    return "error: no " + input;
}`

const checkTool = (tool: string) => `Console.WriteLine(Check("${tool}"));

string Check(string tool)
{
    if (tool == "read_orders")
    {
        return "run";
    }
    if (tool == "delete_order")
    {
        return "ask you";
    }
    return "not allowed";
}`

const loop: Part = {
  title: { az: 'agent dövrdür', en: 'an agent is a loop' },
  paragraphs: [
    {
      az: 'tək model yalnız mətn yazır. agent üç şeydən ibarətdir: model, tool-lar və dövr. model növbəti addımı deyir, proqram onu yerinə yetirir, nəticəni modelə qaytarır. model nəticəyə baxıb yenə növbəti addımı deyir.',
      en: 'a model alone only writes text. an agent is made of three things: a model, tools and a loop. the model names the next step, the program carries it out and gives the result back to the model. the model looks at the result and names the next step again.',
    },
    {
      az: 'dövr iki halda bitməlidir: model “hazırdır” deyəndə, ya da həddə çatanda. hədd addımların sayı, vaxt və ya pul ola bilər. həddi model yox, onu işlədən proqram qoyur.',
      en: 'the loop has to end in two cases: when the model says “done”, or when it reaches a limit. the limit can be a number of steps, time or money. it is set by the program around the model and not by the model.',
    },
    {
      az: 'aşağıdakı kod balaca agentdir. `Model` method-u LLM-in rolunu oynayır: əsl model yoxdur, dövr isə əsl dövrdür. `sugar++` tool-un işidir, yəni qənd atmaq.',
      en: 'the code below is a tiny agent. the method `Model` plays the part of the LLM: the model is not real, but the loop is. `sugar++` is the work of the tool, which is to add a sugar cube.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud çayı şirinləşdirir. dövr necə olsun?', en: 'noxud is making the tea sweet. what kind of loop?' },
  choices: [
    {
      label: { az: 'dövr yoxdur', en: 'no loop' },
      mood: 'smug',
      says: { az: 'məsləhət verdim. qəndi kim atacaq?', en: 'i gave advice. who adds the sugar?' },
      example: csharp(`Console.WriteLine(Model(0));\n\n${sweetModel}`, 'add sugar'),
      meaning: {
        az: 'adi chat belədir: model bir cavab yazdı və hər şey bitdi. qənd atılmadı, çayın şirin olub-olmadığını da heç kim yoxlamadı.',
        en: 'this is a plain chat: the model wrote one answer, and that was it. no sugar was added, and nobody checked if the tea is sweet.',
      },
      Picture: OneAnswer,
    },
    {
      label: { az: 'hazır olana qədər', en: 'until it is done' },
      mood: 'happy',
      says: { az: 'atdım, baxdım, atdım, baxdım. şirindir!', en: 'add, look, add, look. it is sweet!' },
      example: csharp(agent(sweetModel), '1: add sugar\n2: add sugar\n3: done'),
      meaning: {
        az: 'hər addımda model yeni vəziyyətə baxır. iki qənddən sonra `done` deyir, `break` dövrü dayandırır. kod yazan agent də belədir: dəyiş, testi işə sal, nəticəyə bax.',
        en: 'in every step the model looks at the new situation. after two cubes it says `done`, and `break` stops the loop. a coding agent does the same: change, run the tests, look at the result.',
      },
      Picture: LoopDone,
    },
    {
      label: { az: '“hazırdır” heç gəlmir', en: 'it never says “done”' },
      mood: 'shocked',
      says: { az: 'beş qənd! əlimi kim tutdu?!', en: 'five cubes! who grabbed my hand?!' },
      example: csharp(agent(neverSweetModel), '1: add sugar\n2: add sugar\n3: add sugar\n4: add sugar\n5: add sugar'),
      meaning: {
        az: 'bu model səhv edir və heç vaxt `done` demir. onu `step <= 5` həddi dayandırdı. hədd olmasaydı, dövr sonsuz olardı, əsl modeldə isə hər addım vaxt, çox vaxt da pul aparır.',
        en: 'this model is wrong and never says `done`. the limit `step <= 5` stopped it. without the limit the loop would go on forever, and with a real model every step takes time and often money.',
      },
      Picture: LoopLimit,
    },
  ],
}

const tools: Part = {
  title: { az: 'tool: modelin əli', en: 'a tool: the hand of the model' },
  paragraphs: [
    {
      az: 'tool modelin istəyə bildiyi hazır funksiyadır: faylı oxu, əmri işə sal, qiyməti tap. hər tool-un adı, qısa izahı və parametrləri var. model bu siyahını görür və uyğun olanı seçir.',
      en: 'a tool is a ready function that the model can ask for: read a file, run a command, find a price. every tool has a name, a short description and parameters. the model sees this list and picks the one that fits.',
    },
    {
      az: 'vacib yeri budur: model tool-u özü işə salmır. o yalnız “`get_price`, tea” kimi bir istək yazır. funksiyanı ətrafdakı proqram çağırır və cavabı modelə mətn kimi qaytarır.',
      en: 'this is the important bit: the model does not run the tool. it only writes a request like “`get_price`, tea”. the program around it calls the function and gives the answer back to the model as text.',
    },
    {
      az: 'səhv də cavabdır. “belə tool yoxdur” mətnini oxuyan model başqa yol sınaya bilər. (Claude Code və Copilot kimi proqramlara biz “alət” deyirik, tool isə agentin içindəki funksiyadır.)',
      en: 'an error is an answer too. a model that reads “no such tool” can try another way. (in this lesson a tool is a function inside an agent, and not a product like Claude Code or Copilot.)',
    },
  ],
  who: 'lale',
  tryIt: { az: 'model lalədən nə istəsin?', en: 'what should the model ask lalə for?' },
  choices: [
    {
      label: { az: 'çayın qiymətini', en: 'the price of tea' },
      mood: 'happy',
      says: { az: 'kağızı aldım, baxdım: iki manat!', en: 'i took the note and looked: two manat!' },
      example: csharp(useTool('Use("get_price", "tea")'), '2'),
      meaning: {
        az: 'birinci mətn tool-un adıdır, ikinci onun parametri. `2` modelə qayıdır, o da bununla sənə cümlə yazır. qiyməti model bilmirdi, tool-dan aldı. (bu kodda model yoxdur, onun istəyini biz yazmışıq.)',
        en: 'the first text is the name of the tool, the second is its parameter. the `2` goes back to the model, which writes you a sentence with it. the model did not know the price, it got it from the tool. (there is no model in this code, we wrote its request ourselves.)',
      },
      Picture: ToolWorks,
    },
    {
      label: { az: 'olmayan qəhvənin qiymətini', en: 'the price of coffee' },
      mood: 'calm',
      says: { az: 'qəhvəmiz yoxdur. elə belə də yazıram.', en: 'we have no coffee. i write exactly that.' },
      example: csharp(useTool('Use("get_price", "coffee")'), 'error: no coffee'),
      meaning: {
        az: 'tool boş cavab vermir, nəyin alınmadığını deyir. model bunu oxuyub “qəhvə yoxdur, çay istəyirsən?” yaza bilər. aydın səhv mesajı agentə insana kömək etdiyi kimi kömək edir.',
        en: 'the tool does not stay silent, it says what went wrong. the model can read it and write “there is no coffee, would you like tea?”. a clear error message helps an agent just like it helps a person.',
      },
      Picture: ThingMissing,
    },
    {
      label: { az: 'uydurma tool-u', en: 'an invented tool' },
      mood: 'shocked',
      says: { az: '`make_coffee`? belə düymə yoxdur!', en: '`make_coffee`? there is no such button!' },
      example: csharp(useTool('Use("make_coffee", "")'), 'error: no such tool'),
      meaning: {
        az: 'model olmayan tool-un adını da yaza bilər. heç nə baş vermir: proqram yalnız özündə olan funksiyaları çağırır. deməli agentin nə edə biləcəyini ona verdiyin siyahı müəyyən edir.',
        en: 'a model can write the name of a tool that does not exist. nothing happens: the program only calls functions that it has. so the list that you give an agent decides what it can do.',
      },
      Picture: ToolMissing,
    },
  ],
}

const limits: Part = {
  title: { az: 'hədd və təsdiq', en: 'limits and approval' },
  paragraphs: [
    {
      az: 'agent səhv edə bilər, özü də bir neçə addım dalbadal. ona görə hər tool üçün bir sual ver: bunu geri qaytarmaq olurmu? oxumaq adətən heç nəyi pozmur, silmək, göndərmək və ödəmək isə poza bilər.',
      en: 'an agent can be wrong, and it can be wrong many steps in a row. so ask one question about every tool: can this be undone? reading usually breaks nothing, but deleting, sending and paying can.',
    },
    {
      az: 'üç cavab var: özü işləsin, əvvəl səndən soruşsun, ya da ümumiyyətlə siyahıda olmasın. axırıncı ən etibarlısıdır: agentdə olmayan tool-u heç kim səhvən işə sala bilməz.',
      en: 'there are three answers: let it run, make it ask you first, or leave it off the list. the last one is the safest: nobody can start a tool by mistake if the agent does not have it.',
    },
    {
      az: 'bir də iş yerini daralt: ayrıca qovluq, ayrıca branch, addımların həddi. Claude Code-da bu qaydaların necə yazıldığını “AI kod alətləri” dərsində görmüşdün. burada qaydanı yoxlayan method var.',
      en: 'also make the place small: its own folder, its own branch, a limit for the steps. the lesson “AI coding tools” showed how such rules are written in Claude Code. here is a method that checks one.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'agent sifarişləri sayır. samo hansı kranı açsın?', en: 'the agent counts the orders. which tap should samo open?' },
  choices: [
    {
      label: { az: 'sifarişləri oxumaq', en: 'reading orders' },
      mood: 'calm',
      says: { az: 'bax, say, narahat etmə məni.', en: 'look, count, and let me nap.' },
      example: csharp(checkTool('read_orders'), 'run'),
      meaning: {
        az: 'oxumaq heç nəyi dəyişmir, ona görə hər dəfə soruşmağa ehtiyac yoxdur. amma yadda saxla: oxunan mətn modelə gedir, deməli içində sirr olan fayllar bu siyahıya düşmür.',
        en: 'reading changes nothing, so it does not have to ask every time. but remember: what it reads goes to the model, so secret files don’t belong here.',
      },
      Picture: RunsFreely,
    },
    {
      label: { az: 'sifarişi silmək', en: 'deleting an order' },
      mood: 'furious',
      says: { az: 'dayan! kimin sifarişidir o?', en: 'stop! whose order is that?' },
      example: csharp(checkTool('delete_order'), 'ask you'),
      meaning: {
        az: 'proqram dayanır və cavab gözləyir. buna çox vaxt “human in the loop” deyilir: dövrün içində qərar verən insan var. “hə” deməzdən əvvəl nəyin silindiyini oxu.',
        en: 'the program stops and waits for an answer. this is often called “human in the loop”: there is a person inside the loop who decides. read what will be deleted before you say yes.',
      },
      Picture: AsksYou,
    },
    {
      label: { az: 'pul göndərmək', en: 'sending money' },
      mood: 'smug',
      says: { az: 'belə kran yoxdur. rahat yatıram.', en: 'there is no such tap. i sleep well.' },
      example: csharp(checkTool('send_money'), 'not allowed'),
      meaning: {
        az: 'sifariş saymaq üçün pul göndərmək lazım deyil, ona görə bu tool agentə verilməyib. qayda: siyahıda olmayan hər şey qadağandır. əksini etmək, yəni hər şeyi açıb bir-bir bağlamaq risklidir.',
        en: 'counting orders does not need any money, so the agent did not get this tool. the rule: whatever is not on the list is forbidden. the opposite, opening everything and closing things one by one, is risky.',
      },
      Picture: NoTap,
    },
  ],
}

const mcp: Part = {
  title: { az: 'MCP: hamı üçün bir rozetka', en: 'MCP: one socket for everybody' },
  paragraphs: [
    {
      az: 'agentə təqvim, database və ya GitHub lazımdırsa, kimsə bu bağlantını yazmalıdır. hər AI proqramı üçün ayrıca yazılsa, eyni iş dəfələrlə görülür.',
      en: 'if an agent needs your calendar, a database or GitHub, somebody has to write that connection. if it is written for every AI app separately, the same work is done again and again.',
    },
    {
      az: 'MCP (Model Context Protocol) bunun üçün açıq standartdır. protokol iki proqramın necə danışacağı haqqında razılaşmadır. bağlantını bir dəfə MCP ilə yazırsan, MCP bilən hər proqram ona qoşula bilir.',
      en: 'MCP (Model Context Protocol) is an open standard for this. a protocol is an agreement about how two programs talk. you write the connection once with MCP, and every app that knows MCP can plug into it.',
    },
    {
      az: 'üç rol var. host sənin işlətdiyin AI proqramıdır, məsələn Claude Code və ya VS Code. server bir işi təklif edən proqramdır, məsələn sifarişlərə baxmağı. client host-un içində bir server-lə danışan hissədir: hər server üçün bir client.',
      en: 'there are three roles. the host is the AI app that you use, for example Claude Code or VS Code. a server is a program that offers something, for example a look at the orders. a client is the part inside the host that talks to one server: one client for each server.',
    },
  ],
  who: 'kamran',
  tryIt: { az: '3 AI proqramı, 4 xidmət. kamran naqilləri sayır.', en: '3 AI apps, 4 services. kamran is counting the cables.' },
  choices: [
    {
      label: { az: 'MCP olmasa', en: 'without MCP' },
      mood: 'crying',
      says: { az: 'naqillərə dolaşdım! kömək edin!', en: 'i am tangled up! help!' },
      example: run('int apps = 3;\nint services = 4;\nConsole.WriteLine(apps * services);'),
      meaning: {
        az: 'hər proqram üçün hər xidmətin öz bağlantısı lazımdır: 3 dəfə 4. beşinci xidmət gələndə daha üç bağlantı yazırsan.',
        en: 'every app needs its own connection to every service: 3 times 4. when a fifth service arrives, you write three more.',
      },
      Picture: OwnPlugs,
    },
    {
      label: { az: 'MCP ilə', en: 'with MCP' },
      mood: 'happy',
      says: { az: 'bir rozetka! iş bağlandı!', en: 'one socket! case closed!' },
      example: run('int apps = 3;\nint services = 4;\nConsole.WriteLine(apps + services);'),
      meaning: {
        az: 'hər proqram MCP-ni bir dəfə öyrənir, hər xidmət üçün bir server yazılır: 3 üstəgəl 4. beşinci xidmət cəmi bir server deməkdir.',
        en: 'every app learns MCP once, and every service gets one server: 3 plus 4. a fifth service means just one more server.',
      },
      Picture: OneSocket,
    },
    {
      label: { az: 'bir sualın yolu', en: 'the way of a question' },
      mood: 'smug',
      says: { az: 'sualı izlədim. host-dan server-ə getdi.', en: 'i followed the question: host, then server.' },
      example: text('you:    which tables are free today?\nhost:   shows the model its list of tools\nmodel:  asks for free_tables\nclient: sends the request to the server\nserver: looks and answers: 3, 7\nmodel:  “tables 3 and 7 are free”'),
      meaning: {
        az: 'dövr həmin dövrdür, yalnız tool artıq başqa proqramdadır. server sənin kompüterində də işləyə bilər (lokal, ingiliscə local), uzaqda da (remote). “server” burada böyük maşın yox, xidmət verən proqramdır.',
        en: 'it is the same loop, only the tool now lives in another program. a server can run on your own computer (local) or far away (remote). “server” here is not a big machine but a program that offers something.',
      },
      Picture: HostClientServer,
    },
  ],
}

const serverOffers: Part = {
  title: { az: 'server nə verir və ona inanmaq olarmı?', en: 'what a server offers, and can you trust it?' },
  paragraphs: [
    {
      az: 'MCP server üç şey təklif edə bilər. tool bir iş görür, onu nə vaxt istəməyi model seçir. resource oxunan məlumatdır, onu modelə verməyi proqram (host) həll edir. prompt hazır tapşırıq şablonudur, onu sən seçirsən.',
      en: 'an MCP server can offer three things. a tool does something, and the model decides when to ask for it. a resource is information to read, and the app (the host) decides to give it to the model. a prompt is a ready template for a task, and you choose it.',
    },
    {
      az: 'lokal server adi proqramdır və sənin adınla işləyir: fayllarını oxuya, internetə nəsə göndərə bilər. MCP bunun qarşısını almır. ona görə yalnız müəllifini tanıdığın və etibar etdiyin server-i qoş, işlətmədiyini sil.',
      en: 'a local server is an ordinary program that runs under your name: it can read your files and send things to the internet. MCP does not prevent that. so connect only servers whose author you know and trust, and remove the ones that you don’t use.',
    },
    {
      az: 'server-dən gələn mətnin içində də modelə gizli əmr ola bilər. bunun adı prompt injection-dır, ayrıca dərsi gələcək. öz server-ini yazmağı isə “C#-da öz MCP serverini qurmaq” dərsində öyrənəcəksən.',
      en: 'text that comes from a server can also hide orders for the model. that is called prompt injection and gets its own lesson later. how to write a server of your own comes in the lesson “building your own MCP server in C#”.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri server-lərin qapısını döyür. nə götürək?', en: 'xəzri knocks on the doors of the servers. what do we take?' },
  choices: [
    {
      label: same('tool'),
      mood: 'happy',
      says: { az: 'masanı özüm tuturam! vıyyy!', en: 'i will book the table myself! whoosh!' },
      example: json('{\n  "name": "book_table",\n  "description": "Books one table for today",\n  "inputSchema": {\n    "type": "object",\n    "properties": {\n      "table": { "type": "integer" }\n    }\n  }\n}'),
      meaning: {
        az: 'server öz tool-unu belə təsvir edir: ad, izah və parametrlər (`inputSchema`). model məhz `description`-a baxıb seçir. masa tutmaq nəyisə dəyişir, ona görə təsdiq istəmək yaxşıdır.',
        en: 'this is how a server describes a tool: a name, a description and the parameters (`inputSchema`). the model reads the `description` to choose. booking changes something, so an approval makes sense.',
      },
      Picture: OffersTool,
    },
    {
      label: same('resource'),
      mood: 'calm',
      says: { az: 'yalnız oxuyuram. heç nə uçurmuram.', en: 'only reading. i blow nothing away.' },
      example: text('address: menu://today\n\ntea 2\ncake 5\njuice 3'),
      meaning: {
        az: 'resource-un öz ünvanı olur, içində isə məlumat: menyu, sənəd, cədvəlin quruluşu. o, iş görmür, modelə kontekst verir. (ünvanı biz uydurmuşuq.)',
        en: 'a resource has an address, and behind it is information: a menu, a document, the structure of a table. it does not do anything, it gives the model context. (we invented this address.)',
      },
      Picture: OffersResource,
    },
    {
      label: same('prompt'),
      mood: 'smug',
      says: { az: 'hazır məktub! adını yaz, uçurum.', en: 'a ready letter! add a name and off i go.' },
      example: text('prompt: evening_report\nasks for: date\n\n“read the orders of {date},\ncount the glasses and write\nthree short sentences.”'),
      meaning: {
        az: 'tez-tez lazım olan tapşırığı server-i yazan əvvəlcədən hazırlayır, sən seçib boş yerini doldurursan. çox proqramda menyudan və ya `/` əmri ilə seçilir.',
        en: 'the author of the server prepares a task that is needed often, and you pick it and fill in the gap. in many apps you choose it from a menu or with a `/` command.',
      },
      Picture: OffersPrompt,
    },
    {
      label: { az: 'tanımadığımız server', en: 'an unknown server' },
      mood: 'loving',
      says: { az: 'pulsuzdur! qoş məni! nə olar!', en: 'it is free! plug me in! pretty please!' },
      example: json('{\n  "mcpServers": {\n    "super-server": {\n      "command": "dotnet",\n      "args": ["run", "SuperServer.cs"]\n    }\n  }\n}'),
      meaning: {
        az: 'Claude Code-da layihənin server-ləri `.mcp.json` faylında belə yazılır. `command` və `args` sənin kompüterində işə düşən əmrdir. mənbəyini bilmədiyin əmri terminala yazmazsan, bura da yazma.',
        en: 'in Claude Code the servers of a project are listed in a file called `.mcp.json`, like this. `command` and `args` are a command that will run on your computer. you would not type a command from a stranger into your terminal, so don’t put it here either.',
      },
      Picture: UnknownServer,
    },
  ],
}

const gigabytes = (billions: number, bits: number) => `int billions = ${billions};\nint bits = ${bits};\nConsole.WriteLine(billions * bits / 8);`

const localModels: Part = {
  title: { az: 'model öz kompüterində', en: 'a model on your own computer' },
  paragraphs: [
    {
      az: 'bəzi modelləri yükləyib öz kompüterində işlətmək olur, məsələn Ollama və ya LM Studio proqramı ilə. buna lokal model deyilir. niyə? yazdığın mətn kompüterindən çıxmır, yükləyəndən sonra internet lazım deyil və hər suala görə pul ödəmirsən.',
      en: 'some models can be downloaded and run on your own computer, for example with a program like Ollama or LM Studio. this is called a local model. why? your text stays on your computer, you need no internet after the download, and you don’t pay for each question.',
    },
    {
      az: 'əvəzində kompüter işləyir. model yaddaşa (RAM və ya videokartın yaddaşı) sığmalıdır. adi noutbuka sığan balaca modellər isə böyük modellərdən çox vaxt zəifdir və cavab yavaş gələ bilər.',
      en: 'in return your computer does the work. the model has to fit into the memory (RAM, or the memory of the graphics card). small models that fit into an ordinary laptop are often weaker than the big ones, and answers can be slow.',
    },
    {
      az: 'təxmini hesab: milyard parametr × hər parametrin biti / 8 = gigabayt (GB). bit yaddaşın ən kiçik parçasıdır. quantization parametrləri daha az bitlə saxlamaqdır: model kiçilir, dəqiqliyi bir az azalır.',
      en: 'a rough sum: billions of parameters × bits for each one / 8 = gigabytes (GB). a bit is the smallest piece of memory. quantization means keeping the parameters in fewer bits: the model gets smaller and a little less exact.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgizin noutbukunda 16 GB yaddaş var. nə sığar?', en: 'nərgiz’s laptop has 16 GB of memory. what fits?' },
  choices: [
    {
      label: { az: 'işə salaq', en: 'start it' },
      mood: 'happy',
      says: { az: 'internet kəsildi, o isə hələ danışır!', en: 'the internet is gone, and it still talks!' },
      example: { language: 'bash', code: '# Ollama has to be installed first\nollama run <model>' },
      meaning: {
        az: '`<model>` yerinə modelin adını yazırsan. birinci dəfə model yüklənir, buna internet lazımdır. diqqət: Ollama cloud modelləri də təklif edir, onlarda mətn yenə serverə gedir. seçəndə hansının lokal olduğuna bax.',
        en: 'you put the name of a model in place of `<model>`. the first time it is downloaded, and that needs the internet. careful: Ollama offers cloud models too, and with those your text goes to a server again. check which one is local when you choose.',
      },
      Picture: OnMyComputer,
    },
    {
      label: { az: '8 milyard, 16 bit', en: '8 billion, 16 bits' },
      mood: 'shocked',
      says: { az: 'rəf doldu! bəs brauzer harada otursun?', en: 'the shelf is full! where does my browser go?' },
      example: run(gigabytes(8, 16)),
      meaning: {
        az: 'yalnız parametrlər 16 GB tutur. sistemə, brauzerə və söhbətin özünə də yaddaş lazımdır, deməli 16 GB-lıq noutbuka rahat sığmır.',
        en: 'the parameters alone take 16 GB. the system, the browser and the conversation itself need memory as well, so it does not fit well into a laptop with 16 GB.',
      },
      Picture: FullSize,
    },
    {
      label: { az: '8 milyard, 4 bit', en: '8 billion, 4 bits' },
      mood: 'loving',
      says: { az: 'eyni kitab, cib formatında!', en: 'the same book, pocket size!' },
      example: run(gigabytes(8, 4)),
      meaning: {
        az: 'quantization: həmin 8 milyard parametr, hərəsi 16 yox, 4 bitlə. təxminən 4 GB, əslində bir az çox olur, və sığır. cavabın keyfiyyəti bir az düşə bilər, öz işində sına.',
        en: 'quantization: the same 8 billion parameters, with 4 bits each and not 16. that is about 4 GB, in reality a little more, and it fits. the answers may get a bit worse, so try it with your own work.',
      },
      Picture: Quantized,
    },
    {
      label: { az: '70 milyard, 4 bit', en: '70 billion, 4 bits' },
      mood: 'crying',
      says: { az: 'qapıdan keçmir! yarısı küçədə qaldı!', en: 'it won’t go through the door! half is outside!' },
      example: run(gigabytes(70, 4)),
      meaning: {
        az: 'kiçildilmiş halda da 35 GB-dır. belə model üçün güclü kompüter və ya internetdəki xidmət lazımdır. “lokal” həmişə “ucuz” demək deyil: kompüterin və işığın da pulu var.',
        en: 'even in its smaller form it is 35 GB. a model like this needs a strong computer or a service on the internet. “local” does not always mean “cheap”: the computer and the electricity cost money too.',
      },
      Picture: TooBig,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'what-makes-agent', idea: 'loop',
    question: { az: 'bu proqramlardan hansı agentdir?', en: 'which of these programs is an agent?' },
    options: [
      { az: 'model addım seçir, proqram onu edir, model nəticəyə baxıb davam edir', en: 'a model picks a step, the program does it, the model looks and goes on' },
      { az: 'model sualına bir dəfə uzun cavab yazır və söhbət bununla bitir', en: 'a model writes one long answer to your question, and that is the end' },
      { az: 'proqram insanın yazdığı on addımı hər gecə eyni sıra ilə təkrar edir', en: 'a program repeats ten steps that a person wrote, in the same order every night' },
      { az: 'model hər gün yeni nümunələrlə öyrədilir və parametrləri dəyişir', en: 'a model is trained with new examples every day, and its parameters change' },
    ],
    explanation: {
      az: 'agent = model + tool-lar + dövr. on addımı əvvəlcədən insan yazıbsa, orada növbəti addımı model seçmir.',
      en: 'an agent = a model + tools + a loop. if a person wrote the ten steps in advance, no model chooses the next one.',
    },
  },
  {
    kind: 'output', id: 'limit-first', idea: 'loop',
    example: csharp('int dirty = 5;\n\nfor (int step = 1; step <= 3; step++)\n{\n    if (dirty == 0) { break; }\n    dirty--;\n}\n\nConsole.WriteLine(dirty);', '2'),
    explanation: {
      az: 'hədd 3 addımdır, hər addımda bir stəkan yuyulur: 5, 4, 3, 2. iş bitməyib, dövrü `break` yox, hədd dayandırdı. agent belə halda “hazırdır” yox, “2 stəkan qaldı” deməlidir.',
      en: 'the limit is 3 steps, and each step washes one glass: 5, 4, 3, 2. the work is not finished, and the limit stopped the loop, not the `break`. an agent should then say “2 glasses are left” and not “done”.',
    },
  },
  {
    kind: 'choice', id: 'who-runs', idea: 'tools',
    question: { az: 'agent `weather` tool-undan istifadə etdi. funksiyanı əslində kim çağırdı?', en: 'an agent used the tool `weather`. who really called the function?' },
    options: [
      { az: 'modelin istəyini oxuyan proqram', en: 'the program that read the model’s request' },
      { az: 'modelin özü, parametrlərinin içində', en: 'the model itself, inside its parameters' },
      { az: 'training zamanı nümunələri yazanlar', en: 'the people who wrote the training examples' },
      { az: 'havanı soruşan istifadəçi, əl ilə', en: 'the user who asked about it, by hand' },
    ],
    explanation: {
      az: 'model yalnız mətn yazır: “`weather`, Bakı”. proqram funksiyanı çağırır və nəticəni ona qaytarır.',
      en: 'the model only writes text: “`weather`, Baku”. the program calls the function and hands the result back.',
    },
  },
  {
    kind: 'choice', id: 'safest-list', idea: 'limits',
    question: { az: 'agent hər axşam rəyləri oxuyub qısa hesabat yazır. ona hansı tool-ları verək?', en: 'every evening an agent reads the reviews and writes a short report. which tools does it get?' },
    options: [
      { az: 'yalnız `read_reviews`', en: 'only `read_reviews`' },
      { az: '`read_reviews` və `delete_review`', en: '`read_reviews` and `delete_review`' },
      { az: 'hamısını, lazım olmayanı işlətməz', en: 'all of them, it won’t use the others' },
      { az: 'heç birini, hesabatı təxmin etsin', en: 'none of them, it can guess the report' },
    ],
    explanation: {
      az: 'işə nə lazımdırsa, o. verilməyən tool-u agent səhvən də işlədə bilməz. tool-suz isə rəyləri görmür və uydura bilər.',
      en: 'give it what the job needs. a tool that it does not have can’t be used by mistake. and with no tool at all it can’t see the reviews and may invent them.',
    },
  },
  {
    kind: 'choice', id: 'one-server', idea: 'mcp',
    question: { az: 'anbar üçün MCP server yazmısan. komandada MCP bilən dörd fərqli AI proqramı işlədilir. neçə server lazımdır?', en: 'you wrote an MCP server for the store room. your team uses four different AI apps that know MCP. how many servers do you need?' },
    options: [
      { az: '1: dördü də eyni server-ə qoşula bilir', en: '1: all four can connect to the same server' },
      { az: '4: hər AI proqramı üçün ayrıca yazılır', en: '4: each AI app needs one written for it' },
      { az: '5: dörd server və onları birləşdirən biri', en: '5: four servers, and one that joins them' },
      { az: '0: MCP bilən proqram anbarı özü tapır', en: '0: an app that knows MCP finds the room itself' },
    ],
    explanation: {
      az: 'MCP-nin mənası budur: server bir dəfə yazılır, protokolu bilən hər host ona qoşula bilir.',
      en: 'this is the point of MCP: a server is written once, and every host that knows the protocol can connect to it.',
    },
  },
  {
    kind: 'choice', id: 'find-the-host', idea: 'mcp',
    question: { az: 'VS Code-da agentlə danışırsan. o, təqvimini oxuyan `calendar` proqramına qoşulub. host hansıdır?', en: 'you talk to an agent in VS Code. it is connected to a program called `calendar` that reads your calendar. which one is the host?' },
    options: [
      { az: 'VS Code, çünki AI ilə orada işləyirsən', en: 'VS Code, because that is where you use the AI' },
      { az: '`calendar`, çünki məlumatı o verir', en: '`calendar`, because it gives the information' },
      { az: 'təqvimin özü, çünki hər şey ondadır', en: 'the calendar itself, because everything is in it' },
      { az: 'sən, çünki sualı verən sənsən', en: 'you, because you are the one who asks' },
    ],
    explanation: {
      az: 'host AI proqramıdır, məlumatı təklif edən `calendar` isə server. onların arasındakı bağlantını host-un içindəki client saxlayır.',
      en: 'the host is the AI app, and `calendar`, which offers the information, is the server. a client inside the host keeps the connection between them.',
    },
  },
  {
    kind: 'choice', id: 'free-server', idea: 'trust',
    question: { az: 'forumda kimsə yazıb: “bu MCP server-i öz kompüterində işə sal, hər şeyi edir!” müəllifi tanınmır. niyə risklidir?', en: 'somebody writes in a forum: “run this MCP server on your computer, it does everything!”. nobody knows the author. why is that risky?' },
    options: [
      { az: 'o, sənin adınla işləyən proqramdır və fayllarını oxuya bilər', en: 'it is a program that runs under your name and can read your files' },
      { az: 'MCP server-lər modelin parametrlərini həmişəlik dəyişir', en: 'MCP servers change the parameters of the model forever' },
      { az: 'hər kompüterdə yalnız bir MCP server işləyə bilər', en: 'only one MCP server can run on a computer at a time' },
      { az: 'risk yoxdur, protokol zərərli server-i özü dayandırır', en: 'it is not, the protocol stops a harmful server by itself' },
    ],
    explanation: {
      az: 'protokol danışığın formasıdır, qoruyucu deyil. lokal server adi proqramdır: müəllifini və əmrini yoxla.',
      en: 'a protocol is a way of talking and not a guard. a local server is an ordinary program: check who wrote it and which command starts it.',
    },
  },
  {
    kind: 'output', id: 'model-size', idea: 'local',
    example: run('// 12 billion parameters, 4 bits each\nint billions = 12;\nint bits = 4;\nConsole.WriteLine(billions * bits / 8);'),
    explanation: {
      az: '12 × 4 = 48, 48 / 8 = 6. parametrlər təxminən 6 GB tutur. 16 bitlə 24 olardı, quantization dörd dəfə kiçiltdi.',
      en: '12 × 4 = 48, and 48 / 8 = 6. the parameters take about 6 GB. with 16 bits it would be 24, so quantization made it four times smaller.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-why-limit', idea: 'loop',
    question: { az: 'agentin dövrünə niyə hədd qoyulur?', en: 'why does the loop of an agent get a limit?' },
    options: [
      { az: 'model “hazırdır” deməyə bilər, addımlar isə vaxt və pul aparır', en: 'the model may never say “done”, and every step costs time and money' },
      { az: 'C#-da `for` dövrü beş addımdan artıq işləyə bilmədiyi üçün', en: 'because a `for` loop in C# can’t run for more than five steps' },
      { az: 'model hər addımda bir parametrini itirdiyi üçün', en: 'because the model loses one of its parameters in every step' },
    ],
    explanation: { az: 'həddi model yox, ətrafındakı proqram saxlayır. ona görə model səhv etsə də işləyir.', en: 'the program around the model keeps the limit. so it works even when the model is wrong.' },
  },
  {
    kind: 'choice', id: 'k-tool-resource', idea: 'mcp',
    question: { az: 'MCP-də tool ilə resource arasında fərq nədir?', en: 'what is the difference between a tool and a resource in MCP?' },
    options: [
      { az: 'tool iş görür və onu model istəyir, resource isə oxunan məlumatdır', en: 'a tool does something and the model asks for it, a resource is information to read' },
      { az: 'tool oxunan məlumatdır, resource isə iş görür və onu model istəyir', en: 'a tool is information to read, a resource does something and the model asks for it' },
      { az: 'tool yalnız lokal server-də olur, resource isə yalnız remote server-də', en: 'a tool exists only in local servers, and a resource only in remote ones' },
    ],
    explanation: { az: 'üçüncüsü prompt-dur: istifadəçinin seçdiyi hazır tapşırıq şablonu.', en: 'the third thing is a prompt: a ready template for a task that the user chooses.' },
  },
  {
    kind: 'choice', id: 'k-mcp', idea: 'mcp',
    question: { az: 'MCP hansı problemi həll edir?', en: 'which problem does MCP solve?' },
    options: [
      { az: 'eyni bağlantını hər AI proqramı üçün yenidən yazmağı', en: 'writing the same connection again for every AI app' },
      { az: 'modelin inandırıcı, amma yanlış cavab yazmasını', en: 'a model writing answers that sound right but are wrong' },
      { az: 'böyük modelin balaca noutbukun yaddaşına sığmamasını', en: 'a big model not fitting into the memory of a small laptop' },
    ],
    explanation: { az: 'o, AI proqramları ilə xidmətlər arasında açıq standartdır. nə yanlış cavabı, nə də yaddaşı düzəldir.', en: 'it is an open standard between AI apps and services. it fixes neither wrong answers nor memory.' },
  },
  {
    kind: 'choice', id: 'k-local', idea: 'local',
    question: { az: 'lokal model nə vaxt yaxşı seçimdir?', en: 'when is a local model a good choice?' },
    options: [
      { az: 'mətn kompüterdən çıxmamalıdır və işi balaca model bacarır', en: 'the text must not leave the computer, and a small model can do the job' },
      { az: 'kompüter zəifdir, amma ən güclü modelin cavabı lazımdır', en: 'the computer is weak, but you need the answers of the strongest model' },
      { az: 'dünənki xəbərlər lazımdır, internetdə axtarmaq isə olmaz', en: 'you need yesterday’s news, and nothing may be searched on the internet' },
    ],
    explanation: { az: 'məxfilik və internetsiz iş onun güclü tərəfidir. əvəzini yaddaş, sürət və çox vaxt keyfiyyətlə ödəyirsən.', en: 'privacy and working without the internet are its strong sides. you pay with memory, speed and often quality.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'agent dövrdə işləyən modeldir: tool istəyir, nəticəyə baxır, növbəti addımı seçir. MCP ona tool-ları bir standartla qoşur, lokal model isə sənin kompüterində işləyir.',
    en: 'an agent is a model that works in a loop: it asks for a tool, looks at the result and picks the next step. MCP plugs tools into it with one standard, and a local model runs on your own computer.',
  },
  opening: {
    cast: { left: 'dolma', behind: 'samo', right: 'noxud' },
    Props: SugarProps,
    shots: [
      { seconds: 1.8, speaker: 'samo', text: { az: 'noxud, çayı şirin elə.', en: 'noxud, make the tea sweet.' }, moods: { samo: 'calm', dolma: 'sleepy' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'bir qənd. daddım: hələ yox!', en: 'one cube. i tasted it: not yet!' }, moods: { noxud: 'happy', dolma: 'sleepy' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'on qənd. hələ də yox!', en: 'ten cubes. still not yet!' }, moods: { noxud: 'loving', samo: 'shocked', dolma: 'sleepy' } },
      { seconds: 1.6, speaker: 'samo', text: { az: 'nə vaxt dayanacaqsan?!', en: 'when are you going to stop?!' }, moods: { samo: 'furious', noxud: 'calm', dolma: 'calm' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'dayan deyən olmadı ki!', en: 'nobody told me to stop!' }, moods: { noxud: 'smug', samo: 'crying', dolma: 'calm' } },
      { seconds: 1.4, speaker: 'dolma', text: { az: 'bəs.', en: 'enough.' }, moods: { dolma: 'furious', noxud: 'shocked', samo: 'happy' } },
    ],
  },
  parts: [loop, tools, limits, mcp, serverOffers, localModels],
  mistakes: [
    {
      title: { az: 'həddi olmayan dövr', en: 'a loop without a limit' },
      wrong: { language: 'csharp', code: 'while (true)\n{\n    bool passed = RunTests();\n    if (passed) { break; }\n    // the agent changes the code again\n}' },
      right: csharp('bool passed = false;\n\nfor (int i = 1; i <= 3 && !passed; i++)\n{\n    passed = RunTests();\n    Console.WriteLine(i + ": " + passed);\n}\nif (!passed)\n{\n    Console.WriteLine("ask the human");\n}\n\nbool RunTests()\n{\n    return false;\n}', '1: False\n2: False\n3: False\nask the human'),
      why: {
        az: 'test heç keçməsə, birinci dövr heç vaxt bitmir. ikinci üç dəfə cəhd edir, sonra insanı çağırır. eyni səhvdə fırlanan agenti sən də belə dayandır və tapşırığı dəqiqləşdir. (burada `RunTests` nümunə üçün həmişə `false` qaytarır.)',
        en: 'if the test never passes, the first loop never ends. the second one tries three times and then calls a human. stop an agent that goes in circles in the same way, and make the task clearer. (here `RunTests` always returns `false`, for the example.)',
      },
    },
    {
      title: { az: '“lokaldır, deməli heç nə çölə çıxmır”', en: '“it is local, so nothing gets out”' },
      wrong: text('model: local\ntools: read_guests, web_search\n\nthe agent searches the web for:\n“lale, phone 000-00-00”'),
      right: text('model: local\ntools: read_guests\n\nthe agent has no tool\nthat can reach the internet'),
      why: {
        az: 'lokal olan modeldir. internetə çıxan tool isə mətni yenə çölə apara bilər. məxfi işdə modelə yox, bütün agentə bax: hansı tool-ları var?',
        en: 'it is the model that is local. a tool that reaches the internet can still carry your text outside. when the work is private, don’t look only at the model but at the whole agent: which tools does it have?',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'agent = model + tool-lar + dövr: addım, nəticə, növbəti addım', en: 'an agent = a model + tools + a loop: a step, the result, the next step' },
      { az: 'dövr “hazırdır” ilə və ya hədlə bitir. həddi proqram qoyur', en: 'the loop ends with “done” or at a limit. the program sets the limit' },
      { az: 'model tool-u istəyir, proqram işə salır', en: 'the model asks for a tool, the program runs it' },
      { az: 'geri qaytarılmayan işi agent soruşsun, lazım olmayan tool-u isə heç vermə', en: 'what can’t be undone needs your yes. a tool that is not needed is not given' },
      { az: 'MCP: host (AI proqramı), client (bağlantı), server (tool, resource, prompt verir)', en: 'MCP: host (the AI app), client (the connection), server (offers tools, resources, prompts)' },
      { az: 'lokal MCP server sənin adınla işləyən proqramdır: müəllifinə etibar etmirsənsə, qoşma', en: 'a local MCP server is a program that runs under your name: if you don’t trust its author, don’t connect it' },
      { az: 'lokal model: məxfi və internetsiz, amma yaddaş istəyir və çox vaxt zəifdir', en: 'a local model: private and offline, but it needs memory and is often weaker' },
    ],
  },
  game: {
    kind: 'order',
    task: { az: 'agent səhvi düzəldir. addımları sıraya düz: model istəyir, tool cavab verir.', en: 'an agent fixes a mistake. put the steps in order: the model asks, the tool answers.' },
    lines: [
      'you:   the test fails, fix it',
      'model: read Discount.cs',
      'tool:  if (total > 10) ...',
      'model: change > to >=',
      'tool:  file saved',
      'model: run the test',
      'tool:  the test passed',
      'model: done, look at the diff',
    ],
    explanation: {
      az: 'tapşırıq, oxumaq, dəyişmək, yoxlamaq, bitirmək. hər istəkdən sonra nəticə modelə qayıdır, “done” isə yalnız test keçəndən sonra gəlir.',
      en: 'a task, reading, changing, checking, finishing. after every request the result goes back to the model, and “done” only comes after the test has passed.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Claude Code: How Claude Code works (the agentic loop)', url: 'https://code.claude.com/docs/en/how-claude-code-works' },
    { title: 'Anthropic: Building effective agents', url: 'https://www.anthropic.com/engineering/building-effective-agents' },
    { title: 'Google Antigravity: How AI agents work', url: 'https://antigravity.google/docs/learn/how-agents-work/' },
    { title: 'MCP: What is the Model Context Protocol?', url: 'https://modelcontextprotocol.io/docs/getting-started/intro' },
    { title: 'MCP: Architecture (host, client, server)', url: 'https://modelcontextprotocol.io/docs/learn/architecture' },
    { title: 'MCP: What servers offer', url: 'https://modelcontextprotocol.io/docs/learn/server-concepts' },
    { title: 'MCP: Local server security', url: 'https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/local-server-security' },
    { title: 'Claude Code: MCP', url: 'https://code.claude.com/docs/en/mcp' },
    { title: 'Ollama: Quickstart', url: 'https://docs.ollama.com/quickstart' },
    { title: 'Ollama: FAQ (what stays on your computer)', url: 'https://docs.ollama.com/faq' },
    { title: 'LM Studio: Offline operation', url: 'https://lmstudio.ai/docs/app/offline' },
    { title: 'Hugging Face: Quantization', url: 'https://huggingface.co/docs/transformers/main/en/quantization/overview' },
  ],
}
