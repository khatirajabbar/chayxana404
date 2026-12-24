import { useState } from 'react'
import { Actor } from '../../../cast/Actor'
import { Stepper } from '../../../components/Stepper'
import { TextWithCode } from '../../../components/TextWithCode'
import '../../../components/ExampleCard.css'
import { XRay } from '../../../components/XRay'
import { runCode } from '../../../engine/runCode'
import { useLocale } from '../../../locale'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { Window } from '../../../scenery/Window'
import { uiText } from '../../../uiText'
import { SugarCubes } from './SugarCubes'
import { arithmetic as text } from './text'
import './ArithmeticPart.css'

function makeCode(sugar: number, glasses: number): string {
  return `int sugar = ${sugar};
int glasses = ${glasses};
Console.WriteLine(sugar / glasses);
Console.WriteLine(sugar % glasses);`
}

// Part 1: change the sugar and the glasses, and watch what / and % give.
export function ArithmeticPart({ number }: { number: number }) {
  const { locale } = useLocale()
  const [sugar, setSugar] = useState(11)
  const [glasses, setGlasses] = useState(4)
  const [showSteps, setShowSteps] = useState(false)

  const code = makeCode(sugar, glasses)
  // The engine runs the code. With 0 glasses it stops with an error, just like C#.
  const { output, error } = runCode(code)
  const [perGlass, left] = error ? [0, 0] : output.map(Number)

  const glassPlaces = Array.from({ length: glasses }, (_, index) => 36 + index * 64)
  const mood = left > 0 ? 'happy' : 'shocked'
  let speech = left > 0 ? text.someLeft : text.nothingLeft
  if (error) speech = text.noGlasses

  return (
    <section className="part wallpaper">
      <div className="part-wall">
        <div className="paper part-text">
          <h2>
            {number}. {text.title[locale]}
          </h2>
          {text.paragraphs.map((paragraph) => (
            <p key={paragraph.en}>
              <TextWithCode text={paragraph[locale]} />
            </p>
          ))}
        </div>

        <div className="sugar-scene">
          <p className="sugar-speech">{speech[locale]}</p>
          <svg viewBox="0 0 520 336" aria-hidden="true">
            <Window x={112} y={0} width={130} height={154} />
            <Actor name="noxud" x={430} y={330} scale={1.15} mood={mood} />
            {glassPlaces.map((x) => (
              <TeaGlass key={x} x={x} y={332} scale={1.2} />
            ))}
            <SugarCubes
              total={sugar}
              glasses={glassPlaces}
              perGlass={perGlass}
              y={330}
              glassHeight={62}
              pileX={error ? 160 : 423}
            />
          </svg>
        </div>
      </div>

      <div className="part-counter">
        <div className="sugar-controls">
          <p className="sugar-try">{text.tryIt[locale]}</p>
          <Stepper label={text.sugar[locale]} value={sugar} max={12} onChange={setSugar} />
          <Stepper label={text.glasses[locale]} value={glasses} max={5} onChange={setGlasses} />
          {/* The same thing twice: in the tea house, and in C#. */}
          <p className="sugar-plate sugar-divide">
            {text.perGlass[locale]}
            <code>sugar / glasses</code>
            <strong>{error ? '–' : perGlass}</strong>
          </p>
          <p className="sugar-plate sugar-rest">
            {text.left[locale]}
            <code>sugar % glasses</code>
            <strong>{error ? '–' : left}</strong>
          </p>
        </div>

        <div className="paper sugar-code">
          <pre>
            <code>
              int sugar = <b>{sugar}</b>;{'\n'}
              int glasses = <b>{glasses}</b>;{'\n'}
              Console.WriteLine(<mark className="sugar-divide">sugar / glasses</mark>);{'\n'}
              Console.WriteLine(<mark className="sugar-rest">sugar % glasses</mark>);
            </code>
          </pre>
          <div className="receipt" aria-live="polite">
            <p>{error ? uiText.stopped[locale] : uiText.printed[locale]}</p>
            {error ? (
              <p className="receipt-error">
                <code>DivideByZeroException</code>
                {error.message[locale]}
              </p>
            ) : (
              <pre>{output.join('\n')}</pre>
            )}
          </div>
          <button
            type="button"
            className="button"
            aria-expanded={showSteps}
            onClick={() => setShowSteps(!showSteps)}
          >
            {showSteps ? uiText.hideSteps[locale] : uiText.stepByStep[locale]}
          </button>
        </div>

        {showSteps && (
          <div className="paper part-xray">
            {/* New numbers start the x-ray from the beginning. */}
            <XRay key={code} code={code} />
          </div>
        )}
      </div>
    </section>
  )
}
