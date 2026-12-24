import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  BoxesProps, BoxForLooks, Chapters, CutOut, Door, GoodSteps, MissingStep, NamedBoxes, OnlyBold, OnlyBoxes, OnTheSide, PaintedBell,
  PictureWithText, RealBell, TableWithNames, TableWithoutNames,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const html = (code: string): Example => ({ language: 'html', code })

// The page, and under it what Chrome has in its accessibility tree for this page. Lines of plain text are left out.
const inChrome = (code: string, prints: string): Example => ({
  language: 'html', code, showsPage: true, prints,
  outputTitle: { az: 'Chrome-un accessibility tree-si', en: 'the accessibility tree in Chrome' },
})

const teaSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='60' height='84'>
  <path d='M14 4 C16 24 20 28 18 34 C4 48 8 74 30 74 C52 74 56 48 42 34 C40 28 44 24 46 4 Z' fill='white' stroke='black' stroke-width='3'/>
  <path d='M17 20 C18 28 20 30 18 34 C4 48 8 74 30 74 C52 74 56 48 42 34 C40 30 42 28 43 20 Z' fill='brown' stroke='black' stroke-width='3'/>
  <path d='M4 80 H56' stroke='black' stroke-width='5'/>
</svg>`
const cellLines = '<!-- lines around the cells, so that you can see them -->\n<style>th, td { border: 1px solid; padding: 4px 12px; }</style>\n\n'

const opening: Scene = {
  cast: { left: 'dolma', behind: 'kamran', right: 'noxud' },
  Props: BoxesProps,
  shots: [
    {
      seconds: 2.2, speaker: 'noxud', moods: { noxud: 'happy', kamran: 'calm', dolma: 'asleep' },
      text: { az: 'hər şeyi qutulara yığdım! gör necə səliqəlidir!', en: 'i put everything into boxes! so tidy!' },
    },
    {
      seconds: 1.8, speaker: 'kamran', moods: { kamran: 'smug', noxud: 'happy', dolma: 'asleep' },
      text: { az: 'çay hansındadır?', en: 'which one has the tea?' },
    },
    {
      seconds: 1.8, speaker: 'noxud', moods: { noxud: 'shocked', kamran: 'smug', dolma: 'sleepy' },
      text: { az: '...qutuda.', en: '...the box.' },
    },
    { seconds: 1.6, speaker: 'dolma', moods: { dolma: 'calm', noxud: 'crying', kamran: 'calm' }, text: { az: 'adlar.', en: 'names.' } },
    {
      seconds: 2.4, speaker: 'kamran', moods: { kamran: 'happy', noxud: 'loving', dolma: 'asleep' },
      text: { az: 'hər qutunun adı var. iş bağlandı!', en: 'every box has a name. case closed!' },
    },
  ],
}

const regions: Part = {
  title: { az: 'adsız qutu və adlı qutu', en: 'a box without a name, and with one' },
  paragraphs: [
    {
      az: '`<div>` mənası olmayan qutudur: elementləri bir yerə yığır və içində nə olduğunu demir. mətnin içində eyni işi `<span>` görür.',
      en: '`<div>` is a box without a meaning: it holds elements together and does not say what is in it. inside a line of text, `<span>` does the same job.',
    },
    {
      az: 'semantik element isə içindəkinin nə olduğunu adı ilə deyir (semantik “mənalı” deməkdir). `<header>` səhifənin baş hissəsidir, `<nav>` əsas link-lər, `<main>` bu səhifənin əsas məzmunu, `<footer>` son hissəsi. səhifədə görünən `<main>` bir dənə olur.',
      en: 'a semantic element says with its name what is inside (semantic means “about the meaning”). `<header>` is the top part of a page, `<nav>` holds the main links, `<main>` the main content of this page, and `<footer>` is the last part. a page has one visible `<main>`.',
    },
    {
      az: 'bunlar səhifənin görünüşünü dəyişmir. amma brauzer DOM-dan bir ağac da qurur: accessibility tree. screen reader, yəni səhifəni ucadan oxuyan proqram, səhifəni bu ağacdan tanıyır. kodu oxuyan insana da adlar kömək edir.',
      en: 'they do not change how the page looks. but the browser builds one more tree from the DOM: the accessibility tree. a screen reader, the program that reads pages aloud, knows the page from this tree. the names also help people who read the code.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud səhifəni qutulara yığır. hansı qutularla?', en: 'noxud packs the page into boxes. which ones?' },
  choices: [
    {
      label: { az: 'yalnız `<div>`', en: 'only `<div>`' },
      mood: 'happy',
      says: { az: 'dörd qutu! içində... sürprizdir!', en: 'four boxes! what’s inside is... a surprise!' },
      example: inChrome(
        '<div>tea house 404</div>\n<div><a href="#tea">tea</a></div>\n<div><h1 id="tea">mint tea</h1></div>\n<div>sea street 7</div>',
        'generic\ngeneric\n  link "tea"\nheading 1 "mint tea"\ngeneric',
      ),
      meaning: {
        az: '`generic` “ümumi, adsız” deməkdir. ağacda link və başlıq tanınır, qutuların özü isə yox: üçüncü qutu ağaca heç düşməyib. (ağacdan adi mətn sətirlərini çıxarmışıq.)',
        en: '`generic` means “nothing special, no name”. the tree knows the link and the heading, but not the boxes: the third one is not in the tree at all. (we left the lines of plain text out of the tree.)',
      },
      Picture: OnlyBoxes,
    },
    {
      label: { az: 'semantik elementlər', en: 'semantic elements' },
      mood: 'smug',
      says: { az: 'hər qutunu tanıyıram! dahiyəm, dedim axı.', en: 'i know every box! told you i’m a genius.' },
      example: inChrome(
        '<header>tea house 404</header>\n<nav><a href="#tea">tea</a></nav>\n<main><h1 id="tea">mint tea</h1></main>\n<footer>sea street 7</footer>',
        'banner\nnavigation\n  link "tea"\nmain\n  heading 1 "mint tea"\ncontentinfo',
      ),
      meaning: {
        az: 'səhifə eyni görünür, ağac isə dəyişdi. `<header>` ağacda `banner`, `<footer>` isə `contentinfo` adlanır. screen reader işlədən adam menyunu ötüb birbaşa `main`-ə keçə bilir.',
        en: 'the page looks the same, but the tree has changed. in the tree, `<header>` is called `banner` and `<footer>` is called `contentinfo`. somebody with a screen reader can skip the menu and go straight to `main`.',
      },
      Picture: NamedBoxes,
    },
    {
      label: { az: 'görünüş üçün `<div>`', en: '`<div>` for the looks' },
      mood: 'calm',
      says: { az: 'bu, yalnız çərçivədir. adı lazım deyil.', en: 'that one is only a frame. it needs no name.' },
      example: inChrome(
        '<main>\n  <h1>mint tea</h1>\n  <div style="border: 2px solid">\n    <p>two leaves of mint</p>\n  </div>\n</main>',
        'main\n  heading 1 "mint tea"\n  paragraph',
      ),
      meaning: {
        az: 'ağacda bu qutu yoxdur və itən bir şey də yoxdur. `<div>` pis element deyil: qutu yalnız görünüş üçündürsə, məsələn, çərçivə üçün, düzgün seçim odur. əvvəl semantik element axtar, uyğunu yoxdursa, `<div>` götür.',
        en: 'this box is not in the tree, and nothing is lost. `<div>` is not a bad element: when a box is only there for the looks, like a frame, it is the right one. look for a semantic element first, and take a `<div>` when none fits.',
      },
      Picture: BoxForLooks,
    },
  ],
}

const pieces: Part = {
  title: { az: 'parça, bölmə və əlavə', en: 'a piece, a part and an extra' },
  paragraphs: [
    {
      az: '`<article>` tək başına da mənası olan parçadır: xəbər, resept, rəy, məhsul kartı. sual ver: “bunu kəsib başqa səhifəyə qoysam, yenə aydın olar?”',
      en: '`<article>` is a piece that makes sense on its own: a news story, a recipe, a review, a product card. ask yourself: “if i cut it out and put it on another page, is it still clear?”',
    },
    {
      az: '`<section>` səhifənin bir mövzuya aid bölməsidir, kitabın fəsli kimi. adətən öz başlığı olur. başlıq tapa bilmirsənsə, çox güman ki, `<div>` lazımdır.',
      en: '`<section>` is a part of the page about one topic, like a chapter in a book. it normally has a heading. if you can’t think of one, you probably need a `<div>`.',
    },
    {
      az: '`<aside>` əsas mətnə dolayı aid olan əlavədir: yandakı qeyd, “bunu bilirdin?”. onu götürsən, əsas mətn yenə bütöv qalır.',
      en: '`<aside>` is something extra that is only loosely connected to the main text: a note on the side, a “did you know?”. take it away, and the main text is still complete.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran parçaları araşdırır. bu hansıdır?', en: 'kamran investigates the pieces. which one is this?' },
  choices: [
    {
      label: { az: 'resept', en: 'a recipe' },
      mood: 'smug',
      says: { az: 'kəsdim, apardım, yenə aydındır!', en: 'i cut it out, took it away, still clear!' },
      example: inChrome(
        '<article>\n  <h2>mint tea</h2>\n  <p>pour hot water on the mint.</p>\n  <p>wait for five minutes.</p>\n</article>',
        'article\n  heading 2 "mint tea"\n  paragraph\n  paragraph',
      ),
      meaning: {
        az: 'resept başqa saytda da reseptdir, ona görə `<article>`. bir səhifədə bir neçə `<article>` ola bilər, məsələn, rəylər siyahısında hər rəy.',
        en: 'a recipe is a recipe on any other site too, so it is an `<article>`. a page can have several, for example one for each review in a list.',
      },
      Picture: CutOut,
    },
    {
      label: { az: 'menyunun bölmələri', en: 'parts of a menu' },
      mood: 'calm',
      says: { az: 'iki fəsil, bir kitab. qeyd etdim.', en: 'two chapters, one book. noted.' },
      example: inChrome(
        '<h1>menu</h1>\n<section>\n  <h2>drinks</h2>\n  <p>tea, coffee</p>\n</section>\n<section>\n  <h2>sweets</h2>\n  <p>cake, jam</p>\n</section>',
        'heading 1 "menu"\ngeneric\n  heading 2 "drinks"\n  paragraph\ngeneric\n  heading 2 "sweets"\n  paragraph',
      ),
      meaning: {
        az: 'hər bölmənin öz mövzusu və başlığı var. bax, ağacda `<section>` hələ də `generic`-dir: onu tapdıran əsas şey içindəki başlıqdır. ona görə başlıqsız `<section>` heç kimə kömək etmir. (adı `aria-label` ilə verilsə, ağacda `region` olur.)',
        en: 'each part has its own topic and heading. look, in the tree a `<section>` is still `generic`: what makes it easy to find is the heading inside. so a `<section>` without a heading helps nobody. (with a name from `aria-label` it becomes a `region` in the tree.)',
      },
      Picture: Chapters,
    },
    {
      label: { az: '“bunu bilirdin?”', en: '“did you know?”' },
      mood: 'shocked',
      says: { az: 'maraqlıdır! amma işə birbaşa aid deyil.', en: 'interesting! but not really part of the case.' },
      example: inChrome(
        '<main>\n  <h1>mint tea</h1>\n  <p>pour hot water on the mint.</p>\n  <aside>\n    <p>mint grows on our window.</p>\n  </aside>\n</main>',
        'main\n  heading 1 "mint tea"\n  paragraph\n  complementary\n    paragraph',
      ),
      meaning: {
        az: '`complementary` “əlavə” deməkdir. resept onsuz da işləyir. `<aside>` özü-özünə yana keçmir: səhifədə harada duracağını CSS deyir.',
        en: '`complementary` means “extra”. the recipe works without it. an `<aside>` does not move to the side by itself: CSS says where it stands on the page.',
      },
      Picture: OnTheSide,
    },
  ],
}

const headings: Part = {
  title: { az: 'başlıqlar səhifənin mündəricatıdır', en: 'headings are the table of contents' },
  paragraphs: [
    {
      az: '`<h1>` səhifənin mövzusudur, `<h2>` onun bölməsi, `<h3>` bölmənin içindəki bölmə. aşağı düşəndə pillə ötürmə: `<h2>`-dən sonra `<h3>` gəlir, `<h4>` yox. yuxarı qayıdanda isə `<h4>`-dən birbaşa `<h2>`-yə keçmək olar.',
      en: '`<h1>` is the topic of the page, `<h2>` a part of it, and `<h3>` a part inside that part. don’t skip a step on the way down: after `<h2>` comes `<h3>`, not `<h4>`. on the way up you may go from `<h4>` straight to `<h2>`.',
    },
    {
      az: 'screen reader işlədənlər çox vaxt başlıqdan başlığa keçib lazımi yeri tapır, biz gözlə axtardığımız kimi. səviyyə itəndə adam nəyisə ötürdüyünü düşünə bilər.',
      en: 'people with a screen reader often jump from heading to heading to find the right place, the way others look over a page. when a level is missing, they may think that they have missed something.',
    },
    {
      az: 'başlığı ölçüsünə görə seçmə. səviyyə yerini deyir, ölçünü isə CSS dəyişir.',
      en: 'don’t choose a heading by its size. the level says where it belongs, and CSS changes the size.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə menyuya başlıqlar yazır:', en: 'lalə writes the headings of the menu:' },
  choices: [
    {
      label: { az: 'pillə-pillə', en: 'step by step' },
      mood: 'happy',
      says: { az: 'qaça-qaça düşdüm, heç büdrəmədim!', en: 'i ran all the way down and never tripped!' },
      example: inChrome(
        '<h1>menu</h1>\n<h2>drinks</h2>\n<h3>tea</h3>\n<p>black, green, mint</p>\n<h2>sweets</h2>\n<p>cake, jam</p>',
        'heading 1 "menu"\nheading 2 "drinks"\nheading 3 "tea"\nparagraph\nheading 2 "sweets"\nparagraph',
      ),
      meaning: {
        az: 'yalnız başlıqları oxusan da, menyu aydındır. `<h3>`-dən `<h2>`-yə qayıtmaq düzdür: yeni bölmə başladı.',
        en: 'the menu is clear even if you read only the headings. going back from `<h3>` to `<h2>` is right: a new part begins.',
      },
      Picture: GoodSteps,
    },
    {
      label: { az: 'ölçüsünə görə', en: 'by size' },
      mood: 'shocked',
      says: { az: 'iki pillə yoxdur! az qala yıxılmışdım!', en: 'two steps are gone! i almost fell!' },
      example: inChrome(
        '<h1>menu</h1>\n<h4>drinks</h4>\n<p>tea, coffee</p>\n<h4>sweets</h4>\n<p>cake, jam</p>',
        'heading 1 "menu"\nheading 4 "drinks"\nparagraph\nheading 4 "sweets"\nparagraph',
      ),
      meaning: {
        az: '`<h4>` kiçik göründüyünə görə seçilib. indi 1-dən 4-ə tullanırıq, 2 və 3 isə yoxdur. `<h2>` yaz, ölçüsünü CSS-də dəyiş: `h2 { font-size: 16px; }`.',
        en: '`<h4>` was chosen because it looks small. now we jump from 1 to 4, and there is no 2 and no 3. write `<h2>` and change its size in CSS: `h2 { font-size: 16px; }`.',
      },
      Picture: MissingStep,
    },
    {
      label: { az: 'qalın abzas', en: 'a bold paragraph' },
      mood: 'crying',
      says: { az: 'başlıq kimi görünür, amma siyahıda yoxdur!', en: 'it looks like a heading, but it’s not on the list!' },
      example: inChrome(
        '<h1>menu</h1>\n<p><strong>drinks</strong></p>\n<p>tea, coffee</p>',
        'heading 1 "menu"\nparagraph\n  strong\nparagraph',
      ),
      meaning: {
        az: 'göz üçün başlıqdır, ağacda isə adi abzas. başlıqdan başlığa keçən adam `drinks`-i heç vaxt tapmayacaq. `<strong>` mətnin içindəki vacib söz üçündür, bölmənin adı üçün yox.',
        en: 'to the eye it is a heading, but in the tree it is a normal paragraph. somebody who jumps from heading to heading will never find `drinks`. `<strong>` is for an important word in a text, not for the name of a part.',
      },
      Picture: OnlyBold,
    },
  ],
}

const actions: Part = {
  title: { az: 'link aparır, düymə iş görür', en: 'a link takes you, a button does something' },
  paragraphs: [
    {
      az: 'basanda başqa yerə gedirsənsə, `<a href="...">` yaz: başqa səhifə və ya bu səhifənin başqa yeri. basanda nəsə baş verirsə, `<button>` yaz: göndər, sil, aç.',
      en: 'if a click takes you somewhere, write `<a href="...">`: another page, or another place on this one. if a click makes something happen, write `<button>`: send, delete, open.',
    },
    {
      az: 'hər ikisi klaviatura ilə işləyir. Tab düyməsi növbəti link-ə, düyməyə və ya yazı xanasına (field) keçir. link Enter ilə, `<button>` isə Enter və ya boşluq düyməsi ilə basılır. bunu brauzer pulsuz verir. Mac-da Safari Tab ilə link-ləri ötə bilər: onda Option və Tab-ı birlikdə bas, düymələr üçün isə Mac-ın ayarlarında Keyboard Navigation-ı aç.',
      en: 'both work with the keyboard. the Tab key goes to the next link, button or field (a box you type in). Enter clicks a link, and Enter or the space bar clicks a `<button>`. the browser gives you this for free. on a Mac, Safari may skip links with Tab: then press Option and Tab together, and for buttons turn on Keyboard Navigation in the settings of the Mac.',
    },
    {
      az: 'düymə kimi bəzədilmiş `<div>` bunların heç birini bilmir. düymənin nə edəcəyini isə forma və ya JavaScript deyir, onlar qarşıdadır.',
      en: 'a `<div>` that is dressed up as a button knows none of this. what a button does comes from forms and from JavaScript, and both are still ahead.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri hər şeyə basır. kiçik səhifəyə bir dəfə bas, sonra klaviaturada Tab-ı yoxla:', en: 'xəzri clicks on everything. click once on the small page, then try the Tab key:' },
  choices: [
    {
      label: same('`<a href>`'),
      mood: 'happy',
      says: { az: 'link? deməli, gedirik! vuuu!', en: 'a link? so we’re going! whoosh!' },
      example: inChrome(
        '<p>hungry? see <a href="#menu">the menu</a>.</p>\n<h2 id="menu">menu</h2>\n<p>tea, cake, jam</p>',
        'paragraph\n  link "the menu"\nheading 2 "menu"\nparagraph',
      ),
      meaning: {
        az: 'link ünvana aparır, burada səhifənin `menu` adlı yerinə. ünvan olduğuna görə onu yeni vərəqdə açmaq və ya kiməsə göndərmək olur.',
        en: 'a link goes to an address, here to the place called `menu` on this page. because it has an address, you can open it in a new tab or send it to somebody.',
      },
      Picture: Door,
    },
    {
      label: same('`<button>`'),
      mood: 'smug',
      says: { az: 'basdım! heç yerə getmədim, çay gəldi.', en: 'pressed! i went nowhere, the tea came to me.' },
      example: inChrome('<p>two glasses of tea</p>\n<button>order</button>', 'paragraph\nbutton "order"'),
      meaning: {
        az: 'Tab ilə düymənin üstünə keç: ətrafında çərçivə görünür. ağacda da adı və işi yazılıb: `button`, `order`. burada basanda heç nə baş vermir, çünki ona hələ iş tapşırmamışıq.',
        en: 'go to the button with Tab: a frame appears around it. the tree knows its job and its name too: `button`, `order`. nothing happens here when you press it, because we have not given it any work yet.',
      },
      Picture: RealBell,
    },
    {
      label: { az: 'bəzədilmiş `<div>`', en: 'a dressed-up `<div>`' },
      mood: 'shocked',
      says: { az: 'Tab, Tab, Tab... üstündən keçib gedirəm!', en: 'Tab, Tab, Tab... i keep flying past it!' },
      example: inChrome('<p>two glasses of tea</p>\n<div style="border: 2px solid">order</div>', 'paragraph\ngeneric'),
      meaning: {
        az: 'çərçivəsi var, amma Tab onda dayanmır, ağacda da düymə yoxdur. siçan işlətməyən adam çay sifariş edə bilməz. həmişə əsl `<button>` yaz, görünüşünü CSS dəyişər.',
        en: 'it has a frame, but Tab does not stop at it, and there is no button in the tree. somebody who does not use a mouse can’t order tea. always write a real `<button>`, CSS can change how it looks.',
      },
      Picture: PaintedBell,
    },
  ],
}

const tables: Part = {
  title: { az: 'cədvəl və izahlı şəkil', en: 'tables, and pictures with a caption' },
  paragraphs: [
    {
      az: '`<table>` sətir və sütunları olan məlumat üçündür, SQL cədvəli kimi. `<tr>` bir sətirdir, `<td>` adi xana, `<th>` isə sətrin və ya sütunun adı olan xana. `<caption>` cədvəlin adıdır.',
      en: '`<table>` is for data with rows and columns, like a table in SQL. `<tr>` is one row, `<td>` a normal cell, and `<th>` a cell that names its row or its column. `<caption>` is the name of the table.',
    },
    {
      az: '`scope` attribute-u `<th>`-nin nəyin adı olduğunu deyir: `col` sütunun, `row` sətrin.',
      en: 'the attribute `scope` says what a `<th>` is the name of: `col` for a column, `row` for a row.',
    },
    {
      az: '`<figure>` izahı ilə birlikdə duran şəkil və ya kod üçündür, izahı `<figcaption>`-da yazırsan. o, `alt`-ı əvəz etmir: izahı hamı görür, `alt` isə şəkli görməyən üçündür.',
      en: '`<figure>` is for a picture or code that has a caption, and the caption goes into `<figcaption>`. it does not replace `alt`: everybody sees the caption, and `alt` is for those who can’t see the picture.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz qiymətləri asır:', en: 'nərgiz hangs up the prices:' },
  choices: [
    {
      label: { az: '`<th>` ilə', en: 'with `<th>`' },
      mood: 'smug',
      says: { az: 'hər rəqəmin adı var. soruşan olmasın.', en: 'every number has a name. no questions, please.' },
      example: {
        ...inChrome(
          '<table>\n  <caption>prices</caption>\n  <tr>\n    <th scope="col">drink</th>\n    <th scope="col">manat</th>\n  </tr>\n  <tr>\n    <th scope="row">tea</th>\n    <td>2</td>\n  </tr>\n</table>',
          'table "prices"\n  caption\n  row\n    columnheader "drink"\n    columnheader "manat"\n  row\n    rowheader "tea"\n    cell "2"',
        ),
        before: cellLines,
      },
      meaning: {
        az: '`<th>` xanaları qalın yazılır, amma əsas iş ağacdadır: `2` rəqəminin `tea` sətrinə və `manat` sütununa aid olduğu bilinir.',
        en: '`<th>` cells are bold, but the real work is in the tree: it knows that the `2` belongs to the row `tea` and the column `manat`.',
      },
      Picture: TableWithNames,
    },
    {
      label: { az: 'yalnız `<td>`', en: 'only `<td>`' },
      mood: 'furious',
      says: { az: 'iki nə? iki dəfə soruşdular!', en: 'two what? they asked me twice!' },
      example: {
        ...inChrome(
          '<table>\n  <tr>\n    <td>drink</td>\n    <td>manat</td>\n  </tr>\n  <tr>\n    <td>tea</td>\n    <td>2</td>\n  </tr>\n</table>',
          'table\n  row\n    cell "drink"\n    cell "manat"\n  row\n    cell "tea"\n    cell "2"',
        ),
        before: cellLines,
      },
      meaning: {
        az: 'göz birinci sətrin adlar olduğunu başa düşür, ağac isə yox: `drink` də, `2` də eyni cür `cell`-dir, cədvəlin də adı yoxdur. adlar üçün `<th>` yaz.',
        en: 'the eye understands that the first row holds names, the tree does not: `drink` and `2` are both just a `cell`, and the table has no name either. write `<th>` for the names.',
      },
      Picture: TableWithoutNames,
    },
    {
      label: same('`<figure>`'),
      mood: 'calm',
      says: { az: 'şəkil. altında izahı. danışmağa ehtiyac yoxdur.', en: 'a picture. a caption. no need to talk.' },
      example: {
        ...inChrome(
          '<figure>\n  <img src="tea.svg" alt="a glass of tea">\n  <figcaption>our house tea</figcaption>\n</figure>',
          'figure\n  image "a glass of tea"\n  Figcaption',
        ),
        files: { 'tea.svg': teaSvg },
      },
      meaning: {
        az: 'şəkil və izahı bir yerdə durur. içəri çəkilməsi brauzerin hazır üslubudur. səhifədəki hər şəklə `<figure>` lazım deyil, yalnız izahı olana.',
        en: 'the picture and its caption belong together. the space on the left is the browser’s default style. not every picture on a page needs a `<figure>`, only one with a caption.',
      },
      Picture: PictureWithText,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'cats-frame', idea: 'regions',
    question: { az: 'pişiyin adı ilə yaşını bir çərçivəyə almaq istəyirsən, başqa mənası yoxdur. hansı element?', en: 'you want to draw one frame around a cat’s name and age, and it has no other meaning. which element?' },
    options: [same('`<div>`'), same('`<main>`'), same('`<header>`'), same('`<nav>`')],
    explanation: {
      az: 'qutu yalnız görünüş üçündürsə, `<div>` düzdür. qalanları içindəkinin nə olduğunu deyir, burada isə belə məna yoxdur.',
      en: 'for a box that is only there for the looks, `<div>` is right. the others say what is inside, and here there is no such meaning.',
    },
  },
  {
    kind: 'choice', id: 'cats-nav', idea: 'regions',
    question: { az: '`<nav>`-ın içinə hansı yaraşır?', en: 'what belongs inside a `<nav>`?' },
    options: [
      { az: 'saytın əsas səhifələrinə link-lər', en: 'links to the main pages of the site' },
      { az: 'pişiklər haqqında uzun məqalə', en: 'a long article about cats' },
      { az: 'sığınacağın ünvanı və telefonu', en: 'the address and phone of the shelter' },
      { az: '“övladlığa götür” düyməsi', en: 'the button “adopt this cat”' },
    ],
    explanation: {
      az: '`<nav>` saytda gəzmək üçün olan əsas link-lərdir. ünvan adətən `<footer>`-də, məqalə isə `<main>`-də olur.',
      en: '`<nav>` is for the main links that take you around the site. an address usually stands in the `<footer>`, and an article in `<main>`.',
    },
  },
  {
    kind: 'choice', id: 'cats-story', idea: 'pieces',
    question: { az: 'bunlardan hansı `<article>`-dır?', en: 'which of these is an `<article>`?' },
    options: [
      { az: 'başqa saytda da oxuna bilən pişik hekayəsi', en: 'a cat story that could stand on any other site' },
      { az: 'şəkli mətndən ayırmaq üçün qutu', en: 'a box that keeps a picture away from the text' },
      { az: 'səhifənin altındakı ünvan və telefon', en: 'the address and phone at the end of the page' },
      { az: 'hekayənin yanındakı “bunu bilirdin?” qeydi', en: 'a “did you know?” note next to the story' },
    ],
    explanation: {
      az: '`<article>` tək başına da aydın olan parçadır. qutu `<div>`, ünvan `<footer>`, yandakı qeyd isə `<aside>` olar.',
      en: 'an `<article>` is clear on its own. the box would be a `<div>`, the address a `<footer>`, and the note on the side an `<aside>`.',
    },
  },
  {
    kind: 'choice', id: 'cats-levels', idea: 'headings',
    question: { az: '“food” bölməsinin içində “fish” bölməsi başlayır. boş yerə nə yazılmalıdır?', en: 'inside the part “food”, a part “fish” begins. what belongs in the gap?' },
    example: html('<h1>cats</h1>\n<h2>food</h2>\n...fish...\n<h2>sleep</h2>'),
    options: [same('`<h3>fish</h3>`'), same('`<h2>fish</h2>`'), same('`<h4>fish</h4>`'), same('`<strong>fish</strong>`')],
    explanation: {
      az: '`<h2>` yazsan, “fish” “food”-un içində yox, yanında olar. `<h4>` isə bir pillə ötürür.',
      en: 'with `<h2>`, “fish” would stand next to “food” and not inside it. and `<h4>` skips a step.',
    },
  },
  {
    kind: 'choice', id: 'cats-smaller', idea: 'headings',
    question: { az: '`<h2>` sənə çox iri görünür. nə edəsən?', en: 'your `<h2>` looks too big to you. what do you do?' },
    options: [
      { az: '`<h2>` qalsın, ölçüsünü CSS-də dəyiş', en: 'keep the `<h2>` and change its size in CSS' },
      { az: '`<h5>` yaz, o, daha kiçik görünür', en: 'write an `<h5>`, because it looks smaller' },
      { az: '`<p>` yaz və içinə `<strong>` qoy', en: 'write a `<p>` with a `<strong>` inside' },
      { az: '`<div>` yaz, onun hazır ölçüsü yoxdur', en: 'write a `<div>`, it has no size of its own' },
    ],
    explanation: {
      az: 'element mənanı deyir, CSS görünüşü. qalan üç halda başlığın yeri itir və ya heç başlıq qalmır.',
      en: 'the element says what it means, and CSS says how it looks. in the other three cases the heading loses its place, or there is no heading at all.',
    },
  },
  {
    kind: 'choice', id: 'cats-delete', idea: 'actions',
    question: { az: '“siyahını təmizlə”: basanda bütün pişik adları silinir, sən həmin səhifədə qalırsan. hansı element?', en: '“clear the list”: a click deletes all the cat names, and you stay on the page. which element?' },
    options: [same('`<button>`'), same('`<a href="#">`'), same('`<div>`'), same('`<nav>`')],
    explanation: {
      az: 'heç yerə getmirsən, nəsə baş verir: bu, düymədir. link ünvana aparmaq üçündür.',
      en: 'you don’t go anywhere, something happens: that is a button. a link is for going to an address.',
    },
  },
  {
    kind: 'choice', id: 'cats-keyboard', idea: 'actions',
    question: { az: 'siçansız işləyən adam bu səhifədə Tab-ı basır. nə olur?', en: 'somebody without a mouse presses Tab on this page. what happens?' },
    example: html('<p>mimi is hungry</p>\n<div style="border: 2px solid">feed</div>'),
    options: [
      { az: 'Tab `feed` qutusunda dayanmır', en: 'Tab does not stop at the box `feed`' },
      { az: '`feed` qutusunun ətrafı işıqlanır', en: 'the box `feed` lights up' },
      { az: '`feed` dərhal basılmış sayılır', en: '`feed` counts as clicked at once' },
      { az: 'brauzer `<div>` xətası göstərir', en: 'the browser shows an error about the `<div>`' },
    ],
    explanation: {
      az: 'Tab link, düymə və xana kimi elementlərdə dayanır, `<div>`-də yox. çərçivə onu düymə etmir.',
      en: 'Tab stops at elements like links, buttons and fields, not at a `<div>`. a frame does not turn it into a button.',
    },
  },
  {
    kind: 'choice', id: 'cats-table', idea: 'tables',
    question: { az: 'pişiklər cədvəlində `age` ikinci sütunun adıdır. o xananı necə yazmaq lazımdır?', en: 'in a table of cats, `age` is the name of the second column. how do you write that cell?' },
    options: [same('`<th scope="col">age</th>`'), same('`<td scope="col">age</td>`'), same('`<th scope="row">age</th>`'), same('`<caption>age</caption>`')],
    explanation: {
      az: 'ad olan xana `<th>`-dir, sütunun adıdırsa, `scope="col"`. `<caption>` bütün cədvəlin adıdır.',
      en: 'a cell that holds a name is a `<th>`, and for a column it gets `scope="col"`. `<caption>` is the name of the whole table.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-semantic', idea: 'regions',
    question: { az: 'semantik element nə deməkdir?', en: 'what is a semantic element?' },
    options: [
      { az: 'adı içindəkinin nə olduğunu deyən element', en: 'an element whose name says what is inside it' },
      { az: 'özü rəng və çərçivə ilə gələn element', en: 'an element that brings its own colours and frame' },
      { az: 'yalnız screen reader-in gördüyü element', en: 'an element that only a screen reader can see' },
    ],
    explanation: { az: 'məsələn, `<nav>`, `<main>`, `<button>`. görünüş isə CSS-in işidir.', en: 'for example `<nav>`, `<main>` and `<button>`. how it looks is the job of CSS.' },
  },
  {
    kind: 'choice', id: 'k-tree', idea: 'regions',
    question: { az: 'accessibility tree nədir?', en: 'what is the accessibility tree?' },
    options: [
      { az: 'brauzerin DOM-dan qurduğu, screen reader-in işlətdiyi ağac', en: 'a tree the browser builds from the DOM, used by screen readers' },
      { az: 'saytın bütün səhifələrini göstərən və serverdə duran xəritə', en: 'a map on the server that shows all the pages of a site' },
      { az: 'CSS qaydalarının hansı sıra ilə işlədiyini göstərən siyahı', en: 'a list that shows the order in which the CSS rules are used' },
    ],
    explanation: { az: 'orada hər elementin işi və adı var: `button`, `order`.', en: 'it holds the job and the name of each element: `button`, `order`.' },
  },
  {
    kind: 'choice', id: 'k-section-article', idea: 'pieces',
    question: { az: '`<section>` ilə `<article>` nə ilə fərqlənir?', en: 'how do `<section>` and `<article>` differ?' },
    options: [
      { az: '`<article>` tək başına aydındır, `<section>` səhifənin bir bölməsidir', en: 'an `<article>` is clear on its own, a `<section>` is a part of the page' },
      { az: '`<article>` uzun mətn üçündür, `<section>` qısa mətn üçün', en: 'an `<article>` is for long texts, a `<section>` for short ones' },
      { az: '`<article>` bir dənə olur, `<section>` isə istədiyin qədər', en: 'a page has one `<article>` and as many `<section>` as you like' },
    ],
    explanation: { az: 'uzunluğun fərqi yoxdur: qısa rəy də `<article>` ola bilər.', en: 'the length does not matter: a short review can be an `<article>` too.' },
  },
  {
    kind: 'choice', id: 'k-link-button', idea: 'actions',
    question: { az: 'nə vaxt link, nə vaxt düymə?', en: 'when a link, and when a button?' },
    options: [
      { az: 'link ünvana aparır, düymə bir iş görür', en: 'a link goes to an address, a button does something' },
      { az: 'link mətndə olur, düymə yalnız formada', en: 'a link stands in a text, a button only in a form' },
      { az: 'link kiçik işlər üçündür, düymə böyük işlər üçün', en: 'a link is for small jobs, a button for big ones' },
    ],
    explanation: { az: 'görünüşlərini CSS istədiyin kimi dəyişə bilər, seçimi isə iş verir.', en: 'CSS can change how both look, so choose by what happens.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'semantik HTML hər qutunun adını yazır. səhifə eyni görünür, amma brauzer, screen reader və kodu oxuyan insan içində nə olduğunu bilir.',
    en: 'semantic HTML writes a name on every box. the page looks the same, but the browser, a screen reader and whoever reads the code know what is inside.',
  },
  opening,
  parts: [regions, pieces, headings, actions, tables],
  mistakes: [
    {
      title: { az: 'düymə əvəzinə `href="#"`', en: '`href="#"` where a button belongs' },
      wrong: inChrome('<p><a href="#">order</a></p>', 'paragraph\n  link "order"'),
      right: inChrome('<p><button>order</button></p>', 'paragraph\n  button "order"'),
      why: {
        az: 'bu, əsl ünvan deyil: `#` yazılan link-ə basanda səhifə yalnız yuxarı qalxır. ağacda da “link” yazılır, adam başqa səhifə gözləyir. iş görən şey `<button>` olmalıdır.',
        en: 'this is not a real address: with `#`, a click only scrolls the page to the top. the tree says “link” too, so people expect another page. what does a job should be a `<button>`.',
      },
    },
    {
      title: { az: 'hər qutuya `<section>`', en: 'a `<section>` for every box' },
      wrong: html('<section>\n  <section>\n    <p>tea is 2 manat</p>\n  </section>\n</section>'),
      right: html('<section>\n  <h2>prices</h2>\n  <p>tea is 2 manat</p>\n</section>'),
      why: {
        az: '`<section>` “gözəl `<div>`” deyil. başlığı olan bölmə üçündür. çərçivə və ya rəng üçün qutu lazımdırsa, `<div>` yaz.',
        en: '`<section>` is not “a nicer `<div>`”. it is for a part with a heading. if you need a box for a frame or a colour, write a `<div>`.',
      },
    },
    {
      title: { az: 'yan-yana düzmək üçün cədvəl', en: 'a table to put things side by side' },
      wrong: html('<table>\n  <tr>\n    <td><a href="/menu">menu</a></td>\n    <td><a href="/news">news</a></td>\n  </tr>\n</table>'),
      right: html('<nav>\n  <ul>\n    <li><a href="/menu">menu</a></li>\n    <li><a href="/news">news</a></li>\n  </ul>\n</nav>'),
      why: {
        az: 'burada sətir və sütunu olan məlumat yoxdur, link-lər siyahısı var. belə cədvəl screen reader-i çaşdırır. yan-yana düzmək CSS-in işidir, onu “layout və responsive dizayn” dərsində öyrənəcəksən.',
        en: 'there is no data with rows and columns here, there is a list of links. such a table confuses screen readers. putting things side by side is the job of CSS, and you will learn it in the lesson “layouts & responsive design”.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`<header>`, `<nav>`, `<main>`, `<footer>`: səhifənin əsas hissələri', en: '`<header>`, `<nav>`, `<main>`, `<footer>`: the main parts of a page' },
      { az: '`<article>` tək başına aydındır, `<section>` başlığı olan bölmədir', en: 'an `<article>` is clear on its own, a `<section>` is a part with a heading' },
      { az: '`<aside>` dolayı əlavədir', en: 'an `<aside>` is something extra' },
      { az: 'uyğun ad yoxdursa, `<div>`', en: 'when no name fits, a `<div>`' },
      { az: 'başlıqlarda aşağı düşəndə pillə ötürmə', en: 'don’t skip a heading level on the way down' },
      { az: 'link aparır, `<button>` iş görür', en: 'a link takes you, a `<button>` does something' },
      { az: 'cədvəldə adlar `<th>`-dədir', en: 'in a table, the names go into `<th>`' },
    ],
    example: html('<header>tea house 404</header>\n<nav><a href="/menu">menu</a></nav>\n<main>\n  <h1>mint tea</h1>\n  <section>\n    <h2>recipe</h2>\n    <p>pour hot water on the mint.</p>\n  </section>\n</main>\n<footer>sea street 7</footer>'),
  },
  game: {
    kind: 'pairs',
    task: { az: 'hər qutuya adını yaz: məzmunu elementi ilə birləşdir.', en: 'write a name on every box: match the content with its element.' },
    pairs: [
      [same('`<nav>`'), { az: 'menyu, xəbərlər, əlaqə: əsas link-lər', en: 'menu, news, contact: the main links' }],
      [same('`<footer>`'), { az: 'səhifənin sonu: ünvan və iş saatları', en: 'the end of the page: address and hours' }],
      [same('`<article>`'), { az: 'tək başına da oxunan resept', en: 'a recipe that can stand alone' }],
      [same('`<button>`'), { az: 'basanda sifarişi silir', en: 'a click deletes the order' }],
      [same('`<th>`'), { az: 'cədvəldə sütunun adı', en: 'the name of a column in a table' }],
      [same('`<figcaption>`'), { az: 'şəklin altındakı izah', en: 'the words under a picture' }],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'MDN: structuring documents', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_documents' },
    { title: 'MDN: semantics', url: 'https://developer.mozilla.org/en-US/docs/Glossary/Semantics' },
    { title: 'MDN: accessibility tree', url: 'https://developer.mozilla.org/en-US/docs/Glossary/Accessibility_tree' },
    { title: 'W3C: headings', url: 'https://www.w3.org/WAI/tutorials/page-structure/headings/' },
    { title: 'MDN: HTML table basics', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics' },
    { title: 'Apple: keyboard shortcuts in Safari', url: 'https://support.apple.com/en-au/guide/safari/cpsh003/mac' },
    { title: 'the HTML standard: sections', url: 'https://html.spec.whatwg.org/multipage/sections.html' },
  ],
}
