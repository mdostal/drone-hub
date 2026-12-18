export function HeroSchematic() {
  return (
    <div
      aria-hidden="true"
      className="relative min-w-0 max-w-full overflow-hidden rounded-2xl border border-border bg-surface p-3.5 shadow-sm sm:p-4"
    >
      <svg viewBox="0 0 360 220" className="block h-auto w-full max-w-full" fill="none">
        <defs>
          <pattern id="dh-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" stroke="var(--color-border)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="360" height="220" rx="10" fill="url(#dh-grid)" />
        {/* Bottom satellite/parcel base layer */}
        <path
          d="M52 152 L180 198 L308 152 L180 106 Z"
          fill="var(--color-surface-raised)"
          stroke="var(--color-border-strong)"
          strokeWidth="1.4"
        />
        {/* Middle LiDAR/elevation contour layer */}
        <path
          d="M52 118 L180 164 L308 118 L180 72 Z"
          fill="var(--color-secondary)"
          fillOpacity="0.16"
          stroke="var(--color-secondary)"
          strokeWidth="1.5"
        />
        <ellipse
          cx="180"
          cy="118"
          rx="58"
          ry="20"
          stroke="var(--color-secondary)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        {/* Top orthomosaic + 3D mesh prism */}
        <path
          d="M52 84 L180 130 L308 84 L180 38 Z"
          fill="var(--color-accent)"
          fillOpacity="0.18"
          stroke="var(--color-accent)"
          strokeWidth="1.7"
        />
        {/* Voxel / structure block on top */}
        <path d="M158 76 L180 86 L202 76 L180 66 Z" fill="var(--color-accent)" />
        <path d="M158 76 L180 86 V100 L158 90 Z" fill="var(--color-accent-solid)" />
        <path d="M202 76 L180 86 V100 L202 90 Z" fill="var(--color-accent-dark)" />
        {/* Aerial capture point + frustum rays */}
        <path
          d="M180 22 L126 84 M180 22 L234 84"
          stroke="var(--color-accent)"
          strokeWidth="1.2"
          strokeDasharray="3 3"
          opacity="0.7"
        />
        <circle cx="180" cy="22" r="5" fill="var(--color-accent)" />
        <circle cx="180" cy="22" r="10" stroke="var(--color-accent)" strokeWidth="1.2" opacity="0.45" />
        {/* Layer labels */}
        <text x="16" y="26" fill="var(--color-muted)" fontSize="10" fontFamily="monospace">
          ORTHO · 3D MESH · VOXEL
        </text>
        <text x="16" y="208" fill="var(--color-muted)" fontSize="10" fontFamily="monospace">
          34.8924° N  111.7418° W
        </text>
        <text x="242" y="208" fill="var(--color-secondary)" fontSize="10" fontFamily="monospace">
          CLIENT-SIDE
        </text>
      </svg>
    </div>
  );
}

export function CardPreview({ slug }: { slug: string }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-24 w-full items-center justify-center overflow-hidden rounded-lg border border-border bg-background/70 px-3"
    >
      {slug === "layer-viewer" && (
        <svg viewBox="0 0 220 76" className="h-full w-full" fill="none">
          <path d="M26 52 L92 70 L158 52 L92 34 Z" fill="var(--color-surface-raised)" stroke="var(--color-border-strong)" strokeWidth="1.2" />
          <path d="M26 38 L92 56 L158 38 L92 20 Z" fill="var(--color-secondary)" fillOpacity="0.22" stroke="var(--color-secondary)" strokeWidth="1.3" />
          <path d="M26 24 L92 42 L158 24 L92 6 Z" fill="var(--color-accent)" fillOpacity="0.25" stroke="var(--color-accent)" strokeWidth="1.4" />
          <rect x="166" y="16" width="44" height="44" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" />
          <rect x="172" y="24" width="10" height="6" rx="3" fill="var(--color-accent)" />
          <rect x="186" y="26" width="18" height="2" rx="1" fill="var(--color-muted)" />
          <rect x="172" y="36" width="10" height="6" rx="3" fill="var(--color-secondary)" />
          <rect x="186" y="38" width="14" height="2" rx="1" fill="var(--color-muted)" />
          <rect x="172" y="48" width="10" height="6" rx="3" fill="var(--color-border-strong)" />
          <rect x="186" y="50" width="16" height="2" rx="1" fill="var(--color-muted)" />
        </svg>
      )}
      {slug === "model3d" && (
        <svg viewBox="0 0 220 76" className="h-full w-full" fill="none">
          <ellipse cx="110" cy="58" rx="64" ry="11" stroke="var(--color-border-strong)" strokeDasharray="3 3" />
          <polygon points="110,10 150,26 150,52 110,66 70,52 70,26" fill="var(--color-accent)" fillOpacity="0.16" stroke="var(--color-accent)" strokeWidth="1.5" />
          <path d="M110 10 V66 M70 26 L110 42 L150 26" stroke="var(--color-accent)" strokeWidth="1.2" />
          <circle cx="84" cy="36" r="3" fill="var(--color-secondary)" />
          <circle cx="138" cy="44" r="3" fill="var(--color-secondary)" />
          <line x1="84" y1="36" x2="138" y2="44" stroke="var(--color-secondary)" strokeWidth="1.3" strokeDasharray="3 2" />
        </svg>
      )}
      {slug === "land-overlay" && (
        <svg viewBox="0 0 220 76" className="h-full w-full" fill="none">
          <path d="M18 58 L110 72 L202 58 L156 26 L64 26 Z" fill="var(--color-secondary)" fillOpacity="0.14" stroke="var(--color-secondary)" strokeWidth="1.3" />
          <path d="M54 48 L166 48 M84 32 L72 64 M136 32 L148 64" stroke="var(--color-border-strong)" strokeWidth="1" />
          <polygon points="110,12 134,24 134,44 110,54 86,44 86,24" fill="var(--color-accent)" fillOpacity="0.28" stroke="var(--color-accent)" strokeWidth="1.6" />
          <circle cx="110" cy="54" r="3.5" fill="var(--color-accent)" />
        </svg>
      )}
      {slug === "voxel-terrain" && (
        <svg viewBox="0 0 220 76" className="h-full w-full" fill="none">
          {[
            [62, 46, "var(--color-secondary)"],
            [86, 38, "var(--color-secondary)"],
            [110, 26, "var(--color-accent)"],
            [134, 34, "var(--color-secondary)"],
            [158, 46, "var(--color-muted)"],
          ].map(([x, y, c], i) => (
            <g key={i} transform={`translate(${x},${y})`}>
              <polygon points="0,-10 14,-3 0,4 -14,-3" fill={c as string} fillOpacity="0.85" />
              <polygon points="-14,-3 0,4 0,20 -14,13" fill={c as string} fillOpacity="0.45" />
              <polygon points="14,-3 0,4 0,20 14,13" fill={c as string} fillOpacity="0.65" />
            </g>
          ))}
        </svg>
      )}
      {slug === "video-tour" && (
        <svg viewBox="0 0 220 76" className="h-full w-full" fill="none">
          <rect x="18" y="10" width="122" height="56" rx="8" fill="var(--color-surface)" stroke="var(--color-border-strong)" strokeWidth="1.2" />
          <polygon points="72,28 92,38 72,48" fill="var(--color-accent)" />
          <rect x="150" y="10" width="52" height="56" rx="8" fill="var(--color-surface-raised)" stroke="var(--color-border)" />
          <circle cx="166" cy="26" r="4" fill="var(--color-accent)" />
          <circle cx="188" cy="48" r="4" fill="var(--color-secondary)" />
          <line x1="169" y1="29" x2="185" y2="45" stroke="var(--color-muted)" strokeWidth="1.4" strokeDasharray="3 2" />
        </svg>
      )}
      {slug === "video-annotator" && (
        <svg viewBox="0 0 220 76" className="h-full w-full" fill="none">
          <rect x="20" y="10" width="180" height="44" rx="7" fill="var(--color-surface)" stroke="var(--color-border-strong)" strokeWidth="1.2" />
          <rect x="52" y="18" width="58" height="26" rx="3" stroke="var(--color-accent)" strokeWidth="1.6" strokeDasharray="4 2" />
          <circle cx="144" cy="30" r="5" fill="var(--color-secondary)" />
          <line x1="149" y1="27" x2="174" y2="20" stroke="var(--color-secondary)" strokeWidth="1.2" />
          <rect x="20" y="60" width="180" height="6" rx="3" fill="var(--color-surface-raised)" />
          <rect x="20" y="60" width="96" height="6" rx="3" fill="var(--color-accent)" />
        </svg>
      )}
      {slug === "tour-builder" && (
        <svg viewBox="0 0 220 76" className="h-full w-full" fill="none">
          <rect x="24" y="10" width="172" height="56" rx="8" fill="var(--color-surface)" stroke="var(--color-border-strong)" strokeDasharray="3 3" />
          <line x1="60" y1="30" x2="112" y2="48" stroke="var(--color-secondary)" strokeWidth="1.6" />
          <line x1="112" y1="48" x2="162" y2="26" stroke="var(--color-accent)" strokeWidth="1.6" />
          <circle cx="60" cy="30" r="6" fill="var(--color-surface-raised)" stroke="var(--color-secondary)" strokeWidth="1.8" />
          <circle cx="112" cy="48" r="7" fill="var(--color-accent)" />
          <circle cx="162" cy="26" r="6" fill="var(--color-surface-raised)" stroke="var(--color-accent)" strokeWidth="1.8" />
        </svg>
      )}
      {slug === "gallery" && (
        <svg viewBox="0 0 220 76" className="h-full w-full" fill="none">
          <rect x="18" y="18" width="44" height="36" rx="5" fill="var(--color-surface-raised)" stroke="var(--color-border)" />
          <rect x="70" y="10" width="80" height="48" rx="6" fill="var(--color-surface)" stroke="var(--color-accent)" strokeWidth="1.5" />
          <path d="M80 48 L98 30 L114 42 L126 32 L140 48 Z" fill="var(--color-secondary)" fillOpacity="0.28" stroke="var(--color-secondary)" strokeWidth="1.2" />
          <rect x="158" y="18" width="44" height="36" rx="5" fill="var(--color-surface-raised)" stroke="var(--color-border)" />
          <circle cx="100" cy="66" r="2.5" fill="var(--color-border-strong)" />
          <circle cx="110" cy="66" r="3" fill="var(--color-accent)" />
          <circle cx="120" cy="66" r="2.5" fill="var(--color-border-strong)" />
        </svg>
      )}
      {slug === "flight-coverage-analyzer" && (
        <svg viewBox="0 0 220 76" className="h-full w-full" fill="none">
          <rect x="24" y="10" width="172" height="56" rx="8" fill="var(--color-surface)" stroke="var(--color-border)" />
          <path d="M40 22 H180 V34 H40 V46 H180 V58 H40" stroke="var(--color-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="40" cy="22" r="3.5" fill="var(--color-accent)" />
          <circle cx="180" cy="58" r="3.5" fill="var(--color-secondary)" />
          <rect x="148" y="14" width="42" height="14" rx="7" fill="var(--color-secondary)" fillOpacity="0.2" stroke="var(--color-secondary)" strokeWidth="1" />
        </svg>
      )}
      {slug === "content-engine" && (
        <svg viewBox="0 0 220 76" className="h-full w-full" fill="none">
          <rect x="18" y="10" width="84" height="56" rx="7" fill="var(--color-surface)" stroke="var(--color-accent)" strokeWidth="1.3" />
          <polygon points="60,22 76,30 60,38 44,30" fill="var(--color-accent)" fillOpacity="0.8" />
          <polygon points="44,30 60,38 60,52 44,44" fill="var(--color-accent)" fillOpacity="0.4" />
          <polygon points="76,30 60,38 60,52 76,44" fill="var(--color-accent)" fillOpacity="0.6" />
          <rect x="110" y="10" width="92" height="24" rx="6" fill="var(--color-surface-raised)" stroke="var(--color-border)" />
          <line x1="120" y1="20" x2="184" y2="20" stroke="var(--color-secondary)" strokeWidth="2" strokeLinecap="round" />
          <line x1="120" y1="27" x2="162" y2="27" stroke="var(--color-muted)" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="110" y="40" width="92" height="26" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" />
          <path d="M120 56 L138 48 L156 54 L174 46 L192 52" stroke="var(--color-secondary)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {slug === "minecraft-export" && (
        <svg viewBox="0 0 220 76" className="h-full w-full" fill="none">
          <g transform="translate(76,36)">
            <polygon points="0,-16 20,-6 0,4 -20,-6" fill="var(--color-secondary)" fillOpacity="0.85" />
            <polygon points="-20,-6 0,4 0,24 -20,14" fill="var(--color-secondary)" fillOpacity="0.45" />
            <polygon points="20,-6 0,4 0,24 20,14" fill="var(--color-secondary)" fillOpacity="0.65" />
          </g>
          <path d="M112 38 H142 M136 32 L144 38 L136 44" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="152" y="18" width="46" height="40" rx="6" fill="var(--color-surface)" stroke="var(--color-accent)" strokeWidth="1.4" />
          <text x="175" y="42" textAnchor="middle" fill="var(--color-foreground)" fontSize="10" fontFamily="monospace">.schem</text>
        </svg>
      )}
      {slug === "file-upload" && (
        <svg viewBox="0 0 220 76" className="h-full w-full" fill="none">
          <rect x="28" y="12" width="164" height="52" rx="9" fill="var(--color-surface)" stroke="var(--color-accent)" strokeWidth="1.4" strokeDasharray="5 4" />
          <path d="M110 48 V26 M101 34 L110 24 L119 34" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="86" y1="54" x2="134" y2="54" stroke="var(--color-secondary)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
      {slug === "file-list" && (
        <svg viewBox="0 0 220 76" className="h-full w-full" fill="none">
          {[14, 32, 50].map((y, idx) => (
            <g key={y}>
              <rect x="26" y={y} width="168" height="14" rx="4" fill="var(--color-surface)" stroke="var(--color-border)" />
              <circle cx="37" cy={y + 7} r="3" fill={idx === 0 ? "var(--color-accent)" : "var(--color-secondary)"} />
              <line x1="47" y1={y + 7} x2={132 - idx * 14} y2={y + 7} stroke="var(--color-muted)" strokeWidth="2" strokeLinecap="round" />
              <path d={`M180 ${y + 4} V${y + 10} M177 ${y + 8} L180 ${y + 11} L183 ${y + 8}`} stroke="var(--color-accent)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
        </svg>
      )}
      {slug === "processing-status" && (
        <svg viewBox="0 0 220 76" className="h-full w-full" fill="none">
          <rect x="24" y="14" width="172" height="48" rx="8" fill="var(--color-surface)" stroke="var(--color-border)" />
          <circle cx="42" cy="30" r="5" fill="var(--color-secondary)" />
          <line x1="56" y1="30" x2="146" y2="30" stroke="var(--color-foreground)" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="36" y="44" width="148" height="7" rx="3.5" fill="var(--color-surface-raised)" />
          <rect x="36" y="44" width="104" height="7" rx="3.5" fill="var(--color-accent)" />
        </svg>
      )}
    </div>
  );
}
