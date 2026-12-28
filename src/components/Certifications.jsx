import { useState } from 'react'
import { Award, ArrowUpRight } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import './Certifications.css'

function Preview({ src, title }) {
  const { t } = usePreferences()
  const [failed, setFailed] = useState(false)
  return (
    <div className="cert__media">
      {failed ? (
        <span className="cert__placeholder" aria-hidden="true"><Award size={34} /></span>
      ) : (
        <img src={src} alt={`${t.certificate} – ${title}`} loading="lazy" onError={() => setFailed(true)} />
      )}
    </div>
  )
}

export default function Certifications() {
  const { content: { certifications }, t } = usePreferences()
  return (
    <section id="certifications" className="section certs">
      <h2>{t.certifications}</h2>
      <p className="certs__intro">{t.certificatesIntro}</p>

      <ul className="certs__grid">
        {certifications.map((c) => (
          <li key={c.href}>
            <a className="cert" href={c.href} target="_blank" rel="noreferrer" style={{ '--c': c.color }}>
              <Preview src={c.image} title={c.title} />
              <span className="cert__body">
                <span className="cert__issuer">{c.issuer}</span>
                <span className="cert__title">{c.title}</span>
                <span className="cert__link">{t.viewCertificate} <ArrowUpRight size={15} /></span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}