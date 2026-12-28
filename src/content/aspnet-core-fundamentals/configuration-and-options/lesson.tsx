import type { Lesson, LocalizedText, Part, Question } from '../../types'
import { program, serverForLetters } from '../teaHouseServer'
import {
  ColonInCode, CommandLineWins, Filled, FoundAtTheStart, FoundByTheGuest, FromTheClass, NobodyChecks, NothingUnderThatName, OneUnderscore,
  OnlyTheFile, PriceProps, ProductionFile, ReadByName, TextTwice, TwoUnderscores, VariableWins, WrongSection,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })
const website = serverForLetters(4065)

// The settings file lies next to Program.cs in a project. An example has to write its own.
const file = (json: string, name = 'appsettings.json') => `File.WriteAllText(\n    "${name}", """\n${json}\n""");\n`
const variable = (name: string, value: string) => `Environment.SetEnvironmentVariable(\n    "${name}", "${value}");\n`

const price = 'app.MapGet("/price", (IConfiguration config) =>\n    "tea: " + config["TeaPrice"]);'
const two = file('{ "TeaPrice": 2 }')
const ask = ['GET /price']

// ---- part 1 ----

const cake = price.replace('"tea: "', '"cake: "').replace('TeaPrice', 'CakePrice')
const twice = 'app.MapGet("/text", (IConfiguration config) =>\n    config["TeaPrice"] + config["TeaPrice"]);\napp.MapGet("/number", (IConfiguration config) =>\n    config.GetValue<int>("TeaPrice")\n    + config.GetValue<int>("TeaPrice"));'

const outside: Part = {
  title: { az: 'ayar kodun içində yox, yanında', en: 'a setting lives next to the code, not in it' },
  paragraphs: [
    {
      az: 'çayın qiyməti, database-in ünvanı, işin başlama saatı: bunlar ayardır. koda yazılsa, hər dəyişiklikdə proqramı yenidən yığmaq lazım gəlir. ona görə ayarlar kənarda, məsələn, `appsettings.json` faylında saxlanır. hamısının birlikdə adı konfiqurasiyadır.',
      en: 'the price of the tea, the address of the database, the opening hour: these are settings. if they stand in the code, every change means building the program again. so settings are kept outside, for example in the file `appsettings.json`. all of them together are called the configuration.',
    },
    {
      az: 'hər ayarın bir açarı (key) və bir dəyəri var. kod dəyəri açarla soruşur: `IConfiguration` service-ini parametr kimi istəyirsən və `config["TeaPrice"]` yazırsan. bu yazılış həmişə mətn qaytarır. rəqəm lazımdırsa, `config.GetValue<int>("TeaPrice")` yaz.',
      en: 'every setting has a key and a value. the code asks for the value by its key: you ask for the service `IConfiguration` as a parameter and write `config["TeaPrice"]`. this always returns text. `config.GetValue<int>("TeaPrice")` gives you a number.',
    },
    {
      az: 'belə açar yoxdursa, xəta çıxmır: `config[…]` səssizcə `null` qaytarır, mətnə qoşulan `null` isə boş yer kimi görünür. `builder.Build()`-dən əvvəl də oxumaq olar, onda `builder.Configuration["TeaPrice"]` yazılır.',
      en: 'when there is no such key, there is no error either: `config[…]` quietly returns `null`, and a `null` added to a text shows up as nothing. before `builder.Build()` you write `builder.Configuration["TeaPrice"]` to read a setting.',
    },
    {
      az: 'layihədə bu fayl `Program.cs`-in yanında hazır durur. buradakı misallar isə onu özləri yazır (`File.WriteAllText`), yoxsa tək işləyə bilməzlər. `"""` işarələrinin arasındakı mətn fayla olduğu kimi düşür.',
      en: 'in a project this file is already there, next to `Program.cs`. the examples here write it themselves (`File.WriteAllText`), because they have to run alone. the text between the `"""` marks goes into the file exactly as it stands.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud menyunu oxuyur. nə soruşsun?', en: 'noxud reads the menu. which question is it?' },
  choices: [
    {
      label: { az: 'çayın qiymətini', en: 'the price of the tea' },
      mood: 'smug',
      says: { az: 'iki! fayl nə deyirsə, mən də onu deyirəm!', en: 'two! what the file says, i say!' },
      example: website(two + '\n' + program(price), ask, 'GET /price -> 200 tea: 2'),
      meaning: {
        az: 'handler-də 2 rəqəmi yoxdur, yalnız `TeaPrice` açarı var. qiyməti dəyişmək üçün faylı dəyişmək kifayətdir.',
        en: 'the number 2 is not in the handler, only the key `TeaPrice` is. to change the price, you change the file.',
      },
      Picture: ReadByName,
    },
    {
      label: { az: 'olmayan tortun qiymətini', en: 'the price of a cake that isn’t there' },
      mood: 'shocked',
      says: { az: 'tort… heç nəyədir?! havayıdır?!', en: 'cake costs… nothing?! it’s free?!' },
      example: website(two + '\n' + program(cake), ask, 'GET /price -> 200 cake: ', { shown: cake }),
      meaning: {
        az: 'açar faylda yoxdur, dəyər `null` oldu, sonda boş yer qaldı. server 200 dedi, heç kim xəbərdarlıq etmədi. açarın adındakı hərf səhvi də belə görünür.',
        en: 'the key is not in the file, so the value was `null` and the end of the line stayed empty. the server said 200 and nobody warned us. a typo in a key looks just like this.',
      },
      Picture: NothingUnderThatName,
    },
    {
      label: { az: 'iki çayın qiymətini', en: 'the price of two teas' },
      mood: 'happy',
      says: { az: 'iyirmi iki! ay-ay, varlanırıq!', en: 'twenty-two! we are going to be rich!' },
      example: website(two + '\n' + program(twice), ['GET /text', 'GET /number'], 'GET /text -> 200 22\nGET /number -> 200 4', { shown: twice }),
      meaning: {
        az: '`"2" + "2"` iki mətni yan-yana qoyur: `22`. `GetValue<int>` isə mətni ədədə çevirir və toplama düz işləyir.',
        en: '`"2" + "2"` puts two texts side by side: `22`. `GetValue<int>` turns the text into a number, and then adding works.',
      },
      Picture: TextTwice,
    },
  ],
}

// ---- part 2 ----

const production = file('{ "TeaPrice": 3 }', 'appsettings.Production.json')
const four = variable('TeaPrice', '4')
const five = 'args = ["--TeaPrice=5"];\n'
const sources = (lines: string, answer: string) => website(lines + '\n' + program(price), ask, 'GET /price -> 200 tea: ' + answer, { shown: lines.trim() })

const lastWins: Part = {
  title: { az: 'axırıncı danışan haqlıdır', en: 'the last one to speak wins' },
  paragraphs: [
    {
      az: 'eyni ayar bir neçə yerdə yazıla bilər. `CreateBuilder` onları bu sıra ilə oxuyur: `appsettings.json`, sonra mühitin öz faylı (`appsettings.Production.json` kimi), sonra environment variable-lar, axırda terminalda proqramın adından sonra yazılanlar (command line). (`Development`-də variable-lardan əvvəl bir yer də oxunur: user secrets, yəni layihədən kənarda saxlanan şəxsi ayarlar.)',
      en: 'the same setting can stand in several places. `CreateBuilder` reads them in this order: `appsettings.json`, then the file of the environment (like `appsettings.Production.json`), then the environment variables, and at last what you type after the program in the terminal (the command line). (in `Development` one more place is read before the variables: user secrets, your private settings that are kept outside the project.)',
    },
    {
      az: 'eyni açar iki yerdə varsa, sonra oxunan qalib gəlir. qalan açarlara toxunulmur: mühitin faylına yalnız fərqli olanları yazırsan.',
      en: 'when a key is in two places, the one that is read later wins. the other keys stay as they are: into the file of the environment you only write what is different there.',
    },
    {
      az: 'niyə belə çox yer? fayl layihə ilə birlikdə gedir və hamıda eynidir. environment variable isə yalnız o kompüterdə, ya da o serverdə yaşayır. ona görə serverdə koda və fayla toxunmadan ayarı dəyişmək olur.',
      en: 'why so many places? the file travels with the project and is the same for everybody. an environment variable only lives on that one computer or server. so you can change a setting on the server without touching the code or the file.',
    },
    {
      az: '`appsettings.json` Git-ə düşür, deməli, parol ora yazılmır. parolların yeri ayrıca dərsdədir: “secret-lər, konfiqurasiya və dependency təhlükəsizliyi”.',
      en: '`appsettings.json` goes into Git, so passwords don’t belong there. where they do belong has its own lesson: “secrets, configuration and dependency security”.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz qiyməti düzəldir. yeni dəyəri hara yazsın?', en: 'nərgiz changes the price. where does the new one go?' },
  choices: [
    {
      label: same('`appsettings.json`'),
      mood: 'calm',
      says: { az: 'bir yerdə yazılıb. hələ ki, hər şey qaydasındadır.', en: 'written in one place. so far, so good.' },
      example: sources(two, '2'),
      meaning: {
        az: 'bu, hamı üçün ilk dəyərdir. sonra gələn heç kim `TeaPrice` deməyib, ona görə 2 qaldı. proqramın özü “bütün fayl”-dadır, `/price` əvvəlki kimidir.',
        en: 'this is the first value, for everybody. nobody after it said `TeaPrice`, so it stayed 2. the program itself is in “the whole file”, `/price` is the same as before.',
      },
      Picture: OnlyTheFile,
    },
    {
      label: same('`appsettings.Production.json`'),
      mood: 'smug',
      says: { az: 'qonaq gələndə üçdür. öz aramızda ikidir.', en: 'three for guests. two among ourselves.' },
      example: sources(two + production, '3'),
      meaning: {
        az: 'server `Production` mühitində işləyir, ona görə bu fayl da oxundu və 2-nin üstündən yazdı. `Development`-də bu fayla baxılmır.',
        en: 'the server runs in the environment `Production`, so this file was read too, and it replaced the 2. in `Development` nobody looks at this file.',
      },
      Picture: ProductionFile,
    },
    {
      label: { az: 'environment variable', en: 'an environment variable' },
      mood: 'happy',
      says: { az: 'fayllara əl vurmadım, qiymət yenə dəyişdi.', en: 'i touched no file, and the price changed.' },
      example: sources(two + production + four, '4'),
      meaning: {
        az: 'variable fayllardan sonra oxunur. serverdə onu proqram yox, serverin öz ayarları qoyur. misal isə özü qoyur ki, tək işləsin.',
        en: 'the variable is read after the files. on a real server the program does not set it, the settings of the server do. the example sets it itself so that it can run alone.',
      },
      Picture: VariableWins,
    },
    {
      label: { az: 'command line', en: 'the command line' },
      mood: 'furious',
      says: { az: 'bu gecə beş! son sözüm budur!', en: 'five tonight! and that’s my last word!' },
      example: sources(two + production + four + five, '5'),
      meaning: {
        az: 'bu, `dotnet run -- --TeaPrice=5` yazmaq kimidir: `args` elə həmin sözlərdir. command line axırıncı oxunur, deməli, hamıdan güclüdür, amma yalnız bu bir işə düşmə üçün.',
        en: 'this is like typing `dotnet run -- --TeaPrice=5`: `args` holds exactly those words. the command line is read last, so it is the strongest, but only for this one run.',
      },
      Picture: CommandLineWins,
    },
  ],
}

// ---- part 3 ----

const house = file('{\n  "House": { "Name": "404", "TeaPrice": 2 }\n}')
const housePrice = price.replace('TeaPrice', 'House:TeaPrice')
const inSection = (lines: string, answer: string) =>
  website(lines + '\n' + program(housePrice), ask, 'GET /price -> 200 tea: ' + answer, { shown: (lines + '\n' + program(housePrice)).split('\n\napp.Run')[0] })

const sections: Part = {
  title: { az: 'bölmələr: iki nöqtə, yoxsa iki alt xətt?', en: 'sections: a colon or two underscores?' },
  paragraphs: [
    {
      az: 'ayarlar çoxalanda onları qruplaşdırırlar: JSON-da obyektin içində obyekt. belə qrupa section, yəni bölmə deyilir. kodda yol iki nöqtə ilə yazılır: `config["House:TeaPrice"]` “`House` bölməsində `TeaPrice`” deməkdir.',
      en: 'when there are many settings, you group them: an object inside an object in JSON. such a group is called a section. in the code you write the way with a colon: `config["House:TeaPrice"]` means “`TeaPrice` in the section `House`”.',
    },
    {
      az: 'environment variable-ın adında isə iki nöqtə hər sistemdə işləmir, məsələn, Bash onu qəbul etmir. əvəzinə iki alt xətt yazılır: `House__TeaPrice`. .NET onu özü `:` kimi oxuyur. command line-da iki nöqtə olar: `--House:TeaPrice=5`.',
      en: 'in the name of an environment variable a colon does not work on every system, Bash, for example, does not accept it. you write two underscores instead: `House__TeaPrice`. .NET reads them as a `:`. on the command line the colon is fine: `--House:TeaPrice=5`.',
    },
    {
      az: 'böyük və kiçik hərfin fərqi yoxdur: `house:teaprice` də eyni açardır.',
      en: 'capital letters make no difference: `house:teaprice` is the same key.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma bölmədəki qiyməti 4 etmək istəyir. necə yazsın?', en: 'dolma wants the price in the section to be 4. how to write it?' },
  choices: [
    {
      label: { az: 'heç nə yazmasın', en: 'write nothing' },
      mood: 'asleep',
      says: { az: 'iki.', en: 'two.' },
      example: inSection(house, '2'),
      meaning: {
        az: '`House:TeaPrice` yolu JSON-dakı `House` obyektinin içinə girir və 2-ni tapır. hələ heç kim onu dəyişməyib.',
        en: 'the way `House:TeaPrice` goes into the object `House` in the JSON and finds the 2. nobody has changed it yet.',
      },
      Picture: ColonInCode,
    },
    {
      label: same('`House__TeaPrice`'),
      mood: 'happy',
      says: { az: 'dörd.', en: 'four.' },
      example: inSection(house + variable('House__TeaPrice', '4'), '4'),
      meaning: {
        az: 'iki alt xətt `:` oldu, variable da fayldan sonra oxundu. kod həmin açarı soruşur, onda heç nə dəyişməyib.',
        en: 'the two underscores became a `:`, and the variable is read after the file. the code asks for the same key, nothing in it has changed.',
      },
      Picture: TwoUnderscores,
    },
    {
      label: same('`House_TeaPrice`'),
      mood: 'sleepy',
      says: { az: 'alınmadı.', en: 'nope.' },
      example: inSection(house + variable('House_TeaPrice', '4'), '2'),
      meaning: {
        az: 'bir alt xətt adi hərf kimidir: `House_TeaPrice` tamam başqa açardır, onu heç kim soruşmur. xəta da çıxmır, ona görə belə səhvi tapmaq çətindir.',
        en: 'one underscore is just another letter: `House_TeaPrice` is a completely different key, and nobody asks for it. there is no error either, which makes this mistake hard to find.',
      },
      Picture: OneUnderscore,
    },
  ],
}

// ---- part 4 ----

const usings = 'using Microsoft.Extensions.Options;\n'
const optionsClass = 'class HouseOptions\n{\n    public string Name { get; set; } = "";\n    public int TeaPrice { get; set; } = 1;\n    public bool Open { get; set; } = true;\n}'
const configure = 'builder.Services.Configure<HouseOptions>(\n    builder.Configuration.GetSection("House"));\n'
const showOptions = 'app.MapGet("/house", (IOptions<HouseOptions> options) =>\n    options.Value);'
const optionsProgram = program(showOptions, configure)
const askHouse = ['GET /house']
const withOptions = (json: string, prints: string) =>
  website(file(json) + '\n' + optionsProgram, askHouse, prints, { usings, classes: '\n\n' + optionsClass, shown: (file(json) + '\n' + optionsProgram).split('\n\napp.Run')[0] })

const options: Part = {
  title: { az: 'bir bölmə, bir obyekt: options', en: 'one section, one object: options' },
  paragraphs: [
    {
      az: 'hər yerdə `config["House:TeaPrice"]` yazmaq yorucudur: açar mətndir, səhvini compiler görmür, dəyəri də hər dəfə ədədə çevirmək lazımdır. çıxış yolu: bölmə üçün bir class yazırsan, .NET onu özü doldurur. buna options pattern deyilir.',
      en: 'writing `config["House:TeaPrice"]` everywhere gets tiring: the key is text, so the compiler does not see a typo, and you turn the value into a number every time. the way out: you write a class for the section, and .NET fills it. this is called the options pattern.',
    },
    {
      az: 'üç addım var. class: property-lərin adı JSON-dakı adlarla eynidir. qeydiyyat: `builder.Services.Configure<HouseOptions>(…GetSection("House"))`, yəni “bu class-ı bu bölmədən doldur”. istifadə: parametrdə `IOptions<HouseOptions>` istəyirsən, obyekt onun `.Value` property-sindədir.',
      en: 'there are three steps. the class: its properties have the same names as in the JSON. the registration: `builder.Services.Configure<HouseOptions>(…GetSection("House"))`, which means “fill this class from this section”. the use: you ask for an `IOptions<HouseOptions>` as a parameter, and the object is in its property `.Value`.',
    },
    {
      az: 'faylda olmayan property class-dakı ilk dəyərini saxlayır. misaldakı class-da `TeaPrice = 1` və `Open = true` yazılıb, class özü “bütün fayl”-dadır.',
      en: 'a property that is not in the file keeps its first value from the class. in the example the class says `TeaPrice = 1` and `Open = true`, you find it in “the whole file”.',
    },
    {
      az: '`IOptions` dəyərləri bir dəfə oxuyur: server işləyəndə faylı dəyişsən, köhnə dəyər qalır. hər sorğuda təzəsini istəyirsənsə, `IOptionsSnapshot<HouseOptions>` var.',
      en: '`IOptions` reads the values once: when you change the file while the server is running, the old value stays. with `IOptionsSnapshot<HouseOptions>` you get the fresh one in every request.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz üç fayl gətirdi. obyektdə nə olacaq?', en: 'nərgiz brought three files. what will be in the object?' },
  choices: [
    {
      label: { az: 'iki ayar da yazılıb', en: 'both settings are there' },
      mood: 'smug',
      says: { az: 'hər şey yerindədir. əlbəttə, mən yazmışam.', en: 'everything in its place. of course, i wrote it.' },
      example: withOptions('{\n  "House": { "Name": "404", "TeaPrice": 2 }\n}', 'GET /house -> 200 {"name":"404","teaPrice":2,"open":true}'),
      meaning: {
        az: '`TeaPrice` artıq `int`-dir, çevirmək lazım olmadı. `Open` faylda yoxdur, onu class-ın özü dedi.',
        en: '`TeaPrice` is already an `int`, nobody had to convert it. `Open` is not in the file, that value comes from the class.',
      },
      Picture: Filled,
    },
    {
      label: { az: 'qiymət yazılmayıb', en: 'the price is missing' },
      mood: 'calm',
      says: { az: 'yazmayıbsan? onda birdir. class belə deyir.', en: 'not written? then it’s one. says the class.' },
      example: withOptions('{\n  "House": { "Name": "404" }\n}', 'GET /house -> 200 {"name":"404","teaPrice":1,"open":true}'),
      meaning: {
        az: 'class-dakı `= 1` ehtiyat dəyərdir. bu rahatdır, amma unudulan ayarı gizlədir: heç kim “qiymət yoxdur” demədi.',
        en: 'the `= 1` in the class is the fallback. that is handy, but it also hides a forgotten setting: nobody said “there is no price”.',
      },
      Picture: FromTheClass,
    },
    {
      label: { az: 'bölmənin adı səhvdir', en: 'the section has a typo' },
      mood: 'furious',
      says: { az: '“Hause”?! evin adını düz yaza bilmirsiz?!', en: '“Hause”?! you can’t even spell house?!' },
      example: withOptions('{\n  "Hause": { "Name": "404", "TeaPrice": 2 }\n}', 'GET /house -> 200 {"name":"","teaPrice":1,"open":true}'),
      meaning: {
        az: '`GetSection("House")` belə bölmə tapmadı, amma xəta vermədi: obyekt boş adla və class-dakı dəyərlərlə qaldı. növbəti hissə bunun qarşısını alır.',
        en: '`GetSection("House")` found no such section and gave no error: the object was left with an empty name and the values from the class. the next part does something about it.',
      },
      Picture: WrongSection,
    },
  ],
}

// ---- part 5 ----

const ruleUsings = usings + 'using System.ComponentModel.DataAnnotations;\n'
const ruleClass = 'class HouseOptions\n{\n    [Range(1, 20)]\n    public int TeaPrice { get; set; }\n}'
const add = (...lines: string[]) => 'builder.Services.AddOptions<HouseOptions>()' + lines.map((line) => '\n    ' + line).join('') + ';\n'
const bind = '.BindConfiguration("House")'
const validate = '.ValidateDataAnnotations()'
const atStart = '.ValidateOnStart()'
const homeAndHouse = 'app.MapGet("/", () => "we are open");\n' + showOptions
const twoHundred = '{\n  "House": { "TeaPrice": 200 }\n}'
const both = ['GET /', 'GET /house']
const checked = (registration: string, prints: string, json = twoHundred) =>
  website(file(json) + '\n' + program(homeAndHouse, registration), both, prints, {
    usings: ruleUsings, classes: '\n\n' + ruleClass, shown: (file(json) + '\n' + program(homeAndHouse, registration)).split('\n\napp.MapGet')[0],
  })
const brokenRule = "Unhandled exception. Microsoft.Extensions.Options.OptionsValidationException: DataAnnotation validation failed for 'HouseOptions' members: 'TeaPrice' with the error: 'The field TeaPrice must be between 1 and 20.'."

const validation: Part = {
  title: { az: 'səhv ayarı kim birinci görsün?', en: 'who should notice a wrong setting first?' },
  paragraphs: [
    {
      az: 'ayarı insan yazır, insan isə səhv edir: 20 əvəzinə 200. qaydanı class-ın özündə yazmaq olar. property-nin üstündəki `[Range(1, 20)]` etiketi “1 ilə 20 arasında”, `[Required]` isə “boş qalmasın” deməkdir. bu etiketlər üçün `using System.ComponentModel.DataAnnotations;` lazımdır.',
      en: 'people write settings, and people make mistakes: 200 where 20 was meant. you can write the rule into the class itself. the attribute `[Range(1, 20)]` above a property means “between 1 and 20”, and `[Required]` means “must not be empty”. the line `using System.ComponentModel.DataAnnotations;` brings these attributes in.',
    },
    {
      az: 'etiket özü heç nəyi yoxlamır, yoxlamanı qeydiyyatda istəyirsən. bu dəfə uzun yazılış lazımdır: `AddOptions<HouseOptions>()`, sonra `.BindConfiguration("House")` (hansı bölmədən), sonra `.ValidateDataAnnotations()` (etiketlərə bax).',
      en: 'the attribute alone checks nothing, you ask for the check in the registration. this time you need the longer form: `AddOptions<HouseOptions>()`, then `.BindConfiguration("House")` (from which section), then `.ValidateDataAnnotations()` (look at the attributes).',
    },
    {
      az: 'yoxlama options ilk dəfə lazım olanda baş verir. yəni server rahat açılır, xətanı isə birinci qonaq görür. `.ValidateOnStart()` yoxlamanı server açılan ana gətirir: ayar səhvdirsə, server heç açılmır və səbəbini yazır.',
      en: 'the check happens when the options are needed for the first time. so the server opens happily, and the first guest gets the error. `.ValidateOnStart()` moves the check to the start: when a setting is wrong, the server does not open at all and says why.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud qiyməti 200 yazıb. kim deyəcək ki, bu çoxdur?', en: 'noxud wrote 200 as the price. who will say that it is too much?' },
  choices: [
    {
      label: { az: 'heç kim yoxlamır', en: 'nobody checks' },
      mood: 'loving',
      says: { az: 'iki yüz! çayım qızıldandır!', en: 'two hundred! my tea is made of gold!' },
      example: checked(add(bind), 'GET / -> 200 we are open\nGET /house -> 200 {"teaPrice":200}'),
      meaning: {
        az: 'class-da `[Range(1, 20)]` yazılıb, amma qeydiyyatda yoxlama istənilməyib. etiketə heç kim baxmadı.',
        en: 'the class says `[Range(1, 20)]`, but the registration does not ask for a check. nobody looked at the attribute.',
      },
      Picture: NobodyChecks,
    },
    {
      label: same('`ValidateDataAnnotations`'),
      mood: 'crying',
      says: { az: 'qapı açıqdır, qonaq isə 500 aldı!', en: 'the door is open, and the guest got a 500!' },
      example: checked(add(bind, validate), 'GET / -> 200 we are open\nGET /house -> 500 '),
      meaning: {
        az: 'ana səhifə işləyir, ona görə server sağlam görünür. səhv yalnız `/house` options-u istəyəndə çıxdı, onu da qonaq gördü.',
        en: 'the home page works, so the server looks healthy. the mistake only came out when `/house` asked for the options, and a guest was the one who saw it.',
      },
      Picture: FoundByTheGuest,
    },
    {
      label: { az: 'üstəlik `ValidateOnStart`', en: '`ValidateOnStart` as well' },
      mood: 'shocked',
      says: { az: 'bütün çayxana mənim bir rəqəmimə görə bağlıdır?!', en: 'the whole house is closed over my one number?!' },
      example: checked(add(bind, validate, atStart), brokenRule),
      meaning: {
        az: 'server açılmadı, heç bir sorğuya cavab yoxdur. pis xəbərdir, amma vaxtında: onu sən görürsən, qonaq yox. mətn property-ni və qaydanı dəqiq deyir.',
        en: 'the server did not open, and no request got an answer. bad news, but in time: you see it, and not a guest. the text names the property and the rule.',
      },
      Picture: FoundAtTheStart,
    },
  ],
}

// ---- questions ----

const catFile = file('{ "Cats": 3 }')
const quiz: Question[] = [
  {
    kind: 'choice', id: 'missing-key', idea: 'keys',
    question: { az: '`/cats` nə cavab alır?', en: 'what does `/cats` get?' },
    example: website(catFile + '\n' + program('app.MapGet("/cats", (IConfiguration config) =>\n    "cats: " + config["Dogs"]);'), ['GET /cats'], 'GET /cats -> 200 cats: '),
    options: [
      { az: '200 və `cats: `, sonu boş', en: '200 and `cats: ` with nothing after it' },
      { az: '500, çünki `Dogs` açarı yoxdur', en: '500, because there is no key `Dogs`' },
      { az: '200 və `cats: 3`', en: '200 and `cats: 3`' },
      { az: '404, çünki dəyər tapılmadı', en: '404, because the value was not found' },
    ],
    explanation: {
      az: 'olmayan açar xəta vermir, `null` qaytarır. mətnə qoşulan `null` boş yerdir.',
      en: 'a key that does not exist gives no error, it returns `null`. and `null` added to a text is nothing at all.',
    },
  },
  {
    kind: 'choice', id: 'text-or-number', idea: 'keys',
    question: { az: '`config["Cats"]` hansı tipdə dəyər qaytarır, faylda `"Cats": 3` yazılıbsa?', en: 'the file says `"Cats": 3`. what type does `config["Cats"]` give you?' },
    options: [same('`string`'), same('`int`'), same('`double`'), same('`bool`')],
    explanation: {
      az: 'kvadrat mötərizə həmişə mətn verir. ədəd üçün `GetValue<int>("Cats")` yazılır.',
      en: 'the square brackets always give text. for a number you write `GetValue<int>("Cats")`.',
    },
  },
  {
    kind: 'choice', id: 'who-wins', idea: 'order',
    question: { az: '`Production` serverində `/size` nə cavab alır?', en: 'on this `Production` server, what does `/size` get?' },
    example: website(
      file('{ "Size": "small" }') + file('{ "Size": "big" }', 'appsettings.Development.json') + file('{ "Size": "medium" }', 'appsettings.Production.json')
        + '\n' + program('app.MapGet("/size", (IConfiguration config) =>\n    config["Size"]);'),
      ['GET /size'], 'GET /size -> 200 medium',
    ),
    options: [same('`medium`'), same('`big`'), same('`small`'), { az: 'boş cavab', en: 'an empty answer' }],
    explanation: {
      az: 'mühitin öz faylı `appsettings.json`-dan sonra oxunur və onun üstündən yazır. `Development` faylına bu mühitdə baxılmır.',
      en: 'the file of the environment is read after `appsettings.json` and replaces its value. the `Development` file is not read here.',
    },
  },
  {
    kind: 'choice', id: 'only-on-server', idea: 'order',
    question: { az: 'bir ayar yalnız serverdə başqa olmalıdır, koda və fayllara toxunmaq olmaz. nə edirsən?', en: 'one setting has to be different on the server only, and you may not touch the code or the files. what do you do?' },
    options: [
      { az: 'serverdə environment variable qoyursan', en: 'you set an environment variable on the server' },
      { az: '`appsettings.json`-u dəyişib yenidən göndərirsən', en: 'you change `appsettings.json` and send it again' },
      { az: 'class-dakı ilk dəyəri dəyişirsən', en: 'you change the first value in the options class' },
      { az: '`GetValue<int>` əvəzinə `config[…]` yazırsan', en: 'you write `config[…]` instead of `GetValue<int>`' },
    ],
    explanation: {
      az: 'environment variable fayllardan sonra oxunur və yalnız o serverdə yaşayır.',
      en: 'an environment variable is read after the files, and it only lives on that server.',
    },
  },
  {
    kind: 'choice', id: 'variable-name', idea: 'sections',
    question: { az: 'JSON-da `"Mail": { "Port": 25 }` yazılıb. onu hansı environment variable dəyişir?', en: 'the JSON says `"Mail": { "Port": 25 }`. which environment variable replaces the value?' },
    options: [same('`Mail__Port`'), same('`Mail_Port`'), same('`Mail.Port`'), same('`Port`')],
    explanation: {
      az: 'iki alt xətt `:` kimi oxunur, yəni bölməyə girir. qalan adlar başqa açarlardır, xəta da vermirlər.',
      en: 'two underscores are read as a `:`, so they go into the section. the other names are different keys, and they give no error either.',
    },
  },
  {
    kind: 'choice', id: 'default-stays', idea: 'options',
    question: { az: 'JSON-da `Speed` yoxdur. `/wind` nə cavab alır?', en: 'there is no `Speed` in the JSON. what does `/wind` get?' },
    example: website(
      file('{ "Wind": { "From": "north" } }') + '\n'
        + program('app.MapGet("/wind", (IOptions<WindOptions> options) =>\n    options.Value.Speed);', 'builder.Services.Configure<WindOptions>(\n    builder.Configuration.GetSection("Wind"));\n')
        + '\n\nclass WindOptions\n{\n    public string From { get; set; } = "";\n    public int Speed { get; set; } = 7;\n}',
      ['GET /wind'], 'GET /wind -> 200 7', { usings },
    ),
    options: [same('`7`'), same('`0`'), { az: '500, ayar çatmır', en: '500, a setting is missing' }, { az: 'boş cavab', en: 'an empty answer' }],
    explanation: {
      az: 'bölmədə olmayan property class-dakı ilk dəyərini saxlayır.',
      en: 'a property that is not in the section keeps its first value from the class.',
    },
  },
  {
    kind: 'choice', id: 'opens-then-500', idea: 'validation',
    question: { az: 'server açıldı, ana səhifə işləyir, `/house` isə `OptionsValidationException` ilə 500 verir. bunu açılışda görmək üçün nə çatmır?', en: 'the server opened, the home page works, and `/house` gives a 500 with an `OptionsValidationException`. what is missing to see this at the start?' },
    options: [
      same('`.ValidateOnStart()`'),
      same('`.ValidateDataAnnotations()`'),
      same('`.BindConfiguration("House")`'),
      same('`[Range(1, 20)]`'),
    ],
    explanation: {
      az: 'exception göstərir ki, qayda da, yoxlama da var. onlar yalnız gec işləyir: options ilk istənəndə.',
      en: 'the exception shows that the rule and the check are there. they only run late: when the options are asked for the first time.',
    },
  },
  {
    kind: 'choice', id: 'ask-for-options', idea: 'options',
    question: { az: '`Configure<HouseOptions>(…)` yazılıb. handler doldurulmuş obyekti necə alır?', en: '`Configure<HouseOptions>(…)` is in place. how does a handler get the filled object?' },
    options: [
      { az: '`IOptions<HouseOptions>` istəyir və `.Value` oxuyur', en: 'it asks for `IOptions<HouseOptions>` and reads `.Value`' },
      { az: '`new HouseOptions()` yazır, obyekt dolu gəlir', en: 'it writes `new HouseOptions()`, and the object comes filled' },
      { az: '`File.ReadAllText` ilə JSON faylını oxuyur', en: 'it reads the JSON file with `File.ReadAllText`' },
      { az: '`config["HouseOptions"]` yazır', en: 'it writes `config["HouseOptions"]`' },
    ],
    explanation: {
      az: '`new` ilə yaranan obyektdə yalnız class-dakı ilk dəyərlər olur, fayldan heç nə gəlmir.',
      en: 'an object made with `new` only has the first values from the class, nothing from the file.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-configuration', idea: 'keys',
    question: { az: 'konfiqurasiya nədir?', en: 'what is the configuration?' },
    options: [
      { az: 'proqramın kənarda saxlanan ayarları', en: 'the settings of the app, kept outside the code' },
      { az: 'proqramın işlədiyi kompüterin adı', en: 'the name of the computer that runs the app' },
      { az: 'compiler-in tapdığı xətaların siyahısı', en: 'the list of errors that the compiler found' },
    ],
    explanation: { az: 'hər ayarın açarı və dəyəri var, kod dəyəri açarla soruşur.', en: 'every setting has a key and a value, and the code asks for the value by the key.' },
  },
  {
    kind: 'choice', id: 'k-strongest', idea: 'order',
    question: { az: 'eyni açar faylda da, environment variable-da da var. hansı dəyər işləyir?', en: 'a key is in the file and in an environment variable. which value is used?' },
    options: [
      { az: 'environment variable-dakı', en: 'the one from the variable' },
      { az: '`appsettings.json`-dakı', en: 'the one from `appsettings.json`' },
      { az: 'heç biri, server xəta verir', en: 'neither, the server gives an error' },
    ],
    explanation: { az: 'variable fayldan sonra oxunur, sonra gələn isə üstündən yazır.', en: 'the variable is read after the file, and the later one replaces the earlier one.' },
  },
  {
    kind: 'choice', id: 'k-colon', idea: 'sections',
    question: { az: '`config["Door:Color"]` nəyi oxuyur?', en: 'what does `config["Door:Color"]` read?' },
    options: [
      { az: '`Door` bölməsindəki `Color` ayarını', en: 'the setting `Color` in the section `Door`' },
      { az: '`Door` və `Color` adlı iki ayrı ayarı', en: 'two settings, one called `Door` and one called `Color`' },
      { az: '`Color` faylındakı `Door` ayarını', en: 'the setting `Door` in the file `Color`' },
    ],
    explanation: { az: 'iki nöqtə bölmənin içinə girir.', en: 'the colon goes into the section.' },
  },
  {
    kind: 'choice', id: 'k-password', idea: 'order',
    question: { az: 'database-in parolu niyə `appsettings.json`-a yazılmır?', en: 'why doesn’t the database password go into `appsettings.json`?' },
    options: [
      { az: 'fayl layihə ilə birlikdə Git-ə düşür', en: 'the file goes into Git with the project' },
      { az: 'JSON faylında mətn saxlamaq olmur', en: 'a JSON file can’t hold text' },
      { az: 'bu fayl yalnız `Development`-də oxunur', en: 'this file is only read in `Development`' },
    ],
    explanation: { az: 'Git-ə düşən parolu layihəni açan hər kəs görür.', en: 'a password in Git can be seen by everybody who opens the project.' },
  },
]

// ---- mistakes ----

const hardCoded = 'app.MapGet("/price", () => "tea: " + 2);'
const textPrice = '{\n  "House": { "TeaPrice": "two" }\n}'
const goodPrice = '{\n  "House": { "TeaPrice": 2 }\n}'
const askDirectly = showOptions.replace('IOptions<HouseOptions> options', 'HouseOptions options').replace('options.Value', 'options')

export const lesson: Lesson = {
  mainIdea: {
    az: 'ayarlar kodun kənarında yaşayır və bir neçə yerdən oxunur, axırıncı oxunan qalib gəlir. options onları yoxlana bilən bir obyektə yığır.',
    en: 'settings live outside the code and are read from several places, and the last one wins. options collect them in one object that can be checked.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'nergiz', right: 'dolma' },
    Props: PriceProps,
    shots: [
      { seconds: 1.6, speaker: 'dolma', text: { az: 'neçəyədir?', en: 'how much?' }, moods: { dolma: 'sleepy', noxud: 'happy', nergiz: 'calm' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'iki! menyuda yazılıb!', en: 'two! it says so on the menu!' }, moods: { noxud: 'smug', dolma: 'calm', nergiz: 'calm' } },
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'üstünə kağız yapışdırmışam. üçdür.', en: 'i pinned a note over it. three.' }, moods: { nergiz: 'smug', noxud: 'shocked', dolma: 'sleepy' } },
      { seconds: 2.2, speaker: 'noxud', text: { az: 'üstündə biri də var… dörd?!', en: 'there is one more on top… four?!' }, moods: { noxud: 'shocked', nergiz: 'happy', dolma: 'shocked' } },
      { seconds: 1.6, speaker: 'dolma', text: { az: 'su.', en: 'water.' }, moods: { dolma: 'asleep', noxud: 'crying', nergiz: 'calm' } },
    ],
  },
  parts: [outside, lastWins, sections, options, validation],
  mistakes: [
    {
      title: { az: 'ayarı kodun içinə yazmaq', en: 'writing a setting into the code' },
      wrong: website(two + variable('TeaPrice', '4') + '\n' + program(hardCoded), ask, 'GET /price -> 200 tea: 2', { shown: variable('TeaPrice', '4') + '\n' + program(hardCoded).split('\n\napp.Run')[0] }),
      right: website(two + variable('TeaPrice', '4') + '\n' + program(price), ask, 'GET /price -> 200 tea: 4', { shown: variable('TeaPrice', '4') + '\n' + program(price).split('\n\napp.Run')[0] }),
      why: {
        az: 'server “qiymət dörddür” deyir, kod isə ona qulaq asmır. ayarı açarla oxu ki, onu koda toxunmadan dəyişmək olsun.',
        en: 'the server says “the price is four”, and the code does not listen. read the setting by its key, so that it can change without a change in the code.',
      },
    },
    {
      title: { az: 'ədədin yerinə söz yazmaq', en: 'writing a word where a number belongs' },
      wrong: website(file(textPrice) + '\n' + optionsProgram, askHouse, "GET /house -> 500 System.InvalidOperationException: Failed to convert configuration value 'two' at 'House:TeaPrice' to type 'System.Int32'.", { usings, development: true, classes: '\n\n' + optionsClass, shown: file(textPrice).trim() }),
      right: website(file(goodPrice) + '\n' + optionsProgram, askHouse, 'GET /house -> 200 {"name":"","teaPrice":2,"open":true}', { usings, development: true, classes: '\n\n' + optionsClass, shown: file(goodPrice).trim() }),
      why: {
        az: 'olmayan ayar səssiz keçir, çevrilməyən ayar isə exception verir. mətn açarı da deyir: `House:TeaPrice`. (misal `Development`-dədir, `Production`-da qonaq boş 500 görərdi.)',
        en: 'a missing setting passes quietly, but one that can’t be converted throws. the text even names the key: `House:TeaPrice`. (the example runs in `Development`, in `Production` the guest would see an empty 500.)',
      },
    },
    {
      title: { az: 'options class-ını birbaşa istəmək', en: 'asking for the options class directly' },
      wrong: website(file(goodPrice) + '\n' + program(askDirectly, configure), askHouse, 'GET /house -> 500 System.InvalidOperationException: Body was inferred but the method does not allow inferred body parameters.', { usings, development: true, classes: '\n\n' + optionsClass, shown: configure + 'var app = builder.Build();\n\n' + askDirectly }),
      right: website(file(goodPrice) + '\n' + program(showOptions, configure), askHouse, 'GET /house -> 200 {"name":"","teaPrice":2,"open":true}', { usings, development: true, classes: '\n\n' + optionsClass, shown: configure + 'var app = builder.Build();\n\n' + showOptions }),
      why: {
        az: 'siyahıya `HouseOptions` yox, `IOptions<HouseOptions>` düşür. framework tanımadığı class-ı sorğunun body-sində axtarır, `GET`-in isə body-si yoxdur.',
        en: 'the list of services has `IOptions<HouseOptions>`, not `HouseOptions`. the framework looks for a class it does not know in the body of the request, and a `GET` has no body.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'ayar kodda yox, konfiqurasiyada: açar və dəyər', en: 'a setting belongs in the configuration, not in the code: a key and a value' },
      { az: 'fayl, mühitin faylı, environment variable, command line: sonra oxunan qalib gəlir', en: 'file, file of the environment, environment variable, command line: the later one wins' },
      { az: 'kodda `House:TeaPrice`, variable-da `House__TeaPrice`', en: '`House:TeaPrice` in the code, `House__TeaPrice` in a variable' },
      { az: 'olmayan açar xəta vermir, `null` verir', en: 'a missing key gives no error, it gives `null`' },
      { az: 'options: class yaz, bölməyə bağla, `IOptions<…>` istə', en: 'options: write a class, bind it to a section, ask for `IOptions<…>`' },
      { az: 'səhv ayarı `ValidateOnStart` server açılanda göstərir', en: '`ValidateOnStart` shows a wrong setting when the server starts' },
      { az: 'parol `appsettings.json`-a yazılmır', en: 'passwords don’t go into `appsettings.json`' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: 'hər yazılışı öz yeri ilə birləşdir.', en: 'match every piece with its place.' },
    pairs: [
      [same('`Tea:Price`'), { az: '`config[…]` içində açar', en: 'a key inside `config[…]`' }],
      [same('`Tea__Price`'), { az: 'environment variable-ın adı', en: 'the name of an environment variable' }],
      [same('`--Tea:Price=5`'), { az: 'command line, yalnız bu dəfə üçün', en: 'the command line, for this one run' }],
      [same('`IOptions<Tea>`'), { az: 'doldurulmuş obyekti istəyən parametr', en: 'a parameter that asks for the filled object' }],
      [same('`[Range(1, 20)]`'), { az: 'dəyər üçün qayda', en: 'a rule for a value' }],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: configuration in ASP.NET Core', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: the options pattern', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: keeping secrets out of the project during development', url: 'https://learn.microsoft.com/en-us/aspnet/core/security/app-secrets?view=aspnetcore-10.0' },
  ],
}
