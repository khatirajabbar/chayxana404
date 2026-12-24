import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  AndFirst, BetweenTwo, BracketsFirst, CapitalC, CapitalTea, CheapFirst, DearFirst, EqualsNull, EveryColumn, FromTwoToThree, IsNull,
  LongMenuProps, NoSuchColumn, NotTea, NotThatPhone, OnTheList, OneOrOther, OnlyTea, OnlyTheTop, OrMissing, StartsWithC, TwoColumns,
  TwoGlasses, TwoRules, UnderFour,
} from './pictures'
import { teaHouse } from './teaHouse'

// Everything typed after the code was printed by a real run on PostgreSQL 16.
const sql = (code: string, prints: string, setup = teaHouse) => ({ language: 'sql', code, prints, setup }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const menu = 'SELECT name, price\nFROM drinks\n'
const phones = 'SELECT name, phone\nFROM guests\n'

const select: Part = {
  title: { az: '`SELECT`: hansı sütunlar?', en: '`SELECT`: which columns?' },
  paragraphs: [
    {
      az: 'database-ə verilən suala query, yəni sorğu deyilir. `SELECT`-dən sonra görmək istədiyin sütunları, `FROM`-dan sonra cədvəli yazırsan. cavab da cədvələ oxşayır, amma heç yerdə saxlanmır: `SELECT` yalnız baxır, heç nəyi dəyişmir.',
      en: 'a question for the database is called a query. after `SELECT` you write the columns you want to see, and after `FROM` the table. the answer looks like a table too, but it is not saved anywhere: `SELECT` only looks and changes nothing.',
    },
    {
      az: '`*` “bütün sütunlar” deməkdir. baxmaq üçün rahatdır, amma proqramda lazım olan sütunların adını yaz: artıq məlumat daşınmır və cədvələ təzə sütun gələndə nəticə dəyişmir.',
      en: '`*` means “all columns”. it is handy for a look, but in a program write the names of the columns you need: no extra data travels, and the result stays the same when the table gets a new column.',
    },
    {
      az: 'sütunla hesab da aparmaq olar: `price * 2`. `AS` nəticədəki sütuna ad verir.',
      en: 'you can also calculate with a column: `price * 2`. `AS` gives the column in the result a name.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo menyunu oxuyur. ondan nə istəyək?', en: 'samo is reading the menu aloud. what do we ask for?' },
  choices: [
    {
      label: { az: 'iki sütun', en: 'two columns' },
      mood: 'calm',
      says: { az: 'ad və qiymət. nömrələr özümdə qalsın.', en: 'names and prices. i keep the numbers to myself.' },
      example: sql('SELECT name, price\nFROM drinks;', '  name   | price\n---------+-------\n tea     |  2.00\n coffee  |  4.50\n cocoa   |  3.50\n sherbet |  3.00'),
      meaning: {
        az: '`id` cədvəldə durur, amma soruşmadıq, ona görə nəticədə yoxdur. sətirlərin hamısı gəldi: onları hələ seçməmişik.',
        en: '`id` is still in the table, but we did not ask for it, so it is not in the result. all the rows came: we have not chosen among them yet.',
      },
      Picture: TwoColumns,
    },
    {
      label: { az: '`*`, hamısı', en: '`*`, all of them' },
      mood: 'furious',
      says: { az: 'hamısını oxuyum?! boğazım qurudu!', en: 'read all of it?! my throat is dry!' },
      example: sql('SELECT *\nFROM drinks;', ' id |  name   | price\n----+---------+-------\n  1 | tea     |  2.00\n  2 | coffee  |  4.50\n  3 | cocoa   |  3.50\n  4 | sherbet |  3.00'),
      meaning: {
        az: 'sütunlar cədvəl yaradılanda yazılan sıra ilə gəldi. sətirlərin sırasına isə database söz vermir, bu, dərsin axırıncı hissəsindədir.',
        en: 'the columns came in the order they have in the table. the order of the rows is something the database does not promise, more about that in the last part.',
      },
      Picture: EveryColumn,
    },
    {
      label: { az: 'iki stəkanın qiyməti', en: 'the price of two glasses' },
      mood: 'happy',
      says: { az: 'ikisini götür! hesabı artıq hazırdır.', en: 'take two! the sum is already done.' },
      example: sql('SELECT name, price * 2 AS for_two\nFROM drinks;', '  name   | for_two\n---------+---------\n tea     |    4.00\n coffee  |    9.00\n cocoa   |    7.00\n sherbet |    6.00'),
      meaning: {
        az: 'hesab hər sətir üçün ayrıca aparıldı. `drinks`-dəki qiymətlər isə dəyişmədi: `for_two` yalnız bu nəticədə var.',
        en: 'the sum was done for every row on its own. the prices in `drinks` did not change: `for_two` only exists in this result.',
      },
      Picture: TwoGlasses,
    },
    {
      label: { az: 'olmayan sütun', en: 'a column that isn’t there' },
      mood: 'shocked',
      says: { az: '“cost”? menyumda belə söz yoxdur!', en: '“cost”? there is no such word on my menu!' },
      example: sql('SELECT name, cost\nFROM drinks;', 'ERROR:  column "cost" does not exist'),
      meaning: {
        az: 'sütunun adı `price`-dır. database oxşar adı təxmin etmir. bir ad səhvdirsə, sorğunun heç bir hissəsi işləmir.',
        en: 'the column is called `price`. the database does not guess a similar name. one wrong name, and no part of the query runs.',
      },
      Picture: NoSuchColumn,
    },
  ],
}

const where: Part = {
  title: { az: '`WHERE`: hansı sətirlər?', en: '`WHERE`: which rows?' },
  paragraphs: [
    {
      az: '`WHERE`-dən sonra şərt yazılır. database onu hər sətir üçün yoxlayır və yalnız cavabı `true` olan sətirləri göstərir. LINQ-dəki `Where` də belə işləyirdi.',
      en: 'after `WHERE` comes a condition. the database checks it for every row and shows only the rows where the answer is `true`. `Where` in LINQ worked the same way.',
    },
    {
      az: 'müqayisə işarələri C#-dan tanışdır: `<`, `>`, `<=`, `>=`. ikisi fərqlidir: “bərabərdir” bir `=`, “bərabər deyil” isə `<>` ilə yazılır (`!=` də işləyir).',
      en: 'you know the signs from C#: `<`, `>`, `<=`, `>=`. two are different: “equal” is a single `=`, and “not equal” is `<>` (`!=` works too).',
    },
    {
      az: 'mətn tək dırnaqda durur və böyük hərflə kiçik hərf fərqlidir: PostgreSQL üçün `\'tea\'` ilə `\'Tea\'` eyni deyil. MySQL və SQL Server-də bu, ayarlardan asılıdır.',
      en: 'a text stands in single quotes, and capital letters count: to PostgreSQL, `\'tea\'` and `\'Tea\'` are not the same. in MySQL and SQL Server this depends on the settings.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran menyuda şübhəliləri süzür:', en: 'kamran is narrowing down the suspects on the menu:' },
  choices: [
    {
      label: same('`price < 4`'),
      mood: 'calm',
      says: { az: 'qəhvə bahadır. siyahıdan çıxdı.', en: 'coffee is too expensive. off the list.' },
      example: sql(menu + 'WHERE price < 4;', '  name   | price\n---------+-------\n tea     |  2.00\n cocoa   |  3.50\n sherbet |  3.00'),
      meaning: {
        az: '`coffee` üçün `4.50 < 4` sualının cavabı `false` oldu. o, cədvəldən silinmədi, yalnız bu cavabda yoxdur.',
        en: 'for `coffee`, the answer to `4.50 < 4` was `false`. it was not deleted from the table, it is only missing from this answer.',
      },
      Picture: UnderFour,
    },
    {
      label: same("`name = 'tea'`"),
      mood: 'smug',
      says: { az: 'tapdım. hər səhər gördüyüm həmin çay.', en: 'got it. the same tea i see every morning.' },
      example: sql(menu + "WHERE name = 'tea';", ' name | price\n------+-------\n tea  |  2.00'),
      meaning: {
        az: 'burada `=` heç nə yazmır, müqayisə edir. C#-da bunun üçün `==` lazım idi.',
        en: 'here `=` does not store anything, it compares. in C# you needed `==` for that.',
      },
      Picture: OnlyTea,
    },
    {
      label: same("`name <> 'tea'`"),
      mood: 'happy',
      says: { az: 'çayın alibisi var. qalanlar dursun!', en: 'the tea has an alibi. the rest stay here!' },
      example: sql(menu + "WHERE name <> 'tea';", '  name   | price\n---------+-------\n coffee  |  4.50\n cocoa   |  3.50\n sherbet |  3.00'),
      meaning: {
        az: '`<>` “bərabər deyil” deməkdir: çaydan başqa hamısı gəldi.',
        en: '`<>` means “not equal”: everything came except the tea.',
      },
      Picture: NotTea,
    },
    {
      label: same("`name = 'Tea'`"),
      mood: 'shocked',
      says: { az: 'çay yoxa çıxıb! bir hərfə görə!', en: 'the tea has vanished! because of one letter!' },
      example: sql(menu + "WHERE name = 'Tea';", ' name | price\n------+-------'),
      meaning: {
        az: 'xəta yoxdur, sətir də yoxdur: cədvəldə `Tea` yazılmayıb. boş nəticə görəndə əvvəl dəyərin düz yazılışına bax.',
        en: 'no error, but no rows either: there is no `Tea` in the table. when a result is empty, first check how you spelled the value.',
      },
      Picture: CapitalTea,
    },
  ],
}

const teaOrCoffee = "WHERE name = 'tea'\n  OR name = 'coffee'\n  AND price > 3;"

const combine: Part = {
  title: { az: '`AND`, `OR` və mötərizə', en: '`AND`, `OR` and brackets' },
  paragraphs: [
    {
      az: 'bir neçə şərti birləşdirmək olar. `AND` hər iki şərtin, `OR` isə heç olmasa birinin `true` olmasını istəyir. `NOT` cavabı tərsinə çevirir. C#-dakı `&&`, `||` və `!` kimidir.',
      en: 'you can join several conditions. `AND` wants both to be `true`, `OR` wants at least one. `NOT` turns the answer around. they are like `&&`, `||` and `!` in C#.',
    },
    {
      az: 'tələ budur: `AND` həmişə `OR`-dan əvvəl hesablanır, necə ki vurma toplamadan əvvəl gəlir. ikisi bir yerdədirsə, fikrini mötərizə ilə göstər.',
      en: 'here is the trap: `AND` is worked out before `OR`, just as multiplication comes before addition. if you use both, show what you mean with brackets.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz sifarişi dəqiqləşdirir:', en: 'nərgiz wants to know exactly what you want:' },
  choices: [
    {
      label: same('`AND`'),
      mood: 'calm',
      says: { az: 'nə ucuz, nə baha. aydındır.', en: 'not cheap, not expensive. got it.' },
      example: sql(menu + 'WHERE price > 2 AND price < 4;', '  name   | price\n---------+-------\n cocoa   |  3.50\n sherbet |  3.00'),
      meaning: {
        az: 'çay birinci şərtdən keçmədi: `2.00 > 2` sualının cavabı `false`-dur. qəhvə ikincidən keçmədi. qalan ikisi hər iki şərtə uyğundur.',
        en: 'the tea failed the first condition: `2.00 > 2` is `false`. the coffee failed the other one. the two that are left fit both.',
      },
      Picture: BetweenTwo,
    },
    {
      label: same('`OR`'),
      mood: 'happy',
      says: { az: 'ya çay, ya da bahalı bir şey. zövqə bax!', en: 'tea, or something expensive. what taste!' },
      example: sql(menu + "WHERE name = 'tea' OR price > 4;", '  name  | price\n--------+-------\n tea    |  2.00\n coffee |  4.50'),
      meaning: {
        az: 'çay adına, qəhvə qiymətinə görə keçdi. sətrə bir uyğun şərt bəs edir.',
        en: 'the tea got in by its name, the coffee by its price. one fitting condition is enough for a row.',
      },
      Picture: OneOrOther,
    },
    {
      label: { az: 'mötərizəsiz', en: 'without brackets' },
      mood: 'shocked',
      says: { az: '3-dən bahalı dedin. çay burada nə gəzir?', en: 'you said over 3. what is the tea doing here?' },
      example: sql(menu + teaOrCoffee, '  name  | price\n--------+-------\n tea    |  2.00\n coffee |  4.50'),
      meaning: {
        az: 'əvvəl `AND` hesablandı: “qəhvədir və 3-dən bahadır”. sonra `OR` çayı heç bir qiymət şərti olmadan buraxdı.',
        en: '`AND` was worked out first: “it is coffee and costs more than 3”. then `OR` let the tea in, without any condition on its price.',
      },
      Picture: AndFirst,
    },
    {
      label: { az: 'mötərizə ilə', en: 'with brackets' },
      mood: 'smug',
      says: { az: 'mötərizə qoydum, mübahisə bitdi.', en: 'brackets on, argument over.' },
      example: sql(menu + "WHERE (name = 'tea'\n  OR name = 'coffee')\n  AND price > 3;", '  name  | price\n--------+-------\n coffee |  4.50'),
      meaning: {
        az: 'indi əvvəl “çay və ya qəhvə” seçilir, sonra qiymət hər ikisi üçün yoxlanır. çay 2 manatdır, ona görə keçmədi.',
        en: 'now “tea or coffee” is chosen first, and then the price is checked for both. the tea costs 2, so it did not get in.',
      },
      Picture: BracketsFirst,
    },
  ],
}

const shortcuts: Part = {
  title: { az: '`BETWEEN`, `IN` və `LIKE`', en: '`BETWEEN`, `IN` and `LIKE`' },
  paragraphs: [
    {
      az: 'tez-tez verilən suallar üçün qısa yazılış var. `BETWEEN 2 AND 3` “2-dən 3-ə qədər” deməkdir, 2 və 3 özləri də daxildir. `IN (...)` dəyərin siyahıda olub-olmadığını yoxlayır, uzun `OR` zəncirini əvəz edir.',
      en: 'questions that come up often have a short form. `BETWEEN 2 AND 3` means “from 2 to 3”, and 2 and 3 themselves count too. `IN (...)` checks whether a value is on a list, and replaces a long chain of `OR`s.',
    },
    {
      az: '`LIKE` mətnin bir hissəsinə baxır. `%` “burada istənilən qədər istənilən işarə ola bilər” deməkdir, heç biri də olar. `_` isə düz bir işarənin yeridir.',
      en: '`LIKE` looks at a part of a text. `%` means “any characters can stand here, as many as you like”, also none. `_` is the place of exactly one character.',
    },
    {
      az: '`LIKE` da böyük və kiçik hərfi ayırır. PostgreSQL-də fərq qoymayan yazılış `ILIKE`-dır, o, SQL standartında yoxdur, PostgreSQL-in əlavəsidir.',
      en: '`LIKE` cares about capital letters as well. PostgreSQL also has `ILIKE`, which doesn’t. it is not in the SQL standard, PostgreSQL added it.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud dadlı sətirləri iyləyib tapır:', en: 'noxud sniffs out the tasty rows:' },
  choices: [
    {
      label: same('`BETWEEN 2 AND 3`'),
      mood: 'happy',
      says: { az: 'iki də, üç də mənimdir!', en: 'the two is mine, and the three as well!' },
      example: sql(menu + 'WHERE price BETWEEN 2 AND 3;', '  name   | price\n---------+-------\n tea     |  2.00\n sherbet |  3.00'),
      meaning: {
        az: 'bu, `price >= 2 AND price <= 3` ilə eynidir. ona görə 2.00 da, 3.00 da keçdi.',
        en: 'this is the same as `price >= 2 AND price <= 3`. that is why both 2.00 and 3.00 got in.',
      },
      Picture: FromTwoToThree,
    },
    {
      label: same("`IN ('tea', 'cocoa')`"),
      mood: 'loving',
      says: { az: 'siyahım qısadır: içim və yenə içim.', en: 'my list is short: drink, and drink again.' },
      example: sql(menu + "WHERE name IN ('tea', 'cocoa');", ' name  | price\n-------+-------\n tea   |  2.00\n cocoa |  3.50'),
      meaning: {
        az: '`name = \'tea\' OR name = \'cocoa\'` yazmaq kimidir. tərsi də var: `NOT IN`.',
        en: 'it is like writing `name = \'tea\' OR name = \'cocoa\'`. the opposite exists too: `NOT IN`.',
      },
      Picture: OnTheList,
    },
    {
      label: same("`LIKE 'c%'`"),
      mood: 'smug',
      says: { az: '“c” iyi gəlir. dalı məni maraqlandırmır.', en: 'i smell a “c”. the rest i don’t care about.' },
      example: sql(menu + "WHERE name LIKE 'c%';", '  name  | price\n--------+-------\n coffee |  4.50\n cocoa  |  3.50'),
      meaning: {
        az: '`c` ilə başlayan hər ad uyğundur. `\'%c%\'` yazsaydıq, `c` adın istənilən yerində ola bilərdi.',
        en: 'every name that starts with `c` fits. with `\'%c%\'` the `c` could stand anywhere in the name.',
      },
      Picture: StartsWithC,
    },
    {
      label: same("`LIKE 'C%'`"),
      mood: 'crying',
      says: { az: 'böyük “C” yoxdur?! ac qaldım!', en: 'no big “C”?! i’m starving!' },
      example: sql(menu + "WHERE name LIKE 'C%';", ' name | price\n------+-------'),
      meaning: {
        az: 'adların hamısı kiçik hərflədir, ona görə heç biri uyğun gəlmədi. `ILIKE \'C%\'` yazsan, qəhvə və kakao tapılar.',
        en: 'all the names are in lowercase, so none of them fits. with `ILIKE \'C%\'` you would find coffee and cocoa.',
      },
      Picture: CapitalC,
    },
  ],
}

const nullRows: Part = {
  title: { az: '`NULL` niyə `WHERE`-dən keçmir', en: 'why `NULL` does not get through `WHERE`' },
  paragraphs: [
    {
      az: '`NULL` “bilmirik” deməkdir. `phone = NULL` soruşanda cavab `true` deyil, yenə `NULL`-dur. `WHERE` isə yalnız `true` cavabını buraxır, ona görə heç bir sətir gəlmir.',
      en: '`NULL` means “we don’t know”. if you ask `phone = NULL`, the answer is not `true`, it is `NULL` again. and `WHERE` only lets a `true` through, so no rows come.',
    },
    {
      az: 'boş yeri `IS NULL`, dolu yeri `IS NOT NULL` ilə axtarırsan.',
      en: 'to find an empty place, write `IS NULL`, and for a filled one, `IS NOT NULL`.',
    },
    {
      az: 'daha gizli tələ `<>`-dadır: “telefonu bu deyil” soruşanda telefonu bilinməyən qonaq da nəticədən düşür. o da lazımdırsa, `OR phone IS NULL` əlavə et. C#-da belə deyildi: orada `phone == null` işləyir, `phone != "050 111"` isə `null` üçün `true` verir.',
      en: 'a sneakier trap is `<>`: if you ask for “not this phone”, a guest whose phone is unknown drops out as well. if you want that guest too, add `OR phone IS NULL`. C# was different: there `phone == null` works, and `phone != "050 111"` is `true` for a `null`.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzrinin telefonu dənizdədir. onu siyahıda tap:', en: 'xəzri’s phone is in the sea. find xəzri on the list:' },
  choices: [
    {
      label: same('`= NULL`'),
      mood: 'smug',
      says: { az: 'məni belə tuta bilməzsən!', en: 'you can’t catch me like that!' },
      example: sql(phones + 'WHERE phone = NULL;', ' name | phone\n------+-------'),
      meaning: {
        az: 'xəta yoxdur, amma nəticə həmişə boşdur. telefonu olmayan qonaq cədvəldə var, amma onu belə tapmaq olmur.',
        en: 'there is no error, but the result is always empty. the guest without a phone is in the table, this is just not the way to find one.',
      },
      Picture: EqualsNull,
    },
    {
      label: same('`IS NULL`'),
      mood: 'shocked',
      says: { az: 'tapdılar! kim dedi mənim yerimi?', en: 'found! who told you where i was?' },
      example: sql(phones + 'WHERE phone IS NULL;', ' name  | phone\n-------+-------\n xezri |'),
      meaning: {
        az: '`IS NULL` “bura boşdur?” soruşur və həmişə `true` və ya `false` cavabını alır. xəzrinin telefonu boşdur, `psql` onu belə də göstərir.',
        en: '`IS NULL` asks “is this place empty?” and always gets `true` or `false`. the phone of xəzri is empty, and `psql` shows it that way.',
      },
      Picture: IsNull,
    },
    {
      label: same("`<> '050 111'`"),
      mood: 'happy',
      says: { az: 'yenə yoxam! külək kimi keçdim!', en: 'gone again! i passed like the wind!' },
      example: sql(phones + "WHERE phone <> '050 111';", '  name  |  phone\n--------+---------\n dolma  | 055 222\n nergiz | 070 333'),
      meaning: {
        az: 'kamran getdi, bu düzdür. xəzri də getdi: `NULL <> \'050 111\'` sualının cavabı `NULL`-dur, `true` deyil.',
        en: 'kamran is gone, and that is right. but xəzri is gone too: the answer to `NULL <> \'050 111\'` is `NULL`, not `true`.',
      },
      Picture: NotThatPhone,
    },
    {
      label: same('`OR phone IS NULL`'),
      mood: 'calm',
      says: { az: 'yaxşı, buradayam. çay varmı?', en: 'fine, i’m here. is there any tea?' },
      example: sql(phones + "WHERE phone <> '050 111'\n  OR phone IS NULL;", '  name  |  phone\n--------+---------\n dolma  | 055 222\n nergiz | 070 333\n xezri  |'),
      meaning: {
        az: 'indi sual tam yazılıb: “telefonu başqadır və ya bilinmir”. xəzri ikinci şərtə görə keçdi.',
        en: 'now the question is complete: “the phone is another one, or we don’t know it”. xəzri got in through the part after `OR`.',
      },
      Picture: OrMissing,
    },
  ],
}

const order: Part = {
  title: { az: '`ORDER BY` və `LIMIT`', en: '`ORDER BY` and `LIMIT`' },
  paragraphs: [
    {
      az: '`ORDER BY` yazmasan, sətirlərin sırası heç vaxt vəd olunmur. bu gün `id` sırası ilə gəlir, bir dəyişiklikdən sonra başqa cür gələ bilər. sıra vacibdirsə, onu yaz.',
      en: 'without `ORDER BY`, no order of the rows is ever promised. today they come by `id`, after some change they may come differently. if the order matters, write it.',
    },
    {
      az: '`ORDER BY price` kiçikdən böyüyə düzür, `DESC` isə böyükdən kiçiyə. bir neçə sütun da yazmaq olar: ikinci sütuna yalnız birincidə bərabər olan sətirlər üçün baxılır.',
      en: '`ORDER BY price` goes from small to big, and `DESC` from big to small. you can write several columns: the second one only matters for rows that are equal in the first.',
    },
    {
      az: '`LIMIT 1` yalnız birinci sətri qaytarır. onu `ORDER BY` ilə birlikdə yaz, yoxsa hansı sətrin gələcəyini bilmirsən. SQL Server-də `LIMIT` yoxdur, orada `TOP` yazılır.',
      en: '`LIMIT 1` keeps only the first row. write it together with `ORDER BY`, or you don’t know which row you will get. SQL Server has no `LIMIT`, there you write `TOP`.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə menyunu piştaxtaya düzür:', en: 'lalə is lining up the menu on the counter:' },
  choices: [
    {
      label: same('`ORDER BY price`'),
      mood: 'calm',
      says: { az: 'ucuzdan bahaya. tələbələr sevinəcək.', en: 'from cheap to expensive. students will love it.' },
      example: sql(menu + 'ORDER BY price;', '  name   | price\n---------+-------\n tea     |  2.00\n sherbet |  3.00\n cocoa   |  3.50\n coffee  |  4.50'),
      meaning: {
        az: 'yalnız nəticə düzüldü, cədvəlin özündə heç nə yerini dəyişmədi. mətn sütunu ilə düzsən, əlifba sırası alınar.',
        en: 'only the result was sorted, nothing moved in the table itself. with a text column you would get alphabetical order.',
      },
      Picture: CheapFirst,
    },
    {
      label: same('`DESC`'),
      mood: 'smug',
      says: { az: 'qoy əvvəl bahalını görsünlər!', en: 'let them see the expensive one first!' },
      example: sql(menu + 'ORDER BY price DESC;', '  name   | price\n---------+-------\n coffee  |  4.50\n cocoa   |  3.50\n sherbet |  3.00\n tea     |  2.00'),
      meaning: {
        az: '`DESC` descending, yəni azalan sıra sözündəndir. artan sıranın adı `ASC`-dir, onu yazmasan da, elə o olur.',
        en: '`DESC` is short for descending. the other direction is `ASC`, and it is what you get if you write nothing.',
      },
      Picture: DearFirst,
    },
    {
      label: same('`LIMIT 1`'),
      mood: 'happy',
      says: { az: 'ən bahalısı: qəhvə. tac verin!', en: 'the most expensive one: coffee. a crown, please!' },
      example: sql(menu + 'ORDER BY price DESC\nLIMIT 1;', '  name  | price\n--------+-------\n coffee |  4.50'),
      meaning: {
        az: 'əvvəl düzüldü, sonra birinci sətir götürüldü. “ən bahalı”, “ən yeni”, “ilk 10” sualları belə yazılır.',
        en: 'first the rows were sorted, then the top one was taken. this is how you ask for “the most expensive”, “the newest” or “the first 10”.',
      },
      Picture: OnlyTheTop,
    },
    {
      label: { az: 'iki sütunla', en: 'by two columns' },
      mood: 'shocked',
      says: { az: 'ikisi də bir stəkan! kim qabaqda dursun?', en: 'both have one glass! who goes first?' },
      example: sql('SELECT id, glasses\nFROM orders\nORDER BY glasses DESC, id;', ' id | glasses\n----+---------\n  4 |       3\n  1 |       2\n  2 |       1\n  3 |       1'),
      meaning: {
        az: '2-ci və 3-cü sifarişdə stəkan sayı eynidir, ona görə onları `id` düzdü. `DESC` yalnız yanındakı sütuna aiddir, `id` artan sıradadır.',
        en: 'orders 2 and 3 have the same number of glasses, so `id` put them in order. `DESC` only belongs to the column next to it, `id` goes up.',
      },
      Picture: TwoRules,
    },
  ],
}

const jars = `CREATE TABLE jars (name text, size integer, shelf text);
INSERT INTO jars VALUES ('salt', 300, 'top'), ('mint', 200, NULL), ('sugar', 500, 'low'), ('cumin', 300, 'low');`

const quiz: Question[] = [
  {
    kind: 'choice', id: 'jars-between', idea: 'shortcuts',
    question: { az: '`jars` cədvəlində `size` 200, 300, 300 və 500-dür. sorğu neçə sətir verəcək?', en: 'in the table `jars`, `size` is 200, 300, 300 and 500. how many rows does the query give?' },
    example: sql('SELECT name FROM jars\nWHERE size BETWEEN 200 AND 300;', ' name\n-------\n salt\n mint\n cumin', jars),
    options: [same('3'), same('2'), same('1'), same('0')],
    explanation: {
      az: '`BETWEEN` hər iki ucu da sayır: 200 və iki dənə 300. ucları saymasaydı, heç nə qalmazdı.',
      en: '`BETWEEN` counts both ends: 200 and the two 300s. if it did not, nothing would be left.',
    },
  },
  {
    kind: 'choice', id: 'shelf-not-top', idea: 'null',
    question: { az: 'bankaların rəfi: salt `\'top\'`, mint `NULL`, sugar `\'low\'`, cumin `\'low\'`. hansılar gələcək?', en: 'the shelves of the jars: salt `\'top\'`, mint `NULL`, sugar `\'low\'`, cumin `\'low\'`. which ones come?' },
    example: sql("SELECT name FROM jars\nWHERE shelf <> 'top';", ' name\n-------\n sugar\n cumin', jars),
    options: [
      { az: 'sugar və cumin', en: 'sugar and cumin' },
      { az: 'sugar, cumin və mint', en: 'sugar, cumin and mint' },
      { az: 'yalnız mint', en: 'only mint' },
      { az: 'xəta olacaq, çünki `NULL` var', en: 'there is an error because of the `NULL`' },
    ],
    explanation: {
      az: '`NULL <> \'top\'` sualının cavabı `NULL`-dur, `true` deyil, ona görə mint düşdü. o da lazımdırsa, `OR shelf IS NULL` yazılır.',
      en: 'the answer to `NULL <> \'top\'` is `NULL` and not `true`, so mint dropped out. if you want it too, add `OR shelf IS NULL`.',
    },
  },
  {
    kind: 'choice', id: 'find-missing-shelf', idea: 'null',
    question: { az: 'rəfi yazılmayan bankaları hansı şərt tapır?', en: 'which condition finds the jars without a shelf?' },
    options: [same('`WHERE shelf IS NULL`'), same('`WHERE shelf = NULL`'), same("`WHERE shelf = ''`"), same("`WHERE shelf = 'NULL'`")],
    explanation: {
      az: '`= NULL` heç vaxt `true` olmur. `\'\'` boş mətndir, `\'NULL\'` isə dörd hərfli adi mətn. ikisi də yazılmış dəyərdir.',
      en: '`= NULL` is never `true`. `\'\'` is an empty text, and `\'NULL\'` is a plain text of four letters. both are values that somebody wrote.',
    },
  },
  {
    kind: 'choice', id: 'and-before-or', idea: 'combine',
    question: { az: 'salt 300, sugar 500, cumin 300 qramdır. hansılar gələcək?', en: 'salt has 300 grams, sugar 500 and cumin 300. which ones come?' },
    example: sql("SELECT name FROM jars\nWHERE name = 'salt'\n  OR name = 'cumin' AND size > 400;", ' name\n------\n salt', jars),
    options: [
      { az: 'yalnız salt', en: 'only salt' },
      { az: 'salt və cumin', en: 'salt and cumin' },
      { az: 'heç biri', en: 'none of them' },
      { az: 'yalnız sugar', en: 'only sugar' },
    ],
    explanation: {
      az: 'əvvəl `AND` hesablanır: cumin 400-dən kiçikdir, keçmir. salt üçün isə `size` şərti yoxdur, adı bəs edir.',
      en: '`AND` is worked out first: cumin is under 400 and fails. for salt there is no condition on `size`, the name is enough.',
    },
  },
  {
    kind: 'choice', id: 'like-ends', idea: 'shortcuts',
    question: { az: '`LIKE \'%.com\'` hansı mətnə uyğun gəlir?', en: 'which text does `LIKE \'%.com\'` fit?' },
    options: [same('`samo@tea.com`'), same('`samo@tea.com.az`'), same('`samo@tea.COM`'), same('`.com/samo`')],
    explanation: {
      az: '`%` yalnız əvvəldə durur, deməli mətn `.com` ilə bitməlidir. böyük hərflər də fərqlidir.',
      en: 'the `%` only stands in front, so the text has to end with `.com`. capital letters count as well.',
    },
  },
  {
    kind: 'choice', id: 'two-sorts', idea: 'order',
    question: { az: 'salt 300, mint 200, sugar 500, cumin 300 qramdır. birinci sətirdə kim olacaq?', en: 'salt has 300 grams, mint 200, sugar 500 and cumin 300. who is in the first row?' },
    example: sql('SELECT name FROM jars\nWHERE size < 400\nORDER BY size DESC, name;', ' name\n-------\n cumin\n salt\n mint', jars),
    options: [same('cumin'), same('salt'), same('sugar'), same('mint')],
    explanation: {
      az: 'sugar `WHERE`-dən keçmir. 300 qramlıq ikisindən adı əlifbada əvvəl gələn cumin-dir: `DESC` yalnız `size`-a aiddir.',
      en: 'sugar does not get past the `WHERE`. of the two with 300, cumin comes first in the alphabet: `DESC` only belongs to `size`.',
    },
  },
  {
    kind: 'choice', id: 'limit-alone', idea: 'order',
    question: { az: 'ən böyük bankanı tapmaq istəyirsən və `SELECT name FROM jars LIMIT 1;` yazırsan. problem nədir?', en: 'you want the biggest jar and write `SELECT name FROM jars LIMIT 1;`. what is the problem?' },
    options: [
      { az: 'sıra yazılmayıb, istənilən banka gələ bilər', en: 'no order is written, so any jar may come' },
      { az: '`LIMIT` həmişə ən kiçik dəyəri seçir', en: '`LIMIT` always picks the smallest value' },
      { az: '`LIMIT` cədvəldəki qalan bankaları silir', en: '`LIMIT` deletes the other jars from the table' },
      { az: '`WHERE` olmadan `LIMIT` xəta verir', en: '`LIMIT` gives an error without a `WHERE`' },
    ],
    explanation: {
      az: '`LIMIT` “böyük” sözünü bilmir, neçə sətir lazımdırsa, o qədər götürür. əvvəl `ORDER BY size DESC` lazımdır.',
      en: '`LIMIT` knows nothing about “big”, it only takes as many rows as you say. you need `ORDER BY size DESC` before it.',
    },
  },
  {
    kind: 'choice', id: 'double-size', idea: 'select',
    question: { az: 'bu sorğudan sonra `jars` cədvəlində nə dəyişəcək?', en: 'what changes in the table `jars` after this query?' },
    example: { language: 'sql', code: 'SELECT name, size * 2 AS big\nFROM jars;' },
    options: [
      { az: 'heç nə, `big` yalnız nəticədə var', en: 'nothing, `big` is only in the result' },
      { az: '`size` hər sətirdə iki dəfə böyüyəcək', en: '`size` is doubled in every row' },
      { az: '`big` adlı təzə sütun yaranacaq', en: 'the table gets a new column `big`' },
      { az: '`size` sütununun adı `big` olacaq', en: 'the column `size` is renamed to `big`' },
    ],
    explanation: {
      az: '`SELECT` yalnız baxır. sütunu `ALTER TABLE`, sətirlərdəki dəyəri isə `UPDATE` dəyişir.',
      en: '`SELECT` only looks. columns are changed with `ALTER TABLE`, and the values in the rows with `UPDATE`.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-where', idea: 'where',
    question: { az: '`SELECT` ilə `WHERE`-in işi nə ilə fərqlənir?', en: 'how do the jobs of `SELECT` and `WHERE` differ?' },
    options: [
      { az: '`SELECT` sütunları, `WHERE` sətirləri seçir', en: '`SELECT` chooses the columns, `WHERE` the rows' },
      { az: '`SELECT` sətirləri, `WHERE` cədvəli seçir', en: '`SELECT` chooses the rows, `WHERE` the table' },
      { az: '`SELECT` göstərir, `WHERE` uyğun gəlməyəni silir', en: '`SELECT` shows, `WHERE` deletes what does not fit' },
    ],
    explanation: { az: 'cədvəli `FROM` göstərir. `WHERE`-dən keçməyən sətirlər isə silinmir, yalnız bu cavabda olmur.', en: '`FROM` names the table. and rows that fail the `WHERE` are not deleted, they are only missing from this answer.' },
  },
  {
    kind: 'choice', id: 'k-is-null', idea: 'null',
    question: { az: '`phone = NULL` niyə heç nə tapmır?', en: 'why does `phone = NULL` never find anything?' },
    options: [
      { az: 'bilinməyənlə müqayisənin cavabı `true` olmur', en: 'comparing with something unknown gives `NULL`, not `true`' },
      { az: '`NULL` mətn olduğu üçün tək dırnaqda yazılmalıdır', en: '`NULL` is a text, so it has to stand in single quotes' },
      { az: 'boş yeri olan sətirlər cədvəldə ayrıca saxlanılır', en: 'rows with an empty place are kept apart from the table' },
    ],
    explanation: { az: '`WHERE` yalnız `true` cavabı olan sətri buraxır. boş yeri `IS NULL` tapır.', en: '`WHERE` only lets a row through when the answer is `true`. to find an empty place, use `IS NULL`.' },
  },
  {
    kind: 'choice', id: 'k-order', idea: 'order',
    question: { az: '`ORDER BY` yoxdursa, sətirlər hansı sıra ilə gəlir?', en: 'without `ORDER BY`, in which order do the rows come?' },
    options: [
      { az: 'heç bir sıra vəd olunmur, dəyişə də bilər', en: 'no order is promised, and it may change' },
      { az: 'həmişə `id` sütununun artan sırası ilə', en: 'always by the column `id`, going up' },
      { az: 'həmişə əlavə olunduqları sıra ilə', en: 'always in the order in which they were added' },
    ],
    explanation: { az: 'kiçik cədvəldə çox vaxt əlavə olunma sırasına oxşayır, buna aldanma.', en: 'in a small table it often looks like the order of adding. don’t rely on it.' },
  },
  {
    kind: 'choice', id: 'k-star', idea: 'select',
    question: { az: 'proqramda niyə `SELECT *` əvəzinə sütun adları yazılır?', en: 'why do programs name the columns and not write `SELECT *`?' },
    options: [
      { az: 'yalnız lazım olan gəlir, təzə sütun nəticəni dəyişmir', en: 'only what is needed comes, also after a new column' },
      { az: '`*` yalnız `psql`-də işləyir, C#-dan göndərmək olmur', en: '`*` only works in `psql`, you can’t send it from C#' },
      { az: '`*` gizli sütunları göstərmir, adlar isə göstərir', en: '`*` hides some columns, and the names bring them back' },
    ],
    explanation: { az: '`*` hər yerdə işləyir və bütün sütunları verir. tez baxmaq üçün yaxşıdır.', en: '`*` works everywhere and gives all the columns. it is fine for a quick look.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'sorğu database-ə verilən sualdır: `SELECT` sütunları, `WHERE` sətirləri seçir, `ORDER BY` sıraya düzür. necə axtarmağı database özü bilir.',
    en: 'a query is a question for the database: `SELECT` chooses the columns, `WHERE` the rows, and `ORDER BY` sorts them. how to search is up to the database.',
  },
  opening: {
    cast: { left: 'kamran', behind: 'samo', right: 'dolma' },
    Props: LongMenuProps,
    shots: [
      { seconds: 1.6, speaker: 'kamran', text: { az: 'menyuda nə var?', en: 'what’s on the menu?' }, moods: { dolma: 'asleep' } },
      { seconds: 2.1, speaker: 'samo', text: { az: 'çay, tünd çay, açıq çay, isti çay…', en: 'tea, strong tea, weak tea, hot tea…' }, moods: { dolma: 'asleep', samo: 'happy' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'dayan! hələ üç yüz sətir var?!', en: 'stop! there are three hundred lines?!' }, moods: { kamran: 'shocked', dolma: 'asleep', samo: 'smug' } },
      { seconds: 1.8, speaker: 'samo', text: { az: 'onda düz soruş! boğazım qaynadı!', en: 'then ask properly! my throat is boiling!' }, moods: { samo: 'furious', kamran: 'crying', dolma: 'sleepy' } },
      { seconds: 1.7, speaker: 'dolma', text: { az: 'ən ucuzu. biri.', en: 'the cheapest. one.' }, moods: { dolma: 'smug', kamran: 'shocked', samo: 'loving' } },
    ],
  },
  parts: [select, where, combine, shortcuts, nullRows, order],
  mistakes: [
    {
      title: { az: '`OR`-dan sonra sütunun adını yazmamaq', en: 'leaving out the column after `OR`' },
      wrong: sql("SELECT name FROM drinks\nWHERE name = 'tea' OR 'cocoa';", 'ERROR:  invalid input syntax for type boolean: "cocoa"'),
      right: sql("SELECT name FROM drinks\nWHERE name = 'tea' OR name = 'cocoa';", ' name\n-------\n tea\n cocoa'),
      why: {
        az: 'danışanda “çay və ya kakao” deyirik, SQL isə `OR`-un hər tərəfində bütöv şərt gözləyir. `\'cocoa\'` tək qalanda onu `true`/`false` kimi oxumağa çalışdı. `IN (\'tea\', \'cocoa\')` daha qısadır.',
        en: 'when we talk we say “tea or cocoa”, but SQL wants a whole condition on each side of `OR`. it tried to read the lonely `\'cocoa\'` as a `true` or `false`. `IN (\'tea\', \'cocoa\')` is shorter.',
      },
    },
    {
      title: { az: '`AS` ilə verilən adı `WHERE`-də işlətmək', en: 'using a name from `AS` in the `WHERE`' },
      wrong: sql('SELECT name, price * 2 AS for_two\nFROM drinks\nWHERE for_two > 7;', 'ERROR:  column "for_two" does not exist'),
      right: sql('SELECT name, price * 2 AS for_two\nFROM drinks\nWHERE price * 2 > 7;', '  name  | for_two\n--------+---------\n coffee |    9.00'),
      why: {
        az: 'yuxarıda yazılsa da, `SELECT`-in hesabı `WHERE`-dən sonra aparılır. `WHERE` işləyəndə `for_two` hələ yoxdur. `ORDER BY` isə axırda gəlir, orada bu adı yazmaq olar.',
        en: '`SELECT` stands on top, but its sums are done after the `WHERE`. while `WHERE` is working, `for_two` does not exist yet. `ORDER BY` comes at the end, and there you may use the name.',
      },
    },
    {
      title: { az: '`%` işarəsini `=` ilə yazmaq', en: 'writing `%` with `=`' },
      wrong: sql("SELECT name FROM drinks\nWHERE name = 'c%';", ' name\n------'),
      right: sql("SELECT name FROM drinks\nWHERE name LIKE 'c%';", '  name\n--------\n coffee\n cocoa'),
      why: {
        az: '`=` üçün `%` adi işarədir: o, adı doğrudan `c%` olan içməli axtardı. xəta da çıxmır, ona görə boş nəticəyə inanmaq asan olur. `%` yalnız `LIKE` ilə işləyir.',
        en: 'to `=`, a `%` is a plain character: it looked for a drink that is really called `c%`. there is no error, so it is tempting to believe the empty result. `%` only works with `LIKE`.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`SELECT` sütunlar, `FROM` cədvəl, `WHERE` sətirlər', en: '`SELECT` columns, `FROM` a table, `WHERE` for the rows' },
      { az: 'bərabərdir: `=`, bərabər deyil: `<>`. mətn tək dırnaqda', en: 'equal: `=`, not equal: `<>`. text in single quotes' },
      { az: '`AND` həmişə `OR`-dan əvvəl hesablanır, mötərizə yaz', en: '`AND` is worked out before `OR`, so use brackets' },
      { az: '`BETWEEN` uclarla birlikdə, `IN` siyahı, `LIKE \'c%\'` mətnin hissəsi', en: '`BETWEEN` with both ends, `IN` for a list, `LIKE \'c%\'` for a part of a text' },
      { az: '`= NULL` heç nə tapmır, `IS NULL` yaz', en: '`= NULL` finds nothing, write `IS NULL`' },
      { az: '`ORDER BY` yoxdursa, sıra vəd olunmur', en: 'without `ORDER BY`, no order is promised' },
      { az: 'ən böyüyü: `ORDER BY ... DESC LIMIT 1`', en: 'the biggest one: `ORDER BY ... DESC LIMIT 1`' },
    ],
    example: sql('SELECT name, price\nFROM drinks\nWHERE price > 2\nORDER BY price\nLIMIT 2;', '  name   | price\n---------+-------\n sherbet |  3.00\n cocoa   |  3.50'),
  },
  game: {
    kind: 'pairs',
    task: { az: 'hər suala uyğun şərti tap.', en: 'find the condition that fits each question.' },
    pairs: [
      [{ az: 'telefonu yazılmayan qonaqlar', en: 'guests without a phone' }, same('`phone IS NULL`')],
      [{ az: 'adı “n” ilə başlayanlar', en: 'names that start with “n”' }, same("`name LIKE 'n%'`")],
      [{ az: 'adı “n” ilə bitənlər', en: 'names that end with “n”' }, same("`name LIKE '%n'`")],
      [{ az: '1, 2 və ya 3 stəkan', en: '1, 2 or 3 glasses' }, same('`glasses BETWEEN 1 AND 3`')],
      [{ az: 'yalnız 1 və ya 3 stəkan', en: 'only 1 or 3 glasses' }, same('`glasses IN (1, 3)`')],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'PostgreSQL: querying a table', url: 'https://www.postgresql.org/docs/16/tutorial-select.html' },
    { title: 'PostgreSQL: comparisons and NULL', url: 'https://www.postgresql.org/docs/16/functions-comparison.html' },
    { title: 'PostgreSQL: LIKE and ILIKE', url: 'https://www.postgresql.org/docs/16/functions-matching.html' },
    { title: 'PostgreSQL: which operator goes first', url: 'https://www.postgresql.org/docs/16/sql-syntax-lexical.html#SQL-PRECEDENCE' },
    { title: 'PostgreSQL: ORDER BY', url: 'https://www.postgresql.org/docs/16/queries-order.html' },
    { title: 'PostgreSQL: LIMIT', url: 'https://www.postgresql.org/docs/16/queries-limit.html' },
    { title: 'SQL Server: TOP', url: 'https://learn.microsoft.com/en-us/sql/t-sql/queries/top-transact-sql' },
  ],
}
