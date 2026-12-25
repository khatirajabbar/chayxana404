import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  ArrayToItems, BadAnswer, BothTogether, ButtonSleeps, CheckedAnswer, EverythingAgain, GoodAnswer, NoAnswer, ObjectToText, OldWay,
  OneSugarProps, OnlyTheNews, TextToObject, ThenAndThen, ThenSorry, ThenTheMenu, TicketOnThePage, WaitsForIt, WrongQuotes,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const js = (code: string, prints: string) => ({ language: 'javascript', code, prints }) satisfies Example
const piece = (code: string): Example => ({ language: 'javascript', code })

// What `fetch` can get in the small pages of this lesson. Every other name gives a 404.
const files = {
  'news.txt': 'the jam is back!',
  'tea.txt': 'tea: 2 manat',
  'cake.txt': 'cake: 5 manat',
  'menu.json': '{"tea": 2, "cake": 5}',
  'list.json': '[{"name": "tea", "price": 2}, {"name": "cake", "price": 5}]',
}

// A small page whose scripts really run. The card shows only `code`, the rest is folded under "the whole file".
const page = (code: string, body: string, firstLines = '', lastLines = ''): Example => ({
  language: 'javascript', before: body + '<script>\n' + firstLines, code, after: lastLines + '\n</script>', runsPage: true, files,
})

const newsBody = '<p id="news">...</p>\n'
const findNews = 'const news = document.querySelector("#news");\n\n'
const news = (code: string) => page(code, newsBody, findNews)

const opening: Scene = {
  cast: { left: 'kamran', behind: 'dolma', right: 'nergiz' },
  Props: OneSugarProps,
  shots: [
    {
      seconds: 2, speaker: 'kamran', moods: { kamran: 'happy', nergiz: 'calm', dolma: 'asleep' },
      text: { az: 'çayıma bir qənd, zəhmət olmasa.', en: 'one sugar for my tea, please.' },
    },
    {
      seconds: 2.2, speaker: 'nergiz', moods: { nergiz: 'smug', kamran: 'shocked', dolma: 'asleep' },
      text: { az: 'hamı çölə! hər şeyi təzədən qururuq.', en: 'everybody out! we set it all up again.' },
    },
    {
      seconds: 1.8, speaker: 'kamran', moods: { kamran: 'crying', nergiz: 'calm', dolma: 'sleepy' },
      text: { az: 'bir qəndə görə?! çayım hanı?', en: 'for one sugar?! where’s my tea?' },
    },
    { seconds: 1.6, speaker: 'dolma', moods: { dolma: 'sleepy', nergiz: 'shocked', kamran: 'crying' }, text: same('fetch.') },
    {
      seconds: 2.4, speaker: 'nergiz', moods: { nergiz: 'happy', kamran: 'loving', dolma: 'asleep' },
      text: { az: 'hə... yalnız qəndi gətirdim. hamı yerində!', en: 'oh... i got just the sugar. nobody moved!' },
    },
  ],
}

const ajax: Part = {
  title: { az: 'AJAX: səhifəni yox, bir parçanı yenilə', en: 'AJAX: renew one piece, not the page' },
  paragraphs: [
    {
      az: 'link-ə basanda brauzer yeni səhifə yükləyir: köhnə DOM gedir, yazdığın mətn də onunla birlikdə. çox vaxt isə yalnız bir parça lazımdır: təzə xəbər, səbətdəki say, axtarışın nəticəsi.',
      en: 'when you click a link, the browser loads a new page: the old DOM goes away, and so does what you were typing. but often you need only one piece: the latest news, the number in the cart, the results of a search.',
    },
    {
      az: 'AJAX bunun adıdır: JavaScript arxa planda serverə sorğu göndərir və gələn cavabla səhifənin yalnız bir yerini dəyişir. ad “Asynchronous JavaScript and XML” sözlərindəndir, amma bu gün cavab adətən XML yox, JSON olur.',
      en: 'AJAX is the name for this: JavaScript sends a request to the server in the background, and changes only one place on the page with the answer. it stands for “Asynchronous JavaScript and XML”, but today the answer is usually JSON and not XML.',
    },
    {
      az: 'bu gün AJAX `fetch(...)` funksiyası ilə yazılır, onu brauzer verir. aşağıdakı balaca səhifələrin arxasında əsl server yoxdur: `fetch` orada dərsin öz fayllarını alır, olmayan ad üçün isə 404. kodun özü serverlə də eynidir.',
      en: 'today AJAX is written with the function `fetch(...)`, which the browser gives us. there is no real server behind the small pages below: there, `fetch` gets files that belong to this lesson, and a 404 for a name that does not exist. the code itself is the same with a server.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz qonağın səhifəsinə təzə xəbəri gətirir:', en: 'nərgiz brings the latest news to a guest’s page:' },
  choices: [
    {
      label: { az: 'link ilə', en: 'with a link' },
      mood: 'furious',
      says: { az: 'hamı qalxsın! səhifə dəyişir!', en: 'everybody up! the page is changing!' },
      example: { language: 'html', code: '<p>\n  <label>my order <input></label>\n</p>\n<a href="news.html">news</a>' },
      meaning: {
        az: 'brauzer `news.html`-i yükləyib onu bu səhifənin yerinə qoyur. xanaya yazılan yarımçıq sifariş də köhnə səhifə ilə gedir. başqa məqaləyə keçəndə bu, normaldır, bir sətir xəbər üçün isə çoxdur.',
        en: 'the browser loads `news.html` and puts it in the place of this page. a half-written order in the field goes away with the old page. that is fine for moving on to another article, but too much for one line of news.',
      },
      Picture: EverythingAgain,
    },
    {
      label: { az: '`fetch` ilə', en: 'with `fetch`' },
      mood: 'happy',
      says: { az: 'oturun, oturun. yalnız xəbər gəldi.', en: 'stay seated. it’s only the news.' },
      example: page(
        'button.addEventListener("click", async () => {\n  const response = await fetch("news.txt");\n  news.textContent = await response.text();\n});',
        '<p>\n  <label>my order <input></label>\n</p>\n<button>news</button>\n<p id="news">...</p>\n',
        'const button = document.querySelector("button");\nconst news = document.querySelector("#news");\n\n',
      ),
      meaning: {
        az: 'balaca səhifədə xanaya nəsə yaz, sonra `news` düyməsini bas. xəbər gəldi, yazdığın isə yerindədir: yalnız bir abzasın mətni dəyişdi. `await`-ləri növbəti hissə izah edir.',
        en: 'type something into the field of the small page, then click `news`. the news came, and what you typed is still there: only the text of one paragraph changed. the next part explains the `await`s.',
      },
      Picture: OnlyTheNews,
    },
    {
      label: { az: 'köhnə üsul', en: 'the old way' },
      mood: 'sleepy',
      says: { az: 'nənəmin üsulu. işləyir, amma uzundur.', en: 'grandma’s way. it works, but it’s long.' },
      example: piece('const request = new XMLHttpRequest();\nrequest.open("GET", "news.txt");\nrequest.addEventListener("load", () => {\n  news.textContent = request.responseText;\n});\nrequest.send();'),
      meaning: {
        az: '`XMLHttpRequest` eyni işi görür, AJAX əvvəllər bununla yazılırdı. köhnə kodda rast gələrsən, tanı. yeni kodda `fetch` yaz. (adında XML var, amma istənilən mətni gətirir.)',
        en: '`XMLHttpRequest` does the same job, and AJAX used to be written with it. you should recognise it when you meet it in old code. in new code, write `fetch`. (its name says XML, but it can bring any text.)',
      },
      Picture: OldWay,
    },
  ],
}

const promises: Part = {
  title: { az: 'promise: JavaScript-in `Task`-ı', en: 'a promise: the `Task` of JavaScript' },
  paragraphs: [
    {
      az: 'cavab yoldadır, ona görə `fetch` onu dərhal verə bilmir. promise qaytarır: işin qəbzi, C#-dakı `Task` kimi. `await` də C#-dakı kimidir: iş bitənə qədər bu funksiya dayanır, səhifə isə donmur. `await` yazmaq üçün funksiyanın qabağında `async` olmalıdır (qısa parçalarda o funksiyanı göstərmirik).',
      en: 'the answer is still on its way, so `fetch` can’t give it to you at once. it returns a promise: a ticket for the job, like a `Task` in C#. `await` is like in C# too: this function pauses until the job is done, and the page does not freeze. to write `await`, the function needs an `async` in front (short pieces of code here leave that function out).',
    },
    {
      az: 'fərq budur: unudulmuş `await`-i heç kim xatırlatmır. compiler yoxdur, dəyişəndə cavabın yerinə promise-in özü qalır. səhifəyə yazsan, `[object Promise]` görünər.',
      en: 'the difference: nobody tells you about a forgotten `await`. there is no compiler, and the variable holds the promise itself in place of the answer. if you write it on the page, you see `[object Promise]`.',
    },
    {
      az: '`then` köhnə yazılışdır: “cavab gələndə bu funksiyanı çağır”. bir neçə işi birlikdə gözləmək üçün `Promise.all([...])` var, C#-dakı `Task.WhenAll` kimi: cavablar array-də yazdığın sıra ilə durur.',
      en: '`then` is the older way of writing it: “when the answer comes, call this function”. to wait for several jobs together there is `Promise.all([...])`, like `Task.WhenAll` in C#: the answers come in the order you wrote them.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo xəbəri gözləyir. necə gözləsin?', en: 'samo is waiting for the news. how should samo wait?' },
  choices: [
    {
      label: same('`await`'),
      mood: 'happy',
      says: { az: 'xəbər gələnə qədər çay süzürəm!', en: 'i pour tea until the news is here!' },
      example: news('async function load() {\n  console.log("asking");\n  const response = await fetch("news.txt");\n  console.log("answer");\n  news.textContent = await response.text();\n}\n\nload();\nconsole.log("still working");'),
      meaning: {
        az: 'konsoldakı sıraya bax: `load` funksiyası `await`-də dayandı, `load()`-dan sonrakı sətir isə işlədi. `response.text()` da promise verir, çünki cavabın mətni hələ gəlir: orada da `await` lazımdır.',
        en: 'look at the order in the console: `load` paused at its `await`, and the line after `load()` went on. `response.text()` gives a promise too, because the text of the answer is still coming in: it needs an `await` as well.',
      },
      Picture: WaitsForIt,
    },
    {
      label: { az: 'unudulan `await`', en: 'a forgotten `await`' },
      mood: 'shocked',
      says: { az: 'xəbər əvəzinə qəbzi asdım divara!', en: 'i put the ticket on the wall, not the news!' },
      example: news('const response = fetch("news.txt");\nnews.textContent = response;'),
      meaning: {
        az: 'səhifədə `[object Promise]` görünür: promise mətnə çevrildi. xəta çıxmadı. ekranda bu yazını görsən, unudulmuş `await`-i axtar.',
        en: 'the page says `[object Promise]`: the promise was turned into text. there was no error. when you see this on a screen, look for a forgotten `await`.',
      },
      Picture: TicketOnThePage,
    },
    {
      label: same('`.then(...)`'),
      mood: 'calm',
      says: { az: 'gələndə bunu et. sonra da bunu.', en: 'when it’s here, do this. and then this.' },
      example: news('fetch("news.txt")\n  .then((response) => response.text())\n  .then((text) => {\n    news.textContent = text;\n  });'),
      meaning: {
        az: 'eyni iş `await`-siz: hər `then` əvvəlki addımın cavabını alır. xəta üçün axıra `.catch(...)` yazılır. internetdəki nümunələrin çoxu belədir, onu oxuya bilmək lazımdır. bu dərsdə `await` işlədirik.',
        en: 'the same job without `await`: every `then` gets the answer of the step before. for errors, you write `.catch(...)` at the end. many examples on the internet look like this, so you should be able to read it. in this lesson we use `await`.',
      },
      Picture: ThenAndThen,
    },
    {
      label: same('`Promise.all`'),
      mood: 'smug',
      says: { az: 'ikisini də eyni anda göndərdim.', en: 'i sent for both at the same time.' },
      example: news('async function load() {\n  const answers = await Promise.all([\n    fetch("tea.txt"),\n    fetch("cake.txt"),\n  ]);\n  news.textContent = await answers[0].text();\n  console.log(await answers[1].text());\n}\n\nload();'),
      meaning: {
        az: 'iki sorğu birlikdə yola çıxdı, ona görə təxminən ən uzunu qədər gözlədik, cəmi qədər yox. biri alınmasa, `Promise.all`-un `await`-i xəta verir.',
        en: 'both requests left together, so we waited about as long as the longer one, and not for both added up. if one of them fails, the `await` of `Promise.all` gives an error.',
      },
      Picture: BothTogether,
    },
  ],
}

const loadNews = (address: string) => `async function load() {\n  const response = await fetch("${address}");\n  console.log(response.status);\n  console.log(response.ok);\n  news.textContent = await response.text();\n}\n\nload();`

const answers: Part = {
  title: { az: '404 də cavabdır: `response.ok`', en: 'a 404 is an answer too: `response.ok`' },
  paragraphs: [
    {
      az: '`await fetch(...)` sənə `Response` obyekti verir. status kodu `response.status`-dadır, `response.ok` isə kod 200 ilə 299 arasındadırsa, `true`-dur. body-ni `text()` və ya `json()` ilə ayrıca oxuyursan.',
      en: '`await fetch(...)` gives you a `Response` object. the status code is in `response.status`, and `response.ok` is `true` when the code is from 200 to 299. you read the body separately, with `text()` or `json()`.',
    },
    {
      az: 'hamını çaşdıran yer: 404 və 500 `fetch` üçün xəta deyil. server cavab verib, deməli sorğu alınıb, exception yoxdur və `catch` işə düşmür. yoxlamaq sənin işindir: `if (!response.ok) { ... }`.',
      en: 'this surprises everybody: for `fetch`, a 404 or a 500 is no error. the server answered, so the request worked, there is no exception and no `catch` runs. checking is your job: `if (!response.ok) { ... }`.',
    },
    {
      az: '`fetch` yalnız cavabı ala bilməyəndə xəta atır: internet yoxdur, domain tapılmır, server işləmir və ya brauzer cavabı oxumağa icazə vermir. axırıncının adı CORS-dur, onun öz dərsi var.',
      en: '`fetch` only throws when it can’t get an answer: there is no internet, the domain is not found, the server is not running, or the browser does not allow the page to read the answer. the last one is called CORS, and it has a lesson of its own.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran cavabları araşdırır:', en: 'kamran investigates the answers:' },
  choices: [
    {
      label: same('`news.txt`'),
      mood: 'smug',
      says: { az: '200. ifadə təsdiqləndi.', en: '200. the statement is confirmed.' },
      example: news(loadNews('news.txt')),
      meaning: {
        az: 'fayl tapıldı: status 200, `ok`-un dəyəri `true`, body isə xəbərin mətni.',
        en: 'the file was found: the status is 200, `ok` is `true`, and the body is the text of the news.',
      },
      Picture: GoodAnswer,
    },
    {
      label: { az: 'adda hərf səhvi', en: 'a typo in the name' },
      mood: 'shocked',
      says: { az: 'xəbər budur: “not found”?! şübhəlidir!', en: 'the news is “not found”?! suspicious!' },
      example: news(loadNews('newss.txt')),
      meaning: {
        az: '404 gəldi, amma heç nə dayanmadı: axırıncı sətir də işlədi və xəta səhifəsinin mətni xəbər kimi göründü. kod heç bir xəta atmadı, istifadəçi isə mənasız yazı görür. (əsl Chrome 404-ü konsolda qırmızı yazır, amma kodu dayandırmır.)',
        en: 'a 404 came, but nothing stopped: the last line ran too, and the text of the error page was shown as the news. the code threw no error, and the user sees nonsense. (the real Chrome writes a 404 in red in its console, but it does not stop the code.)',
      },
      Picture: BadAnswer,
    },
    {
      label: { az: '`ok`-u yoxla', en: 'check `ok`' },
      mood: 'calm',
      says: { az: 'əvvəl sənədləri göstər. sonra danışarıq.', en: 'show me your papers first. then we talk.' },
      example: news('async function load() {\n  const response = await fetch("newss.txt");\n  if (!response.ok) {\n    news.textContent = "no news today";\n    return;\n  }\n  news.textContent = await response.text();\n}\n\nload();'),
      meaning: {
        az: '`return` funksiyanı burada bitirir, ona görə səhv cavabın body-si heç oxunmur. istifadəçiyə aydın cümlə göstərdik.',
        en: '`return` ends the function here, so the body of the bad answer is never read. we showed the user a clear sentence.',
      },
      Picture: CheckedAnswer,
    },
    {
      label: { az: 'cavab gəlmir', en: 'no answer' },
      mood: 'crying',
      says: { az: 'heç kim cavab vermir... iz itdi.', en: 'nobody answers... the trail is cold.' },
      example: news(loadNews('https://tea.example/news.txt')),
      meaning: {
        az: 'status da yoxdur, çünki cavab yoxdur. `await` xəta atdı və funksiya orada dayandı. `Failed to fetch` Chrome-un sözüdür, başqa brauzer başqa cür deyir. (balaca səhifədə `://` olan hər ünvan belə bitir. əsl Chrome-da da olmayan domain-lə eyni mesajı aldıq.)',
        en: 'there is no status, because there is no answer. the `await` threw an error, and the function stopped there. `Failed to fetch` is what Chrome says, other browsers word it differently. (in the small page, every address with `://` ends like this. we got the same message in the real Chrome with a domain that does not exist.)',
      },
      Picture: NoAnswer,
    },
  ],
}

const json: Part = {
  title: { az: 'JSON: mətn yola çıxır, obyekt işləyir', en: 'JSON: text travels, objects work' },
  paragraphs: [
    {
      az: 'məlumat serverdən mətn kimi gəlir. JSON bu mətnin formasıdır, JavaScript obyektinə çox oxşayır, amma mətndir: `text.tea` işləməz. `await response.json()` body-ni oxuyub ondan obyekt və ya array düzəldir. əlində hazır mətn varsa, `JSON.parse(text)` eyni işi görür. JSON-dakı `2` ədəd olur, `"2"` isə mətn.',
      en: 'data comes from the server as text. JSON is the form of that text. it looks a lot like a JavaScript object, but it is text: `text.tea` would not work. `await response.json()` reads the body and makes an object or an array out of it. if you already have the text, `JSON.parse(text)` does the same job. a `2` in JSON becomes a number, and a `"2"` becomes text.',
    },
    {
      az: 'JSON daha sərtdir: adlar və mətnlər yalnız qoşa dırnaqda olur, axırıncı elementdən sonra vergül qoyulmur, comment yazılmır.',
      en: 'JSON is stricter: names and texts stand in double quotes only, there is no comma after the last item, and there are no comments.',
    },
    {
      az: 'geri yolda `JSON.stringify(order)` obyektdən mətn düzəldir. göndərmək üçün `fetch`-ə ikinci arqument verilir: `method`, `headers`, `body`.',
      en: 'on the way back, `JSON.stringify(order)` makes text out of an object. to send it, you give `fetch` a second argument with `method`, `headers` and `body`.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma menyunu oxuyur:', en: 'dolma reads the menu:' },
  choices: [
    {
      label: { az: 'bir obyekt', en: 'one object' },
      mood: 'happy',
      says: { az: 'iki!', en: 'two!' },
      example: news('// menu.json: {"tea": 2, "cake": 5}\nasync function load() {\n  const response = await fetch("menu.json");\n  const menu = await response.json();\n  console.log(menu);\n  news.textContent = `tea: ${menu.tea} manat`;\n}\n\nload();'),
      meaning: {
        az: 'JSON-dakı `"tea"` adı obyektin `tea` property-si oldu, `2` isə mətn yox, ədəddir. C#-dakı kimi class yazmaq lazım gəlmədi. amma adı səhv yazsan, `undefined` alacaqsan.',
        en: 'the name `"tea"` in the JSON became the property `tea` of the object, and the `2` is a number and not text. we didn’t need to write a class, as we would in C#. but if you misspell the name, you get `undefined`.',
      },
      Picture: TextToObject,
    },
    {
      label: { az: 'siyahı', en: 'a list' },
      mood: 'loving',
      says: { az: 'hamısı!', en: 'everything!' },
      example: page(
        'async function load() {\n  const response = await fetch("list.json");\n  const menu = await response.json();\n  for (const food of menu) {\n    const item = document.createElement("li");\n    item.textContent =\n      `${food.name}: ${food.price} manat`;\n    list.append(item);\n  }\n}\n\nload();',
        '<ul></ul>\n', '// list.json: [{"name": "tea", "price": 2}, {"name": "cake", "price": 5}]\nconst list = document.querySelector("ul");\n\n',
      ),
      meaning: {
        az: 'ən çox yazacağın kod budur: array gəlir, hər element üçün bir `<li>` yaranır. mətn serverdən gəldiyi üçün `innerHTML` yox, `textContent` yazdıq. (`list.json`-un içi “bütün fayl”-dadır.)',
        en: 'this is the code you will write most: an array arrives, and every item gets an `<li>`. the text comes from a server, so we wrote `textContent` and not `innerHTML`. (what is in `list.json` is in “the whole file”.)',
      },
      Picture: ArrayToItems,
    },
    {
      label: { az: 'pozulmuş JSON', en: 'broken JSON' },
      mood: 'furious',
      says: { az: 'dırnaq!', en: 'quotes!' },
      example: js('const text = "{\'tea\': 2}";\nconsole.log(JSON.parse(text));', "SyntaxError: Expected property name or '}' in JSON at position 1 (line 1 column 2)"),
      meaning: {
        az: 'tək dırnaq JavaScript-də olar, JSON-da olmaz. bu mesaj Node.js-indir. JSON əvəzinə HTML gələndə də belə `SyntaxError` alırsan: çox vaxt 404 səhifəsi gəlib, `ok` isə yoxlanmayıb.',
        en: 'single quotes are fine in JavaScript, but not in JSON. this message is from Node.js. you get a `SyntaxError` like this too when HTML comes in place of JSON: often it is a 404 page, and nobody checked `ok`.',
      },
      Picture: WrongQuotes,
    },
    {
      label: { az: 'göndərmək: `POST`', en: 'sending: `POST`' },
      mood: 'sleepy',
      says: { az: 'göndər.', en: 'send.' },
      example: {
        language: 'javascript',
        code: 'const order = { drink: "tea", glasses: 2 };\n\nawait fetch("/orders", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify(order),\n});',
      },
      meaning: {
        az: 'bunu Chrome-da işə saldıq, öz serverimizə `POST /orders` sorğusu, `Content-Type: application/json` header-i və bu body çatdı: `{"drink":"tea","glasses":2}`. header-i yazmasan, server gələnin JSON olduğunu bilməz: brauzer onu adi mətn kimi göndərir.',
        en: 'we ran this in Chrome, and our own server got a `POST /orders`, the header `Content-Type: application/json`, and this body: `{"drink":"tea","glasses":2}`. without the header, the server can’t tell that it is JSON: the browser sends it as plain text.',
      },
      Picture: ObjectToText,
    },
  ],
}

const menuBody = '<button>show the menu</button>\n<p>the menu is closed</p>\n'
const findMenu = 'const button = document.querySelector("button");\nconst box = document.querySelector("p");\n\n'
const listen = '\n\nbutton.addEventListener("click", showMenu);'
const showMenu = (address: string) => page(
  `async function showMenu() {\n  box.textContent = "loading...";\n  try {\n    const response = await fetch("${address}");\n    if (!response.ok) {\n      throw new Error(\`status \${response.status}\`);\n    }\n    const menu = await response.json();\n    box.textContent = \`tea: \${menu.tea} manat\`;\n  } catch (error) {\n    box.textContent = "no menu today, try later";\n    console.log(error.message);\n  }\n}`,
  menuBody, findMenu, listen,
)

const states: Part = {
  title: { az: 'səhifənin üç halı: yüklənir, hazırdır, alınmadı', en: 'three states of a page: loading, done, failed' },
  paragraphs: [
    {
      az: 'internet bəzən yavaşdır, bəzən heç yoxdur. ona görə məlumat gətirən hər yerin üç halı var və üçünü də sən yazırsan: “yüklənir”, nəticə, “alınmadı”. birini unutsan, istifadəçi boş səhifəyə baxıb nə baş verdiyini bilməyəcək.',
      en: 'the internet is sometimes slow, and sometimes not there at all. so every place that fetches data has three states, and you write all three: “loading”, the result, “it failed”. if you forget one, the user looks at an empty page and doesn’t know what is going on.',
    },
    {
      az: '`try`, `catch` və `finally` C#-dakı kimidir. xətanı `throw new Error("...")` ilə özün də ata bilərsən, mətni `error.message`-dədir. `ok` olmayan cavabda belə etsək, 404 də, internetin kəsilməsi də eyni `catch`-ə düşür.',
      en: '`try`, `catch` and `finally` work like in C#. you can throw an error yourself with `throw new Error("...")`, and its text is in `error.message`. if we do that for an answer that is not `ok`, then a 404 and a lost connection both land in the same `catch`.',
    },
    {
      az: 'istifadəçiyə sadə cümlə göstər, texniki mesajı isə konsola yaz: `status 404` ona heç nə demir.',
      en: 'show the user a plain sentence and write the technical message to the console: `status 404` tells them nothing.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'eyni funksiya, başqa ünvanlar. xəzri kabelin yanında dolanır:', en: 'the same function, other addresses. and xəzri is hanging around the cable:' },
  choices: [
    {
      label: { az: 'hər şey yaxşıdır', en: 'all is well' },
      mood: 'calm',
      says: { az: 'bu dəfə heç nəyə toxunmadım. düz sözümdür.', en: 'i didn’t touch anything this time. honest.' },
      example: showMenu('menu.json'),
      meaning: {
        az: 'düyməni bas: əvvəl `loading...`, sonra qiymət. balaca səhifədə gözləmə yarım saniyədən azdır, zəif internetdə isə saniyələr çəkə bilər.',
        en: 'click the button: first `loading...`, then the price. in the small page the wait is less than half a second, but with a weak connection it can be many seconds.',
      },
      Picture: ThenTheMenu,
    },
    {
      label: same('404'),
      mood: 'happy',
      says: { az: 'bir hərf əlavə etdim. kim görəcək ki?', en: 'i added one letter. who’s going to notice?' },
      example: showMenu('menuu.json'),
      meaning: {
        az: '`fetch` özü xəta atmadı, onu biz `throw` ilə atdıq. ona görə kod `catch`-ə keçdi və `json()` heç işləmədi.',
        en: '`fetch` itself did not throw, we did, with `throw`. so the code went to the `catch`, and `json()` never ran.',
      },
      Picture: ThenSorry,
    },
    {
      label: { az: 'server yoxdur', en: 'no server' },
      mood: 'smug',
      says: { az: 'kabel? hansı kabel? küləkli gün idi...', en: 'cable? what cable? it was a windy day...' },
      example: showMenu('https://tea.example/menu'),
      meaning: {
        az: 'bu dəfə xətanı `fetch` özü atdı, amma eyni `catch` tutdu və istifadəçi eyni cümləni gördü. fərqi yalnız konsolda görürük.',
        en: 'this time `fetch` itself threw the error, but the same `catch` got it, and the user saw the same sentence. only the console shows the difference.',
      },
      Picture: ThenSorry,
    },
    {
      label: { az: 'iki dəfə basmasınlar', en: 'no double clicks' },
      mood: 'shocked',
      says: { az: 'on dəfə basdım, düymə yatıb!', en: 'i clicked ten times, the button is asleep!' },
      example: page(
        'async function showMenu() {\n  button.disabled = true;\n  box.textContent = "loading...";\n  try {\n    const response = await fetch("menu.json");\n    const menu = await response.json();\n    box.textContent = `tea: ${menu.tea} manat`;\n  } catch (error) {\n    box.textContent = "no menu today, try later";\n  } finally {\n    button.disabled = false;\n  }\n}',
        menuBody, findMenu, listen,
      ),
      meaning: {
        az: 'cavab gələnə qədər düymə söndürülüb, ona görə səbirsiz istifadəçi on sorğu göndərə bilmir. `finally` həm uğurda, həm xətada işləyir: onsuz düymə xətadan sonra həmişəlik söndürülü qala bilərdi. (qısa olsun deyə `ok` yoxlamasını burada yazmadıq.)',
        en: 'the button is off until the answer comes, so an impatient user can’t send ten requests. `finally` runs after a success and after an error: without it, the button could stay off for ever after an error. (to keep it short, we left out the check for `ok` here.)',
      },
      Picture: ButtonSleeps,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'got-a-404', idea: 'ok',
    question: { az: 'server bu sorğuya 404 cavabı verir. konsolda nə yazılacaq?', en: 'the server answers this request with a 404. what will the console say?' },
    example: piece('try {\n  const response = await fetch("cats.txt");\n  console.log("got it");\n} catch (error) {\n  console.log("no cats");\n}'),
    options: [
      { az: 'yalnız `got it`', en: 'only `got it`' },
      { az: 'yalnız `no cats`', en: 'only `no cats`' },
      { az: 'əvvəl `got it`, sonra `no cats`', en: 'first `got it`, then `no cats`' },
      { az: 'heç biri, kod səssizcə dayanır', en: 'neither, the code quietly stops' },
    ],
    explanation: {
      az: '404 də cavabdır, ona görə `fetch` xəta atmır və `catch` işə düşmür. bunu `response.ok` ilə özün yoxlamalısan.',
      en: 'a 404 is an answer, so `fetch` does not throw and the `catch` never runs. you have to check `response.ok` yourself.',
    },
  },
  {
    kind: 'output', id: 'parsed-cat', idea: 'json',
    example: js('const text = \'{"name": "mimi", "age": 3}\';\nconst cat = JSON.parse(text);\nconsole.log(typeof text);\nconsole.log(cat.age + 1);', 'string\n4'),
    explanation: {
      az: 'JSON mətndir: `string`. `JSON.parse`-dan sonra `cat` obyektdir, `age` isə ədəd, ona görə `+` toplayır.',
      en: 'JSON is text: a `string`. after `JSON.parse`, `cat` is an object and `age` a number, so the `+` adds.',
    },
  },
  {
    kind: 'choice', id: 'send-a-cat', idea: 'json',
    question: { az: '`cat` obyektini serverə JSON kimi göndəririk. `body`-yə nə yazılmalıdır?', en: 'we send the object `cat` to a server as JSON. what goes into `body`?' },
    example: piece('const cat = { name: "mimi" };'),
    options: [same('`JSON.stringify(cat)`'), same('`JSON.parse(cat)`'), same('`cat.textContent`'), same('`response.json(cat)`')],
    explanation: {
      az: 'yola mətn çıxır: `stringify` obyektdən mətn düzəldir, `parse` isə əksinə, mətndən obyekt.',
      en: 'what travels is text: `stringify` makes text from an object, and `parse` does the opposite.',
    },
  },
  {
    kind: 'choice', id: 'object-promise', idea: 'promise',
    question: { az: 'səhifədə pişiyin adı yox, `[object Promise]` görünür. nə olub?', en: 'the page does not show the name of the cat, it says `[object Promise]`. what happened?' },
    options: [
      { az: 'bir yerdə `await` unudulub', en: 'an `await` was forgotten somewhere' },
      { az: 'server 404 cavabı verib', en: 'the server answered with a 404' },
      { az: 'JSON-da tək dırnaq var', en: 'there are single quotes in the JSON' },
      { az: 'internet bağlantısı kəsilib', en: 'the internet connection is lost' },
    ],
    explanation: {
      az: 'dəyişəndə cavab yox, onun qəbzi, yəni promise var. mətnə çevriləndə belə görünür.',
      en: 'the variable holds the ticket, the promise, and not the answer. this is how it looks when it is turned into text.',
    },
  },
  {
    kind: 'choice', id: 'when-it-throws', idea: 'ok',
    question: { az: 'hansı halda `await fetch("/cats")` özü xəta atır?', en: 'in which case does `await fetch("/cats")` itself throw an error?' },
    options: [
      { az: 'internet kəsilib, cavab gəlmir', en: 'the internet is down, no answer comes' },
      { az: 'server 500 cavabı qaytarır', en: 'the server returns a 500' },
      { az: 'server 404 cavabı qaytarır', en: 'the server returns a 404' },
      { az: 'cavab gəlir, amma JSON pozuqdur', en: 'an answer comes, but its JSON is broken' },
    ],
    explanation: {
      az: 'status nə olursa olsun, cavab gəlibsə, `fetch` öz işini görüb. pozuq JSON-un xətasını isə `fetch` yox, `json()` atır.',
      en: 'whatever the status is, if an answer came, `fetch` has done its job. and for broken JSON it is `json()` that throws, not `fetch`.',
    },
  },
  {
    kind: 'choice', id: 'cat-comment', idea: 'ajax',
    question: { az: 'istifadəçi pişik haqqında uzun şərh yazır. bu vaxt yeni şərhləri `fetch` ilə gətirib siyahıya əlavə edirik. yazdığı mətnə nə olur?', en: 'a user is writing a long comment about a cat. meanwhile we get new comments with `fetch` and add them to the list. what happens to the text they are typing?' },
    options: [
      { az: 'heç nə, yalnız siyahı dəyişir', en: 'nothing, only the list changes' },
      { az: 'silinir, çünki səhifə yenidən yüklənir', en: 'it is lost, because the page loads again' },
      { az: 'yeni şərh kimi serverə göndərilir', en: 'it is sent to the server as a new comment' },
      { az: 'cavab gələnə qədər xana donur', en: 'the field freezes until the answer comes' },
    ],
    explanation: {
      az: 'AJAX-ın mənası budur: səhifə yerində qalır, JavaScript yalnız lazım olan elementi dəyişir. gözləyəndə də səhifə donmur.',
      en: 'this is the point of AJAX: the page stays, and JavaScript changes only the element it needs to. and the page does not freeze during the wait.',
    },
  },
  {
    kind: 'choice', id: 'cat-order', idea: 'promise',
    question: { az: 'konsolda sətirlər hansı sıra ilə çıxacaq?', en: 'in which order will the lines appear in the console?' },
    example: piece('async function feed() {\n  console.log("mimi");\n  await fetch("food.txt");\n  console.log("pasha");\n}\n\nfeed();\nconsole.log("topal");'),
    options: [same('mimi, topal, pasha'), same('mimi, pasha, topal'), same('topal, mimi, pasha'), same('pasha, mimi, topal')],
    explanation: {
      az: '`feed()` dərhal işləyir və `mimi` yazır. `await`-də dayanıb yol verir: `topal`. cavab gələndə davam edir: `pasha`.',
      en: '`feed()` starts at once and prints `mimi`. at the `await` it pauses and makes way: `topal`. when the answer comes, it goes on: `pasha`.',
    },
  },
  {
    kind: 'choice', id: 'loading-forever', idea: 'states',
    question: { az: 'internet kəsiləndə səhifədə həmişəlik `loading...` qalır. ən uyğun həll hansıdır?', en: 'when the internet is down, the page says `loading...` for ever. what is the best fix?' },
    example: piece('async function showCats() {\n  box.textContent = "loading...";\n  const response = await fetch("cats.txt");\n  box.textContent = await response.text();\n}'),
    options: [
      { az: '`try` və `catch` yazıb `catch`-də mətni dəyişmək', en: 'add `try` and `catch`, and change the text in the `catch`' },
      { az: '`fetch`-dən sonra `response.ok`-u yoxlamaq', en: 'check `response.ok` after the `fetch`' },
      { az: '`fetch`-in qabağındakı `await` sözünü silmək', en: 'remove the word `await` in front of the `fetch`' },
      { az: '`loading...` yazan birinci sətri silmək', en: 'remove the first line that writes `loading...`' },
    ],
    explanation: {
      az: 'cavab gəlməyəndə `await fetch` xəta atır və aşağıdakı sətirlər, `ok` yoxlaması da, işləmir. xətanı `catch` tutur və istifadəçiyə xəbər verir.',
      en: 'when no answer comes, `await fetch` throws, and the lines below it don’t run, a check for `ok` included. a `catch` gets the error and can tell the user.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-ajax', idea: 'ajax',
    question: { az: 'AJAX nədir?', en: 'what is AJAX?' },
    options: [
      { az: 'səhifəni yeniləmədən serverdən məlumat almaq üsulu', en: 'a way to get data from a server without a page reload' },
      { az: 'səhifələri serverdə hazırlayan proqramlaşdırma dili', en: 'a programming language that makes pages on the server' },
      { az: 'JSON-u XML-ə çevirən hazır brauzer funksiyası', en: 'a function of the browser that turns JSON into XML' },
    ],
    explanation: { az: 'bu gün onu `fetch` ilə yazırıq, köhnə adı isə qalıb.', en: 'today we write it with `fetch`, but the old name has stayed.' },
  },
  {
    kind: 'choice', id: 'k-ok', idea: 'ok',
    question: { az: '`response.ok` nə vaxt `true` olur?', en: 'when does `response.ok` have the value `true`?' },
    options: [
      { az: 'status 200 ilə 299 arasında olanda', en: 'when the status is from 200 to 299' },
      { az: 'serverdən istənilən cavab gələndə', en: 'when any answer comes from the server' },
      { az: 'body-də düzgün JSON olanda', en: 'when the body has correct JSON in it' },
    ],
    explanation: { az: '404 və 500 də cavabdır, amma onlarda `ok`-un dəyəri `false`-dur.', en: 'a 404 and a 500 are answers too, but for them `ok` is `false`.' },
  },
  {
    kind: 'choice', id: 'k-two-awaits', idea: 'promise',
    question: { az: 'niyə həm `fetch`, həm də `json()` üçün `await` yazırıq?', en: 'why do we write `await` for both `fetch` and `json()`?' },
    options: [
      { az: 'ikisi də dəyər yox, promise qaytarır', en: 'both return a promise and not a value' },
      { az: 'birinci `await` bəzən işləmir', en: 'the first `await` sometimes does not work' },
      { az: '`json()` sorğunu ikinci dəfə göndərir', en: '`json()` sends the request a second time' },
    ],
    explanation: { az: 'əvvəl status və header-lər gəlir, body isə ondan sonra oxunur.', en: 'the status and the headers come first, and the body is read after that.' },
  },
  {
    kind: 'choice', id: 'k-json-object', idea: 'json',
    question: { az: 'JSON ilə JavaScript obyekti arasında fərq nədir?', en: 'what is the difference between JSON and a JavaScript object?' },
    options: [
      { az: 'JSON mətndir, obyekt isə yaddaşdakı dəyər', en: 'JSON is text, an object is a value in memory' },
      { az: 'JSON yalnız ədədləri, obyekt hər şeyi saxlayır', en: 'JSON holds only numbers, an object anything' },
      { az: 'JSON brauzerdə, obyekt yalnız serverdə olur', en: 'JSON lives in the browser, objects on the server' },
    ],
    explanation: { az: '`JSON.parse` mətndən obyekt, `JSON.stringify` obyektdən mətn düzəldir.', en: '`JSON.parse` makes an object from text, `JSON.stringify` makes text from an object.' },
  },
]

const twoReads = (firstRead: string, secondRead: string) => news(`async function load() {\n  const response = await fetch("menu.json");\n${firstRead}\n${secondRead}\n  news.textContent = \`tea: \${menu.tea} manat\`;\n}\n\nload();`)

export const lesson: Lesson = {
  mainIdea: {
    az: '`fetch` səhifəni yeniləmədən serverdən məlumat gətirir. cavabı gözləyir, yoxlayır və səhifədə göstərirsən.',
    en: '`fetch` gets data from a server without a page reload. you wait for the answer, check it and show it on the page.',
  },
  opening,
  parts: [ajax, promises, answers, json, states],
  mistakes: [
    {
      title: { az: '`json()`-dan əvvəl `await`-i unutmaq', en: 'forgetting the `await` in front of `json()`' },
      wrong: news('async function load() {\n  const response = await fetch("menu.json");\n  const menu = response.json();\n  news.textContent = `tea: ${menu.tea} manat`;\n}\n\nload();'),
      right: news('async function load() {\n  const response = await fetch("menu.json");\n  const menu = await response.json();\n  news.textContent = `tea: ${menu.tea} manat`;\n}\n\nload();'),
      why: {
        az: '`menu` promise-in özüdür, onun `tea` property-si yoxdur, ona görə `undefined`. xəta mesajı çıxmır. hər sorğuda iki `await` var: biri cavab, biri body üçün.',
        en: '`menu` is the promise itself. it has no property `tea`, so we get `undefined`, without any error message. every request has two `await`s: one for the answer and one for the body.',
      },
    },
    {
      title: { az: 'body-ni iki dəfə oxumaq', en: 'reading the body twice' },
      wrong: twoReads('  console.log(await response.text());', '  const menu = await response.json();'),
      right: twoReads('  const menu = await response.json();', '  console.log(menu);'),
      why: {
        az: 'body axındır, su kimi: bir dəfə axıb gedir, ikinci dəfə oxumağa heç nə qalmır. gələn cavabı konsolda görmək istəyirsənsə, bir dəfə oxu, dəyişəndə saxla və onu çap et. (mesaj Chrome-undur.)',
        en: 'the body is a stream, like water: it flows by once, and nothing is left to read the second time. if you want to see the answer in the console, read it once, keep it in a variable and print that. (the message is from Chrome.)',
      },
    },
    {
      title: { az: 'səhifəni fayl kimi açmaq', en: 'opening the page as a file' },
      wrong: { language: 'text', code: 'file:///Users/lale/tea/index.html' },
      right: { language: 'text', code: 'http://localhost:3000/index.html' },
      why: {
        az: 'faylı iki dəfə klikləyib açsan, ünvan `file://` ilə başlayır və `fetch("menu.json")` işləmir: Chrome onu CORS xətası ilə dayandırır. səhifəni balaca lokal serverdən aç. VS Code-da bunun üçün, məsələn, Live Preview extension-ı var, ünvanı özü verir.',
        en: 'if you double-click the file, its address starts with `file://`, and `fetch("menu.json")` does not work: Chrome stops it with a CORS error. open the page from a small local server. in VS Code there is the extension Live Preview for this, for example, and it gives you the address.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'AJAX: səhifə yerində qalır, yalnız bir parça yenilənir', en: 'AJAX: the page stays, and only one piece is renewed' },
      { az: '`fetch` promise qaytarır, promise C#-dakı `Task` kimidir', en: '`fetch` returns a promise, which is like a `Task` in C#' },
      { az: 'iki `await`: biri `fetch`, biri `json()` üçün', en: 'two `await`s: one for `fetch`, one for `json()`' },
      { az: '404 və 500 xəta atmır: `response.ok`-u özün yoxla', en: 'a 404 or a 500 does not throw: check `response.ok` yourself' },
      { az: 'cavab heç gəlməsə, `fetch` xəta atır: `try` və `catch`', en: 'if no answer comes at all, `fetch` throws: `try` and `catch`' },
      { az: '`JSON.parse`: mətndən obyekt. `JSON.stringify`: obyektdən mətn', en: '`JSON.parse`: text to object. `JSON.stringify`: object to text' },
      { az: 'üç halı göstər: yüklənir, nəticə, alınmadı', en: 'show three states: loading, the result, it failed' },
    ],
    example: piece('const response = await fetch("menu.json");\nif (!response.ok) {\n  throw new Error(`status ${response.status}`);\n}\nconst menu = await response.json();'),
  },
  game: {
    kind: 'order',
    task: {
      az: 'funksiyanı yığ: istifadəçi əvvəl `loading...` görsün, cavab isə oxunmazdan əvvəl yoxlansın.',
      en: 'put the function together: the user should see `loading...` first, and the answer is checked before it is read.',
    },
    lines: [
      'async function showMenu() {',
      '  box.textContent = "loading...";',
      '  const answer = await fetch("menu.json");',
      '  if (!answer.ok) { throw new Error("oops"); }',
      '  const menu = await answer.json();',
      '  box.textContent = menu.tea;',
      '}',
    ],
    explanation: {
      az: 'göstər, istə, yoxla, oxu, göstər. `loading...` sətri `fetch`-dən sonra olsaydı, istifadəçi onu yalnız gözləmə bitəndə görərdi.',
      en: 'show, ask, check, read, show. if `loading...` came after the `fetch`, the user would only see it when the wait is over.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'MDN: Ajax', url: 'https://developer.mozilla.org/en-US/docs/Glossary/AJAX' },
    { title: 'MDN: using the Fetch API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch' },
    { title: 'MDN: fetch()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch' },
    { title: 'MDN: response.ok', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Response/ok' },
    { title: 'MDN: using promises', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises' },
    { title: 'MDN: JSON.parse()', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse' },
    { title: 'MDN: a local server for testing', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/set_up_a_local_testing_server' },
  ],
}
