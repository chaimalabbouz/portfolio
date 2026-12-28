// Section temporaire : sera remplacée par les vraies sections (About, Projects…).
import { usePreferences } from '../context/PreferencesContext'

export default function Section({ id, title }) {
  const { t } = usePreferences()
  return (
    <section id={id} className="section">
      <h2>{title}</h2>
      <p>{t.comingNext}</p>
    </section>
  )
}
