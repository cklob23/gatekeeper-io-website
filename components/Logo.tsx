import Link from "next/link";

export function Logo({
  href = "/#top",
  gradientId,
}: {
  href?: string;
  gradientId: string;
}) {
  const filterId = `${gradientId}-blur`;
  return (
    <Link className="logo" href={href} aria-label="GatekeeperIO home">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#00E5FF" />
            <stop offset="1" stopColor="#FF2BD6" />
          </linearGradient>
          <filter id={filterId}>
            <feGaussianBlur stdDeviation="1.1" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g
          filter={`url(#${filterId})`}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="1.8"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d="M16 2.5 L27.5 6.5 V15 C27.5 21.5 22.8 26.5 16 29.5 C9.2 26.5 4.5 21.5 4.5 15 V6.5 Z" />
          <path d="M16 11 V19 M12.5 14 H19.5" strokeWidth="1.6" />
          <circle cx="16" cy="14.5" r="1.4" fill="#00E5FF" stroke="none" />
          <path d="M9 10 H11 M21 10 H23 M9 20 H12" strokeWidth="1.1" opacity=".8" />
        </g>
      </svg>
      <span>
        Gatekeeper
        <span className="io">IO</span>
      </span>
    </Link>
  );
}
