import type { Metadata } from "next";
import { LocalizedHomeView } from "@/components/LocalizedHomeView";
import { buildWebApplicationSchema } from "@/lib/seo";
import { SITE_CONFIG } from "@/config/site";
import { TRANSLATIONS } from "@/i18n/translations";

export const metadata: Metadata = {
  title: TRANSLATIONS.en.hubSeoTitle,
  description: TRANSLATIONS.en.hubSeoDescription,
  alternates: {
    canonical: `${SITE_CONFIG.url}/`,
    languages: {
      en: `${SITE_CONFIG.url}/`,
      "zh-Hans": `${SITE_CONFIG.url}/zh/`,
      es: `${SITE_CONFIG.url}/es/`,
      de: `${SITE_CONFIG.url}/de/`,
      fr: `${SITE_CONFIG.url}/fr/`,
      "x-default": `${SITE_CONFIG.url}/`,
    },
  },
  openGraph: {
    title: TRANSLATIONS.en.hubSeoTitle,
    description: TRANSLATIONS.en.hubSeoDescription,
    url: `${SITE_CONFIG.url}/`,
    siteName: SITE_CONFIG.name,
    type: "website",
  },
};

export default function HomePage() {
  const schema = buildWebApplicationSchema({
    name: `${SITE_CONFIG.name} Seller Fee Calculator Matrix`,
    description: SITE_CONFIG.tagline,
    path: "/",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <LocalizedHomeView locale="en" />
    </>
  );
}
