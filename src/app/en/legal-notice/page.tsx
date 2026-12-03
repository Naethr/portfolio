import type { Metadata } from "next";
import { LegalPage } from "@/components/portfolio/legal-page";

const title = "Legal Notice";
const description = "Legal information for Théo VILLALBA’s personal portfolio.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/en/legal-notice",
    languages: { fr: "/mentions-legales", en: "/en/legal-notice" },
  },
  openGraph: {
    title: `${title} | Théo Villalba`,
    description,
    url: "/en/legal-notice",
    type: "website",
    locale: "en_US",
    siteName: "Portfolio Théo Villalba",
    images: [
      {
        url: "/images/portfolio-index.jpg",
        width: 1440,
        height: 1000,
        alt: "Théo Villalba — Full-Stack Developer & AI",
      },
    ],
  },
};

export default function Page() {
  return <LegalPage language="en" kind="notice" />;
}
