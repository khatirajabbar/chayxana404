import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import { csharp } from '../../ai-apps-with-dotnet/fakeModel'
import { unitTests } from '../testRuns'
import {
  AnotherWord, BillProps, BorderFails, CallsCounted, CardSaysNo, CardSaysYes, EasyRows, EmptyTest, FalsePraise, GreenStep, LibraryCard, NoAssert,
  NoSuchCall, OneFact, OwnShelf, PriceOnly, RealCardPicture, RedAgain, RedStep, SameShelf, StillGreen, ThrowsRow, WrongPrice,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// ---- part 1 ----

const testClass = (test: string, name = 'BillTests') => `public class ${name}\n{\n${test}\n}`
const twoGlasses = testClass(`    [Fact]
    public void Two_glasses_cost_four()
    {
        var bill = new Bill(); // arrange
        int total = bill.Total(2); // act
        Assert.Equal(4, total); // assert
    }`)
const simpleBill = (price: number) => `public class Bill
{
    public int Total(int glasses)
    {
        return glasses * ${price};
    }
}`
const terminal: Example = {
  language: 'bash',
  code: `dotnet new classlib -o TeaHouse
dotnet new xunit -o TeaHouse.Tests
dotnet add TeaHouse.Tests reference TeaHouse
dotnet test TeaHouse.Tests`,
  prints: 'Passed!  - Failed: 0, Passed: 1, Skipped: 0, Total: 1',
}

const firstTest: Part = {
  title: { az: 'test nədir?', en: 'what is a test?' },
  paragraphs: [
    {
      az: 'unit test sənin kodunun balaca bir hissəsini çağıran və cavabı yoxlayan koddur. “unit” bir vahid, məsələn bir method və ya class deməkdir. gözlə yoxlayanda bir dəfə baxırsan. testi isə hər dəyişiklikdən sonra yenidən işlədirsən, bu da saniyələr çəkir.',
      en: 'a unit test is code that calls a small piece of your code and checks the answer. a “unit” is one piece, a method or a class for example. when you check by eye, you look once. a test you can run again after every change, and that takes seconds.',
    },
    {
      az: 'test üç addımdır. arrange: lazım olanı hazırla. act: yoxladığın method-u çağır. assert: cavab gözlədiyin kimidirmi? biz xUnit işlədirik, .NET üçün test kitabxanası. method-un üstündəki `[Fact]` “bu, testdir” deyir. `Assert.Equal(4, total)`-da əvvəl gözlənilən, sonra alınan dəyər yazılır.',
      en: 'a test has three steps. arrange: get ready what you need. act: call the method you are testing. assert: is the answer what you expected? we use xUnit, a test library for .NET. `[Fact]` above a method says “this is a test”. in `Assert.Equal(4, total)` the expected value comes first, then the one you got.',
    },
    {
      az: 'cavab düzdürsə, test keçir, buna yaşıl deyilir. düz deyilsə, test yıxılır, yəni qırmızı olur. `Assert` yoxdursa, heç nə müqayisə olunmur: belə test yalnız exception atılanda yıxılır.',
      en: 'if the answer is right, the test passes, people call that green. if not, the test fails, and that is red. without an `Assert` nothing is compared: such a test only fails when an exception is thrown.',
    },
    {
      az: 'testlər ayrıca project-də durur və `dotnet test` ilə işləyir. bu səhifədə rahat olsun deyə test və kod bir fayldadır. xUnit-in çap etdiyindən vaxtları, qovluqları və uzun stack trace-i çıxarmışıq. o, yalnız yıxılan testləri adı ilə yazır.',
      en: 'tests live in a project of their own and run with `dotnet test`. to keep it handy, the test and the code are in one file on this page. from what xUnit prints we left out times, folders and the long stack trace. it only names the tests that fail.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'bir stəkan çay 2 manatdır. nərgiz nəyi yoxlasın?', en: 'a glass of tea is 2 manat. what does nərgiz check?' },
  choices: [
    {
      label: { az: 'iki stəkanın qiymətini', en: 'the price of two glasses' },
      mood: 'calm',
      says: { az: 'iki stəkan, dörd manat. düzdür. növbəti.', en: 'two glasses, four manat. right. next.' },
      example: unitTests(twoGlasses, 'Total: 1, Failed: 0', { rest: simpleBill(2) }),
      meaning: {
        az: 'bir test işlədi, heç biri yıxılmadı. method-un adı cümlə kimidir: “iki stəkan dörd manatdır”. test yıxılanda məhz bu adı görəcəksən. `Bill` class-ı “bütün fayl”-dadır.',
        en: 'one test ran, and none failed. the name of the method reads like a sentence: “two glasses cost four”. that is the name you will see when it fails. the class `Bill` is in “the whole file”.',
      },
      Picture: OneFact,
    },
    {
      label: { az: 'kimsə kodda qiyməti dəyişdi', en: 'somebody changed the price in the code' },
      mood: 'furious',
      says: { az: 'altı?! kim mənim qiymətimə toxundu?!', en: 'six?! who touched my price?!' },
      example: unitTests(simpleBill(3), 'BillTests.Two_glasses_cost_four [FAIL]\n  Assert.Equal() Failure: Values differ\n  Expected: 4\n  Actual:   6\nTotal: 1, Failed: 1', { rest: twoGlasses }),
      meaning: {
        az: 'test eynidir, dəyişən `Bill`-dir. `Expected` gözlədiyimizdir, `Actual` isə kodun verdiyi. adı və iki ədədi oxu: səhvi axtarmağa haradan başlayacağını bilirsən.',
        en: 'the test is the same, it is `Bill` that changed. `Expected` is what we wanted, `Actual` is what the code gave us. read the name and the two numbers, and you know where to start looking.',
      },
      Picture: WrongPrice,
    },
    {
      label: { az: '`Assert` yazmadan', en: 'without an `Assert`' },
      mood: 'asleep',
      says: { az: 'baxdım. yəqin yaxşıdır.', en: 'i had a look. probably fine.' },
      example: unitTests(testClass(`    [Fact]
    public void Two_glasses_cost_four()
    {
        var bill = new Bill();
        int total = bill.Total(2);
    }`), 'Total: 1, Failed: 0', { rest: simpleBill(3) }),
      meaning: {
        az: 'qiymət hələ də səhvdir, 6 çıxır, test isə yaşıldır. o, method-u çağırdı, amma cavaba baxmadı. yaşıl rəng yalnız `Assert`-in soruşduğuna cavabdır.',
        en: 'the price is still wrong, it gives 6, but the test is green. it called the method and never looked at the answer. green only answers what your `Assert` asked.',
      },
      Picture: NoAssert,
    },
    {
      label: { az: 'terminalda, öz kompüterində', en: 'in the terminal, on your computer' },
      mood: 'smug',
      says: { az: 'dörd sətir. ikinci dəfə bir sətir.', en: 'four lines. next time it’s one.' },
      example: terminal,
      meaning: {
        az: '`classlib` kod üçün, `xunit` testlər üçün project yaradır, `reference` testlərə kodu göstərir. dördüncü əmr hamısını yoxlayır. şablonun öz testi boşdur, ona görə keçir. şablon xUnit-in 2.9.3 versiyasını qoşur, bu səhifədəki nümunələr isə 3-cü nəsildədir (`xunit.v3`). buradakı testlər hər ikisində eyni yazılır, yalnız nəticənin görünüşü bir az fərqlidir. (SDK 10.0.102 ilə işlətdik, sonuncu əmrin nəticə sətrini göstəririk, vaxtı və fayl adını çıxarmışıq.)',
        en: '`classlib` makes a project for the code and `xunit` one for the tests, and `reference` shows the code to the tests. the fourth command runs them. the test that comes with the template is empty, that is why it passes. the template brings xUnit 2.9.3, while the examples on this page use the third generation (`xunit.v3`). the tests here are written the same way in both, only the result looks a little different. (we ran this with SDK 10.0.102. you see the result line of the last command, without the time and the file name.)',
      },
      Picture: EmptyTest,
    },
  ],
}

// ---- part 2 ----

const discount = (sign: string, check = '') => `public class Bill
{
    public int Total(int glasses)
    {
${check}        int total = glasses * 2;
        if (glasses ${sign} 5) { total -= 2; }
        return total;
    }
}`
const rows = (lines: string) => testClass(`    [Theory]
${lines}
    public void Total_is_right(
        int glasses, int expected)
    {
        int total = new Bill().Total(glasses);
        Assert.Equal(expected, total);
    }`)

const manyRows: Part = {
  title: { az: 'bir test, çox sətir: `[Theory]`', en: 'one test, many rows: `[Theory]`' },
  paragraphs: [
    {
      az: 'yeni qayda: 5 stəkandan başlayaraq hesabdan 2 manat çıxılır. bir ədəd bunu yoxlamağa bəs etmir. hər ədəd üçün eyni testi köçürməyə də ehtiyac yoxdur: `[Theory]` parametri olan testdir, hər `[InlineData(…)]` isə bir sətir məlumatdır. xUnit method-u hər sətir üçün ayrıca işlədir və ayrıca sayır.',
      en: 'a new rule: from 5 glasses on, the bill gets 2 manat cheaper. one number is not enough to check that. and there is no need to copy the test for every number: a `[Theory]` is a test with parameters, and every `[InlineData(…)]` is one row of data. xUnit runs the method for each row and counts each one.',
    },
    {
      az: 'hansı ədədləri seçəsən? səhvlər çox vaxt sərhəddə gizlənir: qayda 5-dən başlayırsa, 4 və 5-i yoxla. `>` ilə `>=` arasındakı fərqi yalnız 5 göstərir. sonra qəribə qiymətlərə bax: 0, mənfi ədəd, boş mətn.',
      en: 'which numbers do you pick? mistakes often hide at the border: if the rule starts at 5, check 4 and 5. only the 5 shows the difference between `>` and `>=`. then look at the strange ones: 0, a negative number, an empty text.',
    },
    {
      az: 'bəzən düz cavab exception-dur. onu `Assert.Throws<ArgumentException>(() => …)` yoxlayır: içindəki kod məhz bu exception-u atmalıdır, atmasa, test yıxılır.',
      en: 'sometimes the right answer is an exception. `Assert.Throws<ArgumentException>(() => …)` checks that: the code inside has to throw exactly this exception, and if it doesn’t, the test fails.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran endirimi yoxlayır. hansı ədədlərlə?', en: 'kamran is checking the discount. with which numbers?' },
  choices: [
    {
      label: { az: '2 və 10', en: '2 and 10' },
      mood: 'smug',
      says: { az: 'iki şahid. ikisi də təmizdir. iş bağlandı!', en: 'two witnesses. both clean. case closed!' },
      example: unitTests(rows('    [InlineData(2, 4)]\n    [InlineData(10, 18)]'), 'Total: 2, Failed: 0', { rest: discount('>') }),
      meaning: {
        az: 'iki sətir, iki test, ikisi də keçdi. amma `Bill`-də səhv var, bu ədədlər isə ona toxunmur. növbəti düyməyə bas.',
        en: 'two rows, two tests, and both passed. but there is a mistake in `Bill`, these numbers just don’t touch it. press the next button.',
      },
      Picture: EasyRows,
    },
    {
      label: { az: 'sərhəd: 4 və 5', en: 'the border: 4 and 5' },
      mood: 'shocked',
      says: { az: 'beş yalan danışır! bilirdim!', en: 'number five is lying! i knew it!' },
      example: unitTests(rows('    [InlineData(4, 8)]\n    [InlineData(5, 8)]'), 'BillTests.Total_is_right(glasses: 5, expected: 8) [FAIL]\n  Assert.Equal() Failure: Values differ\n  Expected: 8\n  Actual:   10\nTotal: 2, Failed: 1', { rest: discount('>') }),
      meaning: {
        az: 'xUnit hansı sətrin yıxıldığını da yazır: `glasses: 5`. `Bill`-də `glasses > 5` yazılıb (“bütün fayl”-a bax), qayda isə “5-dən başlayaraq” deyir. düzəlişi: `>= 5`.',
        en: 'xUnit also says which row failed: `glasses: 5`. `Bill` says `glasses > 5` (look into “the whole file”), but the rule says “from 5 on”. the fix is `>= 5`.',
      },
      Picture: BorderFails,
    },
    {
      label: { az: 'mənfi ədəd: -1', en: 'a negative number: -1' },
      mood: 'furious',
      says: { az: 'mənfi bir stəkan? səni içəri buraxmıram!', en: 'minus one glass? you’re not coming in!' },
      example: unitTests(testClass(`    [Fact]
    public void Minus_one_is_not_allowed()
    {
        var bill = new Bill();
        Assert.Throws<ArgumentException>(
            () => bill.Total(-1));
    }`), 'Total: 1, Failed: 0', { rest: discount('>=', '        if (glasses < 0)\n        {\n            throw new ArgumentException("no such bill");\n        }\n') }),
      meaning: {
        az: 'burada `Bill`-ə yoxlama əlavə olunub: mənfi ədəddə exception atır. test də məhz bunu gözləyir, ona görə yaşıldır. `() =>` lazımdır ki, method-u biz yox, `Assert.Throws` çağırsın.',
        en: 'here `Bill` got a check: it throws an exception for a negative number. that is what the test expects, so it is green. the `() =>` is there so that `Assert.Throws` calls the method and not we ourselves.',
      },
      Picture: ThrowsRow,
    },
  ],
}

// ---- part 3 ----

const delivery = (lines: string, body: string) => `public class DeliveryTests
{
    [Theory]
${lines}
    public void Delivery(int total, int sum)
    {
        int result = Bill.Deliver(total);
        Assert.Equal(sum, result);
    }
}

public static class Bill
{
${body}
}`
const threeRows = '    [InlineData(10, 13)]\n    [InlineData(19, 22)]\n    [InlineData(20, 20)]'

const testFirst: Part = {
  title: { az: 'TDD: əvvəl test, sonra kod', en: 'TDD: the test first, then the code' },
  paragraphs: [
    {
      az: 'TDD (test-driven development) işin sırasını tərsinə çevirir: əvvəl testi yazırsan, sonra kodu. üç addım təkrarlanır. qırmızı: hələ olmayan davranış üçün test yaz və yıxıldığını gör. yaşıl: testi keçirən ən kiçik kodu yaz. refactor: testlər yaşıl qala-qala kodu səliqəyə sal.',
      en: 'TDD (test-driven development) turns the order around: you write the test first and the code after it. three steps repeat. red: write a test for something that isn’t there yet, and see it fail. green: write the smallest code that makes it pass. refactor: tidy up the code while the tests stay green.',
    },
    {
      az: 'niyə əvvəl qırmızını görmək lazımdır? çünki heç vaxt yıxılmayan test bəlkə də heç nə yoxlamır. qırmızı sübutdur ki, test bu davranışa həqiqətən baxır.',
      en: 'why see it red first? because a test that never failed may not be checking anything. red is the proof that the test really looks at this behaviour.',
    },
    {
      az: 'refactor kodun görünüşünü dəyişir, davranışını yox. bu addımda test qırmızı olsa, davranış dəyişib: son dəyişikliyi geri qaytar və daha kiçik addım at. TDD hər yerdə məcburi deyil. qaydası aydın olan kodda rahatdır, hələ nə istədiyini axtaranda isə mane ola bilər.',
      en: 'refactoring changes how code looks, not what it does. if a test goes red in this step, the behaviour has changed: undo the last change and take a smaller step. TDD is not a must everywhere. it is handy when the rule is clear, and it can get in the way while you are still finding out what you want.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'yeni qayda: çatdırılma 3 manatdır, 20 manatdan başlayaraq pulsuzdur. noxud hansı addımdadır?', en: 'a new rule: delivery costs 3 manat, and it is free from 20 manat on. which step is noxud at?' },
  choices: [
    {
      label: { az: '1. qırmızı', en: '1. red' },
      mood: 'smug',
      says: { az: 'cavab on üçdür! sual nə idi?', en: 'the answer is thirteen! what was the question?' },
      example: unitTests(delivery('    [InlineData(10, 13)]', '    public static int Deliver(int total) =>\n        total;'), 'DeliveryTests.Delivery(total: 10, sum: 13) [FAIL]\n  Assert.Equal() Failure: Values differ\n  Expected: 13\n  Actual:   10\nTotal: 1, Failed: 1'),
      meaning: {
        az: 'noxud kimi cavabı sualdan əvvəl yazdıq: 10 manatlıq sifariş 13 olmalıdır. method var, amma hələ heç nə etmir. test gözlədiyimiz səbəbdən yıxıldı, bu, yaxşı qırmızıdır.',
        en: 'like noxud, we wrote down the answer before the question: an order of 10 has to become 13. the method exists but does nothing yet. the test failed for the reason we expected, and that is a good red.',
      },
      Picture: RedStep,
    },
    {
      label: { az: '2. yaşıl', en: '2. green' },
      mood: 'happy',
      says: { az: 'üç əlavə etdim! keçdi! qurtardıq!', en: 'i added three! it passed! we’re done!' },
      example: unitTests(delivery('    [InlineData(10, 13)]', '    public static int Deliver(int total) =>\n        total + 3;'), 'Total: 1, Failed: 0'),
      meaning: {
        az: 'ən kiçik kod budur, bir test üçün bəs edir. pulsuz çatdırılma hələ yoxdur, çünki onu heç bir test istəməyib. deməli, növbəti qırmızı odur.',
        en: 'this is the smallest code, and for one test it is enough. there is no free delivery yet, because no test has asked for it. so that is the next red.',
      },
      Picture: GreenStep,
    },
    {
      label: { az: '3. yenə qırmızı', en: '3. red again' },
      mood: 'shocked',
      says: { az: 'iyirmi? pulsuz? bunu mənə kim deyəcəkdi?', en: 'twenty? free? who was going to tell me?' },
      example: unitTests(delivery(threeRows, '    public static int Deliver(int total) =>\n        total + 3;'), 'DeliveryTests.Delivery(total: 20, sum: 20) [FAIL]\n  Assert.Equal() Failure: Values differ\n  Expected: 20\n  Actual:   23\nTotal: 3, Failed: 1'),
      meaning: {
        az: 'sərhədin iki tərəfini əlavə etdik: 19 və 20. kod dəyişməyib, 19 onsuz da düzdür, 20 isə yıxıldı. köhnə sətir də qalır: o, birinci qaydanı qoruyur.',
        en: 'we added both sides of the border: 19 and 20. the code is the same, 19 is right already, and 20 failed. the old row stays: it guards the first rule.',
      },
      Picture: RedAgain,
    },
    {
      label: { az: '4. yaşıl, sonra refactor', en: '4. green, then refactor' },
      mood: 'loving',
      says: { az: 'bir sətir! çərçivəyə salın!', en: 'one line! put it in a frame!' },
      example: unitTests(delivery(threeRows, '    public static int Deliver(int total) =>\n        total < 20 ? total + 3 : total;'), 'Total: 3, Failed: 0'),
      meaning: {
        az: 'əvvəl `if` və `else` ilə dörd sətir yazıb yaşıl aldıq, sonra onu bir sətrə yığdıq: `şərt ? a : b` “şərt doğrudursa a, yoxsa b” deməkdir. üç test dəyişiklikdən sonra da keçdi, deməli davranış qaldı. `<` əvəzinə `<=` yazsaydıq, 20 dərhal qırmızı olardı.',
        en: 'first we got to green with an `if` and an `else` on four lines, then we folded that into one: `condition ? a : b` means “a if the condition is true, or else b”. the three tests passed after the change too, so the behaviour is the same. had we written `<=` for `<`, the 20 would have gone red at once.',
      },
      Picture: StillGreen,
    },
  ],
}

// ---- part 4 ----

const till = (free = false) => `public interface ICard
{
    bool Pay(int manat);
}

public class Till
{
    private readonly ICard card;
    public Till(ICard card) { this.card = card; }

    public string Sell(int manat)
    {
${free ? '        if (manat == 0) { return "tea"; }\n' : ''}        return card.Pay(manat) ? "tea" : "no tea";
    }
}`
const fakeCard = `public class FakeCard : ICard
{
    public bool Answer { get; set; }
    public bool Pay(int manat) => Answer;
}`
const cardTest = (name: string, answer: string, expected: string) => testClass(`    [Fact]
    public void ${name}()
    {
        var card = new FakeCard();
        card.Answer = ${answer};
        var till = new Till(card);

        string result = till.Sell(4);
        Assert.Equal("${expected}", result);
    }`, 'TillTests')
const realCard = `public class RealCard : ICard
{
    public bool Pay(int manat)
    {
        // asks the bank over the internet
        // and takes real money
    }
}`

const byHand: Part = {
  title: { az: 'saxta kart: fake', en: 'a card that isn’t real: a fake' },
  paragraphs: [
    {
      az: '`Till` kassadır. constructor-dan `ICard` alır, `Sell(4)` isə `card.Pay(4)` çağırır: `true` gəlsə “tea”, `false` gəlsə “no tea” qaytarır. bunu yoxlamaq üçün əsl bankdan pul çıxarmaq olmaz: yavaşdır, bahadır, bank bağlı da ola bilər.',
      en: '`Till` is the cash desk. it gets an `ICard` through its constructor, and `Sell(4)` calls `card.Pay(4)`: for `true` it returns “tea”, for `false` “no tea”. you can’t take real money from a bank to test this: it is slow, it costs money, and the bank may be closed.',
    },
    {
      az: 'ona görə testdə kartın yerinə fake qoyuruq: eyni interface-li, bizim dediyimizi edən balaca class. “dependency injection” dərsində saxta saat belə idi. bu, `Till` kartı kənardan aldığı üçün mümkündür: içində `new RealCard()` yazsaydı, onu dəyişə bilməzdik.',
      en: 'so in a test we put a fake in place of the card: a small class with the same interface that does what we say. the fake clock in the lesson “dependency injection” was one. it works because `Till` gets the card from outside: if it wrote `new RealCard()` itself, we could not swap it.',
    },
    {
      az: 'fake iki işə yarayır. stub: testə lazım olan cavabı verir, məsələn “kartda pul var”. mock: çağırışları yadda saxlayır və `Assert` məhz onu yoxlayır, məsələn “kart neçə dəfə çağırılıb?”. bu sözləri hər kitabxana bir az başqa cür işlədir, biz Microsoft-un izahını götürmüşük.',
      en: 'a fake can do two jobs. a stub gives the answer that the test needs, like “there is money on the card”. a mock remembers the calls, and the `Assert` looks at exactly that, like “how often was the card used?”. every library uses these words a little differently, we follow the explanation of Microsoft.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə kassanı yoxlayır. hansı kartı götürsün?', en: 'lalə is testing the cash desk. which card does she take?' },
  choices: [
    {
      label: { az: 'pulu olan saxta kart', en: 'a fake with money on it' },
      mood: 'happy',
      says: { az: 'kartondan kart! və çay gəldi!', en: 'a card made of cardboard! and i got tea!' },
      example: unitTests(cardTest('Paid_means_tea', 'true', 'tea') + '\n\n' + fakeCard, 'Total: 1, Failed: 0', { rest: till() }),
      meaning: {
        az: '`FakeCard` burada stub-dır: `Pay` həmişə `Answer`-i qaytarır. `Till` fərqi bilmir, onun üçün bu da bir `ICard`-dır. `Till`-in kodu “bütün fayl”-dadır.',
        en: '`FakeCard` is a stub here: `Pay` always returns `Answer`. `Till` can’t tell the difference, to it this is an `ICard` like any other. the code of `Till` is in “the whole file”.',
      },
      Picture: CardSaysYes,
    },
    {
      label: { az: 'boş saxta kart', en: 'an empty fake' },
      mood: 'crying',
      says: { az: 'pul yoxdur, çay yoxdur. test isə sevinir!', en: 'no money, no tea. and the test is happy!' },
      example: unitTests(cardTest('No_money_no_tea', 'false', 'no tea'), 'Total: 1, Failed: 0', { rest: fakeCard + '\n\n' + till() }),
      meaning: {
        az: 'əsl bankla bu halı yaratmaq çətin olardı: pulu bitmiş kart tapmalı idik. fake ilə bir söz kifayətdir: `false`. pis halları yoxlamaq fake-in ən böyük faydasıdır.',
        en: 'with a real bank this case would be hard to get: we would have to find an empty card. with a fake one word does it: `false`. checking the bad cases is the biggest gift of a fake.',
      },
      Picture: CardSaysNo,
    },
    {
      label: { az: 'çağırışları sayan kart', en: 'a card that counts the calls' },
      mood: 'shocked',
      says: { az: 'pulsuz çaya görə karta toxundular?!', en: 'they used my card for a free tea?!' },
      example: unitTests(testClass(`    [Fact]
    public void Free_tea_needs_no_card()
    {
        var card = new CountingCard();
        new Till(card).Sell(0);
        Assert.Equal(0, card.Calls);
    }`, 'TillTests') + `

public class CountingCard : ICard
{
    public int Calls { get; private set; }
    public bool Pay(int manat)
    {
        Calls++;
        return true;
    }
}`, 'TillTests.Free_tea_needs_no_card [FAIL]\n  Assert.Equal() Failure: Values differ\n  Expected: 0\n  Actual:   1\nTotal: 1, Failed: 1', { rest: till() }),
      meaning: {
        az: 'bu dəfə `Assert` fake-in özünə baxır, deməli o, mock-dur. test əsl səhv tapdı: `Till` 0 manat üçün də karta müraciət edir. düzəlişi `Sell`-in əvvəlində `if (manat == 0) { return "tea"; }` olar.',
        en: 'this time the `Assert` looks at the fake itself, so it is a mock. the test found a real mistake: `Till` uses the card even for 0 manat. the fix would be `if (manat == 0) { return "tea"; }` at the start of `Sell`.',
      },
      Picture: CallsCounted,
    },
    {
      label: { az: 'əsl kart', en: 'the real card' },
      mood: 'furious',
      says: { az: 'hər testdə 4 manatım gedir!', en: 'i lose 4 manat with every test!' },
      example: { language: 'csharp', code: realCard },
      meaning: {
        az: 'bunu işlətmədik, yalnız formasını göstəririk. belə test internetdən və bankdan asılı olardı, bizim kodumuz düz olsa belə, yıxıla bilərdi. əsl hissələrlə yoxlama ayrıca iş növüdür: “integration test və test coverage” dərsi.',
        en: 'we did not run this one, it only shows the shape. such a test would depend on the internet and the bank, and could fail while our code is right. checking with real parts is another kind of work: the lesson “integration testing and test coverage”.',
      },
      Picture: RealCardPicture,
    },
  ],
}

// ---- part 5 ----

const library = '#:package NSubstitute@6.2.0\nusing NSubstitute;\n'
const tillTest = (name: string, body: string) => testClass(`    [Fact]\n    public void ${name}()\n    {\n${body}\n    }`, 'TillTests')

const substitutes: Part = {
  title: { az: 'mocking kitabxanası, və nəyi mock etməmək', en: 'a mocking library, and what not to mock' },
  paragraphs: [
    {
      az: 'fake-lər çoxalanda onları kitabxana düzəldə bilər. biz NSubstitute götürmüşük, Moq və FakeItEasy də məşhurdur. üç ifadə bəs edir: `Substitute.For<ICard>()` saxta kart yaradır, `card.Pay(4).Returns(true)` “4 üçün `true` de” deməkdir, `card.Received(1).Pay(4)` isə yoxlayır: `Pay(4)` düz bir dəfə çağırılıbmı?',
      en: 'when you need many fakes, a library can make them. we use NSubstitute, Moq and FakeItEasy are well known too. three phrases are enough: `Substitute.For<ICard>()` makes a fake card, `card.Pay(4).Returns(true)` means “say `true` for 4”, and `card.Received(1).Pay(4)` checks: was `Pay(4)` called exactly once?',
    },
    {
      az: 'demədiyin çağırışa belə obyekt “boş” cavab verir: `bool` üçün `false`, `int` üçün 0. test gözlənilmədən “no tea” alırsa, çox vaxt səbəb budur: `Returns`-də başqa ədəd yazılıb.',
      en: 'to a call that you said nothing about, such an object gives an “empty” answer: `false` for a `bool`, 0 for an `int`. if a test gets “no tea” out of the blue, this is often why: there is another number in `Returns`.',
    },
    {
      az: 'nəyi mock edəsən? kənarda qalanı: bank, məktub, saat, internet. nəyi mock etməyəsən? yoxladığın class-ın özünü və `Bill` kimi sadə hesablayan class-ları: onların əslini işlət. hər şeyi mock etsən, test sənin kodunu yox, sənin yazdığın cavabları yoxlayır.',
      en: 'what do you mock? things from outside: the bank, the mail, the clock, the internet. what don’t you mock? the very class you are testing, and simple classes that calculate, like `Bill`: use the real ones. if you mock everything, the test checks the answers you wrote and not your code.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo kitabxana ilə saxta kart düzəldir. test nə desin?', en: 'samo makes a fake card with the library. what should the test say?' },
  choices: [
    {
      label: same('`Returns`'),
      mood: 'loving',
      says: { az: 'nə desəm, onu deyir. ideal dost, əzizim.', en: 'it says whatever i say. the ideal friend, my dear.' },
      example: unitTests(tillTest('Paid_means_tea', `        var card = Substitute.For<ICard>();
        card.Pay(4).Returns(true);

        var till = new Till(card);
        string result = till.Sell(4);
        Assert.Equal("tea", result);`), 'Total: 1, Failed: 0', { usings: library, rest: till() }),
      meaning: {
        az: 'əlimizlə yazdığımız `FakeCard` ilə eyni işdir, class isə yazmadıq. `ICard` bir method-ludursa, əl ilə yazmaq da rahatdır. kitabxana böyük interface-lərdə kömək edir.',
        en: 'this does the same as the `FakeCard` we wrote by hand, but without a class. for an `ICard` with one method, writing it by hand is just as handy. the library helps with bigger interfaces.',
      },
      Picture: LibraryCard,
    },
    {
      label: { az: '`Received`, səhv ədədlə', en: '`Received`, with a wrong number' },
      mood: 'shocked',
      says: { az: 'kart yeddi manat görməyib, and içir!', en: 'the card saw no seven manat, it swears!' },
      example: unitTests(tillTest('Card_is_asked_once', `        var card = Substitute.For<ICard>();
        new Till(card).Sell(4);
        card.Received(1).Pay(7);`), 'TillTests.Card_is_asked_once [FAIL]\n  NSubstitute.Exceptions.ReceivedCallsException : Expected to receive exactly 1 call matching:\n  \tPay(7)\n  Actually received no matching calls.\n  Received 1 non-matching call (non-matching arguments indicated with \'*\' characters):\n  \tPay(*4*)\nTotal: 1, Failed: 1', { usings: library, rest: till() }),
      meaning: {
        az: 'xəta mesajı nəyi gözlədiyimizi və əslində nə gəldiyini yazır: `Pay(7)` yox idi, `Pay(4)` var idi. ulduzlar uyğun gəlməyən dəyəri göstərir. `Pay(4)` yazsaq, test keçir.',
        en: 'the message says what we expected and what really came: there was no `Pay(7)`, there was a `Pay(4)`. the stars mark the value that doesn’t fit. with `Pay(4)` the test passes.',
      },
      Picture: NoSuchCall,
    },
    {
      label: { az: 'kassanın özünü də mock etmək', en: 'mocking the cash desk as well' },
      mood: 'smug',
      says: { az: 'özümü özümə təriflətdim. əla rəy yazdım!', en: 'i asked myself for a review. five stars!' },
      example: unitTests(tillTest('Paid_means_tea', `        var till = Substitute.For<ITill>();
        till.Sell(4).Returns("tea");

        string result = till.Sell(4);
        Assert.Equal("tea", result);`), 'Total: 1, Failed: 0', { usings: library, rest: 'public interface ITill\n{\n    string Sell(int manat);\n}\n\npublic class Till : ITill\n{\n    public string Sell(int manat)\n    {\n        throw new Exception("this till is broken");\n    }\n}' }),
      meaning: {
        az: 'test yaşıldır, amma əsl `Till` xarabdır: onun `Sell`-i həmişə exception atır (“bütün fayl”-a bax). test `Till`-i heç çağırmadı, özümüz yazdığımız “tea” sözünü özümüzə qaytardı.',
        en: 'the test is green, but the real `Till` is broken: its `Sell` always throws (look into “the whole file”). the test never called `Till`, it gave us back the word “tea” that we had written ourselves.',
      },
      Picture: FalsePraise,
    },
  ],
}

// ---- part 6 ----

const receipt = `public static class Receipt
{
    public static string For(int manat)
    {
        return $"Thank you! You pay {manat} manat.";
    }
}`
const basket = (word: string) => `public class BasketTests
{
    ${word}List<string> basket = new();

    [Fact]
    public void Tea_goes_in()
    {
        basket.Add("tea");
        Assert.Single(basket);
    }

    [Fact]
    public void Cake_goes_in()
    {
        basket.Add("cake");
        Assert.Single(basket);
    }
}`

const wrongReason: Part = {
  title: { az: 'səhv səbəbdən yıxılan testlər', en: 'tests that fail for the wrong reason' },
  paragraphs: [
    {
      az: 'yaxşı test davranış pozulanda yıxılır. kod düz işləyir, test isə qırmızıdırsa, test lazım olandan çox şeyə baxır. belə testlər tez-tez yıxılır, axırda adam onlara inanmır və əsl səhvi də görmür.',
      en: 'a good test fails when the behaviour is broken. if the code works and the test is red, the test looks at more than it should. such tests fail often, in the end nobody trusts them, and then a real mistake goes unnoticed too.',
    },
    {
      az: 'birinci səbəb: vacib olmayan xırdalığı yoxlamaq. hesabda vacib olan məbləğdir, “Thank you” sözü yox. ona görə bütöv cümləni yox, lazım olan hissəni yoxla: `Assert.Contains("4 manat", text)`. eləcə də içəridə hansı method-un hansı sıra ilə çağırıldığını yox, nəticəni yoxla.',
      en: 'the first reason: checking a detail that doesn’t matter. on a receipt the amount matters, not the words “Thank you”. so check the part you need and not the whole sentence: `Assert.Contains("4 manat", text)`. in the same way check the result, and not which method inside was called in which order.',
    },
    {
      az: 'ikinci səbəb: testlərin bir-birinə toxunması. xUnit hər test üçün class-ın yeni obyektini yaradır, ona görə adi field hər testdə təzədir. `static` field isə hamıya ortaqdır: bir testin izi o birinə keçir. testlərin sırasına da güvənmə.',
      en: 'the second reason: tests that touch each other. xUnit makes a new object of the class for every test, so an ordinary field is fresh each time. but a `static` field is shared by all: what one test leaves behind reaches the next. don’t rely on the order of the tests either.',
    },
    {
      az: 'üçüncü səbəb: dəyişən dünya. `DateTime.Now`, təsadüfi ədəd və ya internet testin içində olsa, kod dəyişmədən nəticə dəyişə bilər: gündüz yaşıl, gecə qırmızı. çarəsi yuxarıdakı fake-dir.',
      en: 'the third reason: a world that changes. with `DateTime.Now`, a random number or the internet inside a test, the result can change while the code stays the same: green by day, red at night. the cure is a fake, like above.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri testləri silkələyir. hansı ayaqda qalır?', en: 'xəzri shakes the tests. which one stays up?' },
  choices: [
    {
      label: { az: 'bütöv cümləni yoxlayan', en: 'the one that checks a whole sentence' },
      mood: 'smug',
      says: { az: 'bir sözü üfürdüm, test yıxıldı! fuu!', en: 'i blew one word away and the test fell! whoosh!' },
      example: unitTests(testClass(`    [Fact]
    public void Receipt_shows_the_sum()
    {
        string text = Receipt.For(4);
        Assert.Equal(
            "Thanks! You pay 4 manat.", text);
    }`, 'ReceiptTests'), 'ReceiptTests.Receipt_shows_the_sum [FAIL]\n  Assert.Equal() Failure: Strings differ\n                  ↓ (pos 5)\n  Expected: "Thanks! You pay 4 manat."\n  Actual:   "Thank you! You pay 4 manat."\n                  ↑ (pos 5)\nTotal: 1, Failed: 1', { rest: receipt }),
      meaning: {
        az: 'kimsə “Thanks!” sözünü “Thank you!” ilə əvəz edib. məbləğ düzdür, test isə qırmızıdır. ox iki mətnin harada ayrıldığını göstərir.',
        en: 'somebody changed “Thanks!” to “Thank you!”. the amount is right, but the test is red. the arrows show where the two texts part.',
      },
      Picture: AnotherWord,
    },
    {
      label: { az: 'yalnız məbləğə baxan', en: 'the one that looks at the amount' },
      mood: 'furious',
      says: { az: 'üfürürəm, üfürürəm… tərpənmir!', en: 'i blow and i blow… it won’t move!' },
      example: unitTests(testClass(`    [Fact]
    public void Receipt_shows_the_sum()
    {
        string text = Receipt.For(4);
        Assert.Contains("4 manat", text);
    }`, 'ReceiptTests'), 'Total: 1, Failed: 0', { rest: receipt }),
      meaning: {
        az: 'eyni kod, amma test yalnız adında yazdığını soruşur: “hesab məbləği göstərir”. diqqət: “14 manat”-ın içində də “4 manat” var. lazım olsa, `" 4 manat"` kimi daha dəqiq yaz.',
        en: 'the same code, but the test only asks what its name says: “the receipt shows the sum”. careful: “14 manat” has “4 manat” inside it as well. if that matters, be more exact, like `" 4 manat"`.',
      },
      Picture: PriceOnly,
    },
    {
      label: { az: 'ortaq səbəti olan', en: 'the ones that share a basket' },
      mood: 'happy',
      says: { az: 'birinin tortunu o birinə apardım!', en: 'i carried one’s cake over to the other!' },
      example: unitTests(basket('static '), 'BasketTests.Tea_goes_in [FAIL]\n  Assert.Single() Failure: The collection contained 2 items\n  Collection: ["cake", "tea"]\nTotal: 2, Failed: 1', { byName: true }),
      meaning: {
        az: 'səbət `static`-dir, yəni bir dənədir. birinci işləyən test bir şey qoydu, ikincisi orada iki şey gördü. xUnit testləri qarışdırır, ona görə hansının yıxılacağı dəyişə bilər: burada onları ad sırası ilə işlətdik. (`Assert.Single` “düz bir element var”, `new()` isə `new List<string>()` deməkdir.)',
        en: 'the basket is `static`, so there is only one. the test that ran first put something in, and the other one found two things. xUnit shuffles the tests, so it can be a different one that fails: here we ran them in the order of their names. (`Assert.Single` means “there is exactly one element”, and `new()` is short for `new List<string>()`.)',
      },
      Picture: SameShelf,
    },
    {
      label: { az: 'hərəsinin öz səbəti olan', en: 'the ones with a basket each' },
      mood: 'crying',
      says: { az: 'hərəsinin öz səbəti var. mənə iş yoxdur.', en: 'a basket for each. nothing left for me to do.' },
      example: unitTests(basket(''), 'Total: 2, Failed: 0'),
      meaning: {
        az: 'yalnız `static` sözünü sildik. xUnit hər test üçün yeni `BasketTests` yaradır, səbət də onunla təzədən başlayır. indi sıra vacib deyil.',
        en: 'all we did was delete the word `static`. xUnit makes a new `BasketTests` for every test, and the basket starts empty with it. now the order doesn’t matter.',
      },
      Picture: OwnShelf,
    },
  ],
}

// ---- questions ----

const shopCode = `var mail = new FakeMail();
var shop = new Shop(mail);

shop.Buy("cake");
shop.Buy("");
Console.WriteLine(mail.Sent);

class Shop
{
    private readonly IMail mail;
    public Shop(IMail mail) { this.mail = mail; }

    public void Buy(string name)
    {
        if (name != "") { mail.Send(name); }
    }
}`
const feeTest = `    [Theory]
    [InlineData(1, 0)]
    [InlineData(3, 2)]
    [InlineData(8, 2)]
    public void Fee_is_right(int km, int expected)
    {
        Assert.Equal(expected, Bike.Fee(km));
    }`

const quiz: Question[] = [
  {
    kind: 'choice', id: 'no-assert', idea: 'assert',
    question: { az: '`Age(2000)` səhv olaraq 0 qaytarır. bu test nə göstərəcək?', en: '`Age(2000)` returns 0, which is wrong. what will this test say?' },
    example: { language: 'csharp', code: '[Fact]\npublic void Age_is_right()\n{\n    var person = new Person();\n    int age = person.Age(2000);\n}' },
    options: [
      { az: 'keçəcək, çünki cavaba heç kim baxmır', en: 'it passes, because nobody looks at the answer' },
      { az: 'yıxılacaq, çünki 0 yaş ola bilməz', en: 'it fails, because an age can’t be 0' },
      { az: 'yıxılacaq, çünki `age` istifadə olunmur', en: 'it fails, because `age` is never used' },
      { az: 'işləməyəcək, çünki parametri yoxdur', en: 'it doesn’t run, because it has no parameter' },
    ],
    explanation: {
      az: '`Assert` yoxdur, deməli müqayisə də yoxdur. belə test yalnız `Age` exception atsa, yıxılardı.',
      en: 'there is no `Assert`, so nothing is compared. a test like this would only fail if `Age` threw an exception.',
    },
  },
  {
    kind: 'choice', id: 'count-the-rows', idea: 'theory',
    question: { az: 'qayda: 3 km-dən başlayaraq 2 manat. neçə test yıxılır?', en: 'the rule: from 3 km on it costs 2 manat. how many tests fail?' },
    example: { language: 'csharp', code: `if (km > 3) { return 2; }  // inside Fee
return 0;

// ---- the test ----
${feeTest.replace(/^ {4}/gm, '')}` },
    options: [same('1'), same('0'), same('2'), same('3')],
    explanation: {
      az: '1 üçün 0, 8 üçün 2 düzdür. 3 üçün isə `3 > 3` doğru deyil, kod 0 qaytarır, gözlənilən 2-dir. `>=` olmalı idi.',
      en: '0 is right for 1, and 2 is right for 8. but for 3, `3 > 3` is not true, so the code returns 0 where 2 is expected. it should say `>=`.',
    },
  },
  {
    kind: 'choice', id: 'which-rows', idea: 'theory',
    question: { az: 'kinoya 18 yaşdan buraxılır. bir səhv qalmasın deyə hansı iki sətir ən faydalıdır?', en: 'a cinema lets people in from the age of 18. which two rows are the most useful?' },
    options: [
      { az: '17 və 18', en: '17 and 18' },
      { az: '5 və 60', en: '5 and 60' },
      { az: '30 və 40', en: '30 and 40' },
      { az: '18 və 90', en: '18 and 90' },
    ],
    explanation: {
      az: 'sərhədin hər iki tərəfi lazımdır. 18 və 90-ın ikisi də “hə”-dir: `> 16` yazılmış səhv kod da onlardan keçərdi.',
      en: 'you need both sides of the border. for 18 and 90 the answer is yes both times: even wrong code that says `> 16` would pass.',
    },
  },
  {
    kind: 'choice', id: 'tdd-first-step', idea: 'tdd',
    question: { az: 'TDD ilə `Tip()` method-unu yazırsan. testi yazdın. indi nə edirsən?', en: 'you are writing a method `Tip()` with TDD. the test is written. what now?' },
    options: [
      { az: 'testi işlədib qırmızı olduğunu görürsən', en: 'you run the test and see it red' },
      { az: '`Tip()`-in bütün qaydalarını birdən yazırsan', en: 'you write all the rules of `Tip()` at once' },
      { az: 'testi silib kodu yazmağa başlayırsan', en: 'you delete the test and start on the code' },
      { az: '`Tip()`-i refactor edib səliqəyə salırsan', en: 'you refactor `Tip()` to make it tidy' },
    ],
    explanation: {
      az: 'qırmızı göstərir ki, test həqiqətən nəyisə yoxlayır. sonra onu keçirən ən kiçik kod gəlir, refactor isə yaşıldan sonra.',
      en: 'red shows that the test really checks something. then comes the smallest code that makes it pass, and refactoring comes after green.',
    },
  },
  {
    kind: 'choice', id: 'red-in-refactor', idea: 'tdd',
    question: { az: 'testlər yaşıl idi. kodu “yalnız səliqəyə saldın”, ikisi qırmızı oldu. bu nə deməkdir?', en: 'the tests were green. you “only tidied up” the code, and two went red. what does that mean?' },
    options: [
      { az: 'davranış dəyişib, son addımı geri qaytar', en: 'the behaviour changed, undo the last step' },
      { az: 'refactor-dan sonra bu normaldır, davam et', en: 'that is normal after refactoring, carry on' },
      { az: 'testlər köhnəlib, `Expected`-i dəyiş', en: 'the tests are old, change what they expect' },
      { az: 'xUnit sıranı qarışdırıb, yenidən işlət', en: 'xUnit mixed up the order, run them again' },
    ],
    explanation: {
      az: 'refactor davranışı saxlamalıdır. `Expected`-i dəyişmək yalnız qayda özü dəyişəndə düzdür.',
      en: 'refactoring has to keep the behaviour. changing the expected value is only right when the rule itself has changed.',
    },
  },
  {
    kind: 'output', id: 'fake-counts', idea: 'fake',
    example: csharp(`${shopCode}

interface IMail { void Send(string text); }

class FakeMail : IMail
{
    public int Sent { get; private set; }
    public void Send(string text) { Sent++; }
}`, '1', shopCode),
    explanation: {
      az: '`FakeMail` heç nə göndərmir, yalnız `Sent`-i artırır. boş ad üçün `Send` çağırılmır, ona görə 1. (`class Shop(IMail mail)` constructor-un qısa yazılışıdır.)',
      en: '`FakeMail` sends nothing, it only adds one to `Sent`. for an empty name `Send` is not called, so it is 1. (`class Shop(IMail mail)` is a short way to write a constructor.)',
    },
  },
  {
    kind: 'choice', id: 'stub-or-mock', idea: 'fake',
    question: { az: 'bu testdə `sms` obyekti nə rolundadır?', en: 'which role does the object `sms` play in this test?' },
    example: { language: 'csharp', code: 'var sms = new FakeSms();\nvar taxi = new Taxi(sms);\n\ntaxi.Arrive();\n\nAssert.Equal(1, sms.Sent);' },
    options: [
      { az: 'mock: `Assert` onun aldığı çağırışlara baxır', en: 'a mock: the `Assert` looks at the calls it got' },
      { az: 'stub: `Taxi`-yə lazım olan cavabı verir', en: 'a stub: it gives `Taxi` an answer it needs' },
      { az: 'yoxlanan kod: test onun üçün yazılıb', en: 'the tested code: the test was written for it' },
      { az: 'əsl telefon: SMS həqiqətən gedir', en: 'a real phone: the SMS really goes out' },
    ],
    explanation: {
      az: 'fərq `Assert`-dədir. stub yalnız cavab verir, mock-un özü yoxlanır. yoxlanan kod isə `Taxi`-dir.',
      en: 'the `Assert` makes the difference. a stub only answers, a mock is looked at itself. the code under test is `Taxi`.',
    },
  },
  {
    kind: 'choice', id: 'button-text', idea: 'wrong-reason',
    question: { az: 'endirim düz hesablanır. dizayner “Sale!” sözünü “SALE” etdi və endirim testi yıxıldı. testi necə düzəltmək lazımdır?', en: 'the discount is right. a designer changed “Sale!” to “SALE”, and the test of the discount failed. how should the test change?' },
    options: [
      { az: 'bütün mətni yox, endirimin məbləğini yoxlasın', en: 'it should check the amount and not the whole text' },
      { az: 'hər mümkün yazılış üçün bir `[InlineData]` alsın', en: 'it should get an `[InlineData]` for every spelling' },
      { az: '`Assert` silinsin ki, bir də yıxılmasın', en: 'its `Assert` should go, so that it never fails again' },
      { az: 'yıxılanda özü bir də işləsin', en: 'it should run once more by itself when it fails' },
    ],
    explanation: {
      az: 'test adında yazılanı yoxlamalıdır. sözlər dəyişə bilər, qayda isə məbləğdədir.',
      en: 'a test should check what its name says. words may change, the rule is in the amount.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-three-steps', idea: 'assert',
    question: { az: 'arrange, act, assert nədir?', en: 'what are arrange, act and assert?' },
    options: [
      { az: 'testin üç addımı: hazırla, çağır, yoxla', en: 'the three steps of a test: prepare, call, check' },
      { az: 'xUnit-in tanıdığı üç cür test növü', en: 'the three kinds of test that xUnit knows' },
      { az: 'TDD-də rənglərin dəyişmə sırası', en: 'the order in which the colours change in TDD' },
    ],
    explanation: { az: 'TDD-nin addımları qırmızı, yaşıl və refactor-dur.', en: 'the steps of TDD are red, green and refactor.' },
  },
  {
    kind: 'choice', id: 'k-fact-theory', idea: 'theory',
    question: { az: '`[Fact]` ilə `[Theory]`-nin fərqi nədir?', en: 'what is the difference between `[Fact]` and `[Theory]`?' },
    options: [
      { az: '`[Theory]` hər məlumat sətri üçün ayrıca işləyir', en: 'a `[Theory]` runs once for every row of data' },
      { az: '`[Theory]` yıxılsa da, yaşıl sayılır', en: 'a `[Theory]` counts as green even when it fails' },
      { az: '`[Fact]` yalnız exception-ları yoxlayır', en: 'a `[Fact]` only checks exceptions' },
    ],
    explanation: { az: '`[Fact]`-in parametri yoxdur və bir dəfə işləyir.', en: 'a `[Fact]` has no parameters and runs once.' },
  },
  {
    kind: 'choice', id: 'k-why-fake', idea: 'fake',
    question: { az: 'unit testdə bankın yerinə niyə fake qoyulur?', en: 'why does a unit test use a fake for the bank?' },
    options: [
      { az: 'test tez, pulsuz və həmişə eyni nəticəli olsun', en: 'to keep the test quick, free and repeatable' },
      { az: 'çünki interface-in əsl class-ı ola bilməz', en: 'because an interface can’t have a real class' },
      { az: 'bankın öz kodunu da yoxlamaq üçün', en: 'to check the code of the bank as well' },
    ],
    explanation: { az: 'həm də pis halları yaratmaq rahatdır: “kartda pul yoxdur”.', en: 'it also makes the bad cases easy: “there is no money on the card”.' },
  },
  {
    kind: 'choice', id: 'k-mock-all', idea: 'fake',
    question: { az: 'yoxladığın class-ın özünü mock etsən, nə olar?', en: 'what happens if you mock the very class you are testing?' },
    options: [
      { az: 'test öz yazdığın cavabı yoxlayar', en: 'the test checks the answer you wrote yourself' },
      { az: 'test daha dəqiq və etibarlı olar', en: 'the test gets more exact and reliable' },
      { az: 'kitabxana səhvləri özü düzəldər', en: 'the library repairs the mistakes by itself' },
    ],
    explanation: { az: 'əsl kod heç çağırılmır, ona görə xarab olsa da, test yaşıldır.', en: 'the real code is never called, so the test is green even if it is broken.' },
  },
]

// ---- mistakes ----

const compareTest = (line: string) => testClass(`    [Fact]
    public void Two_glasses_cost_four()
    {
        int total = new Bill().Total(2);
        ${line}
    }`)
const formula = (body: string) => testClass(`    [Fact]
    public void Three_glasses_cost_six()
    {
        int glasses = 3;
        int total = new Bill().Total(glasses);
        ${body}
    }`)

export const lesson: Lesson = {
  mainIdea: {
    az: 'unit test kodun bir hissəsini çağırıb cavabını yoxlayır, ona görə hər dəyişiklikdən sonra nəyin pozulduğunu saniyələr içində bilirsən.',
    en: 'a unit test calls one piece of your code and checks the answer, so after every change you know within seconds what broke.',
  },
  opening: {
    cast: { left: 'lale', behind: 'noxud', right: 'dolma' },
    Props: BillProps,
    shots: [
      { seconds: 2, speaker: 'noxud', text: { az: 'hesabı düzəltdim! bir rəqəm dəyişdim!', en: 'i fixed the bill! i changed one digit!' }, moods: { noxud: 'smug', lale: 'happy', dolma: 'sleepy' } },
      { seconds: 2, speaker: 'lale', text: { az: 'beş çay içdilər… sıfır manat?', en: 'they had five teas… zero manat?' }, moods: { lale: 'shocked', noxud: 'calm', dolma: 'sleepy' } },
      { seconds: 2.2, speaker: 'noxud', text: { az: 'bir çay düz çıxır! özüm yoxladım!', en: 'one tea comes out right! i checked!' }, moods: { noxud: 'happy', lale: 'furious', dolma: 'sleepy' } },
      { seconds: 1.8, speaker: 'lale', text: { az: 'bəs beşi kim yoxladı?', en: 'and who checked five?' }, moods: { lale: 'furious', noxud: 'shocked', dolma: 'calm' } },
      { seconds: 1.6, speaker: 'dolma', text: { az: 'qonaq.', en: 'the guest.' }, moods: { dolma: 'calm', lale: 'crying', noxud: 'crying' } },
    ],
  },
  parts: [firstTest, manyRows, testFirst, byHand, substitutes, wrongReason],
  mistakes: [
    {
      title: { az: '`Assert.Equal`-da yerləri dəyişmək', en: 'the wrong order in `Assert.Equal`' },
      wrong: unitTests(compareTest('Assert.Equal(total, 4);'), 'BillTests.Two_glasses_cost_four [FAIL]\n  Assert.Equal() Failure: Values differ\n  Expected: 6\n  Actual:   4\nTotal: 1, Failed: 1', { rest: simpleBill(3) }),
      right: unitTests(compareTest('Assert.Equal(4, total);'), 'BillTests.Two_glasses_cost_four [FAIL]\n  Assert.Equal() Failure: Values differ\n  Expected: 4\n  Actual:   6\nTotal: 1, Failed: 1', { rest: simpleBill(3) }),
      why: {
        az: 'kodda səhv var, hər iki test onu tapır. amma birincinin mesajı tərsinə danışır: guya biz 6 gözləmişik. birinci yerdə gözlənilən dəyər durur. xUnit-in öz xəbərdarlığı da var, build edəndə çıxır: `xUnit2000`.',
        en: 'there is a mistake in the code, and both tests find it. but the message of the first one is backwards: as if we had expected a 6. the expected value goes first. xUnit has a warning for this when you build: `xUnit2000`.',
      },
    },
    {
      title: { az: 'düsturu testə köçürmək', en: 'copying the formula into the test' },
      wrong: unitTests(formula('Assert.Equal(glasses + 2, total);'), 'Total: 1, Failed: 0', { rest: 'public class Bill\n{\n    public int Total(int glasses)\n    {\n        return glasses + 2;\n    }\n}' }),
      right: unitTests(formula('Assert.Equal(6, total);'), 'BillTests.Three_glasses_cost_six [FAIL]\n  Assert.Equal() Failure: Values differ\n  Expected: 6\n  Actual:   5\nTotal: 1, Failed: 1', { rest: 'public class Bill\n{\n    public int Total(int glasses)\n    {\n        return glasses + 2;\n    }\n}' }),
      why: {
        az: '`Bill`-də `*` əvəzinə `+` yazılıb. test eyni səhvi təkrarlayırsa, ikisi razılaşır və yaşıl olur. gözlənilən ədədi qaydadan özün hesabla və hazır yaz.',
        en: '`Bill` has a `+` where a `*` should be. if the test repeats the same mistake, the two agree, and it is green. work out the expected number yourself from the rule, and write it down.',
      },
    },
    {
      title: { az: '`[Fact]` yazmağı unutmaq', en: 'forgetting `[Fact]`' },
      wrong: unitTests(testClass(`    [Fact]
    public void One_glass_costs_two()
    {
        Assert.Equal(2, new Bill().Total(1));
    }

    public void Two_glasses_cost_four()
    {
        Assert.Equal(4, new Bill().Total(2));
    }`), 'Total: 1, Failed: 0', { rest: simpleBill(2).replace('return glasses * 2;', 'return glasses + 1;') }),
      right: unitTests(testClass(`    [Fact]
    public void One_glass_costs_two()
    {
        Assert.Equal(2, new Bill().Total(1));
    }

    [Fact]
    public void Two_glasses_cost_four()
    {
        Assert.Equal(4, new Bill().Total(2));
    }`), 'BillTests.Two_glasses_cost_four [FAIL]\n  Assert.Equal() Failure: Values differ\n  Expected: 4\n  Actual:   3\nTotal: 2, Failed: 1', { rest: simpleBill(2).replace('return glasses * 2;', 'return glasses + 1;') }),
      why: {
        az: '`[Fact]` olmasa, bu, adi method-dur və xUnit onu işlətmir. xəta da yoxdur, yalnız build vaxtı `xUnit1013` xəbərdarlığı çıxır. `Total` ədədinə bax: yazdığın testlərin sayı ilə eynidirmi?',
        en: 'without `[Fact]` it is an ordinary method, and xUnit doesn’t run it. there is no error either, only the warning `xUnit1013` when you build. look at the number after `Total`: is it the number of tests you wrote?',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'arrange: hazırla. act: çağır. assert: yoxla', en: 'arrange: prepare. act: call. assert: check' },
      { az: '`Assert.Equal(gözlənilən, alınan)`: gözlənilən əvvəldə', en: '`Assert.Equal(expected, actual)`: the expected value first' },
      { az: '`[Theory]` və `[InlineData]`: bir test, çox sətir. sərhədin iki tərəfini yoxla', en: '`[Theory]` and `[InlineData]`: one test, many rows. check both sides of a border' },
      { az: 'TDD: qırmızı, yaşıl, refactor', en: 'TDD: red, green, refactor' },
      { az: 'fake kənardakı şeyi əvəz edir. stub cavab verir, mock-un çağırışları yoxlanır', en: 'a fake stands in for something outside. a stub answers, the calls of a mock are checked' },
      { az: 'yoxladığın class-ı və sadə hesablayan class-ları mock etmə', en: 'don’t mock the class you test, or simple classes that calculate' },
      { az: 'nəticəni yoxla, xırdalığı yox. testlər bir-birindən asılı olmasın', en: 'check the result and not the details. tests must not depend on each other' },
    ],
  },
  game: {
    kind: 'order',
    task: {
      az: 'test dağılıb! sətirləri düz: əvvəl işarə və ad, sonra arrange, act, assert.',
      en: 'the test fell apart! put the lines in order: first the mark and the name, then arrange, act and assert.',
    },
    lines: [
      '[Fact]',
      'public void Two_cakes_are_two()',
      '{',
      '    var basket = new Basket();',
      '    basket.Add("cake", 2);',
      '    Assert.Equal(2, basket.Count);',
      '}',
    ],
    explanation: {
      az: 'səbət yaranmasa, ona tort qoymaq olmaz. tort qoyulmasa, yoxlamağa nəticə yoxdur. `[Fact]` isə method-un üstündə durur.',
      en: 'you can’t put a cake into a basket that isn’t there yet, and without the cake there is no result to check. `[Fact]` stands above the method.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: unit testing C# with dotnet test and xUnit', url: 'https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-csharp-with-xunit' },
    { title: 'Microsoft Learn: best practices for unit tests (fake, stub, mock)', url: 'https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-best-practices' },
    { title: 'xUnit.net: getting started with v3', url: 'https://xunit.net/docs/getting-started/v3/getting-started' },
    { title: 'xUnit.net: shared context, a new object for every test', url: 'https://xunit.net/docs/shared-context' },
    { title: 'NSubstitute: getting started', url: 'https://nsubstitute.github.io/help/getting-started/' },
  ],
}
