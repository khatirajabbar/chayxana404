import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  AsManyAsFit, Blocks, CutOff, InLine, LaptopFirst, NextLine, OneRow, PhoneFirst, PokesOut, RealPage, Scrolls, Shrinks, SideAndMain, TableProps,
  TakesTheRest, TinyPage, ToTheEnds, TwoColumns, WidthOnSpan, WrongOrder,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const css = (code: string): Example => ({ language: 'css', code })
// The colours and the text size of the small pages. They are the same everywhere, so they stay in "the whole file".
const looks = '<style>\n  body { font: 24px sans-serif; }\n  .menu > * {\n    padding: 10px;\n    border: 3px solid;\n    background: gold;\n  }\n</style>\n\n'
const page = (rules: string, elements: string): Example => ({
  language: 'html', before: looks, code: `<style>\n${rules.replace(/^(?=.)/gm, '  ')}\n</style>\n\n${elements}`, showsPage: true,
})
// The same page as on a phone and on a wider screen.
const inBoth = (rules: string, elements: string): Example => ({ ...page(rules, elements), widths: [320, 700] })

const opening: Scene = {
  cast: { left: 'kamran', right: 'lale' },
  Props: TableProps,
  shots: [
    { seconds: 2, speaker: 'lale', moods: { lale: 'happy' }, text: { az: 'yeni masa: üç yer yan-yana!', en: 'a new table: three places in a row!' } },
    {
      seconds: 2.2, speaker: 'kamran', moods: { kamran: 'shocked', lale: 'happy' },
      text: { az: 'mən dəhlizdə otururam. dəhliz dardır!', en: 'i sit in the corridor. it’s narrow!' },
    },
    { seconds: 1.8, speaker: 'lale', moods: { lale: 'smug', kamran: 'shocked' }, text: { az: 'itələ, sığar!', en: 'push, it will fit!' } },
    {
      seconds: 2.2, speaker: 'kamran', moods: { kamran: 'crying', lale: 'shocked' },
      text: { az: 'mürəbbəm divarın o biri üzündə qaldı!', en: 'my jam is behind the wall now!' },
    },
    {
      seconds: 2.4, speaker: 'lale', moods: { lale: 'loving', kamran: 'happy' },
      text: { az: 'onda dar yerdə üst-üstə düzək!', en: 'then we stack it where it’s narrow!' },
    },
  ],
}

const flow: Part = {
  title: { az: 'heç nə yazmasan', en: 'when you write nothing' },
  paragraphs: [
    {
      az: 'layout elementlərin səhifədə necə düzülməsidir. sən heç nə yazmasan, brauzer onları normal flow ilə düzür. `<p>`, `<h2>`, `<div>` kimi block elementlər yeni sətirdən başlayır və bütün eni tutur. `<a>`, `<strong>`, `<span>` kimi inline elementlər isə sözlər kimi sətrin içində durur.',
      en: 'layout is how the elements are placed on the page. if you write nothing, the browser uses normal flow. block elements like `<p>`, `<h2>` and `<div>` start on a new line and take the whole width. inline elements like `<a>`, `<strong>` and `<span>` stand in the line like words.',
    },
    {
      az: 'normal flow onsuz da dar ekrana uyğunlaşır: mətn sığmayanda növbəti sətrə keçir. ona görə əvvəlcə CSS-siz oxunan HTML yaz, sonra yalnız lazım olan yerdə layout əlavə et.',
      en: 'normal flow already adapts to a narrow screen: text that doesn’t fit goes to the next line. so first write HTML that can be read without CSS, then add a layout only where you need one.',
    },
    {
      az: 'inline elementə `width` təsir etmir (şəkil istisnadır). en lazımdırsa, `display` property-sini dəyiş: `display: block` onu block edir, `display: inline-block` isə sətirdə saxlayır, amma ona en verməyə imkan yaradır.',
      en: '`width` does nothing on an inline element (pictures are an exception). if you need a width, change the property `display`: `display: block` makes it a block, and `display: inline-block` keeps it in the line but lets you give it a width.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma heç nəyi düzmür, hər şey özü düzülür. dar və enli səhifəyə bax:', en: 'dolma arranges nothing, things arrange themselves. look at the narrow and the wide page:' },
  choices: [
    {
      label: { az: 'block', en: 'block' },
      mood: 'sleepy',
      says: { az: 'alt-alta.', en: 'stacked.' },
      example: { ...page('p { background: gold; }', '<p>tea</p>\n<p>cake</p>\n<p>jam</p>'), widths: [320, 700] },
      meaning: {
        az: 'hər `<p>` öz sətrindədir və sarı fon göstərir ki, o, bütün eni tutur, mətn qısa olsa da. səhifə enlənəndə qutular da enlənir.',
        en: 'every `<p>` has its own line, and the yellow background shows that it takes the whole width, although the text is short. when the page gets wider, the boxes do too.',
      },
      Picture: Blocks,
    },
    {
      label: { az: 'inline', en: 'inline' },
      mood: 'calm',
      says: { az: 'axır.', en: 'flowing.' },
      example: { ...page('strong { background: gold; }', '<p>today we have <strong>tea</strong>,\n  <strong>cake</strong> and\n  <strong>jam</strong> for you.</p>'), widths: [320, 700] },
      meaning: {
        az: '`<strong>` yalnız öz sözü qədər yer tutur və cümlənin içində qalır. dar səhifədə cümlə növbəti sətrə keçir, onlar da onunla birlikdə.',
        en: '`<strong>` takes only as much room as its word and stays inside the sentence. on the narrow page the sentence goes on in the next line, and they go with it.',
      },
      Picture: InLine,
    },
    {
      label: same('`inline-block`'),
      mood: 'smug',
      says: { az: 'enləndi.', en: 'wider.' },
      example: page('span { width: 150px; background: gold; }\n.wide { display: inline-block; }', '<p><span>tea</span></p>\n<p><span class="wide">cake</span></p>'),
      meaning: {
        az: 'hər iki `<span>`-a 150px yazılıb. çayda bu heç nə etmədi, çünki o, inline-dır. tort isə `inline-block` oldu və enini aldı.',
        en: 'both `<span>` elements have 150px. for the tea it did nothing, because it is inline. the cake became `inline-block` and got its width.',
      },
      Picture: WidthOnSpan,
    },
  ],
}

const three = '<div class="menu">\n  <div>tea</div>\n  <div>cake</div>\n  <div>jam</div>\n</div>'

const flex: Part = {
  title: { az: 'flexbox: bir sıra', en: 'flexbox: one row' },
  paragraphs: [
    {
      az: '`display: flex` valideynə yazılır və onun birbaşa uşaqlarını bir sıraya düzür. `gap` qonşuların arasındakı məsafədir. sütun istəyirsənsə, `flex-direction: column` yaz.',
      en: '`display: flex` is written on the parent, and puts its direct children in a row. `gap` is the space between neighbours. if you want a column, write `flex-direction: column`.',
    },
    {
      az: '`justify-content` boş yeri sıra boyu bölür: `space-between` birincini əvvələ, axırıncını sona qoyur. `align-items: center` isə hündürlüyü fərqli olanları ortadan düzür.',
      en: '`justify-content` shares out the free space along the row: `space-between` puts the first one at the start and the last one at the end. `align-items: center` lines up things of different height by their middle.',
    },
    {
      az: '`flex: 1` uşağa yazılır: qalan boş yeri götür. flexbox özü növbəti sətrə keçmir. bunu istəyirsənsə, valideynə `flex-wrap: wrap` yaz.',
      en: '`flex: 1` is written on a child: take the free space that is left. flexbox does not go to a next line by itself. if you want that, write `flex-wrap: wrap` on the parent.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri yeməkləri bir üfürməyə sıraya düzür. necə düzsün?', en: 'xəzri blows the food into a row. how should it stand?' },
  choices: [
    {
      label: { az: 'sıra', en: 'a row' },
      mood: 'happy',
      says: { az: 'vıyy! hamı sıraya!', en: 'whoosh! everybody in a row!' },
      example: inBoth('.menu { display: flex; gap: 10px; }', three),
      meaning: {
        az: 'üç `<div>` alt-alta durmalı idi, amma valideyn `flex` olduğu üçün yan-yanadır. hər biri məzmunu qədər yer tutur, aralarında 10px var.',
        en: 'three `<div>` elements would normally be stacked, but the parent is `flex`, so they stand next to each other. each is as wide as its content, with 10px between them.',
      },
      Picture: OneRow,
    },
    {
      label: same('`space-between`'),
      mood: 'smug',
      says: { az: 'qiyməti o başa üfürdüm.', en: 'i blew the price to the other end.' },
      example: inBoth('.menu {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.tea { font-size: 44px; }', '<div class="menu">\n  <div class="tea">tea</div>\n  <div>5 manat</div>\n</div>'),
      meaning: {
        az: 'bütün boş yer ikisinin arasına düşdü. çayın yazısı böyükdür, ona görə qutusu hündürdür, `align-items: center` qiyməti onun ortasına gətirdi. saytların yuxarı zolağı tez-tez belə yazılır.',
        en: 'all the free space went between the two. the tea has bigger text, so its box is taller, and `align-items: center` moved the price to the middle of it. the bar at the top of a site is often written like this.',
      },
      Picture: ToTheEnds,
    },
    {
      label: same('`flex: 1`'),
      mood: 'shocked',
      says: { az: 'ortadakı bütün yeri oğurladı! bunu mən etməliydim!', en: 'the middle one stole all the space! that’s my job!' },
      example: inBoth('.menu { display: flex; gap: 10px; }\n.search { flex: 1; }', '<div class="menu">\n  <div>tea</div>\n  <div class="search">search</div>\n  <div>ok</div>\n</div>'),
      meaning: {
        az: 'iki kənar qutu öz məzmunu qədərdir, axtarış isə qalan yerin hamısını götürür. səhifəni enləndir: yalnız o böyüyür.',
        en: 'the two outer boxes are as wide as their content, and the search takes everything that is left. make the page wider: only the search grows.',
      },
      Picture: TakesTheRest,
    },
    {
      label: same('`flex-wrap`'),
      mood: 'calm',
      says: { az: 'sığmayanlar aşağı mərtəbəyə.', en: 'whoever doesn’t fit goes one floor down.' },
      example: inBoth('.menu {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}', '<div class="menu">\n  <div>black tea</div>\n  <div>green tea</div>\n  <div>honey cake</div>\n  <div>cherry jam</div>\n</div>'),
      meaning: {
        az: 'enli səhifədə hamısı bir sıradadır, dar səhifədə isə sığmayanlar növbəti sətrə keçir. hər sətir ayrıca düzülür, ona görə aşağıdakılar yuxarıdakıların altına düz düşmür.',
        en: 'on the wide page all of them are in one row, on the narrow page the ones that don’t fit go to the next line. each line is arranged on its own, so the boxes don’t line up with the ones above.',
      },
      Picture: NextLine,
    },
  ],
}

const four = '<div class="menu">\n  <div>tea</div>\n  <div>honey cake</div>\n  <div>jam</div>\n  <div>soup</div>\n</div>'

const grid: Part = {
  title: { az: 'grid: sətir və sütunlar', en: 'grid: rows and columns' },
  paragraphs: [
    {
      az: '`display: grid` də valideynə yazılır. `grid-template-columns` sütunları deyir: `1fr 1fr` iki bərabər sütundur. `fr` boş yerin payıdır, `2fr 1fr` yazsan, birinci sütun iki pay alır. uşaqlar xanaları sıra ilə doldurur, sətirlər özü yaranır.',
      en: '`display: grid` is also written on the parent. `grid-template-columns` describes the columns: `1fr 1fr` means two equal ones. `fr` is a share of the free space, so with `2fr 1fr` the first column gets two shares. the children fill the cells one after another, and the rows appear by themselves.',
    },
    {
      az: 'nə vaxt hansı? bir sıra və ya bir sütun lazımdırsa, flexbox. həm sətirlər, həm sütunlar bir-birinə uyğun olmalıdırsa, grid. flexbox-da yeri məzmun müəyyən edir, grid-də isə sən əvvəlcədən cədvəl qurursan. ikisini birlikdə də işlətmək olar: xananın içi flex ola bilər.',
      en: 'when which one? for one row or one column, flexbox. when both rows and columns have to line up, grid. in flexbox the content decides about the space, in grid you build the table first. you can use both together: the inside of a cell can be flex.',
    },
    {
      az: '`repeat(3, 1fr)` elə `1fr 1fr 1fr` deməkdir. `repeat(auto-fit, minmax(200px, 1fr))` isə belə oxunur: sütunlar ən azı 200px olsun, neçəsi sığırsa, o qədər düz, qalan yeri aralarında böl.',
      en: '`repeat(3, 1fr)` is the same as `1fr 1fr 1fr`. and `repeat(auto-fit, minmax(200px, 1fr))` reads like this: columns of at least 200px, as many as fit, and share the rest of the space between them.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz hər şeyi xanalara yazmağı sevir. cədvəl necə olsun?', en: 'nərgiz likes everything in cells. what should the table be like?' },
  choices: [
    {
      label: same('`1fr 1fr`'),
      mood: 'happy',
      says: { az: 'iki sütun, bərabər. gözüm dincəldi.', en: 'two columns, equal. how relaxing.' },
      example: inBoth('.menu {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n}', four),
      meaning: {
        az: 'iki sütun yazdın, dörd uşaq var, ona görə iki sətir yarandı. sütunlar hər sətirdə eyni yerdədir, sözlərin uzunluğu fərqli olsa da.',
        en: 'you wrote two columns, and there are four children, so there are two rows. the columns are in the same place in every row, although the words have different lengths.',
      },
      Picture: TwoColumns,
    },
    {
      label: same('`120px 1fr`'),
      mood: 'calm',
      says: { az: 'siyahı solda, 120. qalanı sizindir.', en: 'the list on the left, 120. the rest is yours.' },
      example: inBoth('.menu {\n  display: grid;\n  grid-template-columns: 120px 1fr;\n  gap: 10px;\n}', '<div class="menu">\n  <div>list</div>\n  <div>our tea comes from Lankaran</div>\n</div>'),
      meaning: {
        az: 'birinci sütun həmişə 120px-dir, `1fr` isə qalan yerdir. qutuların hündürlüyü də eynidir: bir sətirdə duran xanalar birlikdə uzanır.',
        en: 'the first column is always 120px, and `1fr` is what is left. the boxes also have the same height: cells in one row stretch together.',
      },
      Picture: SideAndMain,
    },
    {
      label: same('`auto-fit`'),
      mood: 'shocked',
      says: { az: 'sütunları özü sayır?! mənə iş qalmadı!', en: 'it counts the columns by itself?! what’s left for me?!' },
      example: inBoth('.menu {\n  display: grid;\n  grid-template-columns:\n    repeat(auto-fit, minmax(200px, 1fr));\n  gap: 10px;\n}', three),
      meaning: {
        az: '320-də bir sütun sığır, 700-də üç. heç bir ayrıca qayda yazmadın: grid özü nə qədər yeri olduğuna baxır.',
        en: 'at 320 there is room for one column, at 700 for three. you wrote no extra rule for that: the grid looks at how much room it has.',
      },
      Picture: AsManyAsFit,
    },
  ],
}

const two = '<div class="menu">\n  <div>hot drinks</div>\n  <div>cakes</div>\n</div>'

const media: Part = {
  title: { az: 'media query: ekrana görə qayda', en: 'media queries: a rule for some screens' },
  paragraphs: [
    {
      az: 'responsive dizayn o deməkdir ki, eyni səhifə telefonda da, laptopda da rahatdır. çoxunu normal flow, flexbox və grid özü görür. qalanı üçün media query var: `@media (min-width: 600px) { … }` içindəki qaydalar yalnız səhifənin eni ən azı 600px olanda işləyir.',
      en: 'responsive design means that the same page is comfortable on a phone and on a laptop. normal flow, flexbox and grid do much of it by themselves. for the rest there are media queries: the rules inside `@media (min-width: 600px) { … }` work only when the page is at least 600px wide.',
    },
    {
      az: 'layout-un dəyişdiyi en breakpoint adlanır. onu telefon modelinə görə yox, öz səhifənə görə seç: məzmun harada sıxılırsa və ya çox uzanırsa.',
      en: 'the width where the layout changes is called a breakpoint. don’t choose it for a phone model, choose it for your page: where the content gets squeezed or stretched too much.',
    },
    {
      az: 'mobile first: əvvəlcə dar ekranı yaz (adətən bir sütun), sonra `min-width` ilə enli ekrana əlavə et. media query qaydanı daha dəqiq etmir, ona görə cascade-də yenə sıra həll edir: `@media` əsas qaydadan aşağıda durmalıdır.',
      en: 'mobile first: write the narrow screen first (usually one column), then add things for wide screens with `min-width`. a media query does not make a rule more exact, so in the cascade the order still decides: `@media` has to stand after the main rule.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə masanı dar yerdə üst-üstə, enli yerdə yan-yana düzür. hər iki eni yoxla:', en: 'lalə stacks the table in a narrow place and spreads it in a wide one. try both widths:' },
  choices: [
    {
      label: { az: 'əvvəl telefon', en: 'phone first' },
      mood: 'happy',
      says: { az: 'əvvəl dəhliz, sonra zal!', en: 'first the corridor, then the hall!' },
      example: inBoth('.menu { display: grid; gap: 10px; }\n\n@media (min-width: 600px) {\n  .menu { grid-template-columns: 1fr 1fr; }\n}', two),
      meaning: {
        az: 'əsas qayda sadədir: bir sütun. 320-də şərt doğru deyil, ona görə belə qalır. 700-də media query işə düşür və ikinci sütunu əlavə edir.',
        en: 'the main rule is simple: one column. at 320 the condition is not true, so it stays like that. at 700 the media query starts to work and adds the second column.',
      },
      Picture: PhoneFirst,
    },
    {
      label: { az: 'əvvəl laptop', en: 'laptop first' },
      mood: 'calm',
      says: { az: 'eyni masa, tərsinə düşündüm.', en: 'the same table, i just thought backwards.' },
      example: inBoth('.menu {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n}\n\n@media (max-width: 599px) {\n  .menu { grid-template-columns: 1fr; }\n}', two),
      meaning: {
        az: '`max-width: 599px` “eni ən çoxu 599 olanda” deməkdir. nəticə eynidir, amma əvvəlcə iki sütun yazıb, sonra onu telefon üçün geri götürürsən. böyük səhifələrdə belə geri götürmələr çoxalır.',
        en: '`max-width: 599px` means “when it is at most 599 wide”. the result is the same, but first you write two columns and then take them back for phones. on big pages there is more and more to take back.',
      },
      Picture: LaptopFirst,
    },
    {
      label: { az: '`@media` yuxarıda', en: '`@media` on top' },
      mood: 'shocked',
      says: { az: 'zal boşdur, masa yenə alt-altadır?!', en: 'the hall is empty, and it’s still stacked?!' },
      example: inBoth('@media (min-width: 600px) {\n  .menu { grid-template-columns: 1fr 1fr; }\n}\n\n.menu {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 10px;\n}', two),
      meaning: {
        az: '700-də şərt doğrudur, amma aşağıdakı qayda sonra gəlir və sütunları yenə birə endirir. selector-lar eynidir, ona görə axırıncı qalib gəlir.',
        en: 'at 700 the condition is true, but the rule after it comes later and sets one column again. the selectors are the same, so the last one wins.',
      },
      Picture: WrongOrder,
    },
  ],
}

const phone = { az: 'Chrome-un telefon rejimi, ekranın eni 390px', en: 'Chrome in phone mode, with a screen 390px wide' }
const inHead = (meta: string, prints: string): Example => ({
  language: 'html', code: `<head>\n  <title>menu</title>\n${meta}</head>`, prints, outputTitle: phone,
})

const viewport: Part = {
  title: { az: 'telefona düzünü de', en: 'tell the phone the truth' },
  paragraphs: [
    {
      az: 'viewport səhifənin göründüyü sahədir, media query onun eninə baxır. köhnə saytlar telefon üçün yazılmayıb. ona görə telefon brauzerləri səhifəni əvvəlcə enli (adətən 980px) çəkir, sonra kiçildib ekrana sığışdırır.',
      en: 'the viewport is the area where the page is shown, and media queries look at its width. old websites were not made for phones. so phone browsers first draw the page wide (usually 980px), and then shrink it to fit the screen.',
    },
    {
      az: '`<meta name="viewport" content="width=device-width">` bunu söndürür: səhifənin eni telefonun öz enidir. onsuz media query-lər telefonu laptop sayır. bu sətir hər səhifənin `<head>`-ində olmalıdır.',
      en: '`<meta name="viewport" content="width=device-width">` turns that off: the page is as wide as the phone. without it, media queries take the phone for a laptop. this line belongs in the `<head>` of every page.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran telefonu sorğu-sual edir: enin neçədir? cavab bu sətirdən asılıdır:', en: 'kamran questions the phone: how wide are you? the answer depends on one line:' },
  choices: [
    {
      label: { az: 'sətir yoxdur', en: 'without the line' },
      mood: 'furious',
      says: { az: '980? 390 olduğunu bilirəm! yalan!', en: '980? i know you’re 390! a lie!' },
      example: inHead('', 'the page is 980px wide\n(min-width: 600px) is true'),
      meaning: {
        az: 'ekran 390-dır, amma səhifə özünü 980 sayır. ona görə enli ekranın qaydaları işləyir və hər şey xırda görünür: adam böyütməli olur.',
        en: 'the screen is 390 wide, but the page thinks it is 980. so the rules for wide screens work, and everything looks tiny: people have to zoom in.',
      },
      Picture: TinyPage,
    },
    {
      label: { az: 'sətir var', en: 'with the line' },
      mood: 'smug',
      says: { az: '390. etiraf qeydə alındı.', en: '390. confession recorded.' },
      example: inHead('  <meta name="viewport"\n    content="width=device-width">\n', 'the page is 390px wide\n(min-width: 600px) is false'),
      meaning: {
        az: 'səhifə telefonun əsl enini bilir. 600-lük şərt yanlışdır, deməli, dar ekran üçün yazdığın layout görünür, mətn də normal ölçüdədir.',
        en: 'the page knows the real width of the phone. the condition with 600 is false, so your layout for narrow screens is shown, with text of a normal size.',
      },
      Picture: RealPage,
    },
  ],
}

const card = (rules: string): Example => ({
  language: 'html',
  before: '<style>\n  body { font: 20px sans-serif; }\n  .shelf { border: 3px solid; }\n  .sign { background: gold; padding: 10px; }\n</style>\n\n',
  code: `<style>\n${rules.replace(/^/gm, '  ')}\n</style>\n\n<div class="shelf">\n  <div class="sign">tea, cake and jam</div>\n</div>`,
  showsPage: true,
})

const overflow: Part = {
  title: { az: 'qutuya sığmayanda', en: 'when it doesn’t fit the box' },
  paragraphs: [
    {
      az: 'məzmun qutusundan böyükdürsə, bu overflow-dur. brauzer onu adətən gizlətmir: qutudan çıxsa da, görünür, yoxsa vacib bir düymə itə bilərdi. telefonda isə belə bir element bütün səhifəni yana sürüşən edir.',
      en: 'when content is bigger than its box, that is overflow. normally the browser does not hide it: you can see it outside the box, because otherwise an important button could disappear. but on a phone, one such element makes the whole page scroll sideways.',
    },
    {
      az: '`overflow` property-si nə olacağını seçir: `visible` (adi hal, görünür), `auto` (lazım olsa, qutunun içində sürüşdürülür), `hidden` (sığmayan hissə kəsilir). ən yaxşısı səbəbi düzəltməkdir: sabit `width` əvəzinə `max-width: 100%`, yəni “valideyndən enli olma”.',
      en: 'the property `overflow` chooses what happens: `visible` (the normal case, you see it), `auto` (it scrolls inside the box if needed), `hidden` (what doesn’t fit is cut off). it is best to repair the cause: instead of a fixed `width`, `max-width: 100%`, which means “never wider than your parent”.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxudun lövhəsinə `width: 240px`, rəfə isə 150px yazılıb. nə olacaq?', en: 'noxud’s sign has `width: 240px`, and the shelf has 150px. what happens?' },
  choices: [
    {
      label: same('`visible`'),
      mood: 'smug',
      says: { az: 'bir az çıxır. bu, üslubdur!', en: 'it sticks out a bit. that’s style!' },
      example: card('.shelf { width: 150px; }\n.sign { width: 240px; }'),
      meaning: {
        az: '`overflow` yazılmayıb, ona görə `visible` işləyir: lövhə rəfdən çıxır, amma oxunur. səhifədə belə yer görsən, sabit en axtar.',
        en: 'there is no `overflow`, so it is `visible`: the sign leaves the shelf, but you can read it. when you see this on a page, look for a fixed width.',
      },
      Picture: PokesOut,
    },
    {
      label: same('`auto`'),
      mood: 'calm',
      says: { az: 'barmağınla çək, qalanı oradadır.', en: 'pull it with your finger, the rest is there.' },
      example: card('.shelf {\n  width: 150px;\n  overflow: auto;\n}\n.sign { width: 240px; }'),
      meaning: {
        az: 'rəfin içini yana sürüşdürmək olar, səhifə isə yerində qalır. enli cədvəllər və uzun kod sətirləri üçün yaxşıdır.',
        en: 'you can scroll inside the shelf, and the page stays where it is. good for wide tables and long lines of code.',
      },
      Picture: Scrolls,
    },
    {
      label: same('`hidden`'),
      mood: 'shocked',
      says: { az: 'mürəbbə hanı?! mürəbbəni kim kəsdi?!', en: 'where’s the jam?! who cut off the jam?!' },
      example: card('.shelf {\n  width: 150px;\n  overflow: hidden;\n}\n.sign { width: 240px; }'),
      meaning: {
        az: 'görünüş səliqəlidir, amma mətnin sonu itdi və heç nə bunu demir. yalnız itən hissə doğrudan da lazım deyilsə, işlət.',
        en: 'it looks tidy, but the end of the text is gone, and nothing tells you. use it only when nobody needs the part that disappears.',
      },
      Picture: CutOff,
    },
    {
      label: same('`max-width: 100%`'),
      mood: 'happy',
      says: { az: 'daraldı, amma hamısı buradadır!', en: 'it got narrower, but it’s all here!' },
      example: card('.shelf { width: 150px; }\n.sign {\n  box-sizing: border-box;\n  width: 240px;\n  max-width: 100%;\n}'),
      meaning: {
        az: 'lövhə 240 olmaq istəyir, amma valideyndən enli ola bilmir, ona görə 150-dir və mətn ikinci sətrə keçir. `border-box` lazımdır, yoxsa `padding` yenə kənara çıxardı. şəkillərə də çox vaxt `max-width: 100%` yazılır.',
        en: 'the sign wants to be 240, but it can’t be wider than its parent, so it is 150 and the text goes on in a second line. `border-box` is needed, or the `padding` would stick out again. pictures often get `max-width: 100%` too.',
      },
      Picture: Shrinks,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'two-headings', idea: 'flow',
    question: { az: 'zooparkın səhifəsində iki `<div>` ardıcıl yazılıb və heç bir CSS yoxdur. necə görünəcəklər?', en: 'on the page of a zoo there are two `<div>` elements, one after the other, and no CSS. how will they look?' },
    options: [
      { az: 'alt-alta, hər biri bütün enində', en: 'stacked, each one over the whole width' },
      { az: 'yan-yana, yarı-yarıya', en: 'next to each other, half and half' },
      { az: 'yan-yana, mətnləri qədər enli', en: 'next to each other, as wide as their text' },
    ],
    explanation: { az: '`<div>` block elementdir: yeni sətirdən başlayır və bütün eni tutur.', en: '`<div>` is a block element: it starts on a new line and takes the whole width.' },
  },
  {
    kind: 'choice', id: 'span-width', idea: 'flow',
    question: { az: '`<span>`-a `width: 200px` yazılıb, amma eni dəyişmir. nə kömək edər?', en: 'a `<span>` has `width: 200px`, but its width does not change. what helps?' },
    options: [same('`display: inline-block`'), same('`max-width: 200px`'), same('`overflow: visible`'), same('`gap: 200px`')],
    explanation: {
      az: '`<span>` inline-dır və `width` ona təsir etmir. `inline-block` olanda sətirdə qalır və enini alır.',
      en: '`<span>` is inline, and `width` does nothing there. as `inline-block` it stays in the line and gets its width.',
    },
  },
  {
    kind: 'choice', id: 'zoo-bar', idea: 'flex',
    question: { az: 'yuxarı zolaqda zooparkın adı əvvəldə, “bilet” düyməsi sonda durmalıdır. zolaq `display: flex`-dir. daha nə yazılsın?', en: 'in the bar at the top, the name of the zoo has to be at the start and the button “tickets” at the end. the bar is `display: flex`. what else does it need?' },
    options: [same('`justify-content: space-between`'), same('`flex-direction: column`'), same('`align-items: center`'), same('`flex-wrap: wrap`')],
    explanation: {
      az: '`space-between` boş yeri aralarına qoyur, birinci əvvələ, axırıncı sona düşür. `align-items` isə hündürlüyə aiddir.',
      en: '`space-between` puts the free space between them, so the first is at the start and the last at the end. `align-items` is about the height.',
    },
  },
  {
    kind: 'choice', id: 'animal-cards', idea: 'grid',
    question: { az: 'heyvan kartları üç bərabər sütunda durmalı, sətirlər də, sütunlar da bir-birinə uyğun olmalıdır. nə uyğundur?', en: 'cards of animals should stand in three equal columns, with rows and columns lined up. what fits?' },
    options: [
      same('`display: grid` + `repeat(3, 1fr)`'),
      same('`display: flex` + `gap: 3px`'),
      same('`display: inline-block` + `1fr`'),
      same('`display: block` + `width: 3fr`'),
    ],
    explanation: {
      az: 'həm sətir, həm sütun lazımdırsa, grid. `repeat(3, 1fr)` üç bərabər sütun deməkdir, `fr` isə yalnız grid-də var.',
      en: 'when rows and columns both matter, it is grid. `repeat(3, 1fr)` means three equal columns, and `fr` only exists in grid.',
    },
  },
  {
    kind: 'choice', id: 'query-at-500', idea: 'media',
    question: { az: 'səhifənin eni 500px-dir. neçə sütun olacaq?', en: 'the page is 500px wide. how many columns will there be?' },
    example: css('.animals {\n  display: grid;\n  grid-template-columns: 1fr;\n}\n\n@media (min-width: 700px) {\n  .animals {\n    grid-template-columns: 1fr 1fr 1fr;\n  }\n}'),
    options: [same('1'), same('2'), same('3')],
    explanation: { az: '`min-width: 700px` “ən azı 700” deməkdir. 500 azdır, ona görə yalnız əsas qayda işləyir.', en: '`min-width: 700px` means “at least 700”. 500 is less, so only the main rule works.' },
  },
  {
    kind: 'choice', id: 'mobile-first', idea: 'media',
    question: { az: 'mobile first nə deməkdir?', en: 'what does mobile first mean?' },
    options: [
      { az: 'əvvəl dar ekran yazılır, sonra enliyə əlavə olunur', en: 'narrow screens first, then extras for wide ones' },
      { az: 'sayt yalnız telefonda açılır', en: 'the site opens on phones only' },
      { az: 'telefonlar üçün ayrıca ikinci sayt yazılır', en: 'phones get a second website of their own' },
      { az: 'səhifə telefonda daha tez yüklənir', en: 'the page loads faster on phones' },
    ],
    explanation: { az: 'səhifə birdir. əsas qaydalar dar ekran üçündür, `min-width` isə enli ekrana əlavələr gətirir.', en: 'it is one page. the main rules are for narrow screens, and `min-width` adds things for wide ones.' },
  },
  {
    kind: 'choice', id: 'tiny-text', idea: 'viewport',
    question: { az: 'laptopda hər şey yaxşıdır. telefonda isə səhifə laptopdakı kimi düzülüb və çox xırdadır, media query-lər işləmir. əvvəlcə nəyə baxırsan?', en: 'on a laptop everything is fine. on a phone the page looks like on the laptop, but tiny, and the media queries don’t work. what do you check first?' },
    options: [
      { az: '`<head>`-də viewport sətri varmı', en: 'whether the viewport line is in the `<head>`' },
      { az: 'telefonun interneti yavaşdırmı', en: 'whether the internet of the phone is slow' },
      { az: '`<div>`-lərin sayı çoxdurmu', en: 'whether there are too many `<div>` elements' },
    ],
    explanation: {
      az: 'viewport sətri olmayanda telefon səhifəni adətən 980px enində çəkib kiçildir. onda enli ekranın qaydaları işləyir.',
      en: 'without the viewport line, a phone usually draws the page 980px wide and shrinks it. then the rules for wide screens work.',
    },
  },
  {
    kind: 'choice', id: 'giraffe', idea: 'overflow',
    question: { az: 'zürafənin 900px-lik şəkli telefonda səhifəni yana sürüşdürür. şəkli kəsmədən necə düzəldirsən?', en: 'a picture of a giraffe, 900px wide, makes the page scroll sideways on a phone. how do you fix it without cutting the picture?' },
    options: [same('`img { max-width: 100%; }`'), same('`img { overflow: visible; }`'), same('`body { overflow: hidden; }`'), same('`img { min-width: 900px; }`')],
    explanation: {
      az: '`max-width: 100%` şəkli valideyninin enindən çıxmağa qoymur. `overflow: hidden` isə artıq hissəni kəsərdi.',
      en: 'with `max-width: 100%` the picture never gets wider than its parent. `overflow: hidden` would cut off a part of it.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'kamran-parent', idea: 'flex',
    question: { az: 'üç kart yan-yana durmalıdır. `display: flex` kimin üstündə tapılmalıdır?', en: 'three cards should stand in a row. on whom should `display: flex` be found?' },
    options: [
      { az: 'kartların valideynində', en: 'on the parent of the cards' },
      { az: 'hər kartın özündə', en: 'on each of the cards' },
      { az: 'yalnız birinci kartda', en: 'on the first card only' },
    ],
    explanation: { az: '`display: flex` valideynə yazılır və onun birbaşa uşaqlarını düzür.', en: '`display: flex` is written on the parent and arranges its direct children.' },
  },
  {
    kind: 'choice', id: 'kamran-fr', idea: 'grid',
    question: { az: 'iki sütun var: `2fr 1fr`. boş yer necə bölünüb?', en: 'there are two columns: `2fr 1fr`. how was the free space shared?' },
    options: [
      { az: 'birinciyə iki pay, ikinciyə bir pay', en: 'two shares for the first, one for the second' },
      { az: 'birinciyə 2 piksel, ikinciyə 1 piksel', en: '2 pixels for the first, 1 pixel for the second' },
      { az: 'ikisinə də bərabər', en: 'equally between both' },
    ],
    explanation: { az: '`fr` boş yerin payıdır, piksel deyil.', en: '`fr` is a share of the free space, not a pixel.' },
  },
  {
    kind: 'choice', id: 'kamran-breakpoint', idea: 'media',
    question: { az: 'breakpoint-i necə seçirlər?', en: 'how do you choose a breakpoint?' },
    options: [
      { az: 'öz məzmunun harada sıxılırsa, orada', en: 'where your own content gets squeezed' },
      { az: 'ən məşhur telefonun eninə görə', en: 'by the width of the most famous phone' },
      { az: 'həmişə 600px olmalıdır', en: 'it always has to be 600px' },
    ],
    explanation: { az: 'telefonların eni çoxdur və dəyişir. məzmunun isə özün görürsən: harada pozulursa, layout-u orada dəyiş.', en: 'phones have many widths, and they change. but your content you can see: change the layout where it starts to look bad.' },
  },
  {
    kind: 'choice', id: 'kamran-hidden', idea: 'overflow',
    question: { az: 'qutuda `overflow: hidden` var. sığmayan mətnə nə olub?', en: 'a box has `overflow: hidden`. what happened to the text that didn’t fit?' },
    options: [
      { az: 'kəsilib, görünmür', en: 'it was cut off, nobody sees it' },
      { az: 'qutudan kənarda görünür', en: 'it is visible outside the box' },
      { az: 'yazısı kiçilib və sığıb', en: 'its letters got smaller, and it fits' },
    ],
    explanation: { az: '`hidden` artıq hissəni gizlədir. adi hal `visible`-dır, orada mətn kənarda görünür.', en: '`hidden` hides the extra part. the normal case is `visible`, where the text shows outside.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'əvvəl normal flow, sonra bir sıra üçün flexbox, sətir və sütunlar üçün grid. dar ekranı əvvəl yaz, enli ekrana media query ilə əlavə et.',
    en: 'first normal flow, then flexbox for one row, and grid for rows and columns. write the narrow screen first, and add to it for wide screens with media queries.',
  },
  opening,
  parts: [flow, flex, grid, media, viewport, overflow],
  mistakes: [
    {
      title: { az: '`flex` uşaqların üstündə', en: '`flex` on the children' },
      wrong: { ...page('.food { display: flex; }', '<div class="menu">\n  <div class="food">tea</div>\n  <div class="food">cake</div>\n</div>') },
      right: { ...page('.menu { display: flex; }', '<div class="menu">\n  <div class="food">tea</div>\n  <div class="food">cake</div>\n</div>') },
      why: {
        az: '`display: flex` öz uşaqlarını düzür, qonşularını yox. burada `.food`-un içində yalnız mətn var, ona görə heç nə dəyişmir. onu valideynə yaz.',
        en: '`display: flex` arranges its own children, not its neighbours. here `.food` contains only text, so nothing changes. write it on the parent.',
      },
    },
    {
      title: { az: 'sabit böyük en', en: 'a big fixed width' },
      wrong: inBoth('.menu { width: 600px; }', '<div class="menu">\n  <div>tea, honey cake, cherry jam and soup</div>\n</div>'),
      right: inBoth('.menu { max-width: 600px; }', '<div class="menu">\n  <div>tea, honey cake, cherry jam and soup</div>\n</div>'),
      why: {
        az: '`width: 600px` telefonda da 600-dür: səhifə yana sürüşür və mətnin yalnız bir hissəsi görünür. `max-width: 600px` isə “600-dən enli olma” deməkdir: enli ekranda eynidir, dar ekranda daralır.',
        en: '`width: 600px` is 600 on a phone too: the page scrolls sideways, and you see only a part of the text. `max-width: 600px` means “not wider than 600”: the same on a wide screen, and narrower on a narrow one.',
      },
    },
    {
      title: { az: 'sona itələmək üçün `margin`', en: 'pushing to the end with `margin`' },
      wrong: inBoth('.menu { display: flex; }\n.price { margin-left: 120px; }', '<div class="menu">\n  <div>tea</div>\n  <div class="price">5</div>\n</div>'),
      right: inBoth('.menu {\n  display: flex;\n  justify-content: space-between;\n}', '<div class="menu">\n  <div>tea</div>\n  <div class="price">5</div>\n</div>'),
      why: {
        az: '120 bir ekranda gözəyarı seçilib, başqa endə qiymət sona çatmır. `space-between` rəqəm yox, qaydadır: istənilən endə işləyir.',
        en: '120 was chosen by eye on one screen, and at another width the price doesn’t reach the end. `space-between` is not a number but a rule: it works at any width.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'block alt-alta durur, inline sətrin içində.', en: 'blocks are stacked, inline elements stand in the line.' },
      { az: '`display: flex` və `display: grid` valideynə yazılır.', en: '`display: flex` and `display: grid` are written on the parent.' },
      { az: 'bir sıra: flexbox. sətir və sütunlar: grid.', en: 'one row: flexbox. rows and columns: grid.' },
      { az: 'əvvəl dar ekran, sonra `@media (min-width: …)`, aşağıda.', en: 'the narrow screen first, then `@media (min-width: …)` after it.' },
      { az: 'hər səhifəyə viewport sətri.', en: 'the viewport line in every page.' },
      { az: 'sabit `width` əvəzinə çox vaxt `max-width` yaxşıdır.', en: '`max-width` is often better than a fixed `width`.' },
    ],
    example: css('.menu {\n  display: grid;\n  gap: 10px;\n}\n\n@media (min-width: 600px) {\n  .menu {\n    grid-template-columns: 1fr 1fr;\n  }\n}'),
  },
  game: {
    kind: 'pairs',
    task: { az: 'nə istədiyini onu edən CSS ilə birləşdir.', en: 'match what you want with the CSS that does it.' },
    pairs: [
      [{ az: 'uşaqlar bir sıraya düzülsün', en: 'put the children in one row' }, same('`display: flex`')],
      [{ az: 'sığmayanlar növbəti sətrə keçsin', en: 'whatever doesn’t fit goes to the next line' }, same('`flex-wrap: wrap`')],
      [{ az: 'qonşuların arası 16px olsun', en: 'keep 16px between neighbours' }, same('`gap: 16px`')],
      [{ az: 'iki bərabər sütun olsun', en: 'make two equal columns' }, same('`grid-template-columns: 1fr 1fr`')],
      [{ az: 'yalnız səhifə ən azı 600px olanda işləsin', en: 'only when the page is at least 600px wide' }, same('`@media (min-width: 600px)`')],
      [{ az: 'valideynindən enli olmasın', en: 'never be wider than the parent' }, same('`max-width: 100%`')],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'MDN: introduction to CSS layout (normal flow)', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Introduction' },
    { title: 'MDN: flexbox', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox' },
    { title: 'MDN: grids', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids' },
    { title: 'MDN: grid or flexbox?', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Relationship_with_other_layout_methods' },
    { title: 'MDN: media queries, mobile first and breakpoints', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Media_queries' },
    { title: 'MDN: responsive design and the viewport line', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design' },
    { title: 'MDN: overflowing content', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Overflow' },
  ],
}
