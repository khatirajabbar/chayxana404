import type { Episode } from '../types'

// Text between backticks is shown as code.
export const operators: Episode = {
  id: 'operators',
  language: 'csharp',
  title: { az: 'operatorlar', en: 'operators' },

  coldOpenCode: `int a = 5;
int b = ++a;
b += 10;
b--;
Console.WriteLine(a);
Console.WriteLine(b);`,

  lessonCards: [
    {
      id: 'arithmetic',
      title: { az: 'hesab əməlləri', en: 'arithmetic' },
      text: {
        az: '`+`, `-` və `*` məktəbdən tanışdır. `/` isə bir az tərsdir: iki `int` bölünəndə cavab da `int` olur, nöqtədən sonrası atılır. ona görə `10 / 4` nəticəsi 2.5 yox, 2 olur. artıq qalanı `%` verir. `10.0 / 4` yazsan, 2.5 alarsan, çünki `10.0` artıq `int` deyil.',
        en: "`+`, `-` and `*` work like in school. `/` is a bit stubborn: two `int` values give an `int`, so everything after the point is dropped. that's why `10 / 4` is 2, not 2.5. `%` gives what is left over. `10.0 / 4` would be 2.5.",
      },
      code: `int a = 17;
int b = 5;
int c = a / b;
int d = a % b;
Console.WriteLine(c);
Console.WriteLine(d);`,
    },
    {
      id: 'assignment',
      title: { az: 'dəyər vermək', en: 'assignment' },
      text: {
        az: '`=` “bərabərdir” demək deyil. o deyir: sağdakını hesabla, soldakı dəyişənə qoy. `x += 3` isə `x = x + 3` yazmağın qısa yoludur: köhnə dəyəri götür, üstünə 3 gəl, yerinə qoy. `-=`, `*=`, `/=` və `%=` də eyni qaydada işləyir.',
        en: '`=` does not mean “equal”. it says: work out the right side and put it into the variable on the left. `x += 3` is short for `x = x + 3`: take the old value, add 3, put it back. `-=`, `*=`, `/=` and `%=` work the same way.',
      },
      code: `int x = 5;
x += 3;
x *= 2;
x -= 1;
Console.WriteLine(x);`,
    },
    {
      id: 'increment',
      title: { az: '++ və --', en: '++ and --' },
      text: {
        az: 'burada iki ayrı iş görülür: dəyişən dəyişir, bir də kənara dəyər verilir. `a++` da, `++a` da `a` dəyişənini 1 artırır. fərq verdikləri dəyərdədir: `a++` köhnəsini verir, `++a` təzəsini. `--` də belədir, sadəcə artırmır, azaldır.',
        en: 'two separate things happen here: the variable changes, and a value is handed over. `a++` and `++a` both make `a` bigger by 1. the difference is the value they hand over: `a++` gives the old one, `++a` gives the new one. `--` does the same, but goes down.',
      },
      code: `int a = 5;
int b = a++;
int c = ++a;
Console.WriteLine(a);
Console.WriteLine(b);
Console.WriteLine(c);`,
    },
    {
      id: 'comparison',
      title: { az: 'müqayisə', en: 'comparison' },
      text: {
        az: 'tək `=` dəyər qoyur, qoşa `==` isə soruşur: bunlar eynidir? cavab həmişə `bool` olur: ya `true`, ya `false`. `!=`, `<`, `>`, `<=` və `>=` də belə suallardır. bir xırdalıq da var: kodda `true` yazırsan, amma ekrana böyük hərflə `True` çıxır.',
        en: 'one `=` puts a value in, two `==` ask a question: are these the same? the answer is always a `bool`: `true` or `false`. `!=`, `<`, `>`, `<=` and `>=` are questions too. one small thing: you write `true` in code, but it gets printed as `True`.',
      },
      code: `int x = 3;
Console.WriteLine(x == 5);
x = 5;
Console.WriteLine(x == 5);
Console.WriteLine(x < 5);`,
    },
    {
      id: 'logical',
      title: { az: 'və, və ya, yox', en: 'and, or, not' },
      text: {
        az: '`&&` hər iki tərəfin `true` olmasını istəyir, `||` üçün biri bəsdir, `!` cavabı tərsinə çevirir. C# əvvəlcə sola baxır. cavab artıq bəllidirsə, sağ tərəfə heç əl vurmur. ona görə aşağıdakı birinci `b++` işləmir, ikincisi isə işləyir.',
        en: "`&&` wants both sides to be `true`, `||` is happy with one, and `!` flips the answer. C# looks at the left side first. if that already settles it, the right side is never touched. that's why the first `b++` below doesn't run, but the second one does.",
      },
      code: `int a = 2;
int b = 7;
bool c = a > 5 && b++ < 9;
Console.WriteLine(b);
bool d = a > 5 || b++ < 9;
Console.WriteLine(b);
Console.WriteLine(!d);`,
    },
    {
      id: 'precedence',
      title: { az: 'əvvəl nə hesablanır', en: 'what happens first' },
      text: {
        az: 'C# sadəcə soldan sağa hesablamır. növbə belədir: `*` `/` `%`, sonra `+` `-`, sonra müqayisələr, sonra `&&`, lap axırda `||`. mötərizə isə hamısını qabaqlayır. növbəni xatırlamırsan? mötərizə qoy. kodu oxuyana da asan olar, sənə də.',
        en: "C# doesn't simply go from left to right. the order is: `*` `/` `%`, then `+` `-`, then comparisons, then `&&`, and `||` at the very end. parentheses jump ahead of all of them. can't remember the order? use parentheses. it's easier to read too, also for you.",
      },
      code: `int a = 2 + 3 * 4;
int b = (2 + 3) * 4;
bool c = a > b || a == 14;
Console.WriteLine(a);
Console.WriteLine(b);
Console.WriteLine(c);`,
    },
  ],

  // Step 6 fills these in.
  oralQuestions: [],
  quizQuestions: [],
}
