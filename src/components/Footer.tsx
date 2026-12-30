"use client";

import Link from "next/link";
import { Calculator, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { UK_PLATFORMS, US_PLATFORMS } from "@/data/platforms";
import { COMPARISON_PAIRS } from "@/data/comparisons";
import { LOCALES } from "@/i18n/translations";
import { useI18n } from "@/components/LanguageProvider";

export function Footer() {
  const { t } = useI18n();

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
              href="/"
              className="inline-flex items-center gap-2"
              style={{ color: "var(--label)" }}
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-[9px] text-white"
                style={{ background: "var(--accent-fill)" }}
              >
                <Calculator className="h-4 w-4" aria-hidden="true" />
              </span>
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
              100% Browser-Local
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
              US ($) &amp; UK (£) Calculators
            </h3>
            <ul className="mt-3 space-y-2 text-[0.875rem]">
              {US_PLATFORMS.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/calculators/${p.slug}/`}
                    className="hover:underline"
                    style={{ color: "var(--label)" }}
                  >
                    {p.shortName} Fee Calculator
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
              Compare &amp; Fee History
            </h3>
            <ul className="mt-3 space-y-2 text-[0.875rem]">
              <li>
                <Link
                  href="/compare/"
                  className="font-medium hover:underline"
                  style={{ color: "var(--accent-text)" }}
                >
                  12-Platform Profit Matrix
                </Link>
              </li>
              <li>
                <Link
                  href="/bulk-calculator/"
                  className="font-medium hover:underline"
                  style={{ color: "var(--accent-text)" }}
                >
                  Bulk SKU CSV Workbench
                </Link>
              </li>
              <li>
                <Link
                  href="/fee-history/"
                  className="font-medium hover:underline"
                  style={{ color: "var(--accent-text)" }}
                >
                  2022–2026 Fee Change Tracker
                </Link>
              </li>
              {COMPARISON_PAIRS.slice(0, 6).map((pair) => (
                <li key={pair.slug}>
                  <Link
                    href={`/compare/${pair.slug}/`}
                    className="hover:underline"
                    style={{ color: "var(--label)" }}
                  >
                    {pair.headline.replace(" (2026)", "")}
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
              Compliance &amp; Info
            </h3>
            <ul className="mt-3 space-y-2 text-[0.875rem]">
              {[
                { href: "/about/", label: "About & Methodology" },
                { href: "/disclaimer/", label: "Disclaimer & FTC Disclosure" },
                { href: "/privacy-policy/", label: "Privacy Policy" },
                { href: "/terms-of-service/", label: "Terms of Service" },
                { href: "/contact/", label: "Contact & Fee Updates" },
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
            Independent Third-Party Disclaimer
          </p>
          <p>{SITE_CONFIG.disclaimerFull}</p>
        </div>

        <div
          className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[0.75rem]"
          style={{ color: "var(--label-2)" }}
        >
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name}. Fee schedules
            audited: {SITE_CONFIG.lastFeeAuditDate}.
          </p>
          <p>
            All third-party trademarks belong to their respective owners and are
            used strictly for descriptive reference.
          </p>
        </div>
      </div>
    </footer>
  );
}
