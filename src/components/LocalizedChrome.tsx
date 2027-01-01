"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileSpreadsheet,
  FlaskConical,
  Lightbulb,
  Mail,
  MessageSquareWarning,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { useI18n } from "@/components/LanguageProvider";
import { PlatformBadge } from "@/components/PlatformBadge";
import { PlatformConfig, PLATFORM_LIST } from "@/data/platforms";
import { ComparisonPair } from "@/data/comparisons";
import { SITE_CONFIG } from "@/config/site";

function useHomeHref() {
  const { locale } = useI18n();
  return locale === "en" ? "/" : `/${locale}/`;
}

export function BulkCalculatorHeader() {
  const { t } = useI18n();
  const homeHref = useHomeHref();

  return (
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
          <Link href={homeHref} className="hover:underline">
            {t.breadcrumbHome}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium" style={{ color: "var(--label)" }}>
            {t.breadcrumbBulk}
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
            {t.bulkPageBadge}
          </div>
          <h1
            className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.025em] leading-[1.12]"
            style={{ color: "var(--label)" }}
          >
            {t.bulkPageTitle}
          </h1>
          <p
            className="text-[1rem] leading-relaxed"
            style={{ color: "var(--label-2)" }}
          >
            {t.bulkPageSubtitle}
          </p>
        </header>
      </div>
    </div>
  );
}

export function ProfitLabHeader() {
  const { t } = useI18n();
  const homeHref = useHomeHref();

  return (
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
          <Link href={homeHref} className="hover:underline">
            {t.breadcrumbHome}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium" style={{ color: "var(--label)" }}>
            {t.breadcrumbProfitLab}
          </span>
        </nav>

        <header className="max-w-3xl space-y-2.5">
          <div
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.75rem] font-semibold"
            style={{
              background: "var(--bg-cell)",
              border: "1px solid var(--border-strong)",
              color: "var(--green-text)",
            }}
          >
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            {t.labPageBadge}
          </div>
          <h1
            className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.025em] leading-[1.12]"
            style={{ color: "var(--label)" }}
          >
            {t.labPageTitle}
          </h1>
          <p
            className="text-[1rem] leading-relaxed"
            style={{ color: "var(--label-2)" }}
          >
            {t.labPageSubtitle}
          </p>
        </header>
      </div>
    </div>
  );
}

export function CompareHubHeader() {
  const { t } = useI18n();
  const homeHref = useHomeHref();

  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-[0.8125rem]"
        style={{ color: "var(--label-2)" }}
      >
        <Link href={homeHref} className="hover:underline">
          {t.breadcrumbHome}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium" style={{ color: "var(--label)" }}>
          {t.breadcrumbCompare}
        </span>
      </nav>

      <header className="max-w-3xl space-y-3">
        <div
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.75rem] font-semibold"
          style={{
            background: "var(--fill-2)",
            color: "var(--accent-text)",
          }}
        >
          <Scale className="h-3.5 w-3.5" aria-hidden="true" />
          {t.comparePageBadge}
        </div>
        <h1
          className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.025em] leading-[1.12]"
          style={{ color: "var(--label)" }}
        >
          {t.comparePageTitle}
        </h1>
        <p
          className="text-[1rem] leading-relaxed"
          style={{ color: "var(--label-2)" }}
        >
          {t.comparePageSubtitle}
        </p>
      </header>
    </>
  );
}

export function CompareGuidesGrid({ pairs }: { pairs: ComparisonPair[] }) {
  const { t } = useI18n();

  return (
    <section className="space-y-3">
      <div className="px-2">
        <h2
          className="text-[1.25rem] font-bold tracking-[-0.015em]"
          style={{ color: "var(--label)" }}
        >
          {t.compareGuidesTitle}
        </h2>
        <p
          className="mt-0.5 text-[0.875rem]"
          style={{ color: "var(--label-2)" }}
        >
          {t.compareGuidesSubtitle}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pairs.map((pair) => (
          <Link
            key={pair.slug}
            href={`/compare/${pair.slug}/`}
            className="apple-card group p-5 flex flex-col justify-between transition-transform duration-150 active:scale-[0.98]"
          >
            <div>
              <h3
                className="font-semibold text-[1rem]"
                style={{ color: "var(--label)" }}
              >
                {pair.headline}
              </h3>
              <p
                className="mt-1.5 text-[0.8125rem] leading-relaxed"
                style={{ color: "var(--label-2)" }}
              >
                {pair.intro}
              </p>
            </div>
            <span
              className="mt-4 pt-3 apple-row-divider inline-flex items-center justify-between text-[0.8125rem] font-semibold"
              style={{ color: "var(--accent-text)" }}
            >
              {t.compareSideBySideCta}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function FeeHistoryHeader() {
  const { t } = useI18n();
  const homeHref = useHomeHref();

  return (
    <div
      className="editorial-hero-bg"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-4">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-[0.8125rem]"
          style={{ color: "var(--label-2)" }}
        >
          <Link href={homeHref} className="hover:underline">
            {t.breadcrumbHome}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium" style={{ color: "var(--label)" }}>
            {t.breadcrumbHistory}
          </span>
        </nav>

        <header className="max-w-3xl space-y-3">
          <div
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.75rem] font-semibold"
            style={{
              background: "var(--bg-cell)",
              border: "1px solid var(--border-strong)",
              color: "var(--orange-text)",
            }}
          >
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {t.historyPageBadge}
          </div>
          <h1
            className="text-[2rem] sm:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.08]"
            style={{ color: "var(--label)" }}
          >
            {t.historyPageTitle}
          </h1>
          <p
            className="text-[1rem] leading-relaxed"
            style={{ color: "var(--label-2)" }}
          >
            {t.historyPageSubtitle}
          </p>
        </header>
      </div>
    </div>
  );
}

export function CalculatorPageHeader({
  platform,
  pageTitle,
  isScenario = false,
}: {
  platform: PlatformConfig;
  pageTitle: string;
  isScenario?: boolean;
}) {
  const { locale, t } = useI18n();
  const homeHref = useHomeHref();
  const displayTitle =
    !isScenario && locale !== "en"
      ? `${platform.name} ${t.footerFeeCalcSuffix}`
      : pageTitle;

  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-[0.8125rem] flex-wrap"
        style={{ color: "var(--label-2)" }}
      >
        <Link href={homeHref} className="hover:underline">
          {t.breadcrumbHome}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href={`${homeHref}#calculators`} className="hover:underline">
          {t.breadcrumbCalculators}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium" style={{ color: "var(--label)" }}>
          {displayTitle}
        </span>
      </nav>

      <header className="flex items-center gap-4">
        <PlatformBadge platform={platform} size="lg" />
        <div className="space-y-1">
          <h1
            className="text-[1.875rem] sm:text-[2.375rem] font-bold tracking-[-0.02em] leading-[1.12]"
            style={{ color: "var(--label)" }}
          >
            {displayTitle}
          </h1>
          <p className="text-[0.9375rem]" style={{ color: "var(--label-2)" }}>
            {platform.shortRateSummary} · 2027 {platform.country}{" "}
            {t.calcScheduleSuffix}
          </p>
        </div>
      </header>
    </>
  );
}

export function CalculatorReferenceSections({
  platform,
  relatedComparisons,
  otherPlatforms,
}: {
  platform: PlatformConfig;
  relatedComparisons: ComparisonPair[];
  otherPlatforms: PlatformConfig[];
}) {
  const { t } = useI18n();

  return (
    <>
      {/* Official 2027 Fee Schedule Table */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-4">
          <div>
            <h2
              className="text-[1.25rem] font-bold tracking-[-0.015em]"
              style={{ color: "var(--label)" }}
            >
              {platform.name} — {t.calcOfficialTitleSuffix}
            </h2>
            <p
              className="mt-0.5 text-[0.8125rem]"
              style={{ color: "var(--label-2)" }}
            >
              {t.calcReferenceLabel} {platform.officialFeeRefLabel}
            </p>
          </div>
          <Link
            href="/compare/"
            className="inline-flex items-center gap-1.5 text-[0.875rem] font-semibold hover:underline"
            style={{ color: "var(--accent-text)" }}
          >
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            {t.calcCompareOtherBtn}
          </Link>
        </div>

        <div className="apple-card overflow-x-auto">
          <table className="w-full text-left border-collapse text-[0.875rem]">
            <thead>
              <tr
                className="text-[0.75rem] font-semibold uppercase tracking-[0.03em]"
                style={{
                  color: "var(--label-2)",
                  borderBottom: "0.5px solid var(--separator)",
                }}
              >
                <th className="py-3.5 px-5">{t.calcTableFeeType}</th>
                <th className="py-3.5 px-4">{t.calcTableRate}</th>
                <th className="py-3.5 px-4">{t.calcTableAppliesTo}</th>
                <th className="py-3.5 px-5">{t.calcTableDetails}</th>
              </tr>
            </thead>
            <tbody>
              {platform.feeScheduleTable.map((row, idx) => (
                <tr key={idx} className={idx > 0 ? "apple-row-divider" : ""}>
                  <td
                    className="py-4 px-5 font-semibold"
                    style={{ color: "var(--label)" }}
                  >
                    {row.feeName}
                  </td>
                  <td
                    className="py-4 px-4 font-bold whitespace-nowrap"
                    style={{ color: "var(--accent-text)" }}
                  >
                    {row.rateDisplay}
                  </td>
                  <td className="py-4 px-4" style={{ color: "var(--label)" }}>
                    {row.appliesTo}
                  </td>
                  <td
                    className="py-4 px-5 text-[0.8125rem] leading-relaxed"
                    style={{ color: "var(--label-2)" }}
                  >
                    {row.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Formula Breakdown + Seller Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="apple-card p-6 space-y-4">
          <div
            className="flex items-center gap-2"
            style={{ color: "var(--label)" }}
          >
            <BookOpen
              className="h-5 w-5"
              style={{ color: "var(--accent-text)" }}
              aria-hidden="true"
            />
            <h2 className="text-[1.0625rem] font-bold">
              {t.calcFormulaHeadingPrefix} {platform.shortName}{" "}
              {t.calcFormulaHeadingSuffix}
            </h2>
          </div>
          <ol className="space-y-3 text-[0.875rem]">
            {platform.formulaSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[0.75rem] font-semibold"
                  style={{
                    background: "var(--fill-2)",
                    color: "var(--label)",
                  }}
                >
                  {idx + 1}
                </span>
                <span
                  className="leading-relaxed"
                  style={{ color: "var(--label-2)" }}
                >
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="apple-card p-6 space-y-4">
          <div
            className="flex items-center gap-2"
            style={{ color: "var(--label)" }}
          >
            <Lightbulb
              className="h-5 w-5"
              style={{ color: "var(--orange-text)" }}
              aria-hidden="true"
            />
            <h2 className="text-[1.0625rem] font-bold">
              {t.calcTipsHeadingPrefix} {platform.shortName}{" "}
              {t.calcTipsHeadingSuffix}
            </h2>
          </div>
          <ul className="space-y-3 text-[0.875rem]">
            {platform.tips.map((tip, idx) => (
              <li
                key={idx}
                className="rounded-[14px] p-4 leading-relaxed"
                style={{
                  background: "var(--bg-2)",
                  color: "var(--label-2)",
                }}
              >
                {tip}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Real-World Worked Examples */}
      <section className="space-y-3">
        <h2
          className="px-4 text-[1.25rem] font-bold tracking-[-0.015em]"
          style={{ color: "var(--label)" }}
        >
          {t.calcExamplesHeadingPrefix} {platform.shortName}{" "}
          {t.calcExamplesHeadingSuffix}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {platform.workedExamples.map((ex, idx) => (
            <div key={idx} className="apple-card p-5 space-y-3">
              <h3
                className="font-semibold text-[0.9375rem]"
                style={{ color: "var(--label)" }}
              >
                {ex.title}
              </h3>
              <div
                className="flex flex-wrap gap-2 text-[0.75rem] font-medium tabular-nums"
                style={{ color: "var(--label)" }}
              >
                <span
                  className="rounded-[8px] px-2.5 py-1"
                  style={{ background: "var(--bg-2)" }}
                >
                  {t.calcExamplePrice}: {platform.currencySymbol}
                  {ex.salePrice.toFixed(2)}
                </span>
                <span
                  className="rounded-[8px] px-2.5 py-1"
                  style={{ background: "var(--bg-2)" }}
                >
                  {t.calcExampleShip}: {platform.currencySymbol}
                  {ex.buyerShipping.toFixed(2)}
                </span>
                <span
                  className="rounded-[8px] px-2.5 py-1"
                  style={{ background: "var(--bg-2)" }}
                >
                  {t.calcExampleCogs}: {platform.currencySymbol}
                  {ex.itemCost.toFixed(2)}
                </span>
              </div>
              <p
                className="text-[0.875rem] leading-relaxed"
                style={{ color: "var(--label-2)" }}
              >
                {ex.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Comparisons & Other Calculators */}
      <section className="space-y-4">
        {relatedComparisons.length > 0 && (
          <div className="apple-card p-6 space-y-3">
            <h2
              className="text-[1rem] font-bold"
              style={{ color: "var(--label)" }}
            >
              {t.calcRelatedComparePrefix} {platform.shortName}{" "}
              {t.calcRelatedCompareSuffix}
            </h2>
            <div className="flex flex-wrap gap-2">
              {relatedComparisons.map((pair) => (
                <Link
                  key={pair.slug}
                  href={`/compare/${pair.slug}/`}
                  className="apple-btn apple-btn--tinted !min-h-[38px] !px-3.5 !text-[0.8125rem] !rounded-[10px]"
                >
                  {pair.headline}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="apple-card p-6 space-y-3">
          <h2
            className="text-[1rem] font-bold"
            style={{ color: "var(--label)" }}
          >
            {t.calcExploreOthersTitle}
          </h2>
          <div className="flex flex-wrap gap-2">
            {otherPlatforms.map((p) => (
              <Link
                key={p.id}
                href={`/calculators/${p.slug}/`}
                className="inline-flex items-center gap-2 min-h-[40px] rounded-[12px] px-3 py-1.5 text-[0.8125rem] font-semibold transition-opacity hover:opacity-80"
                style={{
                  background: "var(--bg-2)",
                  color: "var(--label)",
                }}
              >
                <PlatformBadge platform={p} size="sm" />
                {p.shortName}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function PairComparisonChrome({
  pair,
  platformA,
  platformB,
}: {
  pair: ComparisonPair;
  platformA: PlatformConfig;
  platformB: PlatformConfig;
}) {
  const { t } = useI18n();
  const homeHref = useHomeHref();

  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-[0.8125rem] flex-wrap"
        style={{ color: "var(--label-2)" }}
      >
        <Link href={homeHref} className="hover:underline">
          {t.breadcrumbHome}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href="/compare/" className="hover:underline">
          {t.breadcrumbCompare}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium" style={{ color: "var(--label)" }}>
          {pair.headline}
        </span>
      </nav>

      <header className="space-y-3">
        <div className="flex items-center gap-2.5">
          <PlatformBadge platform={platformA} size="md" />
          <span
            className="text-[0.75rem] font-bold uppercase tracking-[0.08em]"
            style={{ color: "var(--label-2)" }}
          >
            VS
          </span>
          <PlatformBadge platform={platformB} size="md" />
        </div>
        <h1
          className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.025em] leading-[1.12]"
          style={{ color: "var(--label)" }}
        >
          {pair.headline}
        </h1>
        <p
          className="max-w-3xl text-[1rem] leading-relaxed"
          style={{ color: "var(--label-2)" }}
        >
          {pair.intro}
        </p>
      </header>
    </>
  );
}

export function PairComparisonDetails({
  pair,
  platformA,
  platformB,
}: {
  pair: ComparisonPair;
  platformA: PlatformConfig;
  platformB: PlatformConfig;
}) {
  const { t } = useI18n();

  return (
    <>
      <section className="apple-card p-6 space-y-2">
        <div
          className="flex items-center gap-2 font-semibold text-[1rem]"
          style={{ color: "var(--label)" }}
        >
          <Scale
            className="h-5 w-5"
            style={{ color: "var(--accent-text)" }}
            aria-hidden="true"
          />
          {t.pairVerdictPrefix} {platformA.shortName} vs. {platformB.shortName}
        </div>
        <p
          className="text-[0.9375rem] leading-relaxed"
          style={{ color: "var(--label-2)" }}
        >
          {pair.verdictSummary}
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[platformA, platformB].map((plat) => (
          <div
            key={plat.id}
            className="apple-card p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 pb-4">
                <div className="flex items-center gap-2.5">
                  <PlatformBadge platform={plat} size="sm" />
                  <h2
                    className="text-[1.0625rem] font-bold"
                    style={{ color: "var(--label)" }}
                  >
                    {plat.name} {t.pairFeesSuffix}
                  </h2>
                </div>
                <Link
                  href={`/calculators/${plat.slug}/`}
                  className="text-[0.8125rem] font-semibold hover:underline inline-flex items-center gap-1"
                  style={{ color: "var(--accent-text)" }}
                >
                  {t.pairFullCalculator}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="text-[0.875rem]">
                {plat.feeScheduleTable.map((row, idx) => (
                  <div
                    key={idx}
                    className="py-3 flex items-start justify-between gap-3 apple-row-divider"
                  >
                    <div>
                      <span
                        className="font-semibold block"
                        style={{ color: "var(--label)" }}
                      >
                        {row.feeName}
                      </span>
                      <span
                        className="text-[0.75rem] block"
                        style={{ color: "var(--label-2)" }}
                      >
                        {row.appliesTo}
                      </span>
                    </div>
                    <span
                      className="font-bold text-right shrink-0"
                      style={{ color: "var(--accent-text)" }}
                    >
                      {row.rateDisplay}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div
              className="mt-4 pt-3 apple-row-divider text-[0.75rem]"
              style={{ color: "var(--label-2)" }}
            >
              {t.pairFeeOnTax}{" "}
              <strong style={{ color: "var(--label)" }}>
                {plat.chargesFeeOnSalesTax ? t.yesLabel : t.noLabel}
              </strong>{" "}
              • {t.pairFeeOnShipping}{" "}
              <strong style={{ color: "var(--label)" }}>
                {plat.chargesFeeOnShipping ? t.yesLabel : t.noLabel}
              </strong>
            </div>
          </div>
        ))}
      </section>

      <div className="apple-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2
            className="text-[1rem] font-bold"
            style={{ color: "var(--label)" }}
          >
            {t.pairBottomCtaTitle}
          </h2>
          <p
            className="text-[0.875rem] mt-0.5"
            style={{ color: "var(--label-2)" }}
          >
            {t.pairBottomCtaDesc}
          </p>
        </div>
        <Link
          href="/compare/"
          className="apple-btn apple-btn--tinted shrink-0"
        >
          {t.pairBottomCtaBtn}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}

export function AboutPageContent() {
  const { t } = useI18n();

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
          {t.aboutBadge}
        </span>
        <h1
          className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.025em]"
          style={{ color: "var(--label)" }}
        >
          {t.aboutTitlePrefix} {SITE_CONFIG.name}
        </h1>
        <p
          className="text-[1rem] leading-relaxed"
          style={{ color: "var(--label-2)" }}
        >
          {SITE_CONFIG.name} {t.aboutLead}
        </p>
      </header>

      <section className="apple-card p-6 space-y-3">
        <h2
          className="text-[1.125rem] font-bold"
          style={{ color: "var(--label)" }}
        >
          {t.aboutWhyTitle}
        </h2>
        <p
          className="text-[0.9375rem] leading-relaxed"
          style={{ color: "var(--label-2)" }}
        >
          {t.aboutWhyBody}
        </p>
      </section>

      <section className="apple-card p-6 space-y-4">
        <h2
          className="text-[1.125rem] font-bold"
          style={{ color: "var(--label)" }}
        >
          {t.aboutMethodTitle}
        </h2>
        <ul
          className="space-y-3 text-[0.9375rem]"
          style={{ color: "var(--label-2)" }}
        >
          {[
            { title: t.aboutMethod1Title, body: t.aboutMethod1Body },
            { title: t.aboutMethod2Title, body: t.aboutMethod2Body },
            { title: t.aboutMethod3Title, body: t.aboutMethod3Body },
            { title: t.aboutMethod4Title, body: t.aboutMethod4Body },
          ].map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <CheckCircle2
                className="h-4 w-4 shrink-0 mt-1"
                style={{ color: "var(--green-text)" }}
              />
              <span>
                <strong style={{ color: "var(--label)" }}>{item.title}</strong>{" "}
                {item.body}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="apple-card p-6 space-y-2 text-[0.9375rem]">
        <h2
          className="text-[1rem] font-bold"
          style={{ color: "var(--label)" }}
        >
          {t.aboutSpotTitle}
        </h2>
        <p style={{ color: "var(--label-2)" }}>
          {t.aboutSpotBodyPrefix}{" "}
          <Link
            href="/contact/"
            className="font-semibold underline"
            style={{ color: "var(--accent-text)" }}
          >
            {t.aboutSpotLinkLabel}
          </Link>
          .
        </p>
      </section>
    </article>
  );
}

export function ContactPageContent() {
  const { t } = useI18n();

  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <header className="space-y-2">
        <h1
          className="text-[2rem] font-bold tracking-[-0.025em]"
          style={{ color: "var(--label)" }}
        >
          {t.contactTitlePrefix} {SITE_CONFIG.name}
        </h1>
        <p
          className="text-[1rem] leading-relaxed"
          style={{ color: "var(--label-2)" }}
        >
          {t.contactLead}
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="apple-card p-6 space-y-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-[12px]"
            style={{
              background: "var(--fill-2)",
              color: "var(--accent-text)",
            }}
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2
            className="text-[1rem] font-bold"
            style={{ color: "var(--label)" }}
          >
            {t.contactEmailTitle}
          </h2>
          <p
            className="text-[0.875rem] leading-relaxed"
            style={{ color: "var(--label-2)" }}
          >
            {t.contactEmailDesc}
          </p>
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="inline-block text-[0.9375rem] font-semibold hover:underline"
            style={{ color: "var(--accent-text)" }}
          >
            {SITE_CONFIG.contactEmail}
          </a>
        </div>

        <div className="apple-card p-6 space-y-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-[12px]"
            style={{
              background: "var(--orange-tint)",
              color: "var(--orange-text)",
            }}
          >
            <MessageSquareWarning className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2
            className="text-[1rem] font-bold"
            style={{ color: "var(--label)" }}
          >
            {t.contactUpdateTitle}
          </h2>
          <p
            className="text-[0.875rem] leading-relaxed"
            style={{ color: "var(--label-2)" }}
          >
            {t.contactUpdateDesc}
          </p>
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}?subject=Fee%20Schedule%20Update%20Report`}
            className="inline-block text-[0.9375rem] font-semibold hover:underline"
            style={{ color: "var(--accent-text)" }}
          >
            {t.contactUpdateCta}
          </a>
        </div>
      </div>

      <section
        className="apple-card p-5 text-[0.8125rem] leading-relaxed"
        style={{ color: "var(--label-2)" }}
      >
        <strong style={{ color: "var(--label)" }}>{t.contactNoteLabel}</strong>{" "}
        {SITE_CONFIG.name} {t.contactNoteBody}
      </section>
    </article>
  );
}

export function NotFoundContent() {
  const { t } = useI18n();
  const homeHref = useHomeHref();

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 text-center space-y-6">
      <div
        className="inline-flex items-center justify-center rounded-full px-3.5 py-1 text-[0.75rem] font-semibold uppercase tracking-[0.06em]"
        style={{ background: "var(--fill-2)", color: "var(--label-2)" }}
      >
        {t.notFoundBadge}
      </div>
      <h1
        className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.025em]"
        style={{ color: "var(--label)" }}
      >
        {t.notFoundTitle}
      </h1>
      <p
        className="text-[1rem] max-w-xl mx-auto leading-relaxed"
        style={{ color: "var(--label-2)" }}
      >
        {t.notFoundDesc}
      </p>

      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link href={homeHref} className="apple-btn apple-btn--prominent">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.notFoundBackHome}
        </Link>
        <Link href="/compare/" className="apple-btn apple-btn--tinted">
          <Scale className="h-4 w-4" aria-hidden="true" />
          {t.heroBtnSecondary}
        </Link>
      </div>

      <div className="pt-8 apple-row-divider">
        <p
          className="text-[0.75rem] font-semibold uppercase tracking-[0.04em] mb-3 flex items-center justify-center gap-1.5"
          style={{ color: "var(--label-2)" }}
        >
          <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
          {t.notFoundPopularTitle}
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {PLATFORM_LIST.map((p) => (
            <Link
              key={p.id}
              href={`/calculators/${p.slug}/`}
              className="rounded-[10px] px-3 py-1.5 text-[0.8125rem] font-medium transition-opacity hover:opacity-80"
              style={{ background: "var(--bg-cell)", color: "var(--label)" }}
            >
              {p.shortName}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
