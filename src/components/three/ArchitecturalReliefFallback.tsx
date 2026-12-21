"use client";

import type { SystemTierCopy } from "@/lib/i18n/types";

export type SystemTierId = "client" | "service" | "persistence";

interface ArchitecturalReliefFallbackProps {
  tiers: SystemTierCopy[];
  activeTier: SystemTierId;
  onSelectTier?: (tier: SystemTierId) => void;
  reason?: string;
}

/**
 * Borderless stepped architectural relief SVG rendered on mobile,
 * reduced motion, SSR, and WebGL fallback.
 */
export function ArchitecturalReliefFallback({
  activeTier,
  onSelectTier,
  reason,
}: ArchitecturalReliefFallbackProps) {
  const columns = 6;
  const rows = 4;

  const getRowTier = (row: number): SystemTierId => {
    if (row === 0 || row === 1) return "client";
    if (row === 2) return "service";
    return "persistence";
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <svg
        viewBox="0 0 520 380"
        className="h-full w-full"
        role="img"
        aria-label={reason ?? "Architectural relief diagram"}
      >
        <defs>
          <pattern
            id="editorial-grid"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="var(--border-hairline)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="520" height="380" fill="transparent" />
        <rect width="520" height="380" fill="url(#editorial-grid)" opacity="0.6" />

        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: columns }).map((__, c) => {
            const tier = getRowTier(r);
            const isSelected = tier === activeTier;
            const isFocal = (r + c) % 3 === 0 || isSelected;
            const x = 44 + c * 74;
            const y = 38 + r * 78 - (isSelected ? 10 : 0);
            const width = 58;
            const height = 56;

            return (
              <g
                key={`${r}-${c}`}
                onClick={() => onSelectTier?.(tier)}
                className={onSelectTier ? "cursor-pointer" : undefined}
              >
                <rect
                  x={x + 6}
                  y={y + 8}
                  width={width}
                  height={height}
                  rx="2"
                  fill="var(--border-hairline)"
                />
                <rect
                  x={x}
                  y={y}
                  width={width}
                  height={height}
                  rx="2"
                  fill={
                    isSelected
                      ? "var(--accent-fill)"
                      : isFocal
                        ? "var(--bg-surface-alt)"
                        : "var(--bg-surface)"
                  }
                  stroke={
                    isSelected
                      ? "var(--accent-fill-hover)"
                      : "var(--border-strong)"
                  }
                  strokeWidth={isSelected ? "1.5" : "1"}
                />
                <line
                  x1={x + 8}
                  y1={y + 12}
                  x2={x + width - 8}
                  y2={y + 12}
                  stroke={
                    isSelected
                      ? "rgba(255, 255, 255, 0.6)"
                      : "var(--border-hairline)"
                  }
                  strokeWidth="1"
                />
              </g>
            );
          })
        )}
      </svg>

      {reason ? <span className="sr-only">{reason}</span> : null}
    </div>
  );
}
