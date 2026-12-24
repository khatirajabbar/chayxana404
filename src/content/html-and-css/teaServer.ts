import type { Example } from '../types'

// Real answers from real servers, for the lessons about the web.

// A small web server in Node. It runs only while an example is checked, and stops right after it.
// `curl` here says nothing about the date, the connection, the length and the milliseconds, because they change.
// The server writes the last request into request.txt, without the line about the version of curl.
const start = (port: number, answers: string) => `cat > server-${port}.mjs <<'END'
import { writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
createServer(async (request, response) => {
  let body = ''
  for await (const piece of request) body += piece
  const { method, url, headers, rawHeaders } = request
  const lines = rawHeaders.flatMap((name, i) => (i % 2 ? [] : [name + ': ' + rawHeaders[i + 1]]))
  const shown = lines.filter((line) => !line.startsWith('User-Agent'))
  if (url !== '/ready') writeFileSync('request.txt', [method + ' ' + url + ' HTTP/1.1', ...shown, '', body].join('\\n') + '\\n')
  const send = (status, text, more = {}) => {
    response.writeHead(status, { 'Content-Type': 'text/plain', ...more })
    response.end(text + '\\n')
  }
  const { pathname: path, search: query } = new URL(url, 'http://localhost')
  try {
    if (path === '/ready') return send(200, 'ready')
${answers}
    send(404, 'not found')
  } catch {
    send(500, 'something broke in the kitchen')
  }
}).listen(${port})
END
node server-${port}.mjs & SERVERS="$SERVERS $!"
trap 'kill $SERVERS; wait' EXIT
until command curl -s http://localhost:${port}/ready; do sleep 0.1; done
curl() {
  command curl -sS "$@" 2>&1 | tr -d '\\r' |
    grep -v -i -E '^(date|connection|keep-alive|content-length|transfer-encoding):' | sed 's/ after [0-9]* ms//'
}
`

// It says what arrived.
export const echoServer = start(4041, `    if (path === '/') return send(200, '<h1>tea house 404</h1>')
    if (path.startsWith('/menu')) return send(200, 'path:  ' + path + (query && '\\nquery: ' + query))`)

export const teaServer = start(4042, `    const cookie = headers.cookie
    if (path === '/tea') return send(200, headers['accept-language'] === 'az' ? 'isti çay' : 'hot tea', { 'Content-Type': 'text/plain; charset=utf-8' })
    if (path === '/orders' && method === 'POST') return send(201, 'saved: ' + body)
    if (path === '/old-menu') return send(302, 'the menu has moved', { Location: '/menu' })
    if (path === '/coffee') return send(200, beans.toUpperCase())
    if (path === '/hello') return send(200, 'hello, sleepy guest', { 'Set-Cookie': 'guest=dolma' })
    if (path === '/again') return send(200, cookie ? 'one more tea for ' + cookie.split('=')[1] : 'one more what? who are you?')`)

export const cakeServer = start(4043, `    if (path === '/cake') return send(200, 'walnut cake')`)

export const terminal = (setup: string, code: string, prints: string) => ({ language: 'bash', setup, code, prints }) satisfies Example

// A small web server in C#, and a client that asks it. The page shows only the lines in the middle.
const build = `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var builder = WebApplication.CreateBuilder(args);
builder.Logging.ClearProviders();
var app = builder.Build();
app.Urls.Add("http://localhost:4044");

`
const ask = (requests: string[]) => `

// The server starts, and a client asks it.
app.Start();
var client = new HttpClient();
await Ask(${requests.map((one) => `"${one}"`).join(', ')});

async Task Ask(params string[] requests)
{
    foreach (string request in requests)
    {
        string[] words = request.Split(' ');
        var message = new HttpRequestMessage(
            new HttpMethod(words[0]), "http://localhost:4044" + words[1]);
        var response = await client.SendAsync(message);
        string text = await response.Content.ReadAsStringAsync();
        Console.WriteLine(request + " -> "
            + (int)response.StatusCode + " " + text);
    }
}
`
export const csharpServer = (code: string, requests: string[], prints: string) =>
  ({ language: 'csharp', before: build, code, after: ask(requests), prints }) satisfies Example

// The same C# server, but the client sends what a form sends: names and values in the body of a POST to /orders.
const sendForms = (bodies: string[]) => `

// The server starts, and a client sends it forms.
app.Start();
var client = new HttpClient();
await Send(${bodies.map((one) => `"${one}"`).join(', ')});

async Task Send(params string[] bodies)
{
    foreach (string body in bodies)
    {
        var form = new StringContent(
            body, null, "application/x-www-form-urlencoded");
        var response = await client.PostAsync(
            "http://localhost:4044/orders", form);
        string text = await response.Content.ReadAsStringAsync();
        Console.WriteLine(body + " -> "
            + (int)response.StatusCode + " " + text);
    }
}
`
export const csharpFormServer = (code: string, bodies: string[], prints: string) =>
  ({ language: 'csharp', before: build, code, after: sendForms(bodies), prints }) satisfies Example
