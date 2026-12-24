import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  BlownMenuProps, BrokenLetters, FramedTea, HeadingAndParagraph, ListInList, LostLines, LostPicture, NoAddress, NoLid, NothingToSay,
  OneBreak, OnlyDecoration, OtherHouse, SameHouse, SamePage, WholePage, WithComment, WithDots, WithNumbers,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const html = (code: string): Example => ({ language: 'html', code })
const page = (code: string, before?: string): Example => ({ language: 'html', before, code, showsPage: true })

// The jump gets a colour, so that you can see the place that the link found.
const jumpPage = (code: string) => page(code, '<!-- colours the place that the link found -->\n<style>:target { background: gold; }</style>\n\n')

const teaSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='60' height='84'>
  <path d='M14 4 C16 24 20 28 18 34 C4 48 8 74 30 74 C52 74 56 48 42 34 C40 28 44 24 46 4 Z' fill='white' stroke='black' stroke-width='3'/>
  <path d='M17 20 C18 28 20 30 18 34 C4 48 8 74 30 74 C52 74 56 48 42 34 C40 30 42 28 43 20 Z' fill='brown' stroke='black' stroke-width='3'/>
  <path d='M4 80 H56' stroke='black' stroke-width='5'/>
</svg>`
const picturePage = (code: string): Example => ({ ...page(code), files: { 'tea.svg': teaSvg } })

const opening: Scene = {
  cast: { left: 'nergiz', behind: 'lale', right: 'xezri' },
  Props: BlownMenuProps,
  shots: [
    {
      seconds: 2.2, speaker: 'nergiz', moods: { nergiz: 'smug', lale: 'happy', xezri: 'calm' },
      text: { az: 'menyu hazırdır: hər şey öz sətrində.', en: 'the menu is done: a line for everything.' },
    },
    {
      seconds: 2, speaker: 'xezri', moods: { xezri: 'happy', nergiz: 'shocked', lale: 'shocked' },
      text: { az: 'vuuu! Enter-ləri apardım!', en: 'whoosh! i took all the Enters!' },
    },
    { seconds: 1.4, moods: { nergiz: 'furious', xezri: 'smug', lale: 'shocked' } },
    {
      seconds: 2.2, speaker: 'lale', moods: { lale: 'calm', nergiz: 'furious', xezri: 'smug' },
      text: { az: 'brauzer də belədir: Enter-i saymır.', en: 'browsers do that too: they ignore Enter.' },
    },
    {
      seconds: 2.4, speaker: 'nergiz', moods: { nergiz: 'smug', xezri: 'shocked', lale: 'happy' },
      text: { az: 'onda hər şeyi tag-larla bağlayıram!', en: 'then i’ll tie everything down with tags!' },
    },
  ],
}

const tags: Part = {
  title: { az: 'tag-lar: “bu başlıqdır, bu abzasdır”', en: 'tags: “this is a heading, this is a paragraph”' },
  paragraphs: [
    {
      az: 'HTML-də mətnin hər parçasının nə olduğunu yazırıq. `<h1>` açan tag-dır, `</h1>` bağlayan, aralarında isə məzmun durur. hamısı birlikdə element adlanır.',
      en: 'writing HTML means saying what each piece of text is. `<h1>` is an opening tag, `</h1>` a closing tag, and the content stands between them. all of it together is called an element.',
    },
    {
      az: '`<h1>`-dən `<h6>`-ya qədər altı səviyyə başlıq var: `<h1>` səhifənin adıdır, adətən bir dənə olur, `<h2>` onun bölmələri. `<p>` abzasdır. hərəsi yeni sətirdən başlayır.',
      en: 'there are six levels of headings, from `<h1>` to `<h6>`: `<h1>` is the name of the page, and there is usually one, `<h2>` is for its sections. `<p>` is a paragraph. each of them starts on a new line.',
    },
    {
      az: 'brauzer mətndəki Enter-i və ardıcıl boşluqları bir boşluq kimi göstərir. yer çatmasa, sətir özü bölünür, amma yeni sətri özün başlamaq üçün element lazımdır. `<br>` sətri elə mətnin içində qırır. onun məzmunu yoxdur, ona görə bağlayan tag-ı da yoxdur.',
      en: 'the browser shows an Enter or several spaces in the text as one space. a line that is too long breaks by itself, but to start a new line yourself you need an element. `<br>` breaks a line in the middle of a text. it has no content, so it has no closing tag either.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz menyunu yazır. brauzer nə göstərəcək?', en: 'nərgiz writes the menu. what will the browser show?' },
  choices: [
    {
      label: { az: 'tag-sız', en: 'without tags' },
      mood: 'furious',
      says: { az: 'dörd sətir yazmışdım! hanı?', en: 'i wrote four lines! where are they?' },
      example: page('menu\n\ntea\ncake\njam'),
      meaning: {
        az: 'Enter-lər boşluğa çevrildi. brauzer `menu` sözünün başlıq olduğunu haradan bilsin? ona heç kim deməyib.',
        en: 'the Enters turned into spaces. and how could the browser know that `menu` is a heading? nobody told it.',
      },
      Picture: LostLines,
    },
    {
      label: same('`<h1>`, `<p>`'),
      mood: 'smug',
      says: { az: 'indi hər kəs yerini bilir. axır ki.', en: 'now everybody knows their place. finally.' },
      example: page('<h1>menu</h1>\n<p>tea, cake</p>\n<p>jam only on sundays</p>'),
      meaning: {
        az: 'üç element, üç sətir. başlığın iri olması brauzerin hazır üslubudur, sonra CSS ilə dəyişmək olur. tag görünüşü yox, mənanı deyir.',
        en: 'three elements, three lines. the heading is big because of the browser’s default style, and CSS can change that later. a tag says what something means, not how it looks.',
      },
      Picture: HeadingAndParagraph,
    },
    {
      label: same('`<br>`'),
      mood: 'calm',
      says: { az: 'ünvan yazıram. burada qırılsın.', en: 'i’m writing an address. break it here.' },
      example: page('<p>tea house 404<br>\nsea street 7<br>\nbaku</p>'),
      meaning: {
        az: 'bir abzas, üç sətir. `<br>` ünvan və şeir kimi mətnlər üçündür. abzasları bir-birindən ayırmaq üçün isə `<p>` yaz.',
        en: 'one paragraph, three lines. `<br>` is for texts like addresses and poems. to separate paragraphs, write `<p>`.',
      },
      Picture: OneBreak,
    },
    {
      label: { az: 'bağlamağı unut', en: 'forget to close it' },
      mood: 'shocked',
      says: { az: 'bütün menyu qışqırır! səsini azaldın!', en: 'the whole menu is shouting! turn it down!' },
      example: page('<h1>menu\n<p>tea, cake</p>\n<p>jam only on sundays</p>'),
      meaning: {
        az: '`</h1>` yoxdur, ona görə başlıq bitmədi və abzaslar onun içinə düşdü. brauzer HTML xətasında dayanmır və heç nə demir. onu öz qaydaları ilə düzəldir, nəticə isə həmişə sən istəyən kimi olmur. səhifə qəribə görünürsə, əvvəl bağlayan tag-ları yoxla.',
        en: 'there is no `</h1>`, so the heading never ended, and the paragraphs landed inside it. a browser does not stop at a mistake in HTML and does not complain. it repairs it by fixed rules, and the result is not always what you wanted. when a page looks strange, check the closing tags first.',
      },
      Picture: NoLid,
    },
  ],
}

const lists: Part = {
  title: { az: 'siyahılar: element elementin içində', en: 'lists: elements inside elements' },
  paragraphs: [
    {
      az: '`<ul>` sırasız siyahıdır, nöqtələrlə göstərilir. `<ol>` sıralıdır, nömrələri brauzer özü qoyur. hər ikisində bəndlər `<li>`-dir, `<li>` siyahının içində durmalıdır.',
      en: '`<ul>` is an unordered list, shown with dots. `<ol>` is an ordered one, and the browser writes the numbers. the items of both are `<li>`, and an `<li>` has to stand inside a list.',
    },
    {
      az: 'elementin içində element ola bilər. qayda stack kimidir: axırıncı açılan birinci bağlanır. `<p>very <strong>hot</strong> tea</p>` düzdür, `<strong>` vacib sözü göstərir.',
      en: 'elements can stand inside other elements. the rule is like a stack: what was opened last is closed first. `<p>very <strong>hot</strong> tea</p>` is right, and `<strong>` marks an important word.',
    },
    {
      az: 'sətirlərin əvvəlindəki boşluqlar brauzer üçün deyil, bizim üçündür: nəyin nəyin içində olduğu görünür.',
      en: 'the spaces at the start of the lines are not for the browser, they are for us: they show what is inside what.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo siyahı tutur:', en: 'samo is making a list:' },
  choices: [
    {
      label: same('`<ul>`'),
      mood: 'calm',
      says: { az: 'nə var, budur. sırasının fərqi yoxdur.', en: 'that’s what we have. in no special order.' },
      example: page('<ul>\n  <li>tea</li>\n  <li>cake</li>\n  <li>jam</li>\n</ul>'),
      meaning: {
        az: 'bir `<ul>`, içində üç `<li>`. bəndlərin yerini dəyişsən, məna dəyişməz, ona görə sırasız siyahıdır.',
        en: 'one `<ul>` with three `<li>` inside. if you move the items around, the meaning stays the same, so it is an unordered list.',
      },
      Picture: WithDots,
    },
    {
      label: same('`<ol>`'),
      mood: 'smug',
      says: { az: 'əvvəl qaynat, sonra tök. yoxsa inciyərəm!', en: 'first boil, then pour. or i’ll be upset!' },
      example: page('<ol>\n  <li>boil the water</li>\n  <li>pour the tea</li>\n  <li>drink slowly</li>\n</ol>'),
      meaning: {
        az: 'nömrələri biz yazmadıq. araya yeni `<li>` qoysan, brauzer özü yenidən nömrələyəcək.',
        en: 'we did not write the numbers. if you put a new `<li>` in between, the browser counts again by itself.',
      },
      Picture: WithNumbers,
    },
    {
      label: { az: 'siyahı siyahıda', en: 'a list in a list' },
      mood: 'happy',
      says: { az: 'çayın da növləri var, axı mən ustayam!', en: 'there are kinds of tea, i’m a master after all!' },
      example: page('<ul>\n  <li>tea\n    <ul>\n      <li>black</li>\n      <li>green</li>\n    </ul>\n  </li>\n  <li>cake</li>\n</ul>'),
      meaning: {
        az: 'içəridəki `<ul>` siyahısı `tea` bəndinin içindədir: `</li>` ondan sonra gəlir. DOM-da da belədir: `<li>` parent, içəridəki `<ul>` onun child-ıdır.',
        en: 'the inner `<ul>` stands inside the item `tea`: the `</li>` comes after it. it is the same in the DOM: the `<li>` is the parent, and the inner `<ul>` is its child.',
      },
      Picture: ListInList,
    },
  ],
}

const jumpCode = '<p><a href="#jam">where is jam?</a></p>\n<h2>tea</h2>\n<p>black, green, with thyme</p>\n<h2>cake</h2>\n<p>walnut, honey, lemon</p>\n<h2 id="jam">jam</h2>\n<p>only on sundays</p>'

const links: Part = {
  title: { az: 'attribute və link: `<a href>`', en: 'attributes and links: `<a href>`' },
  paragraphs: [
    {
      az: 'attribute elementə əlavə məlumat verir. açan tag-ın içində durur: ad, `=`, dırnaqda dəyər. `<a href="...">` elementində `href` link-in hara apardığını deyir, `<a>` ilə `</a>` arasındakı mətnə isə basırsan.',
      en: 'an attribute gives an element extra information. it stands inside the opening tag: a name, `=`, and a value in quotes. in `<a href="...">`, `href` says where the link goes, and you click on the text between `<a>` and `</a>`.',
    },
    {
      az: 'başqa sayta tam ünvan yazılır, `https://` ilə birlikdə. öz saytının səhifəsinə qısa ünvan bəsdir: `cake.html` indiki səhifənin yanındakı fayldır, `/cake.html` isə saytın ən yuxarı qovluğundakı.',
      en: 'for another site you write the full address, with `https://`. for a page of your own site a short one is enough: `cake.html` is next to the current page, and `/cake.html` is in the top folder of the site.',
    },
    {
      az: '`id` attribute-u elementə ad verir, səhifədə iki eyni `id` olmamalıdır. `#` ilə başlayan link həmin adlı yerə aparır: URL-dən tanıdığın fragment budur.',
      en: 'the attribute `id` gives an element a name, and there must not be two equal ones on a page. a link that starts with `#` goes to the place with that name: this is the fragment you know from URLs.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri uçmağa hazırdır. link hara aparsın?', en: 'xəzri is ready to fly. where should the link go?' },
  choices: [
    {
      label: { az: 'başqa sayta', en: 'to another site' },
      mood: 'happy',
      says: { az: 'uzaq yol! tam ünvanı ver, azmayım.', en: 'a long way! give me the full address.' },
      example: page('<p>\n  read\n  <a href="https://example.com/">this page</a>\n</p>'),
      meaning: {
        az: 'link mətnin içində durur, sətri qırmır. altından xətt çəkilməsi brauzerin hazır üslubudur. (bu dərsdəki balaca brauzerdə belə link-lər qəsdən heç nə açmır.)',
        en: 'the link stands inside the text and does not break the line. underlining it is the browser’s default style. (in the small browser of this lesson, such links open nothing on purpose.)',
      },
      Picture: OtherHouse,
    },
    {
      label: { az: 'saytın öz səhifəsinə', en: 'to a page of our site' },
      mood: 'smug',
      says: { az: 'evdən çıxmıram, o biri otağa keçirəm.', en: 'i’m not leaving, only changing rooms.' },
      example: page('<ul>\n  <li><a href="cake.html">cakes</a></li>\n  <li><a href="/news.html">news</a></li>\n</ul>'),
      meaning: {
        az: 'indiki səhifə `https://tea.example/menu/tea.html` olsa, birinci link `/menu/cake.html`-ə, ikinci `/news.html`-ə aparır. sayt başqa domain-ə köçsə də, belə link-lər işləyir.',
        en: 'if the current page is `https://tea.example/menu/tea.html`, the first link goes to `/menu/cake.html` and the second one to `/news.html`. such links keep working even if the site moves to another domain.',
      },
      Picture: SameHouse,
    },
    {
      label: { az: 'səhifənin içinə', en: 'inside the page' },
      mood: 'loving',
      says: { az: 'mürəbbə! birbaşa üstünə qonuram!', en: 'jam! i’m landing right on it!' },
      example: jumpPage(jumpCode),
      meaning: {
        az: 'link-də `#jam`, başlıqda `id="jam"`: `#` yalnız link-də yazılır. link-ə basıb yoxla: uzun səhifədə brauzer ora sürüşür. bu səhifə isə bütöv sığır, ona görə tapılan yeri biz sarı rənglədik (“bütün fayl”-a bax).',
        en: 'the link has `#jam`, the heading has `id="jam"`: the `#` is only written in the link. click the link and see: on a long page the browser scrolls there. this one fits as a whole, so we made the place it finds yellow (see “the whole file”).',
      },
      Picture: SamePage,
    },
    {
      label: { az: '`href`-siz', en: 'without `href`' },
      mood: 'crying',
      says: { az: 'hara?! ünvan yazmamısan axı!', en: 'where to?! you wrote no address!' },
      example: page('<p>\n  read <a>this page</a>\n</p>'),
      meaning: {
        az: 'tag var, amma `href` yoxdur: adi mətn kimi görünür, basmaq olmur, klaviatura ilə də çatmaq olmur. xəta yazılmır.',
        en: 'the tag is there, but `href` is not: it looks like ordinary text, you can’t click it and can’t reach it with the keyboard. there is no error message.',
      },
      Picture: NoAddress,
    },
  ],
}

const pictures: Part = {
  title: { az: 'şəkil: `src` və `alt`', en: 'pictures: `src` and `alt`' },
  paragraphs: [
    {
      az: '`<img>` şəkil göstərir. `src` faylın ünvanıdır, link-dəki kimi tam və ya qısa. `<img>`-in məzmunu yoxdur, ona görə `<br>` kimi bağlanmır.',
      en: '`<img>` shows a picture. `src` is the address of the file, full or short like in a link. an `<img>` has no content, so like `<br>` it is not closed.',
    },
    {
      az: '`alt` şəklin yerinə keçən mətndir. fayl gəlməyəndə brauzer onu göstərir. görmə məhdudiyyəti olan insan üçün səhifəni ucadan oxuyan proqram (screen reader) da onu oxuyur.',
      en: '`alt` is the text that stands in for the picture. the browser shows it when the file does not come. and a screen reader, a program that reads pages aloud for people who can’t see them well, reads it out.',
    },
    {
      az: '`alt`-da şəkildə nə olduğunu yaz, faylın adını yox. şəkil yalnız bəzəkdirsə, `alt=""` yaz, yəni “burada oxumalı şey yoxdur”. `alt`-ı heç yazmamaq isə başqa şeydir.',
      en: 'in `alt`, write what the picture shows, and not the name of the file. if a picture is only decoration, write `alt=""`, which means “nothing to read here”. leaving `alt` out is something else.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran divara şəkil asır:', en: 'kamran hangs up a picture:' },
  choices: [
    {
      label: { az: 'hər şey düz', en: 'all correct' },
      mood: 'smug',
      says: { az: 'dəlil bir: bir stəkan çay. tam təzə.', en: 'exhibit one: a glass of tea. quite fresh.' },
      example: picturePage('<h2>today</h2>\n<img src="tea.svg" alt="a glass of tea">'),
      meaning: {
        az: 'brauzer `tea.svg` üçün ayrıca sorğu göndərir və şəkli elementin yerinə çəkir. şəkil görünəndə `alt` görünmür.',
        en: 'the browser sends a separate request for `tea.svg` and draws the picture in the place of the element. while the picture is there, you don’t see the `alt`.',
      },
      Picture: FramedTea,
    },
    {
      label: { az: 'faylın adında səhv', en: 'a typo in the file name' },
      mood: 'shocked',
      says: { az: 'şəkil oğurlanıb! amma etiketi qalıb.', en: 'the picture was stolen! the label is still here.' },
      example: picturePage('<h2>today</h2>\n<img src="tee.svg" alt="a glass of tea">'),
      meaning: {
        az: '`tee.svg` adlı fayl yoxdur, 404. qonaq şəkli görmür, amma `alt` sayəsində orada nə olmalı idi, bilir.',
        en: 'there is no file called `tee.svg`: a 404. the guest can’t see the picture, but thanks to `alt` they know what should be there.',
      },
      Picture: LostPicture,
    },
    {
      label: { az: '`alt` da yoxdur', en: 'no `alt` either' },
      mood: 'crying',
      says: { az: 'nə şəkil, nə etiket. iz itdi...', en: 'no picture, no label. the trail is cold...' },
      example: picturePage('<h2>today</h2>\n<img src="tee.svg">'),
      meaning: {
        az: 'yalnız qırıq şəkil nişanı qaldı. `alt` olmayanda bəzi screen reader-lər faylın adını oxuyur: “tee nöqtə svg”. bundan heç kim heç nə anlamır.',
        en: 'only the sign for a broken picture is left. without an `alt`, some screen readers read out the file name: “tee dot svg”. that helps nobody.',
      },
      Picture: NothingToSay,
    },
    {
      label: same('`alt=""`'),
      mood: 'calm',
      says: { az: 'bəzəkdir. işə aidiyyəti yoxdur.', en: 'decoration. not part of the case.' },
      example: picturePage('<h2>today</h2>\n<img src="flags.svg" alt="">\n<p>tea is 2 manat</p>'),
      meaning: {
        az: 'bu fayl da yoxdur, amma səhifədə qırıq şəkil nişanı görünmür: `alt=""` bunun yalnız bəzək olduğunu dedi. screen reader da onu ötüb keçir.',
        en: 'this file is missing too, but the page shows no sign for a broken picture: `alt=""` said that it was only decoration. a screen reader skips it as well.',
      },
      Picture: OnlyDecoration,
    },
  ],
}

const wholeDocument = '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <title>tea house 404</title>\n</head>\n<body>\n  <h1>welcome</h1>\n  <p>we are open.</p>\n</body>\n</html>'

const document: Part = {
  title: { az: 'bütün fayl: `<head>` və `<body>`', en: 'the whole file: `<head>` and `<body>`' },
  paragraphs: [
    {
      az: 'indiyə qədər parçalar yazdıq. əsl HTML faylı `<!DOCTYPE html>` ilə başlayır: “müasir qaydalarla göstər” deməkdir. sonra hər şeyi içinə alan `<html>` gəlir, `lang` səhifənin dilini deyir: `az`, `en`.',
      en: 'so far we wrote pieces. a real HTML file starts with `<!DOCTYPE html>`, which means “show this by the modern rules”. then comes `<html>` with everything inside, and `lang` says the language of the page: `az`, `en`.',
    },
    {
      az: '`<body>` səhifədə görünən hissədir. `<head>` isə səhifə haqqında məlumatdır, səhifənin özündə görünmür: `<title>` brauzer vərəqindəki addır, CSS faylının `<link>`-i də burada olur. `<h1>` isə səhifənin içindəki başlıqdır, `<title>` ilə qarışdırma.',
      en: '`<body>` is what you see on the page. `<head>` holds information about the page and is not shown on it: `<title>` is the name on the browser tab, and the `<link>` to a CSS file goes here too. `<h1>` is a heading on the page itself, so don’t mix it up with `<title>`.',
    },
    {
      az: '`<meta charset="utf-8">` hərflərin hansı cədvəllə oxunacağını deyir. onsuz ə, ş, ç pozula bilər. telefon üçün bir sətir də yazılır: `<meta name="viewport" content="width=device-width">`, onu layout dərsində açacağıq.',
      en: '`<meta charset="utf-8">` says how to read the letters. without it, letters like ə, ş and ç can break. for phones there is one more line, `<meta name="viewport" content="width=device-width">`, and the layout lesson explains it.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə çayxananın ilk faylını yazır:', en: 'lalə writes the first file of the tea house:' },
  choices: [
    {
      label: { az: 'bütün fayl', en: 'the whole file' },
      mood: 'happy',
      says: { az: 'saxla, brauzerdə aç, açıqdır!', en: 'save it, open it in a browser, we’re open!' },
      example: page(wholeDocument),
      meaning: {
        az: 'bunu `index.html` adı ilə saxlayıb faylı iki dəfə klikləsən, brauzerdə açılar. balaca brauzerdə də belədir: `tea house 404` yazısı vərəqdədir, `<body>` isə səhifənin özündə.',
        en: 'save this as `index.html` and double-click the file, and it opens in your browser. you see it in the small browser too: the text `tea house 404` is on the tab, and the `<body>` is the page itself.',
      },
      Picture: WholePage,
    },
    {
      label: { az: '`charset`-siz', en: 'without `charset`' },
      mood: 'shocked',
      says: { az: 'bu nə dildir?! çayımızı kim lənətlədi?', en: 'what language is this?! who cursed our tea?' },
      example: { language: 'html', code: '<!DOCTYPE html>\n<html lang="az">\n<head>\n<title>çayxana</title>\n</head>\n<body>\n<h1>şəkərli çay</h1>\n</body>\n</html>', prints: 'title: Ã§ayxana\nh1:    ÅŸÉ™kÉ™rli Ã§ay', outputTitle: { az: 'Chrome bunu göstərdi', en: 'Chrome showed this' } },
      meaning: {
        az: 'bu faylı öz serverimizdən Chrome-da açdıq, `<title>` və `<h1>` belə göründü. server də `charset` demədi, ona görə Chrome başqa cədvəl təxmin etdi. fayl düzdür, yalnız səhv oxunur. bir `<meta charset="utf-8">` hər şeyi düzəldir.',
        en: 'we opened this file from our own server in Chrome, and this is how the `<title>` and the `<h1>` looked. the server did not name a `charset` either, so Chrome guessed another one. the file is fine, it is only read the wrong way. one `<meta charset="utf-8">` fixes it all.',
      },
      Picture: BrokenLetters,
    },
    {
      label: { az: 'özümüz üçün qeyd', en: 'a note for ourselves' },
      mood: 'smug',
      says: { az: 'qonaqlar görmür. amma yaxın gəlsələr...', en: 'guests don’t see it. unless they come closer...' },
      example: page('<body>\n  <h1>welcome</h1>\n  <!-- who salted the sugar? -->\n  <p>we are open.</p>\n</body>', '<title>tea house 404</title>\n'),
      meaning: {
        az: '`<!--` ilə `-->` arası comment-dir: C#-dakı `//` kimi, səhifədə görünmür. amma HTML-in içində brauzerə gedir, onu hər kəs oxuya bilər. sirri comment-də saxlama.',
        en: 'between `<!--` and `-->` there is a comment: like `//` in C#, it is not shown on the page. but it goes to the browser inside the HTML, and anybody can read it. don’t keep secrets in comments.',
      },
      Picture: WithComment,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'cat-lines', idea: 'whitespace',
    question: { az: 'brauzer bunu necə göstərir? (yer çoxdur, hər şey sığır.)', en: 'how does the browser show this? (there is plenty of room.)' },
    example: html('<p>mimi\npasha\n\ntopal</p>'),
    options: [
      { az: 'bir sətirdə: mimi pasha topal', en: 'in one line: mimi pasha topal' },
      { az: 'üç sətirdə, arada boş sətirlə', en: 'in three lines, with an empty one' },
      { az: 'üç sətirdə, boş sətir olmadan', en: 'in three lines, with no empty one' },
      { az: 'bir sətirdə, bitişik: mimipashatopal', en: 'in one line, joined: mimipashatopal' },
    ],
    explanation: {
      az: 'Enter-lər və boş sətir bir boşluğa çevrilir. sətirləri ayırmaq üçün element lazımdır: ayrı `<p>`-lər, siyahı və ya `<br>`.',
      en: 'the Enters and the empty line become one space. to separate lines you need elements: several `<p>`, a list or a `<br>`.',
    },
  },
  {
    kind: 'choice', id: 'cat-nesting', idea: 'nesting',
    question: { az: 'hansı sətir düz yazılıb?', en: 'which line is written correctly?' },
    options: [
      same('`<p>a <strong>big</strong> cat</p>`'),
      same('`<p>a <strong>big cat</p></strong>`'),
      same('`<p>a <strong>big<strong> cat<p>`'),
      same('`<p>a </strong>big<strong> cat</p>`'),
    ],
    explanation: {
      az: 'axırıncı açılan birinci bağlanır, bağlayan tag-da isə `/` olur.',
      en: 'what was opened last is closed first, and a closing tag has a `/`.',
    },
  },
  {
    kind: 'choice', id: 'cat-steps', idea: 'nesting',
    question: { az: '“pişiyi necə çimdirmək olar”: 5 addım, sırası vacibdir. bəndlər hansı elementin içində durmalıdır?', en: '“how to wash a cat”: 5 steps, and the order matters. which element should the items stand in?' },
    options: [same('`<ol>`'), same('`<ul>`'), same('`<li>`'), same('`<p>`')],
    explanation: {
      az: '`<ol>` sıralı siyahıdır, nömrələri özü qoyur. `<li>` siyahı deyil, onun bir bəndidir.',
      en: '`<ol>` is the ordered list and writes the numbers itself. `<li>` is not a list, it is one item of it.',
    },
  },
  {
    kind: 'choice', id: 'cat-relative', idea: 'links',
    question: { az: 'açıq səhifə `https://cats.example/photos/all.html`-dir. onun içindəki `<a href="mimi.html">` hara aparır?', en: 'the open page is `https://cats.example/photos/all.html`. where does its link `<a href="mimi.html">` go?' },
    options: [
      same('`https://cats.example/photos/mimi.html`'),
      same('`https://cats.example/mimi.html`'),
      same('`https://mimi.html`'),
      same('`https://cats.example/photos/all.html/mimi.html`'),
    ],
    explanation: {
      az: '`/`-siz qısa ünvan indiki səhifənin yanındakı fayldır, burada `photos` qovluğunda. `/mimi.html` yazılsaydı, saytın ən yuxarısından axtarılardı.',
      en: 'a short address without a `/` in front is a file next to the current page, here in the folder `photos`. with `/mimi.html` it would be in the top folder of the site.',
    },
  },
  {
    kind: 'choice', id: 'cat-jump', idea: 'links',
    question: { az: '`<a href="#food">` link-i düz yerə aparsın deyə səhifədə nə olmalıdır?', en: 'what has to be on the page so that the link `<a href="#food">` goes to the right place?' },
    options: [same('`<h2 id="food">`'), same('`<h2 id="#food">`'), same('`<h2 href="food">`'), same('`<h2 alt="food">`')],
    explanation: {
      az: 'yerin adını `id` verir. `#` işarəsi yalnız link-də yazılır, `id`-nin içində yox.',
      en: 'a place gets its name from `id`. the `#` is only written in the link, not inside the `id`.',
    },
  },
  {
    kind: 'choice', id: 'cat-photo', idea: 'images',
    question: { az: '`mimi.svg` faylı serverdən silinib. istifadəçi səhifədə nə görəcək?', en: 'the file `mimi.svg` was deleted from the server. what will the user see on the page?' },
    example: html('<img src="mimi.svg" alt="a sleeping cat">'),
    options: [
      { az: '“a sleeping cat” yazısını', en: 'the text “a sleeping cat”' },
      { az: '“mimi.svg” yazısını', en: 'the text “mimi.svg”' },
      { az: 'səhifənin yerinə 404 xətasını', en: 'a 404 error in place of the page' },
      { az: 'boş səhifəni, heç nə yüklənmir', en: 'an empty page, nothing loads' },
    ],
    explanation: {
      az: '`alt` məhz belə hallar üçündür. 404 yalnız şəklin sorğusuna gəldi, səhifənin qalan hissəsi yerindədir.',
      en: 'this is what `alt` is for. only the request for the picture got a 404, the rest of the page is still there.',
    },
  },
  {
    kind: 'choice', id: 'cat-tab', idea: 'document',
    question: { az: 'brauzer vərəqində “my cats” yazılsın. bunu harada yazmaq lazımdır?', en: 'the browser tab should say “my cats”. where do you write that?' },
    options: [
      { az: '`<head>`-də, `<title>`-ın içində', en: 'in the `<head>`, inside `<title>`' },
      { az: '`<body>`-də, `<h1>`-in içində', en: 'in the `<body>`, inside `<h1>`' },
      { az: '`<html>`-in `lang` attribute-unda', en: 'in the attribute `lang` of `<html>`' },
      { az: '`<!DOCTYPE html>` sətrinin yerində', en: 'in place of the line `<!DOCTYPE html>`' },
    ],
    explanation: {
      az: '`<h1>` səhifənin içində görünür, `<title>` isə vərəqdə. ikisinin mətni eyni ola bilər, amma işləri başqadır.',
      en: '`<h1>` is shown on the page, `<title>` on the tab. they may have the same text, but they do different jobs.',
    },
  },
  {
    kind: 'choice', id: 'cat-letters', idea: 'document',
    question: { az: 'faylda “pişik” yazmısan, brauzerdə isə “piÅŸik” görünür. ən ehtimallı səbəb nədir?', en: 'your file says “pişik”, but the browser shows “piÅŸik”. what is the most likely reason?' },
    options: [
      { az: '`<meta charset="utf-8">` yazılmayıb', en: '`<meta charset="utf-8">` is missing' },
      { az: '`</h1>` bağlayan tag-ı unudulub', en: 'the closing tag `</h1>` is missing' },
      { az: '`<title>` elementi boş qalıb', en: 'the `<title>` element is empty' },
      { az: 'mətnin `alt` attribute-u yoxdur', en: 'the text has no `alt` attribute' },
    ],
    explanation: {
      az: 'hərflər başqa cədvəllə oxunub. `utf-8` yazanda brauzer faylı saxlandığı kimi oxuyur.',
      en: 'the letters were read with another table. with `utf-8`, the browser reads the file the way it was saved.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-tag-element', idea: 'nesting',
    question: { az: 'tag ilə element arasında fərq nədir?', en: 'what is the difference between a tag and an element?' },
    options: [
      { az: 'element tag-ları və məzmunu birlikdə götürür', en: 'an element is the tags and the content together' },
      { az: 'tag HTML-də olur, element isə yalnız CSS-də', en: 'tags belong to HTML, elements only to CSS' },
      { az: 'tag böyük mətn üçündür, element kiçik mətn üçün', en: 'tags are for big text, elements for small text' },
    ],
    explanation: { az: '`<p>` tag-dır, `<p>tea</p>` isə bütöv element.', en: '`<p>` is a tag, and `<p>tea</p>` is a whole element.' },
  },
  {
    kind: 'choice', id: 'k-attribute', idea: 'links',
    question: { az: 'attribute nədir və harada yazılır?', en: 'what is an attribute, and where is it written?' },
    options: [
      { az: 'əlavə məlumatdır, açan tag-ın içində', en: 'extra information, inside the opening tag' },
      { az: 'görünən mətndir, iki tag-ın arasında', en: 'visible text, between the two tags' },
      { az: 'gizli qeyddir, bağlayan tag-ın içində', en: 'a hidden note, inside the closing tag' },
    ],
    explanation: { az: 'məsələn, `href`, `src`, `alt`, `id`. iki tag-ın arasındakı məzmundur.', en: 'for example `href`, `src`, `alt` and `id`. what stands between two tags is the content.' },
  },
  {
    kind: 'choice', id: 'k-alt', idea: 'images',
    question: { az: '`alt` niyə lazımdır?', en: 'why do we need `alt`?' },
    options: [
      { az: 'şəkli görə bilməyənə onun yerinə mətn verir', en: 'it gives a text to those who can’t see the picture' },
      { az: 'şəklin hansı ünvandan yüklənəcəyini deyir', en: 'it says which address the picture is loaded from' },
      { az: 'şəklin səhifədə nə boyda olacağını təyin edir', en: 'it sets the size of the picture on the page' },
    ],
    explanation: { az: 'fayl gəlməyəndə onu brauzer göstərir, screen reader isə oxuyur. ünvanı `src` deyir.', en: 'the browser shows it when the file does not come, and a screen reader reads it out. the address is in `src`.' },
  },
  {
    kind: 'choice', id: 'k-head-body', idea: 'document',
    question: { az: '`<head>` ilə `<body>` nə ilə fərqlənir?', en: 'how do `<head>` and `<body>` differ?' },
    options: [
      { az: '`<head>` səhifə haqqındadır, `<body>` səhifənin özü', en: '`<head>` is about the page, `<body>` is the page' },
      { az: '`<head>` səhifənin yuxarısı, `<body>` aşağısıdır', en: '`<head>` is the top of the page, `<body>` the bottom' },
      { az: '`<head>` başlıqlar üçün, `<body>` abzaslar üçündür', en: '`<head>` is for headings, `<body>` for paragraphs' },
    ],
    explanation: { az: '`<h1>` də, səhifənin yuxarısındakı hər şey də `<body>`-dədir. `<head>`-dəkilər səhifədə görünmür.', en: '`<h1>` is in the `<body>`, and so is everything at the top of the page. what is in the `<head>` is not shown on the page.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'HTML brauzerə hər parçanın nə olduğunu deyir: başlıq, abzas, siyahı, link, şəkil. bunu tag-larla yazırıq.',
    en: 'HTML tells the browser what each piece is: a heading, a paragraph, a list, a link, a picture. we say it with tags.',
  },
  opening,
  parts: [tags, lists, links, pictures, document],
  mistakes: [
    {
      title: { az: 'başqa sayta `https://`-siz link', en: 'a link to another site without `https://`' },
      wrong: page('<a href="example.com">a page</a>'),
      right: page('<a href="https://example.com">a page</a>'),
      why: {
        az: 'ikisi də eyni görünür, amma `https://` olmayanda brauzer `example.com`-u öz saytındakı fayl sayır: `http://localhost:4041/menu` səhifəsindən `http://localhost:4041/example.com` ünvanına gedir və çox vaxt 404 alır.',
        en: 'they look the same, but without `https://` the browser takes `example.com` for a file on your own site: from the page `http://localhost:4041/menu` it goes to `http://localhost:4041/example.com`, which is mostly a 404.',
      },
    },
    {
      title: { az: 'dırnaqsız attribute', en: 'an attribute without quotes' },
      wrong: page('<img src="tee.svg" alt=a glass of tea>'),
      right: page('<img src="tee.svg" alt="a glass of tea">'),
      why: {
        az: 'dırnaq yoxdursa, dəyər birinci boşluqda bitir: `alt` yalnız `a` oldu. `glass`, `of` və `tea` isə mənasız ayrı attribute-lara çevrildi. (fayl qəsdən yoxdur ki, `alt` görünsün.)',
        en: 'without quotes, the value ends at the first space: the `alt` is only `a`. and `glass`, `of` and `tea` became separate attributes that mean nothing. (the file is missing on purpose, so that you see the `alt`.)',
      },
    },
    {
      title: { az: 'mətndə `<` yazmaq', en: 'writing a `<` in the text' },
      wrong: page('<p>write <tea> on the note</p>'),
      right: page('<p>write &lt;tea&gt; on the note</p>'),
      why: {
        az: '`<`-dan dərhal sonra hərf gəlsə, brauzer onu tag sayır. tanımadığı `<tea>` tag-ını göstərmir, xəta da vermir. `&lt;` ekranda `<`, `&gt;` isə `>` olur (less than, greater than).',
        en: 'when a letter comes right after `<`, the browser takes it for a tag. it does not show the unknown tag `<tea>` and gives no error. `&lt;` becomes a `<` on the screen and `&gt;` a `>` (less than, greater than).',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'element: açan tag, məzmun, bağlayan tag', en: 'an element: opening tag, content, closing tag' },
      { az: 'Enter sətri dəyişmir, element dəyişir', en: 'Enter does not make a new line, elements do' },
      { az: 'axırıncı açılan birinci bağlanır', en: 'what was opened last is closed first' },
      { az: '`<h1>`–`<h6>` başlıq, `<p>` abzas, `<ul>` və `<ol>` siyahı, `<li>` bənd', en: '`<h1>`–`<h6>` headings, `<p>` paragraph, `<ul>` and `<ol>` lists, `<li>` item' },
      { az: '`<a href="...">` link, `<img src="..." alt="...">` şəkil', en: '`<a href="...">` link, `<img src="..." alt="...">` picture' },
      { az: '`<br>` və `<img>` bağlanmır', en: '`<br>` and `<img>` are not closed' },
      { az: '`<head>`: `charset`, `<title>`. `<body>`: görünən hər şey', en: '`<head>`: `charset`, `<title>`. `<body>`: everything you see' },
    ],
    example: html(wholeDocument),
  },
  game: {
    kind: 'bug',
    task: { az: 'siyahıda artıq bir boş nöqtə görünür. hansı sətir günahkardır?', en: 'the list shows an extra empty dot. which line is to blame?' },
    example: html('<h1>menu</h1>\n<ul>\n  <li>tea</li>\n  <li>cake<li>\n  <li>jam</li>\n</ul>\n<p>\n  <a href="news.html">news</a>\n</p>'),
    bugLine: 4,
    explanation: {
      az: 'bağlayan tag-da `/` yoxdur: `<li>` yazılıb, `</li>` lazımdır. brauzer bunu yeni, boş bir bənd saydı.',
      en: 'the closing tag has no `/`: it says `<li>`, and it should be `</li>`. the browser took it for a new, empty item.',
    },
    fixed: page('<h1>menu</h1>\n<ul>\n  <li>tea</li>\n  <li>cake</li>\n  <li>jam</li>\n</ul>\n<p>\n  <a href="news.html">news</a>\n</p>'),
  },
  quiz,
  kamran,
  links: [
    { title: 'MDN: basic HTML syntax', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax' },
    { title: 'MDN: what’s in the head?', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Webpage_metadata' },
    { title: 'MDN: the element <a>', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a' },
    { title: 'MDN: the element <img>', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img' },
    { title: 'W3C: which alt text? a decision tree', url: 'https://www.w3.org/WAI/tutorials/images/decision-tree/' },
    { title: 'the HTML standard', url: 'https://html.spec.whatwg.org/multipage/' },
  ],
}
