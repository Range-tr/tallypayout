"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  Check,
  Copy,
  Download,
  HeartHandshake,
  SlidersHorizontal,
  Sparkles,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  getPlatformById,
  PLATFORM_LIST,
  PlatformId,
} from "@/data/platforms";
import { PlatformBadge } from "@/components/PlatformBadge";
import {
  useSellerWorkspace,
  VaultSkuStatus,
} from "@/components/SellerWorkspaceProvider";
import { useI18n } from "@/components/LanguageProvider";
import { STUDIO_TRANSLATIONS } from "@/i18n/studio-translations";
import { SITE_CONFIG } from "@/config/site";

const WISHLIST_CANDIDATES = [
  "Shopee (SEA)",
  "Mercari Japan (¥)",
  "Amazon DE / EU (€)",
  "TikTok Shop SEA",
  "Target Plus (US)",
  "Back Market",
  "Square POS",
  "Lemon Squeezy",
];

export function SellerWorkspaceDrawers() {
  const { locale } = useI18n();
  const st = STUDIO_TRANSLATIONS[locale];
  const {
    defaults,
    updateDefaults,
    togglePinPlatform,
    vault,
    updateVaultStatus,
    removeVaultSku,
    importVaultJson,
    wishVotes,
    toggleWishVote,
    activeDrawer,
    setActiveDrawer,
  } = useSellerWorkspace();

  const [savedToast, setSavedToast] = useState(false);
  const [vaultFilter, setVaultFilter] = useState<"all" | VaultSkuStatus>("all");
  const [copiedBackup, setCopiedBackup] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState("");
  const [wishText, setWishText] = useState("");
  const [wishCopied, setWishCopied] = useState(false);

  const filteredVault = useMemo(() => {
    if (vaultFilter === "all") return vault;
    return vault.filter((v) => v.status === vaultFilter);
  }, [vault, vaultFilter]);

  const vaultStats = useMemo(() => {
    if (vault.length === 0) return { avgMargin: 0, readyCount: 0 };
    const avgMargin =
      vault.reduce((acc, s) => acc + s.marginPct, 0) / vault.length;
    const readyCount = vault.filter((s) => s.status === "ready").length;
    return { avgMargin, readyCount };
  }, [vault]);

  if (activeDrawer === "none") return null;

  const handleExportVaultCsv = () => {
    if (vault.length === 0) return;
    const header = [
      "SKU",
      "Platform",
      "Currency",
      "Sale Price",
      "Item Cost",
      "Shipping",
      "Platform Fees",
      "Net Profit",
      "Net Profit (CNY)",
      "Net Margin %",
      "Status",
      "Saved Date",
    ].join(",");
    const lines = vault.map((v) => {
      const plat = getPlatformById(v.platformId);
      const safeTitle = `"${v.title.replace(/"/g, '""')}"`;
      return [
        safeTitle,
        `"${plat.shortName}"`,
        v.currencySymbol,
        v.salePrice.toFixed(2),
        v.itemCost.toFixed(2),
        v.sellerShipping.toFixed(2),
        v.totalFees.toFixed(2),
        v.netProfit.toFixed(2),
        v.netProfitCny.toFixed(2),
        v.marginPct.toFixed(1),
        v.status,
        v.savedAt,
      ].join(",");
    });
    const blob = new Blob(["\uFEFF" + [header, ...lines].join("\n")], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tallypayout-sku-vault-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyBackup = async () => {
    const payload = JSON.stringify({ defaults, vault });
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedBackup(true);
      setTimeout(() => setCopiedBackup(false), 2200);
    } catch {
      // Ignore
    }
  };

  const handleWishSubmit = async () => {
    const body = [
      `TallyPayout Platform Request / Fee Feedback`,
      `Voted platforms: ${wishVotes.join(", ") || "None"}`,
      `Note: ${wishText.trim() || "—"}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(body);
      setWishCopied(true);
      setTimeout(() => setWishCopied(false), 2400);
    } catch {
      // Ignore
    }
    window.location.href = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
      "TallyPayout Platform Request / Fee Update"
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      style={{ background: "rgba(22, 19, 17, 0.42)" }}
      onClick={() => setActiveDrawer("none")}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="tp-panel-animate relative w-full max-w-lg h-full overflow-y-auto p-6 sm:p-7 flex flex-col justify-between shadow-2xl"
        style={{
          background: "var(--bg-cell)",
          borderLeft: "1px solid var(--border)",
        }}
      >
        {/* =============================================================== */}
        {/* DRAWER 1: MY STORE DEFAULTS                                     */}
        {/* =============================================================== */}
        {activeDrawer === "defaults" && (
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="tp-mint-badge">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  {st.wsDefaultsBtn}
                </span>
                <h2
                  className="mt-2.5 text-[1.375rem] font-bold tracking-[-0.02em]"
                  style={{ color: "var(--label)" }}
                >
                  {st.defaultsTitle}
                </h2>
                <p
                  className="mt-1 text-[0.84375rem] leading-relaxed"
                  style={{ color: "var(--label-2)" }}
                >
                  {st.defaultsSub}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveDrawer("none")}
                aria-label="Close drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--fill)] cursor-pointer shrink-0"
                style={{ color: "var(--label-2)" }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Shop Nickname */}
            <div>
              <label
                className="block text-[0.8125rem] font-semibold mb-1.5"
                style={{ color: "var(--label)" }}
              >
                {st.defaultsShopName}
              </label>
              <input
                type="text"
                maxLength={32}
                value={defaults.shopName}
                placeholder={st.defaultsShopPlaceholder}
                onChange={(e) => updateDefaults({ shopName: e.target.value })}
                className="apple-field !min-h-[42px]"
              />
            </div>

            {/* Pinned Platforms Picker */}
            <div>
              <div
                className="text-[0.8125rem] font-semibold mb-2"
                style={{ color: "var(--label)" }}
              >
                {st.defaultsPinnedLabel} ({defaults.pinnedPlatforms.length})
              </div>
              <div className="flex flex-wrap gap-1.5 max-h-[175px] overflow-y-auto p-2.5 rounded-[16px]" style={{ background: "var(--bg-2)" }}>
                {PLATFORM_LIST.map((plat) => {
                  const pinned = defaults.pinnedPlatforms.includes(plat.id);
                  return (
                    <button
                      key={plat.id}
                      type="button"
                      onClick={() => togglePinPlatform(plat.id)}
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.75rem] font-semibold transition-all cursor-pointer"
                      style={{
                        background: pinned
                          ? "var(--btn-primary-bg)"
                          : "var(--bg-cell)",
                        color: pinned
                          ? "var(--btn-primary-fg)"
                          : "var(--label-2)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <Star
                        className={`h-3 w-3 ${pinned ? "fill-current" : ""}`}
                      />
                      <span>
                        {plat.shortName}
                        {plat.country === "UK" ? " (£)" : ""}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Numeric Baseline Grid */}
            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label
                  className="block text-[0.75rem] font-semibold mb-1"
                  style={{ color: "var(--label-2)" }}
                >
                  {st.defaultsPackCost}
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.05}
                  value={defaults.packagingCostUsd}
                  onChange={(e) =>
                    updateDefaults({
                      packagingCostUsd: Math.max(
                        0,
                        parseFloat(e.target.value) || 0
                      ),
                    })
                  }
                  className="apple-field !min-h-[40px] font-mono-num"
                />
              </div>

              <div>
                <label
                  className="block text-[0.75rem] font-semibold mb-1"
                  style={{ color: "var(--label-2)" }}
                >
                  {st.defaultsShipCost}
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.25}
                  value={defaults.defaultShipUsd}
                  onChange={(e) =>
                    updateDefaults({
                      defaultShipUsd: Math.max(
                        0,
                        parseFloat(e.target.value) || 0
                      ),
                    })
                  }
                  className="apple-field !min-h-[40px] font-mono-num"
                />
              </div>

              <div>
                <label
                  className="block text-[0.75rem] font-semibold mb-1"
                  style={{ color: "var(--label-2)" }}
                >
                  {st.defaultsReturnPct}
                </label>
                <input
                  type="number"
                  min={0}
                  max={80}
                  step={1}
                  value={defaults.defaultReturnRatePct}
                  onChange={(e) =>
                    updateDefaults({
                      defaultReturnRatePct: Math.min(
                        80,
                        Math.max(0, parseFloat(e.target.value) || 0)
                      ),
                    })
                  }
                  className="apple-field !min-h-[40px] font-mono-num"
                />
              </div>

              <div>
                <label
                  className="block text-[0.75rem] font-semibold mb-1"
                  style={{ color: "var(--label-2)" }}
                >
                  {st.defaultsMarginFloor}
                </label>
                <input
                  type="number"
                  min={0}
                  max={90}
                  step={1}
                  value={defaults.targetMarginFloorPct}
                  onChange={(e) =>
                    updateDefaults({
                      targetMarginFloorPct: Math.min(
                        90,
                        Math.max(0, parseFloat(e.target.value) || 0)
                      ),
                    })
                  }
                  className="apple-field !min-h-[40px] font-mono-num"
                />
              </div>

              <div>
                <label
                  className="block text-[0.75rem] font-semibold mb-1"
                  style={{ color: "var(--label-2)" }}
                >
                  {st.defaultsFxUsd}
                </label>
                <input
                  type="number"
                  min={1}
                  step={0.05}
                  value={defaults.fxUsdToCny}
                  onChange={(e) =>
                    updateDefaults({
                      fxUsdToCny: Math.max(1, parseFloat(e.target.value) || 7.2),
                    })
                  }
                  className="apple-field !min-h-[40px] font-mono-num"
                />
              </div>

              <div>
                <label
                  className="block text-[0.75rem] font-semibold mb-1"
                  style={{ color: "var(--label-2)" }}
                >
                  {st.defaultsFxGbp}
                </label>
                <input
                  type="number"
                  min={1}
                  step={0.05}
                  value={defaults.fxGbpToCny}
                  onChange={(e) =>
                    updateDefaults({
                      fxGbpToCny: Math.max(
                        1,
                        parseFloat(e.target.value) || 9.15
                      ),
                    })
                  }
                  className="apple-field !min-h-[40px] font-mono-num"
                />
              </div>
            </div>

            {/* Auto-apply Toggle */}
            <label
              className="flex items-center gap-3 rounded-[16px] p-3.5 cursor-pointer"
              style={{
                background: "var(--bg-2)",
                border: "1px solid var(--border)",
              }}
            >
              <input
                type="checkbox"
                checked={defaults.autoApplyDefaults}
                onChange={(e) =>
                  updateDefaults({ autoApplyDefaults: e.target.checked })
                }
                className="h-4 w-4 accent-[var(--accent)]"
              />
              <span
                className="text-[0.8125rem] font-medium leading-snug"
                style={{ color: "var(--label)" }}
              >
                {st.defaultsAutoApply}
              </span>
            </label>

            <button
              type="button"
              onClick={() => {
                updateDefaults({ customized: true });
                setSavedToast(true);
                setTimeout(() => {
                  setSavedToast(false);
                  setActiveDrawer("none");
                }, 900);
              }}
              className="apple-btn apple-btn--prominent w-full"
            >
              {savedToast ? (
                <>
                  <Check className="h-4 w-4" />
                  {st.defaultsSavedToast}
                </>
              ) : (
                st.defaultsSaveBtn
              )}
            </button>
          </div>
        )}

        {/* =============================================================== */}
        {/* DRAWER 2: MY SKU PROFIT VAULT                                   */}
        {/* =============================================================== */}
        {activeDrawer === "vault" && (
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="tp-mint-badge">
                  <Bookmark className="h-3.5 w-3.5" />
                  {st.wsVaultBtn} ({vault.length})
                </span>
                <h2
                  className="mt-2.5 text-[1.375rem] font-bold tracking-[-0.02em]"
                  style={{ color: "var(--label)" }}
                >
                  {st.vaultTitle}
                </h2>
                <p
                  className="mt-1 text-[0.84375rem] leading-relaxed"
                  style={{ color: "var(--label-2)" }}
                >
                  {st.vaultSub}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveDrawer("none")}
                aria-label="Close drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--fill)] cursor-pointer shrink-0"
                style={{ color: "var(--label-2)" }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Warm Teal-Mist Multi-Metric Overview Banner */}
            {vault.length > 0 && (
              <div className="tp-warm-mist-banner rounded-[20px] p-4 grid grid-cols-3 gap-3 text-center">
                <div>
                  <div
                    className="text-[1.375rem] font-bold font-mono-num"
                    style={{ color: "var(--label)" }}
                  >
                    {vault.length}
                  </div>
                  <div
                    className="text-[0.71875rem] font-medium"
                    style={{ color: "var(--label-2)" }}
                  >
                    {st.vaultCountLabel}
                  </div>
                </div>
                <div>
                  <div
                    className="text-[1.375rem] font-bold font-mono-num"
                    style={{ color: "var(--green-text)" }}
                  >
                    {vaultStats.avgMargin.toFixed(1)}%
                  </div>
                  <div
                    className="text-[0.71875rem] font-medium"
                    style={{ color: "var(--label-2)" }}
                  >
                    {st.vaultAvgMarginLabel}
                  </div>
                </div>
                <div>
                  <div
                    className="text-[1.375rem] font-bold font-mono-num"
                    style={{ color: "var(--accent-text)" }}
                  >
                    {vaultStats.readyCount}
                  </div>
                  <div
                    className="text-[0.71875rem] font-medium"
                    style={{ color: "var(--label-2)" }}
                  >
                    {st.vaultStatusReady}
                  </div>
                </div>
              </div>
            )}

            {/* Filter & Backup Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {(
                  [
                    { id: "all", label: `${st.vaultFilterAll} (${vault.length})` },
                    { id: "ready", label: `🟢 ${st.vaultStatusReady}` },
                    { id: "optimizing", label: `🟡 ${st.vaultStatusOpt}` },
                    { id: "pass", label: `🔴 ${st.vaultStatusPass}` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setVaultFilter(tab.id)}
                    className="rounded-full px-3 py-1 text-[0.75rem] font-semibold cursor-pointer"
                    style={{
                      background:
                        vaultFilter === tab.id
                          ? "var(--btn-primary-bg)"
                          : "var(--bg-2)",
                      color:
                        vaultFilter === tab.id
                          ? "var(--btn-primary-fg)"
                          : "var(--label-2)",
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                {vault.length > 0 && (
                  <>
                    <button
                      type="button"
                      onClick={handleExportVaultCsv}
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.71875rem] font-semibold cursor-pointer"
                      style={{
                        background: "var(--bg-2)",
                        color: "var(--label)",
                      }}
                    >
                      <Download className="h-3 w-3" />
                      {st.vaultExportCsv}
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyBackup}
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.71875rem] font-semibold cursor-pointer"
                      style={{
                        background: "var(--bg-2)",
                        color: "var(--label)",
                      }}
                    >
                      {copiedBackup ? (
                        <Check className="h-3 w-3" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      {st.vaultCopyBackup}
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setImportOpen((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.71875rem] font-semibold cursor-pointer"
                  style={{
                    background: "var(--bg-2)",
                    color: "var(--accent-text)",
                  }}
                >
                  <Upload className="h-3 w-3" />
                  {st.vaultImportBackup}
                </button>
              </div>
            </div>

            {importOpen && (
              <div
                className="rounded-[16px] p-3 space-y-2"
                style={{
                  background: "var(--bg-2)",
                  border: "1px solid var(--border)",
                }}
              >
                <textarea
                  rows={2}
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  placeholder='{"defaults":...,"vault":[...]}'
                  className="apple-field !py-2 !text-[0.75rem] font-mono-num"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (importVaultJson(importText)) {
                      setImportText("");
                      setImportOpen(false);
                    }
                  }}
                  className="apple-btn apple-btn--prominent !min-h-[34px] !text-[0.75rem]"
                >
                  {st.vaultImportBackup}
                </button>
              </div>
            )}

            {/* Saved SKU List */}
            {filteredVault.length === 0 ? (
              <div
                className="rounded-[20px] p-8 text-center text-[0.875rem] leading-relaxed"
                style={{
                  background: "var(--bg-2)",
                  color: "var(--label-2)",
                }}
              >
                {st.vaultEmpty}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredVault.map((item) => {
                  const plat = getPlatformById(item.platformId);
                  const qs = new URLSearchParams({
                    p: item.salePrice.toFixed(2),
                    c: item.itemCost.toFixed(2),
                    ss: item.sellerShipping.toFixed(2),
                    bs: item.buyerShipping.toFixed(2),
                    sm: item.shippingMode,
                  });
                  return (
                    <div
                      key={item.id}
                      className="rounded-[20px] p-4 space-y-3"
                      style={{
                        background: "var(--bg-2)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <PlatformBadge platform={plat} size="sm" />
                          <div className="min-w-0">
                            <div
                              className="text-[0.9375rem] font-bold truncate"
                              style={{ color: "var(--label)" }}
                            >
                              {item.title}
                            </div>
                            <div
                              className="text-[0.75rem] font-mono-num"
                              style={{ color: "var(--label-2)" }}
                            >
                              {plat.shortName} · {item.currencySymbol}
                              {item.salePrice.toFixed(2)} · {item.savedAt}
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0 font-mono-num">
                          <div
                            className="text-[1.0625rem] font-bold"
                            style={{
                              color:
                                item.netProfit >= 0
                                  ? "var(--green-text)"
                                  : "var(--red-text)",
                            }}
                          >
                            {item.netProfit >= 0 ? "+" : "-"}
                            {item.currencySymbol}
                            {Math.abs(item.netProfit).toFixed(2)}
                          </div>
                          <div
                            className="text-[0.71875rem]"
                            style={{ color: "var(--label-2)" }}
                          >
                            ≈ ¥{item.netProfitCny.toFixed(1)} ·{" "}
                            {item.marginPct.toFixed(1)}%
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 apple-row-divider">
                        <select
                          aria-label="SKU status"
                          value={item.status}
                          onChange={(e) =>
                            updateVaultStatus(
                              item.id,
                              e.target.value as VaultSkuStatus
                            )
                          }
                          className="rounded-full px-2.5 py-1 text-[0.75rem] font-semibold cursor-pointer"
                          style={{
                            background: "var(--bg-cell)",
                            color: "var(--label)",
                            border: "1px solid var(--border)",
                          }}
                        >
                          <option value="ready">
                            🟢 {st.vaultStatusReady}
                          </option>
                          <option value="optimizing">
                            🟡 {st.vaultStatusOpt}
                          </option>
                          <option value="pass">🔴 {st.vaultStatusPass}</option>
                        </select>

                        <div className="flex items-center gap-2">
                          <Link
                            href={`/calculators/${plat.slug}/?${qs.toString()}`}
                            onClick={() => setActiveDrawer("none")}
                            className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[0.75rem] font-semibold"
                            style={{
                              background: "var(--bg-cell)",
                              color: "var(--accent-text)",
                              border: "1px solid var(--border)",
                            }}
                          >
                            {st.vaultOpenCalc}
                            <ArrowUpRight className="h-3 w-3" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeVaultSku(item.id)}
                            aria-label="Delete saved SKU"
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-[var(--fill)] cursor-pointer"
                            style={{ color: "var(--label-3)" }}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* =============================================================== */}
        {/* DRAWER 3: 2027 POLICY PULSE & PLATFORM WISHLIST                 */}
        {/* =============================================================== */}
        {activeDrawer === "wish" && (
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="tp-mint-badge">
                  <Sparkles className="h-3.5 w-3.5" />
                  2027.01 Verified
                </span>
                <h2
                  className="mt-2.5 text-[1.375rem] font-bold tracking-[-0.02em]"
                  style={{ color: "var(--label)" }}
                >
                  {st.wishTitle}
                </h2>
                <p
                  className="mt-1 text-[0.84375rem] leading-relaxed"
                  style={{ color: "var(--label-2)" }}
                >
                  {st.wishSub}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveDrawer("none")}
                aria-label="Close drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--fill)] cursor-pointer shrink-0"
                style={{ color: "var(--label-2)" }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="tp-warm-mist-banner rounded-[18px] p-4 text-[0.8125rem] leading-relaxed flex items-start gap-2.5">
              <HeartHandshake
                className="h-5 w-5 shrink-0 mt-0.5"
                style={{ color: "var(--accent-text)" }}
              />
              <span style={{ color: "var(--label)" }}>{st.wishPulseNote}</span>
            </div>

            <div>
              <div
                className="text-[0.8125rem] font-semibold mb-2.5"
                style={{ color: "var(--label)" }}
              >
                {st.wishVoteLabel}
              </div>
              <div className="flex flex-wrap gap-2">
                {WISHLIST_CANDIDATES.map((cand) => {
                  const voted = wishVotes.includes(cand);
                  return (
                    <button
                      key={cand}
                      type="button"
                      onClick={() => toggleWishVote(cand)}
                      className="rounded-full px-3.5 py-1.5 text-[0.8125rem] font-semibold transition-all cursor-pointer"
                      style={{
                        background: voted
                          ? "var(--btn-primary-bg)"
                          : "var(--bg-2)",
                        color: voted
                          ? "var(--btn-primary-fg)"
                          : "var(--label)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {voted ? "✓ " : "+ "}
                      {cand}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <textarea
                rows={3}
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                placeholder={st.wishCustomPlaceholder}
                className="apple-field !py-3 !text-[0.875rem]"
              />
            </div>

            <button
              type="button"
              onClick={handleWishSubmit}
              className="apple-btn apple-btn--prominent w-full"
            >
              {wishCopied ? (
                <>
                  <Check className="h-4 w-4" />
                  {st.wishCopiedToast}
                </>
              ) : (
                st.wishSubmitBtn
              )}
            </button>
          </div>
        )}

        {/* Drawer Footer */}
        <div
          className="mt-8 pt-4 apple-row-divider flex items-center justify-between text-[0.75rem]"
          style={{ color: "var(--label-3)" }}
        >
          <span>{st.wsLocalFooter}</span>
          {activeDrawer !== "wish" && (
            <button
              type="button"
              onClick={() => setActiveDrawer("wish")}
              className="font-semibold hover:underline cursor-pointer"
              style={{ color: "var(--accent-text)" }}
            >
              {st.wsPulseBtn}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
