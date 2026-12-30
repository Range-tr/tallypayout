import { notFound } from "next/navigation";
import { COMPARISON_PAIRS, getComparisonBySlug } from "@/data/comparisons";
import { getPlatformById } from "@/data/platforms";
import { MultiPlatformCompare } from "@/components/MultiPlatformCompare";
import { FaqSection } from "@/components/FaqSection";
import {
  PairComparisonChrome,
  PairComparisonDetails,
} from "@/components/LocalizedChrome";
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
        <PairComparisonChrome
          pair={pair}
          platformA={platformA}
          platformB={platformB}
        />

        <MultiPlatformCompare
          platformIds={[platformA.id, platformB.id]}
          defaultSalePrice={pair.defaultSalePrice}
          defaultBuyerShipping={pair.defaultBuyerShipping}
          defaultSellerShipping={pair.defaultSellerShipping}
          defaultItemCost={pair.defaultItemCost}
          compact
        />

        <PairComparisonDetails
          pair={pair}
          platformA={platformA}
          platformB={platformB}
        />

        {pair.faqs.length > 0 && (
          <FaqSection
            subjectName={`${platformA.shortName} vs. ${platformB.shortName}`}
            faqs={pair.faqs}
          />
        )}
      </div>
    </>
  );
}
