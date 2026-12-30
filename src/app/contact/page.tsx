import { Mail, MessageSquareWarning } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/config/site";

export const metadata = buildMetadata({
  title: `Contact & Report a Fee Update`,
  description: `Contact ${SITE_CONFIG.name} to report an official marketplace fee change, request a new calculator, or ask a question.`,
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <header className="space-y-2">
        <h1
          className="text-[2rem] font-bold tracking-[-0.025em]"
          style={{ color: "var(--label)" }}
        >
          Contact {SITE_CONFIG.name}
        </h1>
        <p
          className="text-[1rem] leading-relaxed"
          style={{ color: "var(--label-2)" }}
        >
          Have a marketplace fee change to report, a category rate you would
          like us to add, or feedback on a calculator? We welcome seller input.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="apple-card p-6 space-y-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-[12px]"
            style={{
              background: "var(--fill-2)",
              color: "var(--accent-text)",
            }}
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2
            className="text-[1rem] font-bold"
            style={{ color: "var(--label)" }}
          >
            General Email
          </h2>
          <p
            className="text-[0.875rem] leading-relaxed"
            style={{ color: "var(--label-2)" }}
          >
            For general inquiries, partnership questions, or privacy requests:
          </p>
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="inline-block text-[0.9375rem] font-semibold hover:underline"
            style={{ color: "var(--accent-text)" }}
          >
            {SITE_CONFIG.contactEmail}
          </a>
        </div>

        <div className="apple-card p-6 space-y-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-[12px]"
            style={{
              background: "var(--orange-tint)",
              color: "var(--orange-text)",
            }}
          >
            <MessageSquareWarning className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2
            className="text-[1rem] font-bold"
            style={{ color: "var(--label)" }}
          >
            Report a Fee Schedule Update
          </h2>
          <p
            className="text-[0.875rem] leading-relaxed"
            style={{ color: "var(--label-2)" }}
          >
            Spotted a recent policy change on TikTok Shop, Etsy, eBay, Whatnot,
            Depop, Poshmark, Mercari, or Shopify? Email us with a link to the
            official announcement and we will audit it promptly.
          </p>
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}?subject=Fee%20Schedule%20Update%20Report`}
            className="inline-block text-[0.9375rem] font-semibold hover:underline"
            style={{ color: "var(--accent-text)" }}
          >
            Send Fee Update Report →
          </a>
        </div>
      </div>

      <section
        className="apple-card p-5 text-[0.8125rem] leading-relaxed"
        style={{ color: "var(--label-2)" }}
      >
        <strong style={{ color: "var(--label)" }}>Note:</strong>{" "}
        {SITE_CONFIG.name} is an independent calculator website. We cannot
        access your marketplace seller account, dispute payouts, or modify
        orders on any platform.
      </section>
    </article>
  );
}
