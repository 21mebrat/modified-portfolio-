import { ArrowUpRight, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { InstitutionalBlueprint } from "@/components/InstitutionalBlueprint";
import {
  EditorialReveal,
  MagneticWrapper,
  ParallaxPlate,
} from "@/components/motion/EditorialReveal";
import type { PortfolioContent } from "@/lib/i18n/types";

interface CaseStudiesSectionProps {
  section: PortfolioContent["caseStudiesSection"];
}

export function CaseStudiesSection({ section }: CaseStudiesSectionProps) {
  return (
    <section id="work" className="hairline-b py-20 md:py-28">
      <div className="editorial-container">
        <EditorialReveal>
          <div className="grid grid-cols-1 gap-6 border-b border-[var(--border-hairline)] pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                {section.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.75rem)] leading-[1.04] tracking-[-0.02em] text-[var(--text-primary)]">
                {section.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-[46ch] text-base leading-relaxed text-[var(--text-secondary)]">
                {section.description}
              </p>
              {/* Quick index jump pills */}
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--border-hairline)] pt-3.5 font-mono text-[11px]">
                {section.caseStudies.map((study) => (
                  <a
                    key={study.slug}
                    href={`#${study.slug}`}
                    className="inline-flex items-baseline gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                  >
                    <span className="text-[var(--accent-primary)]">{study.index}</span>
                    <span>{study.title.split(" ").slice(0, 2).join(" ")}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </EditorialReveal>

        <div className="divide-y divide-[var(--border-hairline)]">
          {section.caseStudies.map((study, idx) => {
            const flipColumns = idx % 2 === 1;
            return (
              <EditorialReveal key={study.slug}>
                <article
                  id={study.slug}
                  className="grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20"
                >
                  <div
                    className={`flex flex-col justify-between gap-7 lg:col-span-5 ${
                      flipColumns ? "lg:order-2" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-baseline gap-3">
                        <span className="font-serif text-4xl italic text-[var(--accent-primary)] tabular-nums">
                          {study.index}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                          {study.category}
                        </span>
                      </div>

                      <h3 className="mt-3 font-serif text-3xl leading-[1.08] tracking-[-0.015em] text-[var(--text-primary)] md:text-4xl">
                        <Link
                          href={`/work/${study.slug}`}
                          className="transition-colors hover:text-[var(--accent-primary)]"
                        >
                          {study.title}
                        </Link>
                      </h3>

                      <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                        {study.summary}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-l border-[var(--accent-primary)] pl-4 text-sm text-[var(--text-primary)]">
                        {study.decisions.map((d) => (
                          <li key={d.title} className="leading-snug">
                            <span className="font-semibold">{d.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
                        {study.stack.slice(0, 6).join(" · ")}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-5">
                        <MagneticWrapper strength={0.16}>
                          <Link
                            href={`/work/${study.slug}`}
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[var(--bg-ink)] px-5 py-2.5 text-sm font-semibold text-[var(--text-on-ink)] transition-colors hover:bg-[var(--accent-fill)] hover:text-white"
                          >
                            <span>{section.readCaseStudy}</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </MagneticWrapper>

                        {study.liveUrl ? (
                          <a
                            href={study.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1 border-b border-[var(--border-strong)] py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                          >
                            <span>{section.liveLabel}</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ) : null}

                        {study.codeUrl ? (
                          <a
                            href={study.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1 border-b border-[var(--border-strong)] py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                          >
                            <span>{section.codeLabel}</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ) : null}

                        {study.isConfidential ? (
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
                            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{section.confidentialLabel}</span>
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 ${
                      flipColumns ? "lg:order-1" : ""
                    }`}
                  >
                    <ParallaxPlate offset={14}>
                      {study.previewImage ? (
                        <Link
                          href={`/work/${study.slug}`}
                          className="group block overflow-hidden bg-[var(--bg-surface)]"
                        >
                          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-4 py-2.5 font-mono text-[11px] text-[var(--text-secondary)]">
                            <span>
                              PLATE {study.index} — {study.liveUrl?.replace("https://", "")}
                            </span>
                            <span className="text-[var(--accent-primary)]">
                              Live Capture
                            </span>
                          </div>
                          <div className="relative aspect-[16/10] w-full overflow-hidden">
                            <Image
                              src={study.previewImage}
                              alt={study.previewAlt ?? study.title}
                              fill
                              sizes="(max-width: 1024px) 100vw, 58vw"
                              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                            />
                          </div>
                        </Link>
                      ) : (
                        <InstitutionalBlueprint
                          title={`PLATE ${study.index} — ${study.diagramTitle}`}
                          caption={study.diagramCaption}
                          nodes={study.diagramLayers}
                          isConfidential={study.isConfidential}
                        />
                      )}
                    </ParallaxPlate>
                  </div>
                </article>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
