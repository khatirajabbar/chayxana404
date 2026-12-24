import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  AllGrow, Alphabet, AnyAndAll, AskedByLambda, AskedByName, AskedForThree, BiggestGroup, ByDrink, ByLength, Chained, CheapStay,
  FrozenCopy, LongestOne, LookedTwice, NoArrow, NobodyFits, OnlyAnswers, PriceProps, SawTheNewOne, ShortFirst, StayThenGrow,
  StillAsleep, SumAndAverage, ZeroInstead,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const four = 'int[] prices = { 2, 5, 3, 8 };\n'

const lambda: Part = {
  title: { az: 'lambda: adsız balaca method', en: 'lambda: a small method without a name' },
  paragraphs: [
    {
      az: 'LINQ .NET-in hazır method-larıdır: `Count`, `Where`, `OrderBy`… onları array-də də, `List`-də də çağırırsan. dövrü sən yazmırsan, yalnız sualını verirsən: “3-dən böyük neçə qiymət var?”.',
      en: 'LINQ is a set of ready-made methods in .NET: `Count`, `Where`, `OrderBy`… you call them on an array or on a `List`. you don’t write the loop, you only ask your question: “how many prices are bigger than 3?”.',
    },
    {
      az: 'sual özü də method-dur: qiyməti alır, `true` və ya `false` qaytarır. bir sətirlik iş üçün ad fikirləşməyə dəyməz, ona görə lambda yazılır: `p => p > 3`. solda parametr, sağda cavab durur. oxunuşu belədir: “`p`-ni götür, `p > 3` cavabını qaytar”.',
      en: 'the question is a method too: it takes a price and returns `true` or `false`. a one-line job is not worth a name, so you write a lambda: `p => p > 3`. the parameter stands on the left, the answer on the right. read it like this: “take `p`, give back `p > 3`”.',
    },
    {
      az: '`p` adını özün seçirsən, tipini yazmırsan: `prices`-in içindəkilər `int`-dir, compiler `p`-nin də `int` olduğunu oradan bilir.',
      en: 'you choose the name `p` yourself, and you don’t write its type: `prices` holds `int`s, so the compiler knows that `p` is an `int` too.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz bu suala uyğun qiymətləri sayır:', en: 'nərgiz counts the prices that fit this question:' },
  choices: [
    {
      label: { az: 'adı olan method', en: 'a method with a name' },
      mood: 'sleepy',
      says: { az: 'bir sual üçün bütöv bir method yazdım…', en: 'a whole method for one question…' },
      example: csharp(four + 'int count = prices.Count(IsBig);\nConsole.WriteLine(count);\n\nbool IsBig(int p)\n{\n    return p > 3;\n}', '2'),
      meaning: {
        az: '`IsBig`-dən sonra mötərizə yoxdur: method-u özümüz çağırmırıq, onu `Count`-a veririk. `Count` onu hər qiymət üçün özü çağırır.',
        en: 'there are no brackets after `IsBig`: we don’t call the method ourselves, we hand it to `Count`. `Count` calls it for every price.',
      },
      Picture: AskedByName,
    },
    {
      label: same('`p => p > 3`'),
      mood: 'happy',
      says: { az: 'eyni sual, bir nəfəsə!', en: 'the same question in one breath!' },
      example: csharp(four + 'int count = prices.Count(p => p > 3);\nConsole.WriteLine(count);', '2'),
      meaning: {
        az: 'lambda `IsBig`-in gördüyü işi görür, amma adı da yoxdur, `return` sözü də. `p` növbə ilə 2, 5, 3 və 8 oldu.',
        en: 'the lambda does the job of `IsBig`, but without a name and without the word `return`. `p` was 2, 5, 3 and 8, one after the other.',
      },
      Picture: AskedByLambda,
    },
    {
      label: same('`p => p == 3`'),
      mood: 'smug',
      says: { az: 'düz üç manatlıq birini tapdım.', en: 'found one that costs exactly three.' },
      example: csharp(four + 'int count = prices.Count(p => p == 3);\nConsole.WriteLine(count);', '1'),
      meaning: {
        az: 'yalnız sual dəyişdi. siyahını gəzən kod `Count`-un içindədir, ona toxunmadıq.',
        en: 'only the question has changed. the code that walks through the list is inside `Count`, and we did not touch it.',
      },
      Picture: AskedForThree,
    },
    {
      label: { az: '`=>` yoxdur', en: 'no `=>`' },
      mood: 'shocked',
      says: { az: '“p” kimdir? belə qonağımız yoxdur!', en: 'who is “p”? we have no such guest!' },
      example: csharp(four + 'int count = prices.Count(p > 3);\nConsole.WriteLine(count);', "error CS0103: The name 'p' does not exist in the current context"),
      meaning: {
        az: '`p`-ni yaradan `p =>` hissəsidir. onsuz compiler `p` adlı hazır dəyişən axtarır və tapmır.',
        en: 'it is the `p =>` that makes `p`. without it the compiler looks for a variable called `p`, and there is none.',
      },
      Picture: NoArrow,
    },
  ],
}

const three = 'int[] prices = { 2, 5, 3 };\n'
const joined = '\nConsole.WriteLine(string.Join(", ", result));'

const whereSelect: Part = {
  title: { az: '`Where` seçir, `Select` çevirir', en: '`Where` picks, `Select` changes' },
  paragraphs: [
    {
      az: '`Where` hər elementə sualını verir və yalnız `true` cavabı olanları saxlayır. elementlər olduğu kimi qalır, sayları isə azala bilər.',
      en: '`Where` puts your question to every element and keeps those with the answer `true`. the elements stay as they are, but there may be fewer of them.',
    },
    {
      az: '`Select` isə heç kimi atmır: hər elementdən yeni bir şey düzəldir. say eyni qalır, dəyər və hətta tip dəyişə bilər.',
      en: '`Select` throws nobody out: it makes something new from every element. the number stays the same, but the value and even the type may change.',
    },
    {
      az: 'hər ikisi yeni nəticə verir, köhnə siyahıya dəymir. onları bir-birinin ardınca da yazmaq olar.',
      en: 'both give you a new result and leave the old list alone. you can also write one after the other.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri qiymət kağızlarının üstünə üfürür. 2, 5, 3:', en: 'xəzri blows on the price tags. 2, 5, 3:' },
  choices: [
    {
      label: same('`Where(p => p <= 3)`'),
      mood: 'happy',
      says: { az: 'bahalı kağız dənizə uçdu!', en: 'the expensive tag flew into the sea!' },
      example: csharp(three + 'var result = prices.Where(p => p <= 3);' + joined, '2, 3'),
      meaning: {
        az: '5 üçün cavab `false` oldu və o, nəticəyə düşmədi. `prices`-in özündə isə hələ də üç qiymət var.',
        en: 'for 5 the answer was `false`, so it is not in the result. `prices` itself still has three prices.',
      },
      Picture: CheapStay,
    },
    {
      label: same('`Select(p => p + 1)`'),
      mood: 'smug',
      says: { az: 'hər qiymətə bir manat da mən əlavə etdim. külək pulu!', en: 'one manat more on everything. wind tax!' },
      example: csharp(three + 'var result = prices.Select(p => p + 1);' + joined, '3, 6, 4'),
      meaning: {
        az: 'üç element girdi, üç element çıxdı. lambda burada sual vermir, yeni dəyəri hesablayır.',
        en: 'three elements went in and three came out. here the lambda asks no question, it works out the new value.',
      },
      Picture: AllGrow,
    },
    {
      label: { az: '`Where`, sonra `Select`', en: '`Where`, then `Select`' },
      mood: 'loving',
      says: { az: 'əvvəl uçururam, qalanlardan pul yığıram!', en: 'first i blow, then i tax the rest!' },
      example: csharp(three + 'var result = prices\n    .Where(p => p <= 3)\n    .Select(p => p + 1);' + joined, '3, 4'),
      meaning: {
        az: '`Select` yalnız `Where`-dən keçənləri görür: 2 və 3. uzun zənciri belə sətir-sətir yazmaq qəbul olunub.',
        en: '`Select` only sees what got through the `Where`: 2 and 3. it is common to write a long chain line by line like this.',
      },
      Picture: StayThenGrow,
    },
    {
      label: same('`Select(p => p <= 3)`'),
      mood: 'shocked',
      says: { az: 'üfürdüm, qiymətlər söz oldu?!', en: 'i blew, and the prices turned into words?!' },
      example: csharp(three + 'var result = prices.Select(p => p <= 3);' + joined, 'True, False, True'),
      meaning: {
        az: '`Select` seçmir. hər qiymətin yerinə sualın cavabını, yəni `bool`-u qoydu. süzmək üçün `Where` lazım idi.',
        en: '`Select` does not pick. it replaced every price with the answer to the question, a `bool`. for picking you need `Where`.',
      },
      Picture: OnlyAnswers,
    },
  ],
}

const suspects = 'int[] prices = { 4, 1, 7 };\n'

const oneAnswer: Part = {
  title: { az: 'bütün siyahıdan bir cavab', en: 'one answer from the whole list' },
  paragraphs: [
    {
      az: 'bəzi method-lar siyahı yox, bircə dəyər verir. `Sum` cəmi, `Average` ortanı, `Count` sayı tapır. `Any` “heç olmasa biri belədir?”, `All` isə “hamısı belədir?” soruşur, cavabları `bool`-dur.',
      en: 'some methods don’t give you a list, but a single value. `Sum` finds the total, `Average` the average, `Count` the number. `Any` asks “is there at least one?”, and `All` asks “are they all like that?”. their answers are `bool`s.',
    },
    {
      az: '`First` uyğun gələn birinci elementi verir. heç biri uyğun gəlmirsə, exception olur. `FirstOrDefault` isə belə halda tipin hazır dəyərini qaytarır: `int` üçün 0, `string` və class-lar üçün `null`.',
      en: '`First` gives you the first element that fits. if none fits, you get an exception. in that case `FirstOrDefault` returns the default value of the type: 0 for `int`, `null` for `string` and classes.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran 4, 1 və 7 manatlıq çekləri sorğu-suala tutur:', en: 'kamran is questioning three receipts, 4, 1 and 7 manat:' },
  choices: [
    {
      label: same('`Sum`, `Average`'),
      mood: 'calm',
      says: { az: 'cəmi on iki. orta hesabla dörd. yazıram.', en: 'twelve together. four on average. noted.' },
      example: csharp(suspects + 'Console.WriteLine(prices.Sum());\nConsole.WriteLine(prices.Average());', '12\n4'),
      meaning: {
        az: 'burada lambda lazım olmadı: ədədlərin özünü topladıq. `Average` cavabı `double` kimi verir, ona görə orta kəsrli də çıxa bilər.',
        en: 'we needed no lambda here, because we added the numbers themselves. `Average` returns a `double`, so the average can have a fraction.',
      },
      Picture: SumAndAverage,
    },
    {
      label: same('`Any`, `All`'),
      mood: 'smug',
      says: { az: 'biri bahadır. deməli, hamısı yox!', en: 'one is expensive. so not all of them are!' },
      example: csharp(suspects + 'Console.WriteLine(prices.Any(p => p > 5));\nConsole.WriteLine(prices.All(p => p > 5));', 'True\nFalse'),
      meaning: {
        az: 'sual eynidir. `Any` üçün 7 bəs etdi, `All` isə elə 4-də dayanıb `false` dedi.',
        en: 'the question is the same. for `Any` the 7 was enough, while `All` stopped at the 4 and said `false`.',
      },
      Picture: AnyAndAll,
    },
    {
      label: same('`First(p => p > 9)`'),
      mood: 'furious',
      says: { az: 'şübhəli yoxdur?! istintaq dayandı!', en: 'no suspect?! the investigation stops!' },
      example: csharp(suspects + 'Console.WriteLine(prices.First(p => p > 9));', 'Unhandled exception. System.InvalidOperationException: Sequence contains no matching element'),
      meaning: {
        az: '“no matching element”, yəni uyğun element yoxdur. mütləq biri olmalıdırsa, `First` düz seçimdir: olmayanda problemi gizlətmir.',
        en: '“no matching element” says it all. if there has to be one, `First` is the right choice: it does not hide the problem.',
      },
      Picture: NobodyFits,
    },
    {
      label: same('`FirstOrDefault`'),
      mood: 'shocked',
      says: { az: 'sıfır manatlıq şübhəli? belə çek yoxdur!', en: 'a suspect worth zero? there is no such receipt!' },
      example: csharp(suspects + 'int found = prices.FirstOrDefault(p => p > 9);\nConsole.WriteLine(found);', '0'),
      meaning: {
        az: 'proqram dayanmadı, amma bu 0 siyahıda olan qiymət deyil, “tapmadım” deməkdir. nəticəni işlətməzdən əvvəl yoxla.',
        en: 'the program did not stop, but this 0 is not a price from the list. it means “nothing found”. check the result before you use it.',
      },
      Picture: ZeroInstead,
    },
  ],
}

const sweets = 'string[] sweets =\n    { "halva", "jam", "baklava" };\n'

const ordering: Part = {
  title: { az: '`OrderBy`: nəyə görə düzək?', en: '`OrderBy`: sort by what?' },
  paragraphs: [
    {
      az: '`OrderBy` elementləri düzür, lambda isə nəyə görə düzəcəyini deyir. `s => s.Length` yazsan, uzunluqları müqayisə edir, `s => s` yazsan, sözlərin özünü, yəni əlifba ilə. `OrderByDescending` böyükdən kiçiyə düzür.',
      en: '`OrderBy` puts the elements in order, and the lambda says by what. with `s => s.Length` it compares the lengths, with `s => s` the words themselves, by the alphabet. `OrderByDescending` goes from big to small.',
    },
    {
      az: 'hər method-un nəticəsinə növbətini qoşa bilərsən: süz, düz, çevir. zəncir yuxarıdan aşağıya bir cümlə kimi oxunur.',
      en: 'you can hang the next method on the result of the last one: pick, sort, change. a chain reads like a sentence, from top to bottom.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə şirniyyatı vitrinə düzür. necə?', en: 'lalə is arranging the sweets. how?' },
  choices: [
    {
      label: same('`s => s.Length`'),
      mood: 'calm',
      says: { az: 'qısa ad qabaqda, uzun ad arxada.', en: 'short names in front, long names behind.' },
      example: csharp(sweets + 'var result = sweets\n    .OrderBy(s => s.Length);' + joined, 'jam, halva, baklava'),
      meaning: {
        az: 'lambda hər söz üçün bir ədəd verdi: 5, 3, 7. `OrderBy` ədədləri düzdü, sözlər də onların ardınca getdi.',
        en: 'the lambda gave a number for every word: 5, 3, 7. `OrderBy` sorted by these numbers, and the words went along.',
      },
      Picture: ShortFirst,
    },
    {
      label: same('`s => s`'),
      mood: 'smug',
      says: { az: 'əlifba ilə. paxlava yenə qabağa keçdi!', en: 'by the alphabet. baklava jumps the queue again!' },
      example: csharp(sweets + 'var result = sweets.OrderBy(s => s);' + joined, 'baklava, halva, jam'),
      meaning: {
        az: '`s => s` “elementin özünə bax” deməkdir. bunu bir az da qısa yazmaq olar: `sweets.Order()`.',
        en: '`s => s` means “look at the element itself”. there is an even shorter way to write that: `sweets.Order()`.',
      },
      Picture: Alphabet,
    },
    {
      label: { az: 'ən uzunu', en: 'the longest one' },
      mood: 'happy',
      says: { az: 'ən uzun ad kimdədir? paxlavada!', en: 'who has the longest name? baklava!' },
      example: csharp(sweets + 'string longest = sweets\n    .OrderByDescending(s => s.Length)\n    .First();\nConsole.WriteLine(longest);', 'baklava'),
      meaning: {
        az: 'böyükdən kiçiyə düzüb birincini götürdük. zəncir `First` ilə bitdi, ona görə nəticə siyahı yox, bir `string`-dir.',
        en: 'we sorted from big to small and took the first one. the chain ends with `First`, so the result is one `string` and not a list.',
      },
      Picture: LongestOne,
    },
    {
      label: { az: 'üç halqalı zəncir', en: 'a chain of three' },
      mood: 'loving',
      says: { az: 'süzdüm, düzdüm, böyük yazdım. vitrin hazırdır!', en: 'picked, sorted, written big. ready!' },
      example: csharp(sweets + 'var result = sweets\n    .Where(s => s.Length > 3)\n    .OrderBy(s => s.Length)\n    .Select(s => s.ToUpper());' + joined, 'HALVA, BAKLAVA'),
      meaning: {
        az: 'hər halqa əvvəlkinin nəticəsini alır. `jam` birinci halqada qaldı, ona görə sonrakılar onu görmədi.',
        en: 'every step gets the result of the one before. `jam` was left behind at the first step, so the others never saw it.',
      },
      Picture: Chained,
    },
  ],
}

const two = 'var prices = new List<int> { 2, 5 };\n'
const isCheap = '\n\nbool IsCheap(int p)\n{\n    Console.WriteLine("look");\n    return p < 4;\n}'

const deferred: Part = {
  title: { az: 'sürpriz: LINQ tələsmir', en: 'the surprise: LINQ is in no hurry' },
  paragraphs: [
    {
      az: '`var cheap = prices.Where(...)` sətrində hələ heç nə axtarılmır. `cheap` nəticə yox, yazılmış sualdır, buna sorğu (query) deyilir. cavab yalnız sən onu istəyəndə hesablanır: `foreach`, `string.Join`, `Count()` kimi. buna deferred execution deyilir.',
      en: 'the line `var cheap = prices.Where(...)` does not search anything yet. `cheap` is not a result, it is a question on paper, called a query. the answer is only worked out when you want it: with `foreach`, `string.Join` or `Count()`. this is called deferred execution.',
    },
    {
      az: 'deməli, siyahı arada dəyişsə, cavab da dəyişir. cavabı hər dəfə istəyəndə axtarış da yenidən başlayır. nəticəni elə indi alıb saxlamaq üçün axırda `ToList()` yaz.',
      en: 'so if the list changes in between, the answer changes too. and every time you want the answer, the search starts again. to get the result right now and keep it, write `ToList()` at the end.',
    },
    {
      az: '`Where`, `Select`, `OrderBy` və `GroupBy` gözləyir. bircə dəyər verənlər isə (`Count`, `Sum`, `First`, `Any`…) dərhal işləyir.',
      en: '`Where`, `Select`, `OrderBy` and `GroupBy` wait. those that give a single value (`Count`, `Sum`, `First`, `Any`…) work at once.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samoya sual kağızı verdik: “4-dən ucuz nə var?”', en: 'we gave samo a note: “what costs less than 4?”' },
  choices: [
    {
      label: { az: 'sonra 1 əlavə et', en: 'add a 1 afterwards' },
      mood: 'smug',
      says: { az: 'indi baxdım. ikisi ucuzdur. təzəsi də var.', en: 'i looked just now. two. even the new one.' },
      example: csharp(two + 'var cheap = prices.Where(p => p < 4);\nprices.Add(1);\nConsole.WriteLine(cheap.Count());', '2'),
      meaning: {
        az: '`Where` yazılanda siyahıda 1 yox idi. amma axtarış yalnız `Count()` sətrində başladı, onda isə 1 artıq oradaydı.',
        en: 'when we wrote the `Where`, there was no 1 in the list. but the search only started in the line with `Count()`, and by then the 1 was there.',
      },
      Picture: SawTheNewOne,
    },
    {
      label: { az: '`ToList()` ilə', en: 'with `ToList()`' },
      mood: 'calm',
      says: { az: 'dərhal baxdım, yazdım, bağladım. biri ucuzdur.', en: 'looked at once, wrote it down, closed. one.' },
      example: csharp(two + 'var cheap = prices\n    .Where(p => p < 4)\n    .ToList();\nprices.Add(1);\nConsole.WriteLine(cheap.Count);', '1'),
      meaning: {
        az: '`ToList()` axtarışı elə orada işlətdi və nəticəni ayrıca `List`-ə yazdı. sonra gələn 1 ona düşmür. `Count` da artıq `List`-in öz sayıdır, mötərizəsiz.',
        en: '`ToList()` ran the search right there and put the result into a `List` of its own. the 1 that came later is not in it. and `Count` is now the count of a `List`, without brackets.',
      },
      Picture: FrozenCopy,
    },
    {
      label: { az: 'heç soruşma', en: 'never ask' },
      mood: 'asleep',
      says: { az: 'xorr… soruşan olmadı ki…', en: 'zzz… nobody asked me…' },
      example: csharp(two + 'var cheap = prices.Where(IsCheap);\nConsole.WriteLine("ready");' + isCheap, 'ready'),
      meaning: {
        az: '`IsCheap` hər baxanda `look` yazmalı idi. bir dəfə də yazmadı: cavabı heç kim istəmədi, axtarış başlamadı.',
        en: '`IsCheap` prints `look` whenever it looks. it did not print it once: nobody wanted the answer, so the search never started.',
      },
      Picture: StillAsleep,
    },
    {
      label: { az: 'iki dəfə soruş', en: 'ask twice' },
      mood: 'furious',
      says: { az: 'yenə?! hamısına təzədən baxım?!', en: 'again?! i have to look at all of them again?!' },
      example: csharp(two + 'var cheap = prices.Where(IsCheap);\nint first = cheap.Count();\nint second = cheap.Count();\nConsole.WriteLine(first + second);' + isCheap, 'look\nlook\nlook\nlook\n2'),
      meaning: {
        az: 'iki qiymətə iki dəfə baxıldı, dörd `look` çıxdı. axtarış ağırdırsa və cavab bir neçə dəfə lazımdırsa, `ToList()` ilə saxla.',
        en: 'two prices were looked at twice, so there are four `look`s. if the search is heavy and you need the answer more than once, keep it with `ToList()`.',
      },
      Picture: LookedTwice,
    },
  ],
}

const orders = 'string[] orders = { "tea", "jam", "tea" };\n'

const grouping: Part = {
  title: { az: '`GroupBy`: oxşarları bir yerə', en: '`GroupBy`: like with like' },
  paragraphs: [
    {
      az: '`GroupBy` elementləri qruplara ayırır, lambda isə hansı əlamətə görə ayıracağını deyir. həmin əlamət qrupun `Key`-idir.',
      en: '`GroupBy` splits the elements into groups, and the lambda says by what. that thing is the `Key` of the group.',
    },
    {
      az: 'hər qrup özü də balaca bir siyahıdır: `foreach` ilə gəzmək, `Count()` ilə saymaq olur. “hər içməlidən neçə dənə?” sualı belə həll olunur.',
      en: 'every group is a small list itself: you can walk through it with `foreach` and count it with `Count()`. that is how you answer “how many of each drink?”.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma hamını qutulara bölür. nəyə görə?', en: 'dolma sorts everybody into boxes. by what?' },
  choices: [
    {
      label: { az: 'sifarişin adına görə', en: 'by the name of the order' },
      mood: 'calm',
      says: { az: 'eynilər.', en: 'twins.' },
      example: csharp(orders + 'var groups = orders.GroupBy(o => o);\nforeach (var g in groups)\n{\n    Console.WriteLine(g.Key + ": " + g.Count());\n}', 'tea: 2\njam: 1'),
      meaning: {
        az: 'iki `tea` bir qrupa düşdü. `g` qrupun özüdür: `g.Key` adı, `g.Count()` içindəkilərin sayı.',
        en: 'the two `tea`s went into one group. `g` is the group itself: `g.Key` is its name, and `g.Count()` how many are inside.',
      },
      Picture: ByDrink,
    },
    {
      label: { az: 'adın uzunluğuna görə', en: 'by the length of the name' },
      mood: 'sleepy',
      says: { az: 'uzunam.', en: 'long.' },
      example: csharp('string[] names = { "samo", "lale", "dolma" };\nvar groups = names.GroupBy(n => n.Length);\nforeach (var g in groups)\n{\n    Console.WriteLine(g.Key + ": " + g.Count());\n}', '4: 2\n5: 1'),
      meaning: {
        az: 'əlaməti sən seçirsən. burada `Key` ad yox, ədəddir: `samo` və `lale` 4 hərflidir, `dolma` 5.',
        en: 'you choose what to group by. here the `Key` is a number and not a name: `samo` and `lale` have 4 letters, `dolma` has 5.',
      },
      Picture: ByLength,
    },
    {
      label: { az: 'ən çox istənilən', en: 'the most wanted' },
      mood: 'loving',
      says: { az: 'çay.', en: 'tea.' },
      example: csharp(orders + 'string top = orders\n    .GroupBy(o => o)\n    .OrderByDescending(g => g.Count())\n    .First()\n    .Key;\nConsole.WriteLine(top);', 'tea'),
      meaning: {
        az: 'qruplara ayırdıq, böyük qrupu qabağa çəkdik, birincinin adını götürdük. bu dərsin yarısı bir zəncirdədir.',
        en: 'we made groups, moved the biggest one to the front and took its name. half of this lesson in one chain.',
      },
      Picture: BiggestGroup,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'count-children', idea: 'lambda',
    example: csharp('int[] ages = { 6, 41, 30, 12 };\nConsole.WriteLine(ages.Count(a => a < 18));', '2'),
    explanation: {
      az: 'lambda hər yaşa “18-dən kiçikdir?” deyir. `true` cavabı 6 və 12 üçün gəlir, `Count` da onları sayır.',
      en: 'the lambda asks every age “less than 18?”. the answer is `true` for 6 and 12, and `Count` counts those.',
    },
  },
  {
    kind: 'output', id: 'times-ten', idea: 'where-select',
    example: csharp('int[] rooms = { 1, 4, 6 };\nvar result = rooms\n    .Where(r => r > 2)\n    .Select(r => r * 10);\nConsole.WriteLine(string.Join(" ", result));', '40 60'),
    explanation: {
      az: '`Where` 1-i buraxmadı. `Select` qalan 4 və 6-nı 10-a vurdu.',
      en: '`Where` did not let the 1 through. `Select` multiplied the remaining 4 and 6 by 10.',
    },
  },
  {
    kind: 'choice', id: 'names-of-guests', idea: 'where-select',
    question: { az: '`names` siyahısından `a` hərfi ilə bitən adları istəyirsən. hansı sətir düzdür? (`EndsWith` “belə bitir?” soruşur.)', en: 'you want the names from the list `names` that end with an `a`. which line is right? (`EndsWith` asks “does it end like this?”.)' },
    options: [
      same('`names.Where(n => n.EndsWith("a"))`'),
      same('`names.Select(n => n.EndsWith("a"))`'),
      same('`names.Where(n.EndsWith("a"))`'),
      same('`names.OrderBy(n => n.EndsWith("a"))`'),
    ],
    explanation: {
      az: 'süzən `Where`-dir. `Select` adların yerinə `true` və `false` verərdi, `=>` olmayanda isə `n` tanınmır.',
      en: '`Where` is the one that picks. `Select` would give you `true` and `false` instead of names, and without `=>` nobody knows `n`.',
    },
  },
  {
    kind: 'output', id: 'late-guest', idea: 'deferred',
    example: csharp('var ages = new List<int> { 20 };\nvar adults = ages.Where(a => a >= 18);\nages.Add(33);\nages.Add(7);\nConsole.WriteLine(adults.Count());', '2'),
    explanation: {
      az: 'axtarış `Count()` sətrində başlayır. onda siyahıda 20, 33 və 7 var, şərtə ikisi uyğundur.',
      en: 'the search starts in the line with `Count()`. by then the list holds 20, 33 and 7, and two of them fit.',
    },
  },
  {
    kind: 'choice', id: 'nobody-over-ten', idea: 'one-answer',
    question: { az: '`int[] sizes = { 5, 6 };` varsa, `sizes.FirstOrDefault(s => s > 10)` nə verir?', en: 'with `int[] sizes = { 5, 6 };`, what does `sizes.FirstOrDefault(s => s > 10)` give you?' },
    options: [
      { az: '0, yəni `int`-in hazır dəyərini', en: '0, the default value of `int`' },
      { az: '`null`, yəni heç nə', en: '`null`, which means nothing' },
      { az: '5, yəni birinci elementi', en: '5, which is the first element' },
      { az: 'heç nə, exception ilə dayanır', en: 'nothing, it stops with an exception' },
    ],
    explanation: {
      az: 'exception verən `First`-dür. `FirstOrDefault` tapmayanda hazır dəyəri qaytarır, `int` üçün bu, 0-dır, `null` isə `string` və class-lar üçündür.',
      en: 'the one with the exception is `First`. when `FirstOrDefault` finds nothing, it returns the default value. for `int` that is 0, and `null` is for `string` and classes.',
    },
  },
  {
    kind: 'output', id: 'longest-fruit', idea: 'order',
    example: csharp('string[] fruits = { "pear", "fig", "banana" };\nvar sorted = fruits\n    .OrderByDescending(f => f.Length);\nConsole.WriteLine(sorted.First());\nConsole.WriteLine(fruits.First());', 'banana\npear'),
    explanation: {
      az: '`sorted` uzundan qısaya gedir, birincisi `banana`-dır. `fruits`-in öz sırası isə dəyişməyib.',
      en: '`sorted` goes from long to short, and `banana` is first. the order of `fruits` itself has not changed.',
    },
  },
  {
    kind: 'output', id: 'how-many-groups', idea: 'group',
    example: csharp('string[] votes = { "yes", "no", "yes", "yes" };\nvar groups = votes.GroupBy(v => v);\nConsole.WriteLine(groups.Count());\nConsole.WriteLine(groups.First().Count());', '2\n3'),
    explanation: {
      az: '`groups.Count()` səsləri yox, qrupları sayır: `yes` və `no`. birinci qrupda isə üç `yes` var.',
      en: '`groups.Count()` counts the groups and not the votes: `yes` and `no`. and there are three `yes`es in the first group.',
    },
  },
  {
    kind: 'choice', id: 'why-tolist', idea: 'deferred',
    question: { az: '`orders` gün ərzində dəyişəcək, sənə isə indiki böyük sifarişlər lazımdır. nə yazırsan?', en: '`orders` will change during the day, but you need the big orders of this moment. what do you write?' },
    options: [
      same('`orders.Where(o => o > 9).ToList()`'),
      same('`orders.Where(o => o > 9)`'),
      same('`orders.Select(o => o > 9).ToList()`'),
      same('`orders.OrderBy(o => o > 9)`'),
    ],
    explanation: {
      az: 'təkcə `Where` yazılmış sualdır, sonra soruşanda yeni sifarişləri də görəcək. `ToList()` cavabı indi alıb saxlayır.',
      en: 'a `Where` alone is a question on paper: ask it later, and it sees the new orders too. `ToList()` takes the answer now and keeps it.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-lambda', idea: 'lambda',
    question: { az: '`x => x * 2` nədir?', en: 'what is `x => x * 2`?' },
    options: [
      { az: 'lambda: `x` alıb iki qatını qaytaran adsız method', en: 'a lambda: a nameless method that takes `x` and returns its double' },
      { az: 'müqayisə: `x`-in `x * 2`-dən böyük olub-olmadığı sualı', en: 'a comparison: it asks whether `x` is bigger than `x * 2`' },
      { az: 'mənimsətmə: `x`-in yerinə `x * 2` yazan statement', en: 'an assignment: a statement that puts `x * 2` into `x`' },
    ],
    explanation: { az: '`=>` ilə `>=` ayrı-ayrı işarələrdir: birincisi lambda yazır, ikincisi müqayisə edir.', en: '`=>` and `>=` are two different signs: the first one writes a lambda, the second one compares.' },
  },
  {
    kind: 'choice', id: 'k-where-select', idea: 'where-select',
    question: { az: '`Where` ilə `Select` arasında fərq nədir?', en: 'what is the difference between `Where` and `Select`?' },
    options: [
      { az: '`Where` elementləri süzür, `Select` hər birini çevirir', en: '`Where` picks elements, `Select` changes each of them' },
      { az: '`Select` elementləri süzür, `Where` hər birini çevirir', en: '`Select` picks elements, `Where` changes each of them' },
      { az: '`Where` bir element verir, `Select` isə hamısını', en: '`Where` gives one element, `Select` gives all of them' },
    ],
    explanation: { az: '`Where`-dən sonra say azala bilər, `Select`-dən sonra isə eyni qalır.', en: 'after a `Where` there may be fewer elements, after a `Select` there are as many as before.' },
  },
  {
    kind: 'choice', id: 'k-first-default', idea: 'one-answer',
    question: { az: '`First` ilə `FirstOrDefault` nə vaxt fərqlənir?', en: 'when do `First` and `FirstOrDefault` behave differently?' },
    options: [
      { az: 'uyğun element olmayanda: biri exception, o biri hazır dəyər verir', en: 'when nothing fits: one throws an exception, the other gives a default value' },
      { az: 'uyğun element çox olanda: biri birincini, o biri hamısını verir', en: 'when many fit: one gives the first element, the other gives all of them' },
      { az: 'siyahı sıralanmayanda: biri özü sıralayır, o biri isə xəta verir', en: 'when the list is not sorted: one sorts it first, the other gives an error' },
    ],
    explanation: { az: 'uyğun element varsa, ikisi də birincisini qaytarır.', en: 'when something fits, both return the first one.' },
  },
  {
    kind: 'choice', id: 'k-deferred', idea: 'deferred',
    question: { az: 'deferred execution nədir?', en: 'what is deferred execution?' },
    options: [
      { az: 'sorğu yazılanda yox, nəticəsi istənəndə işləyir', en: 'a query runs when its result is wanted, not when it is written' },
      { az: 'sorğu yazılan kimi işləyir, nəticəsini sonra verir', en: 'a query runs when it is written and hands over the result later' },
      { az: 'sorğu yalnız proqramın ən sonunda bir dəfə işləyir', en: 'a query runs once, at the very end of the program' },
    ],
    explanation: { az: '`foreach`, `Count()` və ya `ToList()` onu işə salır, özü də hər dəfə yenidən.', en: '`foreach`, `Count()` or `ToList()` set it off, and every time it starts anew.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'LINQ ilə dövr yazmırsan, siyahıya sual verirsən: süz, düz, çevir, say. sual lambda ilə yazılır, cavab isə yalnız istəyəndə gəlir.',
    en: 'with LINQ you don’t write a loop, you ask the list a question: pick, sort, change, count. the question is a lambda, and the answer only comes when you want it.',
  },
  opening: {
    cast: { left: 'dolma', behind: 'lale', right: 'nergiz' },
    Props: PriceProps,
    shots: [
      { seconds: 1.8, speaker: 'lale', text: { az: 'ən ucuz şirniyyatımız hansıdır?', en: 'which of our sweets is the cheapest?' }, moods: { lale: 'happy', dolma: 'sleepy' } },
      { seconds: 2.3, speaker: 'nergiz', text: { az: 'bir saniyə! dövr qurdum, sayğac qoydum…', en: 'one second! loop ready, counter ready…' }, moods: { nergiz: 'smug', dolma: 'sleepy' } },
      { seconds: 1.8, speaker: 'lale', text: { az: 'nərgiz, qonağın saqqalı çıxdı!', en: 'nərgiz, the guest has grown a beard!' }, moods: { lale: 'shocked', nergiz: 'calm', dolma: 'asleep' } },
      { seconds: 1.9, speaker: 'nergiz', text: { az: 'index-i səhv saldım. təzədən!', en: 'i mixed up the index. from the start!' }, moods: { nergiz: 'crying', lale: 'furious', dolma: 'sleepy' } },
      { seconds: 1.5, speaker: 'dolma', text: { az: 'OrderBy.', en: 'OrderBy.' }, moods: { nergiz: 'shocked', lale: 'shocked', dolma: 'calm' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'vəssalam?! bir sözlə?!', en: 'that’s it?! one word?!' }, moods: { nergiz: 'loving', lale: 'happy', dolma: 'smug' } },
    ],
  },
  parts: [lambda, whereSelect, oneAnswer, ordering, deferred, grouping],
  mistakes: [
    {
      title: { az: 'nəticəni heç yerə yazmamaq', en: 'not keeping the result' },
      wrong: csharp('var teas = new List<int> { 3, 1, 2 };\nteas.Where(t => t > 1);\nConsole.WriteLine(teas.Count);', '3'),
      right: csharp('var teas = new List<int> { 3, 1, 2 };\nteas = teas.Where(t => t > 1).ToList();\nConsole.WriteLine(teas.Count);', '2'),
      why: {
        az: 'LINQ siyahının özünü dəyişmir, yeni nəticə verir. onu dəyişənə yazmasan, itir. `List`-in öz `Sort()`-u isə, əksinə, siyahının özünü düzür.',
        en: 'LINQ does not change the list itself, it gives you a new result. if you don’t put it into a variable, it is lost. the `Sort()` of a `List` is different: it sorts the list itself.',
      },
    },
    {
      title: { az: '`ToList()`-i unutmaq', en: 'forgetting `ToList()`' },
      wrong: csharp('var teas = new List<int> { 3, 1, 2 };\nList<int> big = teas.Where(t => t > 1);\nConsole.WriteLine(big[0]);', "error CS0266: Cannot implicitly convert type 'System.Collections.Generic.IEnumerable<int>' to 'System.Collections.Generic.List<int>'. An explicit conversion exists (are you missing a cast?)"),
      right: csharp('var teas = new List<int> { 3, 1, 2 };\nList<int> big = teas\n    .Where(t => t > 1)\n    .ToList();\nConsole.WriteLine(big[0]);', '3'),
      why: {
        az: '`Where`-dən `List` yox, `IEnumerable<int>` qayıdır: gəzmək olan, amma index-i olmayan bir ardıcıllıq. mesaj cast təklif edir, ona qulaq asma: lazım olan `ToList()`-dir.',
        en: '`Where` does not return a `List` but an `IEnumerable<int>`: a sequence that you can walk through, but that has no indexes. the message suggests a cast, don’t listen to it: what you need is `ToList()`.',
      },
    },
    {
      title: { az: 'boş siyahının ortasını soruşmaq', en: 'asking for the average of nothing' },
      wrong: csharp('var tips = new List<int>();\nConsole.WriteLine(tips.Average());', 'Unhandled exception. System.InvalidOperationException: Sequence contains no elements'),
      right: csharp('var tips = new List<int>();\nif (tips.Any())\n{\n    Console.WriteLine(tips.Average());\n}\nelse\n{\n    Console.WriteLine("no tips today");\n}', 'no tips today'),
      why: {
        az: 'heç nə yoxdursa, orta da yoxdur. mötərizəsi boş `Any()` “içində nəsə var?” soruşur. `Sum()` isə boş siyahıda sakitcə 0 verir.',
        en: 'where there is nothing, there is no average. `Any()` with empty brackets asks “is there anything inside?”. `Sum()` is calmer: for an empty list it gives you 0.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'lambda adsız method-dur: `p => p > 3`, solda parametr, sağda cavab', en: 'a lambda is a method without a name: `p => p > 3`, parameter on the left, answer on the right' },
      { az: '`Where` süzür, `Select` çevirir, `OrderBy` düzür, `GroupBy` qruplara ayırır', en: '`Where` picks, `Select` changes, `OrderBy` sorts, `GroupBy` makes groups' },
      { az: '`Any` “biri varmı?”, `All` “hamısı belədir?”', en: '`Any` asks “is there one?”, `All` asks “are they all like that?”' },
      { az: 'tapmayanda `First` exception verir, `FirstOrDefault` 0 və ya `null` kimi hazır dəyər', en: 'when nothing fits, `First` throws an exception, and `FirstOrDefault` gives a default value like 0 or `null`' },
      { az: 'sorğu yazılanda yox, cavabı istəyəndə işləyir', en: 'a query does not run when you write it, but when you want the answer' },
      { az: 'nəticəni indi alıb saxlamaq üçün: `ToList()`', en: 'to take the result now and keep it: `ToList()`' },
      { az: 'LINQ siyahının özünü dəyişmir', en: 'LINQ does not change the list itself' },
    ],
    example: csharp('string[] sweets =\n    { "halva", "jam", "baklava" };\nvar result = sweets\n    .Where(s => s.Length > 3)\n    .OrderBy(s => s)\n    .ToList();\nConsole.WriteLine(result[0]);', 'baklava'),
  },
  game: {
    kind: 'order',
    task: { az: 'zəncirin halqaları dağılıb. sətirləri elə düz ki, proqram 3 yazsın.', en: 'the chain came apart. put the lines in order so that the program prints 3.' },
    lines: ['int[] prices = { 7, 2, 5 };', 'var cheap = prices', '.Where(p => p < 6)', '.Select(p => p * 10)', '.ToList();', 'prices[0] = 1;', 'Console.WriteLine(cheap.Count + prices[0]);'],
    explanation: {
      az: '`Where` əvvəl durur: 2 və 5 keçir, sonra 20 və 50 olurlar. əvvəl 10-a vursaydıq, 6-dan kiçik heç nə qalmazdı. `ToList()` nəticəni saxladığı üçün sonrakı 1 ora düşmür: `2 + 1`.',
      en: '`Where` comes first: 2 and 5 get through and become 20 and 50. if we multiplied by 10 first, nothing would be below 6. `ToList()` keeps the result, so the later 1 does not get into it: `2 + 1`.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: introduction to LINQ queries', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/linq/get-started/introduction-to-linq-queries' },
    { title: 'Microsoft Learn: lambda expressions', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/lambda-expressions' },
    { title: 'Microsoft Learn: OrderBy', url: 'https://learn.microsoft.com/en-us/dotnet/api/system.linq.enumerable.orderby' },
  ],
}
