import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { PLATFORM_LIST } from "@/data/platforms";
import { SCENARIOS } from "@/data/scenarios";
import { COMPARISON_PAIRS } from "@/data/comparisons";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_CONFIG.url}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...(["zh", "es", "de", "fr"] as const).map((lang) => ({
      url: `${SITE_CONFIG.url}/${lang}/`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    {
      url: `${SITE_CONFIG.url}/compare/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/bulk-calculator/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/statement-audit/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/profit-lab/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/fee-history/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_CONFIG.url}/about/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_CONFIG.url}/privacy-policy/`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_CONFIG.url}/terms-of-service/`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_CONFIG.url}/disclaimer/`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_CONFIG.url}/contact/`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const calculatorRoutes: MetadataRoute.Sitemap = PLATFORM_LIST.map((p) => ({
    url: `${SITE_CONFIG.url}/calculators/${p.slug}/`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const scenarioRoutes: MetadataRoute.Sitemap = SCENARIOS.map((s) => ({
    url: `${SITE_CONFIG.url}/calculators/${s.slug}/`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const comparisonRoutes: MetadataRoute.Sitemap = COMPARISON_PAIRS.map(
    (pair) => ({
      url: `${SITE_CONFIG.url}/compare/${pair.slug}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [
    ...staticRoutes,
    ...calculatorRoutes,
    ...scenarioRoutes,
    ...comparisonRoutes,
  ];
}
