import type { Lesson, Part, Question } from '../../types'
import { csharp, paper, same } from '../house'
import {
  AskPeople, BusRow, CheckableRow, EighteenPeople, EvenWindier, ForAClient, HalfOfThem, InsideABank, OwnProduct, QuietEvening, RumourProps,
  SixTables, Tax2026, Tax2027, Tax2028, TwoAverages, TwoKinds, WhoIsInside, WindyTable, YoungCompany,
} from './pictures'

// ---- part 1 ----

const employers: Part = {
  title: { az: 'proqramçını kim işə götürür?', en: 'who hires developers?' },
  paragraphs: [
    {
      az: 'eyni kodu çox fərqli yerlərdə yazmaq olar. product şirkəti öz proqramını yaradır və onu illərlə inkişaf etdirir. outsourcing şirkəti başqa şirkətlərin, yəni müştərilərin layihələrini yazır. bank, telekom və ya mağaza şəbəkəsinin əsas işi proqram deyil, amma çox vaxt öz IT şöbəsi olur.',
      en: 'you can write the same code in very different places. a product company makes its own program and develops it for years. an outsourcing company writes projects for other companies, its clients. for a bank, a telecom company or a chain of shops, software is not the main business, but they often have an IT department of their own.',
    },
    {
      az: 'dövlət qurumlarının da öz sistemləri və IT komandaları olur. startup yeni məhsul üçün hələ müştəri və iş modeli axtaran gənc şirkətdir. remote isə ayrıca növ deyil: evdən işləmək deməkdir, işəgötürən başqa ölkədə də ola bilər.',
      en: 'state institutions have their own systems and IT teams too. a startup is a young company that is still looking for customers and a business model for something new. remote is not a kind of company: it means that you work from home, and the employer may even be in another country.',
    },
    {
      az: 'növ sənə yaxşı və ya pis yer demir, amma hansı sualı verəcəyini deyir. eyni növ iki şirkət bir-birindən çox fərqlənə bilər. ona görə biz burada şirkət adı çəkmirik və heç kimi tövsiyə etmirik.',
      en: 'the kind does not tell you if a place is good or bad, but it tells you what to ask. two companies of the same kind can be very different. that is why we name no company here and recommend none.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo hər qapıda başqa sual verir. hansı qapı?', en: 'samo has another question for every door. which door?' },
  choices: [
    {
      label: { az: 'product şirkəti', en: 'a product company' },
      mood: 'calm',
      says: { az: 'eyni çayı on ildir dəmləyirəm. hər il daha yaxşı.', en: 'the same tea for ten years. better every year.' },
      example: paper('ask a product company:\n- who uses the product today?\n- how old is the code i will work on?\n- how often do you release?'),
      meaning: {
        az: 'burada bir kodla uzun müddət yaşayırsan. ona görə kodun yaşını, testləri və yeni versiyanın nə qədər tez-tez çıxdığını soruşmağa dəyər.',
        en: 'here you live with one code base for a long time. so it is worth asking about its age, its tests, and how often a new version comes out.',
      },
      Picture: OwnProduct,
    },
    {
      label: { az: 'outsourcing', en: 'outsourcing' },
      mood: 'happy',
      says: { az: 'bu gün toya, sabah ad gününə dəmləyirəm.', en: 'today i brew for a wedding, tomorrow for a birthday.' },
      example: paper('ask an outsourcing company:\n- how long is a usual project?\n- do i talk to the client myself?\n- what happens between two projects?'),
      meaning: {
        az: 'layihələr dəyişir, onlarla birlikdə komanda və texnologiya da dəyişə bilər. iki layihə arasında nə baş verdiyini əvvəlcədən bilmək yaxşıdır.',
        en: 'projects change, and with them maybe the team and the technology. it is good to know in advance what happens between two of them.',
      },
      Picture: ForAClient,
    },
    {
      label: { az: 'bankın IT şöbəsi', en: 'the IT of a bank' },
      mood: 'sleepy',
      says: { az: 'burada çayı üç nəfər imzalayır.', en: 'here three people sign for every tea.' },
      example: paper('ask a bank, a telecom, a shop chain:\n- which systems does your team own?\n- what do you build, what do you buy?\n- which steps before a release?'),
      meaning: {
        az: 'pulla və şəxsi məlumatla işləyən yerdə yoxlama və qaydalar adətən çox olur. nəyi özləri yazdıqlarını soruş: hazır sistem alıb yalnız ayarlayan şöbələr də var.',
        en: 'where money and personal data are involved, there are usually more checks and rules. ask what they write themselves: some departments buy a ready system and only set it up.',
      },
      Picture: InsideABank,
    },
    {
      label: same('startup'),
      mood: 'shocked',
      says: { az: 'aşpaz da mənəm, ofisiant da, musiqi də!', en: 'i am the cook, the waiter and the music!' },
      example: paper('ask a startup:\n- who pays for the product today?\n- for how many months is there money?\n- who will look at my code?'),
      meaning: {
        az: 'kiçik komandada çox şeyə toxunursan, amma məhsul hələ sınaqdadır. pulun neçə aya çatdığını soruşmaq ayıb deyil. işə yeni başlayırsansa, axırıncı sual daha da vacibdir.',
        en: 'in a small team you touch many things, but the product is still an experiment. it is fine to ask how many months the money will last. if this is your first job, the question about your code matters even more.',
      },
      Picture: YoungCompany,
    },
  ],
}

// ---- part 2 ----

const evening = (glasses: string) => `int[] glasses = { ${glasses} };
Array.Sort(glasses);
int middle = glasses.Length / 2;
Console.WriteLine(
    "average: " + glasses.Average());
Console.WriteLine(
    "median: " + glasses[middle]);`

const middleOne: Part = {
  title: { az: 'orta və median', en: 'average and median' },
  paragraphs: [
    {
      az: 'maaş haqqında yazılarda iki söz görəcəksən. orta (average): hamısını topla, saya böl. median: hamısını kiçikdən böyüyə düz, ortada durana bax. yarısı ondan az, yarısı ondan çoxdur (ona bərabər olanlar da ola bilər).',
      en: 'in articles about salaries you meet two words. the average: add everything up and divide by how many there are. the median: line everything up from small to big and look at the one in the middle. half are below it and half above (some may be equal to it).',
    },
    {
      az: 'bir nəhəng ədəd ortanı özünə çəkir, mediana isə az təsir edir. ona görə “adi adam nə qədər alır?” sualına çox vaxt median daha yaxşı cavab verir. elanda və ya məqalədə hansı yazıldığına bax.',
      en: 'one huge number pulls the average towards itself, but hardly moves the median. so the median is often the better answer to “what does an ordinary person get?”. check which of the two an article is talking about.',
    },
    {
      az: 'nümunədə pul yox, çay var: beş masa, hər masada içilən stəkanlar. `Array.Sort` düzür, `glasses.Length / 2` tək sayda dəyərin ortadakı yerini verir. dəyərlərin sayı cütdürsə, ortada iki ədəd qalır və median onların ortasıdır.',
      en: 'our example has tea instead of money: five tables, and the glasses each one drank. `Array.Sort` lines them up, and `glasses.Length / 2` is the place in the middle when the count is odd. with an even count two numbers stand in the middle, and the median is halfway between them.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri bir masada oturur. nə qədər içsin?', en: 'xəzri sits at one of the tables. how much tea?' },
  choices: [
    {
      label: { az: 'adi axşam', en: 'an ordinary evening' },
      mood: 'calm',
      says: { az: 'dörd stəkan. bu gün sakitəm.', en: 'four glasses. i am calm today.' },
      example: csharp(evening('4, 5, 3, 4, 4'), 'average: 4\nmedian: 4'),
      meaning: {
        az: 'ədədlər bir-birinə yaxındır, ona görə orta da, median da 4-dür. belə olanda hansını yazmağın fərqi azdır.',
        en: 'the numbers are close to each other, so the average and the median are both 4. then it hardly matters which one you write.',
      },
      Picture: QuietEvening,
    },
    {
      label: { az: '34 stəkan', en: '34 glasses' },
      mood: 'happy',
      says: { az: 'otuz dörd! hamının adından içdim.', en: 'thirty-four! i drank for everybody.' },
      example: csharp(evening('4, 34, 3, 5, 4'), 'average: 10\nmedian: 4'),
      meaning: {
        az: 'orta 10 oldu, halbuki heç bir masa 10 stəkan içməyib. dörd masa 3-5 stəkan içib. median hələ də 4-dür.',
        en: 'the average became 10, although no table drank 10 glasses. four tables had between 3 and 5. the median is still 4.',
      },
      Picture: WindyTable,
    },
    {
      label: { az: '84 stəkan', en: '84 glasses' },
      mood: 'smug',
      says: { az: 'səksən dörd. ortanı mən təyin edirəm.', en: 'eighty-four. i decide the average.' },
      example: csharp(evening('4, 84, 3, 5, 4'), 'average: 20\nmedian: 4'),
      meaning: {
        az: 'yalnız bir ədəd dəyişdi və orta iki dəfə artdı. median yerindən tərpənmədi: ortadakı masa həmin masadır.',
        en: 'only one number changed, and the average doubled. the median did not move: the table in the middle is the same one.',
      },
      Picture: EvenWindier,
    },
    {
      label: { az: 'altı masa', en: 'six tables' },
      mood: 'shocked',
      says: { az: 'ortada iki masa var! hansını aparım?', en: 'two tables in the middle! which one do i take?' },
      example: csharp(`int[] glasses = { 2, 34, 3, 5, 4, 6 };
Array.Sort(glasses);
int middle = glasses.Length / 2;
int left = glasses[middle - 1];
int right = glasses[middle];
Console.WriteLine(
    "average: " + glasses.Average());
Console.WriteLine(
    "median: " + (left + right) / 2.0);`, 'average: 9\nmedian: 4.5'),
      meaning: {
        az: 'düzüləndən sonra ortada 4 və 5 durur, median 4.5-dir. `2.0` yazmasaydıq, C# kəsri atıb 4 deyərdi.',
        en: 'after sorting, 4 and 5 stand in the middle, so the median is 4.5. without the `2.0`, C# would drop the fraction and say 4.',
      },
      Picture: SixTables,
    },
  ],
}

// ---- part 3 ----

const officialNumbers: Part = {
  title: { az: 'əsl rəqəm haradan gəlir?', en: 'where do real numbers come from?' },
  paragraphs: [
    {
      az: 'azərbaycanda rəsmi rəqəmləri dövlət statistika komitəsi yazır: `stat.gov.az`, “əmək bazarı” bölməsi. 2025-ci ildə bütün iqtisadiyyat üzrə orta maaş (cədvəldəki adı: “orta aylıq nominal əməkhaqqı”) 1103.2 manat, “informasiya və rabitə” sahəsində 1877.0 manat olub. bu rəqəmlər vergilər çıxılmamışdan əvvəldir.',
      en: 'in azerbaijan the official numbers come from the state statistical committee: `stat.gov.az`, the section “labour market”. in 2025 the average monthly wage was 1103.2 manat in the whole economy, and 1877.0 manat in “information and communication”. these are numbers before taxes.',
    },
    {
      az: 'amma bu, proqramçının maaşı deyil. bu sahəyə proqramlaşdırma ilə yanaşı telefon rabitəsi, televiziya, radio və nəşriyyat da daxildir. orada mühasib də, sürücü də, direktor da sayılır. tələbə və ya direktor, hamısı bir ortada itir.',
      en: 'but this is not what a developer gets. besides programming, this field includes telephone networks, television, radio and publishing. accountants, drivers and directors are counted there too. beginner or boss, they all disappear in one average.',
    },
    {
      az: 'eyni bölmədəki başqa cədvəl adamları maaşa görə qruplaşdırır. 2025-ci ilin noyabrında bu sahədə ayı tam işləyən 34 281 nəfərin ortasındakı 1001-1100 manat qrupuna düşür. bunu cədvəldən özümüz saymışıq. orta ilə aradakı fərqin bir səbəbi yuxarıdakı böyük maaşlardır.',
      en: 'another table of the same section sorts people into groups by wage. in november 2025, 34 281 people in this field worked the full month, and the one in the middle falls into the group 1001-1100 manat. we counted that from the table ourselves. one reason why the average is so much higher is the big wages at the top.',
    },
    {
      az: 'yalnız proqramçılar üçün, metodu aydın, açıq və etibarlı rəqəm tapmadıq (29 dekabr 2026-da axtarmışıq). ona görə burada belə rəqəm yazmırıq. sorğulara baxanda isə əvvəl neçə nəfərin cavab verdiyini yoxla: cavab azdırsa, bir-iki nəfər nəticəni dəyişə bilər.',
      en: 'for developers alone we found no open and reliable number with a clear method (we looked on 29 december 2026). so we don’t give you one here. and when you look at a survey, check first how many people answered: with few answers, one or two people can change the result.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran rəqəmi sorğu-suala tutur. nəyi soruşsun?', en: 'kamran questions a number. what should he ask?' },
  choices: [
    {
      label: { az: 'orta nə qədərdir?', en: 'what is the average?' },
      mood: 'smug',
      says: { az: 'rəqəm danışdı. amma hamısını demədi.', en: 'the number talked. but not about everything.' },
      example: paper('what:    average monthly wage, gross\nwhere:   stat.gov.az, table 4.2\nyear:    2025\nall of the economy:          1103.2\ninformation, communication:  1877.0\nseen:    29.12.2026'),
      meaning: {
        az: 'rəqəmin yanında nəyi ölçdüyü, ili, cədvəli və baxdığımız gün yazılıb. sən də açıb yoxlaya bilərsən. növbəti il cədvəl dəyişəcək.',
        en: 'next to the number stand what it measures, the year, the table and the day we looked. you can open it and check. next year the table will be another one.',
      },
      Picture: TwoAverages,
    },
    {
      label: { az: 'ortadakı kimdir?', en: 'who is in the middle?' },
      mood: 'shocked',
      says: { az: '17 141-ci şahid, ayağa qalx!', en: 'witness number 17 141, stand up!' },
      example: csharp(`// people in each group, november 2025
int[] people =
    { 5136, 5132, 4959, 1663, 1890 };
string[] upTo =
    { "500", "700", "900", "1000", "1100" };
int counted = 0;
for (int i = 0; i < people.Length; i++)
{
    counted += people[i];
    Console.WriteLine(
        "up to " + upTo[i] + ": " + counted);
}
Console.WriteLine("half: " + 34281 / 2);`, 'up to 500: 5136\nup to 700: 10268\nup to 900: 15227\nup to 1000: 16890\nup to 1100: 18780\nhalf: 17140'),
      meaning: {
        az: '34 281 nəfərin ortasındakı 17 141-cidir. 1000 manata qədər 16 890 nəfər var, 1100-ə qədər isə 18 780. deməli, median bu iki həddin arasındadır. ilk balaca qrupları birləşdirmişik, 1100-dən yuxarı qrupları isə saymağa ehtiyac qalmadı.',
        en: 'the middle one of 34 281 people is number 17 141. up to 1000 manat there are 16 890 people, and up to 1100 there are 18 780. so the median is between the two. we joined some of the small first groups, and did not need the groups above 1100.',
      },
      Picture: HalfOfThem,
    },
    {
      label: { az: 'içəridə kim var?', en: 'who is inside?' },
      mood: 'furious',
      says: { az: 'diktor da burada? o da proqramçıdır?', en: 'a newsreader in here? is that a developer?' },
      example: paper('“information and communication”:\n- programming and IT services\n- telephone and internet networks\n- television, radio, film\n- books, newspapers, software'),
      meaning: {
        az: 'statistika sahələri beynəlxalq təsnifata görə bölür. sahənin adı geniş olduqca, rəqəm sənin sualından uzaqlaşır. eyni şey “IT üzrə orta maaş” başlığına da aiddir: əvvəl kimlərin sayıldığını tap.',
        en: 'statistics divides the fields by an international list. the wider the name, the further the number is from your question. the same goes for a headline about “the average IT salary”: first find out who was counted.',
      },
      Picture: WhoIsInside,
    },
    {
      label: { az: 'neçə nəfər danışıb?', en: 'how many people talked?' },
      mood: 'crying',
      says: { az: 'on səkkiz şahid. bütün ölkə üçün!', en: 'eighteen witnesses. for a whole country!' },
      example: paper('Stack Overflow Developer Survey 2025\nquestion: where do you live?\nall answers:  35369\nazerbaijan:   18'),
      meaning: {
        az: 'bu, dünyanın ən tanınmış developer sorğularından biridir, amma 2025-ci ildə azərbaycanı 18 nəfər seçib. belə azlıqdan ölkə haqqında nəticə çıxarmaq olmaz. bəzi saytlar isə neçə nəfərin cavab verdiyini heç yazmır.',
        en: 'this is one of the best known surveys of developers, but in 2025 only 18 people chose azerbaijan. you can’t conclude anything about a country from so few. and some websites don’t even say how many people answered.',
      },
      Picture: EighteenPeople,
    },
  ],
}

// ---- part 4 ----

const tax = (year: string, rate: string) => `// income tax only, ${year}
decimal gross = 1000;
decimal taxFree = 200;
decimal rate = ${rate}m;
decimal tax = (gross - taxFree) * rate;
Console.WriteLine("tax: " + tax);`

const grossAndNet: Part = {
  title: { az: 'gross, net və rəqəmin yaşı', en: 'gross, net, and the age of a number' },
  paragraphs: [
    {
      az: 'gross vergi və sığorta çıxılmamış maaşdır. net əlinə çatan puldur. dostun çox vaxt net deyir, müqavilədə və statistikada isə adətən gross yazılır. ikisini müqayisə etsən, səhv nəticə alarsan. ona görə hər rəqəmdə soruş: gross, yoxsa net?',
      en: 'gross is the salary before taxes and insurance are taken off. net is the money that reaches you. a friend often tells you the net, while contracts and statistics usually say gross. if you compare the two, the result is wrong. so ask about every number: gross or net?',
    },
    {
      az: 'aradakı fərq qanunla dəyişir. 297-VIIQD nömrəli qanuna görə (9 dekabr 2025), neft-qazdan kənar özəl sektorda ayda 2500 manata qədər gəlirin vergisi 2026-cı ildə 3 faiz, 2027-ci ildə 5 faiz, sonra 7 faizdir. həmin gəlirin 200 manatından isə vergi tutulmur (əsas iş yerində). texnologiyalar parkının rezidenti olan şirkətlərin işçiləri üçün 1 yanvar 2027-dən başqa, daha aşağı dərəcə var, böyük şirkətlərə əlavə şərtlərlə (30 sentyabr 2026 tarixli qanun). proqram şirkəti də belə rezident ola bilər.',
      en: 'the law changes the difference. according to law 297-VIIQD (9 december 2025), in the private sector outside oil and gas the tax on an income up to 2500 manat a month is 3 percent in 2026, 5 percent in 2027 and 7 percent after that. 200 manat of such an income stay free of tax (at your main job). for employees of companies that are residents of a technology park there is another, lower rate from 1 january 2027, with extra conditions for big companies (law of 30 september 2026). a software company can be such a resident.',
    },
    {
      az: 'nümunə yalnız bu gəlir vergisini hesablayır, 1000 isə maaş yox, rahat ədəddir. işçidən sosial, tibbi və işsizlik sığortası da tutulur, başqa sektorlarda da qayda başqadır. hüquqi məsləhət vermirik: hesablamazdan əvvəl `taxes.gov.az`-da bu ilin qaydasına bax.',
      en: 'the example only calculates this income tax, and 1000 is a handy number and not a salary. social, medical and unemployment insurance are taken off too, and other sectors have other rules. this is not legal advice: look up the rules of the current year on `taxes.gov.az` before you calculate.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'eyni 1000 manat gross. lalə hansı ili hesablasın?', en: 'the same 1000 manat gross. which year should lalə calculate?' },
  choices: [
    {
      label: same('2026'),
      mood: 'calm',
      says: { az: 'dəftərə yazdım: iyirmi dörd.', en: 'i wrote it down: twenty-four.' },
      example: csharp(tax('2026', '0.03'), 'tax: 24.00'),
      meaning: {
        az: '1000-dən 200 çıxırıq, qalan 800-ün 3 faizi 24-dür. `decimal` pul üçün tipdir, `0.03m`-dəki `m` onu göstərir.',
        en: '1000 minus 200 is 800, and 3 percent of that is 24. `decimal` is the type for money, and the `m` in `0.03m` says so.',
      },
      Picture: Tax2026,
    },
    {
      label: same('2027'),
      mood: 'shocked',
      says: { az: 'maaş həmin maaş, vergi başqa?', en: 'the same salary and another tax?' },
      example: csharp(tax('2027', '0.05'), 'tax: 40.00'),
      meaning: {
        az: 'gross dəyişməyib, vergi 24-dən 40-a qalxıb. deməli, 2026-cı ilin net rəqəmi 2027 üçün artıq köhnədir, heç kim maaşa toxunmasa da.',
        en: 'the gross is the same, and the tax went from 24 to 40. so a net number from 2026 is already old in 2027, even if nobody touched the salary.',
      },
      Picture: Tax2027,
    },
    {
      label: same('2028'),
      mood: 'sleepy',
      says: { az: 'dəftər həmin, səhifə başqa.', en: 'same book, another page.' },
      example: csharp(tax('2028', '0.07'), 'tax: 56.00'),
      meaning: {
        az: 'bugünkü qanun belə deyir. qanun o vaxta kimi yenə dəyişə bilər, ona görə rəqəmin yanında həmişə tarix yaz.',
        en: 'this is what the law says today. it can change again until then, so always write a date next to your number.',
      },
      Picture: Tax2028,
    },
    {
      label: { az: 'gross, yoxsa net?', en: 'gross or net?' },
      mood: 'furious',
      says: { az: 'biri alma deyir, o biri alma mürəbbəsi!', en: 'one says apples, the other says apple jam!' },
      example: paper('advert:  1000 manat, gross\nfriend:  “i get 1000”\n\nis it the same salary?  ask:\n“is that before or after tax?”'),
      meaning: {
        az: 'dostun net deyirsə, onun gross-u 1000-dən çoxdur, yəni bu iki maaş eyni deyil. bir qısa sual bunu aydınlaşdırır. (elan və dost nümunə üçün uydurulub.)',
        en: 'if your friend means net, their gross is more than 1000, so the two salaries are not the same. one short question clears it up. (the advert and the friend are made up as an example.)',
      },
      Picture: TwoKinds,
    },
  ],
}

// ---- part 5 ----

const ownSheet: Part = {
  title: { az: 'öz cədvəlini qur', en: 'build your own sheet' },
  paragraphs: [
    {
      az: 'bazarı bir axşamda öyrənmək olmur, amma balaca cədvəl kömək edir. hər rəqəm bir sətirdir: nəyi ölçür, gross ya net, mənbə, tarix və zəif yeri. bunlardan biri yoxdursa, sətir hələ şayiədir.',
      en: 'nobody learns a market in one evening, but a small sheet helps. every number gets a row: what it measures, gross or net, the source, the date and its weak spot. if one of these is missing, the row is still a rumour.',
    },
    {
      az: 'haradan yığasan? rəsmi statistikadan, maaşı yazılmış elanlardan, neçə nəfərin cavab verdiyini yazan sorğulardan və bu işi görən adamlardan. elandakı rəqəm təklif olunan aralıqdır, işə götürülən adamın aldığı pul yox. maaşı yazılmayan elanlar isə cədvələ heç düşmür.',
      en: 'where do the rows come from? from official statistics, from adverts that name a salary, from surveys that say how many people answered, and from people who do the job. a number in an advert is the range on offer and not what the person who got the job is paid. and adverts without a salary never get into your sheet at all.',
    },
    {
      az: 'adama “neçə alırsan?” demək onu çətin vəziyyətə qoya bilər. belə soruş: “yeni başlayan .NET developer üçün hansı aralıq adidir?” cavab verməsə, bu da normaldır.',
      en: 'asking a person “how much do you get?” can put them on the spot. ask like this: “what range is usual for a junior .NET developer?” and if they would rather not say, that is fine too.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz cədvələ bir sətir yazır. hansını?', en: 'nərgiz adds a row to the sheet. which one?' },
  choices: [
    {
      label: { az: 'yoxlanan sətir', en: 'a row you can check' },
      mood: 'happy',
      says: { az: 'mənbə, tarix, hədd. indi yata bilərəm.', en: 'source, date, limits. now i can sleep.' },
      example: paper('counts:  average wage, whole economy\nnumber:  1103.2 manat, gross\nyear:    2025\nsource:  stat.gov.az, table 4.2\nseen:    29.12.2026\nweak:    all jobs, not only IT'),
      meaning: {
        az: 'bu sətri altı aydan sonra da başa düşəcəksən, dostun da açıb yoxlaya bilər. “weak” sətri ən faydalısıdır: rəqəmdən artıq şey gözləməyə qoymur.',
        en: 'you will still understand this row in six months, and a friend can open the source and check it. the line “weak” is the most useful one: it keeps you from expecting too much of the number.',
      },
      Picture: CheckableRow,
    },
    {
      label: { az: 'avtobusda eşidilən', en: 'heard on the bus' },
      mood: 'smug',
      says: { az: 'mənbə: “bir nəfər”. bu, mənbə deyil.', en: 'source: “a man”. that is not a source.' },
      example: paper('counts:  ?\nnumber:  “a lot”\nyear:    ?\nsource:  a man on a bus\nseen:    he was very sure'),
      meaning: {
        az: 'əminlik sübut deyil. belə sətri silmək lazım deyil, amma ona görə qərar da vermə: axtarış üçün ipucu ola bilər.',
        en: 'being sure is not a proof. you don’t have to delete such a row, but don’t decide anything by it either: it can be a hint for your search.',
      },
      Picture: BusRow,
    },
    {
      label: { az: 'adamdan soruşmaq', en: 'asking a person' },
      mood: 'calm',
      says: { az: 'sualı yumşaq verirəm. çay kimi.', en: 'i ask gently. like tea.' },
      example: paper('“hi! i am learning .NET and looking\nat the market. what range is usual\nfor a junior? and is that gross or\nnet? if you would rather not say, no\nproblem.”'),
      meaning: {
        az: 'sual şəxsin öz maaşı haqqında deyil, aralıq haqqındadır, gross və net də soruşulub. bir neçə nəfərin dediyi üst-üstə düşəndə aralıq bir az etibarlı olur.',
        en: 'the question is about a range and not about the person’s own salary, and it asks for gross or net. when a few people say something similar, you can trust the range a bit more.',
      },
      Picture: AskPeople,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'output', id: 'cakes', idea: 'median',
    example: csharp(`int[] cakes = { 6, 2, 20, 3, 4 };
Array.Sort(cakes);
int middle = cakes.Length / 2;
Console.WriteLine(cakes.Average());
Console.WriteLine(cakes[middle]);`, '7\n4'),
    explanation: {
      az: 'cəmi 35-dir, 35 / 5 = 7. düzüləndə 2, 3, 4, 6, 20 olur və ortada 4 durur.',
      en: 'the sum is 35, and 35 / 5 = 7. sorted, they are 2, 3, 4, 6, 20, and 4 stands in the middle.',
    },
  },
  {
    kind: 'choice', id: 'boss-joins', idea: 'median',
    question: {
      az: 'otaqda oxşar maaşlı 9 nəfər var. maaşı onların hamısının cəmindən çox olan 10-cu adam girir. nə olur?',
      en: 'nine people with similar salaries are in a room. a tenth person comes in and gets more than all of them together. what happens?',
    },
    options: [
      { az: 'orta çox qalxır, median isə az dəyişir', en: 'the average jumps, the median hardly moves' },
      { az: 'median çox qalxır, orta isə az dəyişir', en: 'the median jumps, the average hardly moves' },
      { az: 'ikisi də eyni qədər qalxır', en: 'both go up by the same amount' },
      { az: 'ikisi də olduğu kimi qalır', en: 'both stay exactly where they were' },
    ],
    explanation: {
      az: 'böyük maaş cəmə düşür və ortanı çəkir. sırada isə o, bir nəfərdir: ortadakılar yenə oxşar maaşlı adamlardır.',
      en: 'the big salary goes into the sum and pulls the average. in the line it is only one person, and those in the middle still have similar salaries.',
    },
  },
  {
    kind: 'choice', id: 'official-average', idea: 'source',
    question: {
      az: 'cədvəldə hər sahənin orta maaşı bir neçə il üçün yazılıb. ondan nəyi bilmək olmur?',
      en: 'a table shows the average wage of every field for several years. what can you not learn from it?',
    },
    options: [
      { az: 'yeni başlayan proqramçının nə qədər aldığını', en: 'how much a junior developer gets' },
      { az: 'bir sahənin ortasının nə qədər olduğunu', en: 'how high the average of one field is' },
      { az: 'sahənin ortasının ölkə ortasından çox olub-olmadığını', en: 'if the field is above the average of the country' },
      { az: 'ortanın keçən ilə görə artıb-artmadığını', en: 'if the average grew since last year' },
    ],
    explanation: {
      az: 'belə ortaya bütün peşələr və bütün təcrübə səviyyələri düşür. qalan üçünü cədvəlin sətirlərini və illərini tutuşdurub görmək olur.',
      en: 'all jobs and all levels of experience are mixed in such an average. the other three you can see by comparing the rows and the years of the table.',
    },
  },
  {
    kind: 'choice', id: 'small-survey', idea: 'source',
    question: {
      az: 'sayt yazır: “bu şəhərdə junior maaşı belədir”. aşağıda balaca hərflərlə: “4 cavab”. bu rəqəm nədir?',
      en: 'a website says: “this is what a junior gets in this city”. in small letters it says: “4 answers”. what is this number?',
    },
    options: [
      { az: 'zəif ipucu: bir cavab onu çox dəyişə bilər', en: 'a weak hint: one answer can change it a lot' },
      { az: 'dəqiq rəqəm: sayt onu hesablayıb', en: 'an exact number: the website calculated it' },
      { az: 'uydurma: az cavab həmişə yalan deməkdir', en: 'an invention: few answers always mean a lie' },
      { az: 'median: az cavab olanda orta median olur', en: 'a median: with few answers the average is one' },
    ],
    explanation: {
      az: 'dörd nəfər düz deyə bilər, amma bütün şəhər deyil. başqa mənbələrlə tutuşdur.',
      en: 'four people may tell the truth, but they are not the whole city. compare it with other sources.',
    },
  },
  {
    kind: 'choice', id: 'friend-net', idea: 'gross',
    question: {
      az: 'iki dost maaşını müqayisə edir. biri müqavilədəki gross-u deyir, o biri kartına gələn pulu. nə etsinlər?',
      en: 'two friends compare their salaries. one names the gross of the contract, the other the money that arrives on their card. what should they do?',
    },
    options: [
      { az: 'ikisi də eyni növü desin', en: 'both should name the same kind: gross or net' },
      { az: 'iki rəqəmin ortasını tapsınlar', en: 'they should take the average of the two' },
      { az: 'böyük rəqəmi deyənə inansınlar', en: 'they should believe the bigger number' },
      { az: 'heç nə: gross və net eyni rəqəmdir', en: 'nothing: gross and net are the same number' },
    ],
    explanation: {
      az: 'net gross-dan vergi və sığorta çıxılandan sonra qalandır. fərqli növləri tutuşdurmaq heç nə demir.',
      en: 'net is what is left of the gross after tax and insurance. comparing different kinds tells you nothing.',
    },
  },
  {
    kind: 'choice', id: 'client-projects', idea: 'employers',
    question: {
      az: 'şirkət bu il bir mağaza üçün sayt, gələn il bir klinika üçün proqram yazacaq. özünün proqramı yoxdur. bu hansı növdür?',
      en: 'this year a company writes a website for a shop, and next year a program for a clinic. it has no program of its own. which kind is it?',
    },
    options: [same('outsourcing'), same('product'), same('startup'), { az: 'bankın IT şöbəsi', en: 'the IT of a bank' }],
    explanation: {
      az: 'başqa şirkətlərin layihələrini yazır, deməli outsourcing-dir. product şirkəti öz proqramını inkişaf etdirir.',
      en: 'it writes projects for other companies, so it is outsourcing. a product company develops a program of its own.',
    },
  },
  {
    kind: 'output', id: 'tax-500', idea: 'gross',
    example: csharp(`decimal gross = 500;
decimal taxFree = 200;
decimal rate = 0.05m;
Console.WriteLine((gross - taxFree) * rate);`, '15.00'),
    explanation: {
      az: 'əvvəl mötərizə: 500 - 200 = 300. sonra 300 × 0.05 = 15.00. `0.05m`-də iki onluq rəqəm var, ona görə 15.00 çıxır. 200-ü çıxmağı unutsan, 25.00 alınar.',
      en: 'the brackets come first: 500 - 200 = 300. then 300 × 0.05 = 15.00. `0.05m` has two decimal places, so it prints 15.00. if you forget to take off the 200, you get 25.00.',
    },
  },
  {
    kind: 'choice', id: 'best-row', idea: 'source',
    question: { az: 'cədvəlin hansı sətrini başqa adam yoxlaya bilər?', en: 'which row of a sheet can somebody else check?' },
    options: [
      { az: 'orta, gross, 2025, `stat.gov.az`, cədvəl 4.2', en: 'average, gross, 2025, `stat.gov.az`, table 4.2' },
      { az: 'orta, gross, bu yaxınlarda, internetdə gördüm', en: 'average, gross, recently, saw it on the internet' },
      { az: 'çox yaxşı maaş, bir tanışım dedi, çox əmindir', en: 'a very good salary, a friend told me, very sure' },
      { az: 'net, 2025, hamı belə deyir, mənbəsi məlumdur', en: 'net, 2025, everybody says so, the source is known' },
    ],
    explanation: {
      az: 'burada nəyin sayıldığı, il və dəqiq yer var. “internetdə” və “hamı deyir” ünvan deyil.',
      en: 'it says what was counted, the year and the exact place. “on the internet” and “everybody says so” are not addresses.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-median', idea: 'median',
    question: { az: 'median nədir?', en: 'what is the median?' },
    options: [
      { az: 'dəyərlər sıra ilə düzüləndə ortada duran', en: 'the one in the middle when the values are in order' },
      { az: 'bütün dəyərlərin cəmi, sayına bölünmüş', en: 'the sum of all values divided by their count' },
      { az: 'siyahıda ən çox təkrar olunan dəyər', en: 'the value that repeats most often in the list' },
    ],
    explanation: { az: 'cəmi saya böləndə orta alınır, median isə yerə baxır.', en: 'the sum divided by the count is the average. the median looks at the place.' },
  },
  {
    kind: 'choice', id: 'k-gross', idea: 'gross',
    question: { az: 'gross ilə net arasında fərq nədir?', en: 'what is the difference between gross and net?' },
    options: [
      { az: 'gross vergi və sığortadan əvvəldir, net sonra', en: 'gross is before tax and insurance, net is after' },
      { az: 'gross illik maaşdır, net isə aylıq maaş', en: 'gross is the yearly salary, net the monthly one' },
      { az: 'gross vergidən sonradır, net isə əvvəl', en: 'gross is after tax, and net is before tax' },
    ],
    explanation: { az: 'net əlinə çatan puldur.', en: 'net is the money that reaches you.' },
  },
  {
    kind: 'choice', id: 'k-date', idea: 'source',
    question: { az: 'maaş rəqəminin yanında tarix niyə lazımdır?', en: 'why does a salary number need a date?' },
    options: [
      { az: 'maaşlar və vergi qaydaları zamanla dəyişir', en: 'salaries and tax rules change over time' },
      { az: 'tarixsiz rəqəm yazmaq qanunla qadağandır', en: 'the law forbids numbers without a date' },
      { az: 'tarix olanda rəqəm gross-dan net-ə çevrilir', en: 'the date turns a gross number into a net one' },
    ],
    explanation: { az: 'eyni gross-un vergisi 2026 və 2027-ci ildə fərqlidir.', en: 'the tax on the same gross is different in 2026 and 2027.' },
  },
  {
    kind: 'choice', id: 'k-product', idea: 'employers',
    question: { az: 'product şirkəti ilə outsourcing şirkəti nə ilə fərqlənir?', en: 'how do a product company and an outsourcing company differ?' },
    options: [
      { az: 'biri öz proqramını yazır, o biri müştərinin layihəsini', en: 'one writes its own program, the other a client’s project' },
      { az: 'biri həmişə remote işləyir, o biri həmişə ofisdə', en: 'one always works remotely, the other in an office' },
      { az: 'biri yalnız AI ilə məşğuldur, o biri yalnız saytlarla', en: 'one only does AI, the other only does websites' },
    ],
    explanation: { az: 'fərq kodun kimin üçün yazılmasındadır. remote və texnologiya hər ikisində fərqli ola bilər.', en: 'the difference is for whom the code is written. remote work and technology can vary in both.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'maaş rəqəmi yalnız nəyi ölçdüyünü, mənbəyini və tarixini biləndə işə yarayır',
    en: 'a salary number is only useful when you know what it measures, where it comes from and how old it is',
  },
  opening: {
    cast: { left: 'noxud', behind: 'lale', right: 'kamran' },
    Props: RumourProps,
    shots: [
      { seconds: 2.2, speaker: 'noxud', text: { az: 'proqramçı ayda milyon stəkan çay alır!', en: 'developers get a million teas a month!' }, moods: { noxud: 'happy', lale: 'shocked' } },
      { seconds: 1.6, speaker: 'lale', text: { az: 'bunu kim dedi?', en: 'who said that?' }, moods: { noxud: 'smug' } },
      { seconds: 1.6, speaker: 'noxud', text: { az: 'bir nəfər. avtobusda.', en: 'a man. on a bus.' }, moods: { noxud: 'smug', kamran: 'shocked' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'bir şahid. nə adı var, nə tarixi.', en: 'one witness. no name, no date.' }, moods: { kamran: 'furious', lale: 'sleepy' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'hə, amma çox əmin idi!', en: 'yes, but he was very sure!' }, moods: { noxud: 'happy', kamran: 'crying', lale: 'sleepy' } },
    ],
  },
  parts: [employers, middleOne, officialNumbers, grossAndNet, ownSheet],
  mistakes: [
    {
      title: { az: 'median üçün düzməyi unutmaq', en: 'forgetting to sort before the median' },
      wrong: csharp('int[] glasses = { 4, 34, 3, 5, 4 };\nConsole.WriteLine(glasses[2]);', '3'),
      right: csharp('int[] glasses = { 4, 34, 3, 5, 4 };\nArray.Sort(glasses);\nConsole.WriteLine(glasses[2]);', '4'),
      why: {
        az: 'düzülməmiş siyahının ortasında təsadüfi dəyər durur. xəta mesajı çıxmır, cavab səhv olur.',
        en: 'the middle of an unsorted list holds a random value. there is no error message, only a wrong answer.',
      },
    },
    {
      title: { az: 'sahənin ortasını öz maaşın sanmaq', en: 'taking the average of a field for your own salary' },
      wrong: paper('the average is 1877,\nso a junior gets 1877.'),
      right: paper('1877.0: average of the whole field,\nall jobs, gross, 2025.\nfor a junior .NET developer i look\nfor adverts and ask people.'),
      why: {
        az: 'orta bütün peşələri və bütün illik təcrübələri qarışdırır. sənin sualın dardır, ona görə daha dar mənbə lazımdır.',
        en: 'the average mixes all jobs and all years of experience. your question is narrower, so it needs a narrower source.',
      },
    },
    {
      title: { az: 'bir elana görə bütün bazarı ölçmək', en: 'measuring a market by one advert' },
      wrong: paper('i saw one advert.\nnow i know the salaries.'),
      right: paper('10 adverts with a salary, 3 surveys,\n4 people. for each one: gross or net,\nand the date.'),
      why: {
        az: 'bir elan qeyri-adi ola bilər. çox mənbə eyni aralığı göstərəndə ona daha rahat güvənirsən. (ədədlər nümunədir, norma deyil.)',
        en: 'one advert may be unusual. when several sources show the same range, you can trust it more. (the numbers are an example and not a rule.)',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'işəgötürənin növü sənə hansı sualı verəcəyini deyir', en: 'the kind of employer tells you what to ask' },
      { az: 'orta: cəm bölünsün say. median: düzüləndə ortadakı', en: 'average: sum divided by count. median: the middle one when sorted' },
      { az: 'bir nəhəng maaş ortanı çəkir, mediana az təsir edir', en: 'one huge salary pulls the average and hardly moves the median' },
      { az: 'gross vergidən əvvəldir, net əlinə çatandır. qarışdırma', en: 'gross is before tax, net is what reaches you. don’t mix them' },
      { az: 'neçə nəfər cavab verib? az cavab zəif rəqəmdir', en: 'how many people answered? few answers make a weak number' },
      { az: 'hər rəqəmin yanında: nəyi ölçür, mənbə, tarix, zəif yeri', en: 'next to every number: what it measures, source, date, weak spot' },
    ],
  },
  game: {
    kind: 'bug',
    task: {
      az: 'nərgiz beş masanın medianını axtarır: 2, 3, 4, 7, 9. cavab 4 olmalıdır, proqram isə 7 yazır. bir sətir səhvdir, onu tap.',
      en: 'nərgiz wants the median of five tables: 2, 3, 4, 7, 9. it should be 4, but the program prints 7. one line is wrong. find it.',
    },
    example: csharp(`int[] glasses = { 9, 2, 7, 3, 4 };
Array.Sort(glasses);
int middle = glasses.Length / 2;
int median = glasses[middle + 1];
Console.WriteLine(median);`, '7'),
    bugLine: 4,
    explanation: {
      az: '`glasses.Length / 2` beş dəyər üçün 2 verir. saymaq 0-dan başladığı üçün 2 elə ortadakı yerdir. `+ 1` bir yer o tərəfə aparır.',
      en: 'for five values, `glasses.Length / 2` gives 2. counting starts at 0, so place 2 already is the middle. the `+ 1` goes one place too far.',
    },
    fixed: csharp(`int[] glasses = { 9, 2, 7, 3, 4 };
Array.Sort(glasses);
int middle = glasses.Length / 2;
int median = glasses[middle];
Console.WriteLine(median);`, '4'),
  },
  quiz,
  kamran,
  links: [
    { title: 'State Statistical Committee: labour market, tables 4.2 (average wages) and 4.12 (groups, November 2025), opened 29 December 2026', url: 'https://www.stat.gov.az/source/labour/?lang=az' },
    { title: 'State Statistical Committee: how the average wage is calculated (Word file)', url: 'https://www.stat.gov.az/source/labour/en/004en.doc' },
    { title: 'State Tax Service: income tax in the private sector from 2026, 21 November 2025', url: 'https://www.taxes.gov.az/az/post/4461' },
    { title: 'Law 297-VIIQD of 9 December 2025, article 101 (tax tables for 2026, 2027 and 2028)', url: 'https://meclis.gov.az/documents/297-VIIQD.pdf' },
    { title: 'State Tax Service: law of 30 September 2026, article 101.7 (residents of technology parks)', url: 'https://www.taxes.gov.az/az/post/5080' },
    { title: 'United Nations: ISIC Rev. 4, section J “information and communication”', url: 'https://unstats.un.org/unsd/demographic-social/census/documents/isic_rev4.pdf' },
    { title: 'Stack Overflow Developer Survey 2025: who answered', url: 'https://survey.stackoverflow.co/2025/developers' },
  ],
}
