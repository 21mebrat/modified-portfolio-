"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { ThemeToggle } from "@/components/ThemeAndLocaleControls";
import type { NavLinkItem } from "@/lib/i18n/types";

interface MobileNavDrawerProps {
  links: NavLinkItem[];
  cvLabel: string;
  cvPath: string;
}

export function MobileNavDrawer({
  links,
  cvLabel,
  cvPath,
}: MobileNavDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const drawerContent =
    isOpen && typeof document !== "undefined"
      ? createPortal(
          <div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col justify-between overflow-y-auto bg-[var(--bg-canvas)] p-6 text-[var(--text-primary)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                Index
              </span>
              <div className="flex items-center gap-1">
                <ThemeToggle />
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    triggerRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <nav aria-label="Mobile sections" className="my-auto flex flex-col py-6">
              {links.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-baseline justify-between border-b border-[var(--border-hairline)] py-4 font-serif text-4xl text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="border-t border-[var(--border-hairline)] pt-5">
              <a
                href={cvPath}
                download
                onClick={() => setIsOpen(false)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] bg-[var(--accent-fill)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-fill-hover)]"
              >
                <span>Download {cvLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div className="flex items-center gap-1 md:hidden">
      <ThemeToggle />

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-drawer"
        aria-label="Open navigation menu"
        className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-transparent text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)]"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      {drawerContent}
    </div>
  );
}
