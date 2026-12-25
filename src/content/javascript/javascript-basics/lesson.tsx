import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  Added, EmptyName, FilledIn, FilterThenMap, FoundLate, Glued, GluedBillProps, GrowingArray, HandedOver, InNode, InThePage, LooseObject,
  NewKindInside, NoPageHere, NothingInTheCup, NotTheSame, OneMissing, OneNumberType, Sealed, TurnedIntoNumber, TwoNothings, WithArrow,
  WithReturn, ZeroAsText, ZeroSugar,
} from './pictures'

// Node runs this code, and `npm run check:examples` compares what it prints.
const js = (code: string, prints: string) => ({ language: 'javascript', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const opening: Scene = {
  cast: { left: 'dolma', behind: 'xezri', right: 'kamran' },
  Props: GluedBillProps,
  shots: [
    {
      seconds: 2, speaker: 'kamran', moods: { kamran: 'calm', xezri: 'happy', dolma: 'asleep' },
      text: { az: 'çay 2, tort 3. hesabı ver, gedirəm.', en: 'tea is 2, cake is 3. the bill, please.' },
    },
    {
      seconds: 2.2, speaker: 'xezri', moods: { xezri: 'smug', kamran: 'calm', dolma: 'asleep' },
      text: { az: 'iki və üç... iyirmi üç manat!', en: 'two and three... twenty-three manat!' },
    },
    {
      seconds: 2.2, speaker: 'kamran', moods: { kamran: 'shocked', xezri: 'smug', dolma: 'sleepy' },
      text: { az: 'yapışdırdın ki! toplamaq lazım idi!', en: 'you glued them! add them up!' },
    },
    {
      seconds: 2.2, speaker: 'xezri', moods: { xezri: 'calm', kamran: 'furious', dolma: 'sleepy' },
      text: { az: 'bunların ədəd olduğunu kim dedi?', en: 'who said that these were numbers?' },
    },
    { seconds: 1.6, speaker: 'dolma', moods: { dolma: 'sleepy', kamran: 'crying', xezri: 'happy' }, text: same('JavaScript.') },
  ],
}

const whereItRuns: Part = {
  title: { az: 'JavaScript harada işləyir?', en: 'where does JavaScript run?' },
  paragraphs: [
    {
      az: 'HTML səhifədə nəyin olduğunu, CSS necə göründüyünü deyir. JavaScript isə səhifədə nəyin baş verdiyini: düyməyə basanda nə olsun, siyahıya nə əlavə edilsin. brauzer onu `<script>` elementindən oxuyur. kod ayrı faylda da ola bilər: `<script src="menu.js"></script>`.',
      en: 'HTML says what is on a page, and CSS how it looks. JavaScript says what happens there: what a button does, what gets added to a list. the browser reads it from a `<script>` element. the code can also be in a file of its own: `<script src="menu.js"></script>`.',
    },
    {
      az: 'brauzerdən kənarda onu Node.js proqramı işlədir. `console.log(...)` C#-dakı `Console.WriteLine(...)` kimidir. brauzerdə bu yazılar səhifədə yox, developer tools-un Console bölməsində görünür. Java isə tamam başqa dildir, yalnız adı oxşayır.',
      en: 'outside the browser, a program called Node.js runs it. `console.log(...)` is like `Console.WriteLine(...)` in C#. in a browser, you don’t see its text on the page but under Console in the developer tools. and Java is a completely different language, only the name is similar.',
    },
    {
      az: '`{ }`, `if`, `for` və `//` C#-dakı kimi yazılır. böyük fərq budur: tipləri və adları əvvəlcədən yoxlayan compiler yoxdur. səhv yazılmış ad yalnız kod həmin sətrə çatanda üzə çıxır.',
      en: '`{ }`, `if`, `for` and `//` are written like in C#. the big difference: no compiler checks the types and the names beforehand. a misspelled name only comes to light when the code reaches that line.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə eyni dili iki yerdə yoxlayır:', en: 'lalə tries the same language in two places:' },
  choices: [
    {
      label: { az: 'səhifədə', en: 'in a page' },
      mood: 'happy',
      says: { az: 'qonaqlar başlığı görür, mən konsolu!', en: 'guests see the heading, i see the console!' },
      example: {
        language: 'html', runsPage: true,
        code: '<h1>tea house 404</h1>\n<script>\n  console.log("we are open");\n</script>',
      },
      meaning: {
        az: 'bu balaca səhifə əsldir, skripti də işləyir. `<h1>` səhifədə, `console.log`-un yazdığı isə konsoldadır. saytın istifadəçisi konsolu adətən heç açmır, o, proqramçı üçündür.',
        en: 'this small page is real, and its script runs. the `<h1>` is on the page, and what `console.log` wrote is in the console. visitors of a site usually never open the console, it is there for programmers.',
      },
      Picture: InThePage,
    },
    {
      label: { az: 'Node.js-də', en: 'in Node.js' },
      mood: 'calm',
      says: { az: 'səhifə yoxdur, amma dil həmin dildir.', en: 'no page here, but the language is the same.' },
      example: js('const glasses = 3;\nconsole.log("tea house 404");\nconsole.log(glasses * 2);', 'tea house 404\n6'),
      meaning: {
        az: 'kod `menu.js` faylındadırsa, terminalda `node menu.js` yazırsan. ayrıca build addımı yoxdur. bu dərsin qalan misallarını da Node.js ilə işə salmışıq.',
        en: 'if the code is in a file `menu.js`, you type `node menu.js` in the terminal. there is no separate build step. we ran the other examples of this lesson with Node.js too.',
      },
      Picture: InNode,
    },
    {
      label: { az: 'Node.js-də səhifəni axtar', en: 'look for a page in Node.js' },
      mood: 'shocked',
      says: { az: 'səhifə hanı? burada divar da yoxdur!', en: 'where’s the page? there isn’t even a wall!' },
      example: js('console.log(document);', 'ReferenceError: document is not defined'),
      meaning: {
        az: '`document` açıq səhifədir. onu dil yox, brauzer verir, ona görə Node.js-də belə ad yoxdur. növbəti dərs bütünlüklə `document` haqqındadır.',
        en: '`document` is the open page. it comes from the browser and not from the language, so Node.js has no such name. the next lesson is all about `document`.',
      },
      Picture: NoPageHere,
    },
    {
      label: { az: 'adda hərf səhvi', en: 'a typo in a name' },
      mood: 'crying',
      says: { az: 'açdıq, sonra yıxıldıq. əvvəldən desəydin!', en: 'we opened, then fell over. tell me earlier!' },
      example: js('const glasses = 3;\nconsole.log("open");\nconsole.log(glases);', 'open\nReferenceError: glases is not defined'),
      meaning: {
        az: 'C# bu proqramı heç başlatmazdı. JavaScript isə `open` yazdı və yalnız üçüncü sətirdə dayandı. bu sətir nadir hallarda işləyən `if`-in içində olsaydı, səhvi istifadəçi tapardı.',
        en: 'C# would not even start this program. JavaScript printed `open` and only stopped at the third line. if that line were inside an `if` that is rarely true, a user would be the one to find the mistake.',
      },
      Picture: FoundLate,
    },
  ],
}

const variables: Part = {
  title: { az: '`let`, `const` və dəyərin tipi', en: '`let`, `const` and the type of a value' },
  paragraphs: [
    {
      az: 'dəyişəni `let` ilə yaradırsan. `const` da dəyişən yaradır, amma ona sonra başqa dəyər vermək olmur. adətən `const` yazırlar, dəyər dəyişəcəksə, `let`. köhnə kodda `var` görəcəksən: onun qaydaları başqadır, C#-dakı `var` da deyil. yeni kodda yazma.',
      en: 'you create a variable with `let`. `const` creates one too, but you can’t give it another value later. people usually write `const`, and `let` when the value is going to change. in old code you will see `var`: it follows other rules, and it is not the `var` of C# either. don’t use it in new code.',
    },
    {
      az: 'C#-da tip dəyişənindir: `int glasses` həmişə `int` qalır. JavaScript-də tip dəyərindir, dəyişən indi ədəd, sonra mətn saxlaya bilər. buna dynamic typing deyilir. `typeof` dəyərin tipini deyir.',
      en: 'in C# the type belongs to the variable: `int glasses` is an `int` for ever. in JavaScript the type belongs to the value, and a variable can hold a number now and a text later. this is called dynamic typing. `typeof` tells you the type of a value.',
    },
    {
      az: 'adi ədədlərin hamısı bir tipdir: `number`. o, C#-dakı `double` kimidir, `int` ayrıca yoxdur. mətn `string`-dir, tək və ya qoşa dırnaqda yazılır. backtick adlı əyri dırnaqda isə mətnin içinə `${...}` ilə dəyər qoymaq olur, C#-dakı `$"{...}"` kimi.',
      en: 'all ordinary numbers have one type: `number`. it is like `double` in C#, and there is no separate `int`. text is a `string`, in single or double quotes. between backticks, the slanted quotes, you can put values into the text with `${...}`, like `$"{...}"` in C#.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud bankaları doldurur:', en: 'noxud is filling the jars:' },
  choices: [
    {
      label: { az: 'ədədin yerinə mətn', en: 'text in place of a number' },
      mood: 'smug',
      says: { az: 'bankaya nə istəsəm, onu qoyaram!', en: 'i put whatever i like into this jar!' },
      example: js('let order = 2;\nconsole.log(typeof order);\norder = "two teas";\nconsole.log(typeof order);', 'number\nstring'),
      meaning: {
        az: 'dəyişən eynidir, içindəki dəyərin tipi dəyişdi. JavaScript buna etiraz etmir, amma sən belə yazma: kodu oxuyan `order`-də nə olduğunu bilməyəcək.',
        en: 'it is the same variable, but the value inside has another type now. JavaScript doesn’t mind, but don’t write code like this: whoever reads it won’t know what `order` holds.',
      },
      Picture: NewKindInside,
    },
    {
      label: { az: '`const`-u dəyiş', en: 'change a `const`' },
      mood: 'furious',
      says: { az: 'qapağı açılmır! kim möhürləyib bunu?', en: 'the lid won’t open! who sealed this?' },
      example: js('const price = 2;\nprice = 3;\nconsole.log(price);', 'TypeError: Assignment to constant variable.'),
      meaning: {
        az: '“constant variable-a mənimsətmə” deməkdir. xəta ikinci sətirdə, proqram işləyəndə çıxdı. qiymət həqiqətən dəyişməlidirsə, `let` yaz.',
        en: 'the second line tried to give a constant a new value, and the error came while the program was running. if the price really has to change, write `let`.',
      },
      Picture: Sealed,
    },
    {
      label: same('`7 / 2`'),
      mood: 'happy',
      says: { az: 'yarım stəkan da saydı! dəqiqdir.', en: 'it even counted half a glass! very exact.' },
      example: js('const glasses = 7;\nconsole.log(glasses / 2);\nconsole.log(typeof glasses);\nconsole.log(typeof 3.5);', '3.5\nnumber\nnumber'),
      meaning: {
        az: 'C#-da iki `int`-in bölünməsi `3` verərdi. burada `7` də, `3.5` də `number`-dir, ona görə kəsr hissə itmir. tam hissə lazımdırsa, `Math.floor(glasses / 2)` aşağı yuvarlaqlaşdırır.',
        en: 'in C#, dividing two `int`s would give `3`. here both `7` and `3.5` are a `number`, so nothing is cut off. if you need a whole number, `Math.floor(glasses / 2)` rounds down.',
      },
      Picture: OneNumberType,
    },
    {
      label: { az: 'mətnin içində dəyər', en: 'a value inside a text' },
      mood: 'loving',
      says: { az: 'boş yerləri özüm doldururam, bax!', en: 'i fill the gaps myself, look!' },
      example: js('const name = "tea";\nconsole.log(`${name}: ${2 + 1} manat`);', 'tea: 3 manat'),
      meaning: {
        az: 'bu, template literal adlanır. `${...}` içində istənilən ifadə ola bilər, nəticəsi mətnə yazılır. adi dırnaqda yazsaydıq, `${name}` olduğu kimi çap olunardı.',
        en: 'this is called a template literal. any expression can stand inside `${...}`, and its result goes into the text. with ordinary quotes, `${name}` would be printed just as it is.',
      },
      Picture: FilledIn,
    },
  ],
}

const converting: Part = {
  title: { az: '`+` yapışdırır, `===` yoxlayır', en: '`+` glues, `===` checks' },
  paragraphs: [
    {
      az: 'JavaScript tipləri lazım olanda səssizcə çevirir. `+` işarəsinin bir tərəfi mətndirsə, o biri də mətnə çevrilir və yapışdırılır. bu, C#-da da belədir, amma orada tipi görürsən. burada isə `tea` dəyişənində `2`, yoxsa `"2"` olduğu adından bilinmir. səhifədəki `<input>`-dan gələn dəyər isə mətndir, istifadəçi ədəd yazsa da.',
      en: 'JavaScript converts types silently when it needs to. if one side of a `+` is text, the other side becomes text too, and they are glued together. C# does that as well, but there you can see the type. here nobody can tell if `tea` holds `2` or `"2"`. and what comes from an `<input>` on a page is text, even when the user types a number.',
    },
    {
      az: '`-`, `*` və `/` isə əksinə, mətni ədədə çevirməyə çalışır. alınmasa, nəticə `NaN` olur: “not a number”, yəni “ədəd deyil”. özün çevirmək üçün `Number("2")` yaz. bu, `int.Parse`-a bənzəyir, amma mətn ədəd olmayanda exception yox, `NaN` verir.',
      en: '`-`, `*` and `/` do the opposite and try to turn text into a number. if that fails, the result is `NaN`: “not a number”. to convert it yourself, write `Number("2")`. it is like `int.Parse`, but when the text is no number, you get `NaN` and not an exception.',
    },
    {
      az: '`===` həm dəyəri, həm tipi yoxlayır, heç nəyi çevirmir. `==` isə tiplər fərqlidirsə, əvvəl çevirir, sonra müqayisə edir. həmişə `===` və onun əksi `!==` yaz.',
      en: '`===` compares the value and the type and converts nothing. `==` first converts when the types differ, and compares after that. always write `===`, and its opposite `!==`.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri hesabı yazır. çayın qiyməti mətn kimi gəlib:', en: 'xəzri writes the bill. the price of the tea came as text:' },
  choices: [
    {
      label: same('`"2" + 3`'),
      mood: 'smug',
      says: { az: 'yapışdırdım, möhkəm oldu. iyirmi üç!', en: 'glued it, nice and tight. twenty-three!' },
      example: js('const tea = "2";\nconst cake = 3;\nconsole.log(tea + cake);', '23'),
      meaning: {
        az: '`tea` mətndir, ona görə `3` də mətnə çevrildi: `"23"`. xəta yoxdur, xəbərdarlıq da yoxdur, yalnız səhv hesab var.',
        en: '`tea` is text, so the `3` became text too: `"23"`. there is no error and no warning, only a wrong bill.',
      },
      Picture: Glued,
    },
    {
      label: same('`Number("2") + 3`'),
      mood: 'calm',
      says: { az: 'yaxşı, bu dəfə topladım. beş.', en: 'fine, this time i added. five.' },
      example: js('const tea = "2";\nconst cake = 3;\nconsole.log(Number(tea) + cake);', '5'),
      meaning: {
        az: 'əvvəl mətni ədədə çevirdik, sonra topladıq. `<input>`-dan gələn dəyərlə hesab aparırsansa, bunu lap əvvəldə et.',
        en: 'we turned the text into a number first and added after that. if you calculate with something from an `<input>`, do this right at the start.',
      },
      Picture: Added,
    },
    {
      label: same('`"3" * 2`'),
      mood: 'shocked',
      says: { az: 'vuranda ədəd olur? özüm də çaşdım!', en: 'multiply, and it’s a number? i’m lost too!' },
      example: js('const glasses = "3";\nconsole.log(glasses * 2);\nconsole.log("three" * 2);', '6\nNaN'),
      meaning: {
        az: '`"3"` ədədə çevrildi və `6` alındı. `"three"` çevrilə bilmədi, nəticə `NaN` oldu. `NaN` ilə aparılan hesabın nəticəsi də adətən `NaN` olur. ekranda onu görsən, harada mətnin ədədə çevrilmədiyini axtar.',
        en: '`"3"` was turned into a number and gave `6`. `"three"` could not be turned into one, so the result is `NaN`. going on calculating with a `NaN` usually gives `NaN` again. when you see it on the screen, look for a text that did not become a number.',
      },
      Picture: TurnedIntoNumber,
    },
    {
      label: { az: '`==` və `===`', en: '`==` and `===`' },
      mood: 'happy',
      says: { az: 'iki xətt inanır, üç xətt yoxlayır!', en: 'two lines believe you, three lines check!' },
      example: js('console.log(2 == "2");\nconsole.log(2 === "2");\nconsole.log(0 == "");', 'true\nfalse\ntrue'),
      meaning: {
        az: '`==` mətni ədədə çevirdi və “eynidir” dedi. boş mətn də `0` oldu! `===` isə tiplərin fərqli olduğunu görüb `false` verdi.',
        en: '`==` turned the text into a number and said “the same”. even the empty text became `0`! `===` saw that the types differ and gave `false`.',
      },
      Picture: NotTheSame,
    },
  ],
}

const nothing: Part = {
  title: { az: 'boşluq: `undefined`, `null`, falsy', en: 'nothing: `undefined`, `null`, falsy' },
  paragraphs: [
    {
      az: 'C#-da “heç nə” üçün `null` var, JavaScript-də isə iki söz. `undefined` “dəyər verilməyib” deməkdir, onu adətən dil özü qoyur: dəyərsiz `let`-ə, obyektdə olmayan property-yə. `null`-u isə biz yazırıq: “bura bilərəkdən boşdur”.',
      en: 'C# has `null` for “nothing”, JavaScript has two words. `undefined` means “no value was given”, and it is mostly the language that puts it there: in a `let` without a value, or for a property that an object does not have. `null` is what we write ourselves: “empty on purpose”.',
    },
    {
      az: '`if`-in içində `bool` olmaya da bilər: hər dəyər ya “hə”, ya “yox” sayılır. “yox” sayılanlara falsy deyilir. rast gələcəklərin bunlardır: `false`, `0`, `""`, `null`, `undefined`, `NaN`. bir neçə nadir hal da var. qalan hər şey truthy-dir, `"0"` mətni və boş array də.',
      en: 'inside an `if` there doesn’t have to be a `bool`: every value counts as yes or no. the ones that count as no are called falsy. the ones you will meet are `false`, `0`, `""`, `null`, `undefined` and `NaN`, and there are a few rare ones. everything else is truthy, even the text `"0"` and an empty array.',
    },
    {
      az: 'boş yerə ehtiyat dəyər vermək üçün iki işarə var. `a ?? b` yalnız `a`-nın dəyəri `null` və ya `undefined` olanda `b`-ni verir. `a || b` isə `a` istənilən falsy dəyər olanda.',
      en: 'there are two signs for giving a fallback value. `a ?? b` gives you `b` only when `a` is `null` or `undefined`. `a || b` does it when `a` is anything falsy.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma heç nə istəmir. bunu necə yazaq?', en: 'dolma wants nothing. how do we write that down?' },
  choices: [
    {
      label: { az: '`undefined` və `null`', en: '`undefined` and `null`' },
      mood: 'sleepy',
      says: { az: 'boş.', en: 'empty.' },
      example: js('let drink;\nconsole.log(drink);\nlet sugar = null;\nconsole.log(sugar);', 'undefined\nnull'),
      meaning: {
        az: '`drink`-ə heç kim dəyər vermədi, ona görə `undefined`. `sugar`-a isə biz “qənd yoxdur” yazdıq. C#-da dəyər verilməmiş lokal dəyişəni çap etməyə compiler icazə verməzdi.',
        en: 'nobody gave `drink` a value, so it is `undefined`. for `sugar` we wrote down “no sugar” ourselves. in C#, the compiler would not let you print a local variable that has no value yet.',
      },
      Picture: TwoNothings,
    },
    {
      label: { az: '`if` və boş ad', en: '`if` and an empty name' },
      mood: 'calm',
      says: { az: 'adsız.', en: 'nameless.' },
      example: js('const name = "";\nif (name) {\n  console.log("hello, " + name);\n} else {\n  console.log("who are you?");\n}', 'who are you?'),
      meaning: {
        az: 'boş mətn falsy-dir, ona görə `else` işlədi. “ad yazılıbmı?” yoxlaması üçün `if (name)` rahatdır: həm `""`, həm `null`, həm `undefined` tutulur.',
        en: 'an empty text is falsy, so the `else` ran. `if (name)` is a handy way to ask “is there a name?”: it covers `""`, `null` and `undefined`.',
      },
      Picture: EmptyName,
    },
    {
      label: { az: '`if` və `"0"`', en: '`if` and `"0"`' },
      mood: 'shocked',
      says: { az: 'dolu!', en: 'full!' },
      example: js('const answer = "0";\nif (answer) {\n  console.log("yes");\n} else {\n  console.log("no");\n}', 'yes'),
      meaning: {
        az: '`0` ədədi falsy-dir, `"0"` mətni isə truthy: içində bir simvol var, deməli boş deyil. ədəd lazımdırsa, əvvəl `Number(answer)` yaz.',
        en: 'the number `0` is falsy, but the text `"0"` is truthy: there is a character in it, so it is not empty. if you mean the number, write `Number(answer)` first.',
      },
      Picture: ZeroAsText,
    },
    {
      label: { az: '`||` və `??`', en: '`||` and `??`' },
      mood: 'furious',
      says: { az: 'qəndsiz!', en: 'sugarless!' },
      example: js('const sugar = 0;\nconsole.log(sugar || 2);\nconsole.log(sugar ?? 2);', '2\n0'),
      meaning: {
        az: 'dolma 0 qənd istəmişdi. `||` 0-ı falsy sayıb yerinə 2 qoydu, dolma da şirin çay aldı. `??` isə 0-ı real cavab kimi saxladı. 0 və ya boş mətn mənalı cavabdırsa, `??` yaz.',
        en: 'dolma asked for 0 sugars. `||` saw something falsy and put a 2 in its place, so dolma got sweet tea. `??` kept the 0 as a real answer. when 0 or an empty text can be a real answer, write `??`.',
      },
      Picture: ZeroSugar,
    },
  ],
}

const functions: Part = {
  title: { az: 'funksiyalar və oxlar', en: 'functions and arrows' },
  paragraphs: [
    {
      az: 'funksiya `function` sözü ilə başlayır, nə parametrlərin, nə də cavabın tipi yazılır. onu class-ın içinə qoymaq lazım deyil. qısa forması arrow function-dır: `(a, b) => a + b`. bu, C#-dakı lambda-ya oxşayır, `const` ilə ad da vermək olur.',
      en: 'a function starts with the word `function`, and neither the parameters nor the answer get a type. it does not have to stand inside a class. the short form is an arrow function: `(a, b) => a + b`. it looks like a lambda in C#, and with `const` you can give it a name.',
    },
    {
      az: 'JavaScript arqumentləri saymır. az versən, çatmayan parametr `undefined` olur, artıq verdiyin isə atılır. `return` yazmayan funksiyanın cavabı da `undefined`-dır.',
      en: 'JavaScript does not count the arguments. if you pass too few, the missing parameter is `undefined`, and what is too much is dropped. a function without a `return` answers with `undefined` as well.',
    },
    {
      az: 'funksiya da dəyərdir, onu başqa funksiyaya vermək olar. onda adını mötərizəsiz yazırsan: `twice(knock)` funksiyanın özünü verir. `twice(knock())` isə onu elə indi çağırar və yalnız cavabını verərdi.',
      en: 'a function is a value too, and you can hand it to another function. then you write its name without brackets: `twice(knock)` hands over the function itself. `twice(knock())` would call it right now and hand over only its answer.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo resept yazır: ədədlər girir, hesab çıxır.', en: 'samo writes a recipe: numbers go in, a bill comes out.' },
  choices: [
    {
      label: same('`function`'),
      mood: 'calm',
      says: { az: 'üç stəkan, ikidən. altı. köhnə üsul.', en: 'three glasses at two each. six. the old way.' },
      example: js('function bill(glasses, price) {\n  return glasses * price;\n}\nconsole.log(bill(3, 2));', '6'),
      meaning: {
        az: 'C#-da bu, `int Bill(int glasses, int price)` olardı. JavaScript-də funksiya adları kiçik hərflə başlayır.',
        en: 'in C# this would be `int Bill(int glasses, int price)`. in JavaScript, names of functions start with a small letter.',
      },
      Picture: WithReturn,
    },
    {
      label: same('`=>`'),
      mood: 'happy',
      says: { az: 'eyni resept, bir sətirdə. gözəldir!', en: 'the same recipe in one line. lovely!' },
      example: js('const bill = (glasses, price) => glasses * price;\nconsole.log(bill(3, 2));', '6'),
      meaning: {
        az: 'oxdan sonra bir ifadə durursa, nəticəsi özü qaytarılır. `{ }` açsan, `return` sözünü yazmalısan.',
        en: 'when a single expression follows the arrow, its result is returned by itself. once you open `{ }`, you have to write `return`.',
      },
      Picture: WithArrow,
    },
    {
      label: { az: 'bir arqument çatmır', en: 'one argument is missing' },
      mood: 'shocked',
      says: { az: 'üç stəkan... neçədən? nə çıxardım mən?!', en: 'three glasses at... what? what did i just pour?!' },
      example: js('const bill = (glasses, price) => glasses * price;\nconsole.log(bill(3));', 'NaN'),
      meaning: {
        az: '`price` parametri `undefined` oldu, `3 * undefined` isə `NaN` verir. C# bunu compile etməzdi. ehtiyat dəyər vermək olar: `(glasses, price = 2)`.',
        en: '`price` became `undefined`, and `3 * undefined` is `NaN`. C# would not compile this. you can give a default value: `(glasses, price = 2)`.',
      },
      Picture: OneMissing,
    },
    {
      label: { az: 'funksiyanı ver', en: 'hand over a function' },
      mood: 'smug',
      says: { az: 'reseptimi verdim, çayımı yox.', en: 'i gave away my recipe, not my tea.' },
      example: js('const knock = () => console.log("knock");\nconst twice = (job) => {\n  job();\n  job();\n};\ntwice(knock);', 'knock\nknock'),
      meaning: {
        az: '`knock` funksiyası `job` parametrinə düşdü, `twice` onu iki dəfə çağırdı. başqasının sonra çağırması üçün verilən funksiyaya callback deyilir. növbəti dərsdə düymələr də belə işləyəcək.',
        en: 'the function `knock` landed in the parameter `job`, and `twice` called it two times. a function that you hand over for somebody else to call later is a callback. in the next lesson, buttons will work this way too.',
      },
      Picture: HandedOver,
    },
  ],
}

const objectsAndArrays: Part = {
  title: { az: 'obyekt, array və LINQ-in qohumları', en: 'objects, arrays and the relatives of LINQ' },
  paragraphs: [
    {
      az: 'obyekt üçün class lazım deyil: `{ name: "tea", price: 2 }` yazırsan və hazırdır. sonra yeni property də əlavə etmək olar. `const` obyektin içini qorumur, yalnız adın başqa dəyərə bağlanmasına icazə vermir.',
      en: 'an object needs no class: you write `{ name: "tea", price: 2 }`, and there it is. you can even add a new property later. `const` does not protect the inside of an object, it only keeps the name from getting another value.',
    },
    {
      az: 'array `[ ]` ilə yazılır və C#-dakı `List` kimi uzanır: `push` əlavə edir, `length` sayı verir. sayma yenə 0-dan başlayır. olmayan yerə baxsan, exception yox, `undefined` alırsan. `for (const item of menu)` isə C#-dakı `foreach`-dir. mətnin `length`-i hərflərin sayıdır.',
      en: 'an array is written with `[ ]`, and it grows like a `List` in C#: `push` adds to it, and `length` is the number of items. counting starts at 0 here too. if you look at a place that is not there, you get `undefined` and no exception. and `for (const item of menu)` is the `foreach` of C#. the `length` of a text is the number of its letters.',
    },
    {
      az: 'LINQ-dən tanıdıqların: `filter` C#-dakı `Where`-dir, `map` isə `Select`. `find` də `FirstOrDefault` kimi birinci uyğun gələni verir, tapmasa, `undefined`. fərq budur ki, `filter` və `map` dərhal işləyir və yeni array qaytarır, `ToList()` lazım deyil.',
      en: 'you know these from LINQ: `filter` is `Where`, `map` is `Select`, and `find` gives the first match like `FirstOrDefault`, or `undefined` if there is none. the difference: `filter` and `map` run at once and return a new array, so there is no `ToList()`.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz menyunu qaydaya salır:', en: 'nərgiz puts the menu in order:' },
  choices: [
    {
      label: { az: 'obyekt', en: 'an object' },
      mood: 'smug',
      says: { az: 'kart yazdım. formaya ehtiyac olmadı.', en: 'i wrote a card. no form was needed.' },
      example: js('const drink = { name: "tea", price: 2 };\ndrink.price = 3;\ndrink.hot = true;\nconsole.log(drink);\nconsole.log(drink.prise);', "{ name: 'tea', price: 3, hot: true }\nundefined"),
      meaning: {
        az: '`drink` dəyişəni `const`-dur, amma içi dəyişdi və böyüdü. `prise` hərf səhvidir: C# bunu compile etməzdi, burada isə sakitcə `undefined` gəldi. (Node.js mətni tək dırnaqla göstərir, dəyər eynidir.)',
        en: '`drink` is a `const`, and still its inside changed and grew. `prise` is a typo: C# would not compile it, but here you quietly get `undefined`. (Node.js shows text in single quotes, the value is the same.)',
      },
      Picture: LooseObject,
    },
    {
      label: { az: 'array', en: 'an array' },
      mood: 'calm',
      says: { az: 'qəhvə də gəldi. 9 nömrəli qarmaq yoxdur.', en: 'coffee is in. there is no hook number 9.' },
      example: js('const drinks = ["tea", "cocoa"];\ndrinks.push("coffee");\nconsole.log(drinks.length);\nconsole.log(drinks[0]);\nconsole.log(drinks[9]);', '3\ntea\nundefined'),
      meaning: {
        az: '`push` axıra əlavə etdi. C# array-ində `drinks[9]` yazsan, `IndexOutOfRangeException` alardın, burada isə yalnız `undefined`-dır.',
        en: '`push` added at the end. in a C# array, `drinks[9]` would throw an `IndexOutOfRangeException`, here it is only `undefined`.',
      },
      Picture: GrowingArray,
    },
    {
      label: { az: '`filter` və `map`', en: '`filter` and `map`' },
      mood: 'happy',
      says: { az: 'ucuzlar bu tərəfə! indi adlarınız.', en: 'cheap ones over here! now, your names.' },
      example: js('const menu = [\n  { name: "tea", price: 2 },\n  { name: "cake", price: 5 },\n  { name: "jam", price: 1 },\n];\nconst cheap = menu.filter((m) => m.price < 3);\nconst names = cheap.map((m) => m.name);\nconsole.log(names);', "[ 'tea', 'jam' ]"),
      meaning: {
        az: '`filter` şərtə uyğun obyektləri saxladı, `map` hər obyektdən yalnız adını götürdü. `menu`-nun özü dəyişmədi. C#-da: `menu.Where(m => m.Price < 3).Select(m => m.Name).ToList()`.',
        en: '`filter` kept the objects that fit, and `map` took only the name out of each one. `menu` itself did not change. in C#: `menu.Where(m => m.Price < 3).Select(m => m.Name).ToList()`.',
      },
      Picture: FilterThenMap,
    },
    {
      label: same('`drink.cup.color`'),
      mood: 'furious',
      says: { az: 'fincan yoxdur, rəngini soruşur!', en: 'there is no cup, and you ask for its colour!' },
      example: js('const drink = { name: "tea" };\nconsole.log(drink.cup.color);', "TypeError: Cannot read properties of undefined (reading 'color')"),
      meaning: {
        az: '`drink.cup` burada `undefined`-dır, bu hələ xəta deyil. xəta onun içindən `color` istəyəndə çıxdı. bu, C#-dakı `NullReferenceException`-ın qohumudur və ona tez-tez rast gələcəksən: nöqtədən əvvəl duran nədir, onu yoxla. (mesaj Node.js və Chrome-undur, başqa brauzer başqa cür yaza bilər.)',
        en: '`drink.cup` is `undefined`, and that is no error yet. the error came when we asked it for `color`. it is a relative of the `NullReferenceException` in C#, and you will meet it often: check what stands in front of the dot. (this is the message of Node.js and Chrome, another browser may word it differently.)',
      },
      Picture: NothingInTheCup,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'kitten-age', idea: 'converting',
    example: js('const age = "7";\nconsole.log(age + 1);\nconsole.log(age - 1);', '71\n6'),
    explanation: {
      az: '`age` mətndir. `+` yapışdırır: `71`. `-` isə mətni ədədə çevirir: `6`.',
      en: '`age` is text. `+` glues: `71`. but `-` turns the text into a number: `6`.',
    },
  },
  {
    kind: 'choice', id: 'cat-equal', idea: 'converting',
    question: { az: '`<input>`-dan `"5"` mətni gəldi. hansı ifadənin nəticəsi `true`-dur?', en: 'the text `"5"` came from an `<input>`. which expression is `true`?' },
    example: { language: 'javascript', code: 'const cats = "5";' },
    options: [same('`Number(cats) === 5`'), same('`cats === 5`'), same('`cats !== "5"`'), same('`typeof cats === "number"`')],
    explanation: {
      az: '`===` tipə də baxır: `"5"` mətndir, `5` ədəd. çevirəndən sonra ikisi də `number` olur.',
      en: '`===` looks at the type too: `"5"` is text and `5` is a number. once it is converted, both are a `number`.',
    },
  },
  {
    kind: 'output', id: 'renamed-cat', idea: 'objects',
    example: js('const cat = { name: "mimi" };\ncat.name = "pasha";\nconsole.log(cat.name);\nconsole.log(cat.age);', 'pasha\nundefined'),
    explanation: {
      az: '`const` obyektin içini qorumur, ona görə ad dəyişdi. `age` heç yazılmayıb, cavab `undefined`-dır.',
      en: '`const` does not protect the inside of an object, so the name changed. `age` was never written, so the answer is `undefined`.',
    },
  },
  {
    kind: 'output', id: 'no-kittens', idea: 'nothing',
    example: js('const kittens = 0;\nif (kittens) {\n  console.log("a");\n} else {\n  console.log("b");\n}\nconsole.log(kittens ?? 5);', 'b\n0'),
    explanation: {
      az: '`0` falsy-dir, ona görə `else` işləyir. `??` isə yalnız `null` və `undefined` üçün ehtiyat dəyəri verir, `0` qalır.',
      en: '`0` is falsy, so the `else` runs. but `??` gives its fallback only for `null` and `undefined`, so the `0` stays.',
    },
  },
  {
    kind: 'choice', id: 'typo-in-if', idea: 'where',
    question: { az: '`kitens` hərf səhvidir. bu kod nə vaxt xəta verəcək?', en: '`kitens` is a typo. when will this code give an error?' },
    example: { language: 'javascript', code: 'const kittens = 3;\nfunction feed(hungry) {\n  if (hungry) {\n    console.log(kitens);\n  }\n}' },
    options: [
      { az: '`feed(true)` çağırılanda', en: 'when `feed(true)` is called' },
      { az: 'fayl yadda saxlananda', en: 'when the file is saved' },
      { az: '`feed` istənilən dəyərlə çağırılanda', en: 'when `feed` is called with any value' },
      { az: 'heç vaxt, `undefined` çap olunur', en: 'never, it prints `undefined`' },
    ],
    explanation: {
      az: 'adları əvvəlcədən yoxlayan compiler yoxdur. kod həmin sətrə çatana qədər heç nə bilinmir. (`undefined` olmayan property üçündür, olmayan dəyişən isə `ReferenceError` verir.)',
      en: 'no compiler checks the names beforehand, so nobody knows until the code reaches that line. (`undefined` is for a missing property, a missing variable gives a `ReferenceError`.)',
    },
  },
  {
    kind: 'output', id: 'long-names', idea: 'arrays',
    example: js('const cats = ["mimi", "pasha", "bo"];\nconst long = cats.filter((c) => c.length > 2);\nconsole.log(long.length);\nconsole.log(long[1]);', '2\npasha'),
    explanation: {
      az: '`filter` 2 hərfdən uzun adları saxlayır: `mimi` və `pasha`. sayma 0-dan başlayır, ona görə `long[1]` bizə `pasha` verir.',
      en: '`filter` keeps the names longer than 2 letters: `mimi` and `pasha`. counting starts at 0, so `long[1]` is `pasha`.',
    },
  },
  {
    kind: 'output', id: 'feed-once', idea: 'functions',
    example: js('const feed = (cat, times) => {\n  console.log(cat);\n  console.log(times);\n};\nfeed("mimi");', 'mimi\nundefined'),
    explanation: {
      az: 'ikinci arqument verilməyib, xəta da yoxdur: `times` parametri `undefined` olur.',
      en: 'the second argument was not given, and that is no error: `times` is `undefined`.',
    },
  },
  {
    kind: 'choice', id: 'hand-over', idea: 'functions',
    question: { az: '`later` funksiyası ona verilən callback-i sonra çağırır. `meow` funksiyasını ona necə vermək lazımdır?', en: 'the function `later` calls the callback you give it at a later time. how do you hand it the function `meow`?' },
    options: [same('`later(meow)`'), same('`later(meow())`'), same('`later("meow")`'), same('`later = meow`')],
    explanation: {
      az: '`meow()` funksiyanı elə indi çağırıb yalnız cavabını verərdi, `"meow"` isə adi mətndir. mötərizəsiz `meow` funksiyanın özüdür.',
      en: '`meow()` would call the function right now and hand over only its answer, and `"meow"` is ordinary text. `meow` without brackets is the function itself.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-undefined-null', idea: 'nothing',
    question: { az: '`undefined` ilə `null` arasında fərq nədir?', en: 'what is the difference between `undefined` and `null`?' },
    options: [
      { az: 'birincisi “verilməyib”, ikincisi “qəsdən boşdur”', en: 'the first means “not given”, the second “empty on purpose”' },
      { az: 'birincisi ədədlər üçün, ikincisi mətnlər üçündür', en: 'the first is for numbers, the second for text' },
      { az: 'birincisi xətadır və proqramı dayandırır, ikincisi yox', en: 'the first is an error that stops the program, the second is not' },
    ],
    explanation: { az: '`undefined`-ı adətən dil qoyur, `null`-u isə proqramçı yazır.', en: '`undefined` mostly comes from the language, and `null` from the programmer.' },
  },
  {
    kind: 'choice', id: 'k-triple', idea: 'converting',
    question: { az: 'niyə `==` yox, `===` yazırıq?', en: 'why do we write `===` and not `==`?' },
    options: [
      { az: '`==` tipləri səssizcə çevirib müqayisə edir', en: '`==` converts types before it compares' },
      { az: '`==` dəyişənə yeni dəyər mənimsədir', en: '`==` gives the variable a new value' },
      { az: '`==` yalnız ədədləri müqayisə edə bilir', en: '`==` can only compare numbers' },
    ],
    explanation: { az: 'ona görə `0 == ""` cavabı `true`-dur. mənimsətmə isə tək `=`-dir.', en: 'that is why `0 == ""` is `true`. giving a value is a single `=`.' },
  },
  {
    kind: 'choice', id: 'k-dynamic', idea: 'variables',
    question: { az: 'dynamic typing nə deməkdir?', en: 'what does dynamic typing mean?' },
    options: [
      { az: 'tip dəyişənin yox, içindəki dəyərindir', en: 'the type belongs to the value, not to the variable' },
      { az: 'tipi dəyişənin yanında özümüz yazırıq', en: 'we write the type next to the variable ourselves' },
      { az: 'dildə tip yoxdur, hər şey mətndir', en: 'there are no types, everything is text' },
    ],
    explanation: { az: 'tiplər var: `number`, `string` və başqaları. `typeof` onu göstərir.', en: 'there are types: `number`, `string` and others. `typeof` shows them.' },
  },
  {
    kind: 'choice', id: 'k-map-filter', idea: 'arrays',
    question: { az: '`map` ilə `filter` nə ilə fərqlənir?', en: 'how do `map` and `filter` differ?' },
    options: [
      { az: '`map` hər elementi çevirir, `filter` seçir', en: '`map` turns each item into something, `filter` picks' },
      { az: '`map` array-i özündə dəyişir, `filter` surətini', en: '`map` changes the array itself, `filter` a copy' },
      { az: '`map` obyektlər üçündür, `filter` ədədlər üçün', en: '`map` is for objects, `filter` is for numbers' },
    ],
    explanation: { az: 'LINQ-də `Select` və `Where`. ikisi də yeni array qaytarır.', en: 'in LINQ they are `Select` and `Where`. both return a new array.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'JavaScript brauzerin dilidir. C#-a oxşayır, amma tipləri yoxlayan compiler yoxdur: səhvləri özün gözləməlisən.',
    en: 'JavaScript is the language of the browser. it looks like C#, but no compiler checks the types: you have to watch out yourself.',
  },
  opening,
  parts: [whereItRuns, variables, converting, nothing, functions, objectsAndArrays],
  mistakes: [
    {
      title: { az: 'ədədləri `sort()` ilə düzmək', en: 'putting numbers in order with `sort()`' },
      wrong: js('const prices = [10, 9, 2];\nprices.sort();\nconsole.log(prices);', '[ 10, 2, 9 ]'),
      right: js('const prices = [10, 9, 2];\nprices.sort((a, b) => a - b);\nconsole.log(prices);', '[ 2, 9, 10 ]'),
      why: {
        az: '`sort()` elementləri mətn kimi müqayisə edir, `"10"` isə `"2"`-dən əvvəl gəlir, çünki `1` simvolu `2`-dən əvvəldir. qaydanı özün ver: `a - b` mənfidirsə, `a` əvvəl gəlir. `sort` yeni array yaratmır, bu array-in özünü dəyişir.',
        en: '`sort()` compares the items as text, and `"10"` comes before `"2"` because the character `1` comes before `2`. give it the rule yourself: when `a - b` is negative, `a` goes first. `sort` makes no new array, it changes this one.',
      },
    },
    {
      title: { az: '`{ }` açıb `return`-ü unutmaq', en: 'opening `{ }` and forgetting `return`' },
      wrong: js('const prices = [2, 5];\nconst double = prices.map((p) => {\n  p * 2;\n});\nconsole.log(double);', '[ undefined, undefined ]'),
      right: js('const prices = [2, 5];\nconst double = prices.map((p) => {\n  return p * 2;\n});\nconsole.log(double);', '[ 4, 10 ]'),
      why: {
        az: 'hesab aparıldı, amma cavab geri verilmədi, ona görə hər yerdə `undefined` var. bir sətirlik iş üçün `{ }` açma: `(p) => p * 2`.',
        en: 'it calculated, but gave nothing back, so there is `undefined` everywhere. for a one-line job don’t open `{ }` at all: `(p) => p * 2`.',
      },
    },
    {
      title: { az: '`if`-in içində tək `=`', en: 'a single `=` inside an `if`' },
      wrong: js('let guests = 0;\nif (guests = 4) {\n  console.log("full: " + guests);\n}', 'full: 4'),
      right: js('let guests = 0;\nif (guests === 4) {\n  console.log("full: " + guests);\n}\nconsole.log("guests: " + guests);', 'guests: 0'),
      why: {
        az: '`=` müqayisə etmir, `guests`-ə 4 yazır. 4 truthy-dir, ona görə `if` işə düşür. C# belə kodu compile etmir, çünki şərt `bool` olmalıdır. JavaScript isə qəbul edir.',
        en: '`=` does not compare, it writes a 4 into `guests`. 4 is truthy, so the `if` goes ahead. C# does not compile this, because a condition has to be a `bool`. JavaScript takes it.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`const` yaz, dəyər dəyişəcəksə `let`, `var` yazma', en: 'write `const`, or `let` if the value will change, and never `var`' },
      { az: 'tip dəyərindir: `typeof` göstərir, hər ədəd `number`-dir', en: 'the type belongs to the value: `typeof` shows it, and every number is a `number`' },
      { az: '`"2" + 3` cavabı `"23"`-dür, əvvəl `Number(...)` ilə çevir', en: '`"2" + 3` is `"23"`, so convert with `Number(...)` first' },
      { az: 'həmişə `===` və `!==`', en: 'always `===` and `!==`' },
      { az: 'falsy: `false`, `0`, `""`, `null`, `undefined`, `NaN`. boş array falsy deyil', en: 'falsy: `false`, `0`, `""`, `null`, `undefined`, `NaN`. an empty array is not' },
      { az: 'olmayan property, element və ya arqument xəta yox, `undefined` verir', en: 'a missing property, item or argument gives `undefined` and no error' },
      { az: '`filter` = `Where`, `map` = `Select`, `push` = `Add`, `length` = `Count`', en: '`filter` = `Where`, `map` = `Select`, `push` = `Add`, `length` = `Count`' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: 'soldakı C#-dır. sağda onun JavaScript-dəki qohumunu tap.', en: 'the left side is C#. find its JavaScript relative on the right.' },
    pairs: [
      [same('`WriteLine(x)`'), same('`console.log`')],
      [same('`list.Where`'), same('`list.filter`')],
      [same('`list.Select`'), same('`list.map`')],
      [same('`list.Add(x)`'), same('`list.push(x)`')],
      [same('`list.Count`'), same('`list.length`')],
      [same('`int.Parse(x)`'), same('`Number(x)`')],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'MDN: grammar and types', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types' },
    { title: 'MDN: data types and dynamic typing', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures' },
    { title: 'MDN: equality, == and ===', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness' },
    { title: 'MDN: falsy', url: 'https://developer.mozilla.org/en-US/docs/Glossary/Falsy' },
    { title: 'MDN: functions', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions' },
    { title: 'MDN: Array.sort()', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort' },
  ],
}
