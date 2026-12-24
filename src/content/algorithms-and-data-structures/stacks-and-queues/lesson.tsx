import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  AllServed, BackToZero, CallStack, CameLate, Closed, FreePlaceUsed, FullArray, LeftOpen, LookedOnly,
  OpeningProps, Peeked, Popped, PoppedInArray, PushedInArray, Reversed, ServedRound,
} from './pictures'

// The engine can't run collections, so the output comes from a real run with dotnet.
const ran = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// Noxud takes the plate from the bottom of the pile.
const opening: Scene = {
  cast: { left: 'noxud', behind: 'nergiz', right: 'dolma' },
  Props: OpeningProps,
  shots: [
    {
      seconds: 2, speaker: 'nergiz', moods: { nergiz: 'happy', noxud: 'calm', dolma: 'calm' },
      text: { az: 'təmiz boşqablar üst-üstədir.', en: 'clean plates, in a neat pile.' },
    },
    {
      seconds: 2, speaker: 'noxud', moods: { noxud: 'smug', nergiz: 'calm' },
      text: { az: 'mənə ən altdakı lazımdır.', en: 'i want the one at the bottom.' },
    },
    { seconds: 1.4, moods: { noxud: 'shocked', nergiz: 'shocked', dolma: 'shocked' } },
    {
      seconds: 2, speaker: 'nergiz', moods: { nergiz: 'furious', noxud: 'crying' },
      text: { az: 'yığından yalnız üstdəki götürülür!', en: 'you only ever take from the top!' },
    },
    {
      seconds: 1.4, speaker: 'dolma', moods: { dolma: 'smug', nergiz: 'sleepy', noxud: 'crying' },
      text: { az: 'üst.', en: 'top.' },
    },
  ],
}

const redBlue = 'var box = new Stack<string>();\nbox.Push("red");\nbox.Push("blue");\n'

const stack: Part = {
  title: { az: 'stack: hər şey üstdə olur', en: 'stack: everything happens at the top' },
  paragraphs: [
    {
      az: 'stack-də axırıncı gələn birinci çıxır (LIFO). üç əməliyyatı var: `Push` üstə qoyur, `Pop` üstdəkini götürüb verir, `Peek` isə götürmədən baxır. altdakılara birbaşa çatmaq olmur.',
      en: 'in a stack the last one in is the first one out (LIFO). it has three operations: `Push` puts something on top, `Pop` takes the top one off and gives it to you, and `Peek` looks at it without taking it. you cannot get at the ones below.',
    },
    {
      az: '`new Stack<string>()` mətnlər üçün, `new Stack<int>()` tam ədədlər üçün boş stack yaradır. `var` yazanda C# tipi özü başa düşür. `Console.WriteLine(...)` ekrana çıxarır, `;` addımı bitirir.',
      en: '`new Stack<string>()` makes an empty stack for texts, and `new Stack<int>()` one for whole numbers. with `var` C# finds out the type by itself. `Console.WriteLine(...)` prints, and `;` ends a step.',
    },
    {
      az: '`Count` neçə element qaldığını deyir. boş stack-dən `Pop` etmək olmaz, ona görə şübhən varsa, əvvəl soruş: `if (box.Count == 0)`, yəni “əgər heç nə qalmayıbsa”.',
      en: '`Count` says how many elements are left. you cannot `Pop` an empty stack, so when in doubt ask first: `if (box.Count == 0)`, “if nothing is left”.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz yığınla nə etsin?', en: 'what should nərgiz do with the pile?' },
  choices: [
    {
      label: same('`Pop`'),
      mood: 'happy',
      says: { az: 'göyü götürdüm, qırmızı qaldı.', en: 'i took the blue one, red is left.' },
      example: ran(`${redBlue}Console.WriteLine(box.Pop());\nConsole.WriteLine(box.Count);`, 'blue\n1'),
      meaning: {
        az: '`Pop` iki iş görür: üstdəkini stack-dən çıxarır və onu qaytarır. ona görə `Count` 2-dən 1-ə düşdü.',
        en: '`Pop` does two things: it takes the top one off the stack and returns it. that is why `Count` went from 2 to 1.',
      },
      Picture: Popped,
    },
    {
      label: same('`Peek`'),
      mood: 'calm',
      says: { az: 'baxdım, əlimi vurmadım.', en: 'i had a look and touched nothing.' },
      example: ran(`${redBlue}Console.WriteLine(box.Peek());\nConsole.WriteLine(box.Count);`, 'blue\n2'),
      meaning: {
        az: 'eyni dəyər çıxır, amma göy yerində qalır: `Count` yenə 2-dir. imtahanda bu fərqə diqqət et.',
        en: 'the same value is printed, but the blue one stays: `Count` is still 2. watch out for this difference in an exam.',
      },
      Picture: Peeked,
    },
    {
      label: { az: 'hamısını boşalt', en: 'empty it' },
      mood: 'smug',
      says: { az: 'a, b, c qoydum. gör necə çıxır!', en: 'i put in a, b, c. watch them come out!' },
      example: ran('var box = new Stack<string>();\nbox.Push("a");\nbox.Push("b");\nbox.Push("c");\nwhile (box.Count > 0)\n{\n    Console.WriteLine(box.Pop());\n}', 'c\nb\na'),
      meaning: {
        az: '`while` loop-u stack boşalana qədər dönür. sıra tərsinə çevrildi: nəyisə tərsinə düzmək lazımdırsa, stack yada düşsün.',
        en: 'the `while` loop goes on until the stack is empty. the order is reversed: whenever you need to turn something round, think of a stack.',
      },
      Picture: Reversed,
    },
  ],
}

const laleSamo = 'var q = new Queue<string>();\nq.Enqueue("lale");\nq.Enqueue("samo");\n'

const queue: Part = {
  title: { az: 'queue: axırda dur, əvvəldən çıx', en: 'queue: join at the back, leave at the front' },
  paragraphs: [
    {
      az: 'queue-da birinci gələn birinci çıxır (FIFO). iki ucu var: `Enqueue` axıra (back) əlavə edir, `Dequeue` əvvəldən (front) götürür. `Peek` və `Count` burada da var, `Peek` növbənin əvvəlindəkinə baxır.',
      en: 'in a queue the first one in is the first one out (FIFO). it has two ends: `Enqueue` adds at the back, and `Dequeue` takes from the front. `Peek` and `Count` are here too, and `Peek` looks at the one at the front.',
    },
    {
      az: 'stack-də və queue-da bu əməliyyatlar elementlərin sayından asılı deyil: O(1). çünki heç vaxt ortaya toxunmuruq, yalnız uclara.',
      en: 'for stacks and queues these operations do not depend on the number of elements: O(1). we never touch the middle, only the ends.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo növbəyə necə çay versin?', en: 'how should samo serve the line?' },
  choices: [
    {
      label: { az: 'hamıya', en: 'everybody' },
      mood: 'happy',
      says: { az: 'sıra ilə! hamıya çatar.', en: 'one by one! there is enough for all.' },
      example: ran(`${laleSamo}q.Enqueue("noxud");\nwhile (q.Count > 0)\n{\n    Console.WriteLine(q.Dequeue());\n}`, 'lale\nsamo\nnoxud'),
      meaning: {
        az: 'giriş sırası ilə çıxış sırası eynidir. stack ilə əsas fərq budur: orada sıra tərsinə çevrilirdi.',
        en: 'they come out in the order they went in. this is the main difference from a stack, which turned the order round.',
      },
      Picture: AllServed,
    },
    {
      label: { az: 'noxud gec gəlir', en: 'noxud comes late' },
      mood: 'calm',
      says: { az: 'gec gəldin? axıra keç, bala.', en: 'late? to the back of the line, kid.' },
      example: ran(`${laleSamo}Console.WriteLine(q.Dequeue());\nq.Enqueue("noxud");\nConsole.WriteLine(q.Dequeue());`, 'lale\nsamo'),
      meaning: {
        az: 'noxud lalə çıxandan sonra gəldi, amma samo ondan əvvəl növbədə idi. noxud hələ gözləyir.',
        en: 'noxud came after lalə had left, but samo was in the line before that. noxud is still waiting.',
      },
      Picture: CameLate,
    },
    {
      label: { az: 'iki dəfə `Peek`', en: '`Peek` twice' },
      mood: 'sleepy',
      says: { az: 'yenə lalə? hə, mən baxırdım...', en: 'lalə again? oh, i was only looking...' },
      example: ran(`${laleSamo}Console.WriteLine(q.Peek());\nConsole.WriteLine(q.Peek());\nConsole.WriteLine(q.Count);`, 'lale\nlale\n2'),
      meaning: {
        az: '`Peek` növbəni irəli aparmır, ona görə ikinci dəfə də lalə görünür və heç kim çıxmır.',
        en: '`Peek` does not move the line forward, so it shows lalə again, and nobody leaves.',
      },
      Picture: LookedOnly,
    },
  ],
}

const stackInside: Part = {
  title: { az: 'stack-in içi: array və `top`', en: 'inside a stack: an array and `top`' },
  paragraphs: [
    {
      az: 'stack-i özümüz də düzəldə bilərik: dəyərlər array-də durur, `top` isə növbəti boş yerin nömrəsidir. `new int[3]` nömrələri 0, 1, 2 olan 3 yer açır, hamısında 0 var. `{ 7, 4, 0 }` isə yerləri dərhal bu dəyərlərlə doldurur. bu üsulda `top` elə elementlərin sayına bərabərdir.',
      en: 'we can build a stack ourselves: the values are in an array, and `top` is the number of the next free place. `new int[3]` makes 3 places with the numbers 0, 1 and 2, and a 0 in each, while `{ 7, 4, 0 }` fills the places with these values right away. built like this, `top` is also the number of elements.',
    },
    {
      az: 'push: dəyəri `top` nömrəli yerə yaz, `top`-u 1 artır. pop: əvvəl `top`-u 1 azalt, sonra oradakını oxu. heç nə sürüşmür. dolu stack-ə qoymağa stack overflow, boş stack-dən götürməyə stack underflow deyilir.',
      en: 'push: write the value at place `top`, then make `top` 1 bigger. pop: first make `top` 1 smaller, then read what is there. nothing has to move. pushing on a full stack is called stack overflow, and popping an empty one stack underflow.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran içəri baxır. nə baş verir?', en: 'kamran looks inside. what is going on?' },
  choices: [
    {
      label: { az: 'iki dəfə push', en: 'push twice' },
      mood: 'calm',
      says: { az: 'yeddi, dörd. növbəti boş yer: 2.', en: 'seven, four. the next free place: 2.' },
      example: ran('int[] box = new int[3];\nint top = 0;\nbox[top] = 7;\ntop = top + 1;\nbox[top] = 4;\ntop = top + 1;\nConsole.WriteLine(top);', '2'),
      meaning: {
        az: '0 nömrəli yerə 7, 1 nömrəli yerə isə 4 düşdü. `top` 2-dir: iki element var və növbəti dəyər 2 nömrəli yerə yazılacaq.',
        en: 'the 7 went to place number 0 and the 4 to place number 1. `top` is 2: there are two elements, and the next value goes to place number 2.',
      },
      Picture: PushedInArray,
    },
    {
      label: same('pop'),
      mood: 'smug',
      says: { az: 'dördü götürdüm. izi hələ qalıb!', en: 'i took the 4. its trace is still there!' },
      example: ran('int[] box = { 7, 4, 0 };\nint top = 2;\ntop = top - 1;\nConsole.WriteLine(box[top]);\nConsole.WriteLine(top);', '4\n1'),
      meaning: {
        az: '4 array-dən silinmədi, amma `top` 1 oldu, deməli o yer artıq boş sayılır. növbəti push onun üstünə yazacaq.',
        en: 'the 4 was not wiped from the array, but `top` is 1, so that place counts as free. the next push will write over it.',
      },
      Picture: PoppedInArray,
    },
    {
      label: { az: 'dolu array-ə push', en: 'push when it is full' },
      mood: 'shocked',
      says: { az: 'yer yoxdur! boşqab havada qaldı!', en: 'no room! the plate is hanging in the air!' },
      example: ran('int[] box = { 7, 4, 9 };\nint top = 3;\nbox[top] = 5;\ntop = top + 1;\nConsole.WriteLine(top);', 'Unhandled exception. System.IndexOutOfRangeException: Index was outside the bounds of the array.'),
      meaning: {
        az: '3 yer dolub, 3 nömrəli yer isə yoxdur. dolu stack-ə qoymağa stack overflow, boşdan götürməyə stack underflow deyilir. C#-ın hazır `Stack`-i dolanda özü böyüyür: dəyərləri daha böyük array-ə köçürür. yalnız belə push uzun çəkir, qalanları O(1)-dir.',
        en: 'all 3 places are taken, and there is no place number 3. putting something on a full stack is called stack overflow, and taking from an empty one stack underflow. the ready `Stack` of C# grows by itself when it is full: it copies the values to a bigger array. only such a push takes long, the others are O(1).',
      },
      Picture: FullArray,
    },
  ],
}

const queueInside: Part = {
  title: { az: 'queue-nun içi: dairəvi array', en: 'inside a queue: a circular array' },
  paragraphs: [
    {
      az: 'queue üçün iki nömrə lazımdır: `front` kimin çıxacağını, `back` yeni gələnin yerini göstərir. biri çıxandan sonra hamını sürüşdürmək əvəzinə `front`-u irəli çəkirik.',
      en: 'a queue needs two numbers: `front` says who leaves next, and `back` where the new one goes. when somebody leaves we do not move everybody, we move `front` forward.',
    },
    {
      az: 'onda əvvəldə boş yerlər qalır. onları işlətmək üçün axırıncı yerdən sonra yenə 0-a qayıdırıq: buna circular queue deyilir. `%` bölmənin qalığını verir: `(2 + 1) % 3` 0-dır, çünki 3 ədədi 3-ə tam bölünür. `(1 + 1) % 3` isə 2-dir: 2 ədədi 3-dən kiçikdir, ona görə olduğu kimi qalır.',
      en: 'that leaves free places at the beginning. to use them we go back to 0 after the last place: this is called a circular queue. `%` is what is left after a division: 3 divided by 3 leaves nothing, so `(2 + 1) % 3` is 0. and `(1 + 1) % 3` is 2: a 2 is smaller than 3, so it stays as it is.',
    },
    {
      az: 'aşağıda iki köməkçi var: `string.Join(" ", line)` array-in dəyərlərini bir sətrə yığır, `for (int i = 0; i < 3; i++)` isə bloku 3 dəfə təkrarlayır.',
      en: 'two helpers appear below: `string.Join(" ", line)` puts the values of an array into one line, and `for (int i = 0; i < 3; i++)` repeats a block 3 times.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri dairə vurur. hansı an?', en: 'xəzri goes round. which moment?' },
  choices: [
    {
      label: { az: '`back` axıra çatdı', en: '`back` is at the end' },
      mood: 'happy',
      says: { az: 'divar? yox, dönüb əvvələ qayıdıram!', en: 'a wall? no, i turn back to the start!' },
      example: ran('int[] line = { 7, 4, 0 };\nint back = 2;\nline[back] = 9;\nback = (back + 1) % 3;\nConsole.WriteLine(back);', '0'),
      meaning: {
        az: '9 axırıncı yerə yazıldı. `back + 1` 3 olardı, 3 nömrəli yer isə yoxdur. `3 % 3` 0-dır, yəni növbəti gələn 0 nömrəli yerə baxacaq.',
        en: 'the 9 went to the last place. `back + 1` would be 3, but there is no place number 3. `3 % 3` is 0, so the next one will look at place number 0.',
      },
      Picture: BackToZero,
    },
    {
      label: { az: 'yeni gələn 0-a yazılır', en: 'the new one goes to 0' },
      mood: 'smug',
      says: { az: 'boş yer tapdım. qabağa keçməmişəm!', en: 'found a free place. i did not jump the line!' },
      example: ran('int[] line = { 0, 4, 9 };\nint front = 1;\nint back = 0;\nline[back] = 5;\nback = (back + 1) % 3;\nConsole.WriteLine(string.Join(" ", line));\nConsole.WriteLine(line[front]);', '5 4 9\n4'),
      meaning: {
        az: '5 array-in əvvəlindədir, amma növbədə axırıncıdır: `front` hələ 4-ü göstərir. sıra budur: 4, 9, 5.',
        en: 'the 5 stands first in the array but last in the line: `front` still points to the 4. the order is 4, 9, 5.',
      },
      Picture: FreePlaceUsed,
    },
    {
      label: { az: 'üçü də çıxır', en: 'all three leave' },
      mood: 'calm',
      says: { az: 'bir dövrə vurdum, heç kim qalmadı.', en: 'one round, and nobody is left.' },
      example: ran('int[] line = { 5, 4, 9 };\nint front = 1;\nfor (int i = 0; i < 3; i++)\n{\n    Console.WriteLine(line[front]);\n    front = (front + 1) % 3;\n}', '4\n9\n5'),
      meaning: {
        az: 'çap olunanda `front` 1, 2, 0 idi. heç bir dəyər yerindən tərpənmədi, ona görə queue-dan götürmək O(1)-dir.',
        en: '`front` was 1, 2 and 0 when they were printed. no value ever moved, and that is why taking from a queue is O(1).',
      },
      Picture: ServedRound,
    },
  ],
}

const parentheses = (text: string, prints: string) =>
  ran(`string text = "${text}";\nvar s = new Stack<char>();\nforeach (char sign in text)\n{\n    if (sign == '(') s.Push(sign);\n    else s.Pop();\n}\nConsole.WriteLine(s.Count);`, prints)

const uses: Part = {
  title: { az: 'harada işlədilir?', en: 'where are they used?' },
  paragraphs: [
    {
      az: 'stack axırıncıya qayıtmaq lazım olan yerdədir: “geri al” düyməsi, mötərizələrin yoxlanması, funksiyaların çağırılması. queue növbə olan yerdədir: printer, sifarişlər, serverə gələn sorğular. bir funksiya başqasını çağıranda özü gözləyir, axırıncı çağırılan birinci bitir. gözləyən çağırışlar call stack-də durur.',
      en: 'a stack is where you have to get back to the last thing: the “undo” button, checking parentheses, calling functions. a queue is where things wait for their turn: a printer, orders, requests to a server. when a function calls another one, the caller waits, and the last one called finishes first. the waiting calls are kept on the call stack.',
    },
    {
      az: 'mötərizələri belə yoxlayırıq: `(` gələndə push, əks halda (`else`) pop. axırda stack boşdursa, hamısı bağlanıb. `char` bir simvoldur, tək dırnaqda yazılır, `foreach` isə mətnin simvollarını bir-bir verir. `void MakeTea()` funksiyanı qurur, `MakeTea();` onu çağırır.',
      en: 'this is how we check parentheses: push for a `(`, otherwise (`else`) pop. if the stack is empty at the end, they are all closed. a `char` is one character, written between single quotes, and `foreach` gives you the characters of a text one by one. `void MakeTea()` builds a function, and `MakeTea();` calls it.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud nəyi yoxlasın?', en: 'what should noxud check?' },
  choices: [
    {
      label: same('`(())`'),
      mood: 'happy',
      says: { az: 'iki açdım, iki bağladım. tər-təmiz!', en: 'two opened, two closed. all clean!' },
      example: parentheses('(())', '0'),
      meaning: {
        az: 'push, push, pop, pop. axırda 0 element qaldı, deməli hər mötərizənin cütü var.',
        en: 'push, push, pop, pop. 0 elements are left, so every parenthesis has its partner.',
      },
      Picture: Closed,
    },
    {
      label: same('`(()`'),
      mood: 'crying',
      says: { az: 'biri açıq qalıb! soyuq gəlir!', en: 'one is still open! there is a draught!' },
      example: parentheses('(()', '1'),
      meaning: {
        az: 'stack-də bir `(` qaldı, onu bağlayan yoxdur. artıq `)` olsaydı, boş stack-dən `Pop` edərdik və proqram dayanardı, onu ayrıca yoxlamaq lazımdır.',
        en: 'one `(` is left on the stack, and nothing closes it. with a `)` too many we would `Pop` an empty stack and the program would stop, so that needs its own check.',
      },
      Picture: LeftOpen,
    },
    {
      label: { az: 'funksiya çağırışları', en: 'function calls' },
      mood: 'smug',
      says: { az: 'çay gözləsin, əvvəl su qaynasın!', en: 'tea has to wait, the water goes first!' },
      example: ran('MakeTea();\n\nvoid MakeTea()\n{\n    Console.WriteLine("start");\n    Boil();\n    Console.WriteLine("end");\n}\nvoid Boil()\n{\n    Console.WriteLine("boil");\n}', 'start\nboil\nend'),
      meaning: {
        az: '`Boil` çağırılanda `MakeTea` yarımçıq gözləyir. axırıncı çağırılan birinci bitir: bu, call stack-dir. özünü dayanmadan çağıran funksiya onu doldurur, bu xəta da stack overflow adlanır.',
        en: 'when `Boil` is called, `MakeTea` waits half done. the last one called is the first to finish: this is the call stack. a function that keeps calling itself fills it up, and that error is called stack overflow as well.',
      },
      Picture: CallStack,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'pop-plus-peek', idea: 'stack',
    example: ran('var s = new Stack<int>();\ns.Push(4);\ns.Push(6);\nint sum = s.Pop() + s.Peek();\nConsole.WriteLine(sum);\nConsole.WriteLine(s.Count);', '10\n1'),
    explanation: {
      az: '`Pop` 6-nı götürür, indi üstdə 4 var. `Peek` 4-ə baxır, amma götürmür: `6 + 4`, stack-də 1 element.',
      en: '`Pop` takes the 6, and now the 4 is on top. `Peek` looks at the 4 but leaves it: `6 + 4`, with 1 element left.',
    },
  },
  {
    kind: 'output', id: 'back-in-line', idea: 'queue',
    example: ran('var q = new Queue<int>();\nq.Enqueue(1);\nq.Enqueue(2);\nq.Enqueue(3);\nint first = q.Dequeue();\nq.Enqueue(first);\nConsole.WriteLine(q.Peek());\nConsole.WriteLine(q.Count);', '2\n3'),
    explanation: {
      az: '1 əvvəldən çıxıb axıra qayıdır: 2, 3, 1. sayı dəyişmir, əvvəldə isə indi 2 var.',
      en: 'the 1 leaves at the front and joins at the back again: 2, 3, 1. there are still three, and the 2 is at the front now.',
    },
  },
  {
    kind: 'output', id: 'stack-to-queue', idea: 'queue',
    example: ran('var s = new Stack<int>();\nvar q = new Queue<int>();\ns.Push(1);\ns.Push(2);\ns.Push(3);\nq.Enqueue(s.Pop());\nq.Enqueue(s.Pop());\nConsole.WriteLine(q.Dequeue());\nConsole.WriteLine(s.Peek());', '3\n1'),
    explanation: {
      az: 'stack-dən əvvəl 3, sonra 2 çıxır və növbəyə bu sıra ilə girir. növbənin əvvəlində 3 var, stack-də isə 1 qalır.',
      en: 'the 3 leaves the stack first, then the 2, and they join the queue in this order. the 3 is at the front of the queue, and the 1 is left on the stack.',
    },
  },
  {
    kind: 'output', id: 'round-of-five', idea: 'circular',
    example: ran('int back = 3;\nfor (int i = 0; i < 3; i++)\n{\n    back = (back + 1) % 5;\n}\nConsole.WriteLine(back);', '1'),
    explanation: {
      az: '3-dən sonra 4, 0, 1. `5 % 5` 0 verir, ona görə axırıncı yerdən sonra əvvələ qayıdırıq.',
      en: 'after 3 come 4, 0 and 1. `5 % 5` is 0, so after the last place we are back at the start.',
    },
  },
  {
    kind: 'choice', id: 'top-means', idea: 'inside',
    question: {
      az: 'stack array ilə qurulub, `top` növbəti boş yerin nömrəsidir. indi `top` 5-dir. neçə element var və növbəti pop hansı yeri oxuyur?',
      en: 'a stack is built on an array, and `top` is the number of the next free place. now `top` is 5. how many elements are there, and which place does the next pop read?',
    },
    options: [
      { az: '5 element, 4 nömrəli yer', en: '5 elements, place number 4' },
      { az: '5 element, 5 nömrəli yer', en: '5 elements, place number 5' },
      { az: '4 element, 4 nömrəli yer', en: '4 elements, place number 4' },
      { az: '6 element, 5 nömrəli yer', en: '6 elements, place number 5' },
    ],
    explanation: {
      az: '0-dan 4-ə qədər 5 yer doludur. pop əvvəl `top`-u azaldır: 4, sonra oranı oxuyur.',
      en: 'places 0 to 4 are taken, so 5 elements. a pop first makes `top` smaller: 4, and then reads that place.',
    },
  },
  {
    kind: 'choice', id: 'browser-back', idea: 'uses',
    question: {
      az: 'brauzerin “geri” düyməsi səni axırıncı baxdığın səhifəyə qaytarır. səhifələr nədə saxlanmalıdır?',
      en: 'the “back” button of a browser takes you to the page you saw last. where should the pages be kept?',
    },
    options: [
      { az: 'stack-də, çünki axırıncı gələn birinci çıxır', en: 'in a stack, because the last one in is first out' },
      { az: 'queue-da, çünki birinci gələn birinci çıxır', en: 'in a queue, because the first one in is first out' },
      { az: 'queue-da, çünki axırıncı gələn birinci çıxır', en: 'in a queue, because the last one in is first out' },
      { az: 'stack-də, çünki birinci gələn birinci çıxır', en: 'in a stack, because the first one in is first out' },
    ],
    explanation: {
      az: 'axırıncı baxdığın səhifəyə birinci qayıdırsan: LIFO. queue səni ən köhnə səhifəyə aparardı.',
      en: 'you go back to the page you saw last first: LIFO. a queue would take you to the oldest page.',
    },
  },
  {
    kind: 'choice', id: 'still-open', idea: 'uses',
    question: {
      az: 'mötərizələri stack ilə yoxlayırıq. `(()(` mətnindən sonra stack-də neçə element qalır?',
      en: 'we check parentheses with a stack. how many elements are left on it after the text `(()(`?',
    },
    options: [same('2'), same('1'), same('3'), same('0')],
    explanation: {
      az: 'push, push, pop, push: elementlərin sayı 1, 2, 1, 2 olur. iki mötərizə bağlanmayıb.',
      en: 'push, push, pop, push: the number of elements goes 1, 2, 1, 2. two parentheses are still open.',
    },
  },
  {
    kind: 'choice', id: 'why-circular', idea: 'circular',
    question: { az: 'queue-nu array ilə quranda niyə dairə vururuq?', en: 'why do we go round in a circle when a queue is built on an array?' },
    options: [
      { az: 'çıxanların boş yerləri yenidən işlənsin deyə', en: 'so that the places of those who left are used again' },
      { az: 'axırıncı gələn birinci çıxa bilsin deyə', en: 'so that the last one to come can be the first to leave' },
      { az: 'array lazım olanda özü böyüyə bilsin deyə', en: 'so that the array can grow by itself when it has to' },
      { az: 'dəyərlər kiçikdən böyüyə düzülsün deyə', en: 'so that the values are put in order of size' },
    ],
    explanation: {
      az: 'dairə olmasa, `back` axıra çatanda əvvəldə boş yer olsa belə, yeni gələnə yer tapılmazdı.',
      en: 'without the circle there would be no room for a new one once `back` gets to the end, even with free places at the start.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-pop-peek', idea: 'stack',
    question: { az: '`Pop` ilə `Peek` nə ilə fərqlənir?', en: 'how are `Pop` and `Peek` different?' },
    options: [
      { az: 'ikisi də üstdəkini verir, amma `Pop` onu stack-dən çıxarır', en: 'both give you the top one, but `Pop` also takes it off' },
      { az: 'ikisi də üstdəkini çıxarır, amma `Peek` onu geri qaytarmır', en: 'both take the top one off, but `Peek` does not return it' },
      { az: '`Pop` üstdəkini verir, `Peek` isə ən altdakını göstərir', en: '`Pop` gives you the top one, `Peek` shows the bottom one' },
    ],
    explanation: { az: '`Peek`-dən sonra `Count` dəyişmir.', en: 'after a `Peek` the `Count` is the same.' },
  },
  {
    kind: 'choice', id: 'k-cost', idea: 'inside',
    question: { az: '`Push`, `Pop`, `Enqueue`, `Dequeue` niyə O(1) sayılır?', en: 'why do `Push`, `Pop`, `Enqueue` and `Dequeue` count as O(1)?' },
    options: [
      { az: 'yalnız uclarda işləyir, heç nəyi sürüşdürmür', en: 'they only work at the ends, and nothing moves' },
      { az: 'bütün dəyərləri əvvəlcədən sıraya düzür', en: 'they put all the values in order beforehand' },
      { az: 'stack və queue-da cəmi bir element ola bilər', en: 'a stack or a queue can hold only one element' },
    ],
    explanation: { az: 'array-in əvvəlindən silmək O(n) idi, burada isə yalnız `front` dəyişir.', en: 'deleting at the front of an array was O(n), but here only `front` changes.' },
  },
  {
    kind: 'choice', id: 'k-overflow', idea: 'inside',
    question: { az: 'stack overflow və stack underflow nədir?', en: 'what are stack overflow and stack underflow?' },
    options: [
      { az: 'overflow: dolu stack-ə qoymaq. underflow: boşdan götürmək', en: 'overflow: pushing on a full stack. underflow: popping an empty one' },
      { az: 'overflow: boş stack-dən götürmək. underflow: doluya qoymaq', en: 'overflow: popping an empty stack. underflow: pushing on a full one' },
      { az: 'overflow: ortadan götürmək. underflow: ortaya qoymaq', en: 'overflow: taking from the middle. underflow: putting into the middle' },
    ],
    explanation: { az: 'özünü dayanmadan çağıran funksiya da call stack-i belə doldurur.', en: 'a function that keeps calling itself fills up the call stack the same way.' },
  },
  {
    kind: 'choice', id: 'k-call-stack', idea: 'uses',
    question: { az: 'funksiya çağırışları niyə stack ilə idarə olunur?', en: 'why are function calls kept on a stack?' },
    options: [
      { az: 'axırıncı çağırılan birinci bitir və çağırana qayıdır', en: 'the last one called ends first and goes back to its caller' },
      { az: 'birinci çağırılan birinci bitir və növbədən çıxır', en: 'the first one called ends first and leaves the line' },
      { az: 'hamısı eyni anda işləyir və eyni anda da bitir', en: 'they all run at the same time and end at the same time' },
    ],
    explanation: { az: '`MakeTea` `Boil`-u gözləyirdi: LIFO.', en: '`MakeTea` was waiting for `Boil`: LIFO.' },
  },
]

const fourInLine = 'var q = new Queue<int>();\nq.Enqueue(1);\nq.Enqueue(2);\nq.Enqueue(3);\nq.Enqueue(4);\n'

export const lesson: Lesson = {
  mainIdea: {
    az: 'stack-də axırıncı gələn, queue-da birinci gələn birinci çıxır. ikisi də yalnız uclarla işləyir, ona görə sürətlidir.',
    en: 'the last one in leaves a stack first, and the first one in leaves a queue first. both only work at their ends, and that makes them fast.',
  },
  opening,
  parts: [stack, queue, stackInside, queueInside, uses],
  mistakes: [
    {
      title: { az: 'boş stack-dən götürmək', en: 'popping an empty stack' },
      wrong: ran('var box = new Stack<int>();\nbox.Push(7);\nbox.Pop();\nConsole.WriteLine(box.Pop());', 'Unhandled exception. System.InvalidOperationException: Stack empty.'),
      right: ran('var box = new Stack<int>();\nbox.Push(7);\nbox.Pop();\nif (box.Count == 0)\n{\n    Console.WriteLine("empty");\n}', 'empty'),
      why: {
        az: 'bir element var idi, birinci `Pop` onu götürdü. ikinciyə heç nə qalmadı və proqram dayandı. götürməzdən əvvəl `Count`-a bax.',
        en: 'there was one element, and the first `Pop` took it. nothing was left for the second one, and the program stopped. look at `Count` before you take.',
      },
    },
    {
      title: { az: 'boşalan növbəni `for` ilə saymaq', en: 'counting a shrinking line with `for`' },
      wrong: ran(`${fourInLine}for (int i = 0; i < q.Count; i++)\n{\n    Console.WriteLine(q.Dequeue());\n}`, '1\n2'),
      right: ran(`${fourInLine}while (q.Count > 0)\n{\n    Console.WriteLine(q.Dequeue());\n}`, '1\n2\n3\n4'),
      why: {
        az: '`i` böyüyür, `Count` isə hər `Dequeue`-dan sonra kiçilir. ikisi 2-də görüşür və növbənin yarısı qalır. “hələ boş deyil” şərti bu tələyə düşmür.',
        en: '`i` goes up while `Count` goes down with every `Dequeue`. they meet at 2, and half of the line is left. the condition “not empty yet” does not fall into this trap.',
      },
    },
    {
      title: { az: '`Dequeue` yerinə `Peek`', en: '`Peek` in the place of `Dequeue`' },
      wrong: ran(`${laleSamo}string first = q.Peek();\nstring second = q.Peek();\nConsole.WriteLine(second);`, 'lale'),
      right: ran(`${laleSamo}string first = q.Dequeue();\nstring second = q.Dequeue();\nConsole.WriteLine(second);`, 'samo'),
      why: {
        az: '`Peek` heç kimi növbədən çıxarmır, ona görə ikinci dəfə də birinci adam görünür. növbə irəli getsin deyə `Dequeue` lazımdır.',
        en: '`Peek` takes nobody out of the line, so the second time you see the first one again. you need `Dequeue` for the line to move.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'stack: LIFO. `Push` üstə qoyur, `Pop` üstdən götürür', en: 'stack: LIFO. `Push` puts on top, `Pop` takes from the top' },
      { az: 'queue: FIFO. `Enqueue` axıra qoyur, `Dequeue` əvvəldən götürür', en: 'queue: FIFO. `Enqueue` adds at the back, `Dequeue` takes from the front' },
      { az: '`Peek` baxır, götürmür. götürməzdən əvvəl `Count`-u yoxla', en: '`Peek` looks and does not take. check `Count` before you take' },
      { az: 'array ilə stack: `top` növbəti boş yerin nömrəsidir', en: 'a stack on an array: `top` is the number of the next free place' },
      { az: '3 yerlik circular queue: `back = (back + 1) % 3`', en: 'a circular queue with 3 places: `back = (back + 1) % 3`' },
      { az: 'qoymaq, götürmək və baxmaq O(1)-dir', en: 'adding, taking and peeking are O(1)' },
      { az: 'stack: geri al, mötərizələr, call stack. queue: printer, sifarişlər', en: 'stack: undo, parentheses, the call stack. queue: a printer, orders' },
    ],
  },
  game: {
    kind: 'serve',
    task: {
      az: 'hər müştəri bir neçə əməliyyat deyir. axırıncısı nə verir? çay soyumamış cavab ver!',
      en: 'every customer names a few operations. what does the last one give? answer before the tea gets cold!',
    },
    customers: [
      { who: 'lale', order: same('`Push(1)`, `Push(2)`, `Pop()`'), answers: [same('2'), same('1'), same('3')] },
      { who: 'samo', order: same('`Enqueue(1)`, `Enqueue(2)`, `Dequeue()`'), answers: [same('1'), same('2'), same('3')] },
      { who: 'kamran', order: same('`Push(5)`, `Push(6)`, `Peek()`, `Pop()`'), answers: [same('6'), same('5'), same('11')] },
      { who: 'nergiz', order: same('`Enqueue(4)`, `Enqueue(8)`, `Dequeue()`, `Dequeue()`'), answers: [same('8'), same('4'), same('12')] },
      { who: 'noxud', order: same('`Push(1)`, `Push(2)`, `Push(3)`, `Pop()`, `Pop()`'), answers: [same('2'), same('1'), same('3')] },
      { who: 'xezri', order: same('`Enqueue(3)`, `Enqueue(9)`, `Peek()`, `Count`'), answers: [same('2'), same('1'), same('3')] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: Stack<T>', url: 'https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.stack-1' },
    { title: 'Microsoft Learn: Queue<T>', url: 'https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.queue-1' },
  ],
}
