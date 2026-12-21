"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

import type { SystemLedgerEntry } from "@/lib/i18n/types";

export function InteractiveSystemsLedger({
  entries,
}: {
  entries: SystemLedgerEntry[];
}) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <div className="mt-7 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
      {entries.map((entry, idx) => {
        const isOpen = expandedIndex === idx;
        return (
          <div
            key={entry.title}
            className="transition-colors hover:bg-[var(--bg-surface)]/55"
          >
            <button
              type="button"
              onClick={() => setExpandedIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="grid w-full grid-cols-1 gap-2 px-1 py-4 text-left md:grid-cols-12 md:items-baseline md:gap-6 md:px-3"
            >
              <div className="flex items-baseline gap-4 md:col-span-5">
                <span
                  className={`font-mono text-xs tabular-nums transition-colors ${
                    isOpen
                      ? "font-semibold text-[var(--accent-primary)]"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  0{idx + 1}
                </span>
                <div>
                  <span className="text-base font-semibold text-[var(--text-primary)]">
                    {entry.title}
                  </span>
                  {entry.context ? (
                    <span className="ml-2.5 font-mono text-[11px] text-[var(--accent-primary)]">
                      {entry.context}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="font-mono text-[11px] text-[var(--text-secondary)] md:col-span-6">
                {entry.stack.join(" · ")}
              </div>

              <div className="hidden justify-end md:col-span-1 md:flex">
                <ChevronDown
                  className={`h-4 w-4 text-[var(--text-secondary)] transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-[var(--accent-primary)]" : ""
                  }`}
                  aria-hidden="true"
                />
              </div>
            </button>

            {isOpen ? (
              <div className="border-t border-[var(--border-hairline)]/60 px-1 pb-5 pt-3 md:px-3 md:pl-12">
                <p className="max-w-[68ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                  {entry.summary}
                </p>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
