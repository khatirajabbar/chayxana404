import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import { cakeServer, csharpServer, teaServer, terminal } from '../teaServer'
import {
  AlwaysTheSame, AskForTea, CakeDoor, CookieComesBack, Counted, Crashed, EmptyDoor, GivesCookie, InMyLanguage, Multiplied, NoCookie,
  PizzaProps, Plate200, Plate302, Plate404, Plate500, SendOrder, TeaDoor,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })
const text = (code: string): Example => ({ language: 'text', code })
const tea = (code: string, prints: string) => terminal(teaServer, code, prints)

const opening: Scene = {
  cast: { left: 'lale', behind: 'samo', right: 'noxud' },
  Props: PizzaProps,
  shots: [
    {
      seconds: 2, speaker: 'noxud', moods: { noxud: 'happy', samo: 'calm', lale: 'calm' },
      text: { az: 'bir mürəbbəli pitsa, zəhmət olmasa!', en: 'one jam pizza, please!' },
    },
    { seconds: 1.4, speaker: 'samo', moods: { samo: 'sleepy', noxud: 'happy' }, text: same('404.') },
    {
      seconds: 2, speaker: 'noxud', moods: { noxud: 'shocked', samo: 'calm', lale: 'calm' },
      text: { az: 'bu ki çayxananın adıdır!', en: 'but that’s the name of the tea house!' },
    },
    {
      seconds: 2.2, speaker: 'lale', moods: { lale: 'smug', noxud: 'shocked' },
      text: { az: 'həm də cavabdır: belə şey yoxdur.', en: 'it’s also an answer: no such thing.' },
    },
    {
      seconds: 2.2, speaker: 'samo', moods: { samo: 'smug', noxud: 'crying', lale: 'happy' },
      text: { az: 'soruşurlar, cavab verirəm. serverəm mən!', en: 'they ask, i answer. i’m a server!' },
    },
  ],
}

const doors = (code: string, prints: string) => terminal(teaServer + cakeServer, code, prints)

const waiting: Part = {
  title: { az: 'server gözləyir, client soruşur', en: 'the server waits, the client asks' },
  paragraphs: [
    {
      az: 'web server HTTP ilə sorğu gözləyən və hər birinə cavab verən proqramdır. onun işlədiyi kompüterə də server deyirlər. soruşan tərəf client-dir: brauzer, telefondakı proqram və ya `curl`. danışığı həmişə client başlayır.',
      en: 'a web server is a program that waits for requests over HTTP and answers each one. the computer it runs on is called a server too. the side that asks is the client: a browser, an app on a phone or `curl`. it is always the client who starts.',
    },
    {
      az: 'server bir portu dinləyir. bir kompüterdə bir neçə server işləyə bilər, amma hərəsinin öz portu olur. `http` və `https` üçün hazır portlar 80 və 443-dür, öz kompüterimizdə başqa nömrələr götürürük.',
      en: 'a server listens on a port. several servers can run on one computer, but each needs its own port. the default ports of `http` and `https` are 80 and 443, on our own computer we take other numbers.',
    },
    {
      az: 'belə proqramı sıfırdan yazmaq lazım deyil: nginx, Apache, C# dünyasında isə Kestrel hazırdır. Kestrel ASP.NET Core ilə birlikdə gəlir. ASP.NET Core web proqramlar üçün C# framework-üdür, onun öz mövzusu var.',
      en: 'you don’t write such a program from zero: there are nginx, Apache, and Kestrel in the C# world. Kestrel comes with ASP.NET Core, the C# framework for web apps, which has a topic of its own.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'kompüterimizdə iki server işləyir: çay və tort. hansı qapını döyək?', en: 'two servers run on our computer: tea and cake. which door do we knock on?' },
  choices: [
    {
      label: { az: 'port 4042', en: 'port 4042' },
      mood: 'happy',
      says: { az: 'buyur, isti-isti!', en: 'here you go, nice and hot!' },
      example: doors('curl http://localhost:4042/tea', 'hot tea'),
      meaning: {
        az: '4042 portunu çay serveri dinləyir. sorğu ona çatdı, o da cavab verdi. bu serverləri dərs üçün biz yazmışıq, səndə bu portlar boş olacaq.',
        en: 'the tea server listens on port 4042. the request reached it, and it answered. we wrote these servers for the lesson, on your computer these ports will be empty.',
      },
      Picture: TeaDoor,
    },
    {
      label: { az: 'port 4043', en: 'port 4043' },
      mood: 'furious',
      says: { az: 'o, tort dükanıdır. məndən soruşma!', en: 'that’s the cake shop. don’t ask me!' },
      example: doors('curl http://localhost:4043/cake', 'walnut cake'),
      meaning: {
        az: 'kompüter həmin kompüterdir, proqram başqasıdır. onları bir-birindən port ayırır.',
        en: 'it is the same computer, but another program. the port tells them apart.',
      },
      Picture: CakeDoor,
    },
    {
      label: { az: 'port 4049', en: 'port 4049' },
      mood: 'shocked',
      says: { az: 'orada heç kim yoxdur, buxar da çıxmır!', en: 'nobody’s in there, not even steam!' },
      example: doors('curl http://localhost:4049/tea', "curl: (7) Failed to connect to localhost port 4049: Couldn't connect to server"),
      meaning: {
        az: 'bu portu heç bir proqram dinləmir, ona görə cavab da yoxdur, hətta 404 də. Chrome belə vaxt `ERR_CONNECTION_REFUSED` yazır. ya server işə salınmayıb, ya da port səhvdir. (xətadan millisaniyələri çıxarmışıq.)',
        en: 'no program listens on this port, so there is no answer, not even a 404. in this case Chrome says `ERR_CONNECTION_REFUSED`. either the server was not started, or the port is wrong. (we left the milliseconds out of the error.)',
      },
      Picture: EmptyDoor,
    },
  ],
}

const asking: Part = {
  title: { az: 'sorğu: method, path, header, body', en: 'a request: method, path, headers, body' },
  paragraphs: [
    {
      az: 'HTTP client ilə serverin danışdığı dildir. sorğu (request) mətndir. birinci sətirdə method və path durur: nə etmək istəyirəm və nə ilə. `GET` “ver”, `POST` “sənə məlumat göndərirəm” deməkdir.',
      en: 'HTTP is the language that clients and servers speak. a request is text. its first line has the method and the path: what i want to do, and with what. `GET` means “give me”, `POST` means “i am sending you data”.',
    },
    {
      az: 'sonra header-lər gəlir: sorğu haqqında qeydlər, hər sətirdə bir ad və bir dəyər. sonra boş sətir, ondan sonra isə body: göndərilən məlumatın özü. `GET`-də adətən body olmur.',
      en: 'then come the headers: notes about the request, one name and one value per line. then an empty line, and after it the body: the data itself. a `GET` usually has no body.',
    },
    {
      az: 'bizim server hər sorğunu gəldiyi kimi `request.txt` faylına yazır, `cat` isə faylı göstərir. yalnız `curl`-un versiyası olan sətri çıxarmışıq. brauzer də belə sorğular göndərir, onun header-ləri daha çoxdur.',
      en: 'our server writes every request into the file `request.txt` just as it came, and `cat` shows the file. we only left out the line with the version of `curl`. a browser sends requests like these too, with more headers.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud serverə yazır. nə göndərsin?', en: 'noxud writes to the server. what should he send?' },
  choices: [
    {
      label: same('`GET`'),
      mood: 'happy',
      says: { az: 'çay ver! qısa və aydın yazdım.', en: 'give me tea! short and clear.' },
      example: tea('curl http://localhost:4042/tea\n\ncat request.txt', 'hot tea\nGET /tea HTTP/1.1\nHost: localhost:4042\nAccept: */*'),
      meaning: {
        az: 'birinci sətir cavabdır, ondan sonrakılar sorğunun özüdür. `HTTP/1.1` dilin versiyasıdır, `Host` hansı saytı istədiyimizi deyir, `Accept: */*` isə “nə versən, götürərəm” deməkdir. (HTTP/2-də hissələr eynidir, yazılışı başqadır.)',
        en: 'the first line is the answer, the rest is the request itself. `HTTP/1.1` is the version of the language, `Host` says which site we want, and `Accept: */*` means “i take whatever you have”. (HTTP/2 has the same parts, written in another way.)',
      },
      Picture: AskForTea,
    },
    {
      label: same('`POST`'),
      mood: 'smug',
      says: { az: 'bu dəfə istəmirəm, sifariş yazdırıram!', en: 'this time i’m not asking, i’m ordering!' },
      example: tea('curl -d "drink=tea&glasses=2" \\\n  http://localhost:4042/orders\n\ncat request.txt', 'saved: drink=tea&glasses=2\nPOST /orders HTTP/1.1\nHost: localhost:4042\nAccept: */*\nContent-Length: 19\nContent-Type: application/x-www-form-urlencoded\n\ndrink=tea&glasses=2'),
      meaning: {
        az: '`-d` body əlavə edir və method-u `POST` edir. boş sətirdən sonrakı mətn body-dir. `Content-Length` onun uzunluğunu, `Content-Type` formasını deyir. (`\\` əmrin növbəti sətirdə davam etdiyini göstərir.)',
        en: '`-d` adds a body and makes the method `POST`. the text after the empty line is the body. `Content-Length` says how long it is, `Content-Type` in which form. (the `\\` shows that the command goes on in the next line.)',
      },
      Picture: SendOrder,
    },
    {
      label: { az: 'öz header-imiz', en: 'a header of our own' },
      mood: 'loving',
      says: { az: 'dilimi bildi! bu samovarı sevirəm.', en: 'it speaks my language! i love this samovar.' },
      example: tea('curl -H "Accept-Language: az" \\\n  http://localhost:4042/tea\n\ncat request.txt', 'isti çay\nGET /tea HTTP/1.1\nHost: localhost:4042\nAccept: */*\nAccept-Language: az'),
      meaning: {
        az: '`-H` header əlavə edir. path eynidir, cavab isə azərbaycanca gəldi, çünki server bu header-ə baxır. brauzer sənin dilini hər sorğuda belə göndərir, ona əməl edib-etməmək serverin işidir.',
        en: '`-H` adds a header. the path is the same, but the answer came in Azerbaijani, because the server looks at this header. a browser sends your language like this with every request, and it is up to the server to follow it.',
      },
      Picture: InMyLanguage,
    },
  ],
}

const answering: Part = {
  title: { az: 'cavab: status kodu hər şeyi deyir', en: 'a response: the status code says it all' },
  paragraphs: [
    {
      az: 'cavab (response) da eyni qurulub: birinci sətir, header-lər, boş sətir, body. birinci sətirdə status kodu durur, yanındakı söz isə insan üçündür. body-də HTML, JSON, şəkil, istənilən şey ola bilər, növünü `Content-Type` deyir.',
      en: 'a response is built the same way: a first line, headers, an empty line, a body. the first line has the status code, and the words next to it are for people. the body can be HTML, JSON, a picture, anything, and `Content-Type` says what it is.',
    },
    {
      az: 'kodun birinci rəqəmi qrupudur: 2 “alındı”, 3 “başqa yerə bax”, 4 “sorğuda problem var”, 5 “serverdə problem var”. deməli 4 ilə başlayanda öz sorğuna, 5 ilə başlayanda serverin koduna baxırsan.',
      en: 'the first digit of the code is its group: 2 “it worked”, 3 “look somewhere else”, 4 “there is a problem with the request”, 5 “there is a problem on the server”. so with a 4 you check your request, and with a 5 the code of the server.',
    },
    {
      az: 'zarafat kodu da var: 418, “I’m a teapot”. 1 aprel 1998-də yazılmış sənəddən gəlir: çaynikdən qəhvə istəsən, belə cavab verir.',
      en: 'there is even a joke among the codes: 418, “I’m a teapot”. it comes from a document of 1 april 1998: this is what a teapot answers when you ask it for coffee.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz cavabları lövhəyə yazır. hansı sorğunu göndərək? (`-i` cavabın header-lərini də göstərir, bir neçəsini çıxarmışıq.)', en: 'nərgiz hangs up the answers. which request do we send? (`-i` shows the headers of the response too, we left a few out.)' },
  choices: [
    {
      label: same('`/tea`'),
      mood: 'calm',
      says: { az: 'iki yüz. problem yoxdur, danışma.', en: 'two hundred. no problem, no talking.' },
      example: tea('curl -i http://localhost:4042/tea', 'HTTP/1.1 200 OK\nContent-Type: text/plain; charset=utf-8\n\nhot tea'),
      meaning: {
        az: '200 “hər şey qaydasındadır” deməkdir. `text/plain` adi mətndir, HTML olsaydı, `text/html` yazılardı. `charset=utf-8` hərflərin hansı cədvəllə yazıldığını deyir.',
        en: '200 means “all is well”. `text/plain` is ordinary text, for HTML it would say `text/html`. `charset=utf-8` says how the letters are encoded.',
      },
      Picture: Plate200,
    },
    {
      label: same('`/old-menu`'),
      mood: 'sleepy',
      says: { az: 'köçüb. o biri qapı. hə, o biri.', en: 'it moved. the other door. yes, that one.' },
      example: tea('curl -i http://localhost:4042/old-menu', 'HTTP/1.1 302 Found\nContent-Type: text/plain\nLocation: /menu\n\nthe menu has moved'),
      meaning: {
        az: '302 redirect-dir: “müvəqqəti başqa ünvandadır”. ünvan `Location` header-indədir. brauzer oraya özü keçir, `curl` isə yalnız göstərir. həmişəlik köçmə üçün 301 var.',
        en: '302 is a redirect: “for now it is at another address”. the address is in the header `Location`. a browser goes there by itself, `curl` only shows it. for a move that is permanent there is 301.',
      },
      Picture: Plate302,
    },
    {
      label: same('`/pizza`'),
      mood: 'smug',
      says: { az: 'dörd yüz dörd. pitsa olmayıb, olmayacaq.', en: 'four hundred and four. never had it, never will.' },
      example: tea('curl -i http://localhost:4042/pizza', 'HTTP/1.1 404 Not Found\nContent-Type: text/plain\n\nnot found'),
      meaning: {
        az: 'server işləyir və sorğunu başa düşüb, amma bu path-da heç nə yoxdur. çox vaxt səbəb path-dakı hərf səhvidir. iki qonşusu da var: 401 “əvvəl giriş et”, 403 “sorğunu başa düşdüm, amma icazə vermirəm”.',
        en: 'the server is running and has understood the request, but there is nothing at this path. the reason is often a typo in the path. it has two neighbours: 401 “log in first”, and 403 “i understood, but i don’t allow it”.',
      },
      Picture: Plate404,
    },
    {
      label: same('`/coffee`'),
      mood: 'shocked',
      says: { az: 'mətbəxdə nəsə partladı. bu, səndən deyil.', en: 'something blew up in the kitchen. not your fault.' },
      example: tea('curl -i http://localhost:4042/coffee', 'HTTP/1.1 500 Internal Server Error\nContent-Type: text/plain\n\nsomething broke in the kitchen'),
      meaning: {
        az: 'serverin kodunda exception baş verdi. client-ə yalnız “bizdə nəsə qırıldı” deyilir. xətanın özünü serverin log-larında, yəni özü üçün yazdığı qeydlərdə axtarırsan.',
        en: 'there was an exception in the code of the server. the client only hears “something broke on our side”. you look for the error itself in the logs, the notes that a server writes for itself.',
      },
      Picture: Plate500,
    },
  ],
}

const kitchen: Part = {
  title: { az: 'backend: cavabı kod hazırlayır', en: 'backend: code prepares the answer' },
  paragraphs: [
    {
      az: 'bəzi cavablar hazır fayldır: şəkil, CSS, dəyişməyən səhifə. server onları olduğu kimi verir, buna static deyilir. bəzilərini isə kod hər sorğu üçün yenidən hazırlayır: səbət, axtarış, hesab. bu, dynamic-dir.',
      en: 'some answers are ready-made files: a picture, CSS, a page that never changes. the server hands them out as they are, and this is called static. others are prepared by code for each request: a shopping cart, a search, a bill. that is dynamic.',
    },
    {
      az: 'serverdə işləyən kod və database backend-dir, istifadəçinin brauzerində işləyən və görünən hissə frontend. brauzerə göndərilən hər şeyi istifadəçi oxuya və dəyişə bilər. ona görə qiymətin hesabı, giriş yoxlaması və parollar backend-də olur.',
      en: 'the code on the server and the database are the backend. the part that runs in the user’s browser and is visible there is the frontend. users can read and change everything that is sent to their browser. so working out prices, checking logins and passwords belong in the backend.',
    },
    {
      az: 'C#-da balaca bir backend belə görünür: `app.MapGet("/tea", () => "hot tea")`. yəni `/tea` üçün `GET` gəlsə, bu funksiyanı çağır, qaytardığı dəyər cavabın body-si olsun. `POST` sorğuları üçün `app.MapPost` var. sorğuları göndərən hissə “bütün fayl”-dadır, `->` işarəsindən sonra status kodu və body çap olunur.',
      en: 'a tiny backend in C# looks like this: `app.MapGet("/tea", () => "hot tea")`. it means: when a `GET` for `/tea` comes, call this function, and what it returns is the body of the response. for `POST` requests there is `app.MapPost`. the part that sends the requests is in “the whole file”, and it prints the status code and the body after the `->`.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran mətbəxə baxır. orada hansı kod var?', en: 'kamran peeks into the kitchen. which code is in there?' },
  choices: [
    {
      label: { az: 'həmişə eyni cavab', en: 'always the same answer' },
      mood: 'calm',
      says: { az: 'çay istədim, çay gəldi. şübhəli deyil.', en: 'asked for tea, got tea. nothing suspicious.' },
      example: csharpServer('app.MapGet("/tea", () => "hot tea");', ['GET /tea', 'GET /cake'], 'GET /tea -> 200 hot tea\nGET /cake -> 404 '),
      meaning: {
        az: 'yalnız `/tea` üçün kod yazmışıq. `/cake` üçün heç nə tapmayanda ASP.NET Core özü 404 qaytarır, body-si isə boşdur.',
        en: 'we wrote code only for `/tea`. when ASP.NET Core finds nothing for `/cake`, it returns a 404 by itself, with an empty body.',
      },
      Picture: AlwaysTheSame,
    },
    {
      label: { az: 'qonaqları say', en: 'count the guests' },
      mood: 'smug',
      says: { az: 'məni də saydılar. yaxşı ki adımı yazmadılar!', en: 'they counted me. at least not by name!' },
      example: csharpServer('int guests = 0;\n\napp.MapGet("/hello", () =>\n{\n    guests++;\n    return "guest number " + guests;\n});', ['GET /hello', 'GET /hello'], 'GET /hello -> 200 guest number 1\nGET /hello -> 200 guest number 2'),
      meaning: {
        az: 'eyni sorğu iki dəfə getdi, cavablar fərqlidir: kod hər dəfə yenidən işləyir. server sönəndə `guests` itir, ona görə itməməli olan məlumat database-də saxlanılır.',
        en: 'the same request went out twice, and the answers differ: the code runs again each time. when the server stops, `guests` is gone, so data that must not get lost is kept in a database.',
      },
      Picture: Counted,
    },
    {
      label: { az: 'hesabı hesabla', en: 'work out the bill' },
      mood: 'happy',
      says: { az: 'üç stəkan altı manat. düz sayıblar!', en: 'three glasses, six manat. they can count!' },
      example: csharpServer('app.MapGet("/bill", (int glasses) =>\n    glasses * 2 + " manat");', ['GET /bill?glasses=3', 'GET /bill?glasses=5', 'GET /bill'], 'GET /bill?glasses=3 -> 200 6 manat\nGET /bill?glasses=5 -> 200 10 manat\nGET /bill -> 400 '),
      meaning: {
        az: 'query-dəki `glasses` funksiyanın parametrinə düşdü. axırıncı sorğuda o yoxdur, ona görə cavab 400-dür (Bad Request): sorğu natamamdır.',
        en: 'the `glasses` from the query landed in the parameter of the function. the last request does not have it, so the answer is 400 (Bad Request): something is missing from the request.',
      },
      Picture: Multiplied,
    },
    {
      label: { az: 'sıfıra böl', en: 'divide by zero' },
      mood: 'shocked',
      says: { az: 'heç kim gəlmədi, mətbəx partladı!', en: 'nobody came, and the kitchen exploded!' },
      example: csharpServer('app.MapGet("/share", (int guests) =>\n    12 / guests + " manat each");', ['GET /share?guests=4', 'GET /share?guests=0'], 'GET /share?guests=4 -> 200 3 manat each\nGET /share?guests=0 -> 500 '),
      meaning: {
        az: '`DivideByZeroException` baş verdi, client isə boş bir 500 aldı. serverin özü sönmədi: növbəti sorğuya yenə cavab verəcək. (Development rejimində ASP.NET Core xətanın mətnini də göndərir.)',
        en: 'there was a `DivideByZeroException`, and the client got an empty 500. the server itself did not stop: it will answer the next request as usual. (in Development mode, ASP.NET Core sends the text of the error too.)',
      },
      Picture: Crashed,
    },
  ],
}

const forgetting: Part = {
  title: { az: 'server səni xatırlamır', en: 'the server doesn’t remember you' },
  paragraphs: [
    {
      az: 'HTTP stateless-dir: hər sorğu ayrıca başa düşülür, əvvəlki sorğu ilə əlaqəsi yoxdur. eyni adam iki dəfə yazsa, server bunu özü bilmir.',
      en: 'HTTP is stateless: every request is understood on its own, with no link to the one before. when the same person writes twice, the server doesn’t know that by itself.',
    },
    {
      az: 'bunun üçün cookie var: serverin brauzerə verdiyi balaca qeyd. server `Set-Cookie` header-i ilə göndərir, brauzer onu saxlayır və sonrakı sorğularda həmin serverə `Cookie` header-i ilə qaytarır.',
      en: 'this is what a cookie is for: a small note that the server gives to the browser. the server sends it in the header `Set-Cookie`, and the browser keeps it and returns it to the same server with later requests, in the header `Cookie`.',
    },
    {
      az: 'saytda bir dəfə girib qalmağın sirri budur. gerçək saytda cookie-də ad yox, təxmin edilə bilməyən uzun nömrə olur, yoxsa hər kəs başqasının adını yaza bilərdi. bunu təhlükəsizlik dərsləri göstərəcək.',
      en: 'this is how you stay logged in on a site. on a real site the cookie holds a long number that nobody can guess, and not a name, or else anybody could write somebody else’s name. the security lessons will show this.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma “yenə” deyir. server onu tanıyacaq?', en: 'dolma says “again”. will the server know who that is?' },
  choices: [
    {
      label: { az: 'ilk salam', en: 'the first hello' },
      mood: 'happy',
      says: { az: 'peçenye!', en: 'cookie!' },
      example: tea('curl -i http://localhost:4042/hello', 'HTTP/1.1 200 OK\nContent-Type: text/plain\nSet-Cookie: guest=dolma\n\nhello, sleepy guest'),
      meaning: {
        az: 'cookie ingiliscə peçenye deməkdir. server onu cavabla birlikdə verdi: adı `guest`, dəyəri `dolma`. brauzer olsaydı, bunu özü saxlayardı. `curl` xüsusi istəməsən saxlamır.',
        en: 'the server gave a cookie together with the answer: its name is `guest`, its value `dolma`. a browser would keep it by itself. `curl` doesn’t, unless you ask it to.',
      },
      Picture: GivesCookie,
    },
    {
      label: { az: 'cookie-siz “yenə”', en: '“again” without the cookie' },
      mood: 'crying',
      says: { az: 'unutdu.', en: 'forgotten.' },
      example: tea('curl http://localhost:4042/again', 'one more what? who are you?'),
      meaning: {
        az: 'serverə yalnız `/again` çatdı. kimin yazdığını və əvvəl nə içdiyini bu sorğudan bilmək olmur.',
        en: 'only `/again` reached the server. from this request nobody can tell who wrote it, or what they had before.',
      },
      Picture: NoCookie,
    },
    {
      label: { az: 'cookie ilə “yenə”', en: '“again” with the cookie' },
      mood: 'loving',
      says: { az: 'tanıdı!', en: 'recognized!' },
      example: tea('curl -H "Cookie: guest=dolma" \\\n  http://localhost:4042/again\n\ncat request.txt', 'one more tea for dolma\nGET /again HTTP/1.1\nHost: localhost:4042\nAccept: */*\nCookie: guest=dolma'),
      meaning: {
        az: 'server yenə heç nə xatırlamır, kim olduğunu bu sorğunun özündən oxudu. burada header-i əllə yazdıq, brauzer isə bunu hər sorğuda özü edir.',
        en: 'the server still remembers nothing, it read who you are from this very request. here we wrote the header by hand, a browser does it by itself every time.',
      },
      Picture: CookieComesBack,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'nobody-listens', idea: 'ports',
    question: { az: 'bu xətanın ən uyğun izahı hansıdır?', en: 'what explains this error best?' },
    example: text("curl: (7) Failed to connect to localhost port 5077:\nCouldn't connect to server"),
    options: [
      { az: '5077 portunu heç bir proqram dinləmir', en: 'no program listens on port 5077' },
      { az: 'server işləyir, amma səhifə yoxdur', en: 'the server runs, but the page is missing' },
      { az: 'serverin kodunda exception baş verib', en: 'there was an exception in the server’s code' },
      { az: 'DNS bu adın nömrəsini tapmayıb', en: 'DNS found no number for this name' },
    ],
    explanation: {
      az: 'səhifə olmasa, 404, exception olsa, 500 gələrdi: ikisi də serverin cavabıdır. burada isə cavab verən yoxdur.',
      en: 'a missing page would give a 404 and an exception a 500: both are answers from a server. here, nobody answers at all.',
    },
  },
  {
    kind: 'choice', id: 'cat-body', idea: 'request',
    question: { az: 'bu sorğunun body-si hansıdır?', en: 'which piece is the body of this request?' },
    example: text('POST /cats HTTP/1.1\nHost: cats.example\nContent-Length: 9\n\nname=mimi'),
    options: [same('`name=mimi`'), same('`/cats`'), same('`Host: cats.example`'), same('`POST`')],
    explanation: {
      az: 'body boş sətirdən sonra gəlir. `POST` method, `/cats` path, `Host` isə header-dir.',
      en: 'the body comes after the empty line. `POST` is the method, `/cats` the path, and `Host` a header.',
    },
  },
  {
    kind: 'choice', id: 'cat-99', idea: 'status',
    question: { az: 'server işləyir, sorğu düz yazılıb: `GET /cats/99`. amma belə pişik yoxdur. hansı kod uyğundur?', en: 'the server is running and the request is written correctly: `GET /cats/99`. but there is no such cat. which code fits?' },
    options: [same('404'), same('500'), same('200'), same('302')],
    explanation: {
      az: 'server hər şeyi başa düşdü, heç nə qırılmadı, amma bu ünvanda heç nə yoxdur. 500 serverin öz xətası üçündür.',
      en: 'the server understood everything and nothing broke, but there is nothing at this address. 500 is for an error of the server itself.',
    },
  },
  {
    kind: 'choice', id: 'where-to-look', idea: 'status',
    question: { az: 'dünən işləyən sorğu bu gün 500 qaytarır, sən onu dəyişməmisən. əvvəl hara baxmaq lazımdır?', en: 'a request that worked yesterday returns 500 today, and you have not changed it. where should somebody look first?' },
    options: [
      { az: 'serverin log-larına', en: 'in the logs of the server' },
      { az: 'ünvandakı hərf səhvinə', en: 'at the typos in the address' },
      { az: 'brauzerin dil ayarına', en: 'at the language settings of the browser' },
      { az: 'DNS-dəki IP ünvana', en: 'at the IP address in DNS' },
    ],
    explanation: {
      az: '5 ilə başlayan kod serverin problemidir, orada çox vaxt exception olub. ünvanda səhv olsaydı, 4 ilə başlayan kod gələrdi.',
      en: 'a code that starts with 5 is a problem on the server, often an exception. a mistake in the address would give a code that starts with 4.',
    },
  },
  {
    kind: 'choice', id: 'static-dynamic', idea: 'backend',
    question: { az: 'bunlardan hansını kod hər sorğu üçün yenidən hazırlamalıdır?', en: 'which of these must be prepared by code for each request?' },
    options: [
      { az: 'istifadəçinin öz sifarişlərinin siyahısı', en: 'the list of a user’s own orders' },
      { az: 'saytın loqosu olan şəkil faylı', en: 'the picture file with the logo of the site' },
      { az: 'bütün səhifələrin işlətdiyi CSS faylı', en: 'the CSS file that all the pages use' },
      { az: 'heç vaxt dəyişməyən “haqqımızda” səhifəsi', en: 'an “about us” page that never changes' },
    ],
    explanation: {
      az: 'sifarişlər hər istifadəçidə başqadır və dəyişir: bu, dynamic-dir. qalanları hamıya eyni cür verilən static fayllardır.',
      en: 'orders are different for every user, and they change: that is dynamic. the others are static files, the same for everybody.',
    },
  },
  {
    kind: 'choice', id: 'cats-counter', idea: 'backend',
    question: { az: 'server yenicə işə düşüb. `POST /cats` iki dəfə göndərilir. ikinci cavabın body-si nədir?', en: 'the server has just started. `POST /cats` is sent twice. what is the body of the second response?' },
    example: csharpServer('int cats = 2;\n\napp.MapPost("/cats", () =>\n{\n    cats++;\n    return "cats: " + cats;\n});', ['POST /cats', 'POST /cats'], 'POST /cats -> 200 cats: 3\nPOST /cats -> 200 cats: 4'),
    options: [same('`cats: 4`'), same('`cats: 3`'), same('`cats: 2`'), same('`cats: 6`')],
    explanation: {
      az: '`MapPost` method-u `POST` sorğuları üçündür. içindəki funksiya hər sorğuda yenidən işləyir, `cats` isə server işlədikcə yaddaşda qalır: 3, sonra 4.',
      en: '`MapPost` is for `POST` requests. the function inside runs again for each request, and `cats` stays in memory while the server runs: 3, then 4.',
    },
  },
  {
    kind: 'choice', id: 'discount', idea: 'backend',
    question: { az: 'endirim kodunun düz olub-olmadığını harada yoxlamaq lazımdır ki, istifadəçi aldada bilməsin?', en: 'where should a discount code be checked, so that a user can’t cheat?' },
    options: [
      { az: 'backend-də, serverin kodunda', en: 'in the backend, in the code of the server' },
      { az: 'səhifənin HTML-ində, gizli yerdə', en: 'in the HTML of the page, in a hidden place' },
      { az: 'brauzerdə, düymə basılanda', en: 'in the browser, when a button is pressed' },
      { az: 'ünvanda, query-nin içində', en: 'in the address, inside the query' },
    ],
    explanation: {
      az: 'brauzerə çatan hər şeyi istifadəçi oxuya və dəyişə bilər, gizli olsa da. serverin koduna isə onun əli çatmır.',
      en: 'users can read and change everything that reaches their browser, even when it is hidden. but they can’t reach the code on the server.',
    },
  },
  {
    kind: 'choice', id: 'cookie-returns', idea: 'stateless',
    question: { az: 'server cavabda `Set-Cookie: cart=17` göndərdi. brauzer həmin serverə növbəti sorğuda nə edir?', en: 'a server sent `Set-Cookie: cart=17` in a response. what does the browser do in its next request to that server?' },
    options: [
      { az: '`Cookie: cart=17` header-ini əlavə edir', en: 'it adds the header `Cookie: cart=17`' },
      { az: '`Set-Cookie: cart=17` header-ini təkrar edir', en: 'it repeats the header `Set-Cookie: cart=17`' },
      { az: 'ünvanın sonuna `#cart=17` yazır', en: 'it writes `#cart=17` at the end of the address' },
      { az: 'heç nə, server 17-ni özü xatırlayır', en: 'nothing, the server remembers the 17 itself' },
    ],
    explanation: {
      az: 'verən server `Set-Cookie`, qaytaran brauzer `Cookie` yazır. HTTP stateless-dir, ona görə qeyd hər sorğuda getməlidir.',
      en: 'the server gives with `Set-Cookie`, the browser returns with `Cookie`. HTTP is stateless, so the note has to travel with every request.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-front-back', idea: 'backend',
    question: { az: 'frontend ilə backend arasında fərq nədir?', en: 'what is the difference between frontend and backend?' },
    options: [
      { az: 'frontend brauzerdədir, backend serverdə', en: 'the frontend is in the browser, the backend on the server' },
      { az: 'frontend sorğudur, backend isə cavabdır', en: 'the frontend is the request, the backend the response' },
      { az: 'frontend CSS-dir, backend isə HTML-dir', en: 'the frontend is the CSS, the backend the HTML' },
    ],
    explanation: { az: 'sorğu və cavab ikisinin arasında gedib-gələn mesajlardır.', en: 'requests and responses are the messages that travel between the two.' },
  },
  {
    kind: 'choice', id: 'k-get-post', idea: 'request',
    question: { az: '`GET` ilə `POST` nə ilə fərqlənir?', en: 'how do `GET` and `POST` differ?' },
    options: [
      { az: '`GET` istəyir, `POST` məlumat göndərir', en: '`GET` asks for something, `POST` sends data' },
      { az: '`GET` brauzerdən, `POST` serverdən gəlir', en: '`GET` comes from browsers, `POST` from servers' },
      { az: '`GET` səhifə üçün, `POST` şəkil üçündür', en: '`GET` is for pages, `POST` is for pictures' },
    ],
    explanation: { az: 'ikisini də client göndərir. şəkil də, səhifə də `GET` ilə istənilir.', en: 'the client sends both of them. pictures and pages are both asked for with `GET`.' },
  },
  {
    kind: 'choice', id: 'k-stateless', idea: 'stateless',
    question: { az: '“HTTP stateless-dir” nə deməkdir?', en: 'what does “HTTP is stateless” mean?' },
    options: [
      { az: 'hər sorğu əvvəlkilərdən asılı olmadan oxunur', en: 'each request is read without the ones before it' },
      { az: 'server heç bir məlumatı database-ə yaza bilmir', en: 'a server can’t write any data into a database' },
      { az: 'cavabda status kodu olmaya da bilər', en: 'a response may come without a status code' },
    ],
    explanation: { az: 'server database işlədə bilər. amma sorğunun kimdən gəldiyi hər dəfə sorğunun özündə olmalıdır, məsələn, cookie-də.', en: 'a server may well use a database. but who a request comes from has to be in the request itself each time, for example in a cookie.' },
  },
  {
    kind: 'choice', id: 'k-4-5', idea: 'status',
    question: { az: '4 və 5 ilə başlayan status kodları nə ilə fərqlənir?', en: 'how do status codes with a 4 and with a 5 differ?' },
    options: [
      { az: '4 sorğunun, 5 serverin problemidir', en: 'a 4 is about the request, a 5 about the server' },
      { az: '4 yavaş cavab, 5 heç gəlməyən cavabdır', en: 'a 4 is a slow answer, a 5 one that never came' },
      { az: '4 səhifə üçün, 5 isə şəkillər üçündür', en: 'a 4 is for pages, a 5 is for pictures' },
    ],
    explanation: { az: 'cavab heç gəlməsə, kod da olmur, çünki kodu server yazır.', en: 'if no answer comes, there is no code either, because the server is the one who writes it.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'client sorğu göndərir, server cavab verir. cavabı hazırlayan kod backend-dir və o, serverdə qalır.',
    en: 'a client sends a request, a server gives a response. the code that prepares it is the backend, and it stays on the server.',
  },
  opening,
  parts: [waiting, asking, answering, kitchen, forgetting],
  mistakes: [
    {
      title: { az: 'qiyməti client-dən götürmək', en: 'taking the price from the client' },
      wrong: csharpServer('app.MapPost("/bill",\n    (int glasses, int price) =>\n        glasses * price + " manat");', ['POST /bill?glasses=3&price=0'], 'POST /bill?glasses=3&price=0 -> 200 0 manat'),
      right: csharpServer('int price = 2;\n\napp.MapPost("/bill", (int glasses) =>\n    glasses * price + " manat");', ['POST /bill?glasses=3&price=0'], 'POST /bill?glasses=3&price=0 -> 200 6 manat'),
      why: {
        az: 'sorğunu istənilən adam `curl` ilə özü yaza bilər, səhifəndə nə yazıldığının fərqi yoxdur. qiyməti server özü bilməlidir. gələn artıq `price`-a indi heç kim baxmır.',
        en: 'anybody can write a request by hand with `curl`, no matter what your page looks like. the server has to know the price itself. nobody looks at the extra `price` in the request now.',
      },
    },
    {
      title: { az: 'xətanı 200 ilə göndərmək', en: 'sending an error with a 200' },
      wrong: csharpServer('app.MapGet("/drink", (string name) =>\n{\n    if (name != "tea")\n    {\n        return "not found";\n    }\n    return "hot tea";\n});', ['GET /drink?name=pizza'], 'GET /drink?name=pizza -> 200 not found'),
      right: csharpServer('app.MapGet("/drink", (string name) =>\n{\n    if (name != "tea")\n    {\n        return Results.NotFound();\n    }\n    return Results.Text("hot tea");\n});', ['GET /drink?name=pizza', 'GET /drink?name=tea'], 'GET /drink?name=pizza -> 404 \nGET /drink?name=tea -> 200 hot tea'),
      why: {
        az: 'mətni insan oxuyur, proqramlar isə koda baxır. 200 görən client hər şeyin alındığını düşünür. `Results.NotFound()` 404 cavabı, `Results.Text(...)` mətnli 200 cavabı hazırlayır.',
        en: 'people read the text, but programs look at the code. a client that sees a 200 thinks it all worked. `Results.NotFound()` makes a 404 response, and `Results.Text(...)` a 200 with a text.',
      },
    },
    {
      title: { az: '`GET` ilə nəsə silmək', en: 'deleting something with a `GET`' },
      wrong: csharpServer('int orders = 3;\n\napp.MapGet("/clear", () =>\n{\n    orders = 0;\n    return "orders: " + orders;\n});', ['GET /clear'], 'GET /clear -> 200 orders: 0'),
      right: csharpServer('int orders = 3;\n\napp.MapPost("/clear", () =>\n{\n    orders = 0;\n    return "orders: " + orders;\n});', ['GET /clear', 'POST /clear'], 'GET /clear -> 405 \nPOST /clear -> 200 orders: 0'),
      why: {
        az: '`GET` yalnız oxumaq üçündür. link-ə basmaq da, axtarış sistemlərinin saytı gəzən proqramları da `GET` göndərir: biri bu ünvana girsə, sifarişlər silinər. indi `GET`-ə cavab 405-dir: “bu method olmaz”.',
        en: '`GET` is only for reading. clicking a link sends a `GET`, and so do the programs of search engines that walk through sites: if one of them visits this address, the orders are gone. now a `GET` gets a 405: “not with this method”.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'danışığı client başlayır: o soruşur, server cavab verir', en: 'the client starts: it asks, and the server answers' },
      { az: 'port: kompüterdəki hansı proqram', en: 'port: which program on the computer' },
      { az: 'sorğu: method, path, header-lər, boş sətir, body', en: 'a request: method, path, headers, an empty line, body' },
      { az: '`GET` istəyir, `POST` məlumat göndərir', en: '`GET` asks for something, `POST` sends data' },
      { az: '2 alındı, 3 başqa yerə bax, 4 sorğuya bax, 5 serverə bax', en: '2 it worked, 3 look elsewhere, 4 check the request, 5 check the server' },
      { az: 'qiymət, parol və yoxlama backend-də', en: 'prices, passwords and checks belong in the backend' },
      { az: 'HTTP stateless-dir, cookie hər sorğuda səni tanıdır', en: 'HTTP is stateless, a cookie says who you are with every request' },
    ],
    example: tea('curl -i http://localhost:4042/pizza', 'HTTP/1.1 404 Not Found\nContent-Type: text/plain\n\nnot found'),
  },
  game: {
    kind: 'serve',
    task: { az: 'indi server sənsən. hər müştəriyə uyğun cavabı ver.', en: 'now you are the server. give every customer the answer that fits.' },
    customers: [
      { who: 'noxud', order: { az: '`GET /jam-pizza`! belə səhifəniz yoxdur, bilirəm. nə deyəcəksən?', en: '`GET /jam-pizza`! you have no such page, i know. what do you say?' }, answers: [same('404'), same('200'), same('302'), same('500')] },
      { who: 'nergiz', order: { az: '`GET /tea`. səhifə var, hər şey işləyir.', en: '`GET /tea`. the page is there, and everything works.' }, answers: [same('200'), same('404'), same('500'), same('302')] },
      { who: 'kamran', order: { az: 'köhnə ünvana gəlmişəm, menyu isə indi `/menu`-dadır. yolu göstər!', en: 'i came to the old address, but the menu is at `/menu` now. show me the way!' }, answers: [same('302, `Location: /menu`'), same('404, `Location: /menu`'), same('500, `Location: /menu`')] },
      { who: 'xezri', order: { az: 'mən düz soruşdum, sənin kodun isə exception verdi. vuuu!', en: 'my request was fine, but your code threw an exception. whoosh!' }, answers: [same('500'), same('400'), same('404'), same('200')] },
      { who: 'lale', order: { az: 'təzə sifariş göndərirəm, onu saxla. hansı method-u yazım?', en: 'i’m sending a new order for you to save. which method do i write?' }, answers: [same('`POST`'), same('`GET`'), same('`Host`'), same('`Location`')] },
      { who: 'dolma', order: { az: 'məni yadda saxla.', en: 'remember me.' }, answers: [same('`Set-Cookie: guest=dolma`'), same('`Content-Type: text/html`'), same('`Location: /dolma`')] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'MDN: what is a web server?', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server' },
    { title: 'MDN: HTTP messages', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages' },
    { title: 'MDN: status codes', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status' },
    { title: 'MDN: cookies', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies' },
    { title: 'RFC 9110: HTTP, safe methods', url: 'https://www.rfc-editor.org/rfc/rfc9110.html#name-safe-methods' },
    { title: 'RFC 2324: the teapot, 1 April 1998', url: 'https://www.rfc-editor.org/rfc/rfc2324.html' },
    { title: 'Microsoft: Kestrel', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/servers/kestrel' },
  ],
}
