import type { Example, LocalizedText } from '../types'
import { packageLines } from '../entity-framework-core/teaHouse'

// `Doorman`, the example project of this whole topic: the menu, the tables and the bookings of the tea house 404.
// Every lesson uses these names and numbers.

// Text that is the same in both languages, like a piece of code.
export const same = (text: string): LocalizedText => ({ az: text, en: text })

// A text file of the project: a plan, a list, a sketch.
export const paper = (code: string): Example => ({ language: 'text', code })

// An example with the output of a real run. `shown` is the piece of the file that the example is about,
// the page folds the rest under "the whole file".
export function csharp(file: string, prints: string, shown = file): Example & { prints: string } {
  const start = file.indexOf(shown)
  if (start < 0) throw new Error('This piece is not in the file:\n' + shown)
  return { language: 'csharp', before: file.slice(0, start), code: shown, after: file.slice(start + shown.length), prints }
}

// ---- the entities ----

export const menuItemClass = `class MenuItem
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Price { get; set; }
    public string Note { get; set; } = "";
}
`
export const teaTableClass = `class TeaTable
{
    public int Id { get; set; }
    public int Seats { get; set; }
}
`
export const bookingClass = `class Booking
{
    public int Id { get; set; }
    public string GuestName { get; set; } = "";
    public DateOnly Day { get; set; }
    public int Hour { get; set; }
    public int People { get; set; }
    public int TableId { get; set; }
    public TeaTable? Table { get; set; }
}
`

// ---- the context ----

export const oneBookingRule = `        model.Entity<Booking>()
            .HasIndex(booking => new
                { booking.TableId, booking.Day, booking.Hour })
            .IsUnique();
`
const context = (rules: string) => `
class DoormanDb : DbContext
{
    public DbSet<MenuItem> MenuItems { get; set; }
    public DbSet<TeaTable> Tables { get; set; }
    public DbSet<Booking> Bookings { get; set; }

    // A new database in memory, only for this example.
    public DoormanDb()
    {
        Database.OpenConnection();
        Database.EnsureCreated();
    }
    protected override void OnConfiguring(
        DbContextOptionsBuilder options) =>
        options.UseSqlite("Data Source=:memory:");
${rules && `
    protected override void OnModelCreating(
        ModelBuilder model)
    {
${rules}    }
`}}
`

// ---- the first rows ----

export const menuRows = `db.MenuItems.AddRange(
    new MenuItem { Name = "black tea", Price = 2,
        Note = "strong, with lemon" },
    new MenuItem { Name = "mint tea", Price = 3,
        Note = "no caffeine" },
    new MenuItem { Name = "saffron tea", Price = 4,
        Note = "sweet, with honey" },
    new MenuItem { Name = "apple cake", Price = 5,
        Note = "walnuts inside" },
    new MenuItem { Name = "pakhlava", Price = 4,
        Note = "walnuts and honey" },
    new MenuItem { Name = "quince jam", Price = 2,
        Note = "no nuts" });
`
export const tableRows = `db.Tables.AddRange(
    new TeaTable { Id = 1, Seats = 2 },
    new TeaTable { Id = 2, Seats = 2 },
    new TeaTable { Id = 3, Seats = 4 },
    new TeaTable { Id = 4, Seats = 6 });
`

// A whole program with the database of the project. The page shows `steps`, the rest is folded.
type Database = { rules?: string; shown?: string }

export const withDatabase = (steps: string, prints: string, { rules = oneBookingRule, shown = steps }: Database = {}) =>
  csharp(
    `${packageLines}\nusing var db = new DoormanDb();\n${menuRows}${tableRows}db.SaveChanges();\n\n${steps}\n\n` +
      `${menuItemClass}${teaTableClass}${bookingClass}${context(rules)}`,
    prints,
    shown,
  )
