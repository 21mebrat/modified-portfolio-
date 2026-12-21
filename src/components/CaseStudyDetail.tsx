import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { InstitutionalBlueprint } from "@/components/InstitutionalBlueprint";
import type { CaseStudy } from "@/lib/i18n/types";

export function CaseStudyDetail({
  study,
  nextStudy,
}: {
  study: CaseStudy;
  nextStudy: CaseStudy;
}) {
  return (
    <article className="pb-16 pt-10 md:pb-24 md:pt-14">
      <div className="editorial-container">
        <div className="border-b border-[var(--border-hairline)] pb-6">
          <Link
            href="/#work"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Selected Case Studies</span>
          </Link>
        </div>

        <header className="grid grid-cols-1 gap-8 border-b border-[var(--border-hairline)] py-10 lg:grid-cols-12 lg:py-14">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-serif text-2xl italic text-[var(--accent-primary)] tabular-nums">
                {study.index}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                {study.category}
              </span>
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2.5rem,5.2vw,4.7rem)] leading-[1.02] tracking-[-0.024em] text-[var(--text-primary)]">
              {study.title}
            </h1>
            <p className="mt-2 font-serif text-xl italic text-[var(--text-secondary)] md:text-2xl">
              {study.subtitle}
            </p>

            <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-[var(--text-primary)] md:text-lg">
              {study.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              {study.liveUrl ? (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[var(--accent-fill)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-fill-hover)]"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}

              {study.codeUrl ? (
                <a
                  href={study.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[var(--border-strong)] py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  <span>View Repository</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}

              {study.isConfidential ? (
                <span className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Confidential Institutional Deployment</span>
                </span>
              ) : null}
            </div>
          </div>

          <aside className="flex flex-col justify-between gap-6 border-t border-[var(--border-hairline)] pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                Classification
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {study.contextBadge}
              </p>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                Role
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                {study.role}
              </p>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                Technology Stack
              </p>
              <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                {study.stack.join(" · ")}
              </p>
            </div>
          </aside>
        </header>

        {study.previewImage ? (
          <div className="border-b border-[var(--border-hairline)] py-10">
            <div className="overflow-hidden bg-[var(--bg-surface)]">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={study.previewImage}
                  alt={study.previewAlt ?? study.title}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-12 py-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <section aria-labelledby="problem-heading">
              <h2
                id="problem-heading"
                className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-primary)]"
              >
                01 / Problem &amp; Context
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-primary)]">
                {study.problem}
              </p>
            </section>

            <section
              aria-labelledby="constraints-heading"
              className="border-t border-[var(--border-hairline)] pt-8"
            >
              <h2
                id="constraints-heading"
                className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-primary)]"
              >
                02 / Key Constraints
              </h2>
              <ul className="mt-4 space-y-2.5 text-base text-[var(--text-primary)]">
                {study.constraints.map((constraint) => (
                  <li key={constraint} className="flex gap-3">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>{constraint}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="decisions-heading"
              className="border-t border-[var(--border-hairline)] pt-8"
            >
              <h2
                id="decisions-heading"
                className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-primary)]"
              >
                03 / Architectural Decisions
              </h2>
              <div className="mt-4 divide-y divide-[var(--border-hairline)]">
                {study.decisions.map((decision) => (
                  <div key={decision.title} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {decision.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {decision.rationale}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section
              aria-labelledby="implementation-heading"
              className="border-t border-[var(--border-hairline)] pt-8"
            >
              <h2
                id="implementation-heading"
                className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-primary)]"
              >
                04 / Implementation Details
              </h2>
              <ul className="mt-4 space-y-2.5 text-base text-[var(--text-primary)]">
                {study.implementation.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-olive)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="outcome-heading"
              className="border-t border-[var(--border-hairline)] pt-8"
            >
              <h2
                id="outcome-heading"
                className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-primary)]"
              >
                05 / Outcome &amp; Evidence Scope
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-primary)]">
                {study.outcome}
              </p>
              <p className="mt-4 border-l-2 border-[var(--border-strong)] pl-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                <strong className="font-semibold text-[var(--text-primary)]">
                  Evidence Note:
                </strong>{" "}
                {study.evidenceNote}
              </p>
            </section>
          </div>

          <div className="lg:col-span-5">
            <div className="space-y-6 lg:sticky lg:top-24">
              <nav
                aria-label="Case study chapters"
                className="border-y border-[var(--border-hairline)] py-3"
              >
                <ol className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-wider">
                  <li>
                    <a
                      href="#problem-heading"
                      className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                    >
                      01 Problem
                    </a>
                  </li>
                  <li>
                    <a
                      href="#constraints-heading"
                      className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                    >
                      02 Constraints
                    </a>
                  </li>
                  <li>
                    <a
                      href="#decisions-heading"
                      className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                    >
                      03 Decisions
                    </a>
                  </li>
                  <li>
                    <a
                      href="#implementation-heading"
                      className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                    >
                      04 Implementation
                    </a>
                  </li>
                  <li>
                    <a
                      href="#outcome-heading"
                      className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                    >
                      05 Outcome
                    </a>
                  </li>
                </ol>
              </nav>

              <InstitutionalBlueprint
                title={study.diagramTitle}
                caption={study.diagramCaption}
                nodes={study.diagramLayers}
                isConfidential={study.isConfidential}
              />
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--border-hairline)] pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            Next Case Study
          </p>
          <Link
            href={`/work/${nextStudy.slug}`}
            className="group mt-2 flex items-center justify-between gap-4 py-2"
          >
            <div>
              <span className="font-serif text-3xl text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)] md:text-4xl">
                {nextStudy.index} — {nextStudy.title}
              </span>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {nextStudy.subtitle}
              </p>
            </div>
            <ArrowRight
              className="h-6 w-6 shrink-0 text-[var(--accent-primary)] transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
