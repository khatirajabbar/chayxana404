import { execFile } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, test } from 'vitest'
import { loadLesson, writtenIds } from '../src/content/loadLesson'
import type { Example, Language } from '../src/content/types'
import { runTerminal } from './runTerminal'

// Runs every example whose output is typed in a lesson, and compares it with what really comes out.
// npm run check:examples                      all lessons
// LESSON=linq npm run check:examples          one lesson, or a few with commas between them
// An example that was right once is not run again until its code changes.

const memoryFile = join(import.meta.dirname, '../node_modules/.cache/examples.json')
const memory: string[] = existsSync(memoryFile) ? JSON.parse(readFileSync(memoryFile, 'utf8')) : []
const postgres = 'chayxana404-postgres'
const wanted = process.env.LESSON?.split(',') ?? writtenIds

type Result = { stdout: string; stderr: string; failed: boolean }

function run(program: string, args: string[], input = '', folder?: string): Promise<Result> {
  // Points and not commas in numbers, and error messages in English, on every computer.
  const env = {
    ...process.env, DOTNET_SYSTEM_GLOBALIZATION_INVARIANT: '1', DOTNET_CLI_UI_LANGUAGE: 'en', DOTNET_NOLOGO: '1',
  }
  return new Promise((resolve) => {
    const child = execFile(program, args, { env, cwd: folder, timeout: 60_000 }, (error, stdout, stderr) =>
      resolve({ stdout, stderr, failed: error !== null }),
    )
    child.stdin?.end(input)
  })
}

async function runCSharp({ before = '', code, after = '' }: Example): Promise<string> {
  // In a folder of its own, so that files it makes stay out of the project.
  const folder = mkdtempSync(join(tmpdir(), 'chayxana-'))
  const file = join(folder, 'example.cs')
  writeFileSync(file, before + code + after)
  const { stdout: everything, stderr, failed } = await run('dotnet', ['run', file], '', folder)
  // `dotnet run` also prints the warnings and notes of the compiler. They are not part of the output.
  const stdout = everything.replace(/^(.*: )?(warning|info) [A-Z]+\d+: .*\n/gm, '')
  // A compile error: only its number and its message, without the path of the file.
  const compileErrors = (stdout + stderr).match(/error CS\d+: .*?(?= \[\/|$)/gm)
  if (failed && compileErrors) return [...new Set(compileErrors)].join('\n')
  // An exception: what was printed before it, and the first line of the message.
  const exception = stderr.match(/^Unhandled exception\..*$/m)
  return exception ? stdout + exception[0] : stdout
}

async function runSql({ code, setup = '' }: Example): Promise<string> {
  await run('docker', ['run', '-d', '--rm', '--name', postgres, '-e', 'POSTGRES_HOST_AUTH_METHOD=trust', 'postgres:16-alpine'])
  for (let attempt = 0; attempt < 60; attempt++) {
    if (!(await run('docker', ['exec', postgres, 'pg_isready', '-h', 'localhost', '-U', 'postgres'])).failed) break
    await new Promise((done) => setTimeout(done, 500))
  }
  const schema = 's' + createHash('md5').update(setup + code).digest('hex')
  const input = `drop schema if exists ${schema} cascade; create schema ${schema}; set search_path to ${schema};\n${setup}\n${code}\n`
  const args = ['exec', '-i', postgres, 'psql', '-h', 'localhost', '-U', 'postgres', '-q', '--pset', 'footer=off']
  const { stdout, stderr } = await run('docker', [...args], input)
  const errors = stderr.split('\n').filter((line) => /^(ERROR|DETAIL):/.test(line))
  return [stdout.trimEnd(), ...errors].filter(Boolean).join('\n')
}

async function runJavaScript({ before = '', code, after = '', setup = '' }: Example): Promise<string> {
  const { stdout, stderr } = await run('node', ['--input-type=module', '-'], setup + '\n' + before + code + after)
  const error = stderr.match(/^\w*Error: .*$/m)
  return error ? stdout + error[0] : stdout
}

const runners: Partial<Record<Language, (example: Example) => Promise<string>>> = {
  csharp: runCSharp, sql: runSql, javascript: runJavaScript, bash: async (example) => runTerminal(example),
}

const tidy = (text: string) => text.split('\n').map((line) => line.trimEnd()).join('\n').trim()

// Finds every example, wherever it is inside the lesson.
function findExamples(value: unknown): Example[] {
  if (typeof value !== 'object' || value === null) return []
  const isExample = 'language' in value && 'code' in value
  return isExample ? [value as unknown as Example] : Object.values(value).flatMap(findExamples)
}

for (const lessonId of wanted) {
  test.concurrent(lessonId, { timeout: 900_000 }, async () => {
    for (const example of findExamples(await loadLesson(lessonId))) {
      if (example.prints === undefined || example.prints === 'engine') continue
      const runExample = runners[example.language]
      if (!runExample) continue
      // Without a setup, the output of a command depends on the computer, like `dotnet --version`.
      if (example.language === 'bash' && example.setup === undefined) continue
      const key = createHash('md5').update(JSON.stringify(example)).digest('hex')
      if (memory.includes(key)) continue

      expect(tidy(await runExample(example)), example.code).toBe(tidy(example.prints))
      memory.push(key)
      mkdirSync(join(memoryFile, '..'), { recursive: true })
      writeFileSync(memoryFile, JSON.stringify(memory))
    }
  })
}
