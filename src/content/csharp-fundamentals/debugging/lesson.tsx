import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  CountedProps, FirstStop, FoundAtTheEnd, LineAndColumn, NeverStops, NotCalled, OneQuote, OnlyTheEnd, SecondStop, SixAtLast,
  SteppedInto, SteppedOut, SteppedOver, StopsAtBuild, StopsWhileRunning, TopOfStack, TwoRounds, WhoCalled, WrongAnswer,
} from './pictures'

// Everything typed after the code was printed by a real run.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const threeKinds: Part = {
  title: { az: 'səhvin üç növü', en: 'three kinds of mistakes' },
  paragraphs: [
    {
      az: 'proqramdakı səhvə bug, onu tapıb düzəltməyə debugging deyilir. əvvəlcə bir sual ver: proqram harada dayandı? cavab səni düzgün yerə aparır.',
      en: 'a mistake in a program is called a bug, and finding and fixing it is debugging. ask one thing first: where did it stop? the answer sends you to the right place.',
    },
    {
      az: 'compile error-da proqram heç işə düşmür: compiler kodu başa düşmür. runtime error-da işə düşür, amma yolda exception ilə dayanır. logic error-da axıra qədər işləyir, xəta da yazmır, yalnız cavab səhvdir.',
      en: 'with a compile error the program does not even start: the compiler does not understand the code. with a runtime error it starts and stops on the way with an exception. with a logic error it runs to the end and shows no error, but the answer is wrong.',
    },
    {
      az: 'ən çətini üçüncüsüdür, çünki kompüter heç nə demir. ona görə proqramı işlətməzdən əvvəl hansı cavabı gözlədiyini bil.',
      en: 'the third one is the hardest, because the computer says nothing. so know which answer you expect before you run the program.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo üç cür xarab olur. hansını görək?', en: 'samo can break in three ways. which one do you want to see?' },
  choices: [
    {
      label: { az: 'compile error', en: 'a compile error' },
      mood: 'sleepy',
      says: { az: '`suger`? belə söz tanımıram. yatıram.', en: '`suger`? never heard of it. back to sleep.' },
      example: csharp('int sugar = 2;\nConsole.WriteLine(suger);', "error CS0103: The name 'suger' does not exist in the current context"),
      meaning: {
        az: 'bir hərf səhvi. compiler onu işə salmazdan əvvəl tapdı, heç bir sətir işləmədi. ən yaxşı səhv budur: yerini də özü deyir.',
        en: 'one wrong letter. the compiler found it before the start, and not a single line ran. this is the best kind of mistake: it even tells you where it is.',
      },
      Picture: StopsAtBuild,
    },
    {
      label: { az: 'runtime error', en: 'a runtime error' },
      mood: 'shocked',
      says: { az: 'tortu kəsirdim… bəs qonaqlar hanı?!', en: 'i was cutting the cake… but where are the guests?!' },
      example: csharp('Console.WriteLine("cutting");\nint cakes = 6;\nint guests = 0;\nConsole.WriteLine(cakes / guests);', 'cutting\nUnhandled exception. System.DivideByZeroException: Attempted to divide by zero.'),
      meaning: {
        az: 'kod düzgün yazılıb, ona görə işə düşdü və `cutting` yazdı. sonra 0-a bölmək lazım gəldi və exception proqramı dayandırdı. `guests` başqa ədəd olsaydı, səhv görünməzdi.',
        en: 'the code is written correctly, so it started and printed `cutting`. then it had to divide by 0, and an exception stopped the program. with another number in `guests` nobody would have noticed.',
      },
      Picture: StopsWhileRunning,
    },
    {
      label: { az: 'logic error', en: 'a logic error' },
      mood: 'smug',
      says: { az: 'qiymət mənfi üç. mən sənə borcluyam?', en: 'the price is minus three. do i owe you now?' },
      example: csharp('int price = 5;\nint discount = 2;\nConsole.WriteLine(discount - price);', '-3'),
      meaning: {
        az: 'C# üçün burada səhv yoxdur: `2 - 5` elə -3-dür. niyyətin `price - discount` idi, bunu isə yalnız sən bilirsən.',
        en: 'for C# nothing is wrong here: `2 - 5` really is -3. you meant `price - discount`, but only you know that.',
      },
      Picture: WrongAnswer,
    },
  ],
}

const messages: Part = {
  title: { az: 'xəta mesajını oxumaq', en: 'reading an error message' },
  paragraphs: [
    {
      az: 'compiler-in mesajında əvvəlcə `Program.cs(2,19)` kimi ünvan durur: fayl, 2-ci sətir, 19-cu simvol. terminalda faylın adından qabaq qovluqlar da yazılır. sonra `error CS0103`, yəni xətanın kodu, axırda isə izahı gəlir. əvvəlcə ədədlərə bax və həmin sətrə get.',
      en: 'a message of the compiler starts with an address like `Program.cs(2,19)`: the file, line 2, character 19. in the terminal, the folders come before the name of the file. then comes `error CS0103`, the code of the error, and at the end the explanation. look at the numbers first and go to that line.',
    },
    {
      az: 'o yer compiler-in çaşdığı yerdir, səhvin özü bir az yuxarıda da ola bilər. mesajı başa düşmürsənsə, `CS0103` kimi kodu axtarışa yaz.',
      en: 'that is the place where the compiler got lost. the mistake itself can be a little higher up. if you don’t understand the message, search for its code, like `CS0103`.',
    },
    {
      az: 'mesaj çoxdursa, birincidən başla, onu düzəlt və yenidən işə sal. bir səhv bir neçə mesaj doğura bilər.',
      en: 'when there are many messages, start with the first, fix it and run again. one mistake can cause several messages.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran lupa ilə mesajları oxuyur. hansı iş?', en: 'kamran reads the messages with a magnifying glass. which case?' },
  choices: [
    {
      label: { az: 'dəqiq ünvan', en: 'an exact address' },
      mood: 'smug',
      says: { az: 'ikinci sətir, on doqquzuncu hərf. yaxalandın!', en: 'line two, letter nineteen. got you!' },
      example: csharp('int total = 8;\nConsole.WriteLine(totl);', "error CS0103: The name 'totl' does not exist in the current context"),
      meaning: {
        az: 'mesajın əvvəlində `(2,19)` yazılmışdı: 2-ci sətrin 19-cu simvolunda `totl` başlayır. “does not exist” görəndə adın hərflərini yoxla.',
        en: 'the message started with `(2,19)`: `totl` begins at character 19 of line 2. when you see “does not exist”, check the letters of the name.',
      },
      Picture: LineAndColumn,
    },
    {
      label: { az: '`}` unudulub', en: 'a missing `}`' },
      mood: 'shocked',
      says: { az: 'iz faylın axırına aparır… amma orada heç nə yoxdur!', en: 'the trail leads to the end of the file… and there is nothing!' },
      example: csharp('int glasses = 3;\nif (glasses > 2)\n{\n    Console.WriteLine("many");', 'error CS1513: } expected'),
      meaning: {
        az: 'mesaj 4-cü sətrin sonunu göstərdi, çünki compiler `}` işarəsini axıra qədər gözlədi. bağlanmayan blok isə 3-cü sətirdə açılıb.',
        en: 'the message pointed to the end of line 4, because the compiler waited for the `}` until the very end. but the block that was never closed opens in line 3.',
      },
      Picture: FoundAtTheEnd,
    },
    {
      label: { az: 'bir səhv, iki mesaj', en: 'one mistake, two messages' },
      mood: 'furious',
      says: { az: 'iki cinayət? yox… cinayətkar birdir!', en: 'two crimes? no… it’s the same criminal!' },
      example: csharp('string guest = "dolma;\nConsole.WriteLine(guest);', "error CS1010: Newline in constant\nerror CS1003: Syntax error, ',' expected"),
      meaning: {
        az: 'bağlanmayan bir dırnaq iki mesaj verdi. ikincisi vergül istəyir, amma ora vergül lazım deyil! dırnağı bağlasan, ikisi də yox olur.',
        en: 'one quote that was never closed gave two messages. the second one asks for a comma, but you don’t need a comma there! close the quote, and both are gone.',
      },
      Picture: OneQuote,
    },
  ],
}

const kitchen = '\n\nclass Kitchen\n{\n    public static int Share(int cakes, int guests)\n    {\n        return cakes / guests;\n    }\n}'

const stackTrace: Part = {
  title: { az: 'stack trace: bura necə gəldik?', en: 'the stack trace: how did we get here?' },
  paragraphs: [
    {
      az: 'exception proqramı dayandıranda ekrana mesajdan sonra `at` ilə başlayan sətirlər də yazılır. buna stack trace deyilir: hansı method-da dayandıq, onu kim çağırmışdı, onu kim…',
      en: 'when an exception stops the program, some lines that start with `at` come after the message. they are the stack trace: in which method did we stop, who called it, who called that one…',
    },
    {
      az: 'ən üstdəki `at` partlayışın yeridir, aşağıdakılar ora gətirən yoldur. mesaj “nə oldu”, `line 8` isə “harada” sualına cavab verir.',
      en: 'the `at` on top is the place where it blew up, and the ones below are the way there. the message tells you what happened, and `line 8` tells you where.',
    },
    {
      az: 'partladığı yer həmişə günahkar deyil: pis dəyər çox vaxt aşağıdakı sətirlərdən, yəni çağırandan gəlir. içində sənin faylının adı olmayan `at` sətirləri isə .NET-in öz kodudur, onları keç.',
      en: 'the place where it blew up is not always to blame: a bad value often comes from a line further down, from the caller. and `at` lines without your file in them are code of .NET itself, so skip them.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma izə baxır. nə edək?', en: 'dolma looks at the trace. what do we do?' },
  choices: [
    {
      label: { az: 'proqramı işlət', en: 'run the program' },
      mood: 'shocked',
      says: { az: 'səkkiz.', en: 'eight.' },
      example: csharp('int guests = 0;\nConsole.WriteLine(Kitchen.Share(6, guests));' + kitchen, 'Unhandled exception. System.DivideByZeroException: Attempted to divide by zero.'),
      meaning: {
        az: 'burada yalnız mesaj görünür. ondan sonrakı `at` sətirlərinin birincisi `Kitchen.Share` və `line 8` deyir: `return cakes / guests;`.',
        en: 'you only see the message here. the first of the `at` lines after it says `Kitchen.Share` and `line 8`: `return cakes / guests;`.',
      },
      Picture: TopOfStack,
    },
    {
      label: { az: 'stack trace-i oxu', en: 'read the stack trace' },
      mood: 'calm',
      says: { az: 'aşağı.', en: 'lower.' },
      example: { language: 'text', code: 'at Kitchen.Share(Int32 cakes, Int32 guests)\n   in Program.cs:line 8\nat Program.<Main>$(String[] args)\n   in Program.cs:line 2' },
      meaning: {
        az: '`Share` düzgün bölür. 0-ı ona 2-ci sətir verib: `Main` oradan çağırıb. səbəb `int guests = 0;` sətrindədir. (qovluqların adını buradan sildik ki, sətirlər qısa olsun.)',
        en: 'there is nothing wrong with how `Share` divides. it was line 2 that gave it a 0: `Main` called it from there. the cause is `int guests = 0;`. (we left out the names of the folders to keep the lines short.)',
      },
      Picture: WhoCalled,
    },
    {
      label: { az: 'səbəbi düzəlt', en: 'fix the cause' },
      mood: 'loving',
      says: { az: 'boşdur.', en: 'empty.' },
      example: csharp('int guests = 0;\nif (guests > 0)\n{\n    Console.WriteLine(Kitchen.Share(6, guests));\n}\nelse\n{\n    Console.WriteLine("nobody");\n}' + kitchen, 'nobody'),
      meaning: {
        az: 'qonaq yoxdursa, `Share` heç çağırılmır. method-un özünə toxunmadıq, çünki səhv onda deyildi.',
        en: 'when there are no guests, `Share` is not called at all. we did not touch the method, because the mistake was not there.',
      },
      Picture: NotCalled,
    },
  ],
}

const printing: Part = {
  title: { az: 'təxmin etmə, dəyərlərə bax', en: 'don’t guess, look at the values' },
  paragraphs: [
    {
      az: 'logic error-da mesaj yoxdur, izi özün yaratmalısan. kodun ortasına `Console.WriteLine` qoy və dəyişənlərin dəyərini gözünlə gör. gözlədiyindən fərqli olan birinci dəyər səhvin yanındadır.',
      en: 'a logic error has no message, so you make your own trail. put a `Console.WriteLine` in the middle of the code and see the values with your own eyes. the first value that is not what you expected is close to the mistake.',
    },
    {
      az: 'kodu təsadüfən dəyişib “bəlkə düzəldi” demək çox vaxt aparır. əvvəl səbəbi tap, sonra bir şeyi dəyiş və yenidən yoxla. axırda köməkçi sətirləri sil.',
      en: 'changing things at random and hoping for the best takes a lot of time. find the cause first, then change one thing and check again. at the end, delete the helper lines.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: '3 qonaq, hərəyə 2 çay: 6 olmalıdır. nə edək?', en: '3 guests, 2 teas each: that should be 6. what do we do?' },
  choices: [
    {
      label: { az: 'yalnız nəticəyə bax', en: 'look at the result only' },
      mood: 'shocked',
      says: { az: 'dörd? bəs qalan iki stəkan hanı?', en: 'four? so where are the other two glasses?' },
      example: csharp('int guests = 3;\nint teas = 0;\nfor (int i = 1; i < guests; i++)\n{\n    teas += 2;\n}\nConsole.WriteLine(teas);', '4'),
      meaning: {
        az: 'cavab səhvdir, amma niyə səhv olduğu görünmür. bu, logic error-dur.',
        en: 'the answer is wrong, but you can’t see why. this is a logic error.',
      },
      Picture: OnlyTheEnd,
    },
    {
      label: { az: 'dövrün içində də yaz', en: 'print inside the loop too' },
      mood: 'smug',
      says: { az: 'bir, iki… üçüncü dövrə heç olmayıb!', en: 'one, two… there was never a third round!' },
      example: csharp('int guests = 3;\nint teas = 0;\nfor (int i = 1; i < guests; i++)\n{\n    teas += 2;\n    Console.WriteLine(i + ": " + teas);\n}\nConsole.WriteLine(teas);', '1: 2\n2: 4\n4'),
      meaning: {
        az: 'hər dövrədə cəm düz artır: 2, 4. deməli `teas += 2` düzdür. çatmayan üçüncü dövrədir, onu isə şərt buraxmayıb: `3 < 3` `false` verir.',
        en: 'the total grows correctly in every round: 2, 4. so `teas += 2` is fine. what is missing is the third round, and it is the condition that kept it out: `3 < 3` is `false`.',
      },
      Picture: TwoRounds,
    },
    {
      label: { az: '`<=` yaz və yoxla', en: 'write `<=` and check' },
      mood: 'happy',
      says: { az: 'altı! hamı içir, mən də dincəlirəm.', en: 'six! everybody drinks, and i get a break.' },
      example: csharp('int guests = 3;\nint teas = 0;\nfor (int i = 1; i <= guests; i++)\n{\n    teas += 2;\n}\nConsole.WriteLine(teas);', '6'),
      meaning: {
        az: 'bir işarə dəyişdi, cavab gözlədiyimiz oldu. köməkçi sətri də sildik. dövrün bir dəfə az və ya çox işləməsinin öz adı var: off-by-one error.',
        en: 'one sign changed, and we got the answer we expected. the helper line is gone too. when a loop runs one time too few or too many, it even has a name: an off-by-one error.',
      },
      Picture: SixAtLast,
    },
  ],
}

const stoppedLoop = (comment: string) =>
  csharp(`int guests = 3;\nint teas = 0;\nfor (int i = 1; i < guests; i++)\n{\n    teas += 2; // ${comment}\n}\nConsole.WriteLine(teas);`, '4')

const breakpoints: Part = {
  title: { az: 'breakpoint: zamanı dayandır', en: 'the breakpoint: stop the time' },
  paragraphs: [
    {
      az: 'debugger proqramı dayandırıb içinə baxmağa imkan verən alətdir, Visual Studio-da hazır var, VS Code-da isə əvvəlcə C# Dev Kit extension-ını quraşdırmaq lazımdır. sətrin nömrəsindən solda kliklə, ya da `F9` bas: qırmızı nöqtə yaranır. bu, breakpoint-dir.',
      en: 'a debugger is a tool that can pause a program and let you look inside. Visual Studio has one built in. in VS Code, install the C# Dev Kit extension first. click to the left of a line number, or press `F9`: a red dot appears. that is a breakpoint.',
    },
    {
      az: '`F5` proqramı debugger ilə başladır. VS Code birinci dəfə nə ilə başlayacağını soruşsa, `C#`, sonra `C#: Launch startup project` seç. proqram breakpoint-ə çatanda donur və dəyişənlərin dəyərləri ayrıca pəncərədə görünür. həmin sətir hələ işləməyib, proqram ondan əvvəl dayanır.',
      en: '`F5` starts the program with the debugger. if VS Code asks how to start the first time, choose `C#` and then `C#: Launch startup project`. when it gets to the breakpoint it freezes, and a panel shows the values of the variables. the line itself has not run yet: the program stops before it.',
    },
    {
      az: 'dayananda `F5` “davam et” deməkdir: növbəti breakpoint-ə, ya da sona qədər. terminalda yazdığın `dotnet run` isə breakpoint-lərə baxmır.',
      en: 'while it is paused, `F5` means “go on”: to the next breakpoint, or to the end. and a plain `dotnet run` in the terminal takes no notice of breakpoints.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'eyni xarab dövr. xəzri uçduğu yerdə donur!', en: 'the same broken loop. xəzri freezes in mid-air!' },
  choices: [
    {
      label: { az: 'birinci dayanma', en: 'the first stop' },
      mood: 'shocked',
      says: { az: 'tərpənə bilmirəm! əlim stəkanda qaldı!', en: 'i can’t move! and my hand is still on the glass!' },
      example: stoppedLoop('breakpoint'),
      meaning: {
        az: 'pəncərədə `i` 1, `teas` isə 0 görünür. 2 yox, 0: `teas += 2` hələ işləməyib. aşağıdakı 4 proqram sona çatanda çıxır.',
        en: 'the panel shows `i` as 1 and `teas` as 0. it is 0 and not 2, because `teas += 2` has not run yet. the 4 below is printed when the program gets to its end.',
      },
      Picture: FirstStop,
    },
    {
      label: { az: '`F5`, ikinci dayanma', en: '`F5`, the second stop' },
      mood: 'smug',
      says: { az: 'bir an uçdum, yenə dondum. fotoya düşürəm?', en: 'i flew for a second and froze again. is this a photo?' },
      example: stoppedLoop('breakpoint'),
      meaning: {
        az: 'dövr eyni sətrə qayıtdı, breakpoint yenə dayandırdı. indi `i` 2, `teas` 2-dir. bir də `F5` bassan, proqram bitir: üçüncü dayanma yoxdur. elə səhv də budur.',
        en: 'the loop came back to the same line, and the breakpoint stopped it again. now `i` is 2 and `teas` is 2. press `F5` once more, and the program ends: there is no third stop. and that is the bug.',
      },
      Picture: SecondStop,
    },
    {
      label: { az: 'şərtli: `i == 3`', en: 'with a condition: `i == 3`' },
      mood: 'happy',
      says: { az: 'məni saxlamadınız! deməli üç heç olmayıb!', en: 'nobody stopped me! so there never was a three!' },
      example: stoppedLoop('breakpoint: i == 3'),
      meaning: {
        az: 'breakpoint-ə sağ klik edib şərt yazmaq olar (conditional breakpoint). proqram yalnız şərt `true` olanda dayanır. burada heç dayanmadı, deməli `i` bu sətirdə heç vaxt 3 olmur.',
        en: 'you can right-click a breakpoint and give it a condition: a conditional breakpoint. the program only stops when the condition is `true`. here it never stopped, so `i` is never 3 on this line.',
      },
      Picture: NeverStops,
    },
  ],
}

const twice = csharp('int x = 2;\nint y = Twice(x);\nConsole.WriteLine(y);\n\nint Twice(int n)\n{\n    int result = n * 2;\n    return result;\n}', '4')

const stepping: Part = {
  title: { az: 'addım-addım getmək', en: 'going step by step' },
  paragraphs: [
    {
      az: 'proqram dayanandan sonra onu bir-bir sətirlərlə irəli apara bilərsən. hər addımda dəyərlərə baxırsan: harada gözlədiyindən fərqli oldu?',
      en: 'once the program is paused, you can move it forward line by line. after every step you look at the values: where did they stop being what you expected?',
    },
    {
      az: 'step over (`F10`) sətri işlədib növbətiyə keçir, method çağırışını da bir addım sayır. step into (`F11`) çağırılan method-un içinə girir. step out (`Shift+F11`) method-u axıra qədər işlədib çağırdığın yerə çıxır.',
      en: 'step over (`F10`) runs the line and goes to the next one, and a method call counts as one step. step into (`F11`) goes inside the method that is called. step out (`Shift+F11`) runs the method to its end and comes back to where it was called.',
    },
    {
      az: 'düymələri yadda saxlamağa tələsmə, eyni əmrlər debugger-in yuxarıdakı panelində də var.',
      en: 'don’t worry about the keys: the same commands are buttons on the bar of the debugger.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'ikinci sətirdə dayanmışıq: `int y = Twice(x);`. hansı addım?', en: 'we are paused on line two: `int y = Twice(x);`. which step?' },
  choices: [
    {
      label: same('step over'),
      mood: 'calm',
      says: { az: 'mətbəxə girmirəm, hazır çayı götürürəm.', en: 'i don’t go into the kitchen, i just take the tea.' },
      example: twice,
      meaning: {
        az: '`Twice` tam işlədi, amma içini görmədin. indi növbəti sətirdəsən və `y` 4-dür. method-a güvənirsənsə, bunu seç.',
        en: '`Twice` ran completely, you only did not see its inside. now you are on the next line, and `y` is 4. choose this one when you trust the method.',
      },
      Picture: SteppedOver,
    },
    {
      label: same('step into'),
      mood: 'happy',
      says: { az: 'mətbəxə girdim. görək orada nə bişir.', en: 'i am in the kitchen. let’s see what is cooking.' },
      example: twice,
      meaning: {
        az: '`Twice` method-unun içindəsən, `n` 2-dir. `result` isə hələ hesablanmayıb. səhvin method-da olduğunu düşünürsənsə, bura gir. əvvəl `{` sətrində dayansan, bir dəfə də `F10` bas.',
        en: 'you are inside `Twice`, and `n` is 2. `result` is not worked out yet. go in here when you think the mistake is in the method. if you land on the `{` first, press `F10` once more.',
      },
      Picture: SteppedInto,
    },
    {
      label: same('step out'),
      mood: 'sleepy',
      says: { az: 'burada hər şey qaydasındadır. çıxdım.', en: 'everything is fine in here. i am out.' },
      example: twice,
      meaning: {
        az: 'bunu method-un içində olanda basırsan. qalan sətirləri işləyir və çağırıldığı yerə qayıdırsan, 4 də səninlə gəlir. `y` onu növbəti addımda alır.',
        en: 'you press this while you are inside a method. its remaining lines run, and you are back where it was called, with the 4. `y` gets it with the next step.',
      },
      Picture: SteppedOut,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'which-kind', idea: 'kinds',
    question: { az: 'bu proqram işə düşür və `FormatException` ilə dayanır. bu, hansı səhvdir?', en: 'this program starts and stops with a `FormatException`. what kind of mistake is it?' },
    example: { language: 'csharp', code: 'int tables = int.Parse("two");\nConsole.WriteLine(tables);' },
    options: [same('runtime error'), same('compile error'), same('logic error')],
    explanation: {
      az: 'kod düzgün yazılıb, compiler razıdır. `"two"` ədədə çevriləndə isə exception yaranır: proqram işləyən vaxt.',
      en: 'the code is written correctly, and the compiler is happy. the exception comes when `"two"` should become a number: while the program is running.',
    },
  },
  {
    kind: 'output', id: 'left-over', idea: 'values',
    example: csharp('int left = 10;\nwhile (left > 3)\n{\n    left -= 4;\n    Console.WriteLine("left " + left);\n}', 'left 6\nleft 2'),
    explanation: {
      az: 'köməkçi sətir çıxmadan sonradır: 6, sonra 2. `2 > 3` `false` verir və dövr bitir.',
      en: 'the helper line comes after the subtraction: 6, then 2. `2 > 3` is `false`, and the loop ends.',
    },
  },
  {
    kind: 'choice', id: 'read-numbers', idea: 'messages',
    question: { az: 'xəta mesajı `Program.cs(7,15)` ilə başlayır. 7 və 15 nədir?', en: 'an error message starts with `Program.cs(7,15)`. what are 7 and 15?' },
    options: [
      { az: '7-ci sətir, 15-ci simvol', en: 'line 7, character 15' },
      { az: '7-ci simvol, 15-ci sətir', en: 'character 7, line 15' },
      { az: '7-ci sətirdən 15-ci sətrə qədər', en: 'from line 7 to line 15' },
      { az: '7 səhv, 15 xəbərdarlıq', en: '7 errors, 15 warnings' },
    ],
    explanation: {
      az: 'əvvəl sətir, sonra həmin sətirdə neçənci simvol. compiler orada çaşıb.',
      en: 'first the line, then which character of that line. that is where the compiler got lost.',
    },
  },
  {
    kind: 'choice', id: 'many-errors', idea: 'messages',
    question: { az: 'bir dəyişiklikdən sonra 12 xəta mesajı çıxdı. nədən başlayırsan?', en: 'after one change you get 12 error messages. where do you start?' },
    options: [
      { az: 'birincini düzəldib yenidən işə salıram', en: 'i fix the first one and run again' },
      { az: 'sonuncunu düzəldirəm, çünki o, ən təzədir', en: 'i fix the last one, because it is the newest' },
      { az: 'on iki yerin hamısını birdən dəyişirəm', en: 'i change all twelve places at once' },
      { az: 'proqramı olduğu kimi bir də işə salıram', en: 'i run the same program one more time' },
    ],
    explanation: {
      az: 'bir səhv bir neçə mesaj doğura bilər. birincini düzəldəndə qalanların bir hissəsi özü yox ola bilər.',
      en: 'one mistake can cause several messages. fix the first one, and some of the others may disappear by themselves.',
    },
  },
  {
    kind: 'choice', id: 'at-the-breakpoint', idea: 'breakpoint',
    question: { az: 'breakpoint ikinci sətirdədir. proqram orada dayananda `sugar` neçədir?', en: 'there is a breakpoint on the second line. what is `sugar` when the program stops there?' },
    example: { language: 'csharp', code: 'int sugar = 1;\nsugar = sugar + 4; // breakpoint\nsugar = sugar * 2;\nConsole.WriteLine(sugar);' },
    options: [same('1'), same('5'), same('10'), same('0')],
    explanation: {
      az: 'proqram sətirdən əvvəl dayanır, yəni `+ 4` hələ olmayıb.',
      en: 'the program stops before the line, so the `+ 4` has not happened yet.',
    },
  },
  {
    kind: 'choice', id: 'trace-place', idea: 'trace',
    question: { az: 'exception hansı method-da yarandı və onu kim çağırmışdı?', en: 'in which method did the exception happen, and who had called it?' },
    example: { language: 'text', code: 'at Tips.Split(Int32 money, Int32 people)\n   in Program.cs:line 15\nat Till.Close(Int32 money)\n   in Program.cs:line 7\nat Program.<Main>$(String[] args)\n   in Program.cs:line 1' },
    options: [
      { az: '`Tips.Split`, onu `Till.Close` çağırıb', en: '`Tips.Split`, called by `Till.Close`' },
      { az: '`Till.Close`, onu `Tips.Split` çağırıb', en: '`Till.Close`, called by `Tips.Split`' },
      { az: '`Main`, onu `Till.Close` çağırıb', en: '`Main`, called by `Till.Close`' },
      { az: '`Tips.Split`, onu birbaşa `Main` çağırıb', en: '`Tips.Split`, called by `Main` directly' },
    ],
    explanation: {
      az: 'ən üstdəki sətir dayandığımız yerdir, hər sətrin altındakı isə onu çağıran.',
      en: 'the top line is where it stopped, and the line below each one is its caller.',
    },
  },
  {
    kind: 'choice', id: 'trusted-method', idea: 'stepping',
    question: { az: 'debugger `int bill = Bill(3);` sətrində dayanıb. `Bill` düz işləyir, onu bilirsən. nə basırsan?', en: 'the debugger is paused on `int bill = Bill(3);`. you know that `Bill` works. what do you press?' },
    options: [
      { az: 'step over: sətir işləyir, növbətiyə keçirəm', en: 'step over: the line runs, and i go to the next one' },
      { az: 'step into: `Bill` method-unun içinə girirəm', en: 'step into: i go inside the method `Bill`' },
      { az: 'step out: `Bill` çağırışını buraxıram, işləmir', en: 'step out: the call of `Bill` is left out and does not run' },
      { az: 'heç nə: debugger özü növbəti sətrə keçir', en: 'nothing: the debugger goes to the next line by itself' },
    ],
    explanation: {
      az: 'step over `Bill` method-unu işlədir, yalnız içini göstərmir.',
      en: 'step over does run `Bill`, it only does not show you the inside.',
    },
  },
  {
    kind: 'output', id: 'forgotten-brackets', idea: 'kinds',
    example: csharp('int first = 3;\nint second = 4;\nint third = 8;\nConsole.WriteLine(first + second + third / 3);', '9'),
    explanation: {
      az: 'orta qiymət 5 olmalı idi, amma əvvəl `8 / 3` hesablanır və 2 verir: `3 + 4 + 2`. xəta mesajı yoxdur, çünki bu, logic error-dur. cəm mötərizəyə alınmalı idi.',
      en: 'the average should be 5, but `8 / 3` is worked out first and gives 2: `3 + 4 + 2`. there is no error message, because this is a logic error. the sum needed parentheses.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-three-kinds', idea: 'kinds',
    question: { az: 'compile error ilə runtime error arasında fərq nədir?', en: 'what is the difference between a compile error and a runtime error?' },
    options: [
      { az: 'birincidə proqram heç işə düşmür, ikincidə işləyəndə dayanır', en: 'with the first the program never starts, with the second it stops while running' },
      { az: 'birincidə proqram işləyəndə dayanır, ikincidə heç işə düşmür', en: 'with the first the program stops while running, with the second it never starts' },
      { az: 'birincidə cavab səhvdir, ikincidə isə proqram çox yavaş işləyir', en: 'with the first the answer is wrong, with the second the program is very slow' },
    ],
    explanation: { az: 'compile error-u compiler tapır, runtime error isə exception kimi görünür.', en: 'the compiler finds a compile error, and a runtime error shows up as an exception.' },
  },
  {
    kind: 'choice', id: 'k-logic', idea: 'kinds',
    question: { az: 'logic error niyə çətin tapılır?', en: 'why is a logic error hard to find?' },
    options: [
      { az: 'proqram xəta göstərmədən işləyir, yalnız nəticə səhvdir', en: 'the program runs without any error, only the result is wrong' },
      { az: 'compiler mesajı yalnız birinci səhv üçün göstərir', en: 'the compiler only shows a message for the first mistake' },
      { az: 'proqram elə tez dayanır ki, mesajı oxumaq olmur', en: 'the program stops so fast that you can’t read the message' },
    ],
    explanation: { az: 'nəticənin necə olmalı olduğunu yalnız sən bilirsən. ona görə dəyərləri çap et, ya da debugger ilə bax.', en: 'only you know what the result should be. so print the values, or look at them with a debugger.' },
  },
  {
    kind: 'choice', id: 'k-breakpoint', idea: 'breakpoint',
    question: { az: 'breakpoint nədir?', en: 'what is a breakpoint?' },
    options: [
      { az: 'debugger-in proqramı müvəqqəti dayandırdığı sətir', en: 'a line where the debugger pauses the program' },
      { az: 'proqramın exception ilə çökdüyü sətir', en: 'the line where the program crashed with an exception' },
      { az: 'dövrü vaxtından əvvəl bitirən statement', en: 'a statement that ends a loop early' },
    ],
    explanation: { az: 'proqram həmin sətirdən əvvəl dayanır, dəyərlərə baxırsan, sonra davam etdirirsən. dövrü bitirən isə `break`-dir.', en: 'the program stops before that line, you look at the values, and then you let it go on. what ends a loop is `break`.' },
  },
  {
    kind: 'choice', id: 'k-stack-trace', idea: 'trace',
    question: { az: 'stack trace sənə nə göstərir?', en: 'what does a stack trace show you?' },
    options: [
      { az: 'exception-un yerini və ora aparan çağırışları', en: 'the place of the exception and the calls that led there' },
      { az: 'proqramdakı bütün dəyişənlərin son dəyərlərini', en: 'the last values of all the variables in the program' },
      { az: 'proqramda işləyən bütün sətirləri sıra ilə', en: 'all the lines of the program that ran, in order' },
    ],
    explanation: { az: 'üst sətir dayandığın yerdir, aşağıdakılar onu çağıranlardır.', en: 'the top line is where it stopped, and the lines below are the callers.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'debugging təxmin deyil, axtarışdır: proqramın həqiqətən nə etdiyinə baxırsan və gözlədiyindən ayrıldığı yeri tapırsan.',
    en: 'debugging is not guessing but searching: you look at what the program really does, and find where it stops being what you expected.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'kamran', right: 'dolma' },
    Props: CountedProps,
    shots: [
      { seconds: 2.2, speaker: 'noxud', text: { az: 'üç qonaq, hərəyə iki çay. hazırdır!', en: 'three guests, two teas each. done!' }, moods: { noxud: 'happy', dolma: 'sleepy' } },
      { seconds: 1.4, speaker: 'dolma', text: { az: 'susuz.', en: 'thirsty.' }, moods: { dolma: 'crying', noxud: 'smug' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'ola bilməz! kod xəta vermədi.', en: 'impossible! the code gave no error.' }, moods: { noxud: 'smug', dolma: 'crying' } },
      { seconds: 2, speaker: 'kamran', text: { az: 'heç kim tərpənməsin! bir-bir sayırıq.', en: 'nobody move! we count one by one.' }, moods: { kamran: 'smug', noxud: 'shocked', dolma: 'shocked' } },
      { seconds: 2, speaker: 'kamran', text: { az: 'bir, iki… üçüncü qonaq buraxılıb!', en: 'one, two… guest three was left out!' }, moods: { kamran: 'happy', noxud: 'shocked', dolma: 'crying' } },
      { seconds: 1.6, moods: { dolma: 'loving', kamran: 'smug', noxud: 'loving' } },
    ],
  },
  parts: [threeKinds, messages, stackTrace, printing, breakpoints, stepping],
  mistakes: [
    {
      title: { az: '“işlədi, deməli düzdür” demək', en: 'saying “it ran, so it is right”' },
      wrong: csharp('int cakes = 7;\nint guests = 2;\ndouble each = cakes / guests;\nConsole.WriteLine(each);', '3'),
      right: csharp('int cakes = 7;\nint guests = 2;\ndouble each = (double)cakes / guests;\nConsole.WriteLine(each);', '3.5'),
      why: {
        az: 'xəta yoxdur, amma yarım tort itib: iki `int` bölünəndə kəsr atılır. cavabı əvvəlcə özün hesabla (3.5), sonra ekrandakı ilə tutuşdur.',
        en: 'there is no error, but half a cake is gone: dividing two `int`s drops the fraction. work out the answer yourself first (3.5), and then compare it with the screen.',
      },
    },
    {
      title: { az: 'mesajın təklifinə kor-koranə inanmaq', en: 'blindly following the hint in the message' },
      wrong: csharp('it glasses = 3;\nConsole.WriteLine(glasses);', "error CS0246: The type or namespace name 'it' could not be found (are you missing a using directive or an assembly reference?)"),
      right: csharp('int glasses = 3;\nConsole.WriteLine(glasses);', '3'),
      why: {
        az: 'mesaj `using` soruşur, halbuki `int` sözünün bir hərfi düşüb. əsas hissə `\'it\' could not be found`-dur, mötərizədəki isə yalnız ehtimaldır.',
        en: 'the message asks about a `using`, but in fact one letter of `int` is missing. the important part is `\'it\' could not be found`. what stands in the parentheses is only a guess.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'compile error: işə düşmür. runtime error: yolda dayanır. logic error: işləyir, amma cavab səhvdir', en: 'compile error: it does not start. runtime error: it stops on the way. logic error: it runs, but the answer is wrong' },
      { az: '`Program.cs(2,19)` 2-ci sətir, 19-cu simvol deməkdir. birinci mesajdan başla', en: '`Program.cs(2,19)` means line 2, character 19. start with the first message' },
      { az: 'stack trace-də üst sətir dayandığın yer, aşağısı onu çağıranlardır', en: 'in a stack trace the top line is where it stopped, and below are the callers' },
      { az: 'logic error üçün dəyərləri çap et və gözlədiyinlə tutuşdur', en: 'for a logic error print the values and compare them with what you expected' },
      { az: 'breakpoint-də proqram sətirdən əvvəl dayanır: `F9` qoyur, `F5` başladır və davam etdirir', en: 'at a breakpoint the program stops before the line: `F9` sets it, `F5` starts and goes on' },
      { az: '`F10` üstündən keçir, `F11` method-un içinə girir, `Shift+F11` çıxır', en: '`F10` steps over, `F11` steps into the method, `Shift+F11` steps out' },
    ],
  },
  game: {
    kind: 'bug',
    task: { az: '3 çaydan çox alana 1 manat endirim var. 7 gözləyirdik, 9 çıxdı. hansı sətir günahkardır?', en: 'more than 3 teas get 1 manat off. we expected 7 and got 9. which line is to blame?' },
    example: csharp('int teas = 4;\nint price = 2;\nint bill = teas * price;\nif (teas > 3)\n{\n    bill = bill + 1;\n}\nConsole.WriteLine(bill);', '9'),
    bugLine: 6,
    explanation: {
      az: '`bill` 6-cı sətrə qədər düzdür: 8. şərt də düzdür, `4 > 3` doğrudur. endirim isə çıxılmaq əvəzinə toplanıb.',
      en: '`bill` is right until line 6: 8. the condition is right too, 4 is more than 3. but the discount was added instead of taken off.',
    },
    fixed: csharp('int teas = 4;\nint price = 2;\nint bill = teas * price;\nif (teas > 3)\n{\n    bill = bill - 1;\n}\nConsole.WriteLine(bill);', '7'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: debug a .NET console application', url: 'https://learn.microsoft.com/en-us/dotnet/core/tutorials/debug-console-app' },
    { title: 'Microsoft Learn: overview of the Visual Studio debugger', url: 'https://learn.microsoft.com/en-us/visualstudio/debugger/debugger-feature-tour' },
    { title: 'Visual Studio Code: debugging', url: 'https://code.visualstudio.com/docs/debugtest/debugging' },
    { title: 'Microsoft Learn: C# compiler messages', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/compiler-messages/' },
  ],
}
