import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import { teaHouse } from '../querying-data/teaHouse'
import {
  AllTheSame, EverythingGone, LookFirst, NewGuest, NumberComesBack, OneMore, OneValueShort, PhoneEmptied, PriceProps, SherbetGone,
  ShowsWhatChanged, SwappedPlaces, TakenBack, TeaCostsMore, TeaIsNeeded, TwoThingsChange,
} from './pictures'

// Everything typed after the code was printed by a real run on PostgreSQL 16.
const sql = (code: string, prints: string, setup = teaHouse) => ({ language: 'sql', code, prints, setup }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// The guest list, but here the database gives out the numbers.
const countedGuests = `CREATE TABLE guests (id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name text NOT NULL, phone text UNIQUE);
INSERT INTO guests (name, phone) VALUES ('kamran', '050 111'), ('dolma', '055 222'), ('nergiz', '070 333'), ('xezri', NULL);`

const lookAtGuests = '\n\nSELECT name, phone\nFROM guests\nORDER BY id;'
const lookAtDrinks = '\n\nSELECT name, price\nFROM drinks\nORDER BY id;'

const insert: Part = {
  title: { az: '`INSERT`: təzə sətir', en: '`INSERT`: a new row' },
  paragraphs: [
    {
      az: 'məlumatı dəyişən üç əmr var: `INSERT` əlavə edir, `UPDATE` dəyişir, `DELETE` silir. bu qrupa DML (data manipulation language) deyilir. `CREATE`, `ALTER` və `DROP` isə cədvəlin quruluşu ilə işləyir.',
      en: 'three commands change data: `INSERT` adds, `UPDATE` changes, `DELETE` removes. this group is called DML (data manipulation language). `CREATE`, `ALTER` and `DROP` work on the structure of a table instead.',
    },
    {
      az: '`INSERT`-də mötərizədəki sütunlarla `VALUES`-dəki dəyərlər sıra ilə cütləşir: birinci birinciyə, ikinci ikinciyə. database adlara yox, yerə baxır, ona görə sütunları həmişə yaz və sıranı yoxla.',
      en: 'in an `INSERT`, the columns in brackets and the values after `VALUES` are paired by their order: the first with the first, the second with the second. the database looks at the place and not at the meaning, so always write the columns and check the order.',
    },
    {
      az: '`id`-ni database özü verirsə, onu necə öyrənək? `INSERT`-in axırına `RETURNING id` yaz, yazılan sətirdən həmin sütun geri qayıdır.',
      en: 'if the database gives out the `id`, how do you learn it? write `RETURNING id` at the end of the `INSERT`, and that column of the new row comes back.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran samonu qonaq siyahısına yazır:', en: 'kamran is adding samo to the guest list:' },
  choices: [
    {
      label: { az: 'bir sətir', en: 'one row' },
      mood: 'calm',
      says: { az: 'ad: samo. xüsusi əlaməti: qaynayır.', en: 'name: samo. special mark: boils.' },
      example: sql("INSERT INTO guests (name, phone)\nVALUES ('samo', '060 444');" + lookAtGuests, '  name  |  phone\n--------+---------\n kamran | 050 111\n dolma  | 055 222\n nergiz | 070 333\n xezri  |\n samo   | 060 444', countedGuests),
      meaning: {
        az: 'birinci dəyər `name` sütununa, ikinci dəyər `phone` sütununa düşdü. `id` yazmadıq, onu database saydı. bir neçə sətir üçün mötərizələri vergüllə ayır.',
        en: 'the first value went into `name`, the second into `phone`. we wrote no `id`, the database counted. for several rows, separate the brackets with commas.',
      },
      Picture: NewGuest,
    },
    {
      label: same('`RETURNING id`'),
      mood: 'smug',
      says: { az: 'beş nömrəli iş. qovluğu açıram.', en: 'case number five. i’m opening a file.' },
      example: sql("INSERT INTO guests (name, phone)\nVALUES ('samo', '060 444')\nRETURNING id;", ' id\n----\n  5', countedGuests),
      meaning: {
        az: 'proqram qonağı yazan kimi nömrəsini bilir və sifarişinə `guest_id` qoya bilir. SQL Server-də bu iş üçün `OUTPUT` var.',
        en: 'the program knows the number as soon as the guest is written, and can use it as `guest_id` in an order. SQL Server has `OUTPUT` for this.',
      },
      Picture: NumberComesBack,
    },
    {
      label: { az: 'dəyərlər yerini dəyişib', en: 'the values are swapped' },
      mood: 'shocked',
      says: { az: '“060 444” adlı qonaq? saxta sənəd!', en: 'a guest called “060 444”? a fake identity!' },
      example: sql("INSERT INTO guests (name, phone)\nVALUES ('060 444', 'samo');" + lookAtGuests, '  name   |  phone\n---------+---------\n kamran  | 050 111\n dolma   | 055 222\n nergiz  | 070 333\n xezri   |\n 060 444 | samo', countedGuests),
      meaning: {
        az: 'xəta yoxdur: hər iki sütun `text`-dir, tip uyğun gəldi. database mənanı başa düşmür, bunu yalnız sən görə bilərsən.',
        en: 'there is no error: both columns are `text`, so the types fit. the database does not understand the meaning, only you can notice this.',
      },
      Picture: SwappedPlaces,
    },
    {
      label: { az: 'bir dəyər çatmır', en: 'one value is missing' },
      mood: 'furious',
      says: { az: 'telefonu soruşdum. susdu. şübhəlidir!', en: 'i asked for the phone. silence. suspicious!' },
      example: sql("INSERT INTO guests (name, phone)\nVALUES ('samo');", 'ERROR:  INSERT has more target columns than expressions', countedGuests),
      meaning: {
        az: '“more target columns than expressions”: sütun iki, dəyər isə birdir. telefonu bilmirsənsə, ya sütunu yazma, ya da dəyər kimi `NULL` yaz.',
        en: '“more target columns than expressions”: two columns, but one value. if you don’t know the phone, leave the column out or write `NULL` as its value.',
      },
      Picture: OneValueShort,
    },
  ],
}

const update: Part = {
  title: { az: '`UPDATE`: olan sətri dəyişmək', en: '`UPDATE`: changing a row' },
  paragraphs: [
    {
      az: '`UPDATE`-dən sonra cədvəl, `SET`-dən sonra təzə dəyər, `WHERE`-dən sonra isə hansı sətirlər olduğu yazılır. `SET`-dəki `=` dəyər yazır, `WHERE`-dəki `=` müqayisə edir.',
      en: 'after `UPDATE` comes the table, after `SET` the new value, and after `WHERE` which rows you mean. the `=` in `SET` stores a value, the `=` in `WHERE` compares.',
    },
    {
      az: 'diqqət: `WHERE` yazmasan, cədvəlin bütün sətirləri dəyişir. database “əminsən?” soruşmur və köhnə dəyərlər heç yerdə qalmır.',
      en: 'careful: without a `WHERE`, every row of the table changes. the database does not ask “are you sure?”, and the old values are not kept for you.',
    },
    {
      az: 'dəyişəndən sonra `psql` neçə sətrə toxunduğunu yazır, məsələn `UPDATE 1`. `UPDATE 0` heç bir sətir uyğun gəlmədi deməkdir, bu, xəta sayılmır. bu dərslərdə həmin təsdiqləri göstərmirik, amma sən onlara bax.',
      en: 'after a change, `psql` tells you how many rows it touched, like `UPDATE 1`. `UPDATE 0` means that no row fitted, and this is not an error. we leave these confirmations out in the lessons, but do look at them.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo qiymətləri qızdırır:', en: 'samo is heating up the prices:' },
  choices: [
    {
      label: { az: 'bir qiymət', en: 'one price' },
      mood: 'calm',
      says: { az: 'çaya əlli qəpik. qaynatmaq zəhmətdir.', en: 'fifty more for tea. boiling is hard work.' },
      example: sql('UPDATE drinks\nSET price = 2.5\nWHERE id = 1;' + lookAtDrinks, '  name   | price\n---------+-------\n tea     |  2.50\n coffee  |  4.50\n cocoa   |  3.50\n sherbet |  3.00'),
      meaning: {
        az: '`id` primary key-dir, ona görə `WHERE id = 1` düz bir sətri göstərir. dəqiq bir sətir lazımdırsa, ən etibarlı şərt budur.',
        en: '`id` is the primary key, so `WHERE id = 1` points to exactly one row. if you mean one certain row, this is the safest condition.',
      },
      Picture: TeaCostsMore,
    },
    {
      label: { az: 'ad və qiymət', en: 'name and price' },
      mood: 'smug',
      says: { az: 'adını dəyişdim, üç manat oldu. biznes!', en: 'a new name, and it costs three. business!' },
      example: sql("UPDATE drinks\nSET name = 'strong tea', price = 3\nWHERE id = 1;" + lookAtDrinks, '    name    | price\n------------+-------\n strong tea |  3.00\n coffee     |  4.50\n cocoa      |  3.50\n sherbet    |  3.00'),
      meaning: {
        az: 'bir `UPDATE` bir neçə sütunu dəyişə bilər, onları vergül ayırır. `SET` sözü bir dəfə yazılır.',
        en: 'one `UPDATE` can change several columns, with commas between them. the word `SET` is written once.',
      },
      Picture: TwoThingsChange,
    },
    {
      label: same('`price = price + 1`'),
      mood: 'happy',
      says: { az: 'ucuzlar bir manat qalxsın! bahalılar dincəlsin.', en: 'the cheap ones go up by one! the others may rest.' },
      example: sql('UPDATE drinks\nSET price = price + 1\nWHERE price <= 3;' + lookAtDrinks, '  name   | price\n---------+-------\n tea     |  3.00\n coffee  |  4.50\n cocoa   |  3.50\n sherbet |  4.00'),
      meaning: {
        az: 'sağdakı `price` köhnə dəyərdir, hər sətir öz qiymətindən hesablandı: 2 oldu 3, 3 oldu 4. şərtə uyğun gələn iki sətir var idi, ikisi də dəyişdi.',
        en: 'the `price` on the right is the old value, and every row was calculated from its own: 2 became 3, and 3 became 4. two rows fitted the condition, so two rows changed.',
      },
      Picture: OneMore,
    },
    {
      label: { az: '`WHERE` yoxdur', en: 'no `WHERE`' },
      mood: 'crying',
      says: { az: 'qəhvə də üç manat?! qəhvə məni bağışlamaz!', en: 'coffee for three as well?! coffee won’t forgive me!' },
      example: sql('UPDATE drinks\nSET price = 3;' + lookAtDrinks, '  name   | price\n---------+-------\n tea     |  3.00\n coffee  |  3.00\n cocoa   |  3.00\n sherbet |  3.00'),
      meaning: {
        az: 'yalnız çayı istəyirdik, amma bunu yazmadıq. dörd sətrin hamısı dəyişdi, köhnə qiymətləri bu cədvəldən daha öyrənmək olmaz.',
        en: 'we only meant the tea, but we did not write that. all four rows changed, and this table can no longer tell you the old prices.',
      },
      Picture: AllTheSame,
    },
  ],
}

const remove: Part = {
  title: { az: '`DELETE`: sətri silmək', en: '`DELETE`: removing a row' },
  paragraphs: [
    {
      az: '`DELETE FROM` bütöv sətirləri silir, hansıları, bunu yenə `WHERE` deyir. bir sütundakı dəyəri silmək üçün `DELETE` yox, `UPDATE ... SET phone = NULL` lazımdır.',
      en: '`DELETE FROM` removes whole rows, and again `WHERE` says which ones. to remove the value of a single column, you need `UPDATE ... SET phone = NULL` and not `DELETE`.',
    },
    {
      az: 'diqqət: `WHERE` olmasa, bütün sətirlər silinir. cədvəlin özü isə boş qalır. `DROP TABLE` ondan fərqlidir: sətirlərlə birlikdə cədvəli də silir.',
      en: 'careful: without a `WHERE`, all the rows are deleted. the table itself stays, empty. `DROP TABLE` is different: it removes the table together with its rows.',
    },
    {
      az: 'başqa cədvəlin foreign key-i bu sətri göstərirsə, adətən database silməyə qoymur. bunu “constraint-lər” dərsində gördük.',
      en: 'if a foreign key in another table points to the row, the database usually does not let you delete it. we saw that in the lesson on constraints.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud sətir yeyir. bu, yalnız məşq cədvəlidir:', en: 'noxud is eating rows. this is only a practice table:' },
  choices: [
    {
      label: { az: 'şərbəti sil', en: 'delete the sherbet' },
      mood: 'happy',
      says: { az: 'şərbəti kim istəyir? heç kim. xırç.', en: 'who orders sherbet? nobody. crunch.' },
      example: sql('DELETE FROM drinks\nWHERE id = 4;' + lookAtDrinks, '  name  | price\n--------+-------\n tea    |  2.00\n coffee |  4.50\n cocoa  |  3.50'),
      meaning: {
        az: 'bir sətir getdi, qalan üçü və onların `id`-ləri olduğu kimi qaldı. boşalan 4 nömrəsini başqasına vermirlər.',
        en: 'one row is gone, the other three and their `id`s are as they were. people don’t hand the free number 4 to another drink.',
      },
      Picture: SherbetGone,
    },
    {
      label: { az: 'çayı sil', en: 'delete the tea' },
      mood: 'shocked',
      says: { az: 'dişim sındı! çayı kimsə tutub!', en: 'my tooth! somebody is holding on to the tea!' },
      example: sql('DELETE FROM drinks\nWHERE id = 1;', 'ERROR:  update or delete on table "drinks" violates foreign key constraint "orders_drink_id_fkey" on table "orders"\nDETAIL:  Key (id)=(1) is still referenced from table "orders".'),
      meaning: {
        az: '`orders`-də çayı göstərən sifarişlər var. çay getsəydi, onlar olmayan içməlini göstərərdi. heç nə silinmədi.',
        en: 'there are `orders` that point to the tea. without it, they would point to a drink that does not exist. nothing was deleted.',
      },
      Picture: TeaIsNeeded,
    },
    {
      label: { az: 'yalnız telefonu sil', en: 'delete only a phone' },
      mood: 'smug',
      says: { az: 'nömrəni yedim, kamranı saxladım. pəhrizdəyəm.', en: 'ate the number, kept kamran. i’m on a diet.' },
      example: sql('UPDATE guests\nSET phone = NULL\nWHERE id = 1;' + lookAtGuests, '  name  |  phone\n--------+---------\n kamran |\n dolma  | 055 222\n nergiz | 070 333\n xezri  |'),
      meaning: {
        az: 'sətir qaldı, bir yeri boşaldı. `SET phone = NULL` işləyir, çünki burada `=` müqayisə etmir, yazır.',
        en: 'the row stayed, and one place in it is empty now. `SET phone = NULL` works, because here the `=` stores and does not compare.',
      },
      Picture: PhoneEmptied,
    },
    {
      label: { az: '`WHERE` yoxdur', en: 'no `WHERE`' },
      mood: 'crying',
      says: { az: 'dayana bilmədim… hamısını yedim!', en: 'i couldn’t stop… i ate them all!' },
      example: sql('DELETE FROM orders;\n\nSELECT id, glasses\nFROM orders;', ' id | glasses\n----+---------'),
      meaning: {
        az: 'dörd sifarişin hamısı getdi, xəbərdarlıq da olmadı. cədvəl və sütunları qalıb, `INSERT` yenə işləyər.',
        en: 'all four orders are gone, without a warning. the table and its columns are still there, and an `INSERT` would work again.',
      },
      Picture: EverythingGone,
    },
  ],
}

const careful: Part = {
  title: { az: 'əvvəl bax, sonra dəyiş', en: 'look first, then change' },
  paragraphs: [
    {
      az: '`UPDATE` və ya `DELETE` yazmazdan əvvəl eyni `WHERE` ilə `SELECT` işlət. gördüyün sətirlər dəyişəcək sətirlərdir. artıq bir şey varsa, şərti düzəlt.',
      en: 'before an `UPDATE` or a `DELETE`, run a `SELECT` with the same `WHERE`. the rows you see are the rows that will change. if there is one too many, correct the condition.',
    },
    {
      az: '`RETURNING` həm `UPDATE`, həm də `DELETE`-də işləyir: toxunulan sətirləri göstərir. ən etibarlısı isə transaction-dır: `BEGIN`, dəyişiklik, yoxlama, sonra `COMMIT` və ya `ROLLBACK`.',
      en: '`RETURNING` works with `UPDATE` and `DELETE` too: it shows the rows that were touched. safest of all is a transaction: `BEGIN`, the change, a check, and then `COMMIT` or `ROLLBACK`.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə tələsmir:', en: 'lalə takes no chances:' },
  choices: [
    {
      label: { az: 'əvvəl `SELECT`', en: '`SELECT` first' },
      mood: 'calm',
      says: { az: 'yalnız qəhvə çıxdı. indi dəyişmək olar.', en: 'only the coffee came up. now i can change it.' },
      example: sql("SELECT name, price\nFROM drinks\nWHERE name LIKE '%ff%';", '  name  | price\n--------+-------\n coffee |  4.50'),
      meaning: {
        az: 'hələ heç nə dəyişmədi. indi `WHERE` sətrini olduğu kimi `UPDATE`-in altına köçürmək qalır.',
        en: 'nothing has changed yet. what is left is to copy the `WHERE` line as it is under your `UPDATE`.',
      },
      Picture: LookFirst,
    },
    {
      label: same('`RETURNING`'),
      mood: 'happy',
      says: { az: 'nəyi dəyişdiyimi elə orada gördüm!', en: 'i can see what i changed, right away!' },
      example: sql("UPDATE drinks\nSET price = 4\nWHERE name = 'cocoa'\nRETURNING name, price;", ' name  | price\n-------+-------\n cocoa |  4.00'),
      meaning: {
        az: 'nəticədə dəyişən sətrin təzə halı var. bir sətir gözləyirdinsə, amma on sətir gəldisə, nəsə səhvdir.',
        en: 'the result shows the changed row as it is now. if you expected one row and ten came, something went wrong.',
      },
      Picture: ShowsWhatChanged,
    },
    {
      label: same('`ROLLBACK`'),
      mood: 'shocked',
      says: { az: 'hamısı pulsuz oldu! yox, yox, geri!', en: 'everything is free now! no, no, back!' },
      example: sql('BEGIN;\nUPDATE drinks SET price = 0;\nROLLBACK;' + lookAtDrinks, '  name   | price\n---------+-------\n tea     |  2.00\n coffee  |  4.50\n cocoa   |  3.50\n sherbet |  3.00'),
      meaning: {
        az: '`WHERE` unudulmuşdu, amma `COMMIT` hələ yazılmamışdı. ona görə `ROLLBACK` bütün qiymətləri qaytardı. `BEGIN` olmasaydı, qaytarmazdı.',
        en: 'the `WHERE` was forgotten, but there was no `COMMIT` yet. so `ROLLBACK` brought all the prices back. without the `BEGIN` it could not have.',
      },
      Picture: TakenBack,
    },
  ],
}

const pets = `CREATE TABLE pets (id integer PRIMARY KEY, name text, age integer);
INSERT INTO pets VALUES (1, 'mimi', 3), (2, 'pasha', 7), (3, 'topal', 3);`

const quiz: Question[] = [
  {
    kind: 'choice', id: 'pets-birthday', idea: 'update',
    question: { az: 'mimi 3, pasha 7, topal 3 yaşındadır. axırda yaşlar necə olacaq?', en: 'mimi is 3, pasha 7 and topal 3. what are the ages at the end?' },
    example: sql('UPDATE pets\nSET age = age + 1\nWHERE age = 3;\n\nSELECT name, age FROM pets\nORDER BY id;', ' name  | age\n-------+-----\n mimi  |   4\n pasha |   7\n topal |   4', pets),
    options: [
      { az: 'mimi 4, pasha 7, topal 4', en: 'mimi 4, pasha 7, topal 4' },
      { az: 'mimi 4, pasha 7, topal 3', en: 'mimi 4, pasha 7, topal 3' },
      { az: 'mimi 4, pasha 8, topal 4', en: 'mimi 4, pasha 8, topal 4' },
      { az: 'mimi 1, pasha 7, topal 1', en: 'mimi 1, pasha 7, topal 1' },
    ],
    explanation: {
      az: '`WHERE` birinci tapdığı sətirdə dayanmır, uyğun gələn hamısını götürür. hər yaş öz köhnə dəyərindən hesablanır.',
      en: '`WHERE` does not stop at the first row it finds, it takes all that fit. every age is calculated from its own old value.',
    },
  },
  {
    kind: 'choice', id: 'pets-no-where', idea: 'no-where',
    question: { az: '`pets` cədvəlində üç sətir var. `UPDATE`-dən sonra nə olacaq?', en: 'the table `pets` has three rows. what happens after the `UPDATE`?' },
    example: sql("UPDATE pets\nSET name = 'pasha';\n\nSELECT name FROM pets;", ' name\n-------\n pasha\n pasha\n pasha', pets),
    options: [
      { az: 'üçünün də adı pasha olacaq', en: 'all three will be called pasha' },
      { az: 'yalnız birinci sətir dəyişəcək', en: 'only the first row will change' },
      { az: 'xəta: `WHERE` yazılmayıb', en: 'an error: there is no `WHERE`' },
      { az: 'pasha adlı dördüncü sətir gələcək', en: 'a fourth row called pasha will appear' },
    ],
    explanation: {
      az: '`WHERE` məcburi deyil, ona görə xəta da yoxdur: olmayanda əmr bütün cədvələ aiddir. təzə sətri isə `INSERT` əlavə edir.',
      en: 'a `WHERE` is not required, so there is no error: without it the command is about the whole table. and new rows are added by `INSERT`.',
    },
  },
  {
    kind: 'choice', id: 'update-zero', idea: 'update',
    question: { az: '`UPDATE pets SET age = 5 WHERE id = 80;` yazdın, `psql` isə `UPDATE 0` dedi. bu nədir?', en: 'you ran `UPDATE pets SET age = 5 WHERE id = 80;` and `psql` said `UPDATE 0`. what does it mean?' },
    options: [
      { az: 'belə sətir yoxdur, heç nə dəyişmədi', en: 'there is no such row, nothing changed' },
      { az: 'yaş 5 yox, 0 yazıldı', en: 'the age was set to 0 and not to 5' },
      { az: 'sıfır xəta var, yəni sətir dəyişdi', en: 'zero errors, so the row was changed' },
      { az: '80 nömrəli təzə sətir yarandı', en: 'a new row with the number 80 was made' },
    ],
    explanation: {
      az: 'ədəd neçə sətrə toxunulduğunu deyir. uyğun sətir tapılmaması xəta deyil, ona görə bu ədədə baxmaq lazımdır.',
      en: 'the number says how many rows were touched. finding no row is not an error, so this number is worth a look.',
    },
  },
  {
    kind: 'choice', id: 'clear-age', idea: 'delete',
    question: { az: 'pasha cədvəldə qalsın, amma yaşı “bilinmir” olsun. hansı əmr düzdür?', en: 'pasha should stay in the table, but with an unknown age. which command is right?' },
    options: [
      same('`UPDATE pets SET age = NULL WHERE id = 2;`'),
      same('`DELETE age FROM pets WHERE id = 2;`'),
      same('`UPDATE pets SET age = 0 WHERE id = 2;`'),
      same('`ALTER TABLE pets DROP COLUMN age;`'),
    ],
    explanation: {
      az: '`DELETE` bütöv sətir silir, sütun adı qəbul etmir. 0 “bilinmir” yox, “sıfır yaş” deməkdir. `DROP COLUMN` isə hamının yaşını aparar.',
      en: '`DELETE` removes whole rows and takes no column. 0 means “zero years old”, not “unknown”. and `DROP COLUMN` would take away everybody’s age.',
    },
  },
  {
    kind: 'choice', id: 'delete-or-drop', idea: 'delete',
    question: { az: '`DELETE FROM pets;` işləyib. indi `SELECT * FROM pets;` nə verəcək?', en: '`DELETE FROM pets;` has run. what does `SELECT * FROM pets;` give now?' },
    options: [
      { az: 'sütun adları var, sətir yoxdur', en: 'the column names, but no rows' },
      { az: 'xəta: belə cədvəl yoxdur', en: 'an error: there is no such table' },
      { az: 'sətirlər var, hamısı `NULL`-dur', en: 'the rows, all filled with `NULL`' },
      { az: 'köhnə sətirlər, çünki `WHERE` yox idi', en: 'the old rows, because there was no `WHERE`' },
    ],
    explanation: {
      az: '`DELETE` sətirləri silir, cədvəl qalır. “belə cədvəl yoxdur” xətası `DROP TABLE`-dan sonra çıxardı.',
      en: '`DELETE` removes the rows, and the table stays. the error about a missing table would come after a `DROP TABLE`.',
    },
  },
  {
    kind: 'choice', id: 'insert-order', idea: 'insert',
    question: { az: 'təzə sətirdə `age` nə olacaq?', en: 'what will `age` be in the new row?' },
    example: sql("INSERT INTO pets (age, id, name)\nVALUES (4, 9, 'findiq');\n\nSELECT age FROM pets\nWHERE name = 'findiq';", ' age\n-----\n   4', pets),
    options: [
      same('4'),
      same('9'),
      { az: '`NULL`', en: '`NULL`' },
      { az: 'xəta: sütunların sırası başqadır', en: 'an error: the columns are in another order' },
    ],
    explanation: {
      az: 'dəyərlər `INSERT`-də yazdığın sütun sırası ilə cütləşir, cədvəldəki sıra ilə yox. birinci sütun `age`, birinci dəyər 4-dür.',
      en: 'values are paired with the columns in the order you write in the `INSERT`, not in the order of the table. the first column is `age`, the first value is 4.',
    },
  },
  {
    kind: 'choice', id: 'returning-delete', idea: 'careful',
    question: { az: 'mimi 3, pasha 7, topal 3 yaşındadır. ekrana hansı adlar çıxacaq?', en: 'mimi is 3, pasha 7 and topal 3. which names are printed?' },
    example: sql('DELETE FROM pets\nWHERE age > 5\nRETURNING name;', ' name\n-------\n pasha', pets),
    options: [
      { az: 'pasha, silinən sətir', en: 'pasha, the row that was deleted' },
      { az: 'mimi və topal, qalan sətirlər', en: 'mimi and topal, the rows that are left' },
      { az: 'heç biri, `DELETE` heç nə göstərmir', en: 'none, `DELETE` never shows anything' },
      { az: 'üçü də, yoxlanan sətirlər', en: 'all three, the rows that were checked' },
    ],
    explanation: {
      az: '`RETURNING` əmrin toxunduğu sətirləri göstərir. `DELETE` üçün bu, elə silinənlərdir.',
      en: '`RETURNING` shows the rows that the command touched. for a `DELETE`, those are the deleted ones.',
    },
  },
  {
    kind: 'choice', id: 'safe-habit', idea: 'careful',
    question: { az: 'köhnə sifarişləri `DELETE` ilə siləcəksən. əvvəl nə etmək ən faydalıdır?', en: 'you are about to `DELETE` old orders. what is the most useful thing to do first?' },
    options: [
      { az: 'eyni `WHERE` ilə `SELECT` işlətmək', en: 'run a `SELECT` with the same `WHERE`' },
      { az: '`DELETE`-i `WHERE` olmadan bir dəfə sınamaq', en: 'try the `DELETE` once without the `WHERE`' },
      { az: '`ROLLBACK` yazmaq, sonra `DELETE` etmək', en: 'type `ROLLBACK`, and do the `DELETE` after it' },
      { az: '`DROP TABLE IF EXISTS` ilə cədvəli yoxlamaq', en: 'check the table with `DROP TABLE IF EXISTS`' },
    ],
    explanation: {
      az: '`SELECT` heç nəyi dəyişmir, amma hansı sətirlərin silinəcəyini göstərir. `ROLLBACK` əmri `BEGIN`-dən sonrakını qaytarır, ona görə sonda yazılır. `DROP TABLE IF EXISTS` isə yoxlamır, silir.',
      en: 'a `SELECT` changes nothing but shows which rows would be deleted. `ROLLBACK` takes back what came after a `BEGIN`, so it goes at the end. and `DROP TABLE IF EXISTS` does not check, it deletes.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-delete-drop', idea: 'delete',
    question: { az: '`DELETE` ilə `DROP TABLE` arasında fərq nədir?', en: 'what is the difference between `DELETE` and `DROP TABLE`?' },
    options: [
      { az: '`DELETE` sətirləri silir, `DROP TABLE` cədvəlin özünü də', en: '`DELETE` removes rows, `DROP TABLE` the table itself as well' },
      { az: '`DELETE` sütunları silir, `DROP TABLE` yalnız sətirləri', en: '`DELETE` removes columns, `DROP TABLE` only the rows' },
      { az: '`DELETE` həmişə geri qaytarılır, `DROP TABLE` əvvəl soruşur', en: '`DELETE` can always be undone, `DROP TABLE` asks first' },
    ],
    explanation: { az: 'heç biri soruşmur. PostgreSQL-də hər ikisini yalnız `BEGIN` ilə açılmış transaction-da `ROLLBACK` qaytarır.', en: 'neither of them asks. in PostgreSQL, `ROLLBACK` brings both back, but only inside a transaction that you opened with `BEGIN`.' },
  },
  {
    kind: 'choice', id: 'k-forgot-where', idea: 'no-where',
    question: { az: '`UPDATE`-də `WHERE` unudulsa, nə baş verir?', en: 'what happens if you forget the `WHERE` in an `UPDATE`?' },
    options: [
      { az: 'bütün sətirlər dəyişir, xəta çıxmır', en: 'every row changes, and there is no error' },
      { az: 'database xəta verir və heç nə dəyişmir', en: 'the database gives an error and changes nothing' },
      { az: 'yalnız axırıncı əlavə olunan sətir dəyişir', en: 'only the row that was added last changes' },
    ],
    explanation: { az: 'database üçün bu, tam düzgün əmrdir. ona görə əvvəl `SELECT` və ya `BEGIN` yazmaq yaxşı vərdişdir.', en: 'for the database this is a perfectly good command. that is why a `SELECT` or a `BEGIN` first is a good habit.' },
  },
  {
    kind: 'choice', id: 'k-returning', idea: 'insert',
    question: { az: '`INSERT ... RETURNING id` nəyə lazımdır?', en: 'what is `INSERT ... RETURNING id` good for?' },
    options: [
      { az: 'database-in verdiyi nömrəni dərhal öyrənməyə', en: 'learning at once which number the database gave' },
      { az: 'təzə sətrə öz seçdiyin nömrəni verməyə', en: 'giving the new row a number that you chose' },
      { az: 'silinmiş sətri köhnə nömrəsi ilə qaytarmağa', en: 'bringing back a deleted row with its old number' },
    ],
    explanation: { az: 'nömrəni bilən proqram həmin qonağa dərhal sifariş yaza bilir. bu yazılış PostgreSQL-dədir, SQL standartında yoxdur.', en: 'a program that knows the number can write an order for that guest straight away. PostgreSQL has this, the SQL standard does not.' },
  },
]

const menuAfter = (line: string) =>
  `INSERT INTO drinks\nVALUES (5, 'water', 0);\nUPDATE drinks\n${line}\nDELETE FROM orders\nWHERE id = 2;\nSELECT name, price\nFROM drinks\nORDER BY id;`

export const lesson: Lesson = {
  mainIdea: {
    az: '`INSERT` sətir əlavə edir, `UPDATE` dəyişir, `DELETE` silir. hansı sətirlərə toxunulacağını `WHERE` deyir. o yoxdursa, hamısına toxunulur.',
    en: '`INSERT` adds rows, `UPDATE` changes them and `DELETE` removes them. `WHERE` says which rows. without it, all of them.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'lale', right: 'samo' },
    Props: PriceProps,
    shots: [
      { seconds: 1.8, speaker: 'lale', text: { az: 'noxud, çayı 3 manat et. yalnız çayı!', en: 'noxud, make the tea 3 manat. only the tea!' }, moods: { noxud: 'happy' } },
      { seconds: 1.6, speaker: 'noxud', text: { az: 'oldu! hər şey 3 manatdır.', en: 'done! everything costs 3.' }, moods: { noxud: 'smug', lale: 'shocked' } },
      { seconds: 1.8, speaker: 'samo', text: { az: 'su da?! su pulsuz idi!', en: 'water too?! water was free!' }, moods: { samo: 'furious', lale: 'shocked', noxud: 'calm' } },
      { seconds: 1.9, speaker: 'noxud', text: { az: '“yalnız” sözünü yemişəm. dadlı idi.', en: 'i ate the word “only”. it was tasty.' }, moods: { noxud: 'loving', samo: 'furious', lale: 'crying' } },
      { seconds: 2, speaker: 'lale', text: { az: 'bundan sonra əvvəl “hansı?”, sonra “dəyiş”!', en: 'from now on: first “which one?”, then “change”!' }, moods: { lale: 'furious', noxud: 'crying', samo: 'happy' } },
    ],
  },
  parts: [insert, update, remove, careful],
  mistakes: [
    {
      title: { az: '`SET`-də vergül yerinə `AND` yazmaq', en: 'writing `AND` in place of a comma in `SET`' },
      wrong: sql("UPDATE drinks\nSET name = 'strong tea' AND price = 3\nWHERE id = 1;", 'ERROR:  invalid input syntax for type boolean: "strong tea"'),
      right: sql("UPDATE drinks\nSET name = 'strong tea', price = 3\nWHERE id = 1\nRETURNING name, price;", '    name    | price\n------------+-------\n strong tea |  3.00'),
      why: {
        az: '`AND` iki şərti birləşdirir və hər tərəfində `true`/`false` gözləyir, burada isə `\'strong tea\'` durur. `SET` şərt deyil, dəyişikliklərin siyahısıdır, siyahını vergül ayırır.',
        en: '`AND` joins two conditions and wants a `true` or `false` on each side, but here it found `\'strong tea\'`. `SET` is not a condition, it is a list of changes, and lists use commas.',
      },
    },
    {
      title: { az: '`DELETE *` yazmaq', en: 'writing `DELETE *`' },
      wrong: sql('DELETE * FROM drinks\nWHERE id = 4;', 'ERROR:  syntax error at or near "*"'),
      right: sql('DELETE FROM drinks\nWHERE id = 4;', ''),
      why: {
        az: '`*` “bütün sütunlar” deməkdir, `SELECT`-də sütun seçirik. `DELETE` isə həmişə bütöv sətir silir, seçməyə sütun yoxdur.',
        en: '`*` means “all columns”, and in a `SELECT` we choose columns. a `DELETE` always removes whole rows, so there are no columns to choose.',
      },
    },
    {
      title: { az: 'olan sətri `INSERT` ilə dəyişməyə çalışmaq', en: 'trying to change a row with `INSERT`' },
      wrong: sql("INSERT INTO drinks\nVALUES (1, 'tea', 2.5);", 'ERROR:  duplicate key value violates unique constraint "drinks_pkey"\nDETAIL:  Key (id)=(1) already exists.'),
      right: sql('UPDATE drinks\nSET price = 2.5\nWHERE id = 1\nRETURNING name, price;', ' name | price\n------+-------\n tea  |  2.50'),
      why: {
        az: '`INSERT` köhnə sətrin üstünə yazmır, həmişə yenisini əlavə etmək istəyir. 1 nömrəsi tutulub, ona görə primary key buraxmadı. olan sətir üçün `UPDATE` var.',
        en: '`INSERT` never writes over an old row, it always wants to add a new one. number 1 is taken, so the primary key refused. for a row that exists there is `UPDATE`.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`INSERT INTO t (a, b) VALUES (1, 2)`: dəyərlər sütunların sırası ilə', en: '`INSERT INTO t (a, b) VALUES (1, 2)`: values follow the order of the columns' },
      { az: '`UPDATE t SET a = 1, b = 2 WHERE ...`: arada vergül', en: '`UPDATE t SET a = 1, b = 2 WHERE ...`: a comma in between' },
      { az: '`DELETE FROM t WHERE ...`: bütöv sətirlər', en: '`DELETE FROM t WHERE ...`: whole rows' },
      { az: 'diqqət: `WHERE` yoxdursa, bütün sətirlər', en: 'careful: without a `WHERE`, all the rows' },
      { az: 'bir dəyəri boşaltmaq: `SET phone = NULL`', en: 'to empty one value: `SET phone = NULL`' },
      { az: 'əvvəl eyni `WHERE` ilə `SELECT`, vacib işdə `BEGIN`', en: 'first a `SELECT` with the same `WHERE`, and a `BEGIN` when it matters' },
      { az: '`RETURNING` toxunulan sətirləri göstərir', en: '`RETURNING` shows the rows that were touched' },
    ],
    example: sql('BEGIN;\nUPDATE drinks\nSET price = price + 0.5\nWHERE id = 1\nRETURNING name, price;\nCOMMIT;', ' name | price\n------+-------\n tea  |  2.50'),
  },
  game: {
    kind: 'bug',
    task: { az: 'yalnız qəhvə 5 manat olmalı idi, indi isə hər şey 5 manatdır. səhv hansı sətirdədir?', en: 'only the coffee should cost 5, and now everything does. which line has the mistake?' },
    example: sql(menuAfter('SET price = 5;'), '  name   | price\n---------+-------\n tea     |  5.00\n coffee  |  5.00\n cocoa   |  5.00\n sherbet |  5.00\n water   |  5.00'),
    bugLine: 4,
    explanation: {
      az: '`SET price = 5;` nöqtəli vergüllə bitir, `WHERE` yoxdur, ona görə bütün sətirlər dəyişdi. aşağıdakı `WHERE id = 2` isə `DELETE`-ə aiddir, `UPDATE`-ə kömək etmir.',
      en: '`SET price = 5;` ends with a semicolon and has no `WHERE`, so every row changed. the `WHERE id = 2` further down belongs to the `DELETE` and does not help the `UPDATE`.',
    },
    fixed: sql(menuAfter("SET price = 5\nWHERE name = 'coffee';"), '  name   | price\n---------+-------\n tea     |  2.00\n coffee  |  5.00\n cocoa   |  3.50\n sherbet |  3.00\n water   |  0.00'),
  },
  quiz,
  kamran,
  links: [
    { title: 'PostgreSQL: inserting data', url: 'https://www.postgresql.org/docs/16/dml-insert.html' },
    { title: 'PostgreSQL: updating data', url: 'https://www.postgresql.org/docs/16/dml-update.html' },
    { title: 'PostgreSQL: deleting data', url: 'https://www.postgresql.org/docs/16/dml-delete.html' },
    { title: 'PostgreSQL: RETURNING', url: 'https://www.postgresql.org/docs/16/dml-returning.html' },
    { title: 'SQL Server: OUTPUT', url: 'https://learn.microsoft.com/en-us/sql/t-sql/queries/output-clause-transact-sql' },
  ],
}
