import { BulkSkuWorkbench } from "@/components/BulkSkuWorkbench";
import { BulkCalculatorHeader } from "@/components/LocalizedChrome";
import {
  buildBreadcrumbSchema,
  buildMetadata,
  buildWebApplicationSchema,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/config/site";

export const metadata = buildMetadata({
  title: "Bulk SKU Profit & CSV Pricing Calculator (12 US & UK Marketplaces)",
  description:
    "Upload or edit up to 500 SKUs locally in your browser. Batch-calculate 2026 marketplace fees, net profit, reverse target-margin prices, Max Ad CPA, and Break-Even ROAS, then export to Excel/CSV.",
  path: "/bulk-calculator/",
});

export default function BulkCalculatorPage() {
  const schema = buildWebApplicationSchema({
    name: `${SITE_CONFIG.name} Bulk SKU Profit & CSV Pricing Workbench`,
    description:
      "Browser-local CSV bulk profit calculator and target-margin reverse pricer for 12 US and UK e-commerce marketplaces.",
    path: "/bulk-calculator/",
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Bulk CSV Calculator", path: "/bulk-calculator/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <BulkCalculatorHeader />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <BulkSkuWorkbench />
      </div>
    </>
  );
}
