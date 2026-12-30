import { PlatformConfig } from "@/data/platforms";
import { CalculationResult } from "@/lib/fee-engine";
import { HealthGrade } from "@/lib/profit-intelligence";

export interface ReportCardParams {
  platform: PlatformConfig;
  result: CalculationResult;
  itemCost: number;
  sellerShipping: number;
  breakEvenPrice: number | null;
  breakEvenRoas: number | null;
  healthScore: number;
  healthGrade: HealthGrade;
  darkMode: boolean;
  labels: {
    subtitle: string;
    netProfit: string;
    margin: string;
    roi: string;
    breakEven: string;
    beRoas: string;
    totalFees: string;
    cogs: string;
    shipping: string;
    healthScore: string;
    watermark: string;
  };
}

function fmt(val: number, sym: string): string {
  const sign = val < 0 ? "-" : "";
  return `${sign}${sym}${Math.abs(val).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function exportProfitReportCardPng(params: ReportCardParams): void {
  const W = 1200;
  const H = 630;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const { platform, result, darkMode, labels } = params;
  const sym = platform.currencySymbol;

  const bg = darkMode ? "#09090b" : "#fafafa";
  const card = darkMode ? "#111114" : "#ffffff";
  const card2 = darkMode ? "#18181b" : "#f4f5f7";
  const border = darkMode ? "rgba(255,255,255,0.10)" : "rgba(15,23,42,0.09)";
  const fg = darkMode ? "#f4f4f5" : "#0f172a";
  const fg2 = darkMode ? "#a1a1aa" : "#475569";
  const green = darkMode ? "#34d399" : "#137333";
  const red = darkMode ? "#ff6961" : "#c4221a";
  const accent = darkMode ? "#60a5fa" : "#005ec4";

  // Background
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural grid
  ctx.strokeStyle = darkMode ? "rgba(255,255,255,0.03)" : "rgba(15,23,42,0.03)";
  ctx.lineWidth = 1;
  for (let x = 0; x < W; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y < H; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // Main Card
  drawRoundedRect(ctx, 44, 38, W - 88, H - 76, 26);
  ctx.fillStyle = card;
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const fontStack =
    '"IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", sans-serif';

  // Top Header Row
  drawRoundedRect(ctx, 84, 74, 52, 52, 14);
  ctx.fillStyle = darkMode ? "#ffffff" : "#111114";
  ctx.fill();
  ctx.fillStyle = darkMode ? "#09090b" : "#ffffff";
  ctx.font = `700 20px ${fontStack}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(platform.monogram, 110, 100);

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = fg;
  ctx.font = `700 30px ${fontStack}`;
  ctx.fillText(platform.name, 152, 98);

  ctx.fillStyle = fg2;
  ctx.font = `500 17px ${fontStack}`;
  ctx.fillText(
    `${labels.subtitle} · ${fmt(result.salePrice, sym)}`,
    152,
    124
  );

  // Health Grade Badge (Top Right)
  const gradeColor =
    params.healthGrade === "S" || params.healthGrade === "A"
      ? green
      : params.healthGrade === "B"
      ? accent
      : params.healthGrade === "C"
      ? "#d97706"
      : red;

  drawRoundedRect(ctx, W - 280, 74, 196, 56, 16);
  ctx.fillStyle = card2;
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.stroke();

  ctx.fillStyle = fg2;
  ctx.font = `600 13px ${fontStack}`;
  ctx.fillText(labels.healthScore.toUpperCase(), W - 262, 96);

  ctx.fillStyle = gradeColor;
  ctx.font = `700 24px ${fontStack}`;
  ctx.fillText(`${params.healthGrade} · ${params.healthScore}/100`, W - 262, 121);

  // Hero Net Profit Display
  ctx.fillStyle = fg2;
  ctx.font = `600 16px ${fontStack}`;
  ctx.fillText(labels.netProfit.toUpperCase(), 84, 188);

  ctx.fillStyle = result.netProfit >= 0 ? green : red;
  ctx.font = `700 72px ${fontStack}`;
  ctx.fillText(fmt(result.netProfit, sym), 84, 260);

  // 4 Key Metric Pills
  const pills = [
    { label: labels.margin, val: `${result.profitMarginPct.toFixed(1)}%` },
    {
      label: labels.roi,
      val: result.roiPct !== null ? `${result.roiPct.toFixed(0)}%` : "—",
    },
    {
      label: labels.breakEven,
      val: params.breakEvenPrice !== null ? fmt(params.breakEvenPrice, sym) : "—",
    },
    {
      label: labels.beRoas,
      val:
        params.breakEvenRoas !== null
          ? `${params.breakEvenRoas.toFixed(2)}×`
          : "—",
    },
  ];

  const pillW = 242;
  const pillGap = 20;
  pills.forEach((pill, i) => {
    const px = 84 + i * (pillW + pillGap);
    drawRoundedRect(ctx, px, 294, pillW, 84, 16);
    ctx.fillStyle = card2;
    ctx.fill();
    ctx.strokeStyle = border;
    ctx.stroke();

    ctx.fillStyle = fg2;
    ctx.font = `600 14px ${fontStack}`;
    ctx.fillText(pill.label, px + 20, 324);

    ctx.fillStyle = fg;
    ctx.font = `700 26px ${fontStack}`;
    ctx.fillText(pill.val, px + 20, 360);
  });

  // Revenue Split Bar
  const barX = 84;
  const barY = 416;
  const barW = W - 168;
  const barH = 22;
  const denom = Math.max(result.grossRevenueToSeller, 0.01);
  const segs = [
    { label: labels.cogs, amount: params.itemCost, color: "#007aff" },
    { label: labels.shipping, amount: params.sellerShipping, color: "#f59e0b" },
    { label: labels.totalFees, amount: result.totalFees, color: "#ef4444" },
    {
      label: labels.netProfit,
      amount: Math.max(0, result.netProfit),
      color: "#22c55e",
    },
  ];

  ctx.save();
  drawRoundedRect(ctx, barX, barY, barW, barH, 11);
  ctx.clip();
  ctx.fillStyle = card2;
  ctx.fillRect(barX, barY, barW, barH);
  let curX = barX;
  for (const s of segs) {
    const w = Math.max(0, (s.amount / denom) * barW);
    if (w > 0) {
      ctx.fillStyle = s.color;
      ctx.fillRect(curX, barY, w, barH);
      curX += w;
    }
  }
  ctx.restore();

  // Legend below bar
  segs.forEach((s, idx) => {
    const lx = 84 + idx * 260;
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.arc(lx + 7, 468, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = fg2;
    ctx.font = `500 16px ${fontStack}`;
    ctx.fillText(`${s.label}:`, lx + 20, 474);

    ctx.fillStyle = fg;
    ctx.font = `700 16px ${fontStack}`;
    ctx.fillText(fmt(s.amount, sym), lx + 20, 498);
  });

  // Bottom Watermark Strip
  ctx.strokeStyle = border;
  ctx.beginPath();
  ctx.moveTo(84, 532);
  ctx.lineTo(W - 84, 532);
  ctx.stroke();

  ctx.fillStyle = fg2;
  ctx.font = `500 15px ${fontStack}`;
  ctx.fillText(labels.watermark, 84, 566);

  ctx.textAlign = "right";
  ctx.fillStyle = accent;
  ctx.font = `700 16px ${fontStack}`;
  ctx.fillText("tallypayout.com", W - 84, 566);

  // Trigger Download
  const url = canvas.toDataURL("image/png");
  const a = document.createElement("a");
  a.href = url;
  a.download = `tallypayout-${platform.id}-profit-card.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
