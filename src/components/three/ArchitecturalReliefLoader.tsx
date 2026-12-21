"use client";

import { motion, useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import {
  Component,
  type ReactNode,
  useState,
  useSyncExternalStore,
} from "react";

import { useThemeMode } from "@/components/PreferencesProvider";
import {
  ArchitecturalReliefFallback,
  type SystemTierId,
} from "@/components/three/ArchitecturalReliefFallback";
import type { SystemTierCopy } from "@/lib/i18n/types";

const LazyArchitecturalRelief = dynamic(
  () => import("@/components/three/ArchitecturalRelief"),
  {
    ssr: false,
  }
);

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function subscribe3DCapability(callback: () => void) {
  const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobileMq = window.matchMedia("(max-width: 639px)");
  reducedMotionMq.addEventListener("change", callback);
  mobileMq.addEventListener("change", callback);
  return () => {
    reducedMotionMq.removeEventListener("change", callback);
    mobileMq.removeEventListener("change", callback);
  };
}

function get3DCapabilitySnapshot(): boolean {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isNarrowMobile = window.matchMedia("(max-width: 639px)").matches;
  return !reducedMotion && !isNarrowMobile && detectWebGLSupport();
}

export function ArchitecturalReliefShowcase({
  caption,
  tiers,
}: {
  caption: string;
  tiers: SystemTierCopy[];
}) {
  const { theme } = useThemeMode();
  const shouldReduceMotion = useReducedMotion();
  const [activeTier, setActiveTier] = useState<SystemTierId>("client");
  const [webglFailed, setWebglFailed] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const canRender3D = useSyncExternalStore(
    subscribe3DCapability,
    get3DCapabilitySnapshot,
    () => false
  );

  const activeTierMeta =
    tiers.find((t) => t.id === activeTier) ?? tiers[0]!;

  const fallbackNode = (
    <ArchitecturalReliefFallback
      tiers={tiers}
      activeTier={activeTier}
      onSelectTier={setActiveTier}
      reason={caption}
    />
  );

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="relative aspect-[4/3] w-full lg:aspect-[5/4]">
        {!canvasReady || !canRender3D || webglFailed ? (
          <div className="absolute inset-0">{fallbackNode}</div>
        ) : null}

        {canRender3D && !webglFailed ? (
          <div className="absolute inset-0">
            <WebGLErrorBoundary fallback={fallbackNode}>
              <LazyArchitecturalRelief
                activeTier={activeTier}
                theme={theme}
                onReady={() => setCanvasReady(true)}
                onWebGLError={() => setWebglFailed(true)}
              />
            </WebGLErrorBoundary>
          </div>
        ) : null}
      </div>

      {/* Hairline-ruled architectural tier controls with layoutId active indicator */}
      <div>
        <div
          role="group"
          aria-label="Architectural relief layer selector"
          className="grid grid-cols-3 border-y border-[var(--border-hairline)]"
        >
          {tiers.map((tier) => {
            const selected = tier.id === activeTier;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setActiveTier(tier.id)}
                aria-pressed={selected}
                className={`relative min-h-[44px] border-r border-[var(--border-hairline)] px-2.5 py-2.5 text-left transition-colors last:border-r-0 ${
                  selected
                    ? "text-[var(--accent-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId={shouldReduceMotion ? undefined : "relief-tier-indicator"}
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] bg-[var(--accent-primary)]"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  />
                ) : null}
                <span className="block font-mono text-[10px] uppercase tracking-widest">
                  {tier.code}
                </span>
                <span className="mt-0.5 block text-xs font-semibold leading-tight">
                  {tier.label}
                </span>
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]"
        >
          {activeTierMeta.summary}
        </p>
      </div>
    </div>
  );
}
