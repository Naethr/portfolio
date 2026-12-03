import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "../fonts/Inter-Latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

const spaceGrotesk = localFont({
  src: "../fonts/SpaceGrotesk-Latin.woff2",
  weight: "300 700",
  variable: "--font-space-grotesk",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://theovillalba.dev"),
  title: {
    default: "Théo Villalba | Développeur Fullstack & IA à Lyon",
    template: "%s | Théo Villalba",
  },
  description:
    "Théo Villalba, développeur Fullstack & IA à Lyon. Découvrez mes projets d’applications web avec Ruby on Rails, React et Next.js, ainsi que mon parcours.",
  openGraph: {
    title: "Théo Villalba | Développeur Fullstack & IA à Lyon",
    description:
      "Théo Villalba, développeur Fullstack & IA à Lyon. Découvrez mes projets d’applications web avec Ruby on Rails, React et Next.js, ainsi que mon parcours.",
    url: "/",
    type: "website",
    locale: "fr_FR",
    siteName: "Portfolio Théo Villalba",
    images: [
      {
        url: "/images/portfolio-index.jpg",
        width: 1440,
        height: 1000,
        alt: "Théo Villalba — Développeur Fullstack & IA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#0D1C17",
};

const themeInitScript = `
(() => {
  try {
    const path = window.location.pathname;
    const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
    document.documentElement.lang = path.startsWith("/en/") ? "en" : path === "/"
      ? (requestedLanguage === "en" || requestedLanguage === "fr" ? requestedLanguage : window.localStorage.getItem("portfolio-language") === "en" ? "en" : "fr")
      : "fr";
  } catch {
    document.documentElement.lang = "fr";
  }
  try {
    const storedTheme = window.localStorage.getItem("portfolio-theme");
    const theme = storedTheme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch {
    document.documentElement.dataset.theme = "dark";
    document.documentElement.style.colorScheme = "dark";
  }
})();
`;

// Arm only the portfolio, before its HTML can paint. Without this script the
// server content is visible. A stalled/failed hydration always fails open.
const portfolioIntroScript = `
(() => {
  const root = document.documentElement;
  if (location.pathname !== "/" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.dataset.portfolioIntro = "pending";
  const release = () => {
    root.dataset.portfolioIntro = "done";
    document.dispatchEvent(new Event("portfolio-intro-complete"));
  };
  const pending = setTimeout(() => {
    if (root.dataset.portfolioIntro === "pending") release();
  }, 2500);
  const watchdog = setTimeout(release, 8500);
  document.addEventListener("portfolio-intro-complete", () => {
    clearTimeout(pending);
    clearTimeout(watchdog);
  }, { once: true });
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: portfolioIntroScript }} />
      </head>
      <body className="min-h-full font-sans">
        <a href="#content" className="skip-link">
          Aller au contenu
        </a>
        <div className="site-shell flex min-h-full flex-col">{children}</div>
      </body>
    </html>
  );
}
