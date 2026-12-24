import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import { echoServer, terminal } from '../teaServer'
import {
  AddressProps, BigHeading, ColoredTree, HiddenBranch, HomeLoop, LongNumbers, LostStyle, NobodyThere, OneFile, OnlyPath, PageRoad,
  PingRoad, PlainTree, ThreeFiles, TwoNumbers, WithFragment, WithQuery,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// These answers come from the internet and change, so they are not run again.
const online = (code: string, prints: string): Example => ({ language: 'bash', code, prints })
const url = (code: string): Example => ({ language: 'text', code })
const page = (code: string): Example => ({ language: 'html', code, showsPage: true })

const opening: Scene = {
  cast: { left: 'kamran', behind: 'nergiz', right: 'lale' },
  Props: AddressProps,
  shots: [
    {
      seconds: 2.2, speaker: 'kamran', moods: { kamran: 'crying', nergiz: 'calm', lale: 'shocked' },
      text: { az: 'bu çayxananı üç saatdır axtarıram!', en: 'i’ve been looking for this place for hours!' },
    },
    {
      seconds: 1.8, speaker: 'lale', moods: { lale: 'smug', kamran: 'crying' },
      text: { az: 'adını bilirsən axı: 404.', en: 'but you know its name: 404.' },
    },
    {
      seconds: 2.2, speaker: 'kamran', moods: { kamran: 'furious', lale: 'calm' },
      text: { az: 'adı bilirəm. ünvanı bilmirəm!', en: 'i know the name. i don’t know the address!' },
    },
    {
      seconds: 2.2, speaker: 'nergiz', moods: { nergiz: 'calm', kamran: 'shocked' },
      text: { az: 'ünvan kitabçasına bax: 404, ev 7.', en: 'look in the address book: 404, house 7.' },
    },
    {
      seconds: 2.2, speaker: 'lale', moods: { lale: 'happy', kamran: 'loving', nergiz: 'smug' },
      text: { az: 'brauzer də hər sayt üçün belə edir.', en: 'a browser does that for every website.' },
    },
  ],
}

const roadAndCargo: Part = {
  title: { az: 'internet yoldur, web o yolla gedir', en: 'the internet is the road, the web travels on it' },
  paragraphs: [
    {
      az: 'internet dünyadakı kompüter şəbəkələrini birləşdirən böyük şəbəkədir. işi məlumatı bir kompüterdən o birinə çatdırmaqdır: kabellə, Wi-Fi ilə, mobil şəbəkə ilə.',
      en: 'the internet is the big network that connects the computer networks of the world. its job is to carry data from one computer to another: by cable, Wi-Fi or mobile network.',
    },
    {
      az: 'web internetin üstündə işləyən xidmətlərdən biridir: link-lərlə bir-birinə bağlanan səhifələr. e-poçt da internetlə gedir, amma o, başqa xidmətdir.',
      en: 'the web is one of the services that run on top of the internet: pages that are connected by links. email travels over the internet too, but it is another service.',
    },
    {
      az: 'səhifəni istəyib göstərən proqram brauzerdir (Chrome, Safari, Firefox). səhifəni verən proqrama web server deyilir. `localhost` isə “elə bu kompüter” deməkdir: server sənin öz kompüterində də işləyə bilər.',
      en: 'the program that asks for a page and shows it is the browser (Chrome, Safari, Firefox). the program that hands the page out is called a web server. and `localhost` means “this very computer”: a server can run on your own computer too.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri yola çıxır. nə aparsın?', en: 'xəzri hits the road. what should the wind carry?' },
  choices: [
    {
      label: { az: 'yalnız “oradasan?”', en: 'only “are you there?”' },
      mood: 'happy',
      says: { az: 'getdim, qapını döydüm, qayıtdım!', en: 'i went, i knocked, i came back!' },
      example: online('ping -c 1 example.com', 'PING example.com (172.66.147.243): 56 data bytes\n64 bytes from 172.66.147.243: icmp_seq=0 ttl=59 time=18.425 ms'),
      meaning: {
        az: '`ping` uzaqdakı kompüterdən “oradasan?” soruşur, `-c 1` “bir dəfə” deməkdir (Windows-da `-n 1`). cavab gəldi, deməli yol işləyir. amma səhifə istəmədik: bu, web-siz internetdir. axırdakı sətirləri çıxarmışıq, rəqəmlər səndə başqa olacaq.',
        en: '`ping` asks a computer far away “are you there?”, and `-c 1` means “once” (on Windows `-n 1`). an answer came, so the road works. but we asked for no page: this is the internet without the web. we left out the last lines, and your numbers will be different.',
      },
      Picture: PingRoad,
    },
    {
      label: { az: 'səhifə', en: 'a page' },
      mood: 'smug',
      says: { az: 'bu dəfə əliboş qayıtmadım!', en: 'this time i didn’t come back empty-handed!' },
      example: online('curl http://example.com/', '<!doctype html><html lang=en>\n...\n<title>Example Domain</title>\n...\n<p>This domain is for use in documentation examples without needing permission.\n...'),
      meaning: {
        az: '`curl` səhifəni brauzer kimi istəyir, amma çəkmir, gələn mətni olduğu kimi yazır. bax, web səhifəsi yolda belədir: adi mətn. `...` olan yerləri biz qısaltmışıq.',
        en: '`curl` asks for a page like a browser does, but it does not draw it, it just writes down the text that came. so this is what a web page looks like on the road: plain text. where you see `...`, we left something out.',
      },
      Picture: PageRoad,
    },
    {
      label: { az: 'evdən evə', en: 'from home to home' },
      mood: 'sleepy',
      says: { az: 'heç yerə getmədim ki. rahatdır!', en: 'i didn’t go anywhere. how comfy!' },
      example: terminal(echoServer, 'curl http://localhost:4041/', '<h1>tea house 404</h1>'),
      meaning: {
        az: 'bizim balaca server elə həmin kompüterdə işləyir. sorğu ondan kənara çıxmır, internet lazım deyil. bu isə internetsiz web-dir: proqramçı öz saytını əvvəlcə belə yoxlayır. (4041 port nömrəsidir, növbəti hissədədir.)',
        en: 'our little server runs on the same computer. the request never leaves it, so no internet is needed. and this is the web without the internet: it is how programmers try out a site first. (4041 is a port number, see the next part.)',
      },
      Picture: HomeLoop,
    },
  ],
}

const address: Part = {
  title: { az: 'URL: ünvanın hissələri', en: 'URL: the pieces of an address' },
  paragraphs: [
    {
      az: 'web-dəki hər səhifənin URL adlı ünvanı var. `https://example.com/menu/tea?sugar=2#price` ünvanını soldan oxuyaq: `https` scheme-dir: necə danışacağımızı deyir (axırdakı `s` səhifənin və göndərdiklərinin yolda şifrələndiyini bildirir), `example.com` domain-dir: hansı sayt.',
      en: 'every page on the web has an address, called a URL. let us read `https://example.com/menu/tea?sugar=2#price` from the left: `https` is the scheme: it says how we talk (the `s` at the end means that the page and what you send are encrypted on the way), and `example.com` is the domain: which site.',
    },
    {
      az: '`/menu/tea` path-dır: saytda nəyi istəyirik. `?sugar=2` query-dir: əlavə məlumat, adı və dəyəri. `#price` fragment-dir: hazır səhifənin hansı yerinə keçmək lazımdır. onu brauzer özü üçün saxlayır, serverə göndərmir.',
      en: '`/menu/tea` is the path: what we want from this site. `?sugar=2` is the query: extra details, a name and a value. `#price` is the fragment: which spot of the finished page to jump to. the browser keeps it for itself and does not send it to the server.',
    },
    {
      az: 'domain-dən sonra port da ola bilər: `localhost:4041`. port o kompüterdə hansı proqramla danışdığımızı deyən nömrədir. yazmasan, `http` üçün 80, `https` üçün 443 götürülür, ona görə portu adətən görmürsən.',
      en: 'after the domain there can be a port: `localhost:4041`. a port is a number that says which program on that computer we are talking to. 80 is the default for `http` and 443 for `https`, so you usually don’t see them.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'server ona nə çatdığını geri yazır. kamran ünvana nə əlavə etsin?', en: 'our server writes back what reached it. what should kamran add to the address?' },
  choices: [
    {
      label: same('path'),
      mood: 'calm',
      says: { az: 'küçə məlumdur: menyu, sonra çay.', en: 'the street is clear: menu, then tea.' },
      example: terminal(echoServer, 'curl http://localhost:4041/menu/tea', 'path:  /menu/tea'),
      meaning: {
        az: 'domain və port serveri tapmaq üçündür, path isə serverə deyir ki, nə istəyirik. path qovluq yoluna oxşayır, amma serverdə belə bir faylın olması şərt deyil.',
        en: 'the domain and the port are for finding the server, and the path tells it what we want. a path looks like a way through folders, but the server doesn’t need to have such a file.',
      },
      Picture: OnlyPath,
    },
    {
      label: { az: 'path və query', en: 'path and query' },
      mood: 'happy',
      says: { az: 'iki qənd! bunu da qeyd edin.', en: 'two sugars! write that down as well.' },
      example: terminal(echoServer, 'curl "http://localhost:4041/menu/tea?sugar=2"', 'path:  /menu/tea\nquery: ?sugar=2'),
      meaning: {
        az: 'query də serverə çatdı. bir neçə dəyər olsa, aralarına `&` qoyulur: `?sugar=2&lemon=1`. terminalda belə ünvanı dırnağa alırıq, çünki `?` və `&` orada başqa məna daşıyır.',
        en: 'the query reached the server too. several values are separated with `&`: `?sugar=2&lemon=1`. in a terminal we put such an address in quotes, because `?` and `&` mean something else there.',
      },
      Picture: WithQuery,
    },
    {
      label: { az: 'fragment də', en: 'the fragment too' },
      mood: 'shocked',
      says: { az: '`#price` yolda itdi! kim götürdü?', en: '`#price` got lost on the way! who took it?' },
      example: terminal(echoServer, 'curl "http://localhost:4041/menu/tea?sugar=2#price"', 'path:  /menu/tea\nquery: ?sugar=2'),
      meaning: {
        az: 'heç kim. fragment heç göndərilmir. brauzer səhifəni alandan sonra içində adı `price` olan yeri tapıb ora sürüşdürür. ona görə serverə lazım olan şeyi `#`-dan sonra yazma.',
        en: 'nobody did. a fragment is never sent. once the browser has the page, it looks for the spot named `price` and scrolls there. so don’t put anything after `#` that the server needs.',
      },
      Picture: WithFragment,
    },
  ],
}

const names: Part = {
  title: { az: 'DNS: addan nömrəyə', en: 'DNS: from a name to a number' },
  paragraphs: [
    {
      az: 'internetdə kompüterlər bir-birini nömrə ilə tapır, buna IP ünvan deyilir. insana isə ad rahatdır. DNS internetin ünvan kitabçasıdır: domain-i verirsən, IP ünvanı alırsan.',
      en: 'on the internet, computers find each other by a number, called an IP address. people prefer names. DNS is the address book of the internet: you give it a domain and get an IP address.',
    },
    {
      az: 'brauzer server ilə danışmazdan əvvəl bu nömrəni öyrənməlidir. cavab bir müddət yadda saxlanılır ki, hər dəfə soruşmaq lazım olmasın.',
      en: 'before a browser can talk to a server, it has to find out this number. the answer is remembered for a while, so nobody has to ask every time.',
    },
    {
      az: 'sayt başqa kompüterə köçəndə nömrə dəyişir, ad qalır. DNS-də yeni nömrə yazılır, istifadəçilər heç nə etmir. yadda saxlanmış köhnə cavablara görə bu dəyişiklik hamıya eyni anda çatmır.',
      en: 'when a site moves to another computer, the number changes and the name stays. the new number is written into DNS, and the users do nothing. because of the remembered old answers, such a change does not reach everybody at the same moment.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma ünvan kitabçasını vərəqləyir. kimi axtarsın?', en: 'dolma leafs through the address book. who are we looking for?' },
  choices: [
    {
      label: same('`example.com`'),
      mood: 'calm',
      says: { az: 'tapdım.', en: 'found.' },
      example: online('dig +short example.com', '172.66.147.243\n104.20.23.154'),
      meaning: {
        az: '`dig` DNS-ə sual verən əmrdir (macOS və Linux), `+short` yalnız cavabı göstərir. bir ada iki nömrə yazılıb, brauzer onlardan birini götürür. bu nömrələr dəyişə bilər.',
        en: '`dig` is a command that asks DNS (macOS and Linux), and `+short` shows only the answer. this name has two numbers, and a browser takes one of them. the numbers can change.',
      },
      Picture: TwoNumbers,
    },
    {
      label: { az: 'təzə nömrələr: IPv6', en: 'the newer numbers: IPv6' },
      mood: 'sleepy',
      says: { az: 'uzundur.', en: 'long.' },
      example: online('dig +short AAAA example.com', '2606:4700:10::ac42:93f3\n2606:4700:10::6814:179a'),
      meaning: {
        az: 'qısa nömrələr (IPv4) dünyaya çatmır, ona görə daha uzunları, IPv6 yaradılıb. DNS-də onlar `AAAA` adlı ayrı qeydlərdədir. kod yazanda isə biz yenə yalnız adı işlədirik.',
        en: 'there are not enough short numbers (IPv4) for the whole world, so longer ones were made: IPv6. in DNS they are in separate records, called `AAAA`. in our code we still use only the name.',
      },
      Picture: LongNumbers,
    },
    {
      label: { az: 'olmayan ad', en: 'a name that isn’t there' },
      mood: 'shocked',
      says: { az: 'yoxdur.', en: 'nobody.' },
      example: online('curl https://tea-house.example/', 'curl: (6) Could not resolve host: tea-house.example'),
      meaning: {
        az: '“bu adın nömrəsini tapa bilmədim” deməkdir. sorğu heç göndərilmədi, çünki hara göndərmək bəlli deyil. Chrome belə vaxt `DNS_PROBE_FINISHED_NXDOMAIN` yazır. domain-də hərf səhvi varmı, internet işləyirmi, onu yoxla.',
        en: 'this means “i could not find a number for this name”. no request was sent at all, because nobody knows where to. in this case Chrome says `DNS_PROBE_FINISHED_NXDOMAIN`. check the domain for a typo, and check your internet connection.',
      },
      Picture: NobodyThere,
    },
  ],
}

const body = '<h1>404</h1>\n<p>tea</p>\n<p>cake</p>'

const drawing: Part = {
  title: { az: 'brauzer mətndən səhifə çəkir', en: 'the browser turns text into a page' },
  paragraphs: [
    {
      az: 'serverdən HTML mətni gəlir. HTML səhifədə nəyin olduğunu yazır: `<h1>` başlıqdır, `<p>` abzas. brauzer onu oxuyub yaddaşda ağac qurur, bu ağacın adı DOM-dur. ağacları tanıyırsan: parent, child, root.',
      en: 'what comes from the server is text in HTML. HTML says what is on the page: `<h1>` is a heading, `<p>` a paragraph. the browser reads it and builds a tree in memory, called the DOM. you know trees already: parent, child, root.',
    },
    {
      az: 'CSS isə görünüşü deyir: rəng, ölçü, yer. brauzer onu da oxuyub yaddaşda qurur, bunun adı CSSOM-dur. DOM ilə CSSOM birləşib render tree olur, orada yalnız görünəcək şeylər var. sonra layout gəlir: hər şeyin ölçüsü və yeri hesablanır. axırıncı addım paint-dir: piksellər rənglənir.',
      en: 'CSS says how it looks: colour, size, place. the browser reads it and builds it in memory too, called the CSSOM. the DOM and the CSSOM are joined into the render tree, which holds only what will be visible. then comes layout: the size and the place of everything is calculated. the last step is paint: the pixels get their colours.',
    },
    {
      az: '`display: none` yazılan element DOM-da qalır, render tree-yə düşmür. HTML və CSS-in özünü sonrakı dərslərdə öyrənəcəksən, indi yalnız yola bax.',
      en: 'an element with `display: none` stays in the DOM but does not get into the render tree. you will learn HTML and CSS themselves in the next lessons, for now just watch the way.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud rəssamdır. ona nə verək?', en: 'noxud is the painter. what will the painter get?' },
  choices: [
    {
      label: { az: 'yalnız HTML', en: 'only HTML' },
      mood: 'calm',
      says: { az: 'nə çəkəcəyimi bilirəm. rəngi demədilər.', en: 'i know what to paint. nobody said which colour.' },
      example: page(body),
      meaning: {
        az: 'üç element, ağacda üç budaq. onların parent-i `<body>`-ni biz yazmadıq, brauzer özü əlavə etdi. CSS verməmişik, amma başlıq yenə də iridir: brauzerin öz hazır üslubu var.',
        en: 'three elements, three branches of the tree. we did not write their parent `<body>`, the browser added it by itself. we gave no CSS, and still the heading is big: a browser has its own default style.',
      },
      Picture: PlainTree,
    },
    {
      label: { az: 'rəng də', en: 'colours too' },
      mood: 'loving',
      says: { az: 'qırmızı! yaşıl! mən dahiyəm!', en: 'red! green! i’m a genius!' },
      example: page('<style>\n  h1 { color: red; }\n  p { color: green; }\n</style>\n' + body),
      meaning: {
        az: '`<style>`-ın içi CSS-dir. brauzer hər qaydanı ağacdakı uyğun elementlərə tətbiq etdi: `p` qaydası hər iki abzasa düşdü. rəng ölçünü dəyişmir, ona görə hər şey yerində qaldı.',
        en: 'inside `<style>` there is CSS. the browser applied every rule to the elements that fit: the rule for `p` went to both paragraphs. a colour does not change any size, so everything stayed in its place.',
      },
      Picture: ColoredTree,
    },
    {
      label: { az: 'nəhəng başlıq', en: 'a giant heading' },
      mood: 'shocked',
      says: { az: 'başlıq şişdi, çay aşağı qaçdı!', en: 'the heading blew up and the tea ran away!' },
      example: page('<style>\n  h1 { color: red; font-size: 80px; }\n  p { color: green; }\n</style>\n' + body),
      meaning: {
        az: 'yalnız başlığın ölçüsünü dəyişdik, amma altındakı abzaslar da yerini dəyişdi. layout budur: birinin ölçüsü o birilərin yerinə təsir edir.',
        en: 'we changed only the size of the heading, but the paragraphs below it moved as well. that is layout: the size of one thing changes the place of the others.',
      },
      Picture: BigHeading,
    },
    {
      label: { az: 'tortu gizlət', en: 'hide the cake' },
      mood: 'smug',
      says: { az: 'tort? hansı tort? mən heç nə yeməmişəm.', en: 'cake? what cake? i haven’t eaten anything.' },
      example: page('<h1>404</h1>\n<p>tea</p>\n<p style="display: none">cake</p>'),
      meaning: {
        az: 'tort HTML-də və DOM-da var, səhifədə yoxdur və yer də tutmur. (`style="..."` bir elementə birbaşa CSS yazmaq yoludur.)',
        en: 'the cake is in the HTML and in the DOM, but not on the page, and it takes no room there. (`style="..."` is a way to write CSS directly on one element.)',
      },
      Picture: HiddenBranch,
    },
  ],
}

const image = '<img src="tea.svg" alt="a glass of tea">'
// What our server wrote down while a real Chrome opened the page.
const visited = (code: string, prints: string): Example => ({
  language: 'html', code, prints, outputTitle: { az: 'serverin yazdıqları', en: 'what the server wrote down' },
})

const manyRequests: Part = {
  title: { az: 'bir səhifə, bir neçə sorğu', en: 'one page, several requests' },
  paragraphs: [
    {
      az: 'HTML-in içində şəkil və CSS çox vaxt yalnız ünvan kimi yazılır. brauzer HTML-i oxuyur, bu ünvanları tapır və hər fayl üçün ayrıca sorğu göndərir. CSS gələnə qədər brauzer adətən səhifəni çəkmir, şəkilləri isə gözləmir.',
      en: 'in HTML, a picture or the CSS is often written only as an address. the browser reads the HTML, finds these addresses and sends a separate request for every file. it usually does not draw the page until the CSS has come, but it does not wait for the pictures.',
    },
    {
      az: 'bir fayl gəlməsə, qalanı yenə göstərilir. ona görə səhifə “bəzəksiz” açılırsa, CSS faylının ünvanını yoxla.',
      en: 'if one file does not come, the rest is still shown. so when a page opens “undressed”, check the address of the CSS file.',
    },
    {
      az: 'bunu özün də görə bilərsən: brauzerdə developer tools aç (F12, Mac-da `Cmd+Option+I`), Network bölməsinə keç və səhifəni yenilə. hər sətir bir sorğudur.',
      en: 'you can see it yourself: open the developer tools of your browser (F12, on a Mac `Cmd+Option+I`), go to Network and reload the page. every line is one request.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'Chrome səhifəni açır, server hər sorğunu yazır. lalə hansı səhifəni versin?', en: 'Chrome opens the page, and the server writes down every request. which page should lalə hand out?' },
  choices: [
    {
      label: { az: 'yalnız mətn', en: 'only text' },
      mood: 'calm',
      says: { az: 'bir səhifə. bir də ikon istədi, yoxdur.', en: 'one page. and it asked for an icon, we have none.' },
      example: visited('<h1>tea house 404</h1>\n<p>tea 2 manat</p>', 'GET /menu 200\nGET /favicon.ico 404'),
      meaning: {
        az: 'çıxan sətirləri server yazıb. `GET` “ver” deməkdir, 200 “buyur”, 404 “belə şey yoxdur”. `favicon.ico` brauzerin vərəqindəki (tab) balaca şəkildir, brauzer onu özü soruşur. bu, xəta deyil, qorxma.',
        en: 'the server wrote these lines down. `GET` means “give me”, 200 means “here you are”, and 404 means “no such thing”. `favicon.ico` is the little picture on the tab, and the browser asks for it by itself. that is no reason to worry.',
      },
      Picture: OneFile,
    },
    {
      label: { az: 'CSS və şəkil də', en: 'CSS and a picture too' },
      mood: 'happy',
      says: { az: 'üç dəfə qaçdım, amma gözəl alındı!', en: 'i ran three times, but it looks lovely!' },
      example: visited('<link rel="stylesheet" href="style.css">\n<h1>tea house 404</h1>\n' + image, 'GET /menu 200\nGET /style.css 200\nGET /tea.svg 200'),
      meaning: {
        az: 'əvvəl HTML gəldi, qalan iki ünvanı brauzer onun içindən oxudu. ikonu bu dəfə soruşmadı, cavabını yadında saxlamışdı.',
        en: 'the HTML came first, and the browser read the other two addresses inside it. it did not ask for the icon this time, it had remembered the answer.',
      },
      Picture: ThreeFiles,
    },
    {
      label: { az: 'CSS-in adında səhv', en: 'a typo in the CSS file' },
      mood: 'crying',
      says: { az: 'paltarı tapılmadı, elə beləcə çıxdı!', en: 'its clothes were lost, and it went out like that!' },
      example: visited('<link rel="stylesheet" href="styl.css">\n<h1>tea house 404</h1>\n' + image, 'GET /menu 200\nGET /styl.css 404\nGET /tea.svg 200'),
      meaning: {
        az: '`style` əvəzinə `styl` yazılıb. başlıq və şəkil göründü, qırmızı rəng isə yox: `style.css` başlığı qırmızı edirdi. səhifənin özündə xəta yazılmır, onu Network bölməsində görürsən.',
        en: 'it says `styl` where it should say `style`. the heading and the picture appeared, but the red did not: `style.css` made the heading red. there is no error on the page itself, you see it under Network.',
      },
      Picture: LostStyle,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'without-web', idea: 'internet-web',
    question: { az: 'bunlardan hansı internetlə gedir, amma web deyil?', en: 'which of these uses the internet, but is not the web?' },
    options: [
      { az: 'bir server o birinə e-poçt ötürür', en: 'one server passes an email on to another' },
      { az: 'telefonda xəbər saytı açırsan', en: 'you open a news site on your phone' },
      { az: 'link-ə basıb o biri səhifəyə keçirsən', en: 'you click a link to another page' },
      { az: 'brauzerdə hava proqnozuna baxırsan', en: 'you look at the weather in a browser' },
    ],
    explanation: {
      az: 'e-poçt internetin başqa xidmətidir. qalan üçündə brauzer web səhifəsi istəyir, telefonda da, kompüterdə də.',
      en: 'email is another service of the internet. in the other three a browser asks for a web page, on a phone just like on a computer.',
    },
  },
  {
    kind: 'choice', id: 'cats-fragment', idea: 'url',
    question: { az: 'bu ünvanın hansı hissəsi serverə göndərilmir?', en: 'which piece of this address is not sent to the server?' },
    example: url('https://cats.example/list?color=black#mimi'),
    options: [same('`#mimi`'), same('`?color=black`'), same('`/list`'), same('`color`')],
    explanation: {
      az: 'fragment brauzerdə qalır: hazır səhifədə `mimi` adlı yerə keçmək üçündür. path və query serverə gedir.',
      en: 'the fragment stays in the browser: it is for jumping to the spot `mimi` on the finished page. the path and the query go to the server.',
    },
  },
  {
    kind: 'choice', id: 'port-number', idea: 'url',
    question: { az: '`http://localhost:3000/cats` ünvanında 3000 nəyi bildirir?', en: 'what does 3000 say in the address `http://localhost:3000/cats`?' },
    options: [
      { az: 'kompüterdəki hansı proqramla danışdığımızı', en: 'which program on the computer we talk to' },
      { az: 'saytda neçə səhifənin olduğunu', en: 'how many pages the site has' },
      { az: 'kompüterin internetdəki IP ünvanını', en: 'the IP address of the computer on the internet' },
      { az: 'sorğunun neçə millisaniyə gözlədiyini', en: 'how many milliseconds the request waits' },
    ],
    explanation: {
      az: 'bu, port nömrəsidir. kompüteri `localhost` göstərir, port isə onun içindəki proqramı.',
      en: 'it is a port number. `localhost` points to the computer, and the port to a program on it.',
    },
  },
  {
    kind: 'choice', id: 'no-host', idea: 'dns',
    question: { az: 'bu xəta nə deməkdir?', en: 'what does this error mean?' },
    example: { language: 'text', code: 'curl: (6) Could not resolve host: cats.example' },
    options: [
      { az: 'bu adın IP ünvanı tapılmadı', en: 'no IP address was found for this name' },
      { az: 'server var, amma səhifə yoxdur', en: 'the server is there, but the page is not' },
      { az: 'səhifənin HTML-ində səhv var', en: 'there is a mistake in the HTML of the page' },
      { az: 'server cavab verdi: giriş bağlıdır', en: 'the server answered: you may not enter' },
    ],
    explanation: {
      az: 'iş DNS-də dayanıb. serverə heç bir sorğu getməyib, ona görə serverdən cavab da ola bilməz.',
      en: 'it stopped at DNS. no request went to any server, so there can’t be an answer from one either.',
    },
  },
  {
    kind: 'choice', id: 'site-moves', idea: 'dns',
    question: { az: 'sayt başqa kompüterə köçdü, IP ünvanı dəyişdi, domain qaldı. istifadəçilər nə etməlidir?', en: 'a site moves to another computer. its IP address changes, the domain stays. what do the users have to do?' },
    options: [
      { az: 'heç nə, yeni nömrəni DNS deyəcək', en: 'nothing, DNS will tell the new number' },
      { az: 'saytın təzə adını öyrənməlidirlər', en: 'they have to learn the new name of the site' },
      { az: 'brauzeri silib yenidən quraşdırmalıdırlar', en: 'they have to install their browser again' },
      { az: 'ünvanın sonuna təzə portu yazmalıdırlar', en: 'they have to add the new port to the address' },
    ],
    explanation: {
      az: 'adın mənası elə budur: o qalır, arxasındakı nömrə dəyişir. yalnız yadda saxlanmış köhnə cavablar bir müddət mane ola bilər.',
      en: 'that is the point of a name: it stays while the number behind it changes. only remembered old answers can get in the way for a while.',
    },
  },
  {
    kind: 'choice', id: 'hidden-cat', idea: 'rendering',
    question: { az: 'bu HTML üçün hansı cümlə düzdür?', en: 'which sentence is true for this HTML?' },
    example: { language: 'html', code: '<p>mimi</p>\n<p style="display: none">pasha</p>' },
    options: [
      { az: 'DOM-da iki abzas var, səhifədə biri görünür', en: 'the DOM has two paragraphs, the page shows one' },
      { az: 'DOM-da bir abzas var, səhifədə biri görünür', en: 'the DOM has one paragraph, the page shows one' },
      { az: 'DOM-da iki abzas var, səhifədə ikisi də görünür', en: 'the DOM has two paragraphs, the page shows two' },
      { az: 'DOM-da bir abzas var, səhifədə boş yer qalır', en: 'the DOM has one paragraph, the page keeps a gap' },
    ],
    explanation: {
      az: '`display: none` elementi silmir, onu render tree-yə buraxmır. ona görə nə görünür, nə də yer tutur.',
      en: '`display: none` does not delete the element, it keeps it out of the render tree. so it is not visible and takes no room.',
    },
  },
  {
    kind: 'choice', id: 'count-requests', idea: 'requests',
    question: { az: 'brauzer bu səhifəni ilk dəfə açır. ikonu saymasaq, neçə sorğu göndərir?', en: 'a browser opens this page for the first time. how many requests does it send, not counting the icon?' },
    example: { language: 'html', code: '<link rel="stylesheet" href="cats.css">\n<h1>cats</h1>\n<img src="mimi.svg" alt="mimi">\n<img src="pasha.svg" alt="pasha">' },
    options: [same('4'), same('1'), same('3'), same('2')],
    explanation: {
      az: 'biri səhifənin özü, biri CSS, ikisi də şəkillər üçündür. başlığın mətni HTML-in içindədir, ayrıca istənmir.',
      en: 'one for the page itself, one for the CSS and two for the pictures. the text of the heading is inside the HTML and needs no request of its own.',
    },
  },
  {
    kind: 'choice', id: 'css-is-lost', idea: 'requests',
    question: { az: 'HTML gəldi, CSS faylının sorğusuna isə 404 cavabı gəldi. istifadəçi nə görür?', en: 'the HTML arrived, but the request for the CSS file got a 404. what does the user see?' },
    options: [
      { az: 'mətni, amma saytın öz üslubu olmadan', en: 'the text, but without the site’s own style' },
      { az: 'boş ağ səhifəni, çünki bir fayl çatmır', en: 'an empty white page, because a file is missing' },
      { az: 'səhifənin yerinə böyük 404 yazısını', en: 'a big 404 in the place of the page' },
      { az: 'DNS xətasını, çünki ünvan tapılmadı', en: 'a DNS error, because an address was not found' },
    ],
    explanation: {
      az: 'hər fayl ayrıca sorğudur. biri alınmayanda brauzer qalanını göstərir, özünün hazır üslubu ilə.',
      en: 'every file is a request of its own. when one of them fails, the browser shows the rest, in its own default style.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-internet-web', idea: 'internet-web',
    question: { az: 'internet ilə web arasında fərq nədir?', en: 'what is the difference between the internet and the web?' },
    options: [
      { az: 'internet şəbəkədir, web onun üstündə bir xidmətdir', en: 'the internet is the network, the web a service on it' },
      { az: 'internet kabellədir, web isə Wi-Fi ilə işləyir', en: 'the internet uses cables, the web uses Wi-Fi' },
      { az: 'fərq yoxdur, bunlar eyni şeyin iki adıdır', en: 'there is none, they are two names for one thing' },
    ],
    explanation: { az: 'web olmayanda da internet işləyir: məsələn, e-poçt və `ping`.', en: 'the internet works without the web too: think of email or `ping`.' },
  },
  {
    kind: 'choice', id: 'k-dns', idea: 'dns',
    question: { az: 'DNS nə iş görür?', en: 'what does DNS do?' },
    options: [
      { az: 'domain-ə uyğun IP ünvanı tapır', en: 'it finds the IP address for a domain' },
      { az: 'HTML mətnindən səhifəni çəkir', en: 'it draws the page from the HTML text' },
      { az: 'səhifənin fayllarını özündə saxlayır', en: 'it stores the files of the page' },
    ],
    explanation: { az: 'səhifəni brauzer çəkir, faylları web server verir. DNS yalnız ünvan kitabçasıdır.', en: 'the browser draws the page and the web server hands out the files. DNS is only the address book.' },
  },
  {
    kind: 'choice', id: 'k-dom', idea: 'rendering',
    question: { az: 'DOM nədir?', en: 'what is the DOM?' },
    options: [
      { az: 'brauzerin HTML-dən yaddaşda qurduğu ağac', en: 'the tree that the browser builds from HTML' },
      { az: 'serverdəki HTML fayllarının qovluğu', en: 'the folder of HTML files on the server' },
      { az: 'saytın adı, məsələn `example.com`', en: 'the name of a site, like `example.com`' },
    ],
    explanation: { az: 'saytın adı domain-dir, sözlər oxşayır. DOM isə hər açılan səhifə üçün brauzerdə qurulur.', en: 'the name of a site is a domain, the words just look alike. a DOM is built in the browser for every page that it opens.' },
  },
  {
    kind: 'choice', id: 'k-layout-paint', idea: 'rendering',
    question: { az: 'layout ilə paint arasında fərq nədir?', en: 'what is the difference between layout and paint?' },
    options: [
      { az: 'layout ölçü və yeri hesablayır, paint rəngləyir', en: 'layout works out sizes and places, paint colours' },
      { az: 'layout HTML-i oxuyur, paint CSS-i oxuyur', en: 'layout reads the HTML, paint reads the CSS' },
      { az: 'layout serverdə, paint isə brauzerdə olur', en: 'layout happens on the server, paint in the browser' },
    ],
    explanation: { az: 'ikisi də brauzerdə olur, bu sıra ilə: əvvəl hər şeyin yeri bilinməlidir.', en: 'both happen in the browser, in this order: it has to know where everything goes first.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'brauzer saytın adından nömrəsini tapır, serverdən faylları istəyir və gələn mətndən səhifə çəkir.',
    en: 'a browser finds the number behind a site’s name, asks the server for files, and draws a page from the text that comes.',
  },
  opening,
  parts: [roadAndCargo, address, names, drawing, manyRequests],
  mistakes: [
    {
      title: { az: 'dosta `localhost` link-i göndərmək', en: 'sending a friend a `localhost` link' },
      wrong: url('look at my site:\nhttp://localhost:4041/menu'),
      right: url('look at my site:\nhttps://example.com/menu'),
      why: {
        az: '`localhost` hər kompüterdə o kompüterin özüdür. dostunun brauzeri serveri dostunun kompüterində axtaracaq və tapmayacaq. başqaları görsün deyə saytı internetdəki serverə qoymaq lazımdır.',
        en: 'on every computer, `localhost` is that computer itself. your friend’s browser will look for the server on your friend’s computer and not find it. for others to see it, the site has to be on a server on the internet.',
      },
    },
    {
      title: { az: 'sirri `display: none` ilə gizlətmək', en: 'hiding a secret with `display: none`' },
      wrong: page('<p>our tea is the best</p>\n<p style="display: none">\n  secret: 3 cardamoms\n</p>'),
      right: page('<p>our tea is the best</p>\n<p>the recipe is a secret</p>'),
      why: {
        az: 'səhifədə görünmür, amma mətn brauzerə göndərilib. hər kəs onu developer tools ilə və ya “view page source” ilə oxuya bilər. sirri heç göndərmə.',
        en: 'you can’t see it on the page, but the text was sent to the browser. anybody can read it with the developer tools or “view page source”. don’t send a secret at all.',
      },
    },
    {
      title: { az: 'path-da böyük və kiçik hərfi qarışdırmaq', en: 'mixing up capital letters in a path' },
      wrong: terminal(echoServer, 'curl http://localhost:4041/Menu/tea', 'not found'),
      right: terminal(echoServer, 'curl http://localhost:4041/menu/tea', 'path:  /menu/tea'),
      why: {
        az: 'domain-də hərflərin ölçüsü fərq etmir, path-da isə fərq edə bilər: bizim server üçün `/Menu` və `/menu` iki ayrı ünvandır. öz kompüterində işləyib serverdə işləməyən link-in səbəbi çox vaxt budur. fayl adlarını kiçik hərflə yaz.',
        en: 'capital letters make no difference in a domain, but they can in a path: for our server, `/Menu` and `/menu` are two addresses. this is often why a link works on your computer and not on the server. keep file names in small letters.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'internet şəbəkədir, web onun üstündəki xidmətlərdən biri', en: 'the internet is the network, the web is one service on top of it' },
      { az: 'URL: scheme, domain, port, path, `?` query, `#` fragment', en: 'a URL: scheme, domain, port, path, `?` query, `#` fragment' },
      { az: 'fragment serverə getmir', en: 'the fragment does not go to the server' },
      { az: 'DNS: domain verirsən, IP ünvan alırsan', en: 'DNS: you give a domain and get an IP address' },
      { az: 'HTML DOM olur, DOM və CSS render tree, sonra layout, sonra paint', en: 'HTML becomes the DOM, DOM and CSS the render tree, then layout, then paint' },
      { az: '`display: none`: DOM-da var, səhifədə yoxdur', en: '`display: none`: in the DOM, but not on the page' },
      { az: 'hər CSS faylı və hər şəkil ayrıca sorğudur', en: 'every CSS file and every picture is a request of its own' },
    ],
    example: url('https://example.com/menu/tea?sugar=2#price\n\nscheme    https\ndomain    example.com\npath      /menu/tea\nquery     ?sugar=2\nfragment  #price'),
  },
  game: {
    kind: 'order',
    task: { az: 'ünvanı yazdın və Enter-i basdın. addımları düz sıraya qoy.', en: 'you typed an address and pressed Enter. put the steps in the right order.' },
    lines: [
      'https://tea.example/menu + Enter',
      'DNS: tea.example -> IP',
      'request: GET /menu',
      'response: 200, HTML',
      'HTML -> DOM',
      'DOM + CSS -> render tree',
      'layout',
      'paint',
    ],
    explanation: {
      az: 'ad, nömrə, sorğu, cavab. sonra brauzerin öz işi: ağac, görünəcək şeylər, ölçü və yer, rəng.',
      en: 'name, number, request, response. then the browser’s own work: the tree, what will be visible, sizes and places, colours.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'MDN: how the web works', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works' },
    { title: 'MDN: how does the internet work?', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work' },
    { title: 'MDN: what is a URL?', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL' },
    { title: 'MDN: DNS', url: 'https://developer.mozilla.org/en-US/docs/Glossary/DNS' },
    { title: 'MDN: how browsers load websites', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_browsers_load_websites' },
  ],
}
