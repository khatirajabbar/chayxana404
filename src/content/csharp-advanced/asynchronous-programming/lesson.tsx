import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  CaughtAtAwait, ClosedTooSoon, HeardLater, InTheirPlaces, NobodyHeard, OneByOne, OnlyDone, SavedThenClosed, ServedBetween, StandsAndWaits,
  TaskThenTea, ThermometerProps, TicketInHand, TicketIsNotTea, TicketPlusOne, Together, WaitedFirst, WordMissing, WorksMeanwhile,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const waiting: Part = {
  title: { az: 'gözləmək donmaq deyil', en: 'waiting is not freezing' },
  paragraphs: [
    {
      az: 'internetdən cavab almaq, fayl və ya database oxumaq vaxt aparır. adi kod o cavab gələnə qədər donur: növbəti sətir işləmir, pəncərəsi və düymələri olan proqramda düymələr də işləmir. halbuki bu vaxt sənin kodunun görəcəyi iş yoxdur, o, ancaq gözləyir.',
      en: 'getting an answer from the internet, reading a file or a database takes time. ordinary code freezes until the answer is there: the next line does not run, and in a program with windows the buttons stop working. yet your code has nothing to do in that time, it only waits.',
    },
    {
      az: 'asinxron method işi başladır və əlinə `Task` verir. `Task` qəbz kimidir: iş hələ bitməyib, amma onu izləyə bilərsən. `await` “bu iş bitəndə buradan davam et” deməkdir və gözləyəndə thread-i, yəni kodu icra edən işçini, tutub saxlamır.',
      en: 'an asynchronous method starts the job and hands you a `Task`. a `Task` is like a ticket: the job is not finished yet, but you can follow it. `await` means “go on from here when that job is done”, and while it waits, it does not hold on to the thread, the worker that runs your code.',
    },
    {
      az: '`Task.Delay(300)` 300 millisaniyədən sonra bitən bir işdir. bu dərsdə internetin yerinə onu işlədirik.',
      en: '`Task.Delay(300)` is a job that is done after 300 milliseconds. in this lesson it plays the part of the internet.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'su qaynayır, kamran isə çay gözləyir. lalə nə etsin?', en: 'the water is heating up, and kamran is waiting. what should lalə do?' },
  choices: [
    {
      label: same('`Thread.Sleep(300)`'),
      mood: 'asleep',
      says: { az: 'su qaynayana qədər buradan tərpənmirəm…', en: 'i’m not moving until the water boils…' },
      example: csharp('Thread.Sleep(300);\nConsole.WriteLine("water is ready");\nConsole.WriteLine("serve kamran");', 'water is ready\nserve kamran'),
      meaning: {
        az: '`Thread.Sleep` işçinin özünü yatızdırır. 300 millisaniyə ərzində bu thread başqa heç nə edə bilmir.',
        en: '`Thread.Sleep` puts the worker itself to sleep. for 300 milliseconds this thread can’t do anything else.',
      },
      Picture: StandsAndWaits,
    },
    {
      label: { az: '`Task` və `await`', en: '`Task` and `await`' },
      mood: 'happy',
      says: { az: 'su qaynasın, mən kamrana baxım!', en: 'let it boil, i’ll look after kamran!' },
      example: csharp('Task water = Task.Delay(300);\nConsole.WriteLine("serve kamran");\nawait water;\nConsole.WriteLine("water is ready");', 'serve kamran\nwater is ready'),
      meaning: {
        az: 'iş birinci sətirdə başladı, amma kod dayanmadı. yalnız `await water` sətrində gözlədik, o vaxta qədər isə kamrana xidmət etdik.',
        en: 'the job started in the first line, but the code did not stop. we only waited in the line `await water`, and served kamran before that.',
      },
      Picture: WorksMeanwhile,
    },
    {
      label: same('`IsCompleted`'),
      mood: 'smug',
      says: { az: 'qəbz əlimdədir. hazırsan? yox. hələ yox.', en: 'i have the ticket. ready? no. not yet.' },
      example: csharp('Task water = Task.Delay(300);\nConsole.WriteLine(water.IsCompleted);\nawait water;\nConsole.WriteLine(water.IsCompleted);', 'False\nTrue'),
      meaning: {
        az: '`Task` adi obyektdir, onu dəyişəndə saxlamaq, ondan “bitmisən?” soruşmaq olar. `await`-dən sonra cavab həmişə `True`-dur.',
        en: 'a `Task` is an ordinary object: you can keep it in a variable and ask it “are you done?”. after the `await` the answer is always `True`.',
      },
      Picture: TicketInHand,
    },
  ],
}

const brewTea = '\n\nasync Task<string> BrewAsync()\n{\n    await Task.Delay(200);\n    return "tea";\n}'

const asyncMethod: Part = {
  title: { az: 'öz `async` method-un', en: 'an `async` method of your own' },
  paragraphs: [
    {
      az: 'method-un içində `await` yazmaq üçün qabağına `async` qoyulur. qaytardığı tip də dəyişir: cavab `string`-dirsə, `Task<string>` yazılır, cavab yoxdursa, `void` yerinə `Task`. içəridə isə adi `return "tea";` yazırsan.',
      en: 'to use `await` inside a method, you put `async` in front of it. the return type changes too: if the answer is a `string`, you write `Task<string>`, and if there is no answer, `Task` instead of `void`. inside you still write a plain `return "tea";`.',
    },
    {
      az: '`await` qəbzi açıb içindəki dəyəri verir: `Task<string>`-dən `string` çıxır. belə method-ların adını `Async` ilə bitirmək qəbul olunub ki, `await` lazım olduğu görünsün.',
      en: '`await` opens the ticket and gives you the value inside: out of a `Task<string>` comes a `string`. the names of such methods usually end with `Async`, so everybody sees that an `await` is needed.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo çayı 200 millisaniyəyə dəmləyir. necə çağıraq?', en: 'samo brews tea in 200 milliseconds. how do we call it?' },
  choices: [
    {
      label: same('`await BrewAsync()`'),
      mood: 'happy',
      says: { az: 'gözlədin, aldın. mədəni qonaq!', en: 'you waited, you got it. such manners!' },
      example: csharp('string drink = await BrewAsync();\nConsole.WriteLine(drink);' + brewTea, 'tea'),
      meaning: {
        az: '`BrewAsync()` çağırışı `Task<string>` qaytarır, `await` isə onun bitməsini gözləyib içindəki `"tea"`-ni verir.',
        en: '`BrewAsync()` returns a `Task<string>`. `await` waits until it is done and hands you the `"tea"` inside.',
      },
      Picture: TaskThenTea,
    },
    {
      label: { az: 'cavabsız iş', en: 'a job without an answer' },
      mood: 'calm',
      says: { az: 'yudum. başqa sözüm yoxdur.', en: 'washed it. nothing to report.' },
      example: csharp('await WashAsync();\nConsole.WriteLine("next guest");\n\nasync Task WashAsync()\n{\n    await Task.Delay(200);\n    Console.WriteLine("clean");\n}', 'clean\nnext guest'),
      meaning: {
        az: 'burada `Task`-dan dəyər çıxmır, yalnız “bitdi” xəbəri gəlir. onu da gözləmək olar.',
        en: 'no value comes out of this `Task`, only the news that it is done. you can wait for that too.',
      },
      Picture: OnlyDone,
    },
    {
      label: { az: '`await` yoxdur', en: 'no `await`' },
      mood: 'smug',
      says: { az: 'buyur, qəbzini iç.', en: 'here you go, drink your ticket.' },
      example: csharp('string drink = BrewAsync();\nConsole.WriteLine(drink);' + brewTea, "error CS0029: Cannot implicitly convert type 'System.Threading.Tasks.Task<string>' to 'string'"),
      meaning: {
        az: '`await` olmasa, əlində çay yox, onun qəbzi qalır. qəbz `string` deyil, compiler də bunu deyir.',
        en: 'without `await` you hold the ticket and not the tea. a ticket is not a `string`, and that is what the compiler says.',
      },
      Picture: TicketIsNotTea,
    },
    {
      label: { az: '`async` yoxdur', en: 'no `async`' },
      mood: 'furious',
      says: { az: 'gözlə deyirsən, icazə vermirsən!', en: 'you tell me to wait, but you don’t allow it!' },
      example: csharp('string drink = await BrewAsync();\nConsole.WriteLine(drink);\n\nTask<string> BrewAsync()\n{\n    await Task.Delay(200);\n    return "tea";\n}', "error CS4032: The 'await' operator can only be used within an async method. Consider marking this method with the 'async' modifier and changing its return type to 'Task<Task<string>>'.\nerror CS0029: Cannot implicitly convert type 'string' to 'System.Threading.Tasks.Task<string>'"),
      meaning: {
        az: 'qaytarılan tip düzdür, çatmayan yalnız `async` sözüdür. mesajın axırındakı `Task<Task<string>>` səni çaşdırmasın. çağıran tərəfdə `async` yoxdur, çünki faylın top-level statement-lərində `await` elə-belə də işləyir.',
        en: 'the return type is fine, only the word `async` is missing. don’t let the `Task<Task<string>>` in the message fool you. there is no `async` on the calling side, because in the top-level statements of a file `await` works as it is.',
      },
      Picture: WordMissing,
    },
  ],
}

const brewLines = (wait: string) => `\n\nasync Task BrewAsync()\n{\n    Console.WriteLine("boil");\n    ${wait}\n    Console.WriteLine("pour");\n}`

const insideAwait: Part = {
  title: { az: '`await`-də nə baş verir?', en: 'what happens at an `await`?' },
  paragraphs: [
    {
      az: '`async` method-u çağıranda o, adi method kimi dərhal işləməyə başlayır. birinci bitməmiş `await`-ə çatanda isə method orada dayanır, `Task` çağırana qayıdır, çağıran öz işinə davam edir.',
      en: 'when you call an `async` method, it starts working at once, like any other method. at the first `await` that is not done yet, the method stops, the `Task` goes back to the caller, and the caller goes on.',
    },
    {
      az: 'gözlənilən iş bitəndə method qaldığı yerdən davam edir. deməli, `async` sözü özü heç nəyi arxa plana keçirmir. yol verən `await`-dir. `await` özü də yeni thread yaratmır.',
      en: 'when the job is done, the method goes on where it stopped. so the word `async` alone does not move anything into the background. it is the `await` that makes way for others, and `await` itself does not create a new thread.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud sətirlərin sırasını izləyir. çayı necə çağıraq?', en: 'noxud is watching the order of the lines. how do we call for tea?' },
  choices: [
    {
      label: { az: 'dərhal `await`', en: '`await` at once' },
      mood: 'calm',
      says: { az: 'qaynadı, süzdü, sonra verdi. növbə ilə.', en: 'boiled, poured, then served. in turn.' },
      example: csharp('await BrewAsync();\nConsole.WriteLine("serve");' + brewLines('await Task.Delay(300);'), 'boil\npour\nserve'),
      meaning: {
        az: 'çağıran kod da `await`-də dayandı, ona görə `serve` çay tam hazır olandan sonra yazıldı.',
        en: 'the calling code stopped at its `await` too, so `serve` was printed after the tea was completely done.',
      },
      Picture: WaitedFirst,
    },
    {
      label: { az: '`await` sonra', en: '`await` later' },
      mood: 'happy',
      says: { az: 'su qaynayır, biz də işləyirik. ağıllıyam!', en: 'it boils, and we work. how clever of me!' },
      example: csharp('Task tea = BrewAsync();\nConsole.WriteLine("serve");\nawait tea;' + brewLines('await Task.Delay(300);'), 'boil\nserve\npour'),
      meaning: {
        az: '`boil` çağırışın içində yazıldı. method `await`-ə çatıb yol verdi, `serve` araya girdi, 300 millisaniyədən sonra isə `pour` gəldi.',
        en: '`boil` was printed during the call. at its `await` the method made way, `serve` slipped in between, and after 300 milliseconds came `pour`.',
      },
      Picture: ServedBetween,
    },
    {
      label: { az: 'içəridə `Thread.Sleep`', en: '`Thread.Sleep` inside' },
      mood: 'shocked',
      says: { az: 'async yazmışdım axı! niyə dondu?!', en: 'but i wrote async! why did it freeze?!' },
      example: csharp('Task tea = BrewAsync();\nConsole.WriteLine("serve");\nawait tea;' + brewLines('Thread.Sleep(300);'), 'boil\npour\nserve'),
      meaning: {
        az: 'method-un içində `await` yoxdur, ona görə heç yerdə yol vermədi və axıra qədər işlədi. yatan da çağıranın öz thread-i idi.',
        en: 'there is no `await` in the method, so it never made way and ran right to its end. and the thread that slept was the caller’s own.',
      },
      Picture: WaitedFirst,
    },
  ],
}

const makeAsync = '\n\nasync Task<string> MakeAsync(string item, int ms)\n{\n    await Task.Delay(ms);\n    Console.WriteLine(item + " ready");\n    return item;\n}'

const together: Part = {
  title: { az: 'bir-bir, yoxsa hamısı birdən?', en: 'one by one, or all together?' },
  paragraphs: [
    {
      az: 'ardıcıl iki `await` yazsan, ikinci iş birincinin bitməsini gözləyir. bəzən belə də lazımdır: əvvəl giriş edirsən, sonra profili oxuyursan.',
      en: 'with two `await`s in a row, the second job waits for the first one to finish. sometimes that is what you need: first you log in, then you read the profile.',
    },
    {
      az: 'işlər bir-birindən asılı deyilsə, əvvəl hamısını başlat, sonra gözlə. `Task.WhenAll` bir neçə `Task`-ı birinə yığır, o da hamısı bitəndə bitir. onda təxminən cəmi yox, ən uzun iş qədər gözləyirsən.',
      en: 'if the jobs don’t depend on each other, start them all first and wait afterwards. `Task.WhenAll` turns several `Task`s into one, which is done when all of them are. then you wait about as long as the longest job, and not as long as all of them added up.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'çay 400, tort 100 millisaniyə çəkir. nərgiz necə işləsin?', en: 'tea takes 400 milliseconds and cake 100. how should nərgiz work?' },
  choices: [
    {
      label: { az: 'bir-bir', en: 'one by one' },
      mood: 'sleepy',
      says: { az: 'tort hazır olardı, amma növbə çayındır…', en: 'the cake could be done, but it’s tea’s turn…' },
      example: csharp('await MakeAsync("tea", 400);\nawait MakeAsync("cake", 100);' + makeAsync, 'tea ready\ncake ready'),
      meaning: {
        az: 'tort çay bitəndən sonra başladı. vaxtlar toplanır: təxminən 400 + 100 millisaniyə.',
        en: 'the cake was only started when the tea was done. the times add up: about 400 + 100 milliseconds.',
      },
      Picture: OneByOne,
    },
    {
      label: same('`Task.WhenAll`'),
      mood: 'happy',
      says: { az: 'ikisi də sobadadır, özləri bişir!', en: 'both are on the stove, they cook by themselves!' },
      example: csharp('Task tea = MakeAsync("tea", 400);\nTask cake = MakeAsync("cake", 100);\nawait Task.WhenAll(tea, cake);\nConsole.WriteLine("all here");' + makeAsync, 'cake ready\ntea ready\nall here'),
      meaning: {
        az: 'ikisi də birinci iki sətirdə başladı, tort tez bitdi. `all here` hamısı bitəndən sonra, təxminən 400 millisaniyədə yazıldı.',
        en: 'both started in the first two lines, and the cake was done sooner. `all here` came when all of them were done, after about 400 milliseconds.',
      },
      Picture: Together,
    },
    {
      label: { az: 'cavabların sırası', en: 'the order of the answers' },
      mood: 'shocked',
      says: { az: 'tort tez gəldi, amma yenə ikinci oturdu?', en: 'cake came first and still sits second?' },
      example: csharp('string[] table = await Task.WhenAll(\n    MakeAsync("tea", 400),\n    MakeAsync("cake", 100));\nConsole.WriteLine(string.Join(", ", table));' + makeAsync, 'cake ready\ntea ready\ntea, cake'),
      meaning: {
        az: '`WhenAll` cavabları array-də verir. sıra kimin tez bitdiyinə yox, `Task`-ları hansı sıra ilə yazdığına baxır.',
        en: '`WhenAll` gives you the answers in an array. their order follows the order in which you wrote the `Task`s, no matter which one was done first.',
      },
      Picture: InTheirPlaces,
    },
  ],
}

const saveAsync = '\n\nasync Task SaveAsync()\n{\n    await Task.Delay(300);\n    Console.WriteLine("saved");\n}'

const forgotten: Part = {
  title: { az: 'unudulan `await`', en: 'the forgotten `await`' },
  paragraphs: [
    {
      az: '`await` yazmasan, iş yenə başlayır, amma heç kim onu gözləmir. kod davam edir, proqram isə iş bitməmiş bağlana bilər. bağlananda yarımçıq işlər də itir.',
      en: 'without `await` the job still starts, but nobody waits for it. the code goes on, and the program may close before the job is done. when it closes, unfinished jobs are lost.',
    },
    {
      az: 'cavab lazımdırsa, compiler xəta ilə dayandırır. cavab lazım deyilsə, yalnız xəbərdarlıq edir (CS4014), proqram isə işə düşür. ona görə xəbərdarlıqları oxu.',
      en: 'if you need the answer, the compiler stops you with an error. if you don’t, there is only a warning (CS4014), and the program starts. so read your warnings.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'dəftəri yadda saxlayıb qapını bağlayırıq. xəzri isə tələsir.', en: 'we save the notebook and close the door. xəzri is in a hurry.' },
  choices: [
    {
      label: same('`await SaveAsync()`'),
      mood: 'sleepy',
      says: { az: 'gözlədim… gözlədim… bağladım.', en: 'i waited… and waited… and closed.' },
      example: csharp('await SaveAsync();\nConsole.WriteLine("closed");' + saveAsync, 'saved\nclosed'),
      meaning: {
        az: 'qapı yalnız yazı bitəndən sonra bağlandı.',
        en: 'the door only closed when the saving was done.',
      },
      Picture: SavedThenClosed,
    },
    {
      label: same('`SaveAsync()`'),
      mood: 'smug',
      says: { az: 'bağladım! dəftər? hansı dəftər?', en: 'closed! notebook? what notebook?' },
      example: csharp('SaveAsync();\nConsole.WriteLine("closed");' + saveAsync, 'closed'),
      meaning: {
        az: '`saved` heç vaxt yazılmadı: proqram 300 millisaniyəni gözləmədən bitdi. xəta yoxdur, yalnız CS4014 xəbərdarlığı: “Because this call is not awaited…”.',
        en: '`saved` was never printed: the program ended without waiting for the 300 milliseconds. there is no error, only the warning CS4014: “Because this call is not awaited…”.',
      },
      Picture: ClosedTooSoon,
    },
    {
      label: { az: 'cavabı toplamaq', en: 'adding to the answer' },
      mood: 'shocked',
      says: { az: 'qəbzin üstünə bir gəldim. alınmadı!', en: 'i added one to the ticket. it won’t work!' },
      example: csharp('var guests = CountAsync();\nConsole.WriteLine(guests + 1);\n\nasync Task<int> CountAsync()\n{\n    await Task.Delay(100);\n    return 4;\n}', "error CS0019: Operator '+' cannot be applied to operands of type 'Task<int>' and 'int'"),
      meaning: {
        az: '`var` səhvi bir sətir gizlətdi: `guests` `int` deyil, `Task<int>`-dir. mesajda `Task<...>` görsən, birinci unudulmuş `await`-i axtar.',
        en: '`var` hid the mistake for one line: `guests` is a `Task<int>` and not an `int`. when you see `Task<...>` in a message, look for a forgotten `await` first.',
      },
      Picture: TicketPlusOne,
    },
  ],
}

const payAsync = '\n\nasync Task PayAsync()\n{\n    await Task.Delay(100);\n    throw new Exception("no money");\n}'

const problems: Part = {
  title: { az: '`Task`-ın içində exception', en: 'an exception inside a `Task`' },
  paragraphs: [
    {
      az: '`async` method-da exception olanda o, `Task`-ın içində saxlanılır. onu üzə çıxaran `await`-dir: exception məhz orada atılır. ona görə `try`-ın içində method-un adı yox, `await` durmalıdır.',
      en: 'when there is an exception in an `async` method, it is kept inside the `Task`. it is the `await` that brings it out: that is where it is thrown. so the `await` has to stand inside the `try`, and not just the call.',
    },
    {
      az: 'heç kim `await` etməsə, problem səssizcə itə bilər. `try` və `catch`-in özü “xətaların idarəsi” dərsindədir.',
      en: 'if nobody `await`s it, the problem can disappear in silence. `try` and `catch` themselves belong to the lesson “exception handling”.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran hesabı ödəyir, cibi isə boşdur.', en: 'kamran is paying the bill, with empty pockets.' },
  choices: [
    {
      label: { az: '`try` içində `await`', en: '`await` inside the `try`' },
      mood: 'crying',
      says: { az: 'yaxalandım. pul yoxdur…', en: 'you got me. there is no money…' },
      example: csharp('try\n{\n    await PayAsync();\n}\ncatch (Exception problem)\n{\n    Console.WriteLine(problem.Message);\n}' + payAsync, 'no money'),
      meaning: {
        az: '`await` exception-u `Task`-dan çıxarıb atdı, `catch` də onu adi exception kimi tutdu.',
        en: 'the `await` took the exception out of the `Task` and threw it, and the `catch` caught it like any other.',
      },
      Picture: CaughtAtAwait,
    },
    {
      label: { az: '`await`-siz', en: 'without `await`' },
      mood: 'smug',
      says: { az: 'hər şey qaydasındadır. getdim!', en: 'everything is fine. bye!' },
      example: csharp('try\n{\n    PayAsync();\n    Console.WriteLine("all good");\n}\ncatch (Exception problem)\n{\n    Console.WriteLine(problem.Message);\n}' + payAsync, 'all good'),
      meaning: {
        az: '`try` bitəndə ödəniş hələ davam edirdi. proqram da elə orada bitdi, ona görə problem heç üzə çıxmadı. ekranda yalan yazıldı: `all good`.',
        en: 'when the `try` ended, the payment was still going on. the program ended right there, so the problem never came to light. the screen says something that is not true: `all good`.',
      },
      Picture: NobodyHeard,
    },
    {
      label: { az: 'başlat, sonra `await`', en: 'start, and `await` later' },
      mood: 'shocked',
      says: { az: 'bir az vaxt qazandım, amma yenə tutdular!', en: 'i bought some time, and got caught anyway!' },
      example: csharp('Task pay = PayAsync();\nConsole.WriteLine("waiting");\ntry\n{\n    await pay;\n}\ncatch (Exception problem)\n{\n    Console.WriteLine(problem.Message);\n}' + payAsync, 'waiting\nno money'),
      meaning: {
        az: 'çağırış `try`-dan kənardadır, amma problem olmadı: exception `await pay` sətrində atılır, o isə `try`-ın içindədir.',
        en: 'the call stands outside the `try`, and that is fine: the exception is thrown in the line `await pay`, and that one is inside.',
      },
      Picture: HeardLater,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'a-b-c-d', idea: 'await',
    example: csharp('Task bell = RingAsync();\nConsole.WriteLine("b");\nawait bell;\nConsole.WriteLine("d");\n\nasync Task RingAsync()\n{\n    Console.WriteLine("a");\n    await Task.Delay(200);\n    Console.WriteLine("c");\n}', 'a\nb\nc\nd'),
    explanation: {
      az: '`RingAsync` dərhal `a` yazır, `await`-də yol verir, `b` araya girir. `await bell` onun bitməsini gözləyir: `c`, sonra `d`.',
      en: '`RingAsync` prints `a` at once and makes way at its `await`, so `b` slips in. `await bell` waits until it is done: `c`, and then `d`.',
    },
  },
  {
    kind: 'output', id: 'doubled-both', idea: 'when-all',
    example: csharp('int[] result = await Task.WhenAll(\n    DoubleAsync(7),\n    DoubleAsync(1));\nConsole.WriteLine(result[0]);\nConsole.WriteLine(result[1]);\n\nasync Task<int> DoubleAsync(int n)\n{\n    await Task.Delay(n * 50);\n    return n * 2;\n}', '14\n2'),
    explanation: {
      az: 'ikinci iş tez bitir, amma `WhenAll` cavabları yazdığın sıra ilə düzür: əvvəl 7-nin cavabı, sonra 1-in.',
      en: 'the second job is done sooner, but `WhenAll` keeps the order you wrote: first the answer for 7, then the one for 1.',
    },
  },
  {
    kind: 'choice', id: 'what-is-it', idea: 'task',
    question: { az: '`async Task<int> AskAsync()` method-u var. `var x = AskAsync();` yazdıq. `x` nədir?', en: 'there is a method `async Task<int> AskAsync()`. we write `var x = AskAsync();`. what is `x`?' },
    options: [
      { az: '`Task<int>`, cavab `await`-dən sonra çıxacaq', en: 'a `Task<int>`, the answer comes with an `await`' },
      { az: '`int`, çünki method `int` qaytarır', en: 'an `int`, because the method returns an `int`' },
      { az: '`int`, amma iş bitənə qədər dəyəri 0-dır', en: 'an `int`, but its value is 0 until the job is done' },
      { az: '`null`, çünki cavab hələ hazır deyil', en: '`null`, because the answer is not ready yet' },
    ],
    explanation: {
      az: 'çağırış qəbzi verir. `int x = await AskAsync();` yazsaydıq, ədədin özü olardı.',
      en: 'the call gives you the ticket. with `int x = await AskAsync();` it would be the number itself.',
    },
  },
  {
    kind: 'output', id: 'mail-not-sent', idea: 'forgotten',
    example: csharp('Console.WriteLine("start");\nSendAsync();\nConsole.WriteLine("end");\n\nasync Task SendAsync()\n{\n    Console.WriteLine("writing");\n    await Task.Delay(500);\n    Console.WriteLine("sent");\n}', 'start\nwriting\nend'),
    explanation: {
      az: '`SendAsync` `await`-ə qədər işlədi, ona görə `writing` çıxdı. sonra onu heç kim gözləmədi və proqram `sent`-ə çatmadan bitdi.',
      en: '`SendAsync` ran up to its `await`, so `writing` was printed. after that nobody waited for it, and the program ended before `sent`.',
    },
  },
  {
    kind: 'choice', id: 'three-pages', idea: 'when-all',
    question: { az: 'bir-birindən asılı olmayan üç səhifə yükləyirsən, hərəsi 2 saniyə çəkir. üçünü də başladıb `Task.WhenAll` ilə gözləsən, təxminən nə qədər çəkər?', en: 'you load three pages that don’t depend on each other, 2 seconds each. if you start all three and wait with `Task.WhenAll`, about how long does it take?' },
    options: [
      { az: '2 saniyə, ən uzun iş qədər', en: '2 seconds, as long as the longest one' },
      { az: '6 saniyə, hamısının cəmi qədər', en: '6 seconds, as long as all of them added up' },
      { az: '0 saniyə, asinxron iş vaxt aparmır', en: '0 seconds, asynchronous jobs take no time' },
      { az: '8 saniyə, `WhenAll` özü də vaxt aparır', en: '8 seconds, because `WhenAll` takes time as well' },
    ],
    explanation: {
      az: 'üçü eyni vaxtda gedir. hər birini ayrıca `await` ilə başlatsaydıq, 6 saniyə olardı. işin özü isə qısalmır.',
      en: 'all three go on at the same time. starting each one with its own `await` would take 6 seconds. but the jobs themselves don’t get shorter.',
    },
  },
  {
    kind: 'output', id: 'too-hot', idea: 'exception',
    example: csharp('Task sip = SipAsync();\nConsole.WriteLine("one");\ntry\n{\n    await sip;\n    Console.WriteLine("two");\n}\ncatch (Exception problem)\n{\n    Console.WriteLine(problem.Message);\n}\n\nasync Task SipAsync()\n{\n    await Task.Delay(100);\n    throw new Exception("too hot");\n}', 'one\ntoo hot'),
    explanation: {
      az: 'exception `Task`-da gözləyir və `await sip` sətrində atılır. ona görə `one` yazılır, `two` isə yox.',
      en: 'the exception waits in the `Task` and is thrown in the line `await sip`. so `one` is printed, and `two` is not.',
    },
  },
  {
    kind: 'choice', id: 'right-signature', idea: 'async',
    question: { az: 'içində `await` olan və qiymət (`int`) qaytaran method necə başlayır?', en: 'how does a method start that has an `await` inside and returns a price (an `int`)?' },
    options: [
      same('`async Task<int> PriceAsync()`'),
      same('`async int PriceAsync()`'),
      same('`Task<int> PriceAsync()`'),
      same('`await Task<int> PriceAsync()`'),
    ],
    explanation: {
      az: '`async` olmasa, `await` yazmaq olmur, qaytarılan tip isə `Task<int>` olmalıdır. içəridə adi `return 5;` yazırsan.',
      en: 'without `async` you can’t write `await`, and the return type has to be `Task<int>`. inside you write a plain `return 5;`.',
    },
  },
  {
    kind: 'choice', id: 'sleep-or-delay', idea: 'thread',
    question: { az: '`Thread.Sleep(1000)` ilə `await Task.Delay(1000)` arasında fərq nədir?', en: 'what is the difference between `Thread.Sleep(1000)` and `await Task.Delay(1000)`?' },
    options: [
      { az: 'birincisi thread-i dondurur, ikincisi onu buraxır', en: 'the first one freezes the thread, the second one lets it go' },
      { az: 'birincisi 1 saniyə çəkir, ikincisi isə dərhal bitir', en: 'the first one takes 1 second, the second one no time' },
      { az: 'birincisi thread-i buraxır, ikincisi onu dondurur', en: 'the first one lets the thread go, the second one freezes it' },
      { az: 'fərq yoxdur, ikincisi təzə yazılış formasıdır', en: 'there is none, the second one is just newer' },
    ],
    explanation: {
      az: 'ikisindən sonra da növbəti sətir 1 saniyə sonra gəlir. fərq o vaxt ərzində thread-in başqa iş görə bilib-bilməməsindədir.',
      en: 'after both, the next line comes 1 second later. the difference is whether the thread can do other work in the meantime.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-task', idea: 'task',
    question: { az: '`Task` nədir?', en: 'what is a `Task`?' },
    options: [
      { az: 'başlamış, bəlkə də bitməmiş işin obyekti', en: 'an object for a job that has started and may not be done yet' },
      { az: 'bitmiş işin nəticəsini saxlayan adi dəyişən', en: 'an ordinary variable with the result of a finished job' },
      { az: 'işin neçə millisaniyə çəkəcəyini deyən ədəd', en: 'a number that says how many milliseconds a job takes' },
    ],
    explanation: { az: '`Task<T>` işin axırında `T` tipli dəyər də verəcək.', en: 'a `Task<T>` will also give you a value of type `T` at the end.' },
  },
  {
    kind: 'choice', id: 'k-await', idea: 'await',
    question: { az: '`await` nə edir?', en: 'what does `await` do?' },
    options: [
      { az: 'method-u gözlədir, thread-i buraxır', en: 'it pauses the method and lets the thread go' },
      { az: 'thread-i iş bitənə qədər dondurur', en: 'it freezes the thread until the job is done' },
      { az: 'işi sürətləndirir ki, tez bitsin', en: 'it speeds the job up so that it is done sooner' },
    ],
    explanation: { az: 'iş bitəndə method qaldığı yerdən davam edir.', en: 'when the job is done, the method goes on where it stopped.' },
  },
  {
    kind: 'choice', id: 'k-result', idea: 'thread',
    question: { az: '`.Result` niyə məsləhət görülmür?', en: 'why is `.Result` not a good idea?' },
    options: [
      { az: 'thread-i dondurur və exception-u başqasına bükür', en: 'it freezes the thread and wraps the exception in another one' },
      { az: 'nəticəni yox, həmişə tipin hazır dəyərini verir', en: 'it never gives the result, only the default value of the type' },
      { az: 'işi ikinci dəfə başladır və iki nəticə verir', en: 'it starts the job a second time and gives two results' },
    ],
    explanation: { az: 'yerinə `await` yaz: gözləyəndə donmur, exception da öz tipində gəlir.', en: 'write `await` instead: it does not freeze while it waits, and the exception keeps its type.' },
  },
  {
    kind: 'choice', id: 'k-async-word', idea: 'async',
    question: { az: 'method-un qabağına `async` yazmaq özü nə verir?', en: 'what does it give you to write `async` in front of a method?' },
    options: [
      { az: 'içində `await` yazmağa icazə verir', en: 'it allows you to write `await` inside' },
      { az: 'method-u arxa planda işə salır', en: 'it runs the method in the background' },
      { az: 'method-u iki dəfə sürətləndirir', en: 'it makes the method twice as fast' },
    ],
    explanation: { az: 'yol verən `await`-dir. onsuz `async` method axıra qədər adi method kimi işləyir.', en: 'it is the `await` that makes way. without one, an `async` method runs to its end like any other.' },
  },
]

const noWater = '\n\nasync Task<string> BrewAsync()\n{\n    await Task.Delay(100);\n    throw new InvalidOperationException("no water");\n}'

export const lesson: Lesson = {
  mainIdea: {
    az: 'asinxron kod uzun işi başladır və gözləyəndə donmur: `Task` işin qəbzidir, `await` isə “bitəndə buradan davam et” deməkdir.',
    en: 'asynchronous code starts a long job and does not freeze while it waits: a `Task` is the ticket for the job, and `await` means “go on from here when it is done”.',
  },
  opening: {
    cast: { left: 'lale', behind: 'samo', right: 'kamran' },
    Props: ThermometerProps,
    shots: [
      { seconds: 2, speaker: 'lale', text: { az: 'su qaynayana qədər gözümü çəkmirəm.', en: 'i’m watching this until the water boils.' }, moods: { lale: 'calm', kamran: 'happy' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'lalə, üç masa səni gözləyir!', en: 'lalə, three tables are waiting!' }, moods: { kamran: 'shocked', lale: 'calm' } },
      { seconds: 1.6, speaker: 'lale', text: { az: 'olmaz! su qaynayır.', en: 'can’t! the water is heating up.' }, moods: { lale: 'furious', kamran: 'sleepy' } },
      { seconds: 1.9, speaker: 'samo', text: { az: 'belə baxma da… utanıram.', en: 'stop staring… i’m getting shy.' }, moods: { samo: 'loving', lale: 'calm', kamran: 'sleepy' } },
      { seconds: 2.2, speaker: 'samo', text: { az: 'get işini gör. qaynayanda fit çalaram!', en: 'go and work. i’ll whistle when i boil!' }, moods: { samo: 'smug', lale: 'shocked', kamran: 'happy' } },
      { seconds: 1.9, speaker: 'lale', text: { az: 'belə də olur?! kamran, buyur!', en: 'you can do that?! kamran, your order!' }, moods: { samo: 'happy', lale: 'happy', kamran: 'loving' } },
    ],
  },
  parts: [waiting, asyncMethod, insideAwait, together, forgotten, problems],
  mistakes: [
    {
      title: { az: 'cavabı `.Result` ilə almaq', en: 'taking the answer with `.Result`' },
      wrong: csharp('try\n{\n    string tea = BrewAsync().Result;\n}\ncatch (InvalidOperationException)\n{\n    Console.WriteLine("bring water");\n}' + noWater, 'Unhandled exception. System.AggregateException: One or more errors occurred. (no water)'),
      right: csharp('try\n{\n    string tea = await BrewAsync();\n}\ncatch (InvalidOperationException)\n{\n    Console.WriteLine("bring water");\n}' + noWater, 'bring water'),
      why: {
        az: '`.Result` cavab gələnə qədər thread-i dondurur, exception-u da `AggregateException`-a bükür, ona görə bizim `catch` onu tanımadı. `.Wait()` də belədir. pəncərəsi və düymələri olan bəzi proqramlar isə bundan tamam ilişib qala bilər.',
        en: '`.Result` freezes the thread until the answer is there. it also wraps the exception in an `AggregateException`, so our `catch` did not recognise it. `.Wait()` does the same. and some programs with windows and buttons can get stuck completely.',
      },
    },
    {
      title: { az: '`Task` yerinə `async void`', en: '`async void` instead of a `Task`' },
      wrong: csharp('try\n{\n    PayAsync();\n    await Task.Delay(300);\n}\ncatch (Exception)\n{\n    Console.WriteLine("caught");\n}\n\nasync void PayAsync()\n{\n    await Task.Delay(100);\n    throw new Exception("no money");\n}', 'Unhandled exception. System.Exception: no money'),
      right: csharp('try\n{\n    await PayAsync();\n}\ncatch (Exception)\n{\n    Console.WriteLine("caught");\n}' + payAsync, 'caught'),
      why: {
        az: '`async void` qəbz vermir: nə gözləmək, nə də exception-u tutmaq mümkündür, o, bütün proqramı dayandırır. cavab yoxdursa da, `async Task` yaz. `async void` yalnız event-lər, yəni düymənin basılması kimi hadisələr üçündür.',
        en: '`async void` gives you no ticket: you can’t wait for it, and you can’t catch its exception, which stops the whole program. write `async Task` even if there is no answer. `async void` is only for events, like the click of a button.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`Task` başlamış işin qəbzidir, `Task<string>` axırda `string` verəcək', en: 'a `Task` is the ticket of a started job, and a `Task<string>` will give you a `string` at the end' },
      { az: '`await` işin bitməsini gözləyir, amma thread-i dondurmur', en: '`await` waits for the job to finish, but does not freeze the thread' },
      { az: 'içində `await` olan method: `async Task` və ya `async Task<T>`', en: 'a method with `await` inside: `async Task` or `async Task<T>`' },
      { az: 'asılı olmayan işləri əvvəl başlat, sonra `await Task.WhenAll(a, b)`', en: 'start jobs that don’t depend on each other first, then `await Task.WhenAll(a, b)`' },
      { az: '`await` unudulsa, iş yarımçıq qala bilər, exception da itər', en: 'forget the `await`, and the job may stay unfinished, and its exception gets lost' },
      { az: '`.Result`, `.Wait()` və `async void` yazma', en: 'don’t write `.Result`, `.Wait()` or `async void`' },
    ],
  },
  game: {
    kind: 'bug',
    task: { az: 'nərgiz iki şey yumalıdır, amma ekrana `spoon` çıxmır. səhv sətri tap.', en: 'nərgiz has two things to wash, but `spoon` never shows up. find the line with the bug.' },
    example: csharp('Console.WriteLine("open");\nawait WashAsync("glass");\nWashAsync("spoon");\nConsole.WriteLine("closed");\nasync Task WashAsync(string item)\n{\n    await Task.Delay(200);\n    Console.WriteLine(item);\n}', 'open\nglass\nclosed'),
    bugLine: 3,
    explanation: {
      az: 'qaşıq yuyulmağa başladı, amma onu heç kim gözləmədi: `await` unudulub. çayxana bağlandı, qaşıq suda qaldı.',
      en: 'the washing of the spoon started, but nobody waited for it: the `await` is missing. the tea house closed, and the spoon is still in the water.',
    },
    fixed: csharp('Console.WriteLine("open");\nawait WashAsync("glass");\nawait WashAsync("spoon");\nConsole.WriteLine("closed");\nasync Task WashAsync(string item)\n{\n    await Task.Delay(200);\n    Console.WriteLine(item);\n}', 'open\nglass\nspoon\nclosed'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: asynchronous programming', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/' },
    { title: 'Microsoft Learn: async return types', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/async-return-types' },
    { title: 'Microsoft Learn: async/await best practices', url: 'https://learn.microsoft.com/en-us/archive/msdn-magazine/2013/march/async-await-best-practices-in-asynchronous-programming' },
  ],
}
