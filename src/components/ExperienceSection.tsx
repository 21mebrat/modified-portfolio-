import { EditorialReveal } from "@/components/motion/EditorialReveal";
import type { PortfolioContent } from "@/lib/i18n/types";

interface ExperienceSectionProps {
  section: PortfolioContent["experienceSection"];
}

export function ExperienceSection({ section }: ExperienceSectionProps) {
  return (
    <section id="experience" className="hairline-b py-20 md:py-28">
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

        <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left column: Broadsheet timeline */}
          <div className="divide-y divide-[var(--border-hairline)] lg:col-span-7">
            {section.experience.map((job) => (
              <EditorialReveal key={`${job.organization}-${job.period}`}>
                <article className="py-8 first:pt-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-serif text-3xl text-[var(--text-primary)]">
                        {job.organization}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[var(--accent-primary)]">
                        {job.role}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                      {job.period}
                    </span>
                  </div>

                  <p className="mt-4 text-base leading-relaxed text-[var(--text-primary)]">
                    {job.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {job.contributions.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {job.stack && job.stack.length > 0 ? (
                    <p className="mt-5 font-mono text-[11px] text-[var(--text-secondary)]">
                      {job.stack.join(" · ")}
                    </p>
                  ) : null}
                </article>
              </EditorialReveal>
            ))}

            {/* Education row */}
            <EditorialReveal>
              <div className="pt-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                      {section.educationTitle}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl text-[var(--text-primary)]">
                      {section.education.degree}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                    {section.education.period}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[var(--text-secondary)]">
                  {section.education.note}
                </p>
              </div>
            </EditorialReveal>
          </div>

          {/* Right column: Architectural monograph pull-quotes */}
          <div className="border-t border-[var(--border-hairline)] pt-10 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <EditorialReveal>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                Engineering Evidence
              </p>
              <h3 className="mt-2 font-serif text-3xl text-[var(--text-primary)]">
                {section.decisionsTitle}
              </h3>

              <div className="mt-8 divide-y divide-[var(--border-hairline)]">
                {section.decisions.map((item) => (
                  <div key={item.index} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-2xl italic text-[var(--accent-primary)] tabular-nums">
                        {item.index}
                      </span>
                      <h4 className="text-base font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </h4>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
                      {item.evidenceProject}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
