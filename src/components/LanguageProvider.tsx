"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  isValidLocale,
  Locale,
  TranslationDict,
  TRANSLATIONS,
} from "@/i18n/translations";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: TranslationDict;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
  t: TRANSLATIONS.en,
});

const STORAGE_KEY = "tallypayout_locale";
const HUB_PATHS = new Set(["/", "/zh/", "/es/", "/de/", "/fr/", "/zh", "/es", "/de", "/fr"]);

function detectLocaleFromPath(pathname: string | null): Locale | null {
  if (!pathname) return null;
  const seg = pathname.split("/").filter(Boolean)[0];
  if (seg && seg !== "en" && isValidLocale(seg)) {
    return seg;
  }
  return null;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(() => {
    return detectLocaleFromPath(pathname) ?? "en";
  });

  // Sync with localized hub URL or saved preference on mount
  useEffect(() => {
    const fromPath = detectLocaleFromPath(pathname);
    if (fromPath) {
      setLocaleState(fromPath);
      try {
        window.localStorage.setItem(STORAGE_KEY, fromPath);
      } catch {
        // Ignore storage restrictions
      }
      return;
    }

    if (pathname === "/") {
      setLocaleState("en");
      return;
    }

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && isValidLocale(saved)) {
        setLocaleState(saved);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, [pathname]);

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : locale;
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      setLocaleState(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage restrictions
      }

      // If user is on any localized homepage hub, route smoothly to the matching SEO hub
      if (pathname && HUB_PATHS.has(pathname)) {
        const targetPath = next === "en" ? "/" : `/${next}/`;
        if (pathname !== targetPath) {
          router.push(targetPath);
        }
      }
    },
    [pathname, router]
  );

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: TRANSLATIONS[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useI18n(): LanguageContextValue {
  return useContext(LanguageContext);
}
