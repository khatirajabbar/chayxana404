import { AnswerForm } from '../components/AnswerForm'
import { Code } from '../components/Code'
import { PageTitle } from '../components/PageTitle'
import { runCode } from '../engine/runCode'
import { useLocale } from '../locale'
import { uiText } from '../uiText'

type ColdOpenProps = {
  code: string
  onAnswer: (answer: string[]) => void
}

// The first page of an episode: guess what the code prints, before any explanation.
export function ColdOpen({ code, onAnswer }: ColdOpenProps) {
  const { locale } = useLocale()

  return (
    <main className="episode">
      <PageTitle>{uiText.whatDoesItPrint[locale]}</PageTitle>
      <p>{uiText.justGuess[locale]}</p>
      <Code code={code} />
      <AnswerForm
        lineCount={runCode(code).output.length}
        buttonText={uiText.goToLesson[locale]}
        onAnswer={onAnswer}
      />
    </main>
  )
}
