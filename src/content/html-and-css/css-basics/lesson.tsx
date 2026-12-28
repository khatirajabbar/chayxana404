import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  BorderStays, ClassWins, ColorGoesDown, EveryP, Grows, IdWins, InEm, InPx, InRem, InThePage, LaterWins, LinkInherits, LinkIsBlue, OneFile, OneGap,
  OnlyHot, OnlyToday, OnOneTag, RulesProps, Skipped, StaysPut, StyleWins, ThreeNames,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const html = (code: string): Example => ({ language: 'html', code })
const css = (code: string): Example => ({ language: 'css', code })
// The rules, and below them the elements they are for.
const page = (rules: string, elements: string): Example => ({
  language: 'html', code: `<style>\n${rules.replace(/^/gm, '  ')}\n</style>\n\n${elements}`, showsPage: true,
})
// Measured in Chrome, from the page of the same example.
const measured = (rules: string, elements: string, az: string, en: string, prints: string): Example => ({
  ...page(rules, elements), prints, outputTitle: { az, en },
})

const opening: Scene = {
  cast: { left: 'samo', right: 'noxud' },
  Props: RulesProps,
  shots: [
    {
      seconds: 2.2, speaker: 'noxud', moods: { noxud: 'smug' },
      text: { az: 'qayda yazdım: bütün stəkanlar qırmızı!', en: 'i wrote a rule: all glasses are red!' },
    },
    {
      seconds: 2.2, speaker: 'samo', moods: { samo: 'calm', noxud: 'shocked' },
      text: { az: 'mən də yazdım: samonunku yaşıl.', en: 'i wrote one too: samo’s is green.' },
    },
    {
      seconds: 2.2, speaker: 'noxud', moods: { noxud: 'furious', samo: 'calm' },
      text: { az: 'bir də yazıram! hamısı qırmızı!!!', en: 'i’m writing it again! all red!!!' },
    },
    {
      seconds: 1.8, speaker: 'noxud', moods: { noxud: 'crying', samo: 'calm' },
      text: { az: 'niyə səninki hələ yaşıldır?!', en: 'why is yours still green?!' },
    },
    {
      seconds: 2.4, speaker: 'samo', moods: { samo: 'smug', noxud: 'shocked' },
      text: { az: 'çünki mənim qaydam daha dəqiqdir, balam.', en: 'because my rule is more exact, my child.' },
    },
  ],
}

const menu = '<p class="hot">tea</p>\n<p class="hot">soup</p>\n<p id="today">cake</p>'

const rules: Part = {
  title: { az: 'qayda: kim üçün və nə', en: 'a rule: for whom, and what' },
  paragraphs: [
    {
      az: 'CSS səhifənin görünüşünü qaydalarla yazır. `p { color: darkred; }` bir qaydadır. `p` selector-dur: qayda kim üçündür. mötərizənin içində `color` property-dir (nə dəyişir), `darkred` isə onun dəyəridir (nə olur). hər property-nin sonuna nöqtəli vergül qoy.',
      en: 'CSS describes how a page looks, with rules. `p { color: darkred; }` is one rule. `p` is the selector: who the rule is for. inside the braces, `color` is the property (what changes) and `darkred` is its value (what it becomes). put a semicolon after every one.',
    },
    {
      az: 'selector-un üç əsas növü var. `p`: bu adlı bütün elementlər. `.hot`: `class`-ı `hot` olanlar, bir class-ı çox element daşıya bilər. `#today`: `id`-si `today` olan bir element, çünki `id` səhifədə təkrarlanmır.',
      en: 'there are three main kinds of selector. `p`: all elements with this name. `.hot`: everything whose `class` is `hot`, and many elements can share one class. `#today`: the one element whose `id` is `today`, because an `id` appears only once in a page.',
    },
    {
      az: 'CSS səhv olanda dayanmır və heç nə demir. brauzer tanımadığı property-ni və ya dəyəri buraxıb növbətisinə keçir.',
      en: 'CSS does not stop at a mistake, and it doesn’t say anything either. when the browser does not know a property or a value, it skips that one and goes on with the next.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud nəyisə qırmızı yazmaq istəyir. qayda kim üçün olsun?', en: 'noxud wants something in red. who should the rule be for?' },
  choices: [
    {
      label: same('`p`'),
      mood: 'smug',
      says: { az: 'hamısı! seçib vaxt itirmirəm.', en: 'all of them! no time to choose.' },
      example: page('p { color: darkred; }', menu),
      meaning: {
        az: 'selector elementin adıdır, ona görə səhifədəki bütün `<p>`-lər tünd qırmızı oldu.',
        en: 'the selector is the name of an element, so every `<p>` in the page turned dark red.',
      },
      Picture: EveryP,
    },
    {
      label: same('`.hot`'),
      mood: 'calm',
      says: { az: 'istilər qırmızı. tort soyuqdur, ona dəymədim.', en: 'red for the hot ones. cake is cold, i left it alone.' },
      example: page('.hot { color: darkred; }', menu),
      meaning: {
        az: 'CSS-də class-ın qabağına nöqtə qoyulur, HTML-də isə qoyulmur. ən çox işlənən selector budur: adı özün verirsən və istədiyin elementə yazırsan.',
        en: 'in CSS there is a dot in front of the class, in HTML there is none. this is the selector people use most: you choose the name and put it on any element you like.',
      },
      Picture: OnlyHot,
    },
    {
      label: same('`#today`'),
      mood: 'loving',
      says: { az: 'bu günün tortu! birdənədir!', en: 'the cake of the day! there’s only one!' },
      example: page('#today { color: darkred; }', menu),
      meaning: {
        az: '`#` işarəsi `id` deməkdir. görünüş üçün çox vaxt class daha rahatdır: sabah ikinci belə tort gəlsə, eyni class-ı ona da yaza bilərsən, eyni `id`-ni yox.',
        en: 'the sign `#` means `id`. for looks a class is often handier: if a second cake like this comes tomorrow, it can have the same class, but not the same `id`.',
      },
      Picture: OnlyToday,
    },
    {
      label: { az: 'səhv yazılmış ad', en: 'a misspelled name' },
      mood: 'shocked',
      says: { az: 'niyə heç kim mənə demədi?!', en: 'why did nobody tell me?!' },
      example: page('p {\n  colour: darkred;\n  font-size: 28px;\n}', menu),
      meaning: {
        az: '`colour` adlı property yoxdur, düzgün yazılış `color`-dur. brauzer həmin sətri buraxdı, `font-size`-ı isə yerinə yetirdi: yazı böyüdü, rəngi dəyişmədi. xəbərdarlıq səhifədə görünmür, onu developer tools-da axtar.',
        en: 'there is no property called `colour`, the right spelling is `color`. the browser skipped that line and followed `font-size`: the text is bigger, but the colour did not change. nothing on the page warns you, so look in the developer tools.',
      },
      Picture: Skipped,
    },
  ],
}

const places: Part = {
  title: { az: 'CSS harada yazılır', en: 'where CSS is written' },
  paragraphs: [
    {
      az: 'üç yer var. `style` attribute-u: bir elementin üstündə, selector-suz. `<style>` elementi: `<head>`-in içində, yalnız bu səhifə üçün. ayrı `.css` faylı: səhifə onu `<link>` ilə qoşur.',
      en: 'there are three places. the `style` attribute: on one element, without a selector. the `<style>` element: inside `<head>`, for this page only. a separate `.css` file: the page connects it with `<link>`.',
    },
    {
      az: 'saytlarda adətən ayrı fayl yazılır. on səhifə bir faylı qoşur, rəngi isə bir yerdə dəyişirsən.',
      en: 'websites usually have a separate file. ten pages connect the same file, and you change a colour in one place.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə çayı tünd qırmızı yazmaq istəyir. qaydanı harada saxlasın?', en: 'lalə wants the tea in dark red. where should she keep the rule?' },
  choices: [
    {
      label: { az: 'elementin üstündə', en: 'on the element' },
      mood: 'calm',
      says: { az: 'bir çay üçün olar. bəs qırx çay?', en: 'fine for one tea. what about forty?' },
      example: { ...html('<p style="color: darkred">tea</p>\n<p>soup</p>\n<p>cake</p>'), showsPage: true },
      meaning: {
        az: 'qayda yalnız bu elementə aiddir. eyni rəngi başqa yerdə istəsən, yenə yazmalısan. ona görə `style` attribute-u adətən təcrübə üçündür.',
        en: 'this is only for this one element. to have the same colour somewhere else, you have to write it again. so the `style` attribute is mostly for trying things out.',
      },
      Picture: OnOneTag,
    },
    {
      label: { az: '`<style>` içində', en: 'inside `<style>`' },
      mood: 'happy',
      says: { az: 'bir dəfə yazdım, bütün menyu geyindi!', en: 'i wrote it once, and the whole menu got dressed!' },
      example: page('p { color: darkred; }', '<p>tea</p>\n<p>soup</p>\n<p>cake</p>'),
      meaning: {
        az: 'bir qayda bu səhifədəki bütün `<p>`-lərə çatır. başqa səhifə isə bu qaydanı görmür. bu dərsdəki nümunələr belə yazılıb ki, hər şey bir yerdə görünsün.',
        en: 'one rule reaches all `<p>` elements of this page. other pages don’t see it. the examples of this lesson are written like this, so that you see everything in one place.',
      },
      Picture: InThePage,
    },
    {
      label: { az: 'ayrı faylda', en: 'in its own file' },
      mood: 'smug',
      says: { az: 'menyu da, sifariş də eyni fayla baxır.', en: 'the menu and the orders read the same file.' },
      example: {
        language: 'text',
        code: 'tea.css:\n  p { color: darkred; }\n\nmenu.html, in the head:\n  <link rel="stylesheet" href="tea.css">\n\norder.html, in the head:\n  <link rel="stylesheet" href="tea.css">',
      },
      meaning: {
        az: '`.css` faylının içində yalnız qaydalar olur, `<style>` yazılmır. `rel="stylesheet"` brauzerə bunun CSS faylı olduğunu deyir, `href` isə faylın yeridir.',
        en: 'a `.css` file holds only rules, without `<style>`. `rel="stylesheet"` tells the browser that this is a CSS file, and `href` says where it is.',
      },
      Picture: OneFile,
    },
  ],
}

const tea = '<p id="tea" class="hot">tea</p>'

const cascade: Part = {
  title: { az: 'iki qayda dalaşanda', en: 'when two rules fight' },
  paragraphs: [
    {
      az: 'eyni elementə iki qayda başqa-başqa rəng verə bilər. qalibi brauzer seçir, bu seçimin adı cascade-dir. o, əvvəlcə daha dəqiq selector-a baxır (specificity). dəqiqlik eynidirsə, aşağıda yazılan qalib gəlir.',
      en: 'two rules can give the same element different colours. the browser chooses the winner, and this is called the cascade. first it looks for the more exact selector (specificity). if both are equally exact, the one written later wins.',
    },
    {
      az: 'dəqiqliyi saymaq olar: selector-da neçə `id`, neçə class, neçə element adı var? soldan müqayisə et. `#tea` 1-0-0, `.hot` 0-1-0, `p` 0-0-1, `p.hot` (`hot` class-lı `<p>`) isə 0-1-1 edir. bir `id` istənilən qədər class-dan güclüdür.',
      en: 'you can count it: how many ids, how many classes and how many element names are in the selector? compare from the left. `#tea` is 1-0-0, `.hot` is 0-1-0, `p` is 0-0-1, and `p.hot` (a `<p>` with the class `hot`) is 0-1-1. one `id` is stronger than any number of classes.',
    },
    {
      az: '`style` attribute-u bu selector-ların hamısından güclüdür. `!important` ondan da güclüdür, amma belə yarışın sonu yoxdur: hər dəfə daha bir `!important` lazım olur.',
      en: 'the `style` attribute is stronger than all these selectors. `!important` beats even that, but it is a race without an end: every time you need one more `!important`.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri qaydaların yerini dəyişir. çay hansı rəngdə olacaq?', en: 'xəzri keeps moving the rules around. what colour will the tea be?' },
  choices: [
    {
      label: { az: '`p` və `p`', en: '`p` against `p`' },
      mood: 'smug',
      says: { az: 'axırıncı söz mənimdir! vıyy!', en: 'i get the last word! whoosh!' },
      example: page('p { color: darkgreen; }\np { color: mediumblue; }', tea),
      meaning: {
        az: 'iki selector eyni dərəcədə dəqiqdir (0-0-1). ona görə sonra yazılan qalib gəldi: çay mavidir.',
        en: 'both selectors are equally exact (0-0-1). so the later one won: the tea is blue.',
      },
      Picture: LaterWins,
    },
    {
      label: { az: '`.hot` və `p`', en: '`.hot` against `p`' },
      mood: 'shocked',
      says: { az: 'axıra qoydum, yenə uduzdu!', en: 'i put it last, and it still lost!' },
      example: page('.hot { color: darkred; }\np { color: mediumblue; }', tea),
      meaning: {
        az: 'class element adından dəqiqdir: 0-1-0 və 0-0-1. sıraya ehtiyac qalmadı, `p` aşağıda yazılsa da, çay tünd qırmızıdır.',
        en: 'a class is more exact than an element name: 0-1-0 against 0-0-1. the order did not matter: `p` stands later, and the tea is still dark red.',
      },
      Picture: ClassWins,
    },
    {
      label: { az: '`#tea` və `p.hot`', en: '`#tea` against `p.hot`' },
      mood: 'furious',
      says: { az: 'ikisi birləşdi, yenə birinə çatmadı!', en: 'two teamed up and still couldn’t beat one!' },
      example: page('#tea { color: darkgreen; }\np.hot { color: darkred; }', tea),
      meaning: {
        az: '1-0-0 və 0-1-1. soldakı rəqəm həlledicidir, ona görə `id` qalib gəldi və çay yaşıldır. elə buna görə `id` ilə yazılmış görünüşü sonra dəyişmək çətin olur.',
        en: '1-0-0 against 0-1-1. the number on the left decides, so the `id` won and the tea is green. that is also why looks written with an `id` are hard to change later.',
      },
      Picture: IdWins,
    },
    {
      label: { az: '`#tea` və `style`', en: '`#tea` against `style`' },
      mood: 'happy',
      says: { az: 'qayda dəftərini oğurladım, elementə yazdım!', en: 'i stole the rule book and wrote on the element!' },
      example: page('#tea { color: darkgreen; }', '<p id="tea" class="hot"\n  style="color: mediumblue">tea</p>'),
      meaning: {
        az: '`style` attribute-u bütün bu selector-lardan güclüdür: çay mavidir. qaydan “işləmirsə”, əvvəlcə bax, elementin üstündə `style` varmı.',
        en: 'the `style` attribute is stronger than all these selectors: the tea is blue. when a rule “does not work”, first look whether the element has a `style`.',
      },
      Picture: StyleWins,
    },
  ],
}

const inheritance: Part = {
  title: { az: 'valideyndən nə keçir', en: 'what children inherit' },
  paragraphs: [
    {
      az: 'elementin içindəki element onun uşağıdır. bəzi property-lər valideyndən uşağa keçir, buna inheritance deyilir. əsasən yazıya aid olanlar keçir: `color`, `font-family`, `font-size`.',
      en: 'an element inside another one is its child. some properties pass from the parent to the child, and this is called inheritance. it is mostly the ones about text: `color`, `font-family`, `font-size`.',
    },
    {
      az: 'qutuya aid olanlar keçmir: `border`, `margin`, `padding`, `width`. yoxsa bir çərçivə yazsaydın, içindəki hər şey çərçivəyə düşərdi.',
      en: 'the ones about the box don’t pass: `border`, `margin`, `padding`, `width`. otherwise one frame would put a frame around everything inside it.',
    },
    {
      az: 'elementin özünə yazılan istənilən qayda keçən dəyərdən güclüdür. bunun içinə brauzerin öz hazır qaydaları da daxildir: link-lər ona görə mavi olur. `inherit` dəyəri “valideyndəkini götür” deməkdir.',
      en: 'any rule for the element itself is stronger than an inherited value. that includes the browser’s own ready-made rules: they are why links are blue. the value `inherit` means “take what the parent has”.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran mirası araşdırır. uşaqlara nə qaldı?', en: 'kamran investigates the inheritance. what did the children get?' },
  choices: [
    {
      label: same('`color`'),
      mood: 'smug',
      says: { az: 'izlər aydındır: rəng valideyndən gəlib.', en: 'the trail is clear: the colour came from the parent.' },
      example: page('.menu { color: darkred; }', '<div class="menu">\n  <p>tea</p>\n  <p>cake</p>\n</div>'),
      meaning: {
        az: '`<p>`-lər üçün heç bir qayda yoxdur, amma hər ikisi tünd qırmızıdır: rəng onlara `<div>`-dən keçdi. ona görə saytın əsas yazı rəngi bir dəfə `body`-yə yazılır.',
        en: 'there is no rule for the `<p>` elements, but both are dark red: they inherited `color` from the `<div>`. that is why the main text colour of a site is written once, on `body`.',
      },
      Picture: ColorGoesDown,
    },
    {
      label: same('`border`'),
      mood: 'calm',
      says: { az: 'çərçivə bir dənədir. uşaqlar əliboş qalıb.', en: 'there’s one frame. the children got nothing.' },
      example: page('.menu { border: 4px solid darkred; }', '<div class="menu">\n  <p>tea</p>\n  <p>cake</p>\n</div>'),
      meaning: {
        az: 'çərçivə yalnız `<div>`-in ətrafındadır. `border` qutuya aiddir, ona görə uşaqlara keçmir.',
        en: 'the frame is only around the `<div>`. `border` belongs to the box, so the children don’t inherit it.',
      },
      Picture: BorderStays,
    },
    {
      label: { az: '`color` və link', en: '`color` and a link' },
      mood: 'shocked',
      says: { az: 'bu uşaq niyə mavidir? iş dərinləşir.', en: 'why is this child blue? the case gets deeper.' },
      example: page('.menu { color: darkred; }', '<div class="menu">\n  <p>tea</p>\n  <a href="#tea">more tea</a>\n</div>'),
      meaning: {
        az: 'brauzerin link-lər üçün öz qaydası var. o, birbaşa `<a>`-ya yazılıb, ona görə valideyndən gələn rəngdən güclüdür.',
        en: 'the browser has its own rule for links. it is written for `<a>` itself, so it is stronger than the colour that comes from the parent.',
      },
      Picture: LinkIsBlue,
    },
    {
      label: same('`inherit`'),
      mood: 'happy',
      says: { az: 'iş bağlandı! mirası özü istəməli imiş.', en: 'case closed! it only had to ask for it.' },
      example: page('.menu { color: darkred; }\na { color: inherit; }', '<div class="menu">\n  <p>tea</p>\n  <a href="#tea">more tea</a>\n</div>'),
      meaning: {
        az: 'indi `<a>` üçün sənin qaydan var və o deyir: valideynin rəngini götür. altındakı xətt qaldı, yəni link hələ də seçilir.',
        en: 'now there is a rule of yours for `<a>`, and it says: take the colour of the parent. the line under it stayed, so you can still see that it is a link.',
      },
      Picture: LinkInherits,
    },
  ],
}

const wide = { az: 'Chrome-da ölçülən en, çərçivə ilə birlikdə', en: 'the width measured in Chrome, with the border' }

const box: Part = {
  title: { az: 'hər element bir qutudur', en: 'every element is a box' },
  paragraphs: [
    {
      az: 'qutu içəridən bayıra belə qurulur: məzmun, `padding` (məzmunla çərçivənin arası), `border` (çərçivə), `margin` (qonşulardan məsafə). bu quruluşa box model deyilir.',
      en: 'from the inside out, a box has: the content, `padding` (space between content and border), `border`, and `margin` (distance to the neighbours). this is called the box model.',
    },
    {
      az: '`width: 150px` yazanda adətən yalnız məzmunun eni 150 olur. soldan və sağdan `padding` və `border` üstünə gəlir. `box-sizing: border-box` isə bunu dəyişir: 150 bütün qutunun enidir, çərçivə də içindədir. ona görə bir çox sayt bunu bütün elementlərə yazır: `* { box-sizing: border-box; }`, burada `*` “hamısı” deməkdir.',
      en: '`width: 150px` normally sets the width of the content only. the `padding` and the `border` on the left and right are added to it. `box-sizing: border-box` changes that: 150 is then the whole box, border included. so many sites write it for all elements: `* { box-sizing: border-box; }`, where `*` means “everything”.',
    },
    {
      az: '`margin` qutunun enindən kənardadır. alt-alta duran iki abzasın margin-ləri toplanmır: böyüyü qalır.',
      en: '`margin` is outside the width of the box. when two paragraphs stand one above the other, their margins are not added up: the bigger one stays.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma tort qutusunu 150px-lik rəfə qoyur. sığacaq?', en: 'dolma puts the cake box on a shelf of 150px. will it fit?' },
  choices: [
    {
      label: { az: 'adi hesab', en: 'the normal way' },
      mood: 'shocked',
      says: { az: 'sığmadı.', en: 'no.' },
      example: measured('.cake {\n  width: 150px;\n  padding: 20px;\n  border: 5px solid darkred;\n}', '<div class="cake">cake</div>', wide.az, wide.en, '200 px'),
      meaning: {
        az: '150 + 20 + 20 + 5 + 5 = 200. 150 yazdın, qutu 200 tutur: `padding` və `border` hər iki tərəfdən üstünə gəldi.',
        en: '150 + 20 + 20 + 5 + 5 = 200. you wrote 150, and the box takes 200: `padding` and `border` were added on both sides.',
      },
      Picture: Grows,
    },
    {
      label: same('`border-box`'),
      mood: 'smug',
      says: { az: 'sığdı.', en: 'yes.' },
      example: measured('.cake {\n  box-sizing: border-box;\n  width: 150px;\n  padding: 20px;\n  border: 5px solid darkred;\n}', '<div class="cake">cake</div>', wide.az, wide.en, '150 px'),
      meaning: {
        az: 'indi 150 çərçivədən çərçivəyədir. məzmuna 100 qaldı: 150 − 20 − 20 − 5 − 5. yazdığın rəqəm gördüyün rəqəmdir.',
        en: 'now 150 goes from border to border. 100 is left for the content: 150 − 20 − 20 − 5 − 5. the number you write is the number you see.',
      },
      Picture: StaysPut,
    },
    {
      label: { az: 'iki `margin`', en: 'two margins' },
      mood: 'sleepy',
      says: { az: 'otuz.', en: 'thirty.' },
      example: measured('p { background: gold; }\n.tea { margin-bottom: 30px; }\n.cake { margin-top: 10px; }', '<p class="tea">tea</p>\n<p class="cake">cake</p>', 'Chrome-da ölçülən ara', 'the gap measured in Chrome', '30 px'),
      meaning: {
        az: 'ara 40 deyil, 30-dur: abzasların margin-ləri üst-üstə düşür və böyüyü qalır. ingiliscə adı margin collapsing-dir. bu, yan-yana yox, alt-alta duranlarda olur.',
        en: 'the gap is not 40 but 30: the margins of the paragraphs overlap, and the bigger one stays. this is called margin collapsing. it happens above and below, never on the left and right.',
      },
      Picture: OneGap,
    },
  ],
}

const size = { az: 'Chrome-un hesabladığı font-size', en: 'the font-size that Chrome calculated' }

const units: Part = {
  title: { az: 'ölçülər və rənglər', en: 'units and colours' },
  paragraphs: [
    {
      az: '`px` sabit ölçüdür. `rem` səhifənin əsas yazı ölçüsünə (`<html>`-dəki `font-size`-a) baxır: 2rem onun iki qatıdır. əsas ölçü adətən 16px olur, amma adam onu brauzerdə böyüdə bilər. onda `rem` ilə yazılan mətn də böyüyür, `px` ilə yazılan isə yerində qalır.',
      en: '`px` is a fixed size. `rem` looks at the main text size of the page (the `font-size` of `<html>`): 2rem is twice that. the main size is normally 16px, but people can make it bigger in their browser. then text in `rem` grows too, while text in `px` stays as it is.',
    },
    {
      az: '`font-size`-da `em` valideynin yazı ölçüsünə baxır: 1.5em bir yarım qatdır. `%` da nisbətdir: `width: 50%` valideynin eninin yarısıdır. sıfırdan başqa hər uzunluğun vahidini yaz: `width: 20` səhvdir və brauzer onu buraxır.',
      en: 'in `font-size`, `em` looks at the text size of the parent: 1.5em is one and a half times that. `%` is relative too: `width: 50%` is half the width of the parent. every length except zero needs its unit: `width: 20` is a mistake, and the browser skips it.',
    },
    {
      az: 'rəngi adla (`red`), `#` və altı işarə ilə (`#ff0000`) və ya `rgb(255 0 0)` ilə yazmaq olar. son ikisi eyni şeyi deyir: nə qədər qırmızı, yaşıl və mavi işıq var. `#`-dən sonra hər rəngə iki işarə düşür: `00` heç yoxdur, `ff` isə tam gücüdür (255).',
      en: 'a colour can be a name (`red`), a `#` with six signs (`#ff0000`) or `rgb(255 0 0)`. the last two say the same thing: how much red, green and blue light there is. after the `#`, each of the three has two signs: `00` is none, `ff` is full power (255).',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz hər şeyi ölçüb yazır. nə ilə ölçsün?', en: 'nərgiz measures everything and writes it down. in what?' },
  choices: [
    {
      label: same('`px`'),
      mood: 'calm',
      says: { az: 'iyirmi yazdım, iyirmidir. müzakirə yoxdur.', en: 'i wrote twenty, it is twenty. no discussion.' },
      example: measured('html { font-size: 24px; }\n.tea { font-size: 20px; }', '<p class="tea">tea</p>\n<p>cake</p>', size.az, size.en, 'tea: 20px\ncake: 24px'),
      meaning: {
        az: 'burada `html { font-size: 24px; }` adamın brauzerdə yazını böyütməsini əvəz edir. tort böyüdü, çay 20-də qaldı.',
        en: 'here `html { font-size: 24px; }` plays the person who made the text bigger in the browser. the cake grew, the tea stayed at 20.',
      },
      Picture: InPx,
    },
    {
      label: same('`rem`'),
      mood: 'happy',
      says: { az: 'əsas ölçü böyüsə, bu da böyüyür. qaydasında.', en: 'when the main size grows, this grows. all in order.' },
      example: measured('html { font-size: 24px; }\n.tea { font-size: 2rem; }', '<p class="tea">tea</p>\n<p>cake</p>', size.az, size.en, 'tea: 48px\ncake: 24px'),
      meaning: {
        az: '2 × 24 = 48. adi halda, əsas ölçü 16 olanda, 2rem 32px edərdi. yazı ölçüləri üçün yaxşı seçimdir: adamın brauzerdəki istəyinə hörmət edir.',
        en: '2 × 24 = 48. normally, with a main size of 16, 2rem would be 32px. a good choice for text sizes: it respects what people set in their browser.',
      },
      Picture: InRem,
    },
    {
      label: same('`em`'),
      mood: 'shocked',
      says: { az: 'bu, valideyninə baxıb özünü ölçür?!', en: 'this one measures itself by its parent?!' },
      example: measured('.menu { font-size: 20px; }\n.tea { font-size: 1.5em; }', '<div class="menu">\n  <p class="tea">tea</p>\n</div>', size.az, size.en, 'tea: 30px'),
      meaning: {
        az: '1.5 × 20 = 30: ölçü valideyndən, yəni `.menu`-dan götürüldü. iç-içə elementlərdə `em` hər qatda yenidən vurulur, ona görə `rem` ilə hesab daha asandır.',
        en: '1.5 × 20 = 30: the size came from the parent, `.menu`. in nested elements `em` multiplies again on every level, so `rem` is easier to calculate with.',
      },
      Picture: InEm,
    },
    {
      label: { az: 'rənglər', en: 'colours' },
      mood: 'furious',
      says: { az: 'bir rəngin üç adı var? siyahım uzanır!', en: 'three names for one colour? my list gets longer!' },
      example: page('.a { background: red; }\n.b { background: #ff0000; }\n.c { background: rgb(255 0 0); }', '<p class="a">tea</p>\n<p class="b">soup</p>\n<p class="c">cake</p>'),
      meaning: {
        az: 'üç zolaq eyni rəngdədir: qırmızı tam gücündə, yaşıl və mavi sıfır. `background` elementin fonudur, `color` isə yazının rəngi.',
        en: 'all three stripes have the same colour: red at full power, no green, no blue. `background` is the colour behind the element, `color` is the colour of the text.',
      },
      Picture: ThreeNames,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'tulip-class', idea: 'rules',
    question: { az: 'gül mağazasının səhifəsində bir neçə elementin `class`-ı `red`-dir. onları seçən selector hansıdır?', en: 'on the page of a flower shop, several elements have the class `red`. which selector picks them?' },
    options: [same('`.red`'), same('`#red`'), same('`red`'), same('`<red>`')],
    explanation: {
      az: 'nöqtə class deməkdir. `#red` yazsan, brauzer `id`-ni axtarır, `red` yazsan, `<red>` adlı elementi axtarır, belə element isə yoxdur.',
      en: 'a dot means class. `#red` looks for an `id`, and `red` alone for an element named `<red>`, which does not exist.',
    },
  },
  {
    kind: 'choice', id: 'unknown-property', idea: 'rules',
    question: { az: 'brauzer bu qayda ilə nə edir?', en: 'what does the browser do with this rule?' },
    example: css('.rose {\n  colr: crimson;\n  font-size: 20px;\n}'),
    options: [
      { az: 'yalnız `colr` sətrini buraxır', en: 'it skips only the `colr` line' },
      { az: 'bütün qaydanı buraxır', en: 'it skips the whole rule' },
      { az: 'səhifədə səhv mesajı göstərir', en: 'it shows an error message on the page' },
      { az: '`colr`-u özü `color`-a düzəldir', en: 'it corrects `colr` to `color` by itself' },
    ],
    explanation: {
      az: 'brauzer yalnız tanımadığını buraxır və davam edir. heç nə düzəltmir və səhifədə heç nə demir.',
      en: 'the browser skips only what it does not know, and goes on. it corrects nothing, and says nothing on the page.',
    },
  },
  {
    kind: 'choice', id: 'fifty-pages', idea: 'places',
    question: { az: 'gül mağazasının 50 səhifəsi var. hamısında başlıqların rəngini bir yerdə dəyişmək istəyirlər. qayda harada olmalıdır?', en: 'the flower shop has 50 pages. they want to change the colour of all headings in one place. where should the rule be?' },
    options: [
      { az: 'hamısının qoşduğu `.css` faylında', en: 'in a `.css` file that they all connect' },
      { az: 'hər səhifənin öz `<style>`-ında', en: 'in the `<style>` of every page' },
      { az: 'hər başlığın `style` attribute-unda', en: 'in the `style` attribute of every heading' },
    ],
    explanation: {
      az: '`<style>` yalnız öz səhifəsi üçündür, `style` attribute-u isə bir element üçün. ayrı faylı bütün səhifələr `<link>` ilə qoşur.',
      en: '`<style>` works for its own page only, and the `style` attribute for one element. all pages can connect the same file with `<link>`.',
    },
  },
  {
    kind: 'choice', id: 'class-or-later', idea: 'cascade',
    question: { az: '`<p class="sale">rose</p>` hansı rəngdə olacaq?', en: 'what colour will `<p class="sale">rose</p>` be?' },
    example: css('.sale { color: green; }\np { color: gray; }\np { color: black; }'),
    options: [
      { az: 'yaşıl', en: 'green' },
      { az: 'boz', en: 'grey' },
      { az: 'qara', en: 'black' },
    ],
    explanation: {
      az: 'class element adından dəqiqdir. sıraya yalnız dəqiqlik eyni olanda baxılır.',
      en: 'a class is more exact than an element name. the order only counts when both are equally exact.',
    },
  },
  {
    kind: 'choice', id: 'count-it', idea: 'cascade',
    question: { az: '`p.fresh` selector-unun dəqiqliyi (specificity) neçədir?', en: 'what is the specificity of the selector `p.fresh`?' },
    options: [same('0-1-1'), same('1-0-1'), same('0-2-0'), same('0-0-2')],
    explanation: {
      az: 'sıra belədir: `id`, class, element adı. burada `id` yoxdur, bir class (`fresh`) və bir element adı (`p`) var.',
      en: 'the order is: ids, classes, element names. here there is no `id`, one class (`fresh`) and one element name (`p`).',
    },
  },
  {
    kind: 'choice', id: 'what-passes', idea: 'inheritance',
    question: { az: 'buketin qutusuna bu qayda yazılıb. qutunun içindəki `<p>`-yə nə keçir?', en: 'this rule is on the box of a bouquet. what does a `<p>` inside the box inherit?' },
    example: css('.bouquet {\n  color: purple;\n  border: 2px solid;\n  padding: 10px;\n}'),
    options: [
      { az: 'yalnız `color`', en: 'only `color`' },
      { az: 'yalnız `border` və `padding`', en: 'only `border` and `padding`' },
      { az: 'üçü də', en: 'all three' },
      { az: 'heç biri', en: 'none of them' },
    ],
    explanation: {
      az: 'yazıya aid property-lər keçir, qutuya aid olanlar keçmir.',
      en: 'properties about text are inherited, properties about the box are not.',
    },
  },
  {
    kind: 'choice', id: 'vase-width', idea: 'box',
    question: { az: 'bu qutu çərçivəsi ilə birlikdə neçə piksel enində olur?', en: 'how many pixels wide is this box, with its border?' },
    example: css('.vase {\n  width: 200px;\n  padding: 10px;\n  border: 1px solid;\n}'),
    options: [same('222'), same('211'), same('200'), same('178')],
    explanation: {
      az: '200 + 10 + 10 + 1 + 1. `box-sizing: border-box` yazılmayıb, ona görə `padding` və `border` hər iki tərəfdən üstünə gəlir.',
      en: '200 + 10 + 10 + 1 + 1. there is no `box-sizing: border-box`, so `padding` and `border` are added on both sides.',
    },
  },
  {
    kind: 'choice', id: 'rem-grows', idea: 'units',
    question: { az: 'müştəri brauzerdə əsas yazı ölçüsünü böyütdü. hansı qiymət yazısı da böyüyəcək?', en: 'a customer made the main text size bigger in the browser. which price text grows too?' },
    options: [same('`font-size: 1.25rem`'), same('`font-size: 20px`'), same('`font-size: 20`')],
    explanation: {
      az: '`rem` əsas yazı ölçüsünə baxır, `px` isə sabitdir. vahidi olmayan 20-ni brauzer ümumiyyətlə buraxır.',
      en: '`rem` looks at the main text size, while `px` is fixed. the browser skips a 20 without a unit altogether.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'kamran-selector', idea: 'rules',
    question: { az: 'şahid deyir ki, qayda səhifədə yalnız bir elementə aid idi. `#` ilə başlayırdı. nəyə baxırdı?', en: 'a witness says the rule was for just one element of the page. it began with a `#`. what was it looking at?' },
    options: [
      { az: 'elementin `id`-sinə', en: 'the `id` of the element' },
      { az: 'elementin `class`-ına', en: 'the `class` of the element' },
      { az: 'elementin rənginə', en: 'the colour of the element' },
    ],
    explanation: { az: 'selector-da `#` `id` deməkdir, nöqtə isə class.', en: 'in a selector, `#` means `id`, and a dot means class.' },
  },
  {
    kind: 'choice', id: 'kamran-equal', idea: 'cascade',
    question: { az: 'iki qayda eyni elementə iki rəng verib, selector-ları eyni dərəcədə dəqiqdir. hansı qalib gəlib?', en: 'two rules gave one element two colours, and their selectors are equally exact. which one won?' },
    options: [
      { az: 'sonra yazılan', en: 'the one written later' },
      { az: 'əvvəl yazılan', en: 'the one written first' },
      { az: 'heç biri, rəng dəyişməyib', en: 'neither, the colour did not change' },
    ],
    explanation: { az: 'dəqiqlik eyni olanda sıraya baxılır və axırıncı qalib gəlir.', en: 'when both are equally exact, the order decides, and the last one wins.' },
  },
  {
    kind: 'choice', id: 'kamran-blue-link', idea: 'inheritance',
    question: { az: '`body { color: green; }` yazılıb, amma link-lər mavi qalıb. səbəb nədir?', en: '`body { color: green; }` is written, but the links stayed blue. why?' },
    options: [
      { az: 'brauzerin link-lər üçün öz qaydası var', en: 'the browser has its own rule for links' },
      { az: '`color` valideyndən uşağa keçmir', en: '`color` is not inherited' },
      { az: '`body` üçün qayda yazmaq olmur', en: 'you can’t write rules for `body`' },
    ],
    explanation: {
      az: '`color` keçir, amma elementin özünə yazılan qayda keçən dəyərdən güclüdür, brauzerin hazır qaydası olsa belə.',
      en: '`color` is inherited, but a rule for the element itself is stronger than an inherited value, even if it is the browser’s own.',
    },
  },
  {
    kind: 'choice', id: 'kamran-border-box', idea: 'box',
    question: { az: 'qutuda `box-sizing: border-box` və `width: 300px` var. 300-ə nə daxildir?', en: 'a box has `box-sizing: border-box` and `width: 300px`. what is included in the 300?' },
    options: [
      { az: 'məzmun, `padding` və `border`', en: 'the content, `padding` and `border`' },
      { az: 'yalnız məzmun', en: 'only the content' },
      { az: 'məzmun, `padding`, `border` və `margin`', en: 'the content, `padding`, `border` and `margin`' },
    ],
    explanation: { az: 'ad özü deyir: çərçivəyə (`border`) qədər. `margin` həmişə bayırdadır.', en: 'the name says it: up to the `border`. `margin` is always outside.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'CSS qaydalardan ibarətdir: selector kimin dəyişəcəyini, property və dəyər isə nəyin dəyişəcəyini deyir. qaydalar dalaşanda əvvəlcə dəqiqlik, sonra sıra həll edir.',
    en: 'CSS is made of rules: the selector says who changes, the property and its value say what changes. when rules fight, first exactness decides, then the order.',
  },
  opening,
  parts: [rules, places, cascade, inheritance, box, units],
  mistakes: [
    {
      title: { az: 'nöqtəli vergül unudulub', en: 'a forgotten semicolon' },
      wrong: { ...page('p {\n  color: darkred\n  font-size: 28px;\n}', '<p>tea</p>') },
      right: { ...page('p {\n  color: darkred;\n  font-size: 28px;\n}', '<p>tea</p>') },
      why: {
        az: 'nöqtəli vergül olmayanda brauzer iki sətri bir uzun dəyər kimi oxuyur, belə rəng isə yoxdur. ona görə ikisi də itir: nə rəng, nə ölçü.',
        en: 'without the semicolon, the browser reads both lines as one long value, and there is no such colour. so both are lost: the colour and the size.',
      },
    },
    {
      title: { az: 'HTML-də nöqtə ilə class', en: 'a class with a dot in the HTML' },
      wrong: { ...page('.hot { color: darkred; }', '<p class=".hot">tea</p>') },
      right: { ...page('.hot { color: darkred; }', '<p class="hot">tea</p>') },
      why: {
        az: 'nöqtə yalnız CSS-dədir və “class” deməkdir. HTML-də yazsan, class-ın adı `.hot` olur, `.hot` selector-u isə `hot` adını axtarır.',
        en: 'the dot belongs to CSS only, where it means “class”. in the HTML it becomes part of the name `.hot`, but the selector `.hot` looks for the name `hot`.',
      },
    },
    {
      title: { az: 'hər uduzan qaydaya `!important`', en: '`!important` for every losing rule' },
      wrong: { ...page('#tea { color: mediumblue; }\n.hot { color: darkred !important; }', tea) },
      right: { ...page('.tea { color: mediumblue; }\n.hot { color: darkred; }', '<p class="tea hot">tea</p>') },
      why: {
        az: 'səhifə eyni görünür, amma növbəti dəfə bu rəngi dəyişmək üçün daha bir `!important` lazım olacaq. `id` əvəzinə class yazsan, qaydalar bərabər olur və sıra kifayət edir. (bir elementin iki class-ı ola bilər, aralarında boşluq qoyulur.)',
        en: 'the page looks the same, but the next change of this colour will need one more `!important`. with a class instead of the `id`, the rules are equal and the order is enough. (an element can have two classes, with a space between them.)',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`p` element adı, `.hot` class, `#tea` isə `id`-dir.', en: '`p` is an element name, `.hot` is a class, and `#tea` is an `id`.' },
      { az: 'tanınmayan property və ya dəyər səssizcə buraxılır.', en: 'an unknown property or value is skipped without a word.' },
      { az: 'əvvəl dəqiqlik (`id`, class, ad), sonra sıra. `style` attribute-u hamısından güclüdür.', en: 'first exactness (`id`, class, name), then the order. the `style` attribute beats them all.' },
      { az: 'yazıya aid olan keçir, qutuya aid olan keçmir.', en: 'text properties are inherited, box properties are not.' },
      { az: '`border-box` ilə yazdığın en qutunun əsl enidir.', en: 'with `border-box`, the width you write is the real width of the box.' },
      { az: 'yazı ölçüsü üçün `rem` yaxşı seçimdir.', en: '`rem` is a good choice for text sizes.' },
    ],
    example: css('* { box-sizing: border-box; }\n\n.hot {\n  color: darkred;\n  font-size: 1.25rem;\n  padding: 10px;\n}'),
  },
  game: {
    kind: 'order',
    task: {
      az: 'hər sətir eyni çaya rəng verir: `<p id="tea" class="hot">`. onları ən zəifdən ən güclüyə düz.',
      en: 'every line gives a colour to the same tea: `<p id="tea" class="hot">`. put them in order, from the weakest to the strongest.',
    },
    lines: ['body { color: gray; }', 'p { color: black; }', '.hot { color: red; }', 'p.hot { color: orange; }', '#tea { color: green; }', 'style="color: blue"'],
    explanation: {
      az: '`body`-dəki rəng çaya yalnız keçir (inheritance), ona görə ən zəifdir. sonra selector-ların dəqiqliyi gəlir: 0-0-1, 0-1-0, 0-1-1, 1-0-0. `style` attribute-u hamısından güclüdür.',
      en: 'the colour of `body` is only inherited, so it is the weakest. then the selectors by exactness: 0-0-1, 0-1-0, 0-1-1, 1-0-0. the `style` attribute beats them all.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'MDN: getting started with CSS', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Getting_started' },
    { title: 'MDN: handling conflicts (cascade, specificity, inheritance)', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Handling_conflicts' },
    { title: 'MDN: specificity', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity' },
    { title: 'MDN: CSS error handling', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Syntax/Error_handling' },
    { title: 'MDN: the box model', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model' },
    { title: 'MDN: values and units', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units' },
  ],
}
