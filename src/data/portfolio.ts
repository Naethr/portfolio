export type ProjectLink = {
  label: string;
  href: string;
};

export const projectCollections = [
  { id: "personal", title: { fr: "Projets personnels", en: "Personal Projects" } },
  { id: "external", title: { fr: "Réalisations externes", en: "External Projects" } },
] as const;

export type Project = {
  collection: (typeof projectCollections)[number]["id"];
  details?: { fr: string; en: string };
  slug: string;
  name: string;
  tagline: { fr: string; en: string };
  category: { fr: string; en: string };
  description: { fr: string; en: string };
  technologies: string[];
  screenshot?: { src: string; width: number; height: number; alt: { fr: string; en: string } };
  thumbnail?: { src: string; width: number; height: number };
  placeholder?: "portfolio" | "code" | "editorial";
  githubUrl?: string;
  liveUrl?: string;
  comingSoon?: boolean;
};

export const navigationLinks: ProjectLink[] = [
  { label: "Projets", href: "#projets" },
  { label: "Stack", href: "#stack" },
  { label: "À propos", href: "#profil" },
  { label: "Mon parcours", href: "#parcours" },
];

export const rotatingTechnologies = [
  "Ruby on Rails",
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "NestJS",
  "Tailwind CSS",
];

export const skillGroups = [
  {
    title: "Front",
    description: "Interfaces rapides, lisibles et pensées pour durer.",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Motion"],
  },
  {
    title: "Back",
    description: "Architecture pragmatique, API propres et logique métier claire.",
    items: ["Ruby on Rails", "Node.js", "Express.js", "PostgreSQL", "REST API"],
  },
  {
    title: "Qualité",
    description: "Des livraisons stables avec une vraie attention au détail.",
    items: ["Performance", "Accessibilité", "SEO", "UI systems", "Code review"],
  },
];

export const projects: Project[] = [
  {
    slug: "snipstack",
    collection: "personal",
    name: "SnipStack",
    tagline: { fr: "Organiser et retrouver ses extraits de code.", en: "Organize and find your code snippets." },
    category: { fr: "Outil de développement", en: "Developer tool" },
    description: {
      fr: "Application de gestion de snippets permettant d’organiser et de retrouver des extraits de code.",
      en: "Application for managing code snippets, designed to organize and retrieve reusable code.",
    },
    technologies: ["Ruby on Rails", "React", "TypeScript", "Vite"],
    screenshot: {
      src: "/images/snipstack.png",
      width: 1409,
      height: 941,
      alt: {
        fr: "Capture de l’application SnipStack",
        en: "Screenshot of the SnipStack application",
      },
    },
    githubUrl: "https://github.com/Naethr/SnipStack",
  },
  {
    slug: "sokwak.com",
    collection: "personal",
    name: "Sokwak AI",
    tagline: { fr: "Explorer un assistant pour apprendre à raisonner en code.", en: "Explore an assistant for learning to reason through code." },
    category: { fr: "Application pédagogique", en: "Learning application" },
    description: {
      fr: "Prototype d’interface pour un assistant pédagogique visant à guider le raisonnement plutôt qu’à fournir la solution.",
      en: "Prototype interface for a learning assistant intended to guide reasoning rather than provide answers.",
    },
    technologies: ["Express.js", "React", "Next.js", "TypeScript"],
    screenshot: {
      src: "/images/sokwak.png",
      width: 1004,
      height: 679,
      alt: {
        fr: "Interface de saisie du prototype Sokwak AI, avec indication qu’un modèle sera disponible ultérieurement",
        en: "Sokwak AI prototype input screen, noting that a model will be available later",
      },
    },
    comingSoon: true,
  },
  {
    slug: "portfolio-l-huguin",
    collection: "external",
    name: "Portfolio L. Huguin",
    tagline: { fr: "Mettre en valeur le travail d’une graphiste.", en: "Showcase a graphic designer’s work." },
    category: { fr: "Site vitrine / Portfolio", en: "Showcase / Portfolio" },
    description: {
      fr: "Portfolio personnel destiné à présenter des projets de graphisme et de communication, avec une gestion des contenus via une interface d’administration.",
      en: "Personal portfolio showcasing graphic design and communication projects, with content management through an administration interface.",
    },
    technologies: ["Ruby on Rails", "ActiveRecord", "PostgreSQL", "React"],
    screenshot: {
      src: "/images/portfolio_lh.png",
      width: 1432,
      height: 891,
      alt: {
        fr: "Capture du portfolio de L. Huguin",
        en: "Screenshot of L. Huguin's portfolio",
      },
    },
    comingSoon: true,
  },
  {
    slug: "questonaut",
    collection: "personal",
    name: "Questonaut",
    tagline: { fr: "Suivre ses habitudes et atteindre ses objectifs.", en: "Build habits and work toward your goals." },
    category: { fr: "Suivi d’habitudes", en: "Habit tracker" },
    description: {
      fr: "Un tracker d’habitudes gamifié pour rendre ludique le fait de se tenir à ses objectifs quotidiens.",
      en: "A gamified habit tracker that makes sticking to daily goals more engaging.",
    },
    technologies: ["Ruby on Rails", "Hotwire", "Stimulus", "JavaScript"],
    screenshot: {
      src: "/images/questonaut.png",
      width: 1345,
      height: 940,
      alt: {
        fr: "Tableau de bord de Questonaut avec missions, progression et badges",
        en: "Questonaut dashboard with missions, progress and badges",
      },
    },
    githubUrl: "https://github.com/Naethr/questonaut_habit_tracker_app",
  },
  {
    slug: "portfolio",
    collection: "personal",
    name: "Portfolio",
    tagline: { fr: "Découvrir mon univers de développeur.", en: "Discover my world as a developer." },
    thumbnail: { src: "/images/portfolio-index.jpg", width: 1440, height: 1000 },
    category: { fr: "Portfolio personnel", en: "Personal portfolio" },
    description: {
      fr: "Le portfolio que vous consultez actuellement.",
      en: "The portfolio you are currently browsing.",
    },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    placeholder: "portfolio",
    githubUrl: "https://github.com/Naethr/portfolio",
  },
  {
    slug: "seos-france",
    collection: "external",
    name: "SEOS France",
    tagline: { fr: "Partager ses savoir-faire et s’entraider.", en: "Share your skills and help each other." },
    category: { fr: "Projet collaboratif · Fin de stage", en: "Collaborative project · End of internship" },
    description: {
      fr: "Refonte collaborative de SEOS, une plateforme d’échange de services gratuits, de partage de savoir-faire et d’entraide.",
      en: "Collaborative redesign of SEOS, a platform for free service exchanges, skill sharing, and mutual assistance.",
    },
    details: {
      fr: "Projet collaboratif réalisé en fin de stage, consacré à la refonte du site SEOS. Cette plateforme favorise le partage de savoir-faire, les coups de main et les échanges de services gratuits entre ses utilisateurs.",
      en: "A collaborative end-of-internship project focused on redesigning SEOS, a platform that encourages skill sharing, mutual assistance, and free service exchanges between users.",
    },
    technologies: ["Ruby on Rails"],
    screenshot: {
      src: "/images/seos.webp",
      width: 1280,
      height: 610,
      alt: { fr: "Page d’accueil de SEOS France", en: "SEOS France home page" },
    },
    comingSoon: true,
  },
];

export const socialLinks: ProjectLink[] = [
  { label: "GitHub", href: "https://github.com/Naethr" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/th%C3%A9o-villalba-52a7343a3/" },
  { label: "Email", href: "mailto:theovbpro@gmail.com" },
];
