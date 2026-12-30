"use client";

import { ChevronDown } from "lucide-react";
import { PlatformFaq } from "@/data/platforms";
import { useI18n } from "@/components/LanguageProvider";

export function FaqSection({
  title,
  subjectName,
  faqs,
}: {
  title?: string;
  subjectName?: string;
  faqs: PlatformFaq[];
}) {
  const { t } = useI18n();
  const resolvedTitle = subjectName
    ? `${subjectName} — ${t.calcFaqHeadingSuffix}`
    : title ?? t.calcFaqHeadingSuffix;

  return (
    <section className="space-y-3">
      <h2
        className="px-4 text-[0.8125rem] font-semibold uppercase tracking-[0.02em]"
        style={{ color: "var(--label-2)" }}
      >
        {resolvedTitle}
      </h2>
      <div className="apple-list">
        {faqs.map((faq, idx) => (
          <details
            key={idx}
            className={`group px-5 py-4 ${idx > 0 ? "apple-row-divider" : ""}`}
            open={idx === 0}
          >
            <summary
              className="flex min-h-[28px] cursor-pointer list-none items-center justify-between gap-4 text-left text-[1rem] font-semibold"
              style={{ color: "var(--label)" }}
            >
              <span>{faq.question}</span>
              <ChevronDown
                className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                style={{ color: "var(--label-2)" }}
                aria-hidden="true"
              />
            </summary>
            <p
              className="mt-2.5 text-[0.9375rem] leading-relaxed"
              style={{ color: "var(--label-2)" }}
            >
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
