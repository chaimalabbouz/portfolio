
import { useState } from 'react'
import { GithubIcon } from './Icons'
import { usePreferences } from '../context/PreferencesContext'
import ProjectMedia from './ProjectMedia'
import './Projects.css'

function Card({ project }) {
  const { content: { domains } } = usePreferences()
  const d = domains.find((domain) => domain.id === project.domain)

  return (
    <article className="proj" style={{ '--c': d.color }}>
      <div className="proj__top">
        <span className="proj__domain">{d.label}</span>
        <span className="proj__context">{project.context}</span>
      </div>

      <h3>{project.title}</h3>
      <p className="proj__desc">{project.description}</p>

      <ul className="proj__points">
        {project.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      {project.results.length > 0 && (
        <div className="proj__results">
          <ul>
            {project.results.map((r) => (
              <li key={r.label || r.value}>
                <strong>{r.value}</strong>
                {r.label && <span>{r.label}</span>}
              </li>
            ))}
          </ul>
          {project.resultNote && <p>{project.resultNote}</p>}
        </div>
      )}

      <ul className="proj__stack">
        {project.stack.map((t) => (
          <li key={t} className="chip">
            <span className="chip__dot" />
            {t}
          </li>
        ))}
      </ul>

      <div className="proj__foot">
        <a
          href={project.github || undefined}
          target={project.github ? '_blank' : undefined}
          rel={project.github ? 'noopener noreferrer' : undefined}
          className={`project__link ${!project.github ? 'disabled' : ''}`}
          aria-disabled={!project.github}
          onClick={!project.github ? (e) => e.preventDefault() : undefined}
        >
          <GithubIcon size={16} />
          GitHub
        </a>

        <ProjectMedia projectId={project.id} title={project.title} />
      </div>
    </article>
  )
}

export default function Projects() {
  const { content: { domains, projects }, t } = usePreferences()
  const [filter, setFilter] = useState('all')

  const visible =
    filter === 'all'
      ? projects
      : projects.filter((p) => p.domain === filter)

  const count = (id) =>
    id === 'all'
      ? projects.length
      : projects.filter((p) => p.domain === id).length

  return (
    <section id="projects" className="section projects">
      <h2>{t.projects}</h2>

      <div className="filters" role="tablist" aria-label={t.filterProjects}>
        {[{ id: 'all', label: t.all, color: 'var(--text)' }, ...domains].map((f) => (
          <button
            key={f.id}
            role="tab"
            aria-selected={filter === f.id}
            className={`filter ${filter === f.id ? 'is-active' : ''}`}
            style={{ '--c': f.color }}
            onClick={() => setFilter(f.id)}
          >
            <span className="filter__dot" />
            {f.label}
            <span className="filter__count">{count(f.id)}</span>
          </button>
        ))}
      </div>

      <div className="proj__grid" key={filter}>
        {visible.map((p) => (
          <Card key={p.id} project={p} />
        ))}
      </div>
    </section>
  )
}
