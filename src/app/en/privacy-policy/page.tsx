import type { Metadata } from "next";
import { LegalPage } from "@/components/portfolio/legal-page";

const title = "Privacy Policy";
const description = "Privacy information for Théo VILLALBA’s personal portfolio.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/en/privacy-policy",
    languages: { fr: "/confidentialite", en: "/en/privacy-policy" },
  },
  openGraph: {
    title: `${title} | Théo Villalba`,
    description,
    url: "/en/privacy-policy",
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
  return <LegalPage language="en" kind="privacy" />;
}
