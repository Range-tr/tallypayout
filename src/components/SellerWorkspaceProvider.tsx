"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { PlatformId, PLATFORMS } from "@/data/platforms";
import { ShippingMode } from "@/lib/fee-engine";

export interface StoreDefaults {
  shopName: string;
  pinnedPlatforms: PlatformId[];
  packagingCostUsd: number;
  defaultShipUsd: number;
  defaultReturnRatePct: number;
  targetMarginFloorPct: number;
  fxUsdToCny: number;
  fxGbpToCny: number;
  autoApplyDefaults: boolean;
  customized: boolean;
}

export type VaultSkuStatus = "ready" | "optimizing" | "pass";

export interface SavedVaultSku {
  id: string;
  title: string;
  platformId: PlatformId;
  salePrice: number;
  itemCost: number;
  sellerShipping: number;
  buyerShipping: number;
  shippingMode: ShippingMode;
  totalFees: number;
  netProfit: number;
  netProfitCny: number;
  marginPct: number;
  currencySymbol: "$" | "£";
  status: VaultSkuStatus;
  savedAt: string;
}

export type WorkspaceDrawer = "none" | "defaults" | "vault" | "wish";

const STORAGE_DEFAULTS_KEY = "tallypayout_store_defaults_v1";
const STORAGE_VAULT_KEY = "tallypayout_sku_vault_v1";
const STORAGE_WISH_VOTES_KEY = "tallypayout_wish_votes_v1";

export const INITIAL_STORE_DEFAULTS: StoreDefaults = {
  shopName: "",
  pinnedPlatforms: ["tiktok-shop", "amazon-fba", "walmart", "etsy", "shopify"],
  packagingCostUsd: 0.4,
  defaultShipUsd: 4.8,
  defaultReturnRatePct: 12,
  targetMarginFloorPct: 25,
  fxUsdToCny: 7.2,
  fxGbpToCny: 9.15,
  autoApplyDefaults: false,
  customized: false,
};

interface SellerWorkspaceContextValue {
  defaults: StoreDefaults;
  updateDefaults: (next: Partial<StoreDefaults>) => void;
  togglePinPlatform: (id: PlatformId) => void;
  isPinned: (id: PlatformId) => boolean;

  vault: SavedVaultSku[];
  addVaultSku: (
    item: Omit<SavedVaultSku, "id" | "savedAt" | "status"> & {
      status?: VaultSkuStatus;
    }
  ) => void;
  updateVaultStatus: (id: string, status: VaultSkuStatus) => void;
  removeVaultSku: (id: string) => void;
  importVaultJson: (rawJson: string) => boolean;

  wishVotes: string[];
  toggleWishVote: (candidate: string) => void;

  activeDrawer: WorkspaceDrawer;
  setActiveDrawer: (d: WorkspaceDrawer) => void;
}

const SellerWorkspaceContext = createContext<SellerWorkspaceContextValue | null>(
  null
);

export function SellerWorkspaceProvider({ children }: { children: ReactNode }) {
  const [defaults, setDefaults] = useState<StoreDefaults>(
    INITIAL_STORE_DEFAULTS
  );
  const [vault, setVault] = useState<SavedVaultSku[]>([]);
  const [wishVotes, setWishVotes] = useState<string[]>([]);
  const [activeDrawer, setActiveDrawer] = useState<WorkspaceDrawer>("none");

  useEffect(() => {
    try {
      const rawDef = window.localStorage.getItem(STORAGE_DEFAULTS_KEY);
      if (rawDef) {
        const parsed = JSON.parse(rawDef) as Partial<StoreDefaults>;
        const validPins = Array.isArray(parsed.pinnedPlatforms)
          ? parsed.pinnedPlatforms.filter((id) => id in PLATFORMS)
          : INITIAL_STORE_DEFAULTS.pinnedPlatforms;
        setDefaults({
          ...INITIAL_STORE_DEFAULTS,
          ...parsed,
          pinnedPlatforms:
            validPins.length > 0
              ? validPins
              : INITIAL_STORE_DEFAULTS.pinnedPlatforms,
        });
      }

      const rawVault = window.localStorage.getItem(STORAGE_VAULT_KEY);
      if (rawVault) {
        const parsedV = JSON.parse(rawVault);
        if (Array.isArray(parsedV)) {
          setVault(parsedV.filter((x) => x && x.platformId in PLATFORMS));
        }
      }

      const rawWishes = window.localStorage.getItem(STORAGE_WISH_VOTES_KEY);
      if (rawWishes) {
        const parsedW = JSON.parse(rawWishes);
        if (Array.isArray(parsedW)) setWishVotes(parsedW);
      }
    } catch {
      // Ignore storage access errors in restricted private windows
    }
  }, []);

  const persistDefaults = (next: StoreDefaults) => {
    setDefaults(next);
    try {
      window.localStorage.setItem(STORAGE_DEFAULTS_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const updateDefaults = useCallback((patch: Partial<StoreDefaults>) => {
    setDefaults((prev) => {
      const merged: StoreDefaults = {
        ...prev,
        ...patch,
        customized: true,
      };
      try {
        window.localStorage.setItem(
          STORAGE_DEFAULTS_KEY,
          JSON.stringify(merged)
        );
      } catch {
        // Ignore
      }
      return merged;
    });
  }, []);

  const togglePinPlatform = useCallback((id: PlatformId) => {
    setDefaults((prev) => {
      const exists = prev.pinnedPlatforms.includes(id);
      const nextPins = exists
        ? prev.pinnedPlatforms.filter((p) => p !== id)
        : [id, ...prev.pinnedPlatforms];
      const merged: StoreDefaults = {
        ...prev,
        pinnedPlatforms: nextPins,
        customized: true,
      };
      try {
        window.localStorage.setItem(
          STORAGE_DEFAULTS_KEY,
          JSON.stringify(merged)
        );
      } catch {
        // Ignore
      }
      return merged;
    });
  }, []);

  const isPinned = useCallback(
    (id: PlatformId) => defaults.pinnedPlatforms.includes(id),
    [defaults.pinnedPlatforms]
  );

  const persistVault = (next: SavedVaultSku[]) => {
    setVault(next);
    try {
      window.localStorage.setItem(STORAGE_VAULT_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const addVaultSku: SellerWorkspaceContextValue["addVaultSku"] = (item) => {
    const entry: SavedVaultSku = {
      ...item,
      id: `sku-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      status: item.status ?? (item.marginPct >= defaults.targetMarginFloorPct ? "ready" : item.marginPct > 8 ? "optimizing" : "pass"),
      savedAt: new Date().toISOString().slice(0, 10),
    };
    persistVault([entry, ...vault].slice(0, 120));
  };

  const updateVaultStatus = (id: string, status: VaultSkuStatus) => {
    persistVault(
      vault.map((v) => (v.id === id ? { ...v, status } : v))
    );
  };

  const removeVaultSku = (id: string) => {
    persistVault(vault.filter((v) => v.id !== id));
  };

  const importVaultJson = (rawJson: string): boolean => {
    try {
      const parsed = JSON.parse(rawJson);
      if (Array.isArray(parsed)) {
        const cleaned = parsed.filter(
          (x) =>
            x &&
            typeof x.platformId === "string" &&
            x.platformId in PLATFORMS &&
            typeof x.salePrice === "number"
        ) as SavedVaultSku[];
        if (cleaned.length > 0) {
          persistVault([...cleaned, ...vault].slice(0, 150));
          return true;
        }
      }
      if (parsed && parsed.defaults) {
        persistDefaults({ ...INITIAL_STORE_DEFAULTS, ...parsed.defaults });
        if (Array.isArray(parsed.vault)) {
          persistVault(parsed.vault);
        }
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const toggleWishVote = (candidate: string) => {
    const next = wishVotes.includes(candidate)
      ? wishVotes.filter((c) => c !== candidate)
      : [...wishVotes, candidate];
    setWishVotes(next);
    try {
      window.localStorage.setItem(STORAGE_WISH_VOTES_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  return (
    <SellerWorkspaceContext.Provider
      value={{
        defaults,
        updateDefaults,
        togglePinPlatform,
        isPinned,
        vault,
        addVaultSku,
        updateVaultStatus,
        removeVaultSku,
        importVaultJson,
        wishVotes,
        toggleWishVote,
        activeDrawer,
        setActiveDrawer,
      }}
    >
      {children}
    </SellerWorkspaceContext.Provider>
  );
}

export function useSellerWorkspace(): SellerWorkspaceContextValue {
  const ctx = useContext(SellerWorkspaceContext);
  if (!ctx) {
    throw new Error(
      "useSellerWorkspace must be used within SellerWorkspaceProvider"
    );
  }
  return ctx;
}
