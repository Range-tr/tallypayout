import { PlatformConfig } from "@/data/platforms";

export function PlatformBadge({
  platform,
  size = "md",
}: {
  platform: PlatformConfig;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClass =
    size === "sm"
      ? "w-8 h-8 text-[11px] rounded-[9px]"
      : size === "lg"
      ? "w-12 h-12 text-sm rounded-[14px]"
      : "w-10 h-10 text-xs rounded-[11px]";

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center font-semibold tracking-tight shrink-0 ${sizeClass} ${platform.accentBg} ${platform.accentText}`}
    >
      {platform.monogram}
    </span>
  );
}
