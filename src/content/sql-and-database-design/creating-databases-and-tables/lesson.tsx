import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  CountsItself, EmptyTable, ThreeDialects, HalfFilled, LostZero, NameIsTaken, NewDatabase, NoComma, NoSuchDay, OwnNumber, RightTypes,
  Rounded, SeparateHouses, ThePlan, ThingProps, TwoClosedJars, TwoRows, ZeroAndNull,
} from './pictures'

// Everything typed after the code was printed by a real run on PostgreSQL 16.
const sql = (code: string, prints: string, setup = '') => ({ language: 'sql', code, prints, setup }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const databases: Part = {
  title: { az: 'server, database, cədvəl', en: 'server, database, table' },
  paragraphs: [
    {
      az: 'PostgreSQL server-dir. bir serverdə bir neçə database ola bilər, database-in içində isə cədvəllər olur. adətən hər layihənin öz database-i olur. onu bir əmr yaradır: `CREATE DATABASE`.',
      en: 'PostgreSQL is a server. one server can hold several databases, and inside a database there are tables. a project usually has a database of its own. one command makes it: `CREATE DATABASE`.',
    },
    {
      az: 'təkrar etmək istəsən, PostgreSQL-i rəsmi saytından quraşdır (link dərsin axırındadır). əmrləri terminaldakı `psql` proqramına, ya da pəncərəli pgAdmin-ə yazırsan.',
      en: 'if you want to try it yourself, install PostgreSQL from its official site (the link is at the end of the lesson). you type the commands into `psql`, a program in the terminal, or into pgAdmin, which has windows and buttons.',
    },
    {
      az: 'hər əmr `;` ilə bitir. unutsan, `psql` xəta vermir, sakitcə davamını gözləyir. SQL sözlərini böyük, adları kiçik hərflə yazmaq adətdir, database üçün `SELECT` ilə `select` eynidir.',
      en: 'every command ends with a `;`. if you forget it, `psql` gives no error, it just waits for the rest. by custom, SQL words are typed in capitals and names in lowercase, but to the database `SELECT` and `select` are the same.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə çayxanaya database açır:', en: 'lalə is opening a database for the tea house:' },
  choices: [
    {
      label: { az: 'yarat', en: 'create it' },
      mood: 'happy',
      says: { az: 'təzə ev! içi hələ bomboşdur.', en: 'a new house! nothing in it yet.' },
      example: sql('CREATE DATABASE tea_house;', '', 'DROP DATABASE IF EXISTS tea_house;'),
      meaning: {
        az: 'boş database yarandı, cədvəli yoxdur. `psql` belə əmrdən sonra `CREATE DATABASE` yazıb təsdiqləyir. bu dərslərdə həmin təsdiqləri göstərmirik, yalnız cədvəlləri və xətaları.',
        en: 'an empty database was made, without any tables. after a command like this `psql` answers `CREATE DATABASE` to confirm it. in these lessons we leave such confirmations out and only show tables and errors.',
      },
      Picture: NewDatabase,
    },
    {
      label: { az: 'ikinci dəfə yarat', en: 'create it twice' },
      mood: 'shocked',
      says: { az: 'bu ünvanda artıq ev var!', en: 'there already is a house at this address!' },
      example: sql('CREATE DATABASE tea_house;', 'ERROR:  database "tea_house" already exists', 'DROP DATABASE IF EXISTS tea_house;\nCREATE DATABASE tea_house;'),
      meaning: {
        az: 'bir serverdə iki database eyni adı daşıya bilməz. köhnəsinə heç nə olmadı, əmr yalnız rədd edildi.',
        en: 'two databases on one server can’t have the same name. nothing happened to the old one, the command was only refused.',
      },
      Picture: NameIsTaken,
    },
    {
      label: { az: 'başqa database-ə keç', en: 'move to another database' },
      mood: 'crying',
      says: { az: 'içməlilərim hanı? yad evə girmişəm!', en: 'where are my drinks? i’m in the wrong house!' },
      example: sql('CREATE TABLE drinks (name text);\n\\c bakery\nSELECT * FROM drinks;', 'ERROR:  relation "drinks" does not exist', 'DROP DATABASE IF EXISTS bakery;\nCREATE DATABASE bakery;'),
      meaning: {
        az: '`\\c bakery` SQL deyil, `psql`-in öz əmridir: “bakery database-inə qoşul”. `drinks` cədvəli o biri database-də qaldı. “cədvəl yoxdur” xətası görəndə əvvəl hansı database-də olduğunu yoxla. (relation burada cədvəl deməkdir.)',
        en: '`\\c bakery` is not SQL, it is a command of `psql` itself: “connect to the database bakery”. the table `drinks` stayed in the other database. when you see “does not exist”, first check which database you are in. (relation means table here.)',
      },
      Picture: SeparateHouses,
    },
  ],
}

const drinks = 'CREATE TABLE drinks (name text, price numeric(5, 2));'

const tables: Part = {
  title: { az: '`CREATE TABLE`: əvvəl quruluş, sonra məlumat', en: '`CREATE TABLE`: the plan first, the data later' },
  paragraphs: [
    {
      az: 'cədvəl yaradanda mötərizədə sütunları sadalayırsan: əvvəl ad, sonra tip. C#-da əksinədir: `string name`. sütunların arasında vergül durur, axırıncıdan sonra vergül olmur.',
      en: 'when you create a table, you list its columns in brackets: first the name, then the type. in C# it is the other way round: `string name`. there is a comma between the columns, and none after the last one.',
    },
    {
      az: 'cədvəl boş yaranır. sətirləri `INSERT INTO` əlavə edir: əvvəl hansı sütunlara, `VALUES`-dən sonra nə yazılacağını deyirsən. nəticəyə baxmaq üçün `SELECT * FROM drinks;` bəsdir. hər ikisinin ayrıca dərsi var.',
      en: 'a new table is empty. `INSERT INTO` adds rows: first you say into which columns, and after `VALUES` what goes in. to look at the result, `SELECT * FROM drinks;` is enough. both have a lesson of their own later.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud `drinks` cədvəlini qurur:', en: 'noxud is building the table `drinks`:' },
  choices: [
    {
      label: { az: 'cədvəli yarat', en: 'create the table' },
      mood: 'smug',
      says: { az: 'iki sütun. mən memaram!', en: 'two columns. i’m an architect!' },
      example: sql('CREATE TABLE drinks (\n  name text,\n  price numeric(5, 2)\n);', ''),
      meaning: {
        az: '`name` mətn, `price` isə iki onluq rəqəmli ədəd saxlayacaq. bu, class yazmağa oxşayır: quruluş var, hələ bir dənə də olsun içməli yoxdur.',
        en: '`name` will hold a text, `price` a number with two decimal places. it is a bit like writing a class: there is a plan, but not a single drink yet.',
      },
      Picture: ThePlan,
    },
    {
      label: { az: 'içinə bax', en: 'look inside' },
      mood: 'sleepy',
      says: { az: 'boşdur. mən memaram, aşpaz deyiləm.', en: 'empty. i’m an architect, not a cook.' },
      example: sql('SELECT * FROM drinks;', ' name | price\n------+-------', drinks),
      meaning: {
        az: 'sütunların adı var, sətir yoxdur. boş cədvəl xəta deyil: sual verildi, cavab “heç nə yoxdur” oldu.',
        en: 'there are column names but no rows. an empty table is not an error: we asked, and the answer was “there is nothing”.',
      },
      Picture: EmptyTable,
    },
    {
      label: { az: 'iki sətir əlavə et', en: 'add two rows' },
      mood: 'happy',
      says: { az: 'çay və qəhvə. indi əsl menyudur!', en: 'tea and coffee. now it’s a real menu!' },
      example: sql("INSERT INTO drinks (name, price)\nVALUES ('tea', 2), ('coffee', 4.5);\n\nSELECT * FROM drinks;", '  name  | price\n--------+-------\n tea    |  2.00\n coffee |  4.50', drinks),
      meaning: {
        az: 'hər mötərizə bir sətirdir, dəyərlər sütunların sırası ilə yazılır. mətn SQL-də tək dırnaqda durur: `\'tea\'`. qiymətə 2 yazdıq, sütun onu `2.00` kimi saxladı.',
        en: 'every pair of brackets is one row, and the values follow the order of the columns. in SQL a text stands in single quotes: `\'tea\'`. we wrote the price 2, and the column keeps it as `2.00`.',
      },
      Picture: TwoRows,
    },
    {
      label: { az: 'vergülü unut', en: 'forget the comma' },
      mood: 'furious',
      says: { az: 'qiymətin nə günahı var? vergülü mən yedim!', en: 'the price is innocent! i ate the comma!' },
      example: sql('CREATE TABLE drinks (\n  name text\n  price numeric(5, 2)\n);', 'ERROR:  syntax error at or near "price"'),
      meaning: {
        az: 'xəta `price` sözünü göstərir, səhv isə ondan əvvəldədir: `text`-dən sonra vergül yoxdur. SQL-də belə xəta görəndə göstərilən sözdən bir az əvvələ də bax.',
        en: 'the error points at `price`, but the mistake is just before it: there is no comma after `text`. when you see an error like this in SQL, look a little before the word it names, too.',
      },
      Picture: NoComma,
    },
  ],
}

const types: Part = {
  title: { az: 'tiplər: sütuna nə düşə bilər', en: 'types: what may go into a column' },
  paragraphs: [
    {
      az: 'ən çox işlənənlər: `integer` tam ədəd, `text` mətn, `boolean` hə və ya yox, `date` gün, `timestamptz` gün və saat. pul üçün `numeric(5, 2)`: cəmi 5 rəqəm, onlardan 2-si nöqtədən sonra. ən böyüyü 999.99-dur.',
      en: 'the common ones: `integer` for a whole number, `text`, `boolean` for yes or no, `date` for a day, `timestamptz` for a day with a time. for money, `numeric(5, 2)`: 5 digits altogether, 2 of them after the point. the biggest one is 999.99.',
    },
    {
      az: 'tip qoruyur: tarixin yerinə söz, ədədin yerinə ad düşmür. amma artıq onluq rəqəmləri sakitcə yuvarlaqlaşdırır: `numeric(5, 2)` iki rəqəmə, `integer` tam ədədə qədər.',
      en: 'a type protects you: a word can’t get into a date, or a name into a number. but it silently rounds decimal places that don’t fit: `numeric(5, 2)` to two of them, `integer` to a whole number.',
    },
    {
      az: 'rəqəmlərdən ibarət olan hər şey ədəd deyil. telefonu heç kim toplamır, qabağında da 0 durur: onun tipi `text`-dir.',
      en: 'not everything made of digits is a number. nobody adds up phone numbers, and they can start with a 0: their type is `text`.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo hər dəyəri sütunun qapısında yoxlayır:', en: 'samo checks every value at the door of its column:' },
  choices: [
    {
      label: { az: 'hamısı yerində', en: 'everything fits' },
      mood: 'calm',
      says: { az: 'mətn, qiymət, ödənib, tarix. keçin.', en: 'text, price, paid, date. come in.' },
      example: sql("CREATE TABLE orders (\n  drink text,\n  price numeric(5, 2),\n  paid boolean,\n  ordered_on date\n);\nINSERT INTO orders\nVALUES ('tea', 2, true, '2026-03-21');\n\nSELECT * FROM orders;", ' drink | price | paid | ordered_on\n-------+-------+------+------------\n tea   |  2.00 | t    | 2026-03-21'),
      meaning: {
        az: 'tarix də tək dırnaqda, il-ay-gün sırası ilə yazılır. `psql` ekranda `true` əvəzinə qısaca `t` göstərir. bütün sütunları doldurandan `INSERT`-də adlarını yazmamaq olar.',
        en: 'a date is written in single quotes as well, in the order year-month-day. `psql` shows a short `t` for `true`. and if you fill all the columns, the `INSERT` can leave out their names.',
      },
      Picture: RightTypes,
    },
    {
      label: same('`2.456`'),
      mood: 'smug',
      says: { az: 'qəpiyin yarısı olmaz. yuvarlaqlaşdırdım.', en: 'no such thing as half a coin. rounded.' },
      example: sql("INSERT INTO drinks\nVALUES ('tea', 2.456);\n\nSELECT * FROM drinks;", ' name | price\n------+-------\n tea  |  2.46', drinks),
      meaning: {
        az: 'xəta olmadı, 2.456 yerinə 2.46 saxlandı. 1500 yazsaydıq, `numeric field overflow` xətası çıxardı: nöqtədən əvvəl yalnız üç rəqəmə yer var.',
        en: 'there was no error, 2.46 was stored in place of 2.456. with 1500 we would get the error `numeric field overflow`: there is only room for three digits before the point.',
      },
      Picture: Rounded,
    },
    {
      label: { az: 'telefon `integer`-dir', en: 'a phone as an `integer`' },
      mood: 'shocked',
      says: { az: 'sıfır hanı? qapıda düşüb qalıb!', en: 'where is the zero? it fell off at the door!' },
      example: sql("CREATE TABLE guests (\n  name text,\n  phone integer\n);\nINSERT INTO guests\nVALUES ('kamran', 0501112233);\n\nSELECT * FROM guests;", '  name  |   phone\n--------+-----------\n kamran | 501112233'),
      meaning: {
        az: 'ədəd üçün qabaqdakı 0-ın mənası yoxdur, ona görə itdi. bu nömrəyə daha zəng etmək olmaz. `phone text` yazıb nömrəni dırnağa almaq lazım idi.',
        en: 'to a number, a 0 in front means nothing, so it is gone. nobody can call this number any more. the column should be `phone text`, with the number in quotes.',
      },
      Picture: LostZero,
    },
    {
      label: { az: '30 fevral', en: 'february 30' },
      mood: 'furious',
      says: { az: 'belə gün yoxdur. təqvimə bax, sonra gəl.', en: 'no such day. go and look at a calendar.' },
      example: sql("CREATE TABLE orders (ordered_on date);\nINSERT INTO orders VALUES ('2026-02-30');", 'ERROR:  date/time field value out of range: "2026-02-30"'),
      meaning: {
        az: '`date` təqvimi tanıyır. sütun `text` olsaydı, bu tarix içəri girərdi və səhvi aylar sonra tapardıq.',
        en: '`date` knows the calendar. if the column were a `text`, this day would get in, and we would find the mistake months later.',
      },
      Picture: NoSuchDay,
    },
  ],
}

const numbering: Part = {
  title: { az: 'özü sayan `id`', en: 'an `id` that counts by itself' },
  paragraphs: [
    {
      az: 'hər sətrə nömrə lazımdır, amma onu əllə yazsan, gec-tez iki nəfər eyni nömrəni yazacaq. `GENERATED ALWAYS AS IDENTITY` nömrəni database-ə tapşırır: 1, 2, 3… sən `INSERT`-də `id`-ni heç yazmırsan.',
      en: 'every row needs a number. but if you type it by hand, sooner or later two people type the same one. `GENERATED ALWAYS AS IDENTITY` leaves the number to the database: 1, 2, 3… you don’t mention the `id` in your `INSERT` at all.',
    },
    {
      az: 'eyni iş üçün başqa database-lərdə başqa söz var. dərslikdə `AUTO_INCREMENT` və ya `serial` görsən, bil ki, söhbət elə bundan gedir.',
      en: 'other databases have another word for the same job. if you see `AUTO_INCREMENT` or `serial` in a tutorial, it is talking about this.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz sətirlərə nömrə paylayır:', en: 'nərgiz hands out numbers to the rows:' },
  choices: [
    {
      label: { az: 'özü saysın', en: 'let it count' },
      mood: 'happy',
      says: { az: 'bir, iki. qulaqlığı çıxarmadan.', en: 'one, two. without taking off my headphones.' },
      example: sql("CREATE TABLE drinks (\n  id integer GENERATED ALWAYS AS IDENTITY,\n  name text\n);\nINSERT INTO drinks (name)\nVALUES ('tea'), ('coffee');\n\nSELECT * FROM drinks;", ' id |  name\n----+--------\n  1 | tea\n  2 | coffee'),
      meaning: {
        az: '`INSERT`-də yalnız `name` var, `id`-ni database özü doldurdu. sətri əlavə edən hər kəs növbəti nömrəni alır.',
        en: 'the `INSERT` only mentions `name`, the database filled in the `id` itself. whoever adds a row gets the next number.',
      },
      Picture: CountsItself,
    },
    {
      label: { az: 'öz nömrəni yaz', en: 'write your own number' },
      mood: 'furious',
      says: { az: 'nömrəni mən verirəm. ALWAYS yazılıb, oxu!', en: 'i give out the numbers. it says ALWAYS, read it!' },
      example: sql("INSERT INTO drinks (id, name)\nVALUES (7, 'cocoa');", 'ERROR:  cannot insert a non-DEFAULT value into column "id"\nDETAIL:  Column "id" is an identity column defined as GENERATED ALWAYS.', 'CREATE TABLE drinks (id integer GENERATED ALWAYS AS IDENTITY, name text);'),
      meaning: {
        az: '`ALWAYS` “həmişə mən verirəm” deməkdir, ona görə 7 rədd edildi. PostgreSQL xətadan sonra çox vaxt `DETAIL` sətrində səbəbini də yazır, onu oxumağa dəyər.',
        en: '`ALWAYS` means “i always do it”, so the 7 was refused. after an error, PostgreSQL often writes the reason in a line called `DETAIL`. it is worth reading.',
      },
      Picture: OwnNumber,
    },
    {
      label: { az: 'başqa database-lərdə', en: 'in other databases' },
      mood: 'smug',
      says: { az: 'eyni iş, üç ləhcə.', en: 'the same job in three dialects.' },
      example: { language: 'sql', code: '-- SQL Server\nid int IDENTITY(1, 1)\n\n-- MySQL (the column also needs a key)\nid int NOT NULL AUTO_INCREMENT\n\n-- PostgreSQL, the older way\nid serial' },
      meaning: {
        az: 'hərəsi `id` sütununun yazılışıdır, bütöv əmr deyil. `--` ilə başlayan sətir SQL-də şərhdir, C#-dakı `//` kimi. MySQL-dəki key növbəti dərslərin mövzusudur.',
        en: 'each of these is how you write the `id` column, not a whole command. a line that starts with `--` is a comment in SQL, like `//` in C#. the key that MySQL wants is explained in the lesson on constraints.',
      },
      Picture: ThreeDialects,
    },
  ],
}

const nullAndDefault: Part = {
  title: { az: 'boş yer: `NULL` və `DEFAULT`', en: 'an empty place: `NULL` and `DEFAULT`' },
  paragraphs: [
    {
      az: '`INSERT`-də bir sütunu yazmasan, database onun `DEFAULT` dəyərini qoyur. `DEFAULT` təyin olunmayıbsa, yerdə `NULL` qalır.',
      en: 'if you leave a column out of your `INSERT`, the database puts in its `DEFAULT` value. if there is no `DEFAULT`, the place becomes `NULL`.',
    },
    {
      az: '`NULL` “dəyər yoxdur, bilmirik” deməkdir. o, 0 deyil, boş mətn də deyil. 0 manat “pulsuzdur” deməkdir, `NULL` isə “qiymətini hələ heç kim yazmayıb”.',
      en: '`NULL` means “there is no value, we don’t know”. it is not 0 and not an empty text. a price of 0 means “it’s free”, a `NULL` means “nobody has written the price yet”.',
    },
    {
      az: 'buna görə `NULL` ilə hesablama da `NULL` verir: bilmədiyimiz qiymətə 1 əlavə etsək, yenə bilmirik. `NULL = NULL` də hə demir, cavabı `NULL`-dur. boş olub-olmadığını `IS NULL` ilə soruşurlar.',
      en: 'that is why calculating with a `NULL` gives `NULL` too: add 1 to a price you don’t know, and you still don’t know it. even `NULL = NULL` does not say yes, its answer is `NULL`. to ask whether something is missing, write `IS NULL`.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri bəzi dəyərləri uçurub. yerində nə qaldı?', en: 'xəzri blew some values away. what is left in their place?' },
  choices: [
    {
      label: { az: 'iki sütunu yazma', en: 'leave out two columns' },
      mood: 'smug',
      says: { az: 'ikisini uçurdum. biri qayıtdı, biri yox!', en: 'i took two of them. one came back, one didn’t!' },
      example: sql("CREATE TABLE orders (\n  drink text,\n  glasses integer DEFAULT 1,\n  note text\n);\nINSERT INTO orders (drink) VALUES ('tea');\n\nSELECT * FROM orders;", ' drink | glasses | note\n-------+---------+------\n tea   |       1 |'),
      meaning: {
        az: '`glasses` üçün `DEFAULT 1` işlədi. `note`-un `DEFAULT`-u yoxdur, ona görə `NULL` oldu. `psql` ekranda `NULL`-u boş yer kimi göstərir, şəkildə isə onu yazmışıq.',
        en: 'for `glasses` the `DEFAULT 1` was used. `note` has no `DEFAULT`, so it became `NULL`. `psql` shows a `NULL` as an empty place, in the picture we wrote it out.',
      },
      Picture: HalfFilled,
    },
    {
      label: { az: '0 və `NULL` üstəgəl 1', en: '0 and `NULL`, plus 1' },
      mood: 'shocked',
      says: { az: 'heç nəyə bir əlavə etdim. yenə heç nə!', en: 'i added one to nothing. still nothing!' },
      example: sql("CREATE TABLE drinks (\n  name text,\n  price integer\n);\nINSERT INTO drinks\nVALUES ('water', 0), ('mystery', NULL);\n\nSELECT name, price + 1 AS new_price\nFROM drinks;", '  name   | new_price\n---------+-----------\n water   |         1\n mystery |'),
      meaning: {
        az: '`AS new_price` nəticədəki sütuna ad verir. su pulsuz idi, 1 manat oldu. `mystery`-nin qiymətini isə bilmirdik və bilmirik.',
        en: '`AS new_price` gives a name to the column in the result. water was free and now costs 1. we did not know the price of the `mystery`, and we still don’t.',
      },
      Picture: ZeroAndNull,
    },
    {
      label: same('`NULL = NULL`'),
      mood: 'sleepy',
      says: { az: 'iki bağlı qutu. içi eynidir? hardan bilim!', en: 'two closed boxes. the same inside? who knows!' },
      example: sql('SELECT NULL = NULL AS equal,\n       NULL IS NULL AS missing;', ' equal | missing\n-------+---------\n       | t'),
      meaning: {
        az: 'birinci sualın cavabı nə `t`, nə də `f`-dir. cavab `NULL`-dur. `IS NULL` isə “bura boşdur?” soruşur və düz cavab alır. C#-dan fərqi budur: orada `null == null` doğrudur.',
        en: 'the answer to the first question is neither `t` nor `f`, it is `NULL`. `IS NULL` asks “is this place empty?” and gets a clear answer. this is different from C#, where `null == null` is true.',
      },
      Picture: TwoClosedJars,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'free-delivery', idea: 'null',
    question: { az: '`SELECT` sətrində hər iki şəhər üçün `fee + 2` hesablanır. nəticədə nə var?', en: 'the `SELECT` works out `fee + 2` for both towns. what is in the result?' },
    example: sql("CREATE TABLE towns (name text, fee integer);\nINSERT INTO towns\nVALUES ('baku', 0), ('quba', NULL);\n\nSELECT name, fee + 2 AS total FROM towns;", ' name | total\n------+-------\n baku |     2\n quba |'),
    options: [
      { az: '`baku` 2, `quba` `NULL`', en: '`baku` 2, `quba` `NULL`' },
      { az: '`baku` 2, `quba` 2', en: '`baku` 2, `quba` 2' },
      { az: '`baku` `NULL`, `quba` `NULL`', en: '`baku` `NULL`, `quba` `NULL`' },
      { az: 'xəta, `NULL` toplanmır', en: 'an error, you can’t add to `NULL`' },
    ],
    explanation: {
      az: '0 məlum ədəddir: `0 + 2` 2-dir. `NULL` isə “bilmirik” deməkdir, bilmədiyimizə 2 əlavə etsək, yenə bilmirik. xəta da olmur.',
      en: '0 is a known number, and `0 + 2` is 2. `NULL` means “we don’t know”, and adding 2 to that still leaves us not knowing. it is not an error either.',
    },
  },
  {
    kind: 'choice', id: 'weight-rounded', idea: 'types',
    question: { az: 'cədvəldə hansı çəki saxlanacaq?', en: 'which weight will the table keep?' },
    example: sql('CREATE TABLE cakes (weight numeric(4, 1));\nINSERT INTO cakes VALUES (3.27);\n\nSELECT * FROM cakes;', ' weight\n--------\n    3.3'),
    options: [same('3.3'), same('3.27'), same('3.2'), { az: 'heç biri, xəta olacaq', en: 'none, there will be an error' }],
    explanation: {
      az: '`numeric(4, 1)`-də nöqtədən sonra bir rəqəm var. artığı kəsilmir, yuvarlaqlaşdırılır: 3.27 daha çox 3.3-ə yaxındır.',
      en: '`numeric(4, 1)` has one digit after the point. the rest is not cut off, it is rounded: 3.27 is closer to 3.3.',
    },
  },
  {
    kind: 'choice', id: 'third-window', idea: 'identity',
    question: { az: '`garden` pəncərəsinin `id`-si neçə olacaq?', en: 'what will the `id` of the `garden` window be?' },
    example: sql("CREATE TABLE windows (\n  id integer GENERATED ALWAYS AS IDENTITY,\n  view text\n);\nINSERT INTO windows (view) VALUES ('sea');\nINSERT INTO windows (view)\nVALUES ('street'), ('garden');\n\nSELECT * FROM windows;", ' id |  view\n----+--------\n  1 | sea\n  2 | street\n  3 | garden'),
    options: [same('3'), same('2'), same('1'), same('`NULL`')],
    explanation: {
      az: 'sayğac hər `INSERT`-də təzədən başlamır: `sea` 1, `street` 2, `garden` 3 aldı. ilk nömrə isə 0 yox, 1-dir.',
      en: 'the counter does not start again with every `INSERT`: `sea` got 1, `street` 2 and `garden` 3. and the first number is 1, not 0.',
    },
  },
  {
    kind: 'choice', id: 'postcode-type', idea: 'types',
    question: { az: '`0100` kimi yazılan indeksləri saxlamaq lazımdır, heç vaxt toplanmayacaqlar. hansı sütun düzdür?', en: 'you have to keep postcodes like `0100`, and nobody will ever add them up. which column is right?' },
    options: [same('`postcode text`'), same('`postcode integer`'), same('`postcode numeric(4, 0)`'), same('`text postcode`')],
    explanation: {
      az: 'ədəd tiplərində qabaqdakı 0 itir, 100 qalır. ad isə tipdən əvvəl yazılır: `postcode text`.',
      en: 'in a number type, the 0 in front is lost and 100 is left. and the name comes before the type: `postcode text`.',
    },
  },
  {
    kind: 'choice', id: 'sweet-default', idea: 'null',
    question: { az: 'bu əmrlərdən sonra `sugar` və `size` sütunlarında nə olacaq?', en: 'after these commands, what is in the columns `sugar` and `size`?' },
    example: sql("CREATE TABLE cups (\n  owner text,\n  sugar integer DEFAULT 2,\n  size text\n);\nINSERT INTO cups (owner) VALUES ('samo');\n\nSELECT * FROM cups;", ' owner | sugar | size\n-------+-------+------\n samo  |     2 |'),
    options: [
      { az: '`sugar` 2, `size` `NULL`', en: '`sugar` 2, `size` `NULL`' },
      { az: '`sugar` 0, `size` boş mətn', en: '`sugar` 0, `size` an empty text' },
      { az: 'hər ikisi `NULL`', en: 'both are `NULL`' },
      { az: 'sətir yazılmayacaq, xəta olacaq', en: 'an error, the row is not written' },
    ],
    explanation: {
      az: 'yazılmayan sütuna `DEFAULT` düşür, `sugar` üçün bu, 2-dir. `size`-ın `DEFAULT`-u yoxdur, deməli `NULL`. bu nə 0-dır, nə də boş mətn.',
      en: 'a column you leave out gets its `DEFAULT`, which is 2 for `sugar`. `size` has none, so it is `NULL`. and that is neither 0 nor an empty text.',
    },
  },
  {
    kind: 'choice', id: 'near-seats', idea: 'create-table',
    question: { az: 'PostgreSQL deyir: `syntax error at or near "seats"`. səhv nədir?', en: 'PostgreSQL says: `syntax error at or near "seats"`. what is the mistake?' },
    example: sql('CREATE TABLE tables (\n  place text\n  seats integer\n);', 'ERROR:  syntax error at or near "seats"'),
    options: [
      { az: '`text`-dən sonra vergül yoxdur', en: 'the comma after `text` is missing' },
      { az: '`integer`-dən sonra vergül yoxdur', en: 'the comma after `integer` is missing' },
      { az: '`integer seats` yazılmalı idi', en: 'it should say `integer seats`' },
      { az: 'cədvəl boşdur, `INSERT` lazımdır', en: 'the table is empty and needs an `INSERT`' },
    ],
    explanation: {
      az: 'xəta `seats`-i göstərir, çünki PostgreSQL orada vergül gözləyirdi. axırıncı sütundan sonra isə vergül olmur.',
      en: 'the error points at `seats` because PostgreSQL expected a comma there. after the last column there is no comma.',
    },
  },
  {
    kind: 'choice', id: 'which-house', idea: 'database',
    question: { az: '`shop` database-ində `books` cədvəli yaratdın. sonra `library` database-inə qoşulub `SELECT * FROM books;` yazdın. nə olacaq?', en: 'you made a table `books` in the database `shop`. then you connected to the database `library` and wrote `SELECT * FROM books;`. what happens?' },
    options: [
      { az: 'xəta: burada belə cədvəl yoxdur', en: 'an error: there is no such table here' },
      { az: '`shop`-dakı kitablar görünəcək', en: 'it shows the books from `shop`' },
      { az: 'boş `books` cədvəli yaranacaq', en: 'it makes an empty table `books`' },
      { az: 'cədvəl `library`-yə köçəcək', en: 'the table moves to `library`' },
    ],
    explanation: {
      az: 'hər database-in öz cədvəlləri var. `SELECT` isə yalnız baxır, heç nə yaratmır və köçürmür.',
      en: 'every database has its own tables. and a `SELECT` only looks, it does not make or move anything.',
    },
  },
  {
    kind: 'choice', id: 'is-it-empty', idea: 'null',
    question: { az: '`email` yazılmayıb, yəni `NULL`-dur. hansı sual `true` cavabını verir?', en: 'the `email` was never written, so it is `NULL`. which question gets the answer `true`?' },
    options: [same('`email IS NULL`'), same('`email = NULL`'), same("`email = ''`"), same('`email = 0`')],
    explanation: {
      az: '`=` ilə müqayisədə tərəflərdən biri `NULL`-dursa, cavab da `NULL` olur. boş mətn `\'\'` isə yazılmış dəyərdir, `NULL` deyil.',
      en: 'if one side of an `=` is `NULL`, the answer is `NULL` too. and the empty text `\'\'` is a value somebody wrote, not a `NULL`.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-null', idea: 'null',
    question: { az: '`NULL` nədir?', en: 'what is `NULL`?' },
    options: [
      { az: 'dəyərin yoxluğu: onu bilmirik və ya hələ yazılmayıb', en: 'the absence of a value: we don’t know it, or it was not written yet' },
      { az: 'ədəd sütunlarında 0, mətn sütunlarında isə boş mətn', en: 'a 0 in columns for numbers, and an empty text in columns for text' },
      { az: 'sütunun tipi səhv olanda PostgreSQL-in verdiyi xəta', en: 'the error that PostgreSQL gives when a column has the wrong type' },
    ],
    explanation: { az: '0 da, boş mətn də məlum dəyərdir. `NULL` isə “məlum deyil” deməkdir, ona görə `=` ilə tapılmır, `IS NULL` lazımdır.', en: '0 and an empty text are both known values. `NULL` means “not known”, so you can’t find it with `=`, you need `IS NULL`.' },
  },
  {
    kind: 'choice', id: 'k-identity', idea: 'identity',
    question: { az: '`id`-ni niyə əllə yazmırıq, `IDENTITY`-yə tapşırırıq?', en: 'why do we leave the `id` to `IDENTITY` and not type it by hand?' },
    options: [
      { az: 'eyni anda əlavə edənlər də ayrı-ayrı nömrə alsın deyə', en: 'so that people who add rows at the same time get different numbers' },
      { az: 'əks halda `integer` sütununa ədəd yazmaq mümkün olmur', en: 'because otherwise you can’t write a number into an `integer` column' },
      { az: 'sətirlər ekranda həmişə əlifba sırası ilə görünsün deyə', en: 'so that the rows always show up on the screen in alphabetical order' },
    ],
    explanation: { az: 'nömrəni bir yer paylayır, ona görə iki nəfər eyni növbəti nömrəni götürmür.', en: 'the numbers come from one place, so two people never take the same next number.' },
  },
  {
    kind: 'choice', id: 'k-why-types', idea: 'types',
    question: { az: 'hər şeyi `text` etsək, nə itiririk?', en: 'what do we lose if we make every column a `text`?' },
    options: [
      { az: 'yoxlamanı: 30 fevral da, “beş” sözü də içəri girər', en: 'the check: february 30 and the word “five” would both get in' },
      { az: 'sətirləri: `text` cədvəldə yalnız bir sətir saxlayır', en: 'the rows: a table with `text` only holds a single row' },
      { az: 'adları: `text` sütunlarına ad vermək olmur', en: 'the names: columns of type `text` can’t have names' },
    ],
    explanation: { az: 'tip birinci qoruyucudur: səhv dəyər içəri girməmiş dayanır, ədədləri hesablamaq, tarixləri müqayisə etmək də düz alınır.', en: 'the type is the first guard: a wrong value is stopped before it gets in, and numbers and dates can be calculated and compared properly.' },
  },
  {
    kind: 'choice', id: 'k-create-insert', idea: 'create-table',
    question: { az: '`CREATE TABLE` ilə `INSERT INTO` arasında fərq nədir?', en: 'what is the difference between `CREATE TABLE` and `INSERT INTO`?' },
    options: [
      { az: 'birincisi sütunları qurur, ikincisi sətir əlavə edir', en: 'the first one builds the columns, the second one adds rows' },
      { az: 'birincisi sətir əlavə edir, ikincisi sütunları qurur', en: 'the first one adds rows, the second one builds the columns' },
      { az: 'birincisi database yaradır, ikincisi onun içində cədvəl', en: 'the first one makes a database, the second one a table in it' },
    ],
    explanation: { az: 'quruluş bir dəfə yaranır, sətirlər isə hər gün əlavə olunur.', en: 'the plan is made once, while rows are added every day.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'cədvəl əvvəl qurulur, sonra dolur: hər sütunun adını və tipini sən deyirsən, database isə içəri yalnız o tipə uyğun dəyəri buraxır.',
    en: 'you build a table first and fill it later: you give every column a name and a type, and the database only lets in values that fit the type.',
  },
  opening: {
    cast: { left: 'xezri', behind: 'nergiz', right: 'lale' },
    Props: ThingProps,
    shots: [
      { seconds: 1.7, speaker: 'lale', text: { az: 'yaşasın, cədvəl! onu kim qurdu?', en: 'hooray, a table! who built it?' }, moods: { lale: 'happy', xezri: 'smug' } },
      { seconds: 2.1, speaker: 'xezri', text: { az: 'mən! sütunlar: “thing1” və “thing2”.', en: 'me! the columns are “thing1” and “thing2”.' }, moods: { xezri: 'happy', nergiz: 'shocked', lale: 'shocked' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: '“thing2”-də nə yazılıb?', en: 'and what does “thing2” hold?' }, moods: { nergiz: 'calm', xezri: 'smug', lale: 'shocked' } },
      { seconds: 2.1, speaker: 'xezri', text: { az: 'çay. ya da qiymət. bəzən külək.', en: 'tea. or a price. sometimes wind.' }, moods: { xezri: 'loving', nergiz: 'furious', lale: 'crying' } },
      { seconds: 2.1, speaker: 'nergiz', text: { az: 'hər sütuna ad və tip! təzədən!', en: 'a name and a type for each! start over!' }, moods: { nergiz: 'furious', xezri: 'crying', lale: 'happy' } },
    ],
  },
  parts: [databases, tables, types, numbering, nullAndDefault],
  mistakes: [
    {
      title: { az: 'mətni qoşa dırnağa almaq', en: 'putting a text in double quotes' },
      wrong: sql('INSERT INTO drinks (name, price)\nVALUES ("tea", 2);', 'ERROR:  column "tea" does not exist', drinks),
      right: sql("INSERT INTO drinks (name, price)\nVALUES ('tea', 2);\n\nSELECT * FROM drinks;", ' name | price\n------+-------\n tea  |  2.00', drinks),
      why: {
        az: 'C#-da mətn qoşa dırnaqdadır, SQL-də isə tək dırnaqda. qoşa dırnaq PostgreSQL-də ad deməkdir, ona görə o, `tea` adlı sütun axtardı.',
        en: 'in C# a text goes in double quotes, in SQL it goes in single ones. to PostgreSQL, double quotes mean a name, so it looked for a column called `tea`.',
      },
    },
    {
      title: { az: 'cədvəl adını dırnaqda, böyük hərflə yazmaq', en: 'a table name in quotes, with a capital letter' },
      wrong: sql('CREATE TABLE "Drinks" (name text);\n\nSELECT * FROM Drinks;', 'ERROR:  relation "drinks" does not exist'),
      right: sql('CREATE TABLE drinks (name text);\n\nSELECT * FROM Drinks;', ' name\n------'),
      why: {
        az: 'dırnaqsız adı PostgreSQL kiçik hərfə çevirir: `Drinks` də, `DRINKS` də `drinks` olur. dırnaqda isə hərflər olduğu kimi qalır və sonra hər dəfə dırnaq yazmalı olursan. adları kiçik hərflə və `_` ilə yaz: `ordered_on`.',
        en: 'PostgreSQL turns a name without quotes into lowercase: `Drinks` and `DRINKS` both become `drinks`. in quotes the letters stay as they are, and then you need the quotes every time. write names in lowercase, with a `_`: `ordered_on`.',
      },
    },
    {
      title: { az: 'axırıncı sütundan sonra vergül', en: 'a comma after the last column' },
      wrong: sql('CREATE TABLE drinks (\n  name text,\n  price numeric(5, 2),\n);', 'ERROR:  syntax error at or near ")"'),
      right: sql('CREATE TABLE drinks (\n  name text,\n  price numeric(5, 2)\n);', ''),
      why: {
        az: 'vergül “davamı var” deməkdir. PostgreSQL növbəti sütunu gözlədi, qarşısına mötərizə çıxdı.',
        en: 'a comma says “there is more”. PostgreSQL expected another column and met a bracket.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'server → database → cədvəl → sütun və sətir', en: 'server → database → table → columns and rows' },
      { az: 'sütun: əvvəl ad, sonra tip. arada vergül, axırıncıdan sonra yox', en: 'a column: first the name, then the type. commas in between, none after the last' },
      { az: 'pul `numeric(5, 2)`, gün `date`, telefon `text`', en: 'money is `numeric(5, 2)`, a day is a `date`, a phone number is a `text`' },
      { az: '`GENERATED ALWAYS AS IDENTITY`: nömrəni database verir', en: '`GENERATED ALWAYS AS IDENTITY`: the database gives out the numbers' },
      { az: 'yazılmayan sütun: `DEFAULT` varsa, o, yoxdursa, `NULL`', en: 'a column you leave out gets its `DEFAULT`, and without one it is `NULL`' },
      { az: '`NULL` “bilmirik” deməkdir: 0 deyil, `\'\'` deyil. yoxlamaq üçün `IS NULL`', en: '`NULL` means “we don’t know”: not 0, not `\'\'`. to check for it, use `IS NULL`' },
      { az: 'mətn tək dırnaqda, əmrin axırında `;`', en: 'text in single quotes, and a `;` at the end of a command' },
    ],
    example: sql("CREATE TABLE drinks (\n  id integer GENERATED ALWAYS AS IDENTITY,\n  name text,\n  price numeric(5, 2) DEFAULT 2\n);\nINSERT INTO drinks (name) VALUES ('tea');\n\nSELECT * FROM drinks;", ' id | name | price\n----+------+-------\n  1 | tea  |  2.00'),
  },
  game: {
    kind: 'order',
    task: { az: 'xəzri əmrləri dağıdıb. sətirləri elə düz ki, axırda mürəbbənin qiyməti çıxsın.', en: 'xəzri scattered the commands. put the lines in order so that the price of the jam comes out at the end.' },
    lines: ['CREATE TABLE sweets (', '  name text,', '  price numeric(4, 2)', ');', 'INSERT INTO sweets (name, price)', "VALUES ('jam', 1.5);", 'SELECT price FROM sweets;'],
    explanation: {
      az: 'əvvəl quruluş, sonra məlumat, axırda sual. `name text,` vergüllə bitir, deməli ondan sonra daha bir sütun gəlir. `price`-dan sonra isə vergül yoxdur: o, axırıncıdır.',
      en: 'first the plan, then the data, and the question at the end. `name text,` ends with a comma, so one more column has to follow. there is no comma after `price`, so it is the last one.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'PostgreSQL: downloads', url: 'https://www.postgresql.org/download/' },
    { title: 'PostgreSQL: psql, the first steps', url: 'https://www.postgresql.org/docs/16/tutorial-accessdb.html' },
    { title: 'PostgreSQL: CREATE TABLE', url: 'https://www.postgresql.org/docs/16/sql-createtable.html' },
    { title: 'PostgreSQL: numeric types', url: 'https://www.postgresql.org/docs/16/datatype-numeric.html' },
    { title: 'PostgreSQL: default values', url: 'https://www.postgresql.org/docs/16/ddl-default.html' },
    { title: 'PostgreSQL: names and capital letters', url: 'https://www.postgresql.org/docs/16/sql-syntax-lexical.html' },
    { title: 'SQL Server: IDENTITY', url: 'https://learn.microsoft.com/en-us/sql/t-sql/statements/create-table-transact-sql-identity-property' },
    { title: 'MySQL: AUTO_INCREMENT', url: 'https://dev.mysql.com/doc/refman/8.4/en/example-auto-increment.html' },
  ],
}
