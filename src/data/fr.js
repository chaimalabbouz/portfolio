// Traductions françaises : les liens, images, identifiants et technologies restent partagés.
import * as base from './profile.js'
import { domains, projects } from './projects.js'

const translateRows = (rows, key, overrides) =>
  rows.map(row => ({ ...row, ...overrides[row[key]] }))

export const frContent = {
  profile: {
    ...base.profile,
    tagline: ['Ingénieure informatique, je développe des systèmes d’', { em: 'IA générative' }, ' : des ', { em: 'applications LLM' }, ', des ', { em: 'pipelines RAG' }, ', des ', { em: 'agents IA' }, ' et les ', { em: 'modèles de vision et de ML' }, ' qui les alimentent.'],
    role: 'Ingénieure informatique',
    school: 'ENIT, Université de Tunis El Manar',
    location: 'Tunis, Tunisie',
    focus: 'IA générative · LLM · Agents',
    status: 'disponible pour un emploi',
  },
  about: {
    ...base.about,
    title: 'Je développe une IA qui va au-delà du notebook.',
    paragraphs: [
      'Diplômée de l’ENIT en génie informatique, spécialisée en Data Science for Intelligent Communications, je travaille sur l’IA générative, les agents basés sur les LLM, la vision par ordinateur et le machine learning.',
      'Ce qui m’intéresse le plus, c’est ce qui vient après l’expérimentation : des modèles fiables, testés et réellement utilisables.',
    ],
    lookingFor: 'À la recherche d’un premier poste en IA.',
    domains: translateRows(base.about.domains, 'name', {
      'GenAI, LLMs & Agents': { name: 'IA générative, LLM & agents', text: 'Applications LLM, RAG et agents capables d’utiliser des outils pour accomplir des tâches.' },
      'Computer Vision': { name: 'Vision par ordinateur', text: 'Des modèles qui analysent les images et les vidéos, de l’entraînement au déploiement.' },
      'ML & MLOps': { text: 'Pipelines, suivi des expériences et déploiement pour maintenir les modèles en production.' },
    }),
  },
  sections: translateRows(base.sections, 'id', {
    about: { label: 'À propos' }, experience: { label: 'Expérience' }, education: { label: 'Formation' },
    projects: { label: 'Projets' }, skills: { label: 'Compétences' }, certifications: { label: 'Certificats' },
    volunteering: { label: 'Bénévolat' }, contact: { label: 'Contact' },
  }),
  experiences: translateRows(base.experiences, 'company', {
    Moonside: {
      project: 'Assistant IA pour la génération automatique d’applications web',
      role: 'Stagiaire ingénieure IA · Projet de fin d’études',
      location: 'Tunisie', period: 'Fév. 2026 – Juil. 2026',
      summary: 'Accélère le passage d’une maquette à une application web fonctionnelle. À partir d’une maquette Figma et d’une description textuelle du backend, le système génère l’application complète : frontend, backend et base de données. Il cible les applications web classiques, comme les boutiques en ligne et les portfolios.',
      bullets: [
        'Développement d’un système multi-agents transformant des maquettes Figma et des besoins en langage naturel en applications web fonctionnelles à l’aide de LLM.',
        'Conception d’agents en boucle fermée (génération, test, correction) qui génèrent le code, le testent et corrigent automatiquement les erreurs.',
        'Conception d’une architecture microservices Orchestrator–Worker : FastAPI coordonne les tâches asynchrones via Celery et Redis pour générer les backends CRUD et le code frontend.',
        'Automatisation des tests et de la validation du code, des notifications par e-mail et de la gestion des workflows avec n8n.',
        'Mise en place de protections contre les injections de prompts pour sécuriser les agents contre les instructions malveillantes dans les maquettes et les exigences fournies par l’utilisateur, afin de préserver l’intégrité du code généré.',
        'Conteneurisation des services avec Docker et Docker Compose, intégration de pipelines CI/CD avec GitHub Actions et gestion des tâches de développement et suivi des anomalies avec GitHub Issues.',
        'Développement d’un back-office d’administration permettant de superviser l’activité du système, de visualiser les métriques et de suivre les statistiques de génération des applications.',
      ],
      metrics: [
        { value: '~10 min', label: 'par application générée' }, { value: '0.85', label: 'SSIM moyen' },
        { value: '0.30', label: 'LPIPS moyen' }, { value: 'A', label: 'sécurité et maintenabilité SonarQube' },
      ],
    },
    NeoLedge: {
      project: 'MedSynapse : IA explicable pour la détection de la pneumonie sur radiographies thoraciques',
      role: 'Stagiaire ingénieure IA · Stage d’été',
      location: 'Tunisie', period: 'Juil. 2025 – Août 2025',
      summary: 'Le deep learning permet de détecter la pneumonie sur des radiographies thoraciques, mais un verdict sans explication limite la confiance des cliniciens. MedSynapse classifie la radiographie et explique son résultat dans un récit médical clair, appuyé par des cas similaires.',
      bullets: [
        'Affinage d’un ResNet-50 par apprentissage par transfert pour classifier les pneumonies, avec environ 96 % d’exactitude.',
        'Évaluation du modèle à l’aide de l’exactitude, de la précision et du rappel.',
        'Application de la réduction de dimension t-SNE et de l’analyse d’histogrammes pour visualiser les distributions des images et mieux comprendre leurs caractéristiques.',
        'Développement de la couche d’explicabilité : un autoencodeur convolutionnel encode chaque radiographie, FAISS retrouve les cas similaires et un LLM local (Ollama) génère le récit médical.',
        'Livraison du système sous forme d’application web destinée aux praticiens.',
      ],
      metrics: [{ value: '~96%', label: 'exactitude de classification' }, { value: '~90%', label: 'rappel' }],
    },
    'Oriv Group': {
      project: 'Clinify – Plateforme de gestion de cliniques basée sur l’IA',
      role: 'Stagiaire ingénieure logicielle · Stage d’été',
      location: 'Tunisie', period: 'Juin 2024 – Juil. 2024',
      summary: 'Une plateforme web et mobile de gestion de santé qui aide les cliniques à gérer leurs activités quotidiennes : rendez-vous, dossiers médicaux et patients, avec des recommandations de santé basées sur l’IA.',
      bullets: [
        'Développement d’une plateforme de gestion de santé (web et mobile) pour les rendez-vous, dossiers médicaux et patients.',
        'Intégration de recommandations de santé personnalisées par IA et de rappels de prise de médicaments.',
      ],
    },
  }),
  education: translateRows(base.education, 'school', {
    'National Engineering School of Tunis (ENIT)': {
      school: 'École nationale d’ingénieurs de Tunis (ENIT)', degree: 'Diplôme d’ingénieur',
      location: 'Tunis, Tunisie', period: 'Sept. 2023 – Sept. 2026',
      badge: { value: 'Mention trés bien', label: 'mention obtenue pour le projet de fin d’études (PFE)' },
    },
    'Preparatory Institute for Engineering Studies (IPEIEM)': {
      school: 'Institut préparatoire aux études d’ingénieurs (IPEIEM)', degree: 'Cycle préparatoire aux études d’ingénieurs',
      location: 'Tunisie', period: 'Sept. 2021 – Mai 2023',
      badge: { value: '140e / 1 000', label: 'classement au concours national' },
    },
  }),
  skills: translateRows(base.skills, 'title', {
    'GenAI, LLMs & Agents': { title: 'IA générative, LLM & agents', text: 'Développement d’applications LLM et d’agents capables de rechercher, raisonner et agir.' },
    'Computer Vision & Deep Learning': { title: 'Vision par ordinateur & deep learning', text: 'Entraînement et adaptation de modèles profonds sur des images, volumes et signaux.' },
    'ML & MLOps': { text: 'Des expériences reproductibles aux mises en production surveillées et contrôlées.' },
    Databases: { title: 'Bases de données', text: 'Bases relationnelles, documentaires et vectorielles pour le stockage et la recherche.' },
    'Backend & Deployment': { title: 'Backend & déploiement', text: 'Mise à disposition de modèles et d’agents via des services robustes et conteneurisés.' },
  }),
  volunteering: translateRows(base.volunteering, 'image', {
    '/volunteering/tunisian-engineering-day.jpg': { role: 'Membre du comité d’organisation', description: 'Membre du comité d’organisation de Tunisian Engineering Day, en collaboration avec l’équipe pour préparer et réaliser l’événement.' },
    '/volunteering/ieee-wie-enit.jpg': { role: 'Responsable média · Membre du bureau exécutif', description: 'Responsable média d’IEEE WIE ENIT, j’ai créé les publications du club et dirigé les initiatives de création de contenu et de visibilité.' },
    '/volunteering/wie-act-3.jpg': { title: 'WIE ACT 3.0 · Meilleur IEEE WIE en Tunisie', role: 'Membre du bureau exécutif, IEEE WIE ENIT', description: 'En tant que membre du bureau exécutif d’IEEE WIE ENIT, j’ai fait partie de l’équipe qui a remporté le titre de meilleur IEEE WIE en Tunisie lors de WIE ACT 3.0.' },
  }),
  // Les noms officiels des certificats sont conservés dans leur langue d'origine.
  certifications: base.certifications,
  domains: translateRows(domains, 'id', {
    genai: { label: 'IA générative, LLM & agents' },
    vision: { label: 'Vision par ordinateur' },
  }),
  projects: translateRows(projects, 'id', {
        'financial-intelligence': {
      title: 'RAG agentique multimodal — Plateforme d’intelligence financière',
      context: 'Projet personnel',

      description:
        'Conception et développement d’un système RAG agentique multimodal avancé pour l’analyse financière de plus de 700 rapports SEC provenant de 19 entreprises américaines cotées en bourse.',

      highlights: [
        'Implémentation d’une architecture multi-agents avec LangGraph permettant le raisonnement autonome, la sélection dynamique des outils, la recherche multi-hop et l’analyse financière complexe.',

        'Conception d’un pipeline d’ingestion multimodal intégrant les textes, tableaux, graphiques, images et données XBRL structurées.',

        'Implémentation d’une recherche hybride combinant recherche sémantique dense et recherche sparse BM25 avec Qdrant.',

        'Développement de capacités de raisonnement financier, de clarification automatique des requêtes, de détection des prémisses erronées et de calculs déterministes en Python.',

        'Garantie de la traçabilité des réponses grâce à des citations cliquables et des preuves issues des documents sources.',

        'Développement d’un chatbot financier sécurisé et interactif avec suivi en temps réel de l’exécution des agents, historique des conversations et visualisation des preuves, utilisant FastAPI, React et PostgreSQL.',

        'Évaluation des performances du RAG et des agents avec Ragas et LLM-as-a-Judge.',
      ],

      results: [
        { value: '88%', label: 'Rappel du contexte' },
        { value: '81%', label: 'Fidélité aux sources' },
        { value: '81%', label: 'Score F1 des appels d’outils' },
        { value: '78%', label: 'Pertinence des réponses' },
      ],
    },
    'hr-assistant': {
      title: 'Assistant RH basé sur l’IA', context: 'Projet personnel · Août 2026',
      description: 'Un assistant IA qui permet aux employés d’interagir avec les services RH et d’obtenir des réponses précises et contextualisées. Il s’appuie sur les documents de politique interne et les données propres à l’employé, et sait transférer la conversation à un interlocuteur humain plutôt que d’inventer une réponse.',
      highlights: [
        'Conception d’une architecture agentique avec LangGraph et un workflow ReAct, combinant RAG hybride et reranking pour retrouver les passages pertinents des documents RH.',
        'Intégration d’un serveur MCP pour accéder de manière sécurisée et authentifiée aux données des employés : profils, soldes de congés, responsables et tickets de support.',
        'Mise en place d’une escalade human-in-the-loop pour rediriger vers un représentant RH les demandes hors périmètre ou sans réponse, afin d’éviter les réponses peu fiables.',
        'Évaluation avec Ragas et déploiement de la solution complète sur Render, Neon et Qdrant Cloud.',
      ],
      results: [{ value: '80%', label: 'Précision du contexte' }, { value: '83%', label: 'Fidélité aux sources' }],
    },
    'stock-trading-assistant': {
      title: 'Assistant IA pour le trading boursier', context: 'Projet académique',
      description: 'Un assistant de trading basé sur l’IA pour la Bourse de Tunis, combinant prévision des cours, analyse de sentiment et détection d’anomalies, avec un assistant d’actualités basé sur le RAG.',
      highlights: [
        'Combinaison de la prévision des cours avec LightGBM, de l’analyse de sentiment et de la détection d’anomalies.',
        'Développement d’un assistant RAG d’actualités financières utilisant Llama pour analyser le sentiment du marché et fournir des analyses appuyées sur des sources.',
        'Création d’un tableau de bord interactif Streamlit pour l’analyse des actions, le suivi de portefeuille et les alertes de marché.',
      ],
    },
    'expedia-ranking': {
      title: 'Classement d’hôtels Expedia : pipeline MLOps Learning-to-Rank', context: 'Projet personnel · Nov. 2026',
      description: 'Un projet de Learning-to-Rank allant au-delà du modèle : un LightGBM LambdaRank entraîné sur 5,7 millions de recherches Expedia pour classer les hôtels, livré sous forme d’API conteneurisée au sein d’un pipeline MLOps reproductible et surveillé.',
      highlights: [
        'Développement et déploiement d’une API REST FastAPI servant un modèle LightGBM LambdaRank entraîné sur 5,7 millions de recherches Expedia, conteneurisé avec Docker.',
        'Mise en place d’un pipeline MLOps reproductible avec DVC et MLflow pour le suivi des expériences, le versionnement des modèles et les contrôles qualité avant livraison.',
        'Automatisation de la construction et de la livraison avec un pipeline CI/CD et ajout du monitoring en production.',
      ],
      results: [{ value: '0.55', label: 'NDCG@5' }, { value: '5.7M', label: 'recherches pour l’entraînement' }],
    },
    hippocampus: {
      title: 'Segmentation des sous-régions de l’hippocampe à partir d’IRM 3D', context: 'Étude comparative en deep learning · ENIT',
      description: 'Une étude comparative en deep learning pour segmenter les sous-régions antérieure et postérieure de l’hippocampe à partir d’IRM 3D, une tâche complexe en raison de structures anatomiques très petites et d’un important déséquilibre des classes. Trois architectures ont été comparées pour comprendre les facteurs déterminant la qualité de segmentation.',
      highlights: [
        'Conception d’un pipeline de prétraitement : normalisation des intensités, recadrage sur le premier plan, padding et augmentation ciblée des données.',
        'Implémentation et comparaison de trois architectures : U-Net 2D à convolutions multi-noyaux personnalisées, U-Net 3D de référence et U-Net 3D résiduel.',
        'Évaluation avec les scores Dice, les courbes d’entraînement et la comparaison visuelle avec les masques de référence.',
      ],
      results: [{ value: '0.79', label: 'Dice test, U-Net 3D résiduel' }, { value: '~0.22', label: 'Dice validation, approche 2D' }],
      resultNote: 'Cet écart illustre l’importance des informations spatiales volumétriques pour cette tâche.',
    },
    'eeg-seizure': {
      title: 'Détection des crises épileptiques à partir de signaux EEG', context: 'Deep learning · IA médicale · Dataset TUH EEG',
      description: 'Un pipeline de deep learning pour la détection automatique des crises épileptiques à partir des signaux EEG multicanaux du dataset TUH EEG, basé sur une architecture hybride publiée.',
      highlights: [
        'Reproduction et adaptation d’un autoencodeur convolutionnel profond 3D (3D-DCAE) pour l’extraction automatique de caractéristiques, associé à un LSTM bidirectionnel (Bi-LSTM) pour capturer les dépendances temporelles et classifier les segments EEG.',
        'Développement d’un pipeline de prétraitement complet : extraction EEG, segmentation temporelle, alignement des annotations, équilibrage des classes par augmentation des données et normalisation.',
      ],
      results: [{ value: '97.37%', label: 'exactitude sur le test' }],
      resultNote: 'Illustre le potentiel des architectures hybrides de deep learning pour la détection automatisée des crises.',
    },
    'tennis-tracking': {
      title: 'Système intelligent de suivi et d’analyse des matchs de tennis', context: 'Projet personnel · En cours',
      description: 'Un système de vision par ordinateur pour analyser les matchs de tennis en temps réel, posant les bases du suivi automatique des matchs et de l’analyse intelligente des performances sportives.',
      highlights: [
        'Combinaison de la détection d’objets par YOLO et de modèles CNN pour détecter et suivre les joueurs et la balle de tennis dans les images vidéo.',
        'Objectifs : estimer la vitesse de la balle, analyser les déplacements des joueurs et améliorer la compréhension spatiale de la scène.',
      ],
      results: [{ value: 'En cours', label: '' }],
    },
    'credit-line-agent': {
      title: 'Agent intelligent d’ajustement des lignes de crédit par apprentissage par renforcement', context: 'Projet académique · UTM',
      description: 'Un agent d’apprentissage par renforcement optimisant les limites de crédit des clients en équilibrant risque financier, satisfaction client et rentabilité.',
      highlights: [
        'Conception d’une représentation de l’état du client basée sur l’utilisation du crédit, l’historique des paiements, les tendances d’utilisation et l’ancienneté.',
        'Définition d’un espace d’actions permettant à l’agent d’augmenter, de diminuer, de maintenir ou de suspendre une limite de crédit.',
        'Définition d’une fonction de récompense guidant l’agent vers des décisions tenant compte du risque.',
        'Exploration de Q-Learning, SARSA et Deep Q-Networks (DQN) pour apprendre des politiques optimales d’ajustement du crédit.',
      ],
      results: [{ value: '3', label: 'algorithmes RL comparés' }],
    },
  }),
}

// Les termes techniques et marques restent reconnaissables ; les expressions génériques sont traduites.
const techLabels = {
  'Multi-agent': 'Multi-agents',
  'Multi-agent systems': 'Systèmes multi-agents',
  'Hybrid search & reranking': 'Recherche hybride & reranking',
  'Prompt-injection defense': 'Protection contre les injections de prompts',
  'ResNet-50 (transfer learning)': 'ResNet-50 (apprentissage par transfert)',
  'Medical image processing': 'Traitement d’images médicales',
  'Medical Image Processing': 'Traitement d’images médicales',
  'EEG signal processing': 'Traitement de signaux EEG',
  'EEG Signal Processing': 'Traitement de signaux EEG',
  'Reinforcement Learning': 'Apprentissage par renforcement',
  'Qdrant (vector DB)': 'Qdrant (BD vectorielle)',
  'Fine tuning': 'Affinage (fine-tuning)',
  'Autoencoder': 'Autoencodeur',
  'Autoencoders': 'Autoencodeurs',
  '3D Conv. Autoencoders': 'Autoencodeurs conv. 3D',
  'Computer Vision': 'Vision par ordinateur',
  'Object Detection & Tracking': 'Détection et suivi d’objets',
  'Video Analysis': 'Analyse vidéo',
  'Financial Decision Systems': 'Systèmes de décision financière',
  'Teamwork': 'Travail en équipe',
  'Organization': 'Organisation',
  'Content creation': 'Création de contenu',
  'Social media': 'Réseaux sociaux',
  'Creativity': 'Créativité',
  'Commitment': 'Engagement',
}
const translateTags = tags => tags.map(tag => techLabels[tag] ?? tag)
frContent.skills = frContent.skills.map(group => ({ ...group, items: translateTags(group.items) }))
frContent.experiences = frContent.experiences.map(xp => ({ ...xp, stack: translateTags(xp.stack) }))
frContent.projects = frContent.projects.map(project => ({ ...project, stack: translateTags(project.stack) }))
frContent.volunteering = frContent.volunteering.map(item => ({ ...item, skills: translateTags(item.skills) }))
