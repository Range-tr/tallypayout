"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Minus,
} from "lucide-react";
import {
  FeeDataPoint,
  getFeeSeries,
  PLATFORM_FEE_SERIES,
} from "@/data/fee-series";
import {
  getPlatformById,
  MarketRegion,
  PlatformId,
  UK_PLATFORMS,
  US_PLATFORMS,
} from "@/data/platforms";
import { PlatformBadge } from "@/components/PlatformBadge";
import { useI18n } from "@/components/LanguageProvider";

function parseDateMs(iso: string): number {
  return new Date(iso + "T00:00:00Z").getTime();
}

/**
 * Generates a refined step curve with subtle chamfered corners (radius r)
 * so fee jumps remain mathematically honest while looking smooth & modern like Apple Stocks.
 */
function buildSmoothStepPath(
  coords: { x: number; y: number }[],
  cornerRadius = 6
): string {
  if (coords.length === 0) return "";
  if (coords.length === 1) {
    return `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  }

  // Expand into orthogonal step vertices: (x0,y0) -> (x1,y0) -> (x1,y1) -> ...
  const verts: { x: number; y: number }[] = [coords[0]];
  for (let i = 1; i < coords.length; i++) {
    const prev = coords[i - 1];
    const curr = coords[i];
    if (Math.abs(curr.y - prev.y) > 0.25) {
      verts.push({ x: curr.x, y: prev.y });
      verts.push({ x: curr.x, y: curr.y });
    } else {
      verts.push({ x: curr.x, y: curr.y });
    }
  }

  let d = `M ${verts[0].x.toFixed(1)} ${verts[0].y.toFixed(1)}`;
  for (let i = 1; i < verts.length - 1; i++) {
    const p0 = verts[i - 1];
    const p1 = verts[i];
    const p2 = verts[i + 1];

    const dx1 = p1.x - p0.x;
    const dy1 = p1.y - p0.y;
    const len1 = Math.hypot(dx1, dy1);

    const dx2 = p2.x - p1.x;
    const dy2 = p2.y - p1.y;
    const len2 = Math.hypot(dx2, dy2);

    const r = Math.min(cornerRadius, len1 / 2.2, len2 / 2.2);
    if (r < 0.8) {
      d += ` L ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
      continue;
    }

    const bx = p1.x - (dx1 / len1) * r;
    const by = p1.y - (dy1 / len1) * r;
    const ax = p1.x + (dx2 / len2) * r;
    const ay = p1.y + (dy2 / len2) * r;

    d += ` L ${bx.toFixed(1)} ${by.toFixed(1)} Q ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} ${ax.toFixed(1)} ${ay.toFixed(1)}`;
  }

  const last = verts[verts.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

function buildSmoothStepArea(
  coords: { x: number; y: number }[],
  baselineY: number
): string {
  if (coords.length === 0) return "";
  const line = buildSmoothStepPath(coords, 6);
  const last = coords[coords.length - 1];
  const first = coords[0];
  return `${line} L ${last.x.toFixed(1)} ${baselineY.toFixed(1)} L ${first.x.toFixed(1)} ${baselineY.toFixed(1)} Z`;
}

function getRateAtMs(id: PlatformId, targetMs: number): number | null {
  const pts = PLATFORM_FEE_SERIES[id].points;
  if (targetMs < parseDateMs(pts[0].date)) return null;
  let current = pts[0].rate;
  for (const p of pts) {
    if (parseDateMs(p.date) <= targetMs) {
      current = p.rate;
    } else {
      break;
    }
  }
  return current;
}

/**
 * Tiny inline stock sparkline for homepage cards & Hero Index panel.
 */
export function MiniFeeSparkline({
  platformId,
}: {
  platformId: PlatformId;
}) {
  const series = getFeeSeries(platformId);
  const pts = series.points;
  const firstRate = pts[0]?.rate ?? 0;
  const lastRate = pts[pts.length - 1]?.rate ?? 0;
  const delta = lastRate - firstRate;

  const stroke =
    delta > 0.05
      ? "var(--red-text)"
      : delta < -0.05
      ? "var(--green-text)"
      : "var(--accent-text)";

  const W = 68;
  const H = 22;
  const pad = 3;
  const minT = parseDateMs(pts[0].date);
  const maxT = Math.max(parseDateMs(pts[pts.length - 1].date), minT + 1);
  const rates = pts.map((p) => p.rate);
  const minR = Math.min(...rates);
  const maxR = Math.max(...rates);
  const spanR = Math.max(maxR - minR, 2);

  const coords = pts.map((p) => ({
    x: pad + ((parseDateMs(p.date) - minT) / (maxT - minT)) * (W - pad * 2),
    y: H - pad - ((p.rate - minR) / spanR) * (H - pad * 2),
  }));

  const path = buildSmoothStepPath(coords, 3);

  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      aria-hidden="true"
      className="shrink-0 overflow-visible"
    >
      <path
        d={path}
        fill="none"
        stroke={stroke}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={coords[coords.length - 1].x}
        cy={coords[coords.length - 1].y}
        r="2.4"
        fill={stroke}
      />
    </svg>
  );
}

/**
 * Core Apple Stocks-style spotlight chart canvas (shared by both single-platform
 * calculator pages and the /fee-history/ interactive watchlist terminal).
 */
function StockChartCanvas({
  platformId,
  compareId,
  showCalculatorLink = false,
}: {
  platformId: PlatformId;
  compareId?: PlatformId | null;
  showCalculatorLink?: boolean;
}) {
  const { t } = useI18n();
  const platform = getPlatformById(platformId);
  const series = getFeeSeries(platformId);
  const pts = series.points;

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const activeIdx =
    hoveredIdx !== null && hoveredIdx < pts.length
      ? hoveredIdx
      : pts.length - 1;
  const activePoint: FeeDataPoint = pts[activeIdx] ?? pts[pts.length - 1];
  const firstPoint = pts[0];
  const delta = activePoint.rate - firstPoint.rate;

  const trendColor =
    delta > 0.05
      ? "var(--red-text)"
      : delta < -0.05
      ? "var(--green-text)"
      : "var(--accent-text)";

  const trendTint =
    delta > 0.05
      ? "var(--red-tint)"
      : delta < -0.05
      ? "var(--green-tint)"
      : "var(--fill-2)";

  const W = 680;
  const H = 240;
  const padL = 14;
  const padR = 48; // Right-aligned financial price axis like Apple Stocks / TradingView
  const padT = 22;
  const padB = 32;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const minT = parseDateMs(pts[0].date);
  const maxT = Math.max(parseDateMs(pts[pts.length - 1].date), minT + 1);

  const compareSeries = compareId ? getFeeSeries(compareId) : null;
  const comparePlatform = compareId ? getPlatformById(compareId) : null;

  const allVisibleRates = [
    ...pts.map((p) => p.rate),
    ...(compareSeries ? compareSeries.points.map((p) => p.rate) : []),
  ];
  const rawMin = Math.min(...allVisibleRates);
  const rawMax = Math.max(...allVisibleRates);
  const yMin = Math.max(0, Math.floor((rawMin - 1.5) / 2) * 2);
  const yMax = Math.ceil(Math.max(rawMax + 2, yMin + 4) / 2) * 2;

  const toX = (ms: number) =>
    padL + Math.max(0, Math.min(1, (ms - minT) / (maxT - minT))) * plotW;
  const toY = (rate: number) =>
    padT + (1 - (rate - yMin) / (yMax - yMin)) * plotH;

  const coords = pts.map((p) => ({
    x: toX(parseDateMs(p.date)),
    y: toY(p.rate),
    point: p,
  }));

  const stepPath = buildSmoothStepPath(coords, 7);
  const areaPath = buildSmoothStepArea(coords, padT + plotH);

  // Optional 1-to-1 dashed benchmark curve clamped to primary time range
  const compareCoords = useMemo(() => {
    if (!compareId || !compareSeries) return [];
    const out: { x: number; y: number }[] = [];
    const startVal = getRateAtMs(compareId, minT);
    if (startVal !== null) {
      out.push({ x: toX(minT), y: toY(startVal) });
    }
    for (const p of compareSeries.points) {
      const ms = parseDateMs(p.date);
      if (ms > minT && ms <= maxT) {
        out.push({ x: toX(ms), y: toY(p.rate) });
      }
    }
    const endVal = getRateAtMs(compareId, maxT);
    if (endVal !== null && out.length > 0) {
      out.push({ x: toX(maxT), y: toY(endVal) });
    }
    return out;
  }, [compareId, compareSeries, minT, maxT, yMin, yMax]);

  const compareRateAtActive = compareId
    ? getRateAtMs(compareId, parseDateMs(activePoint.date))
    : null;

  const yTicks = [yMin, yMin + (yMax - yMin) / 2, yMax];
  const gradId = `stocks-grad-${platformId}-${compareId ?? "none"}`;

  const platRates = pts.map((p) => p.rate);
  const platLow = Math.min(...platRates);
  const platHigh = Math.max(...platRates);
  const activeCoord = coords[activeIdx];

  return (
    <div className="space-y-5">
      {/* Stock Ticker Readout Header */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-baseline gap-3">
          <span
            className="text-[2.5rem] font-bold tracking-[-0.03em] leading-none tabular-nums"
            style={{ color: "var(--label)" }}
          >
            {activePoint.rate.toFixed(2)}%
          </span>
          <span
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.8125rem] font-semibold tabular-nums"
            style={{ background: trendTint, color: trendColor }}
          >
            {delta > 0.05 ? (
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            ) : delta < -0.05 ? (
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Minus className="h-3 w-3" aria-hidden="true" />
            )}
            {delta > 0 ? "+" : ""}
            {delta.toFixed(2)}% {t.chartSinceLabel} {firstPoint.label}
          </span>
          {comparePlatform && compareRateAtActive !== null && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.8125rem] font-medium tabular-nums"
              style={{
                background: "var(--bg-2)",
                color: "var(--label-2)",
                border: "1px dashed var(--border-strong)",
              }}
            >
              {t.chartVsLabel} {comparePlatform.shortName}:{" "}
              <strong style={{ color: "var(--label)" }}>
                {compareRateAtActive.toFixed(2)}%
              </strong>
            </span>
          )}
        </div>

        <p
          className="text-[0.875rem] leading-snug"
          style={{ color: "var(--label-2)" }}
        >
          <strong style={{ color: "var(--label)" }}>{activePoint.label}</strong>{" "}
          — {activePoint.note}
        </p>
      </div>

      {/* Main Clean Vector Area Chart */}
      <div className="relative w-full">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto select-none overflow-visible"
          role="img"
          aria-label={`Historical seller fee trend chart for ${platform.name}`}
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={trendColor} stopOpacity="0.22" />
              <stop offset="85%" stopColor={trendColor} stopOpacity="0.02" />
              <stop offset="100%" stopColor={trendColor} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Subtle Horizontal Gridlines + Right-Aligned Financial Y-Axis */}
          {yTicks.map((val, idx) => {
            const y = toY(val);
            return (
              <g key={idx}>
                <line
                  x1={padL}
                  x2={W - padR}
                  y1={y}
                  y2={y}
                  stroke="var(--separator)"
                  strokeDasharray={idx === 0 ? undefined : "4 4"}
                  strokeWidth="1"
                />
                <text
                  x={W - padR + 8}
                  y={y + 4}
                  textAnchor="start"
                  fontSize="11.5"
                  fill="var(--label-2)"
                  className="tabular-nums"
                >
                  {val.toFixed(0)}%
                </text>
              </g>
            );
          })}

          {/* Optional Single Dashed Benchmark Line */}
          {compareCoords.length > 1 && (
            <path
              d={buildSmoothStepPath(compareCoords, 6)}
              fill="none"
              stroke="var(--label-3)"
              strokeWidth="1.75"
              strokeDasharray="5 4"
              strokeLinecap="round"
            />
          )}

          {/* Soft Gradient Fill Under Main Curve */}
          <path d={areaPath} fill={`url(#${gradId})`} />

          {/* Main Smooth-Step Curve */}
          <path
            d={stepPath}
            fill="none"
            stroke={trendColor}
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Active Crosshair + Glowing Node */}
          {activeCoord && (
            <g>
              <line
                x1={activeCoord.x}
                x2={activeCoord.x}
                y1={padT}
                y2={padT + plotH}
                stroke="var(--label-3)"
                strokeDasharray="3 3"
                strokeWidth="1"
              />
              <circle
                cx={activeCoord.x}
                cy={activeCoord.y}
                r="10"
                fill={trendColor}
                opacity="0.16"
              />
              <circle
                cx={activeCoord.x}
                cy={activeCoord.y}
                r="4.5"
                fill={trendColor}
                stroke="var(--bg-cell)"
                strokeWidth="2"
              />
            </g>
          )}

          {/* Interactive Hit Bands & Clean X-Axis Labels */}
          {coords.map((c, idx) => {
            const isActive = idx === activeIdx;
            const prevX = idx === 0 ? padL : (coords[idx - 1].x + c.x) / 2;
            const nextX =
              idx === coords.length - 1
                ? W - padR
                : (c.x + coords[idx + 1].x) / 2;
            return (
              <g
                key={idx}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => setHoveredIdx(idx)}
              >
                <rect
                  x={Math.max(padL, prevX)}
                  y={padT}
                  width={Math.max(20, nextX - prevX)}
                  height={plotH + padB}
                  fill="transparent"
                />
                {!isActive && (
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r="3"
                    fill="var(--bg-cell)"
                    stroke={trendColor}
                    strokeWidth="1.75"
                  />
                )}
                {(idx === 0 || idx === coords.length - 1 || isActive) && (
                  <text
                    x={c.x}
                    y={H - 6}
                    textAnchor={
                      idx === 0
                        ? "start"
                        : idx === coords.length - 1
                        ? "end"
                        : "middle"
                    }
                    fontSize="11.5"
                    fontWeight={isActive ? "600" : "400"}
                    fill={isActive ? "var(--label)" : "var(--label-2)"}
                    className="tabular-nums"
                  >
                    {c.point.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Clean Bottom Stock Stats Strip */}
      <div className="pt-4 apple-row-divider flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-6 text-[0.875rem] tabular-nums">
          <div>
            <span
              className="block text-[0.75rem]"
              style={{ color: "var(--label-2)" }}
            >
              {t.chartPeriodLow}
            </span>
            <strong style={{ color: "var(--label)" }}>
              {platLow.toFixed(2)}%
            </strong>
          </div>
          <div>
            <span
              className="block text-[0.75rem]"
              style={{ color: "var(--label-2)" }}
            >
              {t.chartPeriodHigh}
            </span>
            <strong style={{ color: "var(--label)" }}>
              {platHigh.toFixed(2)}%
            </strong>
          </div>
          <div>
            <span
              className="block text-[0.75rem]"
              style={{ color: "var(--label-2)" }}
            >
              {t.chartCurrentRate}
            </span>
            <strong style={{ color: trendColor }}>
              {pts[pts.length - 1].rate.toFixed(2)}%
            </strong>
          </div>
        </div>

        {showCalculatorLink && (
          <Link
            href={`/calculators/${platform.slug}/`}
            className="inline-flex items-center gap-1 text-[0.875rem] font-semibold hover:underline"
            style={{ color: "var(--accent-text)" }}
          >
            {[t.chartOpenCalcPrefix, platform.shortName, t.chartOpenCalcSuffix]
              .filter(Boolean)
              .join(" ")}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}

/**
 * Single-platform Stock Chart Card embedded on each calculator page.
 */
export function SinglePlatformFeeChart({
  platformId,
}: {
  platformId: PlatformId;
}) {
  const series = getFeeSeries(platformId);
  return (
    <div className="apple-card p-6 space-y-2">
      <span
        className="block text-[0.8125rem] font-semibold"
        style={{ color: "var(--label-2)" }}
      >
        {series.metricLabel}
      </span>
      <StockChartCanvas platformId={platformId} />
    </div>
  );
}

/**
 * Redesigned Apple Stocks / TradingView Watchlist + Spotlight Terminal
 * for the /fee-history/ page. Zero messy spaghetti lines!
 */
export function MultiPlatformFeeTrendChart() {
  const { t } = useI18n();
  const [region, setRegion] = useState<MarketRegion>("US");
  const [selectedId, setSelectedId] = useState<PlatformId>("ebay");
  const [compareId, setCompareId] = useState<PlatformId | null>("mercari");

  const regionPlatforms = region === "US" ? US_PLATFORMS : UK_PLATFORMS;
  const activePlatform = getPlatformById(selectedId);
  const activeSeries = getFeeSeries(selectedId);

  const handleRegionSwitch = (next: MarketRegion) => {
    setRegion(next);
    if (next === "US") {
      setSelectedId("ebay");
      setCompareId("mercari");
    } else {
      setSelectedId("tiktok-shop-uk");
      setCompareId("etsy-uk");
    }
  };

  const handleSelectPlatform = (id: PlatformId) => {
    setSelectedId(id);
    if (compareId === id) {
      setCompareId(null);
    }
  };

  return (
    <section className="apple-card overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Apple Stocks Watchlist Sidebar */}
        <div
          className="lg:col-span-4 flex flex-col border-b lg:border-b-0 lg:border-r"
          style={{
            background: "var(--bg-2)",
            borderColor: "var(--separator)",
          }}
        >
          <div
            className="p-4 flex items-center justify-between gap-2"
            style={{ borderBottom: "1px solid var(--separator)" }}
          >
            <span
              className="text-[0.875rem] font-semibold"
              style={{ color: "var(--label)" }}
            >
              {t.chartPlatformsTitle}
            </span>
            <div className="apple-segmented">
              <button
                type="button"
                aria-pressed={region === "US"}
                onClick={() => handleRegionSwitch("US")}
                className="!min-h-[30px] !px-3 !text-[0.8125rem]"
              >
                US ($)
              </button>
              <button
                type="button"
                aria-pressed={region === "UK"}
                onClick={() => handleRegionSwitch("UK")}
                className="!min-h-[30px] !px-3 !text-[0.8125rem]"
              >
                UK (£)
              </button>
            </div>
          </div>

          <div className="divide-y divide-[var(--separator)]">
            {regionPlatforms.map((plat) => {
              const s = getFeeSeries(plat.id);
              const first = s.points[0].rate;
              const last = s.points[s.points.length - 1].rate;
              const delta = last - first;
              const isSelected = plat.id === selectedId;

              return (
                <button
                  key={plat.id}
                  type="button"
                  onClick={() => handleSelectPlatform(plat.id)}
                  className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors cursor-pointer"
                  style={{
                    background: isSelected ? "var(--bg-cell)" : "transparent",
                    boxShadow: isSelected
                      ? "inset 3px 0 0 var(--accent)"
                      : "none",
                  }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <PlatformBadge platform={plat} size="sm" />
                    <div className="min-w-0">
                      <span
                        className="block text-[0.9375rem] font-semibold truncate"
                        style={{ color: "var(--label)" }}
                      >
                        {plat.shortName}
                      </span>
                      <span
                        className="block text-[0.75rem] tabular-nums"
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
                          ? `+${delta.toFixed(1)}%`
                          : delta < -0.05
                          ? `${delta.toFixed(1)}%`
                          : "0.0%"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <MiniFeeSparkline platformId={plat.id} />
                    <span
                      className="w-12 text-right text-[0.9375rem] font-bold tabular-nums"
                      style={{ color: "var(--label)" }}
                    >
                      {last.toFixed(1)}%
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Clean Focused Spotlight Chart */}
        <div className="lg:col-span-8 p-6 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <PlatformBadge platform={activePlatform} size="md" />
              <div>
                <h2
                  className="text-[1.125rem] font-bold leading-tight"
                  style={{ color: "var(--label)" }}
                >
                  {activePlatform.name}
                </h2>
                <span
                  className="text-[0.8125rem]"
                  style={{ color: "var(--label-2)" }}
                >
                  {activeSeries.metricLabel}
                </span>
              </div>
            </div>

            {/* Clean 1-to-1 Benchmark Overlay Picker */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <label
                htmlFor="compare-overlay"
                className="text-[0.8125rem] font-medium shrink-0"
                style={{ color: "var(--label-2)" }}
              >
                {t.chartCompareLabel}
              </label>
              <select
                id="compare-overlay"
                value={compareId ?? ""}
                onChange={(e) =>
                  setCompareId(
                    e.target.value ? (e.target.value as PlatformId) : null
                  )
                }
                className="apple-field !h-[36px] !min-h-[36px] !px-3 !text-[0.875rem] !leading-[34px] !w-auto cursor-pointer"
              >
                <option value="">{t.chartCompareNone}</option>
                {regionPlatforms
                  .filter((p) => p.id !== selectedId)
                  .map((p) => (
                    <option
                      key={p.id}
                      value={p.id}
                      style={{
                        background: "var(--bg-cell)",
                        color: "var(--label)",
                      }}
                    >
                      {p.shortName}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <StockChartCanvas
            key={`${selectedId}-${compareId ?? "none"}`}
            platformId={selectedId}
            compareId={compareId}
            showCalculatorLink
          />
        </div>
      </div>
    </section>
  );
}
