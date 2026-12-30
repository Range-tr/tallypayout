"use client";

import Link from "next/link";
import { useState } from "react";
import { Calculator, Globe, Menu, Moon, Sun, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { LOCALES, Locale } from "@/i18n/translations";
import { useI18n } from "@/components/LanguageProvider";
import { useTheme } from "@/components/ThemeProvider";

export function Header() {
  const [open, setOpen] = useState(false);
  const { locale, setLocale, t } = useI18n();
  const { theme, toggleTheme } = useTheme();

  const homeHref = locale === "en" ? "/" : `/${locale}/`;

  const navLinks = [
    { href: `${homeHref}#calculators`, label: t.navUsCalc },
    { href: `${homeHref}#uk-calculators`, label: t.navUkCalc },
    { href: "/compare/", label: t.navCompare },
    { href: "/bulk-calculator/", label: t.navBulk },
    { href: "/profit-lab/", label: t.navProfitLab },
    { href: "/fee-history/", label: t.navHistory },
  ];

  return (
    <header className="apple-glass sticky top-0 z-40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[60px] items-center justify-between gap-3 py-2">
          {/* Brand Wordmark */}
          <Link
            href={homeHref}
            className="flex items-center gap-2.5 min-h-[40px] pr-2 transition-opacity hover:opacity-80"
            style={{ color: "var(--label)" }}
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-[10px]"
              style={{
                background: "var(--btn-primary-bg)",
                color: "var(--btn-primary-fg)",
              }}
            >
              <Calculator className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-[1.0625rem] font-bold tracking-[-0.02em]">
              {SITE_CONFIG.name}
            </span>
          </Link>

          {/* Centered Utility Pill Navigation (Surbee-inspired) */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-0.5 rounded-full px-1.5 py-1"
            style={{
              background: "var(--fill-2)",
              border: "1px solid var(--border)",
            }}
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center min-h-[34px] rounded-full px-3.5 text-[0.84375rem] font-medium transition-colors hover:bg-[var(--bg-cell)]"
                style={{ color: "var(--label)" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Trailing Utility Controls: Language + Light/Dark Switch + Mobile Menu */}
          <div className="flex items-center gap-2">
            {/* 5-Language Switcher */}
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
                className="h-[36px] cursor-pointer rounded-full pl-7 pr-3 text-[0.8125rem] font-medium leading-[34px] focus:outline-none"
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

            {/* Light / Dark Mode Switch */}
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[var(--fill)] cursor-pointer"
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
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[var(--fill-2)]"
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
          className="lg:hidden px-4 pb-4 pt-2"
          style={{
            background: "var(--bg-cell)",
            borderTop: "1px solid var(--separator)",
          }}
        >
          <div className="divide-y divide-[var(--separator)]">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center min-h-[44px] py-2.5 text-[1rem] font-medium"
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
