import type { Metadata } from "next";
import { LegalPage } from "@/components/portfolio/legal-page";

const title = "Mentions légales";
const description = "Informations légales du portfolio personnel de Théo VILLALBA.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/mentions-legales",
    languages: { fr: "/mentions-legales", en: "/en/legal-notice" },
  },
  openGraph: {
    title: `${title} | Théo Villalba`,
    description,
    url: "/mentions-legales",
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
};

export default function Page() {
  return <LegalPage language="fr" kind="notice" />;
}
