import {
  MarketRegion,
  PlatformId,
  PLATFORMS,
  UK_PLATFORMS,
  US_PLATFORMS,
} from "@/data/platforms";
import {
  calculateFees,
  CalculationResult,
  CalculatorInput,
  roundCurrency,
  solveRequiredSalePrice,
} from "@/lib/fee-engine";

export type HealthGrade = "S" | "A" | "B" | "C" | "D";

export interface ProfitCliffAlert {
  detected: boolean;
  kind: "poshmark_15" | "ebay_10" | "stockx_min5" | null;
  suggestedPrice: number;
  extraProfitPerOrder: number;
}

export interface CrossPlatformUpgrade {
  bestPlatformId: PlatformId;
  bestPlatformName: string;
  bestPlatformSlug: string;
  extraProfitPerOrder: number;
  extraProfitPerYear100Mo: number;
  bestNetProfit: number;
}

export interface PriceBumpSuggestion {
  suggestedPrice: number;
  deltaPrice: number;
  newNetProfit: number;
  newMarginPct: number;
  extraMonthlyProfit100: number;
}

export interface ProfitHealthReport {
  score: number; // 0..100
  grade: HealthGrade;
  marginPct: number;
  breakEvenRoas: number | null;
  adSafetyLevel: "strong" | "moderate" | "risky" | "unprofitable";
  cliffAlert: ProfitCliffAlert;
  crossPlatformUpgrade: CrossPlatformUpgrade | null;
  priceBumpSuggestion: PriceBumpSuggestion | null;
}

export function evaluateProfitHealth(
  platformId: PlatformId,
  input: CalculatorInput,
  result: CalculationResult
): ProfitHealthReport {
  const margin = result.profitMarginPct;
  const roi = result.roiPct ?? 0;
  const feeRate = result.effectiveFeeRatePct;
  const breakEvenRoas =
    result.netProfit > 0.01 && result.grossRevenueToSeller > 0
      ? result.grossRevenueToSeller / result.netProfit
      : null;

  // Deterministic 0..100 Health Score:
  // - Net Margin (up to 45 pts: 40%+ = full 45)
  // - ROI (up to 25 pts: 150%+ = full 25)
  // - Fee Efficiency (up to 15 pts: <=8% = 15, >=25% = 0)
  // - Paid Ads Headroom / BE ROAS (up to 15 pts: <=2.2x = 15, >=5x = 0)
  let score = 0;
  if (result.netProfit > 0) {
    const marginScore = Math.max(0, Math.min(45, (margin / 42) * 45));
    const roiScore = Math.max(0, Math.min(25, (roi / 150) * 25));
    const feeScore = Math.max(0, Math.min(15, ((26 - feeRate) / 18) * 15));
    const roasScore =
      breakEvenRoas !== null
        ? Math.max(0, Math.min(15, ((5.2 - breakEvenRoas) / 3.0) * 15))
        : 0;
    score = Math.round(
      Math.max(12, Math.min(100, marginScore + roiScore + feeScore + roasScore))
    );
  } else {
    score = Math.max(0, Math.min(18, Math.round(18 + margin * 0.4)));
  }

  const grade: HealthGrade =
    score >= 86
      ? "S"
      : score >= 72
      ? "A"
      : score >= 56
      ? "B"
      : score >= 38
      ? "C"
      : "D";

  const adSafetyLevel: ProfitHealthReport["adSafetyLevel"] =
    breakEvenRoas === null
      ? "unprofitable"
      : breakEvenRoas <= 2.5
      ? "strong"
      : breakEvenRoas <= 3.6
      ? "moderate"
      : "risky";

  // 1. Real Platform Fee Cliff Detection
  let cliffAlert: ProfitCliffAlert = {
    detected: false,
    kind: null,
    suggestedPrice: input.salePrice,
    extraProfitPerOrder: 0,
  };

  if (
    platformId === "poshmark" &&
    input.salePrice >= 15 &&
    input.salePrice <= 15.05
  ) {
    const belowCliff = calculateFees("poshmark", { ...input, salePrice: 14.99 });
    if (belowCliff.netProfit > result.netProfit + 0.005) {
      cliffAlert = {
        detected: true,
        kind: "poshmark_15",
        suggestedPrice: 14.99,
        extraProfitPerOrder: roundCurrency(
          belowCliff.netProfit - result.netProfit
        ),
      };
    }
  } else if (
    platformId === "ebay" &&
    result.orderSubtotal > 10 &&
    result.orderSubtotal <= 10.12 &&
    input.salePrice > 0.15
  ) {
    const belowPrice = roundCurrency(
      Math.max(0.5, input.salePrice - (result.orderSubtotal - 10))
    );
    const belowCliff = calculateFees("ebay", { ...input, salePrice: belowPrice });
    if (belowCliff.netProfit > result.netProfit + 0.01) {
      cliffAlert = {
        detected: true,
        kind: "ebay_10",
        suggestedPrice: belowPrice,
        extraProfitPerOrder: roundCurrency(
          belowCliff.netProfit - result.netProfit
        ),
      };
    }
  } else if (
    platformId === "stockx" &&
    input.salePrice > 0 &&
    input.salePrice < 55.5
  ) {
    cliffAlert = {
      detected: true,
      kind: "stockx_min5",
      suggestedPrice: 56,
      extraProfitPerOrder: 0,
    };
  }

  // 2. Best Cross-Platform Alternative in Same Region (US or UK)
  const currentPlat = PLATFORMS[platformId];
  const peers = (
    currentPlat.country === "UK" ? UK_PLATFORMS : US_PLATFORMS
  ).filter((p) => p.id !== platformId && p.id !== "shopify");

  let bestPeer: CrossPlatformUpgrade | null = null;
  for (const peer of peers) {
    const peerRes = calculateFees(peer.id, {
      ...input,
      categoryId: peer.defaultCategoryId,
      addons: {},
    });
    const delta = peerRes.netProfit - result.netProfit;
    if (
      delta > 0.75 &&
      (!bestPeer || delta > bestPeer.extraProfitPerOrder)
    ) {
      bestPeer = {
        bestPlatformId: peer.id,
        bestPlatformName: peer.shortName,
        bestPlatformSlug: peer.slug,
        extraProfitPerOrder: roundCurrency(delta),
        extraProfitPerYear100Mo: roundCurrency(delta * 1200),
        bestNetProfit: roundCurrency(peerRes.netProfit),
      };
    }
  }

  // 3. Actionable 1-Click Price Optimization Suggestion
  let priceBumpSuggestion: PriceBumpSuggestion | null = null;
  if (input.salePrice > 0) {
    const targetMargin = margin < 25 ? 30 : Math.min(55, Math.ceil(margin + 5));
    const solved = solveRequiredSalePrice(
      platformId,
      {
        buyerShipping: input.buyerShipping,
        sellerShippingCost: input.sellerShippingCost,
        itemCost: input.itemCost,
        salesTaxRate: input.salesTaxRate,
        shippingMode: input.shippingMode,
        categoryId: input.categoryId,
        addons: input.addons,
      },
      "margin",
      targetMargin
    );
    if (
      solved.feasible &&
      solved.calculation &&
      solved.requiredSalePrice > input.salePrice + 0.49 &&
      solved.requiredSalePrice < input.salePrice * 1.8
    ) {
      // Psychological charm rounding (.99) when price >= 10
      let nicePrice = solved.requiredSalePrice;
      if (nicePrice >= 10) {
        nicePrice = Math.floor(nicePrice) + 0.99;
        if (nicePrice < solved.requiredSalePrice - 0.1) {
          nicePrice = Math.ceil(solved.requiredSalePrice) - 0.01;
        }
      }
      nicePrice = roundCurrency(nicePrice);
      const niceCalc = calculateFees(platformId, {
        ...input,
        salePrice: nicePrice,
      });
      const extraPerOrder = niceCalc.netProfit - result.netProfit;
      if (extraPerOrder > 0.3) {
        priceBumpSuggestion = {
          suggestedPrice: nicePrice,
          deltaPrice: roundCurrency(nicePrice - input.salePrice),
          newNetProfit: roundCurrency(niceCalc.netProfit),
          newMarginPct: niceCalc.profitMarginPct,
          extraMonthlyProfit100: roundCurrency(extraPerOrder * 100),
        };
      }
    }
  }

  return {
    score,
    grade,
    marginPct: margin,
    breakEvenRoas,
    adSafetyLevel,
    cliffAlert,
    crossPlatformUpgrade: bestPeer,
    priceBumpSuggestion,
  };
}

export interface DiscountScenarioRow {
  discountPct: number;
  discountedPrice: number;
  totalFees: number;
  netProfit: number;
  profitMarginPct: number;
  profitDropPct: number;
  requiredVolumeMultiplier: number | null; // e.g., 1.61 means +61% more sales needed
  breakEvenRoas: number | null;
}

export function computeDiscountCurve(
  platformId: PlatformId,
  baseInput: CalculatorInput,
  discounts: number[] = [0, 5, 10, 15, 20, 25, 30, 35, 40]
): DiscountScenarioRow[] {
  const baseline = calculateFees(platformId, baseInput);

  return discounts.map((discountPct) => {
    const discountedPrice = roundCurrency(
      baseInput.salePrice * (1 - discountPct / 100)
    );
    const res = calculateFees(platformId, {
      ...baseInput,
      salePrice: discountedPrice,
    });
    const profitDropPct =
      baseline.netProfit > 0.01
        ? ((res.netProfit - baseline.netProfit) / baseline.netProfit) * 100
        : 0;
    const requiredVolumeMultiplier =
      baseline.netProfit > 0.01 && res.netProfit > 0.01
        ? baseline.netProfit / res.netProfit
        : null;
    const breakEvenRoas =
      res.netProfit > 0.01 && res.grossRevenueToSeller > 0
        ? res.grossRevenueToSeller / res.netProfit
        : null;

    return {
      discountPct,
      discountedPrice,
      totalFees: roundCurrency(res.totalFees),
      netProfit: roundCurrency(res.netProfit),
      profitMarginPct: res.profitMarginPct,
      profitDropPct,
      requiredVolumeMultiplier,
      breakEvenRoas,
    };
  });
}

export interface BundleScenarioRow {
  packSize: 1 | 2 | 3;
  bundleDiscountPct: number;
  bundlePrice: number;
  totalCogs: number;
  combinedShippingCost: number;
  totalFees: number;
  netProfit: number;
  profitPerUnit: number;
  profitMarginPct: number;
  profitLiftPct: number; // vs 1-pack total profit
  breakEvenRoas: number | null;
}

export function computeBundleComparison(
  platformId: PlatformId,
  baseInput: CalculatorInput,
  bundleDiscounts: { pack2: number; pack3: number } = { pack2: 10, pack3: 15 },
  incrementalShipPerExtraUnit = 1.25
): BundleScenarioRow[] {
  const single = calculateFees(platformId, baseInput);
  const packs: { packSize: 1 | 2 | 3; discount: number }[] = [
    { packSize: 1, discount: 0 },
    { packSize: 2, discount: bundleDiscounts.pack2 },
    { packSize: 3, discount: bundleDiscounts.pack3 },
  ];

  return packs.map(({ packSize, discount }) => {
    const bundlePrice = roundCurrency(
      baseInput.salePrice * packSize * (1 - discount / 100)
    );
    const totalCogs = roundCurrency(baseInput.itemCost * packSize);
    const combinedShippingCost = roundCurrency(
      baseInput.sellerShippingCost +
        (packSize - 1) * Math.max(0, incrementalShipPerExtraUnit)
    );
    const res = calculateFees(platformId, {
      ...baseInput,
      salePrice: bundlePrice,
      itemCost: totalCogs,
      sellerShippingCost: combinedShippingCost,
    });
    const profitLiftPct =
      single.netProfit > 0.01
        ? ((res.netProfit - single.netProfit) / single.netProfit) * 100
        : 0;
    const breakEvenRoas =
      res.netProfit > 0.01 && res.grossRevenueToSeller > 0
        ? res.grossRevenueToSeller / res.netProfit
        : null;

    return {
      packSize,
      bundleDiscountPct: discount,
      bundlePrice,
      totalCogs,
      combinedShippingCost,
      totalFees: roundCurrency(res.totalFees),
      netProfit: roundCurrency(res.netProfit),
      profitPerUnit: roundCurrency(res.netProfit / packSize),
      profitMarginPct: res.profitMarginPct,
      profitLiftPct,
      breakEvenRoas,
    };
  });
}

export interface PriceBandCell {
  platformId: PlatformId;
  price: number;
  totalFees: number;
  effectiveFeePct: number;
  netPayout: number; // payout before COGS/shipping so comparison is pure platform take-rate
  isBestAtPrice: boolean;
  isWorstAtPrice: boolean;
}

export interface PriceBandMatrixData {
  region: MarketRegion;
  currencySymbol: "$" | "£";
  prices: number[];
  platforms: {
    id: PlatformId;
    shortName: string;
    slug: string;
    cells: PriceBandCell[];
  }[];
}

export function computePriceBandMatrix(
  region: MarketRegion
): PriceBandMatrixData {
  const platforms = region === "UK" ? UK_PLATFORMS : US_PLATFORMS;
  const currencySymbol = region === "UK" ? "£" : "$";
  const prices =
    region === "UK"
      ? [10, 20, 40, 80, 200, 500, 1500]
      : [12, 25, 50, 100, 250, 750, 2000];
  const taxRate = region === "UK" ? 0 : 7;

  // Precompute all cells
  const rawGrid = platforms.map((plat) => ({
    id: plat.id,
    shortName: plat.shortName,
    slug: plat.slug,
    cells: prices.map((price) => {
      const res = calculateFees(plat.id, {
        salePrice: price,
        buyerShipping: 0,
        sellerShippingCost: 0,
        itemCost: 0,
        salesTaxRate: taxRate,
        shippingMode: "free_shipping",
        categoryId: plat.defaultCategoryId,
      });
      return {
        platformId: plat.id,
        price,
        totalFees: roundCurrency(res.totalFees),
        effectiveFeePct: res.effectiveFeeRatePct,
        netPayout: roundCurrency(res.payoutBeforeCosts),
        isBestAtPrice: false,
        isWorstAtPrice: false,
      };
    }),
  }));

  // Mark best (lowest fee) and worst (highest fee) per price column
  for (let col = 0; col < prices.length; col++) {
    let minFee = Infinity;
    let maxFee = -Infinity;
    for (const row of rawGrid) {
      const fee = row.cells[col].totalFees;
      if (fee < minFee) minFee = fee;
      if (fee > maxFee) maxFee = fee;
    }
    for (const row of rawGrid) {
      const cell = row.cells[col];
      cell.isBestAtPrice = Math.abs(cell.totalFees - minFee) <= 0.05;
      cell.isWorstAtPrice =
        maxFee - minFee > 0.5 && Math.abs(cell.totalFees - maxFee) <= 0.05;
    }
  }

  return {
    region,
    currencySymbol,
    prices,
    platforms: rawGrid,
  };
}
