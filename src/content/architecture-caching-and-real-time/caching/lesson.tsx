import type { Example, Lesson, Part, Question } from '../../types'
import { program, serverForLetters, serverOn } from '../../aspnet-core-fundamentals/teaHouseServer'
import { same, withWebPackages } from '../examples'
import {
  AlwaysAsked, BothClocks, KeyPerDrink, KitchenOnce, KitchenTwice, NewPrice, OldPrice, OnePot, OneSharedCache, OwnBills, ReadyTeaProps,
  RemovedTooEarly, SharedOutside, SomeoneElsesBill, Stampede, TagRemoved, TenMinutes, TwoMemories, WholeAnswer,
} from './pictures'

const website = serverOn(4122)
const letters = serverForLetters(4122)
const usings = 'using Microsoft.Extensions.Caching.Memory;\n'
const steps = { notes: 'steps', usings } as const

// ---- part 1 ----

const kitchen = '\n\nclass Kitchen\n{\n    public string Menu()\n    {\n        Console.WriteLine("  the kitchen works");\n        return "tea, cake";\n    }\n    public bool Sells(string drink) =>\n        drink == "tea" || drink == "cake";\n    public int PriceOf(string drink)\n    {\n        Console.WriteLine("  the kitchen works");\n        if (drink == "tea") { return 3; }\n        return 5;\n    }\n}'
const lists = 'builder.Services.AddMemoryCache();\nbuilder.Services.AddSingleton<Kitchen>();\n'
const noCache = 'app.MapGet("/menu", (Kitchen kitchen) =>\n    kitchen.Menu());'
const cachedMenu = 'app.MapGet("/menu", (IMemoryCache cache, Kitchen kitchen) =>\n    cache.GetOrCreate("menu", entry => kitchen.Menu()));'
const pricePerDrink = 'app.MapGet("/price/{drink}", (string drink,\n    IMemoryCache cache, Kitchen kitchen) =>\n{\n    if (!kitchen.Sells(drink)) { return "not here"; }\n    int price = cache.GetOrCreate("price:" + drink,\n        entry => kitchen.PriceOf(drink));\n    return drink + ": " + price;\n});'

const why: Part = {
  title: { az: 'hazır cavabı saxla', en: 'keep the finished answer' },
  paragraphs: [
    {
      az: 'cache hazır cavabın yaxında saxlanan nüsxəsidir. menyu üçün hər dəfə database-ə getmək əvəzinə bir dəfə gedirsən, cavabı saxlayırsan, növbəti qonağa onu verirsən. tez-tez oxunan, az dəyişən və hazırlanması uzun çəkən məlumat üçün ən faydalıdır.',
      en: 'a cache is a copy of a finished answer, kept close by. instead of going to the database for every menu, you go once, keep the answer, and give it to the next guest. it helps most with data that is read often, changes rarely and takes long to make.',
    },
    {
      az: 'ASP.NET Core-da ən sadəsi `IMemoryCache`-dir: serverin öz yaddaşı. `AddMemoryCache()` onu siyahıya yazır. hər məlumatın açarı (key) olur. `GetOrCreate("menu", …)` belə işləyir: açar cache-dədirsə, onu verir (hit), yoxdursa (miss), funksiyanı işə salıb cavabı saxlayır.',
      en: 'the simplest one in ASP.NET Core is `IMemoryCache`: the memory of the server itself. `AddMemoryCache()` puts it on the list. every entry has a key. `GetOrCreate("menu", …)` works like this: if the key is in the cache, you get the entry (a hit), and if not (a miss), it runs the function and keeps the answer.',
    },
    {
      az: 'cache database deyil. server sönəndə boşalır, ona görə proqram cache boş olanda da düz işləməlidir. “prompt caching ilə xərc və performans” dərsindəki cache isə başqadır: orada model oxuduğu prompt-un başlanğıcını saxlayır, burada sən hazır cavabı saxlayırsan.',
      en: 'a cache is not a database. it is empty after the server stops, so the program has to work with an empty cache too. the cache in the lesson “cost and performance optimization with prompt caching” is another one: there a model keeps the beginning of a prompt it has read, here you keep a finished answer.',
    },
  ],
  who: 'samo',
  tryIt: { az: 'qonaqlar dalbadal soruşur. samonun mətbəxi neçə dəfə işləyəcək?', en: 'guests ask one after the other. how often does samo’s kitchen work?' },
  choices: [
    {
      label: { az: 'cache yoxdur', en: 'no cache' },
      mood: 'sleepy',
      says: { az: 'menyu… yenə menyu… hamısını təzədən yazdım.', en: 'the menu… again… i wrote it all out anew.' },
      example: website(program(noCache, 'builder.Services.AddSingleton<Kitchen>();\n') + kitchen, ['GET /menu', 'GET /menu'], 'GET /menu\n  the kitchen works\n-> 200 tea, cake\nGET /menu\n  the kitchen works\n-> 200 tea, cake', { ...steps, shown: noCache }),
      meaning: {
        az: 'iki sorğu, iki iş, cavab isə eynidir. `Kitchen` “bütün fayl”-dadır, yavaş database-in yerində durur və işləyəndə bir sətir yazır.',
        en: 'two requests, two jobs, and the same answer. `Kitchen` is in “the whole file”. it plays the slow database and writes a line when it works.',
      },
      Picture: KitchenTwice,
    },
    {
      label: same('`GetOrCreate`'),
      mood: 'loving',
      says: { az: 'ikincisinə hazırını verdim. oturmuşam.', en: 'the second one got the ready one. i’m sitting.' },
      example: website(program(cachedMenu, lists) + kitchen, ['GET /menu', 'GET /menu'], 'GET /menu\n  the kitchen works\n-> 200 tea, cake\nGET /menu\n-> 200 tea, cake', { ...steps, shown: cachedMenu }),
      meaning: {
        az: 'birinci sorğu miss oldu, mətbəx işlədi. ikincisi hit oldu, cavab yaddaşdan gəldi. qonaq fərqi görmür, yalnız daha tez alır.',
        en: 'the first request was a miss, and the kitchen worked. the second was a hit, and the answer came from memory. the guest sees no difference, except that it is faster.',
      },
      Picture: KitchenOnce,
    },
    {
      label: { az: 'hər içkiyə öz açarı', en: 'a key for each drink' },
      mood: 'calm',
      says: { az: 'çayın yeri bir, tortun yeri bir.', en: 'one place for tea, one place for cake.' },
      example: website(program(pricePerDrink, lists) + kitchen, ['GET /price/tea', 'GET /price/cake', 'GET /price/tea'], 'GET /price/tea\n  the kitchen works\n-> 200 tea: 3\nGET /price/cake\n  the kitchen works\n-> 200 cake: 5\nGET /price/tea\n-> 200 tea: 3', { ...steps, shown: pricePerDrink }),
      meaning: {
        az: 'cavab nədən asılıdırsa, o, açarda olmalıdır. açar yalnız `"price"` olsaydı, tort da 3 manat olardı. əvvəl `Sells` ilə yoxlayırıq: yoxsa hər kəs ünvana uydurma söz yazıb yaddaşı doldurar.',
        en: 'whatever the answer depends on has to be in the key. with only `"price"` as the key, the cake would cost 3 as well. we check `Sells` first: otherwise anybody could fill the memory with made-up words in the address.',
      },
      Picture: KeyPerDrink,
    },
  ],
}

// ---- part 2 ----

const clockUsings = usings + 'using Microsoft.Extensions.Internal;\n'
const clock = '\n\n// The clock of this cache is moved by hand.\nclass HandClock : ISystemClock\n{\n    public int Minute { get; set; }\n    public DateTimeOffset UtcNow =>\n        DateTimeOffset.UnixEpoch.AddMinutes(Minute);\n}'
const setClock = 'var clock = new HandClock();\nvar cache = new MemoryCache(\n    new MemoryCacheOptions { Clock = clock });\nint cooked = 0;\n\n'
const expiring = (minutes: string, settings: string[], prints: string): Example & { prints: string } => {
  const code = `foreach (int minute in new[] { ${minutes} })\n{\n    clock.Minute = minute;\n    Console.WriteLine(minute + " min: menu " + Menu());\n}\n\nint Menu() => cache.GetOrCreate("menu", entry =>\n{\n${settings.map((line) => '    ' + line + '\n').join('')}    cooked++;\n    return cooked;\n});`
  return withWebPackages(code, prints, clock, clockUsings + '\n' + setClock)
}
const absolute = (minutes: number) => `entry.AbsoluteExpirationRelativeToNow =\n        TimeSpan.FromMinutes(${minutes});`
const sliding = 'entry.SlidingExpiration =\n        TimeSpan.FromMinutes(10);'

const expiry: Part = {
  title: { az: 'son istifadə vaxtı', en: 'best before' },
  paragraphs: [
    {
      az: 'cache-də duran nüsxə köhnəlir. ona görə hər məlumata ömür verirsən (expiration), vaxtı bitəndə o, yoxmuş kimi sayılır və növbəti sorğu təzəsini gətirir. ömür verməsən, server sönənə qədər qala bilər.',
      en: 'a copy in the cache grows old. so you give every entry a lifetime (an expiration). when the time is up, the entry counts as missing, and the next request brings a fresh one. without an expiration it can stay until the server stops.',
    },
    {
      az: 'iki növü var. absolute: yazılandan sonra 10 dəqiqə, kim soruşur-soruşsun. sliding: axırıncı dəfə soruşulandan sonra 10 dəqiqə, yəni hər sorğu vaxtı yenidən başladır.',
      en: 'there are two kinds. absolute: 10 minutes after it was written, no matter who asks. sliding: 10 minutes after somebody last asked for it, so every request starts the time again.',
    },
    {
      az: 'sliding-in tələsi budur: tez-tez soruşulan məlumatın vaxtı heç bitməyə bilər. ona görə yanına absolute hədd də qoyulur. ömrü nə qədər götürəsən? özündən soruş: “bu məlumat neçə dəqiqə köhnə olsa, heç kimə ziyan dəyməz?”',
      en: 'the trap of sliding: data that is asked for all the time may never run out. that is why you add an absolute limit next to it. how long should a lifetime be? ask yourself: “how many minutes old may this be before it hurts somebody?”',
    },
  ],
  who: 'lale',
  tryIt: { az: 'lalə menyuya ömür verir. rəqəm menyunun neçənci nüsxə olduğunu göstərir.', en: 'lalə gives the menu a lifetime. the number says which copy of the menu it is.' },
  choices: [
    {
      label: { az: 'absolute, 10 dəqiqə', en: 'absolute, 10 minutes' },
      mood: 'happy',
      says: { az: 'on dəqiqə oldu, köhnəsini atdım!', en: 'ten minutes are over, out with the old one!' },
      example: expiring('0, 9, 11', [absolute(10)], '0 min: menu 1\n9 min: menu 1\n11 min: menu 2'),
      meaning: {
        az: '11-ci dəqiqədə birinci nüsxənin vaxtı keçmişdi. gözləməmək üçün saatı əllə irəli çəkirik: `HandClock` “bütün fayl”-dadır, “dependency injection” dərsindəki saxta saat kimi. adi proqramda cache əsl saata baxır.',
        en: 'after 11 minutes the first copy was out of date. we don’t wait, we move the clock by hand: `HandClock` is in “the whole file”, like the fake clock in the lesson “dependency injection”. in a normal program the cache looks at the real clock.',
      },
      Picture: TenMinutes,
    },
    {
      label: { az: 'sliding, 10 dəqiqə', en: 'sliding, 10 minutes' },
      mood: 'shocked',
      says: { az: 'hər dəfə soruşurlar, menyu da qocalıb qalır!', en: 'they keep asking, and the menu keeps getting older!' },
      example: expiring('0, 9, 18, 27, 36', [sliding], '0 min: menu 1\n9 min: menu 1\n18 min: menu 1\n27 min: menu 1\n36 min: menu 1'),
      meaning: {
        az: 'hər 9 dəqiqədən bir soruşulur, 10 dəqiqəlik fasilə isə heç olmur. 36 dəqiqə keçib, menyu hələ birincidir.',
        en: 'somebody asks every 9 minutes, so there is never a break of 10. after 36 minutes it is still the first menu.',
      },
      Picture: AlwaysAsked,
    },
    {
      label: { az: 'ikisi birdən', en: 'both' },
      mood: 'smug',
      says: { az: 'soruşsan da, soruşmasan da, 30 dəqiqə. vəssalam.', en: 'ask or don’t ask: 30 minutes, and that’s that.' },
      example: expiring('0, 9, 18, 27, 36', [sliding, absolute(30)], '0 min: menu 1\n9 min: menu 1\n18 min: menu 1\n27 min: menu 1\n36 min: menu 2'),
      meaning: {
        az: 'heç kim soruşmasa, 10 dəqiqəyə gedir. dayanmadan soruşsalar da, 30 dəqiqədən çox qalmır.',
        en: 'if nobody asks, it is gone after 10 minutes. and even if they never stop asking, it does not stay longer than 30.',
      },
      Picture: BothClocks,
    },
  ],
}

// ---- part 3 ----

const shelf = '\n\n// Plays the database.\nclass Shelf\n{\n    public int Tea { get; set; } = 3;\n}'
const shelfLists = 'builder.Services.AddMemoryCache();\nbuilder.Services.AddSingleton<Shelf>();\n'
const readPrice = 'app.MapGet("/tea", (IMemoryCache cache, Shelf shelf) =>\n    cache.GetOrCreate("tea", entry =>\n    {\n        entry.AbsoluteExpirationRelativeToNow =\n            TimeSpan.FromMinutes(10);\n        return shelf.Tea;\n    }));'
const changePrice = (remove: boolean) => `app.MapPost("/tea/{price}", (int price,\n    IMemoryCache cache, Shelf shelf) =>\n{\n    shelf.Tea = price;\n${remove ? '    cache.Remove("tea");\n' : ''}    return "saved";\n});`
const threeRequests = ['GET /tea', 'POST /tea/5', 'GET /tea']

const stale: Part = {
  title: { az: 'köhnəlmiş cavab və `Remove`', en: 'a stale answer, and `Remove`' },
  paragraphs: [
    {
      az: 'qiymət database-də dəyişdi, cache isə bundan xəbərsizdir. vaxtı bitənə qədər köhnə qiyməti verəcək. belə cavaba stale data (köhnəlmiş məlumat) deyilir. xəta çıxmır, ona görə tapmaq çətindir.',
      en: 'the price changed in the database, but the cache does not know. until its time is up, it will give the old price. such an answer is called stale data. there is no error, and that makes it hard to find.',
    },
    {
      az: 'həll: məlumatı dəyişən kod nüsxəni də silir, `cache.Remove("tea")`. buna invalidation deyilir. növbəti sorğu miss olur və təzəsini gətirir.',
      en: 'the cure: the code that changes the data also throws the copy away, `cache.Remove("tea")`. this is called invalidation. the next request is a miss and brings the new one.',
    },
    {
      az: 'sıra vacibdir: əvvəl yaz, sonra sil. tərsinə etsən, araya girən qonaq köhnə qiyməti yenidən cache-ə qoyur. düz sıra ilə də çox kiçik bir boşluq qalır: kimsə köhnə qiyməti sən yazmamışdan əvvəl oxuyub, sən siləndən sonra cache-ə qoya bilər. ona görə `Remove` yazsan da, ömür (expiration) yenə lazımdır.',
      en: 'the order matters: save first, then remove. the other way round, a guest in between puts the old price back into the cache. even in the right order a tiny gap is left: somebody may read the old price before the save and put it into the cache after the remove. so you still need an expiration, also with a `Remove`.',
    },
  ],
  who: 'nergiz',
  tryIt: { az: 'nərgiz çayın qiymətini 3-dən 5-ə qaldırır. qonaq nə görəcək?', en: 'nərgiz raises the price of tea from 3 to 5. what will the guest see?' },
  choices: [
    {
      label: { az: 'cache-i unutdu', en: 'forgets the cache' },
      mood: 'furious',
      says: { az: 'beş yazdım! kim hələ də üçə satır?!', en: 'i wrote five! who is still selling for three?!' },
      example: website(program(readPrice + '\n' + changePrice(false), shelfLists) + shelf, threeRequests, 'GET /tea -> 200 3\nPOST /tea/5 -> 200 saved\nGET /tea -> 200 3', { usings, shown: readPrice + '\n' + changePrice(false) }),
      meaning: {
        az: 'server “saved” dedi və doğrudan yazdı, amma `GET` köhnə nüsxəni verir. bu, 10 dəqiqəyə qədər davam edəcək. `Shelf` “bütün fayl”-dadır və database-in yerindədir.',
        en: 'the server said “saved”, and it really did save, but `GET` hands out the old copy. this can go on for up to 10 minutes. `Shelf` is in “the whole file” and plays the database.',
      },
      Picture: OldPrice,
    },
    {
      label: { az: 'yazır, sonra silir', en: 'saves, then removes' },
      mood: 'smug',
      says: { az: 'əvvəl yazdım, sonra köhnəni cırdım.', en: 'i wrote the new one, then tore up the old one.' },
      example: website(program(readPrice + '\n' + changePrice(true), shelfLists) + shelf, threeRequests, 'GET /tea -> 200 3\nPOST /tea/5 -> 200 saved\nGET /tea -> 200 5', { usings, shown: changePrice(true) }),
      meaning: {
        az: 'bir sətir əlavə olundu. açar iki yerdə yazılır, ona görə böyük proqramda onu bir dəfə, `const` kimi saxla: bir hərf səhvi `Remove`-u səssizcə boşa çıxarar.',
        en: 'one line was added. the key is written in two places, so in a bigger program keep it once, as a `const`: with one wrong letter the `Remove` silently does nothing.',
      },
      Picture: NewPrice,
    },
    {
      label: { az: 'silir, sonra yazır', en: 'removes, then saves' },
      mood: 'shocked',
      says: { az: 'cırdım! arada kim gəlib bunu geri asdı?!', en: 'i tore it up! who came and pinned it back?!' },
      example: withWebPackages('Console.WriteLine("before: " + Price());\n\ncache.Remove("tea");\nConsole.WriteLine("in between: " + Price());\nshelf.Tea = 5;\n\nConsole.WriteLine("after: " + Price());', 'before: 3\nin between: 3\nafter: 3', '\n\nint Price() =>\n    cache.GetOrCreate("tea", entry => shelf.Tea);' + shelf, usings + '\nvar cache = new MemoryCache(new MemoryCacheOptions());\nvar shelf = new Shelf();\n'),
      meaning: {
        az: 'ortadakı sətir başqa qonağın sorğusudur, onu burada əllə iki addımın arasına qoymuşuq. həmin qonaq köhnə 3-ü yenidən cache-ə saldı və `Remove` boşa getdi.',
        en: 'the line in the middle is the request of another guest, we put it between the two steps by hand. that guest brought the old 3 back into the cache, and the `Remove` was for nothing.',
      },
      Picture: RemovedTooEarly,
    },
  ],
}

// ---- part 4 ----

const raise = (forget: string) => `// Both servers have seen the old price.\nfirst.Price(shelf);\nsecond.Price(shelf);\n\nshelf.Tea = 5;\n${forget}\nConsole.WriteLine("first: " + first.Price(shelf));\nConsole.WriteLine("second: " + second.Price(shelf));`
const ownMemory = 'class Server\n{\n    private readonly IMemoryCache cache =\n        new MemoryCache(new MemoryCacheOptions());\n\n    public int Price(Shelf shelf) =>\n        cache.GetOrCreate("tea", entry => shelf.Tea);\n    public void Forget() => cache.Remove("tea");\n}'
const sharedServer = 'class Server\n{\n    private readonly IDistributedCache cache;\n    public Server(IDistributedCache c) { cache = c; }\n\n    public string Price(Shelf shelf)\n    {\n        string? price = cache.GetString("tea");\n        if (price == null)\n        {\n            price = shelf.Tea.ToString();\n            cache.SetString("tea", price);\n        }\n        return price;\n    }\n    public void Forget() => cache.Remove("tea");\n}'

const servers: Part = {
  title: { az: 'iki server, iki yaddaş', en: 'two servers, two memories' },
  paragraphs: [
    {
      az: 'qonaq çoxalanda eyni proqram bir neçə serverdə işləyir, sorğu gah birinə düşür, gah o birinə. `IMemoryCache` isə hər serverin öz yaddaşıdır. birində `Remove` yazsan, o birinin xəbəri olmur: qonaq səhifəni yeniləyir və qiymət gah 5, gah 3 olur.',
      en: 'when there are many guests, the same program runs on several servers, and a request may land on any of them. but `IMemoryCache` is the memory of one server. if you `Remove` something in one, the other never hears of it: the guest reloads the page and sees 5, then 3, then 5.',
    },
    {
      az: 'distributed cache serverlərdən kənarda duran ortaq cache-dir, məsələn Redis: məlumatı yaddaşda saxlayan ayrıca proqram. bütün serverlər eyni nüsxəyə baxır, server sönüb-yananda da nüsxə qalır. ora gedib-gəlmək öz yaddaşından yavaşdır, çünki yol şəbəkədən keçir.',
      en: 'a distributed cache is a shared cache outside the servers, for example Redis: a separate program that keeps data in memory. all the servers look at the same copy, and the copy is still there after a server restarts. it is slower than your own memory, because the way there goes over the network.',
    },
    {
      az: 'kodda onun interface-i `IDistributedCache`-dir. o yalnız byte saxlayır, `GetString` və `SetString` isə mətn üçün hazır köməkçilərdir. obyekti əvvəl JSON-a çevirirsən.',
      en: 'in the code its interface is `IDistributedCache`. it only stores bytes, and `GetString` and `SetString` are ready-made helpers for text. an object has to become JSON first.',
    },
  ],
  who: 'kamran',
  tryIt: { az: 'qiymət 5 oldu, birinci server nüsxəni sildi. kamran ikisindən də soruşur:', en: 'the price is 5 now, and the first server removed its copy. kamran asks both:' },
  choices: [
    {
      label: { az: 'hərənin öz yaddaşı', en: 'a memory for each' },
      mood: 'shocked',
      says: { az: 'iki şahid, iki ifadə! biri yalan deyir!', en: 'two witnesses, two stories! one is lying!' },
      example: withWebPackages(raise('first.Forget();') + '\n\n' + ownMemory, 'first: 5\nsecond: 3', shelf, usings + '\nvar shelf = new Shelf();\nvar first = new Server();\nvar second = new Server();\n'),
      meaning: {
        az: 'heç kim yalan demir, ikinci server köhnə nüsxəsinə baxır. burada iki server bir proqramda iki obyektdir, amma hərəsinin öz cache-i var, əsl serverlərdəki kimi.',
        en: 'nobody is lying, the second server looks at its old copy. here the two servers are two objects in one program, but each has a cache of its own, like real servers do.',
      },
      Picture: TwoMemories,
    },
    {
      label: { az: 'ortaq cache', en: 'a shared cache' },
      mood: 'smug',
      says: { az: 'ifadələr üst-üstə düşdü. iş bağlandı.', en: 'the stories match. case closed.' },
      example: withWebPackages(raise('first.Forget();') + '\n\n' + sharedServer, 'first: 5\nsecond: 5', shelf, 'using Microsoft.Extensions.Caching.Distributed;\nusing Microsoft.Extensions.Caching.Memory;\nusing Microsoft.Extensions.Options;\n\n// Plays Redis: a shared cache in the memory of this program.\nvar shared = new MemoryDistributedCache(\n    Options.Create(new MemoryDistributedCacheOptions()));\nvar shelf = new Shelf();\nvar first = new Server(shared);\nvar second = new Server(shared);\n'),
      meaning: {
        az: 'nüsxə birdir, onu kim silsə, hamı üçün silinir. burada Redis işlətmədik: yerində `MemoryDistributedCache` durur, .NET-in sınaq üçün hazır variantı. interface eynidir, amma o, əslində bu proqramın yaddaşıdır. kod qısa qalsın deyə ömür yazmadıq, əsl proqramda yaz.',
        en: 'there is one copy, and whoever removes it removes it for all. we did not run Redis here: `MemoryDistributedCache` stands in for it, the version for trying things out that comes with .NET. the interface is the same, but it is really the memory of this program. to keep the code short we left out the lifetime, a real program needs one.',
      },
      Picture: OneSharedCache,
    },
    {
      label: { az: 'əsl proqramda Redis', en: 'Redis in a real program' },
      mood: 'calm',
      says: { az: 'ünvanı dəyişdi, ifadəsi dəyişmədi.', en: 'new address, same statement.' },
      example: { language: 'csharp', code: 'builder.Services.AddStackExchangeRedisCache(options =>\n{\n    options.Configuration = builder.Configuration\n        .GetConnectionString("Redis");\n});' },
      meaning: {
        az: 'bu parçanı işə salmadıq, ona Redis serveri lazımdır, forması rəsmi sənəddəndir. package: `Microsoft.Extensions.Caching.StackExchangeRedis`. `IDistributedCache` istəyən class-lar dəyişmir.',
        en: 'we did not run this piece, it needs a Redis server. its form comes from the official documentation. the package is `Microsoft.Extensions.Caching.StackExchangeRedis`. the classes that ask for `IDistributedCache` do not change.',
      },
      Picture: SharedOutside,
    },
  ],
}

// ---- part 5 ----

const hybridBefore = 'using Microsoft.Extensions.Caching.Hybrid;\n\nvar builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddHybridCache();\nvar app = builder.Build();\nvar cache = app.Services.GetRequiredService<HybridCache>();\n'
const memoryBefore = usings + '\nvar cache = new MemoryCache(new MemoryCacheOptions());\n'
const gate = '\n\nclass Kitchen\n{\n    // The tea is not ready before somebody calls Finish().\n    private readonly TaskCompletionSource ready = new();\n    public int Count { get; private set; }\n    public void Finish() => ready.SetResult();\n    public async Task<string> CookAsync()\n    {\n        Count++;\n        await ready.Task;\n        return "tea, cake";\n    }\n}'
const fiveGuests = (ask: string) => `var kitchen = new Kitchen();\nvar guests = new List<Task<string>>();\nfor (int i = 0; i < 5; i++)\n{\n    guests.Add(MenuAsync());\n}\nkitchen.Finish();\nawait Task.WhenAll(guests);\nConsole.WriteLine("cooked: " + kitchen.Count);\n\nasync Task<string?> MenuAsync() =>\n    await cache.GetOrCreateAsync("menu",\n        async ${ask} => await kitchen.CookAsync());`
const hybrid = (code: string, prints: string, after = ''): Example & { prints: string } => {
  const example = withWebPackages(code, prints, after, hybridBefore)
  return { ...example, before: example.before?.replace('PublishAot=false\n', 'PublishAot=false\n#:package Microsoft.Extensions.Caching.Hybrid@10.11.1\n') }
}

const together: Part = {
  title: { az: 'hamı bir anda gəlsə: `HybridCache`', en: 'when everybody comes at once: `HybridCache`' },
  paragraphs: [
    {
      az: 'cache boşdur və eyni saniyədə yüz qonaq menyu istəyir. yüzü də miss olur, yüzü də database-ə qaçır, halbuki bir dəfə bəs edərdi. buna cache stampede, yəni izdiham deyilir. `IMemoryCache.GetOrCreateAsync` bundan qorumur.',
      en: 'the cache is empty, and in the same second a hundred guests want the menu. all hundred are misses, and all hundred run to the database, although once would do. this is called a cache stampede. `IMemoryCache.GetOrCreateAsync` does not protect you from it.',
    },
    {
      az: '`HybridCache` qoruyur: eyni açarı istəyənlərdən biri işə gedir, qalanları onun cavabını gözləyir. üstəlik iki pilləlidir: əvvəl serverin öz yaddaşına, sonra (qoşmusansa) Redis kimi ortaq cache-ə baxır. JSON-a çevirməyi də özü edir. `Microsoft.Extensions.Caching.Hybrid` package-i lazımdır.',
      en: '`HybridCache` does: of all who ask for the same key, one goes to work and the rest wait for its answer. it also has two levels: first it looks into the memory of the server, then (if you added one) into a shared cache like Redis. and it turns objects into JSON for you. you need the package `Microsoft.Extensions.Caching.Hybrid` for it.',
    },
    {
      az: 'məlumatlara tag, yəni etiket də yapışdırmaq olur: `RemoveByTagAsync("hot")` bu etiketli hər şeyi birdən köhnəlmiş sayır. iki hədd var: qoruma bir serverin içindədir, `Remove` isə başqa serverlərin öz yaddaşına çatmır. ona görə orada ömür qısa seçilir.',
      en: 'you can also stick tags on entries: `RemoveByTagAsync("hot")` makes everything with this tag count as old at once. there are two limits: the protection works inside one server, and removing does not reach the own memory of the other servers. that is why the lifetime there is kept short.',
    },
  ],
  who: 'xezri',
  tryIt: { az: 'xəzri beş qonağı eyni anda içəri üfürür. mətbəx neçə dəfə işləyir?', en: 'xəzri blows in five guests at the same moment. how often does the kitchen cook?' },
  choices: [
    {
      label: same('`IMemoryCache`'),
      mood: 'happy',
      says: { az: 'beş qonaq gətirdim, beş qazan qaynayır!', en: 'i brought five guests, and five pots are boiling!' },
      example: withWebPackages(fiveGuests('entry').replace('Task<string>>', 'Task<string?>>'), 'cooked: 5', gate, memoryBefore),
      meaning: {
        az: 'birinci menyu hazır olmamış o biri dördü də gəldi, cache hələ boş idi. `Kitchen` “bütün fayl”-dadır: menyu yalnız `Finish()`-dən sonra hazır olur, ona görə beşi də həmişə eyni ana düşür.',
        en: 'the other four came before the first menu was ready, and the cache was still empty. `Kitchen` is in “the whole file”: the menu is only ready after `Finish()`, so all five always meet at the same moment.',
      },
      Picture: Stampede,
    },
    {
      label: same('`HybridCache`'),
      mood: 'shocked',
      says: { az: 'beşi də bir qazanı gözləyir?! nə nizam!', en: 'all five wait for one pot?! what order!' },
      example: hybrid(fiveGuests('cancel').replace('string?', 'string'), 'cooked: 1', gate),
      meaning: {
        az: 'birinci qonaq mətbəxi işə saldı, dördü onun cavabını aldı. kod demək olar ki, eynidir, yalnız `cache` başqa tipdir.',
        en: 'the first guest started the kitchen, and the other four got the same answer. the code is almost the same, only `cache` has another type.',
      },
      Picture: OnePot,
    },
    {
      label: { az: 'etiketlə silmək', en: 'removing by tag' },
      mood: 'smug',
      says: { az: 'isti nə varsa, apardım! tort qalsın.', en: 'i took everything hot! the cake can stay.' },
      example: hybrid('await GetAsync("tea", "hot");\nawait GetAsync("cocoa", "hot");\nawait GetAsync("cake", "sweet");\n\nConsole.WriteLine("-- remove hot --");\nawait cache.RemoveByTagAsync("hot");\n\nawait GetAsync("tea", "hot");\nawait GetAsync("cocoa", "hot");\nawait GetAsync("cake", "sweet");', 'cooking tea\ncooking cocoa\ncooking cake\n-- remove hot --\ncooking tea\ncooking cocoa', '\n\nasync Task GetAsync(string name, string tag)\n{\n    await cache.GetOrCreateAsync(name, async cancel =>\n    {\n        Console.WriteLine("cooking " + name);\n        return name;\n    }, tags: new[] { tag });\n}'),
      meaning: {
        az: 'çay və kakao təzədən hazırlandı, tort isə cache-dən gəldi, ona görə ikinci dəfə yazılmadı. `GetAsync` bizim method-dur, etiketi `tags:` ilə ötürür (“bütün fayl”-da).',
        en: 'tea and cocoa were made again, and the cake came from the cache, so it was not printed a second time. `GetAsync` is our own method and passes the tag on with `tags:` (in “the whole file”).',
      },
      Picture: TagRemoved,
    },
  ],
}

// ---- part 6 ----

const outputLists = 'builder.Services.AddOutputCache();\nbuilder.Services.AddSingleton<Kitchen>();\n'
const outputMenu = 'app.UseOutputCache();\n\napp.MapGet("/menu", (Kitchen kitchen) =>\n    kitchen.Menu()).CacheOutput();'
const bill = (cache: string) => `app.UseOutputCache();\n\napp.MapGet("/bill", (HttpContext context) =>\n{\n    var guest = context.Request.Headers["X-Guest"];\n    return "bill of " + guest;\n})${cache};`
const twoBills = ['GET /bill\nX-Guest: noxud', 'GET /bill\nX-Guest: kamran']

const output: Part = {
  title: { az: 'output caching, və hamıya verilməyənlər', en: 'output caching, and what is not for everybody' },
  paragraphs: [
    {
      az: 'output caching məlumatı yox, endpoint-in bütün cavabını saxlayır. `AddOutputCache()` siyahıya, `UseOutputCache()` pipeline-a yazılır, `CacheOutput()` isə endpoint-in sonuna. ömür yazmasan, 1 dəqiqədir. açar ünvandır, `?`-dən sonrakı hissə ilə birlikdə.',
      en: 'output caching keeps the whole answer of an endpoint and not just the data. `AddOutputCache()` goes on the list, `UseOutputCache()` into the pipeline, and `CacheOutput()` at the end of the endpoint. without a setting the lifetime is 1 minute. the key is the address, with the part after the `?`.',
    },
    {
      az: 'ən qorxulu səhv burada olur: şəxsi cavabı ortaq cache-ə qoymaq. açarda qonaq yoxdursa, birinci gələnin hesabını hamı görür. hesab, profil, mesajlar, token və şifrə hamı üçün saxlanmır. özündən soruş: “bu cavabı kimə göstərsəm, olar?” cavab “hamıya” deyilsə, saxlama, ya da istifadəçini açara qoy.',
      en: 'the scariest mistake happens here: putting a personal answer into a shared cache. if the guest is not in the key, everybody sees the bill of whoever came first. bills, profiles, messages, tokens and passwords are not cached for everybody. ask yourself: “who may see this answer?” if it is not “everybody”, don’t cache it, or put the user into the key.',
    },
    {
      az: 'output caching özü bir az qoruyur: yalnız `GET` və `HEAD` sorğularının 200 cavabını saxlayır, cookie qoyan cavabı və giriş etmiş istifadəçinin cavabını saxlamır. bunun üçün `UseOutputCache()` authentication və authorization-dan sonra durmalıdır. qonağı başqa yolla, məsələn öz header-inlə tanıyırsansa, bu qoruma işləmir.',
      en: 'output caching protects you a little: it only keeps 200 answers to `GET` and `HEAD` requests, and it does not keep answers that set a cookie or answers to a signed-in user. for that, `UseOutputCache()` has to stand after authentication and authorization. but if you recognise guests in another way, for example by a header of your own, this protection does not work.',
    },
  ],
  who: 'noxud',
  tryIt: { az: 'noxud hazır cavabları paylayır. nəyi saxlasın?', en: 'noxud hands out finished answers. what should he keep?' },
  choices: [
    {
      label: { az: 'menyunu', en: 'the menu' },
      mood: 'happy',
      says: { az: 'menyu hamınındır! götür, götür!', en: 'the menu is for everybody! take one, take one!' },
      example: website(program(outputMenu, outputLists) + kitchen, ['GET /menu', 'GET /menu'], 'GET /menu\n  the kitchen works\n-> 200 tea, cake\nGET /menu\n-> 200 tea, cake', { ...steps, shown: outputMenu }),
      meaning: {
        az: 'ikinci sorğuda handler ümumiyyətlə işləmədi, cavabı middleware verdi. menyu hamı üçün eynidir, ona görə bura yerinə düşür.',
        en: 'the handler did not run at all for the second request, the middleware answered. the menu is the same for everybody, so this is a good place for it.',
      },
      Picture: WholeAnswer,
    },
    {
      label: { az: 'hesabı da', en: 'the bill too' },
      mood: 'crying',
      says: { az: 'kamran mənim hesabıma baxır! biabır oldum!', en: 'kamran is reading my bill! i’m ruined!' },
      example: letters(program(bill('.CacheOutput()'), 'builder.Services.AddOutputCache();\n'), twoBills, 'GET /bill\nX-Guest: noxud\n-> 200 bill of noxud\nGET /bill\nX-Guest: kamran\n-> 200 bill of noxud', { shown: bill('.CacheOutput()') }),
      meaning: {
        az: 'ünvan eynidir, header isə açara düşmür. ikinci qonaq birincinin hesabını gördü. `X-Guest` yalnız bu misal üçündür: əsl proqramda kim olduğunu header yox, giriş (authentication) deyir.',
        en: 'the address is the same, and the header is not part of the key. the second guest saw the bill of the first. `X-Guest` is only for this example: in a real program a login (authentication) says who somebody is, and not a header.',
      },
      Picture: SomeoneElsesBill,
    },
    {
      label: { az: 'hesabı saxlama', en: 'not the bill' },
      mood: 'smug',
      says: { az: 'hesab cibimdə, menyu divarda. müdrikəm.', en: 'bills in my pocket, menus on the wall. wise me.' },
      example: letters(program(bill(''), 'builder.Services.AddOutputCache();\n'), twoBills, 'GET /bill\nX-Guest: noxud\n-> 200 bill of noxud\nGET /bill\nX-Guest: kamran\n-> 200 bill of kamran', { shown: bill('') }),
      meaning: {
        az: '`CacheOutput()` silindi, hərə öz hesabını gördü. header-i açara qoymaq da olur: `CacheOutput(policy => policy.SetVaryByHeader("X-Guest"))`. amma bir qonağın öz hesabını saxlamağın xeyri az, riski çoxdur.',
        en: '`CacheOutput()` is gone, and everybody sees their own bill. you could also put the header into the key: `CacheOutput(policy => policy.SetVaryByHeader("X-Guest"))`. but caching the bill of a single guest helps little and risks a lot.',
      },
      Picture: OwnBills,
    },
  ],
}

// ---- questions ----

const catsCode = 'int count = 0;\nConsole.WriteLine(Cats());\nConsole.WriteLine(Cats());\ncache.Remove("cats");\nConsole.WriteLine(Cats());\n\nint Cats() => cache.GetOrCreate("cats", entry =>\n{\n    count++;\n    return count;\n});'
const quiz: Question[] = [
  {
    kind: 'output', id: 'cats', idea: 'why',
    example: withWebPackages(catsCode, '1\n1\n2', '', usings + '\nvar cache = new MemoryCache(new MemoryCacheOptions());\n'),
    explanation: {
      az: '`count` 0-dan başlayır. birinci çağırış miss-dir: 1. ikinci hit-dir, funksiya işləmir. `Remove`-dan sonra yenə miss: 2.',
      en: '`count` starts at 0. the first call is a miss: 1. the second is a hit, and the function does not run. after the `Remove` it is a miss again: 2.',
    },
  },
  {
    kind: 'choice', id: 'good-candidate', idea: 'why',
    question: { az: 'hansı məlumatı cache-ə qoymaq ən faydalıdır?', en: 'which data gains the most from a cache?' },
    options: [
      { az: 'hamının baxdığı, gündə bir dəyişən şəhər siyahısı', en: 'a list of cities that all read and that changes once a day' },
      { az: 'hər saniyə dəyişən və bir dəfə oxunan rəqəm', en: 'a number that changes every second and is read once' },
      { az: 'silinsə, bir də heç yerdən tapılmayan sifariş', en: 'an order that can’t be found anywhere else once it is gone' },
      { az: 'ayda bir dəfə, bir nəfərin açdığı hesabat', en: 'a report that one person opens once a month' },
    ],
    explanation: {
      az: 'cache çox oxunub az dəyişən məlumatı sevir. itə bilməyən məlumatın yeri isə database-dir.',
      en: 'a cache likes data that is read often and changes rarely. data that must not get lost belongs in a database.',
    },
  },
  {
    kind: 'choice', id: 'still-old', idea: 'expiry',
    question: { az: 'xəbərin yalnız 5 dəqiqəlik sliding ömrü var, onu hər dəqiqə kimsə açır. bir saatdan sonra nə görünəcək?', en: 'a news entry only has a sliding lifetime of 5 minutes, and somebody opens it every minute. what is shown after an hour?' },
    options: [
      { az: 'bir saat əvvəlki xəbər', en: 'the news from an hour ago' },
      { az: 'ən çox 5 dəqiqəlik xəbər', en: 'news that is at most 5 minutes old' },
      { az: 'boş səhifə, vaxtı bitib', en: 'an empty page, the time is up' },
      { az: 'hər açanda təzə xəbər', en: 'fresh news every time' },
    ],
    explanation: {
      az: 'hər sorğu 5 dəqiqəni yenidən başladır, fasilə isə 1 dəqiqədən çox olmur. absolute hədd lazımdır.',
      en: 'every request starts the 5 minutes again, and the breaks are never longer than 1 minute. it needs an absolute limit.',
    },
  },
  {
    kind: 'choice', id: 'save-order', idea: 'stale',
    question: { az: 'telefonun nömrəsi dəyişir. hansı ardıcıllıq düzdür?', en: 'a phone number changes. which order is right?' },
    options: [
      { az: 'database-ə yaz, sonra cache-dən sil', en: 'save to the database, then remove from the cache' },
      { az: 'cache-dən sil, sonra database-ə yaz', en: 'remove from the cache, then save to the database' },
      { az: 'yalnız cache-i dəyiş, database özü yenilənər', en: 'only change the cache, the database follows' },
      { az: 'yalnız database-ə yaz, cache özü bilər', en: 'only save to the database, the cache will know' },
    ],
    explanation: {
      az: 'əvvəl silsən, araya girən sorğu köhnə nömrəni yenidən cache-ə qoyar. cache database-dən özü xəbər tutmur.',
      en: 'if you remove first, a request in between puts the old number back. and the cache does not hear of changes in the database by itself.',
    },
  },
  {
    kind: 'choice', id: 'flickering', idea: 'servers',
    question: { az: 'başlığı dəyişdin, `Remove` da yazdın. səhifəni yeniləyəndə başlıq gah köhnə, gah təzə görünür. cache `IMemoryCache`-dir. səbəb nədir?', en: 'you changed a title and also wrote the `Remove`. but when you reload, the title is old, then new, then old. the cache is an `IMemoryCache`. why?' },
    options: [
      { az: 'iki server var, nüsxə yalnız birində silinib', en: 'there are two servers, and only one removed its copy' },
      { az: '`Remove` nüsxəni yalnız yarıya qədər silir', en: '`Remove` only deletes half of a copy' },
      { az: 'database başlığı hələ yazıb qurtarmayıb', en: 'the database has not finished saving the title' },
      { az: 'açar səhv yazılıb, heç nə silinməyib', en: 'the key has a typo, so no copy was removed at all' },
    ],
    explanation: {
      az: 'hər server öz yaddaşına baxır. açar səhv olsaydı, başlıq təzə görünməzdi, vaxtı bitənə qədər köhnə qalardı.',
      en: 'every server looks into its own memory. with a typo in the key you would not see the new title now and then, it would stay old until its time is up.',
    },
  },
  {
    kind: 'choice', id: 'ticket-rush', idea: 'together',
    question: { az: 'bilet satışı açıldı: min nəfər eyni saniyədə boş cache-dən eyni siyahını istəyir, database çökür. hansı kömək edir?', en: 'ticket sales open: a thousand people ask an empty cache for the same list in the same second, and the database falls over. what helps?' },
    options: [
      { az: '`HybridCache`: qalanı birini gözləyir', en: '`HybridCache`: one goes, the others wait' },
      { az: 'nüsxənin ömrünü 1 saniyəyə endirmək', en: 'cutting the lifetime down to 1 second' },
      { az: 'hər adama öz açarını vermək', en: 'giving every person a key of their own' },
      { az: 'sorğudan əvvəl `Remove` çağırmaq', en: 'calling `Remove` before every request' },
    ],
    explanation: {
      az: 'bu, cache stampede-dir. qalan üç yol miss-ləri azaltmır, çoxaldır.',
      en: 'this is a cache stampede. the other three ways make more misses, not fewer.',
    },
  },
  {
    kind: 'choice', id: 'private-page', idea: 'private',
    question: { az: '`/letters` istifadəçini sənin yazdığın `X-User` header-i ilə tanıyır. bu kodla nə baş verəcək?', en: '`/letters` recognises the user by a header of your own, `X-User`. what will happen with this code?' },
    example: { language: 'csharp', code: 'app.MapGet("/letters", ReadLetters).CacheOutput();' },
    options: [
      { az: 'birincinin məktublarını hamı görəcək', en: 'others will see the letters of whoever came first' },
      { az: 'hər istifadəçi öz məktublarını alacaq', en: 'every user will get their own letters' },
      { az: 'cavab saxlanmayacaq, çünki şəxsidir', en: 'nothing is cached, because the answer is personal' },
      { az: 'server açılanda xəta verəcək', en: 'the server will show an error when it starts' },
    ],
    explanation: {
      az: 'açar ünvandır və hamı üçün eynidir. output caching girişi və `Authorization` header-ini tanıyır, sənin header-ini yox.',
      en: 'the key is the address, the same for everybody. output caching notices a login and the `Authorization` header, and not a header of your own.',
    },
  },
  {
    kind: 'choice', id: 'cold-start', idea: 'why',
    question: { az: '`IMemoryCache` işlədən server sönüb yandı. cache-də nə var?', en: 'a server with an `IMemoryCache` was restarted. what is in the cache?' },
    options: [
      { az: 'heç nə, ilk sorğular miss olacaq', en: 'nothing, the first requests will be misses' },
      { az: 'vaxtı bitməyən bütün məlumatlar', en: 'every entry whose time is not up yet' },
      { az: 'yalnız absolute ömrü olanlar', en: 'only the entries with an absolute lifetime' },
      { az: 'axırıncı soruşulan məlumat', en: 'the entry that was asked for last' },
    ],
    explanation: {
      az: 'bu cache serverin yaddaşıdır, onunla birlikdə boşalır. proqram boş cache ilə də düz işləməlidir.',
      en: 'this cache is the memory of the server and is emptied with it. the program has to work with an empty cache too.',
    },
  },
]

const kamran: Question[] = [
  {
    kind: 'choice', id: 'k-hit', idea: 'why',
    question: { az: 'cache miss nədir?', en: 'what is a cache miss?' },
    options: [
      { az: 'açar cache-də yoxdur, cavab hazırlanır', en: 'the key is not in the cache, so the answer is made anew' },
      { az: 'cavab cache-dən gəlir, amma artıq köhnədir', en: 'the answer comes from the cache but is old' },
      { az: 'cache xəta verir və server dayanır', en: 'the cache throws an error and the server stops' },
    ],
    explanation: { az: 'tapılanda hit deyilir, köhnə cavaba isə stale.', en: 'finding it is a hit, and an old answer is called stale.' },
  },
  {
    kind: 'choice', id: 'k-kinds', idea: 'expiry',
    question: { az: 'absolute və sliding ömrün fərqi nədir?', en: 'what is the difference between an absolute and a sliding lifetime?' },
    options: [
      { az: 'sliding hər sorğuda yenidən başlayır, absolute yox', en: 'sliding starts again with every request, absolute does not' },
      { az: 'absolute serverdə, sliding brauzerdə işləyir', en: 'absolute works in the server, sliding in the browser' },
      { az: 'sliding saniyə, absolute isə saat ilə yazılır', en: 'sliding is written in seconds, absolute in hours' },
    ],
    explanation: { az: 'ikisini birlikdə yazmaq olur: onda məlumat həddən artıq köhnəlmir.', en: 'you can use both together, so that data never gets older than the limit.' },
  },
  {
    kind: 'choice', id: 'k-distributed', idea: 'servers',
    question: { az: 'distributed cache nə vaxt lazımdır?', en: 'when do you need a distributed cache?' },
    options: [
      { az: 'bir neçə server eyni nüsxəyə baxmalı olanda', en: 'when several servers have to look at the same copy' },
      { az: 'bir server öz yaddaşından tez oxumaq istəyəndə', en: 'when one server wants to read faster than from its own memory' },
      { az: 'məlumat heç vaxt köhnəlməməli olanda', en: 'when data must never get old' },
    ],
    explanation: { az: 'o, şəbəkədədir, ona görə öz yaddaşından yavaşdır. qazancı ortaq olmasıdır.', en: 'it is reached over the network, so it is slower than your own memory. its strength is that it is shared.' },
  },
  {
    kind: 'choice', id: 'k-private', idea: 'private',
    question: { az: 'şəxsi cavabı cache-ə qoymaq niyə təhlükəlidir?', en: 'why is it dangerous to cache a personal answer?' },
    options: [
      { az: 'eyni açarla onu başqası da görər', en: 'somebody else may see it under the same key' },
      { az: 'şəxsi cavab adətən cache-ə sığmır', en: 'personal answers usually don’t fit into a cache' },
      { az: 'cache onu database-dən silir', en: 'the cache deletes it from the database' },
    ],
    explanation: { az: 'eyni açar eyni cavab deməkdir, kim soruşursa-soruşsun.', en: 'the same key means the same answer, whoever asks.' },
  },
]

// ---- mistakes ----

const newCache = usings + '\nvar cache = new MemoryCache(new MemoryCacheOptions());\n'
const listBefore = newCache + 'cache.Set("menu", new List<string> { "tea", "cake" });\n'
const readList = (copy: string) => `// noxud adds a wish, only for himself.\nvar mine = cache.Get<List<string>>("menu")!${copy};\nmine.Add("sugar");\n\n// The next guest reads the menu.\nvar menu = cache.Get<List<string>>("menu")!;\nConsole.WriteLine(string.Join(", ", menu));`
const cards = (key: string, prints: string) => letterless(`app.MapGet("/menu", (IMemoryCache cache) =>\n    cache.GetOrCreate("menu",\n        entry => "tea, cake"));\napp.MapGet("/card/{guest}", (string guest,\n    IMemoryCache cache) =>\n    cache.GetOrCreate(${key},\n        entry => "card of " + guest));`, prints)
function letterless(code: string, prints: string) {
  return website(program(code, 'builder.Services.AddMemoryCache();\n'), ['GET /menu', 'GET /card/noxud', 'GET /card/samo'], prints, { usings, shown: code })
}

export const lesson: Lesson = {
  mainIdea: {
    az: 'cache hazır cavabı saxlayıb vaxta qənaət edir. əsas iki sual: nüsxə nə vaxt köhnəlir və onu kim görə bilər?',
    en: 'a cache saves time by keeping finished answers. the two big questions: when is the copy too old, and who may see it?',
  },
  opening: {
    cast: { left: 'lale', behind: 'samo', right: 'kamran' },
    Props: ReadyTeaProps,
    shots: [
      { seconds: 1.8, speaker: 'kamran', text: { az: 'bir çay! tələsirəm!', en: 'one tea! i’m in a hurry!' }, moods: { samo: 'asleep' } },
      { seconds: 1.8, speaker: 'lale', text: { az: 'buyur! hazır idi!', en: 'here you go! it was ready!' }, moods: { lale: 'happy', kamran: 'shocked', samo: 'asleep' } },
      { seconds: 2, speaker: 'kamran', text: { az: 'bir saniyəyə? bu, sehrdir!', en: 'in one second? that’s magic!' }, moods: { kamran: 'loving', lale: 'smug', samo: 'sleepy' } },
      { seconds: 2.2, speaker: 'samo', text: { az: 'yox. onu bazar ertəsi süzüb.', en: 'no. she poured it on monday.' }, moods: { samo: 'calm', kamran: 'shocked', lale: 'smug' } },
      { seconds: 2.2, speaker: 'kamran', text: { az: 'bu gün cümədir…', en: 'today is friday…' }, moods: { kamran: 'crying', lale: 'shocked', samo: 'smug' } },
    ],
  },
  parts: [why, expiry, stale, servers, together, output],
  mistakes: [
    {
      title: { az: '0 ilə “yoxdur”u qarışdırmaq', en: 'mixing up 0 and “not there”' },
      wrong: withWebPackages('int glasses = cache.Get<int>("noxud");\nConsole.WriteLine("glasses: " + glasses);', 'glasses: 0', '', newCache),
      right: withWebPackages('if (cache.TryGetValue("noxud", out int glasses))\n{\n    Console.WriteLine("glasses: " + glasses);\n}\nelse\n{\n    Console.WriteLine("not in the cache");\n}', 'not in the cache', '', newCache),
      why: {
        az: 'cache boşdur, `Get<int>` isə tapmayanda `int`-in adi dəyərini, 0-ı qaytarır. noxud altı stəkan içib, ekranda 0 yazılır. `TryGetValue` isə `false` deyir: “məndə yoxdur, get mənbədən soruş”.',
        en: 'the cache is empty, but when `Get<int>` finds nothing, it returns the default value of `int`, which is 0. noxud drank six glasses, and the screen says 0. `TryGetValue` says `false`: “i don’t have it, go and ask the source”.',
      },
    },
    {
      title: { az: 'cache-dən götürdüyün obyekti dəyişmək', en: 'changing an object that came from the cache' },
      wrong: withWebPackages(readList(''), 'tea, cake, sugar', '', listBefore),
      right: withWebPackages(readList('\n    .ToList()'), 'tea, cake', '', listBefore),
      why: {
        az: '`IMemoryCache` nüsxə yox, obyektin özünü verir. ona əlavə etdiyini hamı görür. `ToList()` yeni siyahı düzəldir, onu istədiyin kimi dəyiş. (`!` compiler-ə “burada `null` yoxdur” deyir: menyunu özümüz indicə qoymuşuq.)',
        en: '`IMemoryCache` hands you the object itself and not a copy. whatever you add, everybody sees. `ToList()` makes a new list that you can change as you like. (the `!` tells the compiler “this is not `null`”: we just put the menu there ourselves.)',
      },
    },
    {
      title: { az: 'sifarişi yalnız cache-ə yazmaq', en: 'saving an order only in the cache' },
      wrong: withWebPackages('cache.Set("order 7", "two teas");\n\ncache = Restart();\nConsole.WriteLine(cache.Get("order 7") ?? "no order");', 'no order', '\n\n// A server that starts again has an empty cache.\nMemoryCache Restart() =>\n    new MemoryCache(new MemoryCacheOptions());', newCache),
      right: withWebPackages('shelf["order 7"] = "two teas";\ncache.Set("order 7", shelf["order 7"]);\n\ncache = Restart();\nConsole.WriteLine(cache.Get("order 7")\n    ?? shelf["order 7"]);', 'two teas', '\n\n// A server that starts again has an empty cache.\nMemoryCache Restart() =>\n    new MemoryCache(new MemoryCacheOptions());', newCache + '// Plays the database: it stays when the server restarts.\nvar shelf = new Dictionary<string, string>();\n'),
      why: {
        az: 'server sönüb yandı, sifariş itdi. (`Set` məlumatı açarla cache-ə yazır.) əsl məlumat database-də durur, cache isə onun nüsxəsidir. burada database-in yerinə `shelf` siyahısı durur. `??` “soldakı `null`-dırsa, sağdakını götür” deməkdir.',
        en: 'the server restarted, and the order was gone. (`Set` puts an entry into the cache under a key.) the real data lives in the database, and the cache only has a copy of it. here the dictionary `shelf` plays the database. `??` means “if the left side is `null`, take the right side”.',
      },
    },
  ],
  remember: {
    lines: [
      { az: 'cache nüsxədir: çox oxunan, az dəyişən məlumat üçün', en: 'a cache is a copy: for data that is read often and changes rarely' },
      { az: '`GetOrCreate(açar, funksiya)`: varsa verir, yoxdursa hazırlayıb saxlayır', en: '`GetOrCreate(key, function)`: gives it, or makes it and keeps it' },
      { az: 'ömür ver: absolute hədd qoyur, sliding hər sorğuda yenilənir', en: 'give it a lifetime: absolute sets a limit, sliding starts again with each request' },
      { az: 'məlumat dəyişəndə əvvəl yaz, sonra `Remove`', en: 'when data changes: save first, then `Remove`' },
      { az: 'bir neçə serverə ortaq, yəni distributed cache lazımdır', en: 'several servers need a shared, distributed cache' },
      { az: '`HybridCache`: iki pillə, üstəlik izdihama qarşı qoruma', en: '`HybridCache`: two levels, and protection against a stampede' },
      { az: 'cavab nədən və kimdən asılıdırsa, açarda olsun. şəxsi cavabı hamıya saxlama', en: 'whatever and whoever the answer depends on goes into the key. never share a personal answer' },
    ],
  },
  game: {
    kind: 'bug',
    task: { az: 'samo öz kartını açır, ekranda isə noxudun kartı çıxır. hansı sətir günahkardır?', en: 'samo opens his card, and the card of noxud appears. which line is to blame?' },
    example: cards('"card"', 'GET /menu -> 200 tea, cake\nGET /card/noxud -> 200 card of noxud\nGET /card/samo -> 200 card of noxud'),
    bugLine: 6,
    explanation: {
      az: 'açar hamı üçün eynidir, ona görə birinci gələnin kartı hamıya verilir. menyunun açarı isə düzdür: menyu hamı üçün birdir. (əsl proqramda qonağın adı ünvandan yox, girişdən gəlməlidir.)',
      en: 'the key is the same for everybody, so all get the card of whoever came first. the key of the menu is fine: there is one menu for all. (in a real program the name of the guest should come from a login and not from the address.)',
    },
    fixed: cards('"card:" + guest', 'GET /menu -> 200 tea, cake\nGET /card/noxud -> 200 card of noxud\nGET /card/samo -> 200 card of samo'),
  },
  quiz,
  kamran,
  links: [
    { title: 'Microsoft Learn: overview of caching in ASP.NET Core', url: 'https://learn.microsoft.com/en-us/aspnet/core/performance/caching/overview?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: cache in memory with IMemoryCache', url: 'https://learn.microsoft.com/en-us/aspnet/core/performance/caching/memory?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: distributed caching', url: 'https://learn.microsoft.com/en-us/aspnet/core/performance/caching/distributed?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: HybridCache', url: 'https://learn.microsoft.com/en-us/aspnet/core/performance/caching/hybrid?view=aspnetcore-10.0' },
    { title: 'Microsoft Learn: output caching', url: 'https://learn.microsoft.com/en-us/aspnet/core/performance/caching/output?view=aspnetcore-10.0' },
  ],
}
