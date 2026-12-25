// This runs inside the small page of LivePage.tsx, before the code of the example.
// The page is closed: it can't touch our site, so it sends us messages.
{
  const files = FILES // LivePage.tsx puts the files of the example here
  const send = (message) => parent.postMessage(message, '*')

  // The same as in the real console: text as it is, objects and lists written out, a tag as HTML.
  const show = (value) => {
    if (value instanceof Element) return value.outerHTML
    if (value instanceof Error || typeof value !== 'object' || value === null) return String(value)
    const inside = (one) => (typeof one === 'string' ? `'${one}'` : show(one))
    if (Array.isArray(value)) return `[${value.map(inside).join(', ')}]`
    return `{${Object.entries(value).map(([name, one]) => `${name}: ${inside(one)}`).join(', ')}}`
  }

  send({ kind: 'start' })

  for (const name of ['log', 'warn', 'error']) {
    const original = console[name]
    console[name] = (...values) => {
      original.apply(console, values)
      send({ kind: 'line', text: values.map(show).join(' '), isError: name === 'error' })
    }
  }
  addEventListener('error', (event) => send({ kind: 'line', text: event.message, isError: true }))
  addEventListener('unhandledrejection', (event) =>
    send({ kind: 'line', text: 'Uncaught (in promise) ' + show(event.reason), isError: true }),
  )

  // There is no server here. fetch answers with a file of the example, or with 404, after a short wait.
  window.fetch = async (address) => {
    await new Promise((done) => setTimeout(done, 400))
    const name = String(address).replace(/^\.?\//, '')
    if (name.includes('://')) throw new TypeError('Failed to fetch')
    if (!Object.hasOwn(files, name)) return new Response('not found', { status: 404, statusText: 'Not Found' })
    const type = name.endsWith('.json') ? 'application/json' : 'text/plain'
    return new Response(files[name], { status: 200, statusText: 'OK', headers: { 'Content-Type': type } })
  }

  // The small page has no other pages around it: only links to a place on the same page work.
  const stopOtherLinks = (event) => {
    const link = event.target.closest('a')
    if (link && !link.getAttribute('href')?.startsWith('#')) event.preventDefault()
  }
  addEventListener('click', stopOtherLinks)
  addEventListener('auxclick', stopOtherLinks)
  // A form has no server to go to.
  addEventListener('submit', (event) => event.preventDefault())

  // Our site makes the frame as high as the page.
  new ResizeObserver(() => {
    send({ kind: 'size', height: document.documentElement.offsetHeight, title: document.title })
  }).observe(document.documentElement)

  // Whoever looks through the page should not find this script.
  document.currentScript.remove()
}
