// One line of code in a game. The spaces at its start become padding, so a long line that goes on in
// the next row keeps its indentation.
export function CodeLine({ line }: { line: string }) {
  const code = line.trimStart()
  return <code style={{ paddingLeft: `${line.length - code.length + 0.5}ch` }}>{code}</code>
}
