import { useLocale } from '../locale'
import { uiText } from '../uiText'
import './Stepper.css'

type StepperProps = {
  label: string
  value: number
  max: number
  onChange: (value: number) => void
}

// A number with a button for one less and one for one more. It never goes below 0.
export function Stepper({ label, value, max, onChange }: StepperProps) {
  const { locale } = useLocale()

  return (
    <div className="stepper" role="group" aria-label={label}>
      <button
        type="button"
        className="button"
        aria-label={`${label}: ${uiText.less[locale]}`}
        aria-disabled={value === 0}
        onClick={() => value > 0 && onChange(value - 1)}
      >
        −
      </button>
      <span className="stepper-value">
        <output>{value}</output> {label}
      </span>
      <button
        type="button"
        className="button"
        aria-label={`${label}: ${uiText.more[locale]}`}
        aria-disabled={value === max}
        onClick={() => value < max && onChange(value + 1)}
      >
        +
      </button>
    </div>
  )
}
