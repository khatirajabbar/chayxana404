import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import { mvcSiteOn } from '../razorSite'
import {
  AboutInFrame, EmptyForm, ForeignForm, FormAccepted, FormComesBack, FortyPagesProps, LoopToList, MenuDetails, MenuIndex, MenuInFrame,
  NameAsText, NewCake, NoFrame, NoNumber, NoSuchAction, NoView, StoppedByBuild, ThreeDesks, WithBrackets,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// Every example is a real MVC project. The page shows the files that the example is about and folds the rest.
const site = mvcSiteOn(4100)
const theServer: { outputTitle: LocalizedText } = { outputTitle: { az: 'serverin cavabı', en: 'the server answers' } }
const visit: typeof site = (...all) => ({ ...site(...all), ...theServer })

// ---- the files of the project ----

const programFile = `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllersWithViews();
builder.Services.AddSingleton<Menu>();
var app = builder.Build();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();`

const drinkFile = `public class Drink
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Price { get; set; }
}`

const menuFile = (more = '') => `public class Menu
{
    public List<Drink> Drinks { get; } = new List<Drink>
    {
        new Drink { Id = 1, Name = "tea", Price = 2 },
        new Drink { Id = 2, Name = "cocoa", Price = 4 },
${more}    };
}`

const controller = (actions: string) => `using Microsoft.AspNetCore.Mvc;

public class MenuController : Controller
{
    private readonly Menu menu;
    public MenuController(Menu menu) { this.menu = menu; }

${actions}
}`

const index = '    public IActionResult Index() =>\n        View(menu.Drinks);'
const details = `    public IActionResult Details(int id)
    {
        var drink = menu.Drinks
            .Find(one => one.Id == id);
        if (drink == null) return NotFound();
        return View(drink);
    }`

const indexView = `@model List<Drink>

<h1>menu</h1>
<ul>
@foreach (var drink in Model)
{
    <li>@drink.Name: @drink.Price</li>
}
</ul>`
const detailsView = '@model Drink\n\n<h1>@Model.Name</h1>\n<p>price: @Model.Price</p>'

const homeController = `using Microsoft.AspNetCore.Mvc;

public class HomeController : Controller
{
    public IActionResult Index() => View();
    public IActionResult About() => View();
}`

const program = { 'Program.cs': programFile }
const models = { 'Models/Drink.cs': drinkFile, 'Models/Menu.cs': menuFile() }
const base = { ...program, ...models }

// ---- part 1 ----

const threeRoles: Part = {
  title: { az: 'üç rol: model, view, controller', en: 'three roles: model, view, controller' },
  paragraphs: [
    {
      az: 'indiyə qədər endpoint-lərimiz mətn və JSON qaytarırdı. brauzerdə açılan sayt isə HTML istəyir. serverin HTML düzəltməsi üçün ASP.NET Core-da MVC var. adı üç rolun baş hərfləridir: model, view, controller.',
      en: 'so far our endpoints returned text and JSON. but a site that opens in a browser wants HTML. for making HTML on the server, ASP.NET Core has MVC. the name comes from three roles: model, view, controller.',
    },
    {
      az: 'model məlumatdır: `Drink` və `Menu` class-ları. view səhifənin qəlibidir: HTML, içində məlumat üçün yerlər, faylın sonluğu `.cshtml`. controller isə ortadakıdır: sorğunu alır, modeldən lazım olanı götürüb view-a verir.',
      en: 'the model is the data: the classes `Drink` and `Menu`. the view is the template of a page: HTML with places for the data, in a file that ends with `.cshtml`. the controller stands in the middle: it takes the request, gets what it needs from the model and gives it to the view.',
    },
    {
      az: 'controller `Controller`-dən törəyən class-dır, onun public method-larına action deyilir. `View(menu.Drinks)` “bu siyahını view-a ver və HTML düzəlt” deməkdir. hansı fayl? ad deyir: `MenuController`-in `Index` action-ı üçün `Views/Menu/Index.cshtml`. `IActionResult` tipi “istənilən cavab” deməkdir: view, 404, redirect.',
      en: 'a controller is a class that inherits from `Controller`, and its public methods are called actions. `View(menu.Drinks)` means “give this list to the view and make HTML”. which file? the names say it: the action `Index` of `MenuController` uses `Views/Menu/Index.cshtml`. the type `IActionResult` means “any kind of answer”: a view, a 404, a redirect.',
    },
    {
      az: 'belə layihəni `dotnet new mvc` yaradır, qovluqların adı da `Models`, `Views`, `Controllers`-dir. misallarda `----` ilə başlayan sətir faylın adıdır, qalan fayllar “bütün fayl”-dadır. cavabı oxumaq rahat olsun deyə HTML-dən boş sətirləri çıxarmışıq.',
      en: '`dotnet new mvc` makes such a project, and the folders are called `Models`, `Views` and `Controllers`. in the examples, a line with `----` is the name of a file, and the other files are in “the whole file”. we took the empty lines out of the HTML to make it easier to read.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə menyunu səhifə kimi göstərir. nə dəyişib?', en: 'lalə shows the menu as a page. what has changed?' },
  choices: [
    {
      label: { az: 'üç rol da yerindədir', en: 'all three are there' },
      mood: 'happy',
      says: { az: 'siyahı bir yerdə, qəlib bir yerdə. mən ortadayam!', en: 'the list here, the template there, me in between!' },
      example: visit({ 'Controllers/MenuController.cs': controller(index), 'Views/Menu/Index.cshtml': indexView }, base, ['GET /menu'], 'GET /menu\n-> 200\n<h1>menu</h1>\n<ul>\n    <li>tea: 2</li>\n    <li>cocoa: 4</li>\n</ul>'),
      meaning: {
        az: 'controller-də HTML yoxdur, view-da isə qiymətlərin haradan gəldiyi yazılmayıb. qonaq hazır HTML aldı, `@` işarələri serverdə qaldı.',
        en: 'there is no HTML in the controller, and the view does not know where the prices come from. the guest got finished HTML, the `@` signs stayed on the server.',
      },
      Picture: ThreeDesks,
    },
    {
      label: { az: 'menyuya tort əlavə olunub', en: 'a cake was added' },
      mood: 'smug',
      says: { az: 'səhifəyə toxunmadım. tort özü göründü!', en: 'i never touched the page. the cake just showed up!' },
      example: visit({ 'Models/Menu.cs': menuFile('        new Drink { Id = 3, Name = "cake", Price = 5 },\n') }, { ...program, 'Models/Drink.cs': drinkFile, 'Controllers/MenuController.cs': controller(index), 'Views/Menu/Index.cshtml': indexView }, ['GET /menu'], 'GET /menu\n-> 200\n<h1>menu</h1>\n<ul>\n    <li>tea: 2</li>\n    <li>cocoa: 4</li>\n    <li>cake: 5</li>\n</ul>'),
      meaning: {
        az: 'yalnız model dəyişdi, controller və view həmin fayllardır. bölməyin faydası budur: məlumat dəyişəndə HTML-ə, dizayn dəyişəndə məlumata toxunmursan.',
        en: 'only the model changed, the controller and the view are the same files. that is what the split is for: new data does not touch the HTML, and a new design does not touch the data.',
      },
      Picture: NewCake,
    },
    {
      label: { az: 'view faylı yoxdur', en: 'the file of the view is missing' },
      mood: 'shocked',
      says: { az: 'siyahı əlimdədir, onu nəyin üstünə yazım?!', en: 'i have the list, but nothing to write it on!' },
      example: visit({ 'Controllers/MenuController.cs': controller(index) }, base, ['GET /menu'], "GET /menu\n-> 500 System.InvalidOperationException: The view 'Index' was not found. The following locations were searched:", { development: true, short: true }),
      meaning: {
        az: 'layihə rahat build olundu, xəta sorğu gələndə çıxdı. mətnin davamında baxılan yerlər sadalanır: `Views/Menu`, sonra `Views/Shared`. (misal `Development`-dədir, xətanın birinci sətrini göstəririk.)',
        en: 'the project built without trouble, the error came with the request. the text goes on with the places that were searched: `Views/Menu`, then `Views/Shared`. (the example runs in `Development`, and we show the first line of the error.)',
      },
      Picture: NoView,
    },
  ],
}

// ---- part 2 ----

const withDetails = { 'Controllers/MenuController.cs': controller(index + '\n\n' + details) }
const bothViews = { 'Views/Menu/Index.cshtml': indexView, 'Views/Menu/Details.cshtml': detailsView }

const theAddress: Part = {
  title: { az: 'ünvan action-ı necə tapır?', en: 'how does an address find its action?' },
  paragraphs: [
    {
      az: 'hər action üçün `MapGet` yazmırıq. `Program.cs`-də bir qayda var: `{controller=Home}/{action=Index}/{id?}`. `AddControllersWithViews()` controller-ləri və view-ları işə qoşur, `MapControllerRoute` isə bu qaydanı yazır.',
      en: 'we don’t write a `MapGet` for every action. `Program.cs` has one rule: `{controller=Home}/{action=Index}/{id?}`. `AddControllersWithViews()` brings in the controllers and the views, and `MapControllerRoute` writes down the rule.',
    },
    {
      az: 'ünvan bu qaydaya görə hissələrə bölünür. `/menu/details/2`: controller `Menu`, action `Details`, `id` 2. controller-in adındakı `Controller` sözü ünvanda yazılmır, hərflərin böyük-kiçikliyi də fərq etmir.',
      en: 'the rule cuts the address into pieces. `/menu/details/2`: the controller is `Menu`, the action is `Details`, and `id` is 2. the word `Controller` of the class name is not in the address, and capital letters make no difference.',
    },
    {
      az: '`=` işarəsindən sonra gələn ilk dəyərdir: heç nə yazılmasa, `Home` və `Index` işləyir. deməli, `/menu` elə `/menu/index`-dir, `/` isə `HomeController`-in `Index`-i. `id?` isə olmaya da bilər.',
      en: 'what follows the `=` is the first value: when nothing is written, it is `Home` and `Index`. so `/menu` is the same as `/menu/index`, and `/` is the `Index` of `HomeController`. and the `id?` may be missing.',
    },
    {
      az: 'minimal API-dən bir fərq: `int id` göndərilməsə, MVC controller-i 400 vermir, `id` 0 olur. ona görə tapılmayan obyekti özün yoxla və `NotFound()` qaytar.',
      en: 'one thing is different from a minimal API: when `int id` was not sent, an MVC controller does not answer with a 400, the `id` is 0. so check for an object that was not found, and return `NotFound()`.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri ünvanı parçalayır. nə yazılıb?', en: 'xəzri takes the address apart. what does it say?' },
  choices: [
    {
      label: same('`/menu`'),
      mood: 'happy',
      says: { az: 'bir söz var, ikincisini özüm tapdım: Index!', en: 'one word? i know the second one: Index!' },
      example: visit(withDetails, { ...base, ...bothViews }, ['GET /menu'], 'GET /menu\n-> 200\n<h1>menu</h1>\n<ul>\n    <li>tea: 2</li>\n    <li>cocoa: 4</li>\n</ul>'),
      meaning: {
        az: 'action yazılmayıb, qaydadakı `=Index` işlədi. `/menu/index` də eyni səhifəni verərdi.',
        en: 'there is no action in the address, so `=Index` in the rule was used. `/menu/index` would give the same page.',
      },
      Picture: MenuIndex,
    },
    {
      label: same('`/menu/details/2`'),
      mood: 'smug',
      says: { az: 'kakao! ikinci rəf! bir nəfəsə!', en: 'cocoa! second shelf! in one breath!' },
      example: visit(withDetails, { ...base, ...bothViews }, ['GET /menu/details/2'], 'GET /menu/details/2\n-> 200\n<h1>cocoa</h1>\n<p>price: 4</p>', { piece: details }),
      meaning: {
        az: '`2` qaydadakı `{id?}` yerinə düşdü və `Details`-in `id` parametri oldu. bu, tanıdığın model binding-dir.',
        en: 'the `2` stands in the place of `{id?}` and became the parameter `id` of `Details`. this is the model binding that you know.',
      },
      Picture: MenuDetails,
    },
    {
      label: same('`/menu/details`'),
      mood: 'shocked',
      says: { az: 'nömrə yox? sıfır götürdüm! sıfırda heç nə yox!', en: 'no number? i took zero! there’s nothing at zero!' },
      example: visit(withDetails, { ...base, ...bothViews }, ['GET /menu/details'], 'GET /menu/details\n-> 404', { piece: details }),
      meaning: {
        az: 'action işlədi, amma `id` 0 idi, `Find` də `null` verdi. 404-ü bizim `if` qaytardı. onsuz view `null` alar və 500 olardı.',
        en: 'the action ran, but `id` was 0 and `Find` gave `null`. our own `if` returned the 404. without it, the view would get a `null`, and that would be a 500.',
      },
      Picture: NoNumber,
    },
    {
      label: same('`/menu/cake`'),
      mood: 'calm',
      says: { az: 'Cake adlı otaq yoxdur. keçib getdim.', en: 'there’s no room called Cake. moving on.' },
      example: visit(withDetails, { ...base, ...bothViews }, ['GET /menu/cake'], 'GET /menu/cake\n-> 404'),
      meaning: {
        az: 'ikinci hissə həmişə action adıdır, `MenuController`-də isə `Cake` action-ı yoxdur. bu 404-ü bizim kod yox, framework verdi.',
        en: 'the second piece is the name of an action, and `MenuController` has no action `Cake`. this 404 came from the framework, not from our code.',
      },
      Picture: NoSuchAction,
    },
  ],
}

// ---- part 3 ----

const view = (text: string, requests: string[], prints: string, tea = '', settings?: Parameters<typeof site>[4]) =>
  visit({ 'Views/Menu/Details.cshtml': text }, { ...program, 'Models/Drink.cs': drinkFile, 'Models/Menu.cs': menuFile(tea), ...withDetails, 'Views/Menu/Index.cshtml': indexView }, requests, prints, settings)
const listView = `@model List<Drink>

<ul>
@foreach (var drink in Model)
{
    <li>
        @drink.Name
        @if (drink.Price < 3)
        {
            <strong>cheap!</strong>
        }
    </li>
}
</ul>`

const razor: Part = {
  title: { az: 'Razor: HTML-in içində `@`', en: 'Razor: an `@` inside HTML' },
  paragraphs: [
    {
      az: 'view faylının dili Razor-dur: adi HTML, içində C#. `@` “buradan C# başlayır” deməkdir. `@drink.Name` dəyəri yazır, `@foreach` və `@if` isə tanıdığın dövr və şərtdir, bloklarının içində yenə HTML durur.',
      en: 'the language of a view is Razor: normal HTML with C# in it. `@` means “C# starts here”. `@drink.Name` writes a value, and `@foreach` and `@if` are the loop and the condition you know, with HTML inside their blocks.',
    },
    {
      az: 'birinci sətir, `@model Drink`, view-un hansı tip gözlədiyini deyir. action-ın verdiyi obyekt isə `Model`-dir, böyük M ilə. hesab üçün mötərizə lazımdır: `@(Model.Price * 2)`. mötərizəsiz Razor `Model.Price`-da dayanır, qalanını mətn sayır.',
      en: 'the first line, `@model Drink`, says which type the view expects. the object that the action gave is `Model`, with a capital M. to calculate, use brackets: `@(Model.Price * 2)`. without them, Razor stops after `Model.Price` and takes the rest for text.',
    },
    {
      az: 'view-lar da layihə ilə birlikdə build olunur. deməli, olmayan property-ni səhifə açılanda yox, `dotnet build`-də görürsən.',
      en: 'the views are built together with the project. so you find out about a property that does not exist in `dotnet build`, not when somebody opens the page.',
    },
    {
      az: '`@` mətndəki `<` işarəsini `&lt;` kimi yazır, brauzer onu tag yox, mətn kimi göstərir. “DOM və BOM ilə iş” dərsindəki `textContent` kimi: yad adamın yazdığı HTML işə düşmür. bu qorumanı söndürən `Html.Raw(…)` var. başqasından gələn mətni ora vermə. (`@` bəzi Azərbaycan hərflərini də belə kodla yazır, brauzer onları düzgün göstərir.)',
      en: '`@` writes a `<` in the text as `&lt;`, and the browser shows it as text and not as a tag. like `textContent` in the lesson “DOM & BOM manipulation”: HTML typed by a stranger does not come alive. there is `Html.Raw(…)`, which switches this protection off. don’t give it text that came from somebody else. (`@` also writes some Azerbaijani letters as such codes, and the browser shows them correctly.)',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran view-u yoxlayır. içində nə tapdı?', en: 'kamran inspects a view. what is in it?' },
  choices: [
    {
      label: { az: 'dövr və şərt', en: 'a loop and a condition' },
      mood: 'smug',
      says: { az: 'bir `<li>` yazılıb, iki `<li>` çıxıb. maraqlıdır.', en: 'one `<li>` goes in, two come out. interesting.' },
      example: visit({ 'Views/Menu/Index.cshtml': listView }, { ...base, 'Controllers/MenuController.cs': controller(index) }, ['GET /menu'], 'GET /menu\n-> 200\n<ul>\n    <li>\n        tea\n            <strong>cheap!</strong>\n    </li>\n    <li>\n        cocoa\n    </li>\n</ul>'),
      meaning: {
        az: 'dövr hər içməli üçün bir `<li>` yazdı, `if` isə yalnız çayda işlədi. view-da belə göstərmə qaydaları olur, qiymətin özünü hesablamaq isə modelin işidir.',
        en: 'the loop wrote one `<li>` for every drink, and the `if` was only true for the tea. rules like this, about how to show things, belong in a view. working out the price itself is the job of the model.',
      },
      Picture: LoopToList,
    },
    {
      label: { az: 'hesab, mötərizəsiz və mötərizə ilə', en: 'maths, without brackets and with them' },
      mood: 'shocked',
      says: { az: '“2 * 2”? şahid hesablamaqdan imtina edir!', en: '“2 * 2”? the witness refuses to do the maths!' },
      example: view('@model Drink\n\n<p>two glasses: @Model.Price * 2</p>\n<p>two glasses: @(Model.Price * 2)</p>', ['GET /menu/details/1'], 'GET /menu/details/1\n-> 200\n<p>two glasses: 2 * 2</p>\n<p>two glasses: 4</p>'),
      meaning: {
        az: 'birinci sətirdə `* 2` adi mətn kimi qaldı. mötərizənin içi isə bütöv C# ifadəsidir, nəticə 4 oldu.',
        en: 'in the first line, `* 2` stayed as plain text. what stands in the brackets is one C# expression, and it became 4.',
      },
      Picture: WithBrackets,
    },
    {
      label: { az: 'adında tag olan içməli', en: 'a drink with a tag in its name' },
      mood: 'furious',
      says: { az: 'adını qalın yazdırmaq istəyib! keçmədi!', en: 'it wanted its name in bold! nice try!' },
      example: view(detailsView, ['GET /menu/details/3'], 'GET /menu/details/3\n-> 200\n<h1>&lt;b&gt;mint&lt;/b&gt;</h1>\n<p>price: 3</p>', '        new Drink { Id = 3, Name = "<b>mint</b>", Price = 3 },\n'),
      meaning: {
        az: 'ad `<b>mint</b>`-dir. HTML-ə `&lt;b&gt;` düşdü, brauzer onu ekranda olduğu kimi, `<b>mint</b>` yazısı kimi göstərir. qalın hərf olmadı, skript yazılsa, o da işləməzdi.',
        en: 'the name is `<b>mint</b>`. the HTML has `&lt;b&gt;`, and the browser shows it just as it was typed, as the text `<b>mint</b>`. nothing became bold, and a script in the name would not run either.',
      },
      Picture: NameAsText,
    },
    {
      label: { az: 'səhv yazılmış property', en: 'a misspelled property' },
      mood: 'calm',
      says: { az: '“Prise”? qapıdan içəri keçə bilmədi.', en: '“Prise”? it never made it through the door.' },
      example: view(detailsView.replace('Model.Price', 'Model.Prise'), ['GET /menu/details/1'], 'error CS1061: \'Drink\' does not contain a definition for \'Prise\' and no accessible extension method \'Prise\' accepting a first argument of type \'Drink\' could be found (are you missing a using directive or an assembly reference?)'),
      meaning: {
        az: 'server heç açılmadı: `dotnet build` view-dakı səhvi tapdı. `@model Drink` yazılıb deyə compiler `Prise`-in olmadığını bilir.',
        en: 'the server never opened: `dotnet build` found the mistake in the view. thanks to `@model Drink`, the compiler knows that there is no `Prise`.',
      },
      Picture: StoppedByBuild,
    },
  ],
}

// ---- part 4 ----

const layout = `<!DOCTYPE html>
<html lang="en">
<head>
    <title>@ViewData["Title"]</title>
</head>
<body>
    <header>404 tea house</header>
    <main>
        @RenderBody()
    </main>
</body>
</html>`
const viewStart = '@{\n    Layout = "_Layout";\n}'
const titled = '@model List<Drink>\n@{\n    ViewData["Title"] = "menu";\n}\n' + indexView.split('Drink>\n')[1]
const about = '@{\n    ViewData["Title"] = "about us";\n}\n\n<h1>about us</h1>\n<p>nobody can find us</p>'
const pageOfMenu = '<!DOCTYPE html>\n<html lang="en">\n<head>\n    <title>menu</title>\n</head>\n<body>\n    <header>404 tea house</header>\n    <main>\n<h1>menu</h1>\n<ul>\n    <li>tea: 2</li>\n    <li>cocoa: 4</li>\n</ul>\n    </main>\n</body>\n</html>'
const framed = { ...base, 'Controllers/MenuController.cs': controller(index), 'Controllers/HomeController.cs': homeController }
const inBrowser: Example = { language: 'html', code: pageOfMenu, showsPage: true }

const oneFrame: Part = {
  title: { az: 'layout: bütün səhifələrə bir çərçivə', en: 'the layout: one frame for all pages' },
  paragraphs: [
    {
      az: 'saytın başlığı, linkləri və `<head>`-i hər səhifədə eynidir. onları hər view-a köçürsən, bir link dəyişəndə hamısını gəzməli olarsan. ona görə ortaq hissə bir faylda durur: `Views/Shared/_Layout.cshtml`.',
      en: 'the header of a site, its links and its `<head>` are the same on every page. if you copy them into every view, you have to visit them all when one link changes. so the shared part stands in one file: `Views/Shared/_Layout.cshtml`.',
    },
    {
      az: 'layout-dakı `@RenderBody()` “səhifənin özü bura gəlir” deməkdir. `Views/_ViewStart.cshtml` hər view-dan əvvəl işləyir və hansı layout-un götürüləcəyini deyir. `@{ … }` isə heç nə yazmayan, yalnız C# işlədən blokdur.',
      en: '`@RenderBody()` in the layout means “the page itself goes here”. `Views/_ViewStart.cshtml` runs before every view and says which layout to take. and `@{ … }` is a block that writes nothing, it only runs C#.',
    },
    {
      az: 'view layout-a kiçik bir xəbər ötürə bilər, məsələn, başlığı. `ViewData` bunun üçün ortaq qutudur: view `ViewData["Title"]`-a yazır, layout oradan oxuyur. adını səhv yazsan, build xəbər vermir, yer boş qalır.',
      en: 'a view can pass a small message to the layout, for example the title. `ViewData` is a shared box for that: the view writes into `ViewData["Title"]`, and the layout reads it. if you misspell the name, the build says nothing, and the place stays empty.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo səhifələri çərçivəyə salır. nəyə baxırsan?', en: 'samo puts the pages into a frame. what do you want to see?' },
  choices: [
    {
      label: { az: 'layout-un özü', en: 'the layout itself' },
      mood: 'happy',
      says: { az: 'çərçivə birdir. şəkli sən seç, mən asaram.', en: 'one frame. you pick the picture, i hang it.' },
      example: visit({ 'Views/Shared/_Layout.cshtml': layout, 'Views/_ViewStart.cshtml': viewStart }, { ...framed, 'Views/Menu/Index.cshtml': titled }, ['GET /menu'], 'GET /menu\n-> 200\n' + pageOfMenu),
      meaning: {
        az: '`<main>`-in içi view-dan, ətrafı layout-dan gəldi. `ViewData["Title"]` da `<title>`-a düşdü.',
        en: 'what stands in `<main>` came from the view, everything around it from the layout. and `ViewData["Title"]` went into the `<title>`.',
      },
      Picture: MenuInFrame,
    },
    {
      label: { az: 'o biri səhifə', en: 'another page' },
      mood: 'calm',
      says: { az: 'eyni çərçivə, başqa şəkil. mən tərpənmədim.', en: 'same frame, other picture. i didn’t move.' },
      example: visit({ 'Views/Home/About.cshtml': about }, { ...framed, 'Views/Shared/_Layout.cshtml': layout, 'Views/_ViewStart.cshtml': viewStart }, ['GET /home/about'], 'GET /home/about\n-> 200\n<!DOCTYPE html>\n<html lang="en">\n<head>\n    <title>about us</title>\n</head>\n<body>\n    <header>404 tea house</header>\n    <main>\n<h1>about us</h1>\n<p>nobody can find us</p>\n    </main>\n</body>\n</html>'),
      meaning: {
        az: 'view-da nə `<html>` var, nə başlıq, onlar layout-dan gəldi. bu view-un modeli də yoxdur, `@model` ona görə yazılmayıb.',
        en: 'the view has no `<html>` and no header, those came from the layout. this view has no model either, so there is no `@model`.',
      },
      Picture: AboutInFrame,
    },
    {
      label: { az: '`_ViewStart` olmasa', en: 'without `_ViewStart`' },
      mood: 'sleepy',
      says: { az: 'çərçivə anbarda qaldı. heç kim demədi ki, as.', en: 'the frame is in the cellar. nobody told me to hang it.' },
      example: visit({ 'Views/Menu/Index.cshtml': titled }, { ...framed, 'Views/Shared/_Layout.cshtml': layout }, ['GET /menu'], 'GET /menu\n-> 200\n<h1>menu</h1>\n<ul>\n    <li>tea: 2</li>\n    <li>cocoa: 4</li>\n</ul>'),
      meaning: {
        az: '`_Layout.cshtml` faylı qovluqdadır, amma heç kim onu seçmədi. yalnız view-un öz HTML-i getdi: başlıqsız, `<head>`-siz.',
        en: 'the file `_Layout.cshtml` is in its folder, but nobody chose it. only the HTML of the view was sent: without a header, without a `<head>`.',
      },
      Picture: NoFrame,
    },
    {
      label: { az: 'brauzerdə', en: 'in the browser' },
      mood: 'smug',
      says: { az: 'bax, budur. “@” işarəsi görürsən? mən də görmürəm.', en: 'there it is. do you see an “@”? neither do i.' },
      example: inBrowser,
      meaning: {
        az: 'birinci misalın cavabını olduğu kimi bura qoyduq. brauzer Razor-dan heç nə bilmir, o yalnız hazır HTML alır.',
        en: 'we put the answer of the first example here just as it was. the browser knows nothing about Razor, it only gets finished HTML.',
      },
      Picture: MenuInFrame,
    },
  ],
}

// ---- part 5 ----

const newDrinkFile = `using System.ComponentModel.DataAnnotations;

public class NewDrink
{
    [Required]
    public string Name { get; set; } = "";
    [Range(1, 10)]
    public int Price { get; set; }
}`
const showForm = '    public IActionResult Add() =>\n        View(new NewDrink());'
const takeForm = `    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult Add(NewDrink input)
    {
        if (!ModelState.IsValid) return View(input);
        menu.Drinks.Add(new Drink
        {
            Id = menu.Drinks.Count + 1,
            Name = input.Name,
            Price = input.Price
        });
        return RedirectToAction("Index");
    }`
const addView = `@model NewDrink

<form asp-action="Add" method="post">
    <label asp-for="Name"></label>
    <input asp-for="Name">
    <span asp-validation-for="Name"></span>

    <label asp-for="Price"></label>
    <input asp-for="Price">
    <span asp-validation-for="Price"></span>

    <button>add</button>
</form>`
const imports = '@addTagHelper *, Microsoft.AspNetCore.Mvc.TagHelpers'
const formFiles = {
  ...base, 'Models/NewDrink.cs': newDrinkFile, 'Views/Menu/Index.cshtml': indexView, 'Views/_ViewImports.cshtml': imports,
}
const formController = { 'Controllers/MenuController.cs': controller([index, showForm, takeForm].join('\n\n')) }
// Shows only the action that takes the form.
const post = (requests: string[], prints: string, settings?: Parameters<typeof site>[4]) =>
  visit(formController, { ...formFiles, 'Views/Menu/Add.cshtml': addView }, requests, prints, { piece: takeForm, ...settings })

const theForm: Part = {
  title: { az: 'forma gedir və qayıdır', en: 'a form goes out and comes back' },
  paragraphs: [
    {
      az: 'formanın iki action-ı olur, adları eyni ola bilər. `GET` boş formanı göstərir, `[HttpPost]` yazılan isə göndərilən formanı alır. formanın `name=value` cütləri `NewDrink` obyektinin property-lərinə düşür: bu da model binding-dir.',
      en: 'a form has two actions, and they may share a name. the `GET` shows the empty form, and the one with `[HttpPost]` takes the form that was sent. the `name=value` pairs of the form go into the properties of a `NewDrink`: that is model binding too.',
    },
    {
      az: 'view-dakı `asp-for="Price"` tag helper-dir: serverdə işləyib `id`, `name`, `type` və dəyəri özü yazan attribute. onları `Views/_ViewImports.cshtml`-dəki `@addTagHelper` sətri işə salır.',
      en: '`asp-for="Price"` in the view is a tag helper: an attribute that runs on the server and writes the `id`, the `name`, the `type` and the value for you. the line `@addTagHelper` in `Views/_ViewImports.cshtml` switches them on.',
    },
    {
      az: 'etiketlərin (`[Required]`, `[Range]`) nəticəsi `ModelState`-dədir. burada 400 özü getmir: `if (!ModelState.IsValid) return View(input);` yazıb həmin formanı qaytarırsan. qonağın yazdıqları yerində qalır, `asp-validation-for` da səhvi yanında yazır.',
      en: 'the result of the attributes (`[Required]`, `[Range]`) is in `ModelState`. no 400 goes out by itself here: you write `if (!ModelState.IsValid) return View(input);` and give the same form back. what the guest typed is still there, and `asp-validation-for` writes the mistake next to it.',
    },
    {
      az: 'hər şey düzdürsə, view yox, `RedirectToAction("Index")` qaytar. brauzer yeni ünvana `GET` göndərir və qonaq F5 basanda forma ikinci dəfə göndərilmir.',
      en: 'when everything is fine, return `RedirectToAction("Index")` and not a view. the browser sends a `GET` to the new address, and when the guest presses F5, the form is not sent a second time.',
    },
    {
      az: '`asp-action` və `method="post"` olan formaya tag helper gizli bir token da yazır. ünvanı `action="…"` ilə özün yazsan, token yazılmır. `[ValidateAntiForgeryToken]` onu yoxlayır: başqa saytın sənin adından göndərdiyi forma keçmir. bu hücumun adı CSRF-dir, “web təhlükəsizliyinin əsasları: OWASP Top 10” dərsində qayıdacağıq.',
      en: 'into a form with `asp-action` and `method="post"`, the tag helper also writes a hidden token. if you type the address yourself with `action="…"`, there is no token. `[ValidateAntiForgeryToken]` checks it: a form that another site sends in your name does not get through. this attack is called CSRF, we come back to it in the lesson “web security essentials: OWASP Top 10”.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud menyuya içməli əlavə edir. formanı necə doldurub?', en: 'noxud adds a drink to the menu. what is in the form?' },
  choices: [
    {
      label: { az: 'hələ yeni açıb', en: 'nothing yet, it was just opened' },
      mood: 'happy',
      says: { az: 'mən iki söz yazdım, forma özü böyüdü!', en: 'i wrote two words, and the form grew by itself!' },
      example: visit({ 'Views/Menu/Add.cshtml': addView }, { ...formFiles, ...formController }, ['GET /menu/add'], 'GET /menu/add\n-> 200\n<form method="post" action="/Menu/Add">\n    <label for="Name">Name</label>\n    <input type="text" id="Name" name="Name" value="">\n    <span class="field-validation-valid"></span>\n    <label for="Price">Price</label>\n    <input type="number" id="Price" name="Price" value="0">\n    <span class="field-validation-valid"></span>\n    <button>add</button>\n<input name="__RequestVerificationToken" type="hidden" value="CfDJ8…" /></form>'),
      meaning: {
        az: 'bizim `asp-…` sözləri cavabda yoxdur, yerində `name`, `type="number"` və dəyər var. axırdakı gizli xana token-dir, hər dəfə başqadır, onu qısaltmışıq. skriptlər üçün yazılan `data-val-…` qeydlərini və bir gizli xananı da (`__Invariant`) çıxarmışıq.',
        en: 'our `asp-…` words are not in the answer, there is a `name`, a `type="number"` and a value in their place. the hidden field at the end is the token, it is another one every time, and we shortened it. we also took out the `data-val-…` notes, which are for scripts, and one more hidden field (`__Invariant`).',
      },
      Picture: EmptyForm,
    },
    {
      label: { az: 'adı yoxdur, qiyməti 50-dir', en: 'no name, price 50' },
      mood: 'furious',
      says: { az: 'adı sürprizdir! qiyməti də! niyə qaytarırsınız?!', en: 'the name is a surprise! so is the price! why send it back?!' },
      example: post(['POST /menu/add\nName=&Price=50'], 'POST /menu/add\nName=&Price=50\n-> 200\n<form method="post" action="/Menu/Add">\n    <label for="Name">Name</label>\n    <input type="text" class="input-validation-error" id="Name" name="Name" value="">\n    <span class="field-validation-error">The Name field is required.</span>\n    <label for="Price">Price</label>\n    <input type="number" class="input-validation-error" id="Price" name="Price" value="50">\n    <span class="field-validation-error">The field Price must be between 1 and 10.</span>\n    <button>add</button>\n<input name="__RequestVerificationToken" type="hidden" value="CfDJ8…" /></form>'),
      meaning: {
        az: 'action `View(input)` qaytardı: həmin forma, içində `50` və iki səhvin izahı. status kodu 200-dür, menyuya heç nə yazılmadı.',
        en: 'the action returned `View(input)`: the same form, with the `50` still in it and a sentence for each mistake. the status code is 200, and nothing was added to the menu.',
      },
      Picture: FormComesBack,
    },
    {
      label: { az: 'tort, qiyməti 3', en: 'a cake, price 3' },
      mood: 'smug',
      says: { az: 'qəbul olundu! menyuya bax, birinci sıraya!', en: 'accepted! look at the menu! make it the first line!' },
      example: post(['POST /menu/add\nName=cake&Price=3', 'GET /menu'], 'POST /menu/add\nName=cake&Price=3\n-> 302\nLocation: /Menu\nGET /menu\n-> 200\n<h1>menu</h1>\n<ul>\n    <li>tea: 2</li>\n    <li>cocoa: 4</li>\n    <li>cake: 3</li>\n</ul>'),
      meaning: {
        az: '302 “ora keç” deməkdir, ünvan `Location`-dadır. brauzer ora özü gedir. siyahı serverin yaddaşındadır, server bağlananda itəcək: həqiqi saytda `Menu` yerinə `DbContext` durur.',
        en: 'a 302 means “go there”, and the address is in `Location`. a browser goes there by itself. the list is in the memory of the server and is gone when it closes: a real site has a `DbContext` in the place of `Menu`.',
      },
      Picture: FormAccepted,
    },
    {
      label: { az: 'forma başqa saytdan gəlib', en: 'the form came from another site' },
      mood: 'shocked',
      says: { az: 'bunu mən göndərməmişəm! imzam yoxdur orada!', en: 'i didn’t send this! my stamp isn’t on it!' },
      example: post(['POST /menu/add\nName=cake&Price=3'], 'POST /menu/add\nName=cake&Price=3\n-> 400', { withoutToken: true }),
      meaning: {
        az: 'sahələr düzdür, token yoxdur: 400. action heç işləmədi. başqa sayt bizim formanı oxuya bilmir, ona görə token-i də bilmir.',
        en: 'the fields are fine, but there is no token: a 400. the action never ran. the other site can’t read our form, so it does not know the token.',
      },
      Picture: ForeignForm,
    },
  ],
}

// ---- questions ----

const catProgram = programFile.replace('builder.Services.AddSingleton<Menu>();\n', '')
const cats = (name: string, view: string, prints: string) =>
  site({ 'Views/Cats/Index.cshtml': view }, {
    'Program.cs': catProgram,
    'Models/Cat.cs': 'public class Cat\n{\n    public string Name { get; set; } = "";\n    public int Age { get; set; }\n}',
    'Controllers/CatsController.cs': `using Microsoft.AspNetCore.Mvc;\n\npublic class CatsController : Controller\n{\n    public IActionResult Index() =>\n        View(new Cat { Name = "${name}", Age = 3 });\n}`,
  }, ['GET /cats'], prints)

const quiz: Question[] = [
  {
    kind: 'choice', id: 'red-prices', idea: 'roles',
    question: { az: 'qiymətlər səhifədə qalın hərflə görünməlidir. hansı fayla toxunursan?', en: 'the prices should be bold on the page. which file do you change?' },
    options: [
      { az: 'view: `Views/Shop/Index.cshtml`', en: 'the view: `Views/Shop/Index.cshtml`' },
      { az: 'model: `Models/Product.cs`', en: 'the model: `Models/Product.cs`' },
      { az: 'controller: `ShopController.cs`', en: 'the controller: `ShopController.cs`' },
      { az: 'qayda: `Program.cs`', en: 'the rule: `Program.cs`' },
    ],
    explanation: {
      az: 'görünüş view-un işidir. məlumat və onu götürən kod dəyişmir.',
      en: 'how things look is the job of the view. the data and the code that gets it stay the same.',
    },
  },
  {
    kind: 'choice', id: 'which-file', idea: 'roles',
    question: { az: 'bu action hansı view faylını axtarır?', en: 'which view file does this action look for?' },
    example: { language: 'csharp', code: 'public class CatsController : Controller\n{\n    public IActionResult Toys() => View();\n}' },
    options: [same('`Views/Cats/Toys.cshtml`'), same('`Views/Toys/Cats.cshtml`'), same('`Views/Cats/View.cshtml`'), same('`Controllers/Cats/Toys.cshtml`')],
    explanation: {
      az: 'qovluq controller-in adıdır (`Controller` sözü olmadan), fayl isə action-ın adı.',
      en: 'the folder is the name of the controller (without the word `Controller`), and the file is the name of the action.',
    },
  },
  {
    kind: 'choice', id: 'address-of-action', idea: 'address',
    question: { az: 'layihədə adi `{controller=Home}/{action=Index}/{id?}` qaydası var. bu action-ı hansı ünvan açır?', en: 'the project has the usual rule `{controller=Home}/{action=Index}/{id?}`. which address opens this action?' },
    example: { language: 'csharp', code: 'public class BooksController : Controller\n{\n    public IActionResult Read(int id) => …\n}' },
    options: [same('`/books/read/7`'), same('`/read/books/7`'), same('`/books/7`'), same('`/bookscontroller/read/7`')],
    explanation: {
      az: 'sıra belədir: controller, action, id. `/books/7`-də isə `7` action adı sayılar, belə action yoxdur.',
      en: 'the order is controller, action, id. in `/books/7`, the `7` would be taken for the name of an action, and there is none.',
    },
  },
  {
    kind: 'choice', id: 'cat-birthday', idea: 'razor',
    question: { az: '`Age` 3-dür. səhifədə nə görünür?', en: '`Age` is 3. what does the page show?' },
    example: cats('Mia', '@model Cat\n\n<p>next year: @Model.Age + 1</p>', 'GET /cats\n-> 200\n<p>next year: 3 + 1</p>'),
    options: [same('`next year: 3 + 1`'), same('`next year: 4`'), same('`next year: 31`'), same('`next year: @Model.Age + 1`')],
    explanation: {
      az: 'mötərizə yoxdur, ona görə Razor `Model.Age`-də dayandı. 4 üçün `@(Model.Age + 1)` yazılır.',
      en: 'there are no brackets, so Razor stopped after `Model.Age`. to get a 4, write `@(Model.Age + 1)`.',
    },
  },
  {
    kind: 'choice', id: 'name-with-tag', idea: 'razor',
    question: { az: 'kimsə pişiyinin adını `<h1>Mia</h1>` yazıb. bu view brauzerdə nə göstərir?', en: 'somebody typed `<h1>Mia</h1>` as the name of their cat. what does this view show in the browser?' },
    example: cats('<h1>Mia</h1>', '@model Cat\n\n<p>@Model.Name</p>', 'GET /cats\n-> 200\n<p>&lt;h1&gt;Mia&lt;/h1&gt;</p>'),
    options: [
      { az: '`<h1>Mia</h1>` yazısını, işarələri ilə', en: 'the text `<h1>Mia</h1>`, signs and all' },
      { az: '`Mia` sözünü, böyük başlıq kimi', en: 'the word `Mia`, as a big heading' },
      { az: '`Mia` sözünü, tag-lar silinib', en: 'the word `Mia`, with the tags removed' },
      { az: 'heç nə, build xəta verir', en: 'nothing, the build gives an error' },
    ],
    explanation: {
      az: '`@` heç nəyi silmir, `<` işarəsini `&lt;` kimi yazır. brauzer onu tag kimi oxumur.',
      en: '`@` removes nothing, it writes the `<` as `&lt;`. the browser does not read that as a tag.',
    },
  },
  {
    kind: 'choice', id: 'new-link', idea: 'layout',
    question: { az: 'saytın 30 səhifəsi var. hamısının başlığına bir link lazımdır. nə edirsən?', en: 'a site has 30 pages. all of them need one more link in the header. what do you do?' },
    options: [
      { az: '`_Layout.cshtml`-ə yazıram', en: 'i write it into `_Layout.cshtml`' },
      { az: '`_ViewStart.cshtml`-ə yazıram', en: 'i write it into `_ViewStart.cshtml`' },
      { az: 'hər view-a bir-bir yazıram', en: 'i write it into every view, one by one' },
      { az: 'hər controller-də `ViewData`-ya yazıram', en: 'i put it into `ViewData` in every controller' },
    ],
    explanation: {
      az: 'başlıq çərçivədədir, çərçivə isə bir fayldır. `_ViewStart` yalnız hansı layout-un götürüləcəyini deyir.',
      en: 'the header belongs to the frame, and the frame is one file. `_ViewStart` only says which layout to take.',
    },
  },
  {
    kind: 'choice', id: 'bad-form', idea: 'form',
    question: { az: 'qonaq formada bir xananı boş qoydu. o biri xanalar itməsin, səhv də görünsün. action nə qaytarmalıdır?', en: 'a guest left one field empty. the other fields should not get lost, and the mistake should be visible. what does the action return?' },
    options: [same('`View(input)`'), same('`RedirectToAction("Index")`'), same('`NotFound()`'), same('`View(new Order())`')],
    explanation: {
      az: '`input`-da qonağın yazdıqları var, səhvlər də `ModelState`-dədir. `new Order()` isə boş forma verər.',
      en: '`input` holds what the guest typed, and the mistakes are in `ModelState`. `new Order()` would give an empty form.',
    },
  },
  {
    kind: 'choice', id: 'why-redirect', idea: 'form',
    question: { az: 'sifariş saxlanıldı. niyə `View` yox, `RedirectToAction` qaytarırıq?', en: 'the order is saved. why do we return `RedirectToAction` and not a `View`?' },
    options: [
      { az: 'F5 onu təkrar göndərməsin deyə', en: 'so that F5 does not send the order again' },
      { az: 'view fayllarını tapmaq üçün', en: 'so that the files of the views are found' },
      { az: '`ModelState` boşalsın deyə', en: 'so that `ModelState` becomes empty' },
      { az: 'token yoxlanılsın deyə', en: 'so that the token is checked' },
    ],
    explanation: {
      az: 'redirect-dən sonra brauzerin axırıncı sorğusu `GET` olur, səhifəni təzələmək təhlükəsizdir.',
      en: 'after a redirect, the last request of the browser is a `GET`, and it is safe to reload the page.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-controller', idea: 'roles',
    question: { az: 'MVC-də controller nə edir?', en: 'what does the controller do in MVC?' },
    options: [
      { az: 'sorğunu alır, məlumatı view-a verir', en: 'it takes the request and gives data to a view' },
      { az: 'səhifənin HTML-ini özündə saxlayır', en: 'it holds the HTML of the page' },
      { az: 'brauzerdə düymələrə basılmasını izləyir', en: 'it watches for clicks in the browser' },
    ],
    explanation: { az: 'HTML view-dadır. controller də serverdə işləyir, brauzerdə yox.', en: 'the HTML is in the view. and a controller runs on the server, not in the browser.' },
  },
  {
    kind: 'choice', id: 'k-razor-where', idea: 'razor',
    question: { az: 'view-dakı `@foreach` harada işləyir?', en: 'where does the `@foreach` of a view run?' },
    options: [
      { az: 'serverdə, HTML göndərilməmişdən əvvəl', en: 'on the server, before the HTML is sent' },
      { az: 'brauzerdə, səhifə açılandan sonra', en: 'in the browser, after the page has opened' },
      { az: 'database-də, siyahı oxunanda', en: 'in the database, while the list is read' },
    ],
    explanation: { az: 'brauzer hazır HTML alır, orada `@` qalmır.', en: 'the browser gets finished HTML, without any `@`.' },
  },
  {
    kind: 'choice', id: 'k-layout', idea: 'layout',
    question: { az: '`@RenderBody()` nəyi göstərir?', en: 'what does `@RenderBody()` stand for?' },
    options: [
      { az: 'səhifənin öz məzmununun yerini', en: 'the place where the page itself goes' },
      { az: 'sorğunun body-sini', en: 'the body of the request' },
      { az: 'layout-un `<head>` hissəsini', en: 'the `<head>` of the layout' },
    ],
    explanation: { az: 'layout çərçivədir, içindəkini view verir.', en: 'the layout is the frame, and the view gives what goes inside.' },
  },
  {
    kind: 'choice', id: 'k-token', idea: 'form',
    question: { az: 'formadakı gizli token nə üçündür?', en: 'what is the hidden token in a form for?' },
    options: [
      { az: 'formanın bizim səhifədən gəldiyini bilmək üçün', en: 'to know that the form came from our own page' },
      { az: 'xanaların boş olmadığını yoxlamaq üçün', en: 'to check that no field is empty' },
      { az: 'formanı daha tez göndərmək üçün', en: 'to send the form faster' },
    ],
    explanation: { az: 'xanaları `[Required]` kimi etiketlər yoxlayır.', en: 'the fields are checked by attributes like `[Required]`.' },
  },
]

// ---- mistakes ----

const todayProgram = { ...program, 'Models/Drink.cs': drinkFile, 'Models/Menu.cs': menuFile() }
const today = (action: string, requests: string[], prints: string) =>
  visit({ 'Controllers/MenuController.cs': controller(action) }, { ...todayProgram, 'Views/Menu/Today.cshtml': '@model string\n\n<p>today: @Model</p>' }, requests, prints, { development: true, short: true, piece: action })
const byName = '    public IActionResult Today()\n    {\n        string name = menu.Drinks[1].Name;\n        return View(name);\n    }'
const smallForm = '@model NewDrink\n\n<form asp-action="Add" method="post">\n    <input asp-for="Name">\n</form>'
const small = (imported: boolean, prints: string) =>
  visit({ 'Views/Menu/Add.cshtml': smallForm }, { ...base, 'Models/NewDrink.cs': newDrinkFile, 'Controllers/MenuController.cs': controller(showForm), ...(imported ? { 'Views/_ViewImports.cshtml': imports } : {}) }, ['GET /menu/add'], prints)
const wrongType = (type: string, body: string, prints: string) =>
  visit({ 'Views/Menu/Index.cshtml': `@model ${type}\n\n${body}` }, { ...base, 'Controllers/MenuController.cs': controller(index) }, ['GET /menu'], prints, { development: true, short: true })

// Without the name of the file above it, so that every line can be a button.
const gameView = (text: string, requests: string[], prints: string) => view(text, requests, prints, '', { piece: text })

export const lesson: Lesson = {
  mainIdea: {
    az: 'controller sorğunu alır, model məlumatı saxlayır, view isə bu məlumatdan HTML düzəldir. brauzer yalnız hazır səhifəni görür.',
    en: 'the controller takes the request, the model holds the data, and the view turns that data into HTML. the browser only sees the finished page.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'samo', right: 'xezri' },
    Props: FortyPagesProps,
    shots: [
      { seconds: 2, speaker: 'noxud', text: { az: 'qırx səhifəyə çayın qiymətini yazdım!', en: 'i wrote the price of tea on forty pages!' }, moods: { noxud: 'smug', samo: 'calm', xezri: 'calm' } },
      { seconds: 1.8, speaker: 'xezri', text: { az: 'çay bahalaşdı. indi üçdür.', en: 'tea went up. it’s three now.' }, moods: { xezri: 'happy', noxud: 'shocked', samo: 'sleepy' } },
      { seconds: 1.4, moods: { noxud: 'crying', xezri: 'smug', samo: 'shocked' } },
      { seconds: 2.4, speaker: 'samo', text: { az: 'bir qəlib düzəlt. qiymət öz yerində dursun.', en: 'make one template. keep the price elsewhere.' }, moods: { samo: 'calm', noxud: 'calm', xezri: 'calm' } },
      { seconds: 2.4, speaker: 'xezri', text: { az: 'qəlibdə hərf səhvi var. qırx dənə!', en: 'there’s a typo in the template. forty of them!' }, moods: { xezri: 'happy', noxud: 'furious', samo: 'sleepy' } },
    ],
  },
  parts: [threeRoles, theAddress, razor, oneFrame, theForm],
  mistakes: [
    {
      title: { az: 'view bir tip gözləyir, action başqasını verir', en: 'the view expects one type, the action gives another' },
      wrong: wrongType('Drink', '<h1>@Model.Name</h1>', 'GET /menu\n-> 500 System.InvalidOperationException: The model item passed into the ViewDataDictionary is of type \'System.Collections.Generic.List`1[Drink]\', but this ViewDataDictionary instance requires a model item of type \'Drink\'.'),
      right: wrongType('List<Drink>', '<h1>@Model.Count drinks</h1>', 'GET /menu\n-> 200 <h1>2 drinks</h1>'),
      why: {
        az: 'action `View(menu.Drinks)` ilə siyahı verir, view isə bir `Drink` gözləyir. bunu build tutmur, səhifə açılanda çıxır. `@model` action-ın verdiyi tiplə eyni olmalıdır.',
        en: 'the action gives a list with `View(menu.Drinks)`, and the view expects one `Drink`. the build does not catch this, you see it when the page opens. `@model` has to name the type that the action gives.',
      },
    },
    {
      title: { az: 'view-a birbaşa mətn vermək', en: 'giving a plain text to the view' },
      wrong: today(byName, ['GET /menu/today'], 'GET /menu/today\n-> 500 System.InvalidOperationException: The view \'cocoa\' was not found. The following locations were searched:'),
      right: today(byName.replace('View(name)', 'View("Today", name)'), ['GET /menu/today'], 'GET /menu/today\n-> 200 <p>today: cocoa</p>'),
      why: {
        az: '`View(…)` tək bir `string` alanda onu view-un adı sayır və `cocoa.cshtml` axtarır. model mətndirsə, əvvəl view-un adını, sonra modeli yaz.',
        en: 'when `View(…)` gets a single `string`, it takes it for the name of a view and looks for `cocoa.cshtml`. if your model is a text, write the name of the view first and then the model.',
      },
    },
    {
      title: { az: '`@addTagHelper` sətrini unutmaq', en: 'forgetting the line `@addTagHelper`' },
      wrong: small(false, 'GET /menu/add\n-> 200\n<form asp-action="Add" method="post">\n    <input asp-for="Name">\n</form>'),
      right: small(true, 'GET /menu/add\n-> 200\n<form method="post" action="/Menu/Add">\n    <input type="text" id="Name" name="Name" value="">\n<input name="__RequestVerificationToken" type="hidden" value="CfDJ8…" /></form>'),
      why: {
        az: 'xəta yoxdur, amma `asp-for` olduğu kimi brauzerə getdi: xananın `name`-i yoxdur, deməli, göndərilməyəcək. `dotnet new mvc` bu sətri `Views/_ViewImports.cshtml`-ə özü yazır.',
        en: 'there is no error, but `asp-for` went to the browser just as it is: the field has no `name`, so it will not be sent. `dotnet new mvc` writes this line into `Views/_ViewImports.cshtml` for you.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'model: məlumat. view: HTML qəlibi. controller: ikisinin arası', en: 'model: the data. view: the HTML template. controller: between the two' },
      { az: '`MenuController.Index` → `Views/Menu/Index.cshtml`', en: '`MenuController.Index` → `Views/Menu/Index.cshtml`' },
      { az: 'ünvan: `/controller/action/id`, yazılmasa `Home` və `Index`', en: 'the address: `/controller/action/id`, and `Home` and `Index` when nothing is written' },
      { az: '`@` C#-ı başladır, hesab üçün `@( … )`, `<` işarəsi mətn kimi çıxır', en: '`@` starts C#, use `@( … )` to calculate, and a `<` comes out as text' },
      { az: 'ortaq çərçivə `_Layout.cshtml`-dədir, səhifə `@RenderBody()`-yə düşür', en: 'the shared frame is `_Layout.cshtml`, the page goes into `@RenderBody()`' },
      { az: 'forma: səhv varsa `View(input)`, düzdürsə `RedirectToAction`', en: 'a form: `View(input)` when something is wrong, `RedirectToAction` when it is fine' },
      { az: '`POST` action-a `[ValidateAntiForgeryToken]` yaz', en: 'put `[ValidateAntiForgeryToken]` on the `POST` action' },
    ],
  },
  game: {
    kind: 'bug',
    task: { az: 'xəta yoxdur, səhifə açılır, amma qiymətin yerində ədəd yox, bir söz görünür. hansı sətirdədir?', en: 'there is no error and the page opens, but where the price should be, there is a word and no number. which line is it?' },
    example: gameView('@model Drink\n<h1>@Model.Name</h1>\n@if (Model.Price < 3)\n{\n    <strong>cheap!</strong>\n}\n<p>price: Model.Price</p>\n<p>number: @Model.Id</p>', ['GET /menu/details/1'], 'GET /menu/details/1\n-> 200\n<h1>tea</h1>\n    <strong>cheap!</strong>\n<p>price: Model.Price</p>\n<p>number: 1</p>'),
    bugLine: 7,
    explanation: {
      az: '`@` yoxdur, ona görə Razor `Model.Price` sözünü adi mətn saydı. `@if`-in mötərizəsində isə `@` lazım deyil: orada onsuz da C#-dır.',
      en: 'there is no `@`, so Razor took `Model.Price` for plain text. inside the brackets of the `@if` you need no `@`: that is C# already.',
    },
    fixed: gameView('@model Drink\n<h1>@Model.Name</h1>\n@if (Model.Price < 3)\n{\n    <strong>cheap!</strong>\n}\n<p>price: @Model.Price</p>\n<p>number: @Model.Id</p>', ['GET /menu/details/1'], 'GET /menu/details/1\n-> 200\n<h1>tea</h1>\n    <strong>cheap!</strong>\n<p>price: 2</p>\n<p>number: 1</p>'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: overview of ASP.NET Core MVC', url: 'https://learn.microsoft.com/en-us/aspnet/core/mvc/overview?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: routing to controller actions', url: 'https://learn.microsoft.com/en-us/aspnet/core/mvc/controllers/routing?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: Razor syntax', url: 'https://learn.microsoft.com/en-us/aspnet/core/mvc/views/razor?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: layout', url: 'https://learn.microsoft.com/en-us/aspnet/core/mvc/views/layout?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: tag helpers in forms', url: 'https://learn.microsoft.com/en-us/aspnet/core/mvc/views/working-with-forms?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: prevent CSRF attacks', url: 'https://learn.microsoft.com/en-us/aspnet/core/security/anti-request-forgery?view=aspnetcore-10.0' },
  ],
}
