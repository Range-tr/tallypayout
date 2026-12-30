import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, Scale } from "lucide-react";
import { COMPARISON_PAIRS, getComparisonBySlug } from "@/data/comparisons";
import { getPlatformById } from "@/data/platforms";
import { MultiPlatformCompare } from "@/components/MultiPlatformCompare";
import { PlatformBadge } from "@/components/PlatformBadge";
import { FaqSection } from "@/components/FaqSection";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildWebApplicationSchema,
} from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPARISON_PAIRS.map((pair) => ({ pair: pair.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pair: string }>;
}) {
  const { pair: slug } = await params;
  const pair = getComparisonBySlug(slug);
  if (!pair) return {};

  return buildMetadata({
    title: pair.seoTitle,
    description: pair.seoDescription,
    path: `/compare/${pair.slug}/`,
  });
}

export default async function PairComparisonPage({
  params,
}: {
  params: Promise<{ pair: string }>;
}) {
  const { pair: slug } = await params;
  const pair = getComparisonBySlug(slug);
  if (!pair) notFound();

  const platformA = getPlatformById(pair.platformA);
  const platformB = getPlatformById(pair.platformB);
  const path = `/compare/${pair.slug}/`;

  const webAppSchema = buildWebApplicationSchema({
    name: pair.headline,
    description: pair.seoDescription,
    path,
  });
  const faqSchema = buildFaqSchema(pair.faqs);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Compare", path: "/compare/" },
    { name: pair.headline, path },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-[0.8125rem] flex-wrap"
          style={{ color: "var(--label-2)" }}
        >
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/compare/" className="hover:underline">
            Compare
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium" style={{ color: "var(--label)" }}>
            {pair.headline}
          </span>
        </nav>

        <header className="space-y-3">
          <div className="flex items-center gap-2.5">
            <PlatformBadge platform={platformA} size="md" />
            <span
              className="text-[0.75rem] font-bold uppercase tracking-[0.08em]"
              style={{ color: "var(--label-2)" }}
            >
              VS
            </span>
            <PlatformBadge platform={platformB} size="md" />
          </div>
          <h1
            className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.025em] leading-[1.12]"
            style={{ color: "var(--label)" }}
          >
            {pair.headline}
          </h1>
          <p
            className="max-w-3xl text-[1rem] leading-relaxed"
            style={{ color: "var(--label-2)" }}
          >
            {pair.intro}
          </p>
        </header>

        <MultiPlatformCompare
          platformIds={[platformA.id, platformB.id]}
          defaultSalePrice={pair.defaultSalePrice}
          defaultBuyerShipping={pair.defaultBuyerShipping}
          defaultSellerShipping={pair.defaultSellerShipping}
          defaultItemCost={pair.defaultItemCost}
          compact
        />

        {/* Quick Verdict */}
        <section className="apple-card p-6 space-y-2">
          <div
            className="flex items-center gap-2 font-semibold text-[1rem]"
            style={{ color: "var(--label)" }}
          >
            <Scale
              className="h-5 w-5"
              style={{ color: "var(--accent-text)" }}
              aria-hidden="true"
            />
            2026 Fee Verdict: {platformA.shortName} vs. {platformB.shortName}
          </div>
          <p
            className="text-[0.9375rem] leading-relaxed"
            style={{ color: "var(--label-2)" }}
          >
            {pair.verdictSummary}
          </p>
        </section>

        {/* Side-by-side Official Fee Tables */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[platformA, platformB].map((plat) => (
            <div
              key={plat.id}
              className="apple-card p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-4">
                  <div className="flex items-center gap-2.5">
                    <PlatformBadge platform={plat} size="sm" />
                    <h2
                      className="text-[1.0625rem] font-bold"
                      style={{ color: "var(--label)" }}
                    >
                      {plat.name} Fees
                    </h2>
                  </div>
                  <Link
                    href={`/calculators/${plat.slug}/`}
                    className="text-[0.8125rem] font-semibold hover:underline inline-flex items-center gap-1"
                    style={{ color: "var(--accent-text)" }}
                  >
                    Full Calculator
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
                <div className="text-[0.875rem]">
                  {plat.feeScheduleTable.map((row, idx) => (
                    <div
                      key={idx}
                      className="py-3 flex items-start justify-between gap-3 apple-row-divider"
                    >
                      <div>
                        <span
                          className="font-semibold block"
                          style={{ color: "var(--label)" }}
                        >
                          {row.feeName}
                        </span>
                        <span
                          className="text-[0.75rem] block"
                          style={{ color: "var(--label-2)" }}
                        >
                          {row.appliesTo}
                        </span>
                      </div>
                      <span
                        className="font-bold text-right shrink-0"
                        style={{ color: "var(--accent-text)" }}
                      >
                        {row.rateDisplay}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div
                className="mt-4 pt-3 apple-row-divider text-[0.75rem]"
                style={{ color: "var(--label-2)" }}
              >
                Fee on buyer sales tax:{" "}
                <strong style={{ color: "var(--label)" }}>
                  {plat.chargesFeeOnSalesTax ? "Yes" : "No"}
                </strong>{" "}
                • Fee on buyer shipping:{" "}
                <strong style={{ color: "var(--label)" }}>
                  {plat.chargesFeeOnShipping ? "Yes" : "No"}
                </strong>
              </div>
            </div>
          ))}
        </section>

        {pair.faqs.length > 0 && (
          <FaqSection
            title={`${platformA.shortName} vs. ${platformB.shortName} FAQs`}
            faqs={pair.faqs}
          />
        )}

        <div className="apple-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2
              className="text-[1rem] font-bold"
              style={{ color: "var(--label)" }}
            >
              Want to compare across all 12 US &amp; UK marketplaces at once?
            </h2>
            <p
              className="text-[0.875rem] mt-0.5"
              style={{ color: "var(--label-2)" }}
            >
              Switch between US ($) and UK (£) profit matrices to see every
              platform ranked together.
            </p>
          </div>
          <Link
            href="/compare/"
            className="apple-btn apple-btn--tinted shrink-0"
          >
            Open Full Profit Matrix
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}
