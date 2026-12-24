import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import { LocaleProvider } from '../locale'
import { WholeFile } from './WholeFile'

afterEach(cleanup)

const show = (example: { before?: string; after?: string }) =>
  render(
    <LocaleProvider>
      <WholeFile example={{ language: 'csharp', code: 'db.SaveChanges();', ...example }} />
    </LocaleProvider>,
  )

test('the other lines of the file are folded below the code', () => {
  show({ before: 'using System;\n', after: '\nclass Drink { }' })
  const folded = screen.getByText('bütün fayl').closest('details')
  expect(folded?.open).toBe(false)
  expect(folded?.querySelector('pre')?.textContent).toBe('using System;db.SaveChanges();class Drink { }')
})

test('a short example has nothing to unfold', () => {
  show({})
  expect(screen.queryByText('bütün fayl')).toBeNull()
})
