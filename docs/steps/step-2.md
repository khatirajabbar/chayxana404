# Step 2: the C# mini engine

Build `src/engine`: a small interpreter for a tiny part of C# that records every step. Pure TypeScript. Never use `eval` or `Function`.

## Supports

- `int` and `bool` variables declared with a value, `true`, `false`
- `=` `+=` `-=` `*=` `/=` `%=`
- `+` `-` `*` `/` `%`, unary minus, parentheses
- `++` and `--` before and after a variable
- `==` `!=` `<` `>` `<=` `>=` `&&` `||` `!`
- `Console.WriteLine(expression);`
- `//` comments

## Must behave like real C#

- Correct precedence, operands evaluated left to right.
- `int` division cuts toward zero: `-7 / 2` is `-3`. `%` follows the left side: `-7 % 2` is `-1`.
- `int` is 32-bit and wraps on overflow.
- In `x += y`, the old `x` is read before `y` is evaluated.
- `&&` and `||` skip the right side when they can.
- `bool` prints as `True` and `False`.
- `a+++b` is read as `a++ + b`.
- Division by zero gives a clear error result, not a crash.
- Anything unsupported returns the line number and a friendly message. Never guess.

## The trace

Return the printed output and a list of steps. Each step has the line number, the exact part of the expression, the value it hands over, and all variables after it. `c += a++ + ++b` needs separate steps for reading `c`, `a++` handing over the old value, `++b` handing over the new value, the sum, and the assignment.

## Tests, written first

```csharp
// A prints 10, 26, 8, 3, 44
int a = 3;
int b = 7;
a = b;
a += 3;
int c = --a;
c += a++ + ++b;
Console.WriteLine(a);
Console.WriteLine(c);
Console.WriteLine(b);
Console.WriteLine(a++ - --b);
Console.WriteLine(a + b + c);
```

```csharp
// B prints 12, 22, 22
int m = 10;
int n = 11;
m += n;
n++;
m += 1;
int a = m - n;
a += n;
Console.WriteLine(n);
Console.WriteLine(a);
Console.WriteLine(m);
```

```csharp
// C prints 6, 15
int a = 5;
int b = ++a;
b += 10;
b--;
Console.WriteLine(a);
Console.WriteLine(b);
```

```csharp
// D prints 5
int a = 5;
a = a++;
Console.WriteLine(a);
```

```csharp
// E prints 10
int x = 5;
x += x++;
Console.WriteLine(x);
```

Also test every rule above. If `dotnet` is installed, run A to E in a real C# console project in a temporary folder and compare. If it isn't, say so.

**Done when:** all tests pass. Show me the results and what is not supported.
