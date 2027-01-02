"use client";

import Link from "next/link";
import { ShieldCheck, Sparkles } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { SITE_CONFIG } from "@/config/site";
import { UK_PLATFORMS, US_PLATFORMS } from "@/data/platforms";
import { COMPARISON_PAIRS } from "@/data/comparisons";
import { LOCALES } from "@/i18n/translations";
import { useI18n } from "@/components/LanguageProvider";
import { useSellerWorkspace } from "@/components/SellerWorkspaceProvider";
import { STUDIO_TRANSLATIONS } from "@/i18n/studio-translations";

export function Footer() {
  const { locale, t } = useI18n();
  const st = STUDIO_TRANSLATIONS[locale];
  const { setActiveDrawer } = useSellerWorkspace();
  const homeHref = locale === "en" ? "/" : `/${locale}/`;

  return (
    <footer
      className="mt-20"
      style={{
        background: "var(--bg-cell)",
        borderTop: "0.5px solid var(--separator)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand & Languages */}
          <div className="space-y-4">
            <Link
              href={homeHref}
              className="inline-flex items-center gap-2"
              style={{ color: "var(--label)" }}
            >
              <BrandMark className="h-8 w-8 shrink-0" />
              <span className="text-[1rem] font-semibold tracking-[-0.015em]">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p
              className="text-[0.8125rem] leading-relaxed"
              style={{ color: "var(--label-2)" }}
            >
              {t.shortDisclaimer}
            </p>
            <div
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.75rem] font-medium"
              style={{
                background: "var(--green-tint)",
                color: "var(--green-text)",
              }}
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {t.footerLocalBadge}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setActiveDrawer("wish")}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.75rem] font-semibold transition-colors hover:opacity-90 cursor-pointer"
                style={{
                  background: "var(--mint-badge-bg)",
                  color: "var(--mint-badge-fg)",
                }}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {st.wsPulseBtn}
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {LOCALES.map((loc) => (
                <Link
                  key={loc.code}
                  href={loc.code === "en" ? "/" : `/${loc.code}/`}
                  className="rounded-[8px] px-2.5 py-1 text-[0.75rem] font-medium transition-colors hover:opacity-80"
                  style={{
                    background: "var(--fill-2)",
                    color: "var(--accent-text)",
                  }}
                >
                  {loc.nativeName}
                </Link>
              ))}
            </div>
          </div>

          {/* US & UK Calculators */}
          <div>
            <h3
              className="text-[0.75rem] font-semibold uppercase tracking-[0.04em]"
              style={{ color: "var(--label-2)" }}
            >
              {t.footerColCalculators}
            </h3>
            <ul className="mt-3 space-y-1.5 text-[0.84375rem]">
              {US_PLATFORMS.slice(0, 10).map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/calculators/${p.slug}/`}
                    className="hover:underline"
                    style={{ color: "var(--label)" }}
                  >
                    {p.shortName} {t.footerFeeCalcSuffix}
                  </Link>
                </li>
              ))}
              {UK_PLATFORMS.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/calculators/${p.slug}/`}
                    className="hover:underline"
                    style={{ color: "var(--label-2)" }}
                  >
                    {p.shortName} (£)
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools, History & Comparisons */}
          <div>
            <h3
              className="text-[0.75rem] font-semibold uppercase tracking-[0.04em]"
              style={{ color: "var(--label-2)" }}
            >
              {t.footerColCompareHistory}
            </h3>
            <ul className="mt-3 space-y-2 text-[0.875rem]">
              <li>
                <Link
                  href="/compare/"
                  className="font-medium hover:underline"
                  style={{ color: "var(--accent-text)" }}
                >
                  {t.footerLinkMatrix}
                </Link>
              </li>
              <li>
                <Link
                  href="/bulk-calculator/"
                  className="font-medium hover:underline"
                  style={{ color: "var(--accent-text)" }}
                >
                  {t.footerLinkBulk}
                </Link>
              </li>
              <li>
                <Link
                  href="/profit-lab/"
                  className="font-medium hover:underline"
                  style={{ color: "var(--accent-text)" }}
                >
                  {t.footerLinkProfitLab}
                </Link>
              </li>
              <li>
                <Link
                  href="/fee-history/"
                  className="font-medium hover:underline"
                  style={{ color: "var(--accent-text)" }}
                >
                  {t.footerLinkHistory}
                </Link>
              </li>
              {COMPARISON_PAIRS.slice(0, 6).map((pair) => (
                <li key={pair.slug}>
                  <Link
                    href={`/compare/${pair.slug}/`}
                    className="hover:underline"
                    style={{ color: "var(--label)" }}
                  >
                    {pair.headline.replace(" (2027)", "")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Compliance & Info */}
          <div>
            <h3
              className="text-[0.75rem] font-semibold uppercase tracking-[0.04em]"
              style={{ color: "var(--label-2)" }}
            >
              {t.footerColCompliance}
            </h3>
            <ul className="mt-3 space-y-2 text-[0.875rem]">
              {[
                { href: "/about/", label: t.footerLinkAbout },
                { href: "/disclaimer/", label: t.footerLinkDisclaimer },
                { href: "/privacy-policy/", label: t.footerLinkPrivacy },
                { href: "/terms-of-service/", label: t.footerLinkTerms },
                { href: "/contact/", label: t.footerLinkContact },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:underline"
                    style={{ color: "var(--label)" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Full Independent Disclaimer */}
        <div
          className="mt-10 rounded-[14px] p-4 text-[0.75rem] leading-relaxed"
          style={{
            background: "var(--bg-2)",
            color: "var(--label-2)",
          }}
        >
          <p className="font-semibold mb-1" style={{ color: "var(--label)" }}>
            {t.footerDisclaimerHeading}
          </p>
          <p>{t.shortDisclaimer}</p>
        </div>

        <div
          className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[0.75rem]"
          style={{ color: "var(--label-2)" }}
        >
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name}.{" "}
            {t.footerAuditedPrefix} {t.footerAuditedDate}.
          </p>
          <p>{t.footerTrademarksNote}</p>
        </div>
      </div>
    </footer>
  );
}
