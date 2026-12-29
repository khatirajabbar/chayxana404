import type { Example, Lesson, LocalizedText, Part, Question } from '../../types'
import {
  AllCached, BigAndSmall, BothUp, CodeChanged, DbService, EnvInside, EnvOutside, InVolume, KeyInLayer, NoDoor, OneDoor, OnlyTheMeal, Stopped,
  TeaSetProps, ThrownAway, TwoContainers, TwoStages, VolumeGone, WebService, WhoAmI, WrongDoor, WrongOrder,
} from './pictures'

// Text that is the same in both languages, like a piece of code.
const same = (text: string): LocalizedText => ({ az: text, en: text })

// Everything with Docker was run by hand on 29 December 2026, with other names and ports. The first part says so.
const byHand: LocalizedText = { az: '29 dekabr 2026-da çap etdi (qısaldılıb)', en: 'printed on 29 December 2026 (shortened)' }
const docker = (code: string, prints: string): Example => ({ language: 'bash', code, prints, outputTitle: byHand })
const file = (code: string): Example => ({ language: 'text', code })

// ---- part 1 ----

const noDoor = 'curl: (7) Failed to connect to localhost port 5080:\nCouldn\'t connect to server'

const container: Part = {
  title: { az: 'image qutudur, container açılmış qutu', en: 'an image is the packed box, a container is the open one' },
  paragraphs: [
    {
      az: 'image proqramın və ona lazım olan hər şeyin yığıldığı paketdir: sənin `.dll`-in, .NET runtime, sistem faylları. container isə həmin image-dən işə salınmış, işləyən nüsxədir. image dəyişmir, ondan istədiyin qədər container aça bilərsən. bunların hamısını Docker adlı proqram edir. onu öz kompüterinə Docker Desktop ilə qurursan (link dərsin sonundadır). əmrlər yalnız Docker Desktop açıq olanda işləyir.',
      en: 'an image is a package with your program and everything it needs: your `.dll`, the .NET runtime, the files of the system. a container is a running copy that was started from this image. the image does not change, and you can start as many containers from it as you like. a program called Docker does all this. on your own computer you install it with Docker Desktop (the link is at the end of the lesson). the commands only work while Docker Desktop is running.',
    },
    {
      az: 'virtual maşının öz əməliyyat sistemi olur. container isə ayrılmış bir prosesdir: işlədiyi maşının kernel-ini, yəni sistemin nüvəsini bölüşür, ona görə adətən yüngüldür və tez açılır. (macOS və Windows-da Docker bunun üçün arxada kiçik bir Linux maşını saxlayır.)',
      en: 'a virtual machine has an operating system of its own. a container is a process that is kept apart: it shares the kernel, the core of the system, of the machine it runs on, so it is usually light and starts quickly. (on macOS and Windows, Docker keeps a small Linux machine in the background for this.)',
    },
    {
      az: 'container bağlı qutudur: içəridəki portu çöldən görmək olmur. `-p 5080:8080` qapı açır: sol tərəf sənin kompüterinin portu, sağ tərəf container-in içindəki portdur. Microsoft-un .NET image-lərində ASP.NET Core 8080-i dinləyir. `-d` container-i arxa planda işlədir, `--name` ona ad verir. `docker ps` işləyən container-ləri göstərir. eyni adı ikinci dəfə işlətməzdən əvvəl köhnə container-i sil: `docker rm -f tea`.',
      en: 'a container is a closed box: from outside you can’t see a port that is inside. `-p 5080:8080` opens a door: on the left is the port of your computer, on the right the port inside the container. in Microsoft’s .NET images, ASP.NET Core listens on 8080. `-d` runs the container in the background, and `--name` gives it a name. `docker ps` shows the containers that are running. before you use the same name again, remove the old container: `docker rm -f tea`.',
    },
    {
      az: 'bu dərsdəki Docker əmrlərini əl ilə işlətdik, cavabları isə qısaltdıq: uzun id-ləri çıxardıq, bizdəki uzun adların və 4160 kimi portların yerinə burada qısalarını yazdıq. `tea-house` image-ini necə yığmaq növbəti hissədədir.',
      en: 'we ran the Docker commands of this lesson by hand and shortened the answers: the long ids are gone, and instead of our long names and ports like 4160 there are short ones here. how to build the image `tea-house` is in the next part.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz qutunu açıb çay istəyir. qapı varmı?', en: 'nərgiz opens the box and wants tea. is there a door?' },
  choices: [
    {
      label: { az: '`-p` olmadan', en: 'without `-p`' },
      mood: 'furious',
      says: { az: 'içəridə qaynayır, eşidirəm! açın!', en: 'it’s boiling in there, i can hear it! open up!' },
      example: docker('docker run -d --name tea tea-house\ndocker ps\ncurl localhost:5080', `NAMES   STATUS         PORTS\ntea     Up 2 seconds\n${noDoor}`),
      meaning: {
        az: 'proqram işləyir (`Up`), amma `PORTS` boşdur: sənin kompüterindən içəri yol yoxdur.',
        en: 'the program runs (`Up`), but `PORTS` is empty: there is no way in from your computer.',
      },
      Picture: NoDoor,
    },
    {
      label: same('`-p 5080:8080`'),
      mood: 'happy',
      says: { az: 'qapı tapıldı. çay da istidir!', en: 'found the door. and the tea is hot!' },
      example: docker('docker run -d --name tea \\\n  -p 5080:8080 tea-house\ncurl localhost:5080', 'hot tea'),
      meaning: {
        az: '5080-ə gələn sorğu container-in 8080 portuna ötürüldü. sətrin sonundakı `\\` “əmr növbəti sətirdə davam edir” deməkdir. bu kompüterdə .NET olmasa da, proqram işləyərdi: runtime image-in içindədir.',
        en: 'a request to 5080 was passed on to port 8080 of the container. the `\\` at the end of a line means “the command goes on in the next line”. this would work on a computer without .NET too: the runtime is inside the image.',
      },
      Picture: OneDoor,
    },
    {
      label: { az: 'bir image, iki container', en: 'one image, two containers' },
      mood: 'smug',
      says: { az: 'bir reseptdən iki çayxana. bayramdır!', en: 'two tea houses from one box. it’s a feast!' },
      example: docker('docker run -d --name tea-2 \\\n  -p 5081:8080 tea-house\ndocker ps', 'NAMES   STATUS         PORTS\ntea-2   Up 2 seconds   0.0.0.0:5081->8080/tcp\ntea     Up 4 seconds   0.0.0.0:5080->8080/tcp'),
      meaning: {
        az: 'içəridə hər ikisi 8080-dir və bir-birinə mane olmur, çöldə isə portlar fərqli olmalıdır. `0.0.0.0` “bütün şəbəkə ünvanları” deməkdir: qapını eyni şəbəkədəki başqa kompüterlər də görə bilər.',
        en: 'inside, both use 8080 and don’t get in each other’s way, but outside the ports have to be different. `0.0.0.0` means “all network addresses”: other computers in the same network may see this door too.',
      },
      Picture: TwoContainers,
    },
    {
      label: same('`-p 5080:80`'),
      mood: 'shocked',
      says: { az: 'qapını açdım, arxasında divar var!', en: 'i opened the door, and there is a wall behind it!' },
      example: docker('docker run -d --name tea \\\n  -p 5080:80 tea-house\ncurl localhost:5080', 'curl: (56) Recv failure: Connection reset by peer'),
      meaning: {
        az: 'qapı var, amma içəridə 80-i dinləyən yoxdur: proqram 8080-dədir. .NET 8-dən əvvəlki image-lərdə port 80 idi, köhnə dərslərdə ona görə `:80` görə bilərsən.',
        en: 'there is a door, but nobody listens on 80 inside: the program is on 8080. in images before .NET 8 the port was 80, so you may still see `:80` in old tutorials.',
      },
      Picture: WrongDoor,
    },
  ],
}

// ---- part 2 ----

const dockerfile = `FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY TeaHouse.csproj .
RUN dotnet restore
COPY . .
RUN dotnet publish --no-restore -o /out

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /out .
USER $APP_UID
ENTRYPOINT ["dotnet", "TeaHouse.dll"]`

const stages: Part = {
  title: { az: 'Dockerfile: mətbəx və süfrə', en: 'the Dockerfile: a kitchen and a table' },
  paragraphs: [
    {
      az: 'image-in resepti `Dockerfile` adlı fayldadır, layihənin yanında durur. `docker build -t tea-house .` onu oxuyub image yığır: `-t` ada görədir, nöqtə isə “fayllar bu qovluqdadır” deməkdir. bizim layihə `dotnet new web -n TeaHouse` ilə yaranıb. səninkinin adı başqadırsa, Dockerfile-da `TeaHouse.csproj` və `TeaHouse.dll` yerinə onu yaz. layihəndə paket varsa, əvvəl 5-ci hissədəki `.dockerignore` faylını yarat, yoxsa build xəta verə bilər.',
      en: 'the recipe of an image is in a file called `Dockerfile`, next to your project. `docker build -t tea-house .` reads it and builds the image: `-t` gives it a name, and the dot means “the files are in this folder”. our project was made with `dotnet new web -n TeaHouse`. if yours has another name, write that instead of `TeaHouse.csproj` and `TeaHouse.dll`. if your project has packages, first make the file `.dockerignore` from part 5, or the build may fail.',
    },
    {
      az: '`FROM` hansı hazır image-dən başladığını deyir, `WORKDIR` container-in içində qovluğa keçir, `COPY` faylları içəri köçürür, `RUN` yığanda əmr işlədir. `ENTRYPOINT` isə container açılanda işləyən əmrdir.',
      en: '`FROM` says which ready-made image you start from, `WORKDIR` goes to a folder inside the container, `COPY` copies files in, and `RUN` runs a command while the image is being built. `ENTRYPOINT` is the command that runs when a container starts.',
    },
    {
      az: 'burada iki `FROM`, yəni iki mərhələ (stage) var. birincisi mətbəxdir: içində SDK olan `sdk` image-i, orada restore və publish olunur. ikincisi süfrədir: yalnız runtime olan `aspnet`. `COPY --from=build /out .` hazır yeməyi mətbəxdən süfrəyə gətirir. son image-də yalnız ikinci mərhələ qalır.',
      en: 'there are two `FROM` lines here, so there are two stages. the first is the kitchen: the image `sdk` with the SDK in it, where we restore and publish. the second is the table: `aspnet`, which only has the runtime. `COPY --from=build /out .` brings the finished meal from the kitchen to the table. only the second stage is in the final image.',
    },
    {
      az: 'niyə belə? serverdə SDK və kod lazım deyil. onlarsız image kiçik olur, tez köçürülür və zəiflik axtarılacaq fayl da azalır. `USER $APP_UID`-ə 5-ci hissədə qayıdacağıq.',
      en: 'why like this? the server needs neither the SDK nor the code. without them the image is smaller, travels faster, and has fewer files in which a weakness can hide. we come back to `USER $APP_UID` in part 5.',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə çay dəstini yığır. içinə nə düşür?', en: 'lalə packs the tea set. what goes in?' },
  choices: [
    {
      label: { az: 'bütün Dockerfile', en: 'the whole Dockerfile' },
      mood: 'smug',
      says: { az: 'mətbəx evdə qalır. süfrə yola düşür.', en: 'the kitchen stays at home. the table travels.' },
      example: file(dockerfile),
      meaning: {
        az: '6-cı sətrə qədər mətbəxdir, sonra süfrə. `sdk:10.0`-da iki nöqtədən sonrakı hissə tag, yəni versiyadır. `--no-restore` paketləri ikinci dəfə axtarma deməkdir.',
        en: 'down to line 6 it is the kitchen, then comes the table. in `sdk:10.0`, the piece after the colon is the tag, the version. `--no-restore` means “don’t look for the packages a second time”.',
      },
      Picture: TwoStages,
    },
    {
      label: { az: 'container-in içi', en: 'inside the container' },
      mood: 'happy',
      says: { az: 'stəkan var, çay var. ocaq evdədir.', en: 'glasses, tea. the stove is at home.' },
      example: docker('docker exec tea ls\ndocker exec tea dotnet --list-sdks\ndocker exec tea dotnet --list-runtimes', 'TeaHouse\nTeaHouse.deps.json\nTeaHouse.dll\nTeaHouse.pdb\nTeaHouse.runtimeconfig.json\nTeaHouse.staticwebassets.endpoints.json\nappsettings.Development.json\nappsettings.json\nweb.config\nMicrosoft.AspNetCore.App 10.0.10\nMicrosoft.NETCore.App 10.0.10'),
      meaning: {
        az: '`docker exec` işləyən container-in içində əmr işlədir. `Program.cs` yoxdur, ikinci əmr heç nə demədi, çünki SDK da yoxdur. axırıncı iki sətir runtime-dır.',
        en: '`docker exec` runs a command inside a running container. there is no `Program.cs`, and the second command said nothing, because there is no SDK either. the last two lines are the runtime.',
      },
      Picture: OnlyTheMeal,
    },
    {
      label: { az: 'tək mərhələ ilə', en: 'with a single stage' },
      mood: 'crying',
      says: { az: 'sobanı da qutuya qoymuşam! aparın görüm!', en: 'i packed the stove too! try to lift that!' },
      example: docker(`cat one-stage.Dockerfile\ndocker build -f one-stage.Dockerfile -t one-stage .\ndocker image ls`, `FROM mcr.microsoft.com/dotnet/sdk:10.0
WORKDIR /src
COPY . .
RUN dotnet publish -o /out
ENTRYPOINT ["dotnet", "/out/TeaHouse.dll"]
IMAGE              DISK USAGE
one-stage:latest   1.3GB
tea-house:latest   369MB`),
      meaning: {
        az: 'bu da işləyir, amma image 1.3 GB oldu, iki mərhələli isə 369 MB-dır: SDK və kod da içəridə qaldı. (`-f` başqa adlı Dockerfile seçir. ölçülər səndə bir az başqa ola bilər.)',
        en: 'this works too, but the image is 1.3 GB, and the one with two stages is 369 MB: the SDK and the code stayed inside. (`-f` picks a Dockerfile with another name. your sizes may be a little different.)',
      },
      Picture: BigAndSmall,
    },
  ],
}

// ---- part 3 ----

const buildAgain = 'docker build --progress=plain -t tea-house .'

const cache: Part = {
  title: { az: 'layer-lər: dəyişməyəni yenidən bişirmə', en: 'layers: don’t cook again what has not changed' },
  paragraphs: [
    {
      az: 'image qat-qatdır: Dockerfile-da faylları dəyişən hər sətir, məsələn `COPY` və `RUN`, yeni layer yaradır. Docker hazır layer-ləri cache-də saxlayır. növbəti dəfə sətir və onun faylları eynidirsə, köhnə layer götürülür və `CACHED` yazılır.',
      en: 'an image is made of layers: every line of the Dockerfile that changes files, like `COPY` and `RUN`, makes a new layer. Docker keeps finished layers in a cache. if a line and its files are the same next time, it takes the old layer and writes `CACHED`.',
    },
    {
      az: 'bir layer dəyişəndə həmin mərhələdə ondan sonrakıların hamısı yenidən yığılır. ona görə az dəyişən yuxarıda, tez-tez dəyişən aşağıda durur. bizdə əvvəl yalnız `.csproj` köçürülür və paketlər yüklənir, kod isə sonra gəlir. kodu hər dəfə dəyişəndə paketləri yenidən yükləməyə ehtiyac qalmır.',
      en: 'when a layer changes, all the ones after it in that stage are built again. so what rarely changes stands at the top, and what often changes at the bottom. here only the `.csproj` is copied first and the packages are loaded, and the code comes later. when you change the code, you don’t have to load the packages again.',
    },
    {
      az: 'cache-in bir tələsi var: o, hazır image-lərin təzə versiyasını özü axtarmaya bilər. `docker build --pull` əsas image-in yenisi varmı deyə baxır. təhlükəsizlik düzəlişləri belə gəlir, ona görə image-i kod dəyişməsə də, vaxtaşırı yenidən yığ.',
      en: 'the cache has one trap: it may not look for a newer version of the ready-made images by itself. `docker build --pull` checks whether there is a new base image. this is how security repairs arrive, so build your image again from time to time, even if your code has not changed.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'samo qutunu ikinci dəfə yığır. nə yenidən bişəcək? (birinci mərhələnin son sətirlərini göstəririk.)', en: 'samo packs the box a second time. what is cooked again? (we show the last lines of the first stage.)' },
  choices: [
    {
      label: { az: 'heç nə dəyişməyib', en: 'nothing has changed' },
      mood: 'sleepy',
      says: { az: 'hazırdır. oyatmasaydın da olardı.', en: 'it is done. you did not have to wake me.' },
      example: docker(buildAgain, '[build 3/6] COPY TeaHouse.csproj .\nCACHED\n[build 4/6] RUN dotnet restore\nCACHED\n[build 5/6] COPY . .\nCACHED\n[build 6/6] RUN dotnet publish --no-restore -o /out\nCACHED'),
      meaning: {
        az: 'bütün layer-lər cache-dən gəldi. `--progress=plain` hər addımı ayrıca yazdırır. (sətir nömrələrini çıxarmışıq.)',
        en: 'every layer came from the cache. `--progress=plain` writes each step on its own line. (we left out the line numbers.)',
      },
      Picture: AllCached,
    },
    {
      label: { az: '`Program.cs` dəyişib', en: '`Program.cs` has changed' },
      mood: 'happy',
      says: { az: 'paketlər yerindədir. yalnız çayı dəyişdim.', en: 'the packages stay. i only changed the tea.' },
      example: docker(buildAgain, '[build 3/6] COPY TeaHouse.csproj .\nCACHED\n[build 4/6] RUN dotnet restore\nCACHED\n[build 5/6] COPY . .\nDONE 0.0s\n[build 6/6] RUN dotnet publish --no-restore -o /out\nDONE 1.4s'),
      meaning: {
        az: '`.csproj` eynidir, ona görə restore cache-dən gəldi. `COPY . .` yeni kodu gördü, ondan sonrakı publish yenidən işlədi.',
        en: 'the `.csproj` is the same, so the restore came from the cache. `COPY . .` saw the new code, and the publish after it ran again.',
      },
      Picture: CodeChanged,
    },
    {
      label: { az: '`COPY . .` restore-dan əvvəl', en: '`COPY . .` before the restore' },
      mood: 'furious',
      says: { az: 'bir hərfə görə bütün paketləri təzədən?!', en: 'all the packages again, because of one letter?!' },
      example: docker(buildAgain, '[build 3/5] COPY . .\nDONE 0.0s\n[build 4/5] RUN dotnet restore\nDONE 0.6s\n[build 5/5] RUN dotnet publish --no-restore -o /out\nDONE 1.4s'),
      meaning: {
        az: 'yenə yalnız `Program.cs` dəyişib, amma o, birinci `COPY`-dədir, ona görə restore da təkrar olundu. bizim layihədə paket yoxdur, 0.6 saniyə çəkdi. çox paketi olan layihədə bu, hər dəfə yükləmək deməkdir.',
        en: 'again only `Program.cs` changed, but it is in the first `COPY` now, so the restore ran again too. our project has no packages, so it took 0.6 seconds. with many packages this means loading them every time.',
      },
      Picture: WrongOrder,
    },
  ],
}

// ---- part 4 ----

const select = 'docker exec db psql -U postgres \\\n  -c "select * from orders"'
const oneTea = ' drink\n-------\n tea\n(1 row)'
const runDb = (volume = '') => `docker run -d --name db \\\n  -e POSTGRES_PASSWORD=made-up \\\n${volume}  postgres:16-alpine`

const volumes: Part = {
  title: { az: 'volume: qutudan çöldəki dolab', en: 'a volume: the cupboard outside the box' },
  paragraphs: [
    {
      az: 'container-in içində yaranan fayllar o container-ə aiddir. `docker stop` və `docker start` onlara toxunmur. `docker rm` isə container-i silir, yazdıqları da onunla gedir. yeni versiya buraxmaq adətən köhnə container-i silib yenisini açmaqdır, deməli, bu, tez-tez olur.',
      en: 'files that are made inside a container belong to that container. `docker stop` and `docker start` don’t touch them. but `docker rm` removes the container, and what it wrote goes with it. to release a new version you usually remove the old container and start a new one, so this happens often.',
    },
    {
      az: 'volume Docker-in container-dən kənarda saxladığı yaddaş yeridir. `-v tea-data:/var/lib/postgresql/data` belə oxunur: `tea-data` adlı volume-u container-in içindəki bu qovluğa qoş. container gedir, volume qalır, növbəti container ona qoşulur.',
      en: 'a volume is a storage place that Docker keeps outside the containers. `-v tea-data:/var/lib/postgresql/data` reads like this: attach the volume `tea-data` to this folder inside the container. the container goes, the volume stays, and the next container is attached to it.',
    },
    {
      az: 'qovluğu özün uydurma: PostgreSQL 16-nın faylları məhz oradadır. 18-ci versiyadan yer dəyişib, ona görə image-in səhifəsinə bax. `-e` environment variable verir, parol burada uydurmadır. yeni database-in açılması bir neçə saniyə çəkir: `docker run`-dan sonra bir az gözlə, sonra `psql` yaz.',
      en: 'don’t make up the folder: this is where PostgreSQL 16 keeps its files. the place changed with version 18, so look at the page of the image. `-e` passes an environment variable, and the password here is made up. a new database needs a few seconds to start: wait a moment after `docker run` before you type `psql`.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'database container-ində bir sifariş var: çay. noxud container-lə nə edir?', en: 'there is one order in the database container: tea. what does noxud do to the container?' },
  choices: [
    {
      label: { az: 'söndürüb yandırır', en: 'stops it and starts it' },
      mood: 'smug',
      says: { az: 'yatdı, oyandı, sifarişi yadındadır!', en: 'it slept, it woke up, it remembers the order!' },
      example: docker(`docker stop db\ndocker start db\n${select}`, oneTea),
      meaning: {
        az: 'bu, həmin container-dir, faylları da yerindədir. (`psql` PostgreSQL-ə SQL göndərən proqramdır.)',
        en: 'it is the same container, and its files are still there. (`psql` is the program that sends SQL to PostgreSQL.)',
      },
      Picture: Stopped,
    },
    {
      label: { az: 'silib yenisini açır', en: 'removes it and starts a new one' },
      mood: 'crying',
      says: { az: 'mən yalnız qutunu yedim! sifariş içində idi?!', en: 'i only ate the box! was the order in there?!' },
      example: docker(`docker rm -f db\n${runDb()}\n${select}`, 'ERROR:  relation "orders" does not exist'),
      meaning: {
        az: '`rm -f` işləyən container-i də silir. adı eynidir, amma bu, boş database-i olan yeni container-dir: cədvəl belə yoxdur. (postgres image-i özü adsız volume açır, köhnə fayllar orada qala bilər, amma yeni container onları götürmür.)',
        en: '`rm -f` also removes a container that is running. the name is the same, but this is a new container with an empty database: there is not even a table. (the postgres image opens a volume without a name by itself. the old files may still be in it, but the new container does not use them.)',
      },
      Picture: ThrownAway,
    },
    {
      label: { az: 'volume ilə silib yenisini açır', en: 'does the same, with a volume' },
      mood: 'happy',
      says: { az: 'qutunu yenə yedim, dolab çöldə imiş!', en: 'i ate the box again. the cupboard was outside!' },
      example: docker(`docker rm -f db\n${runDb('  -v tea-data:/var/lib/postgresql/data \\\n')}\n${select}`, oneTea),
      meaning: {
        az: 'birinci container də `-v tea-data:…` ilə açılmışdı. o silindi, yenisi həmin volume-a qoşuldu və sifarişi tapdı. volume ehtiyat nüsxə deyil: `docker volume rm tea-data` hamısını silir.',
        en: 'the first container was started with `-v tea-data:…` too. it was removed, the new one was attached to the same volume and found the order. a volume is not a backup: `docker volume rm tea-data` deletes all of it.',
      },
      Picture: InVolume,
    },
  ],
}

// ---- part 5 ----

const inBox = 'Dockerfile\nProgram.cs\nProperties\nTeaHouse.csproj\nappsettings.Development.json\nappsettings.json\nbin\nobj\none-stage.Dockerfile'
const lookInside = 'docker build -f one-stage.Dockerfile -t one-stage .\ndocker run --rm --entrypoint ls one-stage -A'

const keepOut: Part = {
  title: { az: 'qutuya nə düşməsin', en: 'what stays out of the box' },
  paragraphs: [
    {
      az: '`COPY . .` qovluqda nə varsa, götürür: sənin parollu `.env` faylını da. `.dockerignore` faylı `.gitignore`-a oxşayır: içində yazılanlar Docker-ə ümumiyyətlə göndərilmir. ora ən azı `**/bin/`, `**/obj/` və `**/.env` yaz. `**/` “istənilən alt qovluqda da” deməkdir: `.gitignore`-dan fərqli olaraq, burada onsuz yalnız ən üst qovluğa baxılır. `obj` sənin kompüterindəki qovluqları yadda saxlayır: onu da köçürəndə paketli layihəmizin build-i `NETSDK1064` xətası ilə dayandı.',
      en: '`COPY . .` takes whatever is in the folder, your `.env` file with passwords too. the file `.dockerignore` is similar to `.gitignore`: what is written in it is not sent to Docker at all. put at least `**/bin/`, `**/obj/` and `**/.env` into it. `**/` means “in any subfolder too”: unlike in `.gitignore`, without it only the top folder is checked. `obj` remembers folders of your computer: when it was copied too, the build of our project with packages stopped with the error `NETSDK1064`.',
    },
    {
      az: 'secret-i Dockerfile-a da yazma: nə `ENV` ilə, nə `COPY` ilə. sonrakı sətirdə silsən belə, əvvəlki layer-də qalır və image-i alan hər kəs onu oxuya bilər. secret container açılanda verilir: `docker run -e` və ya serverin öz secret yeri ilə. (`-e` ilə yazılan dəyər terminalın tarixçəsində də qalır.)',
      en: 'don’t write a secret into the Dockerfile either, not with `ENV` and not with `COPY`. even if a later line deletes it, it stays in the earlier layer, and whoever gets the image can read it. a secret is given when the container starts: with `docker run -e`, or from the place where your server keeps secrets. (a value typed after `-e` also stays in the history of the terminal.)',
    },
    {
      az: 'image-də `USER` yazılmayıbsa, proqram çox vaxt `root`, yəni hər şeyə icazəsi olan istifadəçi kimi işləyir. proqramına kimsə soxulsa, həmin icazələri də alır. .NET image-lərində hazır `app` istifadəçisi var, nömrəsi `$APP_UID`-dədir. `USER $APP_UID` ona keçir.',
      en: 'when an image has no `USER` line, the program often runs as `root`, the user who may do everything. if somebody breaks into your program, they get those rights too. the .NET images come with a user called `app`, and its number is in `$APP_UID`. `USER $APP_UID` switches to it.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'kamran yola düşən qutuları yoxlayır. qovluqda `.env` faylı var.', en: 'kamran checks the boxes before they leave. there is a file `.env` in the folder.' },
  choices: [
    {
      label: { az: '`.dockerignore` yoxdur', en: 'no `.dockerignore`' },
      mood: 'shocked',
      says: { az: 'qutuda açar var! üstündə də ünvan!', en: 'there is a key in this box! with an address on it!' },
      example: docker(lookInside, `.env\n${inBox}`),
      meaning: {
        az: 'birinci sətrə bax: `.env` image-in içindədir. `--entrypoint ls` proqramın yerinə `ls` işlədir, `--rm` container-i sonra silir. iki mərhələli son image-ə bu fayl düşmür, amma build zamanı yenə Docker-ə göndərilir və cache-də qalır.',
        en: 'look at the first line: `.env` is inside the image. `--entrypoint ls` runs `ls` instead of the program, and `--rm` removes the container afterwards. in the final image with two stages this file is missing, but it is still sent to Docker during the build and stays in the cache.',
      },
      Picture: EnvInside,
    },
    {
      label: { az: '`.dockerignore` var', en: 'with a `.dockerignore`' },
      mood: 'smug',
      says: { az: 'axtarış aparıldı. açar evdə qalıb.', en: 'search completed. the key stayed at home.' },
      example: docker(`cat .dockerignore\n${lookInside}`, `**/bin/\n**/obj/\n**/.env\n.dockerignore\n${inBox}`),
      meaning: {
        az: 'birinci üç sətir faylın içidir, siyahıda isə `.env` artıq yoxdur. `bin` və `obj` niyə var? onları container-in içindəki `dotnet publish` yaradıb, səninkilər deyil.',
        en: 'the first three lines are the file, and `.env` is gone from the list. why are there a `bin` and an `obj`? the `dotnet publish` inside the container made them, they are not yours.',
      },
      Picture: EnvOutside,
    },
    {
      label: { az: 'açar `ENV` ilə yazılıb', en: 'a key written with `ENV`' },
      mood: 'furious',
      says: { az: 'açarı qutunun üstünə yazıblar! bu nə cinayətdir?!', en: 'they wrote the key on the box! what a crime!' },
      example: docker("docker history --format '{{.CreatedBy}}' tea-with-key", 'ENV TeaService__Key=made-up-key-not-real\nENTRYPOINT ["dotnet" "TeaHouse.dll"]\nUSER 1654\n…'),
      meaning: {
        az: '`docker history` layer-lərin necə yarandığını göstərir, açar da oradadır. yığanda Docker özü xəbərdarlıq etdi: `SecretsUsedInArgOrEnv`. belə image bir dəfə paylaşılıbsa, açarı dəyiş.',
        en: '`docker history` shows how the layers were made, and there is the key. Docker itself warned us during the build: `SecretsUsedInArgOrEnv`. if such an image was ever shared, replace the key.',
      },
      Picture: KeyInLayer,
    },
    {
      label: { az: 'içəridəki kimdir?', en: 'who is it inside?' },
      mood: 'calm',
      says: { az: 'birinin hər qapıya açarı var. o birinin yox.', en: 'one has keys to every door. the other does not.' },
      example: docker('docker run --rm --entrypoint whoami no-user\ndocker run --rm --entrypoint whoami tea-house\ndocker run --rm --entrypoint touch \\\n  tea-house note.txt', "root\napp\ntouch: cannot touch 'note.txt': Permission denied"),
      meaning: {
        az: '`no-user` həmin Dockerfile-dır, yalnız `USER` sətri yoxdur. `whoami` istifadəçinin adını deyir, `touch` boş fayl yaradır. `app` proqramın öz qovluğuna da yaza bilmir, proqramın fayl yazmalıdırsa, bunu nəzərə al.',
        en: '`no-user` is the same Dockerfile without its `USER` line. `whoami` says the name of the user, and `touch` makes an empty file. `app` can’t even write into the folder of the program, so keep that in mind if your program has to write files.',
      },
      Picture: WhoAmI,
    },
  ],
}

// ---- part 6 ----

const web = (host: string) => `services:
  web:
    build: .
    ports:
      - "5080:8080"
    environment:
      ConnectionStrings__TeaHouse: >-
        Host=${host};Username=postgres;
        Password=\${DB_PASSWORD}
    depends_on:
      db:
        condition: service_healthy`
const db = `  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_PASSWORD: \${DB_PASSWORD}
    volumes:
      - tea-data:/var/lib/postgresql/data
    healthcheck:
      test: pg_isready -h localhost -U postgres
      interval: 2s

volumes:
  tea-data:`

const compose: Part = {
  title: { az: 'compose: iki qutu, bir əmr', en: 'compose: two boxes, one command' },
  paragraphs: [
    {
      az: 'saytına database də lazımdırsa, iki container və bir volume olur. hər dəfə uzun əmrlər yazmaq əvəzinə hamısını `compose.yaml` faylında təsvir edirsən və `docker compose up -d` yazırsan. fayl YAML dilindədir: iki nöqtədən sonra dəyər gəlir, `-` siyahı üzvüdür, nəyin nəyin içində olduğunu isə sətrin əvvəlindəki boşluqlar deyir.',
      en: 'when your site also needs a database, there are two containers and a volume. instead of typing long commands every time, you describe all of it in the file `compose.yaml` and type `docker compose up -d`. the file is written in YAML: a value comes after a colon, a `-` is a member of a list, and the spaces at the start of a line say what is inside what.',
    },
    {
      az: '`services` altında hər container-in adı var. compose onları bir şəbəkəyə qoşur və bir-birini bu adla tapırlar: sayt üçün database-in ünvanı `db`-dir, `localhost` yox. container-in içində `localhost` onun özüdür.',
      en: 'under `services` stands the name of each container. compose puts them into one network, and there they find each other by this name: for the site, the address of the database is `db` and not `localhost`. inside a container, `localhost` is that container itself.',
    },
    {
      az: '`depends_on` sıranı deyir. container-in açılması database-in hazır olması demək deyil, ona görə `healthcheck` hər 2 saniyədən bir `pg_isready` ilə yoxlayır, sayt isə `service_healthy` olana qədər gözləyir. `${DB_PASSWORD}` compose-un yanındakı `.env` faylından gəlir (içində `DB_PASSWORD=…` sətri), o fayl Git-ə düşmür.',
      en: '`depends_on` says the order. a container that has started is not yet a database that is ready, so the `healthcheck` asks with `pg_isready` every 2 seconds, and the site waits until it is `service_healthy`. `${DB_PASSWORD}` comes from the file `.env` next to the compose file (with a line `DB_PASSWORD=…`), and that file does not go into Git.',
    },
    {
      az: 'buradakı sayt sifarişləri EF Core ilə yazır. onun layihəsində `Npgsql.EntityFrameworkCore.PostgreSQL` paketi (10.0.4) və `UseNpgsql` var, cədvəli isə başlayanda `EnsureCreated` yaradır. connection string `ConnectionStrings__TeaHouse` environment variable-ından gəlir. compose öz kompüterin və kiçik server üçün rahatdır. çox serverli saytlarda bu işi başqa alətlər görür.',
      en: 'the site here writes its orders with EF Core. its project has the package `Npgsql.EntityFrameworkCore.PostgreSQL` (10.0.4) and `UseNpgsql`, and `EnsureCreated` makes the table when it starts. the connection string comes from the environment variable `ConnectionStrings__TeaHouse`. compose is handy on your computer and on a small server. for sites with many servers there are other tools.',
    },
  ],
  who: 'dolma',
  tryIt: { az: 'dolma bütün çayxananı bir əmrlə oyatmaq istəyir.', en: 'dolma wants to wake up the whole tea house with one command.' },
  choices: [
    {
      label: { az: '`web`: sayt', en: '`web`: the site' },
      mood: 'sleepy',
      says: { az: 'gözləyirik.', en: 'waiting.' },
      example: file(web('db')),
      meaning: {
        az: '`build: .` image-i bu qovluqdakı Dockerfile-dan yığır. `ports` və `environment` `docker run`-dakı `-p` və `-e` kimidir. `>-` aşağıdakı sətirləri bir sətir edir.',
        en: '`build: .` builds the image from the Dockerfile in this folder. `ports` and `environment` are like `-p` and `-e` of `docker run`. `>-` turns the lines below it into one line.',
      },
      Picture: WebService,
    },
    {
      label: { az: '`db`: database', en: '`db`: the database' },
      mood: 'calm',
      says: { az: 'hazır.', en: 'ready.' },
      example: file(db),
      meaning: {
        az: 'faylın davamıdır. `db`-də `ports` yoxdur: sayt onu şəbəkənin içindən görür, çöldən isə database-ə qapı açılmayıb. axırıncı iki sətir `tea-data` volume-unu tanıdır.',
        en: 'this is the rest of the file. `db` has no `ports`: the site sees it inside the network, and there is no door to the database from outside. the last two lines introduce the volume `tea-data`.',
      },
      Picture: DbService,
    },
    {
      label: same('`docker compose up -d`'),
      mood: 'happy',
      says: { az: 'oyandılar.', en: 'awake.' },
      example: docker('docker compose up -d\ncurl -X POST localhost:5080/orders/tea\ndocker compose down\ndocker compose up -d\ncurl localhost:5080/orders', '["tea"]'),
      meaning: {
        az: '`down` container-ləri və şəbəkəni sildi, volume isə qaldı: ikinci `up`-dan sonra sifariş yerindədir. (compose-un öz mesajlarını çıxarmışıq.)',
        en: '`down` removed the containers and the network, but the volume stayed: the order is still there after the second `up`. (we left out the messages of compose itself.)',
      },
      Picture: BothUp,
    },
    {
      label: same('`docker compose down -v`'),
      mood: 'shocked',
      says: { az: 'boş!', en: 'empty!' },
      example: docker('docker compose down -v\ndocker compose up -d\ncurl localhost:5080/orders', '[]'),
      meaning: {
        az: '`-v` volume-ları da silir. bir hərf bütün sifarişləri apardı və heç nə soruşmadı. sınaq data-sını təmizləmək üçün yaxşıdır, əsl data-da isə təhlükəlidir.',
        en: '`-v` removes the volumes too. one letter took all the orders and did not ask. that is good for cleaning up test data, and dangerous with real data.',
      },
      Picture: VolumeGone,
    },
  ],
}

// ---- questions ----

const quiz: Question[] = [
  {
    kind: 'choice', id: 'image-or-container', idea: 'container',
    question: { az: 'bir `shop` image-indən üç container açdın. onlardan birinin içində fayl dəyişdin. image-ə nə olur?', en: 'you started three containers from one image `shop`. you change a file inside one of them. what happens to the image?' },
    options: [
      { az: 'heç nə, yalnız o container dəyişir', en: 'nothing, only that container changes' },
      { az: 'image də dəyişir, üçü də yenilənir', en: 'the image changes too, and all three are updated' },
      { az: 'image silinir, container-lər qalır', en: 'the image is deleted, the containers stay' },
      { az: 'image dəyişir, container-lər isə yox', en: 'the image changes, but the containers don’t' },
    ],
    explanation: { az: 'image dəyişmir. container onun ayrıca işləyən nüsxəsidir.', en: 'an image does not change. a container is a separate running copy of it.' },
  },
  {
    kind: 'choice', id: 'which-port', idea: 'container',
    question: { az: 'bu əmrdən sonra brauzerdə hansı ünvanı açırsan?', en: 'which address do you open in the browser after this command?' },
    example: { language: 'bash', code: 'docker run -d -p 7000:8080 shop' },
    options: [same('`http://localhost:7000`'), same('`http://localhost:8080`'), same('`http://shop:8080`'), same('`http://localhost:80`')],
    explanation: { az: 'sol tərəf sənin kompüterinin portudur, sağ tərəf container-in içindəki port.', en: 'the left side is the port of your computer, the right side is the port inside the container.' },
  },
  {
    kind: 'choice', id: 'why-two-stages', idea: 'stages',
    question: { az: 'son image niyə `sdk` yox, `aspnet` image-indən başlayır?', en: 'why does the final image start from `aspnet` and not from `sdk`?' },
    options: [
      { az: 'hazır proqramı işlətməyə runtime bəs edir', en: 'the runtime is enough to run a finished program' },
      { az: '`sdk` image-ində `dotnet` əmri yoxdur', en: 'there is no `dotnet` command in the `sdk` image' },
      { az: '`aspnet` kodu özü build edə bilir', en: '`aspnet` can build the code by itself' },
      { az: '`sdk` image-i yalnız Windows-da açılır', en: 'the `sdk` image only starts on Windows' },
    ],
    explanation: { az: 'SDK birinci mərhələdə, build üçün lazımdır. son image-də qalsaydı, o, xeyli böyük olardı.', en: 'the SDK is needed in the first stage, for the build. in the final image it would only make it a lot bigger.' },
  },
  {
    kind: 'choice', id: 'cached', idea: 'layers',
    question: { az: 'yalnız `Program.cs` dəyişdi. bu sətirlərdən hansı cache-dən gələcək?', en: 'only `Program.cs` has changed. which of these lines comes from the cache?' },
    example: { language: 'text', code: 'COPY Shop.csproj .\nRUN dotnet restore\nCOPY . .\nRUN dotnet publish --no-restore -o /out' },
    options: [
      { az: 'birinci iki sətir', en: 'the first two lines' },
      { az: 'axırıncı iki sətir', en: 'the last two lines' },
      { az: 'dördü də', en: 'all four of them' },
      { az: 'heç biri', en: 'none of them' },
    ],
    explanation: { az: '`COPY . .` yeni kodu görür və ondan sonrakılar da yenidən işləyir. yuxarıdakılar dəyişməyib.', en: '`COPY . .` sees the new code, and everything after it runs again too. the ones above have not changed.' },
  },
  {
    kind: 'choice', id: 'lost-orders', idea: 'volumes',
    question: { az: 'database container-i `-v` olmadan açılıb. hansı əmrlər sifarişləri itirir?', en: 'a database container was started without `-v`. after which commands are the orders gone?' },
    options: [
      { az: '`docker rm -f db`, sonra yeni `docker run`', en: '`docker rm -f db`, then a new `docker run`' },
      { az: '`docker stop db`, sonra `docker start db`', en: '`docker stop db`, then `docker start db`' },
      { az: '`docker stop db`, sonra `docker ps`', en: '`docker stop db`, then `docker ps`' },
      { az: '`docker ps`, sonra `docker start db`', en: '`docker ps`, then `docker start db`' },
    ],
    explanation: { az: 'stop və start eyni container-i saxlayır. rm onu silir, yenisi isə boş başlayır.', en: 'stop and start keep the same container. rm removes it, and a new one starts out empty.' },
  },
  {
    kind: 'choice', id: 'deleted-secret', idea: 'keep-out',
    question: { az: 'Dockerfile-da belə yazılıb. image-i alan adam açarı görə bilərmi?', en: 'this is in a Dockerfile. can somebody who gets the image see the key?' },
    example: { language: 'text', code: 'COPY key.txt .\nRUN ./use-key.sh\nRUN rm key.txt' },
    options: [
      { az: 'bəli, `COPY` layer-ində qalıb', en: 'yes, it is still in the layer of `COPY`' },
      { az: 'xeyr, `rm` onu image-dən silib', en: 'no, `rm` deleted it from the image' },
      { az: 'xeyr, image-lər həmişə şifrələnir', en: 'no, images are always encrypted' },
      { az: 'bəli, amma yalnız `root` kimi', en: 'yes, but only as `root`' },
    ],
    explanation: { az: 'hər sətir öz layer-ini yaradır. sonrakı layer əvvəlkinin məzmununu silmir.', en: 'each of these lines makes its own layer. a later layer does not delete the content of an earlier one.' },
  },
  {
    kind: 'choice', id: 'ignore-file', idea: 'keep-out',
    question: { az: '`.dockerignore` faylında `.env` yazılıb. `COPY . .` nə edir?', en: 'the file `.dockerignore` says `.env`. what does `COPY . .` do?' },
    options: [
      { az: '`.env`-dən başqa faylları köçürür', en: 'copies the files, but not `.env`' },
      { az: '`.env`-i şifrələyib köçürür', en: 'encrypts `.env` and copies it' },
      { az: '`.env`-i sənin qovluğundan silir', en: 'deletes `.env` from your folder' },
      { az: 'yalnız `.env`-i köçürür', en: 'copies `.env` and nothing else' },
    ],
    explanation: { az: 'orada yazılan fayl Docker-ə göndərilmir. sənin qovluğunda isə yerindədir.', en: 'a file that is named there is not sent to Docker. it stays where it is in your folder.' },
  },
  {
    kind: 'choice', id: 'compose-host', idea: 'compose',
    question: { az: 'compose faylında `api` və `store` adlı iki servis var, `store` PostgreSQL-dir. `api`-nin connection string-ində nə yazılır?', en: 'a compose file has two services, `api` and `store`, and `store` is PostgreSQL. what goes into the connection string of `api`?' },
    options: [same('`Host=store`'), same('`Host=localhost`'), same('`Host=api`'), same('`Host=postgres`')],
    explanation: { az: 'servislər bir-birini adı ilə tapır. `localhost` container-in özüdür.', en: 'services find each other by name. `localhost` is the container itself.' },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-image', idea: 'container',
    question: { az: 'image ilə container arasında fərq nədir?', en: 'what is the difference between an image and a container?' },
    options: [
      { az: 'image hazır paketdir, container onun işləyən nüsxəsi', en: 'an image is the package, a container is a running copy' },
      { az: 'image işləyən proqramdır, container onun paketi', en: 'an image is the running program, a container its package' },
      { az: 'image şəkil faylıdır, container isə qovluqdur', en: 'an image is a picture file, a container is a folder' },
    ],
    explanation: { az: 'bir image-dən çox container açmaq olar.', en: 'you can start many containers from one image.' },
  },
  {
    kind: 'choice', id: 'k-vm', idea: 'container',
    question: { az: 'container virtual maşından nə ilə fərqlənir?', en: 'how is a container different from a virtual machine?' },
    options: [
      { az: 'kernel-i işlədiyi maşınla bölüşür', en: 'it shares the kernel of the machine it runs on' },
      { az: 'özünün tam əməliyyat sistemi var', en: 'it has a complete operating system of its own' },
      { az: 'yalnız bir dəfə işə düşə bilir', en: 'it can only be started once' },
    ],
    explanation: { az: 'ona görə adətən daha yüngüldür və daha tez açılır.', en: 'so it is usually lighter and starts faster.' },
  },
  {
    kind: 'choice', id: 'k-order', idea: 'layers',
    question: { az: 'niyə əvvəl yalnız `.csproj` köçürülür, kod isə restore-dan sonra?', en: 'why is only the `.csproj` copied first, and the code after the restore?' },
    options: [
      { az: 'kod dəyişəndə paketlər cache-dən gəlsin deyə', en: 'so that the packages come from the cache when code changes' },
      { az: '`dotnet restore` kodu görəndə xəta verdiyi üçün', en: 'because `dotnet restore` gives an error when it sees code' },
      { az: 'kod son image-ə düşməsin deyə', en: 'so that the code does not get into the final image' },
    ],
    explanation: { az: 'dəyişən layer-dən sonrakılar yenidən yığılır, ona görə tez-tez dəyişən aşağıda durur.', en: 'the layers after a changed one are built again, so what changes often stands lower.' },
  },
  {
    kind: 'choice', id: 'k-root', idea: 'keep-out',
    question: { az: 'niyə container-də `USER $APP_UID` yazırıq?', en: 'why do we write `USER $APP_UID` for a container?' },
    options: [
      { az: 'proqram `root` icazələri ilə işləməsin deyə', en: 'so that it runs without the rights of `root`' },
      { az: 'image-in ölçüsü kiçilsin deyə', en: 'so that the image gets smaller' },
      { az: 'container-in portu çöldən görünsün deyə', en: 'so that the port can be seen from outside' },
    ],
    explanation: { az: 'proqrama soxulan adam onun icazələrini alır. az icazə az zərər deməkdir.', en: 'whoever breaks into a program gets its rights. fewer rights mean less damage.' },
  },
]

// ---- mistakes ----

const crashed = `Unhandled exception. System.InvalidOperationException:
 An exception has been raised that is likely
 due to a transient failure.
 ---> Npgsql.NpgsqlException (0x80004005):
 Failed to connect to 127.0.0.1:5432`
const envLines = (host: string) => `# in compose.yaml:  Host=${host};Username=postgres;`

export const lesson: Lesson = {
  mainIdea: {
    az: 'image proqramı lazım olan hər şeylə birlikdə yığır, container onu işlədir. data volume-da, secret-lər isə qutudan kənarda qalır.',
    en: 'an image packs a program with everything it needs, and a container runs it. the data goes into a volume, and secrets stay out of the box.',
  },
  opening: {
    cast: { left: 'nergiz', behind: 'samo', right: 'dolma' },
    Props: TeaSetProps,
    shots: [
      { seconds: 2.2, speaker: 'samo', text: { az: 'qonşuda çay dəmlədim. suyu da, qabı da başqa.', en: 'i made tea next door. other water, other pots.' }, moods: { samo: 'sleepy', nergiz: 'calm', dolma: 'asleep' } },
      { seconds: 1.6, speaker: 'nergiz', text: { az: 'dadı necə oldu?', en: 'and how was it?' }, moods: { nergiz: 'happy', samo: 'sleepy', dolma: 'asleep' } },
      { seconds: 1.8, speaker: 'samo', text: { az: 'qab yuyulan su kimi.', en: 'like washing-up water.' }, moods: { samo: 'crying', nergiz: 'shocked', dolma: 'asleep' } },
      { seconds: 2.4, speaker: 'nergiz', text: { az: 'onda hər şeyi qutuya yığırıq: suyu, qabı, çayı!', en: 'then we pack all of it: water, pots, tea!' }, moods: { nergiz: 'smug', samo: 'calm', dolma: 'sleepy' } },
      { seconds: 1.6, speaker: 'dolma', text: { az: 'yastıq?', en: 'pillow?' }, moods: { dolma: 'sleepy', nergiz: 'shocked', samo: 'happy' } },
    ],
  },
  parts: [container, stages, cache, volumes, keepOut, compose],
  mistakes: [
    {
      title: { az: 'container-in içində `localhost` yazmaq', en: 'writing `localhost` inside a container' },
      wrong: docker(`${envLines('localhost')}\ndocker compose up -d\ndocker compose logs web`, crashed),
      right: docker(`${envLines('db')}\ndocker compose up -d\ncurl localhost:5080/orders`, '[]'),
      why: {
        az: 'container-in içində `localhost` (127.0.0.1) onun özüdür, orada isə database yoxdur. servisin adını yaz: `db`. bir sürpriz də gördük: proqram yıxılsa da, status `Up` qaldı. ona görə yalnız `docker ps`-ə yox, log-a da bax: `docker compose logs web`. (compose faylında `web`-in altına `init: true` yazsan, status düz görünür.)',
        en: 'inside a container, `localhost` (127.0.0.1) is the container itself, and there is no database in it. write the name of the service: `db`. and we saw a surprise: the program had crashed, but the status still said `Up`. so don’t only look at `docker ps`, read the log too: `docker compose logs web`. (with `init: true` under `web` in the compose file, the status is right.)',
      },
    },
    {
      title: { az: 'kodu dəyişib yalnız container-i yenidən başlatmaq', en: 'changing the code and only restarting the container' },
      wrong: docker('# change "hot tea" to "mint tea" in Program.cs\ndocker restart tea\ncurl localhost:5080', 'hot tea'),
      right: docker('# change "hot tea" to "mint tea" in Program.cs\ndocker build -t tea-house .\ndocker rm -f tea\ndocker run -d --name tea \\\n  -p 5080:8080 tea-house\ncurl localhost:5080', 'mint tea'),
      why: {
        az: 'container köhnə image-dən yaranıb, sənin qovluğundan xəbəri yoxdur. yeni kod üçün yeni image yığ, köhnə container-i sil, yenisini aç. compose-da bunu bir əmr edir: `docker compose up -d --build`.',
        en: 'the container was made from the old image and knows nothing about your folder. for new code, build a new image, remove the old container and start a new one. with compose one command does it: `docker compose up -d --build`.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'image = hazır paket, container = onun işləyən nüsxəsi', en: 'image = the package, container = a running copy of it' },
      { az: 'iki mərhələ: `sdk` build edir, `aspnet` işlədir', en: 'two stages: `sdk` builds, `aspnet` runs' },
      { az: 'az dəyişən yuxarıda: əvvəl `.csproj` və restore, sonra kod', en: 'what rarely changes comes first: the `.csproj` and restore, then the code' },
      { az: '`-p 5080:8080`: solda kompüterin portu, sağda container-in', en: '`-p 5080:8080`: your computer on the left, the container on the right' },
      { az: '`docker rm` container-in yazdıqlarını aparır, volume qalır', en: '`docker rm` takes away what the container wrote, a volume stays' },
      { az: '`.dockerignore` yaz, secret-i image-ə qoyma, `root` kimi işlətmə', en: 'write a `.dockerignore`, no secrets in the image, don’t run as `root`' },
      { az: 'compose-da servislər bir-birini adı ilə tapır: `Host=db`', en: 'in compose, services find each other by name: `Host=db`' },
    ],
  },
  game: {
    kind: 'order',
    task: {
      az: 'Dockerfile-ı sıraya düz. şərt: yalnız kod dəyişəndə paketlər cache-dən gəlsin, son image-də isə SDK olmasın. mətbəxin qovluğu `/src`, süfrəninki `/app`-dir. `ENTRYPOINT` axırıncı sətir olsun.',
      en: 'put the Dockerfile in order. when only the code changes, the packages must come from the cache, and there must be no SDK in the final image. the folder of the kitchen is `/src`, the folder of the table is `/app`. put `ENTRYPOINT` in the last line.',
    },
    lines: [
      'FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build',
      'WORKDIR /src',
      'COPY TeaHouse.csproj .',
      'RUN dotnet restore',
      'COPY . .',
      'RUN dotnet publish --no-restore -o /out',
      'FROM mcr.microsoft.com/dotnet/aspnet:10.0',
      'WORKDIR /app',
      'COPY --from=build /out .',
      'ENTRYPOINT ["dotnet", "TeaHouse.dll"]',
    ],
    explanation: {
      az: 'əvvəl mətbəx: `.csproj`, paketlər, sonra kod və publish. sonra süfrə: yalnız `/out` köçürülür və proqram işə düşür. (`USER $APP_UID` sətrini də unutma, burada oyunu qısaltmaq üçün çıxarmışıq.)',
      en: 'first the kitchen: the `.csproj`, the packages, then the code and the publish. then the table: only `/out` is copied, and the program starts. (don’t forget the line `USER $APP_UID`, we left it out here to keep the game short.)',
    },
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: Docker images for ASP.NET Core', url: 'https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/docker/building-net-docker-images?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: port 8080 in .NET images', url: 'https://learn.microsoft.com/en-us/dotnet/core/compatibility/containers/8.0/aspnet-port' },
    { title: 'Docker Docs: Docker Desktop', url: 'https://docs.docker.com/desktop/' },
    { title: 'Docker Docs: what is a container?', url: 'https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/' },
    { title: 'Docker Docs: when the build cache is used', url: 'https://docs.docker.com/build/cache/invalidation/' },
    { title: 'Docker Docs: volumes', url: 'https://docs.docker.com/engine/storage/volumes/' },
    { title: 'Docker Docs: startup order in Compose', url: 'https://docs.docker.com/compose/how-tos/startup-order/' },
    { title: 'Docker Hub: postgres', url: 'https://hub.docker.com/_/postgres' },
  ],
}
