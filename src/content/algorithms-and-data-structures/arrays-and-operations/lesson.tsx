import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  AllThree, Biggest, ChangedHook, DeleteFirst, DeleteLast, DeleteThird, FirstHook, FoundAtOnce, FoundAtTheEnd,
  InsertEnd, InsertFront, InsertMiddle, LastHook, NoSuchHook, NotFound, OneTooFar, OpeningProps, Overwritten,
} from './pictures'

// The engine can't run arrays, so the output comes from a real run with dotnet.
const ran = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const outOfRange = 'Unhandled exception. System.IndexOutOfRangeException: Index was outside the bounds of the array.'

// Kamran says "the first hook", noxud hears "number 1", and the hooks start at 0.
const opening: Scene = {
  cast: { left: 'noxud', behind: 'kamran', right: 'xezri' },
  Props: OpeningProps,
  shots: [
    {
      seconds: 2.4, speaker: 'kamran', moods: { kamran: 'calm', noxud: 'happy' },
      text: { az: 'paltom birinci asılqandadır.', en: 'my coat is on the first hook.' },
    },
    {
      seconds: 2, speaker: 'noxud', moods: { noxud: 'happy', kamran: 'calm' },
      text: { az: '1 nömrə! buyur, geyin.', en: 'number 1! here, put it on.' },
    },
    {
      seconds: 2.2, speaker: 'kamran', moods: { kamran: 'furious', noxud: 'shocked', xezri: 'shocked' },
      text: { az: 'bu nədir? bu, xəzrinin köynəyidir!', en: 'what is this? it is xəzri\'s sweater!' },
    },
    {
      seconds: 2.2, speaker: 'xezri', moods: { xezri: 'smug', kamran: 'shocked', noxud: 'calm' },
      text: { az: 'burada sayma 0-dan başlayır!', en: 'the hooks start at 0 in here!' },
    },
    { seconds: 1.4, moods: { kamran: 'loving', noxud: 'happy', xezri: 'happy' } },
  ],
}

const hook = (index: number, prints: string) =>
  ran(`int[] hooks = { 40, 12, 7, 25 };\nConsole.WriteLine(hooks[${index}]);`, prints)

const index: Part = {
  title: { az: 'index: yerin nömrəsi', en: 'the index: the number of a place' },
  paragraphs: [
    {
      az: 'array eyni tipli dəyərlərin yan-yana durduğu sıradır. `int[] hooks` tam ədədlər (`int`) üçün belə bir sıra açır, adı `hooks`. `{ }` içində 4 dəyər var: paltoların nömrələri.',
      en: 'an array is a row of values of the same type, side by side. `int[] hooks` makes such a row for whole numbers (`int`), with the name `hooks`. between the `{ }` are 4 values: the numbers of the coats.',
    },
    {
      az: 'hər yerin nömrəsinə index deyilir və sayma 0-dan başlayır. index başlanğıcdan neçə addım uzaqda olduğunu göstərir: birinci yer elə başlanğıcdadır, yəni 0 addım.',
      en: 'the number of a place is called its index, and the count starts at 0. an index says how many steps you are away from the start: the first place is right at the start, so 0 steps.',
    },
    {
      az: '4 yer varsa, axırıncı index 3-dür, yəni `Length - 1`. `hooks.Length` yerlərin sayıdır. `Console.WriteLine(...)` ekrana çıxarır, `;` addımı bitirir.',
      en: 'with 4 places the last index is 3, which is `Length - 1`. `hooks.Length` is the number of places. `Console.WriteLine(...)` prints, and `;` ends a step.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə hansı asılqana baxsın?', en: 'which hook should lalə look at?' },
  choices: [
    {
      label: same('`hooks[0]`'),
      mood: 'happy',
      says: { az: 'sıfır! qapının lap yanındakı.', en: 'zero! the one right by the door.' },
      example: hook(0, '40'),
      meaning: {
        az: '0 birinci yerdir. kompüter ora birbaşa gedir, başqa yerlərə baxmır. array nə qədər uzun olsa da, bu, bir addımdır.',
        en: '0 is the first place. the computer goes straight there without looking at the others. however long the array is, this is one step.',
      },
      Picture: FirstHook,
    },
    {
      label: same('`hooks[3]`'),
      mood: 'calm',
      says: { az: 'üç, yəni dördüncü. öyrəşirsən.', en: 'three, so the fourth. you get used to it.' },
      example: hook(3, '25'),
      meaning: {
        az: 'dördüncü yerin index-i 3-dür. axırıncı yerə həmişə `hooks[hooks.Length - 1]` ilə çatmaq olur, neçə yer olduğunu bilməsən də.',
        en: 'the fourth place has index 3. `hooks[hooks.Length - 1]` always gets you to the last one, even when you do not know how many there are.',
      },
      Picture: LastHook,
    },
    {
      label: same('`hooks[4]`'),
      mood: 'shocked',
      says: { az: 'orada asılqan yoxdur, divardır!', en: 'there is no hook there, only the wall!' },
      example: hook(4, outOfRange),
      meaning: {
        az: '4 yer var, amma 4 nömrəli yer yoxdur. kod işə düşür və bu sətirdə dayanır: “index array-in hüdudundan kənardadır”. buna exception deyilir.',
        en: 'there are 4 places, but no place number 4. the code starts and stops at this line: the index is outside the array. this is called an exception.',
      },
      Picture: NoSuchHook,
    },
    {
      label: same('`hooks[1] = 99`'),
      mood: 'smug',
      says: { az: '12 getdi, 99 gəldi. yer həmin yerdir.', en: '12 is gone, 99 is here. same hook.' },
      example: ran('int[] hooks = { 40, 12, 7, 25 };\nhooks[1] = 99;\nConsole.WriteLine(hooks[1]);\nConsole.WriteLine(hooks.Length);', '99\n4'),
      meaning: {
        az: 'hər yer ayrıca bir dəyişən kimidir: `=` köhnə dəyərin yerinə yenisini qoyur. qonşular və yerlərin sayı dəyişmir.',
        en: 'every place is like a variable of its own: `=` puts a new value where the old one was. its neighbours and the number of places stay the same.',
      },
      Picture: ChangedHook,
    },
  ],
}

const walk: Part = {
  title: { az: 'array-i gəzmək', en: 'walking through an array' },
  paragraphs: [
    {
      az: 'hər dəyərə bir dəfə baxmağa traverse deyilir. bunun üçün `for` loop-u var: `i` 0-dan başlayır, `i < teas.Length` olduqca dönür, `i++` onu hər dəfə 1 artırır. `teas[i]` hazırkı yerdəki dəyərdir.',
      en: 'visiting every value once is called traversing. a `for` loop does it: `i` starts at 0, the loop goes on while `i < teas.Length`, and `i++` makes it 1 bigger each time. `teas[i]` is the value in the current place.',
    },
    {
      az: '`i` yerin nömrəsidir, `teas[i]` isə yerin içindəki. ikisini qarışdırmaq ən çox görülən səhvlərdəndir.',
      en: '`i` is the number of the place, and `teas[i]` is what is in it. mixing up the two is one of the most common mistakes.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo masaları necə gəzsin?', en: 'how should samo walk past the tables?' },
  choices: [
    {
      label: same('`i < teas.Length`'),
      mood: 'happy',
      says: { az: 'üç masa, üç dayanacaq. hamısı isti.', en: 'three tables, three stops. all hot.' },
      example: ran('int[] teas = { 3, 8, 5 };\nfor (int i = 0; i < teas.Length; i++)\n{\n    Console.WriteLine(teas[i]);\n}', '3\n8\n5'),
      meaning: {
        az: '`Length` 3-dür, `i` 0, 1, 2 olur. 3 olanda `3 < 3` `false` verir və loop bitir. hər yerə məhz bir dəfə baxıldı.',
        en: '`Length` is 3, so `i` is 0, 1 and 2. at 3, `3 < 3` is `false` and the loop ends. every place was visited exactly once.',
      },
      Picture: AllThree,
    },
    {
      label: same('`i <= teas.Length`'),
      mood: 'shocked',
      says: { az: 'dördüncü masa hanı? çay yerə töküldü!', en: 'where is table four? tea on the floor!' },
      example: ran('int[] teas = { 3, 8, 5 };\nfor (int i = 0; i <= teas.Length; i++)\n{\n    Console.WriteLine(teas[i]);\n}', `3\n8\n5\n${outOfRange}`),
      meaning: {
        az: '`<=` loop-u bir dəfə artıq döndərir. üç dəyər çap olunur, sonra `teas[3]` axtarılır, o isə yoxdur. bir artıq və ya bir əskik addıma off-by-one səhvi deyilir.',
        en: 'with `<=` the loop goes round once too often. three values are printed, then it looks for `teas[3]`, which does not exist. one step too many or too few is called an off-by-one error.',
      },
      Picture: OneTooFar,
    },
    {
      label: { az: 'ən böyüyünü tap', en: 'find the biggest' },
      mood: 'smug',
      says: { az: 'səkkiz çay! rekord bu masadadır.', en: 'eight teas! this table has the record.' },
      example: ran('int[] teas = { 3, 8, 5 };\nint most = teas[0];\nfor (int i = 1; i < teas.Length; i++)\n{\n    if (teas[i] > most)\n    {\n        most = teas[i];\n    }\n}\nConsole.WriteLine(most);', '8'),
      meaning: {
        az: 'birinci dəyəri ən böyük sayırıq, sonra qalanlarına baxırıq. daha böyüyü çıxanda `most` dəyişir: 3, 8, 8. loop 1-dən başlayır, çünki 0-a artıq baxmışıq.',
        en: 'we take the first value as the biggest one and look at the rest. when a bigger one comes, `most` changes: 3, 8, 8. the loop starts at 1, because place 0 was already used.',
      },
      Picture: Biggest,
    },
  ],
}

const searching = (wanted: number, prints: string) =>
  ran(`int[] coats = { 40, 12, 7, 25 };\nint wanted = ${wanted};\nint i = 0;\nwhile (i < coats.Length\n    && coats[i] != wanted)\n{\n    i = i + 1;\n}\nConsole.WriteLine(i);`, prints)

const search: Part = {
  title: { az: 'axtarmaq və addımları saymaq', en: 'searching, and counting the steps' },
  paragraphs: [
    {
      az: 'dəyəri bilirik, yerini bilmirik. onda başdan bir-bir baxırıq: tapana və ya array bitənə qədər. buna linear search deyilir. kodda `&&` “və” deməkdir, `!=` “fərqlidir”.',
      en: 'we know the value but not its place. so we look at one after another from the start, until we find it or the array ends. this is a linear search. in the code `&&` means “and”, and `!=` means “is different from”.',
    },
    {
      az: 'neçə yerə baxacağımız bəxtdən asılıdır. ən yaxşı halda (best case) 1, ən pis halda (worst case) hamısına: n element üçün n addım. bu O(n) yazılır. index ilə baxmaq isə həmişə bir addımdır: O(1).',
      en: 'how many places we look at depends on luck. in the best case it is 1, and in the worst case all of them: n steps for n elements. this is written O(n). looking something up by its index is always one step: O(1).',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran hansı paltonu axtarsın?', en: 'which coat should kamran look for?' },
  choices: [
    {
      label: { az: '40 nömrəli palto', en: 'coat number 40' },
      mood: 'smug',
      says: { az: 'ilk baxışda tapdım. istedad!', en: 'found it at first sight. pure talent!' },
      example: searching(40, '0'),
      meaning: {
        az: 'birinci yerdə idi, loop heç dönmədi. cavab 0-dır, yəni index. best case: cəmi bir yoxlama.',
        en: 'it was in the first place, and the loop never went round. the answer is 0, the index. the best case: one check.',
      },
      Picture: FoundAtOnce,
    },
    {
      label: { az: '25 nömrəli palto', en: 'coat number 25' },
      mood: 'sleepy',
      says: { az: 'yenə də axırıncı... həmişə axırıncı...', en: 'the last one again... always the last...' },
      example: searching(25, '3'),
      meaning: {
        az: '4 yerin hamısına baxmalı olduq. 1000 palto olsa, 1000 yoxlama. O(n) məhz bunu deyir: iş elementlərin sayı ilə birlikdə artır.',
        en: 'we had to look at all 4 places. with 1000 coats that is 1000 checks. this is what O(n) says: the work grows with the number of elements.',
      },
      Picture: FoundAtTheEnd,
    },
    {
      label: { az: '99 nömrəli palto', en: 'coat number 99' },
      mood: 'furious',
      says: { az: 'burada belə palto yoxdur! oğurlanıb!', en: 'no such coat here! somebody stole it!' },
      example: searching(99, '4'),
      meaning: {
        az: '“yoxdur” demək üçün də hamısına baxmaq lazımdır. `i` 4 oldu, yəni `Length`-ə çatdı: bu, “tapılmadı” deməkdir. `i < coats.Length` olmasaydı, proqram array-dən kənara çıxardı.',
        en: 'even to say “it is not here” we have to look at them all. `i` became 4, the same as `Length`, and that means “not found”. without `i < coats.Length` the program would run past the end.',
      },
      Picture: NotFound,
    },
  ],
}

const inserting = (moves: string, place: number, prints: string) =>
  ran(`int[] line = { 4, 7, 9, 0 };\n${moves}line[${place}] = 5;\nConsole.WriteLine(string.Join(" ", line));`, prints)

const insert: Part = {
  title: { az: 'araya əlavə etmək', en: 'squeezing a value in' },
  paragraphs: [
    {
      az: 'array-in yerləri bitişikdir. araya dəyər salmaq üçün ondan sonrakıları bir yer sağa sürüşdürüb yer açmalısan. burada axırıncı 0 “boş yer” deməkdir, əlavə etdiyimiz isə 5-dir.',
      en: 'the places of an array stand close together. to squeeze a value in, everything after it has to move one place to the right. here the 0 at the end means “free place”, and the new value is 5.',
    },
    {
      az: 'sürüşdürmə axırdan başlayır: əvvəl axırıncı boş yerə keçir, sonra ondan əvvəlki. `string.Join(" ", line)` array-in dəyərlərini aralarında boşluqla bir sətrə yığır.',
      en: 'start moving from the end: first the last value goes into the free place, then the one before it. `string.Join(" ", line)` puts the values of the array into one line with spaces between them.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz 5-i hara salsın?', en: 'where should nərgiz squeeze in the 5?' },
  choices: [
    {
      label: { az: '1 nömrəli yerə', en: 'at place 1' },
      mood: 'happy',
      says: { az: 'bir az sıxılın, qonaq gəlib!', en: 'move over a little, we have a guest!' },
      example: inserting('line[3] = line[2];\nline[2] = line[1];\n', 1, '4 5 7 9'),
      meaning: {
        az: '9 sağa keçdi, sonra 7. 1 nömrəli yer açıldı və 5 ora düşdü. iki sürüşmə, bir yazma.',
        en: 'the 9 moved right, then the 7. place 1 was free, and the 5 went in. two moves and one write.',
      },
      Picture: InsertMiddle,
    },
    {
      label: { az: 'lap əvvələ', en: 'at the very front' },
      mood: 'sleepy',
      says: { az: 'hamı ayağa qalxsın... hamı...', en: 'everybody up, please... everybody...' },
      example: inserting('line[3] = line[2];\nline[2] = line[1];\nline[1] = line[0];\n', 0, '5 4 7 9'),
      meaning: {
        az: 'ən pis hal: bütün dəyərlər sürüşür. n dəyər varsa, n sürüşmə, yəni O(n).',
        en: 'the worst case: every value has to move. for n values that is n moves, so O(n).',
      },
      Picture: InsertFront,
    },
    {
      label: { az: 'axıra', en: 'at the end' },
      mood: 'loving',
      says: { az: 'axıra keçdi, heç kimə dəymədi. nəzakətli!', en: 'went to the end. so polite!' },
      example: inserting('', 3, '4 7 9 5'),
      meaning: {
        az: 'ən yaxşı hal: boş yer varsa, heç nə sürüşmür. bir addım, O(1).',
        en: 'the best case: when there is a free place at the end, nothing moves. one step, O(1).',
      },
      Picture: InsertEnd,
    },
    {
      label: { az: 'əvvəldən sürüşdür', en: 'move from the front' },
      mood: 'crying',
      says: { az: '9 hanı? üstünə 7 oturub!', en: 'where is the 9? a 7 sat down on it!' },
      example: inserting('line[2] = line[1];\nline[3] = line[2];\n', 1, '4 5 7 7'),
      meaning: {
        az: 'əvvəl 7 9-un üstünə yazıldı və 9 itdi. ikinci sətir artıq 7-ni köçürdü. səhv mesajı yoxdur, data isə pozulub.',
        en: 'the 7 was written over the 9 first, and the 9 was lost. the second line then copied the 7. there is no error message, but the data is broken.',
      },
      Picture: Overwritten,
    },
  ],
}

const deleting = (moves: string, prints: string) =>
  ran(`int[] line = { 4, 7, 9, 2 };\nint count = 4;\n${moves}count = count - 1;\nConsole.WriteLine(string.Join(" ", line));\nConsole.WriteLine(count);`, prints)

const remove: Part = {
  title: { az: 'silmək: yer qalır, dəyər gedir', en: 'deleting: the place stays, the value goes' },
  paragraphs: [
    {
      az: 'array-in ölçüsü yaranandan sonra dəyişmir, ona görə yeri kəsib atmaq olmur. silinən dəyərdən sonrakılar bir yer sola sürüşür, bu dəfə soldan başlayaraq.',
      en: 'the size of an array never changes once it is made, so you cannot cut a place out. the values after the deleted one move one place to the left, this time starting from the left.',
    },
    {
      az: 'axırda bir artıq yer qalır və içində köhnə dəyər durur. neçə dəyərin həqiqi olduğunu ayrıca dəyişəndə saxlayırıq: `count`. özü böyüyən siyahılar C#-da var, onlar başqa dərslərdədir.',
      en: 'one place too many is left at the end, with an old value in it. how many values are real is kept in a variable of its own: `count`. C# also has lists that grow by themselves, and other lessons show them.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri hansı dəyəri uçursun?', en: 'which value should xəzri blow away?' },
  choices: [
    {
      label: { az: 'birincini', en: 'the first' },
      mood: 'happy',
      says: { az: 'vıyyy! hamı bir addım sola!', en: 'whoosh! everybody one step left!' },
      example: deleting('line[0] = line[1];\nline[1] = line[2];\nline[2] = line[3];\n', '7 9 2 2\n3'),
      meaning: {
        az: '4 getdi, qalan üçü sürüşdü. axırdakı ikinci 2 köhnə qalıqdır: `count` 3-dür, deməli yalnız ilk üç dəyər sayılır. ən pis hal, O(n).',
        en: 'the 4 is gone, and the other three moved. the second 2 at the end is left over: `count` is 3, so only the first three values are real. the worst case, O(n).',
      },
      Picture: DeleteFirst,
    },
    {
      label: { az: 'üçüncünü', en: 'the third' },
      mood: 'calm',
      says: { az: 'bu dəfə yüngül əsdim.', en: 'only a light breeze this time.' },
      example: deleting('line[2] = line[3];\n', '4 7 2 2\n3'),
      meaning: {
        az: '9-dan sonra bir dəyər var idi, bir sürüşmə bəs etdi. ondan əvvəlkilər yerində qalır.',
        en: 'there was only one value after the 9, so one move was enough. the values before it stay where they are.',
      },
      Picture: DeleteThird,
    },
    {
      label: { az: 'axırıncını', en: 'the last' },
      mood: 'smug',
      says: { az: 'apardım! amma hələ görünür, hə?', en: 'took it! and you can still see it, right?' },
      example: deleting('', '4 7 9 2\n3'),
      meaning: {
        az: 'heç nə sürüşmədi, yalnız `count` azaldı: O(1). 2 hələ yaddaşdadır, amma `count`-dan kənarda qalıb, növbəti əlavə onun üstünə yazılacaq.',
        en: 'nothing moved, only `count` went down: O(1). the 2 is still in memory, but outside `count`, and the next insert will write over it.',
      },
      Picture: DeleteLast,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'index-and-length', idea: 'index',
    example: ran('int[] a = { 6, 2, 9, 4 };\nConsole.WriteLine(a[2]);\nConsole.WriteLine(a.Length);', '9\n4'),
    explanation: {
      az: 'index 0-dan başlayır: 0-da 6, 1-də 2, 2-də 9. `Length` isə yerlərin sayıdır, axırıncı index deyil.',
      en: 'the index starts at 0: 6 is at 0, 2 at 1 and 9 at 2. `Length` is the number of places and not the last index.',
    },
  },
  {
    kind: 'choice', id: 'last-of-twelve', idea: 'index',
    question: { az: 'array-də 12 yer var. axırıncı dəyərin index-i neçədir?', en: 'an array has 12 places. what is the index of the last value?' },
    options: [same('11'), same('12'), same('13'), same('10')],
    explanation: {
      az: '0-dan 11-ə qədər düz 12 nömrə var. `a[12]` exception verərdi.',
      en: 'from 0 to 11 there are exactly 12 numbers. `a[12]` would give an exception.',
    },
  },
  {
    kind: 'output', id: 'copy-places', idea: 'index',
    example: ran('int[] a = { 1, 2, 3 };\na[0] = a[2];\na[2] = a[0] + 1;\nConsole.WriteLine(a[0]);\nConsole.WriteLine(a[2]);', '3\n4'),
    explanation: {
      az: 'əvvəl `a[0]` 3 olur. ikinci sətir artıq bu yeni 3-ü götürür: `3 + 1`, yəni 4. bir sətirdən sonra array { 3, 2, 3 } idi.',
      en: 'first `a[0]` becomes 3. the next line already uses this new 3: `3 + 1`, so 4. after one line the array was { 3, 2, 3 }.',
    },
  },
  {
    kind: 'output', id: 'count-big', idea: 'walk',
    example: ran('int[] a = { 5, 1, 4 };\nint big = 0;\nfor (int i = 0; i < a.Length; i++)\n{\n    if (a[i] > 3)\n    {\n        big = big + 1;\n    }\n}\nConsole.WriteLine(big);', '2'),
    explanation: {
      az: 'loop dəyərləri toplamır, sayır. 5 və 4 3-dən böyükdür, 1 isə yox: cavab 2.',
      en: 'the loop does not add the values up, it counts. 5 and 4 are greater than 3 and 1 is not, so 2.',
    },
  },
  {
    kind: 'choice', id: 'search-worst', idea: 'search',
    question: {
      az: '200 dəyərlik array-də linear search axtarılan dəyəri tapmadı. neçə dəyərə baxdı?',
      en: 'a linear search in an array of 200 values did not find what it wanted. how many values did it look at?',
    },
    options: [
      { az: '200, çünki hamısını yoxlamalı idi', en: '200, because it had to check them all' },
      { az: '1, çünki index-ə birbaşa gedir', en: '1, because it goes straight to the index' },
      { az: '100, çünki orta hesabla yarısı bəsdir', en: '100, because half is enough on average' },
      { az: '0, çünki belə dəyər heç yox idi', en: '0, because there was no such value' },
    ],
    explanation: {
      az: 'sonuncu dəyərə də baxmadan “yoxdur” demək olmaz. bu, worst case-dir: O(n).',
      en: 'you cannot say “it is not here” before you have looked at the last value too. this is the worst case: O(n).',
    },
  },
  {
    kind: 'output', id: 'shift-left', idea: 'delete',
    example: ran('int[] a = { 8, 3, 6, 1 };\na[1] = a[2];\na[2] = a[3];\nConsole.WriteLine(string.Join(" ", a));', '8 6 1 1'),
    explanation: {
      az: '3 silinir: 6 və 1 bir yer sola keçir. axırıncı yerdə köhnə 1 qalır, array qısalmır.',
      en: 'the 3 is deleted: 6 and 1 move one place to the left. the old 1 stays in the last place, because the array does not get shorter.',
    },
  },
  {
    kind: 'choice', id: 'cheapest', idea: 'insert',
    question: {
      az: 'array-də 50 dəyər və axırda boş yerlər var. hansı əməliyyat ən çox sürüşmə tələb edir?',
      en: 'an array has 50 values and free places at the end. which operation needs the most moves?',
    },
    options: [
      { az: '0 nömrəli yerə yeni dəyər salmaq', en: 'squeezing a new value in at place 0' },
      { az: 'axırıncı dəyərdən sonra yenisini yazmaq', en: 'writing a new value after the last one' },
      { az: '49 nömrəli yerdəki dəyəri silmək', en: 'deleting the value at place 49' },
      { az: '25 nömrəli yerin dəyərini dəyişmək', en: 'changing the value at place 25' },
    ],
    explanation: {
      az: 'əvvələ salanda 50 dəyərin hamısı sürüşür. qalan üçündə heç nə yerindən tərpənmir.',
      en: 'at the front all 50 values have to move. in the other three nothing moves at all.',
    },
  },
  {
    kind: 'choice', id: 'shift-order', idea: 'insert',
    question: {
      az: 'yer açmaq üçün dəyərləri sağa sürüşdürürük. niyə axırdan başlayırıq?',
      en: 'we move values to the right to make room. why do we start from the end?',
    },
    options: [
      { az: 'yoxsa dəyər hələ köçməmiş dəyərin üstünə yazılar', en: 'or a value is written over one that has not moved yet' },
      { az: 'yoxsa loop bir dəfə artıq dönər və exception olar', en: 'or the loop goes round too often and there is an exception' },
      { az: 'yoxsa array-in uzunluğu hər addımda bir azalar', en: 'or the array gets one place shorter with every step' },
      { az: 'yoxsa sürüşmələrin sayı iki dəfə çox olar', en: 'or it takes twice as many moves' },
    ],
    explanation: {
      az: 'axırda boş yer var, deməli orada itəsi heç nə yoxdur. hər sürüşmə sonra gələn üçün yer açır.',
      en: 'there is a free place at the end, so nothing can get lost there. every move makes room for the next one.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-zero', idea: 'index',
    question: { az: 'array-in birinci dəyərinin index-i niyə 0-dır?', en: 'why is 0 the index of the first value?' },
    options: [
      { az: 'index başlanğıcdan neçə addım uzaq olduğunu deyir', en: 'the index says how many steps it is from the start' },
      { az: 'birinci yer həmişə boş saxlanılır, dəyər ondan sonradır', en: 'the first place is always kept free, the values come after' },
      { az: '0 dəyərin hələ yazılmadığını bildirən işarədir', en: '0 is a sign that no value was written there yet' },
    ],
    explanation: { az: 'birinci dəyər elə başlanğıcdadır: 0 addım.', en: 'the first value is right at the start: 0 steps.' },
  },
  {
    kind: 'choice', id: 'k-o', idea: 'search',
    question: { az: 'O(1) və O(n) nə deməkdir?', en: 'what do O(1) and O(n) mean?' },
    options: [
      { az: 'O(1): iş saydan asılı deyil. O(n): iş sayla birlikdə artır', en: 'O(1): the work does not grow. O(n): it grows with the size' },
      { az: 'O(1): bir element var. O(n): elementlərin sayı bəlli deyil', en: 'O(1): there is one element. O(n): nobody knows how many' },
      { az: 'O(1): birinci elementi tapır. O(n): axırıncı elementi tapır', en: 'O(1): it finds the first element. O(n): it finds the last one' },
    ],
    explanation: { az: '`a[5]` O(1)-dir, linear search isə ən pis halda O(n).', en: '`a[5]` is O(1), and a linear search is O(n) in the worst case.' },
  },
  {
    kind: 'choice', id: 'k-off-by-one', idea: 'walk',
    question: { az: 'array-i gəzən loop-da niyə `<=` yox, `<` yazılır?', en: 'why `<` and not `<=` in a loop through an array?' },
    options: [
      { az: 'axırıncı index `Length - 1`-dir, `Length` adlı yer yoxdur', en: 'the last index is `Length - 1`, there is no place `Length`' },
      { az: '`<=` yalnız `while` ilə işləyir, `for` onu qəbul etmir', en: '`<=` only works with `while`, a `for` does not take it' },
      { az: '`<` yazanda loop axırıncı dəyəri qəsdən buraxmış olur', en: 'with `<` the loop leaves out the last value on purpose' },
    ],
    explanation: { az: '`<=` loop-u bir addım artıq aparır: IndexOutOfRangeException.', en: '`<=` goes one step too far: an IndexOutOfRangeException.' },
  },
  {
    kind: 'choice', id: 'k-insert-cost', idea: 'insert',
    question: { az: 'array-in ortasına dəyər salmaq niyə bahalıdır?', en: 'why is it expensive to insert into the middle of an array?' },
    options: [
      { az: 'ondan sonrakı bütün dəyərlər bir yer sürüşməlidir', en: 'all the values after it have to move one place' },
      { az: 'ondan əvvəlki bütün dəyərlər silinib yenidən yazılır', en: 'all the values before it are deleted and written again' },
      { az: 'ortadakı index-i tapmaq üçün hamısını saymaq lazımdır', en: 'you have to count them all to find the middle index' },
    ],
    explanation: { az: 'yerlər bitişikdir. axıra əlavə edəndə isə sürüşən olmur.', en: 'the places stand close together. at the end nothing has to move.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'array nömrələnmiş yerlərin sırasıdır: index ilə baxmaq bir addımdır, axtarmaq və araya salmaq isə dəyərlərin sayı qədər iş ola bilər.',
    en: 'an array is a row of numbered places: looking up an index is one step, but searching and squeezing values in can take as many steps as there are values.',
  },
  opening,
  parts: [index, walk, search, insert, remove],
  mistakes: [
    {
      title: { az: 'birinci dəyəri 1-də axtarmaq', en: 'looking for the first value at 1' },
      wrong: ran('int[] cups = { 5, 6, 7 };\nint first = cups[1];\nConsole.WriteLine(first);', '6'),
      right: ran('int[] cups = { 5, 6, 7 };\nint first = cups[0];\nConsole.WriteLine(first);', '5'),
      why: {
        az: 'C# səhv göstərmir, çünki 1 nömrəli yer də var. noxud da paltonu belə səhv salmışdı.',
        en: 'C# shows no error, because there is a place number 1 as well. this is how noxud mixed up the coats.',
      },
    },
    {
      title: { az: '`Length`-i index kimi işlətmək', en: 'using `Length` as an index' },
      wrong: ran('int[] cups = { 5, 6, 7 };\nint last = cups[cups.Length];\nConsole.WriteLine(last);', outOfRange),
      right: ran('int[] cups = { 5, 6, 7 };\nint last = cups[cups.Length - 1];\nConsole.WriteLine(last);', '7'),
      why: {
        az: '`Length` 3-dür, index-lər isə 0, 1, 2. axırıncı yer həmişə `Length - 1`-dir.',
        en: '`Length` is 3, but the indexes are 0, 1 and 2. the last place is always `Length - 1`.',
      },
    },
    {
      title: { az: 'bütün array-i birbaşa çap etmək', en: 'printing the whole array at once' },
      wrong: ran('int[] cups = { 5, 6, 7 };\nConsole.WriteLine(cups);', 'System.Int32[]'),
      right: ran('int[] cups = { 5, 6, 7 };\nstring all = string.Join(" ", cups);\nConsole.WriteLine(all);', '5 6 7'),
      why: {
        az: 'C# dəyərləri yox, tipin adını yazır: “`int`-lər array-i”. dəyərləri görmək üçün `string.Join` işlət və ya loop ilə gəz.',
        en: 'C# prints the name of the type and not the values: “an array of `int`”. to see the values use `string.Join`, or walk through them with a loop.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'index 0-dan başlayır, axırıncısı `Length - 1`-dir', en: 'the index starts at 0, and the last one is `Length - 1`' },
      { az: '`i` yerin nömrəsi, `a[i]` yerin içindəki dəyər', en: '`i` is the number of the place, `a[i]` is the value in it' },
      { az: 'gəzmək: `for (int i = 0; i < a.Length; i++)`', en: 'walking through: `for (int i = 0; i < a.Length; i++)`' },
      { az: 'index ilə baxmaq O(1), linear search ən pis halda O(n)', en: 'looking up an index is O(1), a linear search is O(n) in the worst case' },
      { az: 'araya salanda sağa sürüşdür, axırdan başla', en: 'to insert, move values to the right, starting from the end' },
      { az: 'siləndə sola sürüşdür, `count`-u azalt', en: 'to delete, move values to the left and make `count` smaller' },
      { az: 'array-in ölçüsü dəyişmir', en: 'the size of an array never changes' },
    ],
  },
  game: {
    kind: 'order',
    task: {
      az: 'növbədə 2, 4, 6 var, axırdakı 0 boş yerdir. sətirləri elə düz ki, 3 ədədi 2-dən dərhal sonra dursun və heç bir ədəd itməsin. sonda axırıncı yer çap olunur, orada 6 olmalıdır.',
      en: '2, 4 and 6 stand in line, and the 0 is a free place. put the lines in order, so that the 3 comes right after the 2 and no number gets lost. at the end the last place is printed, and it should be 6.',
    },
    lines: [
      'int[] line = { 2, 4, 6, 0 };',
      'line[3] = line[2];',
      'line[2] = line[1];',
      'line[1] = 3;',
      'Console.WriteLine(line[3]);',
    ],
    explanation: {
      az: 'axırdan başlayırıq: 6 boş yerə, 4 onun yerinə, sonra 3 açılan yerə. tərsinə etsən, 6-nın üstünə 4 yazılır.',
      en: 'start from the end: the 6 goes to the free place, the 4 takes its place, and the 3 goes into the gap. the other way round, the 4 is written over the 6.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: arrays in C#', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/arrays' },
  ],
}
