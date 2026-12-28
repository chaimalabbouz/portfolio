import { useState } from 'react'
import { usePreferences } from '../context/PreferencesContext'
import ProjectMedia from './ProjectMedia'
import { experienceMediaIds } from '../data/projectMedia'
import { GithubIcon } from './Icons'
import './Experience.css'

function CompanyLogo({ src, name }) {
  const { t } = usePreferences()
  const [failed, setFailed] = useState(false)

  return (
    <div className="xp__logo">
      {failed ? (
        <span>{name.slice(0, 2)}</span>
      ) : (
        <img
          src={src}
          alt={`${t.logo} – ${name}`}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}

export default function Experience() {
  const { content: { experiences }, t } = usePreferences()

  return (
    <section id="experience" className="section experience">
      <h2>{t.experience}</h2>

      <ol className="timeline">
        {experiences.map((xp) => (
          <li key={xp.company} className="xp">

            <div className="xp__when">
              <span className="xp__period">{xp.period}</span>
              <span className="xp__where">
                {xp.company}, {xp.location}
              </span>
            </div>

            <div className="xp__rail" aria-hidden="true" />

            <article className="xp__card">

              <header className="xp__head">
                <CompanyLogo src={xp.logo} name={xp.company} />
                <div>
                  <h3>{xp.project}</h3>
                  <p className="xp__role">{xp.role}</p>
                </div>
              </header>

              <p className="xp__summary">{xp.summary}</p>

              <ul className="xp__bullets">
                {xp.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              {xp.metrics?.length > 0 && (
                <ul className="xp__metrics">
                  {xp.metrics.map((m) => (
                    <li key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </li>
                  ))}
                </ul>
              )}

              {xp.stack?.length > 0 && (
                <ul className="xp__stack">
                  {xp.stack.map((t) => (
                    <li key={t} className="chip">
                      <span className="chip__dot" />
                      {t}
                    </li>
                  ))}
                </ul>
              )}

              <div className="xp__links">
                <ProjectMedia
                  projectId={experienceMediaIds[xp.company]}
                  title={xp.project}
                  showDemo
                />

                {xp.github && (
                  <a
                    className="xp__github"
                    href={xp.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubIcon size={17} />
                    GitHub
                  </a>
                )}
              </div>

            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}