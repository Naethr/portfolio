import type { Metadata } from "next";
import { PortfolioShell } from "@/components/portfolio/portfolio-shell";
import { socialLinks } from "@/data/portfolio";
import { translations } from "@/data/translations";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: "https://theovillalba.dev",
  name: "Portfolio de Théo Villalba",
  mainEntity: {
    "@type": "Person",
    name: translations.fr.hero.headline,
    jobTitle: translations.fr.hero.role,
    url: "https://theovillalba.dev",
    image: "https://theovillalba.dev/images/Portrait.png",
    sameAs: socialLinks
      .filter(({ label }) => label === "GitHub" || label === "LinkedIn")
      .map(({ href }) => href),
    knowsAbout: ["Ruby on Rails", "React", "Next.js"],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
        }}
      />
      <PortfolioShell />
    </>
  );
}
