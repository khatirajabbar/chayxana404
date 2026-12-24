import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import { LocaleProvider } from '../locale'
import { ExampleCard } from './ExampleCard'

afterEach(cleanup)

const example = { language: 'css', before: '<style>\n', code: 'p { color: red; }', after: '\n</style>\n<p>tea</p>' } as const

test('the whole file becomes a page, and no script can run in it', () => {
  render(<ExampleCard example={{ ...example, showsPage: true }} />, { wrapper: LocaleProvider })
  const frame = screen.getByTitle('brauzer bunu göstərir')
  expect(frame.getAttribute('srcdoc')).toBe('<!DOCTYPE html>\n<base href="about:srcdoc">\n<style>\np { color: red; }\n</style>\n<p>tea</p>')
  expect(frame.getAttribute('sandbox')).not.toContain('allow-scripts')
})

test('without showsPage there is only the code', () => {
  render(<ExampleCard example={example} />, { wrapper: LocaleProvider })
  expect(screen.queryByTitle('brauzer bunu göstərir')).toBeNull()
})

test('a picture is written into the page itself', () => {
  const files = { 'tea.svg': '<svg />' }
  render(<ExampleCard example={{ language: 'html', code: '<img src="tea.svg">', files, showsPage: true }} />, { wrapper: LocaleProvider })
  expect(screen.getByTitle('brauzer bunu göstərir').getAttribute('srcdoc')).toContain('src="data:image/svg+xml,%3Csvg%20%2F%3E"')
})
