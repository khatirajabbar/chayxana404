import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  AnythingGoes, AskTheFile, CheckedAtTheDoor, GuestTable, InThePocket, KeyAndValue, LastSaveWins, LongRows, LoosePage, MatchedByNumber,
  NotebookProps, OneQuestion, OneWriter, OnlyOneFile, TableWithJson, TiedTogether, TwoDocuments, TwoTogether, TwoTruths, WhoKnowsWhom,
} from './pictures'

// Everything typed after the code was printed by a real run, on PostgreSQL 16 or by the program sqlite3.
const sql = (code: string, prints: string, setup = '') => ({ language: 'sql', code, prints, setup }) satisfies Example
const terminal = (code: string, prints: string, setup: string) => ({ language: 'bash', code, prints, setup }) satisfies Example
// Notes and pieces that nobody runs.
const text = (code: string) => ({ language: 'text', code }) satisfies Example
const json = (code: string) => ({ language: 'json', code }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// The tables of the tea house. The next lessons build them step by step.
const teaHouse = `CREATE TABLE guests (id integer, name text, phone text);
INSERT INTO guests VALUES (1, 'kamran', '050 111'), (2, 'dolma', '055 222'), (3, 'nergiz', '070 333');
CREATE TABLE drinks (id integer, name text, price numeric(5, 2));
INSERT INTO drinks VALUES (1, 'tea', 2), (2, 'coffee', 4.5), (3, 'cocoa', 3.5);
CREATE TABLE orders (id integer, guest_id integer, drink_id integer, glasses integer);
INSERT INTO orders VALUES (1, 1, 1, 2), (2, 2, 3, 1), (3, 1, 2, 1);`

const whyDatabase: Part = {
  title: { az: 'fayl niyə bəs etmir?', en: 'why is a file not enough?' },
  paragraphs: [
    {
      az: 'sifarişləri mətn faylında da saxlamaq olar. amma fayl nə yazsan qəbul edir: ədədin yerində söz də, səhv yazılmış ad da. iki nəfər onu eyni vaxtda dəyişəndə isə birinin yazdığı itə bilər.',
      en: 'you can keep the orders in a text file. but a file accepts whatever you write: a word where a number should be, or a name with a typo. and when two people change it at the same time, the work of one of them can get lost.',
    },
    {
      az: 'database müəyyən qayda ilə saxlanan məlumatdır. ona birbaşa toxunmursan, arada bir proqram durur: DBMS (database management system). o, yazılanı yoxlayır, axtarır, eyni vaxtda gələnləri bir-birinə qarışdırmır.',
      en: 'a database is data that is kept in an organised way. you don’t touch it directly, a program stands in between: the DBMS (database management system). it checks what is written, searches, and keeps people who come at the same time from getting in each other’s way.',
    },
    {
      az: 'PostgreSQL, MySQL, SQL Server və MongoDB belə proqramlardır. danışanda çox vaxt proqramın özünə də “database” deyirlər.',
      en: 'PostgreSQL, MySQL, SQL Server and MongoDB are programs of this kind. in everyday talk, people often call the program itself a “database” too.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud sifarişləri yazır. hara?', en: 'noxud writes down the orders. where?' },
  choices: [
    {
      label: { az: 'mətn faylına', en: 'in a text file' },
      mood: 'smug',
      says: { az: 'hamısını yazdım. hərf səhvi? məndə? heç vaxt!', en: 'all written down. a typo? me? never!' },
      example: text('orders.txt\n\nkamran, tea, 2\ndolma, cocoa, one\nkamrn, tea, 1'),
      meaning: {
        az: 'fayl üçün bunlar adi hərflərdir. `one` ədəd deyil, `kamrn` adlı qonaq yoxdur, amma bunu heç kim demədi. səhv hesab yığılanda çıxacaq.',
        en: 'to the file these are just letters. `one` is not a number and there is no guest called `kamrn`, but nobody said so. the mistake will show up when somebody adds up the bill.',
      },
      Picture: LoosePage,
    },
    {
      label: { az: 'iki nəfər bir fayla', en: 'two people, one file' },
      mood: 'shocked',
      says: { az: 'lalənin mürəbbəsi hanı? indicə burada idi!', en: 'where is lalə’s jam? it was here a second ago!' },
      example: text('lale opens orders.txt\nnergiz opens orders.txt\nlale adds "jam" and saves\nnergiz adds "tea" and saves'),
      meaning: {
        az: 'nərgiz faylı lalə saxlamamışdan əvvəl açmışdı, ona görə onun nüsxəsində `jam` yoxdur. nərgiz bütün faylı öz nüsxəsi ilə əvəz etdi.',
        en: 'nərgiz opened the file before lalə saved it, so there is no `jam` in nərgiz’s copy. saving replaced the whole file with that copy.',
      },
      Picture: LastSaveWins,
    },
    {
      label: { az: 'database-ə', en: 'in a database' },
      mood: 'furious',
      says: { az: 'bu nədir, “bir” yazmağa qoymur?!', en: 'what, it won’t let me write “one”?!' },
      example: sql("INSERT INTO orders\nVALUES (4, 2, 1, 'one');", 'ERROR:  invalid input syntax for type integer: "one"', teaHouse),
      meaning: {
        az: '`INSERT INTO` “bu cədvələ sətir əlavə et” deməkdir. axırıncı yer stəkanların sayıdır, ora yalnız tam ədəd (integer) düşür. PostgreSQL səhvi yazılan yerdə tutdu.',
        en: '`INSERT INTO` means “add a row to this table”. the last place is the number of glasses, and only a whole number (integer) may go there. PostgreSQL caught the mistake at the moment of writing.',
      },
      Picture: CheckedAtTheDoor,
    },
  ],
}

const relational: Part = {
  title: { az: 'relational database: nömrə ilə bağlanan cədvəllər', en: 'relational databases: tables matched by a number' },
  paragraphs: [
    {
      az: 'relational database məlumatı cədvəllərdə saxlayır. sütun (column) nəyi yazdığımızı deyir: ad, qiymət. sətir (row) isə bir şeydir: bir qonaq, bir sifariş. hər cədvəlin sütunları əvvəlcədən müəyyən olunur, bu quruluşa schema deyilir.',
      en: 'a relational database keeps data in tables. a column says what we write down: a name, a price. a row is one thing: one guest, one order. the columns of every table are decided beforehand, and this plan is called the schema.',
    },
    {
      az: 'hər qonaq bir yerdə, bir dəfə yazılır və nömrəsi olur: `id`. sifarişdə ad yox, həmin nömrə durur. telefon dəyişəndə bircə sətri düzəldirsən.',
      en: 'every guest is written down once, in one place, and gets a number: the `id`. an order holds that number and not the name. when a phone number changes, you correct a single row.',
    },
    {
      az: 'cədvəllərə SQL dilində müraciət edilir. SQL dilin adıdır, PostgreSQL isə bu dili başa düşən proqramlardan biri. ona görə bu qrupa “SQL database-lər” də deyilir.',
      en: 'you talk to the tables in SQL. SQL is the name of the language, and PostgreSQL is one of the programs that understand it. that is why this group is also called “SQL databases”.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran cədvəllərdə iz axtarır:', en: 'kamran is looking for clues in the tables:' },
  choices: [
    {
      label: { az: 'qonaqlar', en: 'the guests' },
      mood: 'smug',
      says: { az: 'şübhəli bir nömrə… bu ki mənəm.', en: 'suspect number one… oh. that’s me.' },
      example: sql('SELECT * FROM guests;', ' id |  name  |  phone\n----+--------+---------\n  1 | kamran | 050 111\n  2 | dolma  | 055 222\n  3 | nergiz | 070 333', teaHouse),
      meaning: {
        az: '`SELECT` “göstər”, `*` “bütün sütunları”, `FROM guests` “qonaqlar cədvəlindən” deməkdir. üç sütun, üç sətir.',
        en: '`SELECT` means “show me”, `*` means “all columns”, and `FROM guests` means “from the table of guests”. three columns, three rows.',
      },
      Picture: GuestTable,
    },
    {
      label: { az: 'sifarişlər', en: 'the orders' },
      mood: 'calm',
      says: { az: 'burada ad yoxdur. yalnız nömrələr. maraqlıdır.', en: 'no names here. only numbers. interesting.' },
      example: sql('SELECT * FROM orders;', ' id | guest_id | drink_id | glasses\n----+----------+----------+---------\n  1 |        1 |        1 |       2\n  2 |        2 |        3 |       1\n  3 |        1 |        2 |       1', teaHouse),
      meaning: {
        az: '1-ci sifarişdə `guest_id` 1-dir. `guests` cədvəlində `id`-si 1 olan kamrandır. cədvəlləri belə bağlayırlar, bunu database-in özünə etdirməyi “cədvəlləri birləşdirmək” dərsində öyrənəcəksən.',
        en: 'in order 1 the `guest_id` is 1. in the table `guests`, `id` 1 is kamran. this is how tables are connected. in the lesson “joining tables” you will learn to let the database do this matching.',
      },
      Picture: MatchedByNumber,
    },
    {
      label: { az: 'bir sual', en: 'a question' },
      mood: 'happy',
      says: { az: '4 manatdan baha nə var? qəhvə, tutuldun!', en: 'what costs more than 4? coffee, got you!' },
      example: sql('SELECT name, price\nFROM drinks\nWHERE price > 4;', '  name  | price\n--------+-------\n coffee |  4.50', teaHouse),
      meaning: {
        az: 'LINQ-dəki `Where` yadındadır? burada da necə axtarmağı yox, nə istədiyini yazırsan. axtarışı database özü edir.',
        en: 'remember `Where` in LINQ? here too you don’t write how to search, but what you want. the database does the searching.',
      },
      Picture: OneQuestion,
    },
    {
      label: { az: 'hər şey bir dəftərdə', en: 'everything in one notebook' },
      mood: 'shocked',
      says: { az: 'iki nömrəm var?! mənim ikinci həyatım var!', en: 'i have two phone numbers?! i lead a double life!' },
      example: sql(
        'SELECT * FROM notebook;', ' guest  |  phone  | drink\n--------+---------+--------\n kamran | 050 111 | tea\n dolma  | 055 222 | cocoa\n kamran | 050 999 | coffee',
        "CREATE TABLE notebook (guest text, phone text, drink text);\nINSERT INTO notebook VALUES ('kamran', '050 111', 'tea'), ('dolma', '055 222', 'cocoa'), ('kamran', '050 999', 'coffee');",
      ),
      meaning: {
        az: 'telefon hər sifarişdə təkrar yazılıb, dəyişəndə isə yalnız bir sətir düzəldilib. hansı doğrudur? məlumatı iki cədvələ bölməyin səbəbi budur.',
        en: 'the phone number is repeated in every order, and when it changed, only one row was corrected. which one is true? this is why we split the data into two tables.',
      },
      Picture: TwoTruths,
    },
  ],
}

const makeFile = 'sqlite3 tea_house.db "CREATE TABLE drinks (name TEXT, price REAL); INSERT INTO drinks VALUES (\'tea\', 2), (\'coffee\', 4.5);"'

const fileBased: Part = {
  title: { az: 'fayl əsaslı: bütün database bir faylda', en: 'file-based: the whole database in one file' },
  paragraphs: [
    {
      az: 'PostgreSQL ayrıca işləyən server proqramıdır: sənin proqramın ona sorğu göndərir və cavab alır. fayl əsaslı database-də isə server yoxdur. ən məşhuru SQLite-dır: proqramının içində işləyən kitabxana (library), məlumat da bircə fayldadır.',
      en: 'PostgreSQL is a server, a program that runs on its own: your program sends it a query and gets an answer. a file-based database has no server. the best known one is SQLite: a library that works inside your program, with all the data in one file.',
    },
    {
      az: 'bu da relational database-dir və SQL ilə işləyir. telefon tətbiqi, kiçik sayt, test və öyrənmək üçün rahatdır: quraşdırılası server yoxdur, faylı köçürdün, database də köçdü.',
      en: 'it is a relational database too, and it speaks SQL. it is good for phone apps, small websites, tests and learning: there is no server to set up, and if you copy the file, you have copied the database.',
    },
    {
      az: 'həddi də var: eyni anda oxuyan çox ola bilər, yazan isə yalnız bir. şəbəkədən çox adam birdən yazırsa, server lazımdır.',
      en: 'it has a limit: many can read at the same moment, but only one can write. if many people write at once over a network, you need a server.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolmanın database-i yorğanının cibindədir:', en: 'dolma keeps a database in the pocket of the blanket:' },
  choices: [
    {
      label: { az: 'fayldan soruş', en: 'ask the file' },
      mood: 'calm',
      says: { az: 'çay.', en: 'tea.' },
      example: terminal('sqlite3 tea_house.db "SELECT * FROM drinks"', 'tea|2.0\ncoffee|4.5', makeFile),
      meaning: {
        az: '`sqlite3` balaca terminal proqramıdır. dırnaqdakı isə tanış SQL-dir: `SELECT * FROM drinks`. dil eynidir, server yoxdur.',
        en: '`sqlite3` is a small program for the terminal. and in the quotes there is the SQL you know: `SELECT * FROM drinks`. the same language, but no server.',
      },
      Picture: AskTheFile,
    },
    {
      label: { az: 'qovluğa bax', en: 'look into the folder' },
      mood: 'sleepy',
      says: { az: 'bir.', en: 'one.' },
      example: terminal('ls', 'tea_house.db', makeFile),
      meaning: {
        az: 'cədvəl də, sətirlər də bu bir faylın içindədir. faylı itirsən, hamısı itir, ona görə onun da nüsxəsi saxlanmalıdır.',
        en: 'the table and its rows are all in this one file. lose the file and you lose everything, so it needs a backup too.',
      },
      Picture: OnlyOneFile,
    },
    {
      label: { az: 'üç nəfər yazır', en: 'three people write' },
      mood: 'asleep',
      says: { az: 'növbə.', en: 'queue.' },
      example: text('reading:  many at the same moment\nwriting:  one at a time, others wait'),
      meaning: {
        az: 'bir yazı çox vaxt millisaniyələr çəkir, ona görə kiçik saytda növbə hiss olunmur. yüzlərlə kassa birdən yazanda isə olunar.',
        en: 'one write usually takes milliseconds, so nobody notices the queue on a small website. with hundreds of cash desks writing at once, they would.',
      },
      Picture: OneWriter,
    },
    {
      label: { az: 'qiymətin yerinə söz', en: 'a word as a price' },
      mood: 'shocked',
      says: { az: 'keçdi?!', en: 'accepted?!' },
      example: terminal('sqlite3 tea_house.db "INSERT INTO drinks\n  VALUES (\'cocoa\', \'expensive\')"\nsqlite3 tea_house.db "SELECT * FROM drinks"', 'tea|2.0\ncoffee|4.5\ncocoa|expensive', makeFile),
      meaning: {
        az: '`price` sütunu `REAL`, yəni kəsrli ədəddir, SQLite isə sözü də saxladı. adi halda o, tiplərə yumşaq baxır. PostgreSQL bunu qəbul etməzdi.',
        en: 'the column `price` is a `REAL`, a number with a fraction, and yet SQLite kept the word. by default it is relaxed about types. PostgreSQL would refuse this.',
      },
      Picture: AnythingGoes,
    },
  ],
}

const noSql: Part = {
  title: { az: 'NoSQL: daha dörd ailə', en: 'NoSQL: four other families' },
  paragraphs: [
    {
      az: 'NoSQL bir proqramın adı deyil, relational olmayan database-lərin ümumi adıdır. çoxları bunu “not only SQL”, yəni “yalnız SQL yox” kimi açır. dörd əsas növü var, hər biri müəyyən iş üçün qurulub.',
      en: 'NoSQL is not a program, it is the common name for databases that are not relational. many people read it as “not only SQL”. there are four main kinds, and each one was built for a certain kind of job.',
    },
    {
      az: 'document: hər şey JSON-a oxşar sənəddə, sənədlərin sahələri fərqli ola bilər (MongoDB). key-value: açarı ver, dəyəri al (Redis). wide-column: çoxlu serverə yayılan nəhəng cədvəllər (Cassandra). graph: nöqtələr və onların əlaqələri (Neo4j).',
      en: 'document: everything is in JSON-like documents, and their fields may differ (MongoDB). key-value: give the key, get the value (Redis). wide-column: huge tables spread over many servers (Cassandra). graph: points and the connections between them (Neo4j).',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri cədvəlin xətlərini üfürüb apardı. nə qaldı?', en: 'xəzri blew the lines of the table away. what is left?' },
  choices: [
    {
      label: same('document'),
      mood: 'happy',
      says: { az: 'hər içməlinin öz vərəqi! xətt-filan yoxdur!', en: 'a page for every drink! no lines, no boxes!' },
      example: json('{ "name": "tea", "price": 2 }\n\n{\n  "name": "cocoa",\n  "price": 3.5,\n  "foam": true,\n  "with": ["milk", "cinnamon"]\n}'),
      meaning: {
        az: 'iki sənəd bir yerdə durur, amma sahələri fərqlidir. bir-birindən çox fərqlənən mallar, məqalələr, profillər üçün rahatdır. istəsən, qayda da qoya bilərsən.',
        en: 'two documents live side by side, but their fields are different. that is handy for products, articles or profiles that differ a lot. you can add rules too, if you want them.',
      },
      Picture: TwoDocuments,
    },
    {
      label: same('key-value'),
      mood: 'smug',
      says: { az: 'açarı de, dəyəri tutum! yarım saatdan sonra uçurdum!', en: 'say the key, catch the value! in half an hour i blow it away!' },
      example: text('SET basket:7 "tea, jam" EX 1800\nGET basket:7'),
      meaning: {
        az: 'Redis əmrləridir: `basket:7` açarına dəyər yazılır, `EX 1800` isə “1800 saniyədən sonra sil” deməkdir. Redis məlumatı yaddaşda (RAM) saxlayır, ona görə çox sürətlidir. səbət, giriş kodu, tez-tez lazım olan cavab üçün yaxşıdır.',
        en: 'these are Redis commands: a value is stored under the key `basket:7`, and `EX 1800` means “delete it after 1800 seconds”. Redis keeps its data in memory (RAM), so it is very fast. good for baskets, login codes and answers that are needed all the time.',
      },
      Picture: KeyAndValue,
    },
    {
      label: same('wide-column'),
      mood: 'shocked',
      says: { az: 'hər samovar hər dəqiqə istiliyini yazır?!', en: 'every samovar writes down its heat every minute?!' },
      example: text('samovar 1 | 92 | 94 | 95 | 97 | ...\nsamovar 2 | 88 | 90 | ...\nsamovar 3 | 91 | 93 | 96 | ...'),
      meaning: {
        az: 'minlərlə cihazdan dayanmadan gələn ölçülər kimi nəhəng məlumat üçündür. əvəzində hansı sualı verəcəyini əvvəlcədən bilməlisən: “bu samovarın bugünkü istiliyi” kimi.',
        en: 'this is for enormous data, like measurements that never stop coming from thousands of devices. in return, you have to know your questions beforehand, like “the heat of this samovar today”.',
      },
      Picture: LongRows,
    },
    {
      label: same('graph'),
      mood: 'loving',
      says: { az: 'dolma kamranı tanıyır, kamran… hamını izləyir.', en: 'dolma knows kamran, and kamran… follows everybody.' },
      example: text('(dolma)-[:KNOWS]->(kamran)\n(dolma)-[:KNOWS]->(noxud)\n(noxud)-[:KNOWS]->(kamran)'),
      meaning: {
        az: 'əsas məlumat əlaqələrin özüdür. “dostumun dostu kimdir?”, “bu iki şəhər arasında hansı yol var?” kimi suallar üçün yaxşıdır.',
        en: 'the connections themselves are the main thing. good for questions like “who are the friends of my friends?” or “which way leads from this town to that one?”.',
      },
      Picture: WhoKnowsWhom,
    },
  ],
}

const choosing: Part = {
  title: { az: 'necə seçmək: hansı yaxşıdır yox, nə üçün?', en: 'how to choose: not “which is best”, but “what for”' },
  paragraphs: [
    {
      az: 'dörd sual ver. məlumatlar bir-birinə bağlıdır? hamısının forması eynidir? eyni anda neçə nəfər yazır? itsə, nə olar?',
      en: 'ask four questions. are the pieces of data connected? do they all have the same shape? how many people write at the same moment? what happens if something gets lost?',
    },
    {
      az: 'sərhəd divar deyil: PostgreSQL JSON da saxlayır, MongoDB də bir neçə dəyişikliyi “ya hamısı, ya heç biri” qaydası ilə yaza bilir. bir layihədə iki növ yanaşı da işləyir.',
      en: 'the border is not a wall: PostgreSQL can store JSON as well, and MongoDB can also write several changes by the rule “all or nothing”. and one project can use two kinds side by side.',
    },
    {
      az: 'bu kursda PostgreSQL ilə işləyirik: çayxananın qonaqları, sifarişləri və qiymətləri bir-birinə bağlıdır.',
      en: 'in this course we work with PostgreSQL: the guests, orders and prices of the tea house are all connected.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə iş üçün database seçir:', en: 'lalə is choosing a database for the job:' },
  choices: [
    {
      label: { az: 'sifariş və pul', en: 'orders and money' },
      mood: 'calm',
      says: { az: 'burada bir qəpik də itməməlidir.', en: 'not a single coin may get lost here.' },
      example: text('guests <-- orders --> drinks\n\nconnected:   yes\nsame shape:  yes\nchoose:      PostgreSQL'),
      meaning: {
        az: 'sifariş həm qonağa, həm içməliyə bağlıdır və qaydalar sərtdir: olmayan qonağa hesab yazmaq olmaz. relational database bu qaydaları özü qoruyur.',
        en: 'an order is tied to a guest and to a drink, and the rules are strict: no bill for a guest who does not exist. a relational database guards such rules itself.',
      },
      Picture: TiedTogether,
    },
    {
      label: { az: 'internetsiz tətbiq', en: 'an app without internet' },
      mood: 'happy',
      says: { az: 'metroda da menyuya baxmaq olsun!', en: 'the menu should open in the metro too!' },
      example: text('one phone, one person writes\nno internet, no server\n\nchoose:  SQLite'),
      meaning: {
        az: 'məlumat telefonun özündədir, yazan da bir nəfərdir. ayrıca server burada yalnız mane olardı.',
        en: 'the data is on the phone itself, and only one person writes. a separate server would only be in the way here.',
      },
      Picture: InThePocket,
    },
    {
      label: { az: 'hər içməlinin öz təfərrüatı', en: 'every drink has its own details' },
      mood: 'smug',
      says: { az: 'birinin limonu var, birinin köpüyü. olsun!', en: 'one has lemon, another has foam. fine by me!' },
      example: sql(
        'SELECT * FROM drinks;', ' name  |          details\n-------+----------------------------\n tea   | {"lemon": true}\n cocoa | {"foam": true, "sugar": 3}',
        'CREATE TABLE drinks (name text, details jsonb);\nINSERT INTO drinks VALUES (\'tea\', \'{"lemon": true}\'), (\'cocoa\', \'{"foam": true, "sugar": 3}\');',
      ),
      meaning: {
        az: '`details` sütununun tipi `jsonb`-dir: PostgreSQL JSON-u cədvəlin içində saxlayır. yalnız bir hissənin forması dəyişirsə, bəzən bu bəs edir. bütün məlumat belədirsə, document database-ə bax.',
        en: 'the column `details` has the type `jsonb`: PostgreSQL keeps JSON inside a table. if only one piece changes its shape, this is sometimes enough. if all your data is like that, look at a document database.',
      },
      Picture: TableWithJson,
    },
    {
      label: { az: 'ikisi bir yerdə', en: 'two at once' },
      mood: 'loving',
      says: { az: 'dəftər də lazımdır, yapışqan kağız da.', en: 'you need a notebook, and sticky notes as well.' },
      example: text('PostgreSQL:  guests, orders\nRedis:       the basket, 30 minutes'),
      meaning: {
        az: 'sifariş uzun illər qalmalıdır, səbət isə yarım saat. hərəsi öz işinə uyğun yerdə durur. amma iki sistemə baxmaq da işdir: birincisi bəs etməyəndə ikincini əlavə et.',
        en: 'an order has to stay for years, a basket for half an hour. each lives in the place that suits it. but two systems also need twice the care: add the second one when the first is no longer enough.',
      },
      Picture: TwoTogether,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'two-savers', idea: 'why-database',
    question: { az: 'samo və lalə eyni `menu.txt` faylını açdılar. əvvəl samo dəyişib saxladı, sonra lalə öz nüsxəsini. samonun yazdığı necə oldu?', en: 'samo and lalə opened the same file `menu.txt`. samo changed it and saved, then lalə saved too. what happened to samo’s change?' },
    options: [
      { az: 'itdi, faylda lalənin nüsxəsi qaldı', en: 'it is lost, lalə’s copy is what is left' },
      { az: 'qaldı, fayl iki nüsxəni birləşdirdi', en: 'it is there, the file merged both copies' },
      { az: 'qaldı, çünki samo birinci saxlayıb', en: 'it is there, because samo saved first' },
      { az: 'fayl lalənin saxlamasına icazə vermədi', en: 'the file did not allow lalə to save' },
    ],
    explanation: {
      az: 'adi fayl kimin nə yazdığını bilmir: axırıncı saxlanan nüsxə bütün faylı əvəz edir. DBMS isə dəyişiklikləri ayrı-ayrı qəbul edir.',
      en: 'a plain file does not know who wrote what: the copy that is saved last replaces the whole file. a DBMS takes the changes one by one.',
    },
  },
  {
    kind: 'choice', id: 'who-ordered', idea: 'relational',
    question: { az: '2 nömrəli sifarişi kim verib?', en: 'who placed order number 2?' },
    example: text('guests          orders\nid | name       id | guest_id\n 1 | samo        1 |        3\n 2 | xezri       2 |        1\n 3 | lale        3 |        2'),
    options: [same('samo'), same('xezri'), same('lale'), { az: 'cədvəldən bilinmir', en: 'the tables don’t say' }],
    explanation: {
      az: '`orders`-də `id`-si 2 olan sətrin `guest_id`-si 1-dir. `guests`-də isə 1 nömrəli qonaq samodur. sifarişin öz nömrəsi ilə qonağın nömrəsini qarışdırma.',
      en: 'in `orders`, the row with `id` 2 has the `guest_id` 1. and in `guests`, number 1 is samo. don’t mix up the number of the order and the number of the guest.',
    },
  },
  {
    kind: 'choice', id: 'language-or-program', idea: 'relational',
    question: { az: 'SQL ilə PostgreSQL-in münasibəti necədir?', en: 'how are SQL and PostgreSQL related?' },
    options: [
      { az: 'SQL dildir, PostgreSQL onu başa düşən proqram', en: 'SQL is a language, PostgreSQL is a program that understands it' },
      { az: 'PostgreSQL dildir, SQL onu başa düşən proqram', en: 'PostgreSQL is a language, SQL is a program that understands it' },
      { az: 'SQL köhnə database-dir, PostgreSQL onun təzəsi', en: 'SQL is an old database, PostgreSQL is its new version' },
      { az: 'SQL cədvəlin adıdır, PostgreSQL faylın adı', en: 'SQL is the name of a table, PostgreSQL is the name of a file' },
    ],
    explanation: {
      az: 'eyni dili MySQL, SQL Server və SQLite da başa düşür, hərəsi öz balaca fərqləri ilə.',
      en: 'MySQL, SQL Server and SQLite understand the same language too, each with small differences.',
    },
  },
  {
    kind: 'choice', id: 'offline-diary', idea: 'file-based',
    question: { az: 'telefonda gündəlik tətbiqi yazırsan: bir nəfər yazır, internet lazım deyil. hansı database daha uyğundur?', en: 'you are writing a diary app for the phone: one person writes, and there is no internet. which database fits best?' },
    options: [
      { az: 'SQLite: server istəmir, bir fayldır', en: 'SQLite: no server, just one file' },
      { az: 'PostgreSQL: ayrıca serveri olur', en: 'PostgreSQL: it has its own server' },
      { az: 'Cassandra: çoxlu serverə yayılır', en: 'Cassandra: spread over many servers' },
      { az: 'Neo4j: əlaqələri yaxşı tapır', en: 'Neo4j: good at finding connections' },
    ],
    explanation: {
      az: 'burada nə şəbəkə var, nə eyni anda yazan çox adam. SQLite tətbiqin içində işləyir və hər şeyi telefondakı faylda saxlayır.',
      en: 'there is no network and no crowd that writes at once. SQLite works inside the app and keeps everything in a file on the phone.',
    },
  },
  {
    kind: 'choice', id: 'address-changed', idea: 'relational',
    question: { az: 'müştərinin ünvanı `customers` cədvəlində bir dəfə yazılıb, 200 sifarişdə isə yalnız `customer_id` var. ünvan dəyişdi. neçə sətir düzəldilməlidir?', en: 'a customer’s address is written once in the table `customers`, and 200 orders only hold the `customer_id`. the address changes. how many rows have to be corrected?' },
    options: [same('1'), same('200'), same('201'), { az: 'heç biri', en: 'none' }],
    explanation: {
      az: 'sifarişlərdə ünvan yoxdur, nömrə var, nömrə isə dəyişmədi. ünvanı 200 dəfə təkrar yazsaydıq, 200 yerdə düzəltməli olardıq.',
      en: 'the orders don’t hold the address, they hold the number, and that has not changed. if we had repeated the address 200 times, we would have to correct it in 200 places.',
    },
  },
  {
    kind: 'choice', id: 'five-minute-code', idea: 'nosql',
    question: { az: 'giriş kodu 5 dəqiqə yaşamalı və telefon nömrəsinə görə bir anda tapılmalıdır. hansı növ ən uyğundur?', en: 'a login code should live for 5 minutes and be found at once by the phone number. which kind fits best?' },
    options: [
      { az: 'key-value: açar nömrədir, dəyər koddur', en: 'key-value: the key is the number, the value is the code' },
      { az: 'graph: nömrə ilə kod arasında əlaqə qurulur', en: 'graph: the number is connected to the code' },
      { az: 'document: hər kodun ayrıca sənədi olur', en: 'document: every code gets its own document' },
      { az: 'wide-column: kodlar serverlərə paylanır', en: 'wide-column: the codes are spread over servers' },
    ],
    explanation: {
      az: 'açarı verib dəyəri almaq key-value-nun işidir, vaxtı bitən dəyəri Redis özü silir. o biri növlərdə də kod saxlamaq olar, amma onların güclü tərəfi başqadır.',
      en: 'give the key and get the value: that is the job of key-value, and Redis deletes a value by itself when its time is up. you could store a code in the other kinds too, but their strengths are elsewhere.',
    },
  },
  {
    kind: 'choice', id: 'different-fields', idea: 'nosql',
    question: { az: 'document database-də iki sənəd yan-yana durur, birində `color` var, o birində yoxdur. bu necədir?', en: 'two documents stand side by side in a document database. one has a `color`, the other has none. what about that?' },
    options: [
      { az: 'adi haldır, sahələr fərqli ola bilər', en: 'that is normal, the fields may differ' },
      { az: 'xətadır, sahələr həmişə eyni olmalıdır', en: 'an error, the fields must always be the same' },
      { az: 'ikinciyə `color` avtomatik əlavə olunur', en: 'the second one gets a `color` automatically' },
      { az: 'ikinci sənəd ayrıca database-ə köçür', en: 'the second one moves to its own database' },
    ],
    explanation: {
      az: 'cədvəldə sütunlar hamı üçün eynidir, sənəddə isə hərənin öz sahələri ola bilər. qayda istəsən, ayrıca qoyursan.',
      en: 'in a table all rows share the same columns, while every document can have its own fields. if you want a rule, you add one yourself.',
    },
  },
  {
    kind: 'choice', id: 'many-cash-desks', idea: 'file-based',
    question: { az: '300 kassa şəbəkə ilə eyni anda bir database-ə yazır. SQLite burada niyə uyğun deyil?', en: '300 cash desks write to one database over the network at the same moment. why is SQLite not a good fit?' },
    options: [
      { az: 'eyni anda yalnız biri yaza bilir', en: 'only one can write at a time' },
      { az: 'SQL dilini başa düşmür', en: 'it does not understand SQL' },
      { az: 'cədvəl yox, sənəd saxlayır', en: 'it stores documents, not tables' },
      { az: 'yalnız mətn saxlaya bilir', en: 'it can only store text' },
    ],
    explanation: {
      az: 'SQLite cədvəllərlə və SQL ilə işləyir, amma yazanlar növbəyə durur. çox adam birdən yazanda server lazımdır, məsələn PostgreSQL.',
      en: 'SQLite works with tables and SQL, but writers have to queue. when many write at once, you need a server like PostgreSQL.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-dbms', idea: 'why-database',
    question: { az: 'DBMS nədir?', en: 'what is a DBMS?' },
    options: [
      { az: 'database-i idarə edən, yazılanı yoxlayan və axtaran proqram', en: 'the program that manages a database, checks what is written and searches' },
      { az: 'cədvəlləri bir-birinə nömrə ilə bağlayan xüsusi sütun', en: 'a special column that connects tables with each other by a number' },
      { az: 'database-in başqa kompüterə köçürülmüş ehtiyat nüsxəsi', en: 'a backup copy of a database that was moved to another computer' },
    ],
    explanation: { az: 'PostgreSQL, MySQL, SQL Server və MongoDB hərəsi bir DBMS-dir.', en: 'PostgreSQL, MySQL, SQL Server and MongoDB are all examples of a DBMS.' },
  },
  {
    kind: 'choice', id: 'k-sql-nosql', idea: 'nosql',
    question: { az: 'SQL database-lə NoSQL database-in əsas fərqi nədir?', en: 'what is the main difference between an SQL and a NoSQL database?' },
    options: [
      { az: 'biri sütunları məlum cədvəllər saxlayır, o biri sənəd, açar-dəyər və ya əlaqə kimi başqa formalar', en: 'one keeps tables with fixed columns, the other keeps shapes like documents or connections' },
      { az: 'biri köhnədir və yavaşdır, o biri isə təzədir və hər işdə onu əvəz edir', en: 'one is old and slow, the other is new and replaces it for every kind of job' },
      { az: 'biri məlumatı diskdə saxlayır, o biri isə heç bir məlumatı saxlamır, yalnız axtarır', en: 'one keeps its data on a disk, the other keeps no data at all and only searches' },
    ],
    explanation: { az: 'heç biri o birini əvəz etmir: məlumatın formasına və verəcəyin suallara görə seçirsən.', en: 'neither replaces the other: you choose by the shape of your data and the questions you will ask.' },
  },
  {
    kind: 'choice', id: 'k-sqlite-postgres', idea: 'file-based',
    question: { az: 'SQLite ilə PostgreSQL-in fərqi nədir?', en: 'what is the difference between SQLite and PostgreSQL?' },
    options: [
      { az: 'SQLite proqramın içində bir faylla işləyir, PostgreSQL ayrıca serverdir', en: 'SQLite works inside a program with one file, PostgreSQL is a separate server' },
      { az: 'SQLite sənədlər saxlayır, PostgreSQL isə bir-birinə bağlı cədvəllər', en: 'SQLite stores documents, PostgreSQL stores tables that are connected' },
      { az: 'SQLite-dan yalnız oxumaq olur, PostgreSQL-ə isə yazmaq da olur', en: 'you can only read from SQLite, while you can also write to PostgreSQL' },
    ],
    explanation: { az: 'ikisi də relational-dır və SQL başa düşür. fərq harada işləməsində və eyni anda neçə nəfərin yaza bilməsindədir.', en: 'both are relational and both understand SQL. the difference is where they run, and how many can write at once.' },
  },
  {
    kind: 'choice', id: 'k-why-ids', idea: 'relational',
    question: { az: 'niyə sifarişdə qonağın adı və telefonu yox, `guest_id` yazılır?', en: 'why does an order hold a `guest_id` and not the name and phone of the guest?' },
    options: [
      { az: 'qonağın məlumatı bir yerdə qalır, dəyişəndə bir sətir düzəlir', en: 'the data of the guest stays in one place, and a change means one row' },
      { az: 'cədvəldə mətn saxlamaq olmur, ona görə hər şey nömrələnir', en: 'a table cannot store text, so everything has to become a number' },
      { az: 'beləcə qonağın adını heç kim, o cümlədən database, tapa bilmir', en: 'that way nobody can find the name of the guest, not even the database' },
    ],
    explanation: { az: 'təkrar yazılan məlumat gec-tez bir-birini təkzib edir: bir sətirdə köhnə telefon qalır, o birində təzəsi.', en: 'repeated data sooner or later contradicts itself: the old phone number stays in one row, and the new one is in another.' },
  },
]

const orderLists = `CREATE TABLE orders (id integer, guest text, drinks text);
INSERT INTO orders VALUES (1, 'kamran', 'tea, coffee'), (2, 'dolma', 'cocoa');`
const orderLines = `CREATE TABLE order_lines (order_id integer, drink text);
INSERT INTO order_lines VALUES (1, 'tea'), (1, 'coffee'), (2, 'cocoa');`

export const lesson: Lesson = {
  mainIdea: {
    az: 'database məlumatı saxlayan, yoxlayan və tapan sistemdir. növləri çoxdur: cədvəlli server, bir fayl, sənədlər, açar və dəyər. yaxşısı yox, işə uyğunu var.',
    en: 'a database keeps data, checks it and finds it again. there are many kinds: tables on a server, a single file, documents, keys and values. none is the best, but one fits your job.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'lale', right: 'kamran' },
    Props: NotebookProps,
    shots: [
      { seconds: 1.8, speaker: 'lale', text: { az: 'noxud, kamranın borcu neçədir?', en: 'noxud, how much does kamran owe us?' }, moods: { lale: 'calm', noxud: 'happy', kamran: 'calm' } },
      { seconds: 2.2, speaker: 'noxud', text: { az: 'bu dəftərdə iki, o birində beş manat.', en: 'two manat in this book, five in that one.' }, moods: { noxud: 'smug', lale: 'shocked', kamran: 'shocked' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'iki! şahidim də var: dəftər!', en: 'two! and i have a witness: the book!' }, moods: { kamran: 'smug', noxud: 'calm' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'o dəftər… çox dadlı idi.', en: 'that book… was delicious.' }, moods: { noxud: 'loving', kamran: 'crying', lale: 'shocked' } },
      { seconds: 2, speaker: 'lale', text: { az: 'bizə database lazımdır. yeyilməyəni!', en: 'we need a database. one you can’t eat!' }, moods: { lale: 'furious', noxud: 'crying', kamran: 'happy' } },
    ],
  },
  parts: [whyDatabase, relational, fileBased, noSql, choosing],
  mistakes: [
    {
      title: { az: 'bir yerə siyahı doldurmaq', en: 'squeezing a list into one place' },
      wrong: sql("SELECT guest FROM orders\nWHERE drinks = 'coffee';", ' guest\n-------', orderLists),
      right: sql("SELECT order_id FROM order_lines\nWHERE drink = 'coffee';", ' order_id\n----------\n        1', orderLines),
      why: {
        az: 'kamran qəhvə içib, amma onun sətrində `tea, coffee` yazılıb, bu isə `coffee` ilə eyni mətn deyil. cədvəldə bir yerə bir dəyər yazılır, hər içməliyə bir sətir düşür. onda sual da sadə qalır.',
        en: 'kamran did have a coffee, but the row says `tea, coffee`, and that is not the same text as `coffee`. in a table one place holds one value, and every drink gets its own row. then the question stays short.',
      },
    },
    {
      title: { az: '“NoSQL-də quruluş lazım deyil”', en: '“with NoSQL you don’t need a structure”' },
      wrong: json('{ "name": "tea", "price": 2 }\n{ "name": "coffee", "cost": 4.5 }\n{ "title": "cocoa", "price": "3.5" }'),
      right: json('{ "name": "tea", "price": 2 }\n{ "name": "coffee", "price": 4.5 }\n{ "name": "cocoa", "price": 3.5 }'),
      why: {
        az: 'quruluş yoxa çıxmır, sənin koduna köçür: qiymət `price`-dır, yoxsa `cost`? ədəddir, yoxsa mətn? eyni şeyi hər yerdə eyni adla və eyni tiplə yaz.',
        en: 'the structure does not disappear, it moves into your code: is it `price` or `cost`? a number or a text? write the same thing with the same name and the same type everywhere.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'DBMS sənin proqramınla məlumat arasında durur: yoxlayır, saxlayır, axtarır', en: 'a DBMS stands between your program and the data: it checks, keeps and searches' },
      { az: 'relational: sütunları və sətirləri olan cədvəllər, bir-birinə nömrə (`id`) ilə bağlanır', en: 'relational: tables with columns and rows, connected by a number (the `id`)' },
      { az: 'SQL dildir. PostgreSQL, MySQL, SQL Server və SQLite onu başa düşür', en: 'SQL is a language. PostgreSQL, MySQL, SQL Server and SQLite understand it' },
      { az: 'SQLite: server yoxdur, hər şey bir fayldadır, eyni anda bir nəfər yazır', en: 'SQLite: no server, everything in one file, one writer at a time' },
      { az: 'NoSQL: document, key-value, wide-column, graph', en: 'NoSQL: document, key-value, wide-column, graph' },
      { az: 'hər məlumatı bir yerdə bir dəfə yaz, bir yerə də bir dəyər', en: 'write every fact once, in one place, and one value per place' },
      { az: 'seçəndə soruş: bağlıdır? forması eynidir? neçə nəfər yazır?', en: 'to choose, ask: is it connected? the same shape? how many write?' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: 'hər işə ən uyğun database-i tap.', en: 'find the database that fits each job best.' },
    pairs: [
      [{ az: 'bağlı cədvəllər, çox adam birdən yazır', en: 'connected tables, many people write at once' }, same('PostgreSQL')],
      [{ az: 'telefondakı tətbiq, bir fayl, server yoxdur', en: 'an app on a phone, one file, no server' }, same('SQLite')],
      [{ az: 'hər malın sahələri başqadır', en: 'every product has different fields' }, same('document: MongoDB')],
      [{ az: 'açarı ver, dəyəri dərhal al', en: 'give the key, get the value at once' }, same('key-value: Redis')],
      [{ az: 'kim kimi tanıyır?', en: 'who knows whom?' }, same('graph: Neo4j')],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'PostgreSQL: relational database concepts', url: 'https://www.postgresql.org/docs/16/tutorial-concepts.html' },
    { title: 'SQLite: appropriate uses', url: 'https://www.sqlite.org/whentouse.html' },
    { title: 'SQLite: flexible typing', url: 'https://www.sqlite.org/flextypegood.html' },
    { title: 'MongoDB: what is NoSQL?', url: 'https://www.mongodb.com/resources/basics/databases/nosql-explained' },
    { title: 'MongoDB: transactions', url: 'https://www.mongodb.com/docs/manual/core/transactions/' },
    { title: 'Redis: SET', url: 'https://redis.io/docs/latest/commands/set/' },
    { title: 'Neo4j: what is a graph database', url: 'https://neo4j.com/docs/getting-started/graph-database/' },
    { title: 'Cassandra: overview', url: 'https://cassandra.apache.org/doc/latest/cassandra/architecture/overview.html' },
  ],
}
