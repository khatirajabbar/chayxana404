import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  Allowed, FullTable, HoleInTheRule, LemonadeProps, LockedAnyway, LockedLid, NoHandInside, NotEvenBorn, NumberStays, OnlyLook,
  OpenLid, OtherInside, Refused, SilentlyDropped, TapLowersIt, ThroughTheTap, WipedClean, WithFieldWord,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const handInside = (field: string) =>
  `Samovar samo = new Samovar();\nsamo.water = -5;\nConsole.WriteLine(samo.water);\n\nclass Samovar\n{\n    ${field}\n}`

const accessModifiers: Part = {
  title: { az: '`public` və `private`: kim toxuna bilər?', en: '`public` and `private`: who may touch it?' },
  paragraphs: [
    {
      az: 'kənardan hər şeyə toxunmaq olursa, kimsə bir gün səhv dəyər yazacaq və onu kimin yazdığını tapmaq çətin olacaq. encapsulation bunun qabağını alır: obyekt içini gizlədir, kənara isə yalnız lazım olan qapıları açır.',
      en: 'if everything can be touched from outside, one day somebody writes a wrong value, and it will be hard to find out who. encapsulation prevents that: an object hides its inside and only opens the doors that others need.',
    },
    {
      az: 'kimin toxuna biləcəyini access modifier deyir. `public`: hamı. `private`: yalnız həmin class-ın öz kodu. field-in və ya method-un qabağında heç nə yazmasan, o, `private` olur.',
      en: 'an access modifier says who may touch something. `public`: everybody. `private`: only the code of that same class. if you write nothing in front of a field or a method, it is `private`.',
    },
    {
      az: 'başqaları da var. `internal` eyni project-in içində görünür, `protected` isə törəmə class-lara da açıqdır, onu inheritance dərsində görəcəksən.',
      en: 'there are others too. `internal` can be seen inside the same project, and `protected` is also open to derived classes. you will meet that one in the lesson “inheritance”.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud əlini samovarın içinə salır:', en: 'noxud puts a hoof into the samovar:' },
  choices: [
    {
      label: same('`public`'),
      mood: 'happy',
      says: { az: 'qapaq açıqdır! suyu mənfi beş etdim.', en: 'the lid is open! i made the water minus five.' },
      example: csharp(handInside('public int water = 2;'), '-5'),
      meaning: {
        az: 'field hamıya açıqdır, ona görə hər kod ora hər şey yaza bilər, mənası olmayan ədədi də.',
        en: 'the field is open to everybody, so any code can write anything into it, even a number that makes no sense.',
      },
      Picture: OpenLid,
    },
    {
      label: same('`private`'),
      mood: 'shocked',
      says: { az: 'qıfıl vurublar! kim mənə güvənmir?!', en: 'they put a lock on it! who doesn’t trust me?!' },
      example: csharp(handInside('private int water = 2;'), "error CS0122: 'Samovar.water' is inaccessible due to its protection level"),
      meaning: {
        az: '“inaccessible” çatılmaz deməkdir. compiler `water`-i class-dan kənarda oxumağa da qoymur, dəyişməyə də.',
        en: '“inaccessible” means that you can’t get to it. outside the class, the compiler lets you neither read `water` nor change it.',
      },
      Picture: LockedLid,
    },
    {
      label: { az: 'heç nə yazma', en: 'write nothing' },
      mood: 'smug',
      says: { az: 'qıfıldan söz yoxdur, deməli açıqdır… açıq deyilmiş.', en: 'no word about a lock, so it’s open… it’s not.' },
      example: csharp(handInside('int water = 2;'), "error CS0122: 'Samovar.water' is inaccessible due to its protection level"),
      meaning: {
        az: 'səhv eynidir: qabağında heç nə yazılmayan üzv `private`-dir. açıq olmalıdırsa, `public` yazmaq lazımdır.',
        en: 'the same error: the members of a class are `private` by default. if something should be open, you have to write `public`.',
      },
      Picture: LockedAnyway,
    },
    {
      label: { az: 'krandan istifadə et', en: 'use the tap' },
      mood: 'calm',
      says: { az: 'yaxşı, yaxşı. kranı çevirdim. razısız?', en: 'fine, fine. i turned the tap. happy now?' },
      example: csharp('Samovar samo = new Samovar();\nsamo.Pour();\nConsole.WriteLine(samo.WaterLeft());\n\nclass Samovar\n{\n    private int water = 2;\n    public void Pour() { water -= 1; }\n    public int WaterLeft() { return water; }\n}', '1'),
      meaning: {
        az: '`water` yenə `private`-dir, amma `Pour` və `WaterLeft` eyni class-ın kodudur, onlar içəri baxa bilir. biz isə yalnız `public` method-ları çağırırıq.',
        en: '`water` is still `private`, but `Pour` and `WaterLeft` are code of the same class, so they can look inside. we only call the `public` methods.',
      },
      Picture: ThroughTheTap,
    },
  ],
}

const guardedTea = (sugar: number, check: string) =>
  `Tea mine = new Tea();\nmine.Sugar = ${sugar};\nConsole.WriteLine(mine.Sugar);\n\nclass Tea\n{\n    private int sugar;\n    public int Sugar\n    {\n        get { return sugar; }\n        set\n        {\n${check}\n        }\n    }\n}`
const throwing = '            if (value < 0 || value > 5)\n            {\n                throw new Exception("0 to 5");\n            }\n            sugar = value;'
const silent = '            if (value >= 0 && value <= 5)\n            {\n                sugar = value;\n            }'

const validation: Part = {
  title: { az: '`set`-in içində qayda', en: 'a rule inside `set`' },
  paragraphs: [
    {
      az: '`{ get; set; }` hər dəyəri buraxır. qayda lazımdırsa, dəyəri `private` field-də saxlayıb `get` və `set`-in içini özün yazırsan. `set`-ə göndərilən dəyər içəridə `value` adlanır.',
      en: '`{ get; set; }` lets every value through. when you need a rule, you keep the value in a `private` field and write the inside of `get` and `set` yourself. the value that somebody sends to `set` is called `value` in there.',
    },
    {
      az: 'dəyəri yazmazdan əvvəl yoxlamağa validation deyilir. pis dəyər gələndə `throw` etmək ən aydın yoldur: səhv olduğu yerdə görünür. kənardakı kod üçün heç nə dəyişmir, orada yenə `mine.Sugar = 3;` yazılır.',
      en: 'checking a value before you store it is called validation. for a bad value, `throw` is the clearest answer: the mistake shows up right where it was made. nothing changes for the code outside, it still says `mine.Sugar = 3;`.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgizin qaydası: 0-dan 5-ə qədər qənd. nə istəyək?', en: 'the rule of nərgiz: 0 to 5 sugars. what shall we ask for?' },
  choices: [
    {
      label: same('`Sugar = 3`'),
      mood: 'happy',
      says: { az: 'üç olar. buyur.', en: 'three is fine. there you go.' },
      example: csharp(guardedTea(3, throwing), '3'),
      meaning: {
        az: '`value` 3-dür, şərt `false` oldu, `throw` işləmədi və `sugar = value` dəyəri yazdı.',
        en: '`value` is 3, the condition was `false`, `throw` did not run, and `sugar = value` stored it.',
      },
      Picture: Allowed,
    },
    {
      label: same('`Sugar = 50`'),
      mood: 'furious',
      says: { az: 'əlli?! bu, çay deyil, mürəbbədir!', en: 'fifty?! that’s not tea, that’s jam!' },
      example: csharp(guardedTea(50, throwing), 'Unhandled exception. System.Exception: 0 to 5'),
      meaning: {
        az: '`set` pis dəyəri field-ə çatmamış dayandırdı. bu proqramda `catch` yoxdur, ona görə proqram da dayandı.',
        en: '`set` stopped the bad value before it reached the field. there is no `catch` in this program, so the program stopped too.',
      },
      Picture: Refused,
    },
    {
      label: { az: '50, amma səssizcə', en: '50, but silently' },
      mood: 'smug',
      says: { az: 'əlli dedin? eşitmədim. heç nə qoymadım.', en: 'fifty? didn’t hear that. i put in nothing.' },
      example: csharp(guardedTea(50, silent), '0'),
      meaning: {
        az: 'obyekt qorundu, amma yazan adam 50-nin qəbul olunmadığını bilmir. field 0 qalıb və bunun izi yoxdur. ona görə `throw` adətən daha yaxşıdır.',
        en: 'the object is safe, but whoever wrote the line does not know that the 50 was refused. the field is still 0, without a trace. that is why `throw` is usually better.',
      },
      Picture: SilentlyDropped,
    },
    {
      label: { az: 'qısa yol: `field`', en: 'the short way: `field`' },
      mood: 'calm',
      says: { az: 'dəftəri özüm açmıram, compiler açır.', en: 'i don’t open the notebook, the compiler does.' },
      example: csharp('Tea mine = new Tea();\nmine.Sugar = 4;\nConsole.WriteLine(mine.Sugar);\n\nclass Tea\n{\n    public int Sugar\n    {\n        get;\n        set\n        {\n            if (value < 0)\n            {\n                throw new Exception("too few");\n            }\n            field = value;\n        }\n    }\n}', '4'),
      meaning: {
        az: '`field` C# 14-də gələn sözdür: compiler-in özünün düzəltdiyi gizli field deməkdir. `private int sugar` yazmağa ehtiyac qalmır. köhnə project-lərdə isə uzun yazılışı görəcəksən.',
        en: '`field` is a word that came with C# 14: it means the hidden field that the compiler makes. you don’t have to write `private int sugar` anymore. in older projects you will see the long form.',
      },
      Picture: WithFieldWord,
    },
  ],
}

const usingSamo = 'Samovar samo = new Samovar();\nsamo.Pour();\nConsole.WriteLine(samo.Water);'
const samovar = '\n\nclass Samovar\n{\n    public int Water { get; private set; } = 2;\n    public void Pour()\n    {\n        if (Water > 0)\n        {\n            Water -= 1;\n        }\n    }\n}'

const privateSet: Part = {
  title: { az: '`private set`: baxmaq hamıya, dəyişmək özümə', en: '`private set`: everyone may look, only i may change' },
  paragraphs: [
    {
      az: 'çox vaxt kənardakılara dəyəri oxumaq lazımdır, yazmaq isə yox. `{ get; private set; }` bunu bir sətirdə deyir: `get` hamıya açıqdır, `set` yalnız class-ın öz kodu üçün.',
      en: 'often the outside needs to read a value but not to write it. `{ get; private set; }` says that in one line: `get` is open to everybody, `set` only to the code of the class itself.',
    },
    {
      az: 'dəyişiklik isə adı olan method-la edilir: `Pour()`, `Pay(5)`, `Fill()`. belədə kənardakı kod “suyu 1 azalt” yox, “çay süz” deyir, qaydaları obyekt özü tətbiq edir.',
      en: 'changes are made by methods with a name: `Pour()`, `Pay(5)`, `Fill()`. then the code outside does not say “make the water 1 less” but “pour a tea”, and the object itself takes care of the rules.',
    },
    {
      az: 'daha bir xeyri də var: içəridə hər şeyi dəyişə bilərsən, `public` qapılar eyni qaldıqca kənardakı kodun xəbəri olmur.',
      en: 'and there is one more advantage: you can change everything inside, and as long as the `public` doors stay the same, the code outside never notices.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samonun suyunu necə dəyişək?', en: 'how do we change samo’s water?' },
  choices: [
    {
      label: same('`samo.Pour()`'),
      mood: 'happy',
      says: { az: 'kran bunun üçündür. buyur.', en: 'that is what the tap is for. there you go.' },
      example: csharp(usingSamo + samovar, '1'),
      meaning: {
        az: '`Water`-i `Pour` dəyişdi, o isə class-ın içindədir. biz yalnız nəticəni oxuduq.',
        en: 'it was `Pour` that changed `Water`, and `Pour` is inside the class. we only read the result.',
      },
      Picture: TapLowersIt,
    },
    {
      label: same('`samo.Water = 100`'),
      mood: 'furious',
      says: { az: 'qapağımdan əl çək!', en: 'hands off my lid!' },
      example: csharp('Samovar samo = new Samovar();\nsamo.Water = 100;\nConsole.WriteLine(samo.Water);' + samovar, "error CS0272: The property or indexer 'Samovar.Water' cannot be used in this context because the set accessor is inaccessible"),
      meaning: {
        az: '“set accessor is inaccessible”: `set` var, amma kənardan ona çatmaq olmur. oxumaq isə olar.',
        en: '“the set accessor is inaccessible”: there is a `set`, but you can’t get to it from outside. reading is still fine.',
      },
      Picture: NoHandInside,
    },
    {
      label: { az: 'içini dəyiş', en: 'change the inside' },
      mood: 'smug',
      says: { az: 'indi millilitrlə sayıram. heç kim bilmir.', en: 'i count in millilitres now. nobody knows.' },
      example: csharp(usingSamo + '\n\nclass Samovar\n{\n    private int ml = 400;\n    public int Water => ml / 200;\n    public void Pour()\n    {\n        if (ml >= 200)\n        {\n            ml -= 200;\n        }\n    }\n}', '1'),
      meaning: {
        az: 'class tamam başqa cür yazılıb: indi stəkanı yox, millilitri saxlayır. yuxarıdakı üç sətir isə bir hərf də dəyişmədi və eyni cavabı verdi.',
        en: 'the class is written in a completely different way: it stores millilitres now, not glasses. but the three lines at the top did not change by a single letter, and the answer is the same.',
      },
      Picture: OtherInside,
    },
  ],
}

const table = '\n\nclass Table\n{\n    public int Taken { get; private set; }\n    public void Seat(int guests)\n    {\n        if (Taken + guests <= 4)\n        {\n            Taken += guests;\n        }\n    }\n}'

const invariants: Part = {
  title: { az: 'invariant: heç vaxt pozulmayan qayda', en: 'an invariant: the rule that never breaks' },
  paragraphs: [
    {
      az: 'dörd stullu masada 0-dan az və ya 4-dən çox adam otura bilməz. obyektin heç vaxt pozulmamalı olan belə qaydasına invariant deyilir. encapsulation-un əsas məqsədi onu qorumaqdır.',
      en: 'at a table with four chairs there can never be fewer than 0 or more than 4 people. a rule of an object that must always stay true is called an invariant. protecting it is the main point of encapsulation.',
    },
    {
      az: 'bunun üçün dəyəri dəyişən hər qapı qaydanı yoxlamalıdır: hər `set`, hər method, constructor da. bircə qapı unudulsa, səhv dəyər oradan girir. yoxlayanda soruş: ən qəribə argument gəlsə, nə olar?',
      en: 'for that, every door that changes the value has to check the rule: every `set`, every method, and the constructor too. forget a single door, and that is where the wrong value gets in. when you check, ask yourself: what happens with the strangest argument?',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalənin masasında dörd stul var. kim gəlir?', en: 'lalə’s table has four chairs. who is coming?' },
  choices: [
    {
      label: { az: '3 nəfər, sonra yenə 3', en: '3 people, then 3 more' },
      mood: 'calm',
      says: { az: 'birinci üçü otursun, o biriləri gözləsin.', en: 'the first three may sit, the others have to wait.' },
      example: csharp('Table table = new Table();\ntable.Seat(3);\ntable.Seat(3);\nConsole.WriteLine(table.Taken);' + table, '3'),
      meaning: {
        az: 'ikinci dəfə `3 + 3 <= 4` `false` oldu və `Taken` dəyişmədi. qayda pozulmadı.',
        en: 'the second time, `3 + 3 <= 4` was `false`, and `Taken` did not change. the rule holds.',
      },
      Picture: FullTable,
    },
    {
      label: { az: 'mənfi 10 nəfər', en: 'minus 10 people' },
      mood: 'shocked',
      says: { az: 'mənfi on nəfər oturdu?! onları görən var?', en: 'minus ten people sat down?! can anyone see them?' },
      example: csharp('Table table = new Table();\ntable.Seat(-10);\nConsole.WriteLine(table.Taken);' + table, '-10'),
      meaning: {
        az: '`0 + -10 <= 4` doğrudur, ona görə method razılaşdı. yuxarı sərhədi yoxlamışıq, aşağını isə yox. `guests < 1` olanda `throw` etmək lazımdır.',
        en: '`0 + -10 <= 4` is true, so the method agreed. we checked the upper limit but not the lower one. it should `throw` when `guests < 1`.',
      },
      Picture: HoleInTheRule,
    },
    {
      label: { az: 'elə yarananda 9 nəfər', en: '9 people from the start' },
      mood: 'furious',
      says: { az: 'dörd stula doqquz nəfər? belə masa yoxdur!', en: 'nine people on four chairs? no such table!' },
      example: csharp('Table table = new Table(9);\nConsole.WriteLine(table.Taken);\n\nclass Table\n{\n    public int Taken { get; private set; }\n    public Table(int guests)\n    {\n        if (guests < 0 || guests > 4)\n        {\n            throw new Exception("0 to 4");\n        }\n        Taken = guests;\n    }\n}', 'Unhandled exception. System.Exception: 0 to 4'),
      meaning: {
        az: 'constructor da qapıdır. o, `throw` edəndə obyekt heç yaranmır, ona görə səhv vəziyyətdə bir masa da ola bilməz.',
        en: 'the constructor is a door too. when it throws, the object is never made, so there can’t be a table in a wrong state.',
      },
      Picture: NotEvenBorn,
    },
  ],
}

const caseClass = (members: string) => `\n\nclass Case\n{\n${members}\n}`

const readOnly: Part = {
  title: { az: 'read-only: bir dəfə yaz, sonra yalnız oxu', en: 'read-only: write once, then only read' },
  paragraphs: [
    {
      az: 'bəzi dəyərlər obyekt yaranandan sonra heç dəyişməməlidir, class-ın öz kodu ilə də. property üçün `{ get; }`, field üçün `readonly` yazılır. dəyər ya yazıldığı sətirdə, ya da constructor-da verilir.',
      en: 'some values should never change after the object is made, not even by the code of the class. for a property you write `{ get; }`, for a field `readonly`. the value is given either in the line itself or in the constructor.',
    },
    {
      az: 'diqqət: siyahı kimi reference type-larda qorunan ünvandır, içindəkilər yox. başqa siyahı qoymaq olmur, amma `Add` və `Clear` işləyir. içini də qorumaq üçün siyahını `private` saxla, kənara `IReadOnlyList<string>` kimi göstər: orada yalnız oxumaq var.',
      en: 'watch out: for reference types like a list, the address is protected, not what is inside. you can’t put another list there, but `Add` and `Clear` still work. to protect the inside too, keep the list `private` and show it to others as an `IReadOnlyList<string>`: that one can only be read.',
    },
  ],
  who: 'kamran',
  tryIt: { az: '7 nömrəli iş: qəndi kim yeyib? sübutları qoruyaq:', en: 'case number 7: who ate the sugar? let’s protect the evidence:' },
  choices: [
    {
      label: same('`Number { get; }`'),
      mood: 'smug',
      says: { az: 'işin nömrəsini mən də dəyişə bilmirəm.', en: 'not even i can change the number of a case.' },
      example: csharp('Case sugar = new Case(7);\nsugar.Renumber();' + caseClass('    public int Number { get; }\n    public Case(int number)\n    {\n        Number = number;\n    }\n    public void Renumber()\n    {\n        Number += 1;\n    }'), "error CS0200: Property or indexer 'Case.Number' cannot be assigned to -- it is read only"),
      meaning: {
        az: 'constructor yaza bildi, `Renumber` isə yox, halbuki o da class-ın içindədir. `private set` olsaydı, `Renumber` işləyərdi.',
        en: 'the constructor could write it, but `Renumber` could not, although it is inside the class too. with `private set`, `Renumber` would work.',
      },
      Picture: NumberStays,
    },
    {
      label: same('`Clues.Clear()`'),
      mood: 'crying',
      says: { az: 'qovluq yerindədir, içi isə boşdur…', en: 'the folder is still here, but it’s empty…' },
      example: csharp('Case sugar = new Case();\nsugar.Clues.Add("hoof");\nsugar.Clues.Clear();\nConsole.WriteLine(sugar.Clues.Count);' + caseClass('    public List<string> Clues { get; }\n        = new List<string>();'), '0'),
      meaning: {
        az: '`{ get; }` yalnız başqa siyahı qoymağa imkan vermir. siyahının özünü isə kimin əlinə keçsə, boşalda bilər.',
        en: '`{ get; }` only stops you from putting another list there. the list itself can be emptied by anyone who gets hold of it.',
      },
      Picture: WipedClean,
    },
    {
      label: same('`IReadOnlyList`'),
      mood: 'happy',
      says: { az: 'şüşənin arxasındadır. baxın, amma toxunmayın!', en: 'it’s behind glass. look, but don’t touch!' },
      example: csharp('Case sugar = new Case();\nsugar.Find("hoof");\nsugar.Find("crumbs");\nforeach (string clue in sugar.Clues)\n{\n    Console.WriteLine(clue);\n}' + caseClass('    private readonly List<string> clues = [];\n    public IReadOnlyList<string> Clues => clues;\n    public void Find(string clue)\n    {\n        clues.Add(clue);\n    }'), 'hoof\ncrumbs'),
      meaning: {
        az: 'siyahıya yalnız `Find` əlavə edir. kənarda `sugar.Clues.Add(…)` yazsan, compiler səhv göstərər: `IReadOnlyList`-də `Add` yoxdur. `[]` isə boş siyahının qısa yazılışıdır.',
        en: 'only `Find` adds to the list. write `sugar.Clues.Add(…)` outside, and the compiler shows an error: an `IReadOnlyList` has no `Add`. `[]` is the short way to write an empty list.',
      },
      Picture: OnlyLook,
    },
  ],
}

const till = '\n\nclass Till\n{\n    public int Money { get; private set; }\n    public void Pay(int price)\n    {\n        Money += price;\n    }\n}'

const quiz: Question[] = [
  {
    kind: 'choice', id: 'from-outside', idea: 'modifiers',
    question: { az: '`Cup mine = new Cup();` yazılıb. class-dan kənarda hansı sətir işləyir?', en: 'we have `Cup mine = new Cup();`. which line works outside the class?' },
    example: { language: 'csharp', code: 'class Cup\n{\n    private int size = 3;\n    int cracks = 1;\n    public int Size\n    {\n        get { return size; }\n    }\n}' },
    options: [same('`Console.WriteLine(mine.Size);`'), same('`Console.WriteLine(mine.size);`'), same('`Console.WriteLine(mine.cracks);`'), same('`mine.Size = 4;`')],
    explanation: {
      az: '`size` `private`-dir. `cracks`-in qabağında söz yoxdur, deməli o da `private`-dir. `Size`-ın yalnız `get`-i var: oxumaq olar, yazmaq olmaz.',
      en: '`size` is `private`. `cracks` has no word in front, so it is `private` too. `Size` only has a `get`: you can read it but not write it.',
    },
  },
  {
    kind: 'output', id: 'keeps-price', idea: 'validation',
    example: csharp('Cake cake = new Cake();\ncake.Price = 8;\ncake.Price = -2;\nConsole.WriteLine(cake.Price);\n\nclass Cake\n{\n    private int price;\n    public int Price\n    {\n        get { return price; }\n        set\n        {\n            if (value > 0)\n            {\n                price = value;\n            }\n        }\n    }\n}', '8'),
    explanation: {
      az: '-2 gələndə şərt `false` olur və `price` köhnə dəyərində, 8-də qalır. `set` burada səssiz imtina edir.',
      en: 'for -2 the condition is `false`, and `price` keeps its old value, 8. this `set` refuses silently.',
    },
  },
  {
    kind: 'choice', id: 'what-is-value', idea: 'validation',
    question: { az: '`cake.Price = 12;` işləyəndə `set`-in içindəki `value` nədir?', en: 'when `cake.Price = 12;` runs, what is `value` inside `set`?' },
    options: [
      { az: 'təzə göndərilən dəyər: 12', en: 'the new value that was sent: 12' },
      { az: '`price` field-inin köhnə dəyəri', en: 'the old value of the field `price`' },
      { az: 'özün yaratmalı olduğun bir dəyişən', en: 'a variable you have to make yourself' },
      { az: 'həmişə 0, çünki dəyər verilməyib', en: 'always 0, because it got no value' },
    ],
    explanation: {
      az: '`value`-nu yaratmaq lazım deyil, o, `=`-in sağındakı dəyərdir. field-ə isə sən yazmasan, düşmür.',
      en: 'you don’t have to make `value`, it is what stands to the right of the `=`. but it only gets into the field if you put it there.',
    },
  },
  {
    kind: 'output', id: 'till-total', idea: 'private-set',
    example: csharp('Till till = new Till();\ntill.Pay(5);\ntill.Pay(3);\nConsole.WriteLine(till.Money);' + till, '8'),
    explanation: {
      az: '`private set` oxumağa mane olmur, `Pay` isə class-ın içindədir və yaza bilir: `5 + 3`.',
      en: '`private set` does not stop you from reading, and `Pay` is inside the class and can write: `5 + 3`.',
    },
  },
  {
    kind: 'choice', id: 'hole-in-box', idea: 'invariant',
    question: { az: 'qutudakı tortların sayı heç vaxt mənfi olmamalıdır. hansı çağırış qaydanı poza bilər?', en: 'the number of cakes in the box must never be negative. which call can break that rule?' },
    example: { language: 'csharp', code: 'class Box\n{\n    public int Cakes { get; private set; }\n    public void Add(int more)\n    {\n        Cakes += more;\n    }\n    public void TakeOne()\n    {\n        if (Cakes > 0) { Cakes -= 1; }\n    }\n}' },
    options: [
      same('`box.Add(-3);`'),
      { az: '`box.TakeOne();` boş qutuda', en: '`box.TakeOne();` on an empty box' },
      { az: '`box.Cakes = -3;` kənardan', en: '`box.Cakes = -3;` from outside' },
      { az: 'heç biri, `private set` hər şeyi qoruyur', en: 'none, `private set` protects everything' },
    ],
    explanation: {
      az: '`TakeOne` yoxlayır, kənardan yazmağa compiler qoymur. `Add` isə mənfi ədədi də qəbul edir. `private set` yalnız qapıların sayını azaldır, qaydanı isə method yoxlamalıdır.',
      en: '`TakeOne` checks, and the compiler stops you from writing from outside. but `Add` takes negative numbers too. `private set` only leaves fewer doors, and checking the rule is still the job of the methods.',
    },
  },
  {
    kind: 'output', id: 'shared-guests', idea: 'read-only',
    example: csharp('Party party = new Party();\nparty.Guests.Add("samo");\nparty.Guests.Add("dolma");\nConsole.WriteLine(party.Guests.Count);\n\nclass Party\n{\n    public List<string> Guests { get; }\n        = new List<string> { "kamran" };\n}', '3'),
    explanation: {
      az: '`{ get; }` siyahını başqası ilə əvəz etməyə qoymur, amma `Add`-ə mane olmur. bir ad var idi, iki də gəldi.',
      en: '`{ get; }` does not let you swap the list for another one, but it does not stop `Add`. there was one name, and two more came.',
    },
  },
  {
    kind: 'choice', id: 'private-set-or-get', idea: 'read-only',
    question: { az: '`{ get; }` ilə `{ get; private set; }` arasında fərq nədir?', en: 'what is the difference between `{ get; }` and `{ get; private set; }`?' },
    options: [
      { az: 'ikincini class-ın öz method-ları da dəyişə bilir', en: 'the second one can also be changed by the methods of the class' },
      { az: 'ikincini kənardakı kod da dəyişə bilir', en: 'the second one can also be changed by the code outside' },
      { az: 'ikincini kənardan oxumaq olmur, birincini olur', en: 'the second one can’t be read from outside, the first one can' },
      { az: 'fərq yoxdur, ikinci köhnə yazılışdır', en: 'there is none, the second one is the old way to write it' },
    ],
    explanation: {
      az: 'kənardan ikisi də yalnız oxunur. `{ get; }` constructor-dan sonra heç dəyişmir, `private set` isə method-lara açıqdır.',
      en: 'from outside, both can only be read. `{ get; }` never changes after the constructor, while `private set` is open to the methods.',
    },
  },
  {
    kind: 'choice', id: 'change-inside', idea: 'private-set',
    question: { az: '`private` field-in adını və tipini dəyişdin, `public` hissə eyni qaldı. class-ı işlədən kodda nə dəyişməlidir?', en: 'you changed the name and type of a `private` field, and the `public` part stayed the same. what has to change in the code that uses the class?' },
    options: [
      { az: 'heç nə, o kod field-i heç görmürdü', en: 'nothing, that code never saw the field' },
      { az: 'field-in adı keçən hər sətir', en: 'every line that mentions the field' },
      { az: 'class-ın bütün `new` sətirləri', en: 'all the lines with `new` for this class' },
      { az: 'yalnız dəyəri oxuyan sətirlər', en: 'only the lines that read the value' },
    ],
    explanation: {
      az: 'samovar millilitrlə saymağa başlayanda da belə oldu: kənardakı üç sətir dəyişmədi.',
      en: 'the same happened when the samovar began to count in millilitres: the three lines outside did not change.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-encapsulation', idea: 'modifiers',
    question: { az: 'encapsulation nədir və nəyə lazımdır?', en: 'what is encapsulation, and what is it for?' },
    options: [
      { az: 'obyekt içini gizlədir ki, dəyərləri yalnız yoxlanan yolla dəyişsin', en: 'an object hides its inside, so its values only change in checked ways' },
      { az: 'obyekt içini açır ki, hər kod dəyərləri rahat dəyişə bilsin', en: 'an object opens its inside, so any code can change its values easily' },
      { az: 'class başqa class-ın üzvlərini alır ki, kod təkrarlanmasın', en: 'a class gets the members of another one, so no code is repeated' },
    ],
    explanation: {
      az: 'başqa class-ın üzvlərini almaq inheritance-dır. encapsulation-da iki alət var: `private` və yoxlayan `public` qapılar.',
      en: 'getting the members of another class is inheritance. encapsulation has two tools: `private`, and `public` doors that check.',
    },
  },
  {
    kind: 'choice', id: 'k-public-field', idea: 'validation',
    question: { az: 'hələ heç bir qayda yoxdursa, niyə `public int Sugar;` yox, `{ get; set; }` yazırıq?', en: 'why write a `{ get; set; }` property and not `public int Sugar;`, if there is no rule yet?' },
    options: [
      { az: 'sonra `set`-ə qayda yazarsan, işlədən kod eyni qalar', en: 'you can add a rule to `set` later, and the code that uses it stays the same' },
      { az: 'property mənfi ədədləri heç bir qayda yazmadan özü rədd edir', en: 'a property refuses negative numbers by itself, without any rule' },
      { az: 'property-ni kənardan görmək olmur, ona görə daha etibarlıdır', en: 'a property can’t be seen from outside, so it is safer' },
    ],
    explanation: {
      az: '`{ get; set; }` özü heç nə yoxlamır. amma `mine.Sugar = 3;` yazılışı qayda gələndən sonra da dəyişmir.',
      en: '`{ get; set; }` checks nothing by itself. but the line `mine.Sugar = 3;` stays the same even after a rule is added.',
    },
  },
  {
    kind: 'choice', id: 'k-invariant', idea: 'invariant',
    question: { az: 'invariant nədir? misal da de.', en: 'what is an invariant? give an example too.' },
    options: [
      { az: 'obyektin heç vaxt pozulmayan qaydası: masada 4-dən çox adam olmur', en: 'a rule of an object that always holds: never more than 4 at the table' },
      { az: 'obyektin heç vaxt dəyişməyən field-i: masanın nömrəsi həmişə 7-dir', en: 'a field of an object that never changes: the table is always number 7' },
      { az: 'obyektin hər çağırışda başqa cavab verən method-u: masa növbə ilə boşalır', en: 'a method of an object that answers differently each time: tables take turns' },
    ],
    explanation: {
      az: 'dəyər dəyişə bilər: 0, 3, 4. dəyişməyən qaydanın özüdür. onu hər `set`, method və constructor qorumalıdır.',
      en: 'the value may change: 0, 3, 4. what stays is the rule. every `set`, method and constructor has to protect it.',
    },
  },
  {
    kind: 'choice', id: 'k-readonly-list', idea: 'read-only',
    question: { az: '`readonly` siyahıya element əlavə etmək olurmu? niyə?', en: 'can you add an element to a `readonly` list? why?' },
    options: [
      { az: 'hə, `readonly` ünvanı qoruyur, siyahının içini yox', en: 'yes, `readonly` protects the address, not the inside of the list' },
      { az: 'yox, `readonly` siyahını tam dondurur, `Add` xəta verir', en: 'no, `readonly` freezes the whole list, and `Add` gives an error' },
      { az: 'hə, amma yalnız siyahı constructor-da hələ boş olanda', en: 'yes, but only while the list is still empty in the constructor' },
    ],
    explanation: {
      az: 'dəyişəndə siyahının özü yox, ünvanı durur. içi də qorunmalıdırsa, kənara `IReadOnlyList` göstər.',
      en: 'the variable holds the address of the list, not the list itself. if the inside needs protection too, show an `IReadOnlyList` to the outside.',
    },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'encapsulation obyektin içini `private` ilə bağlayır və yalnız qaydaları yoxlayan `public` qapıları açıq qoyur.',
    en: 'encapsulation closes the inside of an object with `private`, and only leaves open the `public` doors that check the rules.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'kamran', right: 'samo' },
    Props: LemonadeProps,
    shots: [
      { seconds: 1.9, speaker: 'noxud', text: { az: 'kranı kim gözləsin? qapağını açdım!', en: 'who has time for the tap? i opened the lid!' }, moods: { noxud: 'happy', samo: 'sleepy' } },
      { seconds: 1.5, speaker: 'samo', text: { az: 'əlini içimdən çıxar!', en: 'get your hoof out of me!' }, moods: { samo: 'shocked', noxud: 'smug', kamran: 'shocked' } },
      { seconds: 1.9, speaker: 'noxud', text: { az: 'içinə bir az limonad da tökdüm.', en: 'i also poured in some lemonade.' }, moods: { noxud: 'smug', samo: 'shocked', kamran: 'shocked' } },
      { seconds: 1.9, speaker: 'samo', text: { az: 'mən… niyə… fışıldayıram?', en: 'why… am i… fizzing?' }, moods: { samo: 'crying', noxud: 'happy', kamran: 'shocked' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'qazlı çay. bu artıq cinayətdir.', en: 'sparkling tea. now that is a crime.' }, moods: { kamran: 'smug', samo: 'crying', noxud: 'shocked' } },
      { seconds: 2, speaker: 'samo', text: { az: 'qapağa qıfıl! çay istəyən kranı çevirsin.', en: 'a lock on the lid! if you want tea, use the tap.' }, moods: { samo: 'furious', kamran: 'happy', noxud: 'crying' } },
    ],
  },
  parts: [accessModifiers, validation, privateSet, invariants, readOnly],
  mistakes: [
    {
      title: { az: 'property-nin özü özünü çağırması', en: 'a property that calls itself' },
      wrong: { language: 'csharp', code: 'class Tea\n{\n    public int Sugar\n    {\n        get { return Sugar; }\n        set { Sugar = value; }\n    }\n}' },
      right: csharp('Tea mine = new Tea();\nmine.Sugar = 2;\nConsole.WriteLine(mine.Sugar);\n\nclass Tea\n{\n    private int sugar;\n    public int Sugar\n    {\n        get { return sugar; }\n        set { sugar = value; }\n    }\n}', '2'),
      why: {
        az: '`Sugar = value` yenə həmin `set`-i çağırır, o da yenə özünü, və bu, bitmir. kod compile olunur, amma ilk istifadədə proqram `Stack overflow.` yazıb dayanır. fərq bir hərfdədir: field kiçik `sugar`-dır.',
        en: '`Sugar = value` calls the same `set` again, which calls itself again, and it never ends. the code compiles, but the first time you use it, the program prints `Stack overflow.` and stops. the difference is one letter: the field is the small `sugar`.',
      },
    },
    {
      title: { az: 'hər property-yə açıq `set` qoymaq', en: 'giving every property an open `set`' },
      wrong: csharp('Till till = new Till();\ntill.Pay(5);\ntill.Money = 999;\nConsole.WriteLine(till.Money);' + till.replace('private set', 'set'), '999'),
      right: csharp('Till till = new Till();\ntill.Pay(5);\nConsole.WriteLine(till.Money);' + till, '5'),
      why: {
        az: 'kassada 5 manat var, amma kimsə bir sətirlə onu 999 etdi. yazmağı kənara açmaq lazım deyilsə, `private set` yaz. sonra lazım olsa, açmaq bağlamaqdan rahatdır.',
        en: 'there are 5 manat in the till, but one line turned them into 999. if the outside does not need to write, use `private set`. opening it later is less trouble than closing it.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`private`: yalnız class-ın öz kodu. `public`: hamı. heç nə yazılmayıbsa, üzv `private`-dir', en: '`private`: only the code of the class. `public`: everybody. a member with no word is `private`' },
      { az: 'qayda lazımdırsa, `private` field və içində yoxlama olan `set`. gələn dəyər `value`-dur', en: 'for a rule, use a `private` field and a `set` with a check. what comes in is `value`' },
      { az: 'pis dəyəri səssizcə udma, `throw` et', en: 'don’t swallow a bad value silently, `throw`' },
      { az: '`{ get; private set; }`: hamı oxuyur, yalnız class dəyişir', en: '`{ get; private set; }`: everybody reads, only the class changes it' },
      { az: 'invariant heç vaxt pozulmayan qaydadır, onu hər qapı yoxlayır, constructor da', en: 'an invariant is a rule that always holds, and every door checks it, the constructor too' },
      { az: '`readonly` ünvanı qoruyur, siyahının içini yox', en: '`readonly` protects the address, not the inside of a list' },
    ],
  },
  game: {
    kind: 'order',
    task: {
      az: '`Pour(int glasses)` method-unun içini düz: nə qalacağını hesabla, yoxla, sonra `water`-ə yaz, axırda ekrana çıxar.',
      en: 'put the inside of the method `Pour(int glasses)` in order: work out what will be left, check, then store it in `water`, and print it at the end.',
    },
    lines: ['int left = water - glasses;', 'if (glasses < 1 || left < 0)', '    throw new Exception();', 'water = left;', 'Console.WriteLine(water);'],
    explanation: {
      az: 'yoxlama dəyişiklikdən əvvəl durmalıdır: `throw` işləyəndə `water`-ə hələ heç kim toxunmayıb və qayda pozulmur. `if`-in altında bir sətir olanda `{ }` yazılmaya da bilər, amma yazmaq daha etibarlıdır.',
      en: 'the check has to come before the change: when `throw` runs, nobody has touched `water` yet, and the rule holds. when there is only one line under an `if`, you may leave out the `{ }`, but writing them is safer.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: access modifiers', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/access-modifiers' },
    { title: 'Microsoft Learn: properties', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/properties' },
    { title: 'Microsoft Learn: the field keyword (C# 14)', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/field' },
    { title: 'Microsoft Learn: the readonly keyword', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/readonly' },
  ],
}
