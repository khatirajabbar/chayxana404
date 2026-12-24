import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  AlreadyThere, ColumnGone, DoesNotGuess, EmptyColumn, FilledColumn, LostCoins, MadeReal, MenuProps, MoreRoom, NewColumnName,
  NewTableName, NothingToDrop, OldNameIsGone, OneBrokenStep, OnlyTheNewRow, TableGone, TakenBack, ToldHow,
} from './pictures'

// The menu of the tea house. Every example starts with it.
const menu = `CREATE TABLE drinks (id integer GENERATED ALWAYS AS IDENTITY, name text, price numeric(5, 2));
INSERT INTO drinks (name, price) VALUES ('tea', 2), ('coffee', 4.5), ('cocoa', 3.5);`

// Everything typed after the code was printed by a real run on PostgreSQL 16.
const sql = (code: string, prints: string, setup = menu) => ({ language: 'sql', code, prints, setup }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const look = '\n\nSELECT * FROM drinks;'
const wholeMenu = ' id |  name  | price\n----+--------+-------\n  1 | tea    |  2.00\n  2 | coffee |  4.50\n  3 | cocoa  |  3.50'

const addColumn: Part = {
  title: { az: '`ADD COLUMN`: dolu cədvələ təzə sütun', en: '`ADD COLUMN`: a new column in a full table' },
  paragraphs: [
    {
      az: 'cədvəl doludur, sənə isə bir sütun da lazımdır. onu yenidən qurmursan: `ALTER TABLE` mövcud cədvəlin quruluşunu dəyişir, sətirlər yerində qalır.',
      en: 'the table is full, and now you need one more column. you don’t build it again: `ALTER TABLE` changes the structure of a table that already exists, and the rows stay where they are.',
    },
    {
      az: 'bəs köhnə sətirlərin təzə sütununda nə olsun? `DEFAULT` yazmasan, hamısında `NULL` olur: cavabı hələ bilmirik. `ADD COLUMN`-un özündə `DEFAULT` yazsan, köhnə sətirlər də o dəyəri alır.',
      en: 'but what goes into the new column of the old rows? without a `DEFAULT` they all get `NULL`: we don’t know the answer yet. if the `ADD COLUMN` itself has a `DEFAULT`, the old rows get that value too.',
    },
    {
      az: '`DEFAULT`-u sonradan `SET DEFAULT` ilə qoysan, o, yalnız bundan sonra gələn sətirlərə aiddir. köhnələrə toxunmur.',
      en: 'if you set the `DEFAULT` later, with `SET DEFAULT`, it only counts for rows that come after it. the old ones are not touched.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə menyuya “istidir?” sütunu əlavə edir:', en: 'lalə adds a column “is it hot?” to the menu:' },
  choices: [
    {
      label: { az: '`DEFAULT` yoxdur', en: 'no `DEFAULT`' },
      mood: 'calm',
      says: { az: 'yeri var, cavabı yoxdur. sonra yazarıq.', en: 'there is room, but no answer yet.' },
      example: sql('ALTER TABLE drinks ADD COLUMN hot boolean;' + look, ' id |  name  | price | hot\n----+--------+-------+-----\n  1 | tea    |  2.00 |\n  2 | coffee |  4.50 |\n  3 | cocoa  |  3.50 |'),
      meaning: {
        az: 'üç sətir də qaldı, `hot` isə hər yerdə `NULL`-dur (`psql` onu boş göstərir). PostgreSQL təzə sütunu həmişə axıra qoyur.',
        en: 'all three rows are still there, and `hot` is `NULL` everywhere (`psql` shows it as an empty place). PostgreSQL always puts a new column at the end.',
      },
      Picture: EmptyColumn,
    },
    {
      label: same('`DEFAULT true`'),
      mood: 'happy',
      says: { az: 'hamısı istidir! bir əmrlə.', en: 'they are all hot! with one command.' },
      example: sql('ALTER TABLE drinks\nADD COLUMN hot boolean DEFAULT true;' + look, ' id |  name  | price | hot\n----+--------+-------+-----\n  1 | tea    |  2.00 | t\n  2 | coffee |  4.50 | t\n  3 | cocoa  |  3.50 | t'),
      meaning: {
        az: '`DEFAULT` sütunla bir yerdə gəldi, ona görə köhnə sətirlər də `true` aldı. bundan sonra əlavə olunanlar da alacaq.',
        en: 'the `DEFAULT` came together with the column, so the old rows got `true` as well. rows added from now on will get it too.',
      },
      Picture: FilledColumn,
    },
    {
      label: { az: '`SET DEFAULT` sonra', en: '`SET DEFAULT` later' },
      mood: 'shocked',
      says: { az: 'bəs köhnələr? onlara qayda çatmayıb!', en: 'and the old ones? nobody told them!' },
      example: sql("ALTER TABLE drinks ADD COLUMN hot boolean;\nALTER TABLE drinks\nALTER COLUMN hot SET DEFAULT true;\nINSERT INTO drinks (name, price)\nVALUES ('sherbet', 3);" + look, ' id |  name   | price | hot\n----+---------+-------+-----\n  1 | tea     |  2.00 |\n  2 | coffee  |  4.50 |\n  3 | cocoa   |  3.50 |\n  4 | sherbet |  3.00 | t'),
      meaning: {
        az: 'qayda yalnız `sherbet`-ə çatdı. köhnə sətirlərdəki `NULL`-ları `UPDATE` ilə doldururlar, onun dərsi bir az sonradır.',
        en: 'the rule only reached the `sherbet`. the `NULL`s in the old rows are filled in with `UPDATE`, which has its own lesson a bit later.',
      },
      Picture: OnlyTheNewRow,
    },
    {
      label: { az: 'olan sütunu əlavə et', en: 'add one that exists' },
      mood: 'sleepy',
      says: { az: 'qiymət sütunu… vardı ki. yatmaq vaxtıdır.', en: 'a price column… we had one. bedtime.' },
      example: sql('ALTER TABLE drinks ADD COLUMN price integer;', 'ERROR:  column "price" of relation "drinks" already exists'),
      meaning: {
        az: 'bir cədvəldə eyni adlı iki sütun ola bilməz. mövcud sütunun tipini dəyişmək üçün başqa əmr var, üçüncü hissədədir.',
        en: 'a table can’t have two columns with the same name. there is another command for changing the type of a column, it comes in part three.',
      },
      Picture: AlreadyThere,
    },
  ],
}

const rename: Part = {
  title: { az: '`RENAME`: ad dəyişir, məlumat qalır', en: '`RENAME`: a new name, the same data' },
  paragraphs: [
    {
      az: 'pis ad seçmisənsə, `RENAME COLUMN` sütunun, `RENAME TO` bütün cədvəlin adını dəyişir. sətirlərə heç nə olmur.',
      en: 'if you picked a bad name, `RENAME COLUMN` changes the name of a column, and `RENAME TO` the name of the whole table. nothing happens to the rows.',
    },
    {
      az: 'amma köhnə ad dərhal yox olur. onu işlədən hər sorğu, o cümlədən C# proqramındakı, həmin andan xəta verir. ona görə adı dəyişəndə kodu da onunla birlikdə dəyişirlər.',
      en: 'but the old name is gone at once. every query that uses it, also the ones in your C# program, gives an error from that moment on. so when a name changes, the code has to change with it.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri lövhələrin yerini dəyişir:', en: 'xəzri is swapping the signs:' },
  choices: [
    {
      label: { az: 'sütunun adı', en: 'the name of a column' },
      mood: 'smug',
      says: { az: '“name” getdi, “title” gəldi. heç kim görmədi!', en: '“name” is gone, “title” is here. nobody saw me!' },
      example: sql('ALTER TABLE drinks\nRENAME COLUMN name TO title;' + look, ' id | title  | price\n----+--------+-------\n  1 | tea    |  2.00\n  2 | coffee |  4.50\n  3 | cocoa  |  3.50'),
      meaning: {
        az: 'yalnız başlıq dəyişdi. sütunun tipi də, içindəkilər də olduğu kimi qaldı.',
        en: 'only the heading has changed. the type of the column and everything in it stayed as it was.',
      },
      Picture: NewColumnName,
    },
    {
      label: { az: 'cədvəlin adı', en: 'the name of the table' },
      mood: 'happy',
      says: { az: 'bütün lövhəni dəyişdim! indi menyudur!', en: 'i changed the whole sign! it’s a menu now!' },
      example: sql('ALTER TABLE drinks RENAME TO menu;\n\nSELECT * FROM menu;', wholeMenu),
      meaning: {
        az: '`COLUMN` sözü yoxdur, deməli söhbət cədvəlin özündən gedir. bundan sonra onu `menu` adı ilə çağırırsan.',
        en: 'there is no word `COLUMN`, so this is about the table itself. from now on you call it by the name `menu`.',
      },
      Picture: NewTableName,
    },
    {
      label: { az: 'köhnə adla soruş', en: 'ask with the old name' },
      mood: 'shocked',
      says: { az: 'köhnə adı kim axtarır? onu dənizə atmışam!', en: 'who wants the old name? i threw it in the sea!' },
      example: sql('ALTER TABLE drinks\nRENAME COLUMN name TO title;\n\nSELECT name FROM drinks;', 'ERROR:  column "name" does not exist'),
      meaning: {
        az: '`ALTER` alındı, xəta axırıncı sətirdədir. köhnə sorğular təzə addan özləri xəbər tutmur, onları sən düzəltməlisən.',
        en: 'the `ALTER` worked, the error comes from the last line. old queries don’t find out about the new name by themselves, you have to correct them.',
      },
      Picture: OldNameIsGone,
    },
  ],
}

const textGlasses = "CREATE TABLE orders (drink text, glasses text);\nINSERT INTO orders VALUES ('tea', '2'), ('cocoa', '1');"

const changeType: Part = {
  title: { az: '`TYPE`: sütunun tipini dəyişmək', en: '`TYPE`: another type for a column' },
  paragraphs: [
    {
      az: '`ALTER COLUMN price TYPE ...` sütunun tipini dəyişir və içindəki hər dəyəri təzə tipə çevirir. dəyərlərdən heç olmasa biri çevrilə bilmirsə, heç nə dəyişmir, xəta alırsan.',
      en: '`ALTER COLUMN price TYPE ...` changes the type of a column and converts every value in it. if even one value can’t be converted, nothing changes and you get an error.',
    },
    {
      az: 'genişləndirmək rahatdır. daraltmaqda isə tələ var: `numeric`-dən `integer`-ə keçəndə qəpiklər sakitcə yuvarlaqlaşır, köhnə qiymətləri sonra geri almaq olmur.',
      en: 'making a type wider is safe. making it narrower is a trap: from `numeric` to `integer`, the cents are silently rounded away, and you can’t get the old prices back later.',
    },
    {
      az: 'mətndən ədədə keçəndə PostgreSQL özü qərar vermir, necə çevirəcəyini `USING` ilə sən deyirsən. böyük cədvəldə tip dəyişmək uzun çəkə bilər və bu müddətdə cədvəl başqalarına bağlı qalır.',
      en: 'from text to a number, PostgreSQL does not decide by itself: you tell it how to convert, with `USING`. in a big table a change of type can take long, and all that time the table is locked for everybody else.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran dəyərlərin izinə düşüb:', en: 'kamran is keeping an eye on the values:' },
  choices: [
    {
      label: { az: 'daha geniş tip', en: 'a wider type' },
      mood: 'smug',
      says: { az: '1500 manatlıq çay? bu işdə qızıl var!', en: 'tea for 1500 manat? there is gold in this case!' },
      example: sql("ALTER TABLE drinks\nALTER COLUMN price TYPE numeric(7, 2);\nINSERT INTO drinks (name, price)\nVALUES ('golden tea', 1500);" + look, ' id |    name    |  price\n----+------------+---------\n  1 | tea        |    2.00\n  2 | coffee     |    4.50\n  3 | cocoa      |    3.50\n  4 | golden tea | 1500.00'),
      meaning: {
        az: '`numeric(5, 2)`-yə 1500 sığmırdı. indi 7 rəqəmə yer var, köhnə qiymətlər isə dəyişmədi: genişlənən tipdə hamıya yer çatır.',
        en: '1500 did not fit into `numeric(5, 2)`. now there is room for 7 digits, and the old prices did not change: in a wider type, everything still fits.',
      },
      Picture: MoreRoom,
    },
    {
      label: { az: '`integer`-ə çevir', en: 'turn it into `integer`' },
      mood: 'shocked',
      says: { az: 'qəpiklər yoxa çıxıb! bunu kim edib?! …biz?', en: 'the cents are gone! who did this?! …we did?' },
      example: sql('ALTER TABLE drinks\nALTER COLUMN price TYPE integer;' + look, ' id |  name  | price\n----+--------+-------\n  1 | tea    |     2\n  2 | coffee |     5\n  3 | cocoa  |     4'),
      meaning: {
        az: 'xəta da, xəbərdarlıq da yoxdur: 4.50 oldu 5, 3.50 oldu 4. tipi yenə `numeric` etsən, 5.00 və 4.00 alacaqsan, köhnə qiymətlər qayıtmayacaq.',
        en: 'no error, no warning: 4.50 became 5, and 3.50 became 4. if you turn it back into `numeric`, you get 5.00 and 4.00, the old prices don’t return.',
      },
      Picture: LostCoins,
    },
    {
      label: { az: 'mətndən ədədə', en: 'from text to a number' },
      mood: 'furious',
      says: { az: 'dırnaqda iki var, amma sübut yoxdur!', en: 'there is a two in the quotes, but no proof!' },
      example: sql('ALTER TABLE orders\nALTER COLUMN glasses TYPE integer;', 'ERROR:  column "glasses" cannot be cast automatically to type integer', textGlasses),
      meaning: {
        az: 'cast “bir tipi başqasına çevirmək” deməkdir. sütun `text`-dir və içində ədəd kimi görünməyən nəsə ola bilər, ona görə PostgreSQL təxmin etmədi.',
        en: 'to cast means to turn one type into another. the column is a `text` and could hold something that is not a number, so PostgreSQL did not guess.',
      },
      Picture: DoesNotGuess,
    },
    {
      label: { az: '`USING` ilə', en: 'with `USING`' },
      mood: 'happy',
      says: { az: 'göstəriş var, sübut da var. iş bağlandı!', en: 'now i have my orders. case closed!' },
      example: sql('ALTER TABLE orders\nALTER COLUMN glasses TYPE integer\nUSING glasses::integer;\n\nSELECT * FROM orders;', ' drink | glasses\n-------+---------\n tea   |       2\n cocoa |       1', textGlasses),
      meaning: {
        az: '`glasses::integer` “bunu integer-ə çevir” deməkdir. sətirlərin birində `one` yazılsaydı, `invalid input syntax` xətası çıxar və cədvəl əvvəlki kimi qalardı.',
        en: '`glasses::integer` means “turn this into an integer”. if one of the rows said `one`, we would get the error `invalid input syntax`, and the table would stay as it was.',
      },
      Picture: ToldHow,
    },
  ],
}

const dropping: Part = {
  title: { az: '`DROP`: diqqət, zibil qutusu yoxdur!', en: '`DROP`: careful, there is no recycle bin!' },
  paragraphs: [
    {
      az: '`DROP COLUMN` sütunu içindəki dəyərlərlə birlikdə, `DROP TABLE` cədvəli bütün sətirləri ilə silir. “əminsən?” sualı yoxdur, “geri qaytar” düyməsi də.',
      en: '`DROP COLUMN` deletes a column with all its values, and `DROP TABLE` deletes a table with all its rows. nobody asks “are you sure?”, and there is no “undo” button.',
    },
    {
      az: 'ona görə əvvəl üç şeyə bax: hansı database-dəsən, bu məlumat kiməsə lazımdırmı, ehtiyat nüsxə (backup) varmı. əsl müştərilərin olduğu database-də belə əmrləri tələsik yazmırlar.',
      en: 'so check three things first: which database you are in, whether anybody needs this data, and whether there is a backup. in a database with real customers, nobody types such a command in a hurry.',
    },
    {
      az: '`DROP TABLE IF EXISTS` “varsa, sil” deməkdir: cədvəl yoxdursa, xəta vermir. təkrar-təkrar işə salınan hazırlıq faylları üçün rahatdır, amma varsa, yenə soruşmadan silir.',
      en: '`DROP TABLE IF EXISTS` means “delete it if it is there”: without the table there is no error. that is handy in setup files that run again and again, but if the table is there, it still goes without a question.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'diqqət! noxud yalnız məşq cədvəlini yeyir:', en: 'careful! noxud only eats a practice table:' },
  choices: [
    {
      label: same('`DROP COLUMN`'),
      mood: 'happy',
      says: { az: 'xırç. qiymətlər dadlı imiş. indi hər şey pulsuzdur!', en: 'crunch. tasty prices. now everything is free!' },
      example: sql('ALTER TABLE drinks DROP COLUMN price;' + look, ' id |  name\n----+--------\n  1 | tea\n  2 | coffee\n  3 | cocoa'),
      meaning: {
        az: 'sətirlər qaldı, qiymətlər isə getdi. sonra `ADD COLUMN price` yazsan, sütun qayıdar, içi yox: hamısı `NULL` olar.',
        en: 'the rows are still there, but the prices are gone. with `ADD COLUMN price` you would get the column back, but not what was in it: all `NULL`.',
      },
      Picture: ColumnGone,
    },
    {
      label: same('`DROP TABLE`'),
      mood: 'shocked',
      says: { az: 'boşqabı da yedim?!', en: 'did i eat the plate as well?!' },
      example: sql('DROP TABLE drinks;' + look, 'ERROR:  relation "drinks" does not exist'),
      meaning: {
        az: '`DROP` heç nə demədən işlədi. xəta `SELECT`-dəndir: artıq soruşmağa cədvəl yoxdur, sətirləri də onunla getdi.',
        en: 'the `DROP` worked without a word. the error comes from the `SELECT`: there is no table left to ask, and its rows went with it.',
      },
      Picture: TableGone,
    },
    {
      label: { az: '`IF EXISTS`, cədvəl yoxdur', en: '`IF EXISTS`, no table' },
      mood: 'smug',
      says: { az: 'yeməyə heç nə yoxdur? onda tox idim.', en: 'nothing to eat? i wasn’t hungry anyway.' },
      example: sql('DROP TABLE IF EXISTS drinks;', '', ''),
      meaning: {
        az: 'cədvəl onsuz da yox idi, ona görə əmr sakitcə keçdi. `IF EXISTS` olmasaydı, `table "drinks" does not exist` xətası çıxardı.',
        en: 'there was no such table, so the command simply passed. without the `IF EXISTS` we would get the error `table "drinks" does not exist`.',
      },
      Picture: NothingToDrop,
    },
  ],
}

const transaction: Part = {
  title: { az: 'transaction: əvvəl yoxla, sonra təsdiqlə', en: 'a transaction: try it first, confirm it later' },
  paragraphs: [
    {
      az: 'transaction bir neçə əmri bir paketə yığır. `BEGIN` paketi açır, `COMMIT` hamısını təsdiqləyir, `ROLLBACK` isə hamısını geri qaytarır: ya hamısı, ya heç biri.',
      en: 'a transaction puts several commands into one package. `BEGIN` opens it, `COMMIT` confirms all of it, and `ROLLBACK` takes all of it back: all or nothing.',
    },
    {
      az: 'PostgreSQL-də `ALTER TABLE` və `DROP TABLE` də bu paketə düşür. `BEGIN` yazmasan, hər əmr dərhal təsdiqlənir və `ROLLBACK`-in qaytaracağı heç nə olmur.',
      en: 'in PostgreSQL, `ALTER TABLE` and `DROP TABLE` can go into the package too. without a `BEGIN`, every command is confirmed at once, and there is nothing left for a `ROLLBACK` to take back.',
    },
    {
      az: 'buna hər yerdə arxalanma: MySQL-də `ALTER TABLE` və `DROP TABLE` paketi özü təsdiqləyir. real layihədə belə əmrləri fayllarda saxlayırlar, buna migration deyilir. Entity Framework mövzusunda görəcəksən.',
      en: 'don’t count on this everywhere: in MySQL, an `ALTER TABLE` or `DROP TABLE` confirms the package by itself. in real projects such commands are kept in files called migrations. you will meet them in the topic on Entity Framework.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma `COMMIT`-dən əvvəl fikirləşir:', en: 'dolma thinks before the `COMMIT`:' },
  choices: [
    {
      label: same('`ROLLBACK`'),
      mood: 'smug',
      says: { az: 'qaytar.', en: 'back.' },
      example: sql('BEGIN;\nDROP TABLE drinks;\nROLLBACK;' + look, wholeMenu),
      meaning: {
        az: 'cədvəl silinmişdi, `ROLLBACK` onu bütün sətirləri ilə qaytardı. riskli əmri belə sınamaq olar: `BEGIN`, əmr, `SELECT` ilə yoxlama, sonra qərar.',
        en: 'the table had been dropped, and `ROLLBACK` brought it back with all its rows. you can try a risky command like this: `BEGIN`, the command, a look with `SELECT`, and then decide.',
      },
      Picture: TakenBack,
    },
    {
      label: same('`COMMIT`'),
      mood: 'calm',
      says: { az: 'həmişəlik.', en: 'forever.' },
      example: sql('BEGIN;\nALTER TABLE drinks DROP COLUMN price;\nCOMMIT;' + look, ' id |  name\n----+--------\n  1 | tea\n  2 | coffee\n  3 | cocoa'),
      meaning: {
        az: '`COMMIT`-dən sonra dəyişiklik əsl olur, başqaları da onu görür. bundan sonra yazılan `ROLLBACK` artıq kömək etmir.',
        en: 'after the `COMMIT` the change is real, and others see it too. a `ROLLBACK` typed after that does not help any more.',
      },
      Picture: MadeReal,
    },
    {
      label: { az: 'ortada xəta', en: 'an error in the middle' },
      mood: 'shocked',
      says: { az: 'heç biri.', en: 'nothing.' },
      example: sql('BEGIN;\nALTER TABLE drinks ADD COLUMN hot boolean;\nALTER TABLE drinks DROP COLUMN prise;\nCOMMIT;\n\nSELECT hot FROM drinks;', 'ERROR:  column "prise" of relation "drinks" does not exist\nERROR:  column "hot" does not exist'),
      meaning: {
        az: '`prise` hərf səhvidir. paketdə bir əmr alınmadı, ona görə `COMMIT` bütün paketi geri qaytardı. `ADD COLUMN` özü düz idi, amma `hot` sütunu da yoxdur. yarımçıq cədvəl qalmır.',
        en: '`prise` is a typo. one command in the package failed, so the `COMMIT` took the whole package back. the `ADD COLUMN` was fine, but the column `hot` is not there either. you never end up with a half-changed table.',
      },
      Picture: OneBrokenStep,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'new-place', idea: 'add-column',
    question: { az: '`place` sütununda nə olacaq?', en: 'what will be in the column `place`?' },
    example: sql('CREATE TABLE tables (number integer);\nINSERT INTO tables VALUES (1), (2);\nALTER TABLE tables ADD COLUMN place text;\n\nSELECT * FROM tables;', ' number | place\n--------+-------\n      1 |\n      2 |', ''),
    options: [
      { az: 'hər iki sətirdə `NULL`', en: '`NULL` in both rows' },
      { az: 'hər iki sətirdə 0', en: 'a 0 in both rows' },
      { az: 'sətirlər silinəcək, cədvəl boş qalacaq', en: 'the rows are deleted, the table is empty' },
      { az: 'xəta, dolu cədvələ sütun əlavə olunmur', en: 'an error, the table already has rows' },
    ],
    explanation: {
      az: 'sətirlər qalır. `DEFAULT` verilmədiyi üçün köhnə sətirlərdə dəyər yoxdur, yəni `NULL`.',
      en: 'the rows stay. there is no `DEFAULT`, so the old rows have no value in the new column, which means `NULL`.',
    },
  },
  {
    kind: 'choice', id: 'late-default', idea: 'add-column',
    question: { az: 'axırda samonun və lalənin `sugar` dəyəri nədir?', en: 'what is the `sugar` of samo and of lalə at the end?' },
    example: sql("CREATE TABLE cups (owner text, sugar integer);\nINSERT INTO cups VALUES ('samo', NULL);\n\nALTER TABLE cups\nALTER COLUMN sugar SET DEFAULT 2;\nINSERT INTO cups (owner) VALUES ('lale');\n\nSELECT * FROM cups;", ' owner | sugar\n-------+-------\n samo  |\n lale  |     2', ''),
    options: [
      { az: 'samo `NULL`, lalə 2', en: 'samo `NULL`, lalə 2' },
      { az: 'samo 2, lalə 2', en: 'samo 2, lalə 2' },
      { az: 'samo 2, lalə `NULL`', en: 'samo 2, lalə `NULL`' },
      { az: 'samo 0, lalə 2', en: 'samo 0, lalə 2' },
    ],
    explanation: {
      az: '`SET DEFAULT` keçmişə toxunmur. lalənin sətri ondan sonra gəldi və `sugar` yazılmadı, ona görə 2 aldı.',
      en: '`SET DEFAULT` does not touch the past. the row of lalə came after it and did not mention `sugar`, so it got the 2.',
    },
  },
  {
    kind: 'choice', id: 'cakes-to-integer', idea: 'type',
    question: { az: 'sütun `integer` olandan sonra çəkilər necə görünəcək?', en: 'what do the weights look like after the column becomes an `integer`?' },
    example: sql('CREATE TABLE cakes (weight numeric(4, 1));\nINSERT INTO cakes VALUES (3.4), (2.6);\nALTER TABLE cakes\nALTER COLUMN weight TYPE integer;\n\nSELECT * FROM cakes;', ' weight\n--------\n      3\n      3', ''),
    options: [
      { az: '3 və 3', en: '3 and 3' },
      { az: '3 və 2', en: '3 and 2' },
      { az: '3.4 və 2.6', en: '3.4 and 2.6' },
      { az: 'heç biri, xəta olacaq', en: 'none, there is an error' },
    ],
    explanation: {
      az: 'dəyərlər kəsilmir, yuvarlaqlaşdırılır: 3.4 aşağı, 2.6 yuxarı. xəbərdarlıq isə olmur.',
      en: 'the values are not cut off, they are rounded: 3.4 goes down and 2.6 goes up. and there is no warning.',
    },
  },
  {
    kind: 'choice', id: 'phone-to-mobile', idea: 'rename',
    question: { az: '`guests` cədvəlində `phone` sütununun adını `mobile` etdin. C# proqramında `SELECT phone FROM guests` qalıb. nə baş verəcək?', en: 'you renamed the column `phone` in `guests` to `mobile`. your C# program still says `SELECT phone FROM guests`. what happens?' },
    options: [
      { az: 'xəta: `phone` adlı sütun yoxdur', en: 'an error: there is no column `phone`' },
      { az: 'işləyəcək, database köhnə adı xatırlayır', en: 'it works, the database remembers the old name' },
      { az: 'hər sətirdə `NULL` qayıdacaq', en: 'it returns `NULL` for every row' },
      { az: 'proqram təzə adı özü tapacaq', en: 'the program finds the new name by itself' },
    ],
    explanation: {
      az: '`RENAME`-dən sonra köhnə ad yoxdur. sorğunu da dəyişmək lazımdır.',
      en: 'after the `RENAME`, the old name does not exist. the query has to change as well.',
    },
  },
  {
    kind: 'choice', id: 'text-bills', idea: 'type',
    question: { az: '`total` sütunu `text`-dir, içində `\'12\'` və `\'7\'` var. onu `integer` etmək üçün hansı əmr işləyir?', en: 'the column `total` is a `text` and holds `\'12\'` and `\'7\'`. which command turns it into an `integer`?' },
    options: [
      same('`ALTER TABLE bills ALTER COLUMN total TYPE integer USING total::integer;`'),
      same('`ALTER TABLE bills ALTER COLUMN total TYPE integer;`'),
      same('`ALTER TABLE bills ADD COLUMN total integer;`'),
      same('`ALTER TABLE bills RENAME COLUMN total TO integer USING total::integer;`'),
    ],
    explanation: {
      az: 'mətndən ədədə PostgreSQL özü keçmir, `USING` ona yolu deyir. `ADD COLUMN` “artıq var” xətası verər, `RENAME` isə tipə toxunmur, yalnız adı dəyişir, ona görə `USING` da qəbul etmir.',
      en: 'PostgreSQL does not go from text to a number by itself, `USING` tells it how. `ADD COLUMN` would complain that the column already exists, and `RENAME` only changes the name, not the type, so it does not accept a `USING`.',
    },
  },
  {
    kind: 'choice', id: 'mimi-or-not', idea: 'transaction',
    question: { az: 'axırda cədvəldə nə var?', en: 'what is in the table at the end?' },
    example: sql("CREATE TABLE cats (name text);\nINSERT INTO cats VALUES ('pasha');\nBEGIN;\nINSERT INTO cats VALUES ('mimi');\nALTER TABLE cats ADD COLUMN age integer;\nROLLBACK;\n\nSELECT * FROM cats;", ' name\n-------\n pasha', ''),
    options: [
      { az: 'yalnız `pasha`, `age` sütunu yoxdur', en: 'only `pasha`, and no column `age`' },
      { az: '`pasha` və `mimi`, `age` sütunu yoxdur', en: '`pasha` and `mimi`, but no column `age`' },
      { az: 'yalnız `pasha`, `age` sütunu da var', en: 'only `pasha`, and a column `age`' },
      { az: 'heç nə, bütün cədvəl geri qayıtdı', en: 'nothing, the whole table was taken back' },
    ],
    explanation: {
      az: '`ROLLBACK` əmri `BEGIN`-dən sonrakı hər şeyi qaytarır: sətri də, sütunu da. `pasha` isə `BEGIN`-dən əvvəl yazılmışdı.',
      en: '`ROLLBACK` takes back everything after the `BEGIN`: the row and the column. `pasha` was written before it.',
    },
  },
  {
    kind: 'choice', id: 'drop-email', idea: 'drop',
    question: { az: '`BEGIN` yazmadan `ALTER TABLE guests DROP COLUMN email;` işlətdin, sonra peşman oldun. e-poçtları necə qaytarmaq olar?', en: 'you ran `ALTER TABLE guests DROP COLUMN email;` without a `BEGIN`, and now you regret it. how do you get the emails back?' },
    options: [
      { az: 'yalnız ehtiyat nüsxədən (backup)', en: 'only from a backup' },
      { az: '`ROLLBACK;` yazmaqla', en: 'by typing `ROLLBACK;`' },
      { az: '`ADD COLUMN email text;` yazmaqla', en: 'by typing `ADD COLUMN email text;`' },
      { az: '`RENAME COLUMN` ilə köhnə adı verməklə', en: 'by using `RENAME COLUMN` with the old name' },
    ],
    explanation: {
      az: '`BEGIN` olmayanda əmr dərhal təsdiqlənir, `ROLLBACK` gecikir. `ADD COLUMN` isə eyni adlı, amma boş sütun yaradar.',
      en: 'without a `BEGIN` the command is confirmed at once, and a `ROLLBACK` comes too late. `ADD COLUMN` would give you a column with the same name, but an empty one.',
    },
  },
  {
    kind: 'choice', id: 'if-exists', idea: 'drop',
    question: { az: '`rooms` cədvəli var və içində 50 sətir var. `DROP TABLE IF EXISTS rooms;` nə edəcək?', en: 'there is a table `rooms` with 50 rows. what does `DROP TABLE IF EXISTS rooms;` do?' },
    options: [
      { az: 'cədvəli 50 sətirlə birlikdə siləcək', en: 'it deletes the table with its 50 rows' },
      { az: 'heç nə, çünki cədvəl boş deyil', en: 'nothing, because the table is not empty' },
      { az: 'əvvəl “əminsən?” soruşacaq', en: 'it asks “are you sure?” first' },
      { az: 'yalnız cədvəlin olub-olmadığını deyəcək', en: 'it only tells you whether the table is there' },
    ],
    explanation: {
      az: '`IF EXISTS` qoruyucu deyil: yalnız cədvəl olmayanda çıxan xətanı aradan götürür. cədvəl varsa, dolu olsa da silinir.',
      en: '`IF EXISTS` does not protect anything: it only avoids the error when there is no table. if there is one, it is deleted, full or not.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-why-alter', idea: 'add-column',
    question: { az: 'cədvəli silib təzədən yaratmaq əvəzinə niyə `ALTER TABLE` işlədirik?', en: 'why do we use `ALTER TABLE` instead of dropping the table and creating it again?' },
    options: [
      { az: 'quruluş dəyişir, sətirlər isə cədvəldə qalır', en: 'the structure changes while the rows stay in the table' },
      { az: 'çünki `CREATE TABLE` bir database-də bir dəfə işləyir', en: 'because `CREATE TABLE` only works once in a database' },
      { az: 'çünki `ALTER TABLE` hər dəyişikliyin nüsxəsini saxlayır', en: 'because `ALTER TABLE` keeps a backup of every change' },
    ],
    explanation: { az: '`DROP TABLE` bütün məlumatı da aparır. `ALTER TABLE` nüsxə saxlamır, amma sətirlərə dəymədən quruluşu dəyişir.', en: '`DROP TABLE` takes all the data along. `ALTER TABLE` keeps no backup, but it changes the structure without throwing the rows away.' },
  },
  {
    kind: 'choice', id: 'k-commit-rollback', idea: 'transaction',
    question: { az: '`COMMIT` ilə `ROLLBACK` arasında fərq nədir?', en: 'what is the difference between `COMMIT` and `ROLLBACK`?' },
    options: [
      { az: '`COMMIT` paketi təsdiqləyir, `ROLLBACK` geri qaytarır', en: '`COMMIT` confirms the package, `ROLLBACK` takes it back' },
      { az: '`COMMIT` paketi geri qaytarır, `ROLLBACK` təsdiqləyir', en: '`COMMIT` takes the package back, `ROLLBACK` confirms it' },
      { az: '`COMMIT` paketi açır, `ROLLBACK` onu bağlayır', en: '`COMMIT` opens the package, `ROLLBACK` closes it' },
    ],
    explanation: { az: 'paketi açan `BEGIN`-dir. qalan ikisindən biri onu bağlayır: ya hamısı qalır, ya heç biri.', en: 'the one that opens the package is `BEGIN`. one of the other two closes it: either everything stays, or nothing does.' },
  },
  {
    kind: 'choice', id: 'k-narrow-type', idea: 'type',
    question: { az: '`numeric(5, 2)`-dən `integer`-ə keçməyin təhlükəsi nədir?', en: 'what is dangerous about going from `numeric(5, 2)` to `integer`?' },
    options: [
      { az: 'dəyərlər səssizcə yuvarlaqlaşır və qayıtmır', en: 'the values are silently rounded and don’t come back' },
      { az: 'bütün dəyərlər `NULL` olur, sütun boşalır', en: 'all the values become `NULL`, and the column is empty' },
      { az: 'sütunun adı da dəyişir, sorğular sınır', en: 'the name of the column changes too, and queries break' },
    ],
    explanation: { az: 'xəta çıxmadığı üçün bunu gec görürlər. əvvəl `BEGIN` yaz, `SELECT` ilə yoxla, sonra təsdiqlə.', en: 'there is no error, so people notice it late. type `BEGIN` first, look with `SELECT`, and confirm after that.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'dolu cədvəli sökmürlər: `ALTER TABLE` ilə sütun əlavə edir, adını və tipini dəyişir, artığını silirsən, qalan məlumat isə yerində durur.',
    en: 'nobody tears down a full table: with `ALTER TABLE` you add columns, change their names and types and remove what you don’t need, while the rest of the data stays in place.',
  },
  opening: {
    cast: { left: 'samo', behind: 'lale', right: 'noxud' },
    Props: MenuProps,
    shots: [
      { seconds: 2, speaker: 'samo', text: { az: 'qonaq soruşur: kakao istidir?', en: 'a guest wants to know: is the cocoa hot?' }, moods: { samo: 'calm', noxud: 'sleepy' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'menyuda belə sütun yoxdur. sökək!', en: 'the menu has no column for that. tear it down!' }, moods: { noxud: 'happy', samo: 'shocked', lale: 'shocked' } },
      { seconds: 1.9, speaker: 'samo', text: { az: 'orada üç yüz sətir yazılıb!', en: 'there are three hundred rows in it!' }, moods: { samo: 'furious', noxud: 'calm', lale: 'shocked' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'iki yüz doxsan doqquz. ac idim.', en: 'two hundred and ninety-nine. i was hungry.' }, moods: { noxud: 'smug', samo: 'crying', lale: 'furious' } },
      { seconds: 2, speaker: 'lale', text: { az: 'sökmürük! bir sütun əlavə edirik!', en: 'nobody tears it down! we add a column!' }, moods: { lale: 'happy', samo: 'loving', noxud: 'shocked' } },
    ],
  },
  parts: [addColumn, rename, changeType, dropping, transaction],
  mistakes: [
    {
      title: { az: '`CREATE TABLE IF NOT EXISTS` ilə sütun əlavə etmək', en: 'adding a column with `CREATE TABLE IF NOT EXISTS`' },
      wrong: sql('CREATE TABLE IF NOT EXISTS drinks (\n  id integer,\n  name text,\n  price numeric(5, 2),\n  hot boolean\n);' + look, wholeMenu),
      right: sql('ALTER TABLE drinks ADD COLUMN hot boolean;' + look, ' id |  name  | price | hot\n----+--------+-------+-----\n  1 | tea    |  2.00 |\n  2 | coffee |  4.50 |\n  3 | cocoa  |  3.50 |'),
      why: {
        az: '`IF NOT EXISTS` “belə adlı cədvəl yoxdursa, yarat” deməkdir. `drinks` artıq var, ona görə əmr heç nə etmədi: sütunları müqayisə etmir, xəta da vermir.',
        en: '`IF NOT EXISTS` means “create it if there is no table with this name”. `drinks` is already there, so the command did nothing: it does not compare the columns, and it gives no error.',
      },
    },
    {
      title: { az: 'adı düzəltmək üçün cədvəli silmək', en: 'dropping a table to fix a name' },
      wrong: sql('DROP TABLE drinks;\nCREATE TABLE drinks (\n  title text,\n  price numeric(5, 2)\n);' + look, ' title | price\n-------+-------'),
      right: sql('ALTER TABLE drinks\nRENAME COLUMN name TO title;' + look, ' id | title  | price\n----+--------+-------\n  1 | tea    |  2.00\n  2 | coffee |  4.50\n  3 | cocoa  |  3.50'),
      why: {
        az: 'quruluş düzəldi, amma bütün menyu itdi. məşqdə bu, problem deyil, müştəriləri olan proqramda isə fəlakətdir.',
        en: 'the structure is right now, but the whole menu is lost. that does not matter in an exercise, but in a program with customers it is a disaster.',
      },
    },
  ],
  remember: {
    lines: [
      { az: '`ADD COLUMN`: köhnə sətirlərdə `NULL`, ya da onunla birgə yazılan `DEFAULT`', en: '`ADD COLUMN`: the old rows get `NULL`, or the `DEFAULT` written with it' },
      { az: '`SET DEFAULT` yalnız gələcək sətirlər üçündür', en: '`SET DEFAULT` is only for future rows' },
      { az: '`RENAME COLUMN ... TO ...`: məlumat qalır, köhnə ad yox olur', en: '`RENAME COLUMN ... TO ...`: the data stays, the old name is gone' },
      { az: '`ALTER COLUMN ... TYPE ...`: daralan tip dəyərləri yuvarlaqlaşdıra bilər', en: '`ALTER COLUMN ... TYPE ...`: a narrower type can round your values' },
      { az: 'mətndən ədədə: `USING glasses::integer`', en: 'from text to a number: `USING glasses::integer`' },
      { az: 'diqqət: `DROP` soruşmadan, həmişəlik silir', en: 'careful: `DROP` deletes for good, without a question' },
      { az: '`BEGIN` … yoxla … `COMMIT` və ya `ROLLBACK`', en: '`BEGIN` … check … `COMMIT` or `ROLLBACK`' },
    ],
    example: sql('BEGIN;\nALTER TABLE drinks ADD COLUMN hot boolean;\nALTER TABLE drinks\nRENAME COLUMN name TO title;\nCOMMIT;' + look, ' id | title  | price | hot\n----+--------+-------+-----\n  1 | tea    |  2.00 |\n  2 | coffee |  4.50 |\n  3 | cocoa  |  3.50 |'),
  },
  game: {
    kind: 'serve',
    task: { az: 'hər müştəriyə istədiyi əmri ver.', en: 'give every customer the command they need.' },
    customers: [
      { who: 'kamran', order: { az: '`guests` cədvəlində telefon üçün yer yoxdur. adlar qalsın!', en: 'the table `guests` has no place for a phone. keep the names!' }, answers: [same('`ADD COLUMN phone text`'), same('`SET DEFAULT phone`'), same('`CREATE TABLE phone`')] },
      { who: 'xezri', order: { az: '“nmae” yazılıb. bunu mən etməmişəm! düzəldin.', en: 'it says “nmae”. it wasn’t me! please fix it.' }, answers: [same('`RENAME COLUMN nmae TO name`'), same('`DROP COLUMN nmae`'), same('`ADD COLUMN name text`')] },
      { who: 'samo', order: { az: '`numeric(5, 2)`-yə 1200 sığmır. yer açın!', en: '1200 does not fit into `numeric(5, 2)`. make room!' }, answers: [same('`TYPE numeric(7, 2)`'), same('`TYPE numeric(4, 2)`'), same('`SET DEFAULT 1200`')] },
      { who: 'noxud', order: { az: '`BEGIN`-dən sonra səhv cədvəli yedim! qaytarın!', en: 'after `BEGIN` i ate the wrong table! bring it back!' }, answers: [same('`ROLLBACK`'), same('`COMMIT`'), same('`DROP TABLE IF EXISTS`')] },
      { who: 'nergiz', order: { az: 'bundan sonra yazılan sifarişlərdə stəkan sayı 1 olsun.', en: 'orders from now on should start with 1 glass.' }, answers: [same('`SET DEFAULT 1`'), same('`TYPE integer`'), same('`RENAME TO 1`')] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'PostgreSQL: modifying tables', url: 'https://www.postgresql.org/docs/16/ddl-alter.html' },
    { title: 'PostgreSQL: ALTER TABLE', url: 'https://www.postgresql.org/docs/16/sql-altertable.html' },
    { title: 'PostgreSQL: DROP TABLE', url: 'https://www.postgresql.org/docs/16/sql-droptable.html' },
    { title: 'PostgreSQL: transactions', url: 'https://www.postgresql.org/docs/16/tutorial-transactions.html' },
    { title: 'MySQL: statements that commit by themselves', url: 'https://dev.mysql.com/doc/refman/8.4/en/implicit-commit.html' },
  ],
}
