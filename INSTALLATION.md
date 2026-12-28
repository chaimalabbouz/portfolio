# Portfolio — thème sombre/clair et langue EN/FR

## Installation

1. Conserve une sauvegarde de ton projet existant (ou fais un commit Git).
2. Décompresse cette archive.
3. Copie le dossier `src` et le fichier `index.html` dans la racine de ton dossier `portfolio` ; accepte de remplacer les fichiers existants.
4. Ne supprime pas `public`, `package.json`, `package-lock.json` ni `vite.config.js` : ils restent ceux de ton projet.
5. Depuis le dossier du projet, lance `npm run dev`.

Aucune nouvelle dépendance n'est nécessaire pour utiliser le portfolio. Lucide React était déjà installé.

## Organisation

- `src/context/PreferencesContext.jsx` : état global, actions de changement, sauvegarde locale des préférences, langue HTML et métadonnées.
- `src/data/ui.js` : libellés d'interface en anglais et en français.
- `src/data/fr.js` : traduction du contenu du portfolio, à partir des données existantes.
- `src/data/profile.js` et `src/data/projects.js` : données sources anglaises. Les noms officiels, liens, images, identifiants et technologies sont partagés.
- `src/styles/theme.css` : couleurs des deux thèmes.
- `src/components/Navbar.jsx` et `Navbar.css` : boutons et adaptation de la navigation.
- Les sections lisent le contexte pour afficher la langue sélectionnée.

## Vérification

- `npm run build` : compilation réussie.
- Test DOM simulé : affichage, boutons de thème et de langue, sauvegarde/restauration, filtres de projets, sans exceptions JavaScript.
- La vérification visuelle dans un navigateur n'a pas pu être réalisée ici : le navigateur local n'était pas disponible. Les fichiers image du dossier public n'étaient pas inclus dans l'archive source.
- Par défaut : thème sombre et langue anglaise.
- Pour ajouter ou modifier un contenu, mettre à jour les données sources et leur traduction française. Les noms officiels de certifications restent en anglais.
