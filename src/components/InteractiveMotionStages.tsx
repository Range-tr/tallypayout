"use client";

import Link from "next/link";
import {
  ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileCheck2,
  Move,
  Plus,
  RotateCcw,
  Target,
  TrendingUp,
} from "lucide-react";
import {
  getPlatformById,
  PlatformConfig,
  PlatformId,
  UK_PLATFORMS,
  US_PLATFORMS,
} from "@/data/platforms";
import { getFeeSeries } from "@/data/fee-series";
import { calculateFees, solveRequiredSalePrice } from "@/lib/fee-engine";
import { PlatformBadge } from "@/components/PlatformBadge";
import { MiniFeeSparkline } from "@/components/FeeTrendChart";
import { Locale, TRANSLATIONS } from "@/i18n/translations";
import { STUDIO_TRANSLATIONS } from "@/i18n/studio-translations";

/* -------------------------------------------------------------------------- */
/* 1. Lightweight Scroll-Reveal Wrapper                                       */
/* -------------------------------------------------------------------------- */
export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "140px 0px 80px 0px" }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible ? "true" : "false"}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`tp-reveal ${className}`}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Scroll-Triggered Animated Count-Up KPI Strip                            */
/* -------------------------------------------------------------------------- */
function useCountUp(target: number, active: boolean, durationMs = 1100): number {
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (!active) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVal(target);
      return;
    }

    let raf = 0;
    const start = performance.now();
    setVal(0);

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(eased * target));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, durationMs, target]);

  return val;
}

export function AnimatedKpiStrip({ locale }: { locale: Locale }) {
  const st = STUDIO_TRANSLATIONS[locale];
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setStarted(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const count15 = useCountUp(15, started, 900);
  const count500 = useCountUp(500, started, 1200);
  const count100 = useCountUp(100, started, 1000);

  return (
    <div
      ref={ref}
      className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 py-10 sm:py-14"
    >
      <div>
        <div
          className="text-[2.375rem] sm:text-[3rem] font-extrabold tracking-[-0.04em] leading-none font-mono-num"
          style={{ color: "var(--label)" }}
        >
          {count15}
        </div>
        <p
          className="mt-2 text-[0.875rem] font-medium"
          style={{ color: "var(--label-2)" }}
        >
          {st.kpiMarketplacesLabel}
        </p>
      </div>

      <div>
        <div
          className="text-[2.375rem] sm:text-[3rem] font-extrabold tracking-[-0.04em] leading-none font-mono-num"
          style={{ color: "var(--label)" }}
        >
          {st.kpiYearsValue}
        </div>
        <p
          className="mt-2 text-[0.875rem] font-medium"
          style={{ color: "var(--label-2)" }}
        >
          {st.kpiYearsLabel}
        </p>
      </div>

      <div>
        <div
          className="text-[2.375rem] sm:text-[3rem] font-extrabold tracking-[-0.04em] leading-none font-mono-num"
          style={{ color: "var(--label)" }}
        >
          {count500}
        </div>
        <p
          className="mt-2 text-[0.875rem] font-medium"
          style={{ color: "var(--label-2)" }}
        >
          {st.kpiBulkLabel}
        </p>
      </div>

      <div>
        <div
          className="text-[2.375rem] sm:text-[3rem] font-extrabold tracking-[-0.04em] leading-none font-mono-num"
          style={{ color: "var(--label)" }}
        >
          {count100}%
        </div>
        <p
          className="mt-2 text-[0.875rem] font-medium"
          style={{ color: "var(--label-2)" }}
        >
          {st.kpiPrivacyLabel}
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Interactive Accordion + 2D Draggable Dotted Profit Studio               */
/* -------------------------------------------------------------------------- */
export function DraggableStudioSection({ locale }: { locale: Locale }) {
  const st = STUDIO_TRANSLATIONS[locale];
  const t = TRANSLATIONS[locale];
  const [activeIdx, setActiveIdx] = useState<number>(0);

  // 2D Pannable Canvas state for Panel 0
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  // Interactive Target Margin slider for Panel 2
  const [targetMargin, setTargetMargin] = useState<number>(30);

  const reversePrices = useMemo(() => {
    const ids: PlatformId[] = ["tiktok-shop", "etsy", "ebay", "amazon-fba"];
    return ids.map((id) => {
      const plat = getPlatformById(id);
      const solved = solveRequiredSalePrice(
        id,
        {
          buyerShipping: 0,
          sellerShippingCost: id === "amazon-fba" ? 1.0 : 4.8,
          itemCost: 12,
          salesTaxRate: 7,
          shippingMode: "free_shipping",
          categoryId: plat.defaultCategoryId,
        },
        "margin",
        targetMargin
      );
      return {
        plat,
        price: solved.requiredSalePrice,
        fees: solved.calculation?.totalFees ?? 0,
        profit: solved.calculation?.netProfit ?? 0,
      };
    });
  }, [targetMargin]);

  // Precomputed live 2027 cliff math for the draggable canvas cards
  const cliffMath = useMemo(() => {
    const posh1499 = calculateFees("poshmark", {
      salePrice: 14.99,
      buyerShipping: 0,
      sellerShippingCost: 0,
      itemCost: 5,
      salesTaxRate: 7,
      shippingMode: "buyer_pays",
    });
    const posh1500 = calculateFees("poshmark", {
      salePrice: 15.0,
      buyerShipping: 0,
      sellerShippingCost: 0,
      itemCost: 5,
      salesTaxRate: 7,
      shippingMode: "buyer_pays",
    });
    const amz32 = calculateFees("amazon-fba", {
      salePrice: 32,
      buyerShipping: 0,
      sellerShippingCost: 0.9,
      itemCost: 9.5,
      salesTaxRate: 7,
      shippingMode: "free_shipping",
      addons: { amazonFbaTier: "small-std" },
    });
    return { posh1499, posh1500, amz32 };
  }, []);

  const accordions = [
    { icon: Move, title: st.acc1Title, desc: st.acc1Desc },
    { icon: FileCheck2, title: st.acc2Title, desc: st.acc2Desc },
    { icon: Target, title: st.acc3Title, desc: st.acc3Desc },
    { icon: TrendingUp, title: st.acc4Title, desc: st.acc4Desc },
  ];

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeIdx !== 0) return;
    if ((e.target as HTMLElement).closest("a, button, input")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStartRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.startX;
    const dy = e.clientY - dragStartRef.current.startY;
    const clampedX = Math.max(-130, Math.min(130, dragStartRef.current.origX + dx));
    const clampedY = Math.max(-95, Math.min(95, dragStartRef.current.origY + dy));
    setOffset({ x: clampedX, y: clampedY });
  };

  const handlePointerUp = () => {
    setDragging(false);
    dragStartRef.current = null;
  };

  return (
    <section className="space-y-8">
      {/* Mint Badge + Two-Tone Editorial Heading */}
      <div className="max-w-2xl space-y-3">
        <span className="tp-mint-badge">{st.canvasBadge}</span>
        <h2 className="text-[1.875rem] sm:text-[2.375rem] font-bold tracking-[-0.03em] leading-[1.12]">
          <span className="block" style={{ color: "var(--label)" }}>
            {st.canvasTitle1}
          </span>
          <span
            className="block"
            style={{ color: "var(--label-muted-hero)" }}
          >
            {st.canvasTitle2Muted}
          </span>
        </h2>
      </div>

      {/* Split Layout: Left 5-col Accordion | Right 7-col Dotted Interactive Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Accordion */}
        <div className="lg:col-span-5 flex flex-col gap-2.5 justify-center">
          {accordions.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeIdx === idx;
            return (
              <div
                key={idx}
                data-active={isActive ? "true" : "false"}
                className="tp-accordion-item"
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-expanded={isActive}
                  className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left cursor-pointer"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon
                      className="h-4 w-4 shrink-0"
                      style={{
                        color: isActive
                          ? "var(--accent-text)"
                          : "var(--label-2)",
                      }}
                    />
                    <span
                      className="text-[0.9375rem] font-semibold leading-snug"
                      style={{
                        color: isActive ? "var(--label)" : "var(--label-2)",
                      }}
                    >
                      {item.title}
                    </span>
                  </span>
                  <Plus
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isActive ? "rotate-45" : "rotate-0"
                    }`}
                    style={{ color: "var(--label-3)" }}
                  />
                </button>

                <div
                  data-open={isActive ? "true" : "false"}
                  className="tp-accordion-collapse"
                >
                  <div className="tp-accordion-inner">
                    <p
                      className="px-5 pb-4 pt-0.5 text-[0.84375rem] leading-relaxed"
                      style={{ color: "var(--label-2)" }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Dotted Interactive Canvas */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`lg:col-span-7 tp-dotted-canvas relative min-h-[410px] sm:min-h-[445px] overflow-hidden p-5 sm:p-6 flex flex-col justify-between select-none ${
            activeIdx === 0
              ? dragging
                ? "cursor-grabbing"
                : "cursor-grab"
              : ""
          }`}
        >
          {/* PANEL 0: 2D Draggable 2027 Fee Cliffs Canvas */}
          {activeIdx === 0 && (
            <>
              <div className="relative z-10 flex items-center justify-between gap-2 pointer-events-none">
                <span
                  className="tp-drag-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.75rem] font-semibold shadow-sm"
                  style={{
                    background: "var(--bg-cell)",
                    color: "var(--label)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <Move className="h-3.5 w-3.5" style={{ color: "var(--accent-text)" }} />
                  {st.canvasDragMe}
                </span>

                {(offset.x !== 0 || offset.y !== 0) && (
                  <button
                    type="button"
                    onClick={() => setOffset({ x: 0, y: 0 })}
                    className="pointer-events-auto inline-flex items-center gap-1 rounded-full px-3 py-1 text-[0.75rem] font-semibold shadow-sm cursor-pointer"
                    style={{
                      background: "var(--bg-cell)",
                      color: "var(--label-2)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <RotateCcw className="h-3 w-3" />
                    {st.canvasResetPos}
                  </button>
                )}
              </div>

              {/* Draggable Floating Cards Plane */}
              <div
                style={{
                  transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
                  transition: dragging
                    ? "none"
                    : "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5"
              >
                {/* Card 1: Poshmark $15 Cliff */}
                <div
                  className="rounded-[20px] p-4 shadow-md"
                  style={{
                    background: "var(--bg-cell)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2">
                      <PlatformBadge
                        platform={getPlatformById("poshmark")}
                        size="sm"
                      />
                      <span
                        className="text-[0.8125rem] font-bold"
                        style={{ color: "var(--label)" }}
                      >
                        {st.cardPoshTitle}
                      </span>
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 text-[0.6875rem] font-bold font-mono-num"
                      style={{
                        background: "var(--orange-tint)",
                        color: "var(--orange-text)",
                      }}
                    >
                      {st.cardPoshBadge}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-[0.78125rem] font-mono-num">
                    <div
                      className="rounded-[12px] p-2.5"
                      style={{ background: "var(--green-tint)" }}
                    >
                      <div style={{ color: "var(--label-2)" }}>
                        {st.cardPoshList} $14.99
                      </div>
                      <div
                        className="text-[1rem] font-bold mt-0.5"
                        style={{ color: "var(--green-text)" }}
                      >
                        {st.cardPoshNet} ${cliffMath.posh1499.netProfit.toFixed(2)}
                      </div>
                    </div>
                    <div
                      className="rounded-[12px] p-2.5"
                      style={{ background: "var(--red-tint)" }}
                    >
                      <div style={{ color: "var(--label-2)" }}>
                        {st.cardPoshList} $15.00
                      </div>
                      <div
                        className="text-[1rem] font-bold mt-0.5"
                        style={{ color: "var(--red-text)" }}
                      >
                        {st.cardPoshNet} ${cliffMath.posh1500.netProfit.toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 2: Amazon FBA Jan 15, 2027 Tier */}
                <div
                  className="rounded-[20px] p-4 shadow-md sm:translate-y-3"
                  style={{
                    background: "#17171a",
                    color: "#f5f5f4",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2">
                      <PlatformBadge
                        platform={getPlatformById("amazon-fba")}
                        size="sm"
                      />
                      <span className="text-[0.8125rem] font-bold">
                        Amazon FBA · 2027
                      </span>
                    </span>
                    <span className="rounded-full bg-[#34d399]/15 text-[#34d399] px-2 py-0.5 text-[0.6875rem] font-semibold">
                      {st.cardAmzBadge}
                    </span>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between font-mono-num">
                    <span className="text-[0.78125rem] text-zinc-400">
                      {st.cardAmzSub}
                    </span>
                    <span className="text-[1.125rem] font-bold text-[#34d399]">
                      ${cliffMath.amz32.netProfit.toFixed(2)}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-[68%] rounded-full bg-[#34d399]" />
                  </div>
                </div>

                {/* Card 3: eBay $150 Sneaker Tier */}
                <div
                  className="rounded-[20px] p-4 shadow-md"
                  style={{
                    background: "var(--bg-cell)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2">
                      <PlatformBadge
                        platform={getPlatformById("ebay")}
                        size="sm"
                      />
                      <span
                        className="text-[0.8125rem] font-bold"
                        style={{ color: "var(--label)" }}
                      >
                        {st.cardEbayTitle}
                      </span>
                    </span>
                    <span
                      className="text-[0.75rem] font-bold font-mono-num"
                      style={{ color: "var(--green-text)" }}
                    >
                      13.6% → 8.0%
                    </span>
                  </div>
                  <p
                    className="mt-2 text-[0.75rem] leading-snug"
                    style={{ color: "var(--label-2)" }}
                  >
                    {st.cardEbayDesc}
                  </p>
                </div>

                {/* Card 4: Depop & Vinted 0% Seller Fee */}
                <div
                  className="rounded-[20px] p-4 shadow-md sm:translate-y-2"
                  style={{
                    background: "var(--bg-cell)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2">
                      <PlatformBadge
                        platform={getPlatformById("depop")}
                        size="sm"
                      />
                      <PlatformBadge
                        platform={getPlatformById("vinted-uk")}
                        size="sm"
                      />
                      <span
                        className="text-[0.8125rem] font-bold"
                        style={{ color: "var(--label)" }}
                      >
                        {st.cardZeroTitle}
                      </span>
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 text-[0.6875rem] font-bold font-mono-num"
                      style={{
                        background: "var(--green-tint)",
                        color: "var(--green-text)",
                      }}
                    >
                      0% / £0
                    </span>
                  </div>
                  <p
                    className="mt-2 text-[0.75rem] leading-snug"
                    style={{ color: "var(--label-2)" }}
                  >
                    {st.cardZeroDesc}
                  </p>
                </div>
              </div>

              <div className="relative z-10 flex justify-end">
                <Link
                  href="/profit-lab/"
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[0.78125rem] font-semibold shadow-md transition-transform active:scale-95"
                  style={{
                    background: "#1d1c1c",
                    color: "#ffffff",
                  }}
                >
                  {t.navProfitLab}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </>
          )}

          {/* PANEL 1: CSV Statement Bleeder Forensic Stage */}
          {activeIdx === 1 && (
            <div className="tp-panel-animate my-auto space-y-3.5">
              <div
                className="rounded-[22px] p-4 sm:p-5 shadow-md space-y-2.5"
                style={{
                  background: "var(--bg-cell)",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="flex items-center justify-between text-[0.75rem] font-semibold uppercase tracking-[0.04em]">
                  <span style={{ color: "var(--label-2)" }}>
                    {st.auditSkuSectionTitle}
                  </span>
                  <span
                    className="rounded-full px-2.5 py-0.5"
                    style={{
                      background: "var(--red-tint)",
                      color: "var(--red-text)",
                    }}
                  >
                    2 {st.auditStatusBleeding}
                  </span>
                </div>

                {[
                  {
                    sku: "SKU-104 · Canvas Crossbody Bag",
                    orders: "18 orders · 4 refunds",
                    net: "-$41.80",
                    bad: true,
                  },
                  {
                    sku: "SKU-209 · Phone Grip Bundle ($12)",
                    orders: "26 orders · 15% creator + ads",
                    net: "-$14.20",
                    bad: true,
                  },
                  {
                    sku: "SKU-088 · Heavyweight Fleece Hoodie",
                    orders: "34 orders · 1 refund",
                    net: "+$582.40",
                    bad: false,
                  },
                ].map((row) => (
                  <div
                    key={row.sku}
                    className="flex items-center justify-between gap-3 rounded-[14px] px-3.5 py-2.5 text-[0.8125rem]"
                    style={{
                      background: row.bad
                        ? "var(--red-tint)"
                        : "var(--green-tint)",
                    }}
                  >
                    <div className="min-w-0">
                      <div
                        className="font-semibold truncate flex items-center gap-1.5"
                        style={{ color: "var(--label)" }}
                      >
                        {row.bad ? (
                          <AlertTriangle
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: "var(--red-text)" }}
                          />
                        ) : (
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: "var(--green-text)" }}
                          />
                        )}
                        <span className="truncate">{row.sku}</span>
                      </div>
                      <div
                        className="text-[0.71875rem]"
                        style={{ color: "var(--label-2)" }}
                      >
                        {row.orders}
                      </div>
                    </div>
                    <span
                      className="font-mono-num font-bold shrink-0 text-[0.9375rem]"
                      style={{
                        color: row.bad
                          ? "var(--red-text)"
                          : "var(--green-text)",
                      }}
                    >
                      {row.net}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <Link
                  href="/statement-audit/"
                  className="apple-btn apple-btn--prominent !min-h-[38px] !text-[0.8125rem]"
                >
                  {st.navAudit} (CSV)
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* PANEL 2: Live Reverse Target Margin Slider */}
          {activeIdx === 2 && (
            <div className="tp-panel-animate my-auto space-y-4">
              <div
                className="rounded-[22px] p-5 shadow-md space-y-4"
                style={{
                  background: "var(--bg-cell)",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[0.84375rem] font-semibold">
                    <span style={{ color: "var(--label)" }}>
                      {t.targetMarginBtn} ($12 COGS + Free Ship)
                    </span>
                    <span
                      className="font-mono-num text-[1.125rem] font-bold"
                      style={{ color: "var(--accent-text)" }}
                    >
                      {targetMargin}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={12}
                    max={48}
                    step={1}
                    value={targetMargin}
                    onChange={(e) =>
                      setTargetMargin(parseInt(e.target.value, 10))
                    }
                    aria-label="Target net profit margin percentage"
                    className="w-full accent-[var(--accent)] cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {reversePrices.map(({ plat, price, profit }) => (
                    <Link
                      key={plat.id}
                      href={`/calculators/${plat.slug}/?p=${price.toFixed(2)}&c=12&ss=4.8&sm=free_shipping`}
                      className="rounded-[16px] p-3.5 transition-colors hover:bg-[var(--fill)]"
                      style={{
                        background: "var(--bg-2)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <PlatformBadge platform={plat} size="sm" />
                        <span
                          className="text-[0.8125rem] font-semibold truncate"
                          style={{ color: "var(--label)" }}
                        >
                          {plat.shortName}
                        </span>
                      </div>
                      <div
                        className="mt-2 text-[1.25rem] font-bold font-mono-num"
                        style={{ color: "var(--label)" }}
                      >
                        ${price.toFixed(2)}
                      </div>
                      <div
                        className="text-[0.71875rem] font-mono-num"
                        style={{ color: "var(--green-text)" }}
                      >
                        +${profit.toFixed(2)} net ({targetMargin}%)
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <Link
                  href="/bulk-calculator/"
                  className="apple-btn apple-btn--prominent !min-h-[38px] !text-[0.8125rem]"
                >
                  {t.navBulk} · 500 SKUs
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* PANEL 3: 2018-2027 Multi-Year Fee Trajectories */}
          {activeIdx === 3 && (
            <div className="tp-panel-animate my-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  [
                    "tiktok-shop",
                    "etsy",
                    "depop",
                    "ebay",
                    "mercari",
                    "vinted-uk",
                  ] as PlatformId[]
                ).map((id) => {
                  const plat = getPlatformById(id);
                  const series = getFeeSeries(id);
                  const first = series.points[0].rate;
                  const last = series.points[series.points.length - 1].rate;
                  const delta = last - first;

                  return (
                    <Link
                      key={id}
                      href={`/calculators/${plat.slug}/`}
                      className="rounded-[18px] p-3.5 shadow-sm flex items-center justify-between gap-2 transition-transform hover:-translate-y-0.5"
                      style={{
                        background: "var(--bg-cell)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <PlatformBadge platform={plat} size="sm" />
                        <div className="min-w-0">
                          <div
                            className="text-[0.84375rem] font-bold truncate"
                            style={{ color: "var(--label)" }}
                          >
                            {plat.shortName}
                          </div>
                          <div
                            className="text-[0.6875rem] font-mono-num"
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
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <MiniFeeSparkline platformId={id} />
                        <span
                          className="text-[0.875rem] font-bold font-mono-num"
                          style={{ color: "var(--label)" }}
                        >
                          {last.toFixed(1)}%
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>

              <div className="flex justify-end">
                <Link
                  href="/fee-history/"
                  className="apple-btn apple-btn--prominent !min-h-[38px] !text-[0.8125rem]"
                >
                  {t.historyBannerCta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Counter-Oscillating Vertical Floating 15-Marketplace Wall               */
/* -------------------------------------------------------------------------- */
export function FloatingMarketplaceWall({ locale }: { locale: Locale }) {
  const st = STUDIO_TRANSLATIONS[locale];
  const t = TRANSLATIONS[locale];
  const [filterIdx, setFilterIdx] = useState<number>(0);

  const all = useMemo(() => [...US_PLATFORMS, ...UK_PLATFORMS], []);

  const isHighlighted = (p: PlatformConfig): boolean => {
    if (filterIdx === 0) return p.region === "US";
    if (filterIdx === 1) return p.region === "UK";
    return (
      p.id === "depop" ||
      p.id === "depop-uk" ||
      p.id === "vinted-uk" ||
      p.id === "tiktok-shop" ||
      p.id === "amazon-fba"
    );
  };

  // Split the 15 platforms across 3 vertical floating columns (5 each, duplicated for seamless drift)
  const columns = useMemo(() => {
    const col1 = [all[0], all[3], all[6], all[9], all[12]];
    const col2 = [all[1], all[4], all[7], all[10], all[13]];
    const col3 = [all[2], all[5], all[8], all[11], all[14]];
    return [
      [...col1, col1[0], col1[1]],
      [...col2, col2[0], col2[1]],
      [...col3, col3[0], col3[1]],
    ];
  }, [all]);

  const filterItems = [
    {
      title: st.wallAccUsTitle,
      desc: st.wallAccUsDesc,
      href: "#calculators",
      cta: t.usSectionTitle,
    },
    {
      title: st.wallAccUkTitle,
      desc: st.wallAccUkDesc,
      href: "#uk-calculators",
      cta: t.ukSectionTitle,
    },
    {
      title: st.wallAccZeroTitle,
      desc: st.wallAccZeroDesc,
      href: "/compare/",
      cta: t.compareHomeLink,
    },
  ];

  return (
    <section className="space-y-8">
      <div className="max-w-2xl space-y-3">
        <span className="tp-mint-badge">{st.wallBadge}</span>
        <h2 className="text-[1.875rem] sm:text-[2.375rem] font-bold tracking-[-0.03em] leading-[1.12]">
          <span className="block" style={{ color: "var(--label)" }}>
            {st.wallTitle1}
          </span>
          <span
            className="block"
            style={{ color: "var(--label-muted-hero)" }}
          >
            {st.wallTitle2Muted}
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Filter Accordion */}
        <div className="lg:col-span-5 flex flex-col gap-2.5 justify-center">
          {filterItems.map((item, idx) => {
            const isActive = filterIdx === idx;
            return (
              <div
                key={idx}
                data-active={isActive ? "true" : "false"}
                className="tp-accordion-item"
              >
                <button
                  type="button"
                  onClick={() => setFilterIdx(idx)}
                  aria-expanded={isActive}
                  className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left cursor-pointer"
                >
                  <span
                    className="text-[0.9375rem] font-semibold"
                    style={{
                      color: isActive ? "var(--label)" : "var(--label-2)",
                    }}
                  >
                    {item.title}
                  </span>
                  <Plus
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isActive ? "rotate-45" : "rotate-0"
                    }`}
                    style={{ color: "var(--label-3)" }}
                  />
                </button>

                <div
                  data-open={isActive ? "true" : "false"}
                  className="tp-accordion-collapse"
                >
                  <div className="tp-accordion-inner px-5 pb-4 pt-0.5 space-y-2.5">
                    <p
                      className="text-[0.84375rem] leading-relaxed"
                      style={{ color: "var(--label-2)" }}
                    >
                      {item.desc}
                    </p>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 text-[0.8125rem] font-semibold hover:underline"
                      style={{ color: "var(--accent-text)" }}
                    >
                      {item.cta}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right 3-Column Counter-Oscillating Vertical Card Matrix */}
        <div
          className="lg:col-span-7 tp-float-wall relative h-[430px] sm:h-[470px] overflow-hidden rounded-[26px] px-4 sm:px-6"
          style={{
            background: "var(--bg-2)",
            border: "1px solid var(--border)",
          }}
        >
          {/* Top & Bottom Soft Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-14 z-10"
            style={{
              background:
                "linear-gradient(to bottom, var(--bg-2) 0%, transparent 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 z-10"
            style={{
              background:
                "linear-gradient(to top, var(--bg-2) 0%, transparent 100%)",
            }}
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {columns.map((col, colIdx) => (
              <div
                key={colIdx}
                className={`space-y-3.5 py-3 ${
                  colIdx === 2 ? "hidden sm:block" : ""
                } ${colIdx % 2 === 0 ? "tp-float-col-a" : "tp-float-col-b"}`}
              >
                {col.map((plat, cardIdx) => {
                  const active = isHighlighted(plat);
                  return (
                    <Link
                      key={`${plat.id}-${cardIdx}`}
                      href={`/calculators/${plat.slug}/`}
                      className="block rounded-[20px] p-4 shadow-sm transition-all duration-200 hover:scale-[1.02]"
                      style={{
                        background: "var(--bg-cell)",
                        border: active
                          ? "1px solid var(--border-strong)"
                          : "1px solid var(--border)",
                        opacity: active ? 1 : 0.48,
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <PlatformBadge platform={plat} size="md" />
                        <span
                          className="rounded-full px-2 py-0.5 text-[0.6875rem] font-semibold font-mono-num"
                          style={{
                            background: "var(--bg-2)",
                            color: "var(--label-2)",
                          }}
                        >
                          {plat.region} {plat.currencySymbol}
                        </span>
                      </div>

                      <div
                        className="mt-3 text-[0.9375rem] font-bold truncate"
                        style={{ color: "var(--label)" }}
                      >
                        {plat.shortName}
                      </div>

                      <div
                        className="mt-1 text-[0.75rem] font-mono-num line-clamp-1"
                        style={{ color: "var(--label-2)" }}
                      >
                        {plat.shortRateSummary}
                      </div>

                      <div className="mt-3 pt-2.5 apple-row-divider flex items-center justify-between">
                        <MiniFeeSparkline platformId={plat.id} />
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          style={{ color: "var(--accent-text)" }}
                        />
                      </div>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
