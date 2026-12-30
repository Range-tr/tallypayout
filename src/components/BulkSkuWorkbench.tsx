"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Download,
  FileSpreadsheet,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
import {
  PlatformId,
  PLATFORMS,
  UK_PLATFORMS,
  US_PLATFORMS,
} from "@/data/platforms";
import {
  BulkSkuRow,
  evaluateBulkRows,
  exportBulkResultsToCsv,
  parseBulkCsv,
  SAMPLE_CSV_TEMPLATE,
} from "@/lib/bulk-csv";
import { ShippingMode } from "@/lib/fee-engine";

const STORAGE_KEY = "tallypayout_bulk_skus_v1";

const DEFAULT_ROWS: BulkSkuRow[] = parseBulkCsv(SAMPLE_CSV_TEMPLATE);

function fmtMoney(val: number, sym: string): string {
  const sign = val < 0 ? "-" : "";
  return `${sign}${sym}${Math.abs(val).toFixed(2)}`;
}

function triggerDownload(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function BulkSkuWorkbench() {
  const [platformId, setPlatformId] = useState<PlatformId>("etsy");
  const [mode, setMode] = useState<"profit" | "reverse_margin">("profit");
  const [shippingMode, setShippingMode] = useState<ShippingMode>("buyer_pays");
  const [salesTaxStr, setSalesTaxStr] = useState<string>("7");
  const [rows, setRows] = useState<BulkSkuRow[]>(DEFAULT_ROWS);
  const [dragOver, setDragOver] = useState(false);
  const [importNotice, setImportNotice] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Restore saved local workbench rows
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setRows(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  // Auto-save locally whenever user edits rows
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
    } catch {
      // Ignore quota errors
    }
  }, [rows, hydrated]);

  const platform = PLATFORMS[platformId];
  const sym = platform.currencySymbol;

  const handlePlatformChange = (nextId: PlatformId) => {
    setPlatformId(nextId);
    setSalesTaxStr(String(PLATFORMS[nextId].defaultTaxRate));
  };

  const salesTaxRate = useMemo(() => {
    const n = parseFloat(salesTaxStr);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  }, [salesTaxStr]);

  const computed = useMemo(
    () =>
      evaluateBulkRows(platformId, rows, {
        mode,
        shippingMode,
        salesTaxRate,
        categoryId: platform.defaultCategoryId,
      }),
    [platformId, rows, mode, shippingMode, salesTaxRate, platform.defaultCategoryId]
  );

  const summary = useMemo(() => {
    let monthlyRevenue = 0;
    let monthlyFees = 0;
    let monthlyProfit = 0;
    let profitableCount = 0;

    for (const r of computed) {
      const units = Math.max(0, r.monthlyUnits);
      const buyerShip =
        shippingMode === "free_shipping" ? 0 : Math.max(0, r.buyerShipping);
      monthlyRevenue += (r.effectiveSalePrice + buyerShip) * units;
      monthlyFees += r.totalFees * units;
      monthlyProfit += r.monthlyProfit;
      if (r.netProfit > 0) profitableCount++;
    }

    const avgMargin =
      monthlyRevenue > 0 ? (monthlyProfit / monthlyRevenue) * 100 : 0;

    return {
      monthlyRevenue,
      monthlyFees,
      monthlyProfit,
      avgMargin,
      profitableCount,
      totalCount: computed.length,
    };
  }, [computed, shippingMode]);

  const updateRow = (
    id: string,
    field: keyof BulkSkuRow,
    value: string
  ) => {
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        if (field === "sku") return { ...row, sku: value };
        const n = parseFloat(value);
        return {
          ...row,
          [field]: Number.isFinite(n) && n >= 0 ? n : 0,
        };
      })
    );
  };

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      {
        id: `row-${Date.now()}-${prev.length}`,
        sku: `New Product #${prev.length + 1}`,
        salePrice: platform.country === "UK" ? 29.99 : 34.99,
        itemCost: platform.country === "UK" ? 9 : 11,
        buyerShipping: platform.country === "UK" ? 3.5 : 4.99,
        sellerShippingCost: platform.country === "UK" ? 3.35 : 4.99,
        monthlyUnits: 30,
        targetMarginPct: 30,
      },
    ]);
  };

  const removeRow = (id: string) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const handleCsvText = (text: string, sourceName: string) => {
    const parsed = parseBulkCsv(text);
    if (parsed.length === 0) {
      setImportNotice("No valid rows found in CSV. Check column format.");
      return;
    }
    setRows(parsed);
    setImportNotice(`Imported ${parsed.length} SKUs from ${sourceName}.`);
    setTimeout(() => setImportNotice(null), 4500);
  };

  const handleFilePick = async (file: File | undefined) => {
    if (!file) return;
    const text = await file.text();
    handleCsvText(text, file.name);
  };

  const handleExport = () => {
    const csv = exportBulkResultsToCsv(platformId, computed);
    triggerDownload(`tallypayout-${platformId}-bulk-profit.csv`, csv);
  };

  const handleDownloadTemplate = () => {
    triggerDownload("tallypayout-sample-skus.csv", SAMPLE_CSV_TEMPLATE);
  };

  const handleReset = () => {
    const fresh = parseBulkCsv(SAMPLE_CSV_TEMPLATE);
    setRows(fresh);
    setImportNotice("Reset to 5 sample SKUs.");
    setTimeout(() => setImportNotice(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Top Configuration Strip */}
      <div className="apple-card p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-4">
          <label
            htmlFor="bulk-platform"
            className="block text-[0.8125rem] font-semibold mb-1.5"
            style={{ color: "var(--label-2)" }}
          >
            Target Marketplace
          </label>
          <select
            id="bulk-platform"
            value={platformId}
            onChange={(e) => handlePlatformChange(e.target.value as PlatformId)}
            className="apple-field cursor-pointer"
          >
            <optgroup label="United States (USD $)">
              {US_PLATFORMS.map((p) => (
                <option
                  key={p.id}
                  value={p.id}
                  style={{ background: "var(--bg-cell)", color: "var(--label)" }}
                >
                  {p.name} — {p.shortRateSummary}
                </option>
              ))}
            </optgroup>
            <optgroup label="United Kingdom (GBP £)">
              {UK_PLATFORMS.map((p) => (
                <option
                  key={p.id}
                  value={p.id}
                  style={{ background: "var(--bg-cell)", color: "var(--label)" }}
                >
                  {p.name} — {p.shortRateSummary}
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        <div className="md:col-span-3">
          <span
            className="block text-[0.8125rem] font-semibold mb-1.5"
            style={{ color: "var(--label-2)" }}
          >
            Calculation Mode
          </span>
          <div className="apple-segmented w-full grid grid-cols-2">
            <button
              type="button"
              aria-pressed={mode === "profit"}
              onClick={() => setMode("profit")}
            >
              Profit Check
            </button>
            <button
              type="button"
              aria-pressed={mode === "reverse_margin"}
              onClick={() => setMode("reverse_margin")}
            >
              Target Margin
            </button>
          </div>
        </div>

        <div className="md:col-span-3">
          <span
            className="block text-[0.8125rem] font-semibold mb-1.5"
            style={{ color: "var(--label-2)" }}
          >
            Shipping Setup
          </span>
          <div className="apple-segmented w-full grid grid-cols-2">
            <button
              type="button"
              aria-pressed={shippingMode === "buyer_pays"}
              onClick={() => setShippingMode("buyer_pays")}
            >
              Buyer Pays
            </button>
            <button
              type="button"
              aria-pressed={shippingMode === "free_shipping"}
              onClick={() => setShippingMode("free_shipping")}
            >
              Free Ship
            </button>
          </div>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="bulk-tax"
            className="block text-[0.8125rem] font-semibold mb-1.5"
            style={{ color: "var(--label-2)" }}
          >
            Sales Tax (%)
          </label>
          <input
            id="bulk-tax"
            type="number"
            min="0"
            max="25"
            step="0.5"
            value={salesTaxStr}
            onChange={(e) => setSalesTaxStr(e.target.value)}
            className="apple-field tabular-nums"
          />
        </div>
      </div>

      {/* Portfolio KPI Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="apple-card p-5">
          <span
            className="text-[0.8125rem] font-medium"
            style={{ color: "var(--label-2)" }}
          >
            Est. Monthly Revenue
          </span>
          <div
            className="mt-1 text-[1.5rem] font-bold tabular-nums"
            style={{ color: "var(--label)" }}
          >
            {fmtMoney(summary.monthlyRevenue, sym)}
          </div>
        </div>
        <div className="apple-card p-5">
          <span
            className="text-[0.8125rem] font-medium"
            style={{ color: "var(--label-2)" }}
          >
            Est. Monthly Fees
          </span>
          <div
            className="mt-1 text-[1.5rem] font-bold tabular-nums"
            style={{ color: "var(--red-text)" }}
          >
            -{fmtMoney(summary.monthlyFees, sym)}
          </div>
        </div>
        <div className="apple-card p-5">
          <span
            className="text-[0.8125rem] font-medium"
            style={{ color: "var(--label-2)" }}
          >
            Est. Monthly Net Profit
          </span>
          <div
            className="mt-1 text-[1.5rem] font-bold tabular-nums"
            style={{
              color:
                summary.monthlyProfit >= 0
                  ? "var(--green-text)"
                  : "var(--red-text)",
            }}
          >
            {fmtMoney(summary.monthlyProfit, sym)}
          </div>
        </div>
        <div className="apple-card p-5">
          <span
            className="text-[0.8125rem] font-medium"
            style={{ color: "var(--label-2)" }}
          >
            Portfolio Avg. Margin
          </span>
          <div
            className="mt-1 text-[1.5rem] font-bold tabular-nums"
            style={{ color: "var(--label)" }}
          >
            {summary.avgMargin.toFixed(1)}%
            <span
              className="ml-2 text-[0.8125rem] font-medium"
              style={{ color: "var(--label-2)" }}
            >
              ({summary.profitableCount}/{summary.totalCount} profitable)
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Spreadsheet Card (with CSV Drag-and-Drop!) */}
      <div
        className="apple-card overflow-hidden"
        style={{
          borderColor: dragOver ? "var(--accent)" : undefined,
          boxShadow: dragOver
            ? "0 0 0 3px rgba(0, 122, 255, 0.18)"
            : undefined,
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={async (e) => {
          e.preventDefault();
          setDragOver(false);
          const file = e.dataTransfer.files?.[0];
          if (file) await handleFilePick(file);
        }}
      >
        {/* Table Action Toolbar */}
        <div
          className="px-5 py-4 flex flex-wrap items-center justify-between gap-3"
          style={{ borderBottom: "1px solid var(--separator)" }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,text/csv"
              className="hidden"
              onChange={(e) => {
                handleFilePick(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="apple-btn apple-btn--tinted !min-h-[38px] !px-4 !text-[0.875rem]"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              Import CSV
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="apple-btn apple-btn--prominent !min-h-[38px] !px-4 !text-[0.875rem]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Export Excel / CSV
            </button>
            <button
              type="button"
              onClick={handleDownloadTemplate}
              className="apple-btn apple-btn--plain !min-h-[38px] !px-3 !text-[0.8125rem]"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
              Sample CSV
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={addRow}
              className="apple-btn apple-btn--tinted !min-h-[38px] !px-3.5 !text-[0.875rem]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add SKU
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="apple-btn apple-btn--plain !min-h-[38px] !px-2.5 !text-[0.8125rem]"
              title="Reset to sample SKUs"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {importNotice && (
          <div
            className="px-5 py-2.5 text-[0.875rem] font-medium"
            style={{
              background: "var(--green-tint)",
              color: "var(--green-text)",
              borderBottom: "1px solid var(--separator)",
            }}
          >
            {importNotice}
          </div>
        )}

        {/* Editable Data Grid */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[0.875rem]">
            <thead>
              <tr
                className="text-[0.75rem] font-semibold uppercase tracking-[0.03em]"
                style={{
                  background: "var(--bg-2)",
                  color: "var(--label-2)",
                  borderBottom: "1px solid var(--separator)",
                }}
              >
                <th className="py-3 pl-5 pr-2 min-w-[165px]">SKU / Product</th>
                {mode === "profit" ? (
                  <th className="py-3 px-2 w-[96px]">Price ({sym})</th>
                ) : (
                  <th className="py-3 px-2 w-[96px]">Target %</th>
                )}
                <th className="py-3 px-2 w-[90px]">Cost ({sym})</th>
                <th className="py-3 px-2 w-[88px]">Buyer Ship</th>
                <th className="py-3 px-2 w-[88px]">Seller Ship</th>
                <th className="py-3 px-2 w-[78px]">Qty/Mo</th>
                {mode === "reverse_margin" && (
                  <th className="py-3 px-2 text-right whitespace-nowrap">
                    List Price
                  </th>
                )}
                <th className="py-3 px-2 text-right whitespace-nowrap">Fees</th>
                <th className="py-3 px-2 text-right whitespace-nowrap">
                  Net Profit
                </th>
                <th className="py-3 px-2 text-right whitespace-nowrap">
                  Margin
                </th>
                <th
                  className="py-3 px-2 text-right whitespace-nowrap"
                  title="Break-Even Return on Ad Spend (Revenue / Net Profit)"
                >
                  BE ROAS
                </th>
                <th className="py-3 px-2 text-right whitespace-nowrap">
                  Mo. Profit
                </th>
                <th className="py-3 pl-2 pr-4 text-right w-[44px]" />
              </tr>
            </thead>
            <tbody>
              {computed.map((row, idx) => (
                <tr
                  key={row.id}
                  className={idx > 0 ? "apple-row-divider" : ""}
                >
                  <td className="py-2.5 pl-5 pr-2">
                    <input
                      type="text"
                      aria-label="SKU name"
                      value={row.sku}
                      onChange={(e) => updateRow(row.id, "sku", e.target.value)}
                      className="apple-field !min-h-[36px] !px-2.5 !text-[0.875rem] !rounded-[8px]"
                    />
                  </td>

                  {mode === "profit" ? (
                    <td className="py-2.5 px-2">
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        aria-label="Sale price"
                        value={row.salePrice}
                        onChange={(e) =>
                          updateRow(row.id, "salePrice", e.target.value)
                        }
                        className="apple-field !min-h-[36px] !px-2 !text-[0.875rem] !rounded-[8px] tabular-nums"
                      />
                    </td>
                  ) : (
                    <td className="py-2.5 px-2">
                      <input
                        type="number"
                        min="1"
                        max="85"
                        step="1"
                        aria-label="Target margin percent"
                        value={row.targetMarginPct}
                        onChange={(e) =>
                          updateRow(row.id, "targetMarginPct", e.target.value)
                        }
                        className="apple-field !min-h-[36px] !px-2 !text-[0.875rem] !rounded-[8px] tabular-nums"
                      />
                    </td>
                  )}

                  <td className="py-2.5 px-2">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      aria-label="Item cost"
                      value={row.itemCost}
                      onChange={(e) =>
                        updateRow(row.id, "itemCost", e.target.value)
                      }
                      className="apple-field !min-h-[36px] !px-2 !text-[0.875rem] !rounded-[8px] tabular-nums"
                    />
                  </td>

                  <td className="py-2.5 px-2">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      aria-label="Buyer shipping"
                      disabled={shippingMode === "free_shipping"}
                      value={
                        shippingMode === "free_shipping" ? 0 : row.buyerShipping
                      }
                      onChange={(e) =>
                        updateRow(row.id, "buyerShipping", e.target.value)
                      }
                      className="apple-field !min-h-[36px] !px-2 !text-[0.875rem] !rounded-[8px] tabular-nums"
                    />
                  </td>

                  <td className="py-2.5 px-2">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      aria-label="Seller shipping"
                      value={row.sellerShippingCost}
                      onChange={(e) =>
                        updateRow(row.id, "sellerShippingCost", e.target.value)
                      }
                      className="apple-field !min-h-[36px] !px-2 !text-[0.875rem] !rounded-[8px] tabular-nums"
                    />
                  </td>

                  <td className="py-2.5 px-2">
                    <input
                      type="number"
                      min="0"
                      step="1"
                      aria-label="Monthly units"
                      value={row.monthlyUnits}
                      onChange={(e) =>
                        updateRow(row.id, "monthlyUnits", e.target.value)
                      }
                      className="apple-field !min-h-[36px] !px-2 !text-[0.875rem] !rounded-[8px] tabular-nums"
                    />
                  </td>

                  {mode === "reverse_margin" && (
                    <td
                      className="py-2.5 px-2 text-right font-bold tabular-nums whitespace-nowrap"
                      style={{ color: "var(--accent-text)" }}
                    >
                      {row.feasible
                        ? fmtMoney(row.effectiveSalePrice, sym)
                        : "N/A"}
                    </td>
                  )}

                  <td
                    className="py-2.5 px-2 text-right font-medium tabular-nums whitespace-nowrap"
                    style={{ color: "var(--red-text)" }}
                  >
                    -{fmtMoney(row.totalFees, sym)}
                  </td>

                  <td
                    className="py-2.5 px-2 text-right font-bold tabular-nums whitespace-nowrap"
                    style={{
                      color:
                        row.netProfit >= 0
                          ? "var(--green-text)"
                          : "var(--red-text)",
                    }}
                  >
                    {fmtMoney(row.netProfit, sym)}
                  </td>

                  <td
                    className="py-2.5 px-2 text-right tabular-nums whitespace-nowrap"
                    style={{ color: "var(--label)" }}
                  >
                    {row.profitMarginPct.toFixed(1)}%
                  </td>

                  <td
                    className="py-2.5 px-2 text-right font-medium tabular-nums whitespace-nowrap"
                    style={{ color: "var(--label-2)" }}
                  >
                    {row.breakEvenRoas !== null
                      ? `${row.breakEvenRoas.toFixed(2)}×`
                      : "—"}
                  </td>

                  <td
                    className="py-2.5 px-2 text-right font-semibold tabular-nums whitespace-nowrap"
                    style={{
                      color:
                        row.monthlyProfit >= 0
                          ? "var(--label)"
                          : "var(--red-text)",
                    }}
                  >
                    {fmtMoney(row.monthlyProfit, sym)}
                  </td>

                  <td className="py-2.5 pl-2 pr-4 text-right">
                    <button
                      type="button"
                      onClick={() => removeRow(row.id)}
                      aria-label={`Delete ${row.sku}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] transition-colors hover:bg-[var(--red-tint)] cursor-pointer"
                      style={{ color: "var(--label-3)" }}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Privacy & Local Save Indicator */}
        <div
          className="px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-[0.8125rem]"
          style={{
            background: "var(--bg-2)",
            borderTop: "1px solid var(--separator)",
            color: "var(--label-2)",
          }}
        >
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck
              className="h-4 w-4 shrink-0"
              style={{ color: "var(--green-text)" }}
              aria-hidden="true"
            />
            Drag &amp; drop any CSV file above. All SKU data is auto-saved
            locally in your browser — never uploaded.
          </span>
          <span className="tabular-nums">
            {rows.length} / 500 SKUs
          </span>
        </div>
      </div>
    </div>
  );
}
