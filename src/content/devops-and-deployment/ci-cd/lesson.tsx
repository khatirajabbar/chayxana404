import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import { file, quietDotnet, terminal } from '../terminal'
import {
  AfterAdd, Approval, Automatic, BackAgain, ByHand, CleanClone, DoorProps, FixedId, Green, Healthy, KeyInBox, LooksGreen, MovingTag, NoNeeds,
  NoTests, OnlyRead, OwnFolder, Red, SameCommands, What, When,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// A workflow only runs on GitHub, so the page shows it and says that it was not run.
const workflow = (code: string): Example => ({ language: 'text', code })

// ---- the project of the first part ----

const program = `<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net10.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>
</Project>`

// Of `dotnet build` the page shows the errors (each one once, without the folder) and how it ended.
const shortBuild = `build() {
  command dotnet build --no-incremental 2>&1 | grep 'error CS\\|^Build' \\
    | sed 's/ \\[.*$//; s/^.*\\/\\(Program.cs\\)/\\1/' | sort -u
}
dotnet() { case "$1" in build) build ;; *) command dotnet "$@" ;; esac; }
`
const forgotten = quietDotnet + `git init -q --bare -b main "$HOME/github.git"
git init -q -b main
git config user.name xezri
git config user.email xezri@404.example
git remote add origin "$HOME/github.git"
printf 'bin/\\nobj/\\n' > .gitignore
` + file('TeaHouse.csproj', program)
  + file('Program.cs', 'Console.WriteLine($"tea: {Menu.TeaPrice}");') + `git add .
git commit -m "read the price from the menu"
git push -u origin main
` + file('Menu.cs', 'class Menu { public const int TeaPrice = 2; }')
  + shortBuild
const cloned = 'git clone -q "$HOME/github.git" ../clean\ncd ../clean\ndotnet build'

const integration: Part = {
  title: { az: 'CI: hər dəyişiklik təmiz otaqda yoxlanır', en: 'CI: every change is checked in a clean room' },
  paragraphs: [
    {
      az: 'continuous integration (CI) belə bir vərdişdir: hamı öz dəyişikliyini tez-tez ortaq branch-ə birləşdirir və hər dəfə kod avtomatik build olunur, testlər işləyir. problem bir neçə dəqiqəyə görünür, bir ay sonra yox.',
      en: 'continuous integration (CI) is a habit: everybody brings their changes into the shared branch often, and each time the code is built and the tests run automatically. a problem shows up after minutes and not after a month.',
    },
    {
      az: 'yoxlama sənin kompüterində yox, təmiz bir maşında olur: o, repository-ni təzədən götürür və yalnız commit olunanı görür. sənin qovluğunda unudulmuş fayl, köhnə build, əl ilə yazılmış ayar orada yoxdur. “məndə işləyir” sözü burada ilişir.',
      en: 'the check does not happen on your computer but on a clean machine: it gets the repository fresh and only sees what was committed. the forgotten file, the old build and the setting you once typed by hand are not there. this is where “it works on mine” gets stuck.',
    },
    {
      az: 'kodun commit-dən serverə qədər keçdiyi bütün addımlar birlikdə pipeline adlanır. bu dərsdə pipeline-ı GitHub-un öz aləti, GitHub Actions ilə yazırıq. başqa alətlər də var, fikir eynidir.',
      en: 'all the steps that code goes through, from the commit to the server, are called a pipeline. in this lesson we write one with GitHub’s own tool, GitHub Actions. there are other tools too, and the idea is the same.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri `Program.cs`-i push etdi və uçdu. arxada bir fayl qaldımı?', en: 'xəzri pushed `Program.cs` and flew off. was a file left behind?' },
  choices: [
    {
      label: { az: 'xəzrinin qovluğu', en: 'xəzri’s folder' },
      mood: 'smug',
      says: { az: 'işləyir! mən getdim!', en: 'it works! i’m off!' },
      example: terminal(forgotten, 'dotnet build', 'Build succeeded.'),
      meaning: {
        az: 'bu qovluqda build alınır, çünki lazım olan bütün fayllar buradadır. (`dotnet build` daha çox yazır, biz nəticəni və xətaları saxlamışıq.)',
        en: 'the build works in this folder, because every file it needs is here. (`dotnet build` writes more than this, we kept the result and the errors.)',
      },
      Picture: OwnFolder,
    },
    {
      label: { az: 'təmiz nüsxə', en: 'a clean copy' },
      mood: 'shocked',
      says: { az: 'menyu hanı?! yolda uçub?!', en: 'where is the menu?! did it blow away?!' },
      example: terminal(forgotten, cloned, 'Build FAILED.\nProgram.cs(1,27): error CS0103: The name \'Menu\' does not exist in the current context'),
      meaning: {
        az: 'CI elə bunu edir: təzə clone, sonra build. `CS0103` deyir ki, `Menu` adlı şey tapılmadı: `Menu.cs` repository-də yoxdur. (`~/github.git` burada GitHub-ı əvəz edən qovluqdur.)',
        en: 'this is what CI does: a fresh clone, then a build. `CS0103` says that nothing called `Menu` was found: `Menu.cs` is not in the repository. (the folder `~/github.git` plays GitHub here.)',
      },
      Picture: CleanClone,
    },
    {
      label: { az: 'fayl əlavə olunub', en: 'with the file added' },
      mood: 'happy',
      says: { az: 'tapdım! cibimdə imiş!', en: 'found it! it was in my pocket!' },
      example: terminal(forgotten, `git status --short\ngit add Menu.cs\ngit commit -q -m "add the menu"\ngit push -q\n${cloned}`, '?? Menu.cs\nBuild succeeded.'),
      meaning: {
        az: '`??` “Git bu faylı tanımır” deməkdir. fayl push olunandan sonra təmiz nüsxə də build olundu.',
        en: '`??` means “Git does not know this file”. after the file was pushed, the clean copy was built too.',
      },
      Picture: AfterAdd,
    },
  ],
}

// ---- the tests of the parts 2 and 3 ----

const testProject = `<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>
  <ItemGroup>
    <PackageReference Include="Microsoft.NET.Test.Sdk" Version="17.14.1" />
    <PackageReference Include="xunit" Version="2.9.3" />
    <PackageReference Include="xunit.runner.visualstudio" Version="3.1.4" />
    <Using Include="Xunit" />
  </ItemGroup>
</Project>`

// The page shows the lines that say how it went, without times and folders.
const shortTests = `dotnet() {
  command dotnet "$@" > "$HOME/log.txt" 2>&1
  CODE=$?
  grep 'Restored\\|^Build\\|^  Failed \\|Expected:\\|Actual:\\|^Passed!\\|^Failed!\\|No test is' "$HOME/log.txt" \\
    | sed 's/ (in .*//; s/ \\[.*\\]$//; s/, Duration.*//; s/ [^ ]*\\/\\([A-Za-z.]*\\)/ \\1/; s/dll\\. Make.*/dll./; s/^  *//; s/   */ /g'
  return $CODE
}
`
const tests = (price: number, withTests = true) => quietDotnet + file('Tests.csproj', testProject)
  + file('Menu.cs', `public class Menu { public static int TeaPrice => ${price}; }`)
  + (withTests ? file('MenuTests.cs', `public class MenuTests
{
    [Fact]
    public void Tea_costs_2() => Assert.Equal(2, Menu.TeaPrice);
}`) : '')
const built = 'dotnet restore\ndotnet build --no-restore\n'

// ---- part 2 ----

const top = `name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

permissions:
  contents: read`
const steps = `      - uses: actions/checkout@v7
      - uses: actions/setup-dotnet@v6
        with:
          dotnet-version: 10.0.x
      - run: dotnet restore
      - run: dotnet build --no-restore
      - run: dotnet test --no-build`
const testJob = `jobs:
  test:
    runs-on: ubuntu-latest
    steps:
${steps}`

const lines: Part = {
  title: { az: 'workflow: sətir-sətir', en: 'a workflow, line by line' },
  paragraphs: [
    {
      az: 'workflow repository-də `.github/workflows` qovluğunda duran YAML faylıdır, məsələn `ci.yml`. YAML-ı “konteynerləşdirmə” dərsindən tanıyırsan: nəyin nəyin içində olduğunu sətrin əvvəlindəki boşluqlar deyir.',
      en: 'a workflow is a YAML file in the folder `.github/workflows` of your repository, for example `ci.yml`. you know YAML from the lesson “containerization”: the spaces at the start of a line say what is inside what.',
    },
    {
      az: '`on` nə vaxt işə düşdüyünü deyir: `main`-ə push olanda və ya `main`-ə pull request açılanda, yenilənəndə. `jobs` işlərin siyahısıdır, burada bir iş var: `test`. `runs-on` onun işləyəcəyi maşını, yəni runner-i seçir. `steps` addımlardır, yuxarıdan aşağı işləyir.',
      en: '`on` says when it starts: on a push to `main`, or when a pull request to `main` is opened or updated. `jobs` is the list of jobs, and there is one here: `test`. `runs-on` picks the machine it runs on, the runner. the `steps` run from top to bottom.',
    },
    {
      az: 'addım iki cür olur. `run` terminal əmridir. `uses` isə hazır addımdır, ona action deyirlər: `actions/checkout` kodu runner-ə gətirir, `actions/setup-dotnet` lazım olan SDK-nı qurur, `with` ona ayar verir. `@v7` action-ın versiyasıdır.',
      en: 'there are two kinds of steps. `run` is a terminal command. `uses` is a ready-made step, called an action: `actions/checkout` brings the code to the runner, `actions/setup-dotnet` installs the SDK you need, and `with` gives it a setting. `@v7` is the version of the action.',
    },
    {
      az: 'dürüst olaq: workflow yalnız GitHub-da işləyir, ona görə bu dərsdəki workflow-lar göstərilir, işlədilmir. sətirləri 29 dekabr 2026-da GitHub-un rəsmi sənədləri ilə tutuşdurmuşuq. içindəki `dotnet` əmrlərini isə burada həqiqətən işlətmişik. onlar layihə və ya solution faylını repository-nin kök qovluğunda axtarır.',
      en: 'to be honest: a workflow only runs on GitHub, so the workflows in this lesson are shown, not run. we compared their lines with GitHub’s official docs on 29 December 2026. the `dotnet` commands inside them we really ran here. they look for the project or solution file in the root folder of the repository.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo faylı hissə-hissə oxuyur.', en: 'samo reads the file piece by piece.' },
  choices: [
    {
      label: { az: 'nə vaxt?', en: 'when?' },
      mood: 'calm',
      says: { az: 'zəng çalınanda. yoxsa yatıram.', en: 'when the bell rings. until then i sleep.' },
      example: workflow(top),
      meaning: {
        az: '`name` GitHub-da görünən addır. `permissions` workflow-un repository-də nə edə biləcəyini deyir: burada yalnız kodu oxumaq. buna 4-cü hissədə qayıdacağıq.',
        en: '`name` is the name you see on GitHub. `permissions` says what the workflow may do in the repository: here it may only read the code. we come back to this in part 4.',
      },
      Picture: When,
    },
    {
      label: { az: 'harada və nə?', en: 'where and what?' },
      mood: 'smug',
      says: { az: 'boş mətbəx. qazanı da özümlə gətirirəm.', en: 'an empty kitchen. i bring my own pot.' },
      example: workflow(testJob),
      meaning: {
        az: 'faylın davamıdır. maşın təmiz gəlir, ona görə əvvəl kodu, sonra SDK-nı istəyirik. `ubuntu-latest` GitHub-un verdiyi Linux maşınıdır, `10.0.x` isə “10.0-ın ən təzəsi”.',
        en: 'this is the rest of the file. the machine arrives clean, so first we ask for the code and then for the SDK. `ubuntu-latest` is a Linux machine from GitHub, and `10.0.x` means “the newest 10.0”.',
      },
      Picture: What,
    },
    {
      label: { az: 'eyni əmrlər öz kompüterində', en: 'the same commands on your computer' },
      mood: 'happy',
      says: { az: 'evdə də belə qaynayır. sehr yoxdur.', en: 'it boils the same way at home. no magic.' },
      example: terminal(tests(2) + shortTests, 'dotnet restore\ndotnet build --no-restore\ndotnet test --no-build', 'Restored Tests.csproj\nBuild succeeded.\nPassed! - Failed: 0, Passed: 1, Skipped: 0, Total: 1'),
      meaning: {
        az: 'CI sehr deyil: sənin yazdığın əmrləri başqa maşında təkrar edir. `--no-restore` və `--no-build` əvvəlki addımın işini ikinci dəfə görməməkdir. push-dan əvvəl bunları özün də işlət. (cavabı qısaltmışıq.)',
        en: 'CI is not magic: it repeats the commands you know on another machine. `--no-restore` and `--no-build` mean “don’t do the work of the step before again”. run them yourself before you push. (the answer is shortened.)',
      },
      Picture: SameCommands,
    },
  ],
}

// ---- part 3 ----

const testAndCode = 'dotnet test --no-build\necho "exit code: $?"'

const red: Part = {
  title: { az: 'qırmızı işıq nəyi saxlayır?', en: 'what does a red light stop?' },
  paragraphs: [
    {
      az: '“DevOps nədir?” dərsindən bilirsən: hər əmr exit code qaytarır, 0 “alındı” deməkdir. runner də ona baxır. bir addım 0-dan başqa kod qaytarsa, sonrakı addımlar adətən işləmir və job qırmızı olur.',
      en: 'you know from the lesson “what is DevOps?” that every command returns an exit code, and that 0 means “it worked”. the runner looks at it too. when a step returns something other than 0, the next steps usually don’t run, and the job turns red.',
    },
    {
      az: 'nəticə pull request-də check kimi görünür: yaşıl və ya qırmızı. amma qırmızı check özlüyündə merge-i bağlamır! bunun üçün repository-nin ayarlarında `main` branch-ini qoruyub həmin check-i məcburi (required status check) etməlisən. hansı repository-lərdə mümkün olduğu GitHub planından asılıdır.',
      en: 'the result appears in the pull request as a check: green or red. but a red check alone does not block the merge! for that you have to protect the branch `main` in the settings of the repository and make this check a required status check. for which repositories this is possible depends on the GitHub plan.',
    },
    {
      az: 'yaşıl işıq isə yalnız “yoxladığımız şeylər keçdi” deməkdir. testin baxmadığı səhvi CI da görmür. işıq qırmızı olanda onu söndürmə: addımın altında `continue-on-error: true` yazsan, o yıxılsa da job yaşıl qala bilər və iş davam edər. əvvəl səbəbi tap.',
      en: 'and a green light only means “what we checked has passed”. CI does not see a mistake that no test looks at. when the light is red, don’t switch it off: with `continue-on-error: true` under a step, the job can stay green and go on although the step failed. find the reason first.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran işığa yox, ifadələrə baxır. test deyir ki, çay 2 manatdır.', en: 'kamran does not trust the light, he reads the statements. the test says a tea costs 2.' },
  choices: [
    {
      label: { az: 'test keçir', en: 'the test passes' },
      mood: 'calm',
      says: { az: 'ifadələr üst-üstə düşür. keçin.', en: 'the statements match. go on.' },
      example: terminal(tests(2) + built + shortTests, testAndCode, 'Passed! - Failed: 0, Passed: 1, Skipped: 0, Total: 1\nexit code: 0'),
      meaning: {
        az: '`$?` əvvəlki əmrin exit code-udur. 0: növbəti addım başlaya bilər.',
        en: '`$?` is the exit code of the command before. it is 0, so the next step can start.',
      },
      Picture: Green,
    },
    {
      label: { az: 'test yıxılır', en: 'the test fails' },
      mood: 'furious',
      says: { az: 'dayan! çay üç manat olub! heç kim çıxmır!', en: 'stop! tea costs three now! nobody leaves!' },
      example: terminal(tests(3) + built + shortTests, testAndCode, 'Failed MenuTests.Tea_costs_2\nExpected: 2\nActual: 3\nFailed! - Failed: 1, Passed: 0, Skipped: 0, Total: 1\nexit code: 1'),
      meaning: {
        az: 'kimsə qiyməti 3 yazıb. exit code 1 oldu: job burada dayanır, sonrakı addım, məsələn publish, işləmir.',
        en: 'somebody made the price 3. the exit code is 1: the job stops here, and a later step, like a publish, does not run.',
      },
      Picture: Red,
    },
    {
      label: { az: 'heç bir test yoxdur', en: 'there are no tests at all' },
      mood: 'shocked',
      says: { az: 'şahid yoxdur, amma işıq yaşıldır?! çox şübhəli!', en: 'no witness, and the light is green?! very suspicious!' },
      example: terminal(tests(3, false) + built + shortTests, testAndCode, 'No test is available in Tests.dll.\nexit code: 0'),
      meaning: {
        az: 'diqqət: test tapılmadı, exit code isə 0-dır! yəni yaşıl işıq bəzən “heç nə yoxlanmadı” deməkdir. log-da neçə test işlədiyinə bax.',
        en: 'careful: no test was found, and the exit code is still 0! so a green light sometimes means “nothing was checked”. look into the log to see how many tests ran.',
      },
      Picture: NoTests,
    },
    {
      label: same('`continue-on-error: true`'),
      mood: 'smug',
      says: { az: 'lampanı boyayıblar. mənim gözümdən qaçmaz.', en: 'they painted the lamp. i noticed.' },
      example: workflow(`      - run: dotnet test --no-build
        continue-on-error: true
      - run: dotnet publish -o out`),
      meaning: {
        az: 'bu sətir “addım yıxılsa da, davam et” deməkdir: job yaşıl qala bilər, publish də işləyər. vacib olmayan addım üçün yarayır, testlər üçün yox.',
        en: 'this line means “go on even if the step fails”: the job can stay green, and the publish runs too. that is fine for a step that is not important, but not for the tests.',
      },
      Picture: LooksGreen,
    },
  ],
}

// ---- part 4 ----

const checkoutId = '3d3c42e5aac5ba805825da76410c181273ba90b1'

const trust: Part = {
  title: { az: 'secret, icazə və yad kod', en: 'secrets, permissions and other people’s code' },
  paragraphs: [
    {
      az: 'workflow faylı kodla birlikdə repository-dədir, ona görə açarı ora yazmaq olmaz. açar GitHub-da repository-nin ayarlarında secret kimi saxlanır, workflow onu `${{ secrets.TEA_KEY }}` ilə götürür. `${{ … }}` “bu yerə dəyəri qoy” deməkdir.',
      en: 'the workflow file is in the repository with the code, so a key must not be written there. the key is kept as a secret in the settings of the repository on GitHub, and the workflow gets it with `${{ secrets.TEA_KEY }}`. `${{ … }}` means “put the value here”.',
    },
    {
      az: 'GitHub log-da secret-i `***` ilə örtməyə çalışır, amma buna zəmanət vermir: məsələn, açar başqa şəklə salınsa, örtülməyə bilər. onu heç vaxt çap etmə. repository-yə yaza bilən adam workflow vasitəsilə secret-ə də çata bilər. fork-dan, yəni yad nüsxədən gələn pull request-ə isə adi halda secret-lər verilmir.',
      en: 'GitHub tries to cover a secret with `***` in the log, but it does not promise that this always works: if the key was changed into another form, for example, it may slip through. never print it. whoever can write to the repository can also reach its secrets through a workflow. a pull request from a fork, somebody else’s copy, normally gets no secrets.',
    },
    {
      az: 'GitHub hər job-a özü də bir müvəqqəti açar verir: `GITHUB_TOKEN`. onun nə edə biləcəyini `permissions` deyir. orada nəsə yazmısansa, yazmadıqların bağlanır. işə lazım olan ən az icazəni ver: icazəsi az olan açar oğurlansa, az zərər verir.',
      en: 'GitHub also gives every job a temporary key of its own: `GITHUB_TOKEN`. `permissions` says what this key may do. once you name something there, whatever you did not name is closed. give the smallest permission that is enough: a weak key does less harm when it is stolen.',
    },
    {
      az: 'action isə sənin pipeline-ında işləyən yad koddur. `@v7` tag-dir, tag-i isə sahibi başqa commit-ə köçürə bilər. commit-in tam id-si isə həmişə eyni kodu göstərir. dependency-lər haqqında bu mövzu daha geniş “secret-lər, konfiqurasiya və dependency təhlükəsizliyi” dərsindədir.',
      en: 'and an action is somebody else’s code that runs in your pipeline. `@v7` is a tag, and its owner can move a tag to another commit. the full id of a commit always points to the same code. the bigger story about dependencies is in the lesson “secrets, configuration and dependency security”.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə açarları paylayır. kimə nə düşür?', en: 'lalə hands out the keys. who gets what?' },
  choices: [
    {
      label: { az: 'secret-i vermək', en: 'handing over a secret' },
      mood: 'calm',
      says: { az: 'qulağına deyirəm. ucadan təkrarlama!', en: 'i whisper it to you. don’t say it out loud!' },
      example: workflow(`      - run: sh check-menu.sh
        env:
          TEA_KEY: \${{ secrets.TEA_KEY }}`),
      meaning: {
        az: '`env` bu addıma environment variable verir. açarı yalnız ona lazım olan addım görür, bütün job yox. faylda isə yalnız secret-in adı var.',
        en: '`env` gives this step an environment variable. only the step that needs the key sees it, not the whole job. and the file only contains the name of the secret.',
      },
      Picture: KeyInBox,
    },
    {
      label: { az: 'ən az icazə', en: 'the smallest permission' },
      mood: 'smug',
      says: { az: 'menyuya baxmaq olar. karandaşı ver bura.', en: 'you may read the menu. give me the pencil.' },
      example: workflow('permissions:\n  contents: read'),
      meaning: {
        az: '`contents` repository-nin içidir, `read` isə oxumaq. adı çəkilməyən icazələr, məsələn issue yazmaq, bağlıdır. test üçün bundan artığı adətən lazım olmur.',
        en: '`contents` is what is in the repository, and `read` means reading. permissions that are not named, like writing issues, are closed. tests usually need nothing more.',
      },
      Picture: OnlyRead,
    },
    {
      label: { az: 'action tag ilə', en: 'an action with a tag' },
      mood: 'shocked',
      says: { az: 'qapıdakı ad həminkidir, içəridəki başqası!', en: 'the same name on the door, but another person inside!' },
      example: workflow('- uses: actions/checkout@v7'),
      meaning: {
        az: 'rahatdır: düzəlişlər özü gəlir. amma tag köçəndə sənin pipeline-ında artıq başqa kod işləyir və sən heç nə dəyişməmisən.',
        en: 'this is comfortable: repairs arrive by themselves. but when the tag moves, other code runs in your pipeline, and you have not changed anything.',
      },
      Picture: MovingTag,
    },
    {
      label: { az: 'action tam id ilə', en: 'an action with the full id' },
      mood: 'happy',
      says: { az: 'barmaq izinə baxdım. həmin adamdır.', en: 'i checked the fingerprint. it’s them.' },
      example: workflow(`- uses: actions/checkout@${checkoutId} # v7.0.1`),
      meaning: {
        az: 'bu id 29 dekabr 2026-da `v7.0.1`-in commit-i idi, `#`-dan sonrası insan üçün qeyddir. əvəzində yeniləməni özün etməlisən. yad action-larda bu, xüsusilə vacibdir.',
        en: 'on 29 December 2026 this id was the commit of `v7.0.1`, and what comes after `#` is a note for people. in return, you have to do the updates yourself. this matters most for actions of people you don’t know.',
      },
      Picture: FixedId,
    },
  ],
}

// ---- part 5 ----

const deployJob = (before: string) => `  deploy:
${before}    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: sh deploy.sh "$GITHUB_SHA"`
const onlyMain = "    if: github.ref == 'refs/heads/main'\n"

const delivery: Part = {
  title: { az: 'CD: son qapını kim açır?', en: 'CD: who opens the last door?' },
  paragraphs: [
    {
      az: 'CD iki şeyin qısaltmasıdır. continuous delivery: hər yaxşı dəyişiklik buraxılmağa hazır vəziyyətə gətirilir, son düyməni isə insan basır. continuous deployment: insan da yoxdur, bütün yoxlamalardan keçən dəyişiklik özü production-a gedir.',
      en: 'CD is short for two things. continuous delivery: every good change is made ready for release, and a person presses the last button. continuous deployment: there is no such person, and a change that passes all the checks goes to production by itself.',
    },
    {
      az: 'workflow-da deployment ayrıca job olur. job-lar isə adi halda paralel, yəni eyni vaxtda işləyir! `needs: test` “`test` uğurla bitməyincə başlama” deməkdir. `if` şərtdir: `github.ref` hansı branch-də olduğunu deyir, ona görə pull request-lər deploy olunmur.',
      en: 'in a workflow the deployment is a job of its own. but jobs normally run in parallel, at the same time! `needs: test` means “don’t start before `test` has finished well”. `if` is a condition: `github.ref` says which branch this is, so pull requests are not deployed.',
    },
    {
      az: '`environment: production` job-u GitHub-dakı “production” adlı mühitə bağlayır. orada qayda qoymaq olar: məsələn, seçilmiş adam təsdiq etməyincə job gözləsin. bu qaydanın hansı repository-də açıldığı da GitHub planından asılıdır.',
      en: '`environment: production` connects the job to an environment called “production” on GitHub. you can set rules there: for example, the job waits until a chosen person approves it. for which repositories this rule is available depends on the GitHub plan too.',
    },
    {
      az: 'hansı daha yaxşıdır? testlərinə, müşahidəyə və geri qayıtma yoluna nə qədər güvəndiyindən asılıdır. çoxları delivery ilə başlayır.',
      en: 'which one is better? it depends on how much you trust your tests, your monitoring and your way back. many start with delivery.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'test bitdi. çayı süfrəyə kim aparır?', en: 'the test is over. who carries the tea to the table?' },
  choices: [
    {
      label: same('continuous deployment'),
      mood: 'happy',
      says: { az: 'dadına baxdım, yaxşıdır, getdi!', en: 'tasted it, it’s good, off it goes!' },
      example: workflow(deployJob(`    needs: test\n${onlyMain}`)),
      meaning: {
        az: '`deploy` `jobs`-un altında, `test`-in yanındadır. test yaşıldırsa və branch `main`-dirsə, deployment özü başlayır. `$GITHUB_SHA` commit-in id-sidir, `deploy.sh`-in içinə növbəti hissədə baxacağıq. o, GitHub-un maşınında işləyir: əsl script serverə `secrets`-dəki açarla qoşulmalıdır.',
        en: '`deploy` stands under `jobs`, next to `test`. if the test is green and the branch is `main`, the deployment starts by itself. `$GITHUB_SHA` is the id of the commit, and we look into `deploy.sh` in the next part. it runs on GitHub’s machine: a real script has to reach your server with a key from `secrets`.',
      },
      Picture: Automatic,
    },
    {
      label: same('continuous delivery'),
      mood: 'calm',
      says: { az: 'hazırdır. icazə ver, aparım.', en: 'it’s ready. say yes, and i’ll take it.' },
      example: workflow(deployJob(`    needs: test\n${onlyMain}    environment: production\n`)),
      meaning: {
        az: 'faylda yalnız bir sətir artıb. gözləməni isə GitHub-dakı qayda yaradır: “production” mühitinə təsdiq edən adam yazılmayıbsa, job dayanmadan keçir.',
        en: 'only one line was added to the file. it is the rule on GitHub that makes it wait: if nobody is named as a reviewer for the environment “production”, the job goes through without a stop.',
      },
      Picture: Approval,
    },
    {
      label: { az: '`needs` olmadan', en: 'without `needs`' },
      mood: 'shocked',
      says: { az: 'hələ dadına baxırdım! kim apardı?!', en: 'i was still tasting it! who took it?!' },
      example: workflow(deployJob(onlyMain)),
      meaning: {
        az: '`test` və `deploy` eyni vaxtda başlayır. test sonda qırmızı ola bilər, amma pozuq versiya artıq production-dadır.',
        en: '`test` and `deploy` start at the same time. the test may turn red in the end, but the broken version is already in production.',
      },
      Picture: NoNeeds,
    },
  ],
}

// ---- part 6 ----

const deployScript = `NEW=$1
OLD=$(cat live.txt)
echo "$NEW" > live.txt
if sh health.sh; then
  echo "live: $NEW"
else
  echo "$OLD" > live.txt
  echo "$NEW is sick, back to $OLD"
  exit 1
fi`
const server = (live: string) => file('deploy.sh', deployScript) + file('health.sh', '[ "$(cat live.txt)" != v3 ]') + `echo ${live} > live.txt\n`

const back: Part = {
  title: { az: 'geri qayıtmaq da pipeline-ın işidir', en: 'going back is a job for the pipeline too' },
  paragraphs: [
    {
      az: 'testlər keçdi, amma versiya production-da xəstələndi, yəni düzgün işləmir. “DevOps nədir?” dərsindəki rollback-i burada avtomat edirik: deployment özü sağlamlığı yoxlayır, alınmasa, köhnə versiyanı qaytarır.',
      en: 'the tests passed, but the version got sick in production. here we automate the rollback from the lesson “what is DevOps?”: the deployment checks the health by itself, and if that fails, it brings the old version back.',
    },
    {
      az: 'skriptdə `$1` ona verilən birinci sözdür: yeni versiyanın adı. `OLD=$(cat live.txt)` indi işləyən versiyanı yadda saxlayır. `if sh health.sh; then` “yoxlama 0 qaytarsa” deməkdir, `exit 1` isə job-u qırmızı edir ki, komanda xəbər tutsun.',
      en: 'in the script, `$1` is the first word you give it: the name of the new version. `OLD=$(cat live.txt)` remembers the version that is running now. `if sh health.sh; then` means “if the check returns 0”, and `exit 1` turns the job red, so that the team finds out.',
    },
    {
      az: 'burada serverin rolunu bir fayl oynayır: `live.txt` işləyən versiyanın adıdır, `health.sh` isə `v3`-ü xəstə sayır. əsl skript image-i və ya publish qovluğunu dəyişər, sonra saytın health check ünvanını çağırardı. məntiq eynidir.',
      en: 'here a file plays the server: `live.txt` holds the name of the running version, and `health.sh` calls `v3` sick. a real script would swap the image or the published folder and then call the health check address of the site. the logic is the same.',
    },
    {
      az: 'iki şərt var: köhnə versiya hələ əlinin altında olmalıdır və yeni kod dəyişdiyi data-nı köhnə kod da oxuya bilməlidir. database sxemi dəyişibsə, bunu “migration-lar və database sxeminin dəyişməsi” dərsindəki kimi əvvəlcədən düşün.',
      en: 'there are two conditions: the old version must still be at hand, and the old code must be able to read the data that the new code has changed. if the database schema changed, plan this before, like in the lesson “migrations and database schema evolution”.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud yeni versiyanın dadına baxır. indi `v1` və ya `v2` işləyir.', en: 'noxud tastes the new version. `v1` or `v2` is running at the moment.' },
  choices: [
    {
      label: same('`sh deploy.sh v2`'),
      mood: 'happy',
      says: { az: 'yedim, sağam! buraxın!', en: 'i ate it, i’m fine! let it out!' },
      example: terminal(server('v1'), 'cat deploy.sh\nsh deploy.sh v2', 'NEW=$1\nOLD=$(cat live.txt)\necho "$NEW" > live.txt\nif sh health.sh; then\n  echo "live: $NEW"\nelse\n  echo "$OLD" > live.txt\n  echo "$NEW is sick, back to $OLD"\n  exit 1\nfi\nlive: v2'),
      meaning: {
        az: 'əvvəl skriptin özü, axırıncı sətirdə onun cavabı. `v2` sağlamdır və qalır.',
        en: 'first the script itself, and in the last line its answer. `v2` is healthy and stays.',
      },
      Picture: Healthy,
    },
    {
      label: same('`sh deploy.sh v3`'),
      mood: 'crying',
      says: { az: 'qarnım! köhnəsini qaytarın!', en: 'my belly! bring back the old one!' },
      example: terminal(server('v2'), 'cat health.sh\nsh deploy.sh v3\necho "exit code: $?"\ncat live.txt', '[ "$(cat live.txt)" != v3 ]\nv3 is sick, back to v2\nexit code: 1\nv2'),
      meaning: {
        az: 'birinci sətir `health.sh`-in içidir: “`live.txt`-də `v3` yazılmayıbsa, 0 qaytar”. yoxlama alınmadı, skript `v2`-ni qaytardı və 1 ilə bitdi: istifadəçilər köhnə versiyadadır, komanda isə qırmızı işığı görür. yoxlama gedən anlarda bəzi qonaqlar `v3`-ü görmüş ola bilər.',
        en: 'the first line is what `health.sh` contains: “return 0 if `live.txt` does not say `v3`”. the check failed, the script brought `v2` back and ended with 1: the users are on the old version, and the team sees a red light. while the check was running, some guests may have seen `v3`.',
      },
      Picture: BackAgain,
    },
    {
      label: { az: 'əl ilə, düymədən', en: 'by hand, with a button' },
      mood: 'smug',
      says: { az: 'səhv düyməni yemişdim. indi düzü var.', en: 'last time i ate the button. here is a new one.' },
      example: workflow(`on:
  workflow_dispatch:
    inputs:
      version:
        required: true

permissions:
  contents: read

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: sh deploy.sh "$VERSION"
        env:
          VERSION: \${{ inputs.version }}`),
      meaning: {
        az: 'problem gec üzə çıxanda bu lazım olur. `workflow_dispatch` GitHub-da düymə açır, `inputs` soruşur: hansı versiya? sən `v1` yazırsan. dəyəri `run`-ın içinə birbaşa yox, `env` ilə veririk: insanın yazdığı mətn əmrə çevrilməsin.',
        en: 'you need this when a problem shows up late. `workflow_dispatch` makes a button on GitHub, and `inputs` asks: which version? you type `v1`. we pass the value through `env` and don’t put it straight into `run`, so that text typed by a person can’t turn into a command.',
      },
      Picture: ByHand,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'clean-machine', idea: 'ci',
    question: { az: 'build səndə alınır, CI-da isə “fayl tapılmadı” xətası var. ən ehtimallı səbəb hansıdır?', en: 'the build works on your computer, but CI says that a file was not found. what is the most likely reason?' },
    options: [
      { az: 'faylı commit etməmisən', en: 'you did not commit the file' },
      { az: 'CI kodu çox sürətlə oxuyur', en: 'CI reads the code too fast' },
      { az: 'kompüterindəki SDK işləmir', en: 'the SDK on your computer is broken' },
      { az: 'CI yalnız köhnə commit-ləri görür', en: 'CI only sees old commits' },
    ],
    explanation: { az: 'CI təmiz maşında yalnız repository-də olanı görür.', en: 'on its clean machine, CI only sees what is in the repository.' },
  },
  {
    kind: 'choice', id: 'uses-or-run', idea: 'workflow',
    question: { az: 'bu iki addımın fərqi nədir?', en: 'what is the difference between these two steps?' },
    example: { language: 'text', code: '- uses: actions/checkout@v7\n- run: dotnet build' },
    options: [
      { az: '`uses` hazır action-dır, `run` terminal əmri', en: '`uses` is a ready-made action, `run` a terminal command' },
      { az: '`uses` testdir, `run` isə deployment', en: '`uses` is a test, `run` is a deployment' },
      { az: '`uses` səndə işləyir, `run` GitHub-da', en: '`uses` runs on your computer, `run` on GitHub' },
      { az: 'fərq yoxdur, ikisi də əmrdir', en: 'there is none, both are commands' },
    ],
    explanation: { az: 'checkout kodu runner-ə gətirir, sonra `dotnet build` orada adi əmr kimi işləyir.', en: 'checkout brings the code to the runner, and then `dotnet build` runs there like any command.' },
  },
  {
    kind: 'choice', id: 'when-on', idea: 'workflow',
    question: { az: 'workflow-da yalnız bu yazılıb. o nə vaxt işə düşür?', en: 'this is all the workflow says about it. when does it start?' },
    example: { language: 'text', code: 'on:\n  pull_request:\n    branches: [main]' },
    options: [
      { az: '`main`-ə pull request açılanda', en: 'when a pull request to `main` is opened' },
      { az: 'istənilən branch-ə push olanda', en: 'on a push to any branch' },
      { az: 'hər gecə, özü', en: 'every night, by itself' },
      { az: 'kimsə GitHub-da düymə basanda', en: 'when somebody presses a button on GitHub' },
    ],
    explanation: { az: '`on` hadisəni, `branches` isə pull request-in hədəf branch-ini deyir. yenilənəndə də işləyir.', en: '`on` names the event, and `branches` the branch that the pull request goes to. it also runs when the request is updated.' },
  },
  {
    kind: 'choice', id: 'step-fails', idea: 'red-check',
    question: { az: 'job-da üç addım var. ikincisi exit code 1 qaytardı, əlavə ayar yoxdur. üçüncü addıma nə olur?', en: 'a job has three steps. the one in the middle returns exit code 1, and there is no extra setting. what happens to the last step?' },
    options: [
      { az: 'işləmir, job qırmızı olur', en: 'it does not run, and the job is red' },
      { az: 'işləyir, job yaşıl olur', en: 'it runs, and the job is green' },
      { az: 'birinci addımla birlikdə təkrar olunur', en: 'it is repeated together with the first step' },
      { az: 'ayrıca maşında işə düşür', en: 'it starts on a separate machine' },
    ],
    explanation: { az: '0-dan başqa kod “alınmadı” deməkdir və job adətən orada dayanır.', en: 'a code other than 0 means “it did not work”, and the job usually stops there.' },
  },
  {
    kind: 'choice', id: 'block-merge', idea: 'red-check',
    question: { az: 'check qırmızıdır, amma kimsə pull request-i yenə də merge etdi. nə çatışmırdı?', en: 'the check was red, but somebody merged the pull request anyway. what was missing?' },
    options: [
      { az: '`main`-də məcburi status check', en: 'a required status check on `main`' },
      { az: 'workflow-da daha çox addım', en: 'more steps in the workflow' },
      { az: '`.github/workflows` qovluğunda ikinci fayl', en: 'another file in `.github/workflows`' },
      { az: 'job-da daha güclü maşın', en: 'a stronger machine for the job' },
    ],
    explanation: { az: 'check yalnız xəbər verir. merge-i qorunan branch-in qaydası bağlayır.', en: 'a check only reports. it is the rule of the protected branch that blocks the merge.' },
  },
  {
    kind: 'choice', id: 'where-key', idea: 'trust',
    question: { az: 'workflow-a API açarı lazımdır. açarın özü harada durmalıdır?', en: 'a workflow needs an API key. where should the key itself be?' },
    options: [
      { az: 'GitHub-un secret-lərində', en: 'in the secrets on GitHub' },
      { az: 'workflow faylında, `env` altında', en: 'in the workflow file, under `env`' },
      { az: 'repository-də, `.env` faylında', en: 'in the repository, in a file `.env`' },
      { az: 'job-un log-unda', en: 'in the log of the job' },
    ],
    explanation: { az: 'fayl repository-dədir və hamı onu oxuyur. ona görə faylda yalnız `${{ secrets.… }}` adı durur.', en: 'the file is in the repository, where others read it. so the file only has the name, `${{ secrets.… }}`.' },
  },
  {
    kind: 'choice', id: 'delivery-or-deployment', idea: 'cd',
    question: { az: 'komandada hər yaxşı dəyişiklik özü hazırlanır, production-a isə nərgiz “hə” deyəndən sonra gedir. bu nədir?', en: 'in a team every good change is made ready by itself, but it goes to production only after nərgiz says “yes”. what is this?' },
    options: [same('continuous delivery'), same('continuous deployment'), same('rollback'), same('required status check')],
    explanation: { az: 'son düyməni insan basırsa, delivery-dir. insan yoxdursa, deployment.', en: 'if a person presses the last button, it is delivery. without that person it is deployment.' },
  },
  {
    kind: 'choice', id: 'needs', idea: 'cd',
    question: { az: '`deploy` yalnız `check` adlı job uğurla bitəndən sonra başlamalıdır. ona hansı sətir lazımdır?', en: '`deploy` must only start after the job called `check` has finished well. which line does it need?' },
    options: [same('`needs: check`'), same('`runs-on: check`'), same('`uses: check`'), same('`environment: check`')],
    explanation: { az: '`needs` olmasa, job-lar paralel işləyir və pozuq kod da çıxa bilər.', en: 'without `needs`, jobs run in parallel, and broken code could go out too.' },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-ci', idea: 'ci',
    question: { az: 'continuous integration nədir?', en: 'what is continuous integration?' },
    options: [
      { az: 'dəyişiklikləri tez-tez birləşdirib hər dəfə avtomatik yoxlamaq', en: 'merging changes often and checking them automatically each time' },
      { az: 'bütün dəyişiklikləri ayın sonunda bir dəfəyə birləşdirmək', en: 'merging all the changes at once at the end of the month' },
      { az: 'hər dəyişikliyi yoxlamadan production-a göndərmək', en: 'sending each change to production without a check' },
    ],
    explanation: { az: 'problem təzə olanda görünür, onda səbəbi də daha tez tapılır.', en: 'a problem shows up while it is fresh, and then you find its reason sooner.' },
  },
  {
    kind: 'choice', id: 'k-green', idea: 'red-check',
    question: { az: 'yaşıl check nəyi sübut edir?', en: 'what does a green check prove?' },
    options: [
      { az: 'yalnız yoxlanan şeylərin keçdiyini', en: 'only that what was checked has passed' },
      { az: 'proqramda heç bir səhv olmadığını', en: 'that the program has no mistakes at all' },
      { az: 'versiyanın artıq production-da olduğunu', en: 'that the version is already in production' },
    ],
    explanation: { az: 'heç bir test olmayanda da `dotnet test` 0 qaytardı.', en: '`dotnet test` even returned 0 when there was no test at all.' },
  },
  {
    kind: 'choice', id: 'k-permissions', idea: 'trust',
    question: { az: 'niyə `permissions: contents: read` yazırıq?', en: 'why do we write `permissions: contents: read`?' },
    options: [
      { az: 'açar oğurlansa, az zərər versin deyə', en: 'so that a stolen key can do less harm' },
      { az: 'workflow daha tez işləsin deyə', en: 'so that the workflow runs faster' },
      { az: 'kodu heç kim oxuya bilməsin deyə', en: 'so that nobody can read the code' },
    ],
    explanation: { az: 'job-un `GITHUB_TOKEN`-i yalnız adı çəkilən işləri görə bilir.', en: 'the `GITHUB_TOKEN` of the job can only do what is named there.' },
  },
  {
    kind: 'choice', id: 'k-rollback', idea: 'rollback',
    question: { az: 'deployment-dən sonra health check alınmadı. yaxşı pipeline nə edir?', en: 'the health check fails after a deployment. what does a good pipeline do?' },
    options: [
      { az: 'köhnə versiyanı qaytarır və qırmızı yanır', en: 'it brings back the old version and turns red' },
      { az: 'köhnə versiyanı silir və yaşıl yanır', en: 'it deletes the old version and turns green' },
      { az: 'health check-i söndürüb davam edir', en: 'it switches the health check off and goes on' },
    ],
    explanation: { az: 'istifadəçilər işlək versiyaya qayıdır, komanda isə problemdən xəbər tutur.', en: 'the users are back on a version that works, and the team hears about the problem.' },
  },
]

// ---- the game ----

const taped = (extra: string) => `jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-dotnet@v6
        with:
          dotnet-version: 10.0.x
      - run: dotnet test
${extra}
  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: sh deploy.sh "$GITHUB_SHA"`

export const lesson: Lesson = {
  mainIdea: {
    az: 'pipeline hər dəyişikliyi təmiz maşında yoxlayır, qırmızı olanı saxlayır, yaxşısını isə eyni yolla production-a aparır, lazım olsa, geri də qaytarır.',
    en: 'a pipeline checks every change on a clean machine, stops the red ones, takes the good ones to production in the same way each time, and brings them back if needed.',
  },
  opening: {
    cast: { left: 'kamran', behind: 'noxud', right: 'xezri' },
    Props: DoorProps,
    shots: [
      { seconds: 2, speaker: 'kamran', text: { az: 'dayan! yoxlanmamış çay bu qapıdan keçmir!', en: 'halt! no unchecked tea gets through this door!' }, moods: { kamran: 'smug', noxud: 'calm', xezri: 'happy' } },
      { seconds: 1.8, speaker: 'xezri', text: { az: 'mən pəncərədən keçdim.', en: 'i took the window.' }, moods: { xezri: 'smug', kamran: 'shocked', noxud: 'calm' } },
      { seconds: 1.8, speaker: 'kamran', text: { az: 'bəs yoxlamaya kim baxırdı?!', en: 'and who was watching the test?!' }, moods: { kamran: 'furious', noxud: 'smug', xezri: 'happy' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'mən. testi yedim. yaşıl idi.', en: 'me. i ate the test. it was green.' }, moods: { noxud: 'happy', kamran: 'shocked', xezri: 'shocked' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'indi mənim içimdə qırmızı yanır.', en: 'now something in me is blinking red.' }, moods: { noxud: 'crying', kamran: 'furious', xezri: 'shocked' } },
    ],
  },
  parts: [integration, lines, red, trust, delivery, back],
  mistakes: [
    {
      title: { az: 'açarı workflow faylına yazmaq', en: 'writing a key into the workflow file' },
      wrong: workflow(`      - run: sh check-menu.sh
        env:
          TEA_KEY: made-up-key-not-real`),
      right: workflow(`      - run: sh check-menu.sh
        env:
          TEA_KEY: \${{ secrets.TEA_KEY }}`),
      why: {
        az: 'fayl repository-dədir: onu oxuya bilən hər kəs açarı da görür, sonra silsən belə, Git-in tarixçəsində qalır. açarı GitHub-un secret-lərinə qoy. artıq push etmisənsə, silmək azdır: açarı dəyiş.',
        en: 'the file is in the repository: whoever can read it sees the key too, and even if you delete it later, it stays in the history of Git. put the key into the secrets on GitHub. if you have pushed it already, deleting is not enough: replace the key.',
      },
    },
    {
      title: { az: 'bir job-un fayllarını o birində axtarmaq', en: 'looking for the files of one job in another job' },
      wrong: workflow(`  build:
    runs-on: ubuntu-latest
    steps:
      # checkout and setup-dotnet
      - run: dotnet publish -o out
  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - run: ls out`),
      right: workflow(`  build:
    runs-on: ubuntu-latest
    steps:
      # checkout and setup-dotnet
      - run: dotnet publish -o out
      - uses: actions/upload-artifact@v7
        with:
          name: site
          path: out
  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v8
        with:
          name: site
          path: out
      - run: ls out`),
      why: {
        az: 'GitHub-un maşınlarında hər job öz təzə maşınında işləyir, ona görə `deploy`-da `out` qovluğu yoxdur. fayllar artifact kimi ötürülür: biri yükləyir, o biri endirir. bir faydası da var: `deploy` heç nəyi yenidən yığmır, `build` nə yığıbsa, onu da buraxır.',
        en: 'on GitHub’s machines every job runs on a fresh machine of its own, so there is no folder `out` in `deploy`. files are handed over as an artifact: one job uploads it, the other downloads it. that has another advantage: `deploy` builds nothing again, it releases exactly what `build` made.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'CI = tez-tez birləşdir, hər dəfə təmiz maşında yoxla', en: 'CI = merge often, and check on a clean machine each time' },
      { az: 'workflow: `on` nə vaxt, `runs-on` harada, `steps` nə', en: 'a workflow: `on` is when, `runs-on` is where, `steps` is what' },
      { az: 'exit code 0-dan fərqlidirsə, job dayanır', en: 'when an exit code is not 0, the job stops' },
      { az: 'qırmızı check merge-i yalnız məcburi edilibsə bağlayır', en: 'a red check only blocks a merge if it is required' },
      { az: 'açar `secrets`-də, icazə mümkün qədər az, yad action tam id ilə', en: 'keys in `secrets`, the smallest permission, other people’s actions with a full id' },
      { az: '`needs` olmasa, job-lar paralel işləyir', en: 'without `needs`, jobs run in parallel' },
      { az: 'delivery: düyməni insan basır. deployment: özü gedir', en: 'delivery: a person presses the button. deployment: it goes by itself' },
      { az: 'geri qayıtma yolunu lazım olmamışdan qabaq qur', en: 'build the way back before you need it' },
    ],
  },
  game: {
    kind: 'bug',
    task: {
      az: 'test yıxıldı, amma job yaşıl qaldı və pozuq versiya production-a getdi. günahkar hansı sətirdir? (workflow göstərilir, işlədilmir.)',
      en: 'a test failed, but the job stayed green, and the broken version went to production. which line is guilty? (the workflow is shown, not run.)',
    },
    example: workflow(taped('        continue-on-error: true')),
    bugLine: 10,
    explanation: {
      az: '`continue-on-error: true` testin xətasını gizlədir: job yaşıl olur, `needs: test` də razı qalır. sətri sil, onda yıxılan test `deploy`-u saxlayar.',
      en: '`continue-on-error: true` hides the failed test: the job is green, and `needs: test` is happy with that. remove the line, and a failing test stops `deploy`.',
    },
    fixed: workflow(taped('').replace('dotnet test\n\n', 'dotnet test\n')),
  },
  quiz,
  kamran,
  links: [
    { title: 'GitHub Docs: continuous integration', url: 'https://docs.github.com/en/actions/get-started/continuous-integration' },
    { title: 'GitHub Docs: building and testing .NET', url: 'https://docs.github.com/en/actions/tutorials/build-and-test-code/net' },
    { title: 'GitHub Docs: workflow syntax', url: 'https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax' },
    { title: 'GitHub Docs: secure use', url: 'https://docs.github.com/en/actions/reference/security/secure-use' },
    { title: 'GitHub Docs: protected branches', url: 'https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches' },
    { title: 'GitHub Docs: deployments and environments', url: 'https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments' },
    { title: 'GitHub: actions/checkout', url: 'https://github.com/actions/checkout' },
    { title: 'GitHub: actions/setup-dotnet', url: 'https://github.com/actions/setup-dotnet' },
  ],
}
