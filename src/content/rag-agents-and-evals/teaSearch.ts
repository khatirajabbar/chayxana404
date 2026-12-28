import { csharp } from '../ai-apps-with-dotnet/fakeModel'

// The C# that the lessons about searching by meaning share. Everything here runs without the internet:
// there is no embedding model, the page says so wherever a vector comes from us.

// Our small free way from a text to a vector: it counts words.
export const countMethod = `static double[] Count(
    string text, string[] words)
{
    var vector = new double[words.Length];
    foreach (string word in text.Split(' '))
    {
        int place = Array.IndexOf(words, word);
        if (place >= 0) { vector[place]++; }
    }
    return vector;
}`

export const cosineMethod = `static double Cosine(double[] a, double[] b)
{
    double dot = 0, lengthA = 0, lengthB = 0;
    for (int i = 0; i < a.Length; i++)
    {
        dot += a[i] * b[i];
        lengthA += a[i] * a[i];
        lengthB += b[i] * b[i];
    }
    return dot / Math.Sqrt(lengthA * lengthB);
}`

const small = (words: string) => `\n\n// ${words}\n`

export const withCount = (shown: string, prints: string) =>
  csharp(shown + small('Counts how often each of the words is in the text.') + countMethod, prints, shown)
export const withCosine = (shown: string, prints: string) =>
  csharp(shown + small('The cosine similarity of two vectors.') + cosineMethod, prints, shown)
export const withBoth = (shown: string, prints: string) =>
  csharp(shown + small('Counts how often each of the words is in the text.') + countMethod + small('The cosine similarity of two vectors.') + cosineMethod, prints, shown)
