export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 26 26"
        fill="none"
        aria-hidden="true"
      >
        <path d="M13 2 L13 21 L3 21 Z" fill="currentColor" />
        <path
          d="M15.5 8 L15.5 21 L23 21 Z"
          fill="currentColor"
          opacity="0.45"
        />
        <rect x="2" y="23" width="22" height="1.6" rx="0.8" fill="currentColor" />
      </svg>
      <span className="text-lg font-semibold tracking-tight">Velaris</span>
    </span>
  );
}
