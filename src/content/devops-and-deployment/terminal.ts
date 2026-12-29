import type { Example } from '../types'

// Real terminal commands for this topic. Every example works in a new, empty folder.
// `setup` is what happened before, and the page doesn't show it.
export const terminal = (setup: string, code: string, prints: string) =>
  ({ language: 'bash', setup, code, prints }) satisfies Example

// Writes a file of an example.
export const file = (name: string, text: string) => `cat > ${name} <<'END'\n${text}\nEND\n`

export const quietDotnet = `export DOTNET_NOLOGO=1 DOTNET_CLI_UI_LANGUAGE=en DOTNET_CLI_TELEMETRY_OPTOUT=1
export DOTNET_GENERATE_ASPNET_CERTIFICATE=false DOTNET_CLI_WORKLOAD_UPDATE_NOTIFY_DISABLE=1
`
