import type { Example } from '../types'

// Real ASP.NET Core programs for this topic. The page shows the whole Program.cs with its `app.Run()`.
// Folded around it are the guests: they wait until the server is ready, send their requests,
// write down what they get, and close the program, so that every example ends by itself.

// What the guests write down:
// answers: GET /tea -> 200 hot tea
// types:   the same, with the Content-Type of the answer
// steps:   first the request, then what the server prints by itself, then the answer
// quiet:   only the request, and what the server prints by itself
// together: all requests leave at the same moment, and the answers stand in the order in which they came
type Notes = 'answers' | 'types' | 'steps' | 'quiet' | 'together'
type Settings = {
  notes?: Notes
  development?: boolean
  // Lets the messages of this program through, like `app.Logger.LogInformation(…)`.
  logs?: boolean
  // Lines before and after the shown code: `using` lines, files that the program needs, and classes.
  usings?: string
  files?: string
  classes?: string
  // The piece of the code that the example is about. The rest is folded.
  shown?: string
}

const start = (port: number, requests: string[], { development, logs, usings = '', files = '' }: Settings) => `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
${usings}
// For this page: a fixed address, no start messages,
// and guests who come when the server is ready.
Environment.SetEnvironmentVariable(
    "ASPNETCORE_URLS", "http://localhost:${port}");
Environment.SetEnvironmentVariable(
    "ASPNETCORE_ENVIRONMENT", "${development ? 'Development' : 'Production'}");
Environment.SetEnvironmentVariable(
    "Logging__LogLevel__Default", "None");
${logs ? 'Environment.SetEnvironmentVariable(\n    "Logging__LogLevel__example", "Information");\n' : ''}${files}_ = Visit(${requests.map((one) => JSON.stringify(one)).join(', ')});
`

const print: Record<Notes, string> = {
  answers: '        Console.WriteLine(request + " -> " + answer);\n',
  types: '        Console.WriteLine(request + " -> " + answer);\n',
  steps: '        Console.WriteLine("-> " + answer);\n',
  quiet: '        await Task.Delay(200);\n',
  together: '        Console.WriteLine(request + " -> " + answer);\n',
}

const visit = (port: number, notes: Notes) => `
async Task Visit(params string[] requests)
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
${notes === 'together' ? '    await Task.WhenAll(requests.Select(Ask));' : `    foreach (string request in requests)
    {
        await Ask(request);
    }`}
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

async Task Ask(string request)
{
    try
    {
        var client = new HttpClient(
            new HttpClientHandler { AllowAutoRedirect = false })
            { Timeout = TimeSpan.FromSeconds(10) };
        string[] words = request.Split(' ');
        var message = new HttpRequestMessage(
            new HttpMethod(words[0]), "http://localhost:${port}" + words[1]);
${notes === 'steps' || notes === 'quiet' ? '        Console.WriteLine(request);\n' : ''}        var response = await client.SendAsync(message);
        string text = await response.Content.ReadAsStringAsync();
        // Only the first line of a long answer, and the new address of a redirect.
        text = text.Split('\\n')[0].Trim();
        if (response.Headers.Location != null)
        {
            text = "Location: " + response.Headers.Location;
        }
        string answer = (int)response.StatusCode + " "${notes === 'types' ? '\n            + response.Content.Headers.ContentType?.MediaType + " "' : ''} + text;
${print[notes]}    }
    catch (Exception problem) { Console.WriteLine(problem.Message); }
}

// ---- Program.cs ----

`

export const serverOn = (port: number) =>
  (code: string, requests: string[], prints: string, settings: Settings = {}): Example & { prints: string } => {
    const { notes = 'answers', classes = '', shown = code } = settings
    const file = start(port, requests, settings) + visit(port, notes) + code + classes
    const from = file.indexOf(shown)
    if (from < 0) throw new Error('This piece is not in the file:\n' + shown)
    return { language: 'csharp', before: file.slice(0, from), code: shown, after: file.slice(from + shown.length), prints }
  }

// A whole Program.cs. `services` stands before Build(), `steps` after it.
export const program = (steps: string, services = '') =>
  `var builder = WebApplication.CreateBuilder(args);\n${services}var app = builder.Build();\n\n${steps}\n\napp.Run();`


// ---- guests with letters: requests that also have headers or a JSON body ----

// A request of more than one line looks like HTTP itself: 'POST /orders\n{"drink":"tea"}' or 'GET /tea\nX-Table: 4'.
// `whole` writes down a JSON answer with one property per line. The property `traceId` is left out of it,
// because it is another one in every run.
type LetterSettings = Omit<Settings, 'notes'> & { notes?: 'answers' | 'steps'; whole?: boolean }

const visitWithLetters = (port: number, notes: 'answers' | 'steps', whole: boolean) => `
async Task Visit(params string[] requests)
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
    foreach (string request in requests)
    {
        try { await Ask(request); }
        catch (Exception problem) { Console.WriteLine(problem.Message); }
    }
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

async Task Ask(string request)
{
    // The first line is the method and the path, then headers or a body in JSON.
    string[] lines = request.Split('\\n');
    string[] words = lines[0].Split(' ');
    var message = new HttpRequestMessage(
        new HttpMethod(words[0]), "http://localhost:${port}" + words[1]);
    foreach (string line in lines.Skip(1))
    {
        if (line[0] is '{' or '[')
        {
            message.Content = new StringContent(line,
                System.Text.Encoding.UTF8, "application/json");
        }
        else
        {
            string[] header = line.Split(": ");
            message.Headers.Add(header[0], header[1]);
        }
    }
${notes === 'steps' ? '    Console.WriteLine(request);\n' : ''}    var client = new HttpClient { Timeout = TimeSpan.FromSeconds(10) };
    var response = await client.SendAsync(message);
    string text = await response.Content.ReadAsStringAsync();
${whole ? `    // JSON with one property per line, without the traceId, which is always another one.
    if (text.StartsWith('{'))
    {
        var json = System.Text.Json.Nodes.JsonNode.Parse(text)!;
        json.AsObject().Remove("traceId");
        text = json.ToJsonString(new()
        {
            WriteIndented = true,
            Encoder = System.Text.Encodings.Web
                .JavaScriptEncoder.UnsafeRelaxedJsonEscaping
        });
    }
` : `    // Only the first line of a long answer.
    text = text.Split('\\n')[0].Trim();
`}    string answer = "-> " + (int)response.StatusCode + " " + text;
${notes === 'steps' ? '    Console.WriteLine(answer);' : `    Console.WriteLine(
        request + (lines.Length > 1 ? "\\n" : " ") + answer);`}
}

// ---- Program.cs ----

`

export const serverForLetters = (port: number) =>
  (code: string, requests: string[], prints: string, settings: LetterSettings = {}): Example & { prints: string } => {
    const { notes = 'answers', whole = false, classes = '', shown = code } = settings
    const file = start(port, requests, settings) + visitWithLetters(port, notes, whole) + code + classes
    const from = file.indexOf(shown)
    if (from < 0) throw new Error('This piece is not in the file:\n' + shown)
    return { language: 'csharp', before: file.slice(0, from), code: shown, after: file.slice(from + shown.length), prints }
  }
