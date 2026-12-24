import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, test } from 'vitest'
import { runCode } from '../../../engine/runCode'
import { LocaleProvider } from '../../../locale'
import { ArithmeticPart } from './ArithmeticPart'
import { lesson } from './lesson'
import { arithmetic, shots } from './text'

afterEach(cleanup)

const print = (expression: string) => runCode(`Console.WriteLine(${expression});`).output[0]

describe('what the text says is what the engine says', () => {
  const text = (locale: 'az' | 'en') =>
    arithmetic.paragraphs.map((paragraph) => paragraph[locale]).join(' ')

  test('11 / 4 and 11 % 4', () => {
    expect(text('az')).toContain(`\`11 / 4\` nəticəsi 2.75 yox, ${print('11 / 4')} olur`)
    expect(text('en')).toContain(`\`11 / 4\` is ${print('11 / 4')}, not 2.75`)
    expect(text('az')).toContain(`\`11 % 4\` nəticəsi ${print('11 % 4')} olur`)
    expect(text('en')).toContain(`\`11 % 4\` is ${print('11 % 4')}`)
  })

  test('lalə asks for exactly the cubes that are left', () => {
    const question = shots.find((shot) => shot.text?.az.includes('hanı'))!.text!
    expect(question.az).toContain(`qalan ${print('11 % 4')} qənd`)
    expect(question.en).toContain(`other ${print('11 % 4')}`)
  })
})

describe('sharing out the sugar', () => {
  const showPart = () => render(<ArithmeticPart number={1} />, { wrapper: LocaleProvider })
  const press = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
  const receipt = () => document.querySelector('.receipt')!.textContent

  test('new numbers change the code and what it prints', () => {
    showPart()
    expect(receipt()).toContain('2\n3')
    press('stəkan: azalt')
    expect(document.querySelector('.sugar-code pre')!.textContent).toContain('int glasses = 3;')
    expect(receipt()).toContain('3\n2')
  })

  test('0 glasses stop the program, just like in C#', () => {
    showPart()
    for (let i = 0; i < 4; i++) press('stəkan: azalt')
    expect(receipt()).toContain('DivideByZeroException')
    // It can't go below 0.
    press('stəkan: azalt')
    expect(document.querySelector('.sugar-code pre')!.textContent).toContain('int glasses = 0;')
  })

  test('the x-ray only opens when you ask for it', () => {
    showPart()
    expect(document.querySelector('.xray')).toBeNull()
    press('addım-addım göstər')
    expect(document.querySelector('.xray')).not.toBeNull()
  })
})

// Answers that are typed by hand in the text. Each row: code, the value, and a text that says it.
const everything = JSON.stringify(lesson)
test.each([
  ['10 / 4', '2', '2, because both sides are `int`'],
  ['11 % 4', '3', '`11 % 4` is 3'],
  ['14 / 4', '3', '`14 / 4` is 3'],
  ['14 % 4', '2', 'comes from `%`: 2'],
  ['2 + 3 * 4', '14', '14, because `*` is calculated before `+`'],
  ['2 + 3 * 4', '14', 'then 2 is added: 14'],
  ['(2 + 3) * 4', '20', '`5 * 4`, so 20'],
  ['9 - 3 - 2', '4', '`6 - 2`, so 4'],
])('%s is %s, and the text says so', (expression, value, text) => {
  expect(print(expression)).toBe(value)
  expect(everything).toContain(text)
})

test('a = a++ leaves a at 5', () => {
  expect(runCode('int a = 5; a = a++; Console.WriteLine(a);').output).toEqual(['5'])
  expect(everything).toContain('puts that 5 back into `a`')
})
