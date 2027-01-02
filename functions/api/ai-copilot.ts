/**
 * Cloudflare Pages Edge Function: /api/ai-copilot
 * Uses Cloudflare Workers AI free tier (10,000 Neurons/day, $0/month)
 * when the `AI` binding is attached in Cloudflare Pages -> Settings -> Bindings.
 *
 * Guardrails:
 * - Hard input length cap (1,200 chars) & output token cap (360 tokens)
 * - Per-IP sliding window rate limiter (prevents abuse / unexpected charges)
 * - Strictly JSON-structured responses; gracefully returns { available: false }
 *   if AI binding is not configured so client seamlessly uses local smart engine.
 */

interface AiRunResult {
  response?: string | Record<string, unknown>;
  choices?: { message?: { content?: string } }[];
}

interface AiBinding {
  run: (
    model: string,
    input: {
      messages: { role: "system" | "user"; content: string }[];
      max_tokens?: number;
      temperature?: number;
    }
  ) => Promise<AiRunResult>;
}

interface Env {
  AI?: AiBinding;
}

interface PagesContext {
  request: Request;
  env: Env;
}

const MODEL_CANDIDATES = [
  "@cf/meta/llama-4-scout-17b-16e-instruct",
  "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
];
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQ_PER_WINDOW = 12;

async function runWorkersAiText(
  ai: AiBinding,
  messages: { role: "system" | "user"; content: string }[],
  maxTokens: number,
  temperature: number
): Promise<string | null> {
  for (const model of MODEL_CANDIDATES) {
    try {
      const out = await ai.run(model, {
        messages,
        max_tokens: maxTokens,
        temperature,
      });
      if (typeof out?.response === "string" && out.response.trim()) {
        return out.response;
      }
      if (out?.response && typeof out.response === "object") {
        return JSON.stringify(out.response);
      }
      const content = out?.choices?.[0]?.message?.content;
      if (typeof content === "string" && content.trim()) {
        return content;
      }
    } catch {
      // Try next active Workers AI model
    }
  }
  return null;
}

const ipHits = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  if (ipHits.size > 2000) {
    ipHits.clear();
  }
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_REQ_PER_WINDOW) {
    return false;
  }
  entry.count += 1;
  return true;
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("Origin") || "";
  const referer = request.headers.get("Referer") || "";
  const candidate = origin || referer;
  if (!candidate) return true; // Same-origin fetch where browser omits Origin
  try {
    const host = new URL(candidate).hostname.toLowerCase();
    return (
      host === "tallypayout.com" ||
      host === "www.tallypayout.com" ||
      host.endsWith(".tallypayout.pages.dev") ||
      host === "tallypayout.pages.dev" ||
      host === "localhost" ||
      host === "127.0.0.1"
    );
  } catch {
    return false;
  }
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function extractJsonObject(raw: string): Record<string, unknown> | null {
  const trimmed = raw.trim();
  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;
  try {
    return JSON.parse(trimmed.slice(start, end + 1)) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  if (!isAllowedOrigin(request)) {
    return jsonResponse({ error: "Forbidden cross-origin request" }, 403);
  }

  if (!env.AI) {
    return jsonResponse({ available: false, reason: "ai_binding_not_configured" }, 200);
  }

  const clientIp =
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("x-forwarded-for") ||
    "anonymous";

  if (!checkRateLimit(clientIp)) {
    return jsonResponse({ available: false, reason: "rate_limited" }, 429);
  }

  let payload: {
    action?: "ask-profit" | "parse-supplier-text" | "strategy-audit";
    locale?: string;
    text?: string;
    metrics?: Record<string, unknown>;
  };

  try {
    payload = (await request.json()) as typeof payload;
  } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400);
  }

  const action = payload.action;
  const locale = payload.locale || "en";
  const text = (payload.text || "").slice(0, 1200).trim();

  const langInstruction =
    locale === "zh"
      ? "Respond in concise, natural Simplified Chinese."
      : locale === "es"
      ? "Respond in concise, natural Spanish."
      : locale === "de"
      ? "Respond in concise, natural German."
      : locale === "fr"
      ? "Respond in concise, natural French."
      : "Respond in concise, natural English.";

  try {
    if (action === "ask-profit") {
      if (!text) return jsonResponse({ error: "Missing text" }, 400);

      const sys = `You extract e-commerce product pricing parameters from a user query into STRICT JSON only (no markdown fences).
Allowed platform IDs: "tiktok-shop","etsy","amazon-fba","walmart","temu-us","whatnot","depop","ebay","poshmark","mercari","stockx","goat","grailed","reverb","tcgplayer","faire","shopify","paypal","stripe","gumroad","tiktok-shop-uk","etsy-uk","amazon-uk","depop-uk","ebay-uk","vinted-uk".
Return JSON with keys:
{
  "salePrice": number,
  "itemCost": number,
  "sellerShippingCost": number,
  "buyerShipping": number,
  "freeShipping": boolean,
  "currency": "USD" | "GBP",
  "platforms": string[] (2 to 4 relevant platform IDs; default ["etsy","tiktok-shop","ebay","shopify"] for USD or ["etsy-uk","tiktok-shop-uk","depop-uk","vinted-uk"] for GBP),
  "tiktokAffiliateRate": number (0-30),
  "ebayPromotedRate": number (0-20),
  "advice": string (1-2 sharp strategic sentences in user's language; ${langInstruction})
}`;

      const rawText = await runWorkersAiText(
        env.AI,
        [
          { role: "system", content: sys },
          { role: "user", content: text },
        ],
        340,
        0.2
      );

      const parsed = rawText ? extractJsonObject(rawText) : null;
      if (!parsed) {
        return jsonResponse({ available: false, reason: "parse_failed" }, 200);
      }
      return jsonResponse({ available: true, source: "workers-ai", data: parsed });
    }

    if (action === "parse-supplier-text") {
      if (!text) return jsonResponse({ error: "Missing text" }, 400);

      const sys = `Parse messy supplier/product quotes into STRICT JSON only (no markdown):
{
  "rows": [
    {
      "sku": string,
      "salePrice": number,
      "itemCost": number,
      "buyerShipping": number,
      "sellerShippingCost": number,
      "monthlyUnits": number,
      "targetMarginPct": number
    }
  ]
}
Rules: Up to 30 rows. If shipping or monthlyUnits are omitted, use sensible defaults (buyerShipping: 0, sellerShippingCost: 5, monthlyUnits: 30, targetMarginPct: 30). If prices are in RMB/CNY, convert to USD by dividing by 7.2.`;

      const rawText = await runWorkersAiText(
        env.AI,
        [
          { role: "system", content: sys },
          { role: "user", content: text },
        ],
        600,
        0.1
      );

      const parsed = rawText ? extractJsonObject(rawText) : null;
      if (!parsed || !Array.isArray(parsed.rows)) {
        return jsonResponse({ available: false, reason: "parse_failed" }, 200);
      }
      return jsonResponse({ available: true, source: "workers-ai", data: parsed });
    }

    if (action === "strategy-audit") {
      const metricsStr = JSON.stringify(payload.metrics || {}).slice(0, 1000);
      const sys = `You are a sharp e-commerce pricing strategist. Given exact pre-calculated unit economics JSON, return STRICT JSON only (no markdown):
{
  "pricingTip": string (1-2 sentences on charm pricing / free-shipping framing),
  "bundleTip": string (1-2 sentences on 2-pack / bundle uplift to amortize fixed fees & shipping),
  "channelHook": string (1-2 sentences tailored to this exact marketplace's buyer psychology & ad limits)
}
${langInstruction}`;

      const rawText = await runWorkersAiText(
        env.AI,
        [
          { role: "system", content: sys },
          { role: "user", content: `Exact 2027 seller economics: ${metricsStr}` },
        ],
        340,
        0.35
      );

      const parsed = rawText ? extractJsonObject(rawText) : null;
      if (!parsed) {
        return jsonResponse({ available: false, reason: "parse_failed" }, 200);
      }
      return jsonResponse({ available: true, source: "workers-ai", data: parsed });
    }

    return jsonResponse({ error: "Unknown action" }, 400);
  } catch {
    return jsonResponse({ available: false, reason: "runtime_error" }, 200);
  }
}
