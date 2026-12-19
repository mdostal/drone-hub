export function BrandMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Bottom geospatial base layer */}
      <path d="M8 43 L32 55 L56 43 V48.5 L32 60.5 L8 48.5 Z" fill="var(--color-muted)" opacity="0.85" />
      {/* Middle elevation / LiDAR layer */}
      <path d="M8 33.5 L32 45.5 L56 33.5 V39 L32 51 L8 39 Z" fill="var(--color-secondary)" />
      {/* Top orthomosaic tile */}
      <path d="M8 28 L32 16 L56 28 L32 40 Z" fill="var(--color-accent)" />
      {/* Subtle survey reticle */}
      <circle cx="32" cy="28" r="4.25" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.9" />
      <path
        d="M32 21.5 V23.8 M32 32.2 V34.5 M25.5 28 H27.8 M36.2 28 H38.5"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.9"
      />
      {/* Aerial survey beacon */}
      <rect x="30.5" y="10.5" width="3" height="6" rx="1" fill="var(--color-accent)" />
      <circle cx="32" cy="7.5" r="4.5" fill="var(--color-accent)" />
    </svg>
  );
}
