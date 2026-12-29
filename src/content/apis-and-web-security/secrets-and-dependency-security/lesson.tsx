import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import { program } from '../../aspnet-core-fundamentals/teaHouseServer'
import { apiOn } from '../apiHouse'
import {
  BothWork, BuildWarns, DoormatProps, Early, FirstCommit, Found, FromServer, InDevelopment, InProduction, IntoDrawer, Late, Locked, LooksClean,
  OldIsDead, OnlyDeleted, OnlyDirect, PlainFile, StillThere, Transitive, Updated,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

const run = apiOn(4105)

// ---- part 1: a small Git folder. `made-up-key-not-real` is what it says: no key of anything ----

const gitFolder = `git init -q
git config user.name lale
git config user.email lale@404.example
printf 'string key = "made-up-key-not-real";\\n' > Tea.cs
`
const firstCommit = 'git add Tea.cs\ngit commit -m "ask the tea service"\n'
const secondCommit = 'git commit -a -m "take the key out"\n'
const newLine = "printf 'string key = ReadKey();\\n' > Tea.cs\n"
const git = (setup: string, code: string, prints: string): Example => ({ language: 'bash', setup: gitFolder + setup, code, prints })

const inHistory: Part = {
  title: { az: 'Git heç nəyi unutmur', en: 'Git does not forget' },
  paragraphs: [
    {
      az: 'secret proqramın bildiyi, başqalarının bilməməli olduğu mətndir: API key, bazanın parolu, token-i imzalayan açar. bu dərsdəki `made-up-key-not-real` əsl açar deyil, uydurmadır.',
      en: 'a secret is a text that your program knows and other people must not know: an API key, the password of a database, the key that signs tokens. the `made-up-key-not-real` in this lesson is not a real key, we made it up.',
    },
    {
      az: 'secret-i koda yazsan, o, Git-ə düşür və repository-ni görən hər kəs onu oxuya bilir. sətri sonra silmək kömək etmir: Git köhnə commit-ləri də saxlayır (“Git-ə giriş və əsas əmrlər” dərsi).',
      en: 'if you write a secret into the code, it lands in Git, and whoever can see the repository can read it. deleting the line later does not help: Git keeps the old commits too (the lesson “introduction to Git & basic commands”).',
    },
    {
      az: '`git show HEAD~1:Tea.cs` faylın bir commit əvvəlki halını göstərir: `HEAD` indiki commit-dir, `~1` “bir addım geri” deməkdir.',
      en: '`git show HEAD~1:Tea.cs` shows a file as it was one commit ago: `HEAD` is the current commit, and `~1` means “one step back”.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran açarı gizlədib. harada axtaraq?', en: 'kamran hid a key. where do we search?' },
  choices: [
    {
      label: { az: 'birinci commit', en: 'the first commit' },
      mood: 'smug',
      says: { az: 'açarı kodda gizlətdim. heç kim baxmaz.', en: 'i hid the key in the code. nobody will look.' },
      example: git('', 'cat Tea.cs\ngit add Tea.cs\ngit commit -m "ask the tea service"', 'string key = "made-up-key-not-real";\n[master (root-commit) 8271425] ask the tea service\n 1 file changed, 1 insertion(+)\n create mode 100644 Tea.cs'),
      meaning: {
        az: 'açar indi repository-nin bir hissəsidir. `git push` onu başqa kompüterlərə də aparacaq.',
        en: 'the key is a part of the repository now. a `git push` will carry it to other computers as well.',
      },
      Picture: FirstCommit,
    },
    {
      label: { az: 'sətri dəyişib yenə commit', en: 'change the line, commit again' },
      mood: 'calm',
      says: { az: 'izi sildim. iş bağlandı.', en: 'i wiped away the trace. case closed.' },
      example: git(firstCommit + newLine, 'git commit -a -m "take the key out"\ncat Tea.cs', '[master bae9fc6] take the key out\n 1 file changed, 1 insertion(+), 1 deletion(-)\nstring key = ReadKey();'),
      meaning: {
        az: 'faylda açar yoxdur. ona görə çoxları burada rahatlaşır. (`-a` dəyişmiş faylları özü əlavə edir. `ReadKey()` nümunə üçün uydurma metoddur, bu fayl build olunmur.)',
        en: 'the key is not in the file any more. this is where many people relax. (`-a` adds the changed files by itself. `ReadKey()` is an invented method for this example, the file is not built.)',
      },
      Picture: LooksClean,
    },
    {
      label: { az: 'tarixçə', en: 'the history' },
      mood: 'shocked',
      says: { az: 'açar buradadır! cinayət yerində qalıb!', en: 'here it is! still at the scene of the crime!' },
      example: git(firstCommit + newLine + secondCommit, 'git log --oneline\ngit show HEAD~1:Tea.cs', 'bae9fc6 take the key out\n8271425 ask the tea service\nstring key = "made-up-key-not-real";'),
      meaning: {
        az: 'köhnə commit açarı olduğu kimi saxlayıb. repository bir dəfə paylaşılıbsa, açarı oğurlanmış say. nə edəcəyini 4-cü hissədə görəcəyik.',
        en: 'the old commit kept the key as it was. once the repository was shared, treat the key as stolen. part 4 shows what to do then.',
      },
      Picture: StillThere,
    },
  ],
}

// ---- parts 2 and 3: a real project in a terminal ----

const project = (code: string) => `export DOTNET_NOLOGO=1 DOTNET_CLI_TELEMETRY_OPTOUT=1 DOTNET_GENERATE_ASPNET_CERTIFICATE=false
cat > TeaHouse.csproj <<'END'
<Project Sdk="Microsoft.NET.Sdk.Web">
  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
  </PropertyGroup>
</Project>
END
cat > Program.cs <<'END'
${code}
END
dotnet build
`
const looksForKey = `var builder = WebApplication.CreateBuilder(args);
string? key = builder.Configuration["TeaService:Key"];
Console.WriteLine(key == null ? "no key" : "key found");`
const drawer = `dotnet user-secrets init --id tea-house
dotnet user-secrets set "TeaService:Key" "made-up-key-not-real"
`
const terminal = (setup: string, code: string, prints: string): Example => ({ language: 'bash', setup, code, prints })

const secretManager: Part = {
  title: { az: 'öz kompüterində: user-secrets', en: 'on your own computer: user-secrets' },
  paragraphs: [
    {
      az: '“konfiqurasiya və options” dərsində gördük ki, ayarı `builder.Configuration["TeaService:Key"]` ilə oxuyuruq, haradan gəldiyi isə kodda yazılmır. secret üçün lazım olan elə budur: kod açarın adını bilir, özünü yox.',
      en: 'in the lesson “configuration and options” we read a setting with `builder.Configuration["TeaService:Key"]`, and the code did not say where it comes from. that is just what a secret needs: the code knows the name of the key, not the key.',
    },
    {
      az: '`dotnet user-secrets` dəyəri layihə qovluğundan kənarda, `secrets.json` faylında saxlayır. ona görə o, təsadüfən commit olunmur. layihənin `.csproj` faylında yalnız `UserSecretsId`, yəni həmin yerin adı qalır.',
      en: '`dotnet user-secrets` keeps the value in a file called `secrets.json`, outside the folder of the project. so it is not committed by accident. only the `UserSecretsId`, the name of that place, stays in the `.csproj` file of the project.',
    },
    {
      az: 'iki sərhədi var. fayl şifrələnmir, və `CreateBuilder` onu yalnız `Development` mühitində oxuyur. bu alət öz kompüterin üçündür, server üçün yox. ora test açarı qoy, `Production` açarını yox.',
      en: 'it has two limits. the file is not encrypted, and `CreateBuilder` reads it only in the environment `Development`. this tool is for your own computer, not for a server. put a test key there, not the key of `Production`.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz un xidmətinin açarını siyirməyə qoyur. sonra nə baş verir?', en: 'nərgiz puts the key of the flour service into a drawer. what happens next?' },
  choices: [
    {
      label: { az: 'siyirməyə qoy', en: 'put it into the drawer' },
      mood: 'calm',
      says: { az: 'açar reseptin içində yox, siyirmədə olur.', en: 'a key belongs in a drawer, not in the recipe.' },
      example: terminal(project(looksForKey), drawer + 'dotnet user-secrets list', 'Set UserSecretsId to \'tea-house\' for MSBuild project \'/home/lale/tea-house/TeaHouse.csproj\'.\nSuccessfully saved TeaService:Key to the secret store.\nTeaService:Key = made-up-key-not-real'),
      meaning: {
        az: '`init` layihəyə ad verir, `set` dəyəri yazır, `list` hamısını göstərir. `list`-i ekranını başqaları görəndə işlətmə. `set`-dəki dəyər terminalın tarixçəsində də qalır. (`--id` yazmasan, `init` təsadüfi ad yaradır.)',
        en: '`init` gives the project a name, `set` writes a value, and `list` shows all of them. don’t use `list` while others see your screen. the value after `set` also stays in the history of the terminal. (without `--id`, `init` makes up a random name.)',
      },
      Picture: IntoDrawer,
    },
    {
      label: same('`Development`'),
      mood: 'happy',
      says: { az: 'siyirmə açıldı, un sifariş oluna bilər.', en: 'the drawer is open, we can order flour.' },
      example: terminal(project(looksForKey) + drawer, 'cat Program.cs\nASPNETCORE_ENVIRONMENT=Development dotnet run', 'var builder = WebApplication.CreateBuilder(args);\nstring? key = builder.Configuration["TeaService:Key"];\nConsole.WriteLine(key == null ? "no key" : "key found");\nkey found'),
      meaning: {
        az: 'kodda açar yoxdur, amma proqram onu tapdı. özünü çap etmirik, yalnız “var” deyirik. (`dotnet new` ilə yaranan layihədə `Development`-i adətən `launchSettings.json` qoyur. burada onu əmrin qarşısına yazdıq, bu yazılış macOS və Linux üçündür.)',
        en: 'there is no key in the code, but the program found it. we don’t print the key, we only say that it is there. (in a project made with `dotnet new`, `launchSettings.json` usually sets `Development`. here we wrote it in front of the command, which works on macOS and Linux.)',
      },
      Picture: InDevelopment,
    },
    {
      label: same('`Production`'),
      mood: 'furious',
      says: { az: 'serverdə mənim siyirməm yoxdur axı!', en: 'but the server does not have my drawer!' },
      example: terminal(project(looksForKey) + drawer, 'ASPNETCORE_ENVIRONMENT=Production dotnet run', 'no key'),
      meaning: {
        az: 'eyni kompüter, eyni kod, amma `Production`-da user-secrets oxunmur. serverə açarı başqa yolla vermək lazımdır, növbəti hissə bunun haqqındadır.',
        en: 'the same computer and the same code, but user-secrets are not read in `Production`. a server has to get the key in another way, and that is the next part.',
      },
      Picture: InProduction,
    },
    {
      label: { az: 'faylın içi', en: 'inside the file' },
      mood: 'shocked',
      says: { az: 'siyirmənin qıfılı yoxmuş!', en: 'this drawer has no lock!' },
      example: terminal(project(looksForKey) + drawer, 'cat ~/.microsoft/usersecrets/tea-house/secrets.json', '{\n  "TeaService:Key": "made-up-key-not-real"\n}'),
      meaning: {
        az: 'açar adi mətndir: kompüterinə girən adam onu oxuya bilər. qazancımız budur ki, fayl repository-də deyil. (Windows-da yer başqadır: `%APPDATA%\\Microsoft\\UserSecrets`.)',
        en: 'the key is plain text: somebody who gets into your computer can read it. what we gain is that the file is not in the repository. (on Windows it is in another place: `%APPDATA%\\Microsoft\\UserSecrets`.)',
      },
      Picture: PlainFile,
    },
  ],
}

// ---- part 3 ----

const lateKey = `app.MapGet("/", () => "welcome");

app.MapGet("/flour", (IConfiguration settings) =>
{
    string key = settings["TeaService:Key"]
        ?? throw new InvalidOperationException("TeaService:Key is missing");
    return "flour is on its way";
});`
const earlyKey = `string key = builder.Configuration["TeaService:Key"]
    ?? throw new InvalidOperationException("TeaService:Key is missing");
`
const opens = `var builder = WebApplication.CreateBuilder(args);
string key = builder.Configuration["TeaService:Key"]
    ?? throw new InvalidOperationException("TeaService:Key is missing");
Console.WriteLine("key found, the tea house opens");`

const onServer: Part = {
  title: { az: 'serverdə: environment variable', en: 'on the server: an environment variable' },
  paragraphs: [
    {
      az: 'serverdə açarı proqrama kənardan veririk. ən sadə yol environment variable-dır: əməliyyat sisteminin proqrama ötürdüyü adlı dəyər. adda `:` əvəzinə iki alt xətt yazılır: `TeaService__Key` proqramda `TeaService:Key` olur.',
      en: 'on a server, we hand the key to the program from outside. the simplest way is an environment variable: a value with a name that the operating system passes to a program. in the name, two underscores stand for the `:`, so `TeaService__Key` becomes `TeaService:Key` in the program.',
    },
    {
      az: 'o da adətən adi mətndir, sadəcə kodda və Git-də deyil. böyük layihələrdə açarlar ayrıca secret store-da saxlanır: orada kimin oxuya bildiyi idarə olunur. kod eyni qala bilər, yalnız mənbə dəyişir.',
      en: 'it is usually plain text as well, it just isn’t in the code or in Git. bigger projects keep their keys in a separate secret store, where you control who may read them. the code can stay the same, only the source changes.',
    },
    {
      az: 'açar yoxdursa, proqram bunu elə başlayanda desin: onda çatışmazlığı istifadəçi yox, sən görürsən. `??` “soldakı `null`-dursa, sağdakını işlət” deməkdir, sağda isə `throw` xəta atır. xəta mətninə açarın adını yaz, özünü heç vaxt yazma.',
      en: 'when the key is missing, the program should say so at the start: then you notice it, and not a user. `??` means “if the left side is `null`, use the right side”, and here the right side throws an error with `throw`. write the name of the key into the message, never the key itself.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri serverin üstündəki kağızı uçurdu. açar yoxdur, bəs indi?', en: 'xəzri blew the note off the server. the key is gone, now what?' },
  choices: [
    {
      label: { az: 'açar sorğu gələndə yoxlanır', en: 'the key is checked when a request comes' },
      mood: 'smug',
      says: { az: 'qapı açıqdır, un yoxdur. qonaq özü biləcək!', en: 'the door is open, the flour is gone. guests will find out!' },
      example: run(program(lateKey), ['GET /', 'GET /flour'], 'GET /\n-> 200 welcome\nGET /flour\n-> 500', { shown: lateKey }),
      meaning: {
        az: 'proqram açıldı, `/` işləyir, hər şey yaxşı görünür. çatışmazlığı ilk un istəyən qonaq tapdı: 500.',
        en: 'the program started, `/` works, and all looks well. the first guest who wanted flour found out: 500.',
      },
      Picture: Late,
    },
    {
      label: { az: 'açar başlayanda yoxlanır', en: 'the key is checked at the start' },
      mood: 'shocked',
      says: { az: 'bu nədir, mənsiz qapını da açmırlar?', en: 'what, they won’t even open the door?' },
      example: run(program('app.MapGet("/", () => "welcome");', earlyKey), ['GET /'], 'Unhandled exception. System.InvalidOperationException: TeaService:Key is missing', { shown: earlyKey.trimEnd() }),
      meaning: {
        az: 'proqram heç başlamadı və səbəbi dedi. səhvi qonaq yox, onu serverə qoyan sən görürsən. mesajda yalnız ad var.',
        en: 'the program did not even start, and it said why. you see the mistake while you set up the server, not a guest. the message only has the name in it.',
      },
      Picture: Early,
    },
    {
      label: { az: 'environment variable var', en: 'there is an environment variable' },
      mood: 'happy',
      says: { az: 'kağızı geri gətirdim. küləyəm, oğru yox!', en: 'i brought the note back. i’m a wind, not a thief!' },
      example: terminal(project(opens), 'cat Program.cs\nexport TeaService__Key="made-up-key-not-real"\ndotnet run', 'var builder = WebApplication.CreateBuilder(args);\nstring key = builder.Configuration["TeaService:Key"]\n    ?? throw new InvalidOperationException("TeaService:Key is missing");\nConsole.WriteLine("key found, the tea house opens");\nkey found, the tea house opens'),
      meaning: {
        az: 'mühit yazılmayıb, deməli `Production`-dır, açar isə tapıldı. əsl serverdə dəyəri belə əmrlə yox, serverin öz ayarlarında ver: terminalda yazılan əmr onun tarixçəsində qala bilər.',
        en: 'no environment is set, so this is `Production`, and the key was found. on a real server, give the value in the settings of the server instead of a command like this: what you type in a terminal can stay in its history.',
      },
      Picture: FromServer,
    },
  ],
}

// ---- part 4 ----

const flour = (keys: string) => `var keys = new HashSet<string> { ${keys} };

app.MapGet("/flour", (HttpRequest request) =>
{
    string key = request.Headers["X-Key"].ToString();
    if (keys.Contains(key))
    {
        return Results.Ok("flour");
    }
    return Results.Unauthorized();
});`
const service = (keys: string, requests: string[], prints: string) =>
  run(program(flour(keys)), requests, prints, { shown: flour(keys) })
const withKeyHeader = (key: string) => `GET /flour\nX-Key: ${key}`
const oldKey = withKeyHeader('old-made-up-key')
const newKey = withKeyHeader('new-made-up-key')

const leaked: Part = {
  title: { az: 'açar sızıbsa: əvvəl dəyiş, sonra təmizlə', en: 'a leaked key: replace first, clean up later' },
  paragraphs: [
    {
      az: 'açar sızıbsa, onu görən adam surətini çıxara bilər. faylı və ya tarixçəni təmizləmək həmin surəti silmir. açarı yalnız onu verən xidmət ləğv edə bilər.',
      en: 'when a key has leaked, whoever saw it may have made a copy. cleaning a file or the history does not delete that copy. only the service that gave out the key can cancel it.',
    },
    {
      az: 'sıra belədir: xidmətdə yeni açar yarat, onu proqramına ver, köhnəni ləğv et (revoke). açardan pis məqsədlə istifadə olunursa, köhnəni gözləmədən ləğv et: qısa fasilə oğruya açıq qapıdan yaxşıdır.',
      en: 'the order is this: create a new key at the service, give it to your program, cancel the old one (revoke). if somebody is misusing the key right now, revoke the old one at once: a short break is better than an open door for a thief.',
    },
    {
      az: 'sonra xidmətin log-una bax: köhnə açarı kim, nə vaxt işlədib? tarixçəni təmizləmək istəsən, onu ən sonda et.',
      en: 'then look into the log of the service: who used the old key, and when? if you want to clean the history, do it last.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə sızan açarla məşğuldur. un xidməti hansı açarı qəbul edir?', en: 'lalə deals with the leaked key. which key does the flour service accept?' },
  choices: [
    {
      label: { az: 'açar yalnız fayldan silinib', en: 'the key was only deleted from the file' },
      mood: 'smug',
      says: { az: 'fayldan sildim. çayımı içə bilərəm.', en: 'deleted it from the file. time for my tea.' },
      example: service('"old-made-up-key"', [oldKey], 'GET /flour\nX-Key: old-made-up-key\n-> 200 "flour"'),
      meaning: {
        az: 'bu proqram un xidmətidir, bizim deyil. o, bizim faylımızdan xəbərsizdir və köhnə açara hələ də un verir: 200.',
        en: 'this program is the flour service, not ours. it knows nothing about our file and still gives flour for the old key: 200.',
      },
      Picture: OnlyDeleted,
    },
    {
      label: { az: 'yeni açar əlavə olunub', en: 'a new key was added' },
      mood: 'shocked',
      says: { az: 'yeni açar işləyir! köhnəsi də?!', en: 'the new key works! and the old one too?!' },
      example: service('"old-made-up-key", "new-made-up-key"', [oldKey, newKey], 'GET /flour\nX-Key: old-made-up-key\n-> 200 "flour"\nGET /flour\nX-Key: new-made-up-key\n-> 200 "flour"'),
      meaning: {
        az: 'bu, yolun yarısıdır. proqramın yeni açara fasiləsiz keçə bilər, amma sızan açar hələ açır.',
        en: 'this is half of the way. your program can move to the new key without a break, but the leaked one still opens the door.',
      },
      Picture: BothWork,
    },
    {
      label: { az: 'köhnə açar ləğv olunub', en: 'the old key was revoked' },
      mood: 'happy',
      says: { az: 'köhnə açar indi bir parça dəmirdir.', en: 'the old key is just a piece of metal now.' },
      example: service('"new-made-up-key"', [oldKey, newKey], 'GET /flour\nX-Key: old-made-up-key\n-> 401\nGET /flour\nX-Key: new-made-up-key\n-> 200 "flour"'),
      meaning: {
        az: '401: köhnə açarın surəti kimdə olursa olsun, daha işləmir. indi tarixçədə qalması da o qədər qorxulu deyil.',
        en: '401: whoever has a copy of the old key, it does not work any more. now it is not so bad either that it is still in the history.',
      },
      Picture: OldIsDead,
    },
  ],
}

// ---- parts 5 and 6: run by hand on 29 December 2026, because the answer comes from nuget.org and changes ----

const byHand: LocalizedText = { az: '29 dekabr 2026-da çap etdi (qısaldılıb)', en: 'printed on 29 December 2026 (shortened)' }
const nuget = (code: string, prints: string): Example => ({ language: 'bash', code, prints, outputTitle: byHand })
const advisory = 'https://github.com/advisories/GHSA-5crp-9r3c-p9vr'
const none = 'The given project `TeaHouse` has no vulnerable packages\ngiven the current sources.'

const audit: Part = {
  title: { az: 'yad paket də sənin kodundur', en: 'a stranger’s package is your code too' },
  paragraphs: [
    {
      az: 'NuGet paketi sənin proqramının içində, sənin icazələrinlə işləyir. onda zəiflik tapılanda advisory, yəni rəsmi xəbərdarlıq yazılır. OWASP siyahısında bu mövzu A03-dür: Software Supply Chain Failures.',
      en: 'a NuGet package runs inside your program, with the permissions of your program. when somebody finds a weakness in it, an advisory is written, an official warning. in the OWASP list, this subject is A03: Software Supply Chain Failures.',
    },
    {
      az: '.NET 10-da `dotnet package list --vulnerable` paketlərini bu xəbərdarlıqlarla tutuşdurur. `dotnet build` də paketləri yükləyəndə yoxlayır: NU1901-dən NU1904-ə qədər kodlar low, moderate, high və critical deməkdir.',
      en: 'in .NET 10, `dotnet package list --vulnerable` compares your packages with these warnings. `dotnet build` checks them too when it loads the packages: the codes NU1901 to NU1904 mean low, moderate, high and critical.',
    },
    {
      az: '5-ci və 6-cı hissənin əmrlərini boş test layihəsində əl ilə işlətdik və cavabı qısaltdıq. siyahı nuget.org-dan gəlir və hər gün dəyişə bilər, səndə başqa cavab çıxa bilər.',
      en: 'we ran the commands of parts 5 and 6 by hand in an empty test project and shortened the answers. the list comes from nuget.org and can change any day, so you may see another answer.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samonun rəfində köhnə un kisəsi var. etiketini oxuyaq?', en: 'there is an old bag of flour on samo’s shelf. shall we read its label?' },
  choices: [
    {
      label: { az: 'siyahıya bax', en: 'look at the list' },
      mood: 'calm',
      says: { az: 'dadı yaxşıdır. etiketi isə pis.', en: 'tastes fine. the label does not.' },
      example: nuget('dotnet package add Newtonsoft.Json --version 12.0.3\ndotnet package list --vulnerable', `Project \`TeaHouse\` has the following vulnerable packages\n[net10.0]:\n> Newtonsoft.Json  12.0.3  12.0.3  High\n  ${advisory}`),
      meaning: {
        az: 'JSON paketinin köhnə buraxılışını bilərəkdən götürdük. `High` təhlükənin dərəcəsidir, linkdə zəiflik və onu düzəldən buraxılış yazılıb. iki nömrə istədiyin və əslində işlənən versiyadır.',
        en: 'we took an old release of this JSON package on purpose. `High` is how serious it is, and the link describes the weakness and the release that repairs it. the two numbers are the version you asked for and the one that is used.',
      },
      Picture: Found,
    },
    {
      label: same('`dotnet build`'),
      mood: 'sleepy',
      says: { az: 'deyirəm, amma mane olmuram.', en: 'i say it, but i don’t stop you.' },
      example: nuget('dotnet build', `warning NU1903: Package 'Newtonsoft.Json' 12.0.3 has a known\nhigh severity vulnerability, ${advisory}\n\nBuild succeeded.`),
      meaning: {
        az: 'bu, yalnız warning-dir: proqram yenə build olunur. ona görə sarı sətirləri oxumadan keçmə.',
        en: 'this is only a warning: the program is still built. so don’t scroll past the yellow lines without reading them.',
      },
      Picture: BuildWarns,
    },
    {
      label: { az: 'yenilə', en: 'update it' },
      mood: 'happy',
      says: { az: 'təzə kisə. bir saat danışmayacağam.', en: 'a fresh bag. i won’t complain for an hour.' },
      example: nuget('dotnet package update --vulnerable\ndotnet package list --vulnerable', `Updating Newtonsoft.Json 12.0.3 to 13.0.1.\n\n${none}`),
      meaning: {
        az: 'əmr zəifliyi olmayan buraxılışa keçdi. 12-dən 13-ə keçid kodda nəyisə poza bilər, ona görə sonra testləri işlət. “no vulnerable packages” isə “bu gün məlum olanı yoxdur” deməkdir.',
        en: 'the command moved to a release without the known weakness. going from 12 to 13 may break something in your code, so run your tests afterwards. and “no vulnerable packages” means “none that is known today”.',
      },
      Picture: Updated,
    },
  ],
}

const packages: Part = {
  title: { az: 'paketin gətirdiyi paket', en: 'the package that a package brings' },
  paragraphs: [
    {
      az: 'paket özü ilə başqa paketlər də gətirir. onlara transitive deyilir: adını heç vaxt yazmamısan, amma proqramında işləyir. `dotnet package list --vulnerable` onları öz siyahısında yalnız `--include-transitive` ilə göstərir. .NET 10 layihəsində `dotnet build`-in xəbərdarlığı isə onlara da aiddir.',
      en: 'a package brings other packages along. they are called transitive: you never typed their name, but they run in your program. `dotnet package list --vulnerable` only puts them on its list with `--include-transitive`. in a .NET 10 project, the warnings of `dotnet build` are about them too.',
    },
    {
      az: '`dotnet nuget why` “bunu kim gətirdi?” sualına cavab verir. az paket götür və adını diqqətlə yaz: oxşar adlı saxta paketlər də olur.',
      en: '`dotnet nuget why` answers the question “who brought this?”. take few packages, and type their names carefully: there are fake ones with similar names.',
    },
    {
      az: 'lock file (`packages.lock.json`) paketlərin dəqiq versiyasını və məzmununun hash-ini yazır. onu `dotnet restore --use-lock-file` yaradır, sən commit edirsən. `dotnet restore --locked-mode` isə layihə bu fayla uyğun deyilsə, dayanır: heç nə xəbərsiz dəyişmir.',
      en: 'a lock file (`packages.lock.json`) writes down the exact version of the packages and a hash of their content. `dotnet restore --use-lock-file` creates it, and you commit it. `dotnet restore --locked-mode` then stops when the project does not match this file: nothing changes behind your back.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolmanın yastığının altında dəvətsiz qonaq var. kim gətirib?', en: 'there is an uninvited guest under dolma’s pillow. who brought it?' },
  choices: [
    {
      label: { az: 'yalnız yazdıqların', en: 'only the ones you typed' },
      mood: 'asleep',
      says: { az: 'təmiz.', en: 'clean.' },
      example: nuget('dotnet package add NJsonSchema --version 10.0.0\ndotnet package list --vulnerable', `warning NU1903: Package 'Newtonsoft.Json' 9.0.1 has a known\nhigh severity vulnerability, ${advisory}\n\n${none}`),
      meaning: {
        az: 'son sətir rahatlaşdırır, amma siyahı yalnız sənin yazdığın `NJsonSchema`-ya baxdı. əvvəlki xəbərdarlığı isə paketləri yükləyən restore yazdı: .NET 10 layihəsində o, transitive paketləri də yoxlayır. kimin gətirdiyini demir.',
        en: 'the last line sounds good, but the list only looked at `NJsonSchema`, the package you typed. the warning before it comes from restore, which loads the packages: in a .NET 10 project it checks transitive packages too. it does not say who brought them.',
      },
      Picture: OnlyDirect,
    },
    {
      label: same('`--include-transitive`'),
      mood: 'shocked',
      says: { az: 'qonaq!', en: 'a guest!' },
      example: nuget('dotnet package list --vulnerable --include-transitive\ndotnet nuget why TeaHouse.csproj Newtonsoft.Json', `Transitive Package    Resolved  Severity\n> Newtonsoft.Json     9.0.1     High\n\n[net10.0]\n└── NJsonSchema (v10.0.0)\n    └── Newtonsoft.Json (v9.0.1)`),
      meaning: {
        az: 'köhnə `Newtonsoft.Json`-u `NJsonSchema` gətirib. düzəliş: `NJsonSchema`-nı yenilə və ya `Newtonsoft.Json`-un düzgün versiyasını layihəyə özün əlavə et.',
        en: '`NJsonSchema` brought the old `Newtonsoft.Json` along. the repair: update `NJsonSchema`, or add a good version of `Newtonsoft.Json` to the project yourself.',
      },
      Picture: Transitive,
    },
    {
      label: same('`--locked-mode`'),
      mood: 'furious',
      says: { az: 'dayan!', en: 'stop!' },
      example: nuget('dotnet package add Newtonsoft.Json --version 13.0.3\ndotnet restore --use-lock-file\n# change 13.0.3 to 13.0.4 in TeaHouse.csproj\ndotnet restore --locked-mode', 'error NU1004: The package reference Newtonsoft.Json version\nhas changed from [13.0.3, ) to [13.0.4, ).\nThe packages lock file is inconsistent with the project\ndependencies so restore can\'t be run in locked mode.'),
      meaning: {
        az: 'yeni, boş layihədə versiyanı dəyişdik, lock file isə köhnə qaldı. dəyişiklik qəsdəndirsə, adi `dotnet restore` faylı yeniləyir, sən də onu commit edirsən. `--locked-mode` build edən server üçün yaxşıdır.',
        en: 'in a new, empty project we changed the version, but the lock file stayed old. if you meant it, an ordinary `dotnet restore` updates the file, and you commit it. `--locked-mode` is good for the server that builds your program.',
      },
      Picture: Locked,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'deleted-line', idea: 'history',
    question: { az: 'parolu koddan silib yenidən commit etdin. köhnə commit-lərə baxan adam nə görür?', en: 'you deleted a password from the code and committed again. what does somebody see who looks at the old commits?' },
    options: [
      { az: 'parolu, çünki köhnə commit qalır', en: 'the password, the old commit is still there' },
      { az: 'ulduzcuqları, Git parolu gizlədir', en: 'little stars, Git hides passwords' },
      { az: 'boş fayl, köhnə məzmun silinir', en: 'an empty file, the old content is deleted' },
      { az: 'xəta, köhnə commit açılmır', en: 'an error, old commits can’t be opened' },
    ],
    explanation: {
      az: 'yeni commit köhnəni dəyişmir. ona görə açarı xidmətdə dəyişmək lazımdır.',
      en: 'a new commit does not change an old one. that is why the key has to be replaced at the service.',
    },
  },
  {
    kind: 'choice', id: 'where-is-it', idea: 'user-secrets',
    question: { az: '`dotnet user-secrets set` dəyəri hara yazır?', en: 'where does `dotnet user-secrets set` write the value?' },
    options: [
      { az: 'layihədən kənarda `secrets.json`-a', en: 'into `secrets.json` outside the project' },
      { az: 'layihənin içində `appsettings.json`-a', en: 'into `appsettings.json` in the project' },
      { az: 'layihənin `.csproj` faylına', en: 'into the `.csproj` file of the project' },
      { az: 'nuget.org-dakı hesabına', en: 'into your account on nuget.org' },
    ],
    explanation: {
      az: '`.csproj`-da yalnız `UserSecretsId` qalır. dəyər layihədən kənardadır, ona görə commit olunmur.',
      en: 'only the `UserSecretsId` stays in the `.csproj`. the value is outside the project, so it is not committed.',
    },
  },
  {
    kind: 'choice', id: 'works-at-home', idea: 'user-secrets',
    question: { az: 'açar user-secrets-dədir. proqram səndə işləyir, `Production`-da isə açarı tapmır. niyə?', en: 'a key is in user-secrets. the program works for you, but in `Production` it does not find the key. why?' },
    options: [
      { az: 'user-secrets yalnız `Development`-də oxunur', en: 'user-secrets are only read in `Development`' },
      { az: 'user-secrets bir gündən sonra silinir', en: 'user-secrets are deleted after a day' },
      { az: '`Production`-da konfiqurasiya işləmir', en: 'there is no configuration in `Production`' },
      { az: 'açar serverdə başqa dilə çevrilir', en: 'the server translates the key' },
    ],
    explanation: {
      az: 'serverə açarı başqa yolla ver, məsələn, environment variable ilə.',
      en: 'give the key to the server in another way, for example with an environment variable.',
    },
  },
  {
    kind: 'choice', id: 'two-underscores', idea: 'server',
    question: { az: 'kod `Configuration["Mail:Password"]` oxuyur. environment variable-ın adı necə olmalıdır?', en: 'the code reads `Configuration["Mail:Password"]`. what is the name of the environment variable?' },
    options: [same('`Mail__Password`'), same('`Mail.Password`'), same('`MailPassword`'), same('`Mail-Password`')],
    explanation: { az: 'iki alt xətt proqramda `:` olur.', en: 'two underscores become a `:` in the program.' },
  },
  {
    kind: 'choice', id: 'fail-early', idea: 'server',
    question: { az: 'açar yoxdursa, proqramın başlayanda dayanması nə üçün yaxşıdır?', en: 'why is it good when a program stops at the start if a key is missing?' },
    options: [
      { az: 'çatışmazlığı birinci sən görürsən', en: 'you notice what is missing before a user does' },
      { az: 'proqram açarı internetdən özü tapır', en: 'the program finds the key on the internet' },
      { az: 'sonrakı sorğular daha sürətli işləyir', en: 'the requests run faster afterwards' },
      { az: 'açar xəta mesajında çap olunur', en: 'the key is printed in the error message' },
    ],
    explanation: {
      az: 'əks halda xətanı həmin hissəni açan ilk istifadəçi görür. mesajda isə açarın özü yox, adı olmalıdır.',
      en: 'otherwise the first user who opens that piece gets the error. and the message should have the name of the key, not the key.',
    },
  },
  {
    kind: 'choice', id: 'leaked-now', idea: 'leaked',
    question: { az: 'xəritə xidmətinin açarı açıq repository-yə düşüb. sızmanı həqiqətən nə dayandırır?', en: 'the key of a map service landed in a public repository. what really ends the leak?' },
    options: [
      { az: 'köhnə açarı xidmətdə ləğv etmək', en: 'revoking the old key at the service' },
      { az: 'faylı silib yeni commit etmək', en: 'deleting the file and committing again' },
      { az: 'repository-nin adını dəyişmək', en: 'giving the repository another name' },
      { az: 'dəyişənin adını dəyişmək', en: 'giving the variable another name' },
    ],
    explanation: {
      az: 'açarın surəti kimdəsə qala bilər. xidmət onu qəbul etməyəndə surət də işə yaramır.',
      en: 'somebody may have a copy of the key. when the service stops accepting it, the copy is worthless too.',
    },
  },
  {
    kind: 'choice', id: 'nothing-found', idea: 'audit',
    question: { az: '`dotnet package list --vulnerable`-ın siyahısı boşdur. bu siyahı nə deyir?', en: 'the list of `dotnet package list --vulnerable` is empty. what does this list tell you?' },
    options: [
      { az: 'yazdığın paketlərdə bu gün məlum zəiflik yoxdur', en: 'the packages you typed have no weakness known today' },
      { az: 'transitive paketlər də yoxlanıb və təmizdir', en: 'the transitive packages were checked and are clean too' },
      { az: 'bu versiyalarda heç vaxt zəiflik tapılmayacaq', en: 'nobody will ever find a weakness in these versions' },
      { az: 'öz kodunda da təhlükəsizlik səhvi yoxdur', en: 'there is no security mistake in your own code either' },
    ],
    explanation: {
      az: 'transitive paketlər bu siyahıya yalnız `--include-transitive` ilə düşür, siyahı isə hər gün dəyişə bilər.',
      en: 'transitive packages only get onto this list with `--include-transitive`, and it can change any day.',
    },
  },
  {
    kind: 'choice', id: 'who-brought-it', idea: 'packages',
    question: { az: 'siyahıda heç vaxt əlavə etmədiyin `OldZip` paketi var. onu kimin gətirdiyini hansı əmr göstərir?', en: 'there is a package `OldZip` in the list that you never added. which command shows who brought it?' },
    options: [
      same('`dotnet nuget why TeaHouse.csproj OldZip`'),
      same('`dotnet restore --locked-mode`'),
      same('`dotnet package add OldZip --version 1.0.0`'),
      same('`dotnet user-secrets set "OldZip" "why"`'),
    ],
    explanation: { az: 'o, paketə aparan yolu ağac kimi çəkir. (`OldZip` uydurma addır.)', en: 'it draws the way to the package as a tree. (`OldZip` is an invented name.)' },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-secret', idea: 'history',
    question: { az: 'bunlardan hansı secret-dir?', en: 'which of these is a secret?' },
    options: [
      { az: 'bazanın parolu', en: 'the password of the database' },
      { az: 'menyudakı çayın qiyməti', en: 'the price of tea on the menu' },
      { az: 'saytın ana səhifəsinin ünvanı', en: 'the address of the home page' },
    ],
    explanation: { az: 'secret-i proqram bilir, başqaları bilməməlidir. qiymət və ünvan onsuz da açıqdır.', en: 'a secret is known to the program and must not be known to others. a price and an address are public anyway.' },
  },
  {
    kind: 'choice', id: 'k-encrypted', idea: 'user-secrets',
    question: { az: 'user-secrets faylı haqqında hansı doğrudur?', en: 'what is true about the file of user-secrets?' },
    options: [
      { az: 'şifrələnməyib, amma repository-dən kənardadır', en: 'it is not encrypted, but it is outside the repository' },
      { az: 'şifrələnib və serverə də göndərilir', en: 'it is encrypted, and it is sent to the server too' },
      { az: 'şifrələnib və hər commit-ə əlavə olunur', en: 'it is encrypted, and it is added to each commit' },
    ],
    explanation: { az: 'ona görə orada `Production` açarı yox, test açarı saxla.', en: 'so keep a test key there, not the key of `Production`.' },
  },
  {
    kind: 'choice', id: 'k-first-step', idea: 'leaked',
    question: { az: 'açar sızıb. tarixçəni təmizləmək niyə bəs etmir?', en: 'a key has leaked. why is it not enough to clean the history?' },
    options: [
      { az: 'kimsə açarın surətini artıq götürə bilərdi', en: 'somebody may already have copied the key' },
      { az: 'Git tarixçəsi yalnız oxunmaq üçündür', en: 'the history of Git can only be read' },
      { az: 'təmizlədikdən sonra proqram build olunmur', en: 'the program can’t be built after cleaning' },
    ],
    explanation: { az: 'surəti yalnız açarı ləğv etmək dəyərsiz edir.', en: 'only revoking the key makes that copy worthless.' },
  },
  {
    kind: 'choice', id: 'k-transitive', idea: 'packages',
    question: { az: 'transitive paket nədir?', en: 'what is a transitive package?' },
    options: [
      { az: 'başqa paketin özü ilə gətirdiyi paket', en: 'a package that another package brings along' },
      { az: 'yalnız serverdə işləyən paket', en: 'a package that only works on a server' },
      { az: 'zəifliyi artıq düzəldilmiş paket', en: 'a package whose weakness was repaired' },
    ],
    explanation: { az: 'adını özün yazmamısan, amma sənin proqramında işləyir.', en: 'you did not type its name, but it runs in your program.' },
  },
]

// ---- mistakes ----

const page = (code: string): Example => ({ language: 'html', code })
const secretsCommitted = `echo '{ "Key": "made-up-key-not-real" }' > secrets.json
git add .
git commit -m "add the settings"
`
const flourLog = (read: string, request: string, prints: string) =>
  run(program(addressLog(read)), [request], prints, { shown: addressLog(read) })
const addressLog = (read: string) => `app.MapGet("/flour", (HttpRequest request) =>
{
    Console.WriteLine("log: " + request.Path + request.QueryString);
    string key = ${read}.ToString();
    return key == "made-up-key" ? "flour" : "no flour";
});`

export const lesson: Lesson = {
  mainIdea: {
    az: 'kod açarın adını bilsin, özünü yox: öz kompüterində user-secrets, serverdə environment variable və ya secret store. sızan açarı dəyiş, yad paketləri isə tez-tez yoxla.',
    en: 'let the code know the name of a key, not the key itself: user-secrets on your computer, an environment variable or a secret store on the server. replace a key that leaked, and check the packages of others often.',
  },
  opening: {
    cast: { left: 'lale', behind: 'nergiz', right: 'xezri' },
    Props: DoormatProps,
    shots: [
      { seconds: 2, speaker: 'lale', text: { az: 'açarı xalçanın altında gizlətdim. sirr!', en: 'i hid the key under the mat. top secret!' }, moods: { lale: 'smug', nergiz: 'calm', xezri: 'calm' } },
      { seconds: 2, speaker: 'nergiz', text: { az: 'bəs qapıdakı bu kağız nədir?', en: 'and what is this note on the door?' }, moods: { nergiz: 'furious', lale: 'calm', xezri: 'calm' } },
      { seconds: 2.2, speaker: 'lale', text: { az: 'yadımdan çıxmasın deyə yazmışam.', en: 'i wrote it down so i don’t forget.' }, moods: { lale: 'happy', nergiz: 'furious', xezri: 'smug' } },
      { seconds: 2.2, speaker: 'xezri', text: { az: 'kağızı bütün küçəyə göstərdim. dəyməz!', en: 'i showed the note to the whole street. you’re welcome!' }, moods: { xezri: 'happy', lale: 'crying', nergiz: 'furious' } },
      { seconds: 2, speaker: 'nergiz', text: { az: 'kağızı yox, qıfılı dəyişirik.', en: 'forget the note. we change the lock.' }, moods: { nergiz: 'calm', lale: 'calm', xezri: 'smug' } },
    ],
  },
  parts: [inHistory, secretManager, onServer, leaked, audit, packages],
  mistakes: [
    {
      title: { az: 'açarı səhifənin JavaScript-inə yazmaq', en: 'writing a key into the JavaScript of a page' },
      wrong: page(`<script>
  fetch('https://flour.example/order', {
    headers: { 'X-Key': 'made-up-key-not-real' }
  })
</script>`),
      right: page(`<script>
  // our own server knows the key and asks for the flour
  fetch('/flour')
</script>`),
      why: {
        az: 'səhifənin kodu brauzerə göndərilir, ona görə hər qonaq onu oxuya bilər. açar serverdə qalsın: səhifə sənin API-ndən istəsin, API isə xidmətdən. öz endpoint-ini də qoru, yoxsa hamı sənin hesabına un sifariş edər. (bunlar kod parçalarıdır, işlədilməyib.)',
        en: 'the code of a page is sent to the browser, so any guest can read it. keep the key on the server: the page asks your API, and your API asks the service. protect your own endpoint too, or everybody orders flour at your expense. (these are pieces of code, they were not run.)',
      },
    },
    {
      title: { az: '`.gitignore`-u commit-dən sonra yazmaq', en: 'writing the `.gitignore` after the commit' },
      wrong: git(secretsCommitted, 'echo "secrets.json" > .gitignore\ngit ls-files', 'Tea.cs\nsecrets.json'),
      right: git(secretsCommitted, 'echo "secrets.json" > .gitignore\ngit rm --cached secrets.json\ngit ls-files', 'rm \'secrets.json\'\nTea.cs'),
      why: {
        az: '`git ls-files` Git-in izlədiyi faylları göstərir. `.gitignore` yalnız hələ izlənməyən fayllara təsir edir. `git rm --cached` izləməni dayandırır, fayl isə diskdə qalır. bundan sonra commit et. köhnə commit-də açar yenə var, ona görə onu dəyiş.',
        en: '`git ls-files` shows the files that Git follows. a `.gitignore` only matters for files that are not followed yet. `git rm --cached` stops following the file, which stays on your disk. commit after that. the key is still in the old commit, so replace it.',
      },
    },
    {
      title: { az: 'açarı ünvanda göndərmək', en: 'sending a key in the address' },
      wrong: flourLog('request.Query["key"]', 'GET /flour?key=made-up-key', 'log: /flour?key=made-up-key\nGET /flour?key=made-up-key\n-> 200 flour'),
      right: flourLog('request.Headers["X-Key"]', 'GET /flour\nX-Key: made-up-key', 'log: /flour\nGET /flour\nX-Key: made-up-key\n-> 200 flour'),
      why: {
        az: 'ünvan çox yerdə yazılır: serverin log-unda, brauzerin tarixçəsində. header-lər adətən ora düşmür, amma onları da log-a yazma. (açar burada qısa olsun deyə koddadır, sən belə etmə.)',
        en: 'an address is written down in many places: in the log of a server, in the history of a browser. headers usually are not, but don’t write them into a log either. (the key is in the code here to keep it short, don’t do that yourself.)',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'koda açarın adını yaz, özünü yox', en: 'write the name of a key into the code, not the key' },
      { az: 'köhnə commit-dəki açar hələ də oxunur', en: 'a key in an old commit can still be read' },
      { az: '`dotnet user-secrets`: yalnız `Development`, şifrələnmir', en: '`dotnet user-secrets`: only `Development`, not encrypted' },
      { az: 'server: environment variable (`__` = `:`) və ya secret store', en: 'server: an environment variable (`__` = `:`) or a secret store' },
      { az: 'açar yoxdursa, proqram başlayanda dayansın', en: 'if a key is missing, stop at the start' },
      { az: 'açar sızıb: yenisini yarat, köhnəni ləğv et', en: 'a leaked key: create a new one, revoke the old one' },
      { az: '`dotnet package list --vulnerable --include-transitive`', en: '`dotnet package list --vulnerable --include-transitive`' },
    ],
  },
  game: {
    kind: 'serve',
    task: { az: 'hər kəsin əlində nəsə var. onu hara qoymalı olduğunu de.', en: 'each of them is holding something. tell them where it belongs.' },
    customers: [
      { who: 'nergiz', order: { az: 'çayın qiyməti: 2 manat. menyuda hamı görür.', en: 'the price of tea: 2 manats. everybody sees it on the menu.' }, answers: [{ az: 'Git-dəki `appsettings.json`', en: '`appsettings.json` in Git' }, { az: 'secret store', en: 'a secret store' }, { az: 'ləğv et', en: 'revoke it' }] },
      { who: 'noxud', order: { az: 'test açarı. yalnız mənim kompüterimdə lazımdır!', en: 'a test key. i only need it on my own computer!' }, answers: [same('`dotnet user-secrets`'), { az: 'Git-dəki `appsettings.json`', en: '`appsettings.json` in Git' }, { az: 'səhifənin JavaScript-i', en: 'the JavaScript of the page' }] },
      { who: 'samo', order: { az: 'əsl açar. `Production` serverinə lazımdır.', en: 'the real key. the `Production` server needs it.' }, answers: [{ az: 'serverin environment variable-ı', en: 'an environment variable of the server' }, same('`dotnet user-secrets`'), { az: 'Git-dəki `Program.cs`', en: '`Program.cs` in Git' }] },
      { who: 'xezri', order: { az: 'bu açar bütün küçədə uçur, hamı oxuyub!', en: 'this key is flying down the street, everybody has read it!' }, answers: [{ az: 'xidmətdə ləğv et', en: 'revoke it at the service' }, { az: 'secret store-a keçir', en: 'move it to a secret store' }, { az: 'fayldan sil', en: 'delete it from the file' }] },
      { who: 'dolma', order: { az: 'paketlər. dəqiq versiyalar.', en: 'packages. exact versions.' }, answers: [{ az: 'Git-dəki `packages.lock.json`', en: '`packages.lock.json` in Git' }, same('`dotnet user-secrets`'), { az: 'secret store', en: 'a secret store' }] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: app secrets in development', url: 'https://learn.microsoft.com/en-us/aspnet/core/security/app-secrets?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: auditing NuGet packages', url: 'https://learn.microsoft.com/en-us/nuget/concepts/auditing-packages' },
    { title: 'Microsoft Learn: dotnet package list', url: 'https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-package-list' },
    { title: 'Microsoft Learn: package lock file', url: 'https://learn.microsoft.com/en-us/nuget/consume-packages/package-references-in-project-files' },
    { title: 'GitHub: remove sensitive data from a repository', url: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository' },
    { title: 'OWASP: A03 Software Supply Chain Failures', url: 'https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures/' },
  ],
}
