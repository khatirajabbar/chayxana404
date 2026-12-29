import type { Example } from '../types'

// Real ASP.NET Core programs for this topic. The page shows a piece of the file, and folded around it are the
// visitors: they wait until the server is ready, send their requests, write down the answers and close the program.
//
// A request is one text. The first line has the method and the path, the next lines are headers or a JSON body:
//   'POST /drinks\n{"name":"mint"}'
// With a name in front of it, the visitors are told apart, and each of them keeps their own cookies, like a browser:
//   'lale: GET /orders'
// {token} in a header becomes the last access token that this visitor got.

type Settings = {
  development?: boolean
  // `using` lines and packages, and the classes below the program.
  usings?: string
  classes?: string
  // The piece of the file that the example is about. The rest is folded.
  shown?: string
  // Headers of the answer that are written down too, when they are there.
  headers?: string[]
  // Writes down JSON with one property per line.
  whole?: boolean
}

const start = (port: number, requests: string[], { development, usings = '' }: Settings) => `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
${usings}
// For this page: a fixed address, no start messages,
// and visitors who come when the server is ready.
Environment.SetEnvironmentVariable(
    "ASPNETCORE_URLS", "http://localhost:${port}");
Environment.SetEnvironmentVariable(
    "ASPNETCORE_ENVIRONMENT", "${development ? 'Development' : 'Production'}");
Environment.SetEnvironmentVariable(
    "Logging__LogLevel__Default", "None");
var visitors = new Dictionary<string, HttpClient>();
var tokens = new Dictionary<string, string>();
_ = Visit(${requests.map((one) => JSON.stringify(one)).join(',\n    ')});
`

const visit = (port: number, { headers = [], whole }: Settings) => `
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
    // Who asks? "lale: GET /orders", or nobody with a name.
    string[] lines = request.Split('\\n');
    string[] words = lines[0].Split(' ');
    string who = words[0].EndsWith(':') ? words[0] : "";
    if (who != "") words = words[1..];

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
            message.Headers.Add(header[0], header[1]
                .Replace("{token}", tokens.GetValueOrDefault(who)));
        }
    }

    // Every visitor has a client of their own, with their own cookies.
    if (!visitors.ContainsKey(who)) visitors[who] = new HttpClient(
        new HttpClientHandler { AllowAutoRedirect = false })
        { Timeout = TimeSpan.FromSeconds(10) };
    var response = await visitors[who].SendAsync(message);
    string text = await response.Content.ReadAsStringAsync();
    Console.WriteLine(request);
    Console.WriteLine("-> " + (int)response.StatusCode + " " + Tidy(text, who));
${headers.map((name) => `    if (response.Headers.TryGetValues("${name}", out var ${name.replaceAll('-', '').toLowerCase()}))
        Console.WriteLine("${name}: " + Short(${name.replaceAll('-', '').toLowerCase()}.First()));
`).join('')}}

// A long secret text is another one every time, so only its beginning.
string Short(string text) => System.Text.RegularExpressions.Regex
    .Replace(text, "(CfDJ8)[^;\\"]+|expires=[^;]+; ",
        found => found.Value.StartsWith("CfDJ8") ? "CfDJ8…" : "");

string Tidy(string text, string who)
{
    // Only the first line of a long answer.
    if (!text.StartsWith('{')) return text.Split('\\n')[0].Trim();
    // The property traceId is another one in every answer.
    var json = System.Text.Json.Nodes.JsonNode.Parse(text)!.AsObject();
    json.Remove("traceId");
    if (json["accessToken"] != null) tokens[who] = (string)json["accessToken"]!;
    return Short(json.ToJsonString(new()
    {
        WriteIndented = ${whole ? 'true' : 'false'},
        Encoder = System.Text.Encodings.Web
            .JavaScriptEncoder.UnsafeRelaxedJsonEscaping
    }));
}

// ---- Program.cs ----

`

export const apiOn = (port: number) =>
  (code: string, requests: string[], prints: string, settings: Settings = {}): Example & { prints: string } => {
    const { classes = '', shown = code } = settings
    const file = start(port, requests, settings) + visit(port, settings) + code + classes
    const from = file.indexOf(shown)
    if (from < 0) throw new Error('This piece is not in the file:\n' + shown)
    return { language: 'csharp', before: file.slice(0, from), code: shown, after: file.slice(from + shown.length), prints }
  }
