import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  CalledOnce, CalledProps, CalledTwice, FirstPay, ForDolma, ForKamran, NeverCalled, NobodyTookIt, OneByItself, OneMissing,
  OneWayWithout, OnlyACopy, PlusOne, SameGlass, SecondPay, SixComesOut, TheVariableItself, ThreeWanted, TwoAnswers,
  WhichPay, WithNames, WrongOrder,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const makeTea = '\n\nvoid MakeTea()\n{\n    Console.WriteLine("boil");\n    Console.WriteLine("brew");\n}'

const nameAndCall: Part = {
  title: { az: 'method: işə ad ver, sonra çağır', en: 'a method: name a job, then call it' },
  paragraphs: [
    {
      az: 'method adı olan kod blokudur. eyni sətirləri hər yerdə təkrar yazmaq əvəzinə onları bir dəfə yazıb ad verirsən, lazım olanda adını çəkirsən. nəsə dəyişəndə də bir yerdə düzəldirsən.',
      en: 'a method is a block of code with a name. instead of writing the same lines everywhere, you write them once, give them a name, and say the name when you need them. and a change is needed in one place only.',
    },
    {
      az: '`void MakeTea() { ... }` method-u yaradır, `MakeTea();` isə onu çağırır (call). onda proqram method-un içinə keçir, onu işlədir və çağırdığın yerə qayıdır.',
      en: '`void MakeTea() { ... }` makes the method, and `MakeTea();` calls it. on a call the program goes into the method, runs it, and comes back to where it was called.',
    },
    {
      az: '`void` “geri heç nə vermir” deməkdir, mötərizə isə hələlik boşdur. ikisinə də gələcəyik. C#-da method-un adını böyük hərflə başlamaq qəbul olunub.',
      en: '`void` means that it gives nothing back, and the parentheses are empty for now. we will get to both. in C# it is the custom to start the name of a method with a capital letter.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə çay dəmləməyi bir dəfə yazıb. nə edək?', en: 'lalə wrote down once how to make tea. now what?' },
  choices: [
    {
      label: { az: 'bir dəfə çağır', en: 'call it once' },
      mood: 'happy',
      says: { az: 'bir çay? hazırdır!', en: 'one tea? here it is!' },
      example: csharp('MakeTea();' + makeTea, 'boil\nbrew'),
      meaning: {
        az: 'bir sətirlik çağırış iki sətrin işini gördü. method-un faylda çağırışdan aşağıda durması problem deyil.',
        en: 'one line, the call, did the work of two. it does not matter that the method stands below the call.',
      },
      Picture: CalledOnce,
    },
    {
      label: { az: 'iki dəfə çağır', en: 'call it twice' },
      mood: 'smug',
      says: { az: 'yenə? buyur. bu dəfə heç yorulmadım.', en: 'again? sure. i did not even get tired.' },
      example: csharp('MakeTea();\nConsole.WriteLine("next");\nMakeTea();' + makeTea, 'boil\nbrew\nnext\nboil\nbrew'),
      meaning: {
        az: 'birinci çağırış bitəndən sonra proqram geri qayıtdı və `next` yazdı. sonra eyni method yenidən işlədi.',
        en: 'when the first call was over, the program came back and printed `next`. then the same method ran again.',
      },
      Picture: CalledTwice,
    },
    {
      label: { az: 'heç çağırma', en: 'never call it' },
      mood: 'sleepy',
      says: { az: 'heç kim çağırmır? onda yatdım.', en: 'nobody is calling? then i am asleep.' },
      example: csharp('Console.WriteLine("open");' + makeTea, 'open'),
      meaning: {
        az: 'method-u yazmaq onu işlətmir. çağırılmayan method faylda durur, amma heç nə etmir.',
        en: 'writing a method does not run it. a method that nobody calls sits in the file and does nothing.',
      },
      Picture: NeverCalled,
    },
  ],
}

const serve = '\n\nvoid Serve(string guest, int sugar)\n{\n    Console.WriteLine(guest + ": " + sugar);\n}'

const parameters: Part = {
  title: { az: 'parametr və argument', en: 'parameters and arguments' },
  paragraphs: [
    {
      az: 'eyni işi başqa dəyərlərlə görmək lazım olur: başqa qonaq, başqa qənd. bunun üçün mötərizədə method-un parametrlərini yazırsan. parametr method-un içindəki dəyişəndir, dəyərini isə çağırışdan alır.',
      en: 'the same job is often done with other values: another guest, other sugar. for that a method has parameters, written in its parentheses. a parameter is a variable inside the method, and it gets its value from the call.',
    },
    {
      az: 'çağıranda verdiyin dəyərə argument deyilir. `Serve(string guest, int sugar)` yazanda `guest` və `sugar` parametrdir. `Serve("dolma", 2)` yazanda `"dolma"` və `2` argumentdir. birinci argument birinci parametrə gedir, ikinci ikinciyə.',
      en: 'the value you give in the call is an argument. in `Serve(string guest, int sugar)` the parameters are `guest` and `sugar`. in `Serve("dolma", 2)` the arguments are `"dolma"` and `2`. the first one goes to the first parameter, the second one to the second.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran sifarişləri izləyir. method-u necə çağıraq?', en: 'kamran is watching the orders. how do we call the method?' },
  choices: [
    {
      label: same('`Serve("dolma", 2)`'),
      mood: 'calm',
      says: { az: 'dolma, iki qənd. qeyd etdim.', en: 'dolma, two sugars. noted.' },
      example: csharp('Serve("dolma", 2);' + serve, 'dolma: 2'),
      meaning: {
        az: 'bu çağırışda `guest` `"dolma"`, `sugar` 2 oldu.',
        en: 'during this call `guest` is `"dolma"`, and `sugar` is 2.',
      },
      Picture: ForDolma,
    },
    {
      label: same('`Serve("kamran", 5)`'),
      mood: 'shocked',
      says: { az: 'beş qənd?! bunu mənim adıma kim yazdırıb?!', en: 'five sugars?! who ordered that in my name?!' },
      example: csharp('Serve("kamran", 5);' + serve, 'kamran: 5'),
      meaning: {
        az: 'method-un bir hərfi də dəyişməyib. başqa argument verdik, başqa nəticə aldıq.',
        en: 'not one letter of the method has changed. other arguments gave another result.',
      },
      Picture: ForKamran,
    },
    {
      label: { az: 'yerlərini dəyiş', en: 'swap them' },
      mood: 'furious',
      says: { az: 'qonağın adı 2, qəndin sayı dolma? şübhəlidir!', en: 'a guest called 2, with dolma sugars? suspicious!' },
      example: csharp('Serve(2, "dolma");' + serve, "error CS1503: Argument 1: cannot convert from 'int' to 'string'\nerror CS1503: Argument 2: cannot convert from 'string' to 'int'"),
      meaning: {
        az: 'burada C# argumentləri yerinə görə paylayır, mənasına görə yox. tiplər uyğun gəlmədi, ona görə compiler tutdu. ikisi də `int` olsaydı, heç nə deməzdi.',
        en: 'here C# goes by position, not by meaning. the types did not fit, so the compiler caught it. if both were `int`, it would say nothing.',
      },
      Picture: WrongOrder,
    },
    {
      label: { az: 'birini unut', en: 'forget one' },
      mood: 'smug',
      says: { az: 'qəndin sayı yoxdur. iz burada itir…', en: 'no number of sugars. the trail ends here…' },
      example: csharp('Serve("dolma");' + serve, "error CS7036: There is no argument given that corresponds to the required parameter 'sugar' of 'Serve(string, int)'"),
      meaning: {
        az: '“required” məcburi deməkdir: `sugar` üçün dəyər verilməyib, C# isə onu özündən uydurmur.',
        en: '`sugar` is required, and there is no value for it. C# won’t make one up.',
      },
      Picture: OneMissing,
    },
  ],
}

const bill = '\n\nint Bill(int teas, int price)\n{\n    return teas * price;\n}'

const returning: Part = {
  title: { az: '`return`: cavabı geri ver', en: '`return`: give the answer back' },
  paragraphs: [
    {
      az: 'bəzi method-lar iş görür, bəziləri isə cavab tapır. cavabı `return` geri verir. onda `void` yerinə cavabın tipi yazılır: `int Bill(...)` bir `int` qaytaracağına söz verir.',
      en: 'some methods do a job, others find an answer. `return` gives the answer back. then the type of the answer stands where the `void` was: `int Bill(...)` promises to return an `int`.',
    },
    {
      az: 'çağırış özü həmin dəyərə çevrilir. ona görə `Bill(3, 2)` dəyişənə də yazıla bilər, hesabda da işlənə bilər, `Console.WriteLine`-ın içində də dura bilər.',
      en: 'the call itself becomes that value. so `Bill(3, 2)` can go into a variable, into a sum, or inside a `Console.WriteLine`.',
    },
    {
      az: '`return` həm də method-u orada bitirir, ondan sonrakı sətirlərə növbə çatmır. və `return` ekrana heç nə yazmır.',
      en: '`return` also ends the method right there, and the lines after it don’t get their turn. and it prints nothing on the screen.',
    },
  ],
  who: 'samo',
  tryIt: { az: '3 çay, biri 2 manat. samo hesablayır.', en: '3 teas, 2 manat each. samo works it out.' },
  choices: [
    {
      label: { az: 'dəyişəndə saxla', en: 'keep it in a variable' },
      mood: 'happy',
      says: { az: 'altı manat. dəftərə yazın.', en: 'six manat. write it down.' },
      example: csharp('int bill = Bill(3, 2);\nConsole.WriteLine(bill);' + bill, '6'),
      meaning: {
        az: '`return` 6-nı geri verdi, `=` onu `bill` dəyişəninə yazdı.',
        en: '`return` gave back 6, and the `=` put it into the variable `bill`.',
      },
      Picture: SixComesOut,
    },
    {
      label: { az: 'hesabda işlət', en: 'use it in a sum' },
      mood: 'smug',
      says: { az: 'bir manat da yaraşığıma görə.', en: 'and one manat for my good looks.' },
      example: csharp('int bill = Bill(3, 2) + 1;\nConsole.WriteLine(bill);' + bill, '7'),
      meaning: {
        az: 'əvvəl method işləyir və 6 verir, sonra `6 + 1` hesablanır.',
        en: 'the method runs first and gives 6, and then `6 + 1` is worked out.',
      },
      Picture: PlusOne,
    },
    {
      label: { az: 'cavabı götürmə', en: 'don’t take the answer' },
      mood: 'crying',
      says: { az: 'o qədər hesabladım, heç kim soruşmadı…', en: 'i did all that maths, and nobody asked…' },
      example: csharp('Bill(3, 2);\nConsole.WriteLine("done");' + bill, 'done'),
      meaning: {
        az: 'method işlədi və 6 qaytardı, amma onu heç yerə yazmadıq, itdi. ekrana da çıxmadı, çünki `return` `Console.WriteLine` deyil.',
        en: 'the method ran and returned 6, but we did not put it anywhere, so it is lost. it was not printed either, because `return` is not `Console.WriteLine`.',
      },
      Picture: NobodyTookIt,
    },
    {
      label: { az: 'bir yolda `return` yoxdur', en: 'one way has no `return`' },
      mood: 'shocked',
      says: { az: 'iki qonaq gəlsə, nə deyim? yazmamısan!', en: 'and what do i tell two guests? it’s not written!' },
      example: csharp('Console.WriteLine(Seat(2));\n\nstring Seat(int guests)\n{\n    if (guests > 4)\n    {\n        return "wait";\n    }\n}', "error CS0161: 'Seat(int)': not all code paths return a value"),
      meaning: {
        az: 'şərt `false` olanda method cavabsız bitir. C# buna icazə vermir: `if`-dən sonra, məsələn, `return "sit";` yaz.',
        en: 'when the condition is `false`, the method ends without an answer, and C# does not allow that. put a `return "sit";` after the `if`, for example.',
      },
      Picture: OneWayWithout,
    },
  ],
}

const copies: Part = {
  title: { az: 'method surət alır', en: 'a method gets a copy' },
  paragraphs: [
    {
      az: 'adi çağırışda method-a dəyişənin özü yox, dəyərinin surəti gedir. method öz surəti ilə nə edirsə etsin, sənin dəyişənin olduğu kimi qalır.',
      en: 'a normal call does not hand over your variable, it hands over a copy of its value. whatever the method does to its copy, your variable stays as it was.',
    },
    {
      az: 'dəyişənin özünü vermək üçün həm method-da, həm çağırışda `ref` yazılır. `out` da belədir, amma orada dəyəri method özü qoymalıdır. onunla ikinci cavab qaytarmaq olur.',
      en: 'to hand over the variable itself, write `ref` both in the method and in the call. `out` is similar, but there the method has to fill in the value. it is a way to give back a second answer.',
    },
    {
      az: 'class obyektində surəti çıxan ünvandır (“tiplər, obyektlər və instance-lar” dərsi). iki ünvan bir obyektə aparır, ona görə method obyektin içini dəyişə bilir.',
      en: 'for an object of a class it is the address that gets copied (see the lesson “types, objects and instances”). both addresses lead to one object, so the method can change what is inside.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: '`Sweeten` beş qənd atır. kimin çayına?', en: '`Sweeten` adds five sugars. to whose tea?' },
  choices: [
    {
      label: same('`int amount`'),
      mood: 'calm',
      says: { az: 'surətə atdım. əslinə dəymədim.', en: 'i put it into the copy. the real one is untouched.' },
      example: csharp('int sugar = 2;\nSweeten(sugar);\nConsole.WriteLine(sugar);\n\nvoid Sweeten(int amount)\n{\n    amount = amount + 5;\n}', '2'),
      meaning: {
        az: '`amount` 7 oldu və method bitəndə yox oldu. `sugar` dəyişəninə isə heç kim toxunmadı.',
        en: '`amount` became 7 and was gone when the method ended. nobody touched `sugar`.',
      },
      Picture: OnlyACopy,
    },
    {
      label: same('`ref int amount`'),
      mood: 'shocked',
      says: { az: 'bu, əsl stəkan imiş! yeddi qənd…', en: 'that was the real one! seven sugars…' },
      example: csharp('int sugar = 2;\nSweeten(ref sugar);\nConsole.WriteLine(sugar);\n\nvoid Sweeten(ref int amount)\n{\n    amount = amount + 5;\n}', '7'),
      meaning: {
        az: '`ref` ilə `amount` `sugar` dəyişəninin ikinci adıdır, surət yoxdur. `ref` çağırışda da yazılır ki, dəyərin dəyişə biləcəyi oradan da görünsün.',
        en: 'with `ref`, `amount` is a second name for `sugar`, and there is no copy. you write `ref` in the call too, so you can see there that the value may change.',
      },
      Picture: TheVariableItself,
    },
    {
      label: same('`out int age`'),
      mood: 'happy',
      says: { az: 'iki cavab birdən: alındı, həm də yeddi!', en: 'two answers at once: it worked, and seven!' },
      example: csharp('bool ok = int.TryParse("7", out int age);\nConsole.WriteLine(ok);\nConsole.WriteLine(age);', 'True\n7'),
      meaning: {
        az: '`int.TryParse` mətni ədədə çevirməyə çalışır. alınıb-alınmadığını `return` ilə deyir, ədədin özünü `out` ilə verir. mətn ədəd deyilsə, `int.Parse` proqramı dayandırır, bu isə yox. `int age` yazılışı dəyişəni elə çağırışın içində yaradır, sonra onu adi dəyişən kimi oxuyursan.',
        en: '`int.TryParse` tries to turn text into a number. it returns whether that worked, and gives you the number through `out`. when the text is no number, `int.Parse` stops the program, and this one does not. writing `out int age` creates the variable right in the call, and afterwards you read it like any other.',
      },
      Picture: TwoAnswers,
    },
    {
      label: same('`Tea tea`'),
      mood: 'furious',
      says: { az: 'ünvanı verdin, mən də düz o stəkana atdım!', en: 'you gave me the address, so i went to that glass!' },
      example: csharp('Tea mine = new Tea();\nSweeten(mine);\nConsole.WriteLine(mine.Sugar);\n\nvoid Sweeten(Tea tea)\n{\n    tea.Sugar += 5;\n}\n\nclass Tea\n{\n    public int Sugar = 2;\n}', '7'),
      meaning: {
        az: '`tea` və `mine` iki dəyişəndir, amma eyni obyektə baxırlar. `ref` yazmadıq, obyektin içi isə yenə dəyişdi.',
        en: '`tea` and `mine` are two variables that look at the same object. there is no `ref`, and the inside of the object changed anyway.',
      },
      Picture: SameGlass,
    },
  ],
}

const order = '\n\nvoid Order(string drink, int glasses = 1)\n{\n    Console.WriteLine(drink + " x " + glasses);\n}'

const defaults: Part = {
  title: { az: 'hazır dəyər və adla çağırmaq', en: 'default values and calling by name' },
  paragraphs: [
    {
      az: 'parametrə hazır dəyər vermək olar: `int glasses = 1`. çağıranda onu yazmasan, C# 1 götürür. belə parametrə optional deyilir və o, məcburi parametrlərdən sonra durur.',
      en: 'a parameter can have a default value: `int glasses = 1`. when you leave it out of the call, C# takes 1. such a parameter is called optional, and it stands after the required ones.',
    },
    {
      az: 'argumentin qabağında parametrin adını da yaza bilərsən: `glasses: 3`. onda kodu oxuyan 3-ün nə olduğunu görür, hamısını adı ilə yazanda isə sıranın əhəmiyyəti qalmır. adla yazanda aradakı optional parametri yazmamaq da olar: o, hazır dəyərini alır.',
      en: 'you can also put the name of the parameter in front of an argument: `glasses: 3`. then the reader sees what the 3 stands for, and when all of them have names, the order does not matter. with a name you can also skip an optional parameter in the middle: it takes its default.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri uçub keçir və qışqıra-qışqıra sifariş verir.', en: 'xəzri flies past and shouts an order.' },
  choices: [
    {
      label: same('`Order("tea")`'),
      mood: 'happy',
      says: { az: 'çay! sayını özünüz bilin!', en: 'tea! you know how many!' },
      example: csharp('Order("tea");' + order, 'tea x 1'),
      meaning: {
        az: '`glasses` üçün argument yoxdur, ona görə hazır dəyərini, 1-i alır. xəta da olmur.',
        en: 'there is no argument for `glasses`, so it takes its default, 1. and there is no error.',
      },
      Picture: OneByItself,
    },
    {
      label: same('`Order("tea", 3)`'),
      mood: 'smug',
      says: { az: 'üç çay! ikisi yolda içiləcək!', en: 'three teas! two are for the road!' },
      example: csharp('Order("tea", 3);' + order, 'tea x 3'),
      meaning: {
        az: 'argument versən, hazır dəyər işlənmir.',
        en: 'when you give an argument, the default is not used.',
      },
      Picture: ThreeWanted,
    },
    {
      label: { az: 'adları ilə, tərsinə', en: 'by name, the other way round' },
      mood: 'shocked',
      says: { az: 'üç! çay! tərsinə dedim, yenə başa düşdülər?!', en: 'three! tea! wrong way round, and they still got it?!' },
      example: csharp('Order(glasses: 3, drink: "tea");' + order, 'tea x 3'),
      meaning: {
        az: 'hər argument öz adı ilə gəldi (named argument), ona görə C# sıraya yox, ada baxdı.',
        en: 'every argument came with its name. these are named arguments, and C# went by the name instead of the order.',
      },
      Picture: WithNames,
    },
  ],
}

const till = '\n\nclass Till\n{\n    public static int Pay(int tea)\n    {\n        return tea * 2;\n    }\n    public static int Pay(int tea, int jam)\n    {\n        return tea * 2 + jam;\n    }\n}'

const overloads: Part = {
  title: { az: 'overload: bir ad, bir neçə method', en: 'overloads: one name, several methods' },
  paragraphs: [
    {
      az: 'bir class-da eyni adlı bir neçə method ola bilər. buna overloading deyilir. parametrləri fərqli olmalıdır: sayı, ya da tipləri. C# çağırışdakı argumentlərə baxıb uyğununu seçir. class-dan kənarda, birbaşa faylda yazılan method-larda isə bu olmur: orada hər ad bir dəfə işlənir.',
      en: 'a class can have several methods with the same name. this is called overloading. their parameters have to differ, in number or in type. C# looks at the arguments of your call and picks the one that fits. it does not work for methods written directly in the file, outside a class: there every name can be used only once.',
    },
    {
      az: 'sən bunu çoxdan işlədirsən: `Console.WriteLine` həm `int`, həm `string`, həm də `bool` götürür, çünki hər biri üçün ayrıca overload var.',
      en: 'you have used this for a long time: `Console.WriteLine` takes an `int`, a `string` or a `bool`, because there is an overload for each of them.',
    },
    {
      az: '`static` o deməkdir ki, method obyektin yox, class-ın özünündür. ona görə `new` lazım deyil: `Till.Pay(3)`, eynilə `Console.WriteLine` kimi.',
      en: '`static` means the method belongs to the class itself and not to an object. so there is no `new`: you write `Till.Pay(3)`, just like `Console.WriteLine`.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud kassadadır. çay 2 manat, mürəbbə 1 manat.', en: 'noxud is at the till. a tea is 2 manat, jam is 1.' },
  choices: [
    {
      label: same('`Pay(3)`'),
      mood: 'happy',
      says: { az: 'üç çay, mürəbbəsiz. altı!', en: 'three teas, no jam. six!' },
      example: csharp('Console.WriteLine(Till.Pay(3));' + till, '6'),
      meaning: {
        az: 'bir argument var, deməli bir parametrli `Pay` işləyir.',
        en: 'there is one argument, so the `Pay` with one parameter runs.',
      },
      Picture: FirstPay,
    },
    {
      label: same('`Pay(3, 1)`'),
      mood: 'smug',
      says: { az: 'mürəbbə də var? onda o biri beynimi işlədirəm.', en: 'with jam? then i use my other brain.' },
      example: csharp('Console.WriteLine(Till.Pay(3, 1));' + till, '7'),
      meaning: {
        az: 'ad eynidir, amma argument ikidir. C# iki parametrli method-u seçdi: `3 * 2 + 1`.',
        en: 'the name is the same, but there are two arguments. C# picked the method with two parameters: `3 * 2 + 1`.',
      },
      Picture: SecondPay,
    },
    {
      label: { az: 'yalnız parametrin adı fərqlidir', en: 'only the parameter name differs' },
      mood: 'shocked',
      says: { az: 'üç çay, ya üç tort? hansı beynimlə düşünüm?!', en: 'three teas or three cakes? which brain?!' },
      example: csharp('Console.WriteLine(Till.Pay(3));\n\nclass Till\n{\n    public static int Pay(int tea)\n    {\n        return tea * 2;\n    }\n    public static int Pay(int cake)\n    {\n        return cake * 5;\n    }\n}', "error CS0111: Type 'Till' already defines a member called 'Pay' with the same parameter types"),
      meaning: {
        az: '`Pay(3)` ikisinə də uyğundur, seçmək mümkün deyil. parametrlərin adı sayılmır, yalnız sayı, tipləri və tiplərin sırası sayılır. yalnız qayıdan tipin fərqli olması da bəs etmir.',
        en: '`Pay(3)` fits both, so there is no way to choose. the names of the parameters don’t count, only their number, their types and the order of the types. a different return type alone is not enough either.',
      },
      Picture: WhichPay,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'call-in-call', idea: 'call',
    example: csharp('Console.WriteLine("a");\nOpen();\n\nvoid Open()\n{\n    Wash();\n    Console.WriteLine("b");\n}\n\nvoid Wash()\n{\n    Console.WriteLine("c");\n}', 'a\nc\nb'),
    explanation: {
      az: '`Open` əvvəlcə `Wash` method-unu çağırır. o, `c` yazıb qayıdır və yalnız sonra `b` yazılır.',
      en: '`Open` calls `Wash` first. that one prints `c` and comes back, and only then `b` is printed.',
    },
  },
  {
    kind: 'output', id: 'twice-twice', idea: 'return',
    example: csharp('int x = Twice(3);\nConsole.WriteLine(Twice(x));\n\nint Twice(int number)\n{\n    return number * 2;\n}', '12'),
    explanation: {
      az: 'birinci çağırış 6 qaytarır, `x` 6 olur. ikinci çağırış 6-nı 12 edir.',
      en: 'the first call returns 6, so `x` is 6. the second call turns 6 into 12.',
    },
  },
  {
    kind: 'output', id: 'two-ages', idea: 'return',
    example: csharp('Console.WriteLine(Price(5) + Price(30));\n\nint Price(int age)\n{\n    int price = 4;\n    if (age < 6)\n    {\n        return 0;\n    }\n    return price * 2;\n}', '8'),
    explanation: {
      az: '5 yaş üçün `return 0;` method-u bitirir. 30 yaş üçün `if` atlanır və 8 qayıdır. cəmi `0 + 8`.',
      en: 'for the age 5, `return 0;` ends the method. for 30 the `if` is skipped, and 8 comes back. together that is `0 + 8`.',
    },
  },
  {
    kind: 'output', id: 'fill-the-cup', idea: 'copy',
    example: csharp('Cup mine = new Cup();\nint more = 3;\nFill(mine, more);\nConsole.WriteLine(mine.Size);\nConsole.WriteLine(more);\n\nvoid Fill(Cup cup, int extra)\n{\n    cup.Size += extra;\n    extra = 0;\n}\n\nclass Cup\n{\n    public int Size = 1;\n}', '4\n3'),
    explanation: {
      az: '`cup` və `mine` eyni obyektə baxır, ona görə ölçü 4 oldu. `extra` isə `more` dəyərinin surətidir: onu 0 etmək `more` dəyişəninə təsir etmir.',
      en: '`cup` and `mine` look at the same object, so the size is 4. but `extra` is a copy of `more`: setting it to 0 does nothing to `more`.',
    },
  },
  {
    kind: 'output', id: 'tip', idea: 'optional',
    example: csharp('Console.WriteLine(Total(5));\nConsole.WriteLine(Total(5, tip: 3));\n\nint Total(int price, int count = 2, int tip = 1)\n{\n    return price * count + tip;\n}', '11\n13'),
    explanation: {
      az: 'birincidə iki hazır dəyər işlənir: `5 * 2 + 1`. ikincidə `tip` 3-dür, `count` isə yenə 2: `5 * 2 + 3`.',
      en: 'the first call uses both defaults: `5 * 2 + 1`. in the second one `tip` is 3, and `count` is still 2: `5 * 2 + 3`.',
    },
  },
  {
    kind: 'choice', id: 'which-call', idea: 'parameters',
    question: { az: 'bu method-u hansı sətir düzgün çağırır?', en: 'which line calls this method correctly?' },
    example: { language: 'csharp', code: 'void Pour(int glasses, string drink)\n{\n    Console.WriteLine(drink + glasses);\n}' },
    options: [same('`Pour(2, "tea");`'), same('`Pour("tea", 2);`'), same('`Pour("tea");`'), same('`Pour(int 2, string "tea");`')],
    explanation: {
      az: 'əvvəl `int`, sonra `string` gəlir və ikisi də məcburidir. çağıranda tip yazılmır, yalnız dəyər.',
      en: 'the `int` comes first, then the `string`, and both are required. in a call you write only the values, not the types.',
    },
  },
  {
    kind: 'choice', id: 'get-the-sum', idea: 'return',
    question: { az: 'method cəmi hesablayır, amma çağıran onu ala bilmir. nəyi dəyişmək lazımdır?', en: 'the method works out the sum, but the caller can’t get it. what has to change?' },
    example: { language: 'csharp', code: 'void Add(int a, int b)\n{\n    int sum = a + b;\n}' },
    options: [
      { az: '`void` yerinə `int` yazıb sonda `return sum;` əlavə etmək', en: 'write `int` instead of `void`, and add `return sum;` at the end' },
      { az: 'çağırışdan sonra `sum` dəyişənini oxumaq, o, yadda qalır', en: 'read the variable `sum` after the call, it is still there' },
      { az: '`a` və `b` parametrlərinin adını `sum1` və `sum2` etmək', en: 'rename the parameters `a` and `b` to `sum1` and `sum2`' },
      { az: 'method-u faylda çağırışdan yuxarıya köçürmək', en: 'move the method above the call in the file' },
    ],
    explanation: {
      az: '`sum` method-un blokunda yaşayır, çöldə görünmür. dəyəri çölə `return` çıxarır, tipi isə `void` ola bilməz.',
      en: '`sum` lives in the block of the method and can’t be seen outside. `return` takes the value out, and then the type can’t be `void`.',
    },
  },
  {
    kind: 'choice', id: 'valid-overload', idea: 'overload',
    question: { az: 'class-da `int Add(int a, int b)` var. yanına hansını əlavə etmək olar?', en: 'a class has `int Add(int a, int b)`. which one can you add next to it?' },
    options: [same('`int Add(int a, int b, int c)`'), same('`int Add(int first, int second)`'), same('`double Add(int a, int b)`'), same('`int Add(int b, int a)`')],
    explanation: {
      az: 'overload-lar parametrlərin sayı və ya tipi ilə fərqlənməlidir. adlar və qayıdan tip sayılmır.',
      en: 'overloads must differ in the number or the types of their parameters. names and the return type don’t count.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-parameter-argument', idea: 'parameters',
    question: { az: 'parametr ilə argument arasında fərq nədir?', en: 'what is the difference between a parameter and an argument?' },
    options: [
      { az: 'parametr method-un dəyişənidir, argument isə çağıranda ona verilən dəyər', en: 'a parameter is a variable of the method, an argument is the value given to it in a call' },
      { az: 'argument method-un dəyişənidir, parametr isə çağıranda ona verilən dəyər', en: 'an argument is a variable of the method, a parameter is the value given to it in a call' },
      { az: 'parametr method-a girən dəyərdir, argument isə method-dan qayıdan dəyər', en: 'a parameter is a value that goes into the method, an argument is the value that comes back' },
    ],
    explanation: { az: '`Serve(int sugar)` yazanda `sugar` parametrdir, `Serve(2)` yazanda 2 argumentdir.', en: 'in `Serve(int sugar)`, `sugar` is the parameter. in `Serve(2)`, 2 is the argument.' },
  },
  {
    kind: 'choice', id: 'k-why-methods', idea: 'call',
    question: { az: 'kodu method-lara bölmək nəyə lazımdır?', en: 'why do we split code into methods?' },
    options: [
      { az: 'eyni kodu təkrar yazmamaq və bir yerdə dəyişmək üçün', en: 'to not write the same code again, and to change it in one place' },
      { az: 'compiler faylı yuxarıdan aşağı oxuya bilsin deyə', en: 'so that the compiler can read the file from top to bottom' },
      { az: 'dəyişənlər proqramın hər yerindən görünsün deyə', en: 'so that variables can be seen from everywhere in the program' },
    ],
    explanation: { az: 'üstəlik yaxşı ad kodu oxunaqlı edir: `MakeTea()` nə etdiyini özü deyir.', en: 'a good name also makes the code easier to read: `MakeTea()` tells you what it does.' },
  },
  {
    kind: 'choice', id: 'k-void', idea: 'return',
    question: { az: 'method-un adından qabaqdakı `void` nə deyir?', en: 'what does the `void` before the name of a method tell you?' },
    options: [
      { az: 'method geri heç bir dəyər vermir', en: 'the method gives no value back' },
      { az: 'method-un heç bir parametri yoxdur', en: 'the method has no parameters' },
      { az: 'method hələ yazılmayıb, içi boşdur', en: 'the method is not written yet, it is empty' },
    ],
    explanation: { az: 'parametrləri isə ola bilər: `void Serve(string guest, int sugar)`.', en: 'it can still have parameters: `void Serve(string guest, int sugar)`.' },
  },
  {
    kind: 'choice', id: 'k-ref-out', idea: 'copy',
    question: { az: '`ref` ilə `out` nə ilə fərqlənir?', en: 'how are `ref` and `out` different?' },
    options: [
      { az: '`ref` artıq dəyəri olan dəyişəni verir, `out` ilə isə dəyəri method qoyur', en: '`ref` hands over a variable that has a value, with `out` the method fills it in' },
      { az: '`out` artıq dəyəri olan dəyişəni verir, `ref` ilə isə dəyəri method qoyur', en: '`out` hands over a variable that has a value, with `ref` the method fills it in' },
      { az: '`ref` dəyərin surətini verir, `out` isə dəyişənin özünü', en: '`ref` hands over a copy of the value, `out` hands over the variable itself' },
    ],
    explanation: { az: 'ikisi də dəyişənin özünü verir, surətini yox. `out` əlavə bir cavab qaytarmaq üçün rahatdır: `int.TryParse` belə edir.', en: 'both hand over the variable itself, not a copy. `out` is handy for giving back one more answer, like in `int.TryParse`.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'method adı olan kod blokudur: parametrlərlə dəyər alır, `return` ilə cavab qaytarır.',
    en: 'a method is a block of code with a name: it can take values as parameters and give an answer back with `return`.',
  },
  opening: {
    cast: { left: 'xezri', behind: 'nergiz', right: 'samo' },
    Props: CalledProps,
    shots: [
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'samo: qaynat, dəmlə, süz, ver.', en: 'samo: boil, brew, pour, serve.' }, moods: { samo: 'happy' } },
      { seconds: 1.4, speaker: 'xezri', text: { az: 'mənə də!', en: 'one for me too!' }, moods: { xezri: 'happy', nergiz: 'shocked' } },
      { seconds: 2, speaker: 'nergiz', text: { az: 'samo: qaynat, dəmlə, sü… of!', en: 'samo: boil, brew, po… ugh!' }, moods: { nergiz: 'furious', samo: 'happy' } },
      { seconds: 2, speaker: 'nergiz', text: { az: 'bəsdir! bunun adı olsun MakeTea.', en: 'enough! let’s call all that MakeTea.' }, moods: { nergiz: 'smug' } },
      { seconds: 1.8, speaker: 'xezri', text: { az: 'MakeTea! MakeTea! MakeTea!', en: 'MakeTea! MakeTea! MakeTea!' }, moods: { xezri: 'happy', samo: 'shocked' } },
      { seconds: 1.8, moods: { xezri: 'loving', samo: 'sleepy', nergiz: 'shocked' } },
    ],
  },
  parts: [nameAndCall, parameters, returning, copies, defaults, overloads],
  mistakes: [
    {
      title: { az: 'qayıdan dəyəri heç yerə yazmamaq', en: 'not keeping the value that comes back' },
      wrong: csharp('int sugar = 2;\nSweeten(sugar);\nConsole.WriteLine(sugar);\n\nint Sweeten(int amount)\n{\n    return amount + 5;\n}', '2'),
      right: csharp('int sugar = 2;\nsugar = Sweeten(sugar);\nConsole.WriteLine(sugar);\n\nint Sweeten(int amount)\n{\n    return amount + 5;\n}', '7'),
      why: {
        az: 'method 7 qaytardı, amma `sugar` bundan xəbərsizdir. cavabı `=` ilə dəyişənə yaz.',
        en: 'the method returned 7, but `sugar` knows nothing about it. put the answer into the variable with `=`.',
      },
    },
    {
      title: { az: 'çağıranda `()` yazmamaq', en: 'calling without the `()`' },
      wrong: csharp('MakeTea;\n\nvoid MakeTea()\n{\n    Console.WriteLine("brew");\n}', 'error CS0201: Only assignment, call, increment, decrement, await, and new object expressions can be used as a statement'),
      right: csharp('MakeTea();\n\nvoid MakeTea()\n{\n    Console.WriteLine("brew");\n}', 'brew'),
      why: {
        az: '`MakeTea` yalnız addır, işə salan `()` işarəsidir. parametr olmasa da mötərizə yazılır.',
        en: '`MakeTea` is only the name, and the `()` is what runs it. you need the parentheses even without parameters.',
      },
    },
    {
      title: { az: '`void` method-dan cavab gözləmək', en: 'expecting an answer from a `void` method' },
      wrong: csharp('int bill = Show(6);\n\nvoid Show(int sum)\n{\n    Console.WriteLine(sum);\n}', "error CS0029: Cannot implicitly convert type 'void' to 'int'"),
      right: csharp('int bill = Bill(3, 2);\nConsole.WriteLine(bill);' + bill, '6'),
      why: {
        az: 'ekrana yazmaq ilə qaytarmaq ayrı şeylərdir. dəyər sonra lazımdırsa, method onu `return` ilə verməlidir.',
        en: 'printing and returning are two different things. if you need the value later, the method has to `return` it.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'method yazmaq onu işlətmir, `MakeTea();` işlədir', en: 'writing a method does not run it, `MakeTea();` does' },
      { az: 'parametr method-un dəyişənidir, argument çağıranda verdiyin dəyər', en: 'a parameter is a variable of the method, an argument is the value you give in the call' },
      { az: '`return` dəyəri çağırana verir və method-u bitirir, ekrana yazmır', en: '`return` gives a value to the caller and ends the method, it does not print' },
      { az: 'method dəyərin surətini alır, `ref` və `out` isə dəyişənin özünü verir', en: 'a method gets a copy of the value, but `ref` and `out` hand over the variable itself' },
      { az: 'obyekt veriləndə ünvan köçürülür, ona görə method onun içini dəyişə bilir', en: 'for an object the address is copied, so the method can change what is inside' },
      { az: '`int glasses = 1` hazır dəyərdir, `glasses: 3` isə adla verilən argument', en: '`int glasses = 1` is a default value, `glasses: 3` is a named argument' },
      { az: 'overload-ların adı eyni, parametrlərinin sayı və ya tipi fərqlidir', en: 'overloads have the same name, but a different number or different types of parameters' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: '`int Bill(int teas, int price)` çayların pulunu hesablayır. hər hissəni işi ilə tutuşdur.', en: '`int Bill(int teas, int price)` works out the price of the teas. match every piece with what it is.' },
    pairs: [
      [same('`Bill(3, 2);`'), { az: 'method-u çağırır', en: 'calls the method' }],
      [same('`int teas`'), { az: 'parametr', en: 'a parameter' }],
      [{ az: '`Bill(3, 2)` içindəki `3`', en: 'the `3` in `Bill(3, 2)`' }, { az: 'argument', en: 'an argument' }],
      [{ az: '`Bill` adından qabaqdakı `int`', en: 'the `int` before the name `Bill`' }, { az: 'qayıdan dəyərin tipi', en: 'the type of the value that comes back' }],
      [same('`return teas * price;`'), { az: 'cavabı verir və method-u bitirir', en: 'gives the answer and ends the method' }],
      [same('`void`'), { az: 'geri heç nə vermir', en: 'gives nothing back' }],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: methods', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/methods' },
    { title: 'Microsoft Learn: method parameters (ref, out)', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/method-parameters' },
    { title: 'Microsoft Learn: named and optional arguments', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/named-and-optional-arguments' },
  ],
}
