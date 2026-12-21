export function MonogramMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Stepped architectural frame inspired by monolithic lintel geometry */}
      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeOpacity="0.28"
      />
      <path
        d="M6.5 23.5V9.5L11.5 16.5L16.5 9.5V23.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M15.5 23.5V9.5L20.5 16.5L25.5 9.5V23.5"
        stroke="var(--accent-primary)"
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <line
        x1="5"
        y1="26.5"
        x2="27"
        y2="26.5"
        stroke="var(--accent-primary)"
        strokeWidth="1.5"
      />
    </svg>
  );
}
