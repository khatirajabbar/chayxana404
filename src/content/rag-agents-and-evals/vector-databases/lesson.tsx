import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import { csharp } from '../../ai-apps-with-dotnet/fakeModel'
import {
  BothShelves, EasyWish, FewJars, FilterFirst, FilterLate, FullDisk, JarsProps, ManyJars, MissedJar, NearestTwo, NoCollection, NoOwner,
  OneRecord, Postgres, Replaced, TwoHits, TwoIndexes, WrongSize,
} from './pictures'

const same = (both: string): LocalizedText => ({ az: both, en: both })
const sql = (code: string): Example => ({ language: 'sql', code })

// ---- part 1 ----

const multiply = (texts: string) => `int texts = ${texts};
int numbers = 1536; // in one vector
Console.WriteLine(texts * numbers);`

const why: Part = {
  title: { az: 'niyə adi siyahı bəs etmir?', en: 'why is a plain list not enough?' },
  paragraphs: [
    {
      az: '“vector embedding və semantik axtarış” dərsində sorğunu hər vektorla bir-bir tutuşdurduq. üç yeməklə bu, görünmür. mətn çoxaldıqca isə hər sual daha çox hesab deməkdir.',
      en: 'in “vector embeddings and semantic search” we compared the question with every vector, one after the other. with three dishes nobody notices. but the more texts there are, the more work every question is.',
    },
    {
      az: 'siyahı həm də proqramın yaddaşındadır: proqram bağlandı, vektorlar getdi. onları yenidən hazırlamaq vaxt, ödənişli modeldə pul da aparır.',
      en: 'the list also lives in the memory of the program: close the program, and the vectors are gone. making them again takes time, and with a paid model money too.',
    },
    {
      az: 'vector database vektoru mətni və başqa məlumatı ilə birlikdə saxlayan və ən yaxınları tapan bazadır. ayrıca proqram ola bilər (Qdrant, Milvus), bildiyin bazaya əlavə də (PostgreSQL üçün pgvector, SQLite üçün sqlite-vec).',
      en: 'a vector database stores the vector together with its text and other data, and finds the nearest ones. it can be a program of its own (Qdrant, Milvus) or an addition to a database you know (pgvector for PostgreSQL, sqlite-vec for SQLite).',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə hər sualda bütün bankalara baxır. rəfdə neçə banka olsun?', en: 'lalə looks at every jar for every question. how many jars are on the shelf?' },
  choices: [
    {
      label: same('1 000'),
      mood: 'calm',
      says: { az: 'min banka. bir çay içimi.', en: 'a thousand jars. that takes one tea.' },
      example: csharp(multiply('1000'), '1536000'),
      meaning: {
        az: 'bir sual üçün 1.5 milyondan çox ədəd oxunur. kompüter üçün azdır: kiçik proqramda adi siyahı ilə başlamaq olar.',
        en: 'one question reads more than 1.5 million numbers. for a computer that is little: a small program can start with a plain list.',
      },
      Picture: FewJars,
    },
    {
      label: same('1 000 000'),
      mood: 'crying',
      says: { az: 'bir milyon! sabaha qədər süzərəm.', en: 'a million! i will be here all night.' },
      example: csharp(multiply('1000000'), '1536000000'),
      meaning: {
        az: 'mətn min dəfə çoxaldı, iş də min dəfə. hər sual indi bir milyard yarımdan çox ədəd oxuyur, qonaqlar isə eyni anda sual verir.',
        en: 'a thousand times more texts, a thousand times more work. every question now reads more than one and a half billion numbers, and guests ask at the same time.',
      },
      Picture: ManyJars,
    },
    {
      label: { az: 'nə qədər yer tutur?', en: 'how much space is that?' },
      mood: 'shocked',
      says: { az: 'bankalar bitdi, indi də rəf yoxdur?', en: 'done with the jars, and now there is no shelf?' },
      example: csharp('long texts = 1000000;\nint numbers = 1536; // in one vector\nint bytes = 4;      // in one float\nConsole.WriteLine(texts * numbers * bytes);', '6144000000'),
      meaning: {
        az: 'təxminən 6.1 GB, mətnlərin özü hələ bunun içində deyil. nəticə `int`-ə sığmır, ona görə `texts` daha böyük ədədlər üçün olan `long` tipindədir.',
        en: 'about 6.1 GB, and the texts themselves are not even in it. the result doesn’t fit into an `int`, so `texts` is a `long`, a type for larger numbers.',
      },
      Picture: FullDisk,
    },
  ],
}

// ---- part 2 ----

const memoryHead = `#:package CommunityToolkit.VectorData.InMemory@1.0.2
#:property PublishAot=false
using CommunityToolkit.VectorData.InMemory;
using Microsoft.Extensions.VectorData;

`
const dishClass = `class Dish
{
    [VectorStoreKey]
    public int Id { get; set; }

    [VectorStoreData]
    public string Name { get; set; } = "";

    [VectorStoreVector(3)]
    public float[] Embedding { get; set; } = [];
}`
const open = `var store = new InMemoryVectorStore();
var menu =
    store.GetCollection<int, Dish>("menu");
`
const create = 'await menu.EnsureCollectionExistsAsync();\n'
const addDish = (id: number, name: string, numbers: string) => `await menu.UpsertAsync(new Dish
{
    Id = ${id}, Name = "${name}",
    Embedding = [${numbers}],
});
`
const fill = addDish(1, 'tea', '9, 1, 0') + addDish(2, 'cocoa', '8, 7, 0') + addDish(3, 'ice cream', '0, 9, 0')
const memory = (before: string, shown: string, prints: string) => csharp(memoryHead + before + shown + '\n\n' + dishClass, prints, shown)

const createShown = `${open}${create}
${addDish(1, 'tea', '9, 1, 0')}
var dish = await menu.GetAsync(1);
Console.WriteLine(dish?.Name);`
const searchShown = `float[] wish = [9, 1, 0]; // something warm

await foreach (var hit in
    menu.SearchAsync(wish, top: 2))
{
    Console.WriteLine(
        $"{hit.Record.Name} {hit.Score:F2}");
}`
const replaceShown = `${addDish(1, 'green tea', '9, 0, 0')}
var dish = await menu.GetAsync(1);
Console.WriteLine(dish?.Name);`
const missingShown = `${open}
// no EnsureCollectionExistsAsync
${addDish(1, 'tea', '9, 1, 0').trimEnd()}`

const collection: Part = {
  title: { az: 'collection: vektor üçün cədvəl', en: 'a collection: a table for vectors' },
  paragraphs: [
    {
      az: 'vector database-də məlumat collection-da durur, bu, cədvəl kimi bir şeydir. hər record-da üç şey olur: açar (`Id`), adi məlumat (`Name`) və vektor (`Embedding`).',
      en: 'in a vector database the data stands in a collection, which is much like a table. every record holds three things: a key (`Id`), ordinary data (`Name`) and the vector (`Embedding`).',
    },
    {
      az: '.NET-də müxtəlif bazalar üçün ümumi class-lar var: `Microsoft.Extensions.VectorData`. burada onun yaddaşda işləyən variantını götürdük. o, sınaq üçündür: proqram bağlananda hər şey itir.',
      en: '.NET has common classes for different databases: `Microsoft.Extensions.VectorData`. here we took the version that works in memory. it is for trying things out: everything is gone when the program ends.',
    },
    {
      az: '`Upsert` “update” və “insert” sözlərindən düzəlib: bu açarla record yoxdursa, əlavə edir, varsa, yenisi ilə əvəz edir. collection-u isə əvvəlcə yaratmaq lazımdır. ədədləri yenə əllə yazmışıq: isti, şirin, internet.',
      en: '`Upsert` is made of “update” and “insert”: if there is no record with this key, it adds one, and if there is, the new one takes its place. the collection has to be created first. our numbers are hand-made again: warm, sweet, wifi.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz menyunu bazaya köçürür. nə edək?', en: 'nərgiz moves the menu into the database. what do we do?' },
  choices: [
    {
      label: { az: 'yarat və bir yemək yaz', en: 'create it and add a dish' },
      mood: 'calm',
      says: { az: 'bir çay. yazıldı. növbəti.', en: 'one tea. saved. next.' },
      example: memory('', createShown, 'tea'),
      meaning: {
        az: '`GetAsync(1)` açarla tapır, burada oxşarlıq lazım deyil. `?.` record tapılmayanda xəta əvəzinə `null` verir. `Dish` class-ı “bütün fayl”-dadır: kvadrat mötərizədəki sözlər (attribute-lar) açarı, məlumatı və 3 ədədlik vektoru göstərir.',
        en: '`GetAsync(1)` finds by key, no similarity needed. `?.` gives `null` instead of an error when no record is found. the class `Dish` is in “the whole file”: the words in square brackets (attributes) mark the key, the data and the vector with 3 numbers.',
      },
      Picture: OneRecord,
    },
    {
      label: { az: 'ən yaxın ikisini tap', en: 'find the nearest two' },
      mood: 'happy',
      says: { az: 'iki uyğun var. çay birincidir.', en: 'two that fit. tea is first.' },
      example: memory(open + create + fill + '\n', searchShown, 'tea 1.00\ncocoa 0.82'),
      meaning: {
        az: 'cosine similarity-ni indi biz yox, baza hesablayır. `await foreach` nəticələri gəldikcə bir-bir götürür.',
        en: 'the database now calculates the cosine similarity, not us. `await foreach` takes the results one by one as they come.',
      },
      Picture: TwoHits,
    },
    {
      label: { az: 'eyni `Id` ilə bir də yaz', en: 'write the same `Id` again' },
      mood: 'smug',
      says: { az: 'çay getdi, yaşıl çay gəldi. sakitcə.', en: 'tea is out, green tea is in. quietly.' },
      example: memory(open + create + fill + '\n', replaceShown, 'green tea'),
      meaning: {
        az: 'açar eynidir, ona görə köhnə record əvəz olundu, xəbərdarlıq da çıxmadı. mətn dəyişəndə bu, lazımdır: vektoru da yenisi ilə yaz, yoxsa axtarış köhnə mənanı tapar.',
        en: 'the key is the same, so the old record was replaced, without a warning. that is what you want when a text changes. write the new vector with it, or the search will go on finding the old meaning.',
      },
      Picture: Replaced,
    },
    {
      label: { az: 'collection-u yaratmadan', en: 'without creating the collection' },
      mood: 'shocked',
      says: { az: 'hara yazım? havaya?', en: 'write it where? in the air?' },
      example: memory('', missingShown, "Unhandled exception. Microsoft.Extensions.VectorData.VectorStoreException: Call to vector store failed. Collection 'menu' does not exist."),
      meaning: {
        az: '`GetCollection` yalnız ad verir, heç nə yaratmır. `EnsureCollectionExistsAsync` collection yoxdursa yaradır, varsa, ona dəymir.',
        en: '`GetCollection` only names it and creates nothing. `EnsureCollectionExistsAsync` creates the collection if it is missing and leaves it alone if it is there.',
      },
      Picture: NoCollection,
    },
  ],
}

// ---- part 3 ----

const sqliteHead = `#:package Microsoft.Data.Sqlite@11.0.1
#:package sqlite-vec@0.1.7-alpha.2.1
#:property PublishAot=false
using Microsoft.Data.Sqlite;

using var db =
    new SqliteConnection("Data Source=:memory:");
db.Open();
db.LoadExtension("vec0");

`
const runMethod = `

// Sends the SQL and prints every row of the answer.
void Run(string sql)
{
    using var command = db.CreateCommand();
    command.CommandText = sql;
    using var reader = command.ExecuteReader();
    while (reader.Read())
    {
        var row = new object[reader.FieldCount];
        reader.GetValues(row);
        Console.WriteLine(string.Join(" | ", row));
    }
}`
const sqlite = (before: string, shown: string, prints: string) => csharp(sqliteHead + before + shown + runMethod, prints, shown)
const menuTable = `Run("""
    CREATE VIRTUAL TABLE menu USING vec0(
        id INTEGER PRIMARY KEY,
        name TEXT,
        embedding float[3]
            distance_metric=cosine)
    """);
Run("""
    INSERT INTO menu (name, embedding) VALUES
        ('tea', '[9, 1, 0]'),
        ('cocoa', '[8, 7, 0]'),
        ('ice cream', '[0, 9, 0]')
    """);`
const nearestSql = (k: number) => `Run("""
    SELECT name, round(distance, 2)
    FROM menu
    WHERE embedding MATCH '[9, 1, 0]'
      AND k = ${k}
    ORDER BY distance
    """);`
const countRows = '\nRun("SELECT count(*) FROM menu");'
const wrongSizeShown = `Run("""
    INSERT INTO menu (name, embedding)
    VALUES ('juice', '[1, 8]')
    """);`

const inSql: Part = {
  title: { az: 'eyni şey SQL ilə', en: 'the same in SQL' },
  paragraphs: [
    {
      az: 'vektoru adi bazada da saxlamaq olar. onda menyu, sifarişlər və vektorlar bir yerdə durur, ikinci baza lazım olmur. sütunun tipi vektorun ölçüsünü deyir: `float[3]` üç ədəd deməkdir. bu ölçünü mətnin uzunluğu yox, embedding modeli müəyyən edir.',
      en: 'an ordinary database can hold vectors too. then the menu, the orders and the vectors stay in one place, and there is no second database to look after. the type of the column gives the size of the vector: `float[3]` means three numbers. the embedding model decides this size, not the length of the text.',
    },
    {
      az: 'diqqət: SQL-də çox vaxt oxşarlıq yox, məsafə (distance) alınır. cosine məsafəsi 1 - oxşarlıqdır: 0 eyni istiqamətdir. deməli burada kiçik ədəd yaxşıdır və sıra kiçikdən böyüyə gedir.',
      en: 'careful: in SQL you often get a distance and not a similarity. the cosine distance is 1 - similarity: 0 is the same direction. so here a small number is good, and the order goes from small to large.',
    },
    {
      az: 'nümunələr SQLite-ın sqlite-vec əlavəsi ilə həqiqətən işləyib. işlətdiyimiz alpha, yəni erkən sınaq versiyasıdır: hələ 1.0-a çatmayıb və dəyişə bilər. `distance_metric=cosine` məsafəni cosine ilə ölçməsini deyir. PostgreSQL-də eyni işi pgvector görür.',
      en: 'the examples really ran, with the addition sqlite-vec for SQLite. we used an alpha, an early test version: it has not reached 1.0 yet and may change. `distance_metric=cosine` tells it to measure the distance with cosine. in PostgreSQL, pgvector does the same job.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran bazanı SQL ilə sorğu-sual edir. nə soruşsun?', en: 'kamran questions the database in SQL. what is the question?' },
  choices: [
    {
      label: { az: 'cədvəli qur', en: 'set up the table' },
      mood: 'calm',
      says: { az: 'üç şahid. hərəsinin üç ədədi var.', en: 'three witnesses. three numbers each.' },
      example: sqlite('', menuTable + countRows, '3'),
      meaning: {
        az: '`VIRTUAL TABLE … USING vec0` cədvəli sqlite-vec-in idarə etdiyini deyir. vektor mətn kimi yazılır. `Run` bizim kiçik method-dur: SQL-i göndərir və sətirləri çap edir.',
        en: '`VIRTUAL TABLE … USING vec0` says that sqlite-vec looks after this table. a vector is written as text. `Run` is a small method of ours: it sends the SQL and prints the rows.',
      },
      Picture: OneRecord,
    },
    {
      label: { az: 'ən yaxın ikisi', en: 'the nearest two' },
      mood: 'smug',
      says: { az: 'məsafə sıfır! çay düz burada olub.', en: 'distance zero! tea was right here.' },
      example: sqlite(menuTable + '\n', nearestSql(2), 'tea | 0\ncocoa | 0.18'),
      meaning: {
        az: '`MATCH` “buna yaxın olanlar”, `k = 2` isə “iki dənə” deməkdir. kakaonun oxşarlığı 0.82 idi, məsafəsi 1 - 0.82 = 0.18.',
        en: '`MATCH` means “the ones near this”, `k = 2` means “two of them”. the similarity of cocoa was 0.82, so its distance is 1 - 0.82 = 0.18.',
      },
      Picture: NearestTwo,
    },
    {
      label: { az: 'iki ədədlik vektor yaz', en: 'insert a vector of two' },
      mood: 'furious',
      says: { az: 'üçüncü ədəd hanı? kim götürüb?!', en: 'where is the third number? who took it?!' },
      example: sqlite(menuTable + '\n', wrongSizeShown, `Unhandled exception. Microsoft.Data.Sqlite.SqliteException (0x80004005): SQLite Error 1: 'Dimension mismatch for inserted vector for the "embedding" column. Expected 3 dimensions but received 2.'.`),
      meaning: {
        az: 'sütun 3 ədəd gözləyir. belə xəta çox vaxt modelin dəyişdiyini göstərir. ölçü təsadüfən eyni olsa isə, xəta da çıxmaz, nəticələr mənasız olar.',
        en: 'the column expects 3 numbers. an error like this often means that the model was changed. but if the new size happens to be the same, there is no error, only results that make no sense.',
      },
      Picture: WrongSize,
    },
    {
      label: { az: 'PostgreSQL-də (pgvector)', en: 'in PostgreSQL (pgvector)' },
      mood: 'calm',
      says: { az: 'başqa şəhər, eyni iş.', en: 'another town, the same case.' },
      example: sql(`CREATE EXTENSION vector;

CREATE TABLE menu (
    id bigserial PRIMARY KEY,
    name text,
    embedding vector(3)
);

SELECT name,
    embedding <=> '[9, 1, 0]' AS distance
FROM menu
ORDER BY distance
LIMIT 2;`),
      meaning: {
        az: '`<=>` pgvector-də cosine məsafəsidir, k əvəzinə adi `LIMIT` yazılır. bu SQL-i biz işlətməmişik: pgvector ayrıca quraşdırılmalıdır, kursun bazasında isə yoxdur. ona görə nəticə göstərmirik.',
        en: '`<=>` is the cosine distance in pgvector, and an ordinary `LIMIT` takes the place of k. we did not run this SQL: pgvector has to be installed separately, and the database of this course doesn’t have it. so we show no result.',
      },
      Picture: Postgres,
    },
  ],
}

// ---- part 4 ----

const kindTable = `Run("""
    CREATE VIRTUAL TABLE menu USING vec0(
        name TEXT,
        kind TEXT,
        embedding float[3]
            distance_metric=cosine)
    """);
Run("""
    INSERT INTO menu (name, kind, embedding) VALUES
        ('tea', 'drink', '[9, 1, 0]'),
        ('green tea', 'drink', '[9, 0, 0]'),
        ('soup', 'food', '[8, 3, 0]'),
        ('ice cream', 'food', '[0, 9, 0]')
    """);
`
const filterFirst = `Run("""
    SELECT name
    FROM menu
    WHERE embedding MATCH '[9, 1, 0]'
      AND k = 2
      AND kind = 'food'
    ORDER BY distance
    """);`
const filterLate = `Run("""
    WITH nearest AS MATERIALIZED (
        SELECT name, kind
        FROM menu
        WHERE embedding MATCH '[9, 1, 0]'
          AND k = 2
    )
    SELECT name
    FROM nearest
    WHERE kind = 'food'
    """);`
const noteTable = `Run("""
    CREATE VIRTUAL TABLE notes USING vec0(
        owner TEXT,
        text TEXT,
        embedding float[2]
            distance_metric=cosine)
    """);
Run("""
    INSERT INTO notes (owner, text, embedding) VALUES
        ('dolma', 'my door code is 7031', '[9, 1]'),
        ('samo', 'i boil at eight', '[1, 9]')
    """);
`
const noOwner = `// samo asks: "what is my door code?"
Run("""
    SELECT owner, text
    FROM notes
    WHERE embedding MATCH '[9, 1]'
      AND k = 1
    """);`

const filters: Part = {
  title: { az: 'filtr: yaxın, amma uyğun olanlardan', en: 'filters: near, but only among the right ones' },
  paragraphs: [
    {
      az: 'vektorun yanında saxlanan adi məlumata metadata deyilir: növ, tarix, sahib. onunla axtarışı daraldırsan: “istiyə yaxın, amma yalnız yemək”.',
      en: 'the ordinary data stored next to a vector is called metadata: a kind, a date, an owner. it narrows the search: “close to warm, but only food”.',
    },
    {
      az: 'filtrin yeri vacibdir. əvvəl filtr, sonra ən yaxın k: uyğun olanların içindən seçilir. əvvəl ən yaxın k, sonra filtr: k nəticənin hamısı atıla bilər və heç nə qalmaz.',
      en: 'it matters when the filter runs. filter first and then take the nearest k: you choose among the right ones. take the nearest k first and filter then: all k may be thrown out, and nothing is left.',
    },
    {
      az: 'icazə də filtrdir. baza “bu kimindir?” sualını özü vermir: başqasının məlumatı mənaca yaxındırsa, onu da tapacaq. sahibi sorğuya proqram yazır, modeldən və ya qonağın sözündən götürmür.',
      en: 'permission is a filter too. the database doesn’t ask “whose is this?” by itself: if somebody else’s data is close in meaning, it will be found. the program puts the owner into the query, and never takes it from the model or from the words of the guest.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'qonaq “isti bir yemək” istəyir. noxud filtri nə vaxt işlətsin?', en: 'a guest wants “something warm to eat”. when does noxud use the filter?' },
  choices: [
    {
      label: { az: 'əvvəl filtr', en: 'filter first' },
      mood: 'happy',
      says: { az: 'şorba! yeməkdir! həm də isti!', en: 'soup! it’s food! and it’s warm!' },
      example: sqlite(kindTable, filterFirst, 'soup\nice cream'),
      meaning: {
        az: 'yalnız yeməklərin içindən ən yaxın ikisi seçildi. iki yemək var, ona görə dondurma da gəldi: top k uyğunluğa yox, saya baxır.',
        en: 'the nearest two were chosen among the food only. there are just two, so the ice cream came along: top k looks at the number and not at how well it fits.',
      },
      Picture: FilterFirst,
    },
    {
      label: { az: 'filtr sonda', en: 'filter last' },
      mood: 'crying',
      says: { az: 'iki çay gətirdim. yemək deyilmiş…', en: 'i brought two teas. turns out they are not food…' },
      example: sqlite(kindTable, filterLate, ''),
      meaning: {
        az: '`WITH nearest AS MATERIALIZED` mötərizədəki sorğunu əvvəlcə tamamlayır və nəticəsinə `nearest` adı verir. ən yaxın ikisi çay və yaşıl çay idi, filtr ikisini də atdı. şorba bazadadır, amma ona növbə çatmadı. xəta da çıxmadı.',
        en: '`WITH nearest AS MATERIALIZED` finishes the query in the brackets first and calls its result `nearest`. the nearest two were tea and green tea, and the filter threw out both. there is soup in the database, but its turn never came. there was no error either.',
      },
      Picture: FilterLate,
    },
    {
      label: { az: 'sahibi yazmağı unut', en: 'forget the owner' },
      mood: 'shocked',
      says: { az: 'dolmanın qapı kodunu bütün çayxanaya oxudum!', en: 'i read dolma’s door code out to the whole tea house!' },
      example: sqlite(noteTable, noOwner, 'dolma | my door code is 7031'),
      meaning: {
        az: 'samo öz kodunu soruşdu, ən yaxın qeyd isə dolmanınkıdır. sorğuya `AND owner = \'samo\'` lazımdır. real proqramda adı mətnə yapışdırmırlar, SQL parametri ilə verirlər.',
        en: 'samo asked for their own door code, but the nearest note is dolma’s. the query needs `AND owner = \'samo\'`. in a real program the name is not glued into the text, it is passed as an SQL parameter.',
      },
      Picture: NoOwner,
    },
  ],
}

// ---- part 5 ----

const shelfRecord = '\n\nrecord Shelf(int Center, int[] Jars);'
const shelfSearch = (wanted: number, opened: number) => `Shelf[] shelves =
    [new(2, [0, 1, 5]), new(9, [8, 9, 10])];
int wanted = ${wanted};
int opened = ${opened};

int found = shelves
    .OrderBy(s => Math.Abs(s.Center - wanted))
    .Take(opened)
    .SelectMany(s => s.Jars)
    .OrderBy(jar => Math.Abs(jar - wanted))
    .First();
Console.WriteLine(found);`
const shelf = (wanted: number, opened: number, prints: string) =>
  csharp(shelfSearch(wanted, opened) + shelfRecord, prints, shelfSearch(wanted, opened))

const indexes: Part = {
  title: { az: 'index: sürətli, amma təxmini', en: 'an index: fast, but approximate' },
  paragraphs: [
    {
      az: 'dəqiq axtarış hər vektora baxır. vektor index-i isə axtarışı daraldır, ona görə milyon vektorda da tez cavab vermək olur. əvəzində bəzən ən yaxın olanı buraxır. buna təxmini (approximate) axtarış deyilir.',
      en: 'an exact search looks at every vector. a vector index narrows the search, so an answer can come quickly even with a million vectors. the price: sometimes it misses the nearest one. this is called approximate search.',
    },
    {
      az: 'recall göstərir ki, həqiqətən ən yaxın olanların neçəsi tapıldı: 10-dan 9-u tapılıbsa, recall 0.9-dur. daha çox yerə baxsan, recall artır, sürət azalır.',
      en: 'recall says how many of the truly nearest were found: 9 out of 10 means a recall of 0.9. look in more places, and recall goes up while the speed goes down.',
    },
    {
      az: 'nümunəmiz özümüzün kiçik modelidir: vektor əvəzinə bir ədəd, index əvəzinə iki rəf. hər rəfin mərkəzi var, biz mərkəzi ən yaxın olan rəfi açırıq. `SelectMany` açılan rəflərin bankalarını bir siyahıya yığır.',
      en: 'our example is a small model of our own: one number instead of a vector, two shelves instead of an index. every shelf has a center, and we open the shelf whose center is nearest. `SelectMany` puts the jars of the opened shelves into one list.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri tələsir və bütün rəfləri açmaq istəmir. hansı ədədi axtarır?', en: 'xəzri is in a hurry and won’t open every shelf. which number is wanted?' },
  choices: [
    {
      label: { az: '9, bir rəf', en: '9, one shelf' },
      mood: 'happy',
      says: { az: 'vıyyy! tapdım! yarısına heç baxmadım!', en: 'whoosh! found it! didn’t even look at the other half!' },
      example: shelf(9, 1, '9'),
      meaning: {
        az: 'mərkəzi 9 olan rəf açıldı, altı bankadan üçünə baxıldı. cavab düzdür, iş isə iki dəfə azdır. `Math.Abs` fərqi mənfi işarəsiz verir.',
        en: 'the shelf with the center 9 was opened, and three jars out of six were checked. the answer is right for half the work. `Math.Abs` gives the difference without a minus.',
      },
      Picture: EasyWish,
    },
    {
      label: { az: '6, bir rəf', en: '6, one shelf' },
      mood: 'smug',
      says: { az: 'səkkiz! altıya yaxındır, nə fərqi?', en: 'eight! close enough to six, who cares?' },
      example: shelf(6, 1, '8'),
      meaning: {
        az: '9 mərkəzi 6-ya 2-dən yaxındır, ona görə sağdakı rəf açıldı. ən yaxın banka isə 5 idi, o biri rəfdə. xəta yoxdur, nəticə isə inandırıcı görünür.',
        en: 'the center 9 is nearer to 6 than the center 2, so the right shelf was opened. but the nearest jar was 5, on the other one. there is no error, and the result looks quite believable.',
      },
      Picture: MissedJar,
    },
    {
      label: { az: '6, iki rəf', en: '6, two shelves' },
      mood: 'calm',
      says: { az: 'yaxşı, yaxşı. ikisini də açdım. beş.', en: 'fine, fine. i opened both. it’s five.' },
      example: shelf(6, 2, '5'),
      meaning: {
        az: 'indi düzdür, amma bütün bankalara baxıldı: bu, dəqiq axtarışdır. real bazada rəf çoxdur, bir neçəsini açmaq aralıq yoldur.',
        en: 'now it is right, but every jar was checked: this is the exact search. a real database has many shelves, and opening a few of them is the middle way.',
      },
      Picture: BothShelves,
    },
    {
      label: { az: 'pgvector-də index', en: 'an index in pgvector' },
      mood: 'loving',
      says: { az: 'yollar! mənə yol verin, uçum!', en: 'paths! give me a path and i fly!' },
      example: sql(`-- without an index: exact search

CREATE INDEX ON menu
USING hnsw (embedding vector_cosine_ops);

-- or shelves like ours, called lists
CREATE INDEX ON menu
USING ivfflat (embedding vector_cosine_ops)
WITH (lists = 100);`),
      meaning: {
        az: 'pgvector standart olaraq dəqiq axtarır, təxmini axtarış index qoyanda başlayır. IVFFlat vektorları siyahılara bölür, HNSW isə qonşudan qonşuya gedən yollar (graph) qurur: sorğuda daha yaxşıdır, amma daha gec qurulur və çox yaddaş tutur. (bu SQL-i işlətməmişik, sənədlərdən götürmüşük.)',
        en: 'pgvector searches exactly by default, and the approximate search starts when you add an index. IVFFlat divides the vectors into lists. HNSW builds paths from neighbour to neighbour (a graph): it does better in queries, but it takes longer to build and needs more memory. (we did not run this SQL, it follows the documentation.)',
      },
      Picture: TwoIndexes,
    },
  ],
}

// ---- the quiz ----

const wrongOrder = `Run("""
    SELECT name
    FROM menu
    ORDER BY vec_distance_cosine(
        embedding, '[9, 1, 0]') DESC
    """);`

const savedTwice = `// SaveAsync calls UpsertAsync
await SaveAsync(1, "soup");
await SaveAsync(2, "bread");
await SaveAsync(1, "salad");

var one = await menu.GetAsync(1);
var two = await menu.GetAsync(2);
Console.WriteLine(one?.Name);
Console.WriteLine(two?.Name);`
const saveMethod = `

async Task SaveAsync(int id, string name)
{
    await menu.UpsertAsync(new Dish
    {
        Id = id, Name = name,
        Embedding = [1, 1, 0],
    });
}

`

const quiz: Question[] = [
  {
    kind: 'choice', id: 'what-is-stored', idea: 'why',
    question: { az: 'vector database-də bir record-da adətən nə olur?', en: 'what does one record of a vector database usually hold?' },
    options: [
      { az: 'açar, vektor və ona aid adi məlumat', en: 'a key, a vector and the ordinary data that belongs to it' },
      { az: 'yalnız vektor, mətn ondan geri oxunur', en: 'only the vector, the text is read back out of it' },
      { az: 'embedding modelinin özü və onun açarı', en: 'the embedding model itself, together with its API key' },
      { az: 'sual və modelin ona yazdığı cavab', en: 'a question and the answer that a model wrote for it' },
    ],
    explanation: {
      az: 'mətni vektordan birbaşa geri oxumaq olmur, ona görə göstərəcəyin mətni də yanında saxla.',
      en: 'you can’t simply read a text back out of its vector, so store the text you want to show next to it.',
    },
  },
  {
    kind: 'output', id: 'upsert-twice', idea: 'collection',
    example: csharp(memoryHead + open + create + '\n' + savedTwice + saveMethod + dishClass, 'salad\nbread', savedTwice),
    explanation: {
      az: 'üçüncü `Upsert` eyni açarla (1) gəldi, ona görə şorbanı əvəz etdi. 2 nömrəli record-a heç kim dəymədi.',
      en: 'the third `Upsert` came with the same key (1), so it replaced the soup. nobody touched record 2.',
    },
  },
  {
    kind: 'choice', id: 'distance-small', idea: 'distance',
    question: { az: 'SQL sorğusu cosine məsafəsi verdi: şərbət 0.03, çörək 0.71. hansı sorğuya daha yaxındır?', en: 'an SQL query returns the cosine distance: sherbet 0.03, bread 0.71. which is closer to the question?' },
    options: [
      { az: 'şərbət, çünki məsafə kiçikdir', en: 'sherbet, because its distance is small' },
      { az: 'çörək, çünki ədədi böyükdür', en: 'bread, because its number is larger' },
      { az: 'ikisi də eyni, ikisi də 1-dən azdır', en: 'both the same, both are below 1' },
      { az: 'bilmək olmaz, əvvəl index lazımdır', en: 'nobody can tell without an index' },
    ],
    explanation: {
      az: 'məsafə oxşarlığın əksidir: 0 eyni istiqamət deməkdir. oxşarlıqda isə böyük ədəd yaxşıdır.',
      en: 'distance is the reverse of similarity: 0 means the same direction. with a similarity, the large number is the good one.',
    },
  },
  {
    kind: 'choice', id: 'size-error', idea: 'distance',
    question: { az: 'dünənə qədər işləyirdi, bu gün baza yazır: “Expected 1536 dimensions but received 1024”. ən ağlabatan səbəb?', en: 'it worked until yesterday, today the database says “Expected 1536 dimensions but received 1024”. what is a likely reason?' },
    options: [
      { az: 'kimsə embedding modelini və ya onun ölçüsünü dəyişib', en: 'somebody changed the embedding model or its vector size' },
      { az: 'yeni mətn qısadır, ona görə vektoru da qısadır', en: 'the new text is shorter, so its vector is shorter too' },
      { az: 'bazada artıq 1536 record var, yer qalmayıb', en: 'the database already holds 1536 records and is full' },
      { az: 'axtarışda k çox böyük seçilib', en: 'the k of the search was set too large' },
    ],
    explanation: {
      az: 'vektorun ölçüsünü mətnin uzunluğu yox, model müəyyən edir. model dəyişibsə, bütün mətnləri yenidən çevirmək lazımdır.',
      en: 'the model decides the size of a vector, not the length of the text. after a change of model, all texts have to be embedded again.',
    },
  },
  {
    kind: 'choice', id: 'late-filter', idea: 'filter',
    question: { az: 'mağazada 40 qırmızı köynək var. “yay köynəyi, qırmızı” axtarışı ən yaxın 5 köynəyi götürür, sonra rəngə görə süzür və boş siyahı göstərir. niyə?', en: 'a shop has 40 red shirts. the search for “summer shirt, red” takes the nearest 5 shirts, then filters by colour and shows an empty list. why?' },
    options: [
      { az: 'ən yaxın 5-in heç biri qırmızı deyildi, filtr çox gec işlədi', en: 'none of the nearest 5 was red, and the filter came too late' },
      { az: 'vektor axtarışı ilə rəng filtrini birlikdə işlətmək olmur', en: 'a vector search can’t be used together with a filter' },
      { az: 'qırmızı köynəklərin vektoru bazada saxlanmır', en: 'the vectors of red shirts are not stored in a database' },
      { az: '5 köynək üçün baza həmişə index tələb edir', en: 'for 5 shirts the database always needs an index' },
    ],
    explanation: {
      az: 'filtr əvvəl işləsə, ən yaxın 5 yalnız qırmızıların içindən seçilər.',
      en: 'if the filter runs first, the nearest 5 are chosen among the red ones only.',
    },
  },
  {
    kind: 'choice', id: 'whose-letters', idea: 'filter',
    question: { az: 'proqram hər istifadəçinin öz məktublarında mənaya görə axtarır. başqasının məktubu çıxmasın deyə nə lazımdır?', en: 'a program searches every user’s own letters by meaning. what keeps the letters of others out of the results?' },
    options: [
      { az: 'sorğuda sahibə görə filtr, onu proqram qoyur', en: 'a filter by owner in the query, set by the program' },
      { az: 'daha böyük vektor, onda məktublar qarışmaz', en: 'larger vectors, so that the letters don’t mix' },
      { az: 'heç nə, baza kimin soruşduğunu özü bilir', en: 'nothing, the database knows by itself who is asking' },
      { az: 'k = 1, onda yalnız öz məktubu çıxar', en: 'k = 1, then only your own letter comes back' },
    ],
    explanation: {
      az: 'yaxınlıq sahibi tanımır. icazəni hər sorğuda proqram yoxlamalıdır.',
      en: 'closeness knows no owner. the program has to check the permission in every query.',
    },
  },
  {
    kind: 'output', id: 'shelf-four', idea: 'index',
    example: csharp(`Shelf[] shelves =
    [new(3, [1, 3, 7]), new(12, [9, 12, 15])];
int wanted = 8;

int found = shelves
    .OrderBy(s => Math.Abs(s.Center - wanted))
    .Take(1)
    .SelectMany(s => s.Jars)
    .OrderBy(jar => jar)
    .First();
Console.WriteLine(found);` + shelfRecord, '9', `Shelf[] shelves =
    [new(3, [1, 3, 7]), new(12, [9, 12, 15])];
int wanted = 8;

int found = shelves
    .OrderBy(s => Math.Abs(s.Center - wanted))
    .Take(1)
    .SelectMany(s => s.Jars)
    .OrderBy(jar => jar)
    .First();
Console.WriteLine(found);`),
    explanation: {
      az: 'mərkəzlərə məsafə 5 və 4-dür, ona görə yalnız ikinci rəf açılır. onun ən kiçik bankası 9-dur.',
      en: 'the distances to the centers are 5 and 4, so only the second shelf is opened. its smallest jar is 9.',
    },
  },
  {
    kind: 'choice', id: 'recall-low', idea: 'index',
    question: { az: 'index qoyduqdan sonra axtarış tezləşdi, amma bəzən ən uyğun mətn siyahıda olmur. bu nədir?', en: 'with an index the search got faster, but sometimes the best text is missing from the list. what is going on?' },
    options: [
      { az: 'təxmini axtarışdır, daha çox yerə baxsa, recall artar', en: 'the search is approximate, and looking in more places raises the recall' },
      { az: 'index bəzi mətnləri silib, onları yenidən yazmaq lazımdır', en: 'the index has deleted some texts, and they must be written again' },
      { az: 'index yalnız açarla axtarışda işləyir, vektorda yox', en: 'an index only works for a search by key and not for vectors' },
      { az: 'recall sürətdir, o artanda nəticələr həmişə itir', en: 'recall is the speed, and when it goes up, results always get lost' },
    ],
    explanation: {
      az: 'mətnlər yerindədir, index yalnız hər yerə baxmır. sürətlə recall arasında seçim edirsən.',
      en: 'the texts are still there, the index doesn’t look everywhere. you choose between speed and recall.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-vector-db', idea: 'why',
    question: { az: 'vector database nə üçündür?', en: 'what is a vector database for?' },
    options: [
      { az: 'vektorları məlumatı ilə saxlayır və ən yaxınları tapır', en: 'it stores vectors with their data and finds the nearest ones' },
      { az: 'mətnləri yazır və suallara özü cavab verir', en: 'it writes texts and answers questions by itself' },
      { az: 'embedding modelini öyrədir və yeniləyir', en: 'it trains an embedding model and keeps it up to date' },
    ],
    explanation: { az: 'vektoru model hazırlayır, baza saxlayır və axtarır.', en: 'a model makes the vectors, the database stores and searches them.' },
  },
  {
    kind: 'choice', id: 'k-similarity-distance', idea: 'distance',
    question: { az: 'cosine oxşarlığı ilə cosine məsafəsi arasında fərq nədir?', en: 'what is the difference between cosine similarity and cosine distance?' },
    options: [
      { az: 'oxşarlıqda böyük ədəd yaxındır, məsafədə kiçik', en: 'with a similarity large means near, with a distance small does' },
      { az: 'oxşarlıq mətn üçündür, məsafə isə ədəd üçün', en: 'a similarity is for texts and a distance is for numbers' },
      { az: 'məsafə dəqiqdir, oxşarlıq isə təxmini', en: 'a distance is exact and a similarity is only approximate' },
    ],
    explanation: { az: 'məsafə = 1 - oxşarlıq. sıranın istiqamətini qarışdırsan, ən uzaq olanları alarsan.', en: 'distance = 1 - similarity. mix up the direction of the order, and you get the farthest ones.' },
  },
  {
    kind: 'choice', id: 'k-exact-approximate', idea: 'index',
    question: { az: 'dəqiq axtarış təxminidən nə ilə fərqlənir?', en: 'how does an exact search differ from an approximate one?' },
    options: [
      { az: 'dəqiq hamısına baxır, təxmini isə bir hissəsinə', en: 'exact looks at all of them, approximate at a part' },
      { az: 'dəqiq mənaya baxır, təxmini isə hərflərə', en: 'exact looks at the meaning, approximate at the letters' },
      { az: 'dəqiq bir nəticə verir, təxmini isə çox', en: 'exact returns one result, approximate returns many' },
    ],
    explanation: { az: 'təxmini axtarış daha sürətlidir, amma ən yaxın olanı bəzən buraxır.', en: 'the approximate search is faster, but it sometimes misses the nearest one.' },
  },
  {
    kind: 'choice', id: 'k-metadata', idea: 'filter',
    question: { az: 'metadata-ya görə filtr niyə lazımdır?', en: 'why do we need a filter by metadata?' },
    options: [
      { az: 'yaxınlıq növü, tarixi və sahibi tanımır', en: 'closeness knows nothing about kind, date or owner' },
      { az: 'filtrsiz baza vektorları saxlaya bilmir', en: 'without a filter the database can’t store vectors' },
      { az: 'filtr vektorları kiçildir və yer açır', en: 'the filter makes the vectors smaller and saves space' },
    ],
    explanation: { az: 'mənaca yaxın mətn köhnə də ola bilər, başqasının da.', en: 'a text that is close in meaning may be out of date, or belong to somebody else.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'vector database vektorları məlumatı ilə saxlayır və ən yaxın olanları tez tapır.',
    en: 'a vector database stores vectors with their data and finds the nearest ones fast.',
  },
  opening: {
    cast: { left: 'nergiz', behind: 'lale', right: 'xezri' },
    Props: JarsProps,
    shots: [
      { seconds: 2, speaker: 'nergiz', text: { az: 'isti bir şey tap.', en: 'find me something warm.' } },
      { seconds: 2.2, speaker: 'lale', text: { az: 'bir milyon bankam var. birincidən başlayıram.', en: 'i have a million jars. starting with the first.' }, moods: { lale: 'smug' } },
      { seconds: 2, speaker: 'nergiz', text: { az: 'mən qocalaram.', en: 'i will be old by then.' }, moods: { nergiz: 'shocked' } },
      { seconds: 2, speaker: 'xezri', text: { az: 'mən birbaşa istilərə uçuram! vıyyy!', en: 'i fly straight to the warm ones! whoosh!' }, moods: { xezri: 'happy' } },
      { seconds: 2, speaker: 'lale', text: { az: 'rəf düzülüb? kim icazə verdi?', en: 'the shelf is sorted? who said you could?' }, moods: { lale: 'shocked', xezri: 'smug' } },
    ],
  },
  parts: [why, collection, inSql, filters, indexes],
  mistakes: [
    {
      title: { az: 'məsafəni böyükdən kiçiyə düzmək', en: 'sorting a distance from large to small' },
      wrong: sqlite(menuTable + '\n', wrongOrder, 'ice cream\ncocoa\ntea'),
      right: sqlite(menuTable + '\n', wrongOrder.replace(' DESC', ''), 'tea\ncocoa\nice cream'),
      why: {
        az: '`vec_distance_cosine` sqlite-vec-də iki vektorun məsafəsini hesablayır. `DESC` oxşarlıq üçün düzdür, məsafə üçün yox. xəta çıxmır, amma siyahının başında ən uzaq olan durur.',
        en: '`vec_distance_cosine` of sqlite-vec calculates the distance of two vectors. `DESC` is right for a similarity and wrong for a distance. there is no error, but the farthest one stands at the top.',
      },
    },
    {
      title: { az: 'mətni dəyişib vektoru unutmaq', en: 'changing the text and forgetting the vector' },
      wrong: sql("UPDATE menu\nSET name = 'iced tea'\nWHERE id = 1;\n-- the vector still says \"warm\""),
      right: sql("UPDATE menu\nSET name = 'iced tea',\n    embedding = '[0, 2, 0]'\nWHERE id = 1;"),
      why: {
        az: 'axtarış mətnə yox, vektora baxır. mətn dəyişəndə vektoru yenidən hazırla və ikisini birlikdə yaz.',
        en: 'the search looks at the vector and not at the text. when a text changes, make its vector again and write both together.',
      },
    },
    {
      title: { az: 'yaddaşdakı bazaya həmişəlik güvənmək', en: 'trusting the in-memory store for good' },
      wrong: { language: 'csharp', code: 'var store = new InMemoryVectorStore();\n// restart the program: all gone' },
      right: { language: 'text', code: 'to try things out:\n  the in-memory store\nfor real guests:\n  a database that writes to disk' },
      why: {
        az: 'yaddaşdakı variant sınaq üçündür. proqram yenidən başlayanda vektorlar itir və onları yenidən hazırlamalı olursan.',
        en: 'the in-memory version is for trying things out. when the program restarts, the vectors are lost, and you have to make them again.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'vector database: açar + vektor + məlumat, və “ən yaxın k” axtarışı.', en: 'a vector database: key + vector + data, and a search for “the nearest k”.' },
      { az: 'ayrıca baza ola bilər, bildiyin bazaya əlavə də: pgvector, sqlite-vec.', en: 'it can be a database of its own or an addition to one you know: pgvector, sqlite-vec.' },
      { az: '`Upsert`: açar yoxdursa əlavə edir, varsa əvəz edir.', en: '`Upsert` adds a record, or replaces the one with the same key.' },
      { az: 'oxşarlıqda böyük yaxşıdır, məsafədə kiçik.', en: 'with a similarity large is good, with a distance small is good.' },
      { az: 'əvvəl filtr, sonra ən yaxın k. sahibi proqram yoxlayır.', en: 'filter first, then the nearest k. the program checks the owner.' },
      { az: 'index axtarışı sürətləndirir, amma təxmini edir: recall-a bax.', en: 'an index makes the search fast but approximate: watch the recall.' },
      { az: 'mətn və ya model dəyişdi, vektoru yenidən hazırla.', en: 'new text or new model: make the vector again.' },
    ],
  },
  game: {
    kind: 'bug',
    task: { az: 'qonaq isti yemək istəyir, siyahı isə bəzən boş gəlir. hansı sətir çox gec işləyir?', en: 'the guest wants warm food, but the list sometimes comes back empty. which line comes too late?' },
    example: {
      language: 'csharp',
      code: 'var found = menu\n    .OrderByDescending(dish =>\n        Cosine(wish, dish.Embedding))\n    .Take(2)\n    .Where(dish => dish.Kind == "food")\n    .ToList();',
    },
    bugLine: 5,
    explanation: {
      az: '`Where` çox gec işləyir: ən yaxın iki yemək yox, iki içki ola bilər, onda heç nə qalmır. filtr `Take`-dən əvvəl, ən yaxşısı ən başda olmalıdır.',
      en: '`Where` comes too late: the nearest two may both be drinks, and then nothing is left. the filter has to stand before `Take`, best at the very start.',
    },
    fixed: {
      language: 'csharp',
      code: 'var found = menu\n    .Where(dish => dish.Kind == "food")\n    .OrderByDescending(dish =>\n        Cosine(wish, dish.Embedding))\n    .Take(2)\n    .ToList();',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: vector databases for .NET AI apps', url: 'https://learn.microsoft.com/en-us/dotnet/ai/vector-stores/overview' },
    { title: 'pgvector', url: 'https://github.com/pgvector/pgvector' },
    { title: 'sqlite-vec: KNN queries', url: 'https://alexgarcia.xyz/sqlite-vec/features/knn.html' },
    { title: 'NuGet: CommunityToolkit.VectorData.InMemory', url: 'https://www.nuget.org/packages/CommunityToolkit.VectorData.InMemory' },
  ],
}
