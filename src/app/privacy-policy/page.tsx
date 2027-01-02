import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/config/site";

export const metadata = buildMetadata({
  title: `Privacy Policy`,
  description: `Privacy Policy for ${SITE_CONFIG.name}. All fee and profit calculations run 100% locally in your browser with zero collection of your business cost data.`,
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <header className="space-y-2">
        <h1
          className="text-[2rem] font-bold tracking-[-0.025em]"
          style={{ color: "var(--label)" }}
        >
          Privacy Policy
        </h1>
        <p className="text-[0.8125rem]" style={{ color: "var(--label-2)" }}>
          Effective Date: {SITE_CONFIG.lastFeeAuditDate} • Applies to{" "}
          {SITE_CONFIG.domain}
        </p>
      </header>

      <div className="apple-card p-6 sm:p-8 space-y-6 text-[0.9375rem] leading-relaxed" style={{ color: "var(--label-2)" }}>
        <section className="space-y-2">
          <h2 className="text-[1.0625rem] font-bold" style={{ color: "var(--label)" }}>
            1. Local-Only Calculator Processing
          </h2>
          <p>
            {SITE_CONFIG.name} is designed as a privacy-first static web
            application. All numbers you enter into our calculators — including
            item sale prices, cost of goods sold (COGS), shipping expenses,
            profit targets, and fee toggles — are processed{" "}
            <strong style={{ color: "var(--label)" }}>
              100% locally inside your web browser
            </strong>
            . We do not transmit, collect, log, sell, or store your standard
            calculator inputs or uploaded CSV files on any server. Your
            preferred display language, color theme, and optional Bulk SKU table
            drafts are saved only in your browser’s local storage.
          </p>
        </section>

        <section className="space-y-2 pt-4 apple-row-divider">
          <h2 className="text-[1.0625rem] font-bold" style={{ color: "var(--label)" }}>
            2. Optional AI Copilot Features
          </h2>
          <p>
            If you explicitly choose to click an optional AI helper button (such
            as the homepage One-Sentence Profit Copilot, Bulk CSV messy-quote
            parser, or AI Pricing Advisor), only the short text prompt you
            submit is sent ephemerally to our stateless edge endpoint (
            <code className="text-[0.875rem]">/api/ai-copilot</code>) powered by
            Cloudflare Workers AI to return structured pricing suggestions. We
            do not store, log, or sell submitted prompts, and you should never
            enter personal credentials, payment details, or confidential account
            tokens into any prompt box. If you never click an AI helper button,
            zero calculator data leaves your browser.
          </p>
        </section>

        <section className="space-y-2 pt-4 apple-row-divider">
          <h2 className="text-[1.0625rem] font-bold" style={{ color: "var(--label)" }}>
            3. Hosting, Cookieless Analytics &amp; Standard Server Logs
          </h2>
          <p>
            This website is delivered via Cloudflare Pages and uses
            privacy-first, cookieless Cloudflare Web Analytics to measure
            aggregate page views and site performance without tracking
            individual users across sites. Like virtually all websites, the CDN
            infrastructure may process standard technical request data (such as
            IP address, browser user agent, and requested URL) strictly to
            deliver pages securely, enforce rate limits, mitigate abuse, and
            maintain service reliability.
          </p>
        </section>

        <section className="space-y-2 pt-4 apple-row-divider">
          <h2 className="text-[1.0625rem] font-bold" style={{ color: "var(--label)" }}>
            4. Cookies, Future Advertising &amp; Consent (GDPR / CCPA)
          </h2>
          <p>
            We do not require user accounts, login cookies, or cross-site
            tracking pixels. Currently, {SITE_CONFIG.name} does not load
            third-party advertising networks or set advertising cookies.
          </p>
          <p>
            If we introduce third-party advertisements (such as Google AdSense)
            in the future to keep {SITE_CONFIG.name} free, advertising partners
            may use cookies or similar technologies to serve ads, and — where
            required by law in the European Economic Area (EEA), the United
            Kingdom, Switzerland (GDPR/UK GDPR), and California (CCPA/CPRA) — we
            will deploy a certified Consent Management Platform (CMP) banner
            prior to loading personalized advertising cookies. Visitors can also
            manage Google ad preferences at any time via{" "}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
              style={{ color: "var(--accent-text)" }}
            >
              Google Ads Settings
            </a>
            .
          </p>
        </section>

        <section className="space-y-2 pt-4 apple-row-divider">
          <h2 className="text-[1.0625rem] font-bold" style={{ color: "var(--label)" }}>
            5. Voluntary Contact Emails &amp; Privacy Rights
          </h2>
          <p>
            If you email us at{" "}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="underline"
              style={{ color: "var(--accent-text)" }}
            >
              {SITE_CONFIG.contactEmail}
            </a>{" "}
            with a fee correction or support inquiry, we use your email address
            solely to respond to your message and never add you to marketing
            lists. Contact us at the same address for any access or deletion
            requests.
          </p>
        </section>
      </div>
    </article>
  );
}
