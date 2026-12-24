import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  CakePrice, DolmaFirst, EveryGuest, EveryVisit, FirstLeft, InOrder, JamAdded, NewPrices, NoNumberOne, NoNumbers, NoSoup, NotebookProps,
  NoThird, OneSamoStays, SamoAgain, SamoLeft, SoupAsked, SumOfAll, TwoInside, TwoOrders, VisitsEach, WhoIsHere,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const orders = 'var orders = new List<string> { "tea", "cake" };\n'

const growing: Part = {
  title: { az: '`List`: böyüyən siyahı', en: '`List`: a list that grows' },
  paragraphs: [
    {
      az: 'collection çox dəyəri bir yerdə saxlayan obyektdir. array-in ölçüsü dəyişmir, amma sifarişlərin sayını çox vaxt əvvəlcədən bilmirsən. `List<string>` özü böyüyür: `Add` axırına yenisini əlavə edir.',
      en: 'a collection is an object that keeps many values together. the size of an array does not change, but often you don’t know in advance how many orders will come. a `List<string>` grows by itself: `Add` puts a new one at the end.',
    },
    {
      az: '`< >` içində elementlərin tipi durur: `List<string>` mətnlərin, `List<int>` ədədlərin siyahısıdır. index array-dəki kimi 0-dan başlayır, say isə `Length` yox, `Count`-dur. olmayan index-i oxumaq da, ona yazmaq da exception verir.',
      en: 'the type of the elements stands in the `< >`: a `List<string>` is a list of texts, and a `List<int>` one of numbers. the index starts at 0 like in an array, but the number of elements is `Count` and not `Length`. reading or writing at an index that is not there gives you an exception.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz sifarişləri yazır. nə edək?', en: 'nərgiz writes down the orders. what do we do?' },
  choices: [
    {
      label: { az: 'iki sifariş', en: 'two orders' },
      mood: 'calm',
      says: { az: 'çay sıfırdadır, tort birdə. adi günlər kimi.', en: 'tea at zero, cake at one. business as usual.' },
      example: csharp(orders + 'Console.WriteLine(orders[0]);\nConsole.WriteLine(orders.Count);', 'tea\n2'),
      meaning: {
        az: '`{ }` içindəkilər siyahının ilk elementləridir. boş siyahı üçün `new List<string>()` yaz. təzə project-də bunun üçün əlavə `using` lazım deyil.',
        en: 'what stands in the `{ }` are the first elements of the list. for an empty one write `new List<string>()`. a new project needs no extra `using` for this.',
      },
      Picture: TwoOrders,
    },
    {
      label: same('`Add("jam")`'),
      mood: 'happy',
      says: { az: 'mürəbbə də? kağızım uzanır, problem yoxdur!', en: 'jam too? my paper just gets longer!' },
      example: csharp(orders + 'orders.Add("jam");\nConsole.WriteLine(orders.Count);\nConsole.WriteLine(orders[2]);', '3\njam'),
      meaning: {
        az: 'yeni element axıra düşdü və index-i 2 oldu. heç nəyi əllə köçürmədik.',
        en: 'the new element went to the end and got the index 2. we did not copy anything by hand.',
      },
      Picture: JamAdded,
    },
    {
      label: same('`Add(5)`'),
      mood: 'furious',
      says: { az: 'beş nə? beş çay? beş fil?!', en: 'five what? five teas? five elephants?!' },
      example: csharp(orders + 'orders.Add(5);', "error CS1503: Argument 1: cannot convert from 'int' to 'string'"),
      meaning: {
        az: '`List<string>` yalnız `string` qəbul edir. compiler bunu proqram işə düşməzdən əvvəl yoxlayır.',
        en: 'a `List<string>` only takes `string`s. the compiler checks that before the program starts.',
      },
      Picture: NoNumbers,
    },
    {
      label: same('`orders[2]`'),
      mood: 'shocked',
      says: { az: 'üçüncü sətir? orada heç kim yazmayıb!', en: 'the third line? nobody wrote anything there!' },
      example: csharp(orders + 'Console.WriteLine(orders[2]);', "Unhandled exception. System.ArgumentOutOfRangeException: Index was out of range. Must be non-negative and less than the size of the collection. (Parameter 'index')"),
      meaning: {
        az: 'siyahı index yazmaqla böyümür. iki element varsa, index-lər 0 və 1-dir. böyütmək üçün `Add` var.',
        en: 'a list does not grow because you write an index. with two elements there are the indexes 0 and 1. `Add` is what makes it grow.',
      },
      Picture: NoThird,
    },
  ],
}

const line = 'var line = new List<string> { "dolma", "samo", "lale" };\n'

const middle: Part = {
  title: { az: 'araya salmaq və çıxarmaq', en: 'squeezing in and taking out' },
  paragraphs: [
    {
      az: '`Insert(0, "dolma")` dəyəri 0-cı yerə qoyur, qalanları bir yer sürüşdürür. `Remove("samo")` tapdığı birinci `samo`-nu silir, `RemoveAt(0)` isə index-ə görə silir.',
      en: '`Insert(0, "dolma")` puts the value at place 0 and moves the others along. `Remove("samo")` deletes the first `samo` it finds, and `RemoveAt(0)` deletes by index.',
    },
    {
      az: 'siləndən sonra boş yer qalmır: arxadakılar irəli sürüşür və index-ləri dəyişir. yadında saxladığın köhnə index artıq başqasını göstərə bilər.',
      en: 'no gap is left after you delete: those behind move up, and their indexes change. an old index that you remember may now point to somebody else.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'qapıda növbə var, xəzri isə küləkdir. nə baş verir?', en: 'there is a line at the door, and xəzri is the wind. what happens?' },
  choices: [
    {
      label: same('`Insert(0, …)`'),
      mood: 'smug',
      says: { az: 'dolmanı üfürüb lap qabağa qoydum!', en: 'one puff, and dolma is at the very front!' },
      example: csharp('var line = new List<string> { "samo", "lale" };\nline.Insert(0, "dolma");\nConsole.WriteLine(string.Join(", ", line));', 'dolma, samo, lale'),
      meaning: {
        az: '`samo` 0-dan 1-ə, `lale` 1-dən 2-yə keçdi. `string.Join` siyahını da bir sətrə yığır.',
        en: '`samo` moved from 0 to 1, and `lale` from 1 to 2. `string.Join` puts a list on one line too.',
      },
      Picture: DolmaFirst,
    },
    {
      label: same('`Remove("samo")`'),
      mood: 'happy',
      says: { az: 'samonu uçurtdum! lalə bir addım irəlidədir.', en: 'i blew samo away! lalə is one step closer.' },
      example: csharp(line + 'line.Remove("samo");\nConsole.WriteLine(string.Join(", ", line));\nConsole.WriteLine(line[1]);', 'dolma, lale\nlale'),
      meaning: {
        az: 'neçənci olduğunu demədik, dəyərin özünü dedik. `lale` indi 1-ci index-dədir.',
        en: 'we did not say where, we said the value itself. `lale` now has the index 1.',
      },
      Picture: SamoLeft,
    },
    {
      label: same('`RemoveAt(0)`'),
      mood: 'calm',
      says: { az: 'birincini içəri buraxdım. növbəti!', en: 'the first one may come in. next!' },
      example: csharp(line + 'line.RemoveAt(0);\nConsole.WriteLine(string.Join(", ", line));', 'samo, lale'),
      meaning: {
        az: 'index-i dedik, adı yox. indi 0-cı yerdə `samo` durur.',
        en: 'we said the index and not the name. now `samo` stands at place 0.',
      },
      Picture: FirstLeft,
    },
    {
      label: { az: 'iki dənə samo', en: 'samo is there twice' },
      mood: 'shocked',
      says: { az: 'samonu uçurtdum, o isə hələ buradadır?!', en: 'i blew samo away, and samo is still here?!' },
      example: csharp('var line = new List<string> { "samo", "lale", "samo" };\nline.Remove("samo");\nConsole.WriteLine(string.Join(", ", line));', 'lale, samo'),
      meaning: {
        az: '`Remove` tapdığı birincini silir, qalanlarına toxunmur. siyahıda təkrar ola bilər.',
        en: '`Remove` deletes the first one it finds and leaves the others alone. a list can hold the same value twice.',
      },
      Picture: OneSamoStays,
    },
  ],
}

const walking: Part = {
  title: { az: 'gəzmək və axtarmaq', en: 'walking and searching' },
  paragraphs: [
    {
      az: 'dövrlər siyahıda da array-dəki kimidir: oxumaq üçün `foreach`, index lazımdırsa `for`, sərhəd isə `i < teas.Count`.',
      en: 'loops work like they do with an array: `foreach` for reading, `for` when you need the index, and the limit is `i < teas.Count`.',
    },
    {
      az: '`Sort()` siyahının özünü sıralayır. `Contains` “varmı?” sualına, `IndexOf` “harada?” sualına cavab verir. tapmayanda `IndexOf` burada da -1 qaytarır.',
      en: '`Sort()` puts the list itself in order. `Contains` answers “is it there?”, and `IndexOf` answers “where?”. here too, `IndexOf` returns -1 when it finds nothing.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamranın əlində siyahı var. nə axtarır?', en: 'kamran has a list. what is the detective after?' },
  choices: [
    {
      label: { az: '`foreach` ilə cəm', en: 'a sum with `foreach`' },
      mood: 'calm',
      says: { az: 'üç masa, altı stəkan. hamısını yazıram.', en: 'three tables, six glasses. i note everything.' },
      example: csharp('var teas = new List<int> { 3, 1, 2 };\nint sum = 0;\nforeach (int glasses in teas)\n{\n    sum += glasses;\n}\nConsole.WriteLine(sum);', '6'),
      meaning: {
        az: '`glasses` növbə ilə 3, 1 və 2 olur. siyahı uzansa da, dövrü dəyişmək lazım deyil.',
        en: '`glasses` is 3, then 1, then 2. the loop stays the same when the list gets longer.',
      },
      Picture: SumOfAll,
    },
    {
      label: same('`Sort()`'),
      mood: 'happy',
      says: { az: 'sübutları səliqəyə saldım!', en: 'the evidence is in order!' },
      example: csharp('var teas = new List<int> { 3, 1, 2 };\nteas.Sort();\nConsole.WriteLine(string.Join(", ", teas));', '1, 2, 3'),
      meaning: {
        az: 'array üçün `Array.Sort(teas)` yazırdın, siyahının isə öz method-u var. köhnə sıra itdi.',
        en: 'for an array you wrote `Array.Sort(teas)`, but a list has a method of its own. the old order is gone.',
      },
      Picture: InOrder,
    },
    {
      label: same('`Contains`, `IndexOf`'),
      mood: 'smug',
      says: { az: 'lalə 1 nömrədə durub. xəzri isə yoxdur… demək qaçıb!', en: 'lalə is number 1. no xəzri… so xəzri ran away!' },
      example: csharp('var line = new List<string> { "samo", "lale" };\nConsole.WriteLine(line.Contains("lale"));\nConsole.WriteLine(line.IndexOf("lale"));\nConsole.WriteLine(line.Contains("xezri"));', 'True\n1\nFalse'),
      meaning: {
        az: '`Contains` `bool`, `IndexOf` isə index qaytarır. ikisi də başdan başlayıb elementlərə bir-bir baxır.',
        en: '`Contains` returns a `bool`, and `IndexOf` an index. both start at the front and look at the elements one by one.',
      },
      Picture: WhoIsHere,
    },
  ],
}

const prices = 'var prices = new Dictionary<string, int>\n{\n    ["tea"] = 2,\n    ["cake"] = 5\n};\n'

const byName: Part = {
  title: { az: '`Dictionary`: adla tapmaq', en: '`Dictionary`: finding things by name' },
  paragraphs: [
    {
      az: 'bəzən “neçənci?” yox, “tort neçəyədir?” soruşursan. `Dictionary<string, int>` hər açara (key) bir dəyər (value) bağlayır: burada açar mətn, dəyər isə tam ədəddir.',
      en: 'sometimes you don’t ask “which number?” but “how much is the cake?”. a `Dictionary<string, int>` ties a value to every key: here the key is a text, and the value is a whole number.',
    },
    {
      az: 'hər açar bir dəfə olur. `prices["tea"] = 3` belə açar varsa, dəyərini dəyişir, yoxdursa, əlavə edir. olmayan açarı oxumaq isə `KeyNotFoundException` verir. açarın olduğuna əmin deyilsənsə, `TryGetValue` ilə soruş.',
      en: 'every key is there once. `prices["tea"] = 3` changes the value if the key exists, and adds it if it does not. but reading a key that is not there gives you a `KeyNotFoundException`. if you are not sure about the key, ask with `TryGetValue`.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud qiymətlərə baxır. nə soruşsun?', en: 'noxud studies the prices. what is the question?' },
  choices: [
    {
      label: same('`prices["cake"]`'),
      mood: 'happy',
      says: { az: 'tort beş manat! nömrəsi vecimə deyil.', en: 'cake is five manat! who cares about its number.' },
      example: csharp(prices + 'Console.WriteLine(prices["cake"]);', '5'),
      meaning: {
        az: 'kvadrat mötərizədə index yox, açar durur. açar tapılır və dəyəri qayıdır.',
        en: 'there is a key in the square brackets and not an index. the key is found, and its value comes back.',
      },
      Picture: CakePrice,
    },
    {
      label: { az: 'dəyiş və əlavə et', en: 'change and add' },
      mood: 'shocked',
      says: { az: 'çay bahalaşdı! mürəbbə isə menyuya gəldi!', en: 'tea got more expensive! and jam is on the menu!' },
      example: csharp(prices + 'prices["tea"] = 3;\nprices["jam"] = 1;\nConsole.WriteLine(prices["tea"]);\nConsole.WriteLine(prices.Count);', '3\n3'),
      meaning: {
        az: 'eyni yazılış iki iş gördü: `"tea"` var idi, dəyəri dəyişdi. `"jam"` yox idi, əlavə olundu. indi üç cüt var.',
        en: 'the same line did two jobs: `"tea"` was there, so its value changed. `"jam"` was not, so it was added. now there are three pairs.',
      },
      Picture: NewPrices,
    },
    {
      label: same('`prices["soup"]`'),
      mood: 'crying',
      says: { az: 'şorba yoxdur?! bütün çayxana dayandı!', en: 'no soup?! and the whole tea house stopped!' },
      example: csharp(prices + 'Console.WriteLine(prices["soup"]);', "Unhandled exception. System.Collections.Generic.KeyNotFoundException: The given key 'soup' was not present in the dictionary."),
      meaning: {
        az: 'olmayan açar üçün 0 yox, exception alırsan. bu yaxşıdır: 0 pulsuz şorba demək olardı.',
        en: 'for a missing key you don’t get 0, you get an exception. that is good: 0 would mean free soup.',
      },
      Picture: NoSoup,
    },
    {
      label: same('`TryGetValue`'),
      mood: 'smug',
      says: { az: 'bu dəfə nəzakətlə soruşdum. menyuda yoxdur.', en: 'this time i asked politely. not on the menu.' },
      example: csharp(prices + 'if (prices.TryGetValue("soup", out int price))\n{\n    Console.WriteLine(price);\n}\nelse\n{\n    Console.WriteLine("not on the menu");\n}', 'not on the menu'),
      meaning: {
        az: '`int.TryParse` kimidir: tapdısa, `True` qaytarır və dəyəri `out int price` ilə `price`-a qoyur. tapmadısa, `False` qaytarır, `price` isə 0 olur.',
        en: 'it is like `int.TryParse`: if the key is there, it returns `True` and puts the value into `price` through `out int price`. if not, it returns `False`, and `price` is 0.',
      },
      Picture: SoupAsked,
    },
  ],
}

const once: Part = {
  title: { az: '`HashSet`: hər dəyər bir dəfə', en: '`HashSet`: every value once' },
  paragraphs: [
    {
      az: '`HashSet<string>` təkrarları saxlamır. dəyər artıq varsa, `Add` heç nə əlavə etmir və `False` qaytarır. “neçə fərqli qonaq gəlib?” kimi suallar üçündür.',
      en: 'a `HashSet<string>` keeps no repeats. if the value is already there, `Add` adds nothing and returns `False`. it is made for questions like “how many different guests came?”.',
    },
    {
      az: '`HashSet`-də sıraya arxayın olma, index də yoxdur. əvəzində `Contains` elementlərə bir-bir baxmır, ona görə çox dəyər olanda siyahıdan qat-qat sürətlidir.',
      en: 'don’t rely on any order in a `HashSet`, and it has no indexes either. in return its `Contains` does not look at the elements one by one, so with many values it is far faster than a list.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma qapıda qonaqları sayır. kim gəldi?', en: 'dolma counts the guests at the door. who came?' },
  choices: [
    {
      label: { az: 'samo, lalə, samo', en: 'samo, lalə, samo' },
      mood: 'calm',
      says: { az: 'iki.', en: 'two.' },
      example: csharp('var guests = new HashSet<string>();\nguests.Add("samo");\nguests.Add("lale");\nguests.Add("samo");\nConsole.WriteLine(guests.Count);', '2'),
      meaning: {
        az: 'üç dəfə `Add` yazdıq, içində isə iki dəyər var. xəta da olmadı.',
        en: 'we wrote `Add` three times, but there are two values inside. there was no error either.',
      },
      Picture: TwoInside,
    },
    {
      label: { az: '`Add`-in cavabı', en: 'the answer of `Add`' },
      mood: 'sleepy',
      says: { az: 'səni saymışam.', en: 'counted you already.' },
      example: csharp('var guests = new HashSet<string> { "samo" };\nConsole.WriteLine(guests.Add("lale"));\nConsole.WriteLine(guests.Add("samo"));', 'True\nFalse'),
      meaning: {
        az: '`True` “təzədir, əlavə etdim” deməkdir, `False` isə “artıq var idi”.',
        en: '`True` means “new, i added it”, and `False` means “it was already there”.',
      },
      Picture: SamoAgain,
    },
    {
      label: same('`guests[0]`'),
      mood: 'shocked',
      says: { az: 'nömrə yoxdur.', en: 'no numbers here.' },
      example: csharp('var guests = new HashSet<string> { "samo", "lale" };\nConsole.WriteLine(guests[0]);', "error CS0021: Cannot apply indexing with [] to an expression of type 'HashSet<string>'"),
      meaning: {
        az: '`HashSet`-də “birinci” anlayışı yoxdur. gəzmək üçün `foreach`, soruşmaq üçün `Contains` yaz.',
        en: 'there is no “first” in a `HashSet`. walk through it with `foreach`, and ask it with `Contains`.',
      },
      Picture: NoNumberOne,
    },
  ],
}

const visits = 'string[] visits = { "samo", "lale", "samo" };\n'

const choosing: Part = {
  title: { az: 'hansını seçim?', en: 'which one do i take?' },
  paragraphs: [
    {
      az: 'əvvəl sualı tap, sonra collection-u. sıra və təkrar lazımdırsa, `List`. ada görə axtarırsansa, `Dictionary`. hər dəyər bir dəfə olmalıdırsa, `HashSet`. say heç dəyişmirsə, array bəsdir.',
      en: 'find your question first, and then the collection. if order and repeats matter, take a `List`. if you look things up by name, a `Dictionary`. if every value should be there once, a `HashSet`. and if the number of values never changes, an array is enough.',
    },
    {
      az: 'növbə üçün `Queue`, yığın üçün `Stack` var, onlar “stack və queue” dərsindədir. burada eyni üç gəlişi üç collection-a yazırıq.',
      en: 'for a line of people there is `Queue`, and for a pile `Stack`. they belong to the lesson “stacks and queues”. here we write the same three visits into three collections.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'bu gün samo, lalə və yenə samo gəldi. lalə nəyi bilmək istəyir?', en: 'today samo, lalə and samo again came in. what does lalə want to know?' },
  choices: [
    {
      label: { az: '`List`: hər gəliş', en: '`List`: every visit' },
      mood: 'calm',
      says: { az: 'üç gəliş, gəldikləri sıra ilə.', en: 'three visits, in the order they came.' },
      example: csharp(visits + 'var guests = new List<string>();\nforeach (string name in visits)\n{\n    guests.Add(name);\n}\nConsole.WriteLine(guests.Count);\nConsole.WriteLine(guests[2]);', '3\nsamo'),
      meaning: {
        az: 'siyahı sıranı da, təkrarı da saxlayır. üçüncü gələn yenə `samo` idi.',
        en: 'the list keeps the order and the repeats. the third visitor was `samo` again.',
      },
      Picture: EveryVisit,
    },
    {
      label: { az: '`HashSet`: neçə nəfər', en: '`HashSet`: how many people' },
      mood: 'happy',
      says: { az: 'iki nəfər, iki stul. vəssalam!', en: 'two people, two chairs. done!' },
      example: csharp(visits + 'var guests = new HashSet<string>();\nforeach (string name in visits)\n{\n    guests.Add(name);\n}\nConsole.WriteLine(guests.Count);', '2'),
      meaning: {
        az: 'dövr eynidir, yalnız collection dəyişdi. təkrarı özümüz yoxlamadıq.',
        en: 'the loop is the same, only the collection changed. we did not have to check for repeats ourselves.',
      },
      Picture: EveryGuest,
    },
    {
      label: { az: '`Dictionary`: kim neçə dəfə', en: '`Dictionary`: who, how often' },
      mood: 'smug',
      says: { az: 'samo iki dəfə gəlib. çayım xoşuna gəlir!', en: 'samo came twice. somebody likes my tea!' },
      example: csharp(visits + 'var guests = new Dictionary<string, int>();\nforeach (string name in visits)\n{\n    guests.TryGetValue(name, out int count);\n    guests[name] = count + 1;\n}\nConsole.WriteLine(guests["samo"]);\nConsole.WriteLine(guests["lale"]);', '2\n1'),
      meaning: {
        az: 'ad açardır, say dəyər. ad hələ yoxdursa, `TryGetValue` `count`-u 0 edir, sonra 1 əlavə edirik.',
        en: 'the name is the key, and the count is the value. when the name is not there yet, `TryGetValue` makes `count` 0, and then we add 1.',
      },
      Picture: VisitsEach,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'seats-shift', idea: 'list',
    example: csharp('var seats = new List<int> { 5, 8 };\nseats.Add(2);\nseats.Remove(5);\nConsole.WriteLine(seats[0]);\nConsole.WriteLine(seats.Count);', '8\n2'),
    explanation: {
      az: '`Add`-dən sonra 5, 8, 2 var idi. `Remove(5)` 5 dəyərini silir, 8 irəli sürüşüb 0-cı yerə keçir.',
      en: 'after `Add` there were 5, 8, 2. `Remove(5)` deletes the value 5, and the 8 moves up to place 0.',
    },
  },
  {
    kind: 'output', id: 'two-fours', idea: 'list',
    example: csharp('var cups = new List<int> { 4, 4, 9 };\ncups.Remove(4);\nConsole.WriteLine(cups.Count);\nConsole.WriteLine(cups.Contains(4));', '2\nTrue'),
    explanation: {
      az: '`Remove` yalnız birinci 4-ü sildi. ikinci 4 hələ siyahıdadır.',
      en: '`Remove` deleted only the first 4. the second one is still in the list.',
    },
  },
  {
    kind: 'output', id: 'noxud-age', idea: 'dictionary',
    example: csharp('var ages = new Dictionary<string, int>();\nages["noxud"] = 6;\nages["kamran"] = 40;\nages["noxud"] = 7;\nConsole.WriteLine(ages.Count);\nConsole.WriteLine(ages["noxud"]);', '2\n7'),
    explanation: {
      az: '`"noxud"` açarı ikinci dəfə yazılanda yeni cüt yaranmır, köhnə dəyər dəyişir.',
      en: 'when the key `"noxud"` is written a second time, no new pair is made. the old value changes.',
    },
  },
  {
    kind: 'output', id: 'different-letters', idea: 'set',
    example: csharp('var letters = new HashSet<char>();\nforeach (char letter in "lala")\n{\n    letters.Add(letter);\n}\nConsole.WriteLine(letters.Count);', '2'),
    explanation: {
      az: 'dörd hərf gəldi, amma fərqliləri yalnız `l` və `a`-dır.',
      en: 'four letters came, but only `l` and `a` are different ones.',
    },
  },
  {
    kind: 'output', id: 'tuesday', idea: 'list',
    example: csharp('var days = new List<string> { "mon", "wed" };\ndays.Insert(1, "tue");\nConsole.WriteLine(days[1]);\nConsole.WriteLine(days.IndexOf("wed"));', 'tue\n2'),
    explanation: {
      az: '`"tue"` 1-ci yeri tutdu, `"wed"` isə 1-dən 2-yə sürüşdü.',
      en: '`"tue"` took place 1, and `"wed"` moved from 1 to 2.',
    },
  },
  {
    kind: 'choice', id: 'phone-book', idea: 'choose',
    question: { az: 'qonağın adını deyirsən, telefon nömrəsini almaq istəyirsən. ən uyğun collection hansıdır?', en: 'you say the name of a guest and want the phone number. which collection fits best?' },
    options: [
      same('`Dictionary<string, string>`'),
      same('`List<string>`'),
      same('`HashSet<string>`'),
      same('`List<int>`'),
    ],
    explanation: {
      az: 'ad açardır, nömrə dəyər. nömrə mətn kimi saxlanılır, çünki əvvəlində 0 ola bilər və onunla hesab aparmırıq.',
      en: 'the name is the key, and the number is the value. it is kept as text, because it can start with a 0 and we don’t do maths with it.',
    },
  },
  {
    kind: 'choice', id: 'missing-milk', idea: 'dictionary',
    question: { az: '`stock` dictionary-sində `"milk"` açarı yoxdur. hansı sətir proqramı dayandırır?', en: 'the dictionary `stock` has no key `"milk"`. which line stops the program?' },
    options: [
      same('`int left = stock["milk"];`'),
      same('`stock["milk"] = 3;`'),
      same('`stock.TryGetValue("milk", out int left);`'),
      same('`int kinds = stock.Count;`'),
    ],
    explanation: {
      az: 'olmayan açarı oxumaq `KeyNotFoundException` verir. ona dəyər yazmaq isə açarı əlavə edir.',
      en: 'reading a missing key gives you a `KeyNotFoundException`. writing to it adds the key.',
    },
  },
  {
    kind: 'choice', id: 'list-index-three', idea: 'list',
    question: { az: '`bills` siyahısında 3 element var. `bills[3] = 9;` nə edir?', en: 'the list `bills` has 3 elements. what does `bills[3] = 9;` do?' },
    options: [
      { az: 'exception verir, belə yer hələ yoxdur', en: 'it gives an exception, there is no such place yet' },
      { az: 'dördüncü element kimi 9 əlavə edir', en: 'it adds a 9 as the fourth element' },
      { az: 'üçüncü elementi 9 ilə əvəz edir', en: 'it replaces the third element with a 9' },
      { az: 'siyahını silib içinə bir 9 qoyur', en: 'it empties the list and puts one 9 into it' },
    ],
    explanation: {
      az: 'index-lər 0, 1, 2-dir. siyahını böyütmək üçün `bills.Add(9)` yaz.',
      en: 'the indexes are 0, 1 and 2. to make the list grow, write `bills.Add(9)`.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-list-array', idea: 'list',
    question: { az: '`List` array-dən nə ilə fərqlənir?', en: 'how is a `List` different from an array?' },
    options: [
      { az: '`List` böyüyüb kiçilir, array-in ölçüsü sabitdir', en: 'a `List` grows and shrinks, an array keeps its size' },
      { az: '`List`-də index 1-dən, array-də 0-dan başlayır', en: 'the index of a `List` starts at 1, that of an array at 0' },
      { az: '`List` istənilən tipləri qarışıq saxlayır, array yox', en: 'a `List` mixes any types it likes, an array does not' },
    ],
    explanation: { az: 'ikisində də index 0-dan başlayır və elementlərin tipi yazılır.', en: 'in both the index starts at 0, and both say the type of their elements.' },
  },
  {
    kind: 'choice', id: 'k-key-value', idea: 'dictionary',
    question: { az: '`Dictionary`-də key və value nədir?', en: 'what are the key and the value in a `Dictionary`?' },
    options: [
      { az: 'key axtardığın ad, value ona bağlı məlumat', en: 'the key is what you look up, the value is what belongs to it' },
      { az: 'key elementin index-i, value onun tipi', en: 'the key is the index of an element, the value is its type' },
      { az: 'key birinci element, value isə sonuncu', en: 'the key is the first element, the value is the last one' },
    ],
    explanation: { az: '`prices["tea"]`-də `"tea"` key, qayıdan ədəd isə value-dur. hər key bir dəfə olur.', en: 'in `prices["tea"]` the key is `"tea"`, and the number that comes back is the value. every key is there once.' },
  },
  {
    kind: 'choice', id: 'k-why-set', idea: 'set',
    question: { az: '`List` onsuz da var. bəs `HashSet` nəyə lazımdır?', en: 'there is `List`, so why do we need `HashSet`?' },
    options: [
      { az: 'təkrar buraxmır və `Contains` onda çox sürətlidir', en: 'it lets no repeats in, and its `Contains` is very fast' },
      { az: 'elementləri həmişə əlifba sırası ilə saxlayır', en: 'it always keeps its elements in alphabetical order' },
      { az: 'elementlərə index ilə çatmaq daha rahatdır', en: 'it is easier to reach its elements by their index' },
    ],
    explanation: { az: 'əvəzində sıra və index yoxdur. bunlar lazımdırsa, `List` götür.', en: 'the price is that it has no order and no indexes. if you need those, take a `List`.' },
  },
  {
    kind: 'choice', id: 'k-angle-brackets', idea: 'list',
    question: { az: '`List<int>`-dəki `<int>` nə deyir?', en: 'what does the `<int>` in `List<int>` say?' },
    options: [
      { az: 'elementlərin tipini', en: 'the type of the elements' },
      { az: 'elementlərin sayını', en: 'the number of elements' },
      { az: 'index-lərin tipini', en: 'the type of the indexes' },
    ],
    explanation: { az: 'ona görə compiler səhv tipli `Add`-i dərhal tutur. `< >` haqqında daha çox “generics” dərsindədir.', en: 'that is how the compiler catches an `Add` with a wrong type. there is more about the `< >` in the lesson “generics”.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'collection çox dəyəri bir yerdə saxlayır: `List` sıra üçün, `Dictionary` ada görə tapmaq üçün, `HashSet` təkrarsız olsun deyə.',
    en: 'a collection keeps many values together: `List` for order, `Dictionary` for finding things by name, `HashSet` for no repeats.',
  },
  opening: {
    cast: { left: 'lale', behind: 'nergiz', right: 'kamran' },
    Props: NotebookProps,
    shots: [
      { seconds: 2, speaker: 'nergiz', text: { az: 'dəftərdə üç yer var idi. doldu!', en: 'this notebook has three lines. full!' }, moods: { nergiz: 'happy' } },
      { seconds: 1.6, speaker: 'kamran', text: { az: 'mən dördüncüyəm.', en: 'i am number four.' }, moods: { kamran: 'smug', nergiz: 'shocked' } },
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'onda təzə dəftər. hamını köçürürəm.', en: 'a new notebook then. i copy everybody.' }, moods: { nergiz: 'sleepy', kamran: 'calm' } },
      { seconds: 1.7, speaker: 'lale', text: { az: 'mənim də adımı yaz!', en: 'put my name down too!' }, moods: { lale: 'happy', nergiz: 'shocked' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'yenə təzə dəftər?!', en: 'another new notebook?!' }, moods: { nergiz: 'furious', lale: 'shocked', kamran: 'shocked' } },
      { seconds: 2, speaker: 'lale', text: { az: 'bəlkə uzanan kağız götürək?', en: 'how about paper that gets longer?' }, moods: { lale: 'smug', nergiz: 'loving', kamran: 'happy' } },
    ],
  },
  parts: [growing, middle, walking, byName, once, choosing],
  mistakes: [
    {
      title: { az: '`foreach` içində siyahıdan silmək', en: 'deleting from the list inside its `foreach`' },
      wrong: csharp('var teas = new List<int> { 3, 1, 2 };\nforeach (int glasses in teas)\n{\n    if (glasses == 1)\n    {\n        teas.Remove(glasses);\n    }\n}', 'Unhandled exception. System.InvalidOperationException: Collection was modified; enumeration operation may not execute.'),
      right: csharp('var teas = new List<int> { 3, 1, 2 };\nforeach (int glasses in teas.ToList())\n{\n    if (glasses == 1)\n    {\n        teas.Remove(glasses);\n    }\n}\nConsole.WriteLine(string.Join(", ", teas));', '3, 2'),
      why: {
        az: '`foreach` gəzdiyi siyahının dəyişməsinə dözmür. `ToList()` surət yaradır: surəti gəzirik, əslindən silirik.',
        en: 'a `foreach` can’t stand it when its list changes on the way. `ToList()` makes a copy: we walk through the copy and delete from the original.',
      },
    },
    {
      title: { az: 'siyahıya `Length` yazmaq', en: 'writing `Length` for a list' },
      wrong: csharp('var orders = new List<string> { "tea", "cake" };\nConsole.WriteLine(orders.Length);', "error CS1061: 'List<string>' does not contain a definition for 'Length' and no accessible extension method 'Length' accepting a first argument of type 'List<string>' could be found (are you missing a using directive or an assembly reference?)"),
      right: csharp('var orders = new List<string> { "tea", "cake" };\nConsole.WriteLine(orders.Count);', '2'),
      why: {
        az: 'array və `string` üçün `Length`, `List`, `Dictionary` və `HashSet` üçün `Count`. mesajın axırındakı “using” sözünə aldanma, burada heç nə çatışmır.',
        en: '`Length` is for arrays and `string`s, `Count` for `List`, `Dictionary` and `HashSet`. don’t let the word “using” in the message fool you, nothing is missing here.',
      },
    },
    {
      title: { az: 'siyahının surətini aldığını düşünmək', en: 'thinking that you copied the list' },
      wrong: csharp('var today = new List<string> { "tea" };\nvar tomorrow = today;\ntomorrow.Add("jam");\nConsole.WriteLine(today.Count);', '2'),
      right: csharp('var today = new List<string> { "tea" };\nvar tomorrow = today.ToList();\ntomorrow.Add("jam");\nConsole.WriteLine(today.Count);', '1'),
      why: {
        az: '`List` də reference type-dır: `=` ünvanı köçürür və iki ad bir siyahıya baxır. ayrıca siyahı üçün `ToList()` yaz.',
        en: 'a `List` is a reference type too: `=` copies the address, and two names look at one list. for a list of its own write `ToList()`.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`List<string>` böyüyür: `Add` axıra, `Insert` araya qoyur', en: 'a `List<string>` grows: `Add` puts at the end, `Insert` in between' },
      { az: '`Remove` dəyərə görə, `RemoveAt` index-ə görə silir. qalanlar sürüşür', en: '`Remove` deletes by value, `RemoveAt` by index. the others move up' },
      { az: 'say `Count`-dur, `Length` array və `string` üçündür', en: 'the number of elements is `Count`, `Length` is for arrays and `string`s' },
      { az: '`Dictionary<string, int>`: açar → dəyər, hər açar bir dəfə', en: '`Dictionary<string, int>`: key → value, every key once' },
      { az: 'açar olmaya bilərsə, `[ ]` yox, `TryGetValue`', en: 'if the key may be missing, use `TryGetValue` and not `[ ]`' },
      { az: '`HashSet` təkrarı buraxmır, amma index-i yoxdur', en: 'a `HashSet` lets no repeats in, but it has no indexes' },
      { az: 'gəzdiyin siyahıdan silmə, surətini gəz: `ToList()`', en: 'don’t delete from a list while you walk through it, walk through a copy: `ToList()`' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'hər müştəriyə işinə uyğun collection ver.', en: 'give every customer the collection that fits the job.' },
    customers: [
      { who: 'nergiz', order: { az: 'sifarişlər gəldikcə yazıram. eyni şeyi iki dəfə də istəyə bilərlər.', en: 'i write the orders down as they come. people may order the same thing twice.' }, answers: [same('`List`'), same('`HashSet`'), same('`Dictionary`')] },
      { who: 'noxud', order: { az: 'şirniyyatın adını deyim, qiymətini bilim.', en: 'i say the name of a sweet, and i want its price.' }, answers: [same('`Dictionary`'), same('`List`'), same('`HashSet`')] },
      { who: 'dolma', order: { az: 'fərqli qonaq. neçə?', en: 'different guests. how many?' }, answers: [same('`HashSet`'), same('`List`'), same('array')] },
      { who: 'lale', order: { az: 'həftənin yeddi günü. sayı heç vaxt dəyişmir.', en: 'the seven days of the week. there will never be more of them.' }, answers: [same('array'), same('`Dictionary`'), same('`HashSet`')] },
      { who: 'kamran', order: { az: 'hər şübhəlinin adının qarşısında yaşı yazılsın.', en: 'next to the name of every suspect i want the age.' }, answers: [same('`Dictionary`'), same('`HashSet`'), same('`List`')] },
      { who: 'xezri', order: { az: 'növbədə kimisə araya salacağam, kimisə çıxaracağam!', en: 'i’ll squeeze some people into the line and blow others out!' }, answers: [same('`List`'), same('array'), same('`HashSet`')] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: collections in C#', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/collections' },
    { title: 'Microsoft Learn: tutorial with List<T>', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/tutorials/list-collection' },
    { title: 'Microsoft Learn: selecting a collection class', url: 'https://learn.microsoft.com/en-us/dotnet/standard/collections/selecting-a-collection-class' },
  ],
}
