import { useState } from 'react'
import { Actor } from '../../cast/Actor'
import type { CharacterName } from '../../cast/mood'
import { sizes } from '../../cast/sizes'
import { Code } from '../../components/Code'
import '../../components/PartSection.css'
import { TextWithCode } from '../../components/TextWithCode'
import { useLocale } from '../../locale'
import type { LocalizedText } from '../types'
import './Worksheet.css'

// The part where the reader works on an own idea. A few questions, and the answers become the prompt for an AI tool.
// Nothing is saved or sent: the reader copies the text.

export type Sheet = {
  title: LocalizedText
  paragraphs: LocalizedText[]
  who: CharacterName
  says: LocalizedText
  // `ours` is what we would answer for the example project.
  questions: { label: LocalizedText; ours: LocalizedText }[]
  // {0} is the place of the first answer, {1} of the second, and so on.
  prompt: LocalizedText
  // How to check what the AI tool answers.
  checks: LocalizedText[]
}

const words = {
  sheet: { az: 'iş vərəqin', en: 'your worksheet' },
  ours: { az: 'bizdə', en: 'ours' },
  showOurs: { az: 'boş yerlərə bizim cavabları yaz', en: 'fill the gaps with our answers' },
  clear: { az: 'vərəqi təmizlə', en: 'clear the sheet' },
  prompt: { az: 'AI alətinə verəcəyin prompt', en: 'the prompt for your AI tool' },
  copy: { az: 'prompt-u köçür', en: 'copy the prompt' },
  copied: { az: 'köçürüldü', en: 'copied' },
  notCopied: { az: 'alınmadı, mətni özün seçib köçür', en: 'that did not work, select the text and copy it yourself' },
  notSaved: {
    az: 'bu vərəq heç yerdə saxlanmır və heç yerə göndərilmir. layihən üçün bir qovluq aç və cavablarını oradakı `PROJECT.md` faylına köçür.',
    en: 'this sheet is not saved and not sent anywhere. make a folder for your project and copy your answers into a file `PROJECT.md` in it.',
  },
  check: { az: 'AI cavab verəndən sonra yoxla', en: 'check the answer of the AI' },
} satisfies Record<string, LocalizedText>

export const worksheet = (sheet: Sheet) =>
  function WorksheetPart({ number }: { number: number }) {
    const { locale } = useLocale()
    const [answers, setAnswers] = useState(sheet.questions.map(() => ''))
    const [note, setNote] = useState<LocalizedText>()

    // An empty answer stays visible as a gap, like [who needs it?].
    const prompt = sheet.prompt[locale].replace(/\{(\d)\}/g, (_, index) =>
      answers[index].trim() || `[${sheet.questions[index].label[locale]}]`)

    function change(newAnswers: string[]) {
      setAnswers(newAnswers)
      setNote(undefined)
    }

    async function copy() {
      try {
        await navigator.clipboard.writeText(prompt)
        setNote(words.copied)
      } catch {
        setNote(words.notCopied)
      }
    }

    return (
      <section className="part wallpaper">
        <div className="part-wall">
          <div className="paper part-text">
            <h2>
              {number}. <TextWithCode text={sheet.title[locale]} />
            </h2>
            {sheet.paragraphs.map((paragraph) => (
              <p key={paragraph.en}>
                <TextWithCode text={paragraph[locale]} />
              </p>
            ))}
          </div>
          <div className="acting">
            <p className="acting-says">
              <TextWithCode text={sheet.says[locale]} />
            </p>
            <svg viewBox="0 0 540 250" aria-hidden="true">
              <Actor name={sheet.who} mood="happy" x={448} y={242} scale={230 / sizes[sheet.who].floor} />
            </svg>
          </div>
        </div>

        <div className="part-counter">
          <div className="paper worksheet">
            <h3>{words.sheet[locale]}</h3>
            {sheet.questions.map(({ label, ours }, index) => (
              <label key={label.en}>
                <span className="worksheet-question">{label[locale]}</span>
                <span className="worksheet-ours">
                  {words.ours[locale]}: {ours[locale]}
                </span>
                <textarea
                  rows={2}
                  value={answers[index]}
                  onChange={(event) => change(answers.map((old, place) => (place === index ? event.target.value : old)))}
                />
              </label>
            ))}
            <div className="worksheet-buttons">
              <button type="button" className="button" onClick={() => change(sheet.questions.map(({ ours }, index) => answers[index].trim() ? answers[index] : ours[locale]))}>
                {words.showOurs[locale]}
              </button>
              <button type="button" className="button" onClick={() => change(sheet.questions.map(() => ''))}>
                {words.clear[locale]}
              </button>
            </div>
            <p>
              <TextWithCode text={words.notSaved[locale]} />
            </p>
          </div>

          <div className="paper worksheet">
            <h3>{words.prompt[locale]}</h3>
            <Code code={prompt} />
            <div className="worksheet-buttons">
              <button type="button" className="button button-main" onClick={copy}>
                {words.copy[locale]}
              </button>
              <span role="status">{note?.[locale]}</span>
            </div>
            <h3>{words.check[locale]}</h3>
            <ul className="worksheet-checks">
              {sheet.checks.map((check) => (
                <li key={check.en}>
                  <label>
                    <input type="checkbox" />
                    <span>
                      <TextWithCode text={check[locale]} />
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    )
  }
