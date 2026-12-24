import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  BallOnMilk, BallOnTea, EverythingFits, FarTeam, HighTemperature, LowTemperature, NameIsGone, NapkinProps, NearChay,
  NearCoffee, OneRequest, OtherModel, RareWord, SavedNote, Summary, ThreePieces, TwoRequests,
} from './pictures'

// Every number in this lesson is a toy number that we chose ourselves. No real model was asked.
const csharp = (code: string, prints: string) => ({ language: 'csharp', code, prints }) satisfies Example
const text = (code: string): Example => ({ language: 'text', code })

// Text that is the same in both languages, like a piece of code.
const same = (both: string): LocalizedText => ({ az: both, en: both })

// ---- the toy programs ----

// Cuts a text into the pieces of a list. The first piece that fits is taken.
const cut = (pieces: string, word: string) => `string[] pieces = { ${pieces} };
string text = "${word}";
while (text != "")
{
    foreach (string piece in pieces)
    {
        if (text.StartsWith(piece))
        {
            Console.WriteLine(piece);
            text = text.Substring(piece.Length);
            break;
        }
    }
}`

// 100 places are shared between the tokens, and the ball falls on one of them.
const pick = (next: string, chance: string, ball: number) => `string[] next = { ${next} };
int[] chance = { ${chance} };
int ball = ${ball};
for (int i = 0; i < next.Length; i++)
{
    if (ball < chance[i])
    {
        Console.WriteLine(next[i]);
        break;
    }
    ball = ball - chance[i];
}`
const drink = '"tea", "milk", "sand"'

const distance = (a: string, numbersA: string, b: string, numbersB: string) => `int[] ${a} = { ${numbersA} };
int[] ${b} = { ${numbersB} };
int distance = Math.Abs(${a}[0] - ${b}[0])
    + Math.Abs(${a}[1] - ${b}[1]);
Console.WriteLine(distance);`

const chat = 'var chat = new List<string>\n{\n    "i am kamran", "one tea", "no sugar", "hot"\n};\n'
const removeOldest = (size: number) =>
  `int window = ${size};\n${chat}while (chat.Count > window)\n{\n    chat.RemoveAt(0);\n}\nConsole.WriteLine(string.Join("\\n", chat));`

const toyModel = `

string Model(string text)
{
    if (text.Contains("kamran"))
    {
        return "you are kamran";
    }
    return "i don't know you";
}`

const tokens: Part = {
  title: { az: 'mətn token-lərə bölünür', en: 'text is cut into tokens' },
  paragraphs: [
    {
      az: 'LLM mətni hərf-hərf və ya söz-söz görmür. əvvəlcə tokenizer adlı proqram onu parçalara bölür. belə parçaya token deyilir: bütöv söz, sözün bir hissəsi, bir hərf və ya durğu işarəsi ola bilər.',
      en: 'an LLM does not see text letter by letter or word by word. first, a program called a tokenizer cuts it into pieces. such a piece is a token: a whole word, a part of a word, one letter or a punctuation mark.',
    },
    {
      az: 'hər modelin öz parça siyahısı var və siyahıda hər parçanın öz nömrəsi olur. model məhz bu nömrələri alır. siyahılar fərqli olduğu üçün eyni mətn bir modeldə az, başqasında çox token olur.',
      en: 'every model has its own list of pieces, and every piece has a number in that list. those numbers are what the model gets. the lists are different, so the same text can be few tokens for one model and many for another.',
    },
    {
      az: 'dil də fərq yaradır: eyni fikir bəzi dillərdə qat-qat çox token tutur. bu vacibdir, çünki modelə nə qədər mətn sığdığı və çox vaxt qiymət də token ilə ölçülür. aşağıdakı siyahıları biz uydurmuşuq, əsl siyahılar qat-qat uzundur və əsl tokenizer başqa qaydalarla bölür.',
      en: 'the language matters too: the same idea takes many times more tokens in some languages. this is important, because what fits into a model, and often the price as well, is measured in tokens. we made up the lists below. real lists are far longer, and a real tokenizer cuts by other rules.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud sözü dişləyib parçalayır. necə?', en: 'noxud bites the word into pieces. how?' },
  choices: [
    {
      label: { az: '“teahouses”, A modeli', en: '“teahouses”, model A' },
      mood: 'happy',
      says: { az: 'üç dişləm! çay, ev və quyruğu.', en: 'three bites! tea, house and the tail.' },
      example: csharp(cut('"tea", "house", "s"', 'teahouses'), 'tea\nhouse\ns'),
      meaning: {
        az: 'bir söz üç token oldu. `StartsWith` “mətn bununla başlayırmı?” deməkdir, `Substring` isə tapılan parçanı əvvəldən kəsib atır. şəkildəki ədədlər parçanın siyahıdakı nömrəsidir (0-dan başlayır).',
        en: 'one word became three tokens. `StartsWith` asks if the text begins with this piece, and `Substring` cuts the piece off the front. the numbers in the picture are the places in the list, starting at 0.',
      },
      Picture: ThreePieces,
    },
    {
      label: { az: '“teahouses”, B modeli', en: '“teahouses”, model B' },
      mood: 'shocked',
      says: { az: 'eyni söz, beş dişləm! dişim ağrıdı.', en: 'same word, five bites! my teeth hurt.' },
      example: csharp(cut('"te", "a", "ho", "use", "s"', 'teahouses'), 'te\na\nho\nuse\ns'),
      meaning: {
        az: 'söz eynidir, siyahı başqadır: indi 5 token var. ona görə bir modeldə saydığın token sayı başqa model üçün keçərli deyil.',
        en: 'the word is the same and the list is another one: now it is 5 tokens. so a number of tokens that you counted for one model is not valid for another.',
      },
      Picture: OtherModel,
    },
    {
      label: { az: '“çayxana”, A modeli', en: '“çayxana”, model A' },
      mood: 'crying',
      says: { az: 'bu sözü tanımıram... qırıntı-qırıntı yeyirəm.', en: 'i don’t know this word... crumb by crumb, then.' },
      example: csharp(cut('"tea", "house", "ç", "ay", "x", "an", "a"', 'çayxana'), 'ç\nay\nx\nan\na'),
      meaning: {
        az: '“çayxana” “teahouse” deməkdir. bu siyahıda ingilis sözləri bütövdür, azərbaycan sözü isə yox, ona görə xırda parçalara bölünür. model onu yenə oxuya bilir, amma yer çox tutur.',
        en: '“çayxana” is Azerbaijani for “teahouse”. this list has whole English words but not the Azerbaijani one, so it falls into small pieces. a model can still read it, but it takes more room.',
      },
      Picture: RareWord,
    },
  ],
}

const nextToken: Part = {
  title: { az: 'növbəti token şansla seçilir', en: 'the next token is picked by chance' },
  paragraphs: [
    {
      az: '“AI necə işləyir” dərsində gördük: LLM mətnin davamını parça-parça yazır. hər addımda model siyahıdakı hər token üçün ehtimal hesablayır, yəni “bu, nə qədər uyğundur?”. sonra biri seçilir, mətnə əlavə olunur və hesablama yenidən başlayır.',
      en: 'the lesson “how AI works” showed it: an LLM writes a text piece by piece. in every step the model calculates a probability for each token in its list, which means “how well does it fit?”. then one is picked and added to the text, and the calculation starts again.',
    },
    {
      az: 'seçimdə təsadüf var: çox vaxt ehtimalı yüksək olan token çıxır, amma həmişə yox. ona görə eyni suala iki fərqli cavab ala bilərsən.',
      en: 'there is chance in it: most of the time a very likely token wins, but not always. that is why the same question can get two different answers.',
    },
    {
      az: 'temperature adlı ayar şansların necə bölündüyünü dəyişir. aşağı olanda ən ehtimallı token demək olar həmişə qalib gəlir, yüksək olanda nadir token-lər də şans qazanır. bəzi yeni modellər bu ayarı qəbul etmir və ya nəzərə almır. aşağıdakı faizlər uydurmadır.',
      en: 'a setting called temperature changes how the chances are shared. when it is low, the most likely token wins almost every time. when it is high, rare tokens get a chance too. some new models reject this setting or ignore it. the percentages below are made up.',
    },
  ],
  who: 'xezri',
  tryIt: { az: '“samo mənə isti … verdi.” xəzri topu atır.', en: '“samo gave me a hot …” xəzri throws the ball.' },
  choices: [
    {
      label: { az: 'top 10-a düşür', en: 'the ball lands on 10' },
      mood: 'happy',
      says: { az: 'çay! vıyyy, kim gözləyərdi?', en: 'tea! whoosh, who would have guessed?' },
      example: csharp(pick(drink, '70, 25, 5', 10), 'tea'),
      meaning: {
        az: '100 yer bölünüb: 0–69 `tea`, 70–94 `milk`, 95–99 `sand`. dövr topun hansı hissəyə düşdüyünü tapır. 10 birinci hissədədir. əsl proqramda topu təsadüf atır, burada onu biz seçirik ki, nəticə aydın olsun.',
        en: '100 places are shared out: 0–69 `tea`, 70–94 `milk`, 95–99 `sand`. the loop finds the share where the ball is. 10 is in the first one. in a real program the ball is random. here we choose it, so you can see what happens.',
      },
      Picture: BallOnTea,
    },
    {
      label: { az: 'top 87-yə düşür', en: 'the ball lands on 87' },
      mood: 'smug',
      says: { az: 'süd! eyni cümlə, başqa külək.', en: 'milk! same sentence, another wind.' },
      example: csharp(pick(drink, '70, 25, 5', 87), 'milk'),
      meaning: {
        az: 'şanslar eynidir, top başqa yerə düşdü. `milk` ən ehtimallı deyildi, amma mümkün idi. indi cavabın qalanı “isti süd”ün davamı olacaq.',
        en: 'the chances are the same, but the ball fell somewhere else. `milk` was not the most likely one, but it was possible. now the rest of the answer goes on after “hot milk”.',
      },
      Picture: BallOnMilk,
    },
    {
      label: { az: '87, aşağı temperature', en: '87, low temperature' },
      mood: 'sleepy',
      says: { az: 'yenə çay. həmişə çay. darıxdım.', en: 'tea again. always tea. i am bored.' },
      example: csharp(pick(drink, '88, 11, 1', 87), 'tea'),
      meaning: {
        az: 'top yenə 87-dədir, amma `tea`-nin payı 70-dən 88-ə böyüyüb. aşağı temperature cavabları bir-birinə oxşadır. onları doğru etmir: ən ehtimallı söz də səhv ola bilər.',
        en: 'the ball is on 87 again, but the share of `tea` grew from 70 to 88. a low temperature makes the answers more alike. it does not make them true: the most likely word can be wrong as well.',
      },
      Picture: LowTemperature,
    },
    {
      label: { az: '87, yüksək temperature', en: '87, high temperature' },
      mood: 'loving',
      says: { az: 'isti qum! budur əsl şeir!', en: 'hot sand! now that is poetry!' },
      example: csharp(pick(drink, '54, 32, 14', 87), 'sand'),
      meaning: {
        az: 'şanslar yaxınlaşıb: `sand` (qum) 5 yox, 14 yer tutur və top ora düşdü. yeni fikir axtaranda xoşdur, dəqiq cavab lazım olanda yox.',
        en: 'the chances moved closer together: `sand` has 14 places instead of 5, and the ball hit it. that is nice when you look for new ideas, and not when you need an exact answer.',
      },
      Picture: HighTemperature,
    },
  ],
}

const embeddings: Part = {
  title: { az: 'embedding: məna ədədlərlə', en: 'embeddings: meaning as numbers' },
  paragraphs: [
    {
      az: 'token-in nömrəsi onun mənası haqqında heç nə demir. ona görə model hər token-i ədədlər siyahısına çevirir. bu siyahıya embedding deyilir. onu xəritədəki yer kimi təsəvvür et: mənası yaxın olanlar bir-birinə yaxın durur.',
      en: 'the number of a token says nothing about its meaning. so the model turns every token into a list of numbers. such a list is called an embedding. think of it as a place on a map: things with a similar meaning stand near each other.',
    },
    {
      az: 'bu yerləri insan yazmır, onlar öyrətmə zamanı çoxlu mətndən alınır. bizim xəritədə 2 ədəd var, əslində isə yüzlərlə, minlərlə olur və ayrıca hər ədədin aydın adı olmur.',
      en: 'nobody writes these places down by hand. they come out of the training, from a lot of text. our map has 2 numbers, real ones have hundreds or thousands, and a single number usually has no clear name.',
    },
    {
      az: 'bütöv cümlənin və ya sənədin də embedding-i olur, onu ayrıca embedding modeli hazırlayır. onunla sözə görə yox, mənaya görə axtarırlar. bunu “vector embedding və semantik axtarış” dərsində quracağıq.',
      en: 'a whole sentence or document can have an embedding too, made by a separate embedding model. it is used to search by meaning and not by exact words. we will build that in the lesson “vector embeddings and semantic search”.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə rəfi mənaya görə düzür. `tea` ilə nəyi ölçək?', en: 'lalə sorts her shelf by meaning. what should we measure `tea` against?' },
  choices: [
    {
      label: same('coffee'),
      mood: 'calm',
      says: { az: 'ikisi də isti-isti içilir, yan-yana dursun.', en: 'both are hot drinks. side by side, please.' },
      example: csharp(distance('tea', '8, 9', 'coffee', '9, 8'), '2'),
      meaning: {
        az: '`Math.Abs` fərqi mənfi işarəsiz verir: 8 - 9 üçün 1. iki fərqi topladıq, məsafə 2 oldu. ədəd kiçikdirsə, mənalar yaxındır. (bu ədədləri biz uydurmuşuq.)',
        en: '`Math.Abs` gives a difference without the minus: 1 for 8 - 9. we added both differences and the distance is 2. a small number means a similar meaning. (we made these numbers up.)',
      },
      Picture: NearCoffee,
    },
    {
      label: same('çay'),
      mood: 'loving',
      says: { az: 'başqa dil, eyni stəkan!', en: 'another language, the same glass!' },
      example: csharp(distance('tea', '8, 9', 'chay', '8, 8'), '1'),
      meaning: {
        az: '`tea` və “çay” yazılışca oxşamır, ortaq hərfləri yalnız `a`-dır. mənaları isə eynidir, ona görə xəritədə yaxındırlar. çoxdilli modellərdə bir dildə soruşub başqa dildəki mətni tapmaq buna görə mümkündür.',
        en: '`tea` and “çay” (Azerbaijani for tea) look different, they only share the `a`. but they mean the same, so they are close on the map. this is how a model of many languages can find a text in one language when you ask in another.',
      },
      Picture: NearChay,
    },
    {
      label: same('team'),
      mood: 'shocked',
      says: { az: 'komanda? bunun çayla nə işi var?', en: 'a team? what does that have to do with tea?' },
      example: csharp(distance('tea', '8, 9', 'team', '1, 3'), '13'),
      meaning: {
        az: '`tea` və `team` (komanda) cəmi bir hərflə fərqlənir, amma məsafə 13-dür. embedding yazılışı yox, mənanı tutuşdurur.',
        en: '`tea` and `team` differ by only one letter, but the distance is 13. embeddings compare the meaning, not the spelling.',
      },
      Picture: FarTeam,
    },
  ],
}

const contextWindow: Part = {
  title: { az: 'context window: dəsmala nə sığır?', en: 'the context window: what fits on the napkin?' },
  paragraphs: [
    {
      az: 'context window (kontekst pəncərəsi) modelin bir dəfəyə görə bildiyi bütün mətndir: təlimatlar, söhbətin əvvəli, əlavə etdiyin fayl, sualın və yazılan cavabın özü. ölçüsü token ilə sayılır və hər modeldə başqadır.',
      en: 'the context window is all the text that a model can see at once: instructions, the earlier conversation, the file you added, your question, and also the answer while it is being written. its size is counted in tokens and is different for every model.',
    },
    {
      az: 'dolanda nə olur? bu, proqramdan asılıdır: biri xəta verir, biri cavabı yarıda kəsir, biri köhnə mesajları atır, biri isə onları qısa xülasə ilə əvəz edir. atılan mətni model daha görmür.',
      en: 'what happens when it is full? that depends on the program: one shows an error, one cuts the answer short, one drops the oldest messages, and one replaces them with a short summary. the model can’t see what was dropped.',
    },
    {
      az: 'böyük pəncərə də hər şeyi həll etmir. mətn uzandıqca model içindəki vacib şeyi daha pis tapa bilər. ona görə hamısını yox, lazım olanı ver, yeni mövzu üçün yeni söhbət aç.',
      en: 'a big window does not solve everything. the longer the text, the worse a model may get at finding the important thing in it. so give it what it needs and not everything, and open a new chat for a new topic.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samonun dəsmalına neçə sətir sığsın?', en: 'how many lines should fit on samo’s napkin?' },
  choices: [
    {
      label: { az: '4 sətir', en: '4 lines' },
      mood: 'happy',
      says: { az: 'hər şey yerindədir. xoş gəldin, kamran!', en: 'everything is here. welcome, kamran!' },
      example: csharp(removeOldest(4), 'i am kamran\none tea\nno sugar\nhot'),
      meaning: {
        az: '4 mesaj, 4 yer: heç nə silinmədi. sadə olsun deyə burada mesaj sayırıq, əsl pəncərə isə token sayır.',
        en: '4 messages and 4 places: nothing was removed. we count messages here to keep it simple, but a real window counts tokens.',
      },
      Picture: EverythingFits,
    },
    {
      label: { az: '3 sətir, köhnəni at', en: '3 lines, drop the oldest' },
      mood: 'shocked',
      says: { az: 'isti, şəkərsiz çay! …kimə?', en: 'hot tea, no sugar! …for whom?' },
      example: csharp(removeOldest(3), 'one tea\nno sugar\nhot'),
      meaning: {
        az: '`RemoveAt(0)` ən köhnə mesajı sildi, orada isə ad yazılmışdı. model “unutmadı”: o mətn ona ümumiyyətlə göndərilmir. uzun söhbətdə vacib şeyi təkrar yazmaq buna görə kömək edir.',
        en: '`RemoveAt(0)` removed the oldest message, and the name was in it. the model did not “forget”: that text is not sent to it at all anymore. this is why it helps to repeat the important things in a long chat.',
      },
      Picture: NameIsGone,
    },
    {
      label: { az: '3 sətir, xülasə yaz', en: '3 lines, write a summary' },
      mood: 'smug',
      says: { az: 'iki sətri bir sətrə sığışdırdım!', en: 'i squeezed two lines into one!' },
      example: csharp(
        `int window = 3;\n${chat}if (chat.Count > window)\n{\n    chat.RemoveAt(0);\n    chat[0] = "kamran, one tea";\n}\nConsole.WriteLine(string.Join("\\n", chat));`,
        'kamran, one tea\nno sugar\nhot',
      ),
      meaning: {
        az: 'iki köhnə mesajın yerinə bir qısa xülasə qaldı, ad da yerindədir. xülasədə təfərrüat itə bilər, ona görə vacib qaydanı fayla yaz və ya yenidən de.',
        en: 'two old messages were replaced with one short summary, and the name is still there. a summary can lose details, so keep an important rule in a file, or say it again.',
      },
      Picture: Summary,
    },
  ],
}

const noMemory: Part = {
  title: { az: 'model sorğular arasında heç nə xatırlamır', en: 'the model remembers nothing between requests' },
  paragraphs: [
    {
      az: 'proqram modelə bir sorğu (request) göndərir, model cavab verir və iş bitir. sonrakı sorğuda model əvvəlkindən heç nə saxlamayıb: gördüyü yalnız indi göndərilən mətndir.',
      en: 'a program sends the model a request, the model answers, and that is the end. in the next request the model has kept nothing from the one before: all it sees is the text that is sent now.',
    },
    {
      az: 'bəs çat sənin adını haradan bilir? proqram hər dəfə söhbəti (pəncərəyə sığan qədər) yenidən göndərir. “yaddaş” funksiyası da belədir: qeydi proqram saxlayır və mətnə qatır.',
      en: 'so how does a chat know your name? the program sends the conversation (as much as fits) again every time. a “memory” feature is similar: the program keeps notes and adds them to the text.',
    },
    {
      az: 'bunu bilmək çox şeyi izah edir: yeni söhbət niyə səni tanımır, uzun söhbət niyə daha çox token tutur və nə üçün təlimat faylları var.',
      en: 'knowing this explains a lot: why a new chat does not know you, why a long chat uses more tokens, and why there are instruction files.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma hər dəfə təzədən oyanır. ona nə deyək?', en: 'dolma wakes up from zero every time. what do we say?' },
  choices: [
    {
      label: { az: 'iki ayrı sorğu', en: 'two separate requests' },
      mood: 'sleepy',
      says: { az: 'kimsən?', en: 'who?' },
      example: csharp('Console.WriteLine(Model("i am kamran"));\nConsole.WriteLine(Model("who am i?"));' + toyModel, "you are kamran\ni don't know you"),
      meaning: {
        az: '`Model` oyuncaq modeldir: `Contains` ilə mətndə “kamran” sözünün olub-olmadığına baxır. ikinci sorğuda ad yoxdur, birincini isə heç kim saxlamayıb.',
        en: '`Model` is a toy: with `Contains` it looks if the word “kamran” is in the text. the second request has no name in it, and nobody kept the first one.',
      },
      Picture: TwoRequests,
    },
    {
      label: { az: 'söhbəti də göndər', en: 'send the chat too' },
      mood: 'happy',
      says: { az: 'kamran.', en: 'kamran.' },
      example: csharp('string chat = "i am kamran. ";\nConsole.WriteLine(Model(chat + "who am i?"));' + toyModel, 'you are kamran'),
      meaning: {
        az: 'eyni model, eyni sual, amma söhbətin əvvəli də mətndədir. çat proqramları belə işləyir.',
        en: 'the same model and the same question, but now the earlier chat is in the text as well. this is how chat apps work.',
      },
      Picture: OneRequest,
    },
    {
      label: { az: 'qeyd əlavə et', en: 'add a saved note' },
      mood: 'smug',
      says: { az: 'yazılıb.', en: 'written.' },
      example: csharp('string note = "the guest is kamran. ";\nConsole.WriteLine(Model(note + "who am i?"));' + toyModel, 'you are kamran'),
      meaning: {
        az: 'söhbət yenidir, amma proqram dünəndən qeyd saxlayıb və onu sualın qabağına qoyur. modelin özü dəyişməyib, dəyişən yenə mətndir.',
        en: 'the chat is new, but the program kept a note from yesterday and puts it in front of the question. the model itself did not change. again it is only the text that did.',
      },
      Picture: SavedNote,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'output', id: 'cut-sugar', idea: 'tokens',
    example: csharp(cut('"su", "gar", "s", "u"', 'sugars'), 'su\ngar\ns'),
    explanation: {
      az: 'əvvəl `su` uyğun gəlir, qalan “gars” `gar` ilə başlayır, axırda `s` qalır. üç token.',
      en: '`su` fits first, the rest “gars” begins with `gar`, and `s` is left at the end. three tokens.',
    },
  },
  {
    kind: 'choice', id: 'two-counts', idea: 'tokens',
    question: { az: 'eyni məktub bir modeldə 90, o birində 120 token oldu. niyə?', en: 'the same letter is 90 tokens for one model and 120 for another. why?' },
    options: [
      { az: 'modellərin parça siyahıları fərqlidir', en: 'the models have different lists of pieces' },
      { az: 'modellərdən biri məktubu səhv oxuyub', en: 'one of the models read the letter wrongly' },
      { az: 'token söz deməkdir, biri sözləri səhv sayıb', en: 'a token is a word, and one of them miscounted' },
      { az: 'ikinci model məktuba öz sözlərini əlavə edib', en: 'the second model added words of its own' },
    ],
    explanation: {
      az: 'hər modelin öz tokenizer-i var. ona görə token-ləri işlədəcəyin model üçün say.',
      en: 'every model has its own tokenizer. so count the tokens for the model that you will use.',
    },
  },
  {
    kind: 'output', id: 'ball-75', idea: 'chance',
    example: csharp(pick('"cake", "jam"', '60, 40', 75), 'jam'),
    explanation: {
      az: '75 60-dan kiçik deyil, ona görə `cake` keçilir və 75 - 60 = 15 qalır. 15 40-dan kiçikdir: `jam`.',
      en: '75 is not less than 60, so `cake` is passed, and 75 - 60 = 15 is left. 15 is less than 40: `jam`.',
    },
  },
  {
    kind: 'choice', id: 'low-temperature', idea: 'chance',
    question: { az: 'temperature-u aşağı saldıq. nə dəyişdi?', en: 'we lowered the temperature. what changed?' },
    options: [
      { az: 'cavablar bir-birinə daha çox oxşayır', en: 'the answers are more alike' },
      { az: 'cavablar artıq həmişə doğrudur', en: 'the answers are always true now' },
      { az: 'model yeni məlumatı daha tez öyrənir', en: 'the model learns new facts faster' },
      { az: 'context window daha böyük olur', en: 'the context window gets bigger' },
    ],
    explanation: {
      az: 'aşağı temperature ən ehtimallı token-in payını böyüdür. ehtimallı isə doğru demək deyil.',
      en: 'a low temperature gives the most likely token a bigger share. and likely does not mean true.',
    },
  },
  {
    kind: 'output', id: 'cake-pie', idea: 'embeddings',
    example: csharp(distance('cake', '6, 2', 'pie', '5, 4'), '3'),
    explanation: {
      az: 'fərqlər 1 və 2-dir (`Math.Abs` mənfi işarəni atır), cəmi 3. kiçik ədəd yaxın məna deməkdir.',
      en: 'the differences are 1 and 2 (`Math.Abs` drops the minus), together 3. a small number means a similar meaning.',
    },
  },
  {
    kind: 'choice', id: 'near-words', idea: 'embeddings',
    question: { az: 'yaxşı embedding-də hansı cüt bir-birinə ən yaxın olar?', en: 'with good embeddings, which pair would be the closest?' },
    options: [
      { az: '“həkim” və “tibb bacısı”', en: '“doctor” and “nurse”' },
      { az: '“həkim” və “hakim”', en: '“house” and “mouse”' },
      { az: '“kitab” və “külək”', en: '“book” and “wind”' },
      { az: '“qaşıq” və “qaçış”', en: '“spoon” and “soon”' },
    ],
    explanation: {
      az: 'embedding yazılışa yox, mənaya baxır. bir hərflə fərqlənən iki söz mənaca çox uzaq ola bilər.',
      en: 'embeddings look at the meaning and not at the spelling. two words that differ by one letter can be far apart in meaning.',
    },
  },
  {
    kind: 'choice', id: 'rule-is-gone', idea: 'window',
    question: { az: 'uzun söhbətin əvvəlində “qiymətləri manatla yaz” demişdin. iki saatdan sonra model dollarla yazır. ən ağlabatan səbəb?', en: 'at the start of a long chat you said “write prices in manat”. two hours later the model writes dollars. what is a likely reason?' },
    options: [
      { az: 'pəncərə dolub və proqram həmin mesajı atıb', en: 'the window was full and the program dropped that message' },
      { az: 'model yorulub, ona bir az dincəlmək lazımdır', en: 'the model is tired and needs a little break' },
      { az: 'model söhbət vaxtı dollarla yazmağı öyrənib', en: 'the model learned to write dollars during the chat' },
      { az: 'token-lər iki saatdan sonra köhnəlib silinir', en: 'tokens get old and disappear after two hours' },
    ],
    explanation: {
      az: 'bir çox proqram dolu pəncərədə köhnə mesajı atır və ya qısaldır. qaydanı yenidən yaz. mətn uzananda qayda pəncərədə olsa da, diqqətdən qaça bilər.',
      en: 'many programs drop or shorten old messages when the window is full. write the rule again. in a long text a rule can also be overlooked while it is still in the window.',
    },
  },
  {
    kind: 'choice', id: 'new-chat', idea: 'memory',
    question: { az: 'proqram modelə yalnız “davam et” sözünü göndərdi, söhbəti yox. model nəyi görür?', en: 'a program sends the model only the words “go on”, without the chat. what does the model see?' },
    options: [
      { az: 'yalnız “davam et” sözlərini', en: 'only the words “go on”' },
      { az: 'bütün söhbəti, çünki onu yadda saxlayıb', en: 'the whole chat, because it remembers it' },
      { az: 'son cavabını, çünki onu özü yazıb', en: 'its last answer, because it wrote that itself' },
      { az: 'başqa istifadəçilərin də söhbətlərini', en: 'the chats of other users as well' },
    ],
    explanation: {
      az: 'model sorğular arasında heç nə saxlamır. söhbəti hər dəfə proqram göndərməlidir.',
      en: 'the model keeps nothing between requests. the program has to send the chat every time.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-token', idea: 'tokens',
    question: { az: 'token nədir?', en: 'what is a token?' },
    options: [
      { az: 'modelin işlədiyi mətn parçası: söz və ya sözün hissəsi ola bilər', en: 'a piece of text the model works with: a word, or a part of one' },
      { az: 'həmişə bir bütöv söz: boşluqların arasında nə varsa', en: 'always one whole word: whatever stands between two spaces' },
      { az: 'modelə girmək üçün parol: onu heç kimə göstərmirsən', en: 'the password for a model: you never show it to anybody' },
    ],
    explanation: { az: 'parçaların siyahısı hər modeldə başqadır.', en: 'the list of pieces is different for every model.' },
  },
  {
    kind: 'choice', id: 'k-embedding', idea: 'embeddings',
    question: { az: 'embedding nə üçün lazımdır?', en: 'what is an embedding for?' },
    options: [
      { az: 'mənanı ədədlərlə göstərir ki, yaxınlığı hesablamaq olsun', en: 'it shows meaning as numbers, so that closeness can be calculated' },
      { az: 'mətni kiçildir ki, kompüterdə daha az yer tutsun', en: 'it makes a text smaller, so that it takes less room on the disk' },
      { az: 'mətni gizli koda çevirir ki, başqası oxuya bilməsin', en: 'it turns a text into a secret code, so that nobody can read it' },
    ],
    explanation: { az: 'mənası yaxın olanların ədədləri də yaxın olur.', en: 'things with a similar meaning get numbers that are close.' },
  },
  {
    kind: 'choice', id: 'k-window', idea: 'window',
    question: { az: 'training ilə context window arasında fərq nədir?', en: 'what is the difference between training and the context window?' },
    options: [
      { az: 'training modeli qurur, pəncərə isə onun indi gördüyü mətndir', en: 'training builds the model, the window is the text it sees now' },
      { az: 'pəncərə modeli qurur, training isə onun indi gördüyü mətndir', en: 'the window builds the model, training is the text it sees now' },
      { az: 'fərq yoxdur: pəncərədəki hər mətn modeldə həmişəlik qalır', en: 'there is none: all text in the window stays in the model for good' },
    ],
    explanation: { az: 'pəncərədəki mətn modelin parametrlərini dəyişmir.', en: 'the text in the window does not change the parameters of the model.' },
  },
  {
    kind: 'choice', id: 'k-same-question', idea: 'chance',
    question: { az: 'eyni sual niyə iki fərqli cavab ala bilər?', en: 'why can the same question get two different answers?' },
    options: [
      { az: 'növbəti token ehtimallara görə, bir az da təsadüflə seçilir', en: 'the next token is picked by probability, with some chance in it' },
      { az: 'model hər sualdan sonra yenidən öyrədilir və dəyişir', en: 'the model is trained again after every question and changes' },
      { az: 'model bir dəfə doğru, bir dəfə səhv yazmağa çalışır', en: 'the model tries to be right one time and wrong the other time' },
    ],
    explanation: { az: 'bir fərqli token bütün davamı dəyişə bilər.', en: 'one different token can change everything that follows.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'LLM mətni token-lərə bölür, hər addımda növbəti token-i ehtimala görə seçir və yalnız context window-dakı mətni görür.',
    en: 'an LLM cuts text into tokens, picks the next token by probability in every step, and only sees the text in its context window.',
  },
  opening: {
    cast: { left: 'kamran', behind: 'samo', right: 'noxud' },
    Props: NapkinProps,
    shots: [
      { seconds: 2.2, speaker: 'kamran', text: { az: 'yaz, samo: adım kamrandır. bir çay…', en: 'write, samo: my name is kamran. one tea…' }, moods: { kamran: 'smug', noxud: 'calm' } },
      { seconds: 2, speaker: 'kamran', text: { az: '…şəkərsiz, bir də nanəli…', en: '…no sugar, and some mint…' }, moods: { kamran: 'loving', samo: 'sleepy' } },
      { seconds: 2.2, speaker: 'samo', text: { az: 'dəsmal doldu. yuxarını silirəm.', en: 'the napkin is full. i wipe off the top.' }, moods: { samo: 'calm', kamran: 'calm', noxud: 'shocked' } },
      { seconds: 2, speaker: 'samo', text: { az: 'hazırdır! bəs bu çay kimindir?', en: 'ready! so, whose tea is this?' }, moods: { samo: 'happy', kamran: 'shocked', noxud: 'happy' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'adımı lap birinci demişdim!', en: 'my name was the first thing i said!' }, moods: { kamran: 'crying', samo: 'shocked', noxud: 'smug' } },
    ],
  },
  parts: [tokens, nextToken, embeddings, contextWindow, noMemory],
  mistakes: [
    {
      title: { az: 'sözləri sayıb token saymaq', en: 'counting words and calling them tokens' },
      wrong: text('the letter has 500 words,\nso it is 500 tokens'),
      right: text('count the tokens with the counter\nof the model that i will use'),
      why: {
        az: 'bir söz bir neçə token ola bilər, azərbaycanca mətndə bu tez-tez olur. təxmin yox, dəqiq say lazımdırsa, modeli hazırlayan şirkətin token sayğacından istifadə et.',
        en: 'one word can be several tokens, and in languages other than English that happens often. if you need a number and not a guess, use the token counter of the company that makes the model.',
      },
    },
    {
      title: { az: 'yeni söhbətdən dünənkini gözləmək', en: 'expecting a new chat to know yesterday' },
      wrong: text('(a new chat)\nyou: do it like yesterday'),
      right: text('(a new chat)\nyou: write a sign for the door.\n     like this one: “open 9-22”.\n     at most 6 words.'),
      why: {
        az: 'yeni söhbətdə dünənki mətn yoxdur. bəzi proqramlar qeyd saxlayır, amma nəyi saxladığını görmədən ona güvənmə. lazım olanı mətnə yaz.',
        en: 'yesterday’s text is not in a new chat. some programs keep notes, but don’t rely on that unless you can see what they kept. write what is needed into the text.',
      },
    },
    {
      title: { az: '“ən ehtimallı” ilə “doğru”nu qarışdırmaq', en: 'mixing up “most likely” and “true”' },
      wrong: csharp('string[] next = { "tea", "coffee" };\nint[] chance = { 80, 20 };\nConsole.WriteLine(next[0]);\n// 80 %, so it must be true', 'tea'),
      right: csharp('string model = "tea";  // the likely word\nstring menu = "coffee"; // what is written there\nConsole.WriteLine(model == menu);', 'False'),
      why: {
        az: 'ehtimal “bu söz bura nə qədər uyğundur?” sualının cavabıdır, “bu, doğrudurmu?” sualının yox. doğruluğu mənbə ilə yoxlayırlar.',
        en: 'a probability answers “how well does this word fit here?” and not “is this true?”. to know if it is true, you compare it with a source.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'token mətn parçasıdır, söz deyil. sayı modeldən və dildən asılıdır', en: 'a token is a piece of text, not a word. the count depends on model and language' },
      { az: 'hər addımda növbəti token ehtimala görə, bir az təsadüflə seçilir', en: 'in every step the next token is picked by probability, with some chance' },
      { az: 'aşağı temperature: oxşar cavablar. doğru cavab demək deyil', en: 'low temperature: similar answers. that does not mean true answers' },
      { az: 'embedding: məna ədədlərlə. yaxın məna, yaxın ədədlər', en: 'embedding: meaning as numbers. similar meaning, close numbers' },
      { az: 'context window: modelin bir dəfəyə gördüyü bütün mətn', en: 'context window: all the text that the model sees at once' },
      { az: 'model sorğular arasında heç nə saxlamır, söhbəti proqram göndərir', en: 'the model keeps nothing between requests, the program sends the chat' },
    ],
  },
  game: {
    kind: 'order',
    task: {
      az: 'kamran adını deyir, model salam verir, sonra kamran sual verir. sətirləri elə düz ki, model bütün söhbəti alsın.',
      en: 'kamran says his name, the model greets him, and then he asks a question. order the lines so that the model gets the whole chat.',
    },
    lines: [
      'var chat = new List<string>();',
      'chat.Add("user: i am kamran");',
      'chat.Add("model: hello, kamran");',
      'chat.Add("user: who am i?");',
      'string text = string.Join("\\n", chat);',
      'Console.WriteLine(text);',
    ],
    explanation: {
      az: 'əvvəl boş siyahı, sonra mesajlar yarandığı sıra ilə, axırda hamısı bir mətn olur. proqram modelə hər dəfə məhz belə bir mətn göndərir.',
      en: 'first an empty list, then the messages in the order they happened, and at the end all of them become one text. a program sends the model a text like this every time.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'OpenAI: what are tokens and how to count them', url: 'https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them' },
    { title: 'Google: understand and count tokens (Gemini)', url: 'https://ai.google.dev/gemini-api/docs/tokens' },
    { title: 'Anthropic: glossary (tokens, temperature, context window)', url: 'https://platform.claude.com/docs/en/about-claude/glossary' },
    { title: 'Anthropic: context windows', url: 'https://platform.claude.com/docs/en/build-with-claude/context-windows' },
    { title: 'Anthropic: the Messages API is stateless', url: 'https://platform.claude.com/docs/en/build-with-claude/working-with-messages' },
    { title: 'Anthropic: model deprecations (temperature)', url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations' },
    { title: 'Google: text generation (temperature in new Gemini models)', url: 'https://ai.google.dev/gemini-api/docs/text-generation' },
    { title: 'Google: embeddings', url: 'https://ai.google.dev/gemini-api/docs/embeddings' },
    { title: 'Petrov and others: language model tokenizers introduce unfairness between languages', url: 'https://arxiv.org/abs/2305.15425' },
  ],
}
