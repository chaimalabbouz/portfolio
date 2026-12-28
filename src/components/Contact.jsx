import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { usePreferences } from '../context/PreferencesContext'
import './Contact.css'

function getLinks(profile) {
  return [
    { label: 'LinkedIn', value: 'linkedin.com/in/chaima-labbouz', href: profile.linkedin, Icon: LinkedinIcon },
    { label: 'GitHub', value: 'github.com/chaimalabbouz', href: profile.github, Icon: GithubIcon },
  ]
}

export default function Contact() {
  const { content: { profile }, t } = usePreferences()
  const links = getLinks(profile)
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* le clic sur le lien mailto reste disponible */
    }
  }

  return (
    <>
      <section id="contact" className="section contact">
        <div className="contact__intro">
          <h2>{t.contactTitle}</h2>
          <p>
            {t.contactIntro}
          </p>
          <p className="contact__status">
            <span className="about__pulse" />
            {profile.status} · {profile.location}
          </p>
         
        </div>

        <ul className="contact__list">
          <li className="contact__row contact__row--email">
            <a href={`mailto:${profile.email}`}>
              <span className="contact__icon"><Mail size={22} /></span>
              <span className="contact__text">
                <span className="contact__label">{t.email}</span>
                <span className="contact__value">{profile.email}</span>
              </span>
            </a>
            <button className="icon-btn" onClick={copyEmail} type="button" aria-label={copied ? t.copied : t.copyEmail} title={copied ? t.copied : t.copyEmail}>
              {copied ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </li>

          {links.map(({ label, value, href, Icon }) => (
            <li key={label} className="contact__row">
              <a href={href} target="_blank" rel="noreferrer">
                <span className="contact__icon"><Icon size={22} /></span>
                <span className="contact__text">
                  <span className="contact__label">{label}</span>
                  <span className="contact__value">{value}</span>
                </span>
                <ArrowUpRight size={20} className="contact__arrow" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <footer className="footer">
        <span>© 2026 {profile.firstName} {profile.lastName}</span>
        <span>{t.builtWith}</span>
      </footer>
    </>
  )
}