import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import { LocaleProvider } from '../locale'
import { ExampleCard } from './ExampleCard'

afterEach(cleanup)

const example = { language: 'css', before: '<style>\n', code: 'p { color: red; }', after: '\n</style>\n<p>tea</p>' } as const

test('the whole file becomes a page, and no script can run in it', () => {
  render(<ExampleCard example={{ ...example, showsPage: true }} />, { wrapper: LocaleProvider })
  const frame = screen.getByTitle('brauzer bunu göstərir')
  expect(frame.getAttribute('srcdoc')).toBe('<!DOCTYPE html>\n<style>\np { color: red; }\n</style>\n<p>tea</p>')
  expect(frame.getAttribute('sandbox')).not.toContain('allow-scripts')
})

test('without showsPage there is only the code', () => {
  render(<ExampleCard example={example} />, { wrapper: LocaleProvider })
  expect(screen.queryByTitle('brauzer bunu göstərir')).toBeNull()
})
