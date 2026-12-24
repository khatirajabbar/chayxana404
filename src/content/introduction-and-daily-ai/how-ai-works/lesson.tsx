import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  AnswerProps, AskedThreeTimes, ChatApp, CheckedIt, CleanedUp, CodeTool, FourWords, LearnsFromExamples,
  MakesNewText, ManyLayers, MixedUp, NeverSeen, OneWord, OnlyModel, OtherStart, PastedGuest,
  PastedPassword, PlainProgram, SwapModel, TaughtMilk, TaughtTea,
} from './pictures'

// Messages and plans: nothing here runs.
const text = (code: string): Example => ({ language: 'text', code })

// A tiny real model. It counts which word comes after which one, and answers with the most common
// one. A word it has never seen gets the most common word of all.
const tinyModel = `
const mostCommon = (counts) =>
  Object.keys(counts).reduce((best, word) => (counts[word] > counts[best] ? word : best))

function train(text) {
  const all = {}
  const after = {}
  for (const sentence of text.split('.')) {
    const words = sentence.trim().split(' ').filter(Boolean)
    words.forEach((word, i) => {
      all[word] = (all[word] ?? 0) + 1
      if (i === 0) return
      after[words[i - 1]] ??= {}
      after[words[i - 1]][word] = (after[words[i - 1]][word] ?? 0) + 1
    })
  }
  const next = (word) => mostCommon(after[word] ?? all)
  const write = (word, count) => {
    const words = [word]
    for (let i = 0; i < count; i++) words.push(next(words.at(-1)))
    return words.join(' ')
  }
  return { next, write }
}`
const model = (code: string, prints: string) => ({ language: 'javascript', code, prints, setup: tinyModel }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const kinds: Part = {
  title: { az: 'AI, ML, deep learning, LLM', en: 'AI, ML, deep learning, LLM' },
  paragraphs: [
    {
      az: 'AI (süni intellekt) ən geniş sözdür: şəkli tanımaq, tərcümə etmək kimi çətin işləri görən proqramlar. machine learning (ML) bunun bir yoludur: qaydanı insan yazmır, proqram onu nümunələrdən tapır.',
      en: 'AI (artificial intelligence) is the widest word: programs that do hard things, like recognising a picture or translating. machine learning (ML) is one way to get there: nobody writes the rules, the program finds them in examples.',
    },
    {
      az: 'nümunələrdən öyrənilən nəticəyə model deyilir. deep learning çoxqatlı neural network işlədən ML-dir: hesablamalar qat-qat düzülür, bir qatın cavabı növbəti qata keçir.',
      en: 'what comes out of the learning is called a model. deep learning is ML with neural networks of many layers: the calculations are stacked, and each layer passes its answer to the next one.',
    },
    {
      az: 'generativ AI yeni şey yaradır: mətn, şəkil, səs, kod. LLM (large language model, böyük dil modeli) bunun mətn yazan növüdür. çat proqramlarının arxasında çox vaxt LLM durur. bu gün generativ AI demək olar həmişə deep learning ilə qurulur, ona görə aşağıda, samonun qutularında onun içindədir.',
      en: 'generative AI makes something new: text, pictures, sound, code. an LLM (large language model) is the kind that writes text. behind most chat apps there is an LLM. today generative AI is almost always built with deep learning, so in samo’s boxes below it sits inside deep learning.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samonun qutuları iç-içədir. hansını açsın?', en: 'samo’s boxes fit into each other. which one should he open?' },
  choices: [
    {
      label: { az: 'adi proqram', en: 'an ordinary program' },
      mood: 'calm',
      says: { az: 'saat 22-dən sonra bağlıyam. qayda qaydadır.', en: 'closed after 22. a rule is a rule.' },
      example: { language: 'javascript', code: 'const hour = 23;\nif (hour >= 22) {\n  console.log("closed");\n}', prints: 'closed' },
      meaning: {
        az: 'bu, JavaScript kodudur: `hour` 22 və ya daha böyükdürsə, `closed` yaz. qaydanı insan yazıb, öyrənmə yoxdur. bu, AI deyil və hər şey üçün AI lazım da deyil.',
        en: 'this is JavaScript: if `hour` is 22 or more, print `closed`. a person wrote the rule and nothing was learned. this is not AI, and not everything needs AI.',
      },
      Picture: PlainProgram,
    },
    {
      label: same('machine learning'),
      mood: 'smug',
      says: { az: '“pulsuz” görəndə artıq şübhələnirəm.', en: 'when i see “free”, i get suspicious.' },
      example: text('“you won a free samovar!”  spam\n“win free sugar now!”      spam\n“your tea is ready”        ok\n\n“free tea! you won!”       ?'),
      meaning: {
        az: 'spam lazımsız reklam məktubudur. heç kim “free sözü varsa, spamdır” qaydasını yazmayıb. model hazır cavablı məktublara baxıb bunu özü tapır və yeni məktub haqqında təxmin edir.',
        en: 'spam is junk mail. nobody wrote the rule “if it says free, it is spam”. the model finds it by looking at letters with known answers, and then makes a guess about a new one.',
      },
      Picture: LearnsFromExamples,
    },
    {
      label: same('deep learning'),
      mood: 'shocked',
      says: { az: 'neçə qatdır bu? dibi görünmür!', en: 'how many layers? i can’t see the bottom!' },
      example: text('photo -> layer 1 -> layer 2 -> ... -> “cat”'),
      meaning: {
        az: 'şəkil birinci qata girir, hər qat bir az daha mürəkkəb şey tapır, axırda “cat” (pişik) cavabı çıxır. şəkil, səs və uzun mətn üçün çox vaxt bu yol seçilir.',
        en: 'the photo goes into the first layer, every layer finds something a bit more complex, and “cat” comes out at the end. this way is often chosen for pictures, sound and long texts.',
      },
      Picture: ManyLayers,
    },
    {
      label: same('LLM'),
      mood: 'loving',
      says: { az: 'mənə şeir yazdı! mənə!', en: 'it wrote a poem! for me!' },
      example: text('you:   two lines about samo\nmodel: old brass friend, you hum and steam,\n       and pour the night a cup of dream'),
      meaning: {
        az: 'model hazır şeir axtarmadı, mətni söz-söz özü qurdu. spam modeli yalnız “hə, spamdır” deyirdi, generativ model isə yeni məzmun yaradır. (bu şeir nümunə üçün yazılıb.)',
        en: 'the model did not look for a ready poem, it built the text word by word. the spam model only said “yes, spam”, and a generative model makes something new. (this poem was written as an example.)',
      },
      Picture: MakesNewText,
    },
  ],
}

const training: Part = {
  title: { az: 'öyrətmək və soruşmaq', en: 'teaching it and asking it' },
  paragraphs: [
    {
      az: 'training (öyrətmə) zamanı modelə çoxlu nümunə göstərilir və onun içindəki ədədlər dəyişir. bu ədədlərə parametr deyilir. böyük modellərdə onlar milyardlarla olur, öyrətmə də uzun və baha başa gələn işdir.',
      en: 'during training a model is shown a lot of examples, and the numbers inside it change. these numbers are called parameters. big models have billions of them, and training takes long and costs a lot.',
    },
    {
      az: 'inference isə hazır modeldən cavab almaqdır. sən sual yazanda baş verən budur: ədədlər daha dəyişmir. ona görə model öyrətmədən sonra baş verən hadisələri özü bilmir.',
      en: 'inference is getting an answer from the finished model. this is what happens when you ask something: the numbers don’t change anymore. so a model does not know by itself what happened after its training.',
    },
    {
      az: 'aşağıda balaca, amma əsl model var. `train(...)` mətndə hansı sözdən sonra hansının gəldiyini sayır, `model.next("hot")` isə “hot” sözündən sonra ən çox gələni deyir. (bu əmrləri biz yazmışıq, içini burada göstərmirik. ona görə kodu köçürsən, səndə işləməyəcək.)',
      en: 'below is a tiny but real model. `train(...)` counts which word comes after which in a text, and `model.next("hot")` says what came after “hot” most often. (we wrote these commands ourselves and don’t show their insides here, so the code will not run if you copy it.)',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz modelə nə oxutsun?', en: 'what should nərgiz let the model read?' },
  choices: [
    {
      label: { az: 'çox çay', en: 'lots of tea' },
      mood: 'happy',
      says: { az: 'iki dəfə çay, bir dəfə süd. saydı!', en: 'tea twice, milk once. it counted!' },
      example: model('const model = train("hot tea. hot tea. hot milk.");\nconsole.log(model.next("hot"));', 'tea'),
      meaning: {
        az: 'model “hot” (isti) sözündən sonra iki dəfə `tea`, bir dəfə `milk` görüb, ona görə `tea` deyir. çayın nə olduğunu bilmir, yalnız sayını bilir.',
        en: 'after “hot” the model saw `tea` twice and `milk` once, so it says `tea`. it does not know what tea is, it only knows the counts.',
      },
      Picture: TaughtTea,
    },
    {
      label: { az: 'çox süd', en: 'lots of milk' },
      mood: 'shocked',
      says: { az: 'eyni sual, indi süd deyir?!', en: 'same question, and now it says milk?!' },
      example: model('const model = train("hot milk. hot milk. hot tea.");\nconsole.log(model.next("hot"));', 'milk'),
      meaning: {
        az: 'sual və kod eynidir, dəyişən yalnız nümunələrdir. modelin cavabı ona nə göstərildiyindən asılıdır, nümunələr birtərəflidirsə, cavab da birtərəfli olur.',
        en: 'the question and the code are the same, only the examples changed. what a model answers depends on what it was shown. if the examples are one-sided, the answers are too.',
      },
      Picture: TaughtMilk,
    },
    {
      label: { az: 'öyrətmə, soruş', en: 'don’t teach, ask' },
      mood: 'sleepy',
      says: { az: 'üç dəfə soruşdum, heç dəyişmədi.', en: 'i asked three times. nothing changed.' },
      example: model('const model = train("hot tea. hot tea. hot milk.");\nconsole.log(model.next("hot"));\nconsole.log(model.next("hot"));\nconsole.log(model.next("hot"));', 'tea\ntea\ntea'),
      meaning: {
        az: '`train` bir dəfə işlədi, `next` üç dəfə. sual vermək (inference) modelin ədədlərini dəyişmir.',
        en: '`train` ran once and `next` ran three times. asking (inference) does not change the numbers of the model.',
      },
      Picture: AskedThreeTimes,
    },
  ],
}

const story = 'const model = train(\n  "samo makes hot tea. " +\n  "lale makes hot tea. " +\n  "noxud eats sweet cake."\n);\n'

const nextWord: Part = {
  title: { az: 'LLM: növbəti söz hansıdır?', en: 'LLM: what comes next?' },
  paragraphs: [
    {
      az: 'LLM-in əsas işi mətnin davamını təxmin etməkdir. bir parça əlavə edir, yaranan mətnə yenidən baxır, sonra növbəti parçanı əlavə edir. uzun cavab belə yazılır.',
      en: 'the main job of an LLM is to guess how a text goes on. it adds one piece, looks at the new text again, and adds the next piece. that is how a long answer gets written.',
    },
    {
      az: 'bizim balaca model yalnız axırıncı sözə baxır. LLM isə əvvəlki bütün mətnə baxır, sənin yazdığın mətnə də. ona prompt deyilir. seçimdə bir az təsadüf də olur: eyni suala fərqli cavab ala bilərsən.',
      en: 'our tiny model only looks at the last word. an LLM looks at all the text before, and also at what you wrote. that is called the prompt. there is also some chance in the choice: the same question can get different answers.',
    },
    {
      az: 'həmin parçanın adı token-dir. onu “LLM necə işləyir: token, embedding və kontekst” dərsində açacağıq.',
      en: 'such a piece is called a token. the lesson “how LLMs work: tokens, embeddings, and context” opens it up.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma onsuz da bir söz deyir. nə ilə başlasın?', en: 'dolma only says one word anyway. what is the start?' },
  choices: [
    {
      label: { az: '“hot”, bir söz', en: '“hot”, one word' },
      mood: 'sleepy',
      says: { az: 'çay.', en: 'tea.' },
      example: model(story + 'console.log(model.next("hot"));', 'tea'),
      meaning: {
        az: '(`+` iki mətni birləşdirir.) mətndə “hot”-dan sonra həmişə `tea` gəlib. model də onu deyir.',
        en: '(the `+` joins two texts.) in the text, `tea` always came after “hot”. so that is what the model says.',
      },
      Picture: OneWord,
    },
    {
      label: { az: '“samo”, üç söz', en: '“samo”, three words' },
      mood: 'happy',
      says: { az: 'dəmləyir. isti. çay.', en: 'makes. hot. tea.' },
      example: model(story + 'console.log(model.write("samo", 3));', 'samo makes hot tea'),
      meaning: {
        az: '`write` “növbəti söz” addımını üç dəfə təkrar edir: hər təzə söz növbəti təxminin başlanğıcı olur. alındı bütöv cümlə.',
        en: '`write` repeats the step “next word” three times: every new word is the start of the next guess. and there is a whole sentence.',
      },
      Picture: FourWords,
    },
    {
      label: { az: '“noxud”, üç söz', en: '“noxud”, three words' },
      mood: 'smug',
      says: { az: 'yeyir.', en: 'eats.' },
      example: model(story + 'console.log(model.write("noxud", 3));', 'noxud eats sweet cake'),
      meaning: {
        az: 'cümlə “noxud şirin tort yeyir” deməkdir. model eynidir, başlanğıc başqadır, davamı da başqa oldu. prompt da belə işləyir: cavab nə ilə başladığından asılıdır.',
        en: 'same model, another start, and so another ending. a prompt works like this too: the answer depends on how you start.',
      },
      Picture: OtherStart,
    },
  ],
}

const madeUp: Part = {
  title: { az: 'niyə uydurur?', en: 'why does it make things up?' },
  paragraphs: [
    {
      az: 'model əsasən “bu doğrudur?” yox, “bu mətn necə davam edər?” sualı ilə öyrədilir. ona görə bəzən inandırıcı, amma yanlış cavab yazır. buna hallucination deyilir.',
      en: 'an LLM is mainly trained not on “is this true?” but on “how would this text go on?”. so it sometimes writes something that sounds right and is wrong. this is called a hallucination.',
    },
    {
      az: 'səhv cavab da düz cavab kimi səliqəli və əmin səslənir, tonundan bilinmir. az yazılmış mövzular, dəqiq tarixlər, sitatlar və linklər xüsusilə risklidir.',
      en: 'a wrong answer sounds just as neat and sure as a right one, so the tone tells you nothing. rare topics, exact dates, quotes and links are the riskiest.',
    },
    {
      az: 'ona görə cavab başlanğıcdır, sübut deyil: kodu işlət, mənbəni aç, vacib şeyi rəsmi səhifədə yoxla.',
      en: 'so an answer is a start and not a proof: run the code, open the source, and check important things on an official page.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxudun modelindən nə soruşaq?', en: 'what should we ask noxud’s model?' },
  choices: [
    {
      label: { az: 'noxud nə edir?', en: 'what does noxud make?' },
      mood: 'smug',
      says: { az: 'mən çay dəmləyirəm? əlbəttə!', en: 'i make tea? of course i do!' },
      example: model('const model = train(\n  "samo makes tea. " +\n  "samo makes tea. " +\n  "noxud makes noise."\n);\nconsole.log(model.write("noxud", 2));', 'noxud makes tea'),
      meaning: {
        az: 'mətndə belə cümlə yoxdur, orada noxud səs-küy (noise) salır. “makes”-dən sonra ən çox `tea` gəldiyi üçün model iki cümləni qarışdırdı. düzgün quruluş, yanlış fakt.',
        en: 'this sentence was never in the text: there, noxud makes noise. `tea` is the most common word after “makes”, so the model mixed two sentences. good grammar, wrong fact.',
      },
      Picture: MixedUp,
    },
    {
      label: { az: 'heç görmədiyi söz', en: 'a word it never saw' },
      mood: 'happy',
      says: { az: 'qəhvə? bilmirəm. çay!', en: 'coffee? no idea. tea!' },
      example: model('const model = train("hot tea. sweet tea. cold tea.");\nconsole.log(model.next("coffee"));', 'tea'),
      meaning: {
        az: 'model “coffee” sözünü heç görməyib, amma yenə cavab verir, çünki bizimki həmişə nəsə deməlidir. LLM “bilmirəm” yaza bilər, amma həmişə yazmır.',
        en: 'the model has never seen “coffee”, but it answers anyway, because ours always has to say something. an LLM can write “i don’t know”, but it does not always do so.',
      },
      Picture: NeverSeen,
    },
    {
      label: { az: 'yoxlayaq', en: 'let us check' },
      mood: 'shocked',
      says: { az: 'özüm işlətdim... 3 çıxdı!', en: 'i ran it myself... it is 3!' },
      example: { language: 'csharp', code: 'Console.WriteLine(7 / 2);', prints: 'engine' },
      meaning: {
        az: 'tutaq ki, model “C#-da bu, 3.5 yazır” dedi. inandırıcıdır, amma kodu işlədəndə 3 çıxır: iki tam ədəd bölünəndə kəsr atılır. kodun yaxşı tərəfi budur ki, onu dərhal yoxlamaq olur.',
        en: 'say a model told you “in C# this prints 3.5”. it sounds right, but when you run it you get 3: dividing two whole numbers drops the rest. the good thing about code is that you can check it at once.',
      },
      Picture: CheckedIt,
    },
  ],
}

const toolAndModel: Part = {
  title: { az: 'model və alət eyni şey deyil', en: 'a model and a tool are not the same' },
  paragraphs: [
    {
      az: 'model mühərrikdir, alət isə ətrafındakı maşın. alət sənə pəncərə verir, söhbəti yadda saxlayır, faylları açır, internetdə axtarır və bunların hamısını modelə mətn kimi ötürür.',
      en: 'the model is the engine, and the tool is the car around it. the tool gives you a window, keeps the conversation, opens files, searches the web, and passes all of that to the model as text.',
    },
    {
      az: 'məsələn, Claude Anthropic şirkətinin modellər ailəsidir, Claude Code isə onların üstündə qurulmuş kod aləti. GitHub Copilot da alətdir: içində müxtəlif şirkətlərin modellərini seçmək olur. alətləri “AI kod alətləri” dərsində müqayisə edəcəyik.',
      en: 'for example, Claude is a family of models made by Anthropic, and Claude Code is a coding tool built on them. GitHub Copilot is a tool too: you can choose models from different companies in it. the lesson “AI coding tools” compares them.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə modelin yanına nə qoysun?', en: 'what should lalə put next to the model?' },
  choices: [
    {
      label: { az: 'heç nə', en: 'nothing' },
      mood: 'sleepy',
      says: { az: 'danışır, amma yerindən tərpənmir.', en: 'it talks, but it does not get up.' },
      example: text('text -> model -> text'),
      meaning: {
        az: 'tək LLM mətn alır (çoxu şəkil də qəbul edir) və mətn verir. faylını aça bilmir, saytı oxuya bilmir, dünənki söhbəti də xatırlamır.',
        en: 'an LLM alone takes text (many take pictures too) and gives text. it can’t open your file or read a website, and it does not remember yesterday’s chat.',
      },
      Picture: OnlyModel,
    },
    {
      label: { az: 'çat pəncərəsi', en: 'a chat window' },
      mood: 'happy',
      says: { az: 'əvvəl nə dediyini ona mən xatırladıram!', en: 'i remind it of what you said before!' },
      example: text('the earlier messages\n+ results of a web search\n+ your new question\n-> model -> answer'),
      meaning: {
        az: 'alət hər dəfə əvvəlki mesajları da modelə göndərir, ona görə söhbət davam edir. axtarış varsa, tapılan mətni də əlavə edir və model təzə məlumatla cavab verə bilir.',
        en: 'the tool sends the earlier messages along every time, and so the conversation goes on. if it can search, it adds what it found, and the model can answer with fresh information.',
      },
      Picture: ChatApp,
    },
    {
      label: { az: 'fayl və terminal', en: 'files and a terminal' },
      mood: 'shocked',
      says: { az: 'bu, artıq kodumu da dəyişir!', en: 'this one even changes my code!' },
      example: text('model: read Program.cs\ntool:  opens the file\nmodel: change line 4\ntool:  asks you\nyou:   ok'),
      meaning: {
        az: 'model nə etmək istədiyini yazır, işi alət görür: faylı açır, sətri dəyişir, əmri işə salır. nə üçün icazə istəyəcəyi alətdən və ayarlardan asılıdır, ona görə “ok” deməzdən əvvəl oxu.',
        en: 'the model writes what it wants to do, and the tool does it: it opens the file, changes the line, runs the command. when it asks for permission depends on the tool and its settings, so read before you say “ok”.',
      },
      Picture: CodeTool,
    },
    {
      label: { az: 'başqa model', en: 'another model' },
      mood: 'smug',
      says: { az: 'maşın həmin maşın, mühərrik təzə!', en: 'same car, new engine!' },
      example: text('tool:  the same\nmodel: A -> B'),
      meaning: {
        az: 'bəzi alətlərdə modeli dəyişmək olur: düymələr eyni qalır, cavablar dəyişir. ona görə “hansı AI-dan istifadə edirsən?” sualının iki cavabı var: alət və model.',
        en: 'some tools let you change the model: the buttons stay the same and the answers change. so “which AI do you use?” has two answers: the tool and the model.',
      },
      Picture: SwapModel,
    },
  ],
}

const secrets: Part = {
  title: { az: 'ora nəyi yazmaq olmaz?', en: 'what never goes in there?' },
  paragraphs: [
    {
      az: 'internetdəki AI alətinə yazdığın mətn o şirkətin serverinə, yəni uzaqdakı kompüterinə gedir. orada nə qədər saxlandığı, öyrətmədə işlədilib-işlədilmədiyi xidmətdən və ayarlardan asılıdır.',
      en: 'what you type into an online AI tool goes to a server, a computer of that company far away. how long it is kept, and if it is used for training, depends on the service and its settings.',
    },
    {
      az: 'ona görə bunları yazma: parol, API key (proqramın başqa xidmətə girmək üçün parolu), bank və sənəd məlumatları, başqasının şəxsi məlumatı, işin gizli kodu.',
      en: 'so leave these out: passwords, API keys (the password a program uses for another service), bank and ID details, other people’s personal data, and secret code from work.',
    },
    {
      az: 'sual üçün bunlar demək olar heç vaxt lazım deyil: yerinə uydurma söz yaz. parolu artıq göndərmisənsə, mesajı silmək bəs etmir, parolu dəyiş.',
      en: 'you almost never need them for your question: write an invented word in their place. if you have already sent a password, deleting the message is not enough. change the password.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri məktubunu aparır. içində nə olsun?', en: 'xəzri carries your message away. what is in it?' },
  choices: [
    {
      label: { az: 'əsl parol', en: 'a real password' },
      mood: 'happy',
      says: { az: 'heç kimə demərəm! yalnız bütün şəhərə.', en: 'i won’t tell anybody! only the whole city.' },
      example: text('why can i not log in?\nuser: samo\npassword: steam-7431'),
      meaning: {
        az: 'model parolu düzəldə bilməz, cavab üçün də ona ehtiyac yoxdur. indi isə parol başqa kompüterdə də var. onu dəyişmək lazımdır.',
        en: 'the model can’t fix a password and does not need it for an answer. but now it is on somebody else’s computer too, and it has to be changed.',
      },
      Picture: PastedPassword,
    },
    {
      label: { az: 'müştərinin məlumatı', en: 'a guest’s data' },
      mood: 'smug',
      says: { az: 'oho, lalənin 12 manat borcu var!', en: 'oh, lalə owes 12 manat!' },
      example: text('write a kind letter to a guest:\nlale, phone 000-00-00, owes 12 manat'),
      meaning: {
        az: 'bu, sənin yox, başqasının məlumatıdır və o, icazə verməyib. “bir müştəriyə borcu haqqında nəzakətli məktub yaz” demək bəs edir, adı sonra özün qoyarsan.',
        en: 'this is not your data but somebody else’s, and they did not agree. “write a kind letter to a guest about a debt” is enough, and you can put in the name yourself later.',
      },
      Picture: PastedGuest,
    },
    {
      label: { az: 'təmizlənmiş sual', en: 'a cleaned question' },
      mood: 'crying',
      says: { az: 'oğurlamağa heç nə qalmayıb!', en: 'there is nothing left to steal!' },
      example: text('why can i not log in?\nuser: USER\npassword: PASSWORD\nerror: access denied'),
      meaning: {
        az: 'gizli yerlər uydurma sözlərlə əvəz olunub, səhv mesajı isə qalıb. kömək üçün lazım olan da məhz odur.',
        en: 'the secret places hold invented words, and the error message is still there. and that is exactly what is needed to help.',
      },
      Picture: CleanedUp,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'inside', idea: 'kinds',
    question: { az: 'hansı cümlə düzdür?', en: 'which sentence is right?' },
    options: [
      { az: 'machine learning AI-ın bir hissəsidir', en: 'machine learning is a part of AI' },
      { az: 'AI machine learning-in bir hissəsidir', en: 'AI is a part of machine learning' },
      { az: 'AI və machine learning tam eyni şeydir', en: 'AI and machine learning are exactly the same' },
      { az: 'AI yalnız LLM deməkdir, qalanı AI deyil', en: 'AI only means LLMs, and the rest is not AI' },
    ],
    explanation: {
      az: 'qutular iç-içədir: AI, onun içində ML, onun içində deep learning. LLM lap içəridədir.',
      en: 'the boxes fit into each other: AI, inside it ML, inside that deep learning. the LLM is the innermost one.',
    },
  },
  {
    kind: 'choice', id: 'learned-rule', idea: 'kinds',
    question: { az: 'hansı proqram machine learning işlədir?', en: 'which program uses machine learning?' },
    options: [
      { az: 'min ədəd pişik şəklindən pişiyi tanımağı öyrənən', en: 'one that learned from a thousand photos what a cat looks like' },
      { az: 'iki ədədi toplayıb nəticəni ekrana yazan', en: 'one that adds two numbers and prints the result' },
      { az: 'hər gün saat 22-də qapını bağlayan', en: 'one that closes the door every day at 22' },
      { az: 'parolu insanın yazdığı qayda ilə yoxlayan', en: 'one that checks a password by a rule a person wrote' },
    ],
    explanation: {
      az: 'qaydanı nümunələrdən özü tapırsa, ML-dir. qalan üçündə qaydanı insan yazıb.',
      en: 'if it finds the rule in examples by itself, it is ML. in the other three a person wrote the rule.',
    },
  },
  {
    kind: 'output', id: 'cold', idea: 'training',
    example: model('const model = train("cold water. cold juice. cold juice.");\nconsole.log(model.next("cold"));', 'juice'),
    explanation: {
      az: '“cold” sözündən sonra `juice` iki dəfə, `water` bir dəfə gəlib. sıra yox, say həll edir.',
      en: 'after “cold” there was `juice` twice and `water` once. the count decides, not who came first.',
    },
  },
  {
    kind: 'choice', id: 'inference', idea: 'training',
    question: { az: 'hazır modelə sual yazırsan və cavab alırsan. bu nədir?', en: 'you ask a finished model a question and get an answer. what is this?' },
    options: [
      { az: 'inference: model işləyir, parametrləri dəyişmir', en: 'inference: the model works, its parameters don’t change' },
      { az: 'training: hər sual modelin parametrlərini dəyişir', en: 'training: every question changes the parameters' },
      { az: 'axtarış: model hazır cavabı siyahıdan tapır', en: 'a search: the model finds a ready answer in a list' },
      { az: 'quraşdırma: model sənin kompüterinə yazılır', en: 'installing: the model is written to your computer' },
    ],
    explanation: {
      az: 'öyrətmə əvvəlcədən olub. sual verəndə hazır parametrlərlə cavab hesablanır.',
      en: 'the training happened before. when you ask, the answer is calculated with the finished parameters.',
    },
  },
  {
    kind: 'choice', id: 'sure-tone', idea: 'made-up',
    question: { az: 'LLM kitabın adını, səhifəsini və sitatı çox əmin yazdı. nə edək?', en: 'an LLM names a book, a page and a quote, and sounds very sure. what now?' },
    options: [
      { az: 'kitabı açıb sitatı yoxlayaq, o uydurma da ola bilər', en: 'open the book and check the quote, it may be made up' },
      { az: 'inanaq, çünki səhifəni dəqiq göstərib', en: 'believe it, because it gave the exact page' },
      { az: 'inanaq, çünki şübhəsi olsaydı, özü yazardı', en: 'believe it, because it would have told us about doubts' },
      { az: 'atıb gedək, çünki LLM-in cavabı həmişə səhvdir', en: 'throw it away, because LLM answers are always wrong' },
    ],
    explanation: {
      az: 'dəqiq görünən təfərrüat da uydurula bilər. əmin ton heç nəyi sübut etmir, mənbə sübut edir.',
      en: 'details that look exact can be made up as well. a sure tone proves nothing, but a source does.',
    },
  },
  {
    kind: 'choice', id: 'yesterday', idea: 'tool',
    question: { az: 'çat proqramı dünənki xəbəri düz dedi, amma model bir il əvvəl öyrədilib. bu necə ola bilər?', en: 'a chat app knew yesterday’s news, but its model was trained a year ago. how can that be?' },
    options: [
      { az: 'alət internetdə axtarıb, tapdığını modelə verib', en: 'the tool searched the web and gave the result to the model' },
      { az: 'model hər gecə bütün interneti özü öyrənir', en: 'the model learns the whole internet every night' },
      { az: 'model gələcəyi öyrətmə zamanı hesablayıb', en: 'the model worked out the future during its training' },
      { az: 'başqa istifadəçilər sualları ilə modeli dəyişib', en: 'other users changed the model with their questions' },
    ],
    explanation: {
      az: 'modelin özü dəyişməyib. təzə məlumat sualla birlikdə, mətn kimi gəlib.',
      en: 'the model itself did not change. the fresh information came as text, together with the question.',
    },
  },
  {
    kind: 'choice', id: 'model-or-tool', idea: 'tool',
    question: { az: 'proqram faylını açır, sualınla birlikdə LLM-ə göndərir və cavabı göstərir. burada model hansıdır?', en: 'an app opens your file, sends it to an LLM with your question, and shows the answer. which part is the model?' },
    options: [
      { az: 'cavabın mətnini yazan LLM', en: 'the LLM that writes the text of the answer' },
      { az: 'faylı açıb göndərən proqram', en: 'the app that opens the file and sends it' },
      { az: 'cavabın göründüyü pəncərə', en: 'the window where the answer appears' },
      { az: 'sənin faylın və sualın', en: 'your file and your question' },
    ],
    explanation: {
      az: 'fayl, pəncərə və göndərmək alətin işidir. model mətn alır və mətnin davamını yazır.',
      en: 'files, the window and the sending are the tool’s job. the model takes text and writes how it goes on.',
    },
  },
  {
    kind: 'choice', id: 'paste', idea: 'secrets',
    question: { az: 'kodunda səhv var və AI alətindən kömək istəyirsən. hansını göndərmək olar?', en: 'your code has an error, and you want help from an AI tool. what can you send?' },
    options: [
      { az: 'səhv mesajını və `KEY` yazılmış kiçik kodu', en: 'the error message and a small piece of code that says `KEY`' },
      { az: 'səhv mesajını və əsl API key olan kodu', en: 'the error message and the code with the real API key' },
      { az: 'bütün qovluğu, parollar faylı ilə birlikdə', en: 'the whole folder, together with the file of passwords' },
      { az: 'müştərilərin əsl siyahısını, yoxlamaq üçün', en: 'the real list of customers, so it can be tested' },
    ],
    explanation: {
      az: 'səhvi tapmaq üçün əsl açar lazım deyil. yerinə `KEY` yazmaq kifayətdir.',
      en: 'nobody needs the real key to find the error. the word `KEY` in its place is enough.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-llm', idea: 'kinds',
    question: { az: 'LLM nədir?', en: 'what is an LLM?' },
    options: [
      { az: 'mətnin davamını təxmin edən böyük dil modeli', en: 'a large language model that guesses how a text goes on' },
      { az: 'suallara hazır cavabların saxlandığı böyük baza', en: 'a large database with ready answers to questions' },
      { az: 'proqram yazmaq üçün yaradılmış yeni dil', en: 'a new language that was made for writing programs' },
    ],
    explanation: { az: 'L, L və M: large language model.', en: 'L, L and M: large language model.' },
  },
  {
    kind: 'choice', id: 'k-training', idea: 'training',
    question: { az: 'training ilə inference arasında fərq nədir?', en: 'what is the difference between training and inference?' },
    options: [
      { az: 'training parametrləri dəyişir, inference onlarla cavab hesablayır', en: 'training changes the parameters, inference uses them to answer' },
      { az: 'training cavab hesablayır, inference parametrləri dəyişir', en: 'training works out an answer, inference changes the parameters' },
      { az: 'training mətn üçündür, inference isə yalnız şəkillər üçün', en: 'training is for text, and inference is only for pictures' },
    ],
    explanation: { az: 'əvvəl öyrədirlər, sonra soruşursan.', en: 'first it is trained, and then you ask it.' },
  },
  {
    kind: 'choice', id: 'k-hallucination', idea: 'made-up',
    question: { az: 'hallucination nədir və niyə olur?', en: 'what is a hallucination, and why does it happen?' },
    options: [
      { az: 'inandırıcı, amma yanlış cavab: model həqiqəti yox, davamı təxmin edir', en: 'a convincing but wrong answer: a model guesses what follows, not what is true' },
      { az: 'proqramın donması: model çox sualdan yorulur və dayanır', en: 'a frozen program: the model gets tired of questions and stops' },
      { az: 'istifadəçinin səhvi: düz sual verilsə, heç vaxt olmur', en: 'a mistake of the user: with a good question it never happens' },
    ],
    explanation: { az: 'yaxşı sual və mənbə riski azaldır, amma sıfır etmir. yoxlamaq səndə qalır.', en: 'good questions and sources make it rarer, but not impossible. checking is still up to you.' },
  },
  {
    kind: 'choice', id: 'k-tool', idea: 'tool',
    question: { az: 'model ilə alət arasında fərq nədir?', en: 'what is the difference between a model and a tool?' },
    options: [
      { az: 'model cavabı yaradır, alət onu fayl, axtarış və pəncərə ilə birləşdirir', en: 'a model makes the answer, a tool connects it to files, search and a window' },
      { az: 'alət cavabı yaradır, model onu pəncərədə göstərir və yadda saxlayır', en: 'a tool makes the answer, a model shows it in a window and remembers it' },
      { az: 'fərq yoxdur, hər alətin yalnız bir modeli olur', en: 'there is none, every tool has exactly one model' },
    ],
    explanation: { az: 'maşın və mühərrik kimi: eyni alətdə başqa model ola bilər.', en: 'like a car and its engine: the same tool can have another model.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'AI modeli nümunələrdən öyrənir. LLM mətnin davamını təxmin edir, ona görə həm çox işə yarayır, həm də əmin tonla səhv cavab verə bilir.',
    en: 'an AI model learns from examples. an LLM guesses how a text goes on, so it is very useful, and it can also be wrong in a very sure voice.',
  },
  opening: {
    cast: { left: 'kamran', behind: 'lale', right: 'noxud' },
    Props: AnswerProps,
    shots: [
      { seconds: 1.8, speaker: 'kamran', text: { az: 'noxud, 404-ü kim tikib?', en: 'noxud, who built 404?' }, moods: { noxud: 'calm' } },
      { seconds: 2.4, speaker: 'noxud', text: { az: 'usta balaqədəm! 1704-də, çərşənbə günü!', en: 'master balaqədəm! 1704, on a Wednesday!' }, moods: { noxud: 'smug', lale: 'shocked' } },
      { seconds: 2, speaker: 'kamran', text: { az: 'necə də dəqiq bilir! yazıram.', en: 'so exact! i am writing it down.' }, moods: { kamran: 'loving', noxud: 'smug', lale: 'calm' } },
      { seconds: 2, speaker: 'lale', text: { az: 'noxud, bunu haradan bilirsən?', en: 'noxud, how do you know that?' }, moods: { lale: 'furious', noxud: 'calm', kamran: 'calm' } },
      { seconds: 2.2, speaker: 'noxud', text: { az: 'bilmirəm. amma yaxşı səsləndi!', en: 'i don’t. but it sounded good!' }, moods: { noxud: 'happy', kamran: 'crying', lale: 'shocked' } },
    ],
  },
  parts: [kinds, training, nextWord, madeUp, toolAndModel, secrets],
  mistakes: [
    {
      title: { az: 'çatda deyilənin modeli öyrətdiyini düşünmək', en: 'thinking that a chat teaches the model' },
      wrong: model('const model = train("hot tea. hot tea.");\nmodel.next("we only drink hot milk now");\nconsole.log(model.next("hot"));', 'tea'),
      right: model('const model = train("hot milk. hot milk. hot tea.");\nconsole.log(model.next("hot"));', 'milk'),
      why: {
        az: 'sual vermək parametrləri dəyişmir, onları yalnız öyrətmə dəyişir (şirkət söhbətləri sonra yeni öyrətmədə işlədə bilər, bu, ayrı işdir). çat proqramı əvvəlki mesajları “xatırlayırsa”, deməli alət onları yenidən göndərir. təzə söhbətdə vacib şeyi yenə yaz.',
        en: 'asking does not change the parameters, only training does (a company may use chats later in a new training, but that is a separate step). when a chat app “remembers” your earlier messages, the tool is sending them again. in a new chat, write the important things again.',
      },
    },
    {
      title: { az: 'cavabı mənbə saymaq', en: 'treating the answer as a source' },
      wrong: text('AI: “see page 40 of the tea book”\nyou: copy it into your homework'),
      right: text('AI: “see page 40 of the tea book”\nyou: open the book\n\nit has 32 pages'),
      why: {
        az: 'AI 40-cı səhifəni göstərib, kitabda isə cəmi 32 səhifə var. kitab, link və sitat da uydurula bilər. aç, cümləni öz gözünlə tap, sonra işlət.',
        en: 'the AI named page 40, but the book has only 32 pages. books, links and quotes can be made up too. open it, find the sentence with your own eyes, and then use it.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'iç-içə qutular: AI, machine learning, deep learning, generativ AI, LLM', en: 'boxes inside boxes: AI, machine learning, deep learning, generative AI, LLM' },
      { az: 'training parametrləri dəyişir, inference onlarla cavab verir', en: 'training changes the parameters, inference uses them to answer' },
      { az: 'LLM mətnin davamını parça-parça təxmin edir', en: 'an LLM guesses how the text goes on, piece by piece' },
      { az: 'hallucination: inandırıcı, amma yanlış. ona görə yoxla', en: 'a hallucination sounds right and is wrong. so check' },
      { az: 'model mühərrikdir, alət maşındır', en: 'the model is the engine, the tool is the car' },
      { az: 'parol, API key və başqasının məlumatını yazma', en: 'no passwords, no API keys, no data of other people' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'müştərilər sözləri qarışdırıb. hərəsinə lazım olanı ver.', en: 'the customers have mixed up the words. give each one what they need.' },
    customers: [
      {
        who: 'kamran',
        order: { az: 'hazır modelə sual verdim, cavab aldım. bu işin adı nədir?', en: 'i asked a finished model and got an answer. what is that called?' },
        answers: [same('inference'), same('training'), same('hallucination')],
      },
      {
        who: 'lale',
        order: { az: 'model mənə olmayan kitabdan sitat verdi!', en: 'the model quoted a book that does not exist!' },
        answers: [same('hallucination'), same('deep learning'), same('inference')],
      },
      {
        who: 'xezri',
        order: { az: 'nümunə göstərin, öyrənsin, ədədləri dəyişsin!', en: 'show it examples, let it learn, change its numbers!' },
        answers: [same('training'), same('inference'), same('prompt')],
      },
      {
        who: 'dolma',
        order: { az: 'fayl. terminal. pəncərə.', en: 'files. terminal. window.' },
        answers: [
          { az: 'modelin ətrafındakı alət', en: 'the tool around a model' },
          { az: 'modelin parametrləri', en: 'the parameters of a model' },
          { az: 'öyrətmə nümunələri', en: 'the training examples' },
        ],
      },
      {
        who: 'samo',
        order: { az: 'LLM-ə yazdığım mətnin adı nə idi, yadımdan çıxıb...', en: 'the text i write to an LLM, what was it called...' },
        answers: [same('prompt'), { az: 'parametr', en: 'parameter' }, same('training')],
      },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Google: what is machine learning?', url: 'https://developers.google.com/machine-learning/intro-to-ml/what-is-ml' },
    { title: 'Google: machine learning glossary', url: 'https://developers.google.com/machine-learning/glossary' },
    { title: 'IBM: AI, machine learning, deep learning and neural networks', url: 'https://www.ibm.com/think/topics/ai-vs-machine-learning-vs-deep-learning-vs-neural-networks' },
    { title: 'OpenAI: why language models hallucinate', url: 'https://openai.com/index/why-language-models-hallucinate/' },
    { title: 'Anthropic: models overview', url: 'https://platform.claude.com/docs/en/models/overview' },
    { title: 'Claude Code: overview', url: 'https://code.claude.com/docs/en/overview' },
    { title: 'GitHub Docs: supported AI models in Copilot', url: 'https://docs.github.com/en/copilot/reference/ai-models/supported-models' },
    { title: 'NCSC: ChatGPT and large language models, what is the risk?', url: 'https://www.ncsc.gov.uk/blog-post/chatgpt-and-large-language-models-whats-the-risk' },
  ],
}
