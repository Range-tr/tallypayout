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
            . We do not transmit, collect, log, sell, or store your calculator
            inputs on any server. Your preferred display language is stored only
            in your browser’s local storage.
          </p>
        </section>

        <section className="space-y-2 pt-4 apple-row-divider">
          <h2 className="text-[1.0625rem] font-bold" style={{ color: "var(--label)" }}>
            2. Hosting &amp; Standard Server Logs
          </h2>
          <p>
            This website is delivered via a global content delivery network
            (CDN). Like virtually all websites, the CDN infrastructure may
            process standard technical request data (such as IP address, browser
            user agent, and requested URL) strictly to deliver pages securely,
            mitigate abuse, and maintain service reliability.
          </p>
        </section>

        <section className="space-y-2 pt-4 apple-row-divider">
          <h2 className="text-[1.0625rem] font-bold" style={{ color: "var(--label)" }}>
            3. Cookies, Advertising &amp; Consent (GDPR / CCPA)
          </h2>
          <p>
            We do not require user accounts or login cookies. To keep{" "}
            {SITE_CONFIG.name} free, we may display third-party advertisements
            (such as Google AdSense) and use aggregated, privacy-respecting web
            analytics. Third-party advertising partners may use cookies or
            similar technologies to serve ads based on your prior visits or
            interests.
          </p>
          <p>
            Where required by law — including for visitors in the European
            Economic Area (EEA), the United Kingdom, Switzerland (GDPR/UK GDPR),
            and California (CCPA/CPRA) — a Consent Management Platform (CMP)
            banner allows you to manage or withdraw your consent preferences at
            any time. You can also opt out of personalized Google advertising
            via{" "}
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
            4. Voluntary Contact Emails &amp; Privacy Rights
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
