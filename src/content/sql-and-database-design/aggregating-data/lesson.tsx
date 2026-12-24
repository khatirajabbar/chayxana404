import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  AboveAverage, BigGroups, BothSieves, ByDrink, ByGuest, CheapAndDear, CleanList, CountingProps, CountKnown, CountRows, EmptySum, FalseOne,
  FilledSum, HonestZero, OnTheOrders, SmallRowsOut, SpoiledList, SumOfGlasses, SumTooEarly, WhichGlasses,
} from './pictures'
import { busyTeaHouse } from './teaHouse'

// Everything typed after the code was printed by a real run on PostgreSQL 16.
const sql = (code: string, prints: string, setup = busyTeaHouse) => ({ language: 'sql', code, prints, setup }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const functions: Part = {
  title: { az: 'çox sətirdən bir cavab', en: 'one answer from many rows' },
  paragraphs: [
    {
      az: 'bəzi suallar bir sətrə yox, hamısına aiddir: neçə sifariş var, cəmi neçə stəkan? buna aggregate funksiyalar cavab verir. onlar çoxlu sətir götürüb bir dəyər qaytarır.',
      en: 'some questions are not about one row but about all of them: how many orders are there, how many glasses in total? aggregate functions answer them. they take many rows and give back one value.',
    },
    {
      az: '`COUNT` sayır, `SUM` toplayır, `AVG` ədədi ortanı tapır, `MIN` və `MAX` ən kiçiyi və ən böyüyü. `ROUND(x, 1)` ədədi nöqtədən sonra bir rəqəmə qədər yuvarlaqlaşdırır, o, aggregate deyil.',
      en: '`COUNT` counts, `SUM` adds up, `AVG` finds the average, `MIN` and `MAX` the smallest and the biggest. `ROUND(x, 1)` rounds a number to one digit after the point, and is not an aggregate.',
    },
    {
      az: '`COUNT(*)` sətirləri sayır. `COUNT(guest_id)` isə yalnız `guest_id`-si dolu olan sətirləri: aggregate funksiyalar sütundakı `NULL`-ları ötürür.',
      en: '`COUNT(*)` counts rows. `COUNT(guest_id)` only counts the rows where `guest_id` is filled in: aggregate functions skip the `NULL`s of a column.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'beş sifariş oldu: dolma dörd çay da istədi. samo günü yekunlaşdırır:', en: 'there are five orders now: dolma asked for four more teas. samo sums up the day:' },
  choices: [
    {
      label: same('`COUNT(*)`'),
      mood: 'happy',
      says: { az: 'beş sifariş! barmaqlarım bəs etdi.', en: 'five orders! i had just enough fingers.' },
      example: sql('SELECT COUNT(*) AS orders\nFROM orders;', ' orders\n--------\n      5'),
      meaning: {
        az: 'beş sətirdən bir sətir qaldı. sifarişlərin özü görünmür, yalnız sayları.',
        en: 'five rows became one. you no longer see the orders, only how many there are.',
      },
      Picture: CountRows,
    },
    {
      label: { az: '`SUM` və `AVG`', en: '`SUM` and `AVG`' },
      mood: 'smug',
      says: { az: 'on bir stəkan. hamısını mən qaynatdım.', en: 'eleven glasses. i boiled every one of them.' },
      example: sql('SELECT SUM(glasses) AS total,\n  ROUND(AVG(glasses), 1) AS average\nFROM orders;', ' total | average\n-------+---------\n    11 |     2.2'),
      meaning: {
        az: '2 + 1 + 1 + 3 + 4 = 11, onu 5 sifarişə böləndə 2.2 alınır. bir sorğuda bir neçə aggregate yazmaq olar.',
        en: '2 + 1 + 1 + 3 + 4 = 11, and divided by 5 orders that is 2.2. one query can have several aggregates.',
      },
      Picture: SumOfGlasses,
    },
    {
      label: same('`COUNT(guest_id)`'),
      mood: 'shocked',
      says: { az: 'dörd? biri adsız içib gedib!', en: 'four? somebody drank and left no name!' },
      example: sql('SELECT COUNT(guest_id) AS known\nFROM orders;', ' known\n-------\n     4'),
      meaning: {
        az: '4-cü sifarişin `guest_id`-si `NULL`-dur, ona görə sayılmadı. bu, “neçə fərqli qonaq” deyil: kamran və dolma iki dəfə sayılıb. fərqliləri `COUNT(DISTINCT guest_id)` sayır.',
        en: 'the `guest_id` of order 4 is `NULL`, so it was not counted. this is not “how many different guests”: kamran and dolma were counted twice. for different ones, write `COUNT(DISTINCT guest_id)`.',
      },
      Picture: CountKnown,
    },
    {
      label: { az: '`MIN` və `MAX`', en: '`MIN` and `MAX`' },
      mood: 'calm',
      says: { az: 'çay ən ucuzdur. ürəyim genişdir.', en: 'tea is the cheapest. i have a big heart.' },
      example: sql('SELECT MIN(price), MAX(price)\nFROM drinks;', ' min  | max\n------+------\n 2.00 | 4.50'),
      meaning: {
        az: '`AS` yazmadıq, ona görə PostgreSQL sütunlara funksiyanın adını verdi. bu sorğu qiymətləri deyir, hansı içməlilər olduğunu yox.',
        en: 'we wrote no `AS`, so PostgreSQL named the columns after the functions. the query tells you the prices, but not which drinks they belong to.',
      },
      Picture: CheapAndDear,
    },
  ],
}

const groups: Part = {
  title: { az: '`GROUP BY`: hər qrupa bir cavab', en: '`GROUP BY`: one answer for each group' },
  paragraphs: [
    {
      az: '`GROUP BY` sətirləri qruplara yığır: göstərdiyin sütunda dəyəri eyni olanlar bir yerə düşür. aggregate funksiya hər qrup üçün ayrıca işləyir və hər qrupdan bir sətir qalır. LINQ-də `GroupBy` qrupun elementlərini saxlayırdı, SQL-də isə hər qrupdan yalnız bir sətir qalır.',
      en: '`GROUP BY` collects the rows into groups: rows with the same value in the column you name go together. the aggregate function works for each group on its own, and one row is left of each group. `GroupBy` in LINQ kept the elements of a group, in SQL only one row is left of each group.',
    },
    {
      az: 'ona görə `SELECT`-də ya `GROUP BY`-dakı sütun, ya da aggregate funksiya ola bilər. başqa sütunun bir qrupda bir neçə dəyəri var, database hansını göstərəcəyini bilmir.',
      en: 'so in the `SELECT` you can have a column from the `GROUP BY` or an aggregate function. any other column may have several values in one group, and the database does not know which one to show.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz stəkanları padnoslara bölür:', en: 'nərgiz sorts the glasses onto trays:' },
  choices: [
    {
      label: { az: 'hər içməli üzrə', en: 'for each drink' },
      mood: 'happy',
      says: { az: 'doqquz çay! samo, sən ulduzsan.', en: 'nine teas! samo, you’re a star.' },
      example: sql('SELECT d.name, SUM(o.glasses) AS total\nFROM orders AS o\nJOIN drinks AS d ON o.drink_id = d.id\nGROUP BY d.name\nORDER BY total DESC, d.name;', '  name  | total\n--------+-------\n tea    |     9\n cocoa  |     1\n coffee |     1'),
      meaning: {
        az: 'əvvəl `JOIN` adları gətirdi, sonra çayın üç sifarişi bir qrup oldu. şərbəti heç kim istəməyib, ona görə qrupu da yoxdur.',
        en: 'first the `JOIN` brought the names, then the three tea orders became one group. nobody asked for sherbet, so there is no group for it.',
      },
      Picture: ByDrink,
    },
    {
      label: { az: 'hər qonaq üzrə', en: 'for each guest' },
      mood: 'shocked',
      says: { az: 'bir padnosun sahibi yoxdur!', en: 'one tray belongs to nobody!' },
      example: sql('SELECT guest_id, COUNT(*) AS orders\nFROM orders\nGROUP BY guest_id\nORDER BY guest_id;', ' guest_id | orders\n----------+--------\n        1 |      2\n        2 |      2\n          |      1'),
      meaning: {
        az: 'qonağı bilinməyən sifarişlər də bir qrupdur: `GROUP BY` bütün `NULL`-ları bir yerə yığır. PostgreSQL artan sırada onları axıra qoyur, `DESC` ilə isə əvvələ.',
        en: 'orders without a known guest are a group too: `GROUP BY` puts all the `NULL`s together. in ascending order PostgreSQL puts them last, and with `DESC` first.',
      },
      Picture: ByGuest,
    },
    {
      label: { az: '`glasses` də olsun', en: 'show `glasses` too' },
      mood: 'furious',
      says: { az: 'iki, üç, yoxsa dörd? padnosda üçü də var!', en: 'two, three or four? this tray has all three!' },
      example: sql('SELECT drink_id, glasses, COUNT(*)\nFROM orders\nGROUP BY drink_id;', 'ERROR:  column "orders.glasses" must appear in the GROUP BY clause or be used in an aggregate function'),
      meaning: {
        az: 'çay qrupunda `glasses` 2, 3 və 4-dür. cəmi lazımdırsa, `SUM(glasses)`, ən böyüyü lazımdırsa, `MAX(glasses)` yaz.',
        en: 'in the tea group, `glasses` is 2, 3 and 4. if you want them together, write `SUM(glasses)`, and for the biggest, `MAX(glasses)`.',
      },
      Picture: WhichGlasses,
    },
  ],
}

const sumByDrink = (where: string, having: string) =>
  `SELECT drink_id, SUM(glasses) AS total\nFROM orders\n${where}GROUP BY drink_id${having}\nORDER BY drink_id;`

const havingPart: Part = {
  title: { az: '`WHERE` sətirlərə, `HAVING` qruplara', en: '`WHERE` for rows, `HAVING` for groups' },
  paragraphs: [
    {
      az: 'iki süzgəc var. `WHERE` qruplaşdırmadan əvvəl işləyir və sətirləri seçir. `HAVING` qruplaşdırmadan sonra işləyir və hazır qrupları seçir.',
      en: 'there are two filters. `WHERE` works before the grouping and chooses rows. `HAVING` works after the grouping and chooses finished groups.',
    },
    {
      az: 'şərtdə `SUM`, `COUNT` kimi aggregate funksiya varsa, yeri `HAVING`-dir: `WHERE` işləyəndə qruplar hələ yoxdur. qalan şərtləri `WHERE`-ə yaz, artıq sətirlər qrupa heç girməsin.',
      en: 'if a condition uses an aggregate function like `SUM` or `COUNT`, it belongs in `HAVING`: while `WHERE` works, there are no groups yet. put all other conditions into the `WHERE`, so that rows you don’t need never enter a group.',
    },
    {
      az: 'hesablama sırası belədir: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`. yazılışda isə `SELECT` birinci durur.',
      en: 'the steps go in this order: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`. in writing, `SELECT` still comes first.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə çox istənilən içməliləri axtarır:', en: 'lalə is looking for the popular drinks:' },
  choices: [
    {
      label: same('`HAVING`'),
      mood: 'happy',
      says: { az: '3 stəkandan çox: yalnız çay. sürpriz!', en: 'more than 3 glasses: only the tea. what a surprise!' },
      example: sql(sumByDrink('', '\nHAVING SUM(glasses) > 3'), ' drink_id | total\n----------+-------\n        1 |     9'),
      meaning: {
        az: 'üç qrup yarandı, cəmi 1 olan iki qrup süzgəcdən keçmədi.',
        en: 'there were three groups, and the two with a sum of 1 did not get through the filter.',
      },
      Picture: BigGroups,
    },
    {
      label: same('`WHERE`'),
      mood: 'calm',
      says: { az: 'tək stəkanlar bu dəfə sayılmasın.', en: 'let’s not count the single glasses this time.' },
      example: sql(sumByDrink('WHERE glasses > 1\n', ''), ' drink_id | total\n----------+-------\n        1 |     9'),
      meaning: {
        az: '1 stəkanlıq sifarişlər qrupdan əvvəl düşdü, ona görə 2 və 3 nömrəli içməlilərin qrupu heç yaranmadı.',
        en: 'the orders of 1 glass dropped out before the grouping, so drinks 2 and 3 never got a group.',
      },
      Picture: SmallRowsOut,
    },
    {
      label: { az: 'ikisi birlikdə', en: 'both together' },
      mood: 'smug',
      says: { az: 'böyük sifarişi çıxardım, çay yenə birincidir!', en: 'i took out the big order, and tea still wins!' },
      example: sql(sumByDrink('WHERE glasses < 4\n', '\nHAVING SUM(glasses) > 3'), ' drink_id | total\n----------+-------\n        1 |     5'),
      meaning: {
        az: '`WHERE` dolmanın 4 stəkanını atdı, çayın cəmi 9 yox, 5 oldu. sonra `HAVING` bu təzə cəmləri yoxladı.',
        en: '`WHERE` threw out dolma’s 4 glasses, so the sum for tea was 5 and not 9. then `HAVING` checked these new sums.',
      },
      Picture: BothSieves,
    },
    {
      label: { az: '`SUM`, amma `WHERE`-də', en: '`SUM` in the `WHERE`' },
      mood: 'shocked',
      says: { az: 'hələ toplamamışıq, nəyi yoxlayım?', en: 'we haven’t added anything up yet, what do i check?' },
      example: sql(sumByDrink('WHERE SUM(glasses) > 3\n', ''), 'ERROR:  aggregate functions are not allowed in WHERE'),
      meaning: {
        az: '`WHERE` bir sətrə baxır, cəm isə qrup hazır olandan sonra bilinir. bu şərti `GROUP BY`-dan sonra, `HAVING` ilə yaz.',
        en: '`WHERE` looks at a single row, and a sum is only known once the group is complete. write this condition with `HAVING`, after the `GROUP BY`.',
      },
      Picture: SumTooEarly,
    },
  ],
}

const subqueries: Part = {
  title: { az: 'subquery: sorğunun içində sorğu', en: 'subqueries: a query inside a query' },
  paragraphs: [
    {
      az: 'bəzən şərt üçün lazım olan dəyəri də soruşmaq lazımdır: orta qiymətdən baha olan nədir? mötərizədə yazılan ikinci sorğuya subquery deyilir. onun cavabı böyük sorğunun şərtində işlənir.',
      en: 'sometimes you have to ask for the value your condition needs: what costs more than the average? a second query, written in brackets, is called a subquery. its answer is used in the condition of the big query.',
    },
    {
      az: '`>` və `=` ilə subquery bir dəyər verməlidir. cavab siyahıdırsa, `IN` yaz.',
      en: 'with `>` and `=`, the subquery has to give a single value. if the answer is a list, write `IN`.',
    },
    {
      az: 'tələ: siyahıda heç olmasa bir `NULL` varsa, `NOT IN` heç bir sətri buraxmır. `NULL` “bilmirik” deməkdir, bəlkə də axtardığın elə odur. əvvəl `NULL`-ları siyahıdan çıxar.',
      en: 'a trap: if there is even one `NULL` in the list, `NOT IN` lets no row through. `NULL` means “we don’t know”, so it might be the very one you are looking for. take the `NULL`s out of the list first.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran sualın içində sual tapıb:', en: 'kamran found a question inside the question:' },
  choices: [
    {
      label: { az: 'orta qiymətdən baha', en: 'above the average' },
      mood: 'smug',
      says: { az: 'əvvəl ortanı tapdım, sonra günahkarları.', en: 'first i found the average, then the culprits.' },
      example: sql('SELECT name, price\nFROM drinks\nWHERE price > (\n  SELECT AVG(price) FROM drinks\n)\nORDER BY price;', '  name  | price\n--------+-------\n cocoa  |  3.50\n coffee |  4.50'),
      meaning: {
        az: 'mötərizədəki sorğu 3.25 verdi, sonra hər qiymət onunla tutuşduruldu. `WHERE price > AVG(price)` yazmaq olmazdı: `WHERE`-də aggregate işləmir.',
        en: 'the query in brackets gave 3.25, and then every price was compared with it. `WHERE price > AVG(price)` would not do: aggregates don’t work in a `WHERE`.',
      },
      Picture: AboveAverage,
    },
    {
      label: same('`IN`'),
      mood: 'calm',
      says: { az: 'sifarişi olanlar. mən də siyahıdayam.', en: 'the ones with an order. i’m on the list too.' },
      example: sql('SELECT name\nFROM guests\nWHERE id IN (\n  SELECT guest_id FROM orders\n)\nORDER BY id;', '  name\n--------\n kamran\n dolma'),
      meaning: {
        az: 'subquery nömrələrin siyahısını verdi. hər qonaq bir dəfə çıxdı: `JOIN`-dən fərqli olaraq, burada sətirlər cütləşmir, yalnız yoxlanır.',
        en: 'the subquery gave a list of numbers. every guest came out once: unlike with a `JOIN`, rows are not paired here, only checked.',
      },
      Picture: OnTheOrders,
    },
    {
      label: same('`NOT IN`'),
      mood: 'shocked',
      says: { az: 'sifarişsiz heç kim yoxdur? yalandır!', en: 'nobody without an order? that’s a lie!' },
      example: sql('SELECT name\nFROM guests\nWHERE id NOT IN (\n  SELECT guest_id FROM orders\n)\nORDER BY id;', ' name\n------'),
      meaning: {
        az: '4-cü sifarişin qonağı `NULL`-dur. bəlkə o, elə nərgizdir? database bilmir, ona görə cavab `true` olmur və xəta da çıxmır.',
        en: 'the guest of order 4 is `NULL`. could it be nərgiz? the database does not know, so the answer is not `true`, and there is no error either.',
      },
      Picture: SpoiledList,
    },
    {
      label: { az: '`NULL`-suz siyahı', en: 'a list without `NULL`' },
      mood: 'happy',
      says: { az: 'nərgiz və xəzri! iş bağlandı.', en: 'nərgiz and xəzri! case closed.' },
      example: sql('SELECT name\nFROM guests\nWHERE id NOT IN (\n  SELECT guest_id FROM orders\n  WHERE guest_id IS NOT NULL\n)\nORDER BY id;', '  name\n--------\n nergiz\n xezri'),
      meaning: {
        az: 'siyahıda yalnız bilinən nömrələr qaldı, cavab düzəldi. eyni sualı əvvəlki dərsdə `LEFT JOIN` ilə də həll etmişdik.',
        en: 'only known numbers are left in the list, and the answer is right. in the last lesson we answered the same question with a `LEFT JOIN`.',
      },
      Picture: CleanList,
    },
  ],
}

const perGuest = (column: string) =>
  `SELECT g.name,\n  ${column}\nFROM guests AS g\nLEFT JOIN orders AS o\n  ON o.guest_id = g.id\nGROUP BY g.id, g.name\nORDER BY g.id;`

const zeros: Part = {
  title: { az: 'sıfırları itirmə', en: 'don’t lose the zeros' },
  paragraphs: [
    {
      az: '“hər qonağın neçə sifarişi var?” sualında sıfır da cavabdır. sifarişsiz qonaqlar itməsin deyə `LEFT JOIN` lazımdır, sonra sağdakı cədvəlin sütunu sayılır: `COUNT(o.id)`.',
      en: 'for “how many orders does every guest have?”, zero is an answer too. so that guests without an order don’t get lost you need a `LEFT JOIN`, and then you count a column of the right table: `COUNT(o.id)`.',
    },
    {
      az: '`SUM` isə toplamağa heç nə tapmayanda 0 yox, `NULL` verir. `COALESCE(x, 0)` “x boşdursa, 0 götür” deməkdir: verilən dəyərlərdən `NULL` olmayan birincisini qaytarır.',
      en: 'when `SUM` finds nothing to add, it gives `NULL` and not 0. `COALESCE(x, 0)` means “if x is empty, take 0”: it returns the first of its values that is not `NULL`.',
    },
    {
      az: 'eyni adlı iki qonaq ola bilər, ona görə `g.id` ilə də qruplaşdırırıq. yoxsa onların sifarişləri qarışar.',
      en: 'two guests may have the same name, so we group by `g.id` as well. otherwise their orders would be mixed up.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri heç nə içməyib. hesabatda necə görünəcək?', en: 'xəzri had nothing to drink. what will the report say?' },
  choices: [
    {
      label: same('`COUNT(o.id)`'),
      mood: 'happy',
      says: { az: 'sıfır! təmiz adamam.', en: 'zero! i’m clean.' },
      example: sql(perGuest('COUNT(o.id) AS orders'), '  name  | orders\n--------+--------\n kamran |      2\n dolma  |      2\n nergiz |      0\n xezri  |      0'),
      meaning: {
        az: 'xəzrinin qrupunda bir sətir var, amma `o.id` orada `NULL`-dur. `COUNT(o.id)` onu ötürdü və 0 alındı.',
        en: 'the group of xəzri has one row, but `o.id` is `NULL` in it. `COUNT(o.id)` skipped it, and the result is 0.',
      },
      Picture: HonestZero,
    },
    {
      label: same('`COUNT(*)`'),
      mood: 'furious',
      says: { az: 'bir sifariş?! mən yalnız əsirdim!', en: 'one order?! i was only blowing by!' },
      example: sql(perGuest('COUNT(*) AS orders'), '  name  | orders\n--------+--------\n kamran |      2\n dolma  |      2\n nergiz |      1\n xezri  |      1'),
      meaning: {
        az: '`COUNT(*)` sətirləri sayır, `LEFT JOIN` isə cütsüz qonaq üçün də bir sətir qoymuşdu. nəticə inandırıcı görünür, amma yanlışdır.',
        en: '`COUNT(*)` counts rows, and `LEFT JOIN` had made one row for a guest without a partner too. the result looks believable, but it is wrong.',
      },
      Picture: FalseOne,
    },
    {
      label: same('`SUM(o.glasses)`'),
      mood: 'sleepy',
      says: { az: 'boş yer… bu, sıfırdır, ya sirr?', en: 'an empty place… is that zero, or a secret?' },
      example: sql(perGuest('SUM(o.glasses) AS total'), '  name  | total\n--------+-------\n kamran |     3\n dolma  |     5\n nergiz |\n xezri  |'),
      meaning: {
        az: 'nərgizdə və xəzridə toplamağa heç bir dəyər yox idi, ona görə cəm `NULL`-dur.',
        en: 'for nərgiz and xəzri there was no value to add up, so the sum is `NULL`.',
      },
      Picture: EmptySum,
    },
    {
      label: same('`COALESCE`'),
      mood: 'smug',
      says: { az: 'sıfır yazıldı. borcum yoxdur, sağ olun!', en: 'it says zero. i owe nothing, goodbye!' },
      example: sql(perGuest('COALESCE(SUM(o.glasses), 0) AS total'), '  name  | total\n--------+-------\n kamran |     3\n dolma  |     5\n nergiz |     0\n xezri  |     0'),
      meaning: {
        az: '`NULL` yerinə 0 gəldi, dolu cəmlər isə dəyişmədi. bunu yalnız “heç nə yoxdur” doğrudan sıfır demək olanda yaz.',
        en: '0 took the place of `NULL`, and the other sums stayed the same. do this only when “nothing there” really means zero.',
      },
      Picture: FilledSum,
    },
  ],
}

const marks = `CREATE TABLE marks (student text, subject text, points integer);
INSERT INTO marks VALUES ('aysel', 'sql', 90), ('tural', 'sql', 70), ('nigar', 'sql', NULL), ('aysel', 'git', 60), ('tural', 'git', 80);`

const quiz: Question[] = [
  {
    kind: 'choice', id: 'marks-count', idea: 'functions',
    question: { az: '`marks`-da beş sətir var, nigarın balı hələ `NULL`-dur. nə çıxacaq?', en: '`marks` has five rows, and nigar’s points are still `NULL`. what comes out?' },
    example: sql('SELECT COUNT(*) AS a,\n  COUNT(points) AS b\nFROM marks;', ' a | b\n---+---\n 5 | 4', marks),
    options: [
      { az: '5 və 4', en: '5 and 4' },
      { az: '5 və 5', en: '5 and 5' },
      { az: '4 və 4', en: '4 and 4' },
      { az: '4 və 5', en: '4 and 5' },
    ],
    explanation: {
      az: '`COUNT(*)` sətirləri sayır, `COUNT(points)` isə balı yazılmış sətirləri.',
      en: '`COUNT(*)` counts the rows, `COUNT(points)` only the rows with points in them.',
    },
  },
  {
    kind: 'choice', id: 'marks-average', idea: 'functions',
    question: { az: '`sql` fənnində ballar 90, 70 və `NULL`-dur. orta bal neçə olacaq?', en: 'the points in `sql` are 90, 70 and `NULL`. what will the average be?' },
    example: sql("SELECT ROUND(AVG(points)) AS average\nFROM marks\nWHERE subject = 'sql';", ' average\n---------\n      80', marks),
    options: [same('80'), same('53'), same('160'), same('`NULL`')],
    explanation: {
      az: '`AVG` funksiyası `NULL`-u nə toplayır, nə də sayır: 160 bölünür 2-yə. 3-ə bölsəydi, 53 alınardı.',
      en: '`AVG` neither adds nor counts the `NULL`: 160 is divided by 2. divided by 3 it would be 53.',
    },
  },
  {
    kind: 'choice', id: 'marks-groups', idea: 'groups',
    question: { az: 'beş sətirdə üç tələbə və iki fənn var. nəticədə neçə sətir olacaq?', en: 'the five rows have three students and two subjects. how many rows does the result have?' },
    example: sql('SELECT subject, MAX(points)\nFROM marks\nGROUP BY subject\nORDER BY subject;', ' subject | max\n---------+-----\n git     |  80\n sql     |  90', marks),
    options: [same('2'), same('3'), same('5'), same('1')],
    explanation: {
      az: 'hər fərqli `subject` bir qrupdur, hər qrupdan bir sətir qalır. `GROUP BY` olmasaydı, bir sətir olardı.',
      en: 'every different `subject` is a group, and one row is left of each group. without a `GROUP BY` there would be a single row for everything.',
    },
  },
  {
    kind: 'choice', id: 'marks-not-grouped', idea: 'groups',
    question: { az: 'bu sorğu niyə işləmir?', en: 'why does this query not work?' },
    example: sql('SELECT subject, student, COUNT(*)\nFROM marks\nGROUP BY subject;', 'ERROR:  column "marks.student" must appear in the GROUP BY clause or be used in an aggregate function', marks),
    options: [
      { az: 'bir fənndə bir neçə `student` var', en: 'one subject has several values of `student`' },
      { az: '`COUNT(*)` birinci yazılmalıdır', en: '`COUNT(*)` has to be written first' },
      { az: '`GROUP BY`-dan əvvəl `WHERE` lazımdır', en: '`GROUP BY` needs a `WHERE` before it' },
      { az: '`points` boş olan sətir sayıla bilmir', en: 'a row with empty `points` can’t be counted' },
    ],
    explanation: {
      az: 'bir qrupdan bir sətir qalır, orada isə yalnız bir ad ola bilər. `student`-i ya `GROUP BY`-a əlavə et, ya da `SELECT`-dən çıxar.',
      en: 'one row is left of a group, and it has room for one name. add `student` to the `GROUP BY`, or take it out of the `SELECT`.',
    },
  },
  {
    kind: 'choice', id: 'marks-having', idea: 'having',
    question: { az: 'orta balı 75-dən yüksək olan tələbələr lazımdır. şərt hara və necə yazılır?', en: 'you need the students whose average is above 75. where does the condition go?' },
    options: [
      { az: '`HAVING AVG(points) > 75`, `GROUP BY`-dan sonra', en: '`HAVING AVG(points) > 75`, after `GROUP BY`' },
      { az: '`WHERE AVG(points) > 75`, `GROUP BY`-dan əvvəl', en: '`WHERE AVG(points) > 75`, before `GROUP BY`' },
      { az: '`WHERE points > 75`, `GROUP BY`-dan əvvəl', en: '`WHERE points > 75`, before `GROUP BY`' },
      { az: '`HAVING points > 75`, `GROUP BY`-dan sonra', en: '`HAVING points > 75`, after `GROUP BY`' },
    ],
    explanation: {
      az: 'orta bal qrupun dəyəridir, ona görə `HAVING`. `WHERE points > 75` xəta vermir, amma zəif balları əvvəlcədən atır və orta yalançı yüksək çıxır.',
      en: 'an average belongs to a group, so it is `HAVING`. `WHERE points > 75` gives no error, but throws out the low points first, and the average comes out too high.',
    },
  },
  {
    kind: 'choice', id: 'marks-where-first', idea: 'having',
    question: { az: 'aysel 90 və 60, tural 70 və 80 bal alıb, nigarın balı yoxdur. kim qalacaq?', en: 'aysel got 90 and 60, tural 70 and 80, and nigar has no points. who is left?' },
    example: sql('SELECT student\nFROM marks\nWHERE points >= 70\nGROUP BY student\nHAVING COUNT(*) = 2\nORDER BY student;', ' student\n---------\n tural', marks),
    options: [same('tural'), same('aysel'), { az: 'aysel və tural', en: 'aysel and tural' }, { az: 'heç kim', en: 'nobody' }],
    explanation: {
      az: '`WHERE` ayselin 60-ını əvvəlcədən atdı, onun qrupunda bir sətir qaldı. turalın iki sətri də yerindədir.',
      en: '`WHERE` threw out aysel’s 60 first, so one row was left in that group. both rows of tural are still there.',
    },
  },
  {
    kind: 'choice', id: 'marks-subquery', idea: 'subqueries',
    question: { az: '`git` balları 60 və 80-dir. `sql`-də kimin balı onların hamısından yüksəkdir? (`sql`: aysel 90, tural 70, nigar `NULL`)', en: 'the `git` points are 60 and 80. who has more than that maximum in `sql`? (`sql`: aysel 90, tural 70, nigar `NULL`)' },
    example: sql("SELECT student FROM marks\nWHERE subject = 'sql' AND points > (\n  SELECT MAX(points) FROM marks\n  WHERE subject = 'git'\n);", ' student\n---------\n aysel', marks),
    options: [same('aysel'), { az: 'aysel və tural', en: 'aysel and tural' }, { az: 'aysel və nigar', en: 'aysel and nigar' }, { az: 'heç kim', en: 'nobody' }],
    explanation: {
      az: 'mötərizədəki sorğu 80 verir. 90 ondan böyükdür, 70 yox. `NULL > 80` isə `true` olmur.',
      en: 'the query in brackets gives 80. 90 is more than that, 70 is not. and `NULL > 80` is not `true`.',
    },
  },
  {
    kind: 'choice', id: 'count-star-left', idea: 'zeros',
    question: { az: 'hər içməlinin neçə sifarişi olduğunu sayırsan: `drinks AS d LEFT JOIN orders AS o`. şərbəti heç kim istəməyib. `COUNT(*)` şərbət üçün neçə göstərəcək?', en: 'you count the orders of every drink with `drinks AS d LEFT JOIN orders AS o`. nobody ordered sherbet. what does `COUNT(*)` show for sherbet?' },
    options: [
      { az: '1, çünki cütsüz sətir də sayılır', en: '1, because that empty row counts' },
      { az: '0, çünki `NULL`-lar ötürülür', en: '0, because `NULL`s are skipped' },
      { az: '`NULL`, çünki sifariş tapılmır', en: '`NULL`, because no order is found' },
      { az: 'şərbət nəticədə olmayacaq', en: 'sherbet will not be in the result' },
    ],
    explanation: {
      az: '`COUNT(*)` dəyərlərə baxmır, sətirləri sayır, `LEFT JOIN` isə şərbət üçün bir sətir saxladı. 0 almaq üçün `COUNT(o.id)` yazılır.',
      en: '`COUNT(*)` does not look at the values, it counts rows, and `LEFT JOIN` kept one row for sherbet. to get 0, write `COUNT(o.id)`.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-having', idea: 'having',
    question: { az: '`WHERE` ilə `HAVING` arasında fərq nədir?', en: 'what is the difference between `WHERE` and `HAVING`?' },
    options: [
      { az: '`WHERE` sətirləri, `HAVING` hazır qrupları süzür', en: '`WHERE` filters rows, `HAVING` finished groups' },
      { az: '`WHERE` mətnlər, `HAVING` ədədlər üçündür', en: '`WHERE` is for texts, `HAVING` is for numbers' },
      { az: '`WHERE` cədvəldən silir, `HAVING` yalnız gizlədir', en: '`WHERE` deletes from the table, `HAVING` only hides' },
    ],
    explanation: { az: 'biri qruplaşdırmadan əvvəl, o biri sonra işləyir. ona görə aggregate funksiya ilə şərt `HAVING`-ə yazılır.', en: 'one works before the grouping, the other after it. that is why a condition with an aggregate function goes into `HAVING`.' },
  },
  {
    kind: 'choice', id: 'k-count', idea: 'functions',
    question: { az: '`COUNT(*)` və `COUNT(phone)` nə vaxt fərqli cavab verir?', en: 'when do `COUNT(*)` and `COUNT(phone)` give different answers?' },
    options: [
      { az: 'bəzi sətirlərdə `phone` boş olanda', en: 'when `phone` is empty in some rows' },
      { az: 'iki sətirdə eyni `phone` olanda', en: 'when two rows have the same `phone`' },
      { az: 'cədvəldə `phone`-dan başqa sütun da olanda', en: 'when the table has more columns than `phone`' },
    ],
    explanation: { az: '`COUNT(phone)` bütün `NULL`-ları ötürür. təkrarları isə sayır, onları `COUNT(DISTINCT phone)` ayırır.', en: '`COUNT(phone)` skips the `NULL`s. it does count repeats, and `COUNT(DISTINCT phone)` is for leaving those out.' },
  },
  {
    kind: 'choice', id: 'k-not-in', idea: 'subqueries',
    question: { az: '`NOT IN (SELECT ...)` gözlənilmədən boş nəticə verdi. birinci nəyi yoxlayırsan?', en: '`NOT IN (SELECT ...)` gives an empty result that you did not expect. what do you check first?' },
    options: [
      { az: 'subquery-nin cavabında `NULL` varmı', en: 'whether there is a `NULL` in the subquery’s answer' },
      { az: 'subquery-də `ORDER BY` yazılıbmı', en: 'whether the subquery has an `ORDER BY`' },
      { az: 'hər iki cədvəldə sütun sayı eynidirmi', en: 'whether both tables have the same number of columns' },
    ],
    explanation: { az: 'bir `NULL` bəs edir ki, `NOT IN` heç bir sətri buraxmasın. `WHERE ... IS NOT NULL` əlavə et.', en: 'one `NULL` is enough for `NOT IN` to let nothing through. add a `WHERE ... IS NOT NULL`.' },
  },
]

const visits = `CREATE TABLE visits (day text, guests integer);
INSERT INTO visits VALUES ('monday', 6), ('tuesday', NULL), ('friday', 3);`

export const lesson: Lesson = {
  mainIdea: {
    az: 'aggregate funksiya çox sətirdən bir dəyər çıxarır, `GROUP BY` isə bunu hər qrup üçün ayrıca edir. `WHERE` sətirləri, `HAVING` qrupları süzür.',
    en: 'an aggregate function makes one value out of many rows, and `GROUP BY` does this for each group. `WHERE` filters rows, `HAVING` filters groups.',
  },
  opening: {
    cast: { left: 'samo', behind: 'kamran', right: 'noxud' },
    Props: CountingProps,
    shots: [
      { seconds: 1.5, speaker: 'samo', text: { az: 'bu gün neçə stəkan getdi?', en: 'how many glasses did we sell today?' }, moods: { noxud: 'happy' } },
      { seconds: 1.6, speaker: 'noxud', text: { az: 'iki, üç, dörd… kim danışdı?', en: 'two, three, four… who said that?' }, moods: { noxud: 'smug' } },
      { seconds: 1.7, speaker: 'noxud', text: { az: 'çaşdım! yenidən: bir, iki…', en: 'i lost count! again: one, two…' }, moods: { noxud: 'crying', samo: 'furious', kamran: 'shocked' } },
      { seconds: 1.7, speaker: 'samo', text: { az: 'səhərə qədər belə sayacaq!', en: 'this will take until morning!' }, moods: { samo: 'crying', kamran: 'calm', noxud: 'sleepy' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'bir sətir yazdım: on bir. iş bağlandı.', en: 'i wrote one line: eleven. case closed.' }, moods: { kamran: 'smug', samo: 'loving', noxud: 'shocked' } },
    ],
  },
  parts: [functions, groups, havingPart, subqueries, zeros],
  mistakes: [
    {
      title: { az: 'ən bahalının adını `MAX` ilə istəmək', en: 'asking for the name of the maximum' },
      wrong: sql('SELECT name, MAX(price)\nFROM drinks;', 'ERROR:  column "drinks.name" must appear in the GROUP BY clause or be used in an aggregate function'),
      right: sql('SELECT name, price\nFROM drinks\nORDER BY price DESC\nLIMIT 1;', '  name  | price\n--------+-------\n coffee |  4.50'),
      why: {
        az: '`MAX` bütün cədvəldən bir dəyər çıxarır, dörd ad isə bir sətrə sığmır. bütöv sətir lazımdırsa, sırala və birincini götür. iki içməli eyni dərəcədə bahadırsa, `LIMIT 1` yalnız birini göstərər.',
        en: '`MAX` makes one value out of the whole table, and four names don’t fit into one row. if you want the whole row, sort and take the first. if two drinks share the top price, `LIMIT 1` shows only one of them.',
      },
    },
    {
      title: { az: '`AS` adını `HAVING`-də işlətmək', en: 'using a name from `AS` in the `HAVING`' },
      wrong: sql('SELECT drink_id, SUM(glasses) AS total\nFROM orders\nGROUP BY drink_id\nHAVING total > 3;', 'ERROR:  column "total" does not exist'),
      right: sql('SELECT drink_id, SUM(glasses) AS total\nFROM orders\nGROUP BY drink_id\nHAVING SUM(glasses) > 3;', ' drink_id | total\n----------+-------\n        1 |     9'),
      why: {
        az: '`HAVING` hissəsi `SELECT`-dən əvvəl işləyir, `total` adı hələ verilməyib. funksiyanı təkrar yaz. SQLite kimi bəzi database-lər bu adı qəbul edir, ona görə internetdəki nümunə səndə işləməyə bilər.',
        en: '`HAVING` works before the `SELECT`, so the name `total` has not been given yet. write the function again. some databases, like SQLite, accept the name, so an example from the web may not work for you.',
      },
    },
    {
      title: { az: '`AVG` üçün `NULL`-u sıfır sanmaq', en: 'taking `NULL` for a zero in `AVG`' },
      wrong: sql('SELECT ROUND(AVG(guests), 1) AS average\nFROM visits;', ' average\n---------\n     4.5', visits),
      right: sql('SELECT ROUND(AVG(COALESCE(guests, 0)), 1)\n  AS average\nFROM visits;', ' average\n---------\n     3.0', visits),
      why: {
        az: 'bazar ertəsi 6, cümə 3 qonaq gəlib, çərşənbə axşamı isə heç kim gəlməyib və yer boş saxlanılıb. `AVG` boş günü ötürdü: 9 bölünür 2-yə. boş yer burada “sıfır” deməkdirsə, bunu özün yazmalısan.',
        en: '6 guests came on monday and 3 on friday. nobody came on tuesday, and the place was left empty. `AVG` skipped the empty day: 9 divided by 2. if an empty place means “zero” here, you have to say so yourself.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`: çox sətirdən bir dəyər', en: '`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`: one value from many rows' },
      { az: '`COUNT(*)` sətirlər, `COUNT(sütun)` isə `NULL` olmayanlar', en: '`COUNT(*)` rows, `COUNT(column)` the ones that are not `NULL`' },
      { az: '`SELECT`-də: `GROUP BY` sütunu, ya da aggregate funksiya', en: 'in the `SELECT`: a `GROUP BY` column or an aggregate function' },
      { az: '`WHERE` qrupdan əvvəl, `HAVING` qrupdan sonra', en: '`WHERE` before the grouping, `HAVING` after it' },
      { az: 'subquery: `>` ilə bir dəyər, `IN` ilə siyahı', en: 'a subquery: one value with `>`, a list with `IN`' },
      { az: '`NOT IN` siyahısında `NULL` olmasın', en: 'keep `NULL` out of a `NOT IN` list' },
      { az: 'sıfırlar üçün: `LEFT JOIN` və `COUNT(o.id)`', en: 'to keep the zeros: `LEFT JOIN` and `COUNT(o.id)`' },
    ],
    example: sql('SELECT drink_id, COUNT(*) AS orders\nFROM orders\nWHERE glasses > 1\nGROUP BY drink_id\nHAVING COUNT(*) > 1;', ' drink_id | orders\n----------+--------\n        1 |      3'),
  },
  game: {
    kind: 'order',
    task: {
      az: 'sorğunu yığ: 1 stəkandan böyük sifarişlərdən hər içməlinin cəmini tap, cəmi 3-dən çox olanları göstər, böyükdən kiçiyə düz.',
      en: 'build the query: from the orders of more than 1 glass, find the sum for every drink, show the sums above 3, from big to small.',
    },
    lines: ['SELECT drink_id, SUM(glasses) AS total', 'FROM orders', 'WHERE glasses > 1', 'GROUP BY drink_id', 'HAVING SUM(glasses) > 3', 'ORDER BY total DESC;'],
    explanation: {
      az: '`WHERE` sətirləri qrupdan əvvəl süzür, ona görə `GROUP BY`-dan yuxarıdadır. `HAVING` qruplardan sonra gəlir. `ORDER BY` axırdadır, orada `total` adını işlətmək olar.',
      en: '`WHERE` filters rows before the grouping, so it stands above `GROUP BY`. `HAVING` comes after the groups. `ORDER BY` is last, and there you may use the name `total`.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'PostgreSQL: aggregate functions, first steps', url: 'https://www.postgresql.org/docs/16/tutorial-agg.html' },
    { title: 'PostgreSQL: list of aggregate functions', url: 'https://www.postgresql.org/docs/16/functions-aggregate.html' },
    { title: 'PostgreSQL: GROUP BY and HAVING', url: 'https://www.postgresql.org/docs/16/queries-table-expressions.html' },
    { title: 'PostgreSQL: IN and NOT IN', url: 'https://www.postgresql.org/docs/16/functions-subquery.html' },
    { title: 'PostgreSQL: COALESCE', url: 'https://www.postgresql.org/docs/16/functions-conditional.html' },
  ],
}
