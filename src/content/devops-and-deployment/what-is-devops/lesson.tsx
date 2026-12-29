import type { Lesson, LocalizedText, Part, Question } from '../../types'
import { file, quietDotnet, terminal } from '../terminal'
import {
  BackToPlan, BadRelease, Counted, DataStays, FiveSuspects, NoWall, OneBigSuspect, OneSuspect, OnlyOneKnows, OverTheWall, RedLamp, Reverted,
  RolledBack, TapedLamp, WallProps, Watching, WorksHere,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// ---- part 1: a program that needs a setting which only one computer has ----

// It is built once before, so that only the program itself speaks.
const buildOnce = 'dotnet build Tea.cs\n'
const tea = quietDotnet + file('Tea.cs', `#:property PublishAot=false
string price = Environment.GetEnvironmentVariable("TEA_PRICE")
    ?? throw new InvalidOperationException("TEA_PRICE is missing");
Console.WriteLine("tea: " + price);`) + buildOnce
// Only the first line of an exception, without the long list below it.
const firstLine = `dotnet() { command dotnet "$@" 2>&1 | grep -v '^   at'; }\n`

const wall: Part = {
  title: { az: 'divar: biri yazır, o biri işlədir', en: 'the wall: one writes it, another one runs it' },
  paragraphs: [
    {
      az: 'proqramı yazmaq işin bir hissəsidir. kimsə onu serverə qoymalı, işlək saxlamalı, gecə dayananda ayağa qaldırmalıdır. birinci işin adı development (Dev), ikincinin adı operations (Ops). çox yerdə bunlar uzun müddət ayrı komandalar olub.',
      en: 'writing a program is one piece of the work. somebody also has to put it on a server, keep it running and get it back up when it stops at night. the first job is called development (Dev), the second one operations (Ops). in many places these were separate teams for a long time.',
    },
    {
      az: 'onların istəkləri də toqquşurdu: Dev tez-tez yenilik istəyir, Ops isə hər dəyişiklikdən ehtiyat edir, çünki o, nəyisə poza bilər. proqram hazır olanda “divarın üstündən atılırdı”, problem çıxanda isə hərə o birini göstərirdi.',
      en: 'their wishes clashed too: Dev wants new things often, while Ops is careful with every change, because it may break something. a finished program was “thrown over the wall”, and when there was a problem, each side pointed at the other.',
    },
    {
      az: 'DevOps bu divarı sökməkdir: yazanlar və işlədənlər birlikdə çalışır, nəticəyə də birlikdə cavabdehdirlər. ilk addımlardan biri: işə salmaq üçün lazım olan şey adamın yaddaşında yox, repository-də durur. məsələn, `start.sh` faylında: içində terminal əmrləri yazılır, `sh start.sh` onları sıra ilə işlədir. (Windows-da bunu Git Bash-də yaz.)',
      en: 'DevOps means taking this wall down: those who write and those who run work together, and together they answer for the result. one of the first steps: what you need to start the program is in the repository, not in somebody’s head. for example in a file `start.sh`: it holds terminal commands, and `sh start.sh` runs them one after another. (on Windows, type this in Git Bash.)',
    },
  ],
  who: 'samo',
  tryIt: { az: '`Tea.cs` qiyməti `TEA_PRICE` adlı environment variable-dan oxuyur. samoya nə çatıb?', en: '`Tea.cs` reads the price from the environment variable `TEA_PRICE`. what did samo get?' },
  choices: [
    {
      label: { az: 'lalənin kompüteri', en: 'lalə’s computer' },
      mood: 'happy',
      says: { az: 'onun masasında qaynayır. gözəl.', en: 'it boils on her table. lovely.' },
      example: terminal(tea + 'export TEA_PRICE=2\n', 'dotnet run Tea.cs', 'tea: 2'),
      meaning: {
        az: 'proqram işləyir, çünki lalə bu dəyəri nə vaxtsa öz kompüterində yazıb. bunu özü də unudub.',
        en: 'the program works, because lalə set this value on her computer some time ago. she has forgotten it herself.',
      },
      Picture: WorksHere,
    },
    {
      label: { az: 'divarın o biri tərəfi', en: 'the other side of the wall' },
      mood: 'furious',
      says: { az: 'su qaynadım, çay hanı? qiymət hanı?!', en: 'i boiled the water. where is the tea? the price?!' },
      example: terminal(tea + firstLine, 'dotnet run Tea.cs', 'Unhandled exception. System.InvalidOperationException: TEA_PRICE is missing'),
      meaning: {
        az: 'eyni fayl, başqa kompüter. “məndə işləyirdi” doğrudur, amma samoya kömək etmir: lazım olan ayar haqqında heç kim ona deməyib.',
        en: 'the same file on another computer. “it worked on mine” is true, but it does not help samo: nobody told him about the setting it needs.',
      },
      Picture: OverTheWall,
    },
    {
      label: { az: 'divarsız', en: 'without the wall' },
      mood: 'loving',
      says: { az: 'hər şey yazılıb. məni oyatmağa ehtiyac yoxdur.', en: 'all of it is written down. no need to wake me.' },
      example: terminal(tea + file('start.sh', 'export TEA_PRICE=2\ndotnet run Tea.cs'), 'cat start.sh\nsh start.sh', 'export TEA_PRICE=2\ndotnet run Tea.cs\ntea: 2'),
      meaning: {
        az: 'birinci iki sətir faylın içidir, üçüncü proqramın cavabıdır. `start.sh` kodla birlikdə Git-dədir, ona görə hər ikisi eyni şeyi işlədir. qiymət gizli deyil, parolu isə belə fayla yazma.',
        en: 'the first two lines are the file, the third is the answer of the program. `start.sh` is in Git with the code, so both of them run the same thing. a price is no secret, but don’t write a password into a file like this.',
      },
      Picture: NoWall,
    },
  ],
}

// ---- part 2: how many changes are in one release? ----

const git = `git init -q -b main
git config user.name noxud
git config user.email noxud@404.example
printf 'tea 2\\n' > menu.txt
printf 'open\\n' > sign.txt
printf '9-21\\n' > hours.txt
git add .
git commit -m "open the tea house"
git tag v1
`
const step = (text: string, where: string, message: string) => `echo "${text}" >> ${where}\ngit commit -a -m "${message}"\n`
const five = step('coffee 4', 'menu.txt', 'add coffee') + step('since 1404', 'sign.txt', 'new sign') + step('jam 3', 'menu.txt', 'add jam')
  + step('cake 50', 'menu.txt', 'add cake') + step('sunday 10-18', 'hours.txt', 'open on sunday')

const small: Part = {
  title: { az: 'kiçik dəyişiklik, tez-tez', en: 'small changes, often' },
  paragraphs: [
    {
      az: 'iki söz tez-tez qarışır. deployment proqramın yeni versiyasını serverə qoyub işə salmaqdır. release isə o versiyanın istifadəçilərə verilməsidir. çox vaxt ikisi eyni anda olur.',
      en: 'two words get mixed up a lot. a deployment puts a new version of the program on a server and starts it. a release gives that version to the users. often both happen at the same moment.',
    },
    {
      az: 'üç ayın işini bir dəfəyə buraxmaq arxayın görünür, amma əksinədir: nəsə pozulsa, şübhəlilər çoxdur. tək bir dəyişikliyi buraxmısansa, axtarmağa ehtiyac yoxdur, geri qaytarmaq da rahatdır. ona görə DevOps-da az-az və tez-tez buraxırlar.',
      en: 'giving out three months of work at once looks careful, but it is the other way round: when something breaks, there are many suspects. if you released a single change, there is nothing to search, and it is easier to take back. so in DevOps you release little and often.',
    },
    {
      az: 'Google Cloud-un DORA adlı araşdırma proqramı da bunu deyir: sürət və sabitlik bir-birinə düşmən deyil, komandaların çoxunda ikisi birlikdə yaxşı və ya birlikdə pis olur. o, məsələn, nə qədər tez-tez deploy etdiyini və deployment-lərin hansı hissəsinin təcili düzəliş istədiyini ölçür.',
      en: 'DORA, a research program of Google Cloud, says so too: speed and stability are not enemies, and for most teams both are good or both are bad together. it measures, for example, how often you deploy and what share of the deployments needed an urgent fix.',
    },
    {
      az: '`git tag v1` bir commit-ə ad verir, məsələn, versiyanın adını. `git log --oneline v1..v2` isə `v2`-də olan, `v1`-də olmayan commit-ləri göstərir: yəni bu release-in şübhəlilərini.',
      en: '`git tag v1` gives a commit a name, for example the name of a version. and `git log --oneline v1..v2` shows the commits that are in `v2` but not in `v1`: the suspects of this release.',
    },
  ],
  who: 'kamran',
  tryIt: { az: '`v2` çıxan kimi tortun qiyməti 50 oldu. kamran şübhəliləri düzür.', en: 'as soon as `v2` was out, a cake cost 50. kamran lines up the suspects.' },
  choices: [
    {
      label: { az: 'beş commit birlikdə', en: 'five commits together' },
      mood: 'furious',
      says: { az: 'beş şübhəli. heç kim evə getmir!', en: 'five suspects. nobody goes home!' },
      example: terminal(git + five + 'git tag v2\n', 'git log --oneline v1..v2', '796d5b7 open on sunday\n39266d0 add cake\n5215011 add jam\ne248370 new sign\n790f479 add coffee'),
      meaning: {
        az: 'commit-lər kiçikdir, amma hamısı bir release-ə yığılıb. birini tapıb geri götürmək üçün hamısına baxmaq lazım gəlir.',
        en: 'the commits are small, but they were all saved up for one release. to find the one and take it back, you have to look at all of them.',
      },
      Picture: FiveSuspects,
    },
    {
      label: { az: 'bir böyük commit', en: 'one huge commit' },
      mood: 'shocked',
      says: { az: 'bir şübhəli var. üç otaqdan çıxıb!', en: 'one suspect. and it was in three rooms!' },
      example: terminal(
        git + 'echo "coffee 4" >> menu.txt\necho "jam 3" >> menu.txt\necho "cake 50" >> menu.txt\necho "since 1404" >> sign.txt\necho "sunday 10-18" >> hours.txt\ngit commit -a -m "many new things"\ngit tag v2\n',
        'git log --oneline v1..v2\ngit diff --stat v1 v2',
        '06ffd0a many new things\n hours.txt | 1 +\n menu.txt  | 3 +++\n sign.txt  | 1 +\n 3 files changed, 5 insertions(+)',
      ),
      meaning: {
        az: 'siyahı qısadır, dəyişiklik isə yox: üç fayl, beş sətir. `--stat` hər faylda neçə sətrin dəyişdiyini göstərir. bu commit-i geri götürsən, qəhvə də, mürəbbə də gedər.',
        en: 'the list is short, but the change is not: three files, five lines. `--stat` shows how many lines changed in each file. if you take this commit back, the coffee and the jam go too.',
      },
      Picture: OneBigSuspect,
    },
    {
      label: { az: 'hər release-də bir dəyişiklik', en: 'one change in every release' },
      mood: 'smug',
      says: { az: 'bir şübhəli, bir sətir. iş bağlandı, çay gətirin.', en: 'one suspect, one line. case closed. tea, please.' },
      example: terminal(git + step('cake 50', 'menu.txt', 'add cake') + 'git tag v2\n', 'git log --oneline v1..v2\ngit diff --stat v1 v2', 'a929ff7 add cake\n menu.txt | 1 +\n 1 file changed, 1 insertion(+)'),
      meaning: {
        az: 'səhv yenə baş verdi, kiçik addım onu yox etmir. amma harada olduğu dərhal bəllidir və yalnız tort geri götürülür.',
        en: 'the mistake still happened, small steps don’t make mistakes go away. but it is clear at once where it is, and only the cake is taken back.',
      },
      Picture: OneSuspect,
    },
  ],
}

// ---- part 3 ----

const log = file('log.txt', 'v1 GET /tea 200\nv1 GET /cake 200\nv2 GET /tea 200\nv2 GET /cake 500\nv2 GET /tea 200\nv2 GET /cake 500')

const loop: Part = {
  title: { az: 'dövrə: buraxdın, indi qulaq as', en: 'the loop: it is out, now listen' },
  paragraphs: [
    {
      az: 'DevOps-u çox vaxt dövrə kimi çəkirlər: planla, yaz, yoxla, deploy et, işlət, izlə, sonra yenidən planla. proqram serverə çatanda iş bitmir: gördüyün növbəti planı dəyişir.',
      en: 'DevOps is often drawn as a loop: plan, write, test, deploy, run, watch, and then plan again. the work does not end when the program reaches the server: what you see there changes the next plan.',
    },
    {
      az: 'dövrəni fırladan feedback-dir, yəni “necə oldu?” sualının cavabı. nə qədər tez gəlsə, düzəliş o qədər ucuz başa gəlir: testdən saniyələr sonra, log-dan dəqiqələr sonra, əsəbi qonaqdan bəlkə bir həftə sonra.',
      en: 'what turns the loop is feedback, the answer to “how did it go?”. the sooner it comes, the cheaper the repair: seconds after a test, minutes after a look at the logs, maybe a week after an angry guest.',
    },
    {
      az: 'log-da axtarmaq üçün `grep` var: `grep " 500" log.txt` içində bu mətn olan sətirləri göstərir, `grep -c` onları sayır. burada log-u biz yazmışıq, versiya da sətrin əvvəlindədir. əsl saytda bunu “müşahidə: structured logging və health check-lər” dərsindəki alətlər edir.',
      en: '`grep` searches in a log: `grep " 500" log.txt` shows the lines with this text in them, and `grep -c` counts them. we wrote this log ourselves, with the version at the start of each line. on a real site the tools from the lesson “observability: structured logging and health checks” do this.',
    },
  ],
  who: 'dolma',
  tryIt: { az: '`v2` işə düşüb. dolma bir gözünü açıb log-a baxır.', en: '`v2` is running. dolma opens one eye and looks at the log.' },
  choices: [
    {
      label: { az: 'log var, baxan yoxdur', en: 'there is a log, but nobody looks' },
      mood: 'asleep',
      says: { az: 'xorr.', en: 'zzz.' },
      example: terminal(log, 'ls', 'log.txt'),
      meaning: {
        az: 'fayl buradadır, içində iki 500 var, amma dövrə qırılıb: heç kim soruşmayıb. xəbəri qonaq gətirəcək.',
        en: 'the file is here, with two 500s inside, but the loop is broken: nobody asked. a guest will bring the news.',
      },
      Picture: Watching,
    },
    {
      label: { az: '500-ləri say', en: 'count the 500s' },
      mood: 'shocked',
      says: { az: 'iki!', en: 'two!' },
      example: terminal(log, 'grep -c " 500" log.txt', '2'),
      meaning: {
        az: 'altı sorğudan ikisi xəta ilə bitib. say “nəsə olub” deyir, amma harada olduğunu demir. böyük saytda belə sayı proqram özü izləyir və xəbər göndərir.',
        en: 'two of six requests ended in an error. the number says that something is wrong, but not where. on a bigger site a program watches this number and sends a message.',
      },
      Picture: Counted,
    },
    {
      label: { az: 'hansı sorğular?', en: 'which requests?' },
      mood: 'smug',
      says: { az: 'tort.', en: 'cake.' },
      example: terminal(log, 'grep " 500" log.txt', 'v2 GET /cake 500\nv2 GET /cake 500'),
      meaning: {
        az: 'ikisi də `v2`-dir və ikisi də `/cake`. `v1`-də tort 200 verirdi. növbəti planın birinci işi budur: `v2`-nin tortla nə etdiyinə bax.',
        en: 'both are `v2`, and both are `/cake`. in `v1` the cake gave a 200. that is the first job of the next plan: look at what `v2` did to the cake.',
      },
      Picture: BackToPlan,
    },
  ],
}

// ---- part 4: two releases lie next to each other, `current` points to one of them ----

const shop = (price: number) => `echo "cake: ${price}"`
const releases = 'mkdir -p releases/v1 releases/v2\n' + file('releases/v1/shop.sh', shop(5)) + file('releases/v2/shop.sh', shop(50))
const count = (mark: string) => `echo "cake orders: $(grep -c "cake${mark}" orders.txt)"`
const counting = 'mkdir -p releases/v1 releases/v2\n' + file('releases/v1/count.sh', count(' ')) + file('releases/v2/count.sh', count(';'))
  + file('orders.txt', 'cake;1\ncake;2') + 'ln -sfn releases/v2 current\n'

const rollback: Part = {
  title: { az: 'pis release: əvvəl geri, sonra səbəb', en: 'a bad release: back first, the reason later' },
  paragraphs: [
    {
      az: 'kiçik addım da, test də səhvi tam istisna etmir. ona görə geri yolu əvvəlcədən hazırlayırlar. rollback əvvəlki versiyanı yenidən işə salmaqdır: kodda heç nə düzəlmir, amma qonaq dərhal işləyən proqram görür. səbəbi sonra sakit axtarırsan.',
      en: 'small steps and tests don’t rule out every mistake. so you prepare the way back before you need it. a rollback starts the previous version again: nothing is repaired in the code, but the guests get a working program at once. then you look for the reason in peace.',
    },
    {
      az: 'bunun üçün köhnə versiya hələ yerində olmalıdır. sadə bir üsul: hər versiya öz qovluğundadır, `current` isə onlardan birini göstərən link-dir. `ln -sfn releases/v1 current` göstəricini `v1`-ə çevirir: `ln -s` link yaradır, `f` və `n` köhnə link-i əvəz etdirir.',
      en: 'for that, the old version still has to be there. one simple way: every version has its own folder, and `current` is a link that points to one of them. `ln -sfn releases/v1 current` turns the pointer to `v1`: `ln -s` makes a link, and `f` and `n` let it replace the old one.',
    },
    {
      az: 'koddakı səhv isə qalır. onu `git revert` düzəldir: seçdiyin commit-in əksini edən yeni commit yazır, tarixçə silinmir. `HEAD` axırıncı commit-dir.',
      en: 'the mistake in the code is still there. `git revert` deals with that: it writes a new commit that does the opposite of the one you picked, and the history is not deleted. `HEAD` is the last commit.',
    },
    {
      az: 'rollback data-nı geri qaytarmır. yeni versiya sifarişləri başqa cür yazıbsa və ya migration cədvəli dəyişibsə, köhnə kod onları oxuya bilməyə bilər. ona görə data-nı dəyişən release-i xüsusi diqqətlə hazırlayırlar.',
      en: 'a rollback does not bring the data back. if the new version writes the orders in another way, or a migration changed a table, the old code may not be able to read them. so a release that changes the data is prepared with special care.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'tort 50 manatdır, qapıda növbə, növbədə qışqırıq. lalə nə etsin?', en: 'a cake costs 50, and there is a queue at the door, shouting. what should lalə do?' },
  choices: [
    {
      label: { az: '`v2` işə düşür', en: '`v2` goes out' },
      mood: 'shocked',
      says: { az: 'əlli?! içində qızıl var?!', en: 'fifty?! is there gold inside?!' },
      example: terminal(releases, 'ln -sfn releases/v2 current\nsh current/shop.sh', 'cake: 50'),
      meaning: {
        az: '`current` indi `v2`-ni göstərir, yanlış qiyməti də hamı görür. `v1` isə silinməyib, qovluğunda durur.',
        en: '`current` points to `v2` now, and everybody sees the wrong price. but `v1` was not deleted, it is still in its folder.',
      },
      Picture: BadRelease,
    },
    {
      label: same('rollback'),
      mood: 'happy',
      says: { az: 'bir əmr, qışqırıq kəsildi. indi kim etdi, baxaq.', en: 'one command, and the shouting stopped. now, who did it?' },
      example: terminal(releases + 'ln -sfn releases/v2 current\n', 'ln -sfn releases/v1 current\nsh current/shop.sh', 'cake: 5'),
      meaning: {
        az: 'yalnız göstərici dəyişdi, heç nə yenidən build olunmadı, ona görə tezdir. əsl serverdə bundan sonra proqramı yenidən başlatmaq da lazımdır.',
        en: 'only the pointer changed and nothing was built again, so it is quick. on a real server you also have to restart the program after this.',
      },
      Picture: RolledBack,
    },
    {
      label: same('`git revert`'),
      mood: 'calm',
      says: { az: 'dəftəri də düzəldirəm. cırmadan.', en: 'i fix the book as well. without tearing pages out.' },
      example: terminal(
        `${git}echo "cake 5" >> menu.txt\ngit commit -a -m "add cake"\nsed 's/cake 5/cake 50/' menu.txt > new.txt\nmv new.txt menu.txt\ngit commit -a -m "change the cake"\n`,
        'git revert --no-edit HEAD\ngit log --oneline\ncat menu.txt',
        '[main a18085d] Revert "change the cake"\n Date: Mon Jan 5 09:03:00 2026 +0400\n 1 file changed, 1 insertion(+), 1 deletion(-)\na18085d Revert "change the cake"\n21ab37a change the cake\n3464377 add cake\nd752b02 open the tea house\ntea 2\ncake 5',
      ),
      meaning: {
        az: 'yeni commit köhnənin əksini etdi: tort yenə 5-dir, tarixçədə isə hər ikisi görünür. `--no-edit` hazır mesajı saxlayır. bu, yalnız kodu düzəltdi, serverə çatmaq üçün yeni release lazımdır.',
        en: 'the new commit did the opposite of the old one: the cake is 5 again, and the history shows both. `--no-edit` keeps the ready-made message. this only repaired the code, it takes a new release to reach the server.',
      },
      Picture: Reverted,
    },
    {
      label: { az: 'data artıq dəyişibsə', en: 'when the data has changed' },
      mood: 'crying',
      says: { az: 'sıfır sifariş? bəs bu iki tortu kim istəyib?!', en: 'zero orders? then who asked for these two cakes?!' },
      example: terminal(counting, 'cat orders.txt\nsh current/count.sh\nln -sfn releases/v1 current\nsh current/count.sh', 'cake;1\ncake;2\ncake orders: 2\ncake orders: 0'),
      meaning: {
        az: '`v2` sifarişləri `cake;1` kimi yazırdı, `v1` isə `cake 1` axtarır. kod geri qayıtdı, sifarişlər yox. köhnə versiya xəta da vermədi, sıfır dedi.',
        en: '`v2` wrote the orders as `cake;1`, but `v1` looks for `cake 1`. the code went back, the orders did not. the old version gave no error either, it just said zero.',
      },
      Picture: DataStays,
    },
  ],
}

// ---- part 5 ----

const check = file('menu.txt', 'tea 2\ncake 50') + file('check.sh', `if ! grep -q "cake 5$" menu.txt; then\n  echo "the cake has a wrong price"\n  exit 1\nfi`)

const notATool: Part = {
  title: { az: 'DevOps nə deyil', en: 'what DevOps is not' },
  paragraphs: [
    {
      az: 'DevOps quraşdırılan proqram deyil. Docker və GitHub Actions kömək edir, amma divar yerindədirsə, alət onu sökmür. DevOps bir nəfər də deyil. “DevOps engineer” adlı vəzifə var, amma hər şeyi yalnız o bilirsə, divar qalıb, sadəcə başqa yerə köçüb.',
      en: 'DevOps is not a program that you install. Docker and GitHub Actions help, but if the wall is still there, a tool does not take it down. and DevOps is not one person. there is a job called “DevOps engineer”, but if only that person knows how things work, the wall is still there, it has just moved.',
    },
    {
      az: 'alətlərin necə “danışdığını” bilmək lazımdır. hər əmr bitəndə bir ədəd qoyur: exit code. 0 “qaydasındadır”, başqa ədəd “alınmadı” deməkdir. `echo $?` axırıncı əmrin exit code-unu göstərir. avtomatik yoxlamalar yaşıl və ya qırmızı rəngi adətən bu ədəddən götürür.',
      en: 'it is good to know how tools “speak”. every command leaves a number when it ends: the exit code. 0 means “fine”, and any other number means “it did not work”. `echo $?` shows the exit code of the last command. automatic checks usually take their green or red from this number.',
    },
    {
      az: '`||` “soldakı alınmasa, sağdakını işlət” deməkdir. `true` isə heç nə etmədən 0 qoyan əmrdir. deməli, `|| true` istənilən xətanı yaşıla boyayır.',
      en: '`||` means “if the left side did not work, run the right side”. and `true` is a command that does nothing and leaves a 0. so `|| true` paints any failure green.',
    },
  ],
  who: 'noxud',
  tryIt: { az: '`check.sh` menyudakı tortun 5 olduğunu yoxlayır, orada isə 50 yazılıb. noxud nə etsin?', en: '`check.sh` checks that the cake on the menu costs 5, and it says 50. what does noxud do?' },
  choices: [
    {
      label: { az: 'yoxlamanı işlət', en: 'run the check' },
      mood: 'shocked',
      says: { az: 'qırmızı lampa! mənə baxır!', en: 'a red lamp! it is looking at me!' },
      example: terminal(check, 'sh check.sh\necho $?', 'the cake has a wrong price\n1'),
      meaning: {
        az: 'yoxlama səhvi tapdı və exit code 1 qoydu. bu, pis xəbər deyil: səhvi qonaqdan əvvəl sən gördün.',
        en: 'the check found the mistake and left the exit code 1. this is not bad news: you saw the mistake before the guests did.',
      },
      Picture: RedLamp,
    },
    {
      label: { az: 'lampaya lent yapışdır', en: 'put tape on the lamp' },
      mood: 'smug',
      says: { az: 'sıfır! problem həll olundu. mən dahiyəm.', en: 'zero! problem solved. i am a genius.' },
      example: terminal(check, 'sh check.sh || true\necho $?', 'the cake has a wrong price\n0'),
      meaning: {
        az: 'mesaj qaldı, exit code isə 0 oldu: avtomatik yoxlama bunu yaşıl sayacaq. tort yenə 50-dir. alət var, amma ona qulaq asan komanda yoxdur.',
        en: 'the message stayed, but the exit code became 0: an automatic check will count this as green. the cake still costs 50. the tool is there, but not the team that listens to it.',
      },
      Picture: TapedLamp,
    },
    {
      label: { az: 'təlimatı oxu', en: 'read the instructions' },
      mood: 'crying',
      says: { az: 'samodan soruşum? o yatıb! hönkür-hönkür!', en: 'ask samo? but samo is asleep! waaah!' },
      example: terminal(file('release.txt', 'how to release: ask samo'), 'cat release.txt', 'how to release: ask samo'),
      meaning: {
        az: 'bütün bilik bir nəfərdədir. o xəstələnsə və ya yatsa, heç kim nə buraxa, nə də geri qaytara bilər. bunun yerinə əmrlər repository-də, birinci hissədəki `start.sh` kimi durmalıdır.',
        en: 'all the knowledge is in one head. when that person is ill or asleep, nobody can release anything or take it back. the commands should be in the repository instead, like the `start.sh` in the first part.',
      },
      Picture: OnlyOneKnows,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'whose-problem', idea: 'wall',
    question: { az: 'sayt serverdə açılmır. komandada DevOps düşüncəsi varsa, nə baş verir?', en: 'a site does not start on the server. what happens in a team that thinks in the DevOps way?' },
    options: [
      { az: 'yazanlar və işlədənlər səbəbi birlikdə axtarır', en: 'those who write and those who run look for it together' },
      { az: 'proqramçı “məndə işləyir” deyib işi bağlayır', en: 'the developer says “it works for me” and is done' },
      { az: 'server komandası kodu özü yenidən yazır', en: 'the server team writes the code again by itself' },
      { az: 'hamı yeni alət alınana qədər gözləyir', en: 'everybody waits until a new tool is bought' },
    ],
    explanation: { az: 'nəticəyə birlikdə cavabdehdirlər, ona görə “bu, sizin problemdir” cümləsi yoxdur.', en: 'they answer for the result together, so nobody says “that is your problem”.' },
  },
  {
    kind: 'choice', id: 'where-to-write', idea: 'wall',
    question: { az: 'proqram yalnız `COUNTRY` environment variable-ı olanda açılır. bunu komandaya necə çatdırmaq daha etibarlıdır?', en: 'a program only starts when there is an environment variable `COUNTRY`. what is the more reliable way to tell the team?' },
    options: [
      { az: 'repository-də onu quran `start.sh` saxlamaq', en: 'keep a `start.sh` in the repository that sets it' },
      { az: 'hər yeni adama şifahi demək', en: 'tell every new person about it' },
      { az: 'öz kompüterində qurub başqasına deməmək', en: 'set it on your computer and say nothing' },
      { az: 'xəta çıxanda telefonla izah etmək', en: 'explain it on the phone when there is an error' },
    ],
    explanation: { az: 'fayl kodla birlikdə gedir, unutmur və yatmır.', en: 'a file travels with the code. it does not forget, and it does not sleep.' },
  },
  {
    kind: 'choice', id: 'fewer-suspects', idea: 'small',
    question: { az: 'dünən buraxılan versiyadan sonra axtarış işləmir. hansı halda səbəbi tapmaq daha tezdir?', en: 'the search is broken since yesterday’s release. in which case do you find the reason sooner?' },
    options: [
      { az: 'release-də bir kiçik commit var idi', en: 'the release had one small commit' },
      { az: 'release-də altı ayın işi var idi', en: 'the release had the work of six months' },
      { az: 'release-də on kiçik commit var idi', en: 'the release had ten small commits' },
      { az: 'release-də bir nəhəng commit var idi', en: 'the release had one gigantic commit' },
    ],
    explanation: { az: 'dəyişiklik nə qədər azdırsa, baxılası yer də o qədər azdır.', en: 'the less has changed, the fewer places there are to look at.' },
  },
  {
    kind: 'choice', id: 'log-range', idea: 'small',
    question: { az: '`git log --oneline v3..v4` nəyi göstərir?', en: 'what does `git log --oneline v3..v4` show?' },
    options: [
      { az: '`v4`-də olan, `v3`-də olmayan commit-ləri', en: 'the commits that are in `v4` but not in `v3`' },
      { az: '`v3`-ə qədər olan bütün commit-ləri', en: 'all the commits up to `v3`' },
      { az: 'hər iki versiyada olan commit-ləri', en: 'the commits that are in both versions' },
      { az: '`v4`-dən sonra yazılmış commit-ləri', en: 'the commits that were made after `v4`' },
    ],
    explanation: { az: 'yəni `v4` release-i ilə gələn dəyişiklikləri.', en: 'so these are the changes that came with the release `v4`.' },
  },
  {
    kind: 'choice', id: 'feedback', idea: 'loop',
    question: { az: 'yeni versiya işə düşdü. DevOps dövrəsində növbəti addım hansıdır?', en: 'a new version is running. what comes next in the DevOps loop?' },
    options: [
      { az: 'izləmək və gördüyünü plana qatmaq', en: 'watch how it does, and put that into the plan' },
      { az: 'işi bitmiş sayıb komandanı dağıtmaq', en: 'call the work done and send the team home' },
      { az: 'log-ları silib yer açmaq', en: 'delete the logs to make some room' },
      { az: 'qonaqların şikayətini gözləmək', en: 'wait for the guests to complain' },
    ],
    explanation: { az: 'dövrəni feedback fırladır: serverdə gördüyün növbəti planı dəyişir.', en: 'feedback turns the loop: what you see on the server changes the next plan.' },
  },
  {
    kind: 'choice', id: 'first-move', idea: 'rollback',
    question: { az: 'yeni release-dən sonra heç kim sifariş verə bilmir, data isə dəyişməyib. ilk addım nə olsun?', en: 'nobody can order anything since the new release, and the data did not change. what is a good first move?' },
    options: [
      { az: 'əvvəlki versiyaya rollback etmək', en: 'a rollback to the previous version' },
      { az: 'səbəbi tapana qədər saytı belə saxlamaq', en: 'leave the site like that until you know why' },
      { az: 'repository-nin tarixçəsini silmək', en: 'delete the history of the repository' },
      { az: 'eyni versiyanı yenidən release etmək', en: 'release the same version once more' },
    ],
    explanation: { az: 'əvvəl qonaqlar işləyən proqram görsün, səbəbi sonra axtararsan.', en: 'first let the guests have a working program, then look for the reason.' },
  },
  {
    kind: 'choice', id: 'revert', idea: 'rollback',
    question: { az: '`git revert HEAD` nə edir?', en: 'what does `git revert HEAD` do?' },
    options: [
      { az: 'axırıncı commit-in əksini edən yeni commit yazır', en: 'writes a new commit that undoes the last one' },
      { az: 'axırıncı commit-i tarixçədən silir', en: 'deletes the last commit from the history' },
      { az: 'serverdə köhnə versiyanı işə salır', en: 'starts the old version on the server' },
      { az: 'bütün faylları birinci commit-ə qaytarır', en: 'takes all files back to the first commit' },
    ],
    explanation: { az: 'tarixçə qalır. serverə çatmaq üçün isə yeni release lazımdır.', en: 'the history stays. and it takes a new release to reach the server.' },
  },
  {
    kind: 'choice', id: 'or-true', idea: 'exit-code',
    question: { az: '`sh test.sh` tək işləyəndə exit code 1 qoyur. bu iki sətirdən sonra ekranda hansı ədəd olacaq?', en: '`sh test.sh` alone leaves the exit code 1. which number do these two lines print?' },
    example: { language: 'bash', code: 'sh test.sh || true\necho $?' },
    options: [same('`0`'), same('`1`'), same('`2`'), same('`-1`')],
    explanation: { az: 'sol tərəf alınmadı, ona görə `true` işlədi və axırıncı exit code 0 oldu. səhv isə yerindədir.', en: 'the left side did not work, so `true` ran, and the last exit code was 0. the mistake is still there.' },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-what', idea: 'wall',
    question: { az: 'DevOps nədir?', en: 'what is DevOps?' },
    options: [
      { az: 'yazanların və işlədənlərin birgə iş tərzi', en: 'a way of working together for those who write and run' },
      { az: 'serverə quraşdırılan bir proqram', en: 'a program that you install on a server' },
      { az: 'yalnız serverlərə baxan bir nəfər', en: 'one person who looks after the servers alone' },
    ],
    explanation: { az: 'alətlər və vəzifələr kömək edir, amma əsas olan divarın olmamasıdır.', en: 'tools and jobs help, but the point is that there is no wall.' },
  },
  {
    kind: 'choice', id: 'k-deploy-release', idea: 'small',
    question: { az: 'deployment ilə release arasında fərq nədir?', en: 'what is the difference between a deployment and a release?' },
    options: [
      { az: 'deployment serverə qoymaq, release istifadəçiyə verməkdir', en: 'a deployment puts it on a server, a release gives it to users' },
      { az: 'deployment testləri, release isə commit-ləri yazır', en: 'a deployment writes the tests, a release writes the commits' },
      { az: 'deployment köhnəni qaytarır, release isə onu silir', en: 'a deployment brings the old one back, a release deletes it' },
    ],
    explanation: { az: 'çox vaxt eyni anda olur, amma mənaları fərqlidir.', en: 'they often happen at the same moment, but they mean different things.' },
  },
  {
    kind: 'choice', id: 'k-rollback-data', idea: 'rollback',
    question: { az: 'rollback niyə bəzən bəs etmir?', en: 'why is a rollback sometimes not enough?' },
    options: [
      { az: 'yeni versiyanın dəyişdiyi data geri qayıtmır', en: 'data that the new version changed does not go back' },
      { az: 'köhnə versiya yalnız bir dəfə işə düşə bilir', en: 'an old version can only be started once' },
      { az: 'rollback repository-nin tarixçəsini silir', en: 'a rollback deletes the history of the repository' },
    ],
    explanation: { az: 'köhnə kod yeni formada yazılmış data-nı oxuya bilməyə bilər.', en: 'the old code may not be able to read data in the new form.' },
  },
  {
    kind: 'choice', id: 'k-exit-code', idea: 'exit-code',
    question: { az: 'exit code nə deyir?', en: 'what does an exit code tell you?' },
    options: [
      { az: 'əmrin alınıb-alınmadığını: 0 qaydasındadır', en: 'whether a command worked: 0 means fine' },
      { az: 'əmrin neçə saniyə işlədiyini', en: 'how many seconds the command took' },
      { az: 'proqramın dinlədiyi portun nömrəsini', en: 'the number of the port the program listens on' },
    ],
    explanation: { az: 'avtomatik yoxlamalar yaşılı və qırmızını adətən buradan bilir.', en: 'this is usually how automatic checks know green from red.' },
  },
]

// ---- mistakes ----

const greet = quietDotnet + file('Tea.cs', '#:property PublishAot=false\nConsole.WriteLine("tea is ready");') + buildOnce
const deploySteps = (first: string) => `${first}\ndotnet run Tea.cs`

export const lesson: Lesson = {
  mainIdea: {
    az: 'DevOps proqramı yazanlarla işlədənlərin bir komanda kimi çalışmasıdır: kiçik dəyişiklik, tez feedback, hazır geri yol.',
    en: 'in DevOps, those who write a program and those who run it work as one team: small changes, quick feedback, and a way back that is ready.',
  },
  opening: {
    cast: { left: 'noxud', behind: 'lale', right: 'samo' },
    Props: WallProps,
    shots: [
      { seconds: 2.2, speaker: 'noxud', text: { az: 'resept hazırdır! divardan atıram, tut!', en: 'the recipe is done! over the wall it goes!' }, moods: { noxud: 'smug', samo: 'calm', lale: 'calm' } },
      { seconds: 2.2, speaker: 'samo', text: { az: 'burada yazılıb: “mənim sobamda işləyir”.', en: 'it says here: “works on my stove”.' }, moods: { samo: 'sleepy', noxud: 'happy', lale: 'calm' } },
      { seconds: 1.8, speaker: 'noxud', text: { az: 'vallah, məndə işləyirdi!', en: 'i swear, it worked on mine!' }, moods: { noxud: 'shocked', samo: 'sleepy', lale: 'calm' } },
      { seconds: 2, speaker: 'samo', text: { az: 'mənim sobam yoxdur. soba mənəm.', en: 'i don’t have a stove. i am the stove.' }, moods: { samo: 'furious', noxud: 'shocked', lale: 'shocked' } },
      { seconds: 2.2, speaker: 'lale', text: { az: 'bəsdir. bu divarı sökürük.', en: 'enough. this wall is coming down.' }, moods: { lale: 'smug', noxud: 'happy', samo: 'calm' } },
    ],
  },
  parts: [wall, small, loop, rollback, notATool],
  mistakes: [
    {
      title: { az: 'skript xətadan sonra da davam edir', en: 'a script that goes on after an error' },
      wrong: terminal(greet + file('deploy.sh', deploySteps('cp menu.txt backup.txt')), 'cat deploy.sh\nsh deploy.sh', 'cp menu.txt backup.txt\ndotnet run Tea.cs\ncp: menu.txt: No such file or directory\ntea is ready'),
      right: terminal(greet + file('deploy.sh', deploySteps('set -e\ncp menu.txt backup.txt')), 'cat deploy.sh\nsh deploy.sh', 'set -e\ncp menu.txt backup.txt\ndotnet run Tea.cs\ncp: menu.txt: No such file or directory'),
      why: {
        az: 'ehtiyat nüsxə alınmadı, çünki `menu.txt` yoxdur. birinci skript buna baxmayıb proqramı yenə işə saldı. `set -e` “bir əmr alınmasa, dayan” deməkdir: ikinci skript nüsxəsiz irəli getmir. (`cp` faylın surətini çıxarır.)',
        en: 'the backup did not work, because there is no `menu.txt`. the first script did not care and started the program anyway. `set -e` means “stop when a command does not work”: the second script does not go on without a backup. (`cp` copies a file.)',
      },
    },
    {
      title: { az: 'dəyişiklikləri böyük release üçün yığmaq', en: 'saving up changes for a big release' },
      wrong: terminal(git + five + 'git tag v2\n', 'git log --oneline v1..v2 | wc -l', '5'),
      right: terminal(git + step('coffee 4', 'menu.txt', 'add coffee') + 'git tag v2\n', 'git log --oneline v1..v2 | wc -l', '1'),
      why: {
        az: '`|` solun cavabını sağa ötürür, `wc -l` isə sətirləri sayır: release-də beş dəyişiklik, yoxsa bir? hazır olan kiçik işi gözlətmə. “hamısı birdən hazır olsun” deyəndə risk də yığılır.',
        en: '`|` passes the answer of the left side on to the right side, and `wc -l` counts the lines: five changes in the release, or one? don’t make a small finished piece of work wait. when you save up changes, you save up risk too.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'DevOps = yazanlar və işlədənlər birlikdə, divarsız', en: 'DevOps = those who write and those who run together, no wall' },
      { az: 'alət və ya bir nəfər deyil, iş tərzidir', en: 'it is a way of working, not a tool and not one person' },
      { az: 'kiçik dəyişiklik, tez-tez: şübhəli az olur', en: 'small changes, often: fewer suspects' },
      { az: 'dövrə: planla, yaz, yoxla, deploy et, işlət, izlə, yenə planla', en: 'the loop: plan, write, test, deploy, run, watch, plan again' },
      { az: 'pis release: əvvəl rollback, sonra səbəb. data geri qayıtmır', en: 'a bad release: first a rollback, then the reason. the data does not go back' },
      { az: '`git revert`: əksini edən yeni commit, tarixçə qalır', en: '`git revert`: a new commit that undoes one, the history stays' },
      { az: 'exit code 0 qaydasındadır, başqası alınmadı. `|| true` səhvi gizlədir', en: 'exit code 0 is fine, others are not. `|| true` hides a mistake' },
    ],
  },
  game: {
    kind: 'pairs',
    task: { az: 'sözü onun etdiyi işlə birləşdir.', en: 'match each word with what it does.' },
    pairs: [
      [same('deployment'), { az: 'versiyanı serverə qoyub işə salır', en: 'puts a version on a server and starts it' }],
      [same('rollback'), { az: 'əvvəlki versiyanı yenidən işə salır', en: 'starts the previous version again' }],
      [same('`git revert`'), { az: 'əksini edən yeni commit yazır', en: 'writes a new commit that undoes one' }],
      [same('feedback'), { az: '“necə oldu?” sualına cavab verir', en: 'answers the question “how did it go?”' }],
      [same('`git tag`'), { az: 'commit-ə ad verir', en: 'gives a commit a name' }],
      [same('exit code'), { az: 'əmrin alınıb-alınmadığını deyir', en: 'says whether a command worked' }],
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'DORA: software delivery performance metrics', url: 'https://dora.dev/guides/dora-metrics/' },
    { title: 'DORA: working in small batches', url: 'https://dora.dev/capabilities/working-in-small-batches/' },
    { title: 'Microsoft Learn: what is DevOps?', url: 'https://learn.microsoft.com/en-us/devops/what-is-devops' },
    { title: 'Git: git revert', url: 'https://git-scm.com/docs/git-revert' },
    { title: 'Git: git tag', url: 'https://git-scm.com/docs/git-tag' },
  ],
}
