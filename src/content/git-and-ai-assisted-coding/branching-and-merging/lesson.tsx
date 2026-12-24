import type { Example, Lesson, LocalizedText, Part, Question, Scene } from '../../types'
import {
  Agreed, BeforeTheMerge, BranchPushed, ChangeCameAlong, CleanedUp, Discussed, FastForward, MarkedFile, NotAllowed,
  OneMoved, OnePriceProps, OnlyMain, OnMain, OnNewMenu, SameLine, StillNeeded, TwoNames, TwoParents, WrongWay,
} from './pictures'

// Every answer after a command came out of a real terminal. `setup` is what happened in the folder before.
const terminal = (setup: string, code: string, prints: string) => ({ language: 'bash', setup, code, prints }) satisfies Example

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// ---- what the folder looked like before an example ----

const newRepository = 'git init -b main\ngit config user.name lale\ngit config user.email lale@404.example'
const menuCommitted = `${newRepository}\n# add "tea 2" to menu.txt\n# add "cake 5" to menu.txt\ngit add menu.txt\ngit commit -m "add the menu"`
const coffee = '# add "coffee 4" to menu.txt\ngit add menu.txt\ngit commit -m "add coffee"'
const coffeeOnBranch = `${menuCommitted}\ngit switch -c new-menu\n${coffee}`
const hoursOnMain = '# add "open 9-22" to hours.txt\ngit add hours.txt\ngit commit -m "add hours"'
// noxud and lalə both change the price of tea.
const twoPrices = `${menuCommitted}
git switch -c noxud
# change "tea 2" to "tea 1" in menu.txt
git add menu.txt
git commit -m "cheaper tea"
git switch main
# change "tea 2" to "tea 3" in menu.txt
git add menu.txt
git commit -m "dearer tea"`
const inConflict = `${twoPrices}\ngit merge noxud`
const signOnMain = `${newRepository}\n# add "open" to sign.txt\ngit add sign.txt\ngit commit -m "add the sign"`
const shared = `${menuCommitted}\ngit init --bare ../shared.git -b main\ngit remote add origin ../shared.git\ngit push -u origin main`
// The merge button of the site, played by a second copy of the repo.
const mergedOnSite = `${shared}
git switch -c new-menu
${coffee}
git push -u origin new-menu
git clone ../shared.git ../site
cd ../site
git config user.name kamran
git config user.email kamran@404.example
git merge --no-ff -m "merge new-menu" origin/new-menu
git push
cd ../tea-house`

const opening: Scene = {
  cast: { left: 'noxud', behind: 'lale', right: 'kamran' },
  Props: OnePriceProps,
  shots: [
    {
      seconds: 1.8, speaker: 'lale', moods: { lale: 'happy', noxud: 'shocked' },
      text: { az: 'çay bahalaşdı. menyuya 3 yazıram.', en: 'tea got dearer. i am writing 3.' },
    },
    {
      seconds: 1.8, speaker: 'noxud', moods: { noxud: 'smug', lale: 'shocked' },
      text: { az: 'yox, ucuzlaşdı! 1 yazıram.', en: 'no, it got cheaper! i am writing 1.' },
    },
    {
      seconds: 2, speaker: 'kamran', moods: { kamran: 'crying', lale: 'shocked', noxud: 'calm' },
      text: { az: 'bir çay 31 manat?!', en: '31 manat for one tea?!' },
    },
    {
      seconds: 2.2, speaker: 'lale', moods: { lale: 'furious', noxud: 'calm', kamran: 'crying' },
      text: { az: 'hərə öz vərəqində yazsın, sonra birləşdirək!', en: 'everybody gets a sheet, and then we join them!' },
    },
    {
      seconds: 1.6, speaker: 'noxud', moods: { noxud: 'happy', lale: 'sleepy', kamran: 'shocked' },
      text: { az: 'əla! dalaşmağı da sonraya saxlayaq.', en: 'great! we can save the fight for later.' },
    },
  ],
}

const names: Part = {
  title: { az: 'branch: commit-i göstərən ad', en: 'a branch: a name that points to a commit' },
  paragraphs: [
    {
      az: 'branch tarixçənin ayrıca xəttidir. orada yeni şey sınayırsan, `main` isə işlək qalır. bir neçə nəfər eyni vaxtda, bir-birinə mane olmadan işləyə bilir.',
      en: 'a branch is a separate line of the history. you try something new there, and `main` keeps working. several people can work at the same time without getting in each other’s way.',
    },
    {
      az: 'çoxları branch-i qovluğun nüsxəsi sanır. əslində o, bir commit-i göstərən addır, kağız nişan kimi. orada yeni commit edəndə ad özü həmin commit-ə keçir. ona görə branch bir göz qırpımında yaranır.',
      en: 'many people think that a branch is a copy of the folder. in fact it is a name that points to one commit, like a paper label. when you commit there, the label moves to the new commit by itself. that is why making a branch takes no time.',
    },
    {
      az: '`git switch -c new-menu` yeni branch yaradır (`-c`: create) və ona keçir. `HEAD` “sən buradasan” deməkdir, `git branch` siyahısında isə bu yer `*` ilə göstərilir. köhnə dərslərdə `git checkout -b` görsən, eyni işi görür.',
      en: '`git switch -c new-menu` makes a new branch (`-c` for create) and moves you to it. `HEAD` means “you are here”, and in the list of `git branch` that place has a `*`. in older lessons you may see `git checkout -b`: it does the same.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo yeni menyunu sınamaq istəyir. nə yazsın?', en: 'samo wants to try a new menu. what should he type?' },
  choices: [
    {
      label: same('`git branch`'),
      mood: 'sleepy',
      says: { az: 'bir yol var, mən də onun üstündəyəm.', en: 'there is one road, and i am on it.' },
      example: terminal(menuCommitted, 'git branch', '* main'),
      meaning: {
        az: '`git branch` tək yazılanda branch-lərin siyahısını verir. hələlik bircə `main` var və `*` göstərir ki, sən oradasan.',
        en: '`git branch` on its own lists the branches. so far there is only `main`, and the `*` says that you are on it.',
      },
      Picture: OnlyMain,
    },
    {
      label: same('`git switch -c new-menu`'),
      mood: 'happy',
      says: { az: 'ikinci nişan! qazanı da ikiləşdirək?', en: 'a second label! shall we get a second boiler too?' },
      example: terminal(menuCommitted, 'git switch -c new-menu\ngit branch', "Switched to a new branch 'new-menu'\n  main\n* new-menu"),
      meaning: {
        az: 'yeni ad yarandı, amma heç bir fayl köçürülmədi: `main` də, `new-menu` də hələ eyni commit-i göstərir. `*` indi `new-menu`-dadır.',
        en: 'there is a new name, but no file was copied: `main` and `new-menu` still point to the same commit. the `*` is now at `new-menu`.',
      },
      Picture: TwoNames,
    },
    {
      label: { az: 'orada commit etsin', en: 'commit there' },
      mood: 'smug',
      says: { az: 'mən getdim, main yerində qaldı.', en: 'i moved on, and main stayed where it was.' },
      example: terminal(`${menuCommitted}\ngit switch -c new-menu\n# add "coffee 4" to menu.txt\ngit add menu.txt`, 'git commit -m "add coffee"\ngit log --oneline --decorate --all', '[new-menu c31a688] add coffee\n 1 file changed, 1 insertion(+)\nc31a688 (HEAD -> new-menu) add coffee\ncb6fcff (main) add the menu'),
      meaning: {
        az: 'yalnız `new-menu` irəli getdi, `main` köhnə commit-dədir. `--decorate` branch adlarını, `--all` bütün branch-ləri göstərir. `HEAD -> new-menu` “sən `new-menu`-dasan” deməkdir.',
        en: 'only `new-menu` moved on, and `main` is still at the old commit. `--decorate` shows the names of the branches, and `--all` shows all branches. `HEAD -> new-menu` means “you are on `new-menu`”.',
      },
      Picture: OneMoved,
    },
  ],
}

const switching: Part = {
  title: { az: 'branch-lər arasında keçmək', en: 'going from branch to branch' },
  paragraphs: [
    {
      az: '`git switch main` yazanda Git qovluqdakı faylları `main`-in son commit-indəki hala gətirir. o biri branch-də yazdıqların yox olmur: ora qayıdanda faylın içində yenə görünür.',
      en: 'when you type `git switch main`, Git turns the files in your folder into what they were in the last commit of `main`. what you wrote on the other branch is not gone: go back, and it is in the file again.',
    },
    {
      az: 'commit etmədiyin dəyişiklik varsa, iki cür ola bilər. dəyişdiyin fayl hər iki branch-də eynidirsə, dəyişiklik səninlə birgə keçir. fərqlidirsə, Git keçidi dayandırır ki, işin silinməsin.',
      en: 'with changes that are not committed, there are two cases. if the file you changed is the same on both branches, the change comes along with you. if it is different, Git stops, so that your work is not wiped out.',
    },
    {
      az: 'ən rahat vərdiş belədir: əvvəl commit et, sonra keç.',
      en: 'the easiest habit: commit first, then switch.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'qəhvə yalnız `new-menu`-da var. noxud hara keçsin?', en: 'the coffee is only on `new-menu`. where should noxud go?' },
  choices: [
    {
      label: { az: '`main`-ə', en: 'to `main`' },
      mood: 'shocked',
      says: { az: 'qəhvə hanı?! mən içməmişəm!', en: 'where is the coffee?! i did not drink it!' },
      example: terminal(coffeeOnBranch, 'git switch main\ncat menu.txt', "Switched to branch 'main'\ntea 2\ncake 5"),
      meaning: {
        az: 'bu, həmin fayldır, amma mətni indi `main`-dəki kimidir. qəhvə `new-menu`-nun commit-ində sağ-salamatdır.',
        en: 'it is the same file with the same name, but now it has the text of `main`. the coffee is safe in the commit of `new-menu`.',
      },
      Picture: OnMain,
    },
    {
      label: { az: 'geri, `new-menu`-ya', en: 'back to `new-menu`' },
      mood: 'happy',
      says: { az: 'qayıtdı! mən bilirdim ki, qayıdacaq.', en: 'it is back! i knew it all along.' },
      example: terminal(`${coffeeOnBranch}\ngit switch main`, 'git switch new-menu\ncat menu.txt', "Switched to branch 'new-menu'\ntea 2\ncake 5\ncoffee 4"),
      meaning: {
        az: 'bu dəfə `-c` yoxdur, çünki branch artıq var. Git faylı `new-menu`-nun son commit-indəki hala gətirdi.',
        en: 'no `-c` this time, because the branch exists already. Git turned the file into what it was in the last commit of `new-menu`.',
      },
      Picture: OnNewMenu,
    },
    {
      label: { az: 'commit-siz, fayl eynidir', en: 'no commit, same file' },
      mood: 'smug',
      says: { az: 'dəyişikliyi də cibimdə gətirdim.', en: 'i brought the change along in my pocket.' },
      example: terminal(`${menuCommitted}\ngit switch -c new-menu`, '# change "tea 2" to "tea 3" in menu.txt\ngit switch main', "Switched to branch 'main'\nM\tmenu.txt"),
      meaning: {
        az: 'burada `new-menu` təzə yaranıb, menyu hələ hər iki branch-də eynidir. dəyişiklik heç bir branch-ə yazılmamışdı, ona görə səninlə `main`-ə keçdi. `M` bunu xatırladır.',
        en: 'here `new-menu` is brand new, and the menu is still the same on both branches. the change was not written into any branch yet, so it came along to `main`. the `M` reminds you of it.',
      },
      Picture: ChangeCameAlong,
    },
    {
      label: { az: 'commit-siz, fayl fərqlidir', en: 'no commit, different file' },
      mood: 'furious',
      says: { az: 'buraxmır! deyir, əvvəl yığışdır.', en: 'it won’t let me! it says: tidy up first.' },
      example: terminal(coffeeOnBranch, '# change "tea 2" to "tea 3" in menu.txt\ngit switch main', 'error: Your local changes to the following files would be overwritten by checkout:\n\tmenu.txt\nPlease commit your changes or stash them before you switch branches.\nAborting'),
      meaning: {
        az: 'keçsəydin, `main`-dəki `menu.txt` sənin `tea 3`-ünün üstünə yazılardı. Git dayandı və heç nə dəyişmədi. commit et və yenə yoxla. (stash dəyişikliyi müvəqqəti kənara qoymaqdır, onu sonra öyrənərsən.)',
        en: 'the `menu.txt` of `main` would have been written over your `tea 3`. Git stopped, and nothing changed. commit and try again. (stash means putting changes aside for a while, and it can wait.)',
      },
      Picture: NotAllowed,
    },
  ],
}

const merging: Part = {
  title: { az: 'merge: iki xətti birləşdirmək', en: 'merge: joining two lines' },
  paragraphs: [
    {
      az: '`git merge new-menu` o biri branch-in işini olduğun branch-ə qatır. deməli əvvəl işi qəbul edəcək branch-ə keçirsən: `git switch main`. `new-menu`-nun özü dəyişmir.',
      en: '`git merge new-menu` brings the work of the other branch into the branch you are on. so first go to the branch that should receive it: `git switch main`. `new-menu` itself does not change.',
    },
    {
      az: 'sən ayrılandan sonra `main`-də yeni commit olmayıbsa, Git `main` adını irəli çəkir, vəssalam. buna fast-forward deyilir, yeni commit yaranmır.',
      en: 'if `main` got no new commits after you left it, Git just moves the name `main` forward. this is called a fast-forward, and no new commit is made.',
    },
    {
      az: 'hər iki tərəfdə yeni commit varsa, Git dəyişiklikləri birləşdirib merge commit yaradır: onun iki valideyni (parent) olur. ayrı fayllardakı dəyişikliklər öz-özünə birləşir. mesaj üçün editor açılmasın deyə `--no-edit` yaza bilərsən.',
      en: 'if both sides have new commits, Git joins the changes and makes a merge commit, which has two parents. changes in different files join by themselves. with `--no-edit` no editor opens for the message.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz qəhvəni `main`-ə necə gətirsin?', en: 'how can nərgiz bring the coffee to `main`?' },
  choices: [
    {
      label: { az: '`main` yerində durub', en: '`main` stood still' },
      mood: 'happy',
      says: { az: 'nişanı bir addım qabağa çəkdim. bitdi!', en: 'i moved the label one step ahead. done!' },
      example: terminal(`${coffeeOnBranch}\ngit switch main`, 'git merge new-menu\ngit log --oneline', 'Updating cb6fcff..c31a688\nFast-forward\n menu.txt | 1 +\n 1 file changed, 1 insertion(+)\nc31a688 add coffee\ncb6fcff add the menu'),
      meaning: {
        az: 'fast-forward: `main` indi `new-menu` ilə eyni commit-i göstərir. tarixçədə iki commit var idi, yenə ikidir.',
        en: 'a fast-forward: `main` now points to the same commit as `new-menu`. there were two commits in the history, and there are still two.',
      },
      Picture: FastForward,
    },
    {
      label: { az: 'hər ikisi irəli gedib', en: 'both moved on' },
      mood: 'loving',
      says: { az: 'qəhvə də gəldi, iş saatları da qaldı!', en: 'the coffee is here, and so are the hours!' },
      example: terminal(`${coffeeOnBranch}\ngit switch main\n${hoursOnMain}`, 'git merge --no-edit new-menu\ngit log --oneline --graph', "Merge made by the 'ort' strategy.\n menu.txt | 1 +\n 1 file changed, 1 insertion(+)\n*   f8fae76 Merge branch 'new-menu'\n|\\\n| * c31a688 add coffee\n* | 4fffcf5 add hours\n|/\n* cb6fcff add the menu"),
      meaning: {
        az: '`main`-də kimsə `hours.txt` yazmışdı, qəhvə isə `menu.txt`-də idi. dörd commit var, ən üstdəki merge commit-dir. `--graph` xətləri çəkir: hər `*` bir commit-dir. (`ort` Git-in birləşdirmə üsulunun adıdır.)',
        en: 'somebody had written `hours.txt` on `main`, and the coffee was in `menu.txt`. there are four commits, and the top one is the merge commit. `--graph` draws the lines: every `*` is a commit. (`ort` is the name of the way Git joins them.)',
      },
      Picture: TwoParents,
    },
    {
      label: { az: '`main`-ə keçməyi unudub', en: 'forgot to go to `main`' },
      mood: 'shocked',
      says: { az: 'necə yəni “hər şey yerindədir”? qəhvə yoxdur!', en: 'what do you mean, “up to date”? no coffee!' },
      example: terminal(coffeeOnBranch, 'git merge main\ngit branch', 'Already up to date.\n  main\n* new-menu'),
      meaning: {
        az: 'istiqamət tərsdir: `main`-i `new-menu`-ya qatmaq istədik, orada isə `main`-in bütün commit-ləri onsuz da var. merge-dən əvvəl `git branch` ilə harada olduğuna bax.',
        en: 'this is the wrong way round: we asked to bring `main` into `new-menu`, which has all commits of `main` anyway. before a merge, check with `git branch` where you are.',
      },
      Picture: WrongWay,
    },
  ],
}

const conflicts: Part = {
  title: { az: 'merge conflict: Git səndən soruşur', en: 'a merge conflict: Git is asking you' },
  paragraphs: [
    {
      az: 'lalə `main`-də çayı 3 etdi, noxud öz branch-ində 1. eyni sətir iki cür dəyişib və Git hansının düz olduğunu bilə bilməz. merge yarıda dayanır, buna merge conflict deyilir. heç nə xarab olmayıb: bu, sualdır.',
      en: 'lalə made the tea 3 on `main`, and noxud made it 1 on his branch. the same line changed in two ways, and Git can’t know which one is right. the merge stops halfway, and that is a merge conflict. nothing is broken: it is a question.',
    },
    {
      az: 'Git sualı faylın içinə yazır. `<<<<<<< HEAD` ilə `=======` arasında olduğun branch-in mətnidir, `=======` ilə `>>>>>>> noxud` arasında isə gələn branch-in mətni.',
      en: 'Git writes the question into the file. between `<<<<<<< HEAD` and `=======` is the text of the branch you are on, and between `=======` and `>>>>>>> noxud` is the text of the branch that is coming in.',
    },
    {
      az: 'cavab belə verilir: editor-da düzgün mətni saxla, üç işarə sətrini sil, sonra `git add` və `git commit`. (aşağıda bu düzəliş `#` ilə başlayan sətirdir.) fikrindən daşındınsa, `git merge --abort` səni merge-dən əvvəlki hala qaytarır. conflict-də etdiyin düzəlişlər isə silinir. merge-dən əvvəl öz işini commit et: commit olunmamış dəyişikliyi `--abort` həmişə qaytara bilmir.',
      en: 'you answer like this: in the editor keep the right text and delete the three lines with the signs, then `git add` and `git commit`. (below, the line with `#` stands for that edit.) changed your mind? `git merge --abort` takes you back to before the merge. the fixes you made in the conflict are thrown away. commit your own work before a merge: `--abort` can’t always bring back changes that were not committed.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə `main`-dədir, noxudun işini qatır. nə baş verir?', en: 'lalə is on `main` and merges noxud’s work. what happens?' },
  choices: [
    {
      label: same('`git merge noxud`'),
      mood: 'shocked',
      says: { az: 'noxud! yenə eyni sətir?!', en: 'noxud! the same line again?!' },
      example: terminal(twoPrices, 'git merge noxud', 'Auto-merging menu.txt\nCONFLICT (content): Merge conflict in menu.txt\nAutomatic merge failed; fix conflicts and then commit the result.'),
      meaning: {
        az: '“CONFLICT” sözündən sonra faylın adı yazılır, axırıncı sətir isə nə edəcəyini deyir: conflict-i həll et, sonra commit et.',
        en: 'after the word “CONFLICT” comes the name of the file, and the last line tells you what to do: fix the conflict, then commit.',
      },
      Picture: SameLine,
    },
    {
      label: { az: 'fayla baxsın', en: 'look into the file' },
      mood: 'calm',
      says: { az: 'yuxarıda mənimki, aşağıda keçininki.', en: 'mine is on top, the goat’s is below.' },
      example: terminal(inConflict, 'cat menu.txt', '<<<<<<< HEAD\ntea 3\n=======\ntea 1\n>>>>>>> noxud\ncake 5'),
      meaning: {
        az: '`tea 3` `main`-dəndir, `tea 1` `noxud` branch-indən. `cake 5` işarələrdən kənardadır: orada mübahisə yoxdur.',
        en: '`tea 3` is from `main`, and `tea 1` is from the branch `noxud`. `cake 5` is outside the signs: nobody argues about it.',
      },
      Picture: MarkedFile,
    },
    {
      label: { az: 'razılaşsınlar', en: 'agree on something' },
      mood: 'happy',
      says: { az: 'nə 3, nə 1. çay 2 olsun, barışdıq!', en: 'not 3 and not 1. let it be 2, and peace!' },
      example: terminal(inConflict, '# replace the conflict with "tea 2"\ngit add menu.txt\ngit commit -m "tea costs 2"\ncat menu.txt', '[main ed8276a] tea costs 2\ntea 2\ncake 5'),
      meaning: {
        az: 'cavab iki variantdan biri olmaya da bilər, qərar sənindir. `git add` Git-ə “bu fayl həll olundu” deyir, `git commit` isə merge-i tamamlayır.',
        en: 'the answer does not have to be one of the two, the decision is yours. `git add` tells Git “this file is solved”, and `git commit` finishes the merge.',
      },
      Picture: Agreed,
    },
    {
      label: same('`git merge --abort`'),
      mood: 'sleepy',
      says: { az: 'bu gün dalaşmağa halım yoxdur.', en: 'i have no strength to fight today.' },
      example: terminal(inConflict, 'git merge --abort\ncat menu.txt', 'tea 3\ncake 5'),
      meaning: {
        az: 'merge ləğv olundu, `main` əvvəlki kimidir. noxudun commit-i öz branch-ində qalır, sonra yenə cəhd edə bilərsən.',
        en: 'the merge was called off, and `main` is as it was. noxud’s commit is still on his branch, and you can try again later.',
      },
      Picture: BeforeTheMerge,
    },
  ],
}

const pullRequests: Part = {
  title: { az: 'pull request: qatmazdan əvvəl baxın', en: 'pull request: have a look before the merge' },
  paragraphs: [
    {
      az: 'komandada hərə öz branch-ini remote-a göndərir, sonra GitHub-da pull request (PR) açır. mənası budur: “işimi `main`-ə qatmaq istəyirəm, əvvəl baxın”.',
      en: 'in a team everybody pushes their own branch to the remote and then opens a pull request (PR) on GitHub. it means: “i would like to merge my work into `main`, please have a look first”.',
    },
    {
      az: 'PR-da diff görünür, başqaları şərh yazır, testlər (kodu yoxlayan proqramlar) da özü işləyə bilər. hamı razıdırsa, merge düyməsi basılır. PR Git-in əmri deyil, GitHub kimi saytların imkanıdır. adı oxşasa da, `git pull` başqa şeydir.',
      en: 'a PR shows the diff, other people write comments, and tests (programs that check the code) can run by themselves. when everybody agrees, somebody presses the merge button. a PR is not a command of Git but a feature of sites like GitHub. and `git pull` is something else, even if the name is similar.',
    },
    {
      az: 'merge-dən sonra `main`-ə keç, `git pull` et və işi bitmiş branch-i `git branch -d` ilə sil. commit-lər artıq `main`-dədir, silinən yalnız addır. sayt commit-ləri birinə yığıbsa (squash), `-d` imtina edə bilər: əvvəl işin `main`-də olduğunu yoxla, sonra `-D` yaz: o, soruşmadan silir.',
      en: 'after the merge go to `main`, run `git pull`, and delete the finished branch with `git branch -d`. its commits are in `main` now, so only the name is deleted. if the site packed the commits into one (squash), `-d` may refuse: check that your work is in `main`, and then use `-D`, which deletes without asking.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'noxudun qəhvəsi `main`-ə düşməzdən əvvəl kamran yoxlayır.', en: 'kamran checks noxud’s coffee before it gets into `main`.' },
  choices: [
    {
      label: { az: 'branch-i göndər', en: 'push the branch' },
      mood: 'calm',
      says: { az: 'iş gəldi. hələ heç nəyə qol çəkmirəm.', en: 'a case came in. i am not signing anything yet.' },
      example: terminal(`${shared}\ngit switch -c new-menu\n${coffee}`, 'git push -u origin new-menu', "To ../shared.git\n * [new branch]      new-menu -> new-menu\nbranch 'new-menu' set up to track 'origin/new-menu'."),
      meaning: {
        az: 'remote-da `new-menu` yarandı, oradakı `main` isə dəyişmədi. `-u` branch-i remote-dakı ilə bağlayır, növbəti dəfə `git push` bəs edir. bizdə remote qovluqdur, GitHub-da bundan sonra saytda PR açırsan.',
        en: 'the remote has a `new-menu` now, and its `main` did not change. `-u` ties the branch to the one on the remote, so next time `git push` is enough. our remote is a folder. on GitHub you would open the PR on the site now.',
      },
      Picture: BranchPushed,
    },
    {
      label: { az: 'PR-da danışın', en: 'talk in the PR' },
      mood: 'smug',
      says: { az: 'niyə 4? kim qərar verib? hə, stəkan böyükdür...', en: 'why 4? who decided that? ah, a big glass...' },
      example: { language: 'text', code: '# an example that we wrote\n\nadd coffee to the menu\nnew-menu -> main\n\n+coffee 4\n\nkamran: why 4 and not 3?\nnoxud:  it is a big glass.\nkamran: approved' },
      meaning: {
        az: 'bu, bizim yazdığımız nümunədir. PR-da nəyin hara qatılacağı, diff və söhbət bir yerdə durur. approved “razıyam” deməkdir. düzəliş lazımdırsa, həmin branch-ə yeni commit göndərirsən, PR özü yenilənir.',
        en: 'this is an example that we wrote. a PR keeps in one place what goes where, the diff and the talk. approved means “i agree”. if something has to change, push another commit to the same branch, and the PR updates itself.',
      },
      Picture: Discussed,
    },
    {
      label: { az: 'merge olundu, yığışdır', en: 'merged, now tidy up' },
      mood: 'happy',
      says: { az: 'iş bağlandı! nişanı çıxara bilərsən.', en: 'case closed! you can take the label off.' },
      example: terminal(mergedOnSite, 'git switch main\ngit pull -q\ngit branch -d new-menu\ncat menu.txt', "Switched to branch 'main'\nYour branch is up to date with 'origin/main'.\nDeleted branch new-menu (was c31a688).\ntea 2\ncake 5\ncoffee 4"),
      meaning: {
        az: '“up to date” yazısına aldanma: Git remote-dakı təzəlikdən hələ xəbərsizdir. merge olunmuş işi `git pull` gətirir (`-q` onu susdurur). branch silindi, qəhvə isə `main`-dədir.',
        en: 'don’t trust that “up to date”: Git has not heard the news from the remote yet. `git pull` brings the merged work (`-q` keeps it quiet). the branch is deleted, and the coffee is in `main`.',
      },
      Picture: CleanedUp,
    },
    {
      label: { az: 'merge-dən əvvəl sil', en: 'delete it before the merge' },
      mood: 'shocked',
      says: { az: 'dayan! dəlil hələ oradadır!', en: 'stop! the evidence is still in there!' },
      example: terminal(`${coffeeOnBranch}\ngit switch main`, 'git branch -d new-menu', "error: the branch 'new-menu' is not fully merged\nhint: If you are sure you want to delete it, run 'git branch -D new-menu'\nhint: Disable this message with \"git config set advice.forceDeleteBranch false\""),
      meaning: {
        az: 'qəhvə commit-i yalnız bu branch-dədir, ad silinsə, onu tapmaq çətinləşər. ona görə `-d` imtina edir. böyük `-D` isə soruşmur, silir: ehtiyatlı ol.',
        en: 'the coffee commit is only on this branch, and without the name it would be hard to find. so `-d` refuses. the capital `-D` does not ask, it deletes: be careful.',
      },
      Picture: StillNeeded,
    },
  ],
}

const quiz: Question[] = [
  {
    kind: 'choice', id: 'which-file', idea: 'switch',
    question: { az: '`main`-də `sign.txt`-də `open` yazılıb. bu əmrlərdən sonra qovluqdakı faylda nə var?', en: 'on `main`, `sign.txt` says `open`. what does the file in the folder say after this?' },
    example: { language: 'bash', code: 'git switch -c evening\n# change "open" to "closed" in sign.txt\ngit add sign.txt\ngit commit -m "evening sign"\ngit switch main' },
    options: [same('`open`'), same('`closed`'), { az: '`open` və `closed`, iki sətirdə', en: '`open` and `closed`, on two lines' }, { az: 'heç nə, fayl silinib', en: 'nothing, the file is gone' }],
    explanation: {
      az: '`closed` `evening` branch-inin commit-indədir. `main`-ə qayıdanda Git faylı `main`-dəki hala gətirir.',
      en: '`closed` is in the commit of the branch `evening`. when you go back to `main`, Git turns the file into what it is on `main`.',
    },
  },
  {
    kind: 'output', id: 'abort', idea: 'conflict',
    example: terminal(
      `${signOnMain}\ngit switch -c evening\n# change "open" to "closed" in sign.txt\ngit add sign.txt\ngit commit -m "evening sign"\ngit switch main\n# change "open" to "soon" in sign.txt\ngit add sign.txt\ngit commit -m "new sign"\ngit merge evening`,
      '# you are on main, sign.txt says: soon\n# on evening it says: closed\n# git merge evening made a conflict\ngit merge --abort\ncat sign.txt', 'soon',
    ),
    explanation: {
      az: '`--abort` merge-i ləğv edir. sən `main`-dəsən, orada isə merge-dən əvvəl `soon` yazılmışdı.',
      en: '`--abort` calls the merge off. you are on `main`, and before the merge it said `soon` there.',
    },
  },
  {
    kind: 'choice', id: 'fast-forward', idea: 'merge',
    question: {
      az: '`cakes` branch-ində 3 commit etdin. bu müddətdə `main`-də heç kim commit etməyib. `main`-də `git merge cakes` yazdın. nə oldu?',
      en: 'you made 3 commits on the branch `cakes`. nobody committed to `main` in the meantime. on `main` you run `git merge cakes`. what happens?',
    },
    options: [
      { az: '`main` irəli çəkildi, yeni commit yaranmadı', en: '`main` moves forward, and no new commit is made' },
      { az: 'iki valideynli bir merge commit yarandı', en: 'a merge commit with two parents is made' },
      { az: '3 commit bir commit-ə çevrildi', en: 'the 3 commits turn into a single one' },
      { az: 'conflict çıxdı, çünki `main` köhnədir', en: 'there is a conflict, because `main` is old' },
    ],
    explanation: {
      az: 'bu, fast-forward-dır: birləşdiriləcək ikinci xətt yoxdur, `main` adı `cakes`-in son commit-inə keçir.',
      en: 'this is a fast-forward: there is no second line to join, so the name `main` moves to the last commit of `cakes`.',
    },
  },
  {
    kind: 'choice', id: 'read-markers', idea: 'conflict',
    question: { az: '`main`-dəsən, `git merge winter` yazmısan. `winter` branch-ində nə yazılıb?', en: 'you are on `main` and ran `git merge winter`. what does it say on the branch `winter`?' },
    example: { language: 'text', code: '<<<<<<< HEAD\nopen 9-22\n=======\nopen 10-20\n>>>>>>> winter\nclosed on monday' },
    options: [same('`open 10-20`'), same('`open 9-22`'), { az: '`open 9-22` və `open 10-20`, ikisi də', en: '`open 9-22` and also `open 10-20`' }, { az: 'yalnız `closed on monday`', en: 'only `closed on monday`' }],
    explanation: {
      az: '`=======`-dən aşağısı gələn branch-indir, adı da `>>>>>>>`-dən sonra yazılıb. `closed on monday` isə hər iki tərəfdə eynidir.',
      en: 'below the `=======` is the branch that comes in, and its name stands after `>>>>>>>`. `closed on monday` is the same on both sides.',
    },
  },
  {
    kind: 'choice', id: 'finish-merge', idea: 'conflict',
    question: { az: 'conflict olan faylda düzgün mətni saxladın, işarələri sildin. merge-i necə bitirirsən?', en: 'in the file with the conflict you kept the right text and deleted the signs. how do you finish the merge?' },
    options: [
      same('`git add`, `git commit`'),
      same('`git merge --abort`'),
      same('`git switch main`, `git push`'),
      same('`git restore`, `git commit`'),
    ],
    explanation: {
      az: '`git add` faylın həll olunduğunu bildirir, `git commit` merge-i tamamlayır. `--abort` isə sənin düzəlişini də atardı.',
      en: '`git add` says that the file is solved, and `git commit` finishes the merge. `--abort` would throw away your fix as well.',
    },
  },
  {
    kind: 'choice', id: 'when-conflict', idea: 'conflict',
    question: { az: 'lalə `main`-də, noxud öz branch-ində commit etdi. hansı halda merge conflict çıxacaq?', en: 'lalə committed on `main`, noxud on his own branch. when will the merge end in a conflict?' },
    options: [
      { az: 'eyni sətri fərqli qiymətlərlə yazıblarsa', en: 'if they gave the same line different prices' },
      { az: 'ikisi ayrı-ayrı fayllar əlavə edibsə', en: 'if they both added files with different names' },
      { az: 'noxudun branch-i bir neçə gün qalıbsa', en: 'if noxud’s branch is already some days old' },
      { az: 'noxud laləyə nisbətən çox commit edibsə', en: 'if noxud made more commits than lalə did' },
    ],
    explanation: {
      az: 'Git vaxta və commit-lərin sayına baxmır. o, yalnız eyni yer iki cür dəyişəndə qərar verə bilmir.',
      en: 'Git does not care about the time or the number of commits. it only can’t decide when the same place changed in two ways.',
    },
  },
  {
    kind: 'choice', id: 'where-to-stand', idea: 'merge',
    question: { az: '`sale` branch-indəsən, hər şey commit olunub. işini `main`-ə qatmaq üçün nə yazırsan?', en: 'you are on the branch `sale`, and everything is committed. what do you type to merge your work into `main`?' },
    options: [
      same('`git switch main`, `git merge sale`'),
      same('`git merge main`, `git switch main`'),
      same('`git switch sale`, `git merge main`'),
      same('`git switch -c main`, `git merge sale`'),
    ],
    explanation: {
      az: 'əvvəl qəbul edən branch-ə keçirsən, sonra gələnin adını yazırsan. `-c` isə yeni branch yaratmaq üçündür, `main` artıq var.',
      en: 'first go to the branch that receives, then name the one that comes in. `-c` is for making a new branch, and `main` exists already.',
    },
  },
  {
    kind: 'choice', id: 'after-pr', idea: 'pull-request',
    question: { az: 'PR-ın GitHub-da merge olundu. kompüterindəki `main`-də isə dəyişiklik görünmür. niyə?', en: 'your PR was merged on GitHub. but the `main` on your computer does not show the change. why?' },
    options: [
      { az: '`main`-də hələ `git pull` etməmisən', en: 'you have not run `git pull` on `main` yet' },
      { az: 'PR-dan sonra branch-i silməmisən', en: 'you did not delete the branch after the PR' },
      { az: '`git commit`-i bir də yazmalı idin', en: 'you should have run `git commit` once more' },
      { az: 'PR yalnız şərh yazmaq üçündür', en: 'a PR is only there for writing comments' },
    ],
    explanation: {
      az: 'merge remote-da baş verib. sənin repo-n ayrıca nüsxədir, təzə commit-ləri ona `git pull` gətirir.',
      en: 'the merge happened on the remote. your repo is a separate copy, and `git pull` brings the new commits to it.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-what-branch', idea: 'branch',
    question: { az: 'Git-də branch əslində nədir?', en: 'what is a branch in Git, really?' },
    options: [
      { az: 'bir commit-i göstərən və yeni commit ilə irəli gedən ad', en: 'a name that points to a commit and moves on with every new one' },
      { az: 'layihənin bütün fayllarının köçürüldüyü ikinci qovluq', en: 'a second folder that all files of the project are copied to' },
      { az: 'commit olunmamış dəyişikliklərin saxlandığı yer', en: 'the place where changes that are not committed are kept' },
    ],
    explanation: { az: 'fayllar köçürülmür, ona görə böyük layihədə də branch dərhal yaranır.', en: 'no files are copied, so a branch is made at once even in a big project.' },
  },
  {
    kind: 'choice', id: 'k-why-branch', idea: 'branch',
    question: { az: 'niyə birbaşa `main`-də işləmirik?', en: 'why don’t we work directly on `main`?' },
    options: [
      { az: 'yarımçıq iş `main`-i və başqalarını pozmasın deyə', en: 'so that half-done work does not break `main` for the others' },
      { az: '`main`-də commit etməyə Git icazə vermədiyi üçün', en: 'because Git does not let anybody commit on `main`' },
      { az: '`main`-dəki commit-ləri geri qaytarmaq olmadığı üçün', en: 'because commits on `main` can never be undone' },
    ],
    explanation: { az: 'texniki cəhətdən `main` də adi branch-dir. onu işlək saxlamaq insanların razılaşmasıdır.', en: 'technically `main` is a branch like any other. keeping it working is something people agree on.' },
  },
  {
    kind: 'choice', id: 'k-merge-kinds', idea: 'merge',
    question: { az: 'merge commit adi commit-dən nə ilə fərqlənir?', en: 'how is a merge commit different from an ordinary one?' },
    options: [
      { az: 'iki valideyni var, çünki iki xətti birləşdirir', en: 'it has two parents, because it joins two lines' },
      { az: 'id-si yoxdur, çünki onu Git özü yaradır', en: 'it has no id, because Git makes it by itself' },
      { az: 'yalnız conflict olanda yaranır, başqa vaxt yox', en: 'it is only made after a conflict and never without one' },
    ],
    explanation: { az: 'hər iki tərəfdə yeni commit varsa, conflict olmasa da, merge commit yaranır. fast-forward-da isə yaranmır.', en: 'when both sides have new commits, a merge commit is made even without a conflict. in a fast-forward there is none.' },
  },
  {
    kind: 'choice', id: 'k-pull-request', idea: 'pull-request',
    question: { az: '`git pull` ilə pull request arasında fərq nədir?', en: 'what is the difference between `git pull` and a pull request?' },
    options: [
      { az: 'birincisi commit-ləri gətirir, ikincisi branch-i qatmağı təklif edir', en: 'the first one brings commits, the second one proposes to merge a branch' },
      { az: 'birincisi branch-i qatmağı təklif edir, ikincisi commit-ləri gətirir', en: 'the first one proposes to merge a branch, the second one brings commits' },
      { az: 'fərq yoxdur, biri terminalda, o biri isə saytda yazılan eyni əmrdir', en: 'there is none, it is the same command in the terminal and on the site' },
    ],
    explanation: { az: '`git pull` Git-in əmridir, pull request isə GitHub kimi saytlarda müzakirə səhifəsi.', en: '`git pull` is a command of Git, and a pull request is a page for discussion on sites like GitHub.' },
  },
]

export const lesson: Lesson = {
  mainIdea: {
    az: 'branch-də rahat sınayırsan, merge işini əsas xəttə qatır. eyni sətir iki cür dəyişibsə, qərarı Git yox, sən verirsən.',
    en: 'on a branch you can try things in peace, and a merge brings them into the main line. when the same line changed in two ways, it is you who decides and not Git.',
  },
  opening,
  parts: [names, switching, merging, conflicts, pullRequests],
  mistakes: [
    {
      title: { az: 'conflict işarələrini faylda qoymaq', en: 'leaving the conflict signs in the file' },
      wrong: terminal(inConflict, 'git add menu.txt\ngit commit -m "merge noxud"\ncat menu.txt', '[main c3a1018] merge noxud\n<<<<<<< HEAD\ntea 3\n=======\ntea 1\n>>>>>>> noxud\ncake 5'),
      right: terminal(inConflict, '# replace the conflict with "tea 2"\ngit add menu.txt\ngit commit -m "merge noxud"\ncat menu.txt', '[main dfa565c] merge noxud\ntea 2\ncake 5'),
      why: {
        az: 'Git `git add`-dən sonra faylın içinə baxıb yoxlamır, “həll olundu” sözünə inanır. işarələr commit-ə düşür, kod faylı isə belə işləməz. `git add`-dən əvvəl faylda `<<<<<<<` axtar.',
        en: 'after `git add` Git does not look into the file, it believes you that it is solved. the signs go into the commit, and a file with code would not run like that. before `git add`, search the file for `<<<<<<<`.',
      },
    },
    {
      title: { az: 'branch açmağı unudub `main`-də commit etmək', en: 'forgetting the branch and committing on `main`' },
      wrong: terminal(menuCommitted, '# add "coffee 4" to menu.txt\ngit add menu.txt\ngit commit -m "try coffee"', '[main 9f4051e] try coffee\n 1 file changed, 1 insertion(+)'),
      right: terminal(menuCommitted, '# add "coffee 4" to menu.txt\ngit switch -c new-menu\ngit add menu.txt\ngit commit -m "try coffee"', "Switched to a new branch 'new-menu'\n[new-menu 9f4051e] try coffee\n 1 file changed, 1 insertion(+)"),
      why: {
        az: '`git commit`-in cavabında `[main ...]` görürsənsə, sınaq birbaşa `main`-ə düşüb. işə başlamısan, amma hələ commit etməmisən? `git switch -c` indi də olar: dəyişiklik səninlə yeni branch-ə keçir.',
        en: 'if the answer to your commit says `[main ...]`, the experiment went straight into `main`. already started, but not committed yet? `git switch -c` still works: the change comes along to the new branch.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'branch bir commit-i göstərən addır, `HEAD` isə “sən buradasan”', en: 'a branch is a name that points to a commit, and `HEAD` is “you are here”' },
      { az: '`git switch -c ad` yaradıb keçir, `git switch ad` yalnız keçir', en: '`git switch -c name` makes a branch and goes there, `git switch name` only goes there' },
      { az: 'əvvəl qəbul edən branch-ə keç, sonra `git merge gələn`', en: 'go to the branch that receives first, then `git merge` the one that comes in' },
      { az: 'bir tərəf irəlidirsə, fast-forward. hər ikisi irəlidirsə, merge commit', en: 'only one side moved on: fast-forward. both moved on: a merge commit' },
      { az: 'conflict: mətni düzəlt, işarələri sil, `git add`, `git commit`', en: 'a conflict: fix the text, delete the signs, `git add`, `git commit`' },
      { az: 'pull request GitHub-da “baxın, sonra `main`-ə qataq” deməkdir', en: 'a pull request on GitHub says “have a look, then let’s merge it into `main`”' },
    ],
  },
  game: {
    kind: 'order',
    task: {
      az: 'noxud branch-indəsən, iş commit olunub. onu `main`-ə qat. yolda conflict çıxacaq: çay 2 olsun. axırda hamı görsün.',
      en: 'you are on the branch noxud, and the work is committed. merge it into `main`. there will be a conflict on the way: make the tea 2. at the end everybody should see it.',
    },
    lines: ['git switch main', 'git merge noxud', '# replace the conflict with "tea 2"', 'git add menu.txt', 'git commit -m "tea costs 2"', 'git push'],
    explanation: {
      az: 'qəbul edən branch-ə keç, qat, conflict-i həll et, `git add` ilə bildir, `git commit` ilə bitir. `push` yalnız hazır commit-ləri göndərir, ona görə axırdadır.',
      en: 'go to the branch that receives, merge, solve the conflict, say so with `git add`, and finish with `git commit`. `push` only sends finished commits, so it comes last.',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Pro Git: Branches in a nutshell', url: 'https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell' },
    { title: 'Pro Git: Basic branching and merging', url: 'https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging' },
    { title: 'Git: git switch', url: 'https://git-scm.com/docs/git-switch' },
    { title: 'Git: git merge', url: 'https://git-scm.com/docs/git-merge' },
    { title: 'GitHub Docs: About pull requests', url: 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests' },
  ],
}
