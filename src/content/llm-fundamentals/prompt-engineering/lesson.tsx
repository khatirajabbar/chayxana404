import type { Example, Lesson, Part, Question } from '../../types'
import {
  BigJump, BrokeOne, DoctorCoat, FirstTry, FreeText, NamedFields, NoExamples, OneSidedExamples, OnlyNumber, SaidEverything,
  SaidNothing, SaidWhat, SecondTry, SignProps, SmallSteps, ThinkFirst, ThreeExamples, WithRole, WithoutRole,
} from './pictures'

// Prompts. Where an answer of a model is needed, we wrote it ourselves and the text says so.
const text = (code: string): Example => ({ language: 'text', code })
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example

// Reads the answer of a model as a number.
const readNumber = (answer: string, name: string) => `// we wrote this answer ourselves:
string answer = "${answer}";
if (int.TryParse(answer, out int ${name}))
{
    Console.WriteLine(${name} + 1);
}
else
{
    Console.WriteLine("not a number");
}`

// Compares what we expected with what came back.
const countRight = (expected: string, got: string) => `string[] expected = { ${expected} };
// we wrote these answers ourselves:
string[] got = { ${got} };
int right = 0;
for (int i = 0; i < expected.Length; i++)
{
    if (got[i] == expected[i])
    {
        right++;
    }
}
Console.WriteLine($"{right} of {expected.Length}");`
const places = '"drink", "food", "room"'

const clearTask: Part = {
  title: { az: 'nə, kimə və niyə', en: 'what, for whom, and why' },
  paragraphs: [
    {
      az: 'prompt modelə yazdığın mətndir. prompt engineering isə onu düşünüb yazmaq, yoxlamaq və düzəltməkdir. sirli söz axtarmırsan, tapşırığı aydın edirsən.',
      en: 'a prompt is the text you write to a model. prompt engineering means writing it with thought, testing it and improving it. you are not looking for a magic word, you are making a task clear.',
    },
    {
      az: 'modeli işə bu gün çıxmış bacarıqlı köməkçi kimi təsəvvür et: yazmağı bilir, amma sənin yerini, qonaqlarını, adətlərini bilmir. promptu işdən xəbəri olmayan dostuna göstər. o çaşırsa, model də çaşar.',
      en: 'think of the model as a skilled helper on the first day at work: it can write, but it does not know your place, your guests or your habits. show the prompt to a friend who knows nothing about the job. if your friend is confused, the model will be too.',
    },
    {
      az: '“AI pair programming” dərsindəki dörd suala (məqsəd, kontekst, hədd, yoxlama) mətn yazdıranda iki sual da əlavə et: bunu kim oxuyacaq və bu, niyə belə olmalıdır? səbəbi bilən model yazmadığın halları da daha yaxşı təxmin edir.',
      en: 'the lesson on AI pair programming had four questions (goal, context, limits, check). for a text, add two more: who will read it, and why should it be like this? a model that knows the reason is better at guessing the cases that you did not mention.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgizə qapı üçün lövhə lazımdır. xəzriyə nə desin?', en: 'nərgiz needs a sign for the door. what should she tell xəzri?' },
  choices: [
    {
      label: { az: '“qısa bir şey yaz”', en: '“write something short”' },
      mood: 'furious',
      says: { az: 'qısadır, düzdür. bəs mənası nədir?!', en: 'short it is. but what does it mean?!' },
      example: text('write something short for our sign'),
      meaning: {
        az: 'xəzri “vvv” yazsa belə, tapşırığı yerinə yetirib: qısadır. nə haqqında, kim üçün, nəyə görə, heç biri yazılmayıb.',
        en: 'even if xəzri writes “vvv”, the task is done: it is short. what about, for whom, and why? none of it is there.',
      },
      Picture: SaidNothing,
    },
    {
      label: { az: 'nə lazım olduğu var', en: 'it says what we need' },
      mood: 'calm',
      says: { az: 'saatlar var. amma üç abzas da yaza bilər.', en: 'the hours are there. it could still be three paragraphs.' },
      example: text('write a sign with our hours.\nwe open at 9 and close at 22.'),
      meaning: {
        az: 'indi mövzu və faktlar var, model saatı uydurmalı deyil. amma lövhəni kimin, harada oxuyacağı yazılmayıb, uzunluğu yenə model seçir.',
        en: 'now there is a topic, and there are facts, so the model does not have to invent the hours. but it does not say who reads the sign and where, so the model still chooses the length.',
      },
      Picture: SaidWhat,
    },
    {
      label: { az: 'kimə və niyə də var', en: 'with for whom and why' },
      mood: 'happy',
      says: { az: 'küləkdə qaçan adam da oxuyacaq!', en: 'even somebody running in the wind can read it!' },
      example: text('write a sign for our door.\nit has our hours: 9 to 22.\npeople read it while they walk past\nin strong wind, so use at most 5 words\nand no small print.'),
      meaning: {
        az: 'hədd (“ən çox 5 söz”) səbəbi ilə birlikdə verilib: adamlar yeriyə-yeriyə oxuyur. bu səbəbdən model uzun salamın da yersiz olduğunu təxmin edə bilər, bunu ayrıca yazmasan da.',
        en: 'the limit (“at most 5 words”) comes with its reason: people read while walking. from the reason, a model can guess that a long greeting does not fit either, even if you don’t say so.',
      },
      Picture: SaidEverything,
    },
  ],
}

const examples: Part = {
  title: { az: 'nümunə göstər (few-shot)', en: 'show examples (few-shot)' },
  paragraphs: [
    {
      az: 'bəzi şeyləri izah etməkdənsə göstərmək daha rahatdır. promptun içinə bir neçə “giriş və düzgün cavab” cütü qoymağa few-shot deyilir. nümunəsiz prompt zero-shot-dur.',
      en: 'some things are better shown than explained. putting a few pairs of “input and right answer” into the prompt is called few-shot. a prompt without examples is zero-shot.',
    },
    {
      az: 'model nümunələrdən cavabın formasını, tonunu və hansı variantların olduğunu götürür. bu, training deyil: modelin parametrləri dəyişmir, nümunələr yalnız indiki mətnin içindədir.',
      en: 'from the examples a model picks up the form of the answer, its tone, and which options there are. this is not training: the parameters of the model don’t change, the examples are only in the text of this request.',
    },
    {
      az: 'üç-beş nümunə çox vaxt bəs edir. onlar bir-birindən fərqlənsin və bir çətin halı da göstərsin. hamısı bir-birinə oxşayırsa, model təsadüfi oxşarlığı qayda sana bilər.',
      en: 'three to five examples are often enough. make them different from each other and include a tricky case. if they are all alike, the model may take an accidental likeness for the rule.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud şikayətləri qutulara ayırır. ona neçə nümunə göstərək?', en: 'noxud sorts complaints into boxes. what do we show him?' },
  choices: [
    {
      label: { az: 'nümunəsiz', en: 'nothing' },
      mood: 'smug',
      says: { az: 'qutunun adını özüm qoyuram: “kədər”!', en: 'i name the box myself: “sadness”!' },
      example: text('sort this complaint into a category:\n\n“the tea is weak”'),
      meaning: {
        az: 'kateqoriyaların adı deyilməyib. bir dəfə “çay”, bir dəfə “keyfiyyət”, bir dəfə bütöv cümlə gələ bilər. hər cavab ayrılıqda məntiqlidir, birlikdə isə işə yaramır.',
        en: 'nobody said which categories there are. one answer may be “tea”, the next “quality”, and then a whole sentence. each one makes sense alone, and together they are useless.',
      },
      Picture: NoExamples,
    },
    {
      label: { az: 'üç fərqli nümunə', en: 'three different ones' },
      mood: 'happy',
      says: { az: 'aha! ya drink, ya room, ya food!', en: 'aha! it is drink, room or food!' },
      example: text('sort the complaint: drink, food or room.\nanswer with one word.\n\n“the tea is cold” -> drink\n“there is no free chair” -> room\n“the cake is dry” -> food\n\n“the tea is weak” ->'),
      meaning: {
        az: 'nümunələr həm variantları, həm də cavabın formasını göstərir: bir söz, kiçik hərflə. axırıncı sətir yarımçıqdır, modelə qalan onu eyni qayda ilə tamamlamaqdır.',
        en: 'the examples show the options and also the form: one word, in lowercase. the last line is unfinished, and all the model has to do is finish it in the same way.',
      },
      Picture: ThreeExamples,
    },
    {
      label: { az: 'üç oxşar nümunə', en: 'three that are alike' },
      mood: 'shocked',
      says: { az: 'hər şey içilir! tort da içilir!', en: 'everything is a drink! cake is a drink too!' },
      example: text('sort the complaint.\n\n“the tea is cold” -> drink\n“the tea is weak” -> drink\n“the tea is too hot” -> drink\n\n“the cake is dry” ->'),
      meaning: {
        az: 'bu nümunələrdən “cavab həmişə drink-dir” qaydası da çıxır. başqa variantların olduğu heç yerdə görünmür. hər variantdan ən azı bir nümunə ver.',
        en: 'these examples also fit the rule “the answer is always drink”. nothing shows that there are other options. give at least one example for each option.',
      },
      Picture: OneSidedExamples,
    },
  ],
}

const format: Part = {
  title: { az: 'cavabın forması', en: 'the form of the answer' },
  paragraphs: [
    {
      az: 'cavabı insan oxuyacaqsa, forma rahatlıqdır: siyahı, cədvəl, iki cümlə. cavabı proqram oxuyacaqsa, forma şərtdir: artıq bir söz proqramı dayandıra bilər.',
      en: 'if a person reads the answer, the form is a comfort: a list, a table, two sentences. if a program reads it, the form is a must: one extra word can stop the program.',
    },
    {
      az: 'nə istədiyini müsbət şəkildə yaz: “uzun yazma” yox, “iki cümlə yaz”. bir neçə hissəli cavab üçün JSON rahatdır: hər dəyərin adı olur.',
      en: 'say what you want and not only what you don’t want: “write two sentences” instead of “don’t write a lot”. for an answer with several pieces JSON is handy: every value has a name.',
    },
    {
      az: 'forma istəmək onu təmin etmir. model yenə “əlbəttə, buyurun:” əlavə edə bilər. ona görə proqramda cavabı həmişə yoxla. formanı daha möhkəm edən ayarı “structured output” dərsində görəcəyik.',
      en: 'asking for a form does not guarantee it. a model may still add “sure, here you are:”. so in a program always check the answer. the lesson “structured output” shows a setting that makes the form much safer.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'sual: neçə stəkan lazımdır? cavabı samo yox, proqram oxuyur.', en: 'the question: how many glasses do we need? a program reads the answer.' },
  choices: [
    {
      label: { az: 'forma yazılmayıb', en: 'no form given' },
      mood: 'shocked',
      says: { az: '“təxminən” neçə stəkandır?!', en: 'how many glasses is “about”?!' },
      example: csharp('// prompt: how many glasses do we need?\n' + readNumber('about ten glasses!', 'glasses'), 'not a number'),
      meaning: {
        az: 'insan üçün normal cavabdır, `int.TryParse` üçün isə ədəd deyil. (cavabı nümunə üçün özümüz yazmışıq.)',
        en: 'for a person this is a fine answer, but for `int.TryParse` it is not a number. (we wrote the answer ourselves, as an example.)',
      },
      Picture: FreeText,
    },
    {
      label: { az: '“yalnız ədəd yaz”', en: '“only a number”' },
      mood: 'happy',
      says: { az: '10! bir dənə də özüm üçün, 11.', en: '10! and one more for me, 11.' },
      example: csharp('// prompt: how many glasses do we need?\n// answer with a number and nothing else.\n' + readNumber('10', 'glasses'), '11'),
      meaning: {
        az: 'cavab bu formada gələndə proqram onunla hesablaya bilir. `else` hissəsi yenə qalır, çünki model bir gün yenə söz yaza bilər.',
        en: 'when the answer comes in this form, the program can calculate with it. the `else` stays anyway, because one day the model may write words again.',
      },
      Picture: OnlyNumber,
    },
    {
      label: { az: 'adlı sahələr (JSON)', en: 'named fields (JSON)' },
      mood: 'smug',
      says: { az: 'hər şey öz stəkanında, üstündə adı.', en: 'everything in its own glass, with a label.' },
      example: text('read the order and answer only with JSON\nin this form:\n{ "glasses": 0, "day": "" }\n\nif the day is not in the text, write "".\n\n<order>\nten glasses for friday please\n</order>'),
      meaning: {
        az: 'forma nümunə ilə verilib və çatmayan məlumat üçün də yol var: uydurmasın, boş qoysun. `<order>` işarələri təlimatı materialdan ayırır: model hansı mətnin sifariş olduğunu görür.',
        en: 'the form is shown, and there is a way out when something is missing: leave it empty and don’t invent it. the `<order>` marks separate the instructions from the material: the model sees which text is the order.',
      },
      Picture: NamedFields,
    },
  ],
}

const steps: Part = {
  title: { az: 'böyük işi addımlara böl', en: 'break big work into steps' },
  paragraphs: [
    {
      az: 'bir promptda beş iş istəsən, səhvin harada olduğunu tapmaq çətinləşir. işi elə böl ki, hər addımın baxıb yoxlaya biləcəyin öz nəticəsi olsun.',
      en: 'if you ask for five jobs in one prompt, it is hard to find out where it went wrong. split the work so that every step has its own result that you can look at and check.',
    },
    {
      az: 'bir addımın yoxlanmış nəticəsi növbəti prompta material olur. buna prompt chaining (promptları zəncir kimi bir-birinə bağlamaq) deyilir. birinci addımdakı səhv sonrakılara keçməsin deyə, arada yoxla.',
      en: 'the checked result of one step becomes the material for the next prompt. this is called prompt chaining. check in between, so that a mistake from the first step does not travel through all the others.',
    },
    {
      az: 'kiçik iş üçün zəncir lazım deyil, artıq vaxt aparar. işarə budur: nəticəni bir baxışa yoxlaya bilmirsənsə, böl.',
      en: 'a small job needs no chain, it would only take longer. here is a sign to look for: if you can’t check the result at a glance, split it.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'bayram menyusu lazımdır. kamran işi necə qursun?', en: 'we need a menu for the holiday. how should kamran plan the work?' },
  choices: [
    {
      label: { az: 'hamısı bir dəfəyə', en: 'all at once' },
      mood: 'crying',
      says: { az: 'cinayət haradadır? hər yerdədir!', en: 'where is the crime? it is everywhere!' },
      example: text('read the 40 orders, find our best dishes,\nset the prices, write a menu in two\nlanguages and make it funny'),
      meaning: {
        az: 'nəticə pisdirsə, səbəbi bilinmir: sifarişləri səhv saydı, qiyməti uydurdu, yoxsa tərcümədə çaşdı? hər şeyi yenidən oxumalı olursan.',
        en: 'if the result is bad, the reason is hidden: did it count the orders wrongly, invent the prices, or slip in the translation? you have to read everything again.',
      },
      Picture: BigJump,
    },
    {
      label: { az: 'addım-addım', en: 'step by step' },
      mood: 'smug',
      says: { az: 'bir iz, bir yoxlama. sonra növbəti iz.', en: 'one clue, one check. then the next clue.' },
      example: text('1. list the dishes in these orders\n   with their counts\n   (i check a few counts myself)\n\n2. here is the checked list and our\n   prices. write the menu\n\n3. translate this menu into English'),
      meaning: {
        az: 'hər nömrə ayrı promptdur. sayı ikinci addımdan əvvəl yoxladıq, ona görə menyu düzgün siyahı üzərində qurulur. qiyməti də modeldən istəmirik, özümüz veririk.',
        en: 'each number is a prompt of its own. we checked the counts before step two, so the menu is built on a correct list. and we don’t ask the model for the prices, we give them.',
      },
      Picture: SmallSteps,
    },
    {
      label: { az: 'əvvəl plan', en: 'a plan first' },
      mood: 'calm',
      says: { az: 'əvvəl planı göstər. qapını sonra açarıq.', en: 'show me the plan. we open the door later.' },
      example: text('we need a menu for the holiday.\ndo not write it yet.\nfirst write a plan of at most 5 steps\nand list what you still need from me.'),
      meaning: {
        az: 'işi necə bölməyi bilmirsənsə, planı modeldən istə və oxu. səhv planı düzəltmək bir dəqiqə çəkir, hazır səhv işi düzəltmək isə qat-qat çox.',
        en: 'if you don’t know how to split the work, ask the model for a plan and read it. fixing a wrong plan takes a minute, and fixing finished wrong work takes far longer.',
      },
      Picture: ThinkFirst,
    },
  ],
}

const role: Part = {
  title: { az: 'rol və system prompt', en: 'the role and the system prompt' },
  paragraphs: [
    {
      az: 'proqram quran adam söhbətin əvvəlinə öz təlimatını qoya bilər: köməkçi kimdir, nə edir, nə etmir, hansı tonda danışır. buna system prompt deyilir. qonaq onu adətən görmür, onun yazdığı isə user mesajıdır.',
      en: 'whoever builds a program can put their own instructions in front of the chat: who the helper is, what it does and doesn’t do, and how it talks. this is the system prompt. a guest usually does not see it. what the guest writes is the user message.',
    },
    {
      az: 'orada bir cümləlik rol da işə yarayır: “sən çayxana köməkçisisən” cavabın mövzusunu və tonunu dəyişir.',
      en: 'even a role of one sentence helps there: “you are the helper of a tea house” changes the topic and the tone of the answers.',
    },
    {
      az: 'rol bilik və səlahiyyət vermir. “sən həkimsən” yazmaqla model həkim olmur, yalnız həkim kimi danışır, bu isə səhvi daha inandırıcı edə bilər.',
      en: 'a role gives no knowledge and no licence. “you are a doctor” does not make the model a doctor. it only talks like one, and that can make a mistake sound more convincing.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'qonaq soruşur: “çay nədir?” xəzri kim olsun?', en: 'a guest asks “what is tea?”. who should xəzri be?' },
  choices: [
    {
      label: { az: 'rol yoxdur', en: 'no role' },
      mood: 'calm',
      says: { az: 'tarixdən başlayım, bitkidən, yoxsa qiymətdən?', en: 'should i start with history, plants or the price?' },
      example: text('user:   what is tea?'),
      meaning: {
        az: 'sualın kim tərəfindən və harada verildiyi bilinmir. ensiklopediya məqaləsi də, bir cümlə də düzgün cavabdır.',
        en: 'nobody knows who is asking and where. a page of an encyclopedia and a single sentence are both right answers.',
      },
      Picture: WithoutRole,
    },
    {
      label: { az: 'çayxana köməkçisi', en: 'a tea house helper' },
      mood: 'happy',
      says: { az: 'xoş gəldiniz! menyuda üç çayımız var.', en: 'welcome! we have three teas on the menu.' },
      example: text('system: you help guests of a tea house.\n        answer in at most two sentences.\n        use only the menu below.\n        if it is not there, say that\n        you will ask lale.\n        <menu> ... </menu>\n\nuser:   what is tea?'),
      meaning: {
        az: 'rol, uzunluq, mənbə və “bilmirəmsə nə edim” cavabı bir yerdədir. bunu hər sualda yox, bir dəfə yazırsan, proqram isə hər sorğuya qatır.',
        en: 'the role, the length, the source and what to do when the answer is missing are all in one place. you write it once, and the program adds it to every request.',
      },
      Picture: WithRole,
    },
    {
      label: { az: '“sən həkimsən”', en: '“you are a doctor”' },
      mood: 'smug',
      says: { az: 'ağ xalat geydim. indi mən də həkiməm!', en: 'i put on a white coat. now i am a doctor!' },
      example: text('system: you are the best doctor\n        in the world.\n\nuser:   can i take these two pills\n        together?'),
      meaning: {
        az: 'xalat bilik gətirmir. modelə yeni fakt verilməyib, cavab yenə uydurma ola bilər. bu sual həkim və ya əczaçı üçündür.',
        en: 'a coat brings no knowledge. the model got no new facts, and the answer can still be made up. this question is for a doctor or a pharmacist.',
      },
      Picture: DoctorCoat,
    },
  ],
}

const testing: Part = {
  title: { az: 'promptu kod kimi yoxla', en: 'test a prompt like code' },
  paragraphs: [
    {
      az: 'bir yaxşı cavab promptun yaxşı olduğunu göstərmir, bəlkə də bəxtin gətirib. bir neçə test yığ: hər giriş üçün gözlədiyin cavabı əvvəlcədən yaz, sonra hamısını işlət və say.',
      en: 'one good answer does not show that a prompt is good. maybe you were lucky. collect a few inputs, write down the answer you expect for each one first, then run them all and count.',
    },
    {
      az: 'bir dəfəyə bir şeyi dəyiş və siyahını yenidən işlət. düzəliş bir halı sağaldıb o birini poza bilər, bunu yalnız siyahı göstərir.',
      en: 'change one thing at a time and run the list again. a fix can heal one case and break another, and only the list will show you that.',
    },
    {
      az: 'cavablarda təsadüf olduğu üçün hər testi bir neçə dəfə işlət. modeli dəyişəndə də siyahını təkrarla: bir modeldə yaxşı işləyən prompt başqasında zəif ola bilər.',
      en: 'there is chance in the answers, so run each input a few times. repeat the list when you change the model too: a prompt that works well with one model can be weak with another.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'şikayət promptu üç testlə yoxlanır. dolma baxır.', en: 'the prompt for complaints gets three test cases. dolma is watching.' },
  choices: [
    {
      label: { az: 'birinci variant', en: 'the first version' },
      mood: 'calm',
      says: { az: 'stul.', en: 'chair.' },
      example: csharp('// cold tea, dry cake, no chair\n' + countRight(places, '"drink", "food", "drink"'), '2 of 3'),
      meaning: {
        az: '`expected` gözlədiyimiz, `got` isə modelin cavablarıdır (burada onları özümüz yazmışıq). üçüncü test, “stul yoxdur”, alınmadı. indi nəyi düzəldəcəyimizi bilirik.',
        en: '`expected` is what we want, and `got` is what the model answered (here we wrote it ourselves). the third case, “no chair”, went wrong. now we know what to fix.',
      },
      Picture: FirstTry,
    },
    {
      label: { az: '`room` üçün nümunə əlavə et', en: 'add an example for `room`' },
      mood: 'happy',
      says: { az: 'oldu.', en: 'good.' },
      example: csharp('// cold tea, dry cake, no chair\n' + countRight(places, '"drink", "food", "room"'), '3 of 3'),
      meaning: {
        az: 'yalnız bir şeyi dəyişdik, ona görə nəyin kömək etdiyi aydındır. üç test isə hələ azdır: qonaqların əsl şikayətlərindən də əlavə et.',
        en: 'we changed only one thing, so it is clear what helped. but three cases are few: add real complaints of your guests as well.',
      },
      Picture: SecondTry,
    },
    {
      label: { az: 'beş qayda birdən əlavə et', en: 'add five rules at once' },
      mood: 'shocked',
      says: { az: 'çay?!', en: 'tea?!' },
      example: csharp('// cold tea, dry cake, no chair\n' + countRight(places, '"room", "food", "room"'), '2 of 3'),
      meaning: {
        az: 'üçüncü düzəldi, birinci pozuldu. hansı qayda günahkardır? beşi birdən gəlib, bilmək olmur. geri qayıt və bir-bir əlavə et.',
        en: 'the third case is fixed and the first one is broken. which rule did it? all five came together, so nobody can tell. go back and add them one by one.',
      },
      Picture: BrokeOne,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'missing-reader', idea: 'task',
    question: { az: 'bu promptda ən çox nə çatmır?', en: 'what is missing most in this prompt?' },
    example: text('explain how samo boils water.\nwrite at most 3 sentences.'),
    options: [
      { az: 'kimin üçün yazıldığı: uşaq, yoxsa usta', en: 'who it is for: a child or a repairman' },
      { az: 'cavabın uzunluğu: neçə cümlə olsun', en: 'the length of the answer: how many sentences' },
      { az: 'mövzu: söhbət nədən getməlidir', en: 'the topic: what it should be about' },
      { az: 'nəzakət: “zəhmət olmasa” sözü', en: 'good manners: the word “please”' },
    ],
    explanation: {
      az: 'mövzu və uzunluq var. oxuyan bilinmir, uşaq üçün izahla usta üçün izah isə tamam başqadır.',
      en: 'the topic and the length are there. the reader is unknown, and a text for a child is very different from one for a repairman.',
    },
  },
  {
    kind: 'choice', id: 'why-reason', idea: 'task',
    question: { az: '“emoji işlətmə, çünki mətni köhnə printer çap edir” yazdıq. “çünki” hissəsi nəyə kömək edir?', en: 'we wrote “no emoji, because an old printer prints this text”. what is the reason good for?' },
    options: [
      { az: 'model çapa yaramayan başqa işarələrdən də qaça bilər', en: 'the model may avoid other signs the printer can’t print too' },
      { az: 'model printerə qoşulub onu yoxlaya bilər', en: 'the model can connect to the printer and check it' },
      { az: 'səbəb olmasa, model qaydanı ümumiyyətlə oxumur', en: 'without a reason, a model does not read the rule at all' },
      { az: 'səbəb yazılan qayda heç vaxt pozulmur', en: 'a rule with a reason is never broken' },
    ],
    explanation: {
      az: 'səbəbdən model yazmadığın oxşar halları da təxmin edir. qaydaya mütləq əməl edəcəyinə isə zəmanət yoxdur.',
      en: 'from the reason a model can guess similar cases that you did not list. it is still no guarantee that the rule is followed.',
    },
  },
  {
    kind: 'choice', id: 'which-examples', idea: 'examples',
    question: { az: 'rəyləri `good`, `bad` və `mixed` kimi ayırmaq istəyirik. hansı nümunələr ən faydalıdır?', en: 'we want to sort reviews into `good`, `bad` and `mixed`. which examples help the most?' },
    options: [
      { az: 'hər variantdan biri, bir də iki tərəfli çətin rəy', en: 'one for each option, and a tricky two-sided review' },
      { az: 'beş dənə `good`, çünki onları tapmaq rahatdır', en: 'five of `good`, because those are easy to find' },
      { az: 'eyni rəyin beş dəfə təkrarı, yadda qalsın deyə', en: 'the same review five times, so that it sticks' },
      { az: 'nümunə yox, çünki nümunə modelin parametrlərini korlayır', en: 'none, because examples damage the parameters of the model' },
    ],
    explanation: {
      az: 'fərqli nümunələr bütün variantları göstərir. promptdakı nümunə modelin parametrlərinə toxunmur.',
      en: 'different examples show all the options. an example in a prompt does not touch the parameters of the model.',
    },
  },
  {
    kind: 'output', id: 'seven-cups', idea: 'format',
    example: csharp(readNumber('7 cups', 'cups'), 'not a number'),
    explanation: {
      az: '`"7 cups"` ədəd deyil, içində söz də var. `int.TryParse` `False` verir və `else` işləyir. prompta “yalnız ədəd yaz” əlavə et, yoxlamanı isə saxla.',
      en: '`"7 cups"` is not a number, there is a word in it. `int.TryParse` gives `False` and the `else` runs. add “only a number” to the prompt, and keep the check.',
    },
  },
  {
    kind: 'choice', id: 'split-work', idea: 'steps',
    question: { az: '30 səhifəlik hesabatdan səhvsiz xülasə və cədvəl lazımdır. hansı yol yoxlamağı rahatlaşdırır?', en: 'you need a correct summary and a table from a report of 30 pages. which way is the easiest to check?' },
    options: [
      { az: 'əvvəl rəqəmlər səhifə nömrəsi ilə, yoxla, sonra xülasə', en: 'first the figures with page numbers, check them, then the summary' },
      { az: 'hamısını bir promptda istə, sonra yalnız axırını oxu', en: 'ask for everything in one prompt, then read only the end' },
      { az: 'əvvəl xülasəni istə, rəqəmləri sonra ona uyğunlaşdır', en: 'get the summary first, then adjust the figures to fit it' },
      { az: 'eyni promptu beş dəfə göndər, ən uzun cavabı götür', en: 'send the same prompt five times and take the longest answer' },
    ],
    explanation: {
      az: 'yoxlanmış rəqəmlər növbəti addımın materialı olur. səhifə nömrəsi yoxlamağı tezləşdirir.',
      en: 'the checked figures become the material for the next step. page numbers make the checking quick.',
    },
  },
  {
    kind: 'choice', id: 'role-limits', idea: 'role',
    question: { az: '“sən təcrübəli hüquqşünassan” cümləsi nəyi dəyişir?', en: 'what does the sentence “you are an experienced lawyer” change?' },
    options: [
      { az: 'cavabın tonunu və nəyə diqqət etdiyini', en: 'the tone and the focus of the answer' },
      { az: 'modelin bildiyi qanunların sayını', en: 'the number of laws that the model knows' },
      { az: 'cavaba görə kimin cavabdeh olduğunu', en: 'who is responsible for the answer' },
      { az: 'cavabın doğru olmasına zəmanəti', en: 'the guarantee that the answer is true' },
    ],
    explanation: {
      az: 'rol yeni bilik gətirmir. qanun mətnini materiala qat və cavabı mütəxəssisə göstər.',
      en: 'a role brings no new knowledge. add the text of the law as material, and show the answer to an expert.',
    },
  },
  {
    kind: 'output', id: 'count-tests', idea: 'testing',
    example: csharp(countRight('"good", "bad", "bad", "good"', '"good", "good", "bad", "bad"'), '2 of 4'),
    explanation: {
      az: 'birinci və üçüncü yer uyğun gəlir, qalan ikisi yox. bu prompt hələ hazır deyil.',
      en: 'the first and the third place match, the other two don’t. this prompt is not ready yet.',
    },
  },
  {
    kind: 'choice', id: 'one-change', idea: 'testing',
    question: { az: 'promptu dəyişdin və bir test əla alındı. növbəti addım nədir?', en: 'you changed the prompt, and one test case came out great. what is next?' },
    options: [
      { az: 'bütün testləri yenidən işlədib saymaq', en: 'run all the test cases again and count' },
      { az: 'promptu dərhal işə buraxmaq, çünki alındı', en: 'put the prompt to work at once, because it worked' },
      { az: 'daha dörd qayda əlavə etmək, bəxt gətirəndə', en: 'add four more rules while the luck lasts' },
      { az: 'gözlənilən cavabları modelin yazdığına uyğunlaşdırmaq', en: 'change the expected answers to what the model wrote' },
    ],
    explanation: {
      az: 'bir uğur azdır: dəyişiklik başqa halı poza bilər. gözlənilən cavabı modelə uyğunlaşdırsan, test heç nəyi yoxlamır.',
      en: 'one success is not much: the change may have broken another case. and if you bend the expected answers to the model, the test checks nothing.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-what', idea: 'task',
    question: { az: 'prompt engineering nədir?', en: 'what is prompt engineering?' },
    options: [
      { az: 'tapşırığı aydın yazmaq, testlərlə yoxlamaq və düzəltmək', en: 'writing a clear task, testing it with cases and improving it' },
      { az: 'modeli həmişə düz cavab verməyə məcbur edən sözlər tapmaq', en: 'finding the words that force a model to be always right' },
      { az: 'modelin parametrlərini öz nümunələrinlə yenidən öyrətmək', en: 'training the parameters of a model again with your own cases' },
    ],
    explanation: { az: 'sirli söz yoxdur, aydın iş və yoxlama var.', en: 'there is no magic word, only a clear task and testing.' },
  },
  {
    kind: 'choice', id: 'k-few-shot', idea: 'examples',
    question: { az: 'few-shot ilə training arasında fərq nədir?', en: 'what is the difference between few-shot and training?' },
    options: [
      { az: 'few-shot nümunələri promptdadır, training parametrləri dəyişir', en: 'few-shot examples are in the prompt, training changes the parameters' },
      { az: 'few-shot parametrləri dəyişir, training nümunələri promptdadır', en: 'few-shot changes the parameters, training examples are in the prompt' },
      { az: 'fərq yoxdur, ikisi də nümunələri modeldə həmişəlik saxlayır', en: 'there is none, both keep the examples in the model for good' },
    ],
    explanation: { az: 'növbəti sorğuda nümunələri yenidən göndərməlisən.', en: 'in the next request you have to send the examples again.' },
  },
  {
    kind: 'choice', id: 'k-system', idea: 'role',
    question: { az: 'system prompt nədir?', en: 'what is a system prompt?' },
    options: [
      { az: 'proqramı quranın söhbətin əvvəlinə qoyduğu təlimat', en: 'the instructions a program’s builder puts in front of the chat' },
      { az: 'qonağın söhbətdə yazdığı birinci sual', en: 'the first question that a guest writes in the chat' },
      { az: 'kompüterin model haqqında göstərdiyi xəta mesajı', en: 'the error message that a computer shows about a model' },
    ],
    explanation: { az: 'qonağın yazdığı user mesajıdır.', en: 'what the guest writes is the user message.' },
  },
  {
    kind: 'choice', id: 'k-luck', idea: 'testing',
    question: { az: 'bir yaxşı cavab niyə promptun yaxşı olduğunu sübut etmir?', en: 'why does one good answer not prove that a prompt is good?' },
    options: [
      { az: 'seçimdə təsadüf var və başqa girişlərdə alınmaya bilər', en: 'there is chance in the answers, and other inputs may fail' },
      { az: 'çünki model yaxşı cavabı yalnız bir dəfə verə bilir', en: 'because a model can give a good answer only one time' },
      { az: 'çünki prompt hər işlədiləndə bir az köhnəlir', en: 'because a prompt wears out a little every time it is used' },
    ],
    explanation: { az: 'ona görə bir neçə test və gözlənilən cavab lazımdır.', en: 'that is why you need several cases with expected answers.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'yaxşı prompt sirli söz deyil: aydın tapşırıq, lazımi kontekst, bir neçə nümunə, cavabın forması və yoxlama siyahısıdır.',
    en: 'a good prompt is not a magic word: it is a clear task, the right context, a few examples, the form of the answer, and a list of tests.',
  },
  opening: {
    cast: { left: 'xezri', behind: 'nergiz', right: 'dolma' },
    Props: SignProps,
    shots: [
      { seconds: 2, speaker: 'nergiz', text: { az: 'xəzri, lövhəyə qısa bir şey yaz.', en: 'xəzri, write something short on the sign.' }, moods: { nergiz: 'calm', xezri: 'happy', dolma: 'sleepy' } },
      { seconds: 1.8, speaker: 'xezri', text: { az: 'hazırdır! üç hərf, daha qısası yoxdur.', en: 'done! three letters. it can’t get shorter.' }, moods: { xezri: 'smug', nergiz: 'shocked', dolma: 'sleepy' } },
      { seconds: 2, speaker: 'nergiz', text: { az: '“vvv”?! mən iş saatını demişdim!', en: '“vvv”?! i meant our opening hours!' }, moods: { nergiz: 'furious', xezri: 'shocked', dolma: 'sleepy' } },
      { seconds: 2, speaker: 'xezri', text: { az: 'yox, “qısa bir şey” demişdin.', en: 'no, you said “something short”.' }, moods: { xezri: 'smug', nergiz: 'shocked', dolma: 'calm' } },
      { seconds: 1.6, speaker: 'dolma', text: { az: 'haqlıdır.', en: 'true.' }, moods: { dolma: 'smug', nergiz: 'crying', xezri: 'loving' } },
    ],
  },
  parts: [clearTask, examples, format, steps, role, testing],
  mistakes: [
    {
      title: { az: 'yalnız nəyi istəmədiyini yazmaq', en: 'only saying what you don’t want' },
      wrong: text('write about our tea.\nnot too long. not boring.\nnot too formal.'),
      right: text('write about our tea for the menu.\ntwo sentences.\nname the taste and one food\nthat goes well with it.'),
      why: {
        az: '“uzun olmasın” neçə cümlədir? istədiyini ölçülə bilən şəkildə yaz, onda sən də nəticəni yoxlaya bilərsən.',
        en: 'how many sentences is “not too long”? write what you want in a way that can be measured, and then you can check the result too.',
      },
    },
    {
      title: { az: 'sirli sözlərə güvənmək', en: 'trusting magic words' },
      wrong: text('YOU ARE THE BEST EXPERT EVER!!!\nDO NOT MAKE ANY MISTAKES!!!\nhow much sugar do we need?'),
      right: text('we expect 40 guests on friday.\na guest uses 3 cubes.\nhow many cubes do we need?\nshow the calculation.'),
      why: {
        az: 'böyük hərflər çatmayan rəqəmləri əvəz etmir. model qonaqların sayını bilmir, sən bilirsən. “hesabı göstər” isə cavabı yoxlamağa imkan verir.',
        en: 'capital letters can’t replace missing numbers. the model does not know how many guests are coming, but you do. and “show the calculation” lets you check the answer.',
      },
    },
    {
      title: { az: 'təlimatla materialı qarışdırmaq', en: 'mixing the instructions and the material' },
      wrong: text('make this shorter the tea was cold and\nplease write back to me soon samo'),
      right: text('make the letter shorter: 1 sentence.\n\n<letter>\nthe tea was cold and please write back\nto me soon. samo\n</letter>'),
      why: {
        az: '“mənə cavab yaz” məktubun sözüdür, yoxsa sənin tapşırığın? işarələr sərhədi göstərir. amma bu, möhkəm divar deyil, səbəbini “prompt injection” dərsində görəcəksən.',
        en: 'is “write back to me” a part of the letter or a part of your task? the marks show the border. but they are not a solid wall. the lesson on prompt injection shows why.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'nə, kimə, niyə: yazmadığını model təxmin edir', en: 'what, for whom, why: the model guesses what you leave out' },
      { az: 'few-shot: üç-beş fərqli nümunə, biri çətin', en: 'few-shot: three to five different examples, one of them tricky' },
      { az: 'cavabın formasını de, proqramda yenə yoxla', en: 'name the form of the answer, and still check it in the program' },
      { az: 'böyük işi yoxlana bilən addımlara böl', en: 'split big work into steps that can be checked' },
      { az: 'rol tonu dəyişir, bilik vermir', en: 'a role changes the tone and gives no knowledge' },
      { az: 'test siyahısı yığ, bir dəfəyə bir şeyi dəyiş, say', en: 'collect test cases, change one thing at a time, count' },
    ],
  },
  game: {
    kind: 'bug',
    task: {
      az: 'nərgiz promptu səliqə ilə yazdı, amma bir sətir o birilərinə ziddir və lövhə alınmır. hansı sətirdir?',
      en: 'nərgiz wrote a neat prompt, but one line works against all the others, and the sign goes wrong. which line is it?',
    },
    example: text('write a sign for our door.\npeople read it while they walk past.\nsay when we open and when we close.\nwe open at 9 and close at 22.\nuse at most 8 words.\ntell the whole history of the tea house.\nanswer only with the text of the sign.'),
    bugLine: 6,
    explanation: {
      az: 'bütün tarix 8 sözə sığmaz və yoldan keçən adam onu oxumaz. zidd qaydalardan hansına əməl edəcəyini model özü seçir. həmin sətri çıxar və ya ayrı prompta köçür.',
      en: 'a whole history does not fit into 8 words, and nobody reads it while walking past. when rules fight, the model chooses which one to follow. take the line out, or give it a prompt of its own.',
    },
    fixed: text('write a sign for our door.\npeople read it while they walk past.\nsay when we open and when we close.\nwe open at 9 and close at 22.\nuse at most 8 words.\nanswer only with the text of the sign.'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Anthropic: prompt engineering overview', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
    { title: 'Anthropic: prompting best practices', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices' },
    { title: 'OpenAI: prompt engineering', url: 'https://platform.openai.com/docs/guides/prompt-engineering' },
    { title: 'Google: prompt design strategies (Gemini)', url: 'https://ai.google.dev/gemini-api/docs/prompting-strategies' },
    { title: 'Anthropic: define success criteria and build evaluations', url: 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests' },
    { title: 'Brown and others: language models are few-shot learners', url: 'https://arxiv.org/abs/2005.14165' },
  ],
}
