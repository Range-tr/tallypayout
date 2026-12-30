import Link from "next/link";
import { ArrowLeft, Calculator, Scale } from "lucide-react";
import { PLATFORM_LIST } from "@/data/platforms";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 text-center space-y-6">
      <div
        className="inline-flex items-center justify-center rounded-full px-3.5 py-1 text-[0.75rem] font-semibold uppercase tracking-[0.06em]"
        style={{ background: "var(--fill-2)", color: "var(--label-2)" }}
      >
        404 • Page Not Found
      </div>
      <h1
        className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.025em]"
        style={{ color: "var(--label)" }}
      >
        We couldn&apos;t find that calculator page.
      </h1>
      <p
        className="text-[1rem] max-w-xl mx-auto leading-relaxed"
        style={{ color: "var(--label-2)" }}
      >
        The link may have moved, or the URL may have a typo. Jump straight back
        to our 2026 seller fee calculators or the 12-platform profit matrix.
      </p>

      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link href="/" className="apple-btn apple-btn--prominent">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link href="/compare/" className="apple-btn apple-btn--tinted">
          <Scale className="h-4 w-4" aria-hidden="true" />
          Compare All Platforms
        </Link>
      </div>

      <div className="pt-8 apple-row-divider">
        <p
          className="text-[0.75rem] font-semibold uppercase tracking-[0.04em] mb-3 flex items-center justify-center gap-1.5"
          style={{ color: "var(--label-2)" }}
        >
          <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
          Popular 2026 Calculators
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {PLATFORM_LIST.map((p) => (
            <Link
              key={p.id}
              href={`/calculators/${p.slug}/`}
              className="rounded-[10px] px-3 py-1.5 text-[0.8125rem] font-medium transition-opacity hover:opacity-80"
              style={{ background: "var(--bg-cell)", color: "var(--label)" }}
            >
              {p.shortName}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
