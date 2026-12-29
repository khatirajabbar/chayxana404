import { file, quietDotnet } from '../terminal'

// A small web project for the lesson about hosting. It is published for real in every example.
// The servers run on 4172 and 4173, and the text says 5000 and 5001 instead, so that nothing on this computer
// is in the way. A server that was started is stopped again, like with Ctrl+C.

const projectFile = `<Project Sdk="Microsoft.NET.Sdk.Web">
  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
  </PropertyGroup>
</Project>`

// Shown are only the lines that say where the server listens, in which environment and in which folder,
// and what the program prints itself.
const helpers = `LOG="$HOME/log.txt"
PIDS=
stop() {
  for pid in $PIDS; do pkill -P $pid; kill $pid; done 2> /dev/null
  PIDS=
  sleep 0.3
}
trap stop EXIT
start() {
  : > "$LOG"
  command dotnet "$@" > "$LOG" 2>&1 &
  PIDS="$PIDS $!"
  until grep -q 'root path\\|Unhandled' "$LOG"; do sleep 0.1; done
}
messages() { sed 's/^ *//' "$LOG" | grep '^tea\\|^[A-Z][a-z]*: \\|^Now\\|^Hosting\\|^Content'; }
dotnet() {
  case "$*" in
    publish*) command dotnet "$@" 2>&1 | grep '/$' | sed 's/^ *//' ;;
    run*) start "$@" --urls http://localhost:4172; stop; messages | sed 's/4172/5082/' ;;
    *--urls*) start "$1" --urls 'http://*:4172'; stop; messages | sed 's/4172/5000/' ;;
    *) start "$@" --urls http://localhost:4172; stop; messages | sed 's/4172/5000/' ;;
  esac
}
`

const launchSettings = `{
  "profiles": {
    "http": {
      "commandName": "Project",
      "applicationUrl": "http://localhost:5082",
      "environmentVariables": { "ASPNETCORE_ENVIRONMENT": "Development" }
    }
  }
}`

type Files = Record<string, string>

// Writes the project into the folder TeaHouse and goes there.
export const project = (program: string, files: Files = {}) =>
  quietDotnet + 'mkdir -p TeaHouse/Properties\ncd TeaHouse\n' + file('TeaHouse.csproj', projectFile) + file('Program.cs', program)
  + file('Properties/launchSettings.json', launchSettings)
  + Object.entries(files).map(([name, text]) => file(name, text)).join('') + helpers

// The project was published into the folder `out` that lies next to it, and we are in that folder.
export const published = (program: string, files: Files = {}) => project(program, files) + 'dotnet publish -o ../out\ncd ../out\n'

// The published program runs all the time. After `restartAfter` requests it is started again,
// and a second copy of it can listen on port 5001.
export const running = (setup: string, { restartAfter = 0, twoCopies = false } = {}) => `${setup}
serve() { start TeaHouse.dll --urls "http://localhost:$1"; }
serve 4172
${twoCopies ? 'serve 4173\n' : ''}N=0
curl() {
  if [ $N = ${restartAfter || -1} ]; then stop; serve 4172; fi
  N=$((N+1))
  command curl -s $(echo "$*" | sed 's/5000/4172/; s/5001/4173/'); echo
}
`
