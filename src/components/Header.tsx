"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  FileCheck2,
  FileSpreadsheet,
  FlaskConical,
  Globe,
  Menu,
  Moon,
  Scale,
  Search,
  SlidersHorizontal,
  Sparkles,
  Sun,
  TrendingUp,
  X,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { PlatformBadge } from "@/components/PlatformBadge";
import { SITE_CONFIG } from "@/config/site";
import { UK_PLATFORMS, US_PLATFORMS } from "@/data/platforms";
import { LOCALES, Locale } from "@/i18n/translations";
import { useI18n } from "@/components/LanguageProvider";
import { useTheme } from "@/components/ThemeProvider";
import { useSellerWorkspace } from "@/components/SellerWorkspaceProvider";
import { STUDIO_TRANSLATIONS } from "@/i18n/studio-translations";

export function Header() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [cmdFocused, setCmdFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  const { locale, setLocale, t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const { defaults, vault, setActiveDrawer } = useSellerWorkspace();
  const st = STUDIO_TRANSLATIONS[locale];

  const homeHref = locale === "en" ? "/" : `/${locale}/`;

  // Press "/" anywhere outside form inputs to focus the command pill
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        e.preventDefault();
        requestAnimationFrame(() => {
          inputRef.current?.focus();
        });
      } else if (e.key === "Escape") {
        setCmdFocused(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setCmdFocused(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const navLinks = [
    { href: `${homeHref}#calculators`, label: t.navUsCalc },
    { href: "/compare/", label: t.navCompare },
    { href: "/statement-audit/", label: st.navAudit },
    { href: "/bulk-calculator/", label: t.navBulk },
  ];

  const allPlatforms = useMemo(() => [...US_PLATFORMS, ...UK_PLATFORMS], []);

  const quickResults = useMemo(() => {
    const q = cmdQuery.trim().toLowerCase();
    const tools = [
      {
        href: "/statement-audit/",
        title: `${st.navAudit} (CSV)`,
        sub: st.navAuditDesc,
        icon: FileCheck2,
      },
      {
        href: "/bulk-calculator/",
        title: `${t.navBulk} · 500 SKUs`,
        sub: t.bulkPageTitle,
        icon: FileSpreadsheet,
      },
      {
        href: "/compare/",
        title: t.navCompare,
        sub: t.heatmapTitle,
        icon: Scale,
      },
      {
        href: "/profit-lab/",
        title: t.navProfitLab,
        sub: t.labPageTitle,
        icon: FlaskConical,
      },
      {
        href: "/fee-history/",
        title: t.navHistory,
        sub: "2018–2027",
        icon: TrendingUp,
      },
    ];

    if (!q) {
      return {
        platforms: allPlatforms.slice(0, 6),
        tools: tools.slice(0, 3),
      };
    }

    return {
      platforms: allPlatforms
        .filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.shortName.toLowerCase().includes(q) ||
            p.shortRateSummary.toLowerCase().includes(q) ||
            p.region.toLowerCase().includes(q)
        )
        .slice(0, 6),
      tools: tools.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.sub.toLowerCase().includes(q)
      ),
    };
  }, [allPlatforms, cmdQuery, st.navAudit, st.navAuditDesc, t]);

  const triggerAiFromCommand = (rawText: string) => {
    const text = rawText.trim();
    if (!text) return;
    setCmdFocused(false);
    if (
      typeof window !== "undefined" &&
      document.getElementById("studio-showcase")
    ) {
      window.dispatchEvent(
        new CustomEvent("tp:ai-query", { detail: { query: text } })
      );
      document
        .getElementById("studio-showcase")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      router.push(`${homeHref}?ai=${encodeURIComponent(text)}#studio-showcase`);
    }
  };

  return (
    <header className="apple-glass sticky top-0 z-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[62px] items-center justify-between gap-3 py-2">
          {/* Left: Brand + Airy Flat Links */}
          <div className="flex items-center gap-3.5 shrink-0">
            <Link
              href={homeHref}
              className="flex items-center gap-2 min-h-[40px] transition-opacity hover:opacity-80"
              style={{ color: "var(--label)" }}
            >
              <BrandMark className="h-8 w-8 shrink-0" />
              <span className="text-[1.03125rem] font-bold tracking-[-0.025em]">
                {SITE_CONFIG.name}
              </span>
            </Link>

            <nav
              aria-label="Main navigation"
              className="hidden xl:flex items-center gap-0.5"
            >
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center min-h-[34px] rounded-full px-2.5 text-[0.8125rem] font-medium whitespace-nowrap transition-colors hover:bg-[var(--fill)]"
                  style={{ color: "var(--label-2)" }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Center: Interactive "/" Command & Cycling Prompt Search Pill */}
          <div
            ref={boxRef}
            className="hidden md:block relative flex-1 min-w-[175px] max-w-[265px] 2xl:max-w-[335px] mx-1.5"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (quickResults.platforms.length === 1 && cmdQuery.length < 16) {
                  setCmdFocused(false);
                  router.push(
                    `/calculators/${quickResults.platforms[0].slug}/`
                  );
                } else {
                  triggerAiFromCommand(cmdQuery);
                }
              }}
              className="tp-command-pill relative flex items-center h-[39px] px-3.5 gap-2"
            >
              <Search
                className="h-3.5 w-3.5 shrink-0"
                style={{ color: "var(--label-3)" }}
                aria-hidden="true"
              />

              <div className="relative flex-1 h-full flex items-center min-w-0 overflow-hidden pr-1">
                <input
                  ref={inputRef}
                  type="text"
                  value={cmdQuery}
                  onFocus={() => setCmdFocused(true)}
                  onChange={(e) => {
                    setCmdQuery(e.target.value);
                    setCmdFocused(true);
                  }}
                  aria-label="Quick search calculators or ask AI Profit Copilot"
                  className="w-full h-full bg-transparent border-0 text-[0.8125rem] font-medium focus:outline-none"
                  style={{ color: "var(--label)" }}
                />

                {/* Cross-fading Animated Placeholder Rotator (hidden when focused or non-empty) */}
                {!cmdFocused && !cmdQuery && (
                  <div
                    aria-hidden="true"
                    className="tp-placeholder-rotator pointer-events-none absolute inset-0 text-[0.8125rem]"
                    style={{ color: "var(--placeholder)" }}
                  >
                    <span>{st.cmdPrompt1}</span>
                    <span>{st.cmdPrompt2}</span>
                    <span>{st.cmdPrompt3}</span>
                    <span>{st.cmdPrompt4}</span>
                  </div>
                )}
              </div>

              {cmdQuery ? (
                <button
                  type="button"
                  onClick={() => setCmdQuery("")}
                  aria-label="Clear search"
                  className="inline-flex h-5 w-5 items-center justify-center rounded-full hover:bg-[var(--fill)] cursor-pointer"
                  style={{ color: "var(--label-3)" }}
                >
                  <X className="h-3 w-3" />
                </button>
              ) : (
                <kbd
                  className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[0.6875rem] font-semibold"
                  style={{
                    background: "var(--fill-2)",
                    color: "var(--label-3)",
                    border: "1px solid var(--border)",
                  }}
                >
                  /
                </kbd>
              )}
            </form>

            {/* Instant Search & AI Command Popover */}
            {cmdFocused && (
              <div
                className="tp-panel-animate absolute left-0 min-w-[340px] sm:min-w-[400px] max-w-[92vw] top-[46px] rounded-[20px] p-2.5 z-50 shadow-xl"
                style={{
                  background: "var(--bg-cell)",
                  border: "1px solid var(--border-strong)",
                }}
              >
                {cmdQuery.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={() => triggerAiFromCommand(cmdQuery)}
                    className="w-full flex items-center justify-between gap-2 rounded-[14px] px-3 py-2.5 mb-2 text-left text-[0.8125rem] font-semibold transition-colors cursor-pointer"
                    style={{
                      background: "var(--mint-badge-bg)",
                      color: "var(--mint-badge-fg)",
                    }}
                  >
                    <span className="inline-flex items-center gap-2 min-w-0 truncate">
                      <Sparkles className="h-4 w-4 shrink-0" />
                      <span className="truncate">
                        {st.cmdAskAiPrefix} &ldquo;{cmdQuery.trim()}&rdquo;
                      </span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </button>
                )}

                {(quickResults.platforms.length > 0 ||
                  quickResults.tools.length > 0) && (
                  <div
                    className="px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.05em]"
                    style={{ color: "var(--label-3)" }}
                  >
                    {st.cmdQuickToolsLabel}
                  </div>
                )}

                <div className="mt-1 max-h-[280px] overflow-y-auto space-y-0.5">
                  {quickResults.platforms.map((plat) => (
                    <Link
                      key={plat.id}
                      href={`/calculators/${plat.slug}/`}
                      onClick={() => setCmdFocused(false)}
                      className="flex items-center justify-between gap-2 rounded-[12px] px-2.5 py-2 text-[0.8125rem] transition-colors hover:bg-[var(--bg-2)]"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <PlatformBadge platform={plat} size="sm" />
                        <span
                          className="font-semibold truncate"
                          style={{ color: "var(--label)" }}
                        >
                          {plat.shortName}
                        </span>
                        <span
                          className="text-[0.71875rem] font-mono-num truncate"
                          style={{ color: "var(--label-3)" }}
                        >
                          {plat.region === "UK" ? "UK £" : "US $"}
                        </span>
                      </span>
                      <span
                        className="text-[0.71875rem] font-mono-num shrink-0"
                        style={{ color: "var(--label-2)" }}
                      >
                        {plat.shortRateSummary.split("+")[0]}
                      </span>
                    </Link>
                  ))}

                  {quickResults.tools.map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <Link
                        key={tool.href}
                        href={tool.href}
                        onClick={() => setCmdFocused(false)}
                        className="flex items-center justify-between gap-2 rounded-[12px] px-2.5 py-2 text-[0.8125rem] transition-colors hover:bg-[var(--bg-2)]"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[8px]"
                            style={{
                              background: "var(--bg-2)",
                              color: "var(--accent-text)",
                            }}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <span
                            className="font-medium truncate"
                            style={{ color: "var(--label)" }}
                          >
                            {tool.title}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0"
                          style={{ color: "var(--label-3)" }}
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right: My Store + SKU Vault + Language + Theme + Mobile Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveDrawer("defaults")}
              className="hidden sm:inline-flex items-center gap-1.5 h-[35px] rounded-full px-3 text-[0.78125rem] font-semibold transition-colors hover:bg-[var(--fill)] cursor-pointer"
              style={{
                background: "var(--fill-2)",
                border: "1px solid var(--border)",
                color: "var(--label)",
              }}
            >
              <SlidersHorizontal
                className="h-3.5 w-3.5"
                style={{ color: "var(--accent-text)" }}
              />
              <span className="hidden lg:inline max-w-[78px] truncate">
                {defaults.shopName.trim() || st.wsDefaultsBtn}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveDrawer("vault")}
              className="inline-flex items-center gap-1.5 h-[35px] rounded-full px-3 text-[0.78125rem] font-semibold transition-transform active:scale-95 cursor-pointer"
              style={{
                background:
                  vault.length > 0
                    ? "var(--btn-primary-bg)"
                    : "var(--fill-2)",
                color:
                  vault.length > 0
                    ? "var(--btn-primary-fg)"
                    : "var(--label)",
                border: "1px solid var(--border)",
              }}
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{st.wsVaultBtn}</span>
              <span
                className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[0.6875rem] font-bold font-mono-num"
                style={{
                  background:
                    vault.length > 0
                      ? "rgba(255,255,255,0.22)"
                      : "var(--bg-cell)",
                  color:
                    vault.length > 0
                      ? "#ffffff"
                      : "var(--accent-text)",
                }}
              >
                {vault.length}
              </span>
            </button>

            <div className="relative flex items-center">
              <Globe
                className="pointer-events-none absolute left-2.5 h-3.5 w-3.5"
                style={{ color: "var(--label-2)" }}
                aria-hidden="true"
              />
              <select
                aria-label="Select display language"
                value={locale}
                onChange={(e) => setLocale(e.target.value as Locale)}
                className="h-[35px] cursor-pointer rounded-full pl-7 pr-2.5 text-[0.8125rem] font-medium leading-[33px] focus:outline-none transition-colors hover:bg-[var(--fill)]"
                style={{
                  background: "var(--fill-2)",
                  border: "1px solid var(--border)",
                  color: "var(--label)",
                }}
              >
                {LOCALES.map((loc) => (
                  <option
                    key={loc.code}
                    value={loc.code}
                    style={{
                      background: "var(--bg-cell)",
                      color: "var(--label)",
                    }}
                  >
                    {loc.nativeName}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="inline-flex h-[35px] w-[35px] items-center justify-center rounded-full transition-colors hover:bg-[var(--fill)] cursor-pointer"
              style={{
                background: "var(--fill-2)",
                border: "1px solid var(--border)",
                color: "var(--label)",
              }}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="xl:hidden inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[var(--fill-2)]"
              style={{ color: "var(--label)" }}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Sheet */}
      {open && (
        <div
          className="xl:hidden px-4 pb-4 pt-2"
          style={{
            background: "var(--bg-cell)",
            borderTop: "1px solid var(--separator)",
          }}
        >
          <div className="divide-y divide-[var(--separator)]">
            <div className="flex items-center gap-2 py-2.5">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setActiveDrawer("defaults");
                }}
                className="flex-1 apple-btn apple-btn--tinted !min-h-[38px] !text-[0.8125rem]"
              >
                {st.wsDefaultsBtn}
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setActiveDrawer("vault");
                }}
                className="flex-1 apple-btn apple-btn--prominent !min-h-[38px] !text-[0.8125rem]"
              >
                {st.wsVaultBtn} ({vault.length})
              </button>
            </div>
            {[
              ...navLinks,
              { href: `${homeHref}#uk-calculators`, label: t.navUkCalc },
              { href: "/fee-history/", label: t.navHistory },
              { href: "/profit-lab/", label: t.navProfitLab },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center min-h-[44px] py-2.5 text-[0.96875rem] font-medium"
                style={{ color: "var(--label)" }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
