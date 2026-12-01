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
  title: {
    default: "Théo Villalba | Développeur Web Fullstack",
    template: "%s | Théo Villalba",
  },
  description:
    "Développeur Web Fullstack. Découvrez mes projets et mon parcours.",
  keywords: [
    "Théo Villalba",
    "Développeur Web Fullstack",
    "Portfolio Next.js",
    "React",
    "Ruby on Rails",
    "Refonte frontend",
  ],
  openGraph: {
    title: "Théo Villalba | Développeur Web Fullstack",
    description:
      "Développeur Web Fullstack. Découvrez mes projets et mon parcours.",
    type: "website",
    locale: "fr_FR",
    siteName: "Portfolio Théo Villalba",
  },
  twitter: {
    card: "summary_large_image",
    title: "Théo Villalba | Développeur Web Fullstack",
    description:
      "Développeur Web Fullstack. Découvrez mes projets et mon parcours.",
  },
  robots: {
    index: true,
    follow: true,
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
