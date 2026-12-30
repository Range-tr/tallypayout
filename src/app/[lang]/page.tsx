import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalizedHomeView } from "@/components/LocalizedHomeView";
import { isValidLocale, Locale, TRANSLATIONS } from "@/i18n/translations";
import { SITE_CONFIG } from "@/config/site";
import { buildWebApplicationSchema } from "@/lib/seo";

const STATIC_LANGS: Exclude<Locale, "en">[] = ["zh", "es", "de", "fr"];

export const dynamicParams = false;

export function generateStaticParams() {
  return STATIC_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang) || lang === "en") return {};

  const t = TRANSLATIONS[lang];
  const url = `${SITE_CONFIG.url}/${lang}/`;

  return {
    title: t.hubSeoTitle,
    description: t.hubSeoDescription,
    alternates: {
      canonical: url,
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
      title: t.hubSeoTitle,
      description: t.hubSeoDescription,
      url,
      siteName: SITE_CONFIG.name,
      type: "website",
    },
  };
}

export default async function LocalizedHubPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang) || lang === "en") {
    notFound();
  }

  const t = TRANSLATIONS[lang];
  const schema = buildWebApplicationSchema({
    name: t.hubSeoTitle,
    description: t.hubSeoDescription,
    path: `/${lang}/`,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <LocalizedHomeView locale={lang} />
    </>
  );
}
