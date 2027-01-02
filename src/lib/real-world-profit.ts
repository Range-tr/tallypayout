import { CalculationResult } from "@/lib/fee-engine";

export interface ReturnStressParams {
  returnRatePct: number; // 0..80
  returnShippingCost: number; // $/£ paid by seller on a return
  unsellableWriteOffPct: number; // 0..100 (% of returned unit COGS lost)
}

export interface ReturnStressReport {
  returnRatePct: number;
  baseNetProfit: number;
  nonRefundedPlatformFee: number;
  nonRefundedRuleNote: string;
  lossOnReturnedOrder: number;
  expectedNetProfit: number;
  expectedMarginPct: number;
  profitDropPerOrder: number;
  profitDropPct: number | null;
  maxBreakEvenReturnRatePct: number | null;
}

function clamp(v: number, min: number, max: number): number {
  if (!Number.isFinite(v)) return min;
  return Math.min(max, Math.max(min, v));
}

/**
 * Models exact 2027 platform-specific refund retention rules + shipping & COGS write-off
 * to reveal true blended net profit per shipped order.
 */
export function calculateReturnAdjustedProfit(
  result: CalculationResult,
  itemCost: number,
  sellerShipping: number,
  params: ReturnStressParams
): ReturnStressReport {
  const ratePct = clamp(params.returnRatePct, 0, 85);
  const r = ratePct / 100;
  const retShip = Math.max(0, params.returnShippingCost || 0);
  const writeOff = clamp(params.unsellableWriteOffPct, 0, 100) / 100;
  const cogs = Math.max(0, itemCost || 0);
  const outShip = Math.max(0, sellerShipping || 0);

  let nonRefundedPlatformFee = 0;
  let nonRefundedRuleNote = "Full commission credited back on return";

  if (result.orderSubtotal > 0) {
    switch (result.platformId) {
      case "tiktok-shop": {
        const refItem = result.feeItems.find((f) =>
          f.label.toLowerCase().includes("referral")
        );
        const origRef = refItem ? refItem.amount : result.orderSubtotal * 0.06;
        nonRefundedPlatformFee = Math.min(5.0, origRef * 0.2);
        nonRefundedRuleNote =
          "TikTok US retains 20% of referral fee (max $5.00)";
        break;
      }
      case "tiktok-shop-uk": {
        const refItem = result.feeItems.find((f) =>
          f.label.toLowerCase().includes("commission")
        );
        const origRef = refItem ? refItem.amount : result.orderSubtotal * 0.09;
        nonRefundedPlatformFee = Math.min(4.0, origRef * 0.2);
        nonRefundedRuleNote =
          "TikTok UK retains 20% of commission (max £4.00)";
        break;
      }
      case "amazon-fba": {
        const refItem = result.feeItems.find((f) =>
          f.label.toLowerCase().includes("referral")
        );
        const fbaItems = result.feeItems.filter(
          (f) =>
            f.label.toLowerCase().includes("fba") ||
            f.label.toLowerCase().includes("surcharge") ||
            f.label.toLowerCase().includes("ppc")
        );
        const adminRetained = Math.min(5.0, (refItem?.amount ?? 0) * 0.2);
        const sunkFbaAndAds = fbaItems.reduce((acc, f) => acc + f.amount, 0);
        nonRefundedPlatformFee = adminRetained + sunkFbaAndAds;
        nonRefundedRuleNote =
          "Amazon keeps 100% of outbound FBA fee + 20% refund admin fee (max $5)";
        break;
      }
      case "shopify":
      case "stripe":
      case "paypal": {
        nonRefundedPlatformFee = result.totalFees;
        nonRefundedRuleNote =
          "Payment processors do not return card/commercial fees on customer refunds";
        break;
      }
      case "amazon-uk": {
        const refItem = result.feeItems.find((f) =>
          f.label.toLowerCase().includes("referral")
        );
        const fbaItems = result.feeItems.filter((f) =>
          f.label.toLowerCase().includes("fba")
        );
        const adminRetained = Math.min(4.0, (refItem?.amount ?? 0) * 0.2);
        const sunkFba = fbaItems.reduce((acc, f) => acc + f.amount, 0);
        nonRefundedPlatformFee = adminRetained + sunkFba;
        nonRefundedRuleNote =
          "Amazon UK retains outbound UK FBA fee + 20% refund admin fee (max £4)";
        break;
      }
      case "walmart": {
        const wfsItems = result.feeItems.filter((f) =>
          f.label.toLowerCase().includes("wfs")
        );
        nonRefundedPlatformFee = wfsItems.reduce((acc, f) => acc + f.amount, 0);
        nonRefundedRuleNote =
          nonRefundedPlatformFee > 0
            ? "Walmart credits 100% referral fee; outbound WFS fulfillment is sunk"
            : "Walmart credits 100% of referral fee on full refund";
        break;
      }
      case "ebay":
      case "ebay-uk": {
        const fixedOrderItem = result.feeItems.find((f) =>
          f.label.toLowerCase().includes("per-order")
        );
        nonRefundedPlatformFee = fixedOrderItem?.amount ?? 0;
        nonRefundedRuleNote =
          nonRefundedPlatformFee > 0
            ? `eBay credits FVF but retains ${result.currencySymbol}${nonRefundedPlatformFee.toFixed(2)} per-order fee`
            : "0% private seller fee";
        break;
      }
      case "etsy": {
        nonRefundedPlatformFee = 0.2;
        nonRefundedRuleNote =
          "Etsy credits tx/processing fees; $0.20 listing renewal is sunk if relisted";
        break;
      }
      case "etsy-uk": {
        nonRefundedPlatformFee = 0.16;
        nonRefundedRuleNote =
          "Etsy UK credits tx/processing fees; £0.16 listing fee is sunk if relisted";
        break;
      }
      default: {
        nonRefundedPlatformFee = 0;
        nonRefundedRuleNote = "Platform credits commission on full refund";
        break;
      }
    }
  }

  const cogsWriteOffLoss = cogs * writeOff;
  const lossOnReturnedOrder =
    outShip + retShip + nonRefundedPlatformFee + cogsWriteOffLoss;

  const baseNetProfit = result.netProfit;
  const expectedNetProfit =
    (1 - r) * baseNetProfit - r * lossOnReturnedOrder;
  const expectedRevenue = (1 - r) * result.orderSubtotal;
  const expectedMarginPct =
    expectedRevenue > 0 ? (expectedNetProfit / expectedRevenue) * 100 : 0;

  const profitDropPerOrder = baseNetProfit - expectedNetProfit;
  const profitDropPct =
    baseNetProfit > 0 ? (profitDropPerOrder / baseNetProfit) * 100 : null;

  const maxBreakEvenReturnRatePct =
    baseNetProfit > 0
      ? Math.min(
          100,
          (baseNetProfit / (baseNetProfit + lossOnReturnedOrder)) * 100
        )
      : baseNetProfit <= 0
      ? 0
      : null;

  return {
    returnRatePct: ratePct,
    baseNetProfit,
    nonRefundedPlatformFee,
    nonRefundedRuleNote,
    lossOnReturnedOrder,
    expectedNetProfit,
    expectedMarginPct,
    profitDropPerOrder,
    profitDropPct,
    maxBreakEvenReturnRatePct,
  };
}

export interface CrossBorderParams {
  sourcingCny: number; // 1688 / factory unit cost in ¥ CNY
  weightGrams: number; // package weight in g
  firstLegRateCnyPerKg: number; // air/sea head-haul ¥/kg
  fxCnyPerUnit: number; // e.g. 7.20 CNY/USD or 9.15 CNY/GBP
  importTariffPct: number; // % duty on declared sourcing cost
  outputVatPct: number; // % VAT included in gross order subtotal (e.g. 20 for UK VAT)
  payoutFxSpreadPct: number; // e.g. 0.7% Payoneer / WorldFirst withdrawal FX spread
  localFulfillmentCost: number; // local label/prep in $/£
}

export interface CrossBorderReport {
  fxCnyPerUnit: number;
  sourcingMarket: number;
  firstLegCny: number;
  firstLegMarket: number;
  tariffMarket: number;
  vatMarket: number;
  payoutFxFeeMarket: number;
  totalLandedCostMarket: number;
  netProfitMarket: number;
  netProfitCny: number;
  trueMarginPct: number;
  landedRoiPct: number | null;
}

/**
 * Full cross-border unit economics: ¥ CNY sourcing -> head-haul ¥/kg -> customs tariff ->
 * VAT extraction (gross / (1 + vat)) -> marketplace payout -> withdrawal FX spread -> ¥ CNY net.
 */
export function calculateCrossBorderEconomics(
  result: CalculationResult,
  params: CrossBorderParams
): CrossBorderReport {
  const fx = Math.max(0.1, params.fxCnyPerUnit || 7.2);
  const sourcingCny = Math.max(0, params.sourcingCny || 0);
  const weightG = Math.max(0, params.weightGrams || 0);
  const freightRate = Math.max(0, params.firstLegRateCnyPerKg || 0);
  const tariffPct = clamp(params.importTariffPct, 0, 200);
  const vatPct = clamp(params.outputVatPct, 0, 50);
  const fxSpreadPct = clamp(params.payoutFxSpreadPct, 0, 15);
  const localShip = Math.max(0, params.localFulfillmentCost || 0);

  const sourcingMarket = sourcingCny / fx;
  const firstLegCny = (weightG / 1000) * freightRate;
  const firstLegMarket = firstLegCny / fx;
  const tariffMarket = sourcingMarket * (tariffPct / 100);

  // VAT included in gross price: e.g. £30 at 20% VAT => £30 - £30/1.20 = £5.00
  const vatMarket =
    vatPct > 0
      ? result.orderSubtotal - result.orderSubtotal / (1 + vatPct / 100)
      : 0;

  const remittablePayout = Math.max(0, result.payoutBeforeCosts - vatMarket);
  const payoutFxFeeMarket = remittablePayout * (fxSpreadPct / 100);

  const totalLandedCostMarket =
    sourcingMarket + firstLegMarket + tariffMarket + localShip;

  const netProfitMarket =
    result.payoutBeforeCosts -
    vatMarket -
    payoutFxFeeMarket -
    totalLandedCostMarket;

  const netProfitCny = netProfitMarket * fx;
  const trueMarginPct =
    result.orderSubtotal > 0
      ? (netProfitMarket / result.orderSubtotal) * 100
      : 0;
  const landedRoiPct =
    totalLandedCostMarket > 0
      ? (netProfitMarket / totalLandedCostMarket) * 100
      : null;

  return {
    fxCnyPerUnit: fx,
    sourcingMarket,
    firstLegCny,
    firstLegMarket,
    tariffMarket,
    vatMarket,
    payoutFxFeeMarket,
    totalLandedCostMarket,
    netProfitMarket,
    netProfitCny,
    trueMarginPct,
    landedRoiPct,
  };
}

/* ============================================================================
 * Settlement CSV Profit Auditor ("账单照妖镜" — 100% Browser-Local Forensics)
 * ============================================================================ */

export interface AuditedOrderRow {
  orderId: string;
  sku: string;
  grossSale: number;
  platformFees: number;
  adSpend: number;
  shippingCost: number;
  refundLoss: number;
  estimatedCogs: number;
  netProfit: number;
  marginPct: number;
  effectiveDragPct: number;
  isRefunded: boolean;
  isLoss: boolean;
}

export interface AuditedSkuSummary {
  sku: string;
  orders: number;
  refunds: number;
  grossSales: number;
  feesAndAds: number;
  shippingAndRefunds: number;
  cogs: number;
  netProfit: number;
  marginPct: number;
  status: "healthy" | "thin" | "bleeding";
}

export interface StatementAuditSummary {
  rows: AuditedOrderRow[];
  skuSummaries: AuditedSkuSummary[];
  totalOrders: number;
  refundedOrders: number;
  losingOrders: number;
  totalGross: number;
  totalPlatformFees: number;
  totalAdSpend: number;
  totalShipping: number;
  totalRefundBleed: number;
  totalCogs: number;
  totalNetProfit: number;
  overallMarginPct: number;
  hiddenDragPct: number; // (fees + ads + refunds) / gross
}

function parseCsvMatrix(raw: string): string[][] {
  const cleaned = raw.replace(/^\uFEFF/, "").trim();
  if (!cleaned) return [];
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (inQuotes) {
      if (ch === '"') {
        if (cleaned[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(cell.trim());
        cell = "";
      } else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && cleaned[i + 1] === "\n") i++;
        row.push(cell.trim());
        if (row.some((c) => c.length > 0)) rows.push(row);
        row = [];
        cell = "";
      } else {
        cell += ch;
      }
    }
  }
  row.push(cell.trim());
  if (row.some((c) => c.length > 0)) rows.push(row);
  return rows;
}

function parseMoneyCell(val: string | undefined): number {
  if (!val) return 0;
  const trimmed = val.trim();
  if (!trimmed) return 0;
  const isParenNeg = /^\(.*\)$/.test(trimmed);
  const numeric = trimmed.replace(/[^0-9.-]/g, "");
  const parsed = parseFloat(numeric);
  if (!Number.isFinite(parsed)) return 0;
  return isParenNeg ? -Math.abs(parsed) : parsed;
}

function findColIndex(headers: string[], patterns: RegExp[]): number {
  const norm = headers.map((h) => h.toLowerCase().trim());
  for (const re of patterns) {
    const idx = norm.findIndex((h) => re.test(h));
    if (idx !== -1) return idx;
  }
  return -1;
}

export const DEMO_STATEMENT_CSV = `Order ID,SKU,Gross Sale,Platform Fee,Ad / Affiliate Fee,Shipping Label,Refund,Unit COGS
ORD-2701,Ceramic Mug - Sage,34.99,3.52,0.00,5.20,0.00,8.50
ORD-2702,Ceramic Mug - Sage,34.99,3.52,5.25,5.20,0.00,8.50
ORD-2703,Vintage Oversized Hoodie,58.00,7.89,8.70,6.80,0.00,19.00
ORD-2704,Vintage Oversized Hoodie,58.00,1.58,8.70,11.30,58.00,4.75
ORD-2705,Mini Sticker Pack (3pc),7.99,1.21,1.20,4.15,0.00,1.80
ORD-2706,Mini Sticker Pack (3pc),7.99,1.21,1.20,4.15,0.00,1.80
ORD-2707,Leather MagSafe Wallet,42.00,4.24,0.00,4.45,0.00,11.20
ORD-2708,Leather MagSafe Wallet,42.00,4.24,6.30,4.45,0.00,11.20
ORD-2709,Canvas Tote - Botanical,26.00,2.72,3.90,4.90,0.00,7.40
ORD-2710,Canvas Tote - Botanical,26.00,0.54,3.90,9.40,26.00,1.85
ORD-2711,Brass Desk Pen Holder,46.00,4.62,0.00,5.60,0.00,13.50
ORD-2712,Mini Sticker Pack (3pc),7.99,1.21,1.60,4.15,0.00,1.80`;

export function auditSettlementCsv(
  csvText: string,
  defaultCogsPct = 30,
  skuCogsOverrides: Record<string, number> = {}
): StatementAuditSummary {
  const matrix = parseCsvMatrix(csvText);
  if (matrix.length < 2) {
    return {
      rows: [],
      skuSummaries: [],
      totalOrders: 0,
      refundedOrders: 0,
      losingOrders: 0,
      totalGross: 0,
      totalPlatformFees: 0,
      totalAdSpend: 0,
      totalShipping: 0,
      totalRefundBleed: 0,
      totalCogs: 0,
      totalNetProfit: 0,
      overallMarginPct: 0,
      hiddenDragPct: 0,
    };
  }

  const headers = matrix[0];
  const colOrder = findColIndex(headers, [/order|id|transaction|订单/]);
  const colSku = findColIndex(headers, [/sku|item|product|title|商品|名称/]);
  const colGross = findColIndex(headers, [
    /gross|sale|subtotal|amount|revenue|price|售价|销售额|总价/,
  ]);
  const colFee = findColIndex(headers, [
    /platform fee|commission|transaction fee|fvf|selling fee|referral|fee|手续费|佣金/,
  ]);
  const colAd = findColIndex(headers, [
    /ad|promoted|offsite|affiliate|marketing|boost|广告|达人/,
  ]);
  const colShip = findColIndex(headers, [
    /shipping|postage|label|fulfillment|fba|freight|运费|物流/,
  ]);
  const colRefund = findColIndex(headers, [/refund|return|chargeback|退款|退货/]);
  const colCogs = findColIndex(headers, [/cogs|unit cost|item cost|cost|成本/]);

  const rows: AuditedOrderRow[] = [];
  const cogsRatio = clamp(defaultCogsPct, 0, 95) / 100;

  for (let r = 1; r < matrix.length && rows.length < 1000; r++) {
    const line = matrix[r];
    const orderId =
      (colOrder !== -1 ? line[colOrder] : "") || `ROW-${r}`;
    const sku =
      (colSku !== -1 ? line[colSku] : "") || "Unlabeled SKU";
    const grossSale = Math.abs(
      parseMoneyCell(colGross !== -1 ? line[colGross] : line[2])
    );
    const platformFees = Math.abs(
      parseMoneyCell(colFee !== -1 ? line[colFee] : "0")
    );
    const adSpend = Math.abs(
      parseMoneyCell(colAd !== -1 ? line[colAd] : "0")
    );
    const shippingCost = Math.abs(
      parseMoneyCell(colShip !== -1 ? line[colShip] : "0")
    );
    const refundLoss = Math.abs(
      parseMoneyCell(colRefund !== -1 ? line[colRefund] : "0")
    );

    const csvCogs =
      colCogs !== -1 && line[colCogs] !== undefined && line[colCogs] !== ""
        ? Math.abs(parseMoneyCell(line[colCogs]))
        : null;

    const isRefunded = refundLoss > 0.01;
    const estimatedCogs =
      skuCogsOverrides[sku] !== undefined
        ? skuCogsOverrides[sku]
        : csvCogs !== null
        ? csvCogs
        : isRefunded
        ? grossSale * cogsRatio * 0.25
        : grossSale * cogsRatio;

    const netRevenueAfterRefund = Math.max(0, grossSale - refundLoss);
    const netProfit =
      netRevenueAfterRefund -
      platformFees -
      adSpend -
      shippingCost -
      estimatedCogs;

    const marginPct = grossSale > 0 ? (netProfit / grossSale) * 100 : 0;
    const effectiveDragPct =
      grossSale > 0
        ? ((platformFees + adSpend + refundLoss) / grossSale) * 100
        : 0;

    rows.push({
      orderId,
      sku,
      grossSale,
      platformFees,
      adSpend,
      shippingCost,
      refundLoss,
      estimatedCogs,
      netProfit,
      marginPct,
      effectiveDragPct,
      isRefunded,
      isLoss: netProfit < -0.005,
    });
  }

  const skuMap = new Map<string, AuditedSkuSummary>();
  for (const row of rows) {
    const existing = skuMap.get(row.sku) ?? {
      sku: row.sku,
      orders: 0,
      refunds: 0,
      grossSales: 0,
      feesAndAds: 0,
      shippingAndRefunds: 0,
      cogs: 0,
      netProfit: 0,
      marginPct: 0,
      status: "healthy" as const,
    };
    existing.orders += 1;
    if (row.isRefunded) existing.refunds += 1;
    existing.grossSales += row.grossSale;
    existing.feesAndAds += row.platformFees + row.adSpend;
    existing.shippingAndRefunds += row.shippingCost + row.refundLoss;
    existing.cogs += row.estimatedCogs;
    existing.netProfit += row.netProfit;
    skuMap.set(row.sku, existing);
  }

  const skuSummaries = Array.from(skuMap.values())
    .map((s) => {
      const marginPct = s.grossSales > 0 ? (s.netProfit / s.grossSales) * 100 : 0;
      const status: "healthy" | "thin" | "bleeding" =
        s.netProfit < 0
          ? "bleeding"
          : marginPct < 15
          ? "thin"
          : "healthy";
      return { ...s, marginPct, status };
    })
    .sort((a, b) => a.netProfit - b.netProfit); // Worst bleeders first!

  const totalGross = rows.reduce((a, r) => a + r.grossSale, 0);
  const totalPlatformFees = rows.reduce((a, r) => a + r.platformFees, 0);
  const totalAdSpend = rows.reduce((a, r) => a + r.adSpend, 0);
  const totalShipping = rows.reduce((a, r) => a + r.shippingCost, 0);
  const totalRefundBleed = rows.reduce((a, r) => a + r.refundLoss, 0);
  const totalCogs = rows.reduce((a, r) => a + r.estimatedCogs, 0);
  const totalNetProfit = rows.reduce((a, r) => a + r.netProfit, 0);

  return {
    rows,
    skuSummaries,
    totalOrders: rows.length,
    refundedOrders: rows.filter((r) => r.isRefunded).length,
    losingOrders: rows.filter((r) => r.isLoss).length,
    totalGross,
    totalPlatformFees,
    totalAdSpend,
    totalShipping,
    totalRefundBleed,
    totalCogs,
    totalNetProfit,
    overallMarginPct: totalGross > 0 ? (totalNetProfit / totalGross) * 100 : 0,
    hiddenDragPct:
      totalGross > 0
        ? ((totalPlatformFees + totalAdSpend + totalRefundBleed) / totalGross) *
          100
        : 0,
  };
}
