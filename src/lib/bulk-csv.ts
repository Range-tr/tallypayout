import { PlatformId, PLATFORMS } from "@/data/platforms";
import {
  calculateFees,
  ShippingMode,
  solveRequiredSalePrice,
} from "@/lib/fee-engine";
import { getFeeSeries } from "@/data/fee-series";

export interface BulkSkuRow {
  id: string;
  sku: string;
  salePrice: number;
  itemCost: number;
  buyerShipping: number;
  sellerShippingCost: number;
  monthlyUnits: number;
  targetMarginPct: number;
}

export interface BulkSkuComputedRow extends BulkSkuRow {
  effectiveSalePrice: number;
  totalFees: number;
  effectiveFeeRatePct: number;
  netProfit: number;
  profitMarginPct: number;
  monthlyProfit: number;
  maxCpa: number;
  breakEvenRoas: number | null;
  feasible: boolean;
}

export interface AdAndImpactMetrics {
  maxCpa: number;
  breakEvenRoas: number | null;
  historicalFirstLabel: string;
  historicalFirstRate: number;
  currentRate: number;
  perOrderDelta: number; // positive = costs more today, negative = saves money today
  annualDeltaAt100Mo: number;
}

export function computeAdAndImpactMetrics(
  platformId: PlatformId,
  grossRevenue: number,
  netProfit: number
): AdAndImpactMetrics {
  const maxCpa = Math.max(0, netProfit);
  const breakEvenRoas =
    netProfit > 0.01 && grossRevenue > 0 ? grossRevenue / netProfit : null;

  const series = getFeeSeries(platformId);
  const firstPt = series.points[0];
  const lastPt = series.points[series.points.length - 1];
  const rateDiffPct = lastPt.rate - firstPt.rate;
  const perOrderDelta = (grossRevenue * rateDiffPct) / 100;
  const annualDeltaAt100Mo = perOrderDelta * 1200;

  return {
    maxCpa,
    breakEvenRoas,
    historicalFirstLabel: firstPt.label,
    historicalFirstRate: firstPt.rate,
    currentRate: lastPt.rate,
    perOrderDelta,
    annualDeltaAt100Mo,
  };
}

export function evaluateBulkRows(
  platformId: PlatformId,
  rows: BulkSkuRow[],
  options: {
    mode: "profit" | "reverse_margin";
    shippingMode: ShippingMode;
    salesTaxRate: number;
    categoryId?: string;
  }
): BulkSkuComputedRow[] {
  return rows.map((row) => {
    if (options.mode === "reverse_margin") {
      const solved = solveRequiredSalePrice(
        platformId,
        {
          buyerShipping: row.buyerShipping,
          sellerShippingCost: row.sellerShippingCost,
          itemCost: row.itemCost,
          salesTaxRate: options.salesTaxRate,
          shippingMode: options.shippingMode,
          categoryId: options.categoryId,
        },
        "margin",
        row.targetMarginPct
      );
      if (!solved.feasible || !solved.calculation) {
        return {
          ...row,
          effectiveSalePrice: 0,
          totalFees: 0,
          effectiveFeeRatePct: 0,
          netProfit: 0,
          profitMarginPct: 0,
          monthlyProfit: 0,
          maxCpa: 0,
          breakEvenRoas: null,
          feasible: false,
        };
      }
      const calc = solved.calculation;
      const maxCpa = Math.max(0, calc.netProfit);
      const breakEvenRoas =
        calc.netProfit > 0.01 ? calc.grossRevenueToSeller / calc.netProfit : null;
      return {
        ...row,
        effectiveSalePrice: solved.requiredSalePrice,
        totalFees: calc.totalFees,
        effectiveFeeRatePct: calc.effectiveFeeRatePct,
        netProfit: calc.netProfit,
        profitMarginPct: calc.profitMarginPct,
        monthlyProfit: calc.netProfit * Math.max(0, row.monthlyUnits),
        maxCpa,
        breakEvenRoas,
        feasible: true,
      };
    }

    const calc = calculateFees(platformId, {
      salePrice: row.salePrice,
      buyerShipping: row.buyerShipping,
      sellerShippingCost: row.sellerShippingCost,
      itemCost: row.itemCost,
      salesTaxRate: options.salesTaxRate,
      shippingMode: options.shippingMode,
      categoryId: options.categoryId,
    });
    const maxCpa = Math.max(0, calc.netProfit);
    const breakEvenRoas =
      calc.netProfit > 0.01 ? calc.grossRevenueToSeller / calc.netProfit : null;

    return {
      ...row,
      effectiveSalePrice: calc.salePrice,
      totalFees: calc.totalFees,
      effectiveFeeRatePct: calc.effectiveFeeRatePct,
      netProfit: calc.netProfit,
      profitMarginPct: calc.profitMarginPct,
      monthlyProfit: calc.netProfit * Math.max(0, row.monthlyUnits),
      maxCpa,
      breakEvenRoas,
      feasible: true,
    };
  });
}

function splitCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function toSafeNumber(raw: string | undefined, fallback: number): number {
  if (!raw) return fallback;
  const cleaned = raw.replace(/[$£€,%\s]/g, "");
  const n = parseFloat(cleaned);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

/**
 * Parses seller-uploaded CSV text with flexible column header detection.
 */
export function parseBulkCsv(csvText: string): BulkSkuRow[] {
  const lines = csvText
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  if (lines.length === 0) return [];

  const firstCells = splitCsvLine(lines[0]).map((h) => h.toLowerCase());
  const hasHeader = firstCells.some(
    (h) =>
      h.includes("sku") ||
      h.includes("name") ||
      h.includes("title") ||
      h.includes("product") ||
      h.includes("price") ||
      h.includes("cost") ||
      h.includes("cogs")
  );

  const findCol = (patterns: string[], fallbackIdx: number): number => {
    if (!hasHeader) return fallbackIdx;
    const idx = firstCells.findIndex((h) =>
      patterns.some((p) => h.includes(p))
    );
    return idx >= 0 ? idx : fallbackIdx;
  };

  const nameIdx = findCol(["sku", "name", "title", "product", "item"], 0);
  const priceIdx = findCol(["price", "sale", "retail"], 1);
  const costIdx = findCol(["cost", "cogs", "wholesale"], 2);
  const buyerShipIdx = findCol(["buyer_ship", "buyer ship", "ship_charge"], 3);
  const sellerShipIdx = findCol(
    ["seller_ship", "seller ship", "label", "fulfill", "postage"],
    4
  );
  const unitsIdx = findCol(["unit", "qty", "volume", "monthly"], 5);
  const marginIdx = findCol(["margin", "target"], 6);

  const dataLines = hasHeader ? lines.slice(1) : lines;
  const rows: BulkSkuRow[] = [];

  for (let i = 0; i < dataLines.length && rows.length < 500; i++) {
    const cells = splitCsvLine(dataLines[i]);
    if (cells.length === 0 || cells.every((c) => c === "")) continue;
    rows.push({
      id: `csv-${Date.now()}-${i}`,
      sku: cells[nameIdx] || `SKU-${i + 1}`,
      salePrice: toSafeNumber(cells[priceIdx], 35),
      itemCost: toSafeNumber(cells[costIdx], 10),
      buyerShipping: toSafeNumber(cells[buyerShipIdx], 5),
      sellerShippingCost: toSafeNumber(cells[sellerShipIdx], 5),
      monthlyUnits: Math.max(1, Math.round(toSafeNumber(cells[unitsIdx], 30))),
      targetMarginPct: Math.min(80, toSafeNumber(cells[marginIdx], 30)),
    });
  }

  return rows;
}

function escapeCsvCell(val: string | number): string {
  const s = String(val);
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function exportBulkResultsToCsv(
  platformId: PlatformId,
  rows: BulkSkuComputedRow[]
): string {
  const platform = PLATFORMS[platformId];
  const sym = platform.currencySymbol;
  const headers = [
    "SKU / Product",
    `Platform`,
    `Sale Price (${sym})`,
    `Item Cost (${sym})`,
    `Buyer Shipping (${sym})`,
    `Seller Shipping (${sym})`,
    `Platform Fees (${sym})`,
    `Effective Fee (%)`,
    `Net Profit (${sym})`,
    `Profit Margin (%)`,
    `Max Ad CPA (${sym})`,
    `Break-Even ROAS`,
    `Est. Monthly Units`,
    `Est. Monthly Profit (${sym})`,
  ];

  const lines = [headers.map(escapeCsvCell).join(",")];
  for (const r of rows) {
    lines.push(
      [
        r.sku,
        platform.name,
        r.effectiveSalePrice.toFixed(2),
        r.itemCost.toFixed(2),
        r.buyerShipping.toFixed(2),
        r.sellerShippingCost.toFixed(2),
        r.totalFees.toFixed(2),
        r.effectiveFeeRatePct.toFixed(2),
        r.netProfit.toFixed(2),
        r.profitMarginPct.toFixed(1),
        r.maxCpa.toFixed(2),
        r.breakEvenRoas !== null ? `${r.breakEvenRoas.toFixed(2)}x` : "N/A",
        r.monthlyUnits,
        r.monthlyProfit.toFixed(2),
      ]
        .map(escapeCsvCell)
        .join(",")
    );
  }
  return "\uFEFF" + lines.join("\r\n");
}

export const SAMPLE_CSV_TEMPLATE = `sku,sale_price,item_cost,buyer_shipping,seller_shipping,monthly_units,target_margin
Vintage Graphic Tee,34.99,9.50,4.99,4.65,60,35
Ceramic Coffee Mug,24.99,6.20,5.50,5.20,45,30
LED Desk Lamp,49.99,16.00,0.00,6.80,35,30
Graded Trading Card,75.00,38.00,4.50,0.40,20,25
Canvas Tote Bag,28.00,7.80,4.50,4.30,50,35
`;
