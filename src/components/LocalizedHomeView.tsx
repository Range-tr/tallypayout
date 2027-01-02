"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  Globe2,
  RotateCcw,
  Sparkles,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";
import {
  getPlatformById,
  getPlatformGroup,
  PlatformGroup,
  PlatformId,
  UK_PLATFORMS,
  US_PLATFORMS,
} from "@/data/platforms";
import { getFeeSeries } from "@/data/fee-series";
import { SCENARIOS } from "@/data/scenarios";
import { COMPARISON_PAIRS } from "@/data/comparisons";
import { calculateFees } from "@/lib/fee-engine";
import {
  calculateCrossBorderEconomics,
  calculateReturnAdjustedProfit,
} from "@/lib/real-world-profit";
import { PlatformBadge } from "@/components/PlatformBadge";
import { MultiPlatformCompare } from "@/components/MultiPlatformCompare";
import { MiniFeeSparkline } from "@/components/FeeTrendChart";
import { AiSpotlightBar } from "@/components/AiSpotlightBar";
import { HeroLiveArena } from "@/components/HeroLiveArena";
import { useSellerWorkspace } from "@/components/SellerWorkspaceProvider";
import {
  AnimatedKpiStrip,
  DraggableStudioSection,
  FloatingMarketplaceWall,
  ScrollReveal,
} from "@/components/InteractiveMotionStages";
import { Locale, TRANSLATIONS } from "@/i18n/translations";
import { STUDIO_TRANSLATIONS } from "@/i18n/studio-translations";

type ShowcaseTab = "arena" | "ai" | "audit" | "stress" | "history";

const SOCIAL_AVATAR_PLATFORMS: PlatformId[] = [
  "tiktok-shop",
  "etsy",
  "amazon-fba",
  "ebay",
  "shopify",
];

const HISTORY_SHOWCASE_IDS: PlatformId[] = [
  "tiktok-shop",
  "etsy",
  "depop",
  "ebay",
  "mercari",
  "poshmark",
  "amazon-fba",
  "vinted-uk",
];

export function LocalizedHomeView({ locale }: { locale: Locale }) {
  const t = TRANSLATIONS[locale];
  const st = STUDIO_TRANSLATIONS[locale];
  const { defaults, togglePinPlatform } = useSellerWorkspace();

  const [activeTab, setActiveTab] = useState<ShowcaseTab>("arena");
  const [usGroupFilter, setUsGroupFilter] = useState<
    "all" | "pinned" | PlatformGroup
  >("all");
  const [externalAiQuery, setExternalAiQuery] = useState<string>("");

  // Mini Return & Cross-Border Stress preview controls inside Studio Tab 4
  const [stressReturnPct, setStressReturnPct] = useState<number>(16);
  const [stressCny, setStressCny] = useState<number>(68);

  const snapRef = useRef<HTMLDivElement>(null);

  // Listen to navbar "/" command bar AI queries or ?ai= URL query param
  useEffect(() => {
    const onCustomQuery = (e: Event) => {
      const q = (e as CustomEvent<{ query?: string }>).detail?.query;
      if (q) {
        setActiveTab("ai");
        setExternalAiQuery(q);
      }
    };
    window.addEventListener("tp:ai-query", onCustomQuery);

    if (typeof window !== "undefined") {
      const sp = new URLSearchParams(window.location.search);
      const urlAi = sp.get("ai");
      if (urlAi) {
        setActiveTab("ai");
        setExternalAiQuery(urlAi);
      }
    }
    return () => window.removeEventListener("tp:ai-query", onCustomQuery);
  }, []);

  const scrollSnap = (dir: -1 | 1) => {
    snapRef.current?.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  // Compute live Return & Cross-Border preview for Tab 4 ($48 item)
  const stressPreview = (() => {
    const ids: PlatformId[] = ["amazon-fba", "tiktok-shop", "etsy", "shopify"];
    return ids.map((id) => {
      const plat = getPlatformById(id);
      const ship = id === "amazon-fba" ? 1.1 : 5.0;
      const base = calculateFees(id, {
        salePrice: 48,
        buyerShipping: 0,
        sellerShippingCost: ship,
        itemCost: stressCny / 7.2,
        salesTaxRate: 7,
        shippingMode: "free_shipping",
      });
      const cb = calculateCrossBorderEconomics(base, {
        sourcingCny: stressCny,
        weightGrams: 350,
        firstLegRateCnyPerKg: 48,
        fxCnyPerUnit: 7.2,
        importTariffPct: 10,
        outputVatPct: 0,
        payoutFxSpreadPct: 0.7,
        localFulfillmentCost: ship,
      });
      const ret = calculateReturnAdjustedProfit(
        { ...base, netProfit: cb.netProfitMarket },
        stressCny / 7.2,
        ship,
        {
          returnRatePct: stressReturnPct,
          returnShippingCost: id === "amazon-fba" ? 0 : 4.2,
          unsellableWriteOffPct: 20,
        }
      );
      return {
        plat,
        blendedUsd: ret.expectedNetProfit,
        blendedCny: ret.expectedNetProfit * 7.2,
        ceilingPct: ret.maxBreakEvenReturnRatePct,
      };
    });
  })();

  const showcaseTabs: {
    id: ShowcaseTab;
    label: string;
    icon: typeof Zap;
  }[] = [
    { id: "arena", label: st.showcaseTabArena, icon: Zap },
    { id: "ai", label: st.showcaseTabAi, icon: Sparkles },
    { id: "audit", label: st.showcaseTabAudit, icon: FileCheck2 },
    { id: "stress", label: st.showcaseTabStress, icon: Globe2 },
    { id: "history", label: st.showcaseTabHistory, icon: TrendingUp },
  ];

  return (
    <div className="min-w-0 w-full overflow-x-clip">
      {/* =================================================================== */}
      {/* 1. AIRY ASYMMETRIC TWO-TONE HERO + ELEVATED DARK STUDIO FRAME       */}
      {/* =================================================================== */}
      <section className="editorial-hero-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-10 sm:pt-20 sm:pb-14">
          {/* Asymmetric Editorial Top Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-12">
            {/* Left: Bold 3-Line Two-Tone Display Headline + Breathable Subtitle */}
            <div className="max-w-2xl space-y-5">
              <h1 className="text-[2.375rem] sm:text-[3.375rem] font-extrabold tracking-[-0.04em] leading-[1.05]">
                <span className="block" style={{ color: "var(--label)" }}>
                  {st.heroTwoTone1}
                </span>
                <span className="block" style={{ color: "var(--label)" }}>
                  {st.heroTwoTone2}
                </span>
                <span
                  className="block"
                  style={{ color: "var(--label-muted-hero)" }}
                >
                  {st.heroTwoTone3Muted}
                </span>
              </h1>

              <p
                className="max-w-xl text-[1rem] sm:text-[1.0625rem] leading-[1.62]"
                style={{ color: "var(--label-2)" }}
              >
                {t.heroSubtitle}
              </p>
            </div>

            {/* Right: Floating Free/Local Action Block + 15-Marketplace Proof Pill */}
            <div className="w-full lg:max-w-[390px] space-y-3.5 shrink-0">
              <div className="flex items-center justify-between gap-4 px-1">
                <div className="text-[0.84375rem] leading-snug">
                  <div
                    className="font-bold"
                    style={{ color: "var(--label)" }}
                  >
                    {st.heroFreeBold}
                  </div>
                  <div style={{ color: "var(--label-2)" }}>
                    {st.heroFreeSub}
                  </div>
                </div>
                <a
                  href="#calculators"
                  className="apple-btn apple-btn--prominent !min-h-[38px] !px-4 !text-[0.8125rem] shrink-0"
                >
                  {st.heroJoinBtn}
                </a>
              </div>

              <div
                className="rounded-[18px] px-4 py-3 flex items-center gap-3.5 shadow-sm"
                style={{
                  background: "var(--bg-cell)",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="flex items-center -space-x-2 shrink-0">
                  {SOCIAL_AVATAR_PLATFORMS.map((id) => (
                    <div
                      key={id}
                      className="rounded-[10px] ring-2 ring-[var(--bg-cell)] transition-transform hover:-translate-y-0.5"
                    >
                      <PlatformBadge
                        platform={getPlatformById(id)}
                        size="sm"
                      />
                    </div>
                  ))}
                </div>
                <span
                  className="text-[0.8125rem] font-medium leading-snug"
                  style={{ color: "var(--label-2)" }}
                >
                  {st.heroUsedAcross}
                </span>
              </div>
            </div>
          </div>

          {/* Center Pill Tab Bar + Dark Showcase Studio Bezel */}
          <div id="studio-showcase" className="mt-12 sm:mt-16 space-y-5">
            {/* Pill Tab Switcher */}
            <div
              role="tablist"
              aria-label="Interactive Profit Studio Modes"
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {showcaseTabs.map((tab) => {
                const Icon = tab.icon;
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className="tp-pill-tab"
                  >
                    <Icon
                      className="h-3.5 w-3.5"
                      style={{
                        color: selected
                          ? "var(--accent-text)"
                          : "var(--label-3)",
                      }}
                      aria-hidden="true"
                    />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Dark Showcase Tablet Bezel + Ambient Drifting Aurora */}
            <div className="tp-studio-stage">
              <div aria-hidden="true" className="tp-aurora-orb" />

              <div className="tp-studio-bezel">
                {/* Sleek Dark Studio Chrome Bar */}
                <div className="flex items-center justify-between gap-3 px-3.5 pt-1 pb-2.5 text-[0.75rem] text-zinc-400">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-600/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-600/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                    <span className="ml-2 font-semibold text-zinc-200 tracking-[-0.01em]">
                      TallyPayout Studio
                    </span>
                  </div>

                  <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-0.5 text-[0.71875rem] text-zinc-300 font-mono-num">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    tallypayout.com · 2027 US &amp; UK Schedules
                  </div>

                  <Link
                    href="/statement-audit/"
                    className="inline-flex items-center gap-1 rounded-full bg-[#017c6e] hover:bg-[#016358] text-white px-3 py-1 text-[0.71875rem] font-semibold transition-colors"
                  >
                    {st.navAudit}
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>

                {/* Active Interactive Studio Screen */}
                <div className="tp-studio-screen p-2 sm:p-3">
                  {activeTab === "arena" && (
                    <div key="arena" className="tp-panel-animate">
                      <HeroLiveArena />
                    </div>
                  )}

                  {activeTab === "ai" && (
                    <div key="ai" className="tp-panel-animate">
                      <AiSpotlightBar initialQuery={externalAiQuery} />
                    </div>
                  )}

                  {activeTab === "audit" && (
                    <div
                      key="audit"
                      className="tp-panel-animate apple-card p-6 sm:p-8 space-y-6"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <span className="tp-mint-badge">
                            {st.auditBadge}
                          </span>
                          <h2
                            className="text-[1.375rem] font-bold tracking-[-0.02em] pt-1"
                            style={{ color: "var(--label)" }}
                          >
                            {st.auditTitle}
                          </h2>
                          <p
                            className="text-[0.875rem] max-w-2xl"
                            style={{ color: "var(--label-2)" }}
                          >
                            {st.auditSubtitle}
                          </p>
                        </div>
                        <Link
                          href="/statement-audit/"
                          className="apple-btn apple-btn--prominent shrink-0"
                        >
                          {st.auditUploadBtn}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                        {[
                          {
                            label: st.auditKpiGross,
                            value: "$1,482.50",
                            color: "var(--label)",
                          },
                          {
                            label: st.auditKpiBleed,
                            value: "-$419.35",
                            color: "var(--orange-text)",
                          },
                          {
                            label: st.auditKpiLosingOrders,
                            value: "3 / 12 (25%)",
                            color: "var(--red-text)",
                          },
                          {
                            label: st.auditKpiTrueNet,
                            value: "+$412.15",
                            color: "var(--green-text)",
                          },
                        ].map((k) => (
                          <div
                            key={k.label}
                            className="rounded-[18px] p-4"
                            style={{
                              background: "var(--bg-2)",
                              border: "1px solid var(--border)",
                            }}
                          >
                            <div
                              className="text-[0.75rem] font-medium"
                              style={{ color: "var(--label-2)" }}
                            >
                              {k.label}
                            </div>
                            <div
                              className="mt-1.5 text-[1.375rem] font-bold font-mono-num"
                              style={{ color: k.color }}
                            >
                              {k.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "stress" && (
                    <div
                      key="stress"
                      className="tp-panel-animate apple-card p-6 sm:p-8 space-y-6"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <span className="tp-mint-badge">
                            {st.stressBadge}
                          </span>
                          <h2
                            className="mt-2 text-[1.25rem] sm:text-[1.375rem] font-bold tracking-[-0.02em]"
                            style={{ color: "var(--label)" }}
                          >
                            {st.stressTitle}
                          </h2>
                        </div>

                        <div className="flex flex-wrap items-center gap-5">
                          <label className="text-[0.8125rem] font-semibold space-y-1">
                            <span
                              className="flex items-center gap-1.5"
                              style={{ color: "var(--label-2)" }}
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                              {st.retRateLabel}:{" "}
                              <strong style={{ color: "var(--red-text)" }}>
                                {stressReturnPct}%
                              </strong>
                            </span>
                            <input
                              type="range"
                              min={0}
                              max={35}
                              value={stressReturnPct}
                              onChange={(e) =>
                                setStressReturnPct(parseInt(e.target.value, 10))
                              }
                              className="w-40 accent-[var(--accent)] block cursor-pointer"
                            />
                          </label>

                          <label className="text-[0.8125rem] font-semibold space-y-1">
                            <span
                              className="block"
                              style={{ color: "var(--label-2)" }}
                            >
                              {st.cbSourcingCny}:{" "}
                              <strong style={{ color: "var(--label)" }}>
                                ¥{stressCny}
                              </strong>
                            </span>
                            <input
                              type="range"
                              min={25}
                              max={150}
                              step={5}
                              value={stressCny}
                              onChange={(e) =>
                                setStressCny(parseInt(e.target.value, 10))
                              }
                              className="w-40 accent-[var(--accent)] block cursor-pointer"
                            />
                          </label>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                        {stressPreview.map((item) => (
                          <Link
                            key={item.plat.id}
                            href={`/calculators/${item.plat.slug}/?p=48&c=${(
                              stressCny / 7.2
                            ).toFixed(2)}&sm=free_shipping`}
                            className="rounded-[18px] p-4 transition-transform hover:-translate-y-0.5"
                            style={{
                              background: "var(--bg-2)",
                              border: "1px solid var(--border)",
                            }}
                          >
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-2">
                                <PlatformBadge
                                  platform={item.plat}
                                  size="sm"
                                />
                                <span
                                  className="text-[0.875rem] font-bold"
                                  style={{ color: "var(--label)" }}
                                >
                                  {item.plat.shortName}
                                </span>
                              </span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                style={{ color: "var(--accent-text)" }}
                              />
                            </div>
                            <div
                              className="mt-3 text-[1.375rem] font-bold font-mono-num"
                              style={{
                                color:
                                  item.blendedUsd >= 0
                                    ? "var(--green-text)"
                                    : "var(--red-text)",
                              }}
                            >
                              ${item.blendedUsd.toFixed(2)}{" "}
                              <span className="text-[0.8125rem] font-semibold opacity-80">
                                (¥{item.blendedCny.toFixed(0)})
                              </span>
                            </div>
                            <div
                              className="mt-1 text-[0.71875rem] font-mono-num"
                              style={{ color: "var(--label-2)" }}
                            >
                              {st.retMaxCeiling}:{" "}
                              {item.ceilingPct !== null
                                ? `${item.ceilingPct.toFixed(1)}%`
                                : "0.0%"}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "history" && (
                    <div
                      key="history"
                      className="tp-panel-animate apple-card p-6 sm:p-8 space-y-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <span className="tp-mint-badge">2018 → 2027</span>
                          <h2
                            className="mt-2 text-[1.25rem] font-bold"
                            style={{ color: "var(--label)" }}
                          >
                            {t.historyBannerTitle}
                          </h2>
                        </div>
                        <Link
                          href="/fee-history/"
                          className="apple-btn apple-btn--prominent !min-h-[38px] !text-[0.8125rem]"
                        >
                          {t.historyBannerCta}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {HISTORY_SHOWCASE_IDS.map((id) => {
                          const plat = getPlatformById(id);
                          const series = getFeeSeries(id);
                          const first = series.points[0].rate;
                          const last =
                            series.points[series.points.length - 1].rate;
                          const delta = last - first;

                          return (
                            <Link
                              key={id}
                              href={`/calculators/${plat.slug}/`}
                              className="rounded-[18px] p-4 flex items-center justify-between gap-2 transition-transform hover:-translate-y-0.5"
                              style={{
                                background: "var(--bg-2)",
                                border: "1px solid var(--border)",
                              }}
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <PlatformBadge platform={plat} size="sm" />
                                  <span
                                    className="text-[0.84375rem] font-bold truncate"
                                    style={{ color: "var(--label)" }}
                                  >
                                    {plat.shortName}
                                  </span>
                                </div>
                                <div
                                  className="mt-2 text-[0.75rem] font-mono-num"
                                  style={{
                                    color:
                                      delta > 0.05
                                        ? "var(--red-text)"
                                        : delta < -0.05
                                        ? "var(--green-text)"
                                        : "var(--label-2)",
                                  }}
                                >
                                  {last.toFixed(1)}% (
                                  {delta > 0.05
                                    ? `+${delta.toFixed(1)}%`
                                    : delta < -0.05
                                    ? `${delta.toFixed(1)}%`
                                    : "0.0%"}
                                  )
                                </div>
                              </div>
                              <MiniFeeSparkline platformId={id} />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. BREATHABLE MAIN STUDIO FLOW                                      */}
      {/* =================================================================== */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 space-y-24">
        {/* Big Borderless Count-Up KPI Strip */}
        <AnimatedKpiStrip locale={locale} />

        {/* Interactive Accordion + 2D Draggable Dotted Profit Canvas */}
        <ScrollReveal>
          <DraggableStudioSection locale={locale} />
        </ScrollReveal>

        {/* Counter-Oscillating Vertical Floating 15-Marketplace Wall */}
        <ScrollReveal>
          <FloatingMarketplaceWall locale={locale} />
        </ScrollReveal>

        {/* Direct Accessible US ($) Calculator Grid (#calculators) with Category & Pinned Filter Pills */}
        <ScrollReveal>
          <section id="calculators" className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <h2
                  className="text-[1.625rem] sm:text-[1.875rem] font-bold tracking-[-0.025em]"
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

              {/* Warm Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: "all", label: st.groupAll },
                    { id: "pinned", label: st.groupPinned, star: true },
                    { id: "flagship", label: st.groupFlagship },
                    { id: "resale", label: st.groupResale },
                    { id: "payments", label: st.groupPayments },
                  ] as const
                ).map((pill) => {
                  const active = usGroupFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setUsGroupFilter(pill.id)}
                      className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.78125rem] font-semibold transition-all cursor-pointer active:scale-95"
                      style={{
                        background: active
                          ? "var(--btn-primary-bg)"
                          : "var(--bg-cell)",
                        color: active
                          ? "var(--btn-primary-fg)"
                          : "var(--label-2)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {"star" in pill && pill.star && (
                        <Star className="h-3 w-3 fill-current" />
                      )}
                      <span>{pill.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[...US_PLATFORMS]
                .filter((p) => {
                  if (usGroupFilter === "all") return true;
                  if (usGroupFilter === "pinned")
                    return defaults.pinnedPlatforms.includes(p.id);
                  return getPlatformGroup(p.id) === usGroupFilter;
                })
                .sort((a, b) => {
                  const ap = defaults.pinnedPlatforms.includes(a.id) ? 0 : 1;
                  const bp = defaults.pinnedPlatforms.includes(b.id) ? 0 : 1;
                  return ap - bp;
                })
                .map((platform) => {
                  const pinned = defaults.pinnedPlatforms.includes(platform.id);
                  return (
                    <div
                      key={platform.id}
                      className="apple-card group relative p-5 flex flex-col justify-between transition-transform hover:-translate-y-0.5"
                    >
                      <button
                        type="button"
                        onClick={() => togglePinPlatform(platform.id)}
                        aria-label={`Pin ${platform.shortName}`}
                        title={st.calcPinPlatform}
                        className="absolute top-3.5 right-3.5 inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-[var(--fill)] cursor-pointer z-10"
                        style={{
                          color: pinned
                            ? "var(--accent-text)"
                            : "var(--label-3)",
                        }}
                      >
                        <Star
                          className={`h-3.5 w-3.5 ${
                            pinned ? "fill-current" : ""
                          }`}
                        />
                      </button>

                      <Link
                        href={`/calculators/${platform.slug}/`}
                        className="flex-1 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 pr-7">
                            <PlatformBadge platform={platform} size="md" />
                            <MiniFeeSparkline platformId={platform.id} />
                          </div>
                          <h3
                            className="mt-4 text-[1rem] font-bold"
                            style={{ color: "var(--label)" }}
                          >
                            {platform.shortName}
                          </h3>
                          <p
                            className="mt-1 text-[0.8125rem] tabular-nums leading-snug"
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
                    </div>
                  );
                })}
            </div>
          </section>
        </ScrollReveal>

        {/* Direct Accessible UK (£) Calculator Grid (#uk-calculators) */}
        <ScrollReveal>
          <section id="uk-calculators" className="space-y-6">
            <div>
              <h2
                className="text-[1.625rem] sm:text-[1.875rem] font-bold tracking-[-0.025em]"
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...UK_PLATFORMS]
                .sort((a, b) => {
                  const ap = defaults.pinnedPlatforms.includes(a.id) ? 0 : 1;
                  const bp = defaults.pinnedPlatforms.includes(b.id) ? 0 : 1;
                  return ap - bp;
                })
                .map((platform) => {
                  const pinned = defaults.pinnedPlatforms.includes(platform.id);
                  return (
                    <div
                      key={platform.id}
                      className="apple-card group relative p-5 flex flex-col justify-between transition-transform hover:-translate-y-0.5"
                    >
                      <button
                        type="button"
                        onClick={() => togglePinPlatform(platform.id)}
                        aria-label={`Pin ${platform.shortName}`}
                        title={st.calcPinPlatform}
                        className="absolute top-3.5 right-3.5 inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-[var(--fill)] cursor-pointer z-10"
                        style={{
                          color: pinned
                            ? "var(--accent-text)"
                            : "var(--label-3)",
                        }}
                      >
                        <Star
                          className={`h-3.5 w-3.5 ${
                            pinned ? "fill-current" : ""
                          }`}
                        />
                      </button>

                      <Link
                        href={`/calculators/${platform.slug}/`}
                        className="flex-1 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 pr-7">
                            <PlatformBadge platform={platform} size="md" />
                            <MiniFeeSparkline platformId={platform.id} />
                          </div>
                          <h3
                            className="mt-4 text-[1rem] font-bold"
                            style={{ color: "var(--label)" }}
                          >
                            {platform.shortName}
                          </h3>
                          <p
                            className="mt-1 text-[0.8125rem] tabular-nums leading-snug"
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
                    </div>
                  );
                })}
            </div>
          </section>
        </ScrollReveal>

        {/* Live Side-by-Side Comparison Matrix */}
        <ScrollReveal>
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2
                  className="text-[1.625rem] sm:text-[1.875rem] font-bold tracking-[-0.025em]"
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
        </ScrollReveal>

        {/* Horizontal Scroll-Snap Real Seller Scenarios & Head-to-Head Track */}
        <ScrollReveal>
          <section id="scenarios" className="space-y-7">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="text-[1.875rem] sm:text-[2.25rem] font-bold tracking-[-0.03em] leading-[1.12]">
                <span className="block" style={{ color: "var(--label)" }}>
                  {st.snapTitle1}
                </span>
                <span
                  className="block"
                  style={{ color: "var(--label-muted-hero)" }}
                >
                  {st.snapTitle2Muted}
                </span>
              </h2>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollSnap(-1)}
                  aria-label="Scroll scenarios left"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[var(--fill)] cursor-pointer"
                  style={{
                    background: "var(--bg-cell)",
                    border: "1px solid var(--border)",
                    color: "var(--label)",
                  }}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollSnap(1)}
                  aria-label="Scroll scenarios right"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[var(--fill)] cursor-pointer"
                  style={{
                    background: "var(--bg-cell)",
                    border: "1px solid var(--border)",
                    color: "var(--label)",
                  }}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={snapRef}
              className="tp-snap-track flex gap-4 overflow-x-auto pb-3"
            >
              {COMPARISON_PAIRS.slice(0, 6).map((pair) => {
                const platA = getPlatformById(pair.platformA);
                const platB = getPlatformById(pair.platformB);
                return (
                  <Link
                    key={pair.slug}
                    href={`/compare/${pair.slug}/`}
                    className="tp-snap-card apple-card shrink-0 w-[300px] sm:w-[340px] p-6 flex flex-col justify-between min-h-[230px]"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <PlatformBadge platform={platA} size="md" />
                          <span
                            className="text-[0.75rem] font-bold"
                            style={{ color: "var(--label-3)" }}
                          >
                            VS
                          </span>
                          <PlatformBadge platform={platB} size="md" />
                        </div>
                        <span className="tp-mint-badge !py-0.5 !px-2.5 !text-[0.6875rem]">
                          2027
                        </span>
                      </div>

                      <h3
                        className="text-[1.0625rem] font-bold leading-snug"
                        style={{ color: "var(--label)" }}
                      >
                        {pair.headline}
                      </h3>
                      <p
                        className="text-[0.84375rem] line-clamp-2 leading-relaxed"
                        style={{ color: "var(--label-2)" }}
                      >
                        {pair.seoDescription}
                      </p>
                    </div>

                    <span
                      className="mt-5 inline-flex items-center gap-1 text-[0.8125rem] font-semibold"
                      style={{ color: "var(--accent-text)" }}
                    >
                      {t.compareSideBySideCta}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                );
              })}

              {SCENARIOS.map((scenario) => {
                const plat = getPlatformById(scenario.platformId);
                return (
                  <Link
                    key={scenario.slug}
                    href={`/calculators/${scenario.slug}/`}
                    className="tp-snap-card apple-card shrink-0 w-[300px] sm:w-[340px] p-6 flex flex-col justify-between min-h-[230px]"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <PlatformBadge platform={plat} size="md" />
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[0.6875rem] font-semibold"
                          style={{
                            background: "var(--bg-2)",
                            color: "var(--label-2)",
                          }}
                        >
                          {t.scenariosTitle}
                        </span>
                      </div>

                      <h3
                        className="text-[1.0625rem] font-bold leading-snug"
                        style={{ color: "var(--label)" }}
                      >
                        {scenario.title}
                      </h3>
                      <p
                        className="text-[0.84375rem] line-clamp-2 leading-relaxed"
                        style={{ color: "var(--label-2)" }}
                      >
                        {scenario.seoDescription}
                      </p>
                    </div>

                    <span
                      className="mt-5 inline-flex items-center gap-1 text-[0.8125rem] font-semibold"
                      style={{ color: "var(--accent-text)" }}
                    >
                      {t.openCalculator}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
}
