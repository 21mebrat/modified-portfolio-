"use client";

import { ArrowRight, Lock } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";

import type { SchematicNode } from "@/lib/i18n/types";

interface InstitutionalBlueprintProps {
  title: string;
  caption: string;
  nodes: SchematicNode[];
  isConfidential: boolean;
}

export function InstitutionalBlueprint({
  title,
  caption,
  nodes,
  isConfidential,
}: InstitutionalBlueprintProps) {
  const [activeId, setActiveId] = useState<string>(nodes[0]?.id ?? "");
  const shouldReduceMotion = useReducedMotion();
  const groupId = useId();
  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];

  return (
    <div className="relative flex flex-col justify-between bg-[var(--bg-surface)] p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-primary)]">
          {title}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
          {isConfidential ? (
            <Lock className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />
          ) : null}
          <span>Illustrative Schematic</span>
        </span>
      </div>

      <div
        className="my-7 grid grid-cols-1 gap-4 sm:grid-cols-3"
        role="tablist"
        aria-label={title}
      >
        {nodes.map((node, index) => {
          const isSelected = node.id === activeNode?.id;
          return (
            <button
              key={node.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(node.id)}
              className="group relative flex flex-col justify-between border-t border-[var(--border-hairline)] pt-3.5 text-left transition-colors"
            >
              {isSelected ? (
                <motion.span
                  layoutId={shouldReduceMotion ? undefined : `blueprint-${groupId}`}
                  aria-hidden="true"
                  className="absolute inset-x-0 top-[-1px] h-[2px] bg-[var(--accent-primary)]"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                />
              ) : null}
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isSelected
                        ? "font-semibold text-[var(--accent-primary)]"
                        : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {node.step}
                  </span>
                  {index < nodes.length - 1 ? (
                    <ArrowRight
                      className="hidden h-3.5 w-3.5 text-[var(--text-secondary)] sm:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <p
                  className={`mt-2 font-serif text-xl leading-snug transition-colors ${
                    isSelected
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                  }`}
                >
                  {node.label}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                  {node.sublabel}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {activeNode ? (
        <div
          role="tabpanel"
          aria-live="polite"
          className="border-t border-[var(--border-hairline)] pt-5"
        >
          <p className="text-sm leading-relaxed text-[var(--text-primary)]">
            {activeNode.detail}
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-[var(--accent-primary)]">
            {activeNode.modules.map((mod) => (
              <span key={mod}>→ {mod}</span>
            ))}
          </div>
        </div>
      ) : null}

      <p className="mt-6 border-t border-[var(--border-hairline)] pt-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
        {caption}
      </p>
    </div>
  );
}
