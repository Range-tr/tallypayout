import { describe, expect, it } from "vitest";
import {
  computeAdAndImpactMetrics,
  evaluateBulkRows,
  exportBulkResultsToCsv,
  parseBulkCsv,
  SAMPLE_CSV_TEMPLATE,
} from "@/lib/bulk-csv";

describe("Bulk SKU CSV Engine & Ad ROAS / Historical Impact Metrics", () => {
  it("parses CSV with flexible headers and quoted product names", () => {
    const csv = `Product Name,Price,COGS,Buyer Ship,Seller Ship,Monthly Units,Target Margin
"Hoodie, Heavyweight",$48.50,$14.00,$5.99,$5.50,40,35%
Mug Set,29.99,8.00,0,5.20,25,30`;

    const rows = parseBulkCsv(csv);
    expect(rows).toHaveLength(2);
    expect(rows[0].sku).toBe("Hoodie, Heavyweight");
    expect(rows[0].salePrice).toBe(48.5);
    expect(rows[0].itemCost).toBe(14);
    expect(rows[0].targetMarginPct).toBe(35);
    expect(rows[1].monthlyUnits).toBe(25);
  });

  it("evaluates bulk SKU profit and reverse-margin pricing accurately and exports UTF-8 BOM CSV", () => {
    const sampleRows = parseBulkCsv(SAMPLE_CSV_TEMPLATE);
    expect(sampleRows).toHaveLength(5);

    const profitEvaluated = evaluateBulkRows("ebay", sampleRows, {
      mode: "profit",
      shippingMode: "buyer_pays",
      salesTaxRate: 7,
      categoryId: "most",
    });
    expect(profitEvaluated).toHaveLength(5);
    expect(profitEvaluated[0].netProfit).toBeGreaterThan(10);
    expect(profitEvaluated[0].breakEvenRoas).toBeGreaterThan(1);

    const reverseEvaluated = evaluateBulkRows("etsy", sampleRows, {
      mode: "reverse_margin",
      shippingMode: "free_shipping",
      salesTaxRate: 7,
      categoryId: "standard",
    });
    expect(reverseEvaluated[0].feasible).toBe(true);
    expect(reverseEvaluated[0].profitMarginPct).toBeGreaterThanOrEqual(34.9);

    const csvOut = exportBulkResultsToCsv("ebay", profitEvaluated);
    expect(csvOut.startsWith("\uFEFF")).toBe(true);
    expect(csvOut).toContain("Break-Even ROAS");
    expect(csvOut).toContain("Vintage Graphic Tee");
  });

  it("computes Break-Even ROAS, Max Ad CPA, and historical fee hike vs cut annual impact", () => {
    // eBay US hiked from 12.55% (2021) to 13.60% (2026) -> +1.05%
    const ebayImpact = computeAdAndImpactMetrics("ebay", 100, 25);
    expect(ebayImpact.maxCpa).toBe(25);
    expect(ebayImpact.breakEvenRoas).toBeCloseTo(4.0, 2);
    expect(ebayImpact.perOrderDelta).toBeCloseTo(1.05, 2);
    expect(ebayImpact.annualDeltaAt100Mo).toBeCloseTo(1260, 1);

    // Depop US cut from 13.30% (2022) to 3.30% (2026) -> -10.0% savings
    const depopImpact = computeAdAndImpactMetrics("depop", 50, 20);
    expect(depopImpact.perOrderDelta).toBeCloseTo(-5.0, 2);
    expect(depopImpact.annualDeltaAt100Mo).toBeCloseTo(-6000, 1);
  });
});
