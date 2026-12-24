import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  CoatChanged, DifferentRows, EveryTable, FirstIsZero, Joined, LastHook, NoFourth, NoSuchHook, NumberedProps, OneArray,
  OneMoreEach, OnlyValues, RowOneColumnZero, Sorted, ThreeValues, TwoArrays, TypeName, WhichHook, WithIndex, WrongType, Zeros,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const making: Part = {
  title: { az: 'array: bir ad, bir sıra dəyər', en: 'an array: one name, a row of values' },
  paragraphs: [
    {
      az: 'üç stəkanın qəndi üçün `sugar1`, `sugar2`, `sugar3` yaza bilərdin. bəs yüz stəkan olsa? array eyni tipli dəyərləri bir ad altında yan-yana saxlayır. ideyası “array-lər və əsas əməliyyatlar” dərsindədir, burada C#-da yazılışına baxırıq.',
      en: 'for the sugar of three glasses you could write `sugar1`, `sugar2`, `sugar3`. and for a hundred glasses? an array keeps values of the same type side by side under one name. the idea belongs to the lesson “arrays and basic operations”, and here we look at how C# writes it.',
    },
    {
      az: 'tipdən sonra `[]` qoyulur: `int[]` “`int`-lərdən ibarət array” deməkdir. dəyərləri bilirsənsə, `{ 2, 0, 5 }` yaz. hələ bilmirsənsə, `new int[3]` üç yer açır. dəyərlərin hər birinə element deyilir, `Length` isə onların sayıdır.',
      en: 'put `[]` after the type: `int[]` means an array of `int`s. if you know the values, write `{ 2, 0, 5 }`. if you don’t know them yet, `new int[3]` makes three places. each of the values is called an element, and `Length` is how many there are.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz stəkanları padnosa düzür. array-i necə yaradaq?', en: 'nərgiz puts the glasses on a tray. how do we make the array?' },
  choices: [
    {
      label: same('`{ 2, 0, 5 }`'),
      mood: 'happy',
      says: { az: 'iki qənd, qəndsiz, beş qənd. hamısı bir padnosda!', en: 'two sugars, none, five. all on one tray!' },
      example: csharp('int[] sugar = { 2, 0, 5 };\nConsole.WriteLine(sugar[0]);\nConsole.WriteLine(sugar.Length);', '2\n3'),
      meaning: {
        az: '`sugar` bir dəyişəndir, içində isə üç ədəd var. `sugar[0]` birinci elementdir. təzə C#-da `[2, 0, 5]` yazılışına da rast gələcəksən, burada eyni şeydir.',
        en: '`sugar` is one variable with three numbers in it. `sugar[0]` is the first element. in newer C# you will also see it written as `[2, 0, 5]`, which does the same here.',
      },
      Picture: ThreeValues,
    },
    {
      label: same('`new int[3]`'),
      mood: 'calm',
      says: { az: 'boş padnos. hamısına sıfır yazıram.', en: 'an empty tray. i write zero for all of them.' },
      example: csharp('int[] sugar = new int[3];\nConsole.WriteLine(sugar[0]);\nsugar[0] = 4;\nConsole.WriteLine(sugar[0]);', '0\n4'),
      meaning: {
        az: 'yerlər boş qalmır: `int` üçün 0, `bool` üçün `false`, `string` üçün `null` olur. sonra `=` ilə istədiyini yazırsan.',
        en: 'the places are not left empty: they get 0 for `int`, `false` for `bool` and `null` for `string`. then you put in what you want with `=`.',
      },
      Picture: Zeros,
    },
    {
      label: same('`{ 2, "five" }`'),
      mood: 'furious',
      says: { az: 'bu padnosa yalnız ədəd qoyulur!', en: 'only numbers go on this tray!' },
      example: csharp('int[] sugar = { 2, "five" };', "error CS0029: Cannot implicitly convert type 'string' to 'int'"),
      meaning: {
        az: 'array-in tipi birdir və bütün elementlərə aiddir. `int[]` içində `string` ola bilməz.',
        en: 'an array has one type, and it counts for all of its elements. there can be no `string` in an `int[]`.',
      },
      Picture: WrongType,
    },
  ],
}

const indexing: Part = {
  title: { az: 'index sıfırdan başlayır', en: 'the index starts at zero' },
  paragraphs: [
    {
      az: 'elementin nömrəsinə index deyilir və o, kvadrat mötərizədə yazılır. sayma 0-dan başlayır: birinci element `hooks[0]`-dır. üç element varsa, sonuncunun index-i 2-dir, yəni `Length - 1`.',
      en: 'the number of an element is its index, and you write it in square brackets. counting starts at 0: the first element is `hooks[0]`. with three elements the last index is 2, which is `Length - 1`.',
    },
    {
      az: 'belə bir index yoxdursa, proqram `IndexOutOfRangeException` ilə dayanır. bunu adətən compiler yox, işləyən proqram tapır.',
      en: 'when there is no such index, the program stops with an `IndexOutOfRangeException`. it is usually not the compiler that finds this, but the running program.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'girişdə üç asılqan var. xəzri hansı paltoya baxır?', en: 'there are three coat hooks. which coat is xəzri looking at?' },
  choices: [
    {
      label: same('`hooks[0]`'),
      mood: 'smug',
      says: { az: 'birinci asılqan, sıfırıncı nömrə. lalənin paltosu!', en: 'the first hook, number zero. lalə’s coat!' },
      example: csharp('string[] hooks = { "lale", "samo", "noxud" };\nConsole.WriteLine(hooks[0]);\nConsole.WriteLine(hooks[2]);', 'lale\nnoxud'),
      meaning: {
        az: 'index-i “başdan neçə addım uzaqdır” kimi oxu. birinci elementə qədər 0 addım var, üçüncüyə qədər 2.',
        en: 'read the index as “how many steps from the start”. the first element is 0 steps away, the third one 2.',
      },
      Picture: FirstIsZero,
    },
    {
      label: same('`hooks[1] = "dolma"`'),
      mood: 'happy',
      says: { az: 'samonun paltosunu götürdüm, dolmanınkını asdım!', en: 'i took samo’s coat and hung up dolma’s!' },
      example: csharp('string[] hooks = { "lale", "samo", "noxud" };\nhooks[1] = "dolma";\nConsole.WriteLine(hooks[1]);\nConsole.WriteLine(hooks.Length);', 'dolma\n3'),
      meaning: {
        az: '`=` həmin yerdəki dəyəri əvəz etdi, `"samo"` itdi. yeni yer yaranmadı, `Length` yenə 3-dür.',
        en: 'the `=` replaced the value in that place, and `"samo"` is gone. no new place was made, `Length` is still 3.',
      },
      Picture: CoatChanged,
    },
    {
      label: { az: 'sonuncu', en: 'the last one' },
      mood: 'calm',
      says: { az: 'axırdan birinci. noxudun balaca paltosu.', en: 'first from the end. noxud’s tiny coat.' },
      example: csharp('string[] hooks = { "lale", "samo", "noxud" };\nConsole.WriteLine(hooks[hooks.Length - 1]);\nConsole.WriteLine(hooks[^1]);', 'noxud\nnoxud'),
      meaning: {
        az: '`3 - 1` 2 verir, sonuncu index də elə odur. `^1` isə “axırdan birinci” deməyin qısa yoludur. axırdan sayanda 1-dən başlayırsan.',
        en: '`3 - 1` is 2, and that is the last index. `^1` is a short way to say “first from the end”. from the end you count from 1.',
      },
      Picture: LastHook,
    },
    {
      label: same('`hooks[3]`'),
      mood: 'shocked',
      says: { az: 'əlimi atdım… divardır! asılqan yoxdur!', en: 'i reached out… and it’s a wall! no hook!' },
      example: csharp('string[] hooks = { "lale", "samo", "noxud" };\nConsole.WriteLine(hooks[3]);', 'Unhandled exception. System.IndexOutOfRangeException: Index was outside the bounds of the array.'),
      meaning: {
        az: '“index array-in sərhədindən kənardadır” deyir. üç element var, amma index-lər 0, 1 və 2-dir.',
        en: 'there are three elements, but their indexes are 0, 1 and 2. number 3 lies outside the bounds.',
      },
      Picture: NoSuchHook,
    },
  ],
}

const walking: Part = {
  title: { az: 'array-i gəzmək: `for`, yoxsa `foreach`?', en: 'walking through: `for` or `foreach`?' },
  paragraphs: [
    {
      az: 'array ilə dövr yaxşı yoldaşdır: bir dəfə yazırsan, 3 element üçün də işləyir, 3000 üçün də. dövrləri “control flow statement-ləri” dərsindən tanıyırsan.',
      en: 'arrays and loops are good friends: you write it once, and it works for 3 elements and for 3000. you know the loops from the lesson “control flow statements”.',
    },
    {
      az: '`foreach` dəyərləri bir-bir verir. oxumaq bəsdirsə, onu yaz: index-də səhv etmək mümkün deyil. nömrə lazımdırsa, ya da elementləri dəyişirsənsə, `for` yaz: `i = 0`-dan `i < sugar.Length`-ə qədər.',
      en: '`foreach` hands you the values one by one. use it when reading is enough: there is no index you could get wrong. when you need the number, or want to change the elements, use a `for` from `i = 0` while `i < sugar.Length`.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran stəkanları bir-bir sorğuya çəkir. necə gəzsin?', en: 'kamran questions the glasses one after another. how?' },
  choices: [
    {
      label: { az: '`for`, nömrəsi ilə', en: '`for`, with the number' },
      mood: 'smug',
      says: { az: 'stəkan sıfır, iki qənd. sən niyə əsirsən?', en: 'glass zero, two sugars. why are you shaking?' },
      example: csharp('int[] sugar = { 2, 0, 5 };\nfor (int i = 0; i < sugar.Length; i++)\n{\n    Console.WriteLine(i + ": " + sugar[i]);\n}', '0: 2\n1: 0\n2: 5'),
      meaning: {
        az: '`i` index-dir, `sugar[i]` isə o yerdəki dəyər. bu ikisini qarışdırma: `i` 2 olanda dəyər 5-dir.',
        en: '`i` is the index, and `sugar[i]` is the value in that place. don’t mix them up: when `i` is 2, the value is 5.',
      },
      Picture: WithIndex,
    },
    {
      label: { az: '`foreach`, cəm üçün', en: '`foreach`, for the sum' },
      mood: 'happy',
      says: { az: 'cəmi yeddi qənd. sübut toplandı!', en: 'seven sugars in total. evidence collected!' },
      example: csharp('int[] sugar = { 2, 0, 5 };\nint sum = 0;\nforeach (int cubes in sugar)\n{\n    sum += cubes;\n}\nConsole.WriteLine(sum);', '7'),
      meaning: {
        az: '`cubes` növbə ilə 2, 0 və 5 olur. index-lər yox, dəyərlərin özü. cəm üçün nömrə lazım deyil.',
        en: '`cubes` is 2, then 0, then 5. these are the values themselves, not the indexes. a sum does not need the numbers of the places.',
      },
      Picture: OnlyValues,
    },
    {
      label: { az: '`for` ilə hamısını dəyiş', en: 'change them all with `for`' },
      mood: 'shocked',
      says: { az: 'hamısına bir qənd atılıb! kim edib bunu?!', en: 'somebody added a sugar to each! who was it?!' },
      example: csharp('int[] sugar = { 2, 0, 5 };\nfor (int i = 0; i < sugar.Length; i++)\n{\n    sugar[i]++;\n}\nConsole.WriteLine(sugar[2]);', '6'),
      meaning: {
        az: '`sugar[i]++` yerin özündəki dəyəri artırır. `foreach`-in dəyişəninə belə toxunmaq olmur, compiler dayandırır.',
        en: '`sugar[i]++` changes the value in the place itself. you can’t do that to the variable of a `foreach`, the compiler stops you.',
      },
      Picture: OneMoreEach,
    },
  ],
}

const oneOrTwo: Part = {
  title: { az: 'surəti çıxmır, ölçüsü dəyişmir', en: 'no copy, no new size' },
  paragraphs: [
    {
      az: 'array reference type-dır, `int[]` də belə. `yours = mine` yazanda ünvan köçürülür və iki ad bir array-ə baxır. method-a array verəndə də belədir: method elementləri dəyişə bilər.',
      en: 'an array is a reference type, even an `int[]`. `yours = mine` copies the address, and then two names look at one array. the same happens when you give an array to a method: it can change the elements.',
    },
    {
      az: 'array-in ölçüsü yaradılanda seçilir və sonra dəyişmir. sayı artıb-azalan siyahı üçün `List` var, onu “collection-lar və list-lər” dərsində görəcəksən.',
      en: 'the size of an array is chosen when it is made, and it does not change afterwards. for a list that grows and shrinks there is `List`, which you will meet in the lesson “collections and lists”.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud padnosunu səninlə bölüşür. necə?', en: 'noxud shares a tray with you. how?' },
  choices: [
    {
      label: same('`yours = mine`'),
      mood: 'shocked',
      says: { az: 'sən dəyişdin, mənimki də dəyişdi?!', en: 'you changed yours, and mine changed too?!' },
      example: csharp('int[] mine = { 1, 2, 3 };\nint[] yours = mine;\nyours[0] = 9;\nConsole.WriteLine(mine[0]);', '9'),
      meaning: {
        az: '`{ }` bir dəfə yazılıb, deməli array birdir. `yours[0]` və `mine[0]` eyni yerdir.',
        en: 'there is only one `{ }`, so there is one array. `yours[0]` and `mine[0]` are the same place.',
      },
      Picture: OneArray,
    },
    {
      label: same('`mine.ToArray()`'),
      mood: 'happy',
      says: { az: 'iki padnos! mənimkinə daha dəymə.', en: 'two trays! now hands off mine.' },
      example: csharp('int[] mine = { 1, 2, 3 };\nint[] yours = mine.ToArray();\nyours[0] = 9;\nConsole.WriteLine(mine[0]);', '1'),
      meaning: {
        az: '`ToArray()` təzə array yaradıb dəyərləri ora köçürür. indi hərənin öz yerləri var. köhnə project-lərdə bunun üçün faylın başında `using System.Linq;` lazımdır.',
        en: '`ToArray()` makes a new array and copies the values into it. now each has places of its own. in old projects this needs `using System.Linq;` at the top of the file.',
      },
      Picture: TwoArrays,
    },
    {
      label: same('`mine.Length = 4`'),
      mood: 'crying',
      says: { az: 'padnos uzanmır! dördüncü çay hara getsin?', en: 'the tray won’t stretch! where does tea four go?' },
      example: csharp('int[] mine = { 1, 2, 3 };\nmine.Length = 4;', "error CS0200: Property or indexer 'Array.Length' cannot be assigned to -- it is read only"),
      meaning: {
        az: '“read only” yalnız oxumaq olar deməkdir. dördüncü yer lazımdırsa, daha böyük array yaratmalı, ya da `List` işlətməlisən.',
        en: '“read only” means you can look but not change. if you need a fourth place, make a bigger array or use a `List`.',
      },
      Picture: NoFourth,
    },
  ],
}

const tools: Part = {
  title: { az: 'hazır alətlər', en: 'ready-made tools' },
  paragraphs: [
    {
      az: 'array-lərlə tez-tez görülən işlər üçün .NET-də hazır method-lar var: `string.Join` elementləri bir mətndə birləşdirir, `Array.Sort` sıralayır, `Array.IndexOf` axtarır.',
      en: '.NET has ready-made methods for the jobs people often do with arrays: `string.Join` puts the elements into one text, `Array.Sort` puts them in order, and `Array.IndexOf` searches.',
    },
    {
      az: 'fikir ver: `Array.Sort` sənə təzə array vermir, elə həmin array-in özünü dəyişir. əvvəlki sıra lazımdırsa, qabaqcadan surətini çıxar.',
      en: 'watch out: `Array.Sort` does not give you a new array, it changes the one you have. if you still need the old order, make a copy first.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə növbəni təhvil verir. array ilə nə edək?', en: 'lalə is handing over the shift. what do we do with the array?' },
  choices: [
    {
      label: { az: 'birbaşa çap et', en: 'print it directly' },
      mood: 'shocked',
      says: { az: 'qəndləri soruşdum, mənə pasport göstərdi!', en: 'i asked for the sugars, and it showed me its passport!' },
      example: csharp('int[] sugar = { 2, 0, 5 };\nConsole.WriteLine(sugar);', 'System.Int32[]'),
      meaning: {
        az: '`Console.WriteLine` burada elementləri yox, tipin adını yazır. xəta deyil, amma istədiyin də deyil.',
        en: 'here `Console.WriteLine` prints the name of the type, not the elements. it is not an error, but not what you wanted either.',
      },
      Picture: TypeName,
    },
    {
      label: same('`string.Join`'),
      mood: 'happy',
      says: { az: 'iki, sıfır, beş. bir sətrə sığdı!', en: 'two, zero, five. all on one line!' },
      example: csharp('int[] sugar = { 2, 0, 5 };\nConsole.WriteLine(string.Join(", ", sugar));', '2, 0, 5'),
      meaning: {
        az: 'birinci argument aralara qoyulan mətndir, ikincisi array. nəticə bir `string`-dir.',
        en: 'the first argument is the text that goes between them, and the second one is the array. the result is one `string`.',
      },
      Picture: Joined,
    },
    {
      label: same('`Array.Sort`'),
      mood: 'calm',
      says: { az: 'balacadan böyüyə düzdüm. köhnə sıra getdi.', en: 'sorted from small to big. the old order is gone.' },
      example: csharp('int[] sugar = { 2, 0, 5 };\nArray.Sort(sugar);\nConsole.WriteLine(string.Join(", ", sugar));', '0, 2, 5'),
      meaning: {
        az: '`sugar` özü dəyişdi. `=` yazmadıq, çünki `Array.Sort` heç nə qaytarmır.',
        en: '`sugar` itself has changed. there is no `=`, because `Array.Sort` returns nothing.',
      },
      Picture: Sorted,
    },
    {
      label: same('`Array.IndexOf`'),
      mood: 'smug',
      says: { az: 'samo birdədir. xəzri? mənfi birdə. yenə uçub!', en: 'samo is at one. xəzri? at minus one. gone again!' },
      example: csharp('string[] hooks = { "lale", "samo", "noxud" };\nConsole.WriteLine(Array.IndexOf(hooks, "samo"));\nConsole.WriteLine(Array.IndexOf(hooks, "xezri"));', '1\n-1'),
      meaning: {
        az: 'tapanda index-i qaytarır, tapmayanda -1. -1 “yoxdur” deməkdir, onu index kimi işlətmə.',
        en: 'it returns the index, or -1 when it finds nothing. -1 means “not there”, so don’t use it as an index.',
      },
      Picture: WhichHook,
    },
  ],
}

const grid: Part = {
  title: { az: 'sətir və sütun: `int[,]`', en: 'rows and columns: `int[,]`' },
  paragraphs: [
    {
      az: 'bəzən bir sıra bəs etmir: zalda masalar sətirlərlə düzülüb. `int[,]` ikiölçülü array-dir, hər elementin iki index-i var: `tables[1, 0]` əvvəl sətir, sonra sütun. ikisi də 0-dan başlayır.',
      en: 'sometimes one row is not enough: the tables in the hall stand in several rows. `int[,]` is a two-dimensional array, where every element has two indexes: `tables[1, 0]` is first the row, then the column. both start at 0.',
    },
    {
      az: 'burada `Length` bütün elementlərin sayıdır. sətirlərin sayını `GetLength(0)`, sütunların sayını `GetLength(1)` verir.',
      en: 'here `Length` is the number of all the elements. `GetLength(0)` gives you the number of rows, and `GetLength(1)` the number of columns.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'hər masada neçə qonaq var? dolma bilir.', en: 'how many guests are at each table? dolma knows.' },
  choices: [
    {
      label: same('`tables[1, 0]`'),
      mood: 'calm',
      says: { az: 'bir.', en: 'one.' },
      example: csharp('int[,] tables = { { 4, 2, 0 }, { 1, 6, 3 } };\nConsole.WriteLine(tables[1, 0]);\nConsole.WriteLine(tables[0, 2]);', '1\n0'),
      meaning: {
        az: 'sətir 1 ikinci sətirdir, sütun 0 onun birinci elementi: 1. `tables[0, 2]` isə birinci sətrin sonudur: 0.',
        en: 'row 1 is the second row, and column 0 its first element: 1. and `tables[0, 2]` is the end of the first row: 0.',
      },
      Picture: RowOneColumnZero,
    },
    {
      label: { az: 'hamısını gəz', en: 'visit them all' },
      mood: 'sleepy',
      says: { az: 'on altı.', en: 'sixteen.' },
      example: csharp('int[,] tables = { { 4, 2, 0 }, { 1, 6, 3 } };\nfor (int row = 0; row < 2; row++)\n{\n    for (int col = 0; col < 3; col++)\n    {\n        Console.Write(tables[row, col]);\n    }\n    Console.WriteLine();\n}', '420\n163'),
      meaning: {
        az: 'çöldəki dövr sətirləri, içəridəki isə hər sətrin sütunlarını gəzir. boş `Console.WriteLine()` yeni sətrə keçirir. cəmini isə dolma özü hesablayıb.',
        en: 'the outer loop visits the rows, and the inner one the columns of each row. the empty `Console.WriteLine()` starts a new line. the total was dolma’s own work.',
      },
      Picture: EveryTable,
    },
    {
      label: same('`int[][]`'),
      mood: 'shocked',
      says: { az: 'qeyri-bərabər.', en: 'uneven.' },
      example: csharp('int[][] rooms = { new int[] { 4, 2 }, new int[] { 1 } };\nConsole.WriteLine(rooms[0][1]);\nConsole.WriteLine(rooms[1].Length);', '2\n1'),
      meaning: {
        az: 'bu, jagged array-dir: elementləri özləri array olan array. sətirlərin uzunluğu fərqli ola bilər, index-lər isə ayrı mötərizələrdə yazılır.',
        en: 'this is a jagged array: an array whose elements are arrays. its rows can have different lengths, and each index gets brackets of its own.',
      },
      Picture: DifferentRows,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'menu-places', idea: 'index',
    example: csharp('string[] menu = { "tea", "cake", "jam", "nuts" };\nmenu[0] = "coffee";\nConsole.WriteLine(menu[menu.Length - 3]);\nConsole.WriteLine(menu[0]);', 'cake\ncoffee'),
    explanation: {
      az: '`4 - 3` 1 verir, `menu[1]` isə ikinci elementdir. `menu[0]` əvvəl `"tea"` idi, sonra dəyişdi.',
      en: '`4 - 3` is 1, and `menu[1]` is the second element. `menu[0]` was `"tea"` at first, and then it changed.',
    },
  },
  {
    kind: 'output', id: 'new-seats', idea: 'making',
    example: csharp('int[] seats = new int[4];\nseats[1] = 6;\nseats[2] = seats[1] + 1;\nConsole.WriteLine(seats[2]);\nConsole.WriteLine(seats[3]);', '7\n0'),
    explanation: {
      az: '`seats[3]` sonuncu yerdir və ona heç kim dəyər verməyib, ona görə `int` üçün hazır dəyər qalır: 0.',
      en: '`seats[3]` is the last place, and nobody gave it a value, so it still has the default of an `int`: 0.',
    },
  },
  {
    kind: 'output', id: 'big-orders', idea: 'loop',
    example: csharp('int[] orders = { 3, 8, 1, 5 };\nint many = 0;\nforeach (int order in orders)\n{\n    if (order > 2)\n    {\n        many++;\n    }\n}\nConsole.WriteLine(many);', '3'),
    explanation: {
      az: '`order` dəyərin özüdür, index deyil. 3, 8 və 5 2-dən böyükdür, 1 deyil. cəmi yox, sayı yazılır.',
      en: '`order` is the value itself, not the index. 3, 8 and 5 are greater than 2, 1 is not. it prints how many there are, not their sum.',
    },
  },
  {
    kind: 'output', id: 'clean-plates', idea: 'reference',
    example: csharp('int[] plates = { 7, 4 };\nClean(plates);\nConsole.WriteLine(plates[0] + plates[1]);\n\nvoid Clean(int[] dishes)\n{\n    dishes[0] = 0;\n}', '4'),
    explanation: {
      az: 'method-a array-in ünvanı gedir. `dishes[0]` və `plates[0]` eyni yerdir, ona görə `0 + 4`.',
      en: 'the method gets the address of the array. `dishes[0]` and `plates[0]` are the same place, so it is `0 + 4`.',
    },
  },
  {
    kind: 'output', id: 'second-column', idea: 'grid',
    example: csharp('int[,] shelf = { { 1, 2 }, { 3, 4 }, { 5, 6 } };\nint sum = 0;\nfor (int i = 0; i < shelf.GetLength(0); i++)\n{\n    sum += shelf[i, 1];\n}\nConsole.WriteLine(sum);', '12'),
    explanation: {
      az: '`GetLength(0)` 3 sətir deyir. hər sətirdən index-i 1 olan sütun götürülür: `2 + 4 + 6`.',
      en: '`GetLength(0)` says 3 rows. from each row we take the column with the index 1: `2 + 4 + 6`.',
    },
  },
  {
    kind: 'choice', id: 'last-of-ten', idea: 'index',
    question: { az: '`int[] days = new int[10];` yazdın. hansı index-lər var?', en: 'you wrote `int[] days = new int[10];`. which indexes are there?' },
    options: [
      { az: '0-dan 9-a qədər', en: 'from 0 to 9' },
      { az: '1-dən 10-a qədər', en: 'from 1 to 10' },
      { az: '0-dan 10-a qədər', en: 'from 0 to 10' },
      { az: '1-dən 9-a qədər', en: 'from 1 to 9' },
    ],
    explanation: {
      az: 'on yer var, sayma isə 0-dan başlayır. sonuncusu `Length - 1`, yəni 9.',
      en: 'there are ten places, and counting starts at 0. the last one is `Length - 1`, which is 9.',
    },
  },
  {
    kind: 'choice', id: 'no-milk', idea: 'tools',
    question: { az: 'bu kod işə düşəndə nə olur?', en: 'what happens when this code runs?' },
    example: { language: 'csharp', code: 'string[] menu = { "tea", "cake", "jam" };\nint place = Array.IndexOf(menu, "milk");\nConsole.WriteLine(menu[place]);' },
    options: [
      { az: '`IndexOutOfRangeException` ilə dayanır', en: 'it stops with an `IndexOutOfRangeException`' },
      { az: 'ekrana boş sətir yazır', en: 'it prints an empty line' },
      { az: 'ekrana sonuncunu, `jam` yazır', en: 'it prints the last one, `jam`' },
      { az: 'ekrana axtarılanı, `milk` yazır', en: 'it prints what we looked for, `milk`' },
    ],
    explanation: {
      az: '`"milk"` tapılmır, `place` -1 olur, `menu[-1]` isə yoxdur. əvvəlcə `if (place >= 0)` ilə yoxla.',
      en: '`"milk"` is not found, so `place` is -1, and there is no `menu[-1]`. check with `if (place >= 0)` first.',
    },
  },
  {
    kind: 'choice', id: 'for-or-foreach', idea: 'loop',
    question: { az: 'array-dəki bütün qiymətləri iki dəfə artırmaq istəyirsən. hansı dövr?', en: 'you want to double all the prices in an array. which loop?' },
    options: [
      { az: '`for`, çünki elementi index ilə dəyişmək lazımdır', en: '`for`, because you change the elements by their index' },
      { az: '`foreach`, çünki o, elementləri birbaşa dəyişir', en: '`foreach`, because it changes the elements directly' },
      { az: 'heç biri, array-in elementləri dəyişmir', en: 'neither, the elements of an array can’t change' },
      { az: 'ikisi də olar, fərq yalnız yazılışdadır', en: 'either one, they only look different' },
    ],
    explanation: {
      az: '`prices[i] *= 2` yerin özünü dəyişir. `foreach` dəyişəninə dəyər yazmağa compiler icazə vermir.',
      en: '`prices[i] *= 2` changes the place itself. the compiler does not let you write to the variable of a `foreach`.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-array', idea: 'making',
    question: { az: 'array nədir?', en: 'what is an array?' },
    options: [
      { az: 'eyni tipli dəyərlərin bir ad altında, nömrələnmiş sırası', en: 'a numbered row of values of the same type under one name' },
      { az: 'istənilən tipli dəyərlərin özü böyüyən siyahısı', en: 'a list of values of any type that grows by itself' },
      { az: 'eyni kodu təkrar-təkrar işlədən bir statement', en: 'a statement that runs the same code again and again' },
    ],
    explanation: { az: 'tipi birdir, ölçüsü yaradılanda seçilir, elementlərə isə index ilə çatırsan.', en: 'it has one type, its size is chosen when it is made, and you reach the elements by their index.' },
  },
  {
    kind: 'choice', id: 'k-length-index', idea: 'index',
    question: { az: 'niyə `items[items.Length]` işləmir?', en: 'why does `items[items.Length]` not work?' },
    options: [
      { az: 'index 0-dan başlayır, sonuncusu `Length - 1`-dir', en: 'the index starts at 0, so the last one is `Length - 1`' },
      { az: '`Length` ədəd deyil, onu index kimi yazmaq olmaz', en: '`Length` is not a number, so it can’t be an index' },
      { az: 'kvadrat mötərizədə yalnız hazır ədəd yazıla bilər', en: 'only a fixed number can stand in square brackets' },
    ],
    explanation: { az: 'nəticə `IndexOutOfRangeException` olur. sonuncu element üçün `items[^1]` də yaza bilərsən.', en: 'you get an `IndexOutOfRangeException`. for the last element you can also write `items[^1]`.' },
  },
  {
    kind: 'choice', id: 'k-assign', idea: 'reference',
    question: { az: '`int[] b = a;` yazdıqdan sonra neçə array var?', en: 'how many arrays are there after `int[] b = a;`?' },
    options: [
      { az: 'bir array, çünki yalnız ünvan köçürülür', en: 'one array, because only the address is copied' },
      { az: 'iki array, çünki `int` value type-dır', en: 'two arrays, because `int` is a value type' },
      { az: 'iki array, çünki `b` öz tipi ilə yaradılıb', en: 'two arrays, because `b` is made with its own type' },
    ],
    explanation: { az: 'elementləri `int` olsa da, array özü reference type-dır. surət üçün `a.ToArray()` yaz.', en: 'its elements are `int`s, but the array itself is a reference type. for a copy write `a.ToArray()`.' },
  },
  {
    kind: 'choice', id: 'k-two-kinds', idea: 'grid',
    question: { az: '`int[,]` ilə `int[][]` arasında fərq nədir?', en: 'what is the difference between `int[,]` and `int[][]`?' },
    options: [
      { az: 'birincidə bütün sətirlər eyni uzunluqdadır, ikincidə fərqli ola bilər', en: 'in the first all rows have the same length, in the second they can differ' },
      { az: 'ikincidə bütün sətirlər eyni uzunluqdadır, birincidə fərqli ola bilər', en: 'in the second all rows have the same length, in the first they can differ' },
      { az: 'fərq yoxdur, bunlar eyni array-in iki cür yazılışıdır', en: 'there is none, they are two ways to write the same array' },
    ],
    explanation: { az: '`int[,]` bir cədvəldir: `t[1, 0]`. `int[][]` isə array-lərdən ibarət array-dir: `t[1][0]`.', en: '`int[,]` is one table: `t[1, 0]`. `int[][]` is an array of arrays: `t[1][0]`.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'array eyni tipli dəyərləri bir ad altında saxlayır, hər birinə isə 0-dan başlayan index ilə çatırsan.',
    en: 'an array keeps values of the same type under one name, and you reach each of them by an index that starts at 0.',
  },
  opening: {
    cast: { left: 'kamran', behind: 'lale', right: 'noxud' },
    Props: NumberedProps,
    shots: [
      { seconds: 1.8, speaker: 'kamran', text: { az: 'mənə birinci stəkanı verin.', en: 'the first glass, please.' }, moods: { kamran: 'calm' } },
      { seconds: 1.8, speaker: 'lale', text: { az: 'birinci… buyur, 1 nömrə!', en: 'the first… here, number 1!' }, moods: { lale: 'happy' } },
      { seconds: 2, speaker: 'kamran', text: { az: 'bu ikincidir. məni aldatmaq olmaz.', en: 'this is the second. you can’t fool me.' }, moods: { kamran: 'smug', lale: 'shocked' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'birincinin nömrəsi 0-dır da!', en: 'the first one is number 0, of course!' }, moods: { noxud: 'smug', lale: 'shocked', kamran: 'shocked' } },
      { seconds: 1.8, speaker: 'lale', text: { az: 'yaxşı… onda üçüncü 3-dür?', en: 'okay… so the third is number 3?' }, moods: { lale: 'happy', noxud: 'shocked' } },
      { seconds: 1.6, moods: { lale: 'shocked', noxud: 'crying', kamran: 'shocked' } },
    ],
  },
  parts: [making, indexing, walking, oneOrTwo, tools, grid],
  mistakes: [
    {
      title: { az: 'dövrdə `<` yerinə `<=` yazmaq', en: 'writing `<=` instead of `<` in the loop' },
      wrong: csharp('int[] sugar = { 2, 0, 5 };\nfor (int i = 0; i <= sugar.Length; i++)\n{\n    Console.WriteLine(sugar[i]);\n}', '2\n0\n5\nUnhandled exception. System.IndexOutOfRangeException: Index was outside the bounds of the array.'),
      right: csharp('int[] sugar = { 2, 0, 5 };\nfor (int i = 0; i < sugar.Length; i++)\n{\n    Console.WriteLine(sugar[i]);\n}', '2\n0\n5'),
      why: {
        az: 'üç dəyər də düz yazıldı, sonra dövr `sugar[3]`-ü istədi. index `Length`-ə çatmamalıdır.',
        en: 'all three values were printed, and then the loop asked for `sugar[3]`. the index must not reach `Length`.',
      },
    },
    {
      title: { az: '`new string[2]` içində mətn var sanmaq', en: 'thinking there is text in a `new string[2]`' },
      wrong: csharp('string[] hooks = new string[2];\nhooks[0] = "lale";\nConsole.WriteLine(hooks[1].Length);', 'Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.'),
      right: csharp('string[] hooks = new string[2];\nhooks[0] = "lale";\nhooks[1] = "samo";\nConsole.WriteLine(hooks[1].Length);', '4'),
      why: {
        az: '`string` və class tipli yerlər `null` ilə başlayır: yer var, içində heç nə yoxdur. işlətməzdən əvvəl hər yeri doldur.',
        en: 'places for a `string` or a class start with `null`: the place is there, but nothing is in it. fill each place before you use it.',
      },
    },
    {
      title: { az: 'iki array-i `==` ilə müqayisə etmək', en: 'comparing two arrays with `==`' },
      wrong: csharp('int[] a = { 1, 2 };\nint[] b = { 1, 2 };\nConsole.WriteLine(a == b);', 'False'),
      right: csharp('int[] a = { 1, 2 };\nint[] b = { 1, 2 };\nConsole.WriteLine(a.SequenceEqual(b));', 'True'),
      why: {
        az: '`==` burada “eyni array-dir?” deyə soruşur, elementlərə baxmır. `SequenceEqual` elementləri sıra ilə tutuşdurur.',
        en: 'here `==` asks “is it the same array?” and does not look at the elements. `SequenceEqual` compares the elements in their order.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`int[] a = { 2, 0, 5 };` dəyərlərlə, `new int[3]` isə sıfırlarla yaradır', en: '`int[] a = { 2, 0, 5 };` makes one with values, `new int[3]` one with zeros' },
      { az: 'birinci index 0, sonuncu `Length - 1`. ondan kənarı `IndexOutOfRangeException`', en: 'the first index is 0, the last is `Length - 1`. outside of that you get an `IndexOutOfRangeException`' },
      { az: 'oxumaq üçün `foreach`, index lazımdırsa və ya dəyişirsənsə `for`', en: '`foreach` for reading, `for` when you need the index or change elements' },
      { az: '`b = a` eyni array-ə ikinci ad verir, `a.ToArray()` surət yaradır', en: '`b = a` gives the same array a second name, `a.ToArray()` makes a copy' },
      { az: 'array-in ölçüsü sonradan dəyişmir', en: 'the size of an array does not change later' },
      { az: 'çap etmək üçün `string.Join(", ", a)`, sıralamaq üçün `Array.Sort(a)`', en: 'print with `string.Join(", ", a)`, sort with `Array.Sort(a)`' },
      { az: '`int[,]` cədvəldir: `t[sətir, sütun]`', en: '`int[,]` is a table: `t[row, column]`' },
    ],
  },
  game: {
    kind: 'order',
    task: { az: 'sətirləri elə düz ki, proqram bütün qiymətlərin cəmini, `16` yazsın.', en: 'put the lines in order so that the program prints the sum of all the prices, `16`.' },
    lines: ['int[] prices = { 4, 9, 3 };', 'int total = prices[0];', 'for (int i = 1; i < prices.Length; i++)', '{', '    total += prices[i];', '}', 'Console.WriteLine(total);'],
    explanation: {
      az: 'cəm birinci qiymətdən, 4-dən başlayır, ona görə dövr index 1-dən gedir: 4, 13, 16. ekrana yazmaq dövrdən sonradır.',
      en: 'the sum starts with the first price, 4, so the loop begins at index 1: 4, 13, 16. printing comes after the loop.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: arrays', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/arrays' },
    { title: 'Microsoft Learn: indices and ranges', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/tutorials/ranges-indexes' },
    { title: 'Microsoft Learn: the Array class', url: 'https://learn.microsoft.com/en-us/dotnet/api/system.array' },
  ],
}
