import { Link } from 'react-router'
import { PageTitle } from '../components/PageTitle'
import { XRay } from '../components/XRay'
import { runCode } from '../engine/runCode'
import { useLocale } from '../locale'
import { uiText } from '../uiText'

type ColdOpenAgainProps = {
  code: string
  firstAnswer: string[]
  onBack: () => void
}

// After the lesson: the first question again, with the first answer next to the correct one.
export function ColdOpenAgain({ code, firstAnswer, onBack }: ColdOpenAgainProps) {
  const { locale } = useLocale()
  const { output } = runCode(code)

  return (
    <main className="episode">
      <PageTitle>{uiText.sameQuestion[locale]}</PageTitle>
      <p>{uiText.compareAnswers[locale]}</p>
      <table className="episode-answers">
        <thead>
          <tr>
            <th scope="col">{uiText.yourFirstAnswer[locale]}</th>
            <th scope="col">{uiText.whatCSharpPrints[locale]}</th>
          </tr>
        </thead>
        <tbody>
          {output.map((line, index) => (
            <tr key={index}>
              <td>{firstAnswer[index]}</td>
              <td>{line}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <XRay code={code} />
      <div className="episode-buttons">
        <button type="button" className="button" onClick={onBack}>
          {uiText.back[locale]}
        </button>
        <Link to="/" className="button button-main">
          {uiText.backToEpisodes[locale]}
        </Link>
      </div>
    </main>
  )
}
