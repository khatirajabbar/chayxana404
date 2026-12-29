import type { Example } from '../types'

// Real servers with guests who stay on the line: server-sent events, WebSocket and SignalR.
// The page shows a piece of the file. Folded around it are the guests: they wait until the server
// is open, do what `guests` says, and close the program, so that every example ends by itself.

type Settings = {
  // What the guests do. It may use `Http` and, with `signalR`, the class `Guest`.
  guests: string
  // Methods of the guests that stand on their own, so that the page can show them.
  guestMethods?: string
  // Program.cs: the services, the lines before app.Run(), and the classes after it.
  services?: string
  steps: string
  classes?: string
  // Helpers and routes that only this page needs. They stay folded.
  extraSteps?: string
  usings?: string
  signalR?: boolean
  // The piece of the file that the example is about.
  shown: string
}

const start = (port: number, { guests, guestMethods = '', usings = '', signalR }: Settings) => `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
${signalR ? '#:package Microsoft.AspNetCore.SignalR.Client@10.0.16\nusing Microsoft.AspNetCore.SignalR;\nusing Microsoft.AspNetCore.SignalR.Client;\n' : ''}${usings}
// For this page: a fixed address, no start messages,
// and guests who come when the server is ready.
Environment.SetEnvironmentVariable(
    "ASPNETCORE_URLS", "http://localhost:${port}");
Environment.SetEnvironmentVariable(
    "ASPNETCORE_ENVIRONMENT", "Production");
Environment.SetEnvironmentVariable(
    "Logging__LogLevel__Default", "None");
var Http = new HttpClient
{
    BaseAddress = new Uri("http://localhost:${port}")
};
_ = Visit();

async Task Visit()
{
    for (int tries = 1; !IsOpen(); tries++)
    {
        if (tries == 200)
        {
            Console.WriteLine("the server did not open");
            Environment.Exit(1);
        }
        await Task.Delay(50);
    }
    try { await Guests(); }
    catch (Exception problem) { Console.WriteLine(problem.Message); }
    Environment.Exit(0);
}

bool IsOpen()
{
    try
    {
        new System.Net.Sockets.TcpClient("localhost", ${port}).Close();
        return true;
    }
    catch { return false; }
}

async Task Guests()
{
${guests.split('\n').map((line) => (line ? '    ' + line : line)).join('\n')}
}${guestMethods && '\n\n' + guestMethods}

// ---- Program.cs ----

`

// A guest with a SignalR connection, who writes down every `Ready` message.
// Everybody() ends when all messages sent so far have arrived.
const guestClass = (port: number) => `

// ---- the guests of this page ----

class Guest
{
    private readonly string name;
    private readonly List<string> heard = new();
    private TaskCompletionSource last = new();
    public HubConnection Line { get; }

    public Guest(string name)
    {
        this.name = name;
        Line = new HubConnectionBuilder()
            .WithUrl("http://localhost:${port}/tea")
            .WithAutomaticReconnect()
            .Build();
        Line.On<string>("Ready", drink => heard.Add(drink));
        Line.On("Last", () => last.SetResult());
    }

    public static async Task Everybody(HttpClient http, params Guest[] guests)
    {
        await http.PostAsync("/last", null);
        foreach (var guest in guests)
        {
            await guest.last.Task.WaitAsync(TimeSpan.FromSeconds(20));
            guest.last = new TaskCompletionSource();
            string all = string.Join(", ", guest.heard);
            Console.WriteLine(guest.name + " heard: "
                + (all == "" ? "nothing" : all));
            guest.heard.Clear();
        }
    }
}`
const lastMessage = `

// For the guests of this page: a sign that all messages have arrived,
// and a way to cut every line like a bad network does.
var lines = new List<HttpContext>();
app.MapPost("/last", async (IHubContext<TeaHub> hub) =>
    await hub.Clients.All.SendAsync("Last"));
app.MapPost("/cut", () =>
{
    var old = lines.ToList();
    lines.Clear();
    old.ForEach(line => line.Abort());
});
app.Use(async (context, next) =>
{
    if (context.Request.Headers.Upgrade == "websocket") { lines.Add(context); }
    await next(context);
});`

export const realTimeHouse = (port: number) => (settings: Settings, prints: string): Example & { prints: string } => {
  const { services = '', steps, classes = '', extraSteps = '', signalR, shown } = settings
  const file = start(port, settings)
    + `var builder = WebApplication.CreateBuilder(args);\n${services}var app = builder.Build();\n\n${steps}${extraSteps}${signalR ? lastMessage : ''}\n\napp.Run();`
    + (classes && '\n\n' + classes) + (signalR ? guestClass(port) : '')
  const from = file.indexOf(shown)
  if (from < 0) throw new Error('This piece is not in the file:\n' + shown)
  return { language: 'csharp', before: file.slice(0, from), code: shown, after: file.slice(from + shown.length), prints }
}
