import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, realpathSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import type { Example } from '../src/content/types'

// Runs the terminal commands of an example in a new, empty folder: /home/lale/tea-house.
// The git settings of this computer are not read and not changed.

// These notes in the shown code mean "do this in your editor". Here they really change the file.
const edits = (code: string) =>
  code
    .replace(/^# add "(.*)" to (\S+)$/gm, 'echo "$1" >> $2')
    .replace(/^# change "(.*)" to "(.*)" in (\S+)$/gm, "perl -pi -e 's/^\\Q$1\\E$/$2/' $3")
    .replace(/^# replace the conflict with "(.*)"$/gm, "perl -0pi -e 's/<<<<<<<.*>>>>>>> \\S+\\n/$1\\n/s' *.txt")

// A commit id is made from the content and the time. Here every commit is one minute after the
// last one, always from the same start, so the ids are the same every time.
const clock = `N=0
git() {
  case "$1" in commit|merge|pull) N=$((N+1));; esac
  T="@$((1767589200 + N * 60)) +0400"
  GIT_AUTHOR_DATE="$T" GIT_COMMITTER_DATE="$T" command git "$@"
}`

export function runTerminal({ code, setup = '' }: Example): string {
  const root = realpathSync(mkdtempSync(join(tmpdir(), 'chayxana-')))
  const home = join(root, 'lale')
  const folder = join(home, 'tea-house')
  mkdirSync(folder, { recursive: true })
  const env = {
    PATH: process.env.PATH, HOME: home, LANG: 'en_US.UTF-8', PAGER: 'cat', GIT_PAGER: 'cat', GIT_EDITOR: 'true',
    GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1',
  }
  // Only what the shown commands print counts, not what the setup prints.
  const script = `${clock}\n{\n:\n${edits(setup)}\n} > /dev/null 2>&1\n{\n:\n${edits(code)}\n} 2>&1\n`
  const { stdout } = spawnSync('/bin/sh', ['-c', script], { cwd: folder, env, encoding: 'utf8', timeout: 60_000 })
  return stdout.replaceAll(root, '/home')
}
