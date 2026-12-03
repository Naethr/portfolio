import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://theovillalba.dev" },
    { url: "https://theovillalba.dev/mentions-legales" },
    { url: "https://theovillalba.dev/confidentialite" },
    { url: "https://theovillalba.dev/en/legal-notice" },
    { url: "https://theovillalba.dev/en/privacy-policy" },
  ];
}
