"use client";

import { useState } from "react";
import { Check, ChevronDown, Code2, Copy, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function EmbedWidgetBox({
  slug,
  platformName,
}: {
  slug: string;
  platformName: string;
}) {
  const [copied, setCopied] = useState(false);
  const embedUrl = `${SITE_CONFIG.url}/embed/${slug}/`;
  const iframeSnippet = `<iframe src="${embedUrl}" title="${platformName} Fee Calculator by ${SITE_CONFIG.name}" width="100%" height="760" style="border:0;border-radius:16px;overflow:hidden;" loading="lazy"></iframe>`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(iframeSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <details className="group apple-card px-6 py-4">
      <summary
        className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.9375rem] font-semibold"
        style={{ color: "var(--label)" }}
      >
        <span className="inline-flex items-center gap-2.5">
          <Code2
            className="h-4 w-4 shrink-0"
            style={{ color: "var(--accent-text)" }}
            aria-hidden="true"
          />
          Embed this {platformName} Calculator on your blog or newsletter (Free)
        </span>
        <ChevronDown
          className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
          style={{ color: "var(--label-2)" }}
          aria-hidden="true"
        />
      </summary>

      <div className="mt-4 pt-4 apple-row-divider space-y-3">
        <p
          className="text-[0.875rem] leading-relaxed"
          style={{ color: "var(--label-2)" }}
        >
          Writing a seller guide on WordPress, Substack, Ghost, or Notion? Copy
          the responsive embed code below to offer a live 2026 {platformName}{" "}
          calculator directly inside your article — always kept up to date.
        </p>
        <pre
          className="overflow-x-auto rounded-[12px] p-3.5 text-[0.75rem] leading-relaxed select-all"
          style={{
            background: "var(--bg-2)",
            border: "1px solid var(--border)",
            color: "var(--label)",
            fontFamily:
              'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
          }}
        >
          <code>{iframeSnippet}</code>
        </pre>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="apple-btn apple-btn--prominent !min-h-[38px] !px-4 !text-[0.875rem]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Embed Code Copied!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy Embed Code
              </>
            )}
          </button>
          <a
            href={`/embed/${slug}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="apple-btn apple-btn--tinted !min-h-[38px] !px-4 !text-[0.875rem]"
          >
            Preview Widget
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </details>
  );
}
