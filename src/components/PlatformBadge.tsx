import {
  BadgeCheck,
  Gavel,
  Package,
  Palette,
  Radio,
  Repeat2,
  Shirt,
  ShoppingBag,
  Store,
  Tag,
  Video,
  type LucideIcon,
} from "lucide-react";
import { PlatformConfig, PlatformId } from "@/data/platforms";

interface BadgeVisual {
  icon: LucideIcon;
  gradient: string;
  shadow: string;
}

const PLATFORM_VISUALS: Record<PlatformId, BadgeVisual> = {
  "tiktok-shop": {
    icon: Video,
    gradient: "linear-gradient(135deg, #18181b 0%, #3f3f46 100%)",
    shadow: "rgba(24, 24, 27, 0.22)",
  },
  "tiktok-shop-uk": {
    icon: Video,
    gradient: "linear-gradient(135deg, #1e293b 0%, #475569 100%)",
    shadow: "rgba(30, 41, 59, 0.22)",
  },
  etsy: {
    icon: Palette,
    gradient: "linear-gradient(135deg, #ea580c 0%, #f97316 100%)",
    shadow: "rgba(234, 88, 12, 0.26)",
  },
  "etsy-uk": {
    icon: Palette,
    gradient: "linear-gradient(135deg, #c2410c 0%, #ea580c 100%)",
    shadow: "rgba(194, 65, 12, 0.26)",
  },
  "amazon-fba": {
    icon: Package,
    gradient: "linear-gradient(135deg, #d97706 0%, #f59e0b 100%)",
    shadow: "rgba(217, 119, 6, 0.26)",
  },
  whatnot: {
    icon: Radio,
    gradient: "linear-gradient(135deg, #ca8a04 0%, #eab308 100%)",
    shadow: "rgba(202, 138, 4, 0.26)",
  },
  depop: {
    icon: Shirt,
    gradient: "linear-gradient(135deg, #dc2626 0%, #ef4444 100%)",
    shadow: "rgba(220, 38, 38, 0.26)",
  },
  "depop-uk": {
    icon: Shirt,
    gradient: "linear-gradient(135deg, #b91c1c 0%, #dc2626 100%)",
    shadow: "rgba(185, 28, 28, 0.26)",
  },
  ebay: {
    icon: Gavel,
    gradient: "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)",
    shadow: "rgba(37, 99, 235, 0.26)",
  },
  "ebay-uk": {
    icon: Gavel,
    gradient: "linear-gradient(135deg, #1e40af 0%, #2563eb 100%)",
    shadow: "rgba(30, 64, 175, 0.26)",
  },
  poshmark: {
    icon: ShoppingBag,
    gradient: "linear-gradient(135deg, #9f1239 0%, #e11d48 100%)",
    shadow: "rgba(190, 18, 60, 0.26)",
  },
  mercari: {
    icon: Tag,
    gradient: "linear-gradient(135deg, #4338ca 0%, #6366f1 100%)",
    shadow: "rgba(79, 70, 229, 0.26)",
  },
  stockx: {
    icon: BadgeCheck,
    gradient: "linear-gradient(135deg, #065f46 0%, #10b981 100%)",
    shadow: "rgba(6, 95, 70, 0.26)",
  },
  shopify: {
    icon: Store,
    gradient: "linear-gradient(135deg, #047857 0%, #22c55e 100%)",
    shadow: "rgba(5, 150, 105, 0.26)",
  },
  "vinted-uk": {
    icon: Repeat2,
    gradient: "linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)",
    shadow: "rgba(13, 148, 136, 0.26)",
  },
};

export function PlatformBadge({
  platform,
  size = "md",
}: {
  platform: PlatformConfig;
  size?: "sm" | "md" | "lg";
}) {
  const visual = PLATFORM_VISUALS[platform.id];
  const Icon = visual.icon;
  const isUk = platform.country === "UK";

  const boxClass =
    size === "sm"
      ? "w-8 h-8 rounded-[9px]"
      : size === "lg"
      ? "w-12 h-12 rounded-[14px]"
      : "w-10 h-10 rounded-[11px]";

  const iconClass =
    size === "sm"
      ? "w-4 h-4"
      : size === "lg"
      ? "w-6 h-6"
      : "w-[18px] h-[18px]";

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center text-white shrink-0 ${boxClass}`}
      style={{
        background: visual.gradient,
        boxShadow: `inset 0 1px 0 rgba(255, 255, 255, 0.26), 0 3px 10px -2px ${visual.shadow}`,
      }}
    >
      <Icon className={iconClass} strokeWidth={2.1} />
      {isUk && size !== "sm" && (
        <span
          className="absolute -bottom-1 -right-1 flex h-[16px] min-w-[16px] items-center justify-center rounded-full px-1 text-[9px] font-bold leading-none"
          style={{
            background: "var(--bg-cell)",
            color: "var(--label)",
            border: "1px solid var(--border-strong)",
          }}
        >
          £
        </span>
      )}
    </span>
  );
}
