import type { Example } from '../types'

// The lines that every example of this topic needs, so they are the same in every lesson.
// The first part of "introduction to ORM" explains the package lines, the third one the context.

// An example with the output of a real run. `shown` is the piece of the file that the example is about,
// the page folds the rest under "the whole file".
export function csharp(file: string, prints: string, shown = file): Example & { prints: string } {
  const start = file.indexOf(shown)
  if (start < 0) throw new Error('This piece is not in the file:\n' + shown)
  return { language: 'csharp', before: file.slice(0, start), code: shown, after: file.slice(start + shown.length), prints }
}

export const packageLines = `#:package Microsoft.EntityFrameworkCore.Sqlite@10.0.16
#:property PublishAot=false
using Microsoft.EntityFrameworkCore;
`
const logUsing = 'using Microsoft.EntityFrameworkCore.Diagnostics;\n'

export const openDb = '\nusing var db = new TeaHouse();\n'

export const drinkClass = `
class Drink
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Price { get; set; }
}
`

const setLine = (set: string) => `    public DbSet<${set.split(' ')[0]}> ${set.split(' ')[1]} { get; set; }\n`

const startsClean = `
    public TeaHouse()
    {
        Database.OpenConnection();
        Database.EnsureCreated();
    }
`
const settings = (lines: string) => `
    protected override void OnConfiguring(
        DbContextOptionsBuilder options)
    {
${lines}
    }
`
const inMemory = '        options.UseSqlite("Data Source=:memory:");'
const logs = '\n        options.LogTo(Print, new[]\n            { RelationalEventId.CommandExecuted });'
const print = `
    // Two lines about the time, then the SQL.
    void Print(string log)
    {
        if (ShowSql)
        {
            var sql = log.Split('\\n').Skip(2)
                .Select(line => line.Trim());
            Console.WriteLine(string.Join("\\n", sql));
        }
    }
`

// A context that has never opened its database: enough to ask EF for SQL.
export const contextOnly = (...sets: string[]) =>
  `\nclass TeaHouse : DbContext\n{\n${sets.map(setLine).join('')}${settings(inMemory)}}`

// A context with a new, empty database. `sets` looks like 'Drink Drinks'.
export const context = (sets: string[], source = ':memory:') =>
  `\nclass TeaHouse : DbContext\n{\n${sets.map(setLine).join('')}${startsClean}${settings(inMemory.replace(':memory:', source))}}`

// A whole program: what happens, then the entities, then the context.
export const program = (steps: string, entities: string, sets: string[]) =>
  packageLines + openDb + steps + entities + context(sets)

// The same, but the program can print the SQL that EF sends.
export const programWithSql = (steps: string, entities: string, sets: string[]) =>
  packageLines + logUsing + openDb + steps + entities +
  `\nclass TeaHouse : DbContext\n{\n${sets.map(setLine).join('')}    public bool ShowSql;\n${startsClean}${settings(inMemory + logs)}${print}}`


// The method that turns the SQL log on, without the class around it.
export const logMethods = settings(inMemory + logs).slice(1, -1)

// A context that counts the queries it sends. Creating the tables counts too, so start with `db.Queries = 0;`.
export const programThatCounts = (steps: string, entities: string, sets: string[]) =>
  packageLines + logUsing + openDb + steps + entities +
  `\nclass TeaHouse : DbContext\n{\n${sets.map(setLine).join('')}    public int Queries;\n${startsClean}${settings(inMemory + logs.replace('Print,', '_ => Queries++,'))}}`
