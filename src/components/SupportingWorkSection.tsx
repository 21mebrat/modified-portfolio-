import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import { InteractiveSystemsLedger } from "@/components/InteractiveSystemsLedger";
import { EditorialReveal, ParallaxPlate } from "@/components/motion/EditorialReveal";
import type { PortfolioContent } from "@/lib/i18n/types";

interface SupportingWorkSectionProps {
  section: PortfolioContent["supportingSection"];
}

export function SupportingWorkSection({ section }: SupportingWorkSectionProps) {
  return (
    <section id="archive" className="hairline-b py-20 md:py-28">
      <div className="editorial-container">
        <EditorialReveal>
          <div className="grid grid-cols-1 gap-6 border-b border-[var(--border-hairline)] pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                {section.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.1rem,3.8vw,3.5rem)] leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)]">
                {section.title}
              </h2>
            </div>
            <p className="max-w-[46ch] text-base leading-relaxed text-[var(--text-secondary)] lg:col-span-5">
              {section.description}
            </p>
          </div>
        </EditorialReveal>

        {/* Public client sites with real captured screenshots */}
        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-10">
          {section.clientProjects.map((project, idx) => (
            <EditorialReveal key={project.liveUrl} delay={idx * 0.08}>
              <article className="group flex flex-col justify-between">
                <div>
                  <ParallaxPlate offset={idx === 0 ? 10 : 18}>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block overflow-hidden bg-[var(--bg-surface)]"
                    >
                      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-4 py-2.5 font-mono text-[11px] text-[var(--text-secondary)]">
                        <span>{project.domainLabel}</span>
                        <span className="text-[var(--accent-olive)]">
                          Live Production
                        </span>
                      </div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <Image
                          src={project.previewImage}
                          alt={project.previewAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 48vw"
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                        />
                      </div>
                    </a>
                  </ParallaxPlate>

                  <div className="mt-6 flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-3xl leading-snug text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${section.visitSiteLabel}: ${project.title}`}
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-1 border-b border-[var(--border-strong)] py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                    >
                      <span>{section.visitSiteLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-sm text-[var(--text-primary)]">
                    {project.scope.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-4 border-t border-[var(--border-hairline)] pt-3 font-mono text-[11px] text-[var(--text-secondary)]">
                  {project.stack.join(" · ")}
                </p>
              </article>
            </EditorialReveal>
          ))}
        </div>

        {/* Systems index ledger — pure ruled typography */}
        <EditorialReveal className="mt-20">
          <div className="border-t border-[var(--border-hairline)] pt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-serif text-3xl text-[var(--text-primary)]">
                {section.systemsIndexTitle}
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                {section.systemsIndexNote}
              </p>
            </div>

            <InteractiveSystemsLedger entries={section.systemsLedger} />
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
