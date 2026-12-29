import type { Example, LocalizedText } from '../types'

// Two real programs for the lesson about CORS: a shop with a page, and an API on another port.
// What they do together can only be seen in a browser. So these examples are not run by
// `npm run check:examples`: we opened the page in Chrome and copied what the two of them wrote:
//   api>     what the API prints in its terminal, for every request
//   chrome>  what stands in the console of Chrome, messages of the browser and of the page
// The folded text holds all files, so that a learner can run them too.

const terminalAndConsole: LocalizedText = {
  az: 'API-nin terminalı və Chrome-un konsolu',
  en: 'the terminal of the API and the console of Chrome',
}

const shop = `---- shop/Program.cs, start it with: dotnet run
#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var app = WebApplication.CreateBuilder(args).Build();
app.MapGet("/", () => Results.Content(
    File.ReadAllText("index.html"), "text/html"));
app.MapGet("/drinks", () => new[] { "cake" });
app.Run("http://localhost:4110");

`

const start = (usings: string) => `---- api/Program.cs, start it with: dotnet run
#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
${usings}
Environment.SetEnvironmentVariable(
    "Logging__LogLevel__Default", "None");
var builder = WebApplication.CreateBuilder(args);
`

const terminal = `
// Writes every request into the terminal.
app.Use(async (context, next) =>
{
    await next();
    Console.WriteLine("api> " + context.Request.Method + " "
        + context.Request.Path + " -> " + context.Response.StatusCode);
});
`

export type Api = { services: string; endpoints: string; usings?: string; classes?: string }

export const apiFile = ({ services, endpoints, usings = '', classes = '' }: Api) =>
  start(usings) + services + '\n\nvar app = builder.Build();\n' + terminal + '\n' + endpoints + '\n\napp.Run("http://localhost:4111");\n' + classes

// The page asks with this function, so that a blocked answer does not stop the script.
export const ask = `async function ask(url, options) {
  try {
    const response = await fetch(url, options)
    console.log(response.status, await response.text())
  } catch (error) {
    console.log(error.message)
  }
}`

const pageFile = (script: string) => `
---- shop/index.html
<!DOCTYPE html>
<title>404 tea house</title>
<link rel="icon" href="data:,">
<script type="module">
${ask}

${script}
</script>
`

// `shown` is the piece of these files that the example is about.
export const inChrome = (api: Api, script: string, shown: string, prints: string): Example & { prints: string } => {
  const files = shop + apiFile(api) + pageFile(script)
  const from = files.indexOf(shown)
  if (from < 0) throw new Error('This piece is not in the files:\n' + shown)
  return {
    language: 'text', before: files.slice(0, from), code: shown, after: files.slice(from + shown.length),
    prints, outputTitle: terminalAndConsole,
  }
}
