export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="32" height="32" rx="8" fill="var(--btn-primary-bg)" />
      <path
        d="M5.8 9.8h8.4M10 9.8v12.4"
        stroke="var(--btn-primary-fg)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.2 22.2V9.8h3.8c2.2 0 3.7 1.35 3.7 3.35s-1.5 3.35-3.7 3.35h-3.8"
        stroke="var(--btn-primary-fg)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24.4" cy="21.2" r="1.85" fill="#34d399" />
    </svg>
  );
}
