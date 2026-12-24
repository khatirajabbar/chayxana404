import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  EmptyName, GoneTogether, MinusTwo, NamedRule, NoName, NoNumber, NoPhone, NobodyKnows, NumberTaken, OldRowBreaksIt, OrderProps,
  RealGuest, RuleRemoved, SamePhone, SkippedNumber, StillNeeded, TableAndDay, TwoColumns, TwoKamrans, TwoUnknown, UnknownGuest,
} from './pictures'

// Everything typed after the code was printed by a real run on PostgreSQL 16.
const sql = (code: string, prints: string, setup = '') => ({ language: 'sql', code, prints, setup }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const look = '\n\nSELECT * FROM guests;'
const namedGuests = 'CREATE TABLE guests (\n  name text NOT NULL,\n  phone text\n);\n'

const notNull: Part = {
  title: { az: '`NOT NULL`: bu yer boş qala bilməz', en: '`NOT NULL`: this place can’t stay empty' },
  paragraphs: [
    {
      az: 'constraint sütunun və ya cədvəlin qaydasıdır. tip “bura ədəd düşür” deyir, constraint isə daha çoxunu: “boş olmasın”, “təkrarlanmasın”, “sıfırdan böyük olsun”. qaydanı pozan sətir içəri girmir.',
      en: 'a constraint is a rule for a column or a table. the type says “a number goes here”, and a constraint says more: “not empty”, “no repeats”, “bigger than zero”. a row that breaks the rule does not get in.',
    },
    {
      az: 'niyə qaydanı C#-da yox, burada yazırıq? database-ə bir neçə proqram və insan yazır, onlardan biri yoxlamağı unuda bilər. database isə hamını yoxlayır.',
      en: 'why write the rule here and not in C#? several programs and people write into one database, and one of them can forget to check. the database checks everybody.',
    },
    {
      az: 'birinci qayda: `NOT NULL`. dəyəri mütləq bilməli olduğun hər sütuna yaz. `NULL`-un nə olduğu yadından çıxıbsa, “database və cədvəl yaratmaq” dərsinə bax.',
      en: 'the first rule is `NOT NULL`. write it on every column whose value you must know. if you forgot what a `NULL` is, look at the lesson “creating databases and tables”.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud qonaq siyahısına yazılır:', en: 'noxud signs the guest list:' },
  choices: [
    {
      label: { az: 'ad yoxdur', en: 'no name' },
      mood: 'furious',
      says: { az: 'adımı niyə yazım? məni hamı tanıyır!', en: 'why write my name? everybody knows me!' },
      example: sql(namedGuests + "INSERT INTO guests (phone)\nVALUES ('050 111');", 'ERROR:  null value in column "name" of relation "guests" violates not-null constraint\nDETAIL:  Failing row contains (null, 050 111).'),
      meaning: {
        az: '“violates” qaydanı pozur deməkdir. xəta hansı cədvəldə hansı sütunun boş qaldığını, `DETAIL` isə bütün sətri göstərir. sətir yazılmadı.',
        en: '“violates” means that a rule was broken. the error names the column and the table, and `DETAIL` shows the whole row. the row was not written.',
      },
      Picture: NoName,
    },
    {
      label: { az: 'telefon yoxdur', en: 'no phone' },
      mood: 'calm',
      says: { az: 'keçinin telefonu olur? yaz: dolma.', en: 'does a goat have a phone? write: dolma.' },
      example: sql(namedGuests + "INSERT INTO guests (name)\nVALUES ('dolma');" + look, ' name  | phone\n-------+-------\n dolma |'),
      meaning: {
        az: '`phone`-da qayda yoxdur, ona görə `NULL` ola bilər. hər sütuna `NOT NULL` yazma, amma soruş: bu boş qalsa, proqram işləyərmi?',
        en: 'there is no rule on `phone`, so it may be `NULL`. you don’t need `NOT NULL` on every column, but ask yourself: can the program work if this is missing?',
      },
      Picture: NoPhone,
    },
    {
      label: { az: 'boş mətn', en: 'an empty text' },
      mood: 'smug',
      says: { az: 'boş dırnaq yazdım. buraxdı! dahiyəm.', en: 'i wrote empty quotes. it let me in! genius.' },
      example: sql(namedGuests + "INSERT INTO guests\nVALUES ('', '050 111');" + look, ' name |  phone\n------+---------\n      | 050 111'),
      meaning: {
        az: '`\'\'` hərfsiz mətndir, amma dəyərdir, `NULL` deyil. ona görə `NOT NULL` onu tutmur. bunun qarşısını `CHECK` alır, bir az aşağıda.',
        en: '`\'\'` is a text without letters, but it is a value and not a `NULL`. so `NOT NULL` does not catch it. `CHECK` does, a bit further down.',
      },
      Picture: EmptyName,
    },
  ],
}

const guestsWithPhones = 'CREATE TABLE guests (name text, phone text UNIQUE);'

const unique: Part = {
  title: { az: '`UNIQUE`: ikinci belə dəyər olmaz', en: '`UNIQUE`: no second one like this' },
  paragraphs: [
    {
      az: '`UNIQUE` sütunda eyni dəyərin iki dəfə yazılmasına icazə vermir. e-poçt, telefon, istifadəçi adı üçün lazımdır: `phone text UNIQUE`.',
      en: '`UNIQUE` does not let the same value into a column twice. you need it for emails, phone numbers and user names: `phone text UNIQUE`.',
    },
    {
      az: 'qayda bir neçə sütuna birlikdə də aid ola bilər. onda o, sütunlardan sonra ayrıca yazılır: `UNIQUE (table_number, day)`. masa təkrarlana bilər, gün də, amma ikisi birlikdə yox.',
      en: 'the rule can also be about several columns together. then it stands on its own line after them: `UNIQUE (table_number, day)`. a table may repeat and a day may repeat, but not the two together.',
    },
    {
      az: 'sürpriz: iki `NULL` eyni sayılmır, çünki bilmədiyimiz iki şeyin eyni olduğunu deyə bilmirik. PostgreSQL-də adi halda `NULL`-lar istədiyin qədər ola bilər, SQL Server-də isə yalnız bir.',
      en: 'a surprise: two `NULL`s don’t count as equal, because we can’t say that two unknown things are the same. by default, PostgreSQL allows as many `NULL`s as you like, SQL Server only one.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran eyni olanları axtarır:', en: 'kamran is looking for doubles:' },
  choices: [
    {
      label: { az: 'eyni telefon', en: 'the same phone' },
      mood: 'shocked',
      says: { az: 'keçi mənim nömrəmi yazıb! bu, oğurluqdur!', en: 'the goat wrote my number! this is theft!' },
      example: sql("INSERT INTO guests\nVALUES ('kamran', '050 111');\nINSERT INTO guests\nVALUES ('noxud', '050 111');", 'ERROR:  duplicate key value violates unique constraint "guests_phone_key"\nDETAIL:  Key (phone)=(050 111) already exists.', guestsWithPhones),
      meaning: {
        az: 'duplicate təkrar deməkdir. kamranın sətri qaldı, noxudunku yazılmadı. `guests_phone_key` PostgreSQL-in bu qaydaya özü verdiyi addır.',
        en: 'a duplicate is a second copy. the row of kamran stayed, the one of noxud was refused. `guests_phone_key` is the name that PostgreSQL gave to this rule by itself.',
      },
      Picture: SamePhone,
    },
    {
      label: { az: 'iki `NULL`', en: 'two `NULL`s' },
      mood: 'smug',
      says: { az: 'iki naməlum nömrə. eynidir? sübut yoxdur!', en: 'two unknown numbers. the same? no proof!' },
      example: sql("INSERT INTO guests VALUES ('dolma', NULL);\nINSERT INTO guests VALUES ('xezri', NULL);" + look, ' name  | phone\n-------+-------\n dolma |\n xezri |', guestsWithPhones),
      meaning: {
        az: 'hər ikisi keçdi. telefon mütləqdirsə, iki qaydanı birlikdə yaz: `phone text NOT NULL UNIQUE`.',
        en: 'both got in. if everybody must have a phone, write both rules together: `phone text NOT NULL UNIQUE`.',
      },
      Picture: TwoUnknown,
    },
    {
      label: { az: 'masa və gün birlikdə', en: 'table and day together' },
      mood: 'furious',
      says: { az: 'bu masa, bu gün mənimdir! altında da baxmışam!', en: 'this table is mine today! i even checked under it!' },
      example: sql("CREATE TABLE bookings (\n  table_number integer,\n  day date,\n  UNIQUE (table_number, day)\n);\nINSERT INTO bookings VALUES\n  (1, '2026-03-21'),\n  (1, '2026-03-22'),\n  (2, '2026-03-21');\nINSERT INTO bookings\nVALUES (1, '2026-03-21');", 'ERROR:  duplicate key value violates unique constraint "bookings_table_number_day_key"\nDETAIL:  Key (table_number, day)=(1, 2026-03-21) already exists.'),
      meaning: {
        az: 'birinci üç sətir keçdi: 1-ci masa iki dəfə var, 21 mart da iki dəfə. dördüncü sətirdə isə həm masa, həm gün eyni oldu.',
        en: 'the first three rows got in: table 1 is there twice, and march 21 is there twice. but in the fourth row both the table and the day were the same.',
      },
      Picture: TableAndDay,
    },
  ],
}

const keyGuests = 'CREATE TABLE guests (id integer PRIMARY KEY, name text);'

const primaryKey: Part = {
  title: { az: '`PRIMARY KEY`: sətrin şəxsiyyət nömrəsi', en: '`PRIMARY KEY`: the identity number of a row' },
  paragraphs: [
    {
      az: 'primary key hər sətri dəqiq göstərən sütundur. iki qaydanı özündə birləşdirir: təkrarlanmır və boş qalmır. cədvəldə `UNIQUE` sütunlar çox ola bilər, primary key isə bir dənədir.',
      en: 'the primary key is the column that points to exactly one row. it joins two rules: no repeats, and never empty. a table can have many `UNIQUE` columns, but only one primary key.',
    },
    {
      az: 'ad primary key olmağa yaramır: iki kamran ola bilər, ad da dəyişə bilər. ona görə adətən heç bir mənası olmayan `id` götürürlər. `GENERATED ALWAYS AS IDENTITY PRIMARY KEY` yazanda nömrəni database özü verir.',
      en: 'a name is no good as a primary key: there can be two kamrans, and names can change. so people usually take an `id` that means nothing else. with `GENERATED ALWAYS AS IDENTITY PRIMARY KEY` the database gives out the numbers.',
    },
    {
      az: 'nömrələrin arasında boşluq qala bilər. `id` sətrin adıdır, sayğacı deyil: axırıncı `id` 50-dirsə, bu, 50 sətir var demək deyil.',
      en: 'there can be gaps between the numbers. an `id` is a name for the row and not a counter: if the last `id` is 50, that does not mean there are 50 rows.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo hər qonağa nömrə yazır:', en: 'samo writes a number for every guest:' },
  choices: [
    {
      label: { az: 'nömrə tutulub', en: 'the number is taken' },
      mood: 'shocked',
      says: { az: 'iki nəfər “bir nömrə”? çay kimindir?', en: 'two people called “number one”? whose tea is it?' },
      example: sql("INSERT INTO guests VALUES (1, 'kamran');\nINSERT INTO guests VALUES (1, 'dolma');", 'ERROR:  duplicate key value violates unique constraint "guests_pkey"\nDETAIL:  Key (id)=(1) already exists.', keyGuests),
      meaning: {
        az: 'adlar fərqlidir, amma `id` eynidir. dolma keçsəydi, “1 nömrəli qonaq kimdir?” sualının iki cavabı olardı. `pkey` primary key-in qısasıdır.',
        en: 'the names differ, but the `id` is the same. if dolma got in, the question “who is guest number 1?” would have two answers. `pkey` is short for primary key.',
      },
      Picture: NumberTaken,
    },
    {
      label: { az: 'nömrə yoxdur', en: 'no number' },
      mood: 'furious',
      says: { az: 'nömrəsiz stəkan verə bilmərəm!', en: 'no number, no glass!' },
      example: sql("INSERT INTO guests VALUES (NULL, 'kamran');", 'ERROR:  null value in column "id" of relation "guests" violates not-null constraint\nDETAIL:  Failing row contains (null, kamran).', keyGuests),
      meaning: {
        az: '`NOT NULL` yazmamışdıq, amma `PRIMARY KEY` onu özü ilə gətirir. ayrıca yazmaq lazım deyil.',
        en: 'we never wrote `NOT NULL`, but a `PRIMARY KEY` brings it along. there is no need to write it separately.',
      },
      Picture: NoNumber,
    },
    {
      label: { az: 'iki kamran', en: 'two kamrans' },
      mood: 'calm',
      says: { az: 'ad eynidir, nömrə başqa. problem yoxdur.', en: 'the same name, another number. no problem.' },
      example: sql("INSERT INTO guests VALUES (1, 'kamran');\nINSERT INTO guests VALUES (2, 'kamran');" + look, ' id |  name\n----+--------\n  1 | kamran\n  2 | kamran', keyGuests),
      meaning: {
        az: 'primary key yalnız `id`-yə baxır. adaşlar database üçün iki ayrı sətirdir, hansını istədiyini nömrə ilə deyirsən.',
        en: 'the primary key only looks at the `id`. to the database, these two are different rows, and you say which one you mean by its number.',
      },
      Picture: TwoKamrans,
    },
    {
      label: { az: '2 hara getdi?', en: 'where did 2 go?' },
      mood: 'smug',
      says: { az: 'noxud nömrəni götürdü, sonra fikrini dəyişdi.', en: 'noxud took a number and then changed plans.' },
      example: sql("CREATE TABLE guests (\n  id integer GENERATED ALWAYS AS IDENTITY\n    PRIMARY KEY,\n  name text NOT NULL\n);\nINSERT INTO guests (name) VALUES ('kamran');\nBEGIN;\nINSERT INTO guests (name) VALUES ('noxud');\nROLLBACK;\nINSERT INTO guests (name) VALUES ('dolma');" + look, ' id |  name\n----+--------\n  1 | kamran\n  3 | dolma'),
      meaning: {
        az: '`ROLLBACK` sətri qaytardı, amma verilmiş nömrəni yox. bu, xəta deyil: nömrələr fərqli olmalıdır, ardıcıl yox. constraint-in rədd etdiyi `INSERT` də nömrəni aparır.',
        en: '`ROLLBACK` took the row back, but not the number that was given out. this is not a bug: the numbers have to be different, not without gaps. an `INSERT` that a constraint refuses uses up its number too.',
      },
      Picture: SkippedNumber,
    },
  ],
}

const twoTables = `CREATE TABLE guests (id integer PRIMARY KEY, name text);
INSERT INTO guests VALUES (1, 'kamran'), (2, 'dolma');
CREATE TABLE orders (id integer PRIMARY KEY, guest_id integer REFERENCES guests (id), drink text);
INSERT INTO orders VALUES (1, 1, 'tea');`

const foreignKey: Part = {
  title: { az: '`FOREIGN KEY`: iki cədvəl arasında bağ', en: '`FOREIGN KEY`: the tie between two tables' },
  paragraphs: [
    {
      az: 'sifarişdəki `guest_id` hansı qonağa aiddir? foreign key həmin nömrənin o biri cədvəldə doğrudan olmasını tələb edir. sütunun yanında `REFERENCES guests (id)` yazılır.',
      en: 'which guest does the `guest_id` of an order belong to? a foreign key demands that this number really exists in the other table. you write `REFERENCES guests (id)` next to the column.',
    },
    {
      az: 'qayda iki tərəfə işləyir: olmayan qonağa sifariş yazılmır, sifarişi olan qonaq da silinmir. göstərilən cədvəl (`guests`) əvvəl yaradılmalıdır, göstərilən sütun isə primary key və ya `UNIQUE` olmalıdır.',
      en: 'the rule works both ways: you can’t write an order for a guest who does not exist, and you can’t delete a guest who has orders. the table you point to (`guests`) has to be created first, and the column you point to must be a primary key or `UNIQUE`.',
    },
    {
      az: 'silməni başqa cür də qurmaq olar: `ON DELETE CASCADE` bağlı sətirləri də silir, `ON DELETE SET NULL` isə onlarda nömrənin yerini boşaldır. foreign key özü `NULL` ola bilər: “qonaq məlum deyil”.',
      en: 'you can choose another way for deleting: `ON DELETE CASCADE` deletes the connected rows as well, and `ON DELETE SET NULL` empties the number in them. a foreign key itself may be `NULL`: “guest unknown”.',
    },
    {
      az: 'ehtiyatlı ol: `DROP TABLE guests` rədd edilir, `DROP TABLE guests CASCADE` isə foreign key-i də silir. sifarişlər qalır, amma onları daha heç nə qorumur.',
      en: 'be careful: `DROP TABLE guests` is refused, but `DROP TABLE guests CASCADE` removes the foreign key as well. the orders stay, but nothing protects them anymore.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə sifarişləri qonaqlara bağlayır. 1 kamran, 2 dolmadır:', en: 'lalə ties orders to guests. 1 is kamran, 2 is dolma:' },
  choices: [
    {
      label: { az: '1-ci qonağa çay', en: 'tea for guest 1' },
      mood: 'happy',
      says: { az: 'kamrana çay! hesabı da onundur.', en: 'tea for kamran! and the bill is kamran’s too.' },
      example: sql("CREATE TABLE guests (\n  id integer PRIMARY KEY,\n  name text\n);\nCREATE TABLE orders (\n  id integer PRIMARY KEY,\n  guest_id integer REFERENCES guests (id),\n  drink text\n);\nINSERT INTO guests VALUES (1, 'kamran');\nINSERT INTO orders VALUES (1, 1, 'tea');\n\nSELECT * FROM orders;", ' id | guest_id | drink\n----+----------+-------\n  1 |        1 | tea'),
      meaning: {
        az: 'PostgreSQL `guests`-də `id`-si 1 olan sətri tapdı və sifarişi buraxdı. `orders` cədvəli `guests`-ə söykənir, ona görə ondan sonra yaradılır.',
        en: 'PostgreSQL found the row with `id` 1 in `guests` and let the order in. `orders` leans on `guests`, so it is created after it.',
      },
      Picture: RealGuest,
    },
    {
      label: { az: '9-cu qonağa kakao', en: 'cocoa for guest 9' },
      mood: 'shocked',
      says: { az: 'doqquz kimdir? kakao soyuyur!', en: 'who is nine? the cocoa is getting cold!' },
      example: sql("INSERT INTO orders VALUES (2, 9, 'cocoa');", 'ERROR:  insert or update on table "orders" violates foreign key constraint "orders_guest_id_fkey"\nDETAIL:  Key (guest_id)=(9) is not present in table "guests".', twoTables),
      meaning: {
        az: '`DETAIL` hər şeyi deyir: `guests`-də 9 yoxdur. foreign key olmasaydı, sahibsiz sifariş yazılardı və bunu heç kim bilməzdi.',
        en: '`DETAIL` says it all: there is no 9 in `guests`. without the foreign key we would have an order that belongs to nobody, and no one would know.',
      },
      Picture: UnknownGuest,
    },
    {
      label: { az: 'kamranı sil', en: 'delete kamran' },
      mood: 'furious',
      says: { az: 'hesabı ödəməyib, siyahıdan çıxır?! yox!', en: 'leaving the list without paying?! no way!' },
      example: sql('DELETE FROM guests WHERE id = 1;', 'ERROR:  update or delete on table "guests" violates foreign key constraint "orders_guest_id_fkey" on table "orders"\nDETAIL:  Key (id)=(1) is still referenced from table "orders".', twoTables),
      meaning: {
        az: '`DELETE FROM guests WHERE id = 1` “1 nömrəli qonağın sətrini sil” deməkdir. onun sifarişi var, ona görə database icazə vermədi. bir şey yazmasan, qayda belədir.',
        en: '`DELETE FROM guests WHERE id = 1` means “delete the row of guest number 1”. there is an order with that number, so the database refused. this is what you get if you don’t ask for anything else.',
      },
      Picture: StillNeeded,
    },
    {
      label: same('`ON DELETE CASCADE`'),
      mood: 'crying',
      says: { az: 'bir qonağı sildim, sifarişləri də getdi…', en: 'i deleted one guest, and the orders left too…' },
      example: sql("CREATE TABLE orders (\n  id integer PRIMARY KEY,\n  guest_id integer\n    REFERENCES guests (id) ON DELETE CASCADE,\n  drink text\n);\nINSERT INTO orders VALUES\n  (1, 1, 'tea'), (2, 1, 'jam'), (3, 2, 'cocoa');\nDELETE FROM guests WHERE id = 1;\n\nSELECT * FROM orders;", ' id | guest_id | drink\n----+----------+-------\n  3 |        2 | cocoa', "CREATE TABLE guests (id integer PRIMARY KEY, name text);\nINSERT INTO guests VALUES (1, 'kamran'), (2, 'dolma');"),
      meaning: {
        az: 'diqqət: bir sətir sildik, üçü getdi. hesabat üçün lazım olan sifarişlərdə bunu yazma. onsuz mənası olmayan şeylərə uyğundur, məsələn, silinən məqalənin şərhlərinə.',
        en: 'careful: we deleted one row, and three are gone. don’t use it for orders that somebody needs for the books. it fits things that mean nothing on their own, like the comments under a deleted article.',
      },
      Picture: GoneTogether,
    },
  ],
}

const checkedOrders = 'CREATE TABLE orders (\n  drink text,\n  glasses integer CHECK (glasses > 0)\n);\n'

const check: Part = {
  title: { az: '`CHECK`: öz qaydanı yaz', en: '`CHECK`: write your own rule' },
  paragraphs: [
    {
      az: '`CHECK` mötərizədəki şərti hər yeni sətir üçün hesablayır. cavab `false`-dursa, sətir girmir: `CHECK (glasses > 0)`. şərt bir neçə sütunu da müqayisə edə bilər, onda sonda ayrıca yazılır.',
      en: '`CHECK` works out the condition in its brackets for every new row. if the answer is `false`, the row does not get in: `CHECK (glasses > 0)`. the condition can also compare several columns, then it goes on a line of its own.',
    },
    {
      az: 'tələ budur: `NULL` keçir. `NULL > 0` sualının cavabı “bilmirik”dir, `false` deyil, `CHECK` isə yalnız `false`-u buraxmır. dəyər mütləqdirsə, `NOT NULL` da yaz.',
      en: 'here is the trap: a `NULL` gets through. the answer to `NULL > 0` is “we don’t know”, not `false`, and `CHECK` only stops a `false`. if there must be a value, write `NOT NULL` as well.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz sifarişin mənasını yoxlayır:', en: 'nərgiz checks if an order makes sense:' },
  choices: [
    {
      label: { az: 'mənfi iki çay', en: 'minus two teas' },
      mood: 'furious',
      says: { az: 'mənfi iki stəkanı kim yuyacaq?!', en: 'and who washes minus two glasses?!' },
      example: sql(checkedOrders + "INSERT INTO orders VALUES ('tea', -2);", 'ERROR:  new row for relation "orders" violates check constraint "orders_glasses_check"\nDETAIL:  Failing row contains (tea, -2).'),
      meaning: {
        az: '-2 düzgün `integer`-dir, tip onu buraxardı. `-2 > 0` isə `false`-dur, ona görə `CHECK` dayandırdı.',
        en: '-2 is a perfectly good `integer`, so the type would let it in. but `-2 > 0` is `false`, and the `CHECK` stopped it.',
      },
      Picture: MinusTwo,
    },
    {
      label: { az: '`NULL` stəkan', en: '`NULL` glasses' },
      mood: 'shocked',
      says: { az: 'neçə stəkan? bilinmir. və bu, keçdi?!', en: 'how many glasses? unknown. and it got in?!' },
      example: sql(checkedOrders + "INSERT INTO orders VALUES ('tea', NULL);\n\nSELECT * FROM orders;", ' drink | glasses\n-------+---------\n tea   |'),
      meaning: {
        az: '`NULL > 0` nə doğrudur, nə də yalan, ona görə `CHECK` susdu. düzgün yazılış: `glasses integer NOT NULL CHECK (glasses > 0)`.',
        en: '`NULL > 0` is neither true nor false, so the `CHECK` kept quiet. the full rule is `glasses integer NOT NULL CHECK (glasses > 0)`.',
      },
      Picture: NobodyKnows,
    },
    {
      label: { az: 'iki sütunu müqayisə et', en: 'compare two columns' },
      mood: 'smug',
      says: { az: 'endirim: 4 yerinə 5. çox ağıllı.', en: 'on sale: 5 instead of 4. very clever.' },
      example: sql('CREATE TABLE sales (\n  price integer,\n  sale_price integer,\n  CHECK (sale_price < price)\n);\nINSERT INTO sales VALUES (4, 5);', 'ERROR:  new row for relation "sales" violates check constraint "sales_check"\nDETAIL:  Failing row contains (4, 5).'),
      meaning: {
        az: 'hər qiymət ayrılıqda normaldır, birlikdə isə mənasızdır. `CHECK` eyni sətrin sütunlarını görür. başqa sətirlərə və cədvəllərə baxmaq onun işi deyil.',
        en: 'each price is fine on its own, but together they make no sense. a `CHECK` sees the columns of the same row. looking at other rows or tables is not its job.',
      },
      Picture: TwoColumns,
    },
  ],
}

const freeWater = "CREATE TABLE drinks (id integer PRIMARY KEY, name text, price numeric(5, 2));\nINSERT INTO drinks VALUES (1, 'tea', 2), (2, 'water', 0);"
const notNegative = 'ALTER TABLE drinks\nADD CONSTRAINT price_not_negative\nCHECK (price >= 0);\n'

const later: Part = {
  title: { az: 'hazır cədvələ qayda əlavə etmək', en: 'adding a rule to a table that exists' },
  paragraphs: [
    {
      az: 'qayda yadına sonradan düşübsə, `ALTER TABLE ... ADD CONSTRAINT` kömək edir. ondan sonra qaydanın adını, axırda özünü yazırsan. ad xətada görünür, ona görə aydın ad seç.',
      en: 'if you think of a rule later, `ALTER TABLE ... ADD CONSTRAINT` helps. after it comes the name of the rule, and then the rule itself. the name shows up in the errors, so choose a clear one.',
    },
    {
      az: 'PostgreSQL əvvəl köhnə sətirləri yoxlayır: biri qaydanı pozursa, qayda əlavə olunmur. əvvəl məlumatı düzəldirsən, sonra qaydanı qoyursan.',
      en: 'PostgreSQL checks the old rows first: if one of them breaks the rule, the rule is not added. you correct the data first and add the rule after that.',
    },
    {
      az: '`DROP CONSTRAINT` qaydanı götürür, sətirlərə dəymir. `NOT NULL` üçün isə `ALTER COLUMN name SET NOT NULL` yazılır.',
      en: '`DROP CONSTRAINT` removes a rule and leaves the rows alone. for `NOT NULL`, `ALTER COLUMN name SET NOT NULL` is the command.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri menyuya qayda asır. su pulsuzdur, 0 manat:', en: 'xəzri puts up a rule for the menu. water is free, 0 manat:' },
  choices: [
    {
      label: same('`price > 0`'),
      mood: 'shocked',
      says: { az: 'su etiraz edir! o, sıfır manatdır!', en: 'the water objects! it costs zero!' },
      example: sql('ALTER TABLE drinks\nADD CONSTRAINT price_is_real\nCHECK (price > 0);', 'ERROR:  check constraint "price_is_real" of relation "drinks" is violated by some row', freeWater),
      meaning: {
        az: '“violated by some row”: hansısa sətir qaydaya uymur. bu, sudur: `0 > 0` isə `false`-dur. qayda əlavə olunmadı, cədvəl əvvəlki kimi qaldı.',
        en: '“violated by some row”: one of the rows does not fit. it is the water, because `0 > 0` is `false`. the rule was not added, and the table is as it was.',
      },
      Picture: OldRowBreaksIt,
    },
    {
      label: same('`price >= 0`'),
      mood: 'happy',
      says: { az: 'su razıdır. mənfi kakao isə uçdu!', en: 'the water agrees. the minus cocoa flew off!' },
      example: sql(notNegative + "INSERT INTO drinks VALUES (3, 'cocoa', -3);", 'ERROR:  new row for relation "drinks" violates check constraint "price_not_negative"\nDETAIL:  Failing row contains (3, cocoa, -3.00).', freeWater),
      meaning: {
        az: 'köhnə sətirlər uyğun gəldi, qayda qəbul olundu və dərhal işə düşdü. xətada bizim verdiyimiz ad var, səbəbi oxuyan kimi başa düşürsən.',
        en: 'the old rows fit, the rule was accepted and got to work at once. the error shows the name we chose, so you understand the reason as you read it.',
      },
      Picture: NamedRule,
    },
    {
      label: same('`DROP CONSTRAINT`'),
      mood: 'smug',
      says: { az: 'qaydanı üfürdüm. indi kakao sənə pul verir!', en: 'blew the rule away. now cocoa pays you!' },
      example: sql(notNegative + "ALTER TABLE drinks\nDROP CONSTRAINT price_not_negative;\nINSERT INTO drinks VALUES (3, 'cocoa', -3);\n\nSELECT * FROM drinks;", ' id | name  | price\n----+-------+-------\n  1 | tea   |  2.00\n  2 | water |  0.00\n  3 | cocoa | -3.00', freeWater),
      meaning: {
        az: 'qayda gedən kimi -3 içəri girdi. mane olan qaydanı silməzdən əvvəl soruş: o, səni nədən qoruyurdu?',
        en: 'as soon as the rule was gone, the -3 got in. before you remove a rule that is in your way, ask what it was protecting you from.',
      },
      Picture: RuleRemoved,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'empty-title', idea: 'not-null',
    question: { az: '`INSERT`-dən sonra nə olacaq?', en: 'what happens at the `INSERT`?' },
    example: sql("CREATE TABLE books (\n  title text NOT NULL,\n  pages integer\n);\nINSERT INTO books VALUES ('', NULL);\n\nSELECT * FROM books;", ' title | pages\n-------+-------\n       |'),
    options: [
      { az: 'sətir yazılacaq', en: 'the row gets in' },
      { az: 'xəta: `title` boşdur', en: 'an error because of `title`' },
      { az: 'xəta: `pages` boşdur', en: 'an error because of `pages`' },
      { az: 'xəta: hər ikisi boşdur', en: 'an error because of both' },
    ],
    explanation: {
      az: '`\'\'` hərfsiz, amma yazılmış mətndir, `NOT NULL` onu buraxır. `pages`-də isə qayda yoxdur, `NULL` ola bilər.',
      en: '`\'\'` has no letters, but it is a value, so `NOT NULL` lets it in. and `pages` has no rule, it may be `NULL`.',
    },
  },
  {
    kind: 'choice', id: 'emails-missing', idea: 'unique',
    question: { az: 'PostgreSQL-də cədvəldə neçə sətir olacaq?', en: 'how many rows will be in the table, in PostgreSQL?' },
    example: sql("CREATE TABLE members (\n  name text,\n  email text UNIQUE\n);\nINSERT INTO members VALUES ('samo', NULL);\nINSERT INTO members VALUES ('lale', NULL);\n\nSELECT name FROM members;", ' name\n------\n samo\n lale'),
    options: [
      same('2'),
      { az: '1, ikinci `NULL` təkrar sayılır', en: '1, the other `NULL` counts as a repeat' },
      { az: '0, `UNIQUE` sütun boş ola bilməz', en: '0, a `UNIQUE` column can’t be empty' },
    ],
    explanation: {
      az: 'iki `NULL` bir-birinə bərabər sayılmır, ona görə təkrar da yoxdur. boş qalmağı qadağan edən `NOT NULL`-dur, `UNIQUE` deyil.',
      en: 'two `NULL`s don’t count as equal, so nothing is repeated. the rule that forbids empty places is `NOT NULL`, not `UNIQUE`.',
    },
  },
  {
    kind: 'choice', id: 'cloves-shelf', idea: 'foreign-key',
    question: { az: '`jars`-a əlavə olunan sətirlərdən hansı xəta verəcək?', en: 'which of the rows for `jars` gives an error?' },
    example: sql("CREATE TABLE shelves (id integer PRIMARY KEY);\nCREATE TABLE jars (\n  name text,\n  shelf_id integer REFERENCES shelves (id)\n);\nINSERT INTO shelves VALUES (10), (20);\nINSERT INTO jars VALUES ('sugar', 10);\nINSERT INTO jars VALUES ('salt', 10);\nINSERT INTO jars VALUES ('mint', NULL);\nINSERT INTO jars VALUES ('cloves', 2);", 'ERROR:  insert or update on table "jars" violates foreign key constraint "jars_shelf_id_fkey"\nDETAIL:  Key (shelf_id)=(2) is not present in table "shelves".'),
    options: [
      { az: '`cloves`: 2 nömrəli rəf yoxdur', en: '`cloves`: there is no shelf number 2' },
      { az: '`salt`: 10-cu rəf artıq tutulub', en: '`salt`: shelf 10 is already taken' },
      { az: '`mint`: `NULL` nömrə ola bilməz', en: '`mint`: `NULL` can’t be a number' },
      { az: 'heç biri, hamısı `integer`-dir', en: 'none, they are all `integer`s' },
    ],
    explanation: {
      az: 'rəflərin nömrəsi 10 və 20-dir. 2 ədədi rəflərin sayıdır, nömrəsi deyil. bir rəfdə çox banka dura bilər, foreign key `NULL` da ola bilər.',
      en: 'the shelves have the numbers 10 and 20. there are 2 shelves, but none is called 2. many jars may share a shelf, and a foreign key may be `NULL`.',
    },
  },
  {
    kind: 'choice', id: 'mimi-age', idea: 'check',
    question: { az: '`mimi` cədvələ düşəcəkmi?', en: 'does `mimi` get into the table?' },
    example: sql("CREATE TABLE players (\n  name text,\n  age integer CHECK (age >= 7)\n);\nINSERT INTO players VALUES ('mimi', NULL);\n\nSELECT name FROM players;", ' name\n------\n mimi'),
    options: [
      { az: 'hə, `CHECK` yalnız `false`-u buraxmır', en: 'yes, `CHECK` only stops a `false`' },
      { az: 'yox, `NULL` 0 sayılır və 7-dən kiçikdir', en: 'no, `NULL` counts as 0, which is below 7' },
      { az: 'yox, `CHECK` boş yerə icazə vermir', en: 'no, `CHECK` does not allow empty places' },
      { az: 'hə, amma yaşı 7 yazılacaq', en: 'yes, but with 7 as the age' },
    ],
    explanation: {
      az: '`NULL >= 7` sualının cavabı `NULL`-dur, yəni “bilmirik”. bu sətri buraxmamaq üçün `NOT NULL` da lazım idi.',
      en: 'the answer to `NULL >= 7` is `NULL`, so “we don’t know”. to stop this row, we would need `NOT NULL` as well.',
    },
  },
  {
    kind: 'choice', id: 'key-or-unique', idea: 'primary-key',
    question: { az: '`users` cədvəlində `id`, `email` və `phone` var, heç biri təkrarlanmamalıdır. necə yazırsan?', en: 'the table `users` has an `id`, an `email` and a `phone`, and none of them may repeat. what do you write?' },
    options: [
      { az: '`id`-yə `PRIMARY KEY`, qalan ikisinə `UNIQUE`', en: '`PRIMARY KEY` on `id`, and `UNIQUE` on the other two' },
      { az: 'üçünün hər birinə `PRIMARY KEY`', en: '`PRIMARY KEY` on each of the three' },
      { az: '`id`-yə `UNIQUE`, qalan ikisinə `PRIMARY KEY`', en: '`UNIQUE` on `id`, and `PRIMARY KEY` on the other two' },
      { az: 'üçünün hər birinə `NOT NULL`', en: '`NOT NULL` on each of the three' },
    ],
    explanation: {
      az: 'cədvəldə yalnız bir primary key ola bilər, `UNIQUE` isə neçə dənə istəsən. `NOT NULL` təkrara mane olmur.',
      en: 'a table can only have one primary key, but as many `UNIQUE` rules as you like. `NOT NULL` does not stop repeats.',
    },
  },
  {
    kind: 'choice', id: 'owner-five', idea: 'foreign-key',
    question: { az: '`DELETE` nə edəcək?', en: 'what does the `DELETE` do?' },
    example: sql("CREATE TABLE owners (id integer PRIMARY KEY);\nCREATE TABLE cats (\n  name text,\n  owner_id integer REFERENCES owners (id)\n);\nINSERT INTO owners VALUES (5);\nINSERT INTO cats VALUES ('pasha', 5);\n\nDELETE FROM owners WHERE id = 5;", 'ERROR:  update or delete on table "owners" violates foreign key constraint "cats_owner_id_fkey" on table "cats"\nDETAIL:  Key (id)=(5) is still referenced from table "cats".'),
    options: [
      { az: 'xəta verəcək, sahib də, pişik də qalacaq', en: 'it gives an error, and owner and cat both stay' },
      { az: 'sahibi siləcək, pişik 5 nömrəsi ilə qalacaq', en: 'it deletes the owner, the cat keeps the number 5' },
      { az: 'sahibi də, pişiyi də siləcək', en: 'it deletes both the owner and the cat' },
      { az: 'sahibi siləcək, pişikdə `NULL` qalacaq', en: 'it deletes the owner, the cat gets a `NULL`' },
    ],
    explanation: {
      az: 'əlavə heç nə yazılmayıbsa, hələ lazım olan sətir silinmir. pişiyin də silinməsi üçün `ON DELETE CASCADE`, `NULL` üçün `ON DELETE SET NULL` yazılmalı idi.',
      en: 'if nothing else is written, a row that is still needed can’t be deleted. to delete the cat too, you would need `ON DELETE CASCADE`, and for the `NULL`, `ON DELETE SET NULL`.',
    },
  },
  {
    kind: 'choice', id: 'room-and-hour', idea: 'unique',
    question: { az: 'cədvəldə `UNIQUE (room, hour)` var, içində isə (1, 9) və (2, 10). hansı sətir girə bilməz?', en: 'a table has the rule `UNIQUE (room, hour)` and holds (1, 9) and (2, 10). which row can’t get in?' },
    options: [same('(1, 9)'), same('(1, 10)'), same('(2, 9)'), { az: 'üçü də girə bilməz', en: 'none of these three can' }],
    explanation: {
      az: 'qayda cütə baxır. 1-ci otaq və saat 10 ayrı-ayrılıqda var, amma (1, 10) cütü hələ yoxdur.',
      en: 'the rule looks at the pair. room 1 is there and hour 10 is there, but the pair (1, 10) is not.',
    },
  },
  {
    kind: 'choice', id: 'cup-size-rule', idea: 'later',
    question: { az: '`ALTER TABLE` nə edəcək?', en: 'what does the `ALTER TABLE` do?' },
    example: sql('CREATE TABLE cups (size integer);\nINSERT INTO cups VALUES (200), (-1);\n\nALTER TABLE cups\nADD CONSTRAINT size_positive CHECK (size > 0);', 'ERROR:  check constraint "size_positive" of relation "cups" is violated by some row'),
    options: [
      { az: 'xəta verəcək, qayda əlavə olunmayacaq', en: 'it gives an error, and the rule is not added' },
      { az: 'qaydanı əlavə edəcək, -1 olan sətri siləcək', en: 'it adds the rule and deletes the row with -1' },
      { az: 'qaydanı əlavə edəcək, -1 olduğu kimi qalacaq', en: 'it adds the rule, and the -1 stays as it is' },
      { az: 'qaydanı əlavə edəcək, -1 əvəzinə `NULL` yazacaq', en: 'it adds the rule and turns the -1 into `NULL`' },
    ],
    explanation: {
      az: 'PostgreSQL əvvəl köhnə sətirləri yoxlayır. onları özü düzəltmir və silmir, bu, sənin işindir.',
      en: 'PostgreSQL checks the old rows first. it does not correct or delete them for you, that is your job.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-primary', idea: 'primary-key',
    question: { az: 'primary key nədir?', en: 'what is a primary key?' },
    options: [
      { az: 'sətri dəqiq göstərən, təkrarlanmayan və boş qalmayan sütun', en: 'the column that points to one exact row, with no repeats and no empty places' },
      { az: 'cədvəldə birinci yazılan və həmişə mətn olan sütun', en: 'the column that is written first in a table and always holds a text' },
      { az: 'başqa cədvəldəki sətri göstərən və təkrarlana bilən sütun', en: 'the column that points to a row in another table and may repeat' },
    ],
    explanation: { az: 'başqa cədvəli göstərən foreign key-dir. primary key bir neçə sütundan da ibarət ola bilər.', en: 'the one that points to another table is a foreign key. by the way, a primary key can also be made of several columns.' },
  },
  {
    kind: 'choice', id: 'k-foreign', idea: 'foreign-key',
    question: { az: 'foreign key səni nədən qoruyur?', en: 'what does a foreign key protect you from?' },
    options: [
      { az: 'olmayan sətri göstərən nömrədən', en: 'from a number that points to a row that does not exist' },
      { az: 'eyni nömrənin iki sifarişdə yazılmasından', en: 'from the same number standing in two orders' },
      { az: 'başqa istifadəçilərin cədvələ baxmasından', en: 'from other users who look at your table' },
    ],
    explanation: { az: 'bir qonağın çox sifarişi ola bilər, nömrə təkrarlanır. əsas odur ki, o qonaq doğrudan var.', en: 'one guest can have many orders, so the number may repeat. what matters is that the guest really exists.' },
  },
  {
    kind: 'choice', id: 'k-why-in-database', idea: 'not-null',
    question: { az: 'C# proqramı dəyərləri onsuz da yoxlayır. constraint niyə lazımdır?', en: 'the C# program checks the values anyway. why do you need constraints?' },
    options: [
      { az: 'database-ə başqaları da yazır, qayda hamı üçün işləyir', en: 'others write into the database too, and the rule works for everybody' },
      { az: 'C#-da ədədlərin müqayisəsi yavaş olur, ona görə vaxt itir', en: 'comparing numbers in C# is slow, and it costs you time' },
      { az: 'constraint səhv dəyəri düzgün dəyərlə özü əvəz edir', en: 'a constraint replaces a wrong value with a right one by itself' },
    ],
    explanation: { az: 'constraint heç nəyi düzəltmir, yalnız buraxmır. proqramdakı yoxlama istifadəçiyə aydın mesaj vermək üçündür, ona görə ikisi də lazımdır.', en: 'a constraint corrects nothing, it only refuses. the check in your program is there to give the user a clear message, so you want both.' },
  },
  {
    kind: 'choice', id: 'k-cascade', idea: 'foreign-key',
    question: { az: '`ON DELETE CASCADE` nə vaxt təhlükəlidir?', en: 'when is `ON DELETE CASCADE` dangerous?' },
    options: [
      { az: 'bağlı sətirlər özləri də lazım olanda, məsələn sifarişlər', en: 'when the connected rows are needed for themselves, like orders' },
      { az: 'bağlı cədvəldə heç bir sətir olmayanda', en: 'when there are no rows at all in the connected table' },
      { az: 'silinən sətrin `id`-si 1-dən böyük olanda', en: 'when the `id` of the deleted row is bigger than 1' },
    ],
    explanation: { az: 'bir sətri silirsən, ona bağlı hər şey də soruşulmadan gedir.', en: 'you delete a single row, and everything tied to it goes too, without a question.' },
  },
]

const twoSteps = (line: string) => `CREATE TABLE guests (id integer PRIMARY KEY);\nCREATE TABLE orders (\n  id integer PRIMARY KEY,\n  guest_id integer${line}\n);\nINSERT INTO orders VALUES (1, 99);`

const ordersFor = (second: string) =>
  `CREATE TABLE guests (\n  id integer PRIMARY KEY,\n  name text NOT NULL\n);\nCREATE TABLE orders (\n  id integer PRIMARY KEY,\n  guest_id integer REFERENCES guests (id),\n  glasses integer CHECK (glasses > 0)\n);\nINSERT INTO guests VALUES (1, 'dolma');\nINSERT INTO guests VALUES (2, 'dolma');\nINSERT INTO orders VALUES (1, 2, 4);\nINSERT INTO orders VALUES (2, ${second});\nINSERT INTO orders VALUES (3, NULL, 2);`

export const lesson: Lesson = {
  mainIdea: {
    az: 'constraint cədvəlin qapısındakı qaydadır: boş, təkrar, sahibsiz və ya mənasız sətri içəri buraxmır, kim yazır-yazsın.',
    en: 'a constraint is a rule at the door of a table: it keeps out rows that are empty, repeated, tied to nothing or make no sense, whoever writes them.',
  },
  opening: {
    cast: { left: 'kamran', behind: 'nergiz', right: 'xezri' },
    Props: OrderProps,
    shots: [
      { seconds: 1.8, speaker: 'nergiz', text: { az: 'bu nə sifarişdir? mənfi üç çay?', en: 'what is this order? minus three teas?' }, moods: { nergiz: 'shocked', xezri: 'smug' } },
      { seconds: 1.8, speaker: 'xezri', text: { az: 'üçünü içməyib geri verirəm!', en: 'i’m giving three back!' }, moods: { xezri: 'happy', nergiz: 'furious' } },
      { seconds: 1.8, speaker: 'nergiz', text: { az: '99 nömrəli qonaq kimdir?', en: 'and who is guest number 99?' }, moods: { nergiz: 'calm', kamran: 'shocked' } },
      { seconds: 1.9, speaker: 'kamran', text: { az: 'elə qonaq yoxdur. hamını izləyirəm.', en: 'no such guest. i follow everybody.' }, moods: { kamran: 'smug', xezri: 'shocked' } },
      { seconds: 1.7, speaker: 'xezri', text: { az: 'əla! onda hesabı o ödəsin!', en: 'great! then 99 can pay the bill!' }, moods: { xezri: 'loving', nergiz: 'furious', kamran: 'shocked' } },
      { seconds: 2, speaker: 'nergiz', text: { az: 'bəsdir! qapıya qayda yazıram!', en: 'enough! i’m putting rules on the door!' }, moods: { nergiz: 'furious', xezri: 'crying', kamran: 'happy' } },
    ],
  },
  parts: [notNull, unique, primaryKey, foreignKey, check, later],
  mistakes: [
    {
      title: { az: 'nömrəni yazıb `REFERENCES`-i unutmaq', en: 'writing the number but forgetting `REFERENCES`' },
      wrong: sql(twoSteps('') + '\n\nSELECT * FROM orders;', ' id | guest_id\n----+----------\n  1 |       99'),
      right: sql(twoSteps(' REFERENCES guests (id)'), 'ERROR:  insert or update on table "orders" violates foreign key constraint "orders_guest_id_fkey"\nDETAIL:  Key (guest_id)=(99) is not present in table "guests".'),
      why: {
        az: '`guest_id` adı database üçün heç nə demir, o, adi ədəddir. bağı quran `REFERENCES`-dir. burada xəta istədiyimiz şeydir: 99 nömrəli qonaq yoxdur.',
        en: 'the name `guest_id` says nothing to the database, to it this is just a number. what makes the tie is `REFERENCES`. here the error is what we want: there is no guest 99.',
      },
    },
    {
      title: { az: '`REFERENCES` yazılan cədvəli birinci yaratmaq', en: 'creating the pointing table first' },
      wrong: sql('CREATE TABLE orders (\n  id integer PRIMARY KEY,\n  guest_id integer REFERENCES guests (id)\n);\nCREATE TABLE guests (id integer PRIMARY KEY);', 'ERROR:  relation "guests" does not exist'),
      right: sql('CREATE TABLE guests (id integer PRIMARY KEY);\nCREATE TABLE orders (\n  id integer PRIMARY KEY,\n  guest_id integer REFERENCES guests (id)\n);', ''),
      why: {
        az: 'hələ olmayan cədvəlin sütununu göstərmək olmur. əvvəl göstərilən (`guests`), sonra göstərən (`orders`). sətirləri də bu sıra ilə əlavə edirsən.',
        en: 'you can’t point to a column of a table that is not there yet. first the one you point to (`guests`), then the one that points (`orders`). the rows are added in the same order.',
      },
    },
    {
      title: { az: 'boş mətnin qabağını `NOT NULL` ilə almaq', en: 'trying to stop an empty text with `NOT NULL`' },
      wrong: sql("CREATE TABLE guests (name text NOT NULL);\nINSERT INTO guests VALUES ('');", ''),
      right: sql("CREATE TABLE guests (\n  name text NOT NULL CHECK (name <> '')\n);\nINSERT INTO guests VALUES ('');", 'ERROR:  new row for relation "guests" violates check constraint "guests_name_check"\nDETAIL:  Failing row contains ().'),
      why: {
        az: '`<>` SQL-də “bərabər deyil” deməkdir, C#-dakı `!=` kimi. birinci cədvəl adsız qonağı səssizcə qəbul etdi, ikincisi isə buraxmadı.',
        en: 'in SQL, `<>` means “not equal”, like `!=` in C#. the first table silently accepted a guest without a name, the other one stopped it.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`NOT NULL`: boş olmaz, amma `\'\'` keçir', en: '`NOT NULL`: never empty, but `\'\'` gets through' },
      { az: '`UNIQUE`: təkrarlanmaz, amma PostgreSQL-də çoxlu `NULL` keçir', en: '`UNIQUE`: no repeats, but in PostgreSQL many `NULL`s get through' },
      { az: '`PRIMARY KEY`: təkrarlanmır, boş qalmır, cədvəldə bir dənədir', en: '`PRIMARY KEY`: no repeats, never empty, one per table' },
      { az: '`REFERENCES guests (id)`: nömrə o biri cədvəldə doğrudan olmalıdır', en: '`REFERENCES guests (id)`: the number must really exist in the other table' },
      { az: 'sifarişi olan qonaq silinmir. `ON DELETE CASCADE` sifarişləri də silir, diqqətli ol', en: 'a guest with orders can’t be deleted. `ON DELETE CASCADE` deletes the orders too, so be careful' },
      { az: '`CHECK (glasses > 0)`: öz qaydan. yalnız `false`-u buraxmır, `NULL` keçir', en: '`CHECK (glasses > 0)`: your own rule. it only stops a `false`, a `NULL` gets through' },
      { az: 'sonradan: `ALTER TABLE ... ADD CONSTRAINT name ...`, köhnə sətirlər də uymalıdır', en: 'later: `ALTER TABLE ... ADD CONSTRAINT name ...`, and the old rows have to fit too' },
    ],
    example: sql('CREATE TABLE guests (\n  id integer GENERATED ALWAYS AS IDENTITY\n    PRIMARY KEY,\n  name text NOT NULL,\n  phone text UNIQUE\n);\nCREATE TABLE orders (\n  id integer GENERATED ALWAYS AS IDENTITY\n    PRIMARY KEY,\n  guest_id integer REFERENCES guests (id),\n  glasses integer NOT NULL CHECK (glasses > 0)\n);', ''),
  },
  game: {
    kind: 'bug',
    task: { az: 'database bir sətri qəbul etmir. hansını? sütunların sırasına və qaydalara bax.', en: 'the database refuses one of these lines. which one? look at the order of the columns and at the rules.' },
    example: sql(ordersFor('4, 1'), 'ERROR:  insert or update on table "orders" violates foreign key constraint "orders_guest_id_fkey"\nDETAIL:  Key (guest_id)=(4) is not present in table "guests".'),
    bugLine: 13,
    explanation: {
      az: 'ədədlərin sırası belədir: `id`, `guest_id`, `glasses`. `(2, 4, 1)` “4 nömrəli qonağa 1 stəkan” deməkdir, belə qonaq yoxdur. yəqin ki, 1 nömrəli qonağa 4 stəkan istəyirdilər. iki dolma isə problem deyil: `id`-ləri fərqlidir.',
      en: 'the numbers stand for `id`, `guest_id`, `glasses`. so `(2, 4, 1)` means “1 glass for guest 4”, and there is no such guest. it was probably meant to be 4 glasses for guest 1. the two dolmas are fine: their `id`s are different.',
    },
    fixed: sql(ordersFor('1, 4') + '\n\nSELECT * FROM orders;', ' id | guest_id | glasses\n----+----------+---------\n  1 |        2 |       4\n  2 |        1 |       4\n  3 |          |       2'),
  },
  quiz,
  kamran,
  links: [
    { title: 'PostgreSQL: constraints', url: 'https://www.postgresql.org/docs/16/ddl-constraints.html' },
    { title: 'PostgreSQL: CREATE TABLE', url: 'https://www.postgresql.org/docs/16/sql-createtable.html' },
    { title: 'PostgreSQL: adding a constraint later', url: 'https://www.postgresql.org/docs/16/ddl-alter.html' },
    { title: 'SQL Server: UNIQUE and CHECK', url: 'https://learn.microsoft.com/en-us/sql/relational-databases/tables/unique-constraints-and-check-constraints' },
  ],
}
