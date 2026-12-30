import Link from "next/link";
import { ChevronRight, Scale } from "lucide-react";
import { MultiPlatformCompare } from "@/components/MultiPlatformCompare";
import { COMPARISON_PAIRS } from "@/data/comparisons";
import {
  buildBreadcrumbSchema,
  buildMetadata,
  buildWebApplicationSchema,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/config/site";

export const metadata = buildMetadata({
  title: "Compare Marketplace Seller Fees Across 12 US & UK Platforms (2026)",
  description:
    "Enter your item cost, sale price, and shipping once to compare 2026 seller fees and net profit across 8 US ($) and 4 UK (£) marketplaces side-by-side.",
  path: "/compare/",
});

export default function CompareHubPage() {
  const webAppSchema = buildWebApplicationSchema({
    name: `${SITE_CONFIG.name} Multi-Platform Profit Comparison Matrix`,
    description:
      "Compare 2026 e-commerce seller fees and take-home profit across 12 US and UK marketplaces side-by-side.",
    path: "/compare/",
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Compare Platforms", path: "/compare/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-[0.8125rem]"
          style={{ color: "var(--label-2)" }}
        >
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium" style={{ color: "var(--label)" }}>
            Compare Platforms
          </span>
        </nav>

        <header className="max-w-3xl space-y-3">
          <div
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.75rem] font-semibold"
            style={{
              background: "var(--fill-2)",
              color: "var(--accent-text)",
            }}
          >
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            12-Platform US &amp; UK Profit Matrix • 2026 Rates
          </div>
          <h1
            className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.025em] leading-[1.12]"
            style={{ color: "var(--label)" }}
          >
            Multi-Platform Seller Fee &amp; Profit Comparison
          </h1>
          <p
            className="text-[1rem] leading-relaxed"
            style={{ color: "var(--label-2)" }}
          >
            Wondering where a product makes the highest net profit? Enter your
            economics once to rank US ($) or UK (£) marketplaces side-by-side.
          </p>
        </header>

        <MultiPlatformCompare />

        <section className="space-y-3">
          <div className="px-2">
            <h2
              className="text-[1.25rem] font-bold tracking-[-0.015em]"
              style={{ color: "var(--label)" }}
            >
              Head-to-Head Marketplace Fee Guides
            </h2>
            <p
              className="mt-0.5 text-[0.875rem]"
              style={{ color: "var(--label-2)" }}
            >
              Deep-dive comparisons between the most frequently cross-listed
              platforms.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {COMPARISON_PAIRS.map((pair) => (
              <Link
                key={pair.slug}
                href={`/compare/${pair.slug}/`}
                className="apple-card group p-5 flex flex-col justify-between transition-transform duration-150 active:scale-[0.98]"
              >
                <div>
                  <h3
                    className="font-semibold text-[1rem]"
                    style={{ color: "var(--label)" }}
                  >
                    {pair.headline}
                  </h3>
                  <p
                    className="mt-1.5 text-[0.8125rem] leading-relaxed"
                    style={{ color: "var(--label-2)" }}
                  >
                    {pair.intro}
                  </p>
                </div>
                <span
                  className="mt-4 pt-3 apple-row-divider inline-flex items-center justify-between text-[0.8125rem] font-semibold"
                  style={{ color: "var(--accent-text)" }}
                >
                  Compare Side-by-Side
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
