import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  AnyTable, ArrayAccess, ArrayFront, ByNumber, Chain, FirstInLine, FiveInArray, FriendsGraph, ListAccess,
  ListFront, MenuTree, OpeningProps, PriceByName, ThreeInArray, ThreeVariables, TopOfPile, UndoPile,
} from './pictures'

// The engine can't run arrays and collections, so the output comes from a real run with dotnet.
const ran = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Steps in words, not in C#.
const steps = (code: string) => ({ language: 'text', code }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// The orders are kept in the wrong structure: a pile, where the first one never gets its turn.
const opening: Scene = {
  cast: { left: 'dolma', behind: 'lale', right: 'samo' },
  Props: OpeningProps,
  shots: [
    {
      seconds: 2.2, speaker: 'lale', moods: { lale: 'happy', dolma: 'calm' },
      text: { az: 'sifarişləri üst-üstə yığıram.', en: 'i put the orders on a pile.' },
    },
    {
      seconds: 2.2, speaker: 'samo', moods: { samo: 'happy', dolma: 'sleepy' },
      text: { az: 'ən üstdəki 3 nömrədir. buyurun!', en: 'number 3 is on top. here you go!' },
    },
    {
      seconds: 2, speaker: 'lale', moods: { lale: 'happy', dolma: 'crying' },
      text: { az: '4 və 5 də gəldi. üstə qoydum!', en: 'here are 4 and 5. on top they go!' },
    },
    {
      seconds: 1.6, speaker: 'dolma', moods: { dolma: 'furious', lale: 'shocked', samo: 'shocked' },
      text: { az: 'birinci!', en: 'first!' },
    },
    {
      seconds: 2.2, speaker: 'samo', moods: { samo: 'smug', dolma: 'loving', lale: 'calm' },
      text: { az: 'yığın yox, növbə lazımdır.', en: 'we need a line, not a pile.' },
    },
  ],
}

const sum = (values: string, prints: string) =>
  ran(`int[] orders = { ${values} };\nint total = 0;\nfor (int i = 0; i < orders.Length; i++)\n{\n    total = total + orders[i];\n}\nConsole.WriteLine(total);`, prints)

const why: Part = {
  title: { az: 'çox dəyər, bir ad', en: 'many values, one name' },
  paragraphs: [
    {
      az: 'bir sifariş üçün bir dəyişən bəs edir. bəs yüz sifariş üçün? data strukturu (data structure) çox dəyəri bir yerdə saxlamağın yoludur: onları necə düzdüyünü və onlarla nə edə biləcəyini müəyyən edir.',
      en: 'one variable is enough for one order. but what about a hundred? a data structure is a way to keep many values together: it says how they are arranged and what you can do with them.',
    },
    {
      az: 'data tipini onunla qarışdırma: `int` bir dəyərin növüdür, data strukturu isə çoxlu dəyərin düzülüşüdür.',
      en: 'do not mix it up with a data type: `int` is the kind of one value, and a data structure is how many values are arranged.',
    },
    {
      az: '`int[] orders = { 2, 5, 1 };` bir array açır, yəni nömrələnmiş yerləri olan sıra. `orders[i]` `i` nömrəli yerdəki dəyərdir, `orders.Length` yerlərin sayıdır. `Console.WriteLine(...)` ekrana çıxarır, `;` addımın sonudur.',
      en: '`int[] orders = { 2, 5, 1 };` makes an array, a row of numbered places. `orders[i]` is the value in place number `i`, and `orders.Length` is how many places there are. `Console.WriteLine(...)` prints, and the `;` ends a step.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz stəkanları necə saysın?', en: 'how should nərgiz count the glasses?' },
  choices: [
    {
      label: { az: '3 ayrı dəyişən', en: '3 separate variables' },
      mood: 'sleepy',
      says: { az: 'hər sifarişə yeni ad fikirləşirəm...', en: 'a new name for every single order...' },
      example: ran('int order1 = 2;\nint order2 = 5;\nint order3 = 1;\nint total = order1 + order2 + order3;\nConsole.WriteLine(total);', '8'),
      meaning: {
        az: 'cavab düzdür. amma dördüncü sifariş gəlsə, yeni dəyişən açıb hesablama sətrini də dəyişməlisən.',
        en: 'the answer is right. but for a fourth order you need a new variable, and the line with the sum has to change too.',
      },
      Picture: ThreeVariables,
    },
    {
      label: { az: 'bir array', en: 'one array' },
      mood: 'happy',
      says: { az: 'hamısı bir sırada. gözəldir!', en: 'all of them in one row. lovely!' },
      example: sum('2, 5, 1', '8'),
      meaning: {
        az: 'bir ad, üç yer. loop yerləri 0-dan başlayıb bir-bir gəzir və hər dəyəri `total`-a əlavə edir.',
        en: 'one name and three places. the loop visits the places one by one, starting at 0, and adds each value to `total`.',
      },
      Picture: ThreeInArray,
    },
    {
      label: { az: 'array, 5 sifariş', en: 'an array, 5 orders' },
      mood: 'smug',
      says: { az: 'iki sifariş də? kodum tərpənmədi.', en: 'two more orders? my code did not move.' },
      example: sum('2, 5, 1, 4, 3', '15'),
      meaning: {
        az: 'yalnız birinci sətir dəyişdi. loop yerlərin sayını özü bilir, ona görə 5 dəyərlə də, 500 dəyərlə də eyni kod işləyir.',
        en: 'only the first line changed. the loop knows how many places there are, so the same code works for 5 values and for 500.',
      },
      Picture: FiveInArray,
    },
  ],
}

const outFirst: Part = {
  title: { az: 'queue və stack: kim birinci çıxır?', en: 'queue and stack: who comes out first?' },
  paragraphs: [
    {
      az: 'queue növbədir: birinci gələn birinci çıxır (FIFO, first in, first out). stack üst-üstə yığındır: axırıncı gələn birinci çıxır (LIFO, last in, first out). array-də isə istədiyin yerə birbaşa baxırsan.',
      en: 'a queue is a line: first in, first out (FIFO). a stack is a pile: last in, first out (LIFO). and in an array you can go straight to any place you like.',
    },
    {
      az: '`new Queue<string>()` mətnlər üçün boş növbə yaradır. `var` yazanda C# tipi sağ tərəfdən özü başa düşür. növbəyə `Enqueue` ilə qoyulur, `Dequeue` ilə götürülür. stack-də bu işləri `Push` və `Pop` görür.',
      en: '`new Queue<string>()` makes an empty line for texts. with `var`, C# finds out the type from the right side. `Enqueue` puts something into the line, and `Dequeue` takes it out. for a stack these are `Push` and `Pop`.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə hansını işlətsin?', en: 'which one should lalə use?' },
  choices: [
    {
      label: { az: 'queue: müştərilər', en: 'a queue: customers' },
      mood: 'calm',
      says: { az: 'kamran əvvəl gəlib. qalanlar gözləsin.', en: 'kamran was here first. the rest can wait.' },
      example: ran('var line = new Queue<string>();\nline.Enqueue("kamran");\nline.Enqueue("dolma");\nConsole.WriteLine(line.Dequeue());', 'kamran'),
      meaning: {
        az: '`Dequeue` növbənin əvvəlindəkini götürür. kamran birinci gəlmişdi, birinci də çıxdı. növbədə dolma qaldı.',
        en: '`Dequeue` takes the one at the front. kamran came first and came out first. dolma is still in the line.',
      },
      Picture: FirstInLine,
    },
    {
      label: { az: 'stack: boşqablar', en: 'a stack: plates' },
      mood: 'happy',
      says: { az: 'göyü götürürəm, o üstdədir.', en: 'i take the blue one, it is on top.' },
      example: ran('var plates = new Stack<string>();\nplates.Push("red");\nplates.Push("blue");\nConsole.WriteLine(plates.Pop());', 'blue'),
      meaning: {
        az: '`Pop` ən üstdəkini götürür, yəni axırıncı qoyulanı. qırmızıya çatmaq üçün əvvəl göyü götürmək lazımdır.',
        en: '`Pop` takes the one on top, the last one that was put there. to get to the red one you have to take the blue one first.',
      },
      Picture: TopOfPile,
    },
    {
      label: { az: 'array: masalar', en: 'an array: tables' },
      mood: 'smug',
      says: { az: 'iki nömrəli masaya birbaşa gedirəm.', en: 'i walk straight to table number two.' },
      example: ran('int[] tables = { 4, 2, 6 };\nConsole.WriteLine(tables[2]);', '6'),
      meaning: {
        az: 'array-də sıra gözləmək yoxdur, nömrəni deyirsən və dəyəri görürsən. nömrələr 0-dan başlayır, ona görə `tables[2]` üçüncü yerdir.',
        en: 'nobody waits for a turn in an array: you say the number and see the value. the numbers start at 0, so `tables[2]` is the third place.',
      },
      Picture: AnyTable,
    },
  ],
}

const shapes: Part = {
  title: { az: 'xətti və xətti olmayan', en: 'linear and non-linear' },
  paragraphs: [
    {
      az: 'dəyərlər bir-birinin ardınca düzülübsə, struktur xəttidir (linear): array, linked list, stack, queue. bir dəyərdən bir neçə yol çıxa bilirsə, xətti deyil (non-linear): tree və graph.',
      en: 'when the values follow one another, the structure is linear: array, linked list, stack, queue. when several ways can lead on from one value, it is non-linear: tree and graph.',
    },
    {
      az: 'linked list, stack, queue və tree üçün bu mövzuda ayrıca dərslər var. burada hərəsinin formasını tanımaq bəsdir. aşağıdakılar kod deyil, sxemdir.',
      en: 'linked lists, stacks, queues and trees have their own lessons in this topic. here it is enough to recognise each shape. what you see below is a sketch and not code.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri nəyin içindən əssin?', en: 'what should xəzri blow through?' },
  choices: [
    {
      label: same('linked list'),
      mood: 'happy',
      says: { az: 'birindən o birinə, birindən o birinə!', en: 'from one to the next, to the next!' },
      example: steps('bread -> tea -> cake'),
      meaning: {
        az: 'hər element özündən sonrakının harada olduğunu bilir, qatarın vaqonları kimi. bir yol var, deməli xəttidir.',
        en: 'every element knows where the next one is, like the wagons of a train. there is only one way, so it is linear.',
      },
      Picture: Chain,
    },
    {
      label: same('tree'),
      mood: 'shocked',
      says: { az: 'yol ikiyə bölündü! hara əsim?', en: 'the way splits! where do i blow?' },
      example: steps('menu\n  drinks\n    tea\n    milk\n  sweets\n    cake'),
      meaning: {
        az: 'yuxarıda bir başlanğıc, altında budaqlar: menyu, bölmələr, içməlilər. kompüterdəki qovluqlar da ağacdır. xətti deyil.',
        en: 'one start at the top and branches below: the menu, its sections, the drinks. the folders on a computer are a tree too. it is non-linear.',
      },
      Picture: MenuTree,
    },
    {
      label: same('graph'),
      mood: 'smug',
      says: { az: 'burada dairə vurub qayıtmaq da olur!', en: 'here i can blow round in a circle!' },
      example: steps('samo - lale\nlale - kamran\nkamran - samo'),
      meaning: {
        az: 'graph-da hər kəs hər kəslə bağlı ola bilər: dostlar, yollar, xəritələr. ağacdan fərqi budur ki, dövrə vurub başladığın yerə qayıda bilərsən.',
        en: 'in a graph anything can be connected to anything: friends, roads, maps. unlike in a tree, you can go round and come back to where you started.',
      },
      Picture: FriendsGraph,
    },
  ],
}

const costs: Part = {
  title: { az: 'hər əməliyyatın qiyməti var', en: 'every operation has a price' },
  paragraphs: [
    {
      az: 'strukturlarla görülən işlər demək olar eynidir: bir elementə baxmaq (access), axtarmaq (search), əlavə etmək (insert), silmək (delete), hamısını gəzmək (traverse).',
      en: 'you do almost the same things with every structure: look at one element (access), look for a value (search), add (insert), remove (delete), and visit them all (traverse).',
    },
    {
      az: 'fərq addımların sayındadır. hər işdə ən sürətli olan struktur yoxdur: birində qazandığını o birində verirsən. 8 çay var, addımları sayaq.',
      en: 'the difference is the number of steps. no structure is the fastest at everything: what you win in one place, you pay in another. here are 8 teas, so let us count.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud nə etsin?', en: 'what should noxud do?' },
  choices: [
    {
      label: { az: 'array: 7-ciyə bax', en: 'array: look at the 7th' },
      mood: 'happy',
      says: { az: 'hop! düz üstünə düşdüm.', en: 'hop! landed right on it.' },
      example: steps('go to the 7th tea\n\n1 step'),
      meaning: {
        az: 'yerlər yan-yana və eyni ölçüdədir, ona görə kompüter 7-cinin yerini hesablayıb birbaşa gedir.',
        en: 'the places are next to each other and equally big, so the computer works out where the 7th one is and goes straight there.',
      },
      Picture: ArrayAccess,
    },
    {
      label: { az: 'linked list: 7-ciyə bax', en: 'linked list: look at the 7th' },
      mood: 'sleepy',
      says: { az: 'bir... iki... üç... yoruldum...', en: 'one... two... three... i am tired...' },
      example: steps('start at the first\ngo to the next, until the 7th\n\n7 elements visited'),
      meaning: {
        az: 'linked list-də nömrəyə birbaşa getmək olmur. növbəti elementin yerini yalnız ondan əvvəlki bilir, ona görə başdan başlayırsan.',
        en: 'you cannot jump to a number in a linked list. only the element before knows where the next one is, so you start at the beginning.',
      },
      Picture: ListAccess,
    },
    {
      label: { az: 'array: əvvələ əlavə et', en: 'array: add at the front' },
      mood: 'crying',
      says: { az: 'hamınız bir az sağa! səkkiziniz də!', en: 'everybody move over! all eight of you!' },
      example: steps('move 8 teas one place right\nput the new tea in front\n\n8 moves + 1'),
      meaning: {
        az: 'array-in yerləri bitişikdir, ona görə birinci yeri açmaq üçün hamı bir yer sürüşür. 1000 çay olsa, 1000 sürüşmə.',
        en: 'the places of an array stand close together, so everybody moves over to free the first one. with 1000 teas that is 1000 moves.',
      },
      Picture: ArrayFront,
    },
    {
      label: { az: 'linked list: əvvələ əlavə et', en: 'linked list: add at the front' },
      mood: 'smug',
      says: { az: 'mən qoşuldum, siz tərpənməyin.', en: 'i just joined, stay where you are.' },
      example: steps('link the new tea to the old first\n\n0 moves, 1 new link'),
      meaning: {
        az: 'yeni element köhnə birincini göstərir, heç kim yerindən tərpənmir. 1000 çayda da bu qədər iş var.',
        en: 'the new element points to the old first one, and nobody moves. with 1000 teas it is the same amount of work.',
      },
      Picture: ListFront,
    },
  ],
}

const choosing: Part = {
  title: { az: 'düzgün strukturu seçmək', en: 'choosing the right structure' },
  paragraphs: [
    {
      az: 'əvvəl özünə sual ver: ən çox nə edəcəyəm? gəliş sırası vacibdirsə, queue. axırıncını geri almaq lazımdırsa, stack. nömrə ilə baxırsansa, array. budaqlanırsa, tree.',
      en: 'ask yourself first: what will i do most often? if the order of arrival matters, take a queue. to get the last one back, a stack. to look things up by number, an array. if it branches, a tree.',
    },
    {
      az: 'bəzən nömrə yox, ad bilirsən. bunun üçün dictionary var: hər açara (key) bir dəyər (value) uyğun gəlir. `price["tea"] = 2;` “tea” açarına 2 qoyur, `price["tea"]` isə onu oxuyur.',
      en: 'sometimes you know a name and not a number. a dictionary is made for that: every key has its value. `price["tea"] = 2;` puts 2 under the key “tea”, and `price["tea"]` reads it.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma nəyi seçsin?', en: 'what should dolma pick?' },
  choices: [
    {
      label: { az: 'son dəyişikliyi geri al', en: 'undo the last change' },
      mood: 'calm',
      says: { az: 'geri.', en: 'back.' },
      example: ran('var words = new Stack<string>();\nwords.Push("tea");\nwords.Push("tae");\nConsole.WriteLine(words.Pop());', 'tae'),
      meaning: {
        az: 'mətn redaktorunda “geri al” həmişə axırıncı addımı götürür. bu, LIFO-dur, deməli stack.',
        en: '“undo” in a text editor always takes back the last step. that is LIFO, so it is a stack.',
      },
      Picture: UndoPile,
    },
    {
      label: { az: 'qiyməti ada görə tap', en: 'find a price by name' },
      mood: 'happy',
      says: { az: 'tort.', en: 'cake.' },
      example: ran('var price = new Dictionary<string, int>();\nprice["tea"] = 2;\nprice["cake"] = 5;\nConsole.WriteLine(price["cake"]);', '5'),
      meaning: {
        az: '`<string, int>` deyir ki, açar mətndir, dəyər tam ədəd. tortun neçənci olduğunu bilmək lazım deyil, adını deyirsən və qiyməti alırsan.',
        en: '`<string, int>` says that a key is a text and a value is a whole number. nobody needs to know the place of the cake: say its name and get its price.',
      },
      Picture: PriceByName,
    },
    {
      label: { az: 'masaya nömrə ilə bax', en: 'look at a table by number' },
      mood: 'sleepy',
      says: { az: 'sıfır.', en: 'zero.' },
      example: ran('int[] cups = { 4, 2, 6 };\nConsole.WriteLine(cups[0]);\nConsole.WriteLine(cups[2]);', '4\n6'),
      meaning: {
        az: 'masaların sayı dəyişmir və hərəsinin nömrəsi var. array məhz bunun üçündür. sayma 0-dan başlayır.',
        en: 'the number of tables does not change, and each one has a number. this is what an array is for. the count starts at 0.',
      },
      Picture: ByNumber,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'two-out', idea: 'order',
    example: ran('var numbers = new Queue<int>();\nnumbers.Enqueue(7);\nnumbers.Enqueue(3);\nnumbers.Enqueue(9);\nConsole.WriteLine(numbers.Dequeue());\nConsole.WriteLine(numbers.Dequeue());', '7\n3'),
    explanation: {
      az: 'queue FIFO-dur: giriş sırası ilə çıxır. 7 birinci girmişdi, 3 ikinci. 9 hələ növbədədir.',
      en: 'a queue is FIFO: they come out in the order they went in. 7 was first and 3 second. the 9 is still in the line.',
    },
  },
  {
    kind: 'output', id: 'push-between', idea: 'order',
    example: ran('var box = new Stack<int>();\nbox.Push(1);\nbox.Push(2);\nConsole.WriteLine(box.Pop());\nbox.Push(3);\nConsole.WriteLine(box.Pop());\nConsole.WriteLine(box.Pop());', '2\n3\n1'),
    explanation: {
      az: 'hər `Pop` həmin an üstdə olanı götürür: əvvəl 2, sonra təzə qoyulan 3. 1 lap altda idi, axırda çıxdı.',
      en: 'every `Pop` takes what is on top at that moment: first the 2, then the new 3. the 1 was at the very bottom and came out last.',
    },
  },
  {
    kind: 'choice', id: 'not-linear', idea: 'shape',
    question: { az: 'hansı data strukturu xətti deyil?', en: 'which data structure is not linear?' },
    options: [same('tree'), same('queue'), same('array'), same('linked list')],
    explanation: {
      az: 'ağacda bir elementdən bir neçə budaq çıxa bilər. qalan üçündə hər elementdən sonra ən çoxu bir element gəlir.',
      en: 'in a tree several branches can grow from one element. in the other three, at most one element follows each element.',
    },
  },
  {
    kind: 'output', id: 'by-key', idea: 'choosing',
    example: ran('var cups = new Dictionary<string, int>();\ncups["lale"] = 4;\ncups["samo"] = 1;\nint more = cups["lale"] - cups["samo"];\nConsole.WriteLine(more);', '3'),
    explanation: {
      az: 'hər ad açardır. `cups["lale"]` 4, `cups["samo"]` 1 verir, fərqi 3-dür.',
      en: 'every name is a key. `cups["lale"]` is 4, `cups["samo"]` is 1, and the difference is 3.',
    },
  },
  {
    kind: 'choice', id: 'printer', idea: 'choosing',
    question: {
      az: 'printerə 20 nəfər fayl göndərir. fayllar göndərilmə sırası ilə çap olunmalıdır. hansı struktur?',
      en: '20 people send files to a printer. the files must be printed in the order they were sent. which structure?',
    },
    options: [same('queue'), same('stack'), same('tree'), same('dictionary')],
    explanation: {
      az: 'birinci göndərilən birinci çap olunur: FIFO. stack olsaydı, axırıncı göndərən hamını qabaqlayardı.',
      en: 'first sent, first printed: FIFO. with a stack, whoever sends last would jump the line.',
    },
  },
  {
    kind: 'choice', id: 'front-inserts', idea: 'cost',
    question: {
      az: 'proqram siyahının əvvəlinə dəqiqədə yüzlərlə element əlavə edir, nömrə ilə isə heç nəyə baxmır. nə seçək və niyə?',
      en: 'a program adds hundreds of elements a minute to the front of a list, and never looks at one by its number. what do we take, and why?',
    },
    options: [
      { az: 'linked list, çünki heç kim sürüşmür', en: 'a linked list, because nobody has to move' },
      { az: 'array, çünki elementlər yerində qalır', en: 'an array, because nobody has to move' },
      { az: 'linked list, çünki 7-ciyə birbaşa gedir', en: 'a linked list, because it jumps to the 7th' },
      { az: 'array, çünki hər işdə ən sürətli odur', en: 'an array, because it is fastest at everything' },
    ],
    explanation: {
      az: 'array hər dəfə hamını sürüşdürərdi. linked list-in zəif yeri nömrə ilə baxmaqdır, o isə burada lazım deyil.',
      en: 'an array would move everybody every time. a linked list is weak at looking things up by number, but nobody needs that here.',
    },
  },
  {
    kind: 'choice', id: 'type-or-structure', idea: 'why',
    question: { az: 'bunlardan hansı data strukturu deyil?', en: 'which of these is not a data structure?' },
    options: [same('`int`'), same('array'), same('stack'), same('graph')],
    explanation: {
      az: '`int` data tipidir: bir tam ədəd. qalanları çoxlu dəyərin düzülüşüdür.',
      en: '`int` is a data type: one whole number. the others are ways to arrange many values.',
    },
  },
  {
    kind: 'choice', id: 'seat-numbers', idea: 'cost',
    question: {
      az: 'kinozalda 300 yer var, sayı dəyişmir. proqram gün boyu “120-ci yer boşdur?” kimi suallara cavab verir. nə seçək və niyə?',
      en: 'a cinema has 300 seats, and that never changes. all day a program answers questions like “is seat 120 free?”. what do we take, and why?',
    },
    options: [
      { az: 'array, çünki nömrə ilə birbaşa gedir', en: 'an array, because it goes straight to a number' },
      { az: 'linked list, çünki nömrə ilə birbaşa gedir', en: 'a linked list, because it goes straight to a number' },
      { az: 'stack, çünki axırıncı yer birinci satılır', en: 'a stack, because the last seat is sold first' },
      { az: 'tree, çünki yerlər budaqlara bölünür', en: 'a tree, because the seats split into branches' },
    ],
    explanation: {
      az: 'burada ən çox görülən iş nömrə ilə baxmaqdır, array-də bu, bir addımdır. linked list 120-ciyə bir-bir gedərdi.',
      en: 'the thing it does most is looking up a number, and in an array that is one step. a linked list would walk to seat 120 one by one.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-what', idea: 'why',
    question: { az: 'data strukturu nədir?', en: 'what is a data structure?' },
    options: [
      { az: 'çoxlu dəyəri düzmək və işlətmək yolu', en: 'a way to arrange many values and work with them' },
      { az: 'bir dəyərin tam, kəsr və ya mətn olması', en: 'whether one value is whole, a fraction or a text' },
      { az: 'proqramın addımlarının yazıldığı sıra', en: 'the order in which the steps of a program stand' },
    ],
    explanation: { az: 'bir dəyərin necə olduğunu data tipi deyir, addımların sırası isə alqoritmdir.', en: 'what one value is like is its data type, and the order of the steps is an algorithm.' },
  },
  {
    kind: 'choice', id: 'k-fifo-lifo', idea: 'order',
    question: { az: 'FIFO və LIFO nə deməkdir?', en: 'what do FIFO and LIFO mean?' },
    options: [
      { az: 'FIFO queue-dur: birinci gələn birinci çıxır. LIFO stack-dir', en: 'FIFO is a queue: first in, first out. LIFO is a stack' },
      { az: 'FIFO stack-dir: axırıncı gələn birinci çıxır. LIFO queue-dur', en: 'FIFO is a stack: last in, first out. LIFO is a queue' },
      { az: 'FIFO array-dir: istənilən yerə baxırsan. LIFO dictionary-dir', en: 'FIFO is an array: go to any place. LIFO is a dictionary' },
    ],
    explanation: { az: 'növbə və yığın: çayxanada ikisini də görmüsən.', en: 'a line and a pile: you have seen both in the tea house.' },
  },
  {
    kind: 'choice', id: 'k-best', idea: 'cost',
    question: { az: 'niyə hər yerdə eyni strukturu işlətmirik?', en: 'why do we not use the same structure everywhere?' },
    options: [
      { az: 'hər biri bir işdə sürətli, başqasında yavaşdır', en: 'each one is fast at some things and slow at others' },
      { az: 'hər biri proqramda yalnız bir dəfə işlədilə bilər', en: 'each one can only be used once in the same program' },
      { az: 'hər biri yalnız bir data tipi ilə işləyir', en: 'each one works with only one data type' },
    ],
    explanation: { az: 'ona görə əvvəl soruş: ən çox hansı əməliyyat lazım olacaq?', en: 'so ask first: which operation will i need most often?' },
  },
  {
    kind: 'choice', id: 'k-linear', idea: 'shape',
    question: { az: 'xətti və xətti olmayan struktur nə ilə fərqlənir?', en: 'how do linear and non-linear structures differ?' },
    options: [
      { az: 'xəttidə elementlər ardıcıldır, o birində yol budaqlana bilər', en: 'linear ones go in a row, in the others the way can branch' },
      { az: 'xəttidə yalnız ədədlər olur, o birində mətn də ola bilər', en: 'linear ones hold numbers, the others can hold text too' },
      { az: 'xətti həmişə sürətlidir, o biri isə həmişə yavaş işləyir', en: 'linear ones are always fast, the others are always slow' },
    ],
    explanation: { az: 'xətti: array, linked list, stack, queue. xətti olmayan: tree, graph.', en: 'linear: array, linked list, stack, queue. non-linear: tree, graph.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'data strukturu çoxlu dəyəri düzmək yoludur. ən yaxşısı yoxdur: ən çox gördüyün işə uyğun olanı seçirsən.',
    en: 'a data structure is a way to arrange many values. there is no best one: you pick the one that fits what you do most often.',
  },
  opening,
  parts: [why, outFirst, shapes, costs, choosing],
  mistakes: [
    {
      title: { az: 'növbə yerinə yığın', en: 'a pile in the place of a line' },
      wrong: ran('var line = new Stack<string>();\nline.Push("kamran");\nline.Push("dolma");\nline.Push("noxud");\nConsole.WriteLine(line.Pop());', 'noxud'),
      right: ran('var line = new Queue<string>();\nline.Enqueue("kamran");\nline.Enqueue("dolma");\nline.Enqueue("noxud");\nConsole.WriteLine(line.Dequeue());', 'kamran'),
      why: {
        az: 'dəyişənin adının `line` olması onu növbəyə çevirmir. C# səhv göstərmir, amma axırıncı gələn birinci çıxır.',
        en: 'calling the variable `line` does not make it one. C# shows no error, but the last one to come is the first one out.',
      },
    },
    {
      title: { az: 'boş növbədən götürmək', en: 'taking from an empty line' },
      wrong: ran('var line = new Queue<string>();\nConsole.WriteLine(line.Dequeue());', 'Unhandled exception. System.InvalidOperationException: Queue empty.'),
      right: ran('var line = new Queue<string>();\nif (line.Count == 0)\n{\n    Console.WriteLine("nobody");\n}', 'nobody'),
      why: {
        az: 'növbədə heç kim yoxdur, proqram isə birini istəyir və dayanır. `Count` elementlərin sayıdır, əvvəl onu yoxla.',
        en: 'nobody is in the line, but the program wants somebody, so it stops. `Count` is the number of elements: check it first.',
      },
    },
    {
      title: { az: 'dictionary-də olmayan açarı oxumaq', en: 'reading a key that is not there' },
      wrong: ran('var price = new Dictionary<string, int>();\nprice["tea"] = 2;\nConsole.WriteLine(price["soup"]);', "Unhandled exception. System.Collections.Generic.KeyNotFoundException: The given key 'soup' was not present in the dictionary."),
      right: ran('var price = new Dictionary<string, int>();\nprice["tea"] = 2;\nbool found = price.ContainsKey("soup");\nConsole.WriteLine(found);', 'False'),
      why: {
        az: 'menyuda şorba yoxdur. C# 0 qaytarmır, proqramı dayandırır. `ContainsKey` isə əvvəlcə soruşur: belə açar var? cavabı `true` və ya `false` olur.',
        en: 'there is no soup on the menu. C# does not give you a 0, it stops the program. `ContainsKey` asks first: is there such a key? the answer is `true` or `false`.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'data strukturu: çoxlu dəyərin düzülüşü. data tipi: bir dəyərin növü', en: 'data structure: how many values are arranged. data type: the kind of one value' },
      { az: 'queue: birinci gələn birinci çıxır (FIFO). stack: axırıncı gələn birinci çıxır (LIFO)', en: 'queue: first in, first out (FIFO). stack: last in, first out (LIFO)' },
      { az: 'xətti: array, linked list, stack, queue. xətti olmayan: tree, graph', en: 'linear: array, linked list, stack, queue. non-linear: tree, graph' },
      { az: 'array nömrə ilə tez tapır, əvvələ əlavə edəndə hamını sürüşdürür', en: 'an array is fast by number, and moves everybody when you add at the front' },
      { az: 'linked list əvvələ tez əlavə edir, amma n-ciyə bir-bir gedir', en: 'a linked list adds fast at the front, but walks to the nth element one by one' },
      { az: 'dictionary açara görə tapır: ad → qiymət', en: 'a dictionary finds things by a key: name → price' },
    ],
  },
  game: {
    kind: 'pairs',
    task: {
      az: 'lalə hər şeyi yenidən yığır. hansı iş üçün hansı struktur lazımdır?',
      en: 'lalə puts everything in its place again. which structure does each job need?',
    },
    pairs: [
      [{ az: 'ilk gələn ilk çay alır', en: 'the first to come gets the first tea' }, same('queue')],
      [{ az: 'təmiz qablar üst-üstə', en: 'clean plates on top of each other' }, same('stack')],
      [{ az: '10 masa, 0-dan 9-a qədər', en: '10 tables, from 0 to 9' }, same('array')],
      [{ az: 'adına görə telefon nömrəsi', en: 'a phone number by name' }, same('dictionary')],
      [{ az: 'menyu, bölmələr, içməlilər', en: 'a menu, its sections, the drinks' }, same('tree')],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Wikipedia: Data structure', url: 'https://en.wikipedia.org/wiki/Data_structure' },
    { title: 'Microsoft Learn: collections in C#', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/collections' },
  ],
}
