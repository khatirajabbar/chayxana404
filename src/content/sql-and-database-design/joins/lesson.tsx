import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import { teaHouse } from '../querying-data/teaHouse'
import {
  AskedWhileJoining, DrinksMeet, EverybodyStays, GuestsStay, NumbersMeet, NumbersProps, OnlyNumbers, OnlyPairs, OrdersStay, SortedOutLater,
  TurnedAround, UnknownGuestToo, WhichId, WhoDrinksWhat, WithoutOrder, WithTheBill,
} from './pictures'

// Everything typed after the code was printed by a real run on PostgreSQL 16.
const sql = (code: string, prints: string, setup = teaHouse) => ({ language: 'sql', code, prints, setup }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const joinOn: Part = {
  title: { az: '`JOIN` və `ON`: nömrədən ada', en: '`JOIN` and `ON`: from a number to a name' },
  paragraphs: [
    {
      az: '`orders` cədvəlində iki foreign key var: `guest_id` qonağın, `drink_id` içməlinin nömrəsidir. adlar isə `guests` və `drinks` cədvəllərindədir. `JOIN` iki cədvəlin sətirlərini bir nəticədə yan-yana qoyur, `ON` isə hansı sətrin hansına uyğun olduğunu deyir.',
      en: 'the table `orders` has two foreign keys: `guest_id` is the number of the guest, `drink_id` the number of the drink. the names are in the tables `guests` and `drinks`. `JOIN` puts the rows of two tables side by side in one result, and `ON` says which row belongs to which.',
    },
    {
      az: 'şərt adətən belədir: foreign key bərabərdir o biri cədvəlin primary key-inə. bizdə bu, `o.guest_id = g.id`-dir.',
      en: 'the condition is usually: the foreign key equals the primary key of the other table. here that is `o.guest_id = g.id`.',
    },
    {
      az: '`orders AS o` cədvələ bu sorğu üçün qısa ad verir, buna alias deyilir. `o.glasses` “`orders`-dəki `glasses`” deməkdir. iki cədvəldə eyni adlı sütun varsa, qabağına cədvəlin adını yazmalısan.',
      en: '`orders AS o` gives the table a short name for this query, called an alias. `o.glasses` means “`glasses` from `orders`”. if both tables have a column with the same name, you have to write the table in front.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma sifarişlərin sahibini axtarır:', en: 'dolma wants to know whose orders these are:' },
  choices: [
    {
      label: { az: '`JOIN` olmadan', en: 'without a `JOIN`' },
      mood: 'sleepy',
      says: { az: 'bir, iki, bir… bunlar kimdir? yatıram.', en: 'one, two, one… who are they? i’m going to sleep.' },
      example: sql('SELECT *\nFROM orders\nORDER BY id;', ' id | guest_id | drink_id | glasses\n----+----------+----------+---------\n  1 |        1 |        1 |       2\n  2 |        2 |        3 |       1\n  3 |        1 |        2 |       1\n  4 |          |        1 |       3'),
      meaning: {
        az: 'məlumat düzdür, amma insan üçün yarımçıqdır: qonaq 1 kimdir, içməli 3 nədir, bu cədvəl bilmir. 4-cü sifarişin qonağı isə heç yazılmayıb.',
        en: 'the data is right, but only half useful to a person: this table does not know who guest 1 is or what drink 3 is. and for order 4, no guest was written down at all.',
      },
      Picture: OnlyNumbers,
    },
    {
      label: { az: 'qonaqlarla', en: 'with the guests' },
      mood: 'happy',
      says: { az: 'iki mənəm! bir stəkan, bir yuxu.', en: 'two is me! one glass, one nap.' },
      example: sql('SELECT o.id, g.name, o.glasses\nFROM orders AS o\nJOIN guests AS g ON o.guest_id = g.id\nORDER BY o.id;', ' id |  name  | glasses\n----+--------+---------\n  1 | kamran |       2\n  2 | dolma  |       1\n  3 | kamran |       1'),
      meaning: {
        az: 'kamran iki dəfə gəldi, çünki iki sifarişi var: hər uyğun cüt bir sətirdir. 4-cü sifariş isə yoxa çıxdı, səbəbi növbəti hissədədir.',
        en: 'kamran is there twice because kamran has two orders: every matching pair is one row. and order 4 has disappeared, the next part tells you why.',
      },
      Picture: NumbersMeet,
    },
    {
      label: { az: 'içməlilərlə', en: 'with the drinks' },
      mood: 'calm',
      says: { az: 'kakao mənimdir. adımı yazmasalar da.', en: 'the cocoa is mine. even without my name on it.' },
      example: sql('SELECT o.id, d.name, o.glasses\nFROM orders AS o\nJOIN drinks AS d ON o.drink_id = d.id\nORDER BY o.id;', ' id |  name  | glasses\n----+--------+---------\n  1 | tea    |       2\n  2 | cocoa  |       1\n  3 | coffee |       1\n  4 | tea    |       3'),
      meaning: {
        az: 'eyni qayda, başqa açar: indi `drink_id` ilə `drinks` cədvəlinin `id`-si görüşdü. hər sifarişin içməlisi yazılıb, ona görə dördü də burada.',
        en: 'the same rule with another key: this time `drink_id` met the `id` of `drinks`. every order has a drink, so all four are here.',
      },
      Picture: DrinksMeet,
    },
    {
      label: { az: 'cədvəli yazılmayan `id`', en: 'a bare `id`' },
      mood: 'furious',
      says: { az: 'hansı `id`? məni bunun üçün oyatdın?', en: 'which `id`? you woke me up for this?' },
      example: sql('SELECT id, name\nFROM orders AS o\nJOIN guests AS g ON o.guest_id = g.id;', 'ERROR:  column reference "id" is ambiguous'),
      meaning: {
        az: '“ambiguous” “birmənalı deyil” deməkdir: `id` hər iki cədvəldə var. `o.id` və ya `g.id` yaz. `name` isə yalnız `guests`-dədir, onda sual yaranmır.',
        en: '“ambiguous” means it could be either: both tables have an `id`. write `o.id` or `g.id`. there is no such question about `name`, only `guests` has one.',
      },
      Picture: WhichId,
    },
  ],
}

const guestsWithOrders = (kind: string, rest: string) => `SELECT g.name, o.glasses\nFROM guests AS g\n${kind} orders AS o\n  ON o.guest_id = g.id\n${rest}`

const leftJoin: Part = {
  title: { az: 'inner join və left join', en: 'inner join and left join' },
  paragraphs: [
    {
      az: 'adi `JOIN`-in tam adı `INNER JOIN`-dir. o, yalnız cütü tapılan sətirləri saxlayır. sifarişi olmayan qonaq da, qonağı bilinməyən sifariş də nəticədən düşür.',
      en: 'the full name of a plain `JOIN` is `INNER JOIN`. it keeps only the rows that found a partner. a guest without an order drops out, and so does an order without a guest.',
    },
    {
      az: '`LEFT JOIN` soldakı, yəni `FROM`-dan sonra yazılan cədvəlin bütün sətirlərini saxlayır. cütü yoxdursa, sağdakı cədvəlin sütunlarına `NULL` yazılır.',
      en: '`LEFT JOIN` keeps every row of the left table, the one written after `FROM`. where there is no partner, the columns of the right table are filled with `NULL`.',
    },
    {
      az: 'bu `NULL` faydalıdır: `WHERE o.id IS NULL` “sifarişi olmayanlar” deməkdir. `o.id` primary key-dir, ona görə yalnız cüt tapılmayanda boş ola bilər.',
      en: 'this `NULL` is useful: `WHERE o.id IS NULL` means “the ones without an order”. `o.id` is a primary key, so it can only be empty when no partner was found.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri heç nə sifariş etməyib. siyahıda görünəcək?', en: 'xəzri has not ordered anything. will xəzri be on the list?' },
  choices: [
    {
      label: same('`JOIN`'),
      mood: 'smug',
      says: { az: 'sifariş yoxdur, mən də yoxam. azadlıq!', en: 'no order, no me. freedom!' },
      example: sql(guestsWithOrders('JOIN', 'ORDER BY o.id;'), '  name  | glasses\n--------+---------\n kamran |       2\n dolma  |       1\n kamran |       1'),
      meaning: {
        az: 'nərgizin və xəzrinin cütü tapılmadı, ona görə onlar nəticədə yoxdur. `guests` cədvəlində isə yerlərindədirlər.',
        en: 'nərgiz and xəzri found no partner, so they are not in the result. in the table `guests` they are still in their places.',
      },
      Picture: OnlyPairs,
    },
    {
      label: same('`LEFT JOIN`'),
      mood: 'shocked',
      says: { az: 'boş əllə də yazdılar məni!', en: 'they wrote me down even with empty hands!' },
      example: sql(guestsWithOrders('LEFT JOIN', 'ORDER BY g.id, o.id;'), '  name  | glasses\n--------+---------\n kamran |       2\n kamran |       1\n dolma  |       1\n nergiz |\n xezri  |'),
      meaning: {
        az: 'bütün qonaqlar gəldi. nərgizin və xəzrinin `glasses` yeri boşdur: bu, 0 deyil, “sifariş tapılmadı” deməkdir.',
        en: 'all the guests came. `glasses` is empty for nərgiz and xəzri: that is not a 0, it means “no order was found”.',
      },
      Picture: GuestsStay,
    },
    {
      label: same('`WHERE o.id IS NULL`'),
      mood: 'crying',
      says: { az: 'yaxşı, tutuldum. bir çay gətirin.', en: 'all right, caught. bring me a tea.' },
      example: sql('SELECT g.name\nFROM guests AS g\nLEFT JOIN orders AS o\n  ON o.guest_id = g.id\nWHERE o.id IS NULL\nORDER BY g.id;', '  name\n--------\n nergiz\n xezri'),
      meaning: {
        az: '“heç vaxt sifariş verməyən qonaqlar” sualının cavabı. adi `JOIN` ilə bu sual işləməzdi: orada cütsüz sətirlər artıq yoxdur.',
        en: 'this answers “which guests have never ordered?”. a plain `JOIN` could not do it: there, the rows without a partner are already gone.',
      },
      Picture: WithoutOrder,
    },
  ],
}

const otherJoins: Part = {
  title: { az: 'right join və full join', en: 'right join and full join' },
  paragraphs: [
    {
      az: '`RIGHT JOIN` `LEFT JOIN`-in güzgüdəki əksidir: sağdakı, yəni `JOIN`-dən sonra yazılan cədvəlin bütün sətirlərini saxlayır.',
      en: '`RIGHT JOIN` is the mirror of `LEFT JOIN`: it keeps every row of the right table, the one written after `JOIN`.',
    },
    {
      az: 'cədvəllərin yerini dəyişsən, eyni cavabı `LEFT JOIN` də verir. çoxları elə onu yazır: əsas cədvəl həmişə birinci gəlir, oxumaq rahat olur.',
      en: 'swap the two tables, and a `LEFT JOIN` gives the same answer. many people write only that one: the main table always comes first, which is easier to read.',
    },
    {
      az: '`FULL JOIN` heç kimi itirmir: həm cütləri, həm soldan, həm də sağdan cütsüz qalanları göstərir. iki siyahını tutuşduranda lazım olur.',
      en: '`FULL JOIN` loses nobody: it shows the pairs, and the ones without a partner from both sides. it helps when you compare two lists.',
    },
  ],
  who: 'samo',
  tryIt: { az: '4-cü sifarişin qonağı yazılmayıb. samo onu itirmək istəmir:', en: 'nobody wrote down the guest of order 4. samo doesn’t want to lose it:' },
  choices: [
    {
      label: same('`RIGHT JOIN`'),
      mood: 'shocked',
      says: { az: 'üç stəkan içib, adını deməyib!', en: 'three glasses, and no name!' },
      example: sql(guestsWithOrders('RIGHT JOIN', 'ORDER BY o.id;'), '  name  | glasses\n--------+---------\n kamran |       2\n dolma  |       1\n kamran |       1\n        |       3'),
      meaning: {
        az: 'sağdakı cədvəl `orders`-dir, ona görə dörd sifarişin hamısı burada. axırıncının adı boşdur. nərgiz və xəzri isə düşdü.',
        en: 'the right table is `orders`, so all four orders are here. the last one has an empty name. and nərgiz and xəzri dropped out.',
      },
      Picture: OrdersStay,
    },
    {
      label: { az: 'cədvəllərin yerini dəyiş', en: 'swap the tables' },
      mood: 'calm',
      says: { az: 'eyni çay, stəkan o biri əldə.', en: 'same tea, glass in the other hand.' },
      example: sql('SELECT g.name, o.glasses\nFROM orders AS o\nLEFT JOIN guests AS g\n  ON o.guest_id = g.id\nORDER BY o.id;', '  name  | glasses\n--------+---------\n kamran |       2\n dolma  |       1\n kamran |       1\n        |       3'),
      meaning: {
        az: 'nəticə eynidir. indi `orders` cədvəli `FROM`-dadır, ona görə bütün sifarişləri `LEFT JOIN` saxladı.',
        en: 'the result is the same. now `orders` stands after `FROM`, so it was `LEFT JOIN` that kept all the orders.',
      },
      Picture: TurnedAround,
    },
    {
      label: same('`FULL JOIN`'),
      mood: 'loving',
      says: { az: 'hamı gəldi! əlavə stəkan gətirin!', en: 'everybody is here! bring more glasses!' },
      example: sql(guestsWithOrders('FULL JOIN', 'ORDER BY o.id, g.id;'), '  name  | glasses\n--------+---------\n kamran |       2\n dolma  |       1\n kamran |       1\n        |       3\n nergiz |\n xezri  |'),
      meaning: {
        az: 'üç cüt, bir adsız sifariş, iki sifarişsiz qonaq: altı sətir. `FULL JOIN` PostgreSQL və SQL Server-də var, MySQL-də yoxdur.',
        en: 'three pairs, one order without a name, two guests without an order: six rows. PostgreSQL and SQL Server have a `FULL JOIN`, MySQL does not.',
      },
      Picture: EverybodyStays,
    },
  ],
}

const threeTables = (columns: string, kind = 'JOIN') =>
  `SELECT ${columns}\nFROM orders AS o\n${kind} guests AS g\n  ON o.guest_id = g.id\nJOIN drinks AS d ON o.drink_id = d.id\nORDER BY o.id;`

const three: Part = {
  title: { az: 'üç cədvəl bir sorğuda', en: 'three tables in one query' },
  paragraphs: [
    {
      az: 'bir sorğuda bir neçə `JOIN` ola bilər. hər biri öz `ON` şərti ilə əvvəlki nəticəyə bir cədvəl də qoşur.',
      en: 'one query can have several `JOIN`s. each one adds another table to the result so far, with its own `ON`.',
    },
    {
      az: '`orders` ortadakı cədvəldir: həm qonağın, həm də içməlinin nömrəsi ondadır. bir qonaq çox içməli, bir içməlini də çox qonaq sifariş edə bilər. buna many-to-many əlaqə deyilir. onu oxuyanda ortadan başlayıb hər iki tərəfə gedirik.',
      en: '`orders` is the table in the middle: it has both the number of the guest and the number of the drink. one guest can order many drinks, and one drink can be ordered by many guests. this is called a many-to-many relationship. to read it, start in the middle and go to both sides.',
    },
    {
      az: '`guests`-də də, `drinks`-də də `name` var. nəticədə qarışmasın deyə onlara `AS` ilə ad ver.',
      en: 'both `guests` and `drinks` have a `name`. give them names with `AS`, so that you can tell them apart in the result.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə hesabı yazır:', en: 'lalə is writing the bill:' },
  choices: [
    {
      label: { az: 'kim nə içdi?', en: 'who drank what?' },
      mood: 'calm',
      says: { az: 'nömrələr getdi, adlar gəldi. rahatlıq!', en: 'the numbers are gone, the names are here. bliss!' },
      example: sql(threeTables('g.name AS guest,\n  d.name AS drink'), ' guest  | drink\n--------+--------\n kamran | tea\n dolma  | cocoa\n kamran | coffee'),
      meaning: {
        az: 'hər sətirdə üç cədvəl iştirak etdi: sifariş, onun qonağı və onun içməlisi.',
        en: 'three tables took part in every row: the order, its guest and its drink.',
      },
      Picture: WhoDrinksWhat,
    },
    {
      label: { az: 'hesabla birlikdə', en: 'with the sum' },
      mood: 'smug',
      says: { az: 'kamran, qaçma. iki çay, dörd manat.', en: 'kamran, don’t run. two teas, four manat.' },
      example: sql(threeTables('g.name AS guest,\n  d.name AS drink,\n  d.price * o.glasses AS total'), ' guest  | drink  | total\n--------+--------+-------\n kamran | tea    |  4.00\n dolma  | cocoa  |  3.50\n kamran | coffee |  4.50'),
      meaning: {
        az: 'qiymət `drinks`-dən, stəkan sayı `orders`-dən gəldi. cədvəllər birləşəndən sonra onların sütunları ilə birlikdə hesab aparmaq olur.',
        en: 'the price came from `drinks` and the number of glasses from `orders`. once tables are joined, you can calculate with the columns of all of them.',
      },
      Picture: WithTheBill,
    },
    {
      label: { az: 'adsız sifariş də qalsın', en: 'keep the nameless order' },
      mood: 'furious',
      says: { az: 'bu üç stəkanı kim içib?! hesabı kimədir?', en: 'who drank these three?! who gets the bill?' },
      example: sql(threeTables('g.name AS guest,\n  d.name AS drink', 'LEFT JOIN'), ' guest  | drink\n--------+--------\n kamran | tea\n dolma  | cocoa\n kamran | coffee\n        | tea'),
      meaning: {
        az: 'hər `JOIN` öz növünü seçir. qonaq olmaya bilər, ona görə `LEFT JOIN`. içməli isə bu sifarişlərin hamısında var, adi `JOIN` bəs edir.',
        en: 'every join has its own kind. the guest may be missing, so that one is a `LEFT JOIN`. all these orders have a drink, so a plain `JOIN` is enough there.',
      },
      Picture: UnknownGuestToo,
    },
  ],
}

const onOrWhere: Part = {
  title: { az: 'şərt `ON`-da, yoxsa `WHERE`-də?', en: 'a condition in `ON` or in `WHERE`?' },
  paragraphs: [
    {
      az: '`ON` cədvəllər birləşəndə işləyir: kim kimin cütüdür. `WHERE` isə birləşmədən sonra işləyir və hazır sətirləri süzür.',
      en: '`ON` works while the tables are being joined: who is a partner of whom. `WHERE` works after the join and filters the finished rows.',
    },
    {
      az: 'adi `JOIN`-də fərq görünmür. `LEFT JOIN`-də isə vacibdir: cütsüz sətirdə `o.glasses` boşdur, `WHERE o.glasses > 1` onu `true` saymır və atır. saxladığın qonaqlar yenə itir.',
      en: 'with a plain `JOIN` you see no difference. with a `LEFT JOIN` it matters: in a row without a partner, `o.glasses` is empty, so `WHERE o.glasses > 1` is not `true` and throws the row out. the guests you wanted to keep are lost again.',
    },
    {
      az: 'qayda: sağdakı cədvəlin şərti `ON`-a, soldakı cədvəlin şərti `WHERE`-ə. istisna `WHERE o.id IS NULL`-dur: onu cütsüzləri tapmaq üçün bilərəkdən yazırıq.',
      en: 'a rule of thumb: conditions on the right table go into `ON`, conditions on the left table into `WHERE`. the exception is `WHERE o.id IS NULL`: we write it on purpose, to find the ones without a partner.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'bütün qonaqlar lazımdır, yanında 1 stəkandan böyük sifarişlər. noxud süzgəci hara qoysun?', en: 'we want all the guests, and next to them their orders of more than 1 glass. where does noxud put the filter?' },
  choices: [
    {
      label: { az: '`WHERE`-ə', en: 'in the `WHERE`' },
      mood: 'shocked',
      says: { az: 'üç qonaq süzgəcdən düşdü! mən yeməmişəm!', en: 'three guests fell through the filter! i didn’t eat them!' },
      example: sql(guestsWithOrders('LEFT JOIN', 'WHERE o.glasses > 1\nORDER BY g.id;'), '  name  | glasses\n--------+---------\n kamran |       2'),
      meaning: {
        az: '`LEFT JOIN` hamını saxlamışdı, `WHERE` isə cütsüzləri və dolmanın 1 stəkanını atdı. eyni `WHERE` ilə adi `JOIN` də bu cavabı verərdi.',
        en: '`LEFT JOIN` had kept everybody, but the `WHERE` threw out the ones without a partner and dolma’s single glass. a plain `JOIN` with the same `WHERE` would give the same answer.',
      },
      Picture: SortedOutLater,
    },
    {
      label: { az: '`ON`-a', en: 'in the `ON`' },
      mood: 'happy',
      says: { az: 'hamı yerindədir! mən də günahsızam.', en: 'everybody is here! and i’m innocent.' },
      example: sql('SELECT g.name, o.glasses\nFROM guests AS g\nLEFT JOIN orders AS o\n  ON o.guest_id = g.id\n  AND o.glasses > 1\nORDER BY g.id;', '  name  | glasses\n--------+---------\n kamran |       2\n dolma  |\n nergiz |\n xezri  |'),
      meaning: {
        az: 'dolmanın sifarişi cüt sayılmadı, amma dolma özü siyahıda qaldı. cüt tapılmayanda `LEFT JOIN` boş yer qoyur.',
        en: 'dolma’s order did not count as a partner, but dolma is still on the list. when no partner is found, `LEFT JOIN` leaves an empty place.',
      },
      Picture: AskedWhileJoining,
    },
  ],
}

const cats = `CREATE TABLE owners (id integer PRIMARY KEY, name text);
CREATE TABLE cats (id integer PRIMARY KEY, name text, owner_id integer REFERENCES owners (id));
INSERT INTO owners VALUES (1, 'aysel'), (2, 'tural'), (3, 'nigar');
INSERT INTO cats VALUES (1, 'mimi', 1), (2, 'pasha', 1), (3, 'topal', NULL);`

const quiz: Question[] = [
  {
    kind: 'choice', id: 'cats-inner', idea: 'inner',
    question: { az: 'mimi və pasha ayselindir (`owner_id` 1), topalın sahibi yoxdur (`NULL`). `owners`-də aysel, tural və nigar var. neçə sətir gələcək?', en: 'mimi and pasha belong to aysel (`owner_id` 1), topal has no owner (`NULL`). `owners` has aysel, tural and nigar. how many rows come?' },
    example: sql('SELECT o.name, c.name AS cat\nFROM owners AS o\nJOIN cats AS c ON c.owner_id = o.id\nORDER BY c.id;', ' name  |  cat\n-------+-------\n aysel | mimi\n aysel | pasha', cats),
    options: [same('2'), same('1'), same('3'), same('4')],
    explanation: {
      az: 'iki cüt var, ikisi də ayselindir: aysel iki dəfə yazılır. topal, tural və nigar cütsüzdür.',
      en: 'there are two pairs, both with aysel, so aysel is written twice. topal, tural and nigar have no partner.',
    },
  },
  {
    kind: 'choice', id: 'cats-left', idea: 'left',
    question: { az: 'eyni cədvəllər: ayselin iki pişiyi var, tural və nigarın yoxdur, topal sahibsizdir. indi neçə sətir gələcək?', en: 'the same tables: aysel has two cats, tural and nigar have none, and topal has no owner. how many rows come now?' },
    example: sql('SELECT o.name, c.name AS cat\nFROM owners AS o\nLEFT JOIN cats AS c\n  ON c.owner_id = o.id\nORDER BY o.id, c.id;', ' name  |  cat\n-------+-------\n aysel | mimi\n aysel | pasha\n tural |\n nigar |', cats),
    options: [same('4'), same('3'), same('2'), same('5')],
    explanation: {
      az: 'iki cüt, üstəgəl boş yerlə tural və nigar. topal sağdakı cədvəldədir, onu `LEFT JOIN` saxlamır.',
      en: 'two pairs, plus tural and nigar with an empty place. topal is in the right table, and `LEFT JOIN` does not keep that one.',
    },
  },
  {
    kind: 'choice', id: 'cats-orphans', idea: 'left',
    question: { az: 'pişiyi olmayan sahiblər lazımdır: `FROM owners AS o LEFT JOIN cats AS c ON c.owner_id = o.id`. arxasınca nə yazılmalıdır?', en: 'you need the owners without a cat: `FROM owners AS o LEFT JOIN cats AS c ON c.owner_id = o.id`. what comes after it?' },
    options: [same('`WHERE c.id IS NULL`'), same('`WHERE o.id IS NULL`'), same('`WHERE c.id = NULL`'), same('`WHERE c.owner_id = 0`')],
    explanation: {
      az: 'cüt tapılmayanda `cats`-in sütunları boş qalır, ona görə `c.id` yoxlanır. `o.id` heç vaxt boş deyil, `= NULL` isə heç nə tapmır.',
      en: 'when there is no partner, the columns of `cats` stay empty, so you check `c.id`. `o.id` is never empty, and `= NULL` finds nothing.',
    },
  },
  {
    kind: 'choice', id: 'cats-on', idea: 'join-on',
    question: { az: 'pişiklərlə sahiblərini birləşdirmək üçün hansı şərt düzdür?', en: 'which condition joins the cats to their owners correctly?' },
    options: [same('`ON c.owner_id = o.id`'), same('`ON c.id = o.id`'), same('`ON c.name = o.name`'), same('`ON c.owner_id = c.id`')],
    explanation: {
      az: 'foreign key o biri cədvəlin primary key-i ilə görüşür. `c.id = o.id` xəta vermir, amma pişiyin öz nömrəsini sahibin nömrəsi ilə tutuşdurur.',
      en: 'the foreign key meets the primary key of the other table. `c.id = o.id` gives no error, but it compares the cat’s own number with the owner’s number.',
    },
  },
  {
    kind: 'choice', id: 'cats-ambiguous', idea: 'join-on',
    question: { az: 'bu sorğuda nə səhvdir?', en: 'what is wrong with this query?' },
    example: sql('SELECT name\nFROM owners AS o\nJOIN cats AS c ON c.owner_id = o.id;', 'ERROR:  column reference "name" is ambiguous', cats),
    options: [
      { az: '`name` hər iki cədvəldə var', en: 'both tables have a column `name`' },
      { az: '`JOIN` yazılanda `LEFT` sözü də olmalıdır', en: '`JOIN` needs the word `LEFT` in front of it' },
      { az: '`ON`-da əvvəl `o.id` yazılmalıdır', en: 'in `ON`, `o.id` has to come first' },
      { az: 'heç nə, hər iki ad göstəriləcək', en: 'nothing, both names will be shown' },
    ],
    explanation: {
      az: '`o.name` və ya `c.name` yazmaq lazımdır. bərabərliyin tərəflərinin yeri isə nəticəni dəyişmir.',
      en: 'you have to write `o.name` or `c.name`. which side of the equal sign comes first makes no difference.',
    },
  },
  {
    kind: 'choice', id: 'cats-full', idea: 'other',
    question: { az: 'həm sahibsiz pişiklər, həm də pişiksiz sahiblər görünməlidir. hansı `JOIN`?', en: 'you want to see cats without an owner and also owners without a cat. which join?' },
    options: [same('`FULL JOIN`'), same('`INNER JOIN`'), same('`LEFT JOIN`'), same('`RIGHT JOIN`')],
    explanation: {
      az: '`LEFT` və `RIGHT` yalnız bir tərəfin cütsüzlərini saxlayır, `INNER` heç birini. `FULL` hər iki tərəfi saxlayır.',
      en: '`LEFT` and `RIGHT` keep the ones without a partner from one side only, `INNER` from none. `FULL` keeps both sides.',
    },
  },
  {
    kind: 'choice', id: 'cats-where-kills', idea: 'on-where',
    question: { az: '`owners`-də aysel, tural və nigar var. mimi və pasha ayselindir. hansı adlar gələcək?', en: '`owners` has aysel, tural and nigar. mimi and pasha belong to aysel. which names come?' },
    example: sql("SELECT o.name\nFROM owners AS o\nLEFT JOIN cats AS c\n  ON c.owner_id = o.id\nWHERE c.name = 'mimi';", ' name\n-------\n aysel', cats),
    options: [
      { az: 'yalnız aysel', en: 'only aysel' },
      { az: 'aysel, tural və nigar', en: 'aysel, tural and nigar' },
      { az: 'tural və nigar', en: 'tural and nigar' },
      { az: 'aysel iki dəfə', en: 'aysel, twice' },
    ],
    explanation: {
      az: 'cütsüz sətirlərdə `c.name` boşdur, `WHERE` onları buraxmır. hamı qalsın istəsən, bu şərt `ON`-a yazılmalıdır.',
      en: 'in the rows without a partner `c.name` is empty, and the `WHERE` does not let them through. to keep everybody, the condition belongs in `ON`.',
    },
  },
  {
    kind: 'choice', id: 'cats-right-as-left', idea: 'other',
    question: { az: '`FROM owners AS o RIGHT JOIN cats AS c` ilə eyni sətirləri nə verir? `ON` hamısında eynidir.', en: 'what gives the same rows as `FROM owners AS o RIGHT JOIN cats AS c`? the `ON` is the same everywhere.' },
    options: [
      same('`FROM cats AS c LEFT JOIN owners AS o`'),
      same('`FROM owners AS o LEFT JOIN cats AS c`'),
      same('`FROM cats AS c RIGHT JOIN owners AS o`'),
      same('`FROM cats AS c JOIN owners AS o`'),
    ],
    explanation: {
      az: 'hər ikisində bütün pişiklər qalır. cədvəllərin yeri dəyişəndə `RIGHT` da `LEFT` olmalıdır, yoxsa sahiblər qalar.',
      en: 'both of them keep all the cats. when the tables change places, `RIGHT` has to become `LEFT`, or you keep the owners instead.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-inner-left', idea: 'left',
    question: { az: '`INNER JOIN` ilə `LEFT JOIN` arasında fərq nədir?', en: 'what is the difference between `INNER JOIN` and `LEFT JOIN`?' },
    options: [
      { az: '`LEFT JOIN` soldakı cədvəlin cütsüz sətirlərini də saxlayır', en: '`LEFT JOIN` also keeps left rows without a partner' },
      { az: '`LEFT JOIN` yalnız soldakı cədvəlin sütunlarını göstərir', en: '`LEFT JOIN` shows only the columns of the left table' },
      { az: '`INNER JOIN` bir cədvəlin öz içində axtarır', en: '`INNER JOIN` searches inside a single table' },
    ],
    explanation: { az: 'sağdakı cədvəlin sütunları da gəlir, cüt yoxdursa, `NULL` olur.', en: 'the columns of the right table come too, and are `NULL` where there is no partner.' },
  },
  {
    kind: 'choice', id: 'k-on', idea: 'join-on',
    question: { az: '`ON` nə üçündür?', en: 'what is `ON` for?' },
    options: [
      { az: 'hansı sətirlərin cüt olduğunu demək üçün', en: 'saying which rows belong together' },
      { az: 'nəticədə hansı sütunların olacağını seçmək üçün', en: 'choosing the columns of the result' },
      { az: 'iki cədvəl arasında foreign key yaratmaq üçün', en: 'creating a foreign key between two tables' },
    ],
    explanation: { az: 'foreign key-i cədvəl yaradanda yazırsan. `ON` isə yalnız bu sorğuda cütləri tapır.', en: 'you write a foreign key when you create a table. `ON` finds the pairs, only for this query.' },
  },
  {
    kind: 'choice', id: 'k-twice', idea: 'inner',
    question: { az: 'qonaqları sifarişlərlə birləşdirdin, bir ad üç dəfə çıxdı. niyə?', en: 'you joined guests with orders and one name came out three times. why?' },
    options: [
      { az: 'onun üç sifarişi var, hər cüt bir sətirdir', en: 'that guest has three orders, and every pair is a row' },
      { az: 'cədvəldə eyni qonaq üç dəfə yazılıb', en: 'the same guest was saved three times in the table' },
      { az: '`JOIN` cədvəllərin sayı qədər təkrarlayır', en: '`JOIN` repeats a row once for every table' },
    ],
    explanation: { az: 'bir qonağın çox sifarişi ola bilər, ona görə bu, normaldır. adı bir dəfə görmək üçün sətirləri qruplaşdırmaq lazımdır, bu, növbəti dərsdədir.', en: 'one guest can have many orders, so this is normal. to see each name once you group the rows, and that is the next lesson.' },
  },
]

const twoByTwo = `CREATE TABLE cups (id integer PRIMARY KEY, color text);
CREATE TABLE kids (name text, cup_id integer REFERENCES cups (id));
INSERT INTO cups VALUES (1, 'red'), (2, 'blue');
INSERT INTO kids VALUES ('ali', 1), ('nur', 2);`

export const lesson: Lesson = {
  mainIdea: {
    az: '`JOIN` cədvəllərin sətirlərini `ON` şərti ilə cütləşdirir. cütü olmayan sətirlərə nə olacağını isə `JOIN`-in növü həll edir.',
    en: '`JOIN` pairs up the rows of tables, using the condition in `ON`. what happens to rows without a partner depends on the kind of join.',
  },
  opening: {
    cast: { left: 'xezri', behind: 'nergiz', right: 'dolma' },
    Props: NumbersProps,
    shots: [
      { seconds: 1.8, speaker: 'nergiz', text: { az: '2 nömrəli qonağa kakao!', en: 'cocoa for guest number 2!' }, moods: { dolma: 'asleep' } },
      { seconds: 1.7, speaker: 'xezri', text: { az: 'iki kimdir? sənə oxşayır?', en: 'who is two? does it look like you?' }, moods: { xezri: 'smug', dolma: 'asleep', nergiz: 'shocked' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'mən ədəd deyiləm! kakao soyuyur!', en: 'i’m not a number! the cocoa is getting cold!' }, moods: { nergiz: 'furious', dolma: 'asleep', xezri: 'shocked' } },
      { seconds: 1.9, speaker: 'xezri', text: { az: 'o biri siyahıda yazılıb: 2, dolma.', en: 'the other list says: 2 is dolma.' }, moods: { xezri: 'calm', dolma: 'sleepy', nergiz: 'happy' } },
      { seconds: 1.7, speaker: 'dolma', text: { az: 'nömrəmi oyatmayın.', en: 'don’t wake my number up.' }, moods: { dolma: 'loving', nergiz: 'happy', xezri: 'shocked' } },
    ],
  },
  parts: [joinOn, leftJoin, otherJoins, three, onOrWhere],
  mistakes: [
    {
      title: { az: 'birləşmə şərtini unutmaq', en: 'forgetting the join condition' },
      wrong: sql('SELECT k.name, c.color\nFROM kids AS k, cups AS c\nORDER BY k.name, c.color;', ' name | color\n------+-------\n ali  | blue\n ali  | red\n nur  | blue\n nur  | red', twoByTwo),
      right: sql('SELECT k.name, c.color\nFROM kids AS k\nJOIN cups AS c ON k.cup_id = c.id\nORDER BY k.name;', ' name | color\n------+-------\n ali  | red\n nur  | blue', twoByTwo),
      why: {
        az: 'vergüllə yazılan cədvəllərin şərti yoxdursa, hər sətir hər sətirlə cütləşir: 2 uşaq, 2 fincan, 4 sətir. 1000 və 1000 sətirdən bir milyon alınar. `JOIN` yazsan, PostgreSQL `ON`-u tələb edir.',
        en: 'when tables are listed with a comma and no condition, every row is paired with every row: 2 kids, 2 cups, 4 rows. 1000 and 1000 rows would give a million. if you write `JOIN`, PostgreSQL insists on an `ON`.',
      },
    },
    {
      title: { az: '`id`-ni `id` ilə birləşdirmək', en: 'joining `id` to `id`' },
      wrong: sql('SELECT o.id, g.name\nFROM orders AS o\nJOIN guests AS g ON o.id = g.id\nORDER BY o.id;', ' id |  name\n----+--------\n  1 | kamran\n  2 | dolma\n  3 | nergiz\n  4 | xezri'),
      right: sql('SELECT o.id, g.name\nFROM orders AS o\nJOIN guests AS g ON o.guest_id = g.id\nORDER BY o.id;', ' id |  name\n----+--------\n  1 | kamran\n  2 | dolma\n  3 | kamran'),
      why: {
        az: 'xəta yoxdur, amma cavab yalandır: nərgiz və xəzri heç nə sifariş etməyiblər. sifarişin nömrəsi ilə qonağın nömrəsi təsadüfən eynidir. foreign key-i yoxla.',
        en: 'there is no error, but the answer is a lie: nərgiz and xəzri never ordered anything. the number of an order and the number of a guest are only equal by chance. look for the foreign key.',
      },
    },
    {
      title: { az: 'alias verib köhnə adı yazmaq', en: 'giving an alias and then using the old name' },
      wrong: sql('SELECT guests.name\nFROM orders AS o\nJOIN guests AS g ON o.guest_id = g.id;', 'ERROR:  invalid reference to FROM-clause entry for table "guests"'),
      right: sql('SELECT g.name\nFROM orders AS o\nJOIN guests AS g ON o.guest_id = g.id\nORDER BY o.id;', '  name\n--------\n kamran\n dolma\n kamran'),
      why: {
        az: '`AS g` yazandan sonra bu sorğuda cədvəlin adı `g`-dir, `guests` tanınmır. `psql` xətanın altında `HINT` sətri ilə düzəlişi də göstərir, xətanı axıra qədər oxu.',
        en: 'after `AS g`, the table is called `g` in this query, and `guests` is not known. `psql` also prints a `HINT` line with the fix below the error, so read an error to the end.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`ON`: foreign key = o biri cədvəlin primary key-i', en: '`ON`: foreign key = primary key of the other table' },
      { az: '`JOIN` (`INNER JOIN`): yalnız cütlər', en: '`JOIN` (`INNER JOIN`): only the pairs' },
      { az: '`LEFT JOIN`: soldakıların hamısı, cütsüzə `NULL`', en: '`LEFT JOIN`: everything from the left, `NULL` without a partner' },
      { az: '`RIGHT JOIN`: sağdakıların hamısı, `FULL JOIN`: hər iki tərəf', en: '`RIGHT JOIN`: everything from the right, `FULL JOIN`: both sides' },
      { az: 'cütü olmayanlar: `LEFT JOIN` və `WHERE o.id IS NULL`', en: 'the ones without a partner: `LEFT JOIN` and `WHERE o.id IS NULL`' },
      { az: '`LEFT JOIN`-də sağdakı cədvəlin şərti `ON`-a', en: 'with `LEFT JOIN`, conditions on the right table go into `ON`' },
      { az: 'eyni adlı sütunlar: `g.name`, `d.name`', en: 'columns with the same name: `g.name`, `d.name`' },
    ],
    example: sql('SELECT d.name, o.id AS order_id\nFROM drinks AS d\nLEFT JOIN orders AS o\n  ON o.drink_id = d.id\nORDER BY d.id, o.id;', '  name   | order_id\n---------+----------\n tea     |        1\n tea     |        4\n coffee  |        3\n cocoa   |        2\n sherbet |'),
  },
  game: {
    kind: 'pairs',
    task: { az: 'hər istəyə uyğun yazılışı tap. soldakı cədvəl `guests`, sağdakı `orders`-dir.', en: 'find the right piece for each wish. the left table is `guests`, the right one is `orders`.' },
    pairs: [
      [{ az: 'yalnız sifarişi olan qonaqlar', en: 'only guests who have an order' }, same('`INNER JOIN`')],
      [{ az: 'bütün qonaqlar, sifarişi olmasa da', en: 'all guests, with or without an order' }, same('`LEFT JOIN`')],
      [{ az: 'bütün sifarişlər, qonağı bilinməsə də', en: 'all orders, even if the guest is unknown' }, same('`RIGHT JOIN`')],
      [{ az: 'hər iki cədvəldən hamı', en: 'everybody from both tables' }, same('`FULL JOIN`')],
      [{ az: 'yalnız sifarişi olmayan qonaqlar', en: 'only guests without an order' }, same('`LEFT JOIN` + `o.id IS NULL`')],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'PostgreSQL: joins between tables', url: 'https://www.postgresql.org/docs/16/tutorial-join.html' },
    { title: 'PostgreSQL: kinds of joins, ON and WHERE', url: 'https://www.postgresql.org/docs/16/queries-table-expressions.html' },
    { title: 'SQL Server: joins', url: 'https://learn.microsoft.com/en-us/sql/relational-databases/performance/joins' },
  ],
}
