import { notFound } from "next/navigation";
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
import { FaqSection } from "@/components/FaqSection";
import {
  CalculatorPageHeader,
  CalculatorReferenceSections,
} from "@/components/LocalizedChrome";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildWebApplicationSchema,
} from "@/lib/seo";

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
        <CalculatorPageHeader
          platform={platform}
          pageTitle={pageTitle}
          isScenario={Boolean(scenario)}
        />

        {/* Interactive Calculator */}
        <FeeCalculator platform={platform} initialValues={scenario?.defaults} />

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

        {/* Historical Fee Change Timeline */}
        <FeeHistoryTimeline
          platformId={platform.id}
          platformName={platform.name}
        />

        {/* Official Fee Breakdown, Formula, Tips, Examples, Related Links */}
        <CalculatorReferenceSections
          platform={platform}
          relatedComparisons={relatedComparisons}
          otherPlatforms={otherPlatforms}
        />

        {/* FAQs */}
        <FaqSection subjectName={platform.shortName} faqs={faqs} />
      </div>
    </>
  );
}
