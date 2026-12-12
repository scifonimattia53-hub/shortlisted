import type { Guide } from './types';

export const frGuides: Guide[] = [
  {
    id: 'ats-guide',
    locale: 'fr',
    slug: 'cv-compatible-ats-guide-pratique',
    title: 'CV compatible avec les ATS : comment fonctionnent réellement les logiciels de recrutement',
    metaDescription: "Comprenez comment les logiciels ATS analysent votre CV en France et à l'international sans idées reçues, et quelles règles de mise en page garantissent une lecture fiable.",
    quickAnswer: 'Un ATS (Applicant Tracking System) est une base de données qui découpe votre CV en rubriques structurées — il n’existe pas de « robot qui élimine automatiquement 75 % des candidats ». Les blocages surviennent surtout lorsque des colonnes multiples, des zones de texte ou des jauges graphiques brouillent l’extraction du texte.',
    updatedAt: '2026-12-12',
    readingTime: '7 min de lecture',
    sections: [
      {
        heading: 'Que se passe-t-il concrètement lorsque vous déposez votre CV en ligne ?',
        paragraphs: [
          "En France comme à l'international, la majorité des grandes entreprises, cabinets de recrutement et ETI utilisent des ATS (Workday, Taleo, SmartRecruiters, Greenhouse, Flatchr ou Beetween) pour centraliser les candidatures.",
          "Lors du dépôt, un outil d'analyse (parser) extrait vos coordonnées, intitulés de poste, dates, diplômes et compétences. Si votre CV comporte des colonnes complexes, des icônes à la place des mots ou des informations placées dans l'en-tête Word, certaines données peuvent être ignorées ou inversées."
        ]
      },
      {
        heading: 'CV graphique sur deux colonnes ou CV Word épuré sur une colonne ?',
        paragraphs: [
          "Un CV sur une colonne unique assure une lecture fluide de haut en bas, aussi bien pour l'outil d'extraction que pour le recruteur qui parcourt votre profil en quelques secondes."
        ],
        table: {
          headers: ['Critère', 'CV graphique multi-colonnes', 'CV Word une colonne compatible ATS'],
          rows: [
            ['Architecture', 'Colonnes latérales, blocs flottants, icônes', 'Lecture linéaire verticale de haut en bas'],
            ['Format de fichier', 'PDF exporté comme image ou mise en page lourde', 'Fichier .docx natif propre (ou PDF texte)'],
            ['Compétences', 'Barres de progression ou étoiles (illisibles)', 'Liste textuelle claire classée par domaine'],
            ['Coordonnées', "Placées dans l'en-tête du document", 'Écrites directement en haut du corps de page'],
            ['Titres de rubriques', 'Intitulés originaux (« Mon parcours », « Atouts »)', 'Intitulés standards (« Expérience », « Compétences », « Formation »)']
          ]
        }
      },
      {
        heading: 'Quelles règles simples garantissent une lecture sans erreur ?',
        paragraphs: [
          'Évitez les astuces artificielles comme le texte blanc caché : les logiciels récents les détectent ou les neutralisent. Privilégiez une structure limpide :'
        ],
        bullets: [
          'Utilisez des titres de rubriques standards : Profil, Expérience professionnelle, Compétences, Formation, Certifications.',
          'Harmonisez le format de vos dates (ex. Mars 2023 – Présent) sur chaque expérience.',
          'Indiquez les sigles et leur forme développée au moins une fois (ex. « Gestion de la Relation Client (CRM) »).',
          "Placez votre nom, téléphone, e-mail et ville dans le corps principal de la première page plutôt que dans l'en-tête Word."
        ]
      }
    ],
    faqs: [
      { question: 'Les ATS rejettent-ils automatiquement les CV en France ?', answer: 'Dans la grande majorité des cas, un humain examine les candidatures. En revanche, une mauvaise extraction empêche votre CV de ressortir lorsque le recruteur filtre la base par mots-clés.' },
      { question: 'Faut-il envoyer son CV au format Word (.docx) ou PDF ?', answer: "Si l'offre n'impose pas le PDF, le format .docx reste le plus universellement reconnu par les parsers ATS. Si vous utilisez le PDF, vérifiez que tout le texte se sélectionne dans le bon ordre." },
      { question: 'Faut-il mettre une photo sur un CV en France ?', answer: "La photo reste courante en France mais n'est jamais obligatoire. Si vous en ajoutez une, veillez à ce qu'elle ne crée pas de tableau complexe ; supprimez-la systématiquement pour le Royaume-Uni ou l'Amérique du Nord." }
    ]
  },
  {
    id: 'ai-tailoring-guide',
    locale: 'fr',
    slug: 'adapter-cv-offre-emploi-ia',
    title: "Comment adapter son CV à une offre d'emploi avec l'IA sans perdre son authenticité",
    metaDescription: "Méthode concrète en 4 étapes pour utiliser l'IA afin d'aligner votre CV sur une fiche de poste réelle, sans jargon creux ni compétences inventées.",
    quickAnswer: "Pour adapter votre CV avec l'IA efficacement, ne lui demandez jamais de « réécrire tout votre CV ». Utilisez-la d'abord pour extraire les 8 à 10 attentes clés de l'offre, comparez-les à votre parcours réel et reformulez uniquement les points pertinents avec des résultats concrets et un ton naturel.",
    updatedAt: '2026-12-12',
    readingTime: '6 min de lecture',
    sections: [
      {
        heading: "Pourquoi les CV rédigés entièrement par l'IA peinent-ils à convaincre ?",
        paragraphs: [
          "Lorsque l'on colle une annonce et un CV avec une consigne vague du type « optimise mon CV », le résultat regorge de formules stéréotypées (« professionnel dynamique orienté résultats ») et de missions exagérées.",
          "Les recruteurs repèrent immédiatement ce style standardisé. L'IA est bien plus utile comme outil d'analyse comparative entre votre expérience réelle et le besoin exprimé par l'entreprise."
        ]
      },
      {
        heading: 'Quelle méthode en 4 étapes appliquer pour chaque candidature ciblée ?',
        paragraphs: [
          'Conservez un CV maître complet regroupant toutes vos réalisations, puis suivez cet enchaînement :'
        ],
        bullets: [
          "Étape 1 – Extraire les critères essentiels : demandez à l'IA de lister les outils, responsabilités clés et termes précis répétés dans l'annonce.",
          'Étape 2 – Comparer avec votre CV maître : repérez les compétences que vous maîtrisez déjà mais que vous avez formulées différemment.',
          "Étape 3 – Reformuler 3 à 4 réalisations avec des contraintes strictes : interdisez à l'IA d'ajouter des compétences absentes de votre CV maître ou des superlatifs creux.",
          "Étape 4 – Relecture à voix haute : chaque ligne doit pouvoir être illustrée par un exemple précis lors de l'entretien."
        ]
      },
      {
        heading: 'Différence entre un prompt vague et un prompt encadré',
        paragraphs: [
          'La précision de vos consignes détermine directement la crédibilité du texte obtenu.'
        ],
        table: {
          headers: ['Critère', 'Prompt vague (« Améliore mon CV »)', 'Prompt structuré basé sur vos faits'],
          rows: [
            ['Exactitude', 'Tendance à inventer ou enjoliver', "S'appuie uniquement sur votre parcours réel"],
            ['Style rédactionnel', 'Formules génériques et répétitives', 'Ton sobre, précis et professionnel'],
            ['Adéquation au poste', 'Approximative', 'Reprend le vocabulaire exact de la fiche de poste'],
            ['Aisance en entretien', "Risque d'incohérence face aux questions", 'Chaque point repose sur une réalisation vécue']
          ]
        }
      }
    ],
    faqs: [
      { question: "Les recruteurs voient-ils que j'ai utilisé l'IA pour mon CV ?", answer: "Ils repèrent très vite les tournures génériques non relues. En revanche, si vous utilisez l'IA pour structurer l'analyse puis ajustez chaque phrase avec votre propre style, le document paraît simplement clair et ciblé." },
      { question: 'Faut-il personnaliser son CV pour chaque offre ?', answer: "Réservez l'adaptation approfondie aux postes qui correspondent vraiment à votre projet. Pour des offres très proches, ajuster l'accroche et l'ordre des compétences suffit généralement." },
      { question: "Un CV adapté garantit-il d'obtenir un entretien ?", answer: "Non : l'issue d'une candidature dépend aussi du budget, des candidatures internes et du volume de postulants. Un CV bien ciblé permet simplement que vos atouts réels soient immédiatement lisibles." }
    ]
  }
];
