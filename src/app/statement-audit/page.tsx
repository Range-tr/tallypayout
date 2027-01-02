import { StatementAuditWorkbench } from "@/components/StatementAuditWorkbench";
import {
  buildBreadcrumbSchema,
  buildMetadata,
  buildWebApplicationSchema,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/config/site";

export const metadata = buildMetadata({
  title:
    "Marketplace Settlement CSV Profit Auditor — Spot Money-Losing Orders & Fee Bleed (2027)",
  description:
    "100% browser-local e-commerce settlement CSV profit auditor. Drop exported order CSVs from Etsy, eBay, TikTok Shop, Amazon, or Shopify to uncover money-losing SKUs, ad bleed, and refund drag with zero server upload.",
  path: "/statement-audit/",
});

export default function StatementAuditPage() {
  const schema = buildWebApplicationSchema({
    name: `${SITE_CONFIG.name} Settlement CSV Profit Auditor`,
    description:
      "100% browser-local forensic profit auditor for exported marketplace order and settlement CSV files.",
    path: "/statement-audit/",
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Settlement CSV Auditor", path: "/statement-audit/" },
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

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <StatementAuditWorkbench />
      </div>
    </>
  );
}
