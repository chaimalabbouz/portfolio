import { createContext, useContext, useEffect, useState } from 'react'
import * as profileContent from '../data/profile.js'
import { domains, projects } from '../data/projects.js'
import { frContent } from '../data/fr.js'
import { ui } from '../data/ui.js'

const PreferencesContext = createContext(null)
const enContent = { ...profileContent, domains, projects }

function storedChoice(key, allowed, fallback) {
  try {
    const value = localStorage.getItem(key)
    return allowed.includes(value) ? value : fallback
  } catch {
    return fallback
  }
}

export function PreferencesProvider({ children }) {
  const [theme, setTheme] = useState(() => storedChoice('portfolio-theme', ['dark', 'light'], 'dark'))
  const [language, setLanguage] = useState(() => storedChoice('portfolio-language', ['en', 'fr'], 'en'))

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#faf6fc' : '#140b22')
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* storage unavailable */ }
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = language
    document.title = ui[language].documentTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui[language].description)
    try { localStorage.setItem('portfolio-language', language) } catch { /* storage unavailable */ }
  }, [language])

  return (
    <PreferencesContext.Provider value={{
      theme, language,
      toggleTheme: () => setTheme(value => value === 'dark' ? 'light' : 'dark'),
      toggleLanguage: () => setLanguage(value => value === 'en' ? 'fr' : 'en'),
      content: language === 'fr' ? frContent : enContent,
      t: ui[language],
    }}>
      {children}
    </PreferencesContext.Provider>
  )
}

export function usePreferences() {
  const preferences = useContext(PreferencesContext)
  if (!preferences) throw new Error('usePreferences must be used inside PreferencesProvider')
  return preferences
}
