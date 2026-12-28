import type { Example } from '../types'

// Real terminal commands for the lesson about a new project. Every example works in a new, empty folder.
// `dotnet new` takes random ports. Here it always writes the two that came out when we tried it first.
// The servers themselves run on 4062, and the text says 5082 or 5000 again, so that nothing on this computer
// is in the way. A server that was started is stopped again, like with Ctrl+C.
const start = `export DOTNET_NOLOGO=1 DOTNET_CLI_UI_LANGUAGE=en DOTNET_CLI_TELEMETRY_OPTOUT=1
export DOTNET_GENERATE_ASPNET_CERTIFICATE=false DOTNET_CLI_WORKLOAD_UPDATE_NOTIFY_DISABLE=1
export DOTNET_WATCH_SUPPRESS_LAUNCH_BROWSER=1 DOTNET_USE_POLLING_FILE_WATCHER=1
LOG="$HOME/log.txt"; URL=http://localhost:4062; PORT=5082
stop() {
  pkill -f "$PWD/bin/Debug"; pkill -9 -f "dotnet-watch.dll run --urls $URL"; sleep 1
}
serve() {
  touch "$LOG"
  command dotnet "$@" --urls $URL > "$LOG" 2>&1 &
  until grep -q 'root path\\|Failed to bind' "$LOG"; do sleep 0.2; done
}
# Only what the messages say, without "info: Microsoft.Hosting.Lifetime[0]" above each of them.
messages() { grep '^      [A-Z]' "$LOG" | grep -v 'shutting down' | sed "s/4062/$PORT/; s/^ *//"; }
dotnet() {
  case "$*" in
    new*) command dotnet "$@" --kestrelHttpPort 5082 --kestrelHttpsPort 7106 2>/dev/null | head -1 ;;
    run*) case "$*" in *no-launch*) PORT=5000 ;; esac
      serve "$@"; stop; messages ;;
  esac
}
curl() {
  case "$1" in -i) shift; set -- -i ;; *) set -- ;; esac
  command curl -s "$@" "$URL/" | tr -d '\\r' | grep -v -E '^(Date|Transfer-Encoding):'; echo
}
`
const project = start + 'dotnet new web -o TeaHouse\ncd TeaHouse\ntrap stop EXIT\n'

// A change in the editor, and the time that a saved file needs to arrive.
const edit = (from: string, to: string) => `sed 's/${from}/${to}/' Program.cs > ../new.cs; cat ../new.cs > Program.cs`
const change = edit('Hello World!', 'hot tea')
const editBeforeSecondCurl = `N=0
curl() {
  N=$((N+1))
  if [ $N = 2 ]; then sleep 1; ${change}; sleep 5; fi
  command curl -s $URL/; echo
}
`

const example = (setup: string) => (code: string, prints: string) =>
  ({ language: 'bash', setup, code, prints }) satisfies Example

export const inEmptyFolder = example(start)
export const inProject = example(project)
export const besideProject = example(project + 'cd ..\ndotnet() { command dotnet "$@"; }\n')
// The server already runs in another terminal.
export const whileRunning = example(project + 'serve run\n')
export const changedWhileRunning = example(project + 'serve run\n' + editBeforeSecondCurl)
export const changedWhileWatching = example(project + 'serve watch run\n' + editBeforeSecondCurl)
// The second start of the same project: the first lines of the long error.
export const startedTwice = example(
  project + `serve run
dotnet() {
  command dotnet "$@" --urls $URL 2>&1 | grep -m1 -o 'Failed to bind.*' | sed "s/4062/$PORT/"
}
`)
// What `dotnet watch` says about a changed file. Its other messages are the same as those of `dotnet run`.
export const watching = example(
  project + `dotnet() {
  serve watch run; sleep 1; ${change}; sleep 4; stop
  grep 'reload enabled\\|Program.cs\\|succeeded.$' "$LOG" | sed 's/ For a list.*//'
}
`)
// The folder is also a Git repository, and the project was built once.
export const inRepository = example(project + 'git init -q\ncommand dotnet build\ndotnet() { command dotnet "$@"; }\n')
// The error of curl without the milliseconds.
export const wrongDoor = example(
  project + "serve run\ncurl() { command curl -sS \"$@\" 2>&1 | sed 's/ after [0-9]* ms//'; }\n",
)
