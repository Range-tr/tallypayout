"use client";

import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  ChevronRight,
  Clock,
  FileCheck2,
  FileSpreadsheet,
  FlaskConical,
  Flame,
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
import { HeroLiveArena } from "@/components/HeroLiveArena";
import { Locale, TRANSLATIONS } from "@/i18n/translations";
import { STUDIO_TRANSLATIONS } from "@/i18n/studio-translations";

const HERO_INDEX_IDS: PlatformId[] = [
  "tiktok-shop",
  "etsy",
  "depop",
  "mercari",
  "ebay",
  "poshmark",
];

const TICKER_ITEMS: {
  id: PlatformId;
  rate: string;
  delta: string;
  tone: "up" | "down" | "flat";
}[] = [
  { id: "tiktok-shop", rate: "6.0%", delta: "+4.0%", tone: "up" },
  { id: "etsy-uk", rate: "10.98%", delta: "+0.48% Reg", tone: "up" },
  { id: "depop", rate: "3.3%", delta: "-10.0%", tone: "down" },
  { id: "ebay", rate: "13.6%", delta: "+1.0%", tone: "up" },
  { id: "amazon-fba", rate: "15% + FBA", delta: "2027 Tier", tone: "flat" },
  { id: "vinted-uk", rate: "£0", delta: "0% Seller", tone: "down" },
];

export function LocalizedHomeView({ locale }: { locale: Locale }) {
  const t = TRANSLATIONS[locale];
  const st = STUDIO_TRANSLATIONS[locale];

  return (
    <div className="min-w-0 w-full overflow-x-clip">
      {/* Signature Obsidian 2027 Live Fee Ticker Tape */}
      <div
        className="w-full max-w-full overflow-x-auto"
        style={{
          background: "#111114",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-2 flex items-center gap-5 whitespace-nowrap text-[0.75rem]">
          <Link
            href="/fee-history/"
            className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.06em] shrink-0 transition-opacity hover:opacity-80"
            style={{ color: "#34d399" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
            2027 FEE TAPE
          </Link>
          <div className="flex items-center gap-5">
            {TICKER_ITEMS.map((item) => {
              const plat = getPlatformById(item.id);
              return (
                <Link
                  key={item.id}
                  href={`/calculators/${plat.slug}/`}
                  className="inline-flex items-center gap-1.5 font-mono-num transition-opacity hover:opacity-80"
                  style={{ color: "#e4e4e7" }}
                >
                  <span className="font-medium text-white/75">
                    {plat.shortName}
                  </span>
                  <span className="font-bold text-white">{item.rate}</span>
                  <span
                    className="text-[0.6875rem] font-semibold"
                    style={{
                      color:
                        item.tone === "up"
                          ? "#fca5a5"
                          : item.tone === "down"
                          ? "#34d399"
                          : "#a1a1aa",
                    }}
                  >
                    {item.delta}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Centered Editorial Profit Studio Hero + Asymmetric Bento Command Deck */}
      <section
        className="editorial-hero-bg"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-12 sm:pt-16 sm:pb-16">
          {/* Centered Command Header */}
          <div className="mx-auto max-w-3xl text-center space-y-5">
            <p
              className="inline-flex flex-wrap items-center justify-center gap-2 text-[0.71875rem] sm:text-[0.75rem] font-bold uppercase tracking-[0.09em] sm:tracking-[0.11em]"
              style={{ color: "var(--accent-text)" }}
            >
              <span
                className="inline-block h-2 w-2 shrink-0 rounded-[2px]"
                style={{ background: "var(--green)" }}
              />
              {t.heroBadge}
            </p>

            <h1
              className="text-[2.125rem] sm:text-[3.5rem] font-bold tracking-[-0.038em] leading-[1.08]"
              style={{ color: "var(--label)" }}
            >
              {t.heroTitleStart}
              <span
                className="block mt-0.5"
                style={{ color: "var(--accent-text)" }}
              >
                {t.heroTitleHighlight}
              </span>
            </h1>

            <p
              className="mx-auto max-w-2xl text-[1.03125rem] sm:text-[1.125rem] leading-[1.6]"
              style={{ color: "var(--label-2)" }}
            >
              {t.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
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

          {/* First-3-Second Interactive 15-Platform Live Profit & Return Stress Arena */}
          <div className="mt-9">
            <HeroLiveArena />
          </div>

          {/* One-Sentence AI Profit Copilot Console */}
          <div className="mt-5">
            <AiSpotlightBar />
          </div>

          {/* Asymmetric Financial Bento Command Deck */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left 7 Cols: 2027 Marketplace Fee Index (2-Col Financial Ticker Grid) */}
            <div className="lg:col-span-7 apple-card overflow-hidden flex flex-col">
              <div
                className="flex items-center justify-between px-5 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.06em]"
                style={{
                  background: "var(--bg-2)",
                  borderBottom: "1px solid var(--separator)",
                  color: "var(--label-2)",
                }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <TrendingUp
                    className="h-3.5 w-3.5"
                    style={{ color: "var(--accent-text)" }}
                    aria-hidden="true"
                  />
                  {t.heroIndexTitle}
                </span>
                <span className="font-mono-num">2022 → 2027</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 flex-1">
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
                      className={`flex items-center justify-between gap-2.5 px-4 py-3.5 transition-colors hover:bg-[var(--bg-2)] ${
                        idx >= 2 ? "sm:border-t" : ""
                      } ${idx >= 1 ? "border-t sm:border-t-0" : ""} ${
                        idx % 2 === 1 ? "sm:border-l" : ""
                      }`}
                      style={{ borderColor: "var(--separator)" }}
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

                      <div className="flex items-center gap-2 shrink-0">
                        <MiniFeeSparkline platformId={id} />
                        <span
                          className="w-11 text-right text-[0.875rem] font-bold font-mono-num"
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
                className="flex items-center justify-between px-5 py-3 text-[0.8125rem] font-semibold transition-colors hover:bg-[var(--bg-2)] apple-row-divider"
                style={{ color: "var(--accent-text)" }}
              >
                <span>{t.historyBannerCta}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Right 5 Cols: 4 Pro Seller Studio Workbench Launchers */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <Link
                href="/statement-audit/"
                className="apple-card group p-4 flex items-center justify-between gap-3 flex-1"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]"
                    style={{
                      background: "var(--red-tint)",
                      color: "var(--red-text)",
                    }}
                  >
                    <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div
                      className="text-[0.9375rem] font-bold truncate"
                      style={{ color: "var(--label)" }}
                    >
                      {st.navAudit} · CSV
                    </div>
                    <p
                      className="mt-0.5 text-[0.8125rem] leading-snug"
                      style={{ color: "var(--label-2)" }}
                    >
                      {st.navAuditDesc}
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  style={{ color: "var(--accent-text)" }}
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/bulk-calculator/"
                className="apple-card group p-4 flex items-center justify-between gap-3 flex-1"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]"
                    style={{
                      background: "var(--green-tint)",
                      color: "var(--green-text)",
                    }}
                  >
                    <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div
                      className="text-[0.9375rem] font-bold truncate"
                      style={{ color: "var(--label)" }}
                    >
                      {t.navBulk} · 500 SKUs
                    </div>
                    <p
                      className="mt-0.5 text-[0.8125rem] leading-snug"
                      style={{ color: "var(--label-2)" }}
                    >
                      {t.bulkPageTitle}
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  style={{ color: "var(--accent-text)" }}
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/profit-lab/"
                className="apple-card group p-4 flex items-center justify-between gap-3 flex-1"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]"
                    style={{
                      background: "var(--orange-tint)",
                      color: "var(--orange-text)",
                    }}
                  >
                    <FlaskConical className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div
                      className="text-[0.9375rem] font-bold truncate"
                      style={{ color: "var(--label)" }}
                    >
                      {t.navProfitLab}
                    </div>
                    <p
                      className="mt-0.5 text-[0.8125rem] leading-snug"
                      style={{ color: "var(--label-2)" }}
                    >
                      {t.labPageTitle}
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  style={{ color: "var(--accent-text)" }}
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/compare/"
                className="apple-card group p-4 flex items-center justify-between gap-3 flex-1"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]"
                    style={{
                      background: "var(--fill-2)",
                      color: "var(--label)",
                    }}
                  >
                    <Flame className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div
                      className="text-[0.9375rem] font-bold truncate"
                      style={{ color: "var(--label)" }}
                    >
                      {t.navCompare} · $12–$2,000
                    </div>
                    <p
                      className="mt-0.5 text-[0.8125rem] leading-snug"
                      style={{ color: "var(--label-2)" }}
                    >
                      {t.heatmapTitle}
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  style={{ color: "var(--accent-text)" }}
                  aria-hidden="true"
                />
              </Link>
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
