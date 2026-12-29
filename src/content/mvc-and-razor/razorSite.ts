import type { Example } from '../types'

// Real MVC projects for this topic. A view is a file of its own, so one C# file is not enough here.
// Every example is a small program that makes the folder of a real project, builds it with `dotnet build`,
// starts the server, visits it like a browser, writes down the answers, and stops the server again.

// Files of a project: the path and what stands in it.
export type Files = Record<string, string>

type Settings = {
  development?: boolean
  // Writes only the status code and the first line of an answer.
  short?: boolean
  // Only this piece of the shown files stands on the page, and the rest of them is folded too.
  piece?: string
  // The visitor sends forms without the hidden token, like another site would.
  withoutToken?: boolean
}

// How a file stands in the example: its path after a line, and then its text.
const written = (files: Files) =>
  Object.entries(files).map(([path, text]) => `---- ${path}\n${text}`).join('\n\n')

const start = `#:property PublishAot=false
using System.Diagnostics;
using System.Text.RegularExpressions;

// This program makes a real MVC project. Every line with ---- and
// a path starts a new file, and what follows goes into that file.
string files = """
`

const end = (port: number, requests: string[], { development, short, withoutToken }: Settings) => `
""";

string folder = Path.Combine(
    Directory.GetCurrentDirectory(), "TeaHouse");
foreach (string part in files.Split("\\n---- ")[1..])
{
    string[] pathAndText = part.Split('\\n', 2);
    string path = Path.Combine(folder, pathAndText[0]);
    Directory.CreateDirectory(Path.GetDirectoryName(path)!);
    File.WriteAllText(path, pathAndText[1]);
}

// dotnet build: also turns the views into C# classes.
var build = Dotnet("build -v q");
string said = build.StandardOutput.ReadToEnd();
build.WaitForExit();
if (build.ExitCode != 0)
{
    var errors = Regex.Matches(said, @"error \\w+: .*?(?= \\[/)");
    Console.WriteLine(string.Join("\\n",
        errors.Select(error => error.Value).Distinct()));
    return;
}

// The server, on an address of its own.
string address = "http://localhost:${port}";
// An old server on this address would answer in its place.
try
{
    new System.Net.Sockets.TcpClient("localhost", ${port}).Close();
    Console.WriteLine("port ${port} is taken");
    return;
}
catch (System.Net.Sockets.SocketException) { }
var server = Dotnet("bin/Debug/net10.0/TeaHouse.dll");
_ = server.StandardOutput.ReadToEndAsync();

// The visitor: keeps cookies like a browser.
var visitor = new HttpClient(new HttpClientHandler
    { AllowAutoRedirect = false })
    { Timeout = TimeSpan.FromSeconds(10) };
string token = "";
try
{
    await WaitUntilOpen();
    string[] requests = [${requests.map((one) => JSON.stringify(one)).join(', ')}];
    foreach (string request in requests) await Visit(request);
}
finally { server.Kill(); }

Process Dotnet(string words)
{
    var info = new ProcessStartInfo("dotnet", words)
        { WorkingDirectory = folder, RedirectStandardOutput = true };
    info.Environment["ASPNETCORE_URLS"] = "http://localhost:${port}";
    info.Environment["ASPNETCORE_ENVIRONMENT"] = "${development ? 'Development' : 'Production'}";
    info.Environment["Logging__LogLevel__Default"] = "None";
    info.Environment["Logging__LogLevel__Microsoft"] = "None";
    return Process.Start(info)!;
}

async Task WaitUntilOpen()
{
    for (int tries = 1; tries <= 200; tries++)
    {
        try
        {
            using var door = new System.Net.Sockets.TcpClient();
            await door.ConnectAsync("localhost", ${port});
            return;
        }
        catch { await Task.Delay(50); }
    }
    throw new Exception("the server did not open");
}

async Task Visit(string request)
{
${withoutToken ? '' : `    // Whoever sends a form has opened it before, and got its token.
    if (request.StartsWith("POST") && token == "")
    {
        string form = await visitor.GetStringAsync(
            address + request.Split('\\n')[0][5..]);
        token = Token().Match(form).Value;
    }
`}    // "GET /menu", or "POST /menu/add" and the form on the next line.
    string[] lines = request.Split('\\n');
    string[] words = lines[0].Split(' ');
    var message = new HttpRequestMessage(
        new HttpMethod(words[0]), address + words[1]);
    if (lines.Length > 1)
    {
        message.Content = new StringContent(
            lines[1]${withoutToken ? '' : ' + "&__RequestVerificationToken=" + token'},
            System.Text.Encoding.UTF8,
            "application/x-www-form-urlencoded");
    }
    var response = await visitor.SendAsync(message);
    string text = await response.Content.ReadAsStringAsync();

    // The hidden token of a form is another one every time.
    var hidden = Token().Match(text);
    if (hidden.Success)
    {
        token = hidden.Value;
        text = text.Replace(token, token[..5] + "…");
    }
    // Without the empty lines, without the notes for the validation
    // script, and without the note about the form of a number.
    text = Regex.Replace(text, @"<input name=""__Invariant""[^>]*>", "");
    text = Regex.Replace(text, @" data-val[\\w-]*=""[^""]*""", "");
    var rows = text.Split('\\n')
        .Select(row => row.TrimEnd()).Where(row => row != "");
    if (response.Headers.Location != null)
    {
        rows = ["Location: " + response.Headers.Location];
    }
    Console.WriteLine(request);
    Console.WriteLine("-> " + (int)response.StatusCode
        + "${short ? ' " + rows.FirstOrDefault()' : '" + string.Concat(rows.Select(row => "\\n" + row))'});
}

Regex Token() => new Regex(
    @"(?<=RequestVerificationToken.*value="")[^""]+");
`

export const projectFile = `<Project Sdk="Microsoft.NET.Sdk.Web">
  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>
</Project>`

// `shown` are the files that the example is about. The other files of the project stand above them, folded.
export const mvcSiteOn = (port: number) =>
  (shown: Files, others: Files, requests: string[], prints: string, settings: Settings = {}): Example & { prints: string } => {
    const before = start + '\n' + written({ 'TeaHouse.csproj': projectFile, ...others }) + '\n\n'
    const file = before + written(shown) + end(port, requests, settings)
    const { piece = written(shown) } = settings
    const from = file.indexOf(piece, before.length)
    if (from < 0) throw new Error('This piece is not in the files:\n' + piece)
    return { language: 'csharp', before: file.slice(0, from), code: piece, after: file.slice(from + piece.length), prints }
  }
