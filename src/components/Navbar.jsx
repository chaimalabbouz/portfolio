import { Languages, Moon, Sun } from 'lucide-react'
import { GithubIcon } from './Icons'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { sections as baseSections } from '../data/profile'
import { usePreferences } from '../context/PreferencesContext'
import './Navbar.css'

const ids = baseSections.map(s => s.id)

export default function Navbar() {
  const { theme, language, toggleTheme, toggleLanguage, content: { profile, sections }, t } = usePreferences()
  const active = useScrollSpy(ids)
  const themeLabel = theme === 'dark' ? t.lightMode : t.darkMode

  const goTo = (id) => (e) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="nav">
      <div className="nav__inner">
        <a href="#home" className="nav__logo" onClick={goTo('home')}>
          <span className="nav__dot" />
          {profile.handle}
          <span className="nav__tld">.ai</span>
        </a>

        <nav className="nav__links" aria-label={t.mainNav}>
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={goTo(id)}
              className={active === id ? 'is-active' : ''}
              aria-current={active === id ? 'true' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button type="button" className="icon-btn nav__theme" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
            {theme === 'dark' ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          </button>
          <button type="button" className="icon-btn nav__language" onClick={toggleLanguage} aria-label={t.switchLanguage} title={t.switchLanguage}>
            <Languages size={17} aria-hidden="true" />
            <span>{language === 'en' ? 'FR' : 'EN'}</span>
          </button>
          <a className="icon-btn nav__github" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GithubIcon />
          </a>
        </div>
      </div>
    </header>
  )
}
