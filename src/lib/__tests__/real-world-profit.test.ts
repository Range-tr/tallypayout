import { describe, expect, it } from "vitest";
import { calculateFees, roundCurrency } from "@/lib/fee-engine";
import {
  auditSettlementCsv,
  calculateCrossBorderEconomics,
  calculateReturnAdjustedProfit,
  DEMO_STATEMENT_CSV,
} from "@/lib/real-world-profit";

describe("real-world-profit engine", () => {
  it("models Amazon FBA non-refundable outbound FBA fee + 20% refund admin fee on returns", () => {
    const calc = calculateFees("amazon-fba", {
      salePrice: 39.99,
      buyerShipping: 0,
      sellerShippingCost: 1.2,
      itemCost: 10,
      salesTaxRate: 7,
      shippingMode: "free_shipping",
      addons: { amazonFbaTier: "large-std-1lb", amazonPpcRate: 0 },
    });
    // Referral = 15% of 39.99 = 5.9985 -> 20% admin fee = 1.1997; FBA = 4.77 -> nonRefunded = 5.9697
    const stress = calculateReturnAdjustedProfit(calc, 10, 1.2, {
      returnRatePct: 15,
      returnShippingCost: 0,
      unsellableWriteOffPct: 25,
    });
    expect(roundCurrency(stress.nonRefundedPlatformFee)).toBe(5.97);
    expect(stress.expectedNetProfit).toBeLessThan(calc.netProfit);
    expect(stress.maxBreakEvenReturnRatePct).toBeGreaterThan(50);
  });

  it("models TikTok Shop 20% refund admin fee cap ($5) and Shopify 100% retained card fee", () => {
    const tt = calculateFees("tiktok-shop", {
      salePrice: 300,
      buyerShipping: 0,
      sellerShippingCost: 8,
      itemCost: 120,
      salesTaxRate: 7,
      shippingMode: "free_shipping",
    });
    // Referral = $18 -> 20% = $3.60 (under $5 cap)
    const ttStress = calculateReturnAdjustedProfit(tt, 120, 8, {
      returnRatePct: 20,
      returnShippingCost: 6,
      unsellableWriteOffPct: 20,
    });
    expect(roundCurrency(ttStress.nonRefundedPlatformFee)).toBe(3.6);

    const shopify = calculateFees("shopify", {
      salePrice: 50,
      buyerShipping: 0,
      sellerShippingCost: 5,
      itemCost: 15,
      salesTaxRate: 0,
      shippingMode: "free_shipping",
    });
    const shopStress = calculateReturnAdjustedProfit(shopify, 15, 5, {
      returnRatePct: 10,
      returnShippingCost: 5,
      unsellableWriteOffPct: 0,
    });
    expect(roundCurrency(shopStress.nonRefundedPlatformFee)).toBe(
      roundCurrency(shopify.totalFees)
    );
  });

  it("models cross-border ¥ CNY sourcing, head-haul freight, UK 20% VAT extraction, and FX spread", () => {
    const ukCalc = calculateFees("tiktok-shop-uk", {
      salePrice: 30,
      buyerShipping: 0,
      sellerShippingCost: 2.5,
      itemCost: 5,
      salesTaxRate: 0,
      shippingMode: "free_shipping",
    });
    const cb = calculateCrossBorderEconomics(ukCalc, {
      sourcingCny: 36.6, // £4.00 at 9.15
      weightGrams: 400,
      firstLegRateCnyPerKg: 45.75, // 0.4 * 45.75 = ¥18.30 = £2.00
      fxCnyPerUnit: 9.15,
      importTariffPct: 0,
      outputVatPct: 20, // £30 - £30/1.2 = £5.00 VAT!
      payoutFxSpreadPct: 1.0,
      localFulfillmentCost: 2.5,
    });
    expect(roundCurrency(cb.vatMarket)).toBe(5.0);
    expect(roundCurrency(cb.sourcingMarket)).toBe(4.0);
    expect(roundCurrency(cb.firstLegMarket)).toBe(2.0);
    expect(cb.netProfitCny).toBeCloseTo(cb.netProfitMarket * 9.15, 2);
  });

  it("audits settlement CSV and surfaces money-losing orders and bleeder SKUs first", () => {
    const audit = auditSettlementCsv(DEMO_STATEMENT_CSV, 30);
    expect(audit.totalOrders).toBe(12);
    expect(audit.refundedOrders).toBe(2);
    expect(audit.losingOrders).toBeGreaterThanOrEqual(4);
    // Worst bleeder SKU sorted first
    expect(audit.skuSummaries[0].status).toBe("bleeding");
    expect(audit.skuSummaries[0].netProfit).toBeLessThan(0);
  });
});
