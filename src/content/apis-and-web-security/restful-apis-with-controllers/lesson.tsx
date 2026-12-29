import type { Lesson, LocalizedText, Part, Question } from '../../types'
import { program } from '../../aspnet-core-fundamentals/teaHouseServer'
import { apiOn } from '../apiHouse'
import {
  AsksForAll, BringsMint, ChangedCard, CreatedCard, DeleteTwice, DoorsProps, DrinksName, DrinksWithNumber, FoundCard, GuardLets, GuardStops,
  LinkThatDeletes, MinimalNames, MissingCard, NobodyReads, PostTwice, PutTwice, TakesTea, TeasName,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// ---- the program that all examples share ----

const usings = 'using System.ComponentModel.DataAnnotations;\nusing Microsoft.AspNetCore.Mvc;\n'
const api = program('app.MapControllers();', 'builder.Services.AddControllers();\nbuilder.Services.AddSingleton<Menu>();\n')

const head = '[ApiController]\n[Route("[controller]")]\npublic class DrinksController : ControllerBase\n{'
const inside = '\n    private readonly Menu menu;\n    public DrinksController(Menu menu) { this.menu = menu; }\n\n'
const getAll = '    [HttpGet]\n    public List<Drink> GetAll() => menu.Drinks;'
const getOne = `    [HttpGet("{id:int}")]
    public ActionResult<Drink> GetOne(int id)
    {
        var drink = menu.Find(id);
        if (drink == null) return NotFound();
        return drink;
    }`
const add = `    [HttpPost]
    public ActionResult<Drink> Add(NewDrink input)
    {
        var drink = menu.Add(input);
        return CreatedAtAction(nameof(GetOne),
            new { id = drink.Id }, drink);
    }`
const change = `    [HttpPut("{id:int}")]
    public IActionResult Change(int id, NewDrink input)
    {
        bool found = menu.Change(id, input);
        return found ? NoContent() : NotFound();
    }`
const remove = `    [HttpDelete("{id:int}")]
    public IActionResult Remove(int id)
    {
        bool found = menu.Remove(id);
        return found ? NoContent() : NotFound();
    }`
const controller = (actions: string[] = [getAll, getOne, add, change, remove], top = head) => top + inside + actions.join('\n\n') + '\n}'

const model = `

public class Drink
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Price { get; set; }
}

public class NewDrink
{
    [Required]
    public string Name { get; set; } = "";
    [Range(1, 10)]
    public int Price { get; set; }
}

// A list in memory, only for these examples: a real API has a DbContext here.
public class Menu
{
    private int lastId = 2;
    public List<Drink> Drinks { get; } = new List<Drink>
    {
        new Drink { Id = 1, Name = "tea", Price = 2 },
        new Drink { Id = 2, Name = "cocoa", Price = 4 },
    };

    public Drink? Find(int id) => Drinks.Find(one => one.Id == id);

    public Drink Add(NewDrink input)
    {
        lastId++;
        var drink = new Drink { Id = lastId, Name = input.Name, Price = input.Price };
        Drinks.Add(drink);
        return drink;
    }

    public bool Change(int id, NewDrink input)
    {
        var drink = Find(id);
        if (drink == null) return false;
        drink.Name = input.Name;
        drink.Price = input.Price;
        return true;
    }

    public bool Remove(int id) => Drinks.RemoveAll(one => one.Id == id) > 0;
}`

const run = apiOn(4101)
type Settings = NonNullable<Parameters<typeof run>[3]>
// Shows a piece of the controller. The rest of the program is folded.
const drinks = (shown: string, requests: string[], prints: string, settings: Settings = {}, whole = controller()) =>
  run(api, requests, prints, { usings, classes: '\n\n' + whole + model, shown, ...settings })

const mint = 'POST /drinks\n{"name":"mint","price":3}'

// ---- part 1 ----

const badLink = '    [HttpGet("/delete-drink/{id:int}")]\n    public string Delete(int id)\n    {\n        menu.Remove(id);\n        return "deleted";\n    }'

const nounAndVerb: Part = {
  title: { az: 'REST: ünvan isimdir, iş method-dadır', en: 'REST: the address is a noun, the method is the verb' },
  paragraphs: [
    {
      az: 'API-ni başqa proqramlar oxuyur: brauzerdəki JavaScript, telefon tətbiqi, başqa server. hərə ünvanı öz bildiyi kimi yazsa, hər API-ni sıfırdan öyrənmək lazım gələr. REST bunun üçün yayılmış razılaşmadır, ona uyan API-yə RESTful deyilir.',
      en: 'an API is read by other programs: the JavaScript in a browser, an app on a phone, another server. if everybody wrote addresses in their own way, each API would have to be learned from zero. REST is a widespread agreement for this, and an API that follows it is called RESTful.',
    },
    {
      az: 'birinci qayda: ünvan bir şeyin adıdır, ona resource deyilir. siyahı `/drinks`, içindən biri `/drinks/2`. isim adətən cəmdə yazılır, ünvanda feil olmur. nə etmək istədiyini HTTP method deyir: `GET` oxu, `POST` əlavə et, `PUT` dəyiş, `DELETE` sil. (`PUT` bütöv obyekti göndərir, bir hissəsini dəyişmək üçün `PATCH` də var.)',
      en: 'the first rule: an address names a thing, and that thing is called a resource. the list is `/drinks`, one of them is `/drinks/2`. the noun is usually in the plural, and there is no verb in the address. what you want to do is said by the HTTP method: `GET` read, `POST` add, `PUT` change, `DELETE` delete. (a `PUT` sends the whole object, and there is `PATCH` for changing a part of it.)',
    },
    {
      az: 'siyahını süzmək və səhifələmək üçün yeni ünvan yox, query yazılır: `/drinks?maxPrice=3`. resource yenə həmin siyahıdır.',
      en: 'to filter a list or to split it into pages, you add a query and not a new address: `/drinks?maxPrice=3`. the resource is still the same list.',
    },
    {
      az: '`GET` heç nəyi dəyişməməlidir. ünvanı açan həmişə insan deyil: axtarış robotları linkləri gəzir, brauzer bəzən səhifəni əvvəlcədən yükləyir. bu dərsdəki API isə hamıya açıqdır, kim istəsə, silə bilər. kimin nəyə icazəsi olduğunu növbəti dərsdə, Identity ilə yazacağıq.',
      en: 'a `GET` must not change anything. it is not always a person who opens an address: search robots follow links, and a browser sometimes loads a page in advance. the API in this lesson is open to everybody, and anybody can delete. who is allowed to do what comes in the next lesson, with Identity.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgizin mətbəxində bir siyahı var: `/drinks`. nə istəyirsən?', en: 'there is one list in nərgiz’s kitchen: `/drinks`. what do you want?' },
  choices: [
    {
      label: { az: 'oxumaq', en: 'to read' },
      mood: 'calm',
      says: { az: 'bax, amma toxunma.', en: 'look, but don’t touch.' },
      example: drinks(getAll, ['GET /drinks'], 'GET /drinks\n-> 200 [{"id":1,"name":"tea","price":2},{"id":2,"name":"cocoa","price":4}]'),
      meaning: {
        az: '`/drinks` siyahının adıdır, `GET` onu yalnız oxudu. JSON-un içində hər içməlinin `id`-si var, onunla `/drinks/2` yazmaq olar.',
        en: '`/drinks` is the name of the list, and the `GET` only read it. every drink in the JSON has an `id`, so you can write `/drinks/2`.',
      },
      Picture: AsksForAll,
    },
    {
      label: { az: 'əlavə etmək', en: 'to add' },
      mood: 'happy',
      says: { az: 'nanə? yazdım. nömrəsini mən verirəm.', en: 'mint? written down. i pick the number.' },
      example: drinks(add, [mint, 'GET /drinks'], 'POST /drinks\n{"name":"mint","price":3}\n-> 201 {"id":3,"name":"mint","price":3}\nGET /drinks\n-> 200 [{"id":1,"name":"tea","price":2},{"id":2,"name":"cocoa","price":4},{"id":3,"name":"mint","price":3}]'),
      meaning: {
        az: 'ünvan həmin siyahıdır, yalnız method başqadır. `id`-ni qonaq yox, server verdi: hələ olmayan şeyin nömrəsini qonaq bilmir. (`CreatedAtAction` üçüncü hissədə gəlir.)',
        en: 'the address is the same list, only the method is another one. the server picked the `id`: the guest can’t know the number of something that does not exist yet. (`CreatedAtAction` comes in part three.)',
      },
      Picture: BringsMint,
    },
    {
      label: { az: 'birini silmək', en: 'to delete one' },
      mood: 'smug',
      says: { az: '“birincini sil” dedin? təkcə birincini sildim.', en: 'delete number one? just number one, done.' },
      example: drinks(remove, ['DELETE /drinks/1', 'GET /drinks'], 'DELETE /drinks/1\n-> 204\nGET /drinks\n-> 200 [{"id":2,"name":"cocoa","price":4}]'),
      meaning: {
        az: '`/drinks/1` siyahının yox, bir içməlinin ünvanıdır. “sil” sözü ünvanda yoxdur, onu `DELETE` dedi.',
        en: '`/drinks/1` is the address of one drink and not of the list. the word “delete” is not in the address, the `DELETE` said it.',
      },
      Picture: TakesTea,
    },
    {
      label: { az: 'silmək, amma `GET` ilə', en: 'to delete, but with a `GET`' },
      mood: 'furious',
      says: { az: 'kimsə linkə baxdı, çayım yoxa çıxdı!', en: 'somebody peeked at a link, and my tea is gone!' },
      example: drinks(badLink, ['GET /delete-drink/1', 'GET /drinks'], 'GET /delete-drink/1\n-> 200 deleted\nGET /drinks\n-> 200 [{"id":2,"name":"cocoa","price":4}]', {}, controller([getAll, badLink])),
      meaning: {
        az: 'işləyir, amma təhlükəlidir: bu linki açan hər kəs, hətta axtarış robotu çayı silir. feili ünvandan çıxar, `DELETE /drinks/1` yaz.',
        en: 'it works, but it is dangerous: whoever opens this link deletes the tea, even a search robot. take the verb out of the address and write `DELETE /drinks/1`.',
      },
      Picture: LinkThatDeletes,
    },
  ],
}

// ---- part 2 ----

const twoGets = controller([getAll, getOne])
const upToAll = (whole: string) => whole.slice(0, whole.indexOf('\n\n    [HttpGet("'))
const minimal = `var drinks = app.MapGroup("/drinks");
drinks.MapGet("/", (Menu menu) => menu.Drinks);
drinks.MapGet("/{id:int}", (int id, Menu menu) =>
    menu.Find(id) is Drink drink
        ? Results.Ok(drink)
        : Results.NotFound());`

const theClass: Part = {
  title: { az: 'controller: bir resource, bir class', en: 'the controller: one resource, one class' },
  paragraphs: [
    {
      az: 'bir resource-un bütün endpoint-ləri bir class-da yığılır. MVC-dən fərqi: view yoxdur, action-ın qaytardığı obyekt JSON olur. ona görə `Controller`-dən yox, onun sadə halından, `ControllerBase`-dən törəyirik.',
      en: 'all the endpoints of one resource are collected in one class. the difference from MVC: there is no view, the object that an action returns becomes JSON. so we don’t inherit from `Controller` but from its simpler form, `ControllerBase`.',
    },
    {
      az: 'ünvan class-ın üstündə yazılır: `[Route("[controller]")]`. kvadrat mötərizədəki söz class-ın adı ilə əvəz olunur, `Controller` sonluğu atılır. method-u isə action-ın üstündəki etiket deyir: `[HttpGet]`, `[HttpPost]`. `[HttpGet("{id:int}")]` ünvana bir hissə də əlavə edir.',
      en: 'the address stands above the class: `[Route("[controller]")]`. the word in square brackets is replaced by the name of the class, without the ending `Controller`. the method is named by the attribute above the action: `[HttpGet]`, `[HttpPost]`. and `[HttpGet("{id:int}")]` adds one more piece to the address.',
    },
    {
      az: '`Program.cs`-də iki sətir lazımdır: `AddControllers()` controller-ləri yaradan service-ləri qoşur, `MapControllers()` onların ünvanlarını tapıb yazır. ikincisi unudulsa, xəta görmürsən, bütün ünvanlar 404 olur.',
      en: '`Program.cs` needs two lines: `AddControllers()` brings in the services that make controllers, and `MapControllers()` finds their addresses and writes them down. if you forget the second one, you see no error, every address is a 404.',
    },
    {
      az: 'eyni API-ni minimal API ilə də yazmaq olar. Microsoft-un sənədi yeni API-lər üçün minimal API-ni tövsiyə edir. controller-lər isə çoxlu mövcud layihədə və MVC-yə öyrəşmiş komandalarda qarşına çıxacaq, ona görə hər ikisini tanı.',
      en: 'the same API can be written as a minimal API. Microsoft’s documentation recommends minimal APIs for new ones. but you will meet controllers in many existing projects and in teams that are used to MVC, so get to know both.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə qapıya lövhə asır. class-ın adı nədir?', en: 'lalə hangs a sign on the door. what is the class called?' },
  choices: [
    {
      label: same('`DrinksController`'),
      mood: 'happy',
      says: { az: 'lövhəni özüm yazmadım, class-ın adından düşdü!', en: 'i didn’t write the sign, the class did!' },
      example: drinks(upToAll(twoGets), ['GET /drinks'], 'GET /drinks\n-> 200 [{"id":1,"name":"tea","price":2},{"id":2,"name":"cocoa","price":4}]', {}, twoGets),
      meaning: {
        az: '`[controller]` yerinə `Drinks` düşdü. `menu` constructor ilə gəldi, bunu service container verir.',
        en: '`Drinks` took the place of `[controller]`. the `menu` came through the constructor, the service container brings it.',
      },
      Picture: DrinksName,
    },
    {
      label: { az: 'eyni class, `/drinks/2`', en: 'the same class, `/drinks/2`' },
      mood: 'smug',
      says: { az: 'qapıdan sonra ikinci rəf. iki sözün cəmi.', en: 'through the door, second shelf. two signs in one.' },
      example: drinks(getOne, ['GET /drinks/2'], 'GET /drinks/2\n-> 200 {"id":2,"name":"cocoa","price":4}', {}, twoGets),
      meaning: {
        az: 'class-ın ünvanı ilə `[HttpGet("{id:int}")]` birləşdi. `return drink;` yazmaq kifayətdir: `ActionResult<Drink>` “ya `Drink`, ya da başqa cavab” deməkdir.',
        en: 'the address of the class and `[HttpGet("{id:int}")]` were joined. it is enough to write `return drink;`: `ActionResult<Drink>` means “either a `Drink` or some other answer”.',
      },
      Picture: DrinksWithNumber,
    },
    {
      label: { az: 'adı `TeasController` oldu', en: 'it is now `TeasController`' },
      mood: 'shocked',
      says: { az: 'adı dəyişdim, qapı başqa küçəyə köçdü!', en: 'i renamed it, and the door moved to another street!' },
      example: drinks(upToAll(twoGets).replaceAll('DrinksC', 'TeasC'), ['GET /drinks', 'GET /teas'], 'GET /drinks\n-> 404\nGET /teas\n-> 200 [{"id":1,"name":"tea","price":2},{"id":2,"name":"cocoa","price":4}]', {}, twoGets.replaceAll('DrinksC', 'TeasC')),
      meaning: {
        az: 'ünvan class-ın adından gəldiyi üçün köhnəsi yoxa çıxdı. API-ni başqaları işlədirsə, `[Route("drinks")]` yazmaq daha sakit variantdır: class-ın adını dəyişsən də, ünvan qalır.',
        en: 'the address comes from the name of the class, so the old one is gone. when other people use your API, `[Route("drinks")]` is the calmer choice: you can rename the class, and the address stays.',
      },
      Picture: TeasName,
    },
    {
      label: { az: 'eynisi minimal API ilə', en: 'the same as a minimal API' },
      mood: 'calm',
      says: { az: 'class yoxdur, amma qonaq fərqi görmədi.', en: 'no class at all, and the guest didn’t notice.' },
      example: run(program(minimal, 'builder.Services.AddSingleton<Menu>();\n'), ['GET /drinks', 'GET /drinks/2'], 'GET /drinks\n-> 200 [{"id":1,"name":"tea","price":2},{"id":2,"name":"cocoa","price":4}]\nGET /drinks/2\n-> 200 {"id":2,"name":"cocoa","price":4}', { usings, classes: model, shown: minimal }),
      meaning: {
        az: 'cavablar eynidir: REST ünvan və method haqqındadır, onu nə ilə yazdığın haqqında yox. (`is Drink drink` “`null` deyilsə, ona `drink` adını ver” deməkdir.)',
        en: 'the answers are the same: REST is about addresses and methods, not about what you write them with. (`is Drink drink` means “if it is not `null`, call it `drink`”.)',
      },
      Picture: MinimalNames,
    },
  ],
}

// ---- part 3 ----

const codes: Part = {
  title: { az: 'nəticəni status kodu deyir', en: 'the status code says how it went' },
  paragraphs: [
    {
      az: 'API-ni oxuyan proqram mətni oxuyub başa düşmür, əvvəl status koduna baxır. ona görə kod düz olmalıdır: tapılmayan içməli 200 ilə yox, 404 ilə qayıtmalıdır. (xəta cavablarında hər dəfə dəyişən `traceId` də olur. onu bu dərsin bütün cavablarından çıxarmışıq.)',
      en: 'a program that reads your API does not read a sentence and understand it, it looks at the status code first. so the code has to be true: a drink that was not found comes back as a 404, not as a 200. (error answers also have a `traceId`, which is another one every time. we took it out of all answers in this lesson.)',
    },
    {
      az: 'kodları “ASP.NET Core-a Entity Framework Core qoşmaq” dərsindən tanıyırsan. controller-də `Results.` yazılmır, method-lar `ControllerBase`-dən gəlir: `Ok(…)` 200, `NotFound()` 404, `NoContent()` 204, `BadRequest(…)` 400.',
      en: 'you know the codes from the lesson “integrating Entity Framework Core in ASP.NET Core”. in a controller you don’t write `Results.`, the methods come from `ControllerBase`: `Ok(…)` 200, `NotFound()` 404, `NoContent()` 204, `BadRequest(…)` 400.',
    },
    {
      az: 'yeni bir şey yarananda 201 qaytarılır, ünvanı da `Location` header-ində olur. onu əl ilə yazmırsan: `CreatedAtAction(nameof(GetOne), new { id = drink.Id }, drink)` “bunu `GetOne` action-ı göstərir, `id`-si budur” deməkdir. ünvanı framework qurur. `nameof(GetOne)` action-ın adını mətn kimi verir: adı səhv yazsan, compiler tutur.',
      en: 'when something new was made, you return a 201, and its address goes into the header `Location`. you don’t type that address: `CreatedAtAction(nameof(GetOne), new { id = drink.Id }, drink)` means “the action `GetOne` shows it, and this is its `id`”. the framework builds the address. `nameof(GetOne)` gives the name of the action as text: if you misspell it, the compiler notices.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo hər sifarişdən sonra bir nömrə qaldırır. nə baş verdi?', en: 'samo holds up a number after every order. what happened?' },
  choices: [
    {
      label: { az: 'tapıldı', en: 'found' },
      mood: 'happy',
      says: { az: 'iki yüz. al, içə bilərsən.', en: 'two hundred. here, drink up.' },
      example: drinks(getOne, ['GET /drinks/2'], 'GET /drinks/2\n-> 200 {"id":2,"name":"cocoa","price":4}'),
      meaning: {
        az: '`return drink;` özü 200 oldu, `Ok(drink)` yazmaq da olardı.',
        en: '`return drink;` became a 200 by itself, `Ok(drink)` would do the same.',
      },
      Picture: FoundCard,
    },
    {
      label: { az: 'tapılmadı', en: 'not found' },
      mood: 'sleepy',
      says: { az: 'dörd yüz dörd. doqquzuncu stəkan yoxdur.', en: 'four hundred and four. there is no glass nine.' },
      example: drinks(getOne, ['GET /drinks/9'], 'GET /drinks/9\n-> 404 {\n  "type": "https://tools.ietf.org/html/rfc9110#section-15.5.5",\n  "title": "Not Found",\n  "status": 404\n}', { whole: true }),
      meaning: {
        az: 'biz yalnız `NotFound()` yazdıq, amma body boş deyil: `[ApiController]` xəta kodlarına ProblemDetails qoyur. (JSON-u sətirlərə böldük.)',
        en: 'we only wrote `NotFound()`, but the body is not empty: `[ApiController]` puts a ProblemDetails into error codes. (we put the JSON on several lines.)',
      },
      Picture: MissingCard,
    },
    {
      label: { az: 'yarandı', en: 'created' },
      mood: 'loving',
      says: { az: 'iki yüz bir! təzə stəkan, yeri də kağızda.', en: 'two hundred and one! a new glass, and where to find it.' },
      example: drinks(add, [mint], 'POST /drinks\n{"name":"mint","price":3}\n-> 201 {"id":3,"name":"mint","price":3}\nLocation: http://localhost:4101/Drinks/3', { headers: ['Location'] }),
      meaning: {
        az: '`Location` yeni içməlinin ünvanıdır, ora `GET` göndərmək olar. hərf böyüklüyü class-ın adından gəlir, ünvana təsir etmir.',
        en: '`Location` is the address of the new drink, you can send a `GET` there. the capital letter comes from the name of the class, it makes no difference to the address.',
      },
      Picture: CreatedCard,
    },
    {
      label: { az: 'dəyişdi', en: 'changed' },
      mood: 'calm',
      says: { az: 'iki yüz dörd. oldu. başqa sözüm yoxdur.', en: 'two hundred and four. done. nothing to add.' },
      example: drinks(change, ['PUT /drinks/1\n{"name":"tea","price":3}', 'GET /drinks/1'], 'PUT /drinks/1\n{"name":"tea","price":3}\n-> 204\nGET /drinks/1\n-> 200 {"id":1,"name":"tea","price":3}'),
      meaning: {
        az: '`NoContent()` body göndərmir: qonaq təzə dəyəri onsuz da özü göndərmişdi. ikinci sorğu dəyişikliyin qaldığını göstərir.',
        en: '`NoContent()` sends no body: the guest had just sent the new value. the second request shows that the change is there.',
      },
      Picture: ChangedCard,
    },
  ],
}

// ---- part 4 ----

const bad = 'POST /drinks\n{"name":"","price":500}'
const withAdd = controller([add, getOne])
const bare = withAdd.replace('[ApiController]\n', '')
const upToAdd = (whole: string) => whole.split('\n\n    [HttpGet')[0]

const helper: Part = {
  title: { az: '`[ApiController]` nə edir?', en: 'what does `[ApiController]` do?' },
  paragraphs: [
    {
      az: 'class-ın üstündəki `[ApiController]` “bu, səhifə yox, API-dir” deməkdir. framework onda bir neçə işi öz üzərinə götürür.',
      en: 'the `[ApiController]` above the class means “this is an API and not a page”. the framework then takes over a few jobs.',
    },
    {
      az: 'birincisi, yoxlama. `NewDrink`-dəki etiketlər (`[Required]`, `[Range]`) pozulsa, action heç işləmir, 400 və səhvlərin siyahısı gedir. “MVC və Razor Views” dərsindəki `if (!ModelState.IsValid)` burada lazım deyil.',
      en: 'the first one is checking. when an attribute in `NewDrink` (`[Required]`, `[Range]`) is broken, the action does not run at all, and a 400 with a list of the mistakes goes out. the `if (!ModelState.IsValid)` from the lesson “MVC & Razor Views” is not needed here.',
    },
    {
      az: 'ikincisi, body. service olmayan class parametri JSON body-dən oxunur. etiket olmasa, controller dəyərləri formada və ünvanda axtarır, JSON-a baxmır: xəta da görmürsən, obyekt boş gəlir. üçüncüsü, ünvanı `[Route]` ilə yazmağı tələb edir.',
      en: 'the second one is the body. a parameter that is a class and not a service is read from the JSON in the body. without the attribute, a controller looks for the values in a form and in the address and never at the JSON: you see no error, the object is just empty. the third one: it insists that the address is written with `[Route]`.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran controller-in qapısında sənəd yoxlayır. etiket var, ya yox?', en: 'kamran checks papers at the door of the controller. is the attribute there?' },
  choices: [
    {
      label: { az: 'var, sifariş pisdir', en: 'it is, and the order is bad' },
      mood: 'smug',
      says: { az: 'ad yoxdur, qiymət 500. iki maddə, bir protokol!', en: 'no name, and a price of 500. two counts, one report!' },
      example: drinks(upToAdd(withAdd), [bad], 'POST /drinks\n{"name":"","price":500}\n-> 400 {\n  "type": "https://tools.ietf.org/html/rfc9110#section-15.5.1",\n  "title": "One or more validation errors occurred.",\n  "status": 400,\n  "errors": {\n    "Name": [\n      "The Name field is required."\n    ],\n    "Price": [\n      "The field Price must be between 1 and 10."\n    ]\n  }\n}', { whole: true }, withAdd),
      meaning: {
        az: '`Add` işləmədi, menyuya heç nə düşmədi. bu cavabı biz yazmadıq, qaydalar `NewDrink`-dədir (“bütün fayl”-a bax).',
        en: '`Add` did not run, and nothing got onto the menu. we did not write this answer, the rules are in `NewDrink` (see “the whole file”).',
      },
      Picture: GuardStops,
    },
    {
      label: { az: 'var, sifariş yaxşıdır', en: 'it is, and the order is good' },
      mood: 'calm',
      says: { az: 'sənədlər qaydasındadır. keç, amma səni tanıdım.', en: 'the papers are fine. go in. i know your face now.' },
      example: drinks(upToAdd(withAdd), [mint], 'POST /drinks\n{"name":"mint","price":3}\n-> 201 {"id":3,"name":"mint","price":3}', {}, withAdd),
      meaning: {
        az: 'JSON `NewDrink` oldu, qaydalar tutdu, action işlədi. action-ın içində yoxlama yoxdur.',
        en: 'the JSON became a `NewDrink`, the rules were met, and the action ran. there is no check inside the action.',
      },
      Picture: GuardLets,
    },
    {
      label: { az: 'yoxdur, sifariş yaxşıdır', en: 'it isn’t, and the order is good' },
      mood: 'shocked',
      says: { az: 'adsız içməli keçdi?! mən nahardaydım!', en: 'a drink with no name got in?! i was at lunch!' },
      example: drinks(upToAdd(bare), [mint], 'POST /drinks\n{"name":"mint","price":3}\n-> 201 {"id":3,"name":"","price":0}', {}, bare),
      meaning: {
        az: 'göndərilən JSON düz idi, amma heç kim onu oxumadı. menyuya adsız və qiyməti 0 olan içməli yazıldı, kod isə 201-dir. bu səhvi tapmaq çətindir.',
        en: 'the JSON that was sent was fine, but nobody read it. a drink without a name and with the price 0 went onto the menu, and the code is a 201. a mistake like this is hard to find.',
      },
      Picture: NobodyReads,
    },
  ],
}

// ---- part 5 ----

const teaForThree = 'PUT /drinks/1\n{"name":"tea","price":3}'

const twice: Part = {
  title: { az: 'eyni sorğu iki dəfə gəlsə?', en: 'what if the same request comes twice?' },
  paragraphs: [
    {
      az: 'internet qırılır, cavab yolda itir. sorğunu göndərən bilmir: iş görüldü, ya yox? çox vaxt eyni sorğunu bir də göndərir. ona görə hər method üçün soruş: iki dəfə gəlsə, nə olar?',
      en: 'the internet breaks, and an answer gets lost on the way. whoever sent the request does not know: was it done or not? often they send it again. so ask about every method: what happens when it comes twice?',
    },
    {
      az: '`GET`, `PUT` və `DELETE` elə yazılmalıdır ki, təkrar edəndə serverdəki vəziyyət bir dəfə göndərilmiş kimi qalsın. buna idempotent deyilir. `PUT` “bir manat artır” demir, “qiymət 3 olsun” deyir: on dəfə də desən, qiymət 3-dür.',
      en: '`GET`, `PUT` and `DELETE` should be written so that after a repeat, things on the server are as if the request had come once. this is called idempotent. a `PUT` does not say “one more”, it says “the price is 3”: say it ten times, and the price is 3.',
    },
    {
      az: '`POST` isə belə deyil: hər gələn sorğu yeni içməli yaradır. cavab gəlməyibsə, `POST`-u kor-koranə təkrar göndərmə.',
      en: 'a `POST` is different: every request that comes makes a new drink. when no answer came, don’t send a `POST` again blindly.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma eyni sorğunu yuxuda iki dəfə göndərdi. hansını?', en: 'half asleep, dolma sent the same request twice. which one?' },
  choices: [
    {
      label: { az: '`PUT`, iki dəfə', en: '`PUT`, twice' },
      mood: 'calm',
      says: { az: 'üç.', en: 'three.' },
      example: drinks(change, [teaForThree, teaForThree, 'GET /drinks'], 'PUT /drinks/1\n{"name":"tea","price":3}\n-> 204\nPUT /drinks/1\n{"name":"tea","price":3}\n-> 204\nGET /drinks\n-> 200 [{"id":1,"name":"tea","price":3},{"id":2,"name":"cocoa","price":4}]'),
      meaning: {
        az: 'ikinci sorğudan sonra heç nə dəyişmədi: çay birdir, qiyməti 3-dür.',
        en: 'the second request changed nothing: there is one tea, and its price is 3.',
      },
      Picture: PutTwice,
    },
    {
      label: { az: '`POST`, iki dəfə', en: '`POST`, twice' },
      mood: 'shocked',
      says: { az: 'iki?', en: 'two?' },
      example: drinks(add, [mint, mint, 'GET /drinks'], 'POST /drinks\n{"name":"mint","price":3}\n-> 201 {"id":3,"name":"mint","price":3}\nPOST /drinks\n{"name":"mint","price":3}\n-> 201 {"id":4,"name":"mint","price":3}\nGET /drinks\n-> 200 [{"id":1,"name":"tea","price":2},{"id":2,"name":"cocoa","price":4},{"id":3,"name":"mint","price":3},{"id":4,"name":"mint","price":3}]'),
      meaning: {
        az: 'menyuda iki nanə var, `id`-ləri 3 və 4. sifariş saytında bu, iki dəfə ödənilmiş çay olardı.',
        en: 'there are two mints on the menu, with the ids 3 and 4. in an online shop, that would be a tea paid for twice.',
      },
      Picture: PostTwice,
    },
    {
      label: { az: '`DELETE`, iki dəfə', en: '`DELETE`, twice' },
      mood: 'sleepy',
      says: { az: 'yoxdur.', en: 'gone.' },
      example: drinks(remove, ['DELETE /drinks/1', 'DELETE /drinks/1', 'GET /drinks'], 'DELETE /drinks/1\n-> 204\nDELETE /drinks/1\n-> 404 {"type":"https://tools.ietf.org/html/rfc9110#section-15.5.5","title":"Not Found","status":404}\nGET /drinks\n-> 200 [{"id":2,"name":"cocoa","price":4}]'),
      meaning: {
        az: 'kodlar fərqlidir, 204 və 404, amma serverdəki vəziyyət eynidir: çay yoxdur. idempotent olan cavab yox, vəziyyətdir.',
        en: 'the codes differ, 204 and 404, but things on the server are the same: there is no tea. idempotent is about what is left on the server, not about the answer.',
      },
      Picture: DeleteTwice,
    },
  ],
}

// ---- questions ----

const catsTop = '[ApiController]\n[Route("[controller]")]\npublic class CatsController : ControllerBase\n{\n'
const catsAction = '    [HttpGet("{id:int}/toys")]\n    public string Toys(int id) => "toys of cat " + id;\n}'

const quiz: Question[] = [
  {
    kind: 'choice', id: 'delete-book', idea: 'rest',
    question: { az: 'beşinci kitabı silmək üçün hansı sorğu REST-ə uyğundur?', en: 'which request deletes book number five the REST way?' },
    options: [same('`DELETE /books/5`'), same('`GET /books/delete/5`'), same('`POST /deleteBook/5`'), same('`DELETE /deleteBook/5`')],
    explanation: {
      az: 'ünvan kitabın adıdır, “sil” sözünü isə method deyir. `GET` ilə silmək heç olmaz.',
      en: 'the address names the book, and the method says “delete”. and never delete with a `GET`.',
    },
  },
  {
    kind: 'choice', id: 'cat-toys', idea: 'class',
    question: { az: 'bu action hansı sorğuya cavab verir?', en: 'which request does this action answer?' },
    example: run(program('app.MapControllers();', 'builder.Services.AddControllers();\n'), ['GET /cats/3/toys'], 'GET /cats/3/toys\n-> 200 toys of cat 3', { usings, classes: '\n\n' + catsTop + catsAction, shown: catsTop + catsAction }),
    options: [same('`GET /cats/3/toys`'), same('`GET /3/toys`'), same('`GET /controller/3/toys`'), same('`GET /catscontroller/3/toys`')],
    explanation: {
      az: '`[controller]` yerinə `Cats` düşür, action-ın öz hissəsi sonra gəlir.',
      en: '`Cats` takes the place of `[controller]`, and the piece of the action comes after it.',
    },
  },
  {
    kind: 'choice', id: 'cheap-books', idea: 'rest',
    question: { az: 'yalnız ucuz kitabları istəyirsən. ünvanı necə yazarsan?', en: 'you only want the cheap books. how do you write the address?' },
    options: [same('`/books?maxPrice=5`'), same('`/getCheapBooks`'), same('`/cheap-books-list`'), same('`/books/maxPrice/5/get`')],
    explanation: {
      az: 'resource yenə kitabların siyahısıdır, süzgəc query-də yazılır.',
      en: 'the resource is still the list of books, and a filter goes into the query.',
    },
  },
  {
    kind: 'choice', id: 'new-book-answer', idea: 'codes',
    question: { az: '`POST /books` yeni kitab yaratdı. controller-də ən uyğun cavab hansıdır?', en: '`POST /books` made a new book. which answer fits best in the controller?' },
    options: [
      same('`CreatedAtAction(nameof(GetBook), …, book)`'),
      same('`NotFound("new book: " + book.Id)`'),
      same('`Ok("the book was created")`'),
      same('`NoContent()`'),
    ],
    explanation: {
      az: '201 “yarandı” deməkdir, `Location` header-i də yeni kitabın ünvanını deyir.',
      en: 'a 201 means “created”, and the header `Location` tells where the new book is.',
    },
  },
  {
    kind: 'choice', id: 'empty-cat', idea: 'attribute',
    question: { az: 'düzgün JSON göndərirsən, amma action-a gələn `NewCat` boşdur, xəta da yoxdur. class-da nə çatmır?', en: 'you send correct JSON, but the `NewCat` in the action is empty, and there is no error. what is missing on the class?' },
    options: [same('`[ApiController]`'), same('`[HttpPost]`'), same('`[Required]`'), same('`[HttpGet("{id:int}")]`')],
    explanation: {
      az: 'onsuz controller class parametrini JSON body-də axtarmır.',
      en: 'without it, the controller does not look for a class parameter in the JSON body.',
    },
  },
  {
    kind: 'choice', id: 'three-puts', idea: 'twice',
    question: { az: '`PUT /cats/1` sorğusu `{"name":"Mia"}` ilə üç dəfə gəldi. sonda nə var?', en: '`PUT /cats/1` came three times with `{"name":"Mia"}`. what is there at the end?' },
    options: [
      { az: 'adı Mia olan bir pişik', en: 'one cat called Mia' },
      { az: 'adı Mia olan üç pişik', en: 'three cats called Mia' },
      { az: 'adı MiaMiaMia olan bir pişik', en: 'one cat called MiaMiaMia' },
      { az: 'heç nə, təkrarlar bir-birini silir', en: 'nothing, the repeats cancel out' },
    ],
    explanation: {
      az: '`PUT` “belə olsun” deyir. təkrar edəndə vəziyyət dəyişmir: bu, idempotent deməkdir.',
      en: 'a `PUT` says “let it be like this”. a repeat changes nothing: that is what idempotent means.',
    },
  },
  {
    kind: 'choice', id: 'lost-answer', idea: 'twice',
    question: { az: '`POST /orders` göndərdin, internet qırıldı, cavab gəlmədi. dərhal bir də göndərsən, nə ola bilər?', en: 'you sent `POST /orders`, the internet broke, and no answer came. what can happen if you just send it again?' },
    options: [
      { az: 'iki sifariş yarana bilər', en: 'there may be two orders' },
      { az: 'birinci sifariş mütləq silinər', en: 'the first order is always deleted' },
      { az: 'server ikincini özü tanıyıb atar', en: 'the server knows it and drops the second one' },
      { az: 'server 405 qaytarar', en: 'the server answers with a 405' },
    ],
    explanation: {
      az: 'birinci sorğu çata və işini görə bilər, itən yalnız cavab ola bilər. `POST` isə hər dəfə yenisini yaradır.',
      en: 'the first request may have arrived and done its work, maybe only the answer was lost. and a `POST` makes a new one every time.',
    },
  },
  {
    kind: 'choice', id: 'which-base', idea: 'class',
    question: { az: 'yalnız JSON qaytaran API üçün controller nədən törəyir?', en: 'an API returns nothing but JSON. what does its controller inherit from?' },
    options: [same('`ControllerBase`'), same('`ApiController`'), same('`DbContext`'), same('`MapControllers`')],
    explanation: {
      az: '`Controller` buna view-ları da əlavə edir, API-yə isə onlar lazım deyil. `[ApiController]` class-ın üstünə yazılan etiketdir.',
      en: '`Controller` adds views to it, and an API has none. `[ApiController]` is an attribute that stands above the class.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-resource', idea: 'rest',
    question: { az: 'REST-də resource nədir?', en: 'what is a resource in REST?' },
    options: [
      { az: 'öz ünvanı olan bir şey', en: 'a thing with its own address' },
      { az: 'serverdə işləyən method', en: 'a method that runs on the server' },
      { az: 'cavabın status kodu', en: 'the status code of the response' },
    ],
    explanation: { az: 'ünvan şeyin adıdır, onunla nə edildiyini method deyir.', en: 'the address names the thing, and the method says what is done with it.' },
  },
  {
    kind: 'choice', id: 'k-get-changes', idea: 'rest',
    question: { az: 'niyə `GET` heç nə silməməlidir?', en: 'why must a `GET` not delete anything?' },
    options: [
      { az: 'linki robot və ya brauzer özü də aça bilər', en: 'a robot or the browser itself may open the link' },
      { az: '`GET` sorğusu serverə çatmaya bilər', en: 'a `GET` request may not reach the server' },
      { az: '`GET` yalnız HTML qaytara bilir', en: 'a `GET` can only return HTML' },
    ],
    explanation: { az: 'oxumaq təhlükəsiz olmalıdır: kim açsa da, heç nə dəyişməsin.', en: 'reading has to be safe: whoever opens it, nothing changes.' },
  },
  {
    kind: 'choice', id: 'k-api-controller', idea: 'attribute',
    question: { az: '`[ApiController]` olanda pozulmuş `[Range]` nəyə səbəb olur?', en: 'with `[ApiController]`, what does a broken `[Range]` lead to?' },
    options: [
      { az: 'action işləmir, 400 qayıdır', en: 'the action does not run, a 400 comes back' },
      { az: 'dəyər avtomatik düzəldilir', en: 'the value is corrected automatically' },
      { az: 'server exception atıb bağlanır', en: 'the server throws and closes' },
    ],
    explanation: { az: 'body-də hansı sahənin səhv olduğu da yazılır.', en: 'the body also says which field is wrong.' },
  },
  {
    kind: 'choice', id: 'k-idempotent', idea: 'twice',
    question: { az: 'idempotent nə deməkdir?', en: 'what does idempotent mean?' },
    options: [
      { az: 'təkrar göndərəndə vəziyyət bir dəfəkindən fərqlənmir', en: 'sending it again leaves things as after the first time' },
      { az: 'hər göndərəndə cavabın kodu mütləq eyni olur', en: 'the answer has the same code every single time' },
      { az: 'sorğunu yalnız bir dəfə göndərmək olar', en: 'the request may only be sent once' },
    ],
    explanation: { az: 'ikinci `DELETE` 404 qaytara bilər, amma vəziyyət eynidir.', en: 'a second `DELETE` may return a 404, but things are as before.' },
  },
]

// ---- mistakes ----

const politeLie = getOne.replace('return NotFound();', '\n            return Ok("there is no such drink");')
const forgotten = program('', 'builder.Services.AddControllers();\nbuilder.Services.AddSingleton<Menu>();\n').replace('\n\n\n\napp.Run', '\n\napp.Run')

export const lesson: Lesson = {
  mainIdea: {
    az: 'RESTful API-də ünvan şeyin adıdır, HTTP method onunla nə edildiyini, status kodu isə nəticəni deyir. controller bir şeyin bütün endpoint-lərini bir class-da yığır.',
    en: 'in a RESTful API, the address names a thing, the HTTP method says what to do with it, and the status code says how it went. a controller collects all the endpoints of one thing in one class.',
  },
  opening: {
    cast: { left: 'kamran', behind: 'noxud', right: 'nergiz' },
    Props: DoorsProps,
    shots: [
      { seconds: 2, speaker: 'noxud', text: { az: 'hər istəyə bir qapı! iyirmi yeddi dənə!', en: 'a door for every wish! twenty-seven doors!' }, moods: { noxud: 'smug', kamran: 'calm', nergiz: 'furious' } },
      { seconds: 2, speaker: 'kamran', text: { az: 'çayı ləğv edirəm. hansı qapıdır?', en: 'i’m cancelling my tea. which door?' }, moods: { kamran: 'calm', noxud: 'shocked', nergiz: 'calm' } },
      { seconds: 2, speaker: 'noxud', text: { az: 'bu… yox, o biri… lövhələri itirmişəm!', en: 'this one… no, that one… i lost the signs!' }, moods: { noxud: 'crying', kamran: 'smug', nergiz: 'furious' } },
      { seconds: 2.2, speaker: 'nergiz', text: { az: 'çaya bir qapı. nə istədiyini qapıda de.', en: 'one door for tea. say at the door what you want.' }, moods: { nergiz: 'smug', noxud: 'calm', kamran: 'calm' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'sil! …yox, hamısını yox!', en: 'delete! …no, not all of it!' }, moods: { kamran: 'shocked', nergiz: 'happy', noxud: 'shocked' } },
    ],
  },
  parts: [nounAndVerb, theClass, codes, helper, twice],
  mistakes: [
    {
      title: { az: 'xətanı 200 ilə göndərmək', en: 'sending an error with a 200' },
      wrong: drinks(politeLie, ['GET /drinks/9'], 'GET /drinks/9\n-> 200 there is no such drink', {}, controller([getAll, politeLie, add])),
      right: drinks(getOne, ['GET /drinks/9'], 'GET /drinks/9\n-> 404 {"type":"https://tools.ietf.org/html/rfc9110#section-15.5.5","title":"Not Found","status":404}'),
      why: {
        az: 'insan cümləni oxuyar, proqram isə 200-ə baxıb “içməli gəldi” düşünər. JavaScript-də `response.ok` da `true` olar. alınmadısa, kod bunu deməlidir.',
        en: 'a person would read the sentence, but a program sees the 200 and thinks that a drink has come. `response.ok` in JavaScript would be `true` as well. when something did not work, the code has to say so.',
      },
    },
    {
      title: { az: '`MapControllers` unudulub', en: 'forgetting `MapControllers`' },
      wrong: run(forgotten, ['GET /drinks'], 'GET /drinks\n-> 404', { usings, classes: '\n\n' + controller() + model }),
      right: run(api, ['GET /drinks'], 'GET /drinks\n-> 200 [{"id":1,"name":"tea","price":2},{"id":2,"name":"cocoa","price":4}]', { usings, classes: '\n\n' + controller() + model }),
      why: {
        az: 'controller yazılıb, server açılıb, amma onun ünvanlarını heç kim siyahıya almayıb. bütün ünvanlar birdən 404 verirsə, əvvəl bu sətrə bax.',
        en: 'the controller is written and the server is open, but nobody put its addresses on the list. when all addresses give a 404 at once, look for this line first.',
      },
    },
    {
      title: { az: '`[ApiController]` var, `[Route]` yoxdur', en: '`[ApiController]` without a `[Route]`' },
      wrong: drinks(controller([getAll]).replace('[Route("[controller]")]\n', ''), ['GET /drinks'], 'Unhandled exception. System.InvalidOperationException: Action \'DrinksController.GetAll (example)\' does not have an attribute route. Action methods on controllers annotated with ApiControllerAttribute must be attribute routed.', {}, controller([getAll]).replace('[Route("[controller]")]\n', '')),
      right: drinks(controller([getAll]), ['GET /drinks'], 'GET /drinks\n-> 200 [{"id":1,"name":"tea","price":2},{"id":2,"name":"cocoa","price":4}]', {}, controller([getAll])),
      why: {
        az: 'MVC-dəki ümumi ünvan qaydası burada işləmir. server açılmır və hansı action-ın ünvansız qaldığını deyir.',
        en: 'the common address rule of MVC does not work here. the server does not open, and it names the action that has no address.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'ünvan isimdir: siyahı `/drinks`, biri `/drinks/2`', en: 'an address is a noun: the list is `/drinks`, one of them is `/drinks/2`' },
      { az: 'feil method-dadır: `GET`, `POST`, `PUT`, `DELETE`', en: 'the verb is the method: `GET`, `POST`, `PUT`, `DELETE`' },
      { az: '`GET` heç nəyi dəyişmir', en: 'a `GET` changes nothing' },
      { az: 'class: `[ApiController]`, `[Route("[controller]")]`, `ControllerBase`', en: 'the class: `[ApiController]`, `[Route("[controller]")]`, `ControllerBase`' },
      { az: '`AddControllers()` və `MapControllers()`', en: '`AddControllers()` and `MapControllers()`' },
      { az: 'oxudun 200, yaratdın 201, dəyişdin 204, pis sorğu 400, yoxdur 404', en: 'read: 200, created: 201, changed: 204, bad request: 400, not there: 404' },
      { az: 'təkrar gələn `PUT` və `DELETE` zərərsizdir, `POST` yenisini yaradır', en: 'a repeated `PUT` or `DELETE` does no harm, a `POST` makes another one' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'hərə API-dən bir şey istəyir. ona hansı sorğu lazımdır?', en: 'everybody wants something from the API. which request do they need?' },
    customers: [
      { who: 'xezri', order: { az: 'bütün masaların siyahısını ver, bir baxım!', en: 'give me the list of all tables, i just want to look!' }, answers: [same('`GET /tables`'), same('`POST /tables`'), same('`GET /tables/all/get`')] },
      { who: 'lale', order: { az: 'küncə yeni masa qoydum. onu da siyahıya yaz.', en: 'i put a new table in the corner. add it to the list.' }, answers: [same('`POST /tables`'), same('`PUT /tables`'), same('`GET /tables/new`')] },
      { who: 'samo', order: { az: 'üçüncü masa indi dörd nəfərlikdir. məlumatını dəyiş.', en: 'table three has four seats now. change what it says.' }, answers: [same('`PUT /tables/3`'), same('`POST /tables/3/change`'), same('`GET /tables/3?seats=4`')] },
      { who: 'dolma', order: { az: 'yeddinciyə… baxım.', en: 'let me see… seven.' }, answers: [same('`GET /tables/7`'), same('`GET /seven`'), same('`POST /tables/7`')] },
      { who: 'noxud', order: { az: 'ikinci masanın ayağını yedim. siyahıdan çıxar, heç kim bilməsin!', en: 'i ate a leg of table two. take it off the list before anybody knows!' }, answers: [same('`DELETE /tables/2`'), same('`DELETE /tables`'), same('`GET /removeTable/2`')] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: create web APIs with ASP.NET Core', url: 'https://learn.microsoft.com/en-us/aspnet/core/web-api/?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: controller action return types', url: 'https://learn.microsoft.com/en-us/aspnet/core/web-api/action-return-types?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: minimal APIs or controllers', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/apis?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: best practices for RESTful web API design', url: 'https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design' },
    { title: 'MDN: idempotent', url: 'https://developer.mozilla.org/en-US/docs/Glossary/Idempotent' },
  ],
}
