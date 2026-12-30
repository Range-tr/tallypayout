import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/config/site";

export const metadata = buildMetadata({
  title: `Disclaimer & Affiliate Disclosure`,
  description: `Independent third-party disclaimer, fee accuracy notice, and FTC affiliate disclosure for ${SITE_CONFIG.name}.`,
  path: "/disclaimer/",
});

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <header className="space-y-2">
        <h1
          className="text-[2rem] font-bold tracking-[-0.025em]"
          style={{ color: "var(--label)" }}
        >
          Disclaimer &amp; Disclosures
        </h1>
        <p className="text-[0.8125rem]" style={{ color: "var(--label-2)" }}>
          Last Updated: {SITE_CONFIG.lastFeeAuditDate}
        </p>
      </header>

      <section
        className="rounded-[18px] p-5 text-[0.9375rem] leading-relaxed"
        style={{ background: "var(--orange-tint)", color: "var(--label)" }}
      >
        <p className="font-semibold mb-1" style={{ color: "var(--orange-text)" }}>
          Independent Third-Party Notice
        </p>
        <p>{SITE_CONFIG.disclaimerFull}</p>
      </section>

      <div className="apple-card p-6 sm:p-8 space-y-6 text-[0.9375rem] leading-relaxed" style={{ color: "var(--label-2)" }}>
        <section className="space-y-2">
          <h2 className="text-[1.0625rem] font-bold" style={{ color: "var(--label)" }}>
            1. Accuracy of Fee Estimates
          </h2>
          <p>
            E-commerce platforms frequently adjust referral commissions, payment
            processing tiers, volume discounts, category exceptions, regulatory
            operating fees, and regional seller taxes. While we review publicly
            documented official schedules regularly, your actual payout
            statement from the marketplace is always the authoritative record.
          </p>
        </section>

        <section className="space-y-2 pt-4 apple-row-divider">
          <h2 className="text-[1.0625rem] font-bold" style={{ color: "var(--label)" }}>
            2. No Professional Financial, Legal, or Tax Advice
          </h2>
          <p>
            Nothing on {SITE_CONFIG.name} should be interpreted as personalized
            accounting, bookkeeping, legal, or tax compliance advice. Please
            consult a qualified CPA or tax advisor regarding income tax, sales
            tax nexus, VAT, or business entity obligations.
          </p>
        </section>

        <section className="space-y-2 pt-4 apple-row-divider">
          <h2 className="text-[1.0625rem] font-bold" style={{ color: "var(--label)" }}>
            3. FTC Advertising &amp; Affiliate Disclosure
          </h2>
          <p>
            In accordance with U.S. Federal Trade Commission (FTC) guidelines,
            please note that {SITE_CONFIG.name} may display third-party
            advertisements and may contain affiliate links to relevant
            e-commerce software, storefronts, or print-on-demand providers. If
            you click an affiliate link and sign up, we may earn a commission at
            no additional cost to you. Affiliate relationships never influence
            our fee calculations or comparison rankings, which are strictly
            math-driven.
          </p>
        </section>
      </div>
    </article>
  );
}
