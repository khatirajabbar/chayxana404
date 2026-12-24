import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  Abstracted, Encapsulated, GuestAsksSamovar, GuestsMixedUp, HasWater, Inherited, ListsInOrder, ListsMixedUp, ManyShapes, NounsFound,
  OneGuest, PapersProps, PouredOne, PouredThree, TooManyClasses, TwoSamovars, VerbFound,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const guest = '\n\nclass Guest\n{\n    public string Name = "";\n    public int Sugar;\n}'

const looseOrTogether: Part = {
  title: { az: 'dağınıq kağızlar, yoxsa bir qonaq?', en: 'loose papers, or one guest?' },
  paragraphs: [
    {
      az: 'indiyə qədər yazdığımız kodun çoxu procedural idi: dəyişənlər bir yanda, onlarla işləyən addımlar və method-lar o biri yanda. kiçik proqram üçün bu, yaxşı üsuldur.',
      en: 'most of the code we wrote so far was procedural: variables on one side, the steps and methods that work with them on the other. for a small program that is a good way to do it.',
    },
    {
      az: 'çətinlik proqram böyüyəndə başlayır. adlar bir array-də, qəndlər başqa array-dədir. hansının kimə aid olduğunu təkcə sən bilirsən, C# bilmir.',
      en: 'the trouble starts when the program grows. the names are in one array and the sugars in another. only you know what belongs to whom. C# does not.',
    },
    {
      az: 'obyektyönümlü proqramlaşdırma, qısaca OOP, bir-birinə aid olanları bir obyektə yığır. qonağın adı da, qəndi də onun öz içində olur. proqram da belə obyektlərdən qurulur. class və `new` ilə “tiplər, obyektlər və instance-lar” dərsində tanış olmuşuq.',
      en: 'object-oriented programming, OOP for short, puts what belongs together into one object. the name and the sugar of a guest are inside that guest, and the program is built from objects like that. you met classes and `new` in the lesson “types, objects and instances”.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz qonaqların qəndini haraya yazsın?', en: 'where should nərgiz write down who takes how much sugar?' },
  choices: [
    {
      label: { az: 'iki array-ə', en: 'in two arrays' },
      mood: 'calm',
      says: { az: 'adlar burada, qəndlər orada. hələlik düzdür.', en: 'names here, sugars there. so far so good.' },
      example: csharp('string[] guests = { "kamran", "dolma" };\nint[] sugar = { 2, 0 };\nConsole.WriteLine($"{guests[0]}: {sugar[0]}");', 'kamran: 2'),
      meaning: {
        az: 'eyni index iki array-i bir-birinə bağlayır. amma bu bağ yalnız bizim başımızdadır, kodda yoxdur.',
        en: 'the same index ties the two arrays together. but that tie is only in our heads, not in the code.',
      },
      Picture: ListsInOrder,
    },
    {
      label: { az: 'array-in birini çevir', en: 'turn one array around' },
      mood: 'shocked',
      says: { az: 'dolma şəkərsiz içir axı! bu iki qənd kimindir?', en: 'but dolma takes no sugar! whose two cubes are these?' },
      example: csharp('string[] guests = { "kamran", "dolma" };\nint[] sugar = { 2, 0 };\nArray.Reverse(guests);\nConsole.WriteLine($"{guests[0]}: {sugar[0]}");', 'dolma: 2'),
      meaning: {
        az: '`Array.Reverse` sıranı tərsinə çevirir. adlar yerini dəyişdi, qəndlər isə yox. xəta da çıxmadı, amma cavab səhv oldu.',
        en: '`Array.Reverse` turns the order around. the names moved, the sugars did not. there was no error either, only a wrong answer.',
      },
      Picture: ListsMixedUp,
    },
    {
      label: { az: 'bir obyektə', en: 'in one object' },
      mood: 'happy',
      says: { az: 'bir qonaq, bir kağız. hər şey üstündədir!', en: 'one guest, one paper. everything is on it!' },
      example: csharp('Guest first = new Guest();\nfirst.Name = "kamran";\nfirst.Sugar = 2;\nConsole.WriteLine($"{first.Name}: {first.Sugar}");' + guest, 'kamran: 2'),
      meaning: {
        az: 'ad və qənd indi bir obyektin field-ləridir. bağ artıq kodun özündədir: `first.Sugar` yalnız `first` qonağının qəndi ola bilər.',
        en: 'the name and the sugar are now fields of one object. the tie is in the code itself: `first.Sugar` can only be the sugar of the guest `first`.',
      },
      Picture: OneGuest,
    },
    {
      label: { az: 'obyektləri çevir', en: 'turn the objects around' },
      mood: 'smug',
      says: { az: 'istədiyin qədər qarışdır. heç kim qəndini itirmir.', en: 'mix them all you like. nobody loses their sugar.' },
      example: csharp('Guest first = new Guest();\nfirst.Name = "kamran";\nfirst.Sugar = 2;\nGuest second = new Guest();\nsecond.Name = "dolma";\nGuest[] guests = { first, second };\nArray.Reverse(guests);\nforeach (Guest one in guests)\n{\n    Console.WriteLine($"{one.Name}: {one.Sugar}");\n}' + guest, 'dolma: 0\nkamran: 2'),
      meaning: {
        az: 'sıra yenə tərsinə çevrildi, amma hər obyekt öz adını və qəndini özü ilə apardı.',
        en: 'the order was turned around again, but every object took its own name and sugar along.',
      },
      Picture: GuestsMixedUp,
    },
  ],
}

const samovar = '\n\nclass Samovar\n{\n    public int Water = 2;\n    public void Pour()\n    {\n        if (Water == 0)\n        {\n            Console.WriteLine("empty");\n            return;\n        }\n        Water -= 1;\n        Console.WriteLine("tea");\n    }\n}'

const stateAndBehaviour: Part = {
  title: { az: 'state və behaviour', en: 'state and behaviour' },
  paragraphs: [
    {
      az: 'hər obyektin iki tərəfi var. state, yəni vəziyyət, onun bu andakı dəyərləridir: samovarda iki stəkanlıq su var. behaviour, yəni davranış, onun nə edə bildiyidir: `Pour()` çay süzür. state field-lərdə yaşayır, behaviour method-larda.',
      en: 'every object has two sides. its state is the values it holds right now: there is water for two glasses in the samovar. its behaviour is what it can do: `Pour()` pours a tea. state lives in the fields, behaviour in the methods.',
    },
    {
      az: 'onlar bir-birinə təsir edir. `Pour()` suyu azaldır, su qurtaranda isə elə həmin `Pour()` başqa cavab verir. bir class-dan yaranan obyektlərin method-ları eynidir, state-i isə hərənin özününküdür.',
      en: 'the two affect each other. `Pour()` makes the water go down, and when it runs out, the very same `Pour()` gives another answer. objects of one class share the same methods, but each has a state of its own.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samoda iki stəkanlıq su var. nə edək?', en: 'samo has water for two glasses. what shall we do?' },
  choices: [
    {
      label: { az: 'vəziyyətini soruş', en: 'ask for the state' },
      mood: 'calm',
      says: { az: 'içimdə iki stəkanlıq su var. yaxşıyam, sağ ol.', en: 'water for two glasses inside. i am fine, thank you.' },
      example: csharp('Samovar samo = new Samovar();\nConsole.WriteLine(samo.Water);' + samovar, '2'),
      meaning: {
        az: '`Water` state-dir. onu oxumaq obyektdə heç nəyi dəyişmir.',
        en: '`Water` is state. reading it changes nothing in the object.',
      },
      Picture: HasWater,
    },
    {
      label: { az: 'bir dəfə `Pour()`', en: '`Pour()` once' },
      mood: 'happy',
      says: { az: 'buyur çayını. bir az yüngülləşdim.', en: 'here is your tea. i feel a little lighter.' },
      example: csharp('Samovar samo = new Samovar();\nsamo.Pour();\nConsole.WriteLine(samo.Water);' + samovar, 'tea\n1'),
      meaning: {
        az: 'behaviour state-i dəyişdi: `Pour()` çayı süzdü və `Water` 1 oldu.',
        en: 'behaviour changed the state: `Pour()` poured the tea and `Water` became 1.',
      },
      Picture: PouredOne,
    },
    {
      label: { az: 'üç dəfə `Pour()`', en: '`Pour()` three times' },
      mood: 'furious',
      says: { az: 'iki stəkanlıq su var idi! üçüncünü haradan alım?!', en: 'there was water for two! where do i get a third?!' },
      example: csharp('Samovar samo = new Samovar();\nsamo.Pour();\nsamo.Pour();\nsamo.Pour();' + samovar, 'tea\ntea\nempty'),
      meaning: {
        az: 'üç çağırış hərfi-hərfinə eynidir, cavab isə fərqli. çünki üçüncü dəfə obyektin state-i başqa idi: `Water` 0.',
        en: 'the three calls are exactly the same, but the answer is not. the third time the state of the object was different: `Water` was 0.',
      },
      Picture: PouredThree,
    },
    {
      label: { az: 'qonşudan ikinci samovar gətir', en: 'borrow a second samovar' },
      mood: 'smug',
      says: { az: 'onun suyu onun, mənim suyum mənim.', en: 'that water is theirs, this water is mine.' },
      example: csharp('Samovar samo = new Samovar();\nSamovar guest = new Samovar();\nsamo.Pour();\nConsole.WriteLine(samo.Water);\nConsole.WriteLine(guest.Water);' + samovar, 'tea\n1\n2'),
      meaning: {
        az: 'class birdir, `Pour()` da eynidir. amma `samo.Pour()` yalnız `samo` obyektinin suyunu azaldır.',
        en: 'there is one class and one `Pour()`. but `samo.Pour()` only takes water from the object `samo`.',
      },
      Picture: TwoSamovars,
    },
  ],
}

const fromSentences: Part = {
  title: { az: 'cümlədən class-a', en: 'from a sentence to a class' },
  paragraphs: [
    {
      az: 'bəs hansı class-lar lazımdır? işi adi cümlə ilə danış: “qonağın adı var, o, çayına qənd atır”. isimlər class və ya field olmağa namizəddir, fellər isə method olmağa.',
      en: 'so which classes do you need? say what happens in a plain sentence: “a guest has a name and puts sugar into the tea”. the nouns may become classes or fields, and the verbs may become methods.',
    },
    {
      az: 'bu, qanun deyil, başlamaq üçün ipucudur. öz məlumatı və öz işi olan isim class olur. tək bir ədəd və ya söz isə field olaraq qalır. sonra obyektlər bir-birindən nəsə istəyir və proqram belə işləyir.',
      en: 'this is a hint to get you started, not a law. a noun with data and jobs of its own becomes a class. a single number or word stays a field. then the objects ask each other for things, and that is how the program works.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə cümləni koda çevirir. hansı sözdən başlasın?', en: 'lalə turns the sentence into code. which word first?' },
  choices: [
    {
      label: { az: 'isimlər: qonaq, ad, qənd', en: 'the nouns: guest, name, sugar' },
      mood: 'calm',
      says: { az: 'qonaq class-dır. adı və qəndi içinə yazdım.', en: 'the guest is a class. name and sugar go inside.' },
      example: { language: 'csharp', code: guest.trim() },
      meaning: {
        az: 'qonağın öz məlumatı var, ona görə class oldu. ad bir söz, qənd bir ədəddir, onlar field-dir.',
        en: 'a guest has data, so it became a class. the name is one word and the sugar is one number, so they are fields.',
      },
      Picture: NounsFound,
    },
    {
      label: { az: 'fel: qənd atmaq', en: 'the verb: to add sugar' },
      mood: 'happy',
      says: { az: 'şap! bir qənd də getdi.', en: 'plop! one more cube is in.' },
      example: csharp('Guest kamran = new Guest();\nkamran.Sugar = 1;\nkamran.AddSugar();\nConsole.WriteLine(kamran.Sugar);\n\nclass Guest\n{\n    public string Name = "";\n    public int Sugar;\n    public void AddSugar()\n    {\n        Sugar += 1;\n    }\n}', '2'),
      meaning: {
        az: 'fel method oldu. o, dəyişdiyi məlumatla eyni class-da durur.',
        en: 'the verb became a method. it stands in the same class as the data it changes.',
      },
      Picture: VerbFound,
    },
    {
      label: { az: 'qonaq samovardan çay istəyir', en: 'a guest asks the samovar for tea' },
      mood: 'smug',
      says: { az: 'özləri razılaşdılar. mən oturub baxıram.', en: 'they sorted it out themselves. i just sit and watch.' },
      example: csharp('Guest kamran = new Guest();\nSamovar samo = new Samovar();\nkamran.Order(samo);\nConsole.WriteLine(samo.Water);\n\nclass Guest\n{\n    public void Order(Samovar samovar)\n    {\n        samovar.Pour();\n    }\n}\n\nclass Samovar\n{\n    public int Water = 2;\n    public void Pour() { Water -= 1; }\n}', '1'),
      meaning: {
        az: 'iki obyekt birlikdə işləyir: `kamran` samovara özü toxunmur, onun `Pour()` method-unu çağırır.',
        en: 'two objects work together: `kamran` does not touch the water, but calls the `Pour()` method of the samovar.',
      },
      Picture: GuestAsksSamovar,
    },
    {
      label: { az: 'hər isimdən class düzəlt', en: 'make a class of every noun' },
      mood: 'crying',
      says: { az: 'bir qəndə görə iki nöqtə keçdim…', en: 'two dots, all for one sugar cube…' },
      example: csharp('Guest kamran = new Guest();\nkamran.Sugar.Amount = 2;\nConsole.WriteLine(kamran.Sugar.Amount);\n\nclass Guest\n{\n    public Sugar Sugar = new Sugar();\n}\n\nclass Sugar\n{\n    public int Amount;\n}', '2'),
      meaning: {
        az: 'kod işləyir, amma `Sugar` class-ı bir `int`-dən başqa heç nə vermir. sadə dəyər üçün class lazım deyil.',
        en: 'it works, but the class `Sugar` gives you nothing that an `int` would not. a simple value does not need a class.',
      },
      Picture: TooManyClasses,
    },
  ],
}

const fourPillars: Part = {
  title: { az: 'dörd sütun, bir şəkildə', en: 'four pillars, one picture' },
  paragraphs: [
    {
      az: 'OOP-dən danışanda dörd söz eşidəcəksən: encapsulation, inheritance, polymorphism və abstraction. bunlara OOP-nin dörd sütunu deyirlər.',
      en: 'whenever people talk about OOP, you will hear four words: encapsulation, inheritance, polymorphism and abstraction. they are called the four pillars of OOP.',
    },
    {
      az: 'encapsulation: obyekt içini qoruyur, ona yalnız icazə verdiyi yolla toxunursan. inheritance: yeni class hazır class-ın üstündə qurulur və onda olanları alır.',
      en: 'encapsulation: an object protects its inside, and you only reach it the way it allows. inheritance: a new class is built on top of another one and gets what that one has.',
    },
    {
      az: 'polymorphism: eyni çağırışı hər obyekt öz qaydasında yerinə yetirir. abstraction: nə lazım olduğunu bilirsən, içəridə necə edildiyini bilməyə ehtiyac yoxdur. kodların yazılışını indi əzbərləmə, hər sütunun öz dərsi var.',
      en: 'polymorphism: every object answers the same call in its own way. abstraction: you know what you can ask for, and you don’t need to know how it is done inside. don’t learn the syntax by heart now, every pillar has its own lesson.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma hər sütunu bir sözlə izah edir:', en: 'dolma explains every pillar in one word:' },
  choices: [
    {
      label: same('encapsulation'),
      mood: 'calm',
      says: { az: 'toxunma.', en: 'hands-off.' },
      example: csharp('Samovar samo = new Samovar();\nsamo.water = 500;\n\nclass Samovar\n{\n    private int water = 2;\n    public int WaterLeft()\n    {\n        return water;\n    }\n}', "error CS0122: 'Samovar.water' is inaccessible due to its protection level"),
      meaning: {
        az: '`private` “kənardan görünmür” deməkdir. suyu `WaterLeft()` ilə soruşmaq olar, amma onu kənardan 500 etməyə compiler qoymur.',
        en: '`private` means it can’t be seen from outside. you may ask for the water with `WaterLeft()`, but the compiler does not let you set it to 500 from outside.',
      },
      Picture: Encapsulated,
    },
    {
      label: same('inheritance'),
      mood: 'loving',
      says: { az: 'miras.', en: 'inherited.' },
      example: csharp('LemonTea mine = new LemonTea();\nConsole.WriteLine(mine.Sugar);\nConsole.WriteLine(mine.Lemon);\n\nclass Tea\n{\n    public int Sugar = 1;\n}\n\nclass LemonTea : Tea\n{\n    public int Lemon = 2;\n}', '1\n2'),
      meaning: {
        az: '`LemonTea : Tea` o deməkdir ki, limonlu çay da çaydır. `Sugar` onun içində yazılmayıb, amma `Tea`-dən gəlib.',
        en: '`LemonTea : Tea` says that a lemon tea is a tea too. nobody wrote `Sugar` in it, it came from `Tea`.',
      },
      Picture: Inherited,
    },
    {
      label: same('polymorphism'),
      mood: 'happy',
      says: { az: 'fərqli.', en: 'different.' },
      example: csharp('Drink[] order = { new Tea(), new Juice() };\nforeach (Drink one in order)\n{\n    Console.WriteLine(one.Serve());\n}\n\nclass Drink\n{\n    public virtual string Serve() => "";\n}\nclass Tea : Drink\n{\n    public override string Serve() => "hot";\n}\nclass Juice : Drink\n{\n    public override string Serve() => "cold";\n}', 'hot\ncold'),
      meaning: {
        az: 'dövrdə çağırış birdir: `one.Serve()`. çay isti, şirə soyuq verilir, çünki hər obyekt öz cavabını verir. `=> "hot"` elə `return "hot";` yazmağın qısa yoludur.',
        en: 'there is one call in the loop: `one.Serve()`. tea is served hot and juice cold, because every object gives its own answer. `=> "hot"` is a short way to write `return "hot";`.',
      },
      Picture: ManyShapes,
    },
    {
      label: same('abstraction'),
      mood: 'sleepy',
      says: { az: 'düymə.', en: 'button.' },
      example: csharp('IDrink order = new Tea();\nConsole.WriteLine(order.Serve());\n\ninterface IDrink\n{\n    string Serve();\n}\n\nclass Tea : IDrink\n{\n    public string Serve() => "hot";\n}', 'hot'),
      meaning: {
        az: 'düyməni basırsan, çay gəlir, içəridə nə olduğunu bilmirsən. `IDrink` də belə düymədir: yalnız `Serve()` olduğunu deyir, necə işlədiyini isə `Tea` bilir.',
        en: 'you press a button and tea comes out, without knowing what happens inside. `IDrink` is a button like that: it only says that there is a `Serve()`, and `Tea` knows how it works.',
      },
      Picture: Abstracted,
    },
  ],
}

const till = '\n\nclass Till\n{\n    public int Money = 10;\n    public void Pay(int price) { Money += price; }\n}'

const quiz: Question[] = [
  {
    kind: 'choice', id: 'state-or-behaviour', idea: 'state',
    question: { az: 'bu kassada (`Till`) state hansıdır, behaviour hansıdır?', en: 'which one is the state of this `Till`, and which one is its behaviour?' },
    example: { language: 'csharp', code: till.trim() },
    options: [
      { az: '`Money` state-dir, `Pay` behaviour-dur', en: '`Money` is state, `Pay` is behaviour' },
      { az: '`Pay` state-dir, `Money` behaviour-dur', en: '`Pay` is state, `Money` is behaviour' },
      { az: '`Till` state-dir, `Money` behaviour-dur', en: '`Till` is state, `Money` is behaviour' },
      { az: '`Money` və `Pay` ikisi də state-dir', en: '`Money` and `Pay` are both state' },
    ],
    explanation: {
      az: 'state obyektin bu andakı dəyərləridir, field-lərdə yaşayır. behaviour onun gördüyü işlərdir, yəni method-lar.',
      en: 'state is the values an object holds right now, and it lives in the fields. behaviour is what it does, and that is the methods.',
    },
  },
  {
    kind: 'output', id: 'two-tills', idea: 'state',
    example: csharp('Till front = new Till();\nTill back = new Till();\nfront.Pay(5);\nfront.Pay(2);\nback.Pay(1);\nConsole.WriteLine(front.Money);\nConsole.WriteLine(back.Money);' + till, '17\n11'),
    explanation: {
      az: 'method eynidir, amma hər kassanın öz `Money`-i var. biri 10 + 5 + 2, o biri 10 + 1.',
      en: 'the method is the same, but every till has its own `Money`: one is 10 + 5 + 2, the other 10 + 1.',
    },
  },
  {
    kind: 'output', id: 'door', idea: 'state',
    example: csharp('Door door = new Door();\ndoor.Knock();\ndoor.Open = true;\ndoor.Knock();\n\nclass Door\n{\n    public bool Open;\n    public void Knock()\n    {\n        if (Open) { Console.WriteLine("come in"); }\n        else { Console.WriteLine("closed"); }\n    }\n}', 'closed\ncome in'),
    explanation: {
      az: '`bool` field-ə dəyər verilməyib, ona görə `false`-dan başlayır və birinci cavab `closed` olur. eyni `Knock()` ikinci dəfə başqa cavab verir, çünki state dəyişib.',
      en: 'the `bool` field got no value, so it starts as `false` and the first answer is `closed`. the same `Knock()` answers differently the second time, because the state has changed.',
    },
  },
  {
    kind: 'choice', id: 'loose-lists', idea: 'procedural',
    question: {
      az: 'şirniyyatın adları `cakes` array-ində, qiymətləri `prices` array-indədir. `cakes`-in sırası dəyişdi. nə olacaq?',
      en: 'the names of the cakes are in the array `cakes` and the prices in the array `prices`. the order of `cakes` changed. what happens?',
    },
    options: [
      { az: 'tortlar başqasının qiymətini alacaq, xəta isə çıxmayacaq', en: 'cakes get the price of another cake, and there is no error' },
      { az: '`prices` də özü həmin sıraya düzüləcək', en: '`prices` puts itself into the same order' },
      { az: 'compiler sıraların uyğun gəlmədiyini deyəcək', en: 'the compiler says that the orders don’t match' },
      { az: 'heç nə, çünki qiymət onsuz da tortun içindədir', en: 'nothing, because the price is inside the cake anyway' },
    ],
    explanation: {
      az: 'iki array bir-birindən xəbərsizdir. ad və qiymət bir obyektin içində olsaydı, birlikdə gedərdi.',
      en: 'the two arrays know nothing about each other. if the name and the price were inside one object, they would move together.',
    },
  },
  {
    kind: 'choice', id: 'find-the-method', idea: 'design',
    question: {
      az: '“masanın nömrəsi var. nərgiz masanı silir.” `Table` class-ında nə method olmağa daha uyğundur?',
      en: '“a table has a number. nərgiz wipes the table.” what is the best candidate for a method in the class `Table`?',
    },
    options: [
      { az: 'silmək, çünki feldir', en: 'wiping, because it is a verb' },
      { az: 'nömrə, çünki masanındır', en: 'the number, because the table has it' },
      { az: 'masa, çünki cümlənin əsas sözüdür', en: 'the table, because it is the main word' },
      { az: 'nərgiz, çünki işi o görür', en: 'nərgiz, because nərgiz does the work' },
    ],
    explanation: {
      az: 'fel method olmağa namizəddir: `Wipe()`. nömrə bir ədəddir, field kimi qalır.',
      en: 'a verb may become a method: `Wipe()`. the number is a single value, so it stays a field.',
    },
  },
  {
    kind: 'output', id: 'who-pays', idea: 'design',
    example: csharp('Guest noxud = new Guest();\nTill till = new Till();\nnoxud.Buy(till, 3);\nConsole.WriteLine(noxud.Money);\nConsole.WriteLine(till.Money);\n\nclass Guest\n{\n    public int Money = 5;\n    public void Buy(Till till, int price)\n    {\n        Money -= price;\n        till.Pay(price);\n    }\n}' + till, '2\n13'),
    explanation: {
      az: '`Buy` içindəki `Money` qonağın öz puludur: `5 - 3`. sonra kassanın `Pay` method-u onun pulunu artırır: `10 + 3`.',
      en: '`Money` inside `Buy` is the guest’s own money: `5 - 3`. then the `Pay` method of the till adds to its money: `10 + 3`.',
    },
  },
  {
    kind: 'choice', id: 'which-pillar-lock', idea: 'pillars',
    question: {
      az: 'kassanın pulunu kənardan birbaşa dəyişmək olmur, yalnız `Pay` ilə. bu, hansı sütundur?',
      en: 'nobody outside can change the money of the till directly, only through `Pay`. which pillar is that?',
    },
    options: [same('encapsulation'), same('inheritance'), same('polymorphism'), { az: 'procedural', en: 'procedural' }],
    explanation: {
      az: 'encapsulation: obyekt içini qoruyur, ona yalnız icazə verdiyi yolla toxunursan. procedural isə sütun deyil, başqa üslubdur.',
      en: 'encapsulation: the object protects its inside, and you only reach it the way it allows. procedural is not a pillar but another style.',
    },
  },
  {
    kind: 'choice', id: 'which-pillar-call', idea: 'pillars',
    question: {
      az: 'heyvanların hamısına `Speak()` deyirik: pişik miyoldayır, it hürür. çağırış birdir, cavab fərqli. bu, hansı sütundur?',
      en: 'we say `Speak()` to all the animals: the cat meows, the dog barks. one call, different answers. which pillar is that?',
    },
    options: [same('polymorphism'), same('encapsulation'), same('inheritance'), same('abstraction')],
    explanation: {
      az: 'polymorphism: eyni çağırışı hər obyekt öz qaydasında yerinə yetirir.',
      en: 'polymorphism: every object answers the same call in its own way.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-oop', idea: 'procedural',
    question: { az: 'procedural kod ilə obyektyönümlü kod arasında fərq nədir?', en: 'what is the difference between procedural and object-oriented code?' },
    options: [
      { az: 'procedural-da məlumat və addımlar ayrıdır, OOP-də isə bir obyektdə birləşir', en: 'procedural code keeps data and steps apart, OOP joins them in one object' },
      { az: 'procedural-da məlumat və addımlar bir obyektdədir, OOP-də isə ayrıdır', en: 'procedural code joins data and steps in one object, OOP keeps them apart' },
      { az: 'procedural-da method yazmaq olmur, OOP-də isə yalnız method-lar yazılır', en: 'procedural code can’t have methods, and OOP code has nothing but methods' },
    ],
    explanation: {
      az: 'procedural səhv üsul deyil, kiçik proqramda rahatdır. OOP məlumatın çoxaldığı yerdə kömək edir.',
      en: 'procedural is not wrong, and it is comfortable in a small program. OOP helps when there is more and more data to keep together.',
    },
  },
  {
    kind: 'choice', id: 'k-state', idea: 'state',
    question: { az: 'eyni obyektin eyni method-unu iki dəfə çağırdın, cavab fərqli oldu. bu necə ola bilər?', en: 'you called the same method of the same object twice and got different answers. how can that be?' },
    options: [
      { az: 'arada obyektin state-i dəyişib, method isə ona baxır', en: 'the state of the object changed in between, and the method looks at it' },
      { az: 'hər çağırışda C# class-dan təzə bir obyekt yaradır', en: 'C# makes a new object from the class for every call' },
      { az: 'bir method ikinci dəfə çağırılanda həmişə başqa cavab verir', en: 'a method always gives another answer when it is called again' },
    ],
    explanation: {
      az: 'samovarın `Pour()` method-u belə idi: su olanda `tea`, qurtaranda `empty`.',
      en: 'that is what `Pour()` of the samovar did: `tea` while there was water, and `empty` when it ran out.',
    },
  },
  {
    kind: 'choice', id: 'k-inheritance', idea: 'pillars',
    question: { az: 'inheritance bir cümlə ilə nədir?', en: 'what is inheritance, in one sentence?' },
    options: [
      { az: 'yeni class hazır class-ın üstündə qurulur və onda olanları alır', en: 'a new class is built on top of another one and gets what that one has' },
      { az: 'obyekt içini qoruyur və ona yalnız icazə verdiyi yolla toxunurlar', en: 'an object protects its inside and is only reached the way it allows' },
      { az: 'bir obyektin dəyərləri başqa bir dəyişənə olduğu kimi köçürülür', en: 'the values of an object are copied into another variable as they are' },
    ],
    explanation: {
      az: 'limonlu çay çayda olanları alır, üstünə öz limonunu əlavə edir. içini qorumaq isə encapsulation-dır.',
      en: 'a lemon tea gets everything a tea has and adds its lemon. protecting the inside is encapsulation.',
    },
  },
  {
    kind: 'choice', id: 'k-abstraction', idea: 'pillars',
    question: { az: 'abstraction niyə rahatdır?', en: 'what is abstraction good for?' },
    options: [
      { az: 'nə istəyə biləcəyini bilirsən, içəridə necə edildiyi səni yormur', en: 'you know what to ask for, and don’t have to care how it is done inside' },
      { az: 'bütün field-lər hamıya açıq olur, hər şeyi yerindəcə dəyişirsən', en: 'all fields are open to everybody, so you can change things right there' },
      { az: 'class yazmağa ehtiyac qalmır, bütün kod bir faylda yuxarıdan aşağı gedir', en: 'you need no classes anymore, all code runs from top to bottom in one file' },
    ],
    explanation: {
      az: 'düyməni basmaq üçün maşının içini bilmək lazım deyil. bu da dörd sütundan biridir.',
      en: 'you don’t need to know the machine to press its button. it is one of the four pillars.',
    },
  },
]

const smallSamovar = '\n\nclass Samovar\n{\n    public int Water = 2;\n    public void Pour() { Water -= 1; }\n}'
const carefulSamovar = '\n\nclass Samovar\n{\n    public int Water = 2;\n    public void Pour(int glasses)\n    {\n        if (glasses <= Water)\n        {\n            Water -= glasses;\n        }\n    }\n}'

export const lesson: Lesson = {
  mainIdea: {
    az: 'OOP-də proqramı obyektlərdən qurursan: hər obyekt öz məlumatını (state) və onunla gördüyü işi (behaviour) bir yerdə saxlayır.',
    en: 'in OOP you build a program from objects, and every object keeps its data (state) together with what it does with it (behaviour).',
  },
  opening: {
    cast: { left: 'nergiz', behind: 'kamran', right: 'xezri' },
    Props: PapersProps,
    shots: [
      { seconds: 1.9, speaker: 'nergiz', text: { az: 'adlar ayrı, qəndlər ayrı, yaşlar ayrı.', en: 'names here, sugars here, ages here.' }, moods: { nergiz: 'smug' } },
      { seconds: 1.5, speaker: 'xezri', text: { az: 'vıyyy! kağızlar!', en: 'wheee! papers!' }, moods: { xezri: 'happy', nergiz: 'shocked', kamran: 'shocked' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'heç nə olmayıb, yığdım. çayın, kamran!', en: 'all good, i picked them up. your tea, kamran!' }, moods: { nergiz: 'happy', xezri: 'smug' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'niyə içində 41 qənd var?!', en: 'why are there 41 sugars in it?!' }, moods: { kamran: 'shocked', xezri: 'smug' } },
      { seconds: 2, speaker: 'nergiz', text: { az: '41 yaşın deyildi? onda sən 2 yaşındasan.', en: 'was 41 your age? then you must be 2.' }, moods: { nergiz: 'calm', kamran: 'shocked', xezri: 'happy' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'onda mənə süd verin…', en: 'some milk for me, then…' }, moods: { kamran: 'crying', nergiz: 'shocked', xezri: 'loving' } },
    ],
  },
  parts: [looseOrTogether, stateAndBehaviour, fromSentences, fourPillars],
  mistakes: [
    {
      title: { az: 'state-in köhnə surətinə baxmaq', en: 'looking at an old copy of the state' },
      wrong: csharp('Samovar samo = new Samovar();\nint water = samo.Water;\nsamo.Pour();\nConsole.WriteLine(water);' + smallSamovar, '2'),
      right: csharp('Samovar samo = new Samovar();\nsamo.Pour();\nConsole.WriteLine(samo.Water);' + smallSamovar, '1'),
      why: {
        az: '`water` obyektin suyu deyil, o vaxtkı ədədin surətidir. obyekt dəyişəndə surətin xəbəri olmur. bu anın cavabı lazımdırsa, obyektin özündən soruş.',
        en: '`water` is not the water of the object, it is a copy of the number from that moment. when the object changes, the copy does not know. if you want the answer for right now, ask the object itself.',
      },
    },
    {
      title: { az: 'obyektin işini onun yerinə görmək', en: 'doing the object’s job for it' },
      wrong: csharp('Samovar samo = new Samovar();\nsamo.Water -= 3;\nConsole.WriteLine(samo.Water);' + carefulSamovar, '-1'),
      right: csharp('Samovar samo = new Samovar();\nsamo.Pour(3);\nConsole.WriteLine(samo.Water);' + carefulSamovar, '2'),
      why: {
        az: 'mənfi su olmaz. `Pour` bunu yoxlayır, amma field-ə birbaşa toxunanda yoxlamanın yanından keçirsən. obyektin method-u varsa, işi ona tapşır.',
        en: 'there is no such thing as minus one glass of water. `Pour` checks for that, but touching the field directly goes around the check. if the object has a method for it, let the object do it.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'procedural: məlumat ayrı, addımlar ayrı. OOP: ikisi bir obyektdə', en: 'procedural: data and steps apart. OOP: both in one object' },
      { az: 'state obyektin bu andakı dəyərləridir (field), behaviour gördüyü işdir (method)', en: 'state is the values an object has right now (fields), behaviour is what it does (methods)' },
      { az: 'eyni class-ın obyektlərində method-lar birdir, state isə hərənin özününküdür', en: 'objects of one class share the methods, but each has its own state' },
      { az: 'cümlədə isim class və ya field, fel isə method olmağa namizəddir', en: 'in a sentence, a noun may become a class or a field, and a verb a method' },
      { az: 'encapsulation: içini qoru. inheritance: hazırın üstündə qur', en: 'encapsulation: protect the inside. inheritance: build on what is there' },
      { az: 'polymorphism: bir çağırış, hərənin öz cavabı. abstraction: nə olduğunu bil, necəsini yox', en: 'polymorphism: one call, everyone’s own answer. abstraction: know what, not how' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: 'hər sözü çayxanadakı qarşılığı ilə birləşdir.', en: 'match every word with what it looks like in the tea house.' },
    pairs: [
      [same('state'), { az: 'samovarda indi iki stəkanlıq su var', en: 'the samovar has water for two glasses right now' }],
      [same('behaviour'), { az: 'samovar çay süzür', en: 'the samovar pours tea' }],
      [same('procedural'), { az: 'adlar bir siyahıda, qəndlər başqa siyahıda', en: 'the names on one list, the sugars on another' }],
      [same('encapsulation'), { az: 'əlini samovarın içinə salma, kranı işlət', en: 'keep your hand out of the samovar, use the tap' }],
      [same('inheritance'), { az: 'limonlu çay da çaydır, üstəlik limonu var', en: 'a lemon tea is a tea too, plus a lemon' }],
      [same('polymorphism'), { az: '“ver!” deyirsən, çay isti gəlir, şirə soyuq', en: 'you say “serve!”, the tea comes hot and the juice cold' }],
      [same('abstraction'), { az: 'düyməni basırsan, içində nə olduğu səni yormur', en: 'you press a button and don’t care what is inside' }],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: classes and objects tutorial', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/classes' },
    { title: 'Microsoft Learn: object-oriented programming (inheritance and polymorphism)', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/oop' },
  ],
}
