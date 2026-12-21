"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { MobileNavDrawer } from "@/components/MobileNavDrawer";
import { MonogramMark } from "@/components/MonogramMark";
import { MagneticWrapper, ScrollProgressBar } from "@/components/motion/EditorialReveal";
import { ThemeToggle } from "@/components/ThemeAndLocaleControls";
import type { PortfolioContent } from "@/lib/i18n/types";
import { siteConfig } from "@/lib/site";

interface SiteHeaderProps {
  nav: PortfolioContent["nav"];
}

export function SiteHeader({ nav }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/92 backdrop-blur-md">
      <ScrollProgressBar />
      <div className="editorial-container flex h-[4.5rem] items-center justify-between gap-6">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 text-[var(--text-primary)]"
        >
          <MonogramMark className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:scale-105" />
          <span className="font-serif text-2xl tracking-tight transition-colors group-hover:text-[var(--accent-primary)]">
            {nav.brand}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {nav.links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-1 h-[1px] origin-left scale-x-0 bg-[var(--accent-primary)] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />

          <MagneticWrapper strength={0.18}>
            <a
              href={siteConfig.cvPath}
              download
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] bg-[var(--accent-fill)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[var(--accent-fill-hover)]"
            >
              <span>{nav.cvLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </MagneticWrapper>
        </div>

        <MobileNavDrawer
          links={nav.links}
          cvLabel={nav.cvLabel}
          cvPath={siteConfig.cvPath}
        />
      </div>
    </header>
  );
}
