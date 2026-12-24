import type { Example } from '../types'

// The lines that the examples of this topic share. No example sends anything over the internet:
// the official packages run for real, but a small class in the same file answers instead of the model.

// An example with the output of a real run. `shown` is the piece of the file that the example is about,
// the page folds the rest under "the whole file".
export function csharp(file: string, prints: string, shown = file): Example & { prints: string } {
  return { ...piece(file, shown), prints }
}

// Code that would need a key and the internet. It compiles, but nobody ran it, so it has no output.
export function piece(file: string, shown: string): Example {
  const start = file.indexOf(shown)
  if (start < 0) throw new Error('This piece is not in the file:\n' + shown)
  return { language: 'csharp', before: file.slice(0, start), code: shown, after: file.slice(start + shown.length) }
}

export const claudePackage = `#:package Anthropic@13.25.0
#:property PublishAot=false
using Anthropic;
using Anthropic.Exceptions;
using Anthropic.Models.Messages;
`

export const question = `
var question = new MessageCreateParams
{
    Model = Model.ClaudeOpus5_6,
    MaxTokens = 1024,
    Messages = [new UserMessageParam
        { Content = "how much is tea?" }],
};
`

// The answer of the fake server, in the shape of the official documentation.
export const answerJson = `
// The shape of an answer, from the official documentation, shortened. We wrote the values.
static string Answer(string stop, string blocks) => $$"""
    {
      "id": "msg_1", "type": "message", "role": "assistant",
      "model": "claude-opus-5-6",
      "content": [{{blocks}}],
      "stop_reason": "{{stop}}", "stop_sequence": null,
      "usage": { "input_tokens": 12, "output_tokens": 9 }
    }
    """;
`

// It gets the request instead of the internet, and it counts the requests.
export const fakeServer = `
class FakeServer(params (int Status, string Json)[] answers)
    : HttpMessageHandler
{
    public int Count;

    protected override Task<HttpResponseMessage> SendAsync(
        HttpRequestMessage request, CancellationToken token)
    {
        // After the last answer it repeats that one.
        var answer = answers[
            Math.Min(Count, answers.Length - 1)];
        Count++;
        return Task.FromResult(new HttpResponseMessage
        {
            StatusCode =
                (System.Net.HttpStatusCode)answer.Status,
            Content = new StringContent(answer.Json),
        });
    }

    public AnthropicClient Client() => new()
    {
        ApiKey = "not a real key",
        HttpClient = new HttpClient(this),
    };
}
`

export const chatPackage = `#:package Microsoft.Extensions.AI@11.1.0
#:property PublishAot=false
using Microsoft.Extensions.AI;
`

// ---- streaming: the answer comes in pieces ----

// It hands out the pieces that we wrote, one after the other. With `log` it says when it makes one.
export const streamModel = (log = false) => `

// No real model: it hands out the pieces that we wrote.
class FakeModel(params string[] pieces) : IChatClient
{
    public async IAsyncEnumerable<ChatResponseUpdate>
        GetStreamingResponseAsync(
            IEnumerable<ChatMessage> messages,
            ChatOptions? options = null,
            [EnumeratorCancellation]
            CancellationToken token = default)
    {
        foreach (string piece in pieces)
        {
            await Task.Yield();
            token.ThrowIfCancellationRequested();
${log ? '            Console.WriteLine($"model: {piece}");\n' : ''}            yield return new(ChatRole.Assistant, piece);
        }
    }

    // The whole answer is all the pieces together.
    public Task<ChatResponse> GetResponseAsync(
        IEnumerable<ChatMessage> messages,
        ChatOptions? options = null,
        CancellationToken token = default)
        => GetStreamingResponseAsync(messages, options, token)
            .ToChatResponseAsync(token);

    public object? GetService(Type type, object? key = null) => null;
    public void Dispose() { }
}
`

// The events of the Claude API, in the shape of the official documentation. We wrote the values.
export const streamServer = `

// The events, from the official documentation. We wrote the values.
static class Event
{
    public const string Start = """
        {"type":"message_start","message":{"id":"msg_1","type":"message","role":"assistant","content":[],"model":"claude-opus-5-6","stop_reason":null,"stop_sequence":null,"usage":{"input_tokens":12,"output_tokens":1}}}
        """;
    public const string Open = """
        {"type":"content_block_start","index":0,"content_block":{"type":"text","text":""}}
        """;
    public static string Text(string piece) => $$$"""
        {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"{{{piece}}}"}}
        """;
    public const string Close = """
        {"type":"content_block_stop","index":0}
        """;
    public static string End(string stop) => $$$"""
        {"type":"message_delta","delta":{"stop_reason":"{{{stop}}}","stop_sequence":null},"usage":{"output_tokens":9}}
        """;
    public const string Last = """
        {"type":"message_stop"}
        """;
    public const string Overloaded = """
        {"type":"error","error":{"type":"overloaded_error","message":"Overloaded"}}
        """;
}

// It gets the request instead of the internet, and it sends these events back.
class FakeServer(params string[] events) : HttpMessageHandler
{
    public int Count;

    protected override Task<HttpResponseMessage> SendAsync(
        HttpRequestMessage request, CancellationToken token)
    {
        Count++;
        string body = "";
        foreach (string data in events)
        {
            string name = JsonDocument.Parse(data).RootElement
                .GetProperty("type").GetString()!;
            body += $"event: {name}\\ndata: {data}\\n\\n";
        }
        return Task.FromResult(new HttpResponseMessage
        {
            Content = new StringContent(
                body, null, "text/event-stream"),
        });
    }

    public AnthropicClient Client() => new()
    {
        ApiKey = "not a real key",
        HttpClient = new HttpClient(this),
    };
}
`

// ---- multimodal: a small picture that the program draws itself ----

// Every letter of a row is one square of the picture: # is dark, everything else is paper.
export const pngMaker = `

// Draws a real PNG file. Every sign is a square of 40 x 40 pixels: # is dark.
static byte[] Png(string[] rows, string note = "")
{
    int width = rows[0].Length * 40;
    int height = rows.Length * 40;
    var pixels = new MemoryStream();
    for (int y = 0; y < height; y++)
    {
        pixels.WriteByte(0);
        for (int x = 0; x < width; x++)
        {
            bool dark = rows[y / 40][x / 40] == '#';
            pixels.WriteByte(dark ? (byte)40 : (byte)255);
        }
    }
    var packed = new MemoryStream();
    using (var zip = new ZLibStream(packed, CompressionLevel.Optimal, true))
    {
        zip.Write(pixels.ToArray());
    }

    var file = new MemoryStream();
    file.Write([137, 80, 78, 71, 13, 10, 26, 10]);
    Chunk(file, "IHDR", [.. Four(width), .. Four(height), 8, 0, 0, 0, 0]);
    if (note != "")
    {
        Chunk(file, "tEXt", Encoding.Latin1.GetBytes("Comment\\0" + note));
    }
    Chunk(file, "IDAT", packed.ToArray());
    Chunk(file, "IEND", []);
    return file.ToArray();
}

static void Chunk(Stream file, string name, byte[] data)
{
    byte[] body = [.. Encoding.ASCII.GetBytes(name), .. data];
    uint check = 0xFFFFFFFF;
    foreach (byte one in body)
    {
        check ^= one;
        for (int bit = 0; bit < 8; bit++)
        {
            check = (check & 1) == 1 ? (check >> 1) ^ 0xEDB88320 : check >> 1;
        }
    }
    file.Write([.. Four(data.Length), .. body, .. Four((int)~check)]);
}

static byte[] Four(int number) =>
    [(byte)(number >> 24), (byte)(number >> 16), (byte)(number >> 8), (byte)number];
`

// ---- MCP: the client starts the same file a second time, as the server ----

export const mcpPackages = `#:package ModelContextProtocol@2.5.0
#:package Microsoft.Extensions.Hosting@11.0.1
#:property PublishAot=false
using System.ComponentModel;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using ModelContextProtocol;
using ModelContextProtocol.Client;
using ModelContextProtocol.Protocol;
using ModelContextProtocol.Server;
`

export const mcpServer = `var builder = Host
    .CreateApplicationBuilder();
builder.Logging.ClearProviders();
builder.Services
    .AddMcpServer()
    .WithStdioServerTransport()
    .WithTools<TeaTools>();
await builder.Build().RunAsync();`

// One file, two programs: started with the word "server" it is the server, otherwise the client.
export const mcpStart = `
if (args.Contains("server"))
{
${mcpServer.replace(/^/gm, '    ')}
    return;
}

// The client starts this same file again, as the server.
var transport = new StdioClientTransport(new()
{
    Name = "tea house",
    Command = Environment.ProcessPath!,
    Arguments = ["server"],
});
await using var client =
    await McpClient.CreateAsync(transport);

`
