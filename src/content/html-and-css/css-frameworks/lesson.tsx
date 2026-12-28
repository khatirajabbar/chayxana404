import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import { bootstrapCss } from './bootstrap'
import {
  ByHand, CardWords, Found, FromSm, LastOne, ManySmall, OddNumber, OneReady, OnHover, Paddings, Painted, Pieces, PlainHeading, StickerProps, Typo,
  WholeNames,
} from './pictures'
import { tailwindCss } from './tailwind'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const html = (code: string): Example => ({ language: 'html', code })
const text = (code: string): Example => ({ language: 'text', code })
const csharp = (code: string): Example => ({ language: 'csharp', code })

// A page with the CSS that the real Tailwind made for it.
const page = (code: string): Example => ({
  ...html(code), before: `<style>\n${tailwindCss}\n</style>\n\n<body class="p-4">\n`, after: '\n</body>', showsPage: true,
})
const made = { az: 'tailwindcss 4.3.5-in yazdığı CSS, qısaldılıb', en: 'the CSS that tailwindcss 4.3.5 wrote, shortened' }
const withCss = (code: string, prints: string): Example => ({ ...page(code), prints, outputTitle: made })

const opening: Scene = {
  cast: { left: 'nergiz', behind: 'dolma', right: 'xezri' },
  Props: StickerProps,
  shots: [
    {
      seconds: 2.4, speaker: 'nergiz', moods: { nergiz: 'calm', dolma: 'sleepy', xezri: 'shocked' },
      text: { az: 'stəkanları əllə rəngləyirəm. üçüncü saatdır.', en: 'i paint the cups by hand. this is hour three.' },
    },
    {
      seconds: 2.2, speaker: 'xezri', moods: { xezri: 'smug', nergiz: 'shocked', dolma: 'sleepy' },
      text: { az: 'al, min dənə hazır stiker!', en: 'here, a thousand ready stickers!' },
    },
    {
      seconds: 1.8, speaker: 'nergiz', moods: { nergiz: 'happy', xezri: 'smug', dolma: 'sleepy' },
      text: { az: 'bir dəqiqəyə bitdi!', en: 'done in a minute!' },
    },
    {
      seconds: 2.2, speaker: 'nergiz', moods: { nergiz: 'furious', xezri: 'happy', dolma: 'calm' },
      text: { az: 'bəs ortadakı stəkan hanı?!', en: 'and where is the middle cup?!' },
    },
    {
      seconds: 1.8, speaker: 'dolma', moods: { dolma: 'calm', nergiz: 'shocked', xezri: 'smug' },
      text: { az: 'altında.', en: 'underneath.' },
    },
  ],
}

const ready: Part = {
  title: { az: 'hazır CSS nə verir, nə istəyir', en: 'what ready CSS gives and costs' },
  paragraphs: [
    {
      az: 'CSS framework başqalarının yazdığı hazır CSS və onu işlətmə qaydalarıdır. iki növünə çox rast gəlinir. component class-larda bir-iki class bütöv hazır şey verir: Bootstrap-da `btn btn-primary` hazır düymədir. utility class-larda isə bir class bir kiçik iş görür: Tailwind-də `text-white` yalnız yazını ağ edir.',
      en: 'a CSS framework is ready-made CSS by other people, with rules for using it. you will often meet two kinds. with component classes, one or two classes give you a whole finished thing: in Bootstrap, `btn btn-primary` is a ready button. with utility classes, one class does one small job: in Tailwind, `text-white` only makes the text white.',
    },
    {
      az: 'nə verir: sınanmış ölçülər və rənglər, eyni görünüş, daha az öz CSS-in. nə istəyir: adlarını öyrənmək, HTML-də uzun class siyahıları və ya hamınınkına oxşayan düymələr, bir də layihədə yeniləməli olduğun daha bir şey.',
      en: 'what it gives: tested sizes and colours, one consistent look, less CSS of your own. what it costs: learning its names, long lists of classes in the HTML or buttons that look like everybody’s, and one more thing in the project that needs updates.',
    },
    {
      az: 'framework CSS-i əvəz etmir. o, sənin əvəzinə eyni qaydaları yazır: `padding`, flexbox, media query. nəsə düz görünməyəndə yenə CSS bilməlisən.',
      en: 'a framework does not replace CSS. it writes the same rules for you: `padding`, flexbox, media queries. when something looks wrong, you still need to know CSS.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxuda bir düymə lazımdır. haradan götürsün?', en: 'noxud needs a button. where should he get it?' },
  choices: [
    {
      label: { az: 'öz CSS-i', en: 'his own CSS' },
      mood: 'smug',
      says: { az: 'özüm yazdım! sənət əsəridir!', en: 'i wrote it myself! a work of art!' },
      example: {
        ...html('<style>\n  .order {\n    padding: 8px 16px;\n    border: 0;\n    background: darkgreen;\n    color: white;\n  }\n</style>\n\n<button class="order">order tea</button>'),
        before: '<style>\n  button { font: 16px sans-serif; }\n</style>\n\n', showsPage: true,
      },
      meaning: {
        az: 'hər şey sənin əlindədir və heç nə qoşmadın. əvəzində ad da, ölçü də, rəng də səndən çıxır, növbəti düymə üçün yenə qərar verməlisən.',
        en: 'you control everything and connected nothing. in return, the name, the sizes and the colour are all up to you, and the next button needs new decisions.',
      },
      Picture: ByHand,
    },
    {
      label: same('Bootstrap'),
      mood: 'happy',
      says: { az: 'iki söz, bir düymə! getdim.', en: 'two words, one button! i’m off.' },
      example: {
        ...html('<button class="btn btn-primary">\n  order tea\n</button>'),
        before: `<style>\n${bootstrapCss}\n</style>\n\n`, showsPage: true,
      },
      meaning: {
        az: '`btn` düymənin əsasını, `btn-primary` isə rəngini verir (Bootstrap 5.3.9). siçanla üstünə gələndə tündləşir, bunu da sən yazmadın. “bütün fayl” hissəsində yalnız bu düymənin əsas qaydaları var, əsl `bootstrap.min.css` isə təxminən 232 KB-dır (sıxılmamış).',
        en: '`btn` gives the basics of a button and `btn-primary` its colour (Bootstrap 5.3.9). it gets darker under the mouse, and you didn’t write that either. “the whole file” holds only the main rules of this button, while the real `bootstrap.min.css` is about 232 KB (not compressed).',
      },
      Picture: OneReady,
    },
    {
      label: same('Tailwind'),
      mood: 'calm',
      says: { az: 'beş kiçik söz. düyməni özüm yığdım.', en: 'five small words. i put the button together.' },
      example: page('<button class="rounded bg-green-700 px-4 py-2\n  text-white">\n  order tea\n</button>'),
      meaning: {
        az: 'hazır düymə yoxdur, hazır hissələr var (Tailwind 4.3.5). görünüşü özün seçirsən, amma hər ölçü və rəng hazır cədvəldən gəlir. class adı fikirləşmək lazım deyil.',
        en: 'there is no ready button, there are ready parts (Tailwind 4.3.5). you decide on the look, but every size and colour comes from a ready scale. you don’t have to invent a class name.',
      },
      Picture: ManySmall,
    },
  ],
}

const small: Part = {
  title: { az: 'bir class, bir iş', en: 'one class, one job' },
  paragraphs: [
    {
      az: 'Tailwind class-ları CSS-in qısa adlarıdır. `p` hərfi `padding`, `m` isə `margin` deməkdir. `px` sola və sağa, `py` yuxarıya və aşağıya aiddir. rəqəm 0.25rem-lə vurulur: `p-4` 1rem-dir, yəni adətən 16px.',
      en: 'Tailwind classes are short names for CSS. `p` means `padding` and `m` means `margin`. `px` is for left and right, `py` for top and bottom. the number is multiplied by 0.25rem: `p-4` is 1rem, normally 16px.',
    },
    {
      az: 'rənglərdə `bg` fondur, `text` isə yazı. `green-700`-də rəqəm piksel deyil, tündlükdür: 50 ən açıq, 950 ən tünd. `text-2xl` isə rəng yox, yazı ölçüsüdür.',
      en: 'for colours, `bg` is the background and `text` the text. in `green-700` the number is not pixels but how dark it is: 50 is the lightest and 950 the darkest. `text-2xl`, on the other hand, is a text size.',
    },
    {
      az: 'Tailwind özü ilə Preflight adlı başlanğıc qaydalar gətirir. o, brauzerin hazır görünüşünü silir: başlıqlar adi mətn kimi olur, siyahılarda nöqtələr, abzaslarda margin qalmır. görünüşü class-larla özün verirsən.',
      en: 'Tailwind comes with starting rules called Preflight. they remove the ready-made look of the browser: headings look like normal text, lists have no dots, paragraphs have no margins. you add the look yourself, with classes.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz hər stikerin altındakı CSS-i yoxlayır. hansını qaldırsın?', en: 'nərgiz checks the CSS under every sticker. which one should she lift?' },
  choices: [
    {
      label: same('`p-4`, `p-8`'),
      mood: 'calm',
      says: { az: 'dörd vur dörddə bir: bir. hesab düzdür.', en: 'four times a quarter: one. the sum is right.' },
      example: withCss('<p class="bg-amber-200 p-4">tea</p>\n<p class="bg-green-700 p-8 text-white">cake</p>', '--spacing: 0.25rem;\n\n.p-4 {\n  padding: calc(var(--spacing) * 4);\n}\n.p-8 {\n  padding: calc(var(--spacing) * 8);\n}'),
      meaning: {
        az: '`--spacing` CSS-in özünün dəyişənidir, `var` onu oxuyur, `calc` isə hesablayır. 0.25 × 4 = 1rem, 0.25 × 8 = 2rem, yəni adətən 16px və 32px.',
        en: '`--spacing` is a variable of CSS itself, `var` reads it, and `calc` calculates. 0.25 × 4 = 1rem and 0.25 × 8 = 2rem, so normally 16px and 32px.',
      },
      Picture: Paddings,
    },
    {
      label: same('`bg-green-700`'),
      mood: 'happy',
      says: { az: 'hər rəngin nömrəsi var! nə gözəl!', en: 'every colour has a number! lovely!' },
      example: withCss('<p class="bg-green-700 text-white">\n  tea\n</p>', '--color-green-700: oklch(52.7% 0.154 150.069);\n--color-white: #fff;\n\n.bg-green-700 {\n  background-color: var(--color-green-700);\n}\n.text-white {\n  color: var(--color-white);\n}'),
      meaning: {
        az: 'iki class, iki property. `oklch` rəngi yazmağın daha bir yoludur. rənglər dəyişəndə saxlanılır, ona görə bir yerdə dəyişmək olur.',
        en: 'two classes, two properties. `oklch` is one more way to write a colour. the colours are kept in variables, so they can be changed in one place.',
      },
      Picture: Painted,
    },
    {
      label: { az: 'class-sız `<h2>`', en: '`<h2>` without classes' },
      mood: 'shocked',
      says: { az: 'başlığımı kim adi sətir elədi?!', en: 'who turned my heading into a normal line?!' },
      example: withCss('<h2>menu</h2>\n<p>tea</p>\n<h2 class="text-2xl font-bold">menu</h2>\n<p>tea</p>', 'h1, h2, h3, h4, h5, h6 {\n  font-size: inherit;\n  font-weight: inherit;\n}'),
      meaning: {
        az: 'bunu Preflight etdi: birinci başlıq ölçüsünü valideyndən götürür və adi mətnə oxşayır. ikincinin ölçüsünü class-lar verir. göz üçün fərq var, HTML üçün isə hər ikisi `<h2>`-dir.',
        en: 'this is Preflight: the first heading takes its size from the parent and looks like normal text. classes give the other one its size. they look different, but in the HTML both are an `<h2>`.',
      },
      Picture: PlainHeading,
    },
    {
      label: same('`hover:`'),
      mood: 'smug',
      says: { az: 'şərti var: yalnız siçan üstündə olanda.', en: 'there’s a condition: only under the mouse.' },
      example: withCss('<button class="bg-green-700 px-4 py-2\n  text-white hover:bg-green-900">\n  order tea\n</button>', '@media (hover: hover) {\n  .hover\\:bg-green-900:hover {\n    background-color: var(--color-green-900);\n  }\n}'),
      meaning: {
        az: '`hover:` “siçan üstündə olanda” deməkdir. qalan class-lar həmişə işləyir, bu isə yalnız o anda. media query-yə görə barmaqla işləyən telefonda bu qayda adətən işə düşmür, ona görə vacib heç nəyi yalnız `hover:` ilə göstərmə.',
        en: '`hover:` means “while the mouse is over it”. the other classes always work, this one only then. because of the media query, it normally does nothing on a phone that you touch with a finger, so never show anything important only with `hover:`.',
      },
      Picture: OnHover,
    },
  ],
}

const input = 'npx @tailwindcss/cli -i input.css -o output.css'

const build: Part = {
  title: { az: 'build: CSS haradan yaranır', en: 'the build: where the CSS comes from' },
  paragraphs: [
    {
      az: 'brauzer Tailwind-i tanımır, ona adi CSS faylı lazımdır. onu build addımı yaradır: Tailwind layihənin fayllarını oxuyur, class adlarını tapır və yalnız onlar üçün CSS yazır. səhifə hazır `output.css`-i `<link>` ilə qoşur.',
      en: 'the browser does not know Tailwind, it needs a normal CSS file. the build step makes it: Tailwind reads the files of your project, finds the class names, and writes CSS only for those. the page connects the finished `output.css` with `<link>`.',
    },
    {
      az: 'Tailwind kodu işə salmır, onu adi mətn kimi oxuyur. deməli, class adı faylda bütöv yazılmalıdır. hissələrdən yığılan ad (`$"bg-{color}-700"`) üçün CSS yaranmır. tanımadığı adı isə səssizcə buraxır.',
      en: 'Tailwind does not run your code, it reads it as plain text. so a class name has to stand in the file as a whole. a name put together from pieces (`$"bg-{color}-700"`) gets no CSS. and a name it does not know is skipped without a word.',
    },
    {
      az: 'yalnız sınamaq üçün build-siz yol da var: Play CDN adlı script CSS-i brauzerin içində yaradır. Tailwind-in sənədlərinə görə o, development üçündür, production üçün yox.',
      en: 'there is a way without a build, just for trying things out: a script called Play CDN makes the CSS inside the browser. the Tailwind docs say it is for development only, not for production.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo fayllardan CSS dəmləyir. içinə nə atdın?', en: 'samo brews CSS from your files. what did you put in?' },
  choices: [
    {
      label: { az: 'bütöv ad', en: 'a whole name' },
      mood: 'happy',
      says: { az: 'bir ad gördüm, bir qayda dəmlədim.', en: 'i saw one name, i brewed one rule.' },
      example: {
        ...text(`input.css:\n  @import "tailwindcss";\n\nmenu.html:\n  <p class="p-4">tea</p>\n\n${input}`),
        prints: '@layer utilities {\n  .p-4 {\n    padding: calc(var(--spacing) * 4);\n  }\n}', outputTitle: { az: 'output.css-in bir hissəsi (tailwindcss 4.3.5)', en: 'a part of output.css (tailwindcss 4.3.5)' },
      },
      meaning: {
        az: '`-i` girən, `-o` çıxan fayldır. Tailwind-də çoxlu class var, amma sən birini yazdın, ona görə fayla bir utility düşdü. (faylda Preflight və ölçülər də var, burada göstərilmir.)',
        en: '`-i` is the file that goes in, `-o` the one that comes out. Tailwind has a great many classes, but you wrote one, so one utility is in the file. (Preflight and the sizes are in there too, they are left out here.)',
      },
      Picture: Found,
    },
    {
      label: { az: 'hissələrdən ad', en: 'a name from pieces' },
      mood: 'shocked',
      says: { az: 'burada rəng görmürəm, balam. mötərizə görürəm.', en: 'i see no colour here, my child. i see braces.' },
      example: {
        ...text('Card.cs:\n  string color = "green";\n  string box = $"bg-{color}-700";'),
        prints: '@layer utilities;', outputTitle: { az: 'output.css-in bir hissəsi (tailwindcss 4.3.5)', en: 'a part of output.css (tailwindcss 4.3.5)' },
      },
      meaning: {
        az: 'proqram işləyəndə ad düz alınır: `bg-green-700`. amma build kodu işə salmır və faylda belə söz yoxdur. nəticədə HTML-də class var, CSS-də isə onun qaydası yoxdur.',
        en: 'when the program runs, the name comes out right: `bg-green-700`. but the build does not run the code, and there is no such word in the file. so the class is in the HTML, but its rule is not in the CSS.',
      },
      Picture: Pieces,
    },
    {
      label: { az: 'bütöv adlardan seçim', en: 'a choice of whole names' },
      mood: 'smug',
      says: { az: 'ikisini də gördüm, ikisini də dəmlədim.', en: 'i saw both, so i brewed both.' },
      example: {
        ...text('Card.cs:\n  string box = isHot\n      ? "bg-green-700"\n      : "bg-amber-200";'),
        prints: '@layer utilities {\n  .bg-amber-200 {\n    background-color: var(--color-amber-200);\n  }\n  .bg-green-700 {\n    background-color: var(--color-green-700);\n  }\n}', outputTitle: { az: 'output.css-in bir hissəsi (tailwindcss 4.3.5)', en: 'a part of output.css (tailwindcss 4.3.5)' },
      },
      meaning: {
        az: 'hər iki ad faylda bütöv yazılıb, ona görə hər ikisinin qaydası var. hansının lazım olacağını proqram sonra seçir.',
        en: 'both names stand in the file as a whole, so both have a rule. the program chooses later which one it needs.',
      },
      Picture: WholeNames,
    },
    {
      label: { az: 'səhv yazılmış ad', en: 'a misspelled name' },
      mood: 'sleepy',
      says: { az: 'grean? belə çay tanımıram. keçdim.', en: 'grean? i don’t know that tea. i moved on.' },
      example: {
        ...text(`menu.html:\n  <p class="p-4 bg-grean-700">tea</p>\n\n${input}`),
        prints: '@layer utilities {\n  .p-4 {\n    padding: calc(var(--spacing) * 4);\n  }\n}', outputTitle: { az: 'output.css-in bir hissəsi (tailwindcss 4.3.5)', en: 'a part of output.css (tailwindcss 4.3.5)' },
      },
      meaning: {
        az: '`p-4` tapıldı, `bg-grean-700` isə səssizcə itdi: terminalda səhv mesajı olmadı. class işləmirsə, əvvəlcə adın yazılışına, sonra `output.css`-də olub-olmadığına bax.',
        en: '`p-4` was found, and `bg-grean-700` disappeared silently: there was no error in the terminal. when a class does not work, first check its spelling, then look for it in `output.css`.',
      },
      Picture: Typo,
    },
  ],
}

const reading: Part = {
  title: { az: 'AI-ın yazdığı Tailwind-i oxu', en: 'reading Tailwind that AI wrote' },
  paragraphs: [
    {
      az: 'AI bir düyməyə on beş class yaza bilər. siyahını soldan sağa yox, işlərinə görə oxu: düzülüş (`flex`, `grid`, `gap-4`), ölçü və ara (`p-4`, `w-fit`), rəng və yazı (`bg-amber-200`, `text-2xl`). tanımadığını Tailwind-in sənədlərində axtar.',
      en: 'AI may put fifteen classes on one button. don’t read the list from left to right, read it by jobs: layout (`flex`, `grid`, `gap-4`), size and space (`p-4`, `w-fit`), colour and text (`bg-amber-200`, `text-2xl`). look up what you don’t know in the Tailwind docs.',
    },
    {
      az: 'iki nöqtədən əvvəlki söz şərtdir. `sm:` “səhifə ən azı 40rem (adətən 640px) olanda” deməkdir, “kiçik ekranda” yox. şərtsiz class-lar hər yerdə işləyir, telefonda da: Tailwind mobile first-dür. kvadrat mötərizə isə əllə yazılmış dəyərdir: `w-[137px]`. onu görəndə “niyə məhz 137?” soruş.',
      en: 'the word before a colon is a condition. `sm:` means “when the page is at least 40rem wide (normally 640px)”, not “on small screens”. classes without a condition work everywhere, phones too: Tailwind is mobile first. square brackets hold a value written by hand: `w-[137px]`. when you see one, ask “why 137?”',
    },
    {
      az: 'eyni property üçün iki class varsa (`p-2 p-8`), qalibi `class` siyahısındakı sıra yox, hazır CSS-dəki sıra seçir. birini sil. Tailwind-in baxmadığı şeyləri də özün yoxla: element düzdürmü, kontrast çatırmı, Tab-la işləyirmi.',
      en: 'if two classes set the same property (`p-2 p-8`), the winner is chosen by the order in the finished CSS, not by the order in the `class` list. delete one. and check what Tailwind does not look at: is it the right element, is there enough contrast, does it work with Tab?',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran AI-ın kodunu sorğuya çəkir. hansı sətirdən başlasın?', en: 'kamran questions the AI’s code. which line first?' },
  choices: [
    {
      label: { az: 'uzun siyahı', en: 'a long list' },
      mood: 'calm',
      says: { az: 'yeddi şübhəli. onları işlərinə görə ayırıram.', en: 'seven suspects. i sort them by their jobs.' },
      example: page('<div class="flex items-center justify-between\n  gap-4 rounded-lg bg-amber-200 p-4">\n  <h2 class="text-2xl font-bold">tea</h2>\n  <p>5 manat</p>\n</div>'),
      meaning: {
        az: 'düzülüş: `flex`, `items-center`, `justify-between`, `gap-4`. qutu: `rounded-lg` (yumru künc) və `p-4`. rəng: `bg-amber-200`. hamısı tanış CSS-dir: `justify-between` elə `justify-content: space-between` deməkdir.',
        en: 'layout: `flex`, `items-center`, `justify-between`, `gap-4`. the box: `rounded-lg` (round corners) and `p-4`. colour: `bg-amber-200`. it is all CSS you know: `justify-between` is `justify-content: space-between`.',
      },
      Picture: CardWords,
    },
    {
      label: same('`sm:`'),
      mood: 'smug',
      says: { az: '“sm kiçik deməkdir” dedi. yalan ifadədir.', en: '“sm means small,” it said. false testimony.' },
      example: {
        ...withCss('<div class="grid gap-4 text-2xl sm:grid-cols-2">\n  <p class="bg-amber-200 p-4">tea</p>\n  <p class="bg-amber-200 p-4">cake</p>\n</div>', '@media (width >= 40rem) {\n  .sm\\:grid-cols-2 {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}'),
        widths: [320, 700],
      },
      meaning: {
        az: '320-də şərt doğru deyil: bir sütun. 700-də iki sütun olur. `width >= 40rem` media query-də `min-width: 40rem` ilə eyni şeydir.',
        en: 'at 320 the condition is not true: one column. at 700 there are two. in a media query, `width >= 40rem` is the same as `min-width: 40rem`.',
      },
      Picture: FromSm,
    },
    {
      label: same('`p-8 p-2`'),
      mood: 'shocked',
      says: { az: 'sonuncu danışan uduzdu?! bu necə olur?', en: 'the last one to speak lost?! how come?' },
      example: withCss('<p class="bg-amber-200 p-2 p-8">tea</p>\n<p class="bg-green-700 p-8 p-2 text-white">\n  cake\n</p>', '.p-2 {\n  padding: calc(var(--spacing) * 2);\n}\n.p-8 {\n  padding: calc(var(--spacing) * 8);\n}'),
      meaning: {
        az: 'hər iki qutuda `p-8` qalib gəldi. brauzer `class` siyahısının sırasına baxmır, CSS-dəki sıraya baxır, orada isə `.p-8` sonradır. bunu yadda saxlamağa dəyməz: iki class-dan birini sil.',
        en: '`p-8` won in both boxes. the browser does not look at the order in the `class` list, it looks at the order in the CSS, and there `.p-8` comes later. no need to remember who wins: delete one of the two.',
      },
      Picture: LastOne,
    },
    {
      label: same('`w-[137px]`'),
      mood: 'furious',
      says: { az: '137? bu rəqəm haradan gəldi? danış!', en: '137? where did you get that number? talk!' },
      example: withCss('<p class="w-[137px] bg-amber-200 p-4">\n  green tea with honey\n</p>', '.w-\\[137px\\] {\n  width: 137px;\n}'),
      meaning: {
        az: 'bu, səhv deyil: bəzən dəqiq ölçü doğrudan lazımdır. amma sabit endir və cədvəldən kənardır. səbəbi yoxdursa, `w-fit` (məzmun qədər) və ya hazır ölçü yaz.',
        en: 'this is not wrong: sometimes you really need an exact size. but it is a fixed width, and it is outside the scale. without a reason, use `w-fit` (as wide as the content) or a ready size.',
      },
      Picture: OddNumber,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'two-kinds', idea: 'ready',
    question: { az: 'kosmos muzeyinin saytında `rounded` class-ı yalnız küncləri yumrulayır. bu hansı növdür?', en: 'on the site of a space museum, the class `rounded` only makes corners round. what kind of class is it?' },
    options: [
      { az: 'utility class', en: 'a utility class' },
      { az: 'component class', en: 'a component class' },
      { az: 'brauzerin öz class-ı', en: 'a class of the browser itself' },
    ],
    explanation: { az: 'bir class, bir kiçik iş: bu, utility-dir. component class isə bütöv hazır şey verir, məsələn, düymə.', en: 'one class, one small job: that is a utility. a component class gives you a whole finished thing, like a button.' },
  },
  {
    kind: 'choice', id: 'still-css', idea: 'ready',
    question: { az: 'komanda framework seçdi. bundan sonra hansı fikir doğrudur?', en: 'the team chose a framework. which sentence is true from now on?' },
    options: [
      { az: 'CSS bilmək yenə lazımdır', en: 'you still need to know CSS' },
      { az: 'brauzerə daha CSS lazım deyil', en: 'the browser needs no CSS any more' },
      { az: 'framework-ü heç vaxt yeniləmək lazım olmur', en: 'the framework never needs an update' },
    ],
    explanation: { az: 'framework də adi CSS verir. nəsə düz görünməyəndə səbəbi CSS-də axtarırsan. yeniləmələr isə onun qiymətinin bir hissəsidir.', en: 'a framework gives you normal CSS too, so when something looks wrong, you look for the reason in the CSS. and updates are a part of its cost.' },
  },
  {
    kind: 'choice', id: 'p-six', idea: 'small',
    question: { az: 'əsas yazı ölçüsü 16px-dir. raket kartındakı `p-6` neçə piksel `padding` verir?', en: 'the main text size is 16px. how many pixels of `padding` does `p-6` give the rocket card?' },
    options: [same('24'), same('6'), same('60'), same('96')],
    explanation: { az: 'rəqəm 0.25rem-lə vurulur: 6 × 0.25 = 1.5rem, bu da 1.5 × 16 = 24px.', en: 'the number is multiplied by 0.25rem: 6 × 0.25 = 1.5rem, and that is 1.5 × 16 = 24px.' },
  },
  {
    kind: 'choice', id: 'flat-heading', idea: 'small',
    question: { az: 'Tailwind qoşulan kimi `<h1>`-lər adi mətnə oxşadı. niyə?', en: 'right after Tailwind was added, all `<h1>` headings look like normal text. why?' },
    options: [
      { az: 'Preflight başlıqların hazır görünüşünü silir', en: 'Preflight removes the ready-made look of headings' },
      { az: 'Tailwind `<h1>`-ləri `<p>`-yə çevirir', en: 'Tailwind turns every `<h1>` into a `<p>`' },
      { az: 'build addımı səhv mesajı ilə dayanıb', en: 'the build step stopped with an error' },
    ],
    explanation: { az: 'HTML dəyişmir, `<h1>` yenə başlıqdır. ölçünü class ilə verirsən, məsələn, `text-2xl font-bold`.', en: 'the HTML does not change, an `<h1>` is still a heading. you give it a size with classes, for example `text-2xl font-bold`.' },
  },
  {
    kind: 'choice', id: 'mars-colour', idea: 'build',
    question: { az: 'planet kartlarının fonu görünmür. `Planet.cs`-də bu sətir var. problem nədir?', en: 'the cards of the planets have no background. this line is in `Planet.cs`. what is the problem?' },
    example: csharp('string css = $"bg-{planet.Color}-700";'),
    options: [
      { az: 'Tailwind faylda bütöv class adı görmür', en: 'Tailwind sees no whole class name in the file' },
      { az: 'Tailwind yalnız `.html` fayllarını oxuyur', en: 'Tailwind reads only `.html` files' },
      { az: '700 rəng üçün çox böyük rəqəmdir', en: '700 is too big a number for a colour' },
    ],
    explanation: { az: 'build kodu işə salmır, mətn kimi oxuyur. bütöv adları yaz və onların arasından seç.', en: 'the build does not run the code, it reads it as text. write whole names, and choose between them.' },
  },
  {
    kind: 'choice', id: 'typo-class', idea: 'build',
    question: { az: 'kimsə `text-wite` yazıb. build zamanı nə olacaq?', en: 'somebody wrote `text-wite`. what will happen in the build?' },
    options: [
      { az: 'bu ad səssizcə buraxılacaq', en: 'the name is skipped without a word' },
      { az: 'build səhv mesajı ilə dayanacaq', en: 'the build stops with an error' },
      { az: 'Tailwind onu `text-white` kimi düzəldəcək', en: 'Tailwind corrects it to `text-white`' },
    ],
    explanation: { az: 'Tailwind tanımadığı sözləri atır: faylda class olmayan söz onsuz da çoxdur.', en: 'Tailwind throws away words it does not know: a file is full of words that are not classes anyway.' },
  },
  {
    kind: 'choice', id: 'sm-on-phone', idea: 'reading',
    question: { az: 'muzeyin kartları `grid sm:grid-cols-3` ilə düzülüb. eni 390px olan telefonda neçə sütun olacaq?', en: 'the cards of the museum have `grid sm:grid-cols-3`. how many columns are there on a phone that is 390px wide?' },
    options: [same('1'), same('2'), same('3')],
    explanation: { az: '`sm:` 640px-dən başlayır. telefonda yalnız `grid` işləyir, sütunlar yazılmayanda isə bir sütun olur.', en: '`sm:` begins at 640px. on the phone only `grid` works, and without columns that is a single one.' },
  },
  {
    kind: 'choice', id: 'two-gaps', idea: 'reading',
    question: { az: 'AI eyni qutuya `p-8 p-2` yazıb. ən yaxşısı nədir?', en: 'AI wrote `p-8 p-2` on one box. what is the best thing to do?' },
    options: [
      { az: 'hansı lazımdırsa, onu saxlayıb o birini silmək', en: 'keep the one you want and delete the other' },
      { az: 'heç nə: həmişə siyahıda axırıncı işləyir', en: 'nothing: the last one in the list always works' },
      { az: 'heç nə: ikisi toplanıb `p-10` olur', en: 'nothing: they add up to `p-10`' },
    ],
    explanation: { az: 'qalibi hazır CSS-dəki sıra seçir, siyahıdakı yox. biri qalanda sual da qalmır.', en: 'the order in the finished CSS chooses the winner, not the list. with only one left, there is no question.' },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'kamran-btn', idea: 'ready',
    question: { az: 'şahidin düyməsində cəmi `btn btn-primary` yazılıb, amma düymə tam hazırdır. bu nə üslubdur?', en: 'the witness wrote only `btn btn-primary`, and the button is completely finished. what style is this?' },
    options: [
      { az: 'component class-lar, Bootstrap-dakı kimi', en: 'component classes, like in Bootstrap' },
      { az: 'utility class-lar, Tailwind-dəki kimi', en: 'utility classes, like in Tailwind' },
      { az: 'CSS-siz HTML', en: 'HTML without any CSS' },
    ],
    explanation: { az: 'bir-iki class bütöv hazır düymə verirsə, bunlar component class-lardır.', en: 'when one or two classes give you a whole finished button, they are component classes.' },
  },
  {
    kind: 'choice', id: 'kamran-px', idea: 'small',
    question: { az: '`px-4` nə edir?', en: 'what does `px-4` do?' },
    options: [
      { az: 'sola və sağa 1rem `padding` verir', en: 'gives 1rem of `padding` on the left and right' },
      { az: 'hər tərəfə 4 piksel `padding` verir', en: 'gives 4 pixels of `padding` on every side' },
      { az: 'yazını 4 piksel edir', en: 'makes the text 4 pixels big' },
    ],
    explanation: { az: 'burada `px` piksel deyil: `p` `padding`-dir, `x` isə sol və sağ. 4 × 0.25rem = 1rem.', en: '`px` is not pixels here: `p` is `padding`, and `x` is left and right. 4 × 0.25rem = 1rem.' },
  },
  {
    kind: 'choice', id: 'kamran-output', idea: 'build',
    question: { az: 'brauzer Tailwind-i tanımırsa, səhifə rəngləri haradan alır?', en: 'if the browser does not know Tailwind, where does the page get its colours from?' },
    options: [
      { az: 'build-in yazdığı CSS faylından', en: 'from the CSS file that the build wrote' },
      { az: 'brauzer class adlarını özü tərcümə edir', en: 'the browser translates the class names itself' },
      { az: 'hər səhifə açılanda Tailwind-in saytından', en: 'from the Tailwind website, every time a page opens' },
    ],
    explanation: { az: 'build class adlarını tapır və adi CSS yazır. səhifə həmin faylı qoşur.', en: 'the build finds the class names and writes normal CSS. the page connects that file.' },
  },
  {
    kind: 'choice', id: 'kamran-check-ai', idea: 'reading',
    question: { az: 'AI-ın yazdığı düymə gözəldir. Tailwind bunların hansına baxmayıb?', en: 'the button that AI wrote is beautiful. which of these did Tailwind not look at?' },
    options: [
      { az: 'onun `<button>` olub-olmadığına', en: 'whether it is a real `<button>`' },
      { az: 'class adlarının CSS-inə', en: 'the CSS for its class names' },
      { az: '`p-4`-ün neçə rem olduğuna', en: 'how many rem `p-4` is' },
    ],
    explanation: { az: 'Tailwind yalnız görünüşü yazır. element, kontrast və klaviatura sənin yoxlamağındır.', en: 'Tailwind only writes the look. the element, the contrast and the keyboard are yours to check.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'CSS framework hazır CSS-dir, sehr deyil. Tailwind-də hər class bir kiçik CSS qaydasıdır, build isə yalnız fayllarında tapdığı bütöv adlar üçün CSS yazır.',
    en: 'a CSS framework is ready-made CSS, not magic. in Tailwind every class is one small CSS rule, and the build writes CSS only for the whole names it finds in your files.',
  },
  opening,
  parts: [ready, small, build, reading],
  mistakes: [
    {
      title: { az: '`sm:` telefon üçün', en: '`sm:` for phones' },
      wrong: { ...page('<p class="bg-amber-200 text-2xl\n  sm:text-center">tea</p>'), widths: [320, 700] },
      right: { ...page('<p class="bg-amber-200 text-2xl\n  text-center sm:text-left">tea</p>'), widths: [320, 700] },
      why: {
        az: 'məqsəd belə idi: telefonda ortada, enli ekranda solda. `sm:text-center` isə 640px-dən başlayır, telefona çatmır. telefon üçün olanı şərtsiz yaz, enli ekran üçün olanı `sm:` ilə.',
        en: 'the plan was: in the middle on phones, on the left on wide screens. but `sm:text-center` begins at 640px and never reaches a phone. write what is for phones without a condition, and what is for wide screens with `sm:`.',
      },
    },
    {
      title: { az: 'düyməyə oxşayan `<div>`', en: 'a `<div>` that looks like a button' },
      wrong: page('<div class="w-fit rounded bg-green-700\n  px-4 py-2 text-white">order tea</div>'),
      right: page('<button class="w-fit rounded bg-green-700\n  px-4 py-2 text-white">order tea</button>'),
      why: {
        az: 'göz üçün eynidir. amma `<div>`-də Tab dayanmır və Enter onu basmır, screen reader də düymə olduğunu demir. class-lar görünüşü verir, elementi isə sən seçirsən.',
        en: 'they look the same. but Tab does not stop at a `<div>`, Enter does not press it, and a screen reader does not call it a button. classes give the look, the element is your choice.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'component class: bütöv hazır şey. utility class: bir kiçik iş.', en: 'component class: a whole finished thing. utility class: one small job.' },
      { az: '`p-4` = 4 × 0.25rem = 1rem.', en: '`p-4` = 4 × 0.25rem = 1rem.' },
      { az: 'class adlarını bütöv yaz, hissələrdən yığma.', en: 'write class names as a whole, don’t build them from pieces.' },
      { az: '`sm:` “640px-dən yuxarı” deməkdir, “telefonda” yox.', en: '`sm:` means “from 640px up”, not “on phones”.' },
      { az: 'eyni property üçün iki class olmasın.', en: 'never two classes for the same property.' },
      { az: 'AI-ın kodunda elementə, kontrasta və Tab-a da bax.', en: 'in AI’s code, also check the element, the contrast and Tab.' },
    ],
    example: html('<button class="rounded bg-green-700 px-4 py-2\n  text-white hover:bg-green-900">\n  order tea\n</button>'),
  },
  game: {
    kind: 'bug',
    task: {
      az: 'səhifə Tailwind-lə yazılıb. kartın araları və yumru künclü qutusu var, amma fonu görünmür. günahkar sətri tap.',
      en: 'the page uses Tailwind. the card has its spacing and its round corners, but no background. find the guilty line.',
    },
    example: csharp('string color = "green";\nstring space = "p-4 gap-4";\nstring corners = "rounded-lg";\nstring back = $"bg-{color}-700";\nstring words = "text-white font-bold";'),
    bugLine: 4,
    explanation: {
      az: 'build kodu mətn kimi oxuyur və faylda `bg-green-700` sözünü görmür, ona görə bu class üçün CSS yazmır. ad bütöv yazılmalıdır.',
      en: 'the build reads the code as text and never sees the word `bg-green-700`, so it writes no CSS for that class. the name has to be written as a whole.',
    },
    fixed: csharp('string space = "p-4 gap-4";\nstring corners = "rounded-lg";\nstring back = "bg-green-700";\nstring words = "text-white font-bold";'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Tailwind CSS: styling with utility classes', url: 'https://tailwindcss.com/docs/styling-with-utility-classes' },
    { title: 'Tailwind CSS: installing the CLI', url: 'https://tailwindcss.com/docs/installation/tailwind-cli' },
    { title: 'Tailwind CSS: how class names are found', url: 'https://tailwindcss.com/docs/detecting-classes-in-source-files' },
    { title: 'Tailwind CSS: responsive design', url: 'https://tailwindcss.com/docs/responsive-design' },
    { title: 'Tailwind CSS: Preflight', url: 'https://tailwindcss.com/docs/preflight' },
    { title: 'Tailwind CSS: Play CDN', url: 'https://tailwindcss.com/docs/installation/play-cdn' },
    { title: 'Bootstrap 5.3: buttons', url: 'https://getbootstrap.com/docs/5.3/components/buttons/' },
  ],
}
