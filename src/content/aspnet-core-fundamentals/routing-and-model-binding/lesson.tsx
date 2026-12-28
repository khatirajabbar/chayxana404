import type { Lesson, LocalizedText, Part, Question } from '../../types'
import { program, serverForLetters } from '../teaHouseServer'
import {
  AddressProps, ExactWordWins, FiveFits, FiveHundredGlasses, FiveInLetters, MethodChooses, NameInTheHeader, NoGlasses, OnePrefix, PageByItself,
  PageMissing, PageTwo, PatternSaysNo, RefusedPolitely, TwoDoors, TwoGlasses, WholeOrder, WordForANumber,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// Every example shows its endpoints, the page folds the lines around them.
const run = serverForLetters(4066)
const website: (steps: string, requests: string[], prints: string, settings?: Parameters<typeof run>[3], services?: string) => ReturnType<typeof run> =
  (steps, requests, prints, settings, services = '') =>
    run(program(steps, services), requests, prints, { shown: services ? program(steps, services).split('args);\n')[1].split('\n\napp.Run')[0] : steps, ...settings })
const development = { development: true }

// ---- part 1 ----

const table = 'app.MapGet("/tables/{number}", (int number) =>\n    "tea for table " + number);'
const onlyNumbers = table.replace('{number}', '{number:int}')

const inThePath: Part = {
  title: { az: 'ünvanın içindəki dəyər', en: 'a value inside the address' },
  paragraphs: [
    {
      az: 'hər masa üçün ayrıca endpoint yazmırsan. ünvanın dəyişən yerini fiqurlu mötərizəyə alıb ona ad verirsən: `/tables/{number}`. bu yazılışa route deyilir. gələn sorğunun hansı route-a uyğun olduğunu tapan mexanizm isə routing-dir.',
      en: 'you don’t write an endpoint for every table. you put the part of the address that changes into curly brackets and give it a name: `/tables/{number}`. this is called a route. finding the route that fits a request is called routing.',
    },
    {
      az: 'handler-in eyni adlı parametri həmin dəyəri alır: `(int number) => …`. ünvan mətndir, amma framework onu sənin istədiyin tipə çevirir. sorğudakı məlumatdan parametr düzəltməyə model binding deyilir, minimal API-də onun adı parameter binding-dir.',
      en: 'the parameter of the handler with the same name gets that value: `(int number) => …`. the address is text, but the framework converts it to the type you ask for. making parameters out of the data in a request is called model binding, and in a minimal API its name is parameter binding.',
    },
    {
      az: 'çevirmək alınmasa, handler işləmir və qonaq 400 alır: “sorğun səhvdir”. route-un özünə də şərt yazmaq olar: `{number:int}` “yalnız ədəd” deməkdir, adı constraint-dir. şərt pozulsa, route uyğun gəlmir və cavab 404 olur: “belə ünvan yoxdur”.',
      en: 'when the value can’t be converted, the handler does not run and the guest gets a 400: “your request is wrong”. you can also write a condition into the route itself: `{number:int}` means “only a whole number” and is called a constraint. when it is not met, the route does not fit and the answer is a 404: “there is no such address”.',
    },
    {
      az: 'constraint route-ları ayırd etmək üçündür. Microsoft-un sənədi onu yoxlama kimi işlətməməyi deyir: səhv dəyərə düzgün cavab 400-dür, 404 yox.',
      en: 'a constraint is there to tell routes apart. Microsoft’s documentation says not to use it to check input: the right answer to a wrong value is 400, not 404.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri çayı masaya aparır. ünvanda nə yazılıb?', en: 'xəzri takes the tea to a table. what does the address say?' },
  choices: [
    {
      label: same('`/tables/5`'),
      mood: 'happy',
      says: { az: 'beşinci masa! bir əsdim, çatdım!', en: 'table five! one gust, and i was there!' },
      example: website(table, ['GET /tables/5'], 'GET /tables/5 -> 200 tea for table 5'),
      meaning: {
        az: '`{number}` yerində `5` yazılıb, `number` parametri də 5 oldu. adlar eyni olmalıdır, bağlayan odur.',
        en: 'there is a `5` in the place of `{number}`, so the parameter `number` became 5. the names have to be the same, that is the link.',
      },
      Picture: FiveFits,
    },
    {
      label: { az: '`/tables/five`, adi route', en: '`/tables/five`, plain route' },
      mood: 'shocked',
      says: { az: 'masa tapıldı, nömrə oxunmur! geri!', en: 'found the tables, can’t read the number! back!' },
      example: website(table, ['GET /tables/five'], 'GET /tables/five -> 400 '),
      meaning: {
        az: 'route uyğun gəldi, amma `five` sözü `int` olmadı. handler işləmədi, qonaq 400 aldı.',
        en: 'the route fits, but the word `five` did not become an `int`. the handler never ran, and the guest got a 400.',
      },
      Picture: FiveInLetters,
    },
    {
      label: { az: '`/tables/five`, `{number:int}` ilə', en: '`/tables/five`, with `{number:int}`' },
      mood: 'calm',
      says: { az: 'belə ünvan görməmişəm. uçub getdim.', en: 'never seen that address. off i go.' },
      example: website(onlyNumbers, ['GET /tables/5', 'GET /tables/five'], 'GET /tables/5 -> 200 tea for table 5\nGET /tables/five -> 404 '),
      meaning: {
        az: 'şərt route-un özündədir, ona görə `five` üçün uyğun route qalmadı: 404. eyni səhv, başqa cavab.',
        en: 'the condition is in the route itself, so no route was left for `five`: a 404. the same mistake, another answer.',
      },
      Picture: PatternSaysNo,
    },
  ],
}

// ---- part 2 ----

const today = 'app.MapGet("/drinks/{name}", (string name) =>\n    "drink: " + name);\napp.MapGet("/drinks/today", () => "cocoa day");'
const methods = 'app.MapGet("/drinks", () => "tea, cocoa");\napp.MapPost("/drinks", () => "a new drink!");'
const sameTwice = 'app.MapGet("/drinks/{name}", (string name) =>\n    "drink: " + name);\napp.MapGet("/drinks/{word}", (string word) =>\n    "word: " + word);'
const group = 'var drinks = app.MapGroup("/drinks");\ndrinks.MapGet("/", () => "tea, cocoa");\ndrinks.MapGet("/{id:int}", (int id) =>\n    "drink " + id);\ndrinks.MapDelete("/{id:int}", (int id) =>\n    "no more " + id);'

const whichOne: Part = {
  title: { az: 'iki route uyğundursa, hansı işləyir?', en: 'two routes fit: which one runs?' },
  paragraphs: [
    {
      az: 'middleware-də sıra vacib idi, route-larda yox. framework hamısına baxıb ən dəqiqini seçir: sözün özü (`/drinks/today`) parametrdən (`/drinks/{name}`) güclüdür. constraint-li parametr də adi parametrdən güclüdür.',
      en: 'for middleware the order was important, for routes it is not. the framework looks at all of them and picks the most exact one: the word itself (`/drinks/today`) beats a parameter (`/drinks/{name}`). and a parameter with a constraint beats a plain one.',
    },
    {
      az: 'HTTP method da seçimə daxildir: `MapGet` və `MapPost` eyni ünvanda yanaşı yaşayır. ünvan var, amma istənilən method üçün endpoint yoxdursa, cavab 405-dir: “bu ünvan var, bu iş yoxdur”.',
      en: 'the HTTP method is part of the choice too: a `MapGet` and a `MapPost` live side by side at the same address. when the address exists but has no endpoint for that method, the answer is a 405: “the address is right, but you can’t do that here”.',
    },
    {
      az: 'iki route eyni dərəcədə dəqiqdirsə, framework təxmin etmir: sorğu gələndə exception atır. parametrin adı fərqə sayılmır, `{name}` və `{word}` eyni route-dur.',
      en: 'when two routes are equally exact, the framework does not guess: it throws an exception when the request comes. the name of a parameter makes no difference, `{name}` and `{word}` are the same route.',
    },
    {
      az: 'bir neçə endpoint eyni sözlə başlayırsa, onları `app.MapGroup("/drinks")` ilə qrupa yığ. başlanğıc bir yerdə yazılır, qrupdakı ünvanlar ona qoşulur.',
      en: 'when several endpoints start with the same word, collect them in a group with `app.MapGroup("/drinks")`. the beginning is written once, and the addresses in the group are added to it.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samonun iki qapısı var, qonaq birinə girməlidir. hansı ikisi?', en: 'samo has two doors, and the guest needs one. which two?' },
  choices: [
    {
      label: { az: '`{name}` və `today`', en: '`{name}` and `today`' },
      mood: 'smug',
      says: { az: '“today” ayrıca yazılıb. dəqiq söz öndədir.', en: '“today” has its own sign. the exact word wins.' },
      example: website(today, ['GET /drinks/tea', 'GET /drinks/today'], 'GET /drinks/tea -> 200 drink: tea\nGET /drinks/today -> 200 cocoa day'),
      meaning: {
        az: '`/drinks/today` hər iki route-a uyğundur və ikinci yazılıb, amma yenə o seçildi. sıra yox, dəqiqlik həll etdi.',
        en: '`/drinks/today` fits both routes, and its own one is written second, but it was still chosen. it was not the order, it was the exact word.',
      },
      Picture: ExactWordWins,
    },
    {
      label: { az: '`GET` və `POST`', en: '`GET` and `POST`' },
      mood: 'calm',
      says: { az: 'biri soruşur, o biri gətirir. qapı eynidir.', en: 'one asks, one brings. it’s the same address.' },
      example: website(methods, ['GET /drinks', 'POST /drinks', 'DELETE /drinks'], 'GET /drinks -> 200 tea, cocoa\nPOST /drinks -> 200 a new drink!\nDELETE /drinks -> 405 '),
      meaning: {
        az: 'ünvan eynidir, seçimi method etdi. `DELETE` üçün heç nə yazılmayıb, ona görə 404 yox, 405 gəldi.',
        en: 'the address is the same, and the method decided. there is nothing for `DELETE`, so the answer was a 405 and not a 404.',
      },
      Picture: MethodChooses,
    },
    {
      label: { az: '`{name}` və `{word}`', en: '`{name}` and `{word}`' },
      mood: 'furious',
      says: { az: 'ikisi də eynidir. mən püşk atmıram.', en: 'they are the same. i don’t toss coins.' },
      example: website(sameTwice, ['GET /drinks/tea'], 'GET /drinks/tea -> 500 Microsoft.AspNetCore.Routing.Matching.AmbiguousMatchException: The request matched multiple endpoints. Matches:', development),
      meaning: {
        az: 'server rahat açıldı, xəta yalnız sorğu gələndə çıxdı. compiler isə əvvəlcədən `ASP0022` xəbərdarlığı yazır: iki route toqquşur. (misal `Development`-dədir ki, xətanın mətni görünsün.)',
        en: 'the server opened without trouble, the error only came with the request. but the compiler warns you beforehand with `ASP0022`: two routes are in conflict. (the example runs in `Development`, so that you can see the text of the error.)',
      },
      Picture: TwoDoors,
    },
    {
      label: { az: '`MapGroup` ilə bir ailə', en: 'a family with `MapGroup`' },
      mood: 'happy',
      says: { az: 'familiyası bir, adları ayrı. səliqəli evdir.', en: 'one family name, many first names. neat.' },
      example: website(group, ['GET /drinks', 'GET /drinks/3', 'DELETE /drinks/3'], 'GET /drinks -> 200 tea, cocoa\nGET /drinks/3 -> 200 drink 3\nDELETE /drinks/3 -> 200 no more 3'),
      meaning: {
        az: '`"/{id:int}"` qrupun içində `/drinks/{id:int}` deməkdir. `/drinks` sözünü dəyişmək lazım olsa, bir sətir dəyişir.',
        en: '`"/{id:int}"` inside the group means `/drinks/{id:int}`. if the word `/drinks` has to change, one line changes.',
      },
      Picture: OnePrefix,
    },
  ],
}

// ---- part 3 ----

const page = 'app.MapGet("/menu", (int page) =>\n    "page " + page);'
const pageOne = page.replace('int page', 'int page = 1')
const header = 'app.MapGet("/hello", (\n    [FromHeader(Name = "X-Guest")] string? guest) =>\n    "hello, " + (guest ?? "stranger"));'

const besideThePath: Part = {
  title: { az: 'sual işarəsindən sonra, ya da header-də', en: 'after the question mark, or in a header' },
  paragraphs: [
    {
      az: 'parametrin adı route-da yoxdursa və tipi `int`, `string` kimi sadədirsə, framework onu query-də axtarır: `/menu?page=2`. route adətən “hansı?” sualına cavab verir (hansı masa), query isə “necə göstərim?” sualına (neçənci səhifə).',
      en: 'when the name of a parameter is not in the route and its type is a simple one like `int` or `string`, the framework looks in the query: `/menu?page=2`. a route usually answers “which one?” (which table), and the query answers “how should i show it?” (which page).',
    },
    {
      az: 'handler-in parametrləri məcburidir. `page` göndərilməsə, handler işləmir və cavab 400 olur. məcburi olmasın deyirsənsə, iki yol var: ilk dəyər ver (`int page = 1`), ya da tipə `?` qoy (`string? word`), onda göndərilməyən dəyər `null` olur.',
      en: 'the parameters of a handler are required. when nobody sends a `page`, the handler does not run and the answer is a 400. there are two ways to make a parameter optional: give it a first value (`int page = 1`), or put a `?` after the type (`string? word`), and then a value that was not sent is `null`.',
    },
    {
      az: 'header-dən oxumaq üçün bunu açıq yazırsan: `[FromHeader(Name = "X-Guest")]`. bu etiket üçün `using Microsoft.AspNetCore.Mvc;` lazımdır. route və query üçün etiket lazım deyil, onları framework addan tapır.',
      en: 'to read from a header you have to say so: `[FromHeader(Name = "X-Guest")]`. the line `using Microsoft.AspNetCore.Mvc;` brings this attribute in. the route and the query need no attribute, the framework finds them by the name.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma menyunun səhifəsini istəyir. necə?', en: 'dolma wants a page of the menu. how?' },
  choices: [
    {
      label: same('`/menu?page=2`'),
      mood: 'happy',
      says: { az: 'iki.', en: 'two.' },
      example: website(page, ['GET /menu?page=2', 'GET /menu?page=two'], 'GET /menu?page=2 -> 200 page 2\nGET /menu?page=two -> 400 '),
      meaning: {
        az: 'route-da `{page}` yoxdur, ona görə dəyər query-dən gəldi. ədədə çevrilməyən `two` burada da 400-dür.',
        en: 'there is no `{page}` in the route, so the value came from the query. a `two` that is not a number is a 400 here as well.',
      },
      Picture: PageTwo,
    },
    {
      label: { az: '`/menu`, `int page` ilə', en: '`/menu`, with `int page`' },
      mood: 'sleepy',
      says: { az: 'dörd yüz?', en: 'four hundred?' },
      example: website(page, ['GET /menu'], 'GET /menu -> 400 Microsoft.AspNetCore.Http.BadHttpRequestException: Required parameter "int page" was not provided from query string.', development),
      meaning: {
        az: 'parametr məcburidir. `Development`-də səbəb açıq yazılır: `page` query-də yoxdur. `Production`-da boş 400 gələrdi.',
        en: 'the parameter is required. in `Development` the reason is written out: there is no `page` in the query. in `Production` it would be an empty 400.',
      },
      Picture: PageMissing,
    },
    {
      label: { az: '`/menu`, `int page = 1` ilə', en: '`/menu`, with `int page = 1`' },
      mood: 'loving',
      says: { az: 'bir.', en: 'one.' },
      example: website(pageOne, ['GET /menu', 'GET /menu?page=2'], 'GET /menu -> 200 page 1\nGET /menu?page=2 -> 200 page 2'),
      meaning: {
        az: 'dəyər göndərilməyəndə parametrin ilk dəyəri işləyir. menyunu ilk dəfə açan səhifə nömrəsi bilmir, ona görə belə daha rahatdır.',
        en: 'when no value is sent, the first value of the parameter is used. somebody who opens the menu for the first time knows no page number, so this is friendlier.',
      },
      Picture: PageByItself,
    },
    {
      label: { az: 'adı header-də', en: 'a name in a header' },
      mood: 'smug',
      says: { az: 'dolma.', en: 'dolma.' },
      example: website(header, ['GET /hello', 'GET /hello\nX-Guest: dolma'], 'GET /hello -> 200 hello, stranger\nGET /hello\nX-Guest: dolma\n-> 200 hello, dolma', { usings: 'using Microsoft.AspNetCore.Mvc;\n' }),
      meaning: {
        az: 'ünvan eynidir, ad isə sorğunun header-indədir. `??` “`null`-dursa, sağdakını götür” deməkdir.',
        en: 'the address is the same, the name travels in a header of the request. `??` means “if it is `null`, take the one on the right”.',
      },
      Picture: NameInTheHeader,
    },
  ],
}

// ---- part 4 ----

const orderClass = '\n\nclass Order\n{\n    public string Drink { get; set; } = "";\n    public int Glasses { get; set; }\n}'
const post = 'app.MapPost("/orders", (Order order) =>\n    order.Glasses + " x " + order.Drink);'
const withOrder = { classes: orderClass, shown: program(post).slice(program(post).indexOf('app.MapPost')) + orderClass }

const inTheBody: Part = {
  title: { az: 'body: JSON obyekt olur', en: 'the body: JSON becomes an object' },
  paragraphs: [
    {
      az: 'sifarişin bir neçə sahəsi var, ünvana sığmır. onu body-də, JSON kimi göndərirlər. sən handler-in parametrində öz class-ını istəyirsən: `(Order order) => …`. framework JSON-u oxuyub obyekti özü doldurur.',
      en: 'an order has several fields, that is too much for an address. it is sent in the body, as JSON. you ask for your own class in the parameters of the handler: `(Order order) => …`. the framework reads the JSON and fills the object.',
    },
    {
      az: 'qayda belədir: `int` və `string` kimi sadə tiplər route-dan və ya query-dən gəlir. class və interface üçün isə framework əvvəl service-lər siyahısına baxır. tip orada varsa, obyekt oradan gəlir, yoxdursa, body-dən oxunur. bir sorğunun bir body-si var, ona görə bir handler body-dən yalnız bir obyekt ala bilər.',
      en: 'the rule is this: simple types like `int` and `string` come from the route or the query. for a class or an interface the framework looks at the list of services first. when the type is there, the object comes from there, and if not, it is read from the body. a request has one body, so a handler can only take one object from it.',
    },
    {
      az: 'adlarda böyük-kiçik hərf fərqi yoxdur: JSON-dakı `glasses` property-si `Glasses`-ə düşür. JSON-da olmayan sahə xəta vermir, property ilk dəyərində qalır: ədəd üçün bu 0-dır. dəyər istənilən tipə çevrilmirsə, cavab 400-dür.',
      en: 'capital letters make no difference in the names: `glasses` in the JSON goes into the property `Glasses`. a field that is missing in the JSON is no error, the property keeps its first value: for a number that is 0. when a value can’t be converted, the answer is a 400.',
    },
    {
      az: '`GET` və `DELETE` body-ni özbaşına oxumur. göndərilən obyekt üçün adətən `MapPost` və ya `MapPut` yazılır.',
      en: 'a `GET` or a `DELETE` does not read the body by itself. for an object that is sent, people usually write `MapPost` or `MapPut`.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud sifariş verir. JSON-da nə yazıb?', en: 'noxud orders. what does the JSON say?' },
  choices: [
    {
      label: { az: 'hər şeyi', en: 'everything' },
      mood: 'smug',
      says: { az: 'iki çay! sifariş yazmağı məndən öyrənin!', en: 'two teas! that’s how you write an order!' },
      example: run(program(post), ['POST /orders\n{"drink":"tea","glasses":2}'], 'POST /orders\n{"drink":"tea","glasses":2}\n-> 200 2 x tea', withOrder),
      meaning: {
        az: 'JSON-un iki sahəsi `Order` obyektinin iki property-si oldu. handler JSON görmür, hazır obyektlə işləyir.',
        en: 'the two fields of the JSON became the two properties of an `Order`. the handler never sees JSON, it works with the finished object.',
      },
      Picture: WholeOrder,
    },
    {
      label: { az: 'stəkanların sayını unudub', en: 'forgot how many glasses' },
      mood: 'crying',
      says: { az: 'sıfır stəkan?! mən susuzam!', en: 'zero glasses?! but i’m thirsty!' },
      example: run(program(post), ['POST /orders\n{"drink":"tea"}'], 'POST /orders\n{"drink":"tea"}\n-> 200 0 x tea', withOrder),
      meaning: {
        az: 'xəta yoxdur, `Glasses` 0 qaldı. framework “unudub”, yoxsa “sıfır istəyir” ayırd etmir. bunun üçün qayda lazımdır: növbəti hissə.',
        en: 'there is no error, `Glasses` stayed 0. the framework can’t tell “forgot it” from “wants zero”. for that you need a rule: that is the next part.',
      },
      Picture: NoGlasses,
    },
    {
      label: { az: 'ədəd yerinə söz', en: 'a word for the number' },
      mood: 'furious',
      says: { az: '“iki” yazmışam! oxumağı bacarmırlar!', en: 'i wrote “two”! can’t they read?!' },
      example: run(program(post), ['POST /orders\n{"drink":"tea","glasses":"two"}'], 'POST /orders\n{"drink":"tea","glasses":"two"}\n-> 400 ', withOrder),
      meaning: {
        az: '`"two"` mətni `int` ola bilmədi. handler işləmədi, qonaq 400 aldı. bunu sən yoxlamadın, binding özü gördü.',
        en: 'the text `"two"` could not become an `int`. the handler did not run, and the guest got a 400. you did not check this, the binding noticed it.',
      },
      Picture: WordForANumber,
    },
  ],
}

// ---- part 5 ----

const usings = 'using System.ComponentModel.DataAnnotations;\n'
const ruledClass = '\n\npublic class Order\n{\n    [Required]\n    public string Drink { get; set; } = "";\n    [Range(1, 10)]\n    public int Glasses { get; set; }\n}'
const addValidation = 'builder.Services.AddValidation();\n'
const tooMany = 'POST /orders\n{"drink":"","glasses":500}'
const complaint = `-> 400 {
  "title": "One or more validation errors occurred.",
  "errors": {
    "Drink": [
      "The Drink field is required."
    ],
    "Glasses": [
      "The field Glasses must be between 1 and 10."
    ]
  }
}`
const ruled = (services: string, requests: string[], prints: string) =>
  run(program(post, services), requests, prints, { usings, whole: true, classes: ruledClass, shown: (services ? program(post, services).slice(program(post, services).indexOf(services)) : post + '\n\napp.Run();') + ruledClass })

const rules: Part = {
  title: { az: 'tip düzdür, bəs dəyər?', en: 'the type is right, but is the value?' },
  paragraphs: [
    {
      az: '500 düzgün `int`-dir, amma 500 stəkan çay normal sifariş deyil. binding yalnız tipə baxır, mənaya yox. mənanı yoxlamağa validation deyilir.',
      en: '500 is a perfectly good `int`, but 500 glasses of tea are not a normal order. binding only looks at the type, not at the sense. checking the sense is called validation.',
    },
    {
      az: 'qaydaları class-a yazırsan. “konfiqurasiya və options” dərsindəki etiketlər burada da işləyir: `[Required]` boş mətni buraxmır, `[Range(1, 10)]` sərhəd qoyur. sonra `builder.Services.AddValidation()` yazırsan. .NET 10-dan bəri minimal API bununla hər obyekti handler-dən əvvəl yoxlayır.',
      en: 'you write the rules into the class. the attributes from the lesson “configuration and options” work here too: `[Required]` does not accept an empty text, `[Range(1, 10)]` sets the limits. then you add the line `builder.Services.AddValidation()` to `Program.cs`. since .NET 10, this makes a minimal API check every object before the handler.',
    },
    {
      az: 'qayda pozulsa, handler işləmir. qonaq 400 alır, body-də isə hansı sahədə nəyin səhv olduğu yazılır. bu, boş 400-dən qat-qat faydalıdır: qonaq nəyi düzəltməli olduğunu bilir.',
      en: 'when a rule is broken, the handler does not run. the guest gets a 400, and the body says which field is wrong and why. that is far more useful than an empty 400: the guest knows what to fix.',
    },
    {
      az: 'class-ın qabağında `public` yaz. misalı `public` olmadan da işlətdik: yoxlama səssizcə baş vermədi, 500 stəkan qəbul olundu.',
      en: 'write `public` in front of the class. we ran the example without it as well: the check quietly did not happen, and 500 glasses were accepted.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'kimsə 500 stəkan istəyir, içməlinin adını da yazmayıb. nərgiz nə etsin?', en: 'somebody wants 500 glasses and named no drink. what should nərgiz do?' },
  choices: [
    {
      label: { az: 'qaydaları yazsın, vəssalam', en: 'write the rules, that’s all' },
      mood: 'crying',
      says: { az: 'beş yüz stəkan?! bunları kim yuyacaq?!', en: 'five hundred glasses?! who will wash them?!' },
      example: ruled('', [tooMany], tooMany + '\n-> 200 500 x '),
      meaning: {
        az: 'etiketlər class-dadır, amma onlara heç kim baxmadı: `AddValidation` yazılmayıb. sifariş adsız içməli ilə qəbul olundu.',
        en: 'the attributes are in the class, but nobody looked at them: there is no `AddValidation`. the order was accepted, with a drink that has no name.',
      },
      Picture: FiveHundredGlasses,
    },
    {
      label: { az: '`AddValidation` da yazsın', en: 'add `AddValidation` too' },
      mood: 'smug',
      says: { az: 'iki səhvin var. ikisini də yazmışam.', en: 'you made two mistakes. i listed both.' },
      example: ruled(addValidation, [tooMany], tooMany + '\n' + complaint),
      meaning: {
        az: 'handler işləmədi, cavabı framework yazdı. iki səhvin ikisi də bir dəfəyə göründü. (JSON-u oxunaqlı olsun deyə sətirlərə böldük.)',
        en: 'the handler did not run, the framework wrote the answer. both mistakes showed up at once. (we put the JSON on several lines to make it readable.)',
      },
      Picture: RefusedPolitely,
    },
    {
      label: { az: '`AddValidation`, düzgün sifariş', en: '`AddValidation`, a good order' },
      mood: 'happy',
      says: { az: 'iki stəkan. bax, belə qonağı sevirəm.', en: 'two glasses. now that’s a guest i like.' },
      example: ruled(addValidation, ['POST /orders\n{"drink":"tea","glasses":2}'], 'POST /orders\n{"drink":"tea","glasses":2}\n-> 200 2 x tea'),
      meaning: {
        az: 'qaydalar pozulmayıb, handler həmişəki kimi işlədi. handler-in içində heç bir `if` yazmadıq.',
        en: 'no rule was broken, and the handler ran as always. we did not write a single `if` in it.',
      },
      Picture: TwoGlasses,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'word-in-int', idea: 'route',
    question: { az: '`GET /rooms/blue` nə cavab alır?', en: 'what does `GET /rooms/blue` get?' },
    example: website('app.MapGet("/rooms/{number}", (int number) =>\n    "room " + number);', ['GET /rooms/blue'], 'GET /rooms/blue -> 400 '),
    options: [same('400'), same('404'), same('500'), { az: '200 və `room 0`', en: '200 and `room 0`' }],
    explanation: {
      az: 'route uyğundur, constraint yoxdur. amma `blue` sözü `int` ola bilmir, bu da qonağın səhvidir: 400.',
      en: 'the route fits, there is no constraint. but the word `blue` can’t become an `int`, and that is the mistake of the guest: 400.',
    },
  },
  {
    kind: 'choice', id: 'most-exact', idea: 'which',
    question: { az: '`GET /cats/best` nə cavab alır?', en: 'what does `GET /cats/best` get?' },
    example: website('app.MapGet("/cats/{name}", (string name) =>\n    "cat " + name);\napp.MapGet("/cats/best", () => "all of them");', ['GET /cats/best'], 'GET /cats/best -> 200 all of them'),
    options: [same('`all of them`'), same('`cat best`'), { az: '500, iki route toqquşur', en: '500, two routes are in conflict' }, same('404')],
    explanation: {
      az: 'sözün özü parametrdən dəqiqdir. yazılma sırası rol oynamır.',
      en: 'the word itself is more exact than a parameter. the order of the lines plays no part.',
    },
  },
  {
    kind: 'choice', id: 'wrong-method', idea: 'which',
    question: { az: 'yalnız `app.MapGet("/tea", …)` yazılıb. `DELETE /tea` nə alır?', en: 'there is only `app.MapGet("/tea", …)`. what does `DELETE /tea` get?' },
    options: [
      { az: '405: ünvan var, bu method yoxdur', en: '405: the address exists, the method does not' },
      { az: '404: `/tea` ünvanı tapılmadı', en: '404: the address `/tea` was not found' },
      { az: '200: `MapGet` hamıya cavab verir', en: '200: `MapGet` answers everybody' },
      { az: '400: body göndərilməyib', en: '400: there is no body' },
    ],
    explanation: {
      az: 'method da seçimə daxildir. ünvan tanındığı üçün 404 yox, 405 gəlir.',
      en: 'the method is part of the choice. the address is known, so it is a 405 and not a 404.',
    },
  },
  {
    kind: 'choice', id: 'where-from', idea: 'sources',
    question: { az: '`id` və `sort` dəyərləri haradan gəlir?', en: 'where do the values `id` and `sort` come from?' },
    example: { language: 'csharp', code: 'app.MapGet("/rooms/{id}", (int id, string sort) =>\n    …);' },
    options: [
      { az: '`id` route-dan, `sort` query-dən', en: '`id` from the route, `sort` from the query' },
      { az: '`id` query-dən, `sort` route-dan', en: '`id` from the query, `sort` from the route' },
      { az: 'ikisi də route-dan', en: 'both from the route' },
      { az: '`id` route-dan, `sort` body-dən', en: '`id` from the route, `sort` from the body' },
    ],
    explanation: {
      az: '`{id}` route-da var. `sort` orada yoxdur, tipi sadədir, deməli, query-dən oxunur.',
      en: '`{id}` is in the route. `sort` is not, and its type is a simple one, so it is read from the query.',
    },
  },
  {
    kind: 'choice', id: 'make-optional', idea: 'sources',
    question: { az: '`GET /stars` boş 400 verir. qonaq say yazmasa, 10 ulduz görünsün. nəyi dəyişirsən?', en: '`GET /stars` gives an empty 400. without a number, the guest should see 10 stars. what do you change?' },
    example: { language: 'csharp', code: 'app.MapGet("/stars", (int count) =>\n    "stars: " + count);' },
    options: [
      { az: 'parametri `int count = 10` yazıram', en: 'i write the parameter as `int count = 10`' },
      { az: 'route-u `/stars/{count}` edirəm', en: 'i change the route to `/stars/{count}`' },
      { az: '`MapGet`-i `MapPost` ilə əvəz edirəm', en: 'i replace `MapGet` with `MapPost`' },
      { az: 'parametri `string count` yazıram', en: 'i write the parameter as `string count`' },
    ],
    explanation: {
      az: 'ilk dəyəri olan parametr məcburi deyil. `{count}` route-da olsa, `/stars` ünvanı heç uyğun gəlməz.',
      en: 'a parameter with a first value is not required. with `{count}` in the route, the address `/stars` would not fit at all.',
    },
  },
  {
    kind: 'choice', id: 'missing-field', idea: 'body',
    question: { az: 'qonaq `{"name":"Mia"}` göndərir. cavab nə olur?', en: 'a guest sends `{"name":"Mia"}`. what is the answer?' },
    example: run(
      program('app.MapPost("/cats", (Cat cat) =>\n    cat.Name + ", age " + cat.Age);') + '\n\nclass Cat\n{\n    public string Name { get; set; } = "";\n    public int Age { get; set; }\n}',
      ['POST /cats\n{"name":"Mia"}'], 'POST /cats\n{"name":"Mia"}\n-> 200 Mia, age 0',
    ),
    options: [
      { az: '200 və `Mia, age 0`', en: '200 and `Mia, age 0`' },
      { az: '400, çünki `age` yoxdur', en: '400, because there is no `age`' },
      { az: '200 və `, age 0`, ad boşdur', en: '200 and `, age 0`, with no name' },
      { az: '500, çünki `Age` dəyəri `null` oldu', en: '500, because `Age` was `null`' },
    ],
    explanation: {
      az: 'olmayan sahə xəta vermir, `int` 0 qalır. `name` isə `Name`-ə düşür, hərfin böyüklüyü fərq etmir.',
      en: 'a missing field is no error, the `int` stays 0. and `name` goes into `Name`, capital letters make no difference.',
    },
  },
  {
    kind: 'choice', id: 'rules-ignored', idea: 'validation',
    question: { az: '`public` class-da `[Range(1, 10)]` var, amma 500 yenə qəbul olunur. nə çatmır?', en: 'a `public` class has `[Range(1, 10)]`, but a 500 is still accepted. what is missing?' },
    options: [
      same('`builder.Services.AddValidation()`'),
      same('`app.MapGroup("/orders")`'),
      same('`[FromHeader(Name = "Range")]`'),
      same('`{glasses:int}`'),
    ],
    explanation: {
      az: 'etiket yalnız qaydanı deyir. ona baxmağı `AddValidation` tapşırır.',
      en: 'the attribute only states the rule. `AddValidation` is what makes somebody look at it.',
    },
  },
  {
    kind: 'choice', id: 'group-address', idea: 'which',
    question: { az: 'bu endpoint hansı sorğuya cavab verir?', en: 'which request does this endpoint answer?' },
    example: { language: 'csharp', code: 'var cats = app.MapGroup("/cats");\ncats.MapGet("/{id:int}/toys", (int id) => …);' },
    options: [same('`GET /cats/4/toys`'), same('`GET /4/toys`'), same('`GET /cats/toys`'), same('`GET /toys/cats/4`')],
    explanation: {
      az: 'qrupun `/cats` başlanğıcı endpoint-in ünvanının qabağına yazılır.',
      en: 'the beginning `/cats` of the group goes in front of the address of the endpoint.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-routing', idea: 'route',
    question: { az: 'routing nə edir?', en: 'what does routing do?' },
    options: [
      { az: 'sorğuya uyğun endpoint-i tapır', en: 'it finds the endpoint that fits a request' },
      { az: 'JSON-u C# obyektinə çevirir', en: 'it turns JSON into a C# object' },
      { az: 'cavabın status kodunu seçir', en: 'it picks the status code of the response' },
    ],
    explanation: { az: 'JSON-dan obyekt düzəldən isə binding-dir.', en: 'making an object out of JSON is the job of binding.' },
  },
  {
    kind: 'choice', id: 'k-curly', idea: 'route',
    question: { az: '`/doors/{color}` yazılışında `{color}` nədir?', en: 'what is `{color}` in `/doors/{color}`?' },
    options: [
      { az: 'ünvanın dəyişən hissəsi', en: 'the part of the address that changes' },
      { az: 'ünvanda olduğu kimi yazılan söz', en: 'a word that is typed just like that' },
      { az: 'cavabın JSON formatı', en: 'the JSON format of the response' },
    ],
    explanation: { az: 'handler-in eyni adlı parametri həmin dəyəri alır.', en: 'the parameter of the handler with the same name gets that value.' },
  },
  {
    kind: 'choice', id: 'k-body', idea: 'body',
    question: { az: '`MapPost("/orders", (Order order) => …)`: `order` haradan gəlir? `Order` service kimi yazılmayıb.', en: '`MapPost("/orders", (Order order) => …)`: where does `order` come from? `Order` is not registered as a service.' },
    options: [
      { az: 'sorğunun body-sindəki JSON-dan', en: 'from the JSON in the body' },
      { az: 'ünvandakı sual işarəsindən sonra', en: 'from what follows the question mark' },
      { az: '`appsettings.json` faylından', en: 'from the file `appsettings.json`' },
    ],
    explanation: { az: 'service olmayan class body-dən oxunur.', en: 'a class that is not a service is read from the body.' },
  },
  {
    kind: 'choice', id: 'k-400', idea: 'validation',
    question: { az: '400 nə deməkdir?', en: 'what does a 400 mean?' },
    options: [
      { az: 'sorğuda səhv var', en: 'the request has a mistake in it' },
      { az: 'server özü yıxıldı', en: 'the server itself fell over' },
      { az: 'belə ünvan yoxdur', en: 'there is no such address' },
    ],
    explanation: { az: 'serverin öz xətası 500, olmayan ünvan isə 404-dür.', en: 'a mistake of the server is a 500, and an address that does not exist is a 404.' },
  },
]

// ---- mistakes ----

const otherName = 'app.MapGet("/tables/{number}", (int table) =>\n    "tea for table " + table);'
const twoBodies = 'app.MapPost("/orders", (Order order, Guest guest) =>\n    guest.Name + ": " + order.Drink);'
const oneBody = 'app.MapPost("/orders", (Order order) =>\n    order.Guest.Name + ": " + order.Drink);'
const guestClass = '\n\nclass Guest\n{\n    public string Name { get; set; } = "";\n}'
const simpleOrder = '\n\nclass Order\n{\n    public string Drink { get; set; } = "";\n}'
const orderWithGuest = '\n\nclass Order\n{\n    public string Drink { get; set; } = "";\n    public Guest Guest { get; set; } = new();\n}'
const letter = 'POST /orders\n{"drink":"tea","guest":{"name":"dolma"}}'

export const lesson: Lesson = {
  mainIdea: {
    az: 'routing sorğuya uyğun endpoint-i tapır, binding sorğudakı məlumatdan parametrlər düzəldir, validation isə dəyərlərin mənasına baxır.',
    en: 'routing finds the endpoint for a request, binding makes parameters out of its data, and validation looks at whether the values make sense.',
  },
  opening: {
    cast: { left: 'lale', behind: 'xezri', right: 'samo' },
    Props: AddressProps,
    shots: [
      { seconds: 1.8, speaker: 'lale', text: { az: 'xəzri, bu çay beşə!', en: 'xəzri, this tea is for five!' }, moods: { lale: 'happy', xezri: 'smug', samo: 'calm' } },
      { seconds: 2.2, speaker: 'xezri', text: { az: 'beş kimdir? otaqdır? saatdır?', en: 'who is five? a room? an hour?' }, moods: { xezri: 'shocked', lale: 'calm', samo: 'sleepy' } },
      { seconds: 2, speaker: 'samo', text: { az: 'ünvanı düz yaz: /tables/5', en: 'write the address: /tables/5' }, moods: { samo: 'calm', lale: 'shocked', xezri: 'calm' } },
      { seconds: 1.8, speaker: 'xezri', text: { az: 'getdi! çatdı! aşdı!', en: 'gone! delivered! spilled!' }, moods: { xezri: 'happy', lale: 'shocked', samo: 'calm' } },
      { seconds: 2, speaker: 'lale', text: { az: 'ünvan düz idi. çatdırılma yox.', en: 'the address was right. the delivery wasn’t.' }, moods: { lale: 'crying', xezri: 'smug', samo: 'sleepy' } },
    ],
  },
  parts: [inThePath, whichOne, besideThePath, inTheBody, rules],
  mistakes: [
    {
      title: { az: 'route-da bir ad, parametrdə başqa ad', en: 'one name in the route, another in the parameter' },
      wrong: website(otherName, ['GET /tables/5'], 'GET /tables/5 -> 400 Microsoft.AspNetCore.Http.BadHttpRequestException: Required parameter "int table" was not provided from query string.', development),
      right: website(table, ['GET /tables/5'], 'GET /tables/5 -> 200 tea for table 5', development),
      why: {
        az: '`table` adı route-da yoxdur, ona görə framework onu query-də axtardı. xətanın mətni bunu deyir: “from query string”. adları eyniləşdir.',
        en: 'there is no `table` in the route, so the framework looked in the query. the text of the error says so: “from query string”. use the same name in both places.',
      },
    },
    {
      title: { az: 'body-dən iki obyekt istəmək', en: 'asking the body for two objects' },
      wrong: run(program(twoBodies), [letter], letter + '\n-> 500 System.InvalidOperationException: Failure to infer one or more parameters.', { ...development, classes: simpleOrder + guestClass, shown: twoBodies }),
      right: run(program(oneBody), [letter], letter + '\n-> 200 dolma: tea', { ...development, classes: orderWithGuest + guestClass, shown: oneBody + '\n\napp.Run();' + orderWithGuest }),
      why: {
        az: 'sorğunun bir body-si var. iki obyekt lazımdırsa, onları bir class-ın içinə yığ: JSON da elə iç-içə yazılır.',
        en: 'a request has one body. when you need two objects, put them into one class: the JSON is nested in the same way.',
      },
    },
    {
      title: { az: 'yanlış dəyəri constraint ilə yoxlamaq', en: 'checking input with a constraint' },
      wrong: website(onlyNumbers.replace('int}', 'int:range(1,9)}'), ['GET /tables/50'], 'GET /tables/50 -> 404 ', { whole: true }),
      right: run(program(table.replace('(int number)', '(\n    [Range(1, 9)] int number)'), addValidation), ['GET /tables/50'], 'GET /tables/50 -> 400 {\n  "title": "One or more validation errors occurred.",\n  "errors": {\n    "number": [\n      "The field number must be between 1 and 9."\n    ]\n  }\n}', { usings, whole: true, shown: table.replace('(int number)', '(\n    [Range(1, 9)] int number)') }),
      why: {
        az: '404 qonağa “belə səhifə yoxdur” deyir, o da ünvanda səhv axtarır. etiket və `AddValidation` isə səbəbi yazır. (`AddValidation` “bütün fayl”-dadır.)',
        en: 'the 404 tells the guest “there is no such page”, and they look for a typo in the address. the attribute with `AddValidation` says what is wrong. (`AddValidation` is in “the whole file”.)',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'route-dakı `{number}` eyni adlı parametrə düşür', en: '`{number}` in the route goes into the parameter with the same name' },
      { az: 'sıra yox, dəqiqlik: `today` sözü `{name}`-dən güclüdür', en: 'exact beats general, whatever the order: `today` beats `{name}`' },
      { az: 'route-da yoxdursa, sadə tip query-dən, class body-dən gəlir', en: 'not in the route: a simple type comes from the query, a class from the body' },
      { az: 'parametr məcburidir, `= 1` və ya `?` onu sərbəst edir', en: 'a parameter is required, `= 1` or a `?` makes it optional' },
      { az: 'çevrilməyən dəyər 400, tapılmayan ünvan 404, yad method 405', en: 'a value that can’t be converted: 400, an unknown address: 404, a method nobody handles: 405' },
      { az: 'mənanı etiketlər və `AddValidation` yoxlayır', en: 'attributes and `AddValidation` check whether a value makes sense' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'qonaqların hərəsi bir dəyər gətirib. framework onu haradan oxuyacaq?', en: 'every guest brings a value. where will the framework read it from?' },
    customers: [
      { who: 'lale', order: { az: '`GET /tables/7` göndərirəm. handler-də `/tables/{number}` və `int number` yazılıb.', en: 'i send `GET /tables/7`. the endpoint has `/tables/{number}` and `int number`.' }, answers: [{ az: 'route-dan', en: 'the route' }, { az: 'query-dən', en: 'the query' }, { az: 'body-dən', en: 'the body' }] },
      { who: 'dolma', order: { az: '`GET /menu?page=3`. handler-də `/menu` və `int page` var.', en: '`GET /menu?page=3`. the endpoint has `/menu` and `int page`.' }, answers: [{ az: 'query-dən', en: 'the query' }, { az: 'route-dan', en: 'the route' }, { az: 'header-dən', en: 'a header' }] },
      { who: 'noxud', order: { az: '`POST /orders`, JSON ilə. handler `(Order order)` istəyir, `Order` mənim adi class-ımdır!', en: '`POST /orders` with JSON. the handler asks for `(Order order)`, and `Order` is a plain class of mine!' }, answers: [{ az: 'body-dən', en: 'the body' }, { az: 'query-dən', en: 'the query' }, { az: 'service-lər siyahısından', en: 'the list of services' }] },
      { who: 'xezri', order: { az: 'adım `X-Guest: xezri` sətrindədir. handler-də `[FromHeader(Name = "X-Guest")]` yazılıb.', en: 'my name is in the line `X-Guest: xezri`. the handler says `[FromHeader(Name = "X-Guest")]`.' }, answers: [{ az: 'header-dən', en: 'a header' }, { az: 'body-dən', en: 'the body' }, { az: 'route-dan', en: 'the route' }] },
      { who: 'samo', order: { az: 'mən heç nə göndərmirəm. handler `(Kettle kettle)` istəyir, `AddSingleton<Kettle>()` isə çoxdan yazılıb.', en: 'i send nothing. the handler asks for `(Kettle kettle)`, and `AddSingleton<Kettle>()` has long been there.' }, answers: [{ az: 'service-lər siyahısından', en: 'the list of services' }, { az: 'body-dən', en: 'the body' }, { az: 'header-dən', en: 'a header' }] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: routing in ASP.NET Core', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/routing?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: route handlers and route groups', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis/route-handlers?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: parameter binding in minimal APIs', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis/parameter-binding?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: validation in ASP.NET Core', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/validation?view=aspnetcore-10.0' },
  ],
}
