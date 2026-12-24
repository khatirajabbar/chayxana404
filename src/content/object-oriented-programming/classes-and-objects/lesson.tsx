import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  AskedTheGlass, AsksItself, BothDoors, GivesAnAnswer, JoinsTheLine, LostInside, NameArrives, NameLost, OneNotebook, OnlyReading,
  OwnPot, SharedPot, StartsWithOne, TwoMore, TwoNotebooks, TwoPots, TwoSpeakers, WhoseSugar, WitnessProps, WorkedOut,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const properties: Part = {
  title: { az: 'property: dəyərin iki qapısı', en: 'a property: two doors to a value' },
  paragraphs: [
    {
      az: 'field-i tanıyırsan: `public int Sugar;`. amma C#-da kənara göstərilən dəyər üçün adətən property yazılır: `public int Sugar { get; set; }`. `get` dəyəri oxuyan qapıdır, `set` təzə dəyər qoyan qapı.',
      en: 'you know fields: `public int Sugar;`. but in C#, a value that others can see is usually written as a property: `public int Sugar { get; set; }`. `get` is the door for reading the value, `set` is the door for writing a new one.',
    },
    {
      az: 'işlədəndə field-dən seçilmir: `mine.Sugar = 2;`. xeyri odur ki, qapıların hərəsini ayrıca idarə edirsən: birini götürə, sonradan qayda da əlavə edə bilərsən. qaydalar encapsulation dərsindədir.',
      en: 'using it looks just like a field: `mine.Sugar = 2;`. the good thing is that you control each door on its own: you can leave one out, or add a rule later. the rules come in the lesson “encapsulation”.',
    },
    {
      az: 'qısa `{ get; set; }` yazılışına auto-property deyilir: dəyərin saxlandığı gizli field-i compiler özü düzəldir.',
      en: 'the short form `{ get; set; }` is called an auto-property: the compiler makes the hidden field that holds the value.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'çayın qəndinə hansı qapıları qoyaq?', en: 'which doors shall we give the sugar?' },
  choices: [
    {
      label: same('`{ get; set; }`'),
      mood: 'happy',
      says: { az: 'girən girsin, çıxan çıxsın!', en: 'come in, go out, both doors are open!' },
      example: csharp('Tea mine = new Tea();\nmine.Sugar = 2;\nConsole.WriteLine(mine.Sugar);\n\nclass Tea\n{\n    public int Sugar { get; set; }\n}', '2'),
      meaning: {
        az: '`mine.Sugar = 2` `set`-i, `Console.WriteLine(mine.Sugar)` isə `get`-i işlətdi.',
        en: '`mine.Sugar = 2` used `set`, and `Console.WriteLine(mine.Sugar)` used `get`.',
      },
      Picture: BothDoors,
    },
    {
      label: same('`{ get; set; } = 1`'),
      mood: 'calm',
      says: { az: 'hamıya əvvəlcədən bir qənd qoyuram.', en: 'everybody starts with one sugar.' },
      example: csharp('Tea mine = new Tea();\nConsole.WriteLine(mine.Sugar);\n\nclass Tea\n{\n    public int Sugar { get; set; } = 1;\n}', '1'),
      meaning: {
        az: 'property-yə də başlanğıc dəyər vermək olur. o, mötərizədən sonra yazılır və bu dəfə axırda `;` lazımdır.',
        en: 'a property can have a starting value too. it goes after the braces, and this time there is a `;` at the end.',
      },
      Picture: StartsWithOne,
    },
    {
      label: same('`{ get; }`'),
      mood: 'smug',
      says: { az: 'baxmaq olar, əl vurmaq yox.', en: 'you may look, but don’t touch.' },
      example: csharp('Tea mine = new Tea();\nmine.Sugar = 2;\n\nclass Tea\n{\n    public int Sugar { get; } = 1;\n}', "error CS0200: Property or indexer 'Tea.Sugar' cannot be assigned to -- it is read only"),
      meaning: {
        az: '`set` yoxdur, ona görə compiler dəyəri dəyişməyə qoymur. “read only” elə “yalnız oxumaq üçün” deməkdir.',
        en: 'there is no `set`, so the compiler does not let you change the value. it is “read only”.',
      },
      Picture: OnlyReading,
    },
    {
      label: same('`Price => Sugar + 2`'),
      mood: 'shocked',
      says: { az: 'qiyməti dəyişmədim, özü qalxdı!', en: 'i never touched the price, it went up by itself!' },
      example: csharp('Tea mine = new Tea();\nmine.Sugar = 1;\nConsole.WriteLine(mine.Price);\nmine.Sugar = 3;\nConsole.WriteLine(mine.Price);\n\nclass Tea\n{\n    public int Sugar { get; set; }\n    public int Price => Sugar + 2;\n}', '3\n5'),
      meaning: {
        az: 'bu property heç nə saxlamır. hər dəfə soruşanda `=>`-dən sonrakı ifadə yenidən hesablanır, ona görə heç vaxt köhnəlmir.',
        en: 'this property stores nothing. every time you ask, the expression after `=>` is worked out again, so it never goes out of date.',
      },
      Picture: WorkedOut,
    },
  ],
}

const tea = (methods: string) => `\n\nclass Tea\n{\n    public int Sugar { get; set; } = 1;\n${methods}\n}`
const addSugar = '    public void AddSugar(int cubes)\n    {\n        Sugar += cubes;\n    }'

const methods: Part = {
  title: { az: 'method öz obyektinin içindən işləyir', en: 'a method works from inside its object' },
  paragraphs: [
    {
      az: 'method-u, parametri və `return`-ü “method-lar və parametrlər” dərsindən bilirsən. class-ın içində təzə olan budur: method öz obyektinin dəyərlərini birbaşa adı ilə görür. `mine.AddSugar(2)` işləyəndə içindəki `Sugar` elə `mine` çayının qəndidir.',
      en: 'you know methods, parameters and `return` from the lesson “methods and parameters”. what is new inside a class: a method sees the values of its own object directly, by name. while `mine.AddSugar(2)` runs, the `Sugar` in it is the sugar of the tea `mine`.',
    },
    {
      az: 'method eyni obyektin başqa method-unu da nöqtəsiz çağırır. method-un içində yaratdığın dəyişən isə obyektin hissəsi deyil: method bitəndə o da gedir.',
      en: 'a method can also call another method of the same object without a dot. but a variable you make inside the method is not a part of the object: when the method ends, it is gone.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'çayda bir qənd var. noxud nə etsin?', en: 'there is one sugar in the tea. what should noxud do?' },
  choices: [
    {
      label: same('`AddSugar(2)`'),
      mood: 'happy',
      says: { az: 'iki dənə də! birini də özümə.', en: 'two more! and one for me.' },
      example: csharp('Tea mine = new Tea();\nmine.AddSugar(2);\nConsole.WriteLine(mine.Sugar);' + tea(addSugar), '3'),
      meaning: {
        az: 'argument 2 `cubes`-a gəldi, `Sugar += cubes` isə obyektin öz dəyərini dəyişdi.',
        en: 'the argument 2 went into `cubes`, and `Sugar += cubes` changed the value of the object itself.',
      },
      Picture: TwoMore,
    },
    {
      label: same('`MakeSweet()`'),
      mood: 'smug',
      says: { az: 'bir düymə, beş qənd. mənim ixtiramdır!', en: 'one button, five sugars. my invention!' },
      example: csharp('Tea mine = new Tea();\nmine.MakeSweet();\nConsole.WriteLine(mine.Sugar);' + tea('    public void MakeSweet()\n    {\n        AddSugar(5);\n    }\n' + addSugar), '6'),
      meaning: {
        az: '`MakeSweet` öz obyektinin `AddSugar` method-unu çağırdı. nöqtə lazım olmadı, çünki ikisi də eyni obyektin içindədir.',
        en: '`MakeSweet` called the `AddSugar` of its own object. no dot was needed, because both are inside the same object.',
      },
      Picture: AsksItself,
    },
    {
      label: same('`IsSweet()`'),
      mood: 'calm',
      says: { az: 'üç qənd… hə, buna çay demək olar.', en: 'three sugars… yes, that counts as tea.' },
      example: csharp('Tea mine = new Tea();\nmine.Sugar = 3;\nConsole.WriteLine(mine.IsSweet());' + tea('    public bool IsSweet()\n    {\n        return Sugar >= 3;\n    }'), 'True'),
      meaning: {
        az: 'method obyektin dəyərinə baxıb cavab qaytardı. heç nəyi dəyişmədi, yalnız sual verdik.',
        en: 'the method looked at the value of the object and returned an answer. it changed nothing, we only asked.',
      },
      Picture: GivesAnAnswer,
    },
    {
      label: { az: 'qəndi yanlış yerə at', en: 'put the sugar in the wrong place' },
      mood: 'shocked',
      says: { az: 'iki qənd atdım axı! hanı?!', en: 'but i put two in! where are they?!' },
      example: csharp('Tea mine = new Tea();\nmine.AddSugar(2);\nConsole.WriteLine(mine.Sugar);' + tea('    public void AddSugar(int cubes)\n    {\n        int sugar = Sugar + cubes;\n    }'), '1'),
      meaning: {
        az: '`int sugar` method-un içində təzə dəyişən yaratdı. 3 ora yazıldı və method bitəndə itdi. obyektin `Sugar`-ına heç kim toxunmadı.',
        en: '`int sugar` made a new variable inside the method. the 3 went in there and was gone when the method ended. nobody touched the `Sugar` of the object.',
      },
      Picture: LostInside,
    },
  ],
}

const guest = (assignment: string) =>
  `\n\nclass Guest\n{\n    private string name = "";\n    public void SetName(string name)\n    {\n        ${assignment}\n    }\n    public void Greet()\n    {\n        Console.WriteLine($"i am {name}!");\n    }\n}`

const thisObject: Part = {
  title: { az: '`this`: “mən özüm”', en: '`this`: “me, myself”' },
  paragraphs: [
    {
      az: 'class bir dəfə yazılır, obyekt isə çoxdur. method içində “indi hansı obyektəm?” sualının cavabı `this`-dir. `first.Greet()` işləyəndə `this` `first`-dür, `second.Greet()` işləyəndə `second`.',
      en: 'a class is written once, but there are many objects. inside a method, `this` answers the question “which object am i right now?”. while `first.Greet()` runs, `this` is `first`, and while `second.Greet()` runs, it is `second`.',
    },
    {
      az: 'çox vaxt onu yazmırsan: `Sugar` elə `this.Sugar` deməkdir. iki halda lazım olur: parametrin adı field-in adı ilə eynidirsə, bir də obyekt özünü başqasına verəndə.',
      en: 'most of the time you leave it out: `Sugar` already means `this.Sugar`. you need it in two cases: when a parameter has the same name as a field, and when an object hands itself to somebody else.',
    },
    {
      az: 'aşağıdakı `private` field-i yalnız class-ın öz kodu görür. belə field-lərin adını kiçik hərflə başlamaq qəbul olunub, ona görə parametrlə toqquşması tez-tez olur.',
      en: 'the `private` field below can only be seen by the code of the class itself. the names of such fields start with a small letter, so they often clash with a parameter.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran bu gün gizli işdədir. adını obyektə necə yazaq?', en: 'kamran is undercover today. how do we write the name into the object?' },
  choices: [
    {
      label: same('`this.name = name`'),
      mood: 'smug',
      says: { az: 'öz adım ayrı, deyilən ad ayrı. qarışdırmıram.', en: 'my name, and the name they told me. no mix-up.' },
      example: csharp('Guest first = new Guest();\nfirst.SetName("kamran");\nfirst.Greet();' + guest('this.name = name;'), 'i am kamran!'),
      meaning: {
        az: '`this.name` obyektin field-idir, tək `name` isə parametr. sağdakı dəyər field-ə yazıldı.',
        en: '`this.name` is the field of the object, and `name` alone is the parameter. the value on the right went into the field.',
      },
      Picture: NameArrives,
    },
    {
      label: same('`name = name`'),
      mood: 'shocked',
      says: { az: 'mən… kiməm?! adım yoxdur!', en: 'i am… who?! i have no name!' },
      example: csharp('Guest first = new Guest();\nfirst.SetName("kamran");\nfirst.Greet();' + guest('name = name;'), 'i am !'),
      meaning: {
        az: 'hər iki `name` parametrdir, çünki ən yaxındakı ad qalib gəlir. parametr özü özünə yazıldı, field boş qaldı. compiler yalnız xəbərdarlıq edir: CS1717, proqram isə işləyir.',
        en: 'both `name`s are the parameter, because the closest name wins. the parameter was written into itself and the field stayed empty. the compiler only gives a warning, CS1717, and the program still runs.',
      },
      Picture: NameLost,
    },
    {
      label: { az: 'iki qonaq', en: 'two guests' },
      mood: 'happy',
      says: { az: 'hərə “mən” deyir, amma hərənin “mən”i başqadır!', en: 'everyone says “me”, but everyone means somebody else!' },
      example: csharp('Guest first = new Guest();\nGuest second = new Guest();\nfirst.SetName("kamran");\nsecond.SetName("dolma");\nfirst.Greet();\nsecond.Greet();' + guest('this.name = name;'), 'i am kamran!\ni am dolma!'),
      meaning: {
        az: '`Greet` bir dəfə yazılıb. nöqtədən əvvəlki obyekt dəyişəndə `this` də dəyişir.',
        en: '`Greet` is written only once. when the object before the dot changes, `this` changes with it.',
      },
      Picture: TwoSpeakers,
    },
    {
      label: same('`line.Add(this)`'),
      mood: 'calm',
      says: { az: 'özümü özüm növbəyə yazdım.', en: 'i put myself in the line.' },
      example: csharp('List<Guest> line = new List<Guest>();\nGuest kamran = new Guest();\nkamran.Join(line);\nConsole.WriteLine(line[0] == kamran);\n\nclass Guest\n{\n    public void Join(List<Guest> line)\n    {\n        line.Add(this);\n    }\n}', 'True'),
      meaning: {
        az: 'obyekt özünü siyahıya verdi. siyahıda surət yox, elə həmin `kamran` obyekti var, ona görə `==` `True` verdi.',
        en: 'the object handed itself to the list. there is no copy in the list but the very same object `kamran`, so `==` gave `True`.',
      },
      Picture: JoinsTheLine,
    },
  ],
}

const soldTea = (word: string) =>
  `\n\nclass Tea\n{\n    public ${word}int Sold { get; set; }\n    public void Serve()\n    {\n        Sold += 1;\n    }\n}`

const staticMembers: Part = {
  title: { az: '`static`: hamıya bir dənə', en: '`static`: one for everybody' },
  paragraphs: [
    {
      az: 'adi property və field hər obyektdə ayrıca olur. bəzi məlumat isə tək bir çayın deyil: bu gün cəmi neçə çay verilib? class-ın içindəki field, property və method-lara onun üzvləri (member) deyilir. `static` yazılan üzv obyektin yox, class-ın özünündür: neçə obyekt olsa da, o, bir dənədir. ona class-ın adı ilə çatırsan: `Tea.Sold`.',
      en: 'a normal property or field exists once in every object. but some information does not belong to a single tea: how many teas were served today? the fields, properties and methods of a class are called its members. a `static` member belongs to the class itself, not to an object: there is just one of it, no matter how many objects there are. you reach it through the name of the class: `Tea.Sold`.',
    },
    {
      az: 'method da `static` ola bilər, `Console.WriteLine` və `Math.Max` kimi. belə method obyektsiz işləyir, ona görə içində `this` yoxdur və adi field-ləri öz adı ilə görmür.',
      en: 'a method can be `static` too, like `Console.WriteLine` or `Math.Max`. it runs without an object, so there is no `this` in it, and it can’t see normal fields by their name.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz verilən çayları sayır. sayı harada saxlasın?', en: 'nərgiz counts the teas. where should the number be kept?' },
  choices: [
    {
      label: same('`static int Sold`'),
      mood: 'happy',
      says: { az: 'bir dəftər, hamının çayı orada.', en: 'one notebook, and every tea is in it.' },
      example: csharp('Tea first = new Tea();\nTea second = new Tea();\nfirst.Serve();\nsecond.Serve();\nConsole.WriteLine(Tea.Sold);' + soldTea('static '), '2'),
      meaning: {
        az: 'iki ayrı obyekt eyni `Sold`-u artırdı, çünki o, class-ındır və bir dənədir.',
        en: 'two different objects added to the same `Sold`, because it belongs to the class and there is only one.',
      },
      Picture: OneNotebook,
    },
    {
      label: { az: '`static`-siz', en: 'without `static`' },
      mood: 'crying',
      says: { az: 'hər stəkan ancaq özünü sayıb…', en: 'every glass has only counted itself…' },
      example: csharp('Tea first = new Tea();\nTea second = new Tea();\nfirst.Serve();\nsecond.Serve();\nConsole.WriteLine(first.Sold);' + soldTea(''), '1'),
      meaning: {
        az: 'indi hər obyektin öz `Sold`-u var. `first` yalnız öz çağırışını bilir, `second`-dan xəbəri yoxdur.',
        en: 'now every object has its own `Sold`. `first` only knows about its own call and nothing about `second`.',
      },
      Picture: TwoNotebooks,
    },
    {
      label: same('`first.Sold`'),
      mood: 'smug',
      says: { az: 'stəkandan soruşma, dəftərə bax.', en: 'don’t ask the glass, look in the notebook.' },
      example: csharp('Tea first = new Tea();\nfirst.Serve();\nConsole.WriteLine(first.Sold);' + soldTea('static '), "error CS0176: Member 'Tea.Sold' cannot be accessed with an instance reference; qualify it with a type name instead"),
      meaning: {
        az: '“static olana instance ilə yox, tipin adı ilə çat” deyir: `Tea.Sold` yaz.',
        en: 'it says: don’t reach a static member through an instance, use the name of the type. write `Tea.Sold`.',
      },
      Picture: AskedTheGlass,
    },
    {
      label: same('`static void Sweeten()`'),
      mood: 'shocked',
      says: { az: 'qəndi atıram, amma hansı stəkana?', en: 'here comes the sugar. but which glass?' },
      example: csharp('Tea.Sweeten();\n\nclass Tea\n{\n    public int Sugar { get; set; }\n    public static void Sweeten()\n    {\n        Sugar += 1;\n    }\n}', "error CS0120: An object reference is required for the non-static field, method, or property 'Tea.Sugar'"),
      meaning: {
        az: '`Sugar` hansısa bir çayın olmalıdır, `static` method-un isə çayı yoxdur. ya `static`-i sil, ya da çayı parametr kimi ver.',
        en: '`Sugar` has to belong to some tea, but a `static` method has no tea. either remove `static`, or pass the tea in as a parameter.',
      },
      Picture: WhoseSugar,
    },
  ],
}

const crew = '\n\nclass Waiter\n{\n    public Samovar Pot { get; set; }\n        = new Samovar();\n    public void Serve() { Pot.Pour(); }\n}\n\nclass Samovar\n{\n    public int Water { get; set; } = 2;\n    public void Pour() { Water -= 1; }\n}'

const together: Part = {
  title: { az: 'obyekt obyekti tanıyır', en: 'objects that know other objects' },
  paragraphs: [
    {
      az: 'property-nin tipi təkcə `int` və ya `string` olmur, öz class-ın da ola bilər. onda bir obyekt başqasını tanıyır və işin bir hissəsini ona tapşırır: ofisiant suyu saymır, samovardan `Pour()` istəyir.',
      en: 'the type of a property does not have to be `int` or `string`, it can be a class of your own. then one object knows another and hands over a part of the job: the waiter does not count the water, but asks the samovar to `Pour()`.',
    },
    {
      az: 'property-də obyektin özü yox, ünvanı durur. ona görə iki ofisiant eyni samovarı da tanıya bilər, onda birinin işlətdiyi su o birindən də azalır.',
      en: 'the property does not hold the object itself but its address. so two waiters can know the same samovar, and then the water one of them uses is gone for the other too.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'hər samovarda iki stəkanlıq su var. kim hansından süzsün?', en: 'every samovar has water for two. who pours from which?' },
  choices: [
    {
      label: { az: 'bir ofisiant', en: 'one waiter' },
      mood: 'calm',
      says: { az: 'bir nəfər, bir kran. sakitlikdir.', en: 'one person, one tap. peace and quiet.' },
      example: csharp('Waiter lale = new Waiter();\nlale.Serve();\nConsole.WriteLine(lale.Pot.Water);' + crew, '1'),
      meaning: {
        az: '`lale.Pot.Water` addım-addım oxunur: lalənin samovarı, onun suyu. suyu azaldan isə `Pour()` oldu.',
        en: 'read `lale.Pot.Water` step by step: the samovar of lalə, and its water. it was `Pour()` that used the water.',
      },
      Picture: OwnPot,
    },
    {
      label: { az: 'hərənin öz samovarı', en: 'a samovar for each' },
      mood: 'happy',
      says: { az: 'qardaşım gəlib! hərə öz işində.', en: 'my brother is here! each does their own job.' },
      example: csharp('Waiter lale = new Waiter();\nWaiter noxud = new Waiter();\nlale.Serve();\nnoxud.Serve();\nConsole.WriteLine(lale.Pot.Water);\nConsole.WriteLine(noxud.Pot.Water);' + crew, '1\n1'),
      meaning: {
        az: 'class-da `= new Samovar()` yazılıb, ona görə hər təzə `Waiter` özünə ayrıca samovar alır.',
        en: 'the class says `= new Samovar()`, so every new `Waiter` gets a samovar of its own.',
      },
      Picture: TwoPots,
    },
    {
      label: { az: 'ikisinə bir samovar', en: 'one samovar for both' },
      mood: 'furious',
      says: { az: 'iki nəfər bir krandan?! boşaldım!', en: 'two people on one tap?! i am empty!' },
      example: csharp('Waiter lale = new Waiter();\nWaiter noxud = new Waiter();\nnoxud.Pot = lale.Pot;\nlale.Serve();\nnoxud.Serve();\nConsole.WriteLine(lale.Pot.Water);' + crew, '0'),
      meaning: {
        az: '`noxud.Pot = lale.Pot` samovarı köçürmür, ünvanını verir. indi ikisi bir samovardan süzür və su 0 olur.',
        en: '`noxud.Pot = lale.Pot` does not copy the samovar, it hands over the address. now both pour from the same one, and the water goes down to 0.',
      },
      Picture: SharedPot,
    },
  ],
}

const till = '\n\nclass Till\n{\n    public int Money { get; set; }\n    public void Pay(int price)\n    {\n        Money += price;\n    }\n}'

const quiz: Question[] = [
  {
    kind: 'output', id: 'two-cups', idea: 'property',
    example: csharp('Cup mine = new Cup();\nCup yours = new Cup();\nmine.Size += 2;\nConsole.WriteLine(mine.Size);\nConsole.WriteLine(yours.Size);\n\nclass Cup\n{\n    public int Size { get; set; } = 3;\n}', '5\n3'),
    explanation: {
      az: 'hər fincan 3-dən başlayır. `mine.Size += 2` yalnız birini 5 edir.',
      en: 'every cup starts with 3. `mine.Size += 2` turns only one of them into 5.',
    },
  },
  {
    kind: 'output', id: 'free-seats', idea: 'property',
    example: csharp('Table table = new Table();\ntable.Taken = 3;\nConsole.WriteLine(table.Free);\ntable.Taken += 1;\nConsole.WriteLine(table.Free);\n\nclass Table\n{\n    public int Taken { get; set; }\n    public int Free => 6 - Taken;\n}', '3\n2'),
    explanation: {
      az: '`Free` heç nə saxlamır, hər dəfə yenidən hesablanır: `6 - 3`, sonra `6 - 4`.',
      en: '`Free` stores nothing and is worked out every time: `6 - 3`, then `6 - 4`.',
    },
  },
  {
    kind: 'choice', id: 'get-only', idea: 'property',
    question: { az: '`public int Number { get; }` nə deməkdir?', en: 'what does `public int Number { get; }` mean?' },
    options: [
      { az: 'kənardan oxumaq olar, dəyişmək olmaz', en: 'from outside you can read it but not change it' },
      { az: 'kənardan dəyişmək olar, oxumaq olmaz', en: 'from outside you can change it but not read it' },
      { az: 'dəyəri hər obyekt üçün eynidir', en: 'its value is the same for every object' },
      { az: 'dəyərini yalnız mötərizə ilə, `Number()` kimi alırsan', en: 'you only get its value with parentheses, `Number()`' },
    ],
    explanation: {
      az: '`get` oxumaq qapısıdır, `set` isə yazılmayıb. hamıya bir dənə olan `static`-dir, o, başqa şeydir.',
      en: '`get` is the door for reading, and there is no `set`. “one for everybody” is `static`, and that is something else.',
    },
  },
  {
    kind: 'choice', id: 'same-name', idea: 'this',
    question: { az: 'bu proqram niyə 7 yox, 0 yazır?', en: 'why does this program print 0 and not 7?' },
    example: csharp('Room room = new Room();\nroom.SetDoors(7);\nroom.Show();\n\nclass Room\n{\n    private int doors;\n    public void SetDoors(int doors)\n    {\n        doors = doors;\n    }\n    public void Show()\n    {\n        Console.WriteLine(doors);\n    }\n}', '0'),
    options: [
      { az: 'parametr özü özünə yazılır, `this.doors` lazımdır', en: 'the parameter is written into itself, it needs `this.doors`' },
      { az: '`private` field-ə method-un içindən də yazmaq olmur', en: 'not even a method of the class can write to a `private` field' },
      { az: '`Show` method-u `SetDoors`-dan əvvəl işləyir', en: 'the method `Show` runs before `SetDoors`' },
      { az: 'field-ə başlanğıc dəyər verilməyib, ona görə dəyişmir', en: 'the field got no starting value, so it can’t change' },
    ],
    explanation: {
      az: 'method içində `doors` ən yaxındakı ad, yəni parametrdir. field-i göstərmək üçün `this.doors = doors;` yazılır.',
      en: 'inside the method, `doors` is the closest name: the parameter. to reach the field you write `this.doors = doors;`.',
    },
  },
  {
    kind: 'output', id: 'cakes-baked', idea: 'static',
    example: csharp('Cake plum = new Cake();\nCake apple = new Cake();\nplum.Cut();\napple.Cut();\napple.Cut();\nConsole.WriteLine(plum.Pieces);\nConsole.WriteLine(Cake.Cuts);\n\nclass Cake\n{\n    public static int Cuts { get; set; }\n    public int Pieces { get; set; } = 1;\n    public void Cut()\n    {\n        Pieces += 1;\n        Cuts += 1;\n    }\n}', '2\n3'),
    explanation: {
      az: '`Pieces` hər tortun özünündür: gavalılı tort bir dəfə kəsilib, `1 + 1`. `Cuts` isə hamıya birdir və hər iki tortun kəsiklərini sayıb: 3.',
      en: '`Pieces` belongs to each cake: the plum cake was cut once, so `1 + 1`. `Cuts` is shared by all and has counted the cuts of both cakes: 3.',
    },
  },
  {
    kind: 'choice', id: 'static-method', idea: 'static',
    question: { az: '`static` method öz class-ının adi field-ini niyə adı ilə oxuya bilmir?', en: 'why can’t a `static` method read a normal field of its class just by name?' },
    options: [
      { az: 'obyektsiz işləyir, field isə konkret bir obyektdədir', en: 'it runs without an object, and the field is in some object' },
      { az: '`static` method heç bir dəyər oxuya bilməz', en: 'a `static` method can’t read any values at all' },
      { az: 'field əvvəlcə method-un içində yaradılmalıdır', en: 'the field has to be made inside the method first' },
      { az: '`static` method yalnız `string` ilə işləyir', en: 'a `static` method only works with `string`' },
    ],
    explanation: {
      az: '`static` method-da `this` yoxdur, ona görə “hansı obyektin field-i?” sualı cavabsız qalır. obyekti parametr kimi versən, oxuyar.',
      en: 'a `static` method has no `this`, so nobody can say whose field is meant. pass the object in as a parameter and it can read it.',
    },
  },
  {
    kind: 'output', id: 'shared-oven', idea: 'together',
    example: csharp('Oven oven = new Oven();\nCook nergiz = new Cook();\nCook noxud = new Cook();\nnergiz.Oven = oven;\nnoxud.Oven = oven;\nnergiz.Oven.Heat += 50;\nnoxud.Oven.Heat += 30;\nConsole.WriteLine(nergiz.Oven.Heat);\n\nclass Cook\n{\n    public Oven Oven { get; set; } = new Oven();\n}\n\nclass Oven\n{\n    public int Heat { get; set; } = 100;\n}', '180'),
    explanation: {
      az: 'iki aşpaz eyni sobaya baxır, ona görə hər iki artım bir yerə düşür: `100 + 50 + 30`.',
      en: 'both cooks look at the same oven, so both changes land in one place: `100 + 50 + 30`.',
    },
  },
  {
    kind: 'choice', id: 'who-is-this', idea: 'this',
    question: { az: '`back.Open()` çağırılıb. `Open` method-unun içində `this` nədir?', en: '`back.Open()` was called. what is `this` inside the method `Open`?' },
    example: { language: 'csharp', code: 'Door front = new Door();\nDoor back = new Door();\nback.Open();' },
    options: [
      { az: '`back` obyekti', en: 'the object `back`' },
      { az: '`Door` class-ının özü', en: 'the class `Door` itself' },
      { az: '`front`, çünki əvvəl o yaranıb', en: '`front`, because it was made first' },
      { az: 'yaranan bütün `Door` obyektləri', en: 'all the `Door` objects there are' },
    ],
    explanation: {
      az: '`this` nöqtədən əvvəl duran obyektdir.',
      en: '`this` is the object that stands before the dot.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-field-property', idea: 'property',
    question: { az: 'kənara göstərilən dəyər üçün niyə field yox, property yazılır?', en: 'why do we use a property and not a field for a value that others can see?' },
    options: [
      { az: 'oxumağı və yazmağı ayrıca idarə etmək, sonra qayda əlavə etmək olur', en: 'reading and writing can be controlled one by one, and rules added later' },
      { az: 'property dəyəri bütün obyektlər arasında bölüşdürür, field isə yox', en: 'a property shares its value between all objects, and a field does not' },
      { az: 'field yalnız ədəd saxlaya bilir, property isə istənilən tipi', en: 'a field can only hold numbers, while a property can hold any type' },
    ],
    explanation: {
      az: 'işlədən kod üçün ikisi eyni görünür: `mine.Sugar`. amma `get` və `set`-i ayrıca yazmaq yalnız property-də olur.',
      en: 'for the code that uses them they look the same: `mine.Sugar`. but only a property lets you write `get` and `set` separately.',
    },
  },
  {
    kind: 'choice', id: 'k-static', idea: 'static',
    question: { az: 'adi üzv ilə `static` üzv arasında fərq nədir?', en: 'what is the difference between a normal member and a `static` one?' },
    options: [
      { az: 'adi üzv hər obyektin özünündür, `static` isə class-ındır və bir dənədir', en: 'a normal one belongs to each object, a `static` one to the class, just once' },
      { az: 'adi üzv class-ındır və bir dənədir, `static` isə hər obyektin özünündür', en: 'a normal one belongs to the class, just once, a `static` one to each object' },
      { az: 'adi üzvün dəyəri dəyişir, `static` üzvün dəyəri isə heç vaxt dəyişmir', en: 'the value of a normal one can change, the value of a `static` one never does' },
    ],
    explanation: {
      az: '`static` dəyişməz demək deyil: `Tea.Sold` hər çayda artırdı. sözün mənası “class-ın özünündür”.',
      en: '`static` does not mean that it can’t change: `Tea.Sold` went up with every tea. it means “it belongs to the class”.',
    },
  },
  {
    kind: 'choice', id: 'k-this', idea: 'this',
    question: { az: '`this` nədir və onu nə vaxt mütləq yazmaq lazımdır?', en: 'what is `this`, and when do you really have to write it?' },
    options: [
      { az: 'method-un işlədiyi obyektdir, field və parametrin adı eyni olanda lazımdır', en: 'the object the method runs on, needed when a field and a parameter share a name' },
      { az: 'class-ın adıdır, `static` method-u çağıranda hər dəfə yazmaq lazımdır', en: 'the name of the class, needed every time you call a `static` method' },
      { az: 'sonuncu yaranan obyektdir, ikinci obyekt yaranandan sonra lazımdır', en: 'the object that was made last, needed as soon as there is a second one' },
    ],
    explanation: {
      az: 'bir də obyekt özünü başqasına verəndə yazılır: `line.Add(this)`.',
      en: 'you also write it when an object hands itself to somebody: `line.Add(this)`.',
    },
  },
  {
    kind: 'choice', id: 'k-method-variable', idea: 'methods',
    question: { az: 'method-un içində `int total = 5;` yazdın. method bitəndən sonra obyektdə `total` qalır?', en: 'you wrote `int total = 5;` inside a method. is `total` still in the object after the method ends?' },
    options: [
      { az: 'yox, o, method-un öz dəyişəni idi. qalmalıdırsa, field və ya property olmalıdır', en: 'no, it was a variable of the method. to stay, it has to be a field or a property' },
      { az: 'hə, class-ın içində yazılan hər dəyişən avtomatik obyektin hissəsi olur', en: 'yes, every variable written inside a class becomes a part of the object' },
      { az: 'hə, amma yalnız method `void` olanda, çünki o, heç nə qaytarmır', en: 'yes, but only if the method is `void`, because it returns nothing' },
    ],
    explanation: {
      az: 'method-un öz dəyişənləri onunla birlikdə gedir. obyektin yadda saxladığı field-lər və property-lərdir.',
      en: 'the variables of a method go away with it. what the object remembers is its fields and properties.',
    },
  },
]

const cakesOf = (word: string) =>
  `Guest kamran = new Guest();\nGuest dolma = new Guest();\nkamran.Eat(3);\ndolma.Eat(1);\ndolma.Tell();\n\nclass Guest\n{\n    private ${word}int cakes;\n    public void Eat(int count)\n    {\n        cakes += count;\n    }\n    public void Tell()\n    {\n        Console.WriteLine(cakes);\n    }\n}`

export const lesson: Lesson = {
  mainIdea: {
    az: 'class-ın içində property dəyəri saxlayır, method iş görür, `this` “bu obyekt” deməkdir, `static` isə hamıya bir dənə olandır.',
    en: 'inside a class, a property holds a value, a method does a job, `this` means “this object”, and `static` is what exists once for everybody.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'lale', right: 'kamran' },
    Props: WitnessProps,
    shots: [
      { seconds: 1.9, speaker: 'kamran', text: { az: 'stəkan! bu gün neçə çay verilib?', en: 'you, glass! how many teas were served today?' }, moods: { kamran: 'smug', lale: 'shocked' } },
      { seconds: 1.2, moods: { kamran: 'smug', noxud: 'shocked' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'susur. deməli, nəsə gizlədir.', en: 'silence. so it is hiding something.' }, moods: { kamran: 'furious', noxud: 'smug' } },
      { seconds: 1.9, speaker: 'noxud', text: { az: 'o, ancaq öz qəndini bilir da!', en: 'it only knows its own sugar!' }, moods: { noxud: 'happy', kamran: 'shocked' } },
      { seconds: 2, speaker: 'lale', text: { az: 'ümumi say dəftərdədir. dəftər isə birdir.', en: 'the total is in the notebook. there is just one.' }, moods: { lale: 'happy', kamran: 'shocked' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'stəkanı buraxın. təqsirsizdir.', en: 'let the glass go. it is innocent.' }, moods: { kamran: 'crying', lale: 'smug', noxud: 'smug' } },
    ],
  },
  parts: [properties, methods, thisObject, staticMembers, together],
  mistakes: [
    {
      title: { az: 'hərənin öz dəyərini `static` etmək', en: 'making `static` what everyone should have for themselves' },
      wrong: csharp(cakesOf('static '), '4'),
      right: csharp(cakesOf(''), '1'),
      why: {
        az: 'dolma bir tort yemişdi. `static` olanda kamranın tortları da eyni yerə yığılır. qayda: dəyər obyektdən obyektə fərqlənirsə, `static` yazma.',
        en: 'dolma ate one cake. with `static`, the cakes of kamran go to the same place. the rule: if the value differs from object to object, don’t make it `static`.',
      },
    },
    {
      title: { az: 'dövrdə hər dəfə təzə obyekt yaratmaq', en: 'making a new object in every round of a loop' },
      wrong: csharp('int[] prices = { 2, 3, 1 };\nforeach (int price in prices)\n{\n    Till till = new Till();\n    till.Pay(price);\n    Console.WriteLine(till.Money);\n}' + till, '2\n3\n1'),
      right: csharp('int[] prices = { 2, 3, 1 };\nTill till = new Till();\nforeach (int price in prices)\n{\n    till.Pay(price);\n    Console.WriteLine(till.Money);\n}' + till, '2\n5\n6'),
      why: {
        az: 'hər `new` boş kassa deməkdir, əvvəlki pul köhnəsində qalır. yadda saxlamalı olan obyekti dövrdən əvvəl yarat.',
        en: 'every `new` is an empty till, and the money stays in the old one. if an object has to remember something, make it before the loop.',
      },
    },
    {
      title: { az: 'property-ni mötərizə ilə çağırmaq', en: 'calling a property with parentheses' },
      wrong: csharp('Till till = new Till();\ntill.Pay(4);\nConsole.WriteLine(till.Money());' + till, "error CS1955: Non-invocable member 'Till.Money' cannot be used like a method."),
      right: csharp('Till till = new Till();\ntill.Pay(4);\nConsole.WriteLine(till.Money);' + till, '4'),
      why: {
        az: '“non-invocable” çağırıla bilməyən deməkdir. property dəyər kimi yazılır, mötərizə yalnız method üçündür.',
        en: '“non-invocable” means that it can’t be called. a property is written like a value, and parentheses are for methods.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`public int Sugar { get; set; }` property-dir: `get` oxuyur, `set` yazır', en: '`public int Sugar { get; set; }` is a property: `get` reads, `set` writes' },
      { az: '`{ get; }` kənardan dəyişmir, `=>` ilə yazılan isə hər dəfə hesablanır', en: '`{ get; }` can’t be changed from outside, and one with `=>` is worked out every time' },
      { az: 'method öz obyektinin dəyərlərini nöqtəsiz görür', en: 'a method sees the values of its own object without a dot' },
      { az: '`this` nöqtədən əvvəl duran obyektdir: `this.name = name;`', en: '`this` is the object before the dot: `this.name = name;`' },
      { az: '`static` class-ındır və bir dənədir: `Tea.Sold`. içində `this` yoxdur', en: '`static` belongs to the class and exists once: `Tea.Sold`. there is no `this` in it' },
      { az: 'property başqa obyekti də saxlaya bilər, onda işin bir hissəsini ona tapşırırsan', en: 'a property can hold another object, and then you hand a part of the job to it' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'hər müştəri class-a nəsə yazdırmaq istəyir. ona lazım olanı ver.', en: 'every customer wants something written into a class. give them what they need.' },
    customers: [
      { who: 'lale', order: { az: 'hər çayın öz qəndi olsun. kənardan oxunsun da, dəyişsin də.', en: 'every tea has its own sugar. others can read it and change it.' }, answers: [same('`int Sugar { get; set; }`'), same('`int Sugar { get; }`'), same('`static int Sugar { get; set; }`')] },
      { who: 'nergiz', order: { az: 'bütün stəkanların cəmini bir yerdə saxla. bircə ədəd bəsdir.', en: 'keep the total of all the glasses in one place. a single number will do.' }, answers: [same('`static int Total { get; set; }`'), same('`int Total { get; set; }`'), same('`void Total()`')] },
      { who: 'noxud', order: { az: 'çaya qənd atacağam. neçə dənə, onu çağıranda deyərəm!', en: 'i will add sugar. how many? i’ll tell you when i call!' }, answers: [same('`void AddSugar(int cubes)`'), same('`int AddSugar { get; }`'), same('`void AddSugar()`')] },
      { who: 'kamran', order: { az: 'field-in adı `name`, parametrin adı da `name`. field-i göstər!', en: 'the field is called `name`, and so is the parameter. point at the field!' }, answers: [same('`this.name`'), same('`name`'), same('`static name`')] },
      { who: 'dolma', order: { az: 'qiymət. həmişə təzə.', en: 'price. always fresh.' }, answers: [same('`int Price => Sugar + 2;`'), same('`int Price { get; } = 2;`'), same('`static int Price = 2;`')] },
      { who: 'samo', order: { az: 'ofisiant məni tanısın, su lazım olanda məndən istəsin.', en: 'the waiter should know me, and ask me when water is needed.' }, answers: [same('`Samovar Pot { get; set; }`'), same('`int Pot { get; set; }`'), same('`this.Pot()`')] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: properties', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/properties' },
    { title: 'Microsoft Learn: static classes and static class members', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/static-classes-and-static-class-members' },
    { title: 'Microsoft Learn: the this keyword', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/this' },
  ],
}
