import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import { ArithmeticPart } from './ArithmeticPart'
import { OpeningScene } from './OpeningScene'
import {
  Added, AskedLess, AskedNo, AskedYes, Assigned, Doubled, Flipped, LeftDecides, LeftToRight,
  PlusFirst, RightNeeded, TimesFirst, WroteDown, WroteNew, WroteOld,
} from './pictures'
import { mainIdea } from './text'

// Code that src/engine runs, so nobody types the output by hand.
const run = (code: string) => ({ language: 'csharp', code, prints: 'engine' }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const assignment: Part = {
  title: { az: 'dəyişənə dəyər qoymaq', en: 'assignment' },
  paragraphs: [
    {
      az: '`=` “bərabərdir” demək deyil. o deyir: sağdakını hesabla, soldakı dəyişənə qoy. dəyişəni üstündə adı yazılmış banka kimi təsəvvür et.',
      en: '`=` does not mean “equal”. it says: work out the right side and put it into the variable on the left. think of a variable as a jar with its name on the lid.',
    },
    {
      az: '`tea += 3` isə `tea = tea + 3` yazmağın qısa yoludur: köhnə dəyəri götür, üstünə 3 gəl, yerinə qoy. `-=`, `*=`, `/=` və `%=` də eyni qaydada işləyir.',
      en: '`tea += 3` is short for `tea = tea + 3`: take the old value, add 3, put it back. `-=`, `*=`, `/=` and `%=` work the same way.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'bankaya nə edək?', en: 'what should we do to the jar?' },
  choices: [
    {
      label: same('`tea = 8`'),
      mood: 'calm',
      says: { az: 'köhnəsini tökdüm, 8 qoydum.', en: 'i threw out the old one and put in 8.' },
      example: run('int tea = 5;\ntea = 8;\nConsole.WriteLine(tea);'),
      meaning: {
        az: '`=` köhnə dəyəri silir. bir dəyişən eyni anda yalnız bir dəyər saxlayır.',
        en: '`=` replaces the old value. a variable only holds one value at a time.',
      },
      Picture: Assigned,
    },
    {
      label: same('`tea += 3`'),
      mood: 'happy',
      says: { az: '8 var idi, 3 də gəldi!', en: 'there were 8, and here come 3 more!' },
      example: run('int tea = 8;\ntea += 3;\nConsole.WriteLine(tea);'),
      meaning: {
        az: '`+=` əvvəlcə köhnə dəyəri oxuyur, sonra onu böyüdüb yerinə qoyur.',
        en: '`+=` reads the old value first, then makes it bigger and puts it back.',
      },
      Picture: Added,
    },
    {
      label: same('`tea *= 2`'),
      mood: 'shocked',
      says: { az: 'bir anda iki dəfə çoxaldı?!', en: 'it doubled just like that?!' },
      example: run('int tea = 8;\ntea *= 2;\nConsole.WriteLine(tea);'),
      meaning: {
        az: '`tea *= 2` elə `tea = tea * 2` deməkdir.',
        en: '`tea *= 2` is the same as `tea = tea * 2`.',
      },
      Picture: Doubled,
    },
  ],
}

const increment: Part = {
  title: { az: '`++` və `--`', en: '`++` and `--`' },
  paragraphs: [
    {
      az: 'burada iki iş baş verir: həm dəyişənin özü dəyişir, həm də ifadə sənə bir dəyər verir. `a++` da, `++a` da `a` dəyişənini 1 artırır.',
      en: 'two separate things happen here: the variable changes, and a value is handed over. `a++` and `++a` both make `a` bigger by 1.',
    },
    {
      az: 'fərq verdikləri dəyərdədir: `a++` köhnəsini verir, `++a` təzəsini. nərgiz hər iki halda stəkanı qoyur, sonra dəftərə yazır: birində yadında qalan köhnə sayı, o birində təzə sayı.',
      en: 'the difference is the value they hand over: `a++` gives the old one, `++a` gives the new one. nərgiz adds the glass and then writes in both cases: once the old number, kept in memory, and once the new number.',
    },
    {
      az: '`a++;` və ya `++a;` sətirdə təkdirsə, fərq yoxdur: verilən dəyəri heç kim götürmür. `--` də belədir, sadəcə 1 azaldır.',
      en: 'when `a++;` or `++a;` stands alone on a line, there is no difference: nobody takes the value. `--` does the same, but goes down by 1.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz hansı sayı yazsın?', en: 'which number should nərgiz write down?' },
  choices: [
    {
      label: same('`glasses++`'),
      mood: 'calm',
      says: { az: 'stəkanı qoydum, amma köhnə sayı yazdım.', en: 'added a glass, but wrote the old number.' },
      example: run('int glasses = 5;\nint written = glasses++;\nConsole.WriteLine(written);\nConsole.WriteLine(glasses);'),
      meaning: {
        az: '`glasses++` köhnə dəyəri, yəni 5-i verir. amma `glasses` özü artıq 6-dır.',
        en: '`glasses++` hands over the old value, 5. but `glasses` itself is already 6.',
      },
      Picture: WroteOld,
    },
    {
      label: same('`++glasses`'),
      mood: 'happy',
      says: { az: 'stəkanı qoydum, təzə sayı yazdım.', en: 'added a glass and wrote the new number.' },
      example: run('int glasses = 5;\nint written = ++glasses;\nConsole.WriteLine(written);\nConsole.WriteLine(glasses);'),
      meaning: {
        az: '`++glasses` əvvəlcə artırır, sonra təzə dəyəri verir. ikisi də 6 olur.',
        en: '`++glasses` adds first and then hands over the new value. both are 6.',
      },
      Picture: WroteNew,
    },
    {
      label: same('`glasses--`'),
      mood: 'shocked',
      says: { az: 'biri sındı, amma köhnə sayı yazdım.', en: 'one broke, but i wrote the old number.' },
      example: run('int glasses = 5;\nint written = glasses--;\nConsole.WriteLine(written);\nConsole.WriteLine(glasses);'),
      meaning: {
        az: '`glasses--` da köhnə dəyəri, yəni 5-i verir. `glasses` özü isə artıq 4-dür.',
        en: '`glasses--` hands over the old value too, 5. but `glasses` itself is already 4.',
      },
      Picture: WroteDown,
    },
  ],
}

const comparison: Part = {
  title: { az: 'müqayisə', en: 'comparison' },
  paragraphs: [
    {
      az: 'tək `=` dəyər qoyur, qoşa `==` isə soruşur: bunlar eynidir? `!=`, `<`, `>`, `<=` və `>=` də belə suallardır.',
      en: 'one `=` puts a value in, two `==` ask a question: are these the same? `!=`, `<`, `>`, `<=` and `>=` are questions too.',
    },
    {
      az: 'cavab həmişə `bool` olur: ya `true`, ya `false`. bir xırdalıq da var: kodda `true` yazırsan, amma ekrana böyük hərflə `True` çıxır.',
      en: 'the answer is always a `bool`: `true` or `false`. one small thing: you write `true` in code, but it gets printed as `True`.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran 7 yaşlı şahidi sorğulayır. nə soruşsun?', en: 'kamran is questioning a witness who is 7. what should he ask?' },
  choices: [
    {
      label: same('`age == 7`'),
      mood: 'smug',
      says: { az: 'yaşın 7-dir? bildim!', en: 'are you 7? i knew it!' },
      example: run('int age = 7;\nConsole.WriteLine(age == 7);'),
      meaning: { az: '`==` iki tərəf eynidirsə, `true` verir.', en: '`==` gives `true` when both sides are the same.' },
      Picture: AskedYes,
    },
    {
      label: same('`age != 7`'),
      mood: 'shocked',
      says: { az: 'yaşın 7 deyil? necə yəni yox?', en: 'you are not 7? what do you mean, no?' },
      example: run('int age = 7;\nConsole.WriteLine(age != 7);'),
      meaning: {
        az: '`!=` “fərqlidir?” soruşur. burada fərq yoxdur, ona görə cavab `false`.',
        en: '`!=` asks “are they different?”. they are not, so the answer is `false`.',
      },
      Picture: AskedNo,
    },
    {
      label: same('`age <= 7`'),
      mood: 'calm',
      says: { az: '7, ya da ondan kiçik?', en: '7, or younger than that?' },
      example: run('int age = 7;\nConsole.WriteLine(age <= 7);\nConsole.WriteLine(age < 7);'),
      meaning: {
        az: '`<=` bərabər olanda da `true` verir, `<` isə yox.',
        en: '`<=` also gives `true` when both are equal, and `<` does not.',
      },
      Picture: AskedLess,
    },
  ],
}

const logical: Part = {
  title: { az: 'və, və ya, yox', en: 'and, or, not' },
  paragraphs: [
    {
      az: '`&&` hər iki tərəfin `true` olmasını istəyir, `||` üçün biri bəsdir, `!` isə cavabı tərsinə çevirir.',
      en: '`&&` wants both sides to be `true`, `||` is happy with one, and `!` flips the answer.',
    },
    {
      az: 'C# əvvəlcə sola baxır. cavab artıq bəllidirsə, sağ tərəfi heç işlətmir. buna short-circuit deyilir. sağda `++` varsa, o da işləmir.',
      en: 'C# looks at the left side first. if that already settles it, the right side never runs. this is called short-circuit. if there is a `++` on the right, it does not run either.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'qaynar su yoxdur. lalə nə yoxlasın?', en: 'there is no hot water. what should lalə check?' },
  choices: [
    {
      label: same('`water > 0 && sugar++ < 9`'),
      mood: 'calm',
      says: { az: 'su yoxdur. qəndə baxmağa dəyməz.', en: 'no water. no point in checking the sugar.' },
      example: run('int water = 0;\nint sugar = 3;\nbool tea = water > 0 && sugar++ < 9;\nConsole.WriteLine(tea);\nConsole.WriteLine(sugar);'),
      meaning: {
        az: 'sol tərəf `false`-dur, deməli `&&` artıq `true` ola bilməz. sağ tərəf işləmir, `sugar` 3 qalır.',
        en: 'the left side is `false`, so `&&` can never be `true` anymore. the right side does not run and `sugar` stays 3.',
      },
      Picture: LeftDecides,
    },
    {
      label: same('`water > 0 || sugar++ < 9`'),
      mood: 'happy',
      says: { az: 'su yoxdur. qənd 9-dan azdır, birini də qoydum!', en: "no water. fewer than 9 sugar cubes, and i added one!" },
      example: run('int water = 0;\nint sugar = 3;\nbool snack = water > 0 || sugar++ < 9;\nConsole.WriteLine(snack);\nConsole.WriteLine(sugar);'),
      meaning: {
        az: '`||` üçün sol tərəf bəs etmədi, ona görə sağ tərəf də işləyir. `sugar` 4 olur.',
        en: 'the left side was not enough for `||`, so the right side runs too. `sugar` becomes 4.',
      },
      Picture: RightNeeded,
    },
    {
      label: same('`!open`'),
      mood: 'shocked',
      says: { az: 'açıq deyilik? yəni bağlıyıq!', en: 'not open? so we are closed!' },
      example: run('bool open = false;\nConsole.WriteLine(!open);'),
      meaning: { az: '`!` cavabı tərsinə çevirir: `false`-dan `true` alınır.', en: '`!` flips the answer: `false` becomes `true`.' },
      Picture: Flipped,
    },
  ],
}

const precedence: Part = {
  title: { az: 'əvvəl nə hesablanır', en: 'what happens first' },
  paragraphs: [
    {
      az: 'C# sadəcə soldan sağa hesablamır. növbə belədir: `++` `--` `!`, sonra `*` `/` `%`, sonra `+` `-`, sonra müqayisələr, sonra `&&`, sonra `||`, lap axırda `=`.',
      en: "C# doesn't simply go from left to right. the order is: `++` `--` `!`, then `*` `/` `%`, then `+` `-`, then comparisons, then `&&`, then `||`, and `=` at the very end.",
    },
    {
      az: 'eyni gücdə olanlar soldan sağa gedir. `=` isə sağdan sola gedir: `a = b = 3` əvvəl `b`-yə, sonra `a`-ya 3 qoyur. mötərizə hamısını qabaqlayır. növbəni xatırlamırsan? mötərizə qoy, kodu oxumaq da asanlaşar.',
      en: "operators of the same strength go from left to right. but `=` goes from right to left: `a = b = 3` puts 3 into `b` first, and then into `a`. parentheses jump ahead of all of them. can't remember the order? use parentheses, it's easier to read too.",
    },
  ],
  who: 'samo',
  tryIt: { az: 'növbədə kim birinci olsun?', en: 'who goes first in the queue?' },
  choices: [
    {
      label: same('`2 + 3 * 4`'),
      mood: 'smug',
      says: { az: 'vurma növbəsiz keçir.', en: 'multiplication skips the queue.' },
      example: run('Console.WriteLine(2 + 3 * 4);'),
      meaning: { az: 'əvvəl `3 * 4`, sonra üstünə 2 gəlir: 14.', en: 'first `3 * 4`, then 2 is added: 14.' },
      Picture: TimesFirst,
    },
    {
      label: same('`(2 + 3) * 4`'),
      mood: 'furious',
      says: { az: 'mötərizə də hamıdan qabağa keçdi!', en: 'and the parentheses skip everybody!' },
      example: run('Console.WriteLine((2 + 3) * 4);'),
      meaning: { az: 'mötərizənin içi birinci hesablanır: `5 * 4`, yəni 20.', en: 'the inside of the parentheses goes first: `5 * 4`, so 20.' },
      Picture: PlusFirst,
    },
    {
      label: same('`9 - 3 - 2`'),
      mood: 'calm',
      says: { az: 'ikisi də eyni gücdədir. soldan başla.', en: 'both are equally strong. start on the left.' },
      example: run('Console.WriteLine(9 - 3 - 2);'),
      meaning: { az: 'soldan sağa: `9 - 3`, sonra `6 - 2`, yəni 4.', en: 'left to right: `9 - 3`, then `6 - 2`, so 4.' },
      Picture: LeftToRight,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'division', idea: 'division', beliefIdea: 'arithmetic',
    example: run('int cakes = 14;\nint tables = 4;\nConsole.WriteLine(cakes / tables);\nConsole.WriteLine(cakes % tables);'),
    explanation: {
      az: 'iki `int` bölünəndə cavab da `int`-dir: `14 / 4` 3 verir. qalanı isə `%` verir: 2.',
      en: 'two `int` values give an `int`: `14 / 4` is 3. what is left over comes from `%`: 2.',
    },
  },
  {
    kind: 'choice', id: 'equals', idea: 'assignment',
    question: { az: '`x = 5` və `x == 5` arasında fərq nədir?', en: 'what is the difference between `x = 5` and `x == 5`?' },
    options: [
      { az: 'birincisi 5-i `x`-ə qoyur, ikincisi `x`-in 5 olub-olmadığını soruşur', en: 'the first one puts 5 into `x`, the second one asks if `x` is 5' },
      { az: 'birincisi `x`-in 5 olub-olmadığını soruşur, ikincisi 5-i `x`-ə qoyur', en: 'the first one asks if `x` is 5, the second one puts 5 into `x`' },
      { az: 'fərq yoxdur, ikisi də soruşur', en: 'there is none, both ask a question' },
      { az: 'fərq yoxdur, ikisi də 5-i `x`-ə qoyur', en: 'there is none, both put 5 into `x`' },
    ],
    explanation: {
      az: 'tək `=` dəyişənə dəyər qoyur. qoşa `==` müqayisə edir və cavabı `bool` olur.',
      en: 'one `=` assigns a value. two `==` compare, and the answer is a `bool`.',
    },
  },
  {
    kind: 'output', id: 'compound', idea: 'assignment', beliefIdea: 'assignment',
    example: run('int x = 4;\nx += 6;\nx -= 3;\nConsole.WriteLine(x);'),
    explanation: {
      az: '`+=` və `-=` köhnə dəyərdən başlayır: 4, sonra 10, sonra 7.',
      en: '`+=` and `-=` start from the old value: 4, then 10, then 7.',
    },
  },
  {
    kind: 'output', id: 'post', idea: 'increment', beliefIdea: 'increment',
    example: run('int a = 3;\nint b = a++;\nConsole.WriteLine(a);\nConsole.WriteLine(b);'),
    explanation: {
      az: '`a++` köhnə dəyəri, 3-ü verir. `a` özü isə 4 olur.',
      en: '`a++` hands over the old value, 3. `a` itself becomes 4.',
    },
  },
  {
    kind: 'output', id: 'pre', idea: 'increment', beliefIdea: 'increment',
    example: run('int a = 8;\nint b = --a;\nb += a;\nConsole.WriteLine(a);\nConsole.WriteLine(b);'),
    explanation: {
      az: '`--a` əvvəlcə azaldır, sonra təzə dəyəri verir: ikisi də 7. sonra `b`-nin üstünə 7 də gəlirik.',
      en: '`--a` goes down first and then hands over the new value: both are 7. then another 7 is added to `b`.',
    },
  },
  {
    kind: 'output', id: 'short-circuit', idea: 'logical', beliefIdea: 'logical',
    example: run('int a = 9;\nint b = 1;\nbool c = a > 5 || b++ > 5;\nConsole.WriteLine(c);\nConsole.WriteLine(b);'),
    explanation: {
      az: 'sol tərəf artıq `true`-dur, `||` üçün bu bəsdir. ona görə `b++` heç işləmir və `b` 1 qalır.',
      en: 'the left side is already `true`, and that is enough for `||`. so `b++` never runs and `b` stays 1.',
    },
  },
  {
    kind: 'choice', id: 'and-or', idea: 'logical',
    question: {
      az: 'qapı yalnız mətbəx açıq, masa da boş olanda açılır. hansı sətir düzdür?',
      en: 'the door only opens if the kitchen is open and a table is free. which line is right?',
    },
    options: [
      same('`bool door = kitchenOpen && tableFree;`'),
      same('`bool door = kitchenOpen || tableFree;`'),
      same('`bool door = kitchenOpen && !tableFree;`'),
      same('`bool door = !kitchenOpen || tableFree;`'),
    ],
    explanation: {
      az: '`&&` yalnız hər iki tərəf `true` olanda `true` verir. `||` isə biri ilə də razılaşar.',
      en: '`&&` only gives `true` when both sides are `true`. `||` would be happy with just one.',
    },
  },
  {
    kind: 'output', id: 'order', idea: 'precedence', beliefIdea: 'precedence',
    example: run('int a = 10 - 2 * 3;\nint b = (10 - 2) * 3;\nConsole.WriteLine(a);\nConsole.WriteLine(b);'),
    explanation: {
      az: 'birincidə vurma qabağa keçir: `10 - 6`. ikincidə isə mötərizə: `8 * 3`.',
      en: 'in the first line multiplication goes first: `10 - 6`. in the second one the parentheses do: `8 * 3`.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-operator', idea: 'words',
    question: { az: '`a + 5` yazılıb. operator hansıdır, operand hansıdır?', en: 'it says `a + 5`. what is the operator and what are the operands?' },
    options: [
      { az: '`+` operatordur, `a` və `5` operandlardır', en: '`+` is the operator, `a` and `5` are the operands' },
      { az: '`a` operatordur, `+` və `5` operandlardır', en: '`a` is the operator, `+` and `5` are the operands' },
      { az: '`a` və `5` operatorlardır, `+` operanddır', en: '`a` and `5` are the operators, `+` is the operand' },
    ],
    explanation: { az: 'operator işi görən işarədir. operandlar onun üzərində işlədiyi dəyərlərdir.', en: 'the operator is the sign that does the job. the operands are the values it works on.' },
  },
  {
    kind: 'choice', id: 'k-pre-post', idea: 'increment',
    question: { az: '`a++` ilə `++a` arasında fərq nədir?', en: 'what is the difference between `a++` and `++a`?' },
    options: [
      { az: 'ikisi də `a`-nı 1 artırır, amma `a++` köhnə, `++a` təzə dəyəri verir', en: 'both make `a` bigger by 1, but `a++` hands over the old value and `++a` the new one' },
      { az: 'ikisi də `a`-nı 1 artırır, amma `a++` təzə, `++a` köhnə dəyəri verir', en: 'both make `a` bigger by 1, but `a++` hands over the new value and `++a` the old one' },
      { az: 'yalnız `++a` dəyişənin özünü dəyişir', en: 'only `++a` changes the variable itself' },
    ],
    explanation: { az: 'dəyişən hər iki halda dəyişir. fərq ifadənin verdiyi dəyərdədir.', en: 'the variable changes in both cases. the difference is the value that is handed over.' },
  },
  {
    kind: 'choice', id: 'k-alone', idea: 'increment',
    question: { az: '`a++;` və ya `++a;` sətirdə təkdirsə, nəticə fərqlənir?', en: 'when `a++;` or `++a;` stands alone on a line, is the result different?' },
    options: [
      { az: 'yox, ikisində də `a` 1 artır', en: 'no, `a` gets 1 bigger in both' },
      { az: 'hə, `a++;` tək olanda heç nə etmir', en: 'yes, `a++;` does nothing when it stands alone' },
      { az: 'hə, `++a;` `a`-nı 2 artırır', en: 'yes, `++a;` makes `a` 2 bigger' },
    ],
    explanation: { az: 'verilən dəyəri heç kim götürmür, ona görə fərq görünmür.', en: 'nobody takes the value that is handed over, so you never see a difference.' },
  },
  {
    kind: 'choice', id: 'k-equals', idea: 'assignment',
    question: { az: '`==` operatorunun nəticəsi hansı tipdədir?', en: 'what type is the result of `==`?' },
    options: [
      { az: '`bool`: ya `true`, ya `false`', en: '`bool`: `true` or `false`' },
      { az: '`int`: ya 1, ya 0', en: '`int`: 1 or 0' },
      { az: 'nəticəsi yoxdur, sadəcə dəyişənə dəyər qoyur', en: 'it has no result, it just assigns a value' },
    ],
    explanation: { az: '`==` sualdır, cavabı da `bool` olur. dəyər qoyan tək `=`-dir.', en: '`==` is a question, and its answer is a `bool`. the one that assigns is a single `=`.' },
  },
  {
    kind: 'choice', id: 'k-division', idea: 'division',
    question: { az: '`10 / 4` nə verir və niyə?', en: 'what does `10 / 4` give, and why?' },
    options: [
      { az: '2, çünki hər iki tərəf `int`-dir', en: '2, because both sides are `int`' },
      { az: '2.5, çünki bölmə həmişə dəqiqdir', en: '2.5, because division is always exact' },
      { az: '3, çünki nəticə yuvarlaqlaşdırılır', en: '3, because the result is rounded' },
    ],
    explanation: { az: 'nöqtədən sonrası atılır. yuvarlaqlaşdırma yoxdur.', en: 'everything after the point is dropped. nothing is rounded.' },
  },
  {
    kind: 'choice', id: 'k-remainder', idea: 'division',
    question: { az: '`%` nə edir?', en: 'what does `%` do?' },
    options: [
      { az: 'bölmədən qalanı verir', en: 'it gives what is left over after dividing' },
      { az: 'faizi hesablayır', en: 'it calculates a percentage' },
      { az: 'bölmənin nəticəsini verir', en: 'it gives the result of the division' },
    ],
    explanation: { az: 'məsələn, `11 % 4` 3 verir: 11-in içində 4 iki dəfə var, 3 qalır.', en: 'for example, `11 % 4` is 3: 4 fits into 11 twice, and 3 is left.' },
  },
  {
    kind: 'choice', id: 'k-compound', idea: 'assignment',
    question: { az: '`x += 3` nə deməkdir?', en: 'what does `x += 3` mean?' },
    options: [same('`x = x + 3`'), same('`x = 3`'), same('`x = 3 + 3`')],
    explanation: { az: 'köhnə dəyəri götürür, üstünə 3 gəlir, yerinə qoyur.', en: 'it takes the old value, adds 3 and puts it back.' },
  },
  {
    kind: 'choice', id: 'k-skip', idea: 'logical',
    question: { az: '`&&` və `||` sağ tərəfi nə vaxt işlətmir?', en: 'when do `&&` and `||` skip the right side?' },
    options: [
      { az: '`&&`: sol `false` olanda. `||`: sol `true` olanda', en: '`&&`: when the left is `false`. `||`: when the left is `true`' },
      { az: '`&&`: sol `true` olanda. `||`: sol `false` olanda', en: '`&&`: when the left is `true`. `||`: when the left is `false`' },
      { az: 'heç vaxt, sağ tərəf həmişə işləyir', en: 'never, the right side always runs' },
    ],
    explanation: { az: 'cavab artıq bəllidirsə, sağa baxmağa ehtiyac yoxdur. adı short-circuit-dir.', en: 'when the answer is already settled, there is no need to look right. it is called short-circuit.' },
  },
  {
    kind: 'choice', id: 'k-precedence', idea: 'precedence',
    question: { az: '`2 + 3 * 4` nə verir və niyə?', en: 'what does `2 + 3 * 4` give, and why?' },
    options: [
      { az: '14, çünki `*` `+`-dan əvvəl hesablanır', en: '14, because `*` is calculated before `+`' },
      { az: '20, çünki C# soldan sağa gedir', en: '20, because C# goes from left to right' },
      { az: '24, çünki hamısı vurulur', en: '24, because everything is multiplied' },
    ],
    explanation: { az: 'əvvəl `3 * 4`, sonra üstünə 2 gəlir.', en: 'first `3 * 4`, then 2 is added.' },
  },
  {
    kind: 'output', id: 'k-same', idea: 'increment', beliefIdea: 'increment',
    example: run('int a = 5;\na = a++;\nConsole.WriteLine(a);'),
    explanation: {
      az: '`a++` köhnə 5-i verir və `a`-nı 6 edir. sonra `=` həmin 5-i `a`-ya geri qoyur. belə kod yazma, sadəcə `a++;` yaz.',
      en: '`a++` hands over the old 5 and makes `a` 6. then `=` puts that 5 back into `a`. never write this, just write `a++;`.',
    },
  },
]

export const lesson: Lesson = {
  mainIdea,
  opening: OpeningScene,
  parts: [ArithmeticPart, assignment, increment, comparison, logical, precedence],
  mistakes: [
    {
      title: { az: 'orta qiymət düz çıxmır', en: 'the average comes out wrong' },
      wrong: { language: 'csharp', code: 'int tea = 7;\nint people = 2;\nConsole.WriteLine(tea / people);', prints: '3' },
      right: { language: 'csharp', code: 'double tea = 7;\nint people = 2;\nConsole.WriteLine(tea / people);', prints: '3.5' },
      why: {
        az: 'iki `int` bölünəndə kəsr hissəsi atılır. kəsr lazımdırsa, heç olmasa bir tərəf `double` olmalıdır.',
        en: 'dividing two `int` values drops the fraction. if you need it, at least one side has to be a `double`.',
      },
    },
    {
      title: { az: '`==` yerinə `=` yazmaq', en: 'writing `=` instead of `==`' },
      wrong: { language: 'csharp', code: 'int age = 7;\nbool isSeven = age = 7;', prints: "error CS0029: Cannot implicitly convert type 'int' to 'bool'" },
      right: { language: 'csharp', code: 'int age = 7;\nbool isSeven = age == 7;\nConsole.WriteLine(isSeven);', prints: 'True' },
      why: {
        az: 'tək `=` sual vermir, 7-ni `age`-ə qoyur və 7-ni verir. 7 isə `bool` deyil, ona görə C# kodu işə salmır.',
        en: 'a single `=` does not ask anything. it puts 7 into `age` and hands over 7, and 7 is not a `bool`. so C# refuses to run the code.',
      },
    },
    {
      title: { az: 'mötərizəni unutmaq', en: 'forgetting the parentheses' },
      wrong: { language: 'csharp', code: 'int a = 4;\nint b = 8;\nConsole.WriteLine(a + b / 2);', prints: '8' },
      right: { language: 'csharp', code: 'int a = 4;\nint b = 8;\nConsole.WriteLine((a + b) / 2);', prints: '6' },
      why: {
        az: 'bölmə toplamadan əvvəl hesablanır. ona görə birincidə yalnız `b` ikiyə bölünür.',
        en: 'division is calculated before addition. so in the first version only `b` is divided by two.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`int / int` yenə `int` verir, qalanı `%` ilə tapırsan', en: '`int / int` gives an `int`, and `%` gives what is left over' },
      { az: '`=` dəyər qoyur, `==` soruşur', en: '`=` puts a value in, `==` asks a question' },
      { az: '`x += 3` elə `x = x + 3` deməkdir', en: '`x += 3` means `x = x + 3`' },
      { az: '`a++` köhnə dəyəri verir, `++a` təzəsini, `a` isə hər ikisində dəyişir', en: '`a++` hands over the old value, `++a` the new one, and `a` changes in both' },
      { az: 'cavab sol tərəfdən bəllidirsə, `&&` və `||` sağ tərəfi işlətmir', en: 'when the left side settles it, `&&` and `||` skip the right side' },
      { az: 'növbə: `++ -- !`, `* / %`, `+ -`, müqayisə, `&&`, `||`, `=`. şübhən varsa, mötərizə qoy', en: 'the order: `++ -- !`, `* / %`, `+ -`, comparisons, `&&`, `||`, `=`. when in doubt, use parentheses' },
    ],
  },
  game: { kind: 'prints', topic: 'operators' },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: C# operators and expressions', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/' },
  ],
}
