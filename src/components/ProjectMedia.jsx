import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Image, Play, Workflow, X } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { getProjectMedia, mediaLabels } from '../data/projectMedia'
import './ProjectMedia.css'

function EmptyMedia({ video = false, text }) {
  const Icon = video ? Play : Image
  return (
    <div className="project-media__empty">
      <Icon size={36} aria-hidden="true" />
      <p>{text}</p>
    </div>
  )
}

function ArchitectureImage({ src, alt, labels }) {
  const [failed, setFailed] = useState(false)

  if (failed) return <EmptyMedia text={labels.imageError} />
  const inline = src.startsWith('data:')

  return (
    <figure className="project-media__figure">
      <div className="project-media__image-stage">
        <img src={src} alt={alt} onError={() => setFailed(true)} />
      </div>
      <figcaption>
        <a href={src} target={inline ? undefined : "_blank"} download={inline ? "" : undefined} rel="noopener noreferrer" className="project-media__original">
          {inline ? labels.downloadOriginal : labels.openOriginal} <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </figcaption>
    </figure>
  )
}

function VideoDemo({ src, labels }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return <EmptyMedia video text={failed ? labels.videoError : labels.noDemo} />
  }

  return (
    <video
      className="project-media__video"
      src={src}
      controls
      playsInline
      preload="metadata"
      onError={() => setFailed(true)}
      aria-label={labels.demo}
    />
  )
}

function MediaDialog({ mode, title, media, labels, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const headingId = useId()
  const [index, setIndex] = useState(0)
  const images = media.architecture
  const gallery = mode === 'architecture'
  const step = delta => setIndex(current =>
    Math.max(0, Math.min(images.length - 1, current + delta))
  )

  useEffect(() => {
    const dialog = dialogRef.current
    const trigger = document.activeElement
    const previousOverflow = document.body.style.overflowY

    document.body.style.overflowY = 'hidden'
    dialog.showModal()
    closeRef.current?.focus()

    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflowY = previousOverflow
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus()
    }
  }, [])

  function onKeyDown(event) {
    if (!gallery || images.length < 2) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      step(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  return createPortal(
    <dialog
      ref={dialogRef}
      className="project-media"
      aria-labelledby={headingId}
      onCancel={event => { event.preventDefault(); onClose() }}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}
      onKeyDown={onKeyDown}
    >
      <div className="project-media__panel">
        <header className="project-media__header">
          <div>
            <p className="project-media__type">{gallery ? labels.architecture : labels.demo}</p>
            <h2 id={headingId}>{title}</h2>
          </div>
          <button ref={closeRef} type="button" className="icon-btn project-media__close" onClick={onClose} aria-label={labels.close} title={labels.close}>
            <X size={22} aria-hidden="true" />
          </button>
        </header>

        <div className="project-media__body">
          {gallery ? (
            images.length ? (
              <>
                <ArchitectureImage
                  key={images[index]}
                  src={images[index]}
                  alt={labels.image + ' ' + (index + 1) + ' — ' + title}
                  labels={labels}
                />
                <div className="project-media__navigation">
                  <button type="button" className="btn btn--ghost" onClick={() => step(-1)} disabled={index === 0} aria-label={labels.previous}>
                    <ArrowLeft size={20} aria-hidden="true" />
                    <span>{labels.previous}</span>
                  </button>
                  <span className="project-media__count" aria-live="polite">{index + 1} / {images.length}</span>
                  <button type="button" className="btn btn--ghost" onClick={() => step(1)} disabled={index === images.length - 1} aria-label={labels.next}>
                    <span>{labels.next}</span>
                    <ArrowRight size={20} aria-hidden="true" />
                  </button>
                </div>
              </>
            ) : <EmptyMedia text={labels.noArchitecture} />
          ) : <VideoDemo src={media.demo} labels={labels} />}
        </div>
      </div>
    </dialog>,
    document.body
  )
}

export default function ProjectMedia({ projectId, title, showDemo = false }) {
  const { language } = usePreferences()
  const labels = mediaLabels[language]
  const [mode, setMode] = useState(null)
  const media = getProjectMedia(projectId)

  return (
    <>
      <div className="project-media-actions">
        <button type="button" className="btn btn--ghost project-media-action" onClick={() => setMode('architecture')} aria-haspopup="dialog">
          <Workflow size={17} aria-hidden="true" />
          {labels.architecture}
        </button>
        {showDemo && (
          <button type="button" className="btn btn--ghost project-media-action" onClick={() => setMode('demo')} aria-haspopup="dialog">
            <Play size={17} aria-hidden="true" />
            {labels.viewDemo}
          </button>
        )}
      </div>

      {mode && <MediaDialog mode={mode} title={title} media={media} labels={labels} onClose={() => setMode(null)} />}
    </>
  )
}
