import Link from "next/link";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/config/site";

export const metadata = buildMetadata({
  title: `About ${SITE_CONFIG.name} — Methodology & Independence`,
  description: `Learn how ${SITE_CONFIG.name} audits 2026 US & UK marketplace fee schedules, tracks historical fee changes, and runs 100% private browser-local calculations.`,
  path: "/about/",
});

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <header className="space-y-3">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.75rem] font-semibold"
          style={{
            background: "var(--green-tint)",
            color: "var(--green-text)",
          }}
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Independent Seller Tooling
        </span>
        <h1
          className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.025em]"
          style={{ color: "var(--label)" }}
        >
          About {SITE_CONFIG.name}
        </h1>
        <p
          className="text-[1rem] leading-relaxed"
          style={{ color: "var(--label-2)" }}
        >
          {SITE_CONFIG.name} is an independent, browser-based financial
          calculator suite designed to help resellers, handmade creators,
          livestream sellers, print-on-demand shops, and DTC brands understand
          their true net profit before listing a product.
        </p>
      </header>

      <section className="apple-card p-6 space-y-3">
        <h2
          className="text-[1.125rem] font-bold"
          style={{ color: "var(--label)" }}
        >
          Why We Built This Tool
        </h2>
        <p
          className="text-[0.9375rem] leading-relaxed"
          style={{ color: "var(--label-2)" }}
        >
          Many marketplace fee calculators online rely on outdated fee rates,
          ignore sales tax impact on payment processing, or omit optional
          marketing deductions like Etsy Offsite Ads, Depop Boosted Listings,
          and TikTok Shop creator affiliate commissions. We built{" "}
          {SITE_CONFIG.name} to give sellers transparent, formula-backed numbers
          — including Reverse Pricing and historical 2018–2026 fee change
          timelines — without paywalls or sign-up gates.
        </p>
      </section>

      <section className="apple-card p-6 space-y-4">
        <h2
          className="text-[1.125rem] font-bold"
          style={{ color: "var(--label)" }}
        >
          Our Calculation &amp; Audit Methodology
        </h2>
        <ul
          className="space-y-3 text-[0.9375rem]"
          style={{ color: "var(--label-2)" }}
        >
          <li className="flex items-start gap-2.5">
            <CheckCircle2
              className="h-4 w-4 shrink-0 mt-1"
              style={{ color: "var(--green-text)" }}
            />
            <span>
              <strong style={{ color: "var(--label)" }}>
                Public Official Schedules:
              </strong>{" "}
              Every US ($) and UK (£) fee schedule is modeled from publicly
              available official platform documentation (last audited{" "}
              {SITE_CONFIG.lastFeeAuditDate}).
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2
              className="h-4 w-4 shrink-0 mt-1"
              style={{ color: "var(--green-text)" }}
            />
            <span>
              <strong style={{ color: "var(--label)" }}>
                Tax &amp; Regulatory Precision:
              </strong>{" "}
              We distinguish between platforms that assess fees on buyer sales
              tax and shipping and those that exclude tax, plus UK-specific fees
              such as Etsy UK’s 0.48% Regulatory Operating Fee.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2
              className="h-4 w-4 shrink-0 mt-1"
              style={{ color: "var(--green-text)" }}
            />
            <span>
              <strong style={{ color: "var(--label)" }}>
                Piecewise Reverse Pricing:
              </strong>{" "}
              Our solver accurately handles real fee thresholds and caps
              (Poshmark $15, eBay $10/$7,500, Whatnot $1,500, Etsy $100 Offsite
              Ads cap).
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2
              className="h-4 w-4 shrink-0 mt-1"
              style={{ color: "var(--green-text)" }}
            />
            <span>
              <strong style={{ color: "var(--label)" }}>
                100% Client-Side Privacy:
              </strong>{" "}
              Your product costs, margins, and pricing inputs never leave your
              browser.
            </span>
          </li>
        </ul>
      </section>

      <section className="apple-card p-6 space-y-2 text-[0.9375rem]">
        <h2
          className="text-[1rem] font-bold"
          style={{ color: "var(--label)" }}
        >
          Spot a Marketplace Fee Change?
        </h2>
        <p style={{ color: "var(--label-2)" }}>
          Platforms update fee schedules regularly. If you notice a rate change
          or regional nuance we should add, please reach out via our{" "}
          <Link
            href="/contact/"
            className="font-semibold underline"
            style={{ color: "var(--accent-text)" }}
          >
            Contact page
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
