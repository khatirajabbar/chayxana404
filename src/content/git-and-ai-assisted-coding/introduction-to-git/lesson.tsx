import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  ChangedLine, Cloned, EatenAndBack, EatenProps, ForgottenAdd, InCommit, InStaging, NoHistory, NothingBetween, OlderCommit,
  OnlyInFolder, OutOfStaging, Pulled, Pushed, Refused, SecretHidden, SecretInside, SecretLetGo, SecretSeen, StagedDifference,
  TooManyCopies, TwoCommits, WithHistory, WrongPrice,
} from './pictures'

// Every answer after a command came out of a real terminal. `setup` is what happened in the folder before.
const terminal = (setup: string, code: string, prints: string) => ({ language: 'bash', setup, code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// ---- what the folder looked like before an example ----

const newRepository = 'git init -b main\ngit config user.name lale\ngit config user.email lale@404.example'
const menuWritten = `${newRepository}\n# add "tea 2" to menu.txt\n# add "cake 5" to menu.txt`
const menuCommitted = `${menuWritten}\ngit add menu.txt\ngit commit -m "add the menu"`
const coffeeCommitted = `${menuCommitted}\n# add "coffee 4" to menu.txt\ngit add menu.txt\ngit commit -m "add coffee"`
const signCommitted = `${newRepository}\n# add "open" to sign.txt\ngit add sign.txt\ngit commit -m "add the sign"`
const withPasswords = `${menuCommitted}\n# add "tea123" to passwords.txt`
const passwordsCommitted = `${withPasswords}\ngit add .\ngit commit -m "add everything"`
// A folder on the same computer plays the remote.
const shared = `${menuCommitted}\ngit init --bare ../shared.git -b main\ngit remote add origin ../shared.git\ngit push -u origin main`
const noxudPushed = `${shared}
git clone ../shared.git ../noxud
cd ../noxud
git config user.name noxud
git config user.email noxud@404.example
# add "coffee 4" to menu.txt
git add menu.txt
git commit -m "add coffee"
git push
cd ../tea-house`

const opening: Scene = {
  cast: { left: 'noxud', behind: 'nergiz', right: 'kamran' },
  Props: EatenProps,
  shots: [
    {
      seconds: 2.2, speaker: 'nergiz', moods: { nergiz: 'happy', noxud: 'loving' },
      text: { az: 'menyunu üç günə yazdım. axır ki, hazırdır!', en: 'three days of writing. the menu is done!' },
    },
    {
      seconds: 1.6, speaker: 'noxud', moods: { noxud: 'smug', nergiz: 'shocked', kamran: 'shocked' },
      text: { az: 'xırt-xırt. duzu bir az azdır.', en: 'munch, munch. needs a bit of salt.' },
    },
    {
      seconds: 2, speaker: 'kamran', moods: { kamran: 'smug', nergiz: 'crying', noxud: 'calm' },
      text: { az: 'sakit! iki ehtiyat nüsxə də var.', en: 'stay calm! there are two spare copies.' },
    },
    {
      seconds: 1.6, speaker: 'noxud', moods: { noxud: 'happy', nergiz: 'crying', kamran: 'shocked' },
      text: { az: 'var idi.', en: 'there were.' },
    },
    {
      seconds: 2.4, speaker: 'nergiz', moods: { nergiz: 'furious', noxud: 'sleepy', kamran: 'calm' },
      text: { az: 'mənə elə yaddaş lazımdır ki, keçi yeməsin!', en: 'i need a memory that no goat can eat!' },
    },
  ],
}

const repository: Part = {
  title: { az: 'repository: tarixçəsi olan qovluq', en: 'repository: a folder with a history' },
  paragraphs: [
    {
      az: 'version control faylların tarixçəsini saxlayan sistemdir: nə dəyişib, kim dəyişib, nə vaxt. onsuz qovluqda nüsxələr yığılır və hansının düz olduğunu bilmək olmur. Git belə bir proqramdır.',
      en: 'version control is a system that keeps the history of your files: what changed, who changed it, and when. without it copies pile up, and nobody knows which one is right. Git is a program that does this.',
    },
    {
      az: 'Git-in izlədiyi qovluğa repository deyilir, qısaca repo. onu `git init` yaradır: içində gizli `.git` qovluğu peyda olur və bütün tarixçə orada yaşayır. `.git`-i silsən, fayllar qalar, tarixçə gedər.',
      en: 'a folder that Git keeps track of is called a repository, or repo for short. `git init` makes one: a hidden folder `.git` appears inside, and the whole history lives there. delete `.git` and your files stay, but the history is gone.',
    },
    {
      az: 'Git-i git-scm.com saytından quraşdır, `git --version` ilə yoxla. sonra bir dəfəlik özünü tanıt: `git config --global user.name "adın"`, sonra eyni cür `user.email`. ikisi də hər commit-ə, yəni tarixçənin hər qeydinə yazılır. repo-nu görən onları da görür.',
      en: 'install Git from git-scm.com and check it with `git --version`. then introduce yourself once: `git config --global user.name "your name"`, and the same for `user.email`. both are written into every commit, which is one entry of the history. whoever sees the repo sees them too.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz menyunu itirməmək üçün nə etsin?', en: 'what can nərgiz do so that the menu is never lost again?' },
  choices: [
    {
      label: { az: 'nüsxə çıxarsın', en: 'make copies' },
      mood: 'crying',
      says: { az: 'hansı sonuncudur? hamısı “final”dır!', en: 'which one is the last? they all say “final”!' },
      example: terminal(
        `${newRepository}\n# add "tea 2" to menu.txt\ncp menu.txt menu-final.txt\ncp menu.txt menu-final-2.txt\ncp menu.txt menu-really-final.txt`,
        'ls', 'menu-final-2.txt\nmenu-final.txt\nmenu-really-final.txt\nmenu.txt',
      ),
      meaning: {
        az: 'dörd fayl var, amma nə fərqi, nə tarixi, nə də səbəbi bəllidir. hələ bir nəfər də öz nüsxəsini göndərsə, iş lap qarışar.',
        en: 'four files, and nothing says how they differ, when they were made or why. and it gets worse when somebody else sends you their own copy.',
      },
      Picture: TooManyCopies,
    },
    {
      label: same('`git init -b main`'),
      mood: 'happy',
      says: { az: 'bir menyu, bir qovluq, bir yaddaş!', en: 'one menu, one folder, one memory!' },
      example: terminal('', 'git init -b main', 'Initialized empty Git repository in /home/lale/tea-house/.git/'),
      meaning: {
        az: 'boş repository yarandı, fayllara heç kim toxunmadı. `-b main` ilk branch-in (tarixçə xəttinin) adını `main` qoyur. bunu yazmasan, Git hələ çox vaxt `master` adını seçir. branch-lər növbəti dərsdədir.',
        en: 'an empty repository was made, and nobody touched your files. `-b main` gives the first branch (a line of history) the name `main`. without it Git still often picks `master`. branches are in the next lesson.',
      },
      Picture: WithHistory,
    },
    {
      label: { az: '`init` olmadan `git status`', en: '`git status` without `init`' },
      mood: 'shocked',
      says: { az: 'necə yəni “not a repository”?!', en: 'what do you mean, “not a repository”?!' },
      example: terminal('', 'git status', 'fatal: not a git repository (or any of the parent directories): .git'),
      meaning: {
        az: 'Git `.git` qovluğunu nə burada, nə də yuxarıdakı qovluqlarda tapdı. ya `git init` yazılmayıb, ya da terminal başqa qovluqdadır: `pwd` ilə yoxla.',
        en: 'Git found no `.git` here or in the folders above. either nobody ran `git init`, or your terminal is in another folder: check with `pwd`.',
      },
      Picture: NoHistory,
    },
  ],
}

const threePlaces: Part = {
  title: { az: 'üç yer: qovluq, staging area, commit', en: 'three places: folder, staging area, commit' },
  paragraphs: [
    {
      az: 'working folder adi qovluğundur, faylları orada dəyişirsən. staging area növbəti commit üçün seçdiklərinin yeridir, padnos kimi. commit isə padnosdakıların tarixçəyə yazılmış halıdır: həmin anın şəkli.',
      en: 'the working folder is your ordinary folder, where you change files. the staging area holds what you picked for the next commit, like a tray. a commit is what was on the tray, written into the history: a picture of that moment.',
    },
    {
      az: '`git add menu.txt` faylı padnosa qoyur, `git commit -m "add the menu"` padnosu tarixçəyə yazır. `-m`-dən sonrakı mətn nəyi dəyişdiyini deyir. nə harada qalıb, bilmirsən? `git status` yaz.',
      en: '`git add menu.txt` puts the file on the tray, and `git commit -m "add the menu"` writes the tray into the history. the text after `-m` says what you changed. not sure what is where? type `git status`.',
    },
    {
      az: 'niyə iki addım? beş faylı dəyişmisən, amma ikisi bir işə aiddirsə, commit-ə yalnız o ikisini seçirsən. aşağıda `#` ilə başlayan sətirlər əmr deyil: orada faylı editor-da dəyişirik.',
      en: 'why two steps? if you changed five files and only two belong to one job, you pick just those two for the commit. below, the lines that start with `#` are not commands: there we change the file in an editor.',
    },
  ],
  who: 'lale',
  tryIt: { az: '`menu.txt` təzəcə yazılıb. lalə nə etsin?', en: '`menu.txt` was just written. what should lalə do?' },
  choices: [
    {
      label: same('`git status`'),
      mood: 'calm',
      says: { az: 'menyu buradadır, amma Git onu tanımır.', en: 'the menu is here, but Git does not know it.' },
      example: terminal(menuWritten, 'git status', 'On branch main\n\nNo commits yet\n\nUntracked files:\n  (use "git add <file>..." to include in what will be committed)\n\tmenu.txt\n\nnothing added to commit but untracked files present (use "git add" to track)'),
      meaning: {
        az: 'untracked “hələ izləmirəm” deməkdir: fayl yalnız qovluqdadır. mötərizədə Git növbəti addımı özü deyir, oxumağa dəyər.',
        en: 'untracked means “not following this yet”: the file is only in the folder. in the parentheses Git tells you the next step, so they are worth reading.',
      },
      Picture: OnlyInFolder,
    },
    {
      label: same('`git add menu.txt`'),
      mood: 'happy',
      says: { az: 'padnosa qoydum. hələ aparmıram!', en: 'it is on the tray. i am not serving yet!' },
      example: terminal(menuWritten, 'git add menu.txt\ngit status', 'On branch main\n\nNo commits yet\n\nChanges to be committed:\n  (use "git rm --cached <file>..." to unstage)\n\tnew file:   menu.txt'),
      meaning: {
        az: '`git add` özü heç nə demir. `git status` isə göstərir: fayl indi “Changes to be committed” altındadır, yəni staging area-da. tarixçədə hələ heç nə yoxdur.',
        en: '`git add` itself says nothing. `git status` shows it: the file is now under “Changes to be committed”, so it is in the staging area. there is still nothing in the history.',
      },
      Picture: InStaging,
    },
    {
      label: { az: '`add`, sonra `commit`', en: '`add`, then `commit`' },
      mood: 'loving',
      says: { az: 'şəkil çəkildi! indi yesin görüm.', en: 'picture taken! let him try to eat that.' },
      example: terminal(menuWritten, 'git add menu.txt\ngit commit -m "add the menu"', '[main (root-commit) cb6fcff] add the menu\n 1 file changed, 2 insertions(+)\n create mode 100644 menu.txt'),
      meaning: {
        az: 'ilk commit tarixçədədir. `cb6fcff` onun id-sidir, səndə başqa olacaq. `2 insertions(+)` isə iki sətrin əlavə olunduğunu deyir.',
        en: 'the first commit is in the history. `cb6fcff` is its id, and yours will be different. `2 insertions(+)` says that two lines were added.',
      },
      Picture: InCommit,
    },
    {
      label: { az: '`add`-i unutsun', en: 'forget the `add`' },
      mood: 'shocked',
      says: { az: 'boş padnosun şəklini çəkirdim!', en: 'i was taking a picture of an empty tray!' },
      example: terminal(menuCommitted, '# add "coffee 4" to menu.txt\ngit commit -m "add coffee"', 'On branch main\nChanges not staged for commit:\n  (use "git add <file>..." to update what will be committed)\n  (use "git restore <file>..." to discard changes in working directory)\n\tmodified:   menu.txt\n\nno changes added to commit (use "git add" and/or "git commit -a")'),
      meaning: {
        az: 'fayl əvvəl commit olunub, amma qəhvə yalnız qovluqdadır. staging area-da yeni heç nə olmadığı üçün commit yaranmadı. hər yeni dəyişiklik üçün `git add` yenidən lazımdır.',
        en: 'the file was committed before, but the coffee is only in the folder. there was nothing new in the staging area, so no commit was made. every new change needs its own `git add`.',
      },
      Picture: ForgottenAdd,
    },
  ],
}

const lookingBack: Part = {
  title: { az: 'nə dəyişib: `git log` və `git diff`', en: 'what changed: `git log` and `git diff`' },
  paragraphs: [
    {
      az: '`git log` commit-ləri göstərir: kim, nə vaxt, hansı mesajla. təzəsi yuxarıdadır. `--oneline` hər birini bir sətrə sığışdırır: qısa id və mesaj. siyahı uzundursa, `q` düyməsi ilə çıxırsan.',
      en: '`git log` shows the commits: who, when, and with which message. the newest is at the top. `--oneline` fits each one into a line: a short id and the message. if the list is long, press `q` to leave it.',
    },
    {
      az: '`git diff` sətirləri tutuşdurur: `-` ilə başlayan sətir getdi, `+` ilə başlayan gəldi. dəyişən sətir iki dəfə görünür: köhnəsi `-`, təzəsi `+` ilə. yuxarıdakı texniki sətirlər faylın adını və yerini deyir.',
      en: '`git diff` compares lines: a line with `-` is gone, and a line with `+` is new. a changed line shows up twice: the old one with `-` and the new one with `+`. the technical lines above name the file and the place in it.',
    },
    {
      az: '`git diff` hələ `add` olunmamış dəyişiklikləri göstərir. `git add`-dən sonra eyni şeyi görmək üçün `git diff --staged` yaz: o, növbəti commit-ə düşəcəkləri göstərir.',
      en: '`git diff` shows changes that are not added yet. after `git add`, type `git diff --staged` to see them: it shows what will go into the next commit.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kimsə çayın qiymətini dəyişib. kamran hara baxsın?', en: 'somebody changed the price of tea. where should kamran look?' },
  choices: [
    {
      label: same('`git log --oneline`'),
      mood: 'smug',
      says: { az: 'hər şey tarixçədə yazılıb. hə, hə...', en: 'it is all in the history. yes, yes...' },
      example: terminal(coffeeCommitted, 'git log --oneline', 'c31a688 add coffee\ncb6fcff add the menu'),
      meaning: {
        az: 'axırıncı commit qəhvəni əlavə edib. çayın yeni qiyməti burada yoxdur, deməli onu hələ heç kim commit etməyib. səndə id-dən sonra `(HEAD -> main)` da çıxa bilər, onun mənası növbəti dərsdədir.',
        en: 'the last commit added coffee. the new price of tea is not here, so nobody has committed it yet. after the id you may also see `(HEAD -> main)`, and the next lesson tells what that means.',
      },
      Picture: TwoCommits,
    },
    {
      label: same('`git diff`'),
      mood: 'happy',
      says: { az: 'tutdum! 2 gedib, 3 gəlib.', en: 'got you! the 2 left and a 3 came in.' },
      example: terminal(menuCommitted, '# change "tea 2" to "tea 3" in menu.txt\ngit diff', 'diff --git a/menu.txt b/menu.txt\nindex f63170c..dc85eaa 100644\n--- a/menu.txt\n+++ b/menu.txt\n@@ -1,2 +1,2 @@\n-tea 2\n+tea 3\n cake 5'),
      meaning: {
        az: 'bir sətir dəyişib: `tea 2` sətri `tea 3` olub. `cake 5`-in qabağında işarə yoxdur, o, yalnız yerini tanımaq üçün göstərilir.',
        en: 'one line changed: `tea 2` became `tea 3`. there is no sign in front of `cake 5`, it is only there so you can find the place.',
      },
      Picture: ChangedLine,
    },
    {
      label: { az: '`add`-dən sonra `git diff`', en: '`git diff` after `add`' },
      mood: 'shocked',
      says: { az: 'dəlil yox oldu?! kim təmizlədi?', en: 'the evidence is gone?! who cleaned up?' },
      example: terminal(menuCommitted, '# change "tea 2" to "tea 3" in menu.txt\ngit add menu.txt\ngit diff', ''),
      meaning: {
        az: 'dəyişiklik itməyib. qovluqla staging area indi eynidir, `git diff` isə məhz bu ikisini tutuşdurur. ona görə susur.',
        en: 'the change is not lost. the folder and the staging area are the same now, and those are the two that `git diff` compares. so it says nothing.',
      },
      Picture: NothingBetween,
    },
    {
      label: same('`git diff --staged`'),
      mood: 'smug',
      says: { az: 'dəlil padnosda imiş. bilirdim!', en: 'the evidence was on the tray. i knew it!' },
      example: terminal(menuCommitted, '# change "tea 2" to "tea 3" in menu.txt\ngit add menu.txt\ngit diff --staged', 'diff --git a/menu.txt b/menu.txt\nindex f63170c..dc85eaa 100644\n--- a/menu.txt\n+++ b/menu.txt\n@@ -1,2 +1,2 @@\n-tea 2\n+tea 3\n cake 5'),
      meaning: {
        az: '`--staged` staging area-nı son commit ilə tutuşdurur. commit-dən əvvəl bunu oxumaq yaxşı vərdişdir: nəyi yazdığını görürsən.',
        en: '`--staged` compares the staging area with the last commit. reading it before a commit is a good habit: you see what you are about to write down.',
      },
      Picture: StagedDifference,
    },
  ],
}

const restoring: Part = {
  title: { az: 'geri qaytarmaq: `git restore`', en: 'getting it back: `git restore`' },
  paragraphs: [
    {
      az: '`git restore menu.txt` qovluqdakı faylı staging area-dakı halına qaytarır. ora yeni heç nə qoymamısansa, bu elə son commit-dəki haldır. fayl silinibsə belə, qayıdır.',
      en: '`git restore menu.txt` brings the file in your folder back to how it is in the staging area. if you put nothing new there, that is the same as in the last commit. it works even if the file was deleted.',
    },
    {
      az: 'diqqətli ol: atdığın dəyişikliyi heç vaxt `add` etməmisənsə, Git onu görməyib və qaytara bilməz.',
      en: 'be careful: if you never added the change you throw away, Git has never seen it and can’t bring it back.',
    },
    {
      az: '`git restore --staged menu.txt` başqa işdir: faylı staging area-dan çıxarır, qovluqdakı mətnə toxunmur. daha köhnə hal lazımdırsa, commit-in id-sini `--source` ilə göstər.',
      en: '`git restore --staged menu.txt` is a different job: it takes the change out of the staging area and leaves the text in your folder alone. for an older version, name the id of the commit with `--source`.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud bu dəfə nə edib?', en: 'what has noxud done this time?' },
  choices: [
    {
      label: { az: 'menyunu yeyib', en: 'eaten the menu' },
      mood: 'shocked',
      says: { az: 'mən bunu yemişdim! necə qayıtdı?!', en: 'i ate that one! how is it back?!' },
      example: terminal(menuCommitted, 'rm menu.txt\ngit restore menu.txt\ncat menu.txt', 'tea 2\ncake 5'),
      meaning: {
        az: '`rm` faylı silir, `cat` mətnini göstərir. fayl commit olunmuşdu, ona görə `git restore` onu olduğu kimi qaytardı.',
        en: '`rm` deletes a file, and `cat` shows its text. the file had been committed, so `git restore` brought it back exactly as it was.',
      },
      Picture: EatenAndBack,
    },
    {
      label: { az: 'qiyməti pozub', en: 'spoiled a price' },
      mood: 'smug',
      says: { az: 'çay 200 manat. yaxşı biznesdir!', en: 'tea for 200 manat. good business!' },
      example: terminal(menuCommitted, '# change "tea 2" to "tea 200" in menu.txt\ngit restore menu.txt\ncat menu.txt', 'tea 2\ncake 5'),
      meaning: {
        az: '`tea 200` heç vaxt `add` olunmamışdı. qiymət düzəldi, amma `tea 200` olan mətni daha heç kim geri ala bilməz. bu dəfə yaxşı ki, elədir.',
        en: '`tea 200` was never added. the price is right again, and nobody can get the text with `tea 200` back. this time that is a good thing.',
      },
      Picture: WrongPrice,
    },
    {
      label: { az: 'tez `add` edib', en: 'added too early' },
      mood: 'calm',
      says: { az: 'padnosdan götür, amma atma.', en: 'take it off the tray, but keep it.' },
      example: terminal(menuCommitted, '# change "tea 2" to "tea 3" in menu.txt\ngit add menu.txt\ngit restore --staged menu.txt\ncat menu.txt', 'tea 3\ncake 5'),
      meaning: {
        az: 'qovluqda yenə `tea 3` yazılıb, deməli iş itməyib. dəyişiklik indi yalnız staging area-da yoxdur və növbəti commit-ə düşməyəcək.',
        en: 'the folder still says `tea 3`, so no work was lost. the change is only out of the staging area, and it will not go into the next commit.',
      },
      Picture: OutOfStaging,
    },
    {
      label: { az: 'köhnə menyunu istəyir', en: 'wants the old menu' },
      mood: 'happy',
      says: { az: 'qəhvədən əvvəlki dadlı idi!', en: 'the one before the coffee was tastier!' },
      example: terminal(coffeeCommitted, 'git log --oneline\ngit restore --source cb6fcff menu.txt\ncat menu.txt', 'c31a688 add coffee\ncb6fcff add the menu\ntea 2\ncake 5'),
      meaning: {
        az: 'id-ni `git log`-dan götürdük. qovluqdakı fayl `cb6fcff` commit-indəki hala qayıtdı, qəhvə yoxdur. tarixçə isə dəyişmədi: hər iki commit yerindədir. diqqət: faylda commit olunmamış dəyişiklik varsa, bu əmr onun üstünə yazır.',
        en: 'we took the id from `git log`. the file in the folder is back to how it was in the commit `cb6fcff`, without coffee. the history did not change: both commits are still there. careful: if the file has changes that are not committed, this command writes over them.',
      },
      Picture: OlderCommit,
    },
  ],
}

const ignoring: Part = {
  title: { az: '`.gitignore`: Git-in görməməli olduqları', en: '`.gitignore`: what Git should not see' },
  paragraphs: [
    {
      az: 'bəzi şeylər tarixçəyə düşməməlidir: parollar, proqramların özlərinin yaratdığı qovluqlar. adlarını `.gitignore` adlı fayla yaz, hər sətirdə bir ad. qovluğun adının sonuna `/` qoyulur.',
      en: 'some things should not get into the history: passwords, and folders that programs make by themselves. write their names into a file called `.gitignore`, one per line. the name of a folder gets a `/` at the end.',
    },
    {
      az: '`git status` belə faylı göstərmir, `git add .` da götürmür (`.` burada “bu qovluqdakı hər şey” deməkdir). `.gitignore`-un özünü isə commit edirsən ki, hamıda eyni qayda olsun.',
      en: '`git status` does not show such a file, and `git add .` does not take it (here `.` means “everything in this folder”). you do commit `.gitignore` itself, so that everybody has the same rules.',
    },
    {
      az: 'commit olunmuş fayla `.gitignore` təsir etmir. onu izləməkdən `git rm --cached` çıxarır, amma köhnə commit-lərdə yenə qalır. bunu commit və push etsən, növbəti pull-da fayl başqalarının qovluğundan silinir. köhnə commit-lərə parol düşübsə, faylı silmək bəs etmir: parolu dəyiş.',
      en: '`.gitignore` does nothing for a file that was already committed. `git rm --cached` makes Git stop following it, but it stays in the old commits. when you commit and push this, the file disappears from other people’s folders at their next pull. if a password got into the old commits, deleting the file is not enough: change the password.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'qovluqda `passwords.txt` var. dolma onu necə gizlətsin?', en: 'there is a `passwords.txt` in the folder. how can dolma hide it?' },
  choices: [
    {
      label: { az: 'gizlətməsin', en: 'not at all' },
      mood: 'shocked',
      says: { az: 'görünür.', en: 'visible.' },
      example: terminal(withPasswords, 'git status --short', '?? passwords.txt'),
      meaning: {
        az: '`--short` statusu qısa göstərir, `??` isə untracked deməkdir. indi kimsə `git add .` yazsa, parol da commit-ə gedər.',
        en: '`--short` makes the status short, and `??` means untracked. if somebody types `git add .` now, the password goes into the commit too.',
      },
      Picture: SecretSeen,
    },
    {
      label: { az: '`.gitignore`-a yazsın', en: 'write it into `.gitignore`' },
      mood: 'happy',
      says: { az: 'sirr.', en: 'secret.' },
      example: terminal(withPasswords, '# add "passwords.txt" to .gitignore\ngit status --short', '?? .gitignore'),
      meaning: {
        az: 'parol faylı qovluqdadır, amma Git onu daha göstərmir. siyahıda yalnız təzə `.gitignore` qaldı, onu commit etmək olar.',
        en: 'the password file is still in the folder, but Git does not show it anymore. only the new `.gitignore` is on the list, and that one is safe to commit.',
      },
      Picture: SecretHidden,
    },
    {
      label: { az: 'commit-dən sonra yazsın', en: 'write it after the commit' },
      mood: 'crying',
      says: { az: 'gecdir.', en: 'late.' },
      example: terminal(passwordsCommitted, '# add "passwords.txt" to .gitignore\n# add "cake456" to passwords.txt\ngit status --short', ' M passwords.txt\n?? .gitignore'),
      meaning: {
        az: '`M` “dəyişib” deməkdir. fayl artıq commit olunmuşdu, ona görə Git onu izləməyə davam edir və yeni parolu da görür.',
        en: '`M` means “modified”. the file had already been committed, so Git goes on following it and sees the new password as well.',
      },
      Picture: SecretInside,
    },
    {
      label: same('`git rm --cached`'),
      mood: 'sleepy',
      says: { az: 'burax.', en: 'release.' },
      example: terminal(`${passwordsCommitted}\n# add "passwords.txt" to .gitignore`, 'git rm --cached passwords.txt\ngit status --short\nls', "rm 'passwords.txt'\nD  passwords.txt\n?? .gitignore\nmenu.txt\npasswords.txt"),
      meaning: {
        az: '`D` növbəti commit-də faylın olmayacağını deyir. `ls` isə göstərir ki, faylın özü qovluqdan getməyib. köhnə commit-də parol hələ də oxunur, ona görə parolu dəyiş.',
        en: '`D` says that the file will not be in the next commit. `ls` shows that the file itself is still in the folder. the password can still be read in the old commit, so change it.',
      },
      Picture: SecretLetGo,
    },
  ],
}

const remotes: Part = {
  title: { az: 'Git və GitHub eyni şey deyil', en: 'Git and GitHub are not the same thing' },
  paragraphs: [
    {
      az: 'Git kompüterindəki proqramdır, commit üçün internet lazım deyil. GitHub isə Git repository-lərini internetdə saxlayan saytdır, birgə işləmək üçün alətləri də var. başqa belə saytlar da mövcuddur.',
      en: 'Git is a program on your computer, and a commit needs no internet. GitHub is a website that keeps Git repositories online and has tools for working together. there are other sites like it.',
    },
    {
      az: 'repo-nun başqa yerdəki nüsxəsinə remote deyilir, adı adətən `origin` olur. `git clone` remote-u bütün tarixçəsi ilə sənə köçürür. `git push` sənin commit-lərini ora göndərir, `git pull` oradakı təzə commit-ləri gətirib səninkilərə qatır.',
      en: 'a copy of the repo in another place is called a remote, and its name is usually `origin`. `git clone` copies a remote to you with its whole history. `git push` sends your commits there, and `git pull` brings the new commits from there and joins them with yours.',
    },
    {
      az: 'öz qovluğunu remote-a bir dəfə bağlayırsan: `git remote add origin ünvan`, sonra `git push -u origin main`. GitHub-da ünvan `https://` ilə başlaya bilər. bizdə remote rolunu eyni kompüterdəki `shared.git` qovluğu oynayır.',
      en: 'you connect your own folder to a remote once: `git remote add origin address`, then `git push -u origin main`. on GitHub the address can start with `https://`. here a folder on the same computer, `shared.git`, plays the remote.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri commit-ləri hansı tərəfə uçursun?', en: 'which way should xəzri blow the commits?' },
  choices: [
    {
      label: same('`git clone`'),
      mood: 'happy',
      says: { az: 'bütöv qovluğu gətirdim, vıyyy!', en: 'i brought the whole folder, whoosh!' },
      example: terminal(`${shared}\nmkdir ../noxud\ncd ../noxud`, 'git clone ../shared.git tea-house\ncd tea-house\ngit log --oneline', "Cloning into 'tea-house'...\ndone.\ncb6fcff add the menu"),
      meaning: {
        az: 'yeni `tea-house` qovluğu yarandı: fayllar da, tarixçə də içindədir. `git init` lazım deyil, `origin` da artıq bağlıdır.',
        en: 'a new folder `tea-house` was made, with the files and the history inside. no `git init` is needed, and `origin` is already connected.',
      },
      Picture: Cloned,
    },
    {
      label: same('`git push`'),
      mood: 'smug',
      says: { az: 'sənin commit-in getdi, tutma!', en: 'there goes your commit, let go!' },
      example: terminal(`${shared}\n# add "coffee 4" to menu.txt\ngit add menu.txt\ngit commit -m "add coffee"`, 'git push', 'To ../shared.git\n   cb6fcff..c31a688  main -> main'),
      meaning: {
        az: 'remote-dakı `main` `cb6fcff`-dən `c31a688`-ə keçdi. push commit-ləri göndərir: commit etmədiyin dəyişiklik səndə qalır. səndə bundan əvvəl bir neçə texniki sətir də çıxa bilər.',
        en: 'the `main` on the remote went from `cb6fcff` to `c31a688`. a push sends commits: a change that you did not commit stays with you. you may see a few more technical lines before these.',
      },
      Picture: Pushed,
    },
    {
      label: same('`git pull`'),
      mood: 'loving',
      says: { az: 'noxuddan qəhvə gətirmişəm!', en: 'i brought coffee from noxud!' },
      example: terminal(noxudPushed, 'git pull', 'From ../shared\n   cb6fcff..7d96a84  main       -> origin/main\nUpdating cb6fcff..7d96a84\nFast-forward\n menu.txt | 1 +\n 1 file changed, 1 insertion(+)'),
      meaning: {
        az: 'noxud öz commit-ini push etmişdi, sən isə onu pull ilə aldın: `menu.txt`-ə bir sətir gəldi. Git özü yoxlamır, `git pull` yazmasan, təzəliklərdən xəbərin olmaz.',
        en: 'noxud had pushed a commit, and you got it with a pull: one line came into `menu.txt`. Git does not check by itself, so without `git pull` you will not hear about the news.',
      },
      Picture: Pulled,
    },
    {
      label: { az: 'ikisi də göndərib', en: 'both of them push' },
      mood: 'furious',
      says: { az: 'qapı bağlıdır! məndən əvvəl gələn var.', en: 'the door is shut! somebody was here first.' },
      example: terminal(`${noxudPushed}\n# add "open 9-22" to hours.txt\ngit add hours.txt\ngit commit -m "add hours"`, 'git push', "To ../shared.git\n ! [rejected]        main -> main (fetch first)\nerror: failed to push some refs to '../shared.git'\nhint: Updates were rejected because the remote contains work that you do not\nhint: have locally. This is usually caused by another repository pushing to\nhint: the same ref. If you want to integrate the remote changes, use\nhint: 'git pull' before pushing again.\nhint: See the 'Note about fast-forwards' in 'git push --help' for details."),
      meaning: {
        az: 'remote-da səndə olmayan commit var, ona görə push rədd edildi. heç nə itməyib: əvvəl `git pull --no-rebase`, sonra yenə `git push`. (`--no-rebase` “iki işi merge ilə birləşdir” deməkdir. onsuz Git burada “divergent branches” deyib dayana bilər.) pull zamanı iki işin necə birləşdiyi növbəti dərsdədir.',
        en: 'the remote has a commit that you don’t have, so the push was rejected. nothing is lost: first `git pull --no-rebase`, then `git push` again. (`--no-rebase` means “join the two with a merge”. without it Git may stop here and say “divergent branches”.) how the two pieces of work are joined is in the next lesson.',
      },
      Picture: Refused,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'two-of-five', idea: 'places',
    question: {
      az: 'beş faylı dəyişdin. ikisini `git add` etdin, sonra `git commit` yazdın. commit-ə nə düşdü?',
      en: 'you changed five files. you ran `git add` on two of them and then `git commit`. what is in the commit?',
    },
    options: [
      { az: 'yalnız `add` etdiyin iki dəyişiklik', en: 'only the two changes that you added' },
      { az: 'beş dəyişikliyin hamısı birdən', en: 'all five of the changes at once' },
      { az: '`add` etmədiyin üç dəyişiklik', en: 'the three changes that you did not add' },
      { az: 'heç nə, `add` hamısı üçün lazımdır', en: 'nothing, because all of them need an `add`' },
    ],
    explanation: {
      az: 'commit staging area-da olanı yazır. qalan üç dəyişiklik qovluqda durur və növbəti commit-i gözləyir.',
      en: 'a commit writes down what is in the staging area. the other three changes stay in the folder and wait for another commit.',
    },
  },
  {
    kind: 'output', id: 'restore-sign', idea: 'restore',
    example: terminal(signCommitted, '# sign.txt was committed. it says: open\n# change "open" to "closed" in sign.txt\ngit restore sign.txt\ncat sign.txt', 'open'),
    explanation: {
      az: '`closed` hələ `add` olunmamışdı. `git restore` faylı son commit-dəki hala qaytardı.',
      en: '`closed` was not added yet. `git restore` brought the file back to how it was in the last commit.',
    },
  },
  {
    kind: 'output', id: 'restore-from-staging', idea: 'restore',
    example: terminal(signCommitted, '# sign.txt was committed. it says: open\n# change "open" to "closed" in sign.txt\ngit add sign.txt\n# change "closed" to "soon" in sign.txt\ngit restore sign.txt\ncat sign.txt', 'closed'),
    explanation: {
      az: '`git restore` faylı commit-dən yox, staging area-dan götürür. orada `closed` vardı, ona görə yalnız `soon` atıldı.',
      en: '`git restore` takes the version from the staging area. `closed` was there, so only `soon` was thrown away.',
    },
  },
  {
    kind: 'choice', id: 'read-diff', idea: 'diff',
    question: { az: '`git diff` bunu göstərir. faylda nə baş verib?', en: '`git diff` shows this. what happened in the file?' },
    example: { language: 'text', code: ' cake 5\n-juice 3\n+juice 4\n+water 1' },
    options: [
      { az: 'şirənin qiyməti dəyişib, su əlavə olunub', en: 'the price of juice changed, and water was added' },
      { az: 'şirə və su əlavə olunub, tort silinib', en: 'juice and water were added, and cake was removed' },
      { az: 'şirənin qiyməti dəyişib, tort silinib', en: 'the price of juice changed, and cake was removed' },
      { az: 'şirə silinib, su iki dəfə əlavə olunub', en: 'juice was removed, and water was added twice' },
    ],
    explanation: {
      az: 'eyni sətrin köhnəsi `-`, təzəsi `+` ilədir: `juice 3` sətri `juice 4` olub. `water 1` yalnız `+` ilədir, yəni təzədir. işarəsiz `cake 5` dəyişməyib.',
      en: 'the old line has a `-` and the new one a `+`: `juice 3` became `juice 4`. `water 1` only has a `+`, so it is new. `cake 5` has no sign, so it did not change.',
    },
  },
  {
    kind: 'choice', id: 'too-late-ignore', idea: 'ignore',
    question: {
      az: '`key.txt` keçən həftə commit olunub. bu gün adını `.gitignore`-a yazdın. nə dəyişdi?',
      en: '`key.txt` was committed last week. today you wrote its name into `.gitignore`. what changed?',
    },
    options: [
      { az: 'heç nə, Git onu yenə izləyir', en: 'nothing, Git still follows it' },
      { az: 'fayl köhnə commit-lərdən silindi', en: 'it was removed from the old commits' },
      { az: 'fayl kompüterdən tam silindi', en: 'it was deleted from the computer' },
      { az: 'Git onu izləməyi dayandırdı', en: 'Git stopped following the file' },
    ],
    explanation: {
      az: '`.gitignore` yalnız izlənməyən fayllara aiddir. əvvəl `git rm --cached key.txt` lazımdır, açarı isə dəyişmək: köhnə commit-də o hələ də oxunur.',
      en: '`.gitignore` is only for files that are not followed yet. first you need `git rm --cached key.txt`, and a new key: the old one can still be read in the old commit.',
    },
  },
  {
    kind: 'choice', id: 'no-internet', idea: 'remote',
    question: { az: 'qatardasan, internet yoxdur. repo-n GitHub-a bağlıdır. hansı əmr alınmayacaq?', en: 'you are on a train without internet. your repo is connected to GitHub. which command will fail?' },
    options: [same('`git push`'), same('`git commit`'), same('`git log`'), same('`git diff`')],
    explanation: {
      az: 'tarixçə `.git` qovluğunda, yəni kompüterindədir. yalnız remote ilə danışan əmrlərə, məsələn `push` və `pull`-a internet lazımdır.',
      en: 'the history is in the folder `.git` on your own computer. only commands that talk to the remote, like `push` and `pull`, need the internet.',
    },
  },
  {
    kind: 'choice', id: 'rejected', idea: 'remote',
    question: { az: '`git push` “rejected” dedi: remote-da səndə olmayan commit var. nə edirsən?', en: '`git push` said “rejected”: the remote has a commit that you don’t have. what do you do?' },
    options: [
      { az: 'əvvəl `git pull --no-rebase`, sonra yenə `git push`', en: 'first `git pull --no-rebase`, then `git push` again' },
      { az: 'əvvəl `git init`, sonra yenə `git push`', en: 'first `git init`, then `git push` again' },
      { az: '`.git` qovluğunu silib yenidən başlayıram', en: 'delete the folder `.git` and start over' },
      { az: 'commit-i ləğv olunmuş sayıb yenidən yazıram', en: 'treat my commit as lost and write it again' },
    ],
    explanation: {
      az: 'sənin commit-in yerindədir, amma remote-dakı ilə hələ birləşməyib. `git pull --no-rebase` onları birləşdirir.',
      en: 'your commit is still there, it is just not joined with the one on the remote. `git pull --no-rebase` joins them.',
    },
  },
  {
    kind: 'choice', id: 'without-dot-git', idea: 'repository',
    question: { az: 'kimsə repo-dakı `.git` qovluğunu silib. remote da yoxdur. nə itdi?', en: 'somebody deleted the folder `.git` in a repo. there is no remote. what is lost?' },
    options: [
      { az: 'bütün commit-lər, amma indiki fayllar qalır', en: 'all the commits, but the current files are still there' },
      { az: 'indiki fayllar, amma bütün commit-lər qalır', en: 'the current files, but all the commits are still there' },
      { az: 'yalnız son commit, əvvəlkilər isə yerindədir', en: 'only the last commit, and the older ones are still there' },
      { az: 'heç nə, çünki `git status` onu qaytaracaq', en: 'nothing, because `git status` will bring it back' },
    ],
    explanation: {
      az: 'tarixçə məhz `.git`-in içindədir. o gedəndə qovluq adi qovluğa çevrilir. remote olsaydı, tarixçəni `git clone` ilə geri almaq olardı.',
      en: 'the history lives inside `.git`. without it the folder is just a folder. with a remote you could get the history back with `git clone`.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-git-github', idea: 'remote',
    question: { az: 'Git ilə GitHub arasında fərq nədir?', en: 'what is the difference between Git and GitHub?' },
    options: [
      { az: 'Git tarixçə saxlayan proqramdır, GitHub repo-ları internetdə saxlayan sayt', en: 'Git is the program that keeps the history, GitHub is a site that keeps repos online' },
      { az: 'GitHub tarixçə saxlayan proqramdır, Git repo-ları internetdə saxlayan sayt', en: 'GitHub is the program that keeps the history, Git is a site that keeps repos online' },
      { az: 'eyni proqramdır: Git köhnə adı, GitHub isə onun təzə adıdır', en: 'they are the same program: Git is the old name and GitHub is the new one' },
    ],
    explanation: { az: 'GitHub hesabın olmasa da, Git ilə tam işləyə bilərsən.', en: 'you can work with Git completely even without a GitHub account.' },
  },
  {
    kind: 'choice', id: 'k-staging', idea: 'places',
    question: { az: 'staging area nəyə lazımdır?', en: 'what is the staging area for?' },
    options: [
      { az: 'növbəti commit-ə nəyin düşəcəyini seçməyə', en: 'to pick what goes into the next commit' },
      { az: 'commit-ləri başqalarına göstərməyə', en: 'to show your commits to other people' },
      { az: 'silinən faylları bir müddət saxlamağa', en: 'to keep deleted files for some time' },
    ],
    explanation: { az: '`git add` seçir, `git commit` seçiləni yazır. başqalarına göstərmək `push`-un işidir.', en: '`git add` picks, and `git commit` writes down what was picked. showing it to others is the job of `push`.' },
  },
  {
    kind: 'choice', id: 'k-commit', idea: 'places',
    question: { az: 'commit nədir?', en: 'what is a commit?' },
    options: [
      { az: 'seçilmiş halın id və mesajla tarixçəyə yazılması', en: 'a state you picked, written into the history with an id and a message' },
      { az: 'faylın hər Ctrl+S basanda yaranan ehtiyat nüsxəsi', en: 'a spare copy of a file that is made at every Ctrl+S' },
      { az: 'dəyişikliyin GitHub-dakı serverə göndərilməsi', en: 'sending a change to the server of GitHub' },
    ],
    explanation: { az: 'faylı yadda saxlamaq commit deyil, commit də push deyil. hərəsi ayrıca addımdır.', en: 'saving a file is not a commit, and a commit is not a push. each one is its own step.' },
  },
  {
    kind: 'choice', id: 'k-restore-danger', idea: 'restore',
    question: { az: '`git restore` nə vaxt təhlükəlidir?', en: 'when is `git restore` dangerous?' },
    options: [
      { az: 'dəyişiklik heç vaxt `add` və ya `commit` olunmayıbsa', en: 'when the change was never added or committed' },
      { az: 'fayl artıq bir neçə dəfə commit olunubsa', en: 'when the file was already committed several times' },
      { az: 'commit-lər hələ GitHub-a göndərilməyibsə', en: 'when the commits were not sent to GitHub yet' },
    ],
    explanation: { az: 'Git yalnız gördüyünü qaytara bilir. heç vaxt `add` etmədiyin mətni o görməyib.', en: 'Git can only bring back what it has seen. it never saw a text that you did not add.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'Git qovluğunun yaddaşıdır: vacib anları commit edirsən, o da kimin, nə vaxt, nəyi dəyişdiyini saxlayır və köhnə halı geri verə bilir.',
    en: 'Git is the memory of your folder: you commit the moments that matter, and it keeps who changed what and when, and can give you an old version back.',
  },
  opening,
  parts: [repository, threePlaces, lookingBack, restoring, ignoring, remotes],
  mistakes: [
    {
      title: { az: '`add`-dən sonra faylı yenə dəyişmək', en: 'changing the file again after `add`' },
      wrong: terminal(menuCommitted, '# add "coffee 4" to menu.txt\ngit add menu.txt\n# add "juice 3" to menu.txt\ngit commit -m "add drinks"\ngit status --short', '[main 5dcb912] add drinks\n 1 file changed, 1 insertion(+)\n M menu.txt'),
      right: terminal(menuCommitted, '# add "coffee 4" to menu.txt\n# add "juice 3" to menu.txt\ngit add menu.txt\ngit commit -m "add drinks"', '[main 704677b] add drinks\n 1 file changed, 2 insertions(+)'),
      why: {
        az: '`git add` faylın həmin andakı halını götürür. şirə sonra yazıldı, ona görə commit-ə bir sətir düşdü və `M` hələ də “dəyişib” deyir. son dəyişiklikdən sonra yenə `git add` et.',
        en: '`git add` takes the file as it is at that moment. the juice came later, so only one line got into the commit, and `M` still says “modified”. after your last change, run `git add` again.',
      },
    },
    {
      title: { az: 'commit edib işin GitHub-da olduğunu düşünmək', en: 'thinking that a commit is already on GitHub' },
      wrong: terminal(`${shared}\n# add "coffee 4" to menu.txt\ngit add menu.txt`, 'git commit -m "add coffee"\ngit status', "[main c31a688] add coffee\n 1 file changed, 1 insertion(+)\nOn branch main\nYour branch is ahead of 'origin/main' by 1 commit.\n  (use \"git push\" to publish your local commits)\n\nnothing to commit, working tree clean"),
      right: terminal(`${shared}\n# add "coffee 4" to menu.txt\ngit add menu.txt`, 'git commit -m "add coffee"\ngit push', '[main c31a688] add coffee\n 1 file changed, 1 insertion(+)\nTo ../shared.git\n   cb6fcff..c31a688  main -> main'),
      why: {
        az: 'commit yalnız sənin kompüterindədir. “ahead by 1 commit” elə bunu deyir: səndə remote-dan bir commit artıqdır. kompüterin xarab olsa, push edilməyən iş də gedər.',
        en: 'the commit is only on your computer. “ahead by 1 commit” says exactly that: you have one commit more than the remote. if your computer breaks, work that was not pushed is gone too.',
      },
    },
    {
      title: { az: 'heç nə deməyən mesaj yazmaq', en: 'writing a message that says nothing' },
      wrong: terminal(`${newRepository}\n# add "tea 2" to menu.txt\ngit add .\ngit commit -m "changes"\n# add "cake 5" to menu.txt\ngit add .\ngit commit -m "changes 2"\n# change "tea 2" to "tea 3" in menu.txt\ngit add .\ngit commit -m "asdf"`, 'git log --oneline', 'f19acd2 asdf\n8c079b7 changes 2\nf44cddb changes'),
      right: terminal(`${newRepository}\n# add "tea 2" to menu.txt\ngit add .\ngit commit -m "add the menu"\n# add "cake 5" to menu.txt\ngit add .\ngit commit -m "add cake"\n# change "tea 2" to "tea 3" in menu.txt\ngit add .\ngit commit -m "raise the price of tea to 3"`, 'git log --oneline', 'd21b2bc raise the price of tea to 3\n8a72037 add cake\ndd96666 add the menu'),
      why: {
        az: 'bir aydan sonra çayın nə vaxt bahalaşdığını axtaracaqsan. mesaj “nə etdim?” sualına cavab versin, onda tapmaq üçün hər commit-i açmaq lazım gəlməz.',
        en: 'in a month you will look for the day the tea got more expensive. let the message answer “what did i do?”, and nobody has to open every commit to find out.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'repository Git-in izlədiyi qovluqdur, tarixçə `.git`-in içindədir', en: 'a repository is a folder that Git follows, and the history is inside `.git`' },
      { az: 'qovluq → `git add` → staging area → `git commit` → tarixçə', en: 'folder → `git add` → staging area → `git commit` → history' },
      { az: '`git status` nə haradadır, `git log` nə olub, `git diff` hansı sətir dəyişib', en: '`git status`: what is where. `git log`: what happened. `git diff`: which lines changed' },
      { az: '`git restore` faylı qaytarır, `add` olunmamış dəyişikliyi isə həmişəlik atır', en: '`git restore` brings a file back, and throws changes that were not added away for good' },
      { az: 'parolu commit-dən əvvəl `.gitignore`-a yaz. commit olunubsa, parolu dəyiş', en: 'put a password file into `.gitignore` before you commit. if it is too late, change the password' },
      { az: 'Git proqramdır, GitHub sayt. `push` göndərir, `pull` gətirir, `clone` bütöv köçürür', en: 'Git is a program, GitHub is a site. `push` sends, `pull` brings, `clone` copies everything' },
    ],
    example: { language: 'bash', code: 'git init -b main\ngit add menu.txt\ngit commit -m "add the menu"\ngit remote add origin <address>\ngit push -u origin main' },
  },
  game: {
    kind: 'serve',
    task: { az: 'müştərilər işi deyir, əmri sən ver. çay soyumasın!', en: 'the customers say what they need, and you give the command. don’t let the tea get cold!' },
    customers: [
      { who: 'nergiz', order: { az: 'indicə menyuda hansı sətirləri dəyişdim?', en: 'which lines of the menu did i change just now?' }, answers: [same('`git diff`'), same('`git log`'), same('`git push`')] },
      { who: 'kamran', order: { az: 'mənə bütün commit-lərin siyahısı lazımdır!', en: 'i need the list of all commits!' }, answers: [same('`git log`'), same('`git add .`'), same('`git restore .`')] },
      { who: 'lale', order: { az: 'növbəti commit-ə yalnız menyu düşsün.', en: 'only the menu should go into the next commit.' }, answers: [same('`git add menu.txt`'), same('`git add .`'), same('`git restore menu.txt`')] },
      { who: 'noxud', order: { az: 'menyuda cızma-qara etdim. heç `add` etməmişəm, at getsin!', en: 'i scribbled on the menu. it was never added, throw it away!' }, answers: [same('`git restore menu.txt`'), same('`git restore --staged menu.txt`'), same('`git commit -m "oops"`')] },
      { who: 'xezri', order: { az: 'commit-lərimi remote-a uçur!', en: 'blow my commits over to the remote!' }, answers: [same('`git push`'), same('`git pull`'), same('`git clone`')] },
      { who: 'dolma', order: { az: 'gətir.', en: 'bring.' }, answers: [same('`git pull`'), same('`git push`'), same('`git status`')] },
    ],
  },
  quiz,
  kamran,
  links: [
    { title: 'Pro Git: Recording changes to the repository', url: 'https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository' },
    { title: 'Git: git init', url: 'https://git-scm.com/docs/git-init' },
    { title: 'Git: git restore', url: 'https://git-scm.com/docs/git-restore' },
    { title: 'Git: gitignore', url: 'https://git-scm.com/docs/gitignore' },
    { title: 'GitHub Docs: About GitHub and Git', url: 'https://docs.github.com/en/get-started/start-your-journey/about-github-and-git' },
    { title: 'GitHub Docs: Removing sensitive data', url: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository' },
  ],
}
