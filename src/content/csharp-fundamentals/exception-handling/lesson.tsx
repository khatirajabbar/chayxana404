import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  AskedTheNumber, AskedTheText, BigNetFirst, CaughtOutside, FellThrough, FileGone, FormatCaught, LightsAfterTrouble, LightsAfterWork,
  LightsBeforeLeaving, NoPlan, NothingBroke, PlanB, ReadsTheMessage, ReadsTheType, Silence, Thrown, TwoPoured, WordOrderProps, ZeroCaught,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const readTeas = (typed: string, prints: string) =>
  csharp(`try\n{\n    int teas = int.Parse("${typed}");\n    Console.WriteLine(teas);\n}\ncatch\n{\n    Console.WriteLine("ask again");\n}\nConsole.WriteLine("open");`, prints)

const planB: Part = {
  title: { az: '`try` və `catch`: B planı', en: '`try` and `catch`: a plan B' },
  paragraphs: [
    {
      az: 'exception proqram işləyəndə baş verən problemdir: mətn ədəd deyil, fayl yoxdur, 0-a bölürük. heç kim onunla məşğul olmasa, proqram dayanır. debugging dərsində bunları tapırdıq, burada isə onlara hazır oluruq.',
      en: 'an exception is a problem that happens while the program runs: the text is not a number, the file is missing, something is divided by 0. if nobody deals with it, the program stops. in the lesson “debugging” we looked for them, and here we get ready for them.',
    },
    {
      az: 'alınmaya bilən işi `try` blokuna, B planını `catch` blokuna yazırsan. problem çıxan kimi `try`-ın qalanı buraxılır və `catch` işləyir. sonra proqram onların altından davam edir.',
      en: 'you put the work that may go wrong into the `try` block, and plan B into the `catch` block. as soon as there is a problem, the rest of the `try` is skipped and the `catch` runs. then the program goes on below them.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo çayların sayını oxuyur. kağızda nə yazılıb?', en: 'samo reads the number of teas. what does the note say?' },
  choices: [
    {
      label: same('`"5"`'),
      mood: 'happy',
      says: { az: 'beş. anladım. B planı cibimdə qaldı.', en: 'five. understood. plan B stays in my pocket.' },
      example: readTeas('5', '5\nopen'),
      meaning: {
        az: 'problem olmadı: `try` axıra qədər işlədi, `catch` isə buraxıldı.',
        en: 'there was no problem: the `try` ran to its end, and the `catch` was skipped.',
      },
      Picture: NothingBroke,
    },
    {
      label: same('`"five"`'),
      mood: 'smug',
      says: { az: 'ədəd deyil. sakitəm. B planına keçirəm.', en: 'not a number. i stay calm. on to plan B.' },
      example: readTeas('five', 'ask again\nopen'),
      meaning: {
        az: '`Parse`-da exception oldu, ona görə `Console.WriteLine(teas)` heç işləmədi. `catch`-dən sonra proqram davam etdi və `open` yazıldı.',
        en: '`Parse` caused an exception, so `Console.WriteLine(teas)` never ran. after the `catch` the program went on and printed `open`.',
      },
      Picture: PlanB,
    },
    {
      label: { az: '`"five"`, `try`-sız', en: '`"five"`, without `try`' },
      mood: 'asleep',
      says: { az: 'f… i… v… sistem dayandı.', en: 'f… i… v… system stopped.' },
      example: csharp('int teas = int.Parse("five");\nConsole.WriteLine(teas);\nConsole.WriteLine("open");', "Unhandled exception. System.FormatException: The input string 'five' was not in a correct format."),
      meaning: {
        az: '“unhandled” heç kimin tutmadığı deməkdir. proqram birinci sətirdə dayandı, `open` da yazılmadı. terminalda mesajın altında stack trace də görünür, burada yalnız birinci sətir var.',
        en: '“unhandled” means that nobody caught it. the program stopped at the first line, and `open` was not printed either. in the terminal you also see the stack trace below the message, here there is only the first line.',
      },
      Picture: NoPlan,
    },
  ],
}

const divide = (typed: string, prints: string) =>
  csharp(`try\n{\n    Console.WriteLine(12 / int.Parse("${typed}"));\n}\ncatch (FormatException)\n{\n    Console.WriteLine("not a number");\n}\ncatch (DivideByZeroException)\n{\n    Console.WriteLine("no guests");\n}`, prints)

const rightNet: Part = {
  title: { az: 'hansı exception? hər tora öz balığı', en: 'which exception? every net has its fish' },
  paragraphs: [
    {
      az: 'hər exception-un tipi var, mesajda onu görürsən: `FormatException`, `DivideByZeroException`. `catch (FormatException)` format problemini tutur, 0-a bölmək isə onun yanından keçib gedir. bir `try`-ın altında bir neçə `catch` ola bilər, uyğun gələn birincisi işləyir. heç biri uyğun gəlmirsə, exception tutulmamış qalır.',
      en: 'every exception has a type, and you see it in the message: `FormatException`, `DivideByZeroException`. `catch (FormatException)` catches a problem with the format, and a division by 0 flies past it. a `try` can have several `catch`es below it, and the first one that fits runs. if none of them fits, the exception is not caught.',
    },
    {
      az: '`catch (Exception)` isə, tipi yazılmayan `catch` kimi, demək olar hamısını tutur. ona görə o, axırda durmalıdır. yalnız nə edəcəyini bildiyin problemi tut.',
      en: '`catch (Exception)`, like a `catch` without a type, catches nearly all of them. so it has to stand last. only catch a problem when you know what to do about it.',
    },
  ],
  who: 'xezri',
  tryIt: { az: '12 tort qonaqlara bölünür. xəzri torları gərib. qonaqların sayı:', en: '12 cakes are shared among the guests. xəzri is holding the nets. the number of guests:' },
  choices: [
    {
      label: same('`"two"`'),
      mood: 'happy',
      says: { az: 'tutdum! birinci tordadır!', en: 'got it! it’s in the first net!' },
      example: divide('two', 'not a number'),
      meaning: {
        az: '`"two"` ədədə çevrilmədi: `FormatException`. birinci `catch` uyğun gəldi, ikincisi buraxıldı.',
        en: '`"two"` could not become a number: a `FormatException`. the first `catch` fits, so the second one is skipped.',
      },
      Picture: FormatCaught,
    },
    {
      label: same('`"0"`'),
      mood: 'smug',
      says: { az: 'birincidən keçdi, ikincidə ilişdi!', en: 'past the first one, stuck in the second!' },
      example: divide('0', 'no guests'),
      meaning: {
        az: '0 düzgün ədəddir, amma ona bölmək olmur. tip `DivideByZeroException` oldu və ikinci `catch` işlədi.',
        en: '0 is a proper number, but you can’t divide by it. the type was `DivideByZeroException`, so the second `catch` ran.',
      },
      Picture: ZeroCaught,
    },
    {
      label: { az: '`"0"`, bir torla', en: '`"0"`, one net only' },
      mood: 'shocked',
      says: { az: 'torun yanından uçub getdi!', en: 'it flew right past my net!' },
      example: csharp('try\n{\n    Console.WriteLine(12 / int.Parse("0"));\n}\ncatch (FormatException)\n{\n    Console.WriteLine("not a number");\n}', 'Unhandled exception. System.DivideByZeroException: Attempted to divide by zero.'),
      meaning: {
        az: '`catch` var, amma başqa tip üçündür. uyğun `catch` tapılmayanda proqram dayanır.',
        en: 'there is a `catch`, but it is for another type. when no `catch` fits, the program stops.',
      },
      Picture: FellThrough,
    },
    {
      label: { az: 'böyük tor birinci', en: 'the big net first' },
      mood: 'furious',
      says: { az: 'böyük tor hamısını tutur! mənə nə qalır?', en: 'the big net takes it all! what’s left for me?' },
      example: csharp('try\n{\n    Console.WriteLine(int.Parse("two"));\n}\ncatch (Exception)\n{\n    Console.WriteLine("something broke");\n}\ncatch (FormatException)\n{\n    Console.WriteLine("not a number");\n}', "error CS0160: A previous catch clause already catches all exceptions of this or of a super type ('Exception')"),
      meaning: {
        az: '`FormatException` də bir `Exception`-dur, ona görə ikinci `catch` heç vaxt işləməzdi. compiler bunu görür. əvvəl dəqiqini, sonra ümumisini yaz.',
        en: 'a `FormatException` is an `Exception` too, so the second `catch` could never run. the compiler sees that. write the exact one first and the general one after it.',
      },
      Picture: BigNetFirst,
    },
  ],
}

const evidence: Part = {
  title: { az: 'exception obyektdir, onu oxu', en: 'an exception is an object, so read it' },
  paragraphs: [
    {
      az: '`catch (FormatException problem)` yazanda exception obyektinə ad verirsən. `problem.Message` nə baş verdiyini mətnlə deyir, `problem.GetType().Name` tipin adını verir.',
      en: 'with `catch (FormatException problem)` you give the exception object a name. `problem.Message` says in words what happened, and `problem.GetType().Name` gives you the name of its type.',
    },
    {
      az: 'ən pis `catch` boş olandır. problem baş verir, amma heç kim bilmir, proqram isə səhv dəyərlərlə davam edir. heç olmasa, mesajı bir yerə yaz.',
      en: 'the worst `catch` is an empty one. the problem happens, nobody hears about it, and the program goes on with wrong values. at least write the message down somewhere.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran hadisə yerindədir. nə etsin?', en: 'kamran is at the scene. what should kamran do?' },
  choices: [
    {
      label: same('`problem.Message`'),
      mood: 'smug',
      says: { az: 'şahid danışır: “two” kimdir?', en: 'the witness talks: who is this “two”?' },
      example: csharp('try\n{\n    Console.WriteLine(int.Parse("two"));\n}\ncatch (FormatException problem)\n{\n    Console.WriteLine(problem.Message);\n}', "The input string 'two' was not in a correct format."),
      meaning: {
        az: 'bu, proqram dayananda gördüyün mesajdır. indi isə proqram dayanmır, mesajı sən yazırsan.',
        en: 'it is the message you see when a program stops. only now the program does not stop, and you are the one who prints it.',
      },
      Picture: ReadsTheMessage,
    },
    {
      label: same('`GetType().Name`'),
      mood: 'calm',
      says: { az: 'adını yazdım: IndexOutOfRangeException.', en: 'name noted: IndexOutOfRangeException.' },
      example: csharp('try\n{\n    int[] sugar = { 2, 0 };\n    Console.WriteLine(sugar[5]);\n}\ncatch (Exception problem)\n{\n    Console.WriteLine(problem.GetType().Name);\n}', 'IndexOutOfRangeException'),
      meaning: {
        az: 'tutulan obyekt öz əsl tipini saxlayır, `catch`-də `Exception` yazılsa da.',
        en: 'the object keeps its real type, even though the `catch` says `Exception`.',
      },
      Picture: ReadsTheType,
    },
    {
      label: { az: 'boş `catch`', en: 'an empty `catch`' },
      mood: 'furious',
      says: { az: 'kimsə sübutu gizlədib! sıfır çay?!', en: 'somebody hid the evidence! zero teas?!' },
      example: csharp('int teas = 0;\ntry\n{\n    teas = int.Parse("five");\n}\ncatch\n{\n}\nConsole.WriteLine($"{teas} teas");', '0 teas'),
      meaning: {
        az: 'xəta yoxdur, amma cavab səhvdir: qonaq 5 çay istəmişdi. runtime error logic error-a çevrildi, onu isə tapmaq daha çətindir.',
        en: 'there is no error, but the answer is wrong: the guest wanted 5 teas. we turned a runtime error into a logic error, which is harder to find.',
      },
      Picture: Silence,
    },
  ],
}

const lightsOff: Part = {
  title: { az: '`finally`: işığı söndürməyi unutma', en: '`finally`: remember the lights' },
  paragraphs: [
    {
      az: 'bəzi işlər hər iki halda görülməlidir: faylı bağlamaq, işığı söndürmək. bunları `finally` blokuna yazırsan. `try` alınsa da işləyir, `catch` işləsə də.',
      en: 'some things have to be done in both cases: closing a file, turning off the lights. they go into the `finally` block. it runs when the `try` worked, and it runs after a `catch` too.',
    },
    {
      az: 'exception-u heç bir `catch` tutmasa, `finally`-yə arxayın olma: proqram dayananda onun işləməsi əməliyyat sistemindən asılıdır.',
      en: 'when no `catch` anywhere catches the exception, don’t rely on `finally`: whether it still runs while the program stops depends on the operating system.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'gecədir. dolma işığı söndürüb yatmaq istəyir. gün necə keçib?', en: 'it is night. dolma wants the lights off and sleep. how was the day?' },
  choices: [
    {
      label: { az: 'sakit gün', en: 'a quiet day' },
      mood: 'calm',
      says: { az: 'söndür.', en: 'off.' },
      example: csharp('try\n{\n    Console.WriteLine(12 / 4);\n}\ncatch (DivideByZeroException)\n{\n    Console.WriteLine("no guests");\n}\nfinally\n{\n    Console.WriteLine("lights off");\n}', '3\nlights off'),
      meaning: {
        az: '`try` alındı, `catch` buraxıldı, `finally` işlədi.',
        en: 'the `try` worked, the `catch` was skipped, and the `finally` ran.',
      },
      Picture: LightsAfterWork,
    },
    {
      label: { az: 'problemli gün', en: 'a day with trouble' },
      mood: 'sleepy',
      says: { az: 'yenə söndür.', en: 'still off.' },
      example: csharp('int guests = 0;\ntry\n{\n    Console.WriteLine(12 / guests);\n}\ncatch (DivideByZeroException)\n{\n    Console.WriteLine("no guests");\n}\nfinally\n{\n    Console.WriteLine("lights off");\n}', 'no guests\nlights off'),
      meaning: {
        az: 'exception tutuldu, `catch` işlədi, ondan sonra da `finally`.',
        en: 'the exception was caught, the `catch` ran, and after it the `finally`.',
      },
      Picture: LightsAfterTrouble,
    },
    {
      label: { az: '`return` ilə çıxmaq', en: 'leaving with `return`' },
      mood: 'shocked',
      says: { az: 'qapıdan qayıtdı!', en: 'back from the door!' },
      example: csharp('Console.WriteLine(Close());\n\nstring Close()\n{\n    try\n    {\n        return "door closed";\n    }\n    finally\n    {\n        Console.WriteLine("lights off");\n    }\n}', 'lights off\ndoor closed'),
      meaning: {
        az: '`return` method-u bitirir, amma `finally` ondan əvvəl işləməyə macal tapır. ona görə `lights off` birinci yazıldı. burada `catch` də yoxdur, `finally` ilə `try` bəsdir.',
        en: '`return` ends the method, but the `finally` still gets its turn before that. so `lights off` came first. there is no `catch` here either, `try` and `finally` are enough.',
      },
      Picture: LightsBeforeLeaving,
    },
  ],
}

const pour = '\n\nvoid Pour(int glasses)\n{\n    if (glasses < 1)\n    {\n        throw new ArgumentException("no glasses");\n    }\n    Console.WriteLine($"{glasses} poured");\n}'

const throwing: Part = {
  title: { az: '`throw`: “belə olmaz!” demək', en: '`throw`: saying “not like this!”' },
  paragraphs: [
    {
      az: 'exception-u özün də ata bilərsən. method-a mənasız dəyər gəlibsə, mənfi üç stəkan kimi, səssizcə səhv iş görmək əvəzinə `throw` yaz: method orada dayanır və problem çağırana gedir.',
      en: 'you can throw an exception yourself. when a method gets a value that makes no sense, like minus three glasses, don’t let it quietly do the wrong thing. write `throw`: the method stops there, and the problem goes to the caller.',
    },
    {
      az: 'C#-da hazır tiplər var: pis argument üçün `ArgumentException` yarayır. mesajı elə yaz ki, oxuyan nəyi düzəldəcəyini bilsin.',
      en: 'C# has ready-made types: `ArgumentException` suits a bad argument. write the message so that the reader knows what to fix.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgizdən neçə stəkan istəyək?', en: 'how many glasses do we ask nərgiz for?' },
  choices: [
    {
      label: same('`Pour(2)`'),
      mood: 'happy',
      says: { az: 'iki stəkan, buyur!', en: 'two glasses, here you go!' },
      example: csharp('Pour(2);' + pour, '2 poured'),
      meaning: {
        az: 'şərt `False` oldu, `throw` işləmədi, method axıra qədər getdi.',
        en: 'the condition was `False`, so the `throw` did not run, and the method went on to its end.',
      },
      Picture: TwoPoured,
    },
    {
      label: same('`Pour(-3)`'),
      mood: 'furious',
      says: { az: 'mənfi üç?! stəkanları geri içim?!', en: 'minus three?! shall i un-drink them?!' },
      example: csharp('Pour(-3);\nConsole.WriteLine("next guest");' + pour, 'Unhandled exception. System.ArgumentException: no glasses'),
      meaning: {
        az: '`throw` method-u dayandırdı. çağıran da tutmadı, ona görə bütün proqram dayandı və `next guest` yazılmadı.',
        en: 'the `throw` stopped the method. the caller did not catch it, so the whole program stopped, and `next guest` was not printed.',
      },
      Picture: Thrown,
    },
    {
      label: { az: '`Pour(-3)`, `try` içində', en: '`Pour(-3)`, inside a `try`' },
      mood: 'smug',
      says: { az: 'mən dedim, sən eşitdin. razılaşdıq.', en: 'i said it, you heard it. we have a deal.' },
      example: csharp('try\n{\n    Pour(-3);\n}\ncatch (ArgumentException problem)\n{\n    Console.WriteLine(problem.Message);\n}' + pour, 'no glasses'),
      meaning: {
        az: '`throw` bir method-da, `catch` başqa yerdədir. exception çağırışlarla geri gedir və ilk uyğun `catch`-də dayanır.',
        en: 'the `throw` is in one method and the `catch` in another place. an exception travels back through the calls until the first `catch` that fits.',
      },
      Picture: CaughtOutside,
    },
  ],
}

const askFirst: Part = {
  title: { az: 'gözlənilən işi əvvəlcədən soruş', en: 'ask first when you expect it' },
  paragraphs: [
    {
      az: 'exception gözlənilməz hallar üçündür. qonağın ədəd yerinə söz yazması isə tez-tez olur, onu sual ilə yoxlamaq daha sadə oxunur: `int.TryParse`, ya da adi `if`.',
      en: 'exceptions are for the unexpected. but guests often type a word where a number should be, and a question is easier to read then: `int.TryParse`, or a plain `if`.',
    },
    {
      az: 'əvvəlcədən yoxlamaq kömək etməyən hallar da var: fayl yoxlamadan sonra da silinə bilər, internet yarıda kəsilə bilər. `try` məhz orada lazımdır.',
      en: 'sometimes checking first is not enough: a file can be deleted right after you checked, and the internet can fail halfway. that is where you need a `try`.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə problemi qabaqlaya bilərmi?', en: 'can lalə get ahead of the problem?' },
  choices: [
    {
      label: same('`int.TryParse`'),
      mood: 'happy',
      says: { az: 'əvvəl soruşdum. heç nə qırılmadı!', en: 'i asked first. nothing got broken!' },
      example: csharp('if (int.TryParse("five", out int teas))\n{\n    Console.WriteLine($"{teas} teas");\n}\nelse\n{\n    Console.WriteLine("a number, please");\n}', 'a number, please'),
      meaning: {
        az: '`out int teas` ədədi qoymaq üçün `teas` dəyişəni yaradır. mətn ədəd olmadığı üçün `TryParse` `False` qaytardı və `else` işlədi. exception heç yaranmadı.',
        en: '`out int teas` makes the variable `teas` for the number. the text is not a number, so `TryParse` returned `False` and the `else` ran. there was no exception at all.',
      },
      Picture: AskedTheText,
    },
    {
      label: same('`if (guests == 0)`'),
      mood: 'smug',
      says: { az: 'qonaq yoxdursa, tortu bölmürəm. özüm yeyirəm.', en: 'no guests, no sharing. more cake for me.' },
      example: csharp('int guests = 0;\nif (guests == 0)\n{\n    Console.WriteLine("no guests");\n}\nelse\n{\n    Console.WriteLine(12 / guests);\n}', 'no guests'),
      meaning: {
        az: '0-a bölmək əvvəlcədən görünən haldır. bir `if` bəsdir, `DivideByZeroException` gözləmək lazım deyil.',
        en: 'dividing by 0 is something you can see coming. one `if` is enough, there is no need to wait for a `DivideByZeroException`.',
      },
      Picture: AskedTheNumber,
    },
    {
      label: { az: 'faylı oxumaq', en: 'reading a file' },
      mood: 'shocked',
      says: { az: 'menyu yoxa çıxıb! yaxşı ki, planım var idi.', en: 'the menu is gone! good thing i had a plan.' },
      example: csharp('try\n{\n    string menu = File.ReadAllText("menu.txt");\n    Console.WriteLine(menu);\n}\ncatch (FileNotFoundException)\n{\n    Console.WriteLine("the menu is missing");\n}', 'the menu is missing'),
      meaning: {
        az: '`File.ReadAllText` faylın bütün mətnini oxuyur. belə fayl yoxdur, `FileNotFoundException` oldu. fayl sənin kodundan kənardadır, ona görə `try` burada yerindədir.',
        en: '`File.ReadAllText` reads all the text of a file. there is no such file, so we got a `FileNotFoundException`. files live outside your code, so a `try` is right here.',
      },
      Picture: FileGone,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'which-letters', idea: 'flow',
    example: csharp('Console.WriteLine("a");\ntry\n{\n    Console.WriteLine("b");\n    int.Parse("x");\n    Console.WriteLine("c");\n}\ncatch (FormatException)\n{\n    Console.WriteLine("d");\n}\nConsole.WriteLine("e");', 'a\nb\nd\ne'),
    explanation: {
      az: '`"x"` ədəd deyil. `try`-ın qalanı, yəni `c` buraxılır, `catch` `d` yazır, sonra proqram davam edir.',
      en: '`"x"` is not a number. the rest of the `try`, the `c`, is skipped, the `catch` prints `d`, and then the program goes on.',
    },
  },
  {
    kind: 'output', id: 'jam-in-sum', idea: 'flow',
    example: csharp('int sum = 0;\nstring[] typed = { "3", "jam", "4" };\nforeach (string text in typed)\n{\n    try\n    {\n        sum += int.Parse(text);\n    }\n    catch (FormatException)\n    {\n        sum += 10;\n    }\n}\nConsole.WriteLine(sum);', '17'),
    explanation: {
      az: '`try` dövrün içindədir, ona görə problemdən sonra dövr davam edir: `3 + 10 + 4`.',
      en: 'the `try` is inside the loop, so the loop goes on after the problem: `3 + 10 + 4`.',
    },
  },
  {
    kind: 'output', id: 'wash-and-dry', idea: 'finally',
    example: csharp('try\n{\n    Console.WriteLine("wash");\n}\ncatch (Exception)\n{\n    Console.WriteLine("mop");\n}\nfinally\n{\n    Console.WriteLine("dry");\n}', 'wash\ndry'),
    explanation: {
      az: 'problem olmadı, ona görə `mop` yazılmır. `finally` isə yenə işləyir.',
      en: 'there was no problem, so `mop` is not printed. the `finally` runs anyway.',
    },
  },
  {
    kind: 'output', id: 'table-nine', idea: 'throw',
    example: csharp('try\n{\n    Sit(9);\n    Console.WriteLine("welcome");\n}\ncatch (ArgumentException problem)\n{\n    Console.WriteLine(problem.Message);\n}\n\nvoid Sit(int table)\n{\n    if (table > 5)\n    {\n        throw new ArgumentException("no such table");\n    }\n    Console.WriteLine("sit down");\n}', 'no such table'),
    explanation: {
      az: '`throw` `Sit`-i dayandırır, `sit down` yazılmır. çağıran tərəfdə də `welcome` buraxılır, `catch` mesajı yazır.',
      en: 'the `throw` stops `Sit`, so there is no `sit down`. on the calling side `welcome` is skipped too, and the `catch` prints the message.',
    },
  },
  {
    kind: 'output', id: 'third-price', idea: 'types',
    example: csharp('int[] prices = { 4, 6 };\ntry\n{\n    Console.WriteLine(prices[2]);\n}\ncatch (FormatException)\n{\n    Console.WriteLine("format");\n}\ncatch (IndexOutOfRangeException)\n{\n    Console.WriteLine("index");\n}\ncatch (Exception)\n{\n    Console.WriteLine("other");\n}', 'index'),
    explanation: {
      az: '`prices[2]` yoxdur. `catch`-lər yuxarıdan yoxlanılır, birinci uyğun gələn işləyir, `other` isə buraxılır.',
      en: 'there is no `prices[2]`. the `catch`es are checked from the top, the first one that fits runs, and `other` is skipped.',
    },
  },
  {
    kind: 'choice', id: 'wrong-net', idea: 'types',
    question: { az: '`try`-da `DivideByZeroException` baş verir, altında isə yalnız `catch (FormatException)` var. nə olur?', en: 'a `DivideByZeroException` happens in the `try`, and below it there is only a `catch (FormatException)`. what happens?' },
    options: [
      { az: '`catch` işləmir, exception tutulmamış qalır', en: 'the `catch` does not run, and the exception is not caught' },
      { az: '`catch` işləyir, çünki hər `catch` hər şeyi tutur', en: 'the `catch` runs, because every `catch` catches everything' },
      { az: 'səhv sətir buraxılır, `try` növbəti sətirdən davam edir', en: 'the bad line is skipped, and the `try` goes on with the next one' },
      { az: 'compiler bunu əvvəlcədən görür və kodu işə salmır', en: 'the compiler sees it in advance and does not run the code' },
    ],
    explanation: {
      az: '`catch (FormatException)` bölmə problemini tutmur. çağıranlardan heç biri də tutmasa, proqram dayanır.',
      en: '`catch (FormatException)` does not catch a problem with dividing. if none of the callers catches it either, the program stops.',
    },
  },
  {
    kind: 'choice', id: 'age-typed', idea: 'ask',
    question: { az: 'qonaq yaşını yazır və tez-tez hərf yazır. ən uyğun yol hansıdır?', en: 'guests type their age, and they often type letters. what fits best?' },
    options: [
      { az: '`int.TryParse` ilə yoxla, alınmasa, yenidən soruş', en: 'check with `int.TryParse`, and ask again if it fails' },
      { az: '`int.Parse` yaz, altında boş bir `catch` saxla', en: 'use `int.Parse` with an empty `catch` below it' },
      { az: '`int.Parse` yaz, proqram dayansın, qonaq öyrənsin', en: 'use `int.Parse` and let the program stop as a lesson' },
      { az: '`throw` yaz ki, qonaq hərf yaza bilməsin', en: 'use `throw`, so that the guest can’t type letters' },
    ],
    explanation: {
      az: 'bu, gözlənilən haldır, ona görə sual vermək bəsdir. boş `catch` isə problemi gizlədir.',
      en: 'you expect this to happen, so asking is enough. an empty `catch` would only hide the problem.',
    },
  },
  {
    kind: 'choice', id: 'exception-on-top', idea: 'types',
    question: { az: 'niyə `catch (Exception)` axırıncı yazılır?', en: 'why does `catch (Exception)` stand last?' },
    options: [
      { az: 'birinci dursa, altındakılara növbə çatmaz', en: 'if it came first, the ones below would never get a turn' },
      { az: 'ən az rast gəlinən exception odur, tələsmək lazım deyil', en: 'it is the rarest exception, so there is no hurry' },
      { az: '`finally` yalnız ondan sonra yazıla bilər', en: 'a `finally` can only be written after it' },
      { az: '`catch`-lər aşağıdan yuxarıya doğru yoxlanılır', en: 'the `catch`es are checked from the bottom to the top' },
    ],
    explanation: {
      az: 'uyğun gələn birinci `catch` işləyir, `Exception`-a isə hamısı uyğundur. compiler belə sıraya CS0160 xətası verir.',
      en: 'the first `catch` that fits runs, and they all fit `Exception`. the compiler answers such an order with the error CS0160.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-exception', idea: 'flow',
    question: { az: 'exception nədir?', en: 'what is an exception?' },
    options: [
      { az: 'proqram işləyəndə baş verən problemi bildirən obyekt', en: 'an object that reports a problem while the program runs' },
      { az: 'compiler-in kodda tapdığı yazı səhvi', en: 'a typing mistake that the compiler finds in the code' },
      { az: 'proqramın dayandığı sətrə qoyulan işarə', en: 'a mark on the line where the program pauses' },
    ],
    explanation: { az: 'onun tipi və mesajı var. tutulmasa, proqram dayanır.', en: 'it has a type and a message. if nobody catches it, the program stops.' },
  },
  {
    kind: 'choice', id: 'k-three-blocks', idea: 'finally',
    question: { az: '`catch` ilə `finally` arasında fərq nədir?', en: 'what is the difference between `catch` and `finally`?' },
    options: [
      { az: '`catch` yalnız problemdə işləyir, `finally` problemsiz də', en: '`catch` only runs after a problem, `finally` without one too' },
      { az: '`finally` yalnız problemdə işləyir, `catch` problemsiz də', en: '`finally` only runs after a problem, `catch` without one too' },
      { az: '`catch` birinci problemi tutur, `finally` isə ikincini', en: '`catch` takes the first problem, `finally` the second one' },
    ],
    explanation: { az: '`finally` səliqə üçündür: faylı bağlamaq, işığı söndürmək.', en: '`finally` is for tidying up: closing a file, turning off the lights.' },
  },
  {
    kind: 'choice', id: 'k-empty-catch', idea: 'object',
    question: { az: 'boş `catch` niyə pisdir?', en: 'why is an empty `catch` bad?' },
    options: [
      { az: 'problem gizlənir, proqram səhv dəyərlə davam edir', en: 'it hides the problem, and the program goes on with a wrong value' },
      { az: 'compiler boş bloku xəta sayır və dayanır', en: 'the compiler treats an empty block as an error and stops' },
      { az: 'boş `catch` heç nə tutmur, proqram dayanır', en: 'an empty `catch` catches nothing, so the program stops' },
    ],
    explanation: { az: 'xəta mesajı görünmür, səbəbi isə çox sonra axtarmalı olursan.', en: 'nobody sees a message, and much later you have to search for the reason.' },
  },
  {
    kind: 'choice', id: 'k-throw', idea: 'throw',
    question: { az: '`throw` nə edir?', en: 'what does `throw` do?' },
    options: [
      { az: 'exception atır: method dayanır, problem çağırana gedir', en: 'it throws an exception: the method stops, the caller gets the problem' },
      { az: 'exception-u tutur və proqramın davam etməsinə imkan verir', en: 'it catches an exception and lets the program go on' },
      { az: 'mesajı ekrana yazır və növbəti sətirdən davam edir', en: 'it prints a message and goes on with the next line' },
    ],
    explanation: { az: '`throw` problemi bildirir, `catch` isə onunla məşğul olur.', en: '`throw` reports a problem, and `catch` deals with it.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'exception proqram işləyəndə çıxan problemdir: `try` işi yoxlayır, `catch` B planıdır, `finally` isə hər iki halda səliqə yaradır.',
    en: 'an exception is a problem while the program runs: `try` does the risky work, `catch` is the plan B, and `finally` tidies up in both cases.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'samo', right: 'xezri' },
    Props: WordOrderProps,
    shots: [
      { seconds: 2, speaker: 'noxud', text: { az: 'beş çay! kağıza sözlə yazdım.', en: 'five teas! i wrote it as a word.' }, moods: { noxud: 'happy' } },
      { seconds: 2.2, speaker: 'samo', text: { az: 'f… i… bu, ədəd deyil. bağlanıram.', en: 'f… i… not a number. shutting down.' }, moods: { samo: 'shocked', noxud: 'happy' } },
      { seconds: 1.5, moods: { samo: 'asleep', noxud: 'shocked', xezri: 'shocked' } },
      { seconds: 2.2, speaker: 'xezri', text: { az: 'bir kağıza görə çayxana bağlandı?!', en: 'one note, and the tea house is closed?!' }, moods: { samo: 'asleep', noxud: 'crying', xezri: 'furious' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'samo, sənə B planı lazımdır!', en: 'samo, you need a plan B!' }, moods: { samo: 'asleep', noxud: 'happy' } },
      { seconds: 1.9, speaker: 'samo', text: { az: 'B planı: soruş. neçə çay? beş!', en: 'plan B: ask. how many teas? five!' }, moods: { samo: 'happy', noxud: 'loving', xezri: 'happy' } },
    ],
  },
  parts: [planB, rightNet, evidence, lightsOff, throwing, askFirst],
  mistakes: [
    {
      title: { az: 'dəyişəni `try`-ın içində yaratmaq', en: 'making the variable inside the `try`' },
      wrong: csharp('try\n{\n    int teas = int.Parse("5");\n}\ncatch (FormatException)\n{\n    Console.WriteLine("not a number");\n}\nConsole.WriteLine(teas);', "error CS0103: The name 'teas' does not exist in the current context"),
      right: csharp('int teas = 0;\ntry\n{\n    teas = int.Parse("5");\n}\ncatch (FormatException)\n{\n    Console.WriteLine("not a number");\n}\nConsole.WriteLine(teas);', '5'),
      why: {
        az: '`try` da blokdur, içində yaranan dəyişən orada qalır (scope). sonra da lazımdırsa, onu `try`-dan əvvəl yarat.',
        en: 'a `try` is a block too, and a variable that is made in it stays there (its scope). if you need it later, make it before the `try`.',
      },
    },
    {
      title: { az: 'hər şeyi `catch (Exception)` ilə tutmaq', en: 'catching everything with `catch (Exception)`' },
      wrong: csharp('string? guest = null;\ntry\n{\n    int age = int.Parse("7");\n    Console.WriteLine(guest!.Length + age);\n}\ncatch (Exception)\n{\n    Console.WriteLine("the age is not a number");\n}', 'the age is not a number'),
      right: csharp('string? guest = null;\ntry\n{\n    int age = int.Parse("7");\n    Console.WriteLine(guest!.Length + age);\n}\ncatch (FormatException)\n{\n    Console.WriteLine("the age is not a number");\n}', 'Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.'),
      why: {
        az: '`guest!` compiler-in xəbərdarlığını susdurur. yaş düz idi, problem `guest`-in `null` olmasındadır. birinci kod səni aldatdı, ikincisi isə dayanıb əsl səbəbi göstərdi: indi onu düzəldə bilərsən.',
        en: 'the `!` in `guest!` silences the warning of the compiler. the age was fine, the problem is that `guest` is `null`. the first code fooled you. the second one stopped and showed the real reason, so now you can fix it.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`try` işi görür, problem çıxsa, qalanını buraxıb `catch`-ə keçir', en: '`try` does the work, and at a problem it skips the rest and goes to the `catch`' },
      { az: '`catch`-in mötərizəsində exception-un tipi durur. dəqiqi əvvəl, `Exception` axırda', en: 'the type of the exception stands in the brackets of the `catch`. the exact ones first, `Exception` last' },
      { az: '`problem.Message` nə baş verdiyini deyir', en: '`problem.Message` says what happened' },
      { az: '`finally` problem olsa da, olmasa da işləyir: səliqə üçündür', en: '`finally` runs with or without a problem: it is for tidying up' },
      { az: '`throw new ArgumentException("...")` problemi çağırana bildirir', en: '`throw new ArgumentException("...")` reports a problem to the caller' },
      { az: 'boş `catch` yazma, o, problemi gizlədir', en: 'don’t write an empty `catch`, it hides the problem' },
      { az: 'gözlənilən hal üçün `if` və ya `int.TryParse` bəsdir', en: 'for things you expect, an `if` or `int.TryParse` is enough' },
    ],
  },
  game: {
    kind: 'order',
    task: { az: 'qısa bloku bir sətirdə də yazmaq olar. sətirləri elə düz ki, proqram əvvəl `thanks`, sonra `1` yazsın.', en: 'a short block can also stand on one line. put the lines in order so that the program prints `thanks` and then `1`.' },
    lines: ['int teas = 0;', 'try { teas = int.Parse("ten"); }', 'catch (FormatException) { teas = 1; }', 'finally { Console.WriteLine("thanks"); }', 'Console.WriteLine(teas);'],
    explanation: {
      az: '`teas` `try`-dan əvvəl yaranır ki, axırda da görünsün. `"ten"` ədəd deyil, ona görə `catch` 1 qoyur. sonra `finally` təşəkkür edir, ən axırda ədəd yazılır.',
      en: '`teas` is made before the `try`, so that we can still see it at the end. `"ten"` is not a number, so the `catch` puts in a 1. then the `finally` says thanks, and the number is printed last.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: exceptions', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/exceptions/' },
    { title: 'Microsoft Learn: try, catch, finally and throw', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/exception-handling-statements' },
    { title: 'Microsoft Learn: best practices for exceptions', url: 'https://learn.microsoft.com/en-us/dotnet/standard/exceptions/best-practices-for-exceptions' },
  ],
}
