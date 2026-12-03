import type { Metadata } from "next";
import { LegalPage } from "@/components/portfolio/legal-page";

const title = "Confidentialité";
const description = "Informations sur la confidentialité du portfolio de Théo VILLALBA.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/confidentialite",
    languages: { fr: "/confidentialite", en: "/en/privacy-policy" },
  },
  openGraph: {
    title: `${title} | Théo Villalba`,
    description,
    url: "/confidentialite",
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
  return <LegalPage language="fr" kind="privacy" />;
}
