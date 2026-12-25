import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  AddressBar, AllOfThem, BigStranger, ByClass, Clicked, CountsDown, CrossedOutProps, FallenLeaf, FirstOne, KeptInTheJar, LaterThanAll,
  NewClass, NewLeaf, NewText, NobodyFound, OnlyLetters, OwnHtml, RunsTheirCode, Submitted, Typed,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const js = (code: string, prints: string) => ({ language: 'javascript', code, prints }) satisfies Example
const html = (code: string): Example => ({ language: 'html', code })
// A small page whose scripts really run. `before` is folded under "the whole file".
const page = (code: string, before?: string): Example => ({ language: 'html', before, code, runsPage: true })
// The same, but the card shows only the lines inside <script>. `firstLines` are JavaScript, and folded too.
const script = (code: string, before: string, firstLines = ''): Example => ({
  language: 'javascript', before: before + '<script>\n' + firstLines, code, after: '\n</script>', runsPage: true,
})
// The small page has no address and no memory, so these lines come from Chrome and a page on our own server.
const inChrome = (code: string, prints: string, outputTitle: LocalizedText): Example => ({ language: 'html', code, prints, outputTitle })

const opening: Scene = {
  cast: { left: 'noxud', behind: 'nergiz', right: 'lale' },
  Props: CrossedOutProps,
  shots: [
    {
      seconds: 2, speaker: 'lale', moods: { lale: 'crying', nergiz: 'calm', noxud: 'smug' },
      text: { az: 'tort bitdi. menyudan çıxarın.', en: 'we’re out of cake. take it off the menu.' },
    },
    {
      seconds: 2.2, speaker: 'nergiz', moods: { nergiz: 'sleepy', lale: 'calm', noxud: 'calm' },
      text: { az: 'yaxşı. bütün menyunu yenidən yazıram.', en: 'fine. i’ll write the whole menu again.' },
    },
    {
      seconds: 2, speaker: 'lale', moods: { lale: 'shocked', nergiz: 'calm', noxud: 'calm' },
      text: { az: 'bir söz üçün? qonaqlar gözləyir!', en: 'for one word? the guests are waiting!' },
    },
    {
      seconds: 2, speaker: 'noxud', moods: { noxud: 'smug', nergiz: 'shocked', lale: 'calm' },
      text: { az: 'çəkilin! bir xətt çəkdim, vəssalam.', en: 'step aside! one line, and that’s it.' },
    },
    {
      seconds: 2.2, speaker: 'nergiz', moods: { nergiz: 'happy', noxud: 'smug', lale: 'loving' },
      text: { az: 'səhifə açıqdır, söz isə dəyişdi!', en: 'the page is open, and a word has changed!' },
    },
  ],
}

const menuHtml = '<h1>menu</h1>\n<ul id="menu">\n  <li>tea</li>\n  <li class="sold">cake</li>\n  <li>jam</li>\n</ul>\n'

const finding: Part = {
  title: { az: 'səhifə ağacdır: elementi tapmaq', en: 'a page is a tree: finding an element' },
  paragraphs: [
    {
      az: 'brauzerin HTML-dən yaddaşda qurduğu ağacı, DOM-u tanıyırsan. JavaScript üçün bu ağac `document` adlı obyektdir. onu dəyişəndə ekrandakı səhifə də dərhal dəyişir, serverdəki HTML faylı isə olduğu kimi qalır.',
      en: 'you know the DOM, the tree that the browser builds in memory from HTML. for JavaScript this tree is an object called `document`. when you change it, the page on the screen changes at once, while the HTML file on the server stays as it was.',
    },
    {
      az: 'dəyişmək üçün əvvəl elementi tapmaq lazımdır. `document.querySelector(...)` CSS selector-u ilə axtarır: `li`, `.sold`, `#menu`. birinci uyğun elementi verir, tapmasa, `null`. `querySelectorAll(...)` isə uyğun gələnlərin hamısını siyahı kimi verir. köhnə `document.getElementById("menu")` da çox işlənir, orada `#` yazılmır.',
      en: 'before you can change an element, you have to find it. `document.querySelector(...)` searches with a CSS selector: `li`, `.sold`, `#menu`. it gives you the first element that fits, or `null` if there is none. `querySelectorAll(...)` gives you all that fit, as a list. the older `document.getElementById("menu")` is common too, and there you write no `#`.',
    },
    {
      az: 'ağacda qonşulara da keçmək olur: `parentElement` parent-i, `children` child-ları verir.',
      en: 'you can also move around in the tree: `parentElement` gives you the parent, and `children` the children.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə menyuda element axtarır. tapılanı sarı edirik:', en: 'lalə looks for elements in the menu. we make what we find yellow:' },
  choices: [
    {
      label: same('`querySelector("li")`'),
      mood: 'happy',
      says: { az: 'birincini tapdım, dayandım. çay!', en: 'found the first one and stopped. tea!' },
      example: page(menuHtml + '<script>\nconst first = document.querySelector("li");\nfirst.style.background = "gold";\nconsole.log(first);\n</script>'),
      meaning: {
        az: 'üç `<li>` var, `querySelector` isə yalnız birincini verdi. `first` elementin özüdür: `first.style.background` ona CSS-dəki `background` kimi rəng verir. konsol elementi HTML kimi göstərir.',
        en: 'there are three `<li>`, but `querySelector` gave only the first one. `first` is the element itself: `first.style.background` colours it like `background` in CSS. the console shows an element as HTML.',
      },
      Picture: FirstOne,
    },
    {
      label: { az: '`.sold` və parent-i', en: '`.sold` and its parent' },
      mood: 'calm',
      says: { az: 'satılıb. bəs kimin siyahısındadır?', en: 'sold out. and whose list is it on?' },
      example: script('const sold = document.querySelector(".sold");\nsold.style.background = "gold";\nconsole.log(sold.textContent);\nconsole.log(sold.parentElement.id);', menuHtml),
      meaning: {
        az: '`.sold` class-ı `sold` olan elementi axtarır. `textContent` elementin içindəki mətndir. `parentElement` bir pillə yuxarı, `<ul id="menu">` elementinə qalxdı.',
        en: '`.sold` looks for an element with the class `sold`. `textContent` is the text inside an element. `parentElement` went one step up, to `<ul id="menu">`.',
      },
      Picture: ByClass,
    },
    {
      label: same('`querySelectorAll("li")`'),
      mood: 'loving',
      says: { az: 'hamınız gəlin! heç kim qalmasın!', en: 'come here, all of you! nobody stays behind!' },
      example: script('const items = document.querySelectorAll("li");\nconsole.log(items.length);\nfor (const item of items) {\n  item.style.background = "gold";\n}', menuHtml),
      meaning: {
        az: 'nəticə element yox, elementlərin siyahısıdır. ona görə hər birinə `for...of` ilə ayrıca çatırıq. heç nə tapılmasaydı, `null` yox, boş siyahı gələrdi.',
        en: 'the result is a list of elements, not an element. so we go to each one with `for...of`. if nothing had been found, it would be an empty list and not `null`.',
      },
      Picture: AllOfThem,
    },
    {
      label: { az: 'olmayan element', en: 'an element that isn’t there' },
      mood: 'shocked',
      says: { az: 'pitsa? menyuda belə söz yoxdur!', en: 'pizza? there is no such word on the menu!' },
      example: script('const pizza = document.querySelector("#pizza");\nconsole.log(pizza);\nconsole.log(pizza.textContent);', menuHtml),
      meaning: {
        az: 'tapmamaq özü xəta deyil, `null` gəlir. xəta növbəti sətirdə, `null`-dan `textContent` istəyəndə çıxır. bunu görəndə iki şeyi yoxla: selector düz yazılıbmı və element o anda artıq səhifədə varmı. (mesajın mətni brauzerdən asılıdır.)',
        en: 'not finding anything is no error, you get `null`. the error comes in the next line, when we ask `null` for its `textContent`. when you see it, check two things: is the selector right, and is the element already on the page at that moment? (the wording depends on the browser.)',
      },
      Picture: NobodyFound,
    },
  ],
}

const changing: Part = {
  title: { az: 'dəyişmək, əlavə etmək, silmək', en: 'changing, adding, removing' },
  paragraphs: [
    {
      az: '`textContent`-ə yeni mətn yazsan, elementin içindəkilər onunla əvəz olunur. attribute-lar da əlçatandır: `link.href`, `picture.alt`, `<input>` üçün `input.value`.',
      en: 'when you write a new text into `textContent`, it replaces what was inside the element. attributes are within reach too: `link.href`, `picture.alt`, and `input.value` for an `<input>`.',
    },
    {
      az: 'görünüşü CSS-də saxla, JavaScript isə yalnız class-ı dəyişsin: `classList.add("sold")` əlavə edir, `remove` götürür, `toggle` varsa götürür, yoxdursa əlavə edir.',
      en: 'keep the looks in CSS and let JavaScript change only the class: `classList.add("sold")` adds it, `remove` takes it away, and `toggle` takes it away if it is there and adds it if it isn’t.',
    },
    {
      az: 'yeni element iki addımla yaranır: `document.createElement("li")` onu yaddaşda yaradır, `list.append(item)` isə ağaca bağlayır. ikinci addım olmasa, səhifədə heç nə görünmür. `item.remove()` elementi ağacdan çıxarır.',
      en: 'a new element takes two steps: `document.createElement("li")` makes it in memory, and `list.append(item)` ties it to the tree. without the second step, nothing appears on the page. `item.remove()` takes an element out of the tree.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz menyunu açıq səhifədə düzəldir:', en: 'nərgiz corrects the menu while the page is open:' },
  choices: [
    {
      label: { az: 'mətni dəyiş', en: 'change the text' },
      mood: 'smug',
      says: { az: 'bahalaşdı. etiraz olmasın.', en: 'the price went up. no complaints.' },
      example: page('<p>tea: <strong>2 manat</strong></p>\n<script>\nconst price = document.querySelector("strong");\nconsole.log(price.textContent);\nprice.textContent = "3 manat";\nconsole.log(price.textContent);\n</script>'),
      meaning: {
        az: 'HTML-də `2 manat` yazılıb, səhifədə isə `3 manat` görünür. skript elə tez işlədi ki, köhnə qiyməti görmədin. konsol hər ikisini göstərir. səhifəni yeniləsən, brauzer yenə fayldan başlayır.',
        en: 'the HTML says `2 manat`, but the page shows `3 manat`. the script was so quick that you did not see the old price. the console shows both. when you reload a page, the browser starts from the file again.',
      },
      Picture: NewText,
    },
    {
      label: same('`classList`'),
      mood: 'calm',
      says: { az: 'xətt çəkildi. mübahisə bitdi.', en: 'crossed out. end of discussion.' },
      example: page('<style>\n  .sold { text-decoration: line-through; }\n</style>\n<ul>\n  <li>tea</li>\n  <li id="cake">cake</li>\n</ul>\n<script>\nconst cake = document.querySelector("#cake");\ncake.classList.add("sold");\nconsole.log(cake);\n</script>'),
      meaning: {
        az: 'JavaScript yalnız “tort satılıb” dedi. bunun necə görünməsini, yəni üstündən çəkilən xətti CSS həll edir. sabah görünüşü dəyişsən, JavaScript-ə toxunmayacaqsan.',
        en: 'JavaScript only said “the cake is sold out”. how that looks, with a line through it, is up to the CSS. if you change the looks tomorrow, you won’t have to touch the JavaScript.',
      },
      Picture: NewClass,
    },
    {
      label: { az: 'yeni element', en: 'a new element' },
      mood: 'happy',
      says: { az: 'mürəbbə gəldi! siyahıda yer verin.', en: 'the jam is here! make room on the list.' },
      example: page('<ul>\n  <li>tea</li>\n  <li>cake</li>\n</ul>\n<script>\nconst list = document.querySelector("ul");\nconst item = document.createElement("li");\nitem.textContent = "jam";\nlist.append(item);\nconsole.log(list.children.length);\n</script>'),
      meaning: {
        az: 'HTML-də iki `<li>` var, səhifədə üç. `append` axıra əlavə edir, `prepend` isə əvvələ.',
        en: 'the HTML has two `<li>`, the page has three. `append` adds at the end, and `prepend` at the start.',
      },
      Picture: NewLeaf,
    },
    {
      label: same('`remove()`'),
      mood: 'crying',
      says: { az: 'tort... sən yaxşı tort idin.', en: 'cake... you were a good cake.' },
      example: page('<ul>\n  <li>tea</li>\n  <li id="cake">cake</li>\n  <li>jam</li>\n</ul>\n<script>\nconst cake = document.querySelector("#cake");\ncake.remove();\nconsole.log(document.querySelector("#cake"));\n</script>'),
      meaning: {
        az: 'element ağacdan çıxdı, ona görə onu axtaranda `null` gəldi. `display: none` belə deyildi: orada element DOM-da qalır, yalnız görünmür.',
        en: 'the element left the tree, so a search for it gives `null`. `display: none` was different: there the element stays in the DOM and is only not shown.',
      },
      Picture: FallenLeaf,
    },
  ],
}

const events: Part = {
  title: { az: 'hadisələr: basanda, yazanda, göndərəndə', en: 'events: a click, a letter, a form' },
  paragraphs: [
    {
      az: 'istifadəçi nəsə edəndə brauzer hadisə (event) göndərir: `click`, `input`, `submit`. `button.addEventListener("click", pour)` “bu düymə basılanda `pour` funksiyasını çağır” deməkdir. funksiyanı biz yazırıq, çağıran isə brauzerdir. əvvəlki dərsdəki callback budur, ona görə mötərizə qoymuruq.',
      en: 'when the user does something, the browser sends an event: `click`, `input`, `submit`. `button.addEventListener("click", pour)` means “when this button is clicked, call the function `pour`”. we write the function, but the browser calls it. it is a callback, like in the last lesson, so there are no brackets after its name.',
    },
    {
      az: 'brauzer funksiyaya hadisə haqqında obyekt də verir, adını adətən `event` qoyurlar: `event.target` hadisənin baş verdiyi elementdir.',
      en: 'the browser also hands the function an object about the event, and people usually call it `event`: `event.target` is the element where it happened.',
    },
    {
      az: 'bəzi hadisələrin arxasınca brauzer öz işini görür: formanı göndərib səhifəni yenidən yükləyir, link-lə başqa səhifəyə keçir. `event.preventDefault()` “bunu etmə, özüm həll edirəm” deməkdir.',
      en: 'after some events the browser does a job of its own: it sends a form and loads the page again, or follows a link. `event.preventDefault()` means “don’t do that, i’ll take care of it”.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'bu balaca səhifələr əsldir. bas və yaz, noxud da baxsın:', en: 'these small pages are real. click and type, noxud is watching:' },
  choices: [
    {
      label: same('`click`'),
      mood: 'happy',
      says: { az: 'bas! bir də bas! mən sayıram!', en: 'click! click again! i’m counting!' },
      example: page('<button>pour tea</button>\n<p>glasses: 0</p>\n<script>\nconst button = document.querySelector("button");\nconst total = document.querySelector("p");\nlet glasses = 0;\n\nbutton.addEventListener("click", () => {\n  glasses = glasses + 1;\n  total.textContent = `glasses: ${glasses}`;\n});\n</script>'),
      meaning: {
        az: '`pour tea` düyməsini bas. skript bir dəfə işlədi və funksiyanı brauzerə tapşırdı. hər basanda yalnız o funksiya yenidən çağırılır. say `glasses` dəyişənindədir, səhifə isə onu göstərir.',
        en: 'click the button `pour tea`. the script ran once and left the function with the browser. each click calls only that function again. the count lives in the variable `glasses`, and the page shows it.',
      },
      Picture: Clicked,
    },
    {
      label: same('`input`'),
      mood: 'smug',
      says: { az: 'hələ yazırsan, hesab isə hazırdır!', en: 'you’re still typing, and the bill is done!' },
      example: page('<label>glasses\n  <input type="number" value="1"></label>\n<p>2 manat</p>\n<script>\nconst input = document.querySelector("input");\nconst bill = document.querySelector("p");\n\ninput.addEventListener("input", () => {\n  const glasses = Number(input.value);\n  bill.textContent = `${glasses * 2} manat`;\n});\n</script>'),
      meaning: {
        az: '`input` hadisəsi istifadəçi dəyəri hər dəyişəndə gəlir, `change` isə istifadəçi xanadan çıxanda. `input.value` ədəd xanasında də mətndir, ona görə `Number(...)` ilə çevirdik.',
        en: 'the event `input` comes every time the user changes the value, `change` only when the user leaves the field. `input.value` is text even in a number field, so we converted it with `Number(...)`.',
      },
      Picture: Typed,
    },
    {
      label: same('`submit`'),
      mood: 'loving',
      says: { az: 'adını yaz! Enter də olar.', en: 'write your name! Enter works too.' },
      example: script('const form = document.querySelector("form");\nconst input = document.querySelector("input");\nconst list = document.querySelector("ul");\n\nform.addEventListener("submit", (event) => {\n  event.preventDefault();\n  const guest = document.createElement("li");\n  guest.textContent = input.value;\n  list.append(guest);\n  input.value = "";\n});', '<form>\n  <label>guest <input required></label>\n  <button>add</button>\n</form>\n<ul></ul>\n'),
      meaning: {
        az: 'hadisəni düymədə yox, formada dinləyirik: `submit` düymə ilə də, Enter ilə də işləyir və `required` yoxlamasından sonra gəlir. `preventDefault()` olmasaydı, brauzer formanı göndərib səhifəni yenidən açardı, əlavə etdiyimiz ad da bir anda yox olardı.',
        en: 'we listen on the form and not on the button: `submit` works with the button and with Enter, and it comes after the `required` check. without `preventDefault()`, the browser would send the form and open the page again, and the name we added would be gone in a moment.',
      },
      Picture: Submitted,
    },
  ],
}

const reviewPage = '<p>tea: <strong>2 manat</strong></p>\n<p id="review"></p>\n'
const stranger = '// a guest typed this\nconst text = `<img src="x" onerror="\n  document.querySelector(\'strong\')\n    .textContent = \'free!\'">`;\n\nconst review = document.querySelector("#review");\n'

const strangers: Part = {
  title: { az: '`innerHTML` və yad adamın mətni', en: '`innerHTML` and a stranger’s text' },
  paragraphs: [
    {
      az: '`textContent` nə versən, mətn kimi göstərir. `innerHTML` isə mətni HTML kimi oxuyur: tag-lar elementə çevrilir. öz yazdığın sabit HTML üçün bu işləyir.',
      en: '`textContent` shows whatever you give it as text. `innerHTML` reads the text as HTML: tags become elements. for fixed HTML that you wrote yourself, that works.',
    },
    {
      az: 'təhlükə mətn başqasından gələndə başlayır: rəy, istifadəçi adı, axtarış sözü, serverdən gələn cavab. yad adam ora tag yaza bilər, tag-la birlikdə isə öz JavaScript kodunu. o kod sənin səhifəndə, səhifəni açan hər kəsin brauzerində işləyər. buna XSS (cross-site scripting) deyilir.',
      en: 'the danger starts when the text comes from somebody else: a review, a user name, a search word, an answer from a server. a stranger can write tags in it, and with the tags their own JavaScript. that code would run on your page, in the browser of everybody who opens it. this is called XSS (cross-site scripting).',
    },
    {
      az: 'qayda budur: başqasının mətni üçün `textContent`, element lazımdırsa, `createElement`. hücumun bütün hekayəsi “web təhlükəsizliyinin əsasları” dərsindədir.',
      en: 'the rule is short: `textContent` for other people’s text, and `createElement` when you need an element. the full story of this attack is in the lesson “web security essentials”.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran rəy kitabına yazır. səhifə ona nə qədər inansın?', en: 'kamran writes in the guest book. how much should the page trust that?' },
  choices: [
    {
      label: { az: 'öz HTML-imiz', en: 'our own HTML' },
      mood: 'calm',
      says: { az: 'bunu evin sahibi yazıb. şübhə yoxdur.', en: 'the owner wrote this. no suspects here.' },
      example: script('const review = document.querySelector("#review");\nreview.innerHTML = "tea is <em>hot</em>";\nconsole.log(review.children.length);', reviewPage),
      meaning: {
        az: 'mətni proqramçı özü yazıb, içində yad heç nə yoxdur. `<em>` element oldu və səhifədə maili göründü, `children.length` də 1-dir.',
        en: 'the programmer wrote this text, and nothing in it comes from a stranger. the `<em>` became an element and is shown slanted, and `children.length` is 1.',
      },
      Picture: OwnHtml,
    },
    {
      label: { az: 'rəydə başlıq', en: 'a heading in a review' },
      mood: 'smug',
      says: { az: 'balaca bir rəy yazdım. lap balaca.', en: 'i left a small review. very small.' },
      example: script('// a guest typed this\nconst text = "<h1>we are CLOSED</h1>";\n\nconst review = document.querySelector("#review");\nreview.innerHTML = text;', reviewPage),
      meaning: {
        az: 'qonaq mətn yazmalı idi, səhifəyə isə böyük başlıq qoydu. hələ kod yoxdur, amma səhifə artıq onun dediyini deyir.',
        en: 'a guest was supposed to write a text and put a big heading on the page. there is no code in it yet, but the page already says what they want it to say.',
      },
      Picture: BigStranger,
    },
    {
      label: { az: 'rəydə kod', en: 'code in a review' },
      mood: 'happy',
      says: { az: 'çay pulsuz oldu! qəribə təsadüfdür.', en: 'the tea is free now! what a coincidence.' },
      example: script(stranger + 'review.innerHTML = text;', reviewPage),
      meaning: {
        az: 'qiymətə bax: `free!`. `x` adlı şəkil yoxdur, `onerror` isə “şəkil yüklənməsə, bu kodu işə sal” deməkdir. qonağın kodu bizim səhifədə işlədi. həmin kod parolu soruşan saxta forma da çəkə bilərdi. (`innerHTML` ilə yazılan `<script>` işə düşmür, amma gördüyün kimi, bu qorunmaq deyil.)',
        en: 'look at the price: `free!`. there is no picture called `x`, and `onerror` means “if the picture does not load, run this code”. the guest’s code ran on our page. it could just as well have drawn a fake form that asks for a password. (`innerHTML` does not run a `<script>`, but as you see, that is no protection.)',
      },
      Picture: RunsTheirCode,
    },
    {
      label: same('`textContent`'),
      mood: 'crying',
      says: { az: 'hiyləmi olduğu kimi çap etdilər...', en: 'they printed my trick, letter by letter...' },
      example: script(stranger + 'review.textContent = text;', reviewPage),
      meaning: {
        az: 'eyni mətn, amma indi yalnız hərflərdir: element yaranmadı, kod işləmədi, qiymət yerindədir. yalnız bir sözü dəyişdik.',
        en: 'the same text, but now it is only letters: no element was made, no code ran, and the price is still right. we changed just one word.',
      },
      Picture: OnlyLetters,
    },
  ],
}

const seenInChrome: LocalizedText = { az: 'Chrome-un konsolu', en: 'the console of Chrome' }

const windowPart: Part = {
  title: { az: '`window`: səhifənin ətrafı (BOM)', en: '`window`: what is around the page (BOM)' },
  paragraphs: [
    {
      az: '`window` səhifənin açıq olduğu brauzer vərəqidir. `document` də onun içindədir, yalnız `window.` hissəsini adətən yazmırıq. səhifənin özü DOM-dur, onun ətrafındakılara isə BOM (Browser Object Model) deyirlər. bu, standartın adı deyil, proqramçılar belə deyir.',
      en: '`window` is the browser tab that the page is open in. `document` is inside it too, we just don’t write the `window.` in front. the page itself is the DOM, and the things around it are often called the BOM (Browser Object Model). it is a word people use, not the name of a standard.',
    },
    {
      az: '`location` səhifənin ünvanıdır, ona yeni ünvan yazsan, brauzer ora keçir. `history.back()` geri düyməsi kimidir. `navigator.language` istifadəçinin seçdiyi dildir. `localStorage` isə balaca mətnləri brauzerdə saxlayır, vərəq bağlananda da itmir.',
      en: '`location` is the address of the page, and when you give it a new one, the browser goes there. `history.back()` is like the back button. `navigator.language` is the language the user prefers. and `localStorage` keeps small texts in the browser, even after the tab is closed.',
    },
    {
      az: '`setTimeout(ring, 1000)` funksiyanı ən azı 1000 millisaniyə sonra bir dəfə çağırır, `setInterval` isə hər dəfə bu qədər fasilə ilə təkrar-təkrar, sən `clearInterval` deyənə qədər. kod gözləmir, növbəti sətrə keçir.',
      en: '`setTimeout(ring, 1000)` calls the function once, after at least 1000 milliseconds. `setInterval` calls it again and again with that pause, until you say `clearInterval`. the code does not wait, it goes on with the next line.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo qaynayır və ətrafına baxır:', en: 'samo is boiling and looks around:' },
  choices: [
    {
      label: same('`setTimeout`'),
      mood: 'happy',
      says: { az: 'siz işləyin, qaynayanda fit çalaram!', en: 'go on working, i’ll whistle when i boil!' },
      example: page('<h2>samo</h2>\n<script>\nconst sign = document.querySelector("h2");\nconsole.log("boiling");\n\nsetTimeout(() => {\n  sign.textContent = "the tea is ready!";\n  console.log("whistle");\n}, 2000);\n\nconsole.log("serve");\n</script>'),
      meaning: {
        az: '`serve` sözü `whistle`-dan əvvəl yazıldı, kodda ondan aşağıda olsa da. brauzer funksiyanı yadında saxladı, 2 saniyədən sonra çağırdı, bu arada səhifə donmadı. C#-dakı `Thread.Sleep` ilə qarışdırma.',
        en: '`serve` was printed before `whistle`, although it stands below it in the code. the browser remembered the function and called it after 2 seconds, and the page did not freeze meanwhile. don’t mix it up with `Thread.Sleep` in C#.',
      },
      Picture: LaterThanAll,
    },
    {
      label: same('`setInterval`'),
      mood: 'smug',
      says: { az: 'üç, iki, bir... dayanmağı da bacarıram.', en: 'three, two, one... and i know when to stop.' },
      example: script('let left = 3;\n\nbutton.addEventListener("click", () => {\n  button.disabled = true;\n  const timer = setInterval(() => {\n    left = left - 1;\n    sign.textContent = left;\n    if (left === 0) {\n      clearInterval(timer);\n    }\n  }, 1000);\n});', '<button>start</button>\n<p>3</p>\n', 'const button = document.querySelector("button");\nconst sign = document.querySelector("p");\n\n'),
      meaning: {
        az: '`start` düyməsini bas. (`button` və `sign` “bütün fayl”-da tapılıb.) `setInterval` taymerin nömrəsini qaytarır, `clearInterval` bu nömrə ilə onu dayandırır. onsuz sayğac -1, -2 deyə davam edərdi. `disabled` isə ikinci basışın ikinci taymer başlatmasına imkan vermir.',
        en: 'click `start`. (`button` and `sign` are found in “the whole file”.) `setInterval` returns the number of the timer, and `clearInterval` stops it with that number. without it, the count would go on with -1 and -2. and `disabled` keeps a second click from starting a second timer.',
      },
      Picture: CountsDown,
    },
    {
      label: same('`location`'),
      mood: 'calm',
      says: { az: 'ünvanımı bilirəm. dördüncü masa.', en: 'i know where i am. table four.' },
      example: inChrome('<script>\nconsole.log(location.href);\nconsole.log(location.pathname);\nconsole.log(location.search);\n</script>', 'http://localhost:5077/menu.html?table=4\n/menu.html\n?table=4', seenInChrome),
      meaning: {
        az: 'URL-in tanıdığın hissələri: `pathname` path-dır, `search` query. bu səhifəni öz serverimizdən Chrome-da açdıq, çünki dərsdəki balaca səhifələrin öz ünvanı yoxdur.',
        en: 'the parts of a URL that you know: `pathname` is the path, and `search` is the query. we opened this page from our own server in Chrome, because the small pages in this lesson have no address of their own.',
      },
      Picture: AddressBar,
    },
    {
      label: same('`localStorage`'),
      mood: 'loving',
      says: { az: 'üçüncü dəfə gəlirsən! yadımdadır.', en: 'this is your third visit! i remember.' },
      example: inChrome('<script>\nconst saved = localStorage.getItem("visits");\nconst visits = Number(saved) + 1;\nlocalStorage.setItem("visits", visits);\nconsole.log(visits);\n</script>', '3', { az: 'Chrome-un konsolu, səhifə üçüncü dəfə açılanda', en: 'the console of Chrome, when the page is opened for the third time' }),
      meaning: {
        az: 'səhifə hər açılanda adi dəyişənlər sıfırdan başlayır, `localStorage` isə qalır. o, yalnız mətn saxlayır, ona görə yenə `Number(...)`. birinci dəfə `getItem` bizə `null` verdi, `Number(null)` isə 0-dır. istifadəçi bu dəyərləri görə və dəyişə bilər: parol kimi sirləri ora yazma.',
        en: 'ordinary variables start from zero each time the page opens, but `localStorage` stays. it only holds text, so again `Number(...)`. the first time, `getItem` gave `null`, and `Number(null)` is 0. users can see and change these values: don’t put secrets like passwords there.',
      },
      Picture: KeptInTheJar,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'first-cat', idea: 'finding',
    question: { az: 'bu kod nəyi sarı edir?', en: 'what does this code make yellow?' },
    example: html('<p>mimi</p>\n<p class="big">pasha</p>\n<p>topal</p>\n<script>\nconst cat = document.querySelector("p");\ncat.style.background = "gold";\n</script>'),
    options: [
      { az: 'yalnız mimi', en: 'only mimi' },
      { az: 'hər üç pişiyi', en: 'all three cats' },
      { az: 'yalnız pasha', en: 'only pasha' },
      { az: 'yalnız topal', en: 'only topal' },
    ],
    explanation: {
      az: '`querySelector` birinci uyğun elementi verir. hamısı üçün `querySelectorAll` və dövr lazımdır, pasha üçün isə `.big`.',
      en: '`querySelector` gives the first element that fits. for all of them you need `querySelectorAll` and a loop, and for pasha `.big`.',
    },
  },
  {
    kind: 'choice', id: 'missing-cat', idea: 'finding',
    question: { az: 'səhifədə `id="dog"` olan element yoxdur. nə baş verəcək?', en: 'there is no element with `id="dog"` on the page. what will happen?' },
    example: { language: 'javascript', code: 'const dog = document.querySelector("#dog");\ndog.textContent = "rex";' },
    options: [
      { az: 'birinci sətir `null` verir, ikinci sətir xəta', en: 'line one gives `null`, line two an error' },
      { az: 'birinci sətir xəta verir və kod dayanır', en: 'line one gives an error, and the code stops' },
      { az: 'brauzer `dog` adlı yeni element yaradır', en: 'the browser makes a new element called `dog`' },
      { az: 'heç nə: kod səssizcə axıra qədər işləyir', en: 'nothing: the code quietly runs to its end' },
    ],
    explanation: {
      az: 'axtarış tapmayanda `null` qaytarır, bu, normaldır. `null`-un `textContent`-inə yazmaq isə `TypeError` verir.',
      en: 'a search that finds nothing returns `null`, and that is fine. but writing to the `textContent` of `null` is a `TypeError`.',
    },
  },
  {
    kind: 'choice', id: 'invisible-cat', idea: 'changing',
    question: { az: 'kod xətasız işləyir, amma səhifədə yeni pişik görünmür. nə çatmır?', en: 'the code runs without an error, but no new cat appears on the page. what is missing?' },
    example: html('<ul><li>mimi</li></ul>\n<script>\nconst list = document.querySelector("ul");\nconst cat = document.createElement("li");\ncat.textContent = "pasha";\n</script>'),
    options: [same('`list.append(cat)`'), same('`cat.remove()`'), same('`list.textContent = cat`'), same('`cat.classList.add("li")`')],
    explanation: {
      az: '`createElement` elementi yalnız yaddaşda yaradır. səhifədə görünmək üçün o, ağaca bağlanmalıdır.',
      en: '`createElement` makes the element only in memory. to be seen on the page, it has to be tied to the tree.',
    },
  },
  {
    kind: 'choice', id: 'fed-cats', idea: 'events',
    question: { az: 'düymə iki dəfə basıldı. abzasda nə yazılıb?', en: 'the button was clicked twice. what does the paragraph say?' },
    example: html('<button>feed</button>\n<p>10</p>\n<script>\nconst button = document.querySelector("button");\nlet food = 10;\nbutton.addEventListener("click", () => {\n  food = food - 3;\n  document.querySelector("p").textContent = food;\n});\n</script>'),
    options: [same('4'), same('7'), same('10'), same('1')],
    explanation: {
      az: 'funksiya hər basışda bir dəfə çağırılır: 7, sonra 4. skriptin qalan hissəsi yenidən işləmir, ona görə `food` 10-a qayıtmır.',
      en: 'the function is called once per click: 7, then 4. the rest of the script does not run again, so `food` does not go back to 10.',
    },
  },
  {
    kind: 'choice', id: 'cat-vanishes', idea: 'events',
    question: { az: 'formaya ad yazıb Enter basırsan: ad siyahıda bir anlıq görünür, sonra səhifə yenidən açılır və ad itir. həll nədir?', en: 'you type a name into a form and press Enter: the name shows up in the list for a moment, then the page opens again and it is gone. what is the fix?' },
    options: [
      same('`event.preventDefault()`'), same('`event.target.remove()`'), same('`clearInterval(form)`'), same('`form.classList.toggle("submit")`'),
    ],
    explanation: {
      az: '`submit`-dən sonra brauzer öz işini görür: formanı göndərir və səhifəni yükləyir. `preventDefault()` bunu dayandırır.',
      en: 'after `submit` the browser does its own job: it sends the form and loads the page. `preventDefault()` stops that.',
    },
  },
  {
    kind: 'choice', id: 'cat-nickname', idea: 'innerhtml',
    question: { az: 'pişiyin adını saytın istifadəçisi yazır, `name` dəyişənindədir. onu səhifədə necə göstərmək lazımdır?', en: 'a user of the site types the name of a cat, and it is in the variable `name`. how should the page show it?' },
    options: [
      same('`title.textContent = name`'), same('`title.innerHTML = name`'), same('`title.innerHTML = "<b>" + name + "</b>"`'), same('`title.classList.add(name)`'),
    ],
    explanation: {
      az: '`innerHTML` yad mətndəki tag-ları elementə çevirir, onlarla kod da gələ bilər. tag-ların arasına qoymaq da qorumur. `textContent` isə yalnız hərfləri göstərir.',
      en: '`innerHTML` turns the tags in a stranger’s text into elements, and code can come with them. putting the text between tags of your own does not protect you. `textContent` only shows the letters.',
    },
  },
  {
    kind: 'output', id: 'cat-nap', idea: 'window',
    example: js('console.log("mimi eats");\nsetTimeout(() => {\n  console.log("mimi wakes up");\n}, 300);\nconsole.log("mimi sleeps");', 'mimi eats\nmimi sleeps\nmimi wakes up'),
    explanation: {
      az: '`setTimeout` funksiyanı sonraya saxlayır, kod isə gözləmədən davam edir. `setTimeout` Node.js-də də var.',
      en: '`setTimeout` keeps the function for later, and the code goes on without waiting. Node.js has a `setTimeout` too.',
    },
  },
  {
    kind: 'choice', id: 'favourite-cat', idea: 'window',
    question: { az: 'istifadəçi sevdiyi pişiyi seçir. vərəqi bağlayıb sabah yenidən açanda seçim qalsın. onu harada saxlamaq olar?', en: 'a user picks a favourite cat. when they close the tab and come back tomorrow, the choice should still be there. where can you keep it?' },
    options: [
      { az: '`localStorage`-də', en: 'in `localStorage`' },
      { az: '`let` ilə yaradılan dəyişəndə', en: 'in a variable made with `let`' },
      { az: 'elementin `textContent`-ində', en: 'in the `textContent` of an element' },
      { az: '`setTimeout`-un içində', en: 'inside a `setTimeout`' },
    ],
    explanation: {
      az: 'dəyişənlər və DOM səhifə ilə birlikdə yox olur, növbəti dəfə hər şey fayldan başlayır. `localStorage` isə brauzerdə qalır.',
      en: 'variables and the DOM disappear with the page, and next time everything starts from the file. `localStorage` stays in the browser.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-dom-change', idea: 'changing',
    question: { az: 'JavaScript DOM-u dəyişəndə serverdəki HTML faylına nə olur?', en: 'when JavaScript changes the DOM, what happens to the HTML file on the server?' },
    options: [
      { az: 'heç nə, yalnız bu brauzerdəki ağac dəyişir', en: 'nothing, only the tree in this browser changes' },
      { az: 'fayl da dəyişir və hamı yeni səhifəni görür', en: 'it changes too, and everybody sees the new page' },
      { az: 'fayl silinir və yerinə DOM yazılır', en: 'it is deleted, and the DOM is written in its place' },
    ],
    explanation: { az: 'ona görə səhifə yenilənəndə hər şey əvvəlki halına qayıdır.', en: 'that is why everything is back to normal after a reload.' },
  },
  {
    kind: 'choice', id: 'k-window-document', idea: 'window',
    question: { az: '`window` ilə `document` arasında fərq nədir?', en: 'what is the difference between `window` and `document`?' },
    options: [
      { az: '`window` vərəqdir, `document` onun içindəki səhifə', en: '`window` is the tab, `document` the page inside it' },
      { az: '`window` Windows üçündür, `document` telefon üçün', en: '`window` is for Windows, `document` for phones' },
      { az: '`window` CSS-i saxlayır, `document` isə HTML-i', en: '`window` holds the CSS, `document` the HTML' },
    ],
    explanation: { az: '`location`, `history`, `localStorage` də `window`-un hissələridir.', en: '`location`, `history` and `localStorage` are parts of `window` as well.' },
  },
  {
    kind: 'choice', id: 'k-listener', idea: 'events',
    question: { az: '`addEventListener`-ə verdiyimiz funksiyanı kim çağırır?', en: 'who calls the function that we give to `addEventListener`?' },
    options: [
      { az: 'brauzer, hadisə baş verəndə', en: 'the browser, when the event happens' },
      { az: 'biz, həmin sətrin elə özündə', en: 'we do, right there in that line' },
      { az: 'server, səhifə yüklənəndə', en: 'the server, when the page loads' },
    ],
    explanation: { az: 'ona görə funksiyanın adını mötərizəsiz veririk.', en: 'that is why we give its name without brackets.' },
  },
  {
    kind: 'choice', id: 'k-xss', idea: 'innerhtml',
    question: { az: 'istifadəçinin mətnini `innerHTML`-ə yazmaq niyə təhlükəlidir?', en: 'why is it dangerous to write a user’s text into `innerHTML`?' },
    options: [
      { az: 'mətndəki kod başqalarının brauzerində işləyə bilər', en: 'code in the text can run in the browser of every visitor' },
      { az: 'mətn çox uzun olsa, brauzerin yaddaşı dolur', en: 'if the text is too long, the browser runs out of memory' },
      { az: 'mətn serverdəki HTML faylının üstünə yazılır', en: 'the text overwrites the HTML file on the server' },
    ],
    explanation: { az: 'bu hücumun adı XSS-dir. `textContent` mətni mətn kimi saxlayır.', en: 'this attack is called XSS. with `textContent`, text stays text.' },
  },
]

const counterScript = 'const button = document.querySelector("button");\nconst total = document.querySelector("p");\nlet glasses = 0;\n\nfunction pour() {\n  glasses = glasses + 1;\n  total.textContent = `glasses: ${glasses}`;\n}\n\n'
const counter = (line: string) => script(counterScript + line, '<button>pour tea</button>\n<p>glasses: 0</p>\n')

const gameLines = (selector: string) => `<button>pour tea</button>\n<p id="total">0</p>\n<script>\nconst button = document.querySelector("button");\nconst total = document.querySelector("${selector}");\nlet glasses = 0;\nbutton.addEventListener("click", () => {\n  glasses = glasses + 1;\n  total.textContent = glasses;\n});\n</script>`

export const lesson: Lesson = {
  mainIdea: {
    az: 'JavaScript açıq səhifəni ağac kimi görür: elementi tapır, dəyişir və istifadəçinin hərəkətlərinə cavab verir.',
    en: 'JavaScript sees the open page as a tree: it finds an element, changes it, and answers what the user does.',
  },
  opening,
  parts: [finding, changing, events, strangers, windowPart],
  mistakes: [
    {
      title: { az: 'skript elementdən əvvəl işləyir', en: 'the script runs before the element is there' },
      wrong: page('<script>\nconst sign = document.querySelector("h2");\nsign.textContent = "open";\n</script>\n<h2>closed</h2>'),
      right: page('<h2>closed</h2>\n<script>\nconst sign = document.querySelector("h2");\nsign.textContent = "open";\n</script>'),
      why: {
        az: 'brauzer faylı yuxarıdan aşağı oxuyur və skripti yerindəcə işə salır. o anda `<h2>` hələ yox idi, ona görə `null` gəldi. skripti `</body>`-dən əvvələ qoy. ayrı fayldırsa, `<head>`-də `<script src="menu.js" defer></script>` yaz: `defer` “səhifə tam oxunandan sonra işə sal” deməkdir.',
        en: 'the browser reads the file from top to bottom and runs a script right where it stands. at that moment there was no `<h2>` yet, so it got `null`. put the script just before `</body>`. or, if it is a file of its own, write `<script src="menu.js" defer></script>` in the `<head>`: `defer` means “run it when the whole page has been read”.',
      },
    },
    {
      title: { az: 'funksiyanı vermək yerinə çağırmaq', en: 'calling the function when you should hand it over' },
      wrong: counter('button.addEventListener("click", pour());'),
      right: counter('button.addEventListener("click", pour);'),
      why: {
        az: 'səhv yazılmış səhifədə düyməyə basmamış 1 yazılıb, basanda isə heç nə olmur. `pour()` funksiyanı elə orada çağırdı, düyməyə isə onun cavabı, `undefined` verildi. xəta da çıxmır.',
        en: 'the page with the mistake says 1 before anybody clicked, and clicking does nothing. `pour()` called the function on the spot, and the button got its answer, which is `undefined`. there is no error either.',
      },
    },
    {
      title: { az: 'siyahını element kimi işlətmək', en: 'treating a list like an element' },
      wrong: script('const prices = document.querySelectorAll("p");\nprices.textContent = "3 manat";', '<p>2 manat</p>\n<p>2 manat</p>\n'),
      right: script('const prices = document.querySelectorAll("p");\nfor (const price of prices) {\n  price.textContent = "3 manat";\n}', '<p>2 manat</p>\n<p>2 manat</p>\n'),
      why: {
        az: '`querySelectorAll` siyahı qaytarır. siyahıya `textContent` yazanda JavaScript etiraz etmir: siyahı obyektinə lazımsız bir property əlavə olunur, səhifə isə dəyişmir. hər elementə dövrlə çat.',
        en: '`querySelectorAll` returns a list. JavaScript does not mind when you write `textContent` on a list: the list object gets a useless new property, and the page does not change. go to each element with a loop.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`querySelector` birinci uyğun elementi və ya `null` verir, `querySelectorAll` siyahı', en: '`querySelector` gives the first match or `null`, `querySelectorAll` a list' },
      { az: 'mətn: `textContent`. görünüş: `classList.add`, `remove`, `toggle`', en: 'text: `textContent`. looks: `classList.add`, `remove`, `toggle`' },
      { az: 'yeni element: `createElement`, sonra `append`', en: 'a new element: `createElement`, then `append`' },
      { az: '`addEventListener("click", pour)`, mötərizəsiz', en: '`addEventListener("click", pour)`, without brackets' },
      { az: 'formada `submit` və `event.preventDefault()`', en: 'for a form: `submit` and `event.preventDefault()`' },
      { az: 'başqasının mətni heç vaxt `innerHTML`-ə yazılmır', en: 'other people’s text never goes into `innerHTML`' },
      { az: '`window`: `location`, `history`, `localStorage`, `setTimeout`', en: '`window`: `location`, `history`, `localStorage`, `setTimeout`' },
    ],
  },
  game: {
    kind: 'bug',
    task: { az: 'düymə basılır, say isə 0-da qalır, konsolda qırmızı xəta var. səhvi hansı sətirdə düzəltmək lazımdır?', en: 'the button is clicked, but the count stays at 0, and the console shows a red error. which line has to be fixed?' },
    example: html(gameLines('total')),
    bugLine: 5,
    explanation: {
      az: 'selector-da `#` yoxdur: `total` “`<total>` elementi” deməkdir, belə element isə yoxdur, `null` gəldi. xəta aşağıda, `total.textContent` sətrində görünür, amma səbəbi buradadır.',
      en: 'the `#` is missing in the selector: `total` means “an element `<total>`”, there is none, so we got `null`. the error shows up further down, in the line with `total.textContent`, but its cause is here.',
    },
    fixed: page(gameLines('#total')),
  },
  quiz,
  kamran,
  links: [
    { title: 'MDN: introduction to the DOM', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction' },
    { title: 'MDN: document.querySelector()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector' },
    { title: 'MDN: addEventListener()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener' },
    { title: 'MDN: innerHTML and its security considerations', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML' },
    { title: 'MDN: window', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window' },
    { title: 'MDN: localStorage', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage' },
    { title: 'MDN: <script> and defer', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script' },
  ],
}
