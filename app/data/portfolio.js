// Données centrales du portfolio : modifie ici sans toucher aux composants.

export const profile = {
  firstName: "Bamba",
  lastName: "Goubô Mansogbê",
  role: ["Développeuse fullstack",],
  // Mets ton CV dans /public/medias/cv.pdf
  cv: "",
  // Ajoute ta photo dans /public/medias puis indique son chemin, ex : "/medias/profile.jpg"
  photo: "/medias/profile.png",
};

export const navLinks = [
  { label: "Accueil", href: "#home" },
  { label: "À propos", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Parcours", href: "#resume" },
  { label: "Projets", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

// Remplace les "#" par tes vrais liens


export const about = {
  image: "/medias/apropos.png",
  paragraphs: [
    "Développeuse fullstack junior, je me suis lancée dans le monde du développement il y a  quelles années. Depuis, j'ai eu l'occasion de mettre mes compétences en pratique lors d'une première expérience professionnelle, qui m'a permis de découvrir le travail en équipe et les exigences d'un vrai environnement de production.",
    "Curieuse et motivée, je ne cesse d'apprendre et de me perfectionner. J'aime relever des défis techniques et transformer une idée en une application concrète, fiable et agréable à utiliser. Mon objectif : continuer à progresser dans des environnements stimulants et accompagner celles et ceux qui ont un projet web ou mobile.",
  ],
  // Les cartes sous le texte : ajoute, retire ou modifie librement (ex : Email, Téléphone, Ville)
  details: [
    { label: "Spécialité", value: "Fullstack · Web & Mobile" },
    { label: "Statut", value: "Ouverte aux opportunités" },
  ],
};

export const services = [
  {
    icon: "web",
    title: "Développement Web",
    description:
      "Création de sites et d'applications web modernes, responsives et performants, de l'interface jusqu'au back-end.",
  },
  {
    icon: "mobile",
    title: "Développement Mobile",
    description:
      "Conception d'applications mobiles intuitives et fluides, pensées pour offrir la meilleure expérience à vos utilisateurs.",
  },
];


export const resume = {
  subtitle: "Formations · Expériences · Certificats",
  tabs: [
    {
      value: "formation",
      label: "Formation",
      columns: [
        {
          title: "Parcours universitaire",
          items: [
            {
              title: "Master en Data Analytics",
              place: "Université Virtuelle de Côte d'Ivoire (UVCI)",
              badge: "En cours",
              description: "Analyse et exploitation des données pour l'aide à la décision.",
            },
            {
              title: "Licence en Informatique",
              place: "Université Virtuelle de Côte d'Ivoire (UVCI)",
              badge: "2021 – 2024",
              description: "Spécialité bases de données.",
            },
            {
              title: "Baccalauréat série D",
              place: "Lycée Moderne Cocody Angré",
              badge: "2018 – 2021",
              description: "Baccalauréat scientifique.",
            },
          ],
        },
        {
          title: "Formations certifiantes",
          items: [
            {
              title: "Développement Fullstack",
              place: "We.Code · Epitech",
              badge: "Nov. 2024 – Avr. 2025",
              description: "Formation certifiante de 6mois mise en œuvre par Epitech.",
            },
            {
              title: "Développement Backend PHP",
              place: "NaN Digital Academy",
              badge: "Mai 2023 – Oct. 2024",
              description: "Formation certifiante de 18 mois en développement backend PHP.",
            },
          ],
        },
      ],
    },
    {
      value: "experience",
      label: "Expérience",
      columns: [
        {
          title: "Expérience professionnelle",
          items: [
            {
              title: "Développeuse Backend",
              place: "Assurland Côte d'Ivoire",
              badge: "Juin 2025 – novembre 2026",
              points: [
                "Développement de l'architecture serveur et création d'API REST pour alimenter le front-end.",
                "Collaboration avec l'équipe front-end pour spécifier les endpoints nécessaires.",
              ],
            },
          ],
        },

      ],
    },
    {
      value: "competences",
      label: "Compétences",
      //  Les pourcentages (level) sont des estimations : ajuste-les selon ton niveau réel (0 à 100).
      skills: [
        {
          title: "Langages de programmation",
          items: [
            { name: "HTML", level: 90 },
            { name: "CSS", level: 85 },
            { name: "JavaScript", level: 60 },
            { name: "PHP", level: 85 },
            { name: "Python", level: 60 },
            { name: 'Dart', "level": 40 }
          ],
        },
        {
          title: "Frameworks",
          items: [
            { name: "Laravel", level: 80 },
            { name: "Symfony", level: 50 },
            // { name: "Node.js / Express.js", level: 75 },
            { name: "React", level: 70 },
            { name: "Next.js", level: 65 },
            { name: "Vue.js", level: 60 },
            { name: "React Native", level: 40 },
            { name: "Tailwind CSS", level: 80 },
          ],
        },
        {
          title: "Bases de données",
          items: [
            { name: "MySQL", level: 85 },
            { name: "PostgreSQL", level: 65 },
            { name: "SQLite", level: 70 },
            { name: "MongoDB", level: 50 },
            { name: "Redis", level: 50 },
          ],
        },
        {
          title: "Outils",
          items: [
            { name: "Git / GitHub", level: 85 },
            // { name: "GitLab", level: 70 },
            { name: "Postman", level: 85 },
            // { name: "Swagger / OpenAPI", level: 70 },
            { name: "Outils IA", level: 50 },
          ],
        },
      ],
    },
    {
      value: "certificats",
      label: "Certificats",
      columns: [
        {
          title: "Certifications",
          items: [
            {
              title: 'Coding Acadely by epitech',
              Place: 'Epitech',
              badge: '2025',
              description: 'Certification obtenue à l’issue de la validation du programme We.Code, une formation dispensée par la Coding Academy by Epitech.'
            },
            {
              title: "Développement Fullstack",
              place: "We.Code",
              badge: "2025",
              description: "Certification obtenue à l'issue de la formation fullstack We.Code (Epitech).",
            },
            {
              title: "Développement Backend (PHP)",
              place: "NaN Digital Academy",
              badge: "2024",
              description: "Certification obtenue à l'issue de 18 mois de formation backend PHP.",
            },
            {
              title: "Introduction to Data Science",
              place: "Cisco Networking Academy",
              badge: "2024",
              description: "Bases de la science des données et de l'analyse.",
            },

          ],
        },
      ],
    },
  ],
};

// Section "Projets"
// - image : capture d'écran (ex : "/medias/projects/getmarket.png"), sinon un visuel par défaut s'affiche
// - video : fichier vidéo dans /public (ex : "/medias/projects/getmarket.mp4")
//           OU un lien YouTube / Vimeo (conseillé pour les grosses vidéos)
// - github / demo : liens facultatifs (laisse "" si le projet n'est pas en ligne)
export const projects = [
  {
    title: "ORAGON CONSULTING",
    category: "Web",
    context: "Projet d'un cabinet comptable",
    summary: ".",
    description:
      "",
    features: [
      "",
      "",
      "",
    ],
    technologies: ["Laravel", "JavaScript", "Tailwind CSS"],
    image: "/medias/images/Oragon-consulting.png",
    video: "/medias/videos/Oragon-consulting.mp4",
    Lien: "https://oragon-consulting.educbarri.com/cabinet/users",

  },

  {
    title: "Assursuite",
    category: "Web",
    context: "Projet en entreprise · Assurland Côte d'Ivoire",
    summary:
      "Plateforme moderne de distribution et de souscription de produits d'assurance en ligne.",
    description:
      "Assursuite est une plateforme numérique de distribution et de vente de produits d'assurance en ligne en Côte d'Ivoire (automobile, moto, voyage, habitation, responsabilité civile, etc.). Dans le cadre de mon expérience en entreprise chez Assurland Côte d'Ivoire, j'ai contribué au développement de l'architecture serveur et des API REST permettant d'alimenter les différents espaces et parcours de la plateforme.",
    features: [
      "Souscription et devis de produits d'assurance en ligne",
      "Vérification d'attestations d'assurance",
      "Paiement en ligne via Mobile Money (Wave, Orange Money, MTN)",
      "Espaces dédiés (Assuré, Distributeur, Collaborateur)",
      "Développement des API REST backend pour le front-end",
    ],
    technologies: ["Laravel", "Angular"],
    image: "/medias/images/Assursuite.png",
    video: "/medias/videos/Assursuite.mp4",
    github: "",
    demo: "https://ci.v4.assursuite.com/",
  },

  {
    title: "PHARMA",
    category: "Web",
    context: "Application de gestion de pharmacie",
    summary:
      "Application web de gestion des stocks de médicaments permettant le suivi complet de l'inventaire.",
    description:
      "Pharma est une application web développée avec Symfony et Tailwind CSS pour faciliter la gestion des stocks de médicaments. Elle permet d'ajouter, d'importer, de modifier et de supprimer les produits de manière simple et rapide.",
    features: [
      "Ajout, modification et suppression de médicaments",
      "Importation de médicaments pour la mise à jour du stock",
      "Gestion et suivi centralisé des stocks",
    ],
    technologies: ["Symfony", "Tailwind CSS"],
    image: "/medias/images/Pharma.png",
    video: "/medias/videos/Pharma.mp4",
    github: "",
    demo: "",
  },

  {
    title: "MY SHOP",
    category: "Web",
    context: "Projet de groupe · Formation We.Code",
    summary:
      "Projet web réalisé en équipe en PHP natif dans le cadre de la formation We.Code.",
    description:
      "My Shop est un projet de groupe réalisé au cours de la formation We.Code (Epitech) avec PHP natif. Il nous a permis de consolider les bases du développement web côté serveur, le travail collaboratif en équipe et la structuration d'une application sans framework.",
    features: [],
    technologies: ["PHP"],
    image: "/medias/images/MyShop.png",
    video: "/medias/videos/Myshop.mp4",
    github: "",
    demo: "",
  },

  {
    title: "FREEAD",
    category: "Web",
    context: "Projet de groupe · Formation We.Code",
    summary:
      "Plateforme de publication d'articles réalisée en équipe lors de la formation We.Code.",
    description:
      "Freead est une plateforme de publication d'articles réalisée en groupe au cours de la formation We.Code (Epitech). Elle permet de publier et de gérer des articles avec authentification des utilisateurs et validation des données côté serveur.",
    features: [
      "Ajout, modification et suppression d'articles",
      "Authentification des utilisateurs",
      "Validation des données côté serveur",
    ],
    technologies: ["Laravel", "JavaScript", "Tailwind CSS"],
    image: "/medias/images/Freead.png",
    video: "/medias/videos/Freead.mp4",
    github: "",
    demo: "",
  },
];

// Section "Contact"
// ⚠ Ces informations seront visibles publiquement sur ton site.
export const contact = {
  intro:
    "Un projet web ou mobile, une opportunité ou simplement une question ? N'hésitez pas à m'écrire, je vous répondrai dans les plus brefs délais.",
  email: "mansogbe.bamba@epitech.eu",
  phone: "+225 05 54 21 99 29",
  location: "Abidjan, Côte d'Ivoire",
  // Lien complet de ton profil LinkedIn (la carte s'affiche dès que le lien est rempli)
  linkedin: "https://www.linkedin.com/in/masso-bamba-301a25303",
  // Numéro WhatsApp avec l'indicatif du pays (vérifie que c'est bien le bon numéro)
  whatsapp: "+225 05 54 21 99 29",
  // Message prérempli quand un visiteur ouvre la discussion
  whatsappMessage: "Bonjour Bamba, j'ai vu votre portfolio et j'aimerais échanger avec vous.",
  // Clé Web3Forms (gratuite) pour recevoir les messages directement par email : https://web3forms.com
  // Tant qu'elle est vide, le formulaire ouvre la messagerie du visiteur avec le message prérempli.
  web3formsKey: "d56f41c4-a952-4af9-a179-1e111a6ccd9b",
};
