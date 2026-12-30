"use client";

import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  ChevronRight,
  Clock,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import {
  getPlatformById,
  PlatformId,
  UK_PLATFORMS,
  US_PLATFORMS,
} from "@/data/platforms";
import { getFeeSeries } from "@/data/fee-series";
import { SCENARIOS } from "@/data/scenarios";
import { COMPARISON_PAIRS } from "@/data/comparisons";
import { PlatformBadge } from "@/components/PlatformBadge";
import { MultiPlatformCompare } from "@/components/MultiPlatformCompare";
import { MiniFeeSparkline } from "@/components/FeeTrendChart";
import { AiSpotlightBar } from "@/components/AiSpotlightBar";
import { Locale, TRANSLATIONS } from "@/i18n/translations";

const HERO_INDEX_IDS: PlatformId[] = [
  "tiktok-shop",
  "etsy",
  "depop",
  "mercari",
  "ebay",
  "poshmark",
];

export function LocalizedHomeView({ locale }: { locale: Locale }) {
  const t = TRANSLATIONS[locale];

  return (
    <div>
      {/* Surbee-Inspired Atmospheric Editorial Hero */}
      <section
        className="editorial-hero-bg"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Editorial Headline Column */}
            <div className="lg:col-span-7 space-y-5">
              <div
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.75rem] font-semibold"
                style={{
                  background: "var(--bg-cell)",
                  border: "1px solid var(--border-strong)",
                  color: "var(--label-2)",
                }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: "var(--green)" }}
                />
                {t.heroBadge}
              </div>

              <h1
                className="text-[2.375rem] sm:text-[3.375rem] font-bold tracking-[-0.035em] leading-[1.06]"
                style={{ color: "var(--label)" }}
              >
                {t.heroTitleStart}{" "}
                <span style={{ color: "var(--accent-text)" }}>
                  {t.heroTitleHighlight}
                </span>
              </h1>

              <p
                className="max-w-2xl text-[1.0625rem] sm:text-[1.125rem] leading-[1.6]"
                style={{ color: "var(--label-2)" }}
              >
                {t.heroSubtitle}
              </p>

              {/* Editorial Monochrome Primary CTA + Secondary Pill */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a href="#calculators" className="apple-btn apple-btn--prominent">
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  {t.heroBtnPrimary}
                </a>
                <Link href="/compare/" className="apple-btn apple-btn--tinted">
                  <Scale className="h-4 w-4" aria-hidden="true" />
                  {t.heroBtnSecondary}
                </Link>
              </div>
            </div>

            {/* Right Ruled Instrument Panel: Live 2026 Marketplace Fee Index */}
            <div className="lg:col-span-5">
              <div className="apple-card overflow-hidden">
                <div
                  className="flex items-center justify-between px-4 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.05em]"
                  style={{
                    background: "var(--bg-2)",
                    borderBottom: "1px solid var(--separator)",
                    color: "var(--label-2)",
                  }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.heroIndexTitle}
                  </span>
                  <span className="font-mono-num">2022 → 2026</span>
                </div>

                <div>
                  {HERO_INDEX_IDS.map((id, idx) => {
                    const plat = getPlatformById(id);
                    const series = getFeeSeries(id);
                    const first = series.points[0].rate;
                    const last = series.points[series.points.length - 1].rate;
                    const delta = last - first;

                    return (
                      <Link
                        key={id}
                        href={`/calculators/${plat.slug}/`}
                        className={`flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-[var(--bg-2)] ${
                          idx > 0 ? "apple-row-divider" : ""
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <PlatformBadge platform={plat} size="sm" />
                          <div className="min-w-0">
                            <span
                              className="block text-[0.875rem] font-semibold truncate"
                              style={{ color: "var(--label)" }}
                            >
                              {plat.shortName}
                            </span>
                            <span
                              className="block text-[0.6875rem] font-mono-num"
                              style={{
                                color:
                                  delta > 0.05
                                    ? "var(--red-text)"
                                    : delta < -0.05
                                    ? "var(--green-text)"
                                    : "var(--label-2)",
                              }}
                            >
                              {delta > 0.05
                                ? `+${delta.toFixed(1)}% ${t.indexHikeLabel}`
                                : delta < -0.05
                                ? `${delta.toFixed(1)}% ${t.indexCutLabel}`
                                : t.indexSteadyLabel}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <MiniFeeSparkline platformId={id} />
                          <span
                            className="w-12 text-right text-[0.875rem] font-bold font-mono-num"
                            style={{ color: "var(--label)" }}
                          >
                            {last.toFixed(1)}%
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                <Link
                  href="/fee-history/"
                  className="flex items-center justify-between px-4 py-3 text-[0.8125rem] font-semibold transition-colors hover:bg-[var(--bg-2)] apple-row-divider"
                  style={{ color: "var(--accent-text)" }}
                >
                  <span>{t.historyBannerCta}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* One-Sentence AI Profit Copilot Bar */}
          <div className="mt-10">
            <AiSpotlightBar />
          </div>

          {/* 3 Ruled Capability Strips */}
          <div className="mt-6 apple-card p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1.5">
              <div
                className="flex items-center gap-2 text-[0.9375rem] font-semibold"
                style={{ color: "var(--label)" }}
              >
                <Target
                  className="h-4 w-4"
                  style={{ color: "var(--accent-text)" }}
                  aria-hidden="true"
                />
                {t.pillar1Title}
              </div>
              <p
                className="text-[0.875rem] leading-relaxed"
                style={{ color: "var(--label-2)" }}
              >
                {t.pillar1Desc}
              </p>
            </div>
            <div
              className="space-y-1.5 md:border-l md:pl-6"
              style={{ borderColor: "var(--separator)" }}
            >
              <div
                className="flex items-center gap-2 text-[0.9375rem] font-semibold"
                style={{ color: "var(--label)" }}
              >
                <Sparkles
                  className="h-4 w-4"
                  style={{ color: "var(--orange-text)" }}
                  aria-hidden="true"
                />
                {t.pillar2Title}
              </div>
              <p
                className="text-[0.875rem] leading-relaxed"
                style={{ color: "var(--label-2)" }}
              >
                {t.pillar2Desc}
              </p>
            </div>
            <div
              className="space-y-1.5 md:border-l md:pl-6"
              style={{ borderColor: "var(--separator)" }}
            >
              <div
                className="flex items-center gap-2 text-[0.9375rem] font-semibold"
                style={{ color: "var(--label)" }}
              >
                <ShieldCheck
                  className="h-4 w-4"
                  style={{ color: "var(--green-text)" }}
                  aria-hidden="true"
                />
                {t.pillar3Title}
              </div>
              <p
                className="text-[0.875rem] leading-relaxed"
                style={{ color: "var(--label-2)" }}
              >
                {t.pillar3Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        {/* US Platform Calculators */}
        <section id="calculators" className="space-y-5">
          <div className="px-1">
            <h2
              className="text-[1.5rem] font-bold tracking-[-0.02em]"
              style={{ color: "var(--label)" }}
            >
              {t.usSectionTitle}
            </h2>
            <p
              className="mt-1 text-[0.9375rem]"
              style={{ color: "var(--label-2)" }}
            >
              {t.usSectionDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {US_PLATFORMS.map((platform) => (
              <Link
                key={platform.id}
                href={`/calculators/${platform.slug}/`}
                className="apple-card group p-5 flex flex-col justify-between transition-transform duration-150 active:scale-[0.98]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <PlatformBadge platform={platform} size="md" />
                    <MiniFeeSparkline platformId={platform.id} />
                  </div>
                  <h3
                    className="mt-4 text-[1.0625rem] font-bold"
                    style={{ color: "var(--label)" }}
                  >
                    {platform.shortName}
                  </h3>
                  <p
                    className="mt-1.5 text-[0.875rem] tabular-nums"
                    style={{ color: "var(--label-2)" }}
                  >
                    {platform.shortRateSummary}
                  </p>
                </div>
                <div
                  className="mt-4 pt-3 apple-row-divider flex items-center justify-between text-[0.8125rem] font-semibold"
                  style={{ color: "var(--accent-text)" }}
                >
                  <span>{t.openCalculator}</span>
                  <ChevronRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* UK Platform Calculators */}
        <section id="uk-calculators" className="space-y-5">
          <div className="px-1">
            <h2
              className="text-[1.5rem] font-bold tracking-[-0.02em]"
              style={{ color: "var(--label)" }}
            >
              {t.ukSectionTitle}
            </h2>
            <p
              className="mt-1 text-[0.9375rem]"
              style={{ color: "var(--label-2)" }}
            >
              {t.ukSectionDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {UK_PLATFORMS.map((platform) => (
              <Link
                key={platform.id}
                href={`/calculators/${platform.slug}/`}
                className="apple-card group p-5 flex flex-col justify-between transition-transform duration-150 active:scale-[0.98]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <PlatformBadge platform={platform} size="md" />
                    <MiniFeeSparkline platformId={platform.id} />
                  </div>
                  <h3
                    className="mt-4 text-[1.0625rem] font-bold"
                    style={{ color: "var(--label)" }}
                  >
                    {platform.shortName}
                  </h3>
                  <p
                    className="mt-1.5 text-[0.875rem] tabular-nums"
                    style={{ color: "var(--label-2)" }}
                  >
                    {platform.shortRateSummary}
                  </p>
                </div>
                <div
                  className="mt-4 pt-3 apple-row-divider flex items-center justify-between text-[0.8125rem] font-semibold"
                  style={{ color: "var(--accent-text)" }}
                >
                  <span>{t.openUkCalculator}</span>
                  <ChevronRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Live Multi-Platform Comparison Matrix */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-1">
            <div>
              <h2
                className="text-[1.5rem] font-bold tracking-[-0.02em]"
                style={{ color: "var(--label)" }}
              >
                {t.compareHomeTitle}
              </h2>
              <p
                className="mt-1 text-[0.9375rem]"
                style={{ color: "var(--label-2)" }}
              >
                {t.compareHomeDesc}
              </p>
            </div>
            <Link
              href="/compare/"
              className="inline-flex items-center gap-1 text-[0.875rem] font-semibold hover:underline shrink-0"
              style={{ color: "var(--accent-text)" }}
            >
              {t.compareHomeLink}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <MultiPlatformCompare />
        </section>

        {/* Historical Fee Change Tracker Banner */}
        <section className="apple-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div
              className="inline-flex items-center gap-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.04em]"
              style={{ color: "var(--orange-text)" }}
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {t.historyBannerBadge}
            </div>
            <h2
              className="text-[1.375rem] font-bold tracking-[-0.015em]"
              style={{ color: "var(--label)" }}
            >
              {t.historyBannerTitle}
            </h2>
            <p
              className="text-[0.9375rem] leading-relaxed"
              style={{ color: "var(--label-2)" }}
            >
              {t.historyBannerDesc}
            </p>
          </div>
          <Link
            href="/fee-history/"
            className="apple-btn apple-btn--prominent shrink-0 self-start md:self-center"
          >
            {t.historyBannerCta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        {/* Specialized Scenarios & Head-to-Head Grouped Lists */}
        <section id="scenarios" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-3">
            <div className="px-1">
              <h2
                className="text-[1.125rem] font-bold tracking-[-0.01em]"
                style={{ color: "var(--label)" }}
              >
                {t.scenariosTitle}
              </h2>
              <p
                className="mt-0.5 text-[0.875rem]"
                style={{ color: "var(--label-2)" }}
              >
                {t.scenariosDesc}
              </p>
            </div>
            <div className="apple-list">
              {SCENARIOS.map((scenario, idx) => (
                <Link
                  key={scenario.slug}
                  href={`/calculators/${scenario.slug}/`}
                  className={`flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[var(--bg-2)] ${
                    idx > 0 ? "apple-row-divider" : ""
                  }`}
                >
                  <div className="min-w-0">
                    <h3
                      className="text-[0.9375rem] font-medium"
                      style={{ color: "var(--label)" }}
                    >
                      {scenario.title}
                    </h3>
                  </div>
                  <ChevronRight
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--label-3)" }}
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="px-1">
              <h2
                className="text-[1.125rem] font-bold tracking-[-0.01em]"
                style={{ color: "var(--label)" }}
              >
                {t.comparisonsTitle}
              </h2>
              <p
                className="mt-0.5 text-[0.875rem]"
                style={{ color: "var(--label-2)" }}
              >
                {t.comparisonsDesc}
              </p>
            </div>
            <div className="apple-list">
              {COMPARISON_PAIRS.map((pair, idx) => (
                <Link
                  key={pair.slug}
                  href={`/compare/${pair.slug}/`}
                  className={`flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-[var(--bg-2)] ${
                    idx > 0 ? "apple-row-divider" : ""
                  }`}
                >
                  <span
                    className="text-[0.9375rem] font-medium"
                    style={{ color: "var(--label)" }}
                  >
                    {pair.headline}
                  </span>
                  <ChevronRight
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--label-3)" }}
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
