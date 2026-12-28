// Les fichiers sont détectés automatiquement par Vite, sans liste d'images à maintenir.
// Dépose les images dans src/assets/project-media/<id>/architecture/ et les vidéos dans <id>/demo.mp4.
const imageFiles = import.meta.glob('../assets/project-media/*/architecture/*.{png,jpg,jpeg,webp,svg,avif,gif,PNG,JPG,JPEG,WEBP,SVG,AVIF,GIF}', {
  eager: true,
  query: '?url',
  import: 'default',
})
const videoFiles = import.meta.glob('../assets/project-media/*/demo.{mp4,webm,ogg,MP4,WEBM,OGG}', {
  eager: true,
  query: '?url',
  import: 'default',
})

// Les noms d'entreprises ne changent pas quand la langue du portfolio change.
export const experienceMediaIds = {
  Moonside: 'moonside',
  NeoLedge: 'medsynapse',
  'Oriv Group': 'clinify',
}

const media = new Map()

function entry(id) {
  if (!media.has(id)) media.set(id, { architecture: [], demo: null })
  return media.get(id)
}

const byFilename = ([a], [b]) => a.localeCompare(b, 'en', { numeric: true, sensitivity: 'base' })

for (const [path, url] of Object.entries(imageFiles).sort(byFilename)) {
  const id = path.split('/').at(-3)
  entry(id).architecture.push(url)
}

for (const [path, url] of Object.entries(videoFiles).sort(byFilename)) {
  const id = path.split('/').at(-2)
  if (!entry(id).demo) entry(id).demo = url
}

const empty = { architecture: [], demo: null }
export function getProjectMedia(id) {
  return media.get(id) ?? empty
}

export const mediaLabels = {
  en: {
    architecture: 'Architecture',
    viewDemo: 'View demo',
    demo: 'Video demo',
    close: 'Close',
    previous: 'Previous image',
    next: 'Next image',
    image: 'Architecture image',
    openOriginal: 'Open full size',
    downloadOriginal: 'Download image',
    noArchitecture: 'Architecture diagrams will be available soon.',
    noDemo: 'The video demo will be available soon.',
    imageError: 'This image could not be loaded.',
    videoError: 'This video could not be played.',
  },
  fr: {
    architecture: 'Architecture',
    viewDemo: 'Voir la démo',
    demo: 'Démonstration vidéo',
    close: 'Fermer',
    previous: 'Image précédente',
    next: 'Image suivante',
    image: 'Image d’architecture',
    openOriginal: 'Ouvrir en taille réelle',
    downloadOriginal: 'Télécharger l’image',
    noArchitecture: 'Les schémas d’architecture seront bientôt disponibles.',
    noDemo: 'La vidéo de démonstration sera bientôt disponible.',
    imageError: 'Impossible de charger cette image.',
    videoError: 'Impossible de lire cette vidéo.',
  },
}
