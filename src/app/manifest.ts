import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.name} — Seller Fee & Profit Calculators`,
    short_name: SITE_CONFIG.name,
    description: SITE_CONFIG.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#f2f2f7",
    theme_color: "#111114",
    icons: [
      {
        src: "/tp-icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/tp-icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/tp-icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
