import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  Almost, BigRing, ClearButtons, CrossOnly, CrossWithName, Enough, InOrder, Jumping, LostLink, MenuProps, NoRing, OkOrCancel, OnDark, OnlyRed, Pale,
  RedAndWords, Saved, TwoDoors,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const html = (code: string): Example => ({ language: 'html', code })
const page = (code: string): Example => ({ language: 'html', code, showsPage: true })

// Calculated with the formula of WCAG from the colours in the code.
const contrast = (code: string, prints: string): Example => ({
  ...page(code), prints, outputTitle: { az: 'WCAG düsturu ilə hesablanmış kontrast', en: 'the contrast, calculated with the WCAG formula' },
})
const inTree = (code: string, prints: string): Example => ({
  ...page(code), prints, outputTitle: { az: 'Chrome-un accessibility tree-sindən', en: 'from the accessibility tree in Chrome' },
})
// Written down while pressing Tab in Chrome.
const tabs = (code: string, prints: string): Example => ({
  ...page(code), prints, outputTitle: { az: 'Chrome-da Tab bu sıra ilə dayanır', en: 'where Tab stops in Chrome, in this order' },
})

const opening: Scene = {
  cast: { left: 'lale', right: 'noxud' },
  Props: MenuProps,
  shots: [
    {
      seconds: 2.2, speaker: 'noxud', moods: { noxud: 'smug', lale: 'happy' },
      text: { az: 'yeni menyu! ən dəbli rənglə yazdım!', en: 'the new menu! in this year’s colour!' },
    },
    { seconds: 1.8, speaker: 'lale', moods: { lale: 'shocked', noxud: 'smug' }, text: { az: 'bu ki boş kağızdır!', en: 'but it’s an empty sheet!' } },
    {
      seconds: 2.2, speaker: 'noxud', moods: { noxud: 'calm', lale: 'shocked' },
      text: { az: 'yox, bejin üstünə bej!', en: 'no, it’s beige on beige!' },
    },
    { seconds: 1.8, speaker: 'lale', moods: { lale: 'crying', noxud: 'shocked' }, text: { az: 'bəs mən nə içim?!', en: 'so what do i drink?!' } },
    { seconds: 2, speaker: 'lale', moods: { lale: 'loving', noxud: 'smug' }, text: { az: 'tünd rəng! oxudum! çay!', en: 'dark ink! i can read it! tea!' } },
  ],
}

const words: Part = {
  title: { az: 'adam nə baş verdiyini bilsin', en: 'people should know what is going on' },
  paragraphs: [
    {
      az: 'UI (user interface) gördüyün və basdığın hər şeydir: düymələr, yazılar, rənglər. UX (user experience) isə adamın bütün yoldakı təcrübəsidir: işini görə bildi, çaşdı, əsəbləşdi? gözəl UI pis UX verə bilər: menyu gözəldir, amma sifariş vermək olmur.',
      en: 'UI (user interface) is everything you see and press: buttons, texts, colours. UX (user experience) is what the whole way is like for a person: did they get it done, were they lost, were they angry? a lovely UI can still give a bad UX: a beautiful menu where you can’t order.',
    },
    {
      az: 'bir neçə prinsip çox işə yarayır. nə baş verdiyini göstər. adamın öz sözləri ilə yaz. eyni şeyə hər yerdə eyni ad ver. səhvin qabağını əvvəlcədən al, olubsa, necə düzəltməyi de. düymənin üstündə isə basanda nə olacağını yaz.',
      en: 'a few principles go a long way. show what is going on. use the words people use. call the same thing by the same name everywhere. prevent mistakes, and when one happens, say how to fix it. and on a button, write what will happen when it is pressed.',
    },
    {
      az: 'accessibility (əlçatanlıq) o deməkdir ki, saytı mümkün qədər çox adam işlədə bilsin: görməyən, eşitməyən, siçan tuta bilməyən də. bu, hamıya kömək edir: günəş altında telefona baxana da, əlində uşaq olana da.',
      en: 'accessibility means that as many people as possible can use a site: also people who can’t see, can’t hear or can’t hold a mouse. it helps everybody: somebody with a phone in the sun, or with a baby on one arm.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə sifarişi ləğv etmək istəyir. hansı səhifə ona kömək edir?', en: 'lalə wants to cancel an order. which page helps?' },
  choices: [
    {
      label: { az: '“ok” və “cancel”', en: '“ok” and “cancel”' },
      mood: 'shocked',
      says: { az: 'ləğvi ləğv edim, ya ləğvə “ok” deyim?!', en: 'do i cancel the cancelling, or ok it?!' },
      example: page('<p>cancel the order?</p>\n<button>ok</button>\n<button>cancel</button>'),
      meaning: {
        az: '`cancel` düyməsi sifarişi ləğv edir, yoxsa sualı bağlayır? hər ikisi mümkündür. adam düşünməli qalırsa, səhvi o etmir, səhifə edir.',
        en: 'does the button `cancel` cancel the order, or close the question? it could be both. if people have to stop and think, the mistake is not theirs, it is the page’s.',
      },
      Picture: OkOrCancel,
    },
    {
      label: { az: 'işini deyən düymə', en: 'a button that says it' },
      mood: 'happy',
      says: { az: 'sualı oxumadan da başa düşdüm!', en: 'i got it without even reading the question!' },
      example: page('<p>cancel the order?</p>\n<button>cancel the order</button>\n<button>keep the order</button>'),
      meaning: {
        az: 'düymənin üstündə basanda nə olacağı yazılıb: ləğv et, saxla. “bəli”, “ok”, “göndər” əvəzinə işin öz adını yaz.',
        en: 'the button says what will happen when you press it: cancel, or keep. instead of “yes”, “ok” or “submit”, write the name of the action.',
      },
      Picture: ClearButtons,
    },
    {
      label: { az: 'cavab verən səhifə', en: 'a page that answers' },
      mood: 'loving',
      says: { az: 'saxlanılıb! daha on dəfə basmıram.', en: 'saved! so i won’t press it ten more times.' },
      example: page('<p>saved: 2 glasses of tea.</p>\n<p>we are making it now.</p>\n<a href="#order">change the order</a>'),
      meaning: {
        az: 'hər işdən sonra cavab göstər: nə oldu və indi nə edə bilərsən. sakitlik olanda adam düyməni yenə basa bilər, onda iki sifariş gələ bilər.',
        en: 'give an answer after every action: what happened, and what can be done now. when nothing happens, people may press the button again, and then there can be two orders.',
      },
      Picture: Saved,
    },
  ],
}

const colors: Part = {
  title: { az: 'kontrast: yazı fondan seçilsin', en: 'contrast: text that stands out' },
  paragraphs: [
    {
      az: 'kontrast iki rəngin parlaqlıq fərqidir. 1:1-dən (eyni rəng) 21:1-ə qədər (ağ üstündə qara) dəyişir. onu gözlə yox, hesabla yoxlayırlar.',
      en: 'contrast is how different two colours are in brightness. it goes from 1:1 (the same colour) to 21:1 (black on white). you check it by calculating, not by eye.',
    },
    {
      az: 'WCAG saytların əlçatanlıq qaydalarıdır, onları W3C yazır. üç səviyyəsi var: A, AA, AAA. A ən vacib minimumdur, çox vaxt AA hədəf seçilir, ABŞ-da dövlət saytları üçün qayda da odur. AA-ya görə adi yazı ən azı 4.5:1, iri yazı isə ən azı 3:1 olmalıdır. iri yazı təxminən 24px-dən, qalın yazıda 18.5px-dən başlayır.',
      en: 'WCAG are the accessibility rules for websites, written by the W3C. they have three levels: A, AA and AAA. A is the minimum, and the usual goal is AA, which is also the rule for government sites in the USA. for AA, normal text needs at least 4.5:1, and large text at least 3:1. large starts at about 24px, or 18.5px in bold.',
    },
    {
      az: 'nəticə yuvarlaqlaşdırılmır: 4.499 hələ 4.5 deyil. brauzerin developer tools-u və pulsuz saytlar bunu sənin əvəzinə hesablayır.',
      en: 'the result is not rounded: 4.499 is not yet 4.5. the developer tools of your browser and free websites calculate it for you.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo lövhəni yazır. hansı rəng AA üçün bəs edir?', en: 'samo writes the sign. which colour is enough for AA?' },
  choices: [
    {
      label: same('`#aaaaaa`'),
      mood: 'crying',
      says: { az: 'çay hazırdır, amma heç kim oxuya bilmir.', en: 'the tea is ready, but nobody can read it.' },
      example: contrast('<p style="color: #aaaaaa">tea is ready</p>', '2.32:1'),
      meaning: {
        az: 'açıq boz ağın üstündə zərif görünür, amma 2.32 iri yazı üçün də azdır. zəif görən adam və ya günəşdəki telefon üçün bu yazı yoxdur.',
        en: 'light grey on white looks elegant, but 2.32 is too little even for large text. for people with weak eyes, or on a phone in the sun, this text is not there.',
      },
      Picture: Pale,
    },
    {
      label: same('`#777777`'),
      mood: 'shocked',
      says: { az: 'bir damcı çatmadı!', en: 'one drop short!' },
      example: contrast('<p style="color: #777777">tea is ready</p>', '4.48:1'),
      meaning: {
        az: 'göz üçün yaxşıdır, amma 4.48 4.5-dən azdır və yuvarlaqlaşdırmaq olmaz. adi yazı üçün AA-dan keçmir, iri yazı üçün keçir, çünki orada hədd 3-dür.',
        en: 'it looks fine, but 4.48 is less than 4.5, and rounding is not allowed. it fails AA for normal text. for large text it passes, because the limit there is 3.',
      },
      Picture: Almost,
    },
    {
      label: same('`#767676`'),
      mood: 'happy',
      says: { az: 'bir az tünd dəmlədim, keçdi!', en: 'i brewed it a little darker, and it passed!' },
      example: contrast('<p style="color: #767676">tea is ready</p>', '4.54:1'),
      meaning: {
        az: 'rəng cəmi bir pillə tündləşdi və həddi keçdi. bu, minimumdur. əsas mətn üçün daha tünd rəng seç: qara ilə 21:1 olur.',
        en: 'just one step darker, and it is over the limit. this is the minimum. choose something darker for your main text: black gives 21:1.',
      },
      Picture: Enough,
    },
    {
      label: { az: 'tünd fonda sarı', en: 'yellow on dark' },
      mood: 'smug',
      says: { az: 'rəngi sevirsən? fonunu düz seç, balam.', en: 'you love the colour? then pick the right background.' },
      example: contrast('<p style="color: #ffd700; background: #333333">\n  tea is ready\n</p>', '9.01:1'),
      meaning: {
        az: 'yaxşı və ya pis rəng yoxdur, yaxşı və ya pis cüt var. bu sarı ağ fonda cəmi 1.40:1 verir, tünd bozda isə 9.01:1.',
        en: 'there are no good or bad colours, only good or bad pairs. this yellow gives just 1.40:1 on white, and 9.01:1 on dark grey.',
      },
      Picture: OnDark,
    },
  ],
}

const notOnlyColor: Part = {
  title: { az: 'yalnız rənglə demə', en: 'don’t say it with colour alone' },
  paragraphs: [
    {
      az: 'hamı rəngləri eyni görmür: bəziləri qırmızı ilə yaşılı ayıra bilmir. ona görə vacib şeyi rənglə yanaşı başqa yolla da de: sözlə, işarə ilə, xətlə.',
      en: 'not everybody sees colours the same way: some people can’t tell red from green. so when something matters, say it in another way too: with words, a sign or a line.',
    },
    {
      az: 'səhv mesajı mətn olmalıdır. o, hansı xananın səhv olduğunu və necə düzəltməyi deyir. xananın yanında yaz və adamın yazdığını silmə.',
      en: 'an error message has to be text. it says which field is wrong and how to fix it. write it next to the field, and don’t delete what the person has typed.',
    },
    {
      az: '`aria-describedby` izah mətnini xanaya bağlayır: dəyəri mətnin `id`-sidir. onda izah accessibility tree-də xananın yanında olur.',
      en: '`aria-describedby` connects an explaining text to a field: its value is the `id` of the text. then the explanation stands next to the field in the accessibility tree.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'forma 20 stəkanı qəbul etmir. nərgiz bunu necə desin?', en: 'the form does not accept 20 glasses. how should nərgiz say it?' },
  choices: [
    {
      label: { az: 'yalnız qırmızı', en: 'only red' },
      mood: 'furious',
      says: { az: 'qırmızıdır də! daha nə deyim?!', en: 'it’s red! what else do you want?!' },
      example: inTree('<label for="glasses">glasses</label>\n<input id="glasses" value="20"\n  style="border: 2px solid red">', 'textbox "glasses"'),
      meaning: {
        az: 'qırmızını görən də səbəbi bilmir: 20 çoxdur, yoxsa azdır? ağacda isə heç nə dəyişməyib, xana adi xanadır.',
        en: 'even somebody who sees the red does not know the reason: is 20 too many or too few? and in the tree nothing has changed, it is a field like any other.',
      },
      Picture: OnlyRed,
    },
    {
      label: { az: 'rəng və söz', en: 'colour and words' },
      mood: 'calm',
      says: { az: 'birdən altıya. yazdım, sakitlik oldu.', en: 'one to six. i wrote it down, and it got quiet.' },
      example: inTree('<label for="glasses">glasses</label>\n<input id="glasses" value="20"\n  style="border: 2px solid red"\n  aria-describedby="hint">\n<p id="hint">too many: write 1 to 6.</p>', 'textbox "glasses" (too many: write 1 to 6.)'),
      meaning: {
        az: 'səbəb də, həlli də yazılıb. mötərizədəki, ağacda xananın izahıdır: onu `aria-describedby` bağladı. qırmızı çərçivə qala bilər, amma daha tək deyil.',
        en: 'it says the reason and the way out. in brackets you see the description of the field in the tree: `aria-describedby` connected it. the red frame can stay, it is just not alone any more.',
      },
      Picture: RedAndWords,
    },
    {
      label: { az: 'xətsiz link', en: 'a link without a line' },
      mood: 'shocked',
      says: { az: 'menyu haradadır? indicə burada idi.', en: 'where’s the menu? it was right here.' },
      example: page('<p>we have tea, cake and jam. look at\n  <a href="#menu" style="color: darkred;\n    text-decoration: none">our menu</a>\n  before you order.</p>'),
      meaning: {
        az: '`text-decoration: none` link-in altındakı xətti götürür. indi onu mətndən yalnız rəng ayırır, bunu isə hamı görmür. mətnin içindəki link-lərdə xətti saxla.',
        en: '`text-decoration: none` takes away the line under a link. now only the colour separates it from the text, and not everybody sees that. keep the line for links inside a text.',
      },
      Picture: LostLink,
    },
  ],
}

const keyboard: Part = {
  title: { az: 'siçansız da işləsin', en: 'it has to work without a mouse' },
  paragraphs: [
    {
      az: 'bəzi adamlar siçan tuta bilmir, bəzisinin isə siçanı xarabdır. WCAG-a görə hər işi klaviatura ilə görmək mümkün olmalıdır. Tab irəli aparır, Shift və Tab birlikdə geri, Enter və ya boşluq düyməsi basır.',
      en: 'some people can’t hold a mouse, and some have a broken one. WCAG says that everything has to be possible with the keyboard. Tab goes forward, Shift and Tab together go back, Enter or the space bar presses.',
    },
    {
      az: 'fokusun harada olduğu görünməlidir. brauzer onu xətlə göstərir, CSS-də adı `outline`-dır. bu xətti silmək klaviatura ilə işləyən adamın siçan oxunu gizlətmək kimidir. xoşuna gəlmirsə, silmə, yerinə başqa aydın xətt qoy.',
      en: 'you have to be able to see where the focus is. the browser shows it with a line, which CSS calls `outline`. removing that line is like hiding the mouse pointer from somebody who uses the keyboard. if you don’t like it, don’t remove it, put another clear line in its place.',
    },
    {
      az: 'Tab elementləri HTML-də yazıldıqları sıra ilə gəzir. deməli, düzgün sıra və əsl `<a>`, `<button>`, `<input>` yazsan, işin çoxu hazırdır. Mac-da Safari Tab ilə link-ləri ötə bilər: onda Option və Tab-ı birlikdə bas, düymələr üçün isə Mac-ın ayarlarında Keyboard Navigation-ı aç.',
      en: 'Tab visits the elements in the order they are written in the HTML. so with a sensible order and real `<a>`, `<button>` and `<input>` elements, most of the work is done. on a Mac, Safari may skip links with Tab: then press Option and Tab together, and for buttons turn on Keyboard Navigation in the settings of the Mac.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma siçana qədər uzanmağa ərinir. birini seç və kiçik səhifəyə girənə qədər Tab bas:', en: 'dolma is too lazy to reach for the mouse. choose one, then press Tab until you are inside the small page:' },
  choices: [
    {
      label: { az: 'düz sıra', en: 'the right order' },
      mood: 'calm',
      says: { az: 'üç basış.', en: 'three presses.' },
      example: tabs('<a href="#menu">menu</a>\n<label for="name">name</label>\n<input id="name">\n<button>order</button>', 'menu\nname\norder'),
      meaning: {
        az: 'link, xana, düymə: yazıldığı sıra ilə. heç bir əlavə kod lazım olmadı. (label-də dayanmır, çünki onunla işləmək lazım deyil.)',
        en: 'link, field, button: in the order they are written. no extra code was needed. (it does not stop at the label, because there is nothing to do there.)',
      },
      Picture: InOrder,
    },
    {
      label: same('`outline: none`'),
      mood: 'shocked',
      says: { az: 'haradayam?', en: 'where am i?' },
      example: page('<style>\n  a:focus, input:focus, button:focus {\n    outline: none;\n  }\n</style>\n\n<a href="#menu">menu</a>\n<label for="name">name</label>\n<input id="name">\n<button>order</button>'),
      meaning: {
        az: '`:focus` “fokus məndədirsə” deməkdir. Tab yenə eyni yerlərdə dayanır, amma link-də və düymədə bunu görmürsən. Enter bassan, nəyin basılacağını bilmirsən.',
        en: '`:focus` means “when i have the focus”. Tab still stops at the same places, but on the link and the button you can’t see it. press Enter, and you don’t know what you are pressing.',
      },
      Picture: NoRing,
    },
    {
      label: { az: 'öz xəttin', en: 'your own line' },
      mood: 'smug',
      says: { az: 'işıq.', en: 'light.' },
      example: page('<style>\n  :focus-visible {\n    outline: 4px solid #005fcc;\n  }\n</style>\n\n<a href="#menu">menu</a>\n<label for="name">name</label>\n<input id="name">\n<button>order</button>'),
      meaning: {
        az: 'hazır xətt xoşuna gəlmirsə, silmə, əvəz et. `:focus-visible` xətti brauzer lazım bilən vaxt göstərir, məsələn, Tab-la gələndə. bu mavi ağ fonda 5.98:1 verir, belə xətlər üçün ən azı 3:1 lazımdır.',
        en: 'if you don’t like the default line, don’t remove it, replace it. with `:focus-visible` the line shows when the browser thinks it is needed, for example when you come with Tab. this blue gives 5.98:1 on white, and lines like this need at least 3:1.',
      },
      Picture: BigRing,
    },
    {
      label: same('`tabindex="1"`'),
      mood: 'furious',
      says: { az: 'aşağı. yuxarı. bəsdir.', en: 'down. up. enough.' },
      example: tabs('<a href="#menu" tabindex="3">menu</a>\n<label for="name">name</label>\n<input id="name" tabindex="1">\n<button tabindex="2">order</button>', 'name\norder\nmenu'),
      meaning: {
        az: '`tabindex` sıranı əllə dəyişir. gördüyün sıra başqa, Tab-ın sırası başqa olur. 0-dan böyük rəqəm yazma, HTML-dəki yeri düzəlt. (siçanla səhifəyə bassan, Tab basdığın yerdən başlayır.)',
        en: '`tabindex` changes the order by hand. now you see one order, and Tab uses another. don’t write numbers above 0, fix the order in the HTML. (if you click into the page with a mouse, Tab starts from where you clicked.)',
      },
      Picture: Jumping,
    },
  ],
}

const names: Part = {
  title: { az: 'hər şeyin adı olsun', en: 'everything needs a name' },
  paragraphs: [
    {
      az: 'screen reader işlədən adam çox vaxt link-ləri və düymələri ayrıca siyahı kimi gəzir. orada nə şəkil var, nə də yandakı mətn: yalnız ad. ona görə link-in mətni tək oxunanda da hara apardığını deməlidir.',
      en: 'people with a screen reader often go through the links and buttons as a separate list. there is no picture in it and no text around them: only the name. so the text of a link has to say where it goes, even when it is read alone.',
    },
    {
      az: 'düymənin və link-in adı içindəki mətndir, şəkildirsə, onun `alt`-ı. görünən mətn yazmaq mümkün deyilsə, adı `aria-label` ilə vermək olar.',
      en: 'the name of a button or a link is the text inside it, or the `alt` if there is a picture. when there is no room for a visible text, `aria-label` can give the name.',
    },
    {
      az: '`aria-` ilə başlayan attribute-lar accessibility tree-ni dəyişir, başqa heç nəyi. onlar düymə düzəltmir. ona görə birinci qayda belədir: uyğun HTML elementi varsa, onu yaz.',
      en: 'attributes that begin with `aria-` change the accessibility tree and nothing else. they don’t make a button. so the first rule is: if there is an HTML element for it, use that.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud düymələri görmədən basır. o, nəyə basdığını bilir?', en: 'noxud presses buttons without looking. does he know what he presses?' },
  choices: [
    {
      label: same('`×`'),
      mood: 'shocked',
      says: { az: 'vurma işarəsi? riyaziyyatdır bu?', en: 'a times sign? is this maths?' },
      example: inTree('<p>tea <button>×</button></p>', 'button "×"'),
      meaning: {
        az: 'göz bilir: xaç “sil” deməkdir. ağacda isə düymənin adı vurma işarəsidir, nəyi sildiyi də yazılmayıb.',
        en: 'the eye knows that a cross means “remove”. in the tree, the name of the button is a multiplication sign, and it does not say what gets removed.',
      },
      Picture: CrossOnly,
    },
    {
      label: same('`aria-label`'),
      mood: 'smug',
      says: { az: 'çayı silir. basmaram, dəli deyiləm!', en: 'it removes the tea. no way i’m pressing that!' },
      example: inTree('<p>tea\n  <button aria-label="remove tea">×</button>\n</p>', 'button "remove tea"'),
      meaning: {
        az: 'səhifə eyni görünür, düymənin isə aydın adı var. yer varsa, `remove` sözünü elə düymənin üstündə yaz: onda hamı görür.',
        en: 'the page looks the same, but the button has a clear name. if there is room, write the word `remove` on the button itself: then everybody can see it.',
      },
      Picture: CrossWithName,
    },
    {
      label: { az: '“bura bas”', en: '“click here”' },
      mood: 'crying',
      says: { az: 'bura, bura... bura haradır?!', en: 'here, here... where is here?!' },
      example: inTree('<p>for tea, click <a href="#tea">here</a>.</p>\n<p>for cake, click <a href="#cake">here</a>.</p>', 'link "here"\nlink "here"'),
      meaning: {
        az: 'siyahıda iki eyni ad var və heç biri hara apardığını demir. link-in mətninə getdiyi yeri yaz: `tea prices`, `cake prices`.',
        en: 'the list has the same name twice, and neither says where it goes. put the place into the text of the link: `tea prices`, `cake prices`.',
      },
      Picture: TwoDoors,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'books-button', idea: 'words',
    question: { az: 'kitabxana saytı soruşur: “kitabı qaytarırsan?” hansı düymələr daha aydındır?', en: 'a library site asks: “return the book?” which buttons are the clearest?' },
    options: [
      { az: '“kitabı qaytar” və “hələ saxla”', en: '“return the book” and “keep it”' },
      { az: '“ok” və “ləğv et”', en: '“ok” and “cancel”' },
      { az: '“göndər” və “təmizlə”', en: '“submit” and “reset”' },
      { az: '“davam et” və “bağla”', en: '“continue” and “close”' },
    ],
    explanation: { az: 'düymə basanda nə olacağını deməlidir. qalan sözlər hər suala yaraşır, ona görə heç nə demir.', en: 'a button should say what will happen. the other words fit any question, so they say nothing.' },
  },
  {
    kind: 'choice', id: 'books-silent', idea: 'words',
    question: { az: '“kitabı götür” basılır, server işi görür, səhifədə isə heç nə dəyişmir. nə pozulub?', en: 'somebody presses “borrow”, the server does it, but nothing changes on the page. what is wrong?' },
    options: [
      { az: 'adam nə baş verdiyini bilmir', en: 'people don’t know what happened' },
      { az: 'yazının kontrastı 4.5-dən azdır', en: 'the contrast of the text is below 4.5' },
      { az: 'düyməyə klaviatura ilə çatmaq olmur', en: 'the keyboard can’t reach the button' },
      { az: 'accessibility tree-də düymənin adı yoxdur', en: 'the button has no name in the tree' },
    ],
    explanation: { az: 'hər işdən sonra cavab lazımdır, məsələn, “götürüldü: 1 kitab”. yoxsa adam yenə basacaq.', en: 'every action needs an answer, for example “borrowed: 1 book”. otherwise people press again.' },
  },
  {
    kind: 'choice', id: 'books-contrast', idea: 'colors',
    question: { az: 'kitabın təsviri 16px, adi qalınlıqdadır və kontrastı 4.3:1-dir. AA üçün bəs edir?', en: 'the text about a book is 16px, not bold, and has a contrast of 4.3:1. is that enough for AA?' },
    options: [
      { az: 'yox, adi yazıya ən azı 4.5 lazımdır', en: 'no, normal text needs at least 4.5' },
      { az: 'hə, bütün yazılar üçün 3 bəs edir', en: 'yes, 3 is enough for every text' },
      { az: 'hə, 4.3 yuvarlaqlaşıb 4.5 olur', en: 'yes, 4.3 is rounded to 4.5' },
      { az: 'yox, hər yazıya 21 lazımdır', en: 'no, every text needs 21' },
    ],
    explanation: { az: '3:1 yalnız iri yazı üçündür, 16px isə iri sayılmır. nəticə yuvarlaqlaşdırılmır.', en: '3:1 is only for large text, and 16px does not count as large. the result is not rounded.' },
  },
  {
    kind: 'choice', id: 'books-heading', idea: 'colors',
    question: { az: 'eyni 4.3:1 rəngi 32px başlıqda işlətsən?', en: 'and if you use the same 4.3:1 colour for a 32px heading?' },
    options: [
      { az: 'AA-dan keçir: iri yazıda hədd 3-dür', en: 'it passes AA: the limit for large text is 3' },
      { az: 'AA-dan keçmir: hədd həmişə 4.5-dir', en: 'it fails AA: the limit is always 4.5' },
      { az: 'başlıqlar üçün kontrast qaydası yoxdur', en: 'there is no contrast rule for headings' },
    ],
    explanation: { az: '24px və daha iri yazının cizgiləri qalındır, onu oxumaq asandır, ona görə hədd aşağıdır.', en: 'text of 24px or more has thicker strokes and is easier to read, so the limit is lower.' },
  },
  {
    kind: 'choice', id: 'books-green', idea: 'notOnlyColor',
    question: { az: 'siyahıda boş kitablar yaşıl, verilmişlər qırmızı nöqtə ilə göstərilir. ən yaxşı düzəliş?', en: 'in a list, free books have a green dot and borrowed ones a red dot. what is the best fix?' },
    options: [
      { az: 'nöqtənin yanında “boşdur” və “verilib” yazmaq', en: 'write “free” or “borrowed” there too' },
      { az: 'yaşıl və qırmızını daha parlaq etmək', en: 'make the green and the red much brighter' },
      { az: 'nöqtələri iki dəfə böyütmək', en: 'make the dots twice as big' },
      { az: 'yaşılın yerinə mavi işlətmək', en: 'use blue where the green is' },
    ],
    explanation: { az: 'qalan üç halda məna yenə yalnız rəngdədir. söz rəngi görməyənə də çatır.', en: 'in the other three cases the meaning is still only in the colour. words also reach people who can’t see it.' },
  },
  {
    kind: 'choice', id: 'books-order', idea: 'keyboard',
    question: { az: 'Tab əvvəlcə harada dayanır?', en: 'where does Tab stop first?' },
    example: html('<a href="/books">books</a>\n<button>borrow</button>\n<input aria-label="search">'),
    options: [
      { az: '`books` link-ində', en: 'at the link `books`' },
      { az: '`borrow` düyməsində', en: 'at the button `borrow`' },
      { az: '`search` xanasında', en: 'at the field `search`' },
    ],
    explanation: { az: 'Tab HTML-dəki sıra ilə gedir, `tabindex` də yazılmayıb.', en: 'Tab follows the order in the HTML, and there is no `tabindex` here.' },
  },
  {
    kind: 'choice', id: 'books-outline', idea: 'keyboard',
    question: { az: 'dizayner fokus xəttini bəyənmir. nə edəsən?', en: 'a designer does not like the focus line. what do you do?' },
    options: [
      { az: 'yerinə başqa, aydın görünən xətt qoyursan', en: 'put another line there that is easy to see' },
      { az: '`outline: none` yazıb onu silirsən', en: 'remove it with `outline: none`' },
      { az: 'hər elementə `tabindex="1"` yazırsan', en: 'write `tabindex="1"` on every element' },
      { az: 'xətti yalnız `<div>`-lərdə saxlayırsan', en: 'keep the line only on `<div>` elements' },
    ],
    explanation: { az: 'görünüşü dəyişmək olar, amma klaviatura ilə gəzən adam harada olduğunu görməlidir.', en: 'the look can change, but people who use the keyboard have to see where they are.' },
  },
  {
    kind: 'choice', id: 'books-link', idea: 'names',
    question: { az: 'link-lər siyahısında hansı mətn ən aydındır?', en: 'which text is the clearest in a list of links?' },
    options: [
      { az: '“kitabxananın iş saatları”', en: '“opening hours of the library”' },
      { az: '“ətraflı məlumat üçün bas”', en: '“click for more information”' },
      { az: '“bura bas”', en: '“click here”' },
      { az: '“bax”', en: '“look”' },
    ],
    explanation: { az: 'link-in mətni tək oxunanda da hara apardığını deməlidir.', en: 'the text of a link should say where it goes, even when it is read alone.' },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-ux-ui', idea: 'words',
    question: { az: 'UI ilə UX nə ilə fərqlənir?', en: 'how do UI and UX differ?' },
    options: [
      { az: 'UI ekranda olandır, UX adamın bütün təcrübəsi', en: 'UI is what is on the screen, UX is the whole experience' },
      { az: 'UI telefon üçündür, UX kompüter üçün', en: 'UI is for phones, UX is for computers' },
      { az: 'UI dizaynerin işidir, UX proqramçının', en: 'UI is a job for designers, UX for programmers' },
    ],
    explanation: { az: 'gözəl ekran işi görməyə kömək etmirsə, UX pisdir.', en: 'if a beautiful screen does not help you get it done, the UX is bad.' },
  },
  {
    kind: 'choice', id: 'k-wcag', idea: 'colors',
    question: { az: 'AA səviyyəsində adi yazının kontrastı ən azı nə qədər olmalıdır?', en: 'which contrast does normal text need for level AA?' },
    options: [same('4.5:1'), same('3:1'), same('21:1'), same('1:1')],
    explanation: { az: 'iri yazı üçün 3:1 bəs edir.', en: 'for large text 3:1 is enough.' },
  },
  {
    kind: 'choice', id: 'k-aria', idea: 'names',
    question: { az: 'ARIA işlətməyin birinci qaydası nədir?', en: 'what is the first rule of ARIA?' },
    options: [
      { az: 'uyğun HTML elementi varsa, onu işlət', en: 'if there is an HTML element for it, use that' },
      { az: 'hər elementə bir `aria-label` yaz', en: 'write an `aria-label` on every element' },
      { az: 'ARIA-nı yalnız `<div>`-lərdə işlət', en: 'use ARIA only on `<div>` elements' },
    ],
    explanation: { az: 'ARIA yalnız ağacı dəyişir: klaviatura ilə işləməyi əlavə etmir.', en: 'ARIA only changes the tree: it does not add keyboard support.' },
  },
  {
    kind: 'choice', id: 'k-who', idea: 'words',
    question: { az: 'accessibility kimə lazımdır?', en: 'who needs accessibility?' },
    options: [
      { az: 'əlilliyi olanlara, faydası isə hamıya', en: 'people with disabilities, and it helps all' },
      { az: 'yalnız screen reader işlədən görməyən adamlara', en: 'only blind people who use a screen reader' },
      { az: 'yalnız dövlət saytlarına girən adamlara', en: 'only people who visit government sites' },
    ],
    explanation: { az: 'yaxşı kontrast günəşdə, böyük düymə avtobusda da kömək edir.', en: 'good contrast also helps in the sun, and a big button on the bus.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'yaxşı səhifədə adam nə baş verdiyini bilir, yazını oxuya bilir və hər işi siçansız, rəngsiz, şəkilsiz də görə bilir.',
    en: 'on a good page people know what is going on, can read the text, and can do everything even without a mouse, without colours and without pictures.',
  },
  opening,
  parts: [words, colors, notOnlyColor, keyboard, names],
  mistakes: [
    {
      title: { az: 'barmağa sığmayan düymə', en: 'buttons too small for a finger' },
      wrong: page('<style>\n  .small {\n    font-size: 8px;\n    padding: 0;\n  }\n</style>\n\n<button class="small">less</button><button class="small">more</button>'),
      right: page('<style>\n  .big {\n    min-width: 44px;\n    min-height: 44px;\n  }\n</style>\n\n<button class="big">less</button>\n<button class="big">more</button>'),
      why: {
        az: 'telefonda hər ikisini basmağa çalış. WCAG AA üçün basılan yer ən azı 24×24 px olmalı, ya da ətrafında kifayət qədər boş yer qalmalıdır. AAA səviyyəsi 44×44 px istəyir, burada onu yazmışıq.',
        en: 'try to hit both on a phone. for WCAG AA the place you press has to be at least 24×24 px, or have enough empty space around it. level AAA asks for 44×44 px, and that is what we wrote here.',
      },
    },
    {
      title: { az: 'heç nə deməyən səhv mesajı', en: 'an error message that says nothing' },
      wrong: page('<p>error 17: invalid input</p>'),
      right: page('<p>glasses: 20 is too many.\n  write a number from 1 to 6.</p>'),
      why: {
        az: '“17” proqramçı üçündür, adam onunla heç nə edə bilmir. hansı xana, nə səhvdir, necə düzəltmək olar: üçünü də yaz.',
        en: 'the “17” is for a programmer, nobody else can do anything with it. which field, what is wrong, how to fix it: write all three.',
      },
    },
    {
      title: { az: 'böyütməyi qadağan etmək', en: 'forbidding people to zoom' },
      wrong: html('<meta name="viewport"\n  content="width=device-width,\n    user-scalable=no">'),
      right: html('<meta name="viewport"\n  content="width=device-width">'),
      why: {
        az: 'bu sətir telefona səhifənin enini deyir. `user-scalable=no` isə iki barmaqla böyütməyi söndürməyi istəyir. brauzer buna qulaq assa, zəif görən adam yazını oxuya bilmir. WCAG-a görə yazını 200%-ə qədər böyütmək mümkün olmalıdır.',
        en: 'this line tells a phone how wide the page is. `user-scalable=no` asks it to turn off zooming with two fingers. if the browser obeys, people with weak eyes can’t read the text. WCAG says that it must be possible to make text up to 200% bigger.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'düymə nə edəcəyini deyir, səhifə hər işdən sonra cavab verir', en: 'a button says what it does, and a page answers every action' },
      { az: 'kontrast: adi yazı 4.5:1, iri yazı 3:1', en: 'contrast: 4.5:1 for normal text, 3:1 for large text' },
      { az: 'vacib şeyi yalnız rənglə demə', en: 'never say something important with colour alone' },
      { az: 'hər şey klaviatura ilə işləyir, fokus görünür', en: 'everything works with the keyboard, and the focus is visible' },
      { az: 'hər düymənin, link-in və xananın aydın adı var', en: 'every button, link and field has a clear name' },
      { az: 'əvvəl HTML, sonra `aria-`', en: 'HTML first, `aria-` second' },
    ],
    example: html('<label for="glasses">glasses</label>\n<input id="glasses" aria-describedby="hint">\n<p id="hint">too many: write 1 to 6.</p>\n<button>order tea</button>'),
  },
  game: {
    kind: 'serve',
    task: { az: 'hər qonağın səhifə ilə dərdi var. düzgün həlli ver.', en: 'every guest has trouble with a page. serve the right fix.' },
    customers: [
      {
        who: 'lale',
        order: { az: 'ağ fonda açıq boz yazı var, günəşdə heç nə görmürəm!', en: 'light grey text on white! i can’t see a thing in the sun!' },
        answers: [{ az: 'yazını tündləşdir', en: 'make the text darker' }, { az: 'link-lərə `alt` yaz', en: 'write an `alt` on the links' }, { az: '`outline`-ı sil', en: 'remove the `outline`' }],
      },
      {
        who: 'dolma',
        order: { az: 'Tab basdım. haradayam?', en: 'i pressed Tab. where am i?' },
        answers: [{ az: 'fokus xəttini qaytar', en: 'bring back the focus line' }, { az: 'fonu ağ et', en: 'make the background white' }, { az: 'hər yerə `tabindex="5"` yaz', en: 'write `tabindex="5"` everywhere' }],
      },
      {
        who: 'nergiz',
        order: { az: 'xana qırmızı oldu. nə istəyir?', en: 'the field turned red. what does it want?' },
        answers: [{ az: 'yanında səbəbi yaz', en: 'write the reason next to it' }, { az: 'daha tünd qırmızı seç', en: 'choose a darker red' }, { az: 'yazdığını sil', en: 'delete what was typed' }],
      },
      {
        who: 'noxud',
        order: { az: 'screen reader “×” adlı beş düymə tapdı. hansı çayımı silir?', en: 'my screen reader found five buttons called “×”. which one removes my tea?' },
        answers: [{ az: 'hərəsinə ad ver: “remove tea”', en: 'name each one: “remove tea”' }, { az: '“×” işarəsini böyüt', en: 'make the “×” bigger' }, { az: 'düymələri `<div>` et', en: 'turn the buttons into `<div>`' }],
      },
      {
        who: 'xezri',
        order: { az: 'sifarişə on dəfə basdım, səhifə susur! uçum gedim?', en: 'i pressed “order” ten times and the page says nothing! shall i fly off?' },
        answers: [{ az: '“sifariş saxlanıldı” yaz', en: 'show “order saved”' }, { az: 'düyməyə “ok” yaz', en: 'write “ok” on the button' }, { az: 'link-in altındakı xətti sil', en: 'remove the line under the link' }],
      },
      {
        who: 'kamran',
        order: { az: 'dörd link tapdım, hamısının adı “bura”-dır. şübhəlidir!', en: 'i found four links, all of them called “here”. suspicious!' },
        answers: [{ az: 'getdiyi yeri adına yaz', en: 'name them after where they go' }, { az: 'hərəsinə başqa rəng ver', en: 'give each one another colour' }, { az: 'link-ləri böyük yaz', en: 'write the links bigger' }],
      },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'MDN: what is accessibility?', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/What_is_accessibility' },
    { title: 'W3C: contrast (minimum)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html' },
    { title: 'W3C: use of color', url: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html' },
    { title: 'W3C: focus visible', url: 'https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html' },
    { title: 'W3C: target size (minimum)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html' },
    { title: 'Apple: keyboard shortcuts in Safari', url: 'https://support.apple.com/en-au/guide/safari/cpsh003/mac' },
    { title: 'ADA: the rule for government sites', url: 'https://www.ada.gov/resources/2024-03-08-web-rule/' },
    { title: 'MDN: tabindex', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/tabindex' },
    { title: 'nielsen norman group: 10 usability heuristics', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/' },
  ],
}
