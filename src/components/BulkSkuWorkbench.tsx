"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Download,
  FileSpreadsheet,
  Loader2,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  X,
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
import { runAiParseSupplierText } from "@/lib/ai-client";
import { useI18n } from "@/components/LanguageProvider";

const STORAGE_KEY = "tallypayout_bulk_skus_v1";

const DEFAULT_ROWS: BulkSkuRow[] = parseBulkCsv(SAMPLE_CSV_TEMPLATE);

function fmtMoney(val: number, sym: string): string {
  const sign = val < 0 ? "-" : "";
  const formatted = Math.abs(val).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${sign}${sym}${formatted}`;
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
  const { locale, t } = useI18n();
  const [platformId, setPlatformId] = useState<PlatformId>("etsy");
  const [mode, setMode] = useState<"profit" | "reverse_margin">("profit");
  const [shippingMode, setShippingMode] = useState<ShippingMode>("buyer_pays");
  const [salesTaxStr, setSalesTaxStr] = useState<string>("7");
  const [rows, setRows] = useState<BulkSkuRow[]>(DEFAULT_ROWS);
  const [dragOver, setDragOver] = useState(false);
  const [importNotice, setImportNotice] = useState<string | null>(null);
  const [aiPasteOpen, setAiPasteOpen] = useState(false);
  const [aiPasteText, setAiPasteText] = useState("");
  const [aiParsing, setAiParsing] = useState(false);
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
    [
      platformId,
      rows,
      mode,
      shippingMode,
      salesTaxRate,
      platform.defaultCategoryId,
    ]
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

  const updateRow = (id: string, field: keyof BulkSkuRow, value: string) => {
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
        sku: `${t.bulkNewProductPrefix} #${prev.length + 1}`,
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
    setRows((prev) =>
      prev.length > 1 ? prev.filter((r) => r.id !== id) : prev
    );
  };

  const handleCsvText = (text: string, sourceName: string) => {
    const parsed = parseBulkCsv(text);
    if (parsed.length === 0) {
      setImportNotice(t.bulkNoticeEmpty);
      return;
    }
    setRows(parsed);
    setImportNotice(
      `${t.bulkNoticeImportedPrefix} ${parsed.length} ${t.bulkNoticeImportedMid} ${sourceName}`
    );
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
    setImportNotice(t.bulkNoticeReset);
    setTimeout(() => setImportNotice(null), 3000);
  };

  const handleAiParseText = async () => {
    const trimmed = aiPasteText.trim();
    if (!trimmed) return;
    setAiParsing(true);
    try {
      const { rows: parsedRows, source } = await runAiParseSupplierText(
        trimmed,
        locale
      );
      if (parsedRows.length === 0) {
        setImportNotice(t.bulkNoticeEmpty);
        return;
      }
      setRows(parsedRows);
      setAiPasteOpen(false);
      setAiPasteText("");
      setImportNotice(
        `${t.bulkNoticeImportedPrefix} ${parsedRows.length} ${t.bulkNoticeImportedMid} ${
          source === "workers-ai" ? t.aiBadgeEdge : t.aiBadgeSmartLocal
        }`
      );
      setTimeout(() => setImportNotice(null), 4500);
    } finally {
      setAiParsing(false);
    }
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
            {t.bulkTargetMarketplace}
          </label>
          <select
            id="bulk-platform"
            value={platformId}
            onChange={(e) => handlePlatformChange(e.target.value as PlatformId)}
            className="apple-field cursor-pointer"
          >
            <optgroup label={t.bulkUsGroup}>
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
            <optgroup label={t.bulkUkGroup}>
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
            {t.bulkCalcMode}
          </span>
          <div className="apple-segmented w-full grid grid-cols-2">
            <button
              type="button"
              aria-pressed={mode === "profit"}
              onClick={() => setMode("profit")}
            >
              {t.bulkModeProfit}
            </button>
            <button
              type="button"
              aria-pressed={mode === "reverse_margin"}
              onClick={() => setMode("reverse_margin")}
            >
              {t.bulkModeTargetMargin}
            </button>
          </div>
        </div>

        <div className="md:col-span-3">
          <span
            className="block text-[0.8125rem] font-semibold mb-1.5"
            style={{ color: "var(--label-2)" }}
          >
            {t.bulkShippingSetup}
          </span>
          <div className="apple-segmented w-full grid grid-cols-2">
            <button
              type="button"
              aria-pressed={shippingMode === "buyer_pays"}
              onClick={() => setShippingMode("buyer_pays")}
            >
              {t.bulkBuyerPays}
            </button>
            <button
              type="button"
              aria-pressed={shippingMode === "free_shipping"}
              onClick={() => setShippingMode("free_shipping")}
            >
              {t.bulkFreeShip}
            </button>
          </div>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="bulk-tax"
            className="block text-[0.8125rem] font-semibold mb-1.5"
            style={{ color: "var(--label-2)" }}
          >
            {t.bulkSalesTax}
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
            {t.bulkKpiRevenue}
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
            {t.bulkKpiFees}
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
            {t.bulkKpiProfit}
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
            {t.bulkKpiMargin}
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
              ({summary.profitableCount}/{summary.totalCount}{" "}
              {t.bulkProfitableUnit})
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
              {t.bulkImportCsv}
            </button>
            <button
              type="button"
              onClick={() => setAiPasteOpen((v) => !v)}
              className="apple-btn apple-btn--tinted !min-h-[38px] !px-4 !text-[0.875rem]"
              style={{ color: "var(--accent-text)" }}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t.bulkAiPasteBtn}
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="apple-btn apple-btn--prominent !min-h-[38px] !px-4 !text-[0.875rem]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              {t.bulkExportCsv}
            </button>
            <button
              type="button"
              onClick={handleDownloadTemplate}
              className="apple-btn apple-btn--plain !min-h-[38px] !px-3 !text-[0.8125rem]"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
              {t.bulkSampleCsv}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={addRow}
              className="apple-btn apple-btn--tinted !min-h-[38px] !px-3.5 !text-[0.875rem]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              {t.bulkAddSku}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="apple-btn apple-btn--plain !min-h-[38px] !px-2.5 !text-[0.8125rem]"
              title={t.bulkResetTitle}
              aria-label={t.bulkResetTitle}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {aiPasteOpen && (
          <div
            className="p-5 space-y-3"
            style={{
              background: "var(--bg-2)",
              borderBottom: "1px solid var(--separator)",
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="text-[0.875rem] font-semibold inline-flex items-center gap-1.5"
                style={{ color: "var(--label)" }}
              >
                <Sparkles
                  className="h-4 w-4"
                  style={{ color: "var(--accent-text)" }}
                  aria-hidden="true"
                />
                {t.bulkAiPasteTitle}
              </span>
              <button
                type="button"
                onClick={() => setAiPasteOpen(false)}
                aria-label={t.cancelLabel}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-[var(--fill)] cursor-pointer"
                style={{ color: "var(--label-2)" }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <textarea
              rows={3}
              value={aiPasteText}
              onChange={(e) => setAiPasteText(e.target.value)}
              placeholder={t.bulkAiPastePlaceholder}
              className="apple-field !py-3 !min-h-[84px] !bg-[var(--bg-cell)] resize-y"
            />
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setAiPasteOpen(false)}
                className="apple-btn apple-btn--plain !min-h-[36px] !text-[0.8125rem]"
              >
                {t.cancelLabel}
              </button>
              <button
                type="button"
                disabled={aiParsing || !aiPasteText.trim()}
                onClick={handleAiParseText}
                className="apple-btn apple-btn--prominent !min-h-[36px] !px-4 !text-[0.8125rem]"
              >
                {aiParsing ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
                {aiParsing ? t.aiThinking : t.bulkAiParseRun}
              </button>
            </div>
          </div>
        )}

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
                <th className="py-3 pl-5 pr-2 min-w-[168px]">{t.bulkColSku}</th>
                {mode === "profit" ? (
                  <th className="py-3 px-2 min-w-[98px] whitespace-nowrap">
                    {t.bulkColPrice} ({sym})
                  </th>
                ) : (
                  <th className="py-3 px-2 min-w-[98px] whitespace-nowrap">
                    {t.bulkColTargetPct}
                  </th>
                )}
                <th className="py-3 px-2 min-w-[92px] whitespace-nowrap">
                  {t.bulkColCost} ({sym})
                </th>
                <th className="py-3 px-2 min-w-[88px] whitespace-nowrap">
                  {t.bulkColBuyerShip}
                </th>
                <th className="py-3 px-2 min-w-[88px] whitespace-nowrap">
                  {t.bulkColSellerShip}
                </th>
                <th className="py-3 px-2 min-w-[80px] whitespace-nowrap">
                  {t.bulkColQtyMo}
                </th>
                {mode === "reverse_margin" && (
                  <th className="py-3 px-2 text-right whitespace-nowrap">
                    {t.bulkColListPrice}
                  </th>
                )}
                <th className="py-3 px-2 text-right whitespace-nowrap">
                  {t.bulkColFees}
                </th>
                <th className="py-3 px-2 text-right whitespace-nowrap">
                  {t.bulkColNetProfit}
                </th>
                <th className="py-3 px-2 text-right whitespace-nowrap">
                  {t.bulkColMargin}
                </th>
                <th
                  className="py-3 px-2 text-right whitespace-nowrap"
                  title={t.breakEvenRoasLabel}
                >
                  {t.bulkColBeRoas}
                </th>
                <th className="py-3 px-2 text-right whitespace-nowrap">
                  {t.bulkColMoProfit}
                </th>
                <th className="py-3 pl-2 pr-4 text-right w-[44px]" />
              </tr>
            </thead>
            <tbody>
              {computed.map((row, idx) => (
                <tr key={row.id} className={idx > 0 ? "apple-row-divider" : ""}>
                  <td className="py-2.5 pl-5 pr-2">
                    <input
                      type="text"
                      aria-label={t.bulkColSku}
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
                        aria-label={t.bulkColPrice}
                        value={row.salePrice}
                        onChange={(e) =>
                          updateRow(row.id, "salePrice", e.target.value)
                        }
                        className="apple-field !min-w-[76px] !min-h-[36px] !px-2 !text-[0.875rem] !rounded-[8px] tabular-nums"
                      />
                    </td>
                  ) : (
                    <td className="py-2.5 px-2">
                      <input
                        type="number"
                        min="1"
                        max="85"
                        step="1"
                        aria-label={t.bulkColTargetPct}
                        value={row.targetMarginPct}
                        onChange={(e) =>
                          updateRow(row.id, "targetMarginPct", e.target.value)
                        }
                        className="apple-field !min-w-[76px] !min-h-[36px] !px-2 !text-[0.875rem] !rounded-[8px] tabular-nums"
                      />
                    </td>
                  )}

                  <td className="py-2.5 px-2">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      aria-label={t.bulkColCost}
                      value={row.itemCost}
                      onChange={(e) =>
                        updateRow(row.id, "itemCost", e.target.value)
                      }
                      className="apple-field !min-w-[72px] !min-h-[36px] !px-2 !text-[0.875rem] !rounded-[8px] tabular-nums"
                    />
                  </td>

                  <td className="py-2.5 px-2">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      aria-label={t.bulkColBuyerShip}
                      disabled={shippingMode === "free_shipping"}
                      value={
                        shippingMode === "free_shipping" ? 0 : row.buyerShipping
                      }
                      onChange={(e) =>
                        updateRow(row.id, "buyerShipping", e.target.value)
                      }
                      className="apple-field !min-w-[72px] !min-h-[36px] !px-2 !text-[0.875rem] !rounded-[8px] tabular-nums"
                    />
                  </td>

                  <td className="py-2.5 px-2">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      aria-label={t.bulkColSellerShip}
                      value={row.sellerShippingCost}
                      onChange={(e) =>
                        updateRow(row.id, "sellerShippingCost", e.target.value)
                      }
                      className="apple-field !min-w-[72px] !min-h-[36px] !px-2 !text-[0.875rem] !rounded-[8px] tabular-nums"
                    />
                  </td>

                  <td className="py-2.5 px-2">
                    <input
                      type="number"
                      min="0"
                      step="1"
                      aria-label={t.bulkColQtyMo}
                      value={row.monthlyUnits}
                      onChange={(e) =>
                        updateRow(row.id, "monthlyUnits", e.target.value)
                      }
                      className="apple-field !min-w-[72px] !min-h-[36px] !px-2 !text-[0.875rem] !rounded-[8px] tabular-nums"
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
                      aria-label={`${t.cancelLabel}: ${row.sku}`}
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
            {t.bulkFooterPrivacy}
          </span>
          <span className="tabular-nums">
            {rows.length} / 500 {t.bulkSkuCountSuffix}
          </span>
        </div>
      </div>
    </div>
  );
}
