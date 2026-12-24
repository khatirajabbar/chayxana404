import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  Brewed, Crashed, FoundTea, FromTheStart, NobodyThere, NoTeaYet, OneTea, OnlyRecipe, ServedProps, SugarOnPaper,
  TeaDoes, TextDoes, TextHas, ThreeNames, TwoGlasses, TwoNumbers, TwoTeas, TypesOf,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example
// Code that src/engine runs, so it also has an x-ray.
const run = (code: string) => csharp(code, 'engine')

// The same small classes stand under almost every example.
const tea = '\n\nclass Tea\n{\n    public int Sugar;\n}'
const teaWithSugar = '\n\nclass Tea\n{\n    public int Sugar = 1;\n}'
const cup = '\n\nclass Cup\n{\n    public int Size;\n}'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const classAndObject: Part = {
  title: { az: 'class reseptdir, obyekt çaydır', en: 'the class is the recipe, the object is the tea' },
  paragraphs: [
    {
      az: '`int` və `string` C#-ın hazır tipləridir. amma çayxanaya “çay” tipi də lazımdır, C# isə çay nədir, bilmir. öz tipini `class` ilə yaradırsan.',
      en: '`int` and `string` are types that come with C#. but a tea house also needs a type for tea, and C# has no idea what tea is. you make your own type with `class`.',
    },
    {
      az: 'class resept kimidir: çayın nəyi olacağını yazır, amma özü çay deyil. bu reseptlə dəmlənmiş əsl çaya obyekt deyilir. bir reseptdən istədiyin qədər çay dəmləyə bilərsən.',
      en: 'a class is like a recipe: it says what a tea has, but it is not a tea itself. the real tea made from it is called an object. you can make as many teas as you like from one recipe.',
    },
    {
      az: '`public int Sugar;` class-ın içindəki dəyişəndir, ona field deyilir. `public` “kənardan da görünür” deməkdir. top-level statements yazanda class faylın aşağısında, onlardan sonra durur.',
      en: '`public int Sugar;` is a variable inside the class, called a field. `public` means it can be seen from outside. when you write top-level statements, the class goes below them in the file.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud qonağa nə versin?', en: 'what should noxud give to the guest?' },
  choices: [
    {
      label: { az: 'resepti', en: 'the recipe' },
      mood: 'smug',
      says: { az: 'buyur, çayın. bir az kağız dadı verə bilər.', en: 'here is your tea. it may taste a bit like paper.' },
      example: { language: 'csharp', code: tea.trim() },
      meaning: {
        az: 'burada yalnız tip təsvir olunub: hər `Tea`-nin `Sugar` adlı bir ədədi olacaq. hələ bir dənə də çay yoxdur.',
        en: 'this only describes a type: every `Tea` will have a number called `Sugar`. there is not a single tea yet.',
      },
      Picture: OnlyRecipe,
    },
    {
      label: { az: 'dəmlənmiş çayı', en: 'a tea made from it' },
      mood: 'happy',
      says: { az: 'dəmlədim, iki qənd də atdım!', en: 'i made one and put two sugars in!' },
      example: csharp('Tea mine = new Tea();\nmine.Sugar = 2;\nConsole.WriteLine(mine.Sugar);' + tea, '2'),
      meaning: {
        az: '`new Tea()` obyekti yaradır, `mine` dəyişəni ilə ona çatırsan. nöqtə “onun içindəki” deməkdir: `mine.Sugar`, yəni mənim çayımın qəndi.',
        en: '`new Tea()` makes the object, and you reach it through the variable `mine`. the dot means “the one inside it”: `mine.Sugar` is the sugar of my tea.',
      },
      Picture: Brewed,
    },
    {
      label: { az: 'reseptə qənd at', en: 'put sugar on the recipe' },
      mood: 'shocked',
      says: { az: 'qəndi kağızın üstünə tökdüm. olmadı?', en: 'i put the sugar on the paper. was that wrong?' },
      example: csharp('Tea.Sugar = 2;\nConsole.WriteLine(Tea.Sugar);' + tea, "error CS0120: An object reference is required for the non-static field, method, or property 'Tea.Sugar'"),
      meaning: {
        az: '“object reference is required”, yəni obyekt lazımdır. `Tea` tipin adıdır. qənd isə tipdə yox, konkret bir çayda olur.',
        en: '“an object reference is required”: it wants an object. `Tea` is the name of the type, and sugar belongs to one real tea, not to the type.',
      },
      Picture: SugarOnPaper,
    },
  ],
}

const newInstance: Part = {
  title: { az: '`new` və instance', en: '`new` and instances' },
  paragraphs: [
    {
      az: '`Tea mine = new Tea();` sətrində `Tea` iki dəfə var. soldakı dəyişənin tipidir. sağdakı `new Tea()` isə yaddaşda təzə bir obyekt yaradır.',
      en: 'in `Tea mine = new Tea();` the word `Tea` is there twice. the one on the left is the type of the variable. `new Tea()` on the right makes a new object in memory.',
    },
    {
      az: 'belə obyektə `Tea`-nin instance-ı deyilir. obyekt və instance eyni şeydir, instance deyəndə hansı class-dan yarandığını da demiş olursan.',
      en: 'an object like that is called an instance of `Tea`. object and instance are the same thing, but with “instance” you also say which class it was made from.',
    },
    {
      az: 'hər instance-ın öz field-ləri var. field-ə dəyər verməsən, `int` üçün 0 olur. bu, adi dəyişəndən fərqlidir: orada compiler səhv göstərirdi.',
      en: 'every instance has its own fields. an `int` field that gets no value is 0. that is different from a normal variable, where the compiler showed an error.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə neçə çay dəmləsin?', en: 'how many teas should lalə make?' },
  choices: [
    {
      label: { az: 'iki çay', en: 'two teas' },
      mood: 'happy',
      says: { az: 'resept birdir, stəkan iki. hərənin öz qəndi!', en: 'one recipe, two glasses. everyone gets their own sugar!' },
      example: csharp('Tea lale = new Tea();\nTea samo = new Tea();\nlale.Sugar = 3;\nsamo.Sugar = 1;\nConsole.WriteLine(lale.Sugar);\nConsole.WriteLine(samo.Sugar);' + tea, '3\n1'),
      meaning: {
        az: '`new` iki dəfə yazılıb, deməli iki instance var. birinin `Sugar`-ını dəyişəndə o biri tərpənmir.',
        en: '`new` is written twice, so there are two instances. changing the `Sugar` of one does nothing to the other.',
      },
      Picture: TwoTeas,
    },
    {
      label: { az: 'reseptdə bir qənd', en: 'one sugar in the recipe' },
      mood: 'calm',
      says: { az: 'reseptə yazmışam, hamıya bir qənd düşür.', en: 'it is in the recipe now: everyone starts with one sugar.' },
      example: csharp('Tea mine = new Tea();\nConsole.WriteLine(mine.Sugar);' + teaWithSugar, '1'),
      meaning: {
        az: 'class-da `= 1` yazılıb. hər təzə `Tea` `Sugar` 1 ilə yaranır, sonra istədiyin kimi dəyişə bilərsən.',
        en: 'the class says `= 1`. every new `Tea` starts with `Sugar` 1, and you can change it later.',
      },
      Picture: FromTheStart,
    },
    {
      label: { az: '`new` yazma', en: 'leave out `new`' },
      mood: 'shocked',
      says: { az: 'ad var, stəkan yox. qəndi hara atım?!', en: 'there is a name but no glass. where does the sugar go?!' },
      example: csharp('Tea mine;\nmine.Sugar = 1;\nConsole.WriteLine(mine.Sugar);' + tea, "error CS0165: Use of unassigned local variable 'mine'"),
      meaning: {
        az: '`Tea mine;` yalnız dəyişən yaradır, çay yaratmır. obyekti yaradan `new`-dur.',
        en: '`Tea mine;` only makes a variable, not a tea. it is `new` that makes the object.',
      },
      Picture: NoTeaYet,
    },
  ],
}

const dataAndActions: Part = {
  title: { az: 'obyektin nəyi var, nə edə bilir', en: 'what an object has and what it can do' },
  paragraphs: [
    {
      az: 'tip iki şeyi müəyyən edir: dəyərin nəyi var və o nə edə bilir. nəyi varsa, mötərizəsiz yazılır: `mine.Sugar`. nə edə bilirsə, ona method deyilir və mötərizə ilə yazılır: `mine.AddSugar()`.',
      en: 'a type decides two things: what a value has and what it can do. what it has is written without parentheses: `mine.Sugar`. what it can do is called a method and is written with them: `mine.AddSugar()`.',
    },
    {
      az: 'sən obyektləri artıq işlətmisən. hər `string` da obyektdir: uzunluğu var, hərflərini böyüdə bilir. method-ları özün yazmağı ayrıca dərsdə öyrənəcəksən.',
      en: 'you have already used objects. every `string` is one: it has a length, and it can make its letters big. writing your own methods has its own lesson.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samodan nə istəyək?', en: 'what should we ask samo for?' },
  choices: [
    {
      label: same('`drink.Length`'),
      mood: 'calm',
      says: { az: '`tea`. üç hərf. saydım.', en: '`tea`. three letters. i counted.' },
      example: csharp('string drink = "tea";\nConsole.WriteLine(drink.Length);', '3'),
      meaning: {
        az: '`Length` `string`-in neçə simvoldan ibarət olduğunu saxlayır. bu, məlumatdır, ona görə mötərizə yoxdur.',
        en: '`Length` is the number of characters in a `string`. it is a piece of data, so there are no parentheses.',
      },
      Picture: TextHas,
    },
    {
      label: same('`drink.ToUpper()`'),
      mood: 'furious',
      says: { az: 'niyə qışqırdırsan məni? `TEA`!', en: 'why do you make me shout? `TEA`!' },
      example: csharp('string drink = "tea";\nConsole.WriteLine(drink.ToUpper());\nConsole.WriteLine(drink);', 'TEA\ntea'),
      meaning: {
        az: '`ToUpper()` method-dur, bir iş görür: böyük hərfli təzə mətn verir. `drink` özü dəyişmir.',
        en: '`ToUpper()` is a method, it does something: it gives you a new text in big letters. `drink` itself does not change.',
      },
      Picture: TextDoes,
    },
    {
      label: same('`mine.AddSugar()`'),
      mood: 'happy',
      says: { az: 'əlini vurma, qəndi özüm atıram.', en: 'hands off, i put the sugar in myself.' },
      example: csharp('Tea mine = new Tea();\nmine.Sugar = 1;\nmine.AddSugar();\nConsole.WriteLine(mine.Sugar);\n\nclass Tea\n{\n    public int Sugar;\n    public void AddSugar() { Sugar += 1; }\n}', '2'),
      meaning: {
        az: 'öz tipimizin də method-u ola bilər. `mine.AddSugar()` yalnız `mine` obyektinin qəndini 1 artırır. `void` “cavab qaytarmır” deməkdir.',
        en: 'our own type can have methods too. `mine.AddSugar()` adds 1 only to the sugar of the object `mine`. `void` means it does not give anything back.',
      },
      Picture: TeaDoes,
    },
    {
      label: same('`GetType()`'),
      mood: 'smug',
      says: { az: 'hərənin pasportuna baxdım.', en: 'i checked everybody’s passport.' },
      example: csharp('Console.WriteLine(5.GetType());\nConsole.WriteLine("tea".GetType());\nConsole.WriteLine(new Tea().GetType());\n\nclass Tea { }', 'System.Int32\nSystem.String\nTea'),
      meaning: {
        az: 'C#-da hər dəyərin tipi var. `System.Int32` elə `int`-in .NET-dəki tam adıdır, `System.String` də `string`-in.',
        en: 'in C# every value has a type. `System.Int32` is simply the full .NET name of `int`, and `System.String` the one of `string`.',
      },
      Picture: TypesOf,
    },
  ],
}

const references: Part = {
  title: { az: 'surət, yoxsa eyni stəkan?', en: 'a copy, or the same glass?' },
  paragraphs: [
    {
      az: '`int`, `double`, `decimal`, `bool` və `char` value type-dır: dəyişənin içində dəyərin özü durur. `b = a` yazanda `b` ayrıca surət alır.',
      en: '`int`, `double`, `decimal`, `bool` and `char` are value types: the variable holds the value itself. with `b = a`, `b` gets its own copy.',
    },
    {
      az: 'class-lar reference type-dır: dəyişənin içində obyekt yox, onun ünvanı, yəni reference durur. `b = a` yazanda köçürülən ünvandır. indi iki dəyişən eyni obyektə baxır.',
      en: 'classes are reference types: the variable does not hold the object, only its address, the reference. with `b = a` the address is copied, and now two variables look at the same object.',
    },
    {
      az: '`string` də reference type-dır, amma onun mətnini yerində dəyişmək olmur, ona görə belə sürprizlər yaratmır.',
      en: '`string` is a reference type too, but its text can’t be changed in place, so you will not get surprises like these from it.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz iki sifarişi yazır, `a` və `b`:', en: 'nərgiz takes two orders, `a` and `b`:' },
  choices: [
    {
      label: { az: '`int`-i köçür', en: 'copy an `int`' },
      mood: 'calm',
      says: { az: 'iki kağız, iki ədəd. qarışmazlar.', en: 'two notes, two numbers. no mix-up.' },
      example: run('int a = 2;\nint b = a;\nb = 5;\nConsole.WriteLine(a);\nConsole.WriteLine(b);'),
      meaning: {
        az: 'value type: `b` öz surətini dəyişir, `a` 2 qalır.',
        en: 'a value type: `b` changes its own copy, and `a` stays 2.',
      },
      Picture: TwoNumbers,
    },
    {
      label: { az: 'obyekti köçür', en: 'copy an object' },
      mood: 'shocked',
      says: { az: '`b`-yə qənd atdım, `a` da şirin oldu?!', en: 'i sweetened `b`, and now `a` is sweet too?!' },
      example: csharp('Tea a = new Tea();\nTea b = a;\nb.Sugar = 5;\nConsole.WriteLine(a.Sugar);\nConsole.WriteLine(b.Sugar);' + tea, '5\n5'),
      meaning: {
        az: '`new` bir dəfə yazılıb, deməli çay birdir, adı isə ikidir. `b` ilə etdiyin dəyişiklik `a` ilə də görünür.',
        en: '`new` is there only once, so there is one tea with two names. a change made through `b` is visible through `a` too.',
      },
      Picture: OneTea,
    },
    {
      label: { az: 'ikinci `new` yaz', en: 'write a second `new`' },
      mood: 'happy',
      says: { az: 'indi iki stəkandır, dava yoxdur.', en: 'now there are two glasses and no fights.' },
      example: csharp('Tea a = new Tea();\nTea b = new Tea();\nb.Sugar = 5;\nConsole.WriteLine(a.Sugar);\nConsole.WriteLine(b.Sugar);' + tea, '0\n5'),
      meaning: {
        az: 'hər `new` ayrıca obyektdir. `a`-ya heç kim qənd atmayıb, onun `Sugar`-ı 0-dır.',
        en: 'every `new` is a separate object. nobody put sugar into `a`, so its `Sugar` is 0.',
      },
      Picture: TwoGlasses,
    },
    {
      label: { az: '`==` ilə müqayisə et', en: 'compare with `==`' },
      mood: 'smug',
      says: { az: 'ikisi də bir qəndlidir, amma eyni stəkan deyil.', en: 'both have one sugar, but they are not the same glass.' },
      example: csharp('Tea a = new Tea();\nTea b = new Tea();\nTea c = a;\nConsole.WriteLine(a == b);\nConsole.WriteLine(a == c);' + teaWithSugar, 'False\nTrue'),
      meaning: {
        az: 'bizim class-da `==` “içi eynidir?” yox, “eyni obyektdir?” soruşur. `a` və `c` bir stəkana baxır, `b` isə başqasına.',
        en: 'for our class `==` does not ask “do they look the same?” but “is it the same object?”. `a` and `c` look at one glass, `b` at another.',
      },
      Picture: ThreeNames,
    },
  ],
}

const nothing: Part = {
  title: { az: '`null`: ünvan yoxdur', en: '`null`: no address' },
  paragraphs: [
    {
      az: 'reference type olan dəyişən heç bir obyektə baxmaya da bilər. onda dəyəri `null` olur, yəni “heç nə”. `null` 0 deyil, boş mətn də deyil, obyektin yoxluğudur.',
      en: 'a variable of a reference type can also look at no object at all. then its value is `null`, which means “nothing”. `null` is not 0 and not an empty text, it means there is no object.',
    },
    {
      az: '`Tea?` yazanda sual işarəsi “burada `null` ola bilər” deməkdir. təzə project-lərdə sual işarəsi olmayanda compiler `null` görüb xəbərdarlıq (warning) edir, amma proqram işə düşür.',
      en: 'in `Tea?` the question mark says “this can be `null`”. in new projects, when the question mark is missing, the compiler gives a warning if it sees a `null`, but the program still starts.',
    },
    {
      az: '`null`-un field-i və method-u yoxdur. ondan nəsə istəsən, proqram `NullReferenceException` ilə dayanır. C#-da ən çox rast gəlinən xətalardandır.',
      en: '`null` has no fields and no methods. ask it for something, and the program stops with a `NullReferenceException`. it is one of the most common errors in C#.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran itmiş çayı axtarır:', en: 'kamran is looking for a missing tea:' },
  choices: [
    {
      label: { az: 'çay varmı?', en: 'is there a tea?' },
      mood: 'smug',
      says: { az: 'stəkan yoxdur. şübhəli vəziyyətdir.', en: 'no glass here. very suspicious.' },
      example: csharp('Tea? mine = null;\nConsole.WriteLine(mine == null);' + teaWithSugar, 'True'),
      meaning: {
        az: '`== null` ilə obyektin olub-olmadığını təhlükəsiz yoxlayırsan. field-ə toxunmadıq, ona görə xəta da yoxdur.',
        en: '`== null` is the safe way to check if there is an object. we did not touch a field, so there is no error.',
      },
      Picture: NobodyThere,
    },
    {
      label: { az: 'sonra çay ver', en: 'give it a tea later' },
      mood: 'loving',
      says: { az: 'tapıldı! iş bağlandı. içirəm.', en: 'found it! case closed. i am drinking it.' },
      example: csharp('Tea? mine = null;\nmine = new Tea();\nConsole.WriteLine(mine.Sugar);' + teaWithSugar, '1'),
      meaning: {
        az: '`mine` əvvəl heç nəyə baxmırdı, indi təzə obyektə baxır. artıq `mine.Sugar` oxumaq olar.',
        en: '`mine` looked at nothing before, and now it looks at a new object. so `mine.Sugar` can be read.',
      },
      Picture: FoundTea,
    },
    {
      label: { az: 'yoxlamadan iç', en: 'drink without looking' },
      mood: 'shocked',
      says: { az: 'mən detektivəm, bilirəm, orada çay… yox imiş!', en: 'i am a detective, i know there is… no tea!' },
      example: csharp('Tea mine = null!;\nConsole.WriteLine(mine.Sugar);' + teaWithSugar, 'Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.'),
      meaning: {
        az: 'mesajı indi oxuya bilərsən: “reference heç bir instance-a baxmır”. `null!`-dakı `!` compiler-ə “narahat olma, bilirəm” deyib xəbərdarlığı susdurur. kamran kimi etmə.',
        en: 'now you can read this message: the reference does not look at any instance. the `!` in `null!` tells the compiler “relax, i know” and silences its warning. don’t be like kamran.',
      },
      Picture: Crashed,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'class-object', idea: 'class',
    question: { az: '`Cup mine = new Cup();` sətrində class hansıdır, obyekt hansıdır?', en: 'in `Cup mine = new Cup();`, which one is the class and which one is the object?' },
    options: [
      { az: '`Cup` class-dır, `new Cup()` isə obyekt yaradır', en: '`Cup` is the class, and `new Cup()` makes the object' },
      { az: '`mine` class-dır, `Cup` isə onun obyektidir', en: '`mine` is the class, and `Cup` is its object' },
      { az: '`new` class-dır, `mine` isə onun adıdır', en: '`new` is the class, and `mine` is its name' },
      { az: 'soldakı `Cup` obyektdir, sağdakı isə class', en: 'the left `Cup` is the object, the right one the class' },
    ],
    explanation: {
      az: '`Cup` tipin, yəni reseptin adıdır. `new Cup()` ondan bir instance yaradır, `mine` ilə ona çatırsan.',
      en: '`Cup` is the name of the type, the recipe. `new Cup()` makes one instance of it, and you reach it through `mine`.',
    },
  },
  {
    kind: 'choice', id: 'how-many', idea: 'instance',
    question: { az: 'bu üç sətirdən sonra yaddaşda neçə `Cup` obyekti var?', en: 'how many `Cup` objects are in memory after these three lines?' },
    example: { language: 'csharp', code: 'Cup a = new Cup();\nCup b = new Cup();\nCup c = a;' },
    options: [
      { az: '2, çünki `new` iki dəfə yazılıb', en: '2, because `new` is written twice' },
      { az: '3, çünki üç dəyişən var', en: '3, because there are three variables' },
      { az: '1, çünki class birdir', en: '1, because there is one class' },
      { az: '5, çünki `Cup` beş dəfə yazılıb', en: '5, because `Cup` is written five times' },
    ],
    explanation: {
      az: 'obyekti yalnız `new` yaradır. `c` təzə obyekt almır, `a`-nın baxdığı obyektə baxır.',
      en: 'only `new` makes objects. `c` does not get a new one, it looks at the same object as `a`.',
    },
  },
  {
    kind: 'output', id: 'same-cup', idea: 'reference',
    example: csharp('Cup first = new Cup();\nCup second = first;\nfirst.Size = 3;\nsecond.Size = 8;\nConsole.WriteLine(first.Size);' + cup, '8'),
    explanation: {
      az: '`second = first` ünvanı köçürür. fincan birdir, sonuncu yazılan 8 qalır.',
      en: '`second = first` copies the address. there is one cup, and the last value written to it is 8.',
    },
  },
  {
    kind: 'output', id: 'value-copy', idea: 'reference',
    example: run('int first = 3;\nint second = first;\nsecond = second + 5;\nConsole.WriteLine(first);\nConsole.WriteLine(second);'),
    explanation: {
      az: '`int` value type-dır: `second` öz surətini artırır, `first` 3 qalır.',
      en: '`int` is a value type: `second` makes its own copy bigger, and `first` stays 3.',
    },
  },
  {
    kind: 'output', id: 'new-again', idea: 'instance',
    example: csharp('Cup mine = new Cup();\nmine.Size = 4;\nmine = new Cup();\nConsole.WriteLine(mine.Size);' + cup, '0'),
    explanation: {
      az: 'ikinci `new` təzə fincan yaradır və `mine` indi ona baxır. onun `Size`-ına heç kim dəyər verməyib, ona görə 0-dır. 4 köhnə fincanda qaldı.',
      en: 'the second `new` makes a fresh cup, and now `mine` looks at that one. nobody gave its `Size` a value, so it is 0. the 4 stayed in the old cup.',
    },
  },
  {
    kind: 'output', id: 'has-and-does', idea: 'members',
    example: csharp('string guest = "noxud";\nstring loud = guest.ToUpper();\nConsole.WriteLine(guest);\nConsole.WriteLine(loud.Length);', 'noxud\n5'),
    explanation: {
      az: '`ToUpper()` böyük hərfli təzə mətn verir, o, `loud`-a gedir. `guest` dəyişmir. `Length` isə simvolların sayıdır: 5.',
      en: '`ToUpper()` gives a new text in big letters, and that goes into `loud`. `guest` does not change. `Length` is the number of characters: 5.',
    },
  },
  {
    kind: 'choice', id: 'needs-object', idea: 'class',
    question: { az: 'fincan yaradılıb, amma `Cup.Size = 3;` yenə işləmir. niyə?', en: 'there is a cup now, but `Cup.Size = 3;` still does not work. why?' },
    example: { language: 'csharp', code: 'Cup mine = new Cup();\nCup.Size = 3;' + cup },
    options: [
      { az: '`Cup` tipdir, ölçü isə konkret bir fincanın olur', en: '`Cup` is the type, and a size belongs to one real cup' },
      { az: '`Size` `int`-dir, ona nöqtə ilə çatmaq olmaz', en: '`Size` is an `int`, and you can’t reach it with a dot' },
      { az: '`Size`-a class-ın içində əvvəlcə dəyər verilməyib', en: '`Size` did not get a value inside the class first' },
      { az: 'class faylın aşağısında yox, yuxarısında olmalıdır', en: 'the class should be at the top of the file, not below' },
    ],
    explanation: {
      az: 'ölçü `mine` obyektinindir, ona görə `mine.Size = 3;` yazmaq lazımdır.',
      en: 'the size belongs to the object `mine`, so write `mine.Size = 3;`.',
    },
  },
  {
    kind: 'choice', id: 'null-reference', idea: 'null',
    question: { az: 'proqram `NullReferenceException` ilə dayandı. nə baş verib?', en: 'a program stopped with a `NullReferenceException`. what happened?' },
    options: [
      { az: 'heç bir obyektə baxmayan dəyişəndən field və ya method istənilib', en: 'code asked for a field or method of a variable that looks at no object' },
      { az: 'dəyəri 0 olan bir `int` ekrana yazılıb', en: 'code printed an `int` with the value 0' },
      { az: 'iki dəyişən eyni obyektə baxıb onu dəyişib', en: 'two variables looked at the same object and changed it' },
      { az: 'class yazılıb, amma ondan heç vaxt istifadə olunmayıb', en: 'a class was written but never used' },
    ],
    explanation: {
      az: '`null` obyektin yoxluğudur. onun field-i və method-u yoxdur, ona görə proqram orada dayanır.',
      en: '`null` means there is no object. it has no fields and no methods, so the program stops right there.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-class', idea: 'class',
    question: { az: 'class ilə obyekt arasında fərq nədir?', en: 'what is the difference between a class and an object?' },
    options: [
      { az: 'class tipi təsvir edir, obyekt isə ondan yaranan konkret nüsxədir', en: 'a class describes a type, and an object is one real thing made from it' },
      { az: 'obyekt tipi təsvir edir, class isə ondan yaranan konkret nüsxədir', en: 'an object describes a type, and a class is one real thing made from it' },
      { az: 'class ədədlər üçündür, obyekt isə mətnlər və cümlələr üçün', en: 'a class is for numbers, and an object is for words and sentences' },
    ],
    explanation: { az: 'class resept, obyekt isə dəmlənmiş çaydır. bir class-dan çoxlu obyekt yaratmaq olar.', en: 'the class is the recipe, the object is the tea you drink. one class can make many objects.' },
  },
  {
    kind: 'choice', id: 'k-instance', idea: 'instance',
    question: { az: '“bu, `Tea`-nin instance-ıdır” nə deməkdir?', en: 'what does “this is an instance of `Tea`” mean?' },
    options: [
      { az: 'bu, `Tea` class-ından yaranmış bir obyektdir', en: 'it is an object made from the class `Tea`' },
      { az: 'bu, `Tea` class-ının içindəki bir field-dir', en: 'it is a field inside the class `Tea`' },
      { az: 'bu, `Tea` class-ının başqa bir adıdır', en: 'it is another name for the class `Tea`' },
    ],
    explanation: { az: 'instance obyekt deməkdir, üstəgəl onun hansı class-dan olduğunu deyir.', en: 'an instance is an object, and the word also says which class it comes from.' },
  },
  {
    kind: 'choice', id: 'k-value-reference', idea: 'reference',
    question: { az: 'value type ilə reference type arasında fərq nədir?', en: 'what is the difference between a value type and a reference type?' },
    options: [
      { az: 'value type dəyişəni dəyərin özünü, reference type isə obyektin ünvanını saxlayır', en: 'a value type variable holds the value itself, a reference type one holds the address of an object' },
      { az: 'value type dəyişəni obyektin ünvanını, reference type isə dəyərin özünü saxlayır', en: 'a value type variable holds the address of an object, a reference type one holds the value itself' },
      { az: 'value type dəyişəninin dəyəri dəyişmir, reference type dəyişəninin dəyəri isə dəyişə bilir', en: 'the value of a value type variable never changes, the value of a reference type variable can' },
    ],
    explanation: { az: '`int` və `bool` value type-dır, class-lar isə reference type. ona görə `b = a` birində surət, o birində eyni obyektə ikinci ad yaradır.', en: '`int` and `bool` are value types, classes are reference types. so `b = a` makes a copy in one case, and a second name for the same object in the other.' },
  },
  {
    kind: 'choice', id: 'k-equal', idea: 'reference',
    question: { az: 'adi bir class-dan iki `new` ilə iki obyekt yaratdın, field-ləri eynidir. `==` nə verir və niyə?', en: 'you made two objects of a plain class with two `new`, and their fields are the same. what does `==` give, and why?' },
    options: [
      { az: '`false`, çünki bunlar iki ayrı obyektdir', en: '`false`, because they are two separate objects' },
      { az: '`true`, çünki field-lərin dəyərləri eynidir', en: '`true`, because the values of the fields are the same' },
      { az: '`true`, çünki ikisinin də class-ı eynidir', en: '`true`, because both have the same class' },
    ],
    explanation: { az: 'adi class-larda `==` ünvanları müqayisə edir, içindəkiləri yox.', en: 'for plain classes `==` compares the addresses, not what is inside.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'class yeni bir tipin reseptidir, `new` isə o reseptlə əsl obyekt, yəni instance yaradır.',
    en: 'a class is the recipe for a new type, and `new` uses it to make a real object, an instance.',
  },
  opening: {
    cast: { left: 'dolma', behind: 'lale', right: 'noxud' },
    Props: ServedProps,
    shots: [
      { seconds: 1.4, speaker: 'dolma', text: { az: 'çay.', en: 'tea.' }, moods: { dolma: 'sleepy' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'buyur, ən yaxşı çayımız!', en: 'here you are, our finest tea!' }, moods: { noxud: 'smug', dolma: 'sleepy' } },
      { seconds: 1.6, moods: { dolma: 'calm', noxud: 'happy', lale: 'shocked' } },
      { seconds: 1.5, speaker: 'dolma', text: { az: 'quru.', en: 'dry.' }, moods: { dolma: 'sleepy', noxud: 'smug', lale: 'shocked' } },
      { seconds: 2.2, speaker: 'lale', text: { az: 'noxud, bu çay yox, resept idi!', en: 'noxud, that was the recipe, not a tea!' }, moods: { lale: 'furious', noxud: 'shocked', dolma: 'sleepy' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'hə… hələ dəmləmək də lazım imiş.', en: 'oh… so you have to make it first.' }, moods: { noxud: 'smug', dolma: 'loving', lale: 'happy' } },
    ],
  },
  parts: [classAndObject, newInstance, dataAndActions, references, nothing],
  mistakes: [
    {
      title: { az: 'surət aldığını düşünmək', en: 'thinking that you got a copy' },
      wrong: csharp('Tea mine = new Tea();\nTea yours = mine;\nmine.Sugar = 2;\nyours.Sugar = 5;\nConsole.WriteLine(mine.Sugar);' + tea, '5'),
      right: csharp('Tea mine = new Tea();\nTea yours = new Tea();\nmine.Sugar = 2;\nyours.Sugar = 5;\nConsole.WriteLine(mine.Sugar);' + tea, '2'),
      why: {
        az: '`yours = mine` ikinci çay dəmləmir, eyni çaya ikinci ad verir. ayrı obyekt lazımdırsa, ayrı `new` yaz.',
        en: '`yours = mine` does not make a second tea, it gives the same tea a second name. if you need a separate object, write a separate `new`.',
      },
    },
    {
      title: { az: 'class-ı statement-lərdən yuxarıda yazmaq', en: 'writing the class above the statements' },
      wrong: csharp('class Tea\n{\n    public int Sugar;\n}\n\nTea mine = new Tea();\nmine.Sugar = 2;\nConsole.WriteLine(mine.Sugar);', 'error CS8803: Top-level statements must precede namespace and type declarations.'),
      right: csharp('Tea mine = new Tea();\nmine.Sugar = 2;\nConsole.WriteLine(mine.Sugar);' + tea, '2'),
      why: {
        az: 'precede “qabaqda olmaq” deməkdir: eyni faylda əvvəl statement-lər, sonra class-lar gəlir. class-ı ayrıca faylda da saxlamaq olar.',
        en: 'in one file the statements come first and the classes after them. you can also keep the class in a file of its own.',
      },
    },
    {
      title: { az: '`new` sözünü unutmaq', en: 'forgetting the word `new`' },
      wrong: csharp('Tea mine = Tea();\nConsole.WriteLine(mine.Sugar);' + tea, "error CS1955: Non-invocable member 'Tea' cannot be used like a method."),
      right: csharp('Tea mine = new Tea();\nmine.Sugar = 2;\nConsole.WriteLine(mine.Sugar);' + tea, '2'),
      why: {
        az: '`new`-suz `Tea()` C#-a method kimi görünür. Python-da belə yazılır, C#-da isə obyekt üçün `new` lazımdır.',
        en: 'without `new`, `Tea()` looks like a method to C#. Python writes it that way, but C# needs `new` to make an object.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'class reseptdir, obyekt (instance) onunla dəmlənən çay', en: 'a class is the recipe, an object (an instance) is the tea made from it' },
      { az: 'hər `new` bir təzə obyekt yaradır, hərəsinin öz field-ləri var', en: 'every `new` makes one new object, and each has its own fields' },
      { az: 'nöqtə içinə girir: `mine.Sugar` məlumat, `mine.AddSugar()` hərəkət', en: 'the dot goes inside: `mine.Sugar` is data, `mine.AddSugar()` is an action' },
      { az: 'value type (`int`, `double`, `decimal`, `bool`, `char`): `b = a` surət çıxarır', en: 'value types (`int`, `double`, `decimal`, `bool`, `char`): `b = a` makes a copy' },
      { az: 'reference type (class-lar, `string`): `b = a` eyni obyektə ikinci ad verir', en: 'reference types (classes, `string`): `b = a` gives the same object a second name' },
      { az: '`null` obyekt yoxdur deməkdir, ondan nəsə istəmək `NullReferenceException` verir', en: '`null` means there is no object, and asking it for something gives a `NullReferenceException`' },
    ],
  },
  game: {
    kind: 'order',
    task: { az: 'sətirləri elə düz ki, proqram `2` yazsın.', en: 'put the lines in order so that the program prints `2`.' },
    lines: ['Tea mine = new Tea();', 'mine.Sugar = 2;', 'Console.WriteLine(mine.Sugar);', 'class Tea', '{', '    public int Sugar;', '}'],
    explanation: {
      az: 'əvvəl `new` ilə çay yaranır, sonra qənd atılır, sonra oxunur. resept, yəni class isə faylda bütün statement-lərdən aşağıda durur.',
      en: 'first `new` makes the tea, then it gets its sugar, then we read it. the recipe, the class, stands below all the statements in the file.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: classes, structs and records', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/classes' },
    { title: 'Microsoft Learn: reference types', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/reference-types' },
    { title: 'Microsoft Learn: value types', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/value-types' },
    { title: 'Microsoft Learn: null', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/null' },
  ],
}
