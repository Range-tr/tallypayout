import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Lightbulb,
  Scale,
} from "lucide-react";
import {
  getPlatformById,
  getPlatformBySlug,
  PLATFORM_LIST,
} from "@/data/platforms";
import { getScenarioBySlug, SCENARIOS } from "@/data/scenarios";
import { COMPARISON_PAIRS } from "@/data/comparisons";
import { FeeCalculator } from "@/components/FeeCalculator";
import { EmbedWidgetBox } from "@/components/EmbedWidgetBox";
import { FeeHistoryTimeline } from "@/components/FeeHistoryTimeline";
import { PlatformBadge } from "@/components/PlatformBadge";
import { FaqSection } from "@/components/FaqSection";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildWebApplicationSchema,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...PLATFORM_LIST.map((p) => ({ slug: p.slug })),
    ...SCENARIOS.map((s) => ({ slug: s.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const scenario = getScenarioBySlug(slug);
  if (scenario) {
    return buildMetadata({
      title: scenario.seoTitle,
      description: scenario.seoDescription,
      path: `/calculators/${scenario.slug}/`,
    });
  }

  const platform = getPlatformBySlug(slug);
  if (!platform) return {};

  return buildMetadata({
    title: platform.seoTitle,
    description: platform.seoDescription,
    path: `/calculators/${platform.slug}/`,
  });
}

export default async function CalculatorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const scenario = getScenarioBySlug(slug);
  const platform = scenario
    ? getPlatformById(scenario.platformId)
    : getPlatformBySlug(slug);

  if (!platform) {
    notFound();
  }

  const pageTitle = scenario
    ? scenario.title
    : `${platform.name} Fee & Profit Calculator`;
  const pageSubtitle = scenario ? scenario.heroSubtitle : platform.tagline;
  const faqs = scenario ? [...scenario.faqs, ...platform.faqs] : platform.faqs;
  const path = `/calculators/${slug}/`;

  const relatedComparisons = COMPARISON_PAIRS.filter(
    (c) => c.platformA === platform.id || c.platformB === platform.id
  );
  const otherPlatforms = PLATFORM_LIST.filter((p) => p.id !== platform.id);

  const webAppSchema = buildWebApplicationSchema({
    name: pageTitle,
    description: pageSubtitle,
    path,
  });
  const faqSchema = buildFaqSchema(faqs);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Calculators", path: "/#calculators" },
    { name: pageTitle, path },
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

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-[0.8125rem] flex-wrap"
          style={{ color: "var(--label-2)" }}
        >
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/#calculators" className="hover:underline">
            Calculators
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium" style={{ color: "var(--label)" }}>
            {pageTitle}
          </span>
        </nav>

        {/* Clean Page Header */}
        <header className="flex items-center gap-4">
          <PlatformBadge platform={platform} size="lg" />
          <div className="space-y-1">
            <h1
              className="text-[1.875rem] sm:text-[2.375rem] font-bold tracking-[-0.02em] leading-[1.12]"
              style={{ color: "var(--label)" }}
            >
              {pageTitle}
            </h1>
            <p
              className="text-[0.9375rem]"
              style={{ color: "var(--label-2)" }}
            >
              {platform.shortRateSummary} · 2026 {platform.country} Schedule
            </p>
          </div>
        </header>

        {/* Interactive Calculator */}
        <FeeCalculator
          platform={platform}
          initialValues={scenario?.defaults}
        />

        {/* Free Blog Embed Widget Snippet */}
        <EmbedWidgetBox slug={platform.slug} platformName={platform.name} />

        {/* Scenario-Specific Insight Box */}
        {scenario && (
          <section className="apple-card p-6 space-y-2">
            <h2
              className="text-[1.0625rem] font-semibold"
              style={{ color: "var(--label)" }}
            >
              {scenario.scenarioCalloutTitle}
            </h2>
            <p
              className="text-[0.9375rem] leading-relaxed"
              style={{ color: "var(--label-2)" }}
            >
              {scenario.scenarioCalloutBody}
            </p>
          </section>
        )}

        {/* Official 2026 Fee Schedule Table */}
        <section className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-4">
            <div>
              <h2
                className="text-[1.25rem] font-bold tracking-[-0.015em]"
                style={{ color: "var(--label)" }}
              >
                2026 {platform.name} Official Fee Breakdown
              </h2>
              <p
                className="mt-0.5 text-[0.8125rem]"
                style={{ color: "var(--label-2)" }}
              >
                Reference: {platform.officialFeeRefLabel}
              </p>
            </div>
            <Link
              href="/compare/"
              className="inline-flex items-center gap-1.5 text-[0.875rem] font-semibold hover:underline"
              style={{ color: "var(--accent-text)" }}
            >
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              Compare {platform.shortName} vs. Other Platforms
            </Link>
          </div>

          <div className="apple-card overflow-x-auto">
            <table className="w-full text-left border-collapse text-[0.875rem]">
              <thead>
                <tr
                  className="text-[0.75rem] font-semibold uppercase tracking-[0.03em]"
                  style={{
                    color: "var(--label-2)",
                    borderBottom: "0.5px solid var(--separator)",
                  }}
                >
                  <th className="py-3.5 px-5">Fee Type</th>
                  <th className="py-3.5 px-4">2026 Rate</th>
                  <th className="py-3.5 px-4">Applies To</th>
                  <th className="py-3.5 px-5">Key Details</th>
                </tr>
              </thead>
              <tbody>
                {platform.feeScheduleTable.map((row, idx) => (
                  <tr
                    key={idx}
                    className={idx > 0 ? "apple-row-divider" : ""}
                  >
                    <td
                      className="py-4 px-5 font-semibold"
                      style={{ color: "var(--label)" }}
                    >
                      {row.feeName}
                    </td>
                    <td
                      className="py-4 px-4 font-bold whitespace-nowrap"
                      style={{ color: "var(--accent-text)" }}
                    >
                      {row.rateDisplay}
                    </td>
                    <td
                      className="py-4 px-4"
                      style={{ color: "var(--label)" }}
                    >
                      {row.appliesTo}
                    </td>
                    <td
                      className="py-4 px-5 text-[0.8125rem] leading-relaxed"
                      style={{ color: "var(--label-2)" }}
                    >
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Historical Fee Change Timeline (NEW!) */}
        <FeeHistoryTimeline
          platformId={platform.id}
          platformName={platform.name}
        />

        {/* Formula Breakdown + Seller Tips */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="apple-card p-6 space-y-4">
            <div
              className="flex items-center gap-2"
              style={{ color: "var(--label)" }}
            >
              <BookOpen
                className="h-5 w-5"
                style={{ color: "var(--accent-text)" }}
                aria-hidden="true"
              />
              <h2 className="text-[1.0625rem] font-bold">
                Step-by-Step {platform.shortName} Fee Formula
              </h2>
            </div>
            <ol className="space-y-3 text-[0.875rem]">
              {platform.formulaSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[0.75rem] font-semibold"
                    style={{
                      background: "var(--fill-2)",
                      color: "var(--label)",
                    }}
                  >
                    {idx + 1}
                  </span>
                  <span
                    className="leading-relaxed"
                    style={{ color: "var(--label-2)" }}
                  >
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section className="apple-card p-6 space-y-4">
            <div
              className="flex items-center gap-2"
              style={{ color: "var(--label)" }}
            >
              <Lightbulb
                className="h-5 w-5"
                style={{ color: "var(--orange-text)" }}
                aria-hidden="true"
              />
              <h2 className="text-[1.0625rem] font-bold">
                Practical Margin Tips for {platform.shortName} Sellers
              </h2>
            </div>
            <ul className="space-y-3 text-[0.875rem]">
              {platform.tips.map((tip, idx) => (
                <li
                  key={idx}
                  className="rounded-[14px] p-4 leading-relaxed"
                  style={{
                    background: "var(--bg-2)",
                    color: "var(--label-2)",
                  }}
                >
                  {tip}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Real-World Worked Examples */}
        <section className="space-y-3">
          <h2
            className="px-4 text-[1.25rem] font-bold tracking-[-0.015em]"
            style={{ color: "var(--label)" }}
          >
            Real-World {platform.shortName} Pricing Examples
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {platform.workedExamples.map((ex, idx) => (
              <div key={idx} className="apple-card p-5 space-y-3">
                <h3
                  className="font-semibold text-[0.9375rem]"
                  style={{ color: "var(--label)" }}
                >
                  {ex.title}
                </h3>
                <div
                  className="flex flex-wrap gap-2 text-[0.75rem] font-medium tabular-nums"
                  style={{ color: "var(--label)" }}
                >
                  <span
                    className="rounded-[8px] px-2.5 py-1"
                    style={{ background: "var(--bg-2)" }}
                  >
                    Price: {platform.currencySymbol}
                    {ex.salePrice.toFixed(2)}
                  </span>
                  <span
                    className="rounded-[8px] px-2.5 py-1"
                    style={{ background: "var(--bg-2)" }}
                  >
                    Buyer Ship: {platform.currencySymbol}
                    {ex.buyerShipping.toFixed(2)}
                  </span>
                  <span
                    className="rounded-[8px] px-2.5 py-1"
                    style={{ background: "var(--bg-2)" }}
                  >
                    COGS: {platform.currencySymbol}
                    {ex.itemCost.toFixed(2)}
                  </span>
                </div>
                <p
                  className="text-[0.875rem] leading-relaxed"
                  style={{ color: "var(--label-2)" }}
                >
                  {ex.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <FaqSection
          title={`${platform.shortName} Seller Fee FAQs (2026)`}
          faqs={faqs}
        />

        {/* Related Comparisons & Other Calculators */}
        <section className="space-y-4">
          {relatedComparisons.length > 0 && (
            <div className="apple-card p-6 space-y-3">
              <h2
                className="text-[1rem] font-bold"
                style={{ color: "var(--label)" }}
              >
                Compare {platform.shortName} Against Other Marketplaces
              </h2>
              <div className="flex flex-wrap gap-2">
                {relatedComparisons.map((pair) => (
                  <Link
                    key={pair.slug}
                    href={`/compare/${pair.slug}/`}
                    className="apple-btn apple-btn--tinted !min-h-[38px] !px-3.5 !text-[0.8125rem] !rounded-[10px]"
                  >
                    {pair.headline}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="apple-card p-6 space-y-3">
            <h2
              className="text-[1rem] font-bold"
              style={{ color: "var(--label)" }}
            >
              Explore Other 2026 Fee Calculators
            </h2>
            <div className="flex flex-wrap gap-2">
              {otherPlatforms.map((p) => (
                <Link
                  key={p.id}
                  href={`/calculators/${p.slug}/`}
                  className="inline-flex items-center gap-2 min-h-[40px] rounded-[12px] px-3 py-1.5 text-[0.8125rem] font-semibold transition-opacity hover:opacity-80"
                  style={{
                    background: "var(--bg-2)",
                    color: "var(--label)",
                  }}
                >
                  <PlatformBadge platform={p} size="sm" />
                  {p.shortName}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
