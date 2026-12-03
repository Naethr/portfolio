import { getTimelineItems, type TimelineMilestone } from "./timeline";

import {
  navigationLinks,
  projects,
  socialLinks,
  type Project,
  type ProjectLink,
} from "./portfolio";

export type Language = "fr" | "en";

type SkillCategory = "frontend" | "backend" | "database" | "tools" | "ai";

type SkillCopy = {
  id: string;
  name: string;
  category: SkillCategory;
  description: string;
  related: string[];
};

type StackCategoryCopy = {
  label: string;
  accent: string;
  soft: string;
};

export type PortfolioTranslations = {
  header: {
    navigationLabel: string;
    contactLabel: string;
    languageSwitchAriaLabel: string;
    languageSwitchText: string;
    themeSwitchToLightAriaLabel: string;
    themeSwitchToDarkAriaLabel: string;
  };
  mobileNav: {
    openLabel: string;
    closeLabel: string;
    navigationLabel: string;
    contactLabel: string;
  };
  navigationLinks: ProjectLink[];
  hero: {
    headline: string;
    role: string;
    introduction: string;
    projectsCta: string;
    contactCta: string;
    waypointsLabel: string;
    waypoints: {
      projects: string;
      skills: string;
      journey: string;
    };
  };
  about: {
    title: string;
    paragraphs: string[];
    questions: { question: string; answer: string }[];
  };
  timeline: {
    title: string;
    description: string;
    previousLabel: string;
    nextLabel: string;
    pauseLabel: string;
    playLabel: string;
    reducedMotionLabel: string;
    navigationLabel: string;
    interactionHint: string;
    items: TimelineMilestone[];
  };
  projectsSection: {
    title: string;
    description: string;
  };
  projectShowcase: {
    detailsLabel: string;
    closeDetailsLabel: string;
    technologyLabel: string;
    codeLinkLabel: string;
    liveLinkLabel: string;
    openScreenshotLabel: string;
    screenshotDialogLabel: string;
    closeScreenshotLabel: string;
    comingSoonLabel: string;
  };
  projects: Project[];
  stack: {
    section: {
      title: string;
      description: string;
    };
    categories: Record<SkillCategory, StackCategoryCopy>;
    relatedTechnologiesLabel: string;
    selectTechnologyAriaLabel: string;
    skills: SkillCopy[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    invitation: string;
    sendMessage: string;
    copyEmail: string;
    copied: string;
    copyError: string;
    linkedinHint: string;
    githubHint: string;
    newWindow: string;
  };
  footer: {
    sectionsLabel: string;
    professionalLabel: string;
    backTop: string;
    rights: string;
    trademarkNotice: string;
    socialLinks: ProjectLink[];
    legalLinks: ProjectLink[];
    navigationLabel: string;
  };
};

const frTimelineItems = getTimelineItems("fr");
const enTimelineItems = getTimelineItems("en");

const frSkills: SkillCopy[] = [
  {
    id: "react",
    name: "React",
    category: "frontend",
    description:
      "Utilisé pour construire des interfaces interactives, pilotées par composants et avec des frontières UI claires.",
    related: ["typescript", "javascript", "vite", "tailwind", "bootstrap", "nextjs"],
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    description:
      "React framework used to build production-ready web applications with routing, rendering and deployment workflows.",
    related: ["react", "javascript", "typescript", "vercel", "bootstrap", "tailwind"],
  },
  {
    id: "vite",
    name: "Vite",
    category: "frontend",
    description:
      "Outillage rapide pour développer des frontends modernes et produire des builds optimisés.",
    related: ["react", "typescript", "javascript"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "frontend",
    description:
      "Ajoute de la sûreté de typage et améliore la maintenabilité du code frontend comme backend.",
    related: ["react", "vite", "node", "nextjs"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "frontend",
    description:
      "Langage central des interfaces web dynamiques, de la logique applicative et de l’écosystème Node.js.",
    related: ["react", "node", "vite", "nextjs"],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "frontend",
    description:
      "Styling utility-first pour concevoir rapidement des interfaces responsive, cohérentes et faciles à ajuster.",
    related: ["react", "nextjs"],
  },
  {
    id: "bootstrap",
    name: "Bootstrap",
    category: "frontend",
    description:
      "Pratique pour assembler vite des layouts responsive et des patterns UI standards.",
    related: ["react", "nextjs"],
  },
  {
    id: "hotwire",
    name: "Hotwire",
    category: "frontend",
    description:
      "Frontend framework for building reactive Rails interfaces with minimal JavaScript.",
    related: ["rails"],
  },
  {
    id: "rails",
    name: "Ruby on Rails",
    category: "backend",
    description:
      "Framework backend productif pour créer des applications web structurées et livrer rapidement un MVP solide.",
    related: ["postgresql", "sqlite", "hotwire"],
  },
  {
    id: "node",
    name: "Node.js",
    category: "backend",
    description:
      "Runtime JavaScript utilisé pour les API, les services backend et l’outillage de développement.",
    related: ["express", "nestjs", "javascript", "typescript"],
  },
  {
    id: "express",
    name: "Express.js",
    category: "backend",
    description:
      "Framework minimal pour construire des API REST et de la logique serveur simple à maintenir.",
    related: ["node", "prisma"],
  },
  {
    id: "nestjs",
    name: "NestJS",
    category: "backend",
    description:
      "Framework Node.js structuré pour des architectures backend scalables avec TypeScript.",
    related: ["node", "prisma"],
  },
  {
    id: "sqlite",
    name: "SQLite",
    category: "database",
    description:
      "Base relationnelle légère, utile pour le développement local, les prototypes et les petits projets.",
    related: ["prisma", "rails"],
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "database",
    description:
      "Base relationnelle fiable, adaptée aux applications de production et aux données structurées.",
    related: ["prisma", "rails"],
  },
  {
    id: "prisma",
    name: "Prisma",
    category: "database",
    description:
      "ORM type-safe pour modéliser, interroger et maintenir des données relationnelles.",
    related: ["postgresql", "sqlite", "nestjs", "express"],
  },
  {
    id: "github",
    name: "GitHub",
    category: "tools",
    description:
      "Versioning, collaboration, suivi de projet et base du workflow de livraison.",
    related: ["vercel", "vscode"],
  },
  {
    id: "vscode",
    name: "VS Code",
    category: "tools",
    description:
      "Environnement principal pour écrire, déboguer et naviguer efficacement dans le code.",
    related: ["codex", "claude", "github"],
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "tools",
    description:
      "Plateforme de déploiement pour livrer rapidement le frontend et valider des previews propres.",
    related: ["github", "nextjs"],
  },
  {
    id: "codex",
    name: "Codex",
    category: "ai",
    description:
      "Workflow de développement assisté par IA pour accélérer l’implémentation, l’itération et la revue de code.",
    related: ["vscode"],
  },
  {
    id: "claude",
    name: "Claude",
    category: "ai",
    description:
      "Assistant IA d’Anthropic pour l’analyse et l’aide au développement.",
    related: ["vscode"],
  },
];

const enSkills: SkillCopy[] = [
  {
    id: "react",
    name: "React",
    category: "frontend",
    description:
      "Used to build interactive, component-driven interfaces with clear UI boundaries.",
    related: ["typescript", "javascript", "vite", "tailwind", "bootstrap", "nextjs"],
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    description:
      "React framework used to build production-ready web applications with routing, rendering and deployment workflows.",
    related: ["react", "javascript", "typescript", "vercel", "bootstrap", "tailwind"],
  },
  {
    id: "vite",
    name: "Vite",
    category: "frontend",
    description:
      "Fast tooling for developing modern frontends and producing optimized builds.",
    related: ["react", "typescript", "javascript"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "frontend",
    description:
      "Adds type safety and improves maintainability across frontend and backend code.",
    related: ["react", "vite", "node", "nextjs"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "frontend",
    description:
      "Core language for dynamic web interfaces, application logic and the Node.js ecosystem.",
    related: ["react", "node", "vite", "nextjs"],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "frontend",
    description:
      "Utility-first styling for quickly designing responsive, consistent and easy-to-adjust interfaces.",
    related: ["react", "nextjs"],
  },
  {
    id: "bootstrap",
    name: "Bootstrap",
    category: "frontend",
    description:
      "Useful for quickly assembling responsive layouts and standard UI patterns.",
    related: ["react", "nextjs"],
  },
  {
    id: "hotwire",
    name: "Hotwire",
    category: "frontend",
    description:
      "Frontend framework for building reactive Rails interfaces with minimal JavaScript.",
    related: ["rails"],
  },
  {
    id: "rails",
    name: "Ruby on Rails",
    category: "backend",
    description:
      "Productive backend framework for building structured web applications and shipping a solid MVP quickly.",
    related: ["postgresql", "sqlite", "hotwire"],
  },
  {
    id: "node",
    name: "Node.js",
    category: "backend",
    description:
      "JavaScript runtime used for APIs, backend services and development tooling.",
    related: ["express", "nestjs", "javascript", "typescript"],
  },
  {
    id: "express",
    name: "Express.js",
    category: "backend",
    description:
      "Minimal framework for building REST APIs and maintainable server-side logic.",
    related: ["node", "prisma"],
  },
  {
    id: "nestjs",
    name: "NestJS",
    category: "backend",
    description:
      "Structured Node.js framework for scalable backend architectures with TypeScript.",
    related: ["node", "prisma"],
  },
  {
    id: "sqlite",
    name: "SQLite",
    category: "database",
    description:
      "Lightweight relational database, useful for local development, prototypes and small projects.",
    related: ["prisma", "rails"],
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "database",
    description:
      "Reliable relational database suited to production applications and structured data.",
    related: ["prisma", "rails"],
  },
  {
    id: "prisma",
    name: "Prisma",
    category: "database",
    description:
      "Type-safe ORM for modeling, querying and maintaining relational data.",
    related: ["postgresql", "sqlite", "nestjs", "express"],
  },
  {
    id: "github",
    name: "GitHub",
    category: "tools",
    description:
      "Version control, collaboration, project tracking and the base of the delivery workflow.",
    related: ["vercel", "vscode"],
  },
  {
    id: "vscode",
    name: "VS Code",
    category: "tools",
    description:
      "Main environment for writing, debugging and navigating code efficiently.",
    related: ["codex", "claude", "github"],
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "tools",
    description:
      "Deployment platform for shipping frontend work quickly and validating clean previews.",
    related: ["github", "nextjs"],
  },
  {
    id: "codex",
    name: "Codex",
    category: "ai",
    description:
      "AI-assisted development workflow for speeding up implementation, iteration and code review.",
    related: ["vscode"],
  },
  {
    id: "claude",
    name: "Claude",
    category: "ai",
    description:
      "Anthropic’s AI assistant for analysis and development support.",
    related: ["vscode"],
  },
];

const categoryColors: Record<SkillCategory, Pick<StackCategoryCopy, "accent" | "soft">> = {
  frontend: {
    accent: "var(--skill-frontend)",
    soft: "var(--skill-frontend-soft)",
  },
  backend: {
    accent: "var(--skill-backend)",
    soft: "var(--skill-backend-soft)",
  },
  database: {
    accent: "var(--skill-database)",
    soft: "var(--skill-database-soft)",
  },
  tools: {
    accent: "var(--skill-tools)",
    soft: "var(--skill-tools-soft)",
  },
  ai: {
    accent: "var(--skill-ai)",
    soft: "var(--skill-ai-soft)",
  },
};

export const translations = {
  fr: {
    header: {
      navigationLabel: "Navigation principale",
      contactLabel: "Contact",
      languageSwitchAriaLabel: "Passer le site en anglais",
      languageSwitchText: "EN",
      themeSwitchToLightAriaLabel: "Passer au thème clair",
      themeSwitchToDarkAriaLabel: "Passer au thème sombre",
    },
    mobileNav: {
      openLabel: "Ouvrir le menu de navigation",
      closeLabel: "Fermer le menu de navigation",
      navigationLabel: "Navigation mobile",
      contactLabel: "Prendre contact",
    },
    navigationLinks,
    hero: {
      headline: "Théo Villalba",
      role: "Développeur Fullstack & IA",
      introduction:
        "J'aime coder, expérimenter et donner vie à de nouvelles idées.\nBienvenue sur mon site !",
      projectsCta: "Voir les projets",
      contactCta: "Me contacter",
      waypointsLabel: "Accès aux sections",
      waypoints: {
        projects: "Projets sélectionnés",
        skills: "Compétences",
        journey: "Parcours",
      },
    },
    about: {
      title: "Derrière l’écran",
      paragraphs: [
        "Pour moi, le développement est avant tout une façon de créer, de résoudre des problèmes et de donner vie à des idées.",
        "Curieux de nature, je m'intéresse autant au développement web qu'à l'intelligence artificielle et aux nouvelles technologies. J'aime découvrir de nouveaux outils, comprendre leurs possibilités et les mettre en pratique à travers mes projets.",
        "Ce qui me motive, c'est de construire des choses utiles, agréables à utiliser et pensées pour durer. J'apprécie autant le cheminement d'un projet que son résultat final."
      ],
      questions: [
        {
          "question": "Quelle est ta philosophie de développement ?",
          "answer": "Faire simple, sans faire simpliste. Je privilégie les solutions claires, maintenables et adaptées aux besoins réels d'un projet. J'aime construire progressivement, comprendre mes choix techniques et améliorer ce qui existe plutôt que d'ajouter de la complexité inutile."
        },
        {
          "question": "Comment concilies-tu créativité et rigueur technique ?",
          "answer": "J'aime expérimenter librement, explorer différentes idées et sortir des sentiers battus. Mais lorsqu'il s'agit de concrétiser ces idées, j'accorde une réelle importance à la qualité du code, aux performances et à l'expérience utilisateur. Pour moi, la rigueur technique n'est pas un frein à la créativité : c'est ce qui permet de lui donner vie durablement."
        },
        {
          "question": "Qu'apprécies-tu dans le travail en équipe ?",
          "answer": "Les échanges d'idées, le partage de connaissances et les retours constructifs. J'aime proposer des solutions, mais aussi remettre mes choix en question lorsqu'une meilleure approche se présente. Pour moi, un bon projet se construit aussi en apprenant des autres."
        }
      ],
    },
    timeline: {
      title: "Mon parcours",
      description: "Un chemin d’apprentissage, de projets et de pratique.",
      previousLabel: "Étape précédente",
      nextLabel: "Étape suivante",
      pauseLabel: "Suspendre le défilement",
      playLabel: "Reprendre le défilement",
      reducedMotionLabel: "Défilement automatique désactivé : mouvement réduit",
      navigationLabel: "Frise chronologique : utilisez les flèches gauche et droite",
      interactionHint: "Glissez ou utilisez les flèches. Pause au survol et au focus.",
      items: frTimelineItems,
    },
    projectsSection: {
      title: "Mes projets",
      description:
        "Des applications et des sites conçus avec attention, de l’interface à la logique métier.",
    },
    projectShowcase: {
      detailsLabel: "Voir les détails",
      closeDetailsLabel: "Fermer la fiche",
      technologyLabel: "Technologies",
      codeLinkLabel: "Voir sur GitHub",
      liveLinkLabel: "Voir le site",
      openScreenshotLabel: "Agrandir la capture",
      screenshotDialogLabel: "Capture agrandie",
      closeScreenshotLabel: "Fermer la capture",
      comingSoonLabel: "Lien à venir",
    },
    projects,
    stack: {
      section: {
        title: "Mes compétences",
        description:
          "Une vue connectée des technologies que j’utilise pour concevoir, construire et livrer des applications web modernes.",
      },
      categories: {
        frontend: { label: "Frontend", ...categoryColors.frontend },
        backend: { label: "Backend", ...categoryColors.backend },
        database: { label: "Base de données", ...categoryColors.database },
        tools: { label: "Outils & déploiement", ...categoryColors.tools },
        ai: { label: "Assistants IA", ...categoryColors.ai },
      },
      relatedTechnologiesLabel: "Technologies liées",
      selectTechnologyAriaLabel: "Sélectionner",
      skills: frSkills,
    },
    contact: {
      eyebrow: "Prenons contact",
      title: "Parlons de la suite.",
      description: "Un projet en tête, une opportunité professionnelle ou simplement envie de discuter tech ?",
      invitation: "Je serai ravi d'échanger avec vous.",
      sendMessage: "M'envoyer un message",
      copyEmail: "Copier l'adresse email",
      copied: "Adresse copiée",
      copyError: "Copie indisponible. Vous pouvez sélectionner l'adresse ci-dessus pour la copier manuellement.",
      linkedinHint: "Échangeons professionnellement",
      githubHint: "Explorez mon code",
      newWindow: " (nouvel onglet)",
    },
    footer: {
      sectionsLabel: "Sections du portfolio",
      professionalLabel: "Liens professionnels",
      backTop: "Retour en haut",
      rights: "© 2026 Théo Villalba. Tous droits réservés.",
      trademarkNotice:
        "Les marques, logos et noms de produits tiers appartiennent à leurs propriétaires respectifs.",
      socialLinks,
      legalLinks: [
        { label: "Mentions légales", href: "/mentions-legales" },
        { label: "Confidentialité", href: "/confidentialite" },
      ],
      navigationLabel: "Liens légaux et réseaux",
    },
  },
  en: {
    header: {
      navigationLabel: "Main navigation",
      contactLabel: "Contact",
      languageSwitchAriaLabel: "Switch website to French",
      languageSwitchText: "FR",
      themeSwitchToLightAriaLabel: "Switch to light theme",
      themeSwitchToDarkAriaLabel: "Switch to dark theme",
    },
    mobileNav: {
      openLabel: "Open navigation menu",
      closeLabel: "Close navigation menu",
      navigationLabel: "Mobile navigation",
      contactLabel: "Get in touch",
    },
    navigationLinks: [
      { label: "Projects", href: "#projets" },
      { label: "Stack", href: "#stack" },
      { label: "About", href: "#profil" },
      { label: "My journey", href: "#parcours" },
    ],
    hero: {
      headline: "Théo Villalba",
      role: "Full-Stack Developer & AI",
      introduction:
        "I enjoy coding, experimenting, and bringing new ideas to life.\nWelcome to my website!",
      projectsCta: "View projects",
      contactCta: "Contact me",
      waypointsLabel: "Section shortcuts",
      waypoints: {
        projects: "Selected projects",
        skills: "Skills",
        journey: "Journey",
      },
    },
    about: {
      title: "Behind the screen",
      paragraphs: [
        "For me, software development is first and foremost a way to create, solve problems, and bring ideas to life.",
        "Naturally curious, I'm just as interested in web development as I am in artificial intelligence and emerging technologies. I enjoy discovering new tools, understanding their potential, and putting them into practice through my projects.",
        "What motivates me is building useful things that are enjoyable to use and designed to last. I enjoy the process of developing a project just as much as the end result."
      ],
      questions: [
        {
          "question": "What is your development philosophy?",
          "answer": "Keep things simple without oversimplifying. I favour clear, maintainable solutions that meet the actual needs of a project. I like building incrementally, understanding my technical decisions, and improving what already exists rather than adding unnecessary complexity."
        },
        {
          "question": "How do you balance creativity and technical rigour?",
          "answer": "I enjoy experimenting freely, exploring different ideas, and thinking outside the box. But when it comes to bringing those ideas to life, I care deeply about code quality, performance, and user experience. To me, technical rigour doesn't limit creativity: it gives creative ideas a solid foundation to last."
        },
        {
          "question": "What do you enjoy about teamwork?",
          "answer": "Exchanging ideas, sharing knowledge, and receiving constructive feedback. I enjoy proposing solutions, but I'm also willing to reconsider my decisions when a better approach emerges. To me, building a successful project also means learning from others."
        }
      ],
    },
    timeline: {
      title: "My journey",
      description: "A path of learning, projects and hands-on practice.",
      previousLabel: "Previous milestone",
      nextLabel: "Next milestone",
      pauseLabel: "Pause scrolling",
      playLabel: "Resume scrolling",
      reducedMotionLabel: "Automatic scrolling disabled: reduced motion",
      navigationLabel: "Timeline: use the left and right arrow keys",
      interactionHint: "Swipe or use the arrows. Pauses on hover and keyboard focus.",
      items: enTimelineItems,
    },
    projectsSection: {
      title: "My projects",
      description:
        "Applications and websites built with care, from interface to business logic.",
    },
    projectShowcase: {
      detailsLabel: "View details",
      closeDetailsLabel: "Close details",
      technologyLabel: "Technologies",
      codeLinkLabel: "View on GitHub",
      liveLinkLabel: "View website",
      openScreenshotLabel: "Enlarge screenshot",
      screenshotDialogLabel: "Enlarged screenshot",
      closeScreenshotLabel: "Close screenshot",
      comingSoonLabel: "Coming soon",
    },
    projects,
    stack: {
      section: {
        title: "My Skills",
        description:
          "A connected view of the technologies I use to design, build and ship modern web applications.",
      },
      categories: {
        frontend: { label: "Frontend", ...categoryColors.frontend },
        backend: { label: "Backend", ...categoryColors.backend },
        database: { label: "Database", ...categoryColors.database },
        tools: { label: "Tools & deployment", ...categoryColors.tools },
        ai: { label: "AI assistants", ...categoryColors.ai },
      },
      relatedTechnologiesLabel: "Related technologies",
      selectTechnologyAriaLabel: "Select",
      skills: enSkills,
    },
    contact: {
      eyebrow: "Get in touch",
      title: "Let's talk about what's next.",
      description: "Have a project in mind, a career opportunity, or just feel like talking tech?",
      invitation: "I'd be happy to hear from you.",
      sendMessage: "Send me a message",
      copyEmail: "Copy email address",
      copied: "Email copied",
      copyError: "Copy unavailable. You can select the address above to copy it manually.",
      linkedinHint: "Let's connect professionally",
      githubHint: "Explore my code",
      newWindow: " (new tab)",
    },
    footer: {
      sectionsLabel: "Portfolio sections",
      professionalLabel: "Professional links",
      backTop: "Back to top",
      rights: "© 2026 Théo Villalba. All rights reserved.",
      trademarkNotice:
        "Third-party trademarks, logos and product names belong to their respective owners.",
      socialLinks,
      legalLinks: [
        { label: "Legal Notice", href: "/en/legal-notice" },
        { label: "Privacy Policy", href: "/en/privacy-policy" },
      ],
      navigationLabel: "Legal and social links",
    },
  },
} satisfies Record<Language, PortfolioTranslations>;
