import { Link, NavLink } from 'react-router'
import { useLocale, type Locale } from '../locale'
import { uiText } from '../uiText'
import './Header.css'

const locales: Locale[] = ['az', 'en']

export function Header() {
  const { locale, setLocale } = useLocale()

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="header-name">
          chayxana404
        </Link>

        {/* NavLink marks the current page with aria-current, and Header.css styles that. */}
        <nav className="header-links" aria-label={uiText.mainMenu[locale]}>
          <NavLink to="/" end>
            {uiText.teaHouse[locale]}
          </NavLink>
          <NavLink to="/room">{uiText.myRoom[locale]}</NavLink>
          <NavLink to="/gallery">{uiText.gallery[locale]}</NavLink>
          <NavLink to="/settings">{uiText.settings[locale]}</NavLink>
        </nav>

        <div className="header-locales" role="group" aria-label={uiText.siteLanguage[locale]}>
          {locales.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={option === locale}
              onClick={() => setLocale(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
