"use client";

import { useI18n } from "@/components/LanguageProvider";

interface FlowSlice {
  id: string;
  label: string;
  amount: number;
  color: string;
  textColor: string;
}

function fmt(val: number, sym: string): string {
  const sign = val < 0 ? "-" : "";
  return `${sign}${sym}${Math.abs(val).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Live Stripe/Apple-style SVG Cashflow Sankey Diagram.
 * Visually splits Buyer Total Payment into flowing ribbons for:
 * Net Profit, Item COGS, Platform Fees, Shipping Label, and Buyer Sales Tax.
 */
export function MoneyFlowSankey({
  currencySymbol,
  buyerTotal,
  salesTax,
  platformFees,
  sellerShipping,
  itemCost,
  netProfit,
}: {
  currencySymbol: string;
  buyerTotal: number;
  salesTax: number;
  platformFees: number;
  sellerShipping: number;
  itemCost: number;
  netProfit: number;
}) {
  const { t } = useI18n();

  if (buyerTotal <= 0.01) return null;

  const rawSlices: FlowSlice[] = [
    {
      id: "profit",
      label: netProfit >= 0 ? t.sankeyNetProfit : t.sankeyNetLoss,
      amount: Math.max(0, netProfit),
      color: "#22c55e",
      textColor: "var(--green-text)",
    },
    {
      id: "cogs",
      label: t.sankeyCogs,
      amount: Math.max(0, itemCost),
      color: "#3b82f6",
      textColor: "var(--accent-text)",
    },
    {
      id: "fees",
      label: t.sankeyPlatformFees,
      amount: Math.max(0, platformFees),
      color: "#ef4444",
      textColor: "var(--red-text)",
    },
    {
      id: "ship",
      label: t.sankeyShipping,
      amount: Math.max(0, sellerShipping),
      color: "#f59e0b",
      textColor: "var(--orange-text)",
    },
    {
      id: "tax",
      label: t.sankeySalesTax,
      amount: Math.max(0, salesTax),
      color: "#94a3b8",
      textColor: "var(--label-2)",
    },
  ].filter((s) => s.amount > 0.01);

  const totalFlow = rawSlices.reduce((acc, s) => acc + s.amount, 0);
  if (totalFlow <= 0.01) return null;

  const W = 540;
  const topPad = 14;
  const rightGap = 12;
  const minRightBarH = 30;
  const baseRightAlloc = rawSlices.length * minRightBarH;
  const extraRightH = 56;
  const H = Math.max(
    220,
    topPad * 2 + baseRightAlloc + extraRightH + rightGap * Math.max(0, rawSlices.length - 1)
  );
  const leftX = 114;
  const leftW = 14;
  const rightX = 336;
  const rightW = 14;
  const usableLeftH = H - topPad * 2;

  let curLeftY = topPad;
  let curRightY = topPad;

  const ribbons = rawSlices.map((slice) => {
    const ratio = slice.amount / totalFlow;
    const lh = Math.max(6, ratio * usableLeftH);
    const rh = minRightBarH + ratio * extraRightH;

    const ly0 = curLeftY;
    const ly1 = curLeftY + lh;
    curLeftY = ly1;

    const ry0 = curRightY;
    const ry1 = curRightY + rh;
    curRightY = ry1 + rightGap;

    const cx = (leftX + leftW + rightX) / 2;
    const path = [
      `M ${(leftX + leftW).toFixed(1)} ${ly0.toFixed(1)}`,
      `C ${cx.toFixed(1)} ${ly0.toFixed(1)}, ${cx.toFixed(1)} ${ry0.toFixed(1)}, ${rightX.toFixed(1)} ${ry0.toFixed(1)}`,
      `L ${rightX.toFixed(1)} ${ry1.toFixed(1)}`,
      `C ${cx.toFixed(1)} ${ry1.toFixed(1)}, ${cx.toFixed(1)} ${ly1.toFixed(1)}, ${(leftX + leftW).toFixed(1)} ${ly1.toFixed(1)}`,
      "Z",
    ].join(" ");

    return {
      ...slice,
      pct: (slice.amount / buyerTotal) * 100,
      ry0,
      rh,
      path,
    };
  });

  const leftTotalH = Math.max(usableLeftH, curLeftY - topPad);

  return (
    <div
      className="rounded-[18px] p-5 space-y-2.5"
      style={{
        background: "var(--bg-cell)",
        border: "1px solid var(--border)",
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className="text-[0.875rem] font-semibold"
          style={{ color: "var(--label)" }}
        >
          {t.sankeyTitle}
        </span>
        <span
          className="text-[0.75rem] tabular-nums"
          style={{ color: "var(--label-2)" }}
        >
          {t.sankeyBuyerPays}: {fmt(buyerTotal, currencySymbol)}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto select-none"
        role="img"
        aria-label={t.sankeyTitle}
      >
        {/* Left Source Node */}
        <rect
          x={leftX}
          y={topPad}
          width={leftW}
          height={Math.min(H - topPad * 2, leftTotalH)}
          rx={6}
          fill="var(--label)"
        />
        <text
          x={leftX - 10}
          y={H / 2 - 7}
          textAnchor="end"
          fontSize="11.5"
          fontWeight="600"
          fill="var(--label-2)"
        >
          {t.sankeyBuyerPays}
        </text>
        <text
          x={leftX - 10}
          y={H / 2 + 12}
          textAnchor="end"
          fontSize="14.5"
          fontWeight="700"
          fill="var(--label)"
          className="tabular-nums"
        >
          {fmt(buyerTotal, currencySymbol)}
        </text>

        {/* Smooth Flowing Ribbons + Destination Bars */}
        {ribbons.map((r) => (
          <g key={r.id}>
            <path d={r.path} fill={r.color} opacity="0.24" />
            <rect
              x={rightX}
              y={r.ry0}
              width={rightW}
              height={r.rh}
              rx={5}
              fill={r.color}
            />
            <text
              x={rightX + rightW + 10}
              y={r.ry0 + r.rh / 2 - 1}
              fontSize="12"
              fontWeight="600"
              fill="var(--label)"
            >
              {r.label}
            </text>
            <text
              x={rightX + rightW + 10}
              y={r.ry0 + r.rh / 2 + 13}
              fontSize="11.5"
              fontWeight="700"
              fill={r.textColor}
              className="tabular-nums"
            >
              {fmt(r.amount, currencySymbol)} ({r.pct.toFixed(1)}%)
            </text>
          </g>
        ))}
      </svg>

      {netProfit < 0 && (
        <div
          className="rounded-[10px] px-3 py-2 text-[0.8125rem] font-semibold"
          style={{ background: "var(--red-tint)", color: "var(--red-text)" }}
        >
          {t.sankeyLossWarning}: {fmt(netProfit, currencySymbol)}
        </div>
      )}
    </div>
  );
}
