import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import { csharpFormServer, teaServer, terminal } from '../teaServer'
import {
  AroundTheGate, Believes, CheckFields, Checks, EmptyField, FourPlaces, Letter, LetterWithHole, Loose, MailField, MailWithoutAt, NumberField, Postcard,
  RadioFields, SlipProps, TooMany, Vanishing, Wired,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const html = (code: string): Example => ({ language: 'html', code })
const page = (code: string): Example => ({ language: 'html', code, showsPage: true })

// The three outputs below come from Chrome: it opened the page from a small server, pressed the button, and the server wrote down the request.
const field = (code: string, prints: string): Example => ({
  ...page(code), prints,
  outputTitle: { az: 'accessibility tree-də bu xana', en: 'this field in the accessibility tree' },
})
const sent = (code: string, prints: string): Example => ({
  ...page(code), prints,
  outputTitle: { az: '“send” basılanda serverə çatan', en: 'what the server got after “send”' },
})
const refused = (code: string, prints: string): Example => ({
  ...page(code), prints,
  outputTitle: { az: '“send” basılanda Chrome yazır', en: 'what Chrome says after “send”' },
})

const opening: Scene = {
  cast: { left: 'xezri', right: 'nergiz' },
  Props: SlipProps,
  shots: [
    {
      seconds: 1.8, speaker: 'xezri', moods: { xezri: 'happy', nergiz: 'calm' },
      text: { az: 'çay!! tez!! çoxlu!!', en: 'tea!! fast!! lots!!' },
    },
    { seconds: 1.4, speaker: 'nergiz', moods: { nergiz: 'calm', xezri: 'shocked' }, text: { az: 'yaz.', en: 'write it down.' } },
    {
      seconds: 2.2, speaker: 'xezri', moods: { xezri: 'smug', nergiz: 'furious' },
      text: { az: 'yazdım! stəkan: hamısı!', en: 'done! glasses: all of them!' },
    },
    { seconds: 1.6, speaker: 'nergiz', moods: { nergiz: 'smug', xezri: 'crying' }, text: { az: 'rəqəmlə.', en: 'a number.' } },
    { seconds: 2, speaker: 'xezri', moods: { xezri: 'loving', nergiz: 'calm' }, text: { az: 'iki! əsl formadır bu!', en: 'two! now that’s a form!' } },
  ],
}

const labels: Part = {
  title: { az: 'xana və onun adı', en: 'a field and its label' },
  paragraphs: [
    {
      az: '`<form>` cavabları toplayıb göndərən hissədir. `<input>` bir sətirlik xanadır, onun bağlayan tag-ı yoxdur. `<button>` formanı göndərir. uzun mətn üçün `<textarea>`, siyahıdan seçmək üçün `<select>` var.',
      en: '`<form>` is the part that collects answers and sends them. `<input>` is a field for one line, and it has no closing tag. `<button>` sends the form. for long texts there is `<textarea>`, and for choosing from a list `<select>`.',
    },
    {
      az: '`<label>` xananın adıdır. onu xanaya bağlamaq üçün `for`-a xananın `id`-sini yazırsan. onda ada basanda da xana seçilir: kiçik xananı barmaqla tutmaq asanlaşır. screen reader də adı bilir.',
      en: '`<label>` is the name of a field. to connect them, write the `id` of the field into `for`. then a click on the name chooses the field too, which makes small fields easier to hit with a finger. a screen reader knows the name as well.',
    },
    {
      az: 'xana seçiləndə deyirik ki, fokus ondadır: yazdığın hərflər ora düşür. boş xanadakı solğun nümunə mətni isə `placeholder`-dir: yazmağa başlayanda itir.',
      en: 'when a field is chosen, we say it has the focus: the letters you type go there. the pale example text in an empty field is a `placeholder`: it disappears when you start typing.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə `glasses` sözünə basır, xanaya yox. sən də kiçik səhifədə bas:', en: 'lalə clicks on the word `glasses`, not on the field. try it on the small page too:' },
  choices: [
    {
      label: same('`<label for>`'),
      mood: 'happy',
      says: { az: 'sözə basdım, xana açıldı! toxunmadan!', en: 'i clicked the word and the field woke up!' },
      example: field('<form>\n  <label for="glasses">glasses</label>\n  <input id="glasses" name="glasses">\n</form>', 'textbox "glasses"'),
      meaning: {
        az: '`for="glasses"` və `id="glasses"` eynidir, deməli, bağlıdır. sözə basanda fokus xanaya keçir. xananın ağacda də adı var.',
        en: '`for="glasses"` and `id="glasses"` are the same, so they are connected. a click on the word moves the focus into the field. the field has a name in the tree too.',
      },
      Picture: Wired,
    },
    {
      label: { az: 'adi mətn', en: 'plain text' },
      mood: 'shocked',
      says: { az: 'basıram, basıram... xana məni eşitmir!', en: 'i click and click... the field ignores me!' },
      example: field('<form>\n  glasses\n  <input name="glasses">\n</form>', 'textbox'),
      meaning: {
        az: 'eyni görünür, amma söz ilə xana arasında bağ yoxdur. sözə basmaq heç nə etmir, ağacda xananın adı da yoxdur: nə yazmalı olduğunu görməyən adam bilməyəcək.',
        en: 'it looks the same, but nothing connects the word and the field. a click on the word does nothing, and in the tree the field has no name: somebody who can’t see the page won’t know what to write.',
      },
      Picture: Loose,
    },
    {
      label: { az: 'yalnız `placeholder`', en: 'only a `placeholder`' },
      mood: 'crying',
      says: { az: 'bir hərf yazdım, sual yoxa çıxdı!', en: 'i typed one letter and the question vanished!' },
      example: field('<form>\n  <input name="glasses" placeholder="glasses">\n</form>', 'textbox "glasses"'),
      meaning: {
        az: '`placeholder` xana boş olanda görünən solğun mətndir. yazmağa başla: itir, bu xananın nə olduğunu yadında saxlamalısan. o, nümunə üçündür, `<label>`-i əvəz etmir. (ağacda ad var, çünki Chrome başqa ad tapmayanda `placeholder`-i götürür.)',
        en: 'a `placeholder` is a pale text in an empty field. start typing: it disappears, and you have to remember what the field was for. it is for an example, it does not replace a `<label>`. (the tree has a name because Chrome takes the `placeholder` when it finds no other.)',
      },
      Picture: Vanishing,
    },
  ],
}

const sending: Part = {
  title: { az: 'forma sorğuya çevrilir', en: 'a form becomes a request' },
  paragraphs: [
    {
      az: 'göndərəndə brauzer hər xanadan `name=value` cütü düzəldir və cütləri `&` ilə birləşdirir. `name` xananın serverdəki adıdır, value isə içində yazılan. `name` yazılmayan xana göndərilmir.',
      en: 'when you send a form, the browser makes a pair `name=value` from each field and joins the pairs with `&`. `name` is what the server calls the field, and the value is what stands in it. a field without a `name` is not sent.',
    },
    {
      az: '`action` formanın hara getdiyini, `method` isə necə getdiyini deyir. `get` cütləri ünvana, `?` işarəsindən sonra yazır. `post` onları sorğunun body-sinə qoyur. `method` yazmasan, `get` olur.',
      en: '`action` says where the form goes, and `method` says how. `get` writes the pairs into the address, after a `?`. `post` puts them into the body of the request. without a `method` it is `get`.',
    },
    {
      az: 'aşağıdakı kiçik səhifənin serveri yoxdur, orada “send” heç yerə getmir. ona görə eyni formanı əsl Chrome-da öz serverimizə göndərdik və gələn sorğunu yazdıq.',
      en: 'the small page below has no server, so “send” goes nowhere there. that is why we sent the same form to a server of our own with a real Chrome, and wrote down the request that arrived.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri formanı serverə uçurur. server nə alır?', en: 'xəzri flies the form to the server. what does the server get?' },
  choices: [
    {
      label: { az: '`get` ilə axtarış', en: 'a search with `get`' },
      mood: 'happy',
      says: { az: 'hər şeyi ünvana yazdım, yolda oxusunlar!', en: 'it’s all in the address, read it on the way!' },
      example: sent('<form action="/search">\n  <label for="drink">drink</label>\n  <input id="drink" name="drink" value="mint tea">\n  <button>send</button>\n</form>', 'GET /search?drink=mint+tea HTTP/1.1\nHost: localhost:4046'),
      meaning: {
        az: 'boşluq ünvanda `+` oldu. axtarış üçün `get` yaxşıdır: heç nə dəyişmir, belə ünvanı saxlamaq və ya göndərmək olur. (header-lərin yalnız birini göstəririk. xanadakı `value` hazır yazılmış dəyərdir.)',
        en: 'the space became a `+` in the address. `get` is good for a search: nothing changes, and you can save or send such an address. (we show only one of the headers. `value` in the field is a value that is already filled in.)',
      },
      Picture: Postcard,
    },
    {
      label: { az: '`post` ilə sifariş', en: 'an order with `post`' },
      mood: 'smug',
      says: { az: 'zərfdədir. ünvanda heç nə görünmür!', en: 'it’s in the envelope. nothing in the address!' },
      example: sent('<form action="/orders" method="post">\n  <label for="drink">drink</label>\n  <input id="drink" name="drink" value="tea">\n  <label for="glasses">glasses</label>\n  <input id="glasses" name="glasses" value="2">\n  <button>send</button>\n</form>', 'POST /orders HTTP/1.1\nHost: localhost:4046\nContent-Type: application/x-www-form-urlencoded\n\ndrink=tea&glasses=2'),
      meaning: {
        az: 'cütlər boş sətirdən sonra, body-dədir. `Content-Type` onların forma yazısı ilə, yəni `name=value&...` kimi yazıldığını deyir. nəyisə dəyişən formalar üçün `post` yaz: sifariş, qeydiyyat, silmək. (bəzi header-ləri çıxarmışıq.)',
        en: 'the pairs are in the body, after the empty line. `Content-Type` says that they are written the way forms write, as `name=value&...`. use `post` for forms that change something: an order, a sign-up, deleting. (we left some headers out.)',
      },
      Picture: Letter,
    },
    {
      label: { az: '`name` unudulub', en: 'a forgotten `name`' },
      mood: 'crying',
      says: { az: 'iki yazmışdım! yolda düşürmədim, vallah!', en: 'i did write two! i didn’t drop it, i swear!' },
      example: sent('<form action="/orders" method="post">\n  <label for="drink">drink</label>\n  <input id="drink" name="drink" value="tea">\n  <label for="glasses">glasses</label>\n  <input id="glasses" value="2">\n  <button>send</button>\n</form>', 'POST /orders HTTP/1.1\nHost: localhost:4046\nContent-Type: application/x-www-form-urlencoded\n\ndrink=tea'),
      meaning: {
        az: 'səhifədə xana var, `2` də yazılıb, amma `name` olmadığına görə brauzer onu göndərmədi. xəta da görünmür. `id` label üçündür, `name` server üçün: çox vaxt ikisi də lazımdır.',
        en: 'the field is on the page and has a `2` in it, but without a `name` the browser did not send it. you don’t see an error either. `id` is for the label, `name` is for the server: most fields need both.',
      },
      Picture: LetterWithHole,
    },
  ],
}

const types: Part = {
  title: { az: 'hər cavaba öz xanası', en: 'the right field for each answer' },
  paragraphs: [
    {
      az: '`type` xananın növüdür. növ yazmasan, adi mətn xanası olur: `text`. düzgün növ yazanda brauzer işin bir hissəsini özü görür: telefonda uyğun klaviatura açır və dəyəri yoxlayır.',
      en: '`type` is the kind of field. if you don’t write one, you get a normal text field: `text`. with the right kind, the browser does part of the work: a phone shows a keyboard that fits, and the value gets checked.',
    },
    {
      az: '`password` yazdığını ekranda gizlədir. bu, yalnız yanındakı adam görməsin deyədir: yolda qorumur, onun üçün HTTPS lazımdır. tarix üçün `date`, fayl üçün `file` var. `radio` bir neçə cavabdan birini seçmək üçündür: eyni `name` onları bir qrup edir. `checkbox` isə ayrıca “hə” və ya “yox” deməkdir, seçilməsə, göndərilmir.',
      en: '`password` hides on the screen what you type. that only helps against the person next to you: it does not protect the password on its way, for that you need HTTPS. there is `date` for dates and `file` for files. `radio` is for choosing one of a few answers: the same `name` makes them one group. a `checkbox` is a separate yes or no, and it is not sent when it is not ticked.',
    },
    {
      az: 'server üçün isə hamısı mətndir: `glasses=2` ədəd yox, “2” yazısıdır.',
      en: 'for the server they are all text: `glasses=2` is not a number, it is the text “2”.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo sifariş vərəqini hazırlayır:', en: 'samo prepares the order slip:' },
  choices: [
    {
      label: same('`number`'),
      mood: 'calm',
      says: { az: 'bura rəqəm yazılır. “çoxlu” rəqəm deyil.', en: 'numbers go here. “lots” is not a number.' },
      example: sent('<form action="/orders" method="post">\n  <label for="glasses">glasses</label>\n  <input id="glasses" name="glasses"\n    type="number" value="2">\n  <button>send</button>\n</form>', 'POST /orders HTTP/1.1\nHost: localhost:4046\nContent-Type: application/x-www-form-urlencoded\n\nglasses=2'),
      meaning: {
        az: 'miqdar üçündür: say, yaş, çəki. telefon nömrəsi miqdar deyil, onu toplamırsan, onun üçün `tel` var. adi halda yalnız tam ədəd keçir, `2.5` keçmir.',
        en: 'it is for amounts: a count, an age, a weight. a phone number is not an amount, you never add it up, so there is `tel` for it. normally only whole numbers are allowed, and `2.5` is not.',
      },
      Picture: NumberField,
    },
    {
      label: same('`email`'),
      mood: 'happy',
      says: { az: '`@` işarəsini unutma, dostum!', en: 'don’t forget the `@`, my friend!' },
      example: sent('<form action="/orders" method="post">\n  <label for="mail">email</label>\n  <input id="mail" name="mail"\n    type="email" value="a@example.com">\n  <button>send</button>\n</form>', 'POST /orders HTTP/1.1\nHost: localhost:4046\nContent-Type: application/x-www-form-urlencoded\n\nmail=a%40example.com'),
      meaning: {
        az: 'yolda `@` işarəsi `%40` kimi yazılır, server onu geri çevirir. brauzer yalnız yazılışı yoxlayır: belə ünvanın həqiqətən olduğunu bilmir. onu bilmək üçün məktub göndərmək lazımdır.',
        en: 'on the way the `@` is written as `%40`, and the server turns it back. the browser checks only the form of the address: it does not know if it really exists. to find out, you have to send a mail.',
      },
      Picture: MailField,
    },
    {
      label: same('`radio`'),
      mood: 'smug',
      says: { az: 'çay, ya qəhvə? ikisi birdən olmaz!', en: 'tea or coffee? you can’t have both!' },
      example: sent('<form action="/orders" method="post">\n  <input id="tea" type="radio"\n    name="drink" value="tea" checked>\n  <label for="tea">tea</label>\n  <input id="coffee" type="radio"\n    name="drink" value="coffee">\n  <label for="coffee">coffee</label>\n  <button>send</button>\n</form>', 'POST /orders HTTP/1.1\nHost: localhost:4046\nContent-Type: application/x-www-form-urlencoded\n\ndrink=tea'),
      meaning: {
        az: 'bir neçə cavabdan birini seçmək üçündür. `name`-ləri eyni olanlar bir qrupdur, ona görə yalnız biri seçilə bilir. seçilənin `value`-su göndərilir. `checked` əvvəlcədən seçilmiş deməkdir.',
        en: 'it is for choosing one of a few answers. the ones with the same `name` are one group, so only one can be chosen. the `value` of the chosen one is sent. `checked` means it is chosen from the start.',
      },
      Picture: RadioFields,
    },
    {
      label: same('`checkbox`'),
      mood: 'loving',
      says: { az: 'limon da, qənd də. nə istəsən, seç!', en: 'lemon, sugar, both. tick what you like!' },
      example: sent('<form action="/orders" method="post">\n  <input id="lemon" type="checkbox"\n    name="lemon" checked>\n  <label for="lemon">lemon</label>\n  <input id="sugar" type="checkbox"\n    name="sugar">\n  <label for="sugar">sugar</label>\n  <button>send</button>\n</form>', 'POST /orders HTTP/1.1\nHost: localhost:4046\nContent-Type: application/x-www-form-urlencoded\n\nlemon=on'),
      meaning: {
        az: 'hər biri ayrıca “hə” və ya “yox”-dur. `value` yazmamışıq, ona görə seçilən `on` göndərir. seçilməyən isə heç nə göndərmir: `sugar=off` gəlmir. server `sugar` görmürsə, cavab “yox”-dur.',
        en: 'each one is a separate yes or no. we wrote no `value`, so a ticked one sends `on`. an empty one sends nothing: there is no `sugar=off`. if the server does not see `sugar`, the answer is no.',
      },
      Picture: CheckFields,
    },
  ],
}

const inBrowser: Part = {
  title: { az: 'brauzer göndərməmiş yoxlayır', en: 'the browser checks before it sends' },
  paragraphs: [
    {
      az: 'validasiya dəyərin qaydaya uyğun olub-olmadığını yoxlamaqdır. qaydaları attribute kimi yazırsan. biri pozulanda brauzer formanı göndərmir və xananın yanında səbəbini yazır.',
      en: 'validation means checking whether a value follows the rules. you write the rules as attributes. when one is broken, the browser does not send the form, and it writes the reason next to the field.',
    },
    {
      az: '`required`: boş qalmasın. `min` və `max`: ən kiçik və ən böyük ədəd. `minlength` və `maxlength`: mətnin uzunluğu. `pattern`: mətnin quruluşu.',
      en: '`required`: must not be empty. `min` and `max`: the smallest and the biggest number. `minlength` and `maxlength`: how long the text is. `pattern`: what the text is built like.',
    },
    {
      az: '`required` yazılmayan boş xana keçir, qalan qaydalar yalnız nəsə yazılanda işləyir. hansı xananın məcburi olduğunu səhifədə də yaz ki, adam əvvəlcədən bilsin.',
      en: 'an empty field without `required` is fine, the other rules only work when something is written. say on the page which fields are required, so that people know before they send.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran şübhəli formalar göndərir. kiçik səhifədə sən də “send” bas:', en: 'kamran sends suspicious forms. press “send” on the small page too:' },
  choices: [
    {
      label: same('`required`'),
      mood: 'smug',
      says: { az: 'adımı vermirəm. ...buraxmadı.', en: 'i won’t give my name. ...it won’t let me in.' },
      example: refused('<form>\n  <label for="name">name (required)</label>\n  <input id="name" name="name" required>\n  <button>send</button>\n</form>', 'Please fill out this field.'),
      meaning: {
        az: 'boş xana ilə forma getmir. mesajı brauzer özü yazır, ona görə səndə başqa sözlərlə və başqa dildə ola bilər. bir boşluq yazsan belə, xana dolu sayılır.',
        en: 'the form does not leave with an empty field. the browser writes the message itself, so yours may use other words and another language. even a single space counts as filled in.',
      },
      Picture: EmptyField,
    },
    {
      label: { az: '`min` və `max`', en: '`min` and `max`' },
      mood: 'shocked',
      says: { az: 'doqquz stəkan! şahidlər üçün idi...', en: 'nine glasses! they were for the witnesses...' },
      example: refused('<form>\n  <label for="glasses">glasses (1 to 6)</label>\n  <input id="glasses" name="glasses"\n    type="number" min="1" max="6" value="9">\n  <button>send</button>\n</form>', 'Value must be less than or equal to 6.'),
      meaning: {
        az: '9 altıdan böyükdür. indi 4 yaz və yenə bas: mesaj çıxmır, forma keçir. hüdudu label-də yazmışıq ki, adam səhv etməmiş bilsin.',
        en: '9 is more than 6. now write 4 and press again: there is no message, the form passes. the limits stand in the label, so people know them before they make a mistake.',
      },
      Picture: TooMany,
    },
    {
      label: same('`email`'),
      mood: 'calm',
      says: { az: 'ünvanım “tea”-dir. niyə gülürsən?', en: 'my address is “tea”. what’s so funny?' },
      example: refused('<form>\n  <label for="mail">email</label>\n  <input id="mail" name="mail"\n    type="email" value="tea">\n  <button>send</button>\n</form>', 'Please include an \'@\' in the email address. \'tea\' is missing an \'@\'.'),
      meaning: {
        az: '`type="email"` özü qaydadır: `@` yoxdursa, keçmir. amma `a@b` yazsan, keçər: brauzer üçün quruluşu düzdür.',
        en: '`type="email"` is a rule by itself: without an `@` it does not pass. but `a@b` would pass: for the browser it is built like an address.',
      },
      Picture: MailWithoutAt,
    },
    {
      label: same('`pattern`'),
      mood: 'furious',
      says: { az: 'kodun yarısını tapmışam, bu da azdır?!', en: 'i found half of the code, isn’t that enough?!' },
      example: refused('<form>\n  <label for="table">table code (4 digits)</label>\n  <input id="table" name="table"\n    pattern="[0-9]{4}" value="12">\n  <button>send</button>\n</form>', 'Please match the requested format.'),
      meaning: {
        az: '`[0-9]` “0-dan 9-a qədər bir rəqəm”, `{4}` isə “dörd dəfə” deməkdir. mesaj hansı format olduğunu demir, ona görə qaydanı label-də insan dilində yaz.',
        en: '`[0-9]` means “one digit from 0 to 9”, and `{4}` means “four times”. the message does not say which format, so write the rule in the label in human words.',
      },
      Picture: FourPlaces,
    },
  ],
}

const formStart = 'app.MapPost("/orders", async (HttpRequest request) =>\n{\n    var form = await request.ReadFormAsync();\n'

const onServer: Part = {
  title: { az: 'server yenə yoxlamalıdır', en: 'the server has to check again' },
  paragraphs: [
    {
      az: 'brauzerdəki yoxlama rahatlıq üçündür: səhv dərhal görünür, boş yerə sorğu getmir. qoruma isə deyil. HTML istifadəçinin kompüterindədir, onu dəyişmək olur. serverə sorğunu isə formasız da göndərmək olur.',
      en: 'the check in the browser is for comfort: people see a mistake at once, and no request is wasted. it is not protection. the HTML is on the user’s computer, where it can be changed. and a request can be sent without any form.',
    },
    {
      az: 'ona görə client-dən gələn heç nəyə inanma: server hər dəyəri özü yoxlayır. dəyər düz deyilsə, `400 Bad Request` və aydın səbəb qaytarır.',
      en: 'so trust nothing that comes from the client: the server checks every value itself. if a value is wrong, it answers `400 Bad Request` with a clear reason.',
    },
    {
      az: 'aşağıdakı C# kodunda `ReadFormAsync` body-dəki cütləri oxuyur, `form["glasses"]` birinin dəyərini verir. ox işarəsinin solunda göndərilən body, sağında serverin cavabıdır.',
      en: 'in the C# code below, `ReadFormAsync` reads the pairs from the body, and `form["glasses"]` gives the value of one of them. the body we sent stands left of the arrow, the answer of the server right of it.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz mətbəxdədir. mənfi beş stəkan gəlir:', en: 'nərgiz is in the kitchen. an order for minus five glasses comes in:' },
  choices: [
    {
      label: { az: 'formanın yanından', en: 'around the form' },
      mood: 'shocked',
      says: { az: 'qapıda yazılıb: 1-dən 6-ya. pəncərədən giriblər.', en: 'the door says 1 to 6. they used the window.' },
      example: terminal(teaServer, "curl -i -d 'drink=tea&glasses=-5' \\\n  http://localhost:4042/orders", 'HTTP/1.1 201 Created\nContent-Type: text/plain\n\nsaved: drink=tea&glasses=-5'),
      meaning: {
        az: '`curl` brauzer deyil: nə `<form>` gördü, nə `min="1"`. heç nə yoxlamayan bu server də mənfi beş stəkanı saxladı. (cavabdan `Date` kimi bir neçə header-i çıxarmışıq.)',
        en: '`curl` is not a browser: it saw no `<form>` and no `min="1"`. this server checks nothing, so it saved minus five glasses. (we left a few headers like `Date` out of the response.)',
      },
      Picture: AroundTheGate,
    },
    {
      label: { az: 'server inanır', en: 'the server believes it' },
      mood: 'furious',
      says: { az: 'mənfi beş? borclu qalmışam deməli?!', en: 'minus five? so now i owe them tea?!' },
      example: csharpFormServer(formStart + '    int glasses = int.Parse(\n        form["glasses"].ToString());\n    return "saved: " + glasses;\n});', ['glasses=2', 'glasses=-5', 'glasses=many'], 'glasses=2 -> 200 saved: 2\nglasses=-5 -> 200 saved: -5\nglasses=many -> 500 '),
      meaning: {
        az: '`-5` saxlanıldı. `many` isə `int.Parse`-ı partlatdı: 500, yəni “səhv serverdədir”. əslində isə səhvi göndərən edib və bunu ona demək lazımdır.',
        en: '`-5` was saved. and `many` made `int.Parse` throw: a 500, which means “the server is broken”. but the mistake is in what was sent, and the sender should hear that.',
      },
      Picture: Believes,
    },
    {
      label: { az: 'server yoxlayır', en: 'the server checks' },
      mood: 'smug',
      says: { az: 'dörd yüz. geri götür, düzgün yaz.', en: 'four hundred. take it back and write it properly.' },
      example: csharpFormServer(formStart + '    bool isNumber = int.TryParse(\n        form["glasses"], out int glasses);\n    if (!isNumber || glasses < 1 || glasses > 6)\n    {\n        return Results.Text(\n            "write a number from 1 to 6",\n            statusCode: 400);\n    }\n    return Results.Text("saved: " + glasses);\n});', ['glasses=2', 'glasses=-5', 'glasses=many', 'drink=tea'], 'glasses=2 -> 200 saved: 2\nglasses=-5 -> 400 write a number from 1 to 6\nglasses=many -> 400 write a number from 1 to 6\ndrink=tea -> 400 write a number from 1 to 6'),
      meaning: {
        az: '`int.TryParse` xəta atmır, `false` qaytarır. pis dəyərlərin hamısı, o cümlədən heç göndərilməyən `glasses`, 400 və aydın səbəb aldı. eyni qayda iki yerdədir: brauzerdə rahatlıq, serverdə qoruma üçün.',
        en: '`int.TryParse` does not throw, it returns `false`. every bad value got a 400 with a clear reason, even the `glasses` that was never sent. the same rule stands in two places: in the browser for comfort, on the server for protection.',
      },
      Picture: Checks,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'train-label', idea: 'labels',
    question: { az: '“seat” sözünə basanda xana seçilmir. niyə?', en: 'a click on the word “seat” does not choose the field. why?' },
    example: html('<label for="seat">seat</label>\n<input id="place" name="seat">'),
    options: [
      { az: '`for` ilə `id` eyni deyil', en: '`for` and `id` are not the same' },
      { az: '`id` ilə `name` eyni deyil', en: '`id` and `name` are not the same' },
      { az: 'xananın `placeholder`-i yoxdur', en: 'the field has no `placeholder`' },
      { az: 'xananın `type`-ı yazılmayıb', en: 'the field has no `type`' },
    ],
    explanation: {
      az: 'label `seat` adlı `id` axtarır, xananınkı isə `place`-dir. `id` ilə `name` fərqli ola bilər, onların işi də fərqlidir.',
      en: 'the label looks for an `id` called `seat`, but the field has `place`. `id` and `name` may be different, they have different jobs.',
    },
  },
  {
    kind: 'choice', id: 'train-body', idea: 'sending',
    question: { az: 'forma `post` ilə göndərilir. serverə hansı body gəlir?', en: 'the form is sent with `post`. which body does the server get?' },
    example: html('<form action="/tickets" method="post">\n  <input name="city" value="baku">\n  <input id="seat" value="12">\n  <button>buy</button>\n</form>'),
    options: [same('`city=baku`'), same('`city=baku&seat=12`'), same('`baku&12`'), same('`?city=baku`')],
    explanation: {
      az: 'oturacaq xanasının `id`-si var, `name`-i yoxdur, ona görə göndərilmir. `?` işarəsi isə `get` olanda ünvana yazılır.',
      en: 'the seat field has an `id` but no `name`, so it is not sent. and the `?` belongs in the address, when the method is `get`.',
    },
  },
  {
    kind: 'choice', id: 'train-search', idea: 'sending',
    question: { az: 'qatar axtarışı: nəticənin ünvanını dosta göndərmək istəyirsən. `method` nə olsun?', en: 'a search for trains: you want to send a friend the address of the result. which `method`?' },
    options: [
      { az: '`get`: axtarılan sözlər ünvanda qalır', en: '`get`: the search words stay in the address' },
      { az: '`post`: axtarılan sözlər body-də gedir', en: '`post`: the search words go into the body' },
      { az: 'fərqi yoxdur: ünvan hər ikisində eyni olur', en: 'no difference: both give the same address' },
    ],
    explanation: {
      az: 'axtarış heç nəyi dəyişmir və `get` ünvanında `?city=baku` görünür. `post` ilə sözlər body-də olar, ünvan isə axtarışsız qalar.',
      en: 'a search changes nothing, and with `get` the address shows `?city=baku`. with `post` the words would be in the body, and the address would know nothing about the search.',
    },
  },
  {
    kind: 'choice', id: 'train-class', idea: 'types',
    question: { az: 'sərnişin ya 1-ci, ya 2-ci klassı seçir, ikisini birdən yox. hansı xanalar?', en: 'a passenger takes first or second class, never both. which fields?' },
    options: [
      { az: 'eyni `name` ilə iki `radio`', en: 'two `radio` with the same `name`' },
      { az: 'fərqli `name` ilə iki `radio`', en: 'two `radio` with different names' },
      { az: 'eyni `name` ilə iki `checkbox`', en: 'two `checkbox` with the same `name`' },
      { az: 'fərqli `name` ilə iki `checkbox`', en: 'two `checkbox` with different names' },
    ],
    explanation: {
      az: '`radio`-lar `name` eyni olanda bir qrup olur və yalnız biri seçilir. `checkbox`-ların hər biri ayrıca seçilir.',
      en: '`radio` fields with the same `name` are one group, and only one can be chosen. every `checkbox` is ticked on its own.',
    },
  },
  {
    kind: 'choice', id: 'train-bike', idea: 'types',
    question: { az: '`<input type="checkbox" name="bike">` boş qalıb. server `bike` haqqında nə alır?', en: '`<input type="checkbox" name="bike">` is not ticked. what does the server get about `bike`?' },
    options: [
      { az: 'heç nə', en: 'nothing' },
      same('`bike=off`'), same('`bike=false`'), same('`bike=`'),
    ],
    explanation: {
      az: 'seçilməyən `checkbox` göndərilmir. server `bike` görmürsə, cavab “yox”-dur.',
      en: 'a `checkbox` without a tick is not sent. if the server does not see `bike`, the answer is no.',
    },
  },
  {
    kind: 'choice', id: 'train-empty', idea: 'inBrowser',
    question: { az: 'xana boşdur və “send” basılır. brauzer nə edir?', en: 'the field is empty and “send” is pressed. what does the browser do?' },
    example: html('<label for="age">age</label>\n<input id="age" name="age"\n  type="number" min="6" max="99">'),
    options: [
      { az: 'göndərir: boş xana üçün qayda yoxdur', en: 'sends it: there is no rule about empty fields' },
      { az: 'göndərmir: boş xana 6-dan kiçik sayılır', en: 'does not send it: empty counts as less than 6' },
      { az: 'göndərir və boş yerə özü 6 yazır', en: 'sends it and writes a 6 into the empty field' },
      { az: 'göndərmir: `number` xanası boş ola bilməz', en: 'does not send it: a `number` can’t be empty' },
    ],
    explanation: {
      az: 'boşluğu yalnız `required` buraxmır. `min` və `max` yalnız nəsə yazılanda yoxlanır.',
      en: 'only `required` stops an empty field. `min` and `max` are checked only when something is written.',
    },
  },
  {
    kind: 'choice', id: 'train-trust', idea: 'onServer',
    question: { az: 'formada `max="4"` var. server bir sorğuda 400 bilet ala bilər?', en: 'the form says `max="4"`. can the server still get a request for 400 tickets?' },
    options: [
      { az: 'hə, sorğunu formasız da göndərmək olur', en: 'yes, a request can be sent without the form' },
      { az: 'yox, brauzer belə sorğunu heç vaxt buraxmaz', en: 'no, the browser never lets such a request out' },
      { az: 'yox, server `max` attribute-unu özü oxuyur', en: 'no, the server reads the attribute `max` itself' },
      { az: 'hə, amma yalnız `get` ilə göndəriləndə', en: 'yes, but only when it is sent with `get`' },
    ],
    explanation: {
      az: '`curl` kimi proqram `<form>`-u görmür, səhifənin HTML-ini də dəyişmək olur. ona görə server özü yoxlamalıdır.',
      en: 'a program like `curl` never sees the `<form>`, and the HTML of a page can be changed. so the server has to check by itself.',
    },
  },
  {
    kind: 'choice', id: 'train-status', idea: 'onServer',
    question: { az: '`tickets=abc` gəldi. server nə qaytarmalıdır?', en: '`tickets=abc` arrives. what should the server answer?' },
    options: [
      { az: '400 və “1-dən 4-ə qədər rəqəm yaz”', en: '400 and “write a number from 1 to 4”' },
      { az: '500 və “serverdə nəsə pozuldu”', en: '500 and “something broke on the server”' },
      { az: '200 və “0 bilet saxlanıldı” yazısı', en: '200 and the text “saved: 0 tickets”' },
      { az: '404 və “belə səhifə tapılmadı”', en: '404 and “there is no such page”' },
    ],
    explanation: {
      az: 'səhv göndərilən dəyərdədir, bunu 400 deyir. mesaj da necə düzəltməyi izah etməlidir.',
      en: 'the mistake is in the value that was sent, and that is what 400 says. the message should also say how to fix it.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-get-post', idea: 'sending',
    question: { az: 'formada `get` ilə `post` nə ilə fərqlənir?', en: 'how do `get` and `post` differ in a form?' },
    options: [
      { az: '`get` dəyərləri ünvana yazır, `post` body-yə qoyur', en: '`get` writes the values into the address, `post` into the body' },
      { az: '`get` dəyərləri açıq göndərir, `post` onları şifrələyir', en: '`get` sends the values openly, `post` encrypts them' },
      { az: '`get` bir xana göndərir, `post` istənilən qədər', en: '`get` sends one field, `post` as many as you like' },
    ],
    explanation: { az: '`post` şifrələmir, yolda qoruyan HTTPS-dir.', en: '`post` does not encrypt anything, HTTPS protects the data on its way.' },
  },
  {
    kind: 'choice', id: 'k-twice', idea: 'onServer',
    question: { az: 'brauzer yoxlayırsa, server niyə yenə yoxlayır?', en: 'if the browser checks, why does the server check again?' },
    options: [
      { az: 'brauzerdəki yoxlamanın yanından keçmək asandır', en: 'the check in the browser is easy to get around' },
      { az: 'brauzer yalnız mətnləri yoxlaya bilir, ədədləri yox', en: 'the browser can check only texts, not numbers' },
      { az: 'server daha sürətlidir və səhvi tez göstərir', en: 'the server is faster and shows mistakes sooner' },
    ],
    explanation: { az: 'brauzerdə rahatlıq üçün, serverdə qoruma üçün.', en: 'in the browser for comfort, on the server for protection.' },
  },
  {
    kind: 'choice', id: 'k-placeholder', idea: 'labels',
    question: { az: '`placeholder` niyə `<label>`-i əvəz etmir?', en: 'why does a `placeholder` not replace a `<label>`?' },
    options: [
      { az: 'yazmağa başlayanda yoxa çıxır', en: 'it disappears when you start typing' },
      { az: 'dəyərlə birlikdə serverə göndərilir', en: 'it is sent to the server with the value' },
      { az: 'yalnız `email` xanasında işləyir', en: 'it works only in an `email` field' },
    ],
    explanation: { az: '`placeholder` nümunə üçündür, ad həmişə görünməlidir.', en: 'a `placeholder` is for an example, the name should always be visible.' },
  },
  {
    kind: 'choice', id: 'k-id-name', idea: 'sending',
    question: { az: 'xananın `id`-si və `name`-i nə üçündür?', en: 'what are the `id` and the `name` of a field for?' },
    options: [
      { az: '`id` label-i bağlayır, `name` serverə göndərilir', en: '`id` connects the label, `name` is sent to the server' },
      { az: '`id` serverə göndərilir, `name` ekranda görünür', en: '`id` is sent to the server, `name` is seen on the screen' },
      { az: '`id` və `name` eyni işi görür, biri bəs edir', en: '`id` and `name` do the same job, one is enough' },
    ],
    explanation: { az: '`name` olmayan xana göndərilmir.', en: 'a field without a `name` is not sent.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'forma xanaları `name=value` cütlərinə çevirib serverə göndərir. brauzerin yoxlaması istifadəçiyə kömək edir, qoruyan isə serverin yoxlamasıdır.',
    en: 'a form turns its fields into pairs `name=value` and sends them to the server. the check in the browser helps the user, the check on the server protects you.',
  },
  opening,
  parts: [labels, sending, types, inBrowser, onServer],
  mistakes: [
    {
      title: { az: 'şifrəni `get` ilə göndərmək', en: 'sending a password with `get`' },
      wrong: sent('<form action="/login">\n  <label for="a">password</label>\n  <input id="a" name="password"\n    type="password" value="mint">\n  <button>send</button>\n</form>', 'GET /login?password=mint HTTP/1.1\nHost: localhost:4046'),
      right: sent('<form action="/login" method="post">\n  <label for="b">password</label>\n  <input id="b" name="password"\n    type="password" value="mint">\n  <button>send</button>\n</form>', 'POST /login HTTP/1.1\nHost: localhost:4046\nContent-Type: application/x-www-form-urlencoded\n\npassword=mint'),
      why: {
        az: 'ekranda nöqtələr var, ünvanda isə `mint` açıq yazılıb: brauzerin tarixçəsində də, serverin log-unda da qala bilər. `post` yaz və səhifəni HTTPS ilə aç, çünki body-dəki şifrəni də yolda yalnız HTTPS gizlədir.',
        en: 'the screen shows dots, but the address says `mint` openly: it can stay in the history of the browser and in the log of the server. write `post`, and serve the page over HTTPS, because only HTTPS hides the password in the body on its way.',
      },
    },
    {
      title: { az: '`radio`-ların adı fərqlidir', en: '`radio` fields with different names' },
      wrong: page('<form>\n  <input id="t1" type="radio" name="tea">\n  <label for="t1">tea</label>\n  <input id="c1" type="radio" name="coffee">\n  <label for="c1">coffee</label>\n</form>'),
      right: page('<form>\n  <input id="t2" type="radio"\n    name="drink" value="tea">\n  <label for="t2">tea</label>\n  <input id="c2" type="radio"\n    name="drink" value="coffee">\n  <label for="c2">coffee</label>\n</form>'),
      why: {
        az: 'hər iki səhifədə ikisini də seçməyə çalış. adlar fərqli olanda hərəsi ayrı qrupdur və ikisi birdən seçilir. qrupu `name` yaradır.',
        en: 'try to choose both on each of the two pages. with different names each one is its own group, and both can be chosen. it is the `name` that makes a group.',
      },
    },
    {
      title: { az: 'hər düymə göndərir', en: 'every button sends' },
      wrong: html('<form action="/orders" method="post">\n  <button>show the menu</button>\n  <button>send</button>\n</form>'),
      right: html('<form action="/orders" method="post">\n  <button type="button">show the menu</button>\n  <button>send</button>\n</form>'),
      why: {
        az: 'formadakı `<button>` özü-özünə `type="submit"` sayılır, yəni göndərir. menyunu açmaq istəyən adam yarımçıq sifariş göndərər. başqa iş görən düyməyə `type="button"` yaz.',
        en: 'a `<button>` in a form counts as `type="submit"`, which means it sends. somebody who only wants to see the menu would send half an order. write `type="button"` on a button with another job.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`<label for>` = xananın `id`-si', en: '`<label for>` = the `id` of the field' },
      { az: '`name` olmayan xana göndərilmir', en: 'a field without a `name` is not sent' },
      { az: '`get` ünvana yazır, `post` body-yə', en: '`get` writes into the address, `post` into the body' },
      { az: '`radio`: biri. `checkbox`: hər biri ayrıca', en: '`radio`: one of them. `checkbox`: each on its own' },
      { az: '`required`, `min`, `max`, `pattern`: brauzerin yoxlaması', en: '`required`, `min`, `max`, `pattern`: checks in the browser' },
      { az: 'server hər dəyəri yenə yoxlayır, pisdirsə, 400', en: 'the server checks every value again, and answers 400 if it is wrong' },
    ],
    example: html('<form action="/orders" method="post">\n  <label for="glasses">glasses (1 to 6)</label>\n  <input id="glasses" name="glasses"\n    type="number" min="1" max="6" required>\n  <button>send</button>\n</form>'),
  },
  game: {
    kind: 'bug',
    task: {
      az: 'xəzri `lemon` seçir, `glasses` xanasına 3 yazır və göndərir. serverə yalnız `drink=tea&lemon=on` gəlir. hansı sətir günahkardır?',
      en: 'xəzri ticks `lemon`, writes a 3 into `glasses` and sends the form. the server gets only `drink=tea&lemon=on`. which line is to blame?',
    },
    example: html('<form action="/orders" method="post">\n  <label for="drink">drink</label>\n  <input id="drink" name="drink" value="tea">\n  <label for="glasses">glasses</label>\n  <input id="glasses" type="number" min="1">\n  <label for="lemon">lemon</label>\n  <input id="lemon" name="lemon" type="checkbox">\n  <button>send</button>\n</form>'),
    bugLine: 5,
    explanation: {
      az: 'bu xananın `id`-si var, `name`-i yoxdur. label işləyir, 3 də yazılır, amma brauzer adsız dəyəri göndərmir.',
      en: 'this field has an `id` but no `name`. the label works and you can write a 3, but the browser does not send a value without a name.',
    },
    fixed: html('<label for="glasses">glasses</label>\n<input id="glasses" name="glasses"\n  type="number" min="1">'),
  },
  quiz,
  kamran,
  links: [
    { title: 'MDN: your first form', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Your_first_form' },
    { title: 'MDN: sending form data', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Sending_and_retrieving_form_data' },
    { title: 'MDN: input types', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/HTML5_input_types' },
    { title: 'MDN: form validation', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation' },
    { title: 'W3C: labels', url: 'https://www.w3.org/WAI/tutorials/forms/labels/' },
    { title: 'the HTML standard: forms', url: 'https://html.spec.whatwg.org/multipage/forms.html' },
  ],
}
