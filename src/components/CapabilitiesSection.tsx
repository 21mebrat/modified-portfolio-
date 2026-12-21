import { EditorialReveal } from "@/components/motion/EditorialReveal";
import type { PortfolioContent } from "@/lib/i18n/types";

interface CapabilitiesSectionProps {
  section: PortfolioContent["capabilitiesSection"];
}

export function CapabilitiesSection({ section }: CapabilitiesSectionProps) {
  return (
    <section id="capabilities" className="hairline-b py-20 md:py-28">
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

        <div className="mt-6 divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
          {section.skillGroups.map((group, idx) => (
            <EditorialReveal key={group.category} delay={idx * 0.04}>
              <div className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8">
                <div className="flex items-baseline gap-4 md:col-span-4">
                  <span className="font-mono text-xs text-[var(--accent-primary)] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-2xl text-[var(--text-primary)]">
                    {group.category}
                  </h3>
                </div>
                <p className="text-base leading-relaxed text-[var(--text-secondary)] md:col-span-8">
                  {group.items.join(" · ")}
                </p>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
