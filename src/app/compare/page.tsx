import { MultiPlatformCompare } from "@/components/MultiPlatformCompare";
import { PriceBandHeatmap } from "@/components/PriceBandHeatmap";
import {
  CompareGuidesGrid,
  CompareHubHeader,
} from "@/components/LocalizedChrome";
import { COMPARISON_PAIRS } from "@/data/comparisons";
import {
  buildBreadcrumbSchema,
  buildMetadata,
  buildWebApplicationSchema,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/config/site";

export const metadata = buildMetadata({
  title:
    "Compare Marketplace Seller Fees Across 15 US & UK Platforms + Price-Band Heatmap (2027)",
  description:
    "Enter your item cost, sale price, and shipping once to compare 2027 seller fees and net profit across 10 US ($) and 5 UK (£) marketplaces side-by-side, plus an interactive $12–$2,000 winner heatmap.",
  path: "/compare/",
});

export default function CompareHubPage() {
  const webAppSchema = buildWebApplicationSchema({
    name: `${SITE_CONFIG.name} Multi-Platform Profit Comparison Matrix`,
    description:
      "Compare 2027 e-commerce seller fees and take-home profit across 12 US and UK marketplaces side-by-side.",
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
        <CompareHubHeader />

        <MultiPlatformCompare />

        <PriceBandHeatmap />

        <CompareGuidesGrid pairs={COMPARISON_PAIRS} />
      </div>
    </>
  );
}
