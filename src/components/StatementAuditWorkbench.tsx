"use client";

import { useMemo, useRef, useState } from "react";
import {
  AlertOctagon,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";
import {
  auditSettlementCsv,
  DEMO_STATEMENT_CSV,
} from "@/lib/real-world-profit";
import { useI18n } from "@/components/LanguageProvider";
import { STUDIO_TRANSLATIONS } from "@/i18n/studio-translations";

function fmt(val: number): string {
  const sign = val < 0 ? "-" : "";
  return `${sign}$${Math.abs(val).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function StatementAuditWorkbench() {
  const { locale } = useI18n();
  const st = STUDIO_TRANSLATIONS[locale];
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [csvText, setCsvText] = useState<string>(DEMO_STATEMENT_CSV);
  const [defaultCogsPct, setDefaultCogsPct] = useState<number>(30);
  const [fileName, setFileName] = useState<string>("demo-settlement-2027.csv");

  const summary = useMemo(
    () => auditSettlementCsv(csvText, defaultCogsPct),
    [csvText, defaultCogsPct]
  );

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCsvText(reader.result);
      }
    };
    reader.readAsText(file);
  };

  const handleExport = () => {
    if (summary.rows.length === 0) return;
    const header =
      "Order ID,SKU,Gross Sale,Platform Fees,Ad Spend,Shipping Cost,Refund,Est COGS,True Net Profit,Net Margin %,Status";
    const lines = summary.rows.map((r) =>
      [
        `"${r.orderId.replace(/"/g, '""')}"`,
        `"${r.sku.replace(/"/g, '""')}"`,
        r.grossSale.toFixed(2),
        r.platformFees.toFixed(2),
        r.adSpend.toFixed(2),
        r.shippingCost.toFixed(2),
        r.refundLoss.toFixed(2),
        r.estimatedCogs.toFixed(2),
        r.netProfit.toFixed(2),
        r.marginPct.toFixed(1),
        r.isLoss ? "LOSS" : "PROFIT",
      ].join(",")
    );
    const blob = new Blob([[header, ...lines].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tallypayout-audited-${fileName}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const losingRatioPct =
    summary.totalOrders > 0
      ? (summary.losingOrders / summary.totalOrders) * 100
      : 0;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <header className="space-y-3">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.75rem] font-bold uppercase tracking-[0.06em]"
          style={{
            background: "var(--green-tint)",
            color: "var(--green-text)",
          }}
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          {st.auditBadge}
        </span>
        <h1
          className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.03em] leading-[1.1]"
          style={{ color: "var(--label)" }}
        >
          {st.auditTitle}
        </h1>
        <p
          className="max-w-3xl text-[1rem] leading-relaxed"
          style={{ color: "var(--label-2)" }}
        >
          {st.auditSubtitle}
        </p>
      </header>

      {/* Dropzone & Controls Card */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className="apple-card p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <input
              ref={fileRef}
              type="file"
              accept=".csv,text/csv"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="apple-btn apple-btn--prominent !min-h-[40px]"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              {st.auditUploadBtn}
            </button>
            <button
              type="button"
              onClick={() => {
                setFileName("demo-settlement-2027.csv");
                setCsvText(DEMO_STATEMENT_CSV);
              }}
              className="apple-btn apple-btn--tinted !min-h-[40px]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {st.auditDemoBtn}
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="apple-btn apple-btn--tinted !min-h-[40px]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {st.auditExportBtn}
            </button>
          </div>

          <div className="flex items-center gap-2 text-[0.8125rem]">
            <label
              htmlFor="audit-cogs-pct"
              className="font-medium"
              style={{ color: "var(--label-2)" }}
            >
              {st.auditDefaultCogsLabel}:
            </label>
            <input
              id="audit-cogs-pct"
              type="number"
              min={0}
              max={90}
              step={1}
              value={defaultCogsPct}
              onChange={(e) =>
                setDefaultCogsPct(Math.max(0, parseFloat(e.target.value) || 0))
              }
              className="apple-field !w-20 !min-h-[36px] text-center font-mono-num"
            />
            <span className="font-mono-num">%</span>
          </div>
        </div>

        <div
          className="rounded-[12px] border border-dashed px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[0.8125rem]"
          style={{
            borderColor: "var(--border-strong)",
            background: "var(--bg-2)",
            color: "var(--label-2)",
          }}
        >
          <span className="inline-flex items-center gap-2">
            <FileSpreadsheet
              className="h-4 w-4 shrink-0"
              style={{ color: "var(--accent-text)" }}
              aria-hidden="true"
            />
            {st.auditDropHint} (
            <strong style={{ color: "var(--label)" }}>{fileName}</strong>)
          </span>
          <span style={{ color: "var(--green-text)" }}>
            {st.auditPrivacyNote}
          </span>
        </div>
      </div>

      {/* 4 Forensic KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="apple-card p-5">
          <span
            className="text-[0.78125rem] font-semibold"
            style={{ color: "var(--label-2)" }}
          >
            {st.auditKpiGross}
          </span>
          <div
            className="mt-1.5 text-[1.75rem] font-bold font-mono-num"
            style={{ color: "var(--label)" }}
          >
            {fmt(summary.totalGross)}
          </div>
          <p
            className="mt-1 text-[0.75rem] font-mono-num"
            style={{ color: "var(--label-2)" }}
          >
            {summary.totalOrders} orders · {summary.refundedOrders} refunds
          </p>
        </div>

        <div className="apple-card p-5">
          <span
            className="text-[0.78125rem] font-semibold"
            style={{ color: "var(--label-2)" }}
          >
            {st.auditKpiBleed}
          </span>
          <div
            className="mt-1.5 text-[1.75rem] font-bold font-mono-num"
            style={{ color: "var(--red-text)" }}
          >
            -
            {fmt(
              summary.totalPlatformFees +
                summary.totalAdSpend +
                summary.totalRefundBleed
            )}
          </div>
          <p
            className="mt-1 text-[0.75rem] font-mono-num"
            style={{ color: "var(--label-2)" }}
          >
            {summary.hiddenDragPct.toFixed(1)}% of gross sales
          </p>
        </div>

        <div className="apple-card p-5">
          <span
            className="text-[0.78125rem] font-semibold"
            style={{ color: "var(--label-2)" }}
          >
            {st.auditKpiLosingOrders}
          </span>
          <div
            className="mt-1.5 text-[1.75rem] font-bold font-mono-num"
            style={{
              color:
                summary.losingOrders > 0
                  ? "var(--red-text)"
                  : "var(--green-text)",
            }}
          >
            {summary.losingOrders} / {summary.totalOrders}
          </div>
          <p
            className="mt-1 text-[0.75rem] font-mono-num"
            style={{ color: "var(--label-2)" }}
          >
            {losingRatioPct.toFixed(0)}% {st.auditOfOrders}
          </p>
        </div>

        <div className="apple-card p-5">
          <span
            className="text-[0.78125rem] font-semibold"
            style={{ color: "var(--label-2)" }}
          >
            {st.auditKpiTrueNet}
          </span>
          <div
            className="mt-1.5 text-[1.75rem] font-bold font-mono-num"
            style={{
              color:
                summary.totalNetProfit >= 0
                  ? "var(--green-text)"
                  : "var(--red-text)",
            }}
          >
            {fmt(summary.totalNetProfit)}
          </div>
          <p
            className="mt-1 text-[0.75rem] font-mono-num"
            style={{ color: "var(--label-2)" }}
          >
            {summary.overallMarginPct.toFixed(1)}% net margin
          </p>
        </div>
      </div>

      {/* SKU Bleeder & Profit Matrix */}
      <section className="apple-card overflow-hidden">
        <div
          className="px-6 py-4"
          style={{
            background: "var(--bg-2)",
            borderBottom: "1px solid var(--separator)",
          }}
        >
          <h2
            className="text-[1.0625rem] font-bold"
            style={{ color: "var(--label)" }}
          >
            {st.auditSkuSectionTitle}
          </h2>
          <p
            className="mt-0.5 text-[0.8125rem]"
            style={{ color: "var(--label-2)" }}
          >
            {st.auditSkuSectionSub}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[0.84375rem]">
            <thead>
              <tr
                className="text-[0.75rem] uppercase tracking-[0.04em]"
                style={{
                  color: "var(--label-2)",
                  borderBottom: "1px solid var(--separator)",
                }}
              >
                <th className="px-5 py-3 font-semibold">{st.auditColSku}</th>
                <th className="px-3 py-3 font-semibold text-right">
                  {st.auditColOrders}
                </th>
                <th className="px-3 py-3 font-semibold text-right">
                  {st.auditColRefunds}
                </th>
                <th className="px-4 py-3 font-semibold text-right">
                  {st.auditColGross}
                </th>
                <th className="px-4 py-3 font-semibold text-right">
                  {st.auditColFeesAds}
                </th>
                <th className="px-4 py-3 font-semibold text-right">
                  {st.auditColShipRefund}
                </th>
                <th className="px-4 py-3 font-semibold text-right">
                  {st.auditColCogs}
                </th>
                <th className="px-4 py-3 font-semibold text-right">
                  {st.auditColNet}
                </th>
                <th className="px-5 py-3 font-semibold text-right">
                  {st.auditColStatus}
                </th>
              </tr>
            </thead>
            <tbody>
              {summary.skuSummaries.map((s) => (
                <tr
                  key={s.sku}
                  className="apple-row-divider"
                  style={{
                    background:
                      s.status === "bleeding" ? "var(--red-tint)" : undefined,
                  }}
                >
                  <td
                    className="px-5 py-3.5 font-semibold"
                    style={{ color: "var(--label)" }}
                  >
                    {s.sku}
                  </td>
                  <td className="px-3 py-3.5 text-right font-mono-num">
                    {s.orders}
                  </td>
                  <td className="px-3 py-3.5 text-right font-mono-num">
                    {s.refunds}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono-num">
                    {fmt(s.grossSales)}
                  </td>
                  <td
                    className="px-4 py-3.5 text-right font-mono-num"
                    style={{ color: "var(--red-text)" }}
                  >
                    -{fmt(s.feesAndAds)}
                  </td>
                  <td
                    className="px-4 py-3.5 text-right font-mono-num"
                    style={{ color: "var(--orange-text)" }}
                  >
                    -{fmt(s.shippingAndRefunds)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono-num">
                    -{fmt(s.cogs)}
                  </td>
                  <td
                    className="px-4 py-3.5 text-right font-mono-num font-bold"
                    style={{
                      color:
                        s.netProfit >= 0
                          ? "var(--green-text)"
                          : "var(--red-text)",
                    }}
                  >
                    {fmt(s.netProfit)} ({s.marginPct.toFixed(1)}%)
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    {s.status === "bleeding" ? (
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.75rem] font-bold"
                        style={{
                          background: "var(--bg-cell)",
                          color: "var(--red-text)",
                        }}
                      >
                        <AlertOctagon className="h-3.5 w-3.5" />
                        {st.auditStatusBleeding}
                      </span>
                    ) : s.status === "thin" ? (
                      <span
                        className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.75rem] font-semibold"
                        style={{
                          background: "var(--orange-tint)",
                          color: "var(--orange-text)",
                        }}
                      >
                        {st.auditStatusThin}
                      </span>
                    ) : (
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.75rem] font-semibold"
                        style={{
                          background: "var(--green-tint)",
                          color: "var(--green-text)",
                        }}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {st.auditStatusHealthy}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Order-by-Order Forensic Table */}
      <section className="apple-card overflow-hidden">
        <div
          className="px-6 py-4"
          style={{
            background: "var(--bg-2)",
            borderBottom: "1px solid var(--separator)",
          }}
        >
          <h2
            className="text-[1.0625rem] font-bold"
            style={{ color: "var(--label)" }}
          >
            {st.auditOrderSectionTitle}
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[0.8125rem]">
            <thead>
              <tr
                className="text-[0.75rem] uppercase tracking-[0.04em]"
                style={{
                  color: "var(--label-2)",
                  borderBottom: "1px solid var(--separator)",
                }}
              >
                <th className="px-5 py-3 font-semibold">{st.auditColOrderId}</th>
                <th className="px-4 py-3 font-semibold">{st.auditColSku}</th>
                <th className="px-3 py-3 font-semibold text-right">
                  {st.auditColGross}
                </th>
                <th className="px-3 py-3 font-semibold text-right">
                  {st.auditColPlatformFee}
                </th>
                <th className="px-3 py-3 font-semibold text-right">
                  {st.auditColAdFee}
                </th>
                <th className="px-3 py-3 font-semibold text-right">
                  {st.auditColShipping}
                </th>
                <th className="px-3 py-3 font-semibold text-right">
                  {st.auditColRefund}
                </th>
                <th className="px-3 py-3 font-semibold text-right">
                  {st.auditColCogs}
                </th>
                <th className="px-5 py-3 font-semibold text-right">
                  {st.auditColNet}
                </th>
              </tr>
            </thead>
            <tbody>
              {summary.rows.map((r, i) => (
                <tr
                  key={`${r.orderId}-${i}`}
                  className="apple-row-divider font-mono-num"
                  style={{
                    background: r.isLoss ? "var(--red-tint)" : undefined,
                  }}
                >
                  <td
                    className="px-5 py-3 font-semibold"
                    style={{ color: "var(--label)" }}
                  >
                    {r.orderId}
                  </td>
                  <td
                    className="px-4 py-3 font-sans font-medium"
                    style={{ color: "var(--label)" }}
                  >
                    {r.sku}
                  </td>
                  <td className="px-3 py-3 text-right">{fmt(r.grossSale)}</td>
                  <td
                    className="px-3 py-3 text-right"
                    style={{ color: "var(--red-text)" }}
                  >
                    -{fmt(r.platformFees)}
                  </td>
                  <td
                    className="px-3 py-3 text-right"
                    style={{
                      color:
                        r.adSpend > 0 ? "var(--orange-text)" : "var(--label-3)",
                    }}
                  >
                    {r.adSpend > 0 ? `-${fmt(r.adSpend)}` : "$0.00"}
                  </td>
                  <td className="px-3 py-3 text-right">
                    -{fmt(r.shippingCost)}
                  </td>
                  <td
                    className="px-3 py-3 text-right"
                    style={{
                      color:
                        r.refundLoss > 0
                          ? "var(--red-text)"
                          : "var(--label-3)",
                    }}
                  >
                    {r.refundLoss > 0 ? `-${fmt(r.refundLoss)}` : "$0.00"}
                  </td>
                  <td className="px-3 py-3 text-right">
                    -{fmt(r.estimatedCogs)}
                  </td>
                  <td
                    className="px-5 py-3 text-right font-bold"
                    style={{
                      color: r.isLoss
                        ? "var(--red-text)"
                        : "var(--green-text)",
                    }}
                  >
                    {fmt(r.netProfit)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
