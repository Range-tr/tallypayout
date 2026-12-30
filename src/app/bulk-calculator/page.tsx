import Link from "next/link";
import { ChevronRight, FileSpreadsheet } from "lucide-react";
import { BulkSkuWorkbench } from "@/components/BulkSkuWorkbench";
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

      <div
        className="editorial-hero-bg"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 space-y-4">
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
              Bulk SKU Calculator
            </span>
          </nav>

          <header className="max-w-3xl space-y-2.5">
            <div
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.75rem] font-semibold"
              style={{
                background: "var(--bg-cell)",
                border: "1px solid var(--border-strong)",
                color: "var(--accent-text)",
              }}
            >
              <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
              CSV Import &amp; Excel Export • Auto-Saved Locally
            </div>
            <h1
              className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.025em] leading-[1.12]"
              style={{ color: "var(--label)" }}
            >
              Bulk SKU Profit &amp; Pricing Workbench
            </h1>
            <p
              className="text-[1rem] leading-relaxed"
              style={{ color: "var(--label-2)" }}
            >
              Drop in your product catalog CSV or edit rows inline to calculate
              2026 platform fees, reverse target-margin retail prices, Break-Even
              ROAS, and monthly portfolio profit across up to 500 SKUs at once.
            </p>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <BulkSkuWorkbench />
      </div>
    </>
  );
}
