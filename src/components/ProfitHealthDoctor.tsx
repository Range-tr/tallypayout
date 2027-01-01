"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Copy,
  ImageDown,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { PlatformConfig } from "@/data/platforms";
import { CalculationResult } from "@/lib/fee-engine";
import { ProfitHealthReport } from "@/lib/profit-intelligence";
import { exportProfitReportCardPng } from "@/lib/report-card-png";
import { runAiStrategyAudit, StrategyAuditResult } from "@/lib/ai-client";
import { useI18n } from "@/components/LanguageProvider";
import { useTheme } from "@/components/ThemeProvider";

function fmt(val: number, sym: string): string {
  const sign = val < 0 ? "-" : "";
  return `${sign}${sym}${Math.abs(val).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function ProfitHealthDoctor({
  platform,
  result,
  report,
  itemCost,
  sellerShipping,
  breakEvenPrice,
  onApplyPrice,
}: {
  platform: PlatformConfig;
  result: CalculationResult;
  report: ProfitHealthReport;
  itemCost: number;
  sellerShipping: number;
  breakEvenPrice: number | null;
  onApplyPrice: (newPrice: number) => void;
}) {
  const { locale, t } = useI18n();
  const { theme } = useTheme();
  const sym = platform.currencySymbol;

  const [aiLoading, setAiLoading] = useState(false);
  const [aiAudit, setAiAudit] = useState<StrategyAuditResult | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const gradeColors: Record<
    ProfitHealthReport["grade"],
    { bg: string; fg: string }
  > = {
    S: { bg: "var(--green-tint)", fg: "var(--green-text)" },
    A: { bg: "var(--green-tint)", fg: "var(--green-text)" },
    B: { bg: "var(--fill-2)", fg: "var(--accent-text)" },
    C: { bg: "var(--orange-tint)", fg: "var(--orange-text)" },
    D: { bg: "var(--red-tint)", fg: "var(--red-text)" },
  };
  const gc = gradeColors[report.grade];

  const handleExportPng = () => {
    exportProfitReportCardPng({
      platform,
      result,
      itemCost,
      sellerShipping,
      breakEvenPrice,
      breakEvenRoas: report.breakEvenRoas,
      healthScore: report.score,
      healthGrade: report.grade,
      darkMode: theme === "dark",
      labels: {
        subtitle: t.reportCardSubtitle,
        netProfit: t.estNetProfit,
        margin: t.marginLabel,
        roi: t.roiLabel,
        breakEven: t.breakEvenLabel,
        beRoas: t.bulkColBeRoas,
        totalFees: t.totalPlatformFees,
        cogs: t.sankeyCogs,
        shipping: t.sankeyShipping,
        healthScore: t.doctorScoreLabel,
        watermark: t.reportCardWatermark,
      },
    });
  };

  const handleRunAiAudit = async () => {
    setAiLoading(true);
    try {
      const res = await runAiStrategyAudit(
        {
          platformName: platform.name,
          currencySymbol: sym,
          salePrice: result.salePrice,
          netProfit: result.netProfit,
          marginPct: result.profitMarginPct,
          effectiveFeePct: result.effectiveFeeRatePct,
          breakEvenRoas: report.breakEvenRoas,
          sellerShipping,
        },
        locale
      );
      setAiAudit(res);
    } finally {
      setAiLoading(false);
    }
  };

  const handleCopyChatGptPrompt = async () => {
    const prompt = `Act as an expert e-commerce pricing strategist for ${platform.name}. My 2027 unit economics: Sale Price ${fmt(result.salePrice, sym)}, COGS ${fmt(itemCost, sym)}, Seller Shipping ${fmt(sellerShipping, sym)}, Platform Fees ${fmt(result.totalFees, sym)} (${result.effectiveFeeRatePct.toFixed(1)}%), Net Profit ${fmt(result.netProfit, sym)} (${result.profitMarginPct.toFixed(1)}% margin, Break-Even ROAS ${report.breakEvenRoas ? report.breakEvenRoas.toFixed(2) + "x" : "N/A"}). Suggest 3 concrete pricing, bundle, and ad-spend tactics to lift monthly net profit.`;
    try {
      await navigator.clipboard.writeText(prompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div
      className="rounded-[18px] p-5 space-y-4"
      style={{
        background: "var(--bg-cell)",
        border: "1px solid var(--border)",
      }}
    >
      {/* Header: Health Grade Gauge + Export PNG & AI Strategy Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-[13px] text-[1.25rem] font-extrabold tabular-nums"
            style={{ background: gc.bg, color: gc.fg }}
          >
            {report.grade}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span
                className="text-[0.9375rem] font-bold"
                style={{ color: "var(--label)" }}
              >
                {t.doctorTitle}
              </span>
              <span
                className="rounded-full px-2 py-0.5 text-[0.75rem] font-bold tabular-nums"
                style={{ background: gc.bg, color: gc.fg }}
              >
                {report.score}/100
              </span>
            </div>
            <span
              className="text-[0.75rem]"
              style={{ color: "var(--label-2)" }}
            >
              {report.adSafetyLevel === "strong"
                ? t.doctorStatusStrong
                : report.adSafetyLevel === "moderate"
                ? t.doctorStatusModerate
                : report.adSafetyLevel === "risky"
                ? t.doctorStatusRisky
                : t.doctorStatusLoss}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportPng}
            className="apple-btn apple-btn--tinted !min-h-[34px] !px-3 !text-[0.75rem]"
          >
            <ImageDown className="h-3.5 w-3.5" aria-hidden="true" />
            {t.exportReportPng}
          </button>
          <button
            type="button"
            onClick={handleRunAiAudit}
            disabled={aiLoading}
            className="apple-btn apple-btn--prominent !min-h-[34px] !px-3 !text-[0.75rem]"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {aiLoading ? t.aiThinking : t.aiStrategyBtn}
          </button>
        </div>
      </div>

      {/* Concrete Deterministic Fix Cards */}
      <div className="space-y-2.5 text-[0.8125rem]">
        {/* Cliff Alert (Poshmark $15, eBay $10, StockX $5 min) */}
        {report.cliffAlert.detected && (
          <div
            className="rounded-[12px] p-3 flex flex-wrap items-center justify-between gap-2"
            style={{
              background: "var(--orange-tint)",
              color: "var(--label)",
            }}
          >
            <span className="flex items-start gap-2 leading-snug">
              <AlertTriangle
                className="h-4 w-4 shrink-0 mt-0.5"
                style={{ color: "var(--orange-text)" }}
                aria-hidden="true"
              />
              <span>
                {report.cliffAlert.kind === "stockx_min5"
                  ? t.doctorCliffStockx
                  : `${t.doctorCliffPrefix} ${fmt(report.cliffAlert.suggestedPrice, sym)} (+${fmt(report.cliffAlert.extraProfitPerOrder, sym)}${t.impactPerOrder})`}
              </span>
            </span>
            <button
              type="button"
              onClick={() => onApplyPrice(report.cliffAlert.suggestedPrice)}
              className="rounded-full px-3 py-1 text-[0.75rem] font-semibold cursor-pointer"
              style={{
                background: "var(--bg-cell)",
                color: "var(--label)",
                border: "1px solid var(--border-strong)",
              }}
            >
              {t.doctorApplyBtn} {fmt(report.cliffAlert.suggestedPrice, sym)}
            </button>
          </div>
        )}

        {/* 1-Click Price Optimization Suggestion */}
        {report.priceBumpSuggestion && (
          <div
            className="rounded-[12px] p-3 flex flex-wrap items-center justify-between gap-2"
            style={{ background: "var(--bg-2)", color: "var(--label)" }}
          >
            <span className="flex items-start gap-2 leading-snug">
              <Zap
                className="h-4 w-4 shrink-0 mt-0.5"
                style={{ color: "var(--accent-text)" }}
                aria-hidden="true"
              />
              <span>
                {t.doctorPriceBumpPrefix}{" "}
                <strong>
                  +{fmt(report.priceBumpSuggestion.deltaPrice, sym)}
                </strong>{" "}
                ({fmt(report.priceBumpSuggestion.suggestedPrice, sym)}) →{" "}
                <strong style={{ color: "var(--green-text)" }}>
                  +{fmt(report.priceBumpSuggestion.extraMonthlyProfit100, sym)}
                  {t.perMonthUnit}
                </strong>{" "}
                ({report.priceBumpSuggestion.newMarginPct.toFixed(1)}%)
              </span>
            </span>
            <button
              type="button"
              onClick={() =>
                onApplyPrice(report.priceBumpSuggestion!.suggestedPrice)
              }
              className="rounded-full px-3 py-1 text-[0.75rem] font-semibold cursor-pointer shrink-0"
              style={{
                background: "var(--bg-cell)",
                color: "var(--accent-text)",
                border: "1px solid var(--border-strong)",
              }}
            >
              {t.doctorApplyBtn}
            </button>
          </div>
        )}

        {/* Cross-Platform Migration Upgrade */}
        {report.crossPlatformUpgrade && (
          <div
            className="rounded-[12px] p-3 flex flex-wrap items-center justify-between gap-2"
            style={{ background: "var(--bg-2)", color: "var(--label)" }}
          >
            <span className="flex items-start gap-2 leading-snug">
              <TrendingUp
                className="h-4 w-4 shrink-0 mt-0.5"
                style={{ color: "var(--green-text)" }}
                aria-hidden="true"
              />
              <span>
                {t.doctorSwitchPrefix}{" "}
                <strong>{report.crossPlatformUpgrade.bestPlatformName}</strong>{" "}
                →{" "}
                <strong style={{ color: "var(--green-text)" }}>
                  +{fmt(report.crossPlatformUpgrade.extraProfitPerOrder, sym)}
                  {t.impactPerOrder}
                </strong>{" "}
                ({fmt(report.crossPlatformUpgrade.extraProfitPerYear100Mo, sym)}
                /yr)
              </span>
            </span>
            <Link
              href={`/calculators/${report.crossPlatformUpgrade.bestPlatformSlug}/`}
              className="inline-flex items-center gap-1 text-[0.75rem] font-semibold hover:underline shrink-0"
              style={{ color: "var(--accent-text)" }}
            >
              {t.openCalculator}
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      {/* AI Strategy Audit Output */}
      {aiAudit && (
        <div
          className="rounded-[14px] p-4 space-y-2.5 text-[0.8125rem]"
          style={{
            background: "var(--bg-2)",
            border: "1px solid var(--border-strong)",
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1.5 font-semibold"
              style={{ color: "var(--accent-text)" }}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {aiAudit.source === "workers-ai"
                ? t.aiBadgeEdge
                : t.aiBadgeSmartLocal}
            </span>
            <button
              type="button"
              onClick={handleCopyChatGptPrompt}
              className="inline-flex items-center gap-1 text-[0.75rem] font-medium hover:underline cursor-pointer"
              style={{ color: "var(--label-2)" }}
            >
              {copiedPrompt ? (
                <>
                  <Check className="h-3 w-3" />
                  {t.copied}
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  {t.aiCopyPrompt}
                </>
              )}
            </button>
          </div>
          <ul className="space-y-2 leading-relaxed" style={{ color: "var(--label)" }}>
            <li>
              <strong style={{ color: "var(--label-2)" }}>
                1. {t.aiTipPricing}:{" "}
              </strong>
              {aiAudit.pricingTip}
            </li>
            <li>
              <strong style={{ color: "var(--label-2)" }}>
                2. {t.aiTipBundle}:{" "}
              </strong>
              {aiAudit.bundleTip}
            </li>
            <li>
              <strong style={{ color: "var(--label-2)" }}>
                3. {t.aiTipChannel}:{" "}
              </strong>
              {aiAudit.channelHook}
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
