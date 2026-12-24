import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  AddedAfter, AddedFirst, AddedLast, AtTheFront, Circular, Doubly, FromTheHead, FromTheSecond, InTheMiddle,
  LostTheRest, MixedPlaces, OpeningProps, Singly, WithoutTheFirst, WithoutTheLast, WithoutTheMiddle,
} from './pictures'

// The engine can't run arrays and lists, so the output comes from a real run with dotnet.
const ran = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// A sketch in words, not C#.
const sketch = (code: string) => ({ language: 'text', code }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// The loop that follows the links. `before` makes the list, and `start` is where to begin.
const follow = (before: string, start: string, prints: string) =>
  ran(`${before}\nint i = ${start};\nwhile (i != -1)\n{\n    Console.WriteLine(value[i]);\n    i = next[i];\n}`, prints)

const breadTeaCake = 'string[] value = { "bread", "tea", "cake" };\nint[] next = { 1, 2, -1 };'
const breadTeaMilk = 'string[] value = { "bread", "tea", "milk" };\nint[] next = { 1, -1, -1 };'

// Every note says where the next one is. While the second one is gone, nobody can find the third.
const opening: Scene = {
  cast: { left: 'xezri', behind: 'kamran', right: 'nergiz' },
  Props: OpeningProps,
  shots: [
    {
      seconds: 2.4, speaker: 'kamran', moods: { kamran: 'smug', xezri: 'calm' },
      text: { az: 'hər kağız növbətinin yerini deyir.', en: 'every note says where the next one is.' },
    },
    {
      seconds: 1.8, speaker: 'xezri', moods: { xezri: 'happy', kamran: 'shocked', nergiz: 'shocked' },
      text: { az: 'vıyyy! ikinci kağız uçdu.', en: 'whoosh! there goes the second one.' },
    },
    {
      seconds: 2, speaker: 'kamran', moods: { kamran: 'crying', xezri: 'shocked' },
      text: { az: 'bəs üçüncü harada idi?!', en: 'so where was the third one?!' },
    },
    {
      seconds: 2.4, speaker: 'nergiz', moods: { nergiz: 'smug', kamran: 'loving', xezri: 'calm' },
      text: { az: 'tutdum! üçüncünün yeri bunda yazılıb.', en: 'got it! the third one\'s place is on it.' },
    },
  ],
}

const links: Part = {
  title: { az: 'node: dəyər və növbətinin yeri', en: 'a node: a value, and where the next one is' },
  paragraphs: [
    {
      az: 'linked list node-lardan ibarət zəncirdir. hər node-da iki şey var: dəyər (value) və növbəti node-un yeri (next). birincinin yerini `head` saxlayır, axırıncıdan sonra heç nə gəlmir.',
      en: 'a linked list is a chain of nodes. every node holds two things: a value, and the place of the next node (next). `head` says where the first one is, and nothing comes after the last.',
    },
    {
      az: 'bunu iki array ilə göstərək: `value[i]` node-un dəyəridir, `next[i]` növbətinin nömrəsi. `-1` nömrəli yer yoxdur, ona görə bizdə “sonrakı yoxdur” deməkdir. əsl siyahılarda bunun yerinə `null` olur.',
      en: 'let us show it with two arrays: `value[i]` is the value of a node, and `next[i]` is the number of the next one. there is no place `-1`, so here it means “no next one”. real lists use `null` for this.',
    },
    {
      az: '`string` mətndir, `int` tam ədəd, `;` addımın sonu. `while` loop-u `i` `-1` olana qədər dönür, `Console.WriteLine(...)` dəyəri ekrana çıxarır, `i = next[i]` isə növbətiyə keçir.',
      en: '`string` is text, `int` is a whole number, and `;` ends a step. the `while` loop goes on until `i` is `-1`: `Console.WriteLine(...)` prints the value, and `i = next[i]` moves on to the next node.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran izə haradan başlasın?', en: 'where should kamran start following?' },
  choices: [
    {
      label: { az: '`head`-dən', en: 'at the `head`' },
      mood: 'happy',
      says: { az: 'çörək, çay, tort. iş açıldı!', en: 'bread, tea, cake. case closed!' },
      example: follow(breadTeaCake, '0', 'bread\ntea\ncake'),
      meaning: {
        az: '0-dan 1-ə, 1-dən 2-yə keçdik. `next[2]` `-1`-dir, deməli zəncir bitdi. başqa yol yoxdur: üçüncüyə yalnız ikincidən keçib çatırsan.',
        en: 'we went from 0 to 1 and from 1 to 2. `next[2]` is `-1`, so the chain is over. there is no other way: you get to the third one only through the second.',
      },
      Picture: FromTheHead,
    },
    {
      label: { az: 'ikincidən', en: 'at the second one' },
      mood: 'crying',
      says: { az: 'çörək hanı? geri yol yoxdur!', en: 'where is the bread? there is no way back!' },
      example: follow(breadTeaCake, '1', 'tea\ncake'),
      meaning: {
        az: 'oxlar yalnız irəli gedir. ona görə `head`-i itirsən, birinci node yaddaşda qalsa da, ona çatmaq olmur.',
        en: 'the links only lead forward. so when you lose the `head`, the first node may still be in memory, but nobody can get to it.',
      },
      Picture: FromTheSecond,
    },
    {
      label: { az: 'yerlər qarışıqdır', en: 'the places are mixed up' },
      mood: 'smug',
      says: { az: 'dağınıqdır, amma məni çaşdırmaz.', en: 'a mess, but it cannot fool me.' },
      example: follow('string[] value = { "cake", "bread", "tea" };\nint[] next = { -1, 2, 0 };', '1', 'bread\ntea\ncake'),
      meaning: {
        az: 'sıranı yerlər yox, `next` müəyyən edir: 1, 2, 0. array-dən əsas fərq budur: node-lar yaddaşda yan-yana durmaya bilər.',
        en: 'the order comes from `next` and not from the places: 1, 2, 0. this is the big difference from an array: the nodes do not have to be side by side in memory.',
      },
      Picture: MixedPlaces,
    },
  ],
}

const adding: Part = {
  title: { az: 'əlavə etmək: iki ox dəyişir', en: 'adding: two links change' },
  paragraphs: [
    {
      az: 'array-də araya dəyər salanda hamı sürüşürdü. burada heç kim tərpənmir: yeni node özündən sonrakını göstərir, əvvəlki isə yeni node-u. siyahı nə qədər uzun olsa da, iki oxdur.',
      en: 'in an array everybody had to move over for a new value. here nobody moves: the new node points to the one after it, and the one before points to the new node. two links, however long the list is.',
    },
    {
      az: 'sıra vacibdir: əvvəl yeni node-un oxunu qoş, sonra köhnə oxu dəyiş. əks halda siyahının qalan hissəsinə yol itir.',
      en: 'the order matters: first connect the link of the new node, then change the old one. otherwise the way to the rest of the list is lost.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud südü (2 nömrəli node) hara qoşsun?', en: 'where should noxud put the milk (node 2)?' },
  choices: [
    {
      label: { az: 'çörəkdən sonra', en: 'after the bread' },
      mood: 'happy',
      says: { az: 'əl-ələ tutaq! mən ortadayam.', en: 'let us hold hands! i am in the middle.' },
      example: follow(`${breadTeaMilk}\nnext[2] = next[0];\nnext[0] = 2;`, '0', 'bread\nmilk\ntea'),
      meaning: {
        az: '`next[2] = next[0]`: süd çayı göstərir. `next[0] = 2`: çörək südü göstərir. array-də südün yeri axırdadır, amma siyahıda ikincidir.',
        en: '`next[2] = next[0]`: the milk points to the tea. `next[0] = 2`: the bread points to the milk. the milk is last in the array, but second in the list.',
      },
      Picture: InTheMiddle,
    },
    {
      label: { az: 'lap əvvələ', en: 'at the front' },
      mood: 'smug',
      says: { az: 'indi head mənəm!', en: 'i am the head now!' },
      example: follow(`${breadTeaMilk}\nint head = 0;\nnext[2] = head;\nhead = 2;`, 'head', 'milk\nbread\ntea'),
      meaning: {
        az: 'süd köhnə birincini göstərir, sonra `head` südə keçir. siyahını gəzməyə ehtiyac yoxdur, ona görə O(1).',
        en: 'the milk points to the old first one, and then `head` moves to the milk. nobody has to walk through the list, so this is O(1).',
      },
      Picture: AtTheFront,
    },
    {
      label: { az: 'tərs sıra ilə', en: 'in the wrong order' },
      mood: 'shocked',
      says: { az: 'öz əlimi tutmuşam! çay hanı?', en: 'i am holding my own hand! where is the tea?' },
      example: ran(`${breadTeaMilk}\nnext[0] = 2;\nnext[2] = next[0];\nConsole.WriteLine(next[2]);`, '2'),
      meaning: {
        az: '`next[0]` artıq 2-dir, ona görə `next[2]` də 2 oldu: süd özünü göstərir. çaya yol itdi, bu siyahını gəzən loop isə heç vaxt bitməz.',
        en: '`next[0]` was already 2, so `next[2]` became 2 as well: the milk points to itself. the way to the tea is lost, and a loop through this list would never end.',
      },
      Picture: LostTheRest,
    },
  ],
}

const removing: Part = {
  title: { az: 'silmək: üstündən keçmək', en: 'removing: skipping a node' },
  paragraphs: [
    {
      az: 'node-u silmək üçün ondan əvvəlkinin oxunu ondan sonrakına çevirirsən. siyahını gəzən daha ora girmir, deməli node siyahıda yoxdur.',
      en: 'to remove a node, turn the link of the one before it to the one after it. nobody who walks through the list gets there anymore, so the node is not in the list.',
    },
    {
      az: 'oxun özünü dəyişmək siyahının uzunluğundan asılı deyil: O(1). amma əvvəlki node-u tapmaq üçün başdan gəlmək lazım ola bilər. ən pis halda n node-un hamısından keçirsən: O(n).',
      en: 'changing the link itself does not depend on how long the list is: O(1). but to find the node before it you may have to walk from the start. in the worst case you pass all n nodes: O(n).',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri nəyi uçursun?', en: 'what should xəzri blow away?' },
  choices: [
    {
      label: { az: 'ortadakı çayı', en: 'the tea in the middle' },
      mood: 'happy',
      says: { az: 'çay uçdu, zəncir qırılmadı!', en: 'the tea is gone, the chain is not broken!' },
      example: follow(`${breadTeaCake}\nnext[0] = next[1];`, '0', 'bread\ncake'),
      meaning: {
        az: '`next[1]` 2 idi, yəni tort. indi çörək birbaşa tortu göstərir. tortun yeri yalnız çayda yazılıb, ona görə onu əvvəl oxuyuruq, sonra çaydan ayrılırıq.',
        en: '`next[1]` was 2, the cake. now the bread points straight to the cake. only the tea knows where the cake is, so we read that first and then let go of the tea.',
      },
      Picture: WithoutTheMiddle,
    },
    {
      label: { az: 'birinci çörəyi', en: 'the bread at the front' },
      mood: 'smug',
      says: { az: 'başını apardım, qalanı yerindədir.', en: 'i took the head, the rest is still there.' },
      example: follow(`${breadTeaCake}\nint head = 0;\nhead = next[head];`, 'head', 'tea\ncake'),
      meaning: {
        az: 'birincidən əvvəl node yoxdur, ona görə ox yox, `head` dəyişir: növbətiyə keçir. bir addım, O(1).',
        en: 'there is no node before the first one, so what changes is not a link but `head`: it moves on to the next one. one step, O(1).',
      },
      Picture: WithoutTheFirst,
    },
    {
      label: { az: 'axırdakı tortu', en: 'the cake at the end' },
      mood: 'sleepy',
      says: { az: 'axıra çatana qədər yoruldum...', en: 'it was a long way to the end...' },
      example: follow(`${breadTeaCake}\nnext[1] = -1;`, '0', 'bread\ntea'),
      meaning: {
        az: 'çay axırıncı olur, ona görə oxu `-1`-dir. burada nömrəsini bilirdik. bilməsəydik, axırdan əvvəlkini tapmaq üçün bütün siyahını gəzərdik.',
        en: 'the tea becomes the last one, so its link is `-1`. we knew its number here. if we did not, we would walk through the whole list to find the last but one.',
      },
      Picture: WithoutTheLast,
    },
  ],
}

const kinds: Part = {
  title: { az: 'üç növ linked list', en: 'three kinds of linked lists' },
  paragraphs: [
    {
      az: 'indiyə qədər hər node-dan bir ox çıxırdı: bu, singly linked list-dir. doubly linked list-də iki ox var: növbətiyə və əvvəlkinə. circular linked list-də axırıncı node birincini göstərir. aşağıdakılar kod deyil, sxemdir.',
      en: 'so far one link went out of every node: that is a singly linked list. in a doubly linked list there are two: to the next one and to the one before. in a circular linked list the last node points to the first. what you see below is a sketch and not code.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo hansı zəncirlə gəzsin?', en: 'which chain should samo walk along?' },
  choices: [
    {
      label: same('singly'),
      mood: 'calm',
      says: { az: 'yalnız irəli. qoca samovara bəsdir.', en: 'only forward. enough for an old samovar.' },
      example: sketch('bread -> tea -> cake -> null'),
      meaning: {
        az: 'singly linked list: hər node yalnız növbətini bilir. doubly-dən az yaddaş tutur, amma geri qayıtmaq olmur.',
        en: 'a singly linked list: every node knows only the next one. it takes less memory than a doubly linked one, but there is no way back.',
      },
      Picture: Singly,
    },
    {
      label: same('doubly'),
      mood: 'happy',
      says: { az: 'irəli də gedirəm, geri də!', en: 'i can go forward and back!' },
      example: sketch('null <- bread <-> tea\ntea <-> cake -> null'),
      meaning: {
        az: 'doubly linked list: hər node əvvəlkini də bilir. axırıncının yeri saxlanırsa, onu silmək üçün siyahını gəzmək lazım deyil. əvəzində hər node bir ox artıq saxlayır.',
        en: 'a doubly linked list: every node also knows the one before. if the list remembers where the last one is, you can remove it without walking through the list. but every node has one more link to keep.',
      },
      Picture: Doubly,
    },
    {
      label: same('circular'),
      mood: 'shocked',
      says: { az: 'yenə çörək? mən burada olmuşam!', en: 'bread again? i was here before!' },
      example: sketch('bread -> tea -> cake\ncake -> bread'),
      meaning: {
        az: 'circular linked list: axırıncı birincini göstərir, `null` yoxdur. növbə ilə dövrə vuran işlərə yarayır, amma dayanmaq üçün başladığın yerə qayıtdığını özün yoxlamalısan.',
        en: 'a circular linked list: the last one points to the first, and there is no `null`. it suits things that take turns, but to stop you have to check for yourself that you are back at the start.',
      },
      Picture: Circular,
    },
  ],
}

const listed = (lines: string, prints: string) =>
  ran(`var list = new LinkedList<string>();\n${lines}\nforeach (string item in list)\n{\n    Console.WriteLine(item);\n}`, prints)

const ready: Part = {
  title: { az: 'C#-da hazır: `LinkedList`', en: 'ready to use in C#: `LinkedList`' },
  paragraphs: [
    {
      az: 'C#-da oxları əllə qoşmaq lazım gəlmir. `new LinkedList<string>()` mətnlər üçün boş siyahı yaradır, bu, doubly linked list-dir. `foreach` elementləri bir-bir verir: hər dəfə növbəti dəyər `item` olur. `AddFirst` əvvələ, `AddLast` axıra əlavə edir. `var` yazanda C# tipi özü başa düşür.',
      en: 'in C# you do not have to connect the links by hand. `new LinkedList<string>()` makes an empty list for texts, and it is a doubly linked list. `foreach` gives you the elements one by one: each time `item` is the next value. `AddFirst` adds at the front and `AddLast` at the end. with `var` C# finds out the type by itself.',
    },
    {
      az: '`list.First` birinci node-dur, `list.First.Value` onun dəyəri. siyahı boşdursa, birinci node yoxdur və `First` `null` olur. bunu `if (list.First == null)` ilə yoxlayırsan: “əgər birinci yoxdursa”.',
      en: '`list.First` is the first node, and `list.First.Value` is its value. an empty list has no first node, so `First` is `null`. you check that with `if (list.First == null)`: “if there is no first one”.',
    },
    {
      az: 'nə vaxt seçək? əvvələ, axıra və ya tapdığın node-un yanına tez-tez əlavə edirsənsə. nömrə ilə baxmaq lazımdırsa, array götür: burada 500-cüyə çatmaq üçün bir-bir getməlisən.',
      en: 'when to choose it? when you often add at the front, at the end, or next to a node you already have. to look things up by number, take an array: here you would walk to the 500th one step at a time.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə yeni elementi necə əlavə etsin?', en: 'how should lalə add the new element?' },
  choices: [
    {
      label: same('`AddFirst`'),
      mood: 'happy',
      says: { az: 'çörək qabağa! çay, tərpənmə.', en: 'bread to the front! tea, stay put.' },
      example: listed('list.AddLast("tea");\nlist.AddFirst("bread");', 'bread\ntea'),
      meaning: {
        az: 'çörək sonra əlavə olundu, amma birinci çıxır. `AddFirst` siyahının uzunluğundan asılı deyil: O(1).',
        en: 'the bread was added later, but it comes first. `AddFirst` does not depend on how long the list is: O(1).',
      },
      Picture: AddedFirst,
    },
    {
      label: same('`AddLast`'),
      mood: 'calm',
      says: { az: 'tort axırda. həmişəki kimi.', en: 'cake comes last. as always.' },
      example: listed('list.AddLast("tea");\nlist.AddLast("cake");', 'tea\ncake'),
      meaning: {
        az: 'C# axırıncı node-un da yerini saxlayır, ona görə siyahını gəzmir: bu da O(1)-dir. yalnız `head`-i olan siyahıda isə axıra qədər getmək lazım gələrdi.',
        en: 'C# also remembers where the last node is, so it does not walk through the list: this is O(1) too. in a list with only a `head` you would have to walk to the end.',
      },
      Picture: AddedLast,
    },
    {
      label: same('`Find` + `AddAfter`'),
      mood: 'smug',
      says: { az: 'əvvəl çörəyi tapıram, sonra qoşuram.', en: 'first i find the bread, then i link it.' },
      example: listed('list.AddLast("bread");\nlist.AddLast("cake");\nvar place = list.Find("bread");\nlist.AddAfter(place, "tea");', 'bread\ntea\ncake'),
      meaning: {
        az: 'burada iki iş var. `Find` dəyəri başdan axtarır: ən pis halda O(n). `AddAfter` yalnız oxları dəyişir: O(1). imtahanda bu ikisini ayır.',
        en: 'there are two jobs here. `Find` looks for the value from the start: O(n) in the worst case. `AddAfter` only changes links: O(1). keep the two apart in an exam.',
      },
      Picture: AddedAfter,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'follow-numbers', idea: 'links',
    example: ran('int[] value = { 5, 1, 7, 2 };\nint[] next = { 2, -1, 1, 0 };\nint i = 3;\nwhile (i != -1)\n{\n    Console.WriteLine(value[i]);\n    i = next[i];\n}', '2\n5\n7\n1'),
    explanation: {
      az: 'yerlər: 3, 0, 2, 1. `next`-in ardınca get, array-in sırasına baxma. `next[1]` `-1`-dir, orada bitir.',
      en: 'the places are 3, 0, 2, 1. follow `next` and forget the order of the array. `next[1]` is `-1`, and there it ends.',
    },
  },
  {
    kind: 'output', id: 'count-steps', idea: 'links',
    example: ran('int[] next = { -1, 2, 0 };\nint i = 1;\nint steps = 0;\nwhile (i != -1)\n{\n    steps = steps + 1;\n    i = next[i];\n}\nConsole.WriteLine(steps);', '3'),
    explanation: {
      az: '`i` 1, 2, 0 olur, sonra `-1`. loop üç node-dan keçdi, yəni siyahının uzunluğunu saydı.',
      en: '`i` is 1, 2, 0 and then `-1`. the loop passed three nodes, so it counted how long the list is.',
    },
  },
  {
    kind: 'output', id: 'sum-after-removal', idea: 'remove',
    example: ran('int[] value = { 4, 6, 8, 9 };\nint[] next = { 1, 2, 3, -1 };\nnext[1] = next[2];\nint sum = 0;\nint i = 0;\nwhile (i != -1)\n{\n    sum = sum + value[i];\n    i = next[i];\n}\nConsole.WriteLine(sum);', '19'),
    explanation: {
      az: '`next[1]` indi 3-dür, 2 nömrəli node, yəni 8, atlanır. `4 + 6 + 9` 19 verir.',
      en: '`next[1]` is now 3, so node number 2, the 8, is skipped. `4 + 6 + 9` is 19.',
    },
  },
  {
    kind: 'output', id: 'first-first-last', idea: 'ready',
    example: ran('var list = new LinkedList<int>();\nlist.AddFirst(1);\nlist.AddFirst(2);\nlist.AddLast(3);\nforeach (int item in list)\n{\n    Console.WriteLine(item);\n}', '2\n1\n3'),
    explanation: {
      az: '2 sonra gəldi, amma 1-in qabağına keçdi. 3 axıra düşdü.',
      en: 'the 2 came later but went in front of the 1. the 3 went to the end.',
    },
  },
  {
    kind: 'choice', id: 'safe-order', idea: 'add',
    question: {
      az: '`a` node-undan sonra `n` node-unu salmaq istəyirik. hansı sıra düzgündür?',
      en: 'we want to put node `n` after node `a`. which order is right?',
    },
    options: [
      { az: 'əvvəl `next[n] = next[a]`, sonra `next[a] = n`', en: 'first `next[n] = next[a]`, then `next[a] = n`' },
      { az: 'əvvəl `next[a] = n`, sonra `next[n] = next[a]`', en: 'first `next[a] = n`, then `next[n] = next[a]`' },
      { az: 'əvvəl `next[a] = n`, sonra `next[n] = a`', en: 'first `next[a] = n`, then `next[n] = a`' },
      { az: 'əvvəl `next[n] = a`, sonra `next[a] = -1`', en: 'first `next[n] = a`, then `next[a] = -1`' },
    ],
    explanation: {
      az: 'köhnə oxu dəyişməzdən əvvəl onun dəyərini yeni node-a köçür. yoxsa siyahının qalanı itir.',
      en: 'copy the old link into the new node before you change it. otherwise the rest of the list is lost.',
    },
  },
  {
    kind: 'choice', id: 'why-doubly', idea: 'kinds',
    question: {
      az: 'musiqi proqramında həm “növbəti”, həm də “əvvəlki” düyməsi var. hansı siyahı uyğundur?',
      en: 'a music player has a “next” and a “previous” button. which list fits?',
    },
    options: [
      { az: 'doubly, çünki hər node əvvəlkini də bilir', en: 'doubly, because every node also knows the one before' },
      { az: 'singly, çünki hər node növbətini bilir', en: 'singly, because every node knows the one after it' },
      { az: 'singly, çünki `head` ilə geri qayıdırsan', en: 'singly, because you can go back with the `head`' },
      { az: 'circular, çünki orada `null` olmur', en: 'circular, because there is no `null` in it' },
    ],
    explanation: {
      az: 'geri bir addım üçün əvvəlkinin yeri lazımdır. singly siyahıda hər dəfə başdan başlayardın.',
      en: 'for one step back you need the place of the node before. in a singly linked list you would start over every time.',
    },
  },
  {
    kind: 'choice', id: 'lost-head', idea: 'links',
    question: {
      az: 'singly linked list-də 8 node var. `head` səhvən üçüncü node-a keçirildi və köhnə dəyəri heç yerdə saxlanmayıb. nə baş verir?',
      en: 'a singly linked list has 8 nodes. by mistake `head` was moved to the third one, and its old value was not kept anywhere. what happens?',
    },
    options: [
      { az: 'ilk iki node-a daha çatmaq olmur', en: 'nobody can get to the first two nodes' },
      { az: 'ilk iki node siyahının axırına keçir', en: 'the first two nodes move to the end' },
      { az: 'üçüncüdən sonrakı node-lar itir', en: 'the nodes after the third one are lost' },
      { az: 'heç nə, geri qayıdıb onları tapırıq', en: 'nothing, we go back and find them' },
    ],
    explanation: {
      az: 'oxlar yalnız irəli gedir. 3-dən 8-ə qədər hamısı yerindədir, ilk ikisinə isə heç bir yol qalmayıb.',
      en: 'the links only lead forward. 3 to 8 are all there, but no way leads to the first two.',
    },
  },
  {
    kind: 'choice', id: 'constant-work', idea: 'cost',
    question: { az: 'uzun linked list-də hansı iş onun uzunluğundan asılı deyil?', en: 'which job does not depend on how long a linked list is?' },
    options: [
      { az: 'əvvələ yeni node əlavə etmək', en: 'adding a new node at the front' },
      { az: 'verilmiş dəyəri axtarıb tapmaq', en: 'looking for a value you were given' },
      { az: 'ortadakı elementə nömrə ilə baxmaq', en: 'looking up the middle one by number' },
      { az: 'bütün dəyərləri toplamaq', en: 'adding up all of the values' },
    ],
    explanation: {
      az: 'əvvələ əlavə edəndə yalnız yeni node-un oxu və `head` dəyişir: O(1). qalanları üçün siyahını gəzmək lazımdır: O(n).',
      en: 'at the front only the link of the new node and `head` change: O(1). for the others you walk through the list: O(n).',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-node', idea: 'links',
    question: { az: 'singly linked list-in node-unda nə olur?', en: 'what is inside a node of a singly linked list?' },
    options: [
      { az: 'dəyər və növbəti node-un yeri', en: 'a value and the place of the next node' },
      { az: 'dəyər və onun siyahıdakı nömrəsi', en: 'a value and its number in the list' },
      { az: 'dəyər və siyahının uzunluğu', en: 'a value and the length of the list' },
    ],
    explanation: { az: 'node öz nömrəsini bilmir. ona görə 5-cini tapmaq üçün saya-saya gedirsən.', en: 'a node does not know its own number. that is why you count your way to the 5th.' },
  },
  {
    kind: 'choice', id: 'k-array-or-list', idea: 'cost',
    question: { az: 'linked list array-dən nə ilə fərqlənir?', en: 'how is a linked list different from an array?' },
    options: [
      { az: 'araya salmaq üçün sürüşmə yoxdur, amma nömrə ilə birbaşa getmək olmur', en: 'nothing moves when you insert, but you cannot jump to a number' },
      { az: 'nömrə ilə birbaşa getmək olur, amma araya salanda hamı sürüşür', en: 'you can jump to a number, but everything moves when you insert' },
      { az: 'ölçüsü yaranandan sonra dəyişmir, amma dəyərlər yan-yana durur', en: 'its size never changes, but the values stand side by side' },
    ],
    explanation: { az: 'nömrə ilə birbaşa getmək, dəyərlərin yan-yana durması və ölçünün dəyişməməsi array-ə aiddir.', en: 'jumping to a number, values side by side and a size that never changes: all of that is an array.' },
  },
  {
    kind: 'choice', id: 'k-null', idea: 'links',
    question: { az: 'axırıncı node-un oxunda `null` nə deməkdir?', en: 'what does `null` mean in the link of the last node?' },
    options: [
      { az: 'ondan sonra node yoxdur', en: 'no node comes after it' },
      { az: 'onun dəyəri hələ yazılmayıb', en: 'its value was not written yet' },
      { az: 'növbəti node birincidir', en: 'the next node is the first one' },
    ],
    explanation: { az: 'siyahını gəzən loop məhz ona görə dayanır.', en: 'this is what makes a loop through the list stop.' },
  },
  {
    kind: 'choice', id: 'k-find-insert', idea: 'cost',
    question: { az: '“linked list-in ortasına salmaq O(1)-dir” demək nə vaxt doğrudur?', en: 'when is it true that inserting into the middle of a linked list is O(1)?' },
    options: [
      { az: 'yanına qoyacağın node artıq əlindədirsə', en: 'when you already have the node next to it' },
      { az: 'siyahıdakı dəyərlər sıra ilə düzülübsə', en: 'when the values in the list are in order' },
      { az: 'həmişə, siyahını axtarmaq da daxil olmaqla', en: 'always, and that includes the search' },
    ],
    explanation: { az: 'yeri axtarmaq lazımdırsa, axtarış O(n) əlavə edir.', en: 'if you have to look for the place first, the search adds O(n).' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'linked list-də hər node növbətinin yerini bilir: əlavə etmək və silmək üçün oxları dəyişirsən, amma istədiyin yerə yalnız oxların ardınca gedib çatırsan.',
    en: 'in a linked list every node knows where the next one is: to add or remove you change links, but the only way to a place is to follow them.',
  },
  opening,
  parts: [links, adding, removing, kinds, ready],
  mistakes: [
    {
      title: { az: 'axırıncı node-u unutmaq', en: 'forgetting the last node' },
      wrong: ran(`${breadTeaCake}\nint i = 0;\nwhile (next[i] != -1)\n{\n    Console.WriteLine(value[i]);\n    i = next[i];\n}`, 'bread\ntea'),
      right: follow(breadTeaCake, '0', 'bread\ntea\ncake'),
      why: {
        az: '`next[i] != -1` “növbəti varmı?” deyə soruşur. axırıncı node-da cavab “yox”dur və o, çap olunmamış loop bitir. sual “mən hələ node-dayam?” olmalıdır: `i != -1`.',
        en: '`next[i] != -1` asks “is there a next one?”. at the last node the answer is no, and the loop ends before printing it. the question should be “am i still at a node?”: `i != -1`.',
      },
    },
    {
      title: { az: '`LinkedList`-ə nömrə ilə baxmaq', en: 'using an index on a `LinkedList`' },
      wrong: ran('var list = new LinkedList<string>();\nlist.AddLast("tea");\nConsole.WriteLine(list[0]);', "error CS0021: Cannot apply indexing with [] to an expression of type 'LinkedList<string>'"),
      right: ran('var list = new LinkedList<string>();\nlist.AddLast("tea");\nConsole.WriteLine(list.First.Value);', 'tea'),
      why: {
        az: 'linked list-də birbaşa nömrəyə getmək yoxdur, ona görə `[ ]` da yoxdur. `First` birinci node-dur, `Value` onun dəyəri.',
        en: 'you cannot jump to a number in a linked list, so there is no `[ ]`. `First` is the first node, and `Value` is what it holds.',
      },
    },
    {
      title: { az: 'boş siyahının birincisini oxumaq', en: 'reading the first node of an empty list' },
      wrong: ran('var list = new LinkedList<string>();\nConsole.WriteLine(list.First.Value);', 'Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.'),
      right: ran('var list = new LinkedList<string>();\nif (list.First == null)\n{\n    Console.WriteLine("empty");\n}', 'empty'),
      why: {
        az: 'boş siyahıda birinci node yoxdur, `First` `null`-dur. olmayan node-un dəyərini soruşanda proqram dayanır. əvvəl `null` olub-olmadığını yoxla.',
        en: 'an empty list has no first node, so `First` is `null`. asking a node that is not there for its value stops the program. check for `null` first.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'node = dəyər + növbətinin yeri. `head` birincini, `null` sonu göstərir', en: 'node = value + the place of the next one. `head` is the start, `null` is the end' },
      { az: 'gəzmək: `head`-dən başla, ox bitənə qədər get. O(n)', en: 'walking through: start at `head` and go until the links end. O(n)' },
      { az: 'əlavə edəndə əvvəl yeni node-u qoş, sonra köhnə oxu dəyiş', en: 'to add, connect the new node first and then change the old link' },
      { az: 'siləndə əvvəlkinin oxunu sonrakına çevir', en: 'to remove, turn the link of the one before to the one after' },
      { az: 'singly: irəli. doubly: irəli və geri. circular: axırdan əvvələ', en: 'singly: forward. doubly: forward and back. circular: from the end to the start' },
      { az: 'əvvələ əlavə etmək O(1), axtarmaq və n-ciyə baxmaq O(n)', en: 'adding at the front is O(1), searching and looking up the nth are O(n)' },
    ],
  },
  game: {
    kind: 'bug',
    task: {
      az: '6 silinməli, ekrana 4 və 8 çıxmalıdır. amma 4 və 6 çıxır. səhv sətri tap.',
      en: 'the 6 should be removed, so that 4 and 8 are printed. but it prints 4 and 6. find the line with the bug.',
    },
    example: ran('int[] value = { 4, 6, 8 };\nint[] next = { 1, 2, -1 };\nnext[1] = next[2];\nint i = 0;\nwhile (i != -1)\n{\n    Console.WriteLine(value[i]);\n    i = next[i];\n}', '4\n6'),
    bugLine: 3,
    explanation: {
      az: 'bu sətir 6-nın öz oxunu dəyişir və zənciri onda kəsir. silmək üçün ondan əvvəlkinin, yəni 4-ün oxu dəyişməlidir.',
      en: 'this line changes the link of the 6 itself and cuts the chain there. to remove it, change the link of the one before it, the 4.',
    },
    fixed: ran('int[] value = { 4, 6, 8 };\nint[] next = { 1, 2, -1 };\nnext[0] = next[1];\nint i = 0;\nwhile (i != -1)\n{\n    Console.WriteLine(value[i]);\n    i = next[i];\n}', '4\n8'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Wikipedia: Linked list', url: 'https://en.wikipedia.org/wiki/Linked_list' },
    { title: 'Microsoft Learn: LinkedList<T>', url: 'https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.linkedlist-1' },
  ],
}
